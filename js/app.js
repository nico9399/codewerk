// Codewerk – App-Logik
(function () {
  "use strict";
  const { shuffle, parse, parseFrac, simp, num, eur, m } = window.U;
  const STORE_KEY = "codewerk-v1";
  const STUDY_START = "2027-04-01";
  const AREAS = window.CW_AREAS;
  const MATHE = AREAS.find((a) => a.id === "mathe");
  const areaById = (id) => AREAS.find((a) => a.id === id);
  const PL_T = MATHE.placement.topics.length, PL_N = MATHE.placement.topics.reduce((n, t) => n + t.q.length, 0);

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
    chip: '<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 4v3M14 4v3M10 17v3M14 17v3M4 10h3M4 14h3M17 10h3M17 14h3"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8.5 11h1M11.5 11h1M14.5 11h1M8.5 14h1M11.5 14h1M14.5 14h1M8.5 17h1M11.5 17h4"/>',
    trend: '<path d="M4 18l5-6 4 3 7-8"/><path d="M15 7h5v5"/>',
    graph: '<circle cx="6" cy="7" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="12" cy="18" r="2.2"/><path d="M8.1 7.6l7.8-1.2M7.2 8.9l3.7 7.3M16.9 7.9l-3.8 8.2"/>',
    book: '<path d="M5 5.5A1.5 1.5 0 0 1 6.5 4H19v14H6.5A1.5 1.5 0 0 0 5 19.5zM5 19.5A1.5 1.5 0 0 0 6.5 21H19"/>',
  };
  function modBox(mod) {
    const mi = window.CW_MODINFO && window.CW_MODINFO(mod);
    if (!mi) return `<p class="modtag">${icon("book")}<span>${mod}</span></p>`;
    return `<details class="modinfo"><summary>${icon("book")}<span class="grow">${mi.label}</span><span class="modmore">Was heißt das?</span>${icon("chev", "chev")}</summary><div class="modbody">${mi.html}</div></details>`;
  }
  const icon = (n, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ""}</svg>`;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---------- Speicher ----------
  const fresh = () => ({ v: 1, created: today(), place: null, les: {}, days: [], xp: 0, mist: [], exams: {}, focus: "mathe", log: {}, mods: {}, dl: [], sessions: [], cards: {}, ownCards: [], rev: {} });
  let S;
  function load() {
    try { const raw = localStorage.getItem(STORE_KEY); S = raw ? Object.assign(fresh(), JSON.parse(raw)) : fresh(); }
    catch (e) { S = fresh(); }
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); }
    catch (e) { toast("Speichern nicht möglich. Ist der Speicher voll oder privater Modus aktiv?"); }
  }
  // Laufende Sitzung sichern, damit sie ein Neuladen der Seite übersteht (iOS beendet Hintergrund-Tabs)
  const SESS_KEY = STORE_KEY + "-session";
  function persistSession() {
    try {
      if (session && session.kind !== "cards" && session.kind !== "result" && session.phase !== "end") localStorage.setItem(SESS_KEY, JSON.stringify({ t: Date.now(), s: session }, (k, v) => (v instanceof Set ? [...v] : v)));
      else localStorage.removeItem(SESS_KEY);
    } catch (e) { /* Sicherung der Sitzung ist optional */ }
  }
  function takeSavedSession() {
    try {
      const raw = localStorage.getItem(SESS_KEY); localStorage.removeItem(SESS_KEY);
      if (!raw) return null;
      const d = JSON.parse(raw);
      if (!d || !d.s || Date.now() - d.t >= 7 * 864e5 || !Array.isArray(d.s.items)) return null;
      const r = d.s;
      if (r.multi != null) r.multi = new Set(Array.isArray(r.multi) ? r.multi : []);
      r.busy = false;
      return r;
    } catch (e) { return null; }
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
    if (!S.place || !S.place.res || !S.place.res[topic]) return null;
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
    if (ex.t === "order") { let o = shuffle(ex.lines.map((_, i) => i)); if (o.every((v, i) => ex.lines[v] === ex.lines[i])) o = o.reverse(); ex.pool = o; }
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
    if (ex.t === "order") return ex.plain ? `<ol>${ex.lines.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>` : `<pre class="code"><code>${esc(ex.lines.join("\n"))}</code></pre>`;
    if (ex.t === "steps") return ex.parts.map((p, k) => `${"abcdefgh"[k]}) ${p.unit === "€" ? eur(p.a) : num(p.a, 4) + (p.unit ? " " + p.unit : "")}`).join("<br>");
    if (ex.unit === "€") return eur(ex.a);
    return num(ex.a, 4) + (ex.unit ? " " + ex.unit : "");
  }
  // Ergebnis: {ok, msg} oder {invalid, msg}
  function check(ex, input) {
    if (ex.t === "mc") return { ok: input === ex.a };
    if (ex.t === "order") return { ok: input.length === ex.lines.length && input.every((v, k) => ex.lines[v] === ex.lines[k]) };
    if (ex.t === "multi") { const sel = [...input].sort((x, y) => x - y); return { ok: sel.length === ex.a.length && sel.every((v, i) => v === ex.a[i]) }; }
    if (ex.t === "steps") {
      const vs = input.map(parse);
      if (vs.some((v) => Number.isNaN(v))) return { invalid: true, msg: "Bitte gib in jedes Feld eine Zahl ein, z. B. 12,5 oder −3." };
      const parts = ex.parts.map((p, k) => Math.abs(vs[k] - p.a) <= (p.tol != null ? p.tol : 1e-6 + Math.abs(p.a) * 1e-9) + 1e-9);
      const c = parts.filter(Boolean).length;
      return { ok: c === parts.length, parts, msg: c === parts.length ? "" : `${c} von ${parts.length} Teilen richtig.` };
    }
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
    const sch = window.CW_DB.dbs[ex.db || "betrieb"].sql;
    const mk = () => { const db = new SQL.Database(); db.exec(sch); return db; };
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
  let sub = null;
  function setTab(t) {
    tab = t; session = null; sub = null; studyEdit = null;
    try { localStorage.removeItem(SESS_KEY); } catch (e) { /* egal */ }
    document.body.classList.remove("in-session");
    $tab.hidden = false;
    $tab.querySelectorAll("button").forEach((b) => { const on = b.dataset.tab === t; b.classList.toggle("active", on); b.setAttribute("aria-current", on ? "page" : "false"); });
    render();
  }
  function render() {
    if (session) return renderSession();
    if (sub) return sub();
    ({ home: viewHome, path: viewPath, practice: viewPractice, study: viewStudy, more: viewMore }[tab] || viewHome)();
  }

  const top = (title, sub) => `<header class="top"><div class="brand"><div class="mark" aria-hidden="true">{ }</div><h1>${title}</h1></div>${sub || ""}</header>`;
  const streakChip = () => { const s = streak(); return `<span class="chip" aria-label="Lernserie: ${s} ${s === 1 ? "Tag" : "Tage"}">${icon("flame", "fl")}${s}</span>`; };
  const bar = (p, label) => `<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(p * 100)}" aria-label="${label}"><i style="width:${Math.round(p * 100)}%"></i></div>`;

  // ---------- Start ----------
  function heroFor(area) {
    const nl = nextLesson(area.id);
    if (area.id === "mathe" && !S.place) {
      return `<section class="hero"><p class="eyebrow">Erster Schritt</p><h2>Mathe-Einstufungstest</h2><p>${PL_N} Aufgaben aus ${PL_T} Themen, ca. 20 Minuten. Danach weißt du, wo deine Lücken sind, und bekommst deinen Lernpfad.</p><button class="btn inv" data-act="placement">Test starten</button><button class="link inv-link" data-act="skipPlacement">Erst mal ohne Test lernen</button></section>`;
    }
    if (nl) {
      const st = area.id === "mathe" ? topicState(nl.topic) : null;
      const nEx = nl.ex.length;
      return `<section class="hero"><p class="eyebrow">Weiter lernen · ${area.short}</p><h2>${nl.title}</h2><p>${nl.unit.title} · ${nl.learn.length} Erklärungen, ${nEx} Aufgaben${st === "auffrischen" ? " · laut Test: auffrischen" : st === "lernen" ? " · laut Test: neu lernen" : ""}</p><button class="btn inv" data-act="lesson" data-id="${nl.id}">Lektion starten</button></section>`;
    }
    return `<section class="hero"><p class="eyebrow">${area.short}</p><h2>Alle verfügbaren Lektionen geschafft</h2><p>Halte das Wissen frisch mit gemischtem Training. Weitere Inhalte folgen.</p><button class="btn inv" data-act="mixed">Gemischt üben</button></section>`;
  }
  function todayCard() {
    const rows = [];
    const plan = S.weekPlan || [60, 60, 60, 60, 60, 120, 0], di = (new Date().getDay() + 6) % 7;
    const minToday = (S.sessions || []).filter((x) => x.d === today()).reduce((a, x) => a + x.min, 0);
    const ansToday = ((S.log || {})[today()] || {}).n || 0;
    if (plan[di]) rows.push(`<li>${icon("cal", "tint")}<span class="grow">Lernzeit heute <b>${minToday} von ${plan[di]} min</b>${ansToday ? ` · ${ansToday} Antworten` : ""}</span><button class="link sm" data-act="tab" data-tab="study">Timer</button></li>`);
    const rd = revDue();
    if (rd.length) rows.push(`<li>${icon("redo", "tint")}<span class="grow"><b>Wiederholen:</b> ${Math.min(rd.length, REV_MAX)} ${Math.min(rd.length, REV_MAX) === 1 ? "Thema" : "Themen"} fällig${rd.length > REV_MAX ? ` (insgesamt ${rd.length})` : ""}</span><button class="link sm" data-act="review">Los</button></li>`);
    const cs = cardStats(); const nCards = cs.due.length + Math.min(cs.newLeft, cs.fresh0.length);
    if (nCards) rows.push(`<li>${icon("book", "tint")}<span class="grow"><b>${nCards} Karteikarten</b> ${cs.due.length ? `(${cs.due.length} fällig)` : "neu"}</span><button class="link sm" data-act="cards">Los</button></li>`);
    const w = weakList();
    if (w.length) rows.push(`<li>${icon("redo", "tint")}<span class="grow"><b>Schwächen:</b> ${esc([...new Set(w.map((x) => x.lesson.title))].slice(0, 2).join(", "))}</span><button class="link sm" data-act="weak">Üben</button></li>`);
    const dl = allDeadlines().find((x) => x.date >= today() && daysUntil(x.date) <= 21);
    if (dl) rows.push(`<li>${icon("target", "tint")}<span class="grow"><b>${esc(dl.title)}</b> · ${daysUntil(dl.date) === 0 ? "heute" : "in " + daysUntil(dl.date) + " Tagen"}</span></li>`);
    if (!rows.length) return "";
    return `<section class="card today"><h2 class="sec0">Heute dran</h2><ul>${rows.join("")}</ul></section>`;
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
      ${todayCard()}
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
      return `<section class="unit"><div class="unit-h"><h3>${u.title}</h3><span class="chip lvl">${done}/${u.lessons.length}</span></div><p class="muted small">${u.desc}</p>${u.mod ? modBox(u.mod) : ""}
        <ol class="lessons">${u.lessons.map((l, i) => {
          const st = S.les[l.id]; const ts = area.id === "mathe" ? topicState(l.topic) : null;
          const ns = scored(l).length;
          const badge = st?.done ? `<span class="tag good">${icon("check")}Geschafft · ${st.best}/${st.n || ns}</span>`
            : rec && rec.id === l.id ? `<span class="tag acc">Empfohlen</span>`
            : ts === "sicher" ? `<span class="tag">Test: sicher</span>` : ts === "auffrischen" ? `<span class="tag warm">Test: auffrischen</span>` : "";
          return `<li><button class="lrow${st?.done ? " done" : ""}" data-act="lesson" data-id="${l.id}"><span class="num" aria-hidden="true">${st?.done ? icon("check") : i + 1}</span><span class="grow"><b>${l.title}</b>${l.mod ? `<span class="muted small block">${/^\d/.test(l.mod) ? "Modul " : ""}${l.mod}</span>` : ""}${badge}</span>${icon("chev", "chev")}</button></li>`;
        }).join("")}${examRow}</ol></section>`;
    }).join("");
    show(`${top("Lernpfad")}
      <div class="areas" role="tablist" aria-label="Bereich wählen">
        ${AREAS.map((a) => `<button class="achip${a.id === area.id ? " on" : ""}" role="tab" aria-selected="${a.id === area.id}" data-act="pathArea" data-id="${a.id}">${icon(a.icon || "math")}${a.short}</button>`).join("")}
      </div>
      ${area.id === "ki" ? `<button class="card row slim" data-act="promptlab">${icon("spark", "tint")}<span class="grow">Prompt-Werkstatt öffnen</span>${icon("chev", "chev")}</button>` : ""}
      ${area.id === "db" ? `<button class="card row slim" data-act="playground">${icon("db", "tint")}<span class="grow">SQL-Spielfeld öffnen</span>${icon("chev", "chev")}</button>` : ""}
      ${area.id === "ki" ? `<p class="muted small">Jede Stufe endet mit einer Prüfung (10 Fragen, ab 80 % bestanden). Praxis-Missionen machst du in Claude und hakst sie hier ab. Am Ende wartet die Meisterprüfung.</p>` : ""}
      ${unitHtml}`);
  }

  // ---------- Üben ----------
  function viewPractice() {
    const doneL = allLessons().filter((l) => S.les[l.id]?.done);
    show(`${top("Üben")}
      <div class="stack">
        ${(() => { const rd = revDue(), nx = revNext(); return `<button class="card row" data-act="review" ${rd.length ? "" : "disabled"}>${icon("cal", "tint")}<span class="grow"><b>Wiederholung</b><span class="muted small block">${rd.length ? `${Math.min(rd.length, REV_MAX)} fällige Themen, je 2 Aufgaben mit neuen Zahlen` : nx ? `Nächste Wiederholung am ${fmtDate(nx)}` : "Geschaffte Lektionen kommen nach 1, 3, 7, 21 und 60 Tagen wieder"}</span></span>${icon("chev", "chev")}</button>`; })()}
        <button class="card row" data-act="mixed" ${doneL.length ? "" : "disabled"}>${icon("mix", "tint")}<span class="grow"><b>Gemischtes Training</b><span class="muted small block">${doneL.length ? `10 Aufgaben aus ${doneL.length} geschafften ${doneL.length === 1 ? "Lektion" : "Lektionen"}` : "Wird frei, sobald du eine Lektion geschafft hast"}</span></span>${icon("chev", "chev")}</button>
        ${(() => { const cs = cardStats(); return `<button class="card row" data-act="cards">${icon("book", "tint")}<span class="grow"><b>Karteikarten</b><span class="muted small block">${cs.due.length} fällig · ${cs.newLeft ? Math.min(cs.newLeft, cs.fresh0.length) + " neue heute" : "Neue Karten morgen wieder"} · ${cs.known}/${cs.cards.length} sicher</span></span>${icon("chev", "chev")}</button><button class="link" data-act="cardsManage">Eigene Karten verwalten</button>`; })()}
        ${(() => { const es = enStats(), n0 = es.due.length + Math.min(es.newLeft, es.fresh0.length); return `<button class="card row" data-act="cardsEn">${icon("book", "tint")}<span class="grow"><b>Englische Fachbegriffe</b><span class="muted small block">${n0 ? `${es.due.length} fällig · ${Math.min(es.newLeft, es.fresh0.length)} neu` : "Heute erledigt"} · ${es.all.length} Begriffe</span></span>${icon("chev", "chev")}</button>`; })()}
        ${(() => { const w = weakList(); return `<button class="card row" data-act="weak" ${w.length ? "" : "disabled"}>${icon("target", "tint")}<span class="grow"><b>Schwächen-Training</b><span class="muted small block">${w.length ? `${[...new Set(w.map((x) => x.lesson.title))].length} Themen mit unter 65 % richtig` : "Wird aktiv, sobald die App Schwächen erkennt"}</span></span>${icon("chev", "chev")}</button>`; })()}
        <button class="card row" data-act="mistakes" ${S.mist.length ? "" : "disabled"}>${icon("redo", "tint")}<span class="grow"><b>Fehlertrainer</b><span class="muted small block">${S.mist.length ? `${S.mist.length} ${S.mist.length === 1 ? "Aufgabe" : "Aufgaben"}. Richtig gelöst verschwinden sie.` : "Keine offenen Fehler"}</span></span>${icon("chev", "chev")}</button>
        <button class="card row" data-act="promptlab">${icon("spark", "tint")}<span class="grow"><b>Prompt-Werkstatt</b><span class="muted small block">Prompts schreiben und auf die 5 Bausteine prüfen</span></span>${icon("chev", "chev")}</button>
        <button class="card row" data-act="playground">${icon("db", "tint")}<span class="grow"><b>SQL-Spielfeld</b><span class="muted small block">Eigene Abfragen auf beiden Übungsdatenbanken</span></span>${icon("chev", "chev")}</button>
        <button class="card row" data-act="placementResult" ${S.place && S.place.res ? "" : "disabled"}>${icon("target", "tint")}<span class="grow"><b>Ergebnis Einstufungstest</b><span class="muted small block">${S.place && S.place.date ? "Vom " + new Date(S.place.date).toLocaleDateString("de-DE") : "Noch nicht gemacht"}</span></span>${icon("chev", "chev")}</button>
      </div>
      <h2 class="sec">Probeklausuren</h2>
      <div class="stack">${KLAUS.map((k) => { const h = (S.klaus && S.klaus[k.id]) || []; const last = h[h.length - 1]; return `<button class="card row" data-act="klausur" data-id="${k.id}">${icon("target", "tint")}<span class="grow"><b>${esc(k.title)}</b><span class="muted small block">${k.n} Aufgaben · ${k.min} Min.${last ? ` · zuletzt ${Math.round(last.c / last.n * 100)} %` : ""}</span></span>${icon("chev", "chev")}</button>`; }).join("")}</div>
      ${AREAS.map((a) => `<h2 class="sec">Gezielt üben · ${a.short}</h2>
      <div class="stack">${allLessons(a.id).map((l) => `<button class="card row slim" data-act="drill" data-id="${l.id}"><span class="grow">${l.title}</span>${S.les[l.id]?.done ? `<span class="tag good">Vertiefen</span>` : ""}${icon("chev", "chev")}</button>`).join("")}</div>`).join("")}`);
  }

  // ---------- Mehr ----------
  function viewMore() {
    show(`${top("Mehr")}
      <div class="stack">
        <button class="card row" data-act="stats">${icon("mix", "tint")}<span class="grow"><b>Statistik</b><span class="muted small block">Antworten, Lernzeit, Serien, Fortschritt</span></span>${icon("chev", "chev")}</button>
        <button class="card row" data-act="glossar">${icon("book", "tint")}<span class="grow"><b>Glossar</b><span class="muted small block">${(window.CW_GLOSSAR || []).length} Fachbegriffe mit Suche</span></span>${icon("chev", "chev")}</button>
        <button class="card row" data-act="formeln">${icon("calc", "tint")}<span class="grow"><b>Formelsammlung</b><span class="muted small block">${(window.CW_FORMELN || []).reduce((s, g) => s + g.items.length, 0)} Formeln für Mathe, Statistik, VWL, BWL, Informatik</span></span>${icon("chev", "chev")}</button>
        <button class="card row" data-act="placement">${icon("target", "tint")}<span class="grow"><b>Einstufungstest ${S.place && S.place.res ? "wiederholen" : "machen"}</b><span class="muted small block">${PL_N} Aufgaben, neue Zahlen</span></span>${icon("chev", "chev")}</button>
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
        <p class="muted">Version 1.1 · Ausbau: Statistik, Probeklausuren, Heute dran, SQL, C#-Bauen, Prompt-Werkstatt</p>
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

  const exL = (spec, area, lid) => { const e = makeEx(spec, area); e._l = lid; return e; };
  // ---------- Wiederholungsplan (Abstände 1, 3, 7, 21, 60 Tage) ----------
  const REV_DAYS = [1, 3, 7, 21, 60], REV_MAX = 6;
  const addDays = (iso, n) => { const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); return today(d); };
  function revSync() {
    S.rev = S.rev || {};
    for (const [id, st] of Object.entries(S.les)) if (st && st.done && !S.rev[id] && lessonById(id)) S.rev[id] = { box: 0, due: addDays(st.last || st.date || today(), REV_DAYS[0]) };
    for (const id of Object.keys(S.rev)) if (!lessonById(id) || !S.rev[id] || typeof S.rev[id].due !== "string") delete S.rev[id];
  }
  function revDue() { revSync(); const t = today(); return Object.entries(S.rev).filter(([, r]) => r.due <= t).sort((x, y) => (x[1].due < y[1].due ? -1 : x[1].due > y[1].due ? 1 : 0)).map(([id]) => id); }
  function revNext() { revSync(); const t = today(); return Object.values(S.rev).map((r) => r.due).filter((d) => d > t).sort()[0] || null; }
  function revSet(id, ok) { const r = S.rev[id] || { box: 0 }; r.box = ok ? Math.min(REV_DAYS.length - 1, (r.box || 0) + 1) : 0; r.due = addDays(today(), REV_DAYS[r.box]); r.last = today(); S.rev[id] = r; }
  function startReview() {
    const ids = revDue().slice(0, REV_MAX);
    if (!ids.length) return toast("Heute ist nichts zu wiederholen.");
    const items = [];
    for (const id of ids) {
      const l = lessonById(id), pool = scored(l), gens = pool.filter((e) => typeof e === "string");
      const pickFrom = gens.length ? gens : pool;
      shuffle(pickFrom).concat(shuffle(pickFrom)).slice(0, 2).forEach((e) => items.push(exL(e, l.area, l.id)));
    }
    startSession({ kind: "review", title: "Wiederholung", revIds: ids, items: shuffle(items) });
  }
  function startLesson(id) {
    const l = lessonById(id); if (!l) return;
    S.focus = l.area.id; save();
    const gens = l.ex.filter((e) => typeof e === "string");
    const items = l.ex.filter((e) => typeof e === "string" || e.t !== "mission").map((e) => exL(e, l.area, l.id));
    // Lektionen mit Zufallsaufgaben bekommen 4 Zusatzaufgaben (12 statt 8)
    if (gens.length) { const extra = shuffle(gens).slice(0, 4); while (extra.length < 4) extra.push(gens[extra.length % gens.length]); items.push(...extra.map((g) => exL(g, l.area, l.id))); }
    l.ex.filter((e) => typeof e !== "string" && e.t === "mission").forEach((e) => items.push(exL(e, l.area, l.id)));
    startSession({ kind: "lesson", title: l.title, lessonId: id, areaId: l.area.id, learn: l.learn, items });
  }
  function startDrill(id) {
    // „Vertiefen“: 8 Aufgaben dieser Lektion + 4 aus früheren Lektionen derselben Einheit (verschränktes Üben)
    const l = lessonById(id); if (!l) return;
    const unitLs = l.unit.lessons, idx = unitLs.findIndex((x) => x.id === id), earlier = unitLs.slice(0, idx);
    const own = l.ex.filter((e) => typeof e === "string" || e.t !== "mission");
    const gens = own.filter((e) => typeof e === "string");
    const base = gens.length ? Array.from({ length: 8 }, (_, i) => gens[i % gens.length]) : shuffle(own).slice(0, 8);
    const items = base.map((e) => exL(e, l.area, l.id));
    const pool = earlier.flatMap((x) => scored(x).map((e) => [e, x.id]));
    shuffle(pool).slice(0, 4).forEach(([e, lid]) => items.push(exL(e, l.area, lid)));
    startSession({ kind: "drill", title: "Vertiefen: " + l.title, drillId: id, items: shuffle(items) });
  }
  function startMixed() {
    const ls = allLessons().filter((l) => S.les[l.id]?.done);
    if (!ls.length) return toast("Schaffe zuerst eine Lektion.");
    const pool = ls.flatMap((l) => scored(l).map((e) => [e, l]));
    const picked = shuffle(pool).slice(0, 10);
    const items = Array.from({ length: 10 }, (_, i) => { const [e, l] = picked[i % picked.length]; return exL(e, l.area, l.id); });
    startSession({ kind: "mixed", title: "Gemischtes Training", items });
  }
  function startExam(unitId) {
    const area = AREAS.find((a) => a.units.some((u) => u.id === unitId));
    const unit = area.units.find((u) => u.id === unitId);
    const src = unit.master ? area.units.filter((u) => !u.master) : [unit];
    const pool = src.flatMap((u) => u.lessons.flatMap((l) => scored(l).map((e) => [e, l.id])));
    const items = shuffle(pool).slice(0, unit.master ? 20 : 10).map(([e, lid]) => exL(e, area, lid));
    startSession({ kind: "exam", title: unit.master ? "Meisterprüfung" : "Prüfung " + unit.title.split("·")[0].trim(), unitId, passMin: unit.master ? 0.85 : 0.8, items });
  }
  // ---------- Probeklausuren ----------
  const KLAUS = window.CW_KLAUSUREN || [];
  function startKlausur(id) {
    const k = KLAUS.find((x) => x.id === id); if (!k) return;
    const pool = [];
    for (const [aid, units] of k.from) { const area = areaById(aid); area.units.filter((u) => units.includes(u.id)).forEach((u) => u.lessons.forEach((l) => scored(l).filter((e) => typeof e === "string" || e.t !== "sql").forEach((e) => pool.push([e, area, l.id])))); }
    // je Lektion höchstens 2 Aufgaben, damit die Klausur breit streut
    const per = {}, picked = [];
    const sh = shuffle(pool), used = new Set();
    // erst höchstens 2 je Lektion, bei kleinen Modulen dann bis zu 4 auffüllen
    for (const cap of [2, 4]) for (let i = 0; i < sh.length && picked.length < k.n; i++) { const it = sh[i]; if (used.has(i) || (per[it[2]] || 0) >= cap) continue; used.add(i); per[it[2]] = (per[it[2]] || 0) + 1; picked.push(it); }
    const items = picked.map(([e, a, lid]) => exL(e, a, lid));
    startSession({ kind: "klausur", title: "Probeklausur " + k.id, klausurId: id, phase: "kintro", items, deadline: null });
  }
  let kTimer = null;
  function kTick() {
    clearInterval(kTimer);
    kTimer = setInterval(() => {
      const s = session; if (!s || s.kind !== "klausur" || !s.deadline || s.phase === "end") { clearInterval(kTimer); return; }
      const left = Math.max(0, s.deadline - Date.now());
      const el = document.getElementById("ktime"); if (el) el.textContent = `${Math.floor(left / 60000)}:${String(Math.floor(left / 1000) % 60).padStart(2, "0")}`;
      if (left <= 0) { clearInterval(kTimer); for (let i = 0; i < s.items.length; i++) if (s.results[i] == null) s.results[i] = false; s.timeUp = true; s.phase = "end"; finish(); renderSession(); }
    }, 1000);
  }
  // ---------- Schwächen ----------
  const genLesson = {};
  AREAS.forEach((a) => a.units.forEach((u) => u.lessons.forEach((l) => l.ex.forEach((e) => { if (typeof e === "string" && !genLesson[e]) genLesson[e] = l; }))));
  function perfKey(ex) { return ex.gen ? "g:" + ex.gen : ex._l ? "l:" + ex._l : null; }
  function notePerf(ex, ok) {
    const k = perfKey(ex); if (!k) return;
    S.perf = S.perf || {}; const p0 = S.perf[k] || { n: 0, ok: 0 };
    // gleitend: ältere Ergebnisse zählen weniger
    p0.n = p0.n * 0.85 + 1; p0.ok = p0.ok * 0.85 + (ok ? 1 : 0); p0.t = today(); S.perf[k] = p0;
  }
  function weakList() {
    const out = [];
    for (const [k, p0] of Object.entries(S.perf || {})) {
      if (p0.n < 2.5 || p0.ok / p0.n >= 0.65) continue;
      let lesson, spec, area;
      if (k.startsWith("g:")) { spec = k.slice(2); lesson = genLesson[spec] && lessonById(genLesson[spec].id); }
      else lesson = lessonById(k.slice(2));
      if (!lesson) continue;
      out.push({ k, spec, lesson, area: lesson.area, rate: p0.ok / p0.n });
    }
    return out.sort((x, y) => x.rate - y.rate);
  }
  function startWeak() {
    const w = weakList().slice(0, 5);
    if (!w.length) return toast("Gerade keine Schwächen erkannt. Stark!");
    const items = [];
    for (let i = 0; items.length < 10 && i < 30; i++) {
      const x = w[i % w.length];
      if (x.spec) items.push(exL(x.spec, x.area, x.lesson.id));
      else { const pool = scored(x.lesson).filter((e) => typeof e !== "string"); if (pool.length) items.push(exL(pool[Math.floor(Math.random() * pool.length)], x.area, x.lesson.id)); }
    }
    startSession({ kind: "weak", title: "Schwächen-Training", items: shuffle(items) });
  }
  function startMistakes() {
    if (!S.mist.length) return toast("Keine offenen Fehler.");
    const items = S.mist.filter((x) => x && x.ex && x.ex.t).slice(0, 10).map((x) => Object.assign(JSON.parse(JSON.stringify(x.ex)), { _mid: x.id }));
    if (!items.length) { S.mist = S.mist.filter((x) => x && x.ex && x.ex.t); save(); render(); return toast("Keine offenen Fehler."); }
    startSession({ kind: "mistakes", title: "Fehlertrainer", items });
  }
  function startPlacement() {
    const items = [];
    for (const t of MATHE.placement.topics) for (const spec of t.q) { const ex = makeEx(spec); ex._topic = t.id; items.push(ex); }
    startSession({ kind: "placement", title: "Einstufungstest", items, intro: true, phase: "intro" });
  }

  function formGroupsFor(s) {
    if (!s || ["klausur", "exam", "placement", "cards"].includes(s.kind)) return [];
    const ex = s.items && s.items[s.i];
    const l = lessonById((ex && ex._l) || s.lessonId || s.drillId);
    const areaId = l ? l.area.id : s.areaId, unitId = l ? l.unit.id : null;
    const map = { vwl: ["vwl"], bwl: ["bwl"], am: ["info", "mathe"], ti: ["info"], sec: ["info"], cs: ["info"] };
    let ids = map[areaId] || [];
    if (areaId === "mathe") ids = ["m5", "m7"].includes(unitId) ? ["stat", "mathe"] : unitId === "mk" ? ["mathe", "stat"] : ["mathe", "stat"];
    if (areaId === "wi") ids = ["w1", "wk"].includes(unitId) ? ["bwl"] : ["w6", "w7", "w4"].includes(unitId) ? ["info"] : [];
    return ids.map((id) => (window.CW_FORMELN || []).find((g) => g.id === id)).filter(Boolean);
  }
  function openFormeln() {
    const gs = formGroupsFor(session); if (!gs.length) return;
    let dlg = document.getElementById("formDlg");
    if (!dlg) { dlg = document.createElement("dialog"); dlg.id = "formDlg"; dlg.className = "fdlg"; document.body.appendChild(dlg); dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target.closest("[data-close]")) dlg.close(); }); }
    dlg.innerHTML = `<div class="fdlg-in"><header class="fdlg-h"><h2>Formeln</h2><button class="iconbtn" data-close aria-label="Formeln schließen">${icon("x")}</button></header>${gs.map((g, i) => `<details class="fgroup"${i === 0 ? " open" : ""}><summary><span class="grow">${g.title}</span>${icon("chev", "chev")}</summary><dl class="flist">${g.items.map(([name, f, hint]) => `<dt>${name}</dt><dd><span class="fx">${f}</span>${hint ? `<span class="muted small block">${hint}</span>` : ""}</dd>`).join("")}</dl></details>`).join("")}</div>`;
    dlg.showModal();
  }
  function renderSession() {
    const s = session;
    persistSession();
    if (s.kind === "cards") return renderCard();
    const fg = formGroupsFor(s).length;
    const head = (label, p) => `<header class="shead"><button class="iconbtn" data-act="quit" aria-label="Beenden">${icon("x")}</button><div class="grow">${bar(p, label)}</div><span class="muted small" aria-hidden="true">${label}</span>${fg ? `<button class="iconbtn" data-act="formeln2" aria-label="Formeln anzeigen" title="Formeln">${icon("calc")}</button>` : ""}</header>`;
    if (s.phase === "kintro") {
      const k = KLAUS.find((x) => x.id === s.klausurId);
      return show(`${head("Start", 0)}<section class="card prose"><h2 class="ptitle">Probeklausur ${esc(k.title)}</h2>
        <p><b>${s.items.length} Aufgaben · ${k.min} Minuten.</b> ${esc(k.note)}</p>
        <p>Wie in der echten Klausur gibt es während der Bearbeitung <b>keine Rückmeldung</b>. Die Auswertung kommt am Ende.</p>
        <p class="muted small">Das ist ein Übungsformat dieser App, keine offizielle Klausur. Echte Klausuren können anders aufgebaut sein, z. B. mit Rechenwegen und offenen Aufgaben.</p></section>
        <button class="btn" data-act="kbegin">Klausur starten</button>`, ".ptitle");
    }
    if (s.phase === "intro") {
      return show(`${head("Start", 0)}<section class="card prose"><h2 class="ptitle">Einstufungstest Mathe</h2>
        <p>Du bekommst ${PL_N} Aufgaben aus ${PL_T} Themen, vom Bruchrechnen bis zu Ableitungen, Logik und Wahrscheinlichkeit. Danach empfiehlt dir die App, wo du anfangen sollst.</p>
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
    const kLeft = s.kind === "klausur" && s.deadline ? Math.max(0, s.deadline - Date.now()) : null;
    let inputHtml;
    if (ex.t === "mc") {
      inputHtml = `<fieldset class="opts"><legend class="sr-only">Antwort auswählen</legend>${ex.opts.map((o, i) => `<button class="opt" data-act="opt" data-i="${i}" aria-pressed="false">${o}</button>`).join("")}</fieldset>`;
    } else if (ex.t === "multi") {
      inputHtml = `<p class="hint">Eine oder mehrere Antworten können richtig sein.</p><fieldset class="opts multi"><legend class="sr-only">Alle richtigen Antworten auswählen</legend>${ex.opts.map((o, i) => `<button class="opt" data-act="mopt" data-i="${i}" aria-pressed="false"><span class="box" aria-hidden="true"></span><span>${o}</span></button>`).join("")}</fieldset>`;
    } else if (ex.t === "order") {
      inputHtml = `<p class="hint">${ex.plain ? "Tippe die Schritte in der richtigen Reihenfolge an. Antippen in deiner Lösung legt einen Schritt zurück." : "Tippe die Zeilen in der richtigen Reihenfolge an. Antippen in deiner Lösung legt eine Zeile zurück."}</p><div id="ordbox">${ordHtml(ex, [])}</div>`;
    } else if (ex.t === "sql") {
      inputHtml = `<details class="schema-d"><summary>Tabellen anzeigen${ex.db === "personal" ? " (Personal-Datenbank)" : ""}</summary>${window.CW_DB.dbs[ex.db || "betrieb"].html}</details><label for="ans" class="sr-only">Deine SQL-Abfrage</label><textarea id="ans" class="sqlin" rows="5" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="SELECT …"></textarea><p class="hint small">Am PC: Strg + Enter zum Prüfen. SQL-Fehler zählen nicht als falsch.</p>`;
      sqlReady();
    } else if (ex.t === "mission") {
      inputHtml = `<p class="hint">Mach die Aufgabe in Claude und hake ab, was du erledigt hast. Missionen werden nicht bewertet.</p><fieldset class="opts multi"><legend class="sr-only">Checkliste</legend>${ex.opts.map((o, i) => `<button class="opt" data-act="mopt" data-i="${i}" aria-pressed="false"><span class="box" aria-hidden="true"></span><span>${o}</span></button>`).join("")}</fieldset>`;
    } else if (ex.t === "steps") {
      inputHtml = `<ol class="parts">${ex.parts.map((p, k) => `<li class="part"><label for="ans${k}" class="plabel"><b>${"abcdefgh"[k]})</b> ${p.q}</label><div class="ansrow"><input id="ans${k}" class="pin" data-k="${k}" type="text" inputmode="decimal" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="${k < ex.parts.length - 1 ? "next" : "done"}" placeholder="Antwort">${p.unit ? `<span class="aunit">${p.unit}</span>` : ""}</div></li>`).join("")}</ol>
        <div class="keys" aria-label="Sonderzeichen"><button data-key="-" aria-label="Minus">−</button><button data-key="," aria-label="Komma">,</button></div>`;
    } else {
      inputHtml = `<label for="ans" class="sr-only">Deine Antwort</label><div class="ansrow"><input id="ans" type="text" inputmode="decimal" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="${ex.t === "frac" ? "z. B. 3/4" : "Antwort"}">${ex.unit ? `<span class="aunit">${ex.unit}</span>` : ""}</div>
        <div class="keys" aria-label="Sonderzeichen"><button data-key="-" aria-label="Minus">−</button><button data-key="/" aria-label="Bruchstrich">/</button><button data-key="," aria-label="Komma">,</button></div>`;
    }
    show(`${kLeft != null ? `<p class="ktimer" role="timer">${icon("cal")}Restzeit <b id="ktime">${Math.floor(kLeft / 60000)}:${String(Math.floor(kLeft / 1000) % 60).padStart(2, "0")}</b></p>` : ""}${head(label, (offset + s.i) / total)}
      <section class="card qcard"><p class="eyebrow dark">${esc(s.title)}${s.kind === "placement" ? " · " + esc(MATHE.placement.topics.find((t) => t.id === ex._topic).name) : ""}</p>
        <div class="q${ex.t === "mission" ? " mission" : ""}" role="heading" aria-level="2" tabindex="-1">${ex.q}</div>${inputHtml}
        <div id="fb" class="fb" aria-live="polite"></div></section>
      <div id="actions" class="stack">${ex.t === "mission" ? `<button class="btn" data-act="check">Weiter</button><button class="link center block" data-act="check">Später machen</button>` : `<button class="btn" data-act="check" ${ex.t === "mc" || ex.t === "multi" || ex.t === "order" ? "disabled" : ""}>Prüfen</button>
      <button class="link center block" data-act="idk">${s.kind === "klausur" ? "Überspringen" : "Weiß ich nicht"}</button>`}</div>`, ex.t === "num" || ex.t === "frac" ? null : ".q");
    $app.querySelectorAll(".pin").forEach((p, k, all) => p.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); if (k < all.length - 1) all[k + 1].focus(); else doCheck(); } }));
    if (ex.t === "steps") { if (window.matchMedia("(pointer: fine)").matches) $app.querySelector(".pin").focus(); else $app.querySelector(".q").focus({ preventScroll: true }); }
    const inp = document.getElementById("ans");
    if (inp) {
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && (inp.tagName !== "TEXTAREA" || e.ctrlKey || e.metaKey)) { e.preventDefault(); doCheck(); } });
      // Auf dem Handy nicht automatisch fokussieren (Tastatur verdeckt die Aufgabe), am PC schon
      if (window.matchMedia("(pointer: fine)").matches) inp.focus();
      else $app.querySelector(".q").focus({ preventScroll: true });
    }
  }

  function ordHtml(ex, sel) {
    const left = ex.pool.filter((i) => !sel.includes(i));
    const w = (t) => (ex.plain ? `<span>${esc(t)}</span>` : `<code>${esc(t)}</code>`), pc = ex.plain ? " plain" : "";
    return `<ol class="ordsel" aria-label="Deine Reihenfolge">${sel.map((i, k) => `<li><button class="ordline${pc}" data-act="ordBack" data-k="${k}">${ex.lines[i] ? w(ex.lines[i]) : "&nbsp;"}</button></li>`).join("") || `<li class="muted small ordempty">Noch ${ex.plain ? "kein Schritt" : "keine Zeile"} gewählt</li>`}</ol>
      <div class="ordpool" aria-label="Verfügbare ${ex.plain ? "Schritte" : "Zeilen"}">${left.map((i) => `<button class="ordline${pc}" data-act="ordPick" data-i="${i}">${w(ex.lines[i].trim())}</button>`).join("")}</div>`;
  }
  function doCheck(idk) {
    const s = session; const ex = s.items[s.i];
    if (s.answered) return;
    let res;
    if (ex.t === "mission") { s.results[s.i] = null; markDay(); save(); nextItem(); return; }
    if (idk) res = { ok: false, idk: true };
    else if (ex.t === "mc") { if (s.chosen == null) return; res = check(ex, s.chosen); }
    else if (ex.t === "multi") { if (!s.multi || !s.multi.size) return; res = check(ex, [...s.multi]); }
    else if (ex.t === "order") { if (!s.ord || s.ord.length !== ex.lines.length) return; res = check(ex, s.ord); }
    else if (ex.t === "steps") {
      const vals = [...$app.querySelectorAll(".pin")].map((p) => p.value);
      if (vals.some((v) => !v.trim())) { feedback({ invalid: true, msg: "Bitte fülle alle Teile aus. Wenn du einen Teil nicht weißt, tippe auf „Weiß ich nicht“." }); return; }
      res = check(ex, vals);
    }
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
    logAnswer(res.ok); notePerf(ex, res.ok);
    if (s.kind === "klausur") {
      if (!res.ok) { const copy = JSON.parse(JSON.stringify(ex)); S.mist.unshift({ id: Date.now() + "-" + s.i, ex: copy, from: s.title, date: today() }); S.mist = S.mist.slice(0, 60); }
      markDay(); save(); nextItem(); return;
    }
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
    $app.querySelectorAll(".pin").forEach((p, k) => { p.readOnly = true; if (!res.idk && res.parts) p.classList.add(res.parts[k] ? "ok" : "bad"); });
    $app.querySelectorAll(".keys button, .ordline").forEach((b) => (b.disabled = true));
    if (ex.t === "order") { const ol = $app.querySelector(".ordsel"); if (ol) ol.classList.add(res.ok ? "ok" : "bad"); }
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
    const placement = session.kind === "placement";
    if (res.ok) {
      fb.className = "fb good";
      fb.innerHTML = `<p class="fbh">${icon("check")}Richtig</p>${res.html || ""}${!ex.sol ? "" : `<details><summary>${ex.t === "sql" ? "Musterlösung ansehen" : "Lösungsweg ansehen"}</summary><div class="sol">${ex.t === "sql" ? answerText(ex) : ""}${ex.sol}</div></details>`}`;
    } else {
      fb.className = res.idk ? "fb idk" : "fb bad";
      fb.innerHTML = `<p class="fbh">${res.idk ? "Kein Problem, so geht es:" : icon("x") + "Nicht ganz"}</p>${res.msg ? `<p>${esc(res.msg)}</p>` : ""}${res.html || ""}${ex.t === "sql" || ex.t === "order" ? `<p><b>${ex.t === "sql" ? "Musterlösung" : "Richtig ist"}:</b></p>${answerText(ex)}` : `<p>Richtig ist: <b class="ansv">${answerText(ex)}</b></p>`}${res.expHtml || ""}${ex.sol ? `<div class="sol"><p class="solh">So geht's</p>${ex.sol}</div>` : ""}${placement && session.kind === "placement" ? `<p class="muted small">Die passende Lektion schlägt dir die App nach dem Test vor.</p>` : ""}`;
    }
  }

  function nextItem() {
    const s = session;
    s.answered = null; s.chosen = null; s.multi = null; s.ord = null;
    if (s.i < s.items.length - 1) { s.i++; renderSession(); }
    else { s.phase = "end"; finish(); renderSession(); }
  }

  function finish() {
    const s = session;
    const c = s.results.filter((r) => r === true).length, n = s.items.filter((e) => e.t !== "mission").length;
    s.score = c; s.n = n;
    if (s.kind === "lesson") {
      const st = S.les[s.lessonId] || { done: false, best: 0, tries: 0 };
      st.tries++; st.n = n; st.best = Math.max(Math.min(st.best, n), c); st.last = today();
      s.passed = n === 0 || c / n >= 0.7;
      if (s.passed && !st.done) { st.done = true; st.date = today(); s.firstPass = true; }
      S.les[s.lessonId] = st;
      if (st.done) { S.rev = S.rev || {}; if (!S.rev[s.lessonId] || s.firstPass) S.rev[s.lessonId] = { box: 0, due: addDays(today(), REV_DAYS[0]) }; else if (S.rev[s.lessonId].due <= today()) revSet(s.lessonId, s.passed); }
      S.xp += c;
    } else if (s.kind === "review") {
      s.revRes = {};
      s.items.forEach((ex, i) => { if (ex._l) s.revRes[ex._l] = (s.revRes[ex._l] !== false) && s.results[i] === true; });
      for (const id of s.revIds || []) if (id in s.revRes) revSet(id, s.revRes[id]);
      S.xp += c;
    } else if (s.kind === "klausur") {
      S.klaus = S.klaus || {}; (S.klaus[s.klausurId] = S.klaus[s.klausurId] || []).push({ d: today(), c, n });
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
    if (s.kind === "klausur") return renderKlausurEnd();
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
    } else if (s.kind === "review") {
      const ok = Object.values(s.revRes || {}).filter(Boolean).length, all = Object.keys(s.revRes || {}).length;
      title = "Wiederholung erledigt";
      text = `${c} von ${n} richtig. ${ok} von ${all} Themen sitzen und kommen erst später wieder.${all - ok ? ` ${all - ok} ${all - ok === 1 ? "Thema kommt" : "Themen kommen"} schon morgen noch einmal.` : ""}${revDue().length ? ` Heute sind noch ${revDue().length} weitere Themen fällig.` : ""}`;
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
        ${s.kind === "lesson" && s.passed ? `<button class="btn ghost" data-act="drill" data-id="${s.lessonId}">Vertiefen (12 gemischte Aufgaben)</button>` : ""}
        ${s.kind === "drill" ? `<button class="btn" data-act="drill" data-id="${s.drillId}">Nochmal</button>` : ""}
        <button class="btn ghost" data-act="quitNow">Fertig</button>
      </div>`, ".ptitle");
  }

  function renderKlausurEnd() {
    const s = session, k = KLAUS.find((x) => x.id === s.klausurId), c = s.score, n = s.n, pct = Math.round(c / n * 100);
    const byL = {};
    s.items.forEach((ex, i) => { const l = lessonById(ex._l); if (!l) return; const b0 = byL[l.id] || (byL[l.id] = { l, c: 0, n: 0 }); b0.n++; if (s.results[i]) b0.c++; });
    const weak = Object.values(byL).filter((x) => x.c < x.n).sort((a, b) => a.c / a.n - b.c / b.n);
    const hist = (S.klaus && S.klaus[k.id]) || [];
    show(`<section class="endcard"><div class="score" aria-hidden="true"><span>${pct}</span><small>%</small></div>
      <h2 class="ptitle" tabindex="-1">${s.timeUp ? "Zeit abgelaufen" : "Klausur abgegeben"}</h2><p>${c} von ${n} Aufgaben richtig.</p>
      <p class="muted small">Faustregel vieler Klausuren: ab etwa 50 % bestanden. Die genaue Grenze legt das jeweilige Modul fest.</p></section>
      ${weak.length ? `<h2 class="sec">Das solltest du wiederholen</h2><div class="stack">${weak.map((x) => `<button class="card row slim" data-act="lesson" data-id="${x.l.id}"><span class="grow">${esc(x.l.title)}<span class="muted small block">${x.c} von ${x.n} richtig</span></span>${icon("chev", "chev")}</button>`).join("")}</div>` : `<p class="center">Keine Schwächen in dieser Klausur. Stark!</p>`}
      ${hist.length > 1 ? `<h2 class="sec">Deine Versuche</h2><ul class="card reslist">${hist.slice(-6).reverse().map((h) => `<li><span class="grow">${fmtDate(h.d)}</span><b>${Math.round(h.c / h.n * 100)} %</b></li>`).join("")}</ul>` : ""}
      <div class="stack" style="margin-top:14px"><button class="btn ghost" data-act="quitNow">Fertig</button></div>`, ".ptitle");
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
      <p>${weak === 0 ? "Stark! In allen Themen sicher." : `${weak} von ${PL_T} Themen brauchen Übung. Das ist normal und genau dafür ist die App da.`}</p></section>
      <ul class="card reslist">${rows}</ul>
      <p class="muted small">„Sicher“ heißt: beide Aufgaben richtig. Die Lektionen bleiben trotzdem alle offen.</p>
      <div class="stack">${nl ? `<button class="btn" data-act="lesson" data-id="${nl.id}">Empfohlen: ${nl.title}</button>` : ""}<button class="btn ghost" data-act="quitNow">Zum Start</button></div>`, ".ptitle");
  }

  // ---------- Studienbegleiter ----------
  const STUDY = window.CW_STUDY;
  const isoAdd = (iso, days) => { const d = new Date(iso + "T00:00:00"); d.setDate(d.getDate() + days); return today(d); };
  const fmtDate = (iso) => new Date(iso + "T00:00:00").toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });
  function semesterNow() {
    const s = new Date(STUDY.start + "T00:00:00"), n = new Date(today() + "T00:00:00");
    if (n < s) return 0;
    const months = (n.getFullYear() - s.getFullYear()) * 12 + (n.getMonth() - s.getMonth());
    return Math.floor(months / 6) + 1;
  }
  function semName(k) {
    const y = 2027 + Math.floor((k - 1) / 2);
    return k % 2 === 1 ? `SoSe ${y}` : `WiSe ${y}/${String(y + 1).slice(2)}`;
  }
  const modState = (id) => (S.mods && S.mods[id]) || { st: "geplant" };
  const modName = (m0) => (m0.editable && modState(m0.id).name) || m0.name;
  const modSem = (m0) => modState(m0.id).sem || m0.sem;
  function ectsDone() { return STUDY.modules.filter((x) => modState(x.id).st === "bestanden").reduce((a, x) => a + x.ects, 0); }
  function ectsRegistered() { return STUDY.modules.filter((x) => modState(x.id).st === "angemeldet").reduce((a, x) => a + x.ects, 0); }
  function gradeAvg() {
    const g = STUDY.modules.map((x) => [x, parseFloat(String(modState(x.id).note || "").replace(",", "."))]).filter(([x, n]) => modState(x.id).st === "bestanden" && n >= 1 && n <= 4);
    const w = g.reduce((a, [x]) => a + x.ects, 0);
    return w ? g.reduce((a, [x, n]) => a + x.ects * n, 0) / w : null;
  }
  function weekStart(d = new Date()) { const x = new Date(today(d) + "T00:00:00"); const wd = (x.getDay() + 6) % 7; x.setDate(x.getDate() - wd); return today(x); }
  function minutesByDay() {
    const ws = weekStart(), out = Array(7).fill(0);
    (S.sessions || []).forEach((s0) => { if (s0.d >= ws) { const idx = Math.round((new Date(s0.d + "T00:00:00") - new Date(ws + "T00:00:00")) / 864e5); if (idx >= 0 && idx < 7) out[idx] += s0.min; } });
    return out;
  }
  function ampel() {
    const k = semesterNow(), done = ectsDone(), reg = ectsRegistered();
    if (k === 0) return { cls: "", icon: "info", title: "Startet mit dem Studium", text: `Probestudium (laut deinen Unterlagen): 40 ECTS in höchstens 4 Semestern oder 60 ECTS in höchstens 6 Semestern. Ziel: mindestens 1 Modul pro Semester.` };
    const soll = Math.min(40, 10 * k);
    if (done >= 40) return { cls: "good", icon: "check", title: "Probestudium geschafft", text: `${done} ECTS bestanden. Die 40-ECTS-Hürde ist erreicht.` };
    if (done + reg >= soll) return { cls: "good", icon: "check", title: "Im Plan", text: `Semester ${k}: Soll bis Semesterende ${soll} ECTS. Bestanden ${done}, angemeldet ${reg}.` };
    if (done + reg >= soll - 10) return { cls: "warm", icon: "info", title: "Knapp", text: `Semester ${k}: Soll ${soll} ECTS, bestanden ${done}, angemeldet ${reg}. Ohne Puffer: Melde dich für mindestens eine weitere Klausur an.` };
    return { cls: "bad", icon: "x", title: "Rückstand", text: `Semester ${k}: Soll ${soll} ECTS, aber nur ${done} bestanden und ${reg} angemeldet. Prüfe den Weg über 60 ECTS in 6 Semestern und sprich mit der Studienberatung.` };
  }
  function allDeadlines() {
    const fromMods = [];
    STUDY.modules.forEach((x) => { const st = modState(x.id), short = modName(x).split(" ").slice(0, 3).join(" ");
      (st.ea || []).forEach((e) => { if (e.st === "offen" && e.date) fromMods.push({ id: "ea", fixed: true, date: e.date, title: `Einsendearbeit ${e.label}: ${short}` }); });
      if (st.klausur && st.st !== "bestanden") fromMods.push({ id: "kl", fixed: true, date: st.klausur, title: `Klausur: ${short}` }); });
    return STUDY.deadlines.map((d, i) => Object.assign({ id: "fix" + i, fixed: true }, d)).concat(fromMods, (S.dl || []).map((d) => Object.assign({ fixed: false }, d))).sort((a, b) => a.date.localeCompare(b.date));
  }
  let studyTimer = null;
  function timerText() {
    if (!S.timer) return "00:00";
    const sec = Math.max(0, Math.floor((Date.now() - S.timer.start) / 1000));
    const show = S.timer.pomo ? Math.max(0, 25 * 60 - sec) : sec;
    return `${String(Math.floor(show / 60)).padStart(2, "0")}:${String(show % 60).padStart(2, "0")}`;
  }
  function tickTimer() {
    clearInterval(studyTimer);
    if (!S.timer) return;
    studyTimer = setInterval(() => {
      const el = document.getElementById("timerTxt");
      if (!el) { clearInterval(studyTimer); return; }
      el.textContent = timerText();
      if (S.timer && S.timer.pomo && !S.timer.done && Date.now() - S.timer.start >= 25 * 60000) { S.timer.done = true; save(); toast("25 Minuten geschafft. Zeit für 5 Minuten Pause!"); }
    }, 1000);
  }
  function stopTimer() {
    if (!S.timer) return;
    let min = Math.round((Date.now() - S.timer.start) / 60000);
    if (min > 240) { min = 240; toast("Der Timer lief sehr lange. Gespeichert werden höchstens 4 Stunden."); }
    if (min >= 1) { S.sessions = S.sessions || []; S.sessions.push({ d: today(), min, area: S.timer.area }); if (S.sessions.length > 1500) S.sessions = S.sessions.slice(-1500); markDay(); }
    S.timer = null; save();
    toast(min >= 1 ? `${min} Minuten Lernzeit gespeichert.` : "Unter 1 Minute, nicht gespeichert.");
  }
  let studyEdit = null;
  function viewStudy() {
    if (studyEdit) return viewModuleEdit(studyEdit);
    const k = semesterNow(), d0 = daysUntil(STUDY.start);
    const done = ectsDone(), avg = gradeAvg(), a = ampel();
    const goal = S.weekGoal || 10, mins = minutesByDay(), weekMin = mins.reduce((x, y) => x + y, 0);
    const plan = S.weekPlan || [60, 60, 60, 60, 60, 120, 0];
    const days = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"], todayIdx = (new Date().getDay() + 6) % 7;
    const dls = allDeadlines(), upcoming = dls.filter((x) => (x.to || x.date) >= today()), past = dls.filter((x) => (x.to || x.date) < today());
    const maxSem = Math.max(6, ...STUDY.modules.map(modSem));
    const semGroups = Array.from({ length: maxSem }, (_, i) => i + 1).map((sem) => {
      const ms = STUDY.modules.filter((x) => modSem(x) === sem);
      if (!ms.length) return "";
      return `<h3 class="semh">${sem}. Semester <span class="muted small">· ${semName(sem)}</span></h3><ul class="lessons modlist">${ms.map((x) => {
        const st = modState(x.id); const lab = (STUDY.statuses.find((s0) => s0[0] === st.st) || STUDY.statuses[0])[1];
        const cls = st.st === "bestanden" ? "good" : st.st === "angemeldet" ? "acc" : st.st === "geplant" ? "" : "warm";
        const eaOpen = (st.ea || []).filter((e) => e.st === "offen").length, eaOk = (st.ea || []).filter((e) => e.st === "bestanden").length;
        return `<li><button class="lrow" data-act="modEdit" data-id="${x.id}"><span class="grow"><b>${esc(modName(x))}</b><span class="tag ${cls}">${st.st === "bestanden" ? icon("check") : ""}${lab}${st.note && st.st === "bestanden" ? " · Note " + esc(st.note) : ""}</span>${(() => { const p = modProgress(x.id); return p && p.n ? `<span class="tag">${icon("book")}Codewerk ${Math.round((p.done / p.n) * 100)} %</span>` : ""; })()}${(st.ea || []).length ? `<span class="tag">EA ${eaOk}/${st.ea.length}${eaOpen ? " · " + eaOpen + " offen" : ""}</span>` : ""}${st.klausur ? `<span class="tag">Klausur ${fmtDate(st.klausur)}</span>` : ""}</span><span class="muted small">${x.ects} ECTS</span>${icon("chev", "chev")}</button></li>`;
      }).join("")}</ul>`;
    }).join("");
    show(`${top("Studium")}
      <section class="card stat-row"><div><span class="big">${k === 0 ? d0 : k}</span><span class="muted small block">${k === 0 ? "Tage bis Studienstart" : "Semester · " + semName(k)}</span></div><div><span class="big">${done}</span><span class="muted small block">von ${STUDY.totalEcts} ECTS</span></div><div><span class="big">${avg ? num(avg, 1) : "–"}</span><span class="muted small block">Notenschnitt</span></div></section>
      ${bar(done / STUDY.totalEcts, "ECTS-Fortschritt")}
      <section class="card ampel ${a.cls}" role="status"><div class="ampel-h">${icon(a.icon)}<b>Probestudium: ${a.title}</b></div><p class="small">${a.text}</p></section>

      <h2 class="sec">Lernzeit diese Woche</h2>
      <section class="card">
        <div class="timer"><span id="timerTxt" class="timer-t" aria-live="off">${timerText()}</span>
          ${S.timer ? `<button class="btn small" data-act="timerStop">Stopp und speichern</button>` : `<div class="row2 tight"><button class="btn small" data-act="timerStart" data-id="free">Timer starten</button><button class="btn small ghost" data-act="timerStart" data-id="pomo">25-Min-Block</button></div>`}
        </div>
        ${S.timer ? `<p class="small muted">${S.timer.pomo ? "Pomodoro läuft: 25 Minuten konzentriert, dann Pause." : "Timer läuft."} Gestartet ${new Date(S.timer.start).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })} Uhr.</p>` : ""}
        <p class="small"><b>${Math.floor(weekMin / 60)} h ${weekMin % 60} min</b> von ${goal} h Wochenziel</p>${bar(Math.min(1, weekMin / (goal * 60)), "Wochenziel")}
        <div class="week" role="list">${days.map((dn, i) => `<div class="wday${i === todayIdx ? " today" : ""}" role="listitem" aria-label="${dn}: ${mins[i]} von ${plan[i]} Minuten"><span class="wbar"><i style="height:${plan[i] ? Math.min(100, mins[i] / plan[i] * 100) : mins[i] ? 100 : 0}%"></i></span><b>${dn}</b><button class="wplan" data-act="planDay" data-id="${i}" aria-label="Plan für ${dn} ändern">${plan[i]}′</button></div>`).join("")}</div>
        <p class="small muted">Tippe auf die Minuten unter einem Tag, um deinen Wochenplan zu ändern. Balken = tatsächlich gelernt (Timer).</p>
        <button class="link" data-act="weekGoal">Wochenziel ändern (${goal} h)</button>
      </section>

      <h2 class="sec">Fristen</h2>
      <ul class="card reslist dl">${upcoming.map((x) => { const dd = daysUntil(x.date); const run = x.to && dd <= 0; return `<li><span class="grow"><b>${esc(x.title)}</b><span class="muted small block">${fmtDate(x.date)}${x.to ? " – " + fmtDate(x.to) : ""}${x.fixed ? "" : " · eigene"}</span></span><span class="tag ${run ? "acc" : dd <= 14 ? "warm" : ""}">${run ? "läuft" : dd === 0 ? "heute" : "in " + dd + " T."}</span>${x.fixed ? "" : `<button class="iconbtn sm" data-act="dlDel" data-id="${x.id}" aria-label="Frist löschen">${icon("trash")}</button>`}</li>`; }).join("") || `<li class="muted">Keine anstehenden Fristen</li>`}</ul>
      <form class="card dlform" id="dlForm"><label class="small" for="dlTitle">Eigene Frist hinzufügen</label><input id="dlTitle" type="text" placeholder="z. B. Einsendearbeit 1 Mathe" required><div class="row2 tight"><label for="dlDate" class="sr-only">Datum</label><input id="dlDate" type="date" required><button class="btn small" type="submit">Hinzufügen</button></div></form>
      ${past.length ? `<details class="pastdl"><summary class="small">Vergangene Fristen (${past.length})</summary><ul class="reslist">${past.map((x) => `<li class="muted"><span class="grow">${esc(x.title)}</span><span class="small">${fmtDate(x.to || x.date)}</span></li>`).join("")}</ul></details>` : ""}
      <p class="muted small">Fristen aus deinen Unterlagen (Stand 30.11.2026). Prüfe sie vor dem Handeln auf der FernUni-Website.</p>

      <h2 class="sec">Module</h2>
      <p class="muted small">Startplan: Vollzeit laut FernUni-Website (Stand 30.11.2026). Tippe ein Modul an für Status, Note, Einsendearbeiten, Klausurtermin und Semester.</p>
      <div class="row2 tight wrap"><button class="btn small ghost" data-act="planTeil">Teilzeit-Vorschlag (2 Module je Semester)</button><button class="btn small ghost" data-act="planVoll">Vollzeitplan</button></div>
      ${semGroups}`);
    const f = document.getElementById("dlForm");
    if (f) f.addEventListener("submit", (e) => {
      e.preventDefault();
      const t = document.getElementById("dlTitle").value.trim(), dt = document.getElementById("dlDate").value;
      if (!t || !dt) return;
      S.dl = S.dl || []; S.dl.push({ id: "own" + Date.now(), date: dt, title: t }); save(); toast("Frist hinzugefügt."); viewStudy();
    });
    tickTimer();
  }
  function modProgress(id) {
    if (!/^\d{5}$/.test(id)) return null;
    const units = [], lessons = [];
    for (const ar of AREAS) for (const u of ar.units) {
      const ls = (u.lessons || []).filter((l) => (u.mod && u.mod.includes(id)) || (l.mod && l.mod.includes(id)));
      if (ls.length) { units.push({ ar, u, n: ls.length, done: ls.filter((l) => S.les[l.id]?.done).length }); lessons.push(...ls); }
    }
    const kl = KLAUS.find((k) => k.id === id), kres = kl && S.klaus && S.klaus[id] ? S.klaus[id] : [];
    const ids = new Set(lessons.map((l) => l.id));
    const weak = [...new Set(weakList().filter((w) => ids.has(w.lesson.id)).map((w) => w.lesson.title))];
    const done = lessons.filter((l) => S.les[l.id]?.done).length;
    if (!lessons.length && !kl) return null;
    return { units, n: lessons.length, done, kl, last: kres[kres.length - 1] || null, best: kres.reduce((b, r) => Math.max(b, r.n ? r.c / r.n : 0), 0), tries: kres.length, weak };
  }
  function modPractice(id) {
    const p = modProgress(id); if (!p) return "";
    const pct = p.n ? Math.round((p.done / p.n) * 100) : 0;
    return `<section class="card pad stack" aria-label="In Codewerk üben"><b>In Codewerk üben</b>
      ${p.n ? `<div><p class="small">Lektionen geschafft: <b>${p.done} von ${p.n}</b> (${pct} %)</p>${bar(p.n ? p.done / p.n : 0, "Fortschritt im Modul")}</div>` : ""}
      ${p.units.length ? `<ul class="small modlist">${p.units.map((x) => `<li>${esc(x.ar.short)} › ${esc(x.u.title)} <span class="muted">${x.done}/${x.n}</span></li>`).join("")}</ul>` : ""}
      ${p.kl ? `<p class="small">Probeklausur: ${p.tries ? `${p.tries}× geschrieben, zuletzt <b>${p.last.c} von ${p.last.n}</b> (${Math.round((p.last.c / p.last.n) * 100)} %), bestes Ergebnis ${Math.round(p.best * 100)} %` : "noch nicht geschrieben"}</p>` : ""}
      ${p.weak.length ? `<p class="small"><b>Schwächen:</b> ${esc(p.weak.slice(0, 4).join(", "))}</p><button class="btn ghost" data-act="weak">${icon("redo")}Schwächen üben</button>` : ""}
      ${p.kl ? `<button class="btn" data-act="klausur" data-id="${p.kl.id}">${icon("target")}Probeklausur starten</button>` : ""}</section>`;
  }
  function viewModuleEdit(id) {
    const x = STUDY.modules.find((m0) => m0.id === id), st = modState(id);
    show(`<header class="shead"><button class="iconbtn" data-act="modBack" aria-label="Zurück">${icon("back")}</button><div class="grow"></div></header>
      <h2 class="ptitle">${esc(modName(x))}</h2><p class="muted">${/^\d/.test(x.id) ? "Modul " + x.id + " · " : ""}${x.ects} ECTS · ${x.sem}. Semester laut Plan</p>
      ${modPractice(x.id)}
      <form id="modForm" class="stack">
        ${x.editable ? `<div><label class="flabel" for="modName">Name des Wahlpflichtmoduls</label><input id="modName" class="tinput" type="text" value="${esc(st.name || "")}" placeholder="z. B. IT-Governance"></div>` : ""}
        <fieldset class="opts"><legend class="flabel">Status</legend>${STUDY.statuses.map(([v, l]) => `<label class="opt radio"><input type="radio" name="st" value="${v}" ${st.st === v ? "checked" : ""}><span>${l}</span></label>`).join("")}</fieldset>
        <div><label class="flabel" for="modNote">Note (wenn bestanden)</label><input id="modNote" class="tinput" type="text" inputmode="decimal" value="${esc(st.note || "")}" placeholder="z. B. 2,3"></div>
        <div><label class="flabel" for="modSemSel">Geplantes Semester</label><select id="modSemSel" class="tinput">${Array.from({ length: 12 }, (_, i) => i + 1).map((n) => `<option value="${n}" ${modSem(x) === n ? "selected" : ""}>${n}. Semester (${semName(n)})</option>`).join("")}</select></div>
        <div><label class="flabel" for="modKl">Klausurtermin</label><input id="modKl" class="tinput" type="date" value="${esc(st.klausur || "")}"></div>
        <button class="btn" type="submit">Speichern</button>
      </form>
      <h2 class="sec">Einsendearbeiten</h2>
      <p class="muted small">Oft Voraussetzung für die Klausurzulassung. Die genauen Regeln stehen in der Modulbeschreibung.</p>
      <ul class="card reslist">${(st.ea || []).map((e, i) => `<li><span class="grow"><b>EA ${esc(e.label)}</b><span class="muted small block">${e.date ? "Frist " + fmtDate(e.date) : "ohne Frist"}</span></span><select class="tinput mini-sel" data-ea="${i}" aria-label="Status EA ${esc(e.label)}">${[["offen", "offen"], ["bestanden", "bestanden"], ["nicht", "nicht bestanden"]].map(([v, l]) => `<option value="${v}" ${e.st === v ? "selected" : ""}>${l}</option>`).join("")}</select><button class="iconbtn sm" data-act="eaDel" data-id="${i}" aria-label="Einsendearbeit löschen">${icon("trash")}</button></li>`).join("") || `<li class="muted">Noch keine eingetragen</li>`}</ul>
      <form id="eaForm" class="card dlform"><label class="small" for="eaLabel">Einsendearbeit hinzufügen</label><input id="eaLabel" type="text" placeholder="z. B. 1 oder KE 2" required><div class="row2 tight"><label for="eaDate" class="sr-only">Frist</label><input id="eaDate" type="date"><button class="btn small" type="submit">Hinzufügen</button></div></form>`, ".ptitle");
    const saveMod = (patch) => { S.mods = S.mods || {}; S.mods[id] = Object.assign({}, modState(id), patch); save(); };
    document.getElementById("eaForm").addEventListener("submit", (e) => {
      e.preventDefault(); const lab = document.getElementById("eaLabel").value.trim(); if (!lab) return;
      saveMod({ ea: (modState(id).ea || []).concat([{ label: lab, date: document.getElementById("eaDate").value || "", st: "offen" }]) }); viewModuleEdit(id);
    });
    $app.querySelectorAll("[data-ea]").forEach((sel) => sel.addEventListener("change", () => { const ea = (modState(id).ea || []).slice(); ea[+sel.dataset.ea] = Object.assign({}, ea[+sel.dataset.ea], { st: sel.value }); saveMod({ ea }); toast("Gespeichert."); }));
    document.getElementById("modForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const nst = Object.assign({}, modState(id), { st: (document.querySelector('input[name="st"]:checked') || {}).value || "geplant" });
      delete nst.note; delete nst.name;
      nst.sem = +document.getElementById("modSemSel").value; if (nst.sem === x.sem) delete nst.sem;
      nst.klausur = document.getElementById("modKl").value || undefined;
      const note = document.getElementById("modNote").value.trim(); if (note) nst.note = note;
      const nm = document.getElementById("modName"); if (nm && nm.value.trim()) nst.name = nm.value.trim();
      S.mods = S.mods || {}; S.mods[id] = nst; save(); studyEdit = null; toast("Gespeichert."); viewStudy();
    });
  }

  // ---------- Karteikarten ----------
  const SRS = [1, 1, 3, 7, 14, 30, 60];
  function allCards() {
    const EN = window.CW_EN || {};
    const g = (window.CW_GLOSSAR || []).map(([area, f, b]) => ({ key: "g:" + f, f, b, area, en: EN[f] }));
    const own = (S.ownCards || []).map((c) => ({ key: "o:" + c.id, f: c.f, b: c.b, area: "eigene" }));
    return own.concat(g);
  }
  function cardStats() {
    const cards = allCards(), t = today(); S.cards = S.cards || {};
    const due = cards.filter((c) => S.cards[c.key] && S.cards[c.key].due <= t);
    const fresh0 = cards.filter((c) => !S.cards[c.key]);
    const newLeft = Math.max(0, 10 - (S.newDay && S.newDay.d === t ? S.newDay.n : 0));
    const known = cards.filter((c) => S.cards[c.key] && S.cards[c.key].box >= 3).length;
    return { cards, due, fresh0, newLeft, known };
  }
  function startCards() {
    const cs = cardStats();
    const items = shuffle(cs.due).slice(0, 30).concat(cs.fresh0.slice(0, cs.newLeft));
    if (!items.length) return toast("Heute ist nichts mehr fällig. Morgen geht's weiter!");
    session = { kind: "cards", title: "Karteikarten", items, i: 0, flipped: false, right: 0, phase: "card" };
    document.body.classList.add("in-session"); $tab.hidden = true; renderSession();
  }
  function enCards() {
    const EN = window.CW_EN || {}, area = {}, def = {};
    for (const [a0, f, b] of window.CW_GLOSSAR || []) { area[f] = a0; def[f] = b; }
    return Object.entries(EN).map(([de, en]) => ({ key: "e:" + de, f: en, b: de, def: def[de] || "", area: area[de] || "", enDeck: true }));
  }
  function enStats() {
    const t = today(); S.cards = S.cards || {};
    const all = enCards(), due = all.filter((c) => S.cards[c.key] && S.cards[c.key].due <= t), fresh0 = all.filter((c) => !S.cards[c.key]);
    const newToday = S.newDayEn && S.newDayEn.d === t ? S.newDayEn.n : 0;
    return { all, due, fresh0, newLeft: Math.max(0, 10 - newToday) };
  }
  function startCardsEn() {
    const cs = enStats();
    const items = shuffle(cs.due).slice(0, 30).concat(shuffle(cs.fresh0).slice(0, cs.newLeft));
    if (!items.length) return toast("Heute sind keine englischen Karten mehr fällig.");
    session = { kind: "cards", title: "Englische Fachbegriffe", items, i: 0, flipped: false, right: 0, phase: "card" };
    document.body.classList.add("in-session"); $tab.hidden = true; renderSession();
  }
  function renderCard() {
    const s = session;
    if (s.phase === "end") {
      return show(`<section class="endcard"><div class="score" aria-hidden="true"><span>${s.right}</span><small>/${s.items.length}</small></div><h2 class="ptitle" tabindex="-1">Karten fertig</h2><p>${s.right} gewusst. Was du nicht wusstest, kommt morgen wieder.</p></section><button class="btn ghost" data-act="quitNow">Fertig</button>`, ".ptitle");
    }
    const c = s.items[s.i];
    const areaName = c.enDeck ? "Englisch → Deutsch" + ((areaById(c.area) || {}).short ? " · " + areaById(c.area).short : "") : c.area === "eigene" ? "Eigene Karte" : (areaById(c.area) || {}).short || "";
    show(`<header class="shead"><button class="iconbtn" data-act="quitNow" aria-label="Beenden">${icon("x")}</button><div class="grow">${bar(s.i / s.items.length, "Fortschritt Karten")}</div><span class="muted small">${s.i + 1}/${s.items.length}</span></header>
      <section class="card flash${s.flipped ? " flipped" : ""}"><p class="eyebrow dark">${esc(areaName)}${S.cards && S.cards[c.key] ? "" : " · neu"}</p><h2 class="fq" tabindex="-1"${c.enDeck ? ' lang="en"' : ""}>${esc(c.f)}</h2>${s.flipped ? `<p class="fb2">${esc(c.b)}</p>${c.enDeck && c.def ? `<p class="muted small">${esc(c.def)}</p>` : ""}${!c.enDeck && c.en ? `<p class="muted small" lang="en">Englisch: ${esc(c.en)}</p>` : ""}` : `<p class="muted small">${c.enDeck ? "Wie heißt der Begriff auf Deutsch? Überlege, dann umdrehen." : "Überlege dir die Antwort, dann umdrehen."}</p>`}</section>
      ${s.flipped ? `<div class="row2"><button class="btn ghost" data-act="cardNo">Nicht gewusst</button><button class="btn good" data-act="cardYes">Gewusst</button></div>` : `<button class="btn" data-act="cardFlip">Umdrehen</button>`}`, ".fq");
  }
  function gradeCard(ok) {
    const s = session, c = s.items[s.i], t = today(); S.cards = S.cards || {};
    const isNew = !S.cards[c.key];
    const st = S.cards[c.key] || { box: 0 };
    st.box = ok ? Math.min(SRS.length - 1, st.box + 1) : 0;
    st.due = isoAdd(t, ok ? SRS[st.box] : 1);
    S.cards[c.key] = st;
    if (isNew) { const nk = c.enDeck ? "newDayEn" : "newDay"; if (!S[nk] || S[nk].d !== t) S[nk] = { d: t, n: 0 }; S[nk].n++; }
    if (ok) s.right++;
    logAnswer(ok); markDay(); save();
    s.flipped = false;
    if (s.i < s.items.length - 1) s.i++; else s.phase = "end";
    renderCard();
  }
  function viewCardsManage() {
    const own = S.ownCards || [];
    show(`<header class="shead"><button class="iconbtn" data-act="subBack" aria-label="Zurück">${icon("back")}</button><h2 class="grow">Eigene Karteikarten</h2></header>
      <form id="cardForm" class="card stack"><label class="flabel" for="cf">Vorderseite (Frage oder Begriff)</label><input id="cf" class="tinput" type="text" required><label class="flabel" for="cb">Rückseite (Antwort)</label><textarea id="cb" class="tinput" rows="3" required></textarea><button class="btn" type="submit">Karte hinzufügen</button></form>
      <h2 class="sec">${own.length} eigene ${own.length === 1 ? "Karte" : "Karten"}</h2>
      <ul class="card reslist">${own.map((c) => `<li><span class="grow"><b>${esc(c.f)}</b><span class="muted small block">${esc(c.b)}</span></span><button class="iconbtn sm" data-act="cardDel" data-id="${c.id}" aria-label="Karte löschen">${icon("trash")}</button></li>`).join("") || `<li class="muted">Noch keine. Tipp: Lass dir von Claude aus einem Studienheft-Kapitel Karten vorschlagen und trag die wichtigsten hier ein.</li>`}</ul>`);
    document.getElementById("cardForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = document.getElementById("cf").value.trim(), b = document.getElementById("cb").value.trim();
      if (!f || !b) return;
      S.ownCards = S.ownCards || []; S.ownCards.unshift({ id: String(Date.now()), f, b }); save(); toast("Karte gespeichert."); viewCardsManage();
    });
  }

  // ---------- SQL-Spielfeld ----------
  let pg = { db: "betrieb", conn: null, q: "SELECT * FROM artikel;", out: "" };
  async function pgRun() {
    const SQL = await sqlReady();
    if (!pg.conn) { pg.conn = new SQL.Database(); pg.conn.exec(window.CW_DB.dbs[pg.db].sql); }
    try { const r = sqlRun(pg.conn, pg.q); pg.out = r.cols.length ? resTable(r, "Ergebnis") : `<p class="small">Ausgeführt. ${pg.conn.getRowsModified()} Zeile(n) geändert.</p>`; }
    catch (e) { pg.out = `<p class="fb note">SQL-Fehler: ${esc(String(e.message || e))}</p>`; }
  }
  function viewPlayground() {
    const D = window.CW_DB.dbs;
    show(`<header class="shead"><button class="iconbtn" data-act="subBack" aria-label="Zurück">${icon("back")}</button><h2 class="grow">SQL-Spielfeld</h2></header>
      <p class="muted small">Freies Üben ohne Bewertung. Änderungen bleiben, bis du zurücksetzt oder die App schließt.</p>
      <div class="areas">${Object.entries(D).map(([k, d]) => `<button class="achip${pg.db === k ? " on" : ""}" data-act="pgDb" data-id="${k}">${k === "betrieb" ? "Betrieb" : "Personal"}</button>`).join("")}</div>
      <details class="schema-d" open><summary>Tabellen</summary>${D[pg.db].html}</details>
      <label for="pgq" class="sr-only">SQL-Abfrage</label><textarea id="pgq" class="sqlin" rows="6" spellcheck="false" autocapitalize="off" autocorrect="off">${esc(pg.q)}</textarea>
      <div class="row2"><button class="btn ghost" data-act="pgReset">Zurücksetzen</button><button class="btn" data-act="pgRun">Ausführen</button></div>
      <div id="pgout" class="pgout" aria-live="polite">${pg.out}</div>`);
    const ta = document.getElementById("pgq");
    ta.addEventListener("input", () => (pg.q = ta.value));
    ta.addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); document.querySelector('[data-act="pgRun"]').click(); } });
  }

  // ---------- Prompt-Werkstatt ----------
  const PW_TASKS = [
    { start: "Schreib was über Excel.", goal: "Du willst eine Erklärung von SVERWEIS bzw. XVERWEIS für deine Arbeit mit Artikellisten." },
    { start: "Mach mir einen Lernplan.", goal: "Du willst einen 4-Wochen-Plan für die Mathe-Vorbereitung, werktags 30 Minuten." },
    { start: "Fasse das zusammen.", goal: "Du willst ein Studienheft-Kapitel für die Klausur zusammenfassen lassen." },
    { start: "Schreib eine Mail an meinen Chef.", goal: "Du willst einen Tag Urlaub für einen Arzttermin beantragen, freundlich und kurz." },
    { start: "Erklär mir SQL.", goal: "Du kennst SQL aus dem ERP, willst aber JOINs richtig verstehen." },
    { start: "Ist mein Code gut?", goal: "Du willst Feedback zu einer kleinen C#-Methode und lernen, was besser geht." },
    { start: "Welche Versicherung brauche ich?", goal: "Du willst einen sachlichen Überblick als Berufstätiger, der bald Vater wird, mit Hinweis, was du prüfen solltest." },
    { start: "Hilf mir beim Studium.", goal: "Du willst wissen, wie du Einsendearbeiten und Klausurvorbereitung im ersten Semester planst." },
  ];
  let pw = { text: "", task: null, res: null };
  function pwAnalyze(t) {
    const x = t.toLowerCase(), words = t.trim().split(/\s+/).filter(Boolean).length;
    const has = (re) => re.test(x);
    const checks = [
      ["Rolle", has(/(?:^|[^a-zäöüß])(du bist|als (erfahren|experte|expertin|lehrer|tutor|dozent|coach|berater)|rolle|agiere als|versetze dich)/), "Sag, als wer die KI antworten soll: „Du bist ein erfahrener …“"],
      ["Aufgabe", has(/(?:^|[^a-zäöüß])(erstell|schreib|erklär|fass|prüf|analysier|liste|vergleich|übersetz|plan|formulier|bewert|nenn|gib mir|zeig|berechne|korrigier|entwirf|frag mich|stell mir)/), "Formuliere klar, was herauskommen soll (erstelle, erkläre, prüfe …)."],
      ["Kontext", has(/(?:^|[^a-zäöüß])(ich bin|ich habe|ich arbeite|für (mich|meine|meinen|die|den|das)|weil|damit|zielgruppe|hintergrund|zweck|wofür|kenne|vorwissen|anfänger|studium|firma|chef|klausur)/) && words >= 15, "Gib Hintergrund: Wer bist du, wofür brauchst du es, was weißt du schon?"],
      ["Format", has(/(?:^|[^a-zäöüß])(tabelle|stichpunkt|liste|aufzählung|absätz|absatz|wörter|sätze|satz|format|überschrift|markdown|kurz|ausführlich|schritt für schritt|nummeriert|als e-mail|zeilen|seiten)/), "Lege Form und Länge fest: Tabelle, Stichpunkte, max. 150 Wörter …"],
      ["Grenzen", has(/(?:^|[^a-zäöüß])(nicht|keine|kein|ohne|vermeide|nur|maximal|höchstens|achte|wichtig:|bitte keine|sag, wenn|wenn du (es )?nicht weißt)/), "Setze Grenzen: Was soll die KI vermeiden? Z. B. „keine Fachbegriffe ohne Erklärung“."],
    ];
    const tips = [];
    if (words < 12) tips.push("Der Prompt ist sehr kurz. Mehr Kontext führt fast immer zu besseren Antworten.");
    if (has(/(?:^|[^a-zäöüß])(irgendwas|etwas|irgendwie|mal eben|halt|so ungefähr)\b/)) tips.push("Vage Wörter wie „irgendwas“ oder „irgendwie“ durch konkrete Angaben ersetzen.");
    if (has(/(passwort|iban|kontonummer|ausweisnummer)/)) tips.push("Achtung: Sensible Daten wie Passwörter oder Kontonummern gehören nicht in einen Prompt.");
    if (words > 40 && !/[<\n]/.test(t)) tips.push("Längere Prompts werden mit Absätzen oder Abschnitten wie <aufgabe>…</aufgabe> übersichtlicher.");
    return { checks, tips, words, score: checks.filter((c) => c[1]).length };
  }
  function viewPromptLab() {
    const r = pw.res;
    show(`<header class="shead"><button class="iconbtn" data-act="subBack" aria-label="Zurück">${icon("back")}</button><h2 class="grow">Prompt-Werkstatt</h2></header>
      <p class="muted small">Schreib einen Prompt und lass ihn auf die 5 Bausteine prüfen (Rolle, Aufgabe, Kontext, Format, Grenzen). Das ist eine einfache Textprüfung nach Stichwörtern, keine echte KI-Bewertung.</p>
      <div class="card">${pw.task ? `<p class="small"><b>Übungsfall:</b> ${esc(pw.task.goal)}</p><p class="small muted">Ausgangs-Prompt: „${esc(pw.task.start)}“. Schreib eine bessere Version.</p>` : `<p class="small">Freier Modus. Oder hol dir einen Übungsfall:</p>`}<button class="link" data-act="pwTask">${pw.task ? "Anderer Übungsfall" : "Übungsfall geben"}</button></div>
      <label for="pwt" class="flabel" style="margin-top:12px">Dein Prompt</label><textarea id="pwt" class="tinput" rows="7">${esc(pw.text)}</textarea>
      <div class="row2"><button class="btn ghost" data-act="pwCopy">Kopieren</button><button class="btn" data-act="pwCheck">Prüfen</button></div>
      ${r ? `<section class="card" style="margin-top:14px" aria-live="polite"><p><b>${r.score} von 5 Bausteinen erkannt</b> · ${r.words} Wörter</p>${bar(r.score / 5, "Bausteine")}<ul class="reslist">${r.checks.map(([n, ok, tip]) => `<li><span class="tag ${ok ? "good" : "warm"}">${ok ? icon("check") + n : n + " fehlt?"}</span>${ok ? "" : `<span class="small grow">${esc(tip)}</span>`}</li>`).join("")}</ul>${r.tips.length ? `<div class="tip small">${r.tips.map(esc).join("<br>")}</div>` : ""}<p class="small muted">Wenn ein Baustein fälschlich fehlt: Die Prüfung sucht nur nach typischen Wörtern. Entscheidend ist, ob die KI alles weiß, was sie braucht.</p></section>` : ""}`);
    const ta = document.getElementById("pwt"); ta.addEventListener("input", () => (pw.text = ta.value));
  }

  // ---------- Glossar ----------
  let glossQ = "", glossArea = "";
  function viewGlossar() {
    const EN = window.CW_EN || {};
    const list = (window.CW_GLOSSAR || []).filter(([a, f, b]) => (!glossArea || a === glossArea) && (!glossQ || (f + " " + b + " " + (EN[f] || "")).toLowerCase().includes(glossQ.toLowerCase())));
    show(`<header class="shead"><button class="iconbtn" data-act="subBack" aria-label="Zurück">${icon("back")}</button><h2 class="grow">Glossar</h2></header>
      <label for="gq" class="sr-only">Begriff suchen</label><input id="gq" class="tinput search" type="search" placeholder="Begriff suchen (auch Englisch) …" value="${esc(glossQ)}">
      <div class="areas"><button class="achip${!glossArea ? " on" : ""}" data-act="glossArea" data-id="">Alle</button>${AREAS.map((a) => `<button class="achip${glossArea === a.id ? " on" : ""}" data-act="glossArea" data-id="${a.id}">${a.short}</button>`).join("")}</div>
      <p class="muted small">${list.length} Begriffe. Alle Begriffe sind auch Karteikarten.</p>
      <dl class="card gloss" id="glossList">${list.map(([a, f, b]) => `<dt>${esc(f)} <span class="tag">${(areaById(a) || {}).short || ""}</span></dt><dd>${esc(b)}${EN[f] ? `<span class="muted small block" lang="en">EN: ${esc(EN[f])}</span>` : ""}</dd>`).join("") || "<dt>Nichts gefunden</dt>"}</dl>`);
    const q = document.getElementById("gq");
    q.addEventListener("input", () => { glossQ = q.value; const pos = q.selectionStart; viewGlossar(); const q2 = document.getElementById("gq"); q2.focus(); q2.setSelectionRange(pos, pos); });
  }

  // ---------- Formelsammlung ----------
  let formQ = "";
  function viewFormeln() {
    const txt = (h) => String(h).replace(/<[^>]+>/g, "").toLowerCase();
    const groups = (window.CW_FORMELN || []).map((g) => ({ ...g, items: g.items.filter((it) => !formQ || txt(it.join(" ") + " " + g.title).includes(formQ.toLowerCase())) })).filter((g) => g.items.length);
    const n = groups.reduce((s, g) => s + g.items.length, 0);
    show(`<header class="shead"><button class="iconbtn" data-act="subBack" aria-label="Zurück">${icon("back")}</button><h2 class="grow">Formelsammlung</h2></header>
      <label for="fq" class="sr-only">Formel suchen</label><input id="fq" class="tinput search" type="search" placeholder="Formel suchen, z. B. Elastizität" value="${esc(formQ)}">
      <p class="muted small">${n} ${n === 1 ? "Formel" : "Formeln"}. Eigene Zusammenstellung: In der Klausur gilt nur, was der Lehrstuhl erlaubt.</p>
      ${groups.map((g) => `<details class="card fgroup"${formQ ? " open" : ""}><summary><span class="grow">${g.title}</span><span class="muted small">${g.items.length}</span>${icon("chev", "chev")}</summary><dl class="flist">${g.items.map(([name, f, hint]) => `<dt>${name}</dt><dd><span class="fx">${f}</span>${hint ? `<span class="muted small block">${hint}</span>` : ""}</dd>`).join("")}</dl></details>`).join("") || `<p class="card">Nichts gefunden.</p>`}`);
    const q = document.getElementById("fq");
    q.addEventListener("input", () => { formQ = q.value; const pos = q.selectionStart; viewFormeln(); const q2 = document.getElementById("fq"); q2.focus(); q2.setSelectionRange(pos, pos); });
  }

  // ---------- Statistik ----------
  function viewStats() {
    const log = S.log || {}; const days = []; for (let i = 13; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push(today(d)); }
    const maxN = Math.max(1, ...days.map((d) => (log[d] || {}).n || 0));
    const tot = Object.values(log).reduce((a, x) => ({ n: a.n + x.n, ok: a.ok + x.ok }), { n: 0, ok: 0 });
    const mins = (S.sessions || []).reduce((a, x) => a + x.min, 0);
    const best = (() => { const ds = [...new Set(S.days)].sort(); let b = 0, c = 0, prev = null; for (const d of ds) { c = prev && isoAdd(prev, 1) === d ? c + 1 : 1; b = Math.max(b, c); prev = d; } return b; })();
    const exams = Object.values(S.exams || {}).filter((x) => x.passed).length;
    const cs = cardStats();
    show(`<header class="shead"><button class="iconbtn" data-act="subBack" aria-label="Zurück">${icon("back")}</button><h2 class="grow">Statistik</h2></header>
      <section class="grid2">
        <div class="card stat"><span class="big">${streak()}</span><span class="muted small">Tage Serie (Rekord ${best})</span></div>
        <div class="card stat"><span class="big">${tot.n ? Math.round(tot.ok / tot.n * 100) : 0} %</span><span class="muted small">richtig von ${tot.n} Antworten</span></div>
        <div class="card stat"><span class="big">${Math.floor(mins / 60)} h</span><span class="muted small">Lernzeit mit Timer (${mins % 60} min)</span></div>
        <div class="card stat"><span class="big">${exams}</span><span class="muted small">Prüfungen bestanden</span></div>
      </section>
      <h2 class="sec">Antworten der letzten 14 Tage</h2>
      <section class="card"><div class="chart" role="img" aria-label="Antworten pro Tag in den letzten 14 Tagen">${days.map((d) => { const x = log[d] || { n: 0, ok: 0 }; return `<div class="cbar" title="${fmtDate(d)}: ${x.n} Antworten, ${x.ok} richtig"><span class="cb-all" style="height:${x.n / maxN * 100}%"><i style="height:${x.n ? x.ok / x.n * 100 : 0}%"></i></span><small>${new Date(d + "T00:00:00").getDate()}.</small></div>`; }).join("")}</div>
      <p class="small muted"><span class="lg ok"></span> richtig <span class="lg all"></span> gesamt</p></section>
      <h2 class="sec">Fortschritt je Bereich</h2>
      <section class="card stack">${AREAS.map((a) => { const n = allLessons(a.id).length, d = doneCount(a.id); return `<div><p class="small"><b>${a.title}</b> · ${d}/${n} Lektionen</p>${bar(d / n, a.title)}</div>`; }).join("")}</section>
      <h2 class="sec">Karteikarten</h2>
      <section class="card"><p class="small">${cs.known} von ${cs.cards.length} Karten sicher (ab Stufe 3) · ${cs.due.length} heute fällig</p>${bar(cs.known / cs.cards.length, "Karteikarten sicher")}</section>`);
  }

  // ---------- Ereignisse ----------
  let lastAns = null;
  document.addEventListener("focusin", (e) => { if (e.target.matches && e.target.matches("#ans, .pin")) lastAns = e.target; });
  document.addEventListener("click", (e) => {
    const k = e.target.closest("[data-key]");
    if (k && !k.disabled) {
      const inp = (lastAns && lastAns.isConnected ? lastAns : null) || document.getElementById("ans") || document.querySelector(".pin"); if (!inp || inp.readOnly) return;
      const a = inp.selectionStart ?? inp.value.length, b = inp.selectionEnd ?? inp.value.length;
      inp.value = inp.value.slice(0, a) + k.dataset.key + inp.value.slice(b);
      inp.setSelectionRange(a + 1, a + 1);
      return;
    }
    const t = e.target.closest("[data-act]");
    if (!t || t.disabled) return;
    const act = t.dataset.act, id = t.dataset.id;
    // Klicks auf veraltete Sitzungs-Knöpfe (z. B. Doppeltipp nach Ende der Runde) ignorieren
    const SESSION_ACTS = ["begin", "kbegin", "lnext", "lprev", "opt", "mopt", "check", "idk", "next", "cardFlip", "cardYes", "cardNo", "ordPick", "ordBack", "quit", "quitNow", "formeln2"];
    if (!session && SESSION_ACTS.includes(act)) return;
    switch (act) {
      case "tab": setTab(t.dataset.tab); break;
      case "placement": startPlacement(); break;
      case "skipPlacement": S.place = { skipped: true, date: null, res: null }; save(); render(); break;
      case "begin": session.phase = "ex"; renderSession(); break;
      case "lesson": startLesson(id); break;
      case "exam": startExam(id); break;
      case "klausur": startKlausur(id); break;
      case "kbegin": session.phase = "ex"; session.deadline = Date.now() + KLAUS.find((x) => x.id === session.klausurId).min * 60000; renderSession(); kTick(); break;
      case "weak": startWeak(); break;
      case "review": startReview(); break;
      case "cardsEn": startCardsEn(); break;
      case "area": pathArea = id; setTab("path"); break;
      case "pathArea": pathArea = id; viewPath(); break;
      case "ordPick": case "ordBack": {
        if (session.answered) return;
        const ex = session.items[session.i]; session.ord = session.ord || [];
        if (act === "ordPick") session.ord.push(+t.dataset.i); else session.ord.splice(+t.dataset.k, 1);
        document.getElementById("ordbox").innerHTML = ordHtml(ex, session.ord);
        $app.querySelector('#actions [data-act="check"]').disabled = session.ord.length !== ex.lines.length;
        break;
      }
      case "mopt": {
        if (session.answered) return;
        const i = +t.dataset.i; if (!(session.multi instanceof Set)) session.multi = new Set(Array.isArray(session.multi) ? session.multi : []);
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
      case "timerStart": S.timer = { start: Date.now(), area: S.focus, pomo: id === "pomo" }; save(); viewStudy(); break;
      case "timerStop": stopTimer(); viewStudy(); break;
      case "weekGoal": { const v = prompt("Wochenziel in Stunden:", S.weekGoal || 10); const n = parse(v); if (n > 0 && n <= 80) { S.weekGoal = n; save(); viewStudy(); } break; }
      case "planDay": { const plan = S.weekPlan || [60, 60, 60, 60, 60, 120, 0]; const v = prompt("Geplante Lernminuten für diesen Tag:", plan[+id]); const n = parse(v); if (n >= 0 && n <= 720) { plan[+id] = Math.round(n); S.weekPlan = plan; save(); viewStudy(); } break; }
      case "dlDel": if (confirm("Diese Frist löschen?")) { S.dl = (S.dl || []).filter((x) => x.id !== id); save(); viewStudy(); } break;
      case "modEdit": studyEdit = id; viewStudy(); break;
      case "eaDel": if (confirm("Diese Einsendearbeit löschen?")) { const st = modState(studyEdit); const ea = (st.ea || []).filter((_, i) => i !== +id); S.mods[studyEdit] = Object.assign({}, st, { ea }); save(); viewModuleEdit(studyEdit); } break;
      case "planTeil": if (confirm("Alle Module auf einen Teilzeit-Vorschlag mit 2 Modulen je Semester verteilen? Das ist kein offizieller Plan. Du kannst jedes Modul danach einzeln verschieben.")) { S.mods = S.mods || {}; STUDY.modules.forEach((x, i) => { S.mods[x.id] = Object.assign({}, modState(x.id), { sem: Math.floor(i / 2) + 1 }); }); save(); viewStudy(); } break;
      case "planVoll": if (confirm("Alle Module wieder auf den Vollzeitplan der FernUni setzen?")) { S.mods = S.mods || {}; STUDY.modules.forEach((x) => { const st = Object.assign({}, modState(x.id)); delete st.sem; S.mods[x.id] = st; }); save(); viewStudy(); } break;
      case "modBack": studyEdit = null; viewStudy(); break;
      case "cards": startCards(); break;
      case "cardsManage": sub = viewCardsManage; render(); break;
      case "cardFlip": session.flipped = true; renderCard(); break;
      case "cardYes": gradeCard(true); break;
      case "cardNo": gradeCard(false); break;
      case "cardDel": if (confirm("Karte löschen?")) { S.ownCards = (S.ownCards || []).filter((c) => c.id !== id); save(); viewCardsManage(); } break;
      case "glossar": sub = viewGlossar; render(); break;
      case "formeln": sub = viewFormeln; render(); break;
      case "formeln2": openFormeln(); break;
      case "glossArea": glossArea = id; viewGlossar(); break;
      case "stats": sub = viewStats; render(); break;
      case "subBack": sub = null; render(); break;
      case "playground": sub = viewPlayground; render(); break;
      case "promptlab": sub = viewPromptLab; render(); break;
      case "pwTask": { let t2; do { t2 = PW_TASKS[Math.floor(Math.random() * PW_TASKS.length)]; } while (PW_TASKS.length > 1 && t2 === pw.task); pw.task = t2; pw.text = t2.start; pw.res = null; viewPromptLab(); break; }
      case "pwCheck": pw.res = pwAnalyze(pw.text || ""); if (pw.res.score >= 4) markDay(); save(); viewPromptLab(); break;
      case "pwCopy": if (navigator.clipboard) navigator.clipboard.writeText(pw.text || "").then(() => toast("Prompt kopiert. Jetzt in Claude einfügen."), () => toast("Kopieren nicht möglich.")); else toast("Kopieren nicht möglich."); break;
      case "pgRun": t.disabled = true; pgRun().then(() => { if (sub === viewPlayground) viewPlayground(); }).catch(() => toast("SQL-Umgebung konnte nicht geladen werden. Beim ersten Mal braucht sie Internet.")); break;
      case "pgReset": if (pg.conn) { pg.conn.close(); pg.conn = null; } pg.out = ""; toast("Datenbank zurückgesetzt."); viewPlayground(); break;
      case "pgDb": if (pg.conn) { pg.conn.close(); pg.conn = null; } pg.db = id; pg.out = ""; pg.q = id === "personal" ? "SELECT * FROM mitarbeiter;" : "SELECT * FROM artikel;"; viewPlayground(); break;
      case "reset":
        if (confirm("Wirklich den gesamten Lernstand löschen? Das kann nicht rückgängig gemacht werden.")) { S = fresh(); save(); toast("Lernstand gelöscht."); render(); }
        break;
    }
  });
  $tab.addEventListener("click", (e) => { const b = e.target.closest("button[data-tab]"); if (b) setTab(b.dataset.tab); });

  load();
  S = Object.assign(fresh(), S);
  const resumed = takeSavedSession();
  setTab("home");
  if (resumed) {
    session = resumed;
    document.body.classList.add("in-session"); $tab.hidden = true;
    if (session.kind === "klausur" && session.deadline) kTick();
    renderSession();
    toast("Weiter, wo du aufgehört hast.");
  }
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") { persistSession(); save(); } });
  window.addEventListener("pagehide", () => { persistSession(); save(); });
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
  window.__cw = { get S() { return S; }, makeEx, check, MATHE, AREAS };
})();
