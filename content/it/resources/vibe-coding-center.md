---
title: "Vibe-Coding Center"
created: "2026-11-13T08:43:40-05:00"
type: resource
summary: "Una guida sul campo per chi insegna per costruire un sito didattico statico con un assistente di programmazione IA: quattro file di istruzioni Markdown per progettazione, sicurezza, privacy degli studenti e riparazione, più una libreria di competenze pronte per gli agenti e un pacchetto scaricabile."
url: https://mguhlin.github.io/vcc/
source_code: https://github.com/mguhlin/vcc
author: "Miguel Guhlin"
resource_type: [agent skill, ebook or guide, collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-11-24"
foundations: [ai-literacy, learning-design, design-thinking]
technology: [generative-ai, open-source, vibe-coding]
ethics: [accessibility, privacy]
audience: [instructors, instructional designers, faculty developers]
level: [k 12, higher ed]
connected_resources: [vibes-diy, fpds-apps-and-resources]
translation_of: resources/vibe-coding-center
source_updated: "2026-11-24T09:45:00-05:00"
translation_note: "*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
connected_concepts: [vibe-coding, ai-literacy, accessibility, learning-design, design-thinking, generative-ai, privacy]
updated: "2026-12-09T22:45:00-05:00"

---


*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

**The Vibe-Coding Center** è la guida gratuita sul campo di Miguel Guhlin per un [[teacher-role|insegnante]] che vuole costruire in [[vibe-coding|vibe coding]] un piccolo sito didattico statico con un assistente di programmazione IA — un biglietto d'uscita, un quiz, un portfolio di classe — senza distribuire insieme una chiave API esposta o dati degli studenti.

## Che cosa puoi farci

Quattro file di istruzioni portano l'orientamento: `WEB_DESIGN.md`, `EDU_COMPLIANCE.md`, `securevcc.md` e una quarta guida più recente, Vibe-Code Rescue, per stabilizzare un progetto che continua a rompersi. Scaricali nella radice di un progetto insieme a un `PROJECT_BRIEF.md` compilato che registra cosa stai costruendo e a chi serve, poi chiedi all'assistente di leggere e applicare tutti e quattro; la guida è esplicita sul fatto che la presenza non è attivazione, quindi i file devono essere nominati nella richiesta. Guide leggibili spiegano ciascuno di essi, incluso un percorso «quattro controlli prima di condividere»: raccogliere meno dati sugli studenti, ispezionare una chiave API esposta, adattare il progetto di uno strumento al suo compito di apprendimento, e riprodurre e riparare un bug prima di fidarti della correzione.

Accanto alle guide c'è una libreria di 25 competenze riutilizzabili che coprono flussi di lavoro per l'apprendimento, la scrittura, l'evidenza e lo sviluppo di applicazioni, ciascuna fornita come Markdown con un prompt di configurazione e un prompt d'uso, più schizzi concettuali e illustrazioni di apertura che suggeriscono app finite anziché fornirle. Ogni competenza può anche essere creata dentro un progetto come competenza per agenti. Il pacchetto completo contiene le quattro guide in evidenza, 29 file di competenze pronti per gli agenti, comprese le guide stesse, i file di riferimento e di provenienza di SecureVCC, esempi di rimando sia per AGENTS.md sia per CLAUDE.md, l'arte di apertura ed entrambe le spiegazioni visive, e il sorgente del sito con gli script di revisione delle risorse e di ricostruzione. Un manifest SHA-256 accompagna il download, e la lettura non richiede un account.

La pagina complementare [esempi di EduSynth Hub](https://mguhlin.github.io/funquiz/examples.html) mostra i risultati come strumenti statici funzionanti anziché come schermate: un generatore di biglietti d'uscita che scrive una domanda a un livello scelto della tassonomia SOLO, un portfolio studentesco che è un singolo file HTML su GitHub Pages e una biblioteca ricercabile di risorse per lo sviluppo professionale, tutti eseguiti lato client senza login LMS.

## A chi si rivolge

Insegnanti e [[learning-design|progettisti didattici]] nella scuola [[k-12|K-12]] e nell'[[higher-ed|istruzione superiore]] che sanno descrivere lo strumento che vogliono e sono disposti a controllare ciò che l'assistente ha prodotto. Si adatta anche a un dipartimento che vuole un'unica lista di controllo condivisa prima che qualcuno pubblichi uno strumento rivolto agli studenti, e a docenti che insegnano l'[[ai-literacy|alfabetizzazione sull'IA]] costruendo anziché criticando.

## Note e avvertenze

Il centro è orientamento, non un prodotto di conformità: la guida per l'istruzione separa le salvaguardie ingegneristiche dalla revisione legale e dall'autorizzazione della scuola, così una revisione ingegneristica non sostituisce né l'una né l'altra. La guida alla sicurezza chiede prove alla fonte e test sintetici sicuri invece di trattare un pulsante nascosto, un login funzionante o un report di scansione pulito come prova che le informazioni private sono protette. Ricostruire le pagine HTML pubblicate richiede Python e la dipendenza elencata in `requirements.txt`, che è una dipendenza di build e non una dipendenza per chi visita. Il repository è con licenza MIT, mentre le opere grafiche di terzi e i progetti collegati mantengono i propri termini, documentati in `CREDITS.md`; il sito attribuisce il raffinamento del design a unslop di Damir Sokolovsky sotto CC BY 4.0.
