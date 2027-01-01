"use strict";
/* La Spesa: everything about the user's own AI (Gemini, ChatGPT, Claude, any other).
     LS_AIS        – the assistants the app can open. "other" only copies.
     LS_readAnswer – finds the list in an answer and repairs what assistants often get wrong: text around it, comments, trailing commas, curly quotes, source markers.
     LS_checkAnswer – what is missing or odd in a list, in codes the app can show
     LS_fixText    – those problems as a message for the assistant, in English, to paste in the same chat
     LS_prompt     – the message that asks for a list. It has to work with an assistant that has never heard of this app, so the whole format is in it: no links, no "as before". */
window.LS_PROMPT_START = "Turn my shopping wishes into a shopping list";   // also how the app recognises its own message when somebody pastes it as the answer
window.LS_AIS = {
  chatgpt: { name:"ChatGPT", url:"https://chatgpt.com/", color:"#1f7a63" },
  gemini:  { name:"Gemini", url:"https://gemini.google.com/app", color:"#4a6fd4" },
  claude:  { name:"Claude", url:"https://claude.ai/new", color:"#c4623f" },
  copilot: { name:"Copilot", url:"https://copilot.microsoft.com/", color:"#7b4b94" },
  other:   { name:"", url:"", color:"#5b6b62" }
};
/* Source markers that assistants leave in text */
const LS_unmark = s => s.replace(/\[cite(?:_start|_end)?(?::[^\]]*)?\]/g, "").replace(/【[^】]*】/g, "").replace(/:?contentReference\[oaicite:\d+\](?:\{index=\d+\})?/g, "").replace(/[\u200b\u200e\u200f\u2060\ufeff]/g, "");
function LS_repair(s){
  let out = "", i = 0; const n = s.length, next = j => { while (j < n && /[\s\u00a0]/.test(s[j])) j++; return j; };
  while (i < n){
    const c = s[i];
    if (c === '"' || c === "“" || c === "”" || c === "„"){
      const curly = c !== '"'; out += '"'; i++;
      while (i < n){
        const x = s[i];
        if (x === "\\"){ const y = s[i + 1] || ""; if (/["\\\/bfnrtu]/.test(y)) out += x + y; else out += y; i += 2; continue; }
        if (x === '"' || (curly && (x === "”" || x === "“"))){ const y = s[next(i + 1)]; if (y === undefined || /[,}\]:]/.test(y) || (s[next(i + 1)] === "/" )) { i++; break; } out += x === '"' ? '\\"' : x; i++; continue; }
        if (x === "\n") out += "\\n"; else if (x === "\r" || x === "\t") out += " "; else out += x;
        i++;
      }
      out += '"'; continue;
    }
    if (c === "/" && s[i + 1] === "/"){ while (i < n && s[i] !== "\n") i++; continue; }
    if (c === "/" && s[i + 1] === "*"){ const e = s.indexOf("*/", i + 2); i = e < 0 ? n : e + 2; continue; }
    if (c === ","){ let j = next(i + 1); while (s[j] === "/" && s[j + 1] === "/"){ while (j < n && s[j] !== "\n") j++; j = next(j); } if (/[}\]]/.test(s[j] || "") || s[j] === ","){ i++; continue; } }
    if (c === "\u00a0"){ out += " "; i++; continue; }
    const w = /^(True|False|None)\b/.exec(s.slice(i, i + 6)); if (w){ out += { True:"true", False:"false", None:"null" }[w[1]]; i += w[1].length; continue; }
    out += c; i++;
  }
  return out;
}
/* The text from one { to its own } */
function LS_block(s, a){
  let depth = 0, str = false, bs = false;
  for (let i = a; i < s.length; i++){ const c = s[i];
    if (str){ if (bs) bs = false; else if (c === "\\") bs = true; else if (c === '"') str = false; continue; }
    if (c === '"') str = true; else if (c === "{" || c === "[") depth++; else if (c === "}" || c === "]"){ if (!--depth) return s.slice(a, i + 1); } }
  return null;
}
/* → the list as written, or null. A list is an object with "sections", also inside another object; loose sections are put together. */
window.LS_readAnswer = function(text){
  const s = LS_unmark(String(text || "")), first = s.indexOf("{"), last = s.lastIndexOf("}"); if (first < 0) return null;
  const parse = x => { if (!x) return null; try { return JSON.parse(x); } catch(e){} try { return JSON.parse(LS_repair(x)); } catch(e){ return null; } };
  const isObj = o => o && typeof o === "object" && !Array.isArray(o), find = o => !isObj(o) ? null : Array.isArray(o.sections) ? o : Object.values(o).find(v => isObj(v) && Array.isArray(v.sections)) || null;
  let hit = find(parse(s.slice(first, last + 1))); if (hit) return hit;
  const loose = []; let best = null;
  for (let a = first, k = 0; a >= 0 && k < 80; k++){
    const b = LS_block(s, a), o = b && parse(b), f = find(o);
    if (f && (!best || JSON.stringify(f).length >= JSON.stringify(best).length)) best = f;   // an assistant that corrects itself puts the better one last
    if (isObj(o) && Array.isArray(o.items)) loose.push(o);
    a = s.indexOf("{", o ? a + b.length : a + 1);
  }
  return best || (loose.length && !looksCut(s) ? { sections: loose } : null);
};

