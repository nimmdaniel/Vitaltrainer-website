// Build: astro build (src/pages + public/ -> dist/), danach Aliases + _redirects/_headers
import { cp, mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const output = resolve(root, "dist");

// 0. Angebotsseiten aus den Produkt-Repo-Submodulen syncen
//    (produkte/<repo>/website/src/page/<pfad>/ -> src/pages/<pfad> für .astro, public/<pfad> sonst)
const submoduleRoot = resolve(root, "produkte");
for (const repo of await readdir(submoduleRoot)) {
  const pageSrc = resolve(submoduleRoot, repo, "website/src/page");
  let entries;
  try { entries = await readdir(pageSrc, { withFileTypes: true, recursive: true }); } catch { continue; }
  for (const e of entries) {
    if (!e.isFile()) continue;
    const rel = resolve(e.parentPath ?? e.path, e.name).slice(pageSrc.length + 1);
    const target = e.name.endsWith(".astro")
      ? resolve(root, "src/pages", rel)
      : resolve(root, "public", rel);
    await mkdir(resolve(target, ".."), { recursive: true });
    await cp(resolve(pageSrc, rel), target);
  }
}

// 0b. Angebotsseiten aus angebote/<repo>/ (z. B. own-your-training, Pre-Funnel zu THE FIRE)
//     -> public/angebote/<repo>/, ohne .git und Markdown
const angeboteRoot = resolve(root, "angebote");
for (const repo of await readdir(angeboteRoot).catch(() => [])) {
  const dest = resolve(root, "public/angebote", repo);
  await rm(dest, { recursive: true, force: true });
  await cp(resolve(angeboteRoot, repo), dest, {
    recursive: true,
    filter: (src) => !src.split("/").pop().startsWith(".") && !src.endsWith(".md"),
  });
}

// 1. Astro-Build (statischer Output nach dist/)
const astro = spawnSync(process.execPath, [resolve(root, "node_modules/astro/bin/astro.mjs"), "build"], {
  cwd: root,
  stdio: "inherit",
});
if (astro.status) process.exit(astro.status ?? 1);

for (const required of [
  "index.html",
  "vitalos/index.html",
  "styles.css",
  "app.js",
  "assets/hero.png",
]) {
  await stat(resolve(output, required));
}

// 2. Alias-Pfade: jedes Produkt unter /produkte/<slug> ist auch unter /<slug> erreichbar
//    (Legacy-Aliase für THE FIRE bleiben erhalten)
const legacyAliases = { "the-fire": ["the-fire", "angebote/the-fire", "angebot/the-fire"] };
for (const slug of await readdir(resolve(output, "produkte"))) {
  const src = resolve(output, "produkte", slug);
  for (const alias of legacyAliases[slug] ?? [slug]) {
    const dest = resolve(output, alias);
    await rm(dest, { recursive: true, force: true });
    await cp(src, dest, { recursive: true });
  }
}

// 2b. Cloudflare Web Analytics Beacon injizieren (anonym, cookie-los, consent-frei).
//     Läuft nur, wenn CF_WEB_ANALYTICS_TOKEN gesetzt ist (lokal via env, CI via Secret).
const cfToken = process.env.CF_WEB_ANALYTICS_TOKEN;
if (cfToken) {
  const beacon = `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"${cfToken}"}'></script>`;
  const inject = async (dir) => {
    for (const e of await readdir(dir, { withFileTypes: true })) {
      const p = resolve(dir, e.name);
      if (e.isDirectory()) await inject(p);
      else if (e.name.endsWith(".html")) {
        const html = await readFile(p, "utf8");
        if (!html.includes("cloudflareinsights")) {
          // Platzierung: head bevorzugt (defer), sonst body/html/Ende — manche Seiten (z. B. VitalOS-Datenschutz) haben kein <head>
          const at = ["</head>", "</body>", "</html>"].find((tag) => html.includes(tag));
          const out = at ? html.replace(at, `${beacon}\n${at}`) : `${html}\n${beacon}\n`;
          await writeFile(p, out);
        }
      }
    }
  };
  await inject(output);
  console.log("Cloudflare Web Analytics Beacon injiziert");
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
