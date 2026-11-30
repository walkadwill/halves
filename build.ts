// Builds index.html for standalone hosting from src/halves.html (the same page that runs as a Claude artifact).
// The artifact page has no <head>; its <title>, font links and <style> move into the standalone head.
const src = await Bun.file("src/halves.html").text();
const head = await Bun.file("src/head.html").text();
const foot = await Bun.file("src/foot.html").text();
const tester = await Bun.file("src/tester.html").text();

const styleEnd = src.indexOf("</style>") + "</style>".length;
const top = src.slice(0, styleEnd).replace(/<meta name="claude:[^>]*>\n?/, "");
const body = src.slice(styleEnd).replace(/^\s+/, "");
const html = head.replace("</head>", top + "\n</head>") + body + "\n" + tester + "\n" + foot;

if (!html.includes("<title>Halves</title>") || !html.includes('id="c"')) throw new Error("build: page structure not found");
await Bun.write("index.html", html);
const version = src.match(/const APP_VERSION = "([^"]+)"/)?.[1];
if (!version) throw new Error("build: APP_VERSION not found");
await Bun.write("version.json", JSON.stringify({ version }) + "\n");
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
