// Codewerk – Klausurtraining: Aufgaben mit Teilschritten (a, b, c …) wie in schriftlichen Klausuren.
// Eigene Übungsaufgaben nach den Themen der Modulbeschreibungen, keine Originalaufgaben der FernUni.
(function () {
  const U = window.U;
  const { R, pick, shuffle, num, eur, m } = U;
  const L = (id, title, learn, ex) => ({ id, title, topic: id, learn, ex });
  const pz = (x) => (x < 0 ? "(" + m(x) + ")" : String(x));
  const step = (q, parts, sol) => ({ t: "steps", q, parts, sol });
  const P = (q, a, o = {}) => Object.assign({ q, a }, o);
  const INTRO = { h: "So funktionieren diese Aufgaben", html: `<p>In echten Klausuren besteht eine Aufgabe oft aus mehreren Teilen, die aufeinander aufbauen. Hier ist das genauso: Du gibst für jeden Teil a, b, c ein eigenes Ergebnis ein.</p><ol><li>Rechne auf Papier mit, wie in der Klausur.</li><li>Jeder Teil wird einzeln geprüft. Die Aufgabe zählt als richtig, wenn alle Teile stimmen.</li><li>Ein Fehler in Teil a zieht sich oft durch. Im Lösungsweg siehst du, wo es gehakt hat.</li></ol><p class="muted small">Das ist ein Übungsformat. In der echten Klausur zählt zusätzlich der aufgeschriebene Rechenweg.</p>` };

  const G = {
    // ---------- 31101 ----------
    kKurve() {
      for (;;) {
        const r1 = R(-4, 2), r2 = r1 + 2 * R(1, 3), d = R(-6, 6);
        const b = -1.5 * (r1 + r2), c = 3 * r1 * r2;
        if (!Number.isInteger(b)) continue;
        const f = (x) => x ** 3 + b * x * x + c * x + d, w = (r1 + r2) / 2;
        const poly = U.poly([[1, "x³"], [b, "x²"], [c, "x"], [d, ""]]);
        return step(`Gegeben ist f(x) = ${poly}.`, [
          P("An welcher Stelle x liegt das lokale <b>Maximum</b>?", r1),
          P("An welcher Stelle x liegt das lokale <b>Minimum</b>?", r2),
          P("Welchen Funktionswert hat f im Minimum?", f(r2)),
          P("An welcher Stelle x liegt der Wendepunkt?", w, { tol: 1e-9 }),
        ], `<b>Vorgehen Kurvendiskussion:</b> ableiten, f'(x) = 0 setzen, mit f''(x) die Art prüfen.<br>1. f'(x) = ${U.poly([[3, "x²"], [2 * b, "x"], [c, ""]])} = 3 · (${U.poly([[1, "x²"], [(2 * b) / 3, "x"], [c / 3, ""]])})<br>2. f'(x) = 0 setzen (Faktor 3 weglassen, dann p-q-Formel): x = ${m(r1)} und x = ${m(r2)}. Probe: Summe ${m(r1 + r2)} = −(Zahl vor x), Produkt ${m(r1 * r2)} = Zahl ohne x<br>3. f''(x) = ${U.poly([[6, "x"], [2 * b, ""]])}<br>&nbsp;&nbsp;f''(${m(r1)}) = ${m(6 * r1 + 2 * b)} &lt; 0 → a) <b>Maximum bei x = ${m(r1)}</b><br>&nbsp;&nbsp;f''(${m(r2)}) = ${m(6 * r2 + 2 * b)} &gt; 0 → b) <b>Minimum bei x = ${m(r2)}</b><br>4. c) f(${m(r2)}) = ${pz(r2)}³ ${b < 0 ? "−" : "+"} ${Math.abs(b)} · ${pz(r2)}² ${c < 0 ? "−" : "+"} ${Math.abs(c)} · ${pz(r2)} ${d < 0 ? "−" : "+"} ${Math.abs(d)} = <b>${m(f(r2))}</b><br>5. d) Wendepunkt: f''(x) = 0 → 6x = ${m(-2 * b)} → <b>x = ${num(w)}</b> (genau in der Mitte zwischen den Extremstellen)`);
      }
    },
    kAnnuitaet() {
      const K = pick([10000, 20000, 50000, 100000]), p = pick([3, 4, 5, 6]), n = pick([3, 4, 5, 8, 10]);
      const q = 1 + p / 100, A = (K * q ** n * (q - 1)) / (q ** n - 1), Z1 = K * p / 100, T1 = A - Z1;
      const r2 = (v) => Math.round(v * 100) / 100;
      return step(`Ein Kredit über ${eur(K)} wird in ${n} Jahren mit gleichbleibenden Jahresraten (Annuitäten) zurückgezahlt, nachschüssig, Zins ${p} %.`, [
        P("Wie hoch ist die Annuität (auf Cent)?", r2(A), { tol: 0.05, unit: "€" }),
        P("Wie viel Zinsen enthält die erste Rate?", r2(Z1), { tol: 0.01, unit: "€" }),
        P("Wie viel Tilgung enthält die erste Rate?", r2(T1), { tol: 0.06, unit: "€" }),
        P("Wie hoch ist die Restschuld nach dem 1. Jahr?", r2(K - T1), { tol: 0.06, unit: "€" }),
      ], `<b>Annuität:</b> Jede Rate ist gleich hoch. Am Anfang ist der Zinsanteil groß, später der Tilgungsanteil.<br>a) Annuitätenfaktor = q<sup>n</sup>·(q − 1) / (q<sup>n</sup> − 1) mit q = ${num(q)}<br>&nbsp;&nbsp;${num(q)}<sup>${n}</sup> = ${num(q ** n, 6)} → Faktor = ${num(q ** n, 6)} · ${num(q - 1)} / ${num(q ** n - 1, 6)} = ${num((q ** n * (q - 1)) / (q ** n - 1), 6)}<br>&nbsp;&nbsp;Annuität = ${eur(K)} · ${num((q ** n * (q - 1)) / (q ** n - 1), 6)} = <b>${eur(A)}</b><br>b) Zinsen Jahr 1 = Restschuld · Zins = ${eur(K)} · ${num(p / 100)} = <b>${eur(Z1)}</b><br>c) Tilgung = Annuität − Zinsen = ${eur(A)} − ${eur(Z1)} = <b>${eur(T1)}</b><br>d) Restschuld = ${eur(K)} − ${eur(T1)} = <b>${eur(K - T1)}</b>`);
    },
    kStat() {
      const n = pick([5, 6]), xs = Array.from({ length: n }, () => R(1, 12) * 2);
      const mean = xs.reduce((s, x) => s + x, 0) / n, srt = xs.slice().sort((a, b) => a - b);
      const med = n % 2 ? srt[(n - 1) / 2] : (srt[n / 2 - 1] + srt[n / 2]) / 2;
      const v = xs.reduce((s, x) => s + (x - mean) ** 2, 0) / n;
      return step(`Messwerte: ${xs.join(", ")}.`, [
        P("Arithmetisches Mittel?", Math.round(mean * 100) / 100, { tol: 0.011 }),
        P("Median?", med, { tol: 0.011 }),
        P("Varianz (Division durch n, auf 2 Nachkommastellen)?", Math.round(v * 100) / 100, { tol: 0.011 }),
        P("Standardabweichung (auf 2 Nachkommastellen)?", Math.round(Math.sqrt(v) * 100) / 100, { tol: 0.011 }),
      ], `a) Mittel = (${xs.join(" + ")}) / ${n} = ${xs.reduce((s, x) => s + x, 0)} / ${n} = <b>${num(mean)}</b><br>b) Sortiert: ${srt.join(", ")} → ${n % 2 ? `mittlerer Wert <b>${med}</b>` : `Mittel der beiden mittleren: (${srt[n / 2 - 1]} + ${srt[n / 2]}) / 2 = <b>${num(med)}</b>`}<br>c) Abweichungen zum Quadrat: ${xs.map((x) => num((x - mean) ** 2)).join(", ")}; Summe ${num(v * n)}; / ${n} = <b>${num(v)}</b><br>d) √${num(v)} = <b>${num(Math.sqrt(v))}</b>`);
    },
    kBinom() {
      const n = pick([5, 8, 10, 20]), p = pick([0.05, 0.1, 0.2]);
      const P0 = (1 - p) ** n, P1 = n * p * (1 - p) ** (n - 1);
      const pc = (v) => Math.round(v * 10000) / 100;
      return step(`Eine Maschine produziert mit ${num(p * 100)} % Wahrscheinlichkeit ein fehlerhaftes Teil, unabhängig voneinander. Es werden ${n} Teile geprüft. X = Anzahl fehlerhafter Teile.`, [
        P("Erwartungswert E(X)?", n * p, { tol: 0.001 }),
        P("P(X = 0) in % (2 Nachkommastellen)?", pc(P0), { tol: 0.011, unit: "%" }),
        P("P(X = 1) in % (2 Nachkommastellen)?", pc(P1), { tol: 0.011, unit: "%" }),
        P("P(X ≥ 2) in % (2 Nachkommastellen)?", pc(1 - P0 - P1), { tol: 0.021, unit: "%" }),
      ], `X ist binomialverteilt mit n = ${n}, p = ${num(p)}.<br>a) E(X) = n · p = ${n} · ${num(p)} = <b>${num(n * p)}</b><br>b) P(X = 0) = ${num(1 - p)}<sup>${n}</sup> = ${num(P0, 4)} = <b>${num(pc(P0))} %</b><br>c) P(X = 1) = ${n} · ${num(p)} · ${num(1 - p)}<sup>${n - 1}</sup> = ${num(P1, 4)} = <b>${num(pc(P1))} %</b><br>d) Gegenereignis: P(X ≥ 2) = 1 − P(X = 0) − P(X = 1) = <b>${num(pc(1 - P0 - P1))} %</b><br>Trick: „mindestens“ fast immer über das Gegenereignis rechnen.`);
    },
    // ---------- 31001 ----------
    kBreakEven() {
      const kv = pick([12, 15, 18, 20, 24]), p = kv + pick([6, 8, 10, 12]), F = (p - kv) * pick([500, 800, 1000, 1500]), x = Math.round((F / (p - kv)) * pick([1.2, 1.5, 0.8]));
      return step(`Verkaufspreis ${eur(p)} je Stück, variable Kosten ${eur(kv)} je Stück, Fixkosten ${eur(F)} pro Jahr.`, [
        P("Deckungsbeitrag je Stück?", p - kv, { unit: "€" }),
        P("Break-even-Menge?", F / (p - kv), { unit: "Stück" }),
        P(`Gewinn (oder Verlust, dann negativ) bei ${num(x)} Stück?`, (p - kv) * x - F, { unit: "€" }),
        P("Umsatz an der Break-even-Menge?", p * (F / (p - kv)), { unit: "€" }),
      ], `a) Stück-DB = Preis − variable Kosten = ${p} − ${kv} = <b>${eur(p - kv)}</b><br>b) Break-even = Fixkosten / Stück-DB = ${num(F)} / ${p - kv} = <b>${num(F / (p - kv))} Stück</b><br>c) Gewinn = DB gesamt − Fixkosten = ${p - kv} · ${num(x)} − ${num(F)} = <b>${eur((p - kv) * x - F)}</b>${(p - kv) * x - F < 0 ? " (Verlust, weil unter der Break-even-Menge)" : ""}<br>d) Umsatz = ${eur(p)} · ${num(F / (p - kv))} = <b>${eur(p * (F / (p - kv)))}</b>`);
    },
    kMarkt() {
      const b = pick([1, 2, 4]), d = pick([1, 2, 3]), ps = pick([10, 12, 15, 20]), a = (b + d) * ps, xs = d * ps;
      const pmax = a / b, kr = ((pmax - ps) * xs) / 2, pr = (ps * xs) / 2;
      return step(`Nachfrage x = ${a} − ${b === 1 ? "" : b}p, Angebot x = ${d === 1 ? "" : d}p.`, [
        P("Gleichgewichtspreis?", ps, { unit: "€" }),
        P("Gleichgewichtsmenge?", xs),
        P("Konsumentenrente?", kr, { unit: "€" }),
        P("Produzentenrente?", pr, { unit: "€" }),
      ], `a) ${a} − ${b === 1 ? "" : b}p = ${d === 1 ? "" : d}p → ${a} = ${b + d}p → <b>p* = ${ps}</b><br>b) x* = ${d === 1 ? "" : d + " · "}${ps} = <b>${xs}</b><br>c) Höchstpreis (x = 0): ${a} / ${b} = ${num(pmax)}. KR = ½ · (${num(pmax)} − ${ps}) · ${xs} = <b>${eur(kr)}</b><br>d) Angebot beginnt bei p = 0. PR = ½ · ${ps} · ${xs} = <b>${eur(pr)}</b>` + U.chart({ xmax: a * 1.05, ymax: pmax * 1.08, aria: `Gleichgewicht bei Menge ${xs}, Preis ${ps}, Konsumentenrente oben, Produzentenrente unten`, areas: [{ pts: [[0, pmax], [0, ps], [xs, ps]], cls: "a1", label: "KR", at: [xs * 0.3, ps + (pmax - ps) * 0.3] }, { pts: [[0, 0], [0, ps], [xs, ps]], cls: "a2", label: "PR", at: [xs * 0.3, ps * 0.62] }], lines: [{ pts: [[0, pmax], [a, 0]], cls: "d", label: "N", at: [a * 0.85, pmax * 0.15], dy: -6 }, { pts: [[0, 0], [Math.min(a, d * pmax), Math.min(a, d * pmax) / d]], cls: "s", label: "A" }], points: [{ x: xs, y: ps }] }));
    },
    kBilanz() {
      const AV = pick([400, 500, 600, 800]) * 1000, UV = pick([200, 300, 400]) * 1000, fm = pick([40, 60, 80]) * 1000, fo = pick([60, 80, 100]) * 1000;
      const EK = pick([0.3, 0.4, 0.5]) * (AV + UV), kfk = pick([100, 150, 200]) * 1000, lfk = AV + UV - EK - kfk;
      if (lfk <= 0) return G.kBilanz();
      const r1 = (v) => Math.round(v * 10) / 10;
      return step(`Bilanz (in €): Anlagevermögen ${num(AV)}, Umlaufvermögen ${num(UV)} (davon flüssige Mittel ${num(fm)}, kurzfristige Forderungen ${num(fo)}). Eigenkapital ${num(EK)}, langfristiges Fremdkapital ${num(lfk)}, kurzfristiges Fremdkapital ${num(kfk)}.`, [
        P("Eigenkapitalquote in % (1 Nachkommastelle)?", r1((EK / (AV + UV)) * 100), { tol: 0.06, unit: "%" }),
        P("Anlagendeckungsgrad I in % (1 Nachkommastelle)?", r1((EK / AV) * 100), { tol: 0.06, unit: "%" }),
        P("Anlagendeckungsgrad II in % (1 Nachkommastelle)?", r1(((EK + lfk) / AV) * 100), { tol: 0.06, unit: "%" }),
        P("Liquidität 2. Grades in % (1 Nachkommastelle)?", r1(((fm + fo) / kfk) * 100), { tol: 0.06, unit: "%" }),
      ], `Bilanzsumme = ${num(AV)} + ${num(UV)} = ${num(AV + UV)}<br>a) EK-Quote = EK / Bilanzsumme = ${num(EK)} / ${num(AV + UV)} = <b>${num((EK / (AV + UV)) * 100, 1)} %</b><br>b) Anlagendeckung I = EK / AV = <b>${num((EK / AV) * 100, 1)} %</b><br>c) Anlagendeckung II = (EK + langfr. FK) / AV = ${num(EK + lfk)} / ${num(AV)} = <b>${num(((EK + lfk) / AV) * 100, 1)} %</b>${(EK + lfk) / AV >= 1 ? " (≥ 100 %: goldene Bilanzregel erfüllt)" : " (unter 100 %: Anlagevermögen teils kurzfristig finanziert)"}<br>d) Liquidität 2. Grades = (flüssige Mittel + kurzfr. Forderungen) / kurzfr. FK = ${num(fm + fo)} / ${num(kfk)} = <b>${num(((fm + fo) / kfk) * 100, 1)} %</b>`);
    },
    kInvest() {
      const I = pick([50000, 80000, 100000, 120000]), n = pick([4, 5]), g = pick([5000, 8000, 10000, 12000]), p = pick([6, 8, 10]);
      const dep = I / n, cf = g + dep, q = 1 + p / 100, rbf = (q ** n - 1) / (q ** n * (q - 1)), C0 = -I + cf * rbf;
      return step(`Eine Anlage kostet ${eur(I)}, Nutzungsdauer ${n} Jahre, lineare Abschreibung, kein Restwert. Sie erwirtschaftet jährlich ${eur(g)} Gewinn. Kalkulationszins ${p} %. Rückfluss je Jahr = Gewinn + Abschreibung.`, [
        P("Jährliche Abschreibung?", dep, { unit: "€" }),
        P("Jährlicher Rückfluss?", cf, { unit: "€" }),
        P("Statische Amortisationszeit (2 Nachkommastellen)?", Math.round((I / cf) * 100) / 100, { tol: 0.011, unit: "Jahre" }),
        P("Kapitalwert (auf ganze Euro)?", Math.round(C0), { tol: 1.01, unit: "€" }),
      ], `a) Abschreibung = ${eur(I)} / ${n} = <b>${eur(dep)}</b><br>b) Rückfluss = ${eur(g)} + ${eur(dep)} = <b>${eur(cf)}</b><br>c) Amortisation = ${eur(I)} / ${eur(cf)} = <b>${num(I / cf)} Jahre</b><br>d) Gleiche Rückflüsse: Barwert = Rückfluss · Rentenbarwertfaktor, RBF = (q<sup>n</sup> − 1) / (q<sup>n</sup> · (q − 1)) = ${num(rbf, 4)}<br>&nbsp;&nbsp;C₀ = −${num(I)} + ${num(cf)} · ${num(rbf, 4)} = <b>${eur(C0)}</b> → ${C0 >= 0 ? "vorteilhaft" : "nicht vorteilhaft"}`);
    },
    // ---------- 31071 ----------
    kItProjekt() {
      const once = pick([30000, 40000, 60000, 80000]), run = pick([5000, 8000, 10000]), save = pick([25000, 30000, 40000, 50000]), y = 3;
      const cost = once + run * y, gain = save * y, roi = ((gain - cost) / cost) * 100, amort = once / (save - run);
      return step(`Ein neues Lagerverwaltungssystem kostet einmalig ${eur(once)} (Lizenz und Einführung) und ${eur(run)} pro Jahr Betrieb. Es spart ${eur(save)} pro Jahr. Betrachtet werden ${y} Jahre.`, [
        P(`Gesamtkosten über ${y} Jahre (TCO)?`, cost, { unit: "€" }),
        P(`Gesamte Einsparung über ${y} Jahre?`, gain, { unit: "€" }),
        P("ROI in % (1 Nachkommastelle)?", Math.round(roi * 10) / 10, { tol: 0.06, unit: "%" }),
        P("Nach wie vielen Jahren ist die Einmalzahlung über die Netto-Einsparung zurück (2 Nachkommastellen)?", Math.round(amort * 100) / 100, { tol: 0.011, unit: "Jahre" }),
      ], `a) TCO = einmalig + laufend · Jahre = ${num(once)} + ${num(run)} · ${y} = <b>${eur(cost)}</b><br>b) Einsparung = ${num(save)} · ${y} = <b>${eur(gain)}</b><br>c) ROI = (Nutzen − Kosten) / Kosten · 100 = (${num(gain)} − ${num(cost)}) / ${num(cost)} · 100 = <b>${num(roi, 1)} %</b><br>d) Netto-Einsparung pro Jahr = ${num(save)} − ${num(run)} = ${num(save - run)}; ${num(once)} / ${num(save - run)} = <b>${num(amort)} Jahre</b><br>Nicht vergessen: Auch weiche Faktoren (Datenqualität, Zufriedenheit) gehören in die Bewertung.`);
    },
    kNutzwert() {
      const w = pick([[40, 35, 25], [50, 30, 20], [30, 30, 40]]), crit = ["Kosten", "Funktionsumfang", "Bedienbarkeit"];
      const A = crit.map(() => R(2, 5)), B = crit.map(() => R(2, 5));
      const nA = A.reduce((s, v, i) => s + v * w[i], 0) / 100, nB = B.reduce((s, v, i) => s + v * w[i], 0) / 100;
      if (nA === nB) return G.kNutzwert();
      return step(`Zwei ERP-Angebote werden mit einer Nutzwertanalyse verglichen (Punkte 1–5, höher = besser). Gewichte: ${crit.map((c, i) => `${c} ${w[i]} %`).join(", ")}. Angebot A: ${A.join(" / ")}, Angebot B: ${B.join(" / ")}.`, [
        P("Nutzwert von A (2 Nachkommastellen)?", nA, { tol: 0.006 }),
        P("Nutzwert von B (2 Nachkommastellen)?", nB, { tol: 0.006 }),
        P("Um wie viele Punkte liegt das bessere Angebot vorne?", Math.round(Math.abs(nA - nB) * 100) / 100, { tol: 0.006 }),
      ], `a) A: ${A.map((v, i) => `${v} · ${num(w[i] / 100)}`).join(" + ")} = <b>${num(nA)}</b><br>b) B: ${B.map((v, i) => `${v} · ${num(w[i] / 100)}`).join(" + ")} = <b>${num(nB)}</b><br>c) Differenz: <b>${num(Math.abs(nA - nB))}</b> zugunsten von ${nA > nB ? "A" : "B"}.<br>Eine Sensitivitätsanalyse prüft danach, ob sich das Ergebnis bei anderen Gewichten dreht.`);
    },
  };

  const mathe = window.CW_AREAS.find((a) => a.id === "mathe"), bwl = window.CW_AREAS.find((a) => a.id === "bwl"), wi = window.CW_AREAS.find((a) => a.id === "wi");
  Object.assign(mathe.gen, { kKurve: G.kKurve, kAnnuitaet: G.kAnnuitaet, kStat: G.kStat, kBinom: G.kBinom });
  Object.assign(bwl.gen, { kBreakEven: G.kBreakEven, kMarkt: G.kMarkt, kBilanz: G.kBilanz, kInvest: G.kInvest });
  Object.assign(wi.gen, { kItProjekt: G.kItProjekt, kNutzwert: G.kNutzwert });
  mathe.units.push({ id: "mk", title: "Klausurtraining 31101", desc: "Aufgaben mit Teilschritten: Kurvendiskussion, Kredit, Statistik, Binomialverteilung", lessons: [
    L("mk-analysis", "Kurvendiskussion in Schritten", [INTRO], ["kKurve", "kKurve", "kKurve", "kKurve"]),
    L("mk-finanz", "Kredit und Annuität in Schritten", [INTRO], ["kAnnuitaet", "kAnnuitaet", "kAnnuitaet"]),
    L("mk-stat", "Statistik und Wahrscheinlichkeit in Schritten", [INTRO], ["kStat", "kBinom", "kStat", "kBinom"]),
  ] });
  bwl.units.push({ id: "bk", title: "Klausurtraining 31001", desc: "Aufgaben mit Teilschritten: Break-even, Marktgleichgewicht, Bilanzkennzahlen, Investition", lessons: [
    L("bk-kosten", "Kosten, Break-even und Markt in Schritten", [INTRO], ["kBreakEven", "kMarkt", "kBreakEven", "kMarkt"]),
    L("bk-bilanz", "Bilanz und Investition in Schritten", [INTRO], ["kBilanz", "kInvest", "kBilanz", "kInvest"]),
  ] });
  wi.units.push({ id: "wk", title: "Klausurtraining 31071", desc: "Aufgaben mit Teilschritten: Wirtschaftlichkeit von IT-Projekten, Nutzwertanalyse", lessons: [
    L("wk-wirtschaft", "IT-Wirtschaftlichkeit in Schritten", [INTRO], ["kItProjekt", "kNutzwert", "kItProjekt", "kNutzwert"]),
  ] });
})();
