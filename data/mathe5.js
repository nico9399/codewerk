// Codewerk – Mathe Teil 8: Lücken zu 31101 (Einheiten 3–5: Rn-Optimierung, uneigentliche Integrale, Lineare Algebra & Optimierung)
(function () {
  const { R, RNZ, pick, simp, F, m, mat } = window.U;
  const M = window.CW_AREAS.find((a) => a.id === "mathe");
  const G = M.gen;
  const mc = (q, opts, sol) => ({ t: "mc", q, opts, a: 0, sol });
  const mcU = (q, right, wrongs, sol) => { const opts = [right]; for (const w of wrongs) if (!opts.includes(w)) opts.push(w); return { t: "mc", q, a: 0, opts, sol }; };
  const L = (id, title, topic, learn, ex) => ({ id, title, topic, learn, ex });
  const det2 = (a, b, c, d) => a * d - b * c;
  const det3 = (A) => A[0][0] * det2(A[1][1], A[1][2], A[2][1], A[2][2]) - A[0][1] * det2(A[1][0], A[1][2], A[2][0], A[2][2]) + A[0][2] * det2(A[1][0], A[1][1], A[2][0], A[2][1]);
  const pz = (v) => (v < 0 ? `(${m(v)})` : m(v));
  const vec = (v) => `(${v.map(m).join(", ")})`;
  const sgnTerm = (c, v, first) => (c === 0 ? "" : `${first ? (c < 0 ? "−" : "") : c < 0 ? " − " : " + "}${Math.abs(c) === 1 ? "" : Math.abs(c)}${v}`);
  const row = (r, b) => { let s = "", first = true; ["x", "y", "z"].forEach((v, i) => { const t = sgnTerm(r[i], v, first); if (t) { s += t; first = false; } }); return `${s} = ${m(b)}`; };

  Object.assign(G, {
    lgs3() {
      for (;;) {
        const A = [0, 1, 2].map(() => [0, 1, 2].map(() => R(-3, 4))), D = det3(A);
        if (!D || A.some((r) => r.every((x) => x === 0))) continue;
        const s = [RNZ(-4, 4), R(-4, 4), RNZ(-4, 4)], b = A.map((r) => r[0] * s[0] + r[1] * s[1] + r[2] * s[2]);
        const k = R(0, 2), Ak = A.map((r, i) => r.map((x, j) => (j === k ? b[i] : x))), Dk = det3(Ak), v = "xyz"[k];
        return { t: "num", q: `Löse das Gleichungssystem und gib <b>${v}</b> an:<br>${A.map((r, i) => row(r, b[i])).join("<br>")}`, a: s[k],
          sol: `Weg mit der Cramerschen Regel: ${v} = det(A<sub>${v}</sub>) / det(A). A<sub>${v}</sub> entsteht, wenn man die ${v}-Spalte durch die rechte Seite ersetzt.<br>1. Koeffizientenmatrix A = ${window.U.mat(A)}, det(A) = ${m(D)} (≠ 0, also genau eine Lösung)<br>2. ${v}-Spalte ersetzen: A<sub>${v}</sub> = ${window.U.mat(Ak)}, det(A<sub>${v}</sub>) = ${m(Dk)}<br>3. ${v} = ${m(Dk)} / ${pz(D)} = <b>${m(s[k])}</b><br>3×3-Determinanten rechnet man mit der Regel von Sarrus: drei Produkte entlang der Hauptdiagonalen addieren, drei entlang der Gegendiagonalen abziehen.<br>Alternativ Gauß: eine Variable nach der anderen eliminieren. Vollständige Lösung: x = ${m(s[0])}, y = ${m(s[1])}, z = ${m(s[2])}.<br>Probe in Zeile 1: ${A[0].map((c, j) => `${pz(c)}·${pz(s[j])}`).join(" + ")} = ${m(b[0])} ✓` };
      }
    },
    lgsType() {
      const kind = R(0, 2), a = RNZ(-3, 3), b = RNZ(-3, 3), k = pick([2, 3, -2]), c = R(-6, 6);
      const r2 = [a * k, b * k], c2 = kind === 0 ? c * k : kind === 1 ? c * k + pick([1, 2, -1]) : null;
      if (kind === 2) {
        const B = [RNZ(-3, 3), RNZ(-3, 3)], D = a * B[1] - b * B[0];
        if (!D) return G.lgsType();
        return mcU(`Wie viele Lösungen hat das System?<br>${row([a, b, 0], c)}<br>${row([B[0], B[1], 0], c + 1)}`, "genau eine", ["keine", "unendlich viele"], `Jede Gleichung ist eine Gerade. Die Frage ist: schneiden sie sich, sind sie parallel oder gleich?<br>Test mit der Determinante (Zahlen vor x und y): det = ${pz(a)}·${pz(B[1])} − ${pz(b)}·${pz(B[0])} = ${m(D)}<br>det ≠ 0 → die Geraden haben verschiedene Steigungen und schneiden sich in einem Punkt → <b>genau eine Lösung</b>.`);
      }
      return mcU(`Wie viele Lösungen hat das System?<br>${row([a, b, 0], c)}<br>${row([r2[0], r2[1], 0], c2)}`, kind === 0 ? "unendlich viele" : "keine", ["genau eine", kind === 0 ? "keine" : "unendlich viele"],
        `Jede Gleichung ist eine Gerade. Vergleiche die Zeilen:<br>1. Links: ${pz(a)}·${pz(k)} = ${m(r2[0])} und ${pz(b)}·${pz(k)} = ${m(r2[1])}. Die zweite Zeile ist links das ${m(k)}-fache der ersten → gleiche Steigung (det = 0).<br>2. Rechts: ${pz(c)} · ${pz(k)} = ${m(c * k)}${kind === 0 ? `, und da steht auch ${m(c2)}. Beide Gleichungen sagen dasselbe → dieselbe Gerade → <b>unendlich viele Lösungen</b>.` : `, da steht aber ${m(c2)}. Gleiche Steigung, aber verschoben → parallele Geraden ohne Schnittpunkt → <b>keine Lösung</b>.`}`);
    },
    dotProd() {
      const u = [RNZ(-5, 5), R(-5, 5), RNZ(-5, 5)], v = [R(-5, 5), RNZ(-5, 5), R(-5, 5)], d = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
      return { t: "num", q: `Berechne das Skalarprodukt ${vec(u)} · ${vec(v)}.`, a: d,
        sol: `Skalarprodukt: Komponente für Komponente malnehmen, dann alles addieren. Das Ergebnis ist eine Zahl, kein Vektor.<br>1. Malnehmen: ${u.map((x, i) => `${pz(x)}·${pz(v[i])} = ${m(x * v[i])}`).join(", ")}<br>2. Addieren: ${u.map((x, i) => pz(x * v[i])).join(" + ")} = <b>${m(d)}</b>${d === 0 ? "<br>Skalarprodukt 0 → die Vektoren stehen senkrecht (orthogonal)." : ""}` };
    },
    orthoK() {
      const u = [RNZ(-4, 4), RNZ(-4, 4)], k = RNZ(-5, 5), w = u[0] * k, t = -w;
      if (t % u[1] !== 0) return G.orthoK();
      const y = t / u[1];
      return { t: "num", q: `Für welches a stehen ${vec(u)} und (${m(k)}, a) senkrecht aufeinander?`, a: y,
        sol: `Regel: Zwei Vektoren stehen senkrecht, wenn ihr Skalarprodukt 0 ist.<br>Skalarprodukt: erste mal erste Komponente plus zweite mal zweite.<br>1. Ansetzen: ${pz(u[0])} · ${pz(k)} + ${pz(u[1])} · a = 0<br>2. Ausrechnen: ${m(w)} ${u[1] < 0 ? "−" : "+"} ${Math.abs(u[1]) === 1 ? "" : Math.abs(u[1])}a = 0 → ${u[1] === 1 ? "" : u[1] === -1 ? "−" : m(u[1])}a = ${m(t)}<br>3. ${Math.abs(u[1]) === 1 && u[1] === 1 ? "Fertig" : `Durch ${m(u[1])} teilen`}: a = <b>${m(y)}</b>` };
    },
    inv2() {
      for (;;) {
        const a = R(-5, 6), b = R(-5, 6), c = R(-5, 6), d = R(-5, 6), D = det2(a, b, c, d);
        if (!D || Math.abs(D) === 1) continue;
        const pos = R(0, 3), ent = [d, -b, -c, a][pos], names = ["oben links", "oben rechts", "unten links", "unten rechts"];
        if (!ent) continue;
        const ans = simp(ent, D);
        return { t: "frac", simplest: true, q: `A = ${mat([[a, b], [c, d]])} Welcher Eintrag steht in A<sup>−1</sup> ${names[pos]}? <span class="muted small">(als gekürzter Bruch)</span>`, a: ans,
          sol: `Formel für 2×2-Matrizen: A<sup>−1</sup> = 1/det · ${mat([["d", "−b"], ["−c", "a"]])} (a und d tauschen, b und c bekommen ein Minus)<br>1. Determinante: det = ${pz(a)}·${pz(d)} − ${pz(b)}·${pz(c)} = ${m(a * d)} − ${pz(b * c)} = ${m(D)}<br>2. Getauschte Matrix: ${mat([[d, -b], [-c, a]])}<br>3. Eintrag ${names[pos]}: ${m(ent)}, geteilt durch det: ${m(ent)} / ${pz(D)} = <b>${F(ans[0], ans[1])}</b><br>Ist det = 0, gibt es keine Inverse.` };
      }
    },
    improper() {
      const kind = R(0, 2);
      if (kind === 0) { const c = R(1, 9), p = pick([2, 3]); const ans = simp(c, p - 1); return { t: "frac", simplest: true, q: `Berechne ∫<sub>1</sub><sup>∞</sup> ${c}/x${p === 2 ? "²" : "³"} dx.`, a: ans, sol: `Ein uneigentliches Integral hat eine Grenze ∞. Man rechnet mit einer Zahl b statt ∞ und schaut, wohin das Ergebnis für b → ∞ geht.<br>1. Umschreiben: ${c}/x${p === 2 ? "²" : "³"} = ${c} · x<sup>−${p}</sup><br>2. Stammfunktion (Exponent + 1, durch neuen Exponenten teilen): ${c} · x<sup>−${p - 1}</sup> / (−${p - 1}) = ${p === 2 ? `−${c}/x` : `−${c}/(2x²)`}<br>3. Obere Grenze b → ∞: der Bruch wird beliebig klein → 0<br>4. Untere Grenze 1 einsetzen: ${p === 2 ? `−${c}` : `−${c}/2`}<br>Wert = 0 − (${p === 2 ? `−${c}` : `−${c}/2`}) = <b>${F(ans[0], ans[1])}</b>` }; }
      if (kind === 1) { const k = R(2, 9); return { t: "frac", simplest: true, q: `Berechne ∫<sub>0</sub><sup>∞</sup> e<sup>−${k}x</sup> dx.`, a: [1, k], sol: `1. Stammfunktion: (e<sup>−${k}x</sup>)' = −${k} · e<sup>−${k}x</sup>, darum ist F(x) = −e<sup>−${k}x</sup> / ${k} (Probe: ableiten ergibt e<sup>−${k}x</sup>).<br>2. Obere Grenze → ∞: e<sup>−${k}x</sup> wird beliebig klein → F geht gegen 0<br>3. Untere Grenze 0: e⁰ = 1, also F(0) = −1/${k}<br>Wert = 0 − (−1/${k}) = <b>${F(1, k)}</b>` }; }
      const opts = ["divergiert (∞)", "konvergiert gegen 1", "konvergiert gegen 0", "konvergiert gegen ln 2"];
      return { t: "mc", q: "Was ergibt ∫<sub>1</sub><sup>∞</sup> 1/x dx?", opts, a: 0, sol: "1. Stammfunktion von 1/x ist ln x.<br>2. ln b − ln 1 = ln b − 0. Für b → ∞ wächst ln b ohne Grenze (langsam, aber immer weiter).<br>Also <b>divergiert</b> das Integral: Die Fläche ist unendlich groß.<br>Merke: ∫ 1/x<sup>p</sup> von 1 bis ∞ ist nur für p &gt; 1 endlich (z. B. 1/x² ergibt 1)." };
    },
    lagrange() {
      for (;;) {
        const a = R(1, 5), b = R(1, 5), S = R(4, 30);
        if ((b * S) % (a + b) || a === b) continue;
        const x = (b * S) / (a + b), y = S - x;
        return { t: "num", q: `Minimiere die Kosten K(x, y) = ${a === 1 ? "" : a}x² + ${b === 1 ? "" : b}y² unter der Nebenbedingung x + y = ${S}. Bei welchem x liegt das Minimum?`, a: x,
          sol: `Lagrange-Verfahren: Die Nebenbedingung wird mit einem Hilfsfaktor λ an die Zielfunktion angehängt. Dann alle partiellen Ableitungen gleich 0 setzen.<br>1. Lagrange-Funktion: Λ = ${a === 1 ? "" : a}x² + ${b === 1 ? "" : b}y² − λ(x + y − ${S})<br>2. Ableiten: ∂Λ/∂x = ${2 * a}x − λ = 0 und ∂Λ/∂y = ${2 * b}y − λ = 0<br>3. Beide sind gleich λ, also gleichsetzen: ${2 * a}x = ${2 * b}y → y = ${a === b ? "x" : `${F(a, b)}x`} (${a === 1 ? "" : a}x = ${b === 1 ? "" : b}y)<br>4. In die Nebenbedingung: x + y = ${S}. Aus ${a === 1 ? "" : a}x = ${b === 1 ? "" : b}y folgt: x und y teilen sich ${S} im Verhältnis ${b} : ${a}.<br>x = ${b} · ${S} / ${a + b} = <b>${x}</b>, y = ${y}<br>Probe: ${a} · ${x} = ${a * x} und ${b} · ${y} = ${b * y} ✓, ${x} + ${y} = ${S} ✓` };
      }
    },
    lpModel() {
      const p1 = R(20, 60), p2 = R(20, 60), h1 = R(1, 4), h2 = R(1, 4), H = R(40, 120), c1 = h1 === 1 ? "" : h1, c2 = h2 === 1 ? "" : h2;
      return mcU(`Ein Betrieb fertigt Pumpen (x Stück, Deckungsbeitrag ${p1} €) und Ventile (y Stück, ${p2} €). Eine Pumpe braucht ${h1} h, ein Ventil ${h2} h an einer Maschine mit ${H} h Kapazität. Welches Modell passt?`,
        `max ${p1}x + ${p2}y unter ${c1}x + ${c2}y ≤ ${H}, x, y ≥ 0`, [`min ${p1}x + ${p2}y unter ${c1}x + ${c2}y ≥ ${H}, x, y ≥ 0`, `max ${c1}x + ${c2}y unter ${p1}x + ${p2}y ≤ ${H}, x, y ≥ 0`, `max ${p1}x + ${p2}y unter ${c1}x + ${c2}y = ${H}, x, y ≥ 0`],
        "Zielfunktion: Deckungsbeitrag maximieren. Nebenbedingung: Maschinenstunden höchstens Kapazität. Mengen nicht negativ.");
    },
  });

  M.units.push({
    id: "m8", title: "31101 vertieft: Lineare Algebra und Optimierung", desc: "Gleichungssysteme, Vektoren, Inverse, lineare Optimierung, uneigentliche Integrale, Lagrange (31101, Einheiten 3–5)",
    lessons: [
      L("m8-lgs", "Lineare Gleichungssysteme", "lgs", [
        { h: "Gauß-Verfahren", html: `<p>Ziel: Variablen schrittweise eliminieren, bis eine Dreiecksform entsteht. Dann von unten nach oben einsetzen.</p><p>Erlaubt: Zeilen tauschen, mit einer Zahl ≠ 0 multiplizieren, Vielfache einer Zeile zu einer anderen addieren.</p>` },
        { h: "Lösbarkeit", html: `<p>Bei einer quadratischen Koeffizientenmatrix A gilt:<br>det(A) ≠ 0 → <b>genau eine</b> Lösung<br>det(A) = 0 → <b>keine</b> oder <b>unendlich viele</b> Lösungen (Widerspruch oder Nullzeile beim Gauß)</p><p><b>Cramer-Regel</b> (für kleine Systeme): x<sub>i</sub> = det(A<sub>i</sub>) / det(A), wobei in A<sub>i</sub> die i-te Spalte durch die rechte Seite ersetzt wird.</p>` },
      ], ["lgs3", "lgsType", "lgs3", "lgsType", "lgs3", "lgs3", "lgsType", "lgs3"]),
      L("m8-vektor", "Vektoren und Skalarprodukt", "lgs", [
        { h: "Rechnen mit Vektoren", html: `<p>Vektoren addiert man komponentenweise. Das <b>Skalarprodukt</b> ist die Summe der Produkte der Komponenten:<br>(1, 2, 3) · (4, 0, −1) = 4 + 0 − 3 = 1</p><p>Skalarprodukt = 0 ⇔ die Vektoren stehen <b>senkrecht</b> aufeinander.</p><p>Ökonomisch: Mengenvektor · Preisvektor = Gesamtumsatz.</p>` },
      ], ["dotProd", "orthoK", "dotProd", "orthoK", "dotProd", "orthoK",
        mc("Mengenvektor (10, 5) Stück, Preisvektor (3, 8) €. Was berechnet das Skalarprodukt?", ["Den Gesamtumsatz: 70 €", "Den Durchschnittspreis: 7 €", "Den Gesamtumsatz: 110 €", "Die Gesamtmenge: 15 Stück"], "10·3 + 5·8 = 30 + 40 = 70 €."),
      ]),
      L("m8-inverse", "Inverse Matrix", "lgs", [
        { h: "Was ist die Inverse?", html: `<p>A<sup>−1</sup> ist die Matrix mit A · A<sup>−1</sup> = E (Einheitsmatrix). Sie existiert genau dann, wenn det(A) ≠ 0.</p><p>Damit löst man Ax = b als x = A<sup>−1</sup>b.</p>` },
        { h: "2×2-Formel", html: `<p>A = ${mat([["a", "b"], ["c", "d"]])} → A<sup>−1</sup> = 1/(ad − bc) · ${mat([["d", "−b"], ["−c", "a"]])}</p><p>Merkhilfe: Diagonale tauschen, Nebendiagonale mit Minus, durch die Determinante teilen.</p><p>Größere Matrizen invertiert man mit dem Gauß-Jordan-Verfahren: [A | E] umformen zu [E | A<sup>−1</sup>].</p>` },
      ], ["inv2", "inv2", "inv2", "inv2",
        mc("Wann ist eine quadratische Matrix invertierbar?", ["Wenn ihre Determinante ungleich 0 ist", "Wenn alle Einträge ungleich 0 sind", "Wenn sie symmetrisch ist", "Wenn ihre Diagonale keine Nullen hat"], "det(A) = 0 bedeutet: Zeilen sind linear abhängig, eine Inverse gibt es nicht."),
      ]),
      L("m8-lp", "Lineare Optimierung", "lgs", [
        { h: "Modellieren", html: `<p>Ein lineares Optimierungsmodell hat drei Teile:<br>1. <b>Entscheidungsvariablen</b> (z. B. Stückzahlen x, y)<br>2. <b>Zielfunktion</b> (z. B. Deckungsbeitrag maximieren)<br>3. <b>Nebenbedingungen</b> (Kapazitäten, Nichtnegativität)</p>` },
        { h: "Grafisch lösen", html: `<p>Bei zwei Variablen zeichnet man den zulässigen Bereich. Das Optimum liegt in einer <b>Ecke</b>: alle Ecken in die Zielfunktion einsetzen und die beste nehmen. Bei mehr Variablen hilft der Simplex-Algorithmus.</p>` },
      ], ["lpModel", "amLP", "lpModel", "amLP", "amLP", "lpModel"]),
      L("m8-uneig", "Uneigentliche Integrale", "integral", [
        { h: "Grenze unendlich", html: `<p>Ist eine Integrationsgrenze ∞, rechnet man mit einer festen Grenze b und lässt dann b → ∞ laufen:</p><p>∫<sub>1</sub><sup>∞</sup> 1/x² dx = lim (b→∞) [−1/x]<sub>1</sub><sup>b</sup> = lim (−1/b + 1) = 1</p><p>Gibt es keinen endlichen Grenzwert, <b>divergiert</b> das Integral.</p>` },
        { h: "Merkregeln", html: `<p>∫<sub>1</sub><sup>∞</sup> 1/x<sup>p</sup> dx konvergiert genau für p &gt; 1 (Wert 1/(p − 1)).<br>∫<sub>0</sub><sup>∞</sup> e<sup>−kx</sup> dx = 1/k für k &gt; 0.</p><p>Anwendung z. B. bei Barwerten „ewiger“ Zahlungsströme und in der Statistik (Dichten über ganz ℝ).</p>` },
      ], ["improper", "improper", "improper", "improper", "improper", "improper"]),
      L("m8-lagrange", "Optimierung mit Nebenbedingung (Lagrange)", "integral", [
        { h: "Ohne Nebenbedingung", html: `<p>Notwendig: alle partiellen Ableitungen = 0. Hinreichend: Hesse-Matrix prüfen (positiv definit → Minimum, negativ definit → Maximum).</p>` },
        { h: "Lagrange-Methode", html: `<p>Optimiere f(x, y) unter g(x, y) = c:</p><p>1. Λ = f − λ(g − c) aufstellen<br>2. ∂Λ/∂x = 0, ∂Λ/∂y = 0, Nebenbedingung erfüllen<br>3. Gleichungssystem lösen</p><p>λ hat eine ökonomische Bedeutung: Wie stark ändert sich der optimale Zielwert, wenn c um 1 steigt (Schattenpreis).</p>` },
      ], ["lagrange", "amCrit", "lagrange", "amCrit", "lagrange", "lagrange",
        mc("Was gibt der Lagrange-Multiplikator λ ökonomisch an (grob)?", ["Wie sich der optimale Zielwert ändert, wenn die Nebenbedingung um 1 gelockert wird", "Wie stark sich die Zielfunktion ändert, wenn eine Variable um 1 steigt", "Um wie viel die Nebenbedingung im Optimum überschritten wird", "Das Verhältnis der Grenznutzen der beiden Güter im Optimum"], "Deshalb heißt λ auch Schattenpreis."),
      ]),
    ],
  });
})();
