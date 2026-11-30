// Codewerk – Studienbegleiter: Vollzeit-Studienplan, Fristen, Probestudium
// Studienplan: fernuni-hagen.de/wirtschaftswissenschaft/studium/bsc-winf.shtml (Stand 30.11.2026)
// Fristen und Probestudium-Regel: aus Nicos Unterlagen „App-Grundlage Studienvorbereitung“ (Stand 30.11.2026)
window.CW_STUDY = {
  start: "2027-04-01",
  totalEcts: 180,
  modules: [
    { id: "31071", name: "Einführung in die Wirtschaftsinformatik", sem: 1, ects: 10 },
    { id: "31001", name: "Einführung in die Wirtschaftswissenschaft", sem: 1, ects: 10 },
    { id: "31101", name: "Grundlagen der Wirtschaftsmathematik und Statistik", sem: 1, ects: 10 },
    { id: "65001", name: "Grundlagen der Informatik 1", sem: 2, ects: 10 },
    { id: "61411", name: "Algorithmische Mathematik", sem: 2, ects: 10 },
    { id: "31171", name: "Überfachliche Kompetenzen (oder Wahlpflichtmodul)", sem: 2, ects: 10 },
    { id: "65002", name: "Grundlagen der Informatik 2", sem: 3, ects: 10 },
    { id: "31031", name: "Internes Rechnungswesen und funktionale Steuerung", sem: 3, ects: 10 },
    { id: "WP1", name: "1. Wahlpflichtmodul", sem: 3, ects: 10, editable: true },
    { id: "31751", name: "Modellierung betrieblicher Informationssysteme", sem: 4, ects: 10 },
    { id: "31951", name: "Digitale Transformation", sem: 4, ects: 10 },
    { id: "64111", name: "Betriebliche Informationssysteme", sem: 4, ects: 10 },
    { id: "31771", name: "Informationsmanagement", sem: 5, ects: 10 },
    { id: "WP2", name: "2. Wahlpflichtmodul", sem: 5, ects: 10, editable: true },
    { id: "SEM", name: "Pflichtseminar", sem: 5, ects: 10 },
    { id: "31121", name: "Mikro- und Makroökonomik in der Wirtschaftsinformatik", sem: 6, ects: 10 },
    { id: "WP3", name: "3. Wahlpflichtmodul", sem: 6, ects: 10, editable: true },
    { id: "BA", name: "Bachelorarbeit", sem: 6, ects: 10 },
  ],
  statuses: [
    ["geplant", "Geplant"],
    ["belegt", "Belegt"],
    ["ea", "Einsendearbeiten bestanden"],
    ["angemeldet", "Klausur angemeldet"],
    ["bestanden", "Bestanden"],
  ],
  deadlines: [
    { date: "2026-11-30", title: "Bewerbungsfrist Aufstiegsstipendium" },
    { date: "2026-12-01", to: "2027-01-31", title: "Einschreibung Sommersemester 2027" },
    { date: "2027-02-15", to: "2027-03-13", title: "Auswahlgespräche Aufstiegsstipendium (voraussichtlich)" },
    { date: "2027-03-31", title: "Letzter Tag für die Modulbelegung" },
    { date: "2027-04-01", title: "Semesterstart Sommersemester 2027" },
    { date: "2027-04-15", title: "Gebührenbescheid erwartet (April/Mai, 2 Wochen Zahlungsfrist)" },
    { date: "2027-04-30", title: "Entscheidung Aufstiegsstipendium (voraussichtlich Ende April)" },
  ],
  probe: { a: { ects: 40, sem: 4 }, b: { ects: 60, sem: 6 } },
};
