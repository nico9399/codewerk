// Codewerk – Bereich „BWL vertieft und Rechnungswesen“
// 31001 (BWL-Teil, Einheiten 1–4) und 31031 (Internes Rechnungswesen und funktionale Steuerung).
// Inhalte nach den öffentlichen Modulbeschreibungen (Stand 02.12.2026), keine Originalaufgaben der FernUni.
(function () {
  const U = window.U;
  const { R, pick, shuffle, num, eur, m } = U;
  const mc = (q, opts, sol) => ({ t: "mc", q, opts, a: 0, sol });
  const mcF = (q, opts, a, sol) => ({ t: "mc", q, opts, a, sol, fixedOrder: true });
  const multi = (q, opts, a, sol) => ({ t: "multi", q, opts, a, sol });
  const L = (id, title, learn, ex) => ({ id, title, topic: id, learn, ex });
  const pz = (x) => (x < 0 ? "(" + m(x) + ")" : String(x));
  const pct = (v) => num(v) + " %";

  const G = {
    // ---------- Beschaffung und Lager ----------
    andler() {
      for (;;) {
        const Q = pick([100, 200, 250, 400, 500, 600]), h = pick([2, 4, 5, 8, 10]), Kb = pick([50, 80, 100, 200, 250]);
        const D = (Q * Q * h) / (2 * Kb);
        if (!Number.isInteger(D) || D < 500 || D > 50000) continue;
        return { t: "num", q: `Jahresbedarf ${num(D)} Stück, fixe Kosten je Bestellung ${eur(Kb)}, Lagerhaltungskosten ${eur(h)} je Stück und Jahr (bezogen auf den durchschnittlichen Lagerbestand). Wie groß ist die optimale Bestellmenge nach Andler?`, a: Q, unit: "Stück",
          sol: `Zielkonflikt: Große Bestellungen sparen Bestellkosten, aber das Lager ist voller (mehr Lagerkosten). Kleine Bestellungen umgekehrt. Andler findet das Minimum der Summe.<br>Formel: x<sub>opt</sub> = √(2 · Jahresbedarf · Bestellkosten / Lagerkosten je Stück)<br>1. Zähler: 2 · ${num(D)} · ${Kb} = ${num(2 * D * Kb)}<br>2. Geteilt durch ${h}: ${num(2 * D * Kb)} / ${h} = ${num(Q * Q)}<br>3. Wurzel: √${num(Q * Q)} = <b>${Q}</b> Stück<br>Kontrolle: Im Optimum sind Bestellkosten und Lagerkosten gleich: ${num(D)}/${Q} · ${Kb} = ${eur((D / Q) * Kb)} und ${Q}/2 · ${h} = ${eur((Q / 2) * h)} ✓<br>Das sind ${num(D / Q)} Bestellungen im Jahr.` };
      }
    },
    melde() {
      const v = pick([20, 25, 40, 50, 80]), t = R(3, 10), s = pick([100, 150, 200, 250]);
      return { t: "num", q: `Tagesverbrauch ${v} Stück, Lieferzeit ${t} Tage, Sicherheitsbestand ${s} Stück. Wie hoch ist der Meldebestand (Bestellpunkt)?`, a: v * t + s, unit: "Stück",
        sol: `Der Meldebestand sagt: Wenn das Lager auf diese Menge fällt, muss bestellt werden. Die Ware muss reichen, bis die Lieferung da ist, und der Sicherheitsbestand soll unangetastet bleiben.<br>Meldebestand = Tagesverbrauch · Lieferzeit + Sicherheitsbestand<br>1. Verbrauch während der Lieferzeit: ${v} · ${t} = ${v * t}<br>2. Plus Sicherheitsbestand: ${v * t} + ${s} = <b>${v * t + s}</b> Stück` };
    },
    abc() {
      for (;;) {
        const vals = shuffle([pick([60, 62, 65, 70, 72, 75]), pick([12, 14, 15, 16]), pick([6, 7, 8]), pick([3, 4]), pick([2, 3]), 1, 1]);
        const tot = vals.reduce((s, x) => s + x, 0); if (tot !== 100) continue;
        const names = ["A1", "B2", "C3", "D4", "E5", "F6", "G7"];
        const top = vals.indexOf(Math.max(...vals));
        const opts = [...new Set([names[top], names[vals.indexOf(1)], names[vals.indexOf(Math.min(...vals.filter((x) => x > 1 && x < 20)))]])];
        return mc(`Artikel und ihr Anteil am jährlichen Verbrauchswert: ${names.map((n, i) => `${n} ${vals[i]} %`).join(", ")}. Welcher Artikel gehört eindeutig in die <b>A-Klasse</b>?`, [...opts, "Keiner, alle sind gleich wichtig"],
          `ABC-Analyse: Artikel nach ihrem Anteil am Verbrauchswert (Menge · Preis) sortieren.<br>• A-Güter: wenige Artikel, aber der Großteil des Werts (oft ca. 70–80 %)<br>• B-Güter: mittlerer Anteil<br>• C-Güter: viele Artikel, kleiner Wertanteil<br>${names[top]} allein hat ${vals[top]} %, also ein <b>A-Gut</b>. Hier lohnt sich genaue Planung und Verhandlung, bei C-Gütern reicht ein einfaches Verfahren.<br>Die Grenzen zwischen A, B und C legt jedes Unternehmen selbst fest.`);
      }
    },
    // ---------- Investition und Finanzierung ----------
    amort() {
      const I = pick([40000, 60000, 80000, 100000, 120000]), n = pick([5, 8, 10]), dep = I / n, g = pick([2000, 4000, 5000, 6000, 10000]);
      const cf = g + dep, t = I / cf;
      return { t: "num", q: `Eine Maschine kostet ${eur(I)}, Nutzungsdauer ${n} Jahre (lineare Abschreibung). Sie bringt jährlich ${eur(g)} Gewinn. Nach wie vielen Jahren ist die Investition amortisiert? <span class="muted small">(statisch, auf 2 Nachkommastellen)</span>`, a: Math.round(t * 100) / 100, tol: 0.011, unit: "Jahre",
        sol: `Amortisationsrechnung: Wann ist das eingesetzte Geld über die Rückflüsse zurück?<br>Rückfluss pro Jahr = Gewinn + Abschreibung (die Abschreibung mindert den Gewinn, fließt aber nicht ab: das Geld wurde schon beim Kauf bezahlt).<br>1. Abschreibung: ${eur(I)} / ${n} = ${eur(dep)}<br>2. Rückfluss: ${eur(g)} + ${eur(dep)} = ${eur(cf)}<br>3. Amortisationszeit: ${eur(I)} / ${eur(cf)} = <b>${num(t)} Jahre</b><br>${t < n ? "Kürzer als die Nutzungsdauer: Die Investition verdient ihr Geld zurück." : "Nicht kürzer als die Nutzungsdauer: kritisch."} Schwäche der Methode: Was nach der Amortisation passiert, zählt nicht.` };
    },
    kapitalwert() {
      const I = pick([10000, 20000, 50000]), p = pick([4, 5, 6, 8, 10]), n = pick([2, 3]);
      const cfs = Array.from({ length: n }, () => pick([4000, 6000, 8000, 10000, 12000, 15000, 20000, 25000]).valueOf() * (I / 20000));
      const q = 1 + p / 100, pvs = cfs.map((c, t) => c / q ** (t + 1)), C0 = -I + pvs.reduce((s, x) => s + x, 0);
      return { t: "num", q: `Investition: Auszahlung heute ${eur(I)}, Einzahlungsüberschüsse ${cfs.map((c, t) => `Jahr ${t + 1}: ${eur(c)}`).join(", ")}. Kalkulationszins ${p} %. Wie hoch ist der Kapitalwert in €? <span class="muted small">(auf ganze Euro)</span>`, a: Math.round(C0), tol: 1.01, unit: "€",
        sol: `Kapitalwert = Summe aller abgezinsten Zahlungen. Geld in der Zukunft ist heute weniger wert, darum jede Zahlung mit q<sup>t</sup> abzinsen (q = 1 + ${p}/100 = ${num(q)}).<br>${cfs.map((c, t) => `${t + 1}. Jahr ${t + 1}: ${eur(c)} / ${num(q)}${t ? `<sup>${t + 1}</sup>` : ""} = ${eur(pvs[t])}`).join("<br>")}<br>${n + 1}. Summe der Barwerte: ${eur(pvs.reduce((s, x) => s + x, 0))}, minus Auszahlung ${eur(I)}<br>Kapitalwert = <b>${eur(C0)}</b><br>${C0 >= 0 ? "Positiv: Die Investition bringt mehr als die Anlage zum Kalkulationszins, sie lohnt sich." : "Negativ: Die Anlage zum Kalkulationszins wäre besser, die Investition lohnt sich nicht."}` };
    },
    kostVgl() {
      for (;;) {
        const F1 = pick([10000, 20000, 30000]), F2 = F1 + pick([10000, 20000, 30000]), v1 = pick([8, 10, 12, 15]), v2 = v1 - pick([2, 4, 5]);
        const x = (F2 - F1) / (v1 - v2); if (!Number.isInteger(x)) continue;
        const ch = U.chart({ xmax: x * 2, ymax: Math.max(F1 + v1 * x * 2, F2 + v2 * x * 2) * 1.05, xlabel: "Menge", ylabel: "K", aria: `Kostengeraden: Anlage A beginnt bei ${F1}, Anlage B bei ${F2} und ist flacher. Schnitt bei ${x} Stück`, lines: [{ pts: [[0, F1], [x * 2, F1 + v1 * x * 2]], cls: "d", label: "A" }, { pts: [[0, F2], [x * 2, F2 + v2 * x * 2]], cls: "s", label: "B", dy: 12 }], points: [{ x, y: F1 + v1 * x, yt: "", label: "kritische Menge" }] });
        return { t: "num", q: `Anlage A: Fixkosten ${eur(F1)} pro Jahr, variable Kosten ${eur(v1)} je Stück. Anlage B: Fixkosten ${eur(F2)}, variable Kosten ${eur(v2)} je Stück. Ab welcher Menge ist B günstiger? <span class="muted small">(kritische Menge)</span>`, a: x, unit: "Stück",
          sol: `Kostenvergleichsrechnung: A hat niedrige Fixkosten, B niedrige variable Kosten. Bei kleinen Mengen gewinnt A, bei großen B. Dazwischen liegt die kritische Menge, wo beide gleich teuer sind.<br>1. Gleichsetzen: ${F1} + ${v1}x = ${F2} + ${v2}x<br>2. Umstellen: ${v1 - v2}x = ${F2 - F1}<br>3. x = ${F2 - F1} / ${v1 - v2} = <b>${num(x)}</b> Stück<br>Darüber ist B günstiger.${ch}` };
      }
    },
    leverage() {
      const rg = pick([8, 10, 12]), i = pick([4, 5, 6, 14, 15]), ek = pick([200000, 400000, 500000]), fk = ek * pick([1, 2, 3]);
      const re = rg + (rg - i) * (fk / ek);
      return { t: "num", q: `Gesamtkapitalrentabilität ${rg} %, Fremdkapitalzins ${i} %, Eigenkapital ${eur(ek)}, Fremdkapital ${eur(fk)}. Wie hoch ist die Eigenkapitalrentabilität in %?`, a: re, tol: 0.01, unit: "%",
        sol: `Leverage-Effekt (Hebelwirkung des Fremdkapitals): Verdient das Unternehmen mit dem Kapital mehr, als das Fremdkapital kostet, steigt die Rendite für die Eigentümer.<br>Formel: r<sub>EK</sub> = r<sub>GK</sub> + (r<sub>GK</sub> − i) · FK/EK<br>1. Verschuldungsgrad: FK/EK = ${eur(fk)} / ${eur(ek)} = ${fk / ek}<br>2. Differenz: ${rg} % − ${i} % = ${m(rg - i)} %<br>3. r<sub>EK</sub> = ${rg} + ${pz(rg - i)} · ${fk / ek} = <b>${pct(re)}</b><br>${rg > i ? "Hier wirkt der Hebel positiv." : "Hier wirkt der Hebel negativ: Das Fremdkapital kostet mehr, als es einbringt (Leverage-Risiko)."}` };
    },
    liqui() {
      const fm = pick([20000, 30000, 50000]), fo = pick([40000, 60000, 80000]), vo = pick([30000, 50000, 70000]), kv = pick([60000, 80000, 100000]);
      const g = R(1, 3), z = g === 1 ? fm : g === 2 ? fm + fo : fm + fo + vo, v = (z / kv) * 100;
      return { t: "num", q: `Flüssige Mittel ${eur(fm)}, kurzfristige Forderungen ${eur(fo)}, Vorräte ${eur(vo)}, kurzfristige Verbindlichkeiten ${eur(kv)}. Wie hoch ist die Liquidität ${g}. Grades in %? <span class="muted small">(auf 1 Nachkommastelle)</span>`, a: Math.round(v * 10) / 10, tol: 0.06, unit: "%",
        sol: `Liquiditätsgrade zeigen, ob die kurzfristigen Schulden gedeckt sind, je nachdem, wie schnell Vermögen zu Geld wird.<br>• 1. Grades: nur flüssige Mittel<br>• 2. Grades: + kurzfristige Forderungen<br>• 3. Grades: + Vorräte (ganzes Umlaufvermögen)<br>Hier ${g}. Grades: (${g === 1 ? eur(fm) : g === 2 ? `${eur(fm)} + ${eur(fo)}` : `${eur(fm)} + ${eur(fo)} + ${eur(vo)}`}) / ${eur(kv)} · 100 = <b>${num(v, 1)} %</b><br>Faustregeln aus der Literatur: 2. Grades etwa 100 %, 3. Grades etwa 200 %. Das sind Richtwerte, keine Gesetze.` };
    },
    bilanzVer() {
      const cases = [
        ["Kauf einer Maschine gegen Banküberweisung", "Aktivtausch", "Maschinen (Aktiv) steigen, Bank (Aktiv) sinkt. Die Bilanzsumme bleibt gleich."],
        ["Ein Kunde bezahlt eine offene Rechnung bar", "Aktivtausch", "Kasse (Aktiv) steigt, Forderungen (Aktiv) sinken."],
        ["Kauf von Rohstoffen auf Ziel (auf Rechnung)", "Aktiv-Passiv-Mehrung", "Rohstoffe (Aktiv) und Verbindlichkeiten (Passiv) steigen. Die Bilanzsumme wächst."],
        ["Aufnahme eines Bankkredits, Gutschrift auf dem Konto", "Aktiv-Passiv-Mehrung", "Bank (Aktiv) und Darlehen (Passiv) steigen."],
        ["Bezahlung einer Lieferantenrechnung per Überweisung", "Aktiv-Passiv-Minderung", "Bank (Aktiv) und Verbindlichkeiten (Passiv) sinken. Die Bilanzsumme schrumpft."],
        ["Tilgung eines Darlehens vom Bankkonto", "Aktiv-Passiv-Minderung", "Bank (Aktiv) und Darlehen (Passiv) sinken."],
        ["Eine Lieferantenverbindlichkeit wird in ein Darlehen umgewandelt", "Passivtausch", "Verbindlichkeiten aus L. u. L. sinken, Darlehen steigen. Beides Passiva, Summe gleich."],
      ];
      const [c, right, why] = pick(cases);
      return mc(`Geschäftsvorfall: <b>${c}</b>. Welche Art der Bilanzveränderung liegt vor?`, [right, ...["Aktivtausch", "Passivtausch", "Aktiv-Passiv-Mehrung", "Aktiv-Passiv-Minderung"].filter((x) => x !== right)],
        `Vorgehen: Welche zwei Bilanzposten ändern sich, und stehen sie links (Aktiva) oder rechts (Passiva)?<br>${why}<br>Also: <b>${right}</b>.<br>Merke: Tausch = Summe bleibt gleich (beide Posten auf derselben Seite). Mehrung/Minderung = beide Seiten ändern sich gleich.`);
    },
    abgrenz() {
      const cases = [
        ["Ein Unternehmen spendet 5.000 € an einen Sportverein.", "Aufwand, aber keine Kosten (neutraler Aufwand)", "Die Spende mindert den Gewinn (Aufwand), hat aber nichts mit dem Betriebszweck zu tun. Darum ist sie in der Kostenrechnung keine Kosten."],
        ["Der Inhaber arbeitet ohne Gehalt mit. In der Kostenrechnung werden dafür 4.000 € pro Monat angesetzt.", "Kosten, aber kein Aufwand (Zusatzkosten)", "In der Buchhaltung fließt kein Geld, also kein Aufwand. Für die Kalkulation ist seine Arbeit aber ein echter Werteverzehr: kalkulatorischer Unternehmerlohn."],
        ["Verbrauch von Rohstoffen in der Produktion.", "Aufwand und zugleich Kosten (Grundkosten)", "Betrieblich, ordentlich und in der Periode verbraucht. Hier sind Aufwand und Kosten gleich."],
        ["Eine Maschine wird im Januar bar gekauft, sie hält 5 Jahre.", "Auszahlung jetzt, Aufwand über die Jahre (Abschreibung)", "Das Geld fließt sofort ab (Auszahlung), der Werteverzehr verteilt sich über die Nutzungsdauer."],
        ["Ein Lagerbrand vernichtet Ware im Wert von 20.000 €.", "Aufwand, aber keine Kosten (außerordentlich)", "Der Schaden mindert den Gewinn, ist aber nicht regelmäßig und nicht planbar. In die Kalkulation gehört er nicht (höchstens ein kalkulatorisches Wagnis)."],
      ];
      const [c, right, why] = pick(cases);
      const all = ["Aufwand, aber keine Kosten (neutraler Aufwand)", "Kosten, aber kein Aufwand (Zusatzkosten)", "Aufwand und zugleich Kosten (Grundkosten)", "Auszahlung jetzt, Aufwand über die Jahre (Abschreibung)", "Aufwand, aber keine Kosten (außerordentlich)"];
      return mc(`${c} Wie ordnest du das ein?`, [right, ...shuffle(all.filter((x) => x !== right)).slice(0, 3)],
        `Die vier Begriffspaare:<br>• Auszahlung / Einzahlung: Geld fließt (Kasse, Bank)<br>• Ausgabe / Einnahme: auch Forderungen und Verbindlichkeiten zählen<br>• Aufwand / Ertrag: Werteverzehr laut Buchhaltung (GuV)<br>• Kosten / Leistung: betriebsbedingter Werteverzehr für die Kalkulation<br>Hier: ${why}<br>Also: <b>${right}</b>.`);
    },
    // ---------- Kostenrechnung ----------
    zuschlag() {
      const mek = pick([40, 50, 60, 80, 100]), mgk = pick([10, 15, 20, 25]), fek = pick([30, 40, 50, 60]), fgk = pick([100, 120, 150, 200]), vw = pick([5, 8, 10, 12]), vt = pick([4, 5, 6, 8]);
      const mk = mek * (1 + mgk / 100), fk = fek * (1 + fgk / 100), hk = mk + fk, sk = hk * (1 + (vw + vt) / 100);
      const ask = pick(["HK", "SK"]);
      return { t: "num", q: `Zuschlagskalkulation für ein Produkt: Materialeinzelkosten ${eur(mek)}, Materialgemeinkosten ${mgk} %, Fertigungslöhne ${eur(fek)}, Fertigungsgemeinkosten ${fgk} %, Verwaltungsgemeinkosten ${vw} %, Vertriebsgemeinkosten ${vt} % (beide auf die Herstellkosten). Wie hoch sind die ${ask === "HK" ? "Herstellkosten" : "Selbstkosten"} in €?`, a: Math.round((ask === "HK" ? hk : sk) * 100) / 100, tol: 0.011, unit: "€",
        sol: `Schema der Zuschlagskalkulation: Einzelkosten lassen sich dem Produkt direkt zurechnen, Gemeinkosten kommen als Prozentzuschlag dazu.<table class="mini"><tr><td>Materialeinzelkosten</td><td>${eur(mek)}</td></tr><tr><td>+ Materialgemeinkosten ${mgk} %</td><td>${eur(mek * mgk / 100)}</td></tr><tr><td><b>= Materialkosten</b></td><td>${eur(mk)}</td></tr><tr><td>Fertigungslöhne</td><td>${eur(fek)}</td></tr><tr><td>+ Fertigungsgemeinkosten ${fgk} %</td><td>${eur(fek * fgk / 100)}</td></tr><tr><td><b>= Fertigungskosten</b></td><td>${eur(fk)}</td></tr><tr><td><b>Herstellkosten</b> (MK + FK)</td><td>${ask === "HK" ? `<b>${eur(hk)}</b>` : eur(hk)}</td></tr><tr><td>+ Verwaltungs-GK ${vw} %</td><td>${eur(hk * vw / 100)}</td></tr><tr><td>+ Vertriebs-GK ${vt} %</td><td>${eur(hk * vt / 100)}</td></tr><tr><td><b>= Selbstkosten</b></td><td>${ask === "SK" ? `<b>${eur(sk)}</b>` : eur(sk)}</td></tr></table>Häufiger Fehler: Den Fertigungsgemeinkosten-Zuschlag auf die Materialkosten rechnen. Er bezieht sich nur auf die Fertigungslöhne.` };
    },
    bab() {
      const basis = pick([["Fertigung", "Fertigungslöhne", 80000, 120000], ["Material", "Materialeinzelkosten", 200000, 30000], ["Fertigung", "Fertigungslöhne", 150000, 225000]])
      const [st, b, ek, gk] = basis, z = (gk / ek) * 100;
      return { t: "num", q: `Im Betriebsabrechnungsbogen (BAB) sind der Kostenstelle ${st} nach der Verteilung ${eur(gk)} Gemeinkosten zugeordnet. Die ${b} betragen ${eur(ek)}. Wie hoch ist der Zuschlagssatz in %?`, a: z, tol: 0.01, unit: "%",
        sol: `Der BAB verteilt die Gemeinkosten auf die Kostenstellen. Am Ende rechnet man aus, wie viel Gemeinkosten auf jeden Euro Einzelkosten kommen.<br>Zuschlagssatz = Gemeinkosten der Stelle / Zuschlagsbasis · 100<br>${eur(gk)} / ${eur(ek)} · 100 = <b>${pct(z)}</b><br>Bedeutung: Auf jeden Euro ${b} werden in der Kalkulation ${num(z / 100)} € Gemeinkosten aufgeschlagen.` };
    },
    division() {
      const k = pick([120000, 240000, 360000, 500000]), x = pick([4000, 6000, 8000, 10000, 20000]);
      return { t: "num", q: `Ein Wasserwerk stellt nur ein Produkt her. Gesamtkosten ${eur(k)}, Menge ${num(x)} m³. Wie hoch sind die Selbstkosten je m³? <span class="muted small">(einstufige Divisionskalkulation)</span>`, a: Math.round((k / x) * 100) / 100, tol: 0.011, unit: "€",
        sol: `Divisionskalkulation passt, wenn nur ein einheitliches Produkt hergestellt wird (Strom, Wasser, Zement). Dann teilt man einfach die Kosten durch die Menge.<br>${eur(k)} / ${num(x)} = <b>${eur(k / x)}</b> je m³<br>Gibt es mehrere ähnliche Sorten, nimmt man Äquivalenzziffern. Bei vielen verschiedenen Produkten die Zuschlagskalkulation.` };
    },
    aequiv() {
      const z = [1, pick([1.2, 1.5, 2]), pick([0.8, 0.5])], x = [pick([1000, 2000]), pick([500, 1000]), pick([1000, 2000])];
      const re = z.map((zi, i) => zi * x[i]), sum = re.reduce((s, v) => s + v, 0), per = pick([2, 3, 4, 5]), K = sum * per;
      const k = pick([0, 1, 2]);
      return { t: "num", q: `Eine Brauerei stellt drei Sorten her. Gesamtkosten ${eur(K)}. Sorte A: ${num(x[0])} hl, Äquivalenzziffer 1; Sorte B: ${num(x[1])} hl, Ziffer ${num(z[1])}; Sorte C: ${num(x[2])} hl, Ziffer ${num(z[2])}. Wie hoch sind die Stückkosten je hl der Sorte ${"ABC"[k]}?`, a: per * z[k], tol: 0.01, unit: "€",
        sol: `Äquivalenzziffern sagen, wie teuer eine Sorte im Verhältnis zur Einheitssorte (Ziffer 1) ist.<br>1. Rechnungseinheiten (Menge · Ziffer): A ${num(re[0])}, B ${num(re[1])}, C ${num(re[2])}, Summe ${num(sum)}<br>2. Kosten je Rechnungseinheit: ${eur(K)} / ${num(sum)} = ${eur(per)}<br>3. Sorte ${"ABC"[k]}: ${eur(per)} · ${num(z[k])} = <b>${eur(per * z[k])}</b> je hl` };
    },
    engpass() {
      for (;;) {
        const P = ["A", "B", "C"], db = P.map(() => pick([20, 30, 40, 45, 60, 80])), t = P.map(() => pick([1, 2, 3, 4, 5]));
        const rel = db.map((d, i) => d / t[i]); if (new Set(rel).size < 3) continue;
        const best = rel.indexOf(Math.max(...rel)), bestAbs = db.indexOf(Math.max(...db));
        if (best === bestAbs) continue;
        return mc(`Die Maschinenzeit ist der Engpass. Produkt A: Deckungsbeitrag ${eur(db[0])} je Stück, ${t[0]} Maschinenstunden je Stück. B: ${eur(db[1])}, ${t[1]} h. C: ${eur(db[2])}, ${t[2]} h. Welches Produkt sollte zuerst eingeplant werden?`, [P[best], P[bestAbs], ...P.filter((_, i) => i !== best && i !== bestAbs)],
          `Bei einem Engpass zählt nicht der Deckungsbeitrag je Stück, sondern je <b>Engpasseinheit</b> (relativer Deckungsbeitrag).<br>${P.map((p, i) => `${p}: ${db[i]} / ${t[i]} = ${num(rel[i])} € je Stunde`).join("<br>")}<br>Am meisten pro knapper Maschinenstunde bringt <b>${P[best]}</b>.<br>Falle: ${P[bestAbs]} hat zwar den höchsten DB je Stück, verbraucht aber zu viel Maschinenzeit.`);
      }
    },
    makeBuy() {
      const kv = pick([12, 14, 16, 18]), kf = pick([20000, 30000, 40000]), p = kv + pick([2, 4, 6, -2]), x = pick([5000, 8000, 10000]);
      const short = R(0, 1) === 1;
      return mcF(`Ein Bauteil kostet in Eigenfertigung ${eur(kv)} variable Kosten je Stück plus ${eur(kf)} Fixkosten pro Jahr (Anteil an Halle und Maschinen). Ein Zulieferer bietet es für ${eur(p)} je Stück an. Bedarf ${num(x)} Stück. ${short ? "<b>Kurzfristig</b> sind die Fixkosten nicht abbaubar." : "<b>Langfristig</b> ließen sich die Fixkosten bei Fremdbezug komplett abbauen."} Was ist günstiger?`, ["Eigenfertigung", "Fremdbezug", "Beide gleich teuer"],
        (short ? (kv < p ? 0 : kv > p ? 1 : 2) : (kv * x + kf < p * x ? 0 : kv * x + kf > p * x ? 1 : 2)),
        `Make-or-buy: Vergleiche nur die Kosten, die sich durch die Entscheidung <b>ändern</b> (entscheidungsrelevante Kosten).<br>${short ? `Kurzfristig fallen die Fixkosten so oder so an. Relevant sind nur die variablen Kosten: ${eur(kv)} (selbst) gegen ${eur(p)} (Zulieferer) je Stück → ${kv < p ? "<b>Eigenfertigung</b>" : kv > p ? "<b>Fremdbezug</b>" : "gleich teuer"}.` : `Langfristig fallen bei Fremdbezug auch die Fixkosten weg.<br>Eigenfertigung: ${eur(kv)} · ${num(x)} + ${eur(kf)} = ${eur(kv * x + kf)}<br>Fremdbezug: ${eur(p)} · ${num(x)} = ${eur(p * x)}<br>→ ${kv * x + kf < p * x ? "<b>Eigenfertigung</b>" : kv * x + kf > p * x ? "<b>Fremdbezug</b>" : "gleich teuer"}`}<br>Daneben zählen qualitative Gründe: Know-how, Abhängigkeit vom Lieferanten, Qualität.`);
    },
    pug() {
      const kv = pick([18, 24, 30, 35]), kf = pick([2, 4, 6, 10]);
      return mcF(`Stückkosten: variable Kosten ${eur(kv)}, anteilige Fixkosten ${eur(kf)}. Freie Kapazität ist vorhanden. Ein Kunde fragt einen Zusatzauftrag an. Wo liegt die <b>kurzfristige</b> Preisuntergrenze je Stück?`, [eur(kv), eur(kv + kf), eur(kf), "0,00 €"], 0,
        `Kurzfristig sind die Fixkosten sowieso da, ob der Auftrag kommt oder nicht. Jeder Preis über den variablen Kosten bringt einen positiven Deckungsbeitrag und verbessert das Ergebnis.<br>Kurzfristige Preisuntergrenze = variable Stückkosten = <b>${eur(kv)}</b><br>Langfristig müssen alle Kosten gedeckt sein: ${eur(kv + kf)} (langfristige Preisuntergrenze).`);
    },
    plankost() {
      const xp = pick([1000, 2000, 4000]), kf = pick([20000, 40000, 50000]), kv = pick([20, 30, 40, 50]), Kp = kf + kv * xp;
      const xi = xp * pick([0.8, 0.9, 0.75, 1.1]), soll = kf + kv * xi, verr = (Kp / xp) * xi, ist = Math.round(soll + pick([-3000, -1000, 2000, 4000, 5000]));
      const ask = pick(["V", "B"]);
      const ans = ask === "V" ? ist - soll : soll - verr;
      return { t: "num", q: `Flexible Plankostenrechnung (Vollkosten): Planbeschäftigung ${num(xp)} Stück, Plankosten ${eur(Kp)}, davon fix ${eur(kf)}. Istbeschäftigung ${num(xi)} Stück, Istkosten ${eur(ist)}. Wie hoch ist die ${ask === "V" ? "Verbrauchsabweichung" : "Beschäftigungsabweichung"} in €? <span class="muted small">(positiv = ungünstig)</span>`, a: Math.round(ans * 100) / 100, tol: 0.5, unit: "€",
        sol: `Drei Vergleichswerte bei Istbeschäftigung ${num(xi)}:<br>1. Variable Plankosten je Stück: (${eur(Kp)} − ${eur(kf)}) / ${num(xp)} = ${eur(kv)}<br>2. <b>Sollkosten</b> (was bei dieser Menge erlaubt wäre): ${eur(kf)} + ${eur(kv)} · ${num(xi)} = ${eur(soll)}<br>3. <b>Verrechnete Plankosten</b> (Plankostensatz · Istmenge): ${eur(Kp)} / ${num(xp)} · ${num(xi)} = ${eur(verr)}<br>${ask === "V" ? `Verbrauchsabweichung = Istkosten − Sollkosten = ${eur(ist)} − ${eur(soll)} = <b>${eur(ans)}</b><br>Sie zeigt Wirtschaftlichkeit: ${ans > 0 ? "Es wurde mehr verbraucht als geplant (ungünstig), dafür ist die Kostenstelle verantwortlich." : "Es wurde weniger verbraucht als geplant (günstig)."}` : `Beschäftigungsabweichung = Sollkosten − verrechnete Plankosten = ${eur(soll)} − ${eur(verr)} = <b>${eur(ans)}</b><br>Sie entsteht nur durch die Fixkosten: ${xi < xp ? "Bei Unterbeschäftigung werden zu wenig Fixkosten verrechnet (Leerkosten)." : "Bei Überbeschäftigung werden mehr Fixkosten verrechnet als anfallen."}`}` };
    },
    prozess() {
      const kosten = pick([60000, 80000, 120000, 150000]), menge = pick([400, 500, 800, 1000, 1200]), n = R(2, 6);
      const satz = kosten / menge;
      return { t: "num", q: `Im Einkauf kostet der Prozess „Bestellung abwickeln“ ${eur(kosten)} im Jahr, es gibt ${num(menge)} Bestellungen. Ein Produkt löst ${n} Bestellungen aus. Wie viel Prozesskosten trägt es?`, a: Math.round(satz * n * 100) / 100, tol: 0.011, unit: "€",
        sol: `Prozesskostenrechnung: Gemeinkosten nicht pauschal in Prozent aufschlagen, sondern nach der tatsächlichen Inanspruchnahme von Tätigkeiten verteilen.<br>1. Prozesskostensatz = Prozesskosten / Prozessmenge (Kostentreiber) = ${eur(kosten)} / ${num(menge)} = ${eur(satz)} je Bestellung<br>2. Für das Produkt: ${n} · ${eur(satz)} = <b>${eur(satz * n)}</b><br>Vorteil: Produkte mit vielen Bestellungen, Varianten oder Rüstvorgängen werden nicht mehr „subventioniert“.` };
    },
    // ---------- Produktion und Logistik ----------
    gozinto() {
      const a = R(1, 3), b = R(2, 4), c = R(1, 3), n = pick([10, 20, 50, 100]);
      const need = n * (a * b + c);
      return { t: "num", q: `Ein Produkt P besteht aus ${a} Baugruppen B und ${c} Einzelteilen E. Jede Baugruppe B enthält ${b} Einzelteile E. Wie viele Einzelteile E braucht man für ${n} Stück P?`, a: need, unit: "Stück",
        sol: `Stückliste auflösen (Gozinto-Graph: „goes into“). Man rechnet von oben nach unten.<br>1. E direkt in P: ${c} je P<br>2. E über B: ${a} B je P · ${b} E je B = ${a * b} je P<br>3. Zusammen: ${c} + ${a * b} = ${c + a * b} E je P<br>4. Für ${n} P: ${n} · ${c + a * b} = <b>${need}</b><br>Das ist der Bruttobedarf. Davon zieht man später Lagerbestände ab (Nettobedarf).` };
    },
    nettoBedarf() {
      const br = pick([800, 1000, 1500, 2000]), lb = pick([200, 300, 400]), sb = pick([50, 100]), ob = pick([0, 100, 150]);
      const nb = Math.max(0, br - (lb - sb) - ob);
      return { t: "num", q: `Bruttobedarf ${br} Stück, Lagerbestand ${lb} Stück, davon ${sb} Stück Sicherheitsbestand (darf nicht verplant werden), offene Bestellungen ${ob} Stück. Wie hoch ist der Nettobedarf?`, a: nb, unit: "Stück",
        sol: `Nettobedarf = was wirklich noch beschafft oder produziert werden muss.<br>Nettobedarf = Bruttobedarf − verfügbarer Lagerbestand − offene Bestellungen<br>1. Verfügbar im Lager: ${lb} − ${sb} (Sicherheitsbestand bleibt liegen) = ${lb - sb}<br>2. ${br} − ${lb - sb} − ${ob} = <b>${nb}</b>` };
    },
    programm() {
      for (;;) {
        const cap = pick([400, 600, 800, 1000]), d = [pick([30, 40, 50]), pick([20, 25, 60])], t = [pick([2, 4]), pick([1, 2, 5])], max = [pick([100, 150, 200]), pick([100, 200, 300])];
        const rel = d.map((x, i) => x / t[i]); if (rel[0] === rel[1]) continue;
        const ord = rel[0] > rel[1] ? [0, 1] : [1, 0];
        let rest = cap; const q = [0, 0];
        for (const i of ord) { q[i] = Math.min(max[i], Math.floor(rest / t[i])); rest -= q[i] * t[i]; }
        if (q[0] === max[0] && q[1] === max[1]) continue;
        const tot = q[0] * d[0] + q[1] * d[1];
        return { t: "num", q: `Maschinenkapazität ${cap} Stunden. Produkt X: DB ${eur(d[0])} je Stück, ${t[0]} h je Stück, absetzbar höchstens ${max[0]} Stück. Produkt Y: DB ${eur(d[1])}, ${t[1]} h, höchstens ${max[1]} Stück. Wie hoch ist der maximale Gesamtdeckungsbeitrag?`, a: tot, unit: "€",
          sol: `Ein Engpass, also nach relativem Deckungsbeitrag (DB je Maschinenstunde) einplanen.<br>1. X: ${d[0]} / ${t[0]} = ${num(rel[0])} €/h, Y: ${d[1]} / ${t[1]} = ${num(rel[1])} €/h → zuerst ${"XY"[ord[0]]}<br>2. ${"XY"[ord[0]]}: so viel wie absetzbar, höchstens Kapazität: ${q[ord[0]]} Stück, braucht ${q[ord[0]] * t[ord[0]]} h<br>3. Rest ${cap - q[ord[0]] * t[ord[0]]} h für ${"XY"[ord[1]]}: ${q[ord[1]]} Stück<br>4. DB: ${q[0]} · ${d[0]} + ${q[1]} · ${d[1]} = <b>${eur(tot)}</b>` };
      }
    },
    bcg() {
      const cases = [["hohes Marktwachstum", "hoher relativer Marktanteil", "Star", "Investieren, um die Position zu halten"], ["niedriges Marktwachstum", "hoher relativer Marktanteil", "Cash Cow", "Gewinne abschöpfen, wenig investieren"], ["hohes Marktwachstum", "niedriger relativer Marktanteil", "Question Mark", "Entscheiden: stark investieren oder aufgeben"], ["niedriges Marktwachstum", "niedriger relativer Marktanteil", "Poor Dog", "Meist zurückziehen (desinvestieren)"]];
      const [g, s, right, str] = pick(cases);
      return mc(`Ein Produkt hat ${g} und einen ${s}. In welches Feld der BCG-Matrix gehört es?`, [right, ...cases.map((c) => c[2]).filter((x) => x !== right)],
        `BCG-Portfolio: zwei Achsen, Marktwachstum (Attraktivität) und relativer Marktanteil (eigene Stärke).<table class="mini"><tr><td></td><td><b>Anteil hoch</b></td><td><b>Anteil niedrig</b></td></tr><tr><td><b>Wachstum hoch</b></td><td>Star</td><td>Question Mark</td></tr><tr><td><b>Wachstum niedrig</b></td><td>Cash Cow</td><td>Poor Dog</td></tr></table>Hier: <b>${right}</b>. Typische Strategie: ${str}.`);
    },
  };

  const andlerChart = U.chart({ xmax: 1000, ymax: 1000, xlabel: "Bestellmenge", ylabel: "Kosten", aria: "Bestellkosten fallen mit der Bestellmenge, Lagerkosten steigen, die Gesamtkosten haben ein Minimum bei der optimalen Bestellmenge", lines: [{ pts: Array.from({ length: 37 }, (_, k) => { const x = 100 + k * 25; return [x, 100000 / x]; }), cls: "s", label: "Bestellkosten", at: [700, 143], dx: -40, dy: -8 }, { pts: [[0, 0], [1000, 500]], cls: "k", label: "Lagerkosten", at: [900, 450], dx: -60, dy: 22 }, { pts: Array.from({ length: 37 }, (_, k) => { const x = 100 + k * 25; return [x, 100000 / x + x / 2]; }), cls: "d", label: "Gesamt", at: [950, 580], dx: -40, dy: -6 }], points: [{ x: 447, y: 447, label: "Optimum", xt: "x opt", yt: "" }] });
  const lzChart = U.chart({ xmax: 100, ymax: 100, xlabel: "Zeit", ylabel: "Umsatz", aria: "Produktlebenszyklus: Umsatzkurve steigt in Einführung und Wachstum, flacht in Reife ab und fällt in der Degeneration", lines: [{ pts: Array.from({ length: 41 }, (_, k) => { const t = k * 2.5; return [t, 90 * Math.exp(-((t - 55) ** 2) / (2 * 18 ** 2))]; }), cls: "d" }], vlines: [{ x: 20, tick: "" }, { x: 45, tick: "" }, { x: 70, tick: "" }], points: [{ x: 10, y: 8, label: "Einf.", guides: false }, { x: 30, y: 46, label: "Wachstum", guides: false }, { x: 52, y: 89, label: "Reife", guides: false }, { x: 80, y: 46, label: "Rückgang", guides: false }] });

  const units = [
    {
      id: "b1", title: "Leistungsprozess: Beschaffung, Produktion, Absatz", desc: "Lager und Bestellmenge, Produktionsfaktoren, Marketing-Mix, Organisation und Personal", exam: true,
      lessons: [
        L("b1-beschaffung", "Beschaffung und Lagerhaltung", [
          { h: "Aufgaben der Beschaffung", html: `<p>Die richtigen Güter in der richtigen Menge, Qualität und Zeit am richtigen Ort zu möglichst geringen Kosten bereitstellen.</p><p>Zielkonflikt: Ein großes Lager sichert die Produktion, bindet aber Kapital und kostet Platz.</p>` },
          { h: "Optimale Bestellmenge (Andler)", html: `<p class="ex">x<sub>opt</sub> = √(2 · Jahresbedarf · Bestellkosten je Bestellung / Lagerkosten je Stück und Jahr)</p>${andlerChart}<p>Im Optimum sind Bestellkosten und Lagerkosten gleich hoch. Annahmen: gleichmäßiger Verbrauch, feste Preise, keine Mengenrabatte.</p>` },
          { h: "Meldebestand und ABC-Analyse", html: `<p class="ex">Meldebestand = Tagesverbrauch · Lieferzeit + Sicherheitsbestand</p><p><b>ABC-Analyse:</b> Wenige A-Güter machen den Großteil des Einkaufswerts aus. Dort lohnt sich genaue Planung. Bei vielen billigen C-Gütern reichen einfache Verfahren.</p><p><b>Just-in-time:</b> Lieferung genau dann, wenn gebraucht. Spart Lager, macht aber abhängig von pünktlichen Lieferanten.</p>` },
        ], ["andler", "melde", "abc", "andler", "melde",
          mc("Was gilt im Optimum der Andler-Formel?", ["Bestellkosten und Lagerkosten sind gleich hoch", "Die Lagerkosten sind minimal", "Die Bestellmenge deckt den Jahresbedarf", "Bestellkosten sind doppelt so hoch wie Lagerkosten"], "Im Minimum der Gesamtkosten schneiden sich die fallende Bestellkostenkurve und die steigende Lagerkostengerade."),
          mc("Welcher Nachteil gehört typisch zu Just-in-time?", ["Hohe Abhängigkeit von pünktlichen Lieferanten", "Sehr hohe Lagerkosten", "Viel gebundenes Kapital im Lager", "Keine Abstimmung mit Lieferanten nötig"], "Ohne Puffer im Lager steht die Produktion still, wenn eine Lieferung ausfällt."),
        ]),
        L("b1-produktion", "Produktion und Produktionsfaktoren", [
          { h: "Produktionsfaktoren nach Gutenberg", html: `<table class="mini"><tr><td><b>Elementarfaktoren</b></td><td>ausführende (objektbezogene) Arbeit, Betriebsmittel (Maschinen, Gebäude), Werkstoffe (Rohstoffe, Teile)</td></tr><tr><td><b>Dispositiver Faktor</b></td><td>Leitung, Planung, Organisation, Kontrolle</td></tr></table><p>Die VWL zählt dagegen klassisch Arbeit, Boden und Kapital.</p>` },
          { h: "Fertigungstypen und Organisation", html: `<p><b>Nach Menge:</b> Einzelfertigung (Schiff), Serienfertigung (Autos in Varianten), Massenfertigung (Schrauben).</p><p><b>Nach Anordnung:</b> Werkstattfertigung (gleiche Maschinen zusammen, flexibel), Fließfertigung (Maschinen in Arbeitsfolge, schnell und billig bei großen Mengen), Gruppenfertigung (Mischform).</p>` },
          { h: "Kosten und Beschäftigung", html: `<p><b>Fixkosten</b> fallen unabhängig von der Menge an, <b>variable Kosten</b> steigen mit der Menge. Mit steigender Menge sinken die fixen Kosten je Stück (Fixkostendegression).</p>` },
        ], [
          multi("Welche gehören nach Gutenberg zu den Elementarfaktoren?", ["Ausführende Arbeit", "Betriebsmittel", "Werkstoffe", "Planung und Organisation", "Geschäfts- und Betriebsleitung"], [0, 1, 2], "Elementarfaktoren: <b>ausführende Arbeit, Betriebsmittel, Werkstoffe</b>.<br>Leitung, Planung und Organisation bilden den <b>dispositiven</b> Faktor."),
          mc("Ein Hersteller fertigt Tausende gleicher Schrauben am Band. Welche Kombination passt?", ["Massenfertigung in Fließfertigung", "Einzelfertigung in Werkstattfertigung", "Serienfertigung als Baustelle", "Einzelfertigung am Fließband"], "Riesige Mengen eines gleichen Produkts: Massenfertigung. Die Maschinen stehen in Reihenfolge der Arbeitsschritte: Fließfertigung."),
          { t: "multi", q: "Welche Aussagen zur Fixkostendegression stimmen?", opts: ["Mit steigender Menge sinken die Fixkosten je Stück", "Die gesamten Fixkosten sinken mit steigender Menge", "Sie ist ein Grund, warum Massenfertigung günstiger sein kann", "Die variablen Stückkosten sinken dabei ebenfalls", "Sie gilt nur, solange die Kapazität nicht erweitert werden muss"], a: [0, 2, 4], sol: "Die Fixkosten verteilen sich auf mehr Stück: <b>Stückfixkosten sinken</b>. Das stützt Massenfertigung, aber nur innerhalb der Kapazität (danach sprungfixe Kosten).<br>Die gesamten Fixkosten bleiben gleich, die variablen Stückkosten sind (bei linearem Verlauf) konstant." },
          "gozinto",
        ]),
        L("b1-absatz", "Absatz und Marketing-Mix", [
          { h: "Marketing-Mix (4 P)", html: `<table class="mini"><tr><td><b>Product</b></td><td>Produkt, Qualität, Marke, Verpackung, Service</td></tr><tr><td><b>Price</b></td><td>Preis, Rabatte, Zahlungsbedingungen</td></tr><tr><td><b>Place</b></td><td>Vertriebswege, Logistik (direkt, Handel, online)</td></tr><tr><td><b>Promotion</b></td><td>Werbung, Verkaufsförderung, PR, Social Media</td></tr></table><p>Die vier Instrumente müssen zusammenpassen: Ein Luxusprodukt passt nicht zu Discountpreis und Ramschwerbung.</p>` },
          { h: "Produktlebenszyklus", html: `${lzChart}<p>Einführung (hohe Kosten, wenig Umsatz) → Wachstum → Reife (höchster Umsatz, Konkurrenz) → Rückgang. Gewinne entstehen meist erst ab der Wachstumsphase.</p>` },
          { h: "Preisstrategien", html: `<p><b>Skimming</b> (Abschöpfung): hoher Einführungspreis, später senken (neue Smartphones).<br><b>Penetration</b>: niedriger Einführungspreis, um schnell Marktanteile zu gewinnen.</p>` },
        ], ["bcg", "bcg",
          mc("Ein Hersteller startet eine neue Spielkonsole mit hohem Preis und senkt ihn nach einem Jahr. Welche Strategie ist das?", ["Skimming (Abschöpfung)", "Penetration", "Kostenführerschaft", "Rabattstrategie"], "Erst die zahlungsbereiten Fans abschöpfen, dann mit niedrigerem Preis die breite Masse erreichen."),
          mc("Zu welchem „P“ gehört die Entscheidung, ein Produkt nur online zu verkaufen?", ["Place (Distribution)", "Product (Produkt)", "Promotion (Kommunikation)", "Price (Preis)"], "Es geht um den Vertriebsweg, also Place."),
          mc("In welcher Phase des Produktlebenszyklus ist der Umsatz am höchsten?", ["Reife", "Einführung", "Wachstum", "Rückgang"], "In der Reife ist der Markt gesättigt, der Umsatz erreicht seinen Höhepunkt, das Wachstum flacht ab."),
        ]),
        L("b1-organisation", "Organisation und Personal", [
          { h: "Aufbau- und Ablauforganisation", html: `<p><b>Aufbauorganisation:</b> Wer ist wofür zuständig? Stellen, Abteilungen, Hierarchie (Organigramm).<br><b>Ablauforganisation:</b> Wie laufen die Arbeiten zeitlich und räumlich ab? (Prozesse)</p>` },
          { h: "Leitungssysteme", html: `<table class="mini"><tr><td><b>Einliniensystem</b></td><td>jeder hat genau einen Vorgesetzten; klar, aber lange Dienstwege</td></tr><tr><td><b>Mehrliniensystem</b></td><td>mehrere fachliche Vorgesetzte; Fachwissen, aber Konflikte möglich</td></tr><tr><td><b>Stab-Linien-System</b></td><td>Stäbe beraten die Leitung, haben aber keine Weisungsbefugnis</td></tr><tr><td><b>Matrixorganisation</b></td><td>zwei Dimensionen gleichzeitig (z. B. Funktion und Produkt); flexibel, aber Kompetenzkonflikte</td></tr></table>` },
          { h: "Führungsstile", html: `<p><b>Autoritär:</b> Vorgesetzter entscheidet allein. Schnell, aber wenig Motivation.<br><b>Kooperativ:</b> Mitarbeiter werden beteiligt. Motivierend, aber Entscheidungen dauern länger.<br><b>Laissez-faire:</b> Mitarbeiter entscheiden weitgehend selbst.</p>` },
        ], [
          mc("Ein Mitarbeiter bekommt Weisungen vom Produktmanager und vom Leiter der Fertigung. Welche Organisationsform liegt vor?", ["Matrixorganisation", "Einliniensystem", "Stab-Linien-System", "Laissez-faire"], "Zwei Weisungslinien über Kreuz (Produkt und Funktion) sind typisch für die Matrix."),
          { t: "multi", q: "Welche Aussagen zu Stabsstellen stimmen?", opts: ["Sie beraten und unterstützen eine Instanz", "Sie haben gegenüber der Linie keine Weisungsbefugnis", "Der Produktionsleiter mit seinen Meistern ist ein typisches Beispiel", "Sie sind mehreren Vorgesetzten gleichzeitig unterstellt", "Sie leiten die Linie in ihrem Fachgebiet an"], a: [0, 1], sol: "Stabsstellen <b>beraten ohne Weisungsrecht</b> (z. B. Recht, Controlling).<br>Mehrere Vorgesetzte gibt es in der Matrixorganisation, Weisungen im Fachgebiet im Mehrliniensystem.<br>Falsch: Das ist eine Linieninstanz mit Weisungsrecht." },
          mc("Was regelt die Ablauforganisation?", ["Die zeitliche und räumliche Reihenfolge der Arbeitsschritte", "Die Gliederung in Stellen und Abteilungen", "Die Weisungsbeziehungen zwischen den Stellen", "Die Verteilung der Aufgaben auf Stellen"], "Aufbau = Struktur (Stellen, Hierarchie). Ablauf = Prozesse."),
        ]),
      ],
    },
    {
      id: "b2", title: "Investition, Finanzierung, Rechnungswesen", desc: "Investitionsrechnung, Finanzierungsarten, Leverage, Liquidität, Bilanzveränderungen, Kosten und Aufwand", exam: true,
      lessons: [
        L("b2-invest", "Investitionsrechnung", [
          { h: "Statische Verfahren", html: `<p>Rechnen mit Durchschnittswerten einer Periode, ohne Zinseszins:</p><ol><li><b>Kostenvergleich:</b> Welche Anlage ist billiger? (kritische Menge)</li><li><b>Gewinnvergleich:</b> Welche bringt mehr Gewinn?</li><li><b>Rentabilitätsvergleich:</b> Gewinn im Verhältnis zum eingesetzten Kapital</li><li><b>Amortisation:</b> Wann ist das Geld zurück? (Anschaffung / jährlicher Rückfluss)</li></ol>` },
          { h: "Dynamische Verfahren", html: `<p>Berücksichtigen, <b>wann</b> Zahlungen anfallen. Ein Euro heute ist mehr wert als ein Euro in drei Jahren.</p><p class="ex">Kapitalwert C₀ = −I₀ + Σ Einzahlungsüberschuss<sub>t</sub> / q<sup>t</sup></p><p>C₀ &gt; 0: Investition lohnt sich gegenüber der Anlage zum Kalkulationszins.</p><p>Der <b>interne Zinsfuß</b> ist der Zins, bei dem der Kapitalwert genau 0 ist.</p>` },
        ], ["kostVgl", "amort", "kapitalwert", "presentValue", "kapitalwert", "amort",
          mc("Welche Schwäche haben statische Investitionsrechnungen?", ["Sie berücksichtigen nicht, wann Zahlungen anfallen", "Sie rechnen mit Zinseszinsen und überschätzen Erträge", "Sie betrachten nur Einzahlungen, keine Auszahlungen", "Sie gelten nur für Investitionen mit gleicher Laufzeit"], "Sie rechnen mit Durchschnittswerten. Ob das Geld im 1. oder im 5. Jahr kommt, macht für sie keinen Unterschied."),
          mc("Der Kapitalwert einer Investition ist bei 6 % Kalkulationszins genau 0. Was ist dann richtig?", ["Der interne Zinsfuß beträgt 6 %", "Die Investition verliert Geld", "Die Amortisationszeit ist 0", "Der Zins ist zu niedrig gewählt"], "Definition des internen Zinsfußes: Zins, bei dem der Kapitalwert 0 ist."),
        ]),
        L("b2-finanz", "Finanzierung", [
          { h: "Finanzierungsarten", html: `<table class="mini"><tr><td></td><td><b>Eigenkapital</b></td><td><b>Fremdkapital</b></td></tr><tr><td><b>Außenfinanzierung</b></td><td>Einlagen, neue Aktien (Beteiligungsfinanzierung)</td><td>Kredite, Anleihen (Kreditfinanzierung)</td></tr><tr><td><b>Innenfinanzierung</b></td><td>einbehaltene Gewinne (Selbstfinanzierung)</td><td>Rückstellungen</td></tr></table><p>Auch Abschreibungen finanzieren, weil sie über die Preise verdient werden, aber nicht abfließen.</p>` },
          { h: "Kennzahlen", html: `<p class="ex">Eigenkapitalquote = EK / Gesamtkapital · 100<br>Verschuldungsgrad = FK / EK<br>Anlagendeckung I = EK / Anlagevermögen · 100</p><p><b>Goldene Bilanzregel:</b> Langfristiges Vermögen soll langfristig finanziert sein.</p><p><b>Liquidität 1./2./3. Grades:</b> flüssige Mittel (+ Forderungen) (+ Vorräte) im Verhältnis zu den kurzfristigen Verbindlichkeiten.</p>` },
          { h: "Leverage-Effekt", html: `<p class="ex">r<sub>EK</sub> = r<sub>GK</sub> + (r<sub>GK</sub> − i) · FK/EK</p><p>Mehr Fremdkapital erhöht die Eigenkapitalrendite, solange die Gesamtkapitalrendite über dem Fremdkapitalzins liegt. Sinkt die Rendite darunter, kehrt sich der Hebel um (Leverage-Risiko).</p>` },
        ], ["leverage", "liqui", "leverage", "liqui", "ekQuote",
          mc("Ein Unternehmen finanziert eine Investition aus einbehaltenen Gewinnen. Welche Finanzierungsart ist das?", ["Innenfinanzierung mit Eigenkapital (Selbstfinanzierung)", "Außenfinanzierung mit Eigenkapital (Beteiligung)", "Innenfinanzierung mit Fremdkapital (Rückstellungen)", "Außenfinanzierung mit Fremdkapital (Kredit)"], "Das Geld kommt aus dem Unternehmen selbst (innen) und gehört den Eigentümern (Eigenkapital)."),
          { t: "multi", q: "Welche Aussagen zur goldenen Bilanzregel stimmen?", opts: ["Langfristig gebundenes Vermögen soll langfristig finanziert sein", "Das Anlagevermögen soll durch Eigenkapital und langfristiges Fremdkapital gedeckt sein", "Das Umlaufvermögen soll vollständig mit Eigenkapital finanziert sein", "Sie ist eine Faustregel der Fristenkongruenz", "Sie schreibt eine Eigenkapitalquote von mindestens 50 % vor"], a: [0, 1, 3], sol: "Goldene Bilanzregel = <b>Fristenkongruenz</b>: Langfristiges Vermögen langfristig finanzieren (EK + langfristiges FK).<br>Für das Umlaufvermögen gibt es keine solche Eigenkapitalpflicht, und eine feste EK-Quote ist nicht Teil der Regel." },
        ]),
        L("b2-rewe", "Rechnungswesen: Bilanz, GuV und Begriffe", [
          { h: "Extern und intern", html: `<table class="mini"><tr><td><b>Externes Rechnungswesen</b></td><td>Buchführung, Bilanz, GuV; für Finanzamt, Banken, Eigentümer; gesetzlich geregelt (HGB)</td></tr><tr><td><b>Internes Rechnungswesen</b></td><td>Kosten- und Leistungsrechnung; für Entscheidungen im Betrieb; frei gestaltbar</td></tr></table>` },
          { h: "Bilanzveränderungen", html: `<ol><li><b>Aktivtausch:</b> zwei Aktivposten ändern sich gegenläufig (Maschine gegen Bank)</li><li><b>Passivtausch:</b> zwei Passivposten (Verbindlichkeit wird Darlehen)</li><li><b>Aktiv-Passiv-Mehrung:</b> beide Seiten steigen (Kauf auf Ziel)</li><li><b>Aktiv-Passiv-Minderung:</b> beide Seiten sinken (Rechnung bezahlen)</li></ol><p>Die <b>GuV</b> stellt Aufwendungen und Erträge gegenüber. Ergebnis: Jahresüberschuss oder -fehlbetrag.</p>` },
          { h: "Vier Begriffspaare", html: `<table class="mini"><tr><td>Auszahlung / Einzahlung</td><td>Bargeld und Bankguthaben ändern sich</td></tr><tr><td>Ausgabe / Einnahme</td><td>dazu Forderungen und Verbindlichkeiten</td></tr><tr><td>Aufwand / Ertrag</td><td>Werteverzehr bzw. Wertzuwachs in der GuV</td></tr><tr><td>Kosten / Leistung</td><td>nur betrieblich, ordentlich, periodengerecht</td></tr></table><p><b>Neutraler Aufwand</b> (Spenden, Brandschaden) ist kein Kostenbestandteil. <b>Zusatzkosten</b> (kalkulatorischer Unternehmerlohn) sind Kosten ohne Aufwand.</p>` },
        ], ["bilanzVer", "abgrenz", "bilanzVer", "abgrenz", "bilanzVer", "bilanzSeite", "buchung",
          mc("Wofür ist das interne Rechnungswesen vor allem gedacht?", ["Für Entscheidungen und Kontrolle im eigenen Betrieb", "Für das Finanzamt", "Für die Veröffentlichung im Bundesanzeiger", "Für die Berechnung der Umsatzsteuer"], "Die Kostenrechnung hilft beim Kalkulieren, Planen und Steuern. Sie ist nicht gesetzlich vorgeschrieben."),
        ]),
      ],
    },
    {
      id: "b3", title: "Kosten- und Leistungsrechnung (31031)", desc: "Kostenarten, -stellen, -träger, Kalkulation, Deckungsbeitragsrechnung, Plan- und Prozesskostenrechnung", exam: true,
      lessons: [
        L("b3-grund", "Kostenarten, Kostenstellen, Kostenträger", [
          { h: "Der Aufbau", html: `<ol><li><b>Kostenartenrechnung:</b> Welche Kosten sind entstanden? (Material, Löhne, Abschreibungen …)</li><li><b>Kostenstellenrechnung:</b> Wo sind sie entstanden? (Material, Fertigung, Verwaltung, Vertrieb)</li><li><b>Kostenträgerrechnung:</b> Wofür sind sie entstanden? (welches Produkt, welcher Auftrag)</li></ol>` },
          { h: "Einzel- und Gemeinkosten", html: `<p><b>Einzelkosten</b> lassen sich einem Produkt direkt zurechnen (Material, Fertigungslohn).<br><b>Gemeinkosten</b> fallen für mehrere Produkte gemeinsam an (Miete, Strom, Verwaltung) und werden über Schlüssel verteilt.</p><p>Nicht verwechseln: Einzel/Gemein fragt nach der <b>Zurechenbarkeit</b>, fix/variabel nach der <b>Abhängigkeit von der Menge</b>.</p>` },
          { h: "Betriebsabrechnungsbogen (BAB)", html: `<p>Tabelle, die Gemeinkosten mit Verteilungsschlüsseln (Fläche, Köpfe, kWh) auf die Kostenstellen verteilt. Hilfskostenstellen (z. B. Kantine) werden auf die Hauptkostenstellen umgelegt.</p><p class="ex">Zuschlagssatz = Gemeinkosten der Stelle / Zuschlagsbasis · 100</p>` },
        ], ["bab", "bab", "abgrenz",
          mc("Die Miete für eine Fabrikhalle, in der drei Produkte hergestellt werden, ist …", ["Gemeinkosten und Fixkosten", "Einzelkosten und variable Kosten", "Einzelkosten und Fixkosten", "Gemeinkosten und variable Kosten"], "Nicht einem Produkt direkt zurechenbar (Gemeinkosten) und unabhängig von der Menge (fix)."),
          mc("Welche Frage beantwortet die Kostenstellenrechnung?", ["Wo sind die Kosten entstanden?", "Welche Kosten sind entstanden?", "Wofür sind die Kosten entstanden?", "Wann wurde bezahlt?"], "Art = welche, Stelle = wo, Träger = wofür."),
        ]),
        L("b3-kalk", "Kalkulation", [
          { h: "Verfahren", html: `<table class="mini"><tr><td><b>Divisionskalkulation</b></td><td>ein einheitliches Produkt: Kosten / Menge</td></tr><tr><td><b>Äquivalenzziffern</b></td><td>ähnliche Sorten mit festen Kostenverhältnissen</td></tr><tr><td><b>Zuschlagskalkulation</b></td><td>viele verschiedene Produkte: Einzelkosten + prozentuale Gemeinkostenzuschläge</td></tr></table>` },
          { h: "Schema der Zuschlagskalkulation", html: `<p class="ex">Materialeinzelkosten + MGK = Materialkosten<br>Fertigungslöhne + FGK (+ Sondereinzelkosten) = Fertigungskosten<br>Materialkosten + Fertigungskosten = <b>Herstellkosten</b><br>+ Verwaltungs-GK + Vertriebs-GK (+ SEK Vertrieb) = <b>Selbstkosten</b></p><p>Für den Angebotspreis kommen noch Gewinnzuschlag, Rabatte und Skonto dazu.</p>` },
        ], ["zuschlag", "division", "aequiv", "zuschlag", "aequiv", "zuschlag"]),
        L("b3-db", "Deckungsbeitragsrechnung und Entscheidungen", [
          { h: "Teilkostenrechnung", html: `<p>Die Vollkostenrechnung verteilt alle Kosten auf die Produkte. Das führt bei Entscheidungen leicht in die Irre, weil Fixkosten kurzfristig nicht wegfallen.</p><p class="ex">Deckungsbeitrag = Erlös − variable Kosten</p><p>Der DB deckt erst die Fixkosten, danach entsteht Gewinn.</p>` },
          { h: "Typische Entscheidungen", html: `<ol><li><b>Zusatzauftrag:</b> annehmen, wenn Preis &gt; variable Stückkosten (bei freier Kapazität)</li><li><b>Engpass:</b> nach relativem DB (DB je Engpasseinheit) einplanen</li><li><b>Make-or-buy:</b> nur entscheidungsrelevante Kosten vergleichen</li><li><b>Produkt streichen?</b> Nur wenn sein DB negativ ist; die Fixkosten bleiben sonst einfach bei den anderen</li></ol>` },
        ], ["engpass", "pug", "makeBuy", "programm", "db", "breakEven", "engpass", "makeBuy",
          mc("Ein Produkt hat nach Vollkostenrechnung einen Verlust, aber einen positiven Deckungsbeitrag. Was gilt kurzfristig?", ["Weiter produzieren, denn es trägt zur Deckung der Fixkosten bei", "Streichen, denn es verursacht nach Vollkosten einen Verlust", "Weiter produzieren, aber nur, wenn es Gewinn nach Vollkosten macht", "Streichen, denn die Fixkosten fallen dann ebenfalls weg"], "Fällt das Produkt weg, bleiben die Fixkosten trotzdem. Dann fehlt sein Deckungsbeitrag und das Gesamtergebnis wird schlechter."),
        ]),
        L("b3-plan", "Plankosten- und Prozesskostenrechnung", [
          { h: "Flexible Plankostenrechnung", html: `<p>Kosten werden vorab geplant und mit den Istkosten verglichen. Damit man Abweichungen richtig deutet, rechnet man mit der Istmenge:</p><p class="ex">Sollkosten = Fixkosten + variable Plankosten je Stück · Istmenge<br>Verrechnete Plankosten = Plankostensatz · Istmenge<br>Verbrauchsabweichung = Istkosten − Sollkosten<br>Beschäftigungsabweichung = Sollkosten − verrechnete Plankosten</p><p>Die Verbrauchsabweichung zeigt, ob wirtschaftlich gearbeitet wurde. Die Beschäftigungsabweichung entsteht, weil Fixkosten bei anderer Menge falsch verrechnet werden.</p>` },
          { h: "Prozesskostenrechnung", html: `<p>Gemeinkosten in Verwaltung, Einkauf und Logistik nicht pauschal in Prozent verteilen, sondern über <b>Kostentreiber</b> (Anzahl Bestellungen, Rüstvorgänge, Varianten).</p><p class="ex">Prozesskostensatz = Prozesskosten / Prozessmenge</p><p>So zeigt sich, dass Sonderanfertigungen und kleine Aufträge oft teurer sind als gedacht.</p>` },
        ], ["plankost", "plankost", "prozess", "plankost", "prozess",
          mc("Die Istbeschäftigung liegt unter der Planbeschäftigung, sonst lief alles nach Plan. Welche Abweichung entsteht?", ["Eine Beschäftigungsabweichung (zu wenig Fixkosten verrechnet)", "Eine Verbrauchsabweichung (zu viel Material verbraucht)", "Eine Preisabweichung (höhere Einkaufspreise)", "Eine Beschäftigungsabweichung (zu viele Fixkosten verrechnet)"], "Die Fixkosten wurden für die Planmenge kalkuliert. Bei weniger Stück wird nur ein Teil davon verrechnet, der Rest sind Leerkosten."),
        ]),
      ],
    },
    {
      id: "b4", title: "Produktion, Logistik und Marketing (31031)", desc: "Programmplanung, Materialbedarf, Losgrößen, Transport, Marketinginstrumente", exam: true,
      lessons: [
        L("b4-planung", "Produktionsplanung und Materialbedarf", [
          { h: "Planungsebenen", html: `<ol><li><b>Produktionsprogrammplanung:</b> Was und wie viel wird produziert? (oft lineare Optimierung mit Engpässen)</li><li><b>Materialbedarfsermittlung:</b> Welche Teile braucht man dafür? (Stücklisten, Gozinto-Graph)</li><li><b>Losgrößenplanung:</b> Wie viel wird auf einmal gefertigt? (Rüstkosten gegen Lagerkosten, gleiche Idee wie Andler)</li><li><b>Ablauf- und Transportplanung:</b> Wann, wo, auf welchem Weg?</li></ol>` },
          { h: "Brutto- und Nettobedarf", html: `<p class="ex">Bruttobedarf: aus Stückliste und Produktionsprogramm<br>Nettobedarf = Bruttobedarf − verfügbarer Lagerbestand − offene Bestellungen</p><p>Verfügbar ist der Lagerbestand ohne Sicherheitsbestand und ohne schon reservierte Teile.</p>` },
          { h: "Transportplanung", html: `<p>Mehrere Lager beliefern mehrere Kunden. Gesucht: Welche Menge fährt von wo nach wo, damit alle beliefert werden und die Transportkosten minimal sind? Das ist ein Spezialfall der linearen Optimierung (Transportproblem). Startlösungen liefern z. B. die Nordwesteckenregel oder die Vogelsche Approximationsmethode, verbessert wird danach schrittweise.</p>` },
        ], ["gozinto", "nettoBedarf", "programm", "gozinto", "nettoBedarf", "andler", "amLP",
          mc("Was ist bei der Losgrößenplanung der Zielkonflikt?", ["Rüstkosten (wenige große Lose) gegen Lagerkosten (viele kleine Lose)", "Rüstkosten (viele kleine Lose) gegen Lagerkosten (wenige große Lose)", "Materialkosten gegen Lohnkosten je Los", "Lieferzeit gegen Qualität der einzelnen Lose"], "Jedes Umrüsten kostet. Große Lose sparen Rüstkosten, füllen aber das Lager."),
        ]),
        L("b4-marketing", "Marketing", [
          { h: "Was ist Marketing?", html: `<p>Marketing ist mehr als Werbung: Das ganze Unternehmen wird auf die Bedürfnisse des Marktes ausgerichtet. Der <b>prozessorientierte Ansatz</b> sieht Marketing als Kreislauf: Analyse → Ziele → Strategie → Instrumente (4 P) → Kontrolle.</p>` },
          { h: "Marktforschung und Segmentierung", html: `<p><b>Primärforschung:</b> eigene Erhebung (Umfrage, Test).<br><b>Sekundärforschung:</b> vorhandene Daten (Statistiken, Studien).</p><p><b>Segmentierung:</b> den Markt in Gruppen mit ähnlichen Bedürfnissen teilen und gezielt ansprechen.</p>` },
          { h: "Entscheidungen bei den Instrumenten", html: `<table class="mini"><tr><td><b>Produkt</b></td><td>Innovation, Variation, Elimination, Programmbreite und -tiefe</td></tr><tr><td><b>Preis</b></td><td>kosten-, nachfrage- oder konkurrenzorientiert; Preisdifferenzierung</td></tr><tr><td><b>Distribution</b></td><td>direkt oder indirekt, Anzahl der Absatzstufen</td></tr><tr><td><b>Kommunikation</b></td><td>Werbeziele, Budget, Medien, Erfolgskontrolle</td></tr></table>` },
        ], ["bcg",
          mc("Ein Kino verlangt montags weniger als am Wochenende. Wie heißt das?", ["Zeitliche Preisdifferenzierung", "Penetrationsstrategie", "Kostenorientierte Preisbildung", "Produktelimination"], "Gleiches Produkt, unterschiedlicher Preis je nach Zeitpunkt."),
          mc("Eine Firma wertet die Statistiken des Statistischen Bundesamts aus. Welche Marktforschung ist das?", ["Sekundärforschung", "Primärforschung", "Panelforschung", "Testmarkt"], "Die Daten gibt es schon, sie wurden für einen anderen Zweck erhoben."),
          mc("Ein Hersteller verkauft über den eigenen Onlineshop direkt an Endkunden. Welche Distribution ist das?", ["Direkter Absatz", "Indirekter Absatz über den Großhandel", "Indirekter Absatz über den Einzelhandel", "Franchising"], "Keine Zwischenhändler, also direkter Absatz."),
          multi("Welche Elemente gehören zum klassischen Marketing-Mix (4 P)?", ["Produktpolitik", "Preispolitik", "Distributionspolitik", "Kommunikationspolitik", "Personalpolitik (People)"], [0, 1, 2, 3], "Die klassischen 4 P: <b>Product, Price, Place, Promotion</b>.<br>„People“ gehört zum erweiterten Dienstleistungs-Mix (7 P), nicht zu den klassischen 4 P."),
        ]),
      ],
    },
  ];

  window.CW_AREAS.push({ id: "bwl", title: "BWL vertieft und Rechnungswesen", short: "BWL+", icon: "calc", desc: "31001 (BWL-Teil) und 31031: Leistungsprozess, Investition, Finanzierung, Kostenrechnung, Produktion, Marketing", units, gen: G });
})();
