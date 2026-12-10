---
title: "Libreria di prompt per l'eLearning e ActionMap Prompt Studio"
created: "2026-11-23T09:12:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "I due repository di progettazione didattica di Sunil Iyer: una libreria di 22 prompt di IA da copiare e incollare, ciascuno etichettato con la teoria dell'apprendimento che applica, e ActionMap Prompt Studio, un costruttore solo browser che trasforma un obiettivo di prestazione e un SOP in un prompt JSON e rende la risposta del modello in una struttura accessibile fissa."
url: https://github.com/linuxsunil/elearning-prompt-library
source_code: https://github.com/linuxsunil/elearning-prompt-library
author: "Sunil Iyer"
author_url: https://github.com/linuxsunil
resource_type: [prompt or gem library, application]
access: [free]
license: "MIT"
last_verified: "2026-11-23"
foundations: [ai-literacy, learning-design]
pedagogy: [learning-theories]
technology: [generative-ai, prompt-engineering]
audience: [instructional designers, educational technology developers, curriculum designers]
connected_resources: []
translation_of: resources/elearning-prompt-library
source_updated: "2026-11-28T17:58:00-05:00"
translation_note: "Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua."
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]

---


*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

**Libreria di prompt per l'eLearning** è un repository GitHub di Sunil Iyer che raccoglie [[prompt-engineering|prompt di IA]] scritti per progettisti didattici, sviluppatori di eLearning e responsabili di progetto L&D. 22 file di prompt si trovano in 7 cartelle di categoria — [[learning-design|progettazione didattica]], sviluppo dei contenuti, Articulate Storyline e Rise, valutazione, gestione di progetto, controllo qualità e revisione, e media IA. Ogni file è un blocco da copiare e incollare con segnaposto tra parentesi quadre, e ciascuno indica la [[learning-theories|teoria dell'apprendimento]] che applica; un documento di riferimento di accompagnamento elenca 60 teorie in 6 famiglie. La chiave di lettura dell'autore è che i prompt generici producono contenuti che sembrano didattici senza essere fondati su come le persone imparano, e che etichettare ogni prompt con una teoria nominata è ciò che rende l'insieme utilizzabile.

**ActionMap Prompt Studio** è il compagno del medesimo autore, solo browser, su [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio). Prende un obiettivo di prestazione e una procedura di partenza, seleziona una teoria primaria e una secondaria dallo stesso insieme di 60 teorie e assembla un prompt principale il cui output è limitato a JSON. Il prompt viene copiato a mano in Gemini, Claude o [[generative-ai|ChatGPT]]; la risposta viene incollata di nuovo; e una struttura di corso fissa la rende un unico file `.html` autosufficiente. Nulla gira su un server e nessuna chiave API è coinvolta.

## Cosa puoi farci

La libreria è organizzata per attività di produzione, non per strumento. I suoi prompt di progettazione didattica coprono l'analisi del divario rispetto alla [[bloom-taxonomy|tassonomia di Bloom]], un audit del carico cognitivo, la trasformazione degli appunti degli esperti in un piano di lezione, la scelta di una teoria, la pianificazione di un modulo ai nove eventi di Gagné, la mappatura delle azioni e un audit di accessibilità UDL. I prompt sui contenuti costruiscono scheletri di storyboard, copioni di narrazione e una revisione della motivazione ARCS. I prompt per Storyline e Rise affrontano la logica dei trigger, la sequenza dei blocchi di Rise e le specifiche di interazione HTML5; quelli sulla valutazione coprono scenari ramificati, banche di domande e pianificazione della valutazione Kirkpatrick; e due prompt di gestione di progetto e due di controllo qualità completano l'insieme.

I prompt sono indipendenti dallo strumento — il README dice che funzionano in Claude, ChatGPT o Gemini — e la guida ai contributi chiede a ogni autore da tre a cinque brevi "Note" con suggerimenti per l'iterazione.

Lo studio trasforma lo stesso insieme di teorie in un percorso di produzione in tre passaggi. Si inseriscono l'obiettivo e l'SOP; il motore decisionale sceglie le teorie e incorpora nel prompt le regole sui verbi della Bloom rivista e un tetto di leggibilità di livello 8; si copia quel prompt in un modello e si incolla indietro il JSON. La struttura fornisce poi l'impaginazione, così un modello che scrive markup scadente non può rompere la pagina.

Il suo repository include due esportazioni ricavate da un unico documento di partenza, un SOP di risposta al phishing: una pagina di studio passiva con flip card e valutazione Corretto/Errato, e una simulazione mappata sulle azioni che si apre su un'email contraffatta di un dirigente e riporta le conseguenze su una linea temporale. Quella coppia è la dimostrazione più chiara dell'affermazione dell'autore, ed è il confronto dell'autore stesso, non un test indipendente.

L'output è un singolo file HTML, che secondo il README si presta all'hosting web, a un incorporamento in Rise 360 o al confezionamento SCORM.

## A chi è rivolto

Ai progettisti didattici e agli sviluppatori di tecnologie educative che vogliono un punto di partenza etichettato con la teoria invece di una casella di prompt vuota, e ai team L&D che costruiscono corsi in Articulate Rise o Storyline. È adatto a chi sa già quale teoria si addice a un progetto e vuole l'impalcatura del prompt. È un insieme per la produzione professionale rivolto all'apprendimento degli adulti e [[professional-training|sul lavoro]], non uno strumento da aula per studenti.

Lo studio si addice alla stessa persona in una fase successiva, quando il risultato da consegnare è uno scenario e non un documento. Richiede una procedura di partenza, quindi è uno strumento per il lavoro o per la conformità prima che didattico.

## Note e avvertenze

- **I conteggi non concordano.** Il badge del README e la sua tabella delle categorie dicono entrambi 23 prompt; il repository contiene 22 file di prompt Markdown, e la sua stessa tabella indice si ferma a 22.
- **L'etichettatura delle teorie è una mappatura dell'autore.** Nulla verifica che un prompt applichi la teoria che nomina. "Basato su evidenze" e "pronto per la produzione" sono affermazioni dell'autore, e ogni output richiede comunque una verifica da parte di un esperto di dominio prima di entrare in un corso. La libreria di 60 teorie dello studio è la stessa mappatura non validata.
- **L'accessibilità è un'affermazione, non un audit.** La struttura dello studio è descritta come bloccata e conforme a WCAG 2.1 AA, e non viene riportato alcun controllo di terze parti. Va trattata come un punto di partenza migliore di una pagina scritta da un modello, non come un documento di conformità.
- **Il confronto della demo è dell'autore.** Due esportazioni da un solo SOP mostrano una pagina passiva accanto a una simulazione mappata sulle azioni; se la seconda insegni di più non è misurato.
- **Le licenze differiscono tra i due.** La libreria di prompt è con licenza MIT, libera da copiare e adattare con attribuzione. Il repository dello studio non dichiara alcuna licenza, quindi il suo codice è leggibile ma non licenziato per il riuso.
- **Molto giovane e non verificato.** La libreria ha un contributore e due stelle ed è stata creata il 15 novembre 2026; lo studio è stato creato il 26 novembre 2026 con otto commit e due stelle. Nessuna release è pubblicata per nessuno dei due. I conteggi di adozione sono quelli letti il 28 novembre 2026.
- **Dipende dal modello.** La qualità dell'output dello studio poggia sul JSON che un modello restituisce; una risposta malformata e una scelta di teoria inadatta finiscono entrambe nella struttura senza modifiche.
