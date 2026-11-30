// Codewerk – App-Logik
(function () {
  "use strict";
  const { shuffle, parse, parseFrac, simp, num, eur, m } = window.U;
  const STORE_KEY = "codewerk-v1";
  const STUDY_START = "2027-04-01";
  const AREAS = window.CW_AREAS;
  const MATHE = AREAS.find((a) => a.id === "mathe");
  const areaById = (id) => AREAS.find((a) => a.id === id);

  // Bereiche, die in späteren Schritten kommen
  const PLANNED = [];

  // ---------- Icons ----------
  const IC = {
    flame: '<path d="M12 3c1 3.5 5 5.2 5 10a5 5 0 0 1-10 0c0-2.4 1.2-3.8 2.3-5 .3 1.6 1 2.6 2 3 0-3 .2-5.6.7-8z"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    chev: '<path d="M9 5l7 7-7 7"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    math: '<path d="M5 7h6M8 4v6M14 7h5M5 16.5l5 0M14 14l5 5M19 14l-5 5"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
    brief: '<rect x="3.5" y="7" width="17" height="12" rx="2"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3.5 12.5h17"/>',
    code: '<path d="M8.5 7.5L4 12l4.5 4.5M15.5 7.5L20 12l-4.5 4.5M13.5 5l-3 14"/>',
    db: '<ellipse cx="12" cy="6" rx="7" ry="2.8"/><path d="M5 6v12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8"/>',
    cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8"/>',
    redo: '<path d="M19 8a8 8 0 1 0 1 6M19 3v5h-5"/>',
    mix: '<path d="M4 7h3.5c2 0 3.2 1 4.5 3l1 1.6c1.3 2 2.5 3.4 4.5 3.4H20M4 17h3.5c1.4 0 2.4-.6 3.3-1.6M14 8.6c.9-1 1.9-1.6 3.4-1.6H20M17.5 4.5L20 7l-2.5 2.5M17.5 14.5L20 17l-2.5 2.5"/>',
    lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    save: '<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14"/>',
    load: '<path d="M12 15V4M7.5 8.5L12 4l4.5 4.5M5 19.5h14"/>',
    trash: '<path d="M5 7h14M10 7V5h4v2M7 7l1 12.5h8L17 7"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8v.2"/>',
    book: '<path d="M5 5.5A1.5 1.5 0 0 1 6.5 4H19v14H6.5A1.5 1.5 0 0 0 5 19.5zM5 19.5A1.5 1.5 0 0 0 6.5 21H19"/>',
  };
  const icon = (n, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ""}</svg>`;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---------- Speicher ----------
  const fresh = () => ({ v: 1, created: today(), place: null, les: {}, days: [], xp: 0, mist: [], exams: {}, focus: "mathe" });
  let S;
  function load() {
    try { const raw = localStorage.getItem(STORE_KEY); S = raw ? Object.assign(fresh(), JSON.parse(raw)) : fresh(); }
    catch (e) { S = fresh(); }
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); }
    catch (e) { toast("Speichern nicht möglich. Ist der Speicher voll oder privater Modus aktiv?"); }
  }
  function today(d = new Date()) { const z = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`; }
  function logAnswer(ok) {
    const t = today(); S.log = S.log || {};
    const d = S.log[t] || (S.log[t] = { n: 0, ok: 0 }); d.n++; if (ok) d.ok++;
    const keys = Object.keys(S.log).sort(); if (keys.length > 400) delete S.log[keys[0]];
  }
  function markDay() { const t = today(); if (!S.days.includes(t)) { S.days.push(t); if (S.days.length > 800) S.days = S.days.slice(-800); } }
  function streak() {
    const set = new Set(S.days); const d = new Date(); let n = 0;
    if (!set.has(today(d))) d.setDate(d.getDate() - 1);
    while (set.has(today(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function daysUntil(iso) { const a = new Date(today() + "T00:00:00"), b = new Date(iso + "T00:00:00"); return Math.round((b - a) / 864e5); }

  // ---------- Lernstand-Helfer ----------
  const allLessons = (areaId) => AREAS.filter((a) => !areaId || a.id === areaId)
    .flatMap((a) => a.units.flatMap((u) => u.lessons.map((l) => Object.assign({ unit: u, area: a }, l))));
  const lessonById = (id) => allLessons().find((l) => l.id === id);
  const scored = (l) => l.ex.filter((e) => typeof e === "string" || e.t !== "mission");
  const topicState = (topic) => {
    if (!S.place || !S.place.res[topic]) return null;
    const r = S.place.res[topic];
    return r.c === r.n ? "sicher" : r.c > 0 ? "auffrischen" : "lernen";
  };
  function nextLesson(areaId = "mathe") {
    const ls = allLessons(areaId);
    return ls.find((l) => !S.les[l.id]?.done && topicState(l.topic) !== "sicher") || ls.find((l) => !S.les[l.id]?.done) || null;
  }
  const doneCount = (areaId) => allLessons(areaId).filter((l) => S.les[l.id]?.done).length;

  // ---------- Aufgaben erzeugen ----------
  function makeEx(spec, area = MATHE) {
    const gfn = typeof spec === "string" ? (area.gen[spec] || AREAS.map((a) => a.gen[spec]).find(Boolean)) : null;
    const ex = gfn ? Object.assign({ gen: spec }, gfn()) : JSON.parse(JSON.stringify(spec));
    if ((ex.t === "mc" || ex.t === "multi") && !ex.fixedOrder) {
      const order = shuffle(ex.opts.map((_, i) => i));
      ex.opts = order.map((i) => ex.opts[i]);
      ex.a = ex.t === "mc" ? order.indexOf(ex.a) : ex.a.map((i) => order.indexOf(i)).sort((x, y) => x - y);
    }
    return ex;
  }
  function answerText(ex) {
    if (ex.t === "mc") return ex.opts[ex.a];
    if (ex.t === "multi") return ex.a.map((i) => ex.opts[i]).join("<br>");
    if (ex.t === "frac") { const [n, d] = ex.a; return d === 1 ? m(n) : `${m(n)}/${d}`; }
    if (ex.digits) return String(ex.a);
    if (ex.t === "sql") return `<pre class="code"><code>${esc(ex.solution)}</code></pre>`;
    if (ex.unit === "€") return eur(ex.a);
    return num(ex.a, 4) + (ex.unit ? " " + ex.unit : "");
  }
  // Ergebnis: {ok, msg} oder {invalid, msg}
  function check(ex, input) {
    if (ex.t === "mc") return { ok: input === ex.a };
    if (ex.t === "multi") { const sel = [...input].sort((x, y) => x - y); return { ok: sel.length === ex.a.length && sel.every((v, i) => v === ex.a[i]) }; }
    if (ex.t === "num") {
      const v = parse(input);
      if (Number.isNaN(v)) return { invalid: true, msg: "Bitte gib eine Zahl ein, z. B. 12,5 oder −3." };
      const tol = ex.tol != null ? ex.tol : 1e-6 + Math.abs(ex.a) * 1e-9;
      return { ok: Math.abs(v - ex.a) <= tol + 1e-9 };
    }
    if (ex.t === "frac") {
      const f = parseFrac(input);
      if (!f) {
        if (!Number.isNaN(parse(input))) return { invalid: true, msg: "Bitte als Bruch eingeben, z. B. 3/4." };
        return { invalid: true, msg: "Bitte als Bruch eingeben, z. B. 3/4 oder −5/2." };
      }
      if (f[1] === 0) return { invalid: true, msg: "Der Nenner darf nicht 0 sein." };
      const [n, d] = simp(f[0], f[1]);
      const same = n === ex.a[0] && d === ex.a[1];
      if (same && ex.simplest) {
        const [n0, d0] = f[1] < 0 ? [-f[0], -f[1]] : f;
        if (n0 !== n || d0 !== d) return { ok: false, msg: "Der Wert stimmt, aber der Bruch ist noch nicht vollständig gekürzt." };
      }
      return { ok: same };
    }
    return { ok: false };
  }

  // ---------- SQL (sql.js) ----------
  let SQLP = null;
  function sqlReady() {
    if (!SQLP) SQLP = new Promise((resolve, reject) => {
      const go = () => window.initSqlJs({ locateFile: (f) => "vendor/" + f }).then(resolve, reject);
      if (window.initSqlJs) return go();
      const sc = document.createElement("script"); sc.src = "vendor/sql-wasm.js"; sc.onload = go; sc.onerror = () => { SQLP = null; reject(new Error("load")); };
      document.head.appendChild(sc);
    });
    return SQLP;
  }
  function sqlRun(db, q) {
    const r = db.exec(q);
    if (!r.length) return { cols: [], rows: [] };
    const last = r[r.length - 1];
    return { cols: last.columns, rows: last.values };
  }
  const normVal = (v) => (v == null ? null : typeof v === "number" ? Math.round(v * 100) / 100 : String(v).trim());
  function sameResult(a, b, ordered) {
    if (a.rows.length !== b.rows.length) return false;
    if (a.rows.length && a.rows[0].length !== b.rows[0].length) return false;
    let ra = a.rows.map((r) => JSON.stringify(r.map(normVal))), rb = b.rows.map((r) => JSON.stringify(r.map(normVal)));
    if (!ordered) { ra = ra.sort(); rb = rb.sort(); }
    return ra.every((x, i) => x === rb[i]);
  }
  function resTable(r, title) {
    if (!r.cols.length) return `<p class="small muted">${title}: keine Ergebniszeilen.</p>`;
    const max = 12, rows = r.rows.slice(0, max);
    const fmt = (v) => (v == null ? '<span class="muted">NULL</span>' : typeof v === "number" ? esc(String(Math.round(v * 100) / 100).replace(".", ",")) : esc(String(v)));
    return `<p class="small"><b>${title}</b> · ${r.rows.length} ${r.rows.length === 1 ? "Zeile" : "Zeilen"}</p><div class="restab"><table><tr>${r.cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr>${rows.map((row) => `<tr>${row.map((v) => `<td>${fmt(v)}</td>`).join("")}</tr>`).join("")}</table></div>${r.rows.length > max ? `<p class="small muted">… und ${r.rows.length - max} weitere</p>` : ""}`;
  }
  async function sqlCheck(ex, userQ) {
    const SQL = await sqlReady();
    const mk = () => { const db = new SQL.Database(); db.exec(window.CW_DB.SCHEMA); return db; };
    const du = mk(), ds = mk();
    let ru, rs;
    try {
      ru = sqlRun(du, userQ);
      if (ex.verify) ru = sqlRun(du, ex.verify);
    } catch (e) { du.close(); ds.close(); return { invalid: true, msg: "SQL-Fehler: " + String(e.message || e).replace(/^Error: /, "") }; }
    rs = sqlRun(ds, ex.solution); if (ex.verify) rs = sqlRun(ds, ex.verify);
    du.close(); ds.close();
    const ok = sameResult(ru, rs, ex.ordered || !!ex.verify);
    return { ok, html: resTable(ru, ex.verify ? "Tabelle nach deiner Änderung" : "Dein Ergebnis"), expHtml: ok ? "" : resTable(rs, "Erwartet") };
  }
  window.__cwSql = { sqlCheck, sqlReady };

  // ---------- Rendering-Grundlagen ----------
  const $app = document.getElementById("app");
  const $tab = document.getElementById("tabbar");
  let tab = "home";
  let session = null;

  function toast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg; t.hidden = false;
    clearTimeout(toast._t); toast._t = setTimeout(() => (t.hidden = true), 3200);
  }
  function show(html, focusSel) {
    $app.innerHTML = html;
    const f = focusSel && $app.querySelector(focusSel);
    if (f) f.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  function setTab(t) {
    tab = t; session = null;
    document.body.classList.remove("in-session");
    $tab.hidden = false;
    $tab.querySelectorAll("button").forEach((b) => { const on = b.dataset.tab === t; b.classList.toggle("active", on); b.setAttribute("aria-current", on ? "page" : "false"); });
    render();
  }
  function render() {
    if (session) return renderSession();
    ({ home: viewHome, path: viewPath, practice: viewPractice, more: viewMore }[tab] || viewHome)();
  }

  const top = (title, sub) => `<header class="top"><div class="brand"><div class="mark" aria-hidden="true">{ }</div><h1>${title}</h1></div>${sub || ""}</header>`;
  const streakChip = () => { const s = streak(); return `<span class="chip" aria-label="Lernserie: ${s} ${s === 1 ? "Tag" : "Tage"}">${icon("flame", "fl")}${s}</span>`; };
  const bar = (p, label) => `<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(p * 100)}" aria-label="${label}"><i style="width:${Math.round(p * 100)}%"></i></div>`;

  // ---------- Start ----------
  function heroFor(area) {
    const nl = nextLesson(area.id);
    if (area.id === "mathe" && !S.place) {
      return `<section class="hero"><p class="eyebrow">Erster Schritt</p><h2>Mathe-Einstufungstest</h2><p>28 Aufgaben aus 14 Themen, ca. 15–20 Minuten. Danach weißt du, wo deine Lücken sind, und bekommst deinen Lernpfad.</p><button class="btn inv" data-act="placement">Test starten</button><button class="link inv-link" data-act="skipPlacement">Erst mal ohne Test lernen</button></section>`;
    }
    if (nl) {
      const st = area.id === "mathe" ? topicState(nl.topic) : null;
      const nEx = nl.ex.length;
      return `<section class="hero"><p class="eyebrow">Weiter lernen · ${area.short}</p><h2>${nl.title}</h2><p>${nl.unit.title} · ${nl.learn.length} Erklärungen, ${nEx} Aufgaben${st === "auffrischen" ? " · laut Test: auffrischen" : st === "lernen" ? " · laut Test: neu lernen" : ""}</p><button class="btn inv" data-act="lesson" data-id="${nl.id}">Lektion starten</button></section>`;
    }
    return `<section class="hero"><p class="eyebrow">${area.short}</p><h2>Alle verfügbaren Lektionen geschafft</h2><p>Halte das Wissen frisch mit gemischtem Training. Weitere Inhalte folgen.</p><button class="btn inv" data-act="mixed">Gemischt üben</button></section>`;
  }
  function viewHome() {
    const focus = areaById(S.focus) || MATHE;
    const other = AREAS.find((a) => a.id !== focus.id);
    const onl = other && nextLesson(other.id);
    const d = daysUntil(STUDY_START);
    const total = allLessons().length, done = doneCount();
    const mist = S.mist.length;
    show(`${top("Codewerk", streakChip())}
      ${heroFor(focus)}
      ${onl ? `<button class="card row next2" data-act="lesson" data-id="${onl.id}">${icon(other.icon || "math", "tint")}<span class="grow"><span class="muted small block">Auch dran · ${other.short}</span><b>${onl.title}</b></span>${icon("chev", "chev")}</button>` : ""}
      <section class="grid2">
        <div class="card stat"><span class="big">${d > 0 ? d : 0}</span><span class="muted small">Tage bis Studienstart (1. April 2027)</span></div>
        <div class="card stat"><span class="big">${done}/${total}</span><span class="muted small">Lektionen geschafft</span>${bar(done / total, "Fortschritt gesamt")}</div>
      </section>
      ${mist ? `<button class="card row" data-act="mistakes">${icon("redo", "tint")}<span class="grow"><b>Fehlertrainer</b><span class="muted small block">${mist} ${mist === 1 ? "Aufgabe wartet" : "Aufgaben warten"} auf eine zweite Chance</span></span>${icon("chev", "chev")}</button>` : ""}
      <h2 class="sec">Deine Bereiche</h2>
      <div class="stack">
        ${AREAS.map((a) => `<button class="card row" data-act="area" data-id="${a.id}">${icon(a.icon || "math", "tint")}<span class="grow"><b>${a.title}</b><span class="muted small block">${a.desc}</span></span><span class="chip lvl">${doneCount(a.id)}/${allLessons(a.id).length}</span></button>`).join("")}
        ${PLANNED.map((p) => `<div class="card row dim" aria-disabled="true">${icon(p.icon)}<span class="grow"><b>${p.title}</b><span class="muted small block">${p.desc}</span></span><span class="chip">Bald</span></div>`).join("")}
      </div>
      <p class="muted small center foot">Mathe ausgerichtet an den Einheiten von Modul 31101 laut FernUni-Website. KI-Werkzeugkunde: Stand 30.11.2026.</p>`);
  }

  // ---------- Lernpfad ----------
  let pathArea = "mathe";
  function viewPath() {
    const area = areaById(pathArea) || MATHE;
    const rec = nextLesson(area.id);
    const unitHtml = area.units.map((u) => {
      if (u.master) {
        const ex = S.exams[u.id];
        const ready = area.units.filter((x) => x.exam && !x.master).every((x) => S.exams[x.id]?.passed);
        return `<section class="unit"><button class="card row master${ex?.passed ? " done" : ""}" data-act="exam" data-id="${u.id}">${icon(ex?.passed ? "check" : "target", "tint")}<span class="grow"><b>${u.title}</b><span class="muted small block">${u.desc}</span>${ex?.passed ? `<span class="tag good">${icon("check")}Bestanden · ${ex.best}/${ex.n}</span>` : ready ? `<span class="tag acc">Bereit</span>` : `<span class="tag">Empfohlen nach allen Stufenprüfungen</span>`}</span>${icon("chev", "chev")}</button></section>`;
      }
      if (u.soon) return `<section class="unit dim"><div class="unit-h"><h3>${u.title}</h3><span class="chip">${u.soon}</span></div><p class="muted small">${u.desc}</p></section>`;
      const done = u.lessons.filter((l) => S.les[l.id]?.done).length;
      const ex = S.exams[u.id];
      const examRow = u.exam ? `<li><button class="lrow exam${ex?.passed ? " done" : ""}" data-act="exam" data-id="${u.id}"><span class="num" aria-hidden="true">${ex?.passed ? icon("check") : icon("target")}</span><span class="grow"><b>Stufenprüfung</b>${ex?.passed ? `<span class="tag good">${icon("check")}Bestanden · ${ex.best}/${ex.n}</span>` : done === u.lessons.length ? `<span class="tag acc">Bereit</span>` : `<span class="tag">Nach allen Lektionen empfohlen</span>`}</span>${icon("chev", "chev")}</button></li>` : "";
      return `<section class="unit"><div class="unit-h"><h3>${u.title}</h3><span class="chip lvl">${done}/${u.lessons.length}</span></div><p class="muted small">${u.desc}</p>
        <ol class="lessons">${u.lessons.map((l, i) => {
          const st = S.les[l.id]; const ts = area.id === "mathe" ? topicState(l.topic) : null;
          const ns = scored(l).length;
          const badge = st?.done ? `<span class="tag good">${icon("check")}Geschafft · ${st.best}/${ns}</span>`
            : rec && rec.id === l.id ? `<span class="tag acc">Empfohlen</span>`
            : ts === "sicher" ? `<span class="tag">Test: sicher</span>` : ts === "auffrischen" ? `<span class="tag warm">Test: auffrischen</span>` : "";
          return `<li><button class="lrow${st?.done ? " done" : ""}" data-act="lesson" data-id="${l.id}"><span class="num" aria-hidden="true">${st?.done ? icon("check") : i + 1}</span><span class="grow"><b>${l.title}</b>${badge}</span>${icon("chev", "chev")}</button></li>`;
        }).join("")}${examRow}</ol></section>`;
    }).join("");
    show(`${top("Lernpfad")}
      <div class="areas" role="tablist" aria-label="Bereich wählen">
        ${AREAS.map((a) => `<button class="achip${a.id === area.id ? " on" : ""}" role="tab" aria-selected="${a.id === area.id}" data-act="pathArea" data-id="${a.id}">${icon(a.icon || "math")}${a.short}</button>`).join("")}
      </div>
      ${area.id === "ki" ? `<p class="muted small">Jede Stufe endet mit einer Prüfung (10 Fragen, ab 80 % bestanden). Praxis-Missionen machst du in Claude und hakst sie hier ab. Am Ende wartet die Meisterprüfung.</p>` : ""}
      ${unitHtml}`);
  }

  // ---------- Üben ----------
  function viewPractice() {
    const doneL = allLessons().filter((l) => S.les[l.id]?.done);
    show(`${top("Üben")}
      <div class="stack">
        <button class="card row" data-act="mixed" ${doneL.length ? "" : "disabled"}>${icon("mix", "tint")}<span class="grow"><b>Gemischtes Training</b><span class="muted small block">${doneL.length ? `10 Aufgaben aus ${doneL.length} geschafften ${doneL.length === 1 ? "Lektion" : "Lektionen"}` : "Wird frei, sobald du eine Lektion geschafft hast"}</span></span>${icon("chev", "chev")}</button>
        <button class="card row" data-act="mistakes" ${S.mist.length ? "" : "disabled"}>${icon("redo", "tint")}<span class="grow"><b>Fehlertrainer</b><span class="muted small block">${S.mist.length ? `${S.mist.length} ${S.mist.length === 1 ? "Aufgabe" : "Aufgaben"}. Richtig gelöst verschwinden sie.` : "Keine offenen Fehler"}</span></span>${icon("chev", "chev")}</button>
        <button class="card row" data-act="placementResult" ${S.place && S.place.res ? "" : "disabled"}>${icon("target", "tint")}<span class="grow"><b>Ergebnis Einstufungstest</b><span class="muted small block">${S.place && S.place.date ? "Vom " + new Date(S.place.date).toLocaleDateString("de-DE") : "Noch nicht gemacht"}</span></span>${icon("chev", "chev")}</button>
      </div>
      ${AREAS.map((a) => `<h2 class="sec">Gezielt üben · ${a.short}</h2>
      <div class="stack">${allLessons(a.id).map((l) => `<button class="card row slim" data-act="drill" data-id="${l.id}"><span class="grow">${l.title}</span>${icon("chev", "chev")}</button>`).join("")}</div>`).join("")}`);
  }

  // ---------- Mehr ----------
  function viewMore() {
    show(`${top("Mehr")}
      <div class="stack">
        <button class="card row" data-act="placement">${icon("target", "tint")}<span class="grow"><b>Einstufungstest ${S.place && S.place.res ? "wiederholen" : "machen"}</b><span class="muted small block">28 Aufgaben, neue Zahlen</span></span>${icon("chev", "chev")}</button>
        <button class="card row" data-act="export">${icon("save", "tint")}<span class="grow"><b>Sicherung speichern</b><span class="muted small block">Lernstand als Datei sichern</span></span></button>
        <label class="card row" for="importFile">${icon("load", "tint")}<span class="grow"><b>Sicherung laden</b><span class="muted small block">Lernstand aus Datei wiederherstellen</span></span></label>
        <input type="file" id="importFile" accept="application/json,.json" class="sr-only">
        <button class="card row" data-act="reset">${icon("trash", "bad-ic")}<span class="grow"><b>Alles zurücksetzen</b><span class="muted small block">Löscht den Lernstand auf diesem Gerät</span></span></button>
      </div>
      <h2 class="sec">So gibst du Antworten ein</h2>
      <div class="card prose small">
        <p><b>Zahlen:</b> mit Komma oder Punkt, z. B. 12,5. Tausenderpunkte sind erlaubt.</p>
        <p><b>Brüche:</b> mit Schrägstrich, z. B. 3/4 oder −5/2. Immer vollständig kürzen.</p>
        <p><b>Minus und Schrägstrich:</b> Unter dem Eingabefeld gibt es dafür Tasten, weil die iPhone-Zahlentastatur sie nicht hat.</p>
      </div>
      <h2 class="sec">Über Codewerk</h2>
      <div class="card prose small">
        <p>Lern- und Studien-App zur Vorbereitung auf den B.Sc. Wirtschaftsinformatik an der FernUni Hagen, mit KI-Meisterkurs.</p>
        <p>Dein Lernstand bleibt nur auf diesem Gerät. Speichere ab und zu eine Sicherung.</p>
        <p class="muted">Version 0.4 · Mathe, KI, BWL/WI, C#, Datenbanken</p>
      </div>`);
    document.getElementById("importFile").addEventListener("change", importFile);
  }

  function exportData() {
    const blob = new Blob([JSON.stringify(S, null, 1)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = `codewerk-sicherung-${today()}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast("Sicherung erstellt.");
  }
  function importFile(e) {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const d = JSON.parse(r.result);
        if (!d || d.v !== 1 || typeof d.les !== "object") throw new Error();
        d.exams = d.exams || {};
        if (!confirm("Aktuellen Lernstand durch die Sicherung ersetzen?")) return;
        S = Object.assign(fresh(), d); save(); toast("Sicherung geladen."); render();
      } catch (err) { toast("Die Datei ist keine gültige Codewerk-Sicherung."); }
    };
    r.readAsText(f);
  }

  // ---------- Sitzungen ----------
  // session: {kind, title, items:[ex], i, results:[bool], learn?:[], li?, lessonId?, phase:'learn'|'ex'|'end', answered, chosen}
  function startSession(s) {
    session = Object.assign({ i: 0, results: [], phase: s.learn ? "learn" : "ex", li: 0, answered: null }, s);
    document.body.classList.add("in-session");
    $tab.hidden = true;
    renderSession();
  }
  function endSession() { setTab(tab); }

  function startLesson(id) {
    const l = lessonById(id); if (!l) return;
    S.focus = l.area.id; save();
    startSession({ kind: "lesson", title: l.title, lessonId: id, areaId: l.area.id, learn: l.learn, items: l.ex.map((e) => makeEx(e, l.area)) });
  }
  function startDrill(id) {
    const l = lessonById(id); if (!l) return;
    const gens = l.ex.filter((e) => typeof e === "string");
    const fixed = l.ex.filter((e) => typeof e !== "string" && e.t !== "mission");
    const items = gens.length ? Array.from({ length: 8 }, (_, i) => makeEx(gens[i % gens.length], l.area)) : fixed.map((e) => makeEx(e, l.area));
    startSession({ kind: "drill", title: l.title, drillId: id, items: shuffle(items) });
  }
  function startMixed() {
    const ls = allLessons().filter((l) => S.les[l.id]?.done);
    if (!ls.length) return toast("Schaffe zuerst eine Lektion.");
    const pool = ls.flatMap((l) => scored(l).map((e) => [e, l.area]));
    const picked = shuffle(pool).slice(0, 10);
    const items = Array.from({ length: Math.min(10, Math.max(picked.length, 10)) }, (_, i) => { const [e, a] = picked[i % picked.length]; return makeEx(e, a); });
    startSession({ kind: "mixed", title: "Gemischtes Training", items });
  }
  function startExam(unitId) {
    const area = AREAS.find((a) => a.units.some((u) => u.id === unitId));
    const unit = area.units.find((u) => u.id === unitId);
    const src = unit.master ? area.units.filter((u) => !u.master) : [unit];
    const pool = src.flatMap((u) => u.lessons.flatMap((l) => scored(l)));
    const items = shuffle(pool).slice(0, unit.master ? 20 : 10).map((e) => makeEx(e, area));
    startSession({ kind: "exam", title: unit.master ? "Meisterprüfung" : "Prüfung " + unit.title.split("·")[0].trim(), unitId, passMin: unit.master ? 0.85 : 0.8, items });
  }
  function startMistakes() {
    if (!S.mist.length) return toast("Keine offenen Fehler.");
    const items = S.mist.slice(0, 10).map((x) => Object.assign(JSON.parse(JSON.stringify(x.ex)), { _mid: x.id }));
    startSession({ kind: "mistakes", title: "Fehlertrainer", items });
  }
  function startPlacement() {
    const items = [];
    for (const t of MATHE.placement.topics) for (const spec of t.q) { const ex = makeEx(spec); ex._topic = t.id; items.push(ex); }
    startSession({ kind: "placement", title: "Einstufungstest", items, intro: true, phase: "intro" });
  }

  function renderSession() {
    const s = session;
    const head = (label, p) => `<header class="shead"><button class="iconbtn" data-act="quit" aria-label="Beenden">${icon("x")}</button><div class="grow">${bar(p, label)}</div><span class="muted small" aria-hidden="true">${label}</span></header>`;
    if (s.phase === "intro") {
      return show(`${head("Start", 0)}<section class="card prose"><h2 class="ptitle">Einstufungstest Mathe</h2>
        <p>Du bekommst 28 Aufgaben aus 14 Themen, vom Bruchrechnen bis zu Ableitungen und Logik. Danach empfiehlt dir die App, wo du anfangen sollst.</p>
        <p>Rechne auf Papier mit, ein Taschenrechner ist erlaubt (bei Logarithmen und Zinseszins nötig).</p>
        <p><b>Ehrlich bleiben:</b> Wenn du etwas nicht weißt, tippe auf „Weiß ich nicht“. Raten verfälscht deinen Lernpfad.</p>
        <button class="btn" data-act="begin">Los geht's</button>`, ".ptitle");
    }
    if (s.phase === "learn") {
      const c = s.learn[s.li];
      return show(`${head(`Erklärung ${s.li + 1}/${s.learn.length}`, (s.li + 1) / (s.learn.length + s.items.length))}
        <article class="card prose learn"><p class="eyebrow dark">${esc(s.title)}</p><h2 class="ptitle" tabindex="-1">${c.h}</h2>${c.html}</article>
        <div class="row2">${s.li > 0 ? `<button class="btn ghost" data-act="lprev">Zurück</button>` : ""}<button class="btn" data-act="lnext">${s.li < s.learn.length - 1 ? "Weiter" : "Zu den Aufgaben"}</button></div>`, ".ptitle");
    }
    if (s.phase === "end") return renderEnd();
    const ex = s.items[s.i];
    const offset = s.learn ? s.learn.length : 0;
    const total = offset + s.items.length;
    const label = `Aufgabe ${s.i + 1}/${s.items.length}`;
    let inputHtml;
    if (ex.t === "mc") {
      inputHtml = `<fieldset class="opts"><legend class="sr-only">Antwort auswählen</legend>${ex.opts.map((o, i) => `<button class="opt" data-act="opt" data-i="${i}" aria-pressed="false">${o}</button>`).join("")}</fieldset>`;
    } else if (ex.t === "multi") {
      inputHtml = `<p class="hint">Mehrere Antworten können richtig sein.</p><fieldset class="opts multi"><legend class="sr-only">Alle richtigen Antworten auswählen</legend>${ex.opts.map((o, i) => `<button class="opt" data-act="mopt" data-i="${i}" aria-pressed="false"><span class="box" aria-hidden="true"></span><span>${o}</span></button>`).join("")}</fieldset>`;
    } else if (ex.t === "sql") {
      inputHtml = `<details class="schema-d"><summary>Tabellen anzeigen</summary>${window.CW_DB.SCHEMA_HTML}</details><label for="ans" class="sr-only">Deine SQL-Abfrage</label><textarea id="ans" class="sqlin" rows="5" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="SELECT …"></textarea><p class="hint small">Am PC: Strg + Enter zum Prüfen. SQL-Fehler zählen nicht als falsch.</p>`;
      sqlReady();
    } else if (ex.t === "mission") {
      inputHtml = `<p class="hint">Mach die Aufgabe in Claude und hake ab, was du erledigt hast. Missionen werden nicht bewertet.</p><fieldset class="opts multi"><legend class="sr-only">Checkliste</legend>${ex.opts.map((o, i) => `<button class="opt" data-act="mopt" data-i="${i}" aria-pressed="false"><span class="box" aria-hidden="true"></span><span>${o}</span></button>`).join("")}</fieldset>`;
    } else {
      inputHtml = `<label for="ans" class="sr-only">Deine Antwort</label><div class="ansrow"><input id="ans" type="text" inputmode="decimal" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="${ex.t === "frac" ? "z. B. 3/4" : "Antwort"}">${ex.unit ? `<span class="aunit">${ex.unit}</span>` : ""}</div>
        <div class="keys" aria-label="Sonderzeichen"><button data-key="-" aria-label="Minus">−</button><button data-key="/" aria-label="Bruchstrich">/</button><button data-key="," aria-label="Komma">,</button></div>`;
    }
    show(`${head(label, (offset + s.i) / total)}
      <section class="card qcard"><p class="eyebrow dark">${esc(s.title)}${s.kind === "placement" ? " · " + esc(MATHE.placement.topics.find((t) => t.id === ex._topic).name) : ""}</p>
        <div class="q${ex.t === "mission" ? " mission" : ""}" role="heading" aria-level="2" tabindex="-1">${ex.q}</div>${inputHtml}
        <div id="fb" class="fb" aria-live="polite"></div></section>
      <div id="actions" class="stack">${ex.t === "mission" ? `<button class="btn" data-act="check">Weiter</button><button class="link center block" data-act="check">Später machen</button>` : `<button class="btn" data-act="check" ${ex.t === "mc" || ex.t === "multi" ? "disabled" : ""}>Prüfen</button>
      <button class="link center block" data-act="idk">Weiß ich nicht</button>`}</div>`, ex.t === "num" || ex.t === "frac" ? null : ".q");
    const inp = document.getElementById("ans");
    if (inp) {
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && (inp.tagName !== "TEXTAREA" || e.ctrlKey || e.metaKey)) { e.preventDefault(); doCheck(); } });
      // Auf dem Handy nicht automatisch fokussieren (Tastatur verdeckt die Aufgabe), am PC schon
      if (window.matchMedia("(pointer: fine)").matches) inp.focus();
      else $app.querySelector(".q").focus({ preventScroll: true });
    }
  }

  function doCheck(idk) {
    const s = session; const ex = s.items[s.i];
    if (s.answered) return;
    let res;
    if (ex.t === "mission") { s.results[s.i] = null; markDay(); save(); nextItem(); return; }
    if (idk) res = { ok: false, idk: true };
    else if (ex.t === "mc") { if (s.chosen == null) return; res = check(ex, s.chosen); }
    else if (ex.t === "multi") { if (!s.multi || !s.multi.size) return; res = check(ex, [...s.multi]); }
    else {
      const v = document.getElementById("ans").value;
      if (!v.trim()) { feedback({ invalid: true, msg: "Bitte gib zuerst eine Antwort ein." }); return; }
      if (ex.t === "sql") {
        if (s.busy) return; s.busy = true;
        const fb = document.getElementById("fb"); fb.className = "fb note"; fb.innerHTML = "<p>SQL wird ausgeführt …</p>";
        sqlCheck(ex, v).then((r) => { s.busy = false; if (session === s && s.items[s.i] === ex) applyResult(r, ex); })
          .catch(() => { s.busy = false; feedback({ invalid: true, msg: "Die SQL-Umgebung konnte nicht geladen werden. Bist du offline? Beim ersten Mal braucht sie Internet." }); });
        return;
      }
      res = check(ex, v);
    }
    applyResult(res, ex);
  }

  function applyResult(res, ex) {
    const s = session;
    if (res.invalid) { feedback(res); return; }
    s.answered = res; s.results[s.i] = res.ok;
    logAnswer(res.ok);
    // Fehler merken bzw. entfernen
    if (s.kind === "mistakes") {
      if (res.ok) S.mist = S.mist.filter((x) => x.id !== ex._mid);
    } else if (!res.ok && s.kind !== "placement" && s.kind !== "exam") {
      const copy = JSON.parse(JSON.stringify(ex)); delete copy._mid;
      S.mist.unshift({ id: Date.now() + "-" + s.i, ex: copy, from: s.title, date: today() });
      S.mist = S.mist.slice(0, 60);
    }
    markDay(); save();
    // Anzeige
    const inp = document.getElementById("ans");
    if (inp) { inp.readOnly = true; if (!res.idk) inp.classList.add(res.ok ? "ok" : "bad"); }
    $app.querySelectorAll(".keys button").forEach((b) => (b.disabled = true));
    $app.querySelectorAll(".opt").forEach((b, i) => {
      b.disabled = true;
      if (ex.t === "multi") {
        const should = ex.a.includes(i), did = s.multi && s.multi.has(i);
        if (should) b.classList.add(did ? "right" : "missed");
        else if (did) b.classList.add("wrong");
        return;
      }
      if (i === ex.a) b.classList.add("right");
      else if (i === s.chosen && !res.ok) b.classList.add("wrong");
    });
    feedback(res, ex);
    const last = s.i === s.items.length - 1;
    document.getElementById("actions").innerHTML = `<button class="btn ${res.ok ? "good" : ""}" data-act="next">${last ? "Ergebnis ansehen" : "Weiter"}</button>`;
    document.querySelector('[data-act="next"]').focus({ preventScroll: true });
  }

  function feedback(res, ex) {
    const fb = document.getElementById("fb");
    if (res.invalid) { fb.className = "fb note"; fb.innerHTML = `<p>${esc(res.msg)}</p>`; return; }
    const placement = session.kind === "placement" || session.kind === "exam";
    if (res.ok) {
      fb.className = "fb good";
      fb.innerHTML = `<p class="fbh">${icon("check")}Richtig</p>${res.html || ""}${placement ? "" : `<details><summary>${ex.t === "sql" ? "Musterlösung ansehen" : "Lösungsweg ansehen"}</summary><div class="sol">${ex.t === "sql" ? answerText(ex) : ""}${ex.sol}</div></details>`}`;
    } else {
      fb.className = res.idk ? "fb idk" : "fb bad";
      fb.innerHTML = `<p class="fbh">${res.idk ? "Kein Problem, so geht es:" : icon("x") + "Nicht ganz"}</p>${res.msg ? `<p>${esc(res.msg)}</p>` : ""}${res.html || ""}${ex.t === "sql" ? `<p><b>Musterlösung:</b></p>${answerText(ex)}` : `<p>Richtig ist: <b class="ansv">${answerText(ex)}</b></p>`}${res.expHtml || ""}${placement ? "" : `<div class="sol"><p class="solh">So geht's</p>${ex.sol}</div>`}`;
    }
  }

  function nextItem() {
    const s = session;
    s.answered = null; s.chosen = null; s.multi = null;
    if (s.i < s.items.length - 1) { s.i++; renderSession(); }
    else { s.phase = "end"; finish(); renderSession(); }
  }

  function finish() {
    const s = session;
    const c = s.results.filter((r) => r === true).length, n = s.items.filter((e) => e.t !== "mission").length;
    s.score = c; s.n = n;
    if (s.kind === "lesson") {
      const st = S.les[s.lessonId] || { done: false, best: 0, tries: 0 };
      st.tries++; st.best = Math.max(st.best, c); st.last = today();
      s.passed = n === 0 || c / n >= 0.7;
      if (s.passed && !st.done) { st.done = true; st.date = today(); s.firstPass = true; }
      S.les[s.lessonId] = st;
      S.xp += c;
    } else if (s.kind === "exam") {
      const st = S.exams[s.unitId] || { passed: false, best: 0, n };
      s.passed = c / n >= (s.passMin || 0.8);
      st.best = Math.max(st.best, c); st.n = n; st.last = today();
      if (s.passed && !st.passed) { st.passed = true; st.date = today(); s.firstPass = true; }
      S.exams[s.unitId] = st; S.xp += c;
    } else if (s.kind === "placement") {
      const res = {};
      s.items.forEach((ex, i) => { res[ex._topic] = res[ex._topic] || { c: 0, n: 0 }; res[ex._topic].n++; if (s.results[i]) res[ex._topic].c++; });
      S.place = { date: new Date().toISOString(), res, score: c, n };
    } else S.xp += c;
    save();
  }

  function renderEnd() {
    const s = session; const c = s.score, n = s.n;
    if (s.kind === "placement") return renderPlacementResult(true);
    const area = s.areaId ? areaById(s.areaId) : null;
    const nxt = area ? nextLesson(area.id) : null;
    let title, text;
    if (s.kind === "lesson") {
      title = s.passed ? (s.firstPass ? "Lektion geschafft!" : "Stark wiederholt!") : "Fast geschafft";
      if (n === 0) title = "Lektion abgeschlossen";
      text = s.passed ? `Du hast ${c} von ${n} Aufgaben richtig gelöst.` : `${c} von ${n} richtig. Zum Bestehen brauchst du ${Math.ceil(n * 0.7)}. Schau dir die Erklärungen nochmal an und versuch es mit neuen Zahlen.`;
    } else if (s.kind === "exam") {
      const master = s.title === "Meisterprüfung";
      title = s.passed ? (master ? "Du bist KI-Meister!" : s.firstPass ? "Stufe bestanden!" : "Wieder bestanden") : "Noch nicht bestanden";
      text = s.passed ? `${c} von ${n} richtig. Stark!` : `${c} von ${n} richtig. Zum Bestehen brauchst du ${Math.ceil(n * (s.passMin || 0.8))}. Wiederhole die Lektionen mit den meisten Fehlern und versuch es nochmal.`;
    } else if (s.kind === "mistakes") {
      title = c === n ? "Alle Fehler behoben" : "Gut gemacht"; text = `${c} von ${n} jetzt richtig. ${S.mist.length ? `Noch ${S.mist.length} im Fehlertrainer.` : "Der Fehlertrainer ist leer."}`;
    } else { title = "Training beendet"; text = `${c} von ${n} richtig.`; }
    const wrong = n - c;
    show(`<section class="endcard"><div class="score" aria-hidden="true"><span>${c}</span><small>/${n}</small></div>
      <h2 class="ptitle" tabindex="-1">${title}</h2><p>${text}</p>
      ${wrong && s.kind !== "mistakes" && s.kind !== "exam" ? `<p class="muted small">${wrong} ${wrong === 1 ? "Aufgabe liegt" : "Aufgaben liegen"} jetzt im Fehlertrainer.</p>` : ""}</section>
      <div class="stack">
        ${s.kind === "lesson" && !s.passed ? `<button class="btn" data-act="lesson" data-id="${s.lessonId}">${s.areaId === "mathe" ? "Nochmal mit neuen Zahlen" : "Nochmal versuchen"}</button>` : ""}
        ${s.kind === "lesson" && s.passed && nxt ? `<button class="btn" data-act="lesson" data-id="${nxt.id}">Nächste Lektion: ${nxt.title}</button>` : ""}
        ${s.kind === "lesson" && s.passed && !nxt && area && area.units.some((u) => u.exam && !S.exams[u.id]?.passed && u.lessons.every((l) => S.les[l.id]?.done)) ? `<button class="btn" data-act="exam" data-id="${area.units.find((u) => u.exam && !S.exams[u.id]?.passed && u.lessons.every((l) => S.les[l.id]?.done)).id}">Zur Stufenprüfung</button>` : ""}
        ${s.kind === "exam" && !s.passed ? `<button class="btn" data-act="exam" data-id="${s.unitId}">Nochmal versuchen</button>` : ""}
        ${s.kind === "drill" ? `<button class="btn" data-act="drill" data-id="${s.drillId}">Nochmal</button>` : ""}
        <button class="btn ghost" data-act="quitNow">Fertig</button>
      </div>`, ".ptitle");
  }

  function renderPlacementResult(fromSession) {
    const p = S.place;
    if (!p || !p.res) return toast("Noch kein Ergebnis vorhanden.");
    if (!fromSession) { session = { kind: "result", phase: "end" }; document.body.classList.add("in-session"); $tab.hidden = true; }
    const rows = MATHE.placement.topics.map((t) => {
      const r = p.res[t.id] || { c: 0, n: 0 }; const st = r.c === r.n ? "sicher" : r.c > 0 ? "auffrischen" : "lernen";
      const cls = st === "sicher" ? "good" : st === "auffrischen" ? "warm" : "bad";
      return `<li><span class="grow">${t.name}${t.future ? ' <span class="muted small">(folgt)</span>' : ""}</span><span class="tag ${cls}">${st === "sicher" ? icon("check") : ""}${st === "sicher" ? "Sicher" : st === "auffrischen" ? "Auffrischen" : "Neu lernen"}</span></li>`;
    }).join("");
    const weak = MATHE.placement.topics.filter((t) => (p.res[t.id]?.c || 0) < (p.res[t.id]?.n || 0)).length;
    const nl = nextLesson();
    show(`<header class="shead"><button class="iconbtn" data-act="quitNow" aria-label="Schließen">${icon("x")}</button><div class="grow"></div></header>
      <section class="endcard"><div class="score" aria-hidden="true"><span>${p.score}</span><small>/${p.n}</small></div>
      <h2 class="ptitle" tabindex="-1">Dein Mathe-Stand</h2>
      <p>${weak === 0 ? "Stark! In allen Themen sicher." : `${weak} von 14 Themen brauchen Übung. Das ist normal und genau dafür ist die App da.`}</p></section>
      <ul class="card reslist">${rows}</ul>
      <p class="muted small">„Sicher“ heißt: beide Aufgaben richtig. Die Lektionen bleiben trotzdem alle offen.</p>
      <div class="stack">${nl ? `<button class="btn" data-act="lesson" data-id="${nl.id}">Empfohlen: ${nl.title}</button>` : ""}<button class="btn ghost" data-act="quitNow">Zum Start</button></div>`, ".ptitle");
  }

  // ---------- Ereignisse ----------
  document.addEventListener("click", (e) => {
    const k = e.target.closest("[data-key]");
    if (k && !k.disabled) {
      const inp = document.getElementById("ans"); if (!inp || inp.readOnly) return;
      const a = inp.selectionStart ?? inp.value.length, b = inp.selectionEnd ?? inp.value.length;
      inp.value = inp.value.slice(0, a) + k.dataset.key + inp.value.slice(b);
      inp.setSelectionRange(a + 1, a + 1);
      return;
    }
    const t = e.target.closest("[data-act]");
    if (!t || t.disabled) return;
    const act = t.dataset.act, id = t.dataset.id;
    switch (act) {
      case "tab": setTab(t.dataset.tab); break;
      case "placement": startPlacement(); break;
      case "skipPlacement": S.place = { skipped: true, date: null, res: null }; save(); render(); break;
      case "begin": session.phase = "ex"; renderSession(); break;
      case "lesson": startLesson(id); break;
      case "exam": startExam(id); break;
      case "area": pathArea = id; setTab("path"); break;
      case "pathArea": pathArea = id; viewPath(); break;
      case "mopt": {
        if (session.answered) return;
        const i = +t.dataset.i; session.multi = session.multi || new Set();
        if (session.multi.has(i)) session.multi.delete(i); else session.multi.add(i);
        const on = session.multi.has(i); t.classList.toggle("sel", on); t.setAttribute("aria-pressed", on);
        const cb = $app.querySelector('#actions [data-act="check"]'); if (cb && session.items[session.i].t === "multi") cb.disabled = !session.multi.size;
        break;
      }
      case "drill": startDrill(id); break;
      case "mixed": startMixed(); break;
      case "mistakes": startMistakes(); break;
      case "placementResult": renderPlacementResult(false); break;
      case "lnext": if (session.li < session.learn.length - 1) session.li++; else session.phase = "ex"; renderSession(); break;
      case "lprev": session.li = Math.max(0, session.li - 1); renderSession(); break;
      case "opt":
        if (session.answered) return;
        session.chosen = +t.dataset.i;
        $app.querySelectorAll(".opt").forEach((b) => { const on = b === t; b.classList.toggle("sel", on); b.setAttribute("aria-pressed", on); });
        $app.querySelector('[data-act="check"]').disabled = false;
        break;
      case "check": doCheck(); break;
      case "idk": doCheck(true); break;
      case "next": nextItem(); break;
      case "quit":
        if (session && session.kind !== "result" && session.phase !== "end" && (session.i > 0 || session.answered) && !confirm("Wirklich beenden? Der Fortschritt dieser Runde geht verloren.")) return;
        endSession(); break;
      case "quitNow": endSession(); break;
      case "export": exportData(); break;
      case "reset":
        if (confirm("Wirklich den gesamten Lernstand löschen? Das kann nicht rückgängig gemacht werden.")) { S = fresh(); save(); toast("Lernstand gelöscht."); render(); }
        break;
    }
  });
  $tab.addEventListener("click", (e) => { const b = e.target.closest("button[data-tab]"); if (b) setTab(b.dataset.tab); });

  load();
  S.exams = S.exams || {}; S.focus = S.focus || "mathe";
  setTab("home");
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
  window.__cw = { get S() { return S; }, makeEx, check, MATHE, AREAS };
})();
