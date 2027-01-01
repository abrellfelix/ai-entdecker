export const LEARNING_PATHS = [
  {
    "id": "starter",
    "title": "KI-Einstieg",
    "subtitle": "Kostenlos & ohne Vorkenntnisse",
    "tier": "free",
    "description": "Ideal für Freunde, Familie und alle, die ohne Abo und ohne Programmieren direkt souverän mit Gemini & Co. starten möchten.",
    "modules": [
      {
        "id": "m1-start",
        "title": "Modul 1: Sicher starten & richtig fragen",
        "subtitle": "Die wichtigsten Grundlagen, gute Prompts, Canvas und Gemini Live.",
        "tier": "free",
        "tasks": [
          {
            "id": "t-gemini-setup",
            "title": "Gemini kennenlernen & sinnvoll einrichten",
            "durationMin": 10,
            "tier": "free",
            "toolName": "Gemini App",
            "toolUrl": "https://gemini.google.com/app",
            "summary": "Öffne Gemini am Computer oder Smartphone und mache dich mit Modellwahl, Dateiupload und deinen Privatsphäre-Einstellungen vertraut.",
            "steps": [
              "Öffne gemini.google.com oder die Gemini-App auf dem Handy und melde dich mit deinem Google-Konto an.",
              "Schau dir unten im Eingabefeld das Plus-Symbol (+) für Uploads und die Werkzeuge (z. B. Canvas, Deep Research, Bilder) an.",
              "Öffne links die Einstellungen → Aktivität und entscheide bewusst, wie lange deine Verläufe gespeichert werden sollen.",
              "Merksatz für den Datenschutz: Gib niemals Passwörter, Bankdaten oder vertrauliche fremde Dokumente in einen privaten KI-Chat ein."
            ],
            "examplePrompt": "Erkläre mir in 5 einfachen Sätzen, wobei du mir im Alltag konkret helfen kannst – und nenne 3 Dinge, die ich dir lieber nicht schicken sollte.",
            "geminiAskPrompt": "Ich bin ganz neu bei Gemini und möchte sicher starten. Erkläre mir kurz und ohne Fachbegriffe die 5 wichtigsten Knöpfe und Datenschutz-Tipps für den Alltag.",
            "geminiDeepDivePrompt": "Gib mir 3 alltagstaugliche 10-Minuten-Übungen für absolute KI-Einsteiger im Haushalt, bei der Reiseplanung oder beim Einkaufen.",
            "bonusImpulses": [
              {
                "title": "Kühlschrank-Foto auswerten",
                "durationMin": 5,
                "description": "Fotografiere 4–5 Zutaten aus dem Kühlschrank und lass dir 3 schnelle Feierabend-Rezepte ohne Einkaufen vorschlagen."
              },
              {
                "title": "Verwaltungsbrief einfach erklärt",
                "durationMin": 8,
                "description": "Lass einen unverständlichen Brief (ohne persönliche Daten!) in leichtes Deutsch übersetzen und die nächsten Schritte als Checkliste listen."
              }
            ],
            "background": {
              "whyItMatters": "Moderne Sprachmodelle wie Gemini funktionieren wie extrem belesene Gesprächspartner, die Text, Bilder und Dateien anhand gelernter Muster verarbeiten. Sie schlagen jedoch nicht in einer klassischen Datenbank nach, sondern berechnen Wort für Wort die wahrscheinlichste hilfreiche Antwort. Deshalb sind ein kurzer Blick auf die Oberfläche, die Werkzeugwahl und klare Datenschutz-Gewohnheiten gleich am Anfang der beste Schutz vor Fehlern.",
              "proTip": "Nutze für unterschiedliche Themen getrennte Chats (z. B. einen für Reisen, einen für Rezepte). So bleibt der Kontext sauber, und die Antworten werden spürbar präziser.",
              "goodToKnow": "Im privaten Google-Konto solltest du keine Passwörter, Bankdaten oder vertrauliche Unterlagen Dritter hochladen. Unter „Aktivität“ kannst du Verläufe jederzeit prüfen, pausieren oder löschen."
            }
          },
          {
            "id": "t-prompting-rules",
            "title": "Die 4 Goldregeln für richtig gute Fragen",
            "durationMin": 12,
            "tier": "free",
            "toolName": "Gemini App",
            "toolUrl": "https://gemini.google.com/app",
            "summary": "Mit der Formel „Rolle + Kontext + Ziel + Format“ bekommst du sofort Antworten auf Profi-Niveau statt allgemeiner Floskeln.",
            "steps": [
              "Starte absichtlich mit einer sehr kurzen Frage wie „Gib mir Tipps für mehr Bewegung“ und beobachte die Antwort.",
              "Schreibe dieselbe Frage noch einmal mit Rolle, Kontext (dein Alltag), Ziel und Wunschformat (z. B. Tabelle).",
              "Übe das Nachbessern (Iterieren): Sag konkret, was dir nicht gefällt („Mach es kürzer, ohne Fachbegriffe, nur für zu Hause“).",
              "Notiere dir unten deinen besten Vorher-Nachher-Unterschied."
            ],
            "examplePrompt": "Du bist ein freundlicher Alltags-Coach. Ich sitze 8 Stunden am Schreibtisch und habe abends oft wenig Zeit. Erstelle mir einen realistischen 7-Tage-Bewegungsplan mit max. 15 Minuten pro Tag als übersichtliche Tabelle.",
            "geminiAskPrompt": "Zeige mir an einem eigenen Alltagsbeispiel (z. B. Urlaubsplanung oder Geschenkidee) den Unterschied zwischen einem schwachen Prompt und einem richtig guten Prompt nach der Formel Rolle + Kontext + Ziel + Format.",
            "geminiDeepDivePrompt": "Nenne mir 3 kurze Übungen, mit denen ich lerne, Antworten gezielt nachzuschärfen (z. B. Tonfall, Länge, Zielgruppe, Tabellenformat).",
            "bonusImpulses": [
              {
                "title": "E-Mail-Tonfall testen",
                "durationMin": 5,
                "description": "Lass dieselbe kurze Nachricht dreimal schreiben: herzlich für Freunde, sachlich für den Vermieter und souverän für die Arbeit."
              },
              {
                "title": "Rückfragen erlauben",
                "durationMin": 7,
                "description": "Ergänze am Ende deines Prompts: „Stelle mir erst 3 Rückfragen, bevor du antwortest.“ – staune über das Ergebnis!"
              }
            ],
            "background": {
              "whyItMatters": "Je vager eine Frage ist, desto stärker muss die KI raten, was du eigentlich brauchst – dann liefert sie automatisch sehr allgemeine Standardantworten. Die Formel „Rolle + Kontext + Ziel + Format“ steckt den Denkraum klar ab: Die KI weiß sofort, aus welcher Perspektive sie denken soll, welche Rahmenbedingungen gelten und wie du das Ergebnis direkt weiterverwenden kannst.",
              "proTip": "Betrachte die erste Antwort immer als Rohentwurf. Statt alles neu zu tippen, hake einfach im selben Chat nach („Streiche Punkt 2, mach es kürzer und gib es als Checkliste aus“).",
              "goodToKnow": "Das Nachfragen im Gespräch („Iterieren“) spart mehr Zeit als der Versuch, beim allerersten Versuch den perfekten Riesen-Prompt zu formulieren."
            }
          },
          {
            "id": "t-canvas",
            "title": "Texte & Ideen gemeinsam in Canvas verfeinern",
            "durationMin": 15,
            "tier": "free",
            "toolName": "Gemini Canvas",
            "toolUrl": "https://gemini.google.com/app",
            "summary": "Statt ewig hin- und herzukopieren, arbeitest du in Canvas direkt nebeneinander an einem lebendigen Dokument – Absatz für Absatz.",
            "steps": [
              "Wähle in Gemini im Eingabefeld das Werkzeug „Canvas“ aus.",
              "Lass einen Entwurf schreiben (z. B. eine Einladung, eine Rede zum Geburtstag oder eine Wochenend-Packliste).",
              "Markiere im rechten Canvas-Bereich einen einzelnen Absatz und ändere nur diesen (z. B. kürzer, humorvoller oder klarer).",
              "Probiere die Schaltflächen zum Anpassen von Länge und Tonfall direkt im Canvas-Editor aus."
            ],
            "examplePrompt": "Erstelle mir in Canvas eine herzliche, leicht humorvolle Einladung für ein Familien-Brunch-Wochenende inkl. Ablaufplan und Mitbring-Liste.",
            "geminiAskPrompt": "Wofür eignet sich Gemini Canvas im Vergleich zum normalen Chat besonders gut? Gib mir 5 konkrete Beispiele für Privatpersonen.",
            "geminiDeepDivePrompt": "Gib mir 3 kreative Ideen für Texte, Listen oder kleine Lernübersichten, die ich in 10 Minuten in Gemini Canvas entwerfen und feinschleifen kann.",
            "bonusImpulses": [
              {
                "title": "Interaktive Lernkartei bauen",
                "durationMin": 10,
                "description": "Bitte Canvas, ein kleines HTML-Quiz oder eine interaktive Vokabel-Seite zu deinem Wunschthema zu erstellen."
              },
              {
                "title": "Bewerbung oder Profiltext polieren",
                "durationMin": 10,
                "description": "Füge einen eigenen Text in Canvas ein und lasse ihn Satz für Satz klarer und aktiver formulieren."
              }
            ],
            "background": {
              "whyItMatters": "In normalen Chats nervt eine typische Schwäche: Wenn nur ein einziger Satz nicht passt, schreibt die KI oft den gesamten Text neu – und verändert dabei versehentlich gute Stellen. Canvas trennt Gespräch und Dokument sauber voneinander. So kannst du gezielt einzelne Absätze markieren, polieren oder umstellen, genau wie in einem gemeinsamen Texteditor.",
              "proTip": "Füge auch eigene, schon halb fertige Texte in Canvas ein und bitte gezielt um einen roten Faden, klarere Übergänge oder das Streichen von Füllwörtern.",
              "goodToKnow": "Canvas eignet sich nicht nur für E-Mails und Einladungen, sondern auch für kleine Lernübersichten, Reisepläne oder einfache interaktive Code-Vorschauen."
            }
          },
          {
            "id": "t-gemini-live",
            "title": "Gemini Live: Einfach sprechen statt tippen",
            "durationMin": 10,
            "tier": "free",
            "toolName": "Gemini App (Mobil)",
            "toolUrl": "https://gemini.google.com/app",
            "summary": "Führe auf dem Smartphone ein natürliches Sprachgespräch – du kannst Gemini sogar unterbrechen oder über die Kamera etwas zeigen.",
            "steps": [
              "Öffne die Gemini-App auf deinem Smartphone und tippe unten rechts auf das Live-Symbol (Sprachwellen).",
              "Führe ein 2-minütiges Gespräch ohne Tippen – z. B. Ideen für ein Geschenk oder das Abendessen brainstormen.",
              "Unterbrich Gemini einmal mitten im Satz und korrigiere die Richtung („Nee, eher sportlich und unter 40 Euro“).",
              "Wenn verfügbar: Teste die Kamera-Teilen-Funktion mit einem Alltagsgegenstand (z. B. Pflanze, Bedienfeld oder Buchseite)."
            ],
            "examplePrompt": "(Gesprochen) Lass uns kurz zusammen eine Überraschung für meinen besten Freund zum 40. Geburtstag überlegen – er liebt Kaffee, Wandern und Musik.",
            "geminiAskPrompt": "Gib mir 5 geniale Alltagssituationen, in denen Gemini Live (Sprache oder Kamera) schneller und hilfreicher ist als Tippen.",
            "geminiDeepDivePrompt": "Erstelle mir 3 spielerische Sprech-Übungen für Gemini Live (z. B. Fremdsprachen üben, Vorstellungsgespräch simulieren, Kochhilfe).",
            "bonusImpulses": [
              {
                "title": "5-Minuten-Sprachcoach",
                "durationMin": 5,
                "description": "Sag Gemini Live: „Übe mit mir 5 Minuten lockeres Englisch für eine Restaurant-Bestellung im Urlaub und verbessere mich freundlich.“"
              },
              {
                "title": "Spaziergangs-Brainstorming",
                "durationMin": 10,
                "description": "Lass dich beim Spaziergang zu einem Projekt befragen und lies danach im Chat die automatische Textzusammenfassung."
              }
            ],
            "background": {
              "whyItMatters": "Gemini Live ist ein multimodales Echtzeit-System: Es übersetzt Sprache nicht erst umständlich über Text und zurück, sondern verarbeitet Ton (und auf Wunsch das Kamerabild) direkt zusammen. Dadurch entstehen natürliche Dialoge mit flüssigem Sprecherwechsel – du kannst mitten im Satz unterbrechen, nachfragen oder spontan die Richtung ändern.",
              "proTip": "Sag zu Beginn kurz, wie du angesprochen werden möchtest (z. B. „Gib mir bitte sehr kurze Antworten, ich bin gerade unterwegs“). Das macht Sprachgespräche sofort angenehmer.",
              "goodToKnow": "Nach dem Gespräch findest du das Protokoll bzw. die Kernaussagen als Text im normalen Gemini-Chat – so geht unterwegs keine gute Idee verloren."
            }
          }
        ],
        "quiz": {
          "title": "Mini-Quiz: Sicher starten & richtig fragen",
          "questions": [
            {
              "question": "Welche 4 Bausteine sorgen laut Goldregel sofort für deutlich bessere KI-Antworten?",
              "options": [
                "Titel, Datum, Unterschrift und Link",
                "Rolle, Kontext, Ziel und Wunschformat",
                "Nur Großbuchstaben, Emojis, Englisch und kurze Stichwörter",
                "Immer möglichst lange PDF-Dateien ohne Beschreibung"
              ],
              "correctIndex": 1,
              "explanation": "Wenn du der KI sagst, welche Rolle sie einnehmen soll, in welcher Situation du bist, was dein Ziel ist und in welchem Format du die Antwort brauchst, triffst du sofort ins Schwarze."
            },
            {
              "question": "Was solltest du grundsätzlich NICHT in einen normalen privaten KI-Chat eingeben?",
              "options": [
                "Rezept-Ideen mit Zutaten aus dem Kühlschrank",
                "Passwörter, Bankdaten oder vertrauliche fremde Dokumente",
                "Allgemeine Fragen zu einem Reiseziel",
                "Einen selbst ausgedachten Text für eine Geburtstagskarte"
              ],
              "correctIndex": 1,
              "explanation": "Sensible Zugangsdaten, Bankdaten und fremde vertrauliche Unterlagen gehören niemals in einen privaten Chatbot."
            },
            {
              "question": "Wofür ist „Canvas“ in Gemini besonders praktisch?",
              "options": [
                "Um Musik-Downloads in MP3 umzuwandeln",
                "Um Texte oder Entwürfe direkt neben dem Chat absatzweise gezielt zu überarbeiten",
                "Um E-Mails dauerhaft automatisch zu löschen",
                "Nur für professionelle Softwareentwickler mit Kreditkarte"
              ],
              "correctIndex": 1,
              "explanation": "In Canvas kannst du einzelne Absätze markieren, umformulieren, kürzen oder erweitern, ohne jedes Mal den ganzen Text neu generieren zu lassen."
            }
          ]
        }
      },
      {
        "id": "m2-research-docs",
        "title": "Modul 2: Recherche, Bilder & eigene Dokumente",
        "subtitle": "Tief suchen mit Deep Research, eigene Assistenten (Skills), erste Bilder & Gemini Notebook.",
        "tier": "free",
        "tasks": [
          {
            "id": "t-deep-research",
            "title": "Gründliche Web-Dossiers mit Deep Research",
            "durationMin": 15,
            "tier": "free",
            "toolName": "Gemini Deep Research",
            "toolUrl": "https://gemini.google.com/app",
            "summary": "Lass Gemini Dutzende Webseiten für dich lesen, vergleichen und als sauber belegten Bericht mit Quellen zusammenfassen.",
            "steps": [
              "Wähle im Gemini-Chat das Werkzeug „Deep Research“ aus.",
              "Gib ein Thema ein, das dich gerade wirklich beschäftigt (Kaufvergleich, Urlaubsregion, Sachthema).",
              "Prüfe den vorgeschlagenen Rechercheplan und passe ihn bei Bedarf an, bevor du auf „Recherche starten“ tippst.",
              "Klicke am Ende auf eine Quellenangabe, um Fakten gegenzuprüfen – und teste den Export nach Google Docs."
            ],
            "examplePrompt": "Vergleiche die 5 besten familienfreundlichen Ausflugsziele mit Bahn-Anbindung rund um meine Region (maximal 2 Stunden Fahrt) inkl. Kosten, Dauer und Schlechtwetter-Optionen.",
            "geminiAskPrompt": "Wie kontrolliere ich einen Deep-Research-Bericht am schnellsten auf Richtigkeit, bevor ich mich darauf verlasse?",
            "geminiDeepDivePrompt": "Gib mir 3 lohnende Deep-Research-Themen für Verbraucher-Entscheidungen, Hobbys oder Weiterbildung, die mir viel Suchzeit sparen.",
            "bonusImpulses": [
              {
                "title": "Kaufberatung ohne Werbe-Blabla",
                "durationMin": 10,
                "description": "Lass ein geplantes Produkt anhand unabhängiger Tests vergleichen und gezielt nach bekannten Schwachstellen suchen."
              },
              {
                "title": "Urlaubs-Guide erstellen",
                "durationMin": 12,
                "description": "Erstelle einen 3-Tage-Städtetrip abseits der Touristenmassen inklusive Geheimtipps für Essen und beste Uhrzeiten."
              }
            ],
            "background": {
              "whyItMatters": "Eine einzelne kurze Suchanfrage liefert oft nur oberflächliche Zusammenfassungen. Deep Research arbeitet dagegen mehrstufig wie ein Recherche-Assistent: Es erstellt zuerst einen Forschungsplan, liest anschließend nacheinander Dutzende passende Webquellen, vergleicht Fakten und führt alles in einem gegliederten Bericht mit klickbaren Quellen zusammen.",
              "proTip": "Lies den vorgeschlagenen Rechercheplan vor dem Start immer 10 Sekunden quer und ergänze gezielt Ausschlusskriterien (z. B. „Nur Anbieter mit Versand nach Deutschland“ oder „Fokus auf Preise 2026/2027“).",
              "goodToKnow": "Gerade bei wichtigen Entscheidungen (Verträge, Gesundheit, Finanzen, Käufe) immer 2–3 der angegebenen Quellenlinks selbst öffnen, weil auch gute KI-Zusammenfassungen Details veralten lassen können."
            }
          },
          {
            "id": "t-skills-gems",
            "title": "Deinen ersten eigenen Assistenten (Skill / Gem) bauen",
            "durationMin": 15,
            "tier": "free",
            "toolName": "Gemini Skills / Gems",
            "toolUrl": "https://gemini.google.com/app",
            "summary": "Speichere Anweisungen für wiederkehrende Aufgaben einmal ab – statt immer wieder dasselbe zu erklären.",
            "steps": [
              "Öffne in der Gemini-Seitenleiste den Bereich für Skills (bzw. Gems – Google führt Gems schrittweise in Skills über).",
              "Lege einen neuen Helfer an, z. B. „Freundlicher Text-Korrektor“ oder „Geduldiger Erklär-Coach“.",
              "Schreibe 3–5 klare Regeln rein (Tonfall, Länge, Zielgruppe, was vermieden werden soll).",
              "Teste ihn sofort mit einer kurzen Aufgabe und passe die Anweisung einmal nach."
            ],
            "examplePrompt": "Rolle: Geduldiger Erklär-Coach. Erkläre mir jedes Thema so, dass es auch ein interessierter 14-Jähriger versteht. Nutze immer 1 Alltagsvergleich, 3 Stichpunkte und stelle mir am Ende 1 kurze Verständnisfrage.",
            "geminiAskPrompt": "Was sind die 5 nützlichsten eigenen Skills (früher Gems) für jemanden, der Gemini im Privat- und Arbeitsalltag nutzt? Schreibe mir fertige Vorlagen.",
            "geminiDeepDivePrompt": "Hilf mir dabei, einen eigenen Skill für meine wichtigste wöchentliche Routine zu entwerfen – frag mich zuerst, wobei ich am meisten Zeit verliere.",
            "bonusImpulses": [
              {
                "title": "Übersetzungs- & Tonfall-Helfer",
                "durationMin": 8,
                "description": "Bau einen Skill, der englische Texte nicht wörtlich, sondern in natürlichem, gepflegtem Deutsch wiedergibt."
              },
              {
                "title": "Familien-Rezeptplaner",
                "durationMin": 10,
                "description": "Hinterlege Essensvorlieben, Allergien und Budget – schon liefert dein Skill jede Woche passende Ideen plus Einkaufsliste."
              }
            ],
            "background": {
              "whyItMatters": "Hinter eigenen Skills (bzw. Gems) steckt ein einfaches, mächtiges Prinzip: dauerhafte Systemanweisungen. Statt in jedem neuen Chat aufs Neue Tonfall, Länge, Zielgruppe und Regeln einzutippen, hinterlegst du diese „Arbeitsbeschreibung“ einmalig. Die KI wendet sie danach bei jeder Anfrage automatisch im Hintergrund an.",
              "proTip": "Schreibe auch hinein, was die KI NICHT tun soll (z. B. „Keine Floskeln“, „Maximal 150 Wörter“, „Keine englischen Fachbegriffe ohne Erklärung“). Negativ-Regeln wirken oft am stärksten.",
              "goodToKnow": "Google führt bestehende Gems schrittweise in das noch flexiblere Skills-System über – bereits gespeicherte Assistenten werden dabei automatisch übernommen."
            }
          },
          {
            "id": "t-nano-banana-free",
            "title": "Erste Bilder erstellen & gezielt verändern",
            "durationMin": 12,
            "tier": "free",
            "toolName": "Gemini Bilder",
            "toolUrl": "https://gemini.google.com/app",
            "summary": "Generiere Grußkarten, Illustrationen oder einfache Grafiken – und verändere anschließend nur einzelne Details im Gespräch.",
            "steps": [
              "Starte in Gemini einen Chat mit „Erstelle ein Bild von …“ (oder wähle das Bild-Werkzeug).",
              "Beschreibe Motiv, Stil (z. B. Aquarell, Foto, Flat-Design), Lichtstimmung und Farben.",
              "Ändere das Ergebnis gezielt in einem zweiten Schritt („Mache das Licht wärmer und füge links eine Kaffeetasse hinzu“).",
              "Probiere ein Bild mit kurzem deutschem Text – z. B. eine Geburtstagskarte."
            ],
            "examplePrompt": "Erstelle eine liebevolle Grußkarte im modernen Aquarell-Stil mit einem fröhlichen Fuchs, der eine Kaffeetasse hält. Dezenter Text oben in sauberer Schrift: „Schönen Start in den Tag!“",
            "geminiAskPrompt": "Welche 5 Details in einer Bildbeschreibung machen KI-Bilder sofort deutlich schöner und weniger künstlich?",
            "geminiDeepDivePrompt": "Gib mir 3 spielerische Bild-Ideen für Familie und Freunde (z. B. Einladungskarte, Wallpaper, kleine Comic-Szene), die ich schrittweise bearbeiten kann.",
            "bonusImpulses": [
              {
                "title": "Wohnzimmer-Idee testen",
                "durationMin": 8,
                "description": "Lade ein Foto einer leeren Wand hoch und lass dir verschiedene Bilderrahmen oder Pflanzen-Kombinationen hineinzeichnen."
              },
              {
                "title": "Eigenen Handy-Hintergrund designen",
                "durationMin": 5,
                "description": "Erstelle ein ruhiges Hochformat-Wallpaper genau in deinen Lieblingsfarben und ohne störende Details."
              }
            ],
            "background": {
              "whyItMatters": "Moderne KI-Bildmodelle erzeugen nicht bloß fertige Zufallsgrafiken aus dem Nichts, sondern verstehen inzwischen genau, welche Bildbereiche zusammengehören. Deshalb kannst du ein generiertes (oder hochgeladenes) Bild im Gespräch schrittweise verändern: Lichtstimmung drehen, Text anpassen oder ein einzelnes Element austauschen, während der Rest weitgehend erhalten bleibt.",
              "proTip": "Nenne konkret Stil (z. B. „Aquarell“, „flache Vektor-Illustration“, „Reportagefoto“), Lichtquelle („weiches Morgenlicht von links“) und Bildformat („Querformat 16:9“ oder „Hochformat 9:16“).",
              "goodToKnow": "KI-generierte Bilder können kleine Details (z. B. Texte, Hände, Logos) manchmal falsch darstellen – prüfe vor dem Versenden oder Drucken einfach kurz alle Buchstaben und Kanten."
            }
          },
          {
            "id": "t-notebook-free",
            "title": "Gemini Notebook (ehem. NotebookLM) & Podcast",
            "durationMin": 20,
            "tier": "free",
            "toolName": "Gemini Notebook",
            "toolUrl": "https://notebook.google",
            "summary": "Lade eigene PDFs, Webseiten oder YouTube-Links hoch – die KI antwortet nur auf Basis deiner Quellen und erstellt daraus einen Audio-Podcast.",
            "steps": [
              "Öffne notebook.google und erstelle ein neues Notizbuch zu einem Thema deiner Wahl.",
              "Lade 2–3 Quellen hoch (z. B. ein PDF-Handbuch, eine Webseite oder ein längeres YouTube-Erklärvideo).",
              "Stelle eine gezielte Frage und klicke auf die kleinen Quellen-Zahlen in der Antwort – so siehst du den exakten Ursprung.",
              "Starte im Studio-Bereich einen „Audio Overview“ (Podcast auf Deutsch) und höre rein!"
            ],
            "examplePrompt": "Fasse mir die 5 wichtigsten Aussagen aus allen hochgeladenen Quellen in leicht verständlichen Stichpunkten zusammen und nenne mir Widersprüche oder offene Punkte.",
            "geminiAskPrompt": "Wann sollte ich Gemini Notebook (früher NotebookLM) statt der normalen Gemini-Chat-App verwenden?",
            "geminiDeepDivePrompt": "Gib mir 3 überraschende Einsatzideen für Gemini Notebook im Alltag (z. B. Bedienungsanleitungen, Steuer-/Vertrags-PDFs, Buchzusammenfassungen).",
            "bonusImpulses": [
              {
                "title": "Bedienungsanleitungs-Assistent",
                "durationMin": 8,
                "description": "Lade das PDF deiner Kaffeemaschine oder Waschmaschine hoch und frage blitzschnell nach Entkalkung oder Fehlercodes."
              },
              {
                "title": "Mind Map erzeugen",
                "durationMin": 5,
                "description": "Erstelle im Studio-Panel per 1 Klick eine übersichtliche Mind Map zu deinen hochgeladenen Quellen."
              }
            ],
            "background": {
              "whyItMatters": "Der größte Nachteil normaler Chatbots sind sogenannte „Halluzinationen“ – frei erfundene Details bei kniffligen Fragen. Gemini Notebook (früher NotebookLM) nutzt ein Verfahren namens „Grounding“: Es verankert jede Antwort strikt in genau den PDFs, Webseiten und Videos, die du selbst hochgeladen hast, und belegt Aussagen mit direkt klickbaren Textstellen.",
              "proTip": "Lade nicht alles auf einmal in ein einziges Riesen-Notizbuch. Ein thematisch fokussiertes Notizbuch (z. B. „Hauskauf“, „Kaffeemaschine“ oder „Italien-Urlaub“) liefert deutlich präzisere Antworten und bessere Podcasts.",
              "goodToKnow": "Auch im kostenlosen Tarif kannst du bereits eigene Dokumente analysieren, Mind Maps erstellen und deutsche Audio-Overviews (Podcasts) generieren – ideal zum Lernen unterwegs."
            }
          }
        ],
        "quiz": {
          "title": "Mini-Quiz: Recherche, Bilder & eigene Dokumente",
          "questions": [
            {
              "question": "Was ist die größte Stärke von Gemini Notebook (früher NotebookLM)?",
              "options": [
                "Es erfindet besonders frei Fantasiegeschichten",
                "Es arbeitet strikt auf Basis deiner hochgeladenen Quellen mit direkten Zitaten und erstellt z. B. Audio-Podcasts",
                "Es ersetzt dein Online-Banking",
                "Es funktioniert nur, wenn man vorher programmiert"
              ],
              "correctIndex": 1,
              "explanation": "Gemini Notebook verankert seine Antworten direkt in deinen eigenen Dokumenten und zeigt per Ziffer genau, aus welcher Quelle jede Aussage stammt."
            },
            {
              "question": "Warum sind eigene Skills (ehem. Gems) im Alltag so zeitsparend?",
              "options": [
                "Weil sie automatisch deinen Speicherplatz auf 5 TB erweitern",
                "Weil du wiederkehrende Anweisungen einmal speicherst und danach sofort loslegen kannst",
                "Weil sie alle Apps auf deinem Handy aktualisieren",
                "Weil sie ohne Internet funktionieren"
              ],
              "correctIndex": 1,
              "explanation": "Mit Skills hinterlegst du Rolle, Tonfall und Format einmalig – das spart bei jeder ähnlichen Aufgabe wiederholtes Erklären."
            },
            {
              "question": "Wie nutzt du die Bildbearbeitung in Gemini am effektivsten?",
              "options": [
                "Nach dem ersten Entwurf gezielt einzelne Details im selben Chat verändern",
                "Bei jeder Kleinigkeit ein komplett neues Konto eröffnen",
                "Nur englische Fachbegriffe ohne Satzzeichen eintippen",
                "Immer sofort alle Fotos in den Papierkorb verschieben"
              ],
              "correctIndex": 0,
              "explanation": "Schrittweises Verfeinern im selben Gespräch (z. B. Licht, Hintergrund oder ein Objekt anpassen) führt viel schneller zum Wunschbild."
            }
          ]
        }
      }
    ]
  },
  {
    "id": "pro",
    "title": "Google AI Pro",
    "subtitle": "Kreativ-Studios, Wissen & Abo-Extras",
    "tier": "pro",
    "description": "Hole das Maximum aus deinem Google AI Pro Abo heraus – inklusive 0-€-Kostenschutz, Video- und Musik-Studios sowie Google Workspace.",
    "modules": [
      {
        "id": "m3-setup-extras",
        "title": "Modul 3: Kostenschutz & versteckte Abo-Extras",
        "subtitle": "Sichere 0 € Zusatzkosten ab und aktiviere alle im Abo enthaltenen Vorteile.",
        "tier": "pro",
        "tasks": [
          {
            "id": "t-cost-safety",
            "title": "0-€-Kostenschutz prüfen (keine Überraschungen)",
            "durationMin": 8,
            "tier": "pro",
            "toolName": "Google One & Antigravity",
            "toolUrl": "https://one.google.com",
            "summary": "Vergewissere dich in 2 Minuten, dass keine automatischen Zusatzkosten entstehen können – egal wie viel du testest.",
            "steps": [
              "In Antigravity: Öffne Einstellungen → Usage. Falls dort der Block „Model Credits“ erscheint, lasse „Enable AI credit overages“ aus. (Erscheint er nicht, ist ohnehin nichts aktiv!)",
              "Merke dir: AI Credits sind reines Prepaid-Guthaben. Ohne aktiven Kauf eines Pakets bucht Google niemals automatisch extra ab.",
              "In Google Flow & Flow Music: Nutze einfach deine monatlichen Inklusiv-Credits und kaufe keine Nachfüllpakete.",
              "In Google AI Studio: Hinterlege keine bezahlte Google-Cloud-Abrechnung, solange du nichts kostenpflichtiges nutzen möchtest."
            ],
            "examplePrompt": "Erkläre mir in 3 kurzen Punkten den Unterschied zwischen einem festen Abo-Kontingent (Reset alle 5 Stunden/Wochen/Monate) und Prepaid-Credits.",
            "geminiAskPrompt": "Welche Limits in Google AI Pro setzen sich täglich, wöchentlich oder monatlich automatisch zurück – und passiert bei Limit-Ende eine automatische Abbuchung?",
            "geminiDeepDivePrompt": "Erstelle mir eine 5-Punkte-Checkliste, mit der ich ein KI-Abo sicher nutze, ohne jemals unerwartete Zusatzkosten auszulösen.",
            "bonusImpulses": [
              {
                "title": "Nutzungs-Überblick merken",
                "durationMin": 5,
                "description": "Schau einmal in Antigravity unter Settings → Usage nach, wann sich dein 5-Stunden- und dein Wochenlimit zurücksetzen."
              }
            ],
            "background": {
              "whyItMatters": "Viele Menschen zögern bei KI-Abos aus Sorge vor versteckten Minuten- oder Token-Rechnungen. Googles Consumer-Abos wie Google AI Pro arbeiten jedoch mit festen, sich automatisch zurücksetzenden Kontingenten (5-Stunden-, Wochen- oder Monatslimits). Optionale Zusatz-Credits funktionieren nach dem Prepaid-Prinzip: Ist kein Guthaben aktiv gekauft worden, pausiert die Nutzung schlicht bis zum nächsten Reset.",
              "proTip": "Wenn du in Antigravity länger arbeitest, schau gelegentlich in „Einstellungen → Usage“ nach den beiden Ringen (5-Stunden- und Wochenlimit). Für einfache Aufgaben ein schnelles Modell zu wählen, streckt dein Kontingent spürbar.",
              "goodToKnow": "Zusatzkosten entstehen nur, wenn du aktiv selbst ein Credit-Paket kaufst oder eine separate Google-Cloud-Abrechnung (Pay-as-you-go API) einrichtest. Ohne diese Schritte bleibt es sicher bei deinem Abo-Preis."
            }
          },
          {
            "id": "t-storage-family",
            "title": "5 TB Cloud-Speicher & Familienfreigabe prüfen",
            "durationMin": 10,
            "tier": "pro",
            "toolName": "Google One",
            "toolUrl": "https://one.google.com",
            "summary": "Dein Abo enthält 5 TB Speicherplatz – und bis zu 5 Familienmitglieder profitieren ohne Aufpreis mit!",
            "steps": [
              "Öffne one.google.com und prüfe deinen verfügbaren Speicherplatz (5 TB für Drive, Fotos und Gmail).",
              "Öffne die Einstellungen für die Familiengruppe und lade bei Bedarf bis zu 5 Angehörige ein.",
              "Aktiviere „Google One mit Familie teilen“ – eure Dateien bleiben dabei natürlich streng privat und voneinander getrennt.",
              "Wichtiger Hinweis: Alle Familienmitglieder bekommen Speicher & KI-Vorteile; YouTube Premium Lite gilt jedoch nur für den Abo-Admin."
            ],
            "examplePrompt": "Wie organisiere ich 5 TB Speicher in Google Drive und Google Fotos sinnvoll für eine Familie, damit nichts doppelt liegt und alles privat bleibt?",
            "geminiAskPrompt": "Was genau wird bei einer Google-One-Familienfreigabe im Google-AI-Pro-Abo geteilt und was bleibt streng privat für jedes einzelne Konto?",
            "geminiDeepDivePrompt": "Gib mir eine einfache Ordnerstruktur für Google Drive, die sich für Haushalt, Verträge, Urlaub und eigene KI-Projekte bewährt hat.",
            "bonusImpulses": [
              {
                "title": "Teile diesen Lernbegleiter!",
                "durationMin": 3,
                "description": "Schicke deinen eingeladenen Familienmitgliedern den Link zu dieser App + euren Familien-PIN, damit alle direkt loslegen können."
              }
            ],
            "background": {
              "whyItMatters": "Viele unterschätzen den „All-in-one“-Wert von Google AI Pro: Die 5 TB Cloud-Speicher ersetzen oft bereits ein separates Speicher-Abo, und über die Google-One-Familienfreigabe profitieren bis zu 5 weitere Personen mit ihren ganz eigenen Konten. Jedes Mitglied behält seine eigenen Dateien, Chats und Fotos – es wird lediglich das gemeinsame Kontingent bereitgestellt.",
              "proTip": "Erstelle in Google Fotos oder Drive gezielt nur dort geteilte Alben bzw. Ordner, wo ihr wirklich zusammenarbeiten wollt (z. B. „Urlaub 2026“). Alles andere bleibt automatisch unsichtbar für andere.",
              "goodToKnow": "Während Speicherplatz und KI-Vorteile geteilt werden, bleibt YouTube Premium Lite laut Google-Bedingungen eine Einzelmitgliedschaft für den Abo-Inhaber (Admin)."
            }
          },
          {
            "id": "t-yt-home-extras",
            "title": "YouTube Premium Lite & Google Home Premium checken",
            "durationMin": 10,
            "tier": "pro",
            "toolName": "YouTube & Google Home",
            "toolUrl": "https://www.youtube.com/paid_memberships",
            "summary": "Prüfe, ob die im Abo enthaltenen Zusatzdienste für weniger Werbung und smarte Kameras/Funktionen schon aktiv sind.",
            "steps": [
              "Öffne youtube.com/paid_memberships (bzw. in der YouTube-App: Profil → Käufe und Mitgliedschaften).",
              "Prüfe, ob „YouTube Premium Lite“ über Google One aktiv ist (aktiviert sich automatisch nach Ende eines Probeabos, sofern kein separates YouTube-Abo läuft).",
              "Falls du ein separates YouTube-Abo zahlst, überlege, ob dir das inkludierte Lite reicht, um monatlich Geld zu sparen.",
              "Falls du Google-Home-Kameras oder Lautsprecher besitzt: Schau in der Google Home App unter „Google One-Bundles“ nach dem enthaltenen Home Premium (Standard)."
            ],
            "examplePrompt": "Vergleiche mir kompakt in einer Tabelle YouTube Premium Lite (in Google AI Pro inklusive) mit dem vollen YouTube Premium.",
            "geminiAskPrompt": "Was sind die häufigsten Gründe, warum YouTube Premium Lite bei einem neuen Google-AI-Pro-Abo noch nicht sofort angezeigt wird?",
            "geminiDeepDivePrompt": "Gib mir 3 clevere Alltags-Anwendungen für Gemini in Google Home (falls ich kompatible Kameras oder Lautsprecher nutze).",
            "bonusImpulses": [
              {
                "title": "Projekt Genie Warteliste",
                "durationMin": 5,
                "description": "Neugierig auf interaktive 3D-KI-Welten? Als AI-Pro-Mitglied kannst du dich auf labs.google für Project Genie auf die Warteliste setzen."
              }
            ],
            "background": {
              "whyItMatters": "In größeren Abo-Paketen schlummern oft Zusatzleistungen, die man im Alltag glatt vergisst. YouTube Premium Lite reduziert Werbung bei den meisten regulären Videos (jedoch nicht bei Musikvideos oder Shorts und ohne YouTube Music Premium), während Google Home Premium kompatible Kameras um 30 Tage Ereignisverlauf und KI-Funktionen ergänzt.",
              "proTip": "Falls du parallel ein älteres, einzelnes YouTube-Abo zahlst, prüfe die Kündigungsfrist: Das inkludierte Premium Lite springt automatisch erst an, wenn keine separate YouTube-Mitgliedschaft mehr aktiv ist.",
              "goodToKnow": "Während eines kostenlosen Google-AI-Pro-Probeabos ist YouTube Premium Lite noch pausiert und wird automatisch freigeschaltet, sobald das bezahlte Abo regulär startet."
            }
          }
        ],
        "quiz": {
          "title": "Mini-Quiz: Kostenschutz & Abo-Extras",
          "questions": [
            {
              "question": "Können dir in Google Antigravity ohne dein Zutun Extra-Kosten durch AI Credits entstehen?",
              "options": [
                "Ja, sobald du 5 Fragen pro Tag überschreitest",
                "Nein – AI Credits sind Prepaid-Guthaben; ohne aktiven Kauf pausiert die App einfach bis zum nächsten Reset",
                "Nur wenn du den Dark Mode einschaltest",
                "Ja, automatisch nach dem ersten Quiz"
              ],
              "correctIndex": 1,
              "explanation": "Ohne aktiven Kauf von Prepaid-Credits wird nichts extra abgebucht – du wartest nach Erreichen deines Limits einfach auf den Countdown bis zum Reset."
            },
            {
              "question": "Welcher Vorteil aus Google AI Pro gilt NUR für den Abo-Inhaber (Admin) und nicht für die Familiengruppe?",
              "options": [
                "Die 5 TB Cloud-Speicher",
                "YouTube Premium Lite",
                "Der Zugriff auf Google-One-Familienfreigabe selbst",
                "Grundlegende KI-Funktionen"
              ],
              "correctIndex": 1,
              "explanation": "Speicherplatz und KI-Vorteile sind teilbar, während YouTube Premium Lite eine Einzelmitgliedschaft für den Abo-Manager bleibt."
            },
            {
              "question": "Was passiert mit einem bereits bestehenden, separaten YouTube-Premium-Abo?",
              "options": [
                "Es wird sofort automatisch von Google gekündigt",
                "Es läuft unverändert weiter, bis du es selbst kündigst – erst danach springt das inkludierte Premium Lite an",
                "Es wird doppelt so teuer",
                "Es verwandelt sich in Google AI Ultra"
              ],
              "correctIndex": 1,
              "explanation": "Bestehende YouTube-Mitgliedschaften werden nicht automatisch beendet. Du behältst jederzeit die volle Kontrolle unter „Käufe und Mitgliedschaften“."
            }
          ]
        }
      },
      {
        "id": "m4-creative-studios",
        "title": "Modul 4: Kreativ-Studios für Bild, Video & Musik",
        "subtitle": "Nano Banana 3, Google Flow (1.000 Credits/Monat), Flow Music (10.000 Credits) & Google Fotos.",
        "tier": "pro",
        "tasks": [
          {
            "id": "t-nano-banana-3",
            "title": "Nano Banana 3: Präzise Infografiken & konsistente Designs",
            "durationMin": 15,
            "tier": "pro",
            "toolName": "Gemini Bilder (Nano Banana 3)",
            "toolUrl": "https://gemini.google.com/app",
            "summary": "Mit Google AI Pro bekommst du deutlich höhere Bild-Limits, schärferen Text im Bild, bis zu 10 Bilder auf einmal und hohe Stil-Konsistenz.",
            "steps": [
              "Öffne Gemini und erstelle eine strukturierte Infografik oder ein Poster mit klarem deutschem Text.",
              "Lade 2–3 Referenzbilder hoch (z. B. Stil, Farbschema oder Produkt) und kombiniere sie zu einer neuen Szene.",
              "Nutze gezielte Schritt-für-Schritt-Befehle, um Schriften, Hintergründe oder Objekte präzise auszutauschen.",
              "Probiere ein Set aus zusammengehörenden Grafiken im exakt selben Design-Stil."
            ],
            "examplePrompt": "Erstelle eine klare, moderne deutsche Infografik im Querformat: „Die 5 Schritte für perfekten Filterkaffee“ mit minimalistischen Icons, warmen Cremetönen, Dunkelbraun und gut lesbarer Schrift.",
            "geminiAskPrompt": "Gib mir 5 professionelle Prompt-Muster für Nano Banana 3, mit denen Infografiken, YouTube-Thumbnails und konsistente Illustrationen perfekt gelingen.",
            "geminiDeepDivePrompt": "Schlage mir 3 Mini-Projekte vor, bei denen ich mit konsistenten KI-Bildern etwas wirklich Nützliches erschaffe (z. B. Präsentations-Visuals, Kochbuch-Seiten, App-Mockups).",
            "bonusImpulses": [
              {
                "title": "Kleine Kinderbuch-Szene",
                "durationMin": 12,
                "description": "Entwirf eine sympathische Hauptfigur und lasse sie in 3 aufeinanderfolgenden Bildern dasselbe Abenteuer erleben."
              },
              {
                "title": "Skizze in fertige Grafik verwandeln",
                "durationMin": 10,
                "description": "Kritzel etwas auf Papier, fotografiere es ab und lass Nano Banana 3 daraus ein sauberes Diagramm zeichnen."
              }
            ],
            "background": {
              "whyItMatters": "Während frühere Bildgeneratoren bei deutschem Text, Diagrammen oder gleichbleibenden Figuren oft ins Stolpern gerieten, kombiniert Nano Banana 3 tiefes Sprachverständnis mit sehr genauer Bildkontrolle. Dadurch eignet es sich nicht nur für hübsche Einzelmotive, sondern für echte Gebrauchs-Grafiken: Poster, Erklär-Infografiken, Mockups und mehrteilige Bildserien im einheitlichen Stil.",
              "proTip": "Definiere bei Text im Bild den genauen Wortlaut in Anführungszeichen („…“) und halte ihn so kurz wie möglich. Beschreibe außerdem Farben klar statt nur vage („warmes Creme, tiefes Petrol, Anthrazit“).",
              "goodToKnow": "Pro-Abonnenten können bis zu 10 Varianten auf einmal anstoßen – perfekt, um erst grob auszuwählen und dann die beste Variante schrittweise zu verfeinern."
            }
          },
          {
            "id": "t-google-flow",
            "title": "Google Flow: Dein erster KI-Kurzfilm (1.000 Credits/Monat)",
            "durationMin": 25,
            "tier": "pro",
            "toolName": "Google Flow",
            "toolUrl": "https://labs.google",
            "summary": "Erstelle kinoreife Clips, Szenen und ganze Mini-Geschichten mit Ton & Geräuschen – die früheren Whisk-Remix-Funktionen sind hier direkt integriert.",
            "steps": [
              "Öffne Google Flow über labs.google und prüfe oben dein Guthaben (1.000 Monats-Credits + tägliche Basis-Credits).",
              "Teste „Text to Video“: Beschreibe Kamera-Fahrt, Licht, Motiv, Handlung UND gewünschte Umgebungsgeräusche.",
              "Teste „Frames to Video“: Lade ein eigenes oder in Nano Banana erstelltes Bild als Startframe hoch und belebe es.",
              "Teste „Ingredients to Video“: Kombiniere eine Figur, einen Gegenstand und einen Ort konsistent in derselben Szene."
            ],
            "examplePrompt": "Langsame, ruhige Drohnenfahrt über einen nebligen Schwarzwald bei goldenem Sonnenaufgang. Sonnenstrahlen brechen durch die Tannen, leises Vogelzwitschern und sanftes Windrauschen, kinoreife 35mm-Optik.",
            "geminiAskPrompt": "Schreibe mir die perfekte Prompt-Struktur für Google Flow / Veo 3.1 (Kamera, Licht, Bewegung, Ton) und erkläre, wie ich meine 1.000 Monats-Credits möglichst sparsam einsetze.",
            "geminiDeepDivePrompt": "Plane mir ein kurzes Storyboard aus 4 Szenen (je 5–8 Sekunden) für einen stimmungsvollen Mini-Clip – inklusive exakter Video-Prompts für Google Flow.",
            "bonusImpulses": [
              {
                "title": "Intro für ein Urlaubsvideo",
                "durationMin": 15,
                "description": "Erstelle eine atmosphärische 6-Sekunden-Eröffnungsszene passend zu deinem letzten Urlaubsziel."
              },
              {
                "title": "Witzige Produkt-Werbung",
                "durationMin": 15,
                "description": "Fotografiere deine Lieblingstasse und produziere mit „Ingredients to Video“ einen dramatischen Kino-Trailer darüber."
              }
            ],
            "background": {
              "whyItMatters": "KI-Videomodelle wie Veo 3.1 und Gemini Omni erzeugen heute nicht mehr nur stumme, wackelige Clips, sondern denken Kameraführung, Licht, Bewegung und passende Umgebungsgeräusche gleich mit. Der große Sprung in Google Flow ist Konsistenz: Mit „Frames to Video“ und „Ingredients to Video“ gibst du konkrete Ankerbilder vor, damit Figuren, Orte und Objekte nicht von Szene zu Szene völlig anders aussehen.",
              "proTip": "Gehe sparsam mit deinen 1.000 monatlichen Flow-Credits um: Teste Bildideen erst günstig als Standbild in Nano Banana und animiere erst deinen klaren Favoriten mit Flow.",
              "goodToKnow": "Alle generierten Videos erhalten von Google automatisch ein unsichtbares digitales SynthID-Wasserzeichen (teils auch ein sichtbares Zeichen), um KI-Herkunft transparent zu machen."
            }
          },
          {
            "id": "t-flow-music",
            "title": "Google Flow Music: Eigene Songs & Soundtracks (Lyria)",
            "durationMin": 15,
            "tier": "pro",
            "toolName": "Google Flow Music",
            "toolUrl": "https://labs.google",
            "summary": "Mit 10.000 monatlichen Credits komponierst du instrumentale Hintergrundmusik oder komplette Songs mit Gesang.",
            "steps": [
              "Öffne Google Flow Music über labs.google.",
              "Starte mit einem instrumentalen Fokus-Track: Nenne Genre, Tempo, Instrumente und Stimmung.",
              "Erstelle danach einen kurzen Song mit eigenem deutschen Text (z. B. ein lustiges Familien- oder Geburtstagslied).",
              "Lade deinen Favoriten herunter und kombiniere ihn z. B. mit einem Google-Flow-Clip!"
            ],
            "examplePrompt": "Entspannter Lo-Fi-Fokus-Beat, 82 BPM, warmes E-Piano, dezenter Vinyl-Charakter, sanftes Schlagzeug, ideal zum konzentrierten Lesen und Programmieren, instrumental.",
            "geminiAskPrompt": "Welche musikalischen Angaben (Genre, BPM, Instrumente, Stimmung, Struktur) liefern bei Google Flow Music / Lyria die besten Ergebnisse?",
            "geminiDeepDivePrompt": "Schreibe mir einen kurzen, eingängigen deutschen Songtext für eine Geburtstagsüberraschung inklusive Stilbeschreibung für Google Flow Music.",
            "bonusImpulses": [
              {
                "title": "Persönlicher Klingel- oder Fokus-Sound",
                "durationMin": 8,
                "description": "Komponiere dir einen eigenen ruhigen 2-Minuten-Timer-Track für die Morgenroutine oder zum Arbeiten."
              }
            ],
            "background": {
              "whyItMatters": "Googles Lyria-Modelle zerlegen Musik in Struktur, Tempo, Instrumentation, Dynamik und Klangfarbe. Statt nach lizenzfreier Hintergrundmusik zu suchen, kannst du genau die Länge und Stimmung erzeugen, die zu deinem eigenen Video, Podcast, Arbeitsfokus oder einem persönlichen Familien-Gruß passt – mit 10.000 monatlichen Credits reichlich Spielraum zum Experimentieren.",
              "proTip": "Beschreibe Musik wie ein Regisseur: Nenne Tempo (BPM), 2–3 konkrete Instrumente, die gewünschte Energie („ruhig, aufbauend, ohne hektisches Schlagzeug“) und ob der Track instrumental bleiben soll.",
              "goodToKnow": "Für selbst gemachte Privatprojekte oder kleine Videos mit Google Flow ist das großartig. Beachte bei öffentlichen Veröffentlichungen immer die aktuellen Google-Nutzungsbedingungen und Kennzeichnungspflichten."
            }
          },
          {
            "id": "t-google-photos-ai",
            "title": "Google Fotos: Eigene Bilder animieren & remixen",
            "durationMin": 10,
            "tier": "pro",
            "toolName": "Google Fotos",
            "toolUrl": "https://photos.google.com",
            "summary": "Erwecke statische Erinnerungsfotos mit „Foto zu Video“ zum Leben oder verwandle sie mit Remix in neue Kunststile.",
            "steps": [
              "Öffne die Google Fotos App auf deinem Smartphone (verfügbar je nach Gerät & Konto-Region).",
              "Suche dir ein stimmungsvolles Foto aus (z. B. Natur, Urlaub oder ein schönes Porträt).",
              "Probiere die Funktion „Foto zu Video“ mit dezenten Bewegungseffekten aus.",
              "Teste „Remix“, um dasselbe Foto spielerisch als Illustration, Aquarell oder Comic zu inszenieren."
            ],
            "examplePrompt": "Wähle ein Foto mit Wasser, Wolken oder Bäumen im Hintergrund – dort wirken dezente KI-Bewegungseffekte besonders natürlich.",
            "geminiAskPrompt": "Welche Fotomotive eignen sich für „Foto zu Video“ in Google Fotos am besten – und woran erkennt man das unsichtbare SynthID-Wasserzeichen?",
            "geminiDeepDivePrompt": "Gib mir 3 liebevolle Ideen, wie ich animierte Erinnerungsfotos aus Google Fotos als kleine Überraschung in der Familie teilen kann.",
            "bonusImpulses": [
              {
                "title": "Altes Foto aufbereiten",
                "durationMin": 8,
                "description": "Verbessere ein älteres, leicht unscharfes Foto mit den KI-Bearbeitungswerkzeugen in Google Fotos."
              }
            ],
            "background": {
              "whyItMatters": "Hier brauchst du gar keine komplizierten Prompts mehr: Die KI analysiert Tiefe, Motiv und Perspektive eines bestehenden Fotos und berechnet daraus glaubwürdige, sanfte Bewegungen oder künstlerische Neuinterpretationen. So lassen sich alte Erinnerungsbilder modern und lebendig teilen.",
              "proTip": "Wähle Motive mit klaren Ebenen (z. B. Vordergrund + Wasser/Wolken/Bäume im Hintergrund) und meide Gruppenfotos mit sehr kleinen Gesichtern – dort bleiben die Ergebnisse am natürlichsten.",
              "goodToKnow": "Verfügbarkeit und Tageslimits können je nach Land, Konto und Smartphone-Betriebssystem leicht variieren. Alle Originale in deiner Fotomediathek bleiben natürlich unangetastet."
            }
          }
        ],
        "quiz": {
          "title": "Mini-Quiz: Kreativ-Studios für Bild, Video & Musik",
          "questions": [
            {
              "question": "Welcher Modus in Google Flow hilft, eine bestimmte Figur und einen Gegenstand konsistent in eine Szene zu setzen?",
              "options": [
                "Text to PDF",
                "Ingredients to Video",
                "Audio only",
                "Zip-Archiv exportieren"
              ],
              "correctIndex": 1,
              "explanation": "Mit „Ingredients to Video“ gibst du konkrete visuelle Bausteine (Figur, Objekt, Ort) vor, die Flow konsistent kombiniert."
            },
            {
              "question": "Welches Modell steckt hinter der Musikgenerierung in Google Flow Music?",
              "options": [
                "SynthExcel",
                "Lyria",
                "Maps Audio",
                "Chrome Beat"
              ],
              "correctIndex": 1,
              "explanation": "Googles Lyria-Modelle erzeugen sowohl instrumentale Hintergrundtracks als auch Songs mit Gesang."
            },
            {
              "question": "Wie kennzeichnet Google generierte Bilder, Videos und Audio-Clips zur Transparenz?",
              "options": [
                "Mit einem unsichtbaren digitalen SynthID-Wasserzeichen (teils zusätzlich sichtbar)",
                "Sie werden nach 2 Stunden automatisch gelöscht",
                "Gar nicht",
                "Nur durch Umbenennen der Datei"
              ],
              "correctIndex": 0,
              "explanation": "Google bettet SynthID als digitales Wasserzeichen direkt in die generierten Medien ein, damit KI-Inhalte transparent nachvollziehbar bleiben."
            }
          ]
        }
      },
      {
        "id": "m5-knowledge-workspace",
        "title": "Modul 5: Wissen & Google Workspace Turbo",
        "subtitle": "Gemini Notebook Pro, Video-Overviews, Gmail/Docs/Sheets/Slides & clevere Kombi-Workflows.",
        "tier": "pro",
        "tasks": [
          {
            "id": "t-notebook-pro",
            "title": "Gemini Notebook Pro: Video-Overviews & tiefe Analysen",
            "durationMin": 20,
            "tier": "pro",
            "toolName": "Gemini Notebook",
            "toolUrl": "https://notebook.google",
            "summary": "Mit Pro verwaltest du bis zu 500 Notizbücher mit je 300 Quellen und verwandelst trockene PDFs in Videos, Tabellen und Präsentationen.",
            "steps": [
              "Öffne ein bestehendes oder neues Notizbuch auf notebook.google und lade mehrere PDFs, Artikel oder YouTube-Links hoch.",
              "Erzeuge im Studio-Bereich einen „Video Overview“, der deine Quellen als erzählten visuellen Erklärclip aufbereitet.",
              "Lass eine „Datentabelle“ erstellen (z. B. um Angebote oder Verträge sauber nebeneinander zu vergleichen).",
              "Exportiere einen Briefing-Bericht direkt nach Google Docs oder eine Folien-Gliederung als PPTX/Slides."
            ],
            "examplePrompt": "Vergleiche alle hochgeladenen Angebote in einer strukturierten Tabelle mit Spalten für Kosten, Laufzeit, Kündigungsfrist, Vorteile und versteckte Risiken.",
            "geminiAskPrompt": "Erkläre mir den Unterschied zwischen Audio Overview, Video Overview und Mind Map in Gemini Notebook – wann nutze ich was?",
            "geminiDeepDivePrompt": "Gib mir 3 echte Büro- oder Alltagsprojekte, in denen Gemini Notebook Pro mit vielen Quellen Stunden an Lesezeit spart.",
            "bonusImpulses": [
              {
                "title": "Interaktiv in den Podcast einsteigen",
                "durationMin": 8,
                "description": "Starte einen Audio Overview und nutze den interaktiven Modus, um den Moderatoren mitten im Gespräch eine Zwischenfrage zu stellen."
              },
              {
                "title": "Zahlen auswerten lassen",
                "durationMin": 10,
                "description": "Lade eine CSV- oder Tabellendatei hoch und prüfe, ob in deinem Web-Notizbuch schon Analysen & Diagramme verfügbar sind."
              }
            ],
            "background": {
              "whyItMatters": "Der Sprung auf 300 Quellen pro Notizbuch macht Gemini Notebook zu einem echten persönlichen Wissensarchiv. Statt stundenlang PDFs, Angebote oder Handbücher durchzublättern, verdichtet das Studio-Panel Informationen in genau das Format, das zu deinem Lernstil passt: erzählte Video-Overviews, interaktive Podcasts, strukturierte Datentabellen oder Präsentations-Entwürfe.",
              "proTip": "Nutze die „Datentabelle“ für Vergleiche (z. B. Versicherungen, Handwerker-Angebote, Mietverträge). Die KI zieht dabei auch versteckte Klauseln aus Fließtext sauber in vergleichbare Spalten.",
              "goodToKnow": "Prüfe bei Verträgen oder Zahlen trotzdem immer per Klick auf die Quellen-Ziffer den Originalsatz im PDF – das dauert 3 Sekunden und gibt 100 % Sicherheit."
            }
          },
          {
            "id": "t-workspace-gemini",
            "title": "Gemini direkt in Gmail, Docs, Sheets & Slides nutzen",
            "durationMin": 20,
            "tier": "pro",
            "toolName": "Google Workspace",
            "toolUrl": "https://docs.google.com",
            "summary": "Statt Fenster zu wechseln, arbeitet Gemini direkt neben deinen E-Mails, Texten, Tabellen und Präsentationen.",
            "steps": [
              "Gmail: Öffne einen langen E-Mail-Verlauf und klicke auf die Zusammenfassung oder lass dir eine höfliche Antwort entwerfen.",
              "Google Docs: Starte ein leeres Dokument, klicke auf „Beim Schreiben helfen“ und erstelle eine 1-seitige Gliederung.",
              "Google Sheets: Beschreibe in der Seitenleiste eine Haushalts-, Urlaubs- oder Projekt-Tabelle und lass Struktur + Formeln anlegen.",
              "Google Slides: Erstelle eine Folie und generiere direkt im Programm eine passende Illustration."
            ],
            "examplePrompt": "(In Google Sheets) Erstelle mir einen übersichtlichen Monatsbudget-Tracker mit Einnahmen, Fixkosten, variablen Ausgaben, Sparquote in Prozent und einer kleinen Warnung bei Überschreitung.",
            "geminiAskPrompt": "Welche 5 versteckten Gemini-Funktionen in Gmail, Docs, Sheets und Slides sparen im Büroalltag die meiste Zeit?",
            "geminiDeepDivePrompt": "Gib mir eine Schritt-für-Schritt-Übung, um aus einer unsortierten Stichpunktliste in Google Docs innerhalb von 5 Minuten eine saubere Präsentation in Slides zu bauen.",
            "bonusImpulses": [
              {
                "title": "Gmail-Postfach aufräumen",
                "durationMin": 8,
                "description": "Frage Gemini in Gmail: „Welche wichtigen E-Mails der letzten 7 Tage warten noch auf meine Antwort?“"
              }
            ],
            "background": {
              "whyItMatters": "Der größte Produktivitätskiller im Alltag ist das ständige Hin- und Herkopieren zwischen Chat, E-Mail-Programm, Dokument und Tabelle. Wenn Gemini direkt in Gmail, Docs, Sheets und Slides läuft, kennt es automatisch den richtigen Kontext des offenen Dokuments und kann Formeln, Zusammenfassungen oder Entwürfe direkt an Ort und Stelle einfügen.",
              "proTip": "Nutze in Google Sheets präzise Spalten- und Regelbeschreibungen („Wenn Spalte D größer als Budget in B2, dann rot einfärben“). So schreibt die KI dir auch komplexere Formeln fehlerfrei.",
              "goodToKnow": "Du behältst immer die volle Kontrolle: Entwürfe landen erst als Vorschlag im Dokument oder E-Mail-Fenster – nichts wird automatisch versendet."
            }
          },
          {
            "id": "t-combo-workflow",
            "title": "Kombi-Workflow: Deep Research → Docs → Notebook",
            "durationMin": 20,
            "tier": "pro",
            "toolName": "Gemini → Docs → Notebook",
            "toolUrl": "https://gemini.google.com/app",
            "summary": "Die echte Superkraft entsteht, wenn du die Tools koppelst: Erst recherchieren, dann bündeln, dann in Podcast & Folien gießen.",
            "steps": [
              "Starte in Gemini eine Deep-Research-Abfrage zu einem Thema, das du wirklich durchdringen willst.",
              "Exportiere das fertige Dossier mit 1 Klick nach Google Docs.",
              "Importiere genau dieses Google Doc als Quelle in ein neues Gemini Notebook (zusammen mit 2 weiteren Artikeln/Videos).",
              "Erstelle dort eine 5-Folien-Präsentation PLUS einen 5-Minuten-Podcast für unterwegs."
            ],
            "examplePrompt": "Erstelle mir eine fundierte Übersicht über Solaranlagen & Balkonkraftwerke mit Speicher in Deutschland (Stand 2026/2027) inkl. Anmeldung, Kostenrahmen und typischen Fehlern.",
            "geminiAskPrompt": "Schlage mir 3 weitere geniale Tool-Ketten innerhalb meines Google-AI-Pro-Abos vor, die Recherche, Schreiben, Kreativität und Lernen verbinden.",
            "geminiDeepDivePrompt": "Entwirf mir einen wöchentlichen 30-Minuten-Lern-Workflow mit Deep Research und Gemini Notebook für mein Wunschthema.",
            "bonusImpulses": [
              {
                "title": "Podcast beim Autofahren testen",
                "durationMin": 10,
                "description": "Hör dir dein selbst erzeugtes Deep-Research-Audio unterwegs an – so lernst du komplexe Themen ganz nebenbei."
              }
            ],
            "background": {
              "whyItMatters": "Jedes einzelne KI-Tool hat eine Spezialstärke: Gemini Deep Research findet und bündelt aktuelles Webwissen, Google Docs dient als dauerhafte Bearbeitungs- und Sicherungsebene, und Gemini Notebook macht daraus verlässliches Audio-, Video- und Präsentationswissen. Erst das Verketten dieser Stärken spart wirklich Stunden statt nur Minuten.",
              "proTip": "Speichere dir deine besten Deep-Research-Berichte in einem eigenen Google-Drive-Ordner „Wissensarchiv“. So kannst du sie Monate später sofort wieder als Quelle in ein neues Notebook werfen.",
              "goodToKnow": "Diese Kette eignet sich perfekt für Themen, in die du dich nebenbei einarbeiten willst – z. B. Photovoltaik, Steuer-Grundlagen, eine neue Sportart oder eine große Reise."
            }
          }
        ],
        "quiz": {
          "title": "Mini-Quiz: Wissen & Google Workspace Turbo",
          "questions": [
            {
              "question": "Wie viele Quellen kannst du im Google-AI-Pro-Tarif maximal in einem einzigen Gemini Notebook sammeln?",
              "options": [
                "Höchstens 5 Quellen",
                "Bis zu 50 Quellen",
                "Bis zu 300 Quellen",
                "Nur 1 PDF-Datei pro Monat"
              ],
              "correctIndex": 2,
              "explanation": "Mit Google AI Pro steigen die Limits deutlich – auf bis zu 500 Notizbücher mit je bis zu 300 Quellen pro Notizbuch."
            },
            {
              "question": "Wo ist Gemini im Google-AI-Pro-Abo direkt eingebaut?",
              "options": [
                "Nur in einem versteckten Terminal-Fenster",
                "Direkt in Gmail, Google Docs, Google Sheets, Google Slides und Drive",
                "Nur in Microsoft Excel",
                "Ausschließlich auf Tablets"
              ],
              "correctIndex": 1,
              "explanation": "Du kannst Texte, Tabellen, Folien und E-Mail-Zusammenfassungen direkt in deinen gewohnten Google-Apps erzeugen lassen."
            },
            {
              "question": "Warum lohnt sich die Kette „Deep Research → Google Docs → Gemini Notebook“?",
              "options": [
                "Weil sie automatisch teure API-Keys anlegt",
                "Weil du erst breit im Web recherchierst, das Ergebnis dauerhaft sicherst und dann in Podcasts, Mind Maps & Folien verwandelst",
                "Weil Google Docs sonst nach 2 Tagen abläuft",
                "Nur für Programmier-Projekte"
              ],
              "correctIndex": 1,
              "explanation": "Die Kombination nutzt jedes Werkzeug für seine stärkste Aufgabe: Recherche im Web, Bearbeitung in Docs und Wissens-Aufbereitung im Notebook."
            }
          ]
        }
      }
    ]
  },
  {
    "id": "profi",
    "title": "Profi & Antigravity",
    "subtitle": "Agenten, Automatisierung & eigene Tools",
    "tier": "expert",
    "description": "Für alle, die über das reine Chatten hinausgehen wollen: Eigene Apps, Browser-Tests, wiederverwendbare Skills und clevere Automatisierung mit Google Antigravity.",
    "modules": [
      {
        "id": "m6-antigravity-core",
        "title": "Modul 6: Antigravity souverän steuern",
        "subtitle": "Orchestrator richtig einstellen, sauber planen mit /grill-me & /plan und automatisch testen.",
        "tier": "pro",
        "tasks": [
          {
            "id": "t-orchestrator",
            "title": "Orchestrator clever nutzen (Neon + Helium)",
            "durationMin": 10,
            "tier": "pro",
            "toolName": "Google Antigravity",
            "toolUrl": "https://antigravity.google",
            "summary": "Kombiniere einen starken „Architekten“ (Gemini Neon) mit einem schnellen „Umsetzer“ (Gemini Helium) – schneller fertig und schont dein Kontingent.",
            "steps": [
              "Tippe in Antigravity unter dem Eingabefeld auf die Modell-Auswahl.",
              "Wähle „Orchestrator“ und als Planer „Gemini Neon (High)“ (oder „Medium“, wenn du noch mehr Kontingent sparen willst).",
              "Beobachte, wie Neon erst sauber plant und Helium anschließend die Fleißarbeit (Dateien, Code, Tests) übernimmt.",
              "Bei kniffligen Fehlern schaltet der Orchestrator ganz automatisch zurück an den starken Planer."
            ],
            "examplePrompt": "Erkläre mir vor der Umsetzung kurz deinen Plan, welche Dateien du anlegst und wie du das Ergebnis prüfst.",
            "geminiAskPrompt": "Wann lohnt sich in Google Antigravity der Orchestrator (Neon + Helium), wann reicht Helium allein und wann nehme ich direkt Carbon oder Neon?",
            "geminiDeepDivePrompt": "Gib mir 3 clevere Gewohnheiten, mit denen ich mein 5-Stunden- und Wochenkontingent in Google Antigravity optimal ausnutze.",
            "bonusImpulses": [
              {
                "title": "Antigravity Web unterwegs testen",
                "durationMin": 5,
                "description": "Öffne dieselbe Antigravity-Sitzung im mobilen Browser am Smartphone (Hinweis: die separate Mobile-App ist in der EU derzeit nicht im Store)."
              }
            ],
            "background": {
              "whyItMatters": "Bei komplexen Aufgaben braucht nicht jeder kleine Handgriff das schwerste, teuerste Denkmodell. Der Orchestrator kombiniert zwei Spezialisten im selben Chat: Ein starkes Planermodell (z. B. Gemini Neon) entwirft die Strategie und prüft das Ergebnis, während ein schnelles, sparsames Modell (Gemini Helium) Dateien liest, Änderungen schreibt und Tests ausführt. Schlägt etwas zweimal fehl, geht die Kontrolle automatisch zurück an den Planer.",
              "proTip": "Wähle „Gemini Neon (High)“ als Standard-Planer für neue Apps und Architektur, und „Medium“, wenn du bei kleineren Erweiterungen Tempo und Kontingent noch mehr schonen möchtest.",
              "goodToKnow": "Auf deinem Handy kannst du Antigravity einfach im mobilen Browser weitersteuern – die separate Antigravity Mobile App ist in der EU derzeit nicht in den App-Stores verfügbar."
            }
          },
          {
            "id": "t-grill-plan",
            "title": "Mit /grill-me und /plan vor dem Bauen alles klären",
            "durationMin": 20,
            "tier": "pro",
            "toolName": "Google Antigravity",
            "toolUrl": "https://antigravity.google",
            "summary": "Das Geheimnis für Apps, die sofort passen: Lass dich erst gezielt befragen, bevor eine einzige Zeile Code entsteht.",
            "steps": [
              "Starte ein neues kleines Projekt (z. B. ein persönlicher Haushaltsrechner oder Habit-Tracker).",
              "Beginne deine Nachricht mit `/grill-me` und beschreibe deine grobe Idee in 2–3 Sätzen.",
              "Beantworte die Rückfragen des Agenten – er denkt an Dinge, die man leicht übersieht (Speicherung, Handy-Ansicht, Fehlerfälle).",
              "Lass dir anschließend mit `/plan` den konkreten Bauplan geben und gib ihn erst frei, wenn alles stimmt."
            ],
            "examplePrompt": "/grill-me Ich möchte einen einfachen, hübschen Wochen-Essensplaner für meine Familie bauen, der Einkaufslisten automatisch zusammenfasst.",
            "geminiAskPrompt": "Welche 5 Fragen sollte ich mir selbst vor jedem kleinen App-Projekt beantworten, damit ein KI-Agent es beim ersten Anlauf sauber umsetzt?",
            "geminiDeepDivePrompt": "Gib mir 3 alltagstaugliche Mini-App-Ideen, die ich an einem Abend mit /grill-me und /plan in Antigravity bauen kann.",
            "bonusImpulses": [
              {
                "title": "/goal für große Brocken merken",
                "durationMin": 5,
                "description": "Wenn eine große Aufgabe besonders gründlich bis zum Ende laufen soll, nutze `/goal` zusammen mit klaren Prüfkriterien."
              }
            ],
            "background": {
              "whyItMatters": "Die meisten Probleme beim „Vibe Coding“ entstehen nicht durch schlechten Code, sondern durch unausgesprochene Annahmen: Wo werden Daten gespeichert? Wie soll es am Handy aussehen? Entstehen Folgekosten? `/grill-me` dreht den Spieß um: Der Agent stellt dir gezielt die wichtigsten Entscheidungen als kurze Auswahlfragen, bevor `/plan` den konkreten Bauplan festzurrt.",
              "proTip": "Nenne bei jeder neuen App-Idee auch deine Grenzen („0 € Hosting, keine Anmeldung nötig, muss am Handy gut bedienbar sein“). So landen keine unnötigen Server oder Bezahldienste im Plan.",
              "goodToKnow": "Ein kurzer 3-Minuten-Plan vorweg spart später oft 30 Minuten Fehlersuche und verhindert unnötigen Verbrauch deines 5-Stunden-Kontingents."
            }
          },
          {
            "id": "t-browser-testing",
            "title": "Automatische Qualitätskontrolle mit /browser",
            "durationMin": 15,
            "tier": "pro",
            "toolName": "Antigravity Browser",
            "toolUrl": "https://antigravity.google",
            "summary": "Der Agent öffnet deine selbst gebaute Web-App selbstständig im Browser, klickt alles durch und behebt Fehler sofort.",
            "steps": [
              "Bitte Antigravity nach dem Bau einer Web-App: „Starte die App lokal und teste alle Knöpfe, Formulare und die Handy-Ansicht im Browser.“",
              "Schau zu, wie der Browser-Subagent Seiten aufruft, Screenshots prüft und Fehler meldet.",
              "Lass gefundene Darstellungs- oder Logikfehler direkt vom Agenten korrigieren.",
              "Wiederhole den Check einmal kurz – so verschickst du nur getestete Apps an Freunde & Familie!"
            ],
            "examplePrompt": "Starte die App lokal und teste sie mit /browser auf Desktop und Handy-Breite (390x844). Prüfe, ob es Konsolenfehler gibt und alle Buttons sauber reagieren.",
            "geminiAskPrompt": "Was sind die 5 häufigsten Fehler bei KI-generierten Web-Apps, die man durch einen kurzen Handy-Browser-Test sofort entdeckt?",
            "geminiDeepDivePrompt": "Erstelle mir eine kompakte Endabnahme-Checkliste, bevor ich eine selbst gebaute Web-App auf GitHub Pages veröffentliche.",
            "bonusImpulses": [
              {
                "title": "Barrierefreiheit prüfen",
                "durationMin": 10,
                "description": "Bitte den Agenten, Kontraste, Tastatur-Bedienung und Schriftgrößen für ältere Familienmitglieder zu optimieren."
              }
            ],
            "background": {
              "whyItMatters": "Ein Programm kann technisch fehlerfrei kompilieren und auf dem Bildschirm trotzdem kaputt aussehen (abgeschnittene Buttons am Handy, nicht reagierende Menüs, fehlende Grafiken). Der `/browser`-Subagent startet deine App in einem echten Browser, klickt alle Abläufe durch, prüft Desktop- und Handy-Größe sowie versteckte Konsolenfehler – und liefert dem Hauptagenten präzise Beweise zum Nachbessern.",
              "proTip": "Gib dem Agenten beim Test immer 2–3 konkrete Nutzer-Abläufe mit (z. B. „Falscher PIN zeigt Fehler, richtiger PIN öffnet App, Haken zählt hoch, Handy-Ansicht ohne Überlauf“).",
              "goodToKnow": "Gerade für Apps, die du mit Familie oder Freunden teilst, lohnt sich ein expliziter Check auf 390×844 Pixel (typische Smartphone-Breite) und gute Kontraste."
            }
          }
        ],
        "quiz": {
          "title": "Mini-Quiz: Antigravity souverän steuern",
          "questions": [
            {
              "question": "Wie teilt der Antigravity Orchestrator die Arbeit innerhalb einer Aufgabe auf?",
              "options": [
                "Ein starkes Planer-Modell (z. B. Gemini Neon) plant und prüft; ein schnelles Modell (z. B. Gemini Helium) setzt um",
                "Er schickt jede Frage immer an 10 verschiedene Bezahldienste gleichzeitig",
                "Er deaktiviert automatisch alle Tests",
                "Nur der Nutzer muss Code abtippen"
              ],
              "correctIndex": 0,
              "explanation": "Die Kombination aus starker Planung und schneller Ausführung liefert hohe Qualität bei spürbar geringerem Kontingent-Verbrauch."
            },
            {
              "question": "Wann ist der Slash-Befehl /grill-me besonders sinnvoll?",
              "options": [
                "Erst nachdem die App schon abgestürzt ist",
                "Ganz am Anfang eines Projekts, damit der Agent offene Entscheidungen mit dir klärt, bevor er loslegt",
                "Nur zum Löschen von Dateien",
                "Nur für Rezepte"
              ],
              "correctIndex": 1,
              "explanation": "/grill-me führt ein strukturiertes kurzes Interview, sodass Anforderungen, Hosting, Design und Sonderfälle von Anfang an klar sind."
            },
            {
              "question": "Was passiert im Orchestrator, wenn ein Test beim Umsetzen zweimal fehlschlägt?",
              "options": [
                "Die App wird gelöscht",
                "Der Ausführer übergibt automatisch zurück an den starken Planer, damit dieser den Plan repariert",
                "Es werden automatisch Kreditkarten belastet",
                "Nichts – man muss den Chat komplett neu starten"
              ],
              "correctIndex": 1,
              "explanation": "Bei Reibung oder wiederholten Fehlern greift der Planer automatisch wieder ein und korrigiert die Strategie."
            }
          ]
        }
      },
      {
        "id": "m7-skills-ecosystem",
        "title": "Modul 7: Eigene Skills, Plugins & Ökosystem",
        "subtitle": "Wissen dauerhaft beibringen, Drive/GitHub verbinden, CLI, Jules & dein großes Showcase-Projekt.",
        "tier": "pro",
        "tasks": [
          {
            "id": "t-ag-skills",
            "title": "Eigene Antigravity-Skills & /learn nutzen",
            "durationMin": 18,
            "tier": "pro",
            "toolName": "Antigravity Skills",
            "toolUrl": "https://antigravity.google/docs/skills/",
            "summary": "Bringe Antigravity deine persönlichen Arbeitsweisen, Checklisten und Regeln einmal dauerhaft bei – der Agent wendet sie künftig automatisch an.",
            "steps": [
              "Überlege dir eine wiederkehrende Aufgabe (z. B. Protokolle strukturieren, Code-Reviews nach deinen Regeln, wöchentliche Zusammenfassung).",
              "Nutze nach einer besonders gelungenen Session den Befehl `/learn` oder bitte Antigravity: „Erstelle daraus einen eigenen wiederverwendbaren Skill.“",
              "Lies den erzeugten Skill-Entwurf kurz gegen, ob alles verständlich und korrekt ist.",
              "Teste den Skill in einer brandneuen Konversation!"
            ],
            "examplePrompt": "Erstelle mir einen eigenen Skill „familien-app-check“, der jede neue Web-App auf Handy-Bedienbarkeit, klares Deutsch, Datenschutz und 0-€-Hosting prüft.",
            "geminiAskPrompt": "Erkläre mir den Unterschied zwischen einem einmaligen Prompt, einer Rule und einem Skill in Google Antigravity anhand einfacher Alltagsbeispiele.",
            "geminiDeepDivePrompt": "Schlage mir 5 persönliche Antigravity-Skills vor, die nicht nur für Programmierer, sondern auch für Büro, Organisation und Lernen extrem nützlich sind.",
            "bonusImpulses": [
              {
                "title": "Schreibstil-Skill anlegen",
                "durationMin": 10,
                "description": "Hinterlege 3 Beispiele für deinen eigenen Schreibstil, damit künftige Texte sofort nach dir klingen."
              }
            ],
            "background": {
              "whyItMatters": "Ein normaler Chat startet immer wieder bei null. Skills lösen genau dieses Gedächtnis-Problem: Es sind kompakte, strukturierte Anleitungsdateien, die Antigravity genau dann selbstständig nachlädt, wenn deine Anfrage dazu passt. Rules sind hingegen eher kurze Grundsätze, die dauerhaft gelten (z. B. Sprache oder Sicherheitsregeln).",
              "proTip": "Starte `/learn` direkt nach einer Aufgabe, bei der du den Agenten korrigieren musstest – so merkt er sich den besseren Weg dauerhaft für die Zukunft.",
              "goodToKnow": "Du kannst dir Skills jederzeit anzeigen und bearbeiten lassen. Prüfe gespeicherte Regeln gelegentlich, damit keine veralteten Vorgaben drinstehen."
            }
          },
          {
            "id": "t-plugins-mcp",
            "title": "Plugins verbinden (Google Drive & GitHub)",
            "durationMin": 15,
            "tier": "pro",
            "toolName": "Antigravity Plugins",
            "toolUrl": "https://antigravity.google/docs/plugins/",
            "summary": "Erst durch Plugins kann Antigravity direkt mit deinen echten Dateien in Google Drive oder deinen Projekten auf GitHub zusammenarbeiten.",
            "steps": [
              "Öffne in Antigravity den Bereich Plugins und prüfe, welche Dienste verbunden sind (z. B. Google Drive, GitHub).",
              "Lass dir eine Test-Datei in deinem verbundenen GitHub-Repository oder Google-Drive-Ordner zusammenfassen.",
              "Denke immer an Datenschutz: Verbinde nur Konten und Ordner, die für deine Aufgabe gedacht sind.",
              "Starte ein kleines Automatisierungs-Experiment – z. B. eine wöchentliche GitHub-Action genau wie den Neuheiten-Updater dieser App!"
            ],
            "examplePrompt": "Schau in mein GitHub-Repository und erkläre mir in 5 Bulletpoints für Einsteiger, wie das Projekt aufgebaut ist.",
            "geminiAskPrompt": "Was ist das Model Context Protocol (MCP) in einfachen Worten – erklärt wie ein USB-C-Stecker für KI-Agenten?",
            "geminiDeepDivePrompt": "Gib mir 3 sichere, praktische Anwendungsfälle für die Kombination aus Google Antigravity + Google Drive + GitHub im Alltag.",
            "bonusImpulses": [
              {
                "title": "Eigene GitHub-Action anschauen",
                "durationMin": 10,
                "description": "Öffne im Repository `ai-entdecker` den Tab „Actions“ und sieh dir an, wie die News-Automatik ganz kostenlos jede Woche läuft."
              }
            ],
            "background": {
              "whyItMatters": "Ohne Anbindungen bleibt eine KI im eigenen Chatfenster eingesperrt. Über Plugins und das offene Model Context Protocol (MCP) – bildlich gesprochen ein universeller USB-C-Stecker für KI-Werkzeuge – darf ein Agent kontrolliert echte Aufgaben in Google Drive, GitHub oder weiteren Diensten erledigen: Dateien lesen, Repositories anlegen, Branches verwalten oder automatische Workflows einrichten.",
              "proTip": "Prüfe bei automatischen GitHub-Workflows immer das Prinzip der geringsten Rechte und hinterlege geheime API-Keys ausschließlich in GitHub Secrets – niemals direkt im Code.",
              "goodToKnow": "Schreibende Aktionen nach außen (z. B. Pull Requests, Kommentare oder Freigaben) solltest du dir bei wichtigen Projekten immer kurz bestätigen lassen."
            }
          },
          {
            "id": "t-cli-jules",
            "title": "Antigravity CLI (agy) & Jules im Hintergrund",
            "durationMin": 15,
            "tier": "pro",
            "toolName": "Jules & CLI",
            "toolUrl": "https://jules.google",
            "summary": "Lerne die schnellen Ergänzungen kennen: `agy` für Terminal-Fans und Jules als asynchroner Helfer für deine GitHub-Repos.",
            "steps": [
              "Schau dir jules.google an und melde dich mit deinem Google-Konto an (höhere Task-Limits sind in AI Pro inklusive).",
              "Wähle ein kleines Übungs-Repository und gib Jules eine klare Aufgabe (z. B. „Verbessere die README mit einer verständlichen Kurzanleitung“).",
              "Optional am PC: Falls du das Terminal magst, probiere die Antigravity CLI (`agy`) aus – dort siehst du mit `/usage` auch sofort dein aktuelles Kontingent.",
              "Wichtig: Jules erledigt die Aufgabe im Hintergrund und legt einen sauberen Pull Request zur Prüfung an."
            ],
            "examplePrompt": "(Für Jules) Ergänze eine klare Schritt-für-Schritt-Anleitung für Nicht-Techniker in der README.md und prüfe, ob alle Links korrekt sind.",
            "geminiAskPrompt": "Wann nehme ich Google Antigravity direkt im Chat, wann die CLI (`agy`) und wann Jules im Hintergrund?",
            "geminiDeepDivePrompt": "Gib mir 3 risikoarme Einsteiger-Aufgaben, die ich Jules auf einem meiner GitHub-Repositories im Hintergrund erledigen lassen kann.",
            "bonusImpulses": [
              {
                "title": "Scheduled Tasks / Automations",
                "durationMin": 8,
                "description": "Entdecke in Antigravity zeitgesteuerte Aufgaben, um wiederkehrende Checks oder Zusammenfassungen automatisch laufen zu lassen."
              }
            ],
            "background": {
              "whyItMatters": "Unterschiedliche Coding-Aufgaben passen zu unterschiedlichen Werkzeugen: Im Antigravity-Chat planst und steuerst du interaktiv; in der Terminal-Oberfläche `agy` arbeitest du blitzschnell direkt in lokalen Ordnern (mit `/usage` für die Live-Kontingentanzeige); und Jules arbeitet asynchron in der Cloud an deinem GitHub-Repo, während du etwas völlig anderes machst.",
              "proTip": "Gib Jules klar abgegrenzte, gut prüfbare Aufgaben (z. B. „Schreibe fehlende Unit-Tests“ oder „Ergänze eine Einsteiger-Doku in README.md“). Du prüfst das Ergebnis entspannt als Pull Request.",
              "goodToKnow": "Für Google-AI-Pro-Nutzer hat die Antigravity CLI (`agy`) die ältere Gemini CLI abgelöst und nutzt direkt dein bestehendes Abo-Kontingent."
            }
          },
          {
            "id": "t-capstone",
            "title": "Abschlussprojekt: Alles aus Google AI Pro verbinden",
            "durationMin": 35,
            "tier": "pro",
            "toolName": "Dein Gesamt-Ökosystem",
            "toolUrl": "https://gemini.google.com/app",
            "summary": "Der große Aha-Moment: Kombiniere Recherche, Medien, Wissen und Antigravity in einem kleinen eigenen Vorzeige-Projekt.",
            "steps": [
              "Wähle ein Herzensthema (Hobby, Reise, Ehrenamt, Familie oder kleines Seitenprojekt).",
              "Recherchiere mit Deep Research oder bündle Infos in Gemini Notebook.",
              "Erzeuge passende Grafiken in Nano Banana 3 (und optional einen Mini-Clip in Google Flow + Soundtrack in Flow Music).",
              "Baue daraus mit Antigravity eine kleine interaktive Web-App, teste sie mit `/browser` und teile den Link mit Freunden & Familie!"
            ],
            "examplePrompt": "/grill-me Ich möchte mein Abschlussprojekt bauen: eine kleine interaktive Seite über [MEIN THEMA], in die ich meine KI-Grafiken und Recherche-Ergebnisse einbinde.",
            "geminiAskPrompt": "Gib mir 5 inspirierende Ideen für ein kleines Wochenend-Abschlussprojekt, das Gemini Notebook, Nano Banana 3, Google Flow und Antigravity vereint.",
            "geminiDeepDivePrompt": "Erstelle mir einen lockeren 3-Stunden-Fahrplan für mein erstes großes KI-Showcase-Projekt ohne Zusatzkosten.",
            "bonusImpulses": [
              {
                "title": "Familien-Vorführung",
                "durationMin": 15,
                "description": "Zeige einer Person aus deiner Familie in 15 Minuten dein Ergebnis – Erklären ist der beste Weg, selbst noch sicherer zu werden!"
              }
            ],
            "background": {
              "whyItMatters": "Einzelne Features in Trockenübungen zu klicken macht Spaß – aber das echte Aha-Erlebnis entsteht erst, wenn alle Puzzleteile in einem Projekt zusammenfließen, das dich persönlich interessiert. Sobald du Recherche (Deep Research / Notebook), Gestaltung (Nano Banana / Flow / Music) und Umsetzung (Antigravity) einmal kombiniert hast, siehst du KI nicht mehr als Gadget, sondern als echten Kreativ-Partner.",
              "proTip": "Halte das erste Abschlussprojekt bewusst klein (1–3 Stunden): Lieber eine runde, charmante Mini-App mit 3 tollen Funktionen als ein riesiges Projekt, das nie fertig wird.",
              "goodToKnow": "Wenn du dein Ergebnis einer anderen Person in 10 Minuten erklärst, verfestigst du dein Wissen am nachhaltigsten – und steckst andere oft direkt mit Neugier an!"
            }
          }
        ],
        "quiz": {
          "title": "Mini-Quiz: Skills, Plugins & Ökosystem",
          "questions": [
            {
              "question": "Was macht ein eigener Antigravity-Skill?",
              "options": [
                "Er kauft automatisch mehr Cloud-Speicher",
                "Er speichert wiederverwendbare Anleitungen & Abläufe dauerhaft, sodass der Agent sie in künftigen Chats automatisch anwendet",
                "Er verhindert alle Updates",
                "Er funktioniert nur für Spiele"
              ],
              "correctIndex": 1,
              "explanation": "Skills sind sozusagen gespeicherte Experten-Rezepte, die Antigravity bei passenden Aufgaben selbstständig lädt und befolgt."
            },
            {
              "question": "Wofür eignet sich Jules in deinem Google-AI-Pro-Abo am besten?",
              "options": [
                "Zum Schneiden von Urlaubsvideos",
                "Für asynchrone Aufgaben im Hintergrund an GitHub-Repositories (z. B. Tests, Doku, kleine Fixes als Pull Request)",
                "Zum Verwalten von Google-Home-Kameras",
                "Als Ersatz für YouTube Music"
              ],
              "correctIndex": 1,
              "explanation": "Jules arbeitet selbstständig im Hintergrund an deinem GitHub-Projekt und schlägt Änderungen sauber über einen Pull Request vor."
            },
            {
              "question": "Was ist die richtige Reihenfolge beim Veröffentlichen einer neuen App für Freunde & Familie?",
              "options": [
                "Erst ohne Test hochladen, danach hoffen",
                "Erst API-Keys fest in den öffentlichen Code schreiben",
                "Erst lokal bauen & mit /browser (inkl. Handy-Ansicht) testen, keine privaten Keys in den Code legen und dann sicher veröffentlichen",
                "Erst 100 € Extra-Credits kaufen"
              ],
              "correctIndex": 2,
              "explanation": "Getestet + keine privaten API-Keys im öffentlichen Code + 0-€-Hosting (z. B. GitHub Pages) ist die sicherste und sauberste Methode."
            }
          ]
        }
      }
    ]
  }
];

export const ALL_TASKS = LEARNING_PATHS.flatMap((path) =>
  path.modules.flatMap((mod) =>
    mod.tasks.map((task) => ({
      ...task,
      pathId: path.id,
      pathTitle: path.title,
      moduleId: mod.id,
      moduleTitle: mod.title
    }))
  )
);

export const ALL_MODULES = LEARNING_PATHS.flatMap((path) =>
  path.modules.map((mod) => ({
    ...mod,
    pathId: path.id,
    pathTitle: path.title
  }))
);
