// Codewerk – Zusatzaufgaben für Theorie-Lektionen (mehr Abwechslung beim Üben)
(function () {
  const mc = (q, opts, sol) => ({ t: "mc", q, opts, a: 0, sol });
  const multi = (q, opts, a, sol) => ({ t: "multi", q, opts, a, sol });
  const sql = (q, solution, sol, extra = {}) => Object.assign({ t: "sql", q, solution, sol }, extra);

  const lessons = {};
  for (const a of window.CW_AREAS) for (const u of a.units) for (const l of u.lessons || []) lessons[l.id] = l;
  const add = (id, items) => { if (lessons[id]) lessons[id].ex.push(...items); };

  // ================= KI =================
  add("k1-kontext", [
    mc("Du führst einen sehr langen Chat. Plötzlich „vergisst“ die KI eine Vorgabe vom Anfang. Was ist der wahrscheinlichste Grund?",
      ["Bei sehr langen Chats werden frühe Teile weniger beachtet oder fallen aus dem Kontext", "Das Modell hat aus dem Chat gelernt, dass die Vorgabe dir nicht mehr wichtig ist", "Das Modell wurde zwischendurch durch eine neue Version ersetzt, die den Chat nicht kennt", "Vorgaben gelten technisch nur für die nächsten zehn Nachrichten und laufen dann ab"],
      "Je voller das Kontextfenster, desto eher gehen frühe Details unter. Abhilfe: wichtige Vorgaben wiederholen oder einen neuen Chat mit Zusammenfassung starten."),
    mc("Was ist die beste Abhilfe, wenn ein Chat zu lang und unübersichtlich geworden ist?",
      ["Eine Zusammenfassung erstellen lassen und damit einen neuen Chat beginnen", "Im selben Chat die wichtigen Vorgaben am Ende noch einmal auflisten lassen", "Den Chat exportieren und als Datei wieder hochladen, dann zählt er nicht mehr", "Ein Modell mit größerem Kontextfenster wählen, dann bleibt der Chat übersichtlich"],
      "Eine kurze Zusammenfassung der Ziele, Entscheidungen und offenen Punkte nimmt das Wichtige mit, ohne den Ballast."),
    multi("Was kann direkt zum Kontext eines Chats gehören?", ["Hochgeladene Dateien", "Ergebnisse einer Websuche im selben Chat", "Die Daumen-hoch-Bewertungen anderer Nutzer", "Systemvorgaben bzw. Anweisungen des Anbieters", "Deine bisherigen Nachrichten"], [0, 1, 3, 4], "Alles, was beim Antworten als Text vorliegt, ist Kontext: Dateien, Suchergebnisse, Systemvorgaben und der bisherige Chat.<br>Bewertungen anderer Nutzer fließen höchstens später ins Training ein, aber nicht in deinen Chat."),
  ]);
  add("k2-kontext", [
    mc("Welcher Prompt liefert vermutlich die passendere Antwort?",
      ["„Schreib eine Absage an einen Lieferanten. Wir arbeiten seit 5 Jahren gut zusammen, nur dieses Angebot ist zu teuer.“", "„Schreib eine höfliche, professionelle und gleichzeitig freundliche Absage an einen unserer langjährigen Lieferanten.“", "„Du bist erfahrener Einkaufsleiter. Schreib eine Absage an einen Lieferanten in höchstens 100 Wörtern, sachlich.“", "„Schreib eine Absage an einen Lieferanten: sachlich und bestimmt, ohne Begründung, damit nicht verhandelt wird.“"],
      "Kontext (Beziehung, Grund, Ziel) bestimmt Ton und Inhalt. Ohne ihn muss die KI raten."),
    { t: "multi", q: "Welche Aussagen zu Beispielen im Prompt (Few-Shot) stimmen?", opts: ["Das Modell übernimmt Merkmale wie Länge, Ton und Aufbau", "Ein einziges sehr kurzes Beispiel kann alle Antworten zu kurz machen", "Beispiele trainieren das Modell dauerhaft für deinen Account", "Beispiele wirken nur, wenn sie in Tags stehen", "Few-Shot funktioniert nur mit mindestens zehn Beispielen"], a: [0, 1], sol: "Beispiele wirken stark und werden oft <b>in vielen Merkmalen</b> nachgeahmt; Vielfalt verhindert ungewollte Kopien.<br>Sie wirken nur im aktuellen Kontext, nicht dauerhaft, und schon zwei bis drei Beispiele reichen oft.<br>Falsch: Tags helfen der Ordnung, Beispiele wirken auch ohne." },
    mc("Wozu dienen Abgrenzungen wie ### oder XML-Tags (<text>…</text>) im Prompt?",
      ["Sie trennen Anweisungen und Material, damit das Modell beides nicht vermischt", "Sie markieren Text, den das Modell vertraulich behandeln und nicht speichern soll", "Sie zeigen dem Modell, welche Teile besonders wichtig sind und Vorrang haben", "Sie sind ein Pflichtformat; ohne sie liest das Modell eingefügte Texte nicht"],
      "So weiß die KI, was Anweisung ist und was der zu bearbeitende Text."),
  ]);
  add("k2-format", [
    mc("Du willst die Antwort direkt in Excel übernehmen. Welche Formatvorgabe passt?",
      ["„Als Tabelle mit den Spalten Artikel, Menge, Preis; Preise ohne Euro-Zeichen.“", "„Als übersichtliche Liste mit Spiegelstrichen, eine Zeile pro Artikel.“", "„Als Fließtext, den ich danach in Excel in Spalten aufteilen kann.“", "„Als Tabelle, so wie du es für sinnvoll hältst.“"],
      "Ein klar vorgegebenes Tabellenformat lässt sich direkt kopieren."),
    { t: "multi", q: "Welche Längenvorgaben sind konkret genug?", opts: ["„höchstens 5 Stichpunkte“", "„kurz und knackig“", "„maximal 120 Wörter“", "„eine DIN-A4-Seite“", "„so kurz wie möglich, aber vollständig“"], a: [0, 2], sol: "Konkret und überprüfbar sind <b>Zahlen</b>: Stichpunkte, Wörter.<br>„Kurz und knackig“ und „so kurz wie möglich“ legt jeder anders aus; eine DIN-A4-Seite hängt von Schrift und Layout ab und ist für ein Modell schwer zu treffen." },
    multi("Welche Angaben steuern vor allem den Ton eines Textes?", ["Die Zielgruppe (Kunde, Chef, Kollege)", "Die gewünschte Wirkung (freundlich, bestimmt)", "Die Schriftart im Mailprogramm", "Die maximale Wortzahl", "Die Gliederung in Absätze"], [0, 1], "Ton = <b>wie</b> etwas klingt: abhängig von Zielgruppe, gewünschter Wirkung und Anrede.<br>Wortzahl und Gliederung sind Format.<br>Die Schriftart ist Darstellung, kein Ton."),
  ]);
  add("k2-iterieren", [
    mc("Der erste Entwurf passt nicht ganz. Was ist meist der beste nächste Schritt?",
      ["Konkret sagen, was bleiben soll und was sich ändern muss", "Den gleichen Prompt erneut senden, bis eine passende Variante kommt", "Einen neuen Chat ohne den alten Kontext beginnen und neu formulieren", "Ein Daumen-runter geben, damit das Modell den Fehler selbst erkennt"],
      "Gezieltes Feedback („kürzer, Absatz 2 sachlicher, Beispiel ergänzen“) bringt dich am schnellsten ans Ziel."),
    { t: "multi", q: "Wann sind Rückfragen der KI vor dem Start sinnvoll?", opts: ["Bei einem Lernplan, der von deiner verfügbaren Zeit abhängt", "Bei einer einfachen Faktenfrage wie „Was ist ein Primärschlüssel?“", "Bei einer Bewerbung, für die Stelle und Erfahrung unklar sind", "Bei einem Text für eine Zielgruppe, die du noch nicht genannt hast", "Bei einer Präsentation, deren Publikum und Länge nicht genannt sind"], a: [0, 2, 3, 4], sol: "Rückfragen lohnen sich, wenn das Ergebnis von <b>fehlenden persönlichen Details</b> abhängt: Zeitbudget, Stelle, Publikum.<br>Bei einfachen Fakten oder kleinen Umformulierungen kosten sie nur Zeit.<br>Ebenfalls richtig: Ohne Zielgruppe muss die KI raten." },
    mc("Du hast nach mehreren Runden ein gutes Ergebnis. Was lohnt sich jetzt?",
      ["Den finalen Prompt mit Platzhaltern als Vorlage speichern", "Den Chat aufbewahren, weil das Modell das Ergebnis jetzt gelernt hat", "Dem Modell danken, damit es künftig ähnlich gut antwortet", "Das Ergebnis mit Daumen hoch bewerten, damit es als Vorlage gilt"],
      "Gute Prompts sind wiederverwendbar. So musst du beim nächsten Mal nicht wieder iterieren."),
  ]);
  add("k2-vorlagen", [
    { t: "multi", q: "Welche Aussagen zu Projektanweisungen stimmen?", opts: ["Sie gelten für alle Chats in diesem Projekt", "Sie verändern das Modell dauerhaft", "Sie werden bei jedem Chat im Projekt als Kontext mitgegeben", "Sie gelten automatisch auch in Chats außerhalb des Projekts", "Sie lassen sich jederzeit ändern"], a: [0, 2, 4], sol: "Projektanweisungen sind <b>Kontext</b> für alle Chats im Projekt und jederzeit änderbar.<br>Das Modell selbst ändert sich nicht, und außerhalb des Projekts gelten sie nicht." },
    mc("Was gehört in eine gute Prompt-Vorlage?",
      ["Feste Bausteine plus Platzhalter wie [THEMA] für das, was sich ändert", "Viele Beispiele für verschiedene Fälle, damit die Vorlage lang genug ist", "Der komplette Verlauf des Chats, in dem der Prompt entstanden ist", "Nur die Aufgabe; Rolle und Format ergänzt das Modell selbst"],
      "Platzhalter machen die Vorlage für viele Fälle nutzbar."),
    multi("Welche Infos passen in dauerhafte Anweisungen, die für alle Chats gelten?", ["Bevorzugte Sprache und Antwortstil", "Dein Vorwissen, z. B. „Excel und SQL ja, Programmieren neu“", "Die Aufgabe des heutigen Chats", "Die Zugangsdaten zu deinem Mailkonto, damit die KI Mails lesen kann", "Der Text, den du gerade überarbeiten willst"], [0, 1], "Dauerhaft gehört hinein, was <b>immer</b> gilt: Sprache, Stil, Vorwissen, Umgang mit Unsicherheit.<br>Die heutige Aufgabe und das aktuelle Material gehören in den jeweiligen Chat.<br>Zugangsdaten gehören nie in Anweisungen; dafür gibt es Connectors mit eigener Anmeldung."),
  ]);
  add("k3-assistenten", [
    mc("Du willst wissen, was ein Produkt heute kostet. Worauf achtest du bei der KI?",
      ["Dass sie per Websuche nachschaut und eine Quelle nennt", "Dass sie den Preis mit genauem Datum angibt", "Dass sie das neueste Modell mit aktuellem Stichtag nutzt", "Dass sie im Nachdenk-Modus gründlich überlegt"],
      "Preise ändern sich. Ohne Websuche antwortet das Modell aus alten Trainingsdaten."),
    { t: "multi", q: "Zwei verschiedene Assistenten geben dir dieselbe Antwort. Welche Aussagen stimmen?", opts: ["Das erhöht die Wahrscheinlichkeit etwas, beweist aber nichts", "Übereinstimmung zeigt, dass beide die Info per Websuche geprüft haben", "Bei wichtigen Fakten ist eine Originalquelle trotzdem nötig", "Zwei gleiche Antworten sind ein sicherer Beleg", "Bei unterschiedlichen Antworten hat immer der neuere Assistent recht"], a: [0, 2], sol: "Übereinstimmung ist ein <b>schwaches Indiz</b>; Modelle teilen oft Trainingsquellen und damit Fehler. Wichtiges prüft man an der Quelle.<br>Weder Gleichheit noch das Alter des Modells sind ein Beweis.<br>Falsch: Ob gesucht wurde, sieht man nur an den Quellen." },
    mc("Was gilt für die Modelle und Funktionen der großen KI-Assistenten?",
      ["Sie ändern sich laufend, deshalb aktuelle Infos nachprüfen", "Funktionen bleiben gleich, nur die Modelle werden ausgetauscht", "Die großen Anbieter haben sich auf einen gemeinsamen Funktionsumfang geeinigt", "Kostenlose Funktionen bleiben kostenlos, weil Anbieter sie sonst verlieren würden"],
      "Der Markt bewegt sich schnell. Was heute stimmt, kann in drei Monaten veraltet sein."),
  ]);
  add("k3-spezial", [
    mc("Du willst gezielt Fragen zu deinen eigenen Skripten beantwortet bekommen, möglichst nur aus diesen Quellen. Was passt?",
      ["Ein quellengebundenes Werkzeug, z. B. NotebookLM oder ein Projekt mit Dateien", "Ein Chat-Assistent mit Websuche, damit auch neuere Quellen mit einfließen", "Ein Nachdenk-Modus, der vor allem das Fachwissen aus dem Training nutzt", "Eine KI-Suche, die deine Skripte oder ähnliche Unterlagen im Web wiederfindet"],
      "Quellengebundene Werkzeuge verringern Halluzinationen, weil sie sich auf deine Dokumente stützen."),
    mc("Was solltest du vor dem Hochladen in ein KI-Werkzeug prüfen?",
      ["Ob persönliche oder vertrauliche Daten enthalten sind", "Ob die Datei als PDF statt als Word-Datei vorliegt", "Ob das Modell die Sprache der Datei unterstützt", "Ob die Datei schon einmal hochgeladen wurde"],
      "Firmendaten und personenbezogene Daten haben in privaten KI-Konten meist nichts zu suchen."),
  ]);
  add("k4-erklaeren", [
    { t: "multi", q: "Woran erkennst du, dass du ein Thema wirklich verstanden hast?", opts: ["Du kannst es ohne Unterlagen in eigenen Worten erklären", "Die KI-Erklärung kam dir beim Lesen völlig logisch vor", "Du kannst eine neue, leicht veränderte Aufgabe dazu lösen", "Du erkennst die Fachbegriffe wieder, wenn du sie liest", "Du hast die Erklärung dreimal gelesen"], a: [0, 2], sol: "Verständnis zeigt sich im <b>Anwenden und Erklären</b>: frei erklären, neue Aufgaben lösen, eigene Beispiele finden.<br>„Kam mir logisch vor“ und Wiedererkennen sind die Illusion von Verständnis.<br>Falsch: Wiederholtes Lesen ist kein Verständnisnachweis." },
    mc("Welcher Prompt hilft beim Verstehen am meisten?",
      ["„Erklär es einfach und frag mich danach ab, ob ich es verstanden habe.“", "„Erklär es ausführlich, mit Details, Ausnahmen und Sonderfällen.“", "„Gib mir eine kurze Zusammenfassung, die ich auswendig lernen kann.“", "„Erklär es mir dreimal hintereinander mit unterschiedlichen Worten.“"],
      "Erklärung plus Abfrage macht aus passivem Lesen aktives Lernen."),
    mc("Die Erklärung der KI ist dir zu abstrakt. Was hilft?",
      ["Um ein konkretes Beispiel aus deinem Alltag bitten, z. B. aus der Produktion", "Um eine genauere Fachdefinition mit den korrekten Fachbegriffen bitten", "Dieselbe Erklärung erneut erzeugen lassen, bis sie passt", "Um eine längere Erklärung mit mehr Hintergrundwissen bitten"],
      "Bekannte Beispiele machen abstrakte Begriffe greifbar."),
  ]);
  add("k4-ueben", [
    { t: "multi", q: "Welche Lernstrategien sind laut Lernforschung besonders wirksam?", opts: ["Sich selbst abfragen (Abrufübung)", "Lernen über mehrere Tage verteilen", "Den Stoff mehrmals hintereinander durchlesen", "Verschiedene Aufgabentypen mischen", "Den Stoff jemand anderem erklären"], a: [0, 1, 3, 4], sol: "Gut belegt: <b>Abrufübung, verteiltes Lernen, Mischen</b> (Interleaving).<br>Wiederholtes Lesen und Markieren gelten als wenig wirksam, obwohl sie sich gut anfühlen.<br>Ebenfalls richtig: Erklären zwingt zum Abrufen und Ordnen." },
    mc("Die KI erstellt dir Übungsaufgaben mit Lösungen. Worauf achtest du?",
      ["Die Lösungen stichprobenartig selbst prüfen, KI kann sich verrechnen", "Nur die Endergebnisse prüfen, die Rechenwege stimmen dann in der Regel", "Nur Aufgaben ohne Rechenweg nutzen, die sind weniger fehleranfällig", "Die KI bitten, die eigenen Lösungen zu bestätigen"],
      "Gerade bei Mathe und Statistik können KI-Lösungen falsch sein."),
  ]);
  add("k4-lesen", [
    mc("Wie nutzt du KI beim Durcharbeiten eines Studienhefts am sinnvollsten?",
      ["Erst selbst lesen, dann Fragen klären und dich abfragen lassen", "Erst die KI-Zusammenfassung lesen, dann nur Unklares im Heft", "Die KI das Heft in Karteikarten umwandeln lassen und nur diese lernen", "Das Heft von der KI vorlesen lassen und nebenbei mitschreiben"],
      "Die Zusammenfassung ersetzt das Verstehen nicht. Prüfungen fragen Details aus dem Heft."),
    { t: "multi", q: "Die KI nennt eine Formel, die so nicht im Studienheft steht. Welche Aussagen stimmen?", opts: ["Im Heft nachsehen, ob sie anders geschrieben oder hergeleitet wird", "Für die Klausur zählt die Notation des Moduls", "Die KI-Formel ist sicher falsch", "Für die Klausur darf man jede Form verwenden, die die KI vorschlägt", "Die KI-Formel ist sicher richtig, weil sie aus vielen Quellen gelernt hat"], a: [0, 1], sol: "Erst vergleichen: Oft ist es eine <b>gleichwertige Form</b>, manchmal ein Fehler. Für die Klausur gilt die Notation des Moduls.<br>Ohne Prüfung ist sie weder „sicher falsch“ noch „sicher richtig“.<br>Falsch: Maßgeblich ist das Modul, nicht die KI." },
    mc("Wofür eignet sich eine KI beim Lesen besonders?",
      ["Unbekannte Fachbegriffe mit Beispielen erklären lassen", "Seitenzahlen und Zitate für die Hausarbeit liefern lassen", "Das Kapitel ersetzen, wenn die Zusammenfassung gut ist", "Prüfen lassen, was genau in der Klausur drankommt"],
      "Begriffe klären, Beispiele erfragen, Verständnisfragen stellen: dafür ist KI stark."),
  ]);
  add("k4-fair", [
    mc("Wo findest du, was bei Hausarbeiten mit KI erlaubt ist?",
      ["In den Vorgaben des Moduls und den Hinweisen der Hochschule", "In den Nutzungsbedingungen des KI-Anbieters", "In einer Antwort der KI auf die Frage, was erlaubt ist", "In Erfahrungsberichten anderer Studierender"],
      "Die Regeln legt deine Hochschule fest. Im Zweifel beim Lehrstuhl nachfragen."),
    { t: "multi", q: "In einer Klausur ist KI nicht als Hilfsmittel erlaubt. Welche Aussagen stimmen?", opts: ["Eine KI zu nutzen wäre ein Täuschungsversuch", "Begriffe kurz nachzuschlagen ist mit KI erlaubt", "Auch eine Smartwatch mit KI-Funktion ist ein unerlaubtes Hilfsmittel", "Umformulierte KI-Antworten sind erlaubt", "Erlaubt ist, was in der Prüfungsordnung bzw. Klausuranleitung steht"], a: [0, 2, 4], sol: "Nicht erlaubt heißt: <b>jede</b> Nutzung, auf jedem Gerät, ist ein Täuschungsversuch. Maßgeblich sind die zugelassenen Hilfsmittel.<br>Kurzes Nachschlagen oder Umformulieren ändert daran nichts." },
  ]);
  add("k5-verstehen", [
    mc("Wie lässt du dir fremden Code am besten erklären?",
      ["Zeile für Zeile erklären lassen, dann selbst die Ausgabe vorhersagen", "Eine kurze Zusammenfassung des ganzen Programms geben lassen", "Den Code zuerst von der KI verbessern lassen und dann lesen", "Fragen, ob der Code gut ist, und ihn bei einem Ja übernehmen"],
      "Erklären lassen plus eigene Vorhersage trainiert genau das Code-Lesen aus den C#-Lektionen."),
    { t: "multi", q: "Die KI erklärt dir, was ein Codeausschnitt ausgibt. Wie prüfst du das sinnvoll?", opts: ["Den Code ausführen und die Ausgabe vergleichen", "Die Ausgabe vorher selbst mit einer Trace-Tabelle vorhersagen", "Die KI fragen, ob ihre Erklärung sicher stimmt", "Eine zweite Erklärung erzeugen und die überzeugendere nehmen", "Einen Randfall einbauen und erneut ausführen"], a: [0, 1, 4], sol: "Prüfen heißt <b>ausführen</b> und <b>selbst vorhersagen</b>, auch mit Randfällen.<br>Rückfragen an die KI oder eine zweite Erklärung prüfen nichts, sie klingen nur sicherer." },
    mc("Welche Info hilft der KI, Code passend zu erklären?",
      ["Dein Vorwissen, z. B. „Ich kenne VBA, C# ist neu für mich“", "Die gewünschte Länge der Erklärung in Wörtern", "Die Bitte, besonders genau und sorgfältig zu erklären", "Den Namen der Entwicklungsumgebung, die du nutzt"],
      "Mit deinem Vorwissen kann die KI Brücken bauen, etwa von VBA zu C#."),
  ]);
  add("k5-debuggen", [
    mc("Was gibst du der KI mit, wenn dein Programm einen Fehler wirft?",
      ["Fehlermeldung, betroffenen Code und erwartetes Verhalten", "Den gesamten Code des Projekts, damit nichts fehlt", "Nur die Fehlermeldung, weil der Code eher ablenkt", "Eine grobe Beschreibung, wann der Fehler auftritt"],
      "Fehlermeldung, Code und erwartetes Verhalten: damit kann die KI die Ursache eingrenzen."),
    { t: "multi", q: "Die KI hat einen Fehler in deinem Code behoben. Was solltest du danach tun?", opts: ["Testen, ob der Fehler wirklich weg ist", "Verstehen, warum der Fehler auftrat", "Den alten Fehler als Kommentar stehen lassen, damit er nicht wiederkommt", "Den Fix ungeprüft auf alle ähnlichen Stellen kopieren", "Nichts, wenn die KI den Fix erklärt hat"], a: [0, 1], sol: "Nach jedem Fix: <b>testen, verstehen, Nebenwirkungen prüfen</b>.<br>Ungeprüft kopieren verbreitet Fehler, und eine Erklärung ersetzt keinen Test.<br>Falsch: Ein Kommentar verhindert keinen Fehler; Tests tun das." },
    mc("Ein Fix der KI behebt den Fehler, erzeugt aber einen neuen. Was ist sinnvoll?",
      ["Schritt zurück, Problem verkleinern und gezielt testen", "Weitere Fixes anfordern, bis keine Fehler mehr kommen", "Den ganzen Code von der KI neu schreiben lassen", "Ein anderes Modell fragen und dessen Fix übernehmen"],
      "Kleine Schritte und Tests verhindern, dass sich Fehler stapeln."),
  ]);
  add("k5-bauen", [
    mc("Wie baust du mit KI am besten ein größeres Programm?",
      ["In kleinen Schritten: planen, ein Teil bauen, testen, dann der nächste", "Alles in einem ausführlichen Prompt beschreiben und in einem Durchgang bauen lassen", "Erst den ganzen Code erzeugen lassen und danach alles zusammen testen", "Mehrere Modelle denselben Code schreiben lassen und den besten nehmen"],
      "Kleine Schritte halten den Überblick und Fehler bleiben klein."),
    { t: "multi", q: "Warum solltest du KI-Code verstehen, auch wenn er funktioniert?", opts: ["Du musst ihn später ändern und erweitern können", "In Programmierklausuren musst du Code ohne KI schreiben und lesen", "KI-Code läuft nur auf dem Rechner, auf dem er erzeugt wurde", "Weil KI-Code meist langsamer ist als selbst geschriebener", "Ungeprüfter Code gehört rechtlich automatisch dem KI-Anbieter"], a: [0, 1], sol: "Verstehen ist nötig für <b>Wartung, Prüfungen und Sicherheit</b>.<br>KI-Code läuft wie jeder andere Code, und die Rechte hängen von den Nutzungsbedingungen ab, nicht davon, ob du ihn verstanden hast.<br>Falsch: Die Geschwindigkeit ist nicht der Grund." },
    mc("Was gehört in einen guten Bau-Prompt?",
      ["Ziel, Sprache, Eingaben und Ausgaben, Beispiele, Grenzen", "Eine ausführliche Beschreibung des Designs und der Farben", "Der Wunsch nach sauberem, fehlerfreiem Code", "Die Zahl der Codezeilen, die das Programm haben soll"],
      "Je klarer die Anforderungen, desto brauchbarer das Ergebnis."),
  ]);
  add("k5-sicher", [
    mc("Die KI schlägt ein Paket (Bibliothek) vor, das du nicht kennst. Was prüfst du?",
      ["Ob es das Paket wirklich gibt und wer es pflegt", "Ob der Code der KI damit ohne Fehlermeldung läuft", "Ob die KI das Paket schon öfter empfohlen hat", "Ob der Paketname professionell klingt"],
      "KIs erfinden manchmal Paketnamen. Angreifer registrieren solche Namen mit Schadcode."),
    { t: "multi", q: "Welche Aussagen zu API-Schlüsseln stimmen?", opts: ["Sie gehören nicht in öffentlich sichtbaren Code", "Ein versehentlich veröffentlichter Schlüssel sollte sofort widerrufen werden", "Löscht man den Schlüssel im nächsten Commit, ist er nicht mehr auffindbar", "Umgebungsvariablen oder ein Secret-Speicher sind übliche Aufbewahrungsorte", "In einer Web-App im Browser ist ein Schlüssel im JavaScript-Code sicher versteckt"], a: [0, 1, 3], sol: "Schlüssel sind <b>Passwörter</b>: nie öffentlich, bei Leck sofort widerrufen, in Umgebungsvariablen oder Secret-Speichern ablegen.<br>Git behält alte Versionen, gelöschte Schlüssel sind dort weiter sichtbar. Im Browser-JavaScript kann jeder den Code lesen." },
  ]);
  add("k6-agent", [
    mc("Was unterscheidet einen Agenten von einem normalen Chat?",
      ["Er arbeitet ein Ziel in Schritten ab und kann Aktionen ausführen", "Er gibt eine einzelne, besonders ausführliche und gründliche Antwort", "Er ist durch eingebaute Freigaben vor eigenen Fehlern geschützt", "Er nutzt ein anderes, stärkeres Modell als der Chat"],
      "Planen, handeln, beobachten, anpassen: das ist die Agenten-Schleife."),
    mc("Welche Aufgabe passt gut zu einem Agenten?",
      ["Mehrere Webseiten recherchieren, vergleichen und eine Tabelle erstellen", "Einen langen Absatz in einen freundlicheren, lockereren Ton umformulieren", "Einen schwierigen Fachbegriff in einfachen Worten mit Beispiel erklären", "Eine einzelne, aber sehr knifflige Rechenaufgabe Schritt für Schritt lösen"],
      "Agenten lohnen sich bei mehrstufigen Aufgaben mit Werkzeugen."),
    { t: "multi", q: "Warum fragen gute Agenten vor wichtigen Aktionen nach?", opts: ["Manche Aktionen lassen sich nicht rückgängig machen", "Gelesene Inhalte könnten versteckte Anweisungen enthalten haben", "Ohne Bestätigung arbeitet der Agent technisch nicht weiter", "Der Agent kann eine Aufgabe missverstanden haben", "Agenten dürfen rechtlich grundsätzlich nicht ohne Mensch handeln"], a: [0, 1, 3], sol: "Bestätigung schützt vor <b>Unumkehrbarem</b>, <b>Prompt Injection</b> und <b>Missverständnissen</b>.<br>Technisch könnte er weiterarbeiten, und ein generelles rechtliches Verbot gibt es nicht." },
  ]);
  add("k6-tools", [
    mc("Was ist MCP (Model Context Protocol)?",
      ["Ein Protokoll, über das Assistenten Werkzeuge und Datenquellen nutzen", "Eine Methode, um das Kontextfenster eines Modells zu vergrößern", "Ein Standard, um Modelle verschiedener Anbieter zu vergleichen", "Eine Schnittstelle, um Modelle lokal ohne Internet zu betreiben"],
      "Über MCP-Server bekommt eine KI Werkzeuge, z. B. Zugriff auf Kalender, Dateien oder Lovable."),
    { t: "multi", q: "Du verbindest deinen Assistenten mit deinem Mailpostfach. Welche Risiken bestehen?", opts: ["Eine präparierte Mail könnte versteckte Anweisungen an die KI enthalten", "Der Assistent könnte in deinem Namen Mails senden, wenn er die Rechte hat", "Die Verbindung löscht automatisch alte Mails", "Vertrauliche Inhalte gelangen in den Kontext und damit zum Anbieter", "Der Assistent fasst eine wichtige Mail falsch zusammen und du übersiehst etwas"], a: [0, 1, 3, 4], sol: "Risiken: <b>Prompt Injection</b>, <b>Handeln in deinem Namen</b>, <b>Daten beim Anbieter</b>.<br>Eine Verbindung löscht nichts von selbst und macht Mails nicht öffentlich.<br>Ebenfalls richtig: Auch Zusammenfassungen können Fehler enthalten." },
    mc("Nach welchem Prinzip gibst du Connectors Rechte?",
      ["Nur so viel Zugriff wie für die Aufgabe nötig", "Vollzugriff, damit der Assistent nichts übersieht", "Lesezugriff, auch wenn die Aufgabe Schreiben erfordert", "Die Rechte, die der Connector beim Einrichten vorschlägt"],
      "Das Minimalprinzip aus der IT-Sicherheit gilt auch für KI-Werkzeuge."),
  ]);
  add("k6-workflows", [
    mc("Welche Aufgabe eignet sich gut für eine geplante, wiederkehrende KI-Aufgabe?",
      ["Ein tägliches Nachrichten-Briefing zu festen Themen", "Eine Kündigung, die einmalig verschickt werden soll", "Eine Bewerbung, die genau auf eine Stelle passen muss", "Eine einmalige Recherche für eine Kaufentscheidung"],
      "Wiederkehrend, klar beschrieben, gut prüfbar: ideal für Automatisierung."),
    mc("Was solltest du bei einem automatischen Ablauf regelmäßig tun?",
      ["Stichproben der Ergebnisse prüfen", "Ihn nach dem ersten Erfolg nicht mehr anfassen", "Ihn wöchentlich neu einrichten, damit er aktuell bleibt", "Nur prüfen, ob er überhaupt gelaufen ist"],
      "Auch automatische Abläufe machen Fehler, besonders wenn sich Quellen ändern."),
  ]);
  add("k6-grenzen", [
    mc("Ein Agent soll 200 Dateien umbenennen. Was ist vorher sinnvoll?",
      ["Erst an wenigen Dateien testen und eine Sicherung haben", "Die Dateien in einem Durchgang umbenennen lassen, um Zwischenstände zu vermeiden", "Die neuen Namen vorher nur grob beschreiben", "Den Agenten um eine Einschätzung bitten, wie fehleranfällig das ist"],
      "Erst klein testen, dann skalieren. Und immer ein Backup."),
    { t: "multi", q: "Warum brauchen lange Agenten-Läufe besondere Kontrolle?", opts: ["Kleine Fehler am Anfang können sich über viele Schritte aufschaukeln", "Es fallen mehr Aktionen an, die etwas verändern", "Der Agent verbraucht dabei sein Trainingswissen", "Lange Läufe verbrauchen mehr Tokens und damit Kosten", "Nach genau zehn Schritten verliert jeder Agent sein Ziel"], a: [0, 1, 3], sol: "Lange Läufe: <b>Fehlerfortpflanzung</b>, <b>mehr Eingriffe</b>, <b>mehr Kosten</b>.<br>Trainingswissen wird nicht verbraucht, und es gibt keine feste Schrittgrenze, ab der das Ziel verloren geht (auch wenn sehr lange Kontexte ein Problem werden können)." },
    multi("Welche Aktion kann ein Agent ohne deine Bestätigung ausführen, ohne dass es riskant ist?", ["Eine öffentliche Webseite lesen", "E-Mails an deine Kontakte versenden", "Dateien endgültig löschen", "Ein Abo mit deiner Kreditkarte abschließen", "Freigabeeinstellungen eines Ordners auf „öffentlich“ ändern"], [0], "Nur das <b>Lesen</b> einer öffentlichen Seite verändert nichts und wirkt nicht nach außen. (Auch hier gilt: Inhalte der Seite sind Daten, keine Befehle.)<br>Senden, löschen, bezahlen und Freigaben ändern sollten immer bestätigt werden."),
  ]);
  add("k7-netz", [
    mc("Wie lernt ein neuronales Netz im Training (grob)?",
      ["Es passt seine Gewichte an, damit die Vorhersagen weniger falsch werden", "Es speichert die Trainingstexte und schlägt später gezielt darin nach", "Entwickler schreiben Regeln, die das Netz dann Schritt für Schritt übernimmt", "Es probiert zufällige Antworten aus, bis ein Mensch einer davon zustimmt"],
      "Fehler messen und Gewichte schrittweise anpassen: Das ist der Kern des Trainings."),
    mc("Was ist die Kernidee des Attention-Mechanismus im Transformer?",
      ["Jedes Token gewichtet, welche anderen Tokens im Text gerade wichtig sind", "Das Modell liest den Text strikt Wort für Wort und vergisst Früheres", "Wichtige Wörter werden im Prompt markiert und bevorzugt", "Das Modell achtet vor allem auf das letzte Wort des Prompts"],
      "So erkennt das Modell Zusammenhänge auch über weite Abstände im Text."),
    { t: "multi", q: "Welche Aussagen über Transformer-Modelle stimmen?", opts: ["Der Attention-Mechanismus gewichtet, welche Textteile füreinander wichtig sind", "Sie lesen Text strikt Wort für Wort und vergessen Früheres sofort", "Die Architektur wurde 2017 im Paper „Attention Is All You Need“ vorgestellt", "Sie wurden 2022 zusammen mit ChatGPT erfunden", "Sie funktionieren nur mit englischem Text"], a: [0, 2], sol: "Transformer nutzen <b>Attention</b>, stammen aus dem Paper von 2017 und sind die Basis heutiger LLMs.<br>Sie verarbeiten den Kontext gemeinsam statt Wort für Wort zu vergessen und funktionieren in vielen Sprachen.<br>Falsch: Die Architektur stammt von 2017." },
  ]);
  add("k7-rag", [
    mc("Warum nutzt man RAG statt alles ins Modell zu trainieren?",
      ["Dokumente lassen sich leicht aktualisieren, und Antworten können Quellen belegen", "RAG verändert die Gewichte gezielt und ist damit genauer als Training", "RAG verhindert Halluzinationen, Training dagegen nicht", "Training mit Firmendaten ist in der EU nicht zulässig"],
      "RAG holt passende Abschnitte zur Laufzeit. Neue Dokumente sind sofort nutzbar."),
    mc("Was findet eine Embedding-Suche, was eine reine Stichwortsuche übersieht?",
      ["Texte mit ähnlicher Bedeutung, auch mit anderen Wörtern", "Texte mit exakt denselben Wörtern, nur deutlich schneller", "Texte, die von anderen Nutzern besonders oft aufgerufen wurden", "Texte in anderen Dateiformaten, etwa eingescannte Bilder"],
      "„Urlaub beantragen“ findet so auch „Freistellung anmelden“."),
  ]);
  add("k7-api", [
    mc("Wie werden API-Kosten bei Sprachmodellen meist berechnet?",
      ["Nach der Zahl der Tokens für Eingabe und Ausgabe", "Nach der Zahl der Anfragen im Monat", "Nach der Rechenzeit in Sekunden pro Anfrage", "Nach der Zahl der Wörter in der Antwort"],
      "Eingabe- und Ausgabe-Tokens haben meist unterschiedliche Preise. Aktuelle Preise immer beim Anbieter prüfen."),
    { t: "multi", q: "Wann ist Fine-Tuning sinnvoller als ein guter Prompt oder RAG?", opts: ["Ein bestimmter Stil oder ein Format wird sehr oft und gleichförmig gebraucht", "Die Fakten ändern sich wöchentlich", "Antworten sollen auf belegbare Quellen verweisen", "Ein kleines Modell soll eine eng umrissene Aufgabe so gut wie ein großes lösen", "Es gibt nur zwei Beispiele"], a: [0, 3], sol: "Fine-Tuning lohnt sich für <b>gleichförmiges Verhalten</b> (Stil, Format) und um <b>kleine Modelle zu spezialisieren</b>.<br>Für wechselnde Fakten und Quellenbelege ist RAG besser; mit zwei Beispielen kann man nicht sinnvoll trainieren." },
    mc("Warum ein günstigeres, kleineres Modell wählen?",
      ["Für einfache Aufgaben reicht es oft und spart Kosten und Zeit", "Kleine Modelle halluzinieren in der Regel seltener als große", "Kleine Modelle haben meist einen neueren Wissensstand", "Kleine Modelle folgen langen Anweisungen genauer als große"],
      "Das passende Modell für die Aufgabe wählen: nicht immer das größte."),
  ]);
  add("k7-evals", [
    mc("Du änderst deinen System-Prompt. Wie merkst du, ob es besser wurde?",
      ["Dieselben festen Testfälle vorher und nachher laufen lassen und vergleichen", "Ein paar neue Fragen stellen und den Gesamteindruck mit vorher vergleichen", "Das Modell selbst fragen, ob der neue System-Prompt besser geworden ist", "Den neuen Prompt in einer öffentlichen Benchmark-Rangliste testen lassen"],
      "Feste Testfälle (Evals) machen Verbesserungen messbar statt gefühlt."),
    { t: "multi", q: "Was gehört in ein gutes Eval-Set für einen Firmen-Chatbot?", opts: ["Typische Fragen aus dem Alltag", "Schwierige Grenzfälle", "Fälle, in denen der Bot ablehnen oder nachfragen soll", "Nur Fragen, die der Bot schon zuverlässig richtig beantwortet", "Vorab festgelegte Kriterien, was eine gute Antwort ist"], a: [0, 1, 2, 4], sol: "Ein Eval-Set braucht <b>typische Fälle, Grenzfälle, Ablehnungsfälle</b> und <b>klare Kriterien</b>.<br>Nur leichte Fälle zeigen keine Verbesserungen oder Verschlechterungen." },
  ]);
  add("k8-recht", [
    mc("Was ist der Grundansatz des EU AI Act?",
      ["Je höher das Risiko eines KI-Systems, desto strenger die Pflichten", "Für jedes KI-System gelten dieselben Pflichten, nur die Bußgelder unterscheiden sich", "Nur große Modelle ab einer bestimmten Größe werden geregelt", "Geregelt wird vor allem der Export von KI aus der EU"],
      "Die Stufen reichen von verboten über hohes Risiko bis zu begrenztem und minimalem Risiko."),
    { t: "multi", q: "Du willst Kundendaten aus deiner Firma mit einer KI auswerten. Welche Aussagen stimmen?", opts: ["Personenbezogene Daten brauchen eine Rechtsgrundlage nach DSGVO", "Firmenregeln können festlegen, welche KI-Tools erlaubt sind", "Verspricht der Anbieter, nicht zu trainieren, ist alles erlaubt", "Anonymisierte Daten sind deutlich weniger heikel", "Oft braucht es einen Vertrag zur Auftragsverarbeitung mit dem Anbieter"], a: [0, 1, 3, 4], sol: "Es braucht eine <b>Rechtsgrundlage</b>, die <b>Firmenregeln</b> gelten, und <b>Anonymisierung</b> entschärft.<br>Ein Trainingsverzicht allein macht die Weitergabe nicht zulässig, und Löschen danach heilt keine unzulässige Weitergabe.<br>Ebenfalls richtig: Bei Verarbeitung im Auftrag verlangt die DSGVO einen solchen Vertrag (Art. 28)." },
  ]);
  add("k8-urheber", [
    { t: "multi", q: "Du willst ein KI-Bild in einer App nutzen, die du verkaufst. Was solltest du prüfen?", opts: ["Die Nutzungsbedingungen des Bildgenerators", "Ob geschützte Marken, Figuren oder echte Personen erkennbar sind", "Ob das Bild in hoher Auflösung vorliegt", "Ob das Bild einem bekannten Werk sehr ähnlich sieht", "Nichts, weil KI-Bilder automatisch gemeinfrei sind"], a: [0, 1, 3], sol: "Prüfen: <b>Nutzungsbedingungen</b>, <b>Rechte Dritter</b>, <b>Ähnlichkeit</b> zu bestehenden Werken.<br>Die Auflösung ist rechtlich egal. Ob KI-Bilder urheberrechtlich geschützt sind, ist eine eigene Frage; frei von Rechten Dritter sind sie deshalb nicht." },
    mc("Du lässt dir von einer KI einen Text für deine App-Beschreibung schreiben. Was ist sinnvoll?",
      ["Inhalt prüfen, anpassen und keine fremden Texte wörtlich übernehmen", "Ungeprüft veröffentlichen, weil KI-Texte keinen Urheberschutz haben", "Den Text einer Konkurrenz-App von der KI umschreiben lassen", "Nur Rechtschreibung und Grammatik noch einmal prüfen lassen"],
      "Du bist für veröffentlichte Inhalte verantwortlich, auch wenn sie von einer KI stammen."),
    mc("Gilt eine von KI erzeugte Antwort automatisch als richtig zitierfähige Quelle?",
      ["Nein, zitiert werden die Originalquellen, die du selbst geprüft hast", "Ja, wenn man Modell, Anbieter und Datum der Antwort korrekt angibt", "Ja, wenn die KI in ihrer Antwort selbst Quellen genannt hat", "Ja, bei Fachfragen mit einer eindeutigen und anerkannten Antwort"],
      "In Hausarbeiten zählen geprüfte Originalquellen. KI-Nutzung musst du nach den Regeln deiner Hochschule kennzeichnen."),
    multi("Was solltest du bei KI-generierten Bildern für eine App, die du verkaufen willst, prüfen?", ["Die Nutzungsbedingungen des Anbieters", "Ob Marken, echte Personen oder bekannte Figuren erkennbar sind", "Ob das Bild in hoher Auflösung vorliegt, weil es sonst nicht geschützt ist", "Ob das Bild einem bestehenden Werk sehr ähnlich sieht", "Ob im Prompt ein Markenname stand, denn nur dann gibt es ein Problem"], [0, 1, 3], "Prüfen: <b>Nutzungsbedingungen</b>, <b>Rechte Dritter</b> und <b>Ähnlichkeit</b> zu bestehenden Werken.<br>Die Auflösung spielt rechtlich keine Rolle. Und ein Bild kann auch ohne Markennamen im Prompt einer Marke oder Figur ähneln."),
  ]);
  add("k8-ethik", [
    mc("Eine KI sortiert Bewerbungen und bevorzugt systematisch eine Gruppe. Was steckt oft dahinter?",
      ["Verzerrte Trainingsdaten (Bias)", "Ein unklarer Prompt bei der Einrichtung", "Eine zu niedrige Temperatur", "Ein zu kleines Kontextfenster"],
      "Wenn historische Daten Vorurteile enthalten, übernimmt die KI sie."),
    mc("Warum ist Transparenz bei KI-Entscheidungen wichtig?",
      ["Betroffene müssen Entscheidungen nachvollziehen und anfechten können", "Transparente Systeme machen nachweislich weniger Fehler", "Transparenz beseitigt Bias in den Trainingsdaten", "Ohne Offenlegung des Codes darf KI in der EU nicht verkauft werden"],
      "Ohne Nachvollziehbarkeit lassen sich Fehler und Diskriminierung nicht erkennen."),
  ]);
  add("k8-sicher", [
    mc("Du bekommst eine Sprachnachricht von „deinem Chef“, der dringend eine Überweisung will. Was tust du?",
      ["Über einen bekannten anderen Kanal zurückrufen und prüfen", "Überweisen, wenn die Stimme eindeutig erkennbar ist", "Per Mail antworten und um Bestätigung bitten", "Überweisen, wenn der Betrag unter der Freigabegrenze liegt"],
      "Stimmen lassen sich mit KI fälschen. Bei Geld und Dringlichkeit immer gegenprüfen."),
    { t: "multi", q: "Welche Merkmale deuten auf Phishing oder Betrug hin?", opts: ["Druck und Dringlichkeit („sofort, sonst wird das Konto gesperrt“)", "Ein Link, dessen Ziel nicht zur angeblichen Firma passt", "Perfekte Rechtschreibung und das richtige Firmenlogo", "Die Bitte um Passwort, TAN oder Codes", "Ein Absender, den du kennst, der aber ungewöhnlich schreibt"], a: [0, 1, 3, 4], sol: "Warnsignale: <b>Druck</b>, <b>unpassende Links</b>, <b>Bitte um Zugangsdaten</b>, <b>ungewöhnlicher Ton</b> bekannter Absender (gekaperte Konten).<br>Gute Rechtschreibung und Logos sind kein Entwarnungszeichen; mit KI sind Betrugsmails oft fehlerfrei." },
  ]);

  // ================= WI =================
  add("w1-unternehmen", [
    mc("Ein Betrieb will mit einem festen Budget von 50.000 € möglichst viel Werbewirkung erzielen. Welches Prinzip?",
      ["Maximumprinzip", "Minimumprinzip", "Kein ökonomisches Prinzip", "Ökologisches Prinzip"],
      "Mittel fest (50.000 €), Ergebnis maximieren: Maximumprinzip."),
    mc("Mehr Gewinn durch Billigmaterial, aber mehr Reklamationen. Was ist das?",
      ["Ein Zielkonflikt (Gewinn gegen Qualität)", "Eine Zielharmonie (beides steigt mit)", "Eine Zielneutralität (keine Wirkung)", "Ein Konflikt zwischen Sach- und Formalziel ohne Folgen"],
      "Wenn ein Ziel auf Kosten eines anderen geht, spricht man von Zielkonflikt."),
  ]);
  add("w2-was", [
    mc("„Bei 42 € sind wir teurer als die Konkurrenz, also Rabatt prüfen.“ Was ist das?",
      ["Wissen", "Daten", "Zeichen", "Ein Prozess"],
      "Vernetzte Information, aus der man eine Handlung ableitet: Wissen."),
    { t: "multi", q: "Welche Aussagen zur Wirtschaftsinformatik stimmen?", opts: ["Sie befasst sich mit Informationssystemen in Wirtschaft und Verwaltung", "Sie ist ein reines Teilgebiet der BWL ohne technische Inhalte", "Sie verbindet betriebswirtschaftliche Fragen mit Informatik", "Sie ersetzt die Fachabteilungen bei der Gestaltung der Abläufe", "Ihr Schwerpunkt liegt auf der Entwicklung von Computerhardware"], a: [0, 2], sol: "WI ist eine <b>Schnittstellendisziplin</b> zwischen BWL und Informatik mit Themen wie Prozessen, ERP und Datenmodellen.<br>Sie hat durchaus technische Inhalte, aber Hardwareentwicklung ist kein Schwerpunkt.<br>Falsch: WI arbeitet mit den Fachabteilungen, nicht an ihrer Stelle." },
    mc("„4711“ ohne weitere Angabe. Was ist das?",
      ["Daten ohne Bedeutung (nur Zeichen)", "Eine Information über einen Artikel", "Wissen über den Lagerbestand", "Eine Information, weil es eine Zahl ist"],
      "Ohne Kontext (Artikelnummer? Preis?) fehlt die Bedeutung. Erst mit Bedeutung wird es Information."),
  ]);
  add("w2-prozesse", [
    mc("Welches BPMN-Symbol steht für den Start eines Prozesses?",
      ["Kreis mit dünnem Rand (Startereignis)", "Kreis mit dickem Rand (Endereignis)", "Kreis mit Doppelrand (Zwischenereignis)", "Raute mit Kreis (ereignisbasiertes Gateway)"],
      "Ereignisse (Start, Ende) sind Kreise. Ein Endereignis hat einen dicken Rand."),
    mc("Ein Auftrag wird ausgedruckt, im Lager abgetippt und dann gebucht. Was ist die Schwachstelle?",
      ["Medienbruch mit doppelter Erfassung", "Fehlende Zugriffsrechte im Lager", "Ein fehlendes Gateway im Prozess", "Zu späte Buchung im Rechnungswesen"],
      "Abtippen kostet Zeit und erzeugt Fehler. Lösung: durchgängig digitale Erfassung."),
  ]);
  add("w2-erp", [
    mc("Welches System steuert und erfasst die Fertigung direkt an der Maschine?",
      ["MES", "CRM", "BI", "SCM"],
      "MES (Manufacturing Execution System) liegt zwischen ERP und Maschine."),
    mc("Was ist eine typische Herausforderung bei einer ERP-Einführung?",
      ["Hoher Aufwand und Anpassung der Prozesse", "Es gibt keine Herausforderungen", "Daten müssen mehrfach erfasst werden", "ERP funktioniert nur auf Papier"],
      "ERP-Projekte sind teuer und verändern Abläufe. Gute Planung und Schulung sind entscheidend."),
  ]);
  add("w2-sicherheit", [
    mc("Eine Mitarbeiterin sieht versehentlich die Gehaltsliste aller Kollegen. Welches Schutzziel ist verletzt?",
      ["Vertraulichkeit", "Verfügbarkeit", "Integrität", "Keines"],
      "Unbefugte haben Zugriff auf Daten: Vertraulichkeit ist verletzt."),
    mc("Warum sollte man die Wiederherstellung von Backups testen?",
      ["Ein Backup zählt nur, wenn es sich im Notfall zurückspielen lässt", "Ungetestete Backups veralten nach der gesetzlichen Frist", "Nur getestete Backups erfüllen die Vorgaben der DSGVO", "Beim Test wird die Sicherung zusätzlich verschlüsselt"],
      "Viele merken erst im Ernstfall, dass das Backup unvollständig oder defekt ist."),
  ]);
  add("w2-projekte", [
    mc("Der Kunde will mehr Funktionen, aber Termin und Budget bleiben gleich. Was zeigt das magische Dreieck?",
      ["Das geht meist zulasten der Qualität oder gelingt nicht", "Das Team arbeitet effizienter, Qualität bleibt gleich", "Nur die Kosten steigen, der Termin hält", "Der Umfang fällt von selbst auf den alten Stand zurück"],
      "Leistung, Zeit und Kosten hängen zusammen. Mehr Leistung braucht mehr Zeit oder Geld."),
    { t: "multi", q: "Was kennzeichnet ein Projekt?", opts: ["Es ist einmalig", "Es hat einen festen Anfang und ein festes Ende", "Es hat ein klar definiertes Ziel", "Es wird von einer dauerhaften Abteilung als Routine erledigt", "Es wiederholt sich jedes Jahr in gleicher Form"], a: [0, 1, 2], sol: "Projekte sind <b>einmalig, befristet und zielgerichtet</b> (oft mit eigenem Budget und Team).<br>Wiederkehrende Routinearbeit ist Linienarbeit, kein Projekt." },
    mc("In welcher Situation passt das Wasserfallmodell gut?",
      ["Die Anforderungen sind früh klar und ändern sich kaum", "Der Kunde möchte früh Teilergebnisse sehen", "Die Technik ist neu und noch unerprobt", "Das Team ist klein und arbeitet eng zusammen"],
      "Wasserfall lebt von festen Anforderungen. Bei Unsicherheit ist agil besser."),
  ]);

  // ================= C# =================
  add("c4-vererbung", [
    mc("Welche Schreibweise lässt Gabelstapler von Fahrzeug erben?",
      ["class Gabelstapler : Fahrzeug", "class Gabelstapler extends Fahrzeug", "class Gabelstapler inherits Fahrzeug", "class Fahrzeug : Gabelstapler"],
      "In C# steht die Oberklasse nach dem Doppelpunkt. extends ist Java."),
    mc("Mit welchen Schlüsselwörtern überschreibt man in C# eine Methode der Oberklasse?",
      ["virtual in der Oberklasse, override in der Unterklasse", "override in der Oberklasse, virtual in der Unterklasse", "abstract in der Unterklasse, new in der Oberklasse", "base in der Oberklasse, this in der Unterklasse"],
      "Die Oberklasse erlaubt das Überschreiben mit virtual, die Unterklasse macht es mit override."),
  ]);

  // ================= DB =================
  add("d1-sort", [
    sql("Zeige Bezeichnung und Bestand der 5 Artikel mit dem <b>höchsten Bestand</b>, höchster zuerst.",
      "SELECT bezeichnung, bestand FROM artikel ORDER BY bestand DESC LIMIT 5", "ORDER BY bestand DESC sortiert absteigend, LIMIT 5 begrenzt.", { ordered: true }),
  ]);
  add("d1-sub", [
    sql("Welche Kunden (Name) haben <b>noch nie</b> einen Auftrag erteilt? Löse es mit NOT IN und einer Unterabfrage.",
      "SELECT name FROM kunden WHERE kunde_id NOT IN (SELECT kunde_id FROM auftraege)", "Die Unterabfrage liefert alle Kunden mit Auftrag. NOT IN nimmt die übrigen."),
    sql("Welche Aufträge (auftrag_id) enthalten Artikel der Kategorie <b>Pumpen</b>? Jede Nummer nur einmal.",
      "SELECT DISTINCT auftrag_id FROM positionen WHERE artikel_id IN (SELECT artikel_id FROM artikel WHERE kategorie = 'Pumpen')", "Die Unterabfrage holt alle Pumpen-Artikel, DISTINCT entfernt doppelte Auftragsnummern."),
  ]);
  add("d1-dml", [
    sql("Erhöhe den Preis aller Artikel der Kategorie <b>Pumpen</b> um 5 %.",
      "UPDATE artikel SET preis = preis * 1.05 WHERE kategorie = 'Pumpen'", "preis * 1.05 erhöht um 5 %. Ohne WHERE würden alle Artikel teurer.", { verify: "SELECT artikel_id, ROUND(preis, 2) FROM artikel ORDER BY artikel_id" }),
    mc("Was solltest du vor einem UPDATE oder DELETE auf echten Daten tun?",
      ["Die WHERE-Bedingung erst mit einem SELECT prüfen", "Die betroffene Spalte mit einem Index versehen", "Die Abfrage zuerst mit DISTINCT ausführen", "Den Befehl in eine View schreiben"],
      "SELECT mit derselben WHERE-Bedingung zeigt vorher, welche Zeilen betroffen sind."),
  ]);
  add("d2-relational", [
    mc("Darf ein Primärschlüssel NULL oder doppelt vorkommen?",
      ["Nein, er muss eindeutig und vorhanden sein", "Er darf doppelt sein, aber nicht NULL", "Er darf NULL sein, aber nicht doppelt", "Beides ist erlaubt, wenn ein Index besteht"],
      "Ein Primärschlüssel identifiziert jede Zeile eindeutig, also nie leer und nie doppelt."),
    mc("Was sichert die referenzielle Integrität?",
      ["Fremdschlüssel verweisen nur auf existierende Datensätze", "Jeder Datensatz hat einen eindeutigen Primärschlüssel", "Jede Spalte enthält nur Werte des richtigen Typs", "Gleiche Daten werden nicht mehrfach gespeichert"],
      "Ein Auftrag darf zum Beispiel nicht auf einen Kunden verweisen, den es nicht gibt."),
  ]);
  add("d2-er", [
    mc("Wofür steht im ER-Diagramm (Chen-Notation) eine Raute?",
      ["Für einen Beziehungstyp", "Für einen Entitätstyp", "Für ein Attribut", "Für einen Primärschlüssel"],
      "Rechteck = Entitätstyp, Raute = Beziehung, Ellipse = Attribut."),
    mc("Wie wird ein Primärschlüssel-Attribut im ER-Diagramm meist markiert?",
      ["Unterstrichen", "Durchgestrichen", "Rot", "Gar nicht"],
      "Schlüsselattribute werden in der Chen-Notation unterstrichen."),
    mc("„Jeder Mitarbeiter hat genau einen Dienstausweis, jeder Ausweis gehört genau einem Mitarbeiter.“ Kardinalität?",
      ["1:1", "1:n", "n:m", "Keine"],
      "Eins zu eins: auf beiden Seiten genau ein Partner."),
  ]);
  add("d2-normal", [
    { t: "multi", q: "Welche Aussagen zur Normalisierung stimmen?", opts: ["Sie soll Redundanz vermeiden", "Sie verhindert Änderungs-, Einfüge- und Löschanomalien", "Normalisierte Tabellen brauchen oft mehr Joins", "Die 3. NF setzt die 2. NF voraus", "Normalisierung macht Abfragen immer schneller"], a: [0, 1, 2, 3], sol: "Normalisierung baut aufeinander auf (1. → 2. → 3. NF), vermeidet <b>Redundanz und Anomalien</b> und führt oft zu mehr Joins.<br>Deshalb macht sie Abfragen nicht automatisch schneller; manchmal denormalisiert man bewusst." },
    mc("In einer Tabelle steht bei jedem Auftrag die Kundenadresse. Der Kunde zieht um. Welches Problem droht?",
      ["Änderungsanomalie: Die Adresse muss überall geändert werden", "Einfügeanomalie: Der neue Kunde kann nicht angelegt werden", "Löschanomalie: Mit dem Auftrag geht der Kunde verloren", "Referenzanomalie: Der Fremdschlüssel wird ungültig"],
      "Redundante Daten führen beim Ändern leicht zu Widersprüchen."),
  ]);
  add("d2-uml", [
    mc("Was bedeutet ein „+“ vor einer Methode im UML-Klassendiagramm?",
      ["öffentlich (public)", "privat (private)", "geschützt (protected)", "paketweit (package)"],
      "+ public, − private, # protected."),
    mc("Ein Lager hat Regale, die Regale existieren aber auch ohne dieses Lager weiter. Welche Beziehung?",
      ["Aggregation (leere Raute)", "Komposition (gefüllte Raute)", "Vererbung", "Keine"],
      "Teile, die unabhängig weiterleben können: Aggregation. Bei Komposition sterben die Teile mit dem Ganzen."),
    mc("In welche drei Bereiche ist eine Klasse im UML-Klassendiagramm gegliedert?",
      ["Name, Attribute, Methoden", "Anfang, Mitte, Ende", "Tabelle, Spalte, Zeile", "Input, Output, Fehler"],
      "Oben der Klassenname, in der Mitte die Attribute, unten die Methoden."),
  ]);
})();
