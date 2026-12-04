// Codewerk – Bereich Datenbanken und Modellierung
// SQL-Aufgaben laufen echt im Browser (sql.js / SQLite) auf einer kleinen Übungsdatenbank.
(function () {
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const code = (s) => `<pre class="code"><code>${esc(s.trim())}</code></pre>`;
  const mc = (q, opts, sol) => ({ t: "mc", q, opts, a: 0, sol });
  const multi = (q, opts, a, sol) => ({ t: "multi", q, opts, a, sol });
  const sql = (q, solution, sol, extra = {}) => Object.assign({ t: "sql", q, solution, sol }, extra);
  const L = (id, title, learn, ex) => ({ id, title, topic: id, learn, ex });

  // Übungsdatenbank: ein kleiner Fertigungsbetrieb
  const SCHEMA = `
CREATE TABLE kunden (kunde_id INTEGER PRIMARY KEY, name TEXT NOT NULL, ort TEXT);
CREATE TABLE artikel (artikel_id INTEGER PRIMARY KEY, bezeichnung TEXT NOT NULL, kategorie TEXT, preis REAL, bestand INTEGER, mindestbestand INTEGER);
CREATE TABLE auftraege (auftrag_id INTEGER PRIMARY KEY, kunde_id INTEGER REFERENCES kunden(kunde_id), datum TEXT, status TEXT);
CREATE TABLE positionen (auftrag_id INTEGER REFERENCES auftraege(auftrag_id), artikel_id INTEGER REFERENCES artikel(artikel_id), menge INTEGER, PRIMARY KEY (auftrag_id, artikel_id));
INSERT INTO kunden VALUES (1,'Müller GmbH','Mannheim'),(2,'Becker AG','Heidelberg'),(3,'Schmidt KG','Darmstadt'),(4,'Wagner & Sohn','Mannheim'),(5,'Klein Technik','Frankfurt'),(6,'Hofmann Bau','Weinheim'),(7,'Neumann Logistik','Heidelberg'),(8,'Fischer Werke','Bensheim'),(9,'Roth Elektro',NULL);
INSERT INTO artikel VALUES (101,'Kreiselpumpe KP-50','Pumpen',489.00,12,5),(102,'Kreiselpumpe KP-80','Pumpen',729.00,3,4),(103,'Tauchpumpe TP-20','Pumpen',259.00,25,10),(104,'Kugelhahn DN25','Ventile',38.50,140,50),(105,'Kugelhahn DN50','Ventile',74.90,35,40),(106,'Rückschlagventil RV-1','Ventile',22.80,210,80),(107,'Druckschalter DS-6','Elektrik',64.00,18,20),(108,'Motorschutzschalter M3','Elektrik',119.00,9,10),(109,'Dichtungssatz DS-KP','Zubehör',12.40,400,100),(110,'Manometer 0-10 bar','Zubehör',29.90,55,30),(111,'Schlauch 1 Zoll (m)','Zubehör',4.20,800,200),(112,'Steuerung PumpControl','Elektrik',349.00,0,2),(113,'Sonderanfertigung (Preis auf Anfrage)',NULL,NULL,4,NULL);
INSERT INTO auftraege VALUES (5001,1,'2026-10-02','geliefert'),(5002,2,'2026-10-05','geliefert'),(5003,1,'2026-10-12','geliefert'),(5004,3,'2026-10-20','in Arbeit'),(5005,5,'2026-10-28','geliefert'),(5006,4,'2026-11-03','offen'),(5007,2,'2026-11-06','in Arbeit'),(5008,6,'2026-11-10','offen'),(5009,1,'2026-11-14','offen'),(5010,7,'2026-11-18','storniert'),(5011,5,'2026-11-21','offen'),(5012,3,'2026-11-25','offen');
INSERT INTO positionen VALUES (5001,101,2),(5001,109,4),(5002,104,20),(5002,106,15),(5003,103,5),(5003,111,50),(5004,102,1),(5004,108,1),(5004,107,2),(5005,101,1),(5005,110,3),(5006,105,10),(5006,104,10),(5007,103,8),(5007,109,8),(5008,111,120),(5008,106,30),(5009,101,3),(5010,102,2),(5011,107,4),(5011,108,2),(5012,104,25),(5012,110,6),(5012,109,10);
`;

  const SCHEMA_P = `
CREATE TABLE abteilungen (abt_id INTEGER PRIMARY KEY, name TEXT NOT NULL, standort TEXT);
CREATE TABLE mitarbeiter (ma_id INTEGER PRIMARY KEY, name TEXT NOT NULL, abt_id INTEGER REFERENCES abteilungen(abt_id), vorgesetzter_id INTEGER REFERENCES mitarbeiter(ma_id), eintritt TEXT, stundenlohn REAL);
CREATE TABLE schichten (ma_id INTEGER REFERENCES mitarbeiter(ma_id), datum TEXT, schicht TEXT, stunden REAL, PRIMARY KEY (ma_id, datum));
INSERT INTO abteilungen VALUES (1,'Produktion','Halle A'),(2,'Lager','Halle B'),(3,'Arbeitsvorbereitung','Verwaltung'),(4,'Qualität','Halle A'),(5,'Vertrieb','Verwaltung');
INSERT INTO mitarbeiter VALUES (1,'Sandra Kern',3,NULL,'2012-03-01',38.50),(2,'Tom Albrecht',1,1,'2015-08-15',27.20),(3,'Lea Brandt',1,2,'2019-01-07',21.80),(4,'Murat Yilmaz',1,2,'2020-05-04',21.40),(5,'Jonas Weber',2,1,'2017-11-01',23.10),(6,'Nina Schulz',2,5,'2022-02-14',19.90),(7,'Felix Braun',4,1,'2016-06-01',26.00),(8,'Eva Hartmann',3,1,'2021-09-01',29.50),(9,'Paul Krüger',1,2,'2023-04-03',20.50),(10,'Anja Wolf',NULL,1,'2026-10-01',24.00);
INSERT INTO schichten VALUES (2,'2026-11-23','Früh',8),(3,'2026-11-23','Früh',8),(4,'2026-11-23','Spät',8),(9,'2026-11-23','Spät',7.5),(5,'2026-11-23','Früh',8),(6,'2026-11-23','Spät',6),(3,'2026-11-24','Spät',8),(4,'2026-11-24','Früh',8),(9,'2026-11-24','Früh',8),(5,'2026-11-24','Früh',8),(7,'2026-11-24','Früh',8),(2,'2026-11-25','Früh',9),(3,'2026-11-25','Nacht',8),(4,'2026-11-25','Nacht',8),(6,'2026-11-25','Früh',6),(9,'2026-11-26','Spät',8),(7,'2026-11-26','Früh',7.5),(8,'2026-11-26','Früh',8);
`;
  const SCHEMA_P_HTML = `<table class="mini schema"><tr><td><b>abteilungen</b></td><td>abt_id, name, standort</td></tr><tr><td><b>mitarbeiter</b></td><td>ma_id, name, abt_id, vorgesetzter_id, eintritt, stundenlohn</td></tr><tr><td><b>schichten</b></td><td>ma_id, datum, schicht, stunden</td></tr></table>`;
  const SCHEMA_HTML = `<table class="mini schema"><tr><td><b>kunden</b></td><td>kunde_id, name, ort</td></tr><tr><td><b>artikel</b></td><td>artikel_id, bezeichnung, kategorie, preis, bestand, mindestbestand</td></tr><tr><td><b>auftraege</b></td><td>auftrag_id, kunde_id, datum, status</td></tr><tr><td><b>positionen</b></td><td>auftrag_id, artikel_id, menge</td></tr></table>`;

  const units = [
    {
      id: "d1", title: "SQL in Aktion", desc: "Echte Abfragen auf einer Übungsdatenbank eines Fertigungsbetriebs", exam: true,
      lessons: [
        L("d1-select", "SELECT und WHERE", [
          { h: "Die Übungsdatenbank", html: `<p>Ab hier schreibst du <b>echtes SQL</b>. Es läuft direkt in der App (SQLite) auf dieser Datenbank:</p>${SCHEMA_HTML}<p class="tip">Bei jeder SQL-Aufgabe kannst du die Tabellen über „Tabellen anzeigen“ aufklappen. Dein Ergebnis wird mit der Musterlösung verglichen. Spaltennamen und Reihenfolge sind egal, außer es ist eine Sortierung verlangt.</p>` },
          { h: "Grundform", html: `${code(`SELECT bezeichnung, preis\nFROM artikel\nWHERE kategorie = 'Pumpen';`)}<p>Texte in <b>einfache</b> Anführungszeichen. Vergleiche: = &lt;&gt; &lt; &gt; &lt;= &gt;=</p><p>Kombinieren mit AND, OR, NOT. Weitere: <code>BETWEEN 10 AND 50</code>, <code>IN ('A','B')</code>, <code>LIKE 'Kugel%'</code>, <code>IS NULL</code>.</p>` },
        ], [
          sql("Zeige <b>Bezeichnung und Preis</b> aller Artikel der Kategorie <b>Ventile</b>.", "SELECT bezeichnung, preis FROM artikel WHERE kategorie = 'Ventile'", "WHERE filtert die Zeilen: <code>WHERE kategorie = 'Ventile'</code>"),
          sql("Zeige alle Spalten der Artikel, die <b>teurer als 300 €</b> sind.", "SELECT * FROM artikel WHERE preis > 300", "<code>SELECT *</code> holt alle Spalten."),
          sql("Zeige die <b>Namen</b> aller Kunden aus <b>Mannheim oder Heidelberg</b>.", "SELECT name FROM kunden WHERE ort IN ('Mannheim','Heidelberg')", "Mit <code>IN ('Mannheim','Heidelberg')</code> oder mit OR."),
          sql("Welche Artikel (Bezeichnung) liegen <b>unter ihrem Mindestbestand</b>?", "SELECT bezeichnung FROM artikel WHERE bestand < mindestbestand", "Spalten lassen sich direkt vergleichen: <code>bestand &lt; mindestbestand</code>. Genau so findet ein ERP Bestellvorschläge."),
          sql("Zeige alle Artikel, deren Bezeichnung mit <b>„Kugelhahn“</b> beginnt.", "SELECT * FROM artikel WHERE bezeichnung LIKE 'Kugelhahn%'", "<code>LIKE 'Kugelhahn%'</code>: % steht für beliebig viele Zeichen."),
          sql("Zeige alle <b>offenen</b> Aufträge aus dem <b>November 2026</b> (Datum ab 2026-11-01).", "SELECT * FROM auftraege WHERE status = 'offen' AND datum >= '2026-11-01'", "Daten im Format JJJJ-MM-TT lassen sich als Text vergleichen. Zwei Bedingungen mit AND."),
        ]),
        L("d1-sort", "Sortieren, begrenzen, Duplikate", [
          { h: "ORDER BY, LIMIT, DISTINCT", html: `${code(`SELECT bezeichnung, preis\nFROM artikel\nORDER BY preis DESC\nLIMIT 3;`)}<p><b>ORDER BY</b> sortiert (ASC aufsteigend, DESC absteigend). <b>LIMIT</b> begrenzt die Zeilenzahl (in SQL Server heißt es TOP).</p><p><b>DISTINCT</b> entfernt doppelte Zeilen: <code>SELECT DISTINCT ort FROM kunden</code></p>` },
          { h: "Berechnete Spalten", html: `${code(`SELECT bezeichnung, preis * bestand AS lagerwert\nFROM artikel;`)}<p>Mit <b>AS</b> gibst du einer Spalte einen Namen.</p>` },
        ], [
          sql("Zeige Bezeichnung und Preis der <b>3 teuersten</b> Artikel, teuerster zuerst.", "SELECT bezeichnung, preis FROM artikel ORDER BY preis DESC LIMIT 3", "ORDER BY preis DESC LIMIT 3", { ordered: true }),
          sql("In welchen <b>Orten</b> gibt es Kunden? Jeden Ort nur einmal, alphabetisch sortiert, Kunden ohne Ort weglassen.", "SELECT DISTINCT ort FROM kunden WHERE ort IS NOT NULL ORDER BY ort", "DISTINCT entfernt Duplikate, ORDER BY sortiert.", { ordered: true }),
          sql("Zeige für jeden Artikel Bezeichnung und <b>Lagerwert</b> (preis × bestand), höchster Lagerwert zuerst.", "SELECT bezeichnung, preis * bestand AS lagerwert FROM artikel ORDER BY lagerwert DESC", "Berechnete Spalte mit AS benennen und danach sortieren.", { ordered: true }),
          sql("Zeige alle Aufträge, <b>neueste zuerst</b>.", "SELECT * FROM auftraege ORDER BY datum DESC", "ORDER BY datum DESC", { ordered: true }),
          sql("Welcher Artikel hat den <b>niedrigsten Bestand</b>? Zeige nur die Bezeichnung.", "SELECT bezeichnung FROM artikel ORDER BY bestand LIMIT 1", "Aufsteigend sortieren und die erste Zeile nehmen. Alternative: Unterabfrage mit MIN.", { ordered: true }),
        ]),
        L("d1-group", "Zählen, summieren, gruppieren", [
          { h: "Aggregatfunktionen", html: `<table class="mini"><tr><td>COUNT(*)</td><td>Anzahl Zeilen</td></tr><tr><td>SUM(x)</td><td>Summe</td></tr><tr><td>AVG(x)</td><td>Durchschnitt</td></tr><tr><td>MIN(x), MAX(x)</td><td>kleinster, größter Wert</td></tr></table>${code(`SELECT COUNT(*) FROM auftraege WHERE status = 'offen';`)}` },
          { h: "GROUP BY und HAVING", html: `${code(`SELECT kategorie, COUNT(*) AS anzahl\nFROM artikel\nGROUP BY kategorie\nHAVING COUNT(*) >= 3;`)}<p><b>GROUP BY</b> bildet Gruppen, für die dann gezählt oder summiert wird.</p><p><b>WHERE</b> filtert Zeilen <i>vor</i> dem Gruppieren, <b>HAVING</b> filtert Gruppen <i>danach</i>.</p>` },
        ], [
          sql("Wie viele Aufträge haben den Status <b>offen</b>?", "SELECT COUNT(*) FROM auftraege WHERE status = 'offen'", "COUNT(*) mit WHERE."),
          sql("Wie hoch ist der <b>Durchschnittspreis</b> aller Artikel der Kategorie Pumpen?", "SELECT AVG(preis) FROM artikel WHERE kategorie = 'Pumpen'", "AVG(preis) mit WHERE."),
          sql("Zeige für jede <b>Kategorie</b> die Anzahl der Artikel.", "SELECT kategorie, COUNT(*) FROM artikel GROUP BY kategorie", "GROUP BY kategorie, dann COUNT(*)."),
          sql("Zeige für jede Kategorie den <b>gesamten Lagerbestand</b> (Summe bestand).", "SELECT kategorie, SUM(bestand) FROM artikel GROUP BY kategorie", "SUM(bestand) je Gruppe."),
          sql("Welche Kunden (kunde_id) haben <b>mehr als einen Auftrag</b>? Zeige kunde_id und Anzahl.", "SELECT kunde_id, COUNT(*) FROM auftraege GROUP BY kunde_id HAVING COUNT(*) > 1", "Gruppen filtern geht nur mit HAVING, nicht mit WHERE."),
          sql("Wie viele Stück wurden insgesamt pro Artikel bestellt? Zeige artikel_id und Summe der Menge.", "SELECT artikel_id, SUM(menge) FROM positionen GROUP BY artikel_id", "SUM(menge) GROUP BY artikel_id in der Tabelle positionen."),
        ]),
        L("d1-join", "Tabellen verbinden: JOIN", [
          { h: "INNER JOIN", html: `${code(`SELECT a.auftrag_id, k.name\nFROM auftraege a\nJOIN kunden k ON a.kunde_id = k.kunde_id;`)}<p>Verbindet Zeilen, die über den Schlüssel zusammenpassen. a und k sind Kurznamen (Aliase).</p>` },
          { h: "LEFT JOIN", html: `${code(`SELECT k.name, a.auftrag_id\nFROM kunden k\nLEFT JOIN auftraege a ON a.kunde_id = k.kunde_id;`)}<p>Behält <b>alle</b> Zeilen der linken Tabelle, auch ohne Partner (dann NULL). So findet man z. B. Kunden ohne Auftrag.</p>` },
          { h: "Mehrere JOINs", html: `${code(`SELECT k.name, ar.bezeichnung, p.menge\nFROM positionen p\nJOIN auftraege a ON p.auftrag_id = a.auftrag_id\nJOIN kunden k ON a.kunde_id = k.kunde_id\nJOIN artikel ar ON p.artikel_id = ar.artikel_id;`)}` },
        ], [
          sql("Zeige jede <b>Auftragsnummer</b> mit dem <b>Namen</b> des Kunden.", "SELECT a.auftrag_id, k.name FROM auftraege a JOIN kunden k ON a.kunde_id = k.kunde_id", "JOIN kunden ON a.kunde_id = k.kunde_id"),
          sql("Zeige für Auftrag <b>5004</b> die Bezeichnung jedes Artikels und die Menge.", "SELECT ar.bezeichnung, p.menge FROM positionen p JOIN artikel ar ON p.artikel_id = ar.artikel_id WHERE p.auftrag_id = 5004", "positionen mit artikel verbinden und nach auftrag_id filtern."),
          sql("Welche Kunden (Name) haben <b>keinen einzigen Auftrag</b>?", "SELECT k.name FROM kunden k LEFT JOIN auftraege a ON a.kunde_id = k.kunde_id WHERE a.auftrag_id IS NULL", "LEFT JOIN und dann auf IS NULL prüfen. Alternative: NOT IN mit Unterabfrage."),
          sql("Zeige für jeden Kunden (Name) die <b>Anzahl seiner Aufträge</b>, nur Kunden mit mindestens einem Auftrag.", "SELECT k.name, COUNT(*) FROM kunden k JOIN auftraege a ON a.kunde_id = k.kunde_id GROUP BY k.kunde_id, k.name", "JOIN plus GROUP BY."),
          sql("Berechne den <b>Auftragswert</b> (Summe menge × preis) für jeden Auftrag. Zeige auftrag_id und Wert.", "SELECT p.auftrag_id, SUM(p.menge * ar.preis) FROM positionen p JOIN artikel ar ON p.artikel_id = ar.artikel_id GROUP BY p.auftrag_id", "Positionen mit Artikeln verbinden, menge * preis summieren, nach Auftrag gruppieren."),
          sql("Zeige den <b>Umsatz je Kunde</b> (Name und Summe menge × preis) aller <b>gelieferten</b> Aufträge.", "SELECT k.name, SUM(p.menge * ar.preis) FROM positionen p JOIN auftraege a ON p.auftrag_id = a.auftrag_id JOIN kunden k ON a.kunde_id = k.kunde_id JOIN artikel ar ON p.artikel_id = ar.artikel_id WHERE a.status = 'geliefert' GROUP BY k.kunde_id, k.name", "Drei JOINs, WHERE auf den Status, GROUP BY je Kunde. So eine Abfrage steckt hinter jedem Umsatzbericht."),
        ]),
        L("d1-sub", "Unterabfragen", [
          { h: "Abfrage in der Abfrage", html: `${code(`SELECT bezeichnung, preis\nFROM artikel\nWHERE preis > (SELECT AVG(preis) FROM artikel);`)}<p>Die innere Abfrage liefert einen Wert (oder eine Liste für IN), mit dem die äußere arbeitet.</p>` },
          { h: "IN und NOT IN", html: `${code(`SELECT name FROM kunden\nWHERE kunde_id IN (SELECT kunde_id FROM auftraege WHERE status = 'offen');`)}` },
        ], [
          sql("Welche Artikel (Bezeichnung, Preis) sind <b>teurer als der Durchschnitt</b>?", "SELECT bezeichnung, preis FROM artikel WHERE preis > (SELECT AVG(preis) FROM artikel)", "Unterabfrage mit AVG in der WHERE-Bedingung."),
          sql("Welche Kunden (Name) haben mindestens einen <b>offenen</b> Auftrag?", "SELECT name FROM kunden WHERE kunde_id IN (SELECT kunde_id FROM auftraege WHERE status = 'offen')", "IN mit Unterabfrage, oder JOIN mit DISTINCT."),
          sql("Welche Artikel (Bezeichnung) wurden <b>noch nie bestellt</b>?", "SELECT bezeichnung FROM artikel WHERE artikel_id NOT IN (SELECT artikel_id FROM positionen)", "NOT IN mit Unterabfrage auf positionen."),
          sql("Welcher Artikel (Bezeichnung) hat den <b>höchsten Preis</b>? Löse es mit einer Unterabfrage.", "SELECT bezeichnung FROM artikel WHERE preis = (SELECT MAX(preis) FROM artikel)", "WHERE preis = (SELECT MAX(preis) FROM artikel)"),
        ]),
        L("d1-null", "NULL, CASE und Funktionen", [
          { h: "NULL heißt „unbekannt“", html: `<p>NULL ist <b>kein Wert</b>, sondern „unbekannt“ oder „fehlt“. Vergleiche mit = funktionieren nicht:</p>${code(`SELECT * FROM kunden WHERE ort IS NULL;\nSELECT name, COALESCE(ort, 'unbekannt') FROM kunden;`)}<p><b>COALESCE</b> ersetzt NULL durch einen Ersatzwert. Aggregatfunktionen wie AVG ignorieren NULL.</p>` },
          { h: "CASE: Wenn-dann in SQL", html: `${code(`SELECT bezeichnung,\n  CASE WHEN bestand < mindestbestand THEN 'nachbestellen'\n       ELSE 'ok' END AS status\nFROM artikel;`)}<p>Wie WENN() in Excel.</p>` },
          { h: "Nützliche Funktionen", html: `<table class="mini"><tr><td>ROUND(x, 2)</td><td>runden</td></tr><tr><td>UPPER(t), LOWER(t)</td><td>Groß-/Kleinschreibung</td></tr><tr><td>LENGTH(t)</td><td>Textlänge</td></tr><tr><td>strftime('%m', datum)</td><td>Monat aus Datum (SQLite)</td></tr></table><p class="warn">Datums- und Textfunktionen unterscheiden sich je nach Datenbank. In SQL Server heißt es z. B. MONTH(datum). Die Logik bleibt gleich.</p>` },
        ], [
          sql("Welche Kunden (Name) haben <b>keinen Ort</b> eingetragen?", "SELECT name FROM kunden WHERE ort IS NULL", "<code>IS NULL</code> statt <code>= NULL</code>: Ein Vergleich mit NULL ist nie wahr."),
          sql("Zeige alle Kunden mit Name und Ort, aber statt NULL soll <b>'unbekannt'</b> stehen.", "SELECT name, COALESCE(ort, 'unbekannt') FROM kunden", "COALESCE(ort, 'unbekannt')"),
          sql("Zeige jede Artikel-Bezeichnung und eine Spalte, die <b>'nachbestellen'</b> zeigt, wenn bestand &lt; mindestbestand ist, sonst <b>'ok'</b>.", "SELECT bezeichnung, CASE WHEN bestand < mindestbestand THEN 'nachbestellen' ELSE 'ok' END FROM artikel", "CASE WHEN … THEN … ELSE … END. Bei NULL-Mindestbestand ist der Vergleich nicht wahr, also 'ok'."),
          sql("Wie viele Artikel haben <b>keinen Preis</b>?", "SELECT COUNT(*) FROM artikel WHERE preis IS NULL", "COUNT(*) mit WHERE preis IS NULL. Achtung: COUNT(preis) zählt nur Zeilen mit Preis."),
          sql("Zeige Bezeichnung und Preis <b>inklusive 19 % MwSt.</b>, auf 2 Stellen gerundet, für alle Artikel mit Preis.", "SELECT bezeichnung, ROUND(preis * 1.19, 2) FROM artikel WHERE preis IS NOT NULL", "ROUND(preis * 1.19, 2) und NULL-Preise ausschließen."),
          sql("Wie viele Aufträge gab es <b>je Monat</b>? Zeige den Monat (z. B. '10') und die Anzahl.", "SELECT strftime('%m', datum), COUNT(*) FROM auftraege GROUP BY strftime('%m', datum)", "strftime('%m', datum) liefert den Monat in SQLite. Danach gruppieren."),
          mc("Was liefert <code>SELECT AVG(preis) FROM artikel</code>, wenn ein Artikel keinen Preis (NULL) hat?", ["Den Durchschnitt der Artikel mit Preis", "NULL", "Einen Fehler", "Den Durchschnitt, wobei NULL als 0 zählt"], "Aggregatfunktionen überspringen NULL-Werte."),
        ]),
        L("d1-personal", "Zweite Datenbank: Personal", [
          { h: "Neue Übungsdatenbank", html: `<p>Hier arbeitest du mit Personaldaten eines Betriebs (ausgedacht):</p>${SCHEMA_P_HTML}<p><b>vorgesetzter_id</b> verweist auf einen anderen Mitarbeiter derselben Tabelle.</p>` },
          { h: "Self-Join", html: `<p>Eine Tabelle mit sich selbst verbinden, z. B. um Mitarbeiter und ihre Vorgesetzten zu zeigen:</p>${code(`SELECT m.name, v.name AS vorgesetzter\nFROM mitarbeiter m\nLEFT JOIN mitarbeiter v ON m.vorgesetzter_id = v.ma_id;`)}<p>Die Aliase m und v machen den Unterschied.</p>` },
        ], [
          sql("Zeige alle Mitarbeiter (Name) der Abteilung <b>Produktion</b>.", "SELECT m.name FROM mitarbeiter m JOIN abteilungen a ON m.abt_id = a.abt_id WHERE a.name = 'Produktion'", "JOIN über abt_id und Filter auf den Abteilungsnamen.", { db: "personal" }),
          sql("Zeige jeden Mitarbeiter (Name) mit dem Namen seines <b>Vorgesetzten</b> (auch wenn er keinen hat).", "SELECT m.name, v.name FROM mitarbeiter m LEFT JOIN mitarbeiter v ON m.vorgesetzter_id = v.ma_id", "Self-Join mit LEFT JOIN, damit auch die Chefin ohne Vorgesetzte erscheint.", { db: "personal" }),
          sql("Wie viele <b>Stunden</b> hat jeder Mitarbeiter (ma_id) insgesamt in Schichten gearbeitet?", "SELECT ma_id, SUM(stunden) FROM schichten GROUP BY ma_id", "SUM(stunden) GROUP BY ma_id", { db: "personal" }),
          sql("Wie hoch sind die <b>Lohnkosten je Schicht-Typ</b> (Früh, Spät, Nacht)? Summe aus stunden × stundenlohn.", "SELECT s.schicht, SUM(s.stunden * m.stundenlohn) FROM schichten s JOIN mitarbeiter m ON s.ma_id = m.ma_id GROUP BY s.schicht", "JOIN schichten mit mitarbeiter, dann stunden * stundenlohn summieren.", { db: "personal" }),
          sql("Welche Mitarbeiter (Name) sind <b>keiner Abteilung</b> zugeordnet?", "SELECT name FROM mitarbeiter WHERE abt_id IS NULL", "IS NULL", { db: "personal" }),
          sql("Zeige je Abteilung (Name) den <b>durchschnittlichen Stundenlohn</b>, nur Abteilungen mit mindestens 2 Mitarbeitern.", "SELECT a.name, AVG(m.stundenlohn) FROM mitarbeiter m JOIN abteilungen a ON m.abt_id = a.abt_id GROUP BY a.abt_id, a.name HAVING COUNT(*) >= 2", "GROUP BY Abteilung, HAVING COUNT(*) >= 2.", { db: "personal" }),
          sql("Wer ist <b>am längsten</b> im Betrieb? Zeige nur den Namen.", "SELECT name FROM mitarbeiter ORDER BY eintritt LIMIT 1", "Daten im Format JJJJ-MM-TT lassen sich sortieren. Frühestes Eintrittsdatum zuerst.", { db: "personal", ordered: true }),
        ]),
        L("d1-views", "Views, Indizes und Transaktionen", [
          { h: "Views", html: `<p>Eine <b>View</b> ist eine gespeicherte Abfrage, die sich wie eine Tabelle nutzen lässt:</p>${code(`CREATE VIEW offene_auftraege AS\nSELECT * FROM auftraege WHERE status = 'offen';\n\nSELECT * FROM offene_auftraege;`)}<p>Praktisch für wiederkehrende Auswertungen und um Nutzern nur bestimmte Daten zu zeigen.</p>` },
          { h: "Indizes", html: `<p>Ein <b>Index</b> ist wie das Stichwortverzeichnis eines Buchs: Die Datenbank findet Zeilen schneller, ohne alles zu durchsuchen.</p>${code(`CREATE INDEX idx_auftraege_kunde ON auftraege(kunde_id);`)}<p>Vorteil: schnellere Abfragen. Nachteil: Speicherplatz und etwas langsamere Änderungen.</p>` },
          { h: "Transaktionen", html: `<p>Mehrere Änderungen, die <b>ganz oder gar nicht</b> passieren sollen:</p>${code(`BEGIN;\nUPDATE artikel SET bestand = bestand - 5 WHERE artikel_id = 101;\nUPDATE artikel SET bestand = bestand + 5 WHERE artikel_id = 103;\nCOMMIT;`)}<p>Bei einem Fehler macht <b>ROLLBACK</b> alles rückgängig. Eigenschaften: <b>ACID</b> = Atomarität, Konsistenz, Isolation, Dauerhaftigkeit.</p>` },
        ], [
          sql("Lege eine View <b>offene_auftraege</b> an, die alle Aufträge mit Status 'offen' zeigt.", "CREATE VIEW offene_auftraege AS SELECT * FROM auftraege WHERE status = 'offen'", "CREATE VIEW offene_auftraege AS SELECT … WHERE status = 'offen'", { verify: "SELECT * FROM offene_auftraege ORDER BY auftrag_id" }),
          sql("Buche in einer <b>Transaktion</b> 2 Stück vom Artikel 101 ab und 2 Stück auf Artikel 102 zu (BEGIN … COMMIT).", "BEGIN; UPDATE artikel SET bestand = bestand - 2 WHERE artikel_id = 101; UPDATE artikel SET bestand = bestand + 2 WHERE artikel_id = 102; COMMIT;", "Zwei UPDATEs zwischen BEGIN und COMMIT.", { verify: "SELECT artikel_id, bestand FROM artikel ORDER BY artikel_id" }),
          mc("Wofür ist ein Index gut?", ["Abfragen auf bestimmte Spalten werden schneller", "Doppelte Werte in der Spalte werden verhindert", "Schreibvorgänge wie INSERT werden schneller", "Die Daten werden physisch sortiert gesichert"], "Ein Index beschleunigt das Suchen, kostet aber Speicher und Zeit bei Änderungen."),
          { t: "multi", q: "Welche Aussagen zu Transaktionen (ACID) stimmen?", opts: ["Atomarität: Eine Transaktion wird ganz oder gar nicht ausgeführt", "Dauerhaftigkeit: Daten werden nach Transaktionsende archiviert", "Isolation: Jede Transaktion läuft auf einem eigenen Server", "Konsistenz: Jede Spalte darf nur einen Datentyp enthalten", "Atomarität: Jede Spalte enthält nur einen einzelnen Wert"], a: [0], sol: "ACID: <b>Atomarität</b> (alles oder nichts), <b>Konsistenz</b> (Integritätsregeln bleiben erfüllt), <b>Isolation</b>, <b>Dauerhaftigkeit</b>.<br>„Ein Wert pro Spalte“ ist die 1. Normalform, nicht Atomarität einer Transaktion; Konsistenz meint Integritätsbedingungen, nicht nur Datentypen.<br>Falsch: Dauerhaftigkeit heißt, dass bestätigte Änderungen auch nach Abstürzen erhalten bleiben.<br>Falsch: Isolation heißt, gleichzeitige Transaktionen beeinflussen sich nicht." },
          mc("Eine Umbuchung zwischen zwei Lagern bricht nach dem ersten UPDATE ab. Was verhindert inkonsistente Bestände?", ["Eine Transaktion mit ROLLBACK bei Fehler", "Ein Fremdschlüssel zwischen den Lagern", "Eine View über beide Lagertabellen", "Ein UNIQUE-Constraint auf dem Bestand"], "Ohne Transaktion wäre Ware „verschwunden“."),
          mc("Was ist eine View?", ["Eine gespeicherte Abfrage, die wie eine Tabelle genutzt wird", "Eine Kopie einer Tabelle, die nachts aktualisiert wird", "Ein Index, der eine Abfrage beschleunigt", "Eine Tabelle, die nur Lesezugriffe erlaubt"], "Views speichern Abfragen, keine eigenen Daten (normale Views)."),
        ]),
        L("d1-dml", "Daten ändern: INSERT, UPDATE, DELETE", [
          { h: "Einfügen, ändern, löschen", html: `${code(`INSERT INTO kunden (kunde_id, name, ort)\nVALUES (9, 'Lang GmbH', 'Worms');\n\nUPDATE artikel SET preis = preis * 1.05\nWHERE kategorie = 'Pumpen';\n\nDELETE FROM auftraege WHERE status = 'storniert';`)}<p class="warn">UPDATE und DELETE <b>ohne WHERE</b> betreffen alle Zeilen. In echten Systemen erst mit SELECT prüfen, was getroffen wird.</p><p>Hier in der App wird die Übungsdatenbank für jede Aufgabe neu angelegt. Du kannst nichts kaputt machen.</p>` },
        ], [
          sql("Füge den Kunden <b>10, 'Lang GmbH', 'Worms'</b> ein.", "INSERT INTO kunden VALUES (10, 'Lang GmbH', 'Worms')", "INSERT INTO kunden VALUES (10, 'Lang GmbH', 'Worms')", { verify: "SELECT * FROM kunden ORDER BY kunde_id" }),
          sql("Erhöhe den Bestand des Artikels <b>112</b> um <b>5</b>.", "UPDATE artikel SET bestand = bestand + 5 WHERE artikel_id = 112", "UPDATE … SET bestand = bestand + 5 WHERE artikel_id = 112", { verify: "SELECT * FROM artikel ORDER BY artikel_id" }),
          sql("Setze alle Aufträge mit Status <b>'in Arbeit'</b> auf <b>'geliefert'</b>.", "UPDATE auftraege SET status = 'geliefert' WHERE status = 'in Arbeit'", "UPDATE mit WHERE auf den alten Status.", { verify: "SELECT * FROM auftraege ORDER BY auftrag_id" }),
          sql("Lösche alle Positionen des <b>stornierten</b> Auftrags 5010.", "DELETE FROM positionen WHERE auftrag_id = 5010", "DELETE FROM positionen WHERE auftrag_id = 5010", { verify: "SELECT * FROM positionen ORDER BY auftrag_id, artikel_id" }),
          mc("Was passiert bei <code>DELETE FROM artikel;</code> ohne WHERE?", ["Alle Artikel werden gelöscht", "Nur Artikel ohne Fremdschlüssel-Bezug werden gelöscht", "Die Tabelle selbst wird mitsamt Struktur entfernt", "Der Befehl wird ohne WHERE vom DBMS abgelehnt"], "Ohne WHERE gilt der Befehl für alle Zeilen. SQL fragt nicht nach."),
        ]),
      ],
    },
    {
      id: "d2", title: "Datenmodellierung", desc: "Schlüssel, ER-Modell, Normalisierung, UML", exam: true,
      lessons: [
        L("d2-relational", "Tabellen, Schlüssel, Beziehungen", [
          { h: "Das relationale Modell", html: `<p>Daten liegen in <b>Tabellen</b> (Relationen) mit Zeilen (Datensätzen) und Spalten (Attributen).</p><p><b>Primärschlüssel</b>: identifiziert jede Zeile eindeutig (z. B. artikel_id).<br><b>Fremdschlüssel</b>: verweist auf den Primärschlüssel einer anderen Tabelle (z. B. auftraege.kunde_id → kunden.kunde_id).</p>` },
          { h: "Beziehungstypen", html: `<table class="mini"><tr><td>1:1</td><td>Mitarbeiter – Dienstwagen</td></tr><tr><td>1:n</td><td>Kunde – Aufträge</td></tr><tr><td>n:m</td><td>Aufträge – Artikel (über die Tabelle positionen)</td></tr></table><p>n:m-Beziehungen werden immer über eine <b>Zwischentabelle</b> abgebildet.</p>` },
        ], [
          { t: "multi", q: "Welche Aussagen zu Primärschlüsseln stimmen?", opts: ["Ein Primärschlüssel identifiziert jede Zeile eindeutig", "Er darf NULL sein, wenn der Wert noch unbekannt ist", "Er kann aus mehreren Attributen bestehen", "Eine Tabelle kann mehrere Primärschlüssel haben", "Er muss eine automatisch hochzählende Zahl sein"], a: [0, 2], sol: "Primärschlüssel: <b>eindeutig, nicht NULL</b>, auch zusammengesetzt möglich.<br>Es gibt genau <b>einen</b> Primärschlüssel je Tabelle (weitere eindeutige Schlüssel heißen Schlüsselkandidaten), und er muss keine Zählnummer sein." },
          mc("In der Übungsdatenbank: Was ist <code>auftraege.kunde_id</code>?", ["Ein Fremdschlüssel auf kunden", "Der Primärschlüssel von auftraege", "Ein berechnetes Feld", "Eine Unterabfrage"], "Er verweist auf den Kunden des Auftrags."),
          mc("Ein Auftrag kann viele Artikel enthalten, ein Artikel in vielen Aufträgen vorkommen. Welche Beziehung ist das?", ["n:m", "1:1", "1:n", "keine"], "Abgebildet über die Zwischentabelle positionen."),
          mc("Warum hat <code>positionen</code> einen zusammengesetzten Primärschlüssel (auftrag_id, artikel_id)?", ["Erst die Kombination ist eindeutig", "auftrag_id allein ist schon eindeutig", "Fremdschlüssel müssen Teil des Primärschlüssels sein", "So wird die Position fortlaufend nummeriert"], "Ein Artikel darf pro Auftrag nur einmal als Position vorkommen."),
        ]),
        L("d2-er", "ER-Modell", [
          { h: "Entitäten und Beziehungen", html: `<p>Das <b>Entity-Relationship-Modell</b> beschreibt Daten, bevor man Tabellen baut:</p><table class="mini"><tr><td>▭ Rechteck</td><td>Entitätstyp (Kunde, Artikel)</td></tr><tr><td>◇ Raute</td><td>Beziehung (bestellt)</td></tr><tr><td>⬭ Ellipse</td><td>Attribut (Name, Preis), Schlüssel unterstrichen</td></tr></table>` },
          { h: "Kardinalitäten", html: `<p>An die Linien schreibt man, wie viele beteiligt sein können: 1, n, m. Bei der (min,max)-Notation z. B. (0,n): kann keinen oder viele haben.</p><p class="ex">Kunde (1) — erteilt — (n) Auftrag</p>` },
        ], [
          mc("Welches Symbol steht im ER-Diagramm für einen Entitätstyp?", ["Rechteck", "Raute", "Ellipse", "Pfeil"], "Raute = Beziehung, Ellipse = Attribut."),
          mc("„Ein Mitarbeiter arbeitet in genau einer Abteilung, eine Abteilung hat viele Mitarbeiter.“ Kardinalität?", ["1:n zwischen Abteilung und Mitarbeiter", "n:1 zwischen Abteilung und Mitarbeiter", "n:m zwischen Abteilung und Mitarbeiter", "1:1 zwischen Abteilung und Mitarbeiter"], "Eine Abteilung, viele Mitarbeiter."),
          mc("Wie wird eine n:m-Beziehung in Tabellen umgesetzt?", ["Mit einer Zwischentabelle, die beide Fremdschlüssel enthält", "Mit einem Fremdschlüssel in einer der beiden Tabellen", "Mit je einem Fremdschlüssel in beiden Tabellen", "Mit einer Spalte, die mehrere IDs als Liste speichert"], "Die Zwischentabelle enthält beide Schlüssel, oft dazu Attribute wie Menge."),
        ]),
        L("d2-normal", "Normalisierung", [
          { h: "Warum normalisieren?", html: `<p>Ziel: <b>Redundanz vermeiden</b> (doppelt gespeicherte Daten) und damit <b>Anomalien</b>: Fehler beim Einfügen, Ändern und Löschen.</p><p class="ex">Steht die Kundenadresse in jeder Auftragszeile, muss man sie bei einem Umzug überall ändern. Vergisst man eine, ist die Datenbank widersprüchlich.</p>` },
          { h: "Die drei Normalformen", html: `<table class="mini"><tr><td><b>1. NF</b></td><td>Nur atomare Werte, keine Listen in einem Feld</td></tr><tr><td><b>2. NF</b></td><td>1. NF + jedes Nicht-Schlüssel-Attribut hängt vom <b>ganzen</b> Schlüssel ab</td></tr><tr><td><b>3. NF</b></td><td>2. NF + keine Abhängigkeit zwischen Nicht-Schlüssel-Attributen (keine transitiven Abhängigkeiten)</td></tr></table>` },
        ], [
          mc("Ein Feld „Telefon“ enthält „0621 123, 0170 456“. Welche Normalform ist verletzt?", ["1. NF (nicht atomar)", "2. NF (partielle Abhängigkeit)", "3. NF (transitive Abhängigkeit)", "Keine, Text ist erlaubt"], "Mehrere Werte in einem Feld verletzen die 1. NF."),
          mc("Tabelle positionen(auftrag_id, artikel_id, menge, artikelbezeichnung). Was ist das Problem?", ["artikelbezeichnung hängt nur von artikel_id ab, nicht vom ganzen Schlüssel (2. NF)", "artikelbezeichnung hängt transitiv über menge vom Schlüssel ab (3. NF)", "menge ist nicht atomar, weil sie verschiedene Einheiten haben kann (1. NF)", "Der zusammengesetzte Schlüssel ist nicht minimal und verletzt die 1. NF"], "Teilabhängigkeit vom Schlüssel: verletzt die 2. NF. Die Bezeichnung gehört in artikel."),
          mc("Tabelle kunden(kunde_id, name, plz, ort). Ort hängt von der PLZ ab. Welche Normalform ist verletzt?", ["3. NF (transitive Abhängigkeit)", "2. NF (partielle Abhängigkeit)", "1. NF (nicht atomar)", "Keine, PLZ und Ort sind atomar"], "kunde_id → plz → ort ist eine transitive Abhängigkeit."),
          multi("Welche Probleme vermeidet eine gute Normalisierung?", ["Änderungsanomalien", "Einfügeanomalien", "Löschanomalien", "Langsame Abfragen durch viele Joins", "Tippfehler bei der Dateneingabe"], [0, 1, 2], "Normalisierung beseitigt Redundanz und damit die <b>drei Anomalien</b>.<br>Mehr Joins sind eher eine <b>Folge</b> der Normalisierung (deshalb denormalisiert man manchmal bewusst). Tippfehler verhindert sie nicht."),
        ]),
        L("d2-uml", "UML-Klassendiagramm", [
          { h: "Klassen darstellen", html: `<p>Das <b>UML-Klassendiagramm</b> beschreibt Klassen der Software (vgl. C#-Lektionen):</p><table class="mini"><tr><td>Oben</td><td>Klassenname</td></tr><tr><td>Mitte</td><td>Attribute: − bestand: int</td></tr><tr><td>Unten</td><td>Methoden: + Einlagern(menge: int)</td></tr></table><p>+ öffentlich, − privat, # geschützt</p>` },
          { h: "Beziehungen", html: `<table class="mini"><tr><td>Linie</td><td>Assoziation (kennt)</td></tr><tr><td>Pfeil mit leerem Dreieck</td><td>Vererbung (ist ein)</td></tr><tr><td>Raute leer</td><td>Aggregation (hat, Teile können allein existieren)</td></tr><tr><td>Raute gefüllt</td><td>Komposition (Teile existieren nicht ohne das Ganze)</td></tr></table>` },
        ], [
          mc("Was bedeutet ein „−“ vor einem Attribut im UML-Klassendiagramm?", ["privat", "öffentlich", "statisch", "gelöscht"], "− = private, + = public, # = protected."),
          mc("Welches Symbol zeigt Vererbung?", ["Pfeil mit leerem Dreieck zur Oberklasse", "Linie mit gefüllter Raute am Ganzen", "Linie mit leerer Raute am Ganzen", "Gestrichelter Pfeil mit offener Spitze"], "Das Dreieck zeigt auf die Oberklasse."),
          mc("Ein Auftrag besteht aus Positionen, die ohne den Auftrag nicht existieren. Welche Beziehung?", ["Komposition (gefüllte Raute)", "Vererbung", "Aggregation (leere Raute)", "Keine"], "Teile ohne eigenständige Existenz: Komposition."),
        ]),
      ],
    },
  ];

  window.CW_DB = { SCHEMA, SCHEMA_HTML, dbs: { betrieb: { name: "Betrieb (Kunden, Artikel, Aufträge)", sql: SCHEMA, html: SCHEMA_HTML }, personal: { name: "Personal (Abteilungen, Mitarbeiter, Schichten)", sql: SCHEMA_P, html: SCHEMA_P_HTML } } };
  window.CW_AREAS.push({ id: "db", title: "Datenbanken und Modellierung", short: "Datenbanken", icon: "db", desc: "Echtes SQL im Browser, ER-Modell, Normalisierung, UML", units, gen: {} });
})();
