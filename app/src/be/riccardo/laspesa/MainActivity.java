package be.riccardo.laspesa;

import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.ComponentName;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.os.Vibrator;
import android.view.View;
import android.view.Window;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import org.json.JSONObject;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;

/** A thin WebView shell: the whole app lives in assets/index.html.
 *  The Bridge adds haptics, clipboard (copy + paste), share, links and a file picker.
 *  Lists shared to the app (ACTION_SEND text) or opened with it (ACTION_VIEW .json) go to LaSpesa.receive(). */
public class MainActivity extends Activity {
    private static final int PICK_FILE = 42;
    private static final int MAX_BYTES = 2 * 1024 * 1024;
    private WebView web;
    static volatile MainActivity live = null;   // for the answers of the installer (Updater)
    private boolean pageReady = false;
    private String pending = null;
    /** Launcher entries in the manifest, by pet key. The first one is on after an install. */
    private static final String[][] ICONS = {{"usagi", "be.riccardo.laspesa.IconUsagi"}, {"summer", "be.riccardo.laspesa.IconSummer"}, {"kiwimango", "be.riccardo.laspesa.IconKiwimango"}};
    private String icon = null;
    private boolean away = false;   // we opened another app ourselves and expect to come back

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        live = this;
        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#e4ece2"));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(true);
        s.setBlockNetworkLoads(true);   // the page never goes online; only Updater does
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, String url) {
                if (url.startsWith("file:")) return false;
                openUrl(url);
                return true;
            }
            @Override
            public void onPageFinished(WebView v, String url) {
                pageReady = true;
                if (pending != null) { deliver(pending); pending = null; }
            }
        });
        web.addJavascriptInterface(new Bridge(), "Android");
        setContentView(web);
        setBars("#e4ece2", true);
        web.loadUrl("file:///android_asset/index.html");
        handleIntent(getIntent());
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        handleIntent(intent);
    }

    @Override
    protected void onResume() { super.onResume(); away = false; }

    /** Changing the launcher entry makes Android drop the app from the recent apps, so it waits until the user leaves,
     *  and not when they only went to their AI, a recipe or the file picker. */
    @Override
    protected void onStop() {
        super.onStop();
        if (!away && !isChangingConfigurations()) applyIcon();
    }

    private void applyIcon() {
        if (icon == null) return;
        PackageManager pm = getPackageManager();
        for (int on = 1; on >= 0; on--) {   // first switch the new one on, then the others off: there is always one
            for (int k = 0; k < ICONS.length; k++) {
                boolean want = ICONS[k][0].equals(icon);
                if (want != (on == 1)) continue;
                ComponentName c = new ComponentName(getPackageName(), ICONS[k][1]);
                int now = pm.getComponentEnabledSetting(c);
                boolean is = now == PackageManager.COMPONENT_ENABLED_STATE_ENABLED || (now == PackageManager.COMPONENT_ENABLED_STATE_DEFAULT && k == 0);
                if (is != want) pm.setComponentEnabledSetting(c, want ? PackageManager.COMPONENT_ENABLED_STATE_ENABLED : PackageManager.COMPONENT_ENABLED_STATE_DISABLED, PackageManager.DONT_KILL_APP);
            }
        }
    }

    /** Text shared from an AI app (or any app), or a .json file opened with La Spesa. */
    private void handleIntent(Intent i) {
        if (i == null) return;
        String text = null;
        try {
            String action = i.getAction();
            if (Intent.ACTION_SEND.equals(action)) {
                CharSequence cs = i.getCharSequenceExtra(Intent.EXTRA_TEXT);
                if (cs != null) text = cs.toString();
                if (text == null) {
                    Uri u = (Uri) i.getParcelableExtra(Intent.EXTRA_STREAM);
                    if (u != null) text = readUri(u);
                }
            } else if (Intent.ACTION_VIEW.equals(action) && i.getData() != null) {
                text = readUri(i.getData());
            }
        } catch (Exception e) { text = null; }
        if (text != null && text.trim().length() > 0) deliver(text);
    }

    private String readUri(Uri u) throws Exception {
        InputStream in = getContentResolver().openInputStream(u);
        if (in == null) return null;
        try {
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            byte[] buf = new byte[8192];
            int n, total = 0;
            while ((n = in.read(buf)) > 0) {
                out.write(buf, 0, n);
                total += n;
                if (total > MAX_BYTES) break;
            }
            return out.toString("UTF-8");
        } finally { in.close(); }
    }

    private void deliver(final String text) {
        if (!pageReady) { pending = text; return; }
        runOnUiThread(new Runnable() { public void run() {
            web.evaluateJavascript("window.LaSpesa && window.LaSpesa.receive(" + JSONObject.quote(text) + ")", null);
        }});
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (req != PICK_FILE || res != RESULT_OK || data == null || data.getData() == null) return;
        try {
            String text = readUri(data.getData());
            if (text != null) deliver(text);
        } catch (Exception e) { }
    }

    @Override
    protected void onDestroy() { if (live == this) live = null; super.onDestroy(); }

    /** Calls window.LaSpesa[fn](text) in the page. */
    void call(final String fn, final String text) {
        runOnUiThread(new Runnable() { public void run() {
            if (pageReady && live == MainActivity.this) web.evaluateJavascript("window.LaSpesa && LaSpesa." + fn + " && LaSpesa." + fn + "(" + JSONObject.quote(text) + ")", null);
        }});
    }

    void confirm(Intent ask) { away = true; startActivity(ask); }

    void openUrl(String url) {
        away = true;
        try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception e) { }
    }

    void setBars(String color, boolean light) {
        Window w = getWindow();
        int c = Color.parseColor(color);
        w.setStatusBarColor(c);
        w.setNavigationBarColor(c);
        int flags = w.getDecorView().getSystemUiVisibility();
        if (light) flags |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
        else flags &= ~View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
        w.getDecorView().setSystemUiVisibility(flags);
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.handleBack && window.handleBack()", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String v) {
                if (!"true".equals(v)) MainActivity.super.onBackPressed();
            }
        });
    }

    class Bridge {
        private Vibrator vib() { return (Vibrator) getSystemService(Context.VIBRATOR_SERVICE); }

        /* The cooking guide keeps the screen on while it is open */
        @JavascriptInterface
        public void awake(final boolean on) {
            runOnUiThread(new Runnable() { public void run() {
                if (on) getWindow().addFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                else getWindow().clearFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            } });
        }

        @JavascriptInterface
        public void pulse(int ms) {
            Vibrator v = vib(); if (v != null) v.vibrate(Math.max(5, Math.min(ms, 200)));
        }

        @JavascriptInterface
        public void buzz() {
            Vibrator v = vib(); if (v == null) return;
            v.vibrate(new long[]{0, 60, 80, 60, 80, 160, 120, 40, 60, 40}, -1);
        }

        @JavascriptInterface
        public void copy(final String text) {
            runOnUiThread(new Runnable() { public void run() {
                ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                if (cm != null) cm.setPrimaryClip(ClipData.newPlainText("La Spesa", text));
            }});
        }

        /** Reads the whole clipboard directly, so the keyboard's clipboard can't cut long lists short. */
        @JavascriptInterface
        public String paste() {
            try {
                ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                if (cm == null || !cm.hasPrimaryClip()) return "";
                ClipData clip = cm.getPrimaryClip();
                if (clip == null) return "";
                StringBuilder sb = new StringBuilder();
                for (int k = 0; k < clip.getItemCount(); k++) {
                    CharSequence cs = clip.getItemAt(k).coerceToText(MainActivity.this);
                    if (cs != null) sb.append(cs);
                }
                return sb.toString();
            } catch (Exception e) { return ""; }
        }

        @JavascriptInterface
        public void pickFile() {
            runOnUiThread(new Runnable() { public void run() {
                Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("*/*");
                i.putExtra(Intent.EXTRA_MIME_TYPES, new String[]{"application/json", "text/plain", "text/json", "application/octet-stream"});
                away = true;
                try { startActivityForResult(i, PICK_FILE); } catch (Exception e) {
                    Intent g = new Intent(Intent.ACTION_GET_CONTENT);
                    g.addCategory(Intent.CATEGORY_OPENABLE);
                    g.setType("*/*");
                    try { startActivityForResult(g, PICK_FILE); } catch (Exception e2) { }
                }
            }});
        }

        @JavascriptInterface
        public void share(final String text) {
            runOnUiThread(new Runnable() { public void run() {
                Intent i = new Intent(Intent.ACTION_SEND);
                i.setType("text/plain");
                i.putExtra(Intent.EXTRA_TEXT, text);
                away = true;
                try { startActivity(Intent.createChooser(i, "La Spesa")); } catch (Exception e) { }
            }});
        }

        /** The dog for the app icon. Unknown ones are ignored. */
        @JavascriptInterface
        public void icon(final String pet) {
            runOnUiThread(new Runnable() { public void run() {
                for (String[] i : ICONS) if (i[0].equals(pet)) icon = pet;
            }});
        }

        @JavascriptInterface
        public String version() {
            try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionName; } catch (Exception e) { return ""; }
        }

        @JavascriptInterface
        public int code() {
            try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionCode; } catch (Exception e) { return 0; }
        }

        /** Asks GitHub for the releases; the answer goes to LaSpesa.releases(). */
        @JavascriptInterface
        public void updates() { Updater.check(MainActivity.this); }

        /** Downloads a release of this app and hands it to Android's installer; LaSpesa.updating() follows it. */
        @JavascriptInterface
        public void install(final String url) { Updater.install(MainActivity.this, url); }

        @JavascriptInterface
        public void open(final String url) {
            runOnUiThread(new Runnable() { public void run() { openUrl(url); }});
        }

        @JavascriptInterface
        public void bars(final String color, final boolean light) {
            runOnUiThread(new Runnable() { public void run() {
                try { setBars(color, light); } catch (Exception e) { }
            }});
        }
    }
}
