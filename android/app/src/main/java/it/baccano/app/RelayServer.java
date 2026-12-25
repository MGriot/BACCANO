package it.baccano.app;

import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.Closeable;
import java.io.DataInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.BindException;
import java.net.Inet4Address;
import java.net.InetAddress;
import java.net.NetworkInterface;
import java.net.ServerSocket;
import java.net.Socket;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.ArrayList;
import java.util.Base64;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * Ponte di rete: serve le pagine e fa passare i messaggi tra telefoni e tavolo. Gemello di desktop/relay.js.
 * Solo Java standard, nessuna classe Android: così si prova anche fuori dal telefono (test/relay.test.mjs).
 */
public final class RelayServer implements Closeable {
    public interface Files { InputStream open(String path) throws IOException; }

    private static final int MAX_CONN = 64, MAX_SOCKETS = 200, MAX_MSG = 1536 * 1024, MAX_QUEUE = 3000;
    private static final byte[] END = new byte[0];

    private final Files files;
    private final ServerSocket server;
    private final Map<Integer, Conn> clients = new ConcurrentHashMap<>();
    private final Map<Socket, Boolean> open = new ConcurrentHashMap<>();
    private final AtomicInteger seq = new AtomicInteger();
    private final Object hostLock = new Object();
    private volatile Conn host;
    public final String key;

    public RelayServer(Files files, int port) throws IOException {
        this.files = files;
        byte[] k = new byte[16];
        new SecureRandom().nextBytes(k);
        StringBuilder s = new StringBuilder();
        for (byte b : k) s.append(String.format(Locale.ROOT, "%02x", b & 0xff));
        key = s.toString();
        server = bind(port);
        thread("accept", this::acceptLoop);
    }

    private static ServerSocket bind(int port) throws IOException {
        for (int i = 0; ; i++) {
            try { return new ServerSocket(port == 0 ? 0 : port + i, 50); }
            catch (BindException e) { if (port == 0 || i == 20) throw e; }
        }
    }

    public int port() { return server.getLocalPort(); }
    public String hostUrl() { return "http://127.0.0.1:" + port() + "/host.html?k=" + key; }

    private static void thread(String name, Runnable r) {
        Thread t = new Thread(r, "relay-" + name);
        t.setDaemon(true);
        t.start();
    }

    private void acceptLoop() {
        while (!server.isClosed()) {
            try {
                Socket s = server.accept();
                if (open.size() >= MAX_SOCKETS) { s.close(); continue; }
                open.put(s, true);
                thread("conn", () -> {
                    try { serve(s); } catch (IOException | RuntimeException ignored) { /* connessione persa o richiesta rotta */ }
                    finally { open.remove(s); quietClose(s); }
                });
            } catch (IOException e) { if (!server.isClosed()) pause(100); }
        }
    }

    // HTTP: una richiesta per connessione
    private void serve(Socket s) throws IOException {
        s.setSoTimeout(15000);
        s.setTcpNoDelay(true);
        DataInputStream in = new DataInputStream(new BufferedInputStream(s.getInputStream(), 16384));
        String[] req = readLine(in).split(" ");
        Map<String, String> head = new HashMap<>();
        for (int i = 0; ; i++) {
            String l = readLine(in);
            if (l.isEmpty()) break;
            if (i > 100) return;
            int c = l.indexOf(':');
            if (c > 0) head.put(l.substring(0, c).trim().toLowerCase(Locale.ROOT), l.substring(c + 1).trim());
        }
        OutputStream out = s.getOutputStream();
        boolean headOnly = req[0].equals("HEAD");
        if (req.length < 3 || !(req[0].equals("GET") || headOnly)) { reply(out, 405, "text/plain", new byte[0], false); return; }
        String path, query = "";
        try {
            int q = req[1].indexOf('?');
            if (q >= 0) query = req[1].substring(q + 1);
            path = URLDecoder.decode((q >= 0 ? req[1].substring(0, q) : req[1]).replace("+", "%2B"), "UTF-8");
        } catch (IllegalArgumentException e) { reply(out, 400, "text/plain", new byte[0], false); return; }

        if (path.equals("/ws") && "websocket".equalsIgnoreCase(head.get("upgrade"))) { webSocket(s, in, out, head.get("sec-websocket-key"), param(query, "host")); return; }
        if (path.equals("/info")) {
            if (!key.equals(param(query, "k"))) reply(out, 403, "text/plain", new byte[0], headOnly);
            else reply(out, 200, "application/json", info().getBytes(StandardCharsets.UTF_8), headOnly);
            return;
        }
        String name = path.equals("/") ? "index.html" : path.substring(path.startsWith("/") ? 1 : 0);
        if (!name.matches("[A-Za-z0-9_\\-]+(/[A-Za-z0-9_\\-]+)*(\\.[A-Za-z0-9]+)+")) { reply(out, 404, "text/plain", new byte[0], headOnly); return; }
        byte[] body;
        try (InputStream f = files.open(name)) {
            ByteArrayOutputStream b = new ByteArrayOutputStream();
            byte[] buf = new byte[16384];
            for (int n; (n = f.read(buf)) > 0; ) b.write(buf, 0, n);
            body = b.toByteArray();
        } catch (IOException e) { reply(out, 404, "text/plain", new byte[0], headOnly); return; }
        reply(out, 200, type(name), body, headOnly);
    }

