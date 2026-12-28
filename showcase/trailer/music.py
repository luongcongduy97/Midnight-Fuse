"""The trailer's music: "One Match". Written for this trailer, computed from nothing: no samples, no recordings, no sound effects.
100 beats a minute in D, five notes (D E F# A B), like the game. The band is Vietnamese: dan tranh (zither), dan bau (one string), sao (bamboo flute), t'rung (bamboo tubes),
trong (drums), senh tien (coins), a temple bell. Every burst in the picture is a note here, read from the same list (shots.mjs): the fireworks carry the tune.
    node shots.mjs > score.json && python3 music.py score.json music.wav"""
import json, sys, wave
import numpy as np
SR = 48000; score = json.load(open(sys.argv[1])); B = 60 / score['BPM']; N = int((score['TOTAL'] * B) * SR); rng = np.random.default_rng(88)
TAU = 2 * np.pi; hz = lambda m: 440 * 2 ** ((m - 69) / 12); sm = lambda a, b, x: (lambda u: u * u * (3 - 2 * u))(np.clip((x - a) / (b - a), 0, 1))
NOTE = dict(R=74, V=76, G=78, B=81, E=83)   # a colour is a note
PENTA = [n + 12 * o for o in range(2, 8) for n in (2, 4, 6, 9, 11)]   # D E F# A B
bus = {k: np.zeros((2, N + SR * 8), np.float32) for k in ('mus', 'drum', 'lead', 'sky')}

def put(b, beat, x, g=1., pan=0., late=0.):
    i = int(max(0, beat * B + late) * SR)
    if i >= N: return
    x = x if x.ndim == 2 else np.stack([x * np.cos((pan + 1) * np.pi / 4) * 1.414, x * np.sin((pan + 1) * np.pi / 4) * 1.414]); x = x[:, :bus[b].shape[1] - i]; bus[b][:, i:i + x.shape[1]] += (x * g).astype(np.float32)
def soft(x, a=.002, r=.02):
    n, m = int(a * SR), int(r * SR); x = x.copy(); x[..., :n] *= np.linspace(0, 1, n) ** 1.5; x[..., -m:] *= np.linspace(1, 0, m); return x
def band(n, lo, hi, tilt=0.):   # noise between two frequencies, made in the frequency domain
    f = np.fft.rfftfreq(n, 1 / SR); s = (rng.normal(size=f.size) + 1j * rng.normal(size=f.size)) * (1 / (1 + (lo / np.maximum(f, 1)) ** 6)) * (1 / (1 + (f / hi) ** 6)) * np.maximum(f, 20) ** tilt; x = np.fft.irfft(s, n); return x / (np.abs(x).max() + 1e-9)
def phase(f, n, bend=0., hold=.03, glide=.1, vib=0., on=.3, vf=5.2):   # bend: cents away at the start, pressed into tune · vib: cents
    t = np.arange(n) / SR; c = bend * (1 - sm(hold, hold + glide, t)) + vib * sm(on, on + .5, t) * np.sin(TAU * vf * (t - on)); return np.cumsum(f * 2 ** (c / 1200)) * TAU / SR, t
made = {}
def memo(fn):
    def g(*a, **k):
        key = (fn.__name__, a, tuple(sorted(k.items())))
        if key not in made: made[key] = fn(*a, **k)
        return made[key]
    return g

# ----- the instruments
@memo
def tranh(m, sec=2.4, bend=0., vib=0., bright=1., v=0):   # steel strings on a wooden box: plucked near the bridge, two of them never quite in tune
    f = hz(m); n = int(sec * SR); p, t = phase(f, n, bend=bend, vib=vib, on=.25, vf=5.6); x = np.zeros(n); T = 2.3 * (220 / f) ** .45
    for k in range(1, 26):
        fk = f * k * np.sqrt(1 + .00016 * k * k)
        if fk > 11000: break
        a = abs(np.sin(np.pi * k * (.115 + .01 * v))) / k ** (.86 / bright) * (1 / (1 + (fk / 5600) ** 2)); d = .55 * np.exp(-t * (3.2 + .9 * k) / T) + .45 * np.exp(-t * (1.0 + .16 * k * k ** .3) / T)
        x += a * d * (np.sin(p * k * np.sqrt(1 + .00016 * k * k) + k) + .55 * np.sin(p * k * np.sqrt(1 + .00016 * k * k) * 1.0009 + 2 * k))
    x[:int(.02 * SR)] += band(int(.02 * SR), 500, 2600) * .10 * np.linspace(1, 0, int(.02 * SR)) ** 2; return soft(x / 1.9, .0015, .15)
