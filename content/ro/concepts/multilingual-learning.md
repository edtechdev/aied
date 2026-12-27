---
connected_resources: [mglearn]
title: Învățarea multilingvă
created: "2026-12-05T12:00:00-05:00"
updated: "2026-12-13T23:32:41-05:00"
translation_of: "concepts/multilingual-learning"
source_updated: "2026-12-13T10:20:00-05:00"
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
type: concept
technology: [llm]
ethics: [culturally-relevant-pedagogy, digital-divide, equity-in-ai-education, global-south, inclusive-learning, multilingual-learning]
discipline: [language learning]
confidence: medium
connected_concepts: [differential-effects-across-learner-groups, language-learning, llm, equity-in-ai-education, global-south, digital-divide, culturally-relevant-pedagogy, inclusive-learning, generative-ai]
connected_articles: [ai-scoring-language-bias-physics, bilingual-llm-lecture-companion-srl-2026, bush-quadrilingual-code-switching-conversational-ai-2026, genai-chatbots-language-learning-affordances-review-2026, iks-instruct-dataset-indian-knowledge, kutti-ai-voice-first-learning-companion, llm-comparative-judgment-writing-screening-2026, llm-cultural-relevance-k12, multilingual-adaptive-learning-nigeria-2026, scaffolding-critical-engagement-genai-minority-students, structural-silence-underrepresented-language-ai-2026, wang-lote-teachers-generative-ai-engagement-2026, xiao-k12-teachers-genai-cultural-distance-2026, broughton-ai-coaching-teacher-efficacy-multilingual-2026, bakken-writing-communities-driven-cross-linguistic-2026, paul-theory-practice-human-synergy-ethical-2026, wan-digital-scaffolding-minority-language-learners-2026, cantero-sandoval-bakhtinian-framework-multilingual-writing-2026]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

> Învățarea multilingvă în IA în educație privește modul în care [[ai-technologies|tehnologiile]] educaționale și sistemele bazate pe LLM sprijină învățăceii de-a lungul mai multor limbi, dialecte și contexte lingvistice cu resurse reduse — și riscurile excluderii lingvistice atunci când sistemele de IA sunt construite în primul rând pentru limbile dominante.

## Întrebări de reflecție

- Majoritatea modelelor de IA sunt antrenate în primul rând pe limbi cu resurse bogate, precum engleza. Dacă gândești, înveți sau ești evaluat într-o altă limbă, cum te-ar putea dezavantaja sistematic acest lucru — chiar dacă instrumentul pare să „funcționeze” în engleză?
- Ce presupune o echitate autentică dincolo de simpla traducere a conținutului de IA într-o altă limbă?
- Evaluarea automată poate manifesta părtinire lingvistică, penalizând vorbitorii non-nativi chiar și pentru același raționament. Dacă ai implementa notarea automată cu IA, ce ai verifica pentru a te asigura că este echitabilă între limbi, nu doar corectă într-una singură?
- Limbile cu resurse reduse pot fi deservite prin [[llm-training-and-fine-tuning|ajustare fină]] a modelelor pe corpusuri curatoriate, chiar și în condiții practice de hardware. Ce compromisuri ai anticipa între eficiență și fidelitatea cu care modelul tratează o limbă cu resurse reduse?
- IA multilingvă trebuie să depășească traducerea pentru a reflecta pedagogia relevantă cultural — conținut adecvat din punct de vedere lingvistic *și* contextual. Cum ar putea un conținut perfect tradus să îl dezavantajeze totuși pe învățăcel dacă ignoră contextul și cultura locală?

## Introducere

Învățarea multilingvă privește educația învățăceilor care studiază sau gândesc în alte limbi decât cele dominante și constituie o dimensiune centrală de echitate a IA în educație: [[generative-ai|IA generativă]] este antrenată și ajustată în mod covârșitor pe limbi cu resurse bogate, ceea ce îi poate dezavantaja sistematic pe toți ceilalți. Tema cuprinde munca tehnică (adaptarea modelelor la limbi cu resurse reduse și la corpusuri dialectale, [[rag|regăsirea]] în limbi non-dominante), preocupările pedagogice ([[culturally-relevant-pedagogy|instruirea ancorată local]]) și echitatea structurală (cine are acces la IA educațională utilă) — ceea ce o face inseparabilă de [[digital-divide|decalajul digital]] și de [[equity-in-ai-education|echitate]].

## Privire de ansamblu

Învățarea multilingvă este o dimensiune centrală de echitate a [[ai-education|IA în educație]]. IA generativă și [[llm|LLM-urile]] sunt antrenate și ajustate în mod covârșitor pe limbi cu resurse bogate, ceea ce îi poate dezavantaja sistematic pe învățăceii care studiază sau gândesc în alte limbi. Tema cuprinde provocări tehnice (adaptarea modelelor la limbi cu resurse reduse, corpusuri dialectale, [[rag|RAG]] în limbi non-dominante), preocupări [[pedagogy|pedagogice]] (instruire relevantă cultural și ancorată local) și echitate structurală (cine ajunge să aibă acces la IA educațională utilă).

