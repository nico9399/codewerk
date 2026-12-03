// Codewerk – Mathe Teil 5: Einstieg in die Themen von Modul 31101 (Folgen, Rentenrechnung, Integrale, mehrere Variablen, Matrizen, Wahrscheinlichkeit)
(function () {
  const { R, RNZ, pick, gcd, simp, F, FS, m, num, eur, sup, poly } = window.U;
  const M = window.CW_AREAS.find((a) => a.id === "mathe");
  const G = M.gen;
  const mcU = (q, right, wrongs, sol) => { const opts = [right]; for (const w of wrongs) if (!opts.includes(w)) opts.push(w); return { t: "mc", q, a: 0, opts, sol }; };
  const pz = (x) => (x < 0 ? "(" + m(x) + ")" : String(x));

  Object.assign(G, {
    arithN() {
      const a1 = R(-10, 20), d = RNZ(-5, 8), n = R(5, 30);
      return { t: "num", q: `Arithmetische Folge: a₁ = ${m(a1)}, Differenz d = ${m(d)}. Wie groß ist a<sub>${n}</sub>?`, a: a1 + (n - 1) * d,
        sol: `Arithmetische Folge: Von Glied zu Glied kommt immer ${m(d)} dazu: ${Array.from({ length: 4 }, (_, i) => m(a1 + i * d)).join(", ")}, …<br>Bis zum ${n}. Glied kommt d also ${n - 1}-mal dazu (das 1. Glied ist schon da).<br>a<sub>${n}</sub> = a₁ + (${n} − 1) · d = ${m(a1)} + ${n - 1} · ${pz(d)} = ${m(a1)} ${(n - 1) * d < 0 ? "−" : "+"} ${Math.abs((n - 1) * d)} = <b>${m(a1 + (n - 1) * d)}</b>` };
    },
    arithSum() {
      const a1 = R(1, 20), d = R(1, 6), n = pick([10, 12, 20, 25, 30]); const an = a1 + (n - 1) * d;
      return { t: "num", q: `Summe der ersten ${n} Glieder der Folge ${a1}, ${a1 + d}, ${a1 + 2 * d}, … ?`, a: n * (a1 + an) / 2,
        sol: `Trick von Gauß: Erstes und letztes Glied ergeben zusammen dasselbe wie zweites und vorletztes usw.<br>1. Letztes Glied: a<sub>${n}</sub> = a₁ + (${n} − 1) · d = ${a1} + ${n - 1} · ${d} = ${an}<br>2. Ein Paar: ${a1} + ${an} = ${a1 + an}. Es gibt ${n} / 2 solche Paare.<br>3. Summe: ${n} · ${a1 + an} / 2 = <b>${num(n * (a1 + an) / 2)}</b>` };
    },
    geoN() {
      const a1 = pick([1, 2, 3, 5]), q = pick([2, 3]), n = R(3, 7);
      return { t: "num", q: `Geometrische Folge: a₁ = ${a1}, Quotient q = ${q}. Wie groß ist a<sub>${n}</sub>?`, a: a1 * q ** (n - 1),
        sol: `Geometrische Folge: Jedes Glied ist das ${q}-fache des vorherigen: ${Array.from({ length: n }, (_, i) => a1 * q ** i).join(", ")}<br>Formel: a<sub>n</sub> = a₁ · q<sup>n−1</sup> (bis zum ${n}. Glied wird ${n - 1}-mal mit ${q} malgenommen)<br>a<sub>${n}</sub> = ${a1} · ${q}${sup(n - 1)} = ${a1} · ${q ** (n - 1)} = <b>${a1 * q ** (n - 1)}</b>` };
    },
    geoSum() {
      const a1 = pick([1, 2, 3]), q = 2, n = R(4, 8);
      return { t: "num", q: `Summe der ersten ${n} Glieder von ${a1}, ${a1 * 2}, ${a1 * 4}, …?`, a: a1 * (q ** n - 1) / (q - 1),
        sol: `Die Folge verdoppelt sich, also q = 2. Glieder: ${Array.from({ length: n }, (_, i) => a1 * 2 ** i).join(" + ")}<br>Direkt addiert: ${a1 * (q ** n - 1)}<br>Mit der Formel (bei vielen Gliedern schneller): s<sub>n</sub> = a₁ · (q<sup>n</sup> − 1) / (q − 1) = ${a1} · (2${sup(n)} − 1) / (2 − 1) = ${a1} · ${2 ** n - 1} = <b>${a1 * (q ** n - 1)}</b>` };
    },
    annuityEnd() {
      const r = pick([100, 200, 500, 1000, 1200]), p = pick([2, 3, 4, 5]), n = R(3, 15); const q = 1 + p / 100;
      const v = r * (q ** n - 1) / (q - 1);
      return { t: "num", q: `Du zahlst ${n} Jahre lang am Jahresende ${eur(r)} ein, Zins ${p} %. Wie hoch ist der Endwert in €? <span class="muted small">(auf Cent)</span>`, a: Math.round(v * 100) / 100, tol: 0.06, unit: "€",
        sol: `Idee: Jede Einzahlung wird bis zum Ende verzinst. Die letzte (Ende Jahr ${n}) gar nicht, die vorletzte 1 Jahr, …, die erste ${n - 1} Jahre.<br>Endwert = r + r·q + r·q² + … + r·q<sup>${n - 1}</sup>. Das ist eine geometrische Reihe, dafür gibt es die Formel:<br>R<sub>n</sub> = r · (q<sup>n</sup> − 1) / (q − 1)<br>1. q = 1 + ${p}/100 = ${num(q)}<br>2. q<sup>${n}</sup> = ${num(q ** n, 6)}<br>3. (${num(q ** n, 6)} − 1) / ${num(q - 1)} = ${num((q ** n - 1) / (q - 1), 4)}<br>4. Mal ${eur(r)}: <b>${eur(v)}</b><br>Zum Vergleich: eingezahlt hast du ${eur(r * n)}, der Rest sind Zinsen.` };
    },
    seqMc() {
      return pick([
        { t: "mc", q: "Welche Folge ist geometrisch?", opts: ["3, 6, 12, 24", "3, 6, 9, 12", "1, 4, 9, 16", "2, 3, 5, 8"], a: 0, sol: "Geometrische Folge: Von Glied zu Glied wird immer mit derselben Zahl malgenommen (konstanter Quotient).<br>3, 6, 12, 24: 6 : 3 = 2, 12 : 6 = 2, 24 : 12 = 2 → immer ×2 → <b>geometrisch</b><br>3, 6, 9, 12: immer +3 → arithmetisch. 1, 4, 9, 16 sind Quadratzahlen, 2, 3, 5, 8 ist eine Fibonacci-artige Folge." },
        { t: "mc", q: "Zinseszins entspricht welcher Folge?", opts: ["Geometrische Folge mit q = 1 + p/100", "Arithmetische Folge mit d = p/100", "Geometrische Folge mit q = p/100", "Arithmetische Folge mit d = K₀ · p/100"], a: 0, sol: "Beim Zinseszins wird jedes Jahr mit demselben Faktor q = 1 + p/100 malgenommen: K₀, K₀·q, K₀·q², … Ein konstanter Faktor von Glied zu Glied ist genau die Definition einer geometrischen Folge. (Arithmetisch wäre: jedes Jahr derselbe Betrag dazu, das ist einfacher Zins ohne Zinseszins.)" },
      ]);
    },
    integPoly() {
      const a = R(1, 3) * 3, b = R(-4, 4) * 2, lo = R(0, 2), hi = lo + R(1, 3);
      // ∫ (a x² + b x) dx = a/3 x³ + b/2 x²
      const Fx = (x) => a / 3 * x ** 3 + b / 2 * x ** 2;
      const v = Fx(hi) - Fx(lo);
      return { t: "num", q: `Berechne ∫<sub>${lo}</sub><sup>${hi}</sup> (${poly([[a, "x²"], [b, "x"]])}) dx`, a: v,
        sol: `1. Stammfunktion bilden (umgekehrt zur Ableitung): Exponent + 1, dann durch den neuen Exponenten teilen.<br>${poly([[a, "x²"]])} → ${a}/3 · x³ = ${poly([[a / 3, "x³"]])}${b ? `, ${poly([[b, "x"]])} → ${m(b)}/2 · x² = ${poly([[b / 2, "x²"]])}` : ""}<br>F(x) = ${poly([[a / 3, "x³"], [b / 2, "x²"]])}<br>2. Obere Grenze minus untere Grenze einsetzen: F(${hi}) − F(${lo}) = ${num(Fx(hi))} − ${pz(Fx(lo))} = <b>${num(v)}</b><br>Probe: F ableiten muss wieder die Funktion im Integral ergeben.` };
    },
    antiMc() {
      const a = R(2, 6), n = R(1, 4);
      return mcU(`Welche Funktion ist eine Stammfunktion von f(x) = ${a * (n + 1)}x${n === 1 ? "" : sup(n)}?`, `${a}x${sup(n + 1)}`, [`${a * (n + 1) * n}x${n - 1 === 1 ? "" : sup(n - 1)}`, `${a * (n + 1)}x${sup(n + 1)}`, `${a}x${n === 1 ? "" : sup(n)}`],
        `Umkehrung der Potenzregel: ∫ x${sup("n")} dx = x<sup>n+1</sup> / (n + 1)<br>${a * (n + 1)} / ${n + 1} = ${a} → ${a}x${sup(n + 1)} (+ C). Probe: ableiten ergibt wieder f.`);
    },
    partial() {
      const a = RNZ(-4, 5), b = RNZ(-4, 5), c = R(-6, 6), x = R(-3, 3), y = R(-3, 3);
      const fx = 2 * a * x * y + c;
      return { t: "num", q: `f(x, y) = ${poly([[a, "x²y"], [b, "y²"], [c, "x"]])}. Berechne die partielle Ableitung nach x, f<sub>x</sub>, an der Stelle (${m(x)} | ${m(y)}).`, a: fx,
        sol: `Partielle Ableitung nach x: Nur x ist Variable, y wird behandelt wie eine feste Zahl (z. B. wie 5).<br>1. Glied für Glied:<br>${poly([[a, "x²y"]])} → ${poly([[2 * a, "xy"]])} (wie ${m(a)} · 5 · x² → ${m(2 * a)} · 5 · x)<br>${poly([[b, "y²"]])} → 0 (enthält kein x, ist also eine Konstante)<br>${poly([[c, "x"]])} → ${m(c)}<br>f<sub>x</sub> = ${poly([[2 * a, "xy"], [c, ""]])}<br>2. Einsetzen x = ${m(x)}, y = ${m(y)}: ${m(2 * a)} · ${pz(x)} · ${pz(y)} ${c < 0 ? "−" : "+"} ${Math.abs(c)} = <b>${m(fx)}</b>` };
    },
    matMul() {
      const A = [[R(-3, 4), R(-3, 4)], [R(-3, 4), R(-3, 4)]], B = [[R(-3, 4), R(-3, 4)], [R(-3, 4), R(-3, 4)]];
      const i = R(0, 1), j = R(0, 1); const v = A[i][0] * B[0][j] + A[i][1] * B[1][j];
      const mat = window.U.mat;
      return { t: "num", q: `A = ${mat(A)} B = ${mat(B)}<br>Welcher Wert steht in A · B in Zeile ${i + 1}, Spalte ${j + 1}?`, a: v,
        sol: `Regel: Der Eintrag in Zeile ${i + 1}, Spalte ${j + 1} entsteht aus <b>Zeile ${i + 1} von A</b> und <b>Spalte ${j + 1} von B</b>: erste Zahl mal erste Zahl, plus zweite mal zweite.<br>Zeile ${i + 1} von A: (${m(A[i][0])}, ${m(A[i][1])}), Spalte ${j + 1} von B: (${m(B[0][j])}, ${m(B[1][j])})<br>${pz(A[i][0])} · ${pz(B[0][j])} + ${pz(A[i][1])} · ${pz(B[1][j])} = ${m(A[i][0] * B[0][j])} + ${pz(A[i][1] * B[1][j])} = <b>${m(v)}</b>` };
    },
    det() {
      const a = R(-5, 6), b = R(-5, 6), c = R(-5, 6), d = R(-5, 6);
      return { t: "num", q: `Berechne die Determinante von ${window.U.mat([[a, b], [c, d]])}`, a: a * d - b * c,
        sol: `Determinante einer 2×2-Matrix: Hauptdiagonale (oben links mal unten rechts) minus Nebendiagonale (oben rechts mal unten links).<br>1. Hauptdiagonale: ${pz(a)} · ${pz(d)} = ${m(a * d)}<br>2. Nebendiagonale: ${pz(b)} · ${pz(c)} = ${m(b * c)}<br>3. Differenz: ${m(a * d)} − ${pz(b * c)} = <b>${m(a * d - b * c)}</b><br>Bedeutung: Ist die Determinante 0, gibt es keine Inverse und das Gleichungssystem hat keine eindeutige Lösung.` };
    },
    probDice() {
      const s = R(2, 12); const ways = [...Array(6)].reduce((acc, _, i) => acc + [...Array(6)].filter((__, j) => i + j + 2 === s).length, 0);
      return { t: "frac", simplest: true, q: `Zwei faire Würfel werden geworfen. Wie groß ist die Wahrscheinlichkeit, dass die Augensumme ${s} ist? <span class="muted small">(als Bruch)</span>`, a: simp(ways, 36),
        sol: `Laplace-Regel: P = günstige Ergebnisse / mögliche Ergebnisse (alle gleich wahrscheinlich).<br>1. Mögliche: Würfel 1 hat 6 Ergebnisse, Würfel 2 auch → 6 · 6 = 36<br>2. Günstige: Paare mit Summe ${s}: ${[1, 2, 3, 4, 5, 6].filter((i) => s - i >= 1 && s - i <= 6).map((i) => `(${i}|${s - i})`).join(", ")} → ${ways}<br>(1|2) und (2|1) zählen getrennt, weil es zwei verschiedene Würfel sind.<br>3. P = ${F(ways, 36)}${gcd(ways, 36) > 1 ? " = <b>" + FS(ways, 36) + "</b>" : ""}` };
    },
    probUrn() {
      const r = R(2, 8), b = R(2, 8);
      return { t: "frac", simplest: true, q: `In einer Kiste liegen ${r} defekte und ${b} intakte Teile. Du ziehst zwei Teile <b>ohne</b> Zurücklegen. Wie wahrscheinlich sind beide defekt? <span class="muted small">(als Bruch)</span>`, a: simp(r * (r - 1), (r + b) * (r + b - 1)),
        sol: `1. Erster Zug: ${r} von ${r + b} Teilen sind defekt → ${F(r, r + b)}<br>2. Zweiter Zug: Ein defektes ist schon weg (ohne Zurücklegen). Jetzt sind noch ${r - 1} defekte von ${r + b - 1} Teilen da → ${F(r - 1, r + b - 1)}<br>3. Pfadregel: Beides muss passieren, also malnehmen:<br>${F(r, r + b)} · ${F(r - 1, r + b - 1)} = ${F(r * (r - 1), (r + b) * (r + b - 1))} = <b>${FS(r * (r - 1), (r + b) * (r + b - 1))}</b>` };
    },
    probComp() {
      const p = pick([2, 5, 10, 20]), n = pick([2, 3]);
      const v = 1 - (1 - p / 100) ** n;
      return { t: "num", q: `Ein Bauteil fällt mit ${p} % Wahrscheinlichkeit aus. Wie groß ist die Wahrscheinlichkeit, dass von ${n} unabhängigen Bauteilen <b>mindestens eins</b> ausfällt? <span class="muted small">(in %, auf 2 Nachkommastellen)</span>`, a: Math.round(v * 10000) / 100, tol: 0.011, unit: "%",
        sol: `Trick: „Mindestens eins“ ist umständlich (genau 1, genau 2, …). Leichter ist das Gegenteil: <b>keins</b> fällt aus.<br>1. Ein Bauteil hält mit 1 − ${num(p / 100)} = ${num(1 - p / 100)}<br>2. Alle ${n} halten (unabhängig, also malnehmen): ${num(1 - p / 100)}${sup(n)} = ${num((1 - p / 100) ** n, 4)}<br>3. Gegenteil davon: 1 − ${num((1 - p / 100) ** n, 4)} = ${num(v, 4)} = <b>${num(v * 100)} %</b>` };
    },
    expect() {
      const g = [pick([10, 20, 50]), pick([2, 5]), 0], p = [pick([5, 10]), pick([20, 30])]; p.push(100 - p[0] - p[1]);
      const e = (g[0] * p[0] + g[1] * p[1]) / 100;
      return { t: "num", q: `Ein Los gewinnt ${g[0]} € mit ${p[0]} %, ${g[1]} € mit ${p[1]} %, sonst nichts. Wie hoch ist der Erwartungswert des Gewinns in €?`, a: e, tol: 0.01, unit: "€",
        sol: `Erwartungswert = durchschnittlicher Gewinn pro Los, wenn man sehr viele Lose kauft. Jeder Gewinn wird mit seiner Wahrscheinlichkeit gewichtet.<br>1. ${g[0]} € · ${num(p[0] / 100)} = ${eur(g[0] * p[0] / 100)}<br>2. ${g[1]} € · ${num(p[1] / 100)} = ${eur(g[1] * p[1] / 100)}<br>3. Nichts gewinnen: 0 € · ${num((100 - p[0] - p[1]) / 100)} = 0 €<br>Summe: <b>${eur(e)}</b><br>Bedeutung: Kostet ein Los mehr als ${eur(e)}, verliert man auf Dauer Geld.` };
    },
  });

  const L = (id, title, topic, learn, ex) => ({ id, title, topic, learn, ex });
  M.units.push({
    id: "m6", title: "Brücke zu Modul 31101", desc: "Erste Schritte in Folgen, Rentenrechnung, Integrale, mehrere Variablen, Matrizen und Wahrscheinlichkeit",
    lessons: [
      L("m6-folgen", "Folgen und Reihen", "folgen", [
        { h: "Warum Folgen?", html: `<p>Modul 31101 beginnt mit Folgen, Reihen und Finanzmathematik (laut Modulseite der FernUni). Folgen beschreiben Werte über Zeitpunkte, z. B. Umsätze pro Monat.</p>` },
        { h: "Arithmetisch und geometrisch", html: `<table class="mini"><tr><td><b>Arithmetisch</b></td><td>immer + d<br>a<sub>n</sub> = a₁ + (n − 1)d<br>s<sub>n</sub> = n(a₁ + a<sub>n</sub>)/2</td></tr><tr><td><b>Geometrisch</b></td><td>immer · q<br>a<sub>n</sub> = a₁ · q<sup>n−1</sup><br>s<sub>n</sub> = a₁(q<sup>n</sup> − 1)/(q − 1)</td></tr></table><p>Eine <b>Reihe</b> ist die Summe der Folgenglieder.</p>` },
      ], ["arithN", "arithSum", "geoN", "seqMc", "geoSum", "arithN", "geoN", "arithSum"]),
      L("m6-rente", "Rentenrechnung", "folgen", [
        { h: "Regelmäßige Zahlungen", html: `<p>Bei einer <b>Rente</b> wird regelmäßig der gleiche Betrag gezahlt, z. B. ein Sparplan.</p><p class="ex">Endwert (nachschüssig): R<sub>n</sub> = r · (q<sup>n</sup> − 1) / (q − 1)</p><p>Jede Einzahlung wird unterschiedlich lange verzinst, zusammen ergibt das eine geometrische Reihe.</p><p>Später kommen Barwert, Annuitäten und Tilgung dazu (Investition und Finanzierung).</p>` },
      ], ["annuityEnd", "seqMc", "annuityEnd", "compound", "annuityEnd", "presentValue", "geoSum", "annuityEnd"]),
      L("m6-integral", "Integralrechnung", "integral", [
        { h: "Fläche und Stammfunktion", html: `<p>Das Integral ∫<sub>a</sub><sup>b</sup> f(x) dx misst die Fläche unter dem Graphen (vorzeichenbehaftet).</p><p>Eine <b>Stammfunktion</b> F ist eine Funktion mit F' = f.</p><p class="ex">∫ x${sup("n")} dx = x<sup>n+1</sup>/(n + 1) + C</p>` },
        { h: "Hauptsatz", html: `<p class="ex">∫<sub>a</sub><sup>b</sup> f(x) dx = F(b) − F(a)</p><p>Ökonomisch: Aus Grenzkosten K'(x) lassen sich durch Integrieren die variablen Kosten zurückgewinnen.</p>` },
      ], ["antiMc", "integPoly", "antiMc", "integPoly", "integPoly", "antiMc", "integPoly", "dPow"]),
      L("m6-mehrvar", "Funktionen mit mehreren Variablen", "integral", [
        { h: "Partielle Ableitungen", html: `<p>Hängt ein Wert von mehreren Größen ab, z. B. Produktion von Arbeit und Kapital, f(x, y), leitet man nach jeder Variablen einzeln ab.</p><p>Bei der partiellen Ableitung nach x wird y wie eine feste Zahl behandelt:</p><p class="ex">f(x, y) = 3x²y + y² → f<sub>x</sub> = 6xy, f<sub>y</sub> = 3x² + 2y</p><p>Das ist Thema von Einheit 3 (Differentialrechnung im ℝ<sup>n</sup>).</p>` },
      ], ["partial", "partial", "dPow", "partial", "partial", "dPolyVal", "partial", "partial"]),
      L("m6-matrix", "Matrizen", "lgs", [
        { h: "Was ist eine Matrix?", html: `<p>Eine Tabelle aus Zahlen, z. B. Materialbedarf je Produkt. Mit Matrizen rechnet man große Gleichungssysteme und Produktionsplanung.</p>` },
        { h: "Multiplikation und Determinante", html: `<p><b>A · B:</b> Eintrag in Zeile i, Spalte j = Zeile i von A „mal“ Spalte j von B (Paare multiplizieren, addieren).</p><p><b>Determinante</b> einer 2×2-Matrix: a·d − b·c</p><p class="warn">A · B ist meist nicht gleich B · A.</p>` },
      ], ["matMul", "det", "matMul", "lgs2", "det", "matMul", "det", "matMul"]),
      L("m6-wkeit", "Wahrscheinlichkeitsrechnung", "wkeit", [
        { h: "Laplace", html: `<p>Sind alle Ergebnisse gleich wahrscheinlich:</p><p class="ex">P = günstige Ergebnisse / mögliche Ergebnisse</p><p>Zwei Würfel: 36 Ergebnisse. Summe 7 gibt es 6-mal → P = 1/6</p>` },
        { h: "Regeln", html: `<table class="mini"><tr><td>Gegenereignis</td><td>P(nicht A) = 1 − P(A)</td></tr><tr><td>Pfadregel</td><td>entlang eines Pfades multiplizieren</td></tr><tr><td>Summenregel</td><td>Pfade zum gleichen Ergebnis addieren</td></tr></table><p class="tip">„Mindestens eins“ fast immer über das Gegenereignis rechnen.</p>` },
        { h: "Erwartungswert", html: `<p>Der durchschnittliche Wert auf lange Sicht:</p><p class="ex">E = Σ Wert · Wahrscheinlichkeit</p><p>Wahrscheinlichkeitsrechnung gehört typischerweise zum Statistikteil von Modul 31101.</p>` },
      ], ["probDice", "probUrn", "probComp", "expect", "probDice", "probComp", "probUrn", "expect"]),
    ],
  });
})();
