---
title: "Fallbasiertes Lernen"
created: "2026-11-07T13:10:00-05:00"
updated: "2026-12-17T15:49:21-05:00"
translation_of: "concepts/case-based-learning"
source_updated: "2026-12-15T17:05:00-05:00"
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
type: concept
foundations: [ai-literacy, critical-thinking]
pedagogy: [problem-based-learning, productive-failure]
technology: [generative-ai, simulation, intelligent-tutoring]
audience: [instructors, learners, researchers]
level: [higher ed]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-07"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
connected_concepts: [problem-based-learning, productive-failure, inquiry-based-learning, pedagogical-patterns, simulation, professional-training, legal-education, business-education, medical-education, nursing-education, critical-thinking, ai-literacy, hallucination-risk, human-in-the-loop-ai, assessment, higher-ed]
connected_articles: [trewren-ai-perioperative-case-based-learning-2026, higashitsuji-chatgpt-case-creation-nursing-2025, wei-ai-pbl-cbl-medical-dental-meta-analysis-2025, scaffolding-critical-engagement-genai-minority-students, ai-standardized-patient-scaffolding-medical-2026, genai-medical-education-transformation-review-2026, hardie-genai-nursing-scoping-review-2026, lorteau-sarro-ai-legal-education-2025, csaszar-ai-management-education-2026, ethics-education-meta-analysis-moral-outcomes-2026]
---

*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

> **Fallbasiertes Lernen** — ein Unterrichtsansatz, bei dem Studierende eine konkrete Situation untersuchen, etwa einen klinischen Fall oder einen Rechtsstreit, und Verständnis aufbauen, indem sie deren Fakten, Randbedingungen und mögliche Entscheidungen analysieren. Die Lehrperson gestaltet die Diskussion um den Fall herum.

> **Synthese**: Fallbasiertes Lernen lehrt über konkrete Fälle: eine Patientenvorstellung, einen Rechtsstreit, eine unternehmerische Entscheidung, eine Unterrichtsepisode oder ein Paar kontrastierender Beispiele. Der Fall liefert den Kontext, die Fakten und die Ambiguität; die Lehrperson gestaltet die Fragen und die Diskussion, die daraus Lernen machen. Der Ansatz ist eine charakteristische [[pedagogy|Pädagogik]] in der juristischen und der [[business-education|betriebswirtschaftlichen Ausbildung]], wo die Fallmethode und [[socratic-method|sokratisches Fragen]] den Unterricht seit Langem strukturieren, sowie in der [[medical-education|Ausbildung in Gesundheitsberufen]], wo klinische Fälle und simulierte Patienten kontrolliertes Üben ermöglichen. Sein Lernmechanismus überlappt sich mit [[problem-based-learning|problembasiertem Lernen]] und [[productive-failure|Productive Failure]], ist aber nicht dasselbe: Fälle sind typischerweise abgegrenzte Erzählungen mit einem gestalteten Problemraum, während problembasiertes Lernen von einem schlecht strukturierten Problem ausgeht, das Studierende untersuchen. Die neue KI-Evidenz ist vielversprechend, aber schmal. Eine perioperative Machbarkeitsstudie mit fünf Fällen fand, dass ein quellengestütztes [[llm|LLM]] 99,3 % (543/547) der Fragen von Weiterbildungsassistenten angemessen beantwortete und keine erfundenen Inhalte produzierte. Eine Machbarkeitsstudie in der Pflegeausbildung fand, dass [[generative-ai|ChatGPT]] die Zeit für die Fallerstellung von 106 auf 71 Minuten senkte, ohne messbare Veränderung der Diskussionsqualität. Eine [[meta-analysis-systematic-review|Metaanalyse]] von sechs randomisierten Studien fand, dass KI-gestütztes problem- und fallbasiertes Lernen Wissen und Zufriedenheit verbesserte, doch nur zwei Studien prüften fallbasiertes Lernen, und der Review analysierte die Formate nie getrennt. Der Literatur fehlt weiterhin eine Studie, die Fallqualität, Diskussionsmoderation und Lernergebnisse im selben Design isoliert.

