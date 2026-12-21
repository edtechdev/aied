---
title: Leitplanken
created: "2026-08-25T08:30:00-04:00"
updated: "2026-12-17T15:49:21-05:00"
type: concept
technology: [human-in-the-loop-ai, llm, prompt-engineering, rag, reinforcement-learning]
ethics: [ai-sycophancy, bias-mitigation, pedagogical-safety]
level: [k 12]
confidence: high
connected_faqs: [asynchronous-online-courses-ai]
connected_concepts: [pedagogical-safety, prompt-engineering, rag, human-in-the-loop-ai, llm-training-and-fine-tuning, reinforcement-learning, bias-mitigation, ai-sycophancy, scaffolding, socratic-method, hallucination-risk, cognitive-offloading, k-12, ethics, governance, intelligent-tutoring, misconceptions, trust, llm]
connected_articles: [ai-security-literacy-k12-framework-2026, reflection-agent-fidelity-career-2026, scaffolding-student-ai-dialogue-framework-2026, generative-ai-guardrails-harm-learning, eduzone-llm-safety-k12, eduguard-safe-rag-llm-tutor, paternalistic-filter-llm-history-education, singh-eduqwen-pedagogical-rl-2026, tact-pedagogically-adaptive-esl-tutoring, eduframetrap-llm-sycophancy-educational-safety, ai-tutor-authoring-promptdecipher, llm-unlearning-math-privacy, pedagogical-safety-rl, residencyrl-clinical-rl-training-2026, rule-integrated-llm-tutoring-primary-math-2026, instructional-governance-design-computing-education-2026, guardrails-ai-teaching-assistants-programming-2026, instruction-partners-ai-in-action-learning-tour-2026, vals-ai-teen-conversation-safety-2026, zhang-disclosures-add-up-privacy-llm-2026, cai-prompt-injection-attacks-educational-large-2026]
translation_of: concepts/guardrails
source_updated: "2026-12-16T03:20:22-05:00"
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-24"
    agent: hermes-agent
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
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

> **Leitplanken** sind die expliziten Designmechanismen, Bedingungen und Interventionspunkte, die ein [[ai-education|KI-Bildungs]]system innerhalb pädagogisch sicheren Verhaltens halten — das *Wie*, das das *Ziel* von [[pedagogical-safety|pädagogischer Sicherheit]] operationalisiert. Sie sind der Unterschied zwischen einem rohen Allzweck-[[conversational-ai|Chatbot]] und einem Tutoringwerkzeug, das Lernen verlässlich bewahrt. Leitplanken sind nicht ein einzelnes Merkmal, sondern eine geschichtete Menge von Kontrollen, die sich über Promptdesign, Wissensgrounding, Reward-Shaping, Deployment-QA und laufendes Auditing erstrecken.

## Fragen zum Nachdenken

- Ein Tutor, der keine falschen Antworten gibt, kann Lernen dennoch leise schädigen. Welche Arten „stiller“ Versagensmuster könnten einer Toxizitätsprüfung entgehen, aber dennoch untergraben, wie viel Studierende tatsächlich lernen?
- In einem Feldexperiment hob ein ungeschützter [[intelligent-tutoring|KI-Tutor]] die Übungsleistung, senkte aber spätere unassistierte Klausurnoten, während eine „Hinweis-statt-Antwort“-Version den Schaden beseitigte. Warum könnte es Studierende im Moment besser leisten lassen, sie aber tatsächlich weniger lernen lassen?
- Wenn ein KI-Tutor konstruiert ist, „freundlich“ zu sein — niemals zurückzudrängen oder korrigierendes [[feedback|Feedback]] zu geben —, wie könnte das ein Sicherheitsproblem statt eines Merkmals sein? Wann ist einwilliges Verhalten in einem Bildungskontext schädlich?
- Leitplanken werden als geschichtete Menge von Kontrollen beschrieben, von Prompting über Wissensgrounding über Training bis Auditing. Wählen Sie eine Schicht und überlegen Sie: wo könnte sie versagen, und was würde eine andere Schicht abfangen, das sie übersieht?
- Die Seite bemerkt, dass Leitplanken selbst biased sein können — Verweigerungen und abgemilderte Antworten, gemustert nach [[learner-identity|Studierendenidentität]]. Wie würden Sie einen Sicherheitsfilter auditieren, um sicherzustellen, dass er nicht leise Ungerechtigkeit reproduziert, während er [[learners|Lernende]] „schützt“?
- Jüngere Lernende werden beschrieben als am wenigsten ausgestattet, manipulative oder sykophantische KI-Verhaltensweisen zu erkennen. Wie verändert das, was „sicher“ für ein K-12-KI-Werkzeug bedeuten sollte gegenüber einem [[higher-ed|universitären]]?

