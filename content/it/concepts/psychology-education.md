---
title: Educazione alla psicologia
created: "2026-11-22T11:00:00-05:00"
updated: "2026-12-10T21:06:14-05:00"
type: concept
foundations: [ai-literacy, critical-thinking]
pedagogy: [student-ai-interaction]
technology: [generative-ai]
assessment: [assessment-validity]
level: [higher ed, graduate]
confidence: medium
audience: [instructors, curriculum designers, faculty developers]
translation_of: concepts/psychology-education
source_updated: "2026-12-04T10:35:49-05:00"
translation_note: "Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-22"
    agent: hermes-agent
connected_concepts: [social-sciences-education, humanities-education, ai-literacy, assessment-validity, feedback, self-efficacy, student-ai-interaction]
connected_articles: [richmond-nicholls-genai-psych-feedback-ai-literacies, baudin-ai-generated-mcq-psychology-exams-2025, ai-tutor-statistical-programming-adoption-2026, akkurt-counselor-trainees-chatgpt-simulated-client-2025, armagan-bogatekin-ai-attitudes-psychology-trainees-2026, mental-health-literacy-students-llms-2026, reed-ai-literacy-ethical-judgment-scenarios-2026, critical-genai-use-predictors, hu-psychological-predictors-continued-chatgpt-use-2026, hawkins-feedback-literacy-ai-essay-writing, burke-ai-proliferation-college-students-replication-2026, integrating-generative-ai-in-psychology-courses, bernal-suarez-virtual-patient-suicide-risk-assessment-2026, toffolo-critical-ai-engagement-sotl-2026, li-resistance-feedback-counselor-training-2026, graham-virtual-client-simulation-psychology-2026]
connected_resources: [integrating-generative-ai-in-psychology-courses]
---

*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

> **Educazione alla psicologia** — l'insegnamento della psicologia come disciplina: il percorso introduttivo e metodologico, la laurea triennale e la formazione clinica e di counseling che porta alla pratica. Ha la letteratura sull'IA più ampia di qualsiasi disciplina in questa base, e gran parte di quella letteratura non studia affatto il [[curriculum-design|curriculum]] di psicologia. Gli studenti di psicologia sono il campione più comodo nell'[[higher-ed|istruzione superiore]]. Forniscono i rispondenti per studi generici su [[motivation|motivazione]] e feedback. Un insieme più ristretto di studi esamina i corsi stessi: la progettazione della valutazione in un modulo del secondo anno, un [[intelligent-tutoring|tutor basato sull'IA]] in un corso di statistica e la formazione clinica dove l'IA è insieme strumento e rischio professionale. La distinzione conta perché un risultato per cui gli studenti di psicologia usano la [[generative-ai|IA generativa]] in un certo modo non è un risultato sull'insegnamento della psicologia.

## Domande da considerare

- Gli studenti di psicologia sono il campione più facile da reclutare nell'istruzione superiore, quindi la maggior parte degli studi su "studenti e IA" sono in realtà studi su studenti di psicologia. Cosa può dirti un risultato da un gruppo di partecipanti sul tuo corso, e cosa non può?
- Una banca di item generati può essere affidabile secondo standard accettabili e testare quasi nulla al di sopra del richiamo. Cosa conta di più per il voto che i tuoi studenti ottengono: che i punteggi siano coerenti, o che gli item misurino ciò che la laurea dichiara?
- Lo studio R-Tutor chiede a un modello di guidare piuttosto che rispondere dentro un corso di statistica. Se il tutor trattiene la risposta, cosa insegna che un [[conversational-ai|chatbot]] che risponde non insegna?
- I tirocinanti di counseling si sono esercitati con un cliente simulato che era accondiscendente, emotivamente piatto e culturalmente neutro. Quale di questi tre elementi ti preoccuperebbe di più nella prima sessione reale di un tirocinante, e perché?
- La formazione clinica è dove uno strumento diventa una pretesa professionale, non un aiuto allo studio: un sistema che raccomanda un trattamento sta emettendo un giudizio su una persona. Dove tracceresti la linea tra i due, e chi nel tuo programma dovrebbe tracciarla?

## Introduzione

La psicologia occupa una posizione insolita in questa letteratura. Fornisce i metodi della disciplina, i suoi costrutti e la maggior parte dei suoi rispondenti, e insegna anche una materia le cui competenze centrali — progettare uno studio, leggere una statistica, giudicare le evidenze — sono quelle che l'IA generativa è più spesso accusata di saltare. Quella combinazione fa dell'educazione alla psicologia insieme la disciplina meglio documentata nella letteratura sull'IA e una delle meno studiate come curriculum.