@memo
def bau(m, sec=2.2, bend=-200., vib=26.):   # one string touched at a node: almost a voice, sliding and trembling
    n = int(sec * SR); p, t = phase(hz(m), n, bend=bend, hold=.04, glide=.16, vib=vib, on=.40, vf=5.3); x = .52 * sum(a * np.sin(p * k + .3 * k) * np.exp(-t * r) for k, a, r in ((1, 1, .75), (2, .42, 1.1), (3, .20, 1.7), (4, .10, 2.5), (5, .06, 3.5), (6, .035, 4.5), (8, .02, 6))); return soft(x * (1 + .12 * np.exp(-t * 14)) * .62, .006, .35)
@memo
def sao(m, sec=1., bend=0., vib=17.):   # breath over a bamboo pipe
    n = int((sec + .25) * SR); p, t = phase(hz(m), n, bend=bend, hold=.02, glide=.08, vib=vib, on=.30, vf=4.9); e = sm(0, .07, t) * (1 - sm(sec - .02, sec + .22, t)) * (.86 + .14 * np.sin(TAU * 4.9 * t) * sm(.3, .8, t))
    br = band(n, hz(m) * .8, hz(m) * 2.6) * (.055 + .16 * np.exp(-t * 26)); return soft((np.sin(p) + .30 * np.sin(2 * p + .5) + .13 * np.sin(3 * p) + .035 * np.sin(4 * p) + br) * e * .5, .004, .05)
@memo
def bam(m, v=0):   # t'rung: a tube of bamboo
    f = hz(m); n = int(.8 * SR); t = np.arange(n) / SR; x = np.sin(TAU * f * t) * np.exp(-t * 8.5) + .28 * np.sin(TAU * f * (2.74 + .02 * v) * t) * np.exp(-t * 24) + .10 * np.sin(TAU * f * 5.3 * t) * np.exp(-t * 50); x[:360] += band(360, 300, 2400) * .22 * np.linspace(1, 0, 360) ** 2; return soft(x * .7, .0012, .1)
@memo
def bass(m, sec=1.1):
    f = hz(m); n = int((sec + .3) * SR); t = np.arange(n) / SR; x = sum(a * np.sin(TAU * f * k * t) * np.exp(-t * (1.0 + .8 * k)) for k, a in ((1, 1), (2, .55), (3, .34), (4, .18), (5, .10), (6, .05))); return soft(x * (1 - sm(sec, sec + .28, t)) * .8, .005, .03)
@memo
def drum(kind, v=0):
    n = int({'big': 1.7, 'mid': .7, 'low': .9, 'rim': .16, 'tick': .12}[kind] * SR); t = np.arange(n) / SR
    if kind in ('rim', 'tick'): f = (900 if kind == 'rim' else (1180, 860)[v % 2]); return soft((np.sin(TAU * f * t) * np.exp(-t * 60) + .5 * np.sin(TAU * f * 1.62 * t) * np.exp(-t * 85)) * .6, .001, .02)
    f0, f1, d = {'big': (118, 52, 3.0), 'low': (120, 68, 5.4), 'mid': (190, 118 + 6 * v, 9)}[kind]; p = np.cumsum(f1 + (f0 - f1) * np.exp(-t * 26)) * TAU / SR
    x = np.sin(p) * np.exp(-t * d) + .32 * np.sin(p * 1.59 + v) * np.exp(-t * d * 2.1) + .17 * np.sin(p * 2.14) * np.exp(-t * d * 3); s = band(int(.09 * SR), 120, 1500, -.4) * np.exp(-np.arange(int(.09 * SR)) / SR * 55); x[:s.size] += s * .42; return soft(np.tanh(x * 1.25) * .8, .0012, .08)
