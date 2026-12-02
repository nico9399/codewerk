// Codewerk – C# Teil 9: Code lesen, verfolgen und Fehler finden (Vorbereitung auf 65001, imperative Programmierung)
// Eigene Übungen, keine Originalaufgaben der FernUni. Alle Programme wurden mit .NET 8 geprüft (Feld cs: nur für Tests).
(function () {
  const { R, pick, shuffle } = window.U;
  const CS = window.CW_AREAS.find((a) => a.id === "cs");
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const code = (s) => `<pre class="code"><code>${esc(s.trim())}</code></pre>`;
  const codeN = (lines) => `<pre class="code"><code>${lines.map((l, i) => `${String(i + 1).padStart(2, " ")}  ${esc(l)}`).join("\n")}</code></pre>`;
  const mc = (q, opts, sol) => ({ t: "mc", q, opts, a: 0, sol });
  const mcU = (q, right, wrongs, sol, cs) => { const opts = [right]; for (const w of wrongs) if (!opts.includes(w) && opts.length < 4) opts.push(w); return { t: "mc", q, a: 0, opts, sol, cs }; };
  const L = (id, title, learn, ex) => ({ id, title, topic: id, learn, ex });
  const de = (x) => String(x).replace(".", ",");
  const tbl = (head, rows) => `<table class="tt"><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
  const TRUNC = Math.trunc;

  // ---------- Fehlerprogramme: Absicht, Zeilen, fehlerhafte Zeile, Fehlerart ----------
  const KIND = { c: "Kompilierfehler", r: "Laufzeitfehler (Exception)", l: "Logikfehler (läuft, aber falsches Ergebnis)" };
  const BUGS = [
    () => { const z = [R(2, 9), R(2, 9), R(2, 9), R(2, 9)];
      return { goal: `die Summe aller Zahlen im Array ausgeben (${z.reduce((a, b) => a + b, 0)})`, line: 3, kind: "r",
        lines: [`int[] z = { ${z.join(", ")} };`, "int summe = 0;", "for (int i = 0; i <= z.Length; i++)", "{", "    summe += z[i];", "}", "Console.WriteLine(summe);"],
        fix: "for (int i = 0; i < z.Length; i++)", why: `Der letzte gültige Index ist z.Length − 1 = 3. Mit <code>&lt;=</code> wird auch z[4] gelesen: <b>IndexOutOfRangeException</b> zur Laufzeit. Der Compiler merkt das nicht.`, out: String(z.reduce((a, b) => a + b, 0)) }; },
    () => { const a = 2 * R(2, 9) + 1, b = 2 * R(2, 9);
      return { goal: `den Durchschnitt von ${a} und ${b} ausgeben (${de((a + b) / 2)})`, line: 3, kind: "l",
        lines: [`int a = ${a};`, `int b = ${b};`, "double schnitt = (a + b) / 2;", "Console.WriteLine(schnitt);"],
        fix: "double schnitt = (a + b) / 2.0;", why: `(a + b) / 2 ist int / int, also Ganzzahldivision: ${a + b} / 2 = ${TRUNC((a + b) / 2)}. Erst danach wird in double umgewandelt. Ausgabe ${TRUNC((a + b) / 2)} statt ${de((a + b) / 2)}. Das Programm läuft ohne Meldung.`, out: String((a + b) / 2) }; },
    () => { const n = R(4, 9);
      return { goal: `die Summe von 1 bis ${n} ausgeben (${(n * (n + 1)) / 2})`, line: 1, kind: "c",
        lines: ["int summe;", `for (int i = 1; i <= ${n}; i++)`, "{", "    summe += i;", "}", "Console.WriteLine(summe);"],
        fix: "int summe = 0;", why: `Lokale Variablen haben in C# keinen Startwert. <code>summe += i</code> liest summe, bevor es einen Wert hat. Der Compiler bricht ab (CS0165: Verwendung der nicht zugewiesenen lokalen Variable).`, out: String((n * (n + 1)) / 2) }; },
    () => { const b = R(11, 40);
      return { goal: `nur bei einem Bestand unter 10 „Nachbestellen“ ausgeben (hier also nichts)`, line: 2, kind: "l",
        lines: [`int bestand = ${b};`, "if (bestand < 10);", "{", "    Console.WriteLine(\"Nachbestellen\");", "}"],
        fix: "if (bestand < 10)", why: `Das Semikolon direkt nach <code>if (…)</code> ist eine leere Anweisung: Das if steuert nur sie. Der Block darunter läuft <b>immer</b>. Der Compiler gibt höchstens eine Warnung (CS0642), das Programm läuft.`, out: "" }; },
    () => { const s = R(1, 4);
      return { goal: `„fertig“ ausgeben, wenn status gleich 3 ist`, line: 2, kind: "c",
        lines: [`int status = ${s};`, "if (status = 3)", "{", "    Console.WriteLine(\"fertig\");", "}"],
        fix: "if (status == 3)", why: `<code>=</code> ist eine Zuweisung, verglichen wird mit <code>==</code>. Eine Bedingung muss bool sein, status = 3 ergibt aber int. Der Compiler bricht ab (CS0029). In VBA ist = beides, in C# nicht.`, out: s === 3 ? "fertig" : "" }; },
    () => { const p = pick(["19.99", "4.50", "12.95"]), k = R(2, 5);
      return { goal: `den Stückpreis ${de(Number(p))} mit der Menge ${k} multiplizieren und ausgeben`, line: 2, kind: "c",
        lines: [`int menge = ${k};`, `int preis = ${p};`, "var gesamt = menge * preis;", "Console.WriteLine(gesamt);"],
        fix: `decimal preis = ${p}m;`, why: `${p} ist eine Kommazahl (double), int kann nur ganze Zahlen speichern. C# wandelt hier nicht automatisch um, weil Information verloren ginge: Kompilierfehler CS0266. Für Geld nimmt man <b>decimal</b> (Endung m), weil double kleine Rundungsfehler hat: Mit double käme bei 5 · 19,99 z. B. 99,94999999999999 heraus.`, out: (k * Number(p)).toFixed(2) }; },
    () => { const w = [R(2, 9), R(10, 30), R(31, 60)];
      return { goal: `das letzte Element des Arrays ausgeben (${w[2]})`, line: 4, kind: "r",
        lines: [`int[] w = { ${w.join(", ")} };`, "int n = w.Length;", "Console.WriteLine(\"Letzter Wert:\");", "Console.WriteLine(w[n]);"],
        fix: "Console.WriteLine(w[n - 1]);", why: `Das Array hat n = 3 Elemente mit den Indizes 0, 1, 2. w[n] ist w[3]: <b>IndexOutOfRangeException</b>. Die Zeile „Letzter Wert:“ wird vorher noch ausgegeben, dann stürzt das Programm ab.`, out: `Letzter Wert:\n${w[2]}` }; },
    () => { const s = R(20, 90);
      return { goal: `die Summe ${s} durch die Anzahl teilen und ausgeben`, line: 3, kind: "r",
        lines: [`int summe = ${s};`, "int anzahl = 0;", "int schnitt = summe / anzahl;", "Console.WriteLine(schnitt);"],
        fix: "if (anzahl > 0) { int schnitt = summe / anzahl; … }", fixedLines: [`int summe = ${s};`, "int anzahl = 0;", "if (anzahl > 0)", "    Console.WriteLine(summe / anzahl);"], why: `Ganzzahlige Division durch 0 wirft eine <b>DivideByZeroException</b>. Vor dem Teilen prüfen, ob anzahl größer 0 ist. (Bei double käme stattdessen „∞“ heraus, ohne Exception.)`, out: "" }; },
    () => { const n = R(3, 6);
      return { goal: `von ${n} bis 1 herunterzählen`, line: 5, kind: "l",
        lines: [`int i = ${n};`, "while (i > 0)", "{", "    Console.WriteLine(i);", "    i++;", "}"],
        fix: "    i--;", why: `i wird größer statt kleiner, die Bedingung i &gt; 0 bleibt wahr. Die Schleife läuft so gut wie endlos (erst nach über 2 Milliarden Durchläufen kippt i durch Überlauf ins Negative). Kein Compiler- oder Laufzeitfehler, sondern ein Logikfehler.`, out: Array.from({ length: n }, (_, k) => n - k).join("\n") }; },
    () => { const g = R(40, 60);
      return { goal: `für jede Punktzahl „bestanden“ oder „nicht bestanden“ liefern (Grenze ${g})`, line: 5, kind: "c",
        lines: ["static string Bewerte(int punkte)", "{", `    if (punkte >= ${g})`, "        return \"bestanden\";", "}", `Console.WriteLine(Bewerte(${g + 5}));`],
        fix: "    return \"nicht bestanden\";  (vor der schließenden Klammer)", noLine: true, fixedLines: ["static string Bewerte(int punkte)", "{", `    if (punkte >= ${g})`, "        return \"bestanden\";", "    return \"nicht bestanden\";", "}", `Console.WriteLine(Bewerte(${g + 5}));`], why: `Wenn punkte &lt; ${g} ist, erreicht die Methode das Ende ohne return. Eine Methode mit Rückgabetyp string muss auf <b>jedem</b> Weg etwas zurückgeben: Kompilierfehler CS0161. Die Zeile vor der schließenden Klammer (5) fehlt.`, out: "bestanden" }; },
  ];
  const bugFixed = (b) => b.fixedLines || b.lines.map((l, i) => (i + 1 === b.line ? b.fix : l));

  const G = {
    // Trace-Tabelle: Werte nach jedem Durchlauf
    csTrace() {
      const v = R(0, 2), a = R(2, 9), k = R(2, 3);
      const upd = [
        { s: `x = x * ${k} - i;`, f: (x, i) => x * k - i, ex: `x · ${k} − i` },
        { s: `x += i * ${k};`, f: (x, i) => x + i * k, ex: `x + i · ${k}` },
        { s: `if (x % 2 == 0) x = x / 2;\n    else x = 3 * x + 1;`, f: (x) => (x % 2 === 0 ? x / 2 : 3 * x + 1), ex: "gerade: halbieren, ungerade: 3x + 1" },
      ][v];
      const xs = [a]; for (let i = 1; i <= 3; i++) xs.push(upd.f(xs[i - 1], i));
      const src = `int x = ${a};\nfor (int i = 1; i <= 3; i++)\n{\n    ${upd.s}\n}\nConsole.WriteLine(x);`;
      return { t: "steps", q: `Verfolge das Programm mit einer Trace-Tabelle (Werte nach jedem Schleifendurchlauf):${code(src)}`,
        parts: [{ q: "Welchen Wert hat x nach dem 1. Durchlauf (i = 1)?", a: xs[1] }, { q: "… nach dem 2. Durchlauf (i = 2)?", a: xs[2] }, { q: "Was gibt das Programm am Ende aus?", a: xs[3] }],
        sol: `Regel pro Durchlauf: ${upd.ex}.${tbl(["Durchlauf", "i", "x danach"], [["Start", "–", a], ...[1, 2, 3].map((i) => [i, i, xs[i]])])}So eine Tabelle (Spalte je Variable, Zeile je Schritt) ist in Klausuren die sicherste Methode, Code ohne Computer auszuwerten.`,
        cs: { src, out: String(xs[3]) } };
    },
    csNested() {
      const a = R(2, 5), b = R(2, 5), v = R(0, 2);
      let z = 0; const inner = ["j < " + b, "j < i", "j <= i"][v];
      for (let i = 0; i < a; i++) for (let j = 0; v === 0 ? j < b : v === 1 ? j < i : j <= i; j++) z++;
      const src = `int z = 0;\nfor (int i = 0; i < ${a}; i++)\n{\n    for (int j = 0; ${inner}; j++)\n    {\n        z++;\n    }\n}\nConsole.WriteLine(z);`;
      const how = v === 0 ? `Die innere Schleife läuft immer ${b}-mal, die äußere ${a}-mal: ${a} · ${b} = ${z}.`
        : `Die innere Schleife hängt von i ab: ${Array.from({ length: a }, (_, i) => (v === 1 ? i : i + 1)).join(" + ")} = ${z}.`;
      return { t: "num", q: `Was gibt dieser Code aus?${code(src)}`, a: z, sol: `${how}<br>Bei verschachtelten Schleifen für jeden Wert von i einzeln zählen, wie oft die innere läuft.`, cs: { src, out: String(z) } };
    },
    csPrePost() {
      const a = R(2, 9), v = R(0, 2);
      const V = [
        { s: `int x = ${a};\nint y = x++ + ++x;\nConsole.WriteLine(y);`, r: a + (a + 2), sol: `x++ liefert erst den alten Wert ${a} und erhöht dann auf ${a + 1}. ++x erhöht zuerst auf ${a + 2} und liefert ${a + 2}. y = ${a} + ${a + 2} = <b>${2 * a + 2}</b>.` },
        { s: `int x = ${a};\nint y = x++;\nConsole.WriteLine(x + y);`, r: a + 1 + a, sol: `y bekommt den alten Wert ${a}, danach ist x = ${a + 1}. Ausgabe ${a + 1} + ${a} = <b>${2 * a + 1}</b>.` },
        { s: `int x = ${a};\nint y = --x * 2;\nConsole.WriteLine(y);`, r: (a - 1) * 2, sol: `--x verringert zuerst auf ${a - 1}, dann wird gerechnet: ${a - 1} · 2 = <b>${(a - 1) * 2}</b>.` },
      ][v];
      return { t: "num", q: `Was gibt dieser Code aus?${code(V.s)}`, a: V.r, sol: `${V.sol}<br><b>Merksatz:</b> x++ (Postfix) „erst benutzen, dann erhöhen“, ++x (Präfix) „erst erhöhen, dann benutzen“.`, cs: { src: V.s, out: String(V.r) } };
    },
    csDoWhile() {
      const a = R(5, 20), g = R(1, 4), v = R(0, 1);
      // v0: Bedingung von Anfang an falsch -> do-while läuft trotzdem einmal
      const lim = v === 0 ? a - R(1, 4) : a + R(5, 15);
      let x = a, n = 0; do { x += g; n++; } while (x < lim);
      const src = `int x = ${a};\nint n = 0;\ndo\n{\n    x += ${g};\n    n++;\n} while (x < ${lim});\nConsole.WriteLine(n);`;
      return { t: "num", q: `Wie oft läuft die Schleife, was wird also ausgegeben?${code(src)}`, a: n,
        sol: v === 0 ? `Die Bedingung ${a} &lt; ${lim} ist schon am Anfang falsch. Trotzdem läuft eine <b>do-while</b>-Schleife immer mindestens <b>einmal</b>, weil erst am Ende geprüft wird. Ausgabe 1.<br>Eine while-Schleife würde hier gar nicht laufen.`
          : `x steigt pro Durchlauf um ${g}: Nach ${n} Durchläufen ist x = ${x} und damit nicht mehr kleiner als ${lim}. Die Prüfung erfolgt jeweils am Ende des Durchlaufs.`,
        cs: { src, out: String(n) } };
    },
    csShort() {
      const x = R(1, 9), g = R(3, 6), v = R(0, 1);
      const op = v === 0 ? "||" : "&&";
      const left = x > g;
      const evalRight = v === 0 ? !left : left;
      const n = evalRight ? 1 : 0;
      const src = `int x = ${x};\nint n = 0;\nif (x > ${g} ${op} ++n > 0)\n{\n    Console.WriteLine("ja");\n}\nConsole.WriteLine(n);`;
      const cond = v === 0 ? left || true : left && true;
      const out = (cond ? "ja\n" : "") + n;
      return { t: "num", q: `Welchen Wert gibt die letzte Zeile (n) aus?${code(src)}`, a: n,
        sol: `x &gt; ${g} ist <b>${left ? "wahr" : "falsch"}</b>. ${v === 0 ? (left ? "Bei || steht das Ergebnis damit schon fest (wahr), der rechte Teil wird <b>nicht</b> ausgewertet." : "Bei || muss dann der rechte Teil geprüft werden, ++n wird ausgeführt.") : (left ? "Bei && muss dann auch der rechte Teil geprüft werden, ++n wird ausgeführt." : "Bei && steht das Ergebnis damit schon fest (falsch), der rechte Teil wird <b>nicht</b> ausgewertet.")} n = ${n}.<br>Das heißt <b>Kurzschlussauswertung</b>. Nützlich z. B. bei <code>i &lt; a.Length && a[i] &gt; 0</code>: Der Zugriff passiert nur, wenn der Index gültig ist.`,
        cs: { src, out } };
    },
    csCast() {
      const v = R(0, 4), d = R(2, 9);
      const V = [
        { s: `Console.WriteLine((int)${d}.9);`, r: d, sol: `Beim Umwandeln (Cast) von double in int wird der Nachkommateil <b>abgeschnitten</b>, nicht gerundet: ${d},9 → ${d}.` },
        { s: `Console.WriteLine((int)-${d}.9);`, r: -d, sol: `Auch bei negativen Zahlen wird abgeschnitten (Richtung 0): −${d},9 → −${d}, nicht −${d + 1}.` },
        { s: `Console.WriteLine(Math.Round(${d}.5));`, r: d % 2 === 0 ? d : d + 1, sol: `Math.Round rundet in C# standardmäßig auf die nächste <b>gerade</b> Zahl, wenn genau ,5 vorliegt („Banker's Rounding“): ${d},5 → ${d % 2 === 0 ? d : d + 1}. Kaufmännisch runden: <code>Math.Round(x, MidpointRounding.AwayFromZero)</code>.` },
        { s: `Console.WriteLine(${2 * d + 1} / 2 * 2.0);`, r: d * 2, sol: `Von links nach rechts: ${2 * d + 1} / 2 ist int / int = ${d}, dann ${d} · 2,0 = ${2 * d}. Der Rest ging schon im ersten Schritt verloren.` },
        { s: `Console.WriteLine(${2 * d + 1} / 2.0 * 2);`, r: 2 * d + 1, sol: `${2 * d + 1} / 2,0 ist eine double-Division = ${de((2 * d + 1) / 2)}, mal 2 = ${2 * d + 1}. Ein einziger double-Operand reicht, damit mit Kommastellen gerechnet wird.` },
      ][v];
      return { t: "num", q: `Was gibt dieser Code aus?${code(V.s)}`, a: V.r, sol: V.sol, cs: { src: V.s, out: String(V.r) } };
    },
    csChar() {
      const k = R(1, 5), v = R(0, 2), ch = pick(["A", "B", "a"]);
      const c0 = ch.charCodeAt(0);
      if (v === 0) {
        const src = `char c = '${ch}';\nConsole.WriteLine(c + ${k});`;
        return { t: "num", q: `Was gibt dieser Code aus? (Tipp: '${ch}' hat den Zeichencode ${c0})${code(src)}`, a: c0 + k,
          sol: `char + int ergibt in C# einen <b>int</b>: ${c0} + ${k} = ${c0 + k}. Ausgegeben wird die Zahl, nicht der Buchstabe. Für den Buchstaben: <code>(char)(c + ${k})</code> → '${String.fromCharCode(c0 + k)}'.`, cs: { src, out: String(c0 + k) } };
      }
      if (v === 1) {
        const src = `char c = '${ch}';\nc = (char)(c + ${k});\nConsole.WriteLine(c);`;
        const r = String.fromCharCode(c0 + k);
        return mcU(`Was gibt dieser Code aus?${code(src)}`, r, [String(c0 + k), `${ch}${k}`, String.fromCharCode(c0 + k + 1), "Fehler"],
          `c + ${k} ergibt den int ${c0 + k}. Der Cast <code>(char)</code> macht daraus wieder ein Zeichen: '${r}'.<br>Ohne Cast (<code>c = c + ${k};</code> oder <code>c += ${k};</code>) meldet der Compiler einen Fehler, weil int nicht automatisch in char umgewandelt wird. Erlaubt ist dagegen <code>c++</code>.`, { src, out: r });
      }
      const d = R(0, 9), src = `char z = '${d}';\nint wert = z - '0';\nConsole.WriteLine(wert * 2);`;
      return { t: "num", q: `Was gibt dieser Code aus?${code(src)}`, a: d * 2,
        sol: `Die Ziffernzeichen '0' bis '9' haben aufeinanderfolgende Codes (48 bis 57). '${d}' − '0' = ${48 + d} − 48 = ${d}. Mal 2 = ${d * 2}.<br>Genau so wandelt man ein Ziffernzeichen in seinen Zahlenwert um.`, cs: { src, out: String(d * 2) } };
    },
    csStringOps() {
      const w = pick(["Lagerplatz", "Bestellung", "Wareneingang", "Rechnung", "Schraube"]);
      const v = R(0, 3);
      if (v === 0) { const src = `string s = "${w}";\nConsole.WriteLine(s.Length);`; return { t: "num", q: `Was gibt dieser Code aus?${code(src)}`, a: w.length, sol: `Length zählt die Zeichen: „${w}“ hat ${w.length}.`, cs: { src, out: String(w.length) } }; }
      if (v === 1) { const st = R(1, 3), ln = R(2, 4), r = w.substr(st, ln), src = `string s = "${w}";\nConsole.WriteLine(s.Substring(${st}, ${ln}));`;
        return mcU(`Was gibt dieser Code aus?${code(src)}`, r, [w.substr(st - 1, ln), w.substr(st, ln + 1), w.substr(st + 1, ln), w.substring(st, ln)],
          `Substring(Start, Länge): Der Index beginnt bei <b>0</b>. Ab Position ${st} (${w[st]}) werden ${ln} Zeichen genommen: „${r}“.<br>${w.split("").map((c, i) => `${i}:${c}`).join(" ")}`, { src, out: r }); }
      if (v === 2) { const c = pick(w.slice(1).split("").filter((x) => x !== w[0].toLowerCase())), i = w.indexOf(c), src = `string s = "${w}";\nConsole.WriteLine(s.IndexOf('${c}'));`;
        return { t: "num", q: `Was gibt dieser Code aus?${code(src)}`, a: i, sol: `IndexOf liefert die Position des <b>ersten</b> Vorkommens, gezählt ab 0: ${w.split("").map((x, k) => (k === i ? `<b>${k}:${x}</b>` : `${k}:${x}`)).join(" ")}. Gibt es das Zeichen nicht, liefert IndexOf −1.`, cs: { src, out: String(i) } }; }
      const a = w, b = w.toUpperCase(), src = `string a = "${a}";\nstring b = "${b}";\nConsole.WriteLine(a == b);\nConsole.WriteLine(a.ToUpper() == b);`;
      return mcU(`Was gibt dieser Code aus (beide Zeilen)?${code(src)}`, "False, dann True", ["True, dann True", "False, dann False", "True, dann False"],
        `== vergleicht Texte Zeichen für Zeichen, dabei zählt die Groß- und Kleinschreibung: „${a}“ ≠ „${b}“ → False. Nach ToUpper() sind beide gleich → True.`, { src, out: "False\nTrue" });
    },
    csArr2D() {
      const m = [[R(1, 9), R(1, 9), R(1, 9)], [R(1, 9), R(1, 9), R(1, 9)]], v = R(0, 1);
      const decl = `int[,] m = { { ${m[0].join(", ")} }, { ${m[1].join(", ")} } };`;
      if (v === 0) { const r = R(0, 1), c = R(0, 2), src = `${decl}\nConsole.WriteLine(m[${r}, ${c}]);`;
        return { t: "num", q: `Was gibt dieser Code aus?${code(src)}`, a: m[r][c], sol: `m[Zeile, Spalte], beides ab 0 gezählt: Zeile ${r}, Spalte ${c} → ${m[r][c]}.${tbl(["", "Sp. 0", "Sp. 1", "Sp. 2"], m.map((row, i) => [`Z. ${i}`, ...row]))}`, cs: { src, out: String(m[r][c]) } }; }
      const col = R(0, 2), s = m[0][col] + m[1][col];
      const src = `${decl}\nint s = 0;\nfor (int i = 0; i < m.GetLength(0); i++)\n{\n    s += m[i, ${col}];\n}\nConsole.WriteLine(s);`;
      return { t: "num", q: `Was gibt dieser Code aus?${code(src)}`, a: s, sol: `GetLength(0) ist die Anzahl der Zeilen (2). Summiert wird Spalte ${col}: ${m[0][col]} + ${m[1][col]} = ${s}.`, cs: { src, out: String(s) } };
    },
    csRefParam() {
      const a = R(2, 9), b = R(2, 9), k = R(2, 5), v = R(0, 2);
      if (v === 0) {
        const src = `int x = ${a};\nVerdoppeln(x);\nConsole.WriteLine(x);\n\nstatic void Verdoppeln(int z)\n{\n    z = z * 2;\n}`;
        return { t: "num", q: `Was gibt dieser Code aus?${code(src)}`, a, sol: `int ist ein <b>Werttyp</b>: Die Methode bekommt eine <b>Kopie</b> von x. Sie verdoppelt nur ihre Kopie z, x bleibt ${a}.<br>Mit <code>ref</code> (static void Verdoppeln(ref int z), Aufruf Verdoppeln(ref x)) würde x selbst geändert.`, cs: { src, out: String(a) } };
      }
      if (v === 1) {
        const src = `int[] w = { ${a}, ${b} };\nErhoehen(w);\nConsole.WriteLine(w[0]);\n\nstatic void Erhoehen(int[] arr)\n{\n    arr[0] += ${k};\n}`;
        return { t: "num", q: `Was gibt dieser Code aus?${code(src)}`, a: a + k, sol: `Ein Array ist ein <b>Referenztyp</b>: Die Methode bekommt einen Verweis auf <b>dasselbe</b> Array. arr[0] += ${k} ändert also w[0]: ${a} + ${k} = ${a + k}.<br>Vergleiche mit int: Dort wird eine Kopie übergeben.`, cs: { src, out: String(a + k) } };
      }
      const src = `int x = ${a};\nTausche(ref x, ${b});\nConsole.WriteLine(x);\n\nstatic void Tausche(ref int z, int neu)\n{\n    z = neu;\n}`;
      return { t: "num", q: `Was gibt dieser Code aus?${code(src)}`, a: b, sol: `Mit <code>ref</code> wird kein Wert kopiert, sondern die Variable selbst übergeben. z = neu ändert also x: Ausgabe ${b}.`, cs: { src, out: String(b) } };
    },
    csBugLine() {
      let b; do b = pick(BUGS)(); while (b.noLine);
      const n = b.lines.length, opts = [`Zeile ${b.line}`];
      for (const i of shuffle(Array.from({ length: n }, (_, k) => k + 1))) if (i !== b.line && b.lines[i - 1].trim() !== "{" && b.lines[i - 1].trim() !== "}" && opts.length < 4) opts.push(`Zeile ${i}`);
      return { t: "mc", q: `Das Programm soll ${b.goal}. In welcher Zeile steckt der Fehler?${codeN(b.lines)}`, a: 0, opts,
        sol: `<b>Zeile ${b.line}</b> · ${KIND[b.kind]}<br>${b.why}<br>Korrektur: <code>${esc(b.fix)}</code>`, cs: { bug: b.lines.join("\n"), kind: b.kind, fixed: bugFixed(b).join("\n"), out: b.out } };
    },
    csErrKind() {
      const b = pick(BUGS)();
      return { t: "mc", q: `Das Programm soll ${b.goal}. Was für ein Fehler liegt vor?${codeN(b.lines)}`, a: ["c", "r", "l"].indexOf(b.kind), fixedOrder: true,
        opts: [KIND.c, KIND.r, KIND.l, "Kein Fehler"],
        sol: `<b>${KIND[b.kind]}</b> in Zeile ${b.line}.<br>${b.why}<br>Korrektur: <code>${esc(b.fix)}</code>`, cs: { bug: b.lines.join("\n"), kind: b.kind, fixed: bugFixed(b).join("\n"), out: b.out } };
    },
  };
  Object.assign(CS.gen, G);

  const ERR = `<p>In der Klausur gibt es drei Arten von Fehlern:</p>${tbl(["Art", "Wann?", "Beispiel"], [["<b>Kompilierfehler</b>", "Programm startet gar nicht", "int x = 1.5; · fehlendes return · = statt =="], ["<b>Laufzeitfehler</b>", "Absturz mit Exception beim Ausführen", "Index außerhalb des Arrays · Division durch 0 bei int"], ["<b>Logikfehler</b>", "läuft, aber Ergebnis falsch", "Ganzzahldivision · ; nach if · falsche Schleifengrenze"]])}`;

  CS.units.push({
    id: "c9", title: "Code lesen und Fehler finden", desc: "Trace-Tabellen, Fallen bei Typen und Operatoren, Parameter, Fehlersuche (65001)", exam: true,
    lessons: [
      L("c9-trace", "Code Schritt für Schritt verfolgen", [
        { h: "Die Trace-Tabelle", html: `<p>In der Klausur hast du keinen Computer. Code wertet man dann mit einer <b>Trace-Tabelle</b> aus: eine Spalte je Variable, eine Zeile je Schritt. Jede Zuweisung schreibst du als neue Zeile auf.</p>${code(`int x = 3;\nfor (int i = 1; i <= 3; i++)\n{\n    x = x * 2 - i;\n}`)}${tbl(["Schritt", "i", "x"], [["Start", "–", "3"], ["1", "1", "5"], ["2", "2", "8"], ["3", "3", "13"]])}` },
        { h: "Typische Fallen", html: `<ol><li><b>x++ und ++x:</b> Postfix liefert den alten Wert, Präfix den neuen.</li><li><b>do-while</b> läuft mindestens einmal, while vielleicht gar nicht.</li><li><b>&& und ||</b> werten den rechten Teil nur aus, wenn er das Ergebnis noch ändern kann.</li><li>Verschachtelte Schleifen: für jedes i die innere Schleife einzeln zählen.</li></ol>` },
      ], ["csTrace", "csNested", "csPrePost", "csDoWhile", "csTrace", "csShort", "csNested", "csPrePost", "csTrace", "csShort"]),
      L("c9-typen", "Typen, Zeichen und Texte", [
        { h: "Umwandeln und Runden", html: `<table class="mini"><tr><td>(int)3.9</td><td>3, wird abgeschnitten</td></tr><tr><td>(int)-3.9</td><td>−3, Richtung 0</td></tr><tr><td>Math.Round(2.5)</td><td>2, gerade Zahl bei ,5</td></tr><tr><td>7 / 2</td><td>3, Ganzzahldivision</td></tr><tr><td>7 / 2.0</td><td>3,5</td></tr></table>` },
        { h: "Zeichen und Texte", html: `<p>Ein <b>char</b> ist intern eine Zahl (Zeichencode): 'A' = 65, 'a' = 97, '0' = 48. Rechnet man mit char, entsteht ein int.</p>${code(`string s = "Lager";\ns.Length          // 5\ns.Substring(1, 3) // "age" (Start, Länge)\ns.IndexOf('g')    // 2\ns.ToUpper()       // "LAGER"`)}<p>Strings zählen wie Arrays ab <b>0</b>.</p>` },
        { h: "Zweidimensionale Arrays", html: `${code(`int[,] m = { { 1, 2, 3 }, { 4, 5, 6 } };\nm[1, 0]         // 4 (Zeile 1, Spalte 0)\nm.GetLength(0)  // 2 Zeilen\nm.GetLength(1)  // 3 Spalten`)}` },
      ], ["csCast", "csChar", "csStringOps", "csArr2D", "csCast", "csStringOps", "csChar", "csCast", "csArr2D", "csStringOps"]),
      L("c9-parameter", "Parameter: Kopie oder Verweis?", [
        { h: "Werttypen und Referenztypen", html: `<p><b>Werttypen</b> (int, double, bool, char, struct): Die Methode bekommt eine <b>Kopie</b>. Änderungen bleiben in der Methode.</p><p><b>Referenztypen</b> (Arrays, Listen, Objekte von Klassen): Die Methode bekommt einen <b>Verweis</b> auf dasselbe Objekt. Änderungen am Inhalt sieht auch der Aufrufer.</p><p>Mit <b>ref</b> übergibt man eine Variable selbst, dann ändert die Methode auch einen int des Aufrufers.</p><p class="muted small">string ist ein Referenztyp, aber unveränderlich: Jede „Änderung“ erzeugt einen neuen String.</p>` },
      ], ["csRefParam", "csRefParam", "csRefParam", "csRefParam",
        mc("Eine Methode bekommt eine List&lt;int&gt; und ruft darauf Add(5) auf. Sieht der Aufrufer die 5?", ["Ja, Listen sind Referenztypen", "Nein, es wird eine Kopie übergeben", "Nur mit ref", "Nur bei static-Methoden"], "Die Methode arbeitet auf derselben Liste."),
        "csRefParam"]),
      L("c9-fehler", "Fehler finden", [
        { h: "Drei Fehlerarten", html: ERR },
        { h: "So gehst du vor", html: `<ol><li>Was <b>soll</b> das Programm tun? Ergebnis vorher im Kopf ausrechnen.</li><li>Zeile für Zeile lesen: Passt der <b>Typ</b>? Hat jede Variable einen Wert?</li><li>Grenzen prüfen: erster und letzter Schleifendurchlauf, Index 0 und Length − 1.</li><li>Bedingungen: == statt =, kein ; hinter if und while.</li></ol>` },
      ], ["csBugLine", "csErrKind", "csBugLine", "csErrKind", "csBugLine", "csErrKind", "csBugLine", "csErrKind", "csBugLine", "csBugLine"]),
    ],
  });
})();
