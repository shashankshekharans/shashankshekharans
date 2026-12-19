// Draws three pictures for my profile in the colours of my portfolio:
//   hex-calendar  the last 14 weeks of contributions as hexagons
//   rhythm        my streak, the hours I commit at and the languages I write in
//   shooter       a self-playing round of my portfolio's game over the last 12 months (shooter.mjs)
// Run by .github/workflows/widgets.yml every day. No dependencies.
//   node scripts/widgets.mjs <output folder>
import { mkdirSync, writeFileSync } from "node:fs";
import { drawShooter } from "./shooter.mjs";

const USER = "shashankshekharans";
const WEEKS = 14;
const out = process.argv[2] ?? "dist";
const token = process.env.GITHUB_TOKEN;

/** every day of the last year as { date, count, level }, oldest first; level is GitHub's own 0 to 4 */
const LEVELS = ["NONE", "FIRST_QUARTILE", "SECOND_QUARTILE", "THIRD_QUARTILE", "FOURTH_QUARTILE"];
async function calendar() {
  if (token) {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { authorization: `bearer ${token}`, "content-type": "application/json", "user-agent": "profile-widgets" },
      body: JSON.stringify({
        query: `{ user(login: "${USER}") { contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { date contributionCount contributionLevel } } } } } }`,
      }),
    });
    const json = await res.json();
    const cal = json.data?.user?.contributionsCollection?.contributionCalendar;
    if (!cal) throw new Error(`GitHub did not return a calendar: ${JSON.stringify(json).slice(0, 300)}`);
    return {
      total: cal.totalContributions,
      days: cal.weeks.flatMap((w) => w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount, level: LEVELS.indexOf(d.contributionLevel) }))),
    };
  }
  // without a token (a run on my own machine), read the public calendar page
  const html = await (await fetch(`https://github.com/users/${USER}/contributions`)).text();
  const counts = new Map([...html.matchAll(/for="(contribution-day-component-[\d-]+)"[^>]*>(\d+|No) contribution/g)].map((m) => [m[1], m[2] === "No" ? 0 : +m[2]]));
  const days = [...html.matchAll(/data-date="([\d-]+)" id="([^"]+)"(?: data-level="(\d)")?/g)]
    .map((m) => ({ date: m[1], count: counts.get(m[2]) ?? 0, level: m[3] ? +m[3] : undefined }))
    .sort((a, b) => a.date.localeCompare(b.date));
  if (days.length < 300) throw new Error("Could not read the public calendar");
  return { total: days.reduce((s, d) => s + d.count, 0), days };
}

const { total, days } = await calendar();

