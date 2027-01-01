(() => {
  if (!A || !A.updates || !A.install || !A.code) return;
  const FILES = "https://github.com/Ciprognola/la-spesa/releases/", EVERY = 12 * 3600e3;
  let asked = false, going = false, failed = false;
  const mine = A.code(), fresh = () => prefs.up && prefs.up.code > mine ? prefs.up : null;
  function newest(txt){
    let all; try { all = JSON.parse(txt); } catch(_){ return null; }
    if (!Array.isArray(all)) return null;
    const ok = all.filter(r => r && !r.draft && /^v\d/.test(r.tag_name || "")).map(r => {
      const m = [...String(r.body || "").matchAll(/versionCode\D{0,3}(\d+)/g)].pop(), a = (r.assets || []).find(x => /\.apk$/.test(x.name || "") && String(x.browser_download_url).startsWith(FILES + "download/"));
      return m && a ? { code: +m[1], name: String(r.tag_name).replace(/^v/, ""), notes: String(r.body).slice(0, 6000), url: a.browser_download_url, page: FILES + "tag/" + encodeURIComponent(r.tag_name) } : null;
    }).filter(Boolean).sort((a, b) => b.code - a.code);
    return ok[0] || { code: 0 };
  }
  /* The notes are Markdown: bold and bullets are enough */
  const nice = md => { const L = md.replace(/`/g, "").split("\n").filter(x => x.trim() && !/versionCode\D{0,3}\d+\.?$/.test(x.trim())), b = x => esc(x).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\[(.+?)\]\(.+?\)/g, "$1");
    return L.map(x => /^\s*[-*] /.test(x) ? `<li>${b(x.replace(/^\s*[-*] /, ""))}</li>` : `</ul><p>${b(x)}</p><ul>`).join("").replace(/^/, "<ul>").concat("</ul>").replace(/<ul><\/ul>/g, ""); };
  const say = (x, bad) => { const el = $("upSay"); if (el){ el.textContent = x; el.classList.toggle("err", !!bad); } };
  function sheetNew(u){
    failed = false;
    openSheet(`<h3>${esc(t("upReady", { x: u.name }))}</h3><p class="tip">${esc(t("upKeep"))}</p><div class="upnotes">${nice(u.notes)}</div><p class="tip" id="upSay" role="status"></p>
      <div class="btns"><button class="btn" type="button" data-close>${esc(t("upLater"))}</button><button class="btn primary" type="submit" id="upGo">${esc(t("upGo"))}</button></div>`, () => {
      if (failed){ A.open(u.page); return; }
      if (going) return; going = true; $("upGo").disabled = true; say(t("upPc", { x: 0 })); A.install(u.url);
    });
  }
  window.Update = {
    row: (li, val) => li("update", fresh() ? t("upTo", { x: fresh().name }) : t("upT"), "", val(fresh() ? "●" : t("upV", { x: VERSION }))),
    open(){
      const u = fresh(); if (u){ sheetNew(u); return; }
      asked = true; openSheet(`<h3>${esc(t("upT"))}</h3><p class="tip" id="upSay" role="status">${esc(t("upLook"))}</p><div class="btns"><button class="btn" type="button" data-close>${esc(t("close"))}</button></div>`, null); A.updates();
    }
  };
  LaSpesa.releases = txt => {
    const u = newest(txt), byHand = asked && !!$("upSay"); asked = false;
    if (!u){ if (byHand) say(t("upOff")); return; }
    prefs.upAt = Date.now(); prefs.up = u.code > mine ? u : null;
    if (!prefs.up){ persist(); if (byHand) say(t("upNone")); return; }
    if (byHand){ prefs.upSeen = u.code; persist(); sheetNew(u); return; }
    if (prefs.upSeen !== u.code && sheet.hidden && !prefs.fresh){ prefs.upSeen = u.code; toast(t("upReady", { x: u.name }), t("upSee"), () => sheetNew(u)); }
    persist();
  };
  LaSpesa.updating = st => {
    if (/^\d+$/.test(st)){ say(t("upPc", { x: st })); return; }
    if (st === "ask"){ say(t("upAsk")); return; }
    going = false; const b = $("upGo"); if (b) b.disabled = false;
    if (st === "stopped") say("");
    if (st === "error"){ failed = true; say(t("upErr"), true); if (b) b.textContent = t("upWeb"); }
  };
  if (prefs.up && prefs.up.code <= mine){ delete prefs.up; persist(); }
  if (!prefs.fresh && !(Date.now() - (prefs.upAt || 0) < EVERY)) setTimeout(() => A.updates(), 4000);
})();
