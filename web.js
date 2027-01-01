"use strict";
/* What only the web version has: installing it, working offline, and the browser's own ways for things that the Android app does itself. */
(() => {
  const TXT = {
    en: { row: "Put it on your home screen", t: "Put La Spesa on your home screen", why: "It opens like an app, also without internet.", s1: "Tap Share", s1b: "in Safari. If you don't see it, tap ••• first.", s2: "Tap “Add to Home Screen”", s3: "Open La Spesa from there", keep: "Do this before you make a list: lists made in the browser don't move along.", go: "Install", later: "Stay in the browser" },
    it: { row: "Mettila nella schermata Home", t: "Metti La Spesa nella schermata Home", why: "Si apre come un'app, anche senza internet.", s1: "Tocca Condividi", s1b: "in Safari. Se non lo vedi, tocca prima •••.", s2: "Tocca “Aggiungi alla schermata Home”", s3: "Apri La Spesa da lì", keep: "Fallo prima di creare una lista: quelle fatte nel browser non passano di là.", go: "Installa", later: "Resto nel browser" },
    fr: { row: "Mettre sur l'écran d'accueil", t: "Mettez La Spesa sur l'écran d'accueil", why: "Elle s'ouvre comme une app, même sans internet.", s1: "Touchez Partager", s1b: "dans Safari. Si vous ne le voyez pas, touchez d'abord •••.", s2: "Touchez « Sur l'écran d'accueil »", s3: "Ouvrez La Spesa de là", keep: "Faites-le avant de créer une liste : celles du navigateur ne suivent pas.", go: "Installer", later: "Rester dans le navigateur" },
    nl: { row: "Zet op je beginscherm", t: "Zet La Spesa op je beginscherm", why: "Ze opent als een app, ook zonder internet.", s1: "Tik op Deel", s1b: "in Safari. Zie je die niet, tik dan eerst op •••.", s2: "Tik op ‘Zet op beginscherm’", s3: "Open La Spesa van daaruit", keep: "Doe dit voor je een lijst maakt: lijsten uit de browser verhuizen niet mee.", go: "Installeren", later: "In de browser blijven" }
  };
  const w = k => (TXT[uiLang()] || TXT.en)[k];
  const iOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.platform || "") && navigator.maxTouchPoints > 1);
  const installed = navigator.standalone === true || matchMedia("(display-mode: standalone)").matches;
  let ask = null;   // Chrome's own install question

  function sheetInstall(){
    openSheet(`<h3>${esc(w("t"))}</h3><p class="tip">${esc(w("why"))}</p>
      ${ask ? "" : `<ol class="jdo"><li><b>${esc(w("s1"))} <svg class="wshare" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3m0 0L8 7m4-4l4 4M7 11H5v10h14V11h-2"/></svg></b><p>${esc(w("s1b"))}</p></li><li><b>${esc(w("s2"))}</b></li><li><b>${esc(w("s3"))}</b></li></ol>`}
      <p class="tip">${esc(w("keep"))}</p>
      <div class="btns"><button class="btn" type="button" data-close>${esc(w("later"))}</button>${ask ? `<button class="btn primary" type="submit">${esc(w("go"))}</button>` : ""}</div>`,
      ask ? () => { const a = ask; ask = null; closeSheet(); a.prompt(); } : null);
  }
  addEventListener("beforeinstallprompt", e => { e.preventDefault(); ask = e; });
  addEventListener("appinstalled", () => { ask = null; });
  /* The place in the menu where the Android app has its updates: here a new version comes by itself */
  window.Update = { row: li => !installed && (iOS || ask) ? li("update", w("row"), w("why")) : "", open: sheetInstall };
  if (iOS && !installed && prefs.fresh && !SAMPLE) sheetInstall();

  /* The phone's own share window for the list */
  const action = menuAction;
  menuAction = m => {
    if (m !== "share" || !navigator.share){ action(m); return; }
    closeSheet(); navigator.share({ text: asText() }).catch(e => { if (e.name !== "AbortError") copy(asText(), t("copiedText")); });
  };
  /* A list as a file: on Android you open it with the app, here the app opens it */
  document.addEventListener("click", e => { if (e.target.closest("[data-openfile]")) pickFile(); });

  /* The bar of the phone follows the theme, the icon for the home screen follows the dog */
  const bar = () => document.querySelector("meta[name=theme-color]").setAttribute("content", document.documentElement.dataset.theme === "dark" ? "#111a15" : "#e4ece2");
  new MutationObserver(bar).observe(document.documentElement, { attributeFilter: ["data-theme"] }); bar();
  syncIcon = () => { const l = document.querySelector("link[rel=apple-touch-icon]"), h = `icons/${petKey()}-180.png`; if (l.getAttribute("href") !== h) l.setAttribute("href", h); };
  syncIcon();

  if (installed && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  if ("serviceWorker" in navigator && /^http/.test(location.protocol)){
    const had = !!navigator.serviceWorker.controller; let again = false;
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(r => {
      /* A version that was fetched last time takes over now, before you start */
      if (had && r.waiting){ navigator.serviceWorker.addEventListener("controllerchange", () => { if (!again){ again = true; location.reload(); } }); r.waiting.postMessage("go"); }
    }).catch(() => {});
  }
})();