## Fragen zum Nachdenken

- Was macht einen Fall zu einem Fall — und nicht zu einer langen Textaufgabe oder einer Geschichte mit angehängtem Quiz?
- Wie unterscheidet sich fallbasiertes Lernen von problembasiertem Lernen, und warum ist dieser Unterschied dafür relevant, wie KI eingesetzt werden sollte?
- Welche Teile einer Falldiskussion sollten im Voraus geplant werden, und welche sollten dem situativen Urteil der Lehrperson überlassen bleiben?
- Wenn KI einen Fall generiert: Was muss geprüft werden, bevor Studierende ihn sehen? Wenn Studierende einen Fall mit einem [[intelligent-tutoring|KI-Tutor]] diskutieren: Was muss geschützt werden?
- Warum sind Fälle in der juristischen und betriebswirtschaftlichen Ausbildung so verbreitet, und was würden diese Disziplinen verlieren, wenn Fälle durch Zusammenfassungen oder Simulationen ersetzt würden?
- Welche Evidenz würde zeigen, dass fallbasierter Unterricht wirkt — und nicht nur, dass den Studierenden der Fall gefiel oder sie die Diskussion hoch bewerteten?

## Einleitung

Ein Fall ist ein abgegrenztes Konkretum. Er gibt [[learners|Lernenden]] eine Situation mit Akteuren, Fakten, Rahmenbedingungen und meist einer zu treffenden Entscheidung oder zu stellenden Diagnose. Der Fall trägt seine Lektion nicht in sich. Die Lektion entsteht aus den Fragen, die eine Lehrperson stellt, den Vergleichen, die Studierende ziehen, und dem Denken, das sie in der Diskussion externalisieren. Deshalb ist fallbasierter Unterricht eine Designpraxis und nicht nur ein Genre von Lesematerial.

Der Begriff umfasst eine Familie von Techniken. **Fallbasiertes Lernen** bezeichnet meist strukturierte Fälle, die dazu dienen, Wissen anzuwenden und klinisches oder professionelles Denken zu entwickeln. Die **Fallmethode** ist die juristische und betriebswirtschaftliche Tradition, über Berufungsentscheidungen oder Managementsituationen zu lehren, oft mit sokratischem Fragen. **Fallstudien** können Lehrfälle meinen, doch dieselbe Wendung bezeichnet auch ein [[research-methods-aied|Forschungsdesign]]; eine Fallstudie über eine Schule ist keine fallbasierte Unterrichtseinheit. **Kontrastierende Fälle** schärfen die Wahrnehmung, indem sie Lernende auffordern, zwei oder mehr Beispiele zu vergleichen, die sich in einem Merkmal unterscheiden, das die Lehrperson ihnen bewusst machen will. **Falldiskussion** ist die Moderationsebene, die einen geschriebenen Fall in kollektives Denken verwandelt.

Diese Techniken überlappen sich mit [[problem-based-learning|problembasiertem Lernen]], [[inquiry-based-learning|forschendem Lernen]], [[simulation|Simulation]] und [[productive-failure|Productive Failure]], und die Grenzen sind in der Praxis nicht immer sauber. Die entscheidende Unterscheidung ist funktional: Ein fallbasiertes Design beginnt mit einem Fall, der für einen Lehrzweck ausgewählt oder geschrieben wurde, und die Lehrperson nutzt ihn, um eine bestimmte Weise des Denkens sichtbar zu machen.

## Was als fallbasiertes Lernen gilt

Die erste Unterscheidung betrifft das problembasierte Lernen. PBL beginnt mit einem schlecht strukturierten Problem und fordert Studierende auf, zu bestimmen, was sie lernen müssen, es zu recherchieren und mit einer Lösung zurückzukehren. Das Problem kann ein Fall sein, aber das definierende Merkmal ist die selbstgesteuerte Untersuchung durch Studierende. Fallbasiertes Lernen beginnt häufiger mit einem vorbereiteten Fall und einem definierten Satz von Lernzielen; die Lehrperson kann die Analyse leiten, Rollen zuweisen oder den Fall zur Illustration einer Entscheidung nutzen. PBL und CBL teilen Moderation und Kontext, aber sie verteilen die Steuerung anders. Das ist für KI relevant: Eine KI, die einen Fall generiert, unterstützt ein CBL-Design, während eine KI, die Studierende durch ein offenes Problem tutoriert, näher an PBL liegt.

