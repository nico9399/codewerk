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
  window.U = U;
})();
