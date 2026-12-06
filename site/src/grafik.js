/* Charts in plain SVG, no library: a line chart, a bar chart (plain or stacked), small multiples and a tiny sparkline.
   Every chart fits its container, redraws when the container changes width, can be read by finger or mouse
   (crosshair + tooltip) and carries its numbers as a table. Colours come only from CSS variables (--gr-1.. --gr-izgara).
   The pure helpers (eksenAdim, tarihTikleri, ...) do not touch the page, so tests can import this file in node. */

import { t, sayi as sy, tarih as td } from './dil.js';

const yaz = (n) => sy(Math.round(n * 10) / 10, { maximumFractionDigits: 1 });
const nf = (n, o) => (o === 0 ? String(Math.round(n)) : yaz(n));
const GUN = 86400000;
const tar = (x, uzun) => td(new Date(x), uzun ? { day: 'numeric', month: 'long', year: 'numeric' } : { day: 'numeric', month: 'short' });
const tarAy = (x) => td(new Date(x), { month: 'short', year: '2-digit' });
const kc = (x) => String(x).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');

/* ---------------------------------------------------------------- pure helpers */
/* a round step for about `n` ticks over [min, max]: { a, u, adim, tikler } with a <= min and u >= max */
export function eksenAdim(min, max, n = 4) {
  if (!(max > min)) {
    const p = Math.max(Math.abs(max) * 0.1, 1);
    min -= p;
    max += p;
  }
  const ham = (max - min) / Math.max(1, n);
  const us = Math.pow(10, Math.floor(Math.log10(ham)));
  const adim = [1, 2, 2.5, 5, 10].map((c) => c * us).find((c) => c >= ham * 0.999) || us * 10;
  const a = Math.floor(min / adim + 1e-9) * adim;
  const u = Math.ceil(max / adim - 1e-9) * adim;
  const tikler = [];
  for (let v = a; v <= u + adim * 1e-6; v += adim) tikler.push(Math.round(v * 1e6) / 1e6);
  return { a: tikler[0], u: tikler[tikler.length - 1], adim, tikler };
}
/* `n` day ticks spread evenly from t0 to t1 (day starts); one tick when there is no span */
export function tarihTikleri(t0, t1, n) {
  const g = (t) => new Date(t).setHours(0, 0, 0, 0);
  if (!(t1 > t0) || n < 2) return [g(t0)];
  const r = [];
  for (let i = 0; i < n; i++) r.push(g(t0 + ((t1 - t0) * i) / (n - 1)));
  return [...new Set(r)];
}

/* ---------------------------------------------------------------- shared parts */
const ipucuKapat = () => {
  if (typeof document === 'undefined') return;
  for (const y of document.querySelectorAll('.gc-ip:not([hidden])')) y.hidden = true;
  for (const y of document.querySelectorAll('.gc-im:not([hidden])')) y.setAttribute('hidden', '');
};
if (typeof document !== 'undefined') document.addEventListener('pointerdown', (e) => !e.target.closest?.('.gc-ic') && ipucuKapat());

