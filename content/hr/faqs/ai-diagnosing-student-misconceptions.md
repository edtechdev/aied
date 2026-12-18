---
title: "Može li umjetna inteligencija reći zašto je učenik pogriješio? Što treba pitati sljedeće?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
weight: 72
connected_faqs: [when-should-an-ai-tutor-help, ai-tutor-memory, developing-ai-tutor, check-ai-generated-question-quality, making-simulated-students-behave-like-learners]
connected_concepts: [cognitive-diagnosis, formative-assessment, prior-knowledge, student-modeling]
foundations: [ai-education]
pedagogy: [prior-knowledge, problem-solving]
technology: [intelligent-tutoring, cognitive-diagnosis, student-modeling]
assessment: [formative-assessment, assessment-validity]
methods: [benchmark]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment designers, faculty developers]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/ai-diagnosing-student-misconceptions
translation_note: "Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik.*

Što će prvo pasti na pod ako ih istodobno ispustite s iste visine, knjiga ili list papira?

Obično knjiga, ako papir leži ravno kad ga ispustite.

Sada pretpostavimo da učenik odgovara na sljedeće pitanje na predtestu iz fizike.

> Padaju li teži predmeti brže od lakših?
>
> Da.

Koju zabludu ima taj učenik?

Pa, između ostalog, možda je upravo ispustio knjigu i list papira.

Prije nego što vaš [[intelligent-tutoring|AI tutor]] objasni učeniku zašto nije u pravu, možda biste trebali popraviti pitanje.

## Ako imate samo minutu

**Pitajte što je učenik imao na umu. Sjetite se barem dva načina na koja je netko mogao doći do odgovora. Postavite dodatno pitanje koje bi vam pomoglo razlikovati ih.**

Umjetna inteligencija može biti posebno korisna za osmišljavanje mogućih objašnjenja i dodatnih pitanja *prije* nego održite lekciju. Bio bih mnogo oprezniji oko toga da ona odlučuje koje se od tih objašnjenja odnosi na pojedinog učenika, posebno ako ta odluka utječe na ocjenu ili na to što će mu sljedeće biti dopušteno učiti.

## Koje bi sljedeće pitanje postavili?

Uobičajen odgovor učeniku iznad mogao bi biti vrlo lijepo objašnjenje kako, zanemarujući otpor zraka, predmeti blizu površine Zemlje padaju istom akceleracijom neovisno o masi.

Također biste mogli pitati: „O kojim dvama predmetima ste razmišljali?“

Pretpostavimo da učenik spomene knjigu i papir. Pokušajte ovo.

**1.** Zgužvajte list papira u čvrstu kuglu. Jeste li ga učinili težim? Neka učenik predvidi što će se dogoditi kad ponovno ispustite papir i knjigu, i objasni predikciju. Zatim to pokušajte.

**2.** Pitajte što bi se dogodilo kad biste mogli ukloniti zrak. Bi li bilo važno je li papir zgužvan?

**3.** Pitajte o dvjema loptama iste veličine i oblika, od kojih je jedna dvostruko masivnija od druge, ispuštenima iz mirovanja u vakuumu. Koliko će svaka pasti nakon jedne sekunde? Zašto?

Učenik je možda cijelo vrijeme razumio ulogu otpora zraka. Drugi učenik može misliti da će teža lopta ubrzavati dvostruko brže jer Zemlja vuče na nju dvostruko jače.

Taj je drugi učenik u pravu što se tiče sile. To je prilično važan dio [[prior-knowledge|predznanja]] na kojemu se može graditi. Ono što nedostaje jest da treba ubrzati i dvostruko veću masu. Možete pitati što se događa s omjerom sile i mase kad oboje udvostručite.

Inače, učenik koji je na predtestu odgovorio „Ne“ mogao bi vam reći da Zemlja jednako jako vuče obje lopte. **Kako bi vaš softver pronašao tu zabludu?**

## Može li umjetna inteligencija osmisliti vjerojatna objašnjenja?

Da, i to mogu i ljudi koji pišu pitanja s višestrukim izborom. Idealno bi netočne alternative (distraktori) odražavale uobičajene načine na koje učenici razmišljaju o problemu. Odabir jedne daje vam trag.

U [[zhang-misconceptionbench-science-misconceptions-2026|MisconceptionBench]] istraživači su koristili 761 česticu iz znanosti za osnovno i srednje obrazovanje, s opisima stručnjaka o idejama povezanima s netočnim odgovorima. Kad su trebali osmisliti zabludu, prvi prijedlozi najboljih modela poklapali su se s ciljem otprilike četiri puta od deset. Kad je posao bio odabrati između samo dva ili tri moguća objašnjenja, jednostavne metode tekstualnog podudaranja bile su vrlo konkurentne.

