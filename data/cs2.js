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
    dpFib() {
      const n = R(8, 30); const f = [0, 1]; for (let i = 2; i <= n; i++) f[i] = f[i - 1] + f[i - 2];
      return { t: "num", q: `Was gibt dieser Code aus?${code(`long[] f = new long[${n + 1}];\nf[0] = 0; f[1] = 1;\nfor (int i = 2; i <= ${n}; i++)\n    f[i] = f[i - 1] + f[i - 2];\nConsole.WriteLine(f[${n}]);`)}`, a: f[n],
        sol: `Die Tabelle wird von unten aufgefüllt (Bottom-up): ${f.slice(0, Math.min(n + 1, 12)).join(", ")}${n > 11 ? ", …" : ""}<br>f[${n}] = <b>${f[n]}</b>. Jeder Wert wird nur einmal berechnet.` };
    },
    dpCalls() {
      const n = R(4, 12); const F = [0, 1]; for (let i = 2; i <= n + 1; i++) F[i] = F[i - 1] + F[i - 2];
      const calls = 2 * F[n + 1] - 1;
      return { t: "num", q: `Wie oft wird <code>Fib</code> insgesamt aufgerufen, wenn man <code>Fib(${n})</code> startet?${code(`static long Fib(int n)\n{\n    if (n <= 1) return n;\n    return Fib(n - 1) + Fib(n - 2);\n}`)}`, a: calls,
        sol: `Aufrufe A(n) = 1 + A(n−1) + A(n−2) mit A(0) = A(1) = 1. Das ergibt 2·F(n+1) − 1 = <b>${calls}</b>.<br>Die naive Rekursion rechnet dieselben Werte immer wieder. Mit Memoisierung (Ergebnisse merken) wären es nur rund ${n + 1} echte Berechnungen.` };
    },
    dpStairs() {
      const n = R(4, 15); const w = [1, 1]; for (let i = 2; i <= n; i++) w[i] = w[i - 1] + w[i - 2];
      return { t: "num", q: `Eine Treppe hat ${n} Stufen. Du gehst pro Schritt 1 oder 2 Stufen. Wie viele verschiedene Wege gibt es nach oben?`, a: w[n],
        sol: `Wege(n) = Wege(n−1) + Wege(n−2): Der letzte Schritt war 1 oder 2 Stufen.<br>Tabelle: ${w.slice(0, n + 1).map((x, i) => `${i}: ${x}`).join(", ")}<br>→ <b>${w[n]}</b>` };
    },
    dpCoins() {
      const C = pick([[1, 3, 4], [1, 5, 6], [1, 4, 6], [1, 2, 5]]), amt = R(6, 20);
      const best = [0], from = [0]; for (let x = 1; x <= amt; x++) { best[x] = Infinity; for (const c of C) if (c <= x && best[x - c] + 1 < best[x]) { best[x] = best[x - c] + 1; from[x] = c; } }
      const used = []; for (let x = amt; x > 0; x -= from[x]) used.push(from[x]);
      let g = 0, rest = amt; for (const c of C.slice().sort((a, b) => b - a)) { g += Math.floor(rest / c); rest %= c; }
      return { t: "num", q: `Münzen mit den Werten ${C.join(", ")} (beliebig viele). Wie viele Münzen braucht man <b>mindestens</b> für den Betrag ${amt}?`, a: best[amt],
        sol: `DP-Tabelle: min[x] = 1 + min(min[x − c]) über alle Münzen c ≤ x.<br>min[${amt}] = <b>${best[amt]}</b>, z. B. ${used.sort((p, q) => q - p).join(" + ")}${g !== best[amt] ? `<br>Achtung: Die gierige Methode (immer die größte Münze) bräuchte hier ${g} Münzen und ist nicht optimal.` : ""}` };
    },
    dpGrid() {
      const r = R(2, 5), c = R(2, 6); let p = 1; for (let i = 1; i <= r; i++) p = (p * (c + i)) / i;
      return { t: "num", q: `In einem Lager-Raster gehst du von links oben nach rechts unten, nur nach rechts oder unten. Es sind ${c} Schritte nach rechts und ${r} nach unten. Wie viele Wege gibt es?`, a: Math.round(p),
        sol: `Wege[i][j] = Wege[i−1][j] + Wege[i][j−1], am Rand jeweils 1. Ergebnis = (${r + c} über ${r}) = <b>${Math.round(p)}</b>` };
    },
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
        ["a*b", ["b", "ab", "aaab", "ba", "abb", "aa", "aab", "bb"]],
        ["(ab)+", ["ab", "abab", "aba", "ba", "abba", "ababab", "", "aabb"]],
        ["a(b|c)*", ["a", "abc", "acb", "ba", "abca", "c", "accc", "aab"]],
        ["b+a?", ["b", "bba", "a", "baa", "bbb", "ab", "bbbba", "bab"]],
        ["[0-9]{3}", ["123", "12", "1234", "007", "a12", "999", "1 2", "000"]],
        ["(a|b)*bb", ["bb", "abb", "abab", "babb", "b", "bba", "aabb", "bbab"]],
        ["(0|1)*0", ["0", "10", "110", "01", "1", "100", "0110", "111"]],
        ["a?b?c", ["c", "ac", "bc", "abc", "ab", "bac", "aac", "abcc"]],
      ];
      const [p, cands] = pick(P), re = new RegExp(`^(?:${p})$`);
      let opts, k = 0;
      do opts = shuffle(cands.slice()).slice(0, 5); while (++k < 50 && ((x) => x === 0 || x === 5)(opts.filter((s) => re.test(s)).length));
      const a = opts.map((s, i) => (re.test(s) ? i : -1)).filter((i) => i >= 0);
      if (!a.length) return CS.gen.regexMatch();
      return { t: "multi", q: `Regulärer Ausdruck: <code>${p}</code><br>Welche Wörter passen <b>vollständig</b> darauf?`, opts: opts.map((o) => (o === "" ? "(leeres Wort)" : o)), a, fixedOrder: true,
        sol: `* = beliebig oft (auch 0-mal), + = mindestens einmal, ? = höchstens einmal, | = oder, [0-9] = eine Ziffer, {3} = genau 3-mal.<br>Passend: ${a.map((i) => opts[i] === "" ? "(leeres Wort)" : opts[i]).join(", ")}` };
    },
  });

  CS.units.push({
    id: "c7", title: "Endliche Automaten", desc: "Zustände, Übergänge, reguläre Ausdrücke, Automaten in C# (GdI 2)", exam: true,
    lessons: [
      L("c7-dea", "Deterministische endliche Automaten", [
        { h: "Idee", html: `<p>Ein <b>endlicher Automat</b> liest ein Wort Zeichen für Zeichen und wechselt dabei zwischen endlich vielen <b>Zuständen</b>. Er beginnt im <b>Startzustand</b>. Endet er nach dem letzten Zeichen in einem <b>akzeptierenden</b> Zustand, akzeptiert er das Wort.</p><p>Alltagsbeispiel: ein Getränkeautomat (Zustände: wartet, Geld eingeworfen, gibt aus).</p>` },
        { h: "Übergangstabelle", html: `<p>Deterministisch (DEA) heißt: Für jeden Zustand und jedes Zeichen gibt es genau einen Folgezustand.</p>${tbl(["Zustand", "a", "b"], [["→ q0", "q1", "q0"], ["<b>q1</b>*", "q1", "q0"]])}<p>Dieser Automat akzeptiert genau die Wörter, die auf <b>a</b> enden. Probe „bba“: q0 → q0 → q0 → q1 ✓</p>` },
      ], ["dfaAccept", "dfaEnd", "dfaAccept", "dfaEnd", "dfaAccept", "dfaAccept",
        { t: "multi", q: "Welche Aussagen zu deterministischen endlichen Automaten (DEA) stimmen?", opts: ["Zu jedem Zustand und Zeichen gibt es genau einen Folgezustand", "Ein DEA hat genau einen Startzustand", "Ein DEA kann mehrere akzeptierende Zustände haben", "Ein DEA kann sich beliebig viele Zeichen merken", "Ein Wort wird akzeptiert, wenn unterwegs ein akzeptierender Zustand besucht wird"], a: [0, 1, 2], sol: "DEA: <b>genau ein Folgezustand</b> je Zustand und Zeichen, ein Startzustand, beliebig viele Endzustände.<br>Er hat nur endlich viele Zustände (kein unbegrenztes Gedächtnis), und entscheidend ist der Zustand <b>nach dem letzten Zeichen</b>." },
        mc("Wann akzeptiert ein endlicher Automat ein Wort?", ["Wenn er nach dem letzten Zeichen in einem akzeptierenden Zustand ist", "Wenn er unterwegs einmal einen akzeptierenden Zustand besucht", "Wenn er jedes Zeichen ohne fehlenden Übergang lesen kann", "Wenn er am Ende wieder im Startzustand angekommen ist"], "Entscheidend ist nur der Zustand am Ende."),
      ]),
      L("c7-regex", "Reguläre Ausdrücke", [
        { h: "Muster beschreiben", html: `<p><b>Reguläre Ausdrücke</b> beschreiben dieselben Sprachen wie endliche Automaten (reguläre Sprachen), nur als Text:</p><p><code>a*</code> beliebig viele a (auch keins)<br><code>a+</code> mindestens ein a<br><code>a?</code> höchstens ein a<br><code>a|b</code> a oder b<br><code>[0-9]</code> eine Ziffer, <code>{3}</code> genau dreimal</p>` },
        { h: "Praxis", html: `<p>In C# prüft man Muster mit <code>Regex.IsMatch</code>:</p>${code(`using System.Text.RegularExpressions;\n\nbool ok = Regex.IsMatch("A-1234", @"^A-[0-9]{4}$");\nConsole.WriteLine(ok); // True`)}<p><code>^</code> und <code>$</code> stehen für Anfang und Ende. Ohne sie reicht ein passendes Teilstück.</p>` },
      ], ["regexMatch", "regexMatch", "regexMatch", "regexMatch", "regexMatch",
        mc("Welches Muster beschreibt eine Artikelnummer aus genau 5 Ziffern?", ["^[0-9]{5}$", "[0-9]*", "^[0-9]+5$", "^5[0-9]$"], "{5} heißt genau fünfmal, ^ und $ verankern Anfang und Ende."),
        mc("Was ist der Unterschied zwischen a* und a+?", ["a* erlaubt auch null a, a+ verlangt mindestens eins", "a+ erlaubt auch null a, a* verlangt mindestens eins", "a* heißt beliebig viele, a+ genau ein a", "a* passt auf jedes Zeichen, a+ nur auf a"], "Leeres Wort: passt auf a*, nicht auf a+."),
      ]),
      L("c7-code", "Automaten in C#", [
        { h: "Zustandsmaschine programmieren", html: `<p>Ein Automat lässt sich direkt als Schleife mit einer Zustandsvariable schreiben:</p>${code(`string zustand = "q0";\nforeach (char c in "bba")\n{\n    zustand = (zustand, c) switch\n    {\n        ("q0", 'a') => "q1",\n        ("q1", 'a') => "q1",\n        _           => "q0"\n    };\n}\nConsole.WriteLine(zustand == "q1"); // True: Wort endet auf a`)}<p>Genau so arbeiten z. B. Parser, Ampelsteuerungen oder Bestellstatus in einem ERP-System.</p>` },
      ], [
        mc("Was gibt der Code aus der Erklärung für das Wort „ab“ aus?", ["False", "True", "q1", "Fehler"], "q0 —a→ q1 —b→ q0. Endzustand q0, also False."),
        mc("Ein Bestellstatus kann nur „offen → in Arbeit → geliefert“ durchlaufen. Wie modelliert man das passend?", ["Als Zustandsautomat mit erlaubten Übergängen", "Als Liste der Status mit Sortierung", "Als bool-Variablen je Status", "Als Zähler, der hochgezählt wird"], "Unerlaubte Übergänge (z. B. geliefert → offen) lassen sich so verhindern."),
        mc("Welches C#-Sprachmittel passt gut zu Zustandsübergängen?", ["switch (bzw. switch-Ausdruck)", "Nur while(true)", "Arrays von Strings ohne Logik", "try/catch"], "Je Zustand und Eingabe ein Fall, der den Folgezustand liefert."),
      ]),
    ],
  });
  CS.units.push({
    id: "c8", title: "Dynamische Programmierung", desc: "Teilprobleme merken statt neu rechnen: Memoisierung und Tabellen (GdI 2)", exam: true,
    lessons: [
      L("c8-idee", "Die Idee: Teilergebnisse merken", [
        { h: "Problem der naiven Rekursion", html: `<p>Die rekursive Fibonacci-Funktion ruft sich doppelt auf und rechnet dieselben Werte immer wieder: Fib(30) braucht über 2,6 Millionen Aufrufe.</p>${code(`static long Fib(int n)\n{\n    if (n <= 1) return n;\n    return Fib(n - 1) + Fib(n - 2);\n}`)}` },
        { h: "Dynamische Programmierung", html: `<p><b>Dynamische Programmierung</b> (DP) löst ein Problem über kleinere, sich <b>überlappende Teilprobleme</b> und speichert jedes Teilergebnis, damit es nur einmal berechnet wird.</p><p><b>Top-down (Memoisierung):</b> rekursiv, aber Ergebnisse in einem Dictionary merken.<br><b>Bottom-up:</b> eine Tabelle von klein nach groß füllen.</p>${code(`var memo = new Dictionary<int, long>();\nlong Fib(int n)\n{\n    if (n <= 1) return n;\n    if (memo.ContainsKey(n)) return memo[n];\n    return memo[n] = Fib(n - 1) + Fib(n - 2);\n}`)}` },
      ], ["dpCalls", "dpFib", "dpCalls", "dpFib",
        mc("Wann lohnt sich dynamische Programmierung?", ["Wenn sich Teilprobleme überlappen und mehrfach berechnet würden", "Wenn sich ein Problem in unabhängige Hälften teilen lässt", "Wenn die gierige Wahl zum Optimum führt", "Wenn die Eingabe schon sortiert vorliegt"], "Ohne Überlappung (z. B. bei Mergesort) bringt Merken nichts."),
        mc("Was ist Memoisierung?", ["Bereits berechnete Ergebnisse speichern und wiederverwenden", "Eine Rekursion in eine Schleife umwandeln", "Teilprobleme parallel auf mehreren Kernen rechnen", "Nur die lokal beste Wahl treffen"], "Typisch mit einem Dictionary oder Array."),
        mc("Wie wächst die Laufzeit von Fibonacci mit Bottom-up-Tabelle?", ["Linear, O(n)", "Exponentiell", "Quadratisch, O(n²)", "Konstant"], "Jeder Wert wird genau einmal aus zwei Vorgängern berechnet."),
      ]),
      L("c8-tabellen", "Tabellen füllen: Treppen, Münzen, Wege", [
        { h: "Rezept", html: `<p>1. <b>Teilproblem</b> festlegen (z. B. Wege bis Stufe i)<br>2. <b>Rekursionsformel</b> finden (Wege(i) = Wege(i−1) + Wege(i−2))<br>3. <b>Startwerte</b> setzen<br>4. Tabelle in der richtigen Reihenfolge füllen</p>` },
        { h: "Münzwechsel", html: `<p>Mindestanzahl Münzen für Betrag x: min[x] = 1 + min(min[x − c]) über alle Münzen c ≤ x.</p><p>Wichtig: Die „gierige“ Methode (immer die größte Münze) ist nicht immer optimal. Bei Münzen 1, 3, 4 und Betrag 6 nimmt sie 4 + 1 + 1 (3 Münzen), optimal ist 3 + 3 (2 Münzen).</p>` },
      ], ["dpStairs", "dpCoins", "dpGrid", "dpStairs", "dpCoins", "dpGrid", "dpCoins",
        mc("Warum ist die gierige Münzwahl nicht immer optimal?", ["Eine große Münze jetzt kann später zu mehr kleinen Münzen zwingen", "Die gierige Wahl prüft nicht, ob der Betrag erreichbar ist", "Sie funktioniert nur bei Münzen, die Zweierpotenzen sind", "Sie ist optimal, aber langsamer als dynamische Programmierung"], "DP prüft alle Möglichkeiten über die Tabelle, gierig nur die lokal beste."),
      ]),
    ],
  });
})();
