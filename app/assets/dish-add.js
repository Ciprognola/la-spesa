"use strict";
window.DishAdd = (() => {
  const L = window.LS_local, dish = id => window.LS_DISHES.find(d => d.id === id), tongue = () => LOCAL_LANGS.includes(list.lang) ? list.lang : uiLang() === "it" ? "it" : "en";
  const keyOf = i => /^p-/.test(i.id) && window.LS_PRODUCTS[i.id.slice(2)] ? i.id.slice(2) : L.find(i.name) || Object.values(i.tr || {}).map(L.find).find(Boolean) || "";
  const noteOf = (d, n, l) => [d.makes ? d.makes[l] : window.LS_UI[l].lcFor.replace("{n}", n), d.tip ? d.tip[l] : ""].filter(Boolean).join(". ");
  const aisle = k => { const r = window.LS_AISLES.find(a => a[0] === k), c = AISLE_COL[list.lang] || AISLE_COL[tongue()]; return r ? r[c] : ""; };
  const isBase = s => /^(basics?|extras?)$/i.test(s.course || s.title), secOf = i => list.sections.find(s => s.items.includes(i)), at = id => allItems().find(i => i.id === id);
  const rows = (id, n, l) => L.build({ dishes: [id], people: n, rows: [], lang: l }).groups.flatMap(g => g.rows.map(r => Object.assign(r, { home: g.kind === "home", qty: L.qtyText(r, l) })));
  const mine = s => /^d-/.test(s.id) && !!dish(s.id.slice(2)), entry = id => { const s = list.sections.find(x => x.id === "d-" + id); return s && dish(id) ? { sec: s, people: s.people || dish(id).n } : null; };

  function plan(id, n){
    const l = tongue(), now = allItems().map(i => ({ i, k: keyOf(i) })), P = { d: dish(id), l, n, fresh: [], more: [], have: [], order: [] };
    for (const r of rows(id, n, l)){ P.order.push(r.key); const same = now.filter(x => x.k === r.key), open = same.find(x => !checked[x.i.id]); if (same.length && r.home) P.have.push({ r, i: (open || same[0]).i }); else if (open) P.more.push({ r, i: open.i }); else P.fresh.push(r); }
    return P;
  }
  /* "320 g" and 160 g → "480 g", and back. An amount in somebody's own words stays, with the new one behind it. */
  const own = s => String(s).replace(/\s+/g, " ").trim().toLowerCase(), count = (text, r) => { const a = L.qty(text); return a && r.q && !(r.more || []).length && a.u === r.q.u && !a.x && ["it", "en"].some(x => own(L.show(a, x)) === own(text)) ? a : null; };
  const plus = (text, r, l) => { if (!r.qty) return text; if (!text) return r.qty; const a = count(text, r); return a ? L.show({ n: a.n + r.q.n, u: a.u }, l) : text + " + " + r.qty; };
  const minus = (text, r, l) => { if (!r.qty || !text) return text; if (own(text) === own(r.qty)) return ""; if (text.includes(" + " + r.qty)) return text.replace(" + " + r.qty, ""); const a = count(text, r); return a && a.n - r.q.n > .001 ? L.show({ n: a.n - r.q.n, u: a.u }, l) : text; };
  function rec(s){
    if (s.dish) return s.dish; const put = {}, all = allItems().map(i => ({ i, k: keyOf(i) })); rows(s.id.slice(2), s.people || dish(s.id.slice(2)).n, tongue()).forEach(r => { const x = all.filter(y => y.k === r.key), i = x.find(y => s.items.includes(y.i)) || x[0]; if (i) put[r.key] = i.i.id; });
    return s.dish = { own: s.items.map(i => i.id).filter(i => Object.values(put).includes(i)), put };
  }
  /* `again`: the dish comes straight back for another number of people. Then the lines it shares stay where they are. */
  function take(id, again){
    const { sec: s, people } = entry(id), all = list.sections.filter(mine), R = rec(s), others = all.filter(o => o !== s).map(o => ({ o, r: rec(o) })), l = tongue(), was = new Map(), kept = new Set(), index = list.sections.indexOf(s), drop = i => { const x = secOf(i); x.items.splice(x.items.indexOf(i), 1); };
    rows(id, people, l).forEach(r => {
      const i = at(R.put[r.key]); if (!i) return; const users = others.filter(x => x.r.put[r.key] === i.id), brought = R.own.includes(i.id);
      if (brought && !users.length){ was.set(r.key, { n: r.q ? r.q.n : 0, tick: checked[i.id] }); delete checked[i.id]; drop(i); return; }
      if (again){ was.set(r.key, { n: r.q ? r.q.n : 0, tick: checked[i.id] }); delete checked[i.id]; if (brought) kept.add(i.id); }
      if (!r.home) i.qty = minus(i.qty, r, l); i.note = i.note.split(", ").filter(x => x !== [s.title, r.qty].filter(Boolean).join(" ")).join(", "); if (again) return; if (list.sections.some(x => i.note === (x.title + " " + i.qty).trim())) i.note = "";
      if (brought && users.length){ const u = users[0]; u.r.own.push(i.id); u.o.uses = u.o.uses.filter(x => x !== i.id); if (s.items.includes(i)){ drop(i); u.o.items.push(i); } }
    });
    list.sections = list.sections.filter(x => (again || x !== s) && (x.items.length || x.id !== "basics")); return { index: Math.min(index, again ? list.sections.indexOf(s) : index), was, kept, left: s.items };
  }
  function bring(id, n, old){
    const P = plan(id, n), { d, l } = P, title = d[l], got = { own: [], put: {} }, retick = (r, i) => { const w = old && old.was.get(r.key); if (w && w.tick && (r.q ? r.q.n : 0) <= w.n + .001) checked[i.id] = w.tick; }, line = r => { const i = { id: at(r.id) ? uid("i") : r.id, name: r.name, qty: r.qty, aisle: aisle(r.aisle), note: r.note || "", tr: r.tr }; got.own.push(i.id); got.put[r.key] = i.id; retick(r, i); return i; };
    const items = P.fresh.filter(r => !r.home).map(line), home = P.fresh.filter(r => r.home).map(line);
    P.more.forEach(({ r, i }) => { const s = secOf(i), before = i.qty; i.qty = plus(i.qty, r, l); got.put[r.key] = i.id; i.note = [i.note || (s && !isBase(s) ? [s.title, before].filter(Boolean).join(" ") : ""), [title, r.qty].filter(Boolean).join(" ")].filter(Boolean).join(", "); if (old && old.kept.has(i.id)) got.own.push(i.id); retick(r, i); }); P.have.forEach(({ r, i }) => { got.put[r.key] = i.id; if (old && old.kept.has(i.id)) got.own.push(i.id); retick(r, i); });
    const [sec, base] = normalize({ sections: [{ id: "d-" + id, course: d.course, title, source: d.src, people: n, note: noteOf(d, n, l), uses: P.more.map(x => x.i.id).filter(x => !got.own.includes(x)), dish: got, items }, { id: "basics", course: "Basics", title: window.LS_UI[l].lcHome, items: home }] }).sections;
    if (old){ list.sections = list.sections.filter(x => x.id !== sec.id); sec.items.push(...old.left); const at1 = i => { const n = P.order.findIndex(k => got.put[k] === i.id); return n < 0 ? 99 : n; }; sec.items.sort((a, b) => at1(a) - at1(b)); } const end = list.sections.findIndex(isBase); list.sections.splice(old ? old.index : end < 0 ? list.sections.length : end, 0, sec);
    if (home.length){ const b = list.sections.find(s => s.id === "basics" || /^basics?$/i.test(s.course)); if (b) b.items.push(...base.items); else list.sections.push(base); }
    delete prefs.collapsed["s:" + sec.id];
  }
  /* Smoothies count their amounts on lines of the list. They step aside while a dish changes those lines. */
  function calmly(fn){
    const S = SmooLib.live(), busy = S.length && allItems().some(i => i.mix), ticks = clone(checked), amounts = new Map(allItems().map(i => [i.id, i.qty])); if (busy) SmooLib.set([]); fn();
    if (busy){ SmooLib.set(S); allItems().forEach(i => { if (ticks[i.id] && amounts.get(i.id) === i.qty) checked[i.id] = ticks[i.id]; }); } newPrize(); persist();
  }
  function put(id, n){
    const d = dish(id); if (d.makes) n = d.n;
    if (isEmpty() || !list.sections.length){
      const l = tongue(), day = new Date().toLocaleDateString(l === "it" ? "it-IT" : "en-GB", { weekday: "long", day: "numeric", month: "long" }), st = (prefs.day || {}).store || "", mode = prefs.mode;
      newDay(normalize({ id: uid("list-"), lang: l, langs: [l], store: st, pet: prefs.pet, title: "La Spesa", subtitle: [day[0].toUpperCase() + day.slice(1), (window.LS_STORES[st] || {}).name].filter(Boolean).join(" · "), sections: [] })); prefs.mode = mode;
    }
    calmly(() => bring(id, n, entry(id) ? take(id, true) : null));
  }
  function remove(id){
    calmly(() => { const o = take(id); if (o.left.length){ const [s] = normalize({ sections: [{ course: "Extras", title: dish(id)[tongue()], items: [] }] }).sections; s.items = o.left; list.sections.splice(o.index, 0, s); } });   // what somebody wrote there by hand stays
  }
  return { plan, put, remove, entry, keyOf, rows: (id, n) => rows(id, n, tongue()) };
})();
render();   // the page was drawn before this file was there
