---
title: "Luddy AI Teaching Gallery"
type: resource
summary: "L'indice curato da Akesha Horton degli strumenti IA per la didattica creati per docenti e studenti della Luddy School dell'Indiana University: un consulente per l'analisi dei corsi, un'attività strutturata sulle risposte dell'IA, undici plugin per Canvas, un programma docenti di sei mesi e guide per docenti, ciascuno con una pagina attiva e quasi tutti con il codice sorgente."
url: https://akesha.github.io/gallery/
source_code: https://github.com/akesha
author: "Akesha Horton"
author_url: https://akesha.github.io/drkesha/
resource_type: [app gallery, collection of tools]
access: [free]
last_verified: "2026-11-28"
foundations: [ai-literacy, curriculum-design]
pedagogy: [reflection]
assessment: [process-oriented-assessment]
technology: [generative-ai, conversational-ai]
audience: [instructors, instructional designers, faculty developers]
level: [higher ed]
connected_concepts: [educational-development, ai-literacy, teacher-ai-competency, curriculum-design, process-oriented-assessment, academic-integrity, feedback, reflection, generative-ai]
connected_faqs: [faculty-development-ai, faculty-ai-competencies, redesign-assessment-ai-era]
connected_resources: [ai-infused-assignment-playbook, master-instructional-design]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/luddy-ai-teaching-gallery
source_updated: "2026-11-28T17:08:50-05:00"
translation_note: "*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent

---


*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

**Luddy AI Teaching Gallery** è l'indice curato da Akesha Horton dei lavori sull'IA realizzati per docenti e studenti della Luddy School of Informatics, Computing, and Engineering dell'Indiana University. Mescola programmi attivi, strumenti funzionanti, prototipi e progetti personali, e il sottoinsieme didattico è la parte che chi legge può mettere al lavoro. Ogni voce apre una pagina attiva, e la maggior parte degli strumenti è pubblicata come repository separati sotto [github.com/akesha](https://github.com/akesha) invece di essere collegata dalla galleria stessa.

## Cosa puoi farci

Lo strumento più solido per la [[learning-design|progettazione di un corso]] è **Luddy Course Coach** ([course-coach-2ms.pages.dev](https://course-coach-2ms.pages.dev/)), un consulente IA che sottopone a audit un corso in circa 45 minuti. Classifica ogni elemento valutato in *Bedrock*, il lavoro che gli studenti devono svolgere senza assistenza, e *Signature*, il lavoro in cui l'IA è una collaboratrice, poi valuta ciascuno per il rischio di sostituzione da parte dell'IA. Mette alla prova i progetti ampi contro un'IA pigra e contro uno studente smaliziato, e si chiude con uno Strategic Audit Report che contiene, per ogni compito, una formulazione pronta da incollare sullo stato d'uso dell'IA. La pagina dichiara che una persona approva ogni voto, che non viene usato alcun rilevatore di IA e che lo strumento opera entro le regole sui dati dell'IU.

**DAIL** ([akesha.github.io/dail](https://akesha.github.io/dail/)) è la controparte rivolta agli studenti: un esame strutturato di una singola risposta dell'IA in cui chi apprende enuncia prima la propria risposta, costruisce un [[prompt-engineering|prompt]] deliberato, etichetta ciò che l'output azzecca e ciò che sbaglia, lo valuta e lo rivede. Esporta una «Nota sull'uso dell'IA» che registra ciò che chi apprende ha accettato e rifiutato, il che la rende una registrazione del [[process-oriented-assessment|processo]] anziché un punteggio, e una via concreta verso l'[[ai-literacy|alfabetizzazione all'IA]].

La galleria dei **plugin per Canvas** ([akesha.github.io/canvasplugins](https://akesha.github.io/canvasplugins/), codice: [akesha/canvasplugins](https://github.com/akesha/canvasplugins)) raccoglie undici strumenti HTML in un unico file — calendario settimanale, grafo del flusso di lavoro, sprint board, calibrazione delle stime, retrospettiva. Ognuno calcola qualcosa a partire da ciò che lo studente ha inserito e glielo restituisce mentre il lavoro può ancora cambiare, e nessuno memorizza nulla fuori dal browser dello studente.

Il fronte docenti comprende **100 Days of #AIinED** ([akesha.github.io/100daysofAIinED](https://akesha.github.io/100daysofAIinED/), codice: [akesha/100daysofAIinED](https://github.com/akesha/100daysofAIinED)), un [[educational-development|programma di apprendimento per docenti]] di sei mesi da ottobre a marzo con una vetrina ad aprile, che considera un esito corretto la decisione difendibile di *non* usare l'IA. Accanto ci sono tre guide: una guida pratica con un assistente integrato per domande e risposte, un hub di evidenze per docenti di informatica e una retrospettiva su 176 post di blog didattici.

Gli strumenti per studenti coprono esercitazioni di gioco di ruolo con l'IA per conversazioni professionali ([akesha/scenario](https://github.com/akesha/scenario)), un tutor costruito per rifiutare la risposta e tutorial nel browser su terminale e Git.

## A chi è rivolto

Docenti e progettisti didattici che decidono cosa l'IA debba toccare in un corso, e responsabili dello sviluppo del corpo docente che gestiscono un programma di coorte invece di un laboratorio di un'ora. Gli strumenti per studenti si adattano a un corso in cui l'obiettivo è il [[evaluative-judgment|giudizio]] sull'output dell'IA più che la padronanza di un modello.

## Note e avvertenze

- **Una vetrina, non una linea di prodotti.** La galleria lo dice apertamente: alcune voci sono programmi attivi, alcune strumenti funzionanti, alcune prototipi con dati fittizi. L'app dei tarocchi, la bacheca dei desideri e i video musicali presenti nella stessa pagina sono lavoro personale.
- **Nessuna licenza, quasi nessuna adozione.** Come si leggeva il 28 novembre 2026, i repository didattici non dichiarano alcuna licenza e non mostrano stelle; solo un repository dell'account riporta MIT. Il codice pubblico è leggibile ma non è licenziato per il riuso.
- **L'opera di un'unica progettista.** Non è un ecosistema mantenuto con un canale di assistenza, e le voci oscillano tra strumenti rilasciati e prototipi.
- **Le dichiarazioni di conformità sono dell'autrice.** «WCAG 2.2 AA», «allineato alla politica sui dati dell'IU» e «nessun rilevatore di IA, mai» compaiono nelle pagine; nessuna è verificata in modo indipendente.
- **Course Coach dà consigli, non prove.** Non può dimostrare che una riprogettazione migliori l'apprendimento, e le sue raccomandazioni ereditano ciò che dicono i materiali di [[assessment|valutazione]] allegati.
- **Alcune voci sono riservate.** Syllabus Studio richiede un login IU, quindi chi legge fuori dall'università vede solo la descrizione.
