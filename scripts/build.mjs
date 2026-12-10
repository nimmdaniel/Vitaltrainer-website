// Build: astro build (public/ + src/pages -> dist/), danach Aliases + _redirects/_headers
import { cp, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const output = resolve(root, "dist");

// 0. THE-FIRE-Seite aus dem Produkt-Repo-Submodul syncen (website/src/page/ -> src/pages + public/)
const theFirePageSrc = resolve(root, "produkte/the-fire/website/src/page/produkte/the-fire");
const theFirePageDest = resolve(root, "src/pages/produkte/the-fire");
await rm(theFirePageDest, { recursive: true, force: true });
await rm(resolve(root, "public/produkte/the-fire"), { recursive: true, force: true });
for (const entry of await readdir(theFirePageSrc)) {
  if (entry.endsWith(".astro")) {
    await cp(resolve(theFirePageSrc, entry), resolve(theFirePageDest, entry));
  } else {
    await cp(resolve(theFirePageSrc, entry), resolve(root, "public/produkte/the-fire", entry));
  }
}

// 1. Astro-Build (statischer Output nach dist/)
const astro = spawnSync(process.execPath, [resolve(root, "node_modules/astro/bin/astro.mjs"), "build"], {
  cwd: root,
  stdio: "inherit",
});
if (astro.status) process.exit(astro.status ?? 1);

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

// 2. Alias-Pfade für /the-fire
const theFireSrc = resolve(output, "produkte/the-fire");
for (const alias of ["the-fire", "angebote/the-fire", "angebot/the-fire"]) {
  const dest = resolve(output, alias);
  await rm(dest, { recursive: true, force: true });
  await cp(theFireSrc, dest, { recursive: true });
}

// 3. Firebase-Regeln -> Cloudflare Pages _redirects/_headers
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