Die zweite Unterscheidung betrifft die Forschungsfallstudie. Eine [[qualitative-research|qualitative]] Fallstudie ist eine Methode zur Untersuchung eines abgegrenzten Systems. Ein Lehrfall ist ein gestaltetes Artefakt. Dasselbe Wort erscheint in beiden, und viele Studien nutzen Fallstudien als Forschungsmethode, ohne über Fälle zu lehren. Eine Konzeptseite muss die auf das Lehren bezogene Bedeutung separat halten, sonst bläht sich die Evidenzzählung auf.

Die dritte Unterscheidung betrifft die Fallformate. Ein vollständiger narrativer Fall kann sich über Seiten erstrecken und erhebliche Vorbereitung erfordern. Eine kurze Vignette passt in eine einzelne Sitzung oder eine [[assessment|Prüfung]]. Ein Set kontrastierender Fälle paart gezielt Beispiele, die sich in einem Zielmerkmal unterscheiden. Ein simulierter Fall kann interaktiv sein, wobei ein standardisierter Patient, ein [[conversational-ai|Chatbot]] oder eine [[virtual-and-augmented-reality|virtuelle Umgebung]] auf die Lernenden reagiert. Das Format verändert die kognitive Arbeit: Lange Fälle verlangen Synthese und Priorisierung, Vignetten prüfen Wiedererkennen, kontrastierende Fälle unterstützen Unterscheidung, und Simulationen fügen Entscheidungen in Echtzeit hinzu.

## Warum Fälle wirken

Fälle sind eine Brücke von abstraktem Wissen zu situiertem Urteil. Sie geben Lernenden einen Kontext, in dem Konzepte Konsequenzen haben, und sie machen [[prior-knowledge|Vorwissen]] sichtbar: Studierende müssen erkennen, was der Fall anbietet, was er offenlässt und welche Prinzipien gelten. In der beruflichen Ausbildung ist genau das der Punkt. Die [[legal-education|juristische Ausbildung]] nutzt Fälle und sokratischen Dialog, um Studierenden beizubringen, Rechtsquellen zu lesen, tragende Entscheidungsgründe zu unterscheiden und aus Präzedenzfällen zu argumentieren. Die betriebswirtschaftliche Ausbildung nutzt Fälle, um Analyse unter Unsicherheit zu üben, oft mit einer Entscheidung, die keine einzige richtige Antwort hat. Die [[professions-education|Ausbildung in Gesundheitsberufen]] nutzt klinische Fälle, um Diagnose, Behandlung und Kommunikation zu proben, bevor reale Patienten einem Risiko ausgesetzt sind.

Der Mechanismus ist nicht einfach „Beispiele aus der Praxis“. Ein Fall kann realistisch sein und trotzdem sehr wenig lehren, wenn die Diskussion Studierende nie auffordert zu unterscheiden, zu begründen oder zu vergleichen. Die stärkeren Designs nutzen Fälle, um vor der Erklärung einen Problemraum zu schaffen — das ist die Verbindung zu [[productive-failure|Productive Failure]]: Studierende versuchen sich an einem Fall, stoßen an die Grenzen ihres aktuellen Modells und erhalten dann Unterricht, der die Lücke adressiert. Kontrastierende Fälle schärfen dies weiter. Wenn sich zwei Fälle in einem relevanten Merkmal unterscheiden, können Lernende das Merkmal sehen statt der oberflächlichen Geschichte. Die vorliegende Studie eines dreiwöchigen GenAI-Kurses für 78 Lernende aus ethnischen Minderheiten in einem Vorbereitungskurs nutzte Modellierung durch die [[teacher-role|Lehrperson]] mit kontrastierenden Fällen, um Studierende vom effizienten Kopieren zur kritischen Ko-Kreation zu bewegen ([[scaffolding-critical-engagement-genai-minority-students|Wang et al., 2026]]). Das ist ein Fallvergleichsdesign, kein Test fallbasierten Lernens in Jura oder Betriebswirtschaft, aber es zeigt den Mechanismus in einem realen Klassenzimmer.

