---
title: Lernen durch Lehren
created: "2026-08-14T10:45:34-04:00"
updated: "2026-12-17T15:49:21-05:00"
type: concept
pedagogy: [active-learning, learning-by-teaching, scaffolding, self-regulated-learning]
technology: [generative-ai, intelligent-tutoring]
assessment: [feedback]
discipline: [cs education]
confidence: high
translation_of: concepts/learning-by-teaching
source_updated: "2026-12-15T07:57:47-05:00"
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
contributors: [editor]
ai_assist:
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-10"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-30"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
connected_concepts: [pedagogical-patterns, generative-ai, active-learning, constructivist, scaffolding, self-regulated-learning, metacognition, desirable-difficulties, cognitive-offloading, cs-education, collaborative-learning, intelligent-tutoring, pedagogical-agent, pedagogy]
connected_articles: [chatgpt-teachable-agent-programming-lbt-2024, explique-teachable-agent-algorithms-546-students-2026, prompting-teachability-novice-personas-lbt-2026, socrates-students-instructors-llms-lbt-2025, teaching-ai-vocabulary-lbt-llms-2026, knowloop-confusion-to-consolidation-2026, simulating-novice-students-machine-unlearning-2026, simulating-students-java-programming-errors-llms, knowledge-building-tutor-learning-2026, jin-neurodivergent-teachers-llm-robot-2026]
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

> **Lernen durch Lehren (LbT)** — der im Protégé-Effekt gründende Unterrichtsrahmen, in dem Studierende ihr Verständnis vertiefen, indem sie Material einer Peer-Person, einer unterrichteten Person oder einem Agenten erklären. Jahrzehntelange Arbeit zu LbT und Peer-Tutoring zeigt, dass das Erklären von Konzepten, das Vorwegnehmen von Missverständnissen und das Antworten auf Fragen Verständnis konsolidieren und [[transfer-of-learning|Transfer]] stützen. In der KI-Ära operationalisieren **lehrbare Agenten** —, und zunehmend **LLMs, die als Novizen-Unterrichtete konfiguriert sind** —, LbT in großem Maßstab und positionieren Studierende als Lehrende, die erklären, korrigieren und Lücken füllen müssen.

## Fragen zum Nachdenken

- Erinnern Sie sich an eine Zeit, in der Sie etwas erst wirklich verstanden, nachdem Sie es jemand anderem erklärt hatten. Was geschah geistig —, und warum, denken Sie, erzeugt Lehren tieferes Verständnis als bloßes Alleinstudium?
- Eine verbreitete Sicht ist, dass Lehren etwas für Expertinnen und Experten sei, und Novizen nichts beizutragen hätten. Doch „Lernen durch Lehren“ ruht auf der entgegengesetzten Prämisse: Die Vorbereitung aufs Lehren zwingt Sie, Wissen zu organisieren und Ihre eigenen Lücken zu finden. Wie rahmt das neu, wer vom Lehren profitiert?
- Die Seite beschreibt „lehrbare Agenten“ —, Software, die Studierende als Teil des Lernens unterrichten. Mit einem LLM können Sie einen Chatbot als fehlbaren Novizen-Unterrichteten konfigurieren, der Fragen stellt und Fehler macht. Was müssten Sie in einen solchen Unterrichteten einbauen, damit er das Lernen tatsächlich verbessert statt nur zu plaudern?
- Eine Herausforderung ist „Fehlbarkeit konstruieren“ (engineering fallibility): KI-Modelle sind darauf trainiert, Experten-, flüssige Antworten zu geben, was das Gegenteil des ringenden Novizen ist, den das Lernen-durch-Lehren-Paradigma will. Warum könnte ein fehleranfälliger Unterrichteter für das Lernen wirksamer sein als ein korrekter?
- Ein ChatGPT-basierter lehrbarer Agent verbesserte das Lernen, doch seine Tendenz, korrekten Code zu erzeugen, beschränkte die Fehlerkorrektur-Praxis. Wie könnte ein Werkzeug, das immer die richtige Antwort gibt, die lernende Person tatsächlich kurzhalten, die das Erkennen und Beheben von Fehlern üben muss?
- Wenn Sie eine Lernen-durch-Lehren-Aktivität für Ihren eigenen Kurs entwerfen sollten, was würde die Lehraufgabe *folgenreich* genug machen, dass Studierende echte Mühe hineinstecken statt eine Antwort zu kopieren und einzufügen?

