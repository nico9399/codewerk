// Codewerk – C# Teil 7: Endliche Automaten und reguläre Ausdrücke (65002, laut Modulbeschreibung eng an C# angelehnt)
(function () {
  const { R, pick, shuffle } = window.U;
  const CS = window.CW_AREAS.find((a) => a.id === "cs");
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const code = (s) => `<pre class="code"><code>${esc(s.trim())}</code></pre>`;
  const mc = (q, opts, sol) => ({ t: "mc", q, opts, a: 0, sol });
  const mcF = (q, opts, a, sol) => ({ t: "mc", q, opts, a, sol, fixedOrder: true });
  const L = (id, title, learn, ex) => ({ id, title, topic: id, learn, ex });
  const tbl = (head, rows) => `<table class="tt"><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

  // Zufälliger DEA über {a, b} mit Zuständen q0..q2
  function dfa() {
    const S = ["q0", "q1", "q2"], d = {};
    S.forEach((s) => (d[s] = { a: pick(S), b: pick(S) }));
    const acc = new Set(shuffle(S.slice()).slice(0, R(1, 2)));
    return { S, d, acc };
  }
  const run = (M, w) => { let s = "q0"; const trace = ["q0"]; for (const c of w) { s = M.d[s][c]; trace.push(s); } return { end: s, trace }; };
  const dfaTable = (M) => tbl(["Zustand", "a", "b"], M.S.map((s) => [`${s === "q0" ? "→ " : ""}${M.acc.has(s) ? `<b>${s}</b>*` : s}`, M.d[s].a, M.d[s].b]));
  const word = (n) => [...Array(n)].map(() => pick(["a", "b"])).join("");

  Object.assign(CS.gen, {
    dfaAccept() {
      for (let t = 0; ; t++) {
        const M = dfa(), w = word(R(3, 6)), r = run(M, w), ok = M.acc.has(r.end);
        if (t < 20 && Math.random() < 0.5 !== ok) continue; // ungefähr ausgewogen
        return mcF(`Ein endlicher Automat (Start q0, akzeptierende Zustände mit *):${dfaTable(M)}Akzeptiert er das Wort <b>${w}</b>?`, ["Ja", "Nein"], ok ? 0 : 1,
          `Zustandsfolge: ${r.trace.join(" → ")}<br>Endzustand ${r.end} ist ${ok ? "" : "nicht "}akzeptierend → <b>${ok ? "Ja" : "Nein"}</b>`);
      }
    },
    dfaEnd() {
      const M = dfa(), w = word(R(3, 6)), r = run(M, w);
      return { t: "mc", q: `Endlicher Automat (Start q0):${dfaTable(M)}In welchem Zustand endet er nach dem Wort <b>${w}</b>?`, opts: ["q0", "q1", "q2"], a: ["q0", "q1", "q2"].indexOf(r.end), fixedOrder: true,
        sol: `Zeichen für Zeichen der Tabelle folgen: ${r.trace.join(" → ")}` };
    },
    regexMatch() {
      const P = [
        ["a*b", ["b", "ab", "aaab", "ba", "abb", "aa"]],
        ["(ab)+", ["ab", "abab", "aba", "ba", "abba", "ababab"]],
        ["a(b|c)*", ["a", "abc", "acb", "ba", "abca", "c"]],
        ["b+a?", ["b", "bba", "a", "baa", "bbb", "ab"]],
        ["[0-9]{3}", ["123", "12", "1234", "007", "a12", "999"]],
        ["(a|b)*bb", ["bb", "abb", "abab", "babb", "b", "bba"]],
      ];
      const [p, cands] = pick(P), re = new RegExp(`^(?:${p})$`), opts = shuffle(cands.slice()).slice(0, 4);
      const a = opts.map((s, i) => (re.test(s) ? i : -1)).filter((i) => i >= 0);
      if (!a.length) return CS.gen.regexMatch();
      return { t: "multi", q: `Welche Wörter passen <b>vollständig</b> auf den regulären Ausdruck <code>${p}</code>?`, opts, a, fixedOrder: true,
        sol: `* = beliebig oft (auch 0-mal), + = mindestens einmal, ? = höchstens einmal, | = oder, [0-9] = eine Ziffer, {3} = genau 3-mal.<br>Passend: ${a.map((i) => opts[i]).join(", ")}` };
    },
  });

  CS.units.push({
    id: "c7", title: "Endliche Automaten", desc: "Zustände, Übergänge, reguläre Ausdrücke, Automaten in C# (GdI 2)", exam: true,
    lessons: [
      L("c7-dea", "Deterministische endliche Automaten", [
        { h: "Idee", html: `<p>Ein <b>endlicher Automat</b> liest ein Wort Zeichen für Zeichen und wechselt dabei zwischen endlich vielen <b>Zuständen</b>. Er beginnt im <b>Startzustand</b>. Endet er nach dem letzten Zeichen in einem <b>akzeptierenden</b> Zustand, akzeptiert er das Wort.</p><p>Alltagsbeispiel: ein Getränkeautomat (Zustände: wartet, Geld eingeworfen, gibt aus).</p>` },
        { h: "Übergangstabelle", html: `<p>Deterministisch (DEA) heißt: Für jeden Zustand und jedes Zeichen gibt es genau einen Folgezustand.</p>${tbl(["Zustand", "a", "b"], [["→ q0", "q1", "q0"], ["<b>q1</b>*", "q1", "q0"]])}<p>Dieser Automat akzeptiert genau die Wörter, die auf <b>a</b> enden. Probe „bba“: q0 → q0 → q0 → q1 ✓</p>` },
      ], ["dfaAccept", "dfaEnd", "dfaAccept", "dfaEnd", "dfaAccept", "dfaAccept",
        mc("Was heißt „deterministisch“ bei einem endlichen Automaten?", ["Zu jedem Zustand und Zeichen gibt es genau einen Folgezustand", "Er hat nur einen Zustand", "Er akzeptiert jedes Wort", "Er arbeitet zufällig"], "Bei nichtdeterministischen Automaten (NEA) kann es mehrere oder keinen Folgezustand geben."),
        mc("Wann akzeptiert ein endlicher Automat ein Wort?", ["Wenn er nach dem letzten Zeichen in einem akzeptierenden Zustand ist", "Wenn er einmal einen akzeptierenden Zustand besucht", "Wenn das Wort kurz ist", "Immer"], "Entscheidend ist nur der Zustand am Ende."),
      ]),
      L("c7-regex", "Reguläre Ausdrücke", [
        { h: "Muster beschreiben", html: `<p><b>Reguläre Ausdrücke</b> beschreiben dieselben Sprachen wie endliche Automaten (reguläre Sprachen), nur als Text:</p><p><code>a*</code> beliebig viele a (auch keins)<br><code>a+</code> mindestens ein a<br><code>a?</code> höchstens ein a<br><code>a|b</code> a oder b<br><code>[0-9]</code> eine Ziffer, <code>{3}</code> genau dreimal</p>` },
        { h: "Praxis", html: `<p>In C# prüft man Muster mit <code>Regex.IsMatch</code>:</p>${code(`using System.Text.RegularExpressions;\n\nbool ok = Regex.IsMatch("A-1234", @"^A-[0-9]{4}$");\nConsole.WriteLine(ok); // True`)}<p><code>^</code> und <code>$</code> stehen für Anfang und Ende. Ohne sie reicht ein passendes Teilstück.</p>` },
      ], ["regexMatch", "regexMatch", "regexMatch", "regexMatch", "regexMatch",
        mc("Welches Muster beschreibt eine Artikelnummer aus genau 5 Ziffern?", ["^[0-9]{5}$", "[0-9]*", "^[0-9]+5$", "^5[0-9]$"], "{5} heißt genau fünfmal, ^ und $ verankern Anfang und Ende."),
        mc("Was ist der Unterschied zwischen a* und a+?", ["a* erlaubt auch null a, a+ verlangt mindestens eins", "Es gibt keinen", "a+ erlaubt null a", "a* heißt genau ein a"], "Leeres Wort: passt auf a*, nicht auf a+."),
      ]),
      L("c7-code", "Automaten in C#", [
        { h: "Zustandsmaschine programmieren", html: `<p>Ein Automat lässt sich direkt als Schleife mit einer Zustandsvariable schreiben:</p>${code(`string zustand = "q0";\nforeach (char c in "bba")\n{\n    zustand = (zustand, c) switch\n    {\n        ("q0", 'a') => "q1",\n        ("q1", 'a') => "q1",\n        _           => "q0"\n    };\n}\nConsole.WriteLine(zustand == "q1"); // True: Wort endet auf a`)}<p>Genau so arbeiten z. B. Parser, Ampelsteuerungen oder Bestellstatus in einem ERP-System.</p>` },
      ], [
        mc("Was gibt der Code aus der Erklärung für das Wort „ab“ aus?", ["False", "True", "q1", "Fehler"], "q0 —a→ q1 —b→ q0. Endzustand q0, also False."),
        mc("Ein Bestellstatus kann nur „offen → in Arbeit → geliefert“ durchlaufen. Wie modelliert man das passend?", ["Als Zustandsautomat mit erlaubten Übergängen", "Als Zufallszahl", "Als Sortieralgorithmus", "Gar nicht"], "Unerlaubte Übergänge (z. B. geliefert → offen) lassen sich so verhindern."),
        mc("Welches C#-Sprachmittel passt gut zu Zustandsübergängen?", ["switch (bzw. switch-Ausdruck)", "Nur while(true)", "Arrays von Strings ohne Logik", "try/catch"], "Je Zustand und Eingabe ein Fall, der den Folgezustand liefert."),
      ]),
    ],
  });
})();
