// Codewerk – Bereich Programmieren mit C# (Vorbereitung auf Grundlagen der Informatik 1 und 2)
// Code wird hier gelesen und vorhergesagt, nicht ausgeführt. Zum Selbstschreiben: Visual Studio Code + .NET SDK (siehe Lektion 1).
(function () {
  const { R, RNZ, pick, shuffle, m } = window.U;
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const code = (s) => `<pre class="code"><code>${esc(s.trim())}</code></pre>`;
  const mc = (q, opts, sol) => ({ t: "mc", q, opts, a: 0, sol });
  const multi = (q, opts, a, sol) => ({ t: "multi", q, opts, a, sol });
  const mission = (q, opts) => ({ t: "mission", q, opts, sol: "" });
  const mcU = (q, right, wrongs, sol) => { const opts = [right]; for (const w of wrongs) if (!opts.includes(w)) opts.push(w); return { t: "mc", q, a: 0, opts, sol }; };
  const L = (id, title, learn, ex) => ({ id, title, topic: id, learn, ex });
  const idiv = (a, b) => Math.trunc(a / b);
  const imod = (a, b) => a % b; // C# rechnet wie JS: Vorzeichen des Dividenden

  const G = {
    csIntDiv() {
      const a = R(7, 50), b = R(2, 9);
      return { t: "num", q: `Was gibt dieser Code aus?${code(`int a = ${a};\nint b = ${b};\nConsole.WriteLine(a / b);`)}`, a: idiv(a, b),
        sol: `Bei <b>int / int</b> rechnet C# eine <b>Ganzzahldivision</b>: Der Nachkommateil wird abgeschnitten.<br>${a} / ${b} = ${(a / b).toFixed(3).replace(".", ",")} → ${idiv(a, b)}<br>Für Kommazahlen: <code>double</code> verwenden, z. B. <code>a / (double)b</code>.` };
    },
    csMod() {
      const a = R(10, 60), b = R(2, 9);
      return { t: "num", q: `Was gibt dieser Code aus?${code(`Console.WriteLine(${a} % ${b});`)}`, a: imod(a, b),
        sol: `<code>%</code> ist der Rest der Ganzzahldivision: ${a} = ${idiv(a, b)} · ${b} + <b>${imod(a, b)}</b><br>Typische Anwendung: gerade Zahl prüfen mit <code>x % 2 == 0</code>.` };
    },
    csDouble() {
      const a = R(7, 30), b = pick([2, 4, 5, 8]);
      return { t: "num", q: `Was gibt dieser Code aus?${code(`double x = ${a};\nConsole.WriteLine(x / ${b});`)}`, a: a / b,
        sol: `x ist ein double, also wird mit Kommastellen gerechnet: ${a} / ${b} = ${String(a / b).replace(".", ",")}` };
    },
    csVar() {
      const a = R(1, 9), b = R(1, 9), c = R(2, 4);
      return { t: "num", q: `Welchen Wert hat x am Ende?${code(`int x = ${a};\nx = x + ${b};\nx *= ${c};\nx--;`)}`, a: (a + b) * c - 1,
        sol: `x = ${a} → x + ${b} = ${a + b} → mal ${c} = ${(a + b) * c} → minus 1 = ${(a + b) * c - 1}<br><code>x *= ${c}</code> ist die Kurzform von <code>x = x * ${c}</code>, <code>x--</code> verringert um 1.` };
    },
    csConcat() {
      const n = pick(["Nico", "Lager", "Artikel"]), k = R(2, 9);
      return mcU(`Was gibt dieser Code aus?${code(`string s = "${n}";\nint n = ${k};\nConsole.WriteLine(s + n + 1);`)}`, `${n}${k}1`, [`${n}${k + 1}`, `${n} ${k + 1}`, "Fehler"],
        `Wird ein string mit + verbunden, wird von links nach rechts zusammengehängt: "${n}" + ${k} → "${n}${k}", dann + 1 → "${n}${k}1".<br>Für die Summe Klammern setzen: <code>s + (n + 1)</code>.`);
    },
    csBool() {
      const a = R(1, 20), b = R(1, 20);
      const exprs = [[`${a} > ${b} && ${b} > 5`, a > b && b > 5], [`${a} > ${b} || ${b} > 15`, a > b || b > 15], [`!(${a} == ${b})`, a !== b], [`${a} % 2 == 0`, a % 2 === 0]];
      const [e, v] = pick(exprs);
      return { t: "mc", q: `Was gibt dieser Code aus?${code(`Console.WriteLine(${e});`)}`, opts: ["True", "False"], a: v ? 0 : 1, fixedOrder: true,
        sol: `&& = und, || = oder, ! = nicht, == = gleich. Ergebnis: <b>${v ? "True" : "False"}</b> (C# schreibt bool-Werte groß).` };
    },
    csIf() {
      const x = R(-10, 30);
      const out = x > 20 ? "groß" : x > 0 ? "mittel" : "klein";
      return { t: "mc", q: `Was gibt dieser Code aus?${code(`int x = ${x};\nif (x > 20)\n    Console.WriteLine("groß");\nelse if (x > 0)\n    Console.WriteLine("mittel");\nelse\n    Console.WriteLine("klein");`)}`, opts: ["groß", "mittel", "klein"], a: ["groß", "mittel", "klein"].indexOf(out), fixedOrder: true,
        sol: `Die Bedingungen werden von oben nach unten geprüft, der erste Treffer gewinnt. x = ${x} → <b>${out}</b>` };
    },
    csSwitch() {
      const d = R(1, 7), names = ["", "Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
      const out = d >= 6 ? "Wochenende" : "Werktag";
      return { t: "mc", q: `Was gibt der Code für tag = ${d} aus?${code(`switch (tag)\n{\n    case 6:\n    case 7:\n        Console.WriteLine("Wochenende");\n        break;\n    default:\n        Console.WriteLine("Werktag");\n        break;\n}`)}`, opts: ["Wochenende", "Werktag"], a: out === "Wochenende" ? 0 : 1, fixedOrder: true,
        sol: `Tag ${d} (${names[d]}): ${d >= 6 ? "passt zu case 6/7" : "kein case passt → default"} → <b>${out}</b>` };
    },
    csForSum() {
      const a = R(1, 5), b = a + R(3, 8);
      let s = 0; for (let i = a; i <= b; i++) s += i;
      return { t: "num", q: `Welchen Wert hat summe am Ende?${code(`int summe = 0;\nfor (int i = ${a}; i <= ${b}; i++)\n{\n    summe += i;\n}`)}`, a: s,
        sol: `Die Schleife addiert ${a} + … + ${b} = ${s}.<br>Aufbau: <code>for (Start; Bedingung; Schritt)</code>. Achtung: <code>&lt;=</code> schließt ${b} ein.` };
    },
    csForCount() {
      const a = R(0, 3), b = R(5, 15), st = pick([1, 2, 3]);
      let n = 0; for (let i = a; i < b; i += st) n++;
      return { t: "num", q: `Wie oft wird "Hallo" ausgegeben?${code(`for (int i = ${a}; i < ${b}; i += ${st})\n{\n    Console.WriteLine("Hallo");\n}`)}`, a: n,
        sol: `i läuft: ${(() => { const r = []; for (let i = a; i < b; i += st) r.push(i); return r.join(", "); })()} → ${n} Durchläufe.<br><code>&lt;</code> schließt ${b} aus.` };
    },
    csWhile() {
      let x = pick([64, 100, 200, 1000, 50]), n = 0; const start = x; while (x > 1) { x = Math.trunc(x / 2); n++; }
      return { t: "num", q: `Welchen Wert hat zaehler am Ende?${code(`int x = ${start};\nint zaehler = 0;\nwhile (x > 1)\n{\n    x = x / 2;\n    zaehler++;\n}`)}`, a: n,
        sol: `x wird jedes Mal halbiert (Ganzzahldivision), bis x ≤ 1 ist: ${(() => { let y = start; const r = [y]; while (y > 1) { y = Math.trunc(y / 2); r.push(y); } return r.join(" → "); })()}<br>Das sind ${n} Durchläufe. So arbeitet auch die binäre Suche (log₂).` };
    },
    csArray() {
      const arr = Array.from({ length: R(4, 6) }, () => R(1, 20)); const i = R(0, arr.length - 1);
      return { t: "num", q: `Was gibt dieser Code aus?${code(`int[] zahlen = { ${arr.join(", ")} };\nConsole.WriteLine(zahlen[${i}]);`)}`, a: arr[i],
        sol: `Arrays zählen ab <b>0</b>: zahlen[0] = ${arr[0]}, … zahlen[${i}] = ${arr[i]}.<br>Das letzte Element hat den Index ${arr.length - 1} (Length − 1).` };
    },
    csArrayLoop() {
      const arr = Array.from({ length: R(4, 6) }, () => R(1, 30));
      const mode = pick(["max", "sum", "count"]);
      const lim = R(8, 20);
      const res = mode === "max" ? Math.max(...arr) : mode === "sum" ? arr.reduce((a, b) => a + b, 0) : arr.filter((x) => x > lim).length;
      const body = mode === "max" ? `int ergebnis = zahlen[0];\nforeach (int z in zahlen)\n{\n    if (z > ergebnis) ergebnis = z;\n}` : mode === "sum" ? `int ergebnis = 0;\nforeach (int z in zahlen)\n{\n    ergebnis += z;\n}` : `int ergebnis = 0;\nforeach (int z in zahlen)\n{\n    if (z > ${lim}) ergebnis++;\n}`;
      return { t: "num", q: `Welchen Wert hat ergebnis?${code(`int[] zahlen = { ${arr.join(", ")} };\n${body}`)}`, a: res,
        sol: mode === "max" ? `Die Schleife merkt sich den größten Wert: ${res}` : mode === "sum" ? `Summe aller Elemente: ${res}` : `Zählt alle Werte größer ${lim}: ${arr.filter((x) => x > lim).join(", ") || "keine"} → ${res}` };
    },
    csMethod() {
      const a = R(2, 9), b = R(2, 9);
      const kind = pick(["mal", "plus"]);
      const r = kind === "mal" ? a * b + 1 : a + 2 * b;
      return { t: "num", q: `Was gibt dieser Code aus?${code(`static int Rechne(int x, int y)\n{\n    return ${kind === "mal" ? "x * y + 1" : "x + 2 * y"};\n}\n\nConsole.WriteLine(Rechne(${a}, ${b}));`)}`, a: r,
        sol: `Beim Aufruf wird x = ${a} und y = ${b}. Die Methode gibt ${kind === "mal" ? `${a} · ${b} + 1` : `${a} + 2 · ${b}`} = ${r} zurück (Punkt vor Strich).` };
    },
    csRecFak() {
      const n = R(3, 6); let f = 1; for (let i = 2; i <= n; i++) f *= i;
      return { t: "num", q: `Was gibt dieser Code aus?${code(`static int Fak(int n)\n{\n    if (n <= 1) return 1;\n    return n * Fak(n - 1);\n}\n\nConsole.WriteLine(Fak(${n}));`)}`, a: f,
        sol: `Rekursion: Die Methode ruft sich selbst auf, bis der Abbruchfall n ≤ 1 erreicht ist.<br>Fak(${n}) = ${Array.from({ length: n }, (_, i) => n - i).join(" · ")} = ${f}` };
    },
    csRecFib() {
      const n = R(4, 9); const fib = [0, 1]; for (let i = 2; i <= n; i++) fib.push(fib[i - 1] + fib[i - 2]);
      return { t: "num", q: `Was gibt dieser Code aus?${code(`static int Fib(int n)\n{\n    if (n < 2) return n;\n    return Fib(n - 1) + Fib(n - 2);\n}\n\nConsole.WriteLine(Fib(${n}));`)}`, a: fib[n],
        sol: `Fibonacci: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34 …<br>Fib(${n}) = ${fib[n]}<br>Diese Version ist sehr langsam, weil sie Werte mehrfach berechnet. Abhilfe: dynamische Programmierung (Werte speichern), Thema in GdI 2.` };
    },
    csObject() {
      const s = R(10, 50), d = R(1, 9), k = R(1, 3);
      return { t: "num", q: `Was gibt dieser Code aus?${code(`Lager l = new Lager();\nl.Bestand = ${s};\nfor (int i = 0; i < ${k}; i++)\n    l.Einlagern(${d});\nConsole.WriteLine(l.Bestand);\n\nclass Lager\n{\n    public int Bestand;\n    public void Einlagern(int menge) { Bestand += menge; }\n}`)}`, a: s + k * d,
        sol: `Das Objekt l startet mit Bestand ${s}. Einlagern(${d}) wird ${k}-mal aufgerufen: ${s} + ${k} · ${d} = ${s + k * d}` };
    },
    csFixMc() {
      return pick([
        mc(`Warum lässt sich dieser Code nicht übersetzen?${code(`int x = 5\nConsole.WriteLine(x);`)}`, ["Nach int x = 5 fehlt das Semikolon", "Vor x fehlt das Schlüsselwort var", "WriteLine braucht einen String, keinen int", "x muss vor der Zuweisung deklariert werden"], "In C# endet jede Anweisung mit ;"),
        mc(`Was ist falsch?${code(`int zahl = "12";`)}`, ["Ein string kann nicht direkt in einem int gespeichert werden", "Nichts, C# wandelt \"12\" automatisch in 12 um", "Zahlen in Anführungszeichen braucht man nur bei double", "Der Code läuft, wirft aber zur Laufzeit eine Exception"], "C# ist streng typisiert. Umwandeln mit int.Parse(\"12\")."),
        mc(`Dieser Code stürzt ab. Warum?${code(`int[] a = { 1, 2, 3 };\nConsole.WriteLine(a[3]);`)}`, ["Index 3 gibt es nicht, gültig sind 0 bis 2", "a[3] gibt 0 aus, weil das Element leer ist", "Der Compiler meldet den Fehler schon beim Übersetzen", "Arrays muss man vor dem Zugriff mit new anlegen"], "IndexOutOfRangeException: Der höchste Index ist Length − 1."),
        mc(`Diese Schleife endet nie. Warum?${code(`int i = 0;\nwhile (i < 10)\n{\n    Console.WriteLine(i);\n}`)}`, ["i wird nie erhöht", "Die Bedingung muss i <= 10 heißen", "while prüft erst am Ende, deshalb läuft es weiter", "i ist außerhalb der Schleife deklariert"], "Ohne i++ bleibt die Bedingung immer wahr: Endlosschleife."),
        mc(`Was ist das Problem?${code(`if (x = 5)\n{\n    Console.WriteLine("fünf");\n}`)}`, ["= ist eine Zuweisung, zum Vergleichen braucht man ==", "Nichts, x = 5 ist wahr, also wird „fünf“ ausgegeben", "Es fehlt ein else-Zweig, ohne den if nicht übersetzt", "Die Bedingung braucht doppelte Klammern: if ((x = 5))"], "Vergleich mit ==, Zuweisung mit =."),
      ]);
    },
    csTypeMc() {
      return pick([
        mc("Welcher Datentyp passt für einen Preis wie 19,99 €?", ["decimal (oder double)", "int (in Cent gerechnet ist das am üblichsten)", "float", "string mit Formatierung"], "Für Geld nimmt man in C# meist decimal, weil es genau rechnet. double geht auch, hat aber kleine Rundungsfehler."),
        mc("Welcher Datentyp passt für „Ist der Artikel auf Lager?“", ["bool", "int (0 oder 1)", "string (\"ja\"/\"nein\")", "char ('j'/'n')"], "Ja/Nein-Werte sind bool (true/false)."),
        mc("Welcher Datentyp passt für einen Artikelnamen?", ["string", "char[] (Zeichenarray)", "char", "object"], "Texte sind string, ein einzelnes Zeichen wäre char."),
        mc("Welcher Datentyp passt für eine Stückzahl?", ["int", "double", "decimal", "long (immer nötig bei Mengen)"], "Ganze Zahlen sind int."),
      ]);
    },
    csBigO() {
      return pick([
        mc("Eine Schleife geht einmal über eine Liste mit n Elementen. Welche Laufzeit?", ["O(n)", "O(1)", "O(n²)", "O(log n)"], "Ein Durchlauf pro Element: linear."),
        mc("Zwei verschachtelte Schleifen über je n Elemente. Welche Laufzeit?", ["O(n²)", "O(n)", "O(log n)", "O(1)"], "n mal n Durchläufe: quadratisch."),
        mc("Binäre Suche in einer sortierten Liste. Welche Laufzeit?", ["O(log n)", "O(n)", "O(n²)", "O(1)"], "Die Hälfte wird jedes Mal verworfen: logarithmisch."),
        mc("Zugriff auf zahlen[5] in einem Array. Welche Laufzeit?", ["O(1)", "O(n)", "O(log n)", "O(n²)"], "Direkter Zugriff über den Index ist konstant schnell."),
      ]);
    },
    csFill() {
      const cases = [
        () => { const n = R(5, 12); return { code: `int summe = 0;\nfor (int i = 1; i ___ ${n}; i++)\n    summe += i;\n// summe soll 1 + 2 + … + ${n} sein`, right: "<=", wrong: ["<", ">=", "=="], why: `Mit &lt;= läuft i bis einschließlich ${n}. Mit &lt; würde ${n} fehlen.` }; },
        () => ({ code: `int x = 14;\nif (x ___ 2 == 0)\n    Console.WriteLine("gerade");`, right: "%", wrong: ["/", "*", "+"], why: "Der Rest (%) bei Division durch 2 ist bei geraden Zahlen 0." }),
        () => ({ code: `___ preis = 19.99m;\n// Geldbetrag ohne Rundungsfehler`, right: "decimal", wrong: ["int", "bool", "string"], why: "decimal rechnet genau, das m am Ende markiert eine decimal-Zahl." }),
        () => ({ code: `string name = "Nico";\nConsole.WriteLine("Hallo " ___ name);`, right: "+", wrong: ["-", "*", "&&"], why: "Texte werden mit + verbunden." }),
        () => ({ code: `int[] werte = { 4, 9, 2 };\nint letzter = werte[___];`, right: "werte.Length - 1", wrong: ["werte.Length", "3", "-1"], why: "Der letzte Index ist Length − 1 (hier 2)." }),
        () => ({ code: `static ___ Verdoppeln(int x)\n{\n    return x * 2;\n}`, right: "int", wrong: ["void", "string", "bool"], why: "Die Methode gibt eine ganze Zahl zurück, also Rückgabetyp int. void hieße: gibt nichts zurück." }),
        () => ({ code: `bool aufLager = bestand > 0 ___ gesperrt == false;\n// auf Lager UND nicht gesperrt`, right: "&&", wrong: ["||", "==", "!"], why: "&& ist das logische Und." }),
        () => ({ code: `while (versuche ___ 3)\n{\n    versuche++;\n}\n// genau 3 Durchläufe, Start bei 0`, right: "<", wrong: ["<=", ">", "!="], why: "Bei Start 0 und &lt; 3 laufen 0, 1, 2: genau 3 Durchläufe." }),
        () => ({ code: `Artikel a = ___ Artikel();`, right: "new", wrong: ["create", "class", "this"], why: "Objekte werden mit new erzeugt." }),
        () => ({ code: `static int Fak(int n)\n{\n    if (n <= 1) ___ 1;\n    return n * Fak(n - 1);\n}`, right: "return", wrong: ["break", "continue", "exit"], why: "Der Abbruchfall gibt mit return direkt 1 zurück." }),
        () => ({ code: `class Gabelstapler ___ Fahrzeug\n{\n}\n// Gabelstapler erbt von Fahrzeug`, right: ":", wrong: ["extends", "->", "="], why: "In C# steht für Vererbung ein Doppelpunkt (Java nutzt extends)." }),
        () => ({ code: `List<string> namen = new List<string>();\nnamen.___("Lea");`, right: "Add", wrong: ["Push", "Append", "Insert()"], why: "Listen bekommen mit Add ein neues Element." }),
      ];
      const c = pick(cases)();
      return mcU(`Was gehört in die Lücke ___?${code(c.code)}`, `<code>${esc(c.right)}</code>`, c.wrong.map((w) => `<code>${esc(w)}</code>`), c.why);
    },
    csBinSearch() {
      const arr = Array.from(new Set(Array.from({ length: 15 }, () => R(1, 99)))).sort((a, b) => a - b);
      const target = pick(arr); let lo = 0, hi = arr.length - 1, steps = 0;
      while (lo <= hi) { steps++; const mid = Math.floor((lo + hi) / 2); if (arr[mid] === target) break; if (arr[mid] < target) lo = mid + 1; else hi = mid - 1; }
      return { t: "num", q: `Binäre Suche nach ${target} in [${arr.join(", ")}]. Wie viele Elemente werden verglichen (Mitte = (links + rechts) / 2, abgerundet)?`, a: steps,
        sol: `Jedes Mal wird das mittlere Element geprüft und die Hälfte verworfen. Hier: ${steps} Vergleiche. Eine lineare Suche hätte bis zu ${arr.length} gebraucht.` };
    },
  };

  const units = [
    {
      id: "c1", title: "Grundlagen", desc: "Programme, Variablen, Datentypen, Operatoren", exam: true,
      lessons: [
        L("c1-start", "Dein erstes C#-Programm", [
          { h: "Warum C#?", html: `<p>An der FernUni wird in Grundlagen der Informatik 1 und 2 mit <b>C#</b> programmiert (laut Modulbeschreibung). C# kommt von Microsoft und ist im Business-Umfeld weit verbreitet.</p><p>In dieser App liest du Code und sagst vorher, was passiert. Das ist die wichtigste Grundfähigkeit. Zum Selberschreiben brauchst du einen PC.</p>` },
          { h: "Hallo Welt", html: `${code(`Console.WriteLine("Hallo Welt");`)}<p>Das gibt „Hallo Welt“ aus. Jede Anweisung endet mit <b>;</b></p><p>Kommentare (werden ignoriert):</p>${code(`// einzeilig\n/* mehrzeilig */`)}` },
          { h: "So programmierst du am PC", html: `<ol><li><b>Visual Studio Code</b> installieren (kostenlos)</li><li><b>.NET SDK</b> von Microsoft installieren (kostenlos)</li><li>Im Terminal: <code>dotnet new console</code>, dann <code>dotnet run</code></li></ol><p class="tip">Claude kann dich dabei Schritt für Schritt begleiten. Welche Version und Entwicklungsumgebung das Modul empfiehlt, steht in den Studienunterlagen.</p>` },
          { h: "Brücke von VBA", html: `<table class="mini"><tr><td><b>VBA</b></td><td><b>C#</b></td></tr><tr><td>Dim x As Integer</td><td>int x;</td></tr><tr><td>If … Then … End If</td><td>if (…) { … }</td></tr><tr><td>For i = 1 To 10 … Next</td><td>for (int i = 1; i &lt;= 10; i++) { … }</td></tr><tr><td>MsgBox "Hi"</td><td>Console.WriteLine("Hi");</td></tr><tr><td>' Kommentar</td><td>// Kommentar</td></tr></table>` },
        ], [
          mc("Womit endet in C# jede Anweisung?", ["Mit einem Semikolon ;", "Mit einem Punkt", "Mit End", "Mit einer neuen Zeile"], "Das Semikolon trennt Anweisungen."),
          mc("Was ist das C#-Gegenstück zu VBA „MsgBox“ in einer Konsolenanwendung?", ["Console.WriteLine", "Console.Print", "MessageBox.Write", "System.Out.Println"], "Console.WriteLine gibt Text in der Konsole aus."),
          "csFixMc",
          mission("<b>Praxis-Mission:</b> Richte C# am PC ein. Installiere Visual Studio Code und das .NET SDK und bring „Hallo Welt“ zum Laufen. Lass dich von Claude begleiten, wenn etwas hakt.", ["VS Code installiert", ".NET SDK installiert", "Projekt mit dotnet new console erstellt", "dotnet run zeigt „Hello, World!“", "Text geändert und neu gestartet"]),
        ]),
        L("c1-variablen", "Variablen und Datentypen", [
          { h: "Variablen", html: `<p>Eine Variable ist ein benannter Speicherplatz mit festem <b>Typ</b>:</p>${code(`int stueck = 12;\ndouble preis = 19.99;\nstring name = "Pumpe";\nbool aufLager = true;`)}<p>Kommazahlen schreibt man im Code mit <b>Punkt</b>.</p>` },
          { h: "Wichtige Typen", html: `<table class="mini"><tr><td>int</td><td>ganze Zahl</td></tr><tr><td>double</td><td>Kommazahl</td></tr><tr><td>decimal</td><td>genaue Kommazahl (Geld)</td></tr><tr><td>bool</td><td>true / false</td></tr><tr><td>char</td><td>ein Zeichen: 'A'</td></tr><tr><td>string</td><td>Text: "Hallo"</td></tr></table><p>C# ist <b>streng typisiert</b>: In einen int passt kein Text.</p>` },
        ], ["csTypeMc", "csVar", "csTypeMc", "csVar", "csConcat", "csTypeMc", "csFixMc", "csVar"]),
        L("c1-operatoren", "Rechnen und vergleichen", [
          { h: "Rechenoperatoren", html: `<table class="mini"><tr><td>+ − * /</td><td>wie gewohnt, Punkt vor Strich</td></tr><tr><td>%</td><td>Rest (Modulo)</td></tr><tr><td>++ / −−</td><td>um 1 erhöhen / verringern</td></tr><tr><td>+= −= *=</td><td>Kurzformen</td></tr></table><p class="warn"><b>Falle:</b> int / int rechnet ohne Nachkommastellen. 7 / 2 ergibt 3.</p>` },
          { h: "Vergleiche und Logik", html: `<table class="mini"><tr><td>== !=</td><td>gleich, ungleich</td></tr><tr><td>&lt; &gt; &lt;= &gt;=</td><td>kleiner, größer …</td></tr><tr><td>&& || !</td><td>und, oder, nicht</td></tr></table><p>Das Ergebnis ist ein bool: True oder False.</p>` },
        ], ["csIntDiv", "csMod", "csDouble", "csBool", "csIntDiv", "csMod", "csBool", "csConcat"]),
      ],
    },
    {
      id: "c2", title: "Kontrollstrukturen", desc: "Verzweigungen und Schleifen", exam: true,
      lessons: [
        L("c2-if", "Verzweigungen: if und switch", [
          { h: "if / else", html: `${code(`if (bestand < 10)\n{\n    Console.WriteLine("Nachbestellen");\n}\nelse\n{\n    Console.WriteLine("Genug da");\n}`)}<p>Mehrere Fälle mit <b>else if</b>. Geprüft wird von oben nach unten, der erste Treffer zählt.</p>` },
          { h: "switch", html: `${code(`switch (status)\n{\n    case 1: Console.WriteLine("offen"); break;\n    case 2: Console.WriteLine("in Arbeit"); break;\n    default: Console.WriteLine("unbekannt"); break;\n}`)}<p>Praktisch, wenn ein Wert mit vielen festen Möglichkeiten verglichen wird.</p>` },
        ], ["csIf", "csSwitch", "csIf", "csBool", "csSwitch", "csIf", "csFixMc", "csIf"]),
        L("c2-schleifen", "Schleifen: for, while, foreach", [
          { h: "for", html: `${code(`for (int i = 0; i < 5; i++)\n{\n    Console.WriteLine(i);\n}`)}<p>Gibt 0 bis 4 aus. Aufbau: Start; Bedingung; Schritt.</p>` },
          { h: "while", html: `${code(`while (bestand > 0)\n{\n    bestand--;\n}`)}<p>Läuft, solange die Bedingung wahr ist. Vorsicht vor Endlosschleifen.</p>` },
          { h: "foreach", html: `${code(`foreach (int z in zahlen)\n{\n    summe += z;\n}`)}<p>Geht jedes Element einer Liste oder eines Arrays durch.</p>` },
        ], ["csForSum", "csForCount", "csWhile", "csForSum", "csForCount", "csWhile", "csFixMc", "csForSum"]),
      ],
    },
    {
      id: "c3", title: "Methoden und Arrays", desc: "Code strukturieren und Daten sammeln", exam: true,
      lessons: [
        L("c3-arrays", "Arrays und Listen", [
          { h: "Arrays", html: `${code(`int[] zahlen = { 4, 8, 15 };\nConsole.WriteLine(zahlen[0]);   // 4\nConsole.WriteLine(zahlen.Length); // 3`)}<p>Der Index beginnt bei <b>0</b>. Die Größe ist fest.</p>` },
          { h: "Listen", html: `${code(`List<string> artikel = new List<string>();\nartikel.Add("Pumpe");\nartikel.Add("Ventil");\nConsole.WriteLine(artikel.Count); // 2`)}<p>Listen können wachsen und schrumpfen.</p>` },
        ], ["csArray", "csArrayLoop", "csArray", "csArrayLoop", "csFixMc", "csArrayLoop", "csArray", "csArrayLoop"]),
        L("c3-methoden", "Methoden", [
          { h: "Methoden definieren", html: `${code(`static decimal Brutto(decimal netto)\n{\n    return netto * 1.19m;\n}\n\nConsole.WriteLine(Brutto(100m)); // 119,00`)}<p class="muted small">Für Geld nimmt man decimal (Endung m). Mit double käme hier wegen Rundungsfehlern 118,99999999999999 heraus.</p><p><b>Rückgabetyp</b> (decimal), <b>Name</b>, <b>Parameter</b> in Klammern. <code>void</code> heißt: gibt nichts zurück.</p>` },
          { h: "Warum Methoden?", html: `<ol><li>Code nicht doppelt schreiben</li><li>Große Aufgaben in kleine teilen</li><li>Einzeln testen</li></ol><p>Wie VBA-Functions und Subs.</p>` },
        ], ["csMethod", "csMethod", "csArrayLoop", "csMethod", "csFixMc", "csMethod", "csIntDiv", "csMethod"]),
      ],
    },
    {
      id: "c4", title: "Objektorientierung", desc: "Klassen, Objekte, Vererbung (GdI 2)", exam: true,
      lessons: [
        L("c4-klassen", "Klassen und Objekte", [
          { h: "Bauplan und Exemplar", html: `<p>Eine <b>Klasse</b> ist ein Bauplan, ein <b>Objekt</b> ein konkretes Exemplar davon.</p>${code(`Artikel a = new Artikel();\na.Name = "Pumpe";\na.Einlagern(5);\n\nclass Artikel\n{\n    public string Name;\n    public int Bestand;\n\n    public void Einlagern(int menge)\n    {\n        Bestand += menge;\n    }\n}`)}<p class="muted small">Bei Programmen ohne Main-Methode (Top-Level-Anweisungen) müssen Klassen <b>nach</b> den Anweisungen stehen oder in einer eigenen Datei, sonst meldet der Compiler einen Fehler.</p>` },
          { h: "Kapselung", html: `<p>Daten sollten nicht beliebig von außen geändert werden. Mit <b>private</b> und <b>Properties</b> schützt man sie:</p>${code(`private int bestand;\npublic int Bestand\n{\n    get { return bestand; }\n}`)}<p>So kann der Bestand nur über Methoden wie Einlagern geändert werden.</p>` },
        ], ["csObject", "csObject",
          { t: "multi", q: "Welche Aussagen zu Klassen und Objekten in C# stimmen?", opts: ["Eine Klasse ist der Bauplan, ein Objekt ein konkretes Exemplar", "Mit new wird eine neue Klasse definiert", "Zwei Objekte derselben Klasse teilen sich ihre Felder", "Objekte enthalten nur Methoden, Felder gibt es nur in Klassen", "Von einer Klasse kann es nur ein Objekt geben"], a: [0], sol: "Klasse = Bauplan mit Feldern und Methoden, Objekt = Exemplar, erzeugt mit <b>new</b>.<br>Jedes Objekt hat eigene Felder (außer static-Feldern), und von einer Klasse kann es beliebig viele Objekte geben.<br>Falsch: new erzeugt ein Objekt; Klassen definiert man mit class.<br>Falsch: Jedes Objekt hat eigene Feldwerte." },
          mc("Wofür steht das Schlüsselwort new?", ["Es erzeugt ein neues Objekt", "Es löscht ein Objekt", "Es startet das Programm", "Es kommentiert Code aus"], "new Artikel() legt ein neues Artikel-Objekt im Speicher an."),
          mc("Was bedeutet Kapselung?", ["Interne Daten schützen und nur über definierte Methoden ändern", "Eine Klasse von einer anderen erben lassen", "Mehrere Methoden mit gleichem Namen anbieten", "Daten in eine eigene Datei auslagern"], "Kapselung verhindert ungültige Zustände, z. B. negativen Bestand."),
          "csObject"]),
        L("c4-vererbung", "Vererbung und Schnittstellen", [
          { h: "Vererbung", html: `${code(`class Fahrzeug\n{\n    public int Raeder;\n}\n\nclass Gabelstapler : Fahrzeug\n{\n    public int Hubhoehe;\n}`)}<p>Gabelstapler <b>erbt</b> alles von Fahrzeug und ergänzt eigene Felder. „Ein Gabelstapler <b>ist ein</b> Fahrzeug.“</p>` },
          { h: "Schnittstellen", html: `${code(`interface IDruckbar\n{\n    void Drucken();\n}`)}<p>Ein Interface legt fest, <b>was</b> eine Klasse können muss, nicht <b>wie</b>. Verschiedene Klassen können dasselbe Interface umsetzen.</p>` },
        ], [
          mc("Welche Beziehung beschreibt Vererbung?", ["„ist ein“", "„hat ein“", "„kennt ein“", "„löscht ein“"], "Ein Gabelstapler ist ein Fahrzeug."),
          { t: "multi", q: "Welche Aussagen zu Interfaces in C# stimmen?", opts: ["Ein Interface legt fest, welche Methoden eine Klasse anbieten muss", "Eine Klasse kann mehrere Interfaces implementieren", "Man kann direkt ein Objekt eines Interfaces mit new erzeugen", "Interfaces erlauben, verschiedene Klassen einheitlich zu behandeln", "Ein Interface ersetzt die Vererbung von einer Oberklasse vollständig"], a: [0, 1, 3], sol: "Interface = <b>Vertrag</b>; eine Klasse kann mehrere implementieren; man kann Objekte über das Interface einheitlich ansprechen.<br>Von einem Interface erzeugt man kein Objekt direkt, und Klassenvererbung bleibt daneben möglich." },
          multi("Was gilt für eine Unterklasse in C#?", ["Sie kann öffentliche Methoden der Oberklasse nutzen", "Sie kann direkt auf private Felder der Oberklasse zugreifen", "Sie kann eigene Felder und Methoden ergänzen", "Sie kann von mehreren Klassen gleichzeitig erben", "Sie kann eine virtual-Methode mit override überschreiben"], [0, 2, 4], "Eine Unterklasse erbt die öffentlichen (und protected) Mitglieder, kann <b>ergänzen</b> und <b>virtual-Methoden überschreiben</b>.<br>Private Felder sind für sie nicht direkt zugänglich, und C# erlaubt nur <b>eine</b> Oberklasse (mehrere Interfaces sind möglich)."),
          mc("Ein Lager „hat“ viele Artikel. Ist das Vererbung?", ["Nein, das ist eine „hat ein“-Beziehung (Komposition / Assoziation)", "Ja, Artikel erben vom Lager", "Ja, das Lager erbt von Artikel", "Nein, das ist eine Schnittstelle"], "Vererbung nur bei „ist ein“."),
        ]),
      ],
    },
    {
      id: "c5", title: "Algorithmen und Rekursion", desc: "Suchen, Sortieren, Laufzeit, Rekursion", exam: true,
      lessons: [
        L("c5-rekursion", "Rekursion", [
          { h: "Eine Methode ruft sich selbst auf", html: `${code(`static int Fak(int n)\n{\n    if (n <= 1) return 1;      // Abbruchfall\n    return n * Fak(n - 1);    // rekursiver Aufruf\n}`)}<p>Jede Rekursion braucht einen <b>Abbruchfall</b>, sonst läuft sie endlos (Stack Overflow).</p>` },
          { h: "Dynamische Programmierung", html: `<p>Manche Rekursionen berechnen dieselben Werte immer wieder (z. B. Fibonacci). Speichert man Zwischenergebnisse, wird es viel schneller.</p><p>Laut Modulbeschreibung ein Schwerpunkt in GdI 2.</p>` },
        ], ["csRecFak", "csRecFib", "csRecFak", "csRecFib",
          mc("Was passiert bei einer Rekursion ohne Abbruchfall?", ["Sie ruft sich immer wieder auf, bis der Stack überläuft", "Sie endet nach dem ersten Aufruf mit dem Wert 0", "Der Compiler erkennt das und meldet einen Fehler", "Sie läuft endlos, ohne dass Speicher verbraucht wird"], "Ohne Abbruchfall: Stack Overflow."),
          "csRecFak"]),
        L("c5-suchen", "Suchen, Sortieren und Laufzeit", [
          { h: "Suchen", html: `<p><b>Lineare Suche:</b> jedes Element nacheinander prüfen, O(n).</p><p><b>Binäre Suche:</b> nur bei sortierten Daten; Mitte prüfen, Hälfte verwerfen, O(log n). Bei 1 Million Einträgen etwa 20 Schritte.</p>` },
          { h: "Sortieren", html: `<p><b>Bubble Sort:</b> Nachbarn vergleichen und tauschen, einfach, aber O(n²).</p><p><b>Merge Sort / Quick Sort:</b> teilen und herrschen, meist O(n log n).</p>` },
          { h: "O-Notation", html: `<table class="mini"><tr><td>O(1)</td><td>konstant</td></tr><tr><td>O(log n)</td><td>logarithmisch</td></tr><tr><td>O(n)</td><td>linear</td></tr><tr><td>O(n log n)</td><td>gute Sortierverfahren</td></tr><tr><td>O(n²)</td><td>quadratisch</td></tr></table>` },
        ], ["csBigO", "csBinSearch", "csBigO", "csWhile", "csBinSearch", "csBigO",
          mc("Warum funktioniert die binäre Suche nur auf sortierten Daten?", ["Nur dann weiß man, in welcher Hälfte der Wert liegen muss", "Nur dann sind die Indizes der Elemente fortlaufend", "Nur dann gibt es keine doppelten Werte", "Nur dann ist die Mitte genau berechenbar"], "Die Entscheidung links/rechts setzt Sortierung voraus."),
          "csBinSearch"]),
      ],
    },
    {
      id: "c6", title: "Code selbst zusammenbauen", desc: "Zeilen ordnen und Lücken füllen: der Schritt vom Lesen zum Schreiben", exam: true,
      lessons: [
        L("c6-ordnen", "Code in die richtige Reihenfolge", [
          { h: "So funktioniert es", html: `<p>Du bekommst die Zeilen eines Programms durcheinander. Tippe sie in der richtigen Reihenfolge an. Tippst du eine gewählte Zeile erneut an, wandert sie zurück.</p><p>So übst du den <b>Aufbau</b> von Programmen, ohne dich um Tippfehler zu kümmern.</p>` },
          { h: "Worauf achten?", html: `<ol><li>Variablen müssen <b>vor</b> ihrer Nutzung deklariert sein.</li><li>Zu jeder öffnenden <b>{</b> gehört eine schließende <b>}</b>.</li><li>Die Einrückung zeigt, was in einem Block steht.</li><li>Ausgaben nach einer Schleife stehen <b>nach</b> der schließenden Klammer.</li></ol>` },
        ], [
          { t: "order", q: "Bringe die Zeilen in die richtige Reihenfolge: Das Programm soll die Summe von 1 bis 10 ausgeben.", lines: ["int summe = 0;", "for (int i = 1; i <= 10; i++)", "{", "    summe += i;", "}", "Console.WriteLine(summe);"], sol: "Erst die Variable anlegen, dann die Schleife mit ihrem Block, zum Schluss die Ausgabe." },
          { t: "order", q: "Ordne die Zeilen: Wenn der Bestand unter 10 liegt, soll „Nachbestellen“ ausgegeben werden, sonst „OK“.", lines: ["int bestand = 7;", "if (bestand < 10)", "    Console.WriteLine(\"Nachbestellen\");", "else", "    Console.WriteLine(\"OK\");"], sol: "Variable, Bedingung, Anweisung für wahr, else, Anweisung für falsch." },
          { t: "order", q: "Ordne die Zeilen zu einer Methode, die das Maximum zweier Zahlen zurückgibt.", lines: ["static int Max(int a, int b)", "{", "    if (a > b)", "        return a;", "    return b;", "}"], sol: "Methodenkopf, Block öffnen, Vergleich, beide return-Fälle, Block schließen." },
          { t: "order", q: "Ordne die Zeilen: Alle Zahlen eines Arrays ausgeben, die gerade sind.", lines: ["int[] zahlen = { 3, 8, 5, 12 };", "foreach (int z in zahlen)", "{", "    if (z % 2 == 0)", "        Console.WriteLine(z);", "}"], sol: "Array anlegen, foreach-Schleife, darin die Prüfung mit Modulo." },
          { t: "order", q: "Ordne die Zeilen: Zählen, wie oft eine Zahl halbiert werden kann, bis sie 1 ist.", lines: ["int x = 64;", "int schritte = 0;", "while (x > 1)", "{", "    x = x / 2;", "    schritte++;", "}", "Console.WriteLine(schritte);"], sol: "Beide Variablen zuerst, dann die while-Schleife, die Ausgabe nach dem Block." },
          { t: "order", q: "Ordne die Zeilen zu einer Klasse mit Feld und Methode.", lines: ["class Konto", "{", "    public decimal Saldo;", "    public void Einzahlen(decimal betrag)", "    {", "        Saldo += betrag;", "    }", "}"], sol: "Klassenkopf, Block, Feld, Methodenkopf, Methodenblock, Blöcke schließen." },
        ]),
        L("c6-luecken", "Lücken im Code füllen", [
          { h: "Lückentexte", html: `<p>Hier fehlt im Code ein Stück (markiert mit <code>___</code>). Wähle, was dort stehen muss, damit das Programm tut, was es soll.</p><p>Das trainiert genau die Stellen, an denen Anfänger oft Fehler machen: Bedingungen, Grenzen, Datentypen.</p>` },
        ], ["csFill", "csFill", "csFill", "csFill", "csFill", "csFill", "csFill", "csFill"]),
      ],
    },
  ];

  window.CW_AREAS.push({ id: "cs", title: "Programmieren mit C#", short: "C#", icon: "code", desc: "Code lesen und verstehen für Grundlagen der Informatik 1 und 2", units, gen: G });
})();