@memo
def coins(v=0):
    n = int(.22 * SR); t = np.arange(n) / SR; x = sum(np.sin(TAU * f * (1 + .01 * v) * t + f) * np.exp(-t * r) for f, r in ((4310, 30), (5230, 38), (6120, 34), (7450, 46))); return soft(x * .26 + band(n, 4200, 8500) * .22 * np.exp(-t * 42), .003, .04)
@memo
def bell(m, sec=7.):   # bronze: pairs of partials a hair apart, so it beats as it rings. Its third is tuned major: a real bell's minor third would rub against the song
    f = hz(m); n = int(sec * SR); t = np.arange(n) / SR; x = sum(a * (np.sin(TAU * f * r * t) + .8 * np.sin(TAU * (f * r + .7 + .3 * i) * t + 1)) * np.exp(-t * d) for i, (r, a, d) in enumerate(((.5, .55, .35), (1, .9, .5), (1.26, .40, .8), (1.5, .28, 1.1), (2, .42, 1.3), (2.52, .2, 2), (3, .12, 2.8), (4, .06, 4)))); return soft(x * .32, .004, .6)
@memo
def chime(v):   # what a colour sings when it opens. Each has its own metal
    f = hz(NOTE[v]); P = dict(R=((1, 1, 2.2), (2, .45, 3), (3, .2, 5), (4.2, .08, 9)), V=((1, 1, 2.6), (2.01, .5, 3.4), (2.76, .2, 5), (5.4, .06, 12)), G=((1, 1, 1.3), (2, .5, 1.9), (3.01, .22, 3), (4.03, .1, 5)), B=((1, 1, 1.9), (2.76, .28, 3.6), (4, .10, 6), (2, .2, 3)), E=((1, 1, 2.4), (2, .3, 3.2), (3.9, .18, 6), (1.5, .08, 4)))[v]
    n = int(3 * SR); t = np.arange(n) / SR; return soft(sum(a * (np.sin(TAU * f * r * t) + .5 * np.sin(TAU * f * r * 1.0014 * t + 1)) * np.exp(-t * d) for r, a, d in P) * .42, .003, .4)
@memo
def strings(m, sec, a=.5, rel=1.2, vox=False):   # many players on one note: a smeared spectrum with random phases. vox: the far choir
    n = int((sec + rel) * SR); L = 2 ** int(np.ceil(np.log2(n))); f = np.fft.rfftfreq(L, 1 / SR); out = []
    for c in (0, 1):
        s = np.zeros(f.size)
        for k in range(1, 15):
            fk = hz(m) * k; bw = 1.6 + fk * .0042; w = 1 / k ** 1.45 if not vox else (1 / k ** 1.1) * (np.exp(-((fk - 620) / 260) ** 2) + .55 * np.exp(-((fk - 1080) / 260) ** 2) + .10)
            if fk < 6500: s += w * np.exp(-((f - fk) / bw) ** 2) / np.sqrt(bw)
        out.append(np.fft.irfft(s * np.exp(1j * rng.uniform(0, TAU, f.size)), L)[:n])
    x = np.stack(out); x /= np.abs(x).max() * 1.1; t = np.arange(n) / SR; return x * sm(0, a, t) * (1 - sm(sec, sec + rel, t))

