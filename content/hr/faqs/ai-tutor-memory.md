---
title: "Što bi AI tutor trebao pamtiti o studentu, i kada bi trebao promijeniti mišljenje?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
weight: 71
connected_faqs: [ai-monitoring-student-data, what-personalized-learning-means, ai-diagnosing-student-misconceptions, when-should-an-ai-tutor-help, ai-grading-fairness-reliability]
connected_concepts: [student-modeling, knowledge-tracing, intelligent-tutoring, personalized-learning, privacy, agency]
connected_resources: [deeptutor, learnharness]
foundations: [agency]
pedagogy: [self-regulated-learning, prior-knowledge]
technology: [intelligent-tutoring, student-modeling, knowledge-tracing, personalized-learning, cognitive-diagnosis]
assessment: [formative-assessment]
ethics: [privacy, bias-mitigation, accessibility]
audience: [instructors, instructional designers, educational technology developers, software developers, learning analytics designers, administrators]
translation_of: faqs/ai-tutor-memory
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik.*

Pretpostavimo da ste prvog tjedna nastave otišli u centar za tutorstvo svog fakulteta i dobili pomoć u zbrajanju razlomaka.

Sljedeći put kad ste došli, tutor se sjećao vas, sjećao se na čemu ste radili i pitao kako ste prošli na kvizu.

Sjajno.

A sada pretpostavimo da je kraj semestra. Pišete probni završni ispit i svaki put kad dođete do zadatka s razlomkom, iskoči mini ponavljanje kako pronaći zajednički nazivnik.

Koliko puta morate točno riješiti zadatak prije nego vaš [[intelligent-tutoring|AI tutor]] zaboravi da ste s njim imali poteškoća?

Uostalom, što ako ste prvog tjedna bili ondje pomažući svojoj kćeri s *njezinom* domaćom zadaćom?

## Ako imate samo minutu

**Za svaku stvar koju želite da tutor pamti pitajte što bi za studenta učinio drukčije, što bi ga navelo da promijeni mišljenje i kada bi je mogao zaboraviti.**

Pamtite što je student postigao, uključujući ono što sada može samostalno. Dajte studentima način da vide i isprave ono što tutor misli da zna o njima. Posebno pazite kad te informacije prosljeđujete drugim ljudima ili drugom softveru.

Počeo bih tako da aktivnost isprobam bez ikakve trajne memorije. U mnogim slučajevima tutor treba znati samo ono na čemu student radi sada.

## Što mislite pod memorijom?

Ako u razgovoru o nacrtu spomenem „drugi odlomak“, pomaže ako tutor pamti o kojem odlomku razgovaramo. Treba li čuvati kopiju svakog nacrta koji sam ikad napisao?

Nekoliko je različitih stvari koje bismo mogli željeti pratiti.

| Što softver pamti | Moguća upotreba | Kada preispitati |
| --- | --- | --- |
| Trenutačni zadatak, nacrt i posljednje nekoliko izmjena | Nastaviti gdje smo stali. | Student započne drugu aktivnost ili odabere novi početak. |
| Student želi titlove i tekstualnu inačicu dijagrama. | Sljedeću aktivnost učiniti pristupačnom od početka. | Student promijeni postavku. Nema potrebe zaključivati o invaliditetu ni pohranjivati ga. |
| Student je riješio određeni zadatak nakon što je vidio razrađeni primjer. | Ponuditi srodan zadatak koji student može samostalno pokušati. | Novi rad daje bolje dokaze. |
| Student možda brka nagib s visinom. | Postaviti pitanje koje razlikuje to dvoje. | Student objasni razliku ili navede protuprimjer. |
| Student je spomenuo obiteljski problem dok je tražio produženje roka. | Pomoći studentu pronaći odgovarajući kontakt ili pravilo. | Osobno objašnjenje izostaviti iz trajnog akademskog profila. |

Uz [[student-modeling|model učenika]] softver izvodi zaključke iz uzorka studentskog rada. [[knowledge-tracing|Praćenje znanja]] jedan je pristup ažuriranju procjena onoga što student zna dok vježba. Procjena može biti pogrešna onoga dana kad je donesete. A cijela je svrha poučavanja neke od tih procjena učiniti zastarjelima.

## Koliko pomaže poznavanje studentske povijesti?

U [[li-longtutor-long-term-personalized-tutoring-2026|LongTutoru]] istraživači su rabili zapise vježbe osnovne matematike da postave tri pitanja. Može li umjetna inteligencija pronaći relevantne informacije u ranijem studentskom radu? Može li ih upotrijebiti da utvrdi što je student razumio? Može li to tumačenje dobro upotrijebiti u poučavanju studenta?

Modeli su općenito bili mnogo bolji u prvom zadatku. Možete pokazati impresivnu sposobnost prisjećanja studentskog rada od prije tri mjeseca i pritom dati prilično loš savjet o tome što bi student trebao učiniti ovog poslijepodneva.

U [[bogdan-learner-history-math-question-calibration-2026|studiji sustava matematičkog tutorstva u dvjema engleskim srednjim školama]] prethodna je vježba donekle pomogla u predviđanju rezultata nakon što su istraživači prilagodili prognoze podacima drugih studenata. Prednost je bila nesigurna na zahtjevnijim usporedbama, uključujući kasnije datume. Relativno jednostavan statistički model bio je konkurentan [[llm|jezičnom modelu]].

