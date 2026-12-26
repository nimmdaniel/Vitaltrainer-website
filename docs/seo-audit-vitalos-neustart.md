# SEO-Audit: vitalos.at/neustart

## Kurzfazit
Die Seite erklärt das Angebot überzeugend und enthält viele konkrete Inhalte für Menschen, die wieder mit Training beginnen möchten. Der größte SEO-Hebel ist, die Suchabsicht klarer zu benennen: „Neustart“ allein ist mehrdeutig und wird in der Suche von der österreichischen Organisation NEUSTART überlagert. Zusätzlich fehlen öffentlich erreichbare `robots.txt` und `sitemap.xml`.

## Priorisierte Verbesserungen

### 1. Suchintention im Seitentitel und in der H1 schärfen
- **Befund: geprüft.** Der aktuelle Seitentitel lautet „Neustart 12 Angebot“. Die H1 lautet „Fang wieder an.“
- **Änderung:** Seitentitel ersetzen durch: `Neustart 12: Personal Training in Wien für deinen Wiedereinstieg | VitalOS`
- **H1 ersetzen durch:** `Neustart 12: Personal Training in Wien für deinen Wiedereinstieg`
- Den emotionalen Satz „Fang wieder an.“ als Unterzeile direkt darunter behalten.
- **Wirkung:** hoch. **Aufwand:** niedrig.

### 2. Meta-Beschreibung für die Angebotsseite ergänzen
- **Befund: nicht geprüft.** Die öffentliche Auswertung der `/neustart`-Seite hat keine Meta-Beschreibung geliefert; daraus lässt sich nicht ableiten, dass sie fehlt.
- **Vorschlag:** `Neustart 12 ist persönliches 1:1-Training in Wien für deinen Wiedereinstieg. Check-up, 10 Einheiten und ein Plan für daheim. Kostenloses Erstgespräch.`
- **Wirkung:** mittel bis hoch. **Aufwand:** niedrig.

### 3. Die Mehrdeutigkeit von „Neustart“ aktiv entschärfen
- **Befund: geprüft.** Eine Suche nach `site:vitalos.at/neustart` und „Neustart 12“ lieferte keine VitalOS-Seite. Die Ergebnisse wurden stattdessen von der österreichischen Organisation NEUSTART dominiert.
- **Änderung:** Im ersten Absatz und in mindestens einer Zwischenüberschrift konsequent „Neustart 12 Personal Training in Wien“ verwenden. Zum Beispiel: `Neustart 12 ist persönliches Training in Wien für Menschen, die nach einer Pause wieder anfangen möchten.`
- Den Markennamen „Neustart 12“ beibehalten, aber nicht als einziges wichtiges Suchsignal verwenden.
- **Wirkung:** hoch. **Aufwand:** niedrig.

### 4. Interne Verlinkung mit beschreibenden Linktexten verbessern
- **Befund: geprüft.** Die Startseite verlinkt auf die Angebotsseite, der sichtbare Linktext ist sinngemäß „Angebot“ beziehungsweise „Mehr über ...“. Die `/neustart`-Seite selbst zeigt in der ausgelesenen Fassung keine erkennbare Verlinkung zurück zur Startseite oder zu passenden Leistungsseiten.
- **Änderung:** Auf der Startseite einen Link mit dem Text `Neustart 12: Personal Training für den Wiedereinstieg` ergänzen. Auf `/neustart` Links zu `Leistungen & Ablauf`, `Über mich` und Kontakt mit beschreibenden Texten setzen, zum Beispiel `Mehr über Daniels Personal Training in Wien`.
- **Wirkung:** mittel. **Aufwand:** niedrig bis mittel.

### 5. `robots.txt` und `sitemap.xml` bereitstellen
- **Befund: geprüft.** Beide Adressen liefern derzeit eine 404-Seite statt einer Datei.
- **Änderung:** Eine gültige `robots.txt` mit Verweis auf die XML-Sitemap veröffentlichen und eine XML-Sitemap mit den wichtigen Seiten bereitstellen, mindestens `/`, `/neustart`, `/dienstleistungsangebot`, `/ansatz` und `/ueber-mich`. Danach die Sitemap in Google Search Console einreichen.
- **Wirkung:** hoch für Crawling und Auffindbarkeit. **Aufwand:** mittel.