# ----- small habits of the band
CH = dict(D=(38, (50, 57, 62, 66), (62, 66, 69, 74, 78, 81)), G=(43, (50, 55, 59, 66), (59, 62, 67, 71, 74, 78)), Bm=(35, (54, 59, 62, 66), (59, 62, 66, 71, 74, 78)), Em=(40, (52, 59, 62, 67), (59, 64, 66, 71, 74, 76)), A=(33, (52, 57, 59, 64), (57, 64, 69, 71, 76, 81)), As=(33, (52, 57, 62, 64), (57, 62, 64, 69, 74, 76)))
def pad(b, c, beats, g=.12, a=.5, vox=0., rel=1.4):
    for i, m in enumerate(CH[c][1]): put('mus', b, strings(m, beats * B, a, rel), .72 * g * (1.2 if i == 0 else 1))
    if vox: [put('mus', b, strings(m + 12, beats * B, a * .8, rel, True), .75 * g * vox) for m in CH[c][1][1:]]
def gliss(b, c, g=.2, up=True, dt=.038, lo=0):
    s = [m for m in PENTA if 57 + lo <= m <= 88]; s = s if up else s[::-1]
    for i, m in enumerate(s): put('mus', b, tranh(m, 2., bright=1.1), g * (.45 + .55 * i / len(s)), (i / len(s) - .5) * (1.2 if up else -1.2), late=i * dt * (1 - .3 * i / len(s)))
def arp(b, c, beats, pat=(0, 2, 3, 4, 1, 3, 4, 2), g=.20, step=.5, skip=()):
    acc = (1, .55, .75, .6, .88, .55, .78, .62)
    for q in range(int(round(beats / step))):
        if q % 8 not in skip: put('mus', b + q * step, tranh(CH[c][2][pat[q % len(pat)]], 1.9, v=q % 2), g * acc[q % 8] * rng.uniform(.9, 1.08), -.35 if q % 2 else .3, late=rng.uniform(0, .007))
def hit(b, kind, g, pan=0., v=0): put('drum', b, drum(kind, v), g, pan)
def tune(fn, notes, b, g, pan=0., **k):   # (beat, midi, beats long)
    for q, m, l in notes: put('lead' if fn is not tranh else 'mus', b + q, fn(m, max(.4, l * B) + (.5 if fn is bau else 0), **({**k, 'bend': 0.} if q == 0 and fn is sao else k)), g, pan)
def burst(b, v, g=1., boom=1.):
    put('lead', b, chime(v), .50 * g, 0.); put('lead', b + .02, strings(NOTE[v], .5, .12, 1.1), .16 * g)
    if boom: put('sky', b, drum('big'), .62 * boom)

# ----- the piece
# 0  the thumbnail: everything at once, and the first three notes of the tune
gliss(0, 'D', .24); burst(0, 'G', 1., 1.); put('sky', 0, bell(50), .5); pad(0, 'D', 3.4, .15, .05, .6, 1.8); put('mus', 0, bass(38, 2), .5); tune(sao, [(1, 78, .5), (1.5, 81, .5), (2, 83, 1.9)], 0, .34, .15, bend=-120.)
# 4  the town at dusk: the one-string, alone over the river
for b, c in ((4, 'Bm'), (8, 'G')): pad(b, c, 4, .13, .9, .25); put('mus', b, bass(CH[c][0], 2), .34); arp(b, c, 4, (0, 2, 3, 4, 5, 3, 4, 2), .13, .5, (1, 2, 5, 7))
tune(bau, [(.5, 69, 1.5), (2, 71, 1), (3, 69, 1), (4, 66, 1.6), (6, 64, 1), (7, 66, 1.4)], 4, .42, -.08)
# 12 the letter: a few strings, and a flute from the next roof
for b, c in ((12, 'Em'), (16, 'As')): pad(b, c, 4, .11, .8); put('mus', b, bass(CH[c][0], 2), .30); arp(b, c, 4, (0, 2, 4, 3, 5, 4, 3, 2), .15, .5, (1, 3, 6))
tune(sao, [(2.2, 76, .8), (3, 78, .6), (3.5, 76, .5), (4.5, 71, 1.1), (5.6, 69, 2)], 12, .22, .32, bend=-150.); [put('mus', 19 + i * .25, tranh(m, 1.6), .13 + .02 * i, .3) for i, m in enumerate((69, 71, 74, 76))]
# 20 the hand: bamboo, one tube for each tile
STEP = {21.5: 57, 22: 59, 22.5: 62, 23.5: 64, 24: 66, 24.5: 69}
def lay(b, m, g=.34): put('mus', b, bam(m, int(b * 4) % 2), g, .12); put('mus', b, tranh(m - 12, .9), .06, -.2)
ok = {23: 'R', 25: 'B', 50: None, 50.5: 'R', 52.5: 'G', 55: 'B', 58: 'B', 61: 'G', 62.5: 'E'}
walk = [64, 66, 69, 71, 74, 71, 74, 76, 78, 76, 74, 71, 74, 76]
for b, n in score['LAY']:
    v = {(8, 23.0): 0}.get((n, b)); tile = {(4, 1): 'R', (8, 1): 'B', (4, 2): 'R', (8, 2): 'G', (14, 2): 'B', (10, 3): 'B', (10, 4): 'G', (14, 4): 'E'}.get((n, 1 if b < 40 else 2 if b < 56 else 3 if b < 59 else 4))
    if tile: put('lead', b, chime(tile), .24); lay(b, NOTE[tile] - 12, .34)
    else: lay(b, STEP.get(b, walk[(n - 1) % 14]) if b < 40 else walk[(n - 1) % 14] - (0 if b < 59 else 0), .34 if n % 2 == 0 else .26)
