// Codewerk – Bereich Technische Informatik (Vorbereitung auf 65001 Grundlagen der Informatik 1)
// Themen nach der öffentlichen Modulbeschreibung: Daten und Codierung, Schaltnetze, Schaltwerke,
// von-Neumann-Modell, Rechnernetze, Abstraktion, Problemspezifikation und Algorithmus.
(function () {
  const { R, pick, shuffle } = window.U;
  const mc = (q, opts, sol) => ({ t: "mc", q, opts, a: 0, sol });
  const mcF = (q, opts, a, sol) => ({ t: "mc", q, opts, a, sol, fixedOrder: true });
  const multi = (q, opts, a, sol) => ({ t: "multi", q, opts, a, sol });
  const mcU = (q, right, wrongs, sol) => { const opts = [right]; for (const w of wrongs) if (!opts.includes(w)) opts.push(w); return { t: "mc", q, a: 0, opts, sol }; };
  const L = (id, title, learn, ex) => ({ id, title, topic: id, learn, ex });
  const bin = (v, n) => v.toString(2).padStart(n, "0");
  const grp = (s) => s.replace(/(.{4})(?=.)/g, "$1 ");
  const AND = "∧", OR = "∨", NOT = "¬";
  const tbl = (head, rows) => `<table class="tt${head.length > 4 ? " wide" : ""}"><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

  const GATES = {
    AND: { f: (a, b) => a & b, d: "nur 1, wenn beide Eingänge 1 sind" },
    OR: { f: (a, b) => a | b, d: "1, wenn mindestens ein Eingang 1 ist" },
    XOR: { f: (a, b) => a ^ b, d: "1, wenn die Eingänge verschieden sind" },
    NAND: { f: (a, b) => 1 - (a & b), d: "das Gegenteil von AND: nur 0, wenn beide 1 sind" },
    NOR: { f: (a, b) => 1 - (a | b), d: "das Gegenteil von OR: nur 1, wenn beide 0 sind" },
  };

  const G = {
    tiTwos() {
      const v = R(1, 100), pos = bin(v, 8), inv = pos.split("").map((c) => (c === "0" ? "1" : "0")).join(""), res = bin(256 - v, 8);
      return { t: "num", q: `Stelle −${v} als 8-Bit-Zahl im Zweierkomplement dar. <span class="muted small">(8 Stellen, nur 0 und 1)</span>`, a: parseInt(res, 10), digits: true,
        sol: `1. +${v} binär: ${grp(pos)}<br>2. Alle Bits umdrehen: ${grp(inv)}<br>3. Plus 1: <b>${grp(res)}</b>` };
    },
    tiTwosToDec() {
      const v = R(1, 128), b = bin(256 - v, 8);
      return { t: "num", q: `Welche Dezimalzahl ist das 8-Bit-Zweierkomplement ${grp(b)}?`, a: -v,
        sol: `Das erste Bit ist 1, also ist die Zahl negativ.<br>Wert = −128 + ${parseInt(b.slice(1), 2)} = <b>−${v}</b><br>(Das vorderste Bit zählt im Zweierkomplement −128.)` };
    },
    tiRange() {
      const n = pick([4, 8, 16]);
      const lo = -(2 ** (n - 1)), hi = 2 ** (n - 1) - 1;
      const mm = (v) => (v < 0 ? "−" + Math.abs(v) : String(v));
      return mcU(`Welchen Zahlenbereich hat eine ${n}-Bit-Zahl im Zweierkomplement?`, `${mm(lo)} bis ${hi}`, [`0 bis ${2 ** n - 1}`, `${mm(lo + 1)} bis ${hi + 1}`, `${mm(-hi)} bis ${hi}`],
        `Von −2<sup>${n - 1}</sup> bis 2<sup>${n - 1}</sup> − 1. Es gibt eine negative Zahl mehr als positive, weil die 0 bei den „positiven“ mitzählt.`);
    },
    tiBinAdd() {
      const a = R(5, 40), b = R(5, 40), s = a + b, n = Math.max(6, s.toString(2).length);
      return { t: "num", q: `Addiere binär: ${bin(a, n)} + ${bin(b, n)} <span class="muted small">(Ergebnis binär)</span>`, a: parseInt(s.toString(2), 10), digits: true,
        sol: `Spaltenweise von rechts, wie schriftlich addieren: 1 + 1 = 10 (0 schreiben, 1 übertragen).<br>${bin(a, n)} (${a})<br>+ ${bin(b, n)} (${b})<br>= <b>${s.toString(2)}</b> (${s})` };
    },
    tiHexToBin() {
      const v = R(16, 255), h = v.toString(16).toUpperCase();
      return { t: "num", q: `Wandle ${h}<sub>16</sub> in eine Binärzahl um. <span class="muted small">(nur 0 und 1)</span>`, a: parseInt(v.toString(2), 10), digits: true,
        sol: `Jede Hex-Ziffer entspricht genau 4 Bit:<br>${h[0]} = ${bin(parseInt(h[0], 16), 4)}, ${h[1]} = ${bin(parseInt(h[1], 16), 4)}<br>→ <b>${bin(v, 8)}</b>` };
    },
    tiBitsNeeded() {
      const n = pick([5, 10, 20, 26, 30, 50, 100, 128, 200, 300, 1000]);
      const k = Math.ceil(Math.log2(n));
      return { t: "num", q: `Du willst ${n} verschiedene Zeichen mit gleich langen Binärcodes darstellen. Wie viele Bit brauchst du mindestens?`, a: k, unit: "Bit",
        sol: `Mit k Bit gibt es 2<sup>k</sup> Codes. Gesucht ist das kleinste k mit 2<sup>k</sup> ≥ ${n}:<br>2<sup>${k - 1}</sup> = ${2 ** (k - 1)} &lt; ${n} ≤ 2<sup>${k}</sup> = ${2 ** k} → <b>${k} Bit</b>` };
    },
    tiValues() {
      const k = R(3, 12);
      return { t: "num", q: `Wie viele verschiedene Werte lassen sich mit ${k} Bit darstellen?`, a: 2 ** k,
        sol: `Jedes Bit verdoppelt die Möglichkeiten: 2<sup>${k}</sup> = ${2 ** k}` };
    },
    tiBytes() {
      const kind = R(0, 1);
      if (kind === 0) { const kib = pick([2, 4, 8, 16]); return { t: "num", q: `Wie viele Byte sind ${kib} KiB (Kibibyte)?`, a: kib * 1024, unit: "Byte", sol: `1 KiB = 2<sup>10</sup> = 1024 Byte → ${kib} · 1024 = ${kib * 1024} Byte<br>Dagegen 1 kB (Kilobyte) = 1000 Byte.` }; }
      const n = R(3, 40); return { t: "num", q: `Ein Text hat ${n * 25} Zeichen und wird mit 1 Byte pro Zeichen gespeichert. Wie viele Bit sind das?`, a: n * 25 * 8, unit: "Bit", sol: `1 Byte = 8 Bit → ${n * 25} · 8 = ${n * 200} Bit` };
    },
    tiGate() {
      const g = pick(Object.keys(GATES)), a = R(0, 1), b = R(0, 1), y = GATES[g].f(a, b);
      return mcF(`Ein <b>${g}</b>-Gatter bekommt die Eingänge A = ${a} und B = ${b}. Was ist der Ausgang?`, ["0", "1"], y,
        `${g}: ${GATES[g].d}. → Ausgang <b>${y}</b>`);
    },
    tiGateWhich() {
      const g = pick(Object.keys(GATES));
      const rows = [[0, 0], [0, 1], [1, 0], [1, 1]].map(([a, b]) => [a, b, GATES[g].f(a, b)]);
      const others = shuffle(Object.keys(GATES).filter((x) => x !== g)).slice(0, 3);
      return mcU(`Zu welchem Gatter gehört diese Wahrheitstabelle?${tbl(["A", "B", "Y"], rows)}`, g, others, `${g}: ${GATES[g].d}.`);
    },
    tiExpr() {
      const A = R(0, 1), B = R(0, 1), C = R(0, 1);
      const forms = [
        [`(A ${AND} B) ${OR} C`, (A & B) | C, `(${A} ${AND} ${B}) ${OR} ${C} = ${A & B} ${OR} ${C}`],
        [`${NOT}A ${AND} (B ${OR} C)`, (1 - A) & (B | C), `${1 - A} ${AND} (${B} ${OR} ${C}) = ${1 - A} ${AND} ${B | C}`],
        [`${NOT}(A ${OR} B) ${OR} C`, (1 - (A | B)) | C, `${NOT}(${A | B}) ${OR} ${C} = ${1 - (A | B)} ${OR} ${C}`],
        [`(A ${OR} ${NOT}B) ${AND} C`, (A | (1 - B)) & C, `(${A} ${OR} ${1 - B}) ${AND} ${C} = ${A | (1 - B)} ${AND} ${C}`],
      ];
      const [e, y, s] = pick(forms);
      return mcF(`Berechne ${e} für A = ${A}, B = ${B}, C = ${C}.`, ["0", "1"], y,
        `${s} = <b>${y}</b><br>${NOT} = NICHT, ${AND} = UND, ${OR} = ODER. Klammern zuerst, dann NICHT vor UND vor ODER.`);
    },
    tiRows() {
      const n = R(2, 6);
      return { t: "num", q: `Wie viele Zeilen hat die Wahrheitstabelle einer Schaltung mit ${n} Eingängen?`, a: 2 ** n,
        sol: `Jeder Eingang kann 0 oder 1 sein: 2<sup>${n}</sup> = ${2 ** n} Kombinationen.` };
    },
    tiHalfAdd() {
      const a = R(0, 1), b = R(0, 1), s = a ^ b, c = a & b;
      const opts = ["S = 0, Ü = 0", "S = 1, Ü = 0", "S = 0, Ü = 1", "S = 1, Ü = 1"];
      return mcF(`Ein Halbaddierer bekommt A = ${a} und B = ${b}. Was liefern Summe S und Übertrag Ü?`, opts, opts.indexOf(`S = ${s}, Ü = ${c}`),
        `Halbaddierer: S = A XOR B = ${s}, Ü = A AND B = ${c}.<br>${a} + ${b} = ${a + b}, binär ${c}${s}.`);
    },
    tiFullAdd() {
      const a = R(0, 1), b = R(0, 1), ci = R(0, 1), t = a + b + ci, s = t % 2, c = t >> 1;
      const opts = ["S = 0, Ü = 0", "S = 1, Ü = 0", "S = 0, Ü = 1", "S = 1, Ü = 1"];
      return mcF(`Ein Volladdierer bekommt A = ${a}, B = ${b} und den Übertrag von rechts Ü<sub>ein</sub> = ${ci}. Was kommt heraus?`, opts, opts.indexOf(`S = ${s}, Ü = ${c}`),
        `${a} + ${b} + ${ci} = ${t}, binär ${c}${s} → S = ${s}, Übertrag nach links Ü = ${c}.`);
    },
    tiHosts() {
      const p = pick([24, 25, 26, 27, 28, 29]);
      return { t: "num", q: `Ein IPv4-Netz hat die Präfixlänge /${p}. Wie viele Adressen sind für Geräte nutzbar?`, a: 2 ** (32 - p) - 2,
        sol: `32 − ${p} = ${32 - p} Bit bleiben für Geräte → 2<sup>${32 - p}</sup> = ${2 ** (32 - p)} Adressen.<br>Minus Netzadresse und Broadcast-Adresse: <b>${2 ** (32 - p) - 2}</b>` };
    },
  };

  const units = [
    {
      id: "t1", title: "Daten und Codierung", desc: "Bits, Zahlensysteme, negative Zahlen, Zeichen, Kommazahlen", exam: true,
      lessons: [
        L("t1-begriffe", "Nachricht, Daten, Information", [
          { h: "Worum es geht", html: `<p>Informatik verarbeitet <b>Nachrichten</b>: Folgen von Zeichen, die übertragen oder gespeichert werden. Erst durch eine <b>Interpretation</b> wird daraus <b>Information</b>.</p><p>Beispiel: „1100100“ ist eine Zeichenfolge. Als Binärzahl gelesen bedeutet sie 100, als Text bleibt sie eine Folge von Ziffern.</p>` },
          { h: "Bit und Byte", html: `<p>Ein <b>Bit</b> ist die kleinste Einheit: 0 oder 1. 8 Bit sind ein <b>Byte</b>.</p><p>Mit k Bit lassen sich 2<sup>k</sup> verschiedene Werte darstellen.</p><p><b>KiB und kB:</b> 1 KiB (Kibibyte) = 1024 Byte, 1 kB (Kilobyte) = 1000 Byte. Im Alltag wird das oft vermischt.</p>` },
          { h: "Codierung", html: `<p>Eine <b>Codierung</b> ordnet Zeichen eines Alphabets Codewörtern eines anderen zu, z. B. Buchstaben → Bitfolgen. Wichtig: Sie muss eindeutig umkehrbar sein, sonst kann man nicht decodieren.</p>` },
        ], ["tiValues", "tiBytes", "tiBitsNeeded",
          mc("Was macht aus einer Nachricht eine Information?", ["Die Interpretation, also die Bedeutung, die man ihr zuordnet", "Die Codierung, also die Darstellung in Bits und Bytes", "Die fehlerfreie Übertragung vom Sender zum Empfänger", "Die Menge an Zeichen, die die Nachricht enthält"], "Dieselbe Bitfolge kann je nach Interpretation eine Zahl, ein Buchstabe oder eine Farbe sein."),
          mc("Wie viele Bit hat ein Byte?", ["8", "4", "10", "16"], "1 Byte = 8 Bit."),
          mc("Warum muss eine Codierung eindeutig umkehrbar sein?", ["Sonst lässt sich die ursprüngliche Nachricht nicht wiederherstellen", "Sonst ist die Nachricht nicht gegen Abhören geschützt", "Sonst wird die codierte Nachricht länger als das Original", "Sonst lassen sich Übertragungsfehler nicht korrigieren"], "Zwei Zeichen mit demselben Code könnte man beim Decodieren nicht unterscheiden."),
        ]),
        L("t1-zahlen", "Zahlensysteme: binär, hexadezimal", [
          { h: "Stellenwertsysteme", html: `<p>Jede Stelle hat einen Wert, der eine Potenz der Basis ist:</p><p>Dezimal (Basis 10): 253 = 2·100 + 5·10 + 3·1<br>Binär (Basis 2): 1011 = 1·8 + 0·4 + 1·2 + 1·1 = 11</p>` },
          { h: "Hexadezimal", html: `<p>Basis 16 mit den Ziffern 0–9 und A–F (A = 10 … F = 15). Praktisch, weil <b>eine Hex-Ziffer genau 4 Bit</b> entspricht:</p><p>3F<sub>16</sub> = 0011 1111<sub>2</sub> = 63</p><p>Farben im Web (#FF8800) und Speicheradressen werden oft hexadezimal geschrieben.</p>` },
          { h: "Binär addieren", html: `<p>Wie schriftlich addieren, nur mit 0 und 1:<br>0+0 = 0, 0+1 = 1, 1+1 = 10 (0 schreiben, 1 übertragen), 1+1+1 = 11.</p>` },
        ], ["binToDec", "decToBin", "hexMc", "tiHexToBin", "tiBinAdd", "binToDec", "tiHexToBin", "tiBinAdd"]),
        L("t1-negativ", "Negative Zahlen: Zweierkomplement", [
          { h: "Die Idee", html: `<p>Computer speichern negative ganze Zahlen meist im <b>Zweierkomplement</b>. Das vorderste Bit zeigt das Vorzeichen (1 = negativ) und zählt bei 8 Bit als −128.</p><p>Vorteil: Addition funktioniert für positive und negative Zahlen mit derselben Schaltung.</p>` },
          { h: "So bildest du −x (8 Bit)", html: `<p>1. x binär mit 8 Stellen schreiben<br>2. alle Bits umdrehen<br>3. 1 addieren</p><p>Beispiel −5: 0000 0101 → 1111 1010 → <b>1111 1011</b></p>` },
          { h: "Bereich und Überlauf", html: `<p>8 Bit: −128 bis 127. Rechnet man 127 + 1, entsteht −128: ein <b>Überlauf</b>. Genau das passiert in C# bei <code>int</code>, wenn man über den größten Wert hinausrechnet (ohne <code>checked</code>).</p>` },
        ], ["tiTwos", "tiTwosToDec", "tiRange", "tiTwos", "tiTwosToDec", "tiTwos",
          mc("Was passiert bei einer 8-Bit-Zahl im Zweierkomplement, wenn man zu 127 noch 1 addiert?", ["Es entsteht −128 (Überlauf)", "Es entsteht 128", "Der Wert bleibt bei 127 stehen (Sättigung)", "Es entsteht 0"], "Der Bereich endet bei 127. Danach „springt“ der Wert auf die kleinste Zahl."),
        ]),
        L("t1-zeichen", "Zeichen codieren: ASCII und Unicode", [
          { h: "ASCII", html: `<p><b>ASCII</b> nutzt 7 Bit und kennt damit 128 Zeichen: englische Buchstaben, Ziffern, Satzzeichen und Steuerzeichen. „A“ hat den Code 65, „a“ den Code 97.</p><p>Umlaute wie ä, ö, ü gibt es in ASCII nicht.</p>` },
          { h: "Unicode und UTF-8", html: `<p><b>Unicode</b> gibt jedem Zeichen der Welt eine Nummer (Codepunkt), auch Emojis.</p><p><b>UTF-8</b> speichert diese Nummern mit 1 bis 4 Byte. ASCII-Zeichen brauchen 1 Byte, „ä“ braucht 2 Byte. Deshalb ist UTF-8 der Standard im Web.</p><p>In C# ist ein <code>char</code> 16 Bit groß (UTF-16).</p>` },
        ], ["tiBitsNeeded", "tiValues", "tiBytes",
          mc("Wie viele Zeichen kennt der ursprüngliche ASCII-Code?", ["128", "256", "100", "65.536"], "7 Bit → 2<sup>7</sup> = 128 Zeichen."),
          mc("Warum zeigt ein Text manchmal „Ã¤“ statt „ä“?", ["Als UTF-8 gespeichert, aber mit einer anderen Codierung gelesen", "Als ASCII gespeichert, das keine Umlaute kennt", "Beim Übertragen wurde ein Bit pro Zeichen verfälscht", "Als UTF-16 gespeichert und als UTF-8 gelesen"], "Die 2 Byte von „ä“ in UTF-8 werden einzeln als zwei andere Zeichen interpretiert."),
          mc("Wie viele Byte braucht „A“ in UTF-8?", ["1", "2", "4", "8"], "ASCII-Zeichen sind in UTF-8 unverändert und brauchen 1 Byte."),
        ]),
        L("t1-komma", "Kommazahlen und Rundungsfehler", [
          { h: "Gleitkommazahlen", html: `<p>Kommazahlen werden meist als <b>Gleitkommazahl</b> nach IEEE 754 gespeichert: Vorzeichen, Exponent und Mantisse, ähnlich wie 1,25 · 10<sup>3</sup>, nur zur Basis 2.</p><p>In C# sind <code>float</code> (32 Bit) und <code>double</code> (64 Bit) solche Zahlen.</p>` },
          { h: "Warum 0,1 + 0,2 ≠ 0,3", html: `<p>Viele Dezimalbrüche wie 0,1 haben binär unendlich viele Stellen (wie 1/3 dezimal). Sie werden gerundet gespeichert. Deshalb ergibt <code>0.1 + 0.2</code> in C# 0,30000000000000004.</p><p><b>Folgen:</b> double nie mit == vergleichen, sondern prüfen, ob der Abstand sehr klein ist. Für Geld <code>decimal</code> nehmen.</p>` },
        ], [
          mc("Was gibt <code>Console.WriteLine(0.1 + 0.2 == 0.3);</code> in C# aus?", ["False", "True", "0,3", "Fehler"], "0,1 und 0,2 sind binär nicht exakt darstellbar. Die Summe weicht minimal von 0,3 ab."),
          mc("Aus welchen Teilen besteht eine Gleitkommazahl nach IEEE 754?", ["Vorzeichen, Exponent, Mantisse", "Vorkomma, Komma, Nachkomma", "Byte, Bit, Wort", "Zähler und Nenner"], "Wie die wissenschaftliche Schreibweise, nur mit Basis 2."),
          mc("Welcher Datentyp eignet sich in C# für Geldbeträge?", ["decimal", "double", "float", "int"], "decimal rechnet im Dezimalsystem und vermeidet typische Rundungsfehler bei Beträgen."),
          mc("Wie vergleicht man zwei double-Werte x und y sinnvoll?", ["Prüfen, ob Math.Abs(x − y) sehr klein ist", "Mit x == y, das ist bei double exakt", "Beide mit (int) umwandeln und vergleichen", "Mit x.Equals(y), das berücksichtigt Rundungsfehler"], "Wegen Rundungsfehlern ist == unzuverlässig. Man prüft auf eine kleine Toleranz."),
          mc("Welche Zahl lässt sich binär exakt speichern?", ["0,5", "0,1", "0,2", "0,3"], "0,5 = 2<sup>−1</sup> ist eine Zweierpotenz. 0,1 hat binär unendlich viele Stellen."),
        ]),
      ],
    },
    {
      id: "t2", title: "Schaltnetze und Schaltwerke", desc: "Logikgatter, boolesche Algebra, Addierer, Speicher", exam: true,
      lessons: [
        L("t2-gatter", "Logikgatter", [
          { h: "Die Grundgatter", html: `${tbl(["A", "B", "AND", "OR", "XOR", "NAND", "NOR"], [[0, 0, 0, 0, 0, 1, 1], [0, 1, 0, 1, 1, 1, 0], [1, 0, 0, 1, 1, 1, 0], [1, 1, 1, 1, 0, 0, 0]])}<p><b>NOT</b> dreht einen Eingang um: 0 → 1, 1 → 0.</p>` },
          { h: "Merkhilfe", html: `<p>AND: alle müssen 1 sein. OR: einer reicht. XOR: genau einer (verschieden). NAND und NOR sind die Umkehrungen von AND und OR.</p><p>Spannend: Aus NAND-Gattern allein lässt sich jede Schaltung bauen.</p>` },
        ], ["tiGate", "tiGate", "tiGateWhich", "tiGate", "tiGateWhich", "tiGate",
          mc("Welches Gatter allein reicht, um jede logische Schaltung zu bauen?", ["NAND", "XOR", "Nur AND", "Keines"], "NAND (und ebenso NOR) ist funktional vollständig."),
        ]),
        L("t2-algebra", "Boolesche Algebra", [
          { h: "Schreibweise", html: `<p>${NOT}A = NICHT A, A ${AND} B = A UND B, A ${OR} B = A ODER B.</p><p>Vorrang: Klammern, dann ${NOT}, dann ${AND}, dann ${OR}.</p>` },
          { h: "Wichtige Regeln", html: `<p><b>De Morgan:</b><br>${NOT}(A ${AND} B) = ${NOT}A ${OR} ${NOT}B<br>${NOT}(A ${OR} B) = ${NOT}A ${AND} ${NOT}B</p><p>A ${AND} 1 = A, A ${OR} 0 = A, A ${AND} ${NOT}A = 0, A ${OR} ${NOT}A = 1</p>` },
          { h: "Wahrheitstabelle", html: `<p>Eine Schaltung mit n Eingängen hat 2<sup>n</sup> Eingangskombinationen. Die Wahrheitstabelle listet für jede den Ausgang.</p><p>Das gleiche Denken brauchst du in C# bei <code>&amp;&amp;</code>, <code>||</code> und <code>!</code>.</p>` },
        ], ["tiExpr", "tiExpr", "tiRows", "tiExpr", "tiRows", "tiExpr",
          mc(`Was ist ${NOT}(A ${AND} B) nach De Morgan?`, [`${NOT}A ${OR} ${NOT}B`, `${NOT}A ${AND} ${NOT}B`, `A ${OR} B`, `${NOT}A ${AND} B`], "Bei der Negation wird aus UND ein ODER, und jeder Teil wird negiert."),
          mc(`Was ergibt A ${OR} ${NOT}A immer?`, ["1", "0", "A", `${NOT}A`], "Eins von beiden ist immer wahr."),
          mc("Welche C#-Bedingung entspricht !(x > 0 && y > 0)?", ["x <= 0 || y <= 0", "x <= 0 && y <= 0", "x > 0 || y > 0", "x < 0 && y < 0"], "De Morgan: aus && wird ||, und jede Bedingung wird umgedreht (> wird <=)."),
        ]),
        L("t2-addierer", "Rechnen mit Gattern: Addierer", [
          { h: "Halbaddierer", html: `<p>Addiert zwei Bits A und B:</p><p>Summe S = A XOR B<br>Übertrag Ü = A AND B</p>${tbl(["A", "B", "Ü", "S"], [[0, 0, 0, 0], [0, 1, 0, 1], [1, 0, 0, 1], [1, 1, 1, 0]])}` },
          { h: "Volladdierer", html: `<p>Addiert drei Bits: A, B und den Übertrag von rechts. Er besteht aus zwei Halbaddierern und einem OR-Gatter.</p><p>Hängt man n Volladdierer hintereinander, addiert man n-Bit-Zahlen (<b>Ripple-Carry-Addierer</b>).</p>` },
        ], ["tiHalfAdd", "tiFullAdd", "tiHalfAdd", "tiFullAdd", "tiFullAdd", "tiBinAdd",
          mc("Welche zwei Gatter bilden einen Halbaddierer?", ["XOR für die Summe, AND für den Übertrag", "AND für die Summe, XOR für den Übertrag", "OR für die Summe, AND für den Übertrag", "XOR für die Summe, OR für den Übertrag"], "S = A XOR B, Ü = A AND B."),
          mc("Wie viele Volladdierer braucht ein Addierer für zwei 8-Bit-Zahlen (Ripple-Carry)?", ["8", "4", "16", "1"], "Ein Volladdierer pro Bitstelle. An der niedrigsten Stelle reicht auch ein Halbaddierer."),
        ]),
        L("t2-schaltwerk", "Schaltwerke und Speicher", [
          { h: "Schaltnetz und Schaltwerk", html: `<p>Ein <b>Schaltnetz</b> hat kein Gedächtnis: Der Ausgang hängt nur von den aktuellen Eingängen ab (z. B. Addierer).</p><p>Ein <b>Schaltwerk</b> hat Rückkopplungen und damit einen <b>Zustand</b>: Der Ausgang hängt auch von der Vergangenheit ab (z. B. Zähler, Speicher).</p>` },
          { h: "Flipflops und Takt", html: `<p>Ein <b>Flipflop</b> speichert genau 1 Bit. Viele Flipflops zusammen bilden ein <b>Register</b>.</p><p>Ein <b>Takt</b> gibt vor, wann neue Werte übernommen werden. Die Taktfrequenz (z. B. 3 GHz) zählt die Takte pro Sekunde.</p>` },
        ], [
          { t: "multi", q: "Welche Aussagen zu Schaltnetzen und Schaltwerken stimmen?", opts: ["Ein Schaltwerk hat einen inneren Zustand (Gedächtnis)", "Ein Halbaddierer ist ein Schaltwerk", "Ein Flipflop ist ein Beispiel für ein Schaltwerk", "Ein Schaltnetz speichert das letzte Ergebnis bis zum nächsten Takt", "Schaltwerke kommen ohne Rückkopplung aus"], a: [0, 2], sol: "Schaltnetz: Ausgabe nur aus den <b>aktuellen Eingängen</b> (z. B. Halbaddierer). Schaltwerk: zusätzlich ein <b>Zustand</b> (z. B. Flipflop), technisch durch Rückkopplung.<br>Falsch: Speichern können nur Schaltwerke." },
          mc("Wie viele Bit speichert ein Flipflop?", ["1", "8", "2", "beliebig viele"], "Ein Flipflop ist die kleinste Speicherzelle: genau 1 Bit."),
          mc("Ist ein Halbaddierer ein Schaltnetz oder ein Schaltwerk?", ["Schaltnetz", "Schaltwerk", "Beides", "Keins von beiden"], "Sein Ausgang hängt nur von den aktuellen Eingängen ab."),
          mc("Ein Zähler, der bei jedem Takt um 1 weiterzählt, ist …", ["ein Schaltwerk", "ein Schaltnetz", "ein Gatter", "ein Bus"], "Er muss sich den aktuellen Zählerstand merken, braucht also einen Zustand."),
          mc("Was bedeutet eine Taktfrequenz von 3 GHz?", ["3 Milliarden Takte pro Sekunde", "3 Millionen Befehle pro Sekunde", "3 GB Speicher", "3 Prozessorkerne"], "Giga = Milliarde, Hertz = pro Sekunde."),
        ]),
      ],
    },
    {
      id: "t3", title: "Rechner, Netze und Algorithmen", desc: "von-Neumann-Modell, Abstraktion, Rechnernetze, Algorithmusbegriff", exam: true,
      lessons: [
        L("t3-neumann", "Das von-Neumann-Modell", [
          { h: "Aufbau", html: `<p>Fast alle heutigen Rechner folgen im Kern dem <b>von-Neumann-Modell</b>:</p><ul><li><b>Rechenwerk</b> (ALU): rechnet und vergleicht</li><li><b>Steuerwerk</b>: holt Befehle und steuert den Ablauf</li><li><b>Speicher</b>: enthält Programm <b>und</b> Daten gemeinsam</li><li><b>Ein-/Ausgabe</b></li><li><b>Bus</b>: verbindet alles</li></ul><p>Rechenwerk und Steuerwerk bilden zusammen die CPU.</p>` },
          { h: "Befehlszyklus", html: `<p>Die CPU arbeitet in einer Schleife: <b>Holen</b> (Fetch) → <b>Decodieren</b> → <b>Ausführen</b> → nächster Befehl. Der <b>Befehlszähler</b> merkt sich die Adresse des nächsten Befehls.</p><p><b>Von-Neumann-Flaschenhals:</b> Programm und Daten teilen sich einen Weg zum Speicher. Caches mildern das.</p>` },
        ], [
          mc("Was ist das Besondere am Speicher im von-Neumann-Modell?", ["Programm und Daten liegen im selben Speicher", "Daten und Programm liegen in getrennten Speichern", "Nur Daten werden im Speicher abgelegt", "Befehle werden in den Registern gespeichert"], "Das gemeinsame Speichern von Programm und Daten ist das Kernmerkmal."),
          mc("Welche Reihenfolge hat der Befehlszyklus?", ["Holen, Decodieren, Ausführen", "Ausführen, Holen, Decodieren", "Decodieren, Speichern, Löschen", "Laden, Drucken, Ausführen"], "Fetch, Decode, Execute, dann der nächste Befehl."),
          mc("Welche Einheit führt Rechnungen und Vergleiche aus?", ["Rechenwerk (ALU)", "Steuerwerk", "Register", "Speicherwerk"], "ALU = Arithmetic Logic Unit."),
          mc("Was ist der von-Neumann-Flaschenhals?", ["Der gemeinsame, begrenzte Weg zwischen CPU und Speicher", "Die begrenzte Zahl der Register in der CPU", "Die getrennten Speicher für Daten und Befehle", "Die begrenzte Taktfrequenz des Steuerwerks"], "Die CPU wartet oft auf Daten aus dem Speicher. Caches helfen dagegen."),
          multi("Welche Bestandteile gehören nach von Neumann zur CPU?", ["Rechenwerk", "Steuerwerk", "Register", "Arbeitsspeicher", "Ein-/Ausgabewerk"], [0, 1, 2], "Die CPU besteht aus <b>Rechenwerk, Steuerwerk und Registern</b>.<br>Arbeitsspeicher (Speicherwerk) und Ein-/Ausgabewerk sind eigene Komponenten der Von-Neumann-Architektur, über den Bus verbunden."),
        ]),
        L("t3-ebenen", "Abstraktion: vom Gatter zur App", [
          { h: "Schichten", html: `<p>Ein Rechner ist in <b>Abstraktionsebenen</b> aufgebaut. Jede Ebene nutzt die darunter, ohne deren Details zu kennen:</p><p>Transistoren → Gatter → Schaltwerke → CPU und Maschinenbefehle → Betriebssystem → Programmiersprache → Anwendung</p>` },
          { h: "Compiler und Interpreter", html: `<p>Ein <b>Compiler</b> übersetzt ein Programm vorab in eine andere Sprache. Ein <b>Interpreter</b> führt es Schritt für Schritt direkt aus.</p><p>C# wird zuerst in eine Zwischensprache (IL) übersetzt. Beim Ausführen übersetzt die .NET-Laufzeit sie in Maschinencode (JIT-Compiler).</p>` },
        ], [
          mc("Warum arbeitet man in der Informatik mit Abstraktionsebenen?", ["Man kann auf einer Ebene arbeiten, ohne alle Details darunter zu kennen", "Jede Ebene läuft auf einem eigenen Prozessor und damit schneller", "Höhere Ebenen beseitigen die Fehler der darunterliegenden Ebenen", "Programme laufen dann ohne Übersetzung direkt auf der Hardware"], "Du schreibst C#, ohne über Transistoren nachdenken zu müssen."),
          { t: "multi", q: "Welche Aussagen zu Compiler und Interpreter stimmen?", opts: ["Ein Compiler übersetzt den Quellcode vor der Ausführung", "Ein Interpreter führt den Code schrittweise aus, ohne vorab eine ausführbare Datei zu erzeugen", "C# wird zunächst in eine Zwischensprache (IL) übersetzt", "Ein Compiler findet alle Logikfehler eines Programms", "Ein JIT-Compiler übersetzt erst zur Laufzeit in Maschinencode"], a: [0, 1, 2, 4], sol: "Compiler (vorab), Interpreter (schrittweise), C# → <b>IL</b> → per <b>JIT</b> zur Laufzeit in Maschinencode.<br>Compiler finden Syntax- und Typfehler, aber keine Logikfehler." },
          mc("Was passiert mit einem C#-Programm, bevor es läuft?", ["Es wird in IL übersetzt und zur Laufzeit per JIT in Maschinencode", "Es wird direkt in Maschinencode übersetzt wie bei C", "Es wird Zeile für Zeile von einem Interpreter ausgeführt", "Es wird in Java-Bytecode übersetzt und in einer JVM ausgeführt"], "IL = Intermediate Language, JIT = Just-in-time-Compiler."),
          mc("Welche Aufgabe hat das Betriebssystem?", ["Es verwaltet Hardware und stellt Programmen Dienste bereit", "Es übersetzt Programme in Maschinencode", "Es speichert Daten dauerhaft im Arbeitsspeicher", "Es ist die Firmware, die beim Einschalten startet"], "Speicher, Prozesse, Dateien, Geräte: das organisiert das Betriebssystem."),
        ]),
        L("t3-netze", "Rechnernetze", [
          { h: "Schichtenmodell", html: `<p>Netze werden ebenfalls in Schichten beschrieben. Das <b>TCP/IP-Modell</b> hat 4 Schichten:</p><ul><li><b>Anwendung</b>: HTTP, DNS, E-Mail</li><li><b>Transport</b>: TCP (zuverlässig, mit Bestätigung) oder UDP (schnell, ohne Garantie)</li><li><b>Internet</b>: IP, Weiterleitung über Router</li><li><b>Netzzugang</b>: z. B. Ethernet, WLAN</li></ul><p>Das <b>OSI-Modell</b> beschreibt dasselbe feiner mit 7 Schichten.</p>` },
          { h: "Adressen", html: `<p><b>IP-Adresse</b> (IPv4, 32 Bit, z. B. 192.168.1.20): adressiert Geräte über Netzgrenzen hinweg.<br><b>MAC-Adresse</b>: feste Hardware-Adresse im lokalen Netz.<br><b>DNS</b> übersetzt Namen wie fernuni-hagen.de in IP-Adressen.</p><p>Die Präfixlänge (/24) sagt, wie viele Bit zum Netz gehören. Die übrigen Bit sind für Geräte.</p>` },
        ], ["tiHosts", "tiHosts",
          mc("Was macht DNS?", ["Es übersetzt Namen wie example.com in IP-Adressen", "Es vergibt Geräten IP-Adressen", "Es leitet Pakete zwischen Netzen weiter", "Es übersetzt IP-Adressen in MAC-Adressen"], "Ohne DNS müsstest du dir IP-Adressen merken."),
          { t: "multi", q: "Welche Aussagen zu TCP und UDP stimmen?", opts: ["TCP stellt eine Verbindung her und sorgt für vollständige Übertragung", "UDP sendet ohne Verbindungsaufbau und ohne Neuübertragung", "UDP eignet sich für Videotelefonie, wo Tempo wichtiger ist als jedes Paket", "TCP ist immer schneller als UDP", "Beide arbeiten auf der Transportschicht"], a: [0, 1, 2, 4], sol: "TCP: <b>zuverlässig</b>, mit Verbindung. UDP: <b>schnell</b>, ohne Garantie, gut für Echtzeit. Beide gehören zur Transportschicht.<br>TCP hat durch Bestätigungen mehr Aufwand und ist daher nicht schneller." },
          mc("Wie viele Bit hat eine IPv4-Adresse?", ["32", "64", "128", "8"], "4 Blöcke zu je 8 Bit. IPv6 hat 128 Bit."),
          mc("Wie viele Schichten hat das OSI-Modell?", ["7", "4", "5", "3"], "OSI: 7 Schichten, TCP/IP-Modell: 4 Schichten."),
          mc("Auf welcher Schicht arbeitet HTTP?", ["Anwendungsschicht", "Transportschicht", "Internetschicht", "Netzzugangsschicht"], "HTTP ist ein Anwendungsprotokoll. Darunter nutzt es klassisch TCP (die neueste Version HTTP/3 läuft über QUIC auf UDP)."),
        ]),
        L("t3-algo", "Problem, Spezifikation, Algorithmus", [
          { h: "Spezifikation", html: `<p>Bevor man programmiert, beschreibt man das <b>Problem</b>: Welche Eingaben sind erlaubt (<b>Vorbedingung</b>) und was soll danach gelten (<b>Nachbedingung</b>)?</p><p>Beispiel Maximum: Eingabe eine nicht leere Liste von Zahlen. Ausgabe eine Zahl aus der Liste, die größer oder gleich allen anderen ist.</p>` },
          { h: "Was ist ein Algorithmus?", html: `<p>Eine eindeutige Handlungsvorschrift zur Lösung eines Problems. Typische Eigenschaften:</p><ul><li><b>Finit</b>: endlich lang beschrieben</li><li><b>Ausführbar</b>: jeder Schritt ist machbar</li><li><b>Terminierend</b>: endet nach endlich vielen Schritten</li><li><b>Determiniert</b>: gleiche Eingabe, gleiches Ergebnis</li></ul><p>Die genauen Begriffe und Definitionen können im Studienheft etwas anders lauten.</p>` },
        ], [
          mc("Was beschreibt die Vorbedingung einer Spezifikation?", ["Welche Eingaben zulässig sind", "Was das Programm ausgibt", "Wie schnell es läuft", "Welche Programmiersprache genutzt wird"], "Die Nachbedingung beschreibt, was nach der Ausführung gilt."),
          mc("Ein Verfahren läuft bei manchen Eingaben endlos. Welche Eigenschaft fehlt?", ["Terminierung", "Finitheit der Beschreibung", "Ausführbarkeit", "Eingabe"], "Terminierend heißt: Es endet nach endlich vielen Schritten."),
          mc("„Würze nach Geschmack“ in einem Rezept: Warum ist das kein guter Algorithmus-Schritt?", ["Er ist nicht eindeutig", "Er ist zu kurz", "Er terminiert nicht", "Er hat keine Ausgabe"], "Jeder Schritt muss eindeutig beschrieben und ausführbar sein."),
          mc("Was ist eine passende Nachbedingung für „Liste sortieren“?", ["Die Ausgabe enthält dieselben Elemente, aufsteigend geordnet", "Die Ausgabe ist aufsteigend geordnet", "Die Eingabe enthält nur Zahlen und ist nicht leer", "Die Ausgabe enthält jedes Element genau einmal"], "Wichtig: dieselben Elemente UND sortiert. Sonst wäre „leere Liste ausgeben“ auch korrekt."),
          mc("Was bedeutet „determiniert“?", ["Gleiche Eingabe liefert immer das gleiche Ergebnis", "Jeder Schritt ist eindeutig festgelegt", "Das Verfahren endet nach endlich vielen Schritten", "Das Verfahren lässt sich endlich beschreiben"], "Zufallsbasierte Verfahren sind zum Beispiel nicht determiniert."),
        ]),
      ],
    },
  ];

  window.CW_AREAS.push({ id: "ti", title: "Technische Informatik", short: "Technik", icon: "chip", desc: "Codierung, Gatter, Rechneraufbau und Netze für Grundlagen der Informatik 1", units, gen: G });
})();