// whole weeks, Sunday to Saturday, ending with the current one
const weekday = (d) => new Date(`${d}T00:00Z`).getUTCDay();
const weeks = [];
for (const d of days) {
  if (weekday(d.date) === 0 || !weeks.length) weeks.push([]);
  weeks.at(-1).push(d);
}
const shown = weeks.slice(-WEEKS);
const flat = shown.flat();
const top = Math.max(...flat.map((d) => d.count), 1);
const best = flat.reduce((a, b) => (b.count > a.count ? b : a));
const recent = days.slice(-60);
const active = recent.filter((d) => d.count > 0).length;
const nice = (d) => new Date(`${d}T00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

// ---- drawing
const W = 846, H = 292, R = 21, DX = R * Math.sqrt(3), DY = R * 1.5;
const X0 = W - 30 - DX / 2 - (WEEKS - 0.5) * DX + DX / 2, Y0 = 42;
const FAN = [[0, [253, 185, 90]], [0.34, [248, 138, 74]], [0.66, [242, 85, 155]], [1, [92, 203, 230]]];
const fan = (t) => {
  const i = Math.max(1, FAN.findIndex(([o]) => o >= t));
  const [a, ca] = FAN[i - 1], [b, cb] = FAN[i];
  const k = (t - a) / (b - a);
  return `rgb(${ca.map((v, j) => Math.round(v + (cb[j] - v) * k)).join(",")})`;
};
const hex = (x, y, r) => `M${[...Array(6)].map((_, i) => {
  const a = (Math.PI / 3) * i + Math.PI / 6;
  return `${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}`;
}).join("L")}Z`;

function draw(theme) {
  const c = theme === "dark"
    ? { ground: "#151821", line: "#262A36", ink: "#F6F4F5", soft: "#A9ADBA", empty: "#2B303D" }
    : { ground: "#F6F4F5", line: "#E2DFE3", ink: "#121522", soft: "#4B4F5C", empty: "#DEDBE1" };
  let cells = "", lit = "", months = "", last = "", lastX = -99;
  shown.forEach((week, w) => {
    const month = new Date(`${week[0].date}T00:00Z`).toLocaleDateString("en-GB", { month: "short", timeZone: "UTC" });
    const mx = X0 + w * DX;
    if (month !== last && mx - lastX > 60) {
      months += `<text x="${mx.toFixed(1)}" y="${H - 20}" text-anchor="middle">${month}</text>`;
      lastX = mx;
    }
    last = month;
    for (const d of week) {
      const row = weekday(d.date);
      const x = X0 + w * DX + (row % 2 ? DX / 2 : 0), y = Y0 + row * DY;
      if (!d.count) { cells += `<path d="${hex(x, y, 3.6)}" fill="${c.empty}"/>`; continue; }
      const k = Math.sqrt(d.count / top); // busier days are bigger
      const path = hex(x, y, 7 + (R - 8.2) * k);
      cells += `<path d="${path}" fill="${fan((w + row / 7) / WEEKS)}" style="animation-delay:${(0.03 * (w * 2 + row)).toFixed(2)}s"><title>${nice(d.date)}: ${d.count}</title></path>`;
      lit += path;
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t">
<title id="t">${total} contributions in the last year. The last ${WEEKS} weeks drawn as hexagons: bigger means busier. Busiest day ${nice(best.date)} with ${best.count}.</title>
<defs><linearGradient id="band"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><clipPath id="lit"><path d="${lit}"/></clipPath></defs>
<style>text{font-family:"DM Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif;fill:${c.soft};font-size:15px}.n{fill:${c.ink};font-weight:650;letter-spacing:-.04em}.b{animation:sweep 7.2s cubic-bezier(.45,.05,.4,1) infinite}@keyframes sweep{0%{transform:translateX(-260px)}62%,100%{transform:translateX(${W + 160}px)}}@media (prefers-reduced-motion:reduce){.b{animation:none;transform:translateX(-400px)}}</style>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="18" fill="${c.ground}" stroke="${c.line}"/>
<text class="n" x="28" y="92" font-size="62" style="font-size:62px">${total}</text>
<text x="30" y="122" style="font-size:16px">contributions in 12 months</text>
<text x="30" y="176"><tspan class="n" style="font-size:19px;letter-spacing:-.02em">${active} of the last 60 days</tspan></text><text x="30" y="198">with something added</text>
<text x="30" y="236"><tspan class="n" style="font-size:19px;letter-spacing:-.02em">${best.count} on ${nice(best.date)}</tspan></text><text x="30" y="258">busiest day so far</text>
<g>${cells}</g><g>${months}</g>
<g clip-path="url(#lit)"><g class="b"><rect x="0" y="-60" width="130" height="${H + 120}" fill="url(#band)" transform="skewX(-18)"/></g></g>
</svg>
`;
}

// ---- rhythm: the streak, the hours and the languages, from public data only
const api = async (path) => {
  const res = await fetch(`https://api.github.com${path}`, {
    headers: { accept: "application/vnd.github+json", "user-agent": "profile-widgets", ...(token ? { authorization: `bearer ${token}` } : {}) },
  });
  if (res.status === 409) return []; // an empty repository has no commits
  if (!res.ok) throw new Error(`${path}: ${res.status}`);
  return res.json();
};
const repos = (await api(`/users/${USER}/repos?per_page=100`)).filter((r) => !r.fork && !r.archived);
const hours = Array(24).fill(0);
const langs = {};
for (const r of repos) {
  for (const [name, bytes] of Object.entries(await api(`/repos/${r.full_name}/languages`))) langs[name] = (langs[name] ?? 0) + bytes;
  for (let page = 1; page <= 10; page++) {
    // matched here, because GitHub's own ?author= filter misses commits that are linked to the account
    const commits = await api(`/repos/${r.full_name}/commits?per_page=100&page=${page}`);
    for (const c of commits) if (c.author?.login === USER) hours[new Date(Date.parse(c.commit.author.date) + 5.5 * 3600e3).getUTCHours()]++; // Indian time
    if (commits.length < 100) break;
  }
}
const bytes = Object.values(langs).reduce((a, b) => a + b, 0) || 1;
const topLangs = Object.entries(langs).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([name, b]) => [name, (100 * b) / bytes]);

