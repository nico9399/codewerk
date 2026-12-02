// Codewerk – Zusatzaufgaben für Lektionen mit wenigen Übungen (Stand 02.12.2026)
(function () {
  const mc = (q, opts, sol) => ({ t: "mc", q, opts, a: 0, sol });
  const multi = (q, opts, a, sol) => ({ t: "multi", q, opts, a, sol });
  const byId = {};
  for (const a of window.CW_AREAS) for (const u of a.units) for (const l of u.lessons || []) byId[l.id] = l;
  const add = (id, items) => { if (byId[id]) byId[id].ex.push(...items); };

  add("w3-wissen", [
    mc("Ein erfahrener Monteur weiß aus dem Bauch heraus, wie man eine Maschine richtig einstellt, kann es aber kaum aufschreiben. Was für Wissen ist das?", ["Implizites Wissen", "Explizites Wissen", "Codiertes Wissen", "Datenwissen"], "Implizit = an die Person gebunden, schwer in Worte zu fassen. Ziel des Wissensmanagements ist oft, Teile davon explizit zu machen (z. B. Video, Checkliste, Mentoring)."),
    mc("Welche Maßnahme hilft am ehesten, implizites Wissen weiterzugeben?", ["Erfahrene und neue Mitarbeiter arbeiten eine Zeit lang zusammen", "Ein neues Logo", "Mehr Speicherplatz auf dem Server", "Alle Dokumente löschen"], "Implizites Wissen wird vor allem durch gemeinsames Tun, Beobachten und Nachfragen weitergegeben."),
  ]);
  add("w4-integration", [
    mc("Was ist der Hauptvorteil einer gemeinsamen Datenbasis für Einkauf, Lager und Buchhaltung?", ["Daten werden einmal erfasst und sind überall gleich aktuell", "Jede Abteilung kann ihre eigenen Zahlen pflegen", "Man braucht keine Zugriffsrechte mehr", "Die Software wird kostenlos"], "Datenintegration vermeidet doppelte Erfassung und widersprüchliche Bestände."),
    mc("Ein Auftrag im Vertrieb löst automatisch eine Reservierung im Lager und einen Produktionsauftrag aus. Welche Integration ist das?", ["Funktions- und Prozessintegration", "Gar keine", "Nur Hardware-Integration", "Medienbruch"], "Mehrere Funktionen sind über einen durchgängigen Prozess automatisch verbunden."),
  ]);
  add("w4-architektur", [
    mc("Welche Aufgabe hat Middleware?", ["Sie verbindet verschiedene Anwendungen, damit sie Daten austauschen können", "Sie ist das Betriebssystem eines Handys", "Sie ersetzt die Datenbank", "Sie druckt Rechnungen"], "Middleware sitzt „in der Mitte“ zwischen Anwendungen und übernimmt Kommunikation und Übersetzung."),
  ]);
  add("w4-software", [
    mc("Ein Unternehmen hat sehr spezielle Abläufe, die ein Wettbewerbsvorteil sind. Was spricht eher für Individualsoftware?", ["Die Software passt genau zu den besonderen Abläufen", "Sie ist immer billiger", "Sie ist sofort verfügbar", "Es gibt automatisch Updates vom Hersteller"], "Standardsoftware zwingt oft zur Anpassung der Prozesse. Bei echten Alleinstellungsmerkmalen kann eigene Software sinnvoll sein, trotz höherer Kosten."),
    mc("Was bezeichnet Customizing bei Standardsoftware?", ["Anpassen der Software über Einstellungen, ohne den Programmcode zu ändern", "Neuschreiben der Software", "Kündigen des Wartungsvertrags", "Kauf neuer Hardware"], "Über Parameter und Tabellen wird die Standardsoftware an das Unternehmen angepasst."),
  ]);
  add("w5-grund", [
    mc("Ein Modell eines Bestellprozesses lässt aus, welche Farbe das Formular hat. Ist das ein Fehler?", ["Nein, Modelle lassen bewusst Unwichtiges weg (Abstraktion)", "Ja, ein Modell muss alles enthalten", "Ja, Farben sind Pflicht in BPMN", "Nein, weil Modelle nie stimmen"], "Ein Modell bildet nur ab, was für seinen Zweck nötig ist."),
  ]);
  add("w6-wert", [
    mc("Wo in Porters Wertkette ordnet man ein CRM-System vor allem ein?", ["Marketing und Vertrieb sowie Kundendienst", "Eingangslogistik", "Personalwirtschaft", "Unternehmensinfrastruktur"], "CRM unterstützt Kundenbeziehungen: Vertrieb, Marketing, Service."),
    mc("Eine Plattform bringt Fahrer und Fahrgäste direkt zusammen und verdient an jeder Vermittlung. Was ist das?", ["Ein plattformbasiertes digitales Geschäftsmodell", "Klassische Eigenfertigung", "Ein ERP-Modul", "Ein Leitungssystem"], "Plattformen schaffen Wert, indem sie zwei Marktseiten verbinden (Netzwerkeffekte)."),
  ]);
  add("w6-city", [
    mc("Bürger können einen Umzug online melden, ohne ins Amt zu gehen. Welcher Begriff passt?", ["E-Government", "FinTech", "Industrie 4.0", "Outsourcing"], "E-Government = elektronische Verwaltungsleistungen."),
    mc("Sensoren in Mülltonnen melden den Füllstand, die Müllabfuhr fährt nur volle Tonnen an. Was ist der Hauptnutzen?", ["Weniger Fahrten und Kosten durch datenbasierte Steuerung", "Mehr Müll", "Keine Datenverarbeitung nötig", "Höhere Gebühren für alle"], "Typisches Smart-City-Beispiel: IoT-Daten steuern einen kommunalen Dienst effizienter."),
  ]);
  add("w6-akzeptanz", [
    mc("Ein Krankenhaus führt ein neues Dokumentationssystem ein. Was erhöht laut TAM am ehesten die Akzeptanz?", ["Ein spürbarer Nutzen im Alltag und eine einfache Bedienung", "Ein besonders komplexes Menü", "Pflichtnutzung ohne Schulung", "Möglichst viele Pflichtfelder"], "Wahrgenommene Nützlichkeit und Benutzerfreundlichkeit sind die Kernfaktoren."),
    mc("Mitarbeiter umgehen ein neues System mit eigenen Excel-Listen. Was ist der sinnvollste erste Schritt?", ["Herausfinden, warum, und das System oder die Abläufe anpassen", "Excel verbieten und nichts ändern", "Das System sofort abschalten", "Die Mitarbeiter ignorieren"], "Umgehungslösungen zeigen meist echte Lücken. Soziotechnisch gedacht: Technik und Arbeit gemeinsam verbessern."),
  ]);
  add("w7-strategie", [
    mc("Wer ist in vielen Unternehmen auf Leitungsebene für die IT verantwortlich?", ["Der CIO (Chief Information Officer)", "Der Hausmeister", "Der Datenschutzbeauftragte allein", "Jeder Mitarbeiter selbst"], "Der CIO verantwortet IT-Strategie und Informationsmanagement."),
    mc("Ein Unternehmen will in neue Märkte expandieren, aber die IT plant nur Kostensenkung. Was fehlt?", ["Business-IT-Alignment", "Ein neues Logo", "Mehr Server", "Ein Firewall-Update"], "IT-Strategie und Geschäftsstrategie müssen aufeinander abgestimmt sein."),
  ]);
  add("w7-architektur", [
    mc("Was ist TOGAF?", ["Ein Rahmenwerk zur Entwicklung von Unternehmensarchitekturen", "Eine Programmiersprache", "Ein Virenscanner", "Ein Bilanzierungsgesetz"], "TOGAF (The Open Group Architecture Framework) beschreibt ein Vorgehen zur Architekturentwicklung."),
    mc("Welche Ebene beschreibt Server, Netze und Plattformen?", ["Technologiearchitektur", "Geschäftsarchitektur", "Datenarchitektur", "Prozessarchitektur"], "Die technische Basis gehört zur Technologieebene."),
  ]);
  add("w8-grund", [
    mc("Was gehört in die Einleitung einer Seminararbeit?", ["Problem, Forschungsfrage, Ziel und Vorgehen", "Die ausführlichen Ergebnisse", "Das Literaturverzeichnis", "Nur ein Zitat"], "Die Einleitung führt hin und gibt einen Fahrplan. Ergebnisse stehen im Hauptteil."),
  ]);
  add("w8-quellen", [
    mc("Wann setzt man ein direktes (wörtliches) Zitat ein?", ["Wenn der genaue Wortlaut wichtig ist, z. B. eine Definition", "Möglichst oft, um Seiten zu füllen", "Nie", "Nur bei Internetquellen"], "Direkte Zitate sparsam einsetzen. Meist ist eine eigene Formulierung mit Quelle besser."),
  ]);
  add("v6-ziele", [
    mc("Die Arbeitslosigkeit sinkt stark, gleichzeitig steigen Löhne und Preise. Welche Ziele stehen hier im Konflikt?", ["Hoher Beschäftigungsstand und Preisniveaustabilität", "Wachstum und Beschäftigung", "Außenwirtschaft und Umweltschutz", "Keine"], "Klassischer Zielkonflikt (Phillips-Kurve): Hohe Beschäftigung kann die Inflation antreiben."),
  ]);
  add("v6-geldpol", [
    mc("Was passiert typischerweise mit Krediten, wenn die EZB die Leitzinsen senkt?", ["Sie werden billiger, Investitionen und Konsum werden angeregt", "Sie werden teurer", "Sie werden verboten", "Nichts"], "Niedrigere Leitzinsen geben die Banken weitgehend an ihre Kunden weiter."),
  ]);
  add("v6-fiskal", [
    mc("Welche Maßnahme ist expansive Fiskalpolitik?", ["Der Staat senkt die Einkommensteuer, um die Nachfrage zu stärken", "Die EZB senkt den Leitzins", "Der Staat kürzt die Ausgaben", "Die Banken erhöhen die Zinsen"], "Fiskalpolitik = Staatseinnahmen und -ausgaben. Expansiv = Nachfrage anschieben."),
    mc("Warum wirkt Fiskalpolitik oft verzögert?", ["Erkennen, Beschließen und Umsetzen brauchen Zeit", "Weil der Staat kein Geld hat", "Weil sie nur im Ausland wirkt", "Sie wirkt immer sofort"], "Zwischen Problem, Gesetz und Wirkung vergehen oft Monate. Im schlimmsten Fall wirkt die Maßnahme erst, wenn der Aufschwung schon da ist."),
  ]);
  add("b1-organisation", [
    mc("Welcher Vorteil gehört typisch zum Einliniensystem?", ["Klare Zuständigkeiten und eindeutige Weisungswege", "Sehr kurze Dienstwege quer durchs Unternehmen", "Viele Fachvorgesetzte für jeden", "Keine Hierarchie"], "Jeder hat genau einen Vorgesetzten. Nachteil: lange Dienstwege."),
    mc("Eine Chefin bezieht ihr Team in Entscheidungen ein, entscheidet aber am Ende selbst. Welcher Stil liegt am nächsten?", ["Kooperativ", "Autoritär", "Laissez-faire", "Patriarchalisch ohne Mitsprache"], "Beteiligung bei gleichzeitiger Verantwortung der Führungskraft ist typisch kooperativ."),
  ]);
})();
