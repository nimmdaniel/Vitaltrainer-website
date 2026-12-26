// Pflicht-Bausteine der Trainer-Core-Seiten (Unterseiten vitalos/ und produkte/ ausgenommen).
import { readdir, readFile } from "node:fs/promises";
import { resolve, join } from "node:path";

const src = resolve(import.meta.dirname, "..", "dist");
const read = (f) => readFile(join(src, f), "utf8");
const corePages = (await readdir(src)).filter((f) => f.endsWith(".html"));
const errors = [];

for (const page of corePages) {
  const h = await read(page);
  const contact = h.match(/<form\b[^>]*id="contact-form"[^>]*>[\s\S]*?<\/form>/)?.[0];
  if (contact && !/<input\b(?=[^>]*name="email")(?=[^>]*type="email")(?=[^>]*\srequired\b)[^>]*>/.test(contact)) {
    errors.push(`${page}: Kontaktformular braucht eine verpflichtende E-Mail-Adresse`);
  }
  for (const needle of ['src="/app.js"', 'src="/consent.js"', 'href="/impressum.html"', 'href="/datenschutz.html"']) {
    if (!h.includes(needle)) errors.push(`${page}: ${needle} fehlt`);
  }
  if (/<script[^>]+firebase-analytics\.js/.test(h)) errors.push(`${page}: firebase-analytics.js darf nur über consent.js geladen werden`);
  if (/fonts\.(googleapis|gstatic)\.com/.test(h)) errors.push(`${page}: externe Google Fonts (selbst hosten: /assets/fonts/)`);
  if (page === "index.html" && /class="front"|daniel-nimmrichter\.at/.test(h.replace(/<footer[\s\S]*?<\/footer>/g, ""))) {
    errors.push("index.html: One-Pager/Landingpage-Mix (section.front) gehört nach landingpage/, nicht in die Trainer-Seite");
  }
}

const index = await read("index.html");
if (!index.includes('id="contact-form"')) errors.push("index.html: Kontaktformular #contact-form fehlt");
if (!/script\.google\.com\/macros\/s\/[^/]+\/exec/.test(index)) errors.push("index.html: GAS-Webapp-URL im Formular fehlt");
if (/fonts\.(googleapis|gstatic)\.com/.test(await read("styles.css"))) errors.push("styles.css: externe Google Fonts");

for (const f of ["consent.js", "firebase-analytics.js", "app.js", "assets/hero.png", "assets/kraft.webp", "assets/fonts/manrope-latin.woff2", "assets/fonts/dm-sans-latin.woff2"]) {
  await readFile(join(src, f)).catch(() => errors.push(`${f} fehlt`));
}

// landingpage/ wurde mit der Astro-Umstrukturierung aufgelöst (One-Pager ist in index.html aufgegangen).
for (const f of ["vitalos/index.html"]) {
  await readFile(join(src, f)).catch(() => errors.push(`${f} fehlt (GPT-Import: npm run build bzw. sync)`));
}

if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`Invarianten ok (${corePages.length} Core-Seiten)`);