## Abordări tehnice

- **Ajustare fină pentru limbi cu resurse reduse:** Nwogo et al. (2026) [[multilingual-adaptive-learning-nigeria-2026|au ajustat fin un LLM antrenat pentru instrucțiuni pe un corpus curatoriat de pidgin nigerian]] în cadrul unei platforme de [[adaptive-learning|învățare adaptivă]] și au analizat sistematic compromisurile cuantizării (4/5/8 biți) între fidelitatea semantică și eficiența computațională — arătând că limbile cu resurse reduse pot fi deservite în condiții practice de hardware. A se vedea și [[bilingual-llm-lecture-companion-srl-2026|asistentul de curs bilingv bazat pe LLM]] pentru [[self-regulated-learning|învățarea autoreglată]].
- **Echitatea corpusurilor și a datelor:** construirea de corpusuri curatoriate (de exemplu, pidgin nigerian, sisteme de cunoaștere indiene prin [[iks-instruct-dataset-indian-knowledge|IKS-Instruct]]) este o strategie recurentă pentru a permite modelului să producă rezultate în limbile învățăceilor.
- **[[speech-and-voice-technologies|Interfețele vocal-first]] și contextele orale:** [[kutti-ai-voice-first-learning-companion|asistenții vocal-first]] și [[structural-silence-underrepresented-language-ai-2026|analizele tăcerii structurale]] abordează contexte în care IA bazată pe text eșuează pentru vorbitorii limbilor subreprezentate.

## Echitate și pedagogie

IA multilingvă trebuie să depășească traducerea pentru a reflecta [[culturally-relevant-pedagogy|pedagogia relevantă cultural]] — generând conținut adecvat lingvistic și contextual. Studiile despre [[llm-cultural-relevance-k12|relevanța culturală a LLM în învățământul preuniversitar]] și despre [[scaffolding-critical-engagement-genai-minority-students|implicarea critică cu GenAI în rândul studenților din minorități]] arată că alinierea lingvistică și culturală determină dacă studenții beneficiază cu adevărat. Dacă nu este abordată, părtinirea monolingvă din IA adâncește [[digital-divide|decalajul digital]] și subminează [[equity-in-ai-education|echitatea]] în întregul [[global-south|Sud global]].

Un audit al principiilor privind IA din educație ale 28 de universități australiene a constatat că niciuna dintre cele 28 nu abordează studenții din medii non-anglofone. Singurele mențiuni ale limbii au fost o utilizare permisă la Edith Cowan și o interdicție privind traducerea automată la Bond, ceea ce lasă întrebarea la latitudinea cursurilor individuale, nu a principiului instituțional ([[gu-cultural-sensitivity-ai-principles-2026|Gu, 2026]]).

Translanguaging este o posibilitate pe care [[conversational-ai|chatboturile]] generative o adaugă și de care instrumentele lingvistice anterioare duceau lipsă. Într-o [[meta-analysis-systematic-review|revizuire sistematică]] a 24 de studii, învățăceii au cerut expresii contextualizate și explicații în propria limbă ca punte către limba-țintă — o utilizare pe care autorii revizuirii o clasifică drept o sub-posibilitate cu adevărat nouă, nu una reambalată ([[genai-chatbots-language-learning-affordances-review-2026|Lopez & Arabadzhy (2026)]]).

Costul lingvistic al familiarizării cu instrumentul este măsurabil: [[zangari-student-created-ai-agents-codesigned-instruction-2026|Zangari et al. (2026)]] au constatat că vorbitorii de engleză ca limbă străină au petrecut semnificativ mai mult timp pe un tutorial structurat de construire a unui agent decât vorbitorii nativi, în timp ce sarcina deschisă de design nu a arătat nicio diferență.

Engleza domină chiar și acolo unde patru limbi sunt în uz zilnic. Dintre cei 42 de studenți din Curaçao și Aruba, două treimi au numit engleza drept limba preferată pentru IA, iar doar sesiunile cu GPT au înclinat spre papiamentu pe măsură ce conversația devenea locală ([[bush-quadrilingual-code-switching-conversational-ai-2026|Bush et al. (2026)]]).

**Limbile nesprijinite sunt un zid structural, nu o problemă de promptare.** În interviuri cu 30 de profesori K-12 din Africa de Sud, Taiwan și Statele Unite, opt nu au putut obține rezultate utilizabile în Sepedi, Sesotho sau Afrikaans, iar o profesoară din Taiwan nu a putut obține niciuna dintre două limbi locale ([[xiao-k12-teachers-genai-cultural-distance-2026|Xiao et al. (2026)]]). Autorii numesc decalajul dintre repertoriul cultural implicit al unui model și cerințele unei săli de clasă **distanță culturală** și îl gradează după efortul pe care îl depune un profesor și după dacă acel efort produce un rezultat utilizabil. Editările minore marchează o distanță mică, re-promptarea susținută o distanță medie, iar limbile lipsă, cunoașterea nedigitalizată și filtrele de conținut o distanță mare, pe care niciun efort de profesor nu o închide. Distanța se atașează de o sarcină, nu de un instrument sau de o cultură, așa că același profesor s-a aflat la mai multe niveluri.