function anahtar(l) {
  return l.length ? `<p class="gc-an">${l.map((x) => `<span><i class="gc-sw ${x.tip || 'kare'}" style="--r:${x.renk}"></i>${kc(x.ad)}</span>`).join('')}</p>` : '';
}
function tabloHtml(bas, satir) {
  return `<details class="gc-tablo"><summary>${t('Tablo olarak gör')}</summary><div class="tablo-k"><table><thead><tr>${bas.map((b) => `<th>${kc(b)}</th>`).join('')}</tr></thead><tbody>${satir.map((s) => `<tr>${s.map((c, i) => (i ? `<td class="say">${c}</td>` : `<th scope="row">${c}</th>`)).join('')}</tr>`).join('')}</tbody></table></div></details>`;
}
/* puts the chart frame into `yer` and draws it at the container's width, again whenever that changes */
function kur(yer, ciz, ek = '') {
  yer.classList.add('gc');
  yer.innerHTML = `<div class="gc-ic"></div>${ek}`;
  const ic = yer.firstElementChild;
  let sw = 0;
  const yap = () => {
    const w = Math.max(220, Math.round(ic.clientWidth));
    sw = w;
    ciz(ic, w);
  };
  yap();
  if (typeof ResizeObserver !== 'undefined')
    new ResizeObserver(() => {
      const w = Math.round(ic.clientWidth);
      if (ic.isConnected && w > 0 && Math.max(220, w) !== sw) yap();
    }).observe(ic);
}
function bos(yer, metin) {
  yer.classList.add('gc');
  yer.innerHTML = `<p class="gc-bos">${metin}</p>`;
}
/* crosshair + tooltip: `poz` are the x of each choice, `goster(i)` gives { html, y } (y of the mark) */
function bagla(ic, w, h, ust, alt, poz, goster) {
  const svg = ic.querySelector('svg');
  const im = svg.querySelector('.gc-im');
  const ip = ic.querySelector('.gc-ip');
  const bak = (e) => {
    const r = svg.getBoundingClientRect();
    const mx = ((e.clientX - r.left) / r.width) * w;
    let i = 0;
    for (let j = 1; j < poz.length; j++) if (Math.abs(poz[j] - mx) < Math.abs(poz[i] - mx)) i = j;
    const g = goster(i);
    ipucuKapat();
    im.removeAttribute('hidden');
    im.querySelector('path').setAttribute('d', `M${poz[i]} ${ust}V${h - alt}`);
    const c = im.querySelector('circle');
    if (g.y == null) c.setAttribute('hidden', '');
    else {
      c.removeAttribute('hidden');
      c.setAttribute('cx', poz[i]);
      c.setAttribute('cy', g.y);
    }
    ip.innerHTML = g.html;
    ip.hidden = false;
    const px = (poz[i] / w) * r.width;
    ip.style.left = Math.max(0, Math.min(r.width - ip.offsetWidth, px - ip.offsetWidth / 2)) + 'px';
  };
  svg.addEventListener('pointerdown', bak);
  svg.addEventListener('pointermove', bak);
  svg.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && ipucuKapat());
}

