// Builds index.html for standalone hosting from src/halves.html (the same page that runs as a Claude artifact).
// The artifact page has no <head>; its <title>, font links and <style> move into the standalone head.
const src = await Bun.file("src/halves.html").text();
const head = await Bun.file("src/head.html").text();
const foot = await Bun.file("src/foot.html").text();

const styleEnd = src.indexOf("</style>") + "</style>".length;
const top = src.slice(0, styleEnd).replace(/<meta name="claude:[^>]*>\n?/, "");
const body = src.slice(styleEnd).replace(/^\s+/, "");
const html = head.replace("</head>", top + "\n</head>") + body + "\n" + foot;

if (!html.includes("<title>Halves</title>") || !html.includes('id="c"')) throw new Error("build: page structure not found");
await Bun.write("index.html", html);
const version = src.match(/const APP_VERSION = "([^"]+)"/)?.[1];
if (!version) throw new Error("build: APP_VERSION not found");
await Bun.write("version.json", JSON.stringify({ version }) + "\n");
console.log(`index.html written (${html.length} bytes), version.json = ${version}`);
