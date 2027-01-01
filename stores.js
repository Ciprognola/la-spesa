window.LS_STORES = {
  intermarche: { name:"Intermarché", match:/intermarch/i, style:"market", lang:"fr", main:"#d4222b", second:"#ffffff", trim:"#26201f", cart:["#2f2a29","#120f0f"], chime:[0,7,12],
    shelf:["apple","carrot","orange","leafy","lemon","beet"],
    hello:{ it:["Intermarché! Si annusa!","Le cassette di frutta! WOF!"], en:["Intermarché! Sniff sniff!"], fr:["Intermarché ! Ça sent bon !"], nl:["Intermarché! Snuffelen maar!"] } },
  carrefour: { name:"Carrefour", match:/carrefour/i, style:"hall", lang:"fr", main:"#1f5fae", second:"#e23b3b", trim:"#123a6d", cart:["#2f74c9","#174a8a"], chime:[12,7,4],
    shelf:["milk","jar","yogurt","flour","fizz","cheese","peanut","soap"],
    hello:{ it:["Carrefour! Quante corsie!","Corsia uno… si parte!"], en:["Carrefour! So many aisles!"], fr:["Carrefour ! Que de rayons !"], nl:["Carrefour! Zoveel rayons!"] } },
  ah: { name:"Albert Heijn", match:/[Aa]lbert ?[Hh]eijn|\bAH\b|-ah-/, style:"bakery", lang:"nl", main:"#0f8fc4", second:"#ffffff", trim:"#0a4f73", cart:["#17a3dc","#0a6a96"], chime:[7,4,7,12],
    shelf:["cheese","bread","apple","milk","coffee","waffle"],
    hello:{ it:["Albert Heijn! Che profumino!","Pane, formaggio… tulipani!"], en:["Albert Heijn! Smells lovely!"], fr:["Albert Heijn ! Ça sent bon !"], nl:["Albert Heijn! Dat ruikt lekker!","Brood, kaas… tulpen!"] } },
  jumbo: { name:"Jumbo", match:/\bjumbo\b/i, style:"giant", lang:"nl", main:"#f5b800", second:"#26201f", trim:"#26201f", ink:"#26201f", cart:["#f5b800","#26201f"], chime:[0,0,7,5],
    shelf:["banana","cereal","egg","juicebox","brie","orange","peanut","fizz"],
    hello:{ it:["Jumbo! Tutto è gigante!","Giallo come una banana!"], en:["Jumbo! Everything's huge!"], fr:["Jumbo ! Tout est géant !"], nl:["Jumbo! Alles is reusachtig!","Geel als een banaan!"] } },
  lidl: { name:"Lidl", match:/\blidl\b/i, style:"discount", lang:"", langs:["it","nl","fr"], main:"#0a50a8", second:"#ffe000", trim:"#0b2f63", cart:["#ffd500","#0a50a8"], chime:[7,7,12,4],
    shelf:["banana","milk","cereal","juicebox","chocbar","egg","fizz","yogurt"],
    hello:{ it:["Lidl! Cerco un trapano? Forse!","Lidl! Pane caldo all'entrata!"], en:["Lidl! Do I need a drill? Maybe!","Lidl! Warm bread first!"], fr:["Lidl ! Une perceuse ? Pourquoi pas !","Lidl ! Du pain chaud !"], nl:["Lidl! Een boormachine? Misschien!","Lidl! Eerst warm brood!"] } },
  coop: { name:"Coop", match:/\b(iper|uni|in)?coop\b/i, style:"counter", lang:"it", main:"#d3122a", second:"#ffffff", trim:"#5c1019", cart:["#d3122a","#7d0c1a"], chime:[4,7,11,12],
    shelf:["parmesan","mozza","salami","brie","ham","ricotta","olives"],
    hello:{ it:["Coop! Banco salumi! Numero 1!","Coop! Un etto di tutto, grazie!"], en:["Coop! The ham counter! Me first!"], fr:["Coop ! Le rayon jambon ! À moi !"], nl:["Coop! De hamtoonbank! Ik eerst!"] } },
  conad: { name:"Conad", match:/\bconad\b/i, style:"sunny", lang:"it", main:"#e2571b", second:"#ffd23f", trim:"#6d2c12", cart:["#f0a020","#a3440f"], chime:[0,4,7,9,12],
    shelf:["penne","tomcan","oil","basil","spaghetti","tomato","garlic","nest"],
    hello:{ it:["Conad! Che sole! Che girasoli!","Conad! Stasera pasta, vero?"], en:["Conad! Sunflowers everywhere!"], fr:["Conad ! Des tournesols partout !"], nl:["Conad! Overal zonnebloemen!"] } },
  other: { name:"", match:null, style:"corner", lang:"", main:"#3d7a4c", second:"#f4ead2", trim:"#1d3327", cart:["#e0473a","#a92f28"], chime:[4,9],
    shelf:["bag","bread","greens","egg"],
    hello:{ it:["Si parte!"], en:["Here we go!"], fr:["C'est parti !"], nl:["Daar gaan we!"] } }
};
window.LS_storeKey = function(l){
  if (l.store && window.LS_STORES[l.store]) return l.store;
  const s = [l.subtitle, l.title, l.id].join(" ");
  for (const k in window.LS_STORES){ const m = window.LS_STORES[k].match; if (m && m.test(s)) return k; }
  return "other";
};
/* Label language of a chain: its own, or for one in several countries the one in use (was), else the app's (ui), else its first. "" = the chain has none. */
window.LS_labelLang = (k, was, ui) => { const s = window.LS_STORES[k] || window.LS_STORES.other, L = s.langs; return !L ? s.lang : L.includes(was) ? was : L.includes(ui) ? ui : L[0]; };
/* Painters: g = 2D context, W×H in art pixels, floor = y of the floor, phase = counts up about twice a second (for small movements),
   icon = name → 12×12 canvas. They paint the whole strip; the app adds dog, cart and till. */