/* ---------------------------------------------------------------- line chart */
/* o: { pts: [{t, v, ek?}], birim, ad, ma?: [{t, v}], maAd?, hedef?: {v, ad}, rekor?: Set of indexes, ondalik?, mini?, tabloYok?, bos? } */
export function cizgiGrafik(yer, o) {
  const p = o.pts || [];
  if (p.length < 2) return bos(yer, o.bos || t('İki kayıttan sonra çizgi burada görünür.'));
  const mini = !!o.mini;
  const h = o.h || (mini ? 92 : 210);
  const rk = o.rekor || new Set();
  const anah = [];
  if (o.ma) anah.push({ renk: 'var(--gr-2)', ad: o.maAd || t('Ortalama'), tip: 'cizgi' });
  if (o.hedef) anah.push({ renk: 'var(--gr-hedef)', ad: o.hedef.ad, tip: 'kesik' });
  if (rk.size) anah.push({ renk: 'var(--gr-rekor)', ad: t('Rekor'), tip: 'nokta' });
  const tab = o.tabloYok ? '' : tabloHtml([t('Tarih'), t('Değer ({u})', { u: o.birim }), ...(o.ma ? [o.maAd || t('Ortalama')] : [])], p.map((x, i) => [tar(x.t, true), `${nf(x.v, o.ondalik)}${x.ek ? ` · ${kc(x.ek)}` : ''}${rk.has(i) ? ' · ' + t('rekor') : ''}`, ...(o.ma ? [nf(o.ma[i].v, o.ondalik)] : [])]));
  kur(yer, (ic, w) => {
    const [sol, sag, ust, alt] = mini ? [8, 10, 14, 20] : [42, 18, 20, 26];
    const tum = p.map((x) => x.v).concat(o.ma ? o.ma.map((x) => x.v) : [], o.hedef ? [o.hedef.v] : []);
    const e = eksenAdim(Math.min(...tum), Math.max(...tum), mini ? 2 : h > 150 ? 4 : 3);
    const [t0, t1] = [p[0].t, p[p.length - 1].t];
    const x = (t) => sol + ((t - t0) / (t1 - t0 || 1)) * (w - sol - sag);
    const y = (v) => ust + (1 - (v - e.a) / (e.u - e.a)) * (h - ust - alt);
    const nt = Math.max(2, Math.min(5, Math.floor((w - sol - sag) / 84) + 1));
    const tk = mini ? [t0, t1] : tarihTikleri(t0, t1, nt);
    const yil = t1 - t0 > 300 * GUN;
    const yol = (l) => `M${l.map((q) => `${x(q.t).toFixed(1)} ${y(q.v).toFixed(1)}`).join('L')}`;
    const son = p[p.length - 1];
    const yy = y(son.v);
    const etY = yy - 12 < 10 ? yy + 20 : yy - 12;
    const kucukSay = p.length <= 40;
    const nok = p.map((q, i) => ({ q, i })).filter(({ i }) => kucukSay || i === p.length - 1 || rk.has(i));
    ic.innerHTML = `<svg width="100%" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${kc(o.ad || '')}: ${t('{n} kayıt, {a} {u} ile başladı, {b} {u} oldu', { n: p.length, a: nf(p[0].v, o.ondalik), b: nf(son.v, o.ondalik), u: o.birim })}${rk.size ? t(', {n} rekor', { n: rk.size }) : ''}">
      ${mini ? `<path class="gc-iz" d="M${sol} ${h - alt}H${w - sag}"/>` : e.tikler.map((v) => `<path class="gc-iz" d="M${sol} ${y(v).toFixed(1)}H${w - sag}"/><text class="gc-et" x="${sol - 8}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end">${nf(v, o.ondalik)}</text>`).join('')}
      ${tk.map((t, i) => `<text class="gc-et" x="${x(t).toFixed(1)}" y="${h - 6}" text-anchor="${i === 0 ? 'start' : i === tk.length - 1 ? 'end' : 'middle'}">${yil ? tarAy(t) : tar(t)}</text>`).join('')}
      ${o.hedef ? `<path class="gc-hedef" d="M${sol} ${y(o.hedef.v).toFixed(1)}H${w - sag}"/>${mini ? '' : `<text class="gc-et gc-halo" x="${w - sag}" y="${(y(o.hedef.v) - 5).toFixed(1)}" text-anchor="end">${kc(o.hedef.ad)} ${nf(o.hedef.v, o.ondalik)}</text>`}` : ''}
      <path class="gc-ck${o.ma ? ' soluk' : ''}" d="${yol(p)}"/>
      ${o.ma ? `<path class="gc-ck ma" d="${yol(o.ma)}"/>` : ''}
      ${nok.map(({ q, i }) => `<circle class="gc-nk${rk.has(i) ? ' rk' : ''}${o.ma ? ' soluk' : ''}" cx="${x(q.t).toFixed(1)}" cy="${y(q.v).toFixed(1)}" r="${rk.has(i) ? 6 : 4.5}"/>`).join('')}
      <text class="gc-son gc-halo" x="${Math.min(w - sag, x(son.t)).toFixed(1)}" y="${etY.toFixed(1)}" text-anchor="end">${nf(son.v, o.ondalik)} ${o.birim}</text>
      <g class="gc-im" hidden><path/><circle r="7"/></g>
      <rect class="gc-hit" x="0" y="0" width="${w}" height="${h}"/></svg><div class="gc-ip" hidden></div>`;
    bagla(ic, w, h, ust - 6, alt, p.map((q) => x(q.t)), (i) => {
      const q = p[i];
      return { y: y(q.v), html: `<b>${nf(q.v, o.ondalik)} ${o.birim}</b>${q.ek ? `<span>${kc(q.ek)}</span>` : ''}${o.ma ? `<span>${t('Ortalama')} ${nf(o.ma[i].v, o.ondalik)}</span>` : ''}${rk.has(i) ? `<span>${t('Rekor')}</span>` : ''}<span>${tar(q.t, true)}</span>` };
    });
  }, anahtar(anah) + tab);
}

/* ---------------------------------------------------------------- bar chart */
/* o: { bars: [{ etiket, uzun?, seri: [v, ...] }], seriler: [{ ad }], birim, ad, hedef?: {v, ad}, sonKismi?, ondalik?, bos?, renk? }
   renk: one CSS colour for plain bars (default --gr-1), e.g. where red would read as a warning
   one series = plain bars, two or more = stacked (a legend above 4 series, direct labels up to 4) */
