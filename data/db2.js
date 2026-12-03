// Codewerk – Datenbanken Teil 3: Relationale Algebra (63017: relationale Abfragesprachen)
(function () {
  const { R, pick } = window.U;
  const DB = window.CW_AREAS.find((a) => a.id === "db");
  const mc = (q, opts, sol) => ({ t: "mc", q, opts, a: 0, sol });
  const mcU = (q, right, wrongs, sol) => { const opts = [right]; for (const w of wrongs) if (!opts.includes(w)) opts.push(w); return { t: "mc", q, a: 0, opts, sol }; };
  const sql = (q, solution, sol, extra = {}) => Object.assign({ t: "sql", q, solution, sol }, extra);
  const L = (id, title, learn, ex) => ({ id, title, topic: id, learn, ex });
  const sig = "σ", pi = "π", join = "⋈";

  Object.assign(DB.gen, {
    raCount() {
      const a = R(2, 20), b = R(2, 20), kind = R(0, 2);
      if (kind === 0) return { t: "num", q: `Relation R hat ${a} Tupel, S hat ${b} Tupel. Wie viele Tupel hat das kartesische Produkt R × S?`, a: a * b, sol: `Jedes Tupel aus R wird mit jedem aus S kombiniert: ${a} · ${b} = <b>${a * b}</b>` };
      if (kind === 1) { const c = R(0, Math.min(a, b)); return { t: "num", q: `R und S haben dasselbe Schema. R hat ${a}, S hat ${b} Tupel, ${c} Tupel kommen in beiden vor. Wie viele Tupel hat R ∪ S?`, a: a + b - c, sol: `Vereinigung ohne Duplikate: ${a} + ${b} − ${c} = <b>${a + b - c}</b>` }; }
      const c = R(0, Math.min(a, b)); return { t: "num", q: `R hat ${a} Tupel, S hat ${b} Tupel (gleiches Schema), ${c} davon kommen in beiden vor. Wie viele Tupel hat R − S?`, a: a - c, sol: `Differenz: alle aus R, die nicht in S sind: ${a} − ${c} = <b>${a - c}</b>` };
    },
    raOp() {
      const items = [
        [`${sig}<sub>preis &gt; 100</sub>(artikel)`, "Selektion: Zeilen filtern (WHERE)"],
        [`${pi}<sub>name, ort</sub>(kunden)`, "Projektion: Spalten auswählen (SELECT-Liste)"],
        [`kunden ${join} auftraege`, "Natürlicher Verbund: über gleichnamige Attribute verknüpfen (JOIN)"],
        ["kunden × auftraege", "Kartesisches Produkt: jede Zeile mit jeder kombinieren"],
      ];
      const k = R(0, 3);
      return mcU(`Was macht ${items[k][0]}?`, items[k][1], items.filter((_, i) => i !== k).map((x) => x[1]), items[k][1] + ".");
    },
  });

  DB.units.push({
    id: "d3", title: "Relationale Algebra", desc: "Selektion, Projektion, Verbund, Mengenoperationen und ihre Übersetzung in SQL (63017)", exam: true,
    lessons: [
      L("d3-grund", "Selektion, Projektion, Produkt", [
        { h: "Die Operatoren", html: `<p>Die <b>relationale Algebra</b> ist die mathematische Grundlage von SQL. Jede Operation nimmt Relationen (Tabellen) und liefert wieder eine Relation:</p><p><b>${sig}</b> Selektion: Zeilen filtern → WHERE<br><b>${pi}</b> Projektion: Spalten auswählen → SELECT-Liste (ohne Duplikate, also wie DISTINCT)<br><b>×</b> kartesisches Produkt: jede Zeile mit jeder → FROM a, b<br><b>ρ</b> Umbenennung → AS</p>` },
        { h: "Beispiel", html: `<p>${pi}<sub>bezeichnung</sub>(${sig}<sub>kategorie = 'Pumpen'</sub>(artikel))</p><p>entspricht</p><p><code>SELECT DISTINCT bezeichnung FROM artikel WHERE kategorie = 'Pumpen'</code></p><p>Von innen nach außen lesen: erst filtern, dann Spalten wählen.</p>` },
      ], ["raOp", "raCount", "raOp", "raCount",
        sql(`Übersetze in SQL: ${pi}<sub>bezeichnung, preis</sub>(${sig}<sub>preis &gt; 200</sub>(artikel))`, "SELECT DISTINCT bezeichnung, preis FROM artikel WHERE preis > 200", `Selektion ${sig} → WHERE, Projektion ${pi} → SELECT-Liste. In der Algebra gibt es keine Duplikate, daher DISTINCT (hier ändert es nichts).`),
        sql(`Übersetze in SQL: ${pi}<sub>ort</sub>(kunden)`, "SELECT DISTINCT ort FROM kunden", `Die Projektion entfernt doppelte Tupel, in SQL braucht man dafür DISTINCT. Ohne DISTINCT kämen Orte mehrfach vor.`),
      ]),
      L("d3-join", "Verbund (Join)", [
        { h: "Natürlicher Verbund", html: `<p><b>R ${join} S</b> verknüpft Tupel, die in allen gleichnamigen Attributen übereinstimmen. Das gemeinsame Attribut erscheint nur einmal.</p><p>Formal ist ein Verbund ein kartesisches Produkt mit anschließender Selektion: R ${join}<sub>R.a = S.a</sub> S = ${sig}<sub>R.a = S.a</sub>(R × S).</p><p>In SQL: <code>JOIN … ON</code> oder <code>NATURAL JOIN</code>.</p>` },
      ], ["raOp", "raCount",
        sql(`Übersetze in SQL: ${pi}<sub>name, auftrag_id</sub>(kunden ${join} auftraege)`, "SELECT DISTINCT k.name, a.auftrag_id FROM kunden k JOIN auftraege a ON k.kunde_id = a.kunde_id", "Gemeinsames Attribut ist kunde_id. Der Verbund wird zum JOIN … ON, die Projektion zur SELECT-Liste."),
        sql(`Übersetze in SQL: ${pi}<sub>name</sub>(${sig}<sub>status = 'offen'</sub>(kunden ${join} auftraege))`, "SELECT DISTINCT k.name FROM kunden k JOIN auftraege a ON k.kunde_id = a.kunde_id WHERE a.status = 'offen'", "Erst verbinden, dann nach Status filtern, dann nur den Namen ausgeben."),
        mc(`Welcher Ausdruck ist gleichwertig zu R ${join}<sub>R.a = S.a</sub> S?`, [`${sig}<sub>R.a = S.a</sub>(R × S)`, `${pi}<sub>a</sub>(R × S)`, `${sig}<sub>R.a = S.a</sub>(R ∪ S)`, `${pi}<sub>R.a</sub>(R) ∩ ${pi}<sub>S.a</sub>(S)`], "Ein Verbund ist ein gefiltertes kartesisches Produkt."),
      ]),
      L("d3-mengen", "Mengenoperationen und Kalkül", [
        { h: "Mengenoperationen", html: `<p>Bei Relationen mit <b>gleichem Schema</b>:<br><b>R ∪ S</b> Vereinigung → UNION<br><b>R ∩ S</b> Durchschnitt → INTERSECT<br><b>R − S</b> Differenz → EXCEPT</p>` },
        { h: "Relationenkalkül", html: `<p>Neben der Algebra (beschreibt <b>wie</b> man rechnet) gibt es den <b>Relationenkalkül</b>: Er beschreibt <b>was</b> gesucht ist, als logische Formel, z. B.<br>{ t | t ∈ artikel ∧ t.preis &gt; 100 }</p><p>SQL ist näher am Kalkül: Man sagt, was man will, das Datenbanksystem entscheidet, wie es rechnet.</p>` },
      ], ["raCount", "raCount",
        sql("Welche artikel_id gehören zur Kategorie <b>Pumpen</b> <b>oder</b> liegen unter ihrem Mindestbestand? Nutze UNION.", "SELECT artikel_id FROM artikel WHERE kategorie = 'Pumpen' UNION SELECT artikel_id FROM artikel WHERE bestand < mindestbestand", "UNION vereinigt zwei Ergebnisse mit gleicher Spaltenzahl und entfernt Duplikate. (Hier ginge auch ein WHERE mit OR.)"),
        sql("Welche kunde_id kommen in <b>kunden</b> vor, aber nicht in <b>auftraege</b>? Nutze EXCEPT.", "SELECT kunde_id FROM kunden EXCEPT SELECT kunde_id FROM auftraege", "EXCEPT ist die Differenz R − S: alle Kunden-IDs ohne Auftrag."),
        mc("Was beschreibt der Relationenkalkül im Unterschied zur Algebra?", ["Was gesucht ist (deklarativ), nicht wie man es berechnet", "Wie das Ergebnis Schritt für Schritt berechnet wird", "Welche Indizes eine Abfrage benutzen soll", "Wie Tabellen physisch gespeichert werden"], "Die Algebra ist prozedural, der Kalkül deklarativ."),
        mc("Was ist Voraussetzung für R ∪ S?", ["R und S haben dasselbe Schema (gleiche Attribute)", "R und S haben gleich viele Tupel", "R und S haben keinen gemeinsamen Schlüssel", "R und S enthalten keine gleichen Tupel"], "Man spricht von vereinigungsverträglichen Relationen."),
      ]),
    ],
  });
})();
