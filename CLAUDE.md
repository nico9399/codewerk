# Codewerk

Lern-App für das Studium Wirtschaftsinformatik (FernUni Hagen, Start 01.04.2027) und den KI-Meisterkurs. Live: https://nico9399.github.io/codewerk/
Allgemeine Regeln stehen in der CLAUDE.md im Ordner darüber (falls vorhanden). Details zu Inhalten: README.md.

## Aufbau
- `index.html`, `styles.css`, `js/app.js` (Logik), `js/util.js` (Hilfen, Diagramme `U.chart`).
- Inhalte je Bereich in `data/*.js` (z. B. `ki.js`, `wi.js`, `cs.js`, `db.js`). Nur die Datei lesen, die die Aufgabe betrifft, die Dateien sind groß.
- `vendor/` enthält sql.js (SQL im Browser). Nicht ändern.
- Speicher: localStorage `codewerk-v1`, laufende Sitzung `codewerk-v1-session`.
- `sw.js`: Cache-Name `codewerk-vNN` bei jeder Änderung hochzählen.

## Regeln für Fragen
- Falschantworten sind plausible Halbwahrheiten, kein offensichtlicher Unsinn.
- Alle Antworten ähnlich lang; die richtige darf nicht an Länge oder Genauigkeit erkennbar sein.
- Signalwörter (immer, nie, garantiert …) nicht nur in Falschantworten.
- Mehrfachauswahl (`t: "multi"`): immer 5 Antworten, 1–4 richtig.
- Lösungswege: Idee, nummerierte Schritte mit echten Zahlen, Ergebnis fett, typische Falle.
- Generator-Namen müssen über alle Dateien eindeutig sein.
