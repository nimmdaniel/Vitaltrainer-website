// Build: src/ -> dist/ (einziger Output, deployt nach Cloudflare Pages)
// Firebase-Hosting-Regeln (redirects/headers/rewrites) werden als _redirects/_headers uebernommen.
import { cp, mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const source = resolve(root, "src");
const output = resolve(root, "dist");

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(source, output, { recursive: true });

for (const required of [
  "index.html",
  "vitalos.html",
  "vitalos/index.html",
  "styles.css",
  "app.js",
  "assets/hero.png",
]) {
  await stat(resolve(output, required));
}

// Alias-Pfade für /the-fire
const theFireSrc = resolve(output, "produkte/the-fire");
for (const alias of ["the-fire", "angebote/the-fire", "angebot/the-fire"]) {
  const dest = resolve(output, alias);
  await rm(dest, { recursive: true, force: true });
  await cp(theFireSrc, dest, { recursive: true });
}

// Firebase-Regeln -> Cloudflare Pages _redirects/_headers
const firebase = JSON.parse(await readFile(resolve(root, "firebase.hosting.json"), "utf8"));

const lines = [];
for (const r of firebase.redirects ?? []) lines.push(`${r.source} ${r.destination} ${r.type}`);
for (const r of firebase.rewrites ?? []) lines.push(`${r.source} ${r.destination} 200`);
lines.push("");
await writeFile(resolve(output, "_redirects"), lines.join("\n"));

const headerLines = [];
for (const h of firebase.headers ?? []) {
  headerLines.push(h.source);
  for (const [k, v] of Object.entries(h.headers ?? {})) headerLines.push(`  ${k}: ${v}`);
}
headerLines.push("");
await writeFile(resolve(output, "_headers"), headerLines.join("\n"));

console.log("Build created in dist/");
