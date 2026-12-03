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
        { t: "mc", q: "Lotto „6 aus 49“: Welche Formel gibt die Anzahl möglicher Tipps?", opts: ["49 über 6 (Kombination ohne Wiederholung)", "49⁶ (Variation mit Wiederholung)", "49 · 48 · … · 44 (Variation ohne Wiederholung)", "49 über 6 · 6! (Kombination mit Reihenfolge)"], a: 0, sol: "Beim Lotto zählt nicht die Reihenfolge der gezogenen Zahlen, und jede Zahl kommt nur einmal vor.<br>Reihenfolge egal + ohne Wiederholung = Kombination → Binomialkoeffizient (49 über 6) = 13.983.816<br>49 · 48 · … · 44 würde jede Reihenfolge einzeln zählen (6! = 720-mal zu viel). 49⁶ würde Wiederholungen erlauben." },
        { t: "mc", q: "Wann ist bei der Auswahl die Reihenfolge wichtig?", opts: ["Bei Platzierungen (1., 2., 3. Platz)", "Bei einer Lostrommel-Ziehung für ein Team", "Bei der Auswahl von 3 Zutaten", "Beim Lotto 6 aus 49"], a: 0, sol: "Test: Ändert sich das Ergebnis, wenn man zwei Ausgewählte vertauscht?<br>Bei Platzierungen ja: Anna 1. und Ben 2. ist etwas anderes als Ben 1. und Anna 2. → Reihenfolge wichtig.<br>Bei einem Team, einer Losziehung oder Zutaten nein: Es zählt nur, wer oder was dabei ist." },
      ]);
    },
    binomP() {
      const n = R(4, 8), k = R(0, Math.min(3, n)), p = pick([0.1, 0.2, 0.3, 0.5]);
      const v = nCr(n, k) * p ** k * (1 - p) ** (n - k);
      return { t: "num", q: `Ein Teil ist mit ${num(p * 100)} % Wahrscheinlichkeit fehlerhaft. Wie groß ist die Wahrscheinlichkeit, dass von ${n} Teilen genau ${k} fehlerhaft ${k === 1 ? "ist" : "sind"}? <span class="muted small">(in %, auf 2 Nachkommastellen)</span>`, a: Math.round(v * 10000) / 100, tol: 0.011, unit: "%",
        sol: `Binomialverteilung: n unabhängige Versuche, jedes Mal dieselbe Wahrscheinlichkeit p, gezählt wird die Anzahl der Treffer.<br>Formel: P(X = k) = (n über k) · p<sup>k</sup> · (1 − p)<sup>n−k</sup><br>1. Wie viele Möglichkeiten, welche ${k} der ${n} Teile fehlerhaft sind: (${n} über ${k}) = ${nCr(n, k)}<br>2. ${k} Teile fehlerhaft: ${num(p)}${sup(k)} = ${num(p ** k, 6)}<br>3. Die übrigen ${n - k} in Ordnung: ${num(1 - p)}${sup(n - k)} = ${num((1 - p) ** (n - k), 6)}<br>4. Alles malnehmen: ${nCr(n, k)} · ${num(p ** k, 6)} · ${num((1 - p) ** (n - k), 6)} = ${num(v, 4)} = <b>${num(v * 100)} %</b>` };
    },
    binomE() {
      const n = pick([20, 50, 100, 200]), p = pick([0.02, 0.05, 0.1, 0.25]);
      return { t: "num", q: `Bei ${n} Teilen mit je ${num(p * 100)} % Fehlerquote: Wie viele fehlerhafte Teile erwartest du im Mittel?`, a: n * p,
        sol: `Erwartungswert = was im Durchschnitt herauskommt, wenn man das sehr oft wiederholt.<br>Bei der Binomialverteilung ganz einfach: E(X) = n · p (Anzahl mal Anteil)<br>${n} · ${num(p)} = <b>${num(n * p)}</b> fehlerhafte Teile<br>Logisch: ${num(p * 100)} % von ${n} sind ${num(n * p)}.<br>Zusatz: Die Streuung darum (Standardabweichung) ist √(n·p·(1−p)) = ${num(Math.sqrt(n * p * (1 - p)))}.` };
    },
    zScore() {
      const mu = pick([50, 100, 500, 1000]), sd = pick([5, 10, 20, 25]), z = pick([-2, -1.5, -1, 0.5, 1, 1.5, 2, 2.5]);
      const x = mu + z * sd;
      return { t: "num", q: `Füllmengen sind normalverteilt mit μ = ${mu} ml und σ = ${sd} ml. Welchen z-Wert hat eine Füllung von ${num(x)} ml?`, a: z, tol: 0.001,
        sol: `Der z-Wert sagt, wie viele Standardabweichungen ein Wert vom Mittelwert entfernt ist.<br>1. Abstand zum Mittelwert: ${num(x)} − ${mu} = ${num(x - mu)} ml<br>2. In Standardabweichungen: ${num(x - mu)} / ${sd} = <b>${num(z)}</b><br>${z < 0 ? "Negativ: Der Wert liegt unter dem Mittelwert." : "Positiv: Der Wert liegt über dem Mittelwert."}` };
    },
    normalP() {
      const mu = pick([100, 200, 500]), sd = pick([10, 20, 25]), z = pick([-1, 1, 1.5, 2, -2, 0.5]);
      const x = mu + z * sd, v = Phi(z);
      const below = pick([true, false]);
      const res = below ? v : 1 - v;
      return { t: "num", q: `X ist normalverteilt mit μ = ${mu}, σ = ${sd}. Wie groß ist P(X ${below ? "≤" : ">"} ${num(x)})? <span class="muted small">(in %, auf 1 Nachkommastelle)</span>`, a: Math.round(res * 1000) / 10, tol: 0.15, unit: "%",
        sol: `Jede Normalverteilung lässt sich auf die Standardnormalverteilung (μ = 0, σ = 1) umrechnen. Für die gibt es eine Tabelle Φ.<br>1. Standardisieren: z = (x − μ) / σ = (${num(x)} − ${mu}) / ${sd} = ${num(z)}<br>2. Tabelle: Φ(${num(z)}) ≈ ${num(v, 4)}. Das ist die Wahrscheinlichkeit für „kleiner oder gleich“.${z < 0 ? ` (Negative z stehen oft nicht in der Tabelle: Φ(${num(z)}) = 1 − Φ(${num(-z)}).)` : ""}<br>3. ${below ? `Gefragt ist „≤“, also direkt: P = Φ(z) ≈ <b>${num(v * 100, 1)} %</b>` : `Gefragt ist „&gt;“, also das Gegenteil: P = 1 − Φ(z) = 1 − ${num(v, 4)} ≈ <b>${num((1 - v) * 100, 1)} %</b>`}` };
    },
    rule68() {
      return pick([
        { t: "mc", q: "Wie viel Prozent der Werte liegen bei einer Normalverteilung ungefähr im Bereich μ ± 1σ?", opts: ["etwa 68 %", "etwa 50 %", "etwa 95 %", "etwa 99,7 %"], a: 0, sol: "Faustregel 68–95–99,7 für die Normalverteilung:<br>• μ ± 1σ: etwa 68 % der Werte<br>• μ ± 2σ: etwa 95 %<br>• μ ± 3σ: etwa 99,7 %<br>Gefragt ist ±1σ → <b>etwa 68 %</b>. Gut zwei Drittel der Werte liegen also höchstens eine Standardabweichung vom Mittelwert entfernt." },
        { t: "mc", q: "Wie viel Prozent der Werte liegen ungefähr im Bereich μ ± 2σ?", opts: ["etwa 95 %", "etwa 68 %", "etwa 99,7 %", "etwa 75 %"], a: 0, sol: "Faustregel 68–95–99,7 für die Normalverteilung: Im Bereich μ ± 1σ liegen etwa 68 %, in μ ± 2σ etwa 95 %, in μ ± 3σ etwa 99,7 % der Werte. Je weiter vom Mittelwert weg, desto seltener." },
      ]);
    },
    konfInt() {
      const xq = pick([48, 120, 250, 500]), s = pick([6, 10, 12, 20]), n = pick([36, 64, 100, 144]);
      const half = 1.96 * s / Math.sqrt(n);
      const which = pick(["unten", "oben"]);
      return { t: "num", q: `Stichprobe: n = ${n}, Mittelwert ${xq}, Standardabweichung ${s}. Wie lautet die ${which === "unten" ? "untere" : "obere"} Grenze des 95-%-Konfidenzintervalls für den Mittelwert? <span class="muted small">(z = 1,96; auf 2 Nachkommastellen)</span>`, a: Math.round((which === "unten" ? xq - half : xq + half) * 100) / 100, tol: 0.011,
        sol: `Ein Konfidenzintervall ist ein Bereich um den Stichproben-Mittelwert, in dem der wahre Mittelwert mit hoher Sicherheit liegt.<br>Formel: x̄ ± z · s / √n<br>1. Standardfehler (wie stark Mittelwerte schwanken): s / √n = ${s} / ${Math.sqrt(n)} = ${num(s / Math.sqrt(n), 4)}<br>2. Halbe Breite: 1,96 · ${num(s / Math.sqrt(n), 4)} = ${num(half)}<br>3. Grenzen: ${xq} − ${num(half)} = ${num(xq - half)} und ${xq} + ${num(half)} = ${num(xq + half)}<br>Gefragt: ${which === "unten" ? "untere" : "obere"} Grenze = <b>${num(which === "unten" ? xq - half : xq + half)}</b><br>(Bei kleinen Stichproben nimmt man statt 1,96 den Wert der t-Verteilung.)` };
    },
    testMc() {
      return pick([
        { t: "mc", q: "Ein Test ergibt p-Wert = 0,03 bei Signifikanzniveau α = 0,05. Was folgt?", opts: ["Die Nullhypothese wird verworfen", "Die Nullhypothese ist bewiesen", "Die Nullhypothese wird beibehalten", "Der Test ist ungültig"], a: 0, sol: "Der p-Wert sagt: Wie wahrscheinlich wäre so ein (oder ein extremeres) Ergebnis, wenn H₀ stimmt?<br>α ist die Grenze, ab der man das für zu unwahrscheinlich hält (hier 5 %).<br>0,03 &lt; 0,05: zu unwahrscheinlich für reinen Zufall → <b>H₀ verwerfen</b> (signifikant).<br>„Bewiesen“ ist trotzdem nichts: Mit 5 % Restrisiko verwirft man eine wahre H₀ (Fehler 1. Art)." },
        { t: "mc", q: "p-Wert = 0,12 bei α = 0,05. Was folgt?", opts: ["H₀ wird nicht verworfen", "H₀ wird verworfen", "H₁ ist bewiesen", "Man muss α erhöhen"], a: 0, sol: "0,12 &gt; 0,05: Das Ergebnis könnte gut Zufall sein → <b>H₀ wird nicht verworfen</b>.<br>Wichtig: Das heißt nicht, dass H₀ stimmt. Es fehlen nur genug Belege dagegen (vielleicht war die Stichprobe zu klein).<br>α nachträglich zu erhöhen, um doch noch ein Ergebnis zu bekommen, ist unsauber." },
        { t: "mc", q: "Was ist ein Fehler 1. Art?", opts: ["H₀ wird verworfen, obwohl sie wahr ist", "H₀ wird beibehalten, obwohl sie falsch ist", "Ein Rechenfehler", "Eine zu kleine Stichprobe"], a: 0, sol: "Beim Testen kann man auf zwei Arten danebenliegen:<br>• Fehler 1. Art (α-Fehler): H₀ wird verworfen, obwohl sie wahr ist (falscher Alarm). Seine Wahrscheinlichkeit ist höchstens α.<br>• Fehler 2. Art (β-Fehler): H₀ wird beibehalten, obwohl sie falsch ist (übersehener Effekt).<br>Beispiel Rauchmelder: Fehler 1. Art = piept ohne Feuer, Fehler 2. Art = bleibt bei Feuer stumm." },
        { t: "mc", q: "Was beschreibt ein 95-%-Konfidenzintervall?", opts: ["Ein Verfahren, dessen Intervalle in 95 % der Stichproben den wahren Wert enthalten", "Den Bereich, in dem 95 % aller Einzelwerte der Stichprobe liegen", "Den Bereich, in dem der Stichprobenmittelwert mit 95 % liegt", "Den Bereich, in dem 95 % aller künftigen Messwerte liegen werden"], a: 0, sol: "Der wahre Mittelwert ist fest, nur das Intervall schwankt von Stichprobe zu Stichprobe.<br>95 % heißt: Würde man das Verfahren sehr oft mit neuen Stichproben wiederholen, enthielten etwa 95 von 100 Intervallen den wahren Wert.<br>Es heißt nicht, dass 95 % aller Einzelwerte darin liegen. Dafür ist das Intervall viel zu schmal." },
      ]);
    },
    testZ() {
      const mu0 = pick([500, 1000]), sd = pick([10, 20]), n = pick([25, 64, 100]);
      const zt = pick([-2.6, -2.1, -1.2, 0.8, 1.5, 2.3, 2.9]);
      const xq = Math.round((mu0 + zt * sd / Math.sqrt(n)) * 100) / 100;
      const z = (xq - mu0) / (sd / Math.sqrt(n));
      const rej = Math.abs(z) > 1.96;
      return { t: "mc", q: `Sollwert μ₀ = ${mu0} g, σ = ${sd} g bekannt. Stichprobe n = ${n}, Mittelwert ${num(xq)} g. Zweiseitiger Test mit α = 5 % (kritischer Wert 1,96). Ergebnis?`, opts: ["H₀ verwerfen: Abweichung ist signifikant", "H₀ beibehalten: Abweichung ist nicht signifikant"], a: rej ? 0 : 1, fixedOrder: true,
        sol: `Frage: Ist die Abweichung vom Sollwert nur Zufall oder echt? H₀ sagt: „Alles in Ordnung, μ = ${mu0}“.<br>1. Streuung des Mittelwerts: σ / √n = ${sd} / ${Math.sqrt(n)} = ${num(sd / Math.sqrt(n))} (Mittelwerte schwanken weniger als Einzelwerte)<br>2. Teststatistik: z = (x̄ − μ₀) / (σ / √n) = (${num(xq)} − ${mu0}) / ${num(sd / Math.sqrt(n))} = ${num(z)}<br>3. Vergleich mit dem kritischen Wert: |z| = ${num(Math.abs(z))} ${rej ? "&gt; 1,96 → so eine große Abweichung wäre bei reinem Zufall sehr unwahrscheinlich → <b>H₀ verwerfen</b>" : "≤ 1,96 → die Abweichung kann gut Zufall sein → <b>H₀ beibehalten</b> (das beweist aber nicht, dass H₀ stimmt)"}` };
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
