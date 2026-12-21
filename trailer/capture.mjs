import {chromium} from 'playwright';
import {mkdirSync, rmSync} from 'node:fs';
const OUT = new URL('./frames/', import.meta.url).pathname;
rmSync(OUT, {recursive: true, force: true}); mkdirSync(OUT);
const STEP = 40; // ms per frame -> 25 fps
const b = await chromium.launch({channel: 'chrome'});
const page = await b.newPage({viewport: {width: 960, height: 540}, deviceScaleFactor: 1});
await page.clock.install({time: new Date('2026-12-20T10:00:00')});
await page.goto('http://localhost:8791/');
await page.addStyleTag({content: `
  .top,.status{display:none!important}
  #back{display:none!important}
  #ov{position:fixed;inset:0;pointer-events:none;z-index:99;font-family:ui-monospace,Menlo,monospace}
  #scrim{position:absolute;inset:0;background:#1f2a23}
  .card{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center;color:#fff1c5;
    background:#313d33;border:3px solid #fff1c5;outline:3px solid #313d33;padding:26px 44px 24px;box-shadow:0 10px 0 rgba(0,0,0,.25);white-space:nowrap}
  .kick{font:bold 13px ui-monospace,Menlo,monospace;letter-spacing:.32em;color:#e4af55}
  .big{font:900 54px/1.02 ui-monospace,Menlo,monospace;letter-spacing:.04em;margin:12px 0 10px}
  .sub{font:italic 21px Georgia,serif;color:#f6eace}
  .url{display:inline-block;margin-top:16px;font:bold 17px ui-monospace,Menlo,monospace;color:#313d33;background:#ffdf83;padding:8px 14px;border:2px solid #fff1c5}
  #world{transition:none;transform-origin:50% 52%}
  .cap{position:absolute;left:28px;bottom:26px;background:#fff9e8;color:#29392f;border:3px solid #313d33;box-shadow:5px 5px 0 #313d33;padding:10px 16px 11px}
  .cap b{display:block;font:bold 12px ui-monospace,Menlo,monospace;letter-spacing:.22em;color:#8d4b36;margin-bottom:3px}
  .cap span{font:bold 25px ui-monospace,Menlo,monospace;letter-spacing:.02em;text-transform:uppercase}
`});
await page.evaluate(() => {
  try { localStorage.clear() } catch {}
  const ov = document.createElement('div'); ov.id = 'ov';
  ov.innerHTML = `<div id="scrim"></div>
    <div class="card" id="title"><div class="kick">★ A YEAR IN REVIEW ★</div><div class="big">DESIGN WITH AI<br>2026 VILLAGE</div><div class="sub">Walk through the year. Snow included.</div></div>
    <div class="cap" id="c1"><b>01 · SIX HOUSES</b><span>Step inside 2026</span></div>
    <div class="cap" id="c2"><b>02 · THE PLAZA</b><span>Skate over for a card</span></div>
    <div class="card" id="end"><div class="kick">★ COME VISIT ★</div><div class="big">DESIGN WITH AI<br>2026 VILLAGE</div><div class="sub">Six houses · six souvenirs · one postcard</div><div class="url">village.designwithai.co</div></div>`;
  document.body.append(ov);
  const ease = t => t < 0 ? 0 : t > 1 ? 1 : 1 - Math.pow(1 - t, 3);
  // window [inStart, inEnd, outStart, outEnd] in frames
  const fade = (f, a, b, c, d) => f < a || f > d ? 0 : f < b ? ease((f - a) / (b - a)) : f <= c ? 1 : 1 - ease((f - c) / (d - c));
  const set = (id, o, dy = 0, scale = 1) => { const el = document.getElementById(id); el.style.opacity = o; el.style.visibility = o > 0 ? 'visible' : 'hidden';
    el.style.translate = `0 ${(1 - o) * dy}px`; if (scale !== 1) el.style.scale = 1 + (1 - o) * (scale - 1) };
  window.__ov = f => {
    const T = window.__T;
    set('title', fade(f, -1, 0, T.titleOut, T.titleOut + 8), 14, .92);
    document.getElementById('scrim').style.opacity = 0.42 * fade(f, -1, 0, T.titleOut, T.titleOut + 8) + 0.55 * fade(f, T.end, T.end + 8, 1e9, 1e9 + 1);
    set('c1', fade(f, T.c1, T.c1 + 6, T.c1out, T.c1out + 5), 16);
    set('c2', fade(f, T.c2, T.c2 + 6, T.c2out, T.c2out + 5), 16);
    set('end', fade(f, T.end + 2, T.end + 12, 1e9, 1e9 + 1), 14, .92);
  };
  window.__T = {titleOut: 44, c1: 1e9, c1out: 1e9, c2: 1e9, c2out: 1e9, end: 1e9};
});
let f = 0;
const shot = async () => { await page.evaluate(n => window.__ov(n), f); await page.screenshot({path: `${OUT}${String(f).padStart(4, '0')}.png`}); f++; };
const tick = async n => { for (let i = 0; i < n; i++) { await page.clock.runFor(STEP); await shot(); } };
const T = patch => page.evaluate(p => Object.assign(window.__T, p), patch);
const js = (fn, arg) => page.evaluate(fn, arg);

// warm up the game a bit (not captured)
await page.clock.runFor(800);
await js(() => { x = 70; y = 122; face = 1; hud() });

// SHOT 1 — title over the village, Pip walks right along the road
await page.keyboard.down('d');
await tick(52);
await page.keyboard.up('d');

// SHOT 2 — enter Code Cabin, walk to the souvenir
await T({c1: f + 2, c1out: f + 64});
await js(() => travel(lots[1][0], lots[1][1] + 8, () => enter(1)));
for (let i = 0; i < 60; i++) { await tick(1); if (await js(() => room >= 0)) break; }
await js(() => { document.getElementById('world').style.transform = 'scale(1.6)' });
await tick(8);
await js(() => travel(260, 190, null));
await tick(14);
await js(() => travel(260, 180, null)); // triggers the exhibit panel
for (let i = 0; i < 30; i++) { await tick(1); if (await js(() => panel.open)) break; }
await tick(14);

// SHOT 3 — cross the bridge into the skating plaza
await js(() => { panel.close(); if (room >= 0) leave(); document.getElementById('world').style.transform = ''; x = 398; y = 124; face = 1; host.stage = 'skate'; host.received = false; host.crossed = false; changeAt = last; hud(); travel(506, 124, null) });
await T({c2: f + 2, c2out: f + 88});
let opened = false;
for (let i = 0; i < 110 && !opened; i++) { await tick(1); opened = await js(() => panel.open); }
await tick(30);

// SHOT 4 — end card
await js(() => panel.close());
await T({end: f, c2out: f - 2});
await tick(54);
console.log('frames', f, 'seconds', (f * STEP / 1000).toFixed(2));
await b.close();