export function cubukGrafik(yer, o) {
  const b = o.bars || [];
  const sr = o.seriler || [{ ad: o.ad }];
  const top = (q) => q.seri.reduce((a, v) => a + v, 0);
  if (!b.some((q) => top(q) > 0)) return bos(yer, o.bos || t('İlk kayıttan sonra haftalık çubuklar burada görünür.'));
  const cok = sr.length > 1;
  const dogrudan = cok && sr.length <= 4;
  const anah = [];
  if (cok && !dogrudan) sr.forEach((s, i) => anah.push({ renk: `var(--gr-${i + 1})`, ad: s.ad }));
  if (o.hedef) anah.push({ renk: 'var(--gr-hedef)', ad: `${o.hedef.ad}: ${nf(o.hedef.v, o.ondalik)} ${o.birim}`, tip: 'kesik' });
  const tab = tabloHtml([t('Hafta'), ...(cok ? [...sr.map((s) => s.ad), t('Toplam')] : [`${sr[0].ad || t('Değer')} (${o.birim})`])], b.map((q) => [kc(q.uzun || q.etiket), ...(cok ? [...q.seri.map((v) => nf(v, o.ondalik)), nf(top(q), o.ondalik)] : [nf(q.seri[0], o.ondalik)])]));
  kur(yer, (ic, w) => {
    const h = o.h || 200;
    const [sol, sag, ust, alt] = [38, dogrudan ? 70 : 12, 22, 26];
    const en = Math.max(...b.map(top), o.hedef ? o.hedef.v : 0);
    const e = eksenAdim(0, en * 1.05, 4);
    const y = (v) => ust + (1 - v / e.u) * (h - ust - alt);
    const slot = (w - sol - sag) / b.length;
    const gen = Math.max(4, Math.min(56, slot - 2));
    const bx = (i) => sol + slot * i + (slot - gen) / 2;
    const adim = Math.max(1, Math.ceil(54 / slot));
    const dilim = (x0, yu, gn, yk, r) => {
      const rr = Math.min(r, gn / 2, yk);
      return rr > 0.5 ? `M${x0} ${yu + yk}V${yu + rr}A${rr} ${rr} 0 0 1 ${x0 + rr} ${yu}H${x0 + gn - rr}A${rr} ${rr} 0 0 1 ${x0 + gn} ${yu + rr}V${yu + yk}Z` : `M${x0} ${yu + yk}V${yu}H${x0 + gn}V${yu + yk}Z`;
    };
    let g = '';
    b.forEach((q, i) => {
      let alta = 0;
      const dolu = q.seri.map((v, k) => [v, k]).filter(([v]) => v > 0);
      const sonK = dolu.length ? dolu[dolu.length - 1][1] : -1;
      q.seri.forEach((v, k) => {
        if (v <= 0) return;
        const yk = y(alta) - y(alta + v);
        const yu = y(alta + v);
        g += `<path class="gc-cb${o.sonKismi && i === b.length - 1 ? ' kismi' : ''}" style="--r:${cok ? `var(--gr-${k + 1})` : o.renk || 'var(--gr-1)'}" d="${dilim(bx(i), yu, gen, yk, k === sonK ? 4 : 0)}"/>`;
        alta += v;
      });
      if (slot >= (cok ? 48 : 24) && top(q) > 0) g += `<text class="gc-et gc-halo" x="${(bx(i) + gen / 2).toFixed(1)}" y="${(y(top(q)) - 5).toFixed(1)}" text-anchor="middle">${nf(top(q), o.ondalik)}</text>`;
    });
    if (dogrudan) {
      const q = b[b.length - 1];
      let alta = 0;
      q.seri.forEach((v, k) => {
        if (v > 0) g += `<text class="gc-et" x="${(bx(b.length - 1) + gen + 6).toFixed(1)}" y="${(y(alta + v / 2) + 4).toFixed(1)}" style="fill:var(--yazi)">${kc(sr[k].ad)}</text>`;
        alta += v;
      });
    }
    const hy = o.hedef ? y(o.hedef.v) : 0;
    ic.innerHTML = `<svg width="100%" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${kc(o.ad || '')}: ${t('son {n} hafta, en çok {a} {u}, bu hafta {b}', { n: b.length, a: nf(Math.max(...b.map(top)), o.ondalik), u: o.birim, b: nf(top(b[b.length - 1]), o.ondalik) })}${o.hedef ? t(', hedef {n}', { n: nf(o.hedef.v, o.ondalik) }) : ''}">
      ${e.tikler.map((v) => `<path class="gc-iz" d="M${sol} ${y(v).toFixed(1)}H${w - sag}"/><text class="gc-et" x="${sol - 8}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end">${nf(v, 0)}</text>`).join('')}
      ${g}
      ${o.hedef ? `<path class="gc-hedef" d="M${sol} ${hy.toFixed(1)}H${w - sag}"/>` : ''}
      ${b.map((q, i) => ((b.length - 1 - i) % adim === 0 ? `<text class="gc-et" x="${(bx(i) + gen / 2).toFixed(1)}" y="${h - 6}" text-anchor="middle">${kc(q.etiket)}</text>` : '')).join('')}
      <g class="gc-im" hidden><path/><circle hidden r="1"/></g>
      <rect class="gc-hit" x="0" y="0" width="${w}" height="${h}"/></svg><div class="gc-ip" hidden></div>`;
    bagla(ic, w, h, ust - 6, alt, b.map((_, i) => bx(i) + gen / 2), (i) => {
      const q = b[i];
      return { y: null, html: `<b>${kc(q.uzun || q.etiket)}</b>${cok ? q.seri.map((v, k) => `<span class="gc-ipr"><i class="gc-sw kare" style="--r:var(--gr-${k + 1})"></i>${kc(sr[k].ad)} ${nf(v, o.ondalik)}</span>`).join('') : ''}<span>${cok ? t('Toplam') + ' ' : ''}${nf(top(q), o.ondalik)} ${o.birim}${o.sonKismi && i === b.length - 1 ? ' · ' + t('hafta sürüyor') : ''}</span>` };
    });
  }, anahtar(anah) + tab);
}

