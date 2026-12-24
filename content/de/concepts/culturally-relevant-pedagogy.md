---
title: Kulturell relevante Pädagogik
created: "2026-05-08T10:44:35-04:00"
updated: "2026-12-17T15:49:21-05:00"
type: concept
foundations: [ai-literacy, curriculum-design]
technology: [generative-ai, intelligent-tutoring, llm]
ethics: [equity-in-ai-education, inclusive-learning]
audience: [learners]
level: [k 12, higher ed]
confidence: high
translation_of: concepts/culturally-relevant-pedagogy
source_updated: "2026-12-16T03:20:22-05:00"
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
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-24"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
connected_concepts: [equity-in-ai-education, curriculum-design, ai-literacy, k-12, teacher-ai-competency, teacher-role, bias-mitigation, critical-pedagogy, human-in-the-loop-ai, student-experience, higher-ed, language-learning, cs-education, pedagogy]
connected_articles: [zhai-science-literacy-generative-ai-coherence-2026, llm-cultural-relevance-k12, civic-education-ai-lesson-plans, ojeda-ramirez-community-based-ai-learning, genai-minoritized-knowledges-disability, nsmq-riddles-science-math-benchmark, cross-cultural-student-perceptions-genai-computing, international-students-conversational-ai-adaptation, connected-ai-lesson-planning-vietnam, culturally-aware-student-stress-chatbot-2026, hsu-genai-international-critical-peer-2026, williams-exploring-potential-low-barrier-tools-2026, natasya-development-iftar-learning-integrated-ethno-2026, andersen-indigenous-personas-genai-2026]
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

> **Kulturell relevante Pädagogik** — von Gloria Ladson-Billings (1995) eingeführt, stellt die kulturellen Bezüge marginalisierter Studierender ins Zentrum der [[curriculum-design|Curriculumsgestaltung]]. Sie ruht auf drei Säulen: **akademischer Erfolg** (anspruchsvolle Standards, die kulturelle Identität achten), **kulturelle Kompetenz** (kritisches Bewusstsein für Kultur und Macht) und **[[critical-pedagogy|gesellschaftspolitisches Bewusstsein]]** (Studierende darin bestärken, ungerechte Systeme infrage zu stellen). Während KI-Werkzeuge in die Klassenzimmer einziehen, ist kulturell relevante Pädagogik (CRP) zu einer zentralen Linse geworden, um zu beurteilen, ob [[generative-ai|KI]] nicht-dominantes kulturelles Wissen verstärkt oder auslöscht.

## Fragen zum Nachdenken

- Kulturell relevante Pädagogik ruht auf akademischem Erfolg, kultureller Kompetenz und gesellschaftspolitischem Bewusstsein. Welche dieser Säulen ist mit KI-Werkzeugen am schwersten zu erreichen — und warum?
- Eine Studie fand, dass 94% der KI-generierten Unterrichtspläne keinen erkennbaren multikulturellen Inhalt enthielten, und fast keine erreichten die Stufe der Transformation oder des sozialen Handelns. Wenn KI standardmäßig monokulturelle Ergebnisse liefert, wessen Aufgabe ist es, die fehlenden Perspektiven einzubringen?
- KI-Trainingsdaten sind überwiegend westlich und anglophon. Was bedeutet es, dass ein System Weisen des Wissens „aktiv marginalisiert“ — und wie unterscheidet sich das von bloß fehlendem Zugang?
- Community-basiertes KI-Lernen schlägt vor, dass die eigenen gelebten Erkenntnisweisen [[learners|der Lernenden]] der Maßstab für die Bewertung von KI-Ergebnissen sein sollten, wobei Ablehnung und Nicht-Nutzung als gültige Antworten behandelt werden. Wie würden Sie Community-Wissen zum Richter über Relevanz und Schaden einer KI machen?
- Kulturell begründete Daten können die Relevanz einer KI drastisch verbessern — ein indisches Wissens-Datenset bewegte ein kleines Modell von nahe null zur Konkurrenzfähigkeit mit einem weit größeren allgemeinen Modell. Wenn bessere Daten die Lösung sind, wer sollte sie aufbauen und besitzen?
- Eine kulturvergleichende Studie fand, dass identische KI-Nutzungsverhalten in einem Land als [[ethics|ethisch]] und in einem anderen als unethisch beurteilt wurden, unabhängig von schriftlichen Richtlinien. Was sagt Ihnen das über den Versuch, KI-Nutzung mit einheitlichen Regeln zu steuern?

