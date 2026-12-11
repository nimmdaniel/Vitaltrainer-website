# Analytics-Standard (Vitaltrainer-Website)

Gültig für vitalos.at / daniel-vitaltrainer.web.app und alle zukünftigen Angebotsseiten. Ziel: messen, welche Angebote Menschen sehen und wo sie Kontakt aufnehmen — Anzeige-Analyse nur mit Einwilligung, Besucher-Basiszählung anonym ohne Cookies.

## Architektur

```
Seite (HTML/Astro)
  └── /consent.js            — Banner, Entscheidung (localStorage "analytics-consent"), lädt nach „Zustimmen":
        ├── /firebase-analytics.js   — GA4 (G-WF4MC0VMV8), window.vtTrack + vtTrackQueue
        └── /posthog-analytics.js    — PostHog EU 372818, window.vtPostHog + vtPostHogQueue
  └── cloudflareinsights.com/beacon.min.js  — anonyme Besucherzählung, cookie-los, IMMER aktiv
        (per build.mjs in alle dist/**/*.html injiziert, wenn CF_WEB_ANALYTICS_TOKEN gesetzt)
```

- **Keine Analyse-Requests vor Einwilligung** — beide Loader werden ausschließlich dynamisch nach „Zustimmen" geladen. Ausnahme: der cookie-lose Cloudflare-Beacon (siehe unten) läuft immer, da er keine personenbezogenen Daten verarbeitet.
- **GA4 bleibt parallel aktiv** — bestehende Events (vtTrack) werden nicht verändert.
- **Live-Guard:** beide Loader messen nur auf LIVE_HOSTS (daniel-vitaltrainer.web.app, daniel-vitaltrainer.firebaseapp.com, vitalos.at, www.vitalos.at) — Preview/localhost ausgeschlossen.
- **Widerruf:** `consent.js` stoppt GA4 (`ga-disable-*`, `_ga`-Cookies löschen) und PostHog (`opt_out_capturing`, `_ph_`-Cookies löschen); Banner über `data-consent-open` jederzeit wieder aufrufbar.

## PostHog-Konfiguration

- EU-Projekt **372818**, Host `https://eu.i.posthog.com`, Client-Key in `public/posthog-analytics.js` (öffentlich per Design, EU-Verarbeitung, keine USA-Übermittlung).
- `autocapture: false`, `capture_pageview: true`, `disable_session_recording: true`.
- Globale Super-Properties: `site_id` (`web_vitalos` für vitalos.at, `web_dtv` für web.app/firebaseapp.com), `environment: "production"`.

## Event-Schema (Allowlist — nur diese vier, keine Erweiterungen ohne Issue)

| Event | Wann | Properties |
|---|---|---|
| `offer_viewed` | Angebotsseite aufgerufen / Preissektion sichtbar | `offer_id` (z. B. `the_fire`, `dienstleistungsangebot`) |
| `offer_cta_clicked` | Angebots-CTA geklickt | `offer_id`, `cta` (z. B. `erstgespraech`, `gutschein`, `paket`), ggf. `package` |
| `contact_started` | Kontaktformular erster Fokus | `form: "kontakt"` |
| `lead_submitted` | Kontaktformular Versand | `form: "kontakt"`, `newsletter: "ja"|"nein"` |

GA4 behält seinen eigenen Kanon (`contact_form_start`, `generate_lead`, `cta_click`, `view_pricing`, `select_offer`, `contact_click`) — 1:1-Kompatibilität ist nicht Ziel; PostHog ist die Angebots-Analytics-Quelle.

## Neue Angebotsseite anbinden (Workflow)

1. `consent.js` einbinden: `<script type="module" src="/consent.js"></script>` — damit stehen GA4 + PostHog bereit.
2. Page-Load tracken: `trackPH("offer_viewed", { offer_id: "<neues-angebot>" })` (Helper-Muster siehe `public/app.js` / `public/produkte/the-fire/app.js`: fire-and-forget mit `vtPostHogQueue`-Puffer bis zum SDK-Load).
3. CTAs tracken: `trackPH("offer_cta_clicked", { offer_id, cta: "<button-id>" })`.
4. Datenschutz: Analytics-Absatz in `datenschutz.html` gilt projektweit; neue Angebots-Events nennen, wenn neue Datenkategorien entstehen.
5. QA: Check läuft über `npm run check` (Invarianten + Links + Build); Preview-Channel pro PR; Browser-QA siehe unten.

## Cloudflare Web Analytics (anonyme Besucherzählung)

Antwort auf die Lücke „Ablehner sind unsichtbar" (nimmdaniel/Vitaltrainer-website#13): Cloudflare Web Analytics zählt **alle** Besucher — auch die ohne Einwilligung.

- **Cookie-los, keine Wiedererkennung**: Cloudflare setzt keine Cookies und keine wiederkehrende Kennung; einzelne Besucher werden nicht wiedererkannt, es entstehen keine Profile. Deshalb keine Einwilligung nötig (Art. 6 Abs. 1 lit. f DSGVO, berechtigtes Interesse an der Reichweitenmessung).
- **Liefert**: Unique Visitors, Page Views, Pfade, Länder, Referrer — aggregiert, ohne Personenebene, ohne Funnels.
- **Technik**: `scripts/build.mjs` injiziert das offizielle Beacon-Snippet (`static.cloudflareinsights.com/beacon.min.js`) in jede `dist/**/*.html`, wenn `CF_WEB_ANALYTICS_TOKEN` gesetzt ist (CI: Repo-Secret `CF_WEB_ANALYTICS_TOKEN`, lokal: env). Ohne Token läuft der Build grün ohne Injektion — der Beacon ist niemals direkt in Quell-HTML eingebettet.
- **Auswertung**: Cloudflare-Dashboard → Analytics & Logs → Web Analytics (Site „vitalos.at").
- **Trennung**: Der Beacon ersetzt GA4/PostHog nicht — Funnels und Angebotsevents bleiben consent-gebunden in PostHog.

## QA-Checkliste (vor jeder Änderung an Analytics)

- [ ] Ohne Einwilligung: keine Requests an posthog/gtag (DevTools Network)
- [ ] „Zustimmen": beide Loader laden, `$pageview` + Angebotsevents erscheinen in PostHog (EU 372818)
- [ ] Widerruf („Einstellung ändern" → Ablehnen): keine weiteren Events
- [ ] GA4 Realtime zeigt die vtTrack-Events unverändert
- [ ] Kein Doppel-Init (Loader nur via consent.js, nie direkt einbinden — Invariante)
- [ ] Preview-Channel-Deploy grün, danach Production-Deploy grün
- [ ] Mit CF_WEB_ANALYTICS_TOKEN: genau ein `beacon.min.js` pro Seite; ohne Token: kein Beacon, Build trotzdem grün

## Verwandte Issues

- Epic: nimmdaniel/Vitaltrainer-website#3 (PostHog-Rollout, Serie #4–#8, abgeschlossen)
- Anonyme Besucherzählung: nimmdaniel/Vitaltrainer-website#13
- Koordination: nimmsel23/Vitaltrainer#32
