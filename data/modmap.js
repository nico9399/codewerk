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
    c1: "65001 (imperative Programmierung in C#)", c2: "65001", c3: "65001", c4: "65002 (Objektorientierung)", c5: "65002 (Rekursion, Algorithmen)", c6: "65001/65002", c7: "65002 (endliche Automaten)", c8: "65002 (dynamische Programmierung)",
    t1: "65001 (Daten und Codierung)", t2: "65001 (Schaltnetze, Schaltwerke)", t3: "65001 (Rechner, Netze, Algorithmusbegriff)",
    a1: "61411 (Diskrete Mathematik)", a2: "61411 (Graphen)", a3: "61411 (Numerik und Optimierung)",
    s1: "63017 (Sicherheit im Internet I)", s2: "65002 (Kryptographie) · 63017", s3: "63017 (Sicherheit im Internet I)",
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
  for (const a of window.CW_AREAS) for (const u of a.units) {
    if (UNIT[u.id]) u.mod = UNIT[u.id];
    for (const l of u.lessons || []) if (LESSON[l.id]) l.mod = LESSON[l.id];
  }
})();