for b in score['SEAL']: [put('mus', b + i * .125, tranh(m, 2.2, vib=(18. if i == 3 else 0.)), .19 + .02 * i, -.3 + .2 * i) for i, m in enumerate((69, 74, 78, 81))]; hit(b, 'mid', .3, .1)
for b, c in ((20, 'D'), (24, 'G')): pad(b, c, 4, .11, .4); put('mus', b, bass(CH[c][0]), .40); put('mus', b + 2.5, bass(CH[c][0] + 7, .6), .24)
for b in range(20, 28): hit(b + .5, 'tick', .10, .3, b); (b % 2 == 0) and hit(b, 'low', .20)
# 28 four counts and a match
pad(28, 'As', 4, .10, 1.6, .5, .3)
for i in range(4): hit(28 + i, 'tick', .34, 0, 0 if i == 0 else 1); hit(28 + i, 'low', .16 + .10 * i)
[put('drum', 28.4 + i * .06, coins(i), .26 - .04 * i, .3) for i in range(5)]; [put('mus', 30 + i * .25, tranh((69, 76)[i % 2], .8, bright=1.15), .06 + .017 * i, (-.3, .3)[i % 2]) for i in range(16) if 30 + i * .25 < 34]
# 32 the first two notes in the sky
def groove(b0, b1, lv=1., coin=True):
    for b in range(b0, b1):
        m = b % 4; hit(b, 'low' if m in (0, 2) else 'mid', (.52 if m == 0 else .36 if m == 2 else .24) * lv, 0 if m in (0, 2) else -.2, m); hit(b + .5, 'rim', .13 * lv, .3)
        if m == 1: hit(b + .75, 'mid', .20 * lv, .2, 1)
        if m == 3: hit(b + .5, 'mid', .26 * lv, .2, 2)
        if coin: put('drum', b, coins(b % 3), .20 * lv, .45); put('drum', b + .5, coins(1 + b % 2), .13 * lv, .45)
def low(b, c, beats, g=.42):
    r = CH[c][0]
    for q in range(0, beats, 2): put('mus', b + q, bass(r, .8), g); put('mus', b + q + 1.5, bass(r + (12 if r < 38 else 7), .3), g * .55)
