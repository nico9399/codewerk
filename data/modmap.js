// Codewerk – Zuordnung der Inhalte zu FernUni-Modulen (nach den öffentlichen Modulbeschreibungen, Stand 01.12.2026).
// Einheiten-Nummern nur, wo die Modulseite sie nennt. Ohne Gewähr: mit den Studienheften abgleichen.
(function () {
  const UNIT = {
    m1: "Schulmathe, Basis für 31101", m2: "Schulmathe, Basis für 31101", m3: "Schulmathe, Basis für 31101",
    m4: "31101 · Einheit 2 (Differentialrechnung)", m5: "31101 · Statistikteil (deskriptiv); 65001 (Zahlensysteme)",
    m6: "31101 · Einheiten 1, 3, 4, 5 und Statistikteil", m7: "31101 · Statistikteil (Wahrscheinlichkeit, Inferenz); 61411 (Kombinatorik)",
    m8: "31101 · Einheiten 3–5",
    k1: "31071 · Einheit 3 (KI-Grundlagen)", k2: "31071 · Einheit 3 (Prompting)", k3: "31071 · Einheit 3",
    w1: "31001", w2: "31071 · Einheiten 1–4", w3: "31071 · Einheiten 2–5, 7", w4: "64111",
    c1: "65001 (imperative Programmierung in C#)", c2: "65001", c3: "65001", c4: "65002 (Objektorientierung)", c5: "65002 (Rekursion, Algorithmen)", c6: "65001/65002", c7: "65002 (endliche Automaten)", c8: "65002 (dynamische Programmierung)", c9: "65001 (imperative Programmierung: Code lesen und Fehler finden)",
    t1: "65001 (Daten und Codierung)", t2: "65001 (Schaltnetze, Schaltwerke)", t3: "65001 (Rechner, Netze, Algorithmusbegriff)",
    a1: "61411 (Diskrete Mathematik)", a2: "61411 (Graphen)", a3: "61411 (Numerik und Optimierung)",
    s1: "63017 (Sicherheit im Internet I)", s2: "65002 (Kryptographie) · 63017", s3: "63017 (Sicherheit im Internet I)",
    v1: "31001 · Einheit 5 (VWL I: Grundbegriffe & Mikroökonomik)", v2: "31001 · Einheit 5 (VWL I: Mikroökonomik); 31121 · Einheit 1 (Mikroökonomik)",
    v3: "31001 · Einheit 5 (VWL I: Mikroökonomik); 31121 · Einheit 1 (Monopol, Informationsasymmetrien)",
    v4: "31001 · Einheit 6 (VWL II: Makroökonomik)", v5: "31001 · Einheit 6 (VWL II: Makroökonomik); 31121 · Einheit 2 (Makroökonomik)",
    v6: "31001 · Einheit 7 (VWL III: Wirtschaftspolitik); 31121 · Einheit 2 (Geldpolitik)",
    v7: "31121 · Einheit 1 (Mikroökonomik) und Einheit 2 (Makroökonomik)",
    b1: "31001 · Einheiten 1 und 2 (BWL: Grundlagen und Leistungsprozess); 31031 · Einheiten 3 und 4 (Produktion, Marketing)",
    b2: "31001 · Einheiten 3 und 4 (Investition und Finanzierung, Rechnungswesen)",
    b3: "31031 · Einheiten 1 und 2 (Kosten- und Leistungsrechnung)",
    b4: "31031 · Einheit 3 (Produktion und Logistik) und Einheit 4 (Marketing)",
    w5: "31751 (ER-Modell und BPMN)", w6: "31951 · Einheiten 1, 2, 3, 4 und 5", w7: "31771 · Einheiten 1 bis 6", w8: "Pflichtseminar und Bachelorarbeit (Semester 5 und 6)",
    mk: "31101 · Klausurtraining (Einheiten 1, 2 und Statistikteil)", bk: "31001 · Klausurtraining (BWL und VWL)", wk: "31071 · Klausurtraining",
    d1: "63017 (SQL)", d2: "63017 (ER-Modell, Normalisierung) · 31071 · Einheit 6", d3: "63017 (relationale Algebra)",
  };
  const LESSON = {
    "m6-folgen": "31101 · Einheit 1", "m6-rente": "31101 · Einheit 1", "m6-integral": "31101 · Einheit 4",
    "m6-mehrvar": "31101 · Einheit 3", "m6-matrix": "31101 · Einheit 5", "m6-wkeit": "31101 · Statistikteil",
    "m8-lgs": "31101 · Einheit 5", "m8-vektor": "31101 · Einheit 5", "m8-inverse": "31101 · Einheit 5", "m8-lp": "31101 · Einheit 5",
    "m8-uneig": "31101 · Einheit 4", "m8-lagrange": "31101 · Einheit 3",
    "w2-was": "31071 · Einheit 1", "w2-prozesse": "31071 · Einheit 2", "w2-erp": "31071 · Einheit 4", "w2-projekte": "31071 · Einheit 3",
    "w3-im": "31071 · Einheit 2", "w3-controlling": "31071 · Einheit 2", "w3-anwendung": "31071 · Einheit 4",
    "w3-bi": "31071 · Einheit 5", "w3-wissen": "31071 · Einheit 5", "w3-aufwand": "31071 · Einheit 7",
  };

  // Erklärung zum Modulbezug: aus „31101 · Einheit 2 (…)“ wird ein lesbarer Text mit Modulname und Semester.
  const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const NOTE = {
    "31101": "31101 hat zwei Teile: Wirtschaftsmathematik und Statistik.",
    "31001": "31001 hat einen BWL-Teil (Einheiten 1–4) und einen VWL-Teil (Einheiten 5–7: VWL I bis III).",
    "31031": "31031 hat vier Einheiten: Kosten- und Leistungsrechnung (1 und 2), Produktion und Logistik (3), Marketing (4).",
    "31951": "31951 wird mit einem Portfolio geprüft: Gruppenarbeit während des Semesters plus einstündige Klausur.",
    "31771": "31771 hat sechs Einheiten: Strategie und Governance, Multiprojektmanagement, Bedarfsmanagement, Unternehmensarchitektur, Leistungserbringung, Compliance und Nachhaltigkeit.",
    "31121": "31121 besteht aus zwei Einheiten: 1 Mikroökonomik, 2 Makroökonomik. Es ist deutlich mathematischer als der VWL-Teil von 31001.",
  };
  window.CW_MODINFO = function (mod) {
    const mods = (window.CW_STUDY && window.CW_STUDY.modules) || [];
    const re = /\b[36]\d{4}\b/g, hits = [];
    let r; while ((r = re.exec(mod))) hits.push({ code: r[0], start: r.index, end: r.index + 5 });
    if (!hits.length) return null;
    const basis = /Basis/.test(mod);
    const seen = new Set(), rows = [];
    hits.forEach((h, i) => {
      let part = mod.slice(h.end, i + 1 < hits.length ? hits[i + 1].start : mod.length);
      part = part.replace(/^[\s·]+/, "").replace(/[\s·;\/]+$/, "").replace(/^\((.*)\)$/, "$1").trim();
      const info = mods.find((x) => x.id === h.code);
      const name = info ? info.name.replace(/\s*\(.*\)$/, "") : "";
      if (seen.has(h.code) && !part) return;
      seen.add(h.code);
      rows.push(`<li><b>Modul ${h.code}</b>${name ? ` „${esc(name)}“` : ""}${info ? ` <span class="muted">· ${info.sem}. Semester · ${info.ects} ECTS</span>` : ""}${part ? `<br>Passender Teil: ${esc(part.replace(/^Einheit/, "Einheit").replace(/^und /, ""))}` : basis ? "<br>Passender Teil: Schulstoff, den das Modul voraussetzt" : "<br>Passender Teil: Inhalte aus diesem Modul"}${NOTE[h.code] && (h.code !== "31101" || /Statistik/.test(mod)) ? `<br><span class="muted">${NOTE[h.code]}</span>` : ""}</li>`);
    });
    const codes = [...seen];
    const cl = codes.map((c) => `Modul&nbsp;${c}`).join(", ");
    const label = basis ? `Grundlage für ${cl}` : `Im Studium: ${cl}`;
    const tips = [];
    if (basis) tips.push("<b>Grundlage</b> heißt: Das ist Schulmathe (Mittelstufe). Im Studium wird sie nicht mehr erklärt, aber in fast jeder Aufgabe gebraucht. Wer sie sicher kann, kommt im Modul viel leichter mit.");
    if (/Einheit/.test(mod)) tips.push("<b>Einheit</b> = ein Kapitel des Moduls, so nummeriert wie in der offiziellen Modulbeschreibung. Die Lerntexte dazu bekommst du nach der Belegung im Moodle.");
    tips.push("<b>ECTS</b> = Leistungspunkte. An der FernUni rechnet man mit etwa 30 Stunden Arbeit pro ECTS. Ein Modul mit 10 ECTS sind also rund 300 Stunden, verteilt auf ein Semester (23 Wochen) etwa 13 Stunden pro Woche.");
    return { label, html: `<ul class="modlist">${rows.join("")}</ul>${tips.map((t) => `<p>${t}</p>`).join("")}<p class="muted small">Zuordnung nach den öffentlichen Modulbeschreibungen der FernUni (Stand 01.12.2026), ohne Gewähr. Ab Studienstart mit den echten Studienheften abgleichen.</p>` };
  };
  for (const a of window.CW_AREAS) for (const u of a.units) {
    if (UNIT[u.id]) u.mod = UNIT[u.id];
    for (const l of u.lessons || []) if (LESSON[l.id]) l.mod = LESSON[l.id];
  }
})();
