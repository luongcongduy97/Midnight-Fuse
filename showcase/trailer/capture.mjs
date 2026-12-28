// Films the shots from the running game, frame by frame, on a virtual clock.
//   node capture.mjs --preview            a few small frames of every shot, joined into preview.jpg
//   node capture.mjs [--only B04,G13]     every frame, 1920 x 1080, into frames/
// The game file is never changed: a copy is patched in memory (no frame skipping, no automatic resolution, pictures read back from the GPU, sparks born while filming is paused are sent along when it goes on).
import fs from 'fs'; import path from 'path'; import { createRequire } from 'module'; import { execFileSync } from 'child_process'; import { fileURLToPath } from 'url';
import { SHOTS, STILLS, SKY, FANS, BEAT, FPS, FPB, W, H } from './shots.mjs'; import { KIT, ACTS } from './acts.mjs'; import { CLOCK } from './clock.mjs';
const { chromium } = createRequire(import.meta.url)('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), arg = n => { const i = process.argv.indexOf('--' + n); return i < 0 ? null : process.argv[i + 1] || true; };
const PRE = process.argv.includes('--preview'), only = arg('only')?.split?.(','), out = path.resolve(arg('out') || path.join(here, PRE ? 'preview' : 'frames')), [vw, vh] = PRE ? [W, H] : [W, H], marks = (arg('at') || '.02,.35,.65,.97').split(',').map(Number);
fs.mkdirSync(out, { recursive: true });
let html = fs.readFileSync(path.join(here, '../../index.html'), 'utf8'); const put = (a, b) => { if (html.split(a).length !== 2) throw Error('the game changed, cannot patch: ' + a); html = html.replace(a, () => b); };
put('if(flying>2)return;', ''); put('adapt((t-lastR)*1000);', ''); put("if((md==='title'||md==='edit')&&t>idleB)", "if(!window.__still&&(md==='title'||md==='edit')&&t>idleB)");
put('pipe.render();if(!gl2){flying++', 'window.__count(SP);if(window.__dark){window.__stale=1;return;}if(window.__stale){window.__stale=0;for(const r of[SP,SM,PAP])for(const k of r.a){k.clearUpdateRanges();k.needsUpdate=true;}}window.__shoot(R,pipe,T,SP);return;if(!gl2){flying++'); put('window.__mf={G,', 'window.__mf={symSVG,story,storyNext,closeModal,toEdit,G,');
const b = await chromium.launch({ channel: 'chromium', args: ['--enable-unsafe-webgpu', '--disable-gpu-watchdog', '--enable-features=Vulkan', '--use-vulkan=swiftshader', '--use-angle=vulkan'] });
const page = await b.newPage({ viewport: { width: vw, height: vh } }), log = [];
page.on('console', m => { if (m.type() === 'error') { log.push(m.text()); console.log('  !', m.text().slice(0, 260)); } }); page.on('pageerror', e => console.log('  !!', String(e).slice(0, 260)));
await page.addInitScript(CLOCK); await page.addInitScript(() => { window.__shoot = window.__count = () => {}; window.__still = 1; localStorage.setItem('midnight_fuse', JSON.stringify({ calm: false, gfx: 'high', max: 7, seen: true, done: 0 })); });
await page.route('http://localhost/**', r => r.fulfill({ contentType: 'text/html', body: html })); 
const cdp = await page.context().newCDPSession(page);
const open = async () => { await page.goto('http://localhost/?debug'); await page.waitForFunction(() => window.__mf && __mf.G.state === 'warn', null, { timeout: 60000 }); await page.evaluate(() => { __clock.hold(); __mf.closeModal();
  const c = document.createElement('canvas'), w = c.width = innerWidth, h = c.height = innerHeight, x = c.getContext('2d'); document.getElementById('stage').appendChild(c); let rt, was = 0, full = false; window.__count = SP => { if (window.__fresh) { window.__fresh = 0; full = false; was = SP.i = 0; } if (SP.i < was) full = true; was = SP.i; SP.g.instanceCount = full ? SP.n : Math.min(SP.n, SP.i + 1); };   // empty places in the pool of sparks are not worth drawing
  window.__shoot = (R, pipe, T, SP) => { rt = rt || new T.RenderTarget(w, h);
    R.setRenderTarget(rt); pipe.render(); R.setRenderTarget(null); window.__got = R.readRenderTargetPixelsAsync(rt, 0, 0, w, h).then(d => x.putImageData(new ImageData(new Uint8ClampedArray(d.buffer, d.byteOffset, w * h * 4), w, h), 0, 0)); }; });
  await page.evaluate(`(${KIT})(${JSON.stringify({ SKY, FANS, BEAT, FPS })}); window.ACTS = {${Object.entries(ACTS).map(([k, a]) => k + ':{' + Object.values(a).map(String).join(',') + '}').join(',')}};`); };
const list = [...SHOTS.filter(s => !s.still && (!only || only.includes(s.id))), ...STILLS.filter(s => only?.includes(s.id))]; const t0 = Date.now(); let done = 0; const all = list.reduce((a, s) => a + s.len * FPB, 0);
for (const s of list) { await open(); const n = s.len * FPB, t1 = Date.now(), want = PRE ? marks.map(m => Math.round(m * (n - 1))) : null;
  await page.evaluate(async ([id, seed]) => { S.seed(seed); await ACTS[id].pre(); }, [s.id, 1000 + s.at]);
  if (s.png) { await page.evaluate(async id => { ACTS[id].at(0, 0); await __clock.step(S.dt); await __got; await __clock.paint(); }, s.id); fs.mkdirSync(path.join(here, 'stills'), { recursive: true }); fs.writeFileSync(path.join(here, 'stills', s.id + '.png'), Buffer.from((await cdp.send('Page.captureScreenshot', { format: 'png' })).data, 'base64')); console.log(s.id, 'still'); continue; }
  for (let f = 0; f < n; f++) { const file = path.join(out, PRE ? `${s.id}_${want.indexOf(f)}.jpg` : String(Math.round(s.at * FPB) + f).padStart(5, '0') + '.jpg'), draw = !PRE || want.includes(f); if (PRE && f > want.at(-1)) break;
    await page.evaluate(async ([id, b, u, draw]) => { window.__dark = 0; await ACTS[id].at(b, u); window.__dark = draw ? 0 : 1; await __clock.step(S.dt); if (draw) { await __got; await __clock.paint(); } }, [s.id, f / FPB, f / Math.max(1, n - 1), draw]);
    if (draw) { const r = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: PRE ? 85 : 97 }); fs.writeFileSync(file, Buffer.from(r.data, 'base64')); } }
  done += n; console.log(s.id, n + ' frames', ((Date.now() - t1) / 1000).toFixed(0) + ' s', `${done}/${all}`, ((Date.now() - t0) / 60000).toFixed(1) + ' min'); }
await b.close();
if (PRE) { const files = SHOTS.filter(s => !s.still).flatMap(s => marks.map((_, i) => path.join(out, `${s.id}_${i}.jpg`))).filter(f => fs.existsSync(f)); const c = marks.length * 2, a = []; files.forEach(f => a.push('-i', f)); const w = 480, h = 270;
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...a, '-filter_complex', files.map((f, i) => `[${i}]scale=${w}:${h},drawtext=text='${path.basename(f, '.jpg')}':x=6:y=6:fontsize=18:fontcolor=white:box=1:boxcolor=black@.6[v${i}]`).join(';') + ';' + files.map((_, i) => `[v${i}]`).join('') + `xstack=inputs=${files.length}:fill=black:layout=${files.map((_, i) => `${(i % c) * w}_${Math.floor(i / c) * h}`).join('|')}`, '-q:v', '3', path.join(here, 'preview.jpg')]); console.log('preview.jpg', files.length); }
