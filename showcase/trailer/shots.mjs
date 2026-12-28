// The timeline of the trailer. Everything is counted in beats of the game's own song (100 BPM), so every cut, every burst and every note of the music share one grid.
// at, len: beats · b0: the beat of the game's own clock on the first frame · cap: big line, sub: small line, in/out: beats inside the shot, pos: top | low | mid
export const W = 1920, H = 1080, FPS = 30, BPM = 100, BEAT = 60 / BPM, FPB = FPS * BEAT, MAX_SEC = 7;
export const SHOTS = [
  { id: 'T00', at: 0,   len: 4,  still: true },
  { id: 'A01', at: 4,   len: 8,  cap: 'New Year’s Eve', sub: 'One town. Eight rooftops. One song.', in: .8, pos: 'left' },
  { id: 'A02', at: 12,  len: 8,  sub: 'Old Khoi, the firework maker', in: 3, pos: 'low' },
  { id: 'B03', at: 20,  len: 8,  cap: 'Lay the fuse', in: .2, pos: 'top' },
  { id: 'B04', at: 28,  len: 4,  cap: 'Strike one match', in: .1, pos: 'top' },
  { id: 'B05', at: 32,  len: 8,  b0: 0, cap: 'Every burst is a note', in: 4.4, pos: 'mid' },
  { id: 'C06', at: 40,  len: 8,  cap: '5 colours. 5 shapes. 5 notes.', in: 4.6, pos: 'low' },
  { id: 'D07', at: 48,  len: 8,  cap: '1 tile = half a beat', sub: 'Too early? Send the fire the long way.', subAt: 700, in: .2, pos: 'top' },
  { id: 'D08', at: 56,  len: 8,  cap: 'Tie a knot. Split the fire.', in: .2, pos: 'top' },
  { id: 'D09', at: 64,  len: 8,  b0: 2, cap: 'Two fires. One beat.', in: 2.2, pos: 'low' },
  { id: 'E10', at: 72,  len: 8,  cap: '8 rooftops to solve', in: .1, pos: 'top', names: true },
  { id: 'F11', at: 80,  len: 8,  cap: '11:59', sub: 'Every roof is loaded.', in: 1, pos: 'low' },
  { id: 'F12', at: 88,  len: 4,  cap: 'You get one match.', in: .3, pos: 'top' },
  { id: 'G13', at: 92,  len: 8 },
  { id: 'G14', at: 100, len: 4 },
  { id: 'G15', at: 104, len: 4 },
  { id: 'G16', at: 108, len: 8 },
  { id: 'T99', at: 116, len: 10, end: true },
];
export const STILLS = [{ id: 'THUMB', at: 0, len: 1, png: true }];   // the picture under the thumbnail
export const TOTAL = 126;
// The bursts, on the trailer's own beats. A colour is a note: R = D, V = E, G = F sharp, B = A, E = B. The picture fires them and the music plays them.
// x: -1..1 across the sky · y: height · big: size · soft: a small one at the side
const m = (b, v, x, y = .6, big = 1.2, o = {}) => ({ b, v, x, y, big, k: .8, ...o }), s = (b, v, x, y = .5) => ({ b, v, x, y, big: 1.05, k: .3, soft: 1 });
export const SKY = [
  m(40, 'R', -1.3, .62, 1.1), m(41, 'V', -.66, .62, 1.1), m(42, 'G', 0, .68, 1.1), m(43, 'B', .66, .62, 1.1), m(44, 'E', 1.3, .66, 1.1),
  // midnight: the song itself
  m(92, 'G', 0, .75, 1.65), m(94, 'B', -.55, .7), m(95, 'E', .5, .8), m(96, 'B', .1, .5, 1.3), m(97, 'V', -.8, .45), m(98, 'G', .62, .55, 1.3), m(99, 'V', -.3, .85),
  m(100, 'R', .15, .7, 1.4), m(101, 'V', -.5, .6), m(102, 'G', .55, .7, 1.3), m(103, 'B', -.1, .8),
  m(104, 'E', .05, .62, 1.4), m(105, 'E', -.55, .75), m(106, 'B', .5, .6, 1.3), m(107, 'G', -.2, .8),
  m(108, 'G', 0, .95, 1.75), m(109, 'R', -.7, .6, 1.3), m(110, 'B', .7, .65, 1.3), m(111, 'E', -.35, .9, 1.3), m(112, 'R', .35, .8, 1.35), m(113, 'V', -.75, .8, 1.3), m(114, 'B', .1, .7, 1.35), m(115, 'E', .72, .9, 1.3),
  m(116, 'R', -.62, .75, 1.35), m(116.5, 'G', .62, .75, 1.35), m(118, 'G', 0, 1, 1.7),
  s(94, 'R', .8), s(96, 'R', -.85, .7), s(98, 'B', -.6, .4), s(100.5, 'G', -.85), s(101.5, 'G', .85), s(102, 'R', -.8, .8), s(104.5, 'V', .85, .5), s(105.5, 'V', -.9, .5), s(106, 'V', -.75, .5),
  s(108.5, 'R', .8, .5), s(109.5, 'G', .55, .9), s(110, 'G', -.5, .5), s(111, 'V', .9, .5), s(112, 'B', -.9, .5), s(113, 'G', .5, .5), s(114, 'R', -.55, .6), s(115.5, 'G', -.9, .5), s(119.5, 'G', -.7, .75), s(120.5, 'G', .75, .7), s(121.5, 'B', -.3, .95), s(122.5, 'G', .3, .85),
];
// fans of comets on the beat, and the golden waterfall
export const FANS = [...Array(20)].flatMap((_, i) => { const b = 96 + i, w = i % 2; return b < 108 ? [{ mine: 1, b, x: w ? -.9 : .9, w }] : [{ mine: 1, b, x: -.95, w }, { mine: 1, b, x: .95, w }]; }).concat([...Array(23)].map((_, i) => ({ mine: 1, fall: 1, b: 108 + i * .5, x: 0 })));
// bursts that come from the puzzles themselves (roof 1 and roof 6), and the tiles laid by the hand: the music answers both
export const ROOF = [[34, 'R'], [36, 'B'], [64, 'B'], [66, 'R'], [66, 'G'], [68, 'E'], [70, 'R'], [70, 'B']];
export const LAY = [...[...Array(8)].map((_, i) => [21.5 + i * .5, i + 1]), ...[...Array(14)].map((_, i) => [48.5 + i * .5, i + 1]), ...[...Array(6)].map((_, i) => [56.75 + i * .25, i + 5]), ...[...Array(7)].map((_, i) => [59.5 + i * .5, i + 8])];
export const SEAL = [25.5, 55.25, 62.75], CUTS8 = [72, 73, 74, 75, 76, 77, 78, 79];
if (process.argv[1]?.endsWith('shots.mjs')) {
  let b = 0; for (const q of SHOTS) { if (q.at !== b) throw Error('gap before ' + q.id); if (q.len * BEAT >= MAX_SEC) throw Error(q.id + ' is too long'); b += q.len; } if (b !== TOTAL) throw Error('total ' + b);
  console.log(JSON.stringify({ BPM, TOTAL, SHOTS, SKY, FANS, ROOF, LAY, SEAL, CUTS8 }));
}
