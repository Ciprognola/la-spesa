"use strict";
const Welcome = (() => {
  const el = $("welcome"), body = $("wBody"); let step = 0, replay = false, mock = false, timers = [], alive = 0, loopT = 0, f = 0, x = 0, to = 0, posing = "", poseTo = 0, pend = false;
  const isOpen = () => !el.hidden, X = () => ({ x: pet().name });
  const later = (fn, ms) => { const my = alive; timers.push(setTimeout(() => { if (my === alive && isOpen()) fn(); }, reduce ? Math.min(ms, 60) : ms)); };
  const stop = () => { alive++; timers.forEach(clearTimeout); timers = []; };
  const act = (p, ms) => { posing = p; poseTo = Date.now() + ms; };
  const px = (n, s) => `<canvas class="wpx" width="12" height="12" data-ic="${n}" style="width:${s}px;height:${s}px" aria-hidden="true"></canvas>`;
  const paintIcons = r => r.querySelectorAll("[data-ic]").forEach(c => { const g = c.getContext("2d"), im = icon(c.dataset.ic); g.imageSmoothingEnabled = false; g.clearRect(0, 0, 12, 12); g.drawImage(im, (12 - im.width) >> 1, (12 - im.height) >> 1); });
  /* the dog on its own lane: one stop further per step, the bone is at the end */
  function tick(){
    if (document.hidden) return; f++; const cv = $("wDog"), lane = $("wLane"), W = lane.clientWidth - 140; to = Math.min(1, Math.max(0, step / seq().length)) * W;
    const d = to - x, go = Math.abs(d) > 3; x = go && !reduce ? x + Math.sign(d) * Math.min(9, Math.abs(d)) : to; cv.style.left = x + "px";
    drawDog(cv, go && !reduce ? "walk" + f % 4 : Date.now() < poseTo ? (posing === "roll" ? "roll" + (f >> 2) % 2 : posing === "wag" ? (f % 4 < 2 ? "sit2" : "sit3") : posing) : f % 40 < 2 ? "sit1" : f % 40 > 32 ? "sit3" : "sit0", go && d < 0 && !reduce);
    if (step === 0) body.querySelectorAll("[data-wcv]").forEach(c => drawDog(c, c.dataset.wcv === petKey() && !reduce ? (f % 6 < 3 ? "sit2" : "sit3") : "sit0", false, c.dataset.wcv));
  }

  /* ---------- the plays ---------- */
  const glow = q => { body.querySelectorAll(".tapme").forEach(b => b.classList.remove("tapme")); const g = [...body.querySelectorAll(q)]; g.forEach(b => b.classList.add("tapme")); if (g.length === 1) setTimeout(() => { if (g[0].isConnected) g[0].scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" }); }, reduce ? 0 : 420); };
  const done = () => { glow("#none"); pend = false; foot(); act("wag", 1500); Sfx.section(); haptic("mid"); $("wNext").focus({ preventScroll: true }); };
  const collect = { k: "w1", html: () => `<div class="wphone"><div class="wloose"><button type="button" class="wmsg" data-w="put">${esc(t("w1msg"))}</button><button type="button" class="wlink" data-w="put">🔗 giallozafferano.it/carbonara</button></div><div class="wdrop"><b>${esc(t("w1box"))}</b><div class="wslot"></div></div></div>`,
    start(){ glow("[data-w=put]"); }, tap(b){ b.disabled = true; b.classList.remove("tapme"); b.classList.add("fly"); Sfx.plop(); haptic("tick"); later(() => { b.classList.remove("fly"); body.querySelector(".wslot").append(b); b.classList.add("in"); if (!body.querySelector(".wloose button")) done(); }, 420); } };
  const sorted = () => { const r = window.LS_local.parse(t("w1msg"), uiLang()).rows.map(x => [x.name, x.aisle]), P = window.LS_PRODUCTS, L = uiLang() === "it" ? "it" : "en"; return r.concat([[P.spaghetti[L], "grocery", "180 g"], [P.guanciale[L], "deli", "75 g"]]); };
  const sort = { k: "w2", html: () => `<div class="wphone"><div class="wbar" style="background:var(--ink);color:var(--bg)">La Spesa</div><div class="wlist"></div><button type="button" class="btn primary" data-w="sort">${esc(t("w2b"))}</button></div>`,
    start(){ glow("[data-w=sort]"); }, tap(b){ b.hidden = true; glow("#none"); Sfx.plop(); haptic("tick"); const L = body.querySelector(".wlist"), i = AISLE_COL[uiLang()];
      L.innerHTML = sorted().map(([n, a, q]) => `<div class="wrow">${px(iconOf({ name: n, tr: {}, aisle: a, fx: "" }), 26)}<span class="wn">${esc(n)}<small>${esc(AISLE_ROW[a].r[i])}</small></span>${q ? `<b>${q}</b>` : ""}</div>`).join(""); paintIcons(L);
      [...L.children].forEach((r, i) => { r.style.setProperty("--i", i); later(() => Sfx.tick(i / 5), 200 + i * 200); }); later(done, 1500); } };
  /* the screens, in order */
  const seq = () => ["hello", "how", ...(replay ? [] : ["store"]), "pick", ...(mock ? [collect, sort] : [])], day = () => prefs.day || {}, onlyAI = () => !LOCAL_LANGS.includes(uiLang());
  const howCard = k => `<button type="button" class="how ${k}${how() === k ? " on" : ""}${k === "local" && onlyAI() ? " off" : ""}" data-whow="${k}" aria-pressed="${how() === k}"${k === "local" && onlyAI() ? ` disabled` : ""}><b>${esc(t(k === "ai" ? "howA" : "howL"))}</b><ul>${[1, 2, 3, 4].map(i => `<li${i > 2 ? ` class="no"` : ""}>${esc(t((k === "ai" ? "howA" : "howL") + i, { n: window.LS_DISHES.length }))}</li>`).join("")}</ul>${k === "local" && onlyAI() ? `<span class="only">${esc(t("howOnly"))}</span>` : ""}</button>`,
    go1 = (k, real) => `<button type="button" class="go1${real ? " real" : ""}" data-wgo="${k}"><span class="tagx">${esc(t(real ? "realTag" : "pracTag"))}</span><b>${esc(t(real ? "pickR" : "pickP"))}</b><p>${esc(t((real ? "pickR" : "pickP") + (how() === "ai" ? "a" : "l")))}</p></button>`;

  /* ---------- screens ---------- */
  function draw(dir){
    stop(); const S = seq(), P = S[step], play = typeof P === "object", N = S.length; let h;
    if (P === "hello") h = `<h2 class="whello">${esc(t("wHello"))}</h2><div class="wlangs" role="group" aria-label="${esc(t("lang"))}">${["en", "it", "fr", "nl"].map(l => `<button type="button" data-wl="${l}" aria-pressed="${uiLang() === l}" class="${uiLang() === l ? "on" : ""}">${esc(LANGS[l])}</button>`).join("")}</div><p class="wtext">${esc(t("wPick"))}</p>
      <div class="jpets">${petList().map(([k, p]) => `<button type="button" class="jpet${petKey() === k ? " on" : ""}${petOpen(k) ? "" : " locked"}" data-wp="${k}" aria-pressed="${petKey() === k}"${petOpen(k) ? "" : ` aria-disabled="true"`}><span class="stage"><canvas width="56" height="58" data-wcv="${k}"></canvas>${petOpen(k) ? "" : `<span class="lock"><svg viewBox="0 0 24 24"><path d="M7 11V8a5 5 0 0110 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/><rect x="4.5" y="11" width="15" height="10" rx="2.5" fill="currentColor"/></svg></span>`}</span><b>${esc(p.name)}</b><small>${esc(!petOpen(k) ? t("jLocked") : p.sub ? p.sub[uiLang()] || p.sub.it : t("jUsagi"))}</small></button>`).join("")}</div>`;
    else if (P === "how") h = `<h2>${esc(t("howT"))}</h2><p class="wtext">${esc(t("howS"))}</p><div class="hows">${howCard("local")}${howCard("ai")}</div>`;
    else if (P === "store") h = `<h2>${esc(t("jStoreTitle"))}</h2><p class="wtext">${esc(t("wStoreS", X()))}</p><div class="jstores">${Object.entries(window.LS_STORES).map(([k, s]) => { const on = (day().store || "other") === k; return `<button type="button" class="jstore${on ? " on" : ""}" data-wstore="${k}" aria-pressed="${on}" style="--sc:${s.main}"><canvas width="92" height="52" data-scene="${k}"></canvas><b>${esc(s.name || t("jOther"))}</b></button>`; }).join("")}</div>${(day().store || "other") === "other" ? `<div class="field"><label for="wOther">${esc(t("jOtherName"))}</label><input id="wOther" value="${esc(day().other || "")}" maxlength="40"></div>` : ""}${how() === "ai" ? labelRow(day().store, window.LS_labelLang(day().store, (day().langs || [])[0], uiLang())) : ""}`;
    else if (P === "pick") h = `<h2>${esc(t("pickT"))}</h2><p class="wtext">${esc(t("pickS"))}</p>${go1("real", true)}${go1("mock", false)}`;
    else h = `<span class="prac">${esc(t("pracTag"))}</span><h2>${esc(t(P.k))}</h2><p class="wtext">${esc(t(P.k + "t", X()))}</p>${P.html()}`;
    body.innerHTML = `<div class="jpane ${dir < 0 ? "bk" : "fw"}">${h}</div>`; body.scrollTop = 0; paintIcons(body); body.querySelectorAll("[data-scene]").forEach(cv => { const g = cv.getContext("2d"); g.imageSmoothingEnabled = false; paintScene(g, 92, 52, 43, cv.dataset.scene, 0); });
    $("wDots").innerHTML = S.map((_, i) => i).filter(i => !replay || i).map(i => `<i class="${i < step ? "done" : i === step ? "now" : ""}"></i>`).join("");
    const first = step === (replay ? 1 : 0); $("wBack").textContent = first ? (replay ? "×" : "") : "‹"; $("wBack").setAttribute("aria-label", t(first ? "close" : "jBack"));
    el.classList.toggle("nolane", !play); pend = play; foot(); if (play) P.start(); tick();
  }
  function foot(){
const P = seq()[step], last = P === sort; $("wNext").textContent = step === 0 ? t("wGo", X()) : pend ? t("wTap") : t(last ? "wTryL" : "wNext"); $("wNext").disabled = pend; $("wNext").hidden = P === "pick"; $("wTry").hidden = !last && P !== "pick"; $("wTry").textContent = t(last ? "wSkip" : "wLater");
  }
  function open(again){ replay = !!again; mock = false; step = replay ? 1 : Math.min(seq().length - 1, prefs.wstep || 0); closeSheet(); el.hidden = false; document.body.style.overflow = "hidden"; x = 0; clearInterval(loopT); loopT = setInterval(tick, 115); draw(1); }
  function hide(){ stop(); clearInterval(loopT); el.hidden = true; document.body.style.overflow = ""; }
  /* go: on to the tutorial. Otherwise straight to the main page, which asks for a first list. */
  function finish(go){
    if (!replay){ delete prefs.fresh; delete prefs.wstep; persist(); }
    hide(); render(); Dog.refit(progress().p); if (go){ Journey[go](); return; } if (!replay){ enter(); if (!Dog.react("hello")) Dog.jump(); Dog.say(line("start"), 2600); }
  }
  function next(){ if (pend) return; if (seq()[step] === "pick") return; if (step === seq().length - 1){ finish("tutorial"); return; } if (step === 0) Sfx.bark(); else Sfx.pop(); step++; if (!replay && !mock){ prefs.wstep = step; persist(); } draw(1); }
  function back(){ if (step === (replay ? 1 : 0)){ if (!replay) return false; hide(); return true; } step--; if (seq()[step] === "pick") mock = false; if (!replay){ prefs.wstep = step; persist(); } draw(-1); return true; }
  el.addEventListener("click", e => {
    if (e.target.closest("#wDog")){ act(pet().acts ? "roll" : "wag", 1400); Sfx.bark(); return; }
    const b = e.target.closest("button"); if (!b || b.disabled) return; const s = b.dataset;
    if (b.id === "wNext") next(); else if (b.id === "wBack") back(); else if (b.id === "wTry") finish(false);
    else if (s.wl){ prefs.lang = s.wl; persist(); Sfx.pop(); draw(1); body.firstChild.style.animation = "none"; }
    else if (s.wp){ if (!petOpen(s.wp)){ b.classList.remove("no"); void b.offsetWidth; b.classList.add("no"); Sfx.untick(); haptic("mid"); return; } prefs.pet = s.wp; persist(); Dog.redraw(); Sfx.bark(); draw(1); body.firstChild.style.animation = "none"; }
    else if (s.whow){ prefs.how = s.whow; persist(); Sfx.pop(); draw(1); body.firstChild.style.animation = "none"; }
    else if (s.wstore){ prefs.day = Object.assign({}, day(), { store: s.wstore }); persist(); window.LS_STORES[s.wstore].chime.forEach((k, i) => Sfx.note(k, i * .11)); draw(1); body.firstChild.style.animation = "none"; }
    else if (s.label){ prefs.day = Object.assign({}, day(), { langs: [...new Set([s.label, uiLang()])], own: false }); persist(); Sfx.pop(); draw(1); body.firstChild.style.animation = "none"; }
    else if (s.wgo === "real") finish("first"); else if (s.wgo){ if (how() === "ai") finish("tutorial"); else { mock = true; step++; Sfx.pop(); draw(1); } }
    else if (s.w) seq()[step].tap(b);
  });
  el.addEventListener("input", e => { if (e.target.id === "wOther"){ prefs.day = Object.assign({ store: "other" }, day(), { other: e.target.value }); persist(); } });
  return { open, isOpen, back, end(){ if (isOpen()){ replay = false; delete prefs.fresh; delete prefs.wstep; persist(); hide(); } } };
})();