Fälle tragen auch eine soziale Dimension. Eine Falldiskussion macht Denken öffentlich: Studierende schlagen Interpretationen vor, hören Alternativen und revidieren. Die Fragen der Lehrperson leisten die Arbeit, die ein Lehrbuch nicht leisten kann. Deshalb kann das Ersetzen eines Falls durch eine Zusammenfassung oder eine Vorlesung den Inhalt bewahren und dennoch das Lernen verlieren. Deshalb kann auch eine KI, die die Fragen des Falls für die Studierenden beantwortet, die Diskussion kurzschließen, selbst wenn ihre Antworten korrekt sind. Der Formatkontrast hat auch außerhalb von Fällen Belege: Eine Metaanalyse zur Ethiklehre fand, dass moralische Ergebnisse sich verbesserten, wenn die Vermittlung diskussionsbasiert war, und sich nicht bewegten, wenn sie ausschließlich als Vorlesung erfolgte ([[ethics-education-meta-analysis-moral-outcomes-2026|Basarkod et al., 2026]]).

## Was KI verändert

Die neue Evidenz konzentriert sich auf drei Nutzungen: Fälle generieren, Fälle bereitstellen und die Evidenz synthetisieren.

**Fälle generieren.** [[higashitsuji-chatgpt-case-creation-nursing-2025|Higashitsuji, Otsuka und Watanabe (2025)]] verglichen manuelle und ChatGPT-gestützte Fallerstellung durch acht Pflegedozierende. Die mediane Erstellungszeit sank von 106,0 auf 71,0 Minuten, ein statistisch signifikanter Unterschied, während wahrgenommene Belastung und Diskussionsqualität keine signifikante Veränderung zeigten. Die Studie ist eine Machbarkeitsprüfung mit neun Studierenden und einem verblindeten, nicht randomisierten Crossover-Design; sie stützt also eine plausible Zeitersparnis, nicht Äquivalenz. Die wichtige Designfrage ist nicht, ob ein Modell einen Fall produzieren kann. Sie ist, ob der generierte Fall das klinische Denken bewahrt, das die Lehrperson beabsichtigte, und ob jemand ihn prüft, bevor Studierende ihn nutzen.

**Fälle bereitstellen.** [[trewren-ai-perioperative-case-based-learning-2026|Trewren und Kollegen (2026)]] erstellten fünf perioperative Fälle, luden sie in eine eigens entwickelte LLM-Plattform und ließen vier Anästhesie-Weiterbildungsassistenten die Fälle als Patientenbeurteilungen befragen. Über 547 Frage-Antwort-Paare hinweg wurden 99,3 % (543/547) als angemessen beurteilt und keine waren erfunden; die vier Fehlschläge waren Verweigerungen, Informationen wiederzugeben, die der Fall enthielt. Das ist Evidenz, dass ein quellengestütztes Modell einen Fall unter Befragung zusammenhalten kann. Es ist keine Evidenz, dass die Assistenten mehr lernten als in einer konventionellen Falldiskussion, und die Studie verglich beides nicht.

**Die Evidenz synthetisieren.** [[wei-ai-pbl-cbl-medical-dental-meta-analysis-2025|Wei und Kollegen (2025)]] überprüften sechs randomisierte kontrollierte Studien zu KI-gestütztem PBL und CBL in der medizinischen und zahnmedizinischen Ausbildung. Vier Studien gingen in die Wissens-Metaanalyse ein, die eine Verbesserung von 46 % bei geringer Heterogenität berichtete; drei ergaben einen gepoolten Zufriedenheitswert von 0,7. Klinisches Denken konnte nicht gepoolt werden, weil die Studien unterschiedliche Instrumente verwendeten. Nur zwei der sechs Studien prüften CBL, und der Review analysierte PBL und CBL nicht getrennt. Das Ergebnis ist ermutigend für KI-gestützte Fall- und Problemdesigns, aber es sagt uns nicht, welche Fallmerkmale den Zugewinn erzeugten.