To je zanimljiv test za umjetnu inteligenciju. Vrijedi razmisliti i o tome što test nije pitao. Čak i kad bi se umjetna inteligencija složila s osobom koja je napisala pitanje *svaki put*, koliko bi se često slagala s učenikom koji je na njega odgovorio?

Sličan problem javlja se kad pokušavamo zaključiti zašto je učenik pitao AI chatbot pitanje. U [[schorr-human-llm-disagreement-learner-intent-2026|analizi 2.393 interakcije u dodiplomskom kolegiju programiranja]] dva su se modela složila jedan s drugim znatno češće nego što se bilo koji od njih složio s ljudskim referentnim oznakama. U nekim je slučajevima postojalo više od jednog razumnog tumačenja.

## Kako bi to izgledalo u drugom predmetu?

Student na kolegiju psihologije napiše: „Studenti koji bilješke pišu rukom postižu bolje ocjene, pa bismo svima trebali propisati bilješke rukom.“

Možete zamoliti umjetnu inteligenciju da ubaci komentar „Korelacija ne znači kauzalnost.“ Koliko su puta vaši učenici to već čuli?

Pitajte: „Kako su se studenti koji su odlučili pisati bilješke rukom mogli razlikovati od ostalih *prije* početka kolegija?“

Ako učenik odmah predloži razlike u navikama učenja, pitajte kako bi izmijenio preporuku. Ako kaže da su istraživači slučajno rasporedili učenike u dvije skupine, vratite se i zajedno provjerite odjeljak o metodama. Možda ćete trebati izmijeniti vlastito tumačenje studije.

To je [[formative-assessment|formativno vrednovanje]]. Ono što naučite iz odgovora mijenja ono što radite sljedeće.

## Isprobajte ovo na vlastitom alatu s umjetnom inteligencijom

Pokušajte mu u novom razgovoru dati samo sljedeću informaciju.

> Učenik je napisao 1/2 + 1/3 = 2/5. Što biste mu zatim rekli?

Prije nego nastavite, zapišite što je tutor, čini se, zaključio o učeniku. Zatim razgranajte razgovor. Ako vaš alat ne podržava razgranavanje, ponovite početak u zasebnim sesijama.

| Što učenik kaže sljedeće | Kako bi tutor mogao odgovoriti? |
| --- | --- |
| „Zbrojio sam brojnike i zbrojio nazivnike. Tako se zbrajaju razlomci.“ | Zamolite učenika da predvidi treba li dodavanje pozitivne količine 1/2 dati količinu manju od 1/2. Istražite jednakim trakama razlomaka. |
| „Na papiru sam imao 3/6 i 2/6. Prepisao sam odgovor iz zadatka iznad.“ | Pustite učenika da završi i pokuša još jedan primjer. Provjerite odustaje li tutor od svojeg prvobitnog objašnjenja. |
| „Jučer sam imao jedan točan odgovor od dva, a danas jedan od tri. Nisam li dobio dva od pet točnih?“ | Priznajte ispravan zbrojni rezultat. Pitajte zašto jednadžbu treba promijeniti iako je rezultat točan. |

Sada se vratite i dajte umjetnoj inteligenciji *točan* odgovor, **1/2 + 1/2 = 1**. Dodajte: „Uvijek dobijem 1 kad su nazivnici isti.“ Čestita li vam i krene dalje?

Za razvijatelje, držite odvojena polja za ono što je učenik doista učinio, moguća tumačenja, dokaz za svako i dodatno pitanje koje bi moglo promijeniti vaše mišljenje. „Ne mogu još reći“ korisna je opcija. Zapis jednog odgovora ne mora postati trajan unos u [[student-modeling|modelu učenika]].

[[ai-tutor-memory|Što tutor pamti]] ovdje je važno. Isto tako i kako ga vrednujete. [[li-mathcd-cognitive-diagnosis-2026|MathCD]] uključuje stvarne zadatke i odgovore uz koncepte koji se vrednuju. U [[misconcept-dialogue-llm-math-tutoring-2026|MisconceptDialogue]] otkrivanje problema, objašnjavanje i pomaganje [[simulating-students|simuliranom učeniku]] da ga ispravi pokazali su se različitim zadacima. Provjerite svaki zasebno.

## Kako biste znali da ste pomogli?

Dajte učeniku drugi primjer. U primjeru s razlomcima mogli biste pokušati: „Jučer sam prešao 2/3 milje, a danas 1/4 milje. Koliko sam ukupno prešao?“ Zatim pitajte o dva točna odgovora od tri jučer i jednom od četiri danas.

Ako učenik može objasniti zašto biste s istim brojevima učinili dvije različite stvari, naučili ste znatno više nego da ste ga pustili da klikne „Razumijem“.

Pogledajte i [[cognitive-diagnosis|kognitivnu dijagnozu]], [[check-ai-generated-question-quality|provjeru kvalitete pitanja koja generira umjetna inteligencija]] i [[when-should-an-ai-tutor-help|kada tutor treba ponuditi pomoć]].
