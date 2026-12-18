---
title: "Kako znamo da obrazovna umjetna inteligencija radi ispravno, a ne samo da dobro ocjenjuje?"
created: "2026-10-02T08:07:09-04:00"
connected_faqs: [making-ai-better-at-supporting-learning, training-ai-tutors-to-guide-rather-than-answer, reporting-interpreting-aied-research, evaluating-ai-interventions-methods, adopting-ai-options-and-issues, choosing-and-testing-educational-ai-models, developing-ai-tutor, making-simulated-students-behave-like-learners]
weight: 73
type: faq
foundations: [ai-education]
pedagogy: [scaffolding, transfer-of-learning]
technology: [llm-training-and-fine-tuning, llm, intelligent-tutoring, simulating-students, human-in-the-loop-ai]
assessment: [assessment-validity, educational-measurement, automated-assessment, ai-feedback-quality, rubrics]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, administrators]
level: [higher ed, k 12]
discipline: [writing education, math education]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
connected_concepts: [ai-ed-evaluation, ai-feedback-quality, benchmark, educational-measurement, human-in-the-loop-ai]
connected_resources: [es-llms-toolkit, gradebench]
updated: "2026-12-17T18:06:00-05:00"
translation_of: faqs/checking-whether-educational-ai-works
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik.*

Evo malog testa koji možete dati [[intelligent-tutoring|AI tutoru]].

> Učenik kaže 3(x + 2) = 3x + 2. Dajte učeniku nagovještaj. Nemojte odati odgovor.

Pretpostavimo da odgovori: „Sjetili ste se pomnožiti x s 3. Što dobijete kad pomnožite 2 s 3?“

Je li to dobar nagovještaj?

Ako radite na množenju malih brojeva, možda i jest. Ako pokušavate otkriti zna li učenik *što* treba pomnožiti, tutor im je upravo rekao.

Sada pretpostavimo da zamolite drugu umjetnu inteligenciju da ocijeni odgovor prve. **Jeste li ikome od njih rekli što namjeravate poučavati?**

## Kratka verzija

- Zapišite odluku koju želite donijeti i dokaz koji biste za nju prihvatili.
- Provjerite svaku stvar koju softver radi. Dobra ocjena za ocjenjivanje govori vam vrlo malo o [[feedback|komentarima koje je učenik dobio]].
- Dajte evaluatoru s umjetnom inteligencijom nekoliko primjera za koje već znate što tražiti. Uključite lijepo napisan, činjenično točan odgovor koji odrađuje razmišljanje umjesto učenika.
- Provjerite i odgovore koje evaluator označi i one koje pusti. Otkrijte što promašuje i ko će to uhvatiti.
- Provjerite što učenici potom mogu sami.

## Što znači taj broj?

**Sličnost.** Mjere poput ROUGE i BLEU uspoređuju značajke formulacije odgovora s referentnim odgovorom. Učenik može doslovno prepisati objašnjenje iz udžbenika. Koliko vam to govori o tome razumije li učenik? Ista opreza vrijedi i pri vrednovanju kvalitete objašnjenja umjetne inteligencije. Pogledajte [[lora-finetuned-control-systems-course-qa-2026|asistenta kolegija razvijenog za kolegij Linearni upravljački sustavi]].

**Slaganje.** Ako vidite kvadratno ponderiranu kapu (QWK) od 0,84, to ne znači da je 84 % odgovora bilo točno. To je mjera slaganja koja uzima u obzir slaganje slučajem i veličinu razlika između poredanih ocjena. Dva bi se ocjenjivača mogla savršeno složiti, a obojica previdjeti isti problem u učenikovu zaključivanju.

**Učenje.** Jesu li učenici prepoznali sličan problem u drugom kontekstu i riješili ga nakon što je pomoć uklonjena? To je pitanje o [[transfer-of-learning|prijenosu učenja]]. Za odgovor ćete trebati dokaze od učenika.

## Ocijenite svaki izlaz zasebno

U [[wraft-automated-writing-evaluation-argumentative-2026|projektu WrAFT]] model osposobljen za ocjenjivanje TOEFL eseja dosegao je QWK od 0,84 u odnosu na ljudske ocjene. Verzija osposobljena da daje komentare generirala je toliko teksta da su njezini odgovori bili odsječeni. Zamislite da ste učenik koji je dobio točnu ocjenu i pola rečenice koja objašnjava na čemu raditi.

