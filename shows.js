window.LS_SHOWS = (() => {
  const S = Math.sin, P = Math.PI, fl = Math.floor, cl = (v, a, b) => Math.max(a == null ? 0 : a, Math.min(b == null ? 1 : b, v)), part = (k, a, b) => cl((k - a) / (b - a)), rnd = n => { const x = S(n * 127.1 + 11.7) * 43758.5; return x - fl(x); };
  const turned = (g, x, y, a, f) => { g.save(); g.translate(x, y); g.rotate(a); f(); g.restore(); };
  const disc = (r, c, x, y, q) => { for (let i = -q; i <= q; i++){ const w = Math.round(Math.sqrt(q * q - i * i)); r(c, x - w, y + i, w * 2 + 1, 1); } };
  return {
    spaghetti(r, k, ic, g){
      const n = part(k, .1, .8), a = k * 30; for (let y = 0; y < 5; y++) r(y ? "#ffffff" : "#d5dcd8", 6 + y * 2, 30 + y, 36 - y * 4, 1);
      for (let i = 0; i < 13 * (1 - n * .6); i++) for (let x = 0; x < 9; x++) r(i % 2 ? "#ffe08a" : "#f2c65a", 12 + i * 2 + S(x + i) * 2, 29 - S(x / 3 + i) * 3, 2, 1);
      const y = 22 - part(k, .75, .95) * 10; r("#8d9a94", 23, y - 26, 3, 20); r("#d5dcd8", 19, y - 7, 11, 2); for (let i = 0; i < 4; i++) r("#d5dcd8", 19 + i * 3, y - 5, 2, 9);
      for (let i = 0; i < 10 * n; i++){ const w = 5 + S(i / 10 * P) * 8 * n; for (let x = -w; x < w; x++) r((x + i * 3 + fl(a)) % 5 ? "#ffe08a" : "#d9a72f", 24.5 + x, y - 5 + i, 1, 1); } if (n > .3) for (let q = 0; q < 28 - y; q++) r("#f2c65a", 31 + S(q / 3 + a) * 2 * (1 - q / 30), y + q, 1, 1);
    },
    /* layer after layer drops on the pile */
    lasagne(r, k){
      const L = [["#e8b877",3],["#e0473a",3],["#fffaf0",2],["#f2c65a",3],["#e0473a",3],["#fffaf0",2],["#f2b632",3]]; let y = 32; r("#8d9a94", 5, 32, 38, 2);
      L.forEach(([c, h], i) => { const q = part(k, i * .1, i * .1 + .16); if (!q) return; y -= h; const Y = -4 + (y + 4) * q * q, sq = q === 1 && k < i * .1 + .22 ? 1 : 0; r(c, 9 - sq, Y + sq, 30 + sq * 2, h - sq); if (c === "#e0473a") for (let x = 0; x < 6; x++) r("#a92f28", 11 + x * 5, Y + 1, 2, 1); });
      if (k > .78) for (let i = 0; i < 3; i++) for (let j = 0; j < 7; j++){ const v = (k * 60 + j + i * 5) % 14; r("rgba(141,154,148," + (.6 - v / 24) + ")", 15 + i * 8 + S(v / 2 + i) * 2, 11 - v, 2, 1); }
    },
    /* a pan, two slices, fat that jumps */
    sizzle(r, k){
      const z = fl(S(k * 120) * 1.4), curl = part(k, .2, .8); r("#33201c", 4, 28, 32, 4); r("#5b6a62", 5, 27, 30, 1); r("#33201c", 36, 28, 11, 2);
      for (let j = 0; j < 2; j++) for (let x = 0; x < 24; x++){ const y = 23 - j * 5 + S(x / 3.2 + j * 2) * 2.6 * curl + (j ? z : -z) * .6; r("#a92f28", 8 + x, y, 1, 4); r(x % 7 < 2 ? "#fff0e8" : "#e0676a", 8 + x, y + 1, 1, 2); }
      for (let i = 0; i < 12; i++){ const q = (k * 3.2 + rnd(i)) % 1; r(i % 2 ? "#ffe08a" : "#f2b632", 8 + rnd(i + 3) * 24 + (rnd(i) - .5) * 14 * q, 23 - S(q * P) * (9 + rnd(i + 8) * 12), 1 + i % 2, 1 + i % 2); }
    },
    /* somebody lives in there */
    mouse(r, k){
      for (let y = 0; y < 20; y++) r(y < 2 ? "#ffe08a" : "#f2b632", 8 + Math.max(0, 14 - y * 2), 13 + y, 34 - Math.max(0, 14 - y * 2), 1); disc(r, "#c98a1a", 36, 27, 2); disc(r, "#c98a1a", 30, 17, 1); disc(r, "#7d4a2c", 19, 25, 6);
      const o = S(cl((k - .15) * 1.5) * P), X = 24 - o * 15, wig = fl(k * 30) % 2; if (o > .05){ const y = 26; disc(r, "#8d9a94", X, y, 4); disc(r, "#8d9a94", X - 1, y - 5, 2); disc(r, "#f3b3bd", X - 1, y - 5, 1); disc(r, "#8d9a94", X + 4, y - 4, 2); r("#33201c", X - 2, y - 1, 1, 2); r("#e0473a", X - 5, y + 1, 2, 1); r("#d5dcd8", X - 7, y + (wig ? 0 : 2), 3, 1); for (let x = X + 3; x < 21; x++) r("#8d9a94", x, y - 1, 1, 5); }
      if (k > .45 && k < .7){ r("#ffe08a", 3, 14, 1, 4); r("#ffe08a", 6, 11, 1, 4); }
    },
    /* one bite and it burns */
    fire(r, k, ic){
      const p = part(k, .1, .35), z = fl(S(k * 100) * 1.4); for (let i = 0; i < 20; i++){ const q = (k * 2.4 + rnd(i)) % 1, h = (1 - q) * p; r(q < .35 ? "#ffe08a" : q < .65 ? "#f2b632" : "#e0473a", 24 + (rnd(i + 5) - .5) * 34 * (1 - q * .6) - 2 * h, 32 - q * 32 * p, 5 * h + 1, 5 * h + 1); }
      ic("chilli", 12 + z * p, 9, 24); if (k > .7) for (let i = 0; i < 6; i++){ const v = part(k, .7, 1); r("rgba(141,154,148,.6)", 18 + i * 3 + S(v * 6 + i) * 3, 10 - v * 12 + i % 2 * 3, 3, 2); }
    },
    /* the mill turns, then ACHOO */
    sneeze(r, k, ic, g){
      const s = part(k, .62, .72); turned(g, 24, 17, s ? -.5 * (1 - part(k, .8, 1)) : S(k * 50) * .12, () => ic("pepper", -12, -14, 24)); for (let i = 0; i < 16; i++){ const q = (k * 2 + rnd(i)) % 1; if (!s) r("#33201c", 15 + rnd(i + 4) * 18, 25 + q * 8, 1, 1); }
      if (s) for (let i = 0; i < 26; i++){ const a = rnd(i) * 6.28, d = part(k, .62, .95) * (10 + rnd(i + 6) * 20); r(i % 3 ? "#33201c" : "#8d9a94", 24 + Math.cos(a) * d * 1.3, 18 + S(a) * d * .8, 2, 1); }
    },
    /* thrown, and it lands */
    tomato(r, k, ic){
      const q = part(k, 0, .32); if (q < 1){ ic("tomato", -14 + q * 26, 16 - S(q * P) * 14, 20 + q * 4); return; }
      const p = part(k, .32, .5), d = part(k, .5, 1); for (let i = 0; i < 9; i++){ const a = i * .7, R = p * (9 + rnd(i) * 7); disc(r, i % 3 ? "#e0473a" : "#a92f28", 24 + Math.cos(a) * R * 1.2, 15 + S(a) * R * .75, 3); } disc(r, "#e0473a", 24, 15, 9 * p); r("#ffe08a", 20, 12, 2, 1); r("#ffe08a", 27, 16, 2, 1); r("#ffe08a", 23, 19, 2, 1); r("#f7a39b", 19, 9, 5, 2);
      [[17, 14], [25, 19], [32, 11]].forEach(([x, l]) => { r("#e0473a", x, 18, 3, l * d); disc(r, "#e0473a", x + 1, 18 + l * d, 1); });
    },
    /* a small vampire turns around in the air */
    bat(r, k, ic){
      ic("garlic", 20, 8, 24); const q = part(k, .05, .45), back = part(k, .5, .9), x = back ? 11 - back * 24 : -10 + q * 21, y = 13 + S(k * 14) * 3 - back * 6, f = fl(k * 26) % 2;
      disc(r, "#4a2c5e", x, y, 3); r("#4a2c5e", x - 3, y - 5, 2, 3); r("#4a2c5e", x + 2, y - 5, 2, 3); for (const s of [-1, 1]){ r("#7b4b94", x + (s > 0 ? 3 : -8), y - (f ? 4 : 0), 6, 3); r("#7b4b94", x + (s > 0 ? 6 : -10), y - (f ? 6 : -2), 4, 3); } r("#ffe08a", x - 2, y - 1, 1, 1); r("#ffe08a", x + 2, y - 1, 1, 1); r("#ffffff", x - 1, y + 2, 1, 1); r("#ffffff", x + 1, y + 2, 1, 1);
      if (k > .42 && k < .62){ r("#e0473a", x + 8, y - 11, 2, 5); r("#e0473a", x + 8, y - 5, 2, 2); } for (let i = 0; i < 4; i++) if (k > .3){ const v = (k * 30 + i * 4) % 12; r("rgba(93,163,95,.55)", 24 + i * 5 + S(v + i) * 2, 8 - v, 2, 2); }
    },
    /* cut in two, and it rains */
    tears(r, k, ic, g){
      const o = part(k, .25, .4); [-1, 1].forEach(s => { g.save(); g.beginPath(); g.rect(24 + s * o * 7 + (s < 0 ? -20 : 0), 0, 20, 36); g.clip(); ic("onion", 12 + s * o * 7, 3, 24); g.restore(); }); if (k < .32) r("#d5dcd8", 23, -14 + k * 100, 2, 16);
      if (k > .4) for (const s of [-1, 1]) for (let i = 0; i < 5; i++){ const q = (k * 2.6 + i * .2) % 1; r("#4f9fd0", 24 + s * (8 + q * 12), 14 - S(q * P) * 8 + q * 18, 2, 3); r("#bfe4f5", 24 + s * (8 + q * 12), 14 - S(q * P) * 8 + q * 18, 1, 1); } if (k > .5) r("#4f9fd0", 24 - part(k, .5, 1) * 18, 32, part(k, .5, 1) * 36, 2);
    },
    /* the shell opens and shuts: it's talking */
    clack(r, k, ic, g){
      const o = Math.abs(S(k * P * 4)) * .6, half = (s, c, d) => turned(g, 12, 22, s * o * .8, () => { for (let y = 0; y < 8; y++){ const w = Math.round(Math.sqrt(1 - (y / 8) ** 2) * 13); r(d, 13 - w, s < 0 ? -y - 1 : y, w * 2, 1); if (y < 7) r(y % 3 ? c : "#6f84a8", 14 - w, s < 0 ? -y - 1 : y, w * 2 - 2, 1); } });
      if (o > .15){ r("#f08a2c", 20, 22 - o * 7, 13, o * 14); r("#ffe08a", 23, 22 - o * 5, 5, 2); } half(-1, "#3f5478", "#1d2740"); half(1, "#4d638a", "#1d2740");
      for (let i = 0; i < 2; i++) if (k > .2 + i * .3){ const q = part(k, .2 + i * .3, .6 + i * .3), x = 36 + q * 8, y = 14 - q * 14; if (q < 1){ r("#33201c", x, y, 1, 6); r("#33201c", x - 2, y + 5, 3, 2); r("#33201c", x, y, 3, 1); } }
    },
    /* somebody lights a candle inside */
    lantern(r, k, ic){
      const on = k > .35 && (k > .5 || fl(k * 60) % 2), c = on ? (fl(k * 24) % 3 ? "#ffe08a" : "#ffd34d") : "#7d3d12"; if (on) for (let i = 0; i < 8; i++){ const a = i * .785 + k; for (let d = 16; d < 21; d += 2) r("rgba(255,211,77,.6)", 24 + Math.cos(a) * d * 1.15, 20 + S(a) * d * .85, 2, 2); }
      ic("pumpkin", 10, 5, 28); if (k > .2){ for (let i = 0; i < 4; i++){ r(c, 17 - i * .5, 17 + i, 1 + i, 1); r(c, 29 - i * .5, 17 + i, 1 + i, 1); } r(c, 16, 24, 17, 2); r(c, 18, 26, 13, 2); r("#f08a2c", 20, 24, 2, 1); r("#f08a2c", 27, 26, 2, 2); }
    },
    /* paws dig, potatoes fly */
    dig(r, k, ic){
      for (let y = 0; y < 9; y++) r(y ? "#7d4a2c" : "#5da35f", 0, 27 + y, 48, 1); r("#5b3a29", 14, 27, 20 , 2 + part(k, .1, .8) * 6); for (let i = 0; i < 9; i++) r("#5b3a29", rnd(i) * 46, 30 + rnd(i + 4) * 5, 2, 1);
      for (let i = 0; i < 3; i++){ const q = part(k, .15 + i * .2, .5 + i * .2); if (q) ic("potato", 18 + (i - 1) * 17 * q - 1, 24 - S(q * P * .86) * (20 - i * 3), 13); } const p = fl(k * 22) % 2; [0, 1].forEach(i => { const u = p === i; r("#c9a26a", 18 + i * 7, u ? 20 : 25, 5, 8); r("#8a5a3c", 18 + i * 7, u ? 27 : 32, 5, 2); });
      for (let i = 0; i < 12; i++){ const q = (k * 3 + rnd(i)) % 1; r("#7d4a2c", 24 + (rnd(i + 2) - .5) * 40 * q, 27 - S(q * P) * 14, 2, 2); }
    },
    /* the dough lifts its lid */
    rise(r, k){
      const h = 3 + part(k, .1, .75) * 15 + (k > .75 ? S((k - .75) * 40) * 1.2 : 0); for (let y = 0; y < h; y++){ const w = 15 - (y / h) ** 3 * 7 + (h > 9 ? S(y / h * P) * 2 : 0); r(y > h - 2 ? "#fff3df" : "#f0dcb8", 24 - w, 24 - y, w * 2, 1); } for (let i = 0; i < 4; i++) disc(r, "#e0c795", 15 + i * 6, 20 - (h - 6) * rnd(i) * .7, 1);
      for (let y = 0; y < 10; y++) r(y < 2 ? "#bfe4f5" : y % 4 ? "#4f9fd0" : "#ffffff", 7 + y * .8, 23 + y, 34 - y * 1.6, 1); const t = 21 - h + (k < .1 ? 0 : 0); r("#e0473a", 10, t, 28, 2); r("#e0473a", 13, t - 2, 22, 2); r("#ffffff", 16, t - 1, 4, 1); r("#ffffff", 27, t, 4, 1);
    },
    /* down the hill it goes, bigger and bigger */
    meatball(r, k){
      for (let x = 0; x < 48; x++) r("#e8b877", x, 20 + x * .27, 1, 16); const q = part(k, .02, .85), R = 3 + q * 6, x = -4 + q * 42, y = 20 + x * .27 - R, a = q * 14; disc(r, "#6b3a26", x, y, R); disc(r, "#9c5a3a", x, y, R - 1); for (let i = 0; i < 5; i++) r(i % 2 ? "#c98d4e" : "#6b3a26", x + Math.cos(a + i * 1.25) * R * .6, y + S(a + i * 1.25) * R * .6, 2, 2);
      for (let i = 0; i < 5; i++) if (q < 1) r("rgba(141,154,148,.6)", x - R - 3 - i * 3, y - 3 + i % 3 * 3, 3, 1); if (q === 1) for (let i = 0; i < 6; i++) r("#e0473a", x + Math.cos(i) * (R + 3), y - 2 + S(i) * (R + 2), 2, 2);
    },
    /* poured, foams over, a drip runs down */
    foam(r, k){
      const h = part(k, .05, .6) * 20, f = part(k, .2, .8) * 8; r("#bfe4f5", 14, 8, 20, 24); r("#d9e8ee", 34, 13, 6, 3); r("#d9e8ee", 38, 13, 3, 12); r("#d9e8ee", 34, 24, 6, 3); r("#a8642c", 15, 31 - h, 18, h); r("#c9853a", 17, 31 - h, 3, h); for (let i = 0; i < 9; i++){ const q = (k * 2 + rnd(i)) % 1; if (q * 20 < h) r("#ffe08a", 17 + rnd(i + 3) * 14, 30 - q * 20, 1, 1); }
      for (let i = 0; i < 6; i++) if (f > 1) disc(r, i % 2 ? "#ffffff" : "#fff6e0", 15 + i * 3.6, 31 - h - f * .5 + S(i * 2 + k * 6), 1 + f * .4); const d = part(k, .65, .95) * 18; if (d){ r("#fff6e0", 12, 11, 3, d); disc(r, "#ffffff", 13, 11 + d, 1); } if (k < .5) r("#c9853a", 25, -2, 2, 32 - h);
    },
    /* pop, pop, pop out of the grass, and one looks at you */
    sprout(r, k){
      r("#5da35f", 0, 31, 48, 5); for (let i = 0; i < 16; i++) r("#2f6b3f", i * 3 + 1, 29 + i % 2, 1, 3); [[11, .05, 5, "#b57a4a"], [35, .22, 6, "#a92f28"], [23, .4, 9, "#7d4a2c"]].forEach(([x, t0, s, c], i) => { const q = part(k, t0, t0 + .22), o = q < 1 ? q * (1 + S(q * P) * .35) : 1; if (!q) return; const H = s * 2.1 * o; r("#f8ecd0", x - s / 3, 31 - H, s / 1.5, H); for (let y = 0; y < s; y++){ const w = Math.sqrt(1 - (1 - y / s) ** 2) * s * 1.35 * o; r(y === s - 1 ? "#33201c" : c, x - w, 31 - H - s + y + 2, w * 2, 1); } if (i === 1) for (let j = 0; j < 3; j++) r("#ffffff", x - 5 + j * 4, 31 - H - 3 + j % 2 * 2, 2, 2);
        if (i === 2 && k > .65 && fl(k * 24) % 9){ r("#33201c", x - 2, 31 - H * .55, 1, 2); r("#33201c", x + 2, 31 - H * .55, 1, 2); r("#33201c", x - 1, 31 - H * .3, 3, 1); } });
    },
    /* planted, and off to the clouds */
    beanstalk(r, k, ic){
      r("#7d4a2c", 0, 31, 48, 5); const h = part(k, .15, .8) * 34; if (k < .18) disc(r, "#a92f28", 24, 4 + k * 150, 2); for (let y = 0; y < h; y++){ const x = 24 + S(y / 4) * 4; r(y % 3 ? "#5da35f" : "#2f6b3f", x, 31 - y, 3, 1); if (y % 6 === 5 && h - y > 2){ const s = y % 12 === 5 ? 1 : -1, w = Math.min(8, h - y); r("#8cc63f", s > 0 ? x + 3 : x - w, 31 - y - 1, w, 2); r("#5da35f", s > 0 ? x + 4 : x - w + 1, 31 - y + 1, w - 2, 1); } }
      if (k > .6){ const c = part(k, .6, .8); [[10, 4], [36, 6]].forEach(([x, y], i) => { r("rgba(191,228,245,.9)", x - 7 * c, y, 14 * c, 3); r("rgba(191,228,245,.9)", x - 4 * c, y - 2, 8 * c, 2); }); }
    },
    /* a cluck, a jump and feathers everywhere */
    feathers(r, k){
      const j = Math.abs(S(k * P * 3)) * 6, y = 20 - j, f = fl(k * 24) % 2; disc(r, "#ffffff", 22, y, 8); disc(r, "#ffffff", 29, y - 8, 4); r("#e0473a", 28, y - 14, 2, 3); r("#e0473a", 31, y - 13, 2, 2); r("#f2b632", 33, y - 8, 4, 2); r("#e0473a", 32, y - 5, 2, 3); r("#33201c", 30, y - 9, 2, 2); r("#d5dcd8", 17, y + (f ? -6 : 0), 8, 4); r("#ffffff", 12, y - 6, 4, 5); r("#f2b632", 19, y + 8, 2, 4); r("#f2b632", 24, y + 8, 2, 4);
      if (k > .3 && fl(k * 9) % 2) r("#f2b632", 33, y - 5, 3, 1); for (let i = 0; i < 12; i++){ const q = cl(k * 1.5 - rnd(i) * .5); if (!q) continue; const x = 24 + (rnd(i + 3) - .5) * 60 * q + S(q * 9 + i) * 3, Y = 16 - S(q * 2) * 14 + q * q * 22; r(i % 2 ? "#ffffff" : "#d5dcd8", x, Y, 5, 1); r("#d5dcd8", x + 1, Y + 1, 3, 1); }
    },
    /* the string of sausages is a skipping rope */
    skip(r, k){
      const a = k * P * 6, up = S(a), j = Math.max(0, -Math.cos(a)) * 0 + Math.max(0, S(a - 1.6)) * 7; const rope = () => { for (let i = 0; i < 6; i++){ const u = (i + .5) / 6, x = 4 + u * 40, y = 18 + S(u * P) * up * 16; r("#7d4a2c", x - 4, y + 1, 1, 1); disc(r, "#8f3f4a", x, y, 2); r("#c96a7c", x - 3, y - 1, 6, 3); r("#f3b3bd", x - 2, y - 1, 2, 1); } };
      if (Math.cos(a) < 0) rope(); const y = 31 - j; r("#b57a4a", 19, y - 11, 11, 8); r("#b57a4a", 26, y - 17, 8, 8); r("#7d4a2c", 26, y - 16, 2, 7); r("#33201c", 31, y - 14, 1, 2); r("#33201c", 33, y - 12, 2, 2); r("#7d4a2c", 20, y - 3, 2, 3); r("#7d4a2c", 27, y - 3, 2, 3); r("#7d4a2c", 16, y - 14, 3, 4); if (Math.cos(a) >= 0) rope(); r("#d5dcd8", 0, 33, 48, 1);
    },
    /* turned out of its mould, it can't stop */
    wobble(r, k, ic, g){
      const l = part(k, .05, .3), w = k > .3 ? S((k - .3) * 45) * 4.5 * (1.15 - k) : 0; r("#d5dcd8", 6, 31, 36, 2); for (let y = 0; y < 18; y++){ const u = y / 18, W = 13 - u * u * 5; r(y % 5 === 4 ? "#c2343a" : "#e0575c", 24 - W + w * u, 30 - y, W * 2, 1); r("#f7a9ad", 24 - W + 2 + w * u, 30 - y, 2, 1); } r("#ffffff", 21 + w, 11, 6, 2); disc(r, "#a92f28", 24 + w * 1.1, 9, 2);
      if (l < 1){ const y = 10 - l * 30; for (let i = 0; i < 21; i++) r(i % 5 ? "#b9c4bf" : "#8d9a94", 24 - (9 + i * .3), y + i, 18 + i * .6, 1); }
    },
    /* a rabbit comes up behind the salad and helps itself */
    rabbit(r, k, ic){
      const o = S(cl(k * 1.15) * P), y = 34 - Math.min(1, o * 1.6) * 20, m = fl(k * 26) % 2, X = 17; r("#d5dcd8", X, y - 11, 4, 12); r("#f3b3bd", X + 1, y - 9, 2, 9); r("#d5dcd8", X + 9, y - 11 + (k > .5 && k < .7 ? 4 : 0), 4, 12); r("#f3b3bd", X + 10, y - 7, 2, 7); disc(r, "#d5dcd8", X + 6, y + 6, 8); r("#33201c", X + 2, y + 3, 2, 3); r("#33201c", X + 9, y + 3, 2, 3); r("#f3b3bd", X + 5, y + 7, 3, 2); r("#ffffff", X + 4, y + 9 + m, 5, 2);
      if (k > .4 && k < .85){ const b = part(k, .4, .85); r("#5da35f", X + 6, y + 10, 10 * (1 - b), 3); r("#8cc63f", X + 6, y + 10, 8 * (1 - b), 1); } ic("lettuce", 4 , 17, 20); ic("lettuce", 25, 16, 21); if (k > .4) for (let i = 0; i < 6; i++){ const q = (k * 2 + rnd(i)) % 1; r("#8cc63f", X + 6 + (rnd(i + 2) - .5) * 26 * q, y + 8 + q * 10, 2, 1); }
    },
    /* the bar snaps, squares scatter */
    chocbar(r, k, ic, g){
      const o = part(k, .3, .5), half = s => turned(g, 24 + s * (8 + o * 5), 17 + o * o * 6, s * o * .35, () => { for (let x = 0; x < 2; x++) for (let y = 0; y < 3; y++){ r("#5b3a29", -8 + x * 8, -12 + y * 8, 8, 8); r("#8a5a3c", -7 + x * 8, -11 + y * 8, 6, 6); r("#6b4028", -6 + x * 8, -10 + y * 8, 5, 5); } });
      half(-1); half(1); if (k > .3) for (let i = 0; i < 7; i++){ const q = part(k, .3, .95), x = 24 + (rnd(i) - .5) * 44 * q, y = 16 - S(q * P) * (8 + rnd(i + 9) * 8) + q * q * 15; r("#5b3a29", x, y, 4, 4); r("#8a5a3c", x + 1, y + 1, 2, 2); }
      if (k > .28 && k < .42) [[24,2],[20,5],[28,5]].forEach(([x, y]) => r("#ffe08a", x, y, 1, 3));
    },
    /* golden flakes fly off */
    painchoc(r, k, ic){
      const b = Math.abs(S(k * P * 4)) * 2; ic("painchoc", 12, 8 - b, 24);
      for (let i = 0; i < 14; i++){ const q = cl(k * 1.4 - rnd(i) * .5); if (!q) continue; r(i % 2 ? "#ffe08a" : "#b57a4a", 24 + (rnd(i + 3) - .5) * 52 * q, 16 - S(q * 2.4) * 12 + q * q * 18 + S(q * 9 + i), 3, 1); }
    },
    /* slurped empty until it crumples */
    juicebox(r, k){
      const e = part(k, .1, .75), c = part(k, .7, .85), w = 16 - S(e * P) * 1 - c * 5, x = 24 - w / 2, y = 10 + c * 4, h = 22 - c * 4, z = c ? fl(S(k * 90) * 1.5) : 0;
      r("#e0473a", 27 + z, y - 8, 2, 9); r("#e0473a", 28 + z, y - 8, 6, 2); r("#33201c", x - 1 + z, y - 1, w + 2, h + 2); r("#5da35f", x + z, y, w, h); r("#c6e88a", x + z, y, w, 3); r("#f8ecd0", x + 2 + z, y + 6, w - 4, h - 10);
      const L = (h - 12) * (1 - e); r("#f2b632", x + 3 + z, y + h - 5 - L, w - 6, L); if (e < 1) r("#ffe08a", 28 + z, y - 7 + fl(k * 40) % 6, 1, 2); if (c) { r("#2f6b3f", x + 2 + z, y + 8, w - 5, 1); r("#2f6b3f", x + 3 + z, y + 13, w - 5, 1); }
    },
    /* a red splash and a sour little face */
    cranberry(r, k){
      const q = part(k, .05, .45), sour = k > .4, z = sour && k < .8 ? fl(S(k * 110) * 1.5) : 0;
      for (let i = 0; i < 16; i++){ const a = rnd(i) * 6.28, d = q * (12 + rnd(i + 5) * 12); r(i % 3 ? "#c2243c" : "#f3b3bd", 24 + Math.cos(a) * d * 1.2, 17 + S(a) * d * .8 + q * q * 3, 3, 3); }
      disc(r, "#8f1a2e", 24 + z, 18, 11); disc(r, "#c2243c", 24 + z, 18, 10); r("#f3b3bd", 18 + z, 11, 4, 2); r("#2f6b3f", 22 + z, 6, 4, 3);
      if (sour){ [[16, 1], [28, -1]].forEach(([x, q]) => { for (let i = 0; i < 5; i++) r("#33201c", x + (q > 0 ? 2 - Math.abs(i - 2) : Math.abs(i - 2)) * 1.5 + z, 14 + i, 2, 1); }); r("#33201c", 22 + z, 23, 5, 1); r("#33201c", 21 + z, 24, 1, 1); r("#33201c", 27 + z, 24, 1, 1); r("#f3b3bd", 15 + z, 21, 3, 2); r("#f3b3bd", 31 + z, 21, 3, 2); }
      else { r("#33201c", 19, 16, 2, 3); r("#33201c", 27, 16, 2, 3); r("#33201c", 22, 23, 4, 1); }
    },
    /* the whisk spins, a peak grows and tips over */
    cream(r, k, ic, g){
      const up = part(k, .1, .65), tip = part(k, .7, .95), h = 3 + up * 13;
      for (let y = 0; y < h; y++){ const w = (1 - y / h) * 17 + 2; r(y % 4 ? "#ffffff" : "#e9e0cc", 24 - w / 2 + (y / h) ** 2 * tip * 9, 21 - y + (y / h) ** 2 * tip * 5, w, 1); }
      r("#33201c", 10, 20, 28, 2); for (let y = 0; y < 10; y++) r(y > 7 ? "#4f9fd0" : "#bfe4f5", 11 + y * .7, 22 + y, 26 - y * 1.4, 1);
      if (k < .7) turned(g, 24 + S(k * 60) * 8, 14 - up * 5, S(k * 60) * .25, () => { r("#7d4a2c", -1, -16, 3, 8); r("#8d9a94", -3, -8, 1, 10); r("#d5dcd8", 0, -8, 1, 11); r("#8d9a94", 3, -8, 1, 10); r("#8d9a94", -2, 2, 5, 1); });
    },
    /* a string of cheese, and snap */
    mozza(r, k){
      const s = k < .6 ? part(k, .05, .55) : Math.max(0, S((k - .6) * 26) * .25 * (1 - k) * 2), d = 6 + s * 12, y = 16;
      if (k < .6) for (let x = 24 - d; x < 24 + d; x++){ const u = Math.abs(x - 24) / d; r("#fffdf5", x, y - 1 + (1 - u * u) * s * 7, 1, 2 + u * u * 7); r("#d5dcd8", x, y + 1 + (1 - u * u) * s * 7 + u * u * 7, 1, 1); }
      [-1, 1].forEach(q => { disc(r, "#b9c4bf", 24 + q * d, y, 8); disc(r, "#fffdf5", 24 + q * d, y, 7); r("#ffffff", 21 + q * d, y - 5, 4, 2); }); if (k > .58 && k < .75) for (let i = 0; i < 6; i++) r("#f2b632", 24 + Math.cos(i) * 14 * (k - .5) * 5, y + S(i) * 12 * (k - .5) * 5, 2, 2);
    },
    /* thin slices float down like ribbons */
    ham(r, k){
      for (let i = 0; i < 4; i++){ const q = cl(k * 1.6 + .12 - i * .16), y = -8 + q * (37 - i * 4), sw = S(q * 9 + i) * 7 * (1 - q); if (!q) continue; for (let x = 0; x < 24; x++){ const w = S(x / 3 + q * 8 + i) * 2 * (1.2 - q); r("#f8ecd0", 12 + x + sw, y + w - 1, 1, 1); r(x % 6 < 2 ? "#f3b3bd" : "#d9707f", 12 + x + sw, y + w, 1, 3); } }
    },
    /* slices roll by like coins */
    salami(r, k){
      r("#d5dcd8", 2, 33, 44, 1); for (let i = 0; i < 3; i++){ const q = k * 1.5 - i * .22, x = -10 + q * 62, a = x / 8; if (x < -9 || x > 58) continue; disc(r, "#7a221d", x, 24, 8); disc(r, "#c4483f", x, 24, 7); for (let j = 0; j < 6; j++) r("#f8ecd0", x + Math.cos(a + j * 1.05) * (j % 2 ? 5 : 2.5), 24 + S(a + j * 1.05) * (j % 2 ? 5 : 2.5), 2, 2); r("#e9e0cc", x - 13, 30 + i % 2, 4, 1); }
    },
    /* dealt like a hand of cards */
    coppa(r, k, ic, g){
      const o = part(k, .1, .5), back = part(k, .8, 1); for (let i = 0; i < 5; i++) turned(g, 24, 38, (i - 2) * .36 * o * (1 - back), () => { r("#33201c", -6, -32, 13, 18); r("#fffaf0", -5, -31, 11, 16); disc(r, "#a92f28", 0, -23, 4); r("#f8ecd0", -2, -25, 2, 2); r("#f8ecd0", 1, -22, 2, 1); r("#e0473a", -4, -30, 2, 2); r("#e0473a", 3, -17, 2, 2); });
    },
    /* one slow drip */
    brie(r, k, ic){
      const d = part(k, .1, .7) * 14, f = part(k, .7, .9); r("#7d4a2c", 5, 18, 34, 2); r("#b57a4a", 5, 17, 34, 1); ic("brie", 10, -5, 24); r("#ffe08a", 29, 17, 5, Math.max(1, d * (1 - f))); if (f < 1) disc(r, "#ffe08a", 31, 18 + d * (1 - f) + f * f * 14, 2); if (f >= 1){ r("#ffe08a", 25, 32, 13, 2); r("#fff3cf", 27, 32, 4, 1); }
    },
    /* pressed flat, it puffs back up */
    brioche(r, k, ic, g){
      const q = k < .3 ? 1 - part(k, .1, .3) * .5 : 1 + S((k - .3) * 24) * .22 * (1 - k); g.save(); g.translate(24, 32); g.scale(2 - q, q); ic("brioche", -13, -26, 26); g.restore();
      if (k > .28 && k < .7) for (let i = 0; i < 6; i++){ const p = part(k, .28, .7); r("#e9e0cc", 24 + (i < 3 ? -1 : 1) * (13 + p * 8), 30 - i % 3 * 5 * p, 3, 2); }
    },
    /* steam rises, pearl sugar crackles */
    waffle(r, k, ic){
      ic("waffle", 12, 10, 24); for (let i = 0; i < 3; i++) for (let y = 0; y < 9; y++){ const v = (k * 40 + y + i * 5) % 16; r("rgba(141,154,148," + (.6 - v / 28) + ")", 16 + i * 7 + S(v / 2 + i) * 2, 12 - v, 2, 1); }
      for (let i = 0; i < 9; i++) if ((fl(k * 22) + i * 3) % 7 < 2){ const x = 13 + rnd(i) * 21, y = 12 + rnd(i + 7) * 19; r("#ffffff", x - 1, y, 3, 1); r("#ffffff", x, y - 1, 1, 3); }
    },
    /* wobble, crack, and somebody looks out */
    egg(r, k, ic, g){
      const w = k < .4 ? S(k * 55) * .16 : 0, o = part(k, .45, .6), shell = (a, b, dy) => { for (let y = a; y < b; y++){ const u = (y + 13) / 26, h = Math.round(Math.sqrt(Math.max(0, 1 - (u * 2 - 1) ** 2)) * (8 + u * 2)); r("#c9a26a", -h - 1, y + dy, h * 2 + 2, 1); r(y < -5 ? "#fff8e6" : "#f3dfb6", -h, y + dy, h * 2, 1); } };
      turned(g, 24, 32, w, () => { g.translate(0, -13); if (o) { const y = 2 - S(o * P / 2) * 7; disc(r, "#ffd34d", 0, y, 6); r("#33201c", -3, y - 2, 1, 2); r("#33201c", 3, y - 2, 1, 2); if (fl(k * 14) % 6 === 0) r("#ffd34d", -3, y - 2, 7, 1); r("#f08a2c", -1, y, 3, 2); r("#ffe08a", -1, y - 8, 1, 2); r("#ffe08a", 1, y - 8, 1, 2); } shell(0, 13, 0); shell(-13, 0, -o * 13); if (k > .25) for (let x = -8; x < 9; x += 2) r("#7d4a2c", x, (x / 2 % 2 ? 0 : -1), 2, 1); });
    },
    /* sweet snow, it piles up */
    sugar(r, k){
      for (let i = 0; i < 40; i++){ const q = (k * 1.6 + rnd(i)) % 1.3; if (q < 1 && k * 1.6 > rnd(i) * .5) r(i % 4 ? "#ffffff" : "#bfe4f5", 6 + rnd(i + 40) * 36 + S(q * 7 + i) * 2, q * 32, i % 5 ? 1 : 2, i % 5 ? 1 : 2); }
      const h = part(k, .1, .9) * 11; for (let y = 0; y < h; y++) r(y % 3 ? "#ffffff" : "#e3edf2", 24 - (1 - y / 13) * 19, 33 - y, (1 - y / 13) * 38, 1); for (let i = 0; i < 4; i++) if (fl(k * 16 + i) % 4 === 0){ const x = 12 + i * 8, y = 28 - i % 2 * 5; r("#4f9fd0", x - 2, y, 5, 1); r("#4f9fd0", x, y - 2, 1, 5); }
    },
    /* up and down the grater */
    parmesan(r, k, ic, g){
      const y = 9 + S(k * 34) * 6, n = Math.min(16, k * 20); turned(g, 21, 18, .12, () => { r("#5b6a62", -6, -17, 11, 32); r("#d5dcd8", -5, -13, 9, 27); r("#33201c", -4, -20, 7, 4); for (let i = 0; i < 18; i++) r("#7a8781", -4 + i % 3 * 3 + (fl(i / 3) % 2), -11 + fl(i / 3) * 4, 1, 2); });
      ic("parmesan", 25, y - 4, 14); for (let i = 0; i < 12; i++){ const q = (k * 3 + rnd(i)) % 1; r(i % 2 ? "#ffe08a" : "#fff3cf", 22 + rnd(i + 3) * 10, 18 + q * 14, 2, 1); } for (let i = 0; i < n; i++) r(i % 3 ? "#ffe08a" : "#f2b632", 16 + (i * 7) % 20, 33 - fl(i / 8), 3, 1);
    },
    /* it sprouts leaf by leaf, one floats off */
    basil(r, k){
      r("#33201c", 15, 23, 18, 2); r("#f08a2c", 14, 21, 20, 3); for (let y = 0; y < 9; y++) r(y < 1 ? "#c4621a" : "#e07a24", 16 + y * .4, 24 + y, 16 - y * .8, 1); const up = part(k, 0, .5) * 14; r("#2f6b3f", 24, 21 - up, 1, up);
      [[0,0],[-7,3],[6,4],[-5,9],[7,10],[-9,14],[1,15],[9,16]].forEach(([x, y], i) => { const s = part(k, .1 + i * .06, .25 + i * .06), fly = i === 7 ? part(k, .7, 1) : 0; if (!s) return; const w = 9 * s, X = 24 + x + fly * 9, Y = 20 - y + (fly ? fly * 22 + S(fly * 9) * 3 : 0); r("#2f6b3f", X - w / 2, Y - 2 * s, w, 4 * s + 1); r("#5da35f", X - w / 2 + 1, Y - 3 * s, w - 2, 5 * s); r("#8cc63f", X - 1, Y - 2 * s, 2, 2 * s); });
    }
  };
})();