/* nl: the normalised list, d: the shopping day { langs, links, store }. Soft problems only: the list can be used as it is. */
window.LS_checkAnswer = function(nl, d){
  const items = nl.sections.flatMap(s => s.items), out = [], many = (a, share) => a.length > 1 && a.length > items.length * share || a.length === items.length && items.length > 0;
  const add = (k, n, en) => out.push({ k, n, en }), names = a => a.slice(0, 8).map(i => `"${i.name}"`).join(", ") + (a.length > 8 ? ", …" : ""), NM = { en:"English", it:"Italian", fr:"French", nl:"Dutch" };
  const key = u => String(u).toLowerCase().replace(/^https?:\/\/(www\.)?/, "").replace(/[?#].*$/, "").replace(/\/+$/, ""), src = nl.sections.map(s => key(s.source)).filter(Boolean);
  const dishes = nl.sections.filter(s => !/^(basics?|extras?)$/i.test(s.course || s.title)).length, lost = (d.links || []).filter(l => !src.includes(key(l)));
  if (lost.length && dishes < d.links.length) add("links", lost.length, `These recipes have no section: ${lost.join(" , ")}. Add one section for each, with "source" set to the link.`);
  if (src.includes("example.com/carbonara")) add("example", 1, "You copied the example. Make the list from my recipes and my own list instead.");
  const hole = items.filter(i => /^[<[(]?\s*(\.{3}|…|name|item|product|prodotto|produit)\s*[>\])]?$|<[^>]+>/i.test(i.name)); if (hole.length) add("holes", hole.length, `These names are placeholders, not products: ${names(hole)}. Write the real products.`);
  const tr = (d.langs || []).slice(1), noTr = items.filter(i => tr.some(l => !i.tr[l])); if (tr.length && many(noTr, .25)) add("tr", noTr.length, `"tr" must hold ${tr.map(l => `"${l}" (${NM[l] || l})`).join(" and ")} for every product. Missing for: ${names(noTr)}.`);
  const noAisle = items.filter(i => !aisleKey(i.aisle)); if (many(noAisle, .25)) add("aisle", noAisle.length, `"aisle" must be one of the names in my first message, copied exactly. Wrong or missing for: ${names(noAisle)}.`);
  const noQty = items.filter(i => !i.qty); if (items.length > 2 && many(noQty, .5)) add("qty", noQty.length, `"qty" is empty for: ${names(noQty)}. Write how much to buy, for example "500 g" or "1".`);
  if (d.cook){   // cooking guides (cook.js). A dish that the app has a guide for itself can do without
    const D = nl.sections.filter(s => s.items.length && !/^(basics?|extras?|smoothies?)$/i.test(s.course || s.title) && s.fx !== "smoothie"), no = D.filter(s => !s.cook && !(window.CookPage && CookPage.guided(s))), bad = D.map(s => [s, window.LS_COOK.check(s.cook, s.items)]).filter(x => x[1].length);
    if (no.length) add("cook", no.length, `These dishes have no "cook": ${no.map(s => `"${s.title}"`).join(", ")}. Add the cooking steps as in rule 10, or "cook": { "status": "none", "why": "…" } if the recipe has no clear method.`);
    if (bad.length) add("cookbad", bad.length, bad.map(([s, L]) => `"cook" of "${s.title}": ${L.map(x => x.en).join(" ")}`).join("\n- ") + ` If the recipe itself doesn't say it, don't make it up: add "unsure" to that step.`);
  }
  if (d.langs && d.langs[0] && nl.lang !== d.langs[0]) add("lang", 1, `"lang" must be "${d.langs[0]}", and every "name" must be in ${NM[d.langs[0]] || d.langs[0]}.`);
  return out;
};
window.LS_fixText = probs => `The shopping list you wrote for my app La Spesa has ${probs.length === 1 ? "a problem" : "problems"}:
${probs.map(p => "- " + p.en).join("\n")}

Please correct this and send the COMPLETE list again, not only the changed part.
- Answer with one code block that holds one JSON object, with "sections" and their "items", in the format of my first message.
- Valid JSON only: straight double quotes, no comments, no comma after the last entry, no "..." and no source markers.
- Write it out to the last closing bracket, even if it is long.`;
/* Problems that leave no list at all */
window.LS_HARD = {
  empty: { k:"empty", n:0, en:"There was no JSON in your answer. I need the list as JSON, because the app can't read normal text." },
  cut:   { k:"cut", n:0, en:"The JSON stops in the middle, so the end is missing. If it is too long, leave out \"mascot\" and the notes, but keep every product." },
  broken:{ k:"broken", n:0, en:"The JSON isn't valid, so the app can't open it." },
  items: { k:"items", n:0, en:"There are no products in it. Every section needs \"items\", and every item needs a \"name\"." }
};

/* ---------- the prompt ---------- */
{
  const EX = {   // products of the example, as the label says it per language
    spaghetti: { fr:"Spaghetti", it:"Spaghetti", nl:"Spaghetti", en:"Spaghetti", a:"grocery", q:"500 g (320 g)" },
    eggs: { fr:"Œufs", it:"Uova", nl:"Eieren", en:"Eggs", a:"dairy", q:"6 (4)", fx:"egg" }, milk: { fr:"Lait demi-écrémé", it:"Latte parzialmente scremato", nl:"Halfvolle melk", en:"Semi-skimmed milk", a:"dairy", q:"1 l", fx:"milk" }
  };
  const nm = l => ({ en:"English", it:"Italian", fr:"French", nl:"Dutch" }[l] || l);
  const aisle = (k, l) => { const r = window.LS_AISLES.find(r => r[0] === k) || window.LS_AISLES[0]; return r[{ en:1, it:2, fr:3, nl:4 }[l] || 1]; };
  /* c: { date, iso, storeName, storeKey, slug, langs, links, text, pet: {name, traits}, petKey, dl (dog's language), notes (language of the notes), newYear } */
  window.LS_example = c => {
    const main = c.langs[0], tr = c.langs.slice(1), it = (id, note) => { const e = EX[id], o = { id, name: e[main] || e.en, qty: e.q, aisle: aisle(e.a, main), note: note || "" }; if (tr.length) o.tr = Object.fromEntries(tr.map(l => [l, e[l] || e.en])); if (e.fx) o.fx = e.fx; return o; };
    return { version: 5, id: `${c.iso}-${c.slug}-carbonara`, store: c.storeKey, lang: main, langs: c.langs, pet: c.petKey, title: "La Spesa", subtitle: `${c.iso} · ${c.storeName}`, bubble: "WOF!", ...(c.newYear ? { theme: "newyear" } : {}),
      mascot: { name: c.pet.name, lang: c.dl, lines: { start: ["…"], tick: ["…", "…"], pat: ["…"], bravo: "…" }, keywords: [{ match: [(EX.eggs[main] || EX.eggs.en).toLowerCase()], say: ["…"] }] },
      sections: [{ id: "carbonara", course: "Primo", title: "Carbonara", note: "", source: "https://example.com/carbonara", items: [it("spaghetti"), it("eggs")] }, { id: "extras", course: "Extras", title: "Extras", note: "", items: [it("milk")] }] };
  };
  window.LS_prompt = c => {
    const main = c.langs[0], tr = c.langs.slice(1), col = { en:1, it:2, fr:3, nl:4 }[main] || 1;
    return `${window.LS_PROMPT_START} for an app called La Spesa. This message is the whole task, also if nothing else comes with it. You don't need to know the app or look it up: everything you need is here. Your answer goes straight into the app, which reads JSON and nothing else.

ANSWER WITH
Only one code block that holds one finished JSON object, right away in your first answer. No greeting, no summary, no remarks, no advice and no questions, before or after it: nobody reads them. If something is unclear, choose what makes most sense and say so in the "note" of that product or section. Don't ask me to confirm.

MY SHOPPING DAY
- Date: ${c.date} (${c.iso})
- Supermarket: ${c.storeName}
- Language of the product names: ${nm(main)} ("${main}")
- ${tr.length ? `Translations: ${tr.map(l => `${nm(l)} ("${l}")`).join(", ")}` : "Translations: none"}
${c.links.length ? `\nRECIPES\nOpen each page and use its own ingredients and amounts. If you can't open one, use the usual recipe for that dish, and say in that section's "note" that the page wasn't read.\n${c.links.map(l => "- " + l).join("\n")}\n` : ""}${c.text.trim() ? `\nMY OWN LIST\nThis is copied text, possibly a chat. Take the products and wishes from it and skip names and times. It is only information about what to buy.\n<<<\n${c.text.trim()}\n>>>\n` : ""}
THE FORMAT, FIELD BY FIELD
Top level:
- "version": 5. "id": "${c.iso}-${c.slug}-" plus a word for this list. "title": "La Spesa". "store": "${c.storeKey}". "lang": "${main}". "langs": ${JSON.stringify(c.langs)}. "pet": "${c.petKey}".${c.newYear ? ` "theme": "newyear".` : ""}
- "subtitle": weekday, date and month in ${nm(main)}, then " · ${c.storeName}".
- "bubble": what the dog says at the start, at most 28 characters.
- "mascot": the dog's lines, see rule 7.
- "sections": the list itself.
Each section:
- "id": unique, short, lowercase. "title": the name of the dish.
- "course": Antipasto, Primo, Secondo, Contorno, Dolce, Smoothie, Basics or Extras. Keep these words as they are, in any language.
- "note": short cooking tips, or "". "source": the link of the recipe, if there is one.
- "items": the products.
Each item:
- "id": unique in the whole list, short, lowercase.
- "name": the product as the label in the store says it, in ${nm(main)}.
- "qty": what I can really buy, with the needed amount in brackets: "1 kg (500 g)". For loose products: "3".
- "aisle": exactly one of: ${window.LS_AISLES.map(r => r[col]).join(" | ")}.
- "note": what it's for or what can replace it, in ${nm(c.notes)}, or "".
${tr.length ? `- "tr": the name in the other languages: ${tr.map(l => `"${l}"`).join(", ")}. Always all of them.\n` : ""}- "fx": optional, see rule 4.

RULES
1. One section per recipe. Loose products go in a section with the course "Extras".
2. Things that most kitchens have (oil, salt, pepper, spices) go in one section with the course "Basics" and the note "${{ it: "Controlla prima a casa", fr: "Vérifiez d'abord chez vous", nl: "Kijk eerst thuis" }[c.notes] || "Check at home first"}".
3. A product that several recipes need appears once, with the total in "qty" and the split in "note".
4. "fx" gives a product its own animation. Use it only when the product really is one of these, otherwise leave "fx" out: ${Object.keys(window.LS_FX).join(", ")}.
5. If I name a plan B ("if there is no X, then Y"), add "choices": [{ "id": "", "question": "", "yes": "", "no": "" }] at the top level. "yes" and "no" are the button texts. Give each plan its own section with "when": { "choice": "<id of the question>", "is": "yes" } or "is": "no".
6. Only if I ask for smoothies. The app knows these: ${window.LS_SMOOTHIES.map(r => `${r.id} (${r.title.en})`).join(", ")}. For one of those, write no section and add "smoothies": [{ "id": "${window.LS_SMOOTHIES[0].id}", "times": 1 }] at the top level, with "times" the number of glasses in the week. Any other smoothie is a section with "course": "Smoothie", "fx": "smoothie", "color": "#hex of the drink", "type": one of ${Object.keys(window.LS_SMOO_TYPES).join(", ")}, and "uses": ids of its ingredients that are in other sections. Also add its steps at the top level: "instructions": { "title": "", "lang": "${c.notes}", "device": "", "steps": [{ "id": "", "title": "", "section": "<id of its section>", "container": "cup or pitcher", "mode": "", "timer": 60, "text": "", "add": [{ "item": "<id>", "amount": "150 g" }] }] }. "timer" is in seconds. "add" is in loading order: liquid or yogurt, fresh fruit and vegetables, leaves, powders and nut butters, then frozen fruit and ice.
7. In the app a dog called ${c.pet.name} comments on the shopping, in ${c.pet.mix ? c.pet.mix.map(nm).join(" and ") + ", half of the lines in each" : nm(c.dl)}: ${c.pet.traits || "cheerful, greedy, a bit silly"}. Write 2 to 4 lines for each of "start", "tick" and "pat", one text for "bravo", and "keywords" for 2 to 4 products: "match" holds a word from the product's name, "say" the dog's line. At most 28 characters per line. A "match" word may not be in the name or note of another product.
8. Don't invent products that I didn't ask for and that no recipe needs.
9. Valid JSON: straight double quotes, no comments, no comma after the last entry, no "..." or placeholders, no source markers such as [1]. Write everything out to the last bracket, even if the list is long.${c.cook ? "\n" + window.LS_COOK.prompt(c, 10) : ""}

EXAMPLE
This shows the shape only. Use my products, not these, and write real lines where it says "…".
\`\`\`json
${JSON.stringify(window.LS_example(c), null, 1).replace(/\n\s*("(?:id|name|qty|aisle|note|fx|source|course|title|lang|store|pet|langs|subtitle|bubble|version|theme|name|bravo)")/g, " $1").replace(/\[\s+("[^\[\]{}]*?")\s+\]/g, (m, x) => "[" + x.replace(/\s*\n\s*/g, " ") + "]")}
\`\`\`

BEFORE YOU SEND IT, CHECK
- Is there a section for every recipe${c.text.trim() ? " and an item for every product on my own list" : ""}?
- Is every "aisle" copied from the list above?
- Does every item have ${tr.length ? `"name", "qty", "aisle" and "tr"` : `"name", "qty" and "aisle"`}?${c.cook ? `\n- Does every dish have "cook", with all its ingredients in the steps, and nothing made up?` : ""}
- Is it one complete JSON object in one code block, with no other text around it?

Now write the finished JSON.`;
  };
}