## Einleitung

## Die zweischneidige Rolle der KI in CRP

KI kann Lehrkräfte dabei unterstützen, Unterricht kulturell responsiv zu gestalten, doch ihre Standardergebnisse bergen das Risiko, **dominante Narrative zu verstärken**, wenn sie nicht ausdrücklich anders angeleitet werden.

- **Unterstützung für Lehrkräfte:** Wang et al. (2025) entwickelten **CulturAIEd**, ein [[llm|LLM]]-gestütztes System, das [[k-12|K-12]]-Lehrkräfte hilft, kulturell responsive [[ai-literacy|KI-Kompetenz]]-Aktivitäten zu entwerfen, indem es demografische Informationen der Studierenden mit [[rubrics|rastergestützter]] Anleitung verbindet (eine CRT-Checkliste, die in die Generierung eingeschichtet ist). In einem Pilotversuch mit vier Lehrkräften **stärkte es das Vertrauen der Lehrkräfte** darin, Gelegenheiten zu kultureller Responsivität zu erkennen und bestehende Aktivitäten zu verändern, wobei 78% die KI-Vorschläge für hilfreich zur Diversifizierung von Materialien hielten. Das Werkzeug zielt direkt auf die Zeit-, Weiterbildungs- und Ressourcenbarrieren ab, die der Umsetzung von CRP entgegenstehen.
- **Ein gestufter Anpassungsprozess, kein einzelner Prompt.** Der CulturAIEd-Pilotversuch führte die Lehrkräfte durch eigenständige Anpassung, dann checklistenleitete Überarbeitung und schließlich werkzeuggestützte Verfeinerung; die Autoren warnen, dass Modelle mit breiter Datenbasis kulturelle Klischees reproduzieren können, sodass das Ergebnis stets als Entwurf zu überarbeiten ist, anhand der Kenntnis über die eigenen Studierenden ([[llm-cultural-relevance-k12|Wang et al., 2025]]).
- **Risiko monokultureller Ergebnisse:** [[civic-education-ai-lesson-plans|Trust et al. (2025)]] analysierten 310 KI-generierte Unterrichtspläne für politische Bildung (2.230 Aktivitäten): **94% enthielten keinen erkennbaren multikulturellen Inhalt**, und von den 144, die es taten, lagen 137 auf der niedrigsten „Additive“-Stufe — **nur eines erreichte „Transformation“ und keines „Social Action“.** Alle drei [[conversational-ai|Chatbots]] erzeugten strukturell identische, monokulturelle Unterrichtsvorlagen. Das ist konkreter Beleg dafür, dass KI standardmäßig zu homogenisierten Curricula tendiert, sofern [[teacher-ai-competency|Lehrkräfte]] nicht aktiv eingreifen.

## Epistemische Marginalisierung in KI-Systemen

Über die Generierung von Unterricht hinaus verbindet sich CRP mit einer tieferen Kritik: KI-Trainingsdaten und Gestaltungsprozesse kodieren westliche, anglophone epistemische Rahmenwerke, die andere Weisen des Wissens marginalisieren.

