// A self-playing round of Prism Run, the side-scrolling shooter on my portfolio's home
// page, flown over my last 12 months of GitHub contributions. Every day I contributed is
// an enemy: the busier the day, the tougher the enemy (drone, spinner, gunner, then a small
// hexagon that takes three hits). The ship picks them off and the score counts up the
// contributions. The round is simulated once here; every movement is written into the SVG
// as CSS keyframes, so it plays inside an <img> with no script. Used by widgets.mjs.

const P = 2; // screen pixels per game pixel
const W = 880, H = 228, HUD = 30, TOP = 42, ROW = 22, COL = 24;
const rowY = (r) => TOP + ROW / 2 + r * ROW;
const FIELD_END = TOP + 7 * ROW;
const SHIP_X = 34, SHIP_W = 9 * P, NOSE = SHIP_X + SHIP_W;
const SHOT_SPEED = 470, COOLDOWN = 0.12, CLIMB = 330;
const ENGAGE_X = 640; // enemies are fired on once they come this close

// the game's own palette (sprites.ts)
const C = { ink: "#121522", slate: "#4B4F5C", mist: "#8E91A0", pale: "#C9CAD3", cloud: "#E6E5EA", white: "#FFFFFF", blush: "#F5B5D2", pink: "#F04A92", orange: "#F98D47", sky: "#62CEE1", cyan: "#14B9D2" };
const SPECTRUM = [C.cyan, C.sky, C.blush, C.pink, C.orange];

// the game's own sprites, one character per game pixel
const ART = {
  ship: [".#.......", ".##......", "#####....", "#########", "#####....", ".##......", ".#......."],
  drone: [".#p#.", "#wcm#", "#cms#", "#mss#", ".###."],
  spinner: ["..###..", ".#mwm#.", "#m#.#m#", "#m...m#", "#m#.#m#", ".#mmm#.", "..###.."],
  gunner: ["..#####..", ".#wwccc#.", "#mmmpmmm#", ".#sssss#.", "..#####.."],
  core: hexagon(),
};
const KIND = ["", "drone", "spinner", "gunner", "core"]; // by GitHub's contribution level, 1 to 4
const HP = { drone: 1, spinner: 1, gunner: 2, core: 3 };

/** the boss's hexagon (a corner pointing at the ship) made small: shaded pale to slate with the game's dither, an ink edge, a pink core */
function hexagon() {
  const w = 13, h = 12, cx = 6.5, cy = 6, R = 5.6, BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const inside = (x, y) => { const dx = Math.abs(x + 0.5 - cx), dy = Math.abs(y + 0.5 - cy); return dy <= (Math.sqrt(3) / 2) * R && dx <= R - dy / Math.sqrt(3); };
  const tones = ["c", "m", "s", "l"];
  return Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => {
    if (inside(x, y)) {
      if (x === 6 && (y === 5 || y === 6)) return "p";
      const v = (y + 0.5 - (cy - R)) / (2 * R) * 3.2 + (BAYER[(y & 3) * 4 + (x & 3)] / 16 - 0.5) * 0.9;
      return tones[Math.max(0, Math.min(3, Math.floor(v)))];
    }
    const near = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => x + a >= 0 && x + a < w && y + b >= 0 && y + b < h && inside(x + a, y + b));
    return near ? "#" : ".";
  }).join(""));
}

const mix = (a, b, k) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");

/** a bitmap as one path per colour, rows merged into runs */
function pixels(rows, key) {
  const runs = {};
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      let n = 1;
      while (row[x + n] === ch) n++;
      if (key[ch]) (runs[key[ch]] ??= []).push(`M${x * P} ${y * P}h${n * P}v${P}h${-n * P}z`);
      x += n;
    }
  });
  return Object.entries(runs).map(([fill, d]) => `<path fill="${fill}" d="${d.join("")}"/>`).join("");
}

