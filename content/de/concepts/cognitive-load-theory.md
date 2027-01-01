---
title: "Kognitive Belastungstheorie"
created: "2026-12-11T11:40:00-05:00"
updated: "2026-12-17T15:49:21-05:00"
type: concept
foundations: [cognitive-offloading]
pedagogy: [cognitive-load-theory, worked-examples, scaffolding, desirable-difficulties]
technology: [generative-ai, intelligent-tutoring]
audience: [instructors, instructional designers, researchers]
level: [higher ed, secondary]
confidence: high
connected_concepts: [cognitive-offloading, cognitive-surrender, worked-examples, scaffolding, desirable-difficulties, prior-knowledge, metacognition, self-regulated-learning, distributed-cognition, learning-design]
connected_articles: [wenzel-conversational-ai-feedback-cognitive-load-game-2026, wu-genai-use-patterns-knowledge-organization-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, hahn-ai-worked-examples-physics-undergraduate-2026, genai-cognitive-scaffold-geometric-reasoning-2026, brcic-effortless-trap-productive-struggle-2026, metacognitive-training-optimal-cognitive-offloading-2026, critical-thinking-paradox-genai-learning-2026, sidorkin-extended-executive-cognition-2025, englmeier-ai-scaffolding-self-paced-learning-2025, cognitive-load-genai-reading-rct-2027, ye-ai-verification-burden-academic-exhaustion-2026, pan-flow-experience-programming-llm-agent-2027, xie-lightening-load-effects-agent-generated-2026, lai-genai-programming-outcomes-2027]
translation_of: concepts/cognitive-load-theory
source_updated: "2026-12-16T13:41:20-05:00"
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

> **Kognitive Belastungstheorie** — eine Darstellung von Instruktion, die auf einer Randbedingung aufbaut: Das Arbeitsgedächtnis hält nur wenige neuartige Elemente gleichzeitig, während das Langzeitgedächtnis Schemata hält, die es einer erfahrenen Person erlauben, viele Elemente als eines zu behandeln. Instruktion, die das Arbeitsgedächtnis überlastet, verhindert die Schemakonstruktion, die sie herbeiführen will. Die Theorie ist in der [[ai-education|KI-Bildung]] wichtig, weil sie zwei Dinge trennt, die ein Werkzeug gleichzeitig tun kann: Arbeit entfernen, die im Weg war, und Arbeit entfernen, die der Punkt war.

