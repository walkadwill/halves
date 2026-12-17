// Builds index.html for standalone hosting from src/halves.html (the same page that runs as a Claude artifact).
// The artifact page has no <head>; its <title>, font links and <style> move into the standalone head.
const src = await Bun.file("src/halves.html").text();
const head = await Bun.file("src/head.html").text();
const foot = await Bun.file("src/foot.html").text();
const tester = await Bun.file("src/tester.html").text();

const i18n = JSON.parse(await Bun.file("src/i18n.json").text());

// Languages: every English phrase a player can see must have a translation in every language, or the build stops.
{
  const langs = Object.keys(i18n.langs).filter(l => l !== "en"), keep = new Set<string>(i18n.keep), have = i18n.strings;
  const missing: string[] = [];
  for (const [k, v] of Object.entries<any>(have)) for (const l of langs) if (!v[l] || !String(v[l]).trim()) missing.push(`${l}: ${k}`);
  const script = src.slice(src.indexOf("<script>")).replace(/^\s*\/\/.*$/gm, "").replace(/\/\/ [^\n"]*$/gm, "");
  const markup = src.slice(src.indexOf("</style>"), src.indexOf("<script>")).replace(/<svg[\s\S]*?<\/svg>/g, "");
  const want = new Set<string>();
  // every quoted phrase in the code that reads like words (starts with a capital or a symbol, has a space), plus single-word labels in the label lists
  const notUi = /^(Arpeggio|Pluck|Pad|Bells)$|^(Halves \d|no sound engine)/;
  for (const m of script.matchAll(/"((?:[^"\\]|\\.)*)"/g)) { const s = JSON.parse(`"${m[1]}"`); if (/^[^a-z#.\d:(\[{<\/ -]/.test(s) && /[a-z]{2}/.test(s) && (/ /.test(s) || /^[A-Z][a-zō]+$/.test(s)) && !notUi.test(s) && !/[=;]|=>/.test(s)) want.add(s); }
  for (const m of script.matchAll(/N_DEPTH = \[([^\]]*)\]/g)) for (const s of m[1].matchAll(/"([^"]*)"/g)) want.add(s[1] + " deep");
  for (const m of markup.matchAll(/>([^<>]+)</g)) { const s = m[1].trim(); if (s) want.add(s); }
  for (const m of markup.matchAll(/\b(?:aria-label|placeholder|title)="([^"]+)"/g)) want.add(m[1]);
  const ignore = new Set<string>(i18n.ignore || []);
  for (const s of want) if (!have[s] && !keep.has(s) && !ignore.has(s)) missing.push(`no entry: ${s}`);
  if (missing.length) throw new Error(`build: translations missing (${missing.length}):\n  ` + missing.join("\n  "));
  console.log(`languages: ${Object.values(i18n.langs).join(", ")} · ${Object.keys(have).length} phrases, ${want.size} checked in the page`);
}

const styleEnd = src.indexOf("</style>") + "</style>".length;
const top = src.slice(0, styleEnd).replace(/<meta name="claude:[^>]*>\n?/, "");
const body = src.slice(styleEnd).replace(/^\s+/, "");
const i18nTag = `<script>window.HALVES_I18N = ${JSON.stringify({ langs: i18n.langs, strings: i18n.strings }).replace(/</g, "\\u003c")};</script>`;
const html = head.replace("</head>", top + "\n" + i18nTag + "\n</head>") + body + "\n" + tester + "\n" + foot;

if (!html.includes("<title>Halves</title>") || !html.includes('id="c"')) throw new Error("build: page structure not found");
await Bun.write("index.html", html);
const version = src.match(/const APP_VERSION = "([^"]+)"/)?.[1];
if (!version) throw new Error("build: APP_VERSION not found");
// Every release says what changed: the first open of a new version shows its What's new page (Adam, 9 Dec 2026). No entry, no build.
{ const wn = src.match(/const WHATS_NEW = \[([\s\S]*?)\n  \];/)?.[1];
  if (!wn) throw new Error("build: WHATS_NEW list not found in src/halves.html");
  const m = wn.match(new RegExp(`v: "${version.replace(/\./g, "\\.")}", items: \\[([^\\]]*)\\]`));
  if (!m || !/"[^"]{8,}"/.test(m[1])) throw new Error(`build: no What's new entry for ${version}. Add { v: "${version}", items: [...] } at the top of WHATS_NEW in src/halves.html`); }
await Bun.write("version.json", JSON.stringify({ version }) + "\n");
// The offline cache is named after the version, so each release replaces every cached file (a forgotten hand bump left the old checklist on phones).
{ const sw = await Bun.file("sw.js").text(), next = sw.replace(/const VERSION = "[^"]+";/, `const VERSION = "halves-${version}";`);
  if (next === sw && !sw.includes(`"halves-${version}"`)) throw new Error("build: VERSION line not found in sw.js");
  await Bun.write("sw.js", next); }
console.log(`index.html written (${html.length} bytes), version.json = ${version}`);

// User acceptance test: one list of cases (test/uat.json) becomes the tester page (uat.html) and UAT.md.
const uat = JSON.parse((await Bun.file("test/uat.json").text()).replaceAll("__VERSION__", version));
if (uat.version !== version) throw new Error(`build: test/uat.json is for version ${uat.version}, app is ${version}; review the cases and bump it`);
await Bun.write("uat.json", JSON.stringify(uat) + "\n"); // read by the in-app tester card (?test)
const tpl = await Bun.file("src/uat-template.html").text();
await Bun.write("uat.html", tpl.replace("__UAT__", JSON.stringify(uat)).replaceAll("__VERSION__", version));
const md = [`# Halves · user acceptance test (version ${version})`, "", "Testers: open [uat.html](https://walkadwill.github.io/halves/uat.html) on your phone, mark each case, and send the copied results. This file is generated from `test/uat.json` by `bun build.ts`.", ""];
for (const area of uat.areas) {
  md.push(`## ${area.name}`, "", "| ID | Case | Steps | Expected |", "|---|---|---|---|");
  for (const c of area.cases) md.push(`| ${c.id} | ${c.title} | ${c.steps.map((s, i) => `${i + 1}. ${s}`).join("<br>")} | ${c.expect} |`);
  md.push("");
}
await Bun.write("UAT.md", md.join("\n"));
console.log(`uat.html and UAT.md written (${uat.areas.flatMap(a => a.cases).length} cases)`);
