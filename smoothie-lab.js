window.LS_SMOO_TYPES = {
  cake:     { air:"dust",    orbit:["carrot","nuts","cinnamon"], top:"carrot",  tint:"#f7d9b8", bits:["#b5652b","#e8b877","#c4621a"], swirl:1, sound:"shake" },
  berry:    { air:"splash",  orbit:["berries","berries"],        top:"berries", tint:"#dccdee", bits:["#7b4b94","#c96a7c","#e0473a"], swirl:2, sound:"splat" },
  green:    { air:"tornado", orbit:["apple","leafy"],            top:"apple",   tint:"#d3ecc0", bits:["#5da35f","#8cc63f","#2f6b3f"], swirl:3, sound:"rustle" },
  fresh:    { air:"snow",    orbit:["celery","frozen"],          top:"celery",  tint:"#d5eef7", bits:["#ffffff","#bfe4f5","#8cc7e0"], swirl:4, sound:"zing" },
  fizz:     { air:"bubbles", orbit:["orange","mint"],            top:"orange",  tint:"#fbd3cb", bits:["#ffffff","#ffc2b0","#f8a63c"], swirl:5, sound:"pops" },
  crunch:   { air:"pop",     orbit:["granola","banana","whey"],  top:"granola", tint:"#f3dfb6", bits:["#e8b877","#b57a4a","#f2b632"], swirl:1, sound:"crunch" },
  mocha:    { air:"melt",    orbit:["cocoa","coffee","whey"],    top:"cereal",  tint:"#e9d6c4", bits:["#5b3a29","#7d4a2c","#33201c"], swirl:2, sound:"sticky" },
  coffee:   { air:"sun",     orbit:["beans","cup"],              top:"beans",   tint:"#f9d3b4", bits:["#3f2418","#7d4a2c","#ffe08a"], swirl:2, sound:"wake" },
  vanilla:  { air:"petals",  orbit:["vanilla","wheyv"],          top:"vanilla", tint:"#f6e3b0", bits:["#ffffff","#ffe08a","#f8ecd0"], swirl:1, sound:"chime" },
  pie:      { air:"dust",    orbit:["apple","cinnamon"],         top:"apple",   tint:"#f0cf9f", bits:["#b5652b","#e8b877","#f8ecd0"], swirl:3, sound:"shake" },
  tropical: { air:"rays",    orbit:["pineapple","mango"],        top:"pineapple", tint:"#ffeab3", bits:["#ffe08a","#f2b632","#f08a2c"], swirl:1, sound:"boing" },
  mojito:   { air:"waves",   orbit:["melon","mint","cucumber"],  top:"melon",   tint:"#cfeee6", bits:["#7fd1a3","#c6e88a","#ffffff"], swirl:4, sound:"rustle" },
  beat:     { air:"beat",    orbit:["beet","berries","pear"],    top:"beet",    tint:"#f4c9d6", bits:["#b0305c","#e0473a","#7b1e44"], swirl:5, sound:"beat" },
  spark:    { air:"bolts",   orbit:["pear","ginger"],            top:"pear",    tint:"#e6ebb4", bits:["#ffe08a","#f2b632","#ffffff"], swirl:3, sound:"zing" },
  gym:      { air:"lift",    orbit:["creatine","vitamins","orange"], top:"orange", tint:"#cfe0f2", bits:["#4f9fd0","#ffffff","#f2b632"], swirl:1, sound:"power" },
  /* juices: what the recipe has as `strain` runs through a sieve before it is poured */
  orchard:  { air:"orchard", orbit:["apple","lemon"],            top:"apple",   tint:"#dcecc4", bits:["#5da35f","#8cc63f","#e0473a"], swirl:3, sound:"pops" },
  wheels:   { air:"wheels",  orbit:["orange"],                   top:"orange",  tint:"#ffe3bd", bits:["#f8a63c","#ffe0a0","#f08a2c"], swirl:1, sound:"boing" },
  dew:      { air:"dew",     orbit:["pear","lemon"],             top:"pear",    tint:"#eef0c8", bits:["#d9c667","#fff6c8","#a8b84a"], swirl:4, sound:"drip" },
  classic:  { air:"stars",   orbit:["star"],                     top:"star",    tint:"#f0ecd6", bits:["#f2b632","#ffe08a","#ffffff"], swirl:2, sound:"chime" }
};
window.SmooArt = (() => {
  const TY = window.LS_SMOO_TYPES, rnd = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5; return x - Math.floor(x); }, clamp = v => Math.max(0, Math.min(1, v)), ease = k => k * k * (3 - 2 * k);
  const BACK = T => T.air === "rays" || T.air === "sun";   // drawn behind the blender
  const W = 160, H = 104, FLOOR = 92;
  const px = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const VOL = { liquid:3, creamy:3, chunk:3, frozen:3, leaf:2.5, ice:2, paste:1.2, powder:.8 };
  /* Fills a vessel from the bottom up. rows(y) gives [left, width] for row y counted from the bottom. */
  function fill(g, bottom, high, rows, layers, total, mix, color, spin, swirl){
    const sum = layers.reduce((a, l) => a + l.v, 0), h = Math.round(high * sum / total);
    for (let y = 0; y < h; y++){
      const [l, w] = rows(y);
      for (let i = 0; i < w; i++){
        const x = l + i, n = rnd(x * 3.7 + y * 9.1); let at = (y + .5 + Math.sin(x * .9) * .8) / h * sum, k = 0; while (k < layers.length - 1 && at > layers[k].v){ at -= layers[k].v; k++; }
        const L = layers[k], f = L.form; g.fillStyle = mix > n ? color : L.color; g.fillRect(x, bottom - 1 - y, 1, 1);
        if (mix < .35){
          const dark = f === "chunk" ? x % 5 === (y >> 2) % 5 || y % 4 === 0 : f === "leaf" ? (x + y * 2) % 5 === 0 : f === "powder" ? n > .6 : f === "paste" ? (y + Math.floor(Math.sin(x * .7) * 2)) % 4 === 0 : f === "frozen" ? x % 5 === (y >> 2) % 5 || y % 4 === 0 : false;
          const light = f === "creamy" ? n > .86 : f === "frozen" ? n > .8 : f === "ice" ? (x + (y >> 1)) % 6 === 0 || y % 5 === 0 : f === "liquid" ? n > .95 : f === "chunk" ? n > .93 : false;
          if (dark || light){ g.fillStyle = light ? "rgba(255,255,255,.75)" : "rgba(40,20,10,.2)"; g.fillRect(x, bottom - 1 - y, 1, 1); }
        } else {
          const s = swirl === 1 ? (x + Math.floor(Math.sin((y + spin) * .5) * 5) + spin) % 9 === 0 : swirl === 2 ? (Math.floor(Math.sin(x * .5 + spin * .4) * 3) + y + spin) % 8 === 0 : swirl === 3 ? (x + y + spin * 2) % 9 === 0 : swirl === 4 ? (x * 3 + y * 5 + spin * 3) % 23 < 2 : (x * 7 + (y - spin) * 3 + 400) % 19 === 0;
          if (s){ g.fillStyle = "rgba(255,255,255,.45)"; g.fillRect(x, bottom - 1 - y, 1, 1); }
        }
      }
    }
    if (mix > .35 && h) for (let i = 0, [l, w] = rows(h); i < w; i++) px(g, color, l + i, bottom - h - 1 + Math.round(Math.sin(i * .6 + spin) * 1.6), 1, 3);
    return h;
  }
  /* The 700 ml cup, 34×48, opening on top. */
  const cup = document.createElement("canvas"); cup.width = 34; cup.height = 48;
  const cupRow = y => { const e = Math.round((36 - y) / 14); return [5 + e, 24 - 2 * e]; };
  function drawCup(s){
    const g = cup.getContext("2d"); g.clearRect(0, 0, 34, 48);
    for (let y = 0; y < 37; y++){ const [l, w] = cupRow(y); px(g, "rgba(191,228,245,.4)", l, 44 - y, w, 1); }
    fill(g, 45 - (s.lift || 0), 33, y => cupRow(Math.min(36, y + (s.lift || 0))), s.layers, s.total, s.mix, s.color, s.spin, s.swirl);
    for (let y = 0; y < 38; y++){ const [l, w] = cupRow(y); px(g, "#8d9a94", l - 1, 44 - y, 1, 1); px(g, "#8d9a94", l + w, 44 - y, 1, 1); if (y > 5 && y < 32) px(g, "rgba(255,255,255,.7)", l + 2, 44 - y, 1, 1); }
    px(g, "#8d9a94", 7, 45, 20, 2); px(g, "#d5dcd8", 3, 6, 28, 2);
    if (s.blades > 0){ const y = Math.round(-14 * (1 - s.blades)); px(g, "#33201c", 3, y, 28, 7); px(g, "#4a5a51", 4, y + 1, 26, 1); px(g, "#d5dcd8", 16, y + 7, 2, 5); px(g, "#d5dcd8", 11, y + 9, 12, 1); px(g, "#ffffff", 9, y + 8, 3, 1); px(g, "#ffffff", 22, y + 10, 3, 1); }
  }
  function pitcher(g, cx, s){
    const top = 32, bot = 76, row = y => { const e = Math.round((42 - y) / 11); return [cx - 18 + e, 36 - 2 * e]; };
    for (let y = 0; y < 43; y++){ const [l, w] = row(y); px(g, "rgba(191,228,245,.4)", l, bot - 1 - y, w, 1); }
    px(g, "#b9c4bf", cx - 1, top + 4, 2, bot - top - 4); [8, 19, 30].forEach((d, i) => { const o = s.mix > 0 ? s.spin % 2 * 3 : i % 2 * 2; px(g, "#d5dcd8", cx - 9 + o, bot - d, 18 - o * 2, 1); px(g, "#ffffff", cx - 10 + o, bot - d - 1, 3, 1); });
    fill(g, bot, 37, row, s.layers, s.total, s.mix, s.color, s.spin, s.swirl);
    for (let y = 0; y < 44; y++){ const [l, w] = row(y); px(g, "#8d9a94", l - 1, bot - 1 - y, 1, 1); px(g, "#8d9a94", l + w, bot - 1 - y, 1, 1); if (y > 6 && y < 37) px(g, "rgba(255,255,255,.7)", l + 2, bot - 1 - y, 1, 1); }
    px(g, "#33201c", cx + 19, top + 4, 7, 3); px(g, "#33201c", cx + 24, top + 5, 3, 24); px(g, "#33201c", cx + 17, top + 27, 9, 3);
    if (s.lid > 0){ const y = top - 5 - Math.round(24 * (1 - s.lid)); px(g, "#33201c", cx - 20, y, 40, 5); px(g, "#4a5a51", cx - 19, y + 1, 38, 1); px(g, "#33201c", cx - 6, y - 3, 12, 3); }
  }
  function base(g, cx, on, spin){
    for (let y = 0; y < 16; y++) px(g, y < 2 ? "#33201c" : "#4a5a51", cx - 15 - y / 3, 76 + y, 30 + y / 1.5, 1);
    px(g, "#33201c", cx - 20, FLOOR - 1, 40, 2); px(g, "#263029", cx - 11, 81, 22, 7);
    for (let i = 0; i < 5; i++) px(g, on ? ["#f2b632","#e0473a","#5da35f"][(i + (spin >> 2)) % 3] : i === 0 ? "#e0473a" : "#5b6a62", cx - 9 + i * 4, 83, 2, 3);
  }
  const ic = (g, n, x, y, s) => { const im = icon(n), k = s || 1; g.drawImage(im, Math.round(x + (12 - im.width) * k / 2), Math.round(y + (12 - im.height) * k / 2), im.width * k, im.height * k); };
  /* What circles the blender; called twice, once for the things behind it and once for those in front */
  function orbit(g, T, cx, cy, t, power, front, rx){
    const n = T.air === "tornado" ? 14 : 6;
    for (let i = 0; i < n; i++){
      const a = t / (T.air === "tornado" ? 260 : 420) + i / n * Math.PI * 2; if (Math.sin(a) > 0 !== front) continue; const R = rx * (T.air === "tornado" ? .55 + (i % 7) / 9 : 1) * power;
      const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * 9 + (T.air === "tornado" ? 24 - (i % 7) * 9 : Math.sin(t / 300 + i * 2) * 14);
      if (T.air === "tornado" && i % 7 > 1){ px(g, T.bits[i % 3], x, y, 5, 2); px(g, T.bits[(i + 1) % 3], x + 1, y - 1, 3, 1); } else ic(g, T.orbit[i % T.orbit.length], x - 6, y - 6);
    }
  }
  function air(g, T, w, h, cx, cy, t, power){
    const N = Math.round(26 * power), c = i => T.bits[i % 3];
    if (T.air === "dust") for (let i = 0; i < N; i++) px(g, c(i), (rnd(i) * w + Math.sin(t / 500 + i) * 6 + w) % w, (rnd(i + 50) * h + t * .018 * (1 + rnd(i + 9))) % h, 1 + i % 2, 1 + i % 2);
    else if (T.air === "snow"){ for (let i = 0; i < N; i++){ const x = (rnd(i) * w + Math.sin(t / 700 + i) * 8 + w) % w, y = (rnd(i + 50) * h + t * .014 * (1 + rnd(i + 9))) % h; px(g, "#ffffff", x - 1, y, 3, 1); px(g, "#ffffff", x, y - 1, 1, 3); }
      const e = Math.round(14 * power); for (let i = 0; i < w; i += 3){ const d = Math.round(rnd(i) * e * .7); px(g, "rgba(255,255,255,.75)", i, 0, 2, d); } for (let y = 0; y < h; y += 3){ px(g, "rgba(255,255,255,.6)", 0, y, Math.round(rnd(y + 7) * e * .6), 2); px(g, "rgba(255,255,255,.6)", w - Math.round(rnd(y + 3) * e * .6), y, e, 2); } }
    else if (T.air === "splash") for (let i = 0; i < N / 3; i++){ const k = (t / 900 + rnd(i)) % 1, turn = Math.floor(t / 900 + rnd(i)), a = rnd(i * 7 + turn) * 6.28, d = (.6 + rnd(i + turn) * .5) * w * .4, x = cx + Math.cos(a) * d * Math.min(1, k * 3), y = cy + Math.sin(a) * d * .6 * Math.min(1, k * 3), s = k < .33 ? 3 : Math.round(7 * (1 - k)); px(g, c(i), x - s / 2, y - s / 2, s, s); if (k > .33){ px(g, c(i), x - s, y, 2, 2); px(g, c(i), x + s, y - 2, 2, 2); px(g, c(i), x, y + s, 1, 3); } }
    else if (T.air === "bubbles") for (let i = 0; i < N; i++){ const k = (t / (1500 + rnd(i) * 1200) + rnd(i + 5)) % 1, s = 2 + i % 4, x = cx + (rnd(i + 20) - .5) * w * .8 * (.4 + k) + Math.sin(k * 9 + i) * 3, y = h - k * h * 1.1; if (k > .93){ px(g, "#ffffff", x - 3, y, 2, 1); px(g, "#ffffff", x + s + 1, y, 2, 1); px(g, "#ffffff", x, y - 3, 1, 2); continue; } px(g, c(i), x + 1, y, s - 1, 1); px(g, c(i), x + 1, y + s, s - 1, 1); px(g, c(i), x, y + 1, 1, s - 1); px(g, c(i), x + s, y + 1, 1, s - 1); }
    else if (T.air === "rays"){ for (let i = 0; i < 12; i++){ const a = i / 12 * 6.28 + t / 2600; g.fillStyle = i % 2 ? "rgba(255,224,138,.8)" : "rgba(242,182,50,.45)"; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * w, cy + Math.sin(a) * w); g.lineTo(cx + Math.cos(a + .26) * w, cy + Math.sin(a + .26) * w); g.fill(); } }
    else if (T.air === "sun"){ const up = Math.min(1, power + .35), R = Math.round(30 * up), sy = h - 14; for (let i = 0; i < 9; i++){ const a = Math.PI + (i + .5) / 9 * Math.PI + Math.sin(t / 1500) * .08; g.fillStyle = i % 2 ? "rgba(255,224,138,.75)" : "rgba(240,138,44,.35)"; g.beginPath(); g.moveTo(cx, sy); g.lineTo(cx + Math.cos(a - .11) * w, sy + Math.sin(a - .11) * w); g.lineTo(cx + Math.cos(a + .11) * w, sy + Math.sin(a + .11) * w); g.fill(); }
      for (let y = 0; y < R; y++){ const q = Math.round(Math.sqrt(R * R - y * y)); px(g, y > R * .6 ? "#ffe08a" : "#f2b632", cx - q, sy - y, q * 2, 1); } px(g, "#f2b632", cx - R, sy, R * 2, h - sy);
      for (let i = 0; i < N * .6; i++){ const p = t / (800 + rnd(i) * 500) + rnd(i + 5), q = p % 1, turn = Math.floor(p), x = rnd(i * 3 + turn) * w, y = h - Math.sin(q * Math.PI) * h * (.3 + rnd(i + turn) * .55); px(g, "#3f2418", x, y, 4, 3); px(g, "#b57a4a", x + 1, y + 1, 2, 1); } }
    else if (T.air === "petals") for (let i = 0; i < N; i++){ const q = (t / (3600 + rnd(i) * 2600) + rnd(i + 5)) % 1, x = (rnd(i) * w + Math.sin(q * 9 + i) * 12 + w) % w, y = q * (h + 8) - 4, f = Math.floor(t / 240 + i) % 3; if (i % 4 === 3){ if (f) { px(g, "#f2b632", x - 1, y, 3, 1); px(g, "#f2b632", x, y - 1, 1, 3); } continue; } px(g, "#ffffff", x, y, f ? 5 : 3, f === 2 ? 2 : 3); px(g, "#ffe08a", x + 1, y + 1, 2, 1); }
    else if (T.air === "pop"){ for (let x = 0; x < w; x += 4){ const j = x / 4, d = (2 + rnd(j) * 3 + (rnd(j + 9) > .7 ? Math.abs(Math.sin(t / 1400 + j)) * 9 : 0)) * Math.min(1, power + .4); px(g, "#5b3a29", x, 0, 4, d); } for (let i = 0; i < N; i++){ const p = t / (900 + rnd(i) * 500) + rnd(i + 5), k = p % 1, turn = Math.floor(p), x = cx + (rnd(i * 3 + turn) - .5) * w * .95 * k + (rnd(i) - .5) * 16, y = h - 2 - Math.sin(k * Math.PI) * h * (.35 + rnd(i + turn) * .6); px(g, c(i), x, y, 4, 3); px(g, c(i + 1), x + 1, y - 1, 2, 1); if (k > .94) px(g, "#ffffff", x - 2, h - 2, 8, 1); } }
    else if (T.air === "melt"){ for (let x = 0; x < w; x += 4){ const j = x / 4, d = (3 + rnd(j) * 5 + (rnd(j + 9) > .72 ? Math.abs(Math.sin(t / 1400 + j)) * 22 : 0)) * Math.min(1, power + .3); px(g, "#5b3a29", x, 0, 4, d); px(g, "#7d4a2c", x + 1, 0, 1, d - 2); if (d > 12) px(g, "#5b3a29", x - 1, d - 3, 6, 4); }
      for (let i = 0; i < 4; i++) for (let y = 0; y < 14; y++){ const k = (t / 60 + y + i * 9) % 40; g.fillStyle = `rgba(255,255,255,${.65 * (1 - k / 40)})`; g.fillRect(Math.round(cx - 18 + i * 12 + Math.sin(k / 4 + i) * 3), Math.round(cy - 14 - k), 2, 2); } }
    else if (T.air === "tornado") for (let i = 0; i < N; i++){ const k = (t / 1700 + rnd(i)) % 1, x = (rnd(i + 3) * w + k * 40) % w; px(g, c(i), x, h - k * h, 3, 1); px(g, c(i + 1), x + 1, h - k * h - 1, 2, 1); }
    else if (T.air === "waves"){ const top = h - 16 * Math.min(1, power + .5); for (let x = 0; x < w; x += 2) for (let j = 0; j < 3; j++){ const y = top + j * 5 + Math.sin(x / 11 + t / (420 - j * 60) + j * 2) * 3; px(g, ["rgba(127,209,163,.6)","rgba(93,190,190,.55)","rgba(255,255,255,.6)"][j], x, y, 2, j === 2 ? 1 : h - y); }
      for (let i = 0; i < N / 3; i++){ const q = (t / (2600 + rnd(i) * 1800) + rnd(i + 5)) % 1, x = rnd(i) * w + Math.sin(q * 8 + i) * 9, y = q * h - 4; if (i % 3 === 0){ px(g, "#5da35f", x - 2, y - 2, 6, 6); px(g, "#e9f7c8", x - 1, y - 1, 4, 4); px(g, "#8cc63f", x + .5, y - 1, 1, 4); px(g, "#8cc63f", x - 1, y + .5, 4, 1); } else { px(g, "#2f6b3f", x, y, 5, 2); px(g, "#5da35f", x + 1, y - 1, 3, 2); } } }
    else if (T.air === "beat"){ const b = Math.abs(Math.sin(t / 230)), n = Math.floor(w / 7); for (let i = 0; i < n; i++){ const v = (4 + Math.abs(Math.sin(t / 170 + i * 1.7) * Math.sin(t / 410 + i)) * h * .34) * Math.min(1, power + .3); for (let y = 0; y < v; y += 4) px(g, y > v * .7 ? "#f3b3bd" : c(i), i * 7 + 1, h - y - 3, 5, 3); }
      for (let i = 0; i < N / 5; i++){ const q = (t / 2600 + rnd(i)) % 1, z = 1 + b * .7, x = rnd(i + 3) * w, y = h * .75 - q * h * .8; [[-3,-2,2,1],[1,-2,2,1],[-4,-1,9,2],[-3,1,7,1],[-2,2,5,1],[-1,3,3,1],[0,4,1,1]].forEach(([a, d, e, f]) => { g.fillStyle = "#e0473a"; g.fillRect(x + a * z, y + d * z, e * z, f * z + .5); }); } }
    else if (T.air === "bolts") for (let i = 0; i < 5; i++){ const p = t / 420 + i * .37, on = p % 1, turn = Math.floor(p); if (on > .45) continue; let x = rnd(i * 5 + turn) * w, y = rnd(i + turn * 3) * h * .3; for (let j = 0; j < 6; j++){ const nx = x + (j % 2 ? 6 : -4) * (rnd(i) > .5 ? 1 : -1); for (let q = 0; q < 6; q++) px(g, on < .12 ? "#ffffff" : c(i), x + (nx - x) * q / 6, y + q, 2, 1); x = nx; y += 6; } px(g, "#ffffff", x - 2, y, 5, 1); px(g, "#ffffff", x, y - 2, 1, 5); }
    else if (T.air === "lift"){ for (const [x0, i] of [[.12, 0], [.88, 1]]){ const u = Math.abs(Math.sin(t / 420 + i * 1.57)), x = w * x0, y = h * .82 - u * h * .5; px(g, "#8d9a94", x - 9, y, 18, 2); for (const q of [-10, 7]){ px(g, "#33201c", x + q, y - 6, 3, 14); px(g, "#4f9fd0", x + q + (q < 0 ? -3 : 3), y - 4, 3, 10); } if (u > .93) for (let j = 0; j < 4; j++) px(g, "#f2b632", x - 12 + j * 8, y - 12, 2, 3); }
      for (let i = 0; i < N / 2; i++){ const q = (t / 1100 + rnd(i)) % 1, x = cx + (rnd(i + 3) - .5) * w * .8, y = h * .3 + q * q * h * .7; px(g, c(i), x, y, 2, 3); px(g, "#ffffff", x, y, 1, 1); } }
    else if (T.air === "orchard"){ /* a branch along the top, apples that drop and bounce, leaves that sail down */
      const up = Math.min(1, power + .4); for (let x = 0; x < w; x += 3){ const d = (4 + rnd(x) * 7) * up; px(g, x % 2 ? "#5da35f" : "#2f6b3f", x, 0, 4, d); px(g, "#8cc63f", x + 1, d * .5, 2, 1); } px(g, "#7d4a2c", 0, 2, w, 2);
      for (let i = 0; i < N / 4; i++){ const p = t / (1700 + rnd(i) * 900) + rnd(i + 5), q = p % 1, turn = Math.floor(p), x = rnd(i * 3 + turn) * (w - 8) + 4, y = q < .45 ? 6 + (h - 11) * (q / .45) ** 2 : h - 5 - Math.abs(Math.sin((q - .45) / .55 * Math.PI * 2)) * h * .22 * (1 - q), c1 = i % 2 ? "#8cc63f" : "#e0473a", r = x + (q > .45 ? (q - .45) * 18 : 0); px(g, c1, r - 3, y - 2, 7, 5); px(g, c1, r - 2, y - 3, 5, 7); px(g, "#7d4a2c", r, y - 5, 1, 2); px(g, "#ffffff", r - 2, y - 2, 1, 2); }
      for (let i = 0; i < N / 3; i++){ const q = (t / (3200 + rnd(i) * 2000) + rnd(i + 9)) % 1; px(g, c(i % 2), (rnd(i + 30) * w + Math.sin(q * 11 + i) * 9 + w) % w, q * h, 4, 2); } }
    else if (T.air === "wheels") for (let i = 0; i < N / 4; i++){ /* slices of orange that roll past, some low, some through the air */
      const R = 5 + i % 3 * 2, dir = i % 2 ? 1 : -1, q = (t / (2600 + rnd(i) * 1700) + rnd(i + 5)) % 1, x = dir > 0 ? q * (w + 30) - 15 : w + 15 - q * (w + 30), y = i % 3 === 0 ? h - R : h * (.15 + rnd(i) * .6) - Math.sin(q * Math.PI) * 12, a0 = dir * x / R;
      for (let v = -R; v <= R; v++) for (let u = -R; u <= R; u++){ const d = Math.hypot(u, v); if (d > R + .3) continue; const a = Math.atan2(v, u) - a0, z = ((a % .785) + .785) % .785; px(g, d > R - 1 ? "#f08a2c" : d > R - 2 ? "#fff3df" : d > 2 && z < 1.1 / d ? "#fff3df" : "#f8a63c", x + u, y + v, 1, 1); } }
    else if (T.air === "dew") for (let i = 0; i < N * .7; i++){ /* drops of juice, and the ring each leaves on the worktop */
      const p = t / (1000 + rnd(i) * 800) + rnd(i + 5), q = p % 1, turn = Math.floor(p), x = rnd(i * 3 + turn) * w, fl = h - 1 - rnd(i + turn) * 5; if (q < .62){ const y = (q / .62) ** 2 * fl; px(g, c(0), x, y - 4, 1, 2); px(g, c(0), x - 1, y - 2, 3, 3); px(g, "#ffffff", x - 1, y - 2, 1, 1); } else { const r = (q - .62) * 26; px(g, c(1), x - r, fl, r * .7, 1); px(g, c(1), x + r * .3, fl, r * .7, 1); if (q < .74){ px(g, c(0), x - 4, fl - 3, 1, 1); px(g, c(0), x + 4, fl - 3, 1, 1); } } }
    else for (let i = 0; i < N / 2; i++){ const on = (t / 300 + i) % 4 < 2, x = rnd(i) * w, y = rnd(i + 50) * h; px(g, c(i), x - (on ? 2 : 0), y, on ? 5 : 1, 1); px(g, c(i), x, y - (on ? 2 : 0), 1, on ? 5 : 1); }
  }
  /* A finished glass, with the type's own topping. x, y: top left of a 14×20 glass at scale s. */
  function glass(g, T, x, y, s, color, k, t, pop){
    g.save(); g.translate(x, y); g.scale(s, s); drawGlass(g, 0, 0, color, k); g.restore(); if (k < 1 || pop <= 0) return;
    const Z = s > 2 ? 2 : 1, z = 12 * Z, bob = Math.round(Math.sin(t / 380) * Z), drop = Math.round((1 - ease(clamp(pop))) * -30);
    if (T.air === "pop" || T.air === "melt"){ const f = T.air === "pop" ? ["#b57a4a","#e8b877","#7d4a2c"] : ["#f2b632","#ffe08a","#f08a2c"]; for (let i = 0; i < 9; i++) px(g, f[i % 3], x + (2 + i % 5 * 2) * s, y + (6 - (i > 4 ? 1.4 : 0) + (i % 2) * .5) * s + Math.min(0, drop + i * 2), 2 * s, 1.5 * s); }
    else if (T.air === "tornado" || T.air === "snow") ic(g, T.top, x - z * .35, y + 5 * s - z * .8 + bob + drop, Z);
    else if (T.air === "splash"){ ic(g, T.top, x + 1 * s, y + 5 * s - z * .62 + bob + drop, Z); }
    else ic(g, T.top, x + 11 * s - z * .5, y + 5 * s - z * .55 + bob + drop, Z);
    if (T.air === "dust") for (let i = 0; i < 5; i++) px(g, T.bits[i % 3], x + (3 + i * 1.7) * s, y + 7 * s - (i % 2), s, Math.max(1, s / 2));
    if (T.air === "sun"){ px(g, "#fff3df", x + 2 * s, y + 7 * s, 9 * s, s); for (let i = 0; i < 2; i++) for (let q = 0; q < 9; q++){ const v = (t / 70 + q * 1.4 + i * 6) % 13; g.fillStyle = `rgba(255,255,255,${.8 * (1 - v / 13)})`; g.fillRect(Math.round(x + (3.5 + i * 3) * s + Math.sin(v / 2 + i) * 2), Math.round(y + 5 * s - v), 2, 2); } }
    if (T.air === "petals") for (let i = 0; i < 4; i++) px(g, i % 2 ? "#ffe08a" : "#ffffff", x + (3 + i * 2) * s, y + (6.4 + (i % 2) * .4) * s, 1.5 * s, s);
    if (T.air === "bubbles") for (let i = 0; i < 6; i++){ const b = (t / 1100 + i / 6) % 1; px(g, "rgba(255,255,255,.85)", x + (3 + (i * 5) % 8) * s, y + (17 - b * 9) * s, Math.max(1, s / 2), Math.max(1, s / 2)); }
    if (T.air === "splash") for (let i = 0; i < 3; i++) px(g, "rgba(255,255,255,.35)", x + 3 * s, y + (9 + i * 3) * s, (5 + (i + Math.floor(t / 400)) % 3) * s, Math.max(1, s / 2));
    if (T.air === "tornado"){ px(g, "#2f6b3f", x + 10 * s, y + 3 * s, s, 4 * s); px(g, "#5da35f", x + 8 * s, y + 3 * s + bob, 2 * s, s); }
  }
  function wall(g, w, h, tint, floor){
    px(g, tint, 0, 0, w, h); g.fillStyle = "rgba(255,255,255,.4)"; for (let y = 10; y < floor; y += 13) g.fillRect(0, y, w, 1); for (let y = 0, r = 0; y < floor; y += 13, r++) for (let x = r % 2 ? 8 : 20; x < w; x += 24) g.fillRect(x, y - 3, 1, 13);
    px(g, "#b57a4a", 0, floor, w, h - floor); px(g, "#e8b877", 0, floor, w, 2); px(g, "#7d4a2c", 0, floor + 6, w, 1);
  }
  const mixIn = (T, own) => own && own.length ? Object.assign({}, T, { orbit: T.orbit.concat(own.filter(x => !T.orbit.includes(x)).slice(0, 2)) }) : T;
  function drawCard(cv, type, color, t, own){
    const T = mixIn(TY[type] || TY.classic, own), g = cv.getContext("2d"), w = cv.width, h = cv.height; g.imageSmoothingEnabled = false; g.clearRect(0, 0, w, h); wall(g, w, h, T.tint, h - 9);
    if (BACK(T)) air(g, T, w, h - 9, w / 2, 24, t, .4);
    const x = w / 2 - 14, y = h - 46 ; orbit(g, T, w / 2, h / 2 + 4, t * .6, 1, false, 28); glass(g, T, x, y, 2, color, 1, t, 1); if (!BACK(T)) air(g, T, w, h - 9, w / 2, h / 2, t, .4);
  }

  /* ---------- how-to stage ----------
     S = { type, color, vessel, adds:[ingredient], acts:[...], done, act, k, t, glasses } : draws the moment `k` (0–1) of action `act` */
  const surf = S => { const v = S.vol.slice(0, S.done).reduce((a, b) => a + b, 0) / S.total; return S.vessel === "cup" ? 90 - 33 * v : 76 - 37 * v; };
  function stream(g, a, cx, y0, y1, k, t){
    const c = a.colors || [a.color, "#ffffff"], f = a.form;
    if (f === "liquid"){ if (k > .22 && k < .86){ const w = 4, y = k < .32 ? y0 + (y1 - y0) * (k - .22) * 10 : y1, s = k > .78 ? y0 + (y1 - y0) * (k - .78) * 12 : y0; for (let i = s; i < y; i++) px(g, i % 5 ? a.color : "#ffffff", cx - 2 + Math.sin(i / 5 + t / 60), i, w, 1); for (let i = 0; i < 4; i++) px(g, a.color, cx - 9 + rnd(i + Math.floor(t / 80)) * 18, y1 - 2 - rnd(i * 3 + Math.floor(t / 80)) * 5, 2, 2); } return; }
    const N = { creamy:5, chunk:8, leaf:9, powder:26, paste:3, frozen:8, ice:5 }[f] || 7;
    for (let i = 0; i < N; i++){
      const q = clamp((k - .2 - i / N * .4) / (f === "leaf" ? .36 : f === "paste" ? .4 : .24)); if (q <= 0 || q >= 1) continue; const y = y0 + (y1 - y0) * (f === "leaf" || f === "paste" ? q : q * q), x = cx + (rnd(i) - .5) * 14 * (1 - q * .3) + (f === "leaf" ? Math.sin(q * 9 + i) * 7 : 0);
      if (f === "powder") px(g, c[i % c.length], x, y, 1, 1); else if (f === "leaf"){ px(g, c[i % c.length], x - 3, y, 6, 2); px(g, c[(i + 1) % c.length], x - 1, y - 1, 4, 1); } else if (f === "creamy") { px(g, a.color, x - 3, y - 2, 7, 5); px(g, "rgba(0,0,0,.12)", x - 3, y + 2, 7, 1); } else if (f === "paste"){ px(g, a.color, cx - 1, y0, 2, y - y0); px(g, a.color, cx - 3, y - 2, 6, 5); }
      else { const s = f === "ice" ? 6 : 4 + i % 2; px(g, f === "ice" ? "#e6f6fd" : c[i % c.length], x - s / 2, y - s / 2, s, s); if (f !== "chunk"){ px(g, "#ffffff", x - s / 2, y - s / 2, s, 1); px(g, "#bfe4f5", x + s / 2 - 1, y - s / 2, 1, s); } }
    }
    if (f === "powder" || f === "ice" || f === "frozen") for (let i = 0; i < 5; i++) px(g, f === "powder" ? c[0] : "#ffffff", cx - 14 + rnd(i + Math.floor(t / 200)) * 28, y1 - 8 + rnd(i * 5 + Math.floor(t / 200)) * 8, 1, 1);
  }
  /* the sieve on a jug: the blend goes in, clear juice drips through, the pulp stays. k: how far, out: how far it has left the picture */
  function sieve(g, S, k, t, out){
    const cx = 108 + out * 102, top = 40, jb = FLOOR, jt = 58, inn = clamp((k - .12) / .5), lev = clamp((k - .2) / .72), press = k > .68 && k < .95 ? Math.abs(Math.sin(k * 42)) * 3 : 0;
    px(g, "rgba(191,228,245,.45)", cx - 15, jt, 30, jb - jt); const jh = Math.round(25 * lev); px(g, S.color, cx - 14, jb - 2 - jh, 28, jh); if (jh > 2) px(g, "rgba(255,255,255,.4)", cx - 14, jb - 2 - jh, 28, 1);
    px(g, "#8d9a94", cx - 16, jt, 1, jb - jt); px(g, "#8d9a94", cx + 15, jt, 1, jb - jt); px(g, "#8d9a94", cx - 15, jb - 2, 30, 2); px(g, "rgba(255,255,255,.7)", cx - 12, jt + 3, 1, 24); px(g, "#8d9a94", cx + 16, jt + 7, 6, 2); px(g, "#8d9a94", cx + 21, jt + 8, 2, 15); px(g, "#8d9a94", cx + 16, jt + 22, 6, 2);
    for (let y = 0; y < 17; y++){ const q = Math.round(21 * Math.sqrt(1 - (y / 17) ** 2)), full = y >= 17 - Math.round(15 * inn * (1 - .45 * clamp((k - .6) / .35))); px(g, full ? S.pulp || S.color : "rgba(213,220,216,.45)", cx - q, top + y, q * 2, 1); for (let x = -q; x < q; x++) if ((x + y) % 4 === 0) px(g, full ? "rgba(90,70,30,.28)" : "#8d9a94", cx + x, top + y, 1, 1); px(g, "#8d9a94", cx - q - 1, top + y, 1, 1); px(g, "#8d9a94", cx + q, top + y, 1, 1); }
    px(g, "#5b6a62", cx - 24, top - 1, 48, 2); px(g, "#33201c", cx - 46, top - 1, 22, 3);
    if (k > .1 && k < .62) for (let y = 0; y < top + 6; y++) px(g, y % 6 ? S.pulp || S.color : "#ffffff", cx - 3 + Math.sin(y / 5 + t / 60), y, 6, 1);
    if (k > .18 && k < .97) for (let i = 0; i < 7; i++){ const q = (t / 360 + rnd(i)) % 1, x = cx - 9 + i * 3; px(g, S.color, x, top + 17 + q * (jb - jh - top - 20), 1, 3); }
    if (k > .62 && k < .99){ const y = top + 1 + press; px(g, "#b57a4a", cx - 5, y, 10, 5); px(g, "#e8b877", cx - 5, y, 10, 1); g.fillStyle = "#b57a4a"; for (let i = 0; i < 26; i++) g.fillRect(Math.round(cx + 3 + i * .5), Math.round(y - i), 3, 1); }
  }
  const dogCv = document.createElement("canvas"); dogCv.width = 56; dogCv.height = 58;
  function stage(cv, S){
    const g = cv.getContext("2d"), T = mixIn(TY[S.type] || TY.classic, S.own), t = S.t, a = S.acts[S.act] || null, kind = a ? a.k : "", k = S.k, isCup = S.vessel === "cup", has = n => S.acts.some(x => x.k === n), after = n => has(n) && S.done > S.acts.findIndex(x => x.k === n); /* a step that this recipe lacks is never behind us */
    g.imageSmoothingEnabled = false; g.clearRect(0, 0, W, H); wall(g, W, H, T.tint, FLOOR);
    const blending = kind === "blend", poured = after("pour"), pouring = kind === "pour", straining = kind === "strain", strained = after("strain"), spin = Math.floor(t / 45), power = blending ? Math.min(1, k * 5, (1 - k) * 8) : 0;
    const X0 = isCup ? 84 : 108, XB = isCup ? 128 : 108, out = poured || strained ? 1 : pouring || straining ? ease(clamp(k * (straining ? 7 : 3))) : 0, mix = after("blend") ? 1 : blending ? clamp((k - .08) * 1.6) : 0;
    if ((poured || pouring) && BACK(T)) air(g, T, W, FLOOR, 106, 50, t, .7); if (blending && BACK(T)) air(g, T, W, FLOOR, XB, 50, t, power);
    if (blending) orbit(g, T, XB, 50, t, .4 + power * .6, false, 36);
    /* contents */
    const vol = S.vol.slice(0, S.done), layers = S.adds.slice(0, S.done).map((x, i) => ({ v: vol[i], color: x.color, form: x.form }));
    if (kind === "add") layers.push({ v: S.vol[S.act] * clamp((k - .32) / .5), color: a.a.color, form: a.a.form });
    const s = { layers, total: S.total, mix, color: S.pulp || S.color, spin, swirl: T.swirl, blades: 0, lid: 0 }, shake = blending ? (spin % 2 ? 1 : -1) : 0, away = out * 90;
    if (away < 90){
      base(g, XB + away, blending, spin);
      if (isCup){
        s.blades = after("blades") ? 1 : kind === "blades" ? ease(clamp(k * 1.5)) : 0; const flipped = after("flip"), fk = kind === "flip" ? k : flipped ? 1 : 0;
        const go = ease(clamp(fk / .72)), fall = ease(clamp((fk - .72) / .28)), turnUp = Math.sin(Math.PI * go) * 26, cx = X0 + (XB - X0) * go + away + shake, cy = 69 + (54 - 69) * go - turnUp;
        const twist = kind === "blades" && k > .66 ? Math.sin(k * 40) * .05 : 0;
        s.lift = Math.round(4 * fall);   // upside down, the contents drop onto the blades
        drawCup(s); g.save(); g.translate(cx, cy); g.rotate(Math.PI * go + twist); g.drawImage(cup, -17, -24); g.restore();
        if (kind === "blades" && k > .6) for (let i = 0; i < 4; i++) px(g, "#f2b632", X0 + (i < 2 ? -20 : 18) + (i % 2) * 2, 42 + (i % 2) * 6, 3, 1);
        if (kind === "flip" && go < 1 && go > .05) for (let i = 0; i < 3; i++){ const q = go * Math.PI - 1.9 - i * .25; px(g, "#ffffff", cx + Math.cos(q) * 30, cy + Math.sin(q) * 30, 3, 3); }
        if (kind === "flip" && fk > .72 && fk < .95) for (let i = 0; i < 6; i++) px(g, "#ffffff", XB - 24 + i * 9, 74 - (fk - .72) * 40 * (i % 2 + 1), 2, 2);
      } else { s.lid = after("lid") ? 1 : kind === "lid" ? ease(clamp(k * 1.4)) : 0; pitcher(g, XB + away + shake, s); }
    }
    /* the ingredient of this step */
    if (kind === "add"){ const y1 = surf(S), hy = 3 - 34 * (1 - ease(clamp(k * 6))) - 34 * ease(clamp((k - .86) * 7)), tilt = k > .18 && k < .84 ? .5 + Math.sin(t / 70) * .12 : 0; stream(g, a.a, X0, hy + 22, y1, k, t); g.save(); g.translate(X0, hy + 12); g.rotate(tilt); ic(g, a.a.icon, -12, -12, 2); g.restore(); }
    if (blending){ orbit(g, T, XB, 50, t, .4 + power * .6, true, 36); if (!BACK(T)) air(g, T, W, FLOOR, XB, 48, t, power); }
    if (straining || strained && !poured) sieve(g, S, straining ? k : 1, t, straining ? 1 - ease(clamp(k * 7)) : pouring ? ease(clamp(k * 3)) : 0);
    /* pouring and the finished glasses */
    if (pouring || poured){
      const n = Math.min(4, S.glasses), sc = n === 1 ? 3 : 2, gw = 14 * sc, step = n === 1 ? 0 : 26, x0 = 108 - (gw + step * (n - 1)) / 2, y = FLOOR - 19 * sc, f = poured ? 1 : clamp((k - .3) / .5), pop = has("top") && !after("top") ? (kind === "top" ? clamp((k - .45) / .5) : 0) : poured ? 1 : clamp((k - .82) / .18);
      const wetTop = S.acts.some(z => z.k === "top" && z.a.form === "liquid"), fills = wetTop ? (after("top") ? 1 : kind === "top" ? .62 + .38 * clamp((k - .25) / .5) : .62 * f) : f, full = fills >= .999;
      for (let i = 0; i < n; i++){ if (pouring && k > .28 && k < .82) px(g, S.color, x0 + i * step + 6 * sc, 0, sc, y + 17 * sc); glass(g, T, x0 + i * step, y, sc, S.color, full ? 1 : fills, t, full ? pop : 0); }
      if (kind === "top"){ const hy = 2 - 34 * (1 - ease(clamp(k * 6))) - 34 * ease(clamp((k - .86) * 7)); stream(g, a.a, 108, hy + 22, y + 9 * sc, k, t); ic(g, a.a.icon, 96, hy, 2); }
      if (full && !BACK(T)) air(g, T, W, FLOOR, 108, 48, t, .5);
    }
    /* Usagi watches */
    const happy = poured && S.done >= S.acts.length, f = Math.floor(t / 130) % 24; drawDog(dogCv, happy ? (f < 5 ? "jump" : f % 4 < 2 ? "sit2" : "sit3") : blending ? (S.type === "coffee" ? (f % 8 < 4 ? "jump" : "sit2") : f % 6 < 3 ? "sit0" : "sit1") : kind === "add" && k > .2 && k < .8 ? "sit3" : f < 1 ? "sit1" : "sit0", false); g.drawImage(dogCv, 1 + (blending ? (spin % 4 < 2 ? 0 : 1) : 0), FLOOR + 5 - 58);
  }
  return { drawCard, stage, VOL, W, H, TY };
})();

