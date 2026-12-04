// Codewerk – BWL/WI Teil 5–8: Modellierung (31751), Digitale Transformation (31951), Informationsmanagement (31771),
// Wissenschaftliches Arbeiten (Seminar, Bachelorarbeit). Inhalte nach den öffentlichen Modulbeschreibungen (Stand 02.12.2026).
(function () {
  const U = window.U;
  const { R, pick, shuffle, num, eur } = U;
  const W = window.CW_AREAS.find((a) => a.id === "wi");
  const mc = (q, opts, sol) => ({ t: "mc", q, opts, a: 0, sol });
  const multi = (q, opts, a, sol) => ({ t: "multi", q, opts, a, sol });
  const order = (q, lines, sol) => ({ t: "order", q, lines, sol });
  const L = (id, title, learn, ex) => ({ id, title, topic: id, learn, ex });

  // ---------- kleine BPMN-Zeichnungen ----------
  // nodes: {id, k:"start|end|task|xor|and|or|msg", x, y, t}, edges: [from, to, label, "msg"?], pools: [{y, h, t}]
  const bpmn = (nodes, edges, aria, pools = []) => {
    const Wd = 340, maxY = Math.max(...nodes.map((n) => n.y)) + 46, N = {};
    nodes.forEach((n) => (N[n.id] = n));
    const box = (n) => (n.k === "task" ? { w: 62, h: 34 } : n.k.match(/xor|and|or/) ? { w: 26, h: 26 } : { w: 22, h: 22 });
    const port = (n, dir) => { const b = box(n); return dir === "r" ? [n.x + b.w / 2, n.y] : dir === "l" ? [n.x - b.w / 2, n.y] : dir === "t" ? [n.x, n.y - b.h / 2] : [n.x, n.y + b.h / 2]; };
    let s = `<svg class="bpmn" viewBox="0 0 ${Wd} ${maxY}" role="img" aria-label="${aria}"><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="ahd"/></marker><marker id="am" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 5L0 10z" class="amd"/></marker></defs>`;
    for (const p of pools) s += `<rect class="pool" x="2" y="${p.y}" width="${Wd - 4}" height="${p.h}" rx="4"/><text class="pt" transform="translate(14 ${p.y + p.h / 2}) rotate(-90)" text-anchor="middle">${p.t}</text><line class="pool" x1="24" x2="24" y1="${p.y}" y2="${p.y + p.h}"/>`;
    for (const [a, b, lab, kind] of edges) {
      const A = N[a], B = N[b];
      let p1, p2, mid = "";
      if (kind === "msg") { p1 = port(A, A.y < B.y ? "b" : "t"); p2 = port(B, A.y < B.y ? "t" : "b"); }
      else if (Math.abs(A.y - B.y) < 2) { p1 = port(A, "r"); p2 = port(B, "l"); }
      else if (A.k.match(/xor|and|or/)) { p1 = port(A, B.y < A.y ? "t" : "b"); p2 = port(B, "l"); mid = ` ${p1[0]},${p2[1]}`; }
      else { p1 = port(A, "r"); p2 = port(B, B.y < A.y ? "b" : "t"); mid = ` ${p2[0]},${p1[1]}`; }
      s += `<polyline class="${kind === "msg" ? "mf" : "sf"}" points="${p1[0]},${p1[1]}${mid} ${p2[0]},${p2[1]}" marker-end="url(#${kind === "msg" ? "am" : "ah"})"/>`;
      if (lab) { const lx = mid ? p1[0] + 6 : (p1[0] + p2[0]) / 2, ly = mid ? (p1[1] + p2[1]) / 2 + (B.y < A.y ? 4 : 0) : p1[1] - 6; s += `<text class="el" x="${lx}" y="${ly}">${lab}</text>`; }
    }
    for (const n of nodes) {
      const b = box(n);
      if (n.k === "task") s += `<rect class="task" x="${n.x - b.w / 2}" y="${n.y - b.h / 2}" width="${b.w}" height="${b.h}" rx="7"/><text class="tt" x="${n.x}" y="${n.y - (n.t.includes("|") ? 3 : -4)}" text-anchor="middle">${n.t.split("|").map((t, i) => `<tspan x="${n.x}" dy="${i ? 12 : 0}">${t}</tspan>`).join("")}</text>`;
      else if (n.k === "start" || n.k === "end" || n.k === "msg") s += `<circle class="ev ${n.k}" cx="${n.x}" cy="${n.y}" r="11"/>` + (n.k === "msg" ? `<rect class="env" x="${n.x - 6}" y="${n.y - 4}" width="12" height="8"/><path class="env" d="M${n.x - 6} ${n.y - 4}L${n.x} ${n.y + 1}L${n.x + 6} ${n.y - 4}"/>` : "") + (n.t ? `<text class="et" x="${n.x}" y="${n.y + 24}" text-anchor="middle">${n.t}</text>` : "");
      else s += `<path class="gw" d="M${n.x} ${n.y - 13}L${n.x + 13} ${n.y}L${n.x} ${n.y + 13}L${n.x - 13} ${n.y}z"/>` + (n.k === "xor" ? `<path class="gs" d="M${n.x - 5} ${n.y - 5}L${n.x + 5} ${n.y + 5}M${n.x + 5} ${n.y - 5}L${n.x - 5} ${n.y + 5}"/>` : n.k === "and" ? `<path class="gs" d="M${n.x} ${n.y - 7}V${n.y + 7}M${n.x - 7} ${n.y}H${n.x + 7}"/>` : `<circle class="gs" cx="${n.x}" cy="${n.y}" r="6"/>`);
    }
    return s + "</svg>";
  };
  const D_XOR = bpmn([
    { id: "s", k: "start", x: 18, y: 60 }, { id: "a", k: "task", x: 72, y: 60, t: "Bestand|prüfen" }, { id: "g", k: "xor", x: 130, y: 60 },
    { id: "b", k: "task", x: 196, y: 22, t: "Ware|versenden" }, { id: "c", k: "task", x: 196, y: 98, t: "Kunde|informieren" }, { id: "j", k: "xor", x: 262, y: 60 }, { id: "e", k: "end", x: 316, y: 60 },
  ], [["s", "a"], ["a", "g"], ["g", "b", "ja"], ["g", "c", "nein"], ["b", "j"], ["c", "j"], ["j", "e"]], "BPMN: Start, Aufgabe Bestand prüfen, exklusives Gateway: ja Ware versenden, nein Kunde informieren, Zusammenführung, Ende");
  const D_AND = bpmn([
    { id: "s", k: "start", x: 18, y: 60 }, { id: "a", k: "task", x: 72, y: 60, t: "Auftrag|erfassen" }, { id: "g", k: "and", x: 128, y: 60 },
    { id: "b", k: "task", x: 188, y: 22, t: "Rechnung|schreiben" }, { id: "c", k: "task", x: 188, y: 98, t: "Ware|packen" }, { id: "j", k: "and", x: 248, y: 60 }, { id: "d", k: "task", x: 296, y: 60, t: "Versenden" },
  ], [["s", "a"], ["a", "g"], ["g", "b"], ["g", "c"], ["b", "j"], ["c", "j"], ["j", "d"]], "BPMN: Start, Auftrag erfassen, paralleles Gateway teilt in Rechnung schreiben und Ware packen, paralleles Gateway führt zusammen, Versenden");
  const D_POOL = bpmn([
    { id: "k1", k: "start", x: 48, y: 34 }, { id: "k2", k: "task", x: 120, y: 34, t: "Bestellung|senden" }, { id: "k3", k: "task", x: 270, y: 34, t: "Ware|annehmen" },
    { id: "h1", k: "msg", x: 120, y: 132 }, { id: "h2", k: "task", x: 190, y: 132, t: "Auftrag|bearbeiten" }, { id: "h3", k: "task", x: 270, y: 132, t: "Ware|liefern" },
  ], [["k1", "k2"], ["k2", "k3"], ["h1", "h2"], ["h2", "h3"], ["k2", "h1", "", "msg"], ["h3", "k3", "", "msg"]], "BPMN mit zwei Pools Kunde und Händler. Kunde: Start, Bestellung senden, Ware annehmen. Händler: Nachrichten-Startereignis, Auftrag bearbeiten, Ware liefern. Gestrichelte Nachrichtenflüsse zwischen den Pools", [{ y: 4, h: 72, t: "Kunde" }, { y: 98, h: 72, t: "Händler" }]);


  const D_BAD1 = bpmn([
    { id: "k1", k: "start", x: 48, y: 34 }, { id: "k2", k: "task", x: 130, y: 34, t: "Bestellung|senden" }, { id: "k3", k: "end", x: 300, y: 34 },
    { id: "h1", k: "task", x: 200, y: 132, t: "Auftrag|bearbeiten" }, { id: "h2", k: "end", x: 300, y: 132 },
  ], [["k1", "k2"], ["k2", "h1"], ["h1", "h2"], ["k2", "k3"]], "Zwei Pools Kunde und Händler. Ein durchgezogener Sequenzfluss führt von Bestellung senden im Pool Kunde direkt zu Auftrag bearbeiten im Pool Händler", [{ y: 4, h: 72, t: "Kunde" }, { y: 98, h: 72, t: "Händler" }]);
  const D_BAD2 = bpmn([
    { id: "s", k: "start", x: 18, y: 60 }, { id: "a", k: "task", x: 72, y: 60, t: "Antrag|prüfen" }, { id: "g", k: "xor", x: 130, y: 60 },
    { id: "b", k: "task", x: 200, y: 22, t: "Antrag|annehmen" }, { id: "c", k: "task", x: 200, y: 98, t: "Antrag|ablehnen" }, { id: "e", k: "end", x: 290, y: 22 },
  ], [["s", "a"], ["a", "g"], ["g", "b", "ja"], ["g", "c", "nein"], ["b", "e"]], "Prozess: Start, Antrag prüfen, exklusives Gateway, ja: Antrag annehmen und Ende, nein: Antrag ablehnen ohne weiteren Fluss");
  const D_BAD3 = bpmn([
    { id: "s", k: "start", x: 18, y: 60 }, { id: "a", k: "task", x: 72, y: 60, t: "Auftrag|erfassen" }, { id: "g", k: "and", x: 128, y: 60 },
    { id: "b", k: "task", x: 188, y: 22, t: "Rechnung|schreiben" }, { id: "c", k: "task", x: 188, y: 98, t: "Ware|packen" }, { id: "j", k: "xor", x: 248, y: 60 }, { id: "e", k: "end", x: 300, y: 60 },
  ], [["s", "a"], ["a", "g"], ["g", "b"], ["g", "c"], ["b", "j"], ["c", "j"], ["j", "e"]], "Prozess: paralleles Gateway teilt in Rechnung schreiben und Ware packen, zusammengeführt wird mit einem exklusiven Gateway");
  Object.assign(W.gen, {

    bpmnOrder() {
      const sc = pick([
        ["Online-Bestellung", ["Startereignis: Bestellung geht ein", "Aufgabe: Bestellung prüfen", "Exklusives Gateway: Ware auf Lager?", "Aufgabe (ja): Ware versenden / (nein): Nachbestellen", "Exklusives Gateway: Zweige zusammenführen", "Endereignis: Bestellung erledigt"]],
        ["Urlaubsantrag", ["Startereignis: Mitarbeiter stellt Antrag", "Aufgabe: Vorgesetzte prüft Antrag", "Exklusives Gateway: genehmigt?", "Aufgabe (ja): Urlaub im System eintragen / (nein): Ablehnung begründen", "Exklusives Gateway: Zweige zusammenführen", "Endereignis: Mitarbeiter informiert"]],
        ["Auftragsabwicklung", ["Startereignis: Auftrag erteilt", "Aufgabe: Auftrag erfassen", "Paralleles Gateway: aufteilen", "Aufgaben gleichzeitig: Rechnung schreiben und Ware packen", "Paralleles Gateway: auf beide warten", "Aufgabe: Ware versenden", "Endereignis: Auftrag abgeschlossen"]],
        ["Reklamation", ["Startereignis: Reklamation geht ein", "Aufgabe: Reklamation erfassen", "Aufgabe: Ware prüfen", "Exklusives Gateway: Mangel bestätigt?", "Aufgabe (ja): Ersatz senden / (nein): Kunde Begründung schicken", "Exklusives Gateway: Zweige zusammenführen", "Endereignis: Reklamation abgeschlossen"]],
      ]);
      return { t: "order", plain: true, q: `Bringe die Elemente des BPMN-Prozesses <b>„${sc[0]}“</b> in die richtige Reihenfolge.`, lines: sc[1],
        sol: `Ein BPMN-Prozess beginnt mit genau einem Startereignis und endet mit einem Endereignis. Ein Gateway, das verzweigt, braucht später meist ein passendes Gateway, das die Zweige wieder zusammenführt (gleicher Typ).<br>Richtige Reihenfolge:<ol>${sc[1].map((x) => `<li>${x}</li>`).join("")}</ol>Tipp: Erst Start und Ende festlegen, dann die Aufgaben dazwischen, zum Schluss die Gateways um die Verzweigung.` };
    },
    gatewayPick() {
      const sc = pick([
        ["Nach der Prüfung wird ein Antrag entweder genehmigt oder abgelehnt.", 0, "Genau einer von zwei Wegen."],
        ["Nach Auftragseingang werden Rechnung und Lieferschein gleichzeitig erstellt. Versendet wird erst, wenn beides fertig ist.", 1, "Alle Wege laufen, beim Zusammenführen wird auf alle gewartet."],
        ["Nach der Bestellung erhält jeder Kunde eine Rechnung, und zusätzlich bekommen Neukunden einen Willkommensgutschein.", 2, "Ein Weg immer, ein weiterer nur unter Bedingung: einer oder mehrere Wege."],
        ["Je nach Bestellwert wird entweder Standardversand, Expressversand oder Speditionsversand gewählt.", 0, "Genau einer von drei Wegen."],
        ["Bei einer Störung werden gleichzeitig der Techniker alarmiert, der Kunde informiert und ein Ticket angelegt.", 1, "Alle drei passieren in jedem Fall."],
        ["Ein Vertrag wird je nach Ergebnis der Prüfung an die Rechtsabteilung, an das Controlling oder an beide weitergegeben.", 2, "Ein oder mehrere Wege, je nach Bedingung."],
      ]);
      const opts = ["Exklusives Gateway (X)", "Paralleles Gateway (+)", "Inklusives Gateway (O)"];
      return { t: "mc", q: `Welches Gateway passt? <i>${sc[0]}</i>`, opts, a: sc[1], fixedOrder: true,
        sol: `${sc[2]} → <b>${opts[sc[1]]}</b><br>Merkhilfe: X = genau einer, + = alle, O = einer oder mehrere.` };
    },
    erCardPick() {
      const sc = pick([
        ["Jeder Auftrag gehört zu genau einem Kunden. Ein Kunde kann beliebig viele Aufträge haben, auch keinen.", "Kunde", "Auftrag", "(0,n)", "(1,1)"],
        ["Jeder Mitarbeiter arbeitet in genau einer Abteilung. Jede Abteilung hat mindestens einen Mitarbeiter.", "Abteilung", "Mitarbeiter", "(1,n)", "(1,1)"],
        ["Ein Student kann mehrere Module belegen, muss aber nicht. Ein Modul kann von vielen belegt werden, auch von niemandem.", "Student", "Modul", "(0,n)", "(0,n)"],
        ["Jedes Auto hat höchstens einen Halter. Jeder Halter hat mindestens ein Auto, vielleicht mehrere.", "Halter", "Auto", "(1,n)", "(0,1)"],
        ["Jede Rechnung hat mindestens eine Position. Jede Position gehört zu genau einer Rechnung.", "Rechnung", "Position", "(1,n)", "(1,1)"],
      ]);
      const [txt, A, B, ca, cb] = sc;
      const right = `${A} ${ca} — ${B} ${cb}`;
      const swapped = `${A} ${cb} — ${B} ${ca}`;
      const others = [`${A} (1,1) — ${B} (1,1)`, `${A} (0,1) — ${B} (0,1)`, `${A} (1,n) — ${B} (0,n)`].filter((x) => x !== right && x !== swapped);
      return { t: "mc", q: `${txt} Wie lauten die Kardinalitäten in (min,max)-Notation (Zahl steht beim Entitätstyp, um den es geht)?`, opts: [right, ...(swapped !== right ? [swapped] : []), ...others].slice(0, 4), a: 0,
        sol: `Frage für jede Seite: An wie vielen Beziehungen nimmt <b>ein</b> Objekt dieses Typs mindestens und höchstens teil?<br>• Ein ${A}: ${ca}<br>• Ein ${B}: ${cb}<br>Also <b>${right}</b>.${swapped !== right ? " Die vertauschte Variante wäre die Leserichtung der Chen-Notation." : ""}` };
    },
    fkWhere() {
      const sc = pick([["Kunde", "ein Kunde", "einen Kunden", "Auftrag", "Aufträge", "KundenNr"], ["Abteilung", "eine Abteilung", "eine Abteilung", "Mitarbeiter", "Mitarbeiter", "AbteilungsNr"], ["Lieferant", "ein Lieferant", "einen Lieferanten", "Artikel", "Artikel", "LieferantenNr"], ["Rechnung", "eine Rechnung", "eine Rechnung", "Position", "Positionen", "RechnungsNr"], ["Fachbereich", "ein Fachbereich", "einen Fachbereich", "Studiengang", "Studiengänge", "FachbereichsNr"]]);
      const [one, oneNom, oneAkk, many, manyPl, fk] = sc;
      const cap = (t) => t[0].toUpperCase() + t.slice(1);
      return { t: "mc", q: `Zwischen <b>${one}</b> und <b>${many}</b> besteht eine 1:n-Beziehung (${oneNom}, viele ${manyPl}). Wohin kommt der Fremdschlüssel beim Umsetzen in Tabellen?`, opts: [`In die Tabelle ${many} (Spalte ${fk})`, `In die Tabelle ${one} (Spalte ${many}Nr)`, `In eine Zwischentabelle (${fk}, ${many}Nr)`, `In beide Tabellen, je ein Verweis auf die andere`], a: 0,
        sol: `Bei 1:n kommt der Fremdschlüssel immer auf die <b>n-Seite</b>. Jede Zeile in ${many} verweist auf genau ${oneAkk}, also passt ein einzelnes Feld <b>${fk}</b>.<br>Andersrum ginge es nicht: ${cap(oneNom)} müsste viele Verweise in einem Feld speichern, das verletzt die 1. Normalform.<br>Eine Zwischentabelle braucht man nur bei n:m.` };
    },

    bpmnRand() {
      const kind = pick(["xor", "and"]), nb = pick([2, 2, 3]);
      const pool = shuffle(["Ware|prüfen", "Rechnung|stellen", "Kunde|anrufen", "Ware|packen", "Daten|erfassen", "Angebot|schreiben", "Termin|planen", "Zahlung|buchen", "Mail|senden"]);
      const lens = Array.from({ length: nb }, () => pick([1, 2]));
      if (lens.every((x) => x === lens[0]) && kind === "xor") lens[0] = lens[0] === 1 ? 2 : 1;
      const ys = nb === 2 ? [24, 100] : [18, 62, 106];
      const nodes = [{ id: "s", k: "start", x: 16, y: 62 }, { id: "t", k: "task", x: 64, y: 62, t: pool[0] }, { id: "g", k: kind, x: 118, y: 62 }, { id: "j", k: kind, x: 300, y: 62 }, { id: "e", k: "end", x: 326, y: 62 }];
      const edges = [["s", "t"], ["t", "g"], ["j", "e"]];
      let pi = 1;
      lens.forEach((len, b) => {
        const xs = len === 1 ? [212] : [178, 246];
        xs.forEach((x, i) => { nodes.push({ id: `b${b}${i}`, k: "task", x, y: ys[b], t: pool[pi++] }); if (i) edges.push([`b${b}${i - 1}`, `b${b}${i}`]); });
        edges.push(["g", `b${b}0`]); edges.push([`b${b}${len - 1}`, "j"]);
      });
      const diagram = bpmn(nodes, edges, `BPMN-Prozess: Start, eine Aufgabe, dann ${kind === "xor" ? "exklusives" : "paralleles"} Gateway mit ${nb} Zweigen (${lens.join(", ")} Aufgaben), Zusammenführung, Ende`);
      const ask = kind === "and" ? "genau" : pick(["mindestens", "höchstens"]);
      const ans = kind === "and" ? 1 + lens.reduce((x, y) => x + y, 0) : 1 + (ask === "mindestens" ? Math.min(...lens) : Math.max(...lens));
      return { t: "num", q: `${diagram}Wie viele Aufgaben (Rechtecke) werden bei einem Durchlauf ${ask} ausgeführt?`, a: ans,
        sol: `Die erste Aufgabe läuft immer: 1.<br>Dann kommt ein <b>${kind === "xor" ? "exklusives Gateway (X)" : "paralleles Gateway (+)"}</b> mit ${nb} Zweigen (${lens.map((l, i) => `Zweig ${i + 1}: ${l} Aufgabe${l > 1 ? "n" : ""}`).join(", ")}).<br>${kind === "xor" ? `Beim X wird genau ein Zweig genommen. ${ask === "mindestens" ? `Am wenigsten Arbeit macht der kürzeste Zweig mit ${Math.min(...lens)}` : `Am meisten Arbeit macht der längste Zweig mit ${Math.max(...lens)}`}.` : `Beim + laufen alle Zweige: ${lens.join(" + ")} = ${lens.reduce((x, y) => x + y, 0)}.`}<br>Gesamt: 1 + ${ans - 1} = <b>${ans}</b>` };
    },
    erTablesMulti() {
      const ents = shuffle(["Kunde", "Auftrag", "Artikel", "Lager", "Lieferant", "Mitarbeiter", "Projekt", "Abteilung"]).slice(0, pick([3, 4]));
      const rels = [];
      for (let i = 1; i < ents.length; i++) rels.push([ents[i - 1], ents[i], pick(["1:n", "1:n", "n:m", "1:1"])]);
      const nm = rels.filter((r) => r[2] === "n:m").length, total = ents.length + nm;
      return { t: "num", q: `Ein ER-Modell hat die Entitätstypen ${ents.join(", ")} und diese Beziehungen (ohne eigene Attribute): ${rels.map((r) => `${r[0]} – ${r[1]} (${r[2]})`).join("; ")}. Wie viele Tabellen entstehen bei der üblichen Umsetzung?`, a: total,
        sol: `Regel: Jeder Entitätstyp wird eine Tabelle. 1:n und 1:1 brauchen nur einen Fremdschlüssel, keine neue Tabelle. Jede n:m-Beziehung braucht eine eigene Tabelle.<br>1. Entitätstypen: ${ents.length}<br>2. n:m-Beziehungen: ${nm}${nm ? ` (${rels.filter((r) => r[2] === "n:m").map((r) => `${r[0]}–${r[1]}`).join(", ")})` : ""}<br>3. Tabellen: ${ents.length} + ${nm} = <b>${total}</b>` };
    },
    verfSys() {
      const a = pick([99, 98, 95, 99.5]), b = pick([99, 98, 97, 90]), par = R(0, 1) === 1;
      const A = a / 100, B = b / 100, v = par ? 1 - (1 - A) * (1 - B) : A * B;
      return { t: "num", q: `Zwei Komponenten mit ${num(a)} % und ${num(b)} % Verfügbarkeit sind ${par ? "<b>parallel</b> geschaltet (es reicht, wenn eine läuft)" : "<b>in Reihe</b> geschaltet (beide müssen laufen)"}. Wie hoch ist die Gesamtverfügbarkeit in %? <span class="muted small">(auf 2 Nachkommastellen)</span>`, a: Math.round(v * 10000) / 100, tol: 0.011, unit: "%",
        sol: par ? `Parallel: Das System fällt nur aus, wenn <b>beide</b> ausfallen.<br>1. Ausfallwahrscheinlichkeiten: ${num(1 - A, 3)} und ${num(1 - B, 3)}<br>2. Beide gleichzeitig: ${num(1 - A, 3)} · ${num(1 - B, 3)} = ${num((1 - A) * (1 - B), 5)}<br>3. Verfügbarkeit: 1 − ${num((1 - A) * (1 - B), 5)} = <b>${num(v * 100)} %</b><br>Darum baut man wichtige Systeme redundant: Die Gesamtverfügbarkeit liegt über jeder Einzelkomponente.` : `In Reihe: Das System läuft nur, wenn <b>beide</b> laufen. Unabhängig, also malnehmen.<br>${num(A, 3)} · ${num(B, 3)} = ${num(v, 4)} = <b>${num(v * 100)} %</b><br>Die Kette ist schwächer als ihr schwächstes Glied: Jede weitere Komponente in Reihe senkt die Verfügbarkeit.` };
    },
    erMinMax() {
      const cases = [
        ["Mitarbeiter", "(1,1)", "arbeitet in", "(1,n)", "Abteilung", "Jeder Mitarbeiter arbeitet in genau einer Abteilung, jede Abteilung hat mindestens einen Mitarbeiter.",
          ["Jeder Mitarbeiter arbeitet in mindestens einer Abteilung, jede Abteilung hat genau einen Mitarbeiter.", "Jeder Mitarbeiter arbeitet in genau einer Abteilung, eine Abteilung kann auch ohne Mitarbeiter sein.", "Ein Mitarbeiter arbeitet in höchstens einer Abteilung, jede Abteilung hat beliebig viele Mitarbeiter, auch keinen."]],
        ["Kunde", "(0,n)", "erteilt", "(1,1)", "Auftrag", "Ein Kunde kann keinen oder viele Aufträge erteilen, jeder Auftrag gehört zu genau einem Kunden.",
          ["Jeder Kunde erteilt genau einen Auftrag, ein Auftrag kann von keinem oder vielen Kunden stammen.", "Ein Kunde erteilt mindestens einen Auftrag, jeder Auftrag gehört zu genau einem Kunden.", "Ein Kunde kann keinen oder viele Aufträge erteilen, ein Auftrag kann auch ohne Kunde existieren."]],
        ["Student", "(0,n)", "belegt", "(0,n)", "Modul", "Ein Student kann beliebig viele Module belegen (auch keins), ein Modul kann von beliebig vielen belegt werden.",
          ["Jeder Student belegt mindestens ein Modul, jedes Modul wird von mindestens einem Studenten belegt.", "Ein Student belegt höchstens ein Modul, ein Modul kann von beliebig vielen belegt werden.", "Ein Student kann beliebig viele Module belegen, jedes Modul wird von genau einem Studenten belegt."]],
        ["Person", "(0,1)", "besitzt", "(1,1)", "Personalausweis", "Eine Person hat höchstens einen Ausweis, jeder Ausweis gehört zu genau einer Person.",
          ["Jede Person hat genau einen Ausweis, ein Ausweis gehört zu höchstens einer Person.", "Eine Person hat höchstens einen Ausweis, ein Ausweis kann auch keiner Person gehören.", "Eine Person kann beliebig viele Ausweise haben, jeder Ausweis gehört zu genau einer Person."]],
      ];
      const [A, ca, rel, cb, B, right, wrong] = pick(cases);
      return mc(`ER-Modell in (min,max)-Notation: <b>${A}</b> ${ca} — ⟨${rel}⟩ — ${cb} <b>${B}</b>. Was bedeutet das?`, [right, ...wrong],
        `Bei der (min,max)-Notation steht an jedem Entitätstyp, an <b>wie vielen</b> Beziehungen ein einzelnes Objekt dieses Typs mindestens und höchstens teilnimmt.<br>• ${ca} bei ${A}: Ein ${A} nimmt ${ca === "(1,1)" ? "an genau einer" : ca === "(0,1)" ? "an höchstens einer" : ca === "(0,n)" ? "an keiner oder beliebig vielen" : "an mindestens einer"} Beziehung teil.<br>• ${cb} bei ${B}: entsprechend für ${B}.<br>Also: <b>${right}</b><br>Achtung: Die Chen-Notation (1:n) schreibt die Zahlen genau auf der anderen Seite. Lies immer nach, welche Notation verwendet wird.`);
    },
    erTables() {
      const k = pick([["1:n", 2, "Der Fremdschlüssel kommt auf die n-Seite (z. B. Kundennummer in die Auftragstabelle)."], ["n:m", 3, "Für n:m braucht man eine eigene Beziehungstabelle mit beiden Fremdschlüsseln (z. B. Belegung mit Studenten-Nr. und Modul-Nr.)."], ["1:1", 2, "Zwei Tabellen, der Fremdschlüssel in einer davon (oder beides zusammenlegen, wenn es fachlich passt)."]]);
      return { t: "num", q: `Zwei Entitätstypen sind durch eine <b>${k[0]}</b>-Beziehung ohne eigene Attribute verbunden. Wie viele Tabellen entstehen im relationalen Modell mindestens bei der üblichen Umsetzung?`, a: k[1],
        sol: `Jeder Entitätstyp wird eine Tabelle (also schon 2). Die Frage ist, was mit der Beziehung passiert.<br>${k[2]}<br>Ergebnis: <b>${k[1]}</b> Tabellen.` };
    },
    nutzwert() {
      const crit = ["Kosten", "Nutzen", "Risiko"], w = shuffle([[50, 30, 20], [40, 40, 20], [30, 50, 20], [20, 50, 30]])[0];
      const P = ["A", "B"], s = P.map(() => crit.map(() => R(1, 5)));
      const tot = s.map((r) => r.reduce((acc, v, i) => acc + v * w[i], 0) / 100);
      if (tot[0] === tot[1]) return W.gen.nutzwert();
      const best = tot[0] > tot[1] ? 0 : 1;
      return { t: "num", q: `Nutzwertanalyse für zwei IT-Projekte (Punkte 1–5, höher = besser). Gewichte: Kosten ${w[0]} %, Nutzen ${w[1]} %, Risiko ${w[2]} %. Projekt A: ${s[0].join(" / ")}, Projekt B: ${s[1].join(" / ")}. Welchen Nutzwert hat das bessere Projekt? <span class="muted small">(auf 2 Nachkommastellen)</span>`, a: Math.round(tot[best] * 100) / 100, tol: 0.006,
        sol: `Nutzwertanalyse: Jede Bewertung wird mit dem Gewicht des Kriteriums malgenommen, dann addiert.<br>${P.map((p, j) => `${p}: ${s[j].map((v, i) => `${v} · ${num(w[i] / 100)}`).join(" + ")} = ${num(tot[j])}`).join("<br>")}<br>Besser ist Projekt ${P[best]} mit <b>${num(tot[best])}</b>.<br>Vorteil: Auch nicht in Geld messbare Kriterien zählen. Nachteil: Gewichte und Punkte sind subjektiv.` };
    },
    sla() {
      const av = pick([99, 99.5, 99.9, 99.95]), days = pick([30, 365]);
      const mins = days * 24 * 60 * (1 - av / 100);
      return { t: "num", q: `Ein Dienstleister garantiert im Service Level Agreement ${num(av)} % Verfügbarkeit, rund um die Uhr, bezogen auf ${days === 30 ? "einen Monat mit 30 Tagen" : "ein Jahr mit 365 Tagen"}. Wie viele Minuten Ausfall sind höchstens erlaubt? <span class="muted small">(auf 1 Nachkommastelle)</span>`, a: Math.round(mins * 10) / 10, tol: 0.06, unit: "min",
        sol: `Verfügbarkeit = Betriebszeit / vereinbarte Zeit. Erlaubter Ausfall = der Rest.<br>1. Vereinbarte Zeit: ${days} · 24 · 60 = ${num(days * 1440)} Minuten<br>2. Erlaubter Ausfallanteil: 100 % − ${num(av)} % = ${num(100 - av)} %<br>3. ${num(days * 1440)} · ${num((100 - av) / 100, 4)} = <b>${num(mins, 1)} Minuten</b>${mins > 120 ? ` (≈ ${num(mins / 60, 1)} Stunden)` : ""}<br>Jede Neun mehr verkleinert den erlaubten Ausfall auf ein Zehntel und kostet meist deutlich mehr.` };
    },
    pue() {
      const it = pick([200, 400, 500, 800, 1000]), f = pick([1.2, 1.3, 1.5, 1.6, 1.8, 2]);
      return { t: "num", q: `Ein Rechenzentrum verbraucht insgesamt ${num(it * f)} kW, davon entfallen ${it} kW auf die IT-Geräte selbst (Rest: Kühlung, Beleuchtung, USV). Wie hoch ist der PUE-Wert?`, a: f, tol: 0.006,
        sol: `PUE (Power Usage Effectiveness) = Gesamtenergie des Rechenzentrums / Energie der IT<br>${num(it * f)} / ${it} = <b>${num(f)}</b><br>1,0 wäre ideal (alles geht in die IT). ${f >= 1.8 ? "Dieser Wert ist eher schlecht." : f <= 1.3 ? "Das ist ein guter Wert." : "Das ist ein mittlerer Wert."} Kennzahl der Green IT.` };
    },
    hashChain() {
      const n = R(3, 6), k = R(1, n - 1);
      return { t: "num", q: `Eine Blockchain hat ${n} Blöcke (Block 1 bis ${n}). Jeder Block enthält den Hash seines Vorgängers. Jemand ändert heimlich eine Transaktion in Block ${k}. Bei wie vielen Blöcken stimmt danach der gespeicherte Vorgänger-Hash nicht mehr, wenn niemand etwas neu berechnet?`, a: 1,
        sol: `1. Durch die Änderung bekommt Block ${k} einen neuen Hash.<br>2. Block ${k + 1} hat aber noch den <b>alten</b> Hash von Block ${k} gespeichert → passt nicht mehr. Das fällt sofort auf.<br>3. Die Blöcke dahinter verweisen auf Blöcke, deren Inhalt sich nicht geändert hat, ihre Verweise stimmen also noch.<br>Antwort: <b>1</b> Block (Block ${k + 1}).<br>Will der Fälscher das verbergen, muss er Block ${k + 1} anpassen, dadurch ändert sich dessen Hash, also auch Block ${k + 2} … bis zum Ende (${n - k} Blöcke). Bei Proof of Work ist das extrem aufwendig, und die anderen Teilnehmer haben die echte Kette. Darum gilt eine Blockchain als manipulationssicher.` };
    },
  });

  W.units.push(
    {
      id: "w5", title: "Modellierung: ER und BPMN (31751)", desc: "Konzeptuelle Modellierung, ER-Modell mit (min,max), Geschäftsprozesse mit BPMN", exam: true,
      lessons: [
        L("w5-grund", "Grundlagen der Modellierung", [
          { h: "Was ist ein Modell?", html: `<p>Ein Modell ist eine vereinfachte Abbildung eines Ausschnitts der Wirklichkeit für einen bestimmten Zweck. Es lässt bewusst Details weg.</p><p><b>Konzeptuelle Modelle</b> beschreiben die Fachlichkeit (Was gibt es? Was passiert?), unabhängig davon, wie es später technisch umgesetzt wird. Sie helfen, dass Fachabteilung und IT dasselbe verstehen.</p>` },
          { h: "Sprachen und Sichten", html: `<table class="mini"><tr><td><b>Datensicht</b></td><td>ER-Modell, UML-Klassendiagramm</td></tr><tr><td><b>Prozesssicht</b></td><td>BPMN, EPK (ereignisgesteuerte Prozesskette), UML-Aktivitätsdiagramm</td></tr><tr><td><b>Organisationssicht</b></td><td>Organigramm</td></tr></table><p>Eine Modellierungssprache hat eine <b>Syntax</b> (welche Symbole, wie verbunden) und eine <b>Semantik</b> (was sie bedeuten).</p>` },
          { h: "Gute Modelle", html: `<p>Ein Modell ist gut, wenn es <b>richtig</b> (stimmt mit der Realität überein), <b>vollständig</b> für den Zweck, <b>verständlich</b> für die Zielgruppe und <b>syntaktisch korrekt</b> ist. Wer ein Modell bewertet, fragt immer: für wen und wozu?</p>` },
        ], [
          { t: "multi", q: "Welche Aussagen zu einem konzeptuellen Datenmodell stimmen?", opts: ["Es beschreibt fachliche Begriffe und ihre Beziehungen", "Es enthält Datentypen und Indizes der Datenbank", "Ein Tabellenschema mit Datentypen ist ein typisches Beispiel", "Es ist unabhängig vom späteren Datenbanksystem", "Es legt fest, auf welchem Server die Daten liegen"], a: [0, 3], sol: "Konzeptuell = <b>fachlich und technikunabhängig</b>, z. B. als ER-Modell.<br>Datentypen und Indizes gehören zum logischen bzw. physischen Modell, Server zur Infrastruktur.<br>Falsch: Tabellen mit Datentypen sind das logische Modell." },
          mc("Welche Sprache dient vor allem der Modellierung von Geschäftsprozessen?", ["BPMN", "ER-Modell", "SQL", "HTML"], "BPMN = Business Process Model and Notation. Das ER-Modell beschreibt Daten."),
          mc("Was beschreibt die Semantik einer Modellierungssprache?", ["Die Bedeutung der Symbole", "Die erlaubten Farben", "Die Dateigröße", "Die Schriftart"], "Syntax = Form (Symbole, Regeln), Semantik = Bedeutung."),
        ]),
        L("w5-er", "ER-Modell vertieft", [
          { h: "Elemente", html: `<table class="mini"><tr><td>Entitätstyp (Rechteck)</td><td>Klasse gleichartiger Objekte, z. B. Kunde</td></tr><tr><td>Beziehungstyp (Raute)</td><td>Zusammenhang, z. B. „erteilt“</td></tr><tr><td>Attribut (Ellipse)</td><td>Eigenschaft, Schlüssel unterstrichen</td></tr><tr><td>schwacher Entitätstyp (doppeltes Rechteck)</td><td>existiert nur mit einem anderen (Rechnungsposition zu Rechnung)</td></tr></table><p><b>Generalisierung/Spezialisierung</b> (is-a): Kunde ist Geschäftskunde oder Privatkunde.</p>` },
          { h: "(min,max)-Notation", html: `<p>An jeder Seite steht, an wie vielen Beziehungen ein einzelnes Objekt mindestens und höchstens teilnimmt:</p><p class="ex">Kunde (0,n) — erteilt — (1,1) Auftrag<br>Ein Kunde: keine bis viele Aufträge. Ein Auftrag: genau ein Kunde.</p><p>Min 0 = optional, Min 1 = Pflicht.</p><p class="warn">In der Chen-Notation (1:n) stehen die Zahlen auf der jeweils anderen Seite. Nicht verwechseln.</p>` },
          { h: "Vom ER-Modell zu Tabellen", html: `<ol><li>Jeder Entitätstyp → eigene Tabelle mit Primärschlüssel</li><li>1:n → Fremdschlüssel auf der n-Seite</li><li>n:m → eigene Tabelle mit beiden Fremdschlüsseln (und den Beziehungsattributen)</li><li>1:1 → Fremdschlüssel auf einer Seite</li></ol>` },
        ], ["erMinMax", "erTables", "erTablesMulti", "erMinMax", "erTablesMulti", "erMinMax",
          mc("Rechnungspositionen existieren nur zusammen mit ihrer Rechnung. Wie modelliert man sie?", ["Als schwachen Entitätstyp", "Als Attribut des Kunden", "Als Generalisierung", "Gar nicht"], "Ein schwacher Entitätstyp ist nur über seinen „Besitzer“ eindeutig identifizierbar."),
          mc("Was bedeutet die Untergrenze 0 in (0,n)?", ["Die Teilnahme an der Beziehung ist optional", "Die Teilnahme an der Beziehung ist Pflicht", "Es gibt höchstens eine Beziehung", "Die Beziehung hat keine Attribute"], "Min 0: Ein Objekt darf auch ohne Partner existieren."),
        ]),
        L("w5-bpmn", "Geschäftsprozesse mit BPMN", [
          { h: "Grundelemente", html: `<table class="mini"><tr><td>○ dünner Kreis</td><td>Startereignis</td></tr><tr><td>◉ dicker Kreis</td><td>Endereignis</td></tr><tr><td>abgerundetes Rechteck</td><td>Aktivität (Aufgabe)</td></tr><tr><td>◇ Raute</td><td>Gateway (Verzweigung/Zusammenführung)</td></tr><tr><td>durchgezogener Pfeil</td><td>Sequenzfluss (Reihenfolge)</td></tr><tr><td>gestrichelter Pfeil</td><td>Nachrichtenfluss (zwischen Pools)</td></tr></table>` },
          { h: "Gateways", html: `${D_XOR}<p><b>Exklusives Gateway (X):</b> Genau ein Weg wird genommen.</p>${D_AND}<p><b>Paralleles Gateway (+):</b> Alle Wege laufen, beim Zusammenführen wird auf alle gewartet.</p><p><b>Inklusives Gateway (O):</b> Einer oder mehrere Wege.</p>` },
          { h: "Pools und Lanes", html: `${D_POOL}<p>Ein <b>Pool</b> steht für einen eigenständigen Teilnehmer (Firma, Kunde). <b>Lanes</b> teilen einen Pool in Rollen oder Abteilungen. Zwischen Pools gibt es nur <b>Nachrichtenflüsse</b> (gestrichelt), keine Sequenzflüsse.</p>` },
        ], ["bpmnRand", "bpmnRand", "bpmnRand",
          mc(`${D_XOR}Wie viele Aufgaben werden bei einem Durchlauf dieses Prozesses ausgeführt?`, ["Genau 2", "Genau 3", "Genau 1", "Je nach Fall 2 oder 3"], "Bestand prüfen läuft immer. Am exklusiven Gateway (X) wird genau einer der beiden Wege genommen. Also 1 + 1 = 2 Aufgaben."),
          mc(`${D_AND}Wann darf „Versenden“ starten?`, ["Wenn „Rechnung schreiben“ und „Ware packen“ beide fertig sind", "Sobald eine der beiden Aufgaben fertig ist", "Direkt nach „Auftrag erfassen“, parallel zu den beiden", "Wenn „Ware packen“ fertig ist, die Rechnung folgt später"], "Das parallele Gateway (+) beim Zusammenführen wartet auf alle eingehenden Wege (Synchronisation)."),
          mc(`${D_POOL}Was bedeuten die gestrichelten Pfeile zwischen Kunde und Händler?`, ["Nachrichtenflüsse zwischen zwei Teilnehmern", "Sequenzflüsse innerhalb eines Prozesses", "Datenbankverbindungen", "Fehlerwege"], "Zwischen Pools fließen nur Nachrichten. Die Reihenfolge innerhalb eines Pools zeigen durchgezogene Sequenzflüsse."),
          mc("Ein Antrag wird geprüft. Danach wird er entweder genehmigt oder abgelehnt, nie beides. Welches Gateway passt?", ["Exklusives Gateway (X)", "Paralleles Gateway (+)", "Inklusives Gateway (O)", "Kein Gateway"], "Genau ein Weg aus mehreren: exklusiv."),
          mc("Eine Bestellung löst Rechnung, Versand und – nur bei Neukunden – ein Willkommensschreiben aus. Welches Gateway passt für diese Verzweigung am besten?", ["Inklusives Gateway (O)", "Exklusives Gateway (X)", "Paralleles Gateway (+)", "Ereignisbasiertes Gateway"], "Einige Wege immer, einer nur unter einer Bedingung: Einer oder mehrere Wege werden aktiv. Das ist das inklusive Gateway."),
          mc("Darf ein Sequenzfluss von einem Pool in einen anderen Pool führen?", ["Nein, zwischen Pools gibt es nur Nachrichtenflüsse", "Ja, wenn beide Pools zum selben Unternehmen gehören", "Ja, über ein paralleles Gateway am Poolrand", "Nur, wenn der Zielpool kein Startereignis hat"], "Pools sind eigenständige Teilnehmer. Deren Prozesse sind nur über Nachrichten gekoppelt."),
        ]),
        L("w5-bauen", "Modelle selbst bauen und prüfen", [
          { h: "Vom Text zum Modell", html: `<p>In der Klausur bekommst du meist einen Text und sollst daraus ein Modell machen. Bewährtes Vorgehen:</p><ol><li><b>Prozess (BPMN):</b> Start und Ende suchen, dann die Tätigkeiten als Aufgaben in Reihenfolge. Wörter wie „entweder … oder“ deuten auf ein exklusives Gateway, „gleichzeitig“ oder „sowohl … als auch“ auf ein paralleles, „zusätzlich, falls“ auf ein inklusives.</li><li><b>Daten (ER):</b> Hauptwörter werden Kandidaten für Entitätstypen, Verben für Beziehungen. Für jede Beziehung beide Fragen stellen: Wie viele mindestens, wie viele höchstens?</li><li>Am Ende prüfen: Hat jeder Zweig ein Ende? Passen die Gateways zusammen? Fließen zwischen Pools nur Nachrichten?</li></ol>` },
          { h: "Typische Fehler", html: `<ol><li>Sequenzfluss über Poolgrenzen (richtig: Nachrichtenfluss)</li><li>Ein Zweig endet im Nichts (kein Endereignis, kein Weiterfluss)</li><li>Paralleles Gateway teilt, exklusives führt zusammen (oder umgekehrt)</li><li>ER: Kardinalitäten vertauscht (Chen- und (min,max)-Notation verwechselt)</li><li>ER: n:m-Beziehung ohne eigene Tabelle umgesetzt</li></ol>` },
        ], ["bpmnOrder", "gatewayPick", "erCardPick", "fkWhere", "bpmnOrder", "gatewayPick", "erCardPick", "fkWhere",
          mc(`${D_BAD1}Was ist an diesem Modell falsch?`, ["Zwischen zwei Pools darf kein Sequenzfluss laufen, nur ein Nachrichtenfluss", "Ein Pool darf nach BPMN nur eine einzige Aufgabe enthalten", "Vor dem Endereignis fehlt im Händler-Pool ein Gateway", "Der Händler-Pool muss mit einem eigenen Startereignis beginnen"], "Pools sind eigenständige Teilnehmer. Ihre Prozesse sind nur über Nachrichten (gestrichelt) verbunden. Der durchgezogene Pfeil von „Bestellung senden“ zu „Auftrag bearbeiten“ muss ein Nachrichtenfluss sein, und der Händler-Prozess braucht ein eigenes Startereignis (z. B. Nachrichten-Start)."),
          mc(`${D_BAD2}Was fehlt in diesem Modell?`, ["Der Zweig „Antrag ablehnen“ endet im Nichts; es fehlt ein Endereignis", "Ein zweites Startereignis für den Ablehnungsfall", "Ein paralleles Gateway vor der Prüfung", "Ein Nachrichtenfluss zum Antragsteller ist Pflicht"], "Jeder Weg muss irgendwo enden. Nach „Antrag ablehnen“ braucht es ein Endereignis oder eine Zusammenführung mit dem anderen Zweig."),
          mc(`${D_BAD3}Was ist hier problematisch?`, ["Paralleles Gateway teilt, aber ein exklusives Gateway führt zusammen", "Das parallele Gateway braucht eine Bedingung an jedem Zweig", "Die beiden Aufgaben müssten nacheinander statt parallel liegen", "Ein Prozess darf nur ein Gateway enthalten"], "Nach einem parallelen Split kommen beide Zweige an. Ein exklusives Gateway beim Zusammenführen wartet nicht auf beide, der Prozess würde zweimal weiterlaufen. Richtig ist ein paralleles Gateway zum Synchronisieren."),
        ]),
      ],
    },
    {
      id: "w6", title: "Digitale Transformation (31951)", desc: "Industrie 4.0, Wertschöpfung, Smart City, Blockchain und FinTech, Technologieakzeptanz", exam: true,
      lessons: [
        L("w6-i40", "Industrie 4.0 und ihre Technologien", [
          { h: "Vier industrielle Revolutionen", html: `<ol><li>Mechanisierung mit Wasser- und Dampfkraft (Ende 18. Jh.)</li><li>Elektrifizierung und Massenproduktion am Fließband (Ende 19./Anfang 20. Jh.)</li><li>Elektronik und IT, Automatisierung (ab etwa 1970)</li><li>Vernetzung von Maschinen, Produkten und Menschen: cyber-physische Systeme (heute)</li></ol>` },
          { h: "Schlüsseltechnologien", html: `<table class="mini"><tr><td><b>Cyber-physisches System (CPS)</b></td><td>physisches Objekt mit Sensoren, Software und Netzanbindung</td></tr><tr><td><b>Internet der Dinge (IoT)</b></td><td>vernetzte Alltags- und Industriegeräte</td></tr><tr><td><b>Digitaler Zwilling</b></td><td>virtuelles Abbild einer realen Anlage, das mit echten Daten mitläuft</td></tr><tr><td><b>Cloud und Edge Computing</b></td><td>Rechenleistung zentral oder direkt an der Maschine</td></tr><tr><td><b>KI und Big Data</b></td><td>z. B. vorausschauende Wartung (Predictive Maintenance)</td></tr></table>` },
          { h: "Exkurs: Sicherheit und Datenschutz", html: `<p>Je mehr vernetzt ist, desto größer die Angriffsfläche. Produktionsanlagen waren früher abgeschottet und sind heute oft erreichbar. Dazu kommen personenbezogene Daten (z. B. Bewegungsdaten von Mitarbeitern), für die die DSGVO gilt.</p>` },
        ], [
          order("Bringe die industriellen Revolutionen in die richtige Reihenfolge (älteste zuerst).", ["Dampfmaschine und Mechanisierung", "Elektrifizierung und Fließband", "Elektronik, IT und Automatisierung", "Cyber-physische Systeme und Vernetzung"], "1. Dampf (18. Jh.), 2. Strom und Fließband, 3. Computer und Automatisierung (ab ca. 1970), 4. Vernetzung (Industrie 4.0)."),
          mc("Ein Hersteller lässt ein virtuelles Modell seiner Turbine mit den Echtzeit-Sensordaten mitlaufen, um Verschleiß vorherzusagen. Wie heißt das Modell?", ["Digitaler Zwilling", "Data Warehouse", "Predictive-Analytics-Dashboard", "Offline-Simulationsmodell"], "Digitaler Zwilling: virtuelles Abbild, gespeist mit echten Daten. Daraus entsteht z. B. vorausschauende Wartung."),
          { t: "multi", q: "Welche Aussagen zu cyber-physischen Systemen stimmen?", opts: ["Sie verbinden physische Objekte über Sensoren, Software und Netz mit der digitalen Welt", "Eine vernetzte Maschine, die Zustandsdaten sendet und Befehle empfängt, ist ein Beispiel", "Es sind reine Computersimulationen ohne physisches Gegenstück", "Sie sind eine Grundlage von Industrie 4.0", "Sie arbeiten grundsätzlich ohne Netzwerkverbindung"], a: [0, 1, 3], sol: "CPS = <b>physisch + digital vernetzt</b>, Grundlage von Industrie 4.0.<br>Eine reine Simulation hat kein physisches Gegenstück, und Vernetzung ist gerade der Kern." },
          mc("Was ist Predictive Maintenance?", ["Wartung auf Basis von Datenanalysen, bevor ein Ausfall eintritt", "Wartung in festen Intervallen nach Herstellerangabe", "Wartung sofort nach einem Ausfall durch Fernzugriff", "Wartung durch den Hersteller statt durch eigenes Personal"], "Sensordaten und Modelle sagen voraus, wann ein Teil voraussichtlich ausfällt."),
        ]),
        L("w6-wert", "Wertschöpfung und Anwendungssysteme", [
          { h: "Wertkette nach Porter (1985)", html: `<table class="mini"><tr><td><b>Primäre Aktivitäten</b></td><td>Eingangslogistik, Operationen (Produktion), Ausgangslogistik, Marketing und Vertrieb, Kundendienst</td></tr><tr><td><b>Unterstützende Aktivitäten</b></td><td>Unternehmensinfrastruktur, Personalwirtschaft, Technologieentwicklung, Beschaffung</td></tr></table><p>Entlang der Kette lassen sich klassische Anwendungssysteme einordnen (SCM, MES, CRM …) und neue digitale Entwicklungen zeigen, z. B. Plattformen, IoT-Services, Onlinekanäle.</p>` },
          { h: "Was ändert die Digitalisierung?", html: `<ol><li>Neue Geschäftsmodelle: Produkt als Service (Bezahlung pro Nutzung)</li><li>Plattformen verbinden Anbieter und Kunden direkt</li><li>Daten werden selbst zum Wert</li><li>Prozesse werden automatisiert und über Unternehmensgrenzen integriert</li></ol>` },
        ], [
          multi("Welche gehören nach Porter zu den primären Aktivitäten der Wertkette?", ["Eingangslogistik", "Unternehmensinfrastruktur", "Beschaffung", "Technologieentwicklung", "Personalwirtschaft"], [0], "Primär (direkt am Produkt): Eingangslogistik, Operationen, Ausgangslogistik, <b>Marketing und Vertrieb</b>, Kundendienst.<br>Unterstützend: Unternehmensinfrastruktur, <b>Personalwirtschaft</b>, <b>Technologieentwicklung</b> und <b>Beschaffung</b>. Vorsicht: Beschaffung ist unterstützend, Eingangslogistik primär.<br>Unternehmensinfrastruktur (Leitung, Controlling, Recht) ist eine unterstützende Aktivität."),
          mc("Ein Kompressorhersteller verkauft keine Kompressoren mehr, sondern berechnet je Kubikmeter Druckluft. Was ist das?", ["Ein digitales Geschäftsmodell nach dem Prinzip „Produkt als Service“", "Ein Leasingmodell mit fester monatlicher Rate je Kompressor", "Eine Plattform, die Druckluft verschiedener Anbieter vermittelt", "Eine Preisdifferenzierung nach Kundengruppen"], "Bezahlt wird die Nutzung, das Gerät bleibt beim Hersteller. Das geht nur mit vernetzter Messung (IoT)."),
        ]),
        L("w6-city", "Smart City und Smart Mobility", [
          { h: "Begriffe", html: `<p><b>Smart City:</b> Eine Stadt nutzt vernetzte Technik und Daten, um Verwaltung, Energie, Wasser, Gebäude und Verkehr effizienter und lebenswerter zu machen.</p><p><b>Smart Mobility:</b> vernetzter Verkehr, z. B. Ampeln, die auf das Verkehrsaufkommen reagieren, Sharing-Angebote, Echtzeit-Fahrpläne.</p><p><b>E-Government:</b> Verwaltungsleistungen online (Anträge, Termine).</p>` },
          { h: "Chancen und Risiken", html: `<p>Chancen: weniger Staus und Energie, bessere Services, Bürgerbeteiligung.<br>Risiken: Überwachung, Datenschutz, Abhängigkeit von Anbietern, Angriffe auf kritische Infrastruktur, digitale Spaltung.</p><p class="muted small">Im Modul werden diese Themen in Gruppenarbeit an Fällen bearbeitet (problembasiertes Lernen).</p>` },
        ], [
          mc("Eine Stadt steuert Ampeln anhand von Echtzeit-Verkehrsdaten, um Staus zu vermeiden. Zu welchem Bereich gehört das?", ["Smart Mobility", "E-Commerce", "FinTech", "Industrie 1.0"], "Proaktive Verkehrssteuerung ist ein Kernbaustein von Smart Mobility."),
          multi("Welche Risiken werden bei Smart Cities typischerweise diskutiert?", ["Überwachung und Datenschutz", "Cyberangriffe auf kritische Infrastruktur", "Abhängigkeit von einzelnen Anbietern (Lock-in)", "Weniger Verkehr durch intelligente Ampeln", "Digitale Spaltung, wenn nicht alle Zugang haben"], [0, 1, 2, 4], "Diskutierte Risiken: <b>Überwachung, Cyberangriffe, Lock-in</b> und <b>digitale Spaltung</b>.<br>Weniger Verkehr ist ein erhoffter Nutzen, kein Risiko."),
        ]),
        L("w6-fin", "Blockchain und FinTech", [
          { h: "Wie funktioniert eine Blockchain?", html: `<ol><li>Transaktionen werden zu <b>Blöcken</b> gebündelt.</li><li>Jeder Block enthält den <b>Hash</b> (digitalen Fingerabdruck) seines Vorgängers. So entsteht eine Kette.</li><li>Die Kette liegt verteilt bei vielen Teilnehmern, nicht bei einer zentralen Stelle.</li><li>Ein <b>Konsensverfahren</b> legt fest, wer den nächsten Block anhängen darf: z. B. Proof of Work (Bitcoin, Rechenaufwand) oder Proof of Stake (Ethereum seit 2022, Einsatz von Coins).</li></ol><p>Folge: Nachträgliche Änderungen fallen auf und sind praktisch nicht durchsetzbar.</p>` },
          { h: "FinTech und Banken", html: `<p><b>FinTechs</b> sind junge Firmen, die Finanzleistungen digital neu anbieten: Zahlungen, Kredite, Geldanlage (Robo-Advisor), Kontowechsel per App. Dazu kommen große IT-Konzerne mit eigenen Bezahldiensten.</p><p>Sie greifen besonders die kundennahen, gut digitalisierbaren Teile des Bankgeschäfts an. Klassische Banken haben oft alte Kernbankensysteme, die schwer zu ändern sind.</p>` },
        ], ["hashChain", "hashChain",
          { t: "multi", q: "Welche Aussagen zur Blockchain stimmen?", opts: ["Jeder Block enthält den Hash seines Vorgängers", "Die Kette liegt verteilt bei vielen Teilnehmern", "Eine zentrale Aufsichtsbehörde bestätigt jeden Block", "Eine Änderung in einem alten Block verändert alle folgenden Hashes", "Daten in einer Blockchain sind automatisch verschlüsselt und geheim"], a: [0, 1, 3], sol: "Manipulationsschutz entsteht durch <b>Hash-Verkettung</b> und <b>verteilte Kopien</b>: Eine Änderung fällt auf, weil sich alle folgenden Hashes ändern.<br>Es gibt keine zentrale Behörde (Konsensverfahren statt Aufsicht), und viele Blockchains sind öffentlich lesbar." },
          mc("Welches Konsensverfahren verwendet Bitcoin?", ["Proof of Work", "Proof of Stake", "Proof of Authority", "Delegated Proof of Stake"], "Bei Proof of Work lösen „Miner“ eine rechenintensive Aufgabe. Ethereum ist 2022 auf Proof of Stake umgestiegen."),
          mc("Ein Start-up bietet Geldanlage per App mit automatischer Portfolio-Verwaltung an. Wie heißt so ein Angebot?", ["Robo-Advisor (FinTech)", "Neobank", "Crowdfunding-Plattform", "Kernbankensystem"], "Algorithmen übernehmen die Anlageberatung und -verwaltung, typisches FinTech-Angebot."),
        ]),
        L("w6-akzeptanz", "Nutzung und Akzeptanz von Informationssystemen", [
          { h: "Soziotechnische Sicht", html: `<p>Ein Informationssystem besteht aus Technik <b>und</b> Menschen, Aufgaben und Organisation. Ein technisch gutes System scheitert, wenn es nicht zu Arbeitsweise und Bedürfnissen der Nutzer passt. Widerstände sind oft ein Hinweis auf echte Probleme.</p>` },
          { h: "Technology Acceptance Model (TAM)", html: `<p>Nach Davis (1989) hängt die Absicht, ein System zu nutzen, vor allem ab von:</p><ol><li><b>wahrgenommener Nützlichkeit</b> (Hilft es mir bei der Arbeit?)</li><li><b>wahrgenommener Benutzerfreundlichkeit</b> (Ist es leicht zu bedienen?)</li></ol><p>Spätere Modelle (z. B. UTAUT) ergänzen sozialen Einfluss und unterstützende Rahmenbedingungen.</p>` },
          { h: "Gestaltungsprinzipien", html: `<ol><li>Nutzer früh einbeziehen (Partizipation)</li><li>Nutzen sichtbar machen, Schulung anbieten</li><li>Technik und Arbeitsorganisation gemeinsam gestalten</li><li>Rückmeldungen nach der Einführung ernst nehmen</li></ol>` },
        ], [
          multi("Welche Faktoren stehen im Kern des Technology Acceptance Model (TAM)?", ["Wahrgenommene Nützlichkeit", "Wahrgenommene Benutzerfreundlichkeit", "Sozialer Einfluss durch Vorgesetzte", "Erleichternde Rahmenbedingungen", "Preis der Lösung"], [0, 1], "TAM: <b>wahrgenommene Nützlichkeit</b> und <b>wahrgenommene Benutzerfreundlichkeit</b> bestimmen die Nutzungsabsicht.<br>Sozialer Einfluss und erleichternde Bedingungen kommen erst im Nachfolgemodell <b>UTAUT</b> hinzu (Stand der Lehrbuchliteratur, im Modul genau nachlesen)."),
          mc("Ein neues System ist technisch einwandfrei, wird aber kaum genutzt, weil es nicht zu den Abläufen passt. Was zeigt das?", ["Informationssysteme sind soziotechnische Systeme", "Die Nutzer wurden nicht ausreichend geschult", "Das System hätte agil entwickelt werden müssen", "Akzeptanzprobleme lösen sich nach einiger Zeit"], "Technik, Menschen und Organisation müssen zusammenpassen. Widerstand ist oft ein Hinweis auf echte Probleme."),
        ]),
      ],
    },
    {
      id: "w7", title: "Informationsmanagement (31771)", desc: "Strategie und Governance, Portfolio, Bedarf, Architektur, Leistungserbringung, Compliance und Green IT", exam: true,
      lessons: [
        L("w7-strategie", "IT-Strategie und Governance", [
          { h: "Business-IT-Alignment", html: `<p>Die IT-Strategie muss zur Unternehmensstrategie passen: Was will das Unternehmen erreichen, und welche IT braucht es dafür? Ohne Abstimmung entstehen teure Insellösungen oder die IT bremst das Geschäft.</p>` },
          { h: "IT-Governance", html: `<p>Regeln, Strukturen und Prozesse, mit denen die IT gesteuert und kontrolliert wird: Wer entscheidet über IT-Investitionen? Wie werden Risiken begrenzt und Gesetze eingehalten?</p><table class="mini"><tr><td><b>COBIT</b></td><td>Rahmenwerk für IT-Governance und -Management</td></tr><tr><td><b>ITIL</b></td><td>Sammlung bewährter Praktiken für das IT-Service-Management</td></tr></table>` },
          { h: "Organisation der IT", html: `<p>Zentral (eine IT für alle), dezentral (jede Sparte eigene IT) oder hybrid. An der Spitze oft ein <b>CIO</b> (Chief Information Officer).</p>` },
        ], [
          mc("Was bezeichnet Business-IT-Alignment?", ["Die Abstimmung der IT-Strategie auf die Unternehmensziele", "Die Vereinheitlichung aller IT-Systeme im Konzern", "Die Ausrichtung der Geschäftsstrategie an der IT", "Die Verlagerung der IT zu externen Dienstleistern"], "Alignment = Ausrichtung. Die IT soll die Geschäftsstrategie unterstützen."),
          { t: "multi", q: "Welche Aussagen zu ITIL stimmen?", opts: ["Es sammelt bewährte Praktiken für das IT-Service-Management", "Es ist ein Standard für Informationssicherheit wie ISO 27001", "Es ist ein Rahmenwerk für Unternehmensarchitekturen", "Es ist ein Gesetz, das Unternehmen befolgen müssen", "Es ist eine Programmiermethode für agile Teams"], a: [0], sol: "ITIL = <b>Best Practices für IT-Services</b> (Störungen, Änderungen, Service Desk).<br>Unternehmensarchitektur ist TOGAF; ITIL ist freiwillig und keine Programmiermethode.<br>Falsch: Informationssicherheit regelt z. B. ISO/IEC 27001." },
        ]),
        L("w7-portfolio", "Multiprojekt- und Bedarfsmanagement", [
          { h: "Portfoliomanagement", html: `<p>Ein Unternehmen hat mehr Projektideen als Geld und Leute. Das <b>Projektportfolio</b> wählt die Projekte aus, die am meisten zur Strategie beitragen, und balanciert Nutzen, Risiko und Ressourcen.</p><p>Werkzeuge: Nutzwertanalyse, Portfolio-Matrix (Nutzen gegen Risiko), Wirtschaftlichkeitsrechnung.</p><p><b>Programm</b> = Bündel zusammengehöriger Projekte mit gemeinsamem Ziel.</p>` },
          { h: "Bedarfsmanagement", html: `<p>Sammeln, bewerten und priorisieren, was die Fachbereiche von der IT brauchen (Demand Management). Dazu gehört das <b>Anforderungsmanagement</b>.</p><p class="ex">MoSCoW: Must have, Should have, Could have, Won't have (this time)</p><p><b>Innovationsmanagement</b> sucht gezielt nach neuen Technologien, die dem Geschäft helfen könnten.</p>` },
        ], ["nutzwert", "nutzwert",
          mc("Was ist die Aufgabe des IT-Portfoliomanagements?", ["Die Projekte auswählen und steuern, die am meisten zur Strategie beitragen", "Den Fortschritt einzelner Projekte im Detail planen und überwachen", "Die IT-Kosten auf die Abteilungen verteilen", "Lizenzen und Hardware des Unternehmens verwalten"], "Es geht um die Gesamtsicht: Welche Projekte machen wir, welche nicht?"),
          mc("Was bedeutet das „W“ in MoSCoW?", ["Won't have (this time): wird diesmal bewusst nicht umgesetzt", "Will have: kommt in einer späteren Version", "Wish: ein Wunsch mit niedriger, aber vorhandener Priorität", "Would have: wird umgesetzt, wenn Zeit übrig bleibt"], "So ist klar dokumentiert, was ausdrücklich nicht im Umfang ist."),
        ]),
        L("w7-architektur", "Unternehmensarchitektur", [
          { h: "Architekturebenen", html: `<table class="mini"><tr><td><b>Geschäftsarchitektur</b></td><td>Ziele, Prozesse, Organisation</td></tr><tr><td><b>Anwendungs- und Datenarchitektur</b></td><td>welche Systeme, welche Daten, wie sie zusammenhängen</td></tr><tr><td><b>Technologiearchitektur</b></td><td>Server, Netze, Plattformen</td></tr></table><p>Rahmenwerke wie <b>TOGAF</b> helfen, Architekturen systematisch zu entwickeln.</p>` },
          { h: "Ziele", html: `<p>Hohe <b>Datenqualität</b> (eine Wahrheit statt widersprüchlicher Kopien), <b>Flexibilität</b> (Änderungen schnell umsetzen) und <b>Effizienz</b> (keine doppelten Systeme). Dazu gehört ein gutes <b>Geschäftsprozessmanagement</b>: Prozesse dokumentieren, messen und verbessern.</p>` },
        ], [
          mc("In welche Architekturebene gehört die Frage, welche Anwendungssysteme welche Daten austauschen?", ["Anwendungs- und Datenarchitektur", "Geschäfts- und Prozessarchitektur", "Technologie- und Infrastrukturarchitektur", "Sicherheits- und Netzarchitektur"], "Systeme und ihre Datenflüsse sind die Anwendungs- und Datenebene."),
          mc("Kundendaten liegen in fünf Systemen mit unterschiedlichen Adressen. Welches Architekturziel ist verletzt?", ["Datenqualität", "Technologievielfalt", "Mitarbeiterzufriedenheit", "Lieferzeit"], "Widersprüchliche Kopien derselben Daten sind ein klassisches Datenqualitätsproblem."),
        ]),
        L("w7-leistung", "Leistungserbringung: Make-or-buy und Service", [
          { h: "Selbst machen oder einkaufen?", html: `<table class="mini"><tr><td><b>Eigenentwicklung</b></td><td>passt genau, Know-how bleibt im Haus; aber teuer und langsam</td></tr><tr><td><b>Standardsoftware</b></td><td>schnell verfügbar, erprobt; aber Anpassung an Prozesse nötig</td></tr><tr><td><b>Outsourcing / Cloud</b></td><td>Skaleneffekte, Fachpersonal beim Anbieter; aber Abhängigkeit, Datenschutzfragen</td></tr></table>` },
          { h: "Service-Management und SLA", html: `<p>Die IT liefert <b>Services</b> (E-Mail, ERP-Betrieb, Support). Ein <b>Service Level Agreement</b> legt fest, was garantiert wird: Verfügbarkeit, Reaktionszeit, Support-Zeiten.</p><p class="ex">99,9 % Verfügbarkeit im Monat (30 Tage) = höchstens 43,2 Minuten Ausfall</p>` },
        ], ["sla", "verfSys", "sla", "verfSys", "makeBuy", "itTco",
          mc("Welcher Nachteil gehört typisch zum IT-Outsourcing?", ["Abhängigkeit vom Dienstleister", "Höhere Fixkosten im eigenen Haus", "Man braucht mehr eigenes Personal", "Es gibt keine Verträge"], "Wechsel sind oft schwierig (Lock-in). Deshalb sind gute Verträge und Ausstiegsregeln wichtig."),
        ]),
        L("w7-compliance", "Compliance und Nachhaltigkeit", [
          { h: "Compliance", html: `<p>Einhaltung von Gesetzen, Verträgen und eigenen Regeln. Für die IT besonders: <b>Datenschutz</b> (DSGVO), <b>Cybersicherheit</b> (z. B. EU-Vorgaben für wichtige Einrichtungen), Aufbewahrungspflichten, Lizenzrecht.</p><p class="muted small">Gesetze ändern sich laufend. Für Klausuren gilt der Stand in deinen Studienheften.</p>` },
          { h: "Green IT und Kreislaufwirtschaft", html: `<p><b>Green IT:</b> IT umweltfreundlicher betreiben (effiziente Rechenzentren, Virtualisierung, längere Nutzung von Geräten).</p><p class="ex">PUE = Gesamtenergie des Rechenzentrums / Energie der IT-Geräte</p><p><b>Green by IT:</b> IT hilft, anderswo Ressourcen zu sparen (Logistikoptimierung, Videokonferenzen).</p><p>Viele Unternehmen müssen über Nachhaltigkeit berichten. Die IT liefert dafür die Daten.</p>` },
        ], ["pue", "pue",
          mc("Was misst der PUE-Wert eines Rechenzentrums?", ["Gesamtenergie des Rechenzentrums geteilt durch Energie der IT", "Den Anteil erneuerbarer Energie am Stromverbrauch", "Die Energie, die ein Server pro Rechenaufgabe braucht", "Die Auslastung der Server im Verhältnis zur Kapazität"], "PUE = Gesamtenergie / IT-Energie. Je näher an 1, desto weniger geht für Kühlung und Nebenanlagen drauf."),
          mc("Eine Spedition spart mit einer Tourenplanungssoftware 15 % Kraftstoff. Wie nennt man das?", ["Green by IT", "Green IT im engeren Sinn", "Outsourcing", "Compliance-Verstoß"], "Die IT sorgt dafür, dass außerhalb der IT Ressourcen gespart werden."),
        ]),
      ],
    },
    {
      id: "w8", title: "Wissenschaftliches Arbeiten", desc: "Für Seminar und Bachelorarbeit: Fragestellung, Recherche, Zitieren, Aufbau, Methoden, KI", exam: true,
      lessons: [
        L("w8-grund", "Fragestellung und Aufbau", [
          { h: "Was macht eine Arbeit wissenschaftlich?", html: `<p>Eine klare <b>Forschungsfrage</b>, ein nachvollziehbares Vorgehen (Methode), Bezug auf den Stand der Forschung und belegte Aussagen. Jede fremde Idee wird gekennzeichnet.</p><p class="ex">Zu breit: „KI in Unternehmen“<br>Besser: „Welche Faktoren beeinflussen die Akzeptanz von KI-Assistenten bei Sachbearbeitern in mittelständischen Industrieunternehmen?“</p>` },
          { h: "Typischer Aufbau", html: `<ol><li>Einleitung: Problem, Forschungsfrage, Ziel, Vorgehen</li><li>Grundlagen: Begriffe und Theorien</li><li>Hauptteil: Methode, Ergebnisse, Diskussion</li><li>Fazit: Antwort auf die Frage, Grenzen, Ausblick</li><li>Literaturverzeichnis (und ggf. Anhang)</li></ol>` },
          { h: "Methoden in der Wirtschaftsinformatik", html: `<table class="mini"><tr><td><b>Literaturreview</b></td><td>systematische Auswertung vorhandener Studien</td></tr><tr><td><b>Fallstudie</b></td><td>tiefe Untersuchung eines oder weniger Fälle</td></tr><tr><td><b>Umfrage / Experiment</b></td><td>quantitativ, mit Statistik ausgewertet</td></tr><tr><td><b>Interviews</b></td><td>qualitativ</td></tr><tr><td><b>Design Science</b></td><td>ein Artefakt (Modell, Prototyp) entwickeln und bewerten</td></tr></table><p>Gütekriterien quantitativer Forschung: <b>Objektivität</b>, <b>Reliabilität</b> (zuverlässig, wiederholbar), <b>Validität</b> (misst, was es messen soll).</p>` },
        ], [
          mc("Welche Forschungsfrage ist am besten geeignet?", ["Wie beeinflusst ein ERP-System die Durchlaufzeit von Aufträgen in kleinen Maschinenbaufirmen?", "Welche Vorteile und Nachteile haben ERP-Systeme für Unternehmen aller Branchen und Größen?", "Wie lässt sich die Digitalisierung in deutschen Unternehmen allgemein beschreiben und erklären?", "Lohnt sich der Einsatz von ERP-Systemen für kleine Maschinenbaufirmen?"], "Gut ist eine Frage, die eng, beantwortbar und untersuchbar ist. Die anderen sind zu breit oder wertend."),
          mc("Ein Fragebogen liefert bei Wiederholung unter gleichen Bedingungen sehr ähnliche Ergebnisse. Welches Gütekriterium ist erfüllt?", ["Reliabilität", "Validität", "Objektivität", "Signifikanz"], "Reliabilität = Zuverlässigkeit, Messgenauigkeit. Ob er das Richtige misst, wäre Validität."),
          mc("Ein Student entwickelt einen Prototyp für eine Lager-App und bewertet ihn mit Nutzern. Welche Methode ist das?", ["Design Science", "Literaturreview", "Reine Umfrage", "Experiment ohne Artefakt"], "Design Science: ein nützliches Artefakt bauen und systematisch evaluieren, typisch in der Wirtschaftsinformatik."),
        ]),
        L("w8-quellen", "Recherche, Zitieren, Plagiat", [
          { h: "Gute Quellen finden", html: `<ol><li>Fachdatenbanken und den Bibliothekskatalog der Hochschule nutzen, dazu Google Scholar</li><li><b>Schneeballsystem:</b> Literaturverzeichnisse guter Quellen auswerten (rückwärts) und schauen, wer sie zitiert (vorwärts)</li><li>Bevorzugt begutachtete Fachartikel (peer review) und Fachbücher</li></ol><p class="warn">Wikipedia, Blogs und KI-Antworten sind zum Einstieg okay, aber keine zitierfähigen Belege für Fachaussagen.</p>` },
          { h: "Zitieren", html: `<p><b>Direktes Zitat:</b> wörtlich, in Anführungszeichen, mit Seitenangabe.<br><b>Indirektes Zitat:</b> sinngemäß in eigenen Worten, trotzdem mit Quelle.</p><p class="ex">Harvard/APA-Stil im Text: (Davis, 1989, S. 320)</p><p>Welcher Stil gilt, gibt der Lehrstuhl vor. Wichtig ist: einheitlich und vollständig. Literaturverwaltung wie Zotero oder Citavi erleichtert das sehr.</p>` },
          { h: "Plagiat und KI", html: `<p>Ein <b>Plagiat</b> ist die Übernahme fremder Gedanken oder Texte ohne Kennzeichnung, auch beim Umschreiben. Es führt zum Nichtbestehen und kann weitere Folgen haben.</p><p>Ob und wie KI-Werkzeuge erlaubt sind und wie ihre Nutzung zu kennzeichnen ist, legen Prüfungsamt und Lehrstuhl fest. Vor jeder Arbeit nachlesen. KI-Texte können falsche Fakten und erfundene Quellen enthalten: Alles selbst prüfen.</p>` },
        ], [
          mc("Du übernimmst einen Gedanken aus einem Fachartikel und formulierst ihn komplett neu. Was musst du tun?", ["Die Quelle trotzdem angeben (indirektes Zitat)", "Nichts, weil es eigene Worte sind", "Den Text in Anführungszeichen setzen", "Die Quelle nur im Literaturverzeichnis nennen"], "Auch sinngemäß übernommene Gedanken sind fremdes geistiges Eigentum und müssen belegt werden."),
          mc("Was versteht man unter dem Schneeballsystem bei der Recherche?", ["Über die Literaturverzeichnisse guter Quellen weitere finden", "In einer Datenbank mit vielen Suchbegriffen gleichzeitig suchen", "Eine Quelle lesen und ähnliche Titel im Katalog suchen", "Kommilitonen nach ihren Quellen fragen und diese übernehmen"], "Rückwärts (wen zitiert die Quelle?) und vorwärts (wer zitiert sie?)."),
          mc("Eine KI nennt dir eine passende Studie mit Autor und Jahr. Was tust du vor dem Zitieren?", ["Die Studie selbst finden, lesen und die Angaben prüfen", "Die KI nach dem DOI fragen und diesen angeben", "Prüfen, ob es den Autor gibt, und dann zitieren", "Die KI-Nutzung kennzeichnen und dann zitieren"], "KI-Systeme erfinden manchmal Quellen. Zitiert wird nur, was du selbst gelesen hast."),
          multi("Welche Quellen eignen sich als Beleg für eine Fachaussage in einer Seminararbeit?", ["Begutachteter Fachartikel (peer reviewed)", "Fachbuch eines wissenschaftlichen Verlags", "Wikipedia-Artikel als Hauptbeleg", "Unbelegte KI-Antwort", "Blogbeitrag eines Beratungsunternehmens ohne Quellen"], [0, 1], "Zitierfähig sind <b>geprüfte, nachvollziehbare</b> Quellen wie begutachtete Artikel und Fachbücher.<br>Wikipedia ist ein guter Einstieg, aber kein Hauptbeleg; KI-Antworten und unbelegte Blogs sind nicht zitierfähig."),
        ]),
      ],
    },
  );
})();