let longest = 0, run = 0;
for (const d of days) { run = d.count ? run + 1 : 0; longest = Math.max(longest, run); }
let streak = 0;
for (let i = days.length - 1; i >= 0; i--) {
  if (days[i].count) streak++;
  else if (i < days.length - 1) break; // today may simply not have started yet
}
const peak = hours.indexOf(Math.max(...hours));
const clock = (h) => `${h % 12 || 12} ${h < 12 ? "am" : "pm"}`;

function drawRhythm(theme) {
  const c = theme === "dark"
    ? { ground: "#151821", line: "#262A36", ink: "#F6F4F5", soft: "#A9ADBA", empty: "#2B303D" }
    : { ground: "#F6F4F5", line: "#E2DFE3", ink: "#121522", soft: "#4B4F5C", empty: "#DEDBE1" };
  const H = 216, bx = 262, bw = 11.4, floor = 164, most = Math.max(...hours, 1);
  const bars = hours.map((n, h) => {
    const x = bx + h * bw, y = n ? Math.max(6, 82 * (n / most)) : 3;
    return `<rect x="${x.toFixed(1)}" y="${(floor - y).toFixed(1)}" width="${bw - 2.6}" height="${y.toFixed(1)}" rx="${n ? 3 : 1.5}" fill="${n ? fan(h / 23) : c.empty}"><title>${clock(h)}: ${n}</title></rect>`;
  }).join("");
  const ticks = [0, 6, 12, 18, 23].map((h) => `<text x="${(bx + h * bw + 4.4).toFixed(1)}" y="188" text-anchor="middle" style="font-size:13.5px">${clock(h)}</text>`).join("");
  const rows = topLangs.map(([name, share], i) => {
    const y = 80 + i * 30;
    return `<text x="600" y="${y}">${name}</text><text class="n" x="818" y="${y}" text-anchor="end" style="font-size:15px;letter-spacing:0">${share < 1 ? "<1" : Math.round(share)}%</text><rect x="600" y="${y + 7}" width="218" height="4" rx="2" fill="${c.empty}"/><rect x="600" y="${y + 7}" width="${Math.max(4, 2.18 * share).toFixed(1)}" height="4" rx="2" fill="${fan([0.2, 0.62, 0.8, 1][i])}"/>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t">
<title id="t">${streak} days in a row with a contribution, longest ${longest}. I commit most around ${clock(peak)} in India. Languages: ${topLangs.map(([n, v]) => `${n} ${Math.round(v)}%`).join(", ")}.</title>
<style>text{font-family:"DM Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif;fill:${c.soft};font-size:15px}.n{fill:${c.ink};font-weight:650;letter-spacing:-.04em}.h{fill:${c.ink};font-weight:620;font-size:16px;letter-spacing:-.01em}</style>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="18" fill="${c.ground}" stroke="${c.line}"/>
<path d="M232.5 30V186M568.5 30V186" stroke="${c.line}"/>
<text class="n" x="28" y="100" style="font-size:62px">${streak}</text><text x="30" y="130" style="font-size:16px">days in a row</text><text x="30" y="170">${streak >= longest ? "my longest run yet" : `longest run: ${longest}`}</text>
<text class="h" x="262" y="48">Most commits land around ${clock(peak)}</text>${bars}${ticks}
<text class="h" x="600" y="48">What I write in</text>${rows}
</svg>
`;
}

mkdirSync(out, { recursive: true });
for (const theme of ["light", "dark"]) {
  writeFileSync(`${out}/hex-calendar-${theme}.svg`, draw(theme));
  writeFileSync(`${out}/rhythm-${theme}.svg`, drawRhythm(theme));
  writeFileSync(`${out}/shooter-${theme}.svg`, drawShooter(days, theme));
}
console.log(`${total} contributions, ${shown.length} weeks drawn, busiest ${best.date} (${best.count})`);
console.log(`streak ${streak} (longest ${longest}), peak hour ${clock(peak)}, ${hours.reduce((a, b) => a + b, 0)} commits read, languages ${topLangs.map((l) => l[0]).join(", ")}`);
