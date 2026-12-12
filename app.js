// Hellas im Krieg – interaktive Karte (500–404 v. Chr.)
(function () {
  'use strict';
  const H = window.HISTORY, M = window.MAPDATA, RD = window.REGIONDATA;
  H.EVENTS.sort((a, b) => a.t - b.t);
  H.RULER_NOTES = H.RULER_NOTES || {};
  const MAXZ = H.MAXZOOM || 16;
  const $ = id => document.getElementById(id);
  const NS = 'http://www.w3.org/2000/svg';
  const svgEl = (tag, attrs, parent) => {
    const e = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const proj = (lon, lat) => [(lon - M.lon0) * M.cx, (M.lat1 - lat) * M.k];
  // Zeitachse: t < 0 sind Jahre v. Chr. (t = -Jahr), ab t = 0 beginnt das Jahr 1 n. Chr. (t = Jahr - 1)
  const yearOf = t => (t < -1e-6 ? { y: -Math.floor(t + 1e-6), bc: true } : { y: Math.floor(t + 1e-6) + 1, bc: false });
  // YEARS 'ad': alle Jahre n. Chr., Anzeige ohne Zusatz
  const fmtYear = t => { const o = yearOf(t); return o.y + (o.bc ? ' v. Chr.' : H.YEARS === 'ad' ? '' : ' n. Chr.'); };
  const shortYear = t => { const o = yearOf(t); return mixedEra ? o.y + (o.bc ? ' v.' : ' n.') : String(o.y); };
  // Jahresangaben in den Daten: 'bc' = positive Zahlen sind Jahre v. Chr.; 'signed' = negativ v. Chr., positiv n. Chr.
  const yearToT = y => (H.YEARS === 'signed' ? (y < 0 ? y : y - 1) : H.YEARS === 'ad' ? y - 1 : -y);
  const fmtDataYear = y => (H.YEARS === 'signed' ? (y < 0 ? -y + ' v. Chr.' : y + ' n. Chr.') : String(y));
  const mixedEra = H.START < 0 && H.END > 0;
  const narrow = () => window.innerWidth <= 640;
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const KINDS = Object.assign({
    land: ['⚔️', 'Schlacht an Land'], see: ['⚓', 'Seeschlacht'], belagerung: ['🏰', 'Belagerung'],
    aufstand: ['✊', 'Aufstand'], vertrag: ['📜', 'Bündnis oder Frieden'], politik: ['🏛️', 'Politik'],
    brand: ['🔥', 'Zerstörung'], feldzug: ['🚩', 'Feldzug'], seuche: ['☠️', 'Seuche']
  }, H.KINDS || {});
  const FORDER = Object.keys(H.FACTIONS);
  const BLOC = Object.fromEntries(FORDER.map(f => [f, H.FACTIONS[f].bloc || f]));
  const PHASE_BY_ID = Object.fromEntries(H.PHASES.map(p => [p.id, p]));
  const EV_BY_ID = Object.fromEntries(H.EVENTS.map(e => [e.id, e]));
  document.title = H.TITLE + ' – Historien';
  $('title').textContent = (H.SHORT_TITLE && matchMedia('(max-width: 640px)').matches) ? H.SHORT_TITLE : H.TITLE;
  $('title').title = H.TITLE;
  $('subtitle').textContent = H.SUBTITLE || '';
  if (H.ICON) $('logo').textContent = H.ICON;
  const PLACE_BY_ID = Object.fromEntries(H.PLACES.map(p => [p[0], p]));

  // ---------- Speicher ----------
  const KEY = H.STORAGE_KEY || ('historien-' + H.ID);
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { saved = {}; }
  saved.seen = saved.seen || {};
  saved.quiz = saved.quiz || {};
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { /* privat */ } };
  // Einstellungen gelten für alle Epochen
  const PKEY = 'historien-einstellungen';
  let prefs = {};
  try { prefs = JSON.parse(localStorage.getItem(PKEY)) || {}; } catch (e) { prefs = {}; }
  if (prefs.speech === undefined) prefs.speech = !!saved.autoSpeak;
  if (prefs.images === undefined) prefs.images = true;
  const savePrefs = () => { try { localStorage.setItem(PKEY, JSON.stringify(prefs)); } catch (e) { /* privat */ } };
  const BILDER = window.BILDER || {};
  // Lehren: [Art, Regel, Erklärung]; Art z = kluger Zug, f = vermeidbarer Fehler, r = allgemeine Lehre
  const LEHREN = window.LEHREN || {};
  const LART = { z: ['🧠', 'Kluger Zug'], f: ['⚠️', 'Vermeidbarer Fehler'], r: ['💡', 'Lehre'], m: ['📜', 'Machiavellis Lehre'] };
  const lehreOf = ev => { const l = LEHREN[ev.id]; return l && LART[l[0]] ? l : null; };
  function lehreHTML(ev) {
    const l = lehreOf(ev);
    if (!l) return '';
    return `<div class="lehre ${l[0]}"><div class="lt"><span aria-hidden="true">${LART[l[0]][0]}</span> ${LART[l[0]][1]}</div><b>${esc(l[1])}</b><p>${esc(l[2])}</p></div>`;
  }

  // ---------- Zustand ----------
  const state = {
    t: H.START,
    range: { id: 'all', from: H.START, to: H.END },
    view: { cx: M.w / 2, cy: M.h / 2, s: 1 },
    s0: 1, zf: 1, W: 800, Hh: 600,
    focusId: null, dismissed: null, cardFor: null,
    playing: false, playToken: 0,
    anim: null,
    factions: {},
    quiz: null
  };

  // ---------- SVG-Aufbau ----------
  const svg = $('map');
  const defs = svgEl('defs', null, svg);
  const clip = svgEl('clipPath', { id: 'landclip' }, defs);
  svgEl('path', { d: M.land }, clip);
  const pats = [];
  for (const f of Object.keys(H.FACTIONS)) {
    if (!H.FACTIONS[f].hatch) continue;
    const pat = svgEl('pattern', { id: 'hatch-' + f, patternUnits: 'userSpaceOnUse', width: 10, height: 10 }, defs);
    svgEl('rect', { width: 10, height: 10, fill: H.FACTIONS[f].color }, pat);
    svgEl('path', { d: 'M-2 2L2 -2M0 10L10 0M8 12L12 8', stroke: '#ffffff', 'stroke-width': 2.6, opacity: .7 }, pat);
    pats.push(pat);
  }

  const world = svgEl('g', { id: 'world' }, svg);
  svgEl('path', { d: M.land, class: 'landhalo' }, world);
  svgEl('path', { d: M.land, class: 'land' }, world);
  const gRegions = svgEl('g', { 'clip-path': 'url(#landclip)', opacity: .58 }, world);
  const gBorders = svgEl('g', { 'clip-path': 'url(#landclip)' }, world);
  if (M.lakes) svgEl('path', { d: M.lakes, class: 'lake' }, world);
  svgEl('path', { d: M.rivers, class: 'river' }, world);
  svgEl('path', { d: M.land, class: 'coast' }, world);
  const gRoutes = svgEl('g', null, world);

  const overlay = svgEl('g', { id: 'overlay' }, svg);
  const gLabels = svgEl('g', null, overlay);
  const gPlaces = svgEl('g', null, overlay);
  const gArrows = svgEl('g', null, overlay);
  const gPins = svgEl('g', null, overlay);
  const gQ = svgEl('g', null, overlay);

  const regionEls = {};
  for (const id in RD.paths) {
    regionEls[id] = svgEl('path', { d: RD.paths[id], class: 'region', fill: 'none', stroke: 'none' }, gRegions);
  }
  const borderEls = [];
  for (const key in RD.borders) {
    const [a, b] = key.split('|');
    borderEls.push({ a, b, el: svgEl('path', { d: RD.borders[key], class: 'rborder' }, gBorders) });
  }

  // Routen über die Datumsgrenze (±180°) in Teilstücke zerlegen
  function splitDateline(pts) {
    const segs = [[pts[0]]];
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      if (Math.abs(b[0] - a[0]) > 180) {
        const bu = b[0] + (b[0] - a[0] < -180 ? 360 : -360);
        const edge = bu > 180 ? 180 : -180;
        const f = (edge - a[0]) / (bu - a[0]);
        const lat = a[1] + f * (b[1] - a[1]);
        segs[segs.length - 1].push([edge, lat]);
        segs.push([[-edge, lat]]);
      }
      segs[segs.length - 1].push(b);
    }
    return segs;
  }
  // Feldzüge: Catmull-Rom geglättet
  function smoothPath(pts) {
    const segs = splitDateline(pts);
    if (segs.length > 1) return segs.map(smoothPath).join('');
    const P = pts.map(p => proj(p[0], p[1]));
    if (P.length < 3) return 'M' + P.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
    let d = 'M' + P[0][0].toFixed(1) + ' ' + P[0][1].toFixed(1);
    for (let i = 0; i < P.length - 1; i++) {
      const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += 'C' + c1.map(v => v.toFixed(1)).join(' ') + ' ' + c2.map(v => v.toFixed(1)).join(' ') + ' ' + p2.map(v => v.toFixed(1)).join(' ');
    }
    return d;
  }
  const routeEls = {};
  for (const id in H.ROUTES) {
    const r = H.ROUTES[id];
    const d = smoothPath(r.pts);
    const col = darker(H.FACTIONS[r.f].color);
    const casing = svgEl('path', { d, class: 'routecase' }, gRoutes);
    const line = svgEl('path', { d, class: 'route ' + (r.sea ? 'sea' : 'landr'), stroke: col }, gRoutes);
    const segs = splitDateline(r.pts), last = segs[segs.length - 1];
    const n = last.length;
    const end = proj(last[n - 1][0], last[n - 1][1]);
    const pre = proj(last[Math.max(0, n - 2)][0], last[Math.max(0, n - 2)][1]);
    const arrow = svgEl('path', { d: 'M0 0L-13 -7L-10 0L-13 7Z', fill: col, class: 'arrowhead', stroke: '#fff', 'stroke-width': 1.2, visibility: 'hidden' }, gArrows);
    routeEls[id] = { casing, line, arrow, end, ang: Math.atan2(end[1] - pre[1], end[0] - pre[0]) * 180 / Math.PI, on: false };
  }
  function darker(hex) {
    const n = parseInt(hex.slice(1), 16);
    const f = v => Math.round(v * 0.78).toString(16).padStart(2, '0');
    return '#' + f(n >> 16) + f((n >> 8) & 255) + f(n & 255);
  }

  // Beschriftungen
  const labelEls = H.LABELS.map(([lon, lat, text, type, minZ]) => {
    const [x, y] = proj(lon, lat);
    const e = svgEl('text', { class: 'lbl ' + type, 'text-anchor': 'middle' }, gLabels);
    e.textContent = text;
    return { x, y, text, type, minZ, el: e, shown: null };
  });
  const placeEls = H.PLACES.map(([id, lon, lat, name, rank, note]) => {
    const [x, y] = proj(lon, lat);
    const g = svgEl('g', { class: 'place r' + rank }, gPlaces);
    const c = svgEl('circle', { r: rank === 1 ? 4.6 : 3.4 }, g);
    const tx = svgEl('text', {}, g);
    tx.textContent = name;
    if (note) { const tt = svgEl('title', {}, g); tt.textContent = name + ': ' + note; }
    return { id, x, y, name, rank, g, c, tx, shown: null };
  });

  // Ereignis-Marker
  const pinEls = {};
  for (const ev of H.EVENTS) {
    const [x, y] = proj(ev.at[0], ev.at[1]);
    const g = svgEl('g', { class: 'pin', role: 'button', tabindex: -1 }, gPins);
    const col = PHASE_BY_ID[ev.c].color;
    svgEl('circle', { class: 'pulse', r: 16, stroke: col }, g);
    svgEl('circle', { class: 'ring', r: 16, stroke: col }, g);
    const tx = svgEl('text', {}, g);
    tx.textContent = KINDS[ev.k][0];
    const tt = svgEl('title', {}, g); tt.textContent = ev.title + ' (' + ev.date + ')';
    g.addEventListener('click', e => { if (dragMoved) return; e.stopPropagation(); stopPlay(); gotoEvent(ev, true); });
    g.style.display = 'none';
    pinEls[ev.id] = { g, x, y, ring: g.querySelector('.ring'), vis: false, mode: '' };
  }

  // ---------- Kamera ----------
  function measure() {
    const r = $('mapwrap').getBoundingClientRect();
    state.W = r.width; state.Hh = r.height;
    svg.setAttribute('viewBox', `0 0 ${state.W} ${state.Hh}`);
    state.s0 = Math.min(state.W / M.w, state.Hh / M.h);
    // Zoomstufen der Daten beziehen sich auf H.ZREF (falls die Karte später vergrößert wurde)
    state.zf = H.ZREF ? Math.min(state.W / H.ZREF.w, state.Hh / H.ZREF.h) / state.s0 : 1;
  }
  const zoomOf = () => state.view.s / (state.s0 * state.zf);
  const minScale = () => Math.max(state.W / M.w, state.Hh / M.h);
  function clampView(v) {
    const s = clamp(v.s, minScale(), state.s0 * state.zf * MAXZ);
    const hw = state.W / 2 / s, hh = state.Hh / 2 / s;
    const cx = M.w > 2 * hw ? clamp(v.cx, hw, M.w - hw) : M.w / 2;
    const cy = M.h > 2 * hh ? clamp(v.cy, hh, M.h - hh) : M.h / 2;
    return { s, cx, cy };
  }
  function viewFor(lon, lat, z, ax = 0.5, ay = 0.5) {
    const [x, y] = proj(lon, lat);
    const s = state.s0 * state.zf * z;
    return clampView({ s, cx: x - (ax - 0.5) * state.W / s, cy: y - (ay - 0.5) * state.Hh / s });
  }
  function flyTo(target, ms = 1000) {
    const from = { ...state.view };
    const to = clampView(target);
    if (reduceMotion) ms = 0;
    const t0 = performance.now();
    const token = {};
    state.anim = token;
    return new Promise(res => {
      const step = now => {
        if (state.anim !== token) return res(false);
        const k = ms ? clamp((now - t0) / ms, 0, 1) : 1;
        const e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        // Zoom erst etwas heraus, dann hinein (wirkt wie ein Flug)
        const ls = Math.log(from.s) + (Math.log(to.s) - Math.log(from.s)) * e;
        const dist = Math.hypot(to.cx - from.cx, to.cy - from.cy);
        const bump = Math.min(0.9, dist * Math.max(from.s, to.s) / Math.max(state.W, 1) * 0.35) * Math.sin(Math.PI * e);
        state.view = { s: Math.exp(ls - bump), cx: from.cx + (to.cx - from.cx) * e, cy: from.cy + (to.cy - from.cy) * e };
        render();
        if (k < 1) requestAnimationFrame(step); else { state.anim = null; res(true); }
      };
      requestAnimationFrame(step);
    });
  }
  function toScreen(x, y) {
    const v = state.view;
    return [(x - v.cx) * v.s + state.W / 2, (y - v.cy) * v.s + state.Hh / 2];
  }
  function toWorld(sx, sy) {
    const v = state.view;
    return [(sx - state.W / 2) / v.s + v.cx, (sy - state.Hh / 2) / v.s + v.cy];
  }
  function zoomAt(sx, sy, factor) {
    const [wx, wy] = toWorld(sx, sy);
    const s = clamp(state.view.s * factor, minScale(), state.s0 * state.zf * MAXZ);
    state.view = clampView({ s, cx: wx - (sx - state.W / 2) / s, cy: wy - (sy - state.Hh / 2) / s });
    state.anim = null;
    requestRender();
  }

  // ---------- Darstellung ----------
  let renderQueued = false;
  function requestRender() {
    if (renderQueued) return;
    renderQueued = true;
    requestAnimationFrame(() => { renderQueued = false; render(); });
  }
  function render() {
    const v = state.view;
    const tx = state.W / 2 - v.cx * v.s, ty = state.Hh / 2 - v.cy * v.s;
    world.setAttribute('transform', `translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${v.s.toFixed(5)})`);
    for (const pat of pats) pat.setAttribute('patternTransform', `scale(${(1 / v.s).toFixed(5)})`);
    const z = zoomOf();
    const boxes = [];
    const fits = (x0, y0, x1, y1) => {
      if (x1 < -40 || x0 > state.W + 40 || y1 < -20 || y0 > state.Hh + 20) return false;
      for (const b of boxes) if (x0 < b[2] && x1 > b[0] && y0 < b[3] && y1 > b[1]) return false;
      boxes.push([x0, y0, x1, y1]);
      return true;
    };
    // Marker zuerst (belegen Platz)
    const quizHide = state.quiz && state.quiz.hide ? state.quiz.hide : null;
    for (const id in pinEls) {
      const p = pinEls[id];
      if (!p.vis) continue;
      const [sx, sy] = toScreen(p.x, p.y);
      p.g.setAttribute('transform', `translate(${sx.toFixed(1)} ${sy.toFixed(1)})`);
      const r = p.mode === 'past' ? 11 : 18;
      boxes.push([sx - r, sy - r, sx + r, sy + r]);
    }
    if (state.quiz && state.quiz.pins) {
      const qp = state.quiz.pins;
      const pos = qp.map(q => toScreen(q.x, q.y));
      const P = pos.map(p => p.slice());
      for (let it = 0; it < 30; it++) {
        for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
          let dx = P[j][0] - P[i][0], dy = P[j][1] - P[i][1];
          let d = Math.hypot(dx, dy);
          if (d < 0.01) { dx = 1; dy = 0; d = 1; }
          if (d < 38) { const push = (38 - d) / 2; P[i][0] -= dx / d * push; P[i][1] -= dy / d * push; P[j][0] += dx / d * push; P[j][1] += dy / d * push; }
        }
      }
      qp.forEach((q, i) => {
        const [sx, sy] = P[i];
        q.g.setAttribute('transform', `translate(${sx.toFixed(1)} ${sy.toFixed(1)})`);
        q.line.setAttribute('x2', (pos[i][0] - sx).toFixed(1)); q.line.setAttribute('y2', (pos[i][1] - sy).toFixed(1));
        q.dot.setAttribute('cx', (pos[i][0] - sx).toFixed(1)); q.dot.setAttribute('cy', (pos[i][1] - sy).toFixed(1));
        boxes.push([sx - 16, sy - 16, sx + 16, sy + 16]);
      });
    }
    // Machtnamen und wichtige Städte
    const order = [];
    for (const L of labelEls) if (L.type === 'power' || L.type === 'big') order.push(['L', L]);
    for (const P of placeEls) if (P.rank === 1) order.push(['P', P]);
    for (const L of labelEls) if (L.type === 'people') order.push(['L', L]);
    for (const P of placeEls) if (P.rank === 2) order.push(['P', P]);
    for (const L of labelEls) if (L.type === 'region' || L.type === 'sea') order.push(['L', L]);
    for (const P of placeEls) if (P.rank === 3) order.push(['P', P]);
    const hot = state.hotPlaces || {};
    for (const [kind, o] of order) {
      if (kind === 'L') {
        let show = z >= o.minZ;
        if (o.type === 'big' && z > 7) show = false;
        let fs = 12.5;
        if (o.type === 'power') fs = clamp(15 + 4 * Math.log2(z), 14, 24);
        else if (o.type === 'people') fs = clamp(12 + 2 * Math.log2(z), 12, 18);
        else if (o.type === 'big') fs = clamp(12 + 3 * Math.log2(z), 12, 22);
        else if (o.type === 'sea') fs = clamp(12 + 1.5 * Math.log2(z), 12, 17);
        else fs = clamp(11.5 + 1.5 * Math.log2(z), 11.5, 16);
        const [sx, sy] = toScreen(o.x, o.y);
        if (show) {
          const spacing = o.type === 'power' ? .18 : o.type === 'big' ? .3 : o.type === 'people' ? .12 : .02;
          const w = o.text.length * fs * (0.6 + spacing) + 4;
          show = fits(sx - w / 2, sy - fs * .8, sx + w / 2, sy + fs * .3);
        }
        if (show) {
          o.el.setAttribute('x', sx.toFixed(1)); o.el.setAttribute('y', sy.toFixed(1));
          o.el.setAttribute('font-size', fs.toFixed(1));
        }
        if (o.shown !== show) { o.el.style.display = show ? '' : 'none'; o.shown = show; }
      } else {
        const isHot = !!hot[o.id];
        const hidden = quizHide && quizHide[o.id];
        let show = !hidden && (isHot || (o.rank === 1) || (o.rank === 2 && z >= 2.3) || (o.rank === 3 && z >= 4));
        const [sx, sy] = toScreen(o.x, o.y);
        let anchor = 'start', lx = sx + (isHot ? 22 : 7), ly = sy + 4.5;
        if (show && !isHot && o.rank > 1 && !fits(sx - 4, sy - 4, sx + 4, sy + 4)) show = false;
        else if (show) boxes.push([sx - 4, sy - 4, sx + 4, sy + 4]);
        if (show) {
          const fs = o.rank === 1 ? 14 : 12.5;
          const w = o.name.length * fs * 0.58 + 4;
          if (!fits(sx + 6, sy - fs * .7, sx + 6 + w, sy + fs * .45)) {
            if (fits(sx - 6 - w, sy - fs * .7, sx - 6, sy + fs * .45)) { anchor = 'end'; lx = sx - (isHot ? 22 : 7); }
            else if (isHot || o.rank === 1) { /* trotzdem zeigen */ }
            else show = false;
          }
        }
        if (show) {
          o.g.setAttribute('transform', `translate(0 0)`);
          o.c.setAttribute('cx', sx.toFixed(1)); o.c.setAttribute('cy', sy.toFixed(1));
          o.tx.setAttribute('x', lx.toFixed(1)); o.tx.setAttribute('y', ly.toFixed(1));
          o.tx.setAttribute('text-anchor', anchor);
          o.g.classList.toggle('hot', isHot);
        }
        if (o.shown !== show) { o.g.style.display = show ? '' : 'none'; o.shown = show; }
      }
    }
    for (const id in routeEls) {
      const r = routeEls[id];
      if (!r.on) continue;
      const [sx, sy] = toScreen(r.end[0], r.end[1]);
      r.arrow.setAttribute('transform', `translate(${sx.toFixed(1)} ${sy.toFixed(1)}) rotate(${r.ang.toFixed(1)})`);
    }
    placeCard();
  }

  // ---------- Zeit ----------
  function factionAt(id, t) {
    const list = H.REGION_TIMELINE[id];
    if (!list) return '-';
    let f = list[0][1];
    for (const [s, ff] of list) { if (s <= t + 1e-6) f = ff; else break; }
    return f;
  }
  function phaseAt(t) {
    let p = H.PHASES[0];
    for (const ph of H.PHASES) if (ph.from <= t + 1e-6) p = ph;
    return p;
  }
  function focusEventAt(t) {
    let best = null;
    for (const ev of H.EVENTS) {
      if (ev.t <= t + 1e-6 && t - ev.t < (H.HOLD || 1.5)) best = ev;
      if (ev.t > t + 1e-6) break;
    }
    return best;
  }

  function applyTime() {
    const t = state.t;
    const phase = phaseAt(t);
    state.phase = phase;
    // Regionen färben
    const present = new Set();
    for (const id in regionEls) {
      const f = factionAt(id, t);
      if (f !== '-') present.add(f);
      if (state.factions[id] === f) continue;
      state.factions[id] = f;
      const el = regionEls[id];
      if (f === '-') { el.setAttribute('fill', 'none'); el.setAttribute('stroke', 'none'); }
      else if (H.FACTIONS[f] && H.FACTIONS[f].hatch) { el.setAttribute('fill', `url(#hatch-${f})`); el.setAttribute('stroke', H.FACTIONS[f].color); }
      else { const c = H.FACTIONS[f].color; el.setAttribute('fill', c); el.setAttribute('stroke', c); }
    }
    const merge = phase.merge || null;
    for (const b of borderEls) {
      const fa = state.factions[b.a], fb = state.factions[b.b];
      let ba = BLOC[fa], bb = BLOC[fb];
      if (merge) { if (merge.includes(ba)) ba = merge[0]; if (merge.includes(bb)) bb = merge[0]; }
      const front = fa !== '-' && fb !== '-' && ba !== bb;
      if (b.front !== front) { b.el.classList.toggle('front', front); b.front = front; }
    }
    state.present = present;

    // Ereignisse
    const focus = focusEventAt(t);
    const newFocus = focus ? focus.id : null;
    if (newFocus !== state.focusId) {
      state.focusId = newFocus;
      state.dismissed = null;
      clearTimeout(state.seenTimer);
      if (focus) state.seenTimer = setTimeout(() => markSeen(focus.id), 1500);
      stopSpeak();
    }
    const inQuiz = !!state.quiz;
    const z = zoomOf();
    for (const ev of H.EVENTS) {
      const p = pinEls[ev.id];
      const ph = PHASE_BY_ID[ev.c];
      let mode = '';
      if (!inQuiz) {
        if (ev.id === state.focusId) mode = 'focus';
        else if (ev.t <= t + 1e-6 && t <= ph.to && t >= ph.from - 0.001) mode = 'past';
      }
      const vis = mode !== '';
      if (p.vis !== vis) { p.g.style.display = vis ? '' : 'none'; p.vis = vis; }
      if (p.mode !== mode) {
        p.mode = mode;
        p.g.classList.toggle('focus', mode === 'focus');
        p.g.classList.toggle('past', mode === 'past');
        p.ring.setAttribute('r', mode === 'past' ? 10 : 17);
        if (mode === 'focus') gPins.appendChild(p.g);
      }
    }
    // Feldzüge
    const active = new Set();
    if (focus && !inQuiz) [].concat(focus.route || []).forEach(r => active.add(r));
    for (const id in routeEls) {
      const r = routeEls[id];
      const on = active.has(id);
      if (r.on !== on) {
        r.on = on;
        r.line.classList.toggle('on', on); r.casing.classList.toggle('on', on);
        r.arrow.setAttribute('visibility', on ? 'visible' : 'hidden');
      }
    }
    // Orte des Ereignisses hervorheben
    state.hotPlaces = {};
    if (focus && !inQuiz) {
      for (const P of placeEls) {
        if (Math.abs(P.x - pinEls[focus.id].x) < 4 && Math.abs(P.y - pinEls[focus.id].y) < 4) state.hotPlaces[P.id] = 1;
      }
    }
    updateCard();
    updatePanel();
    updateTimelineHandle();
    requestRender();
    void z;
  }

  function setTime(t) {
    state.t = clamp(t, H.START, H.END);
    applyTime();
  }

  // ---------- Ereigniskarte ----------
  const card = $('card');
  function updateCard() {
    const ev = state.focusId && EV_BY_ID[state.focusId];
    if (!ev || state.dismissed === ev.id || state.quiz) {
      if (!card.hidden) { card.hidden = true; $('leaderLine').style.display = 'none'; }
      state.cardFor = null;
      return;
    }
    if (state.cardFor === ev.id && !card.hidden) return;
    state.cardFor = ev.id;
    const ph = PHASE_BY_ID[ev.c];
    const sides = (ev.sides || []).map(s => {
      const col = s.f && H.FACTIONS[s.f] ? H.FACTIONS[s.f].color : '#999';
      return `<div class="side" style="border-left-color:${col}"><b>${esc(s.who)}</b>${s.lead ? 'Anführer: ' + esc(s.lead) + '<br>' : ''}<span class="force">${esc(s.force)}</span></div>`;
    }).join('');
    const idx = H.EVENTS.indexOf(ev);
    card.style.borderTopColor = ph.color;
    card.innerHTML = `
      <button class="iconbtn x" data-act="close" aria-label="Karte schließen">✕</button>
      <div class="meta"><span class="kind" aria-hidden="true">${KINDS[ev.k][0]}</span><span>${esc(ev.date)} · ${esc(KINDS[ev.k][1])}</span></div>
      <h3>${esc(ev.title)}</h3>
      ${figuresHTML(ev)}
      <p>${esc(ev.text)}</p>
      ${sides ? `<div class="sides">${sides}</div>` : ''}
      ${ev.result ? `<div class="result">${esc(ev.result)}</div>` : ''}
      ${ev.folge ? `<div class="folge">${esc(ev.folge)}</div>` : ''}
      ${lehreHTML(ev)}
      <div class="cardbtns">
        <button class="cbtn" data-act="speak" aria-label="Vorlesen">🔊 Vorlesen</button>
        <span class="sp"></span>
        <button class="cbtn" data-act="prev" ${idx === 0 ? 'disabled' : ''} aria-label="Vorheriges Ereignis">◀</button>
        <button class="cbtn" data-act="next" ${idx === H.EVENTS.length - 1 ? 'disabled' : ''} aria-label="Nächstes Ereignis">▶</button>
      </div>`;
    card.hidden = false;
    card.scrollTop = 0;
    loadFigures(ev);
    requestRender();
    if (prefs.speech && !state.playing) {
      clearTimeout(state.autoSpeakTimer);
      const id = ev.id;
      state.autoSpeakTimer = setTimeout(() => {
        if (state.cardFor === id && !card.hidden && !state.quiz && !state.playing && prefs.speech) speakEvent(EV_BY_ID[id]);
      }, 800);
    }
  }

  // ---------- Abbildungen (Wikipedia / Wikimedia Commons) ----------
  const META = {};       // Datei -> {thumb, w, h, url, page, artist, license, licenseUrl} oder null
  const metaWait = {};   // Datei -> Promise
  const wikiUrl = (w, a) => `https://${w}.wikipedia.org/wiki/${encodeURIComponent(a.replace(/ /g, '_'))}`;
  const figsOf = ev => (prefs.images && BILDER[ev.id]) || [];
  function figuresHTML(ev) {
    const figs = figsOf(ev);
    if (!figs.length) return '';
    return `<div class="figs${figs.length === 1 ? ' one' : ''}">` + figs.map((f, i) => {
      const label = f[3] || f[1];
      return `<figure class="fig loading" data-i="${i}">
        <button class="figimg" data-act="zoom" data-i="${i}" aria-label="Bild vergrößern: ${esc(label)}"><img alt="${esc(label)}" decoding="async"></button>
        <figcaption><a href="${esc(wikiUrl(f[0], f[1]))}" target="_blank" rel="noopener" title="Artikel in der Wikipedia${f[0] === 'en' ? ' (englisch)' : ''}">${esc(label)}</a><span class="cred"></span></figcaption>
      </figure>`;
    }).join('') + '</div>';
  }
  function fetchMeta(files) {
    const need = files.filter(f => !(f in META) && !metaWait[f]);
    if (need.length) {
      const url = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&formatversion=2&origin=*' +
        '&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=500&iiextmetadatafilter=Artist|LicenseShortName|LicenseUrl' +
        '&titles=' + encodeURIComponent(need.map(f => 'File:' + f).join('|'));
      const strip = h => (new DOMParser().parseFromString(String(h || ''), 'text/html').body.textContent || '').replace(/\s+/g, ' ').trim();
      const p = fetch(url).then(r => r.json()).then(d => {
        const q = d.query || {}, norm = {};
        (q.normalized || []).forEach(n => { norm[n.to] = n.from; });
        (q.pages || []).forEach(pg => {
          const f = (norm[pg.title] || pg.title).replace(/^File:/, '').replace(/ /g, '_');
          const ii = pg.imageinfo && pg.imageinfo[0];
          if (!ii) { META[f] = null; return; }
          const m = ii.extmetadata || {};
          let artist = strip(m.Artist && m.Artist.value);
          if (artist.length > 90) artist = artist.slice(0, 88) + '…';
          META[f] = {
            thumb: ii.thumburl || ii.url, url: ii.url, w: ii.width, page: ii.descriptionurl,
            artist: artist || 'unbekannt', license: strip(m.LicenseShortName && m.LicenseShortName.value), licenseUrl: (m.LicenseUrl && m.LicenseUrl.value) || ''
          };
        });
        need.forEach(f => { if (!(f in META)) META[f] = null; });
      }).catch(() => { need.forEach(f => { delete metaWait[f]; }); });
      need.forEach(f => { metaWait[f] = p; });
    }
    return Promise.all(files.map(f => metaWait[f] || Promise.resolve()));
  }
  function bigUrl(m) {
    if (m.w > 1000 && /\/500px-/.test(m.thumb)) return m.thumb.replace('/500px-', '/960px-');
    return m.w > 1000 ? m.thumb : m.url;
  }
  function creditNode(m) {
    const span = document.createDocumentFragment();
    const a = document.createElement('a');
    a.href = m.page; a.target = '_blank'; a.rel = 'noopener';
    a.textContent = 'Bild: ' + m.artist + (m.license ? ', ' + m.license : '');
    a.title = 'Bildquelle und Lizenz auf Wikimedia Commons';
    span.appendChild(a);
    return span;
  }
  function loadFigures(ev) {
    const figs = figsOf(ev);
    if (!figs.length) return;
    fetchMeta(figs.map(f => f[2])).then(() => {
      if (state.cardFor !== ev.id) return;
      const box = card.querySelector('.figs');
      if (!box) return;
      figs.forEach((f, i) => {
        const el = box.querySelector(`.fig[data-i="${i}"]`);
        const m = META[f[2]];
        if (!el) return;
        if (!m) { el.remove(); return; }
        const img = el.querySelector('img');
        img.onload = () => { el.classList.remove('loading'); requestRender(); };
        img.onerror = () => { el.remove(); if (!box.querySelector('.fig')) box.remove(); requestRender(); };
        img.src = m.thumb;
        const c = el.querySelector('.cred');
        c.textContent = '';
        c.appendChild(creditNode(m));
      });
      if (!box.querySelector('.fig')) box.remove();
      box.classList.toggle('one', box.querySelectorAll('.fig').length === 1);
    });
  }
  function zoomFigure(ev, i) {
    const f = figsOf(ev)[i], m = f && META[f[2]];
    if (!m) return;
    const label = f[3] || f[1];
    openModal(label, `<figure class="bigfig"><img alt="${esc(label)}" src="${esc(bigUrl(m))}">
      <figcaption><span class="cred"></span><br>
      <a href="${esc(m.page)}" target="_blank" rel="noopener">Datei auf Wikimedia Commons</a> ·
      <a href="${esc(wikiUrl(f[0], f[1]))}" target="_blank" rel="noopener">Wikipedia-Artikel „${esc(f[1])}“${f[0] === 'en' ? ' (englisch)' : ''}</a>
      ${m.licenseUrl ? ` · <a href="${esc(m.licenseUrl)}" target="_blank" rel="noopener">Lizenztext</a>` : ''}</figcaption></figure>`);
    $('modalBody').querySelector('.cred').appendChild(creditNode(m));
  }
  card.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const act = b.dataset.act;
    const ev = EV_BY_ID[state.focusId];
    if (act === 'close') { state.dismissed = state.focusId; stopSpeak(); updateCard(); }
    else if (act === 'speak') { if (speaking) stopSpeak(); else speakEvent(ev); }
    else if (act === 'zoom') { zoomFigure(ev, +b.dataset.i); }
    else if (act === 'prev') { stopPlay(); stepEvent(-1); }
    else if (act === 'next') { stopPlay(); stepEvent(1); }
  });
  ['pointerdown', 'wheel', 'touchstart'].forEach(n => card.addEventListener(n, e => e.stopPropagation(), { passive: true }));

  function placeCard() {
    const line = $('leaderLine');
    if (card.hidden || !state.focusId) { line.style.display = 'none'; return; }
    const p = pinEls[state.focusId];
    const [px, py] = toScreen(p.x, p.y);
    const W = state.W, Hh = state.Hh;
    const cw = card.offsetWidth, ch = card.offsetHeight;
    let x, y;
    if (narrow()) {
      x = 8; y = 8;
    } else {
      const m = 12;
      const cands = [
        [W - cw - 64, py - ch * 0.3], [px + 34, py - ch * 0.3], [px - 34 - cw, py - ch * 0.3],
        [px - cw / 2, py + 34], [px - cw / 2, py - 34 - ch]
      ];
      const obst = [[0, 0, 230, 78], [W - 62, Hh - 160, W, Hh]];
      const ev = EV_BY_ID[state.focusId];
      for (const rp of routePts(ev)) { const [rx, ry] = toScreen(rp[0], rp[1]); obst.push([rx - 14, ry - 14, rx + 14, ry + 14, 40]); }
      let best = null, bestScore = Infinity;
      for (const [cx0, cy0] of cands) {
        const cx = clamp(cx0, m, W - cw - m), cy = clamp(cy0, m, Hh - ch - m);
        let score = Math.abs(cx - cx0) * 3 + Math.abs(cy - cy0);
        for (const o of obst) {
          const ox = Math.max(0, Math.min(cx + cw, o[2]) - Math.max(cx, o[0]));
          const oy = Math.max(0, Math.min(cy + ch, o[3]) - Math.max(cy, o[1]));
          score += ox * oy * (o[4] || 0.05);
        }
        // Marker darf nicht verdeckt werden
        if (px > cx - 20 && px < cx + cw + 20 && py > cy - 20 && py < cy + ch + 20) score += 1e7;
        if (score < bestScore) { bestScore = score; best = [cx, cy]; }
      }
      [x, y] = best;
    }
    card.style.left = x + 'px'; card.style.top = y + 'px';
    // Verbindungslinie
    const ex = clamp(px, x, x + cw), ey = clamp(py, y, y + ch);
    const visible = px > -10 && px < W + 10 && py > -10 && py < Hh + 10 && !(px >= x && px <= x + cw && py >= y && py <= y + ch);
    if (visible) {
      line.style.display = '';
      line.setAttribute('x1', px); line.setAttribute('y1', py); line.setAttribute('x2', ex); line.setAttribute('y2', ey);
    } else line.style.display = 'none';
  }

  function routePts(ev) {
    const pts = [];
    for (const r of [].concat(ev.route || [])) for (const p of H.ROUTES[r].pts) pts.push(proj(p[0], p[1]));
    return pts;
  }
  function cameraForEvent(ev) {
    const showCard = state.dismissed !== ev.id;
    const W = state.W, Hh = state.Hh;
    // freier Kartenbereich neben der Karte: [x0, y0, x1, y1]
    let area = [0, 0, W, Hh];
    if (showCard) {
      if (narrow()) area = [0, Hh * 0.48, W, Hh];
      else if (W > 700) area = [0, 0, W - Math.min(440, W * 0.48), Hh];
      else area = [0, Hh * 0.45, W, Hh];
    }
    const [px, py] = proj(ev.at[0], ev.at[1]);
    const pts = routePts(ev);
    let s = state.s0 * state.zf * ev.z, cx = px, cy = py;
    if (pts.length) {
      pts.push([px, py]);
      const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
      const bx0 = Math.min(...xs), bx1 = Math.max(...xs), by0 = Math.min(...ys), by1 = Math.max(...ys);
      const pad = 50;
      const fit = Math.min((area[2] - area[0] - 2 * pad) / Math.max(bx1 - bx0, 1), (area[3] - area[1] - 2 * pad) / Math.max(by1 - by0, 1));
      s = Math.min(s, fit);
      cx = (bx0 + bx1) / 2; cy = (by0 + by1) / 2;
    }
    const ax = (area[0] + area[2]) / 2 / W, ay = (area[1] + area[3]) / 2 / Hh;
    s = clamp(s, minScale(), state.s0 * state.zf * MAXZ);
    return clampView({ s, cx: cx - (ax - 0.5) * W / s, cy: cy - (ay - 0.5) * Hh / s });
  }
  function gotoEvent(ev, fly = true) {
    hideHint();
    state.dismissed = null;
    setTime(ev.t + 0.0001);
    if (state.focusId !== ev.id) { state.focusId = null; setTime(ev.t + 0.0001); }
    state.cardFor = null; updateCard();
    if (fly) return flyTo(cameraForEvent(ev), 1100);
    return Promise.resolve(true);
  }
  function eventsInRange() {
    return H.EVENTS.filter(e => e.t >= state.range.from - 1e-6 && e.t <= state.range.to + 1e-6);
  }
  function stepEvent(dir) {
    const list = eventsInRange().length ? eventsInRange() : H.EVENTS;
    const t = state.t;
    let target = null;
    if (dir > 0) target = list.find(e => e.t > t + 0.001);
    else {
      const cur = state.focusId ? EV_BY_ID[state.focusId] : null;
      const before = list.filter(e => e.t < (cur ? cur.t : t) - 0.0005);
      target = before[before.length - 1];
    }
    if (target) gotoEvent(target, true);
  }
  function markSeen(id) {
    if (saved.seen[id]) return;
    saved.seen[id] = 1;
    persist();
    updateProgress();
    const m = document.querySelector(`.evm[data-id="${id}"]`);
    if (m) m.classList.add('seen');
  }

  // ---------- Seitenleiste ----------
  const RULER_GROUPS = (H.RULER_GROUPS || []).map(g => g[0]);
  const GROUP_COLOR = Object.fromEntries((H.RULER_GROUPS || []).map(g => [g[0], g[1]]));
  for (const r of H.RULERS) if (!RULER_GROUPS.includes(r[0])) RULER_GROUPS.push(r[0]);
  const RULER_T = H.RULERS.map(r => [yearToT(r[2]), yearToT(r[3]) + 1]);
  let lastPanelKey = '';
  function updatePanel() {
    const t = state.t, phase = state.phase, yl = fmtYear(t), y = yl;
    $('pYear').textContent = yl;
    $('pPhase').textContent = phase.name;
    $('bubble').textContent = yl;
    $('phasebadge').innerHTML = `<span class="dot" style="background:${phase.color}"></span>${esc(phase.name)}<b>${yl}</b>`;
    $('track').setAttribute('aria-valuenow', Math.round(t));
    $('track').setAttribute('aria-valuetext', yl.replace('v. Chr.', 'vor Christus').replace('n. Chr.', 'nach Christus'));
    const presentList = FORDER.filter(f => state.present.has(f));
    const key = phase.id + '|' + presentList.join(',') + '|' + y;
    if (key === lastPanelKey) return;
    lastPanelKey = key;
    $('legend').innerHTML = presentList.map(f => {
      const F = H.FACTIONS[f];
      const name = (phase.legend && phase.legend[f]) || F.name;
      return `<li><span class="sw${F.hatch ? ' hatch' : ''}" style="background-color:${F.color}"></span><span>${esc(name)}</span></li>`;
    }).join('') + `<li><span class="sw" style="background:#f1e7cf"></span><span>${esc(H.OTHER_LABEL || 'Andere Völker (nicht beteiligt)')}</span></li>`;
    $('minilegend').innerHTML = presentList.map(f => `<span><i style="background:${H.FACTIONS[f].color}"></i>${esc(H.FACTIONS[f].short || H.FACTIONS[f].name)}</span>`).join('');
    // Herrscher
    let html = '';
    for (const g of RULER_GROUPS) {
      const list = H.RULERS.filter((r, i) => r[0] === g && t >= RULER_T[i][0] - 1e-6 && t < RULER_T[i][1]);
      if (!list.length) continue;
      const gc = GROUP_COLOR[g] && H.FACTIONS[GROUP_COLOR[g]] ? H.FACTIONS[GROUP_COLOR[g]].color : '#8b7b5a';
      html += `<div class="rgroup"><div class="gname"><span class="sw" style="width:12px;height:12px;border-radius:50%;background:${gc}"></span>${esc(g)}</div>`;
      if (H.RULER_NOTES[g]) html += `<div class="gnote">${esc(H.RULER_NOTES[g])}</div>`;
      for (const r of list) {
        const c = r[4] !== '-' && H.FACTIONS[r[4]] ? H.FACTIONS[r[4]].color : '#8b7b5a';
        html += `<div class="ruler" style="--c:${c}"><span class="rn">${esc(r[1])}</span><span class="rr">${esc(r[5])}, ${r[2] === r[3] ? fmtDataYear(r[2]) : fmtDataYear(r[2]) + '–' + fmtDataYear(r[3])}</span></div>`;
      }
      html += '</div>';
    }
    $('rulers').innerHTML = html;
  }
  function updateProgress() {
    const n = H.EVENTS.length, s = H.EVENTS.filter(e => saved.seen[e.id]).length;
    let html = `<div>Entdeckte Ereignisse: <b>${s} von ${n}</b></div><div class="bar"><div style="width:${(100 * s / n).toFixed(1)}%"></div></div>`;
    html += '<div style="margin-top:8px">Quiz:</div>';
    for (const ph of H.PHASES) {
      const st = saved.quiz[ph.id] || 0;
      html += `<div style="display:flex;justify-content:space-between"><span>${esc(ph.name)}</span><span aria-label="${st} von 3 Sternen">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</span></div>`;
    }
    $('progress').innerHTML = html;
  }
  $('symbols').innerHTML = Object.values(KINDS).map(([s, n]) => `<li><span class="sym">${s}</span>${esc(n)}</li>`).join('') +
    `<li><span class="lineS"></span>Heereszug</li><li><span class="lineS d"></span>Flotte</li>` +
    `<li><span class="lineS" style="border-top-width:2px"></span>Grenze zwischen Gegnern</li>`;

  // ---------- Zeitstrahl ----------
  const track = $('track');
  const xOfT = t => (t - state.range.from) / (state.range.to - state.range.from);
  const tOfX = f => state.range.from + f * (state.range.to - state.range.from);
  function buildRanges() {
    const all = [{ id: 'all', name: 'Alles ' + (H.ALL_LABEL || ''), color: '#2a2318', from: H.START, to: H.END }].concat(H.PHASES.map(p => ({
      id: p.id, name: p.name, color: p.color, from: p.from, to: p.to
    })));
    $('ranges').innerHTML = all.map(r => `<button class="rchip" role="tab" data-id="${r.id}" aria-selected="${r.id === state.range.id}"><span class="dot" style="background:${r.color}"></span>${esc(r.name)}</button>`).join('');
    $('ranges').onclick = e => {
      const b = e.target.closest('.rchip');
      if (!b) return;
      stopPlay();
      const r = all.find(x => x.id === b.dataset.id);
      state.range = { id: r.id, from: r.from, to: r.to };
      [...$('ranges').children].forEach(c => c.setAttribute('aria-selected', c.dataset.id === r.id));
      buildTimeline();
      if (r.id === 'all') { setTime(H.START); flyTo(viewFor(H.VIEW[0], H.VIEW[1], H.VIEW[2]), 900); }
      else {
        const ph = PHASE_BY_ID[r.id];
        const first = H.EVENTS.find(e => e.t >= r.from);
        setTime(Math.max(r.from, first ? first.t - 0.2 : r.from));
        flyTo(viewFor(ph.view[0], ph.view[1], ph.view[2]), 1000);
      }
    };
  }
  function buildTimeline() {
    const { from, to } = state.range;
    $('bands').innerHTML = H.PHASES.map(p => {
      const a = clamp(xOfT(p.from), 0, 1), b = clamp(xOfT(p.to), 0, 1);
      if (b <= a) return '';
      return `<div class="band" style="left:${a * 100}%;width:${(b - a) * 100}%;background:${p.color}" title="${esc(p.name)}"></div>`;
    }).join('');
    const span = to - from;
    const w = track.clientWidth || 600;
    const steps = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000];
    const labelW = mixedEra ? 52 : 38;
    let step = steps.find(st => w / (span / st) >= labelW) || 1000;
    const ticks = [];
    const mixed = from < 0 && to > 0;
    const lab = (y, bc) => mixed ? y + (bc ? ' v.' : ' n.') : String(y);
    // Jahre v. Chr.
    if (from < 0) {
      for (let y = Math.ceil(-Math.min(to, -1e-9) / step) * step; y <= -from + 1e-9; y += step) {
        if (y <= 0) continue;
        const t = -y;
        if (t >= from - 1e-6 && t <= to + 1e-6) ticks.push(`<span class="tick" style="left:${xOfT(t) * 100}%">${lab(y, true)}</span>`);
      }
    }
    // Jahre n. Chr.
    if (to > 0) {
      for (let y = Math.max(step, Math.ceil((Math.max(from, 0) + 1) / step) * step); y - 1 <= to + 1e-9; y += step) {
        const t = y - 1;
        if (t >= from - 1e-6) ticks.push(`<span class="tick" style="left:${xOfT(t) * 100}%">${lab(y, false)}</span>`);
      }
    }
    $('ticks').innerHTML = ticks.join('');
    $('evmarks').innerHTML = eventsInRange().map(e => `<button class="evm${e.key ? ' key' : ''}${saved.seen[e.id] ? ' seen' : ''}" data-id="${e.id}" style="left:${xOfT(e.t) * 100}%;border-color:${PHASE_BY_ID[e.c].color}" aria-label="${esc(e.title)}, ${esc(e.date)}"></button>`).join('');
    updateTimelineHandle();
  }
  function updateTimelineHandle() {
    const f = clamp(xOfT(state.t), 0, 1);
    $('handle').style.left = (f * 100) + '%';
    const b = $('bubble');
    b.style.left = '0';
    const w = track.clientWidth;
    const bw = b.offsetWidth;
    const px = f * w;
    const shift = clamp(px - bw / 2, -6, w - bw + 6) - (px - bw / 2);
    b.style.transform = `translateX(calc(-50% + ${shift}px))`;
    document.querySelectorAll('.evm.cur').forEach(e => e.classList.remove('cur'));
    if (state.focusId) { const m = document.querySelector(`.evm[data-id="${state.focusId}"]`); if (m) m.classList.add('cur'); }
  }
  // Tooltip für Ereignismarken
  const tip = document.createElement('div');
  tip.className = 'evtip'; tip.hidden = true; document.body.appendChild(tip);
  $('evmarks').addEventListener('pointerover', e => {
    const m = e.target.closest('.evm'); if (!m) return;
    const ev = EV_BY_ID[m.dataset.id];
    const r = m.getBoundingClientRect();
    tip.textContent = ev.date + ': ' + ev.title;
    tip.style.left = clamp(r.left + r.width / 2, 120, window.innerWidth - 120) + 'px';
    tip.style.top = (r.top - 6) + 'px';
    tip.hidden = false;
  });
  $('evmarks').addEventListener('pointerout', () => { tip.hidden = true; });

  let tlDrag = null;
  track.addEventListener('pointerdown', e => {
    stopPlay();
    const m = e.target.closest('.evm');
    if (m) { e.preventDefault(); tip.hidden = true; gotoEvent(EV_BY_ID[m.dataset.id], true); return; }
    tlDrag = { id: e.pointerId, phase: state.phase && state.phase.id };
    track.setPointerCapture(e.pointerId);
    dragTime(e);
  });
  track.addEventListener('pointermove', e => { if (tlDrag && e.pointerId === tlDrag.id) dragTime(e); });
  const endDrag = e => {
    if (!tlDrag || e.pointerId !== tlDrag.id) return;
    const startPhase = tlDrag.phase;
    tlDrag = null;
    // Einrasten auf nahe Ereignisse
    const r = track.getBoundingClientRect();
    let best = null, bd = 12;
    for (const ev of eventsInRange()) {
      const d = Math.abs(r.left + xOfT(ev.t) * r.width - e.clientX);
      if (d < bd) { bd = d; best = ev; }
    }
    if (best) { gotoEvent(best, true); return; }
    const ev = state.focusId && EV_BY_ID[state.focusId];
    if (ev) flyTo(cameraForEvent(ev), 1000);
    else if (state.phase.id !== startPhase) { const v = state.phase.view; flyTo(viewFor(v[0], v[1], v[2]), 1000); }
  };
  track.addEventListener('pointerup', endDrag);
  track.addEventListener('pointercancel', endDrag);
  function dragTime(e) {
    const r = track.getBoundingClientRect();
    const f = clamp((e.clientX - r.left) / r.width, 0, 1);
    setTime(tOfX(f));
    hideHint();
  }
  track.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); stopPlay(); if (e.shiftKey) setTime(state.t + 1); else stepEvent(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); stopPlay(); if (e.shiftKey) setTime(state.t - 1); else stepEvent(-1); }
  });
  $('prevEv').onclick = () => { stopPlay(); stepEvent(-1); hideHint(); };
  $('nextEv').onclick = () => { if (state.playing) { state.skip = true; return; } stepEvent(1); hideHint(); };
  $('play').onclick = () => { hideHint(); if (state.playing) stopPlay(); else startPlay(); };

  // ---------- Geführte Tour ----------
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  function animateTime(to, ms) {
    const from = state.t;
    const t0 = performance.now();
    const tok = state.playToken;
    return new Promise(res => {
      const step = now => {
        if (tok !== state.playToken) return res(false);
        const k = ms ? clamp((now - t0) / ms, 0, 1) : 1;
        setTime(from + (to - from) * k);
        if (k < 1) requestAnimationFrame(step); else res(true);
      };
      requestAnimationFrame(step);
    });
  }
  async function startPlay() {
    state.playing = true;
    const tok = ++state.playToken;
    $('play').classList.add('on'); $('play').textContent = '⏸'; $('play').setAttribute('aria-label', 'Tour anhalten');
    let list = eventsInRange();
    if (!list.length) list = H.EVENTS;
    let i = list.findIndex(e => e.t > state.t + 0.001);
    if (state.focusId && state.dismissed !== state.focusId && list.findIndex(e => e.id === state.focusId) >= 0 && state.t - EV_BY_ID[state.focusId].t < 0.01) {
      i = list.findIndex(e => e.id === state.focusId) + 1;
    }
    if (i < 0) i = 0;
    for (; i < list.length; i++) {
      if (tok !== state.playToken) return;
      const ev = list[i];
      state.skip = false;
      const dt = Math.abs(ev.t - state.t);
      const ms = clamp(dt * 260, 500, 2600);
      state.dismissed = null;
      flyTo(cameraForEvent(ev), Math.max(ms, 1000));
      await animateTime(ev.t + 0.0001, ms);
      if (tok !== state.playToken) return;
      state.cardFor = null; updateCard();
      await sleep(400);
      if (prefs.speech && 'speechSynthesis' in window) {
        speakEvent(ev);
        while (speaking && tok === state.playToken && !state.skip) await sleep(250);
        await sleep(700);
      } else {
        const words = (ev.text + ' ' + (ev.result || '') + ' ' + (ev.folge || '')).split(/\s+/).length;
        const wait = clamp(words * 330, 7000, 26000);
        const t0 = performance.now();
        while (performance.now() - t0 < wait && tok === state.playToken && !state.skip) await sleep(200);
      }
      if (state.skip) stopSpeak();
    }
    if (tok === state.playToken) stopPlay();
  }
  function stopPlay() {
    if (!state.playing) return;
    state.playing = false;
    state.playToken++;
    $('play').classList.remove('on'); $('play').textContent = '▶'; $('play').setAttribute('aria-label', 'Geführte Tour abspielen');
  }

  // ---------- Vorlesen ----------
  let speaking = false;
  let voice = null;
  function pickVoice() {
    if (!('speechSynthesis' in window)) return;
    const vs = speechSynthesis.getVoices().filter(v => /^de(-|_|$)/i.test(v.lang));
    const score = v => (/premium|enhanced|natural|neural|online/i.test(v.name) ? 10 : 0) + (/google/i.test(v.name) ? 4 : 0) + (/anna|petra|helena|katja|marlene|vicki/i.test(v.name) ? 2 : 0) - (/eddy|flo|grandpa|grandma|reed|rocko|sandy|shelley|albert|bad|bahh|bells|boing|bubbles|cellos|wobble|jester|organ|superstar|trinoids|whisper|zarvox/i.test(v.name) ? 20 : 0);
    voice = vs.sort((a, b) => score(b) - score(a))[0] || null;
  }
  if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  function speak(text) {
    if (!('speechSynthesis' in window)) return;
    stopSpeak();
    const parts = text.replace(/v\. Chr\./g, 'vor Christus').replace(/n\. Chr\./g, 'nach Christus').replace(/ca\./g, 'circa').replace(/u\. a\./g, 'unter anderem')
      .match(/[^.!?:]+[.!?:]*/g) || [text];
    speaking = true;
    setSpeakBtn();
    let i = 0;
    const next = () => {
      if (!speaking) return;
      if (i >= parts.length) { speaking = false; setSpeakBtn(); return; }
      const u = new SpeechSynthesisUtterance(parts[i++].trim());
      u.lang = 'de-DE'; if (voice) u.voice = voice; u.rate = 0.92;
      u.onend = next; u.onerror = () => { speaking = false; setSpeakBtn(); };
      speechSynthesis.speak(u);
    };
    next();
  }
  function speakEvent(ev) {
    if (!ev) return;
    const l = lehreOf(ev);
    speak(`${ev.title}. ${ev.date}. ${ev.text} ${ev.result || ''} ${ev.folge ? 'Folge: ' + ev.folge : ''} ${l ? LART[l[0]][1] + ': ' + l[1] + '. ' + l[2] : ''}`);
  }
  function stopSpeak() {
    if (!speaking) return;
    speaking = false;
    try { speechSynthesis.cancel(); } catch (e) { /* egal */ }
    setSpeakBtn();
  }
  function setSpeakBtn() {
    const b = card.querySelector('[data-act="speak"]');
    if (b) b.textContent = speaking ? '⏹ Stopp' : '🔊 Vorlesen';
  }

  // ---------- Karte bedienen ----------
  const pointers = new Map();
  let dragMoved = false, pinch = null, lastTap = 0;
  svg.addEventListener('pointerdown', e => {
    svg.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY });
    dragMoved = false;
    state.anim = null;
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), s: state.view.s };
    }
    svg.classList.add('dragging');
  });
  svg.addEventListener('pointermove', e => {
    const p = pointers.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX; p.y = e.clientY;
    if (Math.hypot(p.x - p.sx, p.y - p.sy) > 5) dragMoved = true;
    if (pointers.size === 1 && dragMoved) {
      state.view.cx -= dx / state.view.s; state.view.cy -= dy / state.view.s;
      state.view = clampView(state.view);
      requestRender();
    } else if (pointers.size === 2 && pinch) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      const r = svg.getBoundingClientRect();
      const mx = (a.x + b.x) / 2 - r.left, my = (a.y + b.y) / 2 - r.top;
      const target = pinch.s * d / pinch.d;
      zoomAt(mx, my, target / state.view.s);
      // Mitte mitbewegen
      state.view.cx -= dx / 2 / state.view.s; state.view.cy -= dy / 2 / state.view.s;
    }
  });
  const upPtr = e => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = null;
    if (!pointers.size) svg.classList.remove('dragging');
    if (dragMoved) { hideHint(); stopPlay(); }
  };
  svg.addEventListener('pointerup', e => {
    if (!dragMoved && pointers.size === 1 && e.pointerType === 'touch') {
      const now = Date.now();
      if (now - lastTap < 300) { const r = svg.getBoundingClientRect(); zoomAt(e.clientX - r.left, e.clientY - r.top, 2); }
      lastTap = now;
    }
    upPtr(e);
  });
  svg.addEventListener('pointercancel', upPtr);
  svg.addEventListener('dblclick', e => { const r = svg.getBoundingClientRect(); zoomAt(e.clientX - r.left, e.clientY - r.top, e.shiftKey ? 0.5 : 2); });
  svg.addEventListener('wheel', e => {
    e.preventDefault();
    const r = svg.getBoundingClientRect();
    const k = Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0022));
    zoomAt(e.clientX - r.left, e.clientY - r.top, k);
    hideHint();
  }, { passive: false });
  $('zIn').onclick = () => zoomAt(state.W / 2, state.Hh / 2, 1.6);
  $('zOut').onclick = () => zoomAt(state.W / 2, state.Hh / 2, 1 / 1.6);
  $('zHome').onclick = () => flyTo(viewFor(H.VIEW[0], H.VIEW[1], H.VIEW[2]), 800);

  document.addEventListener('keydown', e => {
    if (e.target.closest && e.target.closest('input, textarea')) return;
    if (!$('modal').hidden) { if (e.key === 'Escape') closeModal(); return; }
    if (state.quiz) { if (e.key === 'Escape') endQuiz(); return; }
    if (e.target === track) return;
    if (e.key === 'ArrowRight') { stopPlay(); e.shiftKey ? setTime(state.t + 1) : stepEvent(1); }
    else if (e.key === 'ArrowLeft') { stopPlay(); e.shiftKey ? setTime(state.t - 1) : stepEvent(-1); }
    else if (e.key === ' ' && e.target === document.body) { e.preventDefault(); state.playing ? stopPlay() : startPlay(); }
    else if (e.key === '+' || e.key === '=') zoomAt(state.W / 2, state.Hh / 2, 1.4);
    else if (e.key === '-') zoomAt(state.W / 2, state.Hh / 2, 1 / 1.4);
    else if (e.key === 'Escape' && !card.hidden) { state.dismissed = state.focusId; updateCard(); }
  });

  function hideHint() { $('hint').classList.add('gone'); }

  // ---------- Seitenleiste mobil ----------
  function setSpeech(on) {
    prefs.speech = !!on; savePrefs();
    $('optSpeak').checked = prefs.speech;
    const b = $('btnSpeak');
    b.setAttribute('aria-pressed', prefs.speech);
    b.classList.toggle('on', prefs.speech);
    b.querySelector('.ico').textContent = prefs.speech ? '🔊' : '🔇';
    b.title = prefs.speech ? 'Sprachausgabe ist an (klicken zum Ausschalten)' : 'Sprachausgabe ist aus (klicken zum Einschalten)';
  }
  if ('speechSynthesis' in window) {
    setSpeech(prefs.speech);
    $('optSpeak').onchange = e => { setSpeech(e.target.checked); if (!prefs.speech) stopSpeak(); };
    $('btnSpeak').onclick = () => {
      setSpeech(!prefs.speech);
      if (!prefs.speech) stopSpeak();
      else if (!card.hidden && state.focusId && !state.quiz) speakEvent(EV_BY_ID[state.focusId]);
    };
  } else {
    $('optSpeak').disabled = true;
    $('btnSpeak').hidden = true;
  }
  $('optImages').checked = prefs.images;
  $('optImages').onchange = e => { prefs.images = e.target.checked; savePrefs(); state.cardFor = null; updateCard(); };
  $('btnPanel').onclick = () => $('panel').classList.toggle('open');
  $('closePanel').onclick = () => $('panel').classList.remove('open');

  // ---------- Modale Fenster ----------
  function openModal(title, html) {
    $('modalTitle').textContent = title;
    $('modalBody').innerHTML = html;
    $('modal').hidden = false;
    $('modalClose').focus();
  }
  function closeModal() { $('modal').hidden = true; }
  $('modalClose').onclick = closeModal;
  $('modal').addEventListener('click', e => { if (e.target === $('modal')) closeModal(); });

  function showOverview(id) {
    const ov = H.OVERVIEW[id];
    const tabs = H.PHASES.map(p => `<button class="rchip" data-ov="${p.id}" aria-selected="${p.id === id}"><span class="dot" style="background:${p.color}"></span>${esc(p.name)}</button>`).join('');
    const li = a => a.map(x => `<li>${esc(x)}</li>`).join('');
    const chain = H.EVENTS.filter(e => e.c === id && e.key).map(e => `<span>${shortYear(e.t)}: ${esc(e.title)}</span>`).join('<span style="border:none;background:none;padding:0">→</span>');
    openModal(ov.title, `
      <div class="tabs">${tabs}</div>
      <div class="ovgrid">
        <div class="ovbox u"><h4>Ursachen</h4><ul>${li(ov.ursachen)}</ul></div>
        <div class="ovbox v"><h4>Verlauf</h4><ul>${li(ov.verlauf)}</ul></div>
        <div class="ovbox f"><h4>Folgen</h4><ul>${li(ov.folgen)}</ul></div>
      </div>
      <div class="merk">${esc(ov.merksatz)}</div>
      <div class="chain">${chain}</div>
      ${lehrenListHTML(H.EVENTS.filter(e => e.c === id))}
      <div class="qnav" style="margin-top:14px">
        <button class="btn" data-ovgo="${id}">🗺️ Auf der Karte erkunden</button>
        ${Object.keys(LEHREN).length ? '<button class="btn" data-lehren="1">💡 Alle Lehren der Epoche</button>' : ''}
        <button class="btn primary" data-ovquiz="${id}">❓ Quiz dazu</button>
      </div>`);
    $('modalBody').onclick = e => {
      const t = e.target.closest('[data-ov]');
      if (t) return showOverview(t.dataset.ov);
      const g = e.target.closest('[data-ovgo]');
      if (g) { closeModal(); const chip = document.querySelector(`.rchip[data-id="${g.dataset.ovgo}"]`); if (chip) chip.click(); return; }
      const q = e.target.closest('[data-ovquiz]');
      if (q) { closeModal(); startQuiz(q.dataset.ovquiz); return; }
      if (e.target.closest('[data-lehren]')) return showLehren();
      const ge = e.target.closest('[data-goev]');
      if (ge) { closeModal(); gotoEvent(EV_BY_ID[ge.dataset.goev]); }
    };
  }
  function lehrenListHTML(evs, head = true) {
    const items = evs.filter(lehreOf).map(ev => {
      const l = lehreOf(ev);
      return `<li class="${l[0]}"><button class="lehrelink" data-goev="${ev.id}"><span class="li" aria-hidden="true">${LART[l[0]][0]}</span><span><b>${esc(l[1])}</b><small>${shortYear(ev.t)} · ${esc(ev.title)}</small></span></button></li>`;
    }).join('');
    return items ? `<div class="lehrenlist">${head ? '<h4>💡 Lehren</h4>' : ''}<ul>${items}</ul></div>` : '';
  }
  function showLehren() {
    const parts = H.PHASES.map(p => {
      const html = lehrenListHTML(H.EVENTS.filter(e => e.c === p.id), false);
      return html ? `<h3 class="lphase"><span class="dot" style="background:${p.color}"></span>${esc(p.name)}</h3>${html}` : '';
    }).join('');
    openModal('Lehren aus der Geschichte', `<p class="lintro">Kluge Züge, die sich auf andere Lagen übertragen lassen, und Fehler, die vermeidbar gewesen wären. Tippe auf eine Lehre, um das Ereignis auf der Karte zu sehen.</p>
      <div class="llegend"><span>🧠 Kluger Zug</span><span>⚠️ Vermeidbarer Fehler</span><span>💡 Lehre</span>${Object.values(LEHREN).some(l => l[0] === 'm') ? '<span>📜 Machiavellis Lehre</span>' : ''}</div>${parts}`);
    $('modalBody').onclick = e => {
      const ge = e.target.closest('[data-goev]');
      if (ge) { closeModal(); gotoEvent(EV_BY_ID[ge.dataset.goev]); }
    };
  }
  $('btnOverview').onclick = () => { stopPlay(); showOverview(state.phase.id); };

  // ---------- Quiz ----------
  const qbar = $('quizbar');
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function quizMenu() {
    stopPlay(); hideHint();
    state.quiz = { menu: true };
    document.body.classList.add('quizmode');
    applyTime();
    const opts = H.PHASES.map(p => {
      const st = saved.quiz[p.id] || 0;
      return `<button class="btn" data-qs="${p.id}"><span class="dot" style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${p.color}"></span>${esc(p.name)} <span style="color:#b8860b">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</span></button>`;
    }).join('');
    qbar.innerHTML = `<div class="qhead"><span>Quiz</span><button class="iconbtn" data-qx aria-label="Quiz beenden">✕</button></div>
      <div class="qq">Welchen Abschnitt möchtest du üben?</div>
      <div class="qsel">${opts}<button class="btn primary" data-qs="mix" style="grid-column:1/-1">🎲 Alles gemischt</button></div>`;
    qbar.hidden = false;
  }
  function startQuiz(c) {
    stopPlay(); hideHint();
    let pool = c === 'mix' ? H.QUIZ : H.QUIZ.filter(q => q.c === c);
    pool = shuffle(pool).slice(0, 8);
    state.quiz = { c, list: pool, i: 0, res: [], wrong: [] };
    document.body.classList.add('quizmode');
    $('panel').classList.remove('open');
    applyTime();
    showQuestion();
  }
  function clearQPins() {
    gQ.innerHTML = '';
    if (state.quiz) { state.quiz.pins = null; state.quiz.hide = null; }
  }
  function showQuestion() {
    const Q = state.quiz;
    clearQPins();
    const q = Q.list[Q.i];
    const order = shuffle(q.a.map((a, i) => i));
    Q.order = order; Q.answered = false;
    const letters = 'ABCD';
    const prog = Q.list.map((_, i) => `<i class="${i < Q.i ? (Q.res[i] ? 'ok' : 'bad') : i === Q.i ? 'cur' : ''}"></i>`).join('');
    let optsHtml;
    if (q.type === 'where') {
      // Kandidaten auf der Karte zeigen
      Q.pins = []; Q.hide = {};
      const ev = EV_BY_ID[q.ev];
      setTime(Math.max(PHASE_BY_ID[q.c].from, ev.t - 0.3));
      let minx = Infinity, miny = Infinity, maxx = -Infinity, maxy = -Infinity;
      order.forEach((ai, k) => {
        const pl = PLACE_BY_ID[q.a[ai]];
        const [x, y] = proj(pl[1], pl[2]);
        Q.hide[pl[0]] = 1;
        minx = Math.min(minx, x); maxx = Math.max(maxx, x); miny = Math.min(miny, y); maxy = Math.max(maxy, y);
        const g = svgEl('g', { class: 'qpin', role: 'button' }, gQ);
        const line = svgEl('line', { x1: 0, y1: 0, x2: 0, y2: 0, stroke: '#2a2318', 'stroke-width': 1.5 }, g);
        const dot = svgEl('circle', { r: 3.5, class: 'qdot' }, g);
        svgEl('circle', { r: 15 }, g);
        const tx = svgEl('text', {}, g); tx.textContent = letters[k];
        g.addEventListener('click', e => { if (dragMoved) return; e.stopPropagation(); answer(k); });
        Q.pins.push({ x, y, g, k, place: pl, line, dot });
      });
      Q.fit = [minx, miny, maxx, maxy];
      optsHtml = order.map((ai, k) => `<button class="qopt" data-k="${k}"><span class="ql">${letters[k]}</span><span class="qn">Ort ${letters[k]}</span></button>`).join('');
    } else {
      if (q.type === 'mc') { const ev = EV_BY_ID[q.ev]; setTime(Math.max(PHASE_BY_ID[q.c].from, ev.t - 0.3)); }
      optsHtml = order.map((ai, k) => `<button class="qopt" data-k="${k}"><span class="ql">${letters[k]}</span><span>${esc(q.a[ai])}</span></button>`).join('');
    }
    qbar.innerHTML = `<div class="qhead"><div class="qprog">${prog}</div><span>Frage ${Q.i + 1} von ${Q.list.length}</span><button class="iconbtn" data-qx aria-label="Quiz beenden">✕</button></div>
      <div class="qq">${q.type === 'where' ? '📍 ' : q.type === 'when' ? '⏳ ' : ''}${esc(q.q)}</div>
      ${q.type === 'where' ? '<div style="font-size:13px;color:#6d604b;margin:-4px 0 8px">Tippe auf den richtigen Buchstaben auf der Karte oder hier.</div>' : ''}
      <div class="qopts">${optsHtml}</div><div id="qfb"></div>`;
    qbar.hidden = false;
    if (Q.fit) {
      const [minx, miny, maxx, maxy] = Q.fit;
      Q.fit = null;
      const mr = $('mapwrap').getBoundingClientRect();
      const bottom = Math.min(state.Hh, qbar.getBoundingClientRect().top - mr.top) - 30;
      const area = [40, 40, state.W - 40, Math.max(bottom, 160)];
      const s = Math.min((area[2] - area[0]) / Math.max(maxx - minx, 1), (area[3] - area[1]) / Math.max(maxy - miny, 1), state.s0 * state.zf * 9);
      const ax = (area[0] + area[2]) / 2, ay = (area[1] + area[3]) / 2;
      flyTo({ s, cx: (minx + maxx) / 2 - (ax - state.W / 2) / s, cy: (miny + maxy) / 2 - (ay - state.Hh / 2) / s }, 900);
    }
    requestRender();
  }
  function answer(k) {
    const Q = state.quiz;
    if (!Q || Q.answered) return;
    Q.answered = true;
    const q = Q.list[Q.i];
    const okK = Q.order.indexOf(q.ok);
    const right = k === okK;
    Q.res[Q.i] = right;
    if (!right) Q.wrong.push(q);
    qbar.querySelectorAll('.qopt').forEach(b => {
      const kk = +b.dataset.k;
      b.disabled = true;
      if (kk === okK) b.classList.add('ok'); else if (kk === k) b.classList.add('bad');
    });
    if (Q.pins) {
      for (const p of Q.pins) {
        p.g.classList.toggle('ok', p.k === okK);
        p.g.classList.toggle('bad', p.k === k && !right);
        const t = svgEl('text', { x: 20, y: 1, 'text-anchor': 'start', style: 'font-size:13px;font-weight:600;paint-order:stroke;stroke:#fbf7ee;stroke-width:3px' }, p.g);
        t.textContent = p.place[3];
      }
      qbar.querySelectorAll('.qopt').forEach(b => { const p = Q.pins[+b.dataset.k]; b.querySelector('.qn').textContent = p.place[3]; });
    }
    $('qfb').innerHTML = `<div class="qfb ${right ? 'ok' : 'bad'}"><b>${right ? '✅ Richtig!' : '❌ Leider falsch.'}</b> ${esc(q.why)}</div>
      <div class="qnav"><button class="btn primary" data-qn>${Q.i + 1 < Q.list.length ? 'Weiter ➜' : 'Ergebnis ansehen'}</button></div>`;
    qbar.querySelector('[data-qn]').focus();
  }
  function quizEnd() {
    const Q = state.quiz;
    clearQPins();
    const n = Q.list.length, ok = Q.res.filter(Boolean).length;
    const r = ok / n;
    const stars = r >= 0.9 ? 3 : r >= 0.7 ? 2 : r >= 0.5 ? 1 : 0;
    if (Q.c !== 'mix') { saved.quiz[Q.c] = Math.max(saved.quiz[Q.c] || 0, stars); persist(); updateProgress(); }
    const wrong = Q.wrong.map(q => `<li>${esc(q.q)} <button class="cbtn" style="border:1px solid #d9ccb0;background:#fff;border-radius:999px;padding:2px 9px" data-qev="${q.ev}">auf der Karte ansehen</button></li>`).join('');
    qbar.innerHTML = `<div class="qhead"><span>Ergebnis</span><button class="iconbtn" data-qx aria-label="Quiz beenden">✕</button></div>
      <div class="qend"><div class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
      <div class="qq">${ok} von ${n} richtig! ${stars === 3 ? 'Hervorragend!' : stars === 2 ? 'Sehr gut!' : stars === 1 ? 'Gut gemacht, übe noch etwas.' : 'Schau dir die Ereignisse noch einmal an.'}</div></div>
      ${wrong ? `<div style="font-size:14px"><b>Das kannst du noch einmal ansehen:</b><ul style="padding-left:18px;margin:6px 0">${wrong}</ul></div>` : ''}
      <div class="qnav"><button class="btn" data-qmenu>Anderes Quiz</button><button class="btn primary" data-qx>Fertig</button></div>`;
  }
  function endQuiz() {
    clearQPins();
    state.quiz = null;
    qbar.hidden = true;
    document.body.classList.remove('quizmode');
    applyTime();
    buildTimeline();
  }
  qbar.addEventListener('click', e => {
    const t = e.target;
    if (t.closest('[data-qx]')) return endQuiz();
    if (t.closest('[data-qmenu]')) return quizMenu();
    const s = t.closest('[data-qs]'); if (s) return startQuiz(s.dataset.qs);
    const o = t.closest('.qopt'); if (o && !o.disabled) return answer(+o.dataset.k);
    if (t.closest('[data-qn]')) { const Q = state.quiz; Q.i++; if (Q.i < Q.list.length) showQuestion(); else quizEnd(); return; }
    const ev = t.closest('[data-qev]');
    if (ev) { endQuiz(); gotoEvent(EV_BY_ID[ev.dataset.qev], true); }
  });
  $('btnQuiz').onclick = () => { closeModal(); quizMenu(); };

  // ---------- Start ----------
  function onResize() {
    const oldS0 = state.s0;
    const z = state.view.s / oldS0;
    measure();
    state.view.s = state.s0 * (isFinite(z) ? z : 1);
    state.view = clampView(state.view);
    buildTimeline();
    requestRender();
  }
  window.addEventListener('resize', onResize);
  measure();
  state.view = viewFor(narrow() && H.VIEW_MOBILE ? H.VIEW_MOBILE[0] : H.VIEW[0], narrow() && H.VIEW_MOBILE ? H.VIEW_MOBILE[1] : H.VIEW[1], H.VIEW[2]);
  buildRanges();
  buildTimeline();
  updateProgress();
  setTime(H.START);
  setTimeout(hideHint, 9000);
  // Für Tests und Lehrkräfte: #jahr=480 oder #ereignis=salamis480 in der Adresse
  const hp = new URLSearchParams(location.hash.slice(1));
  if (hp.get('ereignis') && EV_BY_ID[hp.get('ereignis')]) gotoEvent(EV_BY_ID[hp.get('ereignis')], true);
  else if (hp.get('abschnitt') && PHASE_BY_ID[hp.get('abschnitt')]) { const chip = document.querySelector(`.rchip[data-id="${hp.get('abschnitt')}"]`); if (chip) chip.click(); }
  else if (hp.get('jahr')) { const m = /^(-?\d+)\s*(v|n)?/.exec(hp.get('jahr')) || [0, 0]; const yy = Math.abs(+m[1]); setTime((m[2] === 'n' ? yy - 1 : -yy) + 0.5); const ev = state.focusId && EV_BY_ID[state.focusId]; if (ev) flyTo(cameraForEvent(ev), 1000); }
  window.HELLAS = { state, setTime, gotoEvent, flyTo, viewFor, startQuiz };
})();
