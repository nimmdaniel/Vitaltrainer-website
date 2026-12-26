# Vitaltrainer website

Aktueller Quellstand der Vitaltrainer-Website mit separater VitalOS-Infoseite.

## Local preview

```sh
cd website/dist
python3 -m http.server 8080
```

Im Browser http://localhost:8080 öffnen. Kein Build und keine Installation nötig.

## Files

- `dist/index.html`: Landingpage und Dienstleistungsangebot.
- `dist/vitalos.html`: separate VitalOS-Infoseite.
- `dist/styles.css`: gemeinsames Design.
- `dist/hero.png`: Titelbild.
- `.openai/hosting.json`: bestehende Sites-Konfiguration.

Live auf Firebase (folgt `main`, sobald der Sync-PR grün ist): https://daniel-vitaltrainer.web.app
chatgpt.site folgt Git nicht.

## Veröffentlichung

| Ordner | Öffentlich | Ziel | Auslöser |
| --- | --- | --- | --- |
| `vitalos-dashboard/` | nein (abgelöst) | früher https://nimmsel23.github.io/vitalos/ — Quelle jetzt `vitalos/prod/dashboard/` | kein Deploy aus diesem Repo |
| `dist/` | ja, nach Sperrliste | Firebase `/`, `/impressum.html`, `/datenschutz.html` plus Assets | Push `main` → Dispatch → `sync/gpt` → Deploy |
| `landingpage/` | ja, nach Sperrliste | Firebase `/landingpage/` | derselbe Dispatch |
| `vitalos-public/` | ja, nach Sperrliste | Firebase `/vitalos/` und `/vitalos.html` | derselbe Dispatch |
| `vitalos-ceo-dashboard/`, `vitalos-cpo-dashboard/`, `vitalos-cto-dashboard/` | nein | nur Verweis, Original `nimmsel23/vos` | kein Deploy |
| `vitalos-smart-logging/` | nein | privater Prototyp, kein Pages/Firebase | kein Deploy |
| `entwuerfe/` | nein | Entwürfe für den Webauftritt (`webauftritt.html`, `sturzprophylaxe.html` als Fork davon), nur als private Claude-Seiten angesehen | kein Deploy |
| `docs/` | nein | Archiv (Dashboard-Build plus Angebots-PDF), Live-Dashboard kommt aus `vitalos-dashboard/` | kein Deploy |
| Angebotsseiten (Kurs-Landings `website/<angebot>/`, Produkt-Angebotsseiten wie THE FIRE) | ja | **immer Cloudflare Pages** (`*.pages.dev` / Custom Domain, Account `nimmsel23`) — nie Firebase, nie öffentliche chatgpt.site, nie Vercel | Pages-GitHub-Integration auf `main` oder `wrangler pages deploy`; siehe AGENTS.md „Hosting-Regel: Angebotsseiten immer auf Cloudflare“ |

Sperrliste: Secret `PUBLIC_DENYLIST` (Klartextnamen) gilt nur noch für das Entwicklungsdashboard (GitHub Pages), nicht für den Website-Sync nach Firebase.

## VitalOS Prod Living Dashboard

Nicht mehr hier. Quelle und Publisher: `nimmsel23/vitalos` → `prod/dashboard/`
→ https://nimmsel23.github.io/vitalos/. Der Ordner `vitalos-dashboard/` ist nur noch ein Verweis.

## VitalOS CEO-, CPO- und CTO-Dashboard

Nicht hier. Original und einzige Quelle: `nimmsel23/vos` (`ceo/dashboard/`, `cpo/dashboard/`, `cto/dashboard/`, siehe `boards/README.md`). Die Ordner in diesem Repo sind nur Verweise und werden nicht veröffentlicht.

## Inhaltsseiten und Referenzen

- `dist/index.html` führt kurz durch Angebot, Preise, Ansatz und Kontakt.
- `dist/dienstleistungsangebot.html` enthält den vollständigen Leistungsumfang.
- `dist/ansatz.html` enthält die vier Bereiche und Fachthemen.
- `dist/ueber-mich.html` stellt Daniel und seine Ausrichtung vor.
- `dist/referenzen.html` zeigt die Praxisbeispiele.
- [`../referenzen/`](../referenzen/README.md) enthält pro Praxisbeispiel eine Markdown-Datei als gemeinsame Quelle.

Neue Einsätze werden als einzelne Markdown-Dateien in `referenzen/` ergänzt. `content/referenzen.json` und die HTML-Seite sind daraus erzeugte Ausgaben.

Nach Änderungen in `referenzen/` im Ordner `website/` ausführen:

```sh
python3 scripts/render-references.py
```

Das Skript erzeugt `content/referenzen.json` und aktualisiert den markierten Referenzbereich in `dist/referenzen.html`. Markdown-Quellen, JSON und HTML gemeinsam committen. Der öffentliche Bereich enthält nur die dafür vorgesehenen Angaben.

## Landkarte

Wo welche Website liegt (SOT-Repo → Hosting → Live-URL, DNS/Domain-Lage,
Konventionsregeln): **`nimmsel23/vos → websites.md`**.
Wer hier eine Seite anfasst oder live stellt, hält die Karte aktuell.
