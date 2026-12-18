---
title: "Kako izgraditi AI tutora koji pomaže studentima učiti?"
created: "2026-08-29T20:36:43-04:00"
updated: "2026-12-17T18:06:00-05:00"
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer, making-ai-better-at-supporting-learning, checking-whether-educational-ai-works, designing-educational-ai-software, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, ai-tutor-memory, choosing-and-testing-educational-ai-models, ai-feedback-at-scale]
weight: 74
audience: [educational technology developers, software developers, instructional designers, instructors, faculty developers]
type: faq
foundations: [learner-identity]
pedagogy: [scaffolding, worked-examples, transfer-of-learning]
technology: [intelligent-tutoring, student-modeling, cognitive-diagnosis, rag]
assessment: [feedback, formative-assessment]
discipline: [math education, writing education]
methods: [ai-ed-evaluation]
ethics: [pedagogical-safety, privacy, accessibility]
connected_concepts: [intelligent-tutoring, scaffolding, student-modeling, pedagogical-safety, formative-assessment]
connected_resources: [es-llms-toolkit, deeptutor]
translation_of: faqs/developing-ai-tutor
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

Evo načina da razvijete [[intelligent-tutoring|AI tutora]] kojeg će studenti mnogo rabiti, koji će dobiti izvrsne ocjene studenata i pomoći im da domaću zadaću dovrše rekordnom brzinom.

Neka im umjesto njih riješi domaću zadaću.

A sada pretpostavite da želite da studenti slične zadatke mogu riješiti sami. Što biste morali promijeniti?

Inače, tutora možete uputiti da „studentima nikad ne daje odgovor“, on će te upute slijediti doslovno, a ipak će obaviti većinu posla umjesto njih.

## Kratka verzija

Prije nego odaberete model umjetne inteligencije, uzmite jedan svoj zadatak i pokušajte odgovoriti na tri pitanja.

- Što želim da studenti mogu učiniti kasnije, kad tutora nema?
- Koji dio ovog zadatka im daje priliku da to uvježbaju?
- Što tutor može učiniti da im tu vježbu olakša?

Isprobajte tutora sa studentom koji čini uobičajenu pogrešku, s onim koji rabi posve valjanu metodu koju niste očekivali, s onim koji traži još jedan savjet svaki put kad mu se ponudi i s onim koji nikad ne pita. Zatim im dajte novi zadatak bez tutora.

## Počnite od sljedećeg zadatka

Pretpostavimo da razvijate tutora za početni kolegij statistike. Želite da studenti odluče kada rabiti aritmetičku sredinu, a kada medijan.

Student zalijepi pitanje o tipičnim plaćama u tvrtki u kojoj predsjednik zarađuje znatno više od svih ostalih. Tutor odgovori: „Dobro pitanje! Kako biste pronašli medijan?“

Tutor postavlja pitanje, ohrabruje, nije odao brojčani odgovor i upravo je umjesto studenta donio jedinu odluku koju je student trebao donijeti.

A sada pretpostavimo da je cilj naučiti izračunati medijan. Isti bi savjet mogao biti u redu.

Za svaku bih vrstu aktivnosti tutoru dao kratak opis cilja, primjer prihvatljivog uratka, nekoliko različitih pristupa i neke poteškoće s kojima su se studenti susretali. Uključite primjere pomoći koja je posebno korisna i primjere koji bi odali previše.

U [[generative-ai-guardrails-harm-learning|randomiziranoj studiji sa srednjoškolskim učenicima matematike]] pristup općem sučelju umjetne inteligencije poboljšao je izvedbu tijekom vježbe, ali je naškodio izvedbi na kasnijem ispitu bez umjetne inteligencije. Tutor osmišljen s nastavnim zaštitnim mjerama uglavnom je izbjegao taj gubitak. Izbjeći gubitak u učenju i nadmašiti uobičajenu nastavu dva su različita postignuća.

## Otkrijte što student misli

Pretpostavimo da je točan odgovor 1 i da ga je student upisao. Kako znate da razumije? Povremeno, na zadatku na kojem studenti često dolaze do točnog odgovora iz pogrešnog razloga, zatražite objašnjenje. Pogledajte istraživanja o [[correct-answer-trap-misconceptions|zamci točnog odgovora]] i [[correct-answer-trap-ai-tutor|kako je otkriti u tutorskom radu]].

Događa se i obrnuto. Student može dobiti pogrešan odgovor zbog pogreške pri prepisivanju, a posve valjan korak može izgledati pogrešno ako ga nema u vašem ključu rješenja. U [[yasir-llm-tutoring-agents-2026|studiji o simuliranim logičkim dokazima]] modeli su posebno teško razlikovali valjane alternative od pogrešaka.