window.SmooPage = (() => {
  const L = window.SmooLib, Art = window.SmooArt; let el = null, S = null, raf = 0, cur = null, vessel = "cup", times = 1, week = 2, playing = false, t0 = 0, last = 0, held = 0;
  const DUR = { add:1500, blades:1300, flip:1900, lid:1000, blend:4200, strain:4600, pour:2100, top:1500 }, SND = { liquid:"glug", creamy:"splat", chunk:"crunch", leaf:"rustle", powder:"shake", paste:"sticky", frozen:"knock", ice:"knock" };

  /* ---------- the library page ---------- */
  const ownOf = adds => [...new Set(adds.filter(a => a.form === "chunk" || a.form === "frozen").map(a => a.icon))];
  function cardHtml(c, i){
    const f = L.info(c), e = !c.step && c.r && L.entry(c.r.id), b = L.bought(c), done = c.step ? !!steps.done[c.step.id] : !!(c.lib && steps.done["lib-" + c.id]), n = (prefs.made || {})[c.r ? c.r.id : c.id];
    return Kit.tile({ attr: `data-smoo="${esc(c.id)}"${c.step ? ` data-step="${esc(c.step.id)}"` : ""} data-key="sm:${esc(c.id)}"`, canvas: `data-scard="${esc(f.type)}" data-color="${esc(f.color)}" data-own="${esc(ownOf(L.ingredients(c, 1)).join(" "))}"`, i, done, times: n,
      on: e ? L.glassTxt(L.glasses(c.r, e.times, e.vessel)) : "", title: f.title, sub: [c.today ? f.kind : "", f.kcal ? f.kcal + " kcal" : "", f.protein ? f.protein + " g prot." : ""].filter(Boolean).join(" · "), got: c.today || c.lib ? b : null });
  }
  function locked(){ if (prefs.smoo) return false; if (Object.values(prefs.made || {}).some(Boolean) || L.cards().some(c => c.today || c.lib && L.entry(c.r.id))){ prefs.smoo = true; persist(); return false; } return true; }
  let from = "recipe", gone = 0;
  const PADLOCK = `<svg viewBox="0 0 24 24" aria-hidden="true"><path class="sh" d="M7 11V8a5 5 0 0110 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/><rect x="4.5" y="11" width="15" height="10" rx="2.5" fill="currentColor"/></svg>`;
  const askHtml = () => { const r = L.get("mango"); let i = 0; return `<div class="slock"><div class="slbg" aria-hidden="true" inert><div class="sgrid">${L.cards().slice(0, 8).map(c => cardHtml(c, i++)).join("")}</div></div>
      <div class="slask" role="dialog" aria-labelledby="slT"><div class="slpic"><canvas width="84" height="66" data-scard="${r.type}" data-color="${r.color}" data-own="mango" aria-hidden="true"></canvas><span class="lock">${PADLOCK}</span></div>
      <h2 id="slT">${esc(t("lkT"))}</h2><p>${esc(t("lkS"))}</p><div class="btns"><button type="button" class="btn" data-smno>${esc(t("lkN"))}</button><button type="button" class="btn primary" data-smyes>${esc(t("lkY"))}</button></div></div></div>`; };
  function visit(){ if (prefs.mode !== "steps") from = prefs.mode || "recipe"; }
  function leave(){ clearTimeout(gone); gone = 0; main.classList.remove("sback"); if (prefs.mode !== "steps") return; prefs.mode = from; persist(); render(); enter(); scrollTo(0, 0); }
  function yes(b){
    if (gone) return; const box = b.closest(".slask"), r = box.querySelector(".slpic").getBoundingClientRect(); prefs.smoo = true; persist(); box.classList.add("open"); Sfx.play("snap"); haptic("mid");
    gone = setTimeout(() => { gone = 0; if (prefs.mode !== "steps") return; render(); enter(); scrollTo(0, 0); Sfx.section(); Dog.jump(); FX.burst(r.left + r.width / 2, r.top + r.height / 2, { n: 34, ring: true, speed: 6, gravity: .1, colors: Art.TY.tropical.bits.concat("#e0473a", "#5da35f"), size: 5 }); }, reduce ? 0 : 620);
  }
  function no(b){
    if (gone) return; const box = b.closest(".slask"); box.innerHTML = `<div class="slpic sad"><canvas class="sdog" width="56" height="58" aria-hidden="true"></canvas><i aria-hidden="true">😢</i></div><h2 role="status">${esc(t("lkBye"))}</h2><p>${esc(t("lkBack"))}</p>`;
    drawDog(box.querySelector(".sdog"), "sad"); Sfx.untick(); haptic("mid");
    gone = setTimeout(() => { if (prefs.mode !== "steps"){ gone = 0; return; } if (reduce){ leave(); return; } main.classList.add("sback"); gone = setTimeout(leave, 330); }, 1500);
  }
  function html(){
    if (locked()) return askHtml();
    const all = L.cards(), now = all.filter(c => c.today), rest = all.filter(c => !c.today), note = list.instructions && now.length ? list.instructions.note : "", kinds = ["coffee", "vanilla", "choco", "gym", "meal", "snack", "juice", "drink"], on = rest.filter(c => c.lib && L.entry(c.r.id)); let i = 0;
    const grid = cs => `<div class="sgrid">${cs.map(c => cardHtml(c, i++)).join("")}</div>`, other = rest.filter(c => !kinds.includes(c.r.kind));
    return (on.length ? Kit.picked(t("smPicked", { n: on.length, g: L.glassTxt(on.reduce((a, c) => { const e = L.entry(c.r.id); return a + L.glasses(c.r, e.times, e.vessel); }, 0)) })) : `<p class="stip">${esc(t("smIntro"))}</p>`)
      + (now.length ? `<h2 class="sh2">${esc(t("smToday"))}</h2>${note ? `<div class="ihead"><p>${esc(note)}</p></div>` : ""}${grid(now)}` : "")
      + kinds.map(k => { const cs = rest.filter(c => c.r.kind === k); return cs.length ? `<h2 class="sh2">${esc(t("smg" + k[0].toUpperCase() + k.slice(1)))}</h2>${grid(cs)}` : ""; }).join("") + (other.length ? `<h2 class="sh2">${esc(t("smLib"))}</h2>${grid(other)}` : "");
  }
  /* At the end of the shopping list: the way to the smoothies */
  const banner = () => { if (locked()) return ""; const n = L.all().length, r = L.get("mango"); return Kit.banner({ attr: "data-gosmoo", canvas: `data-scard="${r.type}" data-color="${r.color}" data-own="mango"`, title: t("smPick"), sub: t("smPickSub", { n }) }); };
  function paintCards(){ const now = reduce ? 900 : performance.now(); main.querySelectorAll("[data-scard]").forEach((cv, i) => { const r = cv.getBoundingClientRect(); if (!reduce && (r.bottom < 0 || r.top > innerHeight)) return; Art.drawCard(cv, cv.dataset.scard, cv.dataset.color, now + i * 700, cv.dataset.own.split(" ").filter(Boolean)); }); }
  if (!reduceMotion()) setInterval(() => { if (!document.hidden && !cur && document.querySelector("[data-scard]")) paintCards(); }, 90);
  function reduceMotion(){ return matchMedia("(prefers-reduced-motion: reduce)").matches; }

  /* ---------- the how-to screen ---------- */
  const acts = (adds, v, strain) => adds.filter(a => !a.glass).map(a => ({ k:"add", a })).concat(v === "cup" ? [{ k:"blades" }, { k:"flip" }] : [{ k:"lid" }], [{ k:"blend" }], strain ? [{ k:"strain" }] : [], [{ k:"pour" }], adds.filter(a => a.glass).map(a => ({ k:"top", a })));
  const factor = () => { const base = cur.step || (cur.r && cur.r.from) ? L.info(cur).vessel : "cup"; return (vessel === "pitcher" ? 2 : 1) / (base === "pitcher" ? 2 : 1); };
  const glassesOf = (n, v) => cur.r ? L.glasses(cur.r, n, v || vessel) : (v || vessel) === "pitcher" ? 2 : 1;
  const doneKey = () => cur.step ? cur.step.id : "lib-" + cur.id;
  function ensure(){
    if (el) return; el = document.createElement("div"); el.id = "lab"; el.hidden = true; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); document.body.insertBefore(el, document.getElementById("fx"));
    el.addEventListener("click", click);
  }
  function open(id){
    ensure(); cur = L.card(id); if (!cur) return; const f = L.info(cur), e = cur.r && L.entry(cur.r.id); vessel = e ? e.vessel : f.vessel; times = e ? e.times : 1; week = Math.max(2, times);
    el.hidden = false; document.body.style.overflow = "hidden"; draw(); el.scrollTop = 0; Sfx.pop(); loop();
  }
  function close(){ if (!cur) return; cancelAnimationFrame(raf); cur = null; S = null; playing = false; el.hidden = true; el.innerHTML = ""; document.body.style.overflow = ""; render(); }
  function rowOf(a, i, n, list){
    const go = `<button type="button" class="srow" data-act="${i}">`, title = (h, sub) => `<span class="txt"><b>${h}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</span>`;
    if (a.k === "add" || a.k === "top"){ const x = a.a, it = x.item && findItem(x.item), have = it && !x.home ? !!checked[it.it.id] : null, first = a.k === "add" && i === 0, end = a.k === "add" && i === n - 1;
      const sub = [x.prep, a.k === "top" ? t("smTopUp") : "", x.optional ? t("smOptional") : ""].filter(Boolean).join(" - ");
      return `<li data-row="${i}">${go}<span class="ord">${i + 1}</span>${pixTag("i:" + x.icon)}<span class="txt">${first || end ? `<em>${esc(t(first ? "smFirst" : "smLast"))}</em>` : ""}<b>${esc(x.name)}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</span><span class="amt">${esc(x.amt)}</span>${have === null ? "" : `<span class="got${have ? " ok" : ""}" role="img" aria-label="${esc(t(have ? "bought" : "notBought"))}">${Kit.check}</span>`}</button></li>`; }
    const tx = { blades:[t("smBlades")], flip:[t("smFlip"), t("smFlipSub")], lid:[t("smLid")], blend:[t("smBlend", { x: L.info(cur).mode }), L.info(cur).how], strain:[t("smStrain"), t("smStrainSub")], pour:[t("smPour"), L.glassTxt(glassesOf(1))] }[a.k];
    return `<li data-row="${i}" class="do">${go}<span class="ord">${i + 1}</span><span class="glyph" aria-hidden="true">${{ blades:"✻", flip:"↻", lid:"▔", blend:"⚙", strain:"▽", pour:"▾" }[a.k]}</span>${title(esc(tx[0]), tx[1])}</button></li>`;
  }
  function draw(){
    const f = L.info(cur), adds = L.ingredients(cur, factor()), A2 = acts(adds, vessel, f.strain), into = adds.filter(a => !a.glass), vol = into.map(a => Art.VOL[a.form] || 3), done = !!steps.done[doneKey()], e = cur.r && L.entry(cur.r.id);
    const tl = cur.step && cur.step.timer ? `<button class="chip timer" type="button" data-timer="${esc(cur.step.id)}">${esc(timerLabel(cur.step))}</button>` : "";
    S = { own: ownOf(adds), type: f.type, color: f.color, pulp: f.pulp, vessel, adds: into, vol, total: vol.reduce((a, b) => a + b, 0), acts: A2, glasses: glassesOf(1), done: 0, act: -1, k: 0, t: 0, start: 0 }; playing = false; held = 0;
    const seg = Kit.seg, r = cur.r;
    el.innerHTML = `<div class="ltop"><button type="button" class="iconbtn" data-x aria-label="${esc(t("close"))}">‹</button><div><h2>${esc(f.title)}</h2><small>${esc([f.kind, f.kcal ? f.kcal + " kcal" : "", f.protein ? f.protein + " g prot." : ""].filter(Boolean).join(" · "))}</small></div></div>
      <div class="lhow"><div class="lstage"><canvas id="labCv" width="${Art.W}" height="${Art.H}" role="img" aria-label="${esc(t("smHow"))}"></canvas><div class="lcap" id="labCap" aria-live="polite"></div>
        <div class="lbtns"><button type="button" class="btn" data-play></button><button type="button" class="btn primary" data-next></button></div></div>
      <div class="lbody"><div class="seg">${seg(vessel === "cup", `data-vessel="cup"`, t("smCup") + " 700 ml", L.glassTxt(glassesOf(1, "cup")))}${seg(vessel === "pitcher", `data-vessel="pitcher"`, t("smPitcher") + " 2,1 l", L.glassTxt(glassesOf(1, "pitcher")))}</div>
        <h3>${esc(t("smHow"))} ${tl}</h3><ol class="lsteps">${A2.map((a, i) => rowOf(a, i, into.length)).join("")}</ol></div></div>
        <div class="lbody"><p class="ltip">${esc([f.tip, t("smMax")].filter(Boolean).join(" "))}</p>
        <button type="button" class="btn made${done ? " on" : ""}" data-made aria-pressed="${done}">${done ? "✓ " : ""}${esc(t("smMade"))}</button>
        ${f.source ? `<a class="lsrc" href="${esc(f.source)}" data-src="${esc(f.source)}">${esc(srcLabel(f.source))}</a>` : ""}
        ${r ? Kit.buy({ note: cur.step ? t("smAlready") : "", on: e ? L.glassTxt(L.glasses(r, e.times, e.vessel)) : "", rows: L.preview(r, times, vessel).map(p => ({ icon: p.icon, name: p.name, qty: p.qty, small: p.on && !e ? t("smAlso", { x: p.on }) : "" })),
          top: `<div class="seg">${seg(times === 1, `data-times="1"`, t("smOnce"), L.glassTxt(glassesOf(1)))}${seg(times > 1, `data-times="week"`, t("smWeek"), L.glassTxt(glassesOf(week)))}</div>${times > 1 ? Kit.many({ label: t("smMany"), n: week, min: 2, max: 14, show: glassesOf(week) }) : ""}` }) : ""}
        ${r && r.from ? `<button type="button" class="lforget" data-forget>${esc(t("smForget"))}</button>` : ""}</div>`;
    paintPix(el); sync(); paint();
  }
  const caption = () => { const i = S.act >= 0 ? S.act : S.done - 1, a = S.acts[i]; if (!a) return [t(vessel === "cup" ? "smStartCup" : "smStartPitcher"), ""];
    return a.a ? [a.a.name, [a.a.amt, a.a.prep, a.k === "top" ? t("smTopUp") : ""].filter(Boolean).join(" - ")] : ({ blades:[t("smBlades"), ""], flip:[t("smFlip"), t("smFlipSub")], lid:[t("smLid"), ""], blend:[t("smBlend", { x: L.info(cur).mode }), L.info(cur).how], strain:[t("smStrain"), t("smStrainSub")], pour:[t("smPour"), L.glassTxt(S.glasses)] })[a.k]; };
  function sync(){
    const i = S.act >= 0 ? S.act : S.done - 1, end = S.done >= S.acts.length, c = caption(); $("labCap").innerHTML = `<b>${S.act >= 0 || S.done ? `<i>${i + 1}</i>` : ""}${esc(c[0])}</b><span>${esc(c[1])}</span>`;
    el.querySelectorAll("[data-row]").forEach(li => { const n = +li.dataset.row; li.classList.toggle("now", n === i && !(end && S.act < 0)); li.classList.toggle("past", n < i || end && S.act < 0); });
    el.querySelector("[data-next]").textContent = end && S.act < 0 ? t("smAgain") : t("smNext"); el.querySelector("[data-play]").textContent = playing ? t("smPause") : "▶ " + t("smPlay");
  }
  function paint(){ if (S) Art.stage($("labCv"), S); }
  function begin(i){
    S.done = i; S.act = i; S.k = 0; S.fired = 0; const a = S.acts[i]; S.dur = DUR[a.k]; S.start = performance.now();
    if (reduce){ S.act = -1; S.done = i + 1; noise(a, 0); sync(); paint(); if (S.done >= S.acts.length) finish(); return; } sync();
  }
  function noise(a){ if (a.k === "add" || a.k === "top"){ Sfx.play(a.a.sound || SND[a.a.form] || "splat"); haptic("tick"); } else if (a.k === "blades" || a.k === "lid"){ Sfx.play("snap"); haptic("tick"); } else if (a.k === "flip"){ Sfx.plop(); haptic("mid"); } else if (a.k === "blend"){ Sfx.blender(3.2); Sfx.play(Art.TY[S.type].sound); haptic("big"); } else if (a.k === "strain"){ Sfx.pour(); Sfx.play("drip"); haptic("tick"); } else Sfx.pour(); }
  const FIRE = { add:.24, top:.24, blades:.6, lid:.6, flip:.72, blend:.04, strain:.14, pour:.3 };
  function finish(){ Sfx.slurp(); setTimeout(() => S && Sfx.play(Art.TY[S.type].sound), 420); haptic("mid"); if (!reduce){ const r = $("labCv").getBoundingClientRect(); FX.burst(r.left + r.width * .67, r.top + r.height * .5, { n: 32, ring: true, speed: 6, gravity: .1, colors: Art.TY[S.type].bits.concat(S.color), size: 5 }); } }
  function loop(){
    cancelAnimationFrame(raf); if (!cur) return;
    raf = requestAnimationFrame(now => {
      if (!S) return; if (now - last > 30 && !document.hidden){ last = now; S.t = reduce ? 900 : now;
        if (S.act >= 0){ const a = S.acts[S.act]; S.k = Math.min(1, Math.max(0, now - S.start) / S.dur); if (!S.fired && S.k >= FIRE[a.k]){ S.fired = 1; noise(a); }
          if (S.k >= 1){ S.done = S.act + 1; S.act = -1; held = now + 260; if (S.done >= S.acts.length){ playing = false; finish(); } sync(); } }
        else if (playing && now > held) begin(S.done);
        if (!reduce) paint(); }
      loop();
    });
  }
  function next(){ if (S.act >= 0) begin(Math.min(S.act + 1, S.acts.length - 1)); else if (S.done >= S.acts.length){ S.done = 0; S.act = -1; sync(); paint(); } else begin(S.done); }
  function click(e){
    const q = s => e.target.closest(s); let b;
    if (q("[data-x]")){ close(); return; }
    if (q("[data-next]")){ playing = false; next(); if (S) sync(); return; }
    if (q("[data-play]")){ if (reduce){ S.done = S.acts.length - 1; begin(S.done); return; } playing = !playing; if (playing && S.act < 0) begin(S.done >= S.acts.length ? 0 : S.done); sync(); return; }
    if (b = q("[data-act]")){ playing = false; begin(+b.dataset.act); el.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); return; }
    if (b = q("[data-vessel]")){ if (vessel !== b.dataset.vessel){ vessel = b.dataset.vessel; keep(draw); Sfx.pop(); } return; }
    if (b = q("[data-times],[data-less],[data-more]")){ if (b.dataset.times) times = b.dataset.times === "week" ? week : 1; else times = week = Math.min(14, Math.max(2, week + ("more" in b.dataset ? 1 : -1))); const st = S, p = playing; keep(draw); S = st; playing = p; sync(); paint(); Sfx.pop(); return; }
    if (b = q("[data-timer]")){ toggleTimer(b.dataset.timer); b.textContent = timerLabel(cur.step); return; }
    if (b = q("[data-src]")){ e.preventDefault(); try { A ? A.open(b.dataset.src) : window.open(b.dataset.src, "_blank"); } catch(_){} return; }
    if (q("[data-made]")){ made(); return; }
    if (q("[data-put]")){ put1(); return; }
    if (q("[data-off]")){ const undo = snapshot(), nm = L.title(cur.r); L.remove(cur.r.id); close(); toast(t("smRemoved", { x: nm }), t("undo"), undo); Sfx.untick(); return; }
    if (q("[data-forget]")){ const old = load(K.library, []), nm = L.title(cur.r); L.forget(cur.r.id); close(); toast(t("smForgot", { x: nm }), t("undo"), () => { put(K.library, old); render(); }); return; }
  }
  const keep = fn => { const y = el.scrollTop; fn(); el.scrollTop = y; };
  function made(){
    const k = doneKey(), was = !!steps.done[k], id = cur.r ? cur.r.id : cur.id; prefs.made = prefs.made || {};
    if (was){ delete steps.done[k]; prefs.made[id] = Math.max(0, (prefs.made[id] || 1) - 1); persist(); Sfx.untick(); keep(draw); return; }
    prefs.made[id] = (prefs.made[id] || 0) + 1; persist(); const say = line("slurp"), c = cur.id;
    if (cur.step || cur.lib) steps.done[k] = Date.now(); persist(); close(); Sfx.section(); haptic("mid"); Dog.jump();
    const every = L.cards().filter(x => x.today), all = every.length && every.every(x => steps.done[x.step ? x.step.id : "lib-" + x.id]); Dog.say(all ? line("cooked") : say, 2600); if (all){ FX.confetti(2500); Sfx.fanfare(); }
    const q = main.querySelector(`[data-smoo="${CSS.escape(c)}"]`); if (q){ q.scrollIntoView({ block: "center" }); const r = q.getBoundingClientRect(); FX.burst(r.left + r.width / 2, r.top + 60, { n: 18, ring: true, speed: 4, gravity: .12 }); }
  }
  function put1(){
    const undo = snapshot(), r = cur.r, nm = L.title(r), res = L.add(r.id, times, vessel); if (cur.step === undefined) delete steps.done["lib-" + r.id]; delete prefs.collapsed["s:lib-" + r.id];
    fresh = new Set(res.changed); persist(); close(); fresh = new Set();
    toast(t("smAdded", { x: nm + " (" + L.glassTxt(L.glasses(r, times, vessel)) + ")" }), t("undo"), undo); Dog.jump(); Dog.say(line("add")); Sfx.section(); haptic("mid");
    const c = main.querySelector(`[data-smoo="${CSS.escape(r.id)}"]`); if (c){ const b = c.getBoundingClientRect(); FX.burst(b.left + b.width / 2, b.top + 50, { n: 18, ring: true, speed: 4, gravity: .12, colors: Art.TY[L.info(L.card(r.id)).type].bits }); }
  }
  return { html, banner, paintCards, locked, visit, leave, yes, no, open, close, isOpen: () => !!cur, playAll(){ el.querySelector("[data-play]").click(); }, state: () => S && { done: S.done, act: S.act, n: S.acts.length, vessel, times, playing } };
})();
