// Build index.html with Node (same output as tools/build.py): node tools/build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(ROOT, "src");
const read = p => readFileSync(join(ROOT, p), "utf8").replace(/\r\n/g, "\n");
const tokens = read("src/styles/tokens.css");
const bundle = read("src/styles/components.css").replace(/^@import[^\n]*\n/gm, "");
const layout = read("src/styles/layout.css");
const head = read("tools/head.html").replace("{tokens}", tokens).replace("{bundle}", bundle).replace("{layout}", layout);
let body = ["i18n.js", "data-state.js", "views.js", "lesson.js", "events.js", "boot.js"].map(p => read("src/" + p)).join("");
// brand assets are inlined so index.html works as one file
for (const f of ["englishlama-logo.svg", "llama.svg"]) {
  const data = "data:image/svg+xml;base64," + Buffer.from(read("assets/brand/" + f)).toString("base64");
  body = body.split(`assets/brand/${f}`).join(data);
}
const out = head + body;
writeFileSync(join(ROOT, "index.html"), out);
console.log("index.html built,", Buffer.byteLength(out), "bytes");