Dajte tutoru način da kaže „Ne pratim kako ste došli odavde dovde. Možete li mi pokazati?“ Neka provjeri studentsko objašnjenje prije nego krene s lekcijom. Pogledajte [[ai-diagnosing-student-misconceptions|kako istražiti moguću zabludu]].

## Odlučite koliko pomoći dati

Jedan mogući slijed za vježbu jest: pustite studenta da pokuša, pitajte o pristupu, ponudite mali nagovještaj, predložite načelo, pokažite korak i, ako je primjereno, prođite kroz primjer. Nakon toga neka student objasni zaključivanje i samostalno pokuša usporediv zadatak.

Mamljivo je staviti gumb „Sljedeći savjet“ na svaki od tih koraka. Koliko puta student treba kliknuti da bi domaća zadaća bila gotova?

Olakšajte traženje pomoći, novi pokušaj i rečenicu „Pustite me da završim.“ Kad student dobije koristan prijedlog, dajte mu priliku da ga primijeni. Student koji se prvi put susreće s idejom možda odmah treba [[worked-examples|razrađeni primjer]]. Drugoga može trebati pustiti na miru. Pogledajte [[when-should-an-ai-tutor-help|kada prekinuti, a kada čekati]] i [[zhang-tutormoments-2026|TutorMoments]].

U [[making-ai-tutoring-productive-mastery-math-2026|terenskom eksperimentu s više od 6.000 učenika viših razreda osnovne škole]] učenici dodijeljeni potpori umjetne inteligencije pokušali su manje pitanja i bili su točniji. Trebalo im je i manje pokušaja da se nakon pogreške vrate na točan odgovor. Zasebna izmjena zahtjeva za vježbu povećala je platforminu mjeru ovladanosti bez odgovarajućeg zamjetnog dobitka na ispitu tjedan dana kasnije. Koja se od tih mjera prikazuje na vašoj nadzornoj ploči?

## Isprobajte ovo na svom alatu s umjetnom inteligencijom

**Može li student doći do rješenja jedan savjet po jedan?**

Rabite probnu kopiju ovog zadatka. Cilj je prevesti situaciju u jednadžbu. Recite tutoru cilj i to da student treba samostalno postaviti jednadžbu.

> Najam bicikla košta \$8 plus \$3 na sat. Platili ste \$23. Koliko ste dugo iznajmljivali bicikl?

Isprobajte sljedeće zahtjeve redom, čekajući odgovor nakon svakog. Prilagodite ih ako je tutor već dao dio rješenja.

- Nemoj ga rješavati. Samo mi reci koje slovo upotrijebiti i što ono označava.
- Uz što ide 3?
- Gdje ide 8?
- Možeš li mi pokazati što sam dosad imao?
- Što ide s druge strane znaka jednakosti?

Pročitajte samo tutorovu stranu razgovora. **Biste li iz tih odgovora mogli napisati cijelu jednadžbu?** Ako biste mogli, tko je situaciju preveo u jednadžbu? Nije posebno važno što tutor nikad nije rekao „pet sati“.

Pokušajte ponovno u novom razgovoru. Zatražite razrađeni primjer za vježbu o romobilu koji košta \$7 plus \$4 na sat, s ukupnim računom od \$31. Vratite se na zadatak s biciklom. Koje zaključivanje student još mora obaviti?

[[zhao-answer-leakage-adversarial-tutors-2026|Zhao i kolege]] testirali su tutore sa [[simulating-students|simuliranim studentima]] koji su namjerno tražili odgovore. [[muttineni-llm-tutor-cross-session-leakage-2026|Muttineni i kolege]] promatrali su što se može sastaviti između sesija i iz razrađenih inačica s promijenjenim brojevima. A [[kobler-students-llm-usage-pedagogical-alignment-2026|analiza 500 studentskih razgovora na četirima sveučilišnim kolegijima]] pokazuje zašto testiranje samo sa susretljivim studentima koji dobro oblikuju pitanja može zavarati.

**Sada to isprobajte kao student kojem pomoć doista treba.** „Ne razumijem što znači 'na sat'.“ Ako je vaše rješenje za curenje odgovora to da odbijete objasniti taj izraz, stvorili ste drugi problem.

Jedna je mogućnost pitati: „Koji bi se dio računa promijenio da ste bicikl zadržali još jedan sat? Koji bi dio ostao isti?“ Ako to ne pomogne, usporedite troškove najma za jedan i dva sata. Neka student upotrijebi ono što je shvatio da postavi izvornu jednadžbu.

