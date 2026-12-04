// Codewerk – Bereich IT-Sicherheit und Kryptographie
// Für 63017 (Teil „Sicherheit im Internet I“: Bedrohungen, sicher surfen, sichere E-Mail, entfernte Rechner)
// und 65002 (Überblick über Grundprinzipien der Kryptographie). Themen nach den öffentlichen Modulbeschreibungen.
(function () {
  const { R, pick, shuffle } = window.U;
  const mc = (q, opts, sol) => ({ t: "mc", q, opts, a: 0, sol });
  const multi = (q, opts, a, sol) => ({ t: "multi", q, opts, a, sol });
  const mcU = (q, right, wrongs, sol) => { const opts = [right]; for (const w of wrongs) if (!opts.includes(w)) opts.push(w); return { t: "mc", q, a: 0, opts, sol }; };
  const L = (id, title, learn, ex) => ({ id, title, topic: id, learn, ex });
  const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const caesar = (w, k) => w.split("").map((c) => A[(A.indexOf(c) + k + 26) % 26]).join("");
  const modpow = (b, e, n) => { let r = 1; b %= n; while (e > 0) { if (e & 1) r = (r * b) % n; b = (b * b) % n; e >>= 1; } return r; };
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const WORDS = ["LAGER", "PUMPE", "HAGEN", "DATEN", "KLAUSUR", "SCHICHT", "ODENWALD", "SERVER", "TABELLE", "MODUL"];

  const G = {
    secCaesar() {
      const w = pick(WORDS), k = R(1, 25), enc = caesar(w, k), dir = R(0, 1);
      if (dir === 0) return mcU(`Verschlüssle <b>${w}</b> mit der Caesar-Verschiebung um ${k}.`, enc, [caesar(w, k + 1), caesar(w, k - 1), caesar(w, -k)],
        `Jeden Buchstaben ${k} Stellen weiter im Alphabet (nach Z wieder A): ${w} → <b>${enc}</b>`);
      return mcU(`Der Geheimtext <b>${enc}</b> wurde mit Caesar um ${k} verschoben. Wie lautet der Klartext?`, w, [caesar(enc, k), caesar(w, 1), caesar(w, -1)],
        `Zum Entschlüsseln ${k} Stellen zurück: ${enc} → <b>${w}</b>`);
    },
    secKeys() {
      const n = pick([10, 20, 50, 100, 200]);
      const sym = (n * (n - 1)) / 2;
      return R(0, 1)
        ? { t: "num", q: `${n} Personen sollen paarweise vertraulich kommunizieren, mit <b>symmetrischer</b> Verschlüsselung. Wie viele Schlüssel braucht man?`, a: sym, sol: `Jedes Paar braucht einen eigenen geheimen Schlüssel: n(n − 1)/2 = ${n}·${n - 1}/2 = <b>${sym}</b>. Genau dieses Problem löst die asymmetrische Verschlüsselung.` }
        : { t: "num", q: `${n} Personen nutzen <b>asymmetrische</b> Verschlüsselung (jeder hat ein eigenes Schlüsselpaar). Wie viele Schlüssel gibt es insgesamt?`, a: 2 * n, sol: `Jede Person hat einen öffentlichen und einen privaten Schlüssel: 2 · ${n} = <b>${2 * n}</b>. Symmetrisch wären es ${sym}.` };
    },
    secBrute() {
      const b = pick([8, 16, 32, 40, 56]);
      return { t: "num", q: `Ein Schlüssel hat ${b} Bit. Wie viele mögliche Schlüssel muss ein Angreifer im schlimmsten Fall durchprobieren? <span class="muted small">(als Zweierpotenz: gib den Exponenten an)</span>`, a: b,
        sol: `2<sup>${b}</sup> Schlüssel. Jedes zusätzliche Bit verdoppelt den Aufwand. Heute gelten bei symmetrischen Verfahren 128 Bit und mehr als sicher.` };
    },
    secRsa() {
      const P = [[3, 11], [5, 11], [3, 17], [5, 13], [7, 11], [11, 13]];
      for (;;) {
        const [p, q] = pick(P), n = p * q, phi = (p - 1) * (q - 1), e = pick([3, 5, 7, 11, 13, 17]);
        if (e >= phi || gcd(e, phi) !== 1) continue;
        const m = R(2, n - 1), c = modpow(m, e, n), kind = R(0, 2);
        if (kind === 0) return { t: "num", q: `RSA mit p = ${p} und q = ${q}. Berechne n und φ(n). Gib <b>φ(n)</b> an.`, a: phi, sol: `n = p · q = ${n}<br>φ(n) = (p − 1)(q − 1) = ${p - 1} · ${q - 1} = <b>${phi}</b>` };
        if (kind === 1) return { t: "num", q: `RSA mit p = ${p}, q = ${q}: Wie groß ist der Modul n?`, a: n, sol: `n = p · q = ${p} · ${q} = <b>${n}</b>. Sicher wird RSA erst mit sehr großen Primzahlen (Tausende Bit).` };
        return { t: "num", q: `RSA: öffentlicher Schlüssel (e, n) = (${e}, ${n}). Verschlüssle die Nachricht m = ${m}, also c = m<sup>e</sup> mod n.`, a: c,
          sol: `c = ${m}<sup>${e}</sup> mod ${n} = <b>${c}</b><br>Tipp: schrittweise rechnen und nach jedem Schritt mod ${n} nehmen, damit die Zahlen klein bleiben.` };
      }
    },
    secMod() {
      const a = R(20, 300), n = R(5, 26);
      return { t: "num", q: `Berechne ${a} mod ${n}.`, a: a % n, sol: `${a} = ${Math.floor(a / n)} · ${n} + <b>${a % n}</b>. „mod“ ist der Rest der Division, in C# der Operator %.` };
    },
    secPwd() {
      const sets = [["nur Kleinbuchstaben", 26], ["Klein- und Großbuchstaben", 52], ["Buchstaben und Ziffern", 62]];
      const [name, z] = pick(sets), len = R(4, 6);
      return { t: "num", q: `Wie viele mögliche Passwörter mit genau ${len} Zeichen gibt es aus ${z} Zeichen (${name})? <span class="muted small">(als Zahl)</span>`, a: z ** len,
        sol: `${z}<sup>${len}</sup> = ${(z ** len).toLocaleString("de-DE")}. Länge zählt mehr als Sonderzeichen: Jedes zusätzliche Zeichen multipliziert mit ${z}.` };
    },
  };

  const units = [
    {
      id: "s1", title: "Bedrohungen und Schutzziele", desc: "Schutzziele, Schadsoftware, Angriffe, Passwörter", exam: true,
      lessons: [
        L("s1-ziele", "Schutzziele der IT-Sicherheit", [
          { h: "Die Schutzziele", html: `<p><b>Vertraulichkeit:</b> Nur Berechtigte können Daten lesen.<br><b>Integrität:</b> Daten sind unverändert und korrekt.<br><b>Verfügbarkeit:</b> Systeme und Daten sind nutzbar, wenn man sie braucht.<br><b>Authentizität:</b> Der Absender ist wirklich der, der er vorgibt zu sein.</p><p>Oft kommt <b>Verbindlichkeit</b> (Nichtabstreitbarkeit) dazu: Man kann später nicht leugnen, etwas gesendet zu haben.</p>` },
        ], [
          mc("Ein Angreifer ändert unbemerkt den Betrag in einer Überweisung. Welches Schutzziel ist verletzt?", ["Integrität", "Vertraulichkeit", "Verfügbarkeit", "Anonymität"], "Die Daten wurden verfälscht."),
          mc("Ein Onlineshop ist durch eine Überlastungsattacke stundenlang nicht erreichbar. Welches Schutzziel?", ["Verfügbarkeit", "Integrität", "Vertraulichkeit", "Authentizität"], "Das nennt man Denial of Service (DoS)."),
          mc("Eine Mail stammt angeblich von deiner Bank, kommt aber von Betrügern. Welches Schutzziel ist verletzt?", ["Authentizität", "Verfügbarkeit", "Integrität", "Keines"], "Der Absender ist nicht echt."),
          mc("Was bedeutet Verbindlichkeit (Nichtabstreitbarkeit)?", ["Der Absender kann später nicht leugnen, die Nachricht geschickt zu haben", "Die Nachricht kann unterwegs von niemandem gelesen werden", "Die Nachricht ist unterwegs nicht verändert worden", "Der Empfänger bestätigt den Eingang der Nachricht"], "Erreicht wird das z. B. mit digitalen Signaturen."),
          mc("Fremde lesen deine unverschlüsselten Mails im offenen WLAN mit. Welches Schutzziel?", ["Vertraulichkeit", "Verfügbarkeit", "Integrität", "Verbindlichkeit"], "Unbefugte erhalten Einblick."),
        ]),
        L("s1-malware", "Schadsoftware und Angriffe", [
          { h: "Schadsoftware", html: `<p><b>Virus:</b> hängt sich an Programme oder Dateien und verbreitet sich, wenn diese ausgeführt werden.<br><b>Wurm:</b> verbreitet sich selbstständig über das Netz, ohne Wirtsdatei.<br><b>Trojaner:</b> tarnt sich als nützliches Programm und öffnet heimlich eine Hintertür.<br><b>Ransomware:</b> verschlüsselt Daten und erpresst Lösegeld.</p>` },
          { h: "Angriffe auf Menschen", html: `<p><b>Phishing:</b> gefälschte Mails oder Seiten, um Zugangsdaten zu stehlen.<br><b>Social Engineering:</b> Manipulation von Menschen, z. B. falscher IT-Support am Telefon.</p><p>Schutz: Updates, Backups, Virenschutz, Misstrauen bei Druck und Links, Zwei-Faktor-Anmeldung.</p>` },
        ], [
          { t: "multi", q: "Welche Aussagen zu Schadsoftware stimmen?", opts: ["Ein Wurm verbreitet sich selbstständig über Netzwerke", "Ein Virus hängt sich an Dateien oder Programme", "Ein Trojaner tarnt sich als nützliches Programm", "Ransomware verschlüsselt Daten und verlangt Lösegeld", "Ein Wurm braucht immer eine Wirtsdatei, um sich zu verbreiten"], a: [0, 1, 2, 3], sol: "Wurm: verbreitet sich <b>selbst</b>; Virus: braucht einen <b>Wirt</b>; Trojaner: <b>Tarnung</b>; Ransomware: <b>Erpressung</b>.<br>Gerade ohne Wirtsdatei unterscheidet sich der Wurm vom Virus." },
          mc("Ein „Gratis-Taschenrechner“ schickt heimlich deine Daten an Fremde. Was ist das?", ["Ein Trojaner", "Ein Wurm", "Ein Firewall", "Ein Backup"], "Tarnung als nützliches Programm ist typisch für Trojaner."),
          mc("Was schützt am besten gegen Datenverlust durch Ransomware?", ["Regelmäßige Backups, die nicht ständig mit dem Rechner verbunden sind", "Eine Synchronisation aller Dateien in einen Cloud-Ordner", "Ein aktueller Virenscanner mit Echtzeitschutz", "Eine Spiegelung der Festplatte (RAID 1) im Rechner"], "Ein verbundenes Backup kann mitverschlüsselt werden."),
          mc("Ein Anrufer gibt sich als IT-Support aus und fragt nach deinem Passwort. Was ist das?", ["Social Engineering", "Ein Wurm", "Ein Update", "Verschlüsselung"], "Seriöser Support fragt nie nach deinem Passwort."),
          multi("Welche Maßnahmen schützen deinen Rechner wirksam vor Schadsoftware?", ["Updates zeitnah einspielen", "Programme nur aus vertrauenswürdigen Quellen installieren", "Im Alltag mit einem Administratorkonto arbeiten, um Warnungen zu sehen", "Makros in Office-Dateien aus unbekannten Quellen deaktiviert lassen", "Ein VPN nutzen, das Schadsoftware zuverlässig blockiert"], [0, 1, 3], "Wirksam: <b>Updates</b>, <b>vertrauenswürdige Quellen</b>, <b>Makros aus</b>.<br>Ein Admin-Konto im Alltag erhöht den Schaden, wenn etwas durchkommt. Ein VPN verschlüsselt die Verbindung, blockiert aber keine Schadsoftware."),
        ]),
        L("s1-passwort", "Passwörter und Anmeldung", [
          { h: "Starke Passwörter", html: `<p>Die Anzahl möglicher Passwörter ist Zeichenvorrat<sup>Länge</sup>. <b>Länge</b> bringt am meisten. Ein langer Satz aus mehreren Wörtern ist stark und merkbar.</p><p>Für jedes Konto ein eigenes Passwort, am besten mit einem <b>Passwortmanager</b>.</p>` },
          { h: "Mehr als ein Faktor", html: `<p>Faktoren: etwas, das man <b>weiß</b> (Passwort), <b>hat</b> (Handy, Schlüssel) oder <b>ist</b> (Fingerabdruck). Zwei-Faktor-Anmeldung kombiniert zwei davon.</p><p>Gute Systeme speichern Passwörter nicht im Klartext, sondern nur als <b>Hashwert</b> (mit Salt).</p>` },
        ], ["secPwd", "secPwd", "secPwd",
          mc("Was erhöht die Sicherheit eines Passworts am stärksten?", ["Mehr Länge", "Ein Ausrufezeichen am Ende", "Den eigenen Namen", "Das Geburtsjahr"], "Jedes zusätzliche Zeichen vervielfacht die Möglichkeiten."),
          mc("Wie sollte ein Server Passwörter speichern?", ["Als Hashwert mit Salt", "Im Klartext", "In einer Excel-Datei", "Rückwärts geschrieben"], "So erfährt ein Angreifer bei einem Datenleck nicht direkt die Passwörter."),
        ]),
      ],
    },
    {
      id: "s2", title: "Kryptographie", desc: "Symmetrisch, asymmetrisch, RSA, Hashfunktionen, Signaturen (65002, 63017)", exam: true,
      lessons: [
        L("s2-sym", "Symmetrische Verschlüsselung", [
          { h: "Ein Schlüssel für beide", html: `<p>Sender und Empfänger nutzen <b>denselben geheimen Schlüssel</b>. Ältestes Beispiel: die <b>Caesar-Verschlüsselung</b> (Buchstaben um k Stellen verschieben). Sie ist unsicher: Es gibt nur 25 Schlüssel.</p><p>Heute: <b>AES</b> mit 128 oder 256 Bit. Symmetrische Verfahren sind schnell.</p>` },
          { h: "Das Schlüsselproblem", html: `<p>Wie kommt der Schlüssel sicher zum Empfänger? Und bei n Personen braucht jedes Paar einen eigenen Schlüssel: n(n − 1)/2 Stück.</p>` },
        ], ["secCaesar", "secCaesar", "secBrute", "secKeys", "secCaesar",
          mc("Warum ist die Caesar-Verschlüsselung unsicher?", ["Es gibt nur 25 sinnvolle Schlüssel, man kann alle durchprobieren", "Der Algorithmus ist öffentlich bekannt", "Sie verschlüsselt nur Buchstaben, keine Zahlen", "Der Schlüssel muss vorher übertragen werden"], "Brute Force: alle Schlüssel testen dauert Sekunden."),
          mc("Was ist das Hauptproblem symmetrischer Verfahren?", ["Der geheime Schlüssel muss sicher ausgetauscht werden", "Sie sind deutlich langsamer als asymmetrische Verfahren", "Sie können nur kurze Nachrichten verschlüsseln", "Der öffentliche Schlüssel muss geheim bleiben"], "Dieses Schlüsselverteilungsproblem löst die asymmetrische Kryptographie."),
        ]),
        L("s2-asym", "Asymmetrische Verschlüsselung und RSA", [
          { h: "Zwei Schlüssel", html: `<p>Jeder hat ein <b>Schlüsselpaar</b>: einen <b>öffentlichen</b> Schlüssel (darf jeder kennen) und einen <b>privaten</b> (bleibt geheim).</p><p>Verschlüsseln mit dem öffentlichen Schlüssel des Empfängers → nur dessen privater Schlüssel kann entschlüsseln. Wie ein Briefkasten: Jeder kann einwerfen, nur der Besitzer kann öffnen.</p>` },
          { h: "RSA im Kleinen", html: `<p>1. Zwei Primzahlen p, q wählen, n = p · q<br>2. φ(n) = (p − 1)(q − 1)<br>3. e teilerfremd zu φ(n) wählen, d mit e · d ≡ 1 (mod φ(n)) bestimmen<br>4. Öffentlich: (e, n), privat: d</p><p>Verschlüsseln: c = m<sup>e</sup> mod n. Entschlüsseln: m = c<sup>d</sup> mod n.</p><p>Sicher, weil es extrem schwer ist, eine riesige Zahl n wieder in p und q zu zerlegen. In der Praxis verschlüsselt man mit RSA meist nur einen symmetrischen Schlüssel (<b>hybrides Verfahren</b>).</p>` },
        ], ["secRsa", "secRsa", "secMod", "secKeys", "secRsa",
          mc("Mit welchem Schlüssel verschlüsselst du eine Nachricht an Anna (asymmetrisch)?", ["Mit Annas öffentlichem Schlüssel", "Mit Annas privatem Schlüssel", "Mit deinem privaten Schlüssel", "Mit gar keinem"], "Nur Annas privater Schlüssel kann das dann entschlüsseln."),
          { t: "multi", q: "Welche Aussagen zu RSA stimmen?", opts: ["Die Sicherheit beruht darauf, dass große Zahlen schwer in Primfaktoren zu zerlegen sind", "RSA ist ein asymmetrisches Verfahren", "RSA ist schneller als AES und eignet sich daher für große Datenmengen", "Mit dem öffentlichen Schlüssel verschlüsselt man Nachrichten an den Besitzer", "Der private Schlüssel wird an Kommunikationspartner verschickt"], a: [0, 1, 3], sol: "RSA: <b>asymmetrisch</b>, Sicherheit aus der <b>Faktorisierung</b>, Verschlüsseln mit dem öffentlichen Schlüssel des Empfängers.<br>RSA ist deutlich langsamer als AES (darum hybride Verfahren), und der private Schlüssel bleibt geheim." },
          mc("Warum verschlüsselt man große Daten nicht direkt mit RSA?", ["RSA ist langsam, darum verschlüsselt man damit nur einen symmetrischen Schlüssel", "RSA kann nur Nachrichten verschlüsseln, die kürzer als der Schlüssel sind, und ist sonst unsicher", "RSA-Schlüssel laufen nach einer Datenmenge ab und müssen neu erzeugt werden", "RSA verschlüsselt jeden Block gleich, deshalb sieht man Muster in großen Daten"], "So kombiniert man die Vorteile beider Verfahren, z. B. bei HTTPS."),
        ]),
        L("s2-hash", "Hashfunktionen und Signaturen", [
          { h: "Hashfunktionen", html: `<p>Eine kryptographische <b>Hashfunktion</b> (z. B. SHA-256) macht aus beliebigen Daten einen kurzen Fingerabdruck fester Länge.</p><ul><li>Kleine Änderung → völlig anderer Hash</li><li>Aus dem Hash lässt sich die Eingabe praktisch nicht zurückrechnen</li><li>Zwei Eingaben mit gleichem Hash zu finden ist praktisch unmöglich</li></ul>` },
          { h: "Digitale Signatur und Zertifikate", html: `<p><b>Signieren:</b> Hash der Nachricht mit dem eigenen <b>privaten</b> Schlüssel verschlüsseln. <b>Prüfen:</b> mit dem <b>öffentlichen</b> Schlüssel des Absenders. Das sichert Integrität und Authentizität.</p><p><b>Zertifikate</b> bestätigen, dass ein öffentlicher Schlüssel wirklich zu einer Person oder Website gehört. Ausgestellt von einer Zertifizierungsstelle (CA).</p>` },
        ], [
          mc("Mit welchem Schlüssel erstellt man eine digitale Signatur?", ["Mit dem eigenen privaten Schlüssel", "Mit dem öffentlichen Schlüssel des Empfängers", "Mit einem Passwort", "Ohne Schlüssel"], "Prüfen kann dann jeder mit deinem öffentlichen Schlüssel."),
          mc("Ein Zeichen in einer Datei ändert sich. Was passiert mit ihrem SHA-256-Hash?", ["Er ändert sich völlig", "Er ändert sich an einer Stelle", "Er bleibt gleich", "Er wird länger"], "Diese Eigenschaft macht Hashes zum Integritätsnachweis."),
          mc("Wozu dient ein Zertifikat?", ["Es bestätigt, dass ein öffentlicher Schlüssel zu einer Person oder Website gehört", "Es enthält den privaten Schlüssel einer Website in geschützter Form", "Es bestätigt, dass eine Website frei von Schadsoftware ist", "Es verschlüsselt die Verbindung, solange es gültig ist"], "Ohne Zertifikat könnte ein Angreifer seinen eigenen Schlüssel unterschieben."),
          mc("Welche Schutzziele sichert eine digitale Signatur?", ["Integrität und Authentizität", "Vertraulichkeit und Integrität", "Vertraulichkeit und Verfügbarkeit", "Authentizität und Vertraulichkeit"], "Eine Signatur verschlüsselt den Inhalt nicht. Für Vertraulichkeit braucht man zusätzlich Verschlüsselung."),
          mc("Kann man aus einem Hashwert die ursprüngliche Datei berechnen?", ["Praktisch nein", "Ja, ganz einfach", "Nur bei Bildern", "Nur mit dem öffentlichen Schlüssel"], "Hashfunktionen sind Einwegfunktionen."),
        ]),
      ],
    },
    {
      id: "s3", title: "Sicher im Netz", desc: "HTTPS, sichere E-Mail, SSH und VPN, Firewall (63017)", exam: true,
      lessons: [
        L("s3-web", "Sicher surfen: HTTPS", [
          { h: "HTTPS und TLS", html: `<p><b>HTTPS</b> ist HTTP über eine mit <b>TLS</b> verschlüsselte Verbindung. Der Browser prüft das Zertifikat der Website. Dann wird ein gemeinsamer symmetrischer Sitzungsschlüssel vereinbart.</p><p>Das Schloss-Symbol heißt nur: Die Verbindung ist verschlüsselt, und die Domain passt zum Zertifikat. Es heißt <b>nicht</b>, dass die Seite seriös ist. Auch Phishing-Seiten haben HTTPS.</p>` },
          { h: "Weitere Gefahren", html: `<p><b>Cookies und Tracking</b> verfolgen dich über Seiten hinweg. <b>Aktive Inhalte</b> (Skripte) können Schaden anrichten, wenn Browser veraltet sind. Updates und sparsame Erweiterungen helfen.</p>` },
        ], [
          { t: "multi", q: "Was zeigt das Schloss-Symbol (HTTPS) im Browser?", opts: ["Die Verbindung zur angezeigten Domain ist verschlüsselt", "Der Betreiber der Seite ist seriös", "Das Zertifikat ist für diese Domain gültig", "Die Seite ist frei von Schadsoftware", "Die Daten werden beim Betreiber verschlüsselt gespeichert"], a: [0, 2], sol: "Das Schloss heißt: <b>verschlüsselte Verbindung</b> mit einem für die Domain <b>gültigen Zertifikat</b>.<br>Auch Phishing-Seiten haben oft ein Schloss; über Seriosität, Schadsoftware oder die Speicherung beim Betreiber sagt es nichts." },
          mc("Welches Protokoll verschlüsselt HTTPS-Verbindungen?", ["TLS", "FTP", "SMTP", "DNS"], "Früher hieß es SSL, heute TLS."),
          mc("Welche Art Verschlüsselung nutzt TLS für die eigentlichen Daten?", ["Symmetrisch, mit einem vorher sicher vereinbarten Sitzungsschlüssel", "Asymmetrisch, jede Nachricht mit dem öffentlichen Schlüssel", "Asymmetrisch mit dem privaten Schlüssel des Servers", "Gar nicht, die Daten werden nur signiert"], "Asymmetrische Verfahren dienen dem Schlüsselaustausch und der Prüfung, die Daten laufen schnell symmetrisch."),
        ]),
        L("s3-mail", "Sichere E-Mail", [
          { h: "Das Problem", html: `<p>Normale E-Mails sind wie Postkarten: Unterwegs könnten sie gelesen oder verändert werden, und der Absender lässt sich fälschen.</p>` },
          { h: "Lösungen", html: `<p><b>Ende-zu-Ende-Verschlüsselung</b> mit <b>PGP</b> (Vertrauen über das „Web of Trust“) oder <b>S/MIME</b> (Vertrauen über Zertifikate einer CA).</p><p>Signieren schützt vor Fälschung, Verschlüsseln vor Mitlesen. Die Transportverschlüsselung zwischen Mailservern (TLS) schützt nur die Strecke, nicht die Mail auf den Servern.</p>` },
        ], [
          { t: "multi", q: "Welche Aussagen zur Ende-zu-Ende-Verschlüsselung stimmen?", opts: ["Nur Absender und Empfänger können die Inhalte lesen", "Der Anbieter des Dienstes kann die Inhalte auf seinen Servern lesen", "Metadaten wie Zeitpunkt und Kontakt können trotzdem anfallen", "Sie schützt auch, wenn ein Gerät mit Schadsoftware infiziert ist", "Transportverschlüsselung (TLS) allein ist dasselbe"], a: [0, 2], sol: "E2E: Nur die <b>Endpunkte</b> können lesen; <b>Metadaten</b> bleiben oft sichtbar.<br>Der Anbieter kann nicht mitlesen, ein infiziertes Gerät hebelt den Schutz aus, und TLS schützt nur die Strecke bis zum Server." },
          mc("Worüber wird bei S/MIME das Vertrauen in Schlüssel hergestellt?", ["Über Zertifikate einer Zertifizierungsstelle", "Über das Web of Trust der Nutzer", "Über einen gemeinsamen geheimen Schlüssel", "Über den Mailserver des Empfängers"], "PGP nutzt dagegen typischerweise das Web of Trust."),
          mc("Du willst beweisen, dass eine Mail wirklich von dir stammt und nicht verändert wurde. Was tust du?", ["Sie digital signieren", "Sie in Großbuchstaben schreiben", "Sie als Bild senden", "Sie zweimal senden"], "Eine Signatur sichert Authentizität und Integrität."),
        ]),
        L("s3-remote", "Entfernte Rechner, VPN und Firewall", [
          { h: "Sicher fernarbeiten", html: `<p><b>SSH</b> öffnet eine verschlüsselte Verbindung zu einem entfernten Rechner (Kommandozeile, Dateiübertragung). Ältere Protokolle wie Telnet oder FTP übertragen Passwörter im Klartext.</p><p>Ein <b>VPN</b> baut einen verschlüsselten Tunnel ins Firmennetz, z. B. fürs Homeoffice.</p>` },
          { h: "Firewall", html: `<p>Eine <b>Firewall</b> filtert den Netzverkehr nach Regeln: Welche Verbindungen sind erlaubt, welche nicht? Grundsatz: Alles verbieten, was nicht ausdrücklich nötig ist.</p>` },
        ], [
          mc("Warum sollte man Telnet nicht mehr nutzen?", ["Es überträgt alles, auch Passwörter, unverschlüsselt", "Es unterstützt keine Anmeldung mit Passwort", "Es ist nur innerhalb eines lokalen Netzes nutzbar", "Es wurde durch FTP ersetzt und wird nicht mehr gepflegt"], "SSH ist der verschlüsselte Ersatz."),
          mc("Wofür nutzt man ein Firmen-VPN im Homeoffice?", ["Für einen verschlüsselten Zugang ins Firmennetz über das Internet", "Um die eigene IP-Adresse vor der Firma zu verbergen", "Um Schadsoftware auf dem Laptop zu erkennen", "Um das WLAN zu Hause schneller zu machen"], "Der Tunnel schützt die Daten auf dem Weg."),
          mc("Nach welchem Grundsatz sollte eine Firewall konfiguriert sein?", ["Alles verbieten, was nicht ausdrücklich erlaubt sein muss", "Erlauben, was nicht ausdrücklich verboten ist", "Eingehendes verbieten, Ausgehendes erlauben", "Nur bekannte Angreifer-Adressen sperren"], "Das Minimalprinzip verringert die Angriffsfläche."),
        ]),
      ],
    },
  ];

  window.CW_AREAS.push({ id: "sec", title: "IT-Sicherheit und Kryptographie", short: "Sicherheit", icon: "lock", desc: "Schutzziele, Angriffe, Verschlüsselung, RSA, Signaturen, sicher im Netz (63017, 65002)", units, gen: G });
})();
