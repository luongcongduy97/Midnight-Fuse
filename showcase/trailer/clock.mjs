// A clock the camera owns. While the page loads, time runs as usual. After hold(), nothing in the page moves unless step(ms) is called:
// performance.now, Date, timers, requestAnimationFrame and every CSS animation all follow the same virtual time, so a slow machine still films a smooth picture.
export const CLOCK = () => {
  const real = { now: performance.now.bind(performance), raf: requestAnimationFrame.bind(window), st: setTimeout.bind(window), ct: clearTimeout.bind(window), date: Date.now.bind(Date) };
  let held = false, vt = 0, wall = 0, id = 1e6, timers = [], frames = [];
  performance.now = () => held ? vt : real.now();
  Date.now = () => held ? wall + vt : real.date();
  window.setTimeout = (f, ms = 0, ...a) => { if (!held) return real.st(f, ms, ...a); timers.push({ id: ++id, at: vt + Math.max(0, +ms || 0), f: () => f(...a) }); return id; };
  window.clearTimeout = k => { if (k > 1e6) timers = timers.filter(t => t.id !== k); else real.ct(k); };
  window.requestAnimationFrame = f => { if (!held) return real.raf(t => held ? frames.push({ id: ++id, f }) : f(t)); frames.push({ id: ++id, f }); return id; };
  window.cancelAnimationFrame = k => { frames = frames.filter(q => q.id !== k); };
  const seen = new WeakSet(), css = dt => { for (const a of document.getAnimations()) { try {
    if (!seen.has(a)) { seen.add(a); a.pause(); a.currentTime = 0; continue; }
    const end = a.effect.getComputedTiming().endTime, t = (a.currentTime || 0) + dt; if (Number.isFinite(end) && t >= end) a.finish(); else a.currentTime = t; } catch (e) {} } };
  window.__clock = { real, get t() { return vt; },
    hold() { if (held) return; vt = real.now(); wall = real.date() - vt; held = true; css(0); },
    async step(ms) { vt += ms;
      for (let n = 0; n < 200; n++) { timers.sort((a, b) => a.at - b.at); if (!timers.length || timers[0].at > vt) break; const t = timers.shift(); try { t.f(); } catch (e) { console.error('[timer]', e); } }
      const q = frames; frames = []; for (const { f } of q) { try { f(vt); } catch (e) { console.error('[raf]', e); } } await null; css(ms); },
    paint: () => new Promise(r => real.raf(() => real.raf(r))) };
};