window.LS_SCENES = {
  market(g, W, H, floor, s, phase, icon){
    const r = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    r("#fbf1de", 0, 0, W, floor); r("#f3e4c8", 0, floor - 16, W, 16);
    for (let x = 0; x < W; x += 11) r("#eedcbc", x, floor - 16, 1, 16);
    for (let x = -4, n = 0; x < W; x += 52, n++){                      // fruit stands
      r("#8a5a34", x + 3, floor - 13, 44, 13); r("#a97143", x + 3, floor - 13, 44, 2); r("#a97143", x + 3, floor - 7, 44, 2); r("#6b4427", x + 3, floor - 8, 44, 1); r("#6b4427", x + 24, floor - 13, 1, 13);
      const a = icon(s.shelf[n * 2 % s.shelf.length]), b = icon(s.shelf[(n * 2 + 1) % s.shelf.length]);
      for (const [im, o] of [[a, 3], [b, 25]]){ g.drawImage(im, x + o, floor - 23); g.drawImage(im, x + o + 9, floor - 23); g.drawImage(im, x + o + 4, floor - 28); }
      r("#8a5a34", x + 3, floor - 14, 44, 2);
      r(s.trim, x + 9, floor - 12, 9, 5); r("#ffe08a", x + 10, floor - 11, 7, 3); r(s.trim, x + 31, floor - 12, 9, 5); r("#ffe08a", x + 32, floor - 11, 7, 3);
      const sw = [0, 1, 0, -1][(phase + n) % 4];                        // swinging lamp
      r("#6b6259", x + 49, 8, 1, 6); r(s.trim, x + 46 + sw, 14, 7, 2); r("#ffe08a", x + 47 + sw, 16, 5, 2);
    }
    for (let x = 0, n = 0; x < W; x += 8, n++){ const c = n % 2 ? s.second : s.main, d = (phase + n) % 6 === 0 ? 1 : 0; r(c, x, 0, 8, 8 + d); r(c, x + 1, 8 + d, 6, 1); r("rgba(0,0,0,.12)", x, 6 + d, 8, 1); }
    for (let x = 0; x < W; x += 10) for (let y = floor, k = 0; y < H; y += 4, k++) r((x / 10 + k) % 2 ? "#ead9ba" : "#f5e9d2", x, y, 10, 4);
  },
  hall(g, W, H, floor, s, phase, icon){
    const r = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    r("#eef5fc", 0, 0, W, floor); r(s.main, 0, 0, W, 6); r(s.second, 0, 6, W, 1);
    for (let x = 2, n = 0; x < W; x += 14, n++) r((n - phase) % 6 === 0 || (phase - n) % 6 === 0 ? "#ffffff" : "#7fb0e6", x, 2, 8, 2);   // running ceiling lights
    for (let x = -6, n = 0; x < W; x += 46, n++){
      if (n % 3 === 2){                                                 // fridge with glowing doors
        r("#c3d3e2", x + 2, 11, 40, floor - 11);
        for (const o of [4, 24]){ r(phase % 8 === n % 8 ? "#e9fbff" : "#cdeefb", x + o, 13, 16, floor - 17); r("#9fc4d8", x + o, 22, 16, 1); r("#9fc4d8", x + o, 32, 16, 1); g.drawImage(icon("milk"), x + o + 2, 20); g.drawImage(icon("yogurt"), x + o + 3, 30); r("rgba(255,255,255,.7)", x + o + 2, 14, 2, floor - 20); }
        continue;
      }
      r("#dbe4ee", x + 2, 11, 40, floor - 11); r(s.trim, x + 2, 9, 40, 3); r("#ffffff", x + 6, 10, 12, 1);
      for (let row = 0; row < 2; row++){
        const y = 12 + row * 15;
        for (let k = 0; k < 3; k++) g.drawImage(icon(s.shelf[(n * 3 + k + row * 4) % s.shelf.length]), x + 3 + k * 13, y);
        r("#aebccc", x + 2, y + 12, 40, 2); r(s.second, x + 5, y + 12, 6, 2); r("#ffe08a", x + 20, y + 12, 6, 2); r(s.main, x + 33, y + 12, 6, 2);
      }
      r("#aebccc", x + 1, 9, 1, floor - 9); r("#aebccc", x + 42, 9, 1, floor - 9);
    }
    r("#d3dfea", 0, floor, W, H - floor); for (let x = 0; x < W; x += 16) r("#e6eef6", x, floor, 15, 4); for (let x = -8; x < W; x += 16) r("#e6eef6", x, floor + 5, 15, 4);
  },
  /* warm bakery shelves, cheese wheels, buckets of tulips and a blue awning rail */
  bakery(g, W, H, floor, s, phase, icon){
    const r = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, TU = ["#e0473a","#f2b632","#c96a7c","#7b4b94"];
    r("#eaf6fb", 0, 0, W, floor); for (let x = 0; x < W; x += 9) r("#dceef6", x, 8, 1, floor - 8);
    for (let x = -10, n = 0; x < W; x += 58, n++){
      if (n % 2 === 0){                                                 // wooden bread and cheese wall
        r("#8a5a34", x + 2, 11, 40, floor - 11); r("#a97143", x + 4, 13, 36, floor - 15); for (const y of [23, 35]){ r("#6b4427", x + 4, y, 36, 2); r("#ffffff", x + 8, y, 7, 2); r(s.main, x + 24, y, 7, 2); }
        for (let k = 0; k < 3; k++){ g.drawImage(icon(k === 1 ? "bread" : s.shelf[(n + k) % s.shelf.length]), x + 4 + k * 12, 12); g.drawImage(icon(["cheese","brie","waffle"][(k + n) % 3]), x + 4 + k * 12, 24); }
        for (let k = 0; k < 4; k++){ r("#c4621a", x + 5 + k * 9, floor - 7, 8, 6); r("#f2b632", x + 6 + k * 9, floor - 6, 6, 4); r("#ffe08a", x + 7 + k * 9, floor - 6, 2, 1); }
        for (let i = 0; i < 3; i++){ const v = (phase + i * 2) % 6; r("rgba(255,255,255," + (.7 - v * .11) + ")", x + 18 + i * 4 + v % 2, 13 - v, 2, 2); }   // steam from the fresh bread
      } else {                                                          // flower cart with nodding tulips
        for (let b = 0; b < 3; b++){ const bx = x + 1 + b * 12; for (let k = 0; k < 4; k++){ const sw = (phase + k + b) % 4 === 0 ? 1 : 0, tx = bx + k * 3 + sw, ty = floor - 25 + (k * 5 + b * 3) % 6; r("#5da35f", bx + 1 + k * 3, ty + 4, 1, floor - 12 - ty); r(TU[(b + k + n) % 4], tx, ty, 3, 4); r("#ffffff", tx, ty, 1, 1); } r("#8d9a94", bx, floor - 13, 11, 12); r("#d5dcd8", bx + 1, floor - 12, 3, 10); }
        r(s.trim, x + 4, 15, 28, 8); r("#ffffff", x + 6, 17, 16, 1); r("#ffffff", x + 6, 19, 11, 1); r("#f2b632", x + 25, 17, 4, 4);
      }
    }
    r(s.main, 0, 0, W, 6); r(s.trim, 0, 6, W, 1); for (let x = 3, n = 0; x < W; x += 29, n++){ r("#ffffff", x, 2, 12, 2); r("#6b6259", x + 21, 7, 1, 3); r("#ffe08a", x + 19, 10, 5, 2); }
    for (let x = 0; x < W; x += 14) for (let y = floor, k = 0; y < H; y += 3, k++) r((x / 14 + k) % 3 === 0 ? "#cfa67a" : (x / 14 + k) % 3 === 1 ? "#d9b48b" : "#c89c6e", x, y, 14, 3);
  },
  /* everything is big and yellow: giant price boards, towers of crates, a balloon */
  giant(g, W, H, floor, s, phase, icon){
    const r = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    r("#fff3c4", 0, 0, W, floor); for (let x = 0; x < W; x += 24) r("#ffeaa0", x, 0, 12, floor); r(s.main, 0, 0, W, 7); for (let x = 0; x < W; x += 8) r(s.trim, x + (phase % 4) * 2 % 8, 7, 4, 2);
    for (let x = -6, n = 0; x < W; x += 60, n++){
      const im = k => icon(s.shelf[(n * 2 + k) % s.shelf.length]);
      for (let k = 0; k < 3; k++) for (let j = 0; j < (k === 1 ? 3 : 2); j++){ const X = x + 2 + k * 11, Y = floor - 9 - j * 9; r(s.trim, X, Y, 11, 9); r(j % 2 ? "#e0473a" : s.main, X + 1, Y + 1, 9, 7); r("rgba(0,0,0,.22)", X + 1, Y + 4, 9, 1); r("#fff3c4", X + 4, Y + 2, 3, 1); }
      g.drawImage(im(0), x + 2, floor - 30); g.drawImage(im(1), x + 24, floor - 30); g.drawImage(im(0), x + 13, floor - 39);
      const by = 11 + ((phase + n) % 4 === 0 ? 1 : 0); r("#6b6259", x + 41, 9, 1, by - 9); r("#6b6259", x + 54, 9, 1, by - 9); r(s.trim, x + 37, by, 22, 19); r("#ffffff", x + 38, by + 1, 20, 17); g.drawImage(im(1), x + 42, by + 1); r("#e0473a", x + 40, by + 13, 9, 4); r("#ffe08a", x + 41, by + 14, 2, 2); r("#ffe08a", x + 44, by + 14, 4, 2);
      if (n % 2){ const u = [0, 1, 2, 1][(phase + n) % 4]; r("#8d9a94", x + 48, 36 + u, 1, floor - 36 - u); r("#e0473a", x + 44, 31 + u, 9, 7); r("#e0473a", x + 45, 30 + u, 7, 9); r("#f3b3bd", x + 46, 32 + u, 2, 2); }
    }
    for (let x = 0; x < W; x += 12) for (let y = floor, k = 0; y < H; y += 4, k++) r((x / 12 + k) % 2 ? "#f3ead0" : "#e2d5b0", x, y, 12, 4);
  },
  /* a bakery corner with a glowing oven, cut boxes on pallets, and the bin in the middle aisle where you find a guitar */
  discount(g, W, H, floor, s, phase, icon){
    const r = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, RED = "#e0202c";
    r("#eef2f7", 0, 0, W, floor); r("#dfe6ef", 0, floor - 9, W, 9); r(s.main, 0, 0, W, 7); r(s.second, 0, 7, W, 2); for (let x = 4; x < W; x += 26) r("#ffffff", x, 3, 14, 2);
    for (let x = -4, n = 0; x < W; x += 50, n++){
      const im = k => icon(s.shelf[(n * 2 + k) % s.shelf.length]);
      if (n % 3 === 0){                                                 // bakery: oven light goes up and down, steam
        r("#8a5a34", x + 1, 12, 42, floor - 12); r("#c08a55", x + 3, 14, 38, floor - 16); r("#3a2a20", x + 4, 15, 36, 13); r(phase % 4 < 2 ? "#ffb347" : "#ffa02e", x + 5, 16, 34, 11);
        for (let k = 0; k < 3; k++) g.drawImage(icon(["bread", "brioche", "painchoc"][k]), x + 5 + k * 12, 16);
        r("#6b4427", x + 3, 28, 38, 2); for (let k = 0; k < 6; k++){ r("#c4621a", x + 5 + k * 6, floor - 11, 5, 5); r("#f0b96a", x + 5 + k * 6, floor - 11, 4, 2); } r("#6b4427", x + 3, floor - 5, 38, 2);
        r(s.second, x + 8, 30, 9, 3); r(s.second, x + 27, 30, 9, 3); for (let i = 0; i < 3; i++){ const v = (phase + i * 2) % 5; r("rgba(255,255,255," + (.8 - v * .15) + ")", x + 12 + i * 9 + v % 2, 15 - v, 2, 2); }
      } else if (n % 3 === 1){                                          // pallets with cut boxes
        r("#a97143", x + 1, floor - 3, 42, 1); for (const o of [1, 20, 39]) r("#8a5a34", x + o, floor - 2, 4, 2);
        for (let k = 0; k < 3; k++) for (let j = 0; j < 2; j++){ const X = x + 1 + k * 14, Y = floor - 10 - j * 13; g.drawImage(im(k + j), X + 1, Y - 6); r("#c99a62", X, Y, 14, 7); r("#a97b47", X, Y + 6, 14, 1); r("#a97b47", X + 13, Y, 1, 7); r("#e0b982", X, Y, 13, 1); r(j ? RED : s.main, X + 4, Y + 2, 6, 3); }
        r(s.main, x + 7, 11, 28, 2); r(s.second, x + 9, 12, 24, 3);
      } else {                                                          // the middle aisle: a guitar, an umbrella and a drill in a wire bin
        const u = [0, 1, 2, 1][(phase + n) % 4], f = floor;
        r("#6b4427", x + 9, f - 31 + u, 2, 14); r("#33302e", x + 8, f - 33 + u, 4, 3); r("#c4621a", x + 6, f - 19 + u, 8, 9); r("#33302e", x + 9, f - 16 + u, 2, 2);
        r("#8d9a94", x + 21, f - 25, 1, 13); r("#7b4b94", x + 16, f - 24, 11, 3); r("#7b4b94", x + 18, f - 26, 7, 2); r("#c96a7c", x + 20, f - 24, 3, 3);
        r("#3d7a4c", x + 30, f - 21 - u, 9, 5); r("#3d7a4c", x + 31, f - 16 - u, 3, 5); r("#8d9a94", x + 39, f - 19 - u, 4, 1); r("#1d3327", x + 31, f - 20 - u, 3, 1);
        r("#d3dae2", x + 2, f - 13, 40, 11); for (let k = 0; k < 41; k += 4) r("#8495a8", x + 2 + k, f - 13, 1, 13); for (const y of [13, 8, 3]) r("#8495a8", x + 2, f - y, 41, 1); r(RED, x + 13, f - 11, 18, 7); r("#ffffff", x + 15, f - 9, 8, 1); r(s.second, x + 25, f - 10, 4, 5); r("#ffffff", x + 15, f - 7, 6, 1);
      }
    }
    r("#cdd5de", 0, floor, W, H - floor); for (let x = 0; x < W; x += 20) for (let y = floor, k = 0; y < H; y += 5, k++) r((x / 20 + k) % 2 ? "#dde3ea" : "#d4dbe3", x, y, 19, 4);
  },
  /* the fresh counter of an Italian supermarket: hams on hooks, cheese wheels, a scale, and a green corner with crates */
  counter(g, W, H, floor, s, phase, icon){
    const r = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    r("#ffffff", 0, 0, W, floor); for (let y = 8, k = 0; y < floor; y += 5, k++) for (let x = k % 2 * 5 - 5; x < W; x += 10) r("#f3ece8", x, y, 9, 4);
    r(s.main, 0, 0, W, 7); r("#ffffff", 0, 2, W, 1); r(s.trim, 0, 7, W, 1);
    for (let x = -8, n = 0; x < W; x += 66, n++){
      const im = k => icon(s.shelf[(n * 3 + k) % s.shelf.length]);
      r("#8d9a94", x + 2, 10, 42, 1);                                   // rail with hams, a mortadella and a salami that sway
      for (let k = 0; k < 4; k++){
        const X = x + 4 + k * 11 + [0, 1, 0, -1][(phase + k) % 4]; r("#6b6259", x + 7 + k * 11, 11, 1, 2);
        if (k % 2 === 0){ r("#f4ead2", X + 2, 13, 3, 2); r("#a8402f", X + 1, 15, 5, 3); r("#a8402f", X, 17, 7, 5); r("#c9624c", X + 1, 17, 2, 4); r("#f3d9c4", X + 5, 18, 2, 3); }
        else if (k === 1){ r("#f3b3a6", X, 13, 7, 8); r("#ffe3da", X + 1, 14, 2, 6); r("#ffffff", X + 4, 15, 1, 1); r("#ffffff", X + 5, 18, 1, 1); r("#c98376", X, 20, 7, 1); }
        else { r("#8c2f2a", X + 2, 13, 3, 9); r("#b9564c", X + 3, 14, 1, 6); }
      }
      r("#dff1f6", x + 1, floor - 19, 44, 9); for (let k = 0; k < 3; k++) g.drawImage(im(k), x + 2 + k * 14, floor - 21); r("rgba(255,255,255,.55)", x + 1, floor - 20, 44, 2); r("#9fc4d8", x, floor - 21, 46, 1);   // glass counter
      r(s.main, x, floor - 10, 46, 10); r("#ffffff", x, floor - 8, 46, 1); r(s.trim, x, floor - 2, 46, 2); for (let k = 0; k < 3; k++){ r("#ffffff", x + 5 + k * 14, floor - 12, 7, 4); r("#33302e", x + 6 + k * 14, floor - 11, 4, 1); }
      const c = (phase + n) % 6 < 3; r("#3f4a45", x + 38, floor - 27, 7, 5); r(c ? "#8ff0a8" : "#ffe08a", x + 39, floor - 26, 5, 3); r("#8d9a94", x + 36, floor - 22, 11, 1);
      r("#3d7a4c", x + 49, 11, 14, 5); r("#ffffff", x + 52, 13, 8, 1);     // green corner
      for (let j = 0; j < 2; j++){ const y = floor - 7 - j * 12; g.drawImage(icon(["apple", "carrot", "orange", "tomato"][(n + j) % 4]), x + 50, y - 8); r("#5da35f", x + 49, y, 14, 7); r("#3d7a4c", x + 49, y + 3, 14, 1); r("#3d7a4c", x + 49, y + 6, 14, 1); }
    }
    for (let x = 0; x < W; x += 9) for (let y = floor, k = 0; y < H; y += 3, k++) r((x / 9 + k) % 2 ? "#e9dfd8" : "#d9c9c0", x, y, 9, 3);
  },
  /* windows on hills with cypresses, sunflowers that nod, shelves for a pasta evening */
  sunny(g, W, H, floor, s, phase, icon){
    const r = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    r("#ffe9b0", 0, 0, W, floor); r("#f6d68a", 0, floor - 8, W, 8); r(s.main, 0, 0, W, 5); r(s.trim, 0, 5, W, 1);
    for (let x = 1, n = 0; x < W; x += 9, n++){ const c = [s.second, "#ffffff", "#5da35f"][n % 3], d = (phase + n) % 5 === 0 ? 1 : 0; r(c, x, 6, 7, 2); r(c, x + 1, 8, 5, 1 + d); r(c, x + 2, 9 + d, 3, 1); }   // little flags
    for (let x = -12, n = 0; x < W; x += 72, n++){
      r("#b9775b", x + 2, 13, 32, 21); r("#b9775b", x + 5, 11, 26, 2); r("#bfe4f5", x + 4, 15, 28, 17); r("#bfe4f5", x + 7, 13, 22, 2);      // window
      r("#ffe08a", x + 23, 15, 5, 5); const o = (phase + n * 3) % 24; r("#ffffff", x + 5 + o * .8 | 0, 17, 6, 2);
      r("#a9c965", x + 4, 26, 28, 6); r("#a9c965", x + 8, 24, 11, 2); r("#7fae55", x + 4, 29, 28, 3); r("#7fae55", x + 20, 27, 12, 2); for (const [cx, h] of [[10, 8], [14, 6], [26, 7]]){ r("#2f6b45", x + cx, 29 - h, 2, h); r("#2f6b45", x + cx - (cx === 10 ? 1 : 0), 31 - h, 3, h - 3); }
      r("#8a4f38", x + 17, 13, 1, 19); r("#8a4f38", x + 1, 32, 34, 2);
      for (let k = 0; k < 4; k++){                                      // sunflowers
        const X = x + 2 + k * 9 + ((phase + k + n) % 4 === 0 ? 1 : 0), Y = floor - 19 + k % 2 * 3; r("#5da35f", x + 5 + k * 9, Y + 5, 1, floor - 9 - Y); r("#5da35f", x + 6 + k * 9, Y + 8, 2, 1); r("#f5b800", X + 1, Y, 5, 7); r("#f5b800", X, Y + 1, 7, 5); r("#ffd95a", X + 1, Y + 1, 5, 1); r("#6b3f1d", X + 2, Y + 2, 3, 3);
      }
      r("#c4622d", x + 1, floor - 6, 36, 6); r("#dd7d45", x + 1, floor - 6, 36, 2);
      r("#8a5a34", x + 40, 13, 29, floor - 13); r("#b27a48", x + 42, 15, 25, floor - 17);      // shelf
      for (let j = 0; j < 2; j++){ for (let k = 0; k < 2; k++) g.drawImage(icon(s.shelf[(n * 4 + j * 2 + k) % s.shelf.length]), x + 42 + k * 12, 15 + j * 14); r("#6b4427", x + 42, 27 + j * 14, 25, 2); r(s.second, x + 45, 27 + j * 14, 6, 2); r("#ffffff", x + 57, 27 + j * 14, 6, 2); }
    }
    r("#c9744a", 0, floor, W, H - floor); for (let y = floor, k = 0; y < H; y += 4, k++) for (let x = k % 2 * 7 - 7; x < W; x += 14) r((x + k) % 3 ? "#d98a5e" : "#d27e51", x, y, 13, 3);
  },
  corner(g, W, H, floor, s, phase){
    const r = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    r("#dcebf0", 0, 0, W, floor);
    for (let x = 12, n = 0; x < W + 40; x += 74, n++){ const o = (x + phase * 2) % (W + 40) - 24; r("#ffffff", o, 5 + n % 2 * 5, 16, 3); r("#ffffff", o + 4, 3 + n % 2 * 5, 8, 2); }
    for (let x = -8, n = 0; x < W; x += 58, n++){
      const c = ["#f0d3b8","#e9c7c4","#d9d6b4"][n % 3]; r(c, x + 2, 16, 34, floor - 16); r("#a3634a", x, 13, 38, 3); r("#b9775b", x + 3, 10, 32, 3);
      r("#7fa6b5", x + 7, 21, 7, 7); r("#7fa6b5", x + 24, 21, 7, 7); r("#7d4a2c", x + 15, 31, 8, floor - 31);
      r("#7d4a2c", x + 46, floor - 9, 3, 9); r("#5da35f", x + 41, floor - 23, 13, 12); r("#8cc63f", x + 43, floor - 25, 8, 5); r("#5da35f", x + 39, floor - 19, 17, 6);
    }
    r("#cfd8c8", 0, floor, W, H - floor); for (let x = 0; x < W; x += 18) r("#bfcab7", x, floor + 4, 10, 1);
  }
};
