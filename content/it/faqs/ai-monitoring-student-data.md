---
title: "Che cosa dovrebbero sapere i docenti sul monitoraggio con IA e la raccolta dei dati degli studenti?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
connected_faqs: [ai-bias-fairness-education, ai-anxiety-wellbeing, institutional-ai-policy, equity-ethics-pedagogical-safety-research, checking-whether-educational-ai-works, should-we-use-ai-detectors, adopting-ai-options-and-issues, evidence-against-ai-detectors-education]
connected_concepts: [learning-analytics, privacy, trust, ethics, affective-computing, sensor-and-gaze-analytics, remote-proctoring, governance, ocr-handwriting-recognition]
weight: 70
foundations: [ai-education, agency]
pedagogy: [help-seeking, student-engagement]
technology: [learning-analytics, affective-computing, sensor-and-gaze-analytics, edtech-platform, human-in-the-loop-ai]
assessment: [assessment-validity, remote-proctoring, ai-detection]
ethics: [privacy, trust, ethics, equity-in-ai-education, bias-mitigation, pedagogical-safety]
institutions: [governance, regulation, educational-policy-ai]
audience: [instructors, instructional designers, faculty developers, educational technology developers, learning analytics designers, administrators, policymakers, researchers]
source_updated: "2026-12-17T09:45:30-05:00"
translation_of: faqs/ai-monitoring-student-data
translation_note: "*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*

Immagina che il presidente del tuo dipartimento ti chieda quanti studenti sono venuti a trovarti durante l'orario di ricevimento questo semestre.

Probabilmente dovresti fare una stima.

E se ti chiedesse un elenco degli studenti, con le domande che ciascuno ti ha posto?

E una registrazione di ogni conversazione? Una stima di quanto ogni studente apparisse ansioso o confuso? Una previsione di quanto ciascuno fosse probabile che fallisse il tuo corso?

Per inciso: se avessi detto in anticipo ai tuoi studenti che avresti fornito tutte queste informazioni, quanti sarebbero venuti a trovarti?

Ora supponi di aggiungere un [[intelligent-tutoring|tutor con IA]] al tuo corso online. Quali delle informazioni precedenti vorresti vedere nella tua dashboard per docenti?

**Quali di queste cose verranno registrate anche se non guardi mai la dashboard?**

## Se hai solo un minuto

**Decidi che cosa faresti di diverso per uno studente se avessi quell'informazione. Poi verifica di quanta poca informazione hai bisogno per farlo.**

Se 20 studenti chiedono al tuo tutor con IA che cosa intendi per «valutare criticamente», potresti voler fornire un esempio. Ti servono i loro nomi? Tutte le loro conversazioni? Una misura della frustrazione di ciascuno studente?

Se uno studente vuole che tu guardi uno scambio particolare, dagli un modo per inviartelo.

Io lascerei spento il punteggio automatico di attenzione ed emozioni. Non usare le richieste di aiuto di uno studente come prove contro di lui quando assegni voti, fai consulenza o prendi decisioni di ammissione.

**Gli studenti si sentiranno ancora a proprio agio nel chiedere aiuto, fare errori e sperimentare idee, sapendo chi li sta osservando?** È una domanda pedagogica oltre che una domanda di [[privacy|privacy dei dati]].

## Che cosa stiamo monitorando, esattamente?