/** Ramer–Douglas–Peucker on [t, v] samples: keep only the corners the eye can see */
function simplify(pts, tol) {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    let worst = -1, dmax = tol;
    for (let i = a + 1; i < b; i++) {
      const k = (pts[i][0] - pts[a][0]) / (pts[b][0] - pts[a][0] || 1);
      const d = Math.abs(pts[i][1] - (pts[a][1] + (pts[b][1] - pts[a][1]) * k));
      if (d > dmax) { dmax = d; worst = i; }
    }
    if (worst > 0) { keep[worst] = 1; stack.push([a, worst], [worst, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}

/** play the round once and write down when everything happens */
function play(days) {
  // the calendar as columns of weeks, Sunday on top, entering from the right
  const weeks = [];
  for (const d of days) {
    const wd = new Date(`${d.date}T00:00Z`).getUTCDay();
    if (wd === 0 || !weeks.length) weeks.push([]);
    weeks.at(-1).push({ ...d, row: wd });
  }
  const colX = (w) => W + 40 + w * COL;
  const top = Math.max(1, ...days.map((d) => d.count));
  const level = (d) => d.level || (d.count ? Math.min(4, 1 + Math.floor((4 * d.count) / (top + 1))) : 0);
  const enemies = [], stars = [];
  weeks.forEach((wk, w) => wk.forEach((d) => {
    const lv = level(d);
    if (!lv) return stars.push([colX(w), rowY(d.row)]);
    const kind = KIND[lv], art = ART[kind];
    enemies.push({ id: enemies.length, x: colX(w), y: rowY(d.row), row: d.row, kind, half: (art[0].length * P) / 2, hp: HP[kind], max: HP[kind], pending: 0, count: d.count, hits: [], dead: null });
  }));

  const dt = 1 / 240, shots = [], fired = [], scroll = [[0, 0]], climb = [[0, rowY(3)]], kills = [];
  let t = 0, s = 0, v = 0, sy = rowY(3), cool = 0, score = 0, frame = 0;
  for (; t < 240; t += dt, frame++) {
    const alive = enemies.filter((e) => !e.dead);
    if (!alive.length && !shots.length) break;
    // the scroll: fast through quiet months, slow when there is work to do, held while the ship catches up
    const near = alive.length ? Math.min(...alive.map((e) => e.x - e.half - s)) : Infinity;
    const engaged = alive.some((e) => e.x - s < ENGAGE_X);
    let want = near - NOSE < 70 ? 0 : engaged ? (near - NOSE < 220 ? 26 : 70) : near < W + 160 ? 150 : 720;
    v += Math.max(-1800 * dt, Math.min(1100 * dt, want - v));
    s += v * dt;
    // pick the nearest enemy in range that the shots already on their way won't finish
    const target = alive.filter((e) => e.x - s < ENGAGE_X && e.hp - e.pending > 0).sort((a, b) => a.x - b.x)[0];
    if (target) sy += Math.max(-CLIMB * dt, Math.min(CLIMB * dt, target.y - sy));
    else sy += Math.max(-CLIMB * dt, Math.min(CLIMB * dt, rowY(3) - sy)) * 0.5;
    cool -= dt;
    if (target && Math.abs(sy - target.y) < 0.6 && cool <= 0) {
      const shot = { x: NOSE - 2, y: target.y, row: target.row, t0: t, x0: NOSE - 2, aim: target };
      target.pending++;
      shots.push(shot);
      cool = COOLDOWN;
    }
    for (const shot of [...shots]) {
      shot.x += SHOT_SPEED * dt;
      const hit = enemies.filter((e) => !e.dead && e.row === shot.row && e.x + e.half - s > shot.x0).sort((a, b) => a.x - b.x)[0];
      if (hit && shot.x + 6 >= hit.x - hit.half - s) {
        shots.splice(shots.indexOf(shot), 1);
        shot.aim.pending--;
        hit.hp--;
        hit.hits.push(t);
        fired.push({ t0: shot.t0, t1: t, y: shot.y, x1: hit.x - hit.half - s - 6 });
        if (hit.hp <= 0) {
          hit.dead = t;
          score += hit.count;
          kills.push([t, score]);
        }
      } else if (shot.x > W) {
        shots.splice(shots.indexOf(shot), 1);
        shot.aim.pending--;
        fired.push({ t0: shot.t0, t1: t, y: shot.y, x1: W });
      }
    }
    if (frame % 4 === 0) { scroll.push([t, s]); climb.push([t, sy]); }
  }
  // the finale: back to the middle row, the light fan, then the year scrolls away
  const end = t, fanAt = end + 0.35;
  let tt = end, ss = s, vv = v, yy = sy;
  const last = colX(weeks.length - 1) + 40;
  while (ss < last || tt < end + 4.4) {
    tt += dt;
    yy += Math.max(-CLIMB * dt, Math.min(CLIMB * dt, rowY(3) - yy));
    const want = tt < fanAt + 0.5 ? 26 : 900;
    vv += Math.max(-1800 * dt, Math.min(1400 * dt, want - vv));
    ss += vv * dt;
    if (Math.round(tt / dt) % 4 === 0) { scroll.push([tt, ss]); climb.push([tt, yy]); }
    if (ss > last + 2000) break;
  }
  const T = Math.max(tt, end + 4.4) + 0.2;
  scroll.push([T, ss]);
  climb.push([T, rowY(3)]);
  return { weeks, enemies, stars, fired, kills, scroll, climb, end, fanAt, T, total: score, colX };
}

export function drawShooter(days, theme) {
  const g = play(days);
  const { T } = g;
  const dark = theme === "dark";
  const ink = dark ? "#F6F4F5" : C.ink, soft = dark ? "#A9ADBA" : "#4B4F5C", star = dark ? "#2F3442" : "#D9D6DD", rule = dark ? "#3A3F4C" : C.pale;
  const edge = dark ? "#D9DBE3" : C.ink;
  const KEY = { "#": edge, w: C.white, c: C.cloud, m: C.pale, s: C.mist, l: C.slate, p: C.pink };
  const FLASH = Object.fromEntries(Object.entries(KEY).map(([k, c]) => [k, mix(c, C.blush, 0.75)]));
  const pc = (t) => `${+Math.max(0, Math.min(100, (t / T) * 100)).toFixed(3)}%`;
  const css = [], kf = (name, stops) => css.push(`@keyframes ${name}{${stops.map(([p, body]) => `${p}{${body}}`).join("")}}`);
  const round = (n) => Math.round(n * 10) / 10;

  // the sprites, defined once
  const sparks = [0, 1, 2, 3, 4].map((i) => { const a = (i * Math.PI * 2) / 5, r = 9 + (i % 2) * 4; return `<rect x="${round(Math.cos(a) * r - 1)}" y="${round(Math.sin(a) * r - 1)}" width="2" height="2" fill="${i === 0 ? C.pink : i % 2 ? C.slate : C.mist}"/>`; }).join("");
  const defs = Object.entries(ART).map(([k, art]) => `<g id="${k}">${pixels(art, KEY)}</g><g id="${k}F">${pixels(art, FLASH)}</g>`).join("")
    + `<g id="shot"><rect y="-1" width="4" height="2" fill="${ink}"/><rect x="4" y="-1" width="2" height="2" fill="${C.pink}"/></g>`
    + `<g id="bur"><circle r="9" fill="none" stroke="${C.mist}" stroke-width="1.6" stroke-dasharray="1.6 2.6" vector-effect="non-scaling-stroke"/>${sparks}</g>`;

  // the year, scrolling: quiet days are stars, busy days are enemies
  const scroll = g.scroll.map(([t, s]) => [t, -s]);
  kf("gs", simplify(scroll, 0.35).map(([t, x]) => [pc(t), `transform:translateX(${round(x)}px)`]));
  const still = -(g.colX(g.weeks.length - 1) - (W - 30));
  const starPath = g.stars.map(([x, y]) => `M${x - 1} ${y - 1}h2v2h-2z`).join("");
  let months = "", lastMonth = "";
  g.weeks.forEach((wk, w) => {
    const m = new Date(`${wk[0].date}T00:00Z`).toLocaleDateString("en-GB", { month: "short", timeZone: "UTC" });
    if (m !== lastMonth && w > 0) months += `<text x="${g.colX(w)}" y="${FIELD_END + 20}">${m}</text>`;
    lastMonth = m;
  });

  let foes = "", bursts = "";
  for (const e of g.enemies) {
    const art = ART[e.kind], w = art[0].length * P, h = art.length * P, x = e.x - w / 2, y = e.y - h / 2;
    kf(`e${e.id}`, [["0%," + pc(e.dead), "opacity:1"], [pc(e.dead + 0.01) + ",100%", "opacity:0"]]);
    let flash = "", bar = "";
    const soft_hits = e.hits.slice(0, -1);
    if (soft_hits.length) {
      kf(`f${e.id}`, [["0%", "opacity:0"], ...soft_hits.flatMap((h) => [[pc(h - 0.001), "opacity:0"], [pc(h), "opacity:1"], [pc(h + 0.08), "opacity:1"], [pc(h + 0.081), "opacity:0"]]), ["100%", "opacity:0"]]);
      flash = `<use href="#${e.kind}F" x="${x}" y="${y}" class="a" style="animation-name:f${e.id};opacity:0"/>`;
    }
    if (e.kind === "core") {
      // its health, a bar above it like the boss's
      kf(`h${e.id}`, [["0%", "transform:scaleX(1)"], ...e.hits.flatMap((hh, i) => [[pc(hh - 0.001), `transform:scaleX(${round(1 - i / e.max)})`], [pc(hh + 0.05), `transform:scaleX(${round(1 - (i + 1) / e.max)})`]]), ["100%", "transform:scaleX(0)"]]);
      bar = `<rect x="${x + 2}" y="${y - 5}" width="${w - 4}" height="2" fill="${C.cloud}"/><g transform="translate(${x + 2} ${y - 5})"><rect class="a" style="animation-name:h${e.id}" width="${w - 4}" height="2" fill="${C.slate}"/></g>`;
    }
    foes += `<g class="a" style="animation-name:e${e.id}"><use href="#${e.kind}" x="${x}" y="${y}"/>${flash}${bar}</g>`;
    // the kill: a few sparks and a dotted ring, growing out of the enemy
    const t0 = e.dead, turn = Math.round((e.id * 137.5) % 360);
    kf(`b${e.id}`, [["0%," + pc(t0), "opacity:0"], [pc(t0 + 0.01), "opacity:1;transform:scale(.3)"], [pc(t0 + 0.5), "opacity:0;transform:scale(1.5)"], ["100%", "opacity:0"]]);
    bursts += `<g transform="translate(${e.x} ${e.y}) rotate(${turn}) scale(${round((e.half + 3) / 9)})"><use href="#bur" class="a h" style="animation-name:b${e.id}"/></g>`;
  }

  // the craft's shots: an ink trace with a pink head
  let shots = "";
  g.fired.forEach((f, i) => {
    kf(`s${i}`, [["0%," + pc(f.t0 - 0.001), "opacity:0"], [pc(f.t0), `opacity:1;transform:translateX(${NOSE - 2}px)`], [pc(f.t1), `opacity:1;transform:translateX(${round(f.x1)}px)`], [pc(f.t1 + 0.001) + ",100%", "opacity:0"]]);
    shots += `<g transform="translate(0 ${f.y})"><use href="#shot" class="a h" style="animation-name:s${i}"/></g>`;
  });

  // the ship climbs from row to row
  kf("sh", simplify(g.climb, 0.5).map(([t, y]) => [pc(t), `transform:translateY(${round(y)}px)`]));

  // the score rolls up like the hero's words
  const digits = String(g.total).length, LH = 22;
  const values = [[0, 0], ...g.kills];
  let odo = "";
  for (let k = 0; k < digits; k++) {
    const place = 10 ** (digits - 1 - k), dig = (n) => Math.floor(n / place) % 10;
    const stops = [["0%", "transform:translateY(0px)"]];
    let prev = 0;
    values.forEach(([t, n], i) => {
      const d = dig(n);
      if (d === prev) return;
      const next = values[i + 1]?.[0] ?? T, roll = Math.min(0.12, (next - t) * 0.8);
      stops.push([pc(t), `transform:translateY(${-prev * LH}px)`], [pc(t + roll), `transform:translateY(${-d * LH}px)`]);
      prev = d;
    });
    stops.push([pc(T - 0.35), `transform:translateY(${-prev * LH}px)`], ["100%", "transform:translateY(0px)"]);
    kf(`d${k}`, stops);
    odo += `<g clip-path="url(#odo)" transform="translate(${70 + k * 11} 0)"><g class="a" style="animation-name:d${k};transform:translateY(${-dig(g.total) * LH}px)">${[...Array(10).keys()].map((n) => `<text y="${21 + n * LH}">${n}</text>`).join("")}</g></g>`;
  }

  // the light fan, then the result
  kf("fan", [["0%," + pc(g.fanAt), "opacity:0;transform:scaleX(.4)"], [pc(g.fanAt + 0.06), "opacity:.95;transform:scaleX(.45)"], [pc(g.fanAt + 0.9), "opacity:0;transform:scaleX(1)"], ["100%", "opacity:0;transform:scaleX(1)"]]);
  const reach = (W - NOSE) * 1.3, spread = reach * 0.4;
  const fan = SPECTRUM.map((c, i) => `<path fill="${c}" d="M0 0L${reach} ${round(-spread + (i * 2 * spread) / 5)}V${round(-spread + ((i + 1) * 2 * spread) / 5)}Z"/>`).join("");
  kf("ban", [["0%," + pc(g.end + 0.95), "opacity:0;transform:translateY(8px)"], [pc(g.end + 1.35), "opacity:1;transform:translateY(0px)"], [pc(T - 0.6), "opacity:1;transform:translateY(0px)"], [pc(T - 0.2) + ",100%", "opacity:0;transform:translateY(0px)"]]);

  const lives = [0, 1, 2].map((i) => `<g transform="translate(${W - 92 + i * 16} 10) scale(.6)">${pixels(ART.ship, { "#": ink })}</g>`).join("");
  const fieldY = rowY(3);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t">
<title id="t">Prism Run, the game from my portfolio, played over my last 12 months on GitHub. Each day I contributed is an enemy, tougher on busier days. The ship clears all ${g.enemies.length} of them for a score of ${g.total} contributions.</title>
<defs>${defs}<clipPath id="odo"><rect y="5" width="12" height="22"/></clipPath><clipPath id="field"><rect y="${HUD + 2}" width="${W}" height="${H - HUD - 2}"/></clipPath><linearGradient id="fade"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="fanfade"><rect y="-400" width="${reach}" height="800" fill="url(#fade)"/></mask></defs>
<style>text{font-family:"DM Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif;fill:${soft};font-size:12px}.hud text{font-size:13px;letter-spacing:.12em}.odo text{fill:${ink};font-size:17px;font-weight:650;letter-spacing:0;font-variant-numeric:tabular-nums}.ban text{fill:${ink};font-size:34px;font-weight:650;letter-spacing:-.03em}.ban .sub{fill:${soft};font-size:15px;font-weight:400;letter-spacing:0}
.a{animation-duration:${T.toFixed(2)}s;animation-iteration-count:infinite;animation-timing-function:linear}.h{opacity:0}
#g{transform:translateX(${round(still)}px);animation-name:gs}#ship{transform:translateY(${fieldY}px);animation-name:sh}#fan{opacity:0;animation-name:fan}#ban{opacity:0;animation-name:ban}
.fl{animation:fl .14s steps(1) infinite}@keyframes fl{0%{opacity:1}50%{opacity:0}}
${css.join("\n")}
@media (prefers-reduced-motion:reduce){.a,.fl{animation:none!important}}</style>
<g class="hud"><text x="8" y="20">SCORE</text><g class="odo">${odo}</g><text x="${W - 188}" y="20">PRISM RUN</text>${lives}<path d="M0 ${HUD + 1}H${W}" stroke="${rule}" stroke-width="2" stroke-dasharray="2 2"/></g>
<g clip-path="url(#field)">
<g id="g" class="a"><path fill="${star}" d="${starPath}"/><g>${months}</g>${foes}${bursts}</g>
${shots}
<g transform="translate(${NOSE} ${fieldY})"><g id="fan" class="a" mask="url(#fanfade)">${fan}</g></g>
<g transform="translate(${SHIP_X} 0)"><g id="ship" class="a"><rect x="-4" y="-1" width="2" height="2" fill="${C.pink}"/><rect class="fl" x="-2" y="-1" width="2" height="2" fill="${C.pink}"/><g transform="translate(0 -7)">${pixels(ART.ship, { "#": ink })}</g></g></g>
<g id="ban" class="a"><g class="ban"><text x="${W / 2}" y="${fieldY - 4}" text-anchor="middle">${g.total} contributions</text><text class="sub" x="${W / 2}" y="${fieldY + 22}" text-anchor="middle">in my last 12 months. Run complete.</text></g></g>
</g>
</svg>
`;
}