    private static String readLine(InputStream in) throws IOException {
        StringBuilder b = new StringBuilder();
        for (int c; (c = in.read()) != '\n'; ) {
            if (c < 0 || b.length() > 8192) throw new IOException("richiesta non valida");
            if (c != '\r') b.append((char) c);
        }
        return b.toString();
    }

    private static String param(String query, String name) {
        for (String p : query.split("&")) if (p.startsWith(name + "=")) return p.substring(name.length() + 1);
        return null;
    }

    private static void reply(OutputStream out, int code, String type, byte[] body, boolean headOnly) throws IOException {
        String h = "HTTP/1.1 " + code + (code == 200 ? " OK" : " No") + "\r\nContent-Type: " + type + "\r\nContent-Length: " + body.length
            + "\r\nCache-Control: no-cache\r\nX-Content-Type-Options: nosniff\r\nConnection: close\r\n\r\n";
        out.write(h.getBytes(StandardCharsets.US_ASCII));
        if (!headOnly) out.write(body);
        out.flush();
    }

    private static String type(String n) {
        switch (n.substring(n.lastIndexOf('.') + 1)) {
            case "html": return "text/html; charset=utf-8";
            case "js": case "mjs": return "text/javascript; charset=utf-8";
            case "css": return "text/css; charset=utf-8";
            case "svg": return "image/svg+xml";
            case "png": return "image/png";
            case "woff2": return "font/woff2";
            case "json": return "application/json";
            default: return "application/octet-stream";
        }
    }