Facciamo [[learning-analytics|analisi dell'apprendimento]] molto prima di ChatGPT. Si possono usare le informazioni sugli studenti per migliorare un corso senza IA. E si può usare l'[[ai-education|IA nel proprio insegnamento]] senza darle alcuna informazione sui singoli studenti.

Per esempio, supponi che il tuo [[edtech-platform|sistema di gestione dell'apprendimento]] segnali che uno studente non ha aperto il capitolo 4.

- **Che cosa è stato registrato?** Non c'è traccia dell'apertura, da parte dello studente, del link al capitolo 4 nel tuo corso.
- **Che cosa abbiamo concluso?** Lo studente non ha fatto la lettura.
- **Che cosa abbiamo fatto al riguardo?** Gli abbiamo tolto punti di partecipazione.

E se lo studente avesse scaricato l'intero libro di testo la prima settimana di lezione?

Il software potrebbe aver tenuto un registro perfettamente accurato. L'errore l'abbiamo aggiunto noi. L'IA può automatizzare anche gli ultimi due passaggi.

E supponi che lo studente *non* abbia fatto la lettura. Risponderesti diversamente se scoprissi che il link al capitolo 4 era rotto per tutti quelli che usavano un telefono?

## Che tipi di dati sugli studenti vengono a volte raccolti?

Ciò che uno strumento **osserva, inferisce, salva e condivide** possono essere quattro cose diverse. Questi esempi provengono da prodotti e progetti di ricerca diversi. Verifica quali funzioni usa davvero la tua istituzione.

| Dato | Che cosa potrebbe essere raccolto o inferito? | Che cosa potrebbe andare storto, e che cosa potresti fare diversamente? |
| --- | --- | --- |
| Attività del corso | Accessi, clic, tempo su una pagina, pause dei video, presenze e interventi nelle discussioni. | Lasciare una pagina aperta può sembrare ore di studio. Chiedi agli studenti di applicare un'idea della lettura. |
| Lavori ed esercitazioni degli studenti | Risposte, tentativi sbagliati, richieste di suggerimenti, bozze, revisioni, codice e feedback. | Contare ogni errore contro gli studenti dà loro un bell'incentivo a esercitarsi altrove. Di' loro quali tentativi contano e tieni la pratica separata dalla valutazione. |
| Conversazioni e file | Prompt, risposte, titoli delle chat, audio, trascrizioni, elaborati caricati, foto e documenti. | Uno studente può menzionare una disabilità, un problema familiare o le informazioni personali di qualcun altro. Lascia che lo studente condivida uno scambio scelto. Verifica chi può recuperare il resto. |
| Scrittura e attività al computer | Ritmo di digitazione, pause, testo incollato, modifiche, cambio di finestra e catture dello schermo. | Uno studente può comporre offline, usare la dettatura o passare a un riferimento approvato. Chiedi del lavoro prima di trarre conclusioni sulla paternità. |
| Informazioni su account, dispositivo e posizione | Indirizzi email, indirizzi IP, identificatori del dispositivo, cookie, orari di accesso e talvolta dati sulla posizione o registri del Wi-Fi del campus. | I registri raccolti per risolvere un problema di connessione possono essere combinati per tracciare gli spostamenti di una persona. Limita l'accesso ed escludi usi non pertinenti. |
| Ambiente d'esame | Registrazioni di webcam e microfono, scansioni della stanza, voci di sottofondo e altre persone che si trovano a casa. | Un coinquilino non si è mai iscritto al tuo corso. Considera un'opzione sorvegliata in campus o un modo diverso di dimostrare l'abilità. |
| Dati di identità e biometrici | Foto di documenti, riconoscimento facciale o una rappresentazione numerica di un volto o di una voce usata per riconoscere qualcuno. | Un confronto fallito potrebbe impedire a uno studente di accedere a un esame. Fornisci un altro modo per verificare l'identità rapidamente. Chiedi se il sistema conserva un dato biometrico riutilizzabile. |
| Attenzione ed emozioni | Sguardo, movimenti della testa, espressioni del viso, voce o scelta delle parole usati per stimare noia, ansia, attenzione o confusione. | Guardare in basso per risolvere un problema su carta può sembrare disattenzione. Chiedi agli studenti di mostrarti come hanno affrontato il problema. |
| Segnali fisiologici | Frequenza cardiaca, conduttanza cutanea o, in alcuni contesti di ricerca, attività elettrica del cervello registrata con [[seeing-cognitive-representations-eeg-reconstruction|EEG]]. | Un cambiamento nell'attivazione ha molte possibili spiegazioni. Chiediti quale decisione didattica giustifichi, in primo luogo, la raccolta di un segnale corporeo. |
| Registri e previsioni combinati | Voti, storico delle iscrizioni, note di tutorato e registri degli aiuti finanziari combinati con i dati di attività per prevedere l'abbandono o raccomandare un corso. | Una stima può seguire uno studente in un altro corso o influenzare la raccomandazione di un tutor. Mostra le prove, lascia che gli studenti le correggano e specifica quando la previsione scade. |

Che dire di razza, età, disabilità o lingua madre? Potresti avere buone ragioni per verificare se un sistema segnala un gruppo di studenti più spesso di un altro. Fornisci a chi è autorizzato a fare quell'analisi solo le informazioni di cui ha bisogno. Questo non significa che il software di tutoring debba conoscere lo stato di disabilità di uno studente per offrire un suggerimento.

Una fonte di dati sugli studenti facile da trascurare sei **tu**. Hai mai incollato l'email di uno studente, un suo intervento in una discussione o un compito in uno strumento di IA per aiutarti a rispondere?

Anche dopo aver tolto il nome, quanto è anonima l'email dell'unico studente del tuo gruppo clinico del martedì sera che ha saltato il turno della settimana scorsa? Potresti chiedere aiuto per spiegare la politica di recupero usando un esempio fittizio.

## Come potrei usare l'analisi dell'apprendimento per migliorare il mio insegnamento?

Supponi di chiedere alla tua classe quanto costerà un libro di testo da \$100 se il prezzo sale del 20% e poi scende del 20%.

Un buon numero risponde \$100.

Mi piacerebbe sapere perché. Ecco un prompt che potresti dare a un assistente IA senza dargli il registro dei voti.

> I miei studenti pensano che un aumento del 20% seguito da una diminuzione del 20% lasci invariato il prezzo. Suggerisci due possibili spiegazioni per la loro risposta e una domanda che mi aiuterebbe a distinguerle.

Per esempio, gli studenti pensano che le due percentuali si annullino automaticamente, o hanno difficoltà a calcolare la seconda percentuale?

Prova a chiedere: «Quanto fa il 20% di \$120?»

Ora fai spiegare agli studenti perché il prezzo è salito di \$20 e sceso di \$24, lasciandoti un libro da \$96. Una settimana dopo, prova una domanda simile su un aumento e una riduzione di stipendio.

Hai appena usato informazioni sui tuoi studenti per valutare l'efficacia del *tuo insegnamento*.

In uno studio sul [[lim-assignment-report-intelligent-tutoring-randomized-encouragement-2025|sistema di tutoring matematico ASSISTments]], i ricercatori hanno incoraggiato in modo casuale alcuni insegnanti a guardare un report dei compiti. Hanno trovato prove che guardare il report aiutava più studenti a completare il compito successivo. Non hanno trovato un miglioramento affidabile nella misura dell'apprendimento dello studio.

Se devi davvero contattare un singolo studente, quale messaggio preferiresti ricevere?

> Il nostro sistema di allerta precoce ti ha identificato come studente disimpegnato ad alto rischio di fallimento.

> Non vedo il tuo primo compito nel registro. Se l'hai consegnato, fammelo sapere così controllo che cosa è successo. Se hai difficoltà a iniziare, ti aiuterebbe affrontare insieme la prima domanda?

Per inciso: avevi bisogno dell'IA per inviare il secondo messaggio?

## E se il sistema di allerta precoce fosse accurato al 90%?

Supponi di aver valutato un sistema usando i registri del semestre scorso. Gli abbiamo dato solo informazioni che sarebbero state disponibili una settimana prima della scadenza di un compito. Su 100 studenti, 10 non hanno consegnato il compito.

Il sistema identifica correttamente il 90% degli studenti che non l'hanno consegnato e il 90% di quelli che l'hanno consegnato.

**Degli studenti segnalati, quanti avevano davvero mancato il compito?**

| Che cosa è successo | Segnalati | Non segnalati |
| --- | ---: | ---: |
| Non ha consegnato il compito | 9 | 1 |
| L'ha consegnato | 9 | 81 |

**Metà.** Nove dei 18 avvisi erano falsi allarmi. Il sistema ha anche mancato uno studente che avrebbe potuto trarre vantaggio da un po' di aiuto.

Ecco un altro modo per essere accurati al 90%. Prevedi che *tutti* consegneranno il compito.

Questi numeri sono inventati. Chiedi al tuo fornitore di riempire la stessa tabella con dati di corsi simili al tuo. Chiedi chi viene segnalato inutilmente e chi viene trascurato. In [[fairness-theatre-early-warning-systems-2026|un preprint basato su 168.550 registri di un college dell'Ontario]], i ricercatori hanno provato sei modi per rendere più equo un sistema di allerta precoce ricostruito. Alcuni cambiamenti hanno spostato gli errori da un gruppo all'altro. Nessuno ha risolto il problema in modo coerente.

Useresti quei 18 avvisi per inviare un promemoria? Per mettere un avvertimento nel fascicolo di tutorato di ogni studente? Per raccomandare un cambio di corso di laurea?

Per inciso: quanto costerebbe ricordare a tutti i 100 studenti che il compito è da consegnare?

Appena inizi a contattare gli studenti, c'è un'altra complicazione. Se uno studente consegna il compito *perché* l'hai contattato, era un falso allarme? Confronta il nuovo approccio con il tuo solito modo di contattare gli studenti. Scopri chi ha ricevuto un aiuto utile in tempo, chi ha completato il lavoro e che cosa ha imparato. Mantieni un modo per gli studenti di chiedere aiuto, segnalati o no.

## Non sarebbe utile sapere quando gli studenti sono confusi?

Certo. Mi piacerebbe anche sapere *di che cosa* sono confusi.

Supponi di guardare uno studente risolvere un problema di matematica. Lo studente aggrotta la fronte, distoglie lo sguardo e smette di scrivere. Il tutor con IA dovrebbe interrompere? Dare un suggerimento? Rendere il problema più facile?

E se lo studente fosse proprio sul punto di capirlo?

Un modo per scoprirlo è dare allo studente una scelta.

> Vorresti un suggerimento, un esempio simile o un po' più di tempo?

Puoi farlo senza accendere la webcam.

L'[[affective-computing|informatica affettiva]] include tentativi di inferire le emozioni da espressioni del viso, voce e comportamento. Il [[sensor-and-gaze-analytics|tracciamento oculare]] può stimare dove hai guardato. Che cosa servirebbe per stabilire [[student-engagement|se eri coinvolto]]?

[[tettegah-lived-affective-ethical-ai-2026|Sharon Tettegah]] solleva una domanda che vale la pena considerare. A quale modo di esprimere interesse, disagio o rispetto abbiamo insegnato al sistema a riconoscere? Quanto ti sentiresti a tuo agio se il tuo voto di partecipazione dipendesse dal fare la quantità attesa di contatto visivo?

E la telecamera stessa può cambiare ciò che stai cercando di osservare. In [[fernando-multi-agent-scaffolding-articulation-gap-2026|uno studio su 31 studenti che si esercitavano in colloqui tecnici]], circa un terzo ha riferito di sentirsi imbarazzato con la webcam che monitorava le sue reazioni.

Ci sono altre due domande che credo tendiamo a confondere.

- Ti fidi del tutor con IA per essere aiutato con l'inglese?
- Ti fidi che capisca come ti senti e riferisca quell'informazione al tuo docente?

In [[ironsi-emotional-data-privacy-ai-elt-2026|un sondaggio di Ironsi su 112 studenti del primo anno]] dopo una dimostrazione di 15 minuti, gli studenti hanno visto potenziali benefici ed espresso preoccupazioni sulla privacy emotiva. Maggiori preoccupazioni per la privacy andavano di pari passo con meno fiducia nelle interpretazioni del software. Era uno studio sulle percezioni degli studenti. Non ha verificato se il software riuscisse a dire come si sentiva qualcuno.

In [[huang-trust-emotions-agency-ai-language-2026|un altro sondaggio su 732 studenti di lingue]], una maggiore fiducia nel feedback dell'IA andava di pari passo con la sensazione di avere più controllo sul proprio apprendimento. Che cosa succederebbe a quella fiducia se aggiungessi il monitoraggio emotivo a uno strumento che gli studenti trovavano già utile?

## E se mi preoccupasse il rischio di imbrogli?

Supponi che il tuo servizio di [[remote-proctoring|proctoring online]] segnali che uno studente ha guardato fuori dallo schermo 14 volte durante un esame.

**Quante volte guarderebbe fuori dallo schermo uno studente onesto?**

Avevi permesso la carta per gli appunti? Dov'era la calcolatrice dello studente? Riusciva a leggere l'intera domanda senza scorrere? Hai provato a fare l'esame tu stesso nelle stesse condizioni?

Una [[harerimana-remote-proctoring-nursing-scoping-2026|rassegna sul proctoring remoto nell'istruzione infermieristica]] descrive l'insieme di dati che questi sistemi raccolgono. Verificare chi sta facendo un esame e registrare tutto ciò che accade nella sua camera da letto per due ore sono due decisioni distinte.

Tratterei una segnalazione del proctoring più o meno come un punteggio di un [[ai-detection|rilevatore di scrittura IA]]. Non userei né l'uno né l'altro come prova di cattiva condotta. Controlla le prove pertinenti, spiega la preoccupazione in privato e dai allo studente l'opportunità di rispondere prima di decidere. Offri un ricorso tempestivo a qualcuno che possa cambiare l'esito e correggere il fascicolo.

Se devi scoprire se gli studenti sanno interpretare un risultato di laboratorio, prova a darne uno leggermente diverso e chiedi che cosa, se c'è, cambierebbero nella loro interpretazione. È una domanda su [[assessment-validity|che cosa misura davvero la valutazione]].

## Non salviamo la chat. Che altro potrebbe scoprire qualcuno?

Supponi che il titolo della conversazione di uno studente sia «Come dico al mio docente che vivo in auto?»

Quanta parte della conversazione dovresti leggere?

In [[bekos-contextual-leakage-ai-chat-platforms-2026|un preprint del 2026 con un audit di 42 siti di chat IA]], i ricercatori hanno scoperto che 21 inviavano i titoli delle conversazioni a tracker di terze parti. Nove inviavano il testo effettivo dei prompt. Hanno testato un misto di siti generalisti e specialistici, compresi strumenti educativi, con il consenso al tracciamento accettato. La versione della tua istituzione potrebbe essere configurata diversamente. Chiedi al tuo personale IT di verificare con un account di prova.

E se l'azienda cancellasse la chat ma conservasse un riassunto, una stima della situazione finanziaria dello studente o un punteggio di rischio basato in parte su quella conversazione?

**Un'inferenza su uno studente è anch'essa un'informazione sullo studente.** Includila quando chiedi chi ha accesso, che cosa viene corretto e che cosa viene cancellato.

C'è una questione etica anche se ogni parola è accurata e l'informazione è conservata in modo sicuro. Uno studente potrebbe essere del tutto disposto a condividere quella conversazione con qualcuno che può aiutarlo a trovare un alloggio. Vorrebbe che fosse condivisa con il docente che decide chi ottiene un tirocinio competitivo?

## Non hanno acconsentito gli studenti?

Che cosa succede se cliccano «Non sono d'accordo»?

Se la risposta è che non possono completare il compito, che cosa hai scoperto sulla loro disponibilità a essere monitorati?

In [[karran-multi-stakeholder-responsible-ai-2025|uno studio che ha coinvolto 1.198 studenti, insegnanti e genitori]], i partecipanti hanno considerato quattro usi dell'IA, tra cui rispondere a domande, fare tutoring, valutare e offrire sostegno emotivo. Ciò che le persone trovavano accettabile variava a seconda dell'applicazione e di chi veniva interrogato. Diffiderei di un sondaggio d'istituto che si limitasse a chiedere se le persone erano favorevoli ad «usare l'IA nell'istruzione».

Dai agli studenti voce in capitolo su ciò che viene condiviso. In [[ko-hughes-vsd-student-centered-its-2026|un progetto di tutoring in un community college]], gli studenti volevano controllare ciò che i loro docenti potevano vedere. I docenti volevano informazioni sufficienti per aiutare. Un design che proverei è un pulsante **«Condividi questa domanda con il mio docente»**. Mostra agli studenti esattamente che cosa verrà inviato, lascia che lo modifichino e di' loro quando aspettarsi una risposta.

È anche un modo per incoraggiare la [[help-seeking|ricerca di aiuto]] e dare agli studenti un po' di [[agency|controllo sul proprio apprendimento]]. Se devo chiedermi se fare una domanda abbasserà il mio voto, potrei decidere di tenermela per me.

### Che cosa potrei dire ai miei studenti?

Ecco un esempio ipotetico per uno strumento di pratica facoltativo. Verifica ogni promessa, compresi i 30 giorni, prima di adattarlo alla tua classe.

> Puoi esercitarti tutte le volte che vuoi. Posso vedere quali domande hanno dato più difficoltà alla classe. Non posso vedere le tue conversazioni individuali a meno che tu non scelga di inviarmene una parte. I tuoi tentativi di pratica e le richieste di suggerimenti non contano per il voto.
>
> L'azienda che gestisce il tutor conserva le chat per 30 giorni per risolvere problemi. Il personale di assistenza può vederle. Lascia fuori nomi e dettagli personali. Puoi invece usare i problemi di pratica e le spiegazioni delle risposte nel corso, senza effetti sul tuo voto.
>
> Se hai bisogno di aiuto, pensi che un dato sia sbagliato o vuoi saperne di più su ciò che viene salvato, mandami un messaggio privato nel corso.

Se non riesci a riempire una parte di quella spiegazione, hai appena individuato una domanda da fare prima di assegnare lo strumento.

## Che cosa chiederei a chi sviluppa o acquista il software?

Chiederei loro di **seguire la domanda di uno studente fittizio dal momento in cui viene digitata a quello in cui viene cancellata**. Usa un account di prova. Apri la vista dello studente, quella del docente e quella dell'amministratore. Poi scopri che cosa possono vedere l'azienda e qualsiasi altra azienda che usa.

Il [[tettegah-beets-responsible-ai-2026|quadro BEETS proposto da Tettegah]] collega [[bias-mitigation|bias]], [[equity-in-ai-education|equità]], [[ethics|responsabilità etica]], [[trust|fiducia degli studenti]] e sicurezza. Ecco come lo applicherei a un tutor con IA che segnala gli studenti che chiedono aiuto ripetutamente.

| Questione | Che cosa chiederei |
| --- | --- |
| Bias | Fare la stessa domanda in una seconda lingua, usare la dettatura o impiegare più tempo a scrivere cambia la segnalazione? Testalo. |
| Equità | Chi ottiene un tutor di conseguenza? Chi viene spostato a lavori più facili? Che cosa succede agli studenti in difficoltà che non accedono mai? |
| Etica | Abbiamo incoraggiato gli studenti a chiedere aiuto. Abbiamo anche deciso di lasciare che una commissione di ammissione veda quanto spesso lo hanno chiesto? Chi potrebbe autorizzare quel cambiamento? |
| Fiducia | Gli studenti possono scoprire perché sono stati segnalati, dissentire e vedere che cosa è stato fatto al riguardo? Farebbero la domanda successiva? |
| Sicurezza | Un docente di un'altra sezione, un ex dipendente o qualcuno con un link inoltrato può vedere il fascicolo? Che cosa succede alle copie scaricate? |

**Se insegni o progetti corsi**, prova l'attività come studente. Spegni il monitoraggio non necessario. Assicurati che rifiutare una funzione facoltativa lasci agli studenti un modo comparabile di partecipare, con gli stessi crediti, scadenze e accesso all'aiuto. Preserva gli adattamenti individuali.

**Se sviluppi software educativo**, separa le informazioni necessarie per dare un suggerimento ora da quelle che vengono salvate su una persona. Quando possibile, elabora le informazioni sul dispositivo dello studente e scartale dopo l'uso. Controlla log, tracker di terze parti ed esportazioni alla ricerca di copie. Tieni il monitoraggio facoltativo spento per impostazione predefinita. Lascia che gli utenti rivedano ciò che il sistema ha inferito e chiedano una correzione. Verifica che cosa succede dopo una correzione. L'aggiornamento automatico di domani rimette l'etichetta errata al suo posto?

**Se amministri un programma o acquisti software**, specifica nel contratto chi può usare ogni tipo di dato, per quale scopo e per quanto tempo. Escludi la pubblicità e il riutilizzo non autorizzato per l'addestramento di modelli o la ricerca. Includi subappaltatori, notifica degli incidenti, backup, esportazioni e cancellazione alla fine del contratto. Chiedi a qualcuno di dimostrare la cancellazione. Metti in budget il tempo per il personale di rivedere gli avvisi e rispondere agli studenti.

**Se stai esaminando un avviso**, guarda il lavoro sottostante prima di leggere la raccomandazione dell'IA, quando possibile. La [[human-in-the-loop-ai|revisione umana]] non combina granché se chi rivede ha cinque secondi, un'icona rossa e nessuna autorità per dissentire.

### Che dire delle leggi e delle politiche istituzionali?

Controlla le [[regulation|norme che si applicano dove insegni]] con il personale della privacy, dell'[[accessibility|accessibilità digitale]] e legale della tua istituzione. Chiedi quali registri devono essere conservati, quali usi sono consentiti e quando studenti o [[parents-and-families|famiglie]] devono essere informati o devono dare il permesso. Tieni i registri obbligatori separati dal monitoraggio facoltativo. Se lavori con bambini, spiega loro la pratica in termini che capiscono, anche quando la decisione la prende un adulto.

Negli Stati Uniti, parti dalle risorse del Department of Education su [privacy degli studenti e tecnologia educativa](https://studentprivacy.ed.gov/privacy-and-education-technology) relative al FERPA e dalle [linee guida della Federal Trade Commission sulla privacy online dei bambini e le scuole secondo il COPPA](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions). Nell'Unione europea, l'[articolo 5(1)(f) dell'AI Act](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5) vieta di usare l'IA per inferire emozioni dai dati biometrici nelle istituzioni educative, con limitate eccezioni per motivi medici o di sicurezza.

La tua istituzione può anche decidere di escludere una pratica nella sua [[educational-policy-ai|politica sull'IA]] anche là dove è legalmente ammessa.

## Un'ultima domanda

Supponi che il numero di studenti che chiedono aiuto al tuo tutor con IA dimezzi la settimana dopo che hai detto loro che puoi leggere le loro conversazioni.

I tuoi studenti sono improvvisamente diventati più bravi nella materia?

Se stai valutando un nuovo sistema, chiedi in privato agli studenti anche che cosa hanno *smesso* di fare. Includi gli studenti che hanno smesso di usarlo. Concordate in anticipo chi può agire sulle risposte. Se il monitoraggio scoraggia gli studenti dall'esercitarsi, fare domande o ammettere di essere confusi, spegnilo mentre indaghi.

Includi gli studenti nelle decisioni su [[governance|che cosa succede ai loro dati]]. Come per l'orario di ricevimento, un buon punto di partenza è [[pedagogical-safety|rendere sicuro fare una domanda]].

## Dove andare dopo

- [[ai-bias-fairness-education|Come si manifestano i bias e l'ingiustizia dell'IA nell'istruzione, e cosa possiamo fare al riguardo?]]
- [[ai-anxiety-wellbeing|Come influisce l'IA sull'ansia e il benessere degli studenti, e cosa possiamo fare?]]
- [[should-we-use-ai-detectors|Dovremmo usare i rilevatori di IA?]]
- [[adopting-ai-options-and-issues|Quali opzioni e questioni considerare quando si adottano strumenti di IA?]]
- [[institutional-ai-policy|Come si scrive e si implementa una policy istituzionale sull'IA?]]
- [[checking-whether-educational-ai-works|Come sappiamo che un'IA educativa funziona correttamente e non solo che ottiene buoni punteggi?]]
- [[equity-ethics-pedagogical-safety-research|Come dovrebbe la ricerca sull'AI nell'educazione integrare equità, accessibilità, privacy, etica e sicurezza pedagogica?]]