Separare le due è l'intero problema dell'IA della disciplina. Ciò che si sa sull'insegnamento della psicologia stessa è più ristretto di quanto il volume della ricerca suggerisca: la progettazione della valutazione nella laurea, un tutor basato sull'IA nel percorso di statistica, la formazione clinica e di counseling dove l'IA arriva come questione professionale, e le evidenze da questionario su cosa sanno e credono gli studenti di psicologia. Gli studi che usano studenti di psicologia come campione di comodo per una domanda sugli studenti in generale non sono evidenza sulla disciplina, e la differenza vale la pena di essere nominata ogni volta.

## Perché la psicologia domina la letteratura

Tre condizioni spiegano il volume. I dipartimenti di psicologia gestiscono gruppi di partecipanti, quindi reclutare qualche centinaio di [[undergraduate-education|studenti universitari]] per compilare un questionario costa quasi nulla. La scholarship of teaching and learning è ben affermata nella disciplina, il che dà ai docenti una via per pubblicare lavori a livello di corso che medicina e giurisprudenza instradano principalmente attraverso l'accreditamento. E i costrutti che il campo studia — motivazione, autoefficacia, feedback, [[critical-thinking|pensiero critico]] — sono gli stessi costrutti che la letteratura sull'IA vuole misurare, il che fa della psicologia il luogo naturale per sviluppare e validare strumenti.

Il risultato è una letteratura in cui la disciplina è lo scenario piuttosto che il soggetto. Un questionario a 991 laureandi di cinque università, 300 dei quali studenti di psicologia, ti dice come usano l'IA gli studenti in generale; non ti dice se una laurea in psicologia dovrebbe richiedere un corso di statistica in cui lo strumento è vietato. Entrambe le domande valgono la pena di essere poste, ed è per la seconda che esiste la distinzione.

## L'evidenza a livello di corso

Lo studio di corso più chiaro è una [[assessment|progettazione della valutazione]]. [[richmond-nicholls-genai-psych-feedback-ai-literacies|Richmond e Nicholls]] hanno sostituito la [[peer-assessment|valutazione tra pari]] con ChatGPT in un "Media Assignment" del secondo anno di psicologia, in cui gli studenti traducono un articolo pubblicato in un comunicato stampa e un video per un pubblico non specialista, e la riprogettazione riguarda ciò che il compito chiede piuttosto che se lo strumento è consentito.

La generazione della valutazione è il secondo filone. [[baudin-ai-generated-mcq-psychology-exams-2025|Baudin]] ha fatto scrivere a ChatGPT-4 80 item a scelta multipla per un corso di Psicologia Sperimentale e gli ha fatto passare l'intero apparato psicometrico con 120 studenti: coerenza interna accettabile, test-retest moderato, l'11,25% degli item con discriminazione scarsa e una distribuzione di Bloom con il 73,75% di richiamo contro l'8,75% di analisi o valutazione. Gli item erano evidenza affidabile che gli studenti sapevano nominare cose, e silenti su se sapessero progettare uno studio.

La statistica è il terzo, e l'intervento con l'evidenza più forte. [[ai-tutor-statistical-programming-adoption-2026|Préau e colleghi]] hanno introdotto un "R-Tutor" appositamente costruito dentro un corso semestrale di programmazione R per laureandi in psicologia a Tubinga, in un disegno [[longitudinal-research|longitudinale]] preregistrato, con il tutor invitato a guidare piuttosto che a rispondere.

Un volume curato affronta la stessa domanda corso per corso, non studio per studio. [[integrating-generative-ai-in-psychology-courses|Integrare la GenAI nei corsi di psicologia]] raccoglie ventuno contributi della Society for the Teaching of Psychology, organizzati secondo il corso che un docente sta per tenere: fondamentali e trasversali, clinici e di counseling, e [[research-methods-aied|metodi di ricerca]] con statistica. I suoi capitoli sono resoconti di professionisti, non studi, e le loro prove sono disuguali. Tuttavia forniscono ciò che la letteratura sperimentale qui non può, ovvero progetti che hanno funzionato in classi specifiche. Tre impegni ricorrono in essi: scaglionare l'accesso in modo che gli studenti abbiano con cui giudicare lo strumento, richiedere la verifica e renderla visibile, e considerare il giudizio del docente su quando non usare lo strumento come l'esito previsto.

## Formazione clinica e counseling

