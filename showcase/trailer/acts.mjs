// What happens in each shot. Runs inside the game page and plays the real game: real roofs, real pointer events, the real show code.
// Roofs lie in the plane y = 0, one tile is one unit, the middle of the roof is 0, 0. The clock tower and the square stand at x 10, z -23.
export const KIT = ({ SKY, FANS, BEAT, FPS }) => {
  window.SKYX = SKY.filter(e => e.b < 46).map(e => e.x);
  const M = window.__mf, { G, VIEW, LEVELS, SV } = M, $ = id => document.getElementById(id), dt = 1000 / FPS;
  const st = document.createElement('style'); st.textContent = `#hud header,#note,#toast,#tools,#b-listen,#b-strike,#c-left{display:none!important}#hud::before{display:none}footer{grid-template-columns:minmax(0,1fr)!important;left:260px!important;right:260px!important;bottom:34px!important}
    #cue{height:92px!important;grid-template-columns:52px 1fr!important;zoom:1.35}#warn,#title,#splash{display:none!important}#win{display:none!important}.nohud #hud{display:none!important}.notags #tags{display:none!important}#b-story{display:none!important}#s-text{font-size:78px!important;line-height:1.28!important}#story>div{max-width:1400px!important}
    #hand{position:fixed;left:0;top:0;width:74px;height:74px;margin:-8px 0 0 -14px;opacity:0;pointer-events:none;z-index:50;filter:drop-shadow(0 5px 9px #000b)}
    .lab{position:fixed;transform:translate(-50%,0);display:flex;flex-direction:column;align-items:center;gap:6px;font:800 76px/1 Phudu,sans-serif;color:#ffe9bd;text-shadow:0 3px 22px #000d,0 0 6px #000a}.lab .sym{position:static!important;width:76px!important;height:76px!important;margin:0!important;filter:drop-shadow(0 0 1.5px #ffe9bd) drop-shadow(0 0 18px #000)}`; document.head.appendChild(st);
  const hand = document.createElement('div'); hand.id = 'hand'; hand.innerHTML = '<svg viewBox="0 0 32 32" width="74" height="74"><path d="M10 3.200c1.500 0 2.600 1.100 2.600 2.600v7.300l1-.1c.8 0 1.500.4 1.900 1 .4-.3.900-.4 1.400-.4 1 0 1.800.6 2.100 1.400.4-.2.800-.3 1.200-.3 1.500 0 2.600 1.200 2.600 2.600v5.200c0 4-2.700 7-6.800 7h-2.100c-2.500 0-4.300-1-5.700-3l-4.200-6c-.8-1.200-.5-2.600.5-3.300 1-.7 2.200-.5 3 .4V5.800c0-1.500 1-2.600 2.500-2.600z" fill="#fff6df" stroke="#232a4a" stroke-width="1.700" stroke-linejoin="round"/></svg>'; document.body.appendChild(hand);
  const S = window.S = { dt, BEAT };
  S.seed = n => { let s = n | 0; Math.random = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  S.sm = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); }; S.lin = x => Math.min(1, Math.max(0, x));
  S.cam = (a, b, u) => VIEW.eye(a.map((v, i) => v + (b[i] - v) * u));
  S.cls = (...c) => { document.body.className = c.join(' '); };
  S.dark = async sec => { window.__dark = 1; for (let n = Math.round(sec * 1000 / dt); n--;) { if (S.each) S.each(); await __clock.step(dt); } window.__dark = 0; };   // time passes, nothing is drawn
  S.clean = () => { VIEW.calmDown(); S.each = null; window.__fresh = 1; };
  const D = (w, q) => ({ R: 1, L: -1, U: -w, D: w })[q];
  S.roof = k => { M.openRoof(k, true); M.closeModal(); $('hud').classList.remove('off'); };
  S.route = (k, seg) => { const w = G.B.w, [x, y, m] = LEVELS[k].sol[seg]; let i = y * w + x; const o = [i]; for (const q of m) o.push(i += D(w, q)); return o; };
  S.lay = (k, n = 99) => { LEVELS[k].sol.slice(0, n).forEach((_, j) => { const r = S.route(k, j); for (let i = 1; i < r.length; i++) { const e = G.B.lay(r[i - 1], r[i]); if (e !== 'ok') console.error('[lay]', k, j, i, e); } }); M.refresh(); };
  // the hand. path: tiles; tile n of the path is laid exactly on beat s + n * r
  const ev = (t, x, y) => $('stage').dispatchEvent(new PointerEvent(t, { clientX: x, clientY: y, pointerId: 7, pointerType: 'mouse', bubbles: true, button: 0 }));
  S.show = (x, y, o = 1, down = 0) => { hand.style.opacity = o; hand.style.transform = `translate(${x}px,${y}px) scale(${down ? .86 : 1}) rotate(${down ? -7 : 0}deg)`; };
  S.xy = (p, path) => { const i = Math.max(0, Math.min(path.length - 1, Math.floor(p))), f = Math.max(0, Math.min(1, p - i)), a = VIEW.xy(path[i]), b = VIEW.xy(path[Math.min(path.length - 1, i + 1)]); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; };
  S.drag = (st, path, s, r, b, from) => {   // st keeps what has been pressed so far; from: where the hand comes from, in pixels
    const p = (b - s) / r - .40, end = path.length - 1; if (p < 0) { const u = S.sm(1 + p / 1.3), a = VIEW.xy(path[0]); S.show(from[0] + (a[0] - from[0]) * u, from[1] + (a[1] - from[1]) * u, 1); return; }
    const [x, y] = S.xy(p, path); if (!st.on) { st.on = 1; const a = VIEW.xy(path[0]); ev('pointerdown', ...a); } if (st.on === 1) { ev('pointermove', x, y); S.show(x, y, 1, 1); if (p >= end) { st.on = 2; ev('pointerup', x, y); } } };
  // strike the match so that the game's beat is b0 on the first filmed frame, after `pre` beats in the dark
  S.strike = async (b0, pre) => { M.strike(); await null; await null; await null; if (G.state !== 'show') console.error('[strike]', G.state); G.endB = 1e9; const n = Math.round(pre * BEAT * 1000 / dt); G.t0 = performance.now() / 1000 + (n + 1) * dt / 1000 - b0 * BEAT; await S.dark(n * dt / 1000); };
  // the midnight sky, played from the trailer's own list of bursts. at: the trailer beat of the first filmed frame
  S.sky = async (at, pre, o = {}) => { S.clean(); G.state = 'finale'; document.getElementById('hud').classList.add('off'); VIEW.mode('finale'); VIEW.snap(); VIEW.crowd(0); G.rest = [1e9, 1e9]; G.endB = 1e9; const from = at - pre;
    const L = [...SKY, ...FANS].filter(e => e.b > from - .01 && e.b < at + 20 && (!o.only || o.only(e))).map(e => ({ ...e })); G.ev = L;
    G.q = L.flatMap(e => e.soft || e.mine ? [{ b: e.b, e }] : [{ b: e.b - 2, lift: 1, e }, { b: e.b, e }]).filter(q => q.b >= from - 1).sort((a, c) => a.b - c.b);
    const n = Math.round(pre * BEAT * 1000 / dt); G.t0 = performance.now() / 1000 + (n + 1) * dt / 1000 - at * BEAT; await S.dark(n * dt / 1000); };
};

