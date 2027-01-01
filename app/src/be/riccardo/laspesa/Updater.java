package be.riccardo.laspesa;

import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInstaller;
import android.os.Build;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;

/** Updates from the public GitHub releases: the only part of the app that uses the internet (the page itself stays blocked).
 *  The page decides what is newer (assets/update.js). Android asks the user before it installs, and refuses an APK with another
 *  signing key or package name. Also the receiver, not exported, of the installer's answers. */
public class Updater extends BroadcastReceiver {
    private static final String LIST = "https://api.github.com/repos/Ciprognola/la-spesa/releases?per_page=30";
    static final String FILES = "https://github.com/Ciprognola/la-spesa/releases/download/";
    private static final int FLAG_MUTABLE = 1 << 25;          // API 31; the build uses an older SDK
    private static final int MAX_LIST = 4 * 1024 * 1024, MAX_APK = 60 * 1024 * 1024;
    private static volatile boolean busy = false;

    private static HttpURLConnection get(String url) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(15000); c.setReadTimeout(20000);
        c.setRequestProperty("User-Agent", "la-spesa-app");
        if (c.getResponseCode() != 200) { int r = c.getResponseCode(); c.disconnect(); throw new Exception("HTTP " + r); }
        return c;
    }

    /** The releases as GitHub's JSON, or "" without internet. */
    static void check(final MainActivity app) {
        new Thread(new Runnable() { public void run() {
            String out = "";
            try {
                HttpURLConnection c = get(LIST);
                try {
                    InputStream in = c.getInputStream(); ByteArrayOutputStream b = new ByteArrayOutputStream(); byte[] buf = new byte[16384]; int n;
                    while ((n = in.read(buf)) > 0) { b.write(buf, 0, n); if (b.size() > MAX_LIST) throw new Exception("too big"); }
                    out = b.toString("UTF-8");
                } finally { c.disconnect(); }
            } catch (Exception e) { out = ""; }
            app.call("releases", out);
        }}).start();
    }

    /** Downloads the APK straight into an installer session, then Android asks the user. */
    static void install(final MainActivity app, final String url) {
        if (busy) return;
        if (url == null || !url.startsWith(FILES) || url.contains("..")) { app.call("updating", "error"); return; }
        busy = true;
        new Thread(new Runnable() { public void run() {
            PackageInstaller pi = app.getPackageManager().getPackageInstaller(); int id = -1; PackageInstaller.Session s = null;
            try {
                HttpURLConnection c = get(url);
                try {
                    PackageInstaller.SessionParams p = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
                    p.setAppPackageName(app.getPackageName());
                    id = pi.createSession(p); s = pi.openSession(id);
                    int len = c.getContentLength(), sum = 0, n, last = -1; byte[] buf = new byte[32768];
                    InputStream in = c.getInputStream(); OutputStream out = s.openWrite("app", 0, len > 0 ? len : -1);
                    try {
                        while ((n = in.read(buf)) > 0) {
                            out.write(buf, 0, n); sum += n; if (sum > MAX_APK) throw new Exception("too big");
                            int pc = len > 0 ? (int) (100L * sum / len) : 0; if (pc / 5 != last) { last = pc / 5; app.call("updating", String.valueOf(pc)); }
                        }
                        if (len > 0 && sum != len) throw new Exception("cut off");
                        s.fsync(out);
                    } finally { out.close(); }
                } finally { c.disconnect(); }
                Intent back = new Intent(app, Updater.class).setPackage(app.getPackageName());
                int f = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? FLAG_MUTABLE : 0);   // the installer adds its answer to it
                s.commit(PendingIntent.getBroadcast(app, id, back, f).getIntentSender());
                app.call("updating", "ask");
            } catch (Exception e) {
                if (id != -1) try { pi.abandonSession(id); } catch (Exception e2) { }
                app.call("updating", "error");
            } finally { if (s != null) s.close(); busy = false; }
        }}).start();
    }

    @Override
    public void onReceive(Context ctx, Intent i) {
        int st = i.getIntExtra(PackageInstaller.EXTRA_STATUS, PackageInstaller.STATUS_FAILURE); MainActivity app = MainActivity.live;
        if (st == PackageInstaller.STATUS_PENDING_USER_ACTION) {
            Intent ask = (Intent) i.getParcelableExtra(Intent.EXTRA_INTENT);
            try { if (app != null) app.confirm(ask); else ctx.startActivity(ask.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); }
            catch (Exception e) { if (app != null) app.call("updating", "error"); }
        } else if (app != null) app.call("updating", st == PackageInstaller.STATUS_SUCCESS ? "done" : st == PackageInstaller.STATUS_FAILURE_ABORTED ? "stopped" : "error");
    }
}
