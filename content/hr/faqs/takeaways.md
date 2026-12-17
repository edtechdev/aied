---
created: "2026-12-11T20:33:00-05:00"
type: faq
weight: 110
connected_faqs: [top-10-findings-ai-education-instructors, addressing-common-misconceptions-ai-education, does-ai-help-students-learn, study-with-ai, redesign-assessment-ai-era, what-not-to-do-ai-education]
connected_concepts: [learning-gains, cognitive-offloading, metacognition, assessment-validity, transfer-of-learning, limitations-in-aied-research]
foundations: [ai-education, ai-literacy, cognitive-offloading, teacher-role]
pedagogy: [metacognition, self-regulated-learning, help-seeking]
assessment: [assessment-validity, academic-integrity, self-report-measures]
methods: [ai-ed-evaluation]
ethics: [trust-calibration, privacy]
audience: [learners, instructors, parents and families, instructional designers, faculty developers, educational technology developers, administrators, policymakers, researchers]
confidence: high
title: "Koji su glavni nalazi istraživanja umjetne inteligencije u obrazovanju i što bismo trebali raditi drugačije?"
updated: "2026-12-16T22:23:03-05:00"
translation_of: faqs/takeaways
source_updated: "2026-12-12T08:44:00-05:00"
translation_note: "Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
---

*Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik.*

## Ako imate samo minutu

Vjerojatno najvažniji nalaz [[ai-education|istraživanja umjetne inteligencije u obrazovanju]] jest da **umjetna inteligencija može pomoći da bolje riješite zadatak, a pritom vas oslabiti u samostalnom rješavanju sličnih zadataka.**

Može vam i pomoći da naučite raditi stvari koje prije niste mogli.

Na primjer, pretpostavimo da ste s približno 1.000 [[secondary-education|srednjoškolaca]] uvježbavali zadatke iz matematike. Neki od njih mogli su koristiti udžbenike i bilješke, ostali i opći AI [[conversational-ai|chatbot]], a treća je skupina imala pristup [[intelligent-tutoring|tutoru s umjetnom inteligencijom]] osmišljenom uz pomoć njihovih nastavnika.

**Koja bi skupina po vama najbolje riješila kasniji ispit na kojem nitko od učenika nije smio koristiti umjetnu inteligenciju?**

Evo što su otkrili [[generative-ai-guardrails-harm-learning|Bastani i kolege (2025.)]].

| Učenici koji su koristili… | Rezultat na vježbovnim zadacima | Rezultat na kasnijem ispitu bez umjetne inteligencije |
| --- | --- | --- |
| Bez umjetne inteligencije | Kontrolna skupina | Kontrolna skupina |
| Općeg AI chatbota | 48% bolji | 17% slabiji |
| Tutor s umjetnom inteligencijom osmišljen za podršku učenju | 127% bolji | Nema značajne razlike |

Oba alata koristila su isti temeljni model (GPT-4). Nastavnici su pomogli osmisliti jedan od njih da daje nagovještaje, predviđa uobičajene pogreške i vodi učenike kroz zadatke. Drugi je bio sličan onome s čime bi se učenici susreli koristeći opći chatbot. Postoci su relativne razlike u odnosu na skupinu koja je vježbala bez umjetne inteligencije.

Inače, primijetite da čak i učenici koji su na vježbovnim zadacima bili **127% bolji** nisu na ispitu bili značajno bolji.

U drugom [[kestin-ai-tutoring-outperforms-active-learning-rct-2025|eksperimentu sa studentima fizike]], studenti koji su koristili posebno osmišljen tutor s umjetnom inteligencijom ostvarili su više nego dvostruko veći medijan [[learning-gains|učenja]] od studenata u razredu s [[active-learning|aktivnim učenjem]], uz manje vremena. To se odnosilo na dvije konkretne lekcije, a učenje je mjereno ubrzo nakon njih.

Dakle, umjetna inteligencija pomaže ili šteti učenju?

Pa, pomaže li vam ili šteti učenju to što vam netko pomaže s domaćom zadaćom?

Vjerojatno prilično ovisi o tome što vi i ta druga osoba radite.

Kad bih morao sažeti implikacije tisuća istraživačkih radova u nekoliko preporuka, bile bi sljedeće.

- **Pazite što osoba koja koristi umjetnu inteligenciju uči raditi.** Uspješno dovršiti obrazovnu aktivnost i naučiti nešto iz nje dvije su različite stvari.
- **Koristite umjetnu inteligenciju da stvorite dodatne prilike za vježbu, dobivanje [[feedback|povratne informacije]], istraživanje ideja i primjenu naučenog.** Posebno pazite da je ne koristite kako biste te prilike uklonili.
- **Ne pretpostavljajte da ćete prepoznati kad umjetna inteligencija pogriješi ni kad od nje postajete pretjerano ovisni.** Ni u jednoj ni u drugoj stvari nismo osobito dobri (vidi [[automation-bias|pristranost automatizacije]] i [[metacognition|metakogniciju]]).
- **Preispitajte neke naše postojeće obrazovne prakse.** Umjetna inteligencija izlaže probleme u tome kako smo tradicionalno poučavali, ocjenjivali, motivirali i podupirali učenike.
- **Naučite više o tome kako ljudi uče.** Razumijevanje učenja, motivacije, ljudskog ponašanja i djelotvornog poučavanja vjerojatno će vam duže koristiti od znanja kako koristiti određeni AI alat.

## Tko ste?

