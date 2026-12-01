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
      ["Der Chat ist so lang geworden, dass frühe Teile weniger beachtet oder abgeschnitten werden", "Die KI ist beleidigt", "Das Internet ist ausgefallen", "Die Vorgabe war verboten"],
      "Je voller das Kontextfenster, desto eher gehen frühe Details unter. Abhilfe: wichtige Vorgaben wiederholen oder einen neuen Chat mit Zusammenfassung starten."),
    mc("Was ist die beste Abhilfe, wenn ein Chat zu lang und unübersichtlich geworden ist?",
      ["Zusammenfassung erstellen lassen und damit einen neuen Chat starten", "Einfach weiterschreiben", "Alles in Großbuchstaben wiederholen", "Die KI beschimpfen"],
      "Eine kurze Zusammenfassung der Ziele, Entscheidungen und offenen Punkte nimmt das Wichtige mit, ohne den Ballast."),
    multi("Was kann zum Kontext eines Chats gehören?",
      ["Deine bisherigen Nachrichten", "Hochgeladene Dateien", "Projekt-Anweisungen", "Gedanken, die du nie aufgeschrieben hast"], [0, 1, 2],
      "Die KI sieht nur, was im Kontext steht. Was du nicht schreibst oder hochlädst, kennt sie nicht."),
  ]);
  add("k2-kontext", [
    mc("Welcher Prompt liefert vermutlich die passendere Antwort?",
      ["„Schreib eine Absage an einen Lieferanten. Wir arbeiten seit 5 Jahren zusammen und wollen das weiter tun, nur dieses Angebot ist zu teuer.“", "„Schreib eine Absage.“", "„Absage, schnell.“", "„Mach was Gutes.“"],
      "Kontext (Beziehung, Grund, Ziel) bestimmt Ton und Inhalt. Ohne ihn muss die KI raten."),
    mc("Warum helfen Beispiele (Few-Shot) im Prompt?",
      ["Die KI erkennt daran Muster für Format und Stil", "Sie machen die KI schneller", "Sie sind Pflicht", "Sie ersetzen die Aufgabe"],
      "Ein oder zwei gute Beispiele zeigen oft besser als lange Beschreibungen, was du willst."),
    mc("Wozu dienen Abgrenzungen wie ### oder XML-Tags (<text>…</text>) im Prompt?",
      ["Sie trennen Anweisung und Material klar voneinander", "Sie verschlüsseln den Text", "Sie sind nur Dekoration", "Sie verbieten Antworten"],
      "So weiß die KI, was Anweisung ist und was der zu bearbeitende Text."),
  ]);
  add("k2-format", [
    mc("Du willst die Antwort direkt in Excel übernehmen. Welche Formatvorgabe passt?",
      ["„Gib das Ergebnis als Tabelle mit den Spalten Artikel, Menge, Preis aus.“", "„Schreib einen Fließtext.“", "„Antworte als Gedicht.“", "Gar keine"],
      "Ein klar vorgegebenes Tabellenformat lässt sich direkt kopieren."),
    mc("Wie bekommst du eine kurze Antwort am zuverlässigsten?",
      ["Eine konkrete Grenze nennen, z. B. „maximal 5 Stichpunkte“", "„Bitte nicht zu lang, aber auch nicht zu kurz“", "Die Frage zweimal stellen", "Gar nichts sagen"],
      "Konkrete Grenzen (Anzahl Stichpunkte, Sätze, Wörter) wirken besser als vage Wünsche."),
    multi("Welche Angaben steuern den Ton eines Textes?",
      ["Zielgruppe (z. B. Kunde, Chef)", "Gewünschte Wirkung (freundlich, bestimmt)", "Duzen oder Siezen", "Die Schriftgröße"], [0, 1, 2],
      "Zielgruppe, Wirkung und Anrede bestimmen den Ton. Die Schriftgröße ist Formatierung, kein Ton."),
  ]);
  add("k2-iterieren", [
    mc("Der erste Entwurf passt nicht ganz. Was ist meist der beste nächste Schritt?",
      ["Konkret sagen, was geändert werden soll", "Komplett neuen Chat ohne Infos starten", "Aufgeben", "„Besser!“ schreiben"],
      "Gezieltes Feedback („kürzer, Absatz 2 sachlicher, Beispiel ergänzen“) bringt dich am schnellsten ans Ziel."),
    mc("Was bringt die Bitte „Stell mir erst Rückfragen, bevor du antwortest“?",
      ["Die KI holt fehlende Infos ein, statt zu raten", "Die Antwort wird automatisch richtig", "Nichts", "Die KI antwortet gar nicht mehr"],
      "Gerade bei größeren Aufgaben spart das Umwege."),
    mc("Du hast nach mehreren Runden ein gutes Ergebnis. Was lohnt sich jetzt?",
      ["Den finalen Prompt als Vorlage speichern", "Den Chat sofort löschen", "Alles noch einmal neu beginnen", "Nichts"],
      "Gute Prompts sind wiederverwendbar. So musst du beim nächsten Mal nicht wieder iterieren."),
  ]);
  add("k2-vorlagen", [
    mc("Wofür sind Projekt-Anweisungen (z. B. in einem Claude-Projekt) gut?",
      ["Feste Vorgaben gelten automatisch für alle Chats im Projekt", "Sie machen die KI kostenlos", "Sie verhindern Fehler komplett", "Sie ersetzen Dateien"],
      "So musst du Rolle, Stil und Regeln nicht jedes Mal neu schreiben."),
    mc("Was gehört in eine gute Prompt-Vorlage?",
      ["Feste Bausteine plus Platzhalter wie [THEMA] für das, was sich ändert", "Nur ein Wort", "Persönliche Passwörter", "Möglichst viele Rechtschreibfehler"],
      "Platzhalter machen die Vorlage für viele Fälle nutzbar."),
    multi("Welche Infos passen gut in dauerhafte Anweisungen?",
      ["Bevorzugte Sprache und Antwortstil", "Dein Fachgebiet und Vorwissen", "Wie du mit Unsicherheit umgehen willst", "Deine Bank-PIN"], [0, 1, 2],
      "Stil, Vorwissen und Regeln: ja. Geheime Zugangsdaten gehören nie in Anweisungen."),
  ]);
  add("k3-assistenten", [
    mc("Du willst wissen, was ein Produkt heute kostet. Worauf achtest du bei der KI?",
      ["Dass sie eine Websuche nutzt und Quellen nennt", "Dass sie sehr sicher klingt", "Dass sie schnell antwortet", "Auf nichts"],
      "Preise ändern sich. Ohne Websuche antwortet das Modell aus alten Trainingsdaten."),
    mc("Warum lohnt es sich, wichtige Ergebnisse mit einer zweiten KI oder Quelle zu prüfen?",
      ["Verschiedene Systeme machen unterschiedliche Fehler", "Weil eine KI immer lügt", "Weil es Pflicht ist", "Es lohnt sich nicht"],
      "Ein Gegencheck fängt Halluzinationen und Lücken ab, besonders bei Fakten, Recht und Zahlen."),
    mc("Was gilt für die Modelle und Funktionen der großen KI-Assistenten?",
      ["Sie ändern sich laufend, deshalb aktuelle Infos prüfen", "Sie bleiben jahrelang gleich", "Alle sind identisch", "Neue Versionen sind immer schlechter"],
      "Der Markt bewegt sich schnell. Was heute stimmt, kann in drei Monaten veraltet sein."),
  ]);
  add("k3-spezial", [
    mc("Du willst gezielt Fragen zu deinen eigenen Skripten beantwortet bekommen, möglichst nur aus diesen Quellen. Was passt?",
      ["Ein Werkzeug, das nur auf hochgeladene Quellen antwortet (z. B. NotebookLM oder ein Projekt mit Dateien)", "Eine reine Bild-KI", "Ein Übersetzer", "Eine Suchmaschine ohne Upload"],
      "Quellengebundene Werkzeuge verringern Halluzinationen, weil sie sich auf deine Dokumente stützen."),
    mc("Was solltest du vor dem Hochladen in ein KI-Werkzeug prüfen?",
      ["Ob persönliche oder vertrauliche Daten enthalten sind", "Ob die Datei bunt ist", "Ob sie mehr als 3 Seiten hat", "Nichts"],
      "Firmendaten und personenbezogene Daten haben in privaten KI-Konten meist nichts zu suchen."),
  ]);
  add("k4-erklaeren", [
    mc("Woran merkst du am besten, ob du ein Thema wirklich verstanden hast?",
      ["Du kannst es selbst in eigenen Worten erklären", "Die KI-Erklärung klang gut", "Du hast es einmal gelesen", "Du hast es markiert"],
      "Selbst erklären (Feynman-Methode) deckt Lücken auf. Lass die KI deine Erklärung prüfen."),
    mc("Welcher Prompt hilft beim Verstehen am meisten?",
      ["„Erklär es mir einfach und frag mich danach ab, ob ich es verstanden habe.“", "„Gib mir nur die Lösung.“", "„Schreib den Text für mich.“", "„Fass es in einem Wort zusammen.“"],
      "Erklärung plus Abfrage macht aus passivem Lesen aktives Lernen."),
    mc("Die Erklärung der KI ist dir zu abstrakt. Was hilft?",
      ["Um ein Beispiel aus deinem Alltag bitten, z. B. aus der Produktion", "Den Chat schließen", "Das Thema überspringen", "Die Erklärung auswendig lernen"],
      "Bekannte Beispiele machen abstrakte Begriffe greifbar."),
  ]);
  add("k4-ueben", [
    mc("Welche Lernmethode ist laut Lernforschung besonders wirksam?",
      ["Sich selbst abfragen statt nur wiederlesen", "Den Text fünfmal lesen", "Alles markieren", "Am Abend vor der Prüfung alles lernen"],
      "Abrufen aus dem Gedächtnis (Testing-Effekt) und verteiltes Wiederholen wirken nachweislich besser als reines Wiederlesen."),
    mc("Die KI erstellt dir Übungsaufgaben mit Lösungen. Worauf achtest du?",
      ["Die Lösungen stichprobenartig prüfen, KI kann sich verrechnen", "Alles blind glauben", "Nur die Aufgaben lesen", "Nur die Lösungen lesen"],
      "Gerade bei Mathe und Statistik können KI-Lösungen falsch sein."),
  ]);
  add("k4-lesen", [
    mc("Wie nutzt du KI beim Durcharbeiten eines Studienhefts am sinnvollsten?",
      ["Erst selbst lesen, dann Fragen klären und dich abfragen lassen", "Nur die KI-Zusammenfassung lesen", "Das Heft gar nicht öffnen", "Den Text übersetzen lassen und fertig"],
      "Die Zusammenfassung ersetzt das Verstehen nicht. Prüfungen fragen Details aus dem Heft."),
    mc("Die KI fasst ein Kapitel zusammen und nennt eine Formel, die du im Heft nicht findest. Was tust du?",
      ["Im Heft nachprüfen und im Zweifel der Quelle glauben", "Die Formel auswendig lernen", "Die Formel in der Klausur nutzen", "Nichts"],
      "Maßgeblich sind deine Studienunterlagen, nicht die KI."),
    mc("Wofür eignet sich eine KI beim Lesen besonders?",
      ["Unbekannte Fachbegriffe erklären lassen", "Die Klausur schreiben", "Die Note festlegen", "Das Heft ersetzen"],
      "Begriffe klären, Beispiele erfragen, Verständnisfragen stellen: dafür ist KI stark."),
  ]);
  add("k4-fair", [
    mc("Wo findest du, was bei Hausarbeiten mit KI erlaubt ist?",
      ["In den Vorgaben deines Moduls und der Prüfungsordnung bzw. Hinweisen der Hochschule", "In einem beliebigen Forum", "Bei der KI selbst", "Nirgends, alles ist erlaubt"],
      "Die Regeln legt deine Hochschule fest. Im Zweifel beim Lehrstuhl nachfragen."),
    mc("Was ist bei einer Online-Klausur ohne erlaubte Hilfsmittel mit KI?",
      ["KI zu nutzen wäre ein Täuschungsversuch", "Es ist erlaubt, wenn es keiner merkt", "Es ist Pflicht", "Es ist egal"],
      "Was nicht ausdrücklich erlaubt ist, ist in Prüfungen tabu. Das kann bis zum Nichtbestehen führen."),
  ]);
  add("k5-verstehen", [
    mc("Wie lässt du dir fremden Code am besten erklären?",
      ["Zeile für Zeile erklären lassen und dann selbst vorhersagen, was passiert", "Nur fragen, ob er gut ist", "Ihn ungelesen übernehmen", "Ihn löschen"],
      "Erklären lassen plus eigene Vorhersage trainiert genau das Code-Lesen aus den C#-Lektionen."),
    mc("Die KI erklärt einen Codeabschnitt. Wie prüfst du, ob die Erklärung stimmt?",
      ["Den Code ausführen und Ergebnis mit der Erklärung vergleichen", "Der Erklärung einfach glauben", "Die KI fragen, ob sie sicher ist", "Gar nicht"],
      "Ausführen ist der beste Faktencheck beim Programmieren."),
    mc("Welche Info hilft der KI, Code passend zu erklären?",
      ["Dein Vorwissen, z. B. „Ich kenne VBA, C# ist neu für mich“", "Deine Adresse", "Dein Lieblingsessen", "Keine"],
      "Mit deinem Vorwissen kann die KI Brücken bauen, etwa von VBA zu C#."),
  ]);
  add("k5-debuggen", [
    mc("Was gibst du der KI mit, wenn dein Programm einen Fehler wirft?",
      ["Die genaue Fehlermeldung, den betroffenen Code und was du erwartet hast", "Nur „geht nicht“", "Einen Screenshot vom Desktop", "Nichts"],
      "Fehlermeldung, Code und erwartetes Verhalten: damit kann die KI die Ursache eingrenzen."),
    mc("Die KI schlägt eine Korrektur vor. Was tust du danach?",
      ["Testen und verstehen, warum der Fehler auftrat", "Blind übernehmen und weitermachen", "Den alten Code wiederherstellen", "Die KI wechseln"],
      "Nur wer die Ursache versteht, macht den Fehler nicht wieder."),
    mc("Ein Fix der KI behebt den Fehler, erzeugt aber einen neuen. Was ist sinnvoll?",
      ["Schritt zurück, Problem kleiner machen und gezielt testen", "Immer weiter Fixes einfügen lassen", "Den ganzen Code neu schreiben lassen", "Aufgeben"],
      "Kleine Schritte und Tests verhindern, dass sich Fehler stapeln."),
  ]);
  add("k5-bauen", [
    mc("Wie baust du mit KI am besten ein größeres Programm?",
      ["In kleinen Schritten: planen, ein Teil bauen, testen, dann der nächste", "Alles in einem Riesen-Prompt", "Ohne Plan drauflos", "Nur fertigen Code kopieren"],
      "Kleine Schritte halten den Überblick und Fehler bleiben klein."),
    mc("Warum solltest du Code, den die KI geschrieben hat, trotzdem verstehen?",
      ["Weil du ihn später ändern, prüfen und in Prüfungen selbst schreiben musst", "Weil KI-Code nie funktioniert", "Muss man nicht", "Weil es verboten ist"],
      "Im Studium musst du selbst programmieren können. KI ist Werkzeug, kein Ersatz."),
    mc("Was gehört in einen guten Bau-Prompt?",
      ["Ziel, Sprache, Eingaben und Ausgaben, Beispiele, Grenzen", "Nur „Bau mir eine App“", "Nur der Name der App", "Nur Farben"],
      "Je klarer die Anforderungen, desto brauchbarer das Ergebnis."),
  ]);
  add("k5-sicher", [
    mc("Die KI schlägt ein Paket (Bibliothek) vor, das du nicht kennst. Was prüfst du?",
      ["Ob es das Paket wirklich gibt und es vertrauenswürdig ist", "Nichts, KI irrt nie", "Nur die Farbe des Logos", "Ob der Name lustig ist"],
      "KIs erfinden manchmal Paketnamen. Angreifer registrieren solche Namen mit Schadcode."),
    mc("Darf ein API-Schlüssel direkt im Code stehen, den du auf GitHub hochlädst?",
      ["Nein, Schlüssel gehören in geschützte Umgebungsvariablen oder Secret-Speicher", "Ja, das ist üblich", "Ja, wenn das Repo neu ist", "Nur am Wochenende"],
      "Öffentliche Schlüssel werden automatisch gefunden und missbraucht. Das kann Geld kosten."),
  ]);
  add("k6-agent", [
    mc("Was unterscheidet einen Agenten von einem normalen Chat?",
      ["Er arbeitet ein Ziel in mehreren Schritten ab und nutzt dabei Werkzeuge", "Er ist immer kostenlos", "Er macht nie Fehler", "Er braucht keinen Strom"],
      "Planen, handeln, beobachten, anpassen: das ist die Agenten-Schleife."),
    mc("Welche Aufgabe passt gut zu einem Agenten?",
      ["Mehrere Webseiten recherchieren, Ergebnisse vergleichen und eine Tabelle erstellen", "Eine einzelne Ja-Nein-Frage", "Ein Wort übersetzen", "Die Uhrzeit nennen"],
      "Agenten lohnen sich bei mehrstufigen Aufgaben mit Werkzeugen."),
    mc("Warum solltest du Agenten bei wichtigen Aktionen (Senden, Kaufen, Löschen) bestätigen lassen?",
      ["Weil Fehler oder manipulierte Inhalte sonst echte Folgen haben", "Weil es schneller geht", "Weil Agenten nichts dürfen", "Muss man nicht"],
      "Human in the Loop: Der Mensch entscheidet bei folgenreichen Schritten."),
  ]);
  add("k6-tools", [
    mc("Was ist MCP (Model Context Protocol)?",
      ["Ein offener Standard, um KI-Assistenten an Apps und Datenquellen anzuschließen", "Ein Virenscanner", "Eine Programmiersprache", "Ein KI-Modell"],
      "Über MCP-Server bekommt eine KI Werkzeuge, z. B. Zugriff auf Kalender, Dateien oder Lovable."),
    mc("Du verbindest eine KI mit deinem E-Mail-Postfach. Was ist das größte Risiko?",
      ["Manipulierte Mails könnten versteckte Anweisungen enthalten (Prompt Injection)", "Die Mails werden bunter", "Das Postfach wird größer", "Keins"],
      "Inhalte von außen sind Daten, keine Befehle. Gute Systeme fragen vor dem Senden nach."),
    mc("Nach welchem Prinzip gibst du Connectors Rechte?",
      ["Nur so viel Zugriff wie für die Aufgabe nötig", "Immer Vollzugriff", "Zufällig", "Gar keine Rechte, dann geht nichts"],
      "Das Minimalprinzip aus der IT-Sicherheit gilt auch für KI-Werkzeuge."),
  ]);
  add("k6-workflows", [
    mc("Welche Aufgabe eignet sich gut für eine geplante, wiederkehrende KI-Aufgabe?",
      ["Ein tägliches Nachrichten-Briefing zu festen Themen", "Eine einmalige Geburtstagskarte", "Ein Arzttermin", "Ein Gespräch mit dem Chef"],
      "Wiederkehrend, klar beschrieben, gut prüfbar: ideal für Automatisierung."),
    mc("Was solltest du bei einem automatischen Ablauf regelmäßig tun?",
      ["Stichproben der Ergebnisse prüfen", "Nie wieder draufschauen", "Ihn jeden Tag neu bauen", "Ihn verdoppeln"],
      "Auch automatische Abläufe machen Fehler, besonders wenn sich Quellen ändern."),
  ]);
  add("k6-grenzen", [
    mc("Ein Agent soll 200 Dateien umbenennen. Was ist vorher sinnvoll?",
      ["Erst an wenigen Dateien testen und eine Sicherung haben", "Direkt alle machen lassen", "Die Dateien löschen", "Nichts"],
      "Erst klein testen, dann skalieren. Und immer ein Backup."),
    mc("Warum sind lange, autonome Agenten-Läufe riskant?",
      ["Kleine Fehler am Anfang können sich über viele Schritte aufschaukeln", "Sie sind immer illegal", "Sie sind zu schnell", "Gar nicht"],
      "Je länger die Kette, desto wichtiger sind Zwischenprüfungen."),
    multi("Welche Aktionen sollte ein Agent nur nach deiner Bestätigung ausführen?",
      ["E-Mails versenden", "Geld ausgeben", "Dateien endgültig löschen", "Eine Webseite lesen"], [0, 1, 2],
      "Lesen ist harmlos. Senden, Bezahlen und Löschen haben echte Folgen."),
  ]);
  add("k7-netz", [
    mc("Wie lernt ein neuronales Netz im Training (grob)?",
      ["Es passt seine Gewichte an, damit seine Vorhersagen weniger falsch sind", "Es liest Regeln aus einem Handbuch", "Ein Mensch tippt jede Antwort ein", "Gar nicht"],
      "Fehler messen und Gewichte schrittweise anpassen: Das ist der Kern des Trainings."),
    mc("Was ist die Kernidee des Attention-Mechanismus im Transformer?",
      ["Jedes Token kann gewichten, welche anderen Tokens im Text gerade wichtig sind", "Das Modell schaut nur auf das letzte Wort", "Er macht das Modell kleiner", "Er speichert Passwörter"],
      "So erkennt das Modell Zusammenhänge auch über weite Abstände im Text."),
    mc("Was macht ein Sprachmodell beim Antworten grundsätzlich?",
      ["Es sagt Token für Token voraus, was wahrscheinlich als Nächstes kommt", "Es schlägt in einer Datenbank mit allen Antworten nach", "Es ruft einen Menschen an", "Es würfelt komplett zufällig"],
      "Deshalb kann es flüssig formulieren und trotzdem Fakten erfinden."),
  ]);
  add("k7-rag", [
    mc("Warum nutzt man RAG statt alles ins Modell zu trainieren?",
      ["Dokumente lassen sich leicht aktualisieren und Antworten mit Quellen belegen", "Weil Training verboten ist", "RAG ist immer gratis", "Weil Modelle keine Texte verstehen"],
      "RAG holt passende Abschnitte zur Laufzeit. Neue Dokumente sind sofort nutzbar."),
    mc("Was findet eine Embedding-Suche, was eine reine Stichwortsuche übersieht?",
      ["Texte mit ähnlicher Bedeutung, auch mit anderen Wörtern", "Nur exakt gleiche Wörter", "Nur Bilder", "Nur Zahlen"],
      "„Urlaub beantragen“ findet so auch „Freistellung anmelden“."),
  ]);
  add("k7-api", [
    mc("Wie werden API-Kosten bei Sprachmodellen meist berechnet?",
      ["Nach Anzahl der Tokens für Eingabe und Ausgabe", "Pauschal pro Jahr", "Nach Anzahl der Nutzer im Büro", "Gar nicht"],
      "Eingabe- und Ausgabe-Tokens haben meist unterschiedliche Preise. Aktuelle Preise immer beim Anbieter prüfen."),
    mc("Wann ist Fine-Tuning eher sinnvoll als ein guter Prompt oder RAG?",
      ["Wenn ein sehr spezielles Format oder ein Stil dauerhaft und tausendfach gebraucht wird", "Wenn sich Fakten täglich ändern", "Immer zuerst", "Nie"],
      "Für aktuelles Wissen ist RAG besser. Fine-Tuning lohnt sich für Stil und Format bei großen Mengen."),
    mc("Warum ein günstigeres, kleineres Modell wählen?",
      ["Für einfache Aufgaben reicht es oft und spart Kosten und Zeit", "Es ist immer klüger", "Es halluziniert nie", "Es hat mehr Wissen"],
      "Das passende Modell für die Aufgabe wählen: nicht immer das größte."),
  ]);
  add("k7-evals", [
    mc("Du änderst deinen System-Prompt. Wie merkst du, ob es besser wurde?",
      ["Dieselben festen Testfälle vorher und nachher laufen lassen und vergleichen", "Einmal kurz ausprobieren", "Die KI fragen, ob es besser ist", "Gar nicht"],
      "Feste Testfälle (Evals) machen Verbesserungen messbar statt gefühlt."),
    mc("Was gehört in ein gutes Eval-Set?",
      ["Typische Fälle, schwierige Grenzfälle und Fälle, in denen die KI ablehnen soll", "Nur ein einziger leichter Fall", "Nur zufällige Wörter", "Nur Fälle, die schon klappen"],
      "Gerade Grenzfälle zeigen, wo eine Lösung bricht."),
  ]);
  add("k8-recht", [
    mc("Was ist der Grundansatz des EU AI Act?",
      ["KI-Systeme werden nach Risiko eingestuft, je höher das Risiko, desto strenger die Pflichten", "Alle KI ist verboten", "Es gibt keine Regeln", "Nur Chatbots werden geregelt"],
      "Die Stufen reichen von verboten über hohes Risiko bis zu begrenztem und minimalem Risiko."),
    mc("Darf ich Kundendaten aus der Firma in einen privaten KI-Chat kopieren?",
      ["In der Regel nein, personenbezogene Daten brauchen eine Rechtsgrundlage und klare Regeln im Betrieb", "Ja, immer", "Ja, wenn der Chat privat ist", "Ja, wenn es schnell gehen muss"],
      "Die DSGVO und die Regeln deines Arbeitgebers gelten auch für KI. Im Zweifel nachfragen."),
  ]);
  add("k8-urheber", [
    mc("Du lässt ein Bild für ein Produkt generieren. Was solltest du prüfen?",
      ["Die Nutzungsbedingungen des Anbieters und ob geschützte Marken oder Figuren vorkommen", "Nur die Auflösung", "Nichts, KI-Bilder sind immer frei", "Die Farbe"],
      "Die Rechtslage zu KI-Inhalten ist teils noch offen. Bekannte Figuren und Logos sind tabu."),
    mc("Du lässt dir von einer KI einen Text für deine App-Beschreibung schreiben. Was ist sinnvoll?",
      ["Inhalt prüfen, anpassen und keine fremden Texte wörtlich übernehmen", "Ungeprüft veröffentlichen", "Den Text einer Konkurrenz-App kopieren lassen", "Gar nichts"],
      "Du bist für veröffentlichte Inhalte verantwortlich, auch wenn sie von einer KI stammen."),
    mc("Gilt eine von KI erzeugte Antwort automatisch als richtig zitierfähige Quelle?",
      ["Nein, zitiert werden die Originalquellen, die du selbst geprüft hast", "Ja, immer", "Ja, wenn sie lang ist", "Ja, wenn die KI Quellen nennt"],
      "In Hausarbeiten zählen geprüfte Originalquellen. KI-Nutzung musst du nach den Regeln deiner Hochschule kennzeichnen."),
    multi("Was ist bei KI-generierten Inhalten zu beachten?",
      ["Nutzungsbedingungen des Anbieters", "Rechte Dritter (Marken, Personen, Figuren)", "Eigene Prüfung auf Fehler", "Die Lieblingsfarbe der KI"], [0, 1, 2],
      "Bedingungen, Rechte anderer und Faktencheck: diese drei Punkte gelten fast immer."),
  ]);
  add("k8-ethik", [
    mc("Eine KI sortiert Bewerbungen und bevorzugt systematisch eine Gruppe. Was steckt oft dahinter?",
      ["Verzerrte Trainingsdaten (Bias)", "Ein Stromausfall", "Ein Tippfehler im Prompt", "Zufall, das gleicht sich aus"],
      "Wenn historische Daten Vorurteile enthalten, übernimmt die KI sie."),
    mc("Warum ist Transparenz bei KI-Entscheidungen wichtig?",
      ["Betroffene müssen Entscheidungen nachvollziehen und anfechten können", "Weil es gut aussieht", "Weil KI sonst langsamer wird", "Ist sie nicht"],
      "Ohne Nachvollziehbarkeit lassen sich Fehler und Diskriminierung nicht erkennen."),
  ]);
  add("k8-sicher", [
    mc("Du bekommst eine Sprachnachricht von „deinem Chef“, der dringend eine Überweisung will. Was tust du?",
      ["Über einen bekannten, anderen Kanal zurückrufen und prüfen", "Sofort überweisen", "Antworten mit deinen Kontodaten", "Weiterleiten an alle"],
      "Stimmen lassen sich mit KI fälschen. Bei Geld und Dringlichkeit immer gegenprüfen."),
    mc("Woran erkennst du Phishing trotz perfekter Sprache?",
      ["Druck, Dringlichkeit, ungewöhnliche Links oder Absender und Bitte um Daten", "An Rechtschreibfehlern, die gibt es immer", "Gar nicht", "Am Wochentag"],
      "Mit KI sind Phishing-Mails fehlerfrei. Achte auf Inhalt und Absender, nicht auf Tippfehler."),
  ]);

  // ================= WI =================
  add("w1-unternehmen", [
    mc("Ein Betrieb will mit einem festen Budget von 50.000 € möglichst viel Werbewirkung erzielen. Welches Prinzip?",
      ["Maximumprinzip", "Minimumprinzip", "Kein ökonomisches Prinzip", "Ökologisches Prinzip"],
      "Mittel fest (50.000 €), Ergebnis maximieren: Maximumprinzip."),
    mc("Mehr Gewinn durch Billigmaterial, aber mehr Reklamationen. Was ist das?",
      ["Ein Zielkonflikt (Gewinn gegen Qualität)", "Eine Zielharmonie", "Ein Sachziel", "Kein Problem"],
      "Wenn ein Ziel auf Kosten eines anderen geht, spricht man von Zielkonflikt."),
  ]);
  add("w2-was", [
    mc("„Bei 42 € sind wir teurer als die Konkurrenz, also Rabatt prüfen.“ Was ist das?",
      ["Wissen", "Daten", "Zeichen", "Ein Prozess"],
      "Vernetzte Information, aus der man eine Handlung ableitet: Wissen."),
    mc("Womit beschäftigt sich die Wirtschaftsinformatik hauptsächlich?",
      ["Mit Informationssystemen in Unternehmen", "Mit dem Bau von Computerchips", "Nur mit Buchhaltung", "Mit Maschinenwartung"],
      "Planung, Entwicklung, Einführung und Nutzung von Informationssystemen."),
    mc("„4711“ ohne weitere Angabe. Was ist das?",
      ["Zeichen bzw. Daten ohne Bedeutung", "Wissen", "Information", "Ein Geschäftsprozess"],
      "Ohne Kontext (Artikelnummer? Preis?) fehlt die Bedeutung. Erst mit Bedeutung wird es Information."),
  ]);
  add("w2-prozesse", [
    mc("Welches BPMN-Symbol steht für den Start eines Prozesses?",
      ["Kreis (Startereignis)", "Raute", "Rechteck", "Bahn"],
      "Ereignisse (Start, Ende) sind Kreise. Ein Endereignis hat einen dicken Rand."),
    mc("Ein Auftrag wird ausgedruckt, im Lager abgetippt und dann gebucht. Was ist die Schwachstelle?",
      ["Medienbruch mit doppelter Erfassung", "Zu wenig Papier", "Zu viele Mitarbeiter", "Keine"],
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
      ["Weil ein Backup nur zählt, wenn es sich im Notfall auch zurückspielen lässt", "Weil Backups sonst verfallen", "Weil es Spaß macht", "Muss man nicht"],
      "Viele merken erst im Ernstfall, dass das Backup unvollständig oder defekt ist."),
  ]);
  add("w2-projekte", [
    mc("Der Kunde will mehr Funktionen, aber Termin und Budget bleiben gleich. Was zeigt das magische Dreieck?",
      ["Das geht meist zulasten der Qualität oder klappt nicht", "Kein Problem", "Das Projekt wird billiger", "Die Kosten sinken automatisch"],
      "Leistung, Zeit und Kosten hängen zusammen. Mehr Leistung braucht mehr Zeit oder Geld."),
    mc("Was kennzeichnet ein Projekt?",
      ["Einmalig, zeitlich begrenzt und mit klarem Ziel", "Eine Daueraufgabe ohne Ende", "Tägliche Routine", "Etwas ohne Ziel"],
      "Die tägliche Produktion ist kein Projekt, die Einführung einer neuen Maschine schon."),
    mc("In welcher Situation passt das Wasserfallmodell gut?",
      ["Die Anforderungen sind von Anfang an klar und ändern sich kaum", "Alles ist unklar", "Der Kunde will jede Woche etwas Neues", "Nie"],
      "Wasserfall lebt von festen Anforderungen. Bei Unsicherheit ist agil besser."),
  ]);

  // ================= C# =================
  add("c4-vererbung", [
    mc("Welche Schreibweise lässt Gabelstapler von Fahrzeug erben?",
      ["class Gabelstapler : Fahrzeug", "class Gabelstapler extends Fahrzeug", "class Gabelstapler inherits Fahrzeug", "class Fahrzeug : Gabelstapler"],
      "In C# steht die Oberklasse nach dem Doppelpunkt. extends ist Java."),
    mc("Mit welchen Schlüsselwörtern überschreibt man in C# eine Methode der Oberklasse?",
      ["virtual in der Oberklasse, override in der Unterklasse", "new und delete", "static und void", "public und private"],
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
      ["Die WHERE-Bedingung erst mit einem SELECT prüfen", "Nichts", "Den Server neu starten", "Alle Indizes löschen"],
      "SELECT mit derselben WHERE-Bedingung zeigt vorher, welche Zeilen betroffen sind."),
  ]);
  add("d2-relational", [
    mc("Darf ein Primärschlüssel NULL oder doppelt vorkommen?",
      ["Nein, er muss eindeutig und vorhanden sein", "Ja, beides", "Nur doppelt", "Nur NULL"],
      "Ein Primärschlüssel identifiziert jede Zeile eindeutig, also nie leer und nie doppelt."),
    mc("Was sichert die referenzielle Integrität?",
      ["Ein Fremdschlüssel verweist nur auf existierende Datensätze", "Dass Tabellen schnell sind", "Dass alle Spalten Text sind", "Dass es keine Primärschlüssel gibt"],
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
      ["Redundanz vermeiden und damit Anomalien verhindern", "Tabellen größer machen", "Mehr Spalten anlegen", "Daten verschlüsseln"],
      "Jede Information soll nur an einer Stelle stehen."),
    mc("In einer Tabelle steht bei jedem Auftrag die Kundenadresse. Der Kunde zieht um. Welches Problem droht?",
      ["Änderungsanomalie: Die Adresse muss überall geändert werden, sonst ist sie widersprüchlich", "Keins", "Löschanomalie", "Die Tabelle wird kleiner"],
      "Redundante Daten führen beim Ändern leicht zu Widersprüchen."),
  ]);
  add("d2-uml", [
    mc("Was bedeutet ein „+“ vor einer Methode im UML-Klassendiagramm?",
      ["öffentlich (public)", "privat", "geschützt", "statisch"],
      "+ public, − private, # protected."),
    mc("Ein Lager hat Regale, die Regale existieren aber auch ohne dieses Lager weiter. Welche Beziehung?",
      ["Aggregation (leere Raute)", "Komposition (gefüllte Raute)", "Vererbung", "Keine"],
      "Teile, die unabhängig weiterleben können: Aggregation. Bei Komposition sterben die Teile mit dem Ganzen."),
    mc("In welche drei Bereiche ist eine Klasse im UML-Klassendiagramm gegliedert?",
      ["Name, Attribute, Methoden", "Anfang, Mitte, Ende", "Tabelle, Spalte, Zeile", "Input, Output, Fehler"],
      "Oben der Klassenname, in der Mitte die Attribute, unten die Methoden."),
  ]);
})();