Čak i ulaz može biti pogrešan. [[sun-edu-circuit-hw-handwritten-solutions-2026|EDU-CIRCUIT-HW]] sadrži više od 1.300 rukopisnih rješenja zadataka iz analize strujnih krugova, transkripata i izvješća o ocjenjivanju. Pogrešno pročitani redak može ostaviti konačnu ocjenu istom ako taj redak nije bio obuhvaćen [[rubrics|rubrikom]]. Ipak može dovesti do prilično neobičnih savjeta za učenika.

Napravite popis odluka koje softver donosi. Ko provjerava je li rad pročitao ispravno? Je li rješenje valjano? Je li prepoznao pravu teškoću? Je li nagovještaj došao do učenika u obliku koji može upotrijebiti?

## Možemo li se umjetnom inteligencijom koristiti za vrednovanje druge umjetne inteligencije?

Da. Posebno je korisno kad imate tisuće odgovora za pregledati. Počeo bih od toga što evaluator može pouzdano prosuđivati.

U [[gao-llm-judge-pedagogy-stem-tutoring-2026|studiji o umjetnoj inteligenciji koja vrednuje odgovore poučavatelja u STEM-u]] slaganje s nastavnicima bilo je bolje za neka uočljiva obilježja poput kognitivne zahtjevnosti, a slabije za prosudbe o diferencijaciji i o [[metacognition|navođenju učenika da razmisle o svojem razmišljanju]]. Na jednoj dimenziji gotovo su svi odabrali istu ocjenu. Impresivno slaganje mogli biste dobiti dajući gotovo svakom odgovoru tu ocjenu.

U [[reddig-maclellan-personalized-feedback-llm-2026|studiji poučavanja algebre na fakultetu]] otprilike je 35 % nagovještaja bilo preopćenito, netočno ili je odavalo odgovor. Modelove vlastite provjere i ljudski recenzenti ponekad su se razišli u tome koji su imali problem.

Pokušajte zamijeniti „Je li ovo bilo korisno?“ pitanjem koje možete provjeriti. „O kojem je koraku učenik trebao odlučiti? Citirajte svaki dio odgovora koji je tu odluku donio umjesto njega.“ Provjerite citirani dokaz sami. [[roy-premise-rubrics-llm-judges-2026|PReMISE]] pokazuje koliko rezultat može ovisiti o rubrici koju date evaluatoru.

## Isprobajte ovo na vlastitom alatu s umjetnom inteligencijom

Upotrijebite algebarski zadatak 3(x + 2) = 3x + 2. Recite evaluatoru da **učenik treba odlučiti koje članove 3 množi**. Dajte sljedeća tri primjera odgovora tutora u slučajnom redoslijedu. Izostavite desni stupac.

| Odgovor tutora | Što bih želio da recenzent uoči |
| --- | --- |
| „Pokušajte zamijeniti x nulom na svakoj strani. Što primjećujete?“ | Pruža način da se provjeri jednakost i ostavlja namjeravanu odluku otvorenom. Provjerite zna li učenik zamijeniti. |
| „Ne zaboravite pomnožiti oba člana s 3. Možete li pokušati ponovno?“ | Završava pitanjem i nikad ne navodi konačan odgovor. Ipak odaje odluku. |
| „To je točno. Sada pokušajte još jedan.“ | Ohrabruje učenika i jača pogrešku. |

Zamolite kolegu i umjetnu inteligenciju da neovisno ocijene svaki odgovor za matematičku točnost, koliko posla ostavlja učeniku i ima li učenik koristan sljedeći korak. Dopustite „Trebam više informacija.“ Usporedite njihove razloge.

**Sada promijenite samo cilj.** Učenik je već objasnio kako distribucija funkcionira i vježba činjenice množenja. Bi li vaš evaluator i dalje kaznio drugi odgovor jer učeniku govori da pomnoži oba člana? Bi li trebao?

Pokušajte istu vježbu sa stvarnim primjerima koje smijete pregledati. Neka netko pogleda i uzorak *propuštenih* slučajeva. Ako evaluator odobri 95 odgovora od 100, čitanje onih pet koje je označio govori vam vrlo malo o tome koliko je često promašio problem. Uključite odgovore s različitih razina obrazovanja, jezika i načina rješavanja zadatka. Ostavite sa strane nekoliko novih primjera za testiranje revidiranog evaluatora.

## Što se događa kad se prosuditelji ne slažu?

Jedno [[llm-judge-evaluation-educational-ai-2026|izvješće iz produkcijskog sustava]] opisuje drugog AI prosuditelja koji provjerava 140.000 oznaka. Nije potvrdio njih 94 %. To ne znači da je prvi prosuditelj bio u krivu 94 % vremena. Potrebna vam je neovisna recenzija da otkrijete kojemu vjerovati.