- **Epistemische Kolonialität:** Tali-Otmani (2026) argumentiert, dass GenAI-Systeme nicht epistemisch neutral sind — überwiegend westlich-zentrierte Trainingsdaten **marginalisieren minorisiertes Wissen aktiv** und erzeugen eine „doppelte Marginalisierung“ für [[special-education|lernende Menschen mit Behinderungen]], deren Erkenntnisweisen sowohl in den Trainingsdaten unterrepräsentiert als auch von der Gestaltung ausgeschlossen sind. Dies erweitert die [[equity-in-ai-education|Gerechtigkeits]]debatte von *Zugang* zu *wessen Wissen validiert wird*.
- **Verteilung epistemischer Autorität:** [[ojeda-ramirez-community-based-ai-learning|Ojeda-Ramirez, Gyles & Peppler (2026)]] schlagen **community-basiertes KI-Lernen** vor, einen Rahmen, der die gelebten und community-basierten Erkenntnisweisen der Lernenden als Bewertungsmaßstab für KI-Ergebnisse neu positioniert. Seine drei Verpflichtungen — **epistemisches [[llm-training-and-fine-tuning|Feinabstimmen]]**, **Verteilung von Autorität** und **[[situated-learning|situiertes]] Urteilsvermögen** — kalibrieren [[trust|Vertrauen]] an lokalen Geschichten und Community-Expertise und behandeln Ablehnung und strategische Nicht-Nutzung als gültige CRP-Antworten auf KI.

## Kulturell begründete Daten und Evaluation

Eine Reihe von Arbeiten aus der Wissensdatenbank adressiert die *Inhalts*- und *Evaluations*-Lücken hinter CRP.

- **Nicht-westliche Trainingsdaten:** IKS-Instruct bietet einen **24.795 Beispiele umfassenden [[multilingual-learning|mehrsprachigen]] Instruktionsdatensatz** zum [[teacher-role|Unterrichten]] von Indian Knowledge Systems in LLMs über sieben [[language-learning|Sprachen]] und 41 [[pedagogy|pädagogische]] Techniken. Ein kompaktes, domänenabgestimmtes 7B-Modell erreichte eine mittlere Bewertungspunktzahl von 6.39 (gegenüber 6.54 für ein weit größeres allgemeines Modell) —, während das Basismodell in IKS-spezifischen Dimensionen **nahe null** erzielte, was zeigt, wie sehr kulturell begründete Daten die Relevanz verbessern.
- **[[global-south|Global South]]-[[benchmark|Benchmarks]]:** Der **NSMQ Riddles**-Benchmark zieht 1,8K wissenschaftliche/mathematische Rätsel aus elf Jahren von Ghanas National Science and Maths Quiz — einer der ersten Bildungsbenchmarks des Global South — und fand, dass moderne LLMs **hinter den besten studierenden Teilnehmenden zurückbleiben**, was geografischen Bias in der Art und Weise offenlegt, wie Modelle bewertet werden.
- **Kultur vor Richtlinie:** Eine kulturvergleichende Befragung kanadischer und südkoreanischer [[cs-education|Informatik]]-Studierender fand, dass **Kultur, nicht Richtlinientext, die Wahrnehmung der Ethik von KI-Nutzung bestimmte** — identische Verhaltensweisen wurden über Kohorten hinweg unterschiedlich beurteilt, was den Bedarf an kulturell bewusster Kommunikation statt an abstrakten Regeln unterstreicht.
- **Kulturelle Navigation ist dort, wo KI-Unterstützung am schwächsten ist:** Internationale Studierende bewerteten konversationelle KI am höchsten für Grammatik, Struktur und Zusammenfassung (Mittelwert 4.27) und am niedrigsten für kulturelle Navigation (Mittelwert 3.49) ([[international-students-conversational-ai-adaptation|Nourian et al. (2026)]]).
- **Kulturelle Anpassung als Gestaltungszüge:** [[culturally-aware-student-stress-chatbot-2026|Bashir and Afzal (2026)]] operationalisieren kulturelle Relevanz in einem KI-System zur [[well-being|Wohlbefinden]]-Unterstützung ([[culturally-aware-student-stress-chatbot-2026|Sukoon]]) durch drei Züge. Erstens eine zweisprachige 20-Fragen-Einschätzung mit parallelen englischen und Urdu-Bezeichnungen; zweitens einen System-Prompt, der das Modell anweist, konsistent mit pakistanischen sozialen und kulturellen Normen zu antworten und, wo angemessen, Urdu- und Roman-Urdu-Ausdrücke zu verwenden; und drittens ausdrückliche Sensibilität für lokal salienten Stressoren (familiäre Erwartungen, finanzieller Druck, hierarchische Lehrkraft-Studierenden-Beziehungen). Ihre Begründung ist ebenso empirisch wie ethisch — [[explainable-ai|Merkmalsbedeutung]] platzierte die Lehrkraft-Studierenden-Beziehung auf Rang zwei unter den Stressprädiktoren —, doch sie räumen ein, dass die Anpassung im Prompt statt in der NLP-Pipeline lebt und dass kulturelle Angemessenheit nur durch informelles Testen eingeschätzt wurde, nicht durch die Studierenden, die das System adressiert.