### 6. Inhalte für konkrete Suchanfragen ausbauen
- **Befund: geprüft und abgeleitet.** Die Seite beantwortet bereits „Bin ich außer Form?“, Schmerzen, Ort, Ausfallwoche und Ablauf. Aus dem vorhandenen Inhalt lassen sich eigene Suchthemen ableiten: Personal Training Wien nach Trainingspause, Wiedereinstieg ins Training, Einzeltraining für Anfänger und Training nach längerer Pause.
- **Änderung:** Einen kurzen Abschnitt ergänzen, der diese Begriffe natürlich abdeckt, plus je einen eigenen hilfreichen Artikel oder Abschnitt zu `Personal Training für Anfänger in Wien` und `Wiedereinstieg nach längerer Trainingspause`. Nicht mit Keywords überladen.
- **Wirkung:** mittel bis hoch. **Aufwand:** mittel.

## Search-Console-Befunde, jetzt geprüft
- **Geprüft:** Im Zeitraum 26.09.2026 bis 22.12.2026 gab es für die Property `sc-domain:vitalos.at` insgesamt nur wenige Suchsignale. Sichtbare Suchanfragen waren `vitalos`, `vitaltraining`, `vitalus` und `trainingsplan kosten`. Für `vitalos` lag die durchschnittliche Position bei 4, für `vitaltraining` bei 9,14. Es wurden keine Klicks aus diesen Suchanfragen gemeldet.
- **Geprüft:** `/neustart` erscheint nicht in den von Search Console gemeldeten Seiten mit Impressionen. Das beweist allein noch keine Nicht-Indexierung.
- **Geprüft:** Die URL-Prüfung meldet für `https://vitalos.at/neustart` „URL ist Google nicht bekannt“ und keinen bestätigten Indexierungsstatus. Das ist aktuell der wichtigste technische Befund.
- **Geprüft:** In Search Console ist keine eingereichte Sitemap aufgeführt.
- **Konkrete Reihenfolge:** zuerst eine echte Sitemap und `robots.txt` veröffentlichen, danach die Sitemap in Search Console einreichen und anschließend die URL `/neustart` zur Prüfung beziehungsweise Indexierung anstoßen. Erst danach lohnt sich eine erneute Bewertung der Rankings.

## Weitere Checks
- **Geprüft:** `/neustart` antwortet mit Status 200; die Seite enthält einen klaren Angebotstext, Preise, Ablauf, FAQ-artige Fragen und mehrere Kontaktmöglichkeiten. Homepage, Leistungsseite, Ansatzseite und Über-mich-Seite antworten ebenfalls mit Status 200.
- **Nicht geprüft:** mobile Ladezeit, Core Web Vitals, strukturierte Daten und tatsächliche Bild-Alternativtexte. Die Seitenauswertung liefert dafür keine verlässlichen Werte. Mobile Ladezeit sollte mit einem mobilen PageSpeed-Test geprüft werden; strukturierte Daten und Bildtexte direkt im Seitencode beziehungsweise im Editor.
- **Ableitung:** Die bestehende Seite wirkt inhaltlich vertrauenswürdig und konkret. Der nächste Schritt sollte daher nicht mehr Text um jeden Preis sein, sondern zuerst Indexierbarkeit, Sitemap und klare Suchsignale für „Personal Training in Wien“.

## Gelesene Seiten und Quellen
- https://vitalos.at/neustart
- https://vitalos.at/
- https://vitalos.at/dienstleistungsangebot
- https://vitalos.at/ansatz
- https://vitalos.at/ueber-mich
- https://vitalos.at/robots.txt
- https://vitalos.at/sitemap.xml
- Öffentliche Suche nach `site:vitalos.at/neustart Personal Training Wien Neustart 12`
