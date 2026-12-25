import it.baccano.app.RelayServer;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

/** Avvia il ponte Android su un PC, per test/relay.test.mjs. */
public class Main {
    public static void main(String[] a) throws Exception {
        Path root = Paths.get(a[0]);
        RelayServer r = new RelayServer(p -> Files.newInputStream(root.resolve(p)), 0);
        System.out.println(r.port() + " " + r.key);
        Thread.sleep(Long.MAX_VALUE);
    }
}
