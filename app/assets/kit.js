"use strict";
window.Kit = (() => {
  const check = `<svg viewBox="0 0 24 24"><use href="#i-check"/></svg>`;
  const tile = o => `<button type="button" class="scard${o.done ? " done" : ""}" ${o.attr} style="--i:${Math.min(o.i || 0, 7)}">
      <canvas width="84" height="66" ${o.canvas} aria-hidden="true"></canvas>${o.on ? `<span class="on">✓ ${esc(o.on)}</span>` : ""}${o.done ? `<span class="stamp">${esc(line("stamp"))}</span>` : ""}
      <b>${esc(o.title)}</b><small>${esc(o.sub || "")}</small>${o.warn ? `<small class="warn">⚠ ${esc(o.warn)}</small>` : ""}
      ${o.got && o.got.t ? `<span class="sgot${o.got.d === o.got.t ? " ok" : ""}"><i style="width:${o.got.d / o.got.t * 100}%"></i><em>${o.got.d === o.got.t ? "✓ " : ""}${esc(t("smGot", o.got))}</em></span>` : o.times ? `<small>${esc(t("smTimes", { n: o.times }))}</small>` : ""}</button>`;
  const banner = o => `<button type="button" class="sbanner" ${o.attr}><canvas width="84" height="66" ${o.canvas} aria-hidden="true"></canvas><span><b>${esc(o.title)}</b><small>${esc(o.sub)}</small></span><i aria-hidden="true">›</i></button>`;
  const picked = text => `<div class="spick"><span>✓ ${esc(text)}</span><button type="button" class="btn primary" data-golist>${esc(t("smGo"))}</button></div>`;
  const seg = (on, attr, a, b) => `<button type="button" ${attr} aria-pressed="${on}"${on ? ` class="on"` : ""}><b>${esc(a)}</b><small>${esc(b)}</small></button>`;
  const many = o => `<div class="many"><span>${esc(o.label)}</span><button type="button" data-less aria-label="${esc(t("smLess"))}"${o.n <= o.min ? " disabled" : ""}>−</button><b aria-live="polite">${o.show == null ? o.n : o.show}</b><button type="button" data-more aria-label="${esc(t("smMoreBtn"))}"${o.n >= o.max ? " disabled" : ""}>+</button></div>`;
  const rows = L => `<ul class="lprev">${L.map(p => `<li>${pixTag("i:" + p.icon)}<span>${esc(p.name)}${p.small ? `<small>${esc(p.small)}</small>` : ""}</span><b>${esc(p.qty || "")}</b>${p.tick == null ? "" : `<span class="got${p.tick ? " ok" : ""}" role="img" aria-label="${esc(t(p.tick ? "bought" : "notBought"))}">${check}</span>`}</li>`).join("")}</ul>`;
  const buy = o => `<section class="lbuy"><h3>${esc(o.title || t("smBuy"))}</h3>${o.note ? `<p>${esc(o.note)}</p>` : ""}${o.top || ""}${rows(o.rows)}${o.on ? `<p class="lin">✓ ${esc(t("smInLib", { n: o.on }))}</p>` : ""}
          ${o.fixed ? "" : `<div class="btns">${o.on ? `<button type="button" class="btn danger" data-off>${esc(t("smTakeOff"))}</button>` : ""}<button type="button" class="btn primary" data-put>${esc(t(o.on ? "smUpdate" : "smAdd"))}</button></div>`}</section>`;
  const filters = (on, attr) => `<div class="dfil" role="group">${["all", "it", "be", "nl", "world"].map(f => `<button type="button" ${attr}="${f}" aria-pressed="${on === f}" class="${on === f ? "on" : ""}">${esc(t("lc_" + f))}</button>`).join("")}</div>`;
  return { check, tile, banner, picked, seg, many, rows, buy, filters };
})();