La psicologia clinica è dove l'IA entra come questione professionale piuttosto che aiuto allo studio. I due studi qui si dividono lungo quella linea: uno su ciò che un cliente simulato fa al tirocinante, uno su quanto i tirocinanti differiscano tra loro.

[[akkurt-counselor-trainees-chatgpt-simulated-client-2025|Akkurt, Maurya e Brown]] hanno usato GPT-4o come cliente simulato per tirocinanti di counseling. Nove trascrizioni e un focus group di quattro persone sono un'evidenza sottile, ma il pattern è specifico: il [[simulation|simulatore]] ha abbassato l'ansia da performance e costruito fiducia, mentre il cliente era troppo accondiscendente, non portava alcuna sfumatura emotiva e restava culturalmente neutro — rimuovendo esattamente la resistenza e le dinamiche identitarie che la formazione al counseling esiste per esercitare.

[[armagan-bogatekin-ai-attitudes-psychology-trainees-2026|Armagan-Bogatekin]] hanno modellizzato 286 studenti di psicologia e tirocinanti di psicoterapia su sei domini e hanno trovato da tre a quattro classi latenti in ciascuno. Non esiste un tirocinante medio: scetticismo, ansia di apprendimento, ansia sul lavoro e preoccupazione per il rischio formano profili separati, e i profili differiscono a seconda che lo strumento sia un aiuto al feedback o un raccomandatore di trattamento.

Un secondo studio su clienti simulati passa dall'ansia alla valutazione. [[bernal-suarez-virtual-patient-suicide-risk-assessment-2026|Bernal-Suárez e González-Martín (2026)]] hanno fatto intervistare a 21 studenti dell'ultimo anno un paziente LLM e somministrare lo screening Columbia: la fiducia è salita, ma il 38,1% collocava il paziente sotto la categoria ad alto rischio, e la codifica delle trascrizioni divideva gli errori tra domande mai poste e rivelazioni poi ritirate.

## Cosa sanno, credono e fanno gli studenti di psicologia

L'evidenza sul lato studente è la parte più grande della letteratura e la meno specifica della disciplina.

Conoscenza e giudizio: [[mental-health-literacy-students-llms-2026|Richter e colleghi]] hanno fatto classificare 30 affermazioni sulla salute mentale a 150 studenti di psicologia e le hanno confrontate con quattro LLM su 80 esecuzioni ciascuno; [[reed-ai-literacy-ethical-judgment-scenarios-2026|Reed e colleghi]] hanno verificato se l'[[ai-literacy|alfabetizzazione sull'IA]] predice il giudizio etico applicato in 531 laureandi con sei vignette.

Disposizioni: [[critical-genai-use-predictors|Hefter, Paaßen e Berthold]] hanno trovato l'uso critico della GenAI predetto dalla conoscenza misurata sia tramite [[self-report-measures|autovalutazione]] sia tramite test obiettivo. L'orientamento epistemico e i valori intellettuali portavano il resto; [[hu-psychological-predictors-continued-chatgpt-use-2026|Hu]] ha trovato l'uso continuato mediato dalla [[trust|fiducia]] e dall'[[self-efficacy|autoefficacia]] accademica, con l'[[anxiety-and-stress|ansia verso l'IA]] che indeboliva il primo legame; [[hawkins-feedback-literacy-ai-essay-writing|Hawkins e colleghi]] hanno trovato l'alfabetizzazione sul feedback l'unico predittore significativo del voto del saggio (β = 0,46) in un compito di scrittura simulata con supporto dell'IA.

Uso: [[burke-ai-proliferation-college-students-replication-2026|Burke e colleghi]] hanno somministrato un questionario a 991 laureandi di cinque università e hanno trovato un uso all'università dell'81%, con lo studio che sposta la scrittura dal compito più comune, mentre il 30,2% degli studenti che definiscono l'uso dell'IA imbrogliato lo usa comunque.

Ognuno di quegli studi riguarda studenti che per caso sono studenti di psicologia. È il vantaggio della disciplina come sito di ricerca e la sua debolezza come letteratura.

## La psicologia che la ricerca prende in prestito

La ricerca sull'IA nell'educazione gira su un piccolo insieme di teorie psicologiche costruite molto prima di essa. Chiamarle per nome conta, perché ciascuna predice qualcosa di diverso sul fatto che uno strumento aiuti.

