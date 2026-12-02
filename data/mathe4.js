// Codewerk – Mathe Teil 7: Statistik vertieft (Kombinatorik, Verteilungen, schließende Statistik)
(function () {
  const { R, pick, simp, F, FS, num, sup } = window.U;
  const M = window.CW_AREAS.find((a) => a.id === "mathe");
  const G = M.gen;
  const fak = (n) => { let f = 1; for (let i = 2; i <= n; i++) f *= i; return f; };
  const nCr = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
  // Normalverteilung: Fehlerfunktion (Abramowitz/Stegun 7.1.26, Genauigkeit ca. 1e-7)
  const erf = (x) => { const s = Math.sign(x); x = Math.abs(x); const t = 1 / (1 + 0.3275911 * x); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return s * y; };
  const Phi = (z) => 0.5 * (1 + erf(z / Math.SQRT2));

  Object.assign(G, {
    fakult() {
      const n = R(3, 7);
      return { t: "num", q: `Wie viele Möglichkeiten gibt es, ${n} verschiedene Aufträge in eine Reihenfolge zu bringen?`, a: fak(n),
        sol: `Überlege Platz für Platz: Für den 1. Platz gibt es ${n} Aufträge zur Auswahl, für den 2. nur noch ${n - 1} usw.<br>Alle Möglichkeiten malnehmen: ${Array.from({ length: n }, (_, i) => n - i).join(" · ")} = <b>${fak(n)}</b><br>Kurz geschrieben: ${n}! („${n} Fakultät“)` };
    },
    kombAuswahl() {
      const n = R(5, 12), k = R(2, Math.min(4, n - 1));
      return { t: "num", q: `Aus ${n} Bewerbern sollen ${k} zum Gespräch eingeladen werden (Reihenfolge egal). Wie viele Auswahlmöglichkeiten gibt es?`, a: nCr(n, k),
        sol: `Reihenfolge egal, niemand doppelt: Das ist „${n} über ${k}“ (Binomialkoeffizient).<br>Herleitung: Mit Reihenfolge gäbe es ${Array.from({ length: k }, (_, i) => n - i).join(" · ")} = ${Array.from({ length: k }, (_, i) => n - i).reduce((s, x) => s * x, 1)} Möglichkeiten. Jede Gruppe wird dabei ${k}! = ${Array.from({ length: k }, (_, i) => i + 1).reduce((s, x) => s * x, 1)}-mal gezählt (alle Reihenfolgen derselben Personen).<br>${Array.from({ length: k }, (_, i) => n - i).reduce((s, x) => s * x, 1)} : ${Array.from({ length: k }, (_, i) => i + 1).reduce((s, x) => s * x, 1)} = <b>${nCr(n, k)}</b>` };
    },
    variation() {
      const n = R(5, 10), k = R(2, 3); let v = 1; for (let i = 0; i < k; i++) v *= n - i;
      return { t: "num", q: `${n} Läufer: Wie viele Möglichkeiten gibt es, die ersten ${k} Plätze zu belegen (Reihenfolge wichtig)?`, a: v,
        sol: `Platz für Platz überlegen: Platz 1 kann jeder der ${n} Läufer belegen, Platz 2 nur noch einer der übrigen ${n - 1}${k > 2 ? `, Platz 3 einer der übrigen ${n - 2}` : ""}.<br>Malnehmen: ${Array.from({ length: k }, (_, i) => n - i).join(" · ")} = <b>${v}</b><br>Reihenfolge zählt, weil „A Erster, B Zweiter“ etwas anderes ist als „B Erster, A Zweiter“.` };
    },
    pin() {
      const z = pick([4, 5, 6]), b = pick([10, 2]);
      return { t: "num", q: `Wie viele verschiedene ${z}-stellige Codes gibt es aus den Zeichen ${b === 10 ? "0 bis 9" : "0 und 1"} (Wiederholung erlaubt)?`, a: b ** z,
        sol: `Jede der ${z} Stellen kann unabhängig ${b} Zeichen haben (Wiederholung erlaubt).<br>Produktregel: ${Array(z).fill(b).join(" · ")} = ${b}${sup(z)} = <b>${(b ** z).toLocaleString("de-DE")}</b>` };
    },
    kombMc() {
      return pick([
        { t: "mc", q: "Lotto „6 aus 49“: Welche Formel gibt die Anzahl möglicher Tipps?", opts: ["49 über 6 (Kombination ohne Wiederholung)", "49⁶", "49 · 48 · 47 · 46 · 45 · 44", "6!"], a: 0, sol: "Reihenfolge egal, ohne Wiederholung: Binomialkoeffizient (49 über 6) = 13.983.816." },
        { t: "mc", q: "Wann ist bei der Auswahl die Reihenfolge wichtig?", opts: ["Bei Platzierungen (1., 2., 3. Platz)", "Bei einer Lostrommel-Ziehung für ein Team", "Bei der Auswahl von 3 Zutaten", "Nie"], a: 0, sol: "Platz 1 und Platz 2 sind verschieden, also zählt die Reihenfolge." },
      ]);
    },
    binomP() {
      const n = R(4, 8), k = R(0, Math.min(3, n)), p = pick([0.1, 0.2, 0.3, 0.5]);
      const v = nCr(n, k) * p ** k * (1 - p) ** (n - k);
      return { t: "num", q: `Ein Teil ist mit ${num(p * 100)} % Wahrscheinlichkeit fehlerhaft. Wie groß ist die Wahrscheinlichkeit, dass von ${n} Teilen genau ${k} fehlerhaft ${k === 1 ? "ist" : "sind"}? <span class="muted small">(in %, auf 2 Nachkommastellen)</span>`, a: Math.round(v * 10000) / 100, tol: 0.011, unit: "%",
        sol: `Binomialverteilung: P(X = ${k}) = (${n} über ${k}) · ${num(p)}${sup(k)} · ${num(1 - p)}${sup(n - k)}<br>= ${nCr(n, k)} · ${num(p ** k, 6)} · ${num((1 - p) ** (n - k), 6)} = ${num(v * 100)} %` };
    },
    binomE() {
      const n = pick([20, 50, 100, 200]), p = pick([0.02, 0.05, 0.1, 0.25]);
      return { t: "num", q: `Bei ${n} Teilen mit je ${num(p * 100)} % Fehlerquote: Wie viele fehlerhafte Teile erwartest du im Mittel?`, a: n * p,
        sol: `Erwartungswert der Binomialverteilung: E(X) = n · p = ${n} · ${num(p)} = ${num(n * p)}<br>Standardabweichung: √(n·p·(1−p)) = ${num(Math.sqrt(n * p * (1 - p)))}` };
    },
    zScore() {
      const mu = pick([50, 100, 500, 1000]), sd = pick([5, 10, 20, 25]), z = pick([-2, -1.5, -1, 0.5, 1, 1.5, 2, 2.5]);
      const x = mu + z * sd;
      return { t: "num", q: `Füllmengen sind normalverteilt mit μ = ${mu} ml und σ = ${sd} ml. Welchen z-Wert hat eine Füllung von ${num(x)} ml?`, a: z, tol: 0.001,
        sol: `z = (x − μ) / σ = (${num(x)} − ${mu}) / ${sd} = ${num(z)}<br>Der z-Wert sagt, wie viele Standardabweichungen x vom Mittelwert entfernt ist.` };
    },
    normalP() {
      const mu = pick([100, 200, 500]), sd = pick([10, 20, 25]), z = pick([-1, 1, 1.5, 2, -2, 0.5]);
      const x = mu + z * sd, v = Phi(z);
      const below = pick([true, false]);
      const res = below ? v : 1 - v;
      return { t: "num", q: `X ist normalverteilt mit μ = ${mu}, σ = ${sd}. Wie groß ist P(X ${below ? "≤" : ">"} ${num(x)})? <span class="muted small">(in %, auf 1 Nachkommastelle)</span>`, a: Math.round(res * 1000) / 10, tol: 0.15, unit: "%",
        sol: `z = (${num(x)} − ${mu}) / ${sd} = ${num(z)}<br>Φ(${num(z)}) ≈ ${num(v, 4)} (Tabelle der Standardnormalverteilung)<br>${below ? `P(X ≤ x) = Φ(z) ≈ ${num(v * 100, 1)} %` : `P(X > x) = 1 − Φ(z) ≈ ${num((1 - v) * 100, 1)} %`}` };
    },
    rule68() {
      return pick([
        { t: "mc", q: "Wie viel Prozent der Werte liegen bei einer Normalverteilung ungefähr im Bereich μ ± 1σ?", opts: ["etwa 68 %", "etwa 50 %", "etwa 95 %", "etwa 99,7 %"], a: 0, sol: "Faustregel 68–95–99,7: ±1σ ≈ 68 %, ±2σ ≈ 95 %, ±3σ ≈ 99,7 %." },
        { t: "mc", q: "Wie viel Prozent der Werte liegen ungefähr im Bereich μ ± 2σ?", opts: ["etwa 95 %", "etwa 68 %", "etwa 99,7 %", "etwa 75 %"], a: 0, sol: "Faustregel 68–95–99,7 für die Normalverteilung: Im Bereich μ ± 1σ liegen etwa 68 %, in μ ± 2σ etwa 95 %, in μ ± 3σ etwa 99,7 % der Werte. Je weiter vom Mittelwert weg, desto seltener." },
      ]);
    },
    konfInt() {
      const xq = pick([48, 120, 250, 500]), s = pick([6, 10, 12, 20]), n = pick([36, 64, 100, 144]);
      const half = 1.96 * s / Math.sqrt(n);
      const which = pick(["unten", "oben"]);
      return { t: "num", q: `Stichprobe: n = ${n}, Mittelwert ${xq}, Standardabweichung ${s}. Wie lautet die ${which === "unten" ? "untere" : "obere"} Grenze des 95-%-Konfidenzintervalls für den Mittelwert? <span class="muted small">(z = 1,96; auf 2 Nachkommastellen)</span>`, a: Math.round((which === "unten" ? xq - half : xq + half) * 100) / 100, tol: 0.011,
        sol: `x̄ ± z · s / √n = ${xq} ± 1,96 · ${s} / ${Math.sqrt(n)} = ${xq} ± ${num(half)}<br>Intervall: [${num(xq - half)} ; ${num(xq + half)}]<br>(Bei kleinen Stichproben nimmt man statt 1,96 den Wert der t-Verteilung.)` };
    },
    testMc() {
      return pick([
        { t: "mc", q: "Ein Test ergibt p-Wert = 0,03 bei Signifikanzniveau α = 0,05. Was folgt?", opts: ["Die Nullhypothese wird verworfen", "Die Nullhypothese ist bewiesen", "Die Nullhypothese wird beibehalten", "Der Test ist ungültig"], a: 0, sol: "p < α: Das Ergebnis ist signifikant, H₀ wird verworfen. Beweisen kann ein Test nichts." },
        { t: "mc", q: "p-Wert = 0,12 bei α = 0,05. Was folgt?", opts: ["H₀ wird nicht verworfen", "H₀ wird verworfen", "H₁ ist bewiesen", "Man muss α erhöhen"], a: 0, sol: "p > α: kein signifikantes Ergebnis. Das heißt aber nicht, dass H₀ wahr ist." },
        { t: "mc", q: "Was ist ein Fehler 1. Art?", opts: ["H₀ wird verworfen, obwohl sie wahr ist", "H₀ wird beibehalten, obwohl sie falsch ist", "Ein Rechenfehler", "Eine zu kleine Stichprobe"], a: 0, sol: "Fehler 1. Art (α-Fehler): fälschlich verwerfen. Fehler 2. Art (β-Fehler): fälschlich beibehalten." },
        { t: "mc", q: "Was beschreibt ein 95-%-Konfidenzintervall?", opts: ["Einen Bereich, der den wahren Wert mit 95 % Sicherheit (bei wiederholten Stichproben) überdeckt", "95 % aller Einzelwerte", "Den Fehler 1. Art", "Den Median"], a: 0, sol: "Das Verfahren liefert in 95 % der Stichproben ein Intervall, das den wahren Parameter enthält." },
      ]);
    },
    testZ() {
      const mu0 = pick([500, 1000]), sd = pick([10, 20]), n = pick([25, 64, 100]);
      const zt = pick([-2.6, -2.1, -1.2, 0.8, 1.5, 2.3, 2.9]);
      const xq = Math.round((mu0 + zt * sd / Math.sqrt(n)) * 100) / 100;
      const z = (xq - mu0) / (sd / Math.sqrt(n));
      const rej = Math.abs(z) > 1.96;
      return { t: "mc", q: `Sollwert μ₀ = ${mu0} g, σ = ${sd} g bekannt. Stichprobe n = ${n}, Mittelwert ${num(xq)} g. Zweiseitiger Test mit α = 5 % (kritischer Wert 1,96). Ergebnis?`, opts: ["H₀ verwerfen: Abweichung ist signifikant", "H₀ beibehalten: Abweichung ist nicht signifikant"], a: rej ? 0 : 1, fixedOrder: true,
        sol: `Teststatistik z = (x̄ − μ₀) / (σ / √n) = (${num(xq)} − ${mu0}) / (${sd} / ${Math.sqrt(n)}) = ${num(z)}<br>|z| = ${num(Math.abs(z))} ${rej ? "> 1,96 → H₀ verwerfen" : "≤ 1,96 → H₀ beibehalten"}` };
    },
  });

  const L = (id, title, topic, learn, ex) => ({ id, title, topic, learn, ex });
  M.units.push({
    id: "m7", title: "Statistik vertieft", desc: "Kombinatorik, Binomial- und Normalverteilung, Konfidenzintervalle, Tests (typische Statistik-Grundlagen; mit dem Studienheft von 31101 abgleichen)",
    lessons: [
      L("m7-komb", "Kombinatorik", "wkeit", [
        { h: "Zählen ohne Abzählen", html: `<table class="mini"><tr><td></td><td><b>mit Reihenfolge</b></td><td><b>ohne Reihenfolge</b></td></tr><tr><td><b>ohne Wdh.</b></td><td>n!/(n−k)!</td><td>(n über k)</td></tr><tr><td><b>mit Wdh.</b></td><td>n<sup>k</sup></td><td>(n+k−1 über k)</td></tr></table><p>Alle n Elemente anordnen: n! (Fakultät)</p>` },
        { h: "Binomialkoeffizient", html: `<p class="ex">(n über k) = n! / (k! · (n − k)!)</p><p>„Wie viele Möglichkeiten gibt es, k aus n auszuwählen?“ Beispiel: (5 über 2) = 10</p>` },
      ], ["fakult", "kombAuswahl", "variation", "pin", "kombMc", "kombAuswahl", "variation", "fakult"]),
      L("m7-vert", "Binomial- und Normalverteilung", "wkeit", [
        { h: "Binomialverteilung", html: `<p>n unabhängige Versuche, jeweils Erfolg mit Wahrscheinlichkeit p. X = Anzahl der Erfolge:</p><p class="ex">P(X = k) = (n über k) · p<sup>k</sup> · (1 − p)<sup>n−k</sup><br>E(X) = n · p</p><p>Beispiel: Ausschuss in einer Produktionscharge.</p>` },
        { h: "Normalverteilung", html: `<p>Glockenkurve mit Mittelwert μ und Standardabweichung σ. Viele Messwerte (Gewichte, Füllmengen) sind etwa normalverteilt.</p><p class="ex">z = (x − μ) / σ<br>P(X ≤ x) = Φ(z) aus der Tabelle</p><p>Faustregel: μ ± 1σ ≈ 68 %, ± 2σ ≈ 95 %, ± 3σ ≈ 99,7 %</p>` },
      ], ["binomP", "binomE", "zScore", "normalP", "rule68", "binomP", "normalP", "zScore"]),
      L("m7-inferenz", "Schätzen und Testen", "wkeit", [
        { h: "Von der Stichprobe auf die Grundgesamtheit", html: `<p>Die <b>Inferenzstatistik</b> schließt von einer Stichprobe auf alle. Weil Stichproben zufällig schwanken, gibt man Unsicherheit mit an.</p><p class="ex">95-%-Konfidenzintervall: x̄ ± 1,96 · σ/√n</p><p>Je größer n, desto schmaler das Intervall.</p>` },
        { h: "Hypothesentest", html: `<ol><li><b>Nullhypothese H₀</b> aufstellen (z. B. „Sollgewicht wird eingehalten“)</li><li><b>Signifikanzniveau α</b> festlegen (oft 5 %)</li><li>Teststatistik berechnen, z. B. z = (x̄ − μ₀)/(σ/√n)</li><li>Entscheiden: |z| &gt; kritischer Wert bzw. p &lt; α → H₀ verwerfen</li></ol><p class="warn">Nicht verwerfen heißt nicht, dass H₀ bewiesen ist.</p>` },
      ], ["konfInt", "testMc", "testZ", "konfInt", "testMc", "testZ", "testMc", "konfInt"]),
    ],
  });
  M.placement.topics.push({ id: "wkeit", name: "Wahrscheinlichkeit", q: ["probDice", "kombAuswahl"] });
})();
