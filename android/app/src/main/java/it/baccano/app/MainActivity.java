package it.baccano.app;

import android.Manifest;
import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Insets;
import android.net.Uri;
import android.net.wifi.SoftApConfiguration;
import android.net.wifi.WifiConfiguration;
import android.net.wifi.WifiManager;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.PowerManager;
import android.provider.Settings;
import android.speech.tts.TextToSpeech;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import org.json.JSONException;
import org.json.JSONObject;

import java.io.IOException;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;

/** Ospita il tavolo: avvia il ponte di rete e mostra www/host.html. Tutta la logica dei giochi è nella pagina. */
public class MainActivity extends Activity {
    private static final int PORT = 4321, REQ_FILE = 1, REQ_WIFI = 2;

    private final Handler main = new Handler(Looper.getMainLooper());
    private RelayServer relay;
    private WebView web;
    private ValueCallback<Uri[]> fileCallback;
    private WifiManager.LocalOnlyHotspotReservation hotspot;
    private WifiManager.WifiLock wifiLock;
    private PowerManager.WakeLock cpuLock;
    private TextToSpeech tts;
    private boolean ttsReady, hotspotStarting;
    private String pendingSpeech, pendingLang;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        try { relay = new RelayServer(path -> getAssets().open(path), PORT); }
        catch (IOException e) {
            new AlertDialog.Builder(this).setMessage(R.string.no_server).setPositiveButton(android.R.string.ok, (d, w) -> finish()).setCancelable(false).show();
            return;
        }
        wifiLock = wifi().createWifiLock(Build.VERSION.SDK_INT >= 29 ? WifiManager.WIFI_MODE_FULL_LOW_LATENCY : WifiManager.WIFI_MODE_FULL_HIGH_PERF, "baccano:tavolo");
        wifiLock.acquire();
        cpuLock = ((PowerManager) getSystemService(Context.POWER_SERVICE)).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "baccano:stanza");
        cpuLock.acquire(6 * 3600_000L); // una serata: poi, se l'app è stata dimenticata aperta, il telefono può riposare
        try { startForegroundService(new Intent(this, RoomService.class)); }
        catch (IllegalStateException ignored) { /* avviata in secondo piano: la stanza vive finché è sullo schermo */ }

        // La partita gira nella pagina: anche quando non si vede deve credersi visibile, o i suoi orologi rallentano.
        web = new WebView(this) {
            @Override protected void onWindowVisibilityChanged(int v) { if (v == View.VISIBLE) super.onWindowVisibilityChanged(v); }
        };
        web.setBackgroundColor(getColor(R.color.stage));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);
        web.addJavascriptInterface(new Bridge(), "Native");
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { return !r.getUrl().toString().startsWith("http://127.0.0.1:" + relay.port() + "/"); }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = cb;
                try { startActivityForResult(p.createIntent(), REQ_FILE); }
                catch (ActivityNotFoundException e) { fileCallback = null; cb.onReceiveValue(null); }
                return true;
            }
        });

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(getColor(R.color.stage));
        root.addView(web);
        root.setOnApplyWindowInsetsListener((v, in) -> {
            if (Build.VERSION.SDK_INT >= 30) {
                Insets i = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(i.left, i.top, i.right, i.bottom);
                return WindowInsets.CONSUMED;
            }
            v.setPadding(in.getSystemWindowInsetLeft(), in.getSystemWindowInsetTop(), in.getSystemWindowInsetRight(), in.getSystemWindowInsetBottom());
            return in.consumeSystemWindowInsets();
        });
        setContentView(root);
        web.loadUrl(relay.hostUrl());
    }

    private WifiManager wifi() { return (WifiManager) getApplicationContext().getSystemService(Context.WIFI_SERVICE); }

    private void js(String fn, JSONObject arg) { if (web != null) web.evaluateJavascript(fn + "(" + (arg == null ? "" : arg) + ")", null); }

    private void hotspotError(int message) {
        try { js("onHotspot", new JSONObject().put("error", getString(message))); } catch (JSONException ignored) { /* impossibile */ }
    }

    private void startHotspot() {
        if (hotspotStarting) return;
        if (hotspot != null) { hotspot.close(); hotspot = null; }
        String perm = Build.VERSION.SDK_INT >= 33 ? Manifest.permission.NEARBY_WIFI_DEVICES : Manifest.permission.ACCESS_FINE_LOCATION;
        if (checkSelfPermission(perm) != PackageManager.PERMISSION_GRANTED) { requestPermissions(new String[] { perm }, REQ_WIFI); return; }
        Set<String> before = new HashSet<>();
        for (RelayServer.Net n : RelayServer.networks()) before.add(n.ip);
        hotspotStarting = true;
        try {
            wifi().startLocalOnlyHotspot(new WifiManager.LocalOnlyHotspotCallback() {
                @Override public void onStarted(WifiManager.LocalOnlyHotspotReservation r) { hotspotStarting = false; hotspot = r; announce(r, before, 0); }
                @Override public void onStopped() { hotspot = null; js("onHotspotStop", null); }
                @Override public void onFailed(int reason) { hotspotStarting = false; hotspotError(reason == ERROR_TETHERING_DISALLOWED ? R.string.hotspot_denied : R.string.hotspot_failed); }
            }, main);
        } catch (SecurityException e) { hotspotStarting = false; hotspotError(R.string.hotspot_location); }
        catch (IllegalStateException e) { hotspotStarting = false; hotspotError(R.string.hotspot_failed); }
    }

    /** L'indirizzo della nuova rete compare qualche istante dopo l'accensione. */
    private void announce(WifiManager.LocalOnlyHotspotReservation r, Set<String> before, int tries) {
        if (hotspot != r) return;
        String ip = null;
        List<RelayServer.Net> nets = RelayServer.networks();
        for (RelayServer.Net n : nets) if (!before.contains(n.ip)) { ip = n.ip; break; }
        if (ip == null && tries < 12) { main.postDelayed(() -> announce(r, before, tries + 1), 300); return; }
        String ssid, pass;
        if (Build.VERSION.SDK_INT >= 30) {
            SoftApConfiguration c = r.getSoftApConfiguration();
            ssid = c.getSsid();
            pass = c.getPassphrase();
        } else {
            WifiConfiguration c = r.getWifiConfiguration();
            ssid = c == null ? null : c.SSID;
            pass = c == null ? null : c.preSharedKey;
        }
        if (ssid == null) { hotspotError(R.string.hotspot_failed); return; }
        try { js("onHotspot", new JSONObject().put("ssid", ssid).put("pass", pass == null ? "" : pass).put("ip", ip)); } catch (JSONException ignored) { /* impossibile */ }
    }

    @Override public void onRequestPermissionsResult(int code, String[] perms, int[] res) {
        if (code != REQ_WIFI) return;
        if (res.length > 0 && res[0] == PackageManager.PERMISSION_GRANTED) startHotspot(); else hotspotError(R.string.hotspot_permission);
    }

    @Override protected void onActivityResult(int code, int result, Intent data) {
        if (code != REQ_FILE || fileCallback == null) return;
        fileCallback.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result, data));
        fileCallback = null;
    }

    private void speak(String text, String lang) {
        if (tts == null) {
            pendingSpeech = text;
            pendingLang = lang;
            tts = new TextToSpeech(getApplicationContext(), st -> main.post(() -> {
                if (st != TextToSpeech.SUCCESS || tts == null) return;
                ttsReady = true;
                if (pendingSpeech != null) speak(pendingSpeech, pendingLang);
            }));
        } else if (ttsReady) { pendingSpeech = null; tts.setLanguage(Locale.forLanguageTag(lang)); tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "baccano"); }
        else { pendingSpeech = text; pendingLang = lang; }
    }

    private void openSettings(String what) {
        Intent tether = new Intent().setClassName("com.android.settings", "com.android.settings.TetherSettings");
        try { startActivity("bluetooth".equals(what) ? new Intent(Settings.ACTION_BLUETOOTH_SETTINGS) : tether); }
        catch (ActivityNotFoundException | SecurityException e) { startActivity(new Intent(Settings.ACTION_WIRELESS_SETTINGS)); }
    }

    /** Le sole cose che la pagina può chiedere al telefono. */
    private final class Bridge {
        @JavascriptInterface public void hotspot() { main.post(MainActivity.this::startHotspot); }
        @JavascriptInterface public void open(String what) { main.post(() -> openSettings(what)); }
        @JavascriptInterface public void say(String text, String lang) { main.post(() -> speak(text, lang)); }
    }

    @Override public void onBackPressed() {
        new AlertDialog.Builder(this).setTitle(R.string.leave_title).setMessage(R.string.leave_text)
            .setPositiveButton(R.string.leave_yes, (d, w) -> finish()).setNegativeButton(R.string.leave_no, null).show();
    }

    @Override protected void onDestroy() {
        if (hotspot != null) hotspot.close();
        stopService(new Intent(this, RoomService.class));
        if (cpuLock != null && cpuLock.isHeld()) cpuLock.release();
        if (wifiLock != null && wifiLock.isHeld()) wifiLock.release();
        if (tts != null) { tts.shutdown(); tts = null; }
        if (web != null) { web.destroy(); web = null; }
        if (relay != null) relay.close();
        super.onDestroy();
    }
}
