// Codewerk – Bereich Mathe
// Aufgabentypen: num (Zahl), frac (Bruch, z. B. 3/4), mc (Auswahl; a = Index der richtigen Antwort)
// Generatoren erzeugen bei jedem Aufruf neue Zahlen.
(function () {
  const { R, RNZ, pick, gcd, lcm, simp, F, FS, ftxt, m, num, eur, sup, lin, poly } = window.U;
  const pz = (x) => (x < 0 ? "(" + m(x) + ")" : String(x));

  // Zufälliger echter Bruch (gekürzt), Nenner aus Liste
  const rf = (dens = [2, 3, 4, 5, 6, 8, 9, 10, 12]) => {
    const d = pick(dens);
    let n = R(1, d - 1);
    while (gcd(n, d) !== 1) n = R(1, d - 1);
    return [n, d];
  };

  const G = {
    // ---------- Brüche ----------
    fracSimplify() {
      const [a, b] = rf([2, 3, 4, 5, 6, 7, 8, 9]);
      const k = R(2, 9);
      const g = gcd(a * k, b * k);
      return { t: "frac", simplest: true, q: `Kürze vollständig: ${F(a * k, b * k)}`, a: [a, b],
        sol: `Kürzen heißt: Zähler und Nenner durch dieselbe Zahl teilen. Der Wert bleibt gleich, die Zahlen werden kleiner.<br>Vollständig kürzen geht in einem Schritt mit dem größten gemeinsamen Teiler (ggT).<br>1. ggT von ${a * k} und ${b * k} suchen: Beide sind durch ${g} teilbar, durch keine größere Zahl. ggT = ${g}<br>2. Teilen: ${F(a * k, b * k)} = ${F(a * k + " : " + g, b * k + " : " + g)} = <b>${F(a, b)}</b><br>Kontrolle: ${a} und ${b} haben keinen gemeinsamen Teiler mehr außer 1.` };
    },
    fracExtend() {
      const [a, b] = rf([2, 3, 4, 5, 6, 8]);
      const k = R(2, 8);
      return { t: "num", q: `Erweitere ${F(a, b)} auf den Nenner ${b * k}. Wie lautet der neue Zähler?`, a: a * k,
        sol: `Erweitern heißt: Zähler und Nenner mit derselben Zahl malnehmen. Der Wert des Bruchs bleibt gleich.<br>1. Mit welcher Zahl wird aus ${b} der Nenner ${b * k}? ${b * k} : ${b} = ${k}<br>2. Zähler und Nenner mit ${k} malnehmen: ${F(a + " · " + k, b + " · " + k)} = ${F(a * k, b * k)}<br>Neuer Zähler: <b>${a * k}</b>` };
    },
    fracToDec() {
      const [n, d] = pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 8], [3, 8], [5, 8], [7, 8], [1, 10], [7, 10], [3, 20], [9, 20], [1, 25], [7, 50]]);
      return { t: "num", q: `Schreibe ${F(n, d)} als Dezimalzahl.`, a: n / d, tol: 1e-9,
        sol: `Ein Bruchstrich bedeutet „geteilt durch“: ${n} : ${d} = <b>${num(n / d, 4)}</b>` + (100 % d === 0 ? `<br>Trick ohne Division: auf den Nenner 100 erweitern (mit ${100 / d} malnehmen): ${F(n * (100 / d), 100)} = ${n * (100 / d)} Hundertstel = ${num(n / d, 4)}` : 1000 % d === 0 ? `<br>Trick: auf den Nenner 1000 erweitern (mit ${1000 / d} malnehmen): ${F(n * (1000 / d), 1000)} = ${num(n / d, 4)}` : "") };
    },
    fracAddSame() {
      const d = pick([5, 7, 8, 9, 11, 12]);
      const a = R(1, d - 2), b = R(1, d - a - 1 > 0 ? d - a - 1 : 1);
      return { t: "frac", simplest: true, q: `${F(a, d)} + ${F(b, d)} = ?`, a: simp(a + b, d),
        sol: `Beide Brüche haben schon denselben Nenner (${d}). Dann werden nur die Zähler addiert, der Nenner bleibt.<br>Bild: ${a} Stücke plus ${b} Stücke einer in ${d} Teile geschnittenen Pizza.<br>${F(a + " + " + b, d)} = ${F(a + b, d)}` + (gcd(a + b, d) > 1 ? `<br>Kürzen (durch ${gcd(a + b, d)} teilen): ${FS(a + b, d)}` : "") };
    },
    fracAdd() {
      let [a, b] = rf([2, 3, 4, 5, 6, 8]), [c, d] = rf([2, 3, 4, 5, 6, 8, 9, 10]);
      while (b === d) [c, d] = rf([2, 3, 4, 5, 6, 8, 9, 10]);
      const k = lcm(b, d), A = a * (k / b), C = c * (k / d);
      return { t: "frac", simplest: true, q: `${F(a, b)} + ${F(c, d)} = ?`, a: simp(A + C, k),
        sol: `1. Gemeinsamen Nenner finden: die kleinste Zahl, in der ${b} und ${d} aufgehen (kgV) = ${k}.<br>2. Beide Brüche erweitern (Zähler und Nenner mit derselben Zahl malnehmen):<br>${[[a, b, A], [c, d, C]].map(([z, n, Z]) => (k === n ? `${F(z, n)} hat schon den Nenner ${k}` : `${F(z, n)} mit ${k / n} erweitern = ${F(Z, k)}`)).join(", ")}<br>3. Zähler addieren, Nenner bleibt: ${F(A, k)} + ${F(C, k)} = ${F(A + C, k)}` + (gcd(A + C, k) > 1 ? `<br>4. Kürzen (oben und unten durch ${gcd(A + C, k)} teilen): ${FS(A + C, k)}` : "") };
    },
    fracSub() {
      let [a, b] = rf([2, 3, 4, 5, 6, 8]), [c, d] = rf([3, 4, 5, 6, 8, 10, 12]);
      while (b === d) [c, d] = rf([3, 4, 5, 6, 8, 10, 12]);
      const k = lcm(b, d), A = a * (k / b), C = c * (k / d);
      return { t: "frac", simplest: true, q: `${F(a, b)} − ${F(c, d)} = ?`, a: simp(A - C, k),
        sol: `1. Gemeinsamen Nenner finden (kgV von ${b} und ${d}) = ${k}.<br>2. Erweitern: ${[[a, b, A], [c, d, C]].map(([z, n, Z]) => (k === n ? `${F(z, n)} hat schon den Nenner ${k}` : `${F(z, n)} mit ${k / n} erweitern = ${F(Z, k)}`)).join(", ")}<br>3. Zähler subtrahieren, Nenner bleibt: ${F(A, k)} − ${F(C, k)} = ${F(m(A - C), k)}` + (gcd(A - C, k) > 1 ? `<br>4. Kürzen (durch ${gcd(A - C, k)} teilen): ${FS(A - C, k)}` : "") + (A - C < 0 ? `<br>Das Ergebnis ist negativ. Eingabe mit Minus davor: ${ftxt(A - C, k)}` : "") };
    },
    wholeMinusFrac() {
      const w = R(1, 4); const [a, b] = rf([3, 4, 5, 8]);
      return { t: "frac", simplest: true, q: `${w} − ${F(a, b)} = ?`, a: simp(w * b - a, b),
        sol: `1. Die ganze Zahl in ${b}-tel umwandeln: 1 Ganzes = ${F(b, b)}, also ${w} = ${F(w * b, b)}<br>2. Jetzt haben beide denselben Nenner, Zähler abziehen: ${F(w * b, b)} − ${F(a, b)} = <b>${F(w * b - a, b)}</b>` };
    },
    mixedToImproper() {
      const w = R(1, 5); const [a, b] = rf([2, 3, 4, 5, 6, 8]);
      return { t: "frac", simplest: true, q: `Schreibe die gemischte Zahl ${w} ${F(a, b)} als unechten Bruch.`, a: [w * b + a, b],
        sol: `Eine gemischte Zahl ist Ganzes plus Bruch: ${w} ${F(a, b)} = ${w} + ${F(a, b)}<br>1. Die Ganzen in ${b}-tel umwandeln: ${w} = ${w} · ${b} / ${b} = ${F(w * b, b)}<br>2. Zähler addieren: ${F(w * b, b)} + ${F(a, b)} = <b>${F(w * b + a, b)}</b><br>Kurzform: Ganze · Nenner + Zähler = ${w} · ${b} + ${a} = ${w * b + a}` };
    },
    fracMul() {
      const [a, b] = rf(), [c, d] = rf();
      return { t: "frac", simplest: true, q: `${F(a, b)} · ${F(c, d)} = ?`, a: simp(a * c, b * d),
        sol: `Zähler mal Zähler, Nenner mal Nenner:<br>${F(a + " · " + c, b + " · " + d)} = ${F(a * c, b * d)}` + (gcd(a * c, b * d) > 1 ? ` = ${FS(a * c, b * d)}` : "") + `<br>Tipp: Vor dem Ausrechnen kürzen spart Arbeit.` };
    },
    fracDiv() {
      const [a, b] = rf(), [c, d] = rf();
      return { t: "frac", simplest: true, q: `${F(a, b)} : ${F(c, d)} = ?`, a: simp(a * d, b * c),
        sol: `Regel: Durch einen Bruch teilt man, indem man mit seinem <b>Kehrwert</b> malnimmt. Kehrwert heißt: Zähler und Nenner tauschen, aus ${F(c, d)} wird ${F(d, c)}.<br>${F(a, b)} : ${F(c, d)} = ${F(a, b)} · ${F(d, c)}<br>Dann Zähler mal Zähler und Nenner mal Nenner: ${F(a * d, b * c)}` + (gcd(a * d, b * c) > 1 ? `<br>Kürzen (durch ${gcd(a * d, b * c)} teilen): ${FS(a * d, b * c)}` : "") };
    },
    fracOf() {
      const [a, b] = rf([3, 4, 5, 6, 8, 10]); const k = R(2, 15) * b;
      return { t: "num", q: `Wie viel sind ${F(a, b)} von ${k}?`, a: k / b * a,
        sol: `„${a}/${b} von ${k}“ heißt: ${k} in ${b} gleiche Teile teilen und ${a} davon nehmen.<br>1. Ein Teil: ${k} : ${b} = ${k / b}<br>2. ${a} Teile: ${k / b} · ${a} = <b>${k / b * a}</b>` };
    },

    // ---------- Potenzen ----------
    powEval() {
      const [b, e] = pick([[2, 5], [2, 6], [2, 8], [2, 10], [3, 3], [3, 4], [4, 3], [5, 3], [10, 4], [-2, 3], [-2, 4], [-3, 2], [-1, 7], [7, 0], [-5, 0]]);
      const neg = b < 0;
      return { t: "num", q: `Berechne ${neg ? "(" + m(b) + ")" : b}${sup(e)}`, a: b ** e,
        sol: e === 0 ? `Regel: Jede Zahl (außer 0) hoch 0 ergibt 1.<br>Warum: Teilt man z. B. 5³ durch 5³, ist das 1. Nach der Regel „Exponenten abziehen“ ist es aber auch 5<sup>3−3</sup> = 5⁰. Also muss 5⁰ = 1 sein.` :
          `Eine Potenz ist kurz für mehrfaches Malnehmen: Die Basis ${neg ? "(" + m(b) + ")" : b} wird ${e}-mal mit sich selbst malgenommen.<br>${Array(e).fill(neg ? "(" + m(b) + ")" : b).join(" · ")} = <b>${m(b ** e)}</b>` + (neg ? `<br>Negative Basis: Minus mal Minus ergibt Plus. Bei geradem Exponenten ist das Ergebnis positiv, bei ungeradem negativ.` : "") };
    },
    powNeg() {
      const [b, e] = pick([[2, -1], [2, -2], [2, -3], [10, -2], [10, -3], [5, -2], [4, -1], [3, -2]]);
      return { t: "frac", simplest: true, q: `Schreibe ${b}${sup(e)} als Bruch.`, a: [1, b ** -e],
        sol: `Regel: Ein Minus im Exponenten bedeutet „1 geteilt durch“ (Kehrwert).<br>${b}${sup(e)} = ${F(1, b + sup(-e))} = ${F(1, b ** -e)}<br>Warum: ${b}² : ${b}${sup(2 - e)} = ${b}<sup>2−${2 - e}</sup> = ${b}${sup(e)}, und das ist kleiner als 1.` };
    },
    powLawMul() {
      const a = R(2, 9), b = R(2, 9), v = pick(["x", "a", "y"]);
      return { t: "num", q: `${v}${sup(a)} · ${v}${sup(b)} = ${v}<sup>?</sup>`, a: a + b,
        sol: `Regel: Multipliziert man Potenzen mit gleicher Basis, werden die Exponenten addiert.<br>Warum: ${v}${sup(a)} sind ${a} Faktoren ${v}, ${v}${sup(b)} sind ${b} Faktoren ${v}. Zusammen sind es ${a} + ${b} Faktoren.<br>Exponent: ${a} + ${b} = <b>${a + b}</b>` };
    },
    powLawDiv() {
      const a = R(5, 12), b = R(2, 9), v = pick(["x", "a", "y"]);
      return { t: "num", q: `${F(v + sup(a), v + sup(b))} = ${v}<sup>?</sup>`, a: a - b,
        sol: `Regel: Teilt man Potenzen mit gleicher Basis, zieht man die Exponenten ab.<br>Exponent: ${a} − ${b} = <b>${m(a - b)}</b>${a - b < 0 ? `<br>Ein negativer Exponent bedeutet Kehrwert: ${v}<sup>${m(a - b)}</sup> = 1 / ${v}${b - a === 1 ? "" : `<sup>${b - a}</sup>`}` : ""}<br>Warum: Im Zähler stehen ${a} Faktoren ${v}, im Nenner ${b}. ${Math.min(a, b)} davon kürzen sich weg.` };
    },
    powLawPow() {
      const a = R(2, 6), b = R(2, 5), v = pick(["x", "a", "y"]);
      return { t: "num", q: `(${v}${sup(a)})${sup(b)} = ${v}<sup>?</sup>`, a: a * b,
        sol: `Regel: Wird eine Potenz nochmal potenziert, werden die Exponenten malgenommen.<br>(${v}${sup(a)})${sup(b)} heißt: ${v}${sup(a)} wird ${b}-mal mit sich selbst malgenommen: ${Array(b).fill(v + sup(a)).join(" · ")}<br>Das sind ${b} · ${a} Faktoren ${v}, also Exponent ${a} · ${b} = <b>${a * b}</b>` };
    },
    sci() {
      const mant = R(11, 99) / 10, e = pick([3, 4, 5, 6, -2, -3]);
      const val = mant * 10 ** e;
      const show = e > 0 ? (Math.round(val)).toLocaleString("de-DE") : num(val, 6);
      return { t: "num", q: `Schreibe ${show} als ${num(mant, 1)} · 10<sup>?</sup>`, a: e,
        sol: `Wissenschaftliche Schreibweise: eine Zahl zwischen 1 und 10, mal einer Zehnerpotenz.<br>Von ${show} zu ${num(mant, 1)} wandert das Komma um ${Math.abs(e)} Stellen ${e > 0 ? "nach links (die Zahl wird kleiner, also muss mit 10 hoch einer positiven Zahl ausgeglichen werden)" : "nach rechts (die Zahl wird größer, also wird mit 10 hoch einer negativen Zahl ausgeglichen)"}.<br>${show} = ${num(mant, 1)} · 10${sup(e)} → Exponent <b>${m(e)}</b>` };
    },
    powMc() {
      let a = R(2, 5), b = R(3, 6); if (a + b === a * b) b++;
      const base = pick([2, 3, 5]);
      return mcUnique(`${base}${sup(a)} · ${base}${sup(b)} = ?`, `${base}${sup(a + b)}`,
        [`${base}${sup(a * b)}`, `${base * base}${sup(a + b)}`, `${base * base}${sup(a * b)}`],
        `Gleiche Basis bleibt, Exponenten addieren: ${base}${sup(a + b)}. Die Basis wird nicht multipliziert.`);
    },

    // ---------- Wurzeln ----------
    sqrtSq() {
      const k = R(2, 20);
      return { t: "num", q: `√${k * k} = ?`, a: k, sol: `Die Wurzel beantwortet die Frage: Welche positive Zahl mal sich selbst ergibt ${k * k}?<br>${k} · ${k} = ${k * k}, also √${k * k} = <b>${k}</b>` };
    },
    sqrtProd() {
      const [a, b] = pick([[2, 8], [2, 18], [3, 12], [3, 27], [5, 20], [2, 32], [6, 24], [5, 45], [7, 28]]);
      return { t: "num", q: `√${a} · √${b} = ?`, a: Math.sqrt(a * b),
        sol: `Regel: Wurzeln darf man zusammenfassen: √a · √b = √(a · b).<br>1. Unter eine Wurzel schreiben: √(${a} · ${b}) = √${a * b}<br>2. Wurzel ziehen: Welche Zahl mal sich selbst ergibt ${a * b}? ${Math.sqrt(a * b)} · ${Math.sqrt(a * b)} = ${a * b}, also <b>${Math.sqrt(a * b)}</b>` };
    },
    sqrtPartial() {
      const [q, r] = pick([[2, 2], [2, 3], [2, 5], [3, 2], [3, 3], [4, 2], [5, 2], [2, 7], [3, 5], [4, 3]]);
      const n = q * q * r;
      return mcUnique(`Vereinfache √${n}`, `${q}√${r}`, [`${r}√${q}`, `${q * q}√${r}`, `${q}√${q * r}`],
        `Idee: ${n} so zerlegen, dass ein Faktor eine Quadratzahl ist (4, 9, 16, 25 …).<br>1. ${n} = ${q * q} · ${r}<br>2. Wurzel aufteilen: √${n} = √${q * q} · √${r}<br>3. √${q * q} = ${q}, also <b>${q}√${r}</b>`);
    },
    cbrt() {
      const k = R(2, 6);
      return { t: "num", q: `<sup>3</sup>√${k ** 3} = ?`, a: k, sol: `Die dritte Wurzel fragt: Welche Zahl dreimal mit sich selbst malgenommen ergibt ${k ** 3}?<br>Ausprobieren: ${Array.from({ length: k }, (_, i) => `${i + 1}³ = ${(i + 1) ** 3}`).join(", ")}<br>${k} · ${k} · ${k} = ${k ** 3}, also <b>${k}</b>` };
    },
    rootAsPow() {
      const n = pick([2, 3, 4, 5]), mm = pick([1, 1, 2, 3]);
      const [a, b] = simp(mm, n);
      return { t: "frac", simplest: true, q: `Schreibe als Potenz: <sup>${n}</sup>√x${mm > 1 ? sup(mm) : ""} = x<sup>?</sup> <span class="muted small">(Bruch eingeben, z. B. 2/3)</span>`, a: [a, b],
        sol: `Regel: Die n-te Wurzel entspricht dem Exponenten 1/n. Steht unter der Wurzel eine Potenz, wandert ihr Exponent in den Zähler.<br><sup>${n}</sup>√x${mm > 1 ? sup(mm) : ""} = x<sup>${mm}/${n}</sup>${a !== mm ? ` = x<sup>${a}/${b}</sup> (gekürzt)` : ""}<br>Merkhilfe: Wurzel = Nenner, Potenz = Zähler.` };
    },
    fracPow() {
      const [b, p, q] = pick([[8, 2, 3], [27, 2, 3], [16, 3, 4], [4, 3, 2], [9, 3, 2], [25, 3, 2], [32, 2, 5], [8, 1, 3], [16, 1, 2], [81, 3, 4]]);
      const root = Math.round(b ** (1 / q));
      return { t: "num", q: `Berechne ${b}<sup>${p}/${q}</sup>`, a: root ** p,
        sol: `Regel: Ein Bruch im Exponenten bedeutet: Der <b>Nenner</b> (${q}) ist die Wurzel, der <b>Zähler</b> (${p}) ist die Potenz.<br>${b}<sup>${p}/${q}</sup> = (${q === 2 ? "" : `<sup>${q}</sup>`}√${b})${p === 1 ? "" : sup(p)}<br>1. ${q === 2 ? "Quadratwurzel" : q + ". Wurzel"} ziehen: Welche Zahl ${q}-mal mit sich selbst malgenommen ergibt ${b}? ${Array(q).fill(root).join(" · ")} = ${b}, also ${root}<br>2. Hoch ${p}: ${root}${sup(p)} = <b>${root ** p}</b>` };
    },

    // ---------- Logarithmen ----------
    logEval() {
      const b = pick([2, 3, 5, 10]); const k = b === 2 ? R(1, 8) : b === 10 ? R(1, 6) : R(1, 4);
      const x = b ** k;
      return { t: "num", q: `log<sub>${b}</sub>(${x.toLocaleString("de-DE")}) = ?`, a: k,
        sol: `Der Logarithmus fragt: <b>${b} hoch wie viel</b> ergibt ${x.toLocaleString("de-DE")}?<br>Hochzählen: ${Array.from({ length: k }, (_, i) => `${b}${sup(i + 1)} = ${(b ** (i + 1)).toLocaleString("de-DE")}`).join(", ")}<br>Also log<sub>${b}</sub>(${x.toLocaleString("de-DE")}) = <b>${k}</b>` };
    },
    logNeg() {
      const b = pick([2, 3, 10]); const k = b === 2 ? R(1, 5) : R(1, 3);
      return { t: "num", q: `log<sub>${b}</sub>(${F(1, b ** k)}) = ?`, a: -k,
        sol: `Der Logarithmus fragt: ${b} hoch wie viel ergibt ${F(1, b ** k)}?<br>1. Nenner als Potenz: ${b ** k} = ${b}${sup(k)}<br>2. „1 geteilt durch“ heißt negativer Exponent: ${F(1, b + "<sup>" + k + "</sup>")} = ${b}${sup(-k)}<br>Also log<sub>${b}</sub>(${F(1, b ** k)}) = <b>${m(-k)}</b><br>Merke: Ist die Zahl kleiner als 1, ist der Logarithmus negativ.` };
    },
    lgEval() {
      const k = R(-3, 6);
      const x = 10 ** k;
      return { t: "num", q: `lg(${num(x, 3)}) = ?  <span class="muted small">(lg = Logarithmus zur Basis 10)</span>`, a: k,
        sol: `Der Logarithmus beantwortet die Frage: <b>10 hoch wie viel</b> ergibt ${num(x, 3)}?<br>${num(x, 3)} = 10${sup(k)}${k > 0 ? ` (eine 1 mit ${k} Nullen)` : k < 0 ? ` (eine 1 an der ${-k}. Nachkommastelle)` : ""}<br>Also lg(${num(x, 3)}) = <b>${m(k)}</b>` };
    },
    expSolve() {
      const b = pick([2, 3, 4, 5]); const k = R(2, b === 2 ? 9 : 4);
      return { t: "num", q: `Löse: ${b}<sup>x</sup> = ${(b ** k).toLocaleString("de-DE")}`, a: k,
        sol: `Gesucht ist der Exponent: ${b} hoch wie viel ergibt ${(b ** k).toLocaleString("de-DE")}?<br>Ausprobieren durch Hochzählen: ${Array.from({ length: k }, (_, i) => `${b}${sup(i + 1)} = ${(b ** (i + 1)).toLocaleString("de-DE")}`).join(", ")}<br>Also x = <b>${k}</b>. Mit dem Logarithmus geschrieben: x = log<sub>${b}</sub>(${(b ** k).toLocaleString("de-DE")}).` };
    },
    doubling() {
      const p = pick([2, 3, 4, 5, 6, 7, 8]);
      const n = Math.log(2) / Math.log(1 + p / 100);
      return { t: "num", q: `Ein Betrag wird mit ${p} % pro Jahr verzinst. Nach wie vielen Jahren hat er sich verdoppelt? <span class="muted small">(auf 1 Nachkommastelle)</span>`, a: Math.round(n * 10) / 10, tol: 0.11,
        sol: `Verdoppelt heißt: Endkapital = 2 · Startkapital. Pro Jahr wird mit q = ${num(1 + p / 100)} malgenommen.<br>1. Gleichung: ${num(1 + p / 100)}<sup>n</sup> = 2 (das Startkapital kürzt sich weg)<br>2. Der Exponent n wird mit dem Logarithmus „heruntergeholt“: n = ln(2) : ln(${num(1 + p / 100)})<br>3. Mit dem Taschenrechner: ${num(Math.log(2), 4)} : ${num(Math.log(1 + p / 100), 4)} ≈ <b>${num(n, 1)} Jahre</b><br>Faustregel: 72 : Zinssatz = ${num(72 / p, 1)} Jahre (grob geschätzt)` };
    },
    logLawMc() {
      return pick([
        { t: "mc", q: "log(a · b) = ?", a: 0, opts: ["log a + log b", "log a · log b", "log(a + b)", "log a − log b"], sol: "Regel: Aus einem Produkt im Logarithmus wird eine Summe. Beispiel: log(100 · 1000) = log(100) + log(1000) = 2 + 3 = 5, und tatsächlich ist 100 · 1000 = 10⁵." },
        { t: "mc", q: "log(a : b) = ?", a: 0, opts: ["log a − log b", "log a : log b", "log(a − b)", "log b − log a"], sol: "Regel: Aus einer Division im Logarithmus wird eine Differenz. Beispiel: log(1000 : 10) = log(1000) − log(10) = 3 − 1 = 2, und tatsächlich ist 1000 : 10 = 10²." },
        { t: "mc", q: "log(a<sup>n</sup>) = ?", a: 0, opts: ["n · log a", "(log a)<sup>n</sup>", "log(n · a)", "log a + n"], sol: "Regel: Der Exponent wandert als Faktor vor den Logarithmus. Beispiel: log(10³) = 3 · log(10) = 3 · 1 = 3. Das braucht man, um Exponenten aus Gleichungen „herunterzuholen“, z. B. bei der Verdopplungszeit." },
      ]);
    },

    // ---------- Prozent ----------
    pctValue() {
      const G0 = pick([80, 120, 250, 400, 640, 850, 1200, 2500]), p = pick([5, 10, 12, 15, 20, 25, 30, 40, 75]);
      return { t: "num", q: `Wie viel sind ${p} % von ${G0.toLocaleString("de-DE")}?`, a: G0 * p / 100,
        sol: `Gesucht ist der Prozentwert W (der Anteil).<br>Dreisatz: 100 % sind ${G0.toLocaleString("de-DE")} → 1 % ist ${G0.toLocaleString("de-DE")} : 100 = ${num(G0 / 100)} → ${p} % sind ${num(G0 / 100)} · ${p} = <b>${num(G0 * p / 100)}</b><br>Formel: W = G · p / 100` };
    },
    pctRate() {
      const G0 = pick([40, 50, 80, 200, 250, 400, 500, 800]), p = pick([5, 10, 15, 20, 25, 30, 40, 60]);
      const W = G0 * p / 100;
      return { t: "num", q: `${num(W)} von ${G0} sind wie viel Prozent?`, a: p, unit: "%",
        sol: `Gesucht ist der Prozentsatz p: Welcher Anteil von ${G0} sind ${num(W)}?<br>1. Anteil berechnen: ${num(W)} : ${G0} = ${num(W / G0)}<br>2. In Prozent: ${num(W / G0)} · 100 = <b>${p} %</b>` };
    },
    pctBase() {
      const G0 = pick([60, 80, 120, 200, 300, 450, 600, 900]), p = pick([10, 15, 20, 25, 30, 40]);
      const W = G0 * p / 100;
      return { t: "num", q: `${p} % einer Zahl sind ${num(W)}. Wie groß ist die Zahl?`, a: G0,
        sol: `Gesucht ist der Grundwert G (das Ganze = 100 %).<br>Dreisatz: ${p} % sind ${num(W)} → 1 % ist ${num(W)} : ${p} = ${num(W / p)} → 100 % sind ${num(W / p)} · 100 = <b>${G0}</b><br>Formel: G = W : p · 100` };
    },
    pctUp() {
      const P = pick([40, 60, 80, 120, 150, 250, 400]), p = pick([5, 10, 15, 20, 25, 30]);
      return { t: "num", q: `Ein Preis von ${eur(P)} steigt um ${p} %. Neuer Preis in €?`, a: P * (1 + p / 100), tol: 0.01, unit: "€",
        sol: `Weg 1 (Schritt für Schritt): ${p} % von ${eur(P)} = ${eur(P * p / 100)}. ${eur(P)} + ${eur(P * p / 100)} = <b>${eur(P * (1 + p / 100))}</b><br>Weg 2 (schneller): Neuer Preis = 100 % + ${p} % = ${100 + p} %, also Faktor ${num(1 + p / 100)}. ${eur(P)} · ${num(1 + p / 100)} = ${eur(P * (1 + p / 100))}` };
    },
    pctDown() {
      const P = pick([40, 60, 80, 120, 150, 250, 400]), p = pick([10, 15, 20, 25, 30, 40]);
      return { t: "num", q: `Ein Artikel kostet ${eur(P)} und wird um ${p} % reduziert. Neuer Preis in €?`, a: P * (1 - p / 100), tol: 0.01, unit: "€",
        sol: `Weg 1 (Schritt für Schritt): ${p} % von ${eur(P)} = ${eur(P * p / 100)} Rabatt. ${eur(P)} − ${eur(P * p / 100)} = <b>${eur(P * (1 - p / 100))}</b><br>Weg 2 (schneller): Nach ${p} % Rabatt bleiben ${100 - p} % übrig, also Faktor ${num(1 - p / 100)}. ${eur(P)} · ${num(1 - p / 100)} = ${eur(P * (1 - p / 100))}` };
    },
    netto() {
      const N = pick([50, 100, 200, 250, 400, 500, 800, 1000, 1500]);
      const B = N * 1.19;
      return { t: "num", q: `Eine Rechnung beträgt ${eur(B)} brutto (inkl. 19 % MwSt.). Wie hoch ist der Nettobetrag in €?`, a: N, tol: 0.01, unit: "€",
        sol: `Der Nettobetrag ist der Grundwert (100 %). Mit 19 % MwSt. obendrauf ist brutto = 119 % = Netto · 1,19.<br>1. Rückwärts rechnen: Netto = Brutto : 1,19 = ${eur(B)} : 1,19 = <b>${eur(N)}</b><br>2. Probe: ${eur(N)} · 1,19 = ${eur(B)} ✓<br>Falle: 19 % vom Brutto abziehen ergäbe ${eur(B * 0.81)}, das ist falsch, weil sich die 19 % auf den Nettobetrag beziehen, nicht auf den Bruttobetrag.` };
    },
    pctTwice() {
      const p = pick([10, 20, 25, 50]);
      const r = (1 + p / 100) * (1 - p / 100);
      return { t: "num", q: `Ein Preis steigt erst um ${p} % und sinkt dann um ${p} %. Um wie viel Prozent ist er insgesamt gesunken?`, a: Math.round((1 - r) * 10000) / 100, unit: "%", tol: 0.01,
        sol: `Falle: Die Antwort ist nicht 0 %, weil sich die ${p} % beim zweiten Mal auf einen anderen Grundwert beziehen.<br>Beispiel mit 100 €: + ${p} % → ${num(100 + p)} €. Davon − ${p} % = − ${num((100 + p) * p / 100)} € → ${num(100 * r)} €<br>Mit Faktoren: ${num(1 + p / 100)} · ${num(1 - p / 100)} = ${num(r, 4)}, also ${num(r * 100)} % vom Startpreis<br>Gesunken um 100 % − ${num(r * 100)} % = <b>${num((1 - r) * 100)} %</b>` };
    },

    // ---------- Zinsen ----------
    simpleInt() {
      const K = pick([1000, 2000, 2500, 5000, 8000, 10000, 12000]), p = pick([1.5, 2, 2.5, 3, 3.5, 4, 5]);
      return { t: "num", q: `Wie viele Zinsen bringen ${eur(K)} bei ${num(p, 1)} % in einem Jahr?`, a: K * p / 100, tol: 0.01, unit: "€",
        sol: `Zinsen für ein Jahr = Kapital · Zinssatz / 100.<br>Z = ${eur(K)} · ${num(p, 1)} / 100<br>Rechentrick: ${eur(K)} / 100 = ${eur(K / 100)} (das ist 1 %), mal ${num(p, 1)} = <b>${eur(K * p / 100)}</b>` };
    },
    monthInt() {
      const K = pick([1200, 2400, 3000, 6000, 9000]), p = pick([2, 3, 4, 5, 6]), mo = pick([3, 4, 6, 8, 9]);
      const Z = K * p / 100 * mo / 12;
      return { t: "num", q: `${eur(K)} werden ${mo} Monate lang zu ${p} % (pro Jahr) angelegt. Zinsen in €?`, a: Z, tol: 0.01, unit: "€",
        sol: `Der Zinssatz gilt pro Jahr. Bei ${mo} Monaten gibt es nur den Anteil ${mo}/12 eines Jahres.<br>1. Zinsen für ein ganzes Jahr: ${eur(K)} · ${p} / 100 = ${eur(K * p / 100)}<br>2. Davon ${mo}/12: ${eur(K * p / 100)} · ${mo} / 12 = <b>${eur(Z)}</b>` };
    },
    compound() {
      const K = pick([1000, 2000, 5000, 10000]), p = pick([2, 3, 4, 5, 6]), n = R(2, 10);
      const Kn = K * (1 + p / 100) ** n;
      return { t: "num", q: `${eur(K)} werden ${n} Jahre mit Zinseszins zu ${p} % angelegt. Endkapital in €? <span class="muted small">(auf Cent)</span>`, a: Math.round(Kn * 100) / 100, tol: 0.05, unit: "€",
        sol: `Zinseszins heißt: Die Zinsen werden jedes Jahr mitverzinst. Pro Jahr wird mit q = 1 + ${p}/100 = ${num(1 + p / 100)} malgenommen.<br>Jahr für Jahr: ${eur(K)} → ${eur(K * (1 + p / 100))} → ${eur(K * (1 + p / 100) ** 2)}${n > 2 ? " → …" : ""}<br>Formel: K<sub>n</sub> = K<sub>0</sub> · q<sup>n</sup> = ${eur(K)} · ${num(1 + p / 100)}${sup(n)}<br>${num(1 + p / 100)}${sup(n)} ≈ ${num((1 + p / 100) ** n, 6)} (Taschenrechner), also K<sub>${n}</sub> = <b>${eur(Kn)}</b>` };
    },
    presentValue() {
      const Kn = pick([5000, 10000, 20000, 50000]), p = pick([2, 3, 4, 5]), n = R(2, 8);
      const K0 = Kn / (1 + p / 100) ** n;
      return { t: "num", q: `Wie viel muss man heute anlegen, um in ${n} Jahren bei ${p} % Zinseszins ${eur(Kn)} zu haben? <span class="muted small">(Barwert, auf Cent)</span>`, a: Math.round(K0 * 100) / 100, tol: 0.05, unit: "€",
        sol: `Abzinsen ist Zinseszins rückwärts. Vorwärts gilt K<sub>n</sub> = K<sub>0</sub> · q<sup>n</sup>, also rückwärts K<sub>0</sub> = K<sub>n</sub> : q<sup>n</sup>.<br>1. Zinsfaktor: q = 1 + ${p}/100 = ${num(1 + p / 100)}<br>2. q<sup>${n}</sup> = ${num((1 + p / 100) ** n, 6)}<br>3. K<sub>0</sub> = ${eur(Kn)} : ${num((1 + p / 100) ** n, 6)} = <b>${eur(K0)}</b><br>Probe: ${eur(K0)} · ${num(1 + p / 100)}${sup(n)} ≈ ${eur(Kn)} ✓. Das brauchst du später in „Investition und Finanzierung“ (Barwert).` };
    },
    qMc() {
      const p = pick([2, 3, 4, 5, 7, 8]);
      const q = 1 + p / 100;
      return { t: "mc", q: `Wie lautet der Zinsfaktor q bei ${p} % Zinsen?`, a: 0, opts: [num(q), num(p / 100), num(p), num(1 + p / 10)],
        sol: `Der Zinsfaktor q sagt, womit man das Kapital pro Jahr malnimmt: das Kapital selbst (1) plus die Zinsen (p/100).<br>q = 1 + ${p}/100 = 1 + ${num(p / 100)} = <b>${num(q)}</b><br>Beispiel: 100 € · ${num(q)} = ${num(100 * q)} € nach einem Jahr.` };
    },

    // ---------- Terme ----------
    combine() {
      const a = RNZ(-6, 9), b = RNZ(-6, 9), c = RNZ(-6, 9), d = RNZ(-6, 9);
      const X = a + c, Y = b + d;
      const right = poly([[X, "x"], [Y, "y"]]);
      const wrong = [poly([[X, "x"], [b - d, "y"]]), poly([[a - c, "x"], [Y, "y"]]), poly([[X + Y, "xy"]])];
      return mcUnique(`Fasse zusammen: ${poly([[a, "x"], [b, "y"], [c, "x"], [d, "y"]])}`, right, wrong,
        `Regel: Nur gleichartige Glieder darf man zusammenfassen, also x mit x und y mit y. (Wie Äpfel und Birnen: 3 Äpfel + 2 Birnen bleiben 3 Äpfel + 2 Birnen.)<br>1. x-Glieder sammeln: ${m(a)} ${c < 0 ? "−" : "+"} ${Math.abs(c)} = ${m(X)} → ${poly([[X, "x"]]) || "0"}<br>2. y-Glieder sammeln: ${m(b)} ${d < 0 ? "−" : "+"} ${Math.abs(d)} = ${m(Y)} → ${poly([[Y, "y"]]) || "0"}<br>Ergebnis: <b>${right}</b>. x und y lassen sich nicht weiter zusammenfassen.`);
    },
    expand() {
      let k = RNZ(-5, 6); if (k === 1) k = 2;
      const a = RNZ(-5, 6), b = RNZ(-9, 9);
      const right = lin(k * a, k * b);
      const wrong = [lin(k * a, b), lin(a + k, k * b), lin(k * a, -k * b)];
      return mcUnique(`Multipliziere aus: ${m(k)}(${lin(a, b)})`, right, wrong,
        `Ausmultiplizieren: Die Zahl vor der Klammer wird mit <b>jedem</b> Glied in der Klammer malgenommen.<br>1. ${m(k)} · ${a === 1 ? "x" : a === -1 ? "(−x)" : pz(a) + "x"} = ${lin(k * a, 0)}<br>2. ${m(k)} · ${pz(b)} = ${m(k * b)}<br>Zusammen: <b>${lin(k * a, k * b)}</b>` + (k < 0 ? "<br>Vorzeichenregel: Minus mal Minus ergibt Plus, Minus mal Plus ergibt Minus." : "") + "<br>Häufiger Fehler: nur das erste Glied malnehmen.");
    },
    minusBracket() {
      const a = R(2, 9), b = RNZ(-8, 8), c = R(1, 9);
      // c x − (a x + b)
      const right = lin(c - a, -b);
      const wrong = [lin(c - a, b), lin(c + a, -b), lin(c + a, b)];
      return mcUnique(`Vereinfache: ${c === 1 ? "" : c}x − (${lin(a, b)})`, right, wrong,
        `Regel: Ein Minus vor der Klammer dreht <b>jedes</b> Vorzeichen in der Klammer um, wenn die Klammer wegfällt.<br>1. Klammer auflösen: −(${lin(a, b)}) = −${a}x ${b > 0 ? "−" : "+"} ${Math.abs(b)}<br>2. Zusammen: ${c === 1 ? "" : c}x − ${a}x ${b > 0 ? "−" : "+"} ${Math.abs(b)}<br>3. x-Glieder zusammenfassen: ${c} − ${a} = ${m(c - a)} → <b>${right}</b><br>Häufiger Fehler: nur das erste Vorzeichen umdrehen.`);
    },
    factor() {
      const k = R(2, 9), a = R(1, 7), b = RNZ(-9, 9);
      if (gcd(a, b) !== 1) return G.factor();
      const right = `${k}(${lin(a, b)})`;
      const wrong = [`${k}(${lin(a * k, b)})`, `${k}x(${lin(a, b)})`, `${k}(${lin(a, b * k)})`];
      return mcUnique(`Klammere den größten gemeinsamen Faktor aus: ${lin(k * a, k * b)}`, right, wrong,
        `Ausklammern ist das Gegenteil von Ausmultiplizieren.<br>1. Größte Zahl suchen, durch die beide Glieder teilbar sind: ${k * a} und ${Math.abs(k * b)} sind beide durch ${k} teilbar → ${k}<br>2. Jedes Glied durch ${k} teilen: ${k * a}x : ${k} = ${a === 1 ? "" : a}x und ${m(k * b)} : ${k} = ${m(b)}<br>3. Ergebnis: <b>${right}</b><br>Probe: ${k} · ${a === 1 ? "" : a}x = ${k * a}x und ${k} · ${pz(b)} = ${m(k * b)} ✓`);
    },
    binom() {
      const a = R(1, 9), kind = pick([1, 2, 3]);
      if (kind === 1) return mcUnique(`(x + ${a})² = ?`, poly([[1, "x²"], [2 * a, "x"], [a * a, ""]]),
        [poly([[1, "x²"], [a * a, ""]]), poly([[1, "x²"], [a, "x"], [a * a, ""]]), poly([[1, "x²"], [2 * a, "x"], [2 * a, ""]])],
        `1. binomische Formel: (a + b)² = a² + 2ab + b²<br>Hier ist a = x und b = ${a}.<br>(x + ${a})² = x² + 2 · x · ${a} + ${a}² = <b>${poly([[1, "x²"], [2 * a, "x"], [a * a, ""]])}</b><br>Häufiger Fehler: x² + ${a * a} schreiben und das mittlere Glied vergessen.`);
      if (kind === 2) return mcUnique(`(x − ${a})² = ?`, poly([[1, "x²"], [-2 * a, "x"], [a * a, ""]]),
        [poly([[1, "x²"], [-(a * a), ""]]), poly([[1, "x²"], [-2 * a, "x"], [-(a * a), ""]]), poly([[1, "x²"], [2 * a, "x"], [a * a, ""]])],
        `2. binomische Formel: (a − b)² = a² − 2ab + b²<br>Hier ist a = x und b = ${a}.<br>(x − ${a})² = x² − 2 · x · ${a} + ${a}² = <b>${poly([[1, "x²"], [-2 * a, "x"], [a * a, ""]])}</b><br>Häufiger Fehler: Das mittlere Glied −${2 * a}x vergessen.`);
      return mcUnique(`(x + ${a})(x − ${a}) = ?`, poly([[1, "x²"], [-(a * a), ""]]),
        [poly([[1, "x²"], [a * a, ""]]), poly([[1, "x²"], [-2 * a, "x"], [-(a * a), ""]]), poly([[1, "x²"], [-2 * a, ""]])],
        `3. binomische Formel: (a + b)(a − b) = a² − b²<br>Hier ist a = x und b = ${a}: x² − ${a}² = <b>x² − ${a * a}</b><br>Warum: Ausmultipliziert ergibt sich x² − ${a === 1 ? "" : a}x + ${a === 1 ? "" : a}x − ${a * a}, die mittleren Glieder heben sich auf.`);
    },
    termValue() {
      const a = RNZ(-4, 5), b = RNZ(-6, 6), c = R(-9, 9), x = RNZ(-4, 4);
      const val = a * x * x + b * x + c;
      return { t: "num", q: `Berechne ${poly([[a, "x²"], [b, "x"], [c, ""]])} für x = ${m(x)}`, a: val,
        sol: `1. Für jedes x die Zahl ${m(x)} einsetzen, immer in Klammern:<br>${a === 1 ? "" : a === -1 ? "−" : m(a) + " · "}(${m(x)})² ${b < 0 ? "−" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b) + " · "}(${m(x)}) ${c < 0 ? "−" : "+"} ${Math.abs(c)}<br>2. Zuerst die Potenz: (${m(x)})² = ${x * x}<br>3. Dann Punktrechnung: ${a === 1 ? "" : m(a) + " · "}${x * x} = ${m(a * x * x)} und ${m(b)} · ${pz(x)} = ${m(b * x)}<br>4. Zum Schluss Strichrechnung: ${m(a * x * x)} ${b * x < 0 ? "−" : "+"} ${Math.abs(b * x)} ${c < 0 ? "−" : "+"} ${Math.abs(c)} = <b>${m(val)}</b>${x < 0 ? `<br>Achtung: (${m(x)})² ist ${x * x}, nicht ${m(-(x * x))}. Minus mal Minus ergibt Plus.` : ""}` };
    },

    // ---------- Lineare Gleichungen ----------
    lin1() {
      const a = RNZ(-9, 9), x = R(-10, 12), b = R(-20, 20);
      const c = a * x + b;
      return { t: "num", q: `Löse nach x auf: ${lin(a, b)} = ${m(c)}`, a: x,
        sol: `Ziel: x allein auf einer Seite. Was du links machst, machst du auch rechts (Waage bleibt im Gleichgewicht).<br>${b !== 0 ? `1. Die ${m(b)} wegschaffen: ${b > 0 ? `${b} abziehen` : `${Math.abs(b)} addieren`} auf beiden Seiten → ${a === 1 ? "" : a === -1 ? "−" : m(a)}x = ${m(c)} ${b > 0 ? "−" : "+"} ${Math.abs(b)} = ${m(c - b)}<br>` : ""}${a !== 1 ? `${b !== 0 ? "2" : "1"}. Durch ${m(a)} teilen: x = ${m(c - b)} : ${pz(a)} = <b>${m(x)}</b><br>` : `Fertig: x = <b>${m(x)}</b><br>`}Probe: ${a === 1 ? "" : m(a) + " · "}${pz(x)} ${b < 0 ? "−" : "+"} ${Math.abs(b)} = ${m(c)} ✓` };
    },
    lin2() {
      const x = R(-8, 10); let a = RNZ(-6, 9), c = RNZ(-6, 9);
      while (a === c) c = RNZ(-6, 9);
      const b = R(-15, 15), d = (a - c) * x + b;
      return { t: "num", q: `Löse: ${lin(a, b)} = ${lin(c, d)}`, a: x,
        sol: `Ziel: x allein auf eine Seite bringen. Was du auf einer Seite machst, machst du auch auf der anderen.<br>1. ${c < 0 ? `+ ${-c === 1 ? "" : -c}x` : `− ${c === 1 ? "" : c}x`} auf beiden Seiten (x-Glieder nach links): ${lin(a - c, b)} = ${m(d)}<br>2. ${b < 0 ? `+ ${-b}` : `− ${b}`} auf beiden Seiten (Zahlen nach rechts): ${lin(a - c, 0)} = ${m(d - b)}<br>3. Durch ${m(a - c)} teilen: x = ${m(d - b)} : ${m(a - c)} = <b>${m(x)}</b><br>Probe: Setze ${m(x)} links und rechts ein, beide Seiten müssen gleich sein.` };
    },
    linBracket() {
      const x = R(-6, 9), k = RNZ(-4, 5), p = RNZ(-6, 6), c = RNZ(-5, 5);
      if (k === c) return G.linBracket();
      const d = k * (x + p) - c * x;
      return { t: "num", q: `Löse: ${m(k)}(${lin(1, p)}) = ${lin(c, d)}`, a: x,
        sol: `1. Klammer auflösen: Die Zahl vor der Klammer mit jedem Glied in der Klammer malnehmen: ${lin(k, k * p)} = ${lin(c, d)}<br>2. x-Glieder nach links, Zahlen nach rechts: ${lin(k - c, 0)} = ${m(d - k * p)}<br>3. Durch ${m(k - c)} teilen: x = <b>${m(x)}</b>` };
    },
    linFrac() {
      let a = R(2, 9), b = R(-9, 9), c = R(-9, 15);
      if ((c - b) % a === 0) c += 1;
      return { t: "frac", simplest: true, q: `Löse: ${a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)} = ${m(c)} <span class="muted small">(als Bruch, z. B. 7/3)</span>`, a: simp(c - b, a),
        sol: `Ziel: x allein auf einer Seite.<br>1. ${b < 0 ? `+ ${-b}` : `− ${b}`} auf beiden Seiten: ${a}x = ${m(c - b)}<br>2. Durch ${a} teilen: x = ${F(m(c - b), a)}` + (gcd(c - b, a) > 1 ? `<br>3. Kürzen: ${FS(c - b, a)}` : "") + `<br>Das Ergebnis geht nicht glatt auf, deshalb bleibt es als Bruch stehen.` };
    },
    costText() {
      const fix = pick([200, 500, 800, 1200, 2000]), v = pick([2, 4, 5, 8, 12, 15]), x = R(20, 200);
      const K = fix + v * x;
      return { t: "num", q: `Ein Betrieb hat Fixkosten von ${eur(fix)} und variable Kosten von ${eur(v)} je Stück. Die Gesamtkosten betragen ${eur(K)}. Wie viele Stück wurden produziert?`, a: x, unit: "Stück",
        sol: `Gesamtkosten = Fixkosten + variable Kosten je Stück · Menge: K(x) = ${fix} + ${v}x<br>1. Gleichung aufstellen: ${fix} + ${v}x = ${K}<br>2. Fixkosten abziehen: ${v}x = ${K} − ${fix} = ${K - fix}<br>3. Durch ${v} teilen: x = ${K - fix} : ${v} = <b>${x} Stück</b><br>Probe: ${fix} + ${v} · ${x} = ${K} ✓` };
    },
    linSpecial() {
      return pick([
        { t: "mc", q: "Wie viele Lösungen hat 2x + 4 = 2(x + 2)?", a: 0, opts: ["Unendlich viele", "Keine", "Genau eine: x = 0", "Genau eine: x = 2"], sol: "1. Rechts ausmultiplizieren: 2(x + 2) = 2x + 4.<br>2. Jetzt steht da 2x + 4 = 2x + 4. Beide Seiten sind immer gleich.<br>3. 2x abziehen ergibt 4 = 4, das stimmt immer. Also ist <b>jede Zahl eine Lösung</b> (unendlich viele).<br>Probe: x = 0 → 4 = 4 ✓, x = 10 → 24 = 24 ✓" },
        { t: "mc", q: "Wie viele Lösungen hat 3x + 1 = 3x + 5?", a: 0, opts: ["Keine", "Unendlich viele", "Genau eine: x = 4", "Genau eine: x = 0"], sol: "1. 3x auf beiden Seiten abziehen: 1 = 5.<br>2. x ist verschwunden und übrig bleibt eine falsche Aussage. Egal was man für x einsetzt, links ist es immer 4 weniger als rechts.<br>Also <b>keine Lösung</b>. (Bild: zwei parallele Geraden, die sich nie schneiden.)" },
      ]);
    },
  };

  // Auswahlaufgabe mit eindeutigen Antworten
  function mcUnique(q, right, wrongs, sol) {
    const opts = [right];
    for (const w of wrongs) if (!opts.includes(w)) opts.push(w);
    return { t: "mc", q, a: 0, opts, sol };
  }

  const L = (id, title, topic, learn, ex) => ({ id, title, topic, learn, ex });

  const units = [
    {
      id: "m1", title: "Rechnen-Grundlagen", desc: "Brüche, Potenzen, Wurzeln, Logarithmen",
      lessons: [
        L("m1-brueche-1", "Brüche kürzen und erweitern", "brueche", [
          { h: "Was ist ein Bruch?", html: `<p>Ein Bruch ist eine Division: ${F(3, 4)} bedeutet 3 : 4 = 0,75.</p><p>Oben steht der <b>Zähler</b>, unten der <b>Nenner</b>. Der Nenner sagt, in wie viele Teile das Ganze geteilt wird, der Zähler, wie viele Teile man nimmt.</p>` },
          { h: "Erweitern", html: `<p>Zähler und Nenner mit <b>derselben</b> Zahl malnehmen. Der Wert bleibt gleich.</p><p class="ex">${F(2, 3)} = ${F("2 · 4", "3 · 4")} = ${F(8, 12)}</p><p>Das brauchst du, um Brüche auf den gleichen Nenner zu bringen.</p>` },
          { h: "Kürzen", html: `<p>Zähler und Nenner durch <b>dieselbe</b> Zahl teilen. Vollständig gekürzt ist ein Bruch, wenn du durch den größten gemeinsamen Teiler (ggT) teilst.</p><p class="ex">${F(18, 24)} → ggT ist 6 → ${F(3, 4)}</p><p><b>Teilbarkeit schnell prüfen:</b> durch 2 bei gerader Zahl, durch 3 wenn die Quersumme durch 3 teilbar ist, durch 5 bei Endung 0 oder 5.</p>` },
          { h: "Brüche und Dezimalzahlen", html: `<p>Diese solltest du auswendig kennen:</p><table class="mini"><tr><td>${F(1, 2)}</td><td>0,5</td><td>${F(1, 4)}</td><td>0,25</td></tr><tr><td>${F(3, 4)}</td><td>0,75</td><td>${F(1, 5)}</td><td>0,2</td></tr><tr><td>${F(1, 8)}</td><td>0,125</td><td>${F(1, 3)}</td><td>≈ 0,333</td></tr></table><p class="tip">Eingabe in der App: Brüche als <b>3/4</b>, Dezimalzahlen mit Komma oder Punkt.</p>` },
        ], ["fracSimplify", "fracSimplify", "fracExtend", "fracToDec", "fracSimplify", "fracExtend", "fracToDec",
          { t: "mc", q: `Welcher Bruch hat denselben Wert wie ${F(4, 6)}?`, a: 0, opts: [F(10, 15), F(4, 9), F(6, 8), F(8, 10)], sol: `${F(4, 6)} = ${F(2, 3)} und ${F(10, 15)} = ${F(2, 3)} (mit 5 gekürzt).` }]),

        L("m1-brueche-2", "Brüche addieren und subtrahieren", "brueche", [
          { h: "Gleicher Nenner", html: `<p>Nur die Zähler addieren, der Nenner bleibt.</p><p class="ex">${F(2, 7)} + ${F(3, 7)} = ${F(5, 7)}</p><p class="warn">Nie die Nenner addieren: ${F(1, 2)} + ${F(1, 2)} ist 1, nicht ${F(2, 4)}.</p>` },
          { h: "Verschiedene Nenner", html: `<p>Erst auf einen <b>gemeinsamen Nenner</b> erweitern. Am einfachsten ist der Hauptnenner, das kleinste gemeinsame Vielfache (kgV).</p><p class="ex">${F(1, 4)} + ${F(1, 6)}<br>kgV(4, 6) = 12<br>${F(3, 12)} + ${F(2, 12)} = ${F(5, 12)}</p><p>Notlösung: Nenner einfach malnehmen (4 · 6 = 24) und am Ende kürzen.</p>` },
          { h: "Ganze und gemischte Zahlen", html: `<p>Ganze Zahl als Bruch schreiben: 3 = ${F(12, 4)}</p><p class="ex">3 − ${F(1, 4)} = ${F(12, 4)} − ${F(1, 4)} = ${F(11, 4)}</p><p>Gemischte Zahl in unechten Bruch: 2 ${F(1, 2)} = ${F(5, 2)} (2 · 2 + 1 = 5)</p>` },
        ], ["fracAddSame", "fracAdd", "fracAdd", "fracSub", "fracAdd", "fracSub", "wholeMinusFrac", "mixedToImproper"]),

        L("m1-brueche-3", "Brüche multiplizieren und dividieren", "brueche", [
          { h: "Multiplizieren", html: `<p>Zähler mal Zähler, Nenner mal Nenner. Kein gemeinsamer Nenner nötig.</p><p class="ex">${F(2, 3)} · ${F(3, 5)} = ${F(6, 15)} = ${F(2, 5)}</p><p>Tipp: vorher über Kreuz kürzen, dann bleiben die Zahlen klein.</p>` },
          { h: "Dividieren", html: `<p>Durch einen Bruch teilen heißt: mit dem <b>Kehrwert</b> malnehmen. Den Kehrwert bekommst du, wenn du Zähler und Nenner vertauschst.</p><p class="ex">${F(3, 4)} : ${F(1, 2)} = ${F(3, 4)} · ${F(2, 1)} = ${F(6, 4)} = ${F(3, 2)}</p>` },
          { h: "Bruchteil einer Menge", html: `<p>„${F(3, 4)} von 60“ heißt ${F(3, 4)} · 60.</p><p class="ex">60 : 4 = 15, 15 · 3 = 45</p><p>Das kommt in BWL ständig vor, z. B. bei Anteilen und Quoten.</p>` },
        ], ["fracMul", "fracMul", "fracDiv", "fracDiv", "fracOf", "fracMul", "fracDiv", "fracOf"]),

        L("m1-potenzen", "Potenzen und Potenzgesetze", "potenzen", [
          { h: "Was ist eine Potenz?", html: `<p>a${sup("n")} heißt: a wird n-mal mit sich selbst malgenommen.</p><p class="ex">2${sup(5)} = 2 · 2 · 2 · 2 · 2 = 32</p><p>a ist die <b>Basis</b>, n der <b>Exponent</b>.</p><p>Sonderfälle: a${sup(0)} = 1 und a${sup(1)} = a</p>` },
          { h: "Negative Exponenten und Basis", html: `<p>Negativer Exponent → Kehrwert: 2${sup(-3)} = ${F(1, "2" + sup(3))} = ${F(1, 8)}</p><p>Negative Basis: Gerader Exponent ergibt ein positives Ergebnis, ungerader ein negatives.</p><p class="ex">(−2)${sup(4)} = 16, (−2)${sup(3)} = −8</p><p class="warn">−2${sup(4)} ohne Klammer ist −16, denn die Potenz wird zuerst gerechnet.</p>` },
          { h: "Die Potenzgesetze", html: `<table class="mini rules"><tr><td>a${sup("m")} · a${sup("n")}</td><td>= a<sup>m+n</sup></td></tr><tr><td>${F("a" + sup("m"), "a" + sup("n"))}</td><td>= a<sup>m−n</sup></td></tr><tr><td>(a${sup("m")})${sup("n")}</td><td>= a<sup>m·n</sup></td></tr><tr><td>a${sup("n")} · b${sup("n")}</td><td>= (a·b)${sup("n")}</td></tr></table><p class="warn">Es gibt kein Gesetz für a${sup("m")} + a${sup("n")}.</p>` },
          { h: "Zehnerpotenzen", html: `<p>Große und kleine Zahlen schreibt man mit Zehnerpotenzen:</p><p class="ex">45.000 = 4,5 · 10${sup(4)}<br>0,003 = 3 · 10${sup(-3)}</p><p>Komma nach links → positiver Exponent, nach rechts → negativer.</p>` },
        ], ["powEval", "powEval", "powNeg", "powLawMul", "powLawDiv", "powLawPow", "sci", "powMc"]),

        L("m1-wurzeln", "Wurzeln", "wurzeln", [
          { h: "Quadratwurzel", html: `<p>√a ist die nicht negative Zahl, die mit sich selbst malgenommen a ergibt.</p><p class="ex">√49 = 7, denn 7 · 7 = 49</p><p>Lerne die Quadratzahlen bis 20² = 400 auswendig, das spart in Klausuren viel Zeit.</p>` },
          { h: "Rechenregeln", html: `<p>√a · √b = √(a · b), z. B. √2 · √8 = √16 = 4</p><p>Teilweise Wurzelziehen: √50 = √(25 · 2) = 5√2</p><p class="warn">√(a + b) ist <b>nicht</b> √a + √b. Beispiel: √(9 + 16) = 5, aber √9 + √16 = 7.</p>` },
          { h: "Wurzeln als Potenzen", html: `<p>Jede Wurzel lässt sich als Potenz mit Bruch im Exponenten schreiben:</p><p class="ex"><sup>n</sup>√a = a<sup>1/n</sup><br><sup>n</sup>√a${sup("m")} = a<sup>m/n</sup></p><p>Dann gelten alle Potenzgesetze. Beispiel: 8<sup>2/3</sup> = (<sup>3</sup>√8)² = 2² = 4</p><p>Das ist wichtig für Ableitungen im Studium.</p>` },
        ], ["sqrtSq", "sqrtSq", "sqrtProd", "sqrtPartial", "cbrt", "rootAsPow", "fracPow",
          { t: "mc", q: "Welche Aussage ist richtig?", a: 0, opts: ["√(4 · 9) = √4 · √9", "√(4 + 9) = √4 + √9", "√(−9) = −3", "√9 = ±3"], sol: "Wurzeln darf man bei Produkten aufteilen, bei Summen nicht. √9 ist 3 (nicht ±3), und die Wurzel aus einer negativen Zahl ist in den reellen Zahlen nicht definiert." }]),

        L("m1-log", "Logarithmen", "log", [
          { h: "Die Frage hinter dem Logarithmus", html: `<p>log<sub>b</sub>(x) fragt: <b>b hoch wie viel ergibt x?</b></p><p class="ex">log<sub>2</sub>(8) = 3, denn 2${sup(3)} = 8</p><p>Der Logarithmus ist also die Umkehrung der Potenz. Er hilft, wenn das x im Exponenten steht.</p>` },
          { h: "Wichtige Logarithmen", html: `<p><b>lg</b> = Logarithmus zur Basis 10: lg(1000) = 3</p><p><b>ln</b> = Logarithmus zur Basis e ≈ 2,718 (natürlicher Logarithmus)</p><p>Immer gilt: log(1) = 0 und log<sub>b</sub>(b) = 1</p><p>log<sub>2</sub>(${F(1, 8)}) = −3, denn 2${sup(-3)} = ${F(1, 8)}</p>` },
          { h: "Logarithmengesetze", html: `<table class="mini rules"><tr><td>log(a · b)</td><td>= log a + log b</td></tr><tr><td>log(a : b)</td><td>= log a − log b</td></tr><tr><td>log(a${sup("n")})</td><td>= n · log a</td></tr></table>` },
          { h: "Exponentialgleichungen lösen", html: `<p>Steht x im Exponenten, nimmt man auf beiden Seiten den Logarithmus:</p><p class="ex">1,05<sup>n</sup> = 2<br>n · ln(1,05) = ln(2)<br>n = ln(2) : ln(1,05) ≈ 14,2</p><p>Bei 5 % Zinsen verdoppelt sich Geld also in gut 14 Jahren. Den Taschenrechner brauchst du hier.</p>` },
        ], ["logEval", "logEval", "logNeg", "lgEval", "expSolve", "logLawMc", "expSolve", "doubling"]),
      ],
    },
    {
      id: "m2", title: "Prozente, Zinsen, Terme", desc: "Wirtschaftliches Rechnen und Algebra",
      lessons: [
        L("m2-prozent", "Prozentrechnung", "prozent", [
          { h: "Die drei Größen", html: `<p><b>Grundwert G</b>: das Ganze (100 %)<br><b>Prozentsatz p</b>: der Anteil in %<br><b>Prozentwert W</b>: der Anteil als Zahl</p><p class="ex">W = G · p / 100</p><p>Daraus folgt: p = W / G · 100 und G = W / p · 100</p>` },
          { h: "Erhöhen und Senken mit Faktor", html: `<p>Schneller als „erst Prozent ausrechnen, dann addieren“:</p><p class="ex">+ 19 % → · 1,19<br>− 20 % → · 0,80</p><p>Rückwärts teilt man durch den Faktor. Brutto 119 € : 1,19 = 100 € netto.</p><p class="warn">Netto ist nicht Brutto minus 19 % von Brutto.</p>` },
          { h: "Typische Fallen", html: `<p><b>Nacheinander:</b> +10 % und dann −10 % ergibt 1,1 · 0,9 = 0,99, also 1 % weniger als vorher.</p><p><b>Prozentpunkte:</b> Steigt ein Zinssatz von 2 % auf 3 %, ist das +1 Prozentpunkt, aber +50 %.</p>` },
        ], ["pctValue", "pctRate", "pctBase", "pctUp", "pctDown", "netto", "pctTwice",
          { t: "mc", q: "Die Arbeitslosenquote steigt von 5 % auf 6 %. Was stimmt?", a: 0, opts: ["Sie steigt um 1 Prozentpunkt bzw. um 20 %", "Sie steigt um 1 % bzw. um 1 Prozentpunkt", "Sie steigt um 20 Prozentpunkte bzw. um 1 %", "Sie steigt um 1 Prozentpunkt bzw. um 16,7 %"], sol: "Zwei verschiedene Fragen: Um wie viele Punkte hat sich die Zahl verändert, und um wie viel Prozent im Verhältnis zum alten Wert?<br>1. Absolut: 6 % − 5 % = <b>1 Prozentpunkt</b> (Prozentpunkte = einfache Differenz zweier Prozentzahlen)<br>2. Relativ: Die Änderung 1 im Verhältnis zum alten Wert 5: 1 / 5 = 0,2 = <b>20 %</b><br>„Steigt um 1 %“ wäre falsch: Das hieße 5 % · 1,01 = 5,05 %." }]),

        L("m2-zinsen", "Zinsrechnung und Zinseszins", "zins", [
          { h: "Einfache Zinsen", html: `<p>Zinsen für ein Jahr: <b>Z = K · p / 100</b></p><p>Für Monate: Z = K · p/100 · m/12</p><p class="ex">3.000 € zu 4 % für 6 Monate:<br>3.000 · 0,04 · 6/12 = 60 €</p>` },
          { h: "Zinseszins", html: `<p>Werden die Zinsen mitverzinst, wächst das Kapital mit dem <b>Zinsfaktor q = 1 + p/100</b>:</p><p class="ex">K<sub>n</sub> = K<sub>0</sub> · q<sup>n</sup></p><p>1.000 € zu 5 % für 10 Jahre: 1.000 · 1,05${sup(10)} ≈ 1.628,89 €</p>` },
          { h: "Abzinsen (Barwert)", html: `<p>Rückwärts gefragt: Wie viel ist ein späterer Betrag <b>heute</b> wert?</p><p class="ex">K<sub>0</sub> = K<sub>n</sub> : q<sup>n</sup></p><p>Das ist die Grundlage der Investitionsrechnung (Kapitalwertmethode), die im Studium drankommt.</p>` },
        ], ["simpleInt", "monthInt", "qMc", "compound", "compound", "presentValue", "doubling", "simpleInt"]),

        L("m2-terme", "Terme umformen", "terme", [
          { h: "Zusammenfassen", html: `<p>Nur <b>gleichartige</b> Glieder darf man addieren:</p><p class="ex">3x + 2y − x + 5y = 2x + 7y</p><p class="warn">x und x² sind nicht gleichartig.</p>` },
          { h: "Ausmultiplizieren und Minus vor Klammern", html: `<p>Jedes Glied in der Klammer wird mit dem Faktor davor malgenommen:</p><p class="ex">3(2x − 5) = 6x − 15</p><p>Minus vor der Klammer dreht alle Vorzeichen um:</p><p class="ex">5x − (2x − 3) = 5x − 2x + 3 = 3x + 3</p>` },
          { h: "Ausklammern", html: `<p>Umgekehrt: Gemeinsamen Faktor nach vorne ziehen.</p><p class="ex">12x + 18 = 6(2x + 3)</p><p>Probe: wieder ausmultiplizieren.</p>` },
          { h: "Binomische Formeln", html: `<table class="mini rules"><tr><td>(a + b)²</td><td>= a² + 2ab + b²</td></tr><tr><td>(a − b)²</td><td>= a² − 2ab + b²</td></tr><tr><td>(a + b)(a − b)</td><td>= a² − b²</td></tr></table><p class="warn">(a + b)² ist nicht a² + b².</p>` },
        ], ["combine", "expand", "expand", "minusBracket", "factor", "binom", "binom", "termValue"]),

        L("m2-lingl", "Lineare Gleichungen", "lingl", [
          { h: "Das Prinzip", html: `<p>Eine Gleichung ist wie eine Waage. Was du links machst, musst du auch rechts machen (Äquivalenzumformung).</p><p class="ex">3x + 5 = 20 &nbsp;| − 5<br>3x = 15 &nbsp;| : 3<br>x = 5</p>` },
          { h: "Der Ablauf", html: `<ol><li>Klammern auflösen</li><li>x-Glieder auf eine Seite, Zahlen auf die andere</li><li>Durch die Zahl vor x teilen</li><li>Probe: Ergebnis einsetzen</li></ol>` },
          { h: "Sonderfälle", html: `<p>Fällt x ganz weg, gibt es zwei Möglichkeiten:</p><p>Eine wahre Aussage (z. B. 4 = 4) → <b>unendlich viele</b> Lösungen.<br>Eine falsche Aussage (z. B. 1 = 5) → <b>keine</b> Lösung.</p>` },
          { h: "Anwendung: Kostenfunktion", html: `<p>In BWL sehr häufig: <b>K(x) = K<sub>fix</sub> + k<sub>v</sub> · x</b></p><p class="ex">K(x) = 500 + 4x. Bei 1.300 € Kosten:<br>500 + 4x = 1.300 → x = 200 Stück</p>` },
        ], ["lin1", "lin1", "lin2", "linBracket", "linFrac", "costText", "linSpecial", "lin2"]),
      ],
    },
    { id: "m3", title: "Gleichungen und Funktionen", desc: "Quadratische Gleichungen, Funktionen, Gleichungssysteme", soon: "Folgt bald", lessons: [] },
    { id: "m4", title: "Analysis für die Wirtschaft", desc: "Ableitungen, Extremwerte, Kosten- und Gewinnfunktionen", soon: "Folgt bald", lessons: [] },
    { id: "m5", title: "Statistik, Logik und Mengen", desc: "Mittelwert, Streuung, Aussagenlogik – Vorbereitung auf Algorithmische Mathematik", soon: "Folgt bald", lessons: [] },
  ];

  // ---------- Einstufungstest ----------
  const placement = {
    topics: [
      { id: "brueche", name: "Bruchrechnung", q: ["fracAdd", "fracDiv"] },
      { id: "potenzen", name: "Potenzen", q: ["powNeg", "powLawDiv"] },
      { id: "wurzeln", name: "Wurzeln", q: ["sqrtProd", "fracPow"] },
      { id: "log", name: "Logarithmen", q: ["logEval", "logNeg"] },
      { id: "prozent", name: "Prozentrechnung", q: ["netto", "pctRate"] },
      { id: "zins", name: "Zinsrechnung", q: ["monthInt", "compound"] },
      { id: "terme", name: "Terme umformen", q: ["minusBracket", "binom"] },
      { id: "lingl", name: "Lineare Gleichungen", q: ["lin2", "linBracket"] },
      { id: "quadgl", name: "Quadratische Gleichungen", future: true, q: [
        { t: "num", q: "Löse x² − 5x + 6 = 0. Wie lautet die größere Lösung?", a: 3, sol: "Weg 1 (Zerlegen): Gesucht sind zwei Zahlen mit Produkt 6 und Summe 5 → 2 und 3. Also (x − 2)(x − 3) = 0. Ein Produkt ist 0, wenn ein Faktor 0 ist → x = 2 oder x = 3.<br>Weg 2 (p-q-Formel): p = −5, q = 6. x = 2,5 ± √(6,25 − 6) = 2,5 ± 0,5 → 3 oder 2.<br>Größere Lösung: <b>3</b><br>Probe: 3² − 5 · 3 + 6 = 9 − 15 + 6 = 0 ✓" },
        { t: "mc", q: "Welche Lösungen hat x² = 49?", a: 0, opts: ["x = 7 und x = −7", "nur x = 7", "x = 24,5", "keine"], sol: "Gesucht: Welche Zahl mal sich selbst ergibt 49?<br>7 · 7 = 49, aber auch (−7) · (−7) = 49, denn Minus mal Minus ergibt Plus.<br>Also <b>x = 7 und x = −7</b>. Beim Wurzelziehen aus einer Gleichung immer an beide Vorzeichen denken (x = ±√49).<br>x = 24,5 wäre falsch: Das ist 49 : 2, Quadrieren ist aber nicht „mal 2“." }] },
      { id: "funktionen", name: "Funktionen", future: true, q: [
        { t: "num", q: "f(x) = 2x + 3. Berechne f(4).", a: 11, sol: "f(4) heißt: Für x die Zahl 4 einsetzen.<br>1. Einsetzen: f(4) = 2 · 4 + 3<br>2. Punkt vor Strich: 2 · 4 = 8<br>3. Dann addieren: 8 + 3 = <b>11</b>" },
        { t: "num", q: "Eine Gerade geht durch (0 | 1) und (2 | 7). Wie groß ist die Steigung?", a: 3, sol: "Steigung = Höhenunterschied geteilt durch Seitenunterschied: m = (y₂ − y₁) / (x₂ − x₁)<br>1. Höhenunterschied: 7 − 1 = 6<br>2. Seitenunterschied: 2 − 0 = 2<br>3. m = 6 / 2 = <b>3</b><br>Bedeutung: Geht man 1 nach rechts, geht es 3 nach oben." }] },
      { id: "ableitung", name: "Ableitungen", future: true, q: [
        { t: "mc", q: "Was ist die Ableitung von f(x) = x³?", a: 0, opts: ["3x²", "x²", "3x³", "x⁴ / 4"], sol: "Potenzregel: (x<sup>n</sup>)' = n · x<sup>n−1</sup><br>1. Der Exponent 3 kommt nach vorne als Faktor: 3 · x<sup>…</sup><br>2. Oben wird 1 abgezogen: 3 − 1 = 2<br>Ergebnis: <b>3x²</b><br>x⁴ / 4 wäre die Stammfunktion (die Umkehrung), nicht die Ableitung." },
        { t: "num", q: "Gewinn G(x) = −x² + 10x. Bei welcher Menge x ist der Gewinn am größten?", a: 5, sol: "Am höchsten Punkt ist die Steigung 0. Darum: Ableitung gleich 0 setzen.<br>1. Ableiten: G'(x) = −2x + 10<br>2. Gleich 0: −2x + 10 = 0 → 10 = 2x → x = <b>5</b><br>3. Maximum? G''(x) = −2 ist negativ → ja, Hochpunkt.<br>Gewinn dort: G(5) = −25 + 50 = 25." }] },
      { id: "lgs", name: "Gleichungssysteme", future: true, q: [
        { t: "num", q: "x + y = 10 und x − y = 2. Wie groß ist x?", a: 6, sol: "Additionsverfahren: Beim Addieren der beiden Gleichungen fällt y weg (+y und −y).<br>1. (x + y) + (x − y) = 10 + 2 → 2x = 12<br>2. Durch 2 teilen: x = <b>6</b><br>3. y aus der ersten Gleichung: 6 + y = 10 → y = 4<br>Probe: 6 − 4 = 2 ✓" },
        { t: "num", q: "2x + y = 7 und x = 2. Wie groß ist y?", a: 3, sol: "Einsetzungsverfahren: x ist schon bekannt (x = 2), also einfach in die andere Gleichung einsetzen.<br>1. 2 · 2 + y = 7 → 4 + y = 7<br>2. 4 abziehen: y = <b>3</b><br>Probe: 2 · 2 + 3 = 7 ✓" }] },
      { id: "statistik", name: "Beschreibende Statistik", future: true, q: [
        { t: "num", q: "Mittelwert von 2, 4, 6, 8 und 15?", a: 7, sol: "Mittelwert = Summe aller Werte geteilt durch ihre Anzahl.<br>1. Summe: 2 + 4 + 6 + 8 + 15 = 35<br>2. Anzahl: 5 Werte<br>3. 35 : 5 = <b>7</b><br>Auffällig: Der Ausreißer 15 zieht den Mittelwert nach oben (der Median wäre 6)." },
        { t: "num", q: "Median von 3, 9, 1, 7, 5?", a: 5, sol: "Der Median ist der Wert in der Mitte, wenn man alle Werte der Größe nach ordnet.<br>1. Sortieren: 1, 3, 5, 7, 9<br>2. 5 Werte: Der 3. steht genau in der Mitte (2 davor, 2 danach) → <b>5</b>" }] },
      { id: "logik", name: "Logik und Mengen", future: true, q: [
        { t: "mc", q: "A = {1, 2, 3}, B = {2, 3, 4}. Was ist A ∩ B (Schnittmenge)?", a: 0, opts: ["{2, 3}", "{1, 2, 3, 4}", "{1, 4}", "{1}"], sol: "Die Schnittmenge A ∩ B enthält nur die Elemente, die in <b>beiden</b> Mengen vorkommen.<br>Prüfen: 1 nur in A, 2 in beiden ✓, 3 in beiden ✓, 4 nur in B.<br>Also A ∩ B = <b>{2, 3}</b><br>{1, 2, 3, 4} wäre die Vereinigung A ∪ B (in A oder B)." },
        { t: "mc", q: "Wann ist die Aussage „A und B“ (A ∧ B) wahr?", a: 0, opts: ["Nur wenn A und B beide wahr sind", "Wenn mindestens eine wahr ist", "Wenn genau eine wahr ist", "Wenn beide falsch sind"], sol: "„A und B“ (A ∧ B) ist nur wahr, wenn <b>beide</b> Teilaussagen wahr sind. Ist auch nur eine falsch, ist das Ganze falsch.<br>Beispiel: „Es regnet und es ist kalt“ stimmt nur, wenn beides zutrifft.<br>„Mindestens eine wahr“ beschreibt dagegen das Oder (A ∨ B)." }] },
    ],
  };

  window.CW_AREAS = window.CW_AREAS || [];
  window.CW_AREAS.push({ id: "mathe", title: "Mathe", short: "Mathe", color: "math", desc: "Grundlage für Wirtschaftsmathematik (Semester 1) und Algorithmische Mathematik (Semester 2)", units, gen: G, placement });
})();