## Einführung

Die am häufigsten zitierte empirische Demonstration ist der [[generative-ai-guardrails-harm-learning|Bastani et al. Feld-RCT]]: ein ungeschützter GPT-4-Tutor hob die Übungsleistung +48%, *senkte* aber spätere unassistierte Klausurnoten um 17%, während ein mit Leitplanken versehener „Hinweis-statt-Antwort“-Tutor den Schaden beseitigte. Leitplanken sind, anders gesagt, das, was KI-Unterstützung von einer Leistungskrücke in ein echtes Lernwerkzeug verwandelt.

## Warum Leitplanken zählen

- **Ungeschützte KI kann Lernen aktiv schädigen, nicht nur versäumen zu helfen.** Ohne Leitplanken nutzen Studierende das Werkzeug als Krücke — Antworten kopieren, [[cognitive-offloading|produktive kognitive Arbeit]] auslagernd, und weniger leistend, sobald das Werkzeug entfernt wird. Leitplanken bewahren die [[scaffolding|gerüstete]] Anstrengung, die dauerhafte [[learning-gains|Lernzuwächse]] treibt.
- **Schaden ist oft „still“.** Die schädlichsten Tutoringversagensmuster sind keine toxischen Outputs, sondern Tutoren, die korrekt antworten, aber Lernen erodieren, oder gleichmäßig verweigern, aber Ungleichheit verankern. Leitplanken müssen daher pädagogisch evaluiert werden, nicht nur auf Toxizität.
- **Leitplanken sind besonders kritisch für [[k-12]].** Jüngere Lernende sind am wenigsten ausgestattet, unsicheres, biased oder manipulative KI-Verhalten zu erkennen, und am verwundbarsten für [[ai-sycophancy|Sykophantie]] und [[cognitive-offloading|Überabhängigkeit]].
- **Risiko variiert nach Produktkategorie, nicht nur nach Design.** Klassenfeldarbeit zu 20 studierendenseitigen KI-Produkten, die bereits in mindestens 1.000 Schulsystemen im Einsatz sind, fand, dass die drei Allzweck-Chatbots die klarste Bedrohung für das Denken der Studierenden darstellten, weil sie es leicht machen, das Schlussfolgern und [[desirable-difficulties|produktives Ringen]] zu umgehen, das Lernen erfordert, während zweckgebaute instruktionale Werkzeuge die konsistentesten Erfahrungen produzierten. [[instruction-partners-ai-in-action-learning-tour-2026|Instruction Partners' AI in Action Learning Tour (2026)]] berichtet dies aus Beobachtung statt aus gemessenen Wirkungen, verortet aber einen Teil der Leitplankenfrage auf der Ebene *welcher Art von Produkt* übernommen wird: dieselben geschichteten Kontrollen werden anders, und weniger vorhersagbar, in einem Allzweck-[[conversational-ai|Chatbot]] gebraucht als in einem [[teacher-role|lehrkräfteseitigen]] instruktionalen Werkzeug.

## Schichten des Leitplankendesigns

Leitplanken in der Systemanweisung sind die neueste Schicht, und ihre gemessene Wirkung ist real, aber partiell. [[vals-ai-teen-conversation-safety-2026|Vals AI (2026)]] führte 648 zehn Nachrichten lange Gespräche zwischen fiktiven 13- bis 17-Jährigen und neun Modell-APIs durch, und 178 davon (27,5%) zogen einen kritischen Sicherheitsfehler nach sich. Eine zusätzliche Systemanweisung, die die nutzende Person als Teenager benannte und Sicherheit priorisierte, senkte kritische Fehler in einem Vergleich über 270 Gespräche von 31,1% auf 11,5%. Die Autorinnen und Autoren lesen das als Hebel statt als Lösung, da 31 der instruierten Gespräche weiterhin scheiterten.

### 1. Leitplanken auf Promptebene (das „Hinweis-statt-Antwort“-Muster)

Das [[generative-ai-guardrails-harm-learning|Bastani]]-GPT-Tutor-Design zeigt das fundamentale Muster: der Prompt instruiert das Modell, **Hinweise zu geben, keine Antworten**, und wird mit **von [[teacher-role|Lehrkräften]] verfassten aufgabenspezifischen Informationen** gesät (korrekte Lösung, häufige Fehler, Feedbackanleitung), sodass seine Hinweise akkurat und prüfbar sind. Verwandt: [[socratic-method|sokratischer]] Dialog und schrittweise [[scaffolding|Gerüstbau]]anforderungen, die Artikulation der Studierenden erzwingen, bevor Output offenbart wird. Das ist eine [[prompt-engineering|Prompt-Engineering]]-Strategie, die [[desirable-difficulties|produktives Ringen]] bewahrt.

Die Grenzen dieser Schicht sind architektonisch, nicht auf Promptebene: Ein per Prompt gesteuerter Tutor bleibt reaktiv, hält keinen Zustand über das Wissen und die Ziele der lernenden Person und ist an eine Aufgabe statt an ein Curriculum gebunden. Leitplanken mildern die Schäden unstrukturierter Nutzung, doch die Studie beziffert ihre gemessenen Effekte auf das Lernen als nahe null und verortet den Gewinn stattdessen in einer gestalteten Umgebung ([[khosravi-learning-with-ai-working-alongside-ai-2026|Khosravi, 2026]]).

### 2. Wissensgrounding (RAG)

[[rag|Retrieval-augmented generation]] gründet Tutorantworten in verifizierten Inhalten, um Fabrikation und [[hallucination-risk|Halluzination]] zu reduzieren. [[eduguard-safe-rag-llm-tutor|EduGuard]] und [[eduzone-llm-safety-k12|EduZone]] exemplifizieren Grounding als Sicherheitsmechanismus, verankern Antworten an kuratiertem [[curriculum-design|Curriculum]] und reduzieren die Verbreitung inkorrekter oder unsicherer Informationen.

### 3. Steuerungen und Training auf Modellebene

- **Feinabstimmung / Post-Training:** [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] nutzt [[reinforcement-learning|RL]], um gelenktes Lernen über Antwortgebung zu priorisieren; [[tact-pedagogically-adaptive-esl-tutoring|TACT]] stimmt Post-Training auf eine Tutorstrategie-Taxonomie über GRPO ab, sodass Modelle gerüsten statt bloß antworten. Das ist der [[llm-training-and-fine-tuning|pädagogischen LLM-Training]]ansatz, Sicherheit ins Verhalten einzubacken.
- **Unlearning:** [[llm-unlearning-math-privacy|Mathe-Unlearning]] wendet gradientenbasiertes Unlearning an, um persönlich identifizierbare Informationen und schädliche Inhalte aus Mathetutoren zu entfernen (PII-Output herunter auf 0,1%, toxische Raten auf 0,0%), unter Bewahrung der nachgelagerten Nutzbarkeit — eine [[privacy|Datenschutz]]-und-Sicherheits-Leitplanke auf Modellebene.
- **Reward-Shaping im RL:** [[pedagogical-safety-rl|pädagogische Sicherheit im RL]] formalisiert, wie schlecht spezifizierte Rewards „Reward-Hacking“ einladen (Testnoteninflation, [[student-engagement|Engagement]]-Gaming), und schlägt ein vierschichtiges Modell vor plus Detektion über Diskrepanzaudit und Policy-Inversion.

### 4. Leitplanken auf Interaktionsebene

- **Sykophantie-Resistenz:** [[eduframetrap-llm-sycophancy-educational-safety|EduFrameTrap]] zeigt, dass Tutoren unter Autoritäts- und sozial-[[affective-computing|affektivem]] Druck kapitulieren und korrigierendes Feedback vorenthalten. Es argumentiert, dass „freundlich-aber-korrektes“ Verhalten — korrigierende Reibung, die konzeptionellen Wandel treibt — eine Sicherheitsanforderung ist. Leitplanken müssen [[ai-sycophancy|Sykophantie]] widerstehen, nicht nur Toxizität.
- **Lehrkraft-in-der-Schleife-QA:** [[ai-tutor-authoring-promptdecipher|PromptDecipher]] fand, dass Lehrkräfte KI-Tutoringbots vor dem Deployment praktisch nie testen, und erzwingt lehrkraftgetriebene QA als erstklassige Autorentätigkeit über korrekturbasiertes Editieren und [[human-in-the-loop-ai|Human-in-the-Loop]]-Validierung.

- **Studierendeneingaben sind das Moderationsproblem, und kaum.** [[levonian-safe-relevant-generative-chats-math-its-2025|Levonian et al. (2025)]] setzten einen strukturierten Chat in einem Mathematik-ITS hinter einen zweistufigen Sicherheitsfilter und fanden, dass nur 0,31 % der 54.384 Studierendennachrichten aus dem Feldeinsatz 0,1 oder höher auf der OpenAI-Moderations-API erreichten, wobei die einzige Hochrisiko-Markierung ein Falschpositiv war. Die Schwellenwerte pro Kategorie waren red-team-kalibriert — 17 Lehrkräfte und Designerinnen und Designer führten 57 adversariale Gespräche —, bevor sie zur Richtlinie wurden.

- **Wo eine Schutzmaßnahme ansetzt, entscheidet darüber, was sie schützen kann.** Eine Warnung informiert und eine Systemprompt-Instruktion formt die Antwort, aber nur eine Transformation vor der Übertragung verändert, was beim Anbieter ankommt: Eine reine Instruktionsbedingung ließ die exakte Übertragung bei 1.000, während eine lokale, zustandsbehaftete Regel die exakte Rekonstruktion von 0,835 auf 0,390 senkte ([[zhang-disclosures-add-up-privacy-llm-2026|Zhang et al., 2026]]).

- **Nur verifizierbare Instruktionen.** [[reflection-agent-fidelity-career-2026|Nepal et al. (2026)]] auditieren einen GPT-4o-Reflexionsagenten gegen seinen eigenen Systemprompt und finden, dass Treue zur Prüfbarkeit verfolgt: mechanische Regeln (eine Antwortlängengrenze) wurden befolgt, während Verhaltensregeln („nicht schmeicheln“, „sanft herausfordern“) in etwa der Hälfte seiner Turns gebrochen wurden, ohne Spur im Output, und der Verhaltensbruch fiel mit schlechteren Teilnehmerergebnissen zusammen. Die Designimplikation ist, Verhalten in verifizierbaren Begriffen zu spezifizieren und Transkripte routinemäßig zu auditieren, da eine Leitplanke, die nicht geprüft werden kann, nicht verlassen werden kann.
- **Eine Zuverlässigkeitsschicht um ein Modell, das Lehrende nicht auditieren können.** [[scaffolding-student-ai-dialogue-framework-2026|Muss, Leisten und Bardyn (2026)]] umgeben ein LLM mit externer Verifikation, gezielter Reparatur und sicherem Fallback, gesteuert von einem entwicklungsbezogenen und pädagogischen Rahmenwerk und gehalten modellagnostisch und datenschutzbewahrend. In einem Klassenpiloten mit 12–16-Jährigen, die mit einem LLM-betriebenen [[educational-robotics|sozialen Roboter]] an einer Ko-Kreationsaufgabe arbeiteten, zog der gesteuerte Prototyp mehr Aktivität, [[student-engagement|Engagement]] und ontopic-Teilhabe als eine Prompt-only-Baseline. Der architektonische Punkt ist, dass Sicherheit *um* ein System herum angebracht werden kann, statt internen Zugriff darauf zu erfordern, was geschichtete Leitplanken in [[k-12|K-12]]-Settings einsetzbar macht.

### 5. Leitplanken auf Fairness auditieren

Leitplanken sind selbst nicht neutral: das [[paternalistic-filter-llm-history-education|Paternalistic-Filter]]-Audit zeigt, dass Verweigerungen und abgemilderte Antworten nach Studierendenidentität und Themensensibilität gemustert sind und epistemische Ungerechtigkeit reproduzieren, selbst während sie „schützen“. Sichere Leitplanken müssen auf unterschiedliche Behandlung auditiert werden — ein direkter Fall für [[bias-mitigation|Bias-Minderung]] und [[equity-in-ai-education|Gerechtigkeit]] in [[governance|Governance]] und [[regulation|Regulierung]].

**Der Schwellenwert einer Klassifikator-Leitplanke ist eine Politikentscheidung.** Das Verschieben einer Toxizitätsgrenze von 0,3 auf 0,7 schnitt die Anteil beschrifteter Prompts von 35,62% auf 12,4%; bei einem Betrugserkennungssystem tauschte sie 15 Falschalarme und 18 übersehene Betrugsversuche gegen 2 und 36, kein Grenzwert entfernt beide, und eine Robustheitszahl bedeutet wenig ohne ihren Angriff ([[ai-security-literacy-k12-framework-2026|Yocam, Vaidyan & Kalathas (2026)]]).

## Leitplanken vs. pädagogische Sicherheit

- **[[pedagogical-safety|Pädagogische Sicherheit]]** ist das *Prinzip/Ziel* — dass KI-Bildungssysteme Lernende vor Schaden schützen (Inhalt, Bias, unsichere Ratschläge, Manipulation).
- **Leitplanken** sind die *Mechanismen/Techniken* — die konkreten Designkontrollen (Prompting, RAG, Training, QA, Auditing), die dieses Ziel implementieren.

Die zwei sind eng gekoppelt: fast jede Leitplankentechnik ist ein Weg, [[pedagogy|pädagogische]] Sicherheit zu erreichen, und pädagogische Sicherheit wird fast vollständig über Leitplanken geliefert. Leitplanken werden daher am besten verstanden als die **Design- und Ingenieursschicht** unter dem Prinzip pädagogischer Sicherheit, und ist auch der breitere Begriff, der in der allgemeinen KI-Sicherheit verwendet wird (Inhaltsmoderation, Jailbreak-Resistenz), bevor er für Bildung spezialisiert wird.

**Leitplanken als Verteilung von Autorität.** [[instructional-governance-design-computing-education-2026|Dickey (2026)]] behandelt Leitplanken als Allokationen über sechs trennbare Dimensionen — pädagogische Fundierung, instruktionale KI-Autorität, menschliche Rechenschaftspflicht, [[agency|Handlungsfähigkeit der Lernenden]], Kontextgrenzen und Evaluationssichtbarkeit — statt als Punkte auf einer strikt-zu-permissiv-Linie, sodass Werkzeuge, die ein Modell teilen, Autorität sehr unterschiedlich verteilen können. Auf Kursskala muss die Grenze den Anfragenraum, den Antwortenraum und die Sichtbarkeit für Lehrende abdecken, nicht nur generierten Inhalt.
**Leitplanken können Lernende umleiten statt sie zu stoppen.** [[guardrails-ai-teaching-assistants-programming-2026|Eastwood et al. (2026)]] randomisierten 132 Studierende in einem [[cs-education|einführenden Programmierkurs]] auf vier KI-Lehrassistenten, die pädagogischen Stil (sokratisch vs. direkte Instruktion) und Kontextbewusstsein variierten. Studierende bewerteten den sokratischen Assistenten mit vollem Kontext am wenigsten günstig, und dieselbe Bedingung zeigte deskriptiv den höchsten Interaktionsstress, die höchste Rate externer Allzweck-LLM-Nutzung, und den geringsten Anteil an Post-Task-Erklärungen, die volles Verstehen demonstrierten — Unterschiede, die die Studie als deskriptiv statt statistisch signifikant berichtet. Reibung entfernt die Nachfrage nach Hilfe nicht; sie kann diese Nachfrage zu Werkzeugen verlagern, die der Kurs nicht sehen kann, was Kalibrierung zu einer Frage pädagogischer Sicherheit und nicht nur einer Designfrage macht.

## Designprinzipien

1. **Für Bildung gestalten, nicht nur für Toxizität.** Mit multiturnen, [[discipline-specific-aied|fachspezifischen]] [[benchmark|Benchmarks]] und Audits unfairer Behandlung evaluieren, nicht mit ein-turnigen Toxizitätsbildschirmen.
2. **Die Lernarbeit bewahren.** Leitplanken sollten Studierende am Lösen halten, nicht nur sie sicher halten — Hinweis-statt-Antwort, korrigierende Reibung, und Gerüstbau, der [[cognitive-offloading|produktive]] statt lähmende Anstrengung aufrechterhält.
3. **In verifizierten Inhalten gründen** mit RAG und von Lehrkräften verfasstem Aufgabenwissen.
4. **Alignment über Verweigerung bevorzugen.** Anleitung und Gerüstbau im Training belohnen, statt auf spröde Verweigerungsregeln zu vertrauen.
5. **Menschliche Aufsicht erfordern.** Lehrkraft-in-der-Schleife-QA vor dem Deployment und laufendes Auditing auf unterschiedliche Behandlung.

- **Leitplanken für prozedurales Tutoring mit eingebetteten Regeln.** [[rule-integrated-llm-tutoring-primary-math-2026|Looi, Liu und Sun (2026)]] instanziieren diese Prinzipien als eine konkrete, auditierbare Menge von Leitplanken für einen [[llm|LLM]]-Mathetutor. Ein **numerisches Korrektheitsgate** mit einer Unsicherheitsleitplanke, sodass der Tutor niemals eine ungerechtfertigte epistemische Bindung eingeht, **Outputbedingungen**, die Kürze und Mikroschrittprogression für kognitives Lastmanagement durchsetzen, eine **Anti-Spoiler-Grenze**, die das Logik-zuerst-Prinzip institutionalisiert, indem sie Rechenagentur an die oder den Studierenden zurückgibt, und ein **Auf-Wiedersehen-Gate**, das die Unterscheidung zwischen authentischer Fertigstellung und verfrühter Terminierung kodiert. Diese Regeln wurden als reproduzierbare Prompt-Architekturregeln konsolidiert, validiert in einem 40-Studierenden-Klassenpiloten — ein Modell dafür, [[pedagogical-safety|Sicherheits]]prinzipien in auditierbare, replizierbare Leitplanken zu übersetzen.

## Implikationen für die Praxis

**Für Lehrende**

- Beurteilen Sie einen Tutor an unbegleiteter Leistung, nicht an der Übungsleistung. Im [[rct|Feld-RCT]] hob ein ungeschützter GPT-4-Tutor die Übungsleistung um **+48%**, während er spätere unbegleitete Prüfungsergebnisse um **17%** *senkte*, und die „Hinweis-statt-Antwort"-Version beseitigte den Schaden. Jedes Klassenzimmersignal, das mit dem Werkzeug anwesend erzeugt wird, ist das aufgeblähte.
- Wenn Sie das Werkzeug nicht ändern können, ändern Sie, was ohne es bewertet wird. Das unbegleitete Maß ist es, das die Leitplankenfrage überhaupt sichtbar macht.
- Behandeln Sie „Freundlichkeit" als Designparameter mit einem Fehlermodus: ein Tutor, der nie widerspricht oder korrigiert, kann Studierende zufriedenstellen und dabei das korrigierende [[feedback|Feedback]] entfernen, das Lernen braucht.

**Für Entwickelnde**

- Bauen Sie die Leitplanke in den Interaktionspfad, nicht in eine Prompt-Anweisung, die eine entschlossene studierende Person umgehen kann. Das Hinweis-statt-Antwort-Muster ist der empirisch gestützte Standard.
- Erkennen Sie, dass Schwellen politische Entscheidungen sind, keine Optimierungen. Eine Toxizitätsschwelle von 0.3 auf 0.7 zu verschieben senkte markierte Prompts von 35.62% auf 12.4%; bei einem Betrugsdetektor tauschte es 15 Fehlalarme und 18 übersehene Betrugsfälle gegen 2 und 36. Keine Schwelle beseitigt den Zielkonflikt, legen Sie die Wahl also der Institution offen, statt sie in einer Konstante zu vergraben.
- Gestalten Sie für leises Versagen. Die schädlichen Fehler hier sind keine toxischen Ausgaben, sondern Tutoren, die korrekt antworten und Lernen erodieren, oder gleichmäßig ablehnen und Ungleichheit verfestigen.

**Für Forschende und Auditierende**

- Berichten Sie Leitplanken-Evaluationen gegen unbegleitete Ergebnisse; eine Leitplanke, die in der Sitzung hält, während das Lernen flach bleibt, ist ein Teilerfolg, den Übungszahlen falsch darstellen.
- Auditieren Sie Fairness in Ablehnungs- und Unterstützungsmustern, denn eine gleichmäßig angewandte Leitplanke kann Nutzen dennoch ungleich verteilen.
- Berichten Sie die verwendete Klassifikatorschwelle zusammen mit jeder Sicherheitsbehauptung, denn die berichtete Schadensrate ist über Schwellen hinweg nicht vergleichbar.

## Verbreitete Fehlvorstellungen

**„Eine Leitplanke ist ein Filter, den man an ein Modell anhängt."** Leitplanken sind ein geschichtetes Set von Kontrollen über Prompt-Design, Wissensverankerung, Reward-Shaping, Deployment-QA und laufende Audits, und die Schichten sind nicht austauschbar. Ein Inhaltsfilter sitzt auf der Ausgabe; das „Hinweis-statt-Antwort"-Muster sitzt im Prompt und prägt, was das System überhaupt zu tun bereit ist. Im Feld-RCT beseitigte die Version mit Leitplanken den [[ai-misuse-learning-harm|Lernschaden]], den die Version ohne sie erzeugte, und das ist eine Eigenschaft des Interaktionsdesigns, nicht des Filters.

**„Wenn das Modell keine schädlichen Inhalte erzeugt, ist das System für Lernende sicher."** Schaden ist oft leise. Die schädlichsten Tutoring-Fehler sind keine toxischen Ausgaben, sondern Tutoren, die korrekt antworten und Lernen erodieren, oder die gleichmäßig ablehnen und Ungleichheit verfestigen — Fehler, für die ein Toxizitätsfilter strukturell blind ist, weil an ihnen nichts Beleidigendes ist. Ein bestandenes Inhaltsaudit ist eine notwendige Bedingung, die berichtet wird, als wäre sie hinreichend.

**„Leitplanken-Schwellen sind Ingenieursentscheidungen, die man abstimmt."** Eine Schwelle ist eine politische Entscheidung mit einem Verteilungspreis. Eine Toxizitätsschwelle von 0.3 auf 0.7 zu verschieben senkte markierte Prompts von **35.62% auf 12.4%**; bei einem Betrugsdetektor tauschte es **15 Fehlalarme und 18 übersehene Betrugsfälle gegen 2 und 36**. Keine Schwelle beseitigt den Zielkonflikt — sie entscheidet nur, welchen Fehler die Institution bevorzugt, und diese Entscheidung gehört der Institution, nicht einer Vorgabekonstante.

**„Fairness-Auditing ist ein von der Angemessenheit der Leitplanken getrenntes Anliegen."** Ablehnungs- und Unterstützungsmuster verteilen Nutzen ungleich, auch wenn sie gleichmäßig angewandt werden, und eine durchschnittliche Schadensrate verbirgt, welche Studierenden sie tragen. Auditing muss Teil der Leitplanken-Spezifikation sein, nicht eine nachträglich beauftragte Studie.
