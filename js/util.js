// Codewerk – Hilfsfunktionen für Aufgaben (Brüche, Zahlen, Zufall)
(function () {
  const U = {};
  U.R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  U.pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  U.shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  U.gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  U.lcm = (a, b) => Math.abs(a * b) / U.gcd(a, b);
  U.simp = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = U.gcd(n, d); return [n / g, d / g]; };
  // Zufallszahl ohne 0, optional mit Vorzeichen
  U.RNZ = (a, b) => { let x = 0; while (x === 0) x = U.R(a, b); return x; };
  // Minuszeichen typografisch
  U.m = (x) => String(x).replace(/-/g, "−");
  // Zahl deutsch formatieren
  U.num = (x, dec = 2) => {
    const r = Math.round(x * 10 ** dec) / 10 ** dec;
    return U.m(r.toLocaleString("de-DE", { maximumFractionDigits: dec }));
  };
  U.eur = (x) => U.m((Math.round(x * 100) / 100).toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })) + " €";
  // Bruch als HTML (gestapelt)
  U.F = (n, d) => {
    if (d === 1) return U.m(n);
    if (typeof n !== "number" || typeof d !== "number") {
      const lab = (x) => String(x).replace(/<[^>]+>/g, "").replace(/·/g, "mal").replace(/:/g, "geteilt durch");
      return `<span class="fr" role="math" aria-label="${lab(n)} durch ${lab(d)}"><span>${n}</span><span>${d}</span></span>`;
    }
    const neg = (n < 0) !== (d < 0);
    return (neg ? "−" : "") + `<span class="fr" role="math" aria-label="${Math.abs(n)} durch ${Math.abs(d)}"><span>${Math.abs(n)}</span><span>${Math.abs(d)}</span></span>`;
  };
  U.FS = (n, d) => { const [a, b] = U.simp(n, d); return U.F(a, b); };
  // Bruch als Text für Lösungsanzeige im Eingabeformat
  U.ftxt = (n, d) => { const [a, b] = U.simp(n, d); return b === 1 ? U.m(a) : U.m(a) + "/" + b; };
  U.sup = (x) => `<sup>${U.m(x)}</sup>`;
  // Linearer Term ax + b als Text
  U.lin = (a, b, v = "x") => {
    let s = "";
    if (a !== 0) s = (a === 1 ? "" : a === -1 ? "−" : U.m(a)) + v;
    if (b !== 0) s += s ? (b > 0 ? " + " + b : " − " + Math.abs(b)) : U.m(b);
    return s || "0";
  };
  // Polynom-Terme: [[koeff, "x²"], ...] -> Text
  U.poly = (terms) => {
    let s = "";
    for (const [c, v] of terms) {
      if (c === 0) continue;
      const abs = Math.abs(c);
      const body = v ? (abs === 1 ? v : abs + v) : String(abs);
      if (!s) s = (c < 0 ? "−" : "") + body;
      else s += (c < 0 ? " − " : " + ") + body;
    }
    return s || "0";
  };
  // Eingabe in Zahl umwandeln (Komma, Minus, Brüche, Tausenderpunkte, Einheiten)
  U.parse = (raw) => {
    if (raw == null) return NaN;
    let s = String(raw).trim().replace(/[−–]/g, "-").replace(/[€%\s]/g, "").replace(/^x=/i, "");
    if (!s) return NaN;
    if (s.includes("/")) {
      const [a, b] = s.split("/");
      const n = U.parse(a), d = U.parse(b);
      return d === 0 ? NaN : n / d;
    }
    if (s.includes(",") && s.includes(".")) s = s.replace(/\./g, "").replace(",", ".");
    else if (s.includes(",")) s = s.replace(",", ".");
    else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
    if (!/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return NaN;
    return parseFloat(s);
  };
  // Bruch-Eingabe als [n, d] (null, wenn kein ganzzahliger Bruch)
  U.parseFrac = (raw) => {
    const s = String(raw || "").trim().replace(/[−–]/g, "-").replace(/\s/g, "");
    let m = s.match(/^(-?\d+)\/(-?\d+)$/);
    if (m) return [parseInt(m[1], 10), parseInt(m[2], 10)];
    m = s.match(/^-?\d+$/);
    if (m) return [parseInt(s, 10), 1];
    return null;
  };
  // Matrix als HTML mit Klammern; Zellen dürfen Zahlen oder fertige Strings sein
  U.mat = (rows) => {
    const f = (v) => (typeof v === "number" ? (v < 0 ? "−" + Math.abs(v) : String(v)) : v);
    const label = "Matrix: " + rows.map((r) => r.map(f).join(", ")).join("; ");
    return `<span class="mat" role="img" aria-label="${label}" style="grid-template-columns: repeat(${rows[0].length}, auto)">${rows.map((r) => r.map((v) => `<span aria-hidden="true">${f(v)}</span>`).join("")).join("")}</span>`;
  };
  // Wirtschafts-Diagramm (Preis-Mengen-Diagramm, Kosten, IS-LM …) als SVG.
  // o = { xmax, ymax, xlabel, ylabel, aria, lines:[{pts:[[x,y],…], cls:"d|s|m|h|k", label, lx, ly, dash}],
  //       areas:[{pts, cls:"a1|a2|a3", label, at:[x,y]}], points:[{x, y, label, guides, xt, yt}], hlines:[{y, label, cls}], vlines:[{x,label,cls}] }
  U.chart = (o) => {
    const W = 320, H = 232, L = 40, Rm = 18, T = 14, B = 30;
    const X = (x) => L + (x / o.xmax) * (W - L - Rm), Y = (y) => H - B - (y / o.ymax) * (H - T - B);
    const f = (v) => (Math.round(v * 100) / 100).toString().replace(".", ",").replace("-", "−");
    const pts = (p) => p.map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(" ");
    const cid = "cc" + (U._cc = (U._cc || 0) + 1);
    let s = `<svg class="econ" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.aria || "Diagramm"}"><clipPath id="${cid}"><rect x="${L}" y="${T - 2}" width="${W - L - Rm + 2}" height="${H - T - B + 2}"/></clipPath>`;
    for (const a of o.areas || []) {
      s += `<polygon class="ar ${a.cls || "a1"}" points="${pts(a.pts)}"/>`;
      if (a.label && a.at) s += `<text class="al" x="${X(a.at[0])}" y="${Y(a.at[1])}">${a.label}</text>`;
    }
    s += `<path class="ax" d="M${L} ${T - 4}V${H - B}H${W - Rm + 6}"/><path class="axh" d="M${L - 4} ${T + 2}L${L} ${T - 5}L${L + 4} ${T + 2}M${W - Rm - 1} ${H - B - 4}L${W - Rm + 6} ${H - B}L${W - Rm - 1} ${H - B + 4}"/>`;
    s += `<text class="tl" x="${L - 6}" y="${T + 2}" text-anchor="end">${o.ylabel || "p"}</text><text class="tl" x="${W - Rm + 4}" y="${H - B + 18}" text-anchor="end">${o.xlabel || "x"}</text>`;
    for (const h of o.hlines || []) s += `<line class="hl ${h.cls || ""}" x1="${L}" x2="${W - Rm}" y1="${Y(h.y)}" y2="${Y(h.y)}"/><text class="tk" x="${L - 4}" y="${Y(h.y) + 4}" text-anchor="end">${h.tick != null ? h.tick : f(h.y)}</text>` + (h.label ? `<text class="ll ${h.cls || ""}" x="${W - Rm}" y="${Y(h.y) - 5}" text-anchor="end">${h.label}</text>` : "");
    for (const v of o.vlines || []) s += `<line class="hl ${v.cls || ""}" y1="${T}" y2="${H - B}" x1="${X(v.x)}" x2="${X(v.x)}"/><text class="tk" x="${X(v.x)}" y="${H - B + 14}" text-anchor="middle">${v.tick != null ? v.tick : f(v.x)}</text>` + (v.label ? `<text class="ll ${v.cls || ""}" x="${X(v.x) + 4}" y="${T + 8}">${v.label}</text>` : "");
    for (const l of o.lines || []) {
      s += `<polyline class="ln ${l.cls || "d"}${l.dash ? " dash" : ""}" clip-path="url(#${cid})" points="${pts(l.pts)}"/>`;
      if (l.label) { const [lx, ly] = l.at || l.pts[l.pts.length - 1]; s += `<text class="ll ${l.cls || "d"}" x="${X(lx) + (l.dx || 4)}" y="${Y(ly) + (l.dy || 0)}">${l.label}</text>`; }
    }
    for (const p of o.points || []) {
      if (p.guides !== false) s += `<path class="gd" d="M${L} ${Y(p.y)}H${X(p.x)}V${H - B}"/><text class="tk" x="${L - 4}" y="${Y(p.y) + 4}" text-anchor="end">${p.yt != null ? p.yt : f(p.y)}</text><text class="tk" x="${X(p.x)}" y="${H - B + 14}" text-anchor="middle">${p.xt != null ? p.xt : f(p.x)}</text>`;
      s += `<circle class="pt" cx="${X(p.x)}" cy="${Y(p.y)}" r="4.5"/>` + (p.label ? `<text class="pl" x="${X(p.x) + 8}" y="${Y(p.y) - 7}">${p.label}</text>` : "");
    }
    return s + "</svg>";
  };
  window.U = U;
})();