- [student sam](#if-you-are-a-student)
- [nastavnik sam ili predajem](#if-you-are-an-instructor-or-teacher)
- [roditelj sam ili skrbnik](#if-you-are-a-parent-or-caregiver)
- [instrukcioni sam dizajner](#if-you-are-an-instructional-designer)
- [vodim razvoj nastavnika ili stručno usavršavanje](#if-you-provide-faculty-or-professional-development)
- [razvijam obrazovni softver ili AI alate](#if-you-develop-educational-software-or-ai-tools)
- [obrazovni sam administrator ili kreator politika](#if-you-are-an-educational-administrator-or-policymaker)
- [provodim obrazovna istraživanja](#if-you-conduct-educational-research)

Neki prijedlozi za druge skupine mogu vam također biti korisni.

## Ako ste student

**Kratka verzija.** Neki od najprimamljivijih načina da si umjetnom inteligencijom olakšate školu mogu vam ujedno otežati uspjeh u kasnijim kolegijima i karijeri. Srećom, postoje relativno jednostavni načini korištenja umjetne inteligencije koji vam doista mogu pomoći da naučite više i bolje iskoristite vrijeme za učenje.

### Koliko zapravo učite?

Sjetite se posljednjeg zadatka koji ste dovršili uz pomoć umjetne inteligencije.

- Kad biste sličan zadatak morali riješiti sutra bez umjetne inteligencije, kako biste po vama prošli?
- Biste li mogli objasniti svoje odgovore nekome drugom? Biste li mogli objasniti zašto bi neki alternativni odgovori bili netočni?
- Da vam je umjetna inteligencija dala netočan odgovor, kolika je vjerojatnost da biste to primijetili?
- Jeste li ikad dobro riješili domaće zadaće, a zatim bili iznenađeni koliko ste slabo riješili ispit iz istog gradiva?

Prije nego nastavite čitati, mogli biste pokušati odgovoriti na jedno od pitanja iz tog zadatka bez gledanja u prethodne odgovore.

Kako ste prošli?

### „Ali ja sam sve razumio što mi je AI objasnio.”

Vjerojatno jeste. Nažalost, to što nešto razumijete dok vam to netko objašnjava ne znači nužno da ćete se toga kasnije moći sjetiti ili to primijeniti.

Jeste li ikad gledali kako netko svira glazbeni instrument, igra sport, crta ili rješava matematički zadatak i pomislili da izgleda relativno lako, dok niste sami pokušali?

Nešto slično događa se i dok učite. Ponovno čitanje bilježaka, gledanje videozapisa i čitanje AI-generiranih objašnjenja mogu vam svi dati zavaravajući *osjećaj da znate*.

Psiholozi to proučavaju u sklopu [[metacognition|metakognicije]] (naše sposobnosti da pratimo i reguliramo vlastito mišljenje i učenje).

U jednoj [[kreijkes-llm-note-taking-reading-comprehension-2026|studiji s učenicima iz sedam srednjih škola]] učenici su učili o povijesnim događajima vodeći bilješke, razgovarajući s AI chatbotom ili radeći oboje.

Učenicima je korištenje chatbota bilo lakše, zabavnije i korisnije od vođenja bilježaka.

Tri dana kasnije učenici su postigli bolji rezultat nakon vođenja bilježaka nego nakon samostalnog korištenja chatbota na **sve tri mjere učenja**, uključujući [[reading-education|razumijevanje pročitanog]].

Nažalost, koliko *osjećate* da učite nije nužno dobar pokazatelj koliko zapravo učite.

### „Zašto ovo moram učiti ako to AI može odraditi za mene?”

To je zapravo dobro pitanje i pitanje na koje bi vaši nastavnici trebali biti spremni odgovoriti.

Definitivno postoje stvari koje u budućnosti vjerojatno nećete morati učiti raditi jednako dugo.

No pretpostavimo da zapošljavate nekoga da pripremi vaš porez, projektira most, dijagnosticira zdravstveno stanje ili razvije softver za vašu tvrtku.

Biste li se osjećali ugodno zaposliti nekoga tko zna zamoliti umjetnu inteligenciju da to učini, ali vam ne zna reći jesu li rezultati točni?

Jedna od poteškoća s [[reducing-over-reliance|pretjeranim oslanjanjem na umjetnu inteligenciju]] dok nešto tek učite jest ta da možete preskočiti upravo ona iskustva koja bi vam na kraju omogućila da umjetnu inteligenciju koristite djelotvorno i prepoznate njezine pogreške.

Što više znate o nekoj temi, umjetna inteligencija vam može biti korisnija.

### Nekoliko prijedloga za učenje s umjetnom inteligencijom

**1. Pokušajte najprije sami odgovoriti na pitanje.**

Čak i ako ste prilično sigurni da ćete pogriješiti.

Pokušaj odgovoriti na pitanje može vam pomoći uočiti praznine u razumijevanju i dati vam nešto konkretno što tražiti kad dobijete povratnu informaciju.

Ako uopće nemate pojma odakle početi, zatražite [[worked-examples|riješeni primjer]] rješavanja sličnog zadatka.

**2. Neka vas AI ispituje umjesto da vam samo objašnjava.**

Jedna od najdjelotvornijih strategija učenja jest [[retrieval-spacing-interleaving|vježbanje dosjećanja]] (testiranje samog sebe).

Na primjer, mogli biste isprobati sljedeći upit s gradivom koje smijete podijeliti.

> Pripremam se za ispit iz uvoda u psihologiju. Postavljaj mi po jedno pitanje prema ovim ishodima učenja. Uključi situacije u kojima moram primijeniti naučeno. Čekaj moj odgovor prije nego mi daš povratnu informaciju. Ako nešto pogriješim, pomozi mi shvatiti zašto. Povremeno mi postavi drugo pitanje o nečemu što sam propustio ranije.

Vjerojatno ćete ovo naći težim od toga da vam AI izradi vodič za učenje.

To je dijelom i razlog zašto to raditi.

**3. Koristite AI da vam pomogne otkriti zašto nešto dobivate krivo.**

> Evo kako sam pokušao riješiti ovaj zadatak. U kojem sam trenutku počeo griješiti? Nemoj mi još rješavati ostatak zadatka.

**4. Rasporedite učenje na nekoliko dana.**

Neka vam AI pomogne planirati nekoliko kraćih sesija učenja. Povremeno se vratite i uvježbajte gradivo iz ranijeg dijela semestra.

Sposobnost da odgovorite na pitanje pet minuta nakon što ste nešto naučili znatno je lakše postignuće od sposobnosti da odgovorite na njega dva tjedna kasnije.

**5. Zatražite drugo mišljenje (posebno kad se AI slaže s vama).**

AI alati se ponekad slažu s korisnicima čak i kada su u krivu (vidi [[ai-sycophancy|ulizivanje AI-a]]).

Provjerite važne informacije u svom udžbeniku, materijalima kolegija, izvornim izvorima, kod nastavnika, tutora itd.

**6. Saznajte koje je upotrebe umjetne inteligencije dopuštene za svaki zadatak.**

Nešto što se potiče u jednom kolegiju može se u drugom smatrati varanjem. Čak i unutar istog kolegija, primjerena upotreba umjetne inteligencije može se razlikovati od zadatka do zadatka.

A ako umjetnu inteligenciju koristite zato što ste preplavljeni, zbunjeni, u zaostatku ili zabrinuti da ćete pasti, razmislite da kažete nastavniku da imate poteškoća. Možda imate znatno više mogućnosti za [[help-seeking|dobivanje pomoći]] nego što mislite.

### Što isprobati ovog tjedna

Prije sljedećeg ispita predvidite koju ćete ocjenu dobiti. Zatim napišite ispit za vježbu bez gledanja u bilješke i bez pomoći umjetne inteligencije.

Usporedite predviđeni i stvarni rezultat.

Mogli biste naučiti nešto znatno korisnije o pripremi za ispit nego da isto toliko vremena potrošite na ponovno čitanje bilježaka.

**Vidi također**

- [[study-with-ai|Kako se koristiti umjetnom inteligencijom za učenje i studiranje?]]
- [[prepare-students-ai-careers|Kako se pripremiti za karijeru u kojoj je važna umjetna inteligencija?]]
- [[verify-ai-output|Kako provjeriti informacije koje je generirala umjetna inteligencija?]]
- [[cognitive-offloading|Kognitivno rasterećenje]]
- [[help-seeking|Traženje pomoći]]

## Ako ste nastavnik ili predavač

**Kratka verzija.** Kad bismo mogli preporučiti jednu stvar kao odgovor na umjetnu inteligenciju, to bi bilo preispitivanje onoga što učenici zapravo moraju učiniti da bi uspjeli u vašem kolegiju. Koliko se to podudara s onim što želite da nauče?

### Mala misaona vježba

Zamislite učenika koji čini sljedeće.

- Ne pohađa vaša predavanja i ne gleda vaše [[video-education|nastavne videozapise]].
- Ne čita zadanu literaturu.
- Koristi AI da riješi većinu domaćih zadaća, radova i rasprava na forumu.
- Zapamti dovoljno informacija da prođe preostale kvizove ili ispite.
- Semestar završi s relativno malo dodatnog znanja ili vještina.

Koju bi ocjenu taj učenik mogao dobiti u vašem kolegiju?

A? B? C?

Sada zamislite drugog učenika koji pročita svu literaturu, pohađa nastavu, muči se sa zadacima, griješi, dobiva povratne informacije i tijekom semestra bitno poboljša razumijevanje i vještine.

Bi li taj učenik mogao dobiti nižu ocjenu od prvog?

Ako da, možda biste trebali preispitati neke aspekte dizajna kolegija i prakse ocjenjivanja.

Inače, neka inačica ovog problema postoji mnogo prije ChatGPT-a.

### „Moj najveći problem s umjetnom inteligencijom je to što učenici pomoću nje varaju.”

To je svakako opravdana briga.

No zamislite da sutra netko izumi potpuno točan [[ai-detection|detektor umjetne inteligencije]] koji radi sa svakim sadašnjim i budućim AI alatom.

Koliki bi postotak vaših učenika sada učinio sljedeće?

- Čitao zadanu literaturu?
- Ranije počeo raditi zadatke?
- Učio djelotvornije?
- Tražio pomoć kad naiđe na poteškoće?
- Primijenio povratne informacije koje mu dajete?
- Sjetio se i koristio ono što je naučio šest mjeseci nakon završetka vašeg kolegija?

Uklanjanje jednog načina izbjegavanja učenja ne dovodi nužno do toga da se učenici uključe u aktivnosti koje bi im pomogle učiti.

I naravno, trenutačno nemamo ništa slično potpuno točnom detektoru umjetne inteligencije. Postojeći detektori mogu pogrešno prepoznati ljudsko pisanje, ne uspjeti prepoznati tekst generiran umjetnom inteligencijom i nerazmjerno utjecati na neke skupine učenika. Preporučio bih da se rezultati detektora ne koriste kao dokaz da je učenik varao.

Vidi [[should-we-use-ai-detectors|Trebamo li koristiti detektore umjetne inteligencije?]].

### Preispitajte što vaši zadaci ocjenjuju

Pretpostavimo da je jedan od vaših ishoda učenja osposobiti učenike za procjenu vjerodostojnosti informacija.

Tražite od učenika da napišu istraživački rad s pet znanstvenih izvora.

Prije su učenici tijekom rješavanja tog zadatka možda morali učiniti sve sljedeće.

1. Prepoznati istraživo pitanje.
2. Pretražiti relevantne informacije.
3. Pročitati i usporediti više izvora.
4. Procijeniti vjerodostojnost tih izvora.
5. Pomiriti proturječne nalaze.
6. Razviti i priopćiti argument utemeljen na dokazima.

AI sada potencijalno može dovršiti svih šest koraka.

Čak i ako je dobiveni rad izvrstan, koliko možete zaključiti o sposobnosti učenika da bilo što od toga učini?

Ovo je pitanje [[assessment-validity|valjanosti ocjenjivanja]].

Mogli biste razmisliti o uključivanju nekih od sljedećih aktivnosti u zadatak.

| Umjesto da se u potpunosti oslanjate na… | Od učenika možete tražiti i da… |
| --- | --- |
| Bibliografiju | Objasni zašto je uključio jedan izvor, a odbio drugi. |
| [[meta-analysis-systematic-review|Pregled literature]] | Pomiri dva naizgled proturječna istraživačka nalaza. |
| Riješen matematički zadatak | Dijagnosticira pogrešku u tuđem rješenju. |
| Laboratorijsko izvješće | Objasni neočekivani rezultat i predloži sljedeći eksperiment. |
| Računalni program | Izmijeni program kao odgovor na novi zahtjev. |
| Rasprava na forumu | Odgovori na konkretan prigovor kolege i preispitaj svoje izvorno stajalište. |
| Završni rad | Objasni dvije bitne izmjene koje je unio i zašto. |

Naravno, umjetna inteligencija može potencijalno pomoći učenicima i u ovim dodatnim aktivnostima.

To je jedan od razloga zašto ne bih trošio previše vremena na osmišljavanje zadataka potpuno otpornih na umjetnu inteligenciju. Umjesto toga, pokušajte prikupiti nekoliko različitih vrsta dokaza o učenju učenika, uključujući prilike da pokažu razumijevanje u uvjetima primjerenima vještini koju ocjenjujete.

Kod [[asynchronous-online-courses-ai|asinkronog online kolegija]] to može uključivati kratke individualne razgovore, pristupačna snimljena objašnjenja, interaktivne slučajeve ili povremene prilike za primjenu ranije naučenog u nepoznatim situacijama.

Vidi [[redesign-assessment-ai-era|Redizajniranje ocjenjivanja za doba umjetne inteligencije]].

### Preispitajte zašto vaši učenici koriste umjetnu inteligenciju

Ako učenik koristi umjetnu inteligenciju da umjesto njega riješi vaše zadatke, što uzrokuje takvo ponašanje?

Možda učenik…

- ne vidi relevantnost zadatka.
- smatra da svi ostali koriste umjetnu inteligenciju.
- čekao je do posljednje minute.
- ne vjeruje da može uspješno dovršiti zadatak.
- radi dva posla i brine o članovima obitelji.
- ne zna kako učiti ili odakle početi.
- više ga brine gubitak bodova nego učenje.
- otkrio je da može dobiti bolju ocjenu ako umjetna inteligencija riješi zadatak.

Bi li ista intervencija jednako dobro djelovala na svih osam ovih učenika?

Vjerojatno ne.

Nekoliko dobro utvrđenih psiholoških teorija može nam pomoći razmisliti o tim pitanjima.

| Teorija ili okvir | Pitanja koja biste mogli postaviti o svom kolegiju |
| --- | --- |
| [[self-determination-theory|Teorija samoodređenja]] | Imaju li učenici smislene izbore? Prilike za doživljaj uspjeha? Povezanost s drugim ljudima? |
| [[theory-of-planned-behavior|Teorija planiranog ponašanja]] | Što učenici misle o korištenju umjetne inteligencije? Što misle da rade kolege iz razreda? Koliko se sposobnima osjećaju za samostalno rješavanje? |
| [[self-efficacy|Samodjelotvornost]] | Imaju li učenici dovoljno dokaza da mogu uspjeti vlastitim trudom? |
| [[self-regulated-learning|Samoregulirano učenje]] | Jesu li učenici naučili planirati, pratiti svoje razumijevanje, tražiti pomoć i prilagođavati strategije učenja? |
| [[belonging|Društvena pripadnost]] | Osjećaju li se učenici ugodno priznati da imaju poteškoća? |

To upućuje na znatno više mogućnosti za rješavanje [[ai-misuse-learning-harm|zloupotrebe umjetne inteligencije]] od pukog dodavanja još jednog odlomka u silabus.

Na primjer, ako prokrastinacija pridonosi zloupotrebi umjetne inteligencije, mogli biste od učenika tražiti da prvih pet minuta velikog zadatka odrade na satu ili u sklopu ranije online aktivnosti.

Ako učenici sumnjaju u svoju sposobnost uspjeha, pružite primjere mučenja i napretka prijašnjih učenika, prilike za vježbu s malim ulogom i povratne informacije koje mogu stvarno upotrijebiti prije konačne ocjene.

### „Ali učenici će koristiti umjetnu inteligenciju u svojoj karijeri. Ne bismo li im to trebali dopustiti sada?”

Često da.

No razmotrite razliku između onoga što bi iskusni računovođa i student početnik računovodstva mogli naučiti koristeći umjetnu inteligenciju za pripremu financijskog izvješća.

Računovođa može uštedjeti vrijeme radeći nešto što je već naučio raditi. Student može uštedjeti vrijeme izbjegavajući aktivnost kroz koju bi naučio to raditi.

Mogli biste razlikovati tri različita nastavna cilja.

- **Naučiti izvoditi vještinu samostalno.** Neka učenici uvježbavaju i pokažu vještinu sami, uz primjerenu nastavnu podršku.
- **Naučiti izvoditi vještinu uz pomoć umjetne inteligencije.** Poučite učenike kako djelotvorno koristiti umjetnu inteligenciju te kako prepoznati i ispraviti njezine pogreške.
- **Naučiti kada i hoće li se koristiti umjetnom inteligencijom.** Neka učenici usporede alternative i obrazlože svoje odluke.

Sva tri mogu biti ishodi učenja u istom kolegiju.

### Budite konkretniji u svojim politikama o umjetnoj inteligenciji

Umjesto da učenicima samo kažete da je umjetna inteligencija dopuštena ili zabranjena, dajte nekoliko primjera vezanih uz konkretan zadatak.

Na primjer, za istraživački rad mogli biste učenicima dati sljedeće smjernice.

- **Potiče se.** Zamolite umjetnu inteligenciju da predloži moguće protuargumente vašoj tezi.
- **Dopušteno uz otkrivanje upotrebe.** Zatražite povratnu informaciju o organizaciji svog nacrta i objasnite koje ste prijedloge uključili.
- **Nije dopušteno.** Predati analizu izvora koju je generirala umjetna inteligencija, a koje niste pročitali.

Objasnite zašto ste uveli te razlike s obzirom na ono što učenici uče raditi. Vidi [[course-ai-policy|Razvijanje politike o umjetnoj inteligenciji na kolegiju]].

### A kako koristiti umjetnu inteligenciju sami?

I ovdje postoje neki obećavajući nalazi.

U [[roy-chatgpt-lesson-preparation-nfer-2024|randomiziranoj studiji koja je obuhvatila 68 srednjih škola u Engleskoj]] nastavnici prirodoslovlja koji su koristili ChatGPT provodili su otprilike 56 minuta tjedno pripremajući lekcije i materijale za istraživane razrede, u usporedbi s 82 minute u usporednoj skupini. Neovisni recenzenti nisu našli značajnu razliku u kvaliteti materijala.

Neke stvari za koje biste mogli pokušati koristiti umjetnu inteligenciju uključuju sljedeće.

- Generiranje primjera i protuprimjera teškog pojma.
- Prepoznavanje mogućih pogrešnih shvaćanja ili zbunjujućih dijelova zadatka.
- Izrada dodatnih vježbovnih zadataka s povratnim informacijama.
- Stvaranje slučajeva i scenarija relevantnih za interese i karijerne ciljeve učenika.
- Predlaganje alternativnih načina objašnjavanja nečega s čime se učenici muče.
- Prepoznavanje mogućih neusklađenosti među vašim ishodima učenja, aktivnostima i ocjenjivanjem.

Bio bih znatno oprezniji s delegiranjem [[ai-grading-fairness-reliability|ocjenjivanja]], [[ai-feedback-at-scale|povratnih informacija sa posljedicama]] i odluka o pojedinim učenicima umjetnoj inteligenciji. Sami pregledajte generirane materijale i zaštitite [[privacy|privatnost učenika]].

Mogli biste razmisliti i što biste mogli učiniti s ušteđenim vremenom. Na primjer, biste li mogli dio tog vremena potrošiti na razgovor s učenicima koji bi inače dobili relativno malo individualne pažnje?

### Što isprobati prije sljedećeg semestra

Odaberite jedan važan zadatak u svom kolegiju. Riješite ga sami koristeći umjetnu inteligenciju, u uvjetima sličnim onima koje imaju vaši učenici.

Zatim si postavite sljedeća pitanja.

1. Što sam morao znati da riješim ovaj zadatak?
2. O čemu nisam smio znati baš ništa, a da ipak prođem?
3. Što bih od tih stvari zapravo želio da moji učenici nauče?
4. Koje bih izmjene mogao napraviti da učenici dobiju više vježbe, a ja bolje dokaze o njihovu učenju?

**Vidi također**

- [[reducing-over-reliance|Kako spriječiti pretjerano oslanjanje učenika na umjetnu inteligenciju?]]
- [[reduce-ai-cheating|Kako smanjiti varanje uz pomoć umjetne inteligencije?]]
- [[incorporating-ai-literacy|Kako uključiti AI pismenost u svoje kolegije?]]
- [[asynchronous-online-courses-ai|Umjetna inteligencija u asinkronim online kolegijima]]
- [[what-not-to-do-ai-education|Što bi edukatori trebali izbjegavati raditi s umjetnom inteligencijom?]]

## Ako ste roditelj ili skrbnik

**Kratka verzija.** Pridajte barem jednaku pozornost onome što je vaše dijete sve sposobnije raditi, kao i njegovim ocjenama i tome je li završilo domaću zadaću.

### Kada biste trebali biti zabrinuti?

Pretpostavimo da je vaše dijete prije provodilo sat vremena rješavajući domaću zadaću iz matematike, često se zaglavljivalo i povremeno vas tražilo pomoć.

Sada zadaću rješava u 15 minuta, gotovo sve točno i rijetko traži pomoć.

Biste li to smatrali dobrom viješću?

Mogla bi biti. Možda je razvilo mnogo bolje razumijevanje gradiva.

Moglo bi i značiti da netko ili nešto drugo radi sve više posla umjesto njega.

U [[generative-ai-guardrails-harm-learning|velikom eksperimentu s učenicima srednjih škola u matematici]], učenici s pristupom općem AI chatbotu bili su 48% bolji na vježbovnim zadacima, ali naknadno 17% slabiji na ispitu bez umjetne inteligencije od učenika koji su vježbali bez nje.

### „Moje dijete ne bi trebalo trebati pomoć s domaćom zadaćom.”

Zapravo, učiti [[help-seeking|kako i kada tražiti pomoć]] važna je vještina sama po sebi.

Razmotrite neke različite načine na koje biste mogli pomoći djetetu naučiti voziti bicikl.

Mogli biste držati bicikl dok uči ravnotežu, pokazati kako koristiti kočnice ili mu pomoći ustati nakon pada.

Mogli biste ga i staviti u biciklističku prikolicu i vući okolo po kvartu.

Drugim ćete pristupom vjerojatno stići znatno dalje.

Isti problem vrijedi i za pomoć s domaćom zadaćom koju pružaju roditelji, tutori, braća i sestre te umjetna inteligencija.

### Neke stvari koje biste mogli isprobati

- Povremeno zamolite dijete da vas pouči nečemu što je nedavno naučilo.
- Pitajte što mu je u početku bilo teško i što mu je pomoglo da to shvati.
- Zamolite ga da vam pokaže primjer nečega što je umjetna inteligencija pogrešno rekla.
- Poticajte ga da pokuša riješiti zadatak prije nego zatraži pomoć, kad je to primjereno.
- Ako ima poteškoća, pomozite mu oblikovati konkretno pitanje za učitelja ili nastavnika.
- Pitajte njegova nastavnika koje su upotrebe umjetne inteligencije primjerene za aktivnosti koje rješava.
- Saznajte koje podatke AI alat prikuplja, za koju je dob namijenjen i kakav je nadzor ili dopuštenje potrebno.

Ne morate nužno sami znati odgovor da biste bili korisni.

Na primjer, s alatom primjerenim dobi i odobrenim, mogli biste postaviti sljedeće pitanje.

> Moje dijete ima poteškoća razumjeti zašto je 1/4 manji od 1/3. Predloži aktivnost koju možemo raditi zajedno koristeći stvari koje imamo kod kuće. Uključi nekoliko pitanja koja mogu postaviti da otkrijem kako razmišlja.

Mogli biste na kraju presavinuti dva jednaka lista papira, jedan na trećine, drugi na četvrtine. Zamolite dijete da predvidi koji će dio biti veći prije nego jedan stavite na drugi.

Inače, kad dijete objasni kako razmišlja, to može biti znatno informativnije od pukog saznanja je li odgovor točan.

### Što ako je moje dijete optuženo da je varalo pomoću umjetne inteligencije?

Pitajte koji su dokazi dostupni, što je bilo u uputama za zadatak i ima li vaše dijete priliku objasniti svoj rad.

Sam [[should-we-use-ai-detectors|rezultat detektora umjetne inteligencije]] ne može dokazati da je učenik varao.

A ako vaše dijete postaje pretjerano ovisno o umjetnoj inteligenciji, pokušajte otkriti zašto. [[anxiety-and-stress|Anksioznost]], poteškoće s gradivom, nedostatak samopouzdanja, vremenski pritisak i nesigurnost oko očekivanja mogu zahtijevati različite vrste podrške.

**Vidi također**

- [[parents-and-families|Roditelji i obitelji]]
- [[ai-guidance-children-under-13|Smjernice za korištenje umjetne inteligencije kod djece mlađe od 13 godina]]
- [[ai-anxiety-wellbeing|Anksioznost zbog umjetne inteligencije i dobrobit]]

## Ako ste instrukcioni dizajner

**Kratka verzija.** Kad uključujete umjetnu inteligenciju u aktivnost učenja, točno odredite koje intelektualne aktivnosti prenosite na umjetnu inteligenciju, a koje ostavljate učeniku.

### Tko uči?

Pretpostavimo da ste razvili online lekciju u kojoj su učenici prije morali činiti sljedeće.

- Pročitati nekoliko članaka.
- Prepoznati najvažnije ideje.
- Usporediti različita objašnjenja.
- Organizirati te ideje u konceptualnu mapu.
- Objasniti odnose među pojmovima.

Odlučite lekciju učiniti zanimljivijom i pristupačnijom uključivanjem AI alata koji sažima članke, prepoznaje glavne ideje, generira konceptualnu mapu i objašnjava odnose među pojmovima.

Učenicima se svidi. Aktivnost završavaju u pola vremena.

Što se dogodilo s ishodima učenja?

Možda ste upravo uspješno automatizirali veći dio aktivnosti učenja.

### „Ali smanjujemo kognitivno opterećenje.”

Smanjenje [[cognitive-load-theory|kognitivnog opterećenja]] svakako može biti korisno, posebno učenicima koji nisu upoznati s temom.

No nastavne implikacije prilično ovise o tome *koje* kognitivne aktivnosti uklanjate.

Na primjer, razmotrite dvije upotrebe umjetne inteligencije u kolegiju povijesti.

- Umjetna inteligencija pomaže učeniku snaći se u loše organiziranoj zbirci povijesnih dokumenata.
- Umjetna inteligencija prepoznaje proturječne perspektive u tim dokumentima i razvija tumačenje zašto se razlikuju.

Ako ishod učenja uključuje tumačenje proturječnih povijesnih izvještaja, između te dvije upotrebe postoji prilično važna razlika.

Isti sažetak koji je generirala umjetna inteligencija može biti iznimno koristan za jedan ishod učenja, a kontraproduktivan za drugi.

Vidi [[cognitive-offloading|Kognitivno rasterećenje]] i [[worked-examples|Riješeni primjeri]].

### Preispitajte što čini interaktivnu aktivnost učenja

Jedan okvir koji mi je osobito koristan za razmišljanje o nastavnim aktivnostima potpomognutim umjetnom inteligencijom jest [[icap-framework|ICAP okvir]] Michelene Chi.

Razmotrite četiri različita načina uključivanja objašnjenja koje je generirala umjetna inteligencija u lekciju.

| Vrsta angažmana | Primjer |
| --- | --- |
| Pasivan | Pročitati objašnjenje koje je generirala umjetna inteligencija. |
| Aktivan | Istaknuti važne dijelove objašnjenja. |
| Konstruktivan | Razviti alternativno objašnjenje ili prepoznati neizrečenu pretpostavku. |
| Interaktivan | Raditi s drugim učenikom na rješavanju neslaganja o objašnjenju, nadograđujući pri tome tuđe zaključivanje. |

Puko interagiranje s chatbotom ne znači nužno interaktivan angažman u smislu tog okvira. Učenik može voditi opsežan razgovor s AI alatom, a pridonijeti vrlo malo vlastitog razmišljanja.

### Dizajnirajte za sve manju ovisnost o nastavnoj podršci

Postoji duga povijest istraživanja o [[scaffolding|skelama]], [[worked-examples|riješenim primjerima]], kognitivnom naukovanju i vođenoj vježbi koja je osobito relevantna za dizajniranje aktivnosti učenja podržanih umjetnom inteligencijom.

Na primjer, mogli biste osmisliti slijed u kojem učenici čine sljedeće.

1. Prouče primjer kako netko rješava zadatak i objašnjava svoje odluke.
2. Dovrše djelomično riješen zadatak.
3. Riješe zadatak uz dostupne nagovještaje.
4. Samostalno riješe sličan zadatak.
5. Primijene naučeno u nepoznatoj situaciji.
6. Procijene rješenje koje je generirala umjetna inteligencija i koje sadrži vjerojatnu pogrešku.

Umjetna inteligencija mogla bi biti korisna u razvijanju i podršci svakoj od tih aktivnosti.

Količina i vrsta pomoći koju učenici trebaju znatno će varirati s njihovim [[prior-knowledge|prethodnim znanjem]]. Zahtijevati od potpunog početnika da se beskrajno muči prije nego dobije ikakvo objašnjenje može biti jednako kontraproduktivno kao i odmah dati svaki odgovor.

### Preispitajte što mislite pod pristupačnošću

Umjetna inteligencija može pružiti vrlo korisnu pomoć s transkripcijom, prevođenjem, alternativnim prikazima, organizacijom, čitanjem i komunikacijom.

Pazite da ne pretpostavite da prilagodba ometa učenje samo zato što nešto čini lakšim.

Na primjer, ako učenik koristi [[speech-and-voice-technologies|pretvaranje teksta u govor]] za pristup udžbeniku iz [[biology-education|biologije]], a vaš je cilj razumijevanje staničnog disanja, koju bi obrazovnu svrhu ispunilo to da tom učeniku otežate pristup tekstu?

Odgovor bi mogao biti drugačiji u aktivnosti posebno osmišljenoj za procjenu samostalne čitljivosti.

Vidi [[ai-disabled-neurodivergent-learners|Kako umjetna inteligencija može podržati učenike s invaliditetom i neurorazličite učenike?]].

### Nešto što isprobati na sljedećem projektu dizajna

Dodajte dva stupca postojećem dokumentu ili storyboardu usklađenosti kolegija.

| Ishod učenja | Što učenik zapravo radi? | Što radi umjetna inteligencija? |
| --- | --- | --- |
| Procijeniti suprotstavljena objašnjenja | Prepoznati pretpostavke i odvagnuti dokaze | Ponuditi alternativna objašnjenja za procjenu |
| Dijagnosticirati pogrešku | Pronaći i objasniti pogrešku | Generirati primjere s uobičajenim pogreškama |
| Komunicirati s klijentom | Postavljati pitanja i odgovarati na brige | Simulirati klijenta s određenim potrebama |
| Razviti argument | Odabrati dokaze i braniti stav | Iznići prigovore i prepoznati moguće slabosti |

Ako je većina glagola u vašim ishodima učenja prešla u stupac umjetne inteligencije, možda biste trebali preispitati svoj dizajn.

**Vidi također**

- [[designing-ai-into-learning|Dizajniranje umjetne inteligencije u učenje]]
- [[learning-design|Dizajn učenja]]
- [[transfer-of-learning|Prijenos učenja]]
- [[universal-design-for-learning|Univerzalni dizajn za učenje]]

## Ako vodite razvoj nastavnika ili stručno usavršavanje

**Kratka verzija.** Razmislite o tome da manje vremena stručnog usavršavanja potrošite na pokazivanje što umjetna inteligencija može, a više na pomoć edukatorima da preispitaju što traže od učenika.

### Koliko je djelotvorna bila vaša posljednja radionica o umjetnoj inteligenciji?

Koliki je postotak sudionika nakon toga učinio nešto od sljedećeg?

- Izmijenio zadatak ili način ocjenjivanja.
- Promijenio način na koji daje povratne informacije.
- Uključio aktivnost [[ai-literacy|AI pismenosti]] u kolegij.
- Promijenio način na koji se bavi sumnjom na akademsko nedolično ponašanje.
- Prikupio bolje dokaze o učenju učenika.

Kako biste to znali?

Ponekad o učenju nastavnika stvaramo iste pretpostavke koje potičemo nastavnike da preispitaju o učenju učenika.

Održimo prezentaciju, pokažemo neke zanimljive alate, podijelimo popis resursa i pitamo sudionike koliko su korisnim našli to iskustvo.

Zatim se nadamo da će primijeniti ono što su naučili.

### „Nastavnici se moraju osjećati ugodnije koristeći umjetnu inteligenciju.”

Neki svakako moraju.

Drugi se možda moraju osjećati malo manje ugodno s nekim načinima na koje je već koriste.

U [[ai-literacy-assessment-misalignment|studiji koja je uključivala 288 nastavnika]] istraživači su usporedili samoprijavljenju AI pismenost nastavnika s njihovim rezultatom na procjeni AI pismenosti.

Među sudionicima, 43 su se dosljedno ocjenjivali relativno visoko, a postizali slabiji rezultat na procjeni. Još 59 pokazalo je suprotan obrazac. Ukupno, veze između percipirane i pokazane kompetencije bile su slabe. Ova studija bila je dostupna kao preprint i uključivala je nastavnike od vrtića do 12. razreda, pa bih bio oprezan s generalizacijom točnih brojeva na [[higher-ed|visokoškolske]] nastavnike.

Pojačavanje samopouzdanja u korištenju umjetne inteligencije i pojačavanje kompetencije u njezinu korištenju različiti su ciljevi stručnog usavršavanja.

### Neke alternative tradicionalnoj radionici o AI alatima

**1. Neka sudionici pokušaju riješiti vlastite zadatke koristeći umjetnu inteligenciju.**

Zamolite ih da prepoznaju što bi učenici mogli izbjeći naučiti, a da ipak uspješno riješe zadatak.

Zatim im dajte vremena da ga redizajniraju.

**2. Neka sudionici procijene nekoliko stvarnih primjera.**

Evo nekoliko mogućnosti, uz izmišljene ili primjereno anonimizirane primjere gdje je potrebno.

- Tri učenička rada, od kojih su neki napisana uz pomoć umjetne inteligencije.
- Nekoliko pitanja višestrukog izbora koje je generirala umjetna inteligencija, s različitim vrstama problema.
- Povratna informacija koju je generirala umjetna inteligencija na namjerno pogrešan odgovor učenika.
- Slučaj [[academic-integrity|akademskog integriteta]] učenika s dvosmislenim dokazima.
- Nastavni plan koji je generirala umjetna inteligencija i koji izgleda impresivno, ali pruža malo prilika učenicima za vježbu.

Neka sudionici odluče pojedinačno prije nego o tome razgovaraju s kolegama.

**3. Uključite predviđanje i povratne informacije u svoje radionice.**

Prije predstavljanja nalaza istraživanja zamolite sudionike da ih predvide.

Na primjer, u [[generative-ai-guardrails-harm-learning|eksperimentu iz matematike u srednjoj školi]], učenici su vježbali s općim chatbotom, posebno osmišljenim AI tutorom ili bez umjetne inteligencije. Koja bi skupina po mišljenju sudionika najbolje prošla na ispitu bez umjetne inteligencije? Koliko su sigurni da mogu prepoznati tekst koji je generirala umjetna inteligencija?

Ljudi su možda skloniji preispitati uvjerenje kad su najprije imali priliku prepoznati da ga zastupaju.

Vidi [[refutation-text|Tekst opovrgavanja]] i [[misconceptions|Pogrešna shvaćanja]].

**4. Razvijte [[discipline-specific-aied|predmetno specifične]] zajednice učenja.**

Nastavnik engleskog, nastavnik zavarivanja, nastavnik zdravstvene njege i nastavnik matematike mogu imati znatno različite brige u vezi s umjetnom inteligencijom.

Dajte sudionicima prilike za rad s kolegama na konkretnim problemima vezanim uz poučavanje njihovih predmeta.

**5. Nastavite s praćenjem nakon radionice.**

Na primjer, mogli biste organizirati program od tri susreta.

| Susret | Aktivnost |
| --- | --- |
| Prije semestra | Redizajnirati postojeći zadatak s kolegama. |
| Tijekom semestra | Ispitati radove učenika, njihova pitanja i neočekivane poteškoće. |
| Nakon semestra | Procijeniti rezultate, revidirati zadatak i podijeliti primjere. |

### Nešto što vrijedi preispitati

Pretpostavimo da sutra nestane svaki AI alat koji ste prošle godine pokazali na svojim radionicama.

Koliko bi onoga što su sudionici naučili još uvijek bilo korisno?

Znanje o [[assessment|dizajnu ocjenjivanja]], [[motivation|motivaciji učenika]], [[feedback|povratnim informacijama]], [[learning-theories|znanosti o učenju]], [[accessibility|pristupačnosti]], [[verify-ai-output|provjeravanju]] i [[ethics|etičkom odlučivanju]] vjerojatno bi preživjelo podosta promjena u tehnologiji.

Te bih teme učinio ponavljajućim nitima kroz cijeli program stručnog usavršavanja o umjetnoj inteligenciji.

**Vidi također**

- [[faculty-development-ai|Kako osmisliti stručno usavršavanje nastavnika o umjetnoj inteligenciji koje doista mijenja praksu?]]
- [[faculty-ai-competencies|AI kompetencije nastavnika]]
- [[educational-development|Obrazovni razvoj]]

## Ako razvijate obrazovni softver ili AI alate

**Kratka verzija.** Jedna od najvažnijih značajki obrazovnog AI alata može biti ono za što pomaže učeniku da na kraju postane sposoban bez tog alata.

### Bi li vaš proizvod prošao ovaj test?

Pretpostavimo da učenici koriste vašu obrazovnu aplikaciju cijeli semestar.

Njihovi rezultati unutar aplikacije rastu. Završavaju više aktivnosti. Kažu da im je korisna. Nastavnici kažu da im štedi vrijeme.

Zatim netko neovisno procijeni sposobnost učenika da naučeno primijene na nepoznate zadatke.

Nema razlike između učenika koji su koristili vašu aplikaciju i onih koji nisu.

Biste li svoj proizvod još uvijek smatrali uspješnim?

Možda, ovisno o njegovoj namjeni i troškovima. Ali ako tvrdite da poboljšava učenje, imate problem.

### „Kad temeljna umjetna inteligencija postane dovoljno inteligentna, imat ćemo izvrsnog tutora.”

Zamislite da zapošljavate tutora za matematiku koji može činiti sljedeće.

- Ispravno riješiti svaki zadatak u vašem udžbeniku.
- U tren oka generirati objašnjenje svakog rješenja.
- Dati učenicima potpune odgovore kad god ih zatraže.

Tutor rijetko sazna što učenici misle, ne primjećuje kad učenici postaju sve ovisniji o pomoći i nema pojma čega se učenici sjećaju s jedne sesije na drugu.

Biste li tu osobu smatrali izvrsnim tutorom?

Poznavati neki predmet i znati kako pomoći nekome drugomu da ga nauči dvije su različite kompetencije.

Ta razlika ima dugu povijest u obrazovnim istraživanjima (vidi [[tpack|pedagoško sadržajno znanje i TPACK]]).

### Svaka odluka o sučelju potencijalno je nastavna odluka

Razmotrite neke alternative dostupne kad učenik naiđe na težak zadatak.

| Značajka | Alternativa koju vrijedi istražiti |
| --- | --- |
| Pokaži odgovor | Pokaži povezani riješeni primjer |
| Generiraj objašnjenje | Najprije pitaj učenika što po njegovu mišljenju zbiva |
| Prepiši moj esej | Prepoznaj jedno područje koje treba pojašnjenje |
| Daj mi još jedan nagovještaj | Zamoli učenika da primijeni prethodni nagovještaj |
| Čestitamo! | Objasni koji je dio zaključivanja bio djelotvoran |
| Prijeđi na sljedeću lekciju | Zakaži kasniju priliku za dosjećanje i primjenu pojma |
| Prikaži ocjenu ovladanosti | Pokaži što učenik može samostalno i uz pomoć |

To su hipoteze dizajna koje vrijedi testirati. Nekim će učenicima trebati izravnija poduka, a pretvaranje svake interakcije u beskrajni niz [[socratic-method|sokratskih pitanja]] može biti frustrirajuće i nedjelotvorno.

### Razmislite o razvoju AI alata za ljude koji pomažu učenicima učiti

Jedan od zanimljivijih primjera jest [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Tutor CoPilot]].

Umjesto da zamijene ljudske tutore umjetnom inteligencijom, istraživači su razvili AI alat koji je ljudskim tutorima davao prijedloge tijekom tutorskih sesija.

U randomiziranom eksperimentu studenti čiji su tutori imali pristup alatu imali su **4 postotna boda veću vjerojatnost da pokažu ovladanost** temom na izlaznom listiću. Među studentima koji su radili s niže ocjenjenim tutorima razlika je bila 9 postotnih bodova.

To upućuje na neke zanimljive alternative razvijanju još jednog općeg studentskog chatbota.

Na primjer, što ako bi umjetna inteligencija pomogla nastavniku ili tutoru učiniti nešto od sljedećeg?

- Prepoznati temeljno pogrešno shvaćanje učenika.
- Smisliti korisno pitanje za daljnji razgovor.
- Prepoznati da nekoliko učenika ima istu poteškoću.
- Razviti drugačiji prikaz teškog pojma.
- Primijetiti koji učenici ne dobivaju prilike za sudjelovanje.

### Preispitajte što znači personalizacija

Dati svakom učeniku malo drugačije objašnjenje istog gradiva relativno je ograničen oblik [[personalized-learning|personalizacije]].

Pretpostavimo da dva učenika netočno odgovore na isti matematički zadatak.

Jedan ne razumije razlomke. Drugi razumije razlomke posve dobro, ali je pogrešno protumačio formulaciju pitanja.

Vjerojatno im trebaju različite nastavne intervencije.

Stvarno koristan [[adaptive-learning|adaptivni sustav]] trebao bi pomoći prepoznati te razlike, priznati nesigurnost svoje dijagnoze i dati učenicima i nastavnicima prilike da isprave njegove pretpostavke.

### Što biste trebali mjeriti?

Uz [[usability-research|upotrebljivost]], angažman, dovršenost i zadovoljstvo, razmislite o mjerenju sljedećeg.

- Rezultat na neovisno razvijenim procjenama.
- Zadržavanje nekoliko tjedana ili mjeseci kasnije.
- [[transfer-of-learning|Prijenos na nepoznate zadatke i situacije]].
- Promjene u količini pomoći koja je učenicima potrebna.
- Sposobnost učenika da prepoznaju vlastite pogreške.
- Razlike u ishodima među učenicima s različitim razinama prethodnog znanja, jezične vještine i [[accessibility|potreba pristupačnosti]].
- Dodatni posao koji sustav stvara nastavnicima.
- Što se događa kad sustav pruži netočne ili neprimjerene smjernice.

I dajte nastavnicima i učenicima smislenu kontrolu nad time kako sustav radi i što se događa s njihovim podacima.

**Vidi također**

- [[designing-educational-ai-software|Najbolje prakse za dizajniranje obrazovnog AI softvera]]
- [[developing-ai-tutor|Razvijanje AI tutora]]
- [[what-personalized-learning-means|Što znači personalizirano učenje?]]
- [[checking-whether-educational-ai-works|Kako provjeriti radi li obrazovna umjetna inteligencija]]
- [[pedagogical-safety|Pedagoška sigurnost]]

## Ako ste obrazovni administrator ili kreator politika

**Kratka verzija.** Prije nego potrošite znatnu svotu novca na umjetnu inteligenciju, prepoznajte obrazovni problem koji pokušavate riješiti i način na koji ćete utvrditi jeste li ga riješili. Uključite i mogućnost da bi nešto drugo osim umjetne inteligencije bila bolja investicija.

### Pretpostavimo da imate dodatnih \$100,000 za potrošiti na poboljšanje uspjeha učenika.

U što biste od sljedećeg uložili?

- AI asistenta na razini kampusa.
- Dodatne ljudske tutore.
- AI asistenta za postojeće tutore.
- Uslugu detekcije umjetne inteligencije.
- Smanjenje nastavnog opterećenja za redizajn kolegija s velikim upisom.
- Dodatno akademsko savjetovanje.
- Program stručnog usavršavanja nastavnika.
- Izvanrednu financijsku pomoć studentima.

Koje bi vam informacije trebale za tu odluku?

Sada razmotrite kako vaša institucija trenutačno odlučuje o kupnji AI proizvoda.

Uspoređuju li se alternative međusobno?

### „Trebamo strategiju za umjetnu inteligenciju.”

Vjerojatno trebate.

Mogli biste razmisliti i o tome rješavaju li vaše postojeće strategije za poboljšanje učenja, zadržavanja, pristupačnosti, pripreme za tržište rada i djelotvornosti nastavnika na odgovarajući način prilike i probleme povezane s umjetnom inteligencijom.

Na primjer, ako učenici ne koriste postojeće tutorske usluge, dostupnost AI tutora 24 sata dnevno može pomoći s poteškoćama u rasporedu.

Za učenike koji ne prepoznaju da imaju poteškoća, srame se zatražiti pomoć ili ne znaju oblikovati korisno pitanje moglo bi učiniti znatno manje.

Pružiti pristup obrazovnom resursu i postići da učenici od njega imaju koristi dva su različita problema.

Vidi [[help-seeking|Traženje pomoći]] i [[student-support-and-success|Podrška i uspjeh studenata]].

### Preispitajte kako razvijate politike o umjetnoj inteligenciji

Evo relativno jednostavnog načina za procjenu [[educational-policy-ai|politike umjetne inteligencije]] vaše institucije.

Dajte skupini studenata, nastavnika, savjetnika i administratora iste scenarije.

Na primjer, zamislite da učenik čini svako od sljedećeg.

- Koristi umjetnu inteligenciju za prijevod uputa za zadatak.
- Koristi umjetnu inteligenciju za generiranje nacrta rada.
- Koristi umjetnu inteligenciju za prepoznavanje gramatičkih pogrešaka.
- Koristi umjetnu inteligenciju za prepisivanje nekoliko odlomaka.
- Koristi umjetnu inteligenciju da objasni zašto njegov računalni program ne radi.
- Koristi umjetnu inteligenciju za generiranje pitanja za vježbu iz svojih bilježaka.
- Koristi alat za pristupačnost koji uključuje [[generative-ai|generativnu umjetnu inteligenciju]].

Zamolite sudionike da navedu je li svaka aktivnost dopuštena, zabranjena, zahtijeva otkrivanje upotrebe ili ovisi o konkretnom zadatku.

Zatim usporedite njihove odgovore.

Ako se ljudi odgovorni za razvijanje i provođenje politike ne mogu složiti oko toga kako se primjenjuje na uobičajene situacije, možda biste trebali preispitati koliko je razumno očekivati da je učenici razumiju.

### Budite posebno oprezni s automatiziranim odlukama koje utječu na učenike

AI alati potencijalno mogu pomoći u ocjenjivanju, savjetovanju, prepoznavanju učenika s poteškoćama i raspodjeli usluga podrške.

Mogu i sustavno stavljati u nepovoljan položaj određene skupine učenika.

Na primjer, u [[ai-scoring-language-bias-physics|studiji 116 pisanih objašnjenja pojmova iz fizike]] istraživači su ocijenili 11 različitih pristupa [[automated-assessment|automatiziranom ocjenjivanju]]. Svi su skloni podcjenjivati konceptualno razumijevanje u objašnjenjima niže jezične kvalitete.

Zanimljivo je da su slični problemi prepoznati i kod ljudskih ocjenjivača.

Ukupna ocjena točnosti ili slaganja može prikriti neke vrlo važne razlike u tome koga dobiva netočnu procjenu.

Za svaku upotrebu umjetne inteligencije sa značajnim posljedicama želio bih odgovore na nekoliko pitanja.

- Tko je odgovoran za pregled odluka?
- Kako učenik može dovesti u pitanje odluku ili se na nju žaliti?
- Koliko često sustav griješi i s kim?
- Koje se informacije prikupljaju i čuvaju?
- Što se događa ako učenici ne mogu ili ne žele koristiti sustav?
- Što se događa ako dobavljač promijeni uvjete, modele ili cijene?

### Neka pitanja za dobavljače AI alata

1. Što su učenici zapravo naučili kao rezultat korištenja vašeg proizvoda?
2. Kako je to učenje mjereno?
3. Što su radili učenici u usporednoj skupini?
4. Kako su učenici bili uspješni kad nisu koristili vaš proizvod?
5. Čega su se sjećali nekoliko tjedana ili mjeseci kasnije?
6. Koji su učenici imali najmanje koristi?
7. Je li itko neovisan o vašoj tvrtki ponovio nalaze?
8. Koje će nam dodatno vrijeme nastavnika, obuka, podrška i infrastruktura trebati?
9. Bismo li postigli slične rezultate nečim znatno jeftinijim?
10. Koji bi vas dokaz uvjerio da vaš proizvod nije primjeren našoj instituciji?

To posljednje pitanje moglo bi biti osobito zanimljivo.

### Nešto u što vrijedi ulagati bez obzira na to koje AI alate kupite

Dajte nastavnicima vrijeme, pomoć i prilike za rad s kolegama i instrukcionim dizajnerima na poboljšanju svojih kolegija i procjena.

Ulaganje u sposobnost nastavnika da osmisle djelotvorna iskustva učenja, procijene dokaze i primijene stručnu prosudbu može nastaviti koristiti studentima dugo nakon što vaša trenutačna pretplata na umjetnu inteligenciju istekne.

**Vidi također**

- [[institutional-ai-policy|Kako napisati i provesti institucionalnu politiku o umjetnoj inteligenciji?]]
- [[adopting-ai-options-and-issues|Opcije i pitanja u prihvaćanju umjetne inteligencije]]
- [[governance|Upravljanje umjetnom inteligencijom]]
- [[equity-in-ai-education|Pravednost u obrazovanju uz umjetnu inteligenciju]]
- [[should-we-use-ai-detectors|Trebamo li koristiti detektore umjetne inteligencije?]]

## Ako provodite obrazovna istraživanja

**Kratka verzija.** Trebalo bi nam znatno više istraživanja o tome kako ljudi uče, razvijaju stručnost, mijenjaju ponašanje i međusobno djeluju u okruženjima s umjetnom inteligencijom. Već postoji popriličan broj studija koje pokazuju da umjetna inteligencija može generirati nešto.

### Što bi se iz vaše studije moglo opravdano zaključiti?

Pretpostavimo da ste otkrili da su učenici koji koriste umjetnu inteligenciju učinili sve sljedeće.

- Riješili zadatak brže.
- Napisali kvalitetnije radove.
- Izvijestili o većem zadovoljstvu.
- Izvijestili da su naučili više.
- Dobili više ocjene iz kolegija.

Biste li opravdano mogli zaključiti da je umjetna inteligencija poboljšala učenje učenika?

Možda. Ali sve biste to mogli dobiti i u situaciji u kojoj su učenici naučili manje.

To je jedan od važnijih metodoloških problema u [[research-methods-aied|istraživanjima umjetne inteligencije u obrazovanju]].

### Preispitajte zavisnu varijablu

Razmotrite sljedeće razlike.

| Ako vas zanima… | Pazite da se ne oslonite isključivo na… | Razmislite i o mjerenju… |
| --- | --- | --- |
| Učenje | Kvaliteta rada uz pomoć umjetne inteligencije | Samostalni rezultat i odgođeno zadržavanje |
| [[critical-thinking|Kritičko mišljenje]] | Samoprocjena na skali kritičkog mišljenja | Procjena nepoznatih tvrdnji i dokaza |
| AI pismenost | Samopouzdanje u korištenje AI-ja | Prepoznavanje i ispravljanje vjerojatnih AI pogrešaka |
| Metakognicija | Percipirano poboljšanje | Točnost predviđanja vlastitog rezultata |
| Angažman | Klikovi, poruke i vrijeme na zadatku | Objašnjenja, revizije, pitanja i zaključivanje |
| [[ai-feedback-quality|Djelotvornost povratne informacije]] | Kvaliteta generirane povratne informacije | Kako učenici koriste povratnu informaciju i kako nastupaju nakon toga |
| [[creativity|Kreativnost]] | Kvaliteta generiranog proizvoda | Samostalno generiranje ideja i raznolikost kasnijih rješenja |
| Razvoj nastavnika | Pohađanje i zadovoljstvo | Promjene u [[pedagogy|nastavnoj praksi]] i [[student-experience|iskustvu studenata]] |
| Pravednost | Prosječni rezultat | Razlike u koristima, pogreškama i pristupu među skupinama |

Vidi [[self-report-measures|Samoprocjene]] i [[assessment-validity|Valjanost ocjenjivanja]].

### „Poboljšava li umjetna inteligencija učenje?”

Poboljšava li korištenje knjiga učenje?

Poboljšava li rad s drugom osobom učenje?

Poboljšava li korištenje interneta učenje?

Sva su to pitanja na koja se potencijalno može istraživački odgovoriti, premda biste mogli imati poteškoća sa smislom odgovora.

AI sustav može funkcionirati kao udžbenik, ključ odgovora, tutor, simulirani pacijent, urednik, suradnik, kalkulator, tražilica, trener ili netko tko rješava vašu domaću zadaću umjesto vas.

Ponekad u istom razgovoru.

Treba nam znatno više preciznosti o tome što ljudi rade s umjetnom inteligencijom, što bi inače radili i što se kao posljedica mijenja.

### Posvetite više pozornosti usporednom uvjetu

Pretpostavimo da AI tutor pruža učenicima individualiziranu vježbu, trenutnu povratnu informaciju, riješene primjere, nagovještaje i prilike da isprave svoje pogreške.

Učenici u usporednoj skupini slušaju predavanje.

Ako AI skupina postiže bolje rezultate, koliko se razlike može pripisati umjetnoj inteligenciji?

Što bi se dogodilo da usporednoj skupini pružite iste prilike za vježbu, povratne informacije, primjere i nagovještaje koristeći uobičajene nastavne materijale?

To je varijacija na desetljećima staru raspravu u istraživanjima obrazovne tehnologije o relativnom doprinosu nastavnih medija i nastavnih metoda.

Umjetna inteligencija znatno komplicira tu raspravu jer može dinamički sudjelovati u nastavnoj metodi i mijenjati je.

### Razmotrite neke alternativne teorijske perspektive

Velik dio rasprave o umjetnoj inteligenciji uključuje implicitnu pretpostavku da je znanje nešto što se može prenijeti s jednog sustava za obradu informacija na drugi.

Kad bi se učenje uglavnom sastojalo od primanja točnih, primjereno oblikovanih informacija, obrazovni bi problem bio znatno jednostavniji nego što jest.

Nekoliko drugih perspektiva upućuje na drugačija istraživačka pitanja.

| Teorijska perspektiva | Primjer istraživačkog pitanja |
| --- | --- |
| [[constructivist|Konstruktivizam]] | Kako pomoć umjetne inteligencije utječe na konstrukciju i reviziju vlastitih objašnjenja učenika? |
| [[sociocultural-learning|Sociokulturno učenje]] | Kako umjetna inteligencija mijenja sudjelovanje, naukovanje, dijalog i odnose unutar zajednice učenja? |
| [[distributed-cognition|Distribuirana kognicija]] | Koje sposobnosti proizlaze iz udružene aktivnosti ljudi, AI sustava i drugih resursa? |
| [[embodied-learning|Utjelovljeno učenje]] | Što se događa kad fizičko rukovanje, percepciju, eksperimentiranje i djelovanje zamijene objašnjenja jezikom? |
| [[situated-learning|Situirano učenje]] | Mogu li učenici primijeniti ono što su naučili kroz aktivnosti podržane umjetnom inteligencijom u situacijama u kojima je znanje doista potrebno? |
| [[self-determination-theory|Teorija samoodređenja]] | Pod kojim uvjetima umjetna inteligencija podržava ili narušava [[self-determination-theory|autonomiju, kompetenciju i odnose]]? |
| [[activity-theory-aied|Teorija aktivnosti]] | Kako uvođenje umjetne inteligencije mijenja ciljeve, uloge, pravila i podjelu rada unutar obrazovne aktivnosti? |

Na primjer, zamislite da nekoga pokušavate naučiti voziti bicikl isključivo kroz razgovor s iznimno obrazovanim AI tutorom.

Sada razmotrite koliko naše razumijevanje apstraktnijih pojmova (sila, ravnoteža, ubrzanje, granične vrijednosti, brzine promjene itd.) također može uključivati iskustva djelovanja na svijet i interakcije s njim.

Kako bi mogao izgledati AI tutor osmišljen iz utjelovljene ili enaktivističke perspektive?

Možda bi znatno manje vremena provodio generirajući objašnjenja, a znatno više potičući učenike da rukuju predmetima, predviđaju, promatraju pojave, testiraju ideje i preispituju svoja tumačenja.

To su teorijske i dizajnerske mogućnosti koje bih osobito želio vidjeti istražene.

### Neka istraživačka pitanja kojima bih želio posvetiti više pozornosti

- Što se događa kad učenici imaju pristup umjetnoj inteligenciji tijekom cijelog studijskog programa?
- Kako se učenici koji u početku razvijaju stručnost bez umjetne inteligencije razlikuju od onih koji je razvijaju uz opsežnu pomoć umjetne inteligencije?
- Kakvo je znanje i iskustvo potrebno za prepoznavanje pogrešaka koje je proizvela umjetna inteligencija?
- Kada [[cognitive-offloading|kognitivno rasterećenje]] oslobađa resurse za sofisticiranije razmišljanje, a kada ometa razvoj stručnosti?
- Kako umjetna inteligencija utječe na volju učenika da ustraju, traže pomoć, podnose nesigurnost i revidiraju svoja uvjerenja?
- Kako opsežna interakcija s umjetnom inteligencijom utječe na interakciju učenika s nastavnicima i drugim učenicima?
- Može li umjetna inteligencija pomoći nastavnicima da postanu djelotvorniji predavači čak i kad umjetna inteligencija više nije dostupna?
- Koje relativno jeftine intervencije bez umjetne inteligencije proizvode usporedive ili bolje obrazovne ishode?
- Kako možemo osmisliti obrazovnu umjetnu inteligenciju koja pomaže ljudima da postanu sve manje ovisni o njezinoj pomoći?
- Koje obrazovne sposobnosti postaju moguće kroz trajnu [[human-ai-collaboration|ljudsko-AI suradnju]] koje nijedna strana ne bi mogla postići sama?

To je posljednje pitanje osobito važno. Mjerenje samostalnog rezultata ključno je kad nas zanima razvoj samostalnih sposobnosti. Ono ne obuhvaća sve što bismo legitimno mogli željeti da učenici nauče o radu s drugim ljudima i tehnologijama.

Trebaju nam dobre mjere obojega.

**Vidi također**

- [[limitations-in-aied-research|Ograničenja u istraživanju umjetne inteligencije u obrazovanju]]
- [[research-gaps-aied|Značajne praznine u istraživačkoj literaturi]]
- [[evaluating-ai-interventions-methods|Evaluacija AI intervencija]]
- [[reporting-interpreting-aied-research|Najbolje prakse za izvještavanje o istraživanjima umjetne inteligencije u obrazovanju i njihovo tumačenje]]
- [[theories-and-frameworks|Teorije i okviri]]

## Nekoliko stvari koje treba imati na umu o istraživanjima umjetne inteligencije u obrazovanju

To što na neku temu postoji tisuće istraživačkih radova ne znači nužno da imamo toliko mnogo neovisnih, jednako pouzdanih dokaza koji podupiru određeni zaključak.

Neki su od tih radova eksperimenti, neki ankete, neki pregledi literature, neki opisuju razvoj novih tehnologija, neki su teorijski radovi, a neki su preprinti koji još nisu prošli recenziju.

Također, značajan dio [[history-of-aied|istraživanja umjetne inteligencije u obrazovanju prethodi izdavanju ChatGPT-a]].

Postoji nekoliko razloga za oprez pri tumačenju pojedinačnih nalaza.

- Mnoge studije uključuju relativno mali broj sudionika u određenim kolegijima ili institucijama.
- Mnoge mjere relativno kratkoročne ishode.
- Neke se snažno oslanjaju na percepciju sudionika o vlastitom učenju.
- Neke uspoređuju bitno različite nastavne pristupe.
- AI alati mogu se znatno promijeniti između provedbe studije i njezine objave.
- Učenici koji odaberu koristiti određenu tehnologiju možda se već razlikuju od onih koji je ne koriste.
- Prosječno poboljšanje može prikriti bitne razlike u tome koga ima koristi, a koga ima poteškoća.

Vidi [[limitations-in-aied-research|Ograničenja u istraživanju umjetne inteligencije u obrazovanju]] za više informacija.

Bio bih osobito oprezan s generalizacijom naslova koji govori da umjetna inteligencija poboljšava ili šteti učenju za neki postotak.

No ne moramo čekati još deset godina da bismo donosili informirane obrazovne odluke.

Već imamo desetljeća istraživanja o učenju, pamćenju, motivaciji, povratnim informacijama, vježbi, dizajnu nastave, interakciji čovjeka i računala te razvoju stručnosti koja mogu pomoći u tim odlukama.

Umjetna inteligencija nam daje neke zanimljive nove načine da ta istraživanja primijenimo, istražimo i povremeno preispitamo.

## Jedna posljednja misao

Zamislite da biste mogli dobiti sve proizvode obrazovanja nekoga drugog.

Mogli biste imati sve njegove dovršene zadatke, bilješke, istraživačke radove, računalne programe, [[technical-and-professional-writing|laboratorijska izvješća]], točne odgovore na ispitna pitanja itd.

Biste li tada imali njegovo obrazovanje?

Očito, nedostaje nekoliko prilično važnih stvari.

Sada zamislite da imate pristup nekome tko vam može pružiti dodatna objašnjenja kad god vam zatrebaju, pomoći vam uvježbati ono s čime se mučite, izazvati vaše pretpostavke, upoznati vas s alternativnim perspektivama, simulirati situacije s kojima biste se mogli susresti u karijeri i dati vam povratnu informaciju kad god pokušate nešto novo.

Što biste mogli naučiti što prije niste mogli?

Umjetna inteligencija potencijalno oba ta scenarija čini dostupnima znatno većem broju ljudi.

**Koje od tih iskustava osmišljavamo svoje obrazovne sustave da potiču, nagrađuju i omogućuju?**

## Kamo dalje

Ako želite istražiti neka istraživanja koja stoje iza ovih preporuka, mogli biste početi sa sljedećim.

- [[top-10-findings-ai-education-instructors|Deset najvažnijih nalaza istraživanja umjetne inteligencije u obrazovanju]]
- [[addressing-common-misconceptions-ai-education|Uobičajena pogrešna shvaćanja o umjetnoj inteligenciji u obrazovanju]]
- [[does-ai-help-students-learn|Pomaže li umjetna inteligencija studentima da uče?]]
- [[what-not-to-do-ai-education|Što bi edukatori trebali izbjegavati raditi s umjetnom inteligencijom?]]
- [[making-ai-better-at-supporting-learning|Kako možemo učiniti umjetnu inteligenciju boljom u podršci učenju?]]
- [[interpreting-and-applying-aied-research|Kako tumačiti i primijeniti istraživanja umjetne inteligencije u obrazovanju]]
