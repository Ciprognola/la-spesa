"use strict";
window.LS_local = (() => {
  const P = window.LS_PRODUCTS, plain = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’`]/g, "'");
  /* One form for singular and plural, Italian and English: mele/mela, funghi/fungo, eggs/egg, potatoes/potato */
  const stem = w => { if (w === "cachi") return w; let s = w.replace(/(ch|sh|x)es$/, "$1"); if (s.length > 3 && /[^s]s$/.test(s)) s = s.slice(0, -1); s = s.replace(/(?:ch[ei]|c[ao])$/, "k").replace(/(?:gh[ei]|g[ao])$/, "q"); if (s.length > 3) s = s.replace(/(?<=..)([aeiou]{1,2}|y)$/, ""); return s.length < 4 && w.length > 3 && !(w.endsWith("s") && s === w.slice(0, -1)) ? s + "~" : s; };
  const SMALL = new Set("di del dello della dell dei degli delle d da al allo alla all ai agli alle a il lo la l i gli le un uno una the of an some for per in con with e ed and".split(" "));
  const JOIN = new Set("di del dello della dell dei degli delle d al allo alla all ai agli alle con of with in per for".split(" "));
  const words = s => plain(s).replace(/'/g, "' ").match(/[a-z0-9&%]+/g) || [];
  const keyOf = s => words(s).filter(w => !SMALL.has(w)).map(stem).join(" ");
  const BOOK = new Map(); let longest = 1;
  for (const k in P) for (const a of [P[k].it, P[k].en, ...P[k].also]){ const s = keyOf(a); if (!s) continue; if (!BOOK.has(s) || [P[k].it, P[k].en].includes(a)) BOOK.set(s, k); longest = Math.max(longest, s.split(" ").length); }

  /* ---------- quantities ---------- */
  const NUM = { un:1, uno:1, una:1, a:1, an:1, one:1, due:2, two:2, tre:3, three:3, quattro:4, four:4, cinque:5, five:5, sei:6, six:6, sette:7, seven:7, otto:8, eight:8, nove:9, nine:9, dieci:10, ten:10, dodici:12, twelve:12, dozzina:12, dozen:12, mezzo:.5, mezza:.5, half:.5, paio:2, couple:2, "½":.5, "¼":.25, "¾":.75, "⅓":.33, "⅔":.67, "⅛":.125 };
  const UNIT = {}; const unit = (u, f, l) => l.split(" ").forEach(w => UNIT[w] = [u, f]);
  unit("g", 1000, "kg kilo kilos chilo chili kili chilogrammo chilogrammi"); unit("g", 1, "g gr grammi grammo gram grams"); unit("g", 450, "lb lbs pound pounds"); unit("g", 100, "etto etti hg"); unit("ml", 1000, "l lt litro litri liter liters litre litres"); unit("ml", 1, "ml"); unit("ml", 10, "cl"); unit("ml", 100, "dl");
  unit("pc", 1, "pz pezzo pezzi piece pieces pcs"); unit("pack", 1, "pacco pacchi pacchetto pacchetti confezione confezioni conf pack packs packet packets scatola scatole box boxes busta buste sacchetto sacchetti bag bags"); unit("can", 1, "lattina lattine can cans tin tins scatoletta scatolette"); unit("bottle", 1, "bottiglia bottiglie bottle bottles"); unit("jar", 1, "barattolo barattoli vasetto vasetti jar jars");
  unit("bunch", 1, "mazzo mazzi mazzetto mazzetti bunch bunches"); unit("slice", 1, "fetta fette slice slices"); unit("clove", 1, "spicchio spicchi clove cloves"); unit("tbsp", 1, "cucchiaio cucchiai tablespoon tablespoons tbsp tbsps"); unit("tsp", 1, "cucchiaino cucchiaini teaspoon teaspoons tsp tsps"); unit("cup", 1, "tazza tazze cup cups"); unit("pinch", 1, "pizzico pizzichi pinch pinches"); unit("sprig", 1, "rametto rametti sprig sprigs"); unit("stick", 1, "gambo gambi costa coste stalk stalks"); unit("sachet", 1, "bustina bustine sachet sachets"); unit("leaf", 1, "foglia foglie leaf leaves"); unit("crate", 1, "cassa casse cassetta crate crates");
  const LBL = { it:{ pack:["confezione", "confezioni"], can:["lattina", "lattine"], bottle:["bottiglia", "bottiglie"], jar:["vasetto", "vasetti"], bunch:["mazzo", "mazzi"], slice:["fetta", "fette"], clove:["spicchio", "spicchi"], crate:["cassa", "casse"], stick:["gambo", "gambi"], sachet:["bustina", "bustine"], tbsp:["cucchiaio", "cucchiai"], tsp:["cucchiaino", "cucchiaini"], cup:["tazza", "tazze"], pinch:["pizzico", "pizzichi"], sprig:["rametto", "rametti"], leaf:["foglia", "foglie"] },
    en:{ pack:["pack", "packs"], can:["can", "cans"], bottle:["bottle", "bottles"], jar:["jar", "jars"], bunch:["bunch", "bunches"], slice:["slice", "slices"], clove:["clove", "cloves"], crate:["crate", "crates"], stick:["stick", "sticks"], sachet:["sachet", "sachets"], tbsp:["tbsp", "tbsp"], tsp:["tsp", "tsp"], cup:["cup", "cups"], pinch:["pinch", "pinches"], sprig:["sprig", "sprigs"], leaf:["leaf", "leaves"] } };
  const dec = (n, l) => { const s = String(Math.round(n * 100) / 100); return l === "it" ? s.replace(".", ",") : s; };
  function show(q, l){
    if (!q || !q.n) return ""; const { n, u } = q, m = q.x ? q.x + " x " : "";
    if (u === "g") return m + (n >= 1000 ? dec(n / 1000, l) + " kg" : dec(n, l) + " g"); if (u === "ml") return m + (n >= 1000 ? dec(n / 1000, l) + " l" : dec(n, l) + " ml");
    if (u === "pc") return dec(n, l); const w = (LBL[l] || LBL.en)[u]; return dec(n, l) + " " + w[n > 1 ? 1 : 0];
  }
  /* Takes the quantity out of a piece of text: [quantity, the rest] */
  function takeQty(s){
    let q = null; const units = Object.keys(UNIT).sort((a, b) => b.length - a.length).join("|"), D = "(\\d+\\s?[½¼¾⅓⅔⅛]|\\d+\\s\\d/\\d|\\d+/\\d+|\\d+(?:[.,]\\d+)?|[½¼¾⅓⅔⅛])", val = x => /^\d+\s?[½¼¾⅓⅔⅛]$/.test(x) ? parseInt(x) + NUM[x.slice(-1)] : /^\d+\s\d\//.test(x) ? parseInt(x) + val(x.split(/\s/)[1]) : x in NUM ? NUM[x] : x.includes("/") ? x.split("/")[0] / x.split("/")[1] : parseFloat(x.replace(",", "."));
    const go = (re, f) => { if (q) return; const m = re.exec(s); if (!m) return; const r = f(m); if (!r || !isFinite(r.n) || r.n <= 0) return; q = r; s = (s.slice(0, m.index) + " " + s.slice(m.index + m[0].length)).trim(); };
    const B = "(?<![\\p{L}\\d])", E = "(?![\\p{L}\\d])", W = Object.keys(NUM).filter(x => /[a-z]/.test(x)).join("|"), mk = (n, w) => { const [u, f] = UNIT[w.toLowerCase()]; return { n: n * f, u }; };
    go(new RegExp(`${B}(\\d+)\\s*[x×]\\s*${D}\\s*(${units})${E}\\.?`, "iu"), m => { const r = mk(val(m[2]), m[3]); return r.u === "g" || r.u === "ml" ? { x: +m[1], n: r.n, u: r.u } : { n: +m[1] * r.n, u: r.u }; });
    go(new RegExp(`${B}${D}\\s*(${units})\\s*[x×]\\s*(\\d+)${E}`, "iu"), m => { const r = mk(val(m[1]), m[2]); return r.u === "g" || r.u === "ml" ? { x: +m[3], n: r.n, u: r.u } : { n: +m[3] * r.n, u: r.u }; });
    go(new RegExp(`${B}${D}\\s*(${units})${E}\\.?(?:\\s+e\\s+mezz[oa]${E})?`, "iu"), m => mk(val(m[1]) + (/mezz[oa]$/i.test(m[0]) ? .5 : 0), m[2]));
    go(new RegExp(`${B}(?!a\\s+(?:fette|pezzi|spicchi))(${W})\\s+(?:an?\\s+)?(${units})${E}(?:\\s+e\\s+mezz[oa]${E}|\\s+and\\s+a\\s+half${E})?`, "iu"), m => mk(NUM[m[1].toLowerCase()] + (/(mezz[oa]|half)$/i.test(m[0]) ? .5 : 0), m[2]));
    go(new RegExp(`${B}(?:mezza dozzina|half a dozen)${E}`, "iu"), () => ({ n: 6, u: "pc" }));
    go(new RegExp(`${B}(?:a|un|una)\\s+(dozen|dozzina|paio|couple)${E}`, "iu"), m => ({ n: NUM[m[1].toLowerCase()], u: "pc" }));
    go(new RegExp(`${B}(?:[x×]\\s*(\\d+)|(\\d+)\\s*[x×])${E}`, "iu"), m => ({ n: +(m[1] || m[2]), u: "pc" }));
    go(new RegExp(`(?<![\\p{L}\\d,.-]|taglia |size |numero |n\\. )${D}(?![\\p{L}\\d%]|[.,-]\\d|\\s*(?:person|people|bambin|kids|adult))`, "iu"), m => ({ n: val(m[1]), u: "pc" }));
    go(new RegExp(`^(${W})\\s+(?=\\p{L})`, "iu"), m => /^(un|uno|una|a|an)$/i.test(m[1]) ? null : { n: NUM[m[1].toLowerCase()], u: "pc" });
    return [q, s.replace(/[()\[\]]/g, " ").replace(/\s+/g, " ").trim()];
  }

  /* What stands behind a comma or between brackets is often how to prepare it: "butter, softened", "coin, wrapped in foil", "decorations (optional)" */
  const PREP = /^(?:(?:very |finely |roughly |freshly |thinly |coarsely |at |well |lightly |molto |ben |ancora |già )*(?:softened|melted|chilled|cold|warm|chopped|sliced|diced|minced|crushed|grated|peeled|pitted|drained|rinsed|washed|beaten|sifted|separated|divided|halved|quartered|cubed|cut|torn|wrapped|toasted|cooked|uncooked|room temperature|optional|plus|to taste|for (?:the |a )?(?:\w+ )?(?:garnish|dusting|serving|decoration|greasing|pan|frying|topping|dough|filling)|to (?:serve|garnish|decorate)|as needed|if (?:needed|you like)|or more|such as|ammorbidit\w|morbid\w|fus\w|sciolt\w|fredd\w|tiepid\w|a temperatura|temperatura ambiente|tritat\w|affettat\w|tagliat\w|grattugiat\w|sbucciat\w|pelat\w(?= e| a|$)|sbattut\w|setacciat\w|scolat\w|sciacquat\w|lavat\w|puli\w+|snocciolat\w|avvolt\w|a (?:pezz|cubett|dadin|fett|rondell|striscio|listarell)\w+|facoltativ\w|q\.? ?b\.?|quanto basta|più (?:altr|quell)\w|per (?:guarnire|decorare|spolverare|servire|ungere|friggere|la teglia|l'impasto|il ripieno)|oppure))(?!\p{L})/iu;
  const exactly = s => { const w = keyOf(takeQty(s)[1]); return !!w && BOOK.has(w); };
  const isPrep = s => PREP.test(s.trim()) && !exactly(s);
  /* Notes leave the text as one private character each, so no later step splits or reads them. Returns [text, notes]. */
  const MARK = /[\uE000-\uE0FF]/g, HOLD = 0xE000;
  function takeNotes(s, notes){
    const mark = x => { notes.push(x.trim()); return " " + String.fromCharCode(HOLD + notes.length - 1); };
    s = s.replace(/\s*\(([^()\d]{2,60})\)/g, (m, x) => mark(x)).replace(/(\d[^,()]*?)\s*\((\d+)\)/g, (m, a, x) => a + mark(x));
    s = s.replace(/^(\W*)(?:la |the )?(zest|juice|rind|scorza|buccia|succo)\s+(?:of|di|d['’])\s*(?=(?:\d|½|un|una|mezzo|a|half)(?!\p{L}))/iu, (m, a, x) => a + mark(x.toLowerCase()) + " ");
    const out = []; s.split(/,(?!\d)\s*/).forEach(x => { if (out.length && isPrep(x)) out[out.length - 1] += mark(x); else out.push(x); });
    return out.join(", ");
  }
  const BULLET = /^[\s]*(?:[•*·▫◦‣✅☑✔✓❌🔲⬜➡👉–—-]|\[[ x]?\])\s*/u, AMOUNT = /^\s*(?:\d|[½¼¾⅓⅔⅛])/;
  const TITLES = /^(?:\d{1,2}[.)]\s*)?(?:ingredient[si]?|ingredienti|method|directions|instructions|preparation|procedimento|preparazione|(?:for|per) (?:the |la |il |lo |l'|le |i |gli )?(?:\p{L}+ ?){1,3}|to (?:serve|decorate|garnish))$/iu, PART = /(?:^|\s)(?:mixture|mix|dough|batter|filling|topping|frosting|icing|glaze|base|sauce|decorations?|impasto|ripieno|farcitura|glassa|copertura|condimento|decorazione|guarnizione)$/iu;
  /* Lines that name a part of a recipe instead of a product: "Cake mixture", "For decoration", "1. Ingredients" */
  function headings(L){
    const dots = L.filter(x => BULLET.test(x)).length, most = L.filter(x => AMOUNT.test(x.replace(BULLET, ""))).length > 2;
    return L.map((x, i) => { const s = x.trim(), bare = s.replace(/\s*:$/, ""); if (/^(?:\d{1,2}[.)]\s*)?(?:ingredients?|ingredienti)$/i.test(bare)) return true; if (!s || BULLET.test(x) || /[,;]/.test(s)) return false; if (/^\d{1,2}[.)]\s*\p{L}/u.test(s) ? !TITLES.test(bare) : AMOUNT.test(s)) return false;
      const after = L.slice(i + 1).find(y => y.trim()) || ""; if (/:$/.test(s)) return !exactly(bare); if (!after) return false;
      return !exactly(bare) && bare.split(/\s+/).length < 6 && (dots > 1 && BULLET.test(after) || most && TITLES.test(bare) || (TITLES.test(bare) || PART.test(bare)) && (BULLET.test(after) || AMOUNT.test(after) || /^(?:zest|juice|scorza|succo)/i.test(after))); });
  }

  /* ---------- products ---------- */
  const TASTES = new Set("chocolate strawberries lemons vanilla apples tomatoes tuna cheese chicken bacon hazelnuts honey pistachios berries milk salt pepper oranges peaches cherries mushrooms fish vegetables garlic bananas coconutmilk darkchoc coffee mint beef pork butter mango pears".split(" "));
  const HEADS = new Set("yogurt greekyogurt skyr biscuits cake icecream juice soup frozenpizza crisps pastasauce tea herbaltea milk snacks jam gum sweets crackers bread rolls meatballs burgers pasta cereal croissants salad cheese creamcheese popcorn rice butter chocolate kefir muesli readymeal freshpasta".split(" "));
  /* The products named in a piece of text, longest name first: [{ key, a, b }] with word positions */
  function spot(s){
    const w = words(s), hits = [], real = w.map((x, i) => SMALL.has(x) ? null : { s: stem(x), i }).filter(Boolean); let i = 0;
    while (i < real.length){ let hit = null; for (let n = Math.min(longest, real.length - i); n; n--){ const k = BOOK.get(real.slice(i, i + n).map(r => r.s).join(" ")); if (k){ hit = { key: k, a: real[i].i, b: real[i + n - 1].i }; i += n; break; } } if (hit) hits.push(hit); else i++; }
    return { w, hits, all: real.length };
  }
  const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s, other = l => l === "it" ? "en" : "it";
  function product(k, l, extra){ const p = P[k]; return Object.assign({ key: k, name: p[l], tr: { [other(l)]: p[other(l)] }, aisle: p.aisle, known: true }, extra); }

  const CHAT = /^\s*(?:\[\d{1,2}[./-]\d{1,2}[./-]\d{2,4},?\s+\d{1,2}[:.]\d{2}(?:[:.]\d{2})?(?:\s*[ap]\.?m\.?)?\]\s*[^:]{1,40}:|\d{1,2}[./-]\d{1,2}[./-]\d{2,4},?\s+\d{1,2}[:.]\d{2}(?:[:.]\d{2})?(?:\s*[ap]\.?m\.?)?\s+-\s+[^:]{1,40}:)\s*/i;
  const NOISE = /<media omessi>|<media omitted>|immagine omessa|image omitted|messaggio eliminato|this message was deleted|end-to-end/i;
  const HELLO = new RegExp("(?<!\\p{L})(?:" + ["ciao(?: amore| tesoro| a tutti)?", "buongiorno", "buonasera", "per favore", "per piacere", "grazie(?: mille)?", "mi raccomando", "(?:puoi|potresti|riesci a|devi|dobbiamo|devo|dovresti)(?: per favore)? (?:prendere|comprare|passare a prendere|portare)", "(?:prendi|compra|porta|prendere|comprare|ricordati|ricorda|ricordatevi)(?:mi|ci)?(?= )", "(?:mi|ci|ti|vi)? ?serv(?:e|ono)(?: anche)?", "(?:abbiamo|ho) bisogno (?:di|del|della|dei|delle)", "manca(?:no)?", "(?:è|e'|sono) finit[oaie]", "se (?:lo |la |li |le )?trovi", "anche", "ah", "poi", "qualche", "alcun[ei]", "un po['’]? (?:di|d['’])", "della spesa", "lista(?: della spesa)?:?", "spesa:", "oggi", "domani",
    "hi", "hello", "hey", "please", "pls", "thanks?(?: you| a lot)?", "(?:can|could) you (?:get|buy|bring|grab|pick up)(?: me| us)?", "(?:we|i)(?: also)? need(?: to (?:buy|get))?", "(?:we|i)(?:'re| are|'m| am) out of", "don'?t forget(?: the)?", "remember(?: the)?", "(?:buy|get|grab|bring)(?= )", "also", "some", "a few", "a bit of", "a little", "shopping list:?", "for (?:today|tomorrow|dinner|lunch)", "per (?:oggi|domani|cena|pranzo)", "a (?:cena|pranzo)"].join("|") + ")(?!\\p{L})", "giu");
  const NOT = /^(?:niente|non (?:serve|servono|prendere|comprare)|senza|no|not?|don'?t (?:buy|get|need)|we don'?t need|we have)\s+(?=\p{L})/iu;

  function parse(text, lang, learned){
    const l = lang === "it" ? "it" : "en", rows = [], skipped = [], links = [], pieces = []; learned = learned || {};
    let s = String(text || "").replace(/[\u200b\u200e\u200f\ufeff]/g, "").replace(/\u00a0/g, " ").replace(/\r/g, "");
    s = s.replace(/https?:\/\/[^\s<>"']+/g, u => { u = u.replace(/[),.;]+$/, ""); if (!links.includes(u)) links.push(u); return "\n"; });
    const notes = []; let side = ""; const put = (r, q, src, exact) => { r.exact = !!exact; pieces.push([show(q, l), src].filter(Boolean).join(" ") + (side ? " (" + side.replace(/[()]/g, "") + ")" : "")); if (side) r.note = side; side = "";
      if (q) r.q = q; r.src = src; const old = rows.find(o => o.name.toLowerCase() === r.name.toLowerCase());
      if (old){ old.q = add(old.q, r.q); if (r.note && r.note !== old.note) old.note = [old.note, r.note].filter(Boolean).join(", "); return; } r.id = "t-" + (r.key && r.name === P[r.key][l] ? r.key : plain(r.name).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "x" + rows.length); while (rows.some(o => o.id === r.id)) r.id += "-2"; rows.push(r);
    };
    const one = (raw, given) => {
      const held = raw.match(MARK); if (held){ side = held.map(c => notes[c.charCodeAt(0) - HOLD]).join(", "); raw = raw.replace(MARK, " "); } else if (given === undefined) side = "";
      let t0 = raw.replace(/^[\s+•*·▫◦‣✅☑✔✓❌🔲⬜➡👉–—-]+|^\s*\[[ x]?\]\s*|^\s*\d{1,2}[.)]\s+/gu, "").trim(); if (!t0) return;
      if (NOT.test(t0) && spot(t0).hits.length){ skipped.push(t0); pieces.push(t0); return; }
      let [q, r] = given === undefined ? takeQty(t0.replace(HELLO, " ").replace(/\s+/g, " ").trim()) : [given, t0]; r = r.replace(/(?:^|\s)(?:q\.?\s?b\.?|quanto basta|to taste|as needed)\s*$/i, "").replace(/^[\s,.:;!?'’-]+|[\s,.:;!?'’-]+$/g, "").replace(/^(?:di|del|dello|della|dell['’]|dei|degli|delle|d['’]|il|lo|la|l['’]|i|gli|le|un|uno|una|un['’]|of|the|an|a)\s*(?<=[\s'’])/iu, "").trim();
      if (!/\p{L}{2}/u.test(r)) return;
      const mine = learned[plain(r)]; if (mine){ const k = BOOK.get(keyOf(mine.name)); put(k && P[k][l] === mine.name ? product(k, l, { aisle: mine.aisle }) : { key: "", name: mine.name, tr: {}, aisle: mine.aisle, known: true }, q, r); return; }
      const { w, hits, all } = spot(r);
      if (!hits.length){ put({ key: "", name: cap(r), tr: {}, aisle: "", known: false }, q, r); return; }
      /* "latte uova pane": several products without a comma. "yogurt fragola" and "torta di mele" stay one. */
      if (hits.length > 1 && hits.every((h, i) => !i || !w.slice(hits[i - 1].b + 1, h.a).some(x => JOIN.has(x))) && !(hits.length === 2 && (HEADS.has(hits[0].key) && TASTES.has(hits[1].key) || HEADS.has(hits[1].key) && TASTES.has(hits[0].key)))){
        const cut = r.split(/\s+/); if (cut.length === w.length){ let a = 0; hits.forEach((h, i) => { const b = i === hits.length - 1 ? cut.length : h.b + 1; one(cut.slice(a, b).join(" "), i ? null : q); a = b; }); return; } }
      const exact = hits.length === 1 && all === spotSize(hits[0], w), en = hits.length > 1 && !w.some(x => JOIN.has(x)) && HEADS.has(hits[hits.length - 1].key), h = en ? hits[hits.length - 1] : hits[0];
      if (exact){ const same = [P[h.key].it, P[h.key].en].some(n => keyOf(n) === keyOf(r)); put(same ? product(h.key, l) : product(h.key, l, words(r).length && isLang(r, l) ? { name: cap(r), tr: {} } : {}), q, r, true); }
      else put(product(h.key, l, { name: cap(r), tr: {} }), q, r);
    };
    const spotSize = (h, w) => w.slice(h.a, h.b + 1).filter(x => !SMALL.has(x)).length;
    const all0 = s.split("\n").map(x => x.replace(CHAT, "")), head = headings(all0);
    all0.forEach((line, i) => {
      if (head[i]) return; if (NOISE.test(line)) return; line = line.trim(); if (!line) return;
      line = line.replace(/(\d+)\s*[–-]\s*(\d+)(?=\s*\p{L})/gu, "$2");   // "1–2 oranges": enough for both
      line = takeNotes(line, notes);
      line = line.replace(/(chil[oi]|kg|litr[oi]|l)\s+e\s+mezz[oa]/gi, "$1_e_mezzo").replace(/([\p{L}\d])\s*[;!?]\s*/gu, "$1\n").replace(/\.\s+(?=\p{L})/gu, "\n").replace(/,(?!\d)|(?<!\d),/g, "\n").replace(/\s\+\s|\s+\/\s+|\p{Extended_Pictographic}|\ufe0f/gu, "\n");
      line.split("\n").forEach(p => {
        const parts = p.split(/\s+(?:e|ed|and|&)\s+/i), whole = parts.length > 1 && BOOK.get(keyOf(takeQty(p)[1])) && spot(p).hits.length === 1;
        (whole ? [p] : parts).forEach(x => {
          x = x.replace(/_e_mezzo/g, " e mezzo");
          /* "latte 2 uova 6 pane": numbers between products */
          const n = x.match(/(?<![\p{L}\d])\d+(?:[.,]\d+)?(?!\d*[x×])/gu) || []; if (n.length > 1 && !/\d\s*[x×]\s*\d/.test(x) && spot(x).hits.length > 1){ const lead = !/\d\s*(?:kg|g|gr|l|ml|cl)?\s*$/i.test(x), b = lead ? x.split(/\s+(?=\d)/) : x.split(/(?<=\d\s*(?:kg|g|gr|l|ml|cl)?)\s+(?=\p{L})(?!(?:kg|g|gr|l|ml|cl|etti|litri)\b)/iu); b.forEach(y => one(y)); return; }
          one(x);
        });
      });
    });
    return { rows, skipped, links, pieces };
  }
  /* Is this name in the language of the labels? Only used to decide whether to keep the user's own words. */
  function isLang(s, l){ const k = keyOf(s), p = P[BOOK.get(k)]; if (!p) return false; const it = /[aeiou]$/.test(plain(s).trim()); return p.also.some(a => keyOf(a) === k) && (l === "it" ? it : !it || /e$/.test(plain(s).trim())); }
  function add(a, b){ if (!a) return b || null; if (!b) return a; const fl = q => q.x ? { n: q.x * q.n, u: q.u } : q; const x = fl(a), y = fl(b); return x.u === y.u ? { n: x.n + y.n, u: x.u } : a; }

  /* ---------- dishes + rows → groups ---------- */
  const COUNT = new Set(["pc", "clove", "stick", "bunch", "slice", "sachet", "pack", "jar", "leaf", "sprig", "bottle"]);
  const nice = (n, u) => COUNT.has(u) ? Math.max(1, Math.ceil(n - .01)) : u === "tbsp" || u === "tsp" ? Math.max(1, Math.round(n)) : n >= 1000 ? Math.ceil(n / 50) * 50 : n > 100 ? Math.ceil(n / 10) * 10 : Math.ceil(n / 5) * 5;
  function parts(dish){ return dish.add.split(", ").map(a => { const [key, n, u] = a.split(" "); return { key, q: n ? { n: +n, u } : null }; }); }
  /* o: { dishes: [id], people, rows, lang } */
  function build(o){
    const l = o.lang === "it" ? "it" : "en", groups = [], home = { id: "basics", kind: "home", rows: [] }, extra = { id: "extras", kind: "extras", rows: [] }, uses = {}, by = {};
    for (const id of o.dishes){
      const d = window.LS_DISHES.find(x => x.id === id); if (!d) continue; const g = { id: "d-" + id, kind: "dish", dish: d, rows: [] }; groups.push(g);
      for (const a of parts(d)){ const p = P[a.key], q = a.q ? { n: a.q.n * (d.makes ? 1 : o.people / d.n), u: a.q.u } : null; (uses[a.key] = uses[a.key] || []).push({ dish: d[l], q });
        if (by[a.key]){ by[a.key].raw = sum(by[a.key].raw, q); continue; } const r = product(a.key, l, { id: "p-" + a.key, raw: q ? [q] : [], note: "" }); by[a.key] = r; (p.home ? home : g).rows.push(r); }
    }
    for (const k in by){ const r = by[k], U = uses[k]; r.q = r.raw.length ? { n: nice(r.raw[0].n, r.raw[0].u), u: r.raw[0].u } : null; r.more = r.raw.slice(1).map(q => ({ n: nice(q.n, q.u), u: q.u })); if (U.length > 1) r.note = U.map(x => x.dish + (x.q ? " " + show({ n: nice(x.q.n, x.q.u), u: x.q.u }, l) : "")).join(", "); delete r.raw; }
    for (const t of o.rows){ const r = by[t.key];   // typed as well as needed for a dish
      if (r && t.exact && !P[t.key].home){ r.name = t.name; r.tr = t.tr; if (t.q){ const x = add(r.q, t.q); if (x !== r.q || !r.q){ const before = show(r.q, l); r.q = x; r.note = [r.note || (before ? (l === "it" ? "Ricetta " : "Recipe ") + before : ""), (l === "it" ? "in più " : "extra ") + show(t.q, l)].filter(Boolean).join(", "); continue; } } else continue; }
      extra.rows.push(Object.assign({ note: "" }, t)); }
    if (extra.rows.length) groups.push(extra); if (home.rows.length) groups.push(home);
    return { groups: groups.filter(g => g.rows.length || g.kind === "dish") };
  }
  const sum = (a, q) => { if (!q) return a; const i = a.findIndex(x => x.u === q.u); if (i < 0) return a.concat(q); a[i] = { n: a[i].n + q.n, u: q.u }; return a; };
  const qtyText = (r, l) => [r.q, ...(r.more || [])].map(q => show(q, l)).filter(Boolean).join(" + ");
  /* A dish's own recipe in one line, for the message to an AI */
  const dishText = d => parts(d).map(a => [show(a.q, "en"), P[a.key].en.toLowerCase()].filter(Boolean).join(" ")).join(", ");

  /* One product per line, without names, times and greetings. For an AI (whole = true) sentences stay whole, because it understands them. */
  function tidy(text, lang, learned, whole){
    if (!whole){ const p = parse(text, lang, learned); return { lines: p.pieces, links: p.links }; }
    const links = [], lines = [], raw = String(text || "").replace(/[\u200b\u200e\u200f\ufeff]/g, "").replace(/\r/g, "").replace(/https?:\/\/[^\s<>"']+/g, u => { u = u.replace(/[),.;]+$/, ""); if (!links.includes(u)) links.push(u); return "\n"; }).split("\n").map(x => x.replace(CHAT, "")), head = headings(raw); raw.forEach((x, i) => {
      if (NOISE.test(x)) return; if (head[i]){ const h = x.trim().replace(/^\d{1,2}[.)]\s*|\s*:$/g, ""); if (!/^(?:ingredient\w*|spesa|lista|list)$/i.test(h)) lines.push(h + ":"); return; } x = x.replace(/^[\s•*·▫◦‣✅☑✔✓❌🔲⬜➡👉–—-]+/u, "").trim(); if (takeNotes(x, []) !== x){ lines.push(x.replace(/^\+\s*/, "")); return; } const p = x.replace(/^\+\s*/, "").split(/[;,](?!\d)/).map(y => y.trim()).filter(Boolean);
      (p.length > 1 && p.every(y => y.split(/\s+/).length < 7) ? p.flatMap(y => y.split(/\s+(?:e|ed|et|en|and|&)\s+/i)).map(y => y.replace(/[\s!.?]+$/, "")) : [x]).forEach(y => { if (/[\p{L}\d]{2}/u.test(y.replace(HELLO, " "))) lines.push(y); }); });
    return { lines, links };
  }
  const NAMES = []; for (const k in P) for (const a of [P[k].it, P[k].en, ...P[k].also]){ const w = words(a).filter(x => !SMALL.has(x)); if (w.length) NAMES.push({ k, a, s: w.join(" "), n: w.length }); }
  /* letters that differ, two swapped neighbours count once; stops at more than max */
  function dist(a, b, max){
    if (Math.abs(a.length - b.length) > max) return 99; let p2 = [], p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++){ const c = [i]; for (let j = 1; j <= b.length; j++){ c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], p2[j - 2] + 1); } p2 = p; p = c; }
    return p[b.length];
  }
  /* "2 kg zuchine" → "2 kg zucchine"; null when nothing is close enough. It only proposes: the user decides. */
  function spell(s, lang, part){   // part: the line holds a known product already, so only a longer name counts
    const l = lang === "it" ? "it" : "en", tok = [...String(s).matchAll(/[\p{L}\d'’&%]+/gu)].map(m => ({ w: words(m[0]).filter(x => !SMALL.has(x)).join(" "), a: m.index, b: m.index + m[0].length })).filter(x => x.w && !/^\d/.test(x.w) && !(x.w in UNIT)); let best = null;
    for (let n = Math.min(4, tok.length); n; n--) for (let i = 0; i + n <= tok.length; i++){ const w = tok.slice(i, i + n).map(x => x.w).join(" "), max = w.length < 4 ? 0 : w.length < 6 ? 1 : w.length < 11 ? 2 : 3; if (!max) continue;
      if (n < tok.length && w.length < 6) continue;
      for (const N of NAMES){ if (N.n !== w.split(" ").length || part && N.n < 2) continue; const d = dist(w, N.s, max); if (!d || d > max || w[0] !== N.s[0] && d > 1) continue; const v = d / w.length - w.length / 1000 - N.s.length / 1e5 + ([P[N.k].it, P[N.k].en].includes(N.a) ? 0 : .01) + (N.a === P[N.k][other(l)] ? .02 : 0); if (!best || v < best.v) best = { v, a: tok[i].a, b: tok[i + n - 1].b, t: N.a === P[N.k][other(l)] ? P[N.k][l] : N.a }; } }
    if (!best) return null; const r = s.slice(0, best.a) + (best.a ? best.t[0].toLowerCase() + best.t.slice(1) : best.t) + s.slice(best.b); return r;
  }
  /* One tidy line for the screen: { kind: "ok" | "new" | "not", name, qty, aisle, fix } */
  function look(s, lang, learned){
    if (/:$/.test(s) && headings([s])[0]) return { kind: "head", name: s.replace(/\s*:$/, ""), qty: "", aisle: "" };
    const p = parse(s, lang, learned), r = p.rows[0]; if (p.skipped.length && !r) return { kind: "not", name: s, qty: "", aisle: "" }; if (!r || p.rows.length > 1) return { kind: "new", name: s, qty: "", aisle: "" };
    return { kind: r.known ? "ok" : "new", name: r.name, src: r.src, note: r.note, qty: show(r.q, lang), aisle: r.aisle, tr: r.tr, fix: r.note ? null : !r.known ? spell(s, lang) : r.exact || !r.key ? null : spell(s, lang, true) };
  }
  return { qty: s => takeQty(String(s || ""))[0], parse, tidy, spell, look, build, show, qtyText, dishText, plain, find: s => BOOK.get(keyOf(s)) || null };
})();