## Einleitung

Lernen durch Lehren ist der Befund, üblicherweise auf den Protégé-Effekt zurückgeführt, dass die Vorbereitung aufs Lehren —, und das tatsächliche Erklären gegenüber einer anderen Person oder einem lehrbaren Agenten —, tiefere Verarbeitung erzeugt als Alleinstudium. Die Anforderungen des Lehrens zwingen Lernende, Wissen zu organisieren, [[misconceptions|Missverständnisse]] vorwegzunehmen und Erklärungen zu erzeugen, was Lücken im eigenen Verständnis offenlegt und [[metacognition|Metakognition]] stärkt. KI tritt von beiden Richtungen in die Idee ein: [[intelligent-tutoring|Tutorsysteme]] und lehrbare Agenten können die Rolle der oder des Studierenden spielen, während eine wachsende Literatur fragt, was mit dem Lernen geschieht, wenn die Maschine statt die lernende Person die Erklärung liefert ([[generative-ai|Generative KI]], [[cs-education|Informatikbildung]]).

## Der Protégé-Effekt

Lernen durch Lehren ruht auf dem Befund, dass die Vorbereitung aufs Lehren und das tatsächliche Erklären gegenüber einer anderen Person tiefere Verarbeitung erzeugt als Alleinstudium. Die Anforderungen des Lehrens —, Ideen artikulieren, Missverständnisse vorwegnehmen und Fragen beantworten —, zwingen Lernende, Wissen zu organisieren, Lücken im eigenen Verständnis zu identifizieren und Erklärungen zu erzeugen, die Behalten und Transfer stützen. Der Nutzen ist am deutlichsten in [[collaborative-learning|kollaborativen Lern]]kontexten und in gut strukturierten Domänen, die lehrbare Agenten stützen (z. B. Betty's Brain). Der Protégé-Effekt benennt den Mechanismus: Studierende bringen mehr Mühe auf und reflektieren tiefer, wenn sie sich für das Lehren von etwas verantwortlich fühlen, sodass sie [[misconceptions|Fehlvorstellungen]] klären und Lücken durch Erklärung und [[metacognition|Metakognition]] füllen.

## Lehrbare Agenten: Von regelbasiert zu konversationell

**Lehrbare Agenten** sind die Softwaresysteme, durch die Lernen durch Lehren operationalisiert wird —, eine lernende Person lehrt ein System als Teil des Lernens. Traditionelle lehrbare Agenten waren regel- oder abrufbasiert und konnten nur auf begrenzte Befehle antworten; ihre zentrale Einschränkung war die Unfähigkeit zu natürlichsprachlichem Dialog. [[llm|Large Language Models]] ändern das: Sie können Rollen flexibel über [[prompt-engineering|Prompting]] annehmen —, einschließlich der Rolle eines „Unterrichteten“, der Fragen stellt oder Fehler macht —, und sich auf offenen Dialog einlassen, was LbT in weniger strukturierten Domänen (Schreiben, Wortschatz) ermöglicht als zuvor möglich.

Die Evidenzbasis der Wissensdatenbank führt diese Verschiebung auf **konversationelle, LLM-basierte lehrbare Agenten** zurück:

- **ChatGPT als lehrbarer Agent** ([[chatgpt-teachable-agent-programming-lbt-2024|Chen et al.]]) unterstützt LbT in der Programmierung und verbessert Wissenszuwächse, Programmierfähigkeit und [[self-regulated-learning|selbstreguliertes Lernen]] —, doch seine Tendenz, korrekten Code zu erzeugen, beschränkt die Fehlerkorrektur-Praxis.
- **Explique in großem Maßstab** ([[explique-teachable-agent-algorithms-546-students-2026|Wang et al.]]) setzte einen KI-lehrbaren Agenten (Algorithm Apprentice) bei 546 Studierenden über ein elfwöchiges Semester ein und fand, dass erklärungsorientierter Dialog weniger inkorrekte Quiz-Einreichungen vorhersagt, während Wiederverwendung externer Inhalte mehr vorhersagt.
- **Wortschatzunterricht** ([[teaching-ai-vocabulary-lbt-llms-2026|Uchida et al.]]) nutzte ein LLM als Studierenden, um dynamische Fragen zu erzeugen, und verbesserte das Behalten nach 3 und 7 Tagen.

## Fehlbarkeit konstruieren: LLMs als Novizen-Unterrichtete

Eine zentrale Designherausforderung bei LLM-basierten teachable agents besteht darin, dass LLMs standardmäßig darauf trainiert sind, flüssige Antworten auf Expertenniveau zu erzeugen — genau das Gegenteil des fehlbaren Novizen, den das LbT-Paradigma vorsieht. Ein LLM zu einem guten Tutee zu machen, erfordert **die gezielte Konstruktion von Fehlbarkeit**:

- **Generierte Fehler können als authentisch durchgehen.** In einer verblindeten Annotationsstudie stuften Fachexperten 164 von 196 (83,7 %) der von LLMs generierten Java-Einreichungen fälschlich als von Menschen geschrieben ein, sodass ein Tutee realistische Bugs zum Debuggen liefern kann und nicht nur korrekten Code ([[simulating-students-java-programming-errors-llms|Keramati et al. (2026)]]).

- **[[prompting-teachability-novice-personas-lbt-2026|Prompting für Lehrbarkeit]]** (Miller & Bosch) ergab, dass constraint-basierte Prompts, die die Fehlerproduktion explizit erzwingen (z. B. „antworte falsch" oder „mache 2–3 Fehler"), novizenhaftes Verhalten weitaus zuverlässiger hervorrufen als persona-, fehlvorstellungs- oder unsicherheitsbasierte Prompts.
- **[[socrates-students-instructors-llms-lbt-2025|Konstruierte Wissenslücken]]** (Yang et al.) konzipieren Aufgaben, die das LLM ohne Wissen, über das nur der Studierende verfügt, nicht lösen kann — dadurch wird das Lehren zur Notwendigkeit und der passiven Überabhängigkeit beim Einsatz von LLMs als Tutor entgegengewirkt.
- **Expliques Vorgaben für die Lehrlingsrolle** (Wang et al.) weisen den Tutee an, (a) Novize zu bleiben, (b) so lange Klärungsfragen zu stellen, bis die Erklärung der Studierenden korrekt ist, und (c) die Zielerklärung niemals preiszugeben — und sich Studierenden, die die Rollen umkehren und den Tutee dazu bringen wollen, seinerseits zu erklären, zu *widersetzen*.
- **Verlernen als Weg zur Fehlbarkeit auf der Gewichtsebene.** Maschinelles Verlernen unterdrückt 16 gezielt ausgewählte Wissenskomponenten in Mistral-7B und senkt die Genauigkeit von etwa 0,75 bei einer Vergessensrate von 10% auf unter 0,5 bei 40%, während das Basismodell nahe 0,85 blieb. Das unterdrückte Wissen kehrte durch überwachtes Wiedererlernen und coach-geführten Dialog zurück, sodass der Wissensstand des Tutees ein Regler ist und keine feste Zuschreibung ([[simulating-novice-students-machine-unlearning-2026|Song, Guo & Lin, 2026]]).

- **Supervision als Tutee-Aufgabe.** In einer Design-Fallstudie über zwei Kurse hinweg stellen Studierende einen Allzweck-Assistenten ein, arbeiten ihn ein und coachen ihn und dokumentieren anschließend, was er falsch gemacht hat; die Lehrenden berichten, dass das Erklären von Konventionen gegenüber dem Tool diese Konventionen für die Studierenden selbst klärte ([[rodak-braddock-hire-ai-personal-assistants-2025|Rodak & Braddock, 2025]]).

## Fragenstellen, Selbstregulation und Aktivlernen

Zwei weitere Erschwinglichkeiten (affordances) kehren über die Wissensdatenbank wieder:

- **Fragen identifizieren Wissenslücken.** LbT-Systeme nutzen von Lernenden generierte Fragen, um Lücken offenzulegen und Verständnis zu verstärken, und [[teaching-ai-vocabulary-lbt-llms-2026|LLM-generierte Fragen]] ersetzen starre vorlagenbasierte Generatoren.
- **Teach-back legt offen, was Klärung verpasst.** In einem Review-System nach der Vorlesung mit 22 Teilnehmenden legte das reflektierende Teach-back eines Peer-Agenten konsistent Lücken offen zwischen dem, was [[learners|Lernende]] zu verstehen glaubten, und dem, was sie artikulieren konnten, die vorlesungsbegründete Klärung allein nicht offenbart hatte ([[knowloop-confusion-to-consolidation-2026|Fang & Reidsma (2026)]]).
- **LbT-[[scaffolding|Gerüste]] stützen Selbst-[[regulation|KI-Regulierung in der Bildung]].** Das Lehren eines [[conversational-ai|Konversationsagenten]] fördert [[self-efficacy|Selbstwirksamkeit]] und die Umsetzung selbstregulierter Lernstrategien und verbindet LbT mit [[desirable-difficulties|Wünschenswerte Schwierigkeiten]] —, die anstrengende Tat des Erklärens und Korrigierens ist selbst produktives Ringen, das die Reibungsbeseitigung der KI sonst tilgen würde.
- **Was Tutor-Lernen vorhersagt, ist Wissensaufbau, nicht [[prior-knowledge|Vorwissen]].** Über 23 [[k-12|Mittelstufen]]-Tutorinnen und Tutoren sagte der Anteil der Antworten, die Wissen aufbauten statt es zu wiederholen, konzeptuelle Post-Test-Werte voraus (β = .138, p < 0.05), während frühere Testwerte nicht vorhersagten, wer sie produzierte, und Tutorinnen und Tutoren mit geringem Vorwissen, die Wissen aufbauten, auf gleichem Niveau wie Peers mit hohem Vorwissen abschlossen ([[knowledge-building-tutor-learning-2026|Ameen et al., 2026]]).

## Warum es in der KI-Bildung zählt

Lernen durch Lehren ist das konstruktive, [[active-learning|aktive]] Gegenstück zum dominanten Muster LLM-als-Tutor. Wo ein Tutor Antworten gibt (und [[cognitive-offloading|Überabhängigkeit]] riskiert), macht eine LbT-Anordnung die oder den Studierenden zur Lehrkraft und erzwingt Erklärung, Lückenerkennung und Wissenskonstruktion. Dies positioniert LbT als Schlüsselstrategie, um [[generative-ai|generative KI]] von einer Krücke in ein Werkzeug für tieferes Lernen zu verwandeln, und verbindet sich mit [[desirable-difficulties|Wünschenswerte Schwierigkeiten]], [[active-learning|Aktives Lernen]] und [[constructivist|konstruktivistischer]] [[pedagogy|Pädagogik]].

**Der Unterrichtete muss nicht auf einem Bildschirm sitzen.** Eine kleine Nutzerstudie fand, dass [[neurodiversity|neurodivergente]] junge Erwachsene mit IDD einem LLM-gesteuerten [[educational-robotics|Roboterhund]] etwas beibrachten, indem sie seine Fähigkeiten testeten, Befehle in Schritte zerlegten und auf Hinweise in der Umgebung zeigten; neurotypische Teilnehmende gaben überwiegend Zielbefehle ([[jin-neurodivergent-teachers-llm-robot-2026|Jin et al., 2026]]). Das Setting war ein nachgebautes Zuhause statt ein Klassenzimmer, daher ist das Ergebnis eine Designhypothese für [[embodied-learning|verkörperte]] lehrbare Agenten und kein Beleg für [[learning-gains|Lernzuwächse]].

## Implikationen für die Praxis

### Gestaltungsmuster für einen KI-Unterrichteten

Die obige [[research-methods-aied|Forschung]] konvergiert auf einige wiederverwendbare Muster, um ein standardmäßig-Experten-LLM in einen produktiven Unterrichteten zu verwandeln:

- **Restriktionsbasierte Novizen-Prompts (am zuverlässigsten).** Statt das Modell zu bitten, „so zu tun, als sei es eine verwirrte Person“, erzwingen Sie explizit Fehlbarkeit und eine Lehrschleife, z. B.: *„Du bist ein Novizen-Studierender, der über [Konzept] lernt. Bitte mich, es dir beizubringen. Stelle klärende Fragen und liege bei 2–3 Dingen absichtlich falsch während unseres Gesprächs. Nenne nie selbst die richtige Antwort —, warte, bis ich es erkläre, und sage mir dann, ob ich Sinn ergeben habe.“*
- **Die Rückwärts-Lehren-Wache.** Fügen Sie eine Regel hinzu, dass der Unterrichtete *ablehnen* muss, die Antwort zurückzuerklären, wenn die oder der Studierende versucht, die Rollen zu tauschen. *„Wenn ich dich bitte, das Problem zu lösen oder das Konzept zu erklären, erinnere mich daran, dass ich die Lehrperson bin, und bitte mich, es stattdessen zu erklären.“* Explique zeigt, dass dieser Widerstand es ist, was die LbT-Interaktion erhält.
- **Konstruierte Wissenslücken.** Strukturieren Sie die Aufgabe so, dass das Modell *nicht* ohne Informationen antworten kann, die nur die oder der Studierende hat —, das Wissen der oder des Studierenden wird echt notwendig, nicht optional. Das verwandelt die Interaktion von optionalem Geplauder in verlangtes Lehren.
- **Ein externes Erfolgskriterium.** Geben Sie dem Lehren eine echte Konsequenz —, ein Türwächter-Quiz, das sich nur öffnet, nachdem die oder der Studierende erfolgreich gelehrt hat (Explique), oder eine Code-bewertende Plattform, die die Ausgabe des Agenten bestehen muss (Chen). Rechenschaftspflicht ist es, was echte Mühe aufrechterhält und verhindert, dass die ganze Übung zum Abhakkasten wird.

### Tipps für Lehrende

- **Machen Sie die Lehraufgabe folgenreich, nicht zu Beschäftigungsaufwand.** Die stärkste Evidenz für [[student-engagement|Engagement]] stammt von Aktivitäten, die zählen —, Explique hängte ein bewertetes Quiz hinter die Lehraufgabe; Chen band die Ausgabe des Unterrichteten an das Bestehen einer bewertenden Plattform. Wenn Lehren rein optional ist, werden Studierende den schweren Teil rational überspringen.
- **Geben Sie Studierenden ein Lehrprotokoll, nicht nur ein Chatfenster.** Gerüsten Sie die Interaktion mit einer Struktur —, „erkläre das Konzept → gib ein konkretes Beispiel → beantworte die Fragen des Unterrichteten → prüfe auf Verständnis“ —, sodass offener Dialog zu einer absichtsvollen Lehrabfolge wird statt zu ziellosem Geplauder.
- **Adressieren Sie Content-Dumping direkt.** Explique fand, dass direktes Kopieren und Einfügen externer Inhalte von unter 15% auf 30–35% der Interaktionen bis Semesterende stieg. Sagen Sie Studierenden, warum Einfügen den Zweck vereitelt, und erwägen Sie einen Rechenschaftsschritt (z. B. „erkläre das Missverständnis des Agenten in deinen eigenen Worten“).
- **Paaren Sie LbT mit Debugging-Praxis.** Weil KI korrekten Code schreibt, können Studierende Fehlerkorrektur-Praxis verlieren. Bitten Sie den Unterrichteten absichtlich, etwas *falsch zu implementieren*, oder folgen Sie der Lehrsitzung mit einer Fehlersuchaufgabe, damit Debugging in der Schleife bleibt.
- **Achten Sie auf den Aufwandgradienten.** Erwarten Sie, dass Neuheit verblasst; planen Sie, die Zielkonzepte zu variieren, Herausforderung hinzuzufügen, oder zu rotieren, welche Studierenden die [[teacher-role|Lehrrolle]] übernehmen, um kognitive Mühe über ein Semester aufrechtzuerhalten.

### Tipps für Entwickelnde

- **Bevorzugen Sie harte Restriktionen über Persona allein.** Prompting auf „Unsicherheit“ oder „eine Studierenden-Persona“ ist unzuverlässig; erzwingen Sie explizit Fehler und eine Klärungsschleife. (Siehe [[prompting-teachability-novice-personas-lbt-2026|Miller and Bosch (2026)]].)
- **Bauen Sie ein Abschlusskriterium.** Definieren Sie, *wann die oder der Studierende genug erklärt hat* (Explique nutzte eine LLM-Werkzeugfunktion, die an den Lernzielen des Konzepts hing), sodass die Interaktion auf Verständnis endet, nicht auf einem Zeitlimit oder einer festen Zugzahl.
- **Protokollieren und kodieren Sie den Dialog.** Explique nutzte Wörter-pro-Minute-Erkennung plus LLM-semantische Kodierung, um Interaktionen als Detailed / Minimal / External Content Use zu klassifizieren —, jenes Signal ist, wie Sie Umgehung und sinkendes Engagement erkennen, bevor es zum Problem wird.
- **Geben Sie Lehrenden ein Dashboard.** Abschlussraten und [[qualitative-research|qualitative]] Muster in Lehrinteraktionen lassen einen Menschen eingreifen, wenn die Mühe sinkt (Expliques Lehrende überwachten genau das).

### Implikationen und offene Fragen

- **LbT ist ein skalierbares Gegenmittel gegen KI-Überabhängigkeit** —, es kehrt die Tutor/Studierenden-Rolle um und hält die lernende Person kognitiv aktiv, was mehr zählt, je flüssiger und „hilfsbereiter“ KI wird.
- **Fehlbarkeit ist ein Merkmal, kein Bug.** Ein Unterrichteter, der *zu* korrekt ist, entfernt die Fehlerkorrektur und Lückenerkennung, die LbT wirken lassen; gestalten Sie für das produktive Ringen statt dagegen.
- **Offene Fragen bleiben:** Wie halten sich LbT-Interaktionen über ein Semester hinaus, wenn Neuheit vollständig verblasst? Überträgt sich LbT in gleichem Maßstab auf nicht-Informatik-, weniger strukturierte Domänen? Kann automatisierte Dialogkodierung ein praktischer, echtzeitnaher Engagement-Monitor für Lehrende werden? Und wie halten wir die Lehrrolle für *jede*n Studierende*n* sinnhaft statt für eine motivierte Minderheit?

## Verbreitete Fehlvorstellungen

**„Jeder Unterrichtete funktioniert, denn der Nutzen liegt im Erklären."** Der Nutzen hängt davon ab, dass die Antworten des Unterrichteten informativ sind. Ein Unterrichteter, der bereits alles versteht, gibt dem Tutor keine Lücke zu entdecken, weshalb es **Ingenieursarbeit an der Fehlbarkeit** braucht, um ein LLM zu einem guten Unterrichteten zu machen — entworfene Fehler und Verwirrung, die die Lehr-Studierende diagnostizieren und korrigieren muss. Der Protégé-Effekt kommt aus der Unwissenheit des Unterrichteten; ein fähiger Unterrichteter entfernt den Mechanismus.

**„Generierte Fehler sind gut genug, weil sie falsch sind."** Nur wenn sie plausibel sind. In einer verblindeten Annotationsstudie **klassifizierten Expertinnen und Experten 164 von 196 (83,7%) der LLM-generierten Java-Einreichungen als authentische** Studierendenarbeit — was zugleich Beleg dafür ist, dass die Fehler realistisch sind, und eine Warnung, dass ein Unterrichteter auf Weisen falsch liegen kann, die die falsche Diagnose lehren.

**„Ein LLM zu bitten, sich verwirrt zu geben, ist ein trivialer Prompt."** Es ist ein Designproblem, weil die Fehlbarkeit auf das unterrichtete Konzept und auf das aktuelle Modell der Lernend-Lehrenden kalibriert sein muss. Zufällige Fehler erzeugen Debugging-Übung; Fehler, die eine spezifische plausible Fehlvorstellung widerspiegeln, erzeugen konzeptuelle Umstrukturierung, und nur das zweite ist das pädagogische Ziel.

**„Lernen durch Lehren ist eine weichere Aktivität als unterrichtet zu werden."** Es ist anspruchsvoller. Sich aufs Unterrichten vorzubereiten erzwingt die Organisation des Wissens und das Auffinden der eigenen Lücken, weshalb der Ansatz Missverständnisse sichtbar macht, die passives Rezipieren verdeckt — die Schwierigkeit ist der Mechanismus, nicht ein zu minimierender Kostenfaktor.
