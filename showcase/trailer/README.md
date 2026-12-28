# Midnight Fuse: trailer

75.6 seconds, 1920 x 1080, 30 fps, English on screen, music only. Filmed frame by frame from the running game.

| File | What it is |
|---|---|
| `midnight-fuse-trailer.mp4` | the finished video (not in git) |
| `thumbnail.jpg` / `thumbnail.png` | the thumbnail, 1280 x 720 and 1920 x 1080, also the first shot |
| `storyboard.md` | the shots in words |
| `shots.mjs` | the timeline in beats, the captions, and the list of bursts that both the picture and the music follow |
| `acts.mjs` | what happens in each shot: roof, hand, camera |
| `clock.mjs`, `capture.mjs` | the virtual clock, and the filming |
| `overlay.mjs` | thumbnail, captions, end card |
| `music.py` | the music, computed from nothing |
| `render.mjs` | joins film, words and music |

## Make it again

Needs Node with Playwright (Chromium), Python with numpy, and ffmpeg. No server is needed: `index.html` is read from the project root and never changed.

```bash
node capture.mjs --preview                     # a few frames of every shot in one picture, preview.jpg
node capture.mjs --only THUMB && node overlay.mjs --thumb
node capture.mjs                               # films everything into frames/, about 2.5 to 4 s a frame without a graphics card
node shots.mjs > score.json && python3 music.py score.json music.wav
node overlay.mjs && node render.mjs
```

Film single shots again with `node capture.mjs --only B04,G13`. Words can be changed with `overlay.mjs` alone.

A fresh browser profile is used, so your own save is never touched.