> **Eine Vorsicht zur Evidenzbasis.** Die kognitive Belastungstheorie ist aus konzeptuellen und methodischen Gründen kritisiert worden. Ihre drei Belastungsarten lassen sich vor der Instruktion nicht auseinanderhalten, was es erlaubt, jedes Ergebnis im Nachhinein zu erklären, und ihre Additivitäts- und Messannahmen sind ungestützt. Die meisten Studien messen Belastung mit einer einzelnen Selbsteinschätzung. Die Laboraufgaben hinter der Theorie sind kurz, und mehrere ihrer Befunde schrumpfen oder kehren sich in Klassenzimmern um ([Holton, 2009](https://edtechdev.wordpress.com/2009/11/16/cognitive-load-theory-failure/)).

## Fragen zum Nachdenken

- Wenn ein Werkzeug die Schwierigkeit einer Aufgabe senkt, welchen Teil der Schwierigkeit hat es entfernt — den Teil, der im Weg war, oder den Teil, der das Lernen war?
- Ein ausgearbeitetes Beispiel hilft einem Neuling und kann einer erfahrenen Person schaden. Was in Ihrem Kurs verrät Ihnen, welche der beiden eine gegebene studierende Person in diesem Moment für diese Aufgabe ist?
- KI-Feedback kann den Aufwand am Material erhöhen statt ihn zu senken. Würde Ihre Evaluation den Unterschied bemerken, oder nur die Zufriedenheitsbewertung?
- Wenn Belastung von einer Person und einem Werkzeug gemeinsam gehalten wird, was bedeutet dann ein individueller Arbeitsgedächtniswert?
- Welche der Belastungsbewertungen in Ihren institutionellen Umfragen würde die Frage „Belastung wovon, für wen“ überstehen?

## Einführung

Swellers Darstellung, ab den 1980er Jahren entwickelt, behandelt Lernen als Konstruktion von Schemata im [[cognitive-psychology|Langzeitgedächtnis]] unter einem engen Flaschenhals. Das Arbeitsgedächtnis kann eine Handvoll interagierender Elemente verarbeiten, nicht mehr, aber ein Schema zählt als ein Element, sobald es existiert. Alles, was die Theorie über Instruktion vorhersagt, folgt aus dieser Asymmetrie: Was für einen Neuling überwältigend ist, ist für eine erfahrene Person ein einzelner Schritt, und ein Design, das den Unterschied ignoriert, kann im selben Raum zu schwer und zu leicht sein.

In der KI-Bildung erfüllt die Theorie zwei Aufgaben. Sie erklärt, warum Unterstützung wirklich hilfreich sein kann — ein Werkzeug kann die Teile eines Problems halten, die eine lernende Person noch nicht halten kann, und Aufmerksamkeit für die Beziehung frei lassen, die gelehrt wird. Sie erklärt auch, warum Unterstützung wirkungslos oder schädlich sein kann: Wenn das Werkzeug die Verarbeitung übernimmt, die das Schema aufgebaut hätte, endet die lernende Person mit einem Produkt und ohne Struktur. Die Unterscheidung ist nicht rhetorisch. Zwei neuere Studien maßen beide Belastungen getrennt im selben Design und fanden, dass das Werkzeug die eine entlastete, während es die andere in die entgegengesetzte Richtung veränderte. Sie ist auch nicht dieselbe Aussage wie [[cognitive-offloading|Auslagerung]], die beschreibt, was eine lernende Person an ein Werkzeug übergibt, oder wie bei der [[cognitive-surrender|Kapitulation]], die fragt, ob die lernende Person das Urteil behält.

## Die Architektur, die die Theorie voraussetzt

Drei Festlegungen leisten den größten Teil der Arbeit. Das Arbeitsgedächtnis ist in der Zahl neuartiger, interagierender Elemente begrenzt, die es halten kann, nicht in der aufgewendeten Zeit. Das Langzeitgedächtnis ist praktisch unbegrenzt und speichert Schemata, die diese Elemente bündeln. Expertise ist daher eine Veränderung dessen, was als Element zählt, weshalb unterrichtliche Vorschriften vom [[prior-knowledge|Vorwissen]] abhängen und nicht absolut gelten.

Die zentrale Größe der Theorie ist die *Elementinteraktivität*: wie viele Teile einer Aufgabe zusammengehalten werden müssen, um sie zu verstehen. Eine Vokabelliste hat niedrige Interaktivität, weil Einträge einzeln gelernt werden können. Eine Gleichung hat hohe Interaktivität, weil ihre Terme nur zusammen Sinn ergeben. Schwierigkeit, die aus Interaktivität kommt, lässt sich nicht entfernen, ohne den Inhalt zu entfernen, weshalb die Theorie sie von Schwierigkeit unterscheidet, die aus der Darstellung kommt.

An dieser Unterscheidung treffen sich [[worked-examples|ausgearbeitete Beispiele]], [[scaffolding|Scaffolding]], [[desirable-difficulties|wünschenswerte Schwierigkeiten]] und [[retrieval-spacing-interleaving|Abrufübung]]. Jedes ist eine andere Antwort auf dieselbe Frage: Welche Verarbeitung soll das [[learning-design|Design]] leisten, und welche die lernende Person?

## Drei Belastungen und eine Revision

Die vertraute Taxonomie trennt intrinsische Belastung, bestimmt durch Elementinteraktivität relativ zur lernenden Person; extraneous Belastung (extraneous load), auferlegt durch die Art, wie das Material präsentiert und gehandhabt wird; und lernbezogene Belastung (germane load), die Anstrengung des Aufbaus und Automatisierens von Schemata. Die Designregel folgt: die extraneous Belastung reduzieren, die intrinsische steuern, die lernbezogene schützen.

Diese Taxonomie ist überarbeitet worden. Eine Neudarstellung von Sweller und Kollegen aus dem Jahr 2019 strich die lernbezogene Belastung als eigenständige Quelle und behandelte sie als die Arbeitsgedächtnisressourcen, die eine lernende Person der intrinsischen Verarbeitung zuweist. Viele empirische Arbeiten, einschließlich der beiden unten, berichten weiterhin drei getrennte Maße, und der Unterschied zählt beim Lesen: Ein Anstieg der „lernbezogenen Belastung“ kann bedeuten, dass die lernende Person härter am Material arbeitet, nicht dass eine dritte Belastungsart aufgetreten ist.

Die schärfste Vorhersage der Theorie ist der Expertise-Umkehr-Effekt: Anleitung, die einem Neuling hilft, kann jemanden behindern, der das Schema bereits hat, weil die Anleitung nun redundant ist und trotzdem verarbeitet werden muss. Es ist eine Vorhersage über Instruktion, nicht über [[learners|Lernende]], und sie ist mit einem Werkzeug im Loop testbar.

## Was generative KI mit den einzelnen Belastungen macht

[[wu-genai-use-patterns-knowledge-organization-2026|Wu und Kollegen (2026)]] befragten 1.157 chinesische [[higher-ed|Universitätsstudierende]] zu einer kürzlichen Kursaufgabe und teilten die Arbeitsteilung auf zwei Weisen. Substitutive Nutzung übergab die Kernanalyse, das Schlussfolgern oder die Inhaltserzeugung an das Werkzeug; augmentative Nutzung nutzte Erklärungen, Hinweise und Feedback, während die studierende Person die Aufgabe fortsetzte. Beide senkten die wahrgenommene Überlastung (β = −0,159 und −0,252) und die extraneous Belastung (β = −0,223 und −0,227). Danach divergierten sie scharf.

Substitution sagte *weniger* Aufwand für das Verstehen und Integrieren des Materials vorher (β = −0,228); Augmentation sagte mehr vorher (β = 0,303). Dieser Aufwand war der stärkste Prädiktor dafür, wie organisiert Studierende ihr Wissen danach fanden (β = 0,533, mit 38,9 % erklärter Varianz), und die mediierten Pfade folgten derselben Spaltung: −0,121 über Investition für Substitution gegenüber 0,162 für Augmentation. Belastung zu senken und die kognitive Arbeit zu leisten sind zwei Ergebnisse, und ein Werkzeug kann das erste liefern, während es das zweite entfernt.

[[wenzel-conversational-ai-feedback-cognitive-load-game-2026|Wenzel, Geiger und Liening (2026)]] trennten Zugang von Nutzung in einer fünfwöchigen Unternehmenssimulation mit 234 Studierenden und 1.147 wöchentlichen Beobachtungen. Das bloße Bereitstellen [[conversational-ai|konversationellen KI-Feedbacks]] bewegte weder die extraneous Belastung (β = 0,071, p = .481) noch die lernbezogene Belastung (β = 0,019, p = .807). Studierende, die es regelmäßig nutzten, berichteten höhere lernbezogene Belastung als Nichtnutzende (β = −0,468, p < .001) und als die Kontrollgruppe (β = −0,253, p = .028), während die extraneous Belastung weder durch Zugang noch durch Nutzung je gesenkt wurde.

Das Muster innerhalb dieser Studie ist das theoretisch interessante. Intrinsische Belastung trieb die extraneous Belastung (β = 0,647), [[metacognition|metakognitive Selbstregulation]] trieb die lernbezogene Belastung (β = 0,363), und die extraneous Belastung war negativ mit der lernbezogenen Belastung verbunden (β = −0,178), was die Theorie so spezifiziert. Beide Belastungen nahmen zudem über die fünf Wochen ab (extraneous β = −0,388), ein Neuheitseffekt, der an einem kognitiven Maß sichtbar ist statt an einem Engagementmaß.

## Wenn Hilfe zur Belastung wird

[[yusuf-genai-expertise-reversal-cognitive-load-2026|Yusuf und Kollegen (2026)]] führten vier achtwöchige Experimente mit [[cs-education|Informatikstudierenden]] im dritten Studienjahr in Saudi-Arabien durch (88, 158, 172 und 165 Studierende), maßen die Belastung wöchentlich und testeten die Leistung, nachdem die Unterstützung zurückgezogen war. Das zweite Experiment erzeugte den Überkreuzungseffekt, den die Theorie vorhersagt: Detaillierte Anleitung senkte die extraneous Belastung und hob die ungestützten Werte bei Lernenden mit geringerer Expertise, erhöhte aber die extraneous Belastung und senkte die Werte bei Lernenden mit höherer Expertise.

Die anderen Experimente begrenzen den Effekt. Schwerere Aufgaben erhöhten die intrinsische Belastung und schadeten Neulingen etwa doppelt so stark, ohne für sich genommen den Wert der Unterstützung umzukehren. Personalisierter Kontozugang half schwächeren Lernenden und schadete stärkeren nicht. Abnehmender Nutzen mit wachsender Expertise ist nicht dasselbe wie Umkehr, und nur die Anleitungsbedingung erreichte den zweiten Fall.

[[hahn-ai-worked-examples-physics-undergraduate-2026|Hahn und Kollegen (2026)]] testeten die Vermittlungsfrage direkt. Sechsundachtzig [[undergraduate-education|Studierende]] in neun Übungsgruppen bearbeiteten eine Gauß-Gesetz-Aufgabe mit einem chatbot-vermittelten intelligenten ausgearbeiteten Beispiel, einem passenden statischen ausgearbeiteten Beispiel oder einem Vorlesungsskript. Alle drei verbesserten sich, und die Bedingungen trennten sich nicht. Vier Wochen später, in einer reduzierten und selektiv selbstgewählten Stichprobe, übertraf das statische Beispiel das Skript, und die beiden Beispielbedingungen unterschieden sich weiterhin nicht. In freiwilligen Hausaufgaben nutzten 62–71 % der Studierenden nur das statische Beispiel und höchstens 8 % nur den Chatbot.

Ein Quasi-Experiment mit 86 fortgeschrittenen [[secondary-education|High-School]]-Studierenden in Ghana passt zu demselben Muster: Ein generatives Scaffold, das zum Nachfragen und Hinterfragen statt zum Lösen gebaut war, erhöhte die Punkte bei Geometriebeweisen gegenüber einer Kontrolle, und der Zuwachs hielt nach Adjustierung für die Ausgangslage ([[genai-cognitive-scaffold-geometric-reasoning-2026|Boateng et al., 2026]]). [[visualization|Visualisierung]] allein baute keine Beweisfähigkeit auf, sodass das Scaffold Anleitung statt Darstellung lieferte.

Für Belastung zu gestalten erfordert mit anderen Worten nicht den neuesten Vermittlungsmechanismus. Das statische ausgearbeitete Beispiel setzt die Vorschrift der Theorie bereits um, und die konversationelle Version fügte kein messbares Lernen hinzu.

Hilfe wird auch dann zur Belastung, wenn ihre Überprüfung mehr kostet als die Aufgabe selbst. In einer dreiwelligen Befragung von 538 chinesischen Universitätsstudierenden trennen [[ye-ai-verification-burden-academic-exhaustion-2026|Ye und Zhao (2026)]] zwei Kosten KI-assistierten Studierens: die Überprüfungsbürde, also den Aufwand festzustellen, ob eine Behauptung glaubwürdig ist, und die Fragmentierung der Interaktion, die Unterbrechung der Aufgabenkontinuität. Alle drei Ausgabemerkmale erhöhten beide, Widerspruch am stärksten (0,300 und 0,273); die Überprüfungsbürde zeigte den stärkeren Zusammenhang mit Überlastung (0,329 gegenüber 0,226), und emotionale Erschöpfung den stärksten direkten Pfad zu Desengagement (0,286). Wahrgenommenes Domänenwissen pufferten die Pfade von der Bürde zur Überlastung nur leicht (−0,093 und −0,071).

## Mit KI für Belastung gestalten

Der klarste positive Fall ist ein Werkzeug, das zum Nachfragen statt zum Lösen gebaut ist. In einer quasi-experimentellen Studie mit 86 ghanaischen High-School-Studierenden hob ein [[generative-ai|generatives KI]]-Scaffold, das Repräsentationen erzeugte und begründende Fragen stellte, die Werte für geometrisches Schlussfolgern und Beweisen von 12,37 auf 21,74, gegenüber einem viel kleineren Zuwachs in der Kontrollgruppe, und der Vorteil hielt unter ANCOVA. Das Werkzeug trug die Repräsentationslast, während es das Argument der studierenden Person überließ.

Die Designregel, die folgt, ist eng und testbar. Die extraneous Belastung entfernen — unklare Anweisungen, geteilte Aufmerksamkeit, redundante Erklärung, die Suche nach einer verlorenen Datei. Die Verarbeitung schützen, die das Schema aufbaut, selbst wenn ein Werkzeug sie schneller erledigen könnte. Auf Expertise kalibrieren, weil dieselbe Anleitung für eine studierende Person ein Scaffold und für eine andere eine zusätzliche Bürde ist.

Die Darstellung selbstgesteuerter KI-Umgebungen von [[englmeier-ai-scaffolding-self-paced-learning-2025|Englmeier (2025)]] ergänzt die regulatorische Version desselben Punkts: Lernende, die in selbstgesteuerten Formaten kämpfen, unterscheiden sich im [[self-regulated-learning|Planen und Überwachen]], nicht nur in der [[motivation|Motivation]], sodass das Scaffolding auf Regulation statt auf Inhaltsvermittlung zielen muss.

## Wo die Theorie umstritten ist

**Messung.** Belastung wird meist [[self-report-measures|selbst berichtet]], und die drei Kategorien sind in der Praxis schwer zu trennen. Yusufs Autoren plädieren dafür, sie gerade deshalb getrennt zu messen, weil sie sich unterschiedlich verhielten: Die extraneous Belastung spiegelte, ob Unterstützung redundant geworden war, während die intrinsische Belastung den Aufgabenanforderungen folgte. Eine einzelne „Schwierigkeits“-Bewertung hätte beide vermischt.

**Konstruktstatus.** Die Herabstufung der lernbezogenen Belastung im Jahr 2019 entfernte eine der drei Hauptkategorien der Theorie aus der Architektur. Studien, die sie weiterhin berichten, sind nicht unbedingt falsch, aber eine Leserin oder ein Leser sollte prüfen, welche Version der Theorie eine Arbeit verwendet, bevor sie oder er Koeffizienten vergleicht.

**Falsifizierbarkeit.** Belastungserklärungen werden oft nach dem Ergebnis angeboten: Eine Aufgabe, die funktionierte, habe die Belastung bewältigt, und eine, die scheiterte, habe sie überlastet. Die Theorie ist testbar, wenn sie vorab eine gerichtete Vorhersage macht, wie es die Expertise-Umkehr tut, und schwächer, wenn sie genutzt wird, um ein Ergebnis neu zu beschreiben.

**Analyseeinheit.** [[distributed-cognition|Verteilte Kognition]] und [[sidorkin-extended-executive-cognition-2025|Sidorkins (2025) erweiterte exekutive Kognition]] argumentieren, dass bei werkzeugreicher Arbeit die Belastung gemeinsam von Person und System gehalten wird. Die kognitive Belastungstheorie modelliert ein Arbeitsgedächtnis; eine lernende Person plus ein Agent ist kein Arbeitsgedächtnis, und die Theorie hat keine geklärte Darstellung des Paars.

**Zeit.** [[critical-thinking-paradox-genai-learning-2026|Lin und Al-Hada (2026)]] nennen *kognitive Schuld*: eine mögliche kumulative Verringerung ungestützter Leistung, die die assistierte Episode überdauert. Belastungsmaße aus einer Sitzung können sie nicht sehen, und das Konstrukt ist der Hauptgrund, eine komfortable Sitzung als schwachen Lernbeleg zu behandeln.

**Eine randomisierte Studie findet die Belastungssenkung, wenn die Hilfe optional und am zugewiesenen Text verankert ist.** [[cognitive-load-genai-reading-rct-2027|Veng und Rutherford (2026)]] gaben 92 [[language-learning|Englischlernenden]] optionalen Zugang zu einem Chatbot beim Lesen von Statistiktexten, gegen eine aktive Kontrolle, die dieselben Pop-up-Belastungsumfragen beantwortete, und eine Gruppe mit üblichem Unterricht. Das Verständnis stieg über beide hinaus, und nur der Pfad über die extrane Belastung trug einen signifikanten indirekten Effekt: Die extrane Belastung fiel, die lernbezogene Belastung stieg, und die intrinsische Belastung bewegte sich nicht. Das Design ist der Unterschied: Der Zugang war optional und am zugewiesenen Text verankert, sodass Hilfe dort ankam, wo das Lesen stockte, statt das Lesen selbst zu ersetzen.

## Implikationen für die Praxis

- **Das Belastungsbudget schreiben, bevor das Werkzeug gewählt wird.** Benennen Sie, welche Verarbeitung die Aufgabe aufbauen soll, und entscheiden Sie dann, was das Werkzeug tun darf. Wenn die Aufgabe darin besteht, ein Argument zu konstruieren, hat ein Werkzeug, das eines produziert, die Aufgabe entfernt.
- **Zuerst extraneous Belastung reduzieren und prüfen, dass sie gefallen ist.** Beide Studien, die sie maßen, fanden, dass das Werkzeug die extraneous Belastung nicht von selbst senkte. Zugang ist keine Behandlung: Der Effekt erschien nur bei Studierenden, die das Feedback regelmäßig nutzten.
- **Anleitung an Expertise kalibrieren und eine Überkreuzung erwarten.** Hohe Anleitung half Neulingen und erhöhte die extraneous Belastung für kenntnisreichere Studierende im selben Experiment. Eine einzige Standardeinstellung wird für eine dieser Gruppen falsch sein.
- **Die einfachere Vermittlung bevorzugen, die das Design umsetzt.** Ein statisches ausgearbeitetes Beispiel erreichte dasselbe wie ein chatbot-vermitteltes, und Studierende wählten es, als sie die Wahl hatten.
- **Ungestützte Leistung messen, nicht Sitzungskomfort.** Die Belastung, die zählt, ist die, die bleibt, wenn die Unterstützung zurückgezogen wird.
- **Geringere Schwierigkeit nicht als Erfolg behandeln.** Substitutive Nutzung senkte beide Belastungsmaße und sagte weniger Investition vorher; augmentative Nutzung senkte sie und sagte mehr vorher.

## Verbreitete Fehlvorstellungen

- **„Die kognitive Belastungstheorie sagt, man solle Lernen leicht machen.“** Sie besagt, dass Belastung entfernt werden soll, die keinem Lernzweck dient, und dass die Belastung geschützt werden soll, die ihm dient. [[desirable-difficulties|Wünschenswerte Schwierigkeiten]] sind die bewusste Verletzung der leichten Version, und die Theorie stützt sie.
- **„Wenn KI Belastung reduziert, verbessert sie Lernen.“** Substitutive Nutzung reduzierte Überlastung und extraneous Belastung und sagte weniger Aufwand am Material vorher, was wiederum weniger organisiertes Wissen vorhersagte.
- **„Mehr Anleitung ist immer sicherer.“** Anleitung, die für eine erfahrene Person redundant ist, wird zu neuer Belastung — der Überkreuzungseffekt, den Yusuf und Kollegen mit einem GenAI-Tutor beobachteten.
- **„Belastung lässt sich aus einer Zufriedenheitsumfrage lesen.“** Die beiden sind trennbar: In der Simulationsstudie fielen die Belastungen über fünf Wochen, während sich die Engagementgeschichte der Intervention nicht änderte, und Zugang allein bewegte kein Belastungsmaß.
- **„Die kognitive Belastungstheorie betrifft individuelles Arbeitsgedächtnis und kann KI-Nutzung daher nicht beschreiben.“** Sie beschreibt die individuelle Hälfte gut; das Paar ist ein offenes theoretisches Problem, über das die Darstellungen verteilter und erweiterter Kognition streiten.
