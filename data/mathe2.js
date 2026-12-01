// Codewerk – Mathe Teil 2–4: Gleichungen und Funktionen, Analysis, Statistik und Logik
(function () {
  const { R, RNZ, pick, shuffle, gcd, simp, F, FS, m, num, eur, sup, lin, poly } = window.U;
  const M = window.CW_AREAS.find((a) => a.id === "mathe");
  const G = M.gen;
  const mcU = (q, right, wrongs, sol) => { const opts = [right]; for (const w of wrongs) if (!opts.includes(w)) opts.push(w); return { t: "mc", q, a: 0, opts, sol }; };
  const sgn = (x) => (x < 0 ? " − " + Math.abs(x) : " + " + x);
  const pz = (x) => (x < 0 ? "(" + m(x) + ")" : String(x));

  Object.assign(G, {
    // ---------- Quadratische Gleichungen ----------
    quadPQ() {
      let r1 = R(-8, 8), r2 = R(-8, 9); while (r1 === r2) r2 = R(-8, 9);
      const p = -(r1 + r2), q = r1 * r2, big = Math.max(r1, r2), small = Math.min(r1, r2);
      const ask = pick(["größere", "kleinere"]);
      const D = (p / 2) ** 2 - q;
      return { t: "num", q: `Löse ${poly([[1, "x²"], [p, "x"], [q, ""]])} = 0. Wie lautet die ${ask} Lösung?`, a: ask === "größere" ? big : small,
        sol: `p-q-Formel: x = −p/2 ± √((p/2)² − q) mit p = ${m(p)}, q = ${m(q)}<br>−p/2 = ${num(-p / 2)}, (p/2)² − q = ${num(D)}, Wurzel = ${num(Math.sqrt(D))}<br>x₁ = ${m(big)}, x₂ = ${m(small)}<br>Probe mit Zerlegen: (x ${sgn(-r1).trim()})(x ${sgn(-r2).trim()}) = 0` };
    },
    quadPure() {
      const a = pick([1, 2, 3, 4, 5]), k = R(2, 12), c = a * k * k;
      return { t: "num", q: `Löse ${a === 1 ? "" : a}x² = ${c}. Wie lautet die positive Lösung?`, a: k,
        sol: `x² = ${c} : ${a} = ${k * k}<br>x = ±√${k * k} = ±${k}. Positive Lösung: ${k}` };
    },
    quadFactor() {
      const a = RNZ(-7, 7); let b = RNZ(-7, 7); while (b === a || b === -a) b = RNZ(-7, 7);
      const p = -(a + b), q = a * b;
      const f = (r) => (r > 0 ? `(x − ${r})` : `(x + ${-r})`);
      return mcU(`Welche Zerlegung gehört zu ${poly([[1, "x²"], [p, "x"], [q, ""]])}?`, `${f(a)}${f(b)}`, [`${f(-a)}${f(-b)}`, `${f(a)}${f(-b)}`, `${f(-a)}${f(b)}`],
        `Gesucht sind zwei Zahlen mit Summe ${m(-p)} und Produkt ${m(q)}: ${m(a)} und ${m(b)}.<br>Also ${f(a)}${f(b)}; Nullstellen x = ${m(a)} und x = ${m(b)}.`);
    },
    quadCount() {
      const kind = pick([0, 1, 2]);
      let p, q;
      if (kind === 2) { const r1 = R(-6, 6), r2 = r1 + R(1, 6); p = -(r1 + r2); q = r1 * r2; }
      else if (kind === 1) { const r = R(-6, 6); p = -2 * r; q = r * r; }
      else { p = 2 * R(-4, 4); q = (p / 2) ** 2 + R(1, 9); }
      const D = (p / 2) ** 2 - q;
      return { t: "mc", q: `Wie viele reelle Lösungen hat ${poly([[1, "x²"], [p, "x"], [q, ""]])} = 0?`, a: kind, opts: ["Keine", "Genau eine", "Zwei"],
        sol: `Diskriminante (p/2)² − q = ${num(D)}. Größer 0 → zwei Lösungen, gleich 0 → eine, kleiner 0 → keine.`, fixedOrder: true };
    },

    // ---------- Lineare Funktionen ----------
    linEval() {
      const mm = RNZ(-6, 6), b = R(-10, 10), x = R(-5, 8);
      return { t: "num", q: `f(x) = ${lin(mm, b)}. Berechne f(${m(x)}).`, a: mm * x + b, sol: `${m(mm)} · ${pz(x)}${sgn(b)} = ${m(mm * x + b)}` };
    },
    linSlope() {
      const mm = RNZ(-5, 6), x1 = R(-5, 3), x2 = x1 + R(1, 5), y1 = R(-6, 6), y2 = y1 + mm * (x2 - x1);
      return { t: "num", q: `Eine Gerade geht durch P(${m(x1)} | ${m(y1)}) und Q(${m(x2)} | ${m(y2)}). Wie groß ist die Steigung m?`, a: mm,
        sol: `m = (y₂ − y₁) / (x₂ − x₁) = (${m(y2)} − ${pz(y1)}) / (${m(x2)} − ${pz(x1)}) = ${m(y2 - y1)} / ${x2 - x1} = ${m(mm)}` };
    },
    linIntercept() {
      const mm = RNZ(-5, 5), x = R(-4, 6), b = R(-9, 9), y = mm * x + b;
      return { t: "num", q: `Eine Gerade hat die Steigung ${m(mm)} und geht durch P(${m(x)} | ${m(y)}). Wie lautet der y-Achsenabschnitt b?`, a: b,
        sol: `y = m·x + b → ${m(y)} = ${m(mm)} · ${pz(x)} + b → b = ${m(y)} − ${pz(mm * x)} = ${m(b)}` };
    },
    linZero() {
      let mm = RNZ(-6, 6), b = RNZ(-12, 12); if (b % mm === 0) b += 1;
      return { t: "frac", simplest: true, q: `Wo hat f(x) = ${lin(mm, b)} ihre Nullstelle? <span class="muted small">(als Bruch)</span>`, a: simp(-b, mm),
        sol: `f(x) = 0 → ${lin(mm, 0)} = ${m(-b)} → x = ${FS(-b, mm)}` };
    },
    linMeaning() {
      const fix = pick([200, 500, 1000]), v = pick([3, 5, 8]);
      return mcU(`Die Kostenfunktion lautet K(x) = ${v}x + ${fix}. Was bedeutet die ${v}?`, "Variable Kosten je Stück (Steigung)", ["Fixkosten", "Gesamtkosten", "Gewinn je Stück"],
        `Die Steigung sagt, um wie viel die Kosten pro zusätzlichem Stück steigen: ${v} € je Stück. ${fix} € sind die Fixkosten (y-Achsenabschnitt).`);
    },

    // ---------- Quadratische Funktionen ----------
    vertexX() {
      const d = R(-6, 6), e = R(-9, 9), a = pick([1, 1, -1, 2]);
      const B = -2 * a * d, C = a * d * d + e;
      return { t: "num", q: `Bei welchem x liegt der Scheitelpunkt von f(x) = ${poly([[a, "x²"], [B, "x"], [C, ""]])}?`, a: d,
        sol: `x<sub>S</sub> = −b / (2a) = ${m(-B)} / ${m(2 * a)} = ${m(d)}<br>(Alternativ: f'(x) = 0 setzen.)` };
    },
    vertexY() {
      const d = R(-5, 5), e = R(-9, 9);
      return { t: "num", q: `Welchen y-Wert hat der Scheitelpunkt von f(x) = ${poly([[1, "x²"], [-2 * d, "x"], [d * d + e, ""]])}?`, a: e,
        sol: `x<sub>S</sub> = ${m(d)}. Einsetzen: f(${m(d)}) = ${m(d * d)} ${sgn(-2 * d * d).trim()} ${sgn(d * d + e).trim()} = ${m(e)}<br>Scheitelform: (x ${sgn(-d).trim()})² ${sgn(e).trim()}` };
    },
    parabolaOpen() {
      const a = pick([-3, -2, -1, 1, 2, 3]);
      return { t: "mc", q: `Wie ist die Parabel f(x) = ${poly([[a, "x²"], [R(-5, 5), "x"], [R(-5, 5), ""]])} geöffnet?`, a: a > 0 ? 0 : 1, opts: ["Nach oben (hat ein Minimum)", "Nach unten (hat ein Maximum)"], fixedOrder: true,
        sol: `Entscheidend ist der Faktor vor x²: ${m(a)} ist ${a > 0 ? "positiv → nach oben" : "negativ → nach unten"}.` };
    },

    // ---------- Gleichungssysteme ----------
    lgsAdd() {
      const x = R(-6, 10), y = R(-6, 10);
      return { t: "num", q: `x + y = ${m(x + y)} und x − y = ${m(x - y)}. Wie groß ist x?`, a: x,
        sol: `Beide Gleichungen addieren: 2x = ${m(2 * x)} → x = ${m(x)}. Dann y = ${m(x + y)} − ${pz(x)} = ${m(y)}` };
    },
    lgs2() {
      const x = R(-5, 6), y = R(-5, 6);
      let a1 = RNZ(-4, 5), b1 = RNZ(-4, 5), a2 = RNZ(-4, 5), b2 = RNZ(-4, 5);
      while (a1 * b2 - a2 * b1 === 0) b2 = RNZ(-4, 5);
      const c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y;
      const ask = pick(["x", "y"]);
      return { t: "num", q: `Löse das Gleichungssystem:<br>I: ${poly([[a1, "x"], [b1, "y"]])} = ${m(c1)}<br>II: ${poly([[a2, "x"], [b2, "y"]])} = ${m(c2)}<br>Wie groß ist ${ask}?`, a: ask === "x" ? x : y,
        sol: `Additionsverfahren: I · ${pz(a2)} − II · ${pz(a1)} eliminiert x:<br>${m(b1 * a2 - b2 * a1)}y = ${m(c1 * a2 - c2 * a1)} → y = ${m(y)}<br>Einsetzen in I: x = ${m(x)}` };
    },
    lgsText() {
      const k = pick([2, 2.5, 3, 3.5]), c = pick([2.5, 3, 3.5, 4, 4.5]);
      const a1 = R(1, 3), b1 = R(1, 3), a2 = R(1, 4), b2 = R(1, 4);
      if (a1 * b2 === a2 * b1) return G.lgsText();
      return { t: "num", q: `${a1} Kaffee und ${b1} Kuchen kosten ${eur(a1 * k + b1 * c)}. ${a2} Kaffee und ${b2} Kuchen kosten ${eur(a2 * k + b2 * c)}. Was kostet ein Kuchen in €?`, a: c, tol: 0.01, unit: "€",
        sol: `Ansatz: ${a1}k + ${b1}c = ${num(a1 * k + b1 * c)} und ${a2}k + ${b2}c = ${num(a2 * k + b2 * c)}<br>Lösen (z. B. Additionsverfahren): Kaffee ${eur(k)}, Kuchen ${eur(c)}` };
    },

    // ---------- Ableitungen ----------
    dPow() {
      const a = RNZ(-6, 8), n = R(2, 6);
      const co = (v) => (v === 1 ? "" : v === -1 ? "−" : m(v)), e1 = n - 1 === 1 ? "" : sup(n - 1);
      const right = `${co(a * n)}x${e1}`;
      return mcU(`f(x) = ${co(a)}x${sup(n)}. Was ist f'(x)?`, right,
        [`${co(a * n)}x${sup(n)}`, `${co(a)}x${e1}`, `${co(a * (n - 1))}x${e1}`],
        `Potenzregel: (x${sup("n")})' = n · x<sup>n−1</sup>. Der Faktor ${m(a)} bleibt stehen: ${m(a)} · ${n} = ${m(a * n)}`);
    },
    dPolyVal() {
      const a = R(-3, 3), b = R(-5, 5), c = R(-9, 9), d = R(-9, 9), x = R(-3, 3);
      if (a === 0 && b === 0) return G.dPolyVal();
      const val = 3 * a * x * x + 2 * b * x + c;
      return { t: "num", q: `f(x) = ${poly([[a, "x³"], [b, "x²"], [c, "x"], [d, ""]])}. Berechne f'(${m(x)}).`, a: val,
        sol: `f'(x) = ${poly([[3 * a, "x²"], [2 * b, "x"], [c, ""]])}<br>f'(${m(x)}) = ${m(val)}<br>${""}` + (d ? `<br>Die Konstante ${m(d)} fällt beim Ableiten weg.` : "") };
    },
    dRules() {
      return pick([
        { t: "mc", q: "Was ist die Ableitung einer Konstanten, z. B. f(x) = 7?", opts: ["0", "7", "7x", "1"], a: 0, sol: "Eine Konstante ändert sich nicht, die Steigung ist 0." },
        { t: "mc", q: "f(x) = 5x. Was ist f'(x)?", opts: ["5", "5x", "x", "0"], a: 0, sol: "5x = 5x¹ → 1 · 5 · x⁰ = 5" },
        { t: "mc", q: "f(x) = √x = x<sup>1/2</sup>. Was ist f'(x)?", opts: ["½ · x<sup>−1/2</sup>", "x<sup>−1/2</sup>", "½ · x<sup>1/2</sup>", "2x"], a: 0, sol: "Potenzregel gilt auch für Brüche: ½ · x<sup>½ − 1</sup> = ½ · x<sup>−½</sup>" },
        { t: "mc", q: "Was sagt die Ableitung f'(x) an einer Stelle aus?", opts: ["Die Steigung des Graphen an dieser Stelle", "Den Funktionswert", "Die Nullstelle", "Den Flächeninhalt"], a: 0, sol: "Die Ableitung ist die momentane Steigung, in der BWL z. B. die Grenzkosten." },
      ]);
    },
    extremeX() {
      const a = R(1, 4), xs = R(-4, 8), c = R(-10, 20);
      const b = 2 * a * xs; // f(x) = -a x² + b x + c → Max bei b/(2a)
      return { t: "num", q: `An welcher Stelle x hat f(x) = ${poly([[-a, "x²"], [b, "x"], [c, ""]])} ihr Maximum?`, a: xs,
        sol: `f'(x) = ${poly([[-2 * a, "x"], [b, ""]])} = 0 → x = ${m(b)} / ${2 * a} = ${m(xs)}<br>f''(x) = ${m(-2 * a)} &lt; 0 → Maximum` };
    },
    extremeType() {
      const v = RNZ(-8, 8);
      return { t: "mc", q: `An der Stelle x₀ gilt f'(x₀) = 0 und f''(x₀) = ${m(v)}. Was liegt vor?`, a: v > 0 ? 0 : 1, opts: ["Ein Minimum (Tiefpunkt)", "Ein Maximum (Hochpunkt)", "Kein Extremum möglich"], fixedOrder: true,
        sol: `f''(x₀) ${v > 0 ? "> 0 → Linkskrümmung → Minimum" : "< 0 → Rechtskrümmung → Maximum"}` };
    },
    breakEven() {
      const F0 = pick([600, 1200, 2000, 3000, 4800]), k = pick([4, 6, 8, 10, 12]), p = k + pick([2, 3, 4, 5, 6]);
      if (F0 % (p - k) !== 0) return G.breakEven();
      return { t: "num", q: `Preis ${eur(p)} je Stück, variable Kosten ${eur(k)} je Stück, Fixkosten ${eur(F0)}. Ab welcher Menge macht der Betrieb keinen Verlust (Break-even)?`, a: F0 / (p - k), unit: "Stück",
        sol: `Erlös = Kosten: ${p}x = ${F0} + ${k}x → ${p - k}x = ${F0} → x = ${F0 / (p - k)}<br>${p - k} € je Stück ist der Deckungsbeitrag.` };
    },
    profitMax() {
      const a = pick([0.5, 1, 2]), xs = R(10, 60), F0 = pick([100, 200, 500]);
      const db = 2 * a * xs; // G(x) = db x − a x² − F
      return { t: "num", q: `Der Gewinn ist G(x) = ${num(db)}x − ${a === 1 ? "" : num(a)}x² − ${F0}. Bei welcher Menge x ist der Gewinn maximal?`, a: xs, unit: "Stück",
        sol: `G'(x) = ${num(db)} − ${2 * a === 1 ? "" : num(2 * a)}x = 0 → x = ${2 * a === 1 ? xs : num(db) + " / " + num(2 * a) + " = " + xs}<br>G''(x) = −${num(2 * a)} &lt; 0 → Maximum` };
    },
    marginalCost() {
      const a = pick([0.5, 1, 2]), k = R(2, 10), F0 = pick([100, 500]), x = R(5, 30);
      return { t: "num", q: `K(x) = ${a === 1 ? "" : num(a)}x² + ${k}x + ${F0}. Wie hoch sind die Grenzkosten K'(x) bei x = ${x}?`, a: 2 * a * x + k, unit: "€",
        sol: `K'(x) = ${2 * a === 1 ? "" : num(2 * a)}x + ${k} → K'(${x}) = ${num(2 * a * x + k)}<br>Grenzkosten ≈ Kosten des nächsten Stücks.` };
    },

    // ---------- Statistik ----------
    mean() {
      const n = R(4, 7); const xs = Array.from({ length: n }, () => R(1, 20)); let s = xs.reduce((a, b) => a + b, 0);
      const fix = (n - (s % n)) % n; xs[n - 1] += fix; s += fix;
      return { t: "num", q: `Berechne den Mittelwert von ${shuffle(xs).join(", ")}.`, a: s / n, sol: `Summe ${s} : Anzahl ${n} = ${num(s / n)}` };
    },
    median() {
      const n = pick([5, 6, 7]); const xs = Array.from({ length: n }, () => R(1, 30)); const sorted = xs.slice().sort((a, b) => a - b);
      const med = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
      return { t: "num", q: `Wie lautet der Median von ${xs.join(", ")}?`, a: med,
        sol: `Sortieren: ${sorted.join(", ")}<br>${n % 2 ? `Ungerade Anzahl → mittlerer Wert: ${med}` : `Gerade Anzahl → Mittel der beiden mittleren: (${sorted[n / 2 - 1]} + ${sorted[n / 2]}) / 2 = ${num(med)}`}` };
    },
    modus() {
      const mo = R(1, 9); const xs = [mo, mo, mo]; while (xs.length < 7) { const v = R(1, 9); if (v !== mo && xs.filter((x) => x === v).length < 2) xs.push(v); }
      return { t: "num", q: `Wie lautet der Modus (häufigster Wert) von ${shuffle(xs).join(", ")}?`, a: mo, sol: `${mo} kommt dreimal vor, öfter als jeder andere Wert.` };
    },
    rangeS() {
      const xs = Array.from({ length: 6 }, () => R(-5, 40));
      return { t: "num", q: `Wie groß ist die Spannweite von ${xs.map(m).join(", ")}?`, a: Math.max(...xs) - Math.min(...xs), sol: `Größter − kleinster Wert: ${m(Math.max(...xs))} − ${pz(Math.min(...xs))} = ${Math.max(...xs) - Math.min(...xs)}` };
    },
    variance() {
      const mu = R(3, 10); const ds = pick([[-2, 0, 2], [-1, 1, -3, 3], [-2, -1, 1, 2], [-4, 0, 4], [-3, -1, 1, 3], [-1, 0, 1]]);
      const xs = ds.map((d) => mu + d); const v = ds.reduce((a, d) => a + d * d, 0) / ds.length;
      return { t: "num", q: `Berechne die Varianz (Grundgesamtheit, Division durch n) von ${xs.join(", ")}. <span class="muted small">(auf 2 Nachkommastellen)</span>`, a: Math.round(v * 100) / 100, tol: 0.011,
        sol: `Mittelwert = ${mu}<br>Abweichungen: ${ds.map(m).join(", ")}<br>Quadrate: ${ds.map((d) => d * d).join(", ")}, Summe ${ds.reduce((a, d) => a + d * d, 0)}<br>Varianz = ${ds.reduce((a, d) => a + d * d, 0)} / ${ds.length} = ${num(v)}<br>Standardabweichung = √Varianz ≈ ${num(Math.sqrt(v))}` };
    },
    weighted() {
      const mods = shuffle([["Mathe", 10], ["BWL", 10], ["WI", 10], ["Seminar", 5], ["Projekt", 15]]).slice(0, 3);
      const grades = mods.map(() => pick([1.3, 1.7, 2.0, 2.3, 2.7, 3.0, 3.3]));
      const w = mods.reduce((a, x) => a + x[1], 0), s = mods.reduce((a, x, i) => a + x[1] * grades[i], 0);
      return { t: "num", q: `Gewichteter Notenschnitt: ${mods.map((x, i) => `${x[0]} ${num(grades[i], 1)} (${x[1]} ECTS)`).join(", ")}. <span class="muted small">(auf 2 Nachkommastellen)</span>`, a: Math.round(s / w * 100) / 100, tol: 0.011,
        sol: `Σ(Note · ECTS) / Σ ECTS = ${num(s, 1)} / ${w} = ${num(s / w)}<br>Viele Prüfungsordnungen gewichten Noten nach ECTS. Die genaue Regel steht in deiner Prüfungsordnung.` };
    },
    statMc() {
      return pick([
        { t: "mc", q: "Die Gehälter in einer Firma: viele um 3.000 €, eins bei 50.000 €. Welcher Wert beschreibt das typische Gehalt besser?", opts: ["Median", "Mittelwert", "Spannweite", "Varianz"], a: 0, sol: "Der Median ist robust gegen Ausreißer, der Mittelwert wird vom Ausreißer stark nach oben gezogen." },
        { t: "mc", q: "Was misst die Standardabweichung?", opts: ["Wie stark Werte um den Mittelwert streuen", "Den häufigsten Wert", "Den mittleren Wert der sortierten Liste", "Die Anzahl der Werte"], a: 0, sol: "Die Standardabweichung ist die Wurzel der Varianz und hat dieselbe Einheit wie die Daten." },
      ]);
    },

    // ---------- Logik, Mengen, Zahlensysteme ----------
    truth() {
      const A = pick([true, false]), B = pick([true, false]);
      const ops = [["A ∧ B (und)", A && B], ["A ∨ B (oder)", A || B], ["¬A ∧ B", !A && B], ["A → B (wenn A, dann B)", !A || B], ["¬(A ∨ B)", !(A || B)], ["A ⊕ B (entweder oder)", A !== B]];
      const [e, v] = pick(ops);
      return { t: "mc", q: `A ist <b>${A ? "wahr" : "falsch"}</b>, B ist <b>${B ? "wahr" : "falsch"}</b>. Welchen Wahrheitswert hat ${e}?`, a: v ? 0 : 1, opts: ["wahr", "falsch"], fixedOrder: true,
        sol: `∧ (und): nur wahr, wenn beide wahr. ∨ (oder): wahr, wenn mindestens eins wahr. ¬: dreht um. → (Implikation): nur falsch, wenn A wahr und B falsch. ⊕: wahr, wenn genau eins wahr.<br>Hier: ${v ? "wahr" : "falsch"}` };
    },
    logicMc() {
      return pick([
        { t: "mc", q: "Welche Umformung ist richtig (De Morgan)?", opts: ["¬(A ∧ B) = ¬A ∨ ¬B", "¬(A ∧ B) = ¬A ∧ ¬B", "¬(A ∨ B) = ¬A ∨ ¬B", "¬(A ∧ B) = A ∨ B"], a: 0, sol: "De Morgan: Beim Verneinen einer Klammer wird ∧ zu ∨ (und umgekehrt), und jede Aussage wird verneint." },
        { t: "mc", q: "Wann ist die Implikation „A → B“ falsch?", opts: ["Nur wenn A wahr und B falsch ist", "Wenn A falsch ist", "Wenn beide falsch sind", "Wenn beide wahr sind"], a: 0, sol: "Aus etwas Wahrem darf nichts Falsches folgen. In allen anderen Fällen ist die Implikation wahr." },
        { t: "mc", q: "In C# schreibt man „und“ als &&. Was ergibt (5 > 3) && (2 > 4)?", opts: ["false", "true", "5", "Fehler"], a: 0, sol: "5 > 3 ist wahr, 2 > 4 ist falsch. Wahr und falsch ergibt falsch." },
      ]);
    },
    setOp() {
      const U0 = [1, 2, 3, 4, 5, 6, 7, 8];
      const A = shuffle(U0).slice(0, R(3, 5)).sort((a, b) => a - b), B = shuffle(U0).slice(0, R(3, 5)).sort((a, b) => a - b);
      const inter = A.filter((x) => B.includes(x)), uni = [...new Set([...A, ...B])].sort((a, b) => a - b), diff = A.filter((x) => !B.includes(x));
      const fmt = (s) => `{${s.join(", ")}}` .replace("{}", "∅ (leer)");
      const kind = pick(["∩", "∪", "\\"]);
      const right = kind === "∩" ? inter : kind === "∪" ? uni : diff;
      const wrong = [inter, uni, diff, B.filter((x) => !A.includes(x))].map(fmt);
      return mcU(`A = ${fmt(A)}, B = ${fmt(B)}. Was ist A ${kind} B?`, fmt(right), wrong.filter((w) => w !== fmt(right)),
        `∩ Schnittmenge: in A <b>und</b> B → ${fmt(inter)}<br>∪ Vereinigung: in A <b>oder</b> B → ${fmt(uni)}<br>\\ Differenz: in A, aber <b>nicht</b> in B → ${fmt(diff)}`);
    },
    setCount() {
      const a = R(10, 40), b = R(10, 40), both = R(2, Math.min(a, b) - 1);
      return { t: "num", q: `In einer Gruppe nutzen ${a} Personen Excel, ${b} nutzen SQL und ${both} nutzen beides. Wie viele nutzen mindestens eins davon?`, a: a + b - both,
        sol: `|A ∪ B| = |A| + |B| − |A ∩ B| = ${a} + ${b} − ${both} = ${a + b - both}<br>Wer beides nutzt, wurde sonst doppelt gezählt.` };
    },
    binToDec() {
      const v = R(5, 63), b = v.toString(2);
      return { t: "num", q: `Wandle die Binärzahl ${b}<sub>2</sub> in eine Dezimalzahl um.`, a: v,
        sol: b.split("").map((d, i) => `${d}·2${sup(b.length - 1 - i)}`).join(" + ") + ` = ${v}` };
    },
    decToBin() {
      const v = R(5, 63), b = v.toString(2);
      return { t: "num", q: `Wandle ${v} in eine Binärzahl um. <span class="muted small">(nur 0 und 1 eingeben)</span>`, a: parseInt(b, 10), digits: true,
        sol: `Fortlaufend durch 2 teilen, Reste von unten nach oben lesen:<br>${(() => { let x = v, r = []; while (x > 0) { r.push(`${x} : 2 = ${Math.floor(x / 2)} Rest ${x % 2}`); x = Math.floor(x / 2); } return r.join("<br>"); })()}<br>→ ${b}` };
    },
    hexMc() {
      const v = R(16, 255); const h = v.toString(16).toUpperCase();
      return mcU(`Welche Dezimalzahl ist ${h}<sub>16</sub> (hexadezimal)?`, String(v), [String(v + 16), String(v - 6), String(parseInt(h, 10) || v + 10)],
        `Hex-Ziffern: A=10 … F=15.<br>${h} = ${parseInt(h[0], 16)}·16 + ${parseInt(h[1], 16)} = ${v}`);
    },
  });

  const L = (id, title, topic, learn, ex) => ({ id, title, topic, learn, ex });
  const units = [
    {
      id: "m3", title: "Gleichungen und Funktionen", desc: "Quadratische Gleichungen, Funktionen, Gleichungssysteme",
      lessons: [
        L("m3-quad", "Quadratische Gleichungen", "quadgl", [
          { h: "Die Normalform", html: `<p>Eine quadratische Gleichung hat ein x²: <b>x² + px + q = 0</b></p><p>Steht vor x² eine Zahl, erst durch sie teilen: 2x² + 8x − 10 = 0 → x² + 4x − 5 = 0</p>` },
          { h: "Die p-q-Formel", html: `<p class="ex">x<sub>1,2</sub> = −p/2 ± √((p/2)² − q)</p><p>Beispiel x² − 5x + 6 = 0: p = −5, q = 6<br>−p/2 = 2,5; (p/2)² − q = 6,25 − 6 = 0,25; √0,25 = 0,5<br>x₁ = 3, x₂ = 2</p>` },
          { h: "Wie viele Lösungen?", html: `<p>Das entscheidet die <b>Diskriminante</b> D = (p/2)² − q:</p><table class="mini"><tr><td>D &gt; 0</td><td>zwei Lösungen</td></tr><tr><td>D = 0</td><td>eine Lösung</td></tr><tr><td>D &lt; 0</td><td>keine reelle Lösung</td></tr></table>` },
          { h: "Abkürzungen", html: `<p><b>Reinquadratisch</b> (ohne x-Glied): x² = 49 → x = ±7</p><p><b>Zerlegen</b>: Zwei Zahlen mit Summe −p und Produkt q suchen. x² − 5x + 6 = (x − 2)(x − 3)</p><p><b>Ausklammern</b> (ohne Zahl): x² − 4x = x(x − 4) → x = 0 oder x = 4</p>` },
        ], ["quadPQ", "quadPure", "quadPQ", "quadFactor", "quadCount", "quadPQ", "quadFactor", "quadCount"]),
        L("m3-lin", "Lineare Funktionen", "funktionen", [
          { h: "f(x) = mx + b", html: `<p><b>m</b> ist die Steigung: um wie viel f(x) steigt, wenn x um 1 steigt.<br><b>b</b> ist der y-Achsenabschnitt: der Wert bei x = 0.</p><p class="ex">f(x) = 2x + 3: bei x = 0 ist f = 3, pro Schritt +2</p>` },
          { h: "Steigung aus zwei Punkten", html: `<p class="ex">m = (y₂ − y₁) / (x₂ − x₁)</p><p>Dann b berechnen: einen Punkt einsetzen in y = mx + b.</p><p><b>Nullstelle:</b> f(x) = 0 setzen und nach x auflösen.</p>` },
          { h: "In der BWL", html: `<p>Lineare Kostenfunktion: <b>K(x) = k<sub>v</sub> · x + K<sub>fix</sub></b></p><p>Steigung = variable Stückkosten, y-Achsenabschnitt = Fixkosten.</p><p>Erlösfunktion: E(x) = p · x (Preis mal Menge)</p>` },
        ], ["linEval", "linSlope", "linIntercept", "linZero", "linMeaning", "linSlope", "linEval", "linIntercept"]),
        L("m3-parabel", "Quadratische Funktionen", "funktionen", [
          { h: "Parabeln", html: `<p>f(x) = ax² + bx + c ergibt eine Parabel.</p><p><b>a &gt; 0</b>: nach oben geöffnet (Minimum)<br><b>a &lt; 0</b>: nach unten geöffnet (Maximum)</p><p>Je größer |a|, desto schmaler.</p>` },
          { h: "Der Scheitelpunkt", html: `<p>Der höchste bzw. tiefste Punkt:</p><p class="ex">x<sub>S</sub> = −b / (2a)<br>y<sub>S</sub> = f(x<sub>S</sub>)</p><p><b>Scheitelform:</b> f(x) = a(x − d)² + e mit Scheitel S(d | e)</p>` },
          { h: "Warum das wichtig ist", html: `<p>Viele Gewinnfunktionen sind nach unten geöffnete Parabeln. Der Scheitelpunkt ist dann das <b>Gewinnmaximum</b>.</p><p>In Teil 3 lernst du, das mit Ableitungen zu berechnen.</p>` },
        ], ["vertexX", "parabolaOpen", "vertexY", "vertexX", "parabolaOpen", "vertexY", "quadPQ", "vertexX"]),
        L("m3-lgs", "Lineare Gleichungssysteme", "lgs", [
          { h: "Zwei Gleichungen, zwei Unbekannte", html: `<p>Gesucht sind x und y, die <b>beide</b> Gleichungen erfüllen.</p><p class="ex">I: x + y = 10<br>II: x − y = 2</p>` },
          { h: "Additionsverfahren", html: `<p>Gleichungen so mit Zahlen malnehmen, dass beim Addieren eine Unbekannte wegfällt.</p><p class="ex">I + II: 2x = 12 → x = 6<br>In I: 6 + y = 10 → y = 4</p>` },
          { h: "Einsetzungsverfahren", html: `<p>Eine Gleichung nach einer Unbekannten auflösen und in die andere einsetzen.</p><p class="ex">I: y = 10 − x<br>In II: x − (10 − x) = 2 → 2x = 12 → x = 6</p><p>Im Studium kommen größere Systeme mit Matrizen (Gauß-Verfahren).</p>` },
        ], ["lgsAdd", "lgs2", "lgsAdd", "lgs2", "lgsText", "lgs2", "lgsText", "lgs2"]),
      ],
    },
    {
      id: "m4", title: "Analysis für die Wirtschaft", desc: "Ableitungen, Extremwerte, Kosten- und Gewinnfunktionen",
      lessons: [
        L("m4-ableiten", "Ableiten: die Regeln", "ableitung", [
          { h: "Was ist eine Ableitung?", html: `<p>Die Ableitung f'(x) gibt die <b>Steigung</b> von f an jeder Stelle an.</p><p>In der BWL heißt das „Grenz-“: Grenzkosten, Grenzerlös, Grenzgewinn. Also: Wie stark ändert sich der Wert beim nächsten Stück?</p>` },
          { h: "Die wichtigsten Regeln", html: `<table class="mini rules"><tr><td>Potenzregel</td><td>(x${sup("n")})' = n · x<sup>n−1</sup></td></tr><tr><td>Faktor</td><td>(a · f)' = a · f'</td></tr><tr><td>Summe</td><td>(f + g)' = f' + g'</td></tr><tr><td>Konstante</td><td>(c)' = 0</td></tr></table><p class="ex">f(x) = 3x² + 5x − 7 → f'(x) = 6x + 5</p>` },
          { h: "Später im Studium", html: `<p>Dazu kommen Produkt-, Quotienten- und Kettenregel sowie e<sup>x</sup> und ln(x). Die Potenzregel ist aber die Grundlage für fast alles.</p>` },
        ], ["dPow", "dRules", "dPolyVal", "dPow", "dRules", "dPolyVal", "dPow", "dPolyVal"]),
        L("m4-extrem", "Extremwerte", "ableitung", [
          { h: "Notwendige Bedingung", html: `<p>An einem Hoch- oder Tiefpunkt ist die Steigung 0:</p><p class="ex">f'(x) = 0</p><p>Die Lösungen sind Kandidaten für Extremstellen.</p>` },
          { h: "Hinreichende Bedingung", html: `<p>Mit der zweiten Ableitung entscheiden:</p><table class="mini"><tr><td>f''(x₀) &lt; 0</td><td>Maximum (Hochpunkt)</td></tr><tr><td>f''(x₀) &gt; 0</td><td>Minimum (Tiefpunkt)</td></tr></table><p class="ex">f(x) = −x² + 6x → f'(x) = −2x + 6 = 0 → x = 3; f''(x) = −2 &lt; 0 → Maximum</p>` },
        ], ["extremeX", "extremeType", "extremeX", "extremeType", "extremeX", "vertexX", "extremeX", "extremeType"]),
        L("m4-wirtschaft", "Kosten, Erlös und Gewinn", "ableitung", [
          { h: "Die Grundfunktionen", html: `<table class="mini"><tr><td>Erlös</td><td>E(x) = p · x</td></tr><tr><td>Kosten</td><td>K(x) = K<sub>fix</sub> + K<sub>var</sub>(x)</td></tr><tr><td>Gewinn</td><td>G(x) = E(x) − K(x)</td></tr></table>` },
          { h: "Break-even", html: `<p>Die <b>Gewinnschwelle</b>: Ab dieser Menge ist der Gewinn nicht mehr negativ.</p><p class="ex">E(x) = K(x)<br>Bei linearen Funktionen: x = K<sub>fix</sub> / (p − k<sub>v</sub>)</p><p>p − k<sub>v</sub> heißt <b>Deckungsbeitrag</b> je Stück.</p>` },
          { h: "Gewinnmaximum und Grenzkosten", html: `<p><b>Gewinnmaximum:</b> G'(x) = 0 und G''(x) &lt; 0</p><p><b>Grenzkosten:</b> K'(x), die Zusatzkosten für ein weiteres Stück.</p><p>Diese Aufgaben sind typisch für Wirtschaftsmathematik und Internes Rechnungswesen.</p>` },
        ], ["breakEven", "profitMax", "marginalCost", "breakEven", "profitMax", "marginalCost", "linMeaning", "profitMax"]),
      ],
    },
    {
      id: "m5", title: "Statistik, Logik und Mengen", desc: "Lage- und Streumaße, Aussagenlogik, Mengen, Zahlensysteme",
      lessons: [
        L("m5-lage", "Mittelwert, Median, Modus", "statistik", [
          { h: "Drei Lagemaße", html: `<table class="mini"><tr><td><b>Mittelwert</b></td><td>Summe ÷ Anzahl</td></tr><tr><td><b>Median</b></td><td>mittlerer Wert der sortierten Liste</td></tr><tr><td><b>Modus</b></td><td>häufigster Wert</td></tr></table><p>Bei gerader Anzahl ist der Median das Mittel der beiden mittleren Werte.</p>` },
          { h: "Wann welches Maß?", html: `<p>Der <b>Median</b> ist robust gegen Ausreißer (z. B. ein sehr hohes Gehalt). Der Mittelwert wird davon verzerrt.</p><p><b>Gewichteter Mittelwert:</b> Werte mit Gewichten, z. B. Modulnoten gewichtet nach ECTS. Wie genau deine Gesamtnote berechnet wird, regelt die Prüfungsordnung.</p>` },
        ], ["mean", "median", "modus", "weighted", "statMc", "median", "mean", "weighted"]),
        L("m5-streu", "Streuung", "statistik", [
          { h: "Spannweite", html: `<p>Größter minus kleinster Wert. Einfach, aber sehr empfindlich für Ausreißer.</p>` },
          { h: "Varianz und Standardabweichung", html: `<p class="ex">Varianz = Σ (x<sub>i</sub> − x̄)² / n<br>Standardabweichung = √Varianz</p><p>Je größer, desto stärker streuen die Werte um den Mittelwert.</p><p class="muted small">In der Stichprobe teilt man oft durch n − 1. Welche Formel dein Modul nutzt, steht im Studienheft.</p>` },
        ], ["rangeS", "variance", "statMc", "variance", "rangeS", "variance", "statMc", "mean"]),
        L("m5-logik", "Aussagenlogik", "logik", [
          { h: "Aussagen und Verknüpfungen", html: `<p>Eine Aussage ist wahr oder falsch. Verknüpfungen:</p><table class="mini"><tr><td>¬A</td><td>nicht A</td></tr><tr><td>A ∧ B</td><td>und: nur wahr, wenn beide wahr</td></tr><tr><td>A ∨ B</td><td>oder: wahr, wenn mindestens eins wahr</td></tr><tr><td>A → B</td><td>wenn, dann: nur falsch bei wahr → falsch</td></tr><tr><td>A ⊕ B</td><td>entweder oder</td></tr></table>` },
          { h: "Warum Logik für dich wichtig ist", html: `<p>In C# und SQL schreibst du ständig Bedingungen: <b>&&</b> (und), <b>||</b> (oder), <b>!</b> (nicht), in SQL AND, OR, NOT.</p><p><b>De Morgan:</b> ¬(A ∧ B) = ¬A ∨ ¬B und ¬(A ∨ B) = ¬A ∧ ¬B</p>` },
        ], ["truth", "truth", "logicMc", "truth", "logicMc", "truth", "logicMc", "truth"]),
        L("m5-mengen", "Mengen", "logik", [
          { h: "Mengenoperationen", html: `<table class="mini"><tr><td>A ∩ B</td><td>Schnittmenge: in A und B</td></tr><tr><td>A ∪ B</td><td>Vereinigung: in A oder B</td></tr><tr><td>A \\ B</td><td>Differenz: in A, nicht in B</td></tr><tr><td>|A|</td><td>Anzahl der Elemente</td></tr></table>` },
          { h: "Zählen ohne Doppelte", html: `<p class="ex">|A ∪ B| = |A| + |B| − |A ∩ B|</p><p>Datenbanken arbeiten genau so: INNER JOIN ähnelt der Schnittmenge, UNION der Vereinigung.</p>` },
        ], ["setOp", "setOp", "setCount", "setOp", "setCount", "setOp", "setCount", "setOp"]),
        L("m5-zahlen", "Zahlensysteme", "logik", [
          { h: "Binär", html: `<p>Computer rechnen mit 0 und 1. Jede Stelle ist eine Zweierpotenz:</p><p class="ex">1011<sub>2</sub> = 1·8 + 0·4 + 1·2 + 1·1 = 11</p>` },
          { h: "Dezimal → binär", html: `<p>Fortlaufend durch 2 teilen und die Reste von unten nach oben lesen:</p><p class="ex">13 : 2 = 6 Rest 1<br>6 : 2 = 3 Rest 0<br>3 : 2 = 1 Rest 1<br>1 : 2 = 0 Rest 1<br>→ 1101</p>` },
          { h: "Hexadezimal", html: `<p>Basis 16 mit Ziffern 0–9 und A–F (A = 10 … F = 15). Eine Hex-Ziffer entspricht genau 4 Bit.</p><p class="ex">2F<sub>16</sub> = 2·16 + 15 = 47</p><p>Kommt in Grundlagen der Informatik 1 (Codierung) vor.</p>` },
        ], ["binToDec", "decToBin", "binToDec", "hexMc", "decToBin", "binToDec", "hexMc", "decToBin"]),
      ],
    },
  ];
  // Platzhalter ersetzen
  M.units = M.units.filter((u) => !u.soon).concat(units);
  M.placement.topics.forEach((t) => { if (t.future) delete t.future; });
})();
