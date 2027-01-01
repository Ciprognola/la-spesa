"use strict";
window.LS_COOK = (() => {
  const V = {
    /* prepare */
    wash:{ a:"wash", in:"board" }, peel:{ a:"peel", in:"board" }, cut:{ a:"cut", in:"board" }, crush:{ a:"crush", in:"board" }, pound:{ a:"pound", in:"board" }, grate:{ a:"grate", in:"plate" }, squeeze:{ a:"squeeze", in:"bowl" }, crack:{ a:"crack", in:"bowl" }, separate:{ a:"separate", in:"bowl" }, soak:{ a:"soak", in:"bowl" }, dip:{ a:"dip", in:"dish" },
    /* mix */
    add:{ a:"add", in:"bowl" }, mix:{ a:"mix", in:"bowl" }, whisk:{ a:"whisk", in:"bowl" }, whip:{ a:"whip", in:"bowl" }, fold:{ a:"fold", in:"bowl" }, toss:{ a:"toss", in:"bowl" }, mash:{ a:"mash", in:"bowl" }, blend:{ a:"blend", in:"blender" },
    marinate:{ a:"marinate", in:"dish", m:1 }, season:{ a:"season", in:"bowl" },
    /* dough and shapes */
    knead:{ a:"knead", in:"board" }, roll:{ a:"roll", in:"board" }, stretch:{ a:"stretch", in:"board" }, shape:{ a:"shape", in:"board" }, stuff:{ a:"stuff", in:"board" }, coat:{ a:"coat", in:"plate" }, spread:{ a:"spread", in:"dish" }, layer:{ a:"layer", in:"dish" }, brush:{ a:"brush", in:"tray" }, sprinkle:{ a:"sprinkle", in:"dish" },
    /* on the stove */
    heat:{ a:"heat", in:"pan", h:1 }, melt:{ a:"melt", in:"pan", h:1 }, boil:{ a:"boil", in:"pot", h:1 }, simmer:{ a:"simmer", in:"pot", h:1, m:1 }, fry:{ a:"fry", in:"pan", h:1 }, brown:{ a:"brown", in:"pan", h:1 }, deepfry:{ a:"deepfry", in:"pot", h:1 }, stir:{ a:"stir", in:"pan", h:1 }, flip:{ a:"flip", in:"pan", h:1 }, deglaze:{ a:"deglaze", in:"pan", h:1 }, reduce:{ a:"reduce", in:"pan", h:1 }, steam:{ a:"steam", in:"pot", h:1, m:1 }, grill:{ a:"grill", in:"grill", h:1 }, cover:{ a:"cover", in:"pot" },
    /* in the oven */
    preheat:{ a:"preheat", in:"oven", t:1 }, bake:{ a:"bake", in:"tray", t:1, m:1 }, toast:{ a:"toast", in:"tray" }, microwave:{ a:"microwave", in:"bowl", m:1 },
    /* move */
    pour:{ a:"pour", in:"bowl" }, move:{ a:"move", in:"plate" }, drain:{ a:"drain", in:"colander" },
    /* wait */
    rest:{ a:"rest", in:"bowl", m:1 }, rise:{ a:"rise", in:"bowl", m:1 }, chill:{ a:"chill", in:"dish", m:1 }, freeze:{ a:"freeze", in:"dish", m:1 }, cool:{ a:"cool", in:"plate" },
    /* serve */
    plate:{ a:"plate", in:"plate" }, garnish:{ a:"garnish", in:"plate" }, other:{ a:"other", in:"board" }
  };
  /* Words that an AI may use instead. In any case the text of the step is there to read. */
  const SAME = { chop:"cut", slice:"cut", dice:"cut", mince:"cut", julienne:"cut", halve:"cut", trim:"cut", tear:"cut", smash:"crush", flatten:"pound", zest:"grate", shred:"grate", juice:"squeeze", rinse:"wash", clean:"wash", combine:"mix", beat:"whisk", cream:"whip", incorporate:"fold", puree:"blend", purée:"blend", salt:"season", rub:"season", rollout:"roll", form:"shape", cutout:"shape", fill:"stuff", wrap:"stuff", bread:"coat", flour:"coat", dredge:"coat", arrange:"layer", assemble:"layer", line:"brush", grease:"brush", glaze:"brush", butter:"brush", dust:"sprinkle", top:"sprinkle", cook:"simmer", stew:"simmer", braise:"simmer", poach:"simmer", blanch:"boil", boilwater:"boil", saute:"stir", sauté:"stir", sautee:"stir", stirfry:"stir", sear:"brown", panfry:"fry", caramelize:"brown", caramelise:"brown", render:"fry", turn:"flip", thicken:"reduce", barbecue:"grill", roast:"bake", broil:"toast", gratinate:"toast", transfer:"move", remove:"move", place:"move", putaside:"move", setaside:"move", strain:"drain", sieve:"drain", wait:"rest", proof:"rise", prove:"rise", refrigerate:"chill", cooldown:"cool", serve:"plate", decorate:"garnish", finish:"garnish" };
  /* cap: how much it holds, before it's full to the brim in the drawing */
  const P = { pot:{ cap:16 }, pan:{ cap:9 }, grill:{ cap:8 }, bowl:{ cap:13 }, board:{ cap:9 }, plate:{ cap:9 }, dish:{ cap:14 }, tin:{ cap:11 }, tray:{ cap:9 }, blender:{ cap:12 }, colander:{ cap:13 }, jar:{ cap:9 }, oven:{ cap:9 } };
  const PSAME = { saucepan:"pot", casserole:"pot", stockpot:"pot", skillet:"pan", fryingpan:"pan", wok:"pan", griddle:"grill", cup:"bowl", glass:"jar", bakingdish:"dish", ovendish:"dish", box:"dish", container:"dish", bakingtin:"tin", caketin:"tin", mould:"tin", mold:"tin", bakingtray:"tray", bakingsheet:"tray", sheet:"tray", rack:"tray", counter:"board", worktop:"board", surface:"board", cuttingboard:"board", mixer:"bowl", processor:"blender", foodprocessor:"blender", sieve:"colander", fridge:"dish" };
  const CUTS = ["slices", "strips", "cubes", "chopped", "pieces", "halves", "wedges", "rings"], HEATS = ["low", "medium", "high", "off"];
  const flat = s => String(s == null ? "" : s).toLowerCase().replace(/[\s_-]+/g, ""), txt = (s, n) => String(s == null ? "" : s).replace(/\s+/g, " ").trim().slice(0, n || 400);
  const plain = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
  function place(x, d){ const m = /^([a-zé]+?)(\d)?$/.exec(flat(x)); if (!m) return d; const k = P[m[1]] ? m[1] : PSAME[m[1]]; return k ? k + (m[2] && m[2] !== "1" ? " " + m[2] : "") : d; }
  /* "10", 10, "10-12 min", "1 h 30", [10, 12] → [from, to] in minutes */
  function mins(x){
    if (x == null || x === "") return null; if (Array.isArray(x)) x = x.join("-"); if (typeof x === "number") return x > 0 ? [x, x] : null;
    const s = String(x).toLowerCase().replace(",", "."), one = q => { const h = /(\d+(?:\.\d+)?)\s*(?:h|ore?|uur|heures?)/.exec(q), sec = /(\d+)\s*(?:s|sec\w*)\b/.exec(q); let r = q; if (h) r = r.replace(h[0], ""); const n = sec && !h ? null : /(\d+(?:\.\d+)?)/.exec(r); return (h ? +h[1] * 60 : 0) + (n ? +n[1] : 0) + (sec && !h ? +sec[1] / 60 : 0); };
    const p = s.split(/\s*(?:-|–|—|\bto\b|\ba\b|\btot\b|\bà\b)\s*/).map(one).filter(n => n > 0); if (!p.length) return null; const hrs = /\d\s*(h|ore?|uur|heures?)\b/; if (p.length > 1 && hrs.test(s) && p[0] <= p[1] && !/m/.test(s.split(/[-–—]/)[0]) && !hrs.test(s.split(/[-–—]/)[0])) p[0] *= 60; return [p[0], Math.max(p[0], p[1] || p[0])];
  }
  /* items: the products of the list, to link by id or, when that fails, by name */
  function norm(raw, items){
    if (!raw || typeof raw !== "object") return null;
    if (Array.isArray(raw)) raw = { steps: raw }; items = items || [];
    const byId = new Map(items.map(i => [String(i.id), i])), byName = x => { const n = plain(x); return n.length > 2 && items.find(i => [i.name, ...Object.values(i.tr || {})].some(y => plain(y) === n)); };
    const steps = (Array.isArray(raw.steps) ? raw.steps : []).slice(0, 60).map(s => {
      if (typeof s === "string") s = { text: s }; if (!s || typeof s !== "object") return null;
      const said = flat(s.do || s.action || s.verb), verb = V[said] ? said : SAME[said] || "other", text = txt(s.text || s.instruction); if (!text && verb === "other") return null;
      const add = (Array.isArray(s.add) ? s.add : s.add ? [s.add] : []).map(a => { if (typeof a === "string") a = { item: a }; if (!a || typeof a !== "object") return null; const id = String(a.item || a.id || ""), hit = byId.get(id) || byName(a.name || id); const name = txt(a.name || (hit ? "" : id), 60); return hit || name ? { item: hit ? String(hit.id) : "", name, amount: txt(a.amount || a.qty, 40) } : null; }).filter(Boolean);
      const m = mins(s.min || s.minutes || s.time), temp = Math.round(+String(s.temp || s.temperature || "").replace(/[^\d.]/g, "")) || 0, cut = flat(s.cut || (CUTS.includes(said) ? said : "")), o = { do: verb, in: place(s.in || s.where, V[verb].in), text };
      if (add.length) o.add = add; const from = place(s.from, ""); if (from && from !== o.in) o.from = from; if (m) o.min = m; if (temp >= 30 && temp <= 320) o.temp = temp; if (HEATS.includes(flat(s.heat))) o.heat = flat(s.heat);
      if (verb === "cut") o.cut = CUTS.find(c => c === cut || c.startsWith(cut) && cut.length > 3) || { slice:"slices", dice:"cubes", mince:"chopped", chop:"chopped", halve:"halves", julienne:"strips" }[said] || "pieces";
      if (s.until) o.until = txt(s.until, 90); if (s.unsure) o.unsure = s.unsure === true ? "?" : txt(s.unsure, 200); if (verb === "other" && said && said !== "other") o.said = said.slice(0, 20);
      return o;
    }).filter(Boolean);
    let st = flat(raw.status || ""); st = /^(none|missing|no|unknown)$/.test(st) || !steps.length ? "none" : /^(partial|unclear|incomplete|unsure)$/.test(st) || steps.some(s => s.unsure) ? "partial" : "ok";
    const m = mins(raw.minutes || raw.time);
    return { status: st, why: txt(raw.why || raw.warning, 300), lang: String(raw.lang || "").toLowerCase().slice(0, 2), serves: txt(raw.serves, 30), minutes: m ? Math.round(m[1]) : 0, steps: st === "none" ? [] : steps };
  }
  /* ---------- the kitchen while cooking ----------
     look(add) → { colors:[…], form, icon } comes from the app. Returns, per step: { before, into, moved }: the pots before it (a copy), what is added, and what comes over from `from`.
     A pot: { stuff:[{ key, colors, form, icon, v }], mix 0 (in layers) | 1 (mixed) | 2 (smooth), brown 0–1, shape:"", puff } */
  const VOL = { liquid:3, chunk:3, leaf:2.2, powder:.9, strand:4, creamy:2.6, egg:1.8 }, copy = o => JSON.parse(JSON.stringify(o)), HOT = ["fry", "brown", "bake", "toast", "grill", "deepfry"];
  const none = () => ({ stuff: [], mix: 1, brown: 0, shape: "", puff: 1 });
  const hex = c => { c = String(c); if (c.length === 4) c = "#" + [...c.slice(1)].map(x => x + x).join(""); return [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) || 0); };
  function blendOf(stuff){ let n = 0; const r = [0, 0, 0]; stuff.forEach(x => { const w = x.v / x.colors.length; x.colors.forEach(c => { hex(c).forEach((q, i) => { r[i] += q * w; }); n += w; }); }); return n ? "#" + r.map(q => Math.round(q / n).toString(16).padStart(2, "0")).join("") : "#f8ecd0"; }
  const tint = L => { const all = L.reduce((a, x) => a + x.v, 0), green = L.filter(x => x.form === "leaf"); return green.length && green.reduce((a, x) => a + x.v, 0) < all / 2 ? L.filter(x => x.form !== "leaf") : L; };   // a few leaves don't colour a sauce
  const melt = (at, form) => { if (at.stuff.length > 1 || at.stuff[0] && at.stuff[0].form !== form) at.stuff = [{ key: at.stuff.map(x => x.key).join("+"), colors: [blendOf(tint(at.stuff))], form, icon: at.stuff[0].icon, v: at.stuff.reduce((a, x) => a + x.v, 0) * (at.stuff.length > 2 ? .8 : 1) }]; };
  function play(cook, look){
    let K = {}; return cook.steps.map(s => {
      const before = copy(K), at = K[s.in] = K[s.in] || none(), a = V[s.do].a, src = s.from && K[s.from], into = [], moved = [], shaped = src ? src.shape : "";
      const serve = ["plate", "garnish", "sprinkle", "season"].includes(a), only = src && s.add && !serve && s.add.some(x => src.stuff.some(y => y.key === (x.item || plain(x.name)))) ? s.add.map(x => x.item || plain(x.name)) : null;
      moved.shape = shaped; if (src){ const solid = src.stuff.some(y => !y.water); for (const x of src.stuff.slice()) if (!only || only.includes(x.key)){ if (x.water && a !== "pour" && solid) { src.stuff.splice(src.stuff.indexOf(x), 1); continue; } moved.push(x); src.stuff.splice(src.stuff.indexOf(x), 1); }
        if (moved.length){ at.mix = at.stuff.length ? (a === "layer" || a === "spread" ? 0 : 1) : src.mix; at.brown = Math.max(at.brown, src.brown); at.puff = Math.max(at.puff, src.puff); if (!at.stuff.length) at.shape = src.shape; } if (!src.stuff.length) K[s.from] = none(); }
      else if (a === "drain") at.stuff = at.stuff.filter(x => !x.water);
      (s.add || []).forEach(x => { const key = x.item || plain(x.name); if ((only || serve && !x.amount) && moved.some(y => y.key === key)) return; const l = look(x); into.push({ key, colors: l.colors, form: l.form, icon: l.icon, water: !!l.water, v: (VOL[l.form] || 3) * (l.few ? .35 : l.strong ? 2.2 : 1) }); });
      const ball = src && moved.length && !at.shape && at.stuff.length && (shaped === "balls" && /^(pot|pan|bowl)/.test(s.in) || at.stuff.every(x => x.form === "liquid" || x.form === "creamy")) ? shaped : "";   // meatballs stay balls in the oil or the sauce
      if (ball){ at.shape = ball; at.stuff.unshift(...moved); } else if (moved.length) at.stuff.push(...moved);
      if (into.length && at.stuff.length && at.mix && !at.shape && ["garnish", "sprinkle", "season"].includes(a)){ into.forEach(x => { x.top = true; }); at.stuff.push(...into); }   // on top of a mixed dish, not as a layer through it
      else if (into.length){ if (["layer", "spread", "add", "sprinkle", "garnish", "pour", "coat", "soak", "heat", "season"].includes(a) && at.stuff.length) at.mix = at.mix === 2 && at.stuff.length > 1 && !["layer", "spread", "sprinkle", "garnish"].includes(a) || at.mix && /^p[ao][nt]/.test(s.in) ? 1 : 0; at.stuff.push(...into); }
      if (["mix", "toss", "stir", "fold", "mash", "simmer", "marinate", "whisk", "blend", "knead", "crush"].includes(a)) at.stuff.forEach(x => { delete x.top; }); if (["mix", "toss", "stir", "fold", "mash", "simmer", "marinate"].includes(a)) at.mix = Math.max(1, at.mix); if (["whisk", "whip", "blend", "knead"].includes(a)) at.mix = 2; if (a === "whip") at.puff = 1.45; if (a === "rise") at.puff = 1.6; if (a === "knead") at.shape = "dough";
      if (["mix", "toss", "knead", "simmer", "stir", "whisk"].concat(/^pan/.test(s.in) ? ["pour"] : []).includes(a) && !/^pot/.test(s.in) && at.stuff.some(x => !x.water)) at.stuff = at.stuff.filter(x => !x.water);   // taken up by the rest
      if (a === "cut" || a === "peel") at.stuff.forEach(x => { if (a === "cut") x.cut = s.cut; });   // from here on it's drawn as pieces, no longer as the product
      const egg = at.stuff.filter(x => x.icon === "egg" || x.key.includes("eggs")), batter = /^pan/.test(s.in) && at.shape !== "balls" && (at.mix === 2 && at.stuff.some(x => x.form === "creamy") || egg.length && !at.stuff.some(x => x.form === "chunk" && !x.cut && !egg.includes(x)));   // an omelette or a pancake holds together
      if (batter && ["fry", "cover", "flip"].includes(a)){ at.shape = "disc"; const e = egg.length ? egg : at.stuff.filter(x => x.form === "creamy"); at.stuff = e.concat(at.stuff.filter(x => !e.includes(x) && (x.form === "chunk" || x.form === "leaf"))); }
      if (a === "roll" || a === "stretch") at.shape = "disc"; if (a === "shape") at.shape = "balls"; if (a === "reduce") at.stuff.forEach(x => { if (x.form === "liquid") x.v *= .5; }); if (a === "melt") at.stuff.forEach(x => { x.form = "liquid"; }); if (a === "cut" || a === "grate" || a === "crush"){ at.shape = ""; if (at.mix === 2) at.mix = 1; }
      if (at.stuff.length){ if (["knead", "shape", "roll", "stretch"].includes(a)) melt(at, "dough"); else if (["whisk", "whip", "blend"].includes(a)) melt(at, at.stuff.every(x => x.form === "liquid") ? "liquid" : "creamy"); else if (a === "mash") melt(at, "creamy"); else if (a === "crush" && /^bowl/.test(s.in) && at.stuff.length > 1){ if (!at.stuff.some(x => x.form === "creamy")) at.stuff.forEach(x => { if (x.form === "leaf") x.v *= 3; }); at.mix = 2; melt(at, "creamy"); } }
      if (HOT.includes(a)) at.brown = Math.min(1, at.brown + (a === "bake" ? .5 : .4)); if (a === "bake" && at.shape !== "balls") at.puff = Math.max(at.puff, 1.15);
      return { before, into, moved, after: copy(K) };
    });
  }
  /* Codes that the app can show (ck_…) and, in English, what the AI should repair */
  function check(cook, items){
    const out = [], add = (k, x, en, step) => out.push({ k, x, en, step }); if (!cook || cook.status === "none") return out;
    const used = new Set(cook.steps.flatMap(s => (s.add || []).map(a => a.item)).filter(Boolean)), text = plain(cook.steps.map(s => s.text).join(" "));
    const lost = (items || []).filter(i => !i.optional && !used.has(String(i.id))); if (lost.length) add("unused", lost.map(i => i.name).join(", "), `No step uses these ingredients: ${lost.map(i => i.id).join(", ")}. Put them in "add" of the step where they go in.`);
    cook.steps.forEach((s, i) => { const v = V[s.do], n = i + 1;
      if (v.t && !s.unsure && !s.temp && !/max|mass|maks/.test(plain(s.text))) add("temp", n, `Step ${n} (${s.do}) has no "temp".`, i); if (v.m && !s.unsure && !s.min && !s.until) add("time", n, `Step ${n} (${s.do}) has no "min".`, i); if (!s.text) add("text", n, `Step ${n} has no "text".`, i); if (s.said) add("verb", n, `Step ${n}: "${s.said}" isn't an action the app knows.`, i); });
    if (cook.steps.length < 3 && text.length < 220) add("short", cook.steps.length, "The steps are too short to cook from.");
    return out;
  }
  const prompt = (c, n) => `${n}. Cooking guide. Every section that is a dish (not Basics, Extras or a smoothie) also gets "cook": the recipe's own method, broken down so that the app can show it step by step with animations:
"cook": { "status": "ok", "why": "", "lang": "${c.notes}", "serves": "4", "minutes": 45, "steps": [{ "do": "cut", "in": "board", "add": [{ "item": "<id>", "amount": "150 g" }], "cut": "cubes", "text": "" }] }
- "do": exactly one of: ${Object.keys(V).filter(k => k !== "other").join(", ")}. Only if none fits: other. One action per step, in the order of the recipe.
- "in": where it happens: ${Object.keys(P).filter(k => k !== "oven").join(", ")}. A second one of a kind is "bowl 2". What goes into a place stays there until a step moves it, so use the same name again for the same pot.
- "from": the place that something comes out of, with "move", "pour", "drain", "toss" or "layer". Everything moves, unless "add" names what does.
- "add": what goes in during this step: "item" is the id of a product in this list, also of Basics, with the "amount" for this step. For water: { "name": "water" }.
- "min": minutes, 10 or [10, 12]. "temp": °C of the oven or oil. "heat": low, medium or high. "until": how to see that it's ready. "cut": ${CUTS.join(", ")}. Leave out what doesn't apply.
- "text": the full instruction in ${{ it:"Italian", fr:"French", nl:"Dutch" }[c.notes] || "English"}, in your own words, one or two short sentences, with the amounts, times and warnings.
- Every ingredient of the dish is in "add" of at least one step. Be exact: use only amounts, times and temperatures from the recipe. Never make one up.
- If the recipe is vague about a step, write it as it is and add "unsure": "<what isn't clear>" to that step, set "status" to "partial" and say in "why" what to look up.
- If you couldn't read the page, or it has no method, write only "cook": { "status": "none", "why": "<the reason, in ${{ it:"Italian", fr:"French", nl:"Dutch" }[c.notes] || "English"}>" }. An honest "none" is better than a guess.`;
  return { blendOf, hex, VERBS: V, PLACES: P, CUTS, norm, play, check, prompt, plain, mins, kind: x => String(x).split(" ")[0] };
})();