## Praktische Anleitung

Auf der Grundlage der eigenen Artikel der Wissensdatenbank können Lehrende und Gestaltende CRP auf KI anwenden:

- **Behandeln Sie KI als Entwurfsgenerator, nicht als Autorität.** Die Befunde von Trust et al. zur politischen Bildung zeigen, dass Lehrkräfte [[critical-thinking|höherordentliches Denken]] und multikulturelle Perspektiven einbringen müssen, die die KI auslässt; [[human-in-the-loop-ai|menschliches Urteil]] bleibt für kulturelle Authentizität und Community-Ausrichtung unverzichtbar.
- **Schichten Sie demografische und kulturelle Kontexte in Prompts und Werkzeuge ein.** CulturAIEd und [[connected-ai-lesson-planning-vietnam|ConnectED]] (ein vietnamesisches, curriculumabgestimmtes Unterrichtsplanungssystem) zeigen, dass strukturierte, lokal begründete Prompt-Vorlagen plus Validierungstore durch Lehrkräfte die kulturelle Passung gegenüber generischer Generierung verbessern.
- **Machen Sie Community-Wissen zum Bewertungsmaßstab.** Entsprechend community-basiertem KI-Lernen sollen Lernende KI-Ergebnisse an lokal begründeten Kriterien von Relevanz, Schaden und Nützlichkeit messen, und Kontexte ehren, in denen Ablehnung oder Nicht-Nutzung die richtige Entscheidung ist.
- **Übernehmen und evaluieren Sie kulturell begründete Datensets.** IKS-Instruct und NSMQ Riddles veranschaulichen, dass [[discipline-specific-aied|domänenspezifische]], nicht-westliche Daten sowohl die Relevanz als auch eine ehrliche Evaluation sinnvoll verbessern.
- **Lassen Sie die KI die Lehrkraft befragen, bevor sie entwirft.** [[zhai-science-literacy-generative-ai-coherence-2026|Zhai et al. (2026)]] beschreiben einen kulturell responsiven Unterrichtsplaner, dessen interaktive, halbautomatisierte Prompt-Architektur zuerst nach Kontext und Kultur fragt und dann aus den eigenen Antworten der Lehrkraft entwirft, statt einen generischen Plan zu erzeugen.

## Implikationen für die Praxis

**Für Lehrende**

- Geben Sie einen ohne Prompt erstellten KI-Unterrichtsentwurf niemals als kultursensibel aus. Die 94% entsprechen dem Standardverhalten, daher müssen kulturelle Inhalte explizit vorgegeben und Punkt für Punkt überprüft werden.
- Ordnen Sie Ihre eigenen Ergänzungen anhand der Stufenleiter Additive/Transformation/Social Action ein und zielen Sie mindestens eine Stufe höher, als es sich natürlich anfühlt. Der Großteil der generierten Diversität liegt auf der untersten Stufe.
- Gehen Sie nicht davon aus, dass die Richtlinien Ihrer Institution Ihre Studierenden überallhin begleiten. Der kulturelle Kontext prägt deren ethische Urteile stärker als das Regelwerk.

**Für Entwickler**

- Behandeln Sie kulturelle Angemessenheit als eine Frage der Pipeline, nicht als eine Frage des Prompts. Die eigentliche Einschränkung des Pilotprojekts besteht darin, dass die Anpassung im Prompt verankert war — sie verschwindet also, sobald sich der Prompt ändert.
- Bewerten Sie generierte Inhalte anhand der gesamten Stufenleiter und berichten Sie, wie viele Items Transformation oder Social Action erreichen — eine Diversitätszählung, die bei Additive stehen bleibt, wird zufriedenstellend aussehen und sehr wenig bedeuten.
- Machen Sie die Lehrer-Schüler-Beziehung in allem sichtbar, was Sie instrumentieren; die Feature Importance ordnete sie in der zitierten Arbeit an zweiter Stelle unter den Stressprädiktoren ein, und sie ist die Ressource, die generische Generierung nicht liefern kann.

