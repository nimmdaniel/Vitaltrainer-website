# Somatic Physical Culture

Eigenständige statische Landingpage mit Astro 6. Getestet mit Node 24 und pnpm 11.25.0.

Im entpackten Projektordner ausführen

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Mit `pnpm build` die statische Ausgabe erzeugen und mit `pnpm preview` prüfen. Für einen Unterpfad etwa `BASE_PATH=/somatic/ pnpm build` verwenden. Nur den Inhalt von dist/ ausliefern. Die beiliegende dist/index.html lässt sich direkt im Browser öffnen.

## Bearbeiten

- src/site.ts enthält Name, Ort, E-Mail und Indexierung.
- src/pages/index.astro enthält die Texte und die Reihenfolge der Abschnitte.
- src/components/ enthält die SVG-Grafik und den Kontaktbereich.
- src/layouts/Page.astro enthält Navigation, Metadaten und Fußzeile.
- src/styles/site.css steuert Farben, Schrift und mobile Darstellung.

Vor dem öffentlichen Start Kontaktadresse, persönliche Angaben und Ausbildungsstand bestätigen, Impressum und Datenschutz ergänzen und die Indexierung bewusst freigeben. Der Kontaktlink öffnet das lokale Mailprogramm. Es gibt keine automatische Terminbuchung.
