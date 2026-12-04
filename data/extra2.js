// Codewerk – Zusatzaufgaben für Lektionen mit wenigen Übungen (Stand 02.12.2026)
(function () {
  const mc = (q, opts, sol) => ({ t: "mc", q, opts, a: 0, sol });
  const multi = (q, opts, a, sol) => ({ t: "multi", q, opts, a, sol });
  const byId = {};
  for (const a of window.CW_AREAS) for (const u of a.units) for (const l of u.lessons || []) byId[l.id] = l;
  const add = (id, items) => { if (byId[id]) byId[id].ex.push(...items); };

  add("w3-wissen", [
    mc("Ein erfahrener Monteur weiß aus dem Bauch heraus, wie man eine Maschine richtig einstellt, kann es aber kaum aufschreiben. Was für Wissen ist das?", ["Implizites Wissen", "Explizites Wissen", "Codiertes Wissen", "Datenwissen"], "Implizit = an die Person gebunden, schwer in Worte zu fassen. Ziel des Wissensmanagements ist oft, Teile davon explizit zu machen (z. B. Video, Checkliste, Mentoring)."),
    mc("Welche Maßnahme hilft am ehesten, implizites Wissen weiterzugeben?", ["Erfahrene und neue Mitarbeiter arbeiten eine Zeit lang zusammen", "Die Arbeitsschritte in einer Wissensdatenbank erfassen", "Ein Dokumentenmanagementsystem einführen", "Eine Prämie für ausgefüllte Formulare zahlen"], "Implizites Wissen wird vor allem durch gemeinsames Tun, Beobachten und Nachfragen weitergegeben."),
  ]);
  add("w4-integration", [
    mc("Was ist der Hauptvorteil einer gemeinsamen Datenbasis für Einkauf, Lager und Buchhaltung?", ["Daten werden einmal erfasst und sind überall gleich aktuell", "Jede Abteilung kann ihre Zahlen unabhängig von den anderen pflegen", "Zugriffsrechte für einzelne Abteilungen werden überflüssig", "Für Auswertungen braucht man kein BI-System mehr"], "Datenintegration vermeidet doppelte Erfassung und widersprüchliche Bestände."),
    mc("Ein Auftrag im Vertrieb löst automatisch eine Reservierung im Lager und einen Produktionsauftrag aus. Welche Integration ist das?", ["Funktions- und Prozessintegration", "Datenintegration ohne Prozessbezug", "Vertikale Integration", "Methodenintegration"], "Mehrere Funktionen sind über einen durchgängigen Prozess automatisch verbunden."),
  ]);
  add("w4-architektur", [
    mc("Welche Aufgabe hat Middleware?", ["Sie verbindet Anwendungen, damit sie Daten austauschen können", "Sie ersetzt die einzelnen Datenbanken der Anwendungen", "Sie steuert die Hardware und das Betriebssystem der Server", "Sie überwacht Anwendungen auf Schadsoftware"], "Middleware sitzt „in der Mitte“ zwischen Anwendungen und übernimmt Kommunikation und Übersetzung."),
  ]);
  add("w4-software", [
    mc("Ein Unternehmen hat sehr spezielle Abläufe, die ein Wettbewerbsvorteil sind. Was spricht eher für Individualsoftware?", ["Die Software passt genau zu den besonderen Abläufen", "Sie ist meist billiger als Standardsoftware", "Sie ist sofort einsatzbereit", "Der Hersteller liefert regelmäßige Updates"], "Standardsoftware zwingt oft zur Anpassung der Prozesse. Bei echten Alleinstellungsmerkmalen kann eigene Software sinnvoll sein, trotz höherer Kosten."),
    { t: "multi", q: "Welche Aussagen zu Customizing bei Standardsoftware stimmen?", opts: ["Man passt die Software über Einstellungen an", "Man schreibt dafür eigene Programmteile in den Quellcode", "Beispiele sind Nummernkreise, Steuerschlüssel oder Belegarten", "Gutes Customizing hält spätere Updates einfacher", "Customizing heißt, Altdaten in das neue System zu übertragen"], a: [0, 2, 3], sol: "Customizing = Anpassen über <b>Einstellungen</b> (Parameter, Tabellen) ohne Codeänderung; das erhält die Updatefähigkeit.<br>Eigene Programmteile sind Erweiterungen bzw. Modifikationen; Altdaten übertragen heißt Datenmigration." },
  ]);
  add("w5-grund", [
    mc("Ein Modell eines Bestellprozesses lässt aus, welche Farbe das Formular hat. Ist das ein Fehler?", ["Nein, Modelle lassen bewusst Unwichtiges weg (Abstraktion)", "Ja, ein Modell soll die Wirklichkeit möglichst genau abbilden", "Ja, BPMN verlangt Angaben zur Gestaltung von Formularen", "Nein, weil Formulare in Prozessmodellen nicht vorkommen dürfen"], "Ein Modell bildet nur ab, was für seinen Zweck nötig ist."),
  ]);
  add("w6-wert", [
    mc("Wo in Porters Wertkette ordnet man ein CRM-System vor allem ein?", ["Marketing und Vertrieb sowie Kundendienst", "Ausgangslogistik und Kundendienst", "Beschaffung und Personalwirtschaft", "Unternehmensinfrastruktur und Controlling"], "CRM unterstützt Kundenbeziehungen: Vertrieb, Marketing, Service."),
    mc("Eine Plattform bringt Fahrer und Fahrgäste direkt zusammen und verdient an jeder Vermittlung. Was ist das?", ["Ein plattformbasiertes digitales Geschäftsmodell", "Ein Pay-per-Use-Modell eines Fahrzeugherstellers", "Ein Freemium-Modell mit Zusatzleistungen", "Ein klassischer Zwischenhandel"], "Plattformen schaffen Wert, indem sie zwei Marktseiten verbinden (Netzwerkeffekte)."),
  ]);
  add("w6-city", [
    mc("Bürger können einen Umzug online melden, ohne ins Amt zu gehen. Welcher Begriff passt?", ["E-Government", "FinTech", "Industrie 4.0", "Outsourcing"], "E-Government = elektronische Verwaltungsleistungen."),
    mc("Sensoren in Mülltonnen melden den Füllstand, die Müllabfuhr fährt nur volle Tonnen an. Was ist der Hauptnutzen?", ["Weniger Fahrten und Kosten durch datenbasierte Steuerung", "Mehr Mülltrennung durch Rückmeldung an die Bürger", "Höhere Gebühren für volle Tonnen als Anreiz", "Weniger Datenschutzprobleme bei der Abfuhr"], "Typisches Smart-City-Beispiel: IoT-Daten steuern einen kommunalen Dienst effizienter."),
  ]);
  add("w6-akzeptanz", [
    mc("Ein Krankenhaus führt ein neues Dokumentationssystem ein. Was erhöht laut TAM am ehesten die Akzeptanz?", ["Ein spürbarer Nutzen im Alltag und eine einfache Bedienung", "Eine Pflicht zur Nutzung mit Kontrolle durch Vorgesetzte", "Viele Funktionen, damit auch Sonderfälle abgedeckt sind", "Eine Einführung am selben Tag in allen Stationen"], "Wahrgenommene Nützlichkeit und Benutzerfreundlichkeit sind die Kernfaktoren."),
    mc("Mitarbeiter umgehen ein neues System mit eigenen Excel-Listen. Was ist der sinnvollste erste Schritt?", ["Herausfinden warum, und das System oder die Abläufe anpassen", "Excel-Listen verbieten und die Nutzung kontrollieren", "Zusätzliche Schulungen zur Bedienung ansetzen", "Die Excel-Listen per Schnittstelle importieren"], "Umgehungslösungen zeigen meist echte Lücken. Soziotechnisch gedacht: Technik und Arbeit gemeinsam verbessern."),
  ]);
  add("w7-strategie", [
    mc("Wer ist in vielen Unternehmen auf Leitungsebene für die IT verantwortlich?", ["Der CIO (Chief Information Officer)", "Der CTO (Chief Technology Officer)", "Der Datenschutzbeauftragte", "Der CFO (Chief Financial Officer)"], "Der CIO verantwortet IT-Strategie und Informationsmanagement."),
    mc("Ein Unternehmen will in neue Märkte expandieren, aber die IT plant nur Kostensenkung. Was fehlt?", ["Business-IT-Alignment", "Ein neues Logo", "Mehr Server", "Ein Firewall-Update"], "IT-Strategie und Geschäftsstrategie müssen aufeinander abgestimmt sein."),
  ]);
  add("w7-architektur", [
    mc("Was ist TOGAF?", ["Ein Rahmenwerk zur Entwicklung von Unternehmensarchitekturen", "Ein Rahmenwerk für das IT-Service-Management", "Ein Standard für die Prüfung von IT-Kontrollen", "Eine Notation zur Modellierung von Geschäftsprozessen"], "TOGAF (The Open Group Architecture Framework) beschreibt ein Vorgehen zur Architekturentwicklung."),
    mc("Welche Ebene beschreibt Server, Netze und Plattformen?", ["Technologiearchitektur", "Geschäftsarchitektur", "Datenarchitektur", "Prozessarchitektur"], "Die technische Basis gehört zur Technologieebene."),
  ]);
  add("w8-grund", [
    { t: "multi", q: "Was gehört in die Einleitung einer Seminararbeit?", opts: ["Problemstellung und Relevanz", "Forschungsfrage und Zielsetzung", "Eine ausführliche Diskussion aller Ergebnisse", "Die zentralen Ergebnisse mit Zahlen", "Deine persönliche Meinung zum Thema"], a: [0, 1], sol: "Die Einleitung führt hin: <b>Problem, Frage, Ziel, Vorgehen</b>.<br>Ergebnisse gehören in Hauptteil und Fazit, persönliche Meinungen nicht in eine wissenschaftliche Arbeit (begründete Bewertungen schon).<br>Falsch: Die Diskussion gehört in den Hauptteil bzw. das Fazit." },
  ]);
  add("w8-quellen", [
    mc("Wann setzt man ein direktes (wörtliches) Zitat ein?", ["Wenn der genaue Wortlaut wichtig ist, z. B. bei einer Definition", "Wenn man eine Quelle zum ersten Mal im Text verwendet", "Wenn man den Gedanken nicht selbst formulieren möchte", "Bei Internetquellen, weil diese sich später ändern können"], "Direkte Zitate sparsam einsetzen. Meist ist eine eigene Formulierung mit Quelle besser."),
  ]);
  add("v6-ziele", [
    mc("Die Arbeitslosigkeit sinkt stark, gleichzeitig steigen Löhne und Preise. Welche Ziele stehen hier im Konflikt?", ["Hoher Beschäftigungsstand und Preisniveaustabilität", "Wirtschaftswachstum und hoher Beschäftigungsstand", "Außenwirtschaftliches Gleichgewicht und Wachstum", "Preisniveaustabilität und Wirtschaftswachstum"], "Klassischer Zielkonflikt (Phillips-Kurve): Hohe Beschäftigung kann die Inflation antreiben."),
  ]);
  add("v6-geldpol", [
    mc("Was passiert typischerweise mit Krediten, wenn die EZB die Leitzinsen senkt?", ["Sie werden billiger, Investitionen und Konsum werden angeregt", "Sie werden teurer, weil Banken weniger Geld leihen", "Sie werden billiger, aber nur für Staaten, nicht für Firmen", "Die Kreditzinsen ändern sich erst nach mehreren Jahren"], "Niedrigere Leitzinsen geben die Banken weitgehend an ihre Kunden weiter."),
  ]);
  add("v6-fiskal", [
    mc("Welche Maßnahme ist expansive Fiskalpolitik?", ["Der Staat senkt die Einkommensteuer, um die Nachfrage zu stärken", "Die EZB senkt den Leitzins, um Kredite zu verbilligen", "Der Staat kürzt Ausgaben, um die Schulden zu senken", "Die EZB kauft Staatsanleihen am Markt auf"], "Fiskalpolitik = Staatseinnahmen und -ausgaben. Expansiv = Nachfrage anschieben."),
    mc("Warum wirkt Fiskalpolitik oft verzögert?", ["Erkennen, Beschließen und Umsetzen brauchen Zeit", "Sie wirkt nur über die Zinsen und damit langsam", "Sie muss erst von der Zentralbank genehmigt werden", "Steuersenkungen wirken erst mit der Steuererklärung im Folgejahr"], "Zwischen Problem, Gesetz und Wirkung vergehen oft Monate. Im schlimmsten Fall wirkt die Maßnahme erst, wenn der Aufschwung schon da ist."),
  ]);
  add("b1-organisation", [
    mc("Welcher Vorteil gehört typisch zum Einliniensystem?", ["Klare Zuständigkeiten und eindeutige Weisungswege", "Sehr kurze Dienstwege quer durchs Unternehmen", "Spezialisierte Fachvorgesetzte für jede Frage", "Flache Hierarchie ohne Instanzen"], "Jeder hat genau einen Vorgesetzten. Nachteil: lange Dienstwege."),
    mc("Eine Chefin bezieht ihr Team in Entscheidungen ein, entscheidet aber am Ende selbst. Welcher Stil liegt am nächsten?", ["Kooperativ", "Autoritär", "Laissez-faire", "Patriarchalisch ohne Mitsprache"], "Beteiligung bei gleichzeitiger Verantwortung der Führungskraft ist typisch kooperativ."),
  ]);
})();