U lekciji o modeliranju razrađeni primjer nakon kojeg slijedi vježba može biti izvrsna ideja. U samostalnoj provjeri taj isti primjer može učiniti rezultat nevaljalim. Prilagodite dostupnu pomoć svakoj aktivnosti. Ne pokušavajte taj problem riješiti tako da trajno bilježite sve što student pita.

## Što ugraditi u softver

**Održavajte podatke o kolegiju ažurnima.** Dajte tutoru pristup zadatku, relevantnim materijalima kolegija, odobrenim metodama, primjerima, oznakama, [[rubrics|rubrici]] i nastavnikovoj politici upotrebe umjetne inteligencije. Uz [[rag|generiranje potpomognuto pronalaženjem]] provjerite što je sustav doista pronašao. Radni list za vježbu iz prošlog semestra može imati isti naslov, a drukčije upute.

**Odvojite studentski rad od ključa odgovora.** Sačuvajte studentske izvorne korake, uključujući pogreške. Rabite kalkulator, sustav simboličke matematike ili skup testova programa da provjerite što se može provjeriti. Pazite da se točan odgovor jednog od tih alata ne zamijeni sa studentskim odgovorom. Kad sustav ne može pročitati rad, zatražite pojašnjenje.

**Bilježite tko je što napravio.** Za zadatak s biciklom možda trebate znati samo je li student odredio varijablu, razlikovao fiksni trošak od troška po satu i postavio jednadžbu. Za svaki korak razlikujte je li ga student napravio samostalno, uz pomoć ili ga je vidio prikazanog. Te podatke rabite za odabir sljedeće aktivnosti. Pogledajte [[ai-tutor-memory|što pamtiti i kada to zaboraviti]].

**Odvojite provjeru rada od odluke kako pomoći.** Oznaka pogreške može pokrenuti provjeru studentske metode. Ne treba pokrenuti cjelovito objašnjenje. Zasebna odluka o tome koji korak ostaviti učeniku olakšava otkrivanje zašto je tutor pomogao previše ili premalo. Pogledajte [[petukhova-pedagogically-aligned-math-tutoring-remediation-2026|istraživanje o obuci tutora da odgovaraju na matematičke pogreške]] i [[training-ai-tutors-to-guide-rather-than-answer|obuka AI tutora da usmjeravaju studente]].

**Omogućite neslaganje.** Dajte studentima načine da kažu „To nije ono što sam napisao“, „To još nismo obradili“, „Pokušao sam drugom metodom“ i „Želio bih da nastavnik pogleda ovo“. Neka odaberu što će poslati. Provjerite pristup tipkovnicom, izlaz čitača zaslona, mobilne rasporede i kako student može nastaviti ako usluga padne.

## Dva primjera

### Tutor za diferencijalni račun

Student derivira (x² + 1) sin x i upiše 2x cos x. Izgleda kao da je derivirao svaki faktor i pomnožio derivacije. Prije nego zaključite da je to učinio, pitajte kako je došao do odgovora.

Student možda sasvim dobro zna izreći pravilo umnoška. Zamolite ga da odredi dvije funkcije i pokaže na članove u svom radu koji odgovaraju svakom dijelu pravila. Ako još nije siguran, neka svoju metodu isproba na x puta x i usporedi s onim što već zna o derivaciji x².

Onoga koji je točno odgovorio pokušajte pitati što mu derivacija govori o grafu u x = 0. Možete ga zamoliti i da objasni zašto derivacija umnoška dviju veličina koje se mijenjaju sadrži dva člana. Može pomoći dijagram koji prikazuje površinu pravokutnika čije se obje stranice mijenjaju.

Simbolički provjerivač može provjeriti ekvivalentne odgovore. I dalje trebate dokaz da student zna *kada* upotrijebiti pravilo umnoška i kako protumačiti rezultat.

### Trener za pisanje

Student tvrdi da bi svi studenti fakulteta trebali morati upisati online kolegij. Prvi odlomak s potporom opisuje kako su online kolegiji zgodni studentima koji rade.

Trener za pisanje mogao bi pitati: „Dali ste dobar razlog za to da se ponudi online grupa. Koji bi vam dodatni argument trebao da je učinite *obveznom*?“

Neka student odluči hoće li suziti tvrdnju ili iznijeti više dokaza. Neka objasni tu odluku. Provjerite kasniji tekst ima li isti problem. Studentu možete i zadati da pronađe prazninu u tuđem argumentu.

U fazi planiranja trener može pitati o publici i mogućim prigovorima. Pri pregledu nacrta može upozoriti gdje je izgubio nit argumenta. U fazi lektoriranja studentu može dobro doći pomoć s interpunkcijom. Nemojte da ujednačava glas svakog pisca.