**Für Forschende**

- Berichten Sie kulturelle Inhalte nach ihrem Ausprägungsgrad statt als Vorhandensein oder Fehlen, denn eine Präsenz von 94 % gegenüber 6 % sagt nichts darüber aus, welche 6 % es sind.
- Unterscheiden Sie bei der Berichterstattung über Pilotprojekte explizit zwischen Ergebnissen aus der Wahrnehmung der Lehrkräfte und Ergebnissen aufseiten der Lernenden.

## Verbreitete Fehlvorstellungen

**„KI-Ausgaben sind kulturell neutral, solange man nicht eigens nach Kultur promptet.“** Der Standard ist nicht neutral, er ist dominant. Von den untersuchten **310 KI-generierten Unterrichtsentwürfen für Gemeinschaftskunde** (**2.230 Aktivitäten**) boten **94 % nichts erkennbar Multikulturelles**. Von den 144 Aktivitäten, bei denen das der Fall war, lagen **137 auf der niedrigsten Stufe „Additive“, nur eine erreichte „Transformation“ und keine erreichte „Social Action“.** Ohne gezielte Prompts reproduzierten die Modelle einen nicht diversen Standard — [[prompt-engineering|Prompting]] für Kultur ist also keine [[bias-mitigation|Bias-Minderung]], sondern der einzige Grund, warum überhaupt etwas davon vorkommt.

**„Das Hinzufügen multikultureller Beispiele ist bereits kulturell relevante Pädagogik."** Die Hierarchie des Frameworks selbst besagt etwas anderes, und die generierten Ausgaben zeigen, warum diese Unterscheidung in der Praxis bedeutsam ist. Additive Inhalte lassen die Struktur und die Annahmen der Unterrichtseinheit unberührt; Transformation verändert, wie die Inhalte gerahmt werden; Social Action fordert Lernende dazu auf, auf dieser Grundlage zu handeln. Repräsentation mit Transformation gleichzusetzen, ist der Grund dafür, dass ein Korpus zu 6 % nicht-leere Einträge zum Thema Diversität aufweisen und dennoch weit davon entfernt sein kann, kulturell responsiv zu sein.

**„Institutionelle Richtlinien zur KI-Nutzung bestimmen, was Studierende für ethisch halten.“** Kultur leistet mehr als der Richtlinientext. Eine kulturvergleichende Befragung kanadischer und südkoreanischer [[cs-education|Informatik]]-Studierender ergab, dass **die Kultur, nicht die Richtlinie, darüber entschied, als wie ethisch KI-Nutzung wahrgenommen wurde** — identische Verhaltensweisen wurden in den beiden Kohorten unterschiedlich beurteilt. Eine einzige hochschulweite Richtlinie schafft daher keine gemeinsame Ethik, und wer sie so behandelt, als würde sie das leisten, wird die eigenen Studierenden falsch einschätzen.

**„Eine Pilotstudie mit vier Lehrkräften, die zeigt, dass sich Lehrkräfte sicherer fühlen, ist ein Beleg dafür, dass der Ansatz funktioniert."** Sie ist ein Beleg für die Wahrnehmung der Lehrkräfte — eine Information, die zu haben sich lohnt, aber etwas anderes ist. In dieser Pilotstudie nahm die Sicherheit der Lehrkräfte beim Erkennen von Gelegenheiten für kulturelle Responsivität zu, und **78% fanden AI-Vorschläge hilfreich, um Materialien vielfältiger zu gestalten** — wobei die Autoren einräumen, dass die kulturelle Anpassung **im Prompt und nicht in der NLP-Pipeline** stattfindet und dass kulturelle Angemessenheit bewertet, nicht aber gezielt hergestellt wurde. Sicherheit plus Nützlichkeit sind keine nachgewiesene kulturelle Relevanz für Lernende.