// pre: before the first frame · at(b, u): before every frame, b = beats since the cut, u = 0..1
export const ACTS = {
  // the town at dusk, gliding over the roofs towards the clock tower
  A01: { async pre() { S.cls('nohud', 'notags'); S.roof(0); __mf.VIEW.mode('title'); __mf.G.state = 'title'; window.__still = 1; await S.dark(2.5); },
    at(b, u) { S.cam([-5.2, 3.0, 3.0, 5.0, 2.8, -24, 44], [.4, 4.5, 1.2, 8.4, 4.0, -24, 38], S.sm(u)); } },
  // the first page of the game
  A02: { async pre() { S.cls('nohud', 'notags'); S.roof(0); window.__still = 1; __mf.story(); await S.dark(2); }, at(b, u) { S.cam([3.5, 3.4, 9, -5, 5.4, -20, 46], [2.2, 3.6, 8.4, -5, 5.7, -20, 45], u); if (!this.k) { this.k = 1; __mf.storyNext(); } } },
  // roof 1: one hand, eight tiles
  B03: { async pre() { S.cls('notags'); S.roof(0); window.__still = 1; this.d = {}; await S.dark(.12); },
    at(b, u) { S.cam([-.35, 8.6, 7.4, -.1, -.2, -.62, 38], [.35, 7.9, 6.9, .1, -.2, -.58, 38], S.sm(u)); S.drag(this.d, this.path = this.path || [...S.route(0, 0), ...S.route(0, 1).slice(1)], 1, .5, b, [1500, 1000]); if (b > 5.6) { const a = __mf.VIEW.xy(this.path[8]); S.show(a[0] + 60 * S.sm((b - 5.6) / 1.2), a[1] + 90 * S.sm((b - 5.6) / 1.2), 1 - S.sm((b - 6) / .8)); } } },
  // the match, close, then along with the fire
  B04: { async pre() { S.cls('nohud', 'notags'); S.roof(0); S.lay(0); await S.dark(2); await S.strike(-4, .2); },
    at(b) { const u = S.sm((b - 1.6) / 2.6); S.cam([-3.25, 1.02, 2.35, -3.75, .42, .05, 33], [-.6, .86, 2.5, -.5, .52, -.1, 36], u); } },
  // the first two notes, from the game's own camera, with the cue sheet running
  B05: { async pre() { S.cls('notags'); S.roof(0); S.lay(0); await S.dark(1.6); await S.strike(0, 3); }, at() {} },
  // one burst of each colour, with its shape and its note
  C06: { async pre() { S.cls('nohud', 'notags'); S.roof(0); await S.sky(40, 2.2, { only: e => e.b < 46 }); this.l = []; },
    at(b) { S.cam([0, 6.2, 17.5, 0, 8.7, -12, 60], [0, 6.2, 16.6, 0, 8.8, -12, 60], S.sm(b / 8)); [['R', 'D'], ['V', 'E'], ['G', 'F♯'], ['B', 'A'], ['E', 'B']].forEach(([v, n], i) => { let e = this.l[i]; if (b < i) return;
      if (!e) { e = this.l[i] = document.createElement('div'); e.className = 'lab'; e.innerHTML = __mf.symSVG(v) + `<span>${n}</span>`; document.body.appendChild(e); }
      const k = Math.min(1, (b - i) / .42), z = 1 + 2.2 * Math.pow(1 - k, 3) * Math.cos(k * 5); { const q = SKYX[i], hw = 15; e.style.left = __mf.VIEW.at(q * hw * 1.2 + (__mf.G.B.w - 1) / 2, 6, -11 - Math.abs(q) * 4 + (__mf.G.B.h - 1) / 2)[0] + 'px'; } e.style.top = '610px'; e.style.opacity = Math.min(1, (b - i) * 5); e.style.transform = `translate(-50%,0) scale(${Math.max(.1, z)})`; }); } },
  // roof 2: three shells and a detour
  D07: { async pre() { S.cls('notags'); S.roof(1); window.__still = 1; this.d = {}; await S.dark(1.6); this.path = [0, 1, 2].flatMap((k, i) => S.route(1, k).slice(i ? 1 : 0)); S.cam([-2.6, 7.4, 6.6, -.4, -.3, .1, 38], [0, 0, 0, 0, 0, 0, 0], 0); await S.dark(.1); },
    at(b, u) { S.cam([-1.3, 8.7, 7.2, -.3, -.3, -.78, 38], [.9, 8.2, 6.8, .1, -.3, -.74, 38], S.sm(u)); S.drag(this.d, this.path, 0, .5, b, [300, 900]); } },
  // roof 5: the first knot
  D08: { async pre() { S.cls('notags'); S.roof(4); window.__still = 1; S.lay(4, 1); this.d = {}; this.e = {}; this.p = S.route(4, 1); this.q = [...S.route(4, 2), ...S.route(4, 3).slice(1)]; await S.dark(1.6); },
    at(b, u) { S.cam([-.9, 9.6, 8.0, -.25, -.3, -.80, 38], [.8, 9.0, 7.5, .3, -.3, -.76, 38], S.sm(u)); if (b < 2.55) S.drag(this.d, this.p, .5, .25, b, [420, 960]); else { const a = __mf.VIEW.xy(this.p[6]); S.drag(this.e, this.q, 3, .5, b, a); } } },
  // roof 6: the fire has split, two shells on one beat
  D09: { async pre() { S.cls('nohud', 'notags'); S.roof(5); S.lay(5); await S.dark(1.6); await S.strike(2, 5.6); }, at(b, u) { S.cam([-2.6, 4.7, 9.3, -1.6, 4.9, -7, 64], [1.8, 5.3, 9.9, 1.0, 5.8, -7, 64], S.sm(u)); } },
  // all eight roofs, one beat each
  E10: { async pre() { S.cls('nohud', 'notags'); this.k = -1; },
    async at(b) { const k = Math.min(7, Math.floor(b + 1e-6)); if (k !== this.k) { this.k = k; window.__still = 1; S.roof(k); S.lay(k); await S.dark(1.7); } const u = b - k, w = Math.max(__mf.G.B.w, __mf.G.B.h * 1.55) / 9, s = k % 2 ? 1 : -1; S.cam([s * 3.4 * w, 5.5 * w, 6.9 * w, s * .2, -.2, .15, 40], [s * 2.3 * w, 5.3 * w, 6.5 * w, s * .1, -.2, .1, 38], u); } },
  // 11:59: the clock, then the people waiting under it
  F11: { async pre() { S.cls('nohud', 'notags'); S.clean(); S.roof(7); window.__still = 1; __mf.VIEW.mode('title'); __mf.G.state = 'title'; await S.dark(2.5); }, at(b, u) { S.cam([8.4, 5.6, -13.2, 9.7, 7.0, -26, 34], [7.6, 1.5, -13.6, 9.6, 1.0, -24, 40], S.sm((b - 1.4) / 6)); } },
  // the last match, with the whole town behind it
  F12: { async pre() { S.cls('nohud', 'notags'); S.clean(); S.roof(7); S.lay(7); await S.dark(2); await S.strike(-4, .2); }, at(b, u) { S.cam([.55, .52, 5.0, -.15, .86, 0, 40], [.35, .60, 4.5, -.2, .84, 0, 36], S.sm(u)); } },
  // the picture for the thumbnail: the match in front, the sky it will light behind
  THUMB: { async pre() { S.cls('nohud', 'notags'); S.clean(); S.roof(7); S.lay(7); await S.dark(2); S.clean(); await S.dark(.1); await S.strike(-4, .1); const V = __mf.VIEW, t = performance.now() / 1000 + S.dt / 1000, B = S.BEAT; [[-4.08, 'G', .12, 1.02, 1.75], [-3.86, 'R', -.66, .82, 1.4], [-3.72, 'B', .92, 1.02, 1.3], [-3.66, 'V', -1.15, .55, 1.25], [-3.52, 'E', 1.02, .38, 1.1]].forEach(([b, v, x, y, big]) => V.burst({ v, x, y, k: 1, big }, t + (b + 4) * B)); await S.dark(.94 * B); },
    at() { S.cam([-.10, .38, 5.05, -.48, 1.66, 0, 52], [0, 0, 0, 0, 0, 0, 0], 0); } },
  // midnight, in four shots
  G13: { async pre() { S.cls('nohud', 'notags'); S.roof(7); await S.sky(92, 2); }, at(b, u) { S.cam([0, 6.4, 19, 1.6, 8.6, -14, 58], [0, 7.6, 21.5, 1.2, 9.0, -14, 60], S.sm(u)); } },
  G14: { async pre() { S.cls('nohud', 'notags'); S.roof(7); await S.sky(100, 3); }, at(b, u) { S.cam([3.4, 1.5, 1.2, 7.4, 6.4, -24, 58], [4.6, 2.1, -1.0, 7.6, 7.2, -24, 60], u); } },
  G15: { async pre() { S.cls('nohud', 'notags'); S.roof(3); await S.sky(104, 3); }, at(b, u) { S.cam([-1.6, .62, 3.9, .2, 3.6, -12, 64], [-.5, .8, 3.7, .3, 4.0, -12, 64], u); } },
  G16: { async pre() { S.cls('nohud', 'notags'); S.roof(7); await S.sky(108, 3.5); }, at(b, u) { S.cam([0, 5.4, 15, .4, 8.0, -13, 66], [0, 6.8, 20.5, .4, 8.2, -13, 64], S.sm(u)); } },
  T99: { async pre() { S.cls('nohud', 'notags'); S.roof(7); await S.sky(116, 4); }, at(b, u) { S.cam([0, 6.8, 20.5, .4, 8.2, -13, 64], [0, 8.4, 22, 0, 10.5, -13, 62], S.sm(u)); } },
};