Die umgebenden Reviews liefern Kontext, ohne einen sauberen CBL-Schätzwert beizutragen. [[hardie-genai-nursing-scoping-review-2026|Hardie und Kollegen (2026)]] fanden fallbasiertes Lernen innerhalb des Simulationsthemas eines Pflege-Reviews mit 103 Studien, nicht als eine seiner vier benannten Kategorien. [[lorteau-sarro-ai-legal-education-2025|Lorteau und Sarro (2025)]] beschreiben KI als Ergänzung zu sokratischem Unterricht und interaktiven juristischen Simulationen, doch ihr Review von 82 Arbeiten analysiert die Fallmethode nicht als Intervention. [[csaszar-ai-management-education-2026|Csaszar und Kollegen (2026)]] diskutieren fallbasierten Unterricht ausdrücklich nicht; ihre einzigen Fallverweise sind beiläufig, und sie merken an, dass einige Fallstudien durch Unternehmenssimulationen ersetzt wurden. Betriebswirtschaftliche und juristische Ausbildung liefern daher die institutionelle Begründung für Fälle, nicht die Ergebnisevidenz. Angrenzende fallähnliche Designs umfassen [[ai-standardized-patient-scaffolding-medical-2026|LLM-gestützte standardisierte Patienten]] und den [[genai-medical-education-transformation-review-2026|Review zur medizinischen Ausbildung]], der fallbasiertes Lernen zu seinen Anwendungskategorien zählt.

## Fälle mit KI gestalten und moderieren

- **Schreiben Sie den Fall um eine Entscheidung oder Unterscheidung herum.** Ein Fall ohne folgenreiche Wahl wird zu einem Lesetext. Legen Sie fest, was Studierende bemerken, entscheiden oder begründen sollen, und bauen Sie dann die Fakten und Ambiguitäten um dieses Ziel herum.
- **Prüfen Sie generierte Fälle gegen das beabsichtigte Denken.** KI kann flüssige klinische oder juristische Details produzieren, die strukturell falsch sind. Lassen Sie eine Fachexpertin oder einen Fachexperten die Fakten, die Auslassungen und den Denkpfad prüfen, bevor der Fall Studierende erreicht.
- **Bewahren Sie die Ambiguität des Falls.** Ein generierter Fall, der jede Spannung auflöst, lehrt Wiedererkennen, nicht Urteil. Erhalten Sie die unvollständigen Informationen und konkurrierenden Interpretationen, die eine Diskussion notwendig machen.
- **Nutzen Sie kontrastierende Fälle, wenn das Ziel Unterscheidung ist.** Paaren Sie Fälle, die sich in dem Merkmal unterscheiden, das Studierende bemerken müssen, und fordern Sie sie auf, den Unterschied zu erklären, statt jeden Fall nur zu klassifizieren.
- **Schützen Sie die Diskussion vor Antwortlieferung.** Wenn während der Fallarbeit ein KI-Tutor verfügbar ist, beschränken Sie ihn auf Fragen, Hinweise oder Rollenspiel. Eine KI, die die Diagnose oder die rechtliche Schlussfolgerung liefert, entfernt die kognitive Arbeit, die der Fall erzeugen soll.
- **Beurteilen Sie das Denken, nicht die Erinnerung an den Fall.** Verlangen Sie eine Begründung, eine Differenzialdiagnose, einen Vergleich oder ein Entscheidungsmemo. Ein Quiz über Fallfakten kann bestanden werden, während das zugrunde liegende Denken ausbleibt.
- **Behandeln Sie die Moderation durch die Lehrperson als Teil des Designs.** Die Abfolge der Fragen, der Moment der Erklärung und der Umgang mit einem falschen Abzweig sind kein Beiwerk. Sie bestimmen, ob der Fall zu einem produktiven oder einem verwirrenden Scheitern wird.