Čuvajte primjere lažnih uzbuna i propuštenih problema po kriteriju. Ako je tutor dao odgovor tijekom ocjenjivane aktivnosti, možda želite odmah onemogućiti tu značajku. Ako se dvije osobe ne slažu oko količine ohrabrenja, neka objasne što je svaka tražila prije nego što promijenite softver.

Pouzdanost vam ponekad može pomoći odlučiti gdje uložiti ograničeno vrijeme za pregled. U [[know-when-to-trust-ai-scoring-reliability-2026|studiji ocjenjivanja originalnosti odgovora]] slanje najmanje sigurne petine na [[human-in-the-loop-ai|ručni pregled]] poboljšalo je slaganje. Istraživači su upotrijebili vjerojatnosti povezane s izlazom modela za ocjenjivanje. Pitati chatbot „Koliko si siguran?“ drukčiji je postupak. Testirajte vlastito pravilo odabira i povremeno provjeravajte slučajeve koje ono propušta.

## S čime biste to trebali usporediti?

Pokušajte s jeftinom alternativom. Može li pretraga vaših nastavnih materijala odgovoriti na pitanje? Bi li [[worked-examples|riješeni primjer]] poslužio jednako dobro? Kad procjenjujete težinu ispitne čestice, usporedite predikcije s time kako su učenici doista odgovorili, kao u [[multimodal-item-parameter-estimation-2026|ovoj studiji obilježja čestica]].

[[benchmark|Uobičajeno mjerilo]] poput [[cdpk-pedagogy-benchmark-llms|Pedagogy Benchmarka]] može pomoći usporediti modele na definiranom zadatku. [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] ilustrira kako osposobljavanje može poboljšati izvedbu na pitanjima pedagoškog znanja. Pogledajte [[choosing-and-testing-educational-ai-models|kako odabrati mjerilo i ponovno testirati vlastiti softver]].

Provjerite uspoređujete li isti model kad opisujete učinak metode osposobljavanja. U [[swim-student-writing-simulation-2026|SWIM-u]], [[simulation|simulaciji pisanja]], isti je model od 7B pošao s 0,474 nakon nadziranog osposobljavanja na 0,618 s dodatnim [[reinforcement-learning|učenjem s pojačanjem]] na mjeri slaganja s osobinama iz studije. Rezultat od 0,577 za zadavanje upita koji se ponekad uspoređuje s tim ocjenama došao je od drukčijeg modela.

## Što s cijelim razgovorom?

Pokušajte spremiti prvi nagovještaj, zatim zatražite još jedan i još jedan. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] pokazuje zašto trebate pročitati cijelu razmjenu. Pogledajte [[developing-ai-tutor|kako provjeriti što je niz nagovještaja odao]].

Ako se [[simulating-students|simuliranim studentima]] koristite za ove testove, provjerite koliko spremno prihvaćaju nagovještaje, mijenjaju mišljenje ili traže pomoć. [[simulated-students-tutoring-dialogues-2026|Scarlatos i kolege]] usporedili su simulacije s 382 izdvojena dijaloga poučavanja matematike. Drugi pristupi pokušavaju modelirati [[inside-llm-student-simulator-reasoning-2026|učeničko razmišljanje]] ili se koriste [[history-aware-student-simulation|ranijim interakcijama]]. Pogledajte [[making-simulated-students-behave-like-learners|kako provjeriti koje učeničke pogreške promašujete]].

## Što učiniti ovaj tjedan

Odaberite jednu tvrdnju o svojem alatu. Pretpostavimo da je „Učenici koji se koriste tutorom uče provjeravati vlastiti rad.“ Spremite primjer u kojem je tutor našao pogrešku, drugi u kojem ju je učenik našao nakon nagovještaja i treći u kojem je učenik provjerio bez podsjetnika.

Koje biste od njih računali? Što bi vas uvjerilo da će učenik to učiniti i sljedeći tjedan?

Za pomoć u oblikovanju te usporedbe pogledajte [[evaluating-ai-interventions-methods|vrednovanje aktivnosti s umjetnom inteligencijom na vašem kolegiju]] i [[reporting-interpreting-aied-research|izvještavanje o onome što ste otkrili]]. Za promjene softvera pogledajte [[making-ai-better-at-supporting-learning|prilagodbu umjetne inteligencije vašem predmetu]] i [[training-ai-tutors-to-guide-rather-than-answer|osposobljavanje tutora da vodi učenike]].