for b, c, l in ((32, 'D', 4), (36, 'D', 2), (38, 'A', 2)): pad(b, c, l, .12, .2); low(b, c, l); arp(b, c, l, g=.17)
groove(34, 40, .8, False)
for b, v in score['ROOF']: burst(b, v, .92, 1. if v in 'RBE' and not (b in (66, 70) and v != 'R') else 0)
tune(sao, [(0, 81, .5), (.5, 78, .5), (1, 76, .5), (1.5, 74, .5), (2, 76, .5), (2.5, 78, .5), (3, 81, .9)], 36.5, .20, .3, bend=-60.)
# 40 five colours, five notes, one step up at a time
for i, (b, c) in enumerate(((40, 'D'), (41, 'Em'), (42, 'D'), (43, 'G'), (44, 'G'))): pad(b, c, 1 if i < 4 else 2, .12, .05, .3, .5); put('mus', b, bass(CH[c][0], .6), .46); hit(b + .5, 'rim', .16, .3); hit(b + .75, 'mid', .2, .2, 1); [put('mus', b + j * .25, tranh(CH[c][2][j + 1], 1.4), .15, -.3 + .2 * j) for j in range(4)]
pad(46, 'A', 2, .12, .1, .3); put('mus', 46, bass(33, 1), .46); groove(45, 48, .75); [put('mus', 46 + i * .25, tranh(m, 1.4), .15 + .01 * i, .3 - .08 * i) for i, m in enumerate((81, 78, 76, 74, 71, 69, 71, 74))]
# 48 the detour, then the knot
for b, c, l in ((48, 'Bm', 4), (52, 'G', 4), (56, 'D', 4), (60, 'Em', 2), (62, 'A', 2)): pad(b, c, l, .115, .3); low(b, c, l, .44); arp(b, c, l, (0, 3, 2, 4, 1, 4, 3, 5), .15)
groove(48, 64, .72); tune(bau, [(0, 66, 1.6), (2, 71, 1.4), (4, 69, 1.2), (5.5, 66, 1.6)], 48, .26, -.2); tune(sao, [(.5, 78, .5), (1, 81, 1), (2.5, 83, .5), (3, 81, 1.2), (4.5, 76, .5), (5, 78, .9), (6.5, 76, .5), (7, 81, .9)], 56, .20, .34, bend=-90.)
# 64 two fires, one beat
for b, c in ((64, 'D'), (66, 'Bm'), (68, 'G'), (70, 'D')): pad(b, c, 2, .14, .1, .5); low(b, c, 2, .48); arp(b, c, 2, (0, 2, 4, 5, 3, 4, 2, 5), .16, .25)
groove(64, 72, .95); tune(sao, [(1, 76, .5), (1.5, 78, .5), (3, 81, .5), (3.5, 83, .5), (5, 86, .5), (5.5, 83, .5), (6.5, 78, .5), (7, 76, .5), (7.5, 78, .5)], 64, .19, .3)
# 72 eight roofs, eight stops
for i, (m, c) in enumerate(zip((74, 76, 78, 81, 83, 86, 88, 90), ('D', 'Em', 'D', 'G', 'G', 'Bm', 'A', 'A'))):
    b = 72 + i; put('lead', b, tranh(m, 1.6, bright=1.2), .30); put('lead', b, bam(m, 1), .30); put('lead', b, sao(m, .32, vib=0.), .16); pad(b, c, .55, .15, .03, .5, .35); put('mus', b, bass(CH[c][0], .35), .5); hit(b, 'low', .50 + .03 * i); hit(b + .5, 'rim', .2, .3); hit(b + .75, 'mid', .2 + .02 * i, -.2, i % 3); put('drum', b, coins(i % 3), .3, .4)
