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
        sol: `p-q-Formel für x² + px + q = 0: x = −p/2 ± √((p/2)² − q)<br>1. Ablesen: p = ${m(p)} (Zahl vor x), q = ${m(q)} (Zahl ohne x)<br>2. −p/2 = ${num(-p / 2 + 0)}<br>3. Unter der Wurzel: (${num(p / 2 + 0)})² − ${pz(q)} = ${num((p / 2) ** 2)} − ${pz(q)} = ${num(D)}, Wurzel = ${num(Math.sqrt(D))}<br>4. Beide Lösungen: ${num(-p / 2 + 0)} + ${num(Math.sqrt(D))} = ${m(big)} und ${num(-p / 2 + 0)} − ${num(Math.sqrt(D))} = ${m(small)}<br>Gefragt: ${ask} Lösung = <b>${m(ask === "größere" ? big : small)}</b><br>Probe mit Zerlegen: (x ${sgn(-r1).trim()})(x ${sgn(-r2).trim()}) = 0` };
    },
    quadPure() {
      const a = pick([1, 2, 3, 4, 5]), k = R(2, 12), c = a * k * k;
      return { t: "num", q: `Löse ${a === 1 ? "" : a}x² = ${c}. Wie lautet die positive Lösung?`, a: k,
        sol: `${a === 1 ? "" : `1. Durch ${a} teilen, damit x² allein steht: x² = ${c} : ${a} = ${k * k}<br>`}${a === 1 ? "1" : "2"}. Wurzel ziehen: x = √${k * k} oder x = −√${k * k}, denn ${k}² und (−${k})² ergeben beide ${k * k}.<br>Lösungen: x = ${k} und x = −${k}. Positive Lösung: <b>${k}</b>` };
    },
    quadFactor() {
      const a = RNZ(-7, 7); let b = RNZ(-7, 7); while (b === a || b === -a) b = RNZ(-7, 7);
      const p = -(a + b), q = a * b;
      const f = (r) => (r > 0 ? `(x − ${r})` : `(x + ${-r})`);
      return mcU(`Welche Zerlegung gehört zu ${poly([[1, "x²"], [p, "x"], [q, ""]])}?`, `${f(a)}${f(b)}`, [`${f(-a)}${f(-b)}`, `${f(a)}${f(-b)}`, `${f(-a)}${f(b)}`],
        `Idee: (x − a)(x − b) ausmultipliziert ergibt x² − (a + b)x + a·b. Man sucht also zwei Zahlen a, b mit<br>• Summe a + b = ${m(-p)} (die Zahl vor x mit umgedrehtem Vorzeichen)<br>• Produkt a · b = ${m(q)} (die Zahl ohne x)<br>1. Passend: ${m(a)} und ${m(b)}, denn ${pz(a)} + ${pz(b)} = ${m(-p)} und ${pz(a)} · ${pz(b)} = ${m(q)}<br>2. Zerlegung: <b>${f(a)}${f(b)}</b><br>3. Nullstellen: Ein Produkt ist 0, wenn ein Faktor 0 ist → x = ${m(a)} oder x = ${m(b)}<br>Achtung Vorzeichen: Nullstelle ${m(a)} gehört zur Klammer ${f(a)}.`);
    },
    quadCount() {
      const kind = pick([0, 1, 2]);
      let p, q;
      if (kind === 2) { const r1 = R(-6, 6), r2 = r1 + R(1, 6); p = -(r1 + r2); q = r1 * r2; }
      else if (kind === 1) { const r = R(-6, 6); p = -2 * r; q = r * r; }
      else { p = 2 * R(-4, 4); q = (p / 2) ** 2 + R(1, 9); }
      const D = (p / 2) ** 2 - q;
      return { t: "mc", q: `Wie viele reelle Lösungen hat ${poly([[1, "x²"], [p, "x"], [q, ""]])} = 0?`, a: kind, opts: ["Keine", "Genau eine", "Zwei"],
        sol: `Die Anzahl der Lösungen hängt vom Teil unter der Wurzel in der p-q-Formel ab (Diskriminante): D = (p/2)² − q<br>1. Hier p = ${m(p)}, q = ${m(q)}: (${m(p)}/2)² − ${pz(q)} = ${num((p / 2) ** 2)} − ${pz(q)} = ${num(D)}<br>2. ${D > 0 ? `D &gt; 0: Wurzel ziehen geht, ± ergibt zwei verschiedene Werte → <b>zwei Lösungen</b>` : D === 0 ? `D = 0: ± 0 ergibt denselben Wert → <b>genau eine Lösung</b>` : `D &lt; 0: Aus einer negativen Zahl kann man keine (reelle) Wurzel ziehen → <b>keine Lösung</b>`}<br>Bild: Die Parabel schneidet die x-Achse ${D > 0 ? "zweimal" : D === 0 ? "nicht, sie berührt sie nur einmal" : "gar nicht"}.`, fixedOrder: true };
    },

    // ---------- Lineare Funktionen ----------
    linEval() {
      const mm = RNZ(-6, 6), b = R(-10, 10), x = R(-5, 8);
      return { t: "num", q: `f(x) = ${lin(mm, b)}. Berechne f(${m(x)}).`, a: mm * x + b, sol: `f(${m(x)}) heißt: Setze für jedes x die Zahl ${m(x)} ein.<br>f(${m(x)}) = ${m(mm)} · ${pz(x)}${sgn(b)}<br>Erst malnehmen (Punkt vor Strich): ${m(mm)} · ${pz(x)} = ${m(mm * x)}<br>Dann ${b < 0 ? "abziehen" : "addieren"}: ${m(mm * x)}${sgn(b)} = <b>${m(mm * x + b)}</b>` };
    },
    linSlope() {
      const mm = RNZ(-5, 6), x1 = R(-5, 3), x2 = x1 + R(1, 5), y1 = R(-6, 6), y2 = y1 + mm * (x2 - x1);
      return { t: "num", q: `Eine Gerade geht durch P(${m(x1)} | ${m(y1)}) und Q(${m(x2)} | ${m(y2)}). Wie groß ist die Steigung m?`, a: mm,
        sol: `Steigung = wie viel geht es nach oben, wenn man nach rechts geht: „Höhenunterschied durch Seitenunterschied“.<br>Höhenunterschied: y₂ − y₁ = ${m(y2)} − ${pz(y1)} = ${m(y2 - y1)}<br>Seitenunterschied: x₂ − x₁ = ${m(x2)} − ${pz(x1)} = ${x2 - x1}<br>m = ${m(y2 - y1)} / ${x2 - x1} = <b>${m(mm)}</b>${mm < 0 ? " (negativ: die Gerade fällt)" : ""}` };
    },
    linIntercept() {
      const mm = RNZ(-5, 5), x = R(-4, 6), b = R(-9, 9), y = mm * x + b;
      return { t: "num", q: `Eine Gerade hat die Steigung ${m(mm)} und geht durch P(${m(x)} | ${m(y)}). Wie lautet der y-Achsenabschnitt b?`, a: b,
        sol: `Geradengleichung: y = m · x + b. Bekannt sind m = ${m(mm)} und der Punkt (x = ${m(x)}, y = ${m(y)}).<br>1. Einsetzen: ${m(y)} = ${m(mm)} · ${pz(x)} + b<br>2. Ausrechnen: ${m(y)} = ${m(mm * x)} + b<br>3. ${mm * x < 0 ? `+ ${-mm * x}` : `− ${mm * x}`} auf beiden Seiten: b = ${m(y)} − ${pz(mm * x)} = <b>${m(b)}</b>` };
    },
    linZero() {
      let mm = RNZ(-6, 6), b = RNZ(-12, 12); if (b % mm === 0) b += 1;
      return { t: "frac", simplest: true, q: `Wo hat f(x) = ${lin(mm, b)} ihre Nullstelle? <span class="muted small">(als Bruch)</span>`, a: simp(-b, mm),
        sol: `Nullstelle heißt: An dieser Stelle ist f(x) = 0, die Gerade schneidet die x-Achse.<br>1. Gleich null setzen: ${lin(mm, b)} = 0<br>2. ${b < 0 ? `+ ${-b}` : `− ${b}`} auf beiden Seiten: ${lin(mm, 0)} = ${m(-b)}<br>3. Durch ${m(mm)} teilen: x = <b>${FS(-b, mm)}</b>` };
    },
    linMeaning() {
      const fix = pick([200, 500, 1000]), v = pick([3, 5, 8]);
      return mcU(`Die Kostenfunktion lautet K(x) = ${v}x + ${fix}. Was bedeutet die ${v}?`, "Variable Kosten je Stück", ["Fixkosten je Stück", "Durchschnittskosten je Stück", "Grenzgewinn je Stück"],
        `Die Steigung sagt, um wie viel die Kosten pro zusätzlichem Stück steigen: ${v} € je Stück. ${fix} € sind die Fixkosten (y-Achsenabschnitt).`);
    },

    // ---------- Quadratische Funktionen ----------
    vertexX() {
      const d = R(-6, 6), e = R(-9, 9), a = pick([1, 1, -1, 2]);
      const B = -2 * a * d, C = a * d * d + e;
      return { t: "num", q: `Bei welchem x liegt der Scheitelpunkt von f(x) = ${poly([[a, "x²"], [B, "x"], [C, ""]])}?`, a: d,
        sol: `Der Scheitelpunkt ist der höchste bzw. tiefste Punkt der Parabel. Dort ist die Steigung 0.<br>Formel für f(x) = ax² + bx + c: x<sub>S</sub> = −b / (2a)<br>Hier ist a = ${m(a)}, b = ${m(B)}: x<sub>S</sub> = −(${m(B)}) / (2 · ${pz(a)}) = ${m(-B)} / ${m(2 * a)} = <b>${m(d)}</b><br>Gleicher Weg mit Ableitung: f'(x) = ${poly([[2 * a, "x"], [B, ""]])} = 0 setzen und nach x auflösen.` };
    },
    vertexY() {
      const d = R(-5, 5), e = R(-9, 9);
      return { t: "num", q: `Welchen y-Wert hat der Scheitelpunkt von f(x) = ${poly([[1, "x²"], [-2 * d, "x"], [d * d + e, ""]])}?`, a: e,
        sol: `1. Erst den x-Wert des Scheitelpunkts: x<sub>S</sub> = −b / (2a) = ${m(2 * d)} / 2 = ${m(d)}<br>2. Diesen x-Wert in f einsetzen: f(${m(d)}) = ${pz(d)}² ${sgn(-2 * d).trim()} · ${pz(d)} ${sgn(d * d + e).trim()} = ${m(d * d)} ${sgn(-2 * d * d).trim()} ${sgn(d * d + e).trim()} = <b>${m(e)}</b><br>Kontrolle mit der Scheitelform: f(x) = (x ${sgn(-d).trim()})² ${sgn(e).trim()}. Daran liest man den Scheitelpunkt (${m(d)} | ${m(e)}) direkt ab.` };
    },
    parabolaOpen() {
      const a = pick([-3, -2, -1, 1, 2, 3]);
      return { t: "mc", q: `Wie ist die Parabel f(x) = ${poly([[a, "x²"], [R(-5, 5), "x"], [R(-5, 5), ""]])} geöffnet?`, a: a > 0 ? 0 : 1, opts: ["Nach oben (hat ein Minimum)", "Nach unten (hat ein Maximum)"], fixedOrder: true,
        sol: `Entscheidend ist nur die Zahl vor x² (hier ${m(a)}). Die anderen Glieder verschieben die Parabel nur.<br>${a > 0 ? `${m(a)} ist positiv: Für große x (egal ob + oder −) wird x² riesig und positiv, die Kurve geht an beiden Enden nach oben. Ein U → <b>nach oben geöffnet</b>, der Scheitel ist der tiefste Punkt (Minimum).` : `${m(a)} ist negativ: Für große x wird ${m(a)} · x² riesig negativ, die Kurve geht an beiden Enden nach unten. Ein umgedrehtes U → <b>nach unten geöffnet</b>, der Scheitel ist der höchste Punkt (Maximum).`}` };
    },

    // ---------- Gleichungssysteme ----------
    lgsAdd() {
      const x = R(-6, 10), y = R(-6, 10);
      return { t: "num", q: `x + y = ${m(x + y)} und x − y = ${m(x - y)}. Wie groß ist x?`, a: x,
        sol: `Additionsverfahren: Addiert man beide Gleichungen, fällt y weg (+y und −y heben sich auf).<br>(x + y) + (x − y) = ${m(x + y)} + ${pz(x - y)}<br>2x = ${m(2 * x)} → x = <b>${m(x)}</b><br>y bekommt man durch Einsetzen in die erste Gleichung: ${m(x)} + y = ${m(x + y)} → y = ${m(y)}` };
    },
    lgs2() {
      const x = R(-5, 6), y = R(-5, 6);
      let a1 = RNZ(-4, 5), b1 = RNZ(-4, 5), a2 = RNZ(-4, 5), b2 = RNZ(-4, 5);
      while (a1 * b2 - a2 * b1 === 0) b2 = RNZ(-4, 5);
      const c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y;
      const ask = pick(["x", "y"]);
      return { t: "num", q: `Löse das Gleichungssystem:<br>I: ${poly([[a1, "x"], [b1, "y"]])} = ${m(c1)}<br>II: ${poly([[a2, "x"], [b2, "y"]])} = ${m(c2)}<br>Wie groß ist ${ask}?`, a: ask === "x" ? x : y,
        sol: `Additionsverfahren: Die Gleichungen so malnehmen, dass x beim Abziehen wegfällt.<br>1. I mal ${pz(a2)}: ${poly([[a1 * a2, "x"], [b1 * a2, "y"]])} = ${m(c1 * a2)}<br>2. II mal ${pz(a1)}: ${poly([[a1 * a2, "x"], [b2 * a1, "y"]])} = ${m(c2 * a1)}<br>3. Zweite von erster abziehen, x fällt weg: ${m(b1 * a2 - b2 * a1)}y = ${m(c1 * a2 - c2 * a1)} → y = ${ask === "y" ? `<b>${m(y)}</b>` : m(y)}<br>4. y in I einsetzen: ${poly([[a1, "x"]])} ${b1 * y < 0 ? "−" : "+"} ${Math.abs(b1 * y)} = ${m(c1)} → ${poly([[a1, "x"]])} = ${m(c1 - b1 * y)} → x = ${ask === "x" ? `<b>${m(x)}</b>` : m(x)}<br>Probe in II: ${m(a2)} · ${pz(x)} ${b2 < 0 ? "−" : "+"} ${Math.abs(b2)} · ${pz(y)} = ${m(c2)} ✓` };
    },
    lgsText() {
      const k = pick([2, 2.5, 3, 3.5]), c = pick([2.5, 3, 3.5, 4, 4.5]);
      const a1 = R(1, 3), b1 = R(1, 3), a2 = R(1, 4), b2 = R(1, 4);
      if (a1 * b2 === a2 * b1) return G.lgsText();
      return { t: "num", q: `${a1} Kaffee und ${b1} Kuchen kosten ${eur(a1 * k + b1 * c)}. ${a2} Kaffee und ${b2} Kuchen kosten ${eur(a2 * k + b2 * c)}. Was kostet ein Kuchen in €?`, a: c, tol: 0.01, unit: "€",
        sol: `1. Unbekannte festlegen: k = Preis Kaffee, c = Preis Kuchen<br>2. Gleichungen aufstellen:<br>I: ${a1}k + ${b1}c = ${num(a1 * k + b1 * c)}<br>II: ${a2}k + ${b2}c = ${num(a2 * k + b2 * c)}<br>3. k wegbekommen: I mal ${a2}, II mal ${a1}, dann abziehen:<br>(${a2 * b1} − ${a1 * b2})c = ${num(a2 * (a1 * k + b1 * c))} − ${num(a1 * (a2 * k + b2 * c))} → ${m(a2 * b1 - a1 * b2)}c = ${num(Math.round((a2 * b1 - a1 * b2) * c * 100) / 100)} → c = <b>${eur(c)}</b><br>4. In I einsetzen: ${a1}k = ${num(a1 * k + b1 * c)} − ${num(b1 * c)} → k = ${eur(k)}<br>Probe in II: ${a2} · ${num(k)} + ${b2} · ${num(c)} = ${num(a2 * k + b2 * c)} ✓` };
    },

    // ---------- Ableitungen ----------
    dPow() {
      const a = RNZ(-6, 8), n = R(2, 6);
      const co = (v) => (v === 1 ? "" : v === -1 ? "−" : m(v)), e1 = n - 1 === 1 ? "" : sup(n - 1);
      const right = `${co(a * n)}x${e1}`;
      return mcU(`f(x) = ${co(a)}x${sup(n)}. Was ist f'(x)?`, right,
        [`${co(a * n)}x${sup(n)}`, `${co(a)}x${e1}`, `${co(a * (n - 1))}x${e1}`],
        `Potenzregel: (x<sup>n</sup>)' = n · x<sup>n−1</sup>. Der Exponent kommt nach vorne, oben wird 1 abgezogen.<br>1. Exponent nach vorne: ${m(a)} · ${n} = ${m(a * n)} (der Faktor ${m(a)} bleibt einfach stehen)<br>2. Neuer Exponent: ${n} − 1 = ${n - 1}<br>f'(x) = <b>${right}</b>`);
    },
    dPolyVal() {
      const a = R(-3, 3), b = R(-5, 5), c = R(-9, 9), d = R(-9, 9), x = R(-3, 3);
      if (a === 0 && b === 0) return G.dPolyVal();
      const val = 3 * a * x * x + 2 * b * x + c;
      return { t: "num", q: `f(x) = ${poly([[a, "x³"], [b, "x²"], [c, "x"], [d, ""]])}. Berechne f'(${m(x)}).`, a: val,
        sol: `1. Ableiten mit der Potenzregel (Exponent nach vorne, Exponent minus 1), jedes Glied einzeln:<br>f'(x) = ${poly([[3 * a, "x²"], [2 * b, "x"], [c, ""]])}` + (d ? `<br>Die Konstante ${m(d)} fällt weg, weil sich eine feste Zahl nicht ändert (Steigung 0).` : "") + `<br>2. ${m(x)} einsetzen: f'(${m(x)}) = ${3 * a ? `${m(3 * a)} · ${pz(x)}² ` : ""}${2 * b ? `${2 * b < 0 ? "−" : "+"} ${Math.abs(2 * b)} · ${pz(x)} ` : ""}${c ? `${c < 0 ? "−" : "+"} ${Math.abs(c)}` : ""} = <b>${m(val)}</b>` };
    },
    dRules() {
      return pick([
        { t: "mc", q: "Was ist die Ableitung einer Konstanten, z. B. f(x) = 7?", opts: ["0", "7", "7x", "1"], a: 0, sol: "Die Ableitung misst, wie stark sich f ändert. f(x) = 7 ist für jedes x gleich 7, eine waagerechte Linie.<br>Eine waagerechte Linie hat überall die Steigung 0, also f'(x) = <b>0</b>.<br>Darum fallen konstante Glieder (z. B. Fixkosten) beim Ableiten immer weg." },
        { t: "mc", q: "f(x) = 5x. Was ist f'(x)?", opts: ["5", "5x", "x", "0"], a: 0, sol: "5x ist 5 · x¹. Potenzregel: Exponent 1 nach vorne, Exponent minus 1 → 1 · 5 · x⁰ = 5 · 1 = 5. Anschaulich: Die Gerade 5x hat überall die Steigung 5." },
        { t: "mc", q: "f(x) = √x = x<sup>1/2</sup>. Was ist f'(x)?", opts: ["½ · x<sup>−1/2</sup>", "x<sup>−1/2</sup>", "½ · x<sup>1/2</sup>", "2x"], a: 0, sol: "Potenzregel gilt auch für Brüche: ½ · x<sup>½ − 1</sup> = ½ · x<sup>−½</sup>" },
        { t: "mc", q: "Was sagt die Ableitung f'(x) an einer Stelle aus?", opts: ["Die Steigung des Graphen an dieser Stelle", "Den Funktionswert", "Die Nullstelle", "Den Flächeninhalt"], a: 0, sol: "Die Ableitung f'(x₀) ist die Steigung der Kurve genau an der Stelle x₀ (die Steigung der Tangente dort).<br>Sie sagt: Um wie viel ändert sich f ungefähr, wenn x um 1 wächst?<br>In der BWL: Ableitung der Kostenfunktion = Grenzkosten (was kostet das nächste Stück ungefähr)." },
      ]);
    },
    extremeX() {
      const a = R(1, 4), xs = R(-4, 8), c = R(-10, 20);
      const b = 2 * a * xs; // f(x) = -a x² + b x + c → Max bei b/(2a)
      return { t: "num", q: `An welcher Stelle x hat f(x) = ${poly([[-a, "x²"], [b, "x"], [c, ""]])} ihr Maximum?`, a: xs,
        sol: `Am höchsten Punkt ist die Steigung 0. Deshalb: Ableitung bilden und gleich 0 setzen.<br>1. Ableiten: f'(x) = ${poly([[-2 * a, "x"], [b, ""]])}<br>2. Gleich 0 setzen: ${poly([[-2 * a, "x"], [b, ""]])} = 0 → ${2 * a}x = ${m(b)} → x = <b>${m(xs)}</b><br>3. Prüfen, ob es ein Maximum ist: f''(x) = ${m(-2 * a)} ist negativ, die Kurve ist nach unten gewölbt → Maximum.` };
    },
    extremeType() {
      const v = RNZ(-8, 8);
      return { t: "mc", q: `An der Stelle x₀ gilt f'(x₀) = 0 und f''(x₀) = ${m(v)}. Was liegt vor?`, a: v > 0 ? 0 : 1, opts: ["Ein Minimum (Tiefpunkt)", "Ein Maximum (Hochpunkt)", "Kein Extremum möglich"], fixedOrder: true,
        sol: `f'(x₀) = 0 heißt: Die Kurve ist dort waagerecht. Ob oben oder unten, sagt die zweite Ableitung (die Krümmung).<br>${v > 0 ? `f''(x₀) = ${m(v)} &gt; 0: Die Kurve ist nach links gekrümmt wie ein U (Schale). Der waagerechte Punkt liegt unten → <b>Minimum</b>.` : `f''(x₀) = ${m(v)} &lt; 0: Die Kurve ist nach rechts gekrümmt wie ein umgedrehtes U (Hügel). Der waagerechte Punkt liegt oben → <b>Maximum</b>.`}<br>Merkhilfe: f'' positiv → lächelnder Mund ∪ → Tiefpunkt.` };
    },
    breakEven() {
      const F0 = pick([600, 1200, 2000, 3000, 4800]), k = pick([4, 6, 8, 10, 12]), p = k + pick([2, 3, 4, 5, 6]);
      if (F0 % (p - k) !== 0) return G.breakEven();
      return { t: "num", q: `Preis ${eur(p)} je Stück, variable Kosten ${eur(k)} je Stück, Fixkosten ${eur(F0)}. Ab welcher Menge macht der Betrieb keinen Verlust (Break-even)?`, a: F0 / (p - k), unit: "Stück",
        sol: `Break-even: Erlös und Kosten sind gleich groß, kein Gewinn und kein Verlust.<br>1. Erlös: ${p}x (Preis mal Menge). Kosten: ${F0} + ${k}x (Fixkosten plus variable Kosten)<br>2. Gleichsetzen: ${p}x = ${F0} + ${k}x<br>3. ${k}x abziehen: ${p - k}x = ${F0}<br>4. Durch ${p - k} teilen: x = <b>${F0 / (p - k)} Stück</b><br>Anschaulich: Jedes Stück bringt ${p - k} € über seine eigenen Kosten hinaus (Deckungsbeitrag). Davon müssen die ${eur(F0)} Fixkosten gedeckt werden: ${F0} : ${p - k} = ${F0 / (p - k)}` };
    },
    profitMax() {
      const a = pick([0.5, 1, 2]), xs = R(10, 60), F0 = pick([100, 200, 500]);
      const db = 2 * a * xs; // G(x) = db x − a x² − F
      return { t: "num", q: `Der Gewinn ist G(x) = ${num(db)}x − ${a === 1 ? "" : num(a)}x² − ${F0}. Bei welcher Menge x ist der Gewinn maximal?`, a: xs, unit: "Stück",
        sol: `Der Gewinn ist dort am größten, wo er nicht mehr steigt: Steigung G'(x) = 0.<br>1. Ableiten: G'(x) = ${num(db)} − ${2 * a === 1 ? "" : num(2 * a)}x (die Fixkosten ${F0} fallen weg)<br>2. Gleich 0 setzen: ${num(db)} = ${2 * a === 1 ? "" : num(2 * a)}x → x = ${2 * a === 1 ? `<b>${xs}</b>` : `${num(db)} / ${num(2 * a)} = <b>${xs}</b>`}<br>3. Prüfen: G''(x) = −${num(2 * a)} ist negativ → wirklich ein Maximum.<br>Bedeutung: Wer mehr als ${xs} Stück verkauft, verdient wieder weniger.` };
    },
    marginalCost() {
      const a = pick([0.5, 1, 2]), k = R(2, 10), F0 = pick([100, 500]), x = R(5, 30);
      return { t: "num", q: `K(x) = ${a === 1 ? "" : num(a)}x² + ${k}x + ${F0}. Wie hoch sind die Grenzkosten K'(x) bei x = ${x}?`, a: 2 * a * x + k, unit: "€",
        sol: `Grenzkosten = Ableitung der Kostenfunktion. Sie sagen ungefähr, was das nächste Stück zusätzlich kostet.<br>1. Ableiten: ${a === 1 ? "" : num(a)}x² → ${2 * a === 1 ? "" : num(2 * a)}x, ${k}x → ${k}, die Fixkosten ${F0} fallen weg.<br>K'(x) = ${2 * a === 1 ? "" : num(2 * a)}x + ${k}<br>2. x = ${x} einsetzen: ${num(2 * a)} · ${x} + ${k} = <b>${num(2 * a * x + k)} €</b>` };
    },

    // ---------- Statistik ----------
    mean() {
      const n = R(4, 7); const xs = Array.from({ length: n }, () => R(1, 20)); let s = xs.reduce((a, b) => a + b, 0);
      const fix = (n - (s % n)) % n; xs[n - 1] += fix; s += fix;
      return { t: "num", q: `Berechne den Mittelwert von ${shuffle(xs).join(", ")}.`, a: s / n, sol: `Mittelwert (Durchschnitt) = Summe aller Werte geteilt durch ihre Anzahl.<br>1. Summe: ${xs.join(" + ")} = ${s}<br>2. Anzahl: ${n} Werte<br>3. ${s} : ${n} = <b>${num(s / n)}</b>` };
    },
    median() {
      const n = pick([5, 6, 7]); const xs = Array.from({ length: n }, () => R(1, 30)); const sorted = xs.slice().sort((a, b) => a - b);
      const med = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
      return { t: "num", q: `Wie lautet der Median von ${xs.join(", ")}?`, a: med,
        sol: `Der Median ist der Wert in der Mitte, wenn man alle Werte der Größe nach ordnet.<br>1. Sortieren: ${sorted.join(", ")}<br>2. ${n % 2 ? `${n} Werte (ungerade): Der ${(n + 1) / 2}. Wert steht genau in der Mitte → <b>${med}</b>` : `${n} Werte (gerade): Es gibt zwei mittlere Werte (${n / 2}. und ${n / 2 + 1}.), davon der Durchschnitt: (${sorted[n / 2 - 1]} + ${sorted[n / 2]}) / 2 = <b>${num(med)}</b>`}<br>Vorteil gegenüber dem Mittelwert: Ein einzelner Ausreißer verzerrt den Median kaum.` };
    },
    modus() {
      const mo = R(1, 9); const xs = [mo, mo, mo]; while (xs.length < 7) { const v = R(1, 9); if (v !== mo && xs.filter((x) => x === v).length < 2) xs.push(v); }
      return { t: "num", q: `Wie lautet der Modus (häufigster Wert) von ${shuffle(xs).join(", ")}?`, a: mo, sol: `Der Modus ist der Wert, der am häufigsten vorkommt. Zählen: ${[...new Set(xs)].sort((x, y) => x - y).map((v) => `${v} → ${xs.filter((x) => x === v).length}×`).join(", ")}<br>${mo} kommt dreimal vor, öfter als jeder andere Wert → Modus <b>${mo}</b>` };
    },
    rangeS() {
      const xs = Array.from({ length: 6 }, () => R(-5, 40));
      return { t: "num", q: `Wie groß ist die Spannweite von ${xs.map(m).join(", ")}?`, a: Math.max(...xs) - Math.min(...xs), sol: `Die Spannweite zeigt, wie weit die Werte auseinanderliegen: größter Wert minus kleinster Wert.<br>Größter Wert: ${m(Math.max(...xs))}, kleinster Wert: ${m(Math.min(...xs))}<br>${m(Math.max(...xs))} − ${pz(Math.min(...xs))} = <b>${Math.max(...xs) - Math.min(...xs)}</b>` };
    },
    variance() {
      const mu = R(3, 10); const ds = pick([[-2, 0, 2], [-1, 1, -3, 3], [-2, -1, 1, 2], [-4, 0, 4], [-3, -1, 1, 3], [-1, 0, 1]]);
      const xs = ds.map((d) => mu + d); const v = ds.reduce((a, d) => a + d * d, 0) / ds.length;
      return { t: "num", q: `Berechne die Varianz (Grundgesamtheit, Division durch n) von ${xs.join(", ")}. <span class="muted small">(auf 2 Nachkommastellen)</span>`, a: Math.round(v * 100) / 100, tol: 0.011,
        sol: `Varianz = durchschnittliche quadrierte Abweichung vom Mittelwert. Sie misst, wie stark die Werte streuen.<br>1. Mittelwert: (${xs.join(" + ")}) / ${xs.length} = ${mu}<br>2. Abweichung jedes Werts vom Mittelwert: ${ds.map(m).join(", ")}<br>3. Quadrieren (damit Minus und Plus sich nicht aufheben): ${ds.map((d) => d * d).join(", ")}<br>4. Summe: ${ds.reduce((a, d) => a + d * d, 0)}, durch Anzahl ${ds.length}: Varianz = <b>${num(v)}</b><br>Zusatz: Standardabweichung = √Varianz ≈ ${num(Math.sqrt(v))} (wieder in der Einheit der Daten).` };
    },
    weighted() {
      const mods = shuffle([["Mathe", 10], ["BWL", 10], ["WI", 10], ["Seminar", 5], ["Projekt", 15]]).slice(0, 3);
      const grades = mods.map(() => pick([1.3, 1.7, 2.0, 2.3, 2.7, 3.0, 3.3]));
      const w = mods.reduce((a, x) => a + x[1], 0), s = mods.reduce((a, x, i) => a + x[1] * grades[i], 0);
      return { t: "num", q: `Gewichteter Notenschnitt: ${mods.map((x, i) => `${x[0]} ${num(grades[i], 1)} (${x[1]} ECTS)`).join(", ")}. <span class="muted small">(auf 2 Nachkommastellen)</span>`, a: Math.round(s / w * 100) / 100, tol: 0.011,
        sol: `Gewichteter Schnitt: Jede Note zählt so oft, wie das Modul ECTS hat. Große Module zählen mehr.<br>1. Note mal ECTS: ${mods.map((x, i) => `${num(grades[i], 1)} · ${x[1]} = ${num(grades[i] * x[1], 1)}`).join(", ")}<br>2. Summe: ${num(s, 1)}<br>3. Durch die Summe der ECTS teilen: ${num(s, 1)} / ${w} = <b>${num(s / w)}</b><br>Hinweis: Wie genau gerundet und gewichtet wird, steht in deiner Prüfungsordnung.` };
    },
    statMc() {
      return pick([
        { t: "mc", q: "Die Gehälter in einer Firma: viele um 3.000 €, eins bei 50.000 €. Welcher Wert beschreibt das typische Gehalt besser?", opts: ["Median", "Mittelwert", "Spannweite", "Varianz"], a: 0, sol: "Ein einziger sehr großer Wert verändert die Summe stark und damit den Mittelwert. Der Median schaut nur, welcher Wert in der Mitte liegt, egal wie extrem die Ränder sind.<br>Beispiel: 3.000, 3.000, 3.100, 3.200, 50.000 → Mittelwert 12.460 €, Median 3.100 €.<br>Der Median beschreibt das typische Gehalt hier also viel besser." },
        { t: "mc", q: "Was misst die Standardabweichung?", opts: ["Wie stark Werte um den Mittelwert streuen", "Den häufigsten Wert", "Den mittleren Wert der sortierten Liste", "Die Anzahl der Werte"], a: 0, sol: "Die Standardabweichung misst, wie weit die Werte typischerweise vom Mittelwert entfernt liegen, also wie stark sie streuen.<br>Rechnung: Varianz (mittlere quadrierte Abweichung) und davon die Wurzel. Durch die Wurzel hat sie wieder dieselbe Einheit wie die Daten (z. B. € statt €²).<br>Kleine Standardabweichung: Werte liegen eng beieinander." },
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
        { t: "mc", q: "Wann ist die Implikation „A → B“ falsch?", opts: ["Nur wenn A wahr und B falsch ist", "Wenn A falsch ist", "Wenn beide falsch sind", "Wenn beide wahr sind"], a: 0, sol: "„A → B“ heißt: Wenn A gilt, dann gilt auch B. Das ist ein Versprechen.<br>Gebrochen ist es nur, wenn A wahr ist und B trotzdem falsch: <b>wahr → falsch = falsch</b>.<br>Ist A falsch, wurde nichts versprochen, die Implikation gilt dann immer als wahr.<br>Beispiel: „Wenn es regnet, ist die Straße nass.“ Falsch ist das nur, wenn es regnet und die Straße trocken bleibt." },
        { t: "mc", q: "In C# schreibt man „und“ als &&. Was ergibt (5 > 3) && (2 > 4)?", opts: ["false", "true", "5", "Fehler"], a: 0, sol: "&& ist das logische Und: nur wahr, wenn beide Seiten wahr sind.<br>1. Linke Seite: 5 &gt; 3 → wahr<br>2. Rechte Seite: 2 &gt; 4 → falsch<br>3. wahr && falsch → <b>false</b>" },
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
        sol: `Einfach addieren wäre falsch: Die ${both} Personen, die beides nutzen, stecken in beiden Zahlen und würden doppelt gezählt.<br>Ein-/Ausschluss-Formel: |A ∪ B| = |A| + |B| − |A ∩ B|<br>1. Addieren: ${a} + ${b} = ${a + b}<br>2. Doppelt Gezählte einmal abziehen: ${a + b} − ${both} = <b>${a + b - both}</b><br>Kontrolle: nur Excel ${a - both}, nur SQL ${b - both}, beides ${both} → ${a - both} + ${b - both} + ${both} = ${a + b - both} ✓` };
    },
    binToDec() {
      const v = R(5, 63), b = v.toString(2);
      return { t: "num", q: `Wandle die Binärzahl ${b}<sub>2</sub> in eine Dezimalzahl um.`, a: v,
        sol: `Im Binärsystem hat jede Stelle den doppelten Wert der Stelle rechts davon: von rechts 1, 2, 4, 8, 16, …<br>1. Stellenwerte: ${b.split("").map((d, i) => `${d}·2${sup(b.length - 1 - i)}`).join(" + ")}<br>2. Ausgerechnet: ${b.split("").map((d, i) => `${d}·${2 ** (b.length - 1 - i)}`).join(" + ")}<br>3. Nur die Stellen mit 1 zählen: ${b.split("").map((d, i) => (d === "1" ? 2 ** (b.length - 1 - i) : null)).filter((x) => x !== null).join(" + ")} = <b>${v}</b>` };
    },
    decToBin() {
      const v = R(5, 63), b = v.toString(2);
      return { t: "num", q: `Wandle ${v} in eine Binärzahl um. <span class="muted small">(nur 0 und 1 eingeben)</span>`, a: parseInt(b, 10), digits: true,
        sol: `Fortlaufend durch 2 teilen, Reste von unten nach oben lesen:<br>${(() => { let x = v, r = []; while (x > 0) { r.push(`${x} : 2 = ${Math.floor(x / 2)} Rest ${x % 2}`); x = Math.floor(x / 2); } return r.join("<br>"); })()}<br>→ ${b}` };
    },
    hexMc() {
      const v = R(16, 255); const h = v.toString(16).toUpperCase();
      return mcU(`Welche Dezimalzahl ist ${h}<sub>16</sub> (hexadezimal)?`, String(v), [String(v + 16), String(v - 6), String(parseInt(h, 10) || v + 10)],
        `Hexadezimal hat 16 Ziffern: 0–9 und A=10, B=11, C=12, D=13, E=14, F=15.<br>Bei zwei Stellen zählt die linke 16-fach, die rechte einfach (wie Zehner und Einer, nur mit 16).<br>${h} = ${h[0]} · 16 + ${h[1]} = ${parseInt(h[0], 16)} · 16 + ${parseInt(h[1], 16)} = ${parseInt(h[0], 16) * 16} + ${parseInt(h[1], 16)} = <b>${v}</b>`);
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
