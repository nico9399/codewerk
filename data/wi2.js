// Codewerk – BWL/WI Teil 3: Lücken zu 31071 (Informationsmanagement, IT-Controlling, Anwendungssysteme, BI, Wissensmanagement, Aufwandsschätzung)
(function () {
  const { R, pick, num } = window.U;
  const W = window.CW_AREAS.find((a) => a.id === "wi");
  const mc = (q, opts, sol) => ({ t: "mc", q, opts, a: 0, sol });
  const multi = (q, opts, a, sol) => ({ t: "multi", q, opts, a, sol });
  const L = (id, title, learn, ex) => ({ id, title, topic: id, learn, ex });
  const fmt = (x) => num(Math.round(x * 100) / 100);

  Object.assign(W.gen, {
    itRoi() {
      const k = R(4, 40) * 5000, n = Math.round(k * (1 + R(5, 60) / 100) / 1000) * 1000, roi = ((n - k) / k) * 100;
      return { t: "num", q: `Ein neues Lagerverwaltungssystem kostet über 3 Jahre ${num(k)} € und bringt in dieser Zeit Einsparungen von ${num(n)} €. Wie hoch ist der ROI in %? <span class="muted small">(1 Nachkommastelle)</span>`, a: Math.round(roi * 10) / 10, tol: 0.06, unit: "%",
        sol: `ROI = (Nutzen − Kosten) / Kosten = (${num(n)} − ${num(k)}) / ${num(k)} ≈ ${num(Math.round(roi * 10) / 1000)} → <b>${fmt(Math.round(roi * 10) / 10)} %</b>` };
    },
    itAmort() {
      const s = R(2, 12) * 2500, i = s * R(3, 16) / 2, t = i / s;
      return { t: "num", q: `Eine Software kostet einmalig ${num(i)} € und spart jedes Jahr ${num(s)} € ein. Nach wie vielen Jahren hat sie sich amortisiert? <span class="muted small">(2 Nachkommastellen)</span>`, a: Math.round(t * 100) / 100, tol: 0.011, unit: "Jahre",
        sol: `Amortisationsdauer = Investition / jährliche Einsparung = ${num(i)} / ${num(s)} = <b>${fmt(t)} Jahre</b> (statische Rechnung, ohne Zinsen)` };
    },
    itTco() {
      const lic = R(2, 20) * 1000, run = R(1, 10) * 500, y = R(3, 6), train = R(1, 8) * 1000;
      return { t: "num", q: `Total Cost of Ownership über ${y} Jahre: Lizenz einmalig ${num(lic)} €, Schulung einmalig ${num(train)} €, Betrieb und Wartung ${num(run)} € pro Jahr. Wie hoch ist die TCO?`, a: lic + train + run * y, unit: "€",
        sol: `TCO = alle Kosten über die Nutzungsdauer: ${num(lic)} + ${num(train)} + ${y} · ${num(run)} = <b>${num(lic + train + run * y)} €</b><br>Der Kaufpreis ist oft nur ein kleiner Teil.` };
    },
    pert() {
      const o = R(2, 10), mm = o + R(1, 8), p = mm + R(2, 15), e = (o + 4 * mm + p) / 6;
      return { t: "num", q: `Dreipunktschätzung (PERT) für ein Arbeitspaket: optimistisch ${o} Tage, wahrscheinlich ${mm} Tage, pessimistisch ${p} Tage. Wie hoch ist der Erwartungswert? <span class="muted small">(2 Nachkommastellen)</span>`, a: Math.round(e * 100) / 100, tol: 0.011, unit: "Tage",
        sol: `E = (o + 4m + p) / 6 = (${o} + 4·${mm} + ${p}) / 6 = ${o + 4 * mm + p} / 6 = <b>${fmt(e)} Tage</b>` };
    },
    biLevel() {
      const items = [
        ["Wie viel Umsatz hatten wir letzten Monat je Filiale?", 0],
        ["Warum ist der Ausschuss in Halle B im Oktober gestiegen?", 1],
        ["Wie viele Pumpen werden wir nächstes Quartal voraussichtlich verkaufen?", 2],
        ["Welche Bestellmenge minimiert unsere Lager- und Bestellkosten?", 3],
        ["Welche Artikel hatten im letzten Jahr die meisten Reklamationen?", 0],
        ["Welche Kunden werden wahrscheinlich abspringen?", 2],
        ["Wie sollen wir die Aufträge auf die Maschinen verteilen, damit alles pünktlich fertig wird?", 3],
      ];
      const [q, a] = pick(items), opts = ["Deskriptiv (Was ist passiert?)", "Diagnostisch (Warum ist es passiert?)", "Prädiktiv (Was wird passieren?)", "Präskriptiv (Was sollen wir tun?)"];
      return { t: "mc", q: `Welche Art von Analytics beantwortet diese Frage?<br>„${q}“`, opts, a, fixedOrder: true, sol: `${opts[a]}. Die vier Stufen bauen aufeinander auf und werden nach unten hin anspruchsvoller.` };
    },
  });

  W.units.push({
    id: "w3", title: "WI vertieft: Management, BI, Entwicklung", desc: "Informationsmanagement, IT-Controlling, Anwendungssysteme, BI, Wissensmanagement, Aufwandsschätzung (31071)", exam: true,
    lessons: [
      L("w3-im", "Informationsmanagement und IT-Strategie", [
        { h: "Aufgabe", html: `<p>Das <b>Informationsmanagement</b> plant, steuert und kontrolliert den Einsatz von Information und IT im Unternehmen, damit sie die Unternehmensziele bestmöglich unterstützen.</p><p><b>IT-Strategie und Alignment:</b> Die IT-Strategie wird aus der Unternehmensstrategie abgeleitet und mit ihr abgestimmt (Business-IT-Alignment). Beispiel: Will ein Betrieb schneller liefern, braucht er eine IT, die Bestände in Echtzeit zeigt.</p>` },
        { h: "Governance, Compliance, Architektur", html: `<p><b>IT-Governance:</b> Regeln, Verantwortlichkeiten und Entscheidungswege für die IT (Wer entscheidet worüber?). Ein bekanntes Rahmenwerk ist COBIT.</p><p><b>Compliance:</b> Einhaltung von Gesetzen, Verträgen und internen Regeln, z. B. DSGVO oder Aufbewahrungspflichten.</p><p><b>Unternehmensarchitektur</b> (Enterprise Architecture): der Gesamtplan, wie Geschäftsprozesse, Daten, Anwendungen und Technik zusammenhängen.</p>` },
      ], [
        { t: "multi", q: "Welche Aussagen zu Business-IT-Alignment stimmen?", opts: ["IT-Ziele werden aus der Unternehmensstrategie abgeleitet", "Es bedeutet, dass alle Systeme dieselbe Technik nutzen", "IT kann auch neue Geschäftsmodelle ermöglichen und die Strategie beeinflussen", "Es ist eine einmalige Abstimmung bei der Gründung", "Es betrifft nur die IT-Abteilung, nicht die Fachbereiche"], a: [0, 2], sol: "Alignment = <b>Abstimmung</b> zwischen Geschäft und IT, in beide Richtungen (IT als Ermöglicher).<br>Es geht nicht um gleiche Technik, ist eine laufende Aufgabe und betrifft Fachbereiche genauso." },
        mc("Die Firma muss Rechnungen 10 Jahre aufbewahren. Welcher Bereich ist das?", ["Compliance", "IT-Controlling", "Business Intelligence", "Wissensmanagement"], "Gesetzliche Pflichten einhalten heißt Compliance. (Konkrete Fristen immer im aktuellen Recht prüfen.)"),
        mc("Wer darf über neue Software entscheiden, und nach welchen Regeln? Das legt fest …", ["die IT-Governance", "das ERP-System", "die Firewall", "die Datenbank"], "Governance regelt Zuständigkeiten und Entscheidungswege."),
        mc("Was beschreibt eine Unternehmensarchitektur?", ["Wie Prozesse, Daten, Anwendungen und Technik zusammenhängen", "Wie die Abteilungen hierarchisch aufgebaut sind", "Wie Server und Netze im Rechenzentrum verbunden sind", "Welche Software das Unternehmen lizenziert hat"], "Sie hilft, Doppelarbeit und Systemwildwuchs zu vermeiden."),
        mc("Welches Rahmenwerk ist für IT-Governance bekannt?", ["COBIT", "SQL", "BPMN", "HTML"], "BPMN modelliert Prozesse, SQL fragt Datenbanken ab."),
      ]),
      L("w3-controlling", "IT-Controlling: Kosten und Nutzen", [
        { h: "Wozu?", html: `<p><b>IT-Controlling</b> sorgt dafür, dass IT wirtschaftlich eingesetzt wird: Kosten planen und überwachen, Nutzen bewerten, Projekte priorisieren.</p>` },
        { h: "Wichtige Kennzahlen", html: `<p><b>TCO</b> (Total Cost of Ownership): alle Kosten über die Nutzungsdauer, nicht nur der Kaufpreis (Schulung, Betrieb, Wartung, Ausfälle).</p><p><b>ROI</b> = (Nutzen − Kosten) / Kosten</p><p><b>Amortisationsdauer</b> = Investition / jährliche Einsparung (statisch, ohne Zinsen)</p><p>Schwierig: Viele Nutzen sind „weich“ (schnellere Auskunft, weniger Fehler) und schwer in Euro zu fassen.</p>` },
      ], ["itRoi", "itAmort", "itTco", "itRoi", "itAmort", "itTco",
        mc("Warum ist der Nutzen von IT oft schwer zu messen?", ["Vorteile wie Zeitersparnis oder bessere Entscheidungen sind schwer in Euro zu fassen", "IT-Kosten werden meist nicht einzelnen Abteilungen zugeordnet", "Der Nutzen von IT zeigt sich erst nach mehr als zehn Jahren", "IT-Investitionen dürfen nicht in die Bilanz aufgenommen werden"], "Man spricht von qualitativen oder „weichen“ Nutzenfaktoren."),
      ]),
      L("w3-anwendung", "Anwendungssysteme: SCM, PLM, CRM, E-Commerce", [
        { h: "Überblick", html: `<p><b>ERP</b>: integrierte Kernprozesse (Einkauf, Lager, Produktion, Vertrieb, Finanzen).<br><b>SCM</b> (Supply Chain Management): plant den Waren- und Informationsfluss über Unternehmensgrenzen hinweg, mit Lieferanten und Kunden.<br><b>PLM</b> (Product Lifecycle Management): verwaltet Produktdaten von der Idee über Konstruktion bis zur Entsorgung.<br><b>CRM</b>: Kundenbeziehungen, Vertrieb, Service, Marketing.<br><b>E-Commerce / M-Commerce</b>: Handel über das Internet bzw. mobile Geräte.</p>` },
        { h: "Auswahl und Einführung", html: `<p>Typischer Ablauf: Anforderungen erheben → Marktübersicht → Lastenheft und Ausschreibung → Angebote bewerten (z. B. Nutzwertanalyse) → Test → Einführung mit Schulung und Datenübernahme.</p><p>Grundfrage: Standardsoftware anpassen oder Prozesse an die Software anpassen? Starke Anpassungen machen spätere Updates teuer.</p>` },
      ], [
        mc("Welches System verwaltet die Konstruktionsdaten und Versionen eines Produkts über seinen Lebenszyklus?", ["PLM", "CRM", "SCM", "BI"], "PLM begleitet das Produkt von der Entwicklung bis zum Auslauf."),
        mc("Ein Hersteller stimmt Bestände und Liefertermine mit Lieferanten und Spediteuren ab. Welches System?", ["SCM", "PLM", "CRM", "Textverarbeitung"], "Supply Chain Management denkt über die Firmengrenze hinaus."),
        mc("Warum sind starke Anpassungen an Standardsoftware riskant?", ["Updates und Wartung werden teuer und aufwendig", "Der Hersteller verliert die Lizenzrechte an der Software", "Die Software lässt sich nicht mehr mit Daten füllen", "Die Anpassungen gelten als Individualsoftware und sind nicht wartbar"], "Jede Eigenentwicklung muss bei neuen Versionen nachgezogen werden."),
        mc("Womit vergleicht man mehrere Software-Angebote nach gewichteten Kriterien?", ["Nutzwertanalyse", "Zweierkomplement", "Breitensuche", "Normalisierung"], "Kriterien gewichten, Angebote bewerten, gewichtete Punkte summieren."),
        mc("Was ist M-Commerce?", ["Handel über mobile Geräte wie Smartphones", "Handel zwischen Maschinen ohne Menschen", "Handel über Marktplätze wie Amazon", "Handel mit digitalen Gütern wie Software"], "M steht für mobile."),
      ]),
      L("w3-bi", "Business Intelligence und Analytics", [
        { h: "Vom Datenberg zur Entscheidung", html: `<p><b>Business Intelligence</b> (BI) sammelt Daten aus vielen Systemen, bereitet sie auf und stellt sie für Entscheidungen bereit.</p><p><b>ETL</b>: Extrahieren (aus ERP, CRM …), Transformieren (bereinigen, vereinheitlichen), Laden.<br><b>Data Warehouse</b>: zentrale, für Auswertungen optimierte Datenbasis mit Historie.<br><b>OLAP</b>: Daten mehrdimensional auswerten (z. B. Umsatz nach Produkt × Region × Monat), mit Drill-down und Slicing.</p>` },
        { h: "Vier Stufen der Analytics", html: `<p><b>Deskriptiv:</b> Was ist passiert?<br><b>Diagnostisch:</b> Warum?<br><b>Prädiktiv:</b> Was wird passieren?<br><b>Präskriptiv:</b> Was sollen wir tun?</p><p>Entscheidungsunterstützungssysteme (DSS) helfen, Alternativen mit Modellen durchzurechnen.</p>` },
      ], ["biLevel", "biLevel", "biLevel",
        mc("Wofür steht ETL?", ["Extrahieren, Transformieren, Laden", "Erfassen, Testen, Liefern", "Exportieren, Transferieren, Loggen", "Extrahieren, Testen, Löschen"], "So kommen Daten aus den operativen Systemen ins Data Warehouse."),
        mc("Warum wertet man nicht direkt im ERP-System aus, sondern in einem Data Warehouse?", ["Es bündelt Daten aus vielen Quellen mit Historie und entlastet das operative System", "Im ERP sind die Daten nur verschlüsselt gespeichert und nicht auswertbar", "Ein Data Warehouse speichert die Daten aktueller als das ERP", "Das ERP löscht Daten nach der Buchung, das Warehouse nicht"], "Operative Systeme sind für das Tagesgeschäft optimiert, das Warehouse für Analysen."),
        mc("Du klickst im Bericht vom Jahresumsatz auf die einzelnen Monate. Wie heißt das?", ["Drill-down", "Rollback", "Join", "Backup"], "Drill-down geht in die Detailebene, Roll-up verdichtet wieder."),
      ]),
      L("w3-wissen", "Wissensmanagement", [
        { h: "Implizit und explizit", html: `<p><b>Explizites Wissen</b> ist dokumentiert: Handbücher, Arbeitsanweisungen, Datenbanken.<br><b>Implizites Wissen</b> steckt in den Köpfen: Erfahrung, Gespür, „wie man es richtig macht“. Es ist schwer aufzuschreiben.</p><p>Problem: Geht ein erfahrener Kollege in Rente, geht sein implizites Wissen mit.</p>` },
        { h: "Wissensspirale (SECI)", html: `<p>Ein bekanntes Modell von Nonaka und Takeuchi beschreibt vier Umwandlungen:<br><b>Sozialisation</b> (implizit → implizit, z. B. Zuschauen, Mitarbeiten)<br><b>Externalisierung</b> (implizit → explizit, z. B. Arbeitsanweisung schreiben)<br><b>Kombination</b> (explizit → explizit, z. B. Dokumente zusammenführen)<br><b>Internalisierung</b> (explizit → implizit, z. B. Gelerntes verinnerlichen)</p><p>Werkzeuge: Wikis, Dokumentenmanagement, Expertenverzeichnisse, zunehmend KI-Suche über Firmendokumente (RAG).</p>` },
      ], [
        mc("Ein Einrichter weiß aus Erfahrung, wie eine Maschine „klingt“, wenn etwas nicht stimmt. Was für Wissen ist das?", ["Implizites Wissen", "Explizites Wissen", "Daten", "Metadaten"], "Erfahrungswissen, das schwer aufzuschreiben ist."),
        mc("Ein Meister schreibt seine Rüst-Tricks in eine Arbeitsanweisung. Welche SECI-Phase?", ["Externalisierung", "Sozialisation", "Kombination", "Internalisierung"], "Implizites Wissen wird explizit gemacht."),
        mc("Ein Azubi lernt durch Mitarbeiten und Zuschauen beim Meister. Welche SECI-Phase?", ["Sozialisation", "Externalisierung", "Kombination", "Internalisierung"], "Implizites Wissen wird direkt weitergegeben, ohne Dokument."),
        mc("Welches Werkzeug unterstützt Wissensmanagement direkt?", ["Ein Firmen-Wiki", "Eine Firewall", "Ein Drucker", "Ein Router"], "Wikis machen Wissen auffindbar und gemeinsam pflegbar."),
      ]),
      L("w3-aufwand", "Systementwicklung und Aufwandsschätzung", [
        { h: "Vorgehensmodelle", html: `<p>Software wird nach einem Vorgehensmodell entwickelt: <b>Wasserfall</b> (Phasen nacheinander), <b>V-Modell</b> (jede Entwurfsphase hat eine passende Testphase) oder <b>agil</b> (z. B. Scrum mit kurzen Sprints).</p>` },
        { h: "Aufwand schätzen", html: `<p>Typische Verfahren:<br><b>Expertenschätzung</b> (z. B. Delphi: mehrere Experten schätzen anonym, Runden bis zur Annäherung)<br><b>Analogieverfahren</b>: Vergleich mit ähnlichen früheren Projekten<br><b>Function-Point-Analyse</b>: Funktionsumfang (Eingaben, Ausgaben, Abfragen, Datenbestände) bewerten und in Aufwand umrechnen<br><b>Planning Poker</b> in agilen Teams</p><p><b>Dreipunktschätzung (PERT):</b> E = (optimistisch + 4 · wahrscheinlich + pessimistisch) / 6</p><p>Welche Verfahren im Studienheft genau vorkommen, bitte dort nachsehen.</p>` },
      ], ["pert", "pert", "pert",
        mc("Was bewertet die Function-Point-Analyse?", ["Den fachlichen Funktionsumfang einer Software", "Die Zahl der Codezeilen einer Software", "Die Rechenleistung, die eine Software braucht", "Die Zahl der Fehler pro Funktion"], "Sie misst, was die Software leisten soll, unabhängig von der Programmiersprache."),
        mc("Wie funktioniert die Delphi-Methode?", ["Mehrere Experten schätzen anonym in Runden mit Rückmeldung", "Experten diskutieren offen, bis sie sich einigen", "Ein Experte schätzt, mehrere prüfen das Ergebnis", "Man vergleicht mit ähnlichen früheren Projekten"], "Anonymität verhindert, dass sich alle nach der lautesten Stimme richten."),
        { t: "multi", q: "Welche Aussagen zum V-Modell stimmen?", opts: ["Jeder Entwurfsphase steht eine Testphase gegenüber", "Es arbeitet in kurzen, festen Sprints", "Testfälle können schon beim Entwurf festgelegt werden", "Es gilt als eher plangetriebenes Vorgehen", "Abnahmetests prüfen die Anforderungen aus der ersten Phase"], a: [0, 2, 3, 4], sol: "V-Modell: Entwurf links, Tests rechts, jeweils gegenüberliegend (Anforderungen ↔ Abnahme). Tests werden früh geplant; das Vorgehen ist plangetrieben.<br>Sprints gehören zu Scrum." },
        mc("Warum schätzt man mit drei Werten statt einem?", ["Um Unsicherheit und Risiken einzubeziehen", "Um den Mittelwert dreier Experten zu bilden", "Weil drei Werte das Ergebnis genauer machen", "Um einen Puffer von genau einem Drittel einzuplanen"], "Der pessimistische Wert macht Risiken sichtbar."),
      ]),
    ],
  });
})();