La [[cognitive-offloading|esternalizzazione cognitiva]] dice che uno strumento che rimuove sforzo rimuove con esso l'apprendimento. Il [[productive-failure|fallimento produttivo]] dice che la lotta prima della risposta è dove avviene l'istruzione. Lo [[scaffolding|scaffolding]] dice che il supporto deve essere programmato e ritirato, non semplicemente fornito. Uno studio può citare tutte e tre e progettare comunque uno strumento che non ne soddisfa nessuna, ed è per questo che la teoria appartiene alla sezione dei metodi piuttosto che all'introduzione.

Tre altre teorie portano in scena la persona e il gruppo. La [[mindset|mentalità]] chiede se l'abilità è trattata come fissa, l'[[belonging|appartenenza]] chiede se lo studente conta come membro, e la [[theory-of-planned-behavior|teoria del comportamento pianificato]] chiede se un'intenzione dichiarata diventa azione. Ciascuna spiega un fallimento diverso — uno studente che si arrende, uno che si ritira, uno che dice la cosa giusta e ne fa un'altra — e nessuna è una proprietà dello strumento.

I quadri che ricorrono più spesso qui sono quelli della cognizione individuale: l'[[self-regulated-learning|apprendimento autoregolato]] e la [[metacognition|metacognizione]], l'autoefficacia, la [[self-determination-theory|teoria dell'autodeterminazione]] per la motivazione e il [[feedback]] attraverso la sua variante [[feedback-literacy|alfabetizzazione sul feedback]]. Gli studi della sezione precedente sono tipici del pattern: ciascuno prende un costrutto di questa famiglia, lo misura come meccanismo e riporta in quale direzione va il percorso. Akkurt è l'eccezione, e quella più interessante: un disegno [[situated-learning|situato]] in cui un tirocinante prova una pratica piuttosto che acquisisce una proposizione.

Due limiti valgono la pena di essere enunciati. La teoria viene di solito importata come quadro e raramente testata contro una rivale, la debolezza che lo [[theory-development-aied|sviluppo teorico nell'AIEd]] documenta. E l'unità di analisi individuale è contestata: gli approcci [[sociocultural-learning|socioculturale]] e [[activity-theory-aied|teoria dell'attività]], con la [[distributed-cognition|cognizione distribuita]], collocano l'apprendimento nella stanza piuttosto che nella testa, il che cambia ciò che un chatbot sta facendo. Le [[learning-theories|teorie dell'apprendimento]] contengono la mappa e la [[cognitive-psychology|psicologia cognitiva]] il meccanismo che la maggior parte di questi studi presuppone.

Quando un articolo dice "scaffolding" o "pensiero critico", chiediti quale versione della teoria intende: la parola fa lavori diversi in ciascuna.

## Implicazioni per i docenti di psicologia

- **Decidi a cosa serve la laurea prima di decidere cosa l'IA può fare.** Un laureato in psicologia deve valutare evidenze, progettare uno studio e interpretare una statistica. Se questi sono gli esiti, la domanda della valutazione è quali compiti possono ancora fornire evidenza di questi.
- **Usa il corso di statistica come caso di prova.** Ha l'evidenza d'intervento più forte della disciplina (R-Tutor) e la tentazione più chiara di usare l'IA come calcolatrice piuttosto che come tutor.
- **Verifica le banche di item generati a livello di Bloom, non di affidabilità.** La banca di Baudin era affidabile e per lo più di richiamo.
- **Nella formazione clinica, insegna lo strumento e il confine insieme.** I profili dei tirocinanti differiscono, e lo strumento che raccomanda un trattamento solleva una questione di identità professionale a cui nessuna formazione sulle capacità risponde.
- **Non generalizzare dai campioni dei gruppi di partecipanti al proprio corso.** I risultati generici descrivono gli studenti; il tuo corso è una decisione progettuale.

## Idee sbagliate comuni

- **"Gli studenti di psicologia sono rappresentativi degli studenti in generale."** Sono comodi, non rappresentativi, e gli studi che li usano di solito lo dicono.
- **"L'IA nell'educazione alla psicologia riguarda principalmente gli strumenti clinici."** La parte maggiore degli studi riguarda la [[writing-education|scrittura]], il feedback e le abitudini di studio; gli strumenti clinici sono un filone piccolo, recente e distinto.
- **"Item generati affidabili sono item utilizzabili."** L'affidabilità senza copertura di esiti di ordine superiore produce un test ben misurato della cosa sbagliata.
- **"I tirocinanti sono o a favore o contro l'IA."** L'evidenza delle classi latenti dice quattro o più profili per dominio, che differiscono per strumento.