## Părtinirea în evaluare

Preocupările multilingve afectează și [[automated-assessment|evaluarea automată]]: [[ai-scoring-language-bias-physics|notarea automată cu IA poate manifesta părtinire lingvistică]] (de exemplu, în [[physics-education|fizică]]), penalizând vorbitorii non-nativi. Asigurarea echității instrumentelor de evaluare între limbi face parte din [[assessment-validity|validitatea evaluării]].

Judecata comparativă bazată pe LLM este un caz în care părtinirea a urmat referința umană, nu modelul: scorurile pentru textele informative din clasele 3–6 au convergit cu [[rubrics|rubricile]] cercetătorilor (r = .59–.73) și au arătat modele de părtinire predictivă pentru învățăceii multilingvi similare celor din notarea umană, fără dovezi că o capacitate mai mare a modelului sau un cost mai ridicat ar fi îmbunătățit validitatea ([[llm-comparative-judgment-writing-screening-2026|Mercer & Reed (2026)]]).

## Implicații pentru instructorii din contexte multilingve

- **Extinde IA la limbile învățăceilor, nu doar la engleză.** Ajustează fin sau configurează modelele pentru limbi cu resurse reduse și non-dominante ([[multilingual-adaptive-learning-nigeria-2026|platforma în pidgin nigerian]]) în loc să impui instrumente doar în engleză; asociază IA cu [[rag|RAG]] și cu corpusuri locale acolo unde este posibil.
- **Protejează evaluarea împotriva părtinirii lingvistice.** [[ai-scoring-language-bias-physics|Notarea automată cu IA]] îi poate penaliza pe vorbitorii non-nativi — folosește o evaluare conștientă de limbă sau moderată de oameni pentru a proteja [[assessment-validity|validitatea evaluării]] și [[equity-in-ai-education|echitatea]].
- **Reflectă cultura și contextul, nu doar traducerea.** IA multilingvă trebuie să depășească traducerea către [[culturally-relevant-pedagogy|pedagogia relevantă cultural]] — generează conținut adecvat lingvistic și contextual ([[llm-cultural-relevance-k12|relevanța culturală în învățământul preuniversitar]]).
- **Asociază IA cu structuri de sprijin multilingv.** Folosește modurile vocal-first și orale ([[kutti-ai-voice-first-learning-companion|asistenți vocal-first]]) acolo unde IA bazată pe text eșuează și sprijină [[self-regulated-learning|autoreglarea]] în contexte bilingve ([[bilingual-llm-lecture-companion-srl-2026|asistentul de curs bilingv]]).
- **Urmărește decalajul digital.** Părtinirea monolingvă din IA adâncește [[digital-divide|decalajul digital]] și subminează accesul în tot [[global-south|Sudul global]] — planifică infrastructură și acces echitabile, alături de alegerea instrumentelor.

- **Munca de adaptare cade pe umerii profesorului.** [[wang-lote-teachers-generative-ai-engagement-2026|Wang, Ding & Liu (2026)]] au constatat că profesorii universitari de limbi străine adaptează prompturile, corectează limba modelului, recontextualizează cultural conținutul și schimbă instrumentele ca pe ceva firesc. Munca este impusă de ierarhia lingvistică, nu de o competență digitală slabă, și rămâne invizibilă în statisticile de adoptare care numără doar dacă instrumentul a fost folosit.

## Idei greșite frecvente

- **„Limba-țintă ar trebui să domine din prima zi.”** Într-o **revizuire sistematică a 24 de studii**, învățăceii au cerut **expresii contextualizate și explicații în propria limbă ca punte către limba-țintă** — o utilizare pe care autorii o clasifică drept o sub-posibilitate cu adevărat nouă, nu drept un ocol. Sprijinul în limba maternă a funcționat ca [[scaffolding|sprijin de tip schelă]], nu ca evitare.
- **„Evaluarea lingvistică automată este părtinitoare față de scriitorii multilingvi.”** Aici părtinirea a urmat **referința umană, nu modelul**: judecata comparativă bazată pe LLM pentru **textele informative din clasele 3-6 a convergit cu rubricile cercetătorilor (r = .59-.73)** și a arătat același model ca evaluatorii umani. Aceasta nu este o dovadă a echității în termeni absoluți — este dovada că modelul nu a introdus o distorsiune nouă peste cea existentă.
- **„Rezultatul de calitate traductivă este partea utilă.”** Utilizarea ca punte este explicativă și situată, nu substitutivă. Un instrument care înlocuiește producția proprie a învățăcelului elimină exersarea pe care puntea ar fi trebuit să o faciliteze.
