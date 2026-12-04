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
      ["Eine Zusammenfassung erstellen lassen und damit einen neuen Chat beginnen", "Im selben Chat alle wichtigen Vorgaben am Ende nochmals vollständig auflisten lassen", "Den Chat exportieren und als Datei wieder hochladen, dann zählt er nicht mehr", "Ein größeres Modell wählen, dann verschwindet das Problem bei langen Chats ganz"],
      "Eine kurze Zusammenfassung der Ziele, Entscheidungen und offenen Punkte nimmt das Wichtige mit, ohne den Ballast."),
    multi("Was kann direkt zum Kontext eines Chats gehören?", ["Hochgeladene Dateien", "Ergebnisse einer Websuche im selben Chat", "Die Daumen-hoch-Bewertungen anderer Nutzer", "Systemvorgaben bzw. Anweisungen des Anbieters", "Deine bisherigen Nachrichten"], [0, 1, 3, 4], "Alles, was beim Antworten als Text vorliegt, ist Kontext: Dateien, Suchergebnisse, Systemvorgaben und der bisherige Chat.<br>Bewertungen anderer Nutzer fließen höchstens später ins Training ein, aber nicht in deinen Chat."),
  ]);
  add("k2-kontext", [
    mc("Welcher Prompt liefert vermutlich die passendere Antwort?",
      ["„Schreib eine Absage an einen Lieferanten. Wir arbeiten seit 5 Jahren gut zusammen, nur dieses Angebot ist zu teuer.“", "„Schreib eine höfliche, professionelle und gleichzeitig freundliche Absage an einen unserer langjährigen Lieferanten.“", "„Du bist erfahrener Einkaufsleiter. Schreib eine Absage an einen Lieferanten in höchstens 100 Wörtern, sachlich.“", "„Schreib eine Absage an einen Lieferanten: sachlich und bestimmt, ohne Begründung, damit nicht verhandelt wird.“"],
      "Kontext (Beziehung, Grund, Ziel) bestimmt Ton und Inhalt. Ohne ihn muss die KI raten."),
    mc("Warum helfen Beispiele (Few-Shot) im Prompt?",
      ["Das Modell erkennt daran Muster für Format, Stil und Detailgrad", "Das Modell übernimmt die Inhalte der Beispiele als geprüfte Fakten", "Beispiele senken die Temperatur und machen Antworten dadurch genauer", "Mit Beispielen wird das Modell für diesen Chat dauerhaft umtrainiert"],
      "Ein oder zwei gute Beispiele zeigen oft besser als lange Beschreibungen, was du willst."),
    mc("Wozu dienen Abgrenzungen wie ### oder XML-Tags (<text>…</text>) im Prompt?",
      ["Sie trennen Anweisungen und Material, damit das Modell beides nicht vermischt", "Sie markieren Text, den das Modell vertraulich behandeln und nicht speichern soll", "Sie zeigen dem Modell, welche Teile besonders wichtig sind und Vorrang haben", "Sie sind ein Pflichtformat; ohne sie liest das Modell eingefügte Texte nicht"],
      "So weiß die KI, was Anweisung ist und was der zu bearbeitende Text."),
  ]);
  add("k2-format", [
    mc("Du willst die Antwort direkt in Excel übernehmen. Welche Formatvorgabe passt?",
      ["„Als Tabelle mit den Spalten Artikel, Menge, Preis; Preise ohne Euro-Zeichen.“", "„Als übersichtliche Liste mit Spiegelstrichen, eine Zeile pro Artikel.“", "„Als Fließtext, den ich danach in Excel in Spalten aufteilen kann.“", "„Als Tabelle, so wie du es für sinnvoll hältst.“"],
      "Ein klar vorgegebenes Tabellenformat lässt sich direkt kopieren."),
    mc("Wie bekommst du eine kurze Antwort am zuverlässigsten?",
      ["Eine konkrete Grenze nennen, z. B. „höchstens 5 Stichpunkte“", "„Bitte kurz“ schreiben und die Temperatur auf null setzen", "„Fasse dich so kurz wie irgend möglich“ ans Ende stellen", "Einen Nachdenk-Modus wählen, der überflüssige Sätze streicht"],
      "Konkrete Grenzen (Anzahl Stichpunkte, Sätze, Wörter) wirken besser als vage Wünsche."),
    multi("Welche Angaben steuern vor allem den Ton eines Textes?", ["Die Zielgruppe (Kunde, Chef, Kollege)", "Die gewünschte Wirkung (freundlich, bestimmt)", "Die Schriftart im Mailprogramm", "Die maximale Wortzahl", "Die Gliederung in Absätze"], [0, 1], "Ton = <b>wie</b> etwas klingt: abhängig von Zielgruppe, gewünschter Wirkung und Anrede.<br>Wortzahl und Gliederung sind Format.<br>Die Schriftart ist Darstellung, kein Ton."),
  ]);
  add("k2-iterieren", [
    mc("Der erste Entwurf passt nicht ganz. Was ist meist der beste nächste Schritt?",
      ["Konkret sagen, was bleiben soll und was sich ändern muss", "Den gleichen Prompt erneut senden, bis eine passende Variante kommt", "Einen neuen Chat ohne den alten Kontext beginnen und neu formulieren", "Ein Daumen-runter geben, damit das Modell den Fehler selbst erkennt"],
      "Gezieltes Feedback („kürzer, Absatz 2 sachlicher, Beispiel ergänzen“) bringt dich am schnellsten ans Ziel."),
    mc("Was bringt die Bitte „Stell mir erst Rückfragen, bevor du antwortest“?",
      ["Das Modell holt fehlende Informationen ein, statt Annahmen zu treffen", "Das Modell prüft zuerst, ob die Frage überhaupt sinnvoll beantwortbar ist", "Das Modell wechselt danach automatisch in den gründlicheren Nachdenk-Modus", "Die Antwort wird kürzer, weil alle unklaren Punkte schon vorher geklärt sind"],
      "Gerade bei größeren Aufgaben spart das Umwege."),
    mc("Du hast nach mehreren Runden ein gutes Ergebnis. Was lohnt sich jetzt?",
      ["Den finalen Prompt mit Platzhaltern als Vorlage speichern", "Den Chat aufbewahren, weil das Modell das Ergebnis jetzt gelernt hat", "Dem Modell danken, damit es künftig ähnlich gut antwortet", "Das Ergebnis mit Daumen hoch bewerten, damit es als Vorlage gilt"],
      "Gute Prompts sind wiederverwendbar. So musst du beim nächsten Mal nicht wieder iterieren."),
  ]);
  add("k2-vorlagen", [
    mc("Wofür sind Projekt-Anweisungen (z. B. in einem Claude-Projekt) gut?",
      ["Feste Vorgaben gelten automatisch für alle Chats in diesem Projekt", "Das Modell wird für dieses Projekt mit den Anweisungen nachtrainiert", "Sie gelten für alle Chats im Konto, auch außerhalb des Projekts", "Sie ersetzen persönliche Einstellungen und Memory vollständig"],
      "So musst du Rolle, Stil und Regeln nicht jedes Mal neu schreiben."),
    mc("Was gehört in eine gute Prompt-Vorlage?",
      ["Feste Bausteine plus Platzhalter wie [THEMA] für das, was sich ändert", "Möglichst viele Beispiele, damit das Modell jeden Fall abdeckt", "Der komplette Verlauf des Chats, in dem der Prompt entstanden ist", "Nur die Aufgabe; Rolle und Format ergänzt das Modell selbst"],
      "Platzhalter machen die Vorlage für viele Fälle nutzbar."),
    multi("Welche Infos passen in dauerhafte Anweisungen, die für alle Chats gelten?", ["Bevorzugte Sprache und Antwortstil", "Dein Vorwissen, z. B. „Excel und SQL ja, Programmieren neu“", "Die Aufgabe des heutigen Chats", "Die Zugangsdaten zu deinem Mailkonto, damit die KI Mails lesen kann", "Der Text, den du gerade überarbeiten willst"], [0, 1], "Dauerhaft gehört hinein, was <b>immer</b> gilt: Sprache, Stil, Vorwissen, Umgang mit Unsicherheit.<br>Die heutige Aufgabe und das aktuelle Material gehören in den jeweiligen Chat.<br>Zugangsdaten gehören nie in Anweisungen; dafür gibt es Connectors mit eigener Anmeldung."),
  ]);
  add("k3-assistenten", [
    mc("Du willst wissen, was ein Produkt heute kostet. Worauf achtest du bei der KI?",
      ["Dass sie per Websuche nachschaut und eine Quelle nennt", "Dass sie den Preis mit genauem Datum angibt", "Dass sie das neueste Modell mit aktuellem Stichtag nutzt", "Dass sie im Nachdenk-Modus gründlich überlegt"],
      "Preise ändern sich. Ohne Websuche antwortet das Modell aus alten Trainingsdaten."),
    mc("Warum lohnt es sich, wichtige Ergebnisse mit einer zweiten KI oder Quelle zu prüfen?",
      ["Verschiedene Systeme und Quellen machen unterschiedliche Fehler", "Eine zweite KI kennt die richtige Antwort mit höherer Sicherheit", "Zwei übereinstimmende KI-Antworten beweisen, dass sie stimmen", "Eine KI kann ihre eigenen Fehler grundsätzlich nicht erkennen"],
      "Ein Gegencheck fängt Halluzinationen und Lücken ab, besonders bei Fakten, Recht und Zahlen."),
    mc("Was gilt für die Modelle und Funktionen der großen KI-Assistenten?",
      ["Sie ändern sich laufend, deshalb aktuelle Infos nachprüfen", "Funktionen bleiben gleich, nur die Modelle werden ausgetauscht", "Alle Anbieter bieten inzwischen dieselben Funktionen an", "Was einmal kostenlos war, bleibt bei allen Anbietern kostenlos"],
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
    mc("Woran merkst du am besten, ob du ein Thema wirklich verstanden hast?",
      ["Du kannst es selbst in eigenen Worten erklären und anwenden", "Die KI-Erklärung kam dir beim Lesen völlig logisch vor", "Du erkennst die Fachbegriffe wieder, wenn du sie liest", "Du hast die Zusammenfassung zweimal durchgearbeitet"],
      "Selbst erklären (Feynman-Methode) deckt Lücken auf. Lass die KI deine Erklärung prüfen."),
    mc("Welcher Prompt hilft beim Verstehen am meisten?",
      ["„Erklär es einfach und frag mich danach ab, ob ich es verstanden habe.“", "„Erklär es ausführlich, mit allen Details, Ausnahmen und Sonderfällen.“", "„Gib mir eine kurze Zusammenfassung, die ich auswendig lernen kann.“", "„Erklär es mir dreimal hintereinander mit unterschiedlichen Worten.“"],
      "Erklärung plus Abfrage macht aus passivem Lesen aktives Lernen."),
    mc("Die Erklärung der KI ist dir zu abstrakt. Was hilft?",
      ["Um ein konkretes Beispiel aus deinem Alltag bitten, z. B. aus der Produktion", "Um eine noch genauere Fachdefinition mit allen Fachbegriffen bitten", "Dieselbe Erklärung erneut erzeugen lassen, bis sie passt", "Um eine längere Erklärung mit mehr Hintergrundwissen bitten"],
      "Bekannte Beispiele machen abstrakte Begriffe greifbar."),
  ]);
  add("k4-ueben", [
    mc("Welche Lernmethode ist laut Lernforschung besonders wirksam?",
      ["Sich selbst abfragen, verteilt über mehrere Tage", "Den Stoff mehrmals hintereinander gründlich lesen", "Wichtige Stellen markieren und Zusammenfassungen schreiben", "Alles am Stück lernen, damit der Zusammenhang erhalten bleibt"],
      "Abrufen aus dem Gedächtnis (Testing-Effekt) und verteiltes Wiederholen wirken nachweislich besser als reines Wiederlesen."),
    mc("Die KI erstellt dir Übungsaufgaben mit Lösungen. Worauf achtest du?",
      ["Die Lösungen stichprobenartig selbst prüfen, KI kann sich verrechnen", "Die Lösungen sind sicher richtig, wenn die KI sie selbst erstellt hat", "Nur Aufgaben ohne Rechenweg nutzen, die sind fehlerfrei", "Die KI bitten, die eigenen Lösungen zu bestätigen"],
      "Gerade bei Mathe und Statistik können KI-Lösungen falsch sein."),
  ]);
  add("k4-lesen", [
    mc("Wie nutzt du KI beim Durcharbeiten eines Studienhefts am sinnvollsten?",
      ["Erst selbst lesen, dann Fragen klären und dich abfragen lassen", "Erst die KI-Zusammenfassung lesen, dann nur Unklares im Heft", "Die KI das Heft in Karteikarten umwandeln lassen und nur diese lernen", "Das Heft von der KI vorlesen lassen und nebenbei mitschreiben"],
      "Die Zusammenfassung ersetzt das Verstehen nicht. Prüfungen fragen Details aus dem Heft."),
    mc("Die KI fasst ein Kapitel zusammen und nennt eine Formel, die du im Heft nicht findest. Was tust du?",
      ["Im Heft nachprüfen; im Zweifel gilt die Quelle, nicht die KI", "Die Formel übernehmen, weil die KI sie aus anderen Quellen kennt", "Die KI fragen, ob die Formel stimmt, und ihr dann folgen", "Die Formel als Zusatzwissen lernen, schaden kann sie nicht"],
      "Maßgeblich sind deine Studienunterlagen, nicht die KI."),
    mc("Wofür eignet sich eine KI beim Lesen besonders?",
      ["Unbekannte Fachbegriffe mit Beispielen erklären lassen", "Seitenzahlen und Zitate für die Hausarbeit liefern lassen", "Das Kapitel ersetzen, wenn die Zusammenfassung gut ist", "Prüfen lassen, was genau in der Klausur drankommt"],
      "Begriffe klären, Beispiele erfragen, Verständnisfragen stellen: dafür ist KI stark."),
  ]);
  add("k4-fair", [
    mc("Wo findest du, was bei Hausarbeiten mit KI erlaubt ist?",
      ["In den Vorgaben des Moduls und den Hinweisen der Hochschule", "In den Nutzungsbedingungen des KI-Anbieters", "In einer Antwort der KI auf die Frage, was erlaubt ist", "In Erfahrungsberichten anderer Studierender"],
      "Die Regeln legt deine Hochschule fest. Im Zweifel beim Lehrstuhl nachfragen."),
    mc("Was ist bei einer Online-Klausur ohne erlaubte Hilfsmittel mit KI?",
      ["KI zu nutzen wäre ein Täuschungsversuch", "Erlaubt, solange man nur Begriffe nachschlägt", "Erlaubt, wenn man die Antworten selbst umformuliert", "Erlaubt, weil KI kein Hilfsmittel im Sinne der Ordnung ist"],
      "Was nicht ausdrücklich erlaubt ist, ist in Prüfungen tabu. Das kann bis zum Nichtbestehen führen."),
  ]);
  add("k5-verstehen", [
    mc("Wie lässt du dir fremden Code am besten erklären?",
      ["Zeile für Zeile erklären lassen, dann selbst die Ausgabe vorhersagen", "Eine kurze Zusammenfassung des ganzen Programms geben lassen", "Den Code zuerst von der KI verbessern lassen und dann lesen", "Fragen, ob der Code gut ist, und ihn bei einem Ja übernehmen"],
      "Erklären lassen plus eigene Vorhersage trainiert genau das Code-Lesen aus den C#-Lektionen."),
    mc("Die KI erklärt einen Codeabschnitt. Wie prüfst du, ob die Erklärung stimmt?",
      ["Den Code ausführen und das Ergebnis mit der Erklärung vergleichen", "Die KI fragen, ob ihre Erklärung wirklich ganz sicher stimmt", "Eine zweite Erklärung erzeugen lassen und beide vergleichen", "Der Erklärung vertrauen, wenn sie gut und logisch begründet ist"],
      "Ausführen ist der beste Faktencheck beim Programmieren."),
    mc("Welche Info hilft der KI, Code passend zu erklären?",
      ["Dein Vorwissen, z. B. „Ich kenne VBA, C# ist neu für mich“", "Die gewünschte Länge der Erklärung in Wörtern", "Die Bitte, dass die Erklärung fehlerfrei sein soll", "Den Namen der Entwicklungsumgebung, die du nutzt"],
      "Mit deinem Vorwissen kann die KI Brücken bauen, etwa von VBA zu C#."),
  ]);
  add("k5-debuggen", [
    mc("Was gibst du der KI mit, wenn dein Programm einen Fehler wirft?",
      ["Fehlermeldung, betroffenen Code und erwartetes Verhalten", "Den gesamten Code des Projekts, damit nichts fehlt", "Nur die Fehlermeldung, weil der Code eher ablenkt", "Eine grobe Beschreibung, wann der Fehler auftritt"],
      "Fehlermeldung, Code und erwartetes Verhalten: damit kann die KI die Ursache eingrenzen."),
    mc("Die KI schlägt eine Korrektur vor. Was tust du danach?",
      ["Testen und verstehen, warum der Fehler auftrat", "Übernehmen, wenn der Fehler danach weg ist", "Die KI die Korrektur selbst bewerten lassen", "Die Korrektur gleich auf ähnliche Stellen übertragen"],
      "Nur wer die Ursache versteht, macht den Fehler nicht wieder."),
    mc("Ein Fix der KI behebt den Fehler, erzeugt aber einen neuen. Was ist sinnvoll?",
      ["Schritt zurück, Problem verkleinern und gezielt testen", "Weitere Fixes anfordern, bis keine Fehler mehr kommen", "Den ganzen Code von der KI neu schreiben lassen", "Ein anderes Modell fragen und dessen Fix übernehmen"],
      "Kleine Schritte und Tests verhindern, dass sich Fehler stapeln."),
  ]);
  add("k5-bauen", [
    mc("Wie baust du mit KI am besten ein größeres Programm?",
      ["In kleinen Schritten: planen, ein Teil bauen, testen, dann der nächste", "Alles in einem ausführlichen Prompt beschreiben und auf einmal bauen lassen", "Erst den ganzen Code erzeugen lassen und dann alles zusammen testen", "Mehrere Modelle denselben Code schreiben lassen und den besten nehmen"],
      "Kleine Schritte halten den Überblick und Fehler bleiben klein."),
    mc("Warum solltest du Code, den die KI geschrieben hat, trotzdem verstehen?",
      ["Du musst ihn später ändern, prüfen und in Prüfungen selbst schreiben", "KI-Code läuft meist nur auf dem Rechner, auf dem er erzeugt wurde", "Code ohne Verständnis ist rechtlich nicht dein eigener", "KI-Code ist fast immer langsamer als selbst geschriebener"],
      "Im Studium musst du selbst programmieren können. KI ist Werkzeug, kein Ersatz."),
    mc("Was gehört in einen guten Bau-Prompt?",
      ["Ziel, Sprache, Eingaben und Ausgaben, Beispiele, Grenzen", "Eine ausführliche Beschreibung des Designs und der Farben", "Der Wunsch nach sauberem, fehlerfreiem Code", "Die Zahl der Codezeilen, die das Programm haben soll"],
      "Je klarer die Anforderungen, desto brauchbarer das Ergebnis."),
  ]);
  add("k5-sicher", [
    mc("Die KI schlägt ein Paket (Bibliothek) vor, das du nicht kennst. Was prüfst du?",
      ["Ob es das Paket wirklich gibt und wer es pflegt", "Ob der Code der KI danach fehlerfrei läuft", "Ob die KI das Paket schon öfter empfohlen hat", "Ob der Paketname professionell klingt"],
      "KIs erfinden manchmal Paketnamen. Angreifer registrieren solche Namen mit Schadcode."),
    mc("Darf ein API-Schlüssel direkt im Code stehen, den du auf GitHub hochlädst?",
      ["Nein, er gehört in Umgebungsvariablen oder einen Secret-Speicher", "Ja, wenn er in einer eigenen Konfigurationsdatei im Projekt steht", "Ja, solange das Repository nur sehr wenige Besucher hat", "Ja, wenn man ihn kurz nach dem Hochladen wieder löscht"],
      "Öffentliche Schlüssel werden automatisch gefunden und missbraucht. Das kann Geld kosten."),
  ]);
  add("k6-agent", [
    mc("Was unterscheidet einen Agenten von einem normalen Chat?",
      ["Er arbeitet ein Ziel in Schritten ab und kann Aktionen ausführen", "Er gibt eine einzelne, besonders ausführliche und gründliche Antwort", "Er ist durch eingebaute Freigaben vor eigenen Fehlern geschützt", "Er nutzt grundsätzlich ein anderes, stärkeres Modell als der Chat"],
      "Planen, handeln, beobachten, anpassen: das ist die Agenten-Schleife."),
    mc("Welche Aufgabe passt gut zu einem Agenten?",
      ["Mehrere Webseiten recherchieren, vergleichen und eine Tabelle erstellen", "Einen langen Absatz in einen freundlicheren, lockereren Ton umformulieren", "Einen schwierigen Fachbegriff in einfachen Worten mit Beispiel erklären", "Eine einzelne, aber sehr knifflige Rechenaufgabe Schritt für Schritt lösen"],
      "Agenten lohnen sich bei mehrstufigen Aufgaben mit Werkzeugen."),
    mc("Warum solltest du Agenten bei wichtigen Aktionen (Senden, Kaufen, Löschen) bestätigen lassen?",
      ["Fehler oder manipulierte Inhalte hätten sonst echte Folgen", "Agenten führen Aktionen sonst häufig doppelt aus", "Ohne Bestätigung arbeitet der Agent deutlich langsamer", "Agenten dürfen rechtlich grundsätzlich nicht allein handeln"],
      "Human in the Loop: Der Mensch entscheidet bei folgenreichen Schritten."),
  ]);
  add("k6-tools", [
    mc("Was ist MCP (Model Context Protocol)?",
      ["Ein Protokoll, über das Assistenten Werkzeuge und Datenquellen nutzen", "Eine Methode, um das Kontextfenster eines Modells zu vergrößern", "Ein Standard, um Modelle verschiedener Anbieter zu vergleichen", "Eine Schnittstelle, um Modelle lokal ohne Internet zu betreiben"],
      "Über MCP-Server bekommt eine KI Werkzeuge, z. B. Zugriff auf Kalender, Dateien oder Lovable."),
    mc("Du verbindest eine KI mit deinem E-Mail-Postfach. Was ist das größte Risiko?",
      ["Manipulierte Mails könnten versteckte Anweisungen enthalten (Prompt Injection)", "Die KI lernt aus den Mails und gibt deren Inhalte an andere Nutzer weiter", "Die Mails werden durch die Verbindung dauerhaft unverschlüsselt gespeichert", "Das Postfach wird bei jeder Anfrage komplett kopiert und dadurch langsam"],
      "Inhalte von außen sind Daten, keine Befehle. Gute Systeme fragen vor dem Senden nach."),
    mc("Nach welchem Prinzip gibst du Connectors Rechte?",
      ["Nur so viel Zugriff wie für die Aufgabe nötig", "Vollzugriff, damit der Assistent nichts übersieht", "Lesezugriff genügt, Schreibrechte braucht man nie", "Die Rechte, die der Connector beim Einrichten vorschlägt"],
      "Das Minimalprinzip aus der IT-Sicherheit gilt auch für KI-Werkzeuge."),
  ]);
  add("k6-workflows", [
    mc("Welche Aufgabe eignet sich gut für eine geplante, wiederkehrende KI-Aufgabe?",
      ["Ein tägliches Nachrichten-Briefing zu festen Themen", "Eine Kündigung, die einmalig verschickt werden soll", "Eine Bewerbung, die genau auf eine Stelle passen muss", "Eine einmalige Recherche für eine Kaufentscheidung"],
      "Wiederkehrend, klar beschrieben, gut prüfbar: ideal für Automatisierung."),
    mc("Was solltest du bei einem automatischen Ablauf regelmäßig tun?",
      ["Stichproben der Ergebnisse prüfen", "Ihn nach dem ersten Erfolg nicht mehr anfassen", "Ihn wöchentlich komplett neu einrichten", "Nur prüfen, ob er überhaupt gelaufen ist"],
      "Auch automatische Abläufe machen Fehler, besonders wenn sich Quellen ändern."),
  ]);
  add("k6-grenzen", [
    mc("Ein Agent soll 200 Dateien umbenennen. Was ist vorher sinnvoll?",
      ["Erst an wenigen Dateien testen und eine Sicherung haben", "Alle auf einmal umbenennen lassen, das ist am fehlerärmsten", "Die neuen Namen vorher nur grob beschreiben", "Den Agenten fragen, ob er sich sicher ist"],
      "Erst klein testen, dann skalieren. Und immer ein Backup."),
    mc("Warum sind lange, autonome Agenten-Läufe riskant?",
      ["Kleine Fehler am Anfang können sich über viele Schritte aufschaukeln", "Agenten werden mit jedem Schritt langsamer und brechen dann ab", "Lange Läufe verbrauchen das Trainingswissen und machen das Modell dümmer", "Agenten verlieren nach etwa zehn Schritten zuverlässig ihr Ziel"],
      "Je länger die Kette, desto wichtiger sind Zwischenprüfungen."),
    multi("Welche Aktion kann ein Agent ohne deine Bestätigung ausführen, ohne dass es riskant ist?", ["Eine öffentliche Webseite lesen", "E-Mails an deine Kontakte versenden", "Dateien endgültig löschen", "Ein Abo mit deiner Kreditkarte abschließen", "Freigabeeinstellungen eines Ordners auf „öffentlich“ ändern"], [0], "Nur das <b>Lesen</b> einer öffentlichen Seite verändert nichts und wirkt nicht nach außen. (Auch hier gilt: Inhalte der Seite sind Daten, keine Befehle.)<br>Senden, löschen, bezahlen und Freigaben ändern sollten immer bestätigt werden."),
  ]);
  add("k7-netz", [
    mc("Wie lernt ein neuronales Netz im Training (grob)?",
      ["Es passt seine Gewichte an, damit die Vorhersagen weniger falsch werden", "Es speichert die Trainingstexte und schlägt später gezielt darin nach", "Entwickler schreiben Regeln, die das Netz dann Schritt für Schritt übernimmt", "Es probiert zufällige Antworten aus, bis ein Mensch einer davon zustimmt"],
      "Fehler messen und Gewichte schrittweise anpassen: Das ist der Kern des Trainings."),
    mc("Was ist die Kernidee des Attention-Mechanismus im Transformer?",
      ["Jedes Token gewichtet, welche anderen Tokens im Text gerade wichtig sind", "Das Modell liest den Text strikt Wort für Wort und vergisst Früheres", "Wichtige Wörter werden im Prompt markiert und bevorzugt", "Das Modell achtet vor allem auf das letzte Wort des Prompts"],
      "So erkennt das Modell Zusammenhänge auch über weite Abstände im Text."),
    mc("Was macht ein Sprachmodell beim Antworten grundsätzlich?",
      ["Es sagt Token für Token voraus, was wahrscheinlich als Nächstes kommt", "Es plant die vollständige Antwort und gibt sie dann am Stück aus", "Es sucht die ähnlichste Antwort aus dem Training heraus", "Es übersetzt die Frage in eine Datenbankabfrage"],
      "Deshalb kann es flüssig formulieren und trotzdem Fakten erfinden."),
  ]);
  add("k7-rag", [
    mc("Warum nutzt man RAG statt alles ins Modell zu trainieren?",
      ["Dokumente lassen sich leicht aktualisieren, und Antworten können Quellen belegen", "RAG macht das Modell dauerhaft klüger als jedes zusätzliche Training", "RAG verhindert Halluzinationen vollständig, Training dagegen nicht", "Beim Training würden die Dokumente automatisch öffentlich einsehbar"],
      "RAG holt passende Abschnitte zur Laufzeit. Neue Dokumente sind sofort nutzbar."),
    mc("Was findet eine Embedding-Suche, was eine reine Stichwortsuche übersieht?",
      ["Texte mit ähnlicher Bedeutung, auch mit anderen Wörtern", "Texte mit exakt denselben Wörtern, nur deutlich schneller", "Texte, die von anderen Nutzern besonders oft aufgerufen wurden", "Texte in anderen Dateiformaten, etwa eingescannte Bilder"],
      "„Urlaub beantragen“ findet so auch „Freistellung anmelden“."),
  ]);
  add("k7-api", [
    mc("Wie werden API-Kosten bei Sprachmodellen meist berechnet?",
      ["Nach der Zahl der Tokens für Eingabe und Ausgabe", "Nach der Zahl der Anfragen im Monat", "Nach der Rechenzeit in Sekunden pro Anfrage", "Nach der Zahl der Wörter in der Antwort"],
      "Eingabe- und Ausgabe-Tokens haben meist unterschiedliche Preise. Aktuelle Preise immer beim Anbieter prüfen."),
    mc("Wann ist Fine-Tuning eher sinnvoll als ein guter Prompt oder RAG?",
      ["Wenn ein spezielles Format oder ein Stil tausendfach gebraucht wird", "Wenn sich die Fakten häufig ändern und immer aktuell sein müssen", "Wenn jede Antwort mit nachprüfbaren Quellen belegt werden soll", "Wenn nur sehr wenige Beispiele als Trainingsdaten vorhanden sind"],
      "Für aktuelles Wissen ist RAG besser. Fine-Tuning lohnt sich für Stil und Format bei großen Mengen."),
    mc("Warum ein günstigeres, kleineres Modell wählen?",
      ["Für einfache Aufgaben reicht es oft und spart Kosten und Zeit", "Kleine Modelle halluzinieren in der Regel seltener als große", "Kleine Modelle haben meist einen neueren Wissensstand", "Kleine Modelle folgen langen Anweisungen genauer als große"],
      "Das passende Modell für die Aufgabe wählen: nicht immer das größte."),
  ]);
  add("k7-evals", [
    mc("Du änderst deinen System-Prompt. Wie merkst du, ob es besser wurde?",
      ["Dieselben festen Testfälle vorher und nachher laufen lassen und vergleichen", "Ein paar neue Fragen stellen und den Gesamteindruck mit vorher vergleichen", "Das Modell selbst fragen, ob der neue System-Prompt besser geworden ist", "Den neuen Prompt in einer öffentlichen Benchmark-Rangliste testen lassen"],
      "Feste Testfälle (Evals) machen Verbesserungen messbar statt gefühlt."),
    mc("Was gehört in ein gutes Eval-Set?",
      ["Typische Fälle, Grenzfälle und Fälle, in denen die KI ablehnen soll", "Vor allem Fälle, die das Modell bereits zuverlässig löst", "Möglichst viele zufällig erzeugte, unterschiedliche Fragen", "Nur sehr schwere Fälle, an denen jedes Modell scheitert"],
      "Gerade Grenzfälle zeigen, wo eine Lösung bricht."),
  ]);
  add("k8-recht", [
    mc("Was ist der Grundansatz des EU AI Act?",
      ["Je höher das Risiko eines KI-Systems, desto strenger die Pflichten", "Alle KI-Systeme unterliegen denselben strengen Pflichten", "Nur große Modelle ab einer bestimmten Größe werden geregelt", "Geregelt wird vor allem der Export von KI aus der EU"],
      "Die Stufen reichen von verboten über hohes Risiko bis zu begrenztem und minimalem Risiko."),
    mc("Darf ich Kundendaten aus der Firma in einen privaten KI-Chat kopieren?",
      ["In der Regel nein: Personenbezogene Daten brauchen eine Rechtsgrundlage", "Ja, wenn der Anbieter verspricht, nicht mit den Daten zu trainieren", "Ja, wenn man den Chat direkt danach vollständig löscht", "Ja, wenn nur Namen und Adressen, aber keine Kontodaten enthalten sind"],
      "Die DSGVO und die Regeln deines Arbeitgebers gelten auch für KI. Im Zweifel nachfragen."),
  ]);
  add("k8-urheber", [
    mc("Du lässt ein Bild für ein Produkt generieren. Was solltest du prüfen?",
      ["Nutzungsbedingungen und ob geschützte Marken oder Figuren vorkommen", "Nur ob das Bild in ausreichend hoher Auflösung vorliegt", "Nichts, weil KI-Bilder automatisch gemeinfrei sind", "Nur ob im Prompt der Name eines Künstlers vorkam"],
      "Die Rechtslage zu KI-Inhalten ist teils noch offen. Bekannte Figuren und Logos sind tabu."),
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
      ["Betroffene müssen Entscheidungen nachvollziehen und anfechten können", "Transparente Systeme machen nachweislich weniger Fehler", "Transparenz verhindert Bias in den Trainingsdaten vollständig", "Ohne Offenlegung des Codes darf KI in der EU nicht verkauft werden"],
      "Ohne Nachvollziehbarkeit lassen sich Fehler und Diskriminierung nicht erkennen."),
  ]);
  add("k8-sicher", [
    mc("Du bekommst eine Sprachnachricht von „deinem Chef“, der dringend eine Überweisung will. Was tust du?",
      ["Über einen bekannten anderen Kanal zurückrufen und prüfen", "Überweisen, wenn die Stimme eindeutig erkennbar ist", "Per Mail antworten und um Bestätigung bitten", "Überweisen, wenn der Betrag unter der Freigabegrenze liegt"],
      "Stimmen lassen sich mit KI fälschen. Bei Geld und Dringlichkeit immer gegenprüfen."),
    mc("Woran erkennst du Phishing trotz perfekter Sprache?",
      ["Druck, Dringlichkeit, ungewöhnliche Links oder Absender, Bitte um Daten", "An Rechtschreibfehlern, die Phishing-Mails fast immer verraten", "An einem fehlenden oder verpixelten Logo im Absender der Mail", "An englischen Wörtern und ungewöhnlichen Grußformeln im Text"],
      "Mit KI sind Phishing-Mails fehlerfrei. Achte auf Inhalt und Absender, nicht auf Tippfehler."),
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
    mc("Womit beschäftigt sich die Wirtschaftsinformatik hauptsächlich?",
      ["Mit Informationssystemen in Wirtschaft und Verwaltung", "Mit der Entwicklung von Hardware für Unternehmen", "Mit der Programmierung von Buchhaltungssoftware", "Mit der Optimierung von Rechenzentren"],
      "Planung, Entwicklung, Einführung und Nutzung von Informationssystemen."),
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
      ["Das geht meist zulasten der Qualität oder gelingt nicht", "Das Team arbeitet effizienter, Qualität bleibt gleich", "Nur die Kosten steigen, der Termin hält", "Die Leistung sinkt automatisch auf den alten Umfang"],
      "Leistung, Zeit und Kosten hängen zusammen. Mehr Leistung braucht mehr Zeit oder Geld."),
    mc("Was kennzeichnet ein Projekt?",
      ["Einmalig, zeitlich begrenzt und mit klarem Ziel", "Wiederkehrend, mit festem Team und Budget", "Dauerhaft, mit eigener Abteilung", "Einmalig, aber ohne festes Ende"],
      "Die tägliche Produktion ist kein Projekt, die Einführung einer neuen Maschine schon."),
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
    mc("Was ist das Hauptziel der Normalisierung?",
      ["Redundanz vermeiden und damit Anomalien verhindern", "Abfragen durch weniger Joins beschleunigen", "Speicherplatz durch Komprimierung sparen", "Fremdschlüssel durch Primärschlüssel ersetzen"],
      "Jede Information soll nur an einer Stelle stehen."),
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
