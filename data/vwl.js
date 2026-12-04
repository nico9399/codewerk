// Codewerk – Bereich VWL (Mikro- und Makroökonomik, Wirtschaftspolitik)
// Vorbereitung auf 31001 (Einheiten 5–7: VWL I–III) und 31121 (Mikro- und Makroökonomik in der Wirtschaftsinformatik).
// Inhalte nach den öffentlichen Modulbeschreibungen (Stand 02.12.2026), keine Originalaufgaben der FernUni.
(function () {
  const U = window.U;
  const { R, pick, num, eur, m, F } = U;
  const mc = (q, opts, sol) => ({ t: "mc", q, opts, a: 0, sol });
  const mcF = (q, opts, a, sol) => ({ t: "mc", q, opts, a, sol, fixedOrder: true });
  const multi = (q, opts, a, sol) => ({ t: "multi", q, opts, a, sol });
  const L = (id, title, learn, ex) => ({ id, title, topic: id, learn, ex });
  const pz = (x) => (x < 0 ? "(" + m(x) + ")" : String(x));
  const co = (v, s) => (v === 1 ? s : num(v) + s);

  const G = {
    // ---------- Grundbegriffe ----------
    oppJob() {
      const h = R(3, 8), w = pick([12, 13, 14, 15, 16, 18, 20]);
      return { t: "num", q: `Du hast am Samstag ${h} Stunden frei. Du könntest jobben (${eur(w)} pro Stunde) oder für die Klausur lernen. Du lernst. Wie hoch sind deine Opportunitätskosten in €?`, a: h * w, unit: "€",
        sol: `Opportunitätskosten = der Nutzen der <b>besten Alternative, auf die du verzichtest</b>. Du zahlst nichts, verzichtest aber auf Lohn.<br>1. Beste Alternative: jobben<br>2. Entgangener Lohn: ${h} h · ${eur(w)} = <b>${eur(h * w)}</b><br>Merke: Auch Zeit „kostet“, obwohl kein Geld fließt.` };
    },
    oppPPF() {
      const B = pick([2, 4, 5, 10]), cars = pick([20, 40, 50, 100, 200]), wheat = cars * B;
      return { t: "num", q: `Ein Land kann mit allen Ressourcen entweder ${wheat} t Weizen oder ${cars} Autos herstellen (oder jede Mischung dazwischen, linear). Wie hoch sind die Opportunitätskosten eines Autos in Tonnen Weizen?`, a: B, unit: "t",
        sol: `Wer ein Auto mehr baut, muss Ressourcen vom Weizen abziehen. Die Frage ist: wie viel Weizen geht dafür verloren?<br>1. Alle Ressourcen: ${cars} Autos <b>oder</b> ${wheat} t Weizen<br>2. Ein Auto „kostet“ also ${wheat} : ${cars} = <b>${B} t Weizen</b><br>Umgekehrt kostet 1 t Weizen ${F(1, B)} Auto. Die Gerade aller möglichen Mischungen heißt Transformationskurve (Produktionsmöglichkeitenkurve).` };
    },
    // ---------- Haushalte ----------
    budget() {
      for (;;) {
        const px = pick([8, 10, 12, 15]), py = pick([4, 5, 6]), x = R(2, 6), y = R(2, 10), B = px * x + py * y;
        if (B > 200) continue;
        return { t: "num", q: `Dein Monatsbudget für Freizeit ist ${eur(B)}. Ein Kinobesuch kostet ${eur(px)}, eine Pizza ${eur(py)}. Du gehst ${x}-mal ins Kino. Wie viele Pizzen kannst du dir dann noch höchstens leisten?`, a: y,
          sol: `Budgetgerade: Ausgaben für Kino + Ausgaben für Pizza = Budget<br>${px} · x + ${py} · y = ${B}<br>1. Kino kostet: ${x} · ${eur(px)} = ${eur(px * x)}<br>2. Übrig: ${eur(B)} − ${eur(px * x)} = ${eur(B - px * x)}<br>3. Pizzen: ${eur(B - px * x)} : ${eur(py)} = <b>${y}</b><br>Steigung der Budgetgeraden (Pizza über Kino): −${px}/${py}. Ein Kinobesuch mehr kostet ${num(px / py)} Pizzen.` };
      }
    },
    demandAt() {
      const b = pick([2, 4, 5, 10]), pmax = pick([20, 30, 40, 50, 60]), a = b * pmax;
      if (R(0, 1)) {
        const p = R(2, pmax - 2);
        return { t: "num", q: `Die Nachfrage nach Kaffee lautet x = ${a} − ${b}p (x in Bechern pro Tag, p in €). Wie viele Becher werden bei einem Preis von ${eur(p)} nachgefragt?`, a: a - b * p,
          sol: `Den Preis in die Nachfragefunktion einsetzen:<br>x = ${a} − ${b} · ${p} = ${a} − ${b * p} = <b>${a - b * p}</b> Becher<br>Je höher der Preis, desto kleiner die Menge: Die Zahl vor p ist negativ (Gesetz der Nachfrage).` };
      }
      return { t: "num", q: `Die Nachfrage lautet x = ${a} − ${b}p. Ab welchem Preis p wird gar nichts mehr gekauft (Prohibitivpreis)?`, a: pmax, unit: "€",
        sol: `„Gar nichts mehr“ heißt: Menge x = 0.<br>1. 0 = ${a} − ${b}p<br>2. ${b}p = ${a} → p = ${a} : ${b} = <b>${eur(pmax)}</b><br>Im Diagramm ist das der Schnittpunkt der Nachfragekurve mit der Preisachse.` };
    },
    elastArc() {
      const dp = pick([10, 20, 25, 5]), e = pick([0.5, 1.5, 2, 0.8, 1.2, 3, 0.4]);
      const dx = Math.round(e * dp * 10) / 10, up = R(0, 1) === 1;
      const p0 = pick([2, 4, 5, 10, 20]), x0 = pick([1000, 2000, 500, 800]);
      const p1 = p0 * (1 + (up ? dp : -dp) / 100), x1 = x0 * (1 + (up ? -dx : dx) / 100);
      const ans = -dx / dp;
      return { t: "num", q: `Der Preis ${up ? "steigt" : "sinkt"} von ${eur(p0)} auf ${eur(p1)}. Die nachgefragte Menge ändert sich von ${num(x0)} auf ${num(x1)} Stück. Wie groß ist die Preiselastizität der Nachfrage? <span class="muted small">(mit Vorzeichen, auf 2 Nachkommastellen)</span>`, a: Math.round(ans * 100) / 100, tol: 0.011,
        sol: `Preiselastizität = prozentuale Mengenänderung / prozentuale Preisänderung. Sie sagt: Um wie viel % ändert sich die Menge, wenn der Preis um 1 % steigt?<br>1. Preisänderung: (${num(p1)} − ${num(p0)}) / ${num(p0)} = ${up ? "+" : "−"}${dp} %<br>2. Mengenänderung: (${num(x1)} − ${num(x0)}) / ${num(x0)} = ${up ? "−" : "+"}${num(dx)} %<br>3. ε = ${up ? "−" : "+"}${num(dx)} % / ${up ? "+" : "−"}${dp} % = <b>${num(ans)}</b><br>Betrag ${num(Math.abs(ans))} ${Math.abs(ans) > 1 ? "&gt; 1: <b>elastisch</b>, die Menge reagiert stärker als der Preis." : Math.abs(ans) < 1 ? "&lt; 1: <b>unelastisch</b>, die Menge reagiert schwächer als der Preis." : "= 1: einheitselastisch."}` };
    },
    elastPoint() {
      for (;;) {
        const b = pick([2, 4, 5]), a = pick([100, 200, 120, 80]), p = R(2, Math.floor(a / b) - 2), x = a - b * p;
        if (x <= 0) continue;
        const e = -b * p / x;
        return { t: "num", q: `Nachfrage x = ${a} − ${b}p. Wie groß ist die Preiselastizität der Nachfrage beim Preis p = ${p}? <span class="muted small">(auf 2 Nachkommastellen)</span>`, a: Math.round(e * 100) / 100, tol: 0.011,
          sol: `Punktelastizität: ε = (dx/dp) · p / x<br>1. dx/dp = Ableitung der Nachfrage nach p = −${b}<br>2. Menge beim Preis ${p}: x = ${a} − ${b} · ${p} = ${x}<br>3. ε = −${b} · ${p} / ${x} = <b>${num(e)}</b><br>${Math.abs(e) > 1 ? "Betrag größer 1 → elastisch" : Math.abs(e) < 1 ? "Betrag kleiner 1 → unelastisch" : "Betrag genau 1 → einheitselastisch"}. Bei einer geraden Nachfragekurve ist die Elastizität nicht überall gleich: oben (hoher Preis) elastisch, unten unelastisch.` };
      }
    },
    elastRev() {
      const el = R(0, 1) === 1, up = R(0, 1) === 1;
      const e = el ? pick(["−1,8", "−2,5", "−1,4"]) : pick(["−0,3", "−0,5", "−0,7"]);
      const rises = el ? !up : up;
      return mcF(`Die Preiselastizität der Nachfrage ist ${e}. Das Unternehmen ${up ? "erhöht" : "senkt"} den Preis leicht. Was passiert mit dem Umsatz (Preis · Menge)?`, ["Er steigt", "Er sinkt", "Er bleibt gleich"], rises ? 0 : 1,
        `Umsatz = Preis · Menge. Die Frage ist, was stärker reagiert.<br>|ε| = ${e.replace("−", "")} ist ${el ? "größer 1: elastisch, die Menge reagiert prozentual <b>stärker</b> als der Preis" : "kleiner 1: unelastisch, die Menge reagiert prozentual <b>schwächer</b> als der Preis"}.<br>${up ? `Preis +1 % → Menge −${e.replace("−", "")} %. ${el ? "Der Mengenverlust überwiegt" : "Der Preisgewinn überwiegt"}` : `Preis −1 % → Menge +${e.replace("−", "")} %. ${el ? "Der Mengengewinn überwiegt" : "Der Preisverlust überwiegt"}`} → Umsatz <b>${rises ? "steigt" : "sinkt"}</b>.<br>Merke: Bei unelastischer Nachfrage (z. B. Benzin, Medikamente) lohnen sich Preiserhöhungen für den Umsatz.`);
    },
    // ---------- Firmen ----------
    dkMin() {
      const xs = pick([10, 20, 25, 30, 40, 50]), c = pick([0.5, 1, 2]), Fx = c * xs * xs;
      return { t: "num", q: `Kostenfunktion K(x) = ${num(Fx)} + ${co(c, "x²")}. Bei welcher Menge x sind die Durchschnittskosten (Stückkosten) am niedrigsten? <span class="muted small">(Betriebsoptimum)</span>`, a: xs, unit: "Stück",
        sol: `Durchschnittskosten = Gesamtkosten / Menge: DK(x) = K(x) / x = ${num(Fx)}/x + ${co(c, "x")}<br>Idee: Die Fixkosten verteilen sich auf mehr Stück (wird billiger), aber die variablen Kosten steigen. Dazwischen liegt das Minimum.<br>1. Ableiten: DK'(x) = −${num(Fx)}/x² + ${num(c)}<br>2. Gleich 0: ${num(c)} = ${num(Fx)}/x² → x² = ${num(Fx)} / ${num(c)} = ${num(xs * xs)}<br>3. x = √${num(xs * xs)} = <b>${xs}</b><br>Kontrolle: Im Minimum der Durchschnittskosten sind Grenzkosten und Durchschnittskosten gleich: K'(${xs}) = ${num(2 * c * xs)} und DK(${xs}) = ${num(Fx / xs + c * xs)} ✓` };
    },
    supplyPC() {
      const c = pick([0.5, 1, 2, 2.5]), x = pick([4, 6, 8, 10, 12, 20]), p = 2 * c * x, Fx = pick([20, 30, 50]);
      return { t: "num", q: `Eine Firma bei vollständiger Konkurrenz hat die Kosten K(x) = ${Fx} + ${co(c, "x²")}. Der Marktpreis ist ${eur(p)}. Welche Menge bietet sie an, um den Gewinn zu maximieren?`, a: x, unit: "Stück",
        sol: `Bei vollständiger Konkurrenz ist die Firma <b>Preisnehmer</b>: Sie kann den Preis nicht beeinflussen. Gewinnmaximum: Preis = Grenzkosten.<br>Warum: Solange ein weiteres Stück mehr einbringt (p) als es kostet (K'), lohnt es sich.<br>1. Grenzkosten: K'(x) = ${co(2 * c, "x")}<br>2. Gleichsetzen: ${num(p)} = ${co(2 * c, "x")} → x = ${num(p)} / ${num(2 * c)} = <b>${x}</b><br>3. Gewinn dort: ${num(p)} · ${x} − (${Fx} + ${num(c)} · ${x * x}) = ${num(p * x - Fx - c * x * x)} €<br>Die Grenzkostenkurve ist darum die Angebotskurve der Firma.` };
    },
    kRente() {
      const b = pick([1, 2, 4, 5]), xs = pick([10, 20, 30, 40]), d = pick([2, 4, 6, 10]), ps = pick([10, 20, 30, 40]), pmax = ps + b * xs / 1;
      const kr = (pmax - ps) * xs / 2;
      const ch = U.chart({ xmax: (pmax / b) * 1.05, ymax: pmax * 1.1, aria: `Nachfragegerade von Preis ${pmax} bis Menge ${pmax / b}, Preislinie bei ${ps}, Dreieck darüber ist die Konsumentenrente`, areas: [{ pts: [[0, pmax], [0, ps], [xs, ps]], cls: "a1", label: "KR", at: [xs * 0.3, ps + (pmax - ps) * 0.3] }], lines: [{ pts: [[0, pmax], [pmax / b, 0]], cls: "d", label: "N", at: [pmax / b * 0.85, pmax * 0.15], dy: -6 }], hlines: [{ y: ps, label: "Preis" }], points: [{ x: xs, y: ps }] });
      return { t: "num", q: `Nachfrage (nach dem Preis aufgelöst): p = ${pmax} − ${co(b, "x")}. Der Gleichgewichtspreis ist ${eur(ps)}, verkauft werden ${xs} Stück. Wie groß ist die Konsumentenrente in €?${ch}`, a: kr, unit: "€",
        sol: `Konsumentenrente = was die Käufer <b>höchstens zahlen würden</b>, minus was sie wirklich zahlen. Im Diagramm: das Dreieck zwischen Nachfragekurve und Preis.<br>1. Höchster Preis (bei x = 0): ${pmax} €<br>2. Höhe des Dreiecks: ${pmax} − ${ps} = ${pmax - ps}<br>3. Breite: ${xs} Stück<br>4. Fläche: ½ · ${pmax - ps} · ${xs} = <b>${eur(kr)}</b><br>Bild: Der erste Käufer hätte ${pmax} € gezahlt, zahlt aber nur ${ps} €. Er „spart“ ${pmax - ps} €. Das summiert sich über alle Käufer.` };
    },
    pRente() {
      const pmin = pick([2, 4, 5, 10]), d = pick([1, 2, 0.5]), xs = pick([10, 20, 40]), ps = pmin + d * xs;
      const pr = (ps - pmin) * xs / 2;
      const ch = U.chart({ xmax: xs * 1.5, ymax: (pmin + d * xs * 1.5) * 1.08, aria: `Angebotsgerade ab Preis ${pmin}, Preislinie bei ${num(ps)}, Dreieck darunter ist die Produzentenrente`, areas: [{ pts: [[0, pmin], [0, ps], [xs, ps]], cls: "a2", label: "PR", at: [xs * 0.3, pmin + (ps - pmin) * 0.62] }], lines: [{ pts: [[0, pmin], [xs * 1.45, pmin + d * xs * 1.45]], cls: "s", label: "A" }], hlines: [{ y: ps, label: "Preis" }], points: [{ x: xs, y: ps }] });
      return { t: "num", q: `Angebot (nach dem Preis aufgelöst): p = ${pmin} + ${co(d, "x")}. Im Gleichgewicht ist der Preis ${eur(ps)} und die Menge ${xs}. Wie groß ist die Produzentenrente in €?${ch}`, a: pr, unit: "€",
        sol: `Produzentenrente = was die Verkäufer bekommen, minus was sie <b>mindestens verlangt hätten</b>. Im Diagramm: das Dreieck zwischen Preis und Angebotskurve.<br>1. Niedrigster Preis (bei x = 0): ${pmin} €<br>2. Höhe: ${num(ps)} − ${pmin} = ${num(ps - pmin)}<br>3. Fläche: ½ · ${num(ps - pmin)} · ${xs} = <b>${eur(pr)}</b><br>Konsumenten- plus Produzentenrente = Wohlfahrt. Im Gleichgewicht ohne Eingriffe ist sie am größten.` };
    },
    hoechst() {
      const b = pick([2, 3, 4, 5]), d = pick([1, 2, 3, 5]), ps = pick([6, 8, 10, 12, 15, 20]), a = (b + d) * ps, k = R(2, Math.min(5, ps - 2)), ph = ps - k;
      const xn = a - b * ph, xa = d * ph;
      return { t: "num", q: `Nachfrage x = ${a} − ${b}p, Angebot x = ${co(d, "p")}. Der Staat setzt einen Höchstpreis von ${eur(ph)}. Wie groß ist der Nachfrageüberschuss (fehlende Menge)?`, a: xn - xa,
        sol: `1. Erst das Gleichgewicht ohne Staat: ${a} − ${b}p = ${co(d, "p")} → ${a} = ${b + d}p → p* = ${ps}. Der Höchstpreis ${ph} liegt darunter, also wirkt er.<br>2. Nachfrage beim Höchstpreis: ${a} − ${b} · ${ph} = ${xn}<br>3. Angebot beim Höchstpreis: ${d} · ${ph} = ${xa}<br>4. Es fehlen ${xn} − ${xa} = <b>${xn - xa}</b> Einheiten<br>Folgen eines zu niedrigen Höchstpreises: Knappheit, Warteschlangen, Schwarzmärkte (Beispiel Mietpreisdeckel). Ein Höchstpreis über p* wäre wirkungslos.` + U.chart({ xmax: a * 1.05, ymax: (a / b) * 1.08, aria: `Höchstpreis ${ph} unter dem Gleichgewichtspreis ${ps}. Angebot ${xa}, Nachfrage ${xn}, Lücke dazwischen`, lines: [{ pts: [[0, a / b], [a, 0]], cls: "d", label: "N", at: [a * 0.08, (a / b) * 0.93] }, { pts: [[0, 0], [Math.min(a, d * (a / b)), Math.min(a, d * (a / b)) / d]], cls: "s", label: "A" }, { pts: [[xa, ph], [xn, ph]], cls: "h" }], hlines: [{ y: ph, cls: "h", label: "Höchstpreis" }], points: [{ x: d * ps, y: ps, label: "GG" }, { x: xa, y: ph, guides: false }, { x: xn, y: ph, guides: false }], vlines: [{ x: xa, tick: xa }, { x: xn, tick: xn }] }) };
    },
    steuer() {
      const b = pick([1, 2, 3]), d = pick([1, 2, 3]), k = R(1, 3), t = (b + d) * k, p0 = pick([10, 12, 15, 20]), a = (b + d) * p0;
      const p1 = p0 + d * k;
      return { t: "num", q: `Nachfrage x = ${a} − ${co(b, "p")}, Angebot x = ${co(d, "p")}. Der Staat erhebt bei den Verkäufern eine Mengensteuer von ${eur(t)} je Stück. Welchen Preis zahlen die Käufer im neuen Gleichgewicht?`, a: p1, unit: "€",
        sol: `Mit Steuer bekommen die Verkäufer nur noch p − ${t}. Ihr Angebot hängt von diesem Betrag ab: x = ${d === 1 ? "" : d}(p − ${t}).<br>1. Vorher: ${a} − ${co(b, "p")} = ${co(d, "p")} → p = ${p0}<br>2. Nachher: ${a} − ${co(b, "p")} = ${d === 1 ? "" : d}(p − ${t})${d === 1 ? "" : ` = ${co(d, "p")} − ${d * t}`}<br>3. ${a} + ${d * t} = ${b + d}p → p = ${a + d * t} / ${b + d} = <b>${eur(p1)}</b><br>Die Käufer zahlen ${p1 - p0} € mehr, obwohl die Steuer ${t} € beträgt. Den Rest (${t - (p1 - p0)} €) tragen die Verkäufer. Wer weniger elastisch reagiert, trägt den größeren Teil der Steuer.` + U.chart({ xmax: a * 1.02, ymax: (a / b) * 1.05, aria: `Angebotskurve verschiebt sich um die Steuer ${t} nach oben, Preis steigt von ${p0} auf ${p1}`, lines: [{ pts: [[0, a / b], [a, 0]], cls: "d", label: "N", at: [a * 0.06, (a / b) * 0.95] }, { pts: [[0, 0], [Math.min(a, d * (a / b)), Math.min(a, d * (a / b)) / d]], cls: "s", label: "A", dash: true }, { pts: [[0, t], [Math.min(a, d * (a / b - t)), Math.min(a, d * (a / b - t)) / d + t]], cls: "s", label: "A + t" }], points: [{ x: d * p0, y: p0, label: "vorher" }, { x: a - b * p1, y: p1, label: "nachher" }] }) };
    },
    monopol() {
      const b = pick([1, 2, 0.5]), x = pick([10, 20, 30, 40]), c = pick([10, 20, 30]), a = c + 2 * b * x, p = a - b * x;
      const askP = R(0, 1) === 1;
      return { t: "num", q: `Ein Monopolist hat die Preis-Absatz-Funktion p = ${a} − ${co(b, "x")} und konstante Grenzkosten von ${c} €. ${askP ? "Welchen Preis verlangt er im Gewinnmaximum?" : "Welche Menge bietet er im Gewinnmaximum an?"}`, a: askP ? p : x, unit: askP ? "€" : "Stück",
        sol: `Der Monopolist kann den Preis selbst setzen. Will er mehr verkaufen, muss er den Preis für <b>alle</b> Stück senken. Darum gilt: Grenzerlös = Grenzkosten (nicht Preis = Grenzkosten).<br>1. Erlös: E(x) = p · x = ${a}x − ${co(b, "x²")}<br>2. Grenzerlös: E'(x) = ${a} − ${co(2 * b, "x")} (doppelt so steil wie die Nachfrage)<br>3. Gleich Grenzkosten: ${a} − ${co(2 * b, "x")} = ${c} → ${co(2 * b, "x")} = ${a - c} → x = ${askP ? x : `<b>${x}</b>`}<br>4. Preis aus der Nachfrage: p = ${a} − ${num(b)} · ${x} = ${askP ? `<b>${eur(p)}</b>` : eur(p)}<br>Vergleich vollständige Konkurrenz (p = GK = ${c}): Menge wäre ${num((a - c) / b)}. Der Monopolist bietet weniger zu einem höheren Preis an.` + U.chart({ xmax: (a / b) * 1.05, ymax: a * 1.08, aria: `Nachfrage und Grenzerlös fallen, Grenzkosten waagerecht bei ${c}. Optimum bei Menge ${x}, Preis ${num(p)}`, lines: [{ pts: [[0, a], [a / b, 0]], cls: "d", label: "N", at: [a / b * 0.88, a * 0.12] }, { pts: [[0, a], [a / (2 * b), 0]], cls: "k", label: "GE", at: [a / (2 * b) * 0.9, a * 0.14] }], hlines: [{ y: c, cls: "m", label: "GK" }], points: [{ x, y: p, label: "Cournot-Punkt" }, { x, y: c, guides: false }] }) };
    },
    // ---------- Makro ----------
    bipVerw() {
      const C = pick([1800, 2000, 2200]), I = pick([400, 500, 600]), Gv = pick([700, 800, 900]), X = pick([1300, 1500, 1600]), M = pick([1100, 1200, 1400]);
      const Y = C + I + Gv + X - M;
      return { t: "num", q: `Konsum ${C}, Investitionen ${I}, Staatsausgaben ${Gv}, Exporte ${X}, Importe ${M} (jeweils Mrd. €). Wie hoch ist das BIP (Verwendungsrechnung)?`, a: Y, unit: "Mrd. €",
        sol: `Verwendungsrechnung: Wofür wird alles Produzierte verwendet?<br>BIP = C + I + G + (X − M)<br>1. Inland: ${C} + ${I} + ${Gv} = ${C + I + Gv}<br>2. Außenbeitrag: Exporte − Importe = ${X} − ${M} = ${m(X - M)}<br>3. BIP = ${C + I + Gv} + ${pz(X - M)} = <b>${Y}</b><br>Warum Importe abziehen? Sie stecken schon in C, I und G, wurden aber im Ausland produziert.` };
    },
    bipReal() {
      const real = pick([2000, 2400, 3000, 3200]), d = pick([105, 110, 120, 125, 80]), nom = real * d / 100;
      return { t: "num", q: `Nominales BIP ${num(nom)} Mrd. €, BIP-Deflator ${d} (Basisjahr = 100). Wie hoch ist das reale BIP in Preisen des Basisjahres?`, a: real, unit: "Mrd. €",
        sol: `Nominal = zu heutigen Preisen. Real = zu Preisen des Basisjahres, also ohne Preissteigerung. Nur das reale BIP zeigt, ob wirklich mehr produziert wurde.<br>Deflator ${d} heißt: Die Preise sind ${d > 100 ? `${d - 100} % höher` : `${100 - d} % niedriger`} als im Basisjahr.<br>Reales BIP = nominales BIP / Deflator · 100 = ${num(nom)} / ${d} · 100 = <b>${num(real)}</b>` };
    },
    wachstum() {
      const y0 = pick([2000, 2500, 3000, 4000]), g = pick([1, 1.5, 2, 2.5, 3, -1, -2, 0.5]), y1 = y0 * (1 + g / 100);
      return { t: "num", q: `Das reale BIP steigt von ${num(y0)} auf ${num(y1)} Mrd. €. Wie hoch ist die Wachstumsrate in %?`, a: g, tol: 0.01, unit: "%",
        sol: `Wachstumsrate = (neu − alt) / alt · 100<br>1. Änderung: ${num(y1)} − ${num(y0)} = ${num(y1 - y0)}<br>2. Im Verhältnis zum alten Wert: ${num(y1 - y0)} / ${num(y0)} = ${num(g / 100, 4)}<br>3. In Prozent: <b>${num(g)} %</b>${g < 0 ? "<br>Negativ: Die Wirtschaft schrumpft. Zwei Quartale hintereinander mit Schrumpfen nennt man oft „technische Rezession“." : ""}` };
    },
    realzins() {
      const i = pick([2, 3, 4, 5, 6]), pi = pick([1, 2, 3, 4, 6, 8]);
      return { t: "num", q: `Dein Sparkonto bringt ${i} % Zinsen, die Inflationsrate ist ${pi} %. Wie hoch ist der Realzins ungefähr in %?`, a: i - pi, unit: "%",
        sol: `Der Realzins sagt, wie viel mehr du dir nach einem Jahr wirklich <b>kaufen</b> kannst.<br>Näherung (Fisher): Realzins ≈ Nominalzins − Inflationsrate = ${i} − ${pi} = <b>${m(i - pi)} %</b><br>Genau: (1 + ${num(i / 100)}) / (1 + ${num(pi / 100)}) − 1 = ${num(((1 + i / 100) / (1 + pi / 100) - 1) * 100)} %<br>${i - pi < 0 ? "Negativ: Trotz Zinsen verlierst du Kaufkraft." : "Positiv: Deine Kaufkraft wächst."}` };
    },
    kaufkraft() {
      const pi = pick([2, 4, 5, 10, 25]), B = pick([100, 1000, 500]);
      const v = B / (1 + pi / 100);
      return { t: "num", q: `Das Preisniveau steigt in einem Jahr um ${pi} %. Was sind ${eur(B)} danach noch wert, gemessen in Preisen von vorher? <span class="muted small">(auf Cent)</span>`, a: Math.round(v * 100) / 100, tol: 0.011, unit: "€",
        sol: `Was früher ${eur(B)} gekostet hat, kostet jetzt ${eur(B * (1 + pi / 100))}. Mit ${eur(B)} bekommst du also nur noch einen Teil davon.<br>Kaufkraft = Betrag / (1 + Inflationsrate) = ${eur(B)} / ${num(1 + pi / 100)} = <b>${eur(v)}</b><br>Falle: Nicht einfach ${pi} % abziehen (${eur(B * (1 - pi / 100))}), das ist nur eine Näherung.` };
    },
    alq() {
      const E = pick([41000, 42000, 44000, 45000]) , AL = pick([1500, 2000, 2500, 2800, 3000]);
      const q = AL / (E + AL) * 100;
      return { t: "num", q: `In einem Land gibt es ${num(E)} Tsd. Erwerbstätige und ${num(AL)} Tsd. Arbeitslose. Wie hoch ist die Arbeitslosenquote in %? <span class="muted small">(auf 1 Nachkommastelle)</span>`, a: Math.round(q * 10) / 10, tol: 0.06, unit: "%",
        sol: `Arbeitslosenquote = Arbeitslose / Erwerbspersonen · 100<br>Erwerbspersonen = alle, die arbeiten <b>oder</b> Arbeit suchen. Rentner, Schüler usw. zählen nicht dazu.<br>1. Erwerbspersonen: ${num(E)} + ${num(AL)} = ${num(E + AL)}<br>2. Quote: ${num(AL)} / ${num(E + AL)} · 100 = <b>${num(q, 1)} %</b><br>Falle: Nicht durch die Erwerbstätigen teilen.` };
    },
    geldMult() {
      const r = pick([2, 5, 10, 20, 25]), E = pick([1000, 5000, 10000]);
      return { t: "num", q: `Im einfachen Lehrbuchmodell: Mindestreservesatz ${r} %, kein Bargeldabfluss. Eine Bank erhält eine neue Einlage von ${eur(E)}. Wie viel Buchgeld kann das Bankensystem daraus insgesamt höchstens entstehen lassen (einschließlich der ersten Einlage)?`, a: E * 100 / r, unit: "€",
        sol: `Idee: Die Bank muss nur ${r} % als Reserve behalten und verleiht den Rest. Der Kredit landet als Einlage bei einer anderen Bank, die wieder verleiht usw.<br>Summe: E + E·(1 − r) + E·(1 − r)² + … (geometrische Reihe) = E / r<br>1. Geldschöpfungsmultiplikator: 1 / ${num(r / 100)} = ${num(100 / r)}<br>2. Buchgeld: ${eur(E)} · ${num(100 / r)} = <b>${eur(E * 100 / r)}</b><br>Davon neu geschaffen: ${eur(E * 100 / r - E)}. In der Wirklichkeit begrenzen Bargeldhaltung, Kreditnachfrage und Eigenkapitalregeln die Geldschöpfung stärker.` };
    },
    quantity() {
      const Y = pick([1000, 2000, 2500, 4000]), P = pick([1, 1.2, 1.5, 2]), V = pick([2, 4, 5, 8]), M = P * Y / V;
      const ask = pick(["P", "V", "M"]);
      const ans = ask === "P" ? P : ask === "V" ? V : M;
      const give = { M: `Geldmenge M = ${num(M)}`, V: `Umlaufgeschwindigkeit V = ${V}`, P: `Preisniveau P = ${num(P)}`, Y: `reales BIP Y = ${num(Y)}` };
      const known = ["M", "V", "P"].filter((k) => k !== ask).map((k) => give[k]).concat(give.Y).join(", ");
      const formula = ask === "P" ? `P = M · V / Y = ${num(M)} · ${V} / ${num(Y)}` : ask === "V" ? `V = P · Y / M = ${num(P)} · ${num(Y)} / ${num(M)}` : `M = P · Y / V = ${num(P)} · ${num(Y)} / ${V}`;
      return { t: "num", q: `Quantitätsgleichung M · V = P · Y. Gegeben: ${known}. Berechne ${ask === "P" ? "das Preisniveau P" : ask === "V" ? "die Umlaufgeschwindigkeit V" : "die Geldmenge M"}.`, a: ans, tol: 0.001,
        sol: `Die Quantitätsgleichung sagt: Geldmenge mal wie oft jeder Euro im Jahr ausgegeben wird = Wert aller gekauften Güter.<br>Links: M · V (Geld, das umläuft). Rechts: P · Y (nominales BIP).<br>Nach ${ask} umstellen: ${formula} = <b>${num(ans)}</b><br>Probe: ${num(M)} · ${V} = ${num(M * V)} und ${num(P)} · ${num(Y)} = ${num(P * Y)} ✓` };
    },
    quantGrowth() {
      const gm = pick([3, 4, 5, 6, 8, 10]), gy = pick([1, 2, 3]), gv = pick([0, 0, -1, 1]);
      const pi = gm + gv - gy;
      return { t: "num", q: `Die Geldmenge wächst um ${gm} %, das reale BIP um ${gy} %, die Umlaufgeschwindigkeit ${gv === 0 ? "bleibt gleich" : `ändert sich um ${m(gv)} %`}. Wie hoch ist die Inflationsrate laut Quantitätstheorie ungefähr?`, a: pi, unit: "%",
        sol: `Aus M · V = P · Y folgt für Wachstumsraten (Näherung): Wachstum M + Wachstum V ≈ Inflation + Wachstum Y<br>Nach der Inflation umgestellt: π ≈ ${gm} + ${pz(gv)} − ${gy} = <b>${m(pi)} %</b><br>Kernaussage der Quantitätstheorie: Wächst die Geldmenge dauerhaft schneller als die Wirtschaft, steigen die Preise. Darum achten Zentralbanken auf die Geldmenge.` };
    },
    keynesMult() {
      const c = pick([0.5, 0.6, 0.75, 0.8, 0.9]), dG = pick([10, 20, 40, 50]);
      const k = 1 / (1 - c);
      return { t: "num", q: `Die marginale Konsumquote ist ${num(c)}. Der Staat erhöht seine Ausgaben um ${dG} Mrd. €. Um wie viel steigt das Einkommen Y im einfachen Keynes-Modell?`, a: dG * k, tol: 0.01, unit: "Mrd. €",
        sol: `Idee: Die ${dG} Mrd. werden zu Einkommen. Davon geben die Leute ${num(c * 100)} % wieder aus, das wird wieder Einkommen, davon wieder ${num(c * 100)} % usw.<br>Summe: ${dG} · (1 + ${num(c)} + ${num(c)}² + …) = ${dG} · 1/(1 − c)<br>1. Multiplikator: 1 / (1 − ${num(c)}) = 1 / ${num(1 - c)} = ${num(k)}<br>2. ΔY = ${num(k)} · ${dG} = <b>${num(dG * k)} Mrd. €</b><br>Je mehr vom Einkommen ausgegeben wird, desto größer der Multiplikator.` };
    },
    keynesY() {
      const c = pick([0.5, 0.75, 0.8, 0.6]), Y = pick([1000, 1200, 2000, 1500]);
      const C0 = pick([100, 150, 200]), I = pick([100, 150, 200, 250]);
      const Gv = Math.round(Y * (1 - c)) - C0 - I;
      if (Gv <= 0) return G.keynesY();
      return { t: "num", q: `Einfaches Keynes-Modell: Konsum C = ${C0} + ${num(c)}Y, Investitionen I = ${I}, Staatsausgaben G = ${num(Gv)}. Wie hoch ist das Gleichgewichtseinkommen Y?`, a: Y,
        sol: `Gleichgewicht: Das Einkommen Y entspricht der gesamten Nachfrage: Y = C + I + G<br>1. Einsetzen: Y = ${C0} + ${num(c)}Y + ${I} + ${num(Gv)}<br>2. Y-Glieder nach links: Y − ${num(c)}Y = ${C0 + I + Gv} → ${num(1 - c)}Y = ${num(C0 + I + Gv)}<br>3. Y = ${num(C0 + I + Gv)} / ${num(1 - c)} = <b>${num(Y)}</b><br>Probe: C = ${C0} + ${num(c)} · ${num(Y)} = ${num(C0 + c * Y)}, dazu ${I} + ${num(Gv)} = ${num(C0 + c * Y + I + Gv)} ✓<br>Das ist Multiplikator mal autonome Nachfrage: 1/${num(1 - c)} · ${num(C0 + I + Gv)}.` };
    },
    // ---------- Vertiefung 31121 ----------
    cdDemand() {
      const [a, b] = pick([[1, 1], [1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2]]), px = pick([2, 4, 5, 10]), share = a / (a + b);
      const B = pick([60, 100, 120, 200, 300].filter((v) => (v * a) % ((a + b) * px) === 0)) || (a + b) * px * 10;
      const x = B * share / px;
      const ex = (k) => (k === 1 ? "" : `<sup>${k}</sup>`);
      return { t: "num", q: `Ein Haushalt hat die Nutzenfunktion U(x, y) = x${ex(a)} · y${ex(b)} und das Budget ${eur(B)}. Gut x kostet ${eur(px)}. Wie viel von x kauft er im Nutzenmaximum?`, a: x,
        sol: `Lagrange-Ansatz: Nutzen maximieren unter der Budgetgeraden p<sub>x</sub>x + p<sub>y</sub>y = B.<br>1. Λ = x${ex(a)}y${ex(b)} − λ(p<sub>x</sub>x + p<sub>y</sub>y − B)<br>2. Ableitungen gleich 0 und durcheinander teilen ergibt: Grenzrate der Substitution = Preisverhältnis → ${a === 1 ? "" : a}y / ${b === 1 ? "" : b}x = p<sub>x</sub> / p<sub>y</sub> → p<sub>y</sub>y = ${a === b ? "" : F(b, a) + " · "}p<sub>x</sub>x<br>3. In die Budgetgerade: p<sub>x</sub>x + ${a === b ? "" : F(b, a)}p<sub>x</sub>x = B → p<sub>x</sub>x = ${F(a, a + b)} · B<br>Merkregel bei dieser Nutzenfunktion (Cobb-Douglas): Für x wird der Anteil ${a}/(${a} + ${b}) = ${F(a, a + b)} des Budgets ausgegeben.<br>4. Ausgaben für x: ${F(a, a + b)} · ${eur(B)} = ${eur(B * share)}<br>5. Menge: ${eur(B * share)} : ${eur(px)} = <b>${num(x)}</b>` };
    },
    firmL() {
      const k = pick([2, 3, 4, 5, 10]), w = pick([5, 10, 20]), p = 2 * w * k;
      return { t: "num", q: `Eine Firma produziert mit x = √L (L = Arbeitsstunden). Preis p = ${p} €, Lohn w = ${w} € pro Stunde. Wie viele Arbeitsstunden setzt sie im Gewinnmaximum ein?`, a: k * k, unit: "h",
        sol: `Gewinn = Erlös − Kosten: π(L) = ${p} · √L − ${w} · L<br>Regel: Eine Stunde mehr lohnt sich, solange sie mehr einbringt als sie kostet. Optimum: Wert des Grenzprodukts = Lohn.<br>1. Ableiten: π'(L) = ${p} · 1/(2√L) − ${w}<br>2. Gleich 0: ${p} / (2√L) = ${w} → √L = ${p} / (2 · ${w}) = ${k}<br>3. Quadrieren: L = ${k}² = <b>${k * k}</b><br>Produktion dort: x = ${k}, Gewinn = ${p} · ${k} − ${w} · ${k * k} = ${p * k - w * k * k} €` };
    },
    islm() {
      const i = pick([2, 3, 4, 5]), al = pick([50, 100]), be = pick([50, 100, 150]), Y = pick([1000, 1200, 1500]);
      const A = Y + al * i, B = Y - be * i, askY = R(0, 1) === 1;
      return { t: "num", q: `Gütermarkt (IS): Y = ${A} − ${al}i. Geldmarkt (LM): Y = ${B} + ${be}i (i in %). ${askY ? "Wie hoch ist das Einkommen Y" : "Wie hoch ist der Zins i"} im gemeinsamen Gleichgewicht?`, a: askY ? Y : i,
        sol: `IS-Kurve: Kombinationen aus Zins und Einkommen, bei denen der Gütermarkt im Gleichgewicht ist. Höherer Zins → weniger Investitionen → weniger Y (fällt).<br>LM-Kurve: Gleichgewicht auf dem Geldmarkt. Mehr Y → mehr Geldnachfrage → höherer Zins (steigt).<br>Beide Märkte im Gleichgewicht = Schnittpunkt:<br>1. Gleichsetzen: ${A} − ${al}i = ${B} + ${be}i<br>2. ${A - B} = ${al + be}i → i = ${askY ? i : `<b>${i}</b>`} %<br>3. Einsetzen in IS: Y = ${A} − ${al} · ${i} = ${askY ? `<b>${Y}</b>` : Y}<br>Expansive Geldpolitik verschiebt die LM-Kurve nach rechts: Zins sinkt, Einkommen steigt.` + U.chart({ xmax: Y * 1.5, ymax: i * 2.2, xlabel: "Y", ylabel: "i", aria: `IS fällt, LM steigt, Schnittpunkt bei Y ${Y} und i ${i}`, lines: [{ pts: [[Math.max(0, A - al * i * 2.1), i * 2.1], [Math.min(Y * 1.5, A), Math.max(0, (A - Math.min(Y * 1.5, A)) / al)]], cls: "d", label: "IS", at: [Math.min(Y * 1.5, A) * 0.98, Math.max(0, (A - Math.min(Y * 1.5, A)) / al)], dy: -8 }, { pts: [[Math.max(0, B), Math.max(0, -B / be)], [Math.min(Y * 1.5, B + be * i * 2.1), (Math.min(Y * 1.5, B + be * i * 2.1) - B) / be]], cls: "s", label: "LM", dy: 12 }], points: [{ x: Y, y: i, label: "GG" }] }) };
    },
  };

  const units = [
    {
      id: "v1", title: "Grundbegriffe und Haushalte", desc: "Knappheit, Opportunitätskosten, Wirtschaftskreislauf, Nachfrage, Elastizität", exam: true,
      lessons: [
        L("v1-grund", "Was ist VWL? Knappheit und Opportunitätskosten", [
          { h: "VWL und BWL", html: `<p><b>BWL</b> schaut auf ein einzelnes Unternehmen: Wie wirtschaftet es gut?</p><p><b>VWL</b> schaut auf die ganze Wirtschaft: Wie entstehen Preise? Warum gibt es Arbeitslosigkeit und Inflation? Was soll der Staat tun?</p><table class="mini"><tr><td><b>Mikroökonomik</b></td><td>einzelne Haushalte, Firmen und Märkte</td></tr><tr><td><b>Makroökonomik</b></td><td>die Wirtschaft als Ganzes: BIP, Inflation, Arbeitslosigkeit, Geld</td></tr><tr><td><b>Wirtschaftspolitik</b></td><td>Ziele und Mittel des Staates und der Zentralbank</td></tr></table>` },
          { h: "Knappheit und ökonomisches Prinzip", html: `<p>Die Wünsche der Menschen sind unbegrenzt, die Mittel (Zeit, Geld, Rohstoffe, Arbeit) sind <b>knapp</b>. Darum muss man wählen.</p><p class="ex"><b>Maximalprinzip:</b> mit gegebenen Mitteln möglichst viel erreichen<br><b>Minimalprinzip:</b> ein gegebenes Ziel mit möglichst wenig Mitteln erreichen</p><p class="warn">„Mit möglichst wenig Mitteln möglichst viel erreichen“ ist logisch unmöglich. Das ist eine beliebte Klausurfalle.</p>` },
          { h: "Opportunitätskosten", html: `<p>Wer sich für etwas entscheidet, verzichtet auf die <b>beste Alternative</b>. Deren Nutzen sind die Opportunitätskosten.</p><p class="ex">Lernen statt jobben (8 h à 15 €): Opportunitätskosten 120 €.</p><p>Die <b>Transformationskurve</b> zeigt, was eine Volkswirtschaft mit allen Ressourcen höchstens herstellen kann. Mehr vom einen Gut heißt weniger vom anderen.</p>` },
          { h: "Wirtschaftskreislauf", html: `<p>Im einfachsten Modell gibt es Haushalte und Unternehmen:</p><ol><li>Haushalte geben Arbeit, Kapital und Boden (Produktionsfaktoren) an die Unternehmen und bekommen dafür <b>Einkommen</b> (Lohn, Zins, Miete).</li><li>Unternehmen geben Güter an die Haushalte und bekommen dafür <b>Konsumausgaben</b>.</li></ol><p>Geld fließt in die eine Richtung, Güter und Leistungen in die andere. Später kommen Staat, Banken und Ausland dazu.</p>` },
        ], ["oppJob", "oppPPF", "oppJob",
          mc("Welche Formulierung des ökonomischen Prinzips ist logisch unmöglich?", ["Mit minimalen Mitteln einen maximalen Ertrag erzielen", "Mit gegebenen Mitteln einen maximalen Ertrag erzielen", "Einen gegebenen Ertrag mit minimalen Mitteln erzielen"], "Man kann nur eine Größe festhalten und die andere optimieren. Beides gleichzeitig extrem zu machen geht nicht: Mit 0 Mitteln wäre der Ertrag 0."),
          mc("Womit beschäftigt sich die Makroökonomik?", ["Mit gesamtwirtschaftlichen Größen wie BIP, Inflation und Arbeitslosigkeit", "Mit Preisbildung und Wettbewerb auf einzelnen Märkten wie dem Brotmarkt", "Mit den Entscheidungen einzelner Haushalte und Unternehmen über Mengen", "Mit der Planung von Investitionen und Finanzierung großer Unternehmen"], "Makro = das große Ganze. Der einzelne Bäcker wäre Mikroökonomik, die Buchführung BWL."),
          mc("Was fließt im einfachen Wirtschaftskreislauf von den Unternehmen zu den Haushalten?", ["Einkommen (Lohn, Zins, Miete) und Güter", "Arbeitsleistung und Kapital", "Konsumausgaben und Ersparnis", "Faktorleistungen und Steuern"], "Unternehmen zahlen Einkommen für die Produktionsfaktoren und liefern Güter. Haushalte geben Arbeit und zahlen Konsumausgaben."),
          { t: "multi", q: "Welche Aussagen zu Opportunitätskosten stimmen?", opts: ["Sie sind der entgangene Nutzen der besten nicht gewählten Alternative", "Sie fallen nur an, wenn tatsächlich Geld gezahlt wird", "Wer studiert statt zu arbeiten, hat das entgangene Gehalt als Opportunitätskosten", "Sie sind die Summe der Nutzen aller nicht gewählten Alternativen", "Opportunitätskosten stehen in der Gewinn- und Verlustrechnung"], a: [0, 2], sol: "Opportunitätskosten = Nutzen der <b>besten</b> verdrängten Alternative, auch ohne Geldfluss (Zeit, entgangenes Gehalt).<br>Gezählt wird nur die beste Alternative, nicht die Summe aller.<br>Falsch: Sie sind kalkulatorisch, nicht in der Buchhaltung." },
        ]),
        L("v1-nachfrage", "Nachfrage und Budget", [
          { h: "Die Nachfragekurve", html: `<p>Die Nachfrage zeigt, wie viel Käufer bei jedem Preis kaufen wollen. Normalerweise gilt: <b>Preis hoch → Menge runter</b> (Gesetz der Nachfrage).</p><p class="ex">x = 200 − 4p<br>bei p = 10 → x = 160<br>bei p = 50 → x = 0 (Prohibitivpreis)</p>` },
          { h: "Bewegung oder Verschiebung?", html: `<table class="mini"><tr><td><b>Bewegung auf der Kurve</b></td><td>nur der eigene Preis des Guts ändert sich</td></tr><tr><td><b>Verschiebung der Kurve</b></td><td>etwas anderes ändert sich: Einkommen, Preise anderer Güter, Geschmack, Zahl der Käufer</td></tr></table>${U.chart({ xmax: 100, ymax: 60, aria: "Nachfragekurve N1 und nach rechts verschobene Nachfragekurve N2", lines: [{ pts: [[0, 40], [60, 0]], cls: "d", label: "N₁", at: [56, 4], dy: -8 }, { pts: [[0, 55], [85, 0]], cls: "d", dash: true, label: "N₂", at: [80, 5], dy: -8 }], points: [{ x: 30, y: 20, label: "A", guides: false }, { x: 45, y: 25.9, label: "B", guides: false }] })}<p class="muted small">Von A nach B auf N₁ wäre eine Bewegung (anderer Preis). Der Sprung von N₁ zu N₂ ist eine Verschiebung (z. B. mehr Einkommen).</p><p><b>Substitute</b> ersetzen einander (Butter, Margarine): Butter teurer → mehr Margarine.<br><b>Komplemente</b> gehören zusammen (Drucker, Patronen): Patronen teurer → weniger Drucker.<br><b>Normales Gut:</b> mehr Einkommen → mehr Nachfrage. <b>Inferiores Gut:</b> mehr Einkommen → weniger (z. B. billigste Eigenmarke).</p>` },
          { h: "Budgetgerade", html: `<p>Ein Haushalt kann nur ausgeben, was er hat:</p><p class="ex">p<sub>x</sub> · x + p<sub>y</sub> · y = B</p><p>Die Steigung −p<sub>x</sub>/p<sub>y</sub> sagt, auf wie viel y man für ein x mehr verzichten muss. Steigt das Budget, verschiebt sich die Gerade parallel nach außen.</p>` },
          { h: "Nutzen", html: `<p>Haushalte wählen die Kombination, die ihnen den größten <b>Nutzen</b> bringt.</p><p><b>Grenznutzen</b> = zusätzlicher Nutzen der nächsten Einheit. Er nimmt meist ab: Das erste Stück Pizza ist toll, das fünfte weniger (1. Gossensches Gesetz).</p><p>Im Optimum bringt der letzte Euro in jedem Gut gleich viel Nutzen (2. Gossensches Gesetz).</p>` },
        ], ["demandAt", "budget", "demandAt", "budget",
          mc("Der Preis für Kinokarten steigt. Wie zeigt sich das bei der Nachfrage nach Kinokarten?", ["Bewegung entlang der Nachfragekurve", "Verschiebung der Nachfragekurve nach rechts", "Verschiebung der Nachfragekurve nach links", "Gar nicht"], "Ändert sich nur der eigene Preis, bewegt man sich auf der Kurve. Eine Verschiebung entsteht nur durch andere Einflüsse."),
          mc("Druckerpatronen werden deutlich teurer. Was passiert mit der Nachfrage nach Druckern?", ["Die Nachfragekurve verschiebt sich nach links", "Die Nachfragekurve verschiebt sich nach rechts", "Bewegung auf der Nachfragekurve nach oben", "Die Angebotskurve für Drucker verschiebt sich nach links"], "Drucker und Patronen sind Komplemente. Wird eins teurer, sinkt die Nachfrage nach dem anderen bei jedem Preis: Verschiebung nach links."),
          mc("Dein Einkommen steigt und du kaufst weniger von der billigsten Eigenmarke. Was für ein Gut ist sie für dich?", ["Ein inferiores Gut", "Ein normales Gut", "Ein Komplement", "Ein öffentliches Gut"], "Inferior: Bei steigendem Einkommen sinkt die Nachfrage, weil man auf bessere Produkte umsteigt."),
          { t: "multi", q: "Welche Aussagen zum 1. Gossenschen Gesetz stimmen?", opts: ["Der Grenznutzen nimmt mit jeder weiteren Einheit ab", "Der Gesamtnutzen nimmt mit jeder weiteren Einheit ab", "Der Grenznutzen kann nie negativ werden", "Im Haushaltsoptimum ist der Grenznutzen je Euro bei allen Gütern gleich", "Es heißt auch Gesetz vom abnehmenden Grenznutzen"], a: [0, 4], sol: "1. Gossen: <b>abnehmender Grenznutzen</b>; der Gesamtnutzen wächst dabei weiter, solange der Grenznutzen positiv ist.<br>„Grenznutzen je Euro gleich“ ist das <b>2.</b> Gossensche Gesetz.<br>Falsch: Bei Übersättigung kann er negativ werden." },
        ]),
        L("v1-elast", "Preiselastizität", [
          { h: "Was misst die Elastizität?", html: `<p>Wie stark reagiert die Menge, wenn der Preis sich ändert?</p><p class="ex">ε = prozentuale Mengenänderung / prozentuale Preisänderung</p><p>Bei der Nachfrage ist ε meist negativ (Preis hoch, Menge runter). Man schaut oft auf den Betrag:</p><table class="mini"><tr><td>|ε| &gt; 1</td><td><b>elastisch</b>: Menge reagiert stark (z. B. eine Marke unter vielen)</td></tr><tr><td>|ε| &lt; 1</td><td><b>unelastisch</b>: Menge reagiert kaum (Benzin, Medikamente)</td></tr><tr><td>|ε| = 1</td><td>einheitselastisch</td></tr></table>` },
          { h: "Punktelastizität", html: `<p>Für eine Nachfragefunktion x(p):</p><p class="ex">ε = x'(p) · p / x</p><p>Bei einer geraden Nachfragekurve ist ε <b>nicht</b> überall gleich: Bei hohem Preis ist sie elastisch, bei niedrigem unelastisch, genau in der Mitte −1.</p>` },
          { h: "Elastizität und Umsatz", html: `<p>Umsatz = Preis · Menge.</p><ol><li>Elastisch: Preiserhöhung → Umsatz sinkt (die Kunden laufen weg).</li><li>Unelastisch: Preiserhöhung → Umsatz steigt (die Kunden kaufen fast genauso viel).</li></ol>` },
        ], ["elastArc", "elastPoint", "elastRev", "elastArc", "elastRev", "elastPoint",
          mc("Für welches Gut ist die Nachfrage am ehesten unelastisch?", ["Lebenswichtiges Insulin", "Eine Schokoladensorte unter vielen", "Ein bestimmter Urlaubsort", "Eine Kinokarte für einen bestimmten Film"], "Ohne Ersatz und lebenswichtig: Man kauft fast gleich viel, egal wie der Preis ist. Je mehr gute Alternativen es gibt, desto elastischer."),
        ]),
      ],
    },
    {
      id: "v2", title: "Firmen und Markt", desc: "Kosten, Angebot, Marktgleichgewicht, Renten, Staatseingriffe", exam: true,
      lessons: [
        L("v2-kosten", "Kosten und Angebot der Firma", [
          { h: "Kostenbegriffe", html: `<table class="mini"><tr><td><b>Fixkosten</b></td><td>fallen immer an (Miete, Maschinen)</td></tr><tr><td><b>Variable Kosten</b></td><td>hängen von der Menge ab (Material)</td></tr><tr><td><b>Durchschnittskosten</b></td><td>K(x) / x, Kosten pro Stück</td></tr><tr><td><b>Grenzkosten</b></td><td>K'(x), Kosten des nächsten Stücks</td></tr></table><p>Die Durchschnittskosten sind dort am kleinsten, wo die Grenzkostenkurve sie schneidet (Betriebsoptimum).</p>` },
          { h: "Vollständige Konkurrenz", html: `<p>Viele kleine Anbieter, gleiches Produkt, alle kennen alle Preise. Eine einzelne Firma kann den Preis nicht beeinflussen: Sie ist <b>Preisnehmer</b>.</p><p class="ex">Gewinnmaximum: Preis = Grenzkosten</p><p>Darum ist die Grenzkostenkurve (oberhalb der variablen Durchschnittskosten) die <b>Angebotskurve</b> der Firma. Addiert man alle Firmen, erhält man das Marktangebot.</p>` },
        ], ["supplyPC", "dkMin", "marginalCost", "supplyPC", "dkMin",
          mc("Was sind Grenzkosten?", ["Die zusätzlichen Kosten der nächsten produzierten Einheit", "Die gesamten Kosten geteilt durch die produzierte Menge", "Die variablen Kosten geteilt durch die produzierte Menge", "Die Kosten, ab denen sich die Produktion nicht mehr lohnt"], "Grenz… heißt in der VWL immer: für die nächste (zusätzliche) Einheit. Mathematisch die Ableitung."),
          mc("Wann maximiert eine Firma bei vollständiger Konkurrenz ihren Gewinn?", ["Wenn der Preis gleich den Grenzkosten ist", "Wenn die Fixkosten null sind", "Wenn sie möglichst viel produziert", "Wenn der Preis gleich den Fixkosten ist"], "Produziert sie weniger, bringt das nächste Stück mehr (Preis) als es kostet. Produziert sie mehr, kostet es mehr als es bringt."),
        ]),
        L("v2-gleich", "Marktgleichgewicht und Wohlfahrt", [
          { h: "Gleichgewicht", html: `<p>Im <b>Gleichgewicht</b> ist die angebotene Menge gleich der nachgefragten Menge. Der Markt ist „geräumt“.</p><p class="ex">Nachfrage x = 120 − 2p, Angebot x = 4p<br>120 − 2p = 4p → p* = 20, x* = 80</p><p>Liegt der Preis darüber, entsteht ein Angebotsüberschuss, die Preise fallen. Liegt er darunter, entsteht ein Nachfrageüberschuss, die Preise steigen.</p>${U.chart({ xmax: 130, ymax: 66, aria: "Nachfrage x = 120 − 2p fällt, Angebot x = 4p steigt, Gleichgewicht bei x 80 und p 20", lines: [{ pts: [[0, 60], [120, 0]], cls: "d", label: "N", at: [8, 58] }, { pts: [[0, 0], [124, 31]], cls: "s", label: "A", at: [116, 33], dy: -6 }], points: [{ x: 80, y: 20, label: "Gleichgewicht" }] })}` },
          { h: "Konsumenten- und Produzentenrente", html: `<p><b>Konsumentenrente:</b> Zahlungsbereitschaft minus gezahlter Preis, summiert über alle Käufer. Fläche unter der Nachfragekurve und über dem Preis.</p><p><b>Produzentenrente:</b> erhaltener Preis minus Mindestpreis der Verkäufer. Fläche über der Angebotskurve und unter dem Preis.</p><p>Beide zusammen = <b>Wohlfahrt</b>. Bei vollständiger Konkurrenz ist sie im Gleichgewicht am größten.</p>${U.chart({ xmax: 130, ymax: 66, aria: "Konsumentenrente als Dreieck zwischen Nachfrage und Preis 20, Produzentenrente als Dreieck zwischen Preis und Angebot", areas: [{ pts: [[0, 60], [0, 20], [80, 20]], cls: "a1", label: "KR", at: [22, 30] }, { pts: [[0, 0], [0, 20], [80, 20]], cls: "a2", label: "PR", at: [22, 13] }], lines: [{ pts: [[0, 60], [120, 0]], cls: "d", label: "N", at: [100, 10], dy: -8 }, { pts: [[0, 0], [124, 31]], cls: "s", label: "A", at: [116, 33], dy: -6 }], points: [{ x: 80, y: 20 }] })}` },
          { h: "Was verschiebt das Gleichgewicht?", html: `<ol><li>Nachfrage steigt (Kurve nach rechts) → Preis und Menge steigen.</li><li>Angebot steigt (z. B. bessere Technik) → Preis sinkt, Menge steigt.</li><li>Angebot sinkt (Missernte) → Preis steigt, Menge sinkt.</li></ol>` },
        ], ["gleichgewicht", "kRente", "pRente", "gleichgewicht", "kRente",
          mc("Eine Missernte verringert das Angebot an Kaffee. Was passiert im neuen Gleichgewicht?", ["Preis steigt, Menge sinkt", "Preis sinkt, Menge steigt", "Preis und Menge steigen", "Preis steigt, Menge bleibt gleich"], "Die Angebotskurve verschiebt sich nach links. Auf der unveränderten Nachfragekurve heißt das: höherer Preis, kleinere Menge."),
          mc("Der Preis liegt unter dem Gleichgewichtspreis. Was entsteht?", ["Ein Nachfrageüberschuss", "Ein Angebotsüberschuss", "Gleichgewicht", "Inflation"], "Bei zu niedrigem Preis wollen mehr kaufen als verkaufen. Die Knappheit treibt den Preis nach oben."),
        ]),
        L("v2-eingriff", "Staatseingriffe: Höchstpreis, Mindestpreis, Steuer", [
          { h: "Höchst- und Mindestpreise", html: `<p><b>Höchstpreis</b> (unter dem Gleichgewicht): soll Käufer schützen, führt aber zu Nachfrageüberschuss, Warteschlangen und Schwarzmärkten. Beispiel: Mietpreisgrenzen.</p><p><b>Mindestpreis</b> (über dem Gleichgewicht): soll Verkäufer schützen, führt zu Angebotsüberschuss. Beispiel: früher Agrarpreise in der EU („Butterberg“). Der Mindestlohn ist ein Mindestpreis auf dem Arbeitsmarkt.</p><p class="warn">Ein Höchstpreis über p* oder ein Mindestpreis unter p* ist wirkungslos.</p>${U.chart({ xmax: 130, ymax: 66, aria: "Höchstpreis bei 12 unter dem Gleichgewichtspreis 20: Angebot 48, Nachfrage 96, Nachfrageüberschuss", lines: [{ pts: [[0, 60], [120, 0]], cls: "d", label: "N", at: [8, 58] }, { pts: [[0, 0], [124, 31]], cls: "s", label: "A", at: [116, 33], dy: -6 }, { pts: [[48, 12], [96, 12]], cls: "h" }], hlines: [{ y: 12, cls: "h", label: "Höchstpreis" }], points: [{ x: 80, y: 20, label: "GG" }, { x: 48, y: 12, guides: false }, { x: 96, y: 12, guides: false }], vlines: [{ x: 48 }, { x: 96 }] })}<p class="muted small">Zwischen 48 und 96 fehlt Ware: Nachfrageüberschuss.</p>` },
          { h: "Mengensteuer", html: `<p>Der Staat verlangt einen festen Betrag pro Stück. Die Angebotskurve verschiebt sich um die Steuer nach oben.</p><ol><li>Käufer zahlen mehr, Verkäufer bekommen weniger.</li><li>Die gehandelte Menge sinkt.</li><li>Es entsteht ein <b>Wohlfahrtsverlust</b> (Geschäfte, die sich ohne Steuer gelohnt hätten, finden nicht statt).</li></ol><p>Wer die Steuer wirklich trägt (Steuerinzidenz), hängt nicht davon ab, wer sie überweist, sondern von den Elastizitäten: Die unelastischere Seite trägt mehr.</p>` },
        ], ["hoechst", "steuer", "hoechst", "steuer",
          mc("Der Staat legt einen Höchstpreis für Mieten fest, der unter dem Gleichgewichtspreis liegt. Was ist die typische Folge?", ["Mehr Wohnungssuchende als angebotene Wohnungen", "Mehr angebotene Wohnungen als Wohnungssuchende", "Die Mieten steigen auf den Gleichgewichtspreis", "Angebot und Nachfrage bleiben unverändert"], "Zum niedrigeren Preis wollen mehr Menschen mieten, aber weniger Vermieter anbieten: Nachfrageüberschuss."),
          mc("Wer trägt eine Mengensteuer wirtschaftlich zum größeren Teil?", ["Die Marktseite, die weniger elastisch reagiert", "Die Verkäufer, weil sie die Steuer abführen", "Die Marktseite, die elastischer reagiert", "Käufer und Verkäufer je zur Hälfte"], "Wer schlecht ausweichen kann (unelastisch), muss mehr von der Steuer schlucken. Wer sie formal abführt, spielt dafür keine Rolle."),
        ]),
      ],
    },
    {
      id: "v3", title: "Marktformen und Marktversagen", desc: "Monopol, Oligopol, externe Effekte, öffentliche Güter, Informationsprobleme", exam: true,
      lessons: [
        L("v3-monopol", "Marktformen und Monopol", [
          { h: "Marktformen", html: `<table class="mini"><tr><td></td><td><b>wenige Nachfrager</b></td><td><b>viele Nachfrager</b></td></tr><tr><td><b>ein Anbieter</b></td><td>beschränktes Monopol</td><td><b>Monopol</b></td></tr><tr><td><b>wenige Anbieter</b></td><td>bilaterales Oligopol</td><td><b>Oligopol</b></td></tr><tr><td><b>viele Anbieter</b></td><td>Oligopson</td><td><b>Polypol</b> (Konkurrenz)</td></tr></table><p>Ein Anbieter, ein Nachfrager heißt bilaterales Monopol. Beispiele: Polypol = Wochenmarkt, Oligopol = Tankstellen, Monopol = früher die Bahn auf der Schiene.</p>` },
          { h: "Der Monopolist", html: `<p>Der Monopolist ist <b>Preissetzer</b>. Will er mehr verkaufen, muss er den Preis für alle Stück senken. Darum ist sein <b>Grenzerlös</b> kleiner als der Preis.</p><p class="ex">Gewinnmaximum: Grenzerlös = Grenzkosten<br>Bei p = a − bx ist der Grenzerlös a − 2bx.</p><p>Ergebnis im Vergleich zur Konkurrenz: <b>weniger Menge, höherer Preis</b>, Wohlfahrtsverlust. Darum gibt es Kartellämter.</p>${U.chart({ xmax: 105, ymax: 108, aria: "Monopol: Nachfrage p = 100 − x, Grenzerlös 100 − 2x, Grenzkosten 20. Cournot-Punkt bei x 40, p 60; Konkurrenz läge bei x 80, p 20", lines: [{ pts: [[0, 100], [100, 0]], cls: "d", label: "N", at: [88, 12] }, { pts: [[0, 100], [50, 0]], cls: "k", label: "GE", at: [46, 14] }], hlines: [{ y: 20, cls: "m", label: "GK" }], points: [{ x: 40, y: 60, label: "Monopol" }, { x: 80, y: 20, guides: false }] })}` },
        ], ["monopol", "monopol", "monopol",
          mc("Tankstellen in Deutschland sind ein Beispiel für welche Marktform?", ["Oligopol", "Monopol", "Polypol", "Bilaterales Monopol"], "Wenige große Anbieter, viele Kunden. Typisch: Die Anbieter beobachten sich gegenseitig genau."),
          mc("Warum ist beim Monopolisten der Grenzerlös kleiner als der Preis?", ["Für mehr Absatz muss er den Preis für alle Einheiten senken", "Seine Grenzkosten steigen mit jeder weiteren Einheit", "Er muss für jede weitere Einheit Steuern abführen", "Der Grenzerlös ist beim Monopolisten gleich dem Preis"], "Das zusätzliche Stück bringt den Preis, aber alle anderen Stücke werden etwas billiger. Unterm Strich bleibt weniger als der Preis."),
          mc("Wie unterscheidet sich das Monopol vom Polypol (vollständige Konkurrenz)?", ["Kleinere Menge und höherer Preis", "Größere Menge und niedrigerer Preis", "Gleiche Menge, gleicher Preis", "Höhere Menge und höherer Preis"], "Der Monopolist verknappt das Angebot, um einen höheren Preis zu erzielen. Das kostet Wohlfahrt."),
        ]),
        L("v3-versagen", "Marktversagen", [
          { h: "Wann funktioniert der Markt nicht?", html: `<p>Der Markt führt nur unter bestimmten Bedingungen zum besten Ergebnis. Typische Fälle von <b>Marktversagen</b>:</p><ol><li><b>Marktmacht</b> (Monopol, Kartell)</li><li><b>Externe Effekte</b></li><li><b>Öffentliche Güter</b></li><li><b>Informationsasymmetrien</b></li></ol>` },
          { h: "Externe Effekte", html: `<p>Kosten oder Nutzen, die bei Unbeteiligten anfallen und nicht im Preis stecken.</p><p><b>Negativ:</b> Abgase einer Fabrik schaden den Anwohnern. Es wird <b>zu viel</b> produziert.<br><b>Positiv:</b> Impfungen schützen auch andere. Es wird <b>zu wenig</b> davon gekauft.</p><p>Lösungen: Steuer auf den Schaden (Pigou-Steuer), CO₂-Zertifikate, Verbote, Subventionen bei positiven Effekten.</p>` },
          { h: "Öffentliche Güter", html: `<table class="mini"><tr><td></td><td><b>rivalisierend</b></td><td><b>nicht rivalisierend</b></td></tr><tr><td><b>ausschließbar</b></td><td>privates Gut (Brötchen)</td><td>Klubgut (Streaming-Abo)</td></tr><tr><td><b>nicht ausschließbar</b></td><td>Allmendegut (Fischbestand)</td><td><b>öffentliches Gut</b> (Deich, Landesverteidigung)</td></tr></table><p>Problem: <b>Trittbrettfahrer</b>. Jeder profitiert, auch wer nicht zahlt. Darum stellt oft der Staat diese Güter bereit.</p>` },
          { h: "Informationsasymmetrie", html: `<p>Eine Seite weiß mehr als die andere.</p><p><b>Adverse Selektion:</b> vor dem Vertrag. Beispiel Gebrauchtwagen: Käufer erkennen schlechte Autos nicht und zahlen nur einen Durchschnittspreis, gute Autos verschwinden vom Markt.<br><b>Moral Hazard:</b> nach dem Vertrag. Beispiel: Wer vollkaskoversichert ist, fährt vielleicht weniger vorsichtig.</p>` },
        ], [
          mc("Eine Fabrik verschmutzt einen Fluss, die Fischer flussabwärts fangen weniger. Was liegt vor?", ["Ein negativer externer Effekt", "Ein öffentliches Gut", "Ein natürliches Monopol", "Asymmetrische Information"], "Die Kosten (weniger Fische) tragen Unbeteiligte, im Preis der Fabrikprodukte stecken sie nicht."),
          { t: "multi", q: "Welche Güter sind (annähernd) reine öffentliche Güter?", opts: ["Landesverteidigung", "Ein Streaming-Abo", "Ein Deich zum Hochwasserschutz", "Ein Stück Brot", "Eine überfüllte Autobahn zur Hauptverkehrszeit"], a: [0, 2], sol: "Reine öffentliche Güter sind <b>nicht rivalisierend und nicht ausschließbar</b>: Verteidigung, Deich.<br>Streaming ist ausschließbar (Clubgut), Brot ist privat, eine überfüllte Autobahn ist rivalisierend (Allmendegut)." },
          mc("Ein Streaming-Abo ist welche Art Gut?", ["Klubgut", "Öffentliches Gut", "Allmendegut", "Inferiores Gut"], "Ausschließbar (ohne Abo kein Zugang), aber nicht rivalisierend (dein Schauen nimmt mir nichts weg)."),
          mc("Nach Abschluss einer Vollkaskoversicherung fährt jemand riskanter. Wie heißt das?", ["Moral Hazard", "Adverse Selektion", "Trittbrettfahren", "Preisdiskriminierung"], "Das Verhalten ändert sich nach dem Vertrag, weil das Risiko jetzt jemand anderes trägt."),
          mc("Was ist das Trittbrettfahrerproblem?", ["Man nutzt ein Gut, ohne zu zahlen, weil man nicht ausgeschlossen werden kann", "Ein Gut wird übernutzt, weil jeder nur an den eigenen Vorteil denkt", "Eine Seite nutzt ihren Informationsvorsprung nach Vertragsschluss aus", "Anbieter mit schlechter Qualität verdrängen die guten vom Markt"], "Bei öffentlichen Gütern lohnt es sich für jeden Einzelnen, nicht zu zahlen. Am Ende wird das Gut privat kaum bereitgestellt."),
          multi("Welche Maßnahmen können einen negativen externen Effekt (z. B. Emissionen) verringern?", ["Eine Pigou-Steuer auf die Schadstoffmenge", "Handelbare Emissionszertifikate", "Grenzwerte und Auflagen", "Eine Subvention je produzierter Einheit für den Verursacher", "Eine Preisobergrenze für das Produkt"], [0, 1, 2], "Ziel ist, die externen Kosten beim Verursacher <b>einzupreisen</b> oder die Menge zu begrenzen: Steuer, Zertifikate, Auflagen.<br>Eine Mengensubvention erhöht die Produktion und damit den Schaden; ein Höchstpreis senkt den Preis und kann die Nachfrage steigern."),
        ]),
      ],
    },
    {
      id: "v4", title: "Makroökonomik: messen", desc: "BIP, Wachstum, Inflation, Realzins, Arbeitslosigkeit, Konjunktur", exam: true,
      lessons: [
        L("v4-bip", "Bruttoinlandsprodukt und Wachstum", [
          { h: "Was ist das BIP?", html: `<p>Das <b>Bruttoinlandsprodukt</b> ist der Wert aller Waren und Dienstleistungen, die in einem Jahr <b>im Inland</b> für den Endverbrauch hergestellt werden.</p><p>Vorleistungen (Mehl für den Bäcker) zählen nicht extra, sonst würde doppelt gezählt.</p><p class="ex">Verwendungsrechnung:<br>BIP = C + I + G + (X − M)<br>Konsum + Investitionen + Staatsausgaben + Exporte − Importe</p>` },
          { h: "Nominal und real", html: `<p><b>Nominales BIP:</b> zu aktuellen Preisen. Steigt auch, wenn nur die Preise steigen.<br><b>Reales BIP:</b> zu Preisen eines Basisjahres. Zeigt, ob wirklich mehr produziert wurde.</p><p class="ex">Reales BIP = nominales BIP / Deflator · 100</p><p><b>Wirtschaftswachstum</b> = Veränderung des realen BIP in %.</p>` },
          { h: "Grenzen des BIP", html: `<p>Das BIP misst keinen Wohlstand im umfassenden Sinn. Es fehlen zum Beispiel Hausarbeit, Ehrenamt, Schwarzarbeit, Umweltschäden und die Verteilung der Einkommen.</p>` },
        ], ["bipVerw", "bipReal", "wachstum", "bipVerw", "bipReal", "wachstum",
          mc("Warum werden Vorleistungen nicht ins BIP gerechnet?", ["Sie stecken schon im Wert der Endprodukte, sonst würde doppelt gezählt", "Sie werden oft im Ausland hergestellt und zählen deshalb nicht", "Sie werden erst ins BIP gerechnet, wenn sie bezahlt sind", "Sie gehören zu den Abschreibungen und nicht zur Wertschöpfung"], "Das Mehl ist im Preis des Brotes enthalten. Zählte man beides, wäre das Mehl zweimal drin."),
          mc("Das nominale BIP steigt um 5 %, die Preise steigen um 5 %. Was gilt für das reale BIP?", ["Es bleibt ungefähr gleich", "Es steigt um 5 %", "Es steigt um 10 %", "Es sinkt um 5 %"], "Das ganze nominale Wachstum kommt aus höheren Preisen. Real wurde nicht mehr produziert."),
        ]),
        L("v4-inflation", "Inflation und Realzins", [
          { h: "Inflation", html: `<p><b>Inflation</b> = anhaltender Anstieg des allgemeinen Preisniveaus. Gemessen wird sie in Deutschland mit dem <b>Verbraucherpreisindex (VPI)</b>: ein Warenkorb typischer Käufe, dessen Preis regelmäßig neu erhoben wird.</p><p class="ex">Inflationsrate = (Index neu − Index alt) / Index alt · 100</p><p><b>Deflation</b> = sinkendes Preisniveau, gefährlich, weil Menschen Käufe aufschieben.</p>` },
          { h: "Kaufkraft und Realzins", html: `<p>Bei Inflation kauft man mit demselben Geld weniger: Kaufkraft = Betrag / (1 + π).</p><p class="ex">Realzins ≈ Nominalzins − Inflationsrate</p><p>Wer 2 % Zinsen bekommt bei 3 % Inflation, verliert real etwa 1 % Kaufkraft pro Jahr.</p>` },
          { h: "Ursachen", html: `<ol><li><b>Nachfragesog:</b> Die Gesamtnachfrage wächst schneller als das Angebot.</li><li><b>Kostendruck:</b> Energie, Rohstoffe oder Löhne werden teurer.</li><li><b>Geldmenge:</b> Wächst sie dauerhaft schneller als die Wirtschaft, steigen die Preise (Quantitätstheorie).</li></ol>` },
        ], ["inflation", "realzins", "kaufkraft", "inflation", "realzins", "kaufkraft",
          mc("Wer verliert typischerweise bei unerwartet hoher Inflation?", ["Sparer und Gläubiger mit festem Zins", "Schuldner mit festem Zins", "Unternehmen mit hohen Krediten", "Der Staat als großer Schuldner"], "Das zurückgezahlte Geld ist weniger wert. Schuldner profitieren, weil ihre Schulden real kleiner werden."),
          mc("Die Ölpreise steigen stark und verteuern fast alle Produkte. Welche Art Inflation ist das?", ["Kostendruckinflation", "Nachfragesoginflation", "Deflation", "Stagnation"], "Die Ursache liegt auf der Kostenseite der Unternehmen, nicht bei einer zu hohen Nachfrage."),
        ]),
        L("v4-arbeit", "Arbeitslosigkeit und Konjunktur", [
          { h: "Arbeitslosenquote", html: `<p class="ex">Arbeitslosenquote = Arbeitslose / Erwerbspersonen · 100<br>Erwerbspersonen = Erwerbstätige + Arbeitslose</p><table class="mini"><tr><td><b>friktionell</b></td><td>kurz zwischen zwei Jobs</td></tr><tr><td><b>saisonal</b></td><td>abhängig von der Jahreszeit (Bau im Winter)</td></tr><tr><td><b>konjunkturell</b></td><td>wegen schwacher Gesamtnachfrage</td></tr><tr><td><b>strukturell</b></td><td>Qualifikation oder Region passt nicht zu den offenen Stellen</td></tr></table>` },
          { h: "Konjunkturzyklus", html: `<p>Die Wirtschaft wächst nicht gleichmäßig, sondern in Wellen:</p><ol><li><b>Aufschwung</b> (Expansion): Produktion und Beschäftigung steigen</li><li><b>Hochkonjunktur</b> (Boom): Kapazitäten ausgelastet, Preise steigen</li><li><b>Abschwung</b> (Rezession): Produktion und Nachfrage sinken</li><li><b>Tiefpunkt</b> (Depression): hohe Arbeitslosigkeit, danach Erholung</li></ol><p>Frühindikatoren wie Auftragseingänge oder der ifo-Geschäftsklimaindex zeigen Wendepunkte früh an.</p>${U.chart({ xmax: 100, ymax: 100, xlabel: "Zeit", ylabel: "BIP", aria: "Konjunkturzyklus: Wellenlinie um einen steigenden Trend mit Aufschwung, Boom, Abschwung und Tiefpunkt", lines: [{ pts: Array.from({ length: 41 }, (_, k) => [k * 2.5, 30 + k * 1.1 + 16 * Math.sin((k / 40) * 2 * Math.PI * 1.25)]), cls: "d" }, { pts: [[0, 30], [100, 74]], cls: "m", dash: true, label: "Trend", at: [4, 31.8], dy: 16 }], points: [{ x: 20, y: 54.8, label: "Boom", guides: false }, { x: 60, y: 40.4, label: "Tiefpunkt", guides: false }, { x: 100, y: 90, guides: false }] })}` },
        ], ["alq", "alq", "alq",
          mc("Ein Bauarbeiter ist jedes Jahr im Januar und Februar arbeitslos. Welche Art Arbeitslosigkeit ist das?", ["Saisonale", "Strukturelle", "Friktionelle", "Konjunkturelle"], "Sie hängt an der Jahreszeit und kehrt regelmäßig wieder."),
          mc("In einer Region schließen Kohlekraftwerke, die Beschäftigten finden keine passenden Stellen. Welche Art Arbeitslosigkeit ist das?", ["Strukturelle", "Saisonale", "Friktionelle", "Konjunkturelle"], "Der Wandel der Wirtschaftsstruktur passt nicht zu Qualifikation oder Ort der Arbeitslosen. Hilfe: Umschulung, Mobilität."),
          mc("Welche Phase ist durch ausgelastete Kapazitäten und steigende Preise gekennzeichnet?", ["Hochkonjunktur (Boom)", "Tiefpunkt (Depression)", "Abschwung", "Keine"], "Im Boom ist die Nachfrage hoch, die Firmen produzieren am Limit, die Preise ziehen an."),
          mc("Wer gehört zu den Erwerbspersonen?", ["Erwerbstätige und Arbeitslose", "Nur die Erwerbstätigen", "Die Bevölkerung im erwerbsfähigen Alter (15–64)", "Erwerbstätige und Nichterwerbspersonen"], "Erwerbspersonen = alle, die arbeiten oder Arbeit suchen. Diese Zahl steht im Nenner der Arbeitslosenquote."),
        ]),
      ],
    },
    {
      id: "v5", title: "Makroökonomik: Geld und Modelle", desc: "Geld, Geldschöpfung, Quantitätstheorie, Keynes-Modell, gesamtwirtschaftliches Angebot und Nachfrage", exam: true,
      lessons: [
        L("v5-geld", "Geld und Geldschöpfung", [
          { h: "Funktionen des Geldes", html: `<ol><li><b>Tauschmittel:</b> Man muss nicht Ware gegen Ware tauschen.</li><li><b>Recheneinheit:</b> Alle Preise in einer Einheit, leicht vergleichbar.</li><li><b>Wertaufbewahrung:</b> Man kann Kaufkraft in die Zukunft mitnehmen (Inflation schwächt das).</li></ol>` },
          { h: "Geldmengen", html: `<p><b>Zentralbankgeld:</b> Bargeld und Guthaben der Banken bei der Zentralbank.<br><b>Buchgeld:</b> Guthaben auf Girokonten. Der größte Teil des Geldes.</p><p>Die EZB unterscheidet M1 (Bargeld + täglich fällige Einlagen), M2 (+ kurzfristige Spareinlagen) und M3 (+ weitere kurzfristige Anlagen).</p>` },
          { h: "Geldschöpfung der Banken", html: `<p>Wenn eine Bank einen Kredit vergibt, schreibt sie dem Kunden Buchgeld gut. Es entsteht neues Geld.</p><p>Im Lehrbuchmodell begrenzt der <b>Mindestreservesatz</b> r die Geldschöpfung:</p><p class="ex">maximales Buchgeld = Einlage · 1/r</p><p>In der Wirklichkeit spielen Kreditnachfrage, Bargeldhaltung und Eigenkapitalregeln eine größere Rolle.</p>` },
        ], ["geldMult", "geldMult",
          mc("Welche Geldfunktion leidet am stärksten unter hoher Inflation?", ["Wertaufbewahrung", "Recheneinheit", "Tauschmittel", "Keine"], "Wer Geld aufbewahrt, kann später weniger dafür kaufen. Bei sehr hoher Inflation leiden irgendwann auch die anderen Funktionen."),
          mc("Was passiert, wenn eine Geschäftsbank einen Kredit vergibt?", ["Es entsteht neues Buchgeld", "Die Bank verleiht Einlagen anderer Kunden 1:1 weiter", "Die Zentralbank gibt dafür neues Bargeld aus", "Die Geldmenge bleibt gleich, weil Kredit und Schuld sich aufheben"], "Die Bank schreibt den Betrag auf dem Konto des Kunden gut. Dieses Guthaben ist neues Geld (Buchgeld)."),
          mc("Welche Aussage stimmt zum Bargeld?", ["Nur das Eurosystem darf im Euroraum Banknoten ausgeben", "Geschäftsbanken dürfen in Höhe ihrer Einlagen Banknoten ausgeben", "Bargeld ist der größte Teil der Geldmenge M1", "Bargeld zählt nicht zur Geldmenge, nur Buchgeld"], "Banknoten gibt das Eurosystem aus. Der weitaus größte Teil der Geldmenge ist aber Buchgeld."),
        ]),
        L("v5-quant", "Quantitätstheorie", [
          { h: "Die Quantitätsgleichung", html: `<p class="ex">M · V = P · Y</p><table class="mini"><tr><td>M</td><td>Geldmenge</td></tr><tr><td>V</td><td>Umlaufgeschwindigkeit (wie oft ein Euro im Jahr ausgegeben wird)</td></tr><tr><td>P</td><td>Preisniveau</td></tr><tr><td>Y</td><td>reales BIP</td></tr></table><p>Die Gleichung selbst stimmt immer (Definition). Zur <b>Theorie</b> wird sie mit der Annahme: V und Y ändern sich langfristig kaum durch die Geldmenge.</p>` },
          { h: "In Wachstumsraten", html: `<p class="ex">Inflation ≈ Wachstum M + Wachstum V − Wachstum Y</p><p>Folgerung: Wächst die Geldmenge dauerhaft schneller als die Wirtschaft, entsteht Inflation. Kurzfristig gilt das oft nicht so streng.</p>` },
        ], ["quantity", "quantGrowth", "quantity", "quantGrowth"]),
        L("v5-keynes", "Keynes-Modell und Multiplikator", [
          { h: "Die Grundidee", html: `<p>Nach Keynes bestimmt kurzfristig die <b>Nachfrage</b> die Produktion. Wenn zu wenig gekauft wird, produzieren die Firmen weniger und entlassen. Das kann eine Krise verstärken.</p><p class="ex">Konsumfunktion: C = C₀ + c · Y<br>C₀ = autonomer Konsum (auch ohne Einkommen)<br>c = marginale Konsumquote (Anteil eines zusätzlichen Euros, der ausgegeben wird)</p>` },
          { h: "Gleichgewicht und Multiplikator", html: `<p class="ex">Y = C + I + G → Y = (C₀ + I + G) / (1 − c)</p><p>Der <b>Multiplikator</b> 1/(1 − c) zeigt: Eine zusätzliche Ausgabe des Staates erhöht das Einkommen um ein Vielfaches, weil jede Ausgabe wieder Einkommen für andere ist.</p><p class="ex">c = 0,8 → Multiplikator 5<br>G + 10 Mrd. → Y + 50 Mrd.</p>` },
          { h: "Gesamtwirtschaftliche Nachfrage und Angebot", html: `<p><b>Gesamtwirtschaftliche Nachfrage (AD):</b> Bei höherem Preisniveau wird insgesamt weniger nachgefragt (fallende Kurve).<br><b>Gesamtwirtschaftliches Angebot (AS):</b> Kurzfristig steigend, langfristig nahe der Vollauslastung senkrecht.</p><ol><li>Nachfrage steigt → mehr Produktion und höhere Preise (kurzfristig)</li><li>Angebotsschock (z. B. Energie teurer) → weniger Produktion <b>und</b> höhere Preise (Stagflation)</li></ol>` },
        ], ["keynesMult", "keynesY", "keynesMult", "keynesY",
          mc("Die marginale Konsumquote steigt. Was passiert mit dem Multiplikator?", ["Er wird größer", "Er wird kleiner", "Er bleibt gleich", "Er wird negativ"], "Multiplikator = 1/(1 − c). Wird c größer, wird der Nenner kleiner und der Bruch größer: Mehr von jedem Euro wird wieder ausgegeben."),
          { t: "multi", q: "Welche Aussagen zur Stagflation stimmen?", opts: ["Die Wirtschaft stagniert oder schrumpft", "Die Inflation ist gleichzeitig hoch", "Ein starker Anstieg der Energiepreise kann sie auslösen", "Sie ist mit einer Zinssenkung allein einfach zu beheben", "In den 1970er-Jahren gab es sie nach den Ölkrisen"], a: [0, 1, 2, 4], sol: "Stagflation = <b>Stagnation + Inflation</b>, oft durch Angebotsschocks wie die Ölkrisen der 1970er.<br>Sie ist schwer zu bekämpfen: Zinssenkungen stützen die Wirtschaft, heizen aber die Inflation an." },
        ]),
      ],
    },
    {
      id: "v6", title: "Wirtschaftspolitik", desc: "Ziele, Zielkonflikte, Geldpolitik der EZB, Fiskalpolitik", exam: true,
      lessons: [
        L("v6-ziele", "Ziele der Wirtschaftspolitik", [
          { h: "Das magische Viereck", html: `<p>Das Stabilitäts- und Wachstumsgesetz von 1967 nennt vier Ziele, die gleichzeitig angestrebt werden sollen:</p><ol><li>Stabilität des Preisniveaus</li><li>hoher Beschäftigungsstand</li><li>außenwirtschaftliches Gleichgewicht</li><li>stetiges und angemessenes Wirtschaftswachstum</li></ol><p>„Magisch“, weil man selten alle vier zugleich erreicht. Oft werden weitere Ziele ergänzt (Umweltschutz, gerechte Verteilung) zum magischen Sechseck.</p>` },
          { h: "Zielkonflikte und Zielharmonie", html: `<p><b>Zielkonflikt:</b> Ein Ziel zu fördern schadet einem anderen. Klassiker: Phillips-Kurve, kurzfristig weniger Arbeitslosigkeit gegen mehr Inflation.</p><p><b>Zielharmonie:</b> Ein Ziel fördert ein anderes. Mehr Wachstum schafft meist auch Beschäftigung.</p>` },
          { h: "Wer macht was?", html: `<table class="mini"><tr><td><b>Geldpolitik</b></td><td>Europäische Zentralbank (unabhängig), Hauptziel Preisstabilität</td></tr><tr><td><b>Fiskalpolitik</b></td><td>Staat: Steuern und Ausgaben</td></tr><tr><td><b>Ordnungspolitik</b></td><td>Regeln für den Markt: Wettbewerbsrecht, Eigentum, Verträge</td></tr></table>` },
        ], [
          multi("Welche Ziele gehören zum magischen Viereck (Stabilitätsgesetz 1967)?", ["Stabilität des Preisniveaus", "Hoher Beschäftigungsstand", "Außenwirtschaftliches Gleichgewicht", "Stetiges und angemessenes Wachstum", "Gerechte Einkommensverteilung"], [0, 1, 2, 3], "Das Stabilitätsgesetz nennt genau diese <b>vier</b> Ziele.<br>Gerechte Einkommensverteilung (und Umweltschutz) kommen erst beim erweiterten „magischen Sechseck“ dazu."),
          mc("Was beschreibt die (ursprüngliche) Phillips-Kurve?", ["Niedrige Arbeitslosigkeit geht mit höherer Inflation einher", "Niedrige Arbeitslosigkeit geht mit niedriger Inflation einher", "Höheres Wachstum geht mit niedrigerer Arbeitslosigkeit einher", "Höhere Steuern führen zu niedrigeren Steuereinnahmen"], "Kurzfristig gingen niedrige Arbeitslosigkeit und höhere Inflation oft zusammen. Langfristig hält dieser Zusammenhang meist nicht."),
          mc("Warum heißt das Viereck „magisch“?", ["Weil die Ziele selten alle gleichzeitig erreichbar sind", "Weil die Ziele sich gegenseitig verstärken", "Weil die Ziele gesetzlich nicht festgelegt sind", "Weil nur die Zentralbank sie steuern kann"], "Zielkonflikte machen es schwer, alle vier Ziele auf einmal zu erfüllen."),
        ]),
        L("v6-geldpol", "Geldpolitik der EZB", [
          { h: "Auftrag", html: `<p>Vorrangiges Ziel der EZB ist laut EU-Vertrag die <b>Preisstabilität</b>. Seit ihrer Strategieüberprüfung 2021 strebt sie eine Inflationsrate von <b>2 % auf mittlere Sicht</b> an (symmetrisch: zu niedrige Inflation ist genauso unerwünscht wie zu hohe).</p><p>Die EZB ist politisch unabhängig. Regierungen dürfen ihr keine Weisungen geben.</p>` },
          { h: "Instrumente", html: `<ol><li><b>Leitzinsen:</b> Zu diesen Zinsen leihen sich Banken Geld bei der Zentralbank oder legen es dort an.</li><li><b>Offenmarktgeschäfte:</b> Kauf oder Verkauf von Wertpapieren.</li><li><b>Mindestreserve:</b> Pflichtguthaben der Banken bei der Zentralbank.</li></ol>` },
          { h: "Wirkung (Transmission)", html: `<p class="ex">Leitzins rauf → Kredite teurer → weniger Investitionen und Konsum → weniger Nachfrage → Inflation sinkt</p><p><b>Restriktiv</b> = bremsen (gegen Inflation). <b>Expansiv</b> = anschieben (in Krisen). Die Wirkung kommt mit Verzögerung, oft erst nach ein bis zwei Jahren.</p>` },
        ], [
          mc("Die Inflation im Euroraum ist deutlich über dem Ziel. Was tut die EZB typischerweise?", ["Sie erhöht die Leitzinsen", "Sie senkt die Leitzinsen", "Sie senkt die Steuern", "Sie erhöht die Staatsausgaben"], "Höhere Zinsen machen Kredite teurer und bremsen die Nachfrage. Steuern und Staatsausgaben sind Fiskalpolitik, dafür ist die EZB nicht zuständig."),
          mc("Welches Inflationsziel verfolgt die EZB seit 2021?", ["2 % auf mittlere Sicht, symmetrisch", "Unter, aber nahe 2 %", "Genau 2 % in jedem Jahr", "Zwischen 1 % und 3 %"], "Seit der Strategieüberprüfung 2021: 2 % mittelfristig. Abweichungen nach oben und unten gelten als gleich unerwünscht."),
          { t: "multi", q: "Welche Aussagen zur EZB stimmen?", opts: ["Ihr vorrangiges Ziel ist die Preisstabilität", "Ihr Inflationsziel liegt seit 2021 bei 2 % auf mittlere Sicht, symmetrisch", "Sie legt die Steuersätze der Euro-Länder fest", "Der Leitzins ist ihr wichtigstes geldpolitisches Instrument", "Sie ist an Weisungen der nationalen Regierungen gebunden"], a: [0, 1, 3], sol: "Vorrangig <b>Preisstabilität</b> (EU-Vertrag), Ziel 2 % mittelfristig symmetrisch, wichtigstes Instrument sind die Leitzinsen.<br>Steuern sind Fiskalpolitik der Staaten, und die EZB ist unabhängig." },
          mc("Was bedeutet „expansive Geldpolitik“?", ["Niedrigere Zinsen und mehr Liquidität, um die Wirtschaft anzukurbeln", "Höhere Zinsen und weniger Liquidität, um Inflation zu bremsen", "Mehr Staatsausgaben und Steuersenkungen, um Nachfrage zu schaffen", "Ein fester Wechselkurs, um Exporte zu fördern"], "Expansiv = ausweiten. Die Zentralbank macht Geld billiger, damit mehr investiert und konsumiert wird."),
        ]),
        L("v6-fiskal", "Fiskalpolitik und Staatsfinanzen", [
          { h: "Antizyklische Fiskalpolitik", html: `<p>Nach Keynes soll der Staat <b>gegen</b> den Konjunkturzyklus handeln:</p><ol><li>In der Krise: mehr ausgeben, Steuern senken (Defizit in Kauf nehmen)</li><li>Im Boom: sparen, Schulden zurückzahlen</li></ol><p><b>Automatische Stabilisatoren</b> wirken ohne Beschluss: In der Krise steigen Arbeitslosengeld-Ausgaben und die Steuereinnahmen sinken, das stützt die Nachfrage.</p>` },
          { h: "Angebots- oder Nachfragepolitik?", html: `<table class="mini"><tr><td><b>Nachfragepolitik</b> (Keynes)</td><td>Staat stützt die Nachfrage kurzfristig</td></tr><tr><td><b>Angebotspolitik</b> (Monetarismus, Neoklassik)</td><td>bessere Bedingungen für Unternehmen: weniger Bürokratie, Steuern, mehr Flexibilität; Geldmenge stetig wachsen lassen</td></tr></table><p>Probleme der Fiskalpolitik: Zeitverzögerungen, hohe Staatsverschuldung, <b>Crowding-out</b> (Staatskredite erhöhen die Zinsen und verdrängen private Investitionen).</p>` },
          { h: "Schuldenregeln", html: `<p>In Deutschland begrenzt die <b>Schuldenbremse</b> im Grundgesetz die Neuverschuldung, mit Ausnahmen für Krisen und (seit 2025) für bestimmte Ausgaben. In der EU gibt es zusätzlich Fiskalregeln für Defizit und Schuldenstand.</p><p class="muted small">Die genauen Regeln ändern sich. Für die Klausur zählt der Stand in deinen Studienheften.</p>` },
        ], [
          mc("Die Wirtschaft steckt in einer Rezession. Was wäre antizyklische Fiskalpolitik?", ["Staatsausgaben erhöhen oder Steuern senken", "Staatsausgaben kürzen", "Leitzins erhöhen", "Steuern erhöhen, um Schulden abzubauen"], "Antizyklisch = gegen den Zyklus. In der Krise stützt der Staat die Nachfrage. Der Leitzins ist Sache der Zentralbank."),
          mc("Was ist ein automatischer Stabilisator?", ["Arbeitslosengeld, dessen Ausgaben in der Krise von selbst steigen", "Ein Konjunkturpaket, das der Bundestag in der Krise beschließt", "Eine Leitzinssenkung der EZB in der Krise", "Eine Schuldenbremse, die Ausgaben in der Krise begrenzt"], "Er wirkt ohne neuen Beschluss: In der Krise zahlt der Staat automatisch mehr aus und nimmt weniger Steuern ein."),
          { t: "multi", q: "Welche Aussagen zum Crowding-out stimmen?", opts: ["Staatliche Kreditaufnahme kann die Zinsen erhöhen", "Höhere Zinsen können private Investitionen verdrängen", "Im IS-LM-Modell verstärkt es die Wirkung expansiver Fiskalpolitik", "In einer Liquiditätsfalle ist es besonders stark", "Es beschreibt, dass Importe heimische Produkte verdrängen"], a: [0, 1], sol: "Crowding-out: <b>Staatsnachfrage → höhere Zinsen → weniger private Investitionen</b>.<br>In der Liquiditätsfalle steigen die Zinsen kaum, daher ist es dort <b>schwach</b>. Verdrängung durch Importe ist ein anderes Thema.<br>Falsch: Es dämpft die Wirkung." },
        ]),
      ],
    },
    {
      id: "v7", title: "Vertiefung für 31121", desc: "Nutzenmaximierung mit Lagrange, Theorie der Firma, Arbeitsmarkt, IS-LM-Modell, Geldpolitik", exam: true,
      lessons: [
        L("v7-nutzen", "Nutzenmaximierung mit Lagrange", [
          { h: "Präferenzen und Indifferenzkurven", html: `<p>Eine <b>Nutzenfunktion</b> U(x, y) ordnet jedem Güterbündel eine Zahl zu. Höher = lieber.</p><p>Eine <b>Indifferenzkurve</b> verbindet alle Bündel mit gleichem Nutzen. Sie fällt, weil man für weniger x mehr y braucht, um gleich zufrieden zu sein.</p><p>Die <b>Grenzrate der Substitution</b> (GRS) ist die Steigung: Wie viel y gibt man für ein x mehr her?</p>` },
          { h: "Optimum", html: `<p>Im Optimum berührt die höchste erreichbare Indifferenzkurve die Budgetgerade:</p><p class="ex">GRS = U<sub>x</sub> / U<sub>y</sub> = p<sub>x</sub> / p<sub>y</sub></p><p>Mit Lagrange: Λ = U(x, y) − λ(p<sub>x</sub>x + p<sub>y</sub>y − B), alle Ableitungen null setzen.</p><p class="ex">Cobb-Douglas U = x<sup>a</sup>y<sup>b</sup>: Für x wird der Anteil a/(a + b) des Budgets ausgegeben.</p>` },
        ], ["cdDemand", "cdDemand", "lagrange", "cdDemand",
          mc("Was gilt im Haushaltsoptimum (innere Lösung)?", ["Grenzrate der Substitution = Preisverhältnis", "Grenznutzen beider Güter sind gleich groß", "Beide Güter werden in gleicher Menge gekauft", "Das Budget wird nur zur Hälfte ausgegeben"], "Die Indifferenzkurve berührt die Budgetgerade, also sind ihre Steigungen gleich."),
          mc("Bei U = x · y und Budget B: Welcher Anteil des Budgets geht in Gut x?", ["Die Hälfte", "Zwei Drittel", "Ein Drittel", "Hängt vom Preisverhältnis der Güter ab"], "Cobb-Douglas mit a = b = 1: Anteil a/(a + b) = 1/2."),
        ]),
        L("v7-firma", "Theorie der Firma", [
          { h: "Produktionsfunktion", html: `<p>x = f(L, K): Wie viel Output entsteht aus Arbeit L und Kapital K.</p><p><b>Grenzprodukt</b> der Arbeit = f<sub>L</sub>: zusätzlicher Output der nächsten Arbeitsstunde. Meist abnehmend (Ertragsgesetz).</p>` },
          { h: "Gewinnmaximum und Kostenminimum", html: `<p class="ex">Gewinnmaximum: p · f<sub>L</sub> = w<br>(Wert des Grenzprodukts = Lohn)</p><p><b>Kostenminimierung:</b> Eine gegebene Menge möglichst billig herstellen. Im Optimum gilt f<sub>L</sub> / f<sub>K</sub> = w / r. Das ist formal dasselbe Muster wie beim Haushalt (GRS = Preisverhältnis).</p><p>Aus der Kostenminimierung für jede Menge entsteht die <b>Kostenfunktion</b> K(x).</p>` },
          { h: "Arbeitsmarkt", html: `<p>Die Arbeitsnachfrage der Firmen folgt aus p · f<sub>L</sub> = w: Steigt der Reallohn w/p, fragen sie weniger Arbeit nach. Das Arbeitsangebot kommt von den Haushalten. Im Gleichgewicht schneiden sich beide.</p><p>Ein Mindestlohn über dem Gleichgewichtslohn kann in diesem einfachen Modell Arbeitslosigkeit erzeugen. Empirisch sind die Effekte umstritten und hängen von der Höhe und vom Arbeitsmarkt ab.</p>` },
        ], ["firmL", "firmL", "supplyPC",
          mc("Was ist das Grenzprodukt der Arbeit?", ["Der zusätzliche Output einer weiteren Arbeitseinheit", "Der Output pro eingesetzter Arbeitsstunde", "Der Lohn für eine zusätzliche Arbeitsstunde", "Der gesamte Output aller Arbeitskräfte"], "Grenz… = zusätzlich. „Output pro Stunde“ wäre das Durchschnittsprodukt."),
          mc("Wann stellt eine gewinnmaximierende Firma bei gegebenem Preis eine weitere Stunde Arbeit ein?", ["Wenn der Wert des Grenzprodukts über dem Lohn liegt", "Wenn der Durchschnittsertrag über dem Lohn liegt", "Wenn der Lohn über dem Wert des Grenzprodukts liegt", "Solange das Grenzprodukt noch positiv ist"], "Bringt die Stunde mehr ein (p · f<sub>L</sub>), als sie kostet (w), steigt der Gewinn."),
        ]),
        L("v7-islm", "Güter- und Geldmarkt: IS-LM", [
          { h: "IS-Kurve (Gütermarkt)", html: `<p>Alle Kombinationen aus Zins i und Einkommen Y, bei denen Güterangebot und Güternachfrage übereinstimmen.</p><p>Höherer Zins → weniger Investitionen → weniger Nachfrage → kleineres Y. Die IS-Kurve <b>fällt</b>.</p><p>Mehr Staatsausgaben verschieben sie nach rechts.</p>` },
          { h: "LM-Kurve (Geldmarkt)", html: `<p>Alle Kombinationen, bei denen Geldangebot und Geldnachfrage übereinstimmen.</p><p>Mehr Einkommen → mehr Geld für Käufe nötig → höhere Geldnachfrage → höherer Zins. Die LM-Kurve <b>steigt</b>.</p><p>Mehr Geldmenge verschiebt sie nach rechts.</p>` },
          { h: "Politik im Modell", html: `<table class="mini"><tr><td><b>Expansive Geldpolitik</b></td><td>LM nach rechts: Zins ↓, Y ↑</td></tr><tr><td><b>Expansive Fiskalpolitik</b></td><td>IS nach rechts: Zins ↑, Y ↑ (Crowding-out bremst)</td></tr></table><p>Grenzen der Geldpolitik: Liegen die Zinsen schon nahe null, kann sie kaum noch weiter senken (Liquiditätsfalle).</p>${U.chart({ xmax: 100, ymax: 10, xlabel: "Y", ylabel: "i", aria: "IS fällt, LM steigt; LM verschiebt sich nach rechts zu LM2, Zins sinkt, Einkommen steigt", lines: [{ pts: [[10, 9], [90, 1]], cls: "d", label: "IS", at: [88, 1.2], dy: -8 }, { pts: [[10, 1], [90, 9]], cls: "s", label: "LM", at: [88, 8.6], dx: -30 }, { pts: [[30, 1], [100, 8]], cls: "s", dash: true, label: "LM₂", at: [80, 6], dx: 8, dy: 14 }], points: [{ x: 50, y: 5, label: "GG", xt: "Y₁", yt: "i₁" }, { x: 60, y: 4, label: "neu", xt: "Y₂", yt: "i₂" }] })}` },
        ], ["islm", "islm", "islm",
          mc("Die Zentralbank erhöht die Geldmenge. Was passiert im IS-LM-Modell?", ["LM nach rechts: Zins sinkt, Einkommen steigt", "IS nach rechts: Zins steigt, Einkommen steigt", "LM nach links: Zins steigt, Einkommen sinkt", "LM nach rechts: Zins steigt, Einkommen steigt"], "Mehr Geldangebot senkt den Zins, das regt Investitionen an und erhöht Y."),
          mc("Der Staat erhöht seine Ausgaben. Warum steigt Y im IS-LM-Modell weniger als im einfachen Keynes-Modell?", ["Der Zins steigt und verdrängt private Investitionen", "Die Geldmenge sinkt durch die Staatsausgaben", "Die Steuern steigen mit dem Einkommen", "Die Sparquote sinkt durch die Ausgaben"], "Mehr Y erhöht die Geldnachfrage und damit den Zins. Höhere Zinsen bremsen die Investitionen (Crowding-out)."),
          { t: "multi", q: "Welche Aussagen zur Liquiditätsfalle stimmen?", opts: ["Die Zinsen sind so niedrig, dass zusätzliches Geld sie nicht weiter senkt", "Expansive Geldpolitik verliert dann an Wirkung", "Die LM-Kurve verläuft in diesem Bereich sehr flach", "Fiskalpolitik verliert dort ebenfalls jede Wirkung", "Sie entsteht, wenn Banken zu wenig Liquidität haben"], a: [0, 1, 2], sol: "Liquiditätsfalle: Zins nahe der Untergrenze, LM flach, <b>Geldpolitik</b> schwach.<br>Fiskalpolitik wirkt dort sogar besonders gut (kaum Crowding-out). Es geht nicht um Bankenknappheit, sondern um die Zinsuntergrenze." },
        ]),
      ],
    },
  ];

  window.CW_AREAS.push({ id: "vwl", title: "Volkswirtschaftslehre", short: "VWL", icon: "trend", desc: "Mikro, Makro und Wirtschaftspolitik für 31001 (VWL I–III) und 31121", units, gen: G });
})();