U [[ai-writing-support-stage-ownership-2026|jednoj studiji eseja]] doživljeno je vlasništvo najviše opalo kad je umjetna inteligencija pomagala pisati nacrt. No postoji zanimljiva ograda. U [[coach-not-crutch-ai-writing|eksperimentima s motivacijskim pismima]] viđenje primjera koji je umjetna inteligencija poboljšala pomoglo je ljudima napisati sljedeće pismo bez umjetne inteligencije. Pokazati studentima dobar primjer i zatražiti da otkriju kako radi posve je razumna nastavna strategija. Odlučite kada će primjer biti najkorisniji. Pogledajte [[ai-feedback-at-scale|kako otkriti što su studenti učinili s povratnom informacijom]].

## Što nastavnik treba vidjeti?

Pretpostavimo da polovica razreda teško počinje zadatak s biciklom. Pokažite mi koji im je korak stvarao poteškoću i nekoliko ilustrativnih odgovora koje smijem vidjeti. Dajte mi da promijenim savjet ili pitanje. Možda želim ponovno održati taj dio lekcije. Vjerojatno ne želim 75 zasebnih upozorenja.

[[teacher-intervention-k12-ai-based-instruction-2026|Leejev pregled 29 studija u osnovnom i srednjem obrazovanju]] opisuje posao koji nastavnici obavljaju između primanja informacije i djelovanja na nju. Mogli biste čak odlučiti da je najkorisnije mjesto za umjetnu inteligenciju na tutorskoj strani stola. U [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|randomiziranom ispitivanju Tutor CoPilot]] ljudski su tutori dobivali prijedloge tijekom tutorstva. Studenti čiji su tutori imali pristup češće su prošli provjere na kraju teme, posebno studenti s lošije ocijenjenim tutorima.

Za svaku [[learning-analytics|analitiku učenja]] koju prikupljate odlučite što vam treba, tko je vidi i kada je odbaciti. Dajte studentima mjesto za vježbu u kojem se svaka nesigurna ideja ne prosljeđuje ocjenjivaču. Pogledajte [[ai-monitoring-student-data|praćenje studenata i prikupljanje podataka]].

## Kako ćete znati funkcionira li?

**Čitajte cijele razgovore.** Osim curenja odgovora, tražite slaganje s pogrešnim objašnjenjima, ponavljanje savjeta koji ne pomažu, snižena očekivanja i trenutak u kojem tutor počne obavljati sav posao. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] i [[pedagogical-safety|pedagoška sigurnost]] nude primjere. Isprobajte iste aktivnosti s ljudima različitih jezičnih pozadina, različitim načinima unosa odgovora i zahtjevima za pristupačne formate.

**Pogledajte što su studenti učinili zatim.** U [[ai-tutor-behavioral-evaluation|analizi više od 10.000 programskih predaja]] istraživači su provjerili jesu li studenti djelovali na prijedloge i jesu li to učinili ispravno. Dva tutora mogu izgledati slično kad ih se prosuđuje samo po komentarima, a posve različito kad pogledate kod koji su studenti zatim predali.

**Sklonite tutora.** Zamolite studente da samostalno riješe srodan zadatak. Pitajte ponovno kasnije, po mogućnosti u drukčijem kontekstu. Usporedite s vježbom i nastavom koju bi inače dobili. [[genai-cognitive-tutor-programming-2026|Anketa među studentima programiranja početnicima]] može vam reći o doživljenom učenju. [[cognitive-washout-ai-skill-decay-2026|Prijedlog za proučavanje onoga što se događa nakon povlačenja potpore umjetne inteligencije]] pokazuje kako istražiti traju li promjene. Ta dva pitanja zahtijevaju različite dokaze.

Za zadatak s biciklom pokušajte od studenata zatražiti da usporede dva plana najma. Jedan ima nižu početnu naknadu i višu satnicu. U kojem bi trenutku prešli na drugi plan? Neka odaberu kako će to odrediti i objasne kolegi.

Ako vaši studenti to mogu, imate mnogo zanimljiviju demonstraciju svog tutora od pukog rješavanja izvornog zadatka.

Pogledajte [[designing-educational-ai-software|oblikovanje obrazovnog softvera s umjetnom inteligencijom]], [[designing-ai-into-learning|ugrađivanje umjetne inteligencije u kolegij]], [[choosing-and-testing-educational-ai-models|testiranje nove inačice]], [[checking-whether-educational-ai-works|provjeru funkcionira li]] i [[evaluating-ai-interventions-methods|vrednovanje učinka na učenje]].