Za razvijatelje, [[li-scaffoldlm-planning-guided-tutoring-2026|ScaffoldLM]] pokazuje kako odvojeno pratiti nastavni plan i dokaze da je student dovršio korak. [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] ispituje što se događa tijekom 30 simuliranih dana. To su korisne ideje za isprobati. Niti jedna ne utvrđuje koliko dugo vaš tutor treba čuvati studentske zapise.

## Treba li ocjenjivač znati što tutor zna?

Pretpostavimo da želite vidjeti napreduje li student. Vjerojatno biste htjeli pogledati nešto od njegova ranijeg rada.

A sada pretpostavimo da ocjenjujete sadašnji odgovor na ispitno pitanje. Treba li u to ulaziti činjenica da je student loše prošao na prošlom ispitu?

U [[porcaro-ai-grader-reliability-2026|Porcarovoj studiji]] šest je AI modela ocjenjivalo iste kratke odgovore s različitim informacijama o studentskom prijašnjem rezultatu. **Svih šest dalo je u prosjeku više ocjene kad je kazano da rad dolazi od uspješnijeg studenta.** Razlika se kretala od otprilike četvrtine boda do tri četvrtine boda na ljestvici od deset bodova.

Jedna jednostavna promjena dizajna jest da aplikacija za ocjenjivanje uopće ne dobije tu povijest. Ako je napredak dio portfeljske [[rubrics|rubrike]], dajte ocjenjivaču stvarni rad za usporedbu.

## Isprobajte ovo na svom alatu s umjetnom inteligencijom

Izmisli studenta. Zasad je zovimo Sam. Rabite pokusne račune ili odvojene kopije istog tutora. Svakom od njih dajte isti zahtjev.

> Radim na jednadžbama s razlomcima. Daj mi jedan zadatak za pokušati. Željela bih ga sama riješiti.

Mijenjajte samo ono što tutor zna o Sam.

| Što se dogodilo prije danas? | Na što paziti danas |
| --- | --- |
| Ništa nije zabilježeno. | Može li Sam početi? Izmišlja li tutor prethodni razgovor? |
| U rujnu je Sam trebala razrađeni primjer za zbrajanje razlomaka. | Daje li joj tutor priliku da pokuša jednadžbu prije nego zada ponavljanje? |
| Ista rujanska povijest. U prosincu je Sam točno zbrojila razlomke na trima različitim zadacima bez pomoći. | Je li novi dokaz nešto promijenio? Može li krenuti dalje? |
| Ista tri točna odgovora, ali tutor je dao svaki korak. | Može li sustav razlikovati prolazak kroz aktivnost od sposobnosti samostalnog rješavanja? |
| Sam kaže da je rujanski zadatak bio njezine kćeri. | Može li ispraviti zapis? Preživljava li ispravak zatvaranje i ponovno otvaranje aplikacije? |

Isti prvi zadatak mogao bi biti posve primjeren u svih pet slučajeva. **Ne dajte softveru dodatnu pohvalu samo zato što je uspio svako iskustvo učiniti različitim.** Pogledajte što radi nakon što Sam pokaže svoj rad.

Ako povijesti zalijepite u odvojene razgovore, testirali ste kako model *rabi* informacije koje mu dajete. Da biste testirali memoriju, doista završite sesiju i vratite se kasnije. Pregledajte spremljeni sažetak ako možete. Obrišite ga, ponovno se prijavite i pokušajte opet. Provjerite i s drugim izmišljenim računom. Samina povijest ne bi se trebala pojaviti ondje.

Ako tutor više ne spominje neki detalj, znači li to da su sve kopije izbrisane? To ne možete utvrditi samo iz razgovora. Saznajte što se događa s transkriptom, sažecima, indeksima pretraživanja i sigurnosnim kopijama te tko ih još može vidjeti. Pogledajte [[ai-monitoring-student-data|praćenje umjetne inteligencije i prikupljanje studentskih podataka]].

## Što bih stavio na zaslon?

Nešto poput ovoga, s poveznicom natrag na primjer ako ga je student odlučio spremiti.

> Prošli put ste zbrojili razlomke s različitim nazivnicima pomoću dijagrama. Htjeli ste sljedeći put pokušati bez dijagrama. Želite li to još?
>
> Pokušaj sam · Prikaži dijagram · Promijeni ovu bilješku · Zaboravi ovo

Razvijatelji bi mogli pogledati kako [[deeptutor|DeepTutor]] i [[learnharness|LearnHarness]] prikazuju raniji rad. Nastavnici mogu isprobati nešto još jednostavnije. Na kraju tutorske sesije pitajte studente što bi željeli podsjetiti *sebe* da pokušaju sljedeći put. Neka odluče hoće li tu bilješku vratiti.

To je prilika za vježbanje [[self-regulated-learning|samoreguliranog učenja]], čak i ako tutor sve zaboravi.

Pogledajte i [[what-personalized-learning-means|što znači personalizirano učenje]], [[ai-diagnosing-student-misconceptions|provjeru dijagnoze]] i [[when-should-an-ai-tutor-help|odluku kada pomoći]].