for i in range(8): hit(79 + i / 8, 'mid', .10 + .035 * i, 0, i % 3)
# 80 one minute to twelve. Only the clock, the bell, and one string
put('sky', 80, bell(50), .34); put('sky', 80, drum('big'), .26); pad(80, 'As', 7.6, .10, 1.4, .45, 1.2); put('mus', 80, bass(33, 3), .34); put('sky', 84, bell(50), .20)
for i in range(11): hit(81 + i, 'tick', .15 + .012 * i, .12 if i % 2 else -.12, i)
tune(bau, [(1.5, 69, 1.4), (3, 71, 1), (4, 66, 1.8), (6, 64, 2.4)], 80, .44, -.05, vib=32.)
# 88 the roll. Everything holds its breath just before midnight
pad(88, 'As', 3.5, .12, 1.8, .9, .12); q = 88.
while q < 91.72: u = (q - 88) / 3.72; hit(q, 'mid' if u > .3 else 'low', .08 + .44 * u ** 1.6, .25 * np.sin(q * 9), int(q * 8) % 3); put('mus', q, tranh((69, 74, 76, 81)[int(q * 8) % 4] + (0 if u < .5 else 12 if int(q * 8) % 2 else 0), .5, bright=1.1), .05 + .14 * u, .4 * np.sin(q * 5)); q += .5 if u < .25 else .25 if u < .55 else .125
# 92 midnight
gliss(91.55, 'D', .20, True, .026)
for b, c, l in ((92, 'D', 4), (96, 'A', 2), (98, 'Bm', 2), (100, 'G', 2), (102, 'D', 2), (104, 'G', 2), (106, 'A', 2), (108, 'D', 2), (110, 'G', 2), (112, 'Bm', 2), (114, 'A', 2)): pad(b, c, l, .17, .08, .95, .8); low(b, c, l, .54); arp(b, c, l, (0, 2, 4, 5, 3, 4, 2, 5), .15, .25)
for b in range(92, 116):   # the drums of New Year
    m = b % 4; k = .82 if b < 100 else 1.
    if m in (0, 2): hit(b, 'big', .44 * k)
    for q, kind, g, v in ((0, 'mid', .30, 0), (.5, 'rim', .22, 0)) + (((.5, 'mid', .30, 1), (.75, 'mid', .34, 2)) if m == 1 else ((.25, 'rim', .18, 0), (.5, 'mid', .38, 1)) if m == 3 else ()): hit(b + q, kind, g * k, .25 * (-1) ** v, v)
    put('drum', b, coins(b % 3), .34 * k, .45); put('drum', b + .5, coins(2), .22 * k, .45)
sky = [e for e in score['SKY'] if e['b'] < 116]; top = [e for e in sky if not e.get('soft') and e['b'] >= 92]
for e in sky:
    if e.get('soft'): put('lead', e['b'], chime(e['v']), .13, .5 * np.sign(e['x']))
    else: burst(e['b'], e['v'], 1.08 if e['big'] > 1.5 else .86, (1.15 if e['big'] > 1.5 else .8) if e['b'] >= 92 else .9)
for i, e in enumerate(top):   # flute above, one-string below, zither beside: all of them on the line the fireworks draw
    l = (top[i + 1]['b'] if i + 1 < len(top) else 116) - e['b']; m = NOTE[e['v']]; put('lead', e['b'], sao(m, l * B * .92, bend=(-110. if i % 3 == 0 else 0.)), .25, .2); put('lead', e['b'], bau(m - 12, l * B + .35, bend=-90.), .25, -.2); put('mus', e['b'], tranh(m, 1.7, bright=1.15), .20, .05)
for b in (99.5, 103.5, 107.5, 111.5): put('lead', b, sao(81 if b != 107.5 else 76, .26, vib=0.), .17, .25)
put('sky', 92, bell(50), .75); put('sky', 100, bell(50), .4); put('sky', 108, bell(50), .7); gliss(107.6, 'D', .17); gliss(111.7, 'D', .13); gliss(115.5, 'D', .22, True, .03)
for i in range(8): hit(115 + i / 8, 'mid', .16 + .05 * i, 0, i % 3)
# 116 home. The last gold shell, and the string that began it all
burst(116, 'R', .8, 0); burst(116, 'G', .95, 1.25); put('sky', 116, bell(50), .8); pad(116, 'D', 7, .17, .06, .9, 3.2); put('mus', 116, bass(38, 3), .62); burst(118, 'G', .7, .8); put('mus', 120, bass(38, 3), .4)
tune(bau, [(1, 69, .9), (2, 71, 1), (3, 69, 1.2), (4.5, 66, 1.4), (6, 62, 3)], 117, .40, -.06, vib=30.); [put('mus', 119 + i * .5, tranh(m, 2.6), .14, -.3 + .1 * i) for i, m in enumerate((62, 66, 69, 74, 78, 81))]; [put('mus', 123.5 + i * .3, tranh(m, 3), .12, -.2 + .1 * i) for i, m in enumerate((62, 69, 74, 78))]

