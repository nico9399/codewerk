// Codewerk – Bereich Algorithmische Mathematik (Vorbereitung auf 61411)
// Themen nach der öffentlichen Modulbeschreibung: Beweismethoden, Abzählen, Binomialkoeffizienten,
// Graphen (Breitensuche, Eulertouren, Valenzsequenzen, minimale aufspannende Bäume, bipartites Matching),
// Zahlkodierung und Rundungsfehler, LU-/Cholesky-Zerlegung, Extremwerte, Newton-Verfahren, Simplex.
(function () {
  const { R, RNZ, pick, shuffle, m, mat } = window.U;
  const pz = (x) => (x < 0 ? "(" + m(x) + ")" : String(x));
  const mc = (q, opts, sol) => ({ t: "mc", q, opts, a: 0, sol });
  const mcF = (q, opts, a, sol) => ({ t: "mc", q, opts, a, sol, fixedOrder: true });
  const multi = (q, opts, a, sol) => ({ t: "multi", q, opts, a, sol });
  const mcU = (q, right, wrongs, sol) => { const opts = [right]; for (const w of wrongs) if (!opts.includes(w)) opts.push(w); return { t: "mc", q, a: 0, opts, sol }; };
  const L = (id, title, learn, ex) => ({ id, title, topic: id, learn, ex });
  const nm = (x) => String(Math.round(x * 1e4) / 1e4).replace(".", ",").replace("-", "−");
  const NODES = "ABCDEFGH".split("");
  const nCr = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); };

  // Zusammenhängender Zufallsgraph: Baum + Zusatzkanten, optional mit Gewichten
  function graph(n, extra, weighted) {
    const V = NODES.slice(0, n), E = [], has = new Set();
    const key = (a, b) => (a < b ? a + b : b + a);
    const add = (a, b) => { const k = key(a, b); if (a === b || has.has(k)) return false; has.add(k); E.push({ a: k[0], b: k[1], w: weighted ? R(1, 12) : 1 }); return true; };
    const order = shuffle(V.slice());
    for (let i = 1; i < n; i++) add(order[i], order[R(0, i - 1)]);
    let tries = 0;
    while (E.length < n - 1 + extra && tries++ < 200) add(pick(V), pick(V));
    if (weighted) { const ws = shuffle([...Array(20).keys()].map((x) => x + 1)).slice(0, E.length); E.forEach((e, i) => (e.w = ws[i])); }
    E.sort((x, y) => (x.a + x.b).localeCompare(y.a + y.b));
    return { V, E };
  }
  // Graph als SVG: Knoten im Kreis, Kanten als Linien, Gewichte mittig
  const drawGraph = (g, w) => {
    const W = 320, H = 230, cx = W / 2, cy = H / 2, r = 88, n = g.V.length, P = {};
    g.V.forEach((v, i) => { const t = -Math.PI / 2 + (2 * Math.PI * i) / n; P[v] = [cx + r * Math.cos(t) * 1.25, cy + r * Math.sin(t)]; });
    const lines = g.E.map((e) => { const [x1, y1] = P[e.a], [x2, y2] = P[e.b]; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; }).join("");
    const wts = w ? g.E.map((e) => { const [x1, y1] = P[e.a], [x2, y2] = P[e.b], mx = (x1 + x2) / 2, my = (y1 + y2) / 2; return `<g class="gw"><rect x="${mx - 11}" y="${my - 9}" width="22" height="18" rx="5"/><text x="${mx}" y="${my + 4.5}">${e.w}</text></g>`; }).join("") : "";
    const nodes = g.V.map((v) => `<g class="gn"><circle cx="${P[v][0]}" cy="${P[v][1]}" r="14"/><text x="${P[v][0]}" y="${P[v][1] + 5}">${v}</text></g>`).join("");
    return `<svg class="graph" viewBox="0 0 ${W} ${H}" role="img" aria-label="Graph mit den Kanten ${g.E.map((e) => `${e.a}–${e.b}${w ? " Gewicht " + e.w : ""}`).join(", ")}"><g class="ge">${lines}</g>${wts}${nodes}</svg>`;
  };
  const drawBip = (Lft, Rgt, edges) => {
    const W = 320, H = 40 + 46 * Math.max(Lft.length, Rgt.length), yL = (i) => 30 + i * 46, yR = (j) => 30 + j * 46;
    const lines = edges.map(([i, j]) => `<line x1="95" y1="${yL(i)}" x2="225" y2="${yR(j)}"/>`).join("");
    const lab = (x, y, t, anchor) => `<g class="gn"><circle cx="${x}" cy="${y}" r="7"/><text class="lbl" x="${anchor === "end" ? x - 12 : x + 12}" y="${y + 5}" style="text-anchor:${anchor}">${t}</text></g>`;
    return `<svg class="graph" viewBox="0 0 ${W} ${H}" role="img" aria-label="Zuordnungsgraph"><g class="ge">${lines}</g>${Lft.map((t, i) => lab(95, yL(i), t, "end")).join("")}${Rgt.map((t, j) => lab(225, yR(j), t, "start")).join("")}</svg>`;
  };
  const edgeList = (g, w) => g.E.map((e) => `<span class="nowrap">${e.a}–${e.b}${w ? ` (${e.w})` : ""}</span>`).join(", ");
  const adj = (g) => { const A = {}; g.V.forEach((v) => (A[v] = [])); g.E.forEach((e) => { A[e.a].push(e.b); A[e.b].push(e.a); }); Object.values(A).forEach((l) => l.sort()); return A; };
  const deg = (g) => { const A = adj(g); return g.V.map((v) => A[v].length); };

  function havelHakimi(seq) {
    let s = seq.slice().sort((a, b) => b - a);
    const steps = [];
    while (s.length && s[0] > 0) {
      const d = s.shift();
      if (d > s.length) { steps.push(`${d} ist größer als die Anzahl der übrigen Knoten → nicht graphisch`); return { ok: false, steps }; }
      for (let i = 0; i < d; i++) s[i]--;
      if (s.some((x) => x < 0)) { steps.push("negative Zahl entstanden → nicht graphisch"); return { ok: false, steps }; }
      s.sort((a, b) => b - a);
      steps.push(`${d} streichen, die nächsten ${d} Werte um 1 senken → (${s.join(", ")})`);
    }
    return { ok: true, steps };
  }

  const G = {
    amGauss() {
      const n = R(10, 200);
      return { t: "num", q: `Berechne 1 + 2 + 3 + … + ${n}.`, a: (n * (n + 1)) / 2,
        sol: `Trick von Gauß: Schreibe die Summe vorwärts und rückwärts untereinander.<br>1 + 2 + … + ${n}<br>${n} + ${n - 1} + … + 1<br>Jedes Paar übereinander ergibt ${n + 1}, und es gibt ${n} Paare. Das ist die doppelte Summe.<br>Formel: n(n + 1)/2 = ${n} · ${n + 1} / 2 = <b>${((n * (n + 1)) / 2).toLocaleString("de-DE")}</b><br>(Im Modul wird diese Formel per vollständiger Induktion bewiesen.)` };
    },
    amOdd() {
      const n = R(5, 40);
      return { t: "num", q: `Berechne 1 + 3 + 5 + … + ${2 * n - 1} (die ersten ${n} ungeraden Zahlen).`, a: n * n,
        sol: `Muster ausprobieren: 1 = 1², 1 + 3 = 4 = 2², 1 + 3 + 5 = 9 = 3², 1 + 3 + 5 + 7 = 16 = 4²<br>Regel: Die Summe der ersten n ungeraden Zahlen ist n². (Bild: Jede ungerade Zahl legt einen Winkel um ein Quadrat und macht es eine Reihe größer.)<br>1. Anzahl: ${2 * n - 1} ist die ${n}. ungerade Zahl, denn 2 · ${n} − 1 = ${2 * n - 1}<br>2. Summe: ${n}² = <b>${n * n}</b><br>(Klassisches Beispiel für einen Beweis per vollständiger Induktion.)` };
    },
    amProduct() {
      const kind = R(0, 2);
      if (kind === 0) { const k = R(3, 6); return { t: "num", q: `Wie viele verschiedene PINs mit ${k} Ziffern (0–9) gibt es?`, a: 10 ** k, sol: `Produktregel: Wenn mehrere Entscheidungen unabhängig nacheinander fallen, werden die Möglichkeiten malgenommen.<br>Jede der ${k} Stellen hat 10 Möglichkeiten (0 bis 9), Wiederholung erlaubt.<br>${Array(k).fill(10).join(" · ")} = 10<sup>${k}</sup> = <b>${(10 ** k).toLocaleString("de-DE")}</b>` }; }
      if (kind === 1) { const a = R(2, 5), b = R(2, 6), c = R(2, 4); return { t: "num", q: `Ein Menü hat ${a} Vorspeisen, ${b} Hauptgerichte und ${c} Desserts. Wie viele verschiedene Menüs (je eins von allem) gibt es?`, a: a * b * c, sol: `Produktregel: Zu jeder Vorspeise passt jedes Hauptgericht, zu jeder dieser Kombinationen jedes Dessert. Also malnehmen.<br>1. Vorspeise und Hauptgericht: ${a} · ${b} = ${a * b} Kombinationen<br>2. Mit Dessert: ${a * b} · ${c} = <b>${a * b * c}</b>` }; }
      const n = R(3, 10); return { t: "num", q: `Wie viele Teilmengen hat eine Menge mit ${n} Elementen?`, a: 2 ** n, sol: `Für jedes der ${n} Elemente gibt es genau 2 Möglichkeiten: in der Teilmenge oder nicht.<br>Produktregel: ${Array(n).fill(2).join(" · ")} = 2<sup>${n}</sup> = <b>${2 ** n}</b><br>Mitgezählt sind die leere Menge (nichts drin) und die ganze Menge (alles drin).` };
    },
    amPigeon() {
      if (R(0, 1)) { const k = R(3, 9); return { t: "num", q: `In einer Schublade liegen Socken in ${k} Farben. Wie viele Socken musst du im Dunkeln mindestens ziehen, damit sicher zwei gleichfarbige dabei sind?`, a: k + 1, sol: `Schubfachprinzip: Verteilt man mehr Dinge als es Fächer gibt, landen in einem Fach mindestens zwei.<br>Hier sind die Farben die Fächer (${k} Stück).<br>1. Schlimmster Fall: Die ersten ${k} Socken haben alle verschiedene Farben. Noch kein Paar.<br>2. Die nächste Socke muss eine Farbe haben, die schon da ist.<br>Also mindestens <b>${k + 1}</b> Socken.` }; }
      const x = R(25, 200); return { t: "num", q: `Ein Betrieb hat ${x} Mitarbeiter. Wie viele Mitarbeiter haben garantiert mindestens im selben Monat Geburtstag?`, a: Math.ceil(x / 12), sol: `Verallgemeinertes Schubfachprinzip: Verteilt man n Dinge auf k Fächer, hat ein Fach mindestens ⌈n/k⌉ Dinge (⌈ ⌉ = aufrunden).<br>Fächer sind die 12 Monate, Dinge die ${x} Mitarbeiter.<br>1. ${x} : 12 = ${nm(x / 12)}<br>2. ${x % 12 === 0 ? `Geht glatt auf: Bei gleichmäßiger Verteilung hat jeder Monat genau ${x / 12}.` : `Aufrunden: Selbst bei möglichst gleichmäßiger Verteilung (${Math.floor(x / 12)} pro Monat = ${Math.floor(x / 12) * 12}) bleiben ${x % 12} übrig, die in irgendeinem Monat dazukommen.`}<br>Also garantiert <b>${Math.ceil(x / 12)}</b> im selben Monat.` };
    },
    amPascal() {
      const n = R(5, 12), k = R(1, n - 1), C = (a, b) => (b < 0 || b > a ? 0 : nCr(a, b)), lhs = C(n, k);
      const cands = [
        [`(${n} über ${k}) = (${n - 1} über ${k}) · 2`, 2 * C(n - 1, k)],
        [`(${n} über ${k}) = (${n - 1} über ${k - 1}) + (${n} über ${k - 1})`, C(n - 1, k - 1) + C(n, k - 1)],
        [`(${n} über ${k}) = (${n - 1} über ${k - 1}) · (${n - 1} über ${k})`, C(n - 1, k - 1) * C(n - 1, k)],
        [`(${n} über ${k}) = (${n - 1} über ${k}) + (${n - 2} über ${k})`, C(n - 1, k) + C(n - 2, k)],
        [`(${n} über ${k}) = (${n + 1} über ${k}) − (${n} über ${k})`, C(n + 1, k) - C(n, k)],
      ].filter(([, v]) => v !== lhs).map(([t]) => t).slice(0, 3);
      return mcU(`Welche Gleichung stimmt (Pascal-Regel)?`, `(${n} über ${k}) = (${n - 1} über ${k - 1}) + (${n - 1} über ${k})`, cands,
        `Pascal-Regel: (n über k) = (n−1 über k−1) + (n−1 über k). Im Pascalschen Dreieck ist jede Zahl die Summe der zwei Zahlen darüber.<br>Warum: Wähle ${k} aus ${n}. Betrachte ein festes Element. Entweder es ist dabei (dann fehlen noch ${k - 1} aus den übrigen ${n - 1}) oder nicht (dann alle ${k} aus den übrigen ${n - 1}).<br>Mit Zahlen: ${nCr(n - 1, k - 1)} + ${nCr(n - 1, k)} = ${nCr(n, k)} = (${n} über ${k}) ✓<br>Die anderen Gleichungen ergeben mit Zahlen nicht ${nCr(n, k)}.`);
    },
    amSym() {
      const n = R(8, 20), k = R(n - 3, n - 1);
      return { t: "num", q: `Berechne (${n} über ${k}). <span class="muted small">Tipp: Symmetrie nutzen</span>`, a: nCr(n, k),
        sol: `Symmetrie: (n über k) = (n über n−k). Warum: ${k} von ${n} auswählen ist dasselbe, wie die ${n - k} auszuwählen, die übrig bleiben.<br>1. Umschreiben: (${n} über ${k}) = (${n} über ${n - k})<br>2. Das ist viel leichter: ${n - k === 1 ? `Aus ${n} genau 1 auswählen geht auf ${n} Arten → <b>${n}</b>` : `(${Array.from({ length: n - k }, (_, i) => n - i).join(" · ")}) / (${Array.from({ length: n - k }, (_, i) => n - k - i).join(" · ")})${n - k > 1 ? ` = ${Array.from({ length: n - k }, (_, i) => n - i).reduce((s, v) => s * v, 1)} / ${Array.from({ length: n - k }, (_, i) => i + 1).reduce((s, v) => s * v, 1)}` : ""} = <b>${nCr(n, k)}</b>`}` };
    },
    amHandshake() {
      const g = graph(R(5, 8), R(1, 5)), d = deg(g);
      return { t: "num", q: `Ein Graph hat die Knotengrade ${d.join(", ")}. Wie viele Kanten hat er?`, a: g.E.length,
        sol: `Der Grad eines Knotens = Anzahl Kanten an diesem Knoten.<br>Handschlaglemma: Jede Kante hat zwei Enden und zählt deshalb bei zwei Knoten mit. Also: Summe aller Grade = 2 · Anzahl Kanten.<br>1. Grade addieren: ${d.join(" + ")} = ${d.reduce((s, x) => s + x, 0)}<br>2. Durch 2 teilen: ${d.reduce((s, x) => s + x, 0)} / 2 = <b>${g.E.length}</b>` };
    },
    amComplete() {
      const n = R(4, 15);
      return { t: "num", q: `Wie viele Kanten hat der vollständige Graph K<sub>${n}</sub> (jeder Knoten mit jedem verbunden)?`, a: (n * (n - 1)) / 2,
        sol: `Jeder der ${n} Knoten ist mit allen ${n - 1} anderen verbunden → ${n} · ${n - 1} = ${n * (n - 1)} Kantenenden.<br>Dabei ist jede Kante doppelt gezählt (A–B und B–A ist dieselbe Kante), also durch 2 teilen.<br>Formel: n(n − 1)/2 = ${n} · ${n - 1} / 2 = <b>${(n * (n - 1)) / 2}</b><br>Das ist dasselbe wie „${n} über 2“: Jede Kante ist eine Auswahl von 2 Knoten.` };
    },
    amBfs() {
      for (;;) {
        const g = graph(R(6, 8), R(1, 3)), A = adj(g), dist = { A: 0 }, q = ["A"], order = ["A"];
        while (q.length) { const v = q.shift(); for (const w of A[v]) if (dist[w] == null) { dist[w] = dist[v] + 1; q.push(w); order.push(w); } }
        const far = g.V.filter((v) => dist[v] >= 2); if (!far.length) continue;
        const t = pick(far);
        return { t: "num", q: `${drawGraph(g, false)}<span class="muted small block">Kanten: ${edgeList(g)}</span>Wie viele Kanten hat ein kürzester Weg von A nach ${t}? <span class="muted small">(Breitensuche)</span>`, a: dist[t],
          sol: `Breitensuche (BFS): Von A aus erst alle direkten Nachbarn besuchen (Abstand 1), dann deren noch unbesuchte Nachbarn (Abstand 2) usw. So findet man automatisch kürzeste Wege (in Kanten gezählt).<br>${[...new Set(Object.values(dist))].sort().map((d) => `Abstand ${d}: ${g.V.filter((v) => dist[v] === d).join(", ")}`).join("<br>")}<br>→ ${t} hat Abstand <b>${dist[t]}</b>` };
      }
    },
    amEuler() {
      const want = R(0, 2);
      let g, d, odd;
      for (let t = 0; t < 500; t++) { g = graph(R(5, 7), R(2, 6)); d = deg(g); odd = d.filter((x) => x % 2).length; if ((odd === 0 ? 0 : odd === 2 ? 1 : 2) === want) break; }
      const opts = ["Ja, eine geschlossene Eulertour", "Nur ein offener Eulerweg (Start ≠ Ziel)", "Nein, weder noch"];
      const a = odd === 0 ? 0 : odd === 2 ? 1 : 2;
      return mcF(`Ein zusammenhängender Graph hat die Knotengrade ${d.join(", ")}. Kann man jede Kante genau einmal ablaufen?`, opts, a,
        `${odd} Knoten mit ungeradem Grad.<br>0 ungerade → geschlossene Eulertour; genau 2 ungerade → offener Eulerweg zwischen diesen beiden; sonst keins von beiden (Satz von Euler, Graph zusammenhängend).`);
    },
    amValenz() {
      for (;;) {
        const n = R(5, 6), seq = [...Array(n)].map(() => R(1, n - 1));
        if (seq.reduce((s, x) => s + x, 0) % 2) continue;
        const hh = havelHakimi(seq);
        if (hh.ok && Math.random() < 0.45) continue; // etwa ausgewogen
        return mcF(`Ist (${seq.slice().sort((a, b) => b - a).join(", ")}) eine Valenzsequenz, gibt es also einen einfachen Graphen mit genau diesen Knotengraden?`, ["Ja", "Nein"], hh.ok ? 0 : 1,
          `Gradsumme ist gerade, also Havel-Hakimi prüfen:<br>${hh.steps.join("<br>")}${hh.ok ? "<br>Nur noch Nullen → <b>graphisch</b>" : ""}`);
      }
    },
    amMst() {
      const g = graph(R(5, 6), R(3, 4), true);
      const parent = {}; g.V.forEach((v) => (parent[v] = v));
      const find = (v) => (parent[v] === v ? v : (parent[v] = find(parent[v])));
      const taken = [];
      for (const e of g.E.slice().sort((x, y) => x.w - y.w)) { const a = find(e.a), b = find(e.b); if (a !== b) { parent[a] = b; taken.push(e); } }
      const sum = taken.reduce((s, e) => s + e.w, 0);
      return { t: "num", q: `${drawGraph(g, true)}<span class="muted small block">Kanten (Gewicht): ${edgeList(g, true)}</span>Wie groß ist das Gesamtgewicht eines minimalen aufspannenden Baums?`, a: sum,
        sol: `Minimaler aufspannender Baum: alle Knoten verbunden, kein Kreis, Summe der Gewichte so klein wie möglich.<br>Kruskal: Kanten vom leichtesten zum schwersten durchgehen. Eine Kante nehmen, wenn sie zwei noch nicht verbundene Teile verbindet. Schließt sie einen Kreis, überspringen.<br>Genommen:<br>${taken.map((e) => `${e.a}–${e.b} (${e.w})`).join(", ")}<br>Summe = <b>${sum}</b> (${g.V.length} Knoten → ${g.V.length - 1} Kanten)` };
    },
    amMatching() {
      const L2 = ["Anna", "Ben", "Cem", "Dana"].slice(0, R(3, 4)), J = ["Lager", "Prüfung", "Montage", "Versand"].slice(0, L2.length);
      const can = L2.map(() => shuffle(J.map((_, i) => i)).slice(0, R(1, 2)));
      let best = 0, bestM = [];
      const rec = (i, used, cur) => { if (i === L2.length) { if (cur.length > best) { best = cur.length; bestM = cur.slice(); } return; } rec(i + 1, used, cur); for (const j of can[i]) if (!used.has(j)) { used.add(j); cur.push([i, j]); rec(i + 1, used, cur); cur.pop(); used.delete(j); } };
      rec(0, new Set(), []);
      return { t: "num", q: `Wer kann welche Aufgabe übernehmen?${drawBip(L2, J, can.flatMap((js, i) => js.map((j) => [i, j])))}<span class="muted small block">${L2.map((p, i) => `${p}: ${can[i].map((j) => J[j]).join(", ")}`).join(" · ")}</span>Jede Person höchstens eine Aufgabe, jede Aufgabe höchstens eine Person. Wie viele Aufgaben lassen sich maximal gleichzeitig besetzen?`, a: best,
        sol: `Matching: Jede Person bekommt höchstens eine Aufgabe, jede Aufgabe höchstens eine Person, nur entlang der Linien. Gesucht ist die größte Anzahl solcher Paare.<br>Vorgehen: Mit den Personen anfangen, die am wenigsten Möglichkeiten haben. Steckt man fest, eine frühere Zuordnung umhängen (erweiternder Weg).<br>Eine beste Zuordnung:<br>${bestM.map(([i, j]) => `${L2[i]} → ${J[j]}`).join("<br>")}<br>→ <b>${best}</b>` };
    },
    amErr() {
      const x = pick([[Math.PI, "π", 3.14], [Math.SQRT2, "√2", 1.41], [Math.E, "e", 2.72], [1 / 3, "1/3", 0.33], [2 / 3, "2/3", 0.67]]);
      const rel = (Math.abs(x[0] - x[2]) / Math.abs(x[0])) * 100;
      return { t: "num", q: `${x[1]} wird durch ${nm(x[2])} angenähert. Wie groß ist der relative Fehler in %? <span class="muted small">(2 Nachkommastellen)</span>`, a: Math.round(rel * 100) / 100, tol: 0.011, unit: "%",
        sol: `Absoluter Fehler = wie weit die Näherung daneben liegt. Relativer Fehler = dieser Abstand im Verhältnis zum echten Wert.<br>1. Exakter Wert: ${x[1]} ≈ ${nm(x[0])}<br>2. Absoluter Fehler: |${nm(x[0])} − ${nm(x[2])}| = ${nm(Math.abs(x[0] - x[2]))}<br>3. Relativ: ${nm(Math.abs(x[0] - x[2]))} / ${nm(x[0])} ≈ ${nm(rel / 100)}<br>4. In Prozent (· 100): ≈ <b>${nm(Math.round(rel * 100) / 100)} %</b>` };
    },
    amLU() {
      let a, l, b, d, c, u;
      do { a = R(1, 4); l = RNZ(-3, 3); b = RNZ(-5, 5); d = RNZ(-9, 9); c = a * l; u = d - l * b; } while (!u);
      return { t: "num", q: `Zerlege A = LU mit A = ${mat([[a, b], [c, d]])} (L untere Dreiecksmatrix mit Einsen auf der Diagonale). Welchen Wert hat u<sub>22</sub>?`, a: u,
        sol: `Idee: U ist das Ergebnis der Gauß-Elimination (unter der Diagonale nur Nullen). L merkt sich, mit welchem Faktor man dafür abgezogen hat.<br>1. Faktor für Zeile 2: Unter der ${m(a)} soll 0 entstehen. l<sub>21</sub> = ${m(c)} / ${m(a)} = ${m(l)}<br>2. Zeile 2 minus ${m(l)} · Zeile 1: links ${m(c)} − ${pz(l)} · ${pz(a)} = 0, rechts u<sub>22</sub> = ${m(d)} − ${pz(l)} · ${pz(b)} = <b>${m(u)}</b><br>3. Ergebnis: L = ${mat([[1, 0], [l, 1]])} U = ${mat([[a, b], [0, u]])}<br>Probe: L · U ergibt wieder A (Zeile 2: ${m(l)} · ${pz(a)} = ${m(c)} und ${m(l)} · ${pz(b)} + ${pz(u)} = ${m(d)}).` };
    },
    amNewton() {
      const a = pick([2, 3, 5, 7, 10, 12, 20]), x0 = Math.ceil(Math.sqrt(a)), x1 = (x0 + a / x0) / 2;
      return { t: "num", q: `Newton-Verfahren für f(x) = x² − ${a} (also √${a}), Startwert x₀ = ${x0}. Berechne x₁. <span class="muted small">(4 Nachkommastellen)</span>`, a: Math.round(x1 * 1e4) / 1e4, tol: 0.0002,
        sol: `Newton-Idee: An der Stelle x₀ die Tangente anlegen und schauen, wo sie die x-Achse trifft. Das ist die bessere Näherung x₁.<br>Formel: x₁ = x₀ − f(x₀) / f'(x₀)<br>1. f(${x0}) = ${x0}² − ${a} = ${x0 * x0 - a}<br>2. Ableitung f'(x) = 2x, also f'(${x0}) = ${2 * x0}<br>3. x₁ = ${x0} − ${x0 * x0 - a} / ${2 * x0} = ${x0} − ${nm((x0 * x0 - a) / (2 * x0))} = <b>${nm(x1)}</b><br>Zum Vergleich √${a} ≈ ${nm(Math.sqrt(a))}: Schon ein Schritt bringt viel. Mit x₁ als neuem Start wird es noch genauer.` };
    },
    amCrit() {
      let x, y, p, q;
      do { x = RNZ(-5, 5); y = RNZ(-5, 5); p = 2 * x + y; q = x + 2 * y; } while (!p || !q);
      const ask = R(0, 1);
      return { t: "num", q: `f(x, y) = x² + xy + y² ${p < 0 ? "+" : "−"} ${Math.abs(p) === 1 ? "" : Math.abs(p)}x ${q < 0 ? "+" : "−"} ${Math.abs(q) === 1 ? "" : Math.abs(q)}y. Bei welchem ${ask ? "y" : "x"} liegt der stationäre Punkt?`, a: ask ? y : x,
        sol: `Stationärer Punkt: Dort sind beide partiellen Ableitungen 0 (die Fläche ist in jede Richtung flach).<br>1. Nach x ableiten (y wie eine Zahl): ∂f/∂x = 2x + y ${p < 0 ? "+" : "−"} ${Math.abs(p)} = 0 → 2x + y = ${m(p)}<br>2. Nach y ableiten (x wie eine Zahl): ∂f/∂y = x + 2y ${q < 0 ? "+" : "−"} ${Math.abs(q)} = 0 → x + 2y = ${m(q)}<br>3. Gleichungssystem lösen: zweite Gleichung mal 2 und von der ersten abziehen: −3y = ${m(p - 2 * q)} → y = ${m(y)}. Einsetzen: x = ${m(q)} − 2 · ${pz(y)} = ${m(x)}<br>Ergebnis: <b>${ask ? "y = " + m(y) : "x = " + m(x)}</b><br>4. Art prüfen: Hesse-Matrix (zweite Ableitungen) ${mat([[2, 1], [1, 2]])}, det = 4 − 1 = 3 &gt; 0 und oben links 2 &gt; 0 → positiv definit → Minimum.` };
    },
    amLP() {
      for (;;) {
        const S = R(8, 20), X = R(3, S - 2), Y = R(3, S - 2);
        if (X + Y <= S) continue;
        const p = R(2, 9), q = R(2, 9);
        const C = [[0, 0], [X, 0], [X, S - X], [S - Y, Y], [0, Y]];
        const val = C.map(([a, b]) => p * a + q * b), best = Math.max(...val), bi = val.indexOf(best);
        return { t: "num", q: `Maximiere z = ${p}x + ${q}y unter x + y ≤ ${S}, x ≤ ${X}, y ≤ ${Y}, x, y ≥ 0. Wie groß ist z im Optimum?`, a: best,
          sol: `Lineare Optimierung grafisch: Die Nebenbedingungen begrenzen ein Vieleck (den zulässigen Bereich). Eine lineare Zielfunktion ist immer in einer Ecke am größten, darum reicht es, alle Ecken einzusetzen.<br>1. Ecken: Schnittpunkte der Grenzlinien (x = 0, y = 0 und die ≤-Bedingungen als Gleichung)<br>2. z in jeder Ecke ausrechnen:<br>${C.map(([a, b], i) => `(${a}, ${b}): z = ${val[i]}`).join("<br>")}<br>→ Maximum <b>${best}</b> bei (${C[bi][0]}, ${C[bi][1]})<br>Der Simplex-Algorithmus läuft genau so von Ecke zu besserer Ecke.` };
      }
    },
  };

  const units = [
    {
      id: "a1", title: "Beweisen und Zählen", desc: "Beweismethoden, Induktion, Abzählregeln, Binomialkoeffizienten", exam: true,
      lessons: [
        L("a1-beweis", "Beweismethoden", [
          { h: "Warum beweisen?", html: `<p>In 61411 lernst du, Aussagen <b>formal korrekt</b> zu begründen. Ein Beispiel genügt nie als Beweis, ein Gegenbeispiel widerlegt aber eine Allaussage.</p>` },
          { h: "Drei Grundtechniken", html: `<p><b>Direkt:</b> Aus der Voraussetzung Schritt für Schritt zur Behauptung.<br>z. B. n gerade → n = 2k → n² = 4k² = 2·(2k²) → n² gerade.</p><p><b>Kontraposition:</b> Statt A ⇒ B zeigt man ¬B ⇒ ¬A (gleichwertig).</p><p><b>Widerspruch:</b> Man nimmt das Gegenteil an und folgert etwas Unmögliches. Klassiker: √2 ist irrational.</p>` },
        ], [
          mc("Wie widerlegt man die Aussage „Alle Primzahlen sind ungerade“?", ["Mit einem Gegenbeispiel: 2", "Man kann sie nicht widerlegen", "Mit vielen ungeraden Primzahlen", "Durch Induktion"], "Ein einziges Gegenbeispiel widerlegt eine Allaussage."),
          mc("Was ist die Kontraposition von „Wenn es regnet, ist die Straße nass“?", ["Wenn die Straße nicht nass ist, regnet es nicht", "Wenn die Straße nass ist, regnet es", "Wenn es nicht regnet, ist die Straße nicht nass", "Es regnet, und die Straße ist nicht nass"], "A ⇒ B ist gleichwertig zu ¬B ⇒ ¬A. Die Umkehrung B ⇒ A gilt dagegen nicht automatisch."),
          mc("Womit beginnt ein Widerspruchsbeweis?", ["Mit der Annahme, die Behauptung sei falsch", "Mit der Annahme, die Voraussetzung sei falsch", "Mit einem Gegenbeispiel zur Behauptung", "Mit der Annahme, die Behauptung gelte für n"], "Aus der Annahme wird ein Widerspruch abgeleitet, also muss die Behauptung stimmen."),
          mc("Reichen 1.000 geprüfte Beispiele als Beweis für eine Aussage über alle natürlichen Zahlen?", ["Nein", "Ja", "Ja, ab 100 Beispielen", "Nur bei geraden Zahlen"], "Es gibt unendlich viele Zahlen. Nur ein allgemeines Argument beweist die Aussage."),
          mc("Warum ist „Ist n² gerade, dann ist n gerade“ per Kontraposition leicht?", ["Man zeigt n ungerade ⇒ n² ungerade, und das rechnet man direkt nach", "Man zeigt n gerade ⇒ n² gerade, das ist dieselbe Aussage", "Man zeigt n² ungerade ⇒ n gerade und erhält einen Widerspruch", "Man prüft die Aussage für n = 1, 2, 3 und schließt allgemein"], "n = 2k + 1 → n² = 4k² + 4k + 1 = 2(2k² + 2k) + 1, also ungerade."),
        ]),
        L("a1-induktion", "Vollständige Induktion", [
          { h: "Das Prinzip", html: `<p>Um eine Aussage A(n) für alle n ≥ n₀ zu zeigen:</p><p><b>1. Anfang:</b> A(n₀) prüfen.<br><b>2. Annahme:</b> A(n) gelte für ein n.<br><b>3. Schritt:</b> Daraus A(n + 1) folgern.</p><p>Wie Dominosteine: Der erste fällt, und jeder reißt den nächsten mit.</p>` },
          { h: "Beispiel Gaußsumme", html: `<p>Behauptung: 1 + 2 + … + n = n(n + 1)/2</p><p>Anfang n = 1: 1 = 1·2/2 ✓<br>Schritt: 1 + … + n + (n+1) = n(n+1)/2 + (n+1) = (n+1)(n+2)/2 ✓</p>` },
        ], ["amGauss", "amOdd", "amGauss", "amOdd",
          mc("Was zeigt der Induktionsschritt?", ["Wenn A(n) gilt, dann gilt auch A(n + 1)", "Dass A(n) für jedes n gilt", "Dass A(n + 1) aus A(1) folgt", "Wenn A(n + 1) gilt, dann gilt A(n)"], "Zusammen mit dem Anfang folgt A für alle n ab dem Startwert."),
          mc("Was passiert, wenn man den Induktionsanfang vergisst?", ["Der Beweis ist ungültig, weil die Kette keinen Startpunkt hat", "Der Beweis gilt dann nur für gerade n", "Der Beweis bleibt gültig, wenn der Schritt stimmt", "Der Beweis gilt dann erst ab n = 2"], "Ohne Anfang fällt kein erster Dominostein."),
        ]),
        L("a1-zaehlen", "Abzählen: Produktregel und Schubfach", [
          { h: "Summen- und Produktregel", html: `<p><b>Summenregel:</b> Entweder-oder aus getrennten Mengen → Anzahlen addieren.<br><b>Produktregel:</b> Mehrere Entscheidungen nacheinander → Anzahlen multiplizieren.</p><p>Eine Menge mit n Elementen hat 2<sup>n</sup> Teilmengen.</p>` },
          { h: "Schubfachprinzip", html: `<p>Verteilt man n + 1 Gegenstände auf n Schubfächer, liegen in mindestens einem Fach zwei.</p><p>Allgemein: Bei m Gegenständen in n Fächern enthält ein Fach mindestens ⌈m/n⌉.</p>` },
        ], ["amProduct", "amPigeon", "amProduct", "amPigeon", "amProduct", "amPigeon"]),
        L("a1-binom", "Fakultät und Binomialkoeffizienten", [
          { h: "Wiederholung", html: `<p>n! = 1 · 2 · … · n. Anzahl Anordnungen von n Dingen.<br>(n über k) = n! / (k!(n − k)!). Anzahl k-elementiger Teilmengen.</p>` },
          { h: "Rechenregeln", html: `<p><b>Symmetrie:</b> (n über k) = (n über n − k)<br><b>Pascal:</b> (n über k) = (n − 1 über k − 1) + (n − 1 über k)<br><b>Summe:</b> (n über 0) + (n über 1) + … + (n über n) = 2<sup>n</sup></p><p>Fakultäten wachsen extrem schnell. 61411 behandelt dazu auch Abschätzungen.</p>` },
        ], ["amPascal", "amSym", "kombAuswahl", "amPascal", "amSym", "fakult",
          mc("Was ergibt (n über 0) + (n über 1) + … + (n über n)?", ["2ⁿ", "n!", "n²", "n"], "Jede Teilmenge wird genau einmal gezählt, und es gibt 2ⁿ Teilmengen."),
        ]),
      ],
    },
    {
      id: "a2", title: "Graphen", desc: "Grundbegriffe, Breitensuche, Eulertouren, Valenzsequenzen, Bäume, Matching", exam: true,
      lessons: [
        L("a2-grund", "Graphen: Grundbegriffe", [
          { h: "Was ist ein Graph?", html: `<p>Ein Graph G = (V, E) besteht aus <b>Knoten</b> V und <b>Kanten</b> E, die je zwei Knoten verbinden. Beispiele: Straßennetz, Rechnernetz, Freundschaften.</p><p>Der <b>Grad</b> eines Knotens ist die Anzahl seiner Kanten. Ein Graph heißt <b>zusammenhängend</b>, wenn jeder Knoten jeden erreicht.</p>` },
          { h: "Handschlaglemma", html: `<p>Die Summe aller Knotengrade ist doppelt so groß wie die Zahl der Kanten, weil jede Kante zwei Enden hat.</p><p>Folge: Die Anzahl der Knoten mit ungeradem Grad ist immer gerade.</p><p>Der vollständige Graph K<sub>n</sub> hat n(n − 1)/2 Kanten.</p>` },
        ], ["amHandshake", "amComplete", "amHandshake", "amComplete",
          mc("Kann es einen Graphen mit den Graden 3, 3, 3 geben?", ["Nein, die Gradsumme 9 ist ungerade", "Ja, ein Dreieck mit einer Zusatzkante", "Ja, aber nur als Multigraph", "Nein, weil drei Knoten höchstens Grad 1 haben"], "Die Gradsumme muss gerade sein (Handschlaglemma)."),
          { t: "multi", q: "Welche Aussagen über Bäume (Graphentheorie) stimmen?", opts: ["Ein Baum ist zusammenhängend und kreisfrei", "Ein Baum mit n Knoten hat genau n − 1 Kanten", "Fügt man einem Baum eine Kante hinzu, entsteht ein Kreis", "Ein Baum hat immer genau zwei Blätter", "Zwischen zwei Knoten eines Baums gibt es genau einen Weg"], a: [0, 1, 2, 4], sol: "Baum: <b>zusammenhängend, kreisfrei</b>, n − 1 Kanten, jede zusätzliche Kante schließt einen Kreis, Wege sind eindeutig.<br>Ein Baum (mit mindestens 2 Knoten) hat mindestens zwei Blätter, ein Stern hat z. B. viele." },
        ]),
        L("a2-bfs", "Breitensuche", [
          { h: "Idee", html: `<p>Die <b>Breitensuche</b> (BFS) erkundet einen Graphen schichtweise: erst alle Nachbarn des Starts, dann deren Nachbarn usw. Dafür nutzt sie eine <b>Warteschlange</b> (wer zuerst kommt, wird zuerst bearbeitet).</p><p>In ungewichteten Graphen findet sie so die kürzesten Wege (gezählt in Kanten).</p>` },
          { h: "Ablauf", html: `<p>1. Start markieren, in die Schlange legen<br>2. vorderen Knoten herausnehmen<br>3. alle noch unmarkierten Nachbarn markieren (Abstand + 1) und hinten anstellen<br>4. wiederholen, bis die Schlange leer ist</p>` },
        ], ["amBfs", "amBfs", "amBfs", "amBfs",
          mc("Welche Datenstruktur nutzt die Breitensuche?", ["Warteschlange (Queue)", "Stapel (Stack)", "Prioritätswarteschlange (Heap)", "Verkettete Liste als Stapel"], "Die Tiefensuche nutzt dagegen einen Stapel bzw. Rekursion."),
          mc("Wofür eignet sich die Breitensuche in ungewichteten Graphen?", ["Kürzeste Wege nach Anzahl der Kanten finden", "Kürzeste Wege nach Kantengewicht finden", "Einen minimalen Spannbaum bestimmen", "Prüfen, ob ein Eulerkreis existiert"], "Schicht k enthält genau die Knoten mit Abstand k."),
        ]),
        L("a2-euler", "Eulertouren", [
          { h: "Das Königsberger Brückenproblem", html: `<p>Euler fragte 1736: Kann man alle Brücken Königsbergs genau einmal überqueren? Daraus entstand die Graphentheorie.</p>` },
          { h: "Satz von Euler", html: `<p>Ein zusammenhängender Graph hat eine <b>geschlossene Eulertour</b> (jede Kante genau einmal, zurück zum Start) genau dann, wenn <b>alle Grade gerade</b> sind.</p><p>Haben genau <b>zwei</b> Knoten ungeraden Grad, gibt es einen <b>offenen Eulerweg</b> zwischen ihnen.</p><p>Praxis: Routen für Müllabfuhr oder Schneeräumung, bei denen jede Straße einmal befahren wird.</p>` },
        ], ["amEuler", "amEuler", "amEuler", "amEuler",
          mc("Ein Graph hat 4 Knoten mit ungeradem Grad. Gibt es einen Eulerweg?", ["Nein", "Ja, geschlossen", "Ja, offen", "Nur wenn er ein Baum ist"], "Erlaubt sind 0 (Tour) oder 2 (Weg) ungerade Knoten."),
        ]),
        L("a2-valenz", "Valenzsequenzen", [
          { h: "Die Frage", html: `<p>Gegeben ist eine Liste von Zahlen. Gibt es einen <b>einfachen</b> Graphen (ohne Schleifen und Mehrfachkanten) mit genau diesen Knotengraden? Dann heißt die Liste <b>Valenzsequenz</b> (graphisch).</p>` },
          { h: "Havel-Hakimi", html: `<p>1. Absteigend sortieren. Ist die Summe ungerade → nein.<br>2. Größten Wert d streichen und die nächsten d Werte um 1 senken.<br>3. Neu sortieren und wiederholen.<br>Bleiben nur Nullen → ja. Entsteht etwas Negatives oder ist d zu groß → nein.</p><p>Beispiel (3, 3, 2, 2, 2): → (2, 1, 1, 2) → sortiert (2, 2, 1, 1) → (1, 0, 1) → (1, 1, 0) → (0, 0) ✓</p>` },
        ], ["amValenz", "amValenz", "amValenz", "amValenz",
          mc("Warum ist (4, 1, 1) keine Valenzsequenz?", ["Bei 3 Knoten hat ein Knoten höchstens Grad 2", "Die Gradsumme 6 ist ungerade", "Zwei Knoten mit Grad 1 sind nicht erlaubt", "Es ist eine gültige Valenzsequenz"], "In einem einfachen Graphen mit n Knoten ist der Grad höchstens n − 1."),
        ]),
        L("a2-mst", "Minimale aufspannende Bäume", [
          { h: "Problem", html: `<p>Alle Standorte sollen verbunden werden, die Summe der Kabellängen soll minimal sein. Gesucht ist ein <b>minimaler aufspannender Baum</b>: n − 1 Kanten, die alle n Knoten verbinden, mit minimalem Gesamtgewicht.</p>` },
          { h: "Kruskal", html: `<p>1. Kanten nach Gewicht aufsteigend sortieren.<br>2. Der Reihe nach jede Kante nehmen, die <b>keinen Kreis</b> schließt.<br>3. Stopp bei n − 1 Kanten.</p><p>Ein solches „gieriges“ Vorgehen ist hier nachweislich optimal. Eine Alternative ist der Algorithmus von Prim.</p>` },
        ], ["amMst", "amMst", "amMst", "amMst",
          mc("Wie viele Kanten hat ein aufspannender Baum eines zusammenhängenden Graphen mit 9 Knoten?", ["8", "9", "10", "36"], "Ein Baum mit n Knoten hat n − 1 Kanten."),
          mc("Wann überspringt Kruskal eine Kante?", ["Wenn sie einen Kreis schließen würde", "Wenn ihr Gewicht größer als der Durchschnitt ist", "Wenn einer ihrer Knoten schon im Baum ist", "Wenn sie zwei verschiedene Teilbäume verbindet"], "Kreise sind in Bäumen nicht erlaubt."),
        ]),
        L("a2-matching", "Bipartites Matching", [
          { h: "Zuordnungen", html: `<p>Ein Graph ist <b>bipartit</b>, wenn sich die Knoten in zwei Gruppen teilen lassen, und Kanten nur zwischen den Gruppen verlaufen, z. B. Mitarbeiter | Aufgaben.</p><p>Ein <b>Matching</b> ist eine Auswahl von Kanten ohne gemeinsamen Knoten. Gesucht ist meist ein <b>maximales</b> Matching: möglichst viele Paare.</p>` },
          { h: "Verbessernde Wege", html: `<p>Ein Matching lässt sich vergrößern, solange es einen <b>augmentierenden Weg</b> gibt: Er beginnt und endet bei ungepaarten Knoten und wechselt zwischen freien und gematchten Kanten. Tauscht man entlang des Wegs, steigt die Zahl der Paare um 1.</p>` },
        ], ["amMatching", "amMatching", "amMatching", "amMatching",
          mc("Was darf ein Matching nicht enthalten?", ["Zwei Kanten mit einem gemeinsamen Knoten", "Kanten zwischen Knoten derselben Gruppe", "Mehr Kanten als die kleinere Gruppe Knoten hat", "Knoten, die von keiner Kante berührt werden"], "Jede Person höchstens eine Aufgabe, jede Aufgabe höchstens eine Person."),
          mc("Was zeigt ein augmentierender Weg an?", ["Das Matching lässt sich um ein Paar vergrößern", "Das Matching ist bereits maximal", "Der Graph ist nicht bipartit", "Das Matching ist perfekt"], "Ohne augmentierenden Weg ist das Matching maximal (Satz von Berge)."),
        ]),
      ],
    },
    {
      id: "a3", title: "Numerik und Optimierung", desc: "Rundungsfehler, LU-Zerlegung, Newton-Verfahren, Extremwerte, Simplex", exam: true,
      lessons: [
        L("a3-rundung", "Zahlkodierung und Rundungsfehler", [
          { h: "Fehlerarten", html: `<p>Rechner speichern Zahlen mit endlich vielen Stellen (Gleitkomma). Daraus entstehen Fehler:</p><p><b>Absoluter Fehler:</b> |x − x̃|<br><b>Relativer Fehler:</b> |x − x̃| / |x|</p>` },
          { h: "Auslöschung", html: `<p>Zieht man zwei fast gleiche gerundete Zahlen voneinander ab, bleiben vor allem die Rundungsfehler übrig. Der relative Fehler wird riesig.</p><p>Beispiel mit 4 Stellen: 1,234 − 1,233 = 0,001. Waren beide Werte auf ±0,0005 genau, ist das Ergebnis völlig unsicher.</p><p>Gegenmittel: Formeln so umstellen, dass solche Differenzen vermieden werden.</p>` },
        ], ["amErr", "amErr", "amErr",
          mc("Was ist Auslöschung?", ["Starker Genauigkeitsverlust beim Subtrahieren fast gleich großer Zahlen", "Ein Überlauf, wenn ein Ergebnis größer als die größte Gleitkommazahl wird", "Ein Unterlauf, wenn sehr kleine Zahlen auf null gerundet werden", "Der Verlust kleiner Summanden beim Addieren zu sehr großen Zahlen"], "Die gemeinsamen führenden Stellen heben sich auf, die Fehler bleiben."),
          mc("Warum ist der relative Fehler oft aussagekräftiger als der absolute?", ["Er setzt den Fehler ins Verhältnis zur Größe der Zahl", "Er ist kleiner als der absolute Fehler", "Er hat dieselbe Einheit wie die Messgröße", "Er berücksichtigt auch Rundungsfehler"], "1 cm Fehler ist bei 1 km egal, bei 2 cm enorm."),
          mc("Was gilt in der Gleitkomma-Arithmetik nicht immer?", ["(a + b) + c = a + (b + c)", "a + 0 = a", "a · 1 = a", "a + b = b + a"], "Durch Rundung nach jedem Schritt kann die Reihenfolge das Ergebnis verändern."),
        ]),
        L("a3-lu", "LU- und Cholesky-Zerlegung", [
          { h: "LU-Zerlegung", html: `<p>Die Gauß-Elimination lässt sich als <b>A = L · U</b> schreiben: L ist eine untere Dreiecksmatrix (Einsen auf der Diagonale, darunter die Eliminationsfaktoren), U die obere Dreiecksmatrix, die am Ende übrig bleibt.</p><p>Vorteil: Für viele rechte Seiten b muss A nur einmal zerlegt werden. Dann löst man Ly = b und Ux = y durch einfaches Vorwärts- und Rückwärtseinsetzen.</p>` },
          { h: "Cholesky", html: `<p>Ist A <b>symmetrisch und positiv definit</b>, gibt es A = L · Lᵀ. Das spart etwa die Hälfte des Rechenaufwands gegenüber LU.</p>` },
        ], ["amLU", "amLU", "amLU", "amLU",
          mc("Was steht in L bei der LU-Zerlegung unterhalb der Diagonale?", ["Die Faktoren aus der Gauß-Elimination", "Die Pivotelemente der Elimination", "Die Einträge der Matrix U gespiegelt", "Die Zwischenergebnisse der Vorwärtssubstitution"], "l<sub>ij</sub> ist der Faktor, mit dem Zeile j von Zeile i abgezogen wurde."),
          mc("Für welche Matrizen gibt es die Cholesky-Zerlegung A = L·Lᵀ?", ["Symmetrische, positiv definite Matrizen", "Invertierbare quadratische Matrizen", "Symmetrische Matrizen mit beliebigen Eigenwerten", "Obere Dreiecksmatrizen mit positiver Diagonale"], "Das sind genau die Voraussetzungen des Verfahrens."),
          mc("Warum lohnt sich A = LU, wenn man Ax = b für viele verschiedene b lösen muss?", ["Die teure Zerlegung macht man nur einmal", "L und U sind dünn besetzt und sparen Speicher", "Die Zerlegung ist genauer als die Gauß-Elimination", "Man braucht für neue b keine Substitution mehr"], "Danach kostet jede neue rechte Seite nur zwei Einsetz-Durchläufe."),
        ]),
        L("a3-newton", "Newton-Verfahren", [
          { h: "Idee", html: `<p>Gesucht ist eine Nullstelle von f. Man legt im aktuellen Punkt die Tangente an und nimmt deren Nullstelle als nächsten Wert:</p><p><b>x<sub>k+1</sub> = x<sub>k</sub> − f(x<sub>k</sub>) / f'(x<sub>k</sub>)</b></p><p>Für f(x) = x² − a ergibt das das alte Heron-Verfahren für √a.</p>` },
          { h: "Eigenschaften", html: `<p>Nahe der Lösung konvergiert Newton <b>quadratisch</b>: Die Zahl korrekter Stellen verdoppelt sich ungefähr pro Schritt. Bei schlechtem Startwert oder f'(x) ≈ 0 kann es aber versagen.</p><p>In der Optimierung wendet man Newton auf f' an, um stationäre Punkte zu finden.</p>` },
        ], ["amNewton", "amNewton", "amNewton",
          mc("Wann kann das Newton-Verfahren scheitern?", ["Wenn f'(x) nahe 0 ist oder der Startwert schlecht gewählt ist", "Wenn f eine doppelte Nullstelle hat", "Wenn f eine lineare Funktion ist", "Wenn f mehr als eine Nullstelle hat"], "Die Tangente ist dann fast waagerecht, und der nächste Wert springt weit weg."),
          { t: "multi", q: "Welche Aussagen zum Newton-Verfahren stimmen?", opts: ["Nahe einer einfachen Nullstelle konvergiert es quadratisch", "Es braucht die Ableitung der Funktion", "Bei einer doppelten Nullstelle konvergiert es nur noch linear", "Es konvergiert von jedem Startwert aus", "Bei einer linearen Funktion braucht es einen Schritt"], a: [0, 1, 2, 4], sol: "Newton: <b>quadratisch</b> nahe einfacher Nullstellen, braucht f', bei mehrfachen Nullstellen nur <b>linear</b>, bei linearen Funktionen genau ein Schritt.<br>Ein schlechter Startwert kann zum Scheitern führen." },
          mc("Wie viele Schritte braucht Newton für eine lineare Funktion f(x) = ax + b (a ≠ 0)?", ["1", "2", "unendlich viele", "Es klappt nicht"], "Die Tangente ist die Funktion selbst, ihre Nullstelle ist sofort exakt."),
        ]),
        L("a3-extrem", "Extremwerte mit mehreren Variablen", [
          { h: "Notwendige Bedingung", html: `<p>In einem lokalen Extremum ohne Nebenbedingungen ist der <b>Gradient null</b>: alle partiellen Ableitungen sind 0. Solche Punkte heißen stationär.</p>` },
          { h: "Hinreichende Bedingung", html: `<p>Die <b>Hesse-Matrix</b> (zweite Ableitungen) entscheidet:<br>positiv definit → Minimum<br>negativ definit → Maximum<br>indefinit → Sattelpunkt</p><p>Bei 2×2: det &gt; 0 und f<sub>xx</sub> &gt; 0 → positiv definit. det &lt; 0 → Sattelpunkt.</p><p>Mit Nebenbedingungen kommen Lagrange-Multiplikatoren ins Spiel. Das kennst du teils schon aus 31101.</p>` },
        ], ["amCrit", "amCrit", "amCrit",
          mcF(`Die Hesse-Matrix in einem stationären Punkt ist ${mat([[2, 0], [0, -3]])}. Was liegt vor?`, ["Minimum", "Maximum", "Sattelpunkt", "Keine Aussage möglich"], 2, "Ein positiver und ein negativer Eigenwert → indefinit → Sattelpunkt. Kurz: det = −6 < 0."),
          mcF(`Die Hesse-Matrix in einem stationären Punkt ist ${mat([[-4, 1], [1, -2]])}. Was liegt vor?`, ["Minimum", "Maximum", "Sattelpunkt", "Keine Aussage möglich"], 1, "det = 8 − 1 = 7 > 0 und f<sub>xx</sub> = −4 < 0 → negativ definit → Maximum."),
          mc("Was ist die notwendige Bedingung für ein lokales Extremum (ohne Nebenbedingungen)?", ["Gradient = 0", "Hesse-Matrix = 0", "f = 0", "Hesse-Matrix positiv definit"], "Notwendig heißt: Jedes solche Extremum erfüllt sie. Hinreichend wird es erst mit der Hesse-Matrix."),
        ]),
        L("a3-simplex", "Lineare Optimierung und Simplex", [
          { h: "Lineares Programm", html: `<p>Lineare Zielfunktion maximieren oder minimieren unter linearen Nebenbedingungen, z. B. Produktionsmengen bei begrenzten Maschinenstunden.</p><p>Der zulässige Bereich ist ein Vieleck (Polyeder). <b>Ein Optimum liegt immer auch in einer Ecke</b>, falls es eines gibt.</p>` },
          { h: "Simplex-Algorithmus", html: `<p>Der Simplex wandert von Ecke zu benachbarter Ecke, solange sich der Zielwert verbessert. Gibt es keine bessere Nachbarecke, ist das Optimum erreicht.</p><p>Technisch arbeitet er mit einem <b>Tableau</b> und <b>Schlupfvariablen</b>, die Ungleichungen in Gleichungen verwandeln: x + y ≤ 10 wird zu x + y + s = 10 mit s ≥ 0.</p>` },
        ], ["amLP", "amLP", "amLP",
          mc("Wo liegt bei einem linearen Programm (falls lösbar) immer eine optimale Lösung?", ["In einer Ecke des zulässigen Bereichs", "Im Schwerpunkt des zulässigen Bereichs", "Auf der Achse mit dem größten Zielkoeffizienten", "Im Inneren, wo keine Nebenbedingung aktiv ist"], "Darauf beruht der Simplex-Algorithmus."),
          mc("Wozu dienen Schlupfvariablen?", ["Sie wandeln Ungleichungen in Gleichungen um", "Sie sorgen dafür, dass die Variablen nichtnegativ sind", "Sie ersetzen die Nebenbedingungen ganz", "Sie verwandeln Maximieren in Minimieren"], "Der Schlupf gibt an, wie viel von einer Ressource übrig bleibt."),
          mc("Wann stoppt der Simplex-Algorithmus?", ["Wenn keine benachbarte Ecke den Zielwert verbessert", "Wenn die Schlupfvariablen null sind", "Wenn jede Ecke einmal besucht wurde", "Wenn die Zielfunktion den Wert null erreicht"], "Bei linearen Programmen ist ein lokales Optimum auch global optimal."),
        ]),
      ],
    },
  ];

  window.CW_AREAS.push({ id: "am", title: "Algorithmische Mathematik", short: "Alg. Mathe", icon: "graph", desc: "Beweise, Graphen, Numerik und Optimierung für 61411", units, gen: G });
})();
