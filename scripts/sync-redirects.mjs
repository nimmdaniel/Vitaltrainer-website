// Spiegelt redirects.yaml (Quelle der Wahrheit) in firebase.json, firebase.hosting.json und vercel.json.
// Aufruf: node scripts/sync-redirects.mjs          -> schreibt die JSONs
//         node scripts/sync-redirects.mjs --check  -> nur prüfen, exit 1 bei Drift
import { readFile, writeFile } from "node:fs/promises";
import { resolve, join } from "node:path";

const root = resolve(import.meta.dirname, "..");
const checkOnly = process.argv.includes("--check");

function parseRedirects(yaml) {
  const out = [];
  let cur = null;
  const clean = (v) => v.trim().replace(/^["']|["']$/g, "");
  for (const raw of yaml.split("\n")) {
    const line = raw.replace(/\s+#.*$/, "");
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const listItem = line.match(/^\s*-\s*(.*)$/);
    const kv = line.match(/^\s+([a-z]+):\s*(.+)$/);
    if (listItem) {
      cur = {};
      out.push(cur);
      const inline = listItem[1].match(/^([a-z]+):\s*(.+)$/);
      if (inline) cur[inline[1]] = clean(inline[2]);
      continue;
    }
    if (kv && cur) { cur[kv[1]] = clean(kv[2]); continue; }
    throw new Error(`Ungültige Zeile in redirects.yaml: ${raw}`);
  }
  for (const r of out) {
    if (!r.source || !r.destination || !r.type) throw new Error(`Unvollständiger Eintrag in redirects.yaml: ${JSON.stringify(r)}`);
    r.type = Number(r.type);
    if (![301, 302].includes(r.type)) throw new Error(`Ungültiger type in redirects.yaml: ${r.type}`);
  }
  return out;
}

const redirects = parseRedirects(await readFile(resolve(root, "redirects.yaml"), "utf8"));

async function updateJson(file, indent, apply) {
  const path = resolve(root, file);
  const json = JSON.parse(await readFile(path, "utf8"));
  apply(json);
  const serialized = JSON.stringify(json, null, indent) + "\n";
  const current = await readFile(path, "utf8");
  if (current === serialized) return false;
  if (checkOnly) return true;
  await writeFile(path, serialized);
  return true;
}

const changed = [];

// firebase.json: Hosting-Site daniel-vitaltrainer (die zweite Site daniel-nimmrichter behält ihre eigenen Redirects)
if (await updateJson("firebase.json", 2, (j) => {
  const site = j.hosting.find((h) => h.site === "daniel-vitaltrainer");
  site.redirects = redirects;
})) changed.push("firebase.json");

// firebase.hosting.json: Quelle für die Cloudflare-_redirects in scripts/build.mjs
if (await updateJson("firebase.hosting.json", 1, (j) => {
  j.redirects = redirects;
})) changed.push("firebase.hosting.json");

// vercel.json: type -> permanent. Firebase-Glob "/**" ist dort kein gültiges source-Pattern
// (path-to-regexp: "**" = "Nothing to repeat"); Vercel erwartet ":path*".
const toVercelSource = (source) => source.replace(/\/\*\*$/, "/:path*");
if (await updateJson("vercel.json", 2, (j) => {
  j.redirects = redirects.map((r) => ({ source: toVercelSource(r.source), destination: r.destination, permanent: r.type === 301 }));
})) changed.push("vercel.json");

if (checkOnly) {
  if (changed.length) {
    console.error(`Redirects nicht synchron (npm run sync:redirects ausführen): ${changed.join(", ")}`);
    process.exit(1);
  }
  console.log("Redirects synchron (redirects.yaml = JSONs)");
} else if (changed.length) {
  console.log(`redirects.yaml gespiegelt nach: ${changed.join(", ")}`);
} else {
  console.log("Redirects bereits synchron");
}