    // WebSocket (RFC 6455)
    private void webSocket(Socket s, DataInputStream in, OutputStream out, String wsKey, String hostKey) throws IOException {
        if (wsKey == null) { reply(out, 400, "text/plain", new byte[0], false); return; }
        String accept;
        try { accept = Base64.getEncoder().encodeToString(MessageDigest.getInstance("SHA-1").digest((wsKey + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11").getBytes(StandardCharsets.US_ASCII))); }
        catch (java.security.NoSuchAlgorithmException e) { throw new IOException(e); }
        out.write(("HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: " + accept + "\r\n\r\n").getBytes(StandardCharsets.US_ASCII));
        out.flush();
        s.setKeepAlive(true);
        Conn c = new Conn(s, out);
        thread("write", c::writeLoop);
        boolean isHost = hostKey != null;
        int id = 0;
        if (isHost) {
            s.setSoTimeout(0);
            if (!hostKey.equals(key)) c.close(4003);
            else synchronized (hostLock) {
                if (host != null) host.close(4001);
                host = c;
                for (Integer k : clients.keySet()) c.send("o|" + k);
            }
        } else {
            s.setSoTimeout(300000);
            if (clients.size() >= MAX_CONN) c.close(1013);
            else synchronized (hostLock) { id = seq.incrementAndGet(); clients.put(id, c); toHost("o|" + id); }
        }
        try {
            for (String m; (m = c.read(in)) != null; ) {
                if (c.closing) continue;
                if (isHost) fromHost(m); else toHost("m|" + id + "|" + m);
            }
        } finally {
            c.queue.offer(END);
            synchronized (hostLock) {
                if (isHost) { if (host == c) host = null; }
                else if (clients.remove(id) != null) toHost("c|" + id);
            }
        }
    }

    private void toHost(String m) { Conn h = host; if (h != null) h.send(m); }

    private void fromHost(String m) {
        int a = m.indexOf('|'), b = m.indexOf('|', a + 1);
        if (a != 1) return;
        Conn c;
        try { c = clients.get(Integer.parseInt(m.substring(a + 1, b < 0 ? m.length() : b))); } catch (NumberFormatException e) { return; }
        if (c == null) return;
        if (m.charAt(0) == 's' && b > 0) c.send(m.substring(b + 1));
        else if (m.charAt(0) == 'k') c.close(4000);
    }

    /** Ogni connessione scrive da un thread suo: un telefono lento non blocca gli altri. */
    private static final class Conn {
        final Socket socket;
        final OutputStream out;
        final LinkedBlockingQueue<byte[]> queue = new LinkedBlockingQueue<>(MAX_QUEUE);
        volatile boolean closing;

        Conn(Socket s, OutputStream o) { socket = s; out = o; }

        void send(String m) { if (!closing) push(frame(1, m.getBytes(StandardCharsets.UTF_8))); }
        void push(byte[] f) { if (!queue.offer(f)) quietClose(socket); }
        void close(int code) {
            if (closing) return;
            closing = true;
            push(frame(8, new byte[] { (byte) (code >> 8), (byte) code }));
            push(END);
        }

        static byte[] frame(int op, byte[] p) {
            int n = p.length, h = n < 126 ? 2 : n < 65536 ? 4 : 10;
            byte[] f = new byte[h + n];
            f[0] = (byte) (0x80 | op);
            f[1] = (byte) (n < 126 ? n : n < 65536 ? 126 : 127);
            if (h > 2) for (int i = h - 1, v = n; i > 1; i--, v >>>= 8) f[i] = (byte) v;
            System.arraycopy(p, 0, f, h, n);
            return f;
        }

        void writeLoop() {
            try {
                for (byte[] f; (f = queue.take()) != END; ) { out.write(f); if (queue.isEmpty()) out.flush(); }
                out.flush();
                socket.shutdownOutput();
                socket.setSoTimeout(3000);
            } catch (IOException | InterruptedException e) { quietClose(socket); }
        }

        /** Prossimo messaggio di testo, oppure null quando la connessione è finita. */
        String read(DataInputStream in) {
            ByteArrayOutputStream msg = new ByteArrayOutputStream();
            try {
                while (true) {
                    int b0 = in.readUnsignedByte(), b1 = in.readUnsignedByte(), op = b0 & 15;
                    long len = b1 & 127;
                    if (len == 126) len = in.readUnsignedShort(); else if (len == 127) len = in.readLong();
                    if ((b1 & 128) == 0) { close(1002); return null; }
                    if (len < 0 || len + msg.size() > MAX_MSG) { close(1009); return null; }
                    byte[] mask = new byte[4], p = new byte[(int) len];
                    in.readFully(mask);
                    in.readFully(p);
                    for (int i = 0; i < p.length; i++) p[i] ^= mask[i & 3];
                    if (op == 8) { if (!closing) close(p.length >= 2 ? (p[0] & 255) << 8 | p[1] & 255 : 1000); return null; }
                    if (op == 9) { push(frame(10, p)); continue; }
                    if (op > 2) continue;
                    msg.write(p, 0, p.length);
                    if ((b0 & 128) != 0) return new String(msg.toByteArray(), StandardCharsets.UTF_8);
                }
            } catch (IOException e) { return null; }
        }
    }

    // Reti disponibili
    public static final class Net {
        public final String name, ip;
        final int rank;
        Net(String name, String ip, int rank) { this.name = name; this.ip = ip; this.rank = rank; }
    }

    public static List<Net> networks() {
        List<Net> l = new ArrayList<>();
        try {
            for (NetworkInterface n : Collections.list(NetworkInterface.getNetworkInterfaces())) {
                if (n.isLoopback() || !n.isUp()) continue;
                String d = n.getName().toLowerCase(Locale.ROOT), label;
                int rank;
                if (d.matches("(rmnet|ccmni|pdp|v4-|dummy|tun|ppp|clat).*")) continue; // rete mobile e VPN: i vicini non ci arrivano
                if (d.matches("(ap|swlan|softap|wlan[1-9]).*")) { label = "Hotspot"; rank = 0; }
                else if (d.startsWith("wlan")) { label = "Wi-Fi"; rank = 1; }
                else if (d.startsWith("bt")) { label = "Bluetooth"; rank = 2; }
                else { label = d.startsWith("eth") ? "Cavo" : d.startsWith("rndis") || d.startsWith("usb") ? "USB" : n.getName(); rank = 3; }
                for (InetAddress a : Collections.list(n.getInetAddresses())) if (a instanceof Inet4Address && !a.isLinkLocalAddress()) l.add(new Net(label, a.getHostAddress(), rank));
            }
        } catch (IOException | NullPointerException ignored) { /* nessuna rete */ }
        Collections.sort(l, (a, b) -> a.rank - b.rank);
        return l;
    }

    private String info() {
        StringBuilder b = new StringBuilder("{\"port\":").append(port()).append(",\"nets\":[");
        String sep = "";
        for (Net n : networks()) { b.append(sep).append("{\"name\":\"").append(n.name.replaceAll("[^A-Za-z0-9 _.-]", "")).append("\",\"ip\":\"").append(n.ip).append("\"}"); sep = ","; }
        return b.append("]}").toString();
    }

    private static void quietClose(Closeable c) { try { c.close(); } catch (IOException ignored) { /* già chiusa */ } }
    private static void pause(long ms) { try { Thread.sleep(ms); } catch (InterruptedException ignored) { Thread.currentThread().interrupt(); } }

    @Override public void close() { quietClose(server); for (Socket s : open.keySet()) quietClose(s); }
}
