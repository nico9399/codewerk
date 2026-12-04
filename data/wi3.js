// Codewerk – BWL/WI Teil 4: Betriebliche Informationssysteme (Vorbereitung auf 64111)
// Themen nach der öffentlichen Modulbeschreibung: integrierte Informationsverarbeitung, Architekturen,
// Konstruktion, Standard- und Individualsoftware, Middleware und Webservices, Produktion und Vertrieb.
(function () {
  const { R, pick, num } = window.U;
  const W = window.CW_AREAS.find((a) => a.id === "wi");
  const mc = (q, opts, sol) => ({ t: "mc", q, opts, a: 0, sol });
  const multi = (q, opts, a, sol) => ({ t: "multi", q, opts, a, sol });
  const L = (id, title, learn, ex) => ({ id, title, topic: id, learn, ex });

  const PARTS = [["Gehäuse", 1], ["Laufrad", 1], ["Dichtung", 2], ["Schraube M8", 6], ["Flansch", 2]];

  Object.assign(W.gen, {
    mrpNet() {
      const [part, k] = pick(PARTS), X = R(10, 80), gross = X * k, stock = R(0, Math.round(gross * 1.1)), net = Math.max(0, gross - stock);
      return { t: "num", q: `Eine Pumpe besteht u. a. aus ${k} × ${part}. Es sollen ${X} Pumpen gefertigt werden. Im Lager liegen ${stock} Stück ${part}. Wie hoch ist der Nettobedarf an ${part}?`, a: net, unit: "Stück",
        sol: `Bruttobedarf = ${X} · ${k} = ${gross}<br>Nettobedarf = Bruttobedarf − Lagerbestand = ${gross} − ${stock} = ${gross - stock}${net === 0 ? " → kein Bedarf (nicht negativ)" : ""}<br>→ <b>${net}</b>` };
    },
    mrpMulti() {
      const X = R(5, 40), a = R(1, 3), b = R(2, 4);
      return { t: "num", q: `Stückliste: Ein Schaltschrank enthält ${a} ${a === 1 ? "Steuermodul" : "Steuermodule"}, jedes Steuermodul enthält ${b} Relais. Wie viele Relais braucht man für ${X} Schaltschränke (ohne Lagerbestand)?`, a: X * a * b, unit: "Stück",
        sol: `Stücklistenauflösung über die Stufen: ${X} · ${a} · ${b} = <b>${X * a * b}</b>` };
    },
    atp() {
      const stock = R(20, 120), res = R(0, stock), inc = R(0, 60), ask = R(10, 120), atp = stock - res + inc, ok = ask <= atp;
      return { t: "mc", q: `Ein Kunde fragt ${ask} Stück an. Lagerbestand ${stock}, davon ${res} für andere Aufträge reserviert, geplanter Zugang bis zum Liefertermin ${inc}. Kann zugesagt werden?`, opts: ["Ja", "Nein"], a: ok ? 0 : 1, fixedOrder: true,
        sol: `Verfügbar zum Termin (ATP) = Bestand − reserviert + Zugang = ${stock} − ${res} + ${inc} = ${atp}<br>${ask} ${ok ? "≤" : ">"} ${atp} → <b>${ok ? "Ja" : "Nein"}</b>` };
    },
  });

  W.units.push({
    id: "w4", title: "Betriebliche Informationssysteme", desc: "Integration, Architekturen, Middleware, Standard- und Individualsoftware, Produktion und Vertrieb (64111)", exam: true,
    lessons: [
      L("w4-integration", "Integrierte Informationsverarbeitung", [
        { h: "Warum Integration?", html: `<p>Getrennte Insellösungen führen zu doppelter Erfassung, widersprüchlichen Daten und Medienbrüchen. <b>Integrierte</b> Informationsverarbeitung verbindet die Bereiche eines Unternehmens.</p><p><b>Datenintegration:</b> gemeinsame Datenbasis, jede Information nur einmal.<br><b>Funktionsintegration:</b> Aufgaben werden sinnvoll zusammengefasst.<br><b>Prozessintegration:</b> Abläufe laufen über Abteilungsgrenzen ohne Bruch.</p><p>Richtung: <b>horizontal</b> (entlang der Wertschöpfung, z. B. Vertrieb → Produktion → Versand) und <b>vertikal</b> (von operativen Daten zu Führungsinformationen).</p>` },
      ], [
        mc("Ein Auftrag wird im Vertrieb erfasst und steht ohne erneute Eingabe sofort in Produktion und Versand bereit. Was ist das?", ["Integrierte Informationsverarbeitung (horizontal)", "Integrierte Informationsverarbeitung (vertikal)", "Medienbruchfreie Archivierung", "Datenintegration über ein Data Warehouse"], "Entlang der Wertschöpfungskette = horizontale Integration."),
        mc("Aus Buchungsdaten im ERP entstehen Kennzahlen für die Geschäftsführung. Welche Integrationsrichtung?", ["Vertikal", "Horizontal", "Keine", "Diagonal"], "Vertikal: von der operativen Ebene zu Planungs- und Kontrollsystemen."),
        mc("Was ist das Ziel der Datenintegration?", ["Eine gemeinsame Datenbasis, jede Information nur einmal gespeichert", "Jede Abteilung hat eine Kopie, die nachts abgeglichen wird", "Die Daten werden in einer großen Tabelle zusammengeführt", "Daten werden nur noch in der Cloud gespeichert"], "Das vermeidet Widersprüche und doppelte Pflege."),
      ]),
      L("w4-architektur", "Architekturen und Middleware", [
        { h: "Schichten", html: `<p>Betriebliche Informationssysteme werden meist in Schichten gebaut:<br><b>Präsentation</b> (Oberfläche) → <b>Anwendungslogik</b> (Fachfunktionen) → <b>Datenhaltung</b> (Datenbank).</p><p>Dazu kommen Komponenten, die nicht fachlich sind: Betriebssystem, Datenhaltung, Ablaufsteuerung und <b>Middleware</b>.</p>` },
        { h: "Middleware und Webservices", html: `<p><b>Middleware</b> vermittelt zwischen Anwendungen, oft <b>nachrichtenbasiert</b>: Systeme schicken sich Nachrichten, statt direkt auf fremde Datenbanken zuzugreifen. So lassen sich Geschäftsprozesse unternehmensweit abbilden.</p><p><b>Webservices</b> stellen Funktionen über das Netz bereit, heute oft als <b>REST-API</b> mit <b>JSON</b>. Beispiel: Ein Webshop fragt per API den Lagerbestand im ERP ab.</p>` },
      ], [
        mc("Welche drei Schichten hat eine klassische Drei-Schichten-Architektur?", ["Präsentation, Anwendungslogik, Datenhaltung", "Client, Server, Netzwerk", "Eingabe, Verarbeitung, Ausgabe", "Hardware, Betriebssystem, Anwendung"], "Die Trennung macht Systeme leichter änderbar."),
        { t: "multi", q: "Welche Aussagen zu Middleware stimmen?", opts: ["Sie vermittelt zwischen Anwendungen, z. B. über Nachrichten", "Sie ersetzt die Datenbanken der Anwendungen", "Middleware ist ein anderes Wort für Datenbanksystem", "Sie erlaubt es, Anwendungen lose zu koppeln", "Sie ist die Benutzeroberfläche einer Anwendung"], a: [0, 3], sol: "Middleware ist <b>Vermittlungsschicht</b>: Nachrichten, Schnittstellen, ESB, lose Kopplung.<br>Sie ersetzt keine Datenbanken und ist keine Oberfläche.<br>Falsch: Datenbanksysteme speichern Daten, Middleware vermittelt." },
        mc("Ein Onlineshop fragt über das Netz den Bestand im ERP ab und bekommt JSON zurück. Was nutzt er?", ["Einen Webservice (API)", "Eine Excel-Datei per Mail", "Ein Flipflop", "Einen Drucker"], "APIs sind die übliche Art, Systeme zu koppeln."),
        mc("Warum ist nachrichtenbasierte Kopplung oft besser als direkter Zugriff auf fremde Datenbanken?", ["Systeme bleiben unabhängig und können einzeln geändert werden", "Nachrichten sind schneller als direkte Datenbankzugriffe", "Direkte Zugriffe sind technisch nicht möglich", "Nachrichten brauchen keine Schnittstellenbeschreibung"], "Lose Kopplung reduziert Abhängigkeiten."),
      ]),
      L("w4-software", "Standard- und Individualsoftware", [
        { h: "Make or buy", html: `<p><b>Standardsoftware</b> (z. B. ein ERP-System) wird für viele Kunden entwickelt: günstiger, schneller verfügbar, erprobt, aber oft nicht genau passend.</p><p><b>Individualsoftware</b> wird genau für ein Unternehmen gebaut: passgenau, aber teuer, langsamer und abhängig von den Entwicklern.</p><p>Ein Kompromiss sind <b>objektorientierte Rahmenwerke</b> (Frameworks): ein vorgefertigtes Gerüst mit Standardfunktionen, das durch eigene Klassen gezielt erweitert wird.</p>` },
      ], [
        { t: "multi", q: "Welche Aussagen zu Standardsoftware stimmen?", opts: ["Sie ist meist günstiger als eine Eigenentwicklung", "Sie ist oft schneller einsatzbereit", "Sie passt immer genau zu den besonderen Abläufen", "Man profitiert von Updates und Erfahrungen anderer Kunden", "Sie verschafft für sich allein einen Wettbewerbsvorteil"], a: [0, 1, 3], sol: "Vorteile: <b>Kosten, Zeit, Weiterentwicklung</b>.<br>Sie passt nicht immer genau (man passt Abläufe oder Software an), und weil Konkurrenten sie auch nutzen können, ist sie allein kein Wettbewerbsvorteil." },
        mc("Wann ist Individualsoftware eher sinnvoll?", ["Wenn ein Prozess ein Wettbewerbsvorteil ist und kein Standard passt", "Wenn das Budget klein ist und es schnell gehen muss", "Wenn viele Firmen der Branche dieselben Abläufe haben", "Wenn regelmäßige Updates vom Hersteller wichtig sind"], "Für Standardprozesse wie Buchhaltung lohnt sich Eigenentwicklung selten."),
        mc("Wie wird ein objektorientiertes Rahmenwerk typischerweise angepasst?", ["Durch eigene Klassen, die vorgesehene Stellen erweitern (z. B. Vererbung)", "Durch direkte Änderungen im Quellcode des Rahmenwerks selbst", "Über Parameter in einer Konfigurationsdatei, ohne eigenen Code", "Durch Kopieren der Klassen des Rahmenwerks in das eigene Projekt"], "So entsteht ein Mittelweg zwischen Standard und Individual."),
      ]),
      L("w4-produktion", "Informationssysteme in der Produktion", [
        { h: "PPS und Materialbedarf", html: `<p><b>PPS-Systeme</b> (Produktionsplanung und -steuerung) planen, was wann womit gefertigt wird. Heute meist Teil des ERP.</p><p><b>Materialbedarfsplanung</b> (MRP): Aus dem Primärbedarf (Endprodukte) wird über die <b>Stückliste</b> der Bedarf an Baugruppen und Teilen berechnet.</p><p>Nettobedarf = Bruttobedarf − verfügbarer Lagerbestand (nicht negativ). Danach folgen Terminierung, Kapazitätsplanung und Freigabe. In der Fertigung erfasst das <b>MES</b> Rückmeldungen.</p>` },
      ], ["mrpNet", "mrpMulti", "mrpNet", "mrpMulti", "mrpNet",
        mc("Was beschreibt eine Stückliste?", ["Aus welchen Teilen und Baugruppen in welcher Menge ein Produkt besteht", "In welcher Reihenfolge und an welcher Maschine ein Produkt gefertigt wird", "Wie viele Teile eines Produkts aktuell im Lager vorrätig sind", "Welche Lieferanten welche Teile zu welchem Preis liefern"], "Sie ist die Grundlage der Materialbedarfsplanung."),
      ]),
      L("w4-vertrieb", "Informationssysteme im Vertrieb", [
        { h: "Auftragsabwicklung", html: `<p>Typischer Ablauf: Anfrage → Angebot → Auftrag → Lieferung → Rechnung → Zahlung.</p><p>Bei der Auftragsannahme prüft das System die <b>Verfügbarkeit</b> (ATP, available to promise): Bestand − Reservierungen + geplante Zugänge bis zum Termin.</p><p>Das <b>CRM</b> ergänzt das mit Kundenhistorie, Kontakten und Vertriebschancen.</p>` },
      ], ["atp", "atp", "atp",
        mc("In welcher Reihenfolge läuft eine typische Auftragsabwicklung?", ["Angebot → Auftrag → Lieferung → Rechnung", "Rechnung → Angebot → Lieferung → Auftrag", "Lieferung → Angebot → Rechnung → Auftrag", "Auftrag → Rechnung → Angebot → Lieferung"], "Erst nach der Lieferung wird in der Regel fakturiert."),
        mc("Warum zieht man bei der Verfügbarkeitsprüfung Reservierungen ab?", ["Diese Ware ist schon anderen Aufträgen zugesagt", "Reservierte Ware ist noch nicht eingelagert", "Reservierungen gehören zum Sicherheitsbestand", "Reservierte Ware ist schon in Rechnung gestellt"], "Sonst würde dieselbe Ware zweimal versprochen."),
      ]),
    ],
  });
})();