/* ---------------------------------------------------------------- small multiples */
/* items: [{ ad, pts: [{t, v}], birim, ondalik? }] → a grid of mini line charts, the change since the first entry beside each name */
export function kucukCizgiler(yer, items, o = {}) {
  const l = items.filter((x) => x.pts.length >= 2);
  if (!l.length) return bos(yer, o.bos || t('Bir ölçüyü iki kez kaydedince küçük grafiği burada görünür.'));
  yer.classList.add('gc');
  yer.innerHTML = `<div class="gc-cokl">${l
    .map((x, i) => {
      const f = x.pts[x.pts.length - 1].v - x.pts[0].v;
      return `<div class="gc-hucre"><div class="gc-hb"><b>${kc(x.ad)}</b><span class="say">${nf(x.pts[x.pts.length - 1].v, x.ondalik)} ${x.birim}</span><small class="say">${t('{x} ilk ölçümden beri', { x: f === 0 ? t('değişmedi') : (f > 0 ? '+' : '−') + nf(Math.abs(f), x.ondalik) + ' ' + x.birim })}</small></div><div data-m="${i}"></div></div>`;
    })
    .join('')}</div>${tabloHtml([t('Ölçü'), t('Tarih'), t('Değer')], l.flatMap((x) => x.pts.map((q) => [kc(x.ad), tar(q.t, true), `${nf(q.v, x.ondalik)} ${x.birim}`])))}`;
  l.forEach((x, i) => cizgiGrafik(yer.querySelector(`[data-m="${i}"]`), { pts: x.pts, birim: x.birim, ad: x.ad, ondalik: x.ondalik, mini: true, tabloYok: true }));
}

/* ---------------------------------------------------------------- sparkline (a string, no events) */
export function mikro(pts, w = 64, h = 22) {
  if (!pts || pts.length < 2) return '';
  const mn = Math.min(...pts.map((x) => x.v));
  const mx = Math.max(...pts.map((x) => x.v));
  const [t0, t1] = [pts[0].t, pts[pts.length - 1].t];
  const x = (t) => 3 + ((t - t0) / (t1 - t0 || 1)) * (w - 6);
  const y = (v) => 3 + (mx === mn ? 0.5 : 1 - (v - mn) / (mx - mn)) * (h - 6);
  const s = pts[pts.length - 1];
  return `<svg class="gc-mikro" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="M${pts.map((q) => `${x(q.t).toFixed(1)} ${y(q.v).toFixed(1)}`).join('L')}"/><circle cx="${x(s.t).toFixed(1)}" cy="${y(s.v).toFixed(1)}" r="2.5"/></svg>`;
}