## Implikationen für die Praxis

- Lehrende können von dem Denken ausgehen, das Studierende verteidigen sollen, und dieses Ziel bestimmen lassen, welche Fakten ein Fall liefert, welche er zurückhält und wo die Ambiguität im Fall liegt.

- Wer Assessments gestaltet, kann statt des Wiedererkennens von Falldetails eine Verteidigung des Urteils gegen konkurrierende Alternativen verlangen, sodass ein Quiz nicht allein aufgrund von Erinnerung bestanden werden kann.

- Programmleitende können Fallmoderation und Fragengestaltung als Lehrarbeitszeit anrechnen, denn der Umgang mit einem falschen Abzweig entscheidet, ob der Fall lehrt oder verwirrt.

- Instruktionsdesignerinnen und -designer können einen Assistenten im Fall so konfigurieren, dass er Anregungen und Hinweise gibt, aber niemals die Diagnose oder die juristische Schlussfolgerung.

- Personalentwicklerinnen und -entwickler können Lehrpersonen darin coachen, die Spannung eines Falls unaufgelöst zu lassen, sodass Studierende zwischen Lesarten wählen müssen, statt eine zu bestätigen.

- Forschende können Fallqualität und Moderation in derselben Studie unabhängig voneinander variieren, sodass ein Effekt einem Faktor statt beiden zugeschrieben werden kann.

## Grenzen und Evidenzlücken

Die Evidenz ist auf eine spezifische Weise dünn. Die perioperative Studie prüft, ob ein quellengestütztes Modell Fragen zu fünf Fällen beantworten kann, nicht ob fallbasierter Unterricht das Lernen verbessert. Die Pflegestudie prüft Fallerstellungszeit und Diskussionsqualität mit neun Studierenden. Die Metaanalyse poolt sechs Studien, von denen nur zwei CBL prüften, und ihr Wissensergebnis vermischt PBL und CBL. Die juristischen und betriebswirtschaftlichen Reviews beschreiben Nutzungen und institutionelle Kontexte; sie isolieren die Effekte der Fallmethode nicht. Die Studie zu kontrastierenden Fällen ist eine Kursevaluation, kein kontrollierter Vergleich von Fallformaten.

Es gibt auch ein konzeptionelles Risiko. Ein Fall kann einprägsam sein, weil er lebendig ist, nicht weil er Verständnis erzeugt hat. Eine Diskussion kann sich produktiv anfühlen, weil Studierende geredet haben, nicht weil sie gedacht haben. Das Feld braucht Designs, die den Fall von der Moderation, das Format vom Fachinhalt und das unmittelbare Engagement vom verzögerten [[transfer-of-learning|Transfer]] trennen. Bis dahin ist die ehrliche Aussage, dass Fälle eine etablierte Berufspädagogik mit plausibler KI-Unterstützung sind — nicht, dass KI-gestützte Fälle einen nachgewiesenen Lernvorteil haben.

## Verbreitete Fehlvorstellungen

- **„Fallbasiertes Lernen ist nur problembasiertes Lernen mit einer Geschichte.“** PBL ist selbstgesteuerte Untersuchung ausgehend von einem schlecht strukturierten Problem. CBL beginnt meist mit einem vorbereiteten Fall und einem definierteren Unterrichtsziel.
- **„Ein realistischer Fall lehrt von selbst.“** Realismus liefert Kontext. Die Fragen, Vergleiche und Begründungsaufgaben liefern das Lernen.
- **„KI-generierte Fälle sind einsatzbereit.“** Generierte Fälle können flüssig, plausibel und falsch sein. Sie brauchen fachliche Prüfung und eine Kontrolle des Denkens, zu dem sie einladen.
- **„Wenn den Studierenden die Diskussion gefällt, hat der Fall funktioniert.“** Engagement ist nicht Transfer. Das Ergebnis muss an einer Aufgabe gemessen werden, die Studierende vorher nicht lösen konnten.
