// Codewerk – Bereich BWL und Wirtschaftsinformatik (Vorbereitung Semester 1: 31001 und 31071)
(function () {
  const { R, pick, shuffle, num, eur, m } = window.U;
  const mc = (q, opts, sol) => ({ t: "mc", q, opts, a: 0, sol });
  const multi = (q, opts, a, sol) => ({ t: "multi", q, opts, a, sol });
  const L = (id, title, learn, ex) => ({ id, title, topic: id, learn, ex });

  const G = {
    rentab() {
      const ek = pick([200000, 400000, 500000, 800000, 1000000]), p = pick([4, 5, 6, 8, 10, 12, 15]);
      const gew = ek * p / 100;
      return { t: "num", q: `Ein Unternehmen hat ${eur(ek)} Eigenkapital und erzielt ${eur(gew)} Gewinn. Wie hoch ist die Eigenkapitalrentabilität in %?`, a: p, unit: "%",
        sol: `EK-Rentabilität = Gewinn / Eigenkapital · 100 = ${eur(gew)} / ${eur(ek)} · 100 = ${p} %` };
    },
    produkt() {
      const h = pick([40, 80, 160, 200]), st = h * pick([3, 4, 5, 6, 8]);
      return { t: "num", q: `In ${h} Arbeitsstunden werden ${st} Teile gefertigt. Wie hoch ist die Arbeitsproduktivität (Stück je Stunde)?`, a: st / h, unit: "Stück/h",
        sol: `Produktivität = Ausbringung / Einsatz = ${st} / ${h} = ${num(st / h)} Stück je Stunde<br>Produktivität ist eine Mengengröße, keine Geldgröße.` };
    },
    wirtsch() {
      const k = pick([80000, 100000, 120000, 250000]), f = pick([1.05, 1.1, 1.2, 1.25, 0.9]);
      return { t: "num", q: `Erträge ${eur(k * f)}, Aufwendungen ${eur(k)}. Wie hoch ist die Wirtschaftlichkeit (Ertrag ÷ Aufwand)? <span class="muted small">(auf 2 Nachkommastellen)</span>`, a: Math.round(f * 100) / 100, tol: 0.006,
        sol: `Wirtschaftlichkeit = Ertrag / Aufwand = ${num(f)}<br>${f > 1 ? "Größer 1: wirtschaftlich." : "Kleiner 1: unwirtschaftlich."}` };
    },
    db() {
      const p = pick([25, 40, 60, 90]), k = Math.round(p * pick([0.4, 0.5, 0.6, 0.7])), x = pick([500, 1000, 2000, 2500]);
      return { t: "num", q: `Verkaufspreis ${eur(p)}, variable Stückkosten ${eur(k)}, Absatz ${x.toLocaleString("de-DE")} Stück. Wie hoch ist der Deckungsbeitrag insgesamt in €?`, a: (p - k) * x, unit: "€",
        sol: `Stück-DB = ${p} − ${k} = ${p - k} €<br>Gesamt-DB = ${p - k} · ${x} = ${eur((p - k) * x)}<br>Der DB deckt erst die Fixkosten, der Rest ist Gewinn.` };
    },
    ekQuote() {
      const gk = pick([500000, 800000, 1000000, 2000000]), q = pick([20, 25, 30, 40, 50]);
      return { t: "num", q: `Bilanzsumme ${eur(gk)}, davon Eigenkapital ${eur(gk * q / 100)}. Wie hoch ist die Eigenkapitalquote in %?`, a: q, unit: "%",
        sol: `EK-Quote = Eigenkapital / Gesamtkapital · 100 = ${q} %<br>Hohe Quote = finanziell stabiler, unabhängiger von Banken.` };
    },
    buchung() {
      const f = pick([
        ["Kauf von Rohstoffen auf Rechnung", "Rohstoffe an Verbindlichkeiten", ["Verbindlichkeiten an Rohstoffe", "Rohstoffe an Bank", "Bank an Rohstoffe"]],
        ["Kunde bezahlt eine offene Rechnung per Überweisung", "Bank an Forderungen", ["Forderungen an Bank", "Bank an Umsatzerlöse", "Kasse an Bank"]],
        ["Barabhebung vom Bankkonto", "Kasse an Bank", ["Bank an Kasse", "Kasse an Eigenkapital", "Bank an Forderungen"]],
        ["Wir bezahlen eine Lieferantenrechnung per Überweisung", "Verbindlichkeiten an Bank", ["Bank an Verbindlichkeiten", "Verbindlichkeiten an Kasse", "Aufwand an Forderungen"]],
        ["Kauf einer Maschine gegen Banküberweisung", "Maschinen an Bank", ["Bank an Maschinen", "Maschinen an Verbindlichkeiten", "Aufwand an Bank"]],
        ["Verkauf von Waren auf Rechnung (ohne Steuer)", "Forderungen an Umsatzerlöse", ["Umsatzerlöse an Forderungen", "Bank an Umsatzerlöse", "Forderungen an Bank"]],
      ]);
      return { t: "mc", q: `Welcher Buchungssatz passt? <b>${f[0]}</b>`, opts: [f[1], ...f[2]], a: 0,
        sol: `Buchungssatz: „Soll an Haben“. Zuerst das Konto im Soll, dann das im Haben.<br>Richtig: <b>${f[1]}</b><br>Aktivkonten nehmen im Soll zu, Passivkonten im Haben.` };
    },
    bilanzSeite() {
      const items = [["Maschinen", "Aktiva (Anlagevermögen)"], ["Rohstoffvorräte", "Aktiva (Umlaufvermögen)"], ["Bankguthaben", "Aktiva (Umlaufvermögen)"], ["Forderungen an Kunden", "Aktiva (Umlaufvermögen)"], ["Gebäude", "Aktiva (Anlagevermögen)"], ["Eigenkapital", "Passiva (Eigenkapital)"], ["Darlehen der Bank", "Passiva (Fremdkapital)"], ["Verbindlichkeiten gegenüber Lieferanten", "Passiva (Fremdkapital)"]];
      const [it, right] = pick(items);
      const all = ["Aktiva (Anlagevermögen)", "Aktiva (Umlaufvermögen)", "Passiva (Eigenkapital)", "Passiva (Fremdkapital)"];
      return { t: "mc", q: `Wo steht <b>${it}</b> in der Bilanz?`, opts: [right, ...all.filter((x) => x !== right)], a: 0,
        sol: `Aktiva = Mittelverwendung (was das Unternehmen hat). Passiva = Mittelherkunft (woher das Geld kommt).<br>Anlagevermögen bleibt lange im Betrieb, Umlaufvermögen ändert sich ständig.<br>${it}: ${right}` };
    },
    gleichgewicht() {
      const pS = R(2, 8), b = R(1, 3), d = R(1, 3); const a = pS * (b + d) + R(0, 0);
      // Nachfrage x = a − b·p ; Angebot x = d·p ... Gleichgewicht a − b p = d p → p = a/(b+d)
      return { t: "num", q: `Nachfrage: x = ${a} − ${b === 1 ? "" : b}p. Angebot: x = ${d === 1 ? "" : d}p. Bei welchem Preis p ist der Markt im Gleichgewicht?`, a: pS,
        sol: `Im Gleichgewicht wollen Käufer genau so viel kaufen, wie Verkäufer anbieten: Angebot = Nachfrage.<br>1. Gleichsetzen: ${a} − ${b === 1 ? "" : b}p = ${d === 1 ? "" : d}p<br>2. ${b === 1 ? "" : b}p nach rechts: ${a} = ${b + d}p<br>3. Durch ${b + d} teilen: p = <b>${pS}</b><br>4. Menge aus dem Angebot: x = ${d === 1 ? pS : `${d} · ${pS} = ${d * pS}`} (Probe mit der Nachfrage: ${a} − ${b === 1 ? "" : b + " · "}${pS} = ${a - b * pS} ✓)` + window.U.chart({ xmax: a * 1.08, ymax: (a / b) * 1.1, aria: `Preis-Mengen-Diagramm: Nachfrage fällt, Angebot steigt, Schnittpunkt bei Menge ${d * pS} und Preis ${pS}`, lines: [{ pts: [[0, a / b], [a, 0]], cls: "d", label: "N", at: [a * 0.1, a / b * 0.9] }, { pts: [[0, 0], [d * (a / b) * 1.05, (a / b) * 1.05]], cls: "s", label: "A", at: [Math.min(a, d * (a / b) * 0.95), (a / b) * 0.95] }], points: [{ x: d * pS, y: pS, label: "GG" }] }) };
    },
    inflation() {
      const p0 = pick([100, 104.2, 110, 118.5]), r = pick([1.5, 2, 2.5, 3, 4, 6]); const p1 = Math.round(p0 * (1 + r / 100) * 10) / 10;
      return { t: "num", q: `Ein Preisindex steigt von ${num(p0, 1)} auf ${num(p1, 1)}. Wie hoch ist die Inflationsrate in %? <span class="muted small">(auf 1 Nachkommastelle)</span>`, a: Math.round((p1 / p0 - 1) * 1000) / 10, tol: 0.06, unit: "%",
        sol: `(${num(p1, 1)} / ${num(p0, 1)} − 1) · 100 ≈ ${num((p1 / p0 - 1) * 100, 1)} %` };
    },
  };

  const units = [
    {
      id: "w1", title: "BWL-Grundlagen", desc: "Unternehmen, Kennzahlen, Kosten, Bilanz und Buchführung (Semester 1: 31001)", exam: true,
      lessons: [
        L("w1-unternehmen", "Unternehmen und ökonomisches Prinzip", [
          { h: "Was BWL untersucht", html: `<p>Die <b>Betriebswirtschaftslehre</b> beschäftigt sich damit, wie Unternehmen knappe Mittel einsetzen, um Ziele zu erreichen.</p><p>Ein <b>Betrieb</b> kombiniert <b>Produktionsfaktoren</b>: Arbeit, Betriebsmittel (Maschinen, Gebäude) und Werkstoffe. Du kennst das aus der Produktion.</p>` },
          { h: "Das ökonomische Prinzip", html: `<table class="mini"><tr><td><b>Maximumprinzip</b></td><td>Mit gegebenen Mitteln möglichst viel erreichen</td></tr><tr><td><b>Minimumprinzip</b></td><td>Ein festes Ziel mit möglichst wenig Mitteln erreichen</td></tr></table><p class="warn">„Mit minimalem Einsatz maximalen Erfolg“ ist unsinnig: Man kann nicht beides gleichzeitig ausreizen.</p>` },
          { h: "Unternehmensziele", html: `<ol><li><b>Sachziele:</b> was produziert wird (z. B. Pumpen herstellen)</li><li><b>Formalziele:</b> Erfolg in Zahlen (Gewinn, Rentabilität, Liquidität)</li><li><b>Soziale und ökologische Ziele:</b> Arbeitsplätze, Nachhaltigkeit</li></ol><p>Ziele können sich ergänzen oder widersprechen (Zielkonflikt).</p>` },
        ], [
          mc("Ein Betrieb will 1.000 Teile mit möglichst geringen Kosten herstellen. Welches Prinzip ist das?", ["Minimumprinzip", "Maximumprinzip", "Ökologisches Prinzip", "Kein ökonomisches Prinzip"], "Festes Ziel (1.000 Teile), minimaler Einsatz: Minimumprinzip."),
          { t: "multi", q: "Welche dieser Ziele sind Formalziele?", opts: ["Eine Eigenkapitalrentabilität von 12 %", "Die Herstellung von Industriepumpen", "Die Entwicklung einer neuen Pumpengeneration", "Der Marktanteil soll auf 20 % steigen", "Die Wartung von Pumpen beim Kunden"], a: [0, 3], sol: "Formalziele beschreiben den <b>Erfolg</b> in Größen wie Gewinn, Rentabilität, Kosten, Marktanteil.<br>Sachziele beschreiben, <b>was</b> das Unternehmen herstellt oder leistet (Pumpen herstellen, warten).<br>Falsch: Eine neue Produktgeneration ist ein Sachziel." },
          multi("Welche Produktionsfaktoren unterscheidet Gutenberg?", ["Ausführende Arbeit", "Betriebsmittel", "Werkstoffe", "Dispositiver Faktor (Leitung, Planung, Organisation)", "Kapital als eigener Elementarfaktor"], [0, 1, 2, 3], "Gutenberg: Elementarfaktoren <b>ausführende Arbeit, Betriebsmittel, Werkstoffe</b> sowie der <b>dispositive Faktor</b>.<br>„Kapital“ ist ein Faktor der VWL (Boden, Arbeit, Kapital), kein eigener Elementarfaktor bei Gutenberg."),
          mc("Warum ist „maximaler Ertrag mit minimalem Aufwand“ falsch formuliert?", ["Beides lässt sich nicht gleichzeitig ausreizen; eine Größe muss fest sein", "Ertrag und Aufwand werden in verschiedenen Einheiten gemessen", "Es beschreibt das Minimumprinzip, nicht das Maximumprinzip", "Es ist korrekt, so lautet das ökonomische Prinzip allgemein"], "Das ökonomische Prinzip hält immer eine Größe fest."),
        ]),
        L("w1-kennzahlen", "Produktivität, Wirtschaftlichkeit, Rentabilität", [
          { h: "Drei Erfolgskennzahlen", html: `<table class="mini"><tr><td><b>Produktivität</b></td><td>Ausbringung ÷ Einsatz (Mengen)</td></tr><tr><td><b>Wirtschaftlichkeit</b></td><td>Ertrag ÷ Aufwand (Werte)</td></tr><tr><td><b>Rentabilität</b></td><td>Gewinn ÷ Kapital · 100 %</td></tr></table>` },
          { h: "Beispiele", html: `<p class="ex">400 Teile in 80 h → 5 Teile/h<br>Ertrag 120.000 €, Aufwand 100.000 € → 1,2<br>Gewinn 50.000 €, Eigenkapital 500.000 € → 10 %</p><p>In der Produktion misst du oft schon Produktivität, z. B. Stück pro Schicht.</p>` },
        ], ["produkt", "wirtsch", "rentab", "produkt", "rentab", "wirtsch",
          mc("Welche Kennzahl ist eine reine Mengenbeziehung?", ["Produktivität", "Rentabilität", "Wirtschaftlichkeit", "Eigenkapitalquote"], "Produktivität setzt Mengen ins Verhältnis, z. B. Stück je Stunde.")]),
        L("w1-kosten", "Kosten und Deckungsbeitrag", [
          { h: "Fixe und variable Kosten", html: `<p><b>Fixkosten</b> fallen unabhängig von der Menge an (Miete, Gehälter, Abschreibung).<br><b>Variable Kosten</b> steigen mit der Menge (Material, Energie pro Stück).</p>` },
          { h: "Deckungsbeitrag", html: `<p class="ex">Stück-DB = Preis − variable Stückkosten<br>Gesamt-DB = Stück-DB · Menge<br>Gewinn = Gesamt-DB − Fixkosten</p><p>Ein Produkt mit positivem DB trägt zur Deckung der Fixkosten bei, selbst wenn es allein keinen Gewinn bringt.</p>` },
        ], ["db", "db", "breakEven",
          mc("Welche Kosten sind typischerweise fix?", ["Miete für die Halle", "Rohstoffe je Stück", "Verpackung je Stück", "Strom je Maschinenstunde"], "Die Miete fällt an, egal wie viel produziert wird."),
          mc("Ein Produkt hat einen Stück-DB von −2 €. Was bedeutet das?", ["Jedes verkaufte Stück erhöht den Verlust", "Das Produkt deckt seine Fixkosten nicht", "Das Produkt macht Verlust, trägt aber zu den Fixkosten bei", "Erst ab einer bestimmten Menge entsteht Gewinn"], "Negativer DB: Der Preis deckt nicht einmal die variablen Kosten."),
          "db", "breakEven"]),
        L("w1-bilanz", "Bilanz und Buchführung", [
          { h: "Die Bilanz", html: `<table class="mini"><tr><td><b>Aktiva</b><br>Wo ist das Geld?</td><td><b>Passiva</b><br>Woher kommt das Geld?</td></tr><tr><td>Anlagevermögen<br>Umlaufvermögen</td><td>Eigenkapital<br>Fremdkapital</td></tr></table><p>Beide Seiten sind immer gleich groß: Aktiva = Passiva.</p>` },
          { h: "Konten und Buchungssatz", html: `<p>Jeder Geschäftsvorfall wird <b>doppelt</b> gebucht: im Soll eines Kontos und im Haben eines anderen.</p><p class="ex">Buchungssatz: Soll-Konto <b>an</b> Haben-Konto<br>Rohstoffkauf auf Rechnung: Rohstoffe an Verbindlichkeiten</p><p>Aktivkonten nehmen im Soll zu, Passivkonten im Haben.</p>` },
          { h: "Kennzahlen aus der Bilanz", html: `<p><b>Eigenkapitalquote</b> = EK ÷ Gesamtkapital · 100 %</p><p>Rechnungswesen ist im Studium ein großer Block (Internes Rechnungswesen in Semester 3 laut Vollzeitplan).</p>` },
        ], ["bilanzSeite", "buchung", "bilanzSeite", "buchung", "ekQuote", "buchung", "bilanzSeite", "ekQuote"]),
        L("w1-vwl", "VWL-Grundlagen: Markt und Preis", [
          { h: "Angebot und Nachfrage", html: `<p>Steigt der Preis, sinkt meist die <b>Nachfrage</b> und steigt das <b>Angebot</b>.</p><p>Das <b>Marktgleichgewicht</b> liegt dort, wo Angebot = Nachfrage.</p>` },
          { h: "Wichtige Größen", html: `<table class="mini"><tr><td>BIP</td><td>Wert aller Waren und Dienstleistungen eines Landes in einem Jahr</td></tr><tr><td>Inflation</td><td>allgemeiner Anstieg des Preisniveaus</td></tr><tr><td>Leitzins</td><td>Zins der Zentralbank, beeinflusst Kredite und Inflation</td></tr></table>` },
        ], ["gleichgewicht", "inflation", "gleichgewicht",
          mc("Der Preis liegt über dem Gleichgewichtspreis. Was entsteht?", ["Ein Angebotsüberschuss", "Ein Nachfrageüberschuss", "Ein neues Gleichgewicht", "Eine Verschiebung der Angebotskurve"], "Zu hoher Preis: Anbieter wollen mehr verkaufen, als nachgefragt wird."),
          { t: "multi", q: "Welche Aussagen zum Bruttoinlandsprodukt (BIP) stimmen?", opts: ["Es misst die im Inland erzeugten Waren und Dienstleistungen", "Vorleistungen werden zusätzlich zu den Endprodukten addiert", "Ein Pendler aus Frankreich, der in Deutschland arbeitet, trägt zum deutschen BIP bei", "Das reale BIP ist um Preisänderungen bereinigt", "Unbezahlte Hausarbeit ist im BIP enthalten"], a: [0, 2, 3], sol: "BIP = Wert der <b>im Inland</b> erzeugten Endprodukte (Inlandsprinzip, daher zählt auch der Pendler); real = preisbereinigt.<br>Vorleistungen stecken schon in den Endprodukten, und unbezahlte Hausarbeit wird nicht erfasst." },
          "inflation"]),
      ],
    },
    {
      id: "w2", title: "Wirtschaftsinformatik-Grundlagen", desc: "Informationssysteme, Prozesse, ERP, IT-Sicherheit (Semester 1: 31071)", exam: true,
      lessons: [
        L("w2-was", "Was ist Wirtschaftsinformatik?", [
          { h: "Brücke zwischen zwei Welten", html: `<p>Die Wirtschaftsinformatik (WI) verbindet BWL und Informatik. Sie beschäftigt sich mit <b>Informationssystemen</b> in Unternehmen: wie man sie plant, entwickelt, einführt und nutzt.</p><p>Ein Informationssystem besteht aus <b>Menschen, Aufgaben und Technik</b>, nicht nur aus Software.</p>` },
          { h: "Daten, Information, Wissen", html: `<table class="mini"><tr><td><b>Zeichen</b></td><td>4, 2, €</td></tr><tr><td><b>Daten</b></td><td>„42 €“</td></tr><tr><td><b>Information</b></td><td>„Artikel 4711 kostet 42 €“ (Daten mit Bedeutung)</td></tr><tr><td><b>Wissen</b></td><td>„Bei 42 € sind wir teurer als die Konkurrenz, also Rabatt prüfen“ (vernetzte Information)</td></tr></table>` },
          { h: "Typische Aufgaben", html: `<ol><li>Geschäftsprozesse analysieren und verbessern</li><li>Software auswählen und einführen (z. B. ein ERP)</li><li>Daten modellieren und auswerten</li><li>IT-Projekte steuern</li></ol><p>Deine VARIO- und SQL-Erfahrung ist genau dieser Bereich, nur von der Anwenderseite.</p>` },
        ], [
          mc("Was gehört zu einem Informationssystem im Sinne der WI?", ["Menschen, Aufgaben und Technik zusammen", "Die Software mit ihrer Datenbank", "Hardware, Software und Netzwerk", "Die Daten und ihre Verarbeitungsregeln"], "Die WI betrachtet das soziotechnische System als Ganzes."),
          mc("„Lagerbestand Artikel 4711: 12 Stück“. Was ist das?", ["Information", "Nur Zeichen", "Wissen", "Ein Prozess"], "Daten mit Bedeutung und Kontext sind Information."),
          multi("Welche Aufgaben sind typisch für Wirtschaftsinformatiker?", ["Geschäftsprozesse analysieren und verbessern", "Netzwerkkabel im Büro verlegen und anschließen", "Maschinen in der Werkhalle mechanisch warten", "Datenmodelle für Anwendungen entwerfen", "Betriebssysteme und Compiler entwickeln"], [0, 3], "WI verbindet <b>Betrieb und IT</b>: Prozesse, ERP, Datenmodelle.<br>Mechanische Wartung ist Instandhaltung; Betriebssysteme und Compiler sind Kernthemen der (Kern-)Informatik.<br>Kabel verlegen ist Elektro- bzw. Netzwerktechnik."),
        ]),
        L("w2-prozesse", "Geschäftsprozesse", [
          { h: "Was ist ein Geschäftsprozess?", html: `<p>Eine Folge von Aktivitäten, die einen Wert für einen Kunden erzeugt, mit klarem Start und Ende.</p><p class="ex">Auftragsabwicklung: Auftrag eingehen → Verfügbarkeit prüfen → Fertigen → Versenden → Rechnung</p>` },
          { h: "Prozesse darstellen: BPMN", html: `<p><b>BPMN</b> (Business Process Model and Notation) ist der Standard für Prozessdiagramme:</p><table class="mini"><tr><td>○ Kreis</td><td>Ereignis (Start, Ende)</td></tr><tr><td>▭ Rechteck</td><td>Aufgabe / Aktivität</td></tr><tr><td>◇ Raute</td><td>Gateway (Verzweigung)</td></tr><tr><td>Bahnen</td><td>Wer macht es (Rolle, Abteilung)</td></tr></table>` },
          { h: "Prozesse verbessern", html: `<p>Typische Schwachstellen: Medienbrüche (Papier → abtippen), Wartezeiten, doppelte Datenerfassung, unklare Zuständigkeiten.</p><p>Hier setzt Digitalisierung an, z. B. mit einem ERP-System.</p>` },
        ], [
          mc("Welches BPMN-Symbol steht für eine Verzweigung (z. B. „Ware vorrätig?“)?", ["Raute (Gateway)", "Kreis (Ereignis)", "Rechteck (Aufgabe)", "Pfeil"], "Gateways verzweigen oder führen den Prozess zusammen."),
          mc("Was ist ein Medienbruch?", ["Daten wechseln das Medium, z. B. Papier wird abgetippt", "Daten werden in zwei Systemen getrennt gespeichert", "Ein Prozess wechselt die Abteilung", "Daten werden ohne Verschlüsselung übertragen"], "Medienbrüche kosten Zeit und erzeugen Fehler."),
          multi("Was gehört zu einem Geschäftsprozess?", ["Ein auslösendes Ereignis", "Eine Folge von Aktivitäten", "Ein Ergebnis mit Wert für einen (internen oder externen) Kunden", "Eine feste Zuordnung zu genau einer Abteilung", "Eine Abbildung in einem IT-System"], [0, 1, 2], "Ein Geschäftsprozess hat <b>Auslöser, Aktivitätenfolge und ein Ergebnis mit Kundenwert</b>.<br>Er läuft oft gerade <b>quer</b> durch mehrere Abteilungen und muss nicht IT-gestützt sein."),
          mc("Im BPMN-Diagramm zeigen „Bahnen“ (Lanes) …", ["wer eine Aufgabe ausführt", "wie lange eine Aufgabe dauert", "wie viel sie kostet", "welche Farbe sie hat"], "Lanes ordnen Aufgaben Rollen oder Abteilungen zu."),
        ]),
        L("w2-erp", "ERP und betriebliche Anwendungssysteme", [
          { h: "ERP-Systeme", html: `<p><b>Enterprise Resource Planning</b>: integrierte Software für alle Kernprozesse mit <b>einer gemeinsamen Datenbank</b>.</p><p>Typische Module: Einkauf, Lager, Produktion, Vertrieb, Finanzbuchhaltung, Personal.</p><p>Beispiele: SAP, Microsoft Dynamics, und für den Mittelstand z. B. VARIO, das du kennst.</p>` },
          { h: "Weitere Systeme", html: `<table class="mini"><tr><td><b>CRM</b></td><td>Kundenbeziehungen (Kontakte, Angebote, Service)</td></tr><tr><td><b>SCM</b></td><td>Lieferkette über Firmengrenzen</td></tr><tr><td><b>BI</b></td><td>Business Intelligence: Daten auswerten, Berichte, Dashboards</td></tr><tr><td><b>MES</b></td><td>Fertigung steuern und erfassen</td></tr></table>` },
          { h: "Integration", html: `<p>Der große Vorteil eines ERP: <b>Daten nur einmal erfassen</b>. Ein Kundenauftrag löst automatisch Materialbedarf, Fertigungsauftrag und Rechnung aus.</p><p>Herausforderungen: hohe Kosten, aufwendige Einführung, Anpassung der Prozesse.</p>` },
        ], [
          { t: "multi", q: "Welche Aussagen zu ERP-Systemen stimmen?", opts: ["Sie arbeiten mit einer gemeinsamen Datenbasis für die Kernprozesse", "Sie passen ohne Einstellungen in jeden Betrieb", "Typische Module sind Materialwirtschaft, Vertrieb und Finanzbuchhaltung", "Eine Buchung im Lager kann direkt in der Finanzbuchhaltung wirken", "Sie ersetzen Data Warehouses für historische Auswertungen"], a: [0, 2, 3], sol: "ERP = <b>integrierte</b> Software mit gemeinsamer Datenbasis; Buchungen wirken modulübergreifend.<br>Sie müssen per Customizing angepasst werden, und für historische, quellenübergreifende Analysen nutzt man meist zusätzlich ein Data Warehouse." },
          mc("Welches System dient vor allem der Pflege von Kundenbeziehungen?", ["CRM", "MES", "SCM", "Compiler"], "Customer Relationship Management."),
          mc("Ein Vertriebsleiter will monatliche Umsatz-Dashboards. Welcher Systemtyp passt?", ["Business Intelligence (BI)", "Customer Relationship Management (CRM)", "Enterprise Resource Planning (ERP)", "Supply Chain Management (SCM)"], "BI-Systeme werten Daten aus und stellen sie dar."),
          multi("Welche Module sind typisch für ein ERP-System?", ["Materialwirtschaft und Lager", "Finanzbuchhaltung", "3D-Konstruktion von Bauteilen (CAD)", "Bildbearbeitung", "Quellcodeverwaltung für Entwickler"], [0, 1], "ERP deckt die <b>betrieblichen Kernprozesse</b> ab: Material, Finanzen, Produktion, Vertrieb, Personal.<br>Bildbearbeitung und Quellcodeverwaltung sind eigene Werkzeuge.<br>CAD ist ein eigenes System, das oft per Schnittstelle an das ERP angebunden wird."),
        ]),
        L("w2-sicherheit", "IT-Sicherheit und Datenschutz", [
          { h: "Die drei Schutzziele", html: `<table class="mini"><tr><td><b>Vertraulichkeit</b></td><td>Nur Befugte sehen die Daten</td></tr><tr><td><b>Integrität</b></td><td>Daten sind korrekt und unverändert</td></tr><tr><td><b>Verfügbarkeit</b></td><td>Systeme und Daten sind nutzbar, wenn man sie braucht</td></tr></table>` },
          { h: "Typische Maßnahmen", html: `<ol><li>Rechte nach dem Minimalprinzip vergeben</li><li>Backups (und Wiederherstellung testen!)</li><li>Verschlüsselung</li><li>Zwei-Faktor-Anmeldung</li><li>Updates einspielen</li><li>Schulungen gegen Phishing</li></ol>` },
          { h: "Datenschutz (DSGVO)", html: `<p>Datenschutz schützt <b>Personen</b>, IT-Sicherheit schützt <b>Daten und Systeme</b>. Beides hängt zusammen.</p><p>Grundsätze der DSGVO: Rechtmäßigkeit, Zweckbindung, Datenminimierung, Speicherbegrenzung.</p>` },
        ], [
          mc("Ein Server fällt aus, niemand kann Aufträge erfassen. Welches Schutzziel ist verletzt?", ["Verfügbarkeit", "Vertraulichkeit", "Integrität", "Keines"], "Die Daten sind nicht nutzbar, wenn sie gebraucht werden."),
          mc("Jemand ändert unbemerkt Preise in der Datenbank. Welches Schutzziel ist verletzt?", ["Integrität", "Verfügbarkeit", "Vertraulichkeit", "Keines"], "Integrität: Daten müssen korrekt und unverändert sein."),
          mc("Was bedeutet das Minimalprinzip bei Zugriffsrechten?", ["Jeder bekommt nur die Rechte, die er für seine Aufgabe braucht", "Jeder bekommt die Rechte seiner gesamten Abteilung", "Rechte werden erst vergeben, wenn ein Fehler auftritt", "Leserechte für alle Daten, Schreibrechte nur für eigene"], "Weniger Rechte, weniger Schaden bei Fehlern oder Angriffen."),
          multi("Welche gehören zu den Grundsätzen der DSGVO (Art. 5)?", ["Zweckbindung", "Datenminimierung", "Speicherbegrenzung", "Rechenschaftspflicht", "Datensparsamkeit nur für Behörden, nicht für Unternehmen"], [0, 1, 2, 3], "Art. 5 DSGVO nennt u. a. <b>Zweckbindung, Datenminimierung, Speicherbegrenzung</b> und die <b>Rechenschaftspflicht</b> (man muss die Einhaltung nachweisen können).<br>Die Grundsätze gelten für Unternehmen genauso wie für Behörden."),
        ]),
        L("w2-projekte", "IT-Projekte und Informationsmanagement", [
          { h: "Projektmanagement", html: `<p>Ein Projekt ist einmalig, zeitlich begrenzt und hat ein klares Ziel.</p><p>Das <b>magische Dreieck</b>: Leistung, Zeit, Kosten. Ändert man eines, beeinflusst das die anderen.</p>` },
          { h: "Klassisch vs. agil", html: `<table class="mini"><tr><td><b>Wasserfall</b></td><td>Phasen nacheinander: Analyse, Entwurf, Umsetzung, Test, Einführung. Gut bei festen Anforderungen.</td></tr><tr><td><b>Agil (z. B. Scrum)</b></td><td>Kurze Zyklen (Sprints), laufendes Feedback. Gut bei unsicheren Anforderungen.</td></tr></table><p>Deine App-Projekte laufen übrigens agil: kleine Schritte, testen, anpassen.</p>` },
          { h: "Informationsmanagement", html: `<p>Plant und steuert den Einsatz von Information und IT im Unternehmen: Welche Systeme brauchen wir? Was kosten sie? Wie passen sie zur Strategie?</p><p>Eigenes Modul im Studium (31771, laut Vollzeitplan Semester 5).</p>` },
        ], [
          { t: "multi", q: "Was gehört zum magischen Dreieck des Projektmanagements?", opts: ["Leistung bzw. Qualität", "Kosten", "Zeit", "Risiko", "Kundenzufriedenheit"], a: [0, 1, 2], sol: "Das magische Dreieck: <b>Leistung (Qualität/Umfang), Kosten, Zeit</b>. Ändert sich eine Größe, sind die anderen betroffen.<br>Risiko und Kundenzufriedenheit sind wichtig, gehören aber nicht zu den drei Ecken." },
          mc("Die Anforderungen an eine App ändern sich oft. Welches Vorgehen passt eher?", ["Agil, in kurzen Zyklen mit Feedback", "Wasserfall mit festem Plan für 2 Jahre", "Gar nicht planen", "Erst nach Fertigstellung testen"], "Agile Methoden sind für veränderliche Anforderungen gemacht."),
          mc("Was ist ein Sprint in Scrum?", ["Ein kurzer, fester Entwicklungszyklus", "Die Planungsphase vor dem Projektstart", "Ein tägliches 15-Minuten-Treffen", "Die Liste aller offenen Anforderungen"], "Sprints dauern meist 1–4 Wochen und liefern ein nutzbares Teilergebnis."),
        ]),
      ],
    },
  ];

  window.CW_AREAS.push({ id: "wi", title: "BWL und Wirtschaftsinformatik", short: "BWL/WI", icon: "brief", desc: "Grundbegriffe für Semester 1 (Module 31001 und 31071)", units, gen: G });
})();