# ----- the room and the desk
def air(sec, lo, hi, pre, seed):
    global rng; rng = np.random.default_rng(seed); n = int(sec * SR); t = np.arange(n) / SR; o = np.stack([sum(band(n, a, b) * np.exp(-t * 6.9 / (sec * k)) for a, b, k in ((lo, 500, 1), (500, 2000, .8), (2000, hi, .5))) for _ in (0, 1)]) * sm(0, .03, t); o = np.concatenate([np.zeros((2, int(pre * SR))), o], 1); return o / np.sqrt((o ** 2).sum(1, keepdims=True))
def conv(x, h):
    L = 2 ** int(np.ceil(np.log2(x.shape[1] + h.shape[1]))); return np.fft.irfft(np.fft.rfft(x, L) * np.fft.rfft(h, L), L)[:, :x.shape[1]]
hall, town = air(2.3, 170, 6000, .018, 5), air(3.6, 120, 3600, .05, 6); duck = np.ones(bus['mus'].shape[1])   # the band leans back when a shell opens
for b in [e['b'] for e in score['SKY'] if not e.get('soft')] + [r[0] for r in score['ROOF']]: i = int(b * B * SR); t = np.arange(int(.7 * SR)) / SR; duck[i:i + t.size] = np.minimum(duck[i:i + t.size], 1 - .26 * np.exp(-t * 6))[:duck[i:i + t.size].size]
mus = bus['mus'] * duck; mix = mus + bus['drum'] * .95 + bus['lead'] + bus['sky'] + conv(mus * .30 + bus['lead'] * .42 + bus['drum'] * .10, hall) + conv(bus['sky'] * .50 + bus['lead'] * .16 + bus['drum'] * .07, town)
f = np.fft.rfftfreq(mix.shape[1], 1 / SR); eq = 1 / (1 + (30 / np.maximum(f, 1)) ** 6) * 10 ** (6.5 / 20 * sm(1100, 5200, f)) * 10 ** (-1.5 / 20 * np.exp(-(np.log2(np.maximum(f, 1) / 3100) / .6) ** 2)) * 10 ** (-2 / 20 * np.exp(-(np.log2(np.maximum(f, 1) / 330) / .8) ** 2)) * 10 ** (1.2 / 20 * np.exp(-(np.log2(np.maximum(f, 1) / 95) / .8) ** 2)); mix = np.fft.irfft(np.fft.rfft(mix) * eq, mix.shape[1])[:, :N]
t = np.arange(N) / SR; end = N / SR; mix *= 1 - sm(end - 2.2, end - .05, t); gain = float(sys.argv[3]) if len(sys.argv) > 3 else .56; mix *= gain
w = int(.005 * SR); pk = np.abs(mix).max(0); pk = np.pad(pk, (0, -N % w)).reshape(-1, w).max(1); need = np.minimum(1, .80 / np.maximum(pk, 1e-6)); g = need.copy()   # limiter: looks 15 ms ahead, lets go slowly
g = np.minimum.reduce([np.roll(need, -k) for k in range(4)]); r = 1.
for i in range(g.size): r = min(g[i], r + (1 - r) * .035); g[i] = r
mix *= np.interp(np.arange(N), np.arange(g.size) * w + w / 2, np.convolve(np.pad(g, 1, 'edge'), [.25, .5, .25], 'valid')); mix = np.clip(mix, -.89, .89)
with wave.open(sys.argv[2], 'wb') as o: o.setnchannels(2); o.setsampwidth(2); o.setframerate(SR); o.writeframes((mix.T * 32767 + rng.uniform(-.5, .5, mix.T.shape)).astype('<i2').tobytes())
print('seconds', N / SR, 'peak', round(float(np.abs(mix).max()), 3), 'deepest limiting dB', round(20 * np.log10(float(g.min())), 1))
