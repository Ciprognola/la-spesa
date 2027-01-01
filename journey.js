"use strict";
/* A chain in several countries (Lidl): which language its labels have. Also in the welcome. */
const labelRow = (k, on) => { const s = window.LS_STORES[k]; return s && s.langs ? `<h2>${esc(t("jLabels", { x: s.name }))}</h2><div class="jlangs jlabels" role="group" aria-label="${esc(t("jLabels", { x: s.name }))}">${s.langs.map(l => `<button type="button" data-label="${l}" aria-pressed="${on === l}" class="${on === l ? "on" : ""}"><span>${esc(LANGS[l])}</span></button>`).join("")}</div>` : ""; };
const Journey = (() => {
  const KEY = K.journey, el = $("journey"), body = $("jBody"), STEPS = 4;
  let d = null, timer = 0, frame = 0, busy = false, dir = 1;
  const today = () => { const n = new Date(); return n.getFullYear() + "-" + String(n.getMonth() + 1).padStart(2, "0") + "-" + String(n.getDate()).padStart(2, "0"); };
  const save = () => { if (d) put(KEY, d); };
  const both = () => d.step === 2 && LOCAL_LANGS.includes(uiLang()) && !d.tut;
  const store = () => window.LS_STORES[d.store] || window.LS_STORES.other;
  const storeName = () => d.store === "other" ? d.other.trim() || t("store") : store().name;
  const isOpen = () => !el.hidden;
  const langsFor = (st, was) => [...new Set([window.LS_labelLang(st, was, uiLang()) || uiLang(), uiLang()])];   // until the user picks languages, they follow the supermarket
  const putFirst = l => { d.langs = [l, ...d.langs.filter(x => x !== l)]; };
  function fresh(){
    const last = prefs.day || {}, st = last.store || window.LS_storeKey(list), u = uiLang();
    const own = last.langs && last.langs.length && last.own !== false, langs = own ? last.langs.slice() : langsFor(st, (last.langs || [])[0]);
    return { step: 0, open: true, pet: prefs.pet || "usagi", store: st, other: last.other || "", langs, own, text: "", links: [], draft: "", raw: false, answer: "", copied: false, main: LOCAL_LANGS.includes(last.main) ? last.main : u === "it" ? "it" : "en", dishes: [], people: prefs.people || 2, fix: {}, from: "all", find: "" };
  }
  function open(resume){
    const old = load(KEY, null); d = old && (resume || !old.tut && (old.text || old.links.length || (old.dishes || []).length)) ? Object.assign(fresh(), old, { open: true }) : fresh();
    if (!window.LS_STORES[d.store]) d.store = "other"; d.step = Math.min(STEPS - 1, Math.max(0, d.step)); if (d.step === 3 && how() === "local" && d.links.length) d.step = 2; busy = false; openDishes = false; if (!d.raw) put1(d.text, true);
    if (hunt) endHunt(); if ($("treat")) $("treat").remove(); closeSheet(); closeParty(); if (document.body.classList.contains("editing")) setEditing(false);
    el.hidden = false; document.body.style.overflow = "hidden"; save(); draw();
    clearInterval(timer); timer = setInterval(tick, 115); tick();
  }
  function hide(keep){ if (busy) return; el.hidden = true; document.body.style.overflow = ""; clearInterval(timer); if (keep){ d.open = false; save(); } else { try { localStorage.removeItem(KEY); } catch(e){} d = null; } }
  function back(){ if (busy) return true; if (d.step === 0) hide(true); else { d.step--; dir = -1; save(); draw(); } return true; }

  /* ---------- the strip on top: the chosen supermarket, with Usagi walking one stop further per step ---------- */
  let walkUntil = 0, shown = -1;
  function tick(){
    if (document.hidden || !d) return; frame++;
    const cv = $("jScene"), W = Math.ceil(el.clientWidth / 1.75); if (cv.width !== W) cv.width = W;
    if (frame % 5 === 1 || shown !== d.step + d.store){ const g = cv.getContext("2d"); g.imageSmoothingEnabled = false; paintScene(g, W, 60, 50, d.store, reduce ? 0 : Math.floor(frame / 5)); }
    if (shown !== d.step + d.store){ const n = Math.min(d.step, STEPS); $("jDog").style.left = `calc(${n / STEPS} * (100% - 140px))`; if (!reduce) walkUntil = frame + 8; shown = d.step + d.store; }
    const w = frame < walkUntil, c = frame % 40; drawDog($("jDogCv"), busy && !reduce ? "walk" + frame % 4 : w ? "walk" + frame % 4 : c < 2 ? "sit1" : c > 30 ? "sit3" : "sit0", w && dir < 0, d.pet !== petKey() ? d.pet : undefined);
    drawCart($("jCart"), d.links.map(() => "star").concat(d.text ? ["bag"] : []), w || busy ? frame / 2 : 0, store().cart);
    $("jSign").textContent = storeName() || t("jOther"); $("jSign").style.background = store().main; $("jSign").style.color = store().ink || "#fff";
  }

  /* ---------- screens ---------- */
  const petCard = (k, p) => `<button type="button" class="jpet${d.pet === k ? " on" : ""}${petOpen(k) ? "" : " locked"}" data-pet="${k}" aria-pressed="${d.pet === k}"${petOpen(k) ? "" : ` aria-disabled="true"`}>
      <span class="stage"><canvas width="56" height="58" data-petcv="${k}"></canvas>${!petOpen(k) ? `<span class="lock"><svg viewBox="0 0 24 24"><path d="M7 11V8a5 5 0 0110 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/><rect x="4.5" y="11" width="15" height="10" rx="2.5" fill="currentColor"/></svg></span>` : ""}</span>
      <b>${esc(p.name)}</b><small>${esc(!petOpen(k) ? t("jLocked") : p.sub ? p.sub[uiLang()] || p.sub.it : t("jUsagi"))}</small></button>`;
  const aiKey = () => window.LS_AIS[prefs.ai] ? prefs.ai : "", aiUrl = () => (window.LS_AIS[aiKey()] || {}).url || "";
  const screens = [
    () => `<h2>${esc(t("jPetTitle"))}</h2><div class="jpets">${petList().map(([k, p]) => petCard(k, p)).join("")}</div>`,
    () => `<h2>${esc(t("jStoreTitle"))}</h2><div class="jstores">${Object.entries(window.LS_STORES).map(([k, s]) => `<button type="button" class="jstore${d.store === k ? " on" : ""}" data-store="${k}" aria-pressed="${d.store === k}" style="--sc:${s.main}"><canvas width="92" height="52" data-scene="${k}"></canvas><b>${esc(s.name || t("jOther"))}</b></button>`).join("")}</div>
      ${d.store === "other" ? `<div class="field"><label for="jOther">${esc(t("jOtherName"))}</label><input id="jOther" value="${esc(d.other)}" maxlength="40"></div>` : ""}
      ${how() === "ai" ? labelRow(d.store, d.langs[0]) : ""}
      <h2>${esc(t(how() === "local" ? "lcLang" : "jLangTitle"))}</h2>${how() === "local" ? `<div class="jlangs">${LOCAL_LANGS.map(l => `<button type="button" data-main="${l}" aria-pressed="${d.main === l}" class="${d.main === l ? "on" : ""}"><span>${esc(LANGS[l])}</span></button>`).join("")}</div>` : `<p class="tip">${esc(t("jLangTip"))}</p>
      <div class="jlangs">${LANG_CODES.map(l => { const i = d.langs.indexOf(l); return `<button type="button" data-lang="${l}" aria-pressed="${i >= 0}" class="${i >= 0 ? "on" : ""}">${i >= 0 ? `<i>${i + 1}</i>` : ""}<span>${esc(LANGS[l])}${i === 0 ? `<small>${esc(t("jLabel"))}</small>` : i > 0 ? `<small>${esc(t("jTrans"))}</small>` : ""}</span></button>`; }).join("")}</div>`}`,
    () => `${d.tut ? `<span class="prac">${esc(t("pracTag"))}</span>` : ""}<h2>${esc(t("jTextTitle"))}</h2>${d.tut ? `<p class="lnote">${esc(t("tutEx"))}</p><br>` : `<p class="tip">${esc(t(both() ? "lcTextTip" : "jTextTip"))}</p>`}${writer(t(both() ? "lcPh" : "jTextPh"))}
      <h2>${esc(t("jLinkTitle"))}</h2><p class="tip">${esc(t("jLinkTip"))}</p>
      <ul class="jlinks" id="jpLinks">${linkRows()}</ul>
      <div class="jadd"><input id="jLink" type="url" inputmode="url" aria-label="${esc(t("link"))}" placeholder="https://…"><button type="button" class="btn" data-paste="link" aria-label="${esc(t("jPaste"))}">📋</button><button type="button" class="btn primary" data-addlink>${esc(t("add"))}</button></div>${both() ? dishes() : ""}`,
    () => how() === "local" ? review() : `${d.tut ? `<span class="prac">${esc(t("pracTag"))}</span>` : ""}<h2>${esc(t("jClaudeTitle"))}</h2>${d.tut ? `<p class="lnote">${esc(t("tutAI"))}</p><br>` : ""}
      <ol class="jdo"><li class="${d.copied ? "ok" : ""}"><b>${esc(t("jCopyTitle"))}</b><p>${esc(t("jCopyTip"))}</p><div class="btns"><button class="btn primary" type="button" data-copy>${esc(d.copied ? "✓ " + t("jCopied") : t("jCopy"))}</button>${A && A.share ? `<button class="btn" type="button" data-shareprompt>${esc(t("jShare"))}</button>` : ""}</div>${d.copied ? `<p class="jprev">${esc(t("jStarts"))}<br>“${esc(window.LS_PROMPT_START)}…”</p>` : ""}</li>
      <li><b>${esc(t("jOpenTitle"))}</b><p>${esc(t("jOpenTip"))}</p><div class="wais" role="group" aria-label="${esc(t("aiWhich"))}">${Object.entries(window.LS_AIS).map(([k, a]) => `<button type="button" data-ai="${k}" aria-pressed="${aiKey() === k}" class="${aiKey() === k ? "on" : ""}"><i style="background:${a.color}">${esc(a.name ? a.name[0] : "?")}</i>${esc(a.name || t("aiOther"))}</button>`).join("")}</div>${aiUrl() ? `<div class="btns"><button class="btn" type="button" data-ai-open>${esc(t("aiOpen", { x: window.LS_AIS[aiKey()].name }))}</button></div>` : ""}</li>
      <li class="${d.answer ? "ok" : ""}"><b>${esc(t("jAnswerTitle"))}</b><div class="btns"><button class="btn" type="button" data-paste="answer">📋 ${esc(t("jPaste"))}</button><button class="btn" type="button" data-openfile>📂 ${esc(t("fileBtn"))}</button></div><div class="field"><textarea id="jAnswer" aria-label="${esc(t("jAnswerTitle"))}" placeholder='{ "sections": [ … ] }'>${esc(d.answer)}</textarea></div></li></ol>`
  ];
  const lines = () => d.text.split("\n").map(x => x.trim()).filter(Boolean), local = () => how() === "local", mine = () => load(K.words, {});
  function put1(txt, all){   // adds a text to the lines; all: the text is all there is
    const r = window.LS_local.tidy(txt, local() ? d.main : u2(), mine(), !local()); r.links.forEach(u => { if (!d.links.includes(u)) d.links.push(u); }); d.text = (all ? r.lines : lines().concat(r.lines)).join("\n"); return r.lines.length + r.links.length;
  }
  const look = s => { const r = window.LS_local.look(s, local() ? d.main : u2(), mine()); if (!local()){ r.fix = null; if (r.kind === "new"){ r.name = s; r.qty = ""; } else if (r.kind === "ok" && r.src) r.name = r.src[0].toUpperCase() + r.src.slice(1); } return r; };
  function tidyHtml(){
    const L = lines().map((s, i) => Object.assign(look(s), { i })), fixes = L.filter(x => x.fix), l = uiLang();
    if (d.raw) return `<h3>${esc(t("wlT", { n: L.length }))}<button type="button" data-raw>${esc(t("wlDone"))}</button></h3><div class="field"><textarea id="jRaw" aria-label="${esc(t("wlEdit"))}">${esc(d.text)}</textarea></div>`;
    if (!L.length) return `<div class="wempty">${esc(t("wlEmpty"))}</div>`;
    const head = x => `<li class="hd"><span>${esc(x.name)}</span><button type="button" class="x" data-wdel="${x.i}" aria-label="${esc(t("remove"))} ${esc(x.name)}">×</button></li>`;
    const row = x => x.kind === "head" ? head(x) : `<li class="${x.kind === "new" && local() ? "new" : ""}"><div class="lr"><button type="button" class="m" data-wline="${x.i}" aria-label="${esc(t("change"))}: ${esc(x.name)}">${pixTag("i:" + (x.kind === "not" ? "bag" : iconOf({ name: x.name, tr: x.tr || {}, aisle: x.aisle, fx: "" })))}<span class="n">${esc(x.name)}${x.kind === "new" && local() && !x.fix ? `<small>${esc(t("wlUnk"))}</small>` : x.note ? `<small>${esc(x.note)}</small>` : ""}</span><span class="q">${esc(x.qty)}</span></button><button type="button" class="x" data-wdel="${x.i}" aria-label="${esc(t("remove"))} ${esc(x.name)}">×</button></div>${x.fix ? `<button type="button" class="wsp" data-wfix="${x.i}">${esc(t("wlSp", { x: x.fix }))}</button>` : ""}</li>`;
    const group = (h, G) => G.length ? `<h4>${esc(h)}</h4><ul class="lrows">${G.map(row).join("")}</ul>` : "";
    if (L.some(x => x.kind === "head")) return `<h3>${esc(t("wlT", { n: L.filter(x => x.kind !== "head").length }))}<button type="button" data-raw>${esc(t("wlEdit"))}</button></h3><ul class="lrows">${L.map(row).join("")}</ul>`;   // a recipe with parts keeps its order
    return `${L.length ? `<h3>${esc(t("wlT", { n: L.length }))}<button type="button" data-raw>${esc(t("wlEdit"))}</button></h3>` : ""}${fixes.length > 1 ? `<button type="button" class="btn wall" data-wfixall>${esc(t("wlSpAll", { n: fixes.length }))}</button>` : ""}
      ${group(t(local() ? "wlNew" : "wlNote"), L.filter(x => x.kind === "new"))}${window.LS_AISLES.map(a => group(aisleIn(a[0], l), L.filter(x => x.kind === "ok" && x.aisle === a[0]))).join("")}${group(t("wlNot"), L.filter(x => x.kind === "not"))}`;
  }
  const linkRows = () => d.links.map((l, i) => `<li><span>${esc(l.replace(/^https?:\/\/(www\.)?/, ""))}</span><button type="button" data-unlink="${i}" aria-label="${esc(t("remove"))}">×</button></li>`).join("");
  const writer = ph => `<div class="field wadd"><textarea id="jText" rows="1" aria-label="${esc(t("jTextTitle"))}" placeholder="${esc(ph)}">${esc(d.draft)}</textarea><button type="button" class="btn primary" data-wadd>${esc(t("add"))}</button></div>
      <button class="btn jpaste" type="button" data-paste="text">📋 ${esc(t("wlPaste"))}</button>${d.tut ? "" : `<button class="btn jpaste" type="button" data-openfile>📂 ${esc(t("fileBtn"))}</button>`}<div class="wtidy" id="jTidy" aria-live="polite">${tidyHtml()}</div>`;
  /* the field goes to the lines without a redraw, so the keyboard stays up */
  const isList = txt => /"(sections|items)"\s*:/.test(txt) && txt.includes("{");
  function bring(txt){
    try { if (!parseLoose(txt).sections.length) throw new Error(t("errEmpty")); } catch(e){ if ($("jErr")) fail(e.message); return; }
    prefs.pet = d.pet; hide(false); doImport(txt); Dog.redraw(); scrollTo(0, 0);
  }
  function commit(){ const e = $("jText"), v = e ? e.value : d.draft; if (!v.trim()) return true; if (isList(v)){ bring(v); return false; } const ok = put1(v), n = d.links.length; if (ok){ d.draft = ""; if (e) e.value = ""; if ($("jErr")) $("jErr").hidden = true; } save(); showTidy(); return ok; }
  function showTidy(){ const e = $("jTidy"); if (e){ e.innerHTML = tidyHtml(); paintPix(e); } const l = body.querySelector("#jpLinks"); if (l) l.innerHTML = linkRows(); foot(); }

  const dishBtn = x => `<button type="button" class="dish${d.dishes.includes(x.id) ? " on" : ""}" data-dish="${x.id}" aria-pressed="${d.dishes.includes(x.id)}">${pixTag("i:" + dishIcon(x))}<span class="t"><b>${esc(x[uiLang()] || x.it)}</b><small>${esc(t("lc_" + x.from))} · ${esc(x.course)}</small></span><span class="p" aria-hidden="true">${d.dishes.includes(x.id) ? "✓" : "+"}</span></button>`;
  const dishIcon = x => { const I = x.add.split(", ").map(a => { const p = window.LS_PRODUCTS[a.split(" ")[0]]; return iconOf({ name: p.it, tr: { en: p.en }, aisle: p.aisle, fx: "" }); }); return I.find(i => !["jar", "greens", "flour"].includes(i)) || I[0]; };
  const dishList = () => { const q = window.LS_local.plain(d.find).trim(), L = window.LS_DISHES.filter(x => (d.from === "all" || x.from === d.from) && (!q || window.LS_local.plain(x.it + " " + x.en).includes(q))); L.sort((a, b) => d.dishes.includes(b.id) - d.dishes.includes(a.id)); return L.map(dishBtn).join("") || `<p class="tip">${esc(t("lcNone"))}</p>`; };
  let openDishes = false;
  const picked = () => d.dishes.map(id => window.LS_DISHES.find(x => x.id === id)).filter(Boolean), dishSub = () => picked().length ? picked().map(x => x[uiLang()] || x.it).join(", ") : t("lcDishS", { n: window.LS_DISHES.length });
  const dishes = () => `<section class="acc"><button type="button" class="acch" data-acc aria-expanded="${openDishes}" aria-controls="jAcc">${pixTag("i:spaghetti")}<span class="t"><b>${esc(t("lcDishes"))}</b><small>${esc(dishSub())}</small></span><span class="n">${d.dishes.length || ""}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="accb" id="jAcc"${openDishes ? "" : " hidden"}>
      ${Kit.many({ label: t("lcPeople"), n: d.people, min: 1, max: 12 })}
      <div class="field"><input id="jFind" type="search" value="${esc(d.find)}" aria-label="${esc(t("lcSearch"))}" placeholder="${esc(t("lcSearch"))}"></div>
      ${Kit.filters(d.from, "data-from")}
      <div class="dishes" id="jDishes">${dishList()}</div></div></section>`;
  /* What the app makes of the text and the dishes, with the user's own corrections on top */
  function made(){
    const L = window.LS_local, p = L.parse(d.text, d.main, load(K.words, {})), { groups } = L.build({ dishes: d.dishes, people: d.people, rows: p.rows, lang: d.main });
    groups.forEach(g => g.rows.forEach(r => { r.qty = L.qtyText(r, d.main); const f = d.fix[r.id]; if (!f) return; if (f.off) r.off = true; if (f.name && f.name !== r.name){ r.name = f.name; r.tr = {}; } if (f.qty != null) r.qty = f.qty; if (f.aisle) r.aisle = f.aisle; }));
    return { groups, skipped: p.skipped };
  }
  let openRow = "";
  const aisleIn = (k, l) => { const r = window.LS_AISLES.find(r => r[0] === k); return r ? r[AISLE_COL[l]] : ""; }, u2 = () => uiLang() === "it" ? "it" : "en";
  function lrow(r){
    const ask = !r.aisle, open = openRow === r.id, fix = ask && r.src ? window.LS_local.spell(r.src, d.main) : null;
    return `<li class="${ask ? "new" : ""}" data-lrow="${esc(r.id)}"><div class="lr"><button type="button" class="m" data-ledit="${esc(r.id)}" aria-expanded="${open}">${pixTag("i:" + iconOf({ name: r.name, tr: r.tr, aisle: r.aisle, fx: "" }))}<span class="n">${esc(r.name)}<small>${esc([r.aisle ? aisleIn(r.aisle, u2()) : t("lcWhich"), r.note].filter(Boolean).join(" · "))}</small></span><span class="q">${esc(r.qty)}</span></button><button type="button" class="x" data-loff="${esc(r.id)}" aria-label="${esc(t("remove"))} ${esc(r.name)}">×</button></div>${fix ? `<button type="button" class="wsp" data-lfix="${esc(r.id)}">${esc(t("wlSp", { x: fix }))}</button>` : ""}
      ${open || ask ? `<div class="led">${open ? `<input data-f="name" value="${esc(r.name)}" aria-label="${esc(t("lcName"))}"><input data-f="qty" value="${esc(r.qty)}" aria-label="${esc(t("qty"))}" placeholder="${esc(t("qty"))}">` : ""}<select data-f="aisle" aria-label="${esc(t("aisle"))}"><option value="">${esc(t("lcWhich"))}</option>${window.LS_AISLES.map(a => `<option value="${a[0]}"${a[0] === r.aisle ? " selected" : ""}>${esc(a[AISLE_COL[u2()]])}</option>`).join("")}</select></div>` : ""}</li>`;
  }
  function review(){
    const m = made(), all = m.groups.flatMap(g => g.rows), off = all.filter(r => r.off), title = g => g.kind === "dish" ? g.dish[u2()] : t(g.kind === "home" ? "lcHome" : "lcExtras");
    return `<h2>${esc(t("lcCheck"))}</h2><p class="tip">${esc(t("lcCheckTip"))}</p>
      ${m.skipped.length ? `<p class="lnote">${esc(t("lcSkipped", { x: m.skipped.join(", ") }))}</p>` : ""}
      ${m.groups.map(g => { const rows = g.rows.filter(r => !r.off).sort((a, b) => !!a.aisle - !!b.aisle); return rows.length ? `<h3 class="lgrp">${esc(title(g))}${g.kind === "dish" ? `<small>${esc(g.dish.makes ? g.dish.makes[u2()] : t("lcFor", { n: d.people }))}</small>` : ""}</h3><ul class="lrows">${rows.map(lrow).join("")}</ul>` : ""; }).join("")}
      ${off.length ? `<button type="button" class="linkish" data-lback>${esc(t("lcBack", { n: off.length }))}</button>` : ""}`;
  }
  /* The checked rows as a list like any other */
  function localList(){
    const m = made(), l = d.main, md = today().slice(5), sections = [];
    for (const g of m.groups){
      const items = g.rows.filter(r => !r.off).map(r => ({ id: r.id, name: r.name, qty: r.qty, aisle: aisleIn(r.aisle, l), note: r.note || "", tr: r.tr })); if (!items.length) continue;
      const S = window.LS_UI[l]; sections.push(g.kind === "dish" ? { id: g.id, course: g.dish.course, title: g.dish[l], source: g.dish.src, people: d.people, note: [g.dish.makes ? g.dish.makes[l] : S.lcFor.replace("{n}", d.people), g.dish.tip ? g.dish.tip[l] : ""].filter(Boolean).join(". "), items } : g.kind === "home" ? { id: "basics", course: "Basics", title: S.lcHome, items } : { id: "extras", course: "Extras", title: S.lcExtras, items });
    }
    const day = new Date().toLocaleDateString(l === "it" ? "it-IT" : "en-GB", { weekday: "long", day: "numeric", month: "long" });
    return normalize({ version: 5, id: today() + "-" + d.store + "-" + Date.now().toString(36), lang: l, langs: [l], store: d.store, pet: d.pet, title: "La Spesa", subtitle: day[0].toUpperCase() + day.slice(1) + " · " + storeName(), bubble: "WOF!", theme: md >= "12-26" || md <= "01-06" ? "newyear" : "", sections });
  }
  /* Corrections to typed words are kept for the next list */
  function learn(){
    const W = load(K.words, {}); made().groups.forEach(g => g.rows.forEach(r => { const f = d.fix[r.id]; if (!r.src || !f || f.off || !(f.name || f.aisle)) return; const k = window.LS_local.plain(r.src); delete W[k]; W[k] = { name: r.name, aisle: r.aisle }; }));
    put(K.words, Object.fromEntries(Object.entries(W).slice(-300)));
  }
  /* The way on. While writing there are two, for this list and as the first one next time. A recipe link needs an AI. */
  function foot(){
    const two = both(), n = $("jNext"), a = $("jAlt"), link = two && d.links.length > 0, way = link ? "ai" : how(), face = w => `<b>${esc(t(w === "ai" ? "goAI" : "goApp"))}</b><small>${esc(t(w === "ai" ? "goAIs" : "goApps"))}</small>`;
    $("jFoot").classList.toggle("two", two); $("jWhy").hidden = !link; a.hidden = !two; n.dataset.go = two ? way : ""; if (!two){ n.textContent = t(d.step === STEPS - 1 ? "jCreate" : "jNext"); return; }
    $("jWhy").textContent = "🔗 " + t("jLinkAI"); a.dataset.go = way === "ai" ? "local" : "ai"; a.classList.toggle("off", link); a.setAttribute("aria-disabled", link); n.innerHTML = face(n.dataset.go); a.innerHTML = face(a.dataset.go);
  }
  function draw(){
    body.innerHTML = `<div class="jpane ${dir < 0 ? "bk" : "fw"}">${screens[d.step]()}<p class="err" id="jErr" role="alert" hidden></p></div>`; body.scrollTop = 0;
    $("jDots").innerHTML = Array.from({ length: STEPS }, (_, i) => `<i class="${i < d.step ? "done" : i === d.step ? "now" : ""}"></i>`).join("");
    $("jDots").setAttribute("aria-label", t("ofTotal", { d: d.step + 1, t: STEPS }));
    $("jBack").setAttribute("aria-label", d.step ? t("jBack") : t("close")); $("jBack").textContent = d.step ? "‹" : "×";
    foot(); $("jFoot").hidden = false;
    body.querySelectorAll("[data-scene]").forEach(cv => { const g = cv.getContext("2d"); g.imageSmoothingEnabled = false; paintScene(g, 92, 52, 43, cv.dataset.scene, 0); });
    paintPix(body);
    body.querySelectorAll("[data-petcv]").forEach(cv => drawDog(cv, "sit2", false, cv.dataset.petcv));
  }
  const keepInputs = () => { for (const [id, k] of [["jText", "draft"], ["jRaw", "text"], ["jOther", "other"], ["jAnswer", "answer"], ["jFind", "find"]]) if ($(id)) d[k] = $(id).value; save(); };
  const redraw = () => { const y = body.scrollTop; keepInputs(); draw(); body.firstChild.style.animation = "none"; body.scrollTop = y; };
  const fail = msg => { const e = $("jErr"); e.textContent = msg; e.hidden = false; e.scrollIntoView({ block: "nearest" }); Sfx.untick(); };
  function addLinks(txt){
    const found = String(txt || "").match(/https?:\/\/[^\s<>"']+/g) || (/^[\w-]+(\.[\w-]+)+\/\S*$/.test(String(txt).trim()) ? ["https://" + String(txt).trim()] : []);
    found.map(u => u.replace(/[),.;]+$/, "")).forEach(u => { if (!d.links.includes(u)) d.links.push(u); });
    return found.length;
  }
  function next(way){
    if (busy) return; keepInputs();
    if (way){
      const l = $("jLink").value.trim(); if (l){ if (!addLinks(l)){ fail(t("jErrLink")); return; } $("jLink").value = ""; showTidy(); }
      if (way === "local" && /https?:\/\//.test($("jText") ? $("jText").value : d.text)) commit(); if (!d) return;
      if (way === "local" && d.links.length){ fail(t("jLinkAI")); return; }
      if (!d.text.trim() && !d.draft.trim() && !d.links.length && !d.dishes.length){ fail(t("lcErr")); return; }
      if (how() !== way){ prefs.how = way; persist(); }
    }
    if (d.step === 1){
      if (how() === "ai" && d.store === "other" && !d.other.trim()){ fail(t("jErrStore")); return; }
      if (how() === "ai" && !d.langs.length){ fail(t("jErrLang")); return; }
      prefs.day = { store: d.store, other: d.other, langs: d.langs, own: !!d.own, main: d.main }; persist();
    }
    if (d.step === 2){ if (d.raw){ d.raw = false; if (isList(d.text)){ const x = d.text; d.text = ""; bring(x); return; } put1(d.text, true); } const had = $("jText") && isList($("jText").value); commit(); if (!d || had) return; }
    if (d.step === 2 && how() === "local"){
      const m = made(); if (!m.groups.some(g => g.rows.length)){ fail(t("lcErr")); return; } openRow = "";
    } else if (d.step === 2){
      const l = $("jLink").value.trim(); if (l && !addLinks(l)){ fail(t("jErrLink")); return; }
      if (!d.text.trim() && !d.links.length && !d.dishes.length){ fail(t("jErrEmpty")); return; }
    }
    if (d.step === 3 && how() === "local"){ const nl = localList(); if (!nl.sections.length){ fail(t("lcErr")); return; } learn(); run(nl); return; }
    if (d.step === 3){ finish(); return; }
    d.step++; dir = 1; save(); Sfx.pop(); draw();
  }

  /* ---------- the prompt (ai.js) ---------- */
  /* Dishes picked from the app's own list go along as text, with their recipe */
  const wanted = () => d.dishes.map(id => window.LS_DISHES.find(x => x.id === id)).filter(Boolean).map(x => `All ingredients for ${x.en}${x.makes ? ` (${x.makes.en})` : ` for ${d.people} people`}, as a section of its own. ${x.makes ? "Recipe" : `Recipe for ${x.n}`}: ${window.LS_local.dishText(x)} (${x.src})`);
  function buildPrompt(){
    const dp = window.LS_PETS[d.pet], md = today().slice(5);
    return window.LS_prompt({ date: new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }), iso: today(), storeName: storeName(), storeKey: d.store,
      slug: (d.store === "other" ? norm(storeName()).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") : d.store) || "store", langs: d.langs, links: d.links, text: [d.text, ...wanted()].filter(Boolean).join("\n"), pet: dp, petKey: d.pet, dl: !dp.mix && dp.lines[dogLang(dp)] ? dogLang(dp) : "it", notes: uiLang(), cook: true, newYear: md >= "12-26" || md <= "01-06" });
  }

  /* An answer with something wrong: say what, and give the message that makes the assistant correct it */
  let probs = [];
  function showFix(p, usable){
    probs = p; const e = $("jErr"); e.hidden = true; let c = $("jFix"); if (!c){ c = document.createElement("div"); c.id = "jFix"; c.className = "jfix"; c.setAttribute("role", "alert"); e.before(c); }
    c.innerHTML = `<h3>${esc(t(usable ? "fixTitle" : "fixHard"))}</h3><ul>${p.map(x => `<li>${esc(t("pr_" + x.k, { n: x.n }))}</li>`).join("")}</ul><p>${esc(t("fixTip"))}</p><div class="btns"><button class="btn primary" type="button" data-fixcopy>${esc(t("fixCopy"))}</button>${aiUrl() ? `<button class="btn" type="button" data-ai-open>${esc(t("aiOpen", { x: window.LS_AIS[aiKey()].name }))}</button>` : ""}${usable ? `<button class="btn" type="button" data-fixuse>${esc(t("fixUse"))}</button>` : ""}</div>`;
    c.scrollIntoView({ block: "end" }); Sfx.untick(); haptic("mid");
  }

  /* ---------- processing: checks what the list can trigger, then opens the doors ---------- */
  function finish(force){
    const H = window.LS_HARD; let txt = d.answer.trim(); if (!txt){ fail(t("jErrAnswer")); return; }
    if (txt.includes(window.LS_PROMPT_START)){ const at = txt.lastIndexOf("Now write the finished JSON"); if (at < 0 || txt.indexOf("{", at) < 0){ fail(t("pr_prompt")); return; } txt = txt.slice(at); }   // the app's own message, or a whole chat with it on top
    let nl; try { nl = parseLoose(txt); } catch(e){ showFix([txt.indexOf("{") < 0 ? H.empty : looksCut(txt) ? H.cut : H.broken], false); return; }
    if (!nl.sections.some(s => s.items.length) && !nl.smoothies.length){ showFix([H.items], false); return; }
    const odd = force === true ? [] : window.LS_checkAnswer(nl, Object.assign({ cook: true }, d)); if (odd.length){ showFix(odd, true); return; }
    nl.store = d.store; if (!nl.langs.length) nl.langs = d.langs.slice(); prefs.pet = d.pet;
    if (d.store === "other" && !nl.subtitle) nl.subtitle = storeName(); if (d.tut) nl.tut = true;
    run(nl);
  }
  function run(nl){
    prefs.pet = d.pet;
    const items = nl.sections.flatMap(s => s.items), sm = nl.sections.filter(s => s.fx === "smoothie").length;
    const rows = [t("jpItems", { n: items.length }), t("jpStore", { x: storeName() })];
    if (sm) rows.push(t("jpSmoothie", { n: sm })); if (nl.choices.length) rows.push(t("jpChoice", { n: nl.choices.length })); if (nl.instructions) rows.push(t("jpSteps", { n: nl.instructions.steps.length }));
    const ck = nl.sections.filter(s => s.cook && s.cook.steps.length).length; if (ck) rows.push(t("jpCook", { n: ck }));
    rows.push(prefs.games ? t("jpGames") : t("jpNoGames"));
    busy = true; d.step = STEPS; $("jFoot").hidden = true; $("jDots").innerHTML = ""; $("jBack").textContent = "";
    const icons = [...new Set(items.map(iconOf))].slice(0, 14); for (let n = icons.length, i = 0; n && icons.length < 9; i++) icons.push(icons[i % n]);
    body.innerHTML = `<div class="jpane jwork" role="status"><h2>${esc(t("jpTitle"))}</h2><div class="jbelt">${icons.concat(icons).map(n => pixTag("i:" + n)).join("")}</div><ul>${rows.map(r => `<li>${esc(r)}</li>`).join("")}</ul></div>`; paintPix(body);
    const li = [...body.querySelectorAll("li")], gap = reduce ? 60 : 330;
    li.forEach((x, i) => setTimeout(() => { x.classList.add("ok"); Sfx.tick(i / li.length); }, 350 + i * gap));
    setTimeout(() => { busy = false; const st = d.store; hide(false); newDay(nl); Shop.enter(true); }, 350 + li.length * gap + 450);
  }

  /* ---------- events ---------- */
  el.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b || busy) return; const s = b.dataset;
    if (b.id === "jBack"){ back(); return; } if (b.id === "jNext" || b.id === "jAlt"){ next(b.dataset.go); return; }
    if (s.pet){ if (!petOpen(s.pet)){ b.classList.remove("no"); void b.offsetWidth; b.classList.add("no"); Sfx.untick(); haptic("mid"); return; } d.pet = s.pet; d.chosen = true; Sfx.bark(); redraw(); return; }
    if (s.store){ keepInputs(); const was = window.LS_labelLang(d.store, d.langs[0], uiLang()); d.store = s.store; const mate = Object.keys(window.LS_PETS).find(k => petOpen(k) && (window.LS_PETS[k].stores || []).includes(s.store)); if (mate && !d.chosen) d.pet = mate; const n = window.LS_labelLang(s.store, d.langs[0], uiLang()); if (!d.own) d.langs = langsFor(s.store, d.langs[0]); else if (n && was !== n) putFirst(n); store().chime.forEach((k, i) => Sfx.note(k, i * .11)); redraw(); return; }
    if (s.label){ keepInputs(); d.langs = d.langs.filter(l => !store().langs.includes(l) || l === uiLang()); putFirst(s.label); Sfx.pop(); redraw(); return; }
    if (s.main){ keepInputs(); d.main = s.main; Sfx.pop(); redraw(); return; }
    if ("less" in s || "more" in s){ keepInputs(); d.people = Math.max(1, Math.min(12, d.people + ("more" in s ? 1 : -1))); prefs.people = d.people; persist(); save(); const box = b.parentNode; box.querySelector("b").textContent = d.people; box.querySelector("[data-less]").disabled = d.people <= 1; box.querySelector("[data-more]").disabled = d.people >= 12; Sfx.tick(d.people / 12); return; }
    if (s.from){ d.from = s.from; Sfx.pop(); redraw(); return; }
    if (s.dish){ const i = d.dishes.indexOf(s.dish); if (i >= 0) d.dishes.splice(i, 1); else d.dishes.push(s.dish); save(); b.outerHTML = dishBtn(window.LS_DISHES.find(x => x.id === s.dish)); paintPix($("jDishes")); $("jDishes").querySelector(`[data-dish="${s.dish}"]`).focus({ preventScroll: true }); const h = body.querySelector(".acch"); h.querySelector("small").textContent = dishSub(); h.querySelector(".n").textContent = d.dishes.length || ""; if (i >= 0) Sfx.untick(); else Sfx.plop(); haptic("tick"); return; }
    if ("acc" in s){ openDishes = !openDishes; b.setAttribute("aria-expanded", openDishes); $("jAcc").hidden = !openDishes; if (openDishes){ b.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" }); Sfx.pop(); } else Sfx.untick(); return; }
    if (s.ledit){ openRow = openRow === s.ledit ? "" : s.ledit; redraw(); return; }
    if (s.loff){ d.fix[s.loff] = Object.assign({}, d.fix[s.loff], { off: true }); Sfx.untick(); redraw(); return; }
    if ("lback" in s){ Object.values(d.fix).forEach(f => delete f.off); Sfx.pop(); redraw(); return; }
    if (s.lang){ const i = d.langs.indexOf(s.lang); if (i >= 0) d.langs.splice(i, 1); else d.langs.push(s.lang); d.own = true; Sfx.pop(); redraw(); return; }
    if (s.unlink){ d.links.splice(+s.unlink, 1); redraw(); return; }
    if ("addlink" in s){ if (addLinks($("jLink").value)){ Sfx.plop(); redraw(); } else fail(t("jErrLink")); return; }
    if (s.paste){ readClipboard().then(txt => { if (!d || !isOpen()) return; keepInputs(); if (!txt || !txt.trim()){ fail(t("jClip")); return; }
      if (s.paste === "link"){ if (!addLinks(txt)){ fail(t("jErrLink")); return; } } else if (s.paste === "text"){ if (isList(txt)){ bring(txt); return; } put1(txt); } else { d.answer = txt; probs = []; }
      save(); draw(); body.firstChild.style.animation = "none"; if (s.paste === "answer") body.scrollTop = body.scrollHeight; Sfx.plop(); }); return; }
    if ("wadd" in s){ if ($("jText").value.trim()){ if (commit()) Sfx.plop(); else if (d) Sfx.untick(); } if (d) $("jText").focus(); return; }
    if (s.wdel || s.wline){ keepInputs(); const L = lines(), i = +(s.wdel || s.wline), x = L.splice(i, 1)[0]; if (s.wline){ commit(); d.text = L.concat(lines().slice(L.length + 1)).join("\n"); d.draft = x; $("jText").value = x; $("jText").focus(); $("jText").scrollIntoView({ block: "center" }); Sfx.pop(); } else { d.text = L.join("\n"); Sfx.untick(); } save(); showTidy(); return; }
    if (s.wfix || "wfixall" in s){ d.text = lines().map((x, i) => s.wfix && i !== +s.wfix ? x : look(x).fix || x).join("\n"); save(); showTidy(); Sfx.section(); haptic("tick"); return; }
    if ("raw" in s){ keepInputs(); if (d.raw){ d.raw = false; put1(d.text, true); } else { commit(); d.raw = true; } Sfx.pop(); redraw(); return; }
    if (s.lfix){ const r = made().groups.flatMap(g => g.rows).find(x => x.id === s.lfix), f = r && window.LS_local.spell(r.src, d.main); if (f){ d.text = lines().map(x => { const i = x.lastIndexOf(r.src); return i < 0 ? x : x.slice(0, i) + f + x.slice(i + r.src.length); }).join("\n"); save(); Sfx.section(); redraw(); } return; }
    if ("copy" in s){ copy(buildPrompt(), t("jCopied")); d.copied = true; Sfx.pop(); redraw(); return; }
    if ("shareprompt" in s){ try { A.share(buildPrompt()); d.copied = true; redraw(); } catch(_){} return; }
    if (s.ai){ prefs.ai = s.ai; persist(); Sfx.pop(); redraw(); return; }
    if ("fixcopy" in s){ copy(window.LS_fixText(probs), t("fixCopied")); b.textContent = "✓ " + t("fixCopied"); Sfx.pop(); return; }
    if ("fixuse" in s){ finish(true); return; }
    if ("aiOpen" in s){ save(); const u = aiUrl(); if (u) try { A ? A.open(u) : window.open(u, "_blank"); } catch(_){} }
  });
  el.addEventListener("input", e => { if (!d || busy) return; keepInputs(); if (e.target.id === "jText" && e.target.value.includes("\n")){ if (isList(e.target.value) && e.target.value.lastIndexOf("}") < e.target.value.length - 8) return; if (commit()) Sfx.plop(); return; } const r = e.target.closest("[data-lrow]"); if (r && e.target.dataset.f && e.target.tagName !== "SELECT"){ d.fix[r.dataset.lrow] = Object.assign({}, d.fix[r.dataset.lrow], { [e.target.dataset.f]: e.target.value }); save(); } if (e.target.id === "jFind"){ $("jDishes").innerHTML = dishList(); paintPix($("jDishes")); } });
  el.addEventListener("change", e => { const r = e.target.closest("[data-lrow]"); if (!d || !r || e.target.dataset.f !== "aisle") return; d.fix[r.dataset.lrow] = Object.assign({}, d.fix[r.dataset.lrow], { aisle: e.target.value }); Sfx.pop(); redraw(); });
  el.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "jLink"){ e.preventDefault(); if (addLinks(e.target.value)) redraw(); else fail(t("jErrLink")); } });
  $("newDay").onclick = () => open(false);
  main.addEventListener("click", e => { if (e.target.closest("[data-newday]")) open(false); });

  /* When the app opens: go on with a started journey. A list finished on an earlier day goes to Done, and the main page asks for a new one. */
  (function start(){
    const old = load(KEY, null); if (old && old.open){ open(true); return; }
    const last = Math.max(0, ...Object.values(checked).map(Number).filter(n => n > 1e12)), day0 = new Date(); day0.setHours(0, 0, 0, 0);
    if (progress().p === 1 && last && last < day0.getTime()) finishList(true);
  })();
  /* The example of the tutorial: a message from home and one recipe link */
  const example = () => ({ text: t("w1msg"), links: ["https://ricette.giallozafferano.it/Spaghetti-alla-Carbonara.html"], tut: true });
  const setUp = x => { put(KEY, Object.assign(fresh(), { step: 2, open: true }, x)); open(true); };
  /* made in the app: straight to the list. With an AI: the real journey with the example filled in, which the user can change. */
  const named = () => { const s = fresh(); return s.store === "other" && !s.other.trim() ? { other: t("store") } : {}; };   // the prompt needs a name
  /* the first real list: the welcome asked for dog, languages and supermarket already */
  function first(){ setUp(how() === "ai" ? named() : {}); }
  function tutorial(){
    if (how() === "local"){ d = Object.assign(fresh(), example(), { links: [], dishes: ["carbonara"], main: u2() }); const nl = localList(); nl.tut = true; d = null; newDay(nl); Shop.enter(true); return; }
    setUp(Object.assign(example(), named()));
  }
  return { dishIcon, open, isOpen, back, buildPrompt, tutorial, first,
    /* text shared to the app while the journey waits for the answer */
    receive(txt){ if (!isOpen() || !d || busy || d.step < 2) return false; d.answer = txt; d.step = 3; save(); draw(); finish(); return true; } };
})();
