# Trainingsstart mit Praxisteil

Eigenständige Angebotsseite von Daniel Nimmrichter für persönliche Einzelbegleitung in Wien: **75 Minuten für 110 €**, inklusive Praxisteil und persönlichem Startplan.

## Dateien und Nutzung

- `index.html`: vollständige Seite mit Angebot, Ablauf, Startplan-Vorschau und Terminfragen.
- `styles.css`: responsive Gestaltung in Papierweiß, Petrol und Terrakotta.
- `site.js`: mobiler Buchungszugang; Ablauf und FAQ funktionieren mit nativen HTML-Elementen.
- `assets/`: vorhandene Bewegungsillustration, lokale Work-Sans-Schriften und Schriftlizenz.

Alle Buchungsbuttons führen zu **https://termin.daniel-nimmrichter.at**. Bilder, Schriften und Skript liegen lokal; es gibt keine Tracker oder Besucherformulare. Interne Coach-Unterlagen und Muster-Klientendaten sind nicht Bestandteil dieser Seite.

Für eine lokale Ansicht in diesem Ordner starten:

```sh
python3 -m http.server 8080
```

Danach `http://localhost:8080` öffnen. Es sind kein Build und keine Paketinstallation nötig.

## Quelle und Hosting

- Führender Quellpfad auf ausdrücklichen Wunsch vom 19.12.2026: `nimmsel23/Vitaltrainer/website/trainingsstart/`.
- Die bestehende private Sites-Vorschau ist unter https://trainingsstart-daniel.nimmdaniel.chatgpt.site veröffentlicht. Sie ist eine separat gespeicherte Fassung; ein Commit in Vitaltrainer aktualisiert sie nicht automatisch.
- Ein öffentliches Hosting richtet sich nach der Repository-Regel für Angebotsseiten: **Cloudflare Pages**, Root-Verzeichnis `website/trainingsstart`, kein Build-Befehl, Ausgabeverzeichnis `.`. Ein Cloudflare-Projekt oder öffentliches Deployment wird durch diesen Export nicht angelegt.
- Die HTML-Datei behält den bisherigen Vorschauzustand mit `noindex, nofollow` bei. Vor einem öffentlichen Go-live Suchmaschinenfreigabe und absolute Social-Bild-URL passend zum tatsächlichen Hosting setzen.
- Die Sites-Projektkennung und Git-Metadaten gehören nicht zum portablen Export.

## Prüfstand

JavaScript-Syntax, lokale Dateiverweise, Ankerziele und Buchungslinks werden beim Export geprüft. Eine visuelle Browserprüfung ist für diesen Stand noch offen.

Work Sans steht unter der SIL Open Font License; siehe `assets/FONT-LICENSE.txt`.
