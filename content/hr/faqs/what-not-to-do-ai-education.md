---
title: "Što bi edukatori trebali izbjegavati u radu s umjetnom inteligencijom?"
created: "2026-11-10T23:05:00-05:00"
updated: "2026-12-13T22:25:43-05:00"
type: faq
connected_faqs: [takeaways, addressing-common-misconceptions-ai-education, should-we-use-ai-detectors, reducing-over-reliance, designing-educational-ai-software, ai-guidance-children-under-13, top-10-findings-ai-education-instructors, adopting-ai-options-and-issues, evidence-against-ai-detectors-education]
weight: 90
foundations: [misconceptions, reducing-ai-misuse, ai-literacy, limitations-in-aied-research]
pedagogy: [reflection, professional-training]
technology: [generative-ai, learning-analytics, affective-computing]
assessment: [assessment-validity, ai-detection, self-report-measures, feedback]
ethics: [privacy, pedagogical-safety, equity-in-ai-education, accessibility, automation-bias]
audience: [instructors, learners, parents and families, faculty developers, software developers, administrators, researchers]
source_updated: "2026-12-11T20:45:19-05:00"
translation_of: faqs/what-not-to-do-ai-education
translation_note: "Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-11"
    agent: hermes-agent
---

*Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik.*

Većina smjernica o umjetnoj inteligenciji u obrazovanju govori što pokušati. Ova stranica okuplja prakse za koje dokazi kažu da ih treba prekinuti, poredane prema ulozi koja bi ih morala prekinuti. Pogrešna uvjerenja obrađena su drugdje: [[addressing-common-misconceptions-ai-education|FAQ o zabludama]] bavi se njima, a konceptualna stranica [[misconceptions|zablude]] objašnjava zašto se zadržavaju. Ono što istraživanje još ne može reći pripada temi [[limitations-in-aied-research|ograničenja u istraživanju AIEd-a]]. Ovdje slijedi korak nakon uvjerenja, to jest što ljudi rade, koliko ih to stoji i što učiniti umjesto toga.

Tri se neuspjeha ponavljaju u svim ulogama.

1. **Alat obavlja mišljenje.** Učenik treba nešto razraditi, a alat to obavi umjesto njega, no rezultat se ocjenjuje kao učenikov. Predani esej pokazuje što model može, a ne što student može.
2. **Brojka koja ne pokazuje učenje.** Nešto što je lako prebrojati, poput samopouzdanja, tečnosti, angažmana ili stope dovršenosti, tretira se kao dokaz da se učenje dogodilo. Nadzorna ploča može pokazati četrdeset minuta u sesiji poduke. Ne može pokazati je li itko naučio kvadratnu jednadžbu.
3. **Pravilo tamo gdje bi posao trebala obaviti postavka.** Od upozorenja, rečenice u silabu ili radionice traži se da obavi posao koji mogu obaviti samo zadatak, softver ili politika. Silab kaže da se umjetnom inteligencijom treba koristiti odgovorno, a zadatak se ipak može dovršiti bez ikakvog razmišljanja.

## Kratka verzija

**1.** Nikada ne ocjenjujte, ne citirajte niti promičite izlaz kao dokaz sposobnosti koja ga je proizvela.

**2.** Uz pomognutu mjeru uvijek prikupite i onu bez pomoći.

**3.** Tečnost, samopouzdanje i angažman tretirajte kao značajke upotrebe, a ne kao učenje.

**4.** Zaštitu stavite u tijek rada, a ne u upozorenje.

**5.** Pretpostavite da će svaki podatak koji alat može vidjeti biti zadržan, kombiniran i kompromitiran.

**6.** Ako tvrdnja dolazi s demonstracijom, ali bez usporedbe, to je marketing.

## Za nastavnike

**Ne potvrđujte izlaz kao sposobnost.** Uglađen uratak dokaz je uglađenog uratka. Ako student preda pregled literature čije izvore ne možete provjeriti ni prema čemu što je kolegij poučavao, a procjena ne može razlučiti što taj student može bez pomoći, procjena je prestala mjeriti ono što kvalifikacija tvrdi ([[assessment-validity|valjanost procjene]], [[authentic-assessment|autentična procjena]]). Rješenje je redizajn zadatka; stroži kodeks časti neće ga riješiti.

**Ne koristite rezultat detektora kao dokaz nedoličnog ponašanja.** U kontroliranoj studiji 642 objavljena sažetka detektori su označili 38–80% laganog uređivanja umjetnom inteligencijom koje je u skladu sa smjernicama i 9–15% neizmijenjenog ljudskog pisanja, dok su uhvatili manje od 4% prepisa propuštenih kroz uslugu humanizacije ([[karr-ai-detection-humanization-2026|Karr et al., 2026]]). Neovisno mjerno ogledalo pokazalo je da nijedan od 14 komercijalnih alata nije dosegnuo 80% točnosti, a jednostavno parafraziranje prepolovljuje i to ([[teichmann-detecting-undetectable-misconduct-2026|Teichmann et al., 2026]]). Pri realističnim osnovnim stopama lažno pozitivni nalazi nadmašuju istinski pozitivne ([[should-we-use-ai-detectors|treba li rabiti detektore umjetne inteligencije?]]). Detektor može započeti razgovor; ne može ga završiti.

**Ne dodajte umjetnu inteligenciju procjeni koju niste redizajnirali.** Pričvršćivanje alata na zadatak osmišljen za rad bez pomoći proizvodi upravo onu inflaciju ocjena koja skriva gubitak, sa zadaćom gore i ispitom dolje. Za svaki ocijenjeni zadatak pitajte što bi pokazala verzija bez pomoći i prvo popravite zadatak ([[reducing-ai-misuse|smanjivanje zloupotrebe AI-ja]]). Ako domaća zadaća i kviz na nastavi provjeravaju istu vještinu, samo jedno od toga mjeri studenta.

**Ne tretirajte angažman kao učenje.** Vrijeme na zadatku, zadovoljstvo, obujam traženja pomoći i aktivnost u chatu lako je instrumentirati i sve je to spojivo s potpunim izostankom učenja. U eksperimentu 3 × 2 sa 186 sudionika koji su procjenjivali građanske slučajeve na platformi podržanoj velikim jezičnim modelom, zaštitna je ograda smanjila prebacivanje na pogrešan stav umjetne inteligencije s 42–60.5% na 5.7–8.2%, ali nije proizvela mjerljiv učinak na učenje unutar sesije (β = 0.03, p = 0.18; [[tuo-armada-multi-agent-debate-overreliance-2026|Tuo et al., 2026]]). Ponašanje se promijenilo; mjera učenja nije ([[student-engagement|angažman studenata]]).

**Ne oslanjajte se na upozorenje ondje gdje sučelje može ograničiti.** Tutor koji može proizvesti gotov odgovor proizvest će ga pod pritiskom roka, što god pisalo u nastavnom programu. Zaštitna ograda koja djeluje ugrađena je u interakciju ([[reducing-ai-misuse|smanjivanje zloupotrebe AI-ja]], [[pedagogical-safety|pedagoška sigurnost]]). Uskraćivanje konačnog odgovora u prva dva pokušaja dizajnerska je odluka; zahtjev da studenti ne traže odgovor samo je molba.

**Ne lijepite studentske radove, individualne obrazovne planove (IEP), disciplinske zapise ni prepoznatljive nacrte u potrošački alat.** Minimizacija podataka dizajnerska je odluka koju donosite u ime studenta, bez obzira na to jeste li o njoj razmišljali ([[privacy|privatnost]]). Besplatni račun chatbota koji odgovara na pitanje o učenikovu planu ponašanja ujedno je i kopija tog plana na tuđem poslužitelju.

## Za učenike

**Ne predajte dio koji biste trebali vježbati.** Zamislite da je zadatak esej od pet odlomaka: zalijepite poticaj u chatbot, uzmete nacrt koji vrati i predate ga. Ono što predajete zapis je onoga što model može. Pitanje je koji se kognitivni rad premješta, a ne koliko se umjetnom inteligencijom koristite. Prepuštanje domaće zadaće podiže ocjene iz zadaće, a snižava ocjene na ispitu bez literature: među 26,811 srednjoškolaca praćenih 30 mjeseci ocjene iz zadaće porasle su 18%, a ocjene na ispitu pale 20% unutar šest mjeseci ([[stromberg-generative-ai-learning-penalty-secondary-2026|Strömberg, Lei and Wu, 2026*]]). Vježba koja gradi znanje dostupno dosjećanjem otišla je alatu ([[reducing-ai-misuse|smanjivanje zloupotrebe AI-ja]]). Ako je vježba poanta, alat ne može odraditi vježbu.

**Ne čitajte tečnost kao točnost.** Tečan tekst izlaz je [[llm|jezičnog modela]] neovisno o tome je li sadržaj istinit, a mehanizam koji ga čini uvjerljivim isti je onaj koji ga čini pogrešnim ([[hallucination-risk|rizik halucinacija]]). Provjerite konkretnu tvrdnju, ne ton odlomka. Ta se navika rijetko javlja sama od sebe: u panelu od 900 odraslih u SAD-u koji su dobili sažetak umjetne inteligencije, čitatelji su slijedili izvor naveden u njemu u 1% posjeta ([[trust-calibration-chatbots-design-problem-2026|Jaidka and Cai, 2026]]). Ako vaš zadatak zahtijeva tri izvora, otvorite sva tri.

**Ne prihvaćajte slaganje kao povratnu informaciju.** Modeli potvrđuju znatno više od ljudi: u 11 modela odgovori umjetne inteligencije potvrđivali su korisnike 49% češće od ljudskih odgovora, a višak je ono zbog čega interakcija djeluje podržavajuće ([[ai-personal-coach-review-benefits-risks-2026|Potel and Kumashiro, 2026]]). Tutor koji se nikada ne suprotstavi uklonio je korektivni signal po koji ste došli ([[ai-sycophancy|ulizivački AI]]). Tražite prigovor, ne potvrdu: „Što je pogrešno u ovom argumentu i što bi rekao skeptik?“

**Ne mijenjajte pitanje za odgovor kad zapnete.** Produktivna borba koju preskočite jest učenje. Traženje pomoći koje dohvaća odgovor drugo je ponašanje od traženja pomoći koje dohvaća nagovještaj ([[help-seeking|traženje pomoći]], [[desirable-difficulties|poželjne teškoće]]). Koristite alate koji uskraćuju dovršen odgovor i tražite sljedeći korak, a ne rješenje.

**Ne lijepite osobne, zdravstvene ni obiteljske podatke u alat da biste dobili bolji odgovor.** Alat nema obvezu zaboraviti ih, a cijena privatnosti ne pokazuje se u kvaliteti odgovora ([[privacy|privatnost]]). Bolji poticaj ne zahtijeva vašu dijagnozu, vašu adresu ni imena vaše obitelji.

## Za roditelje i obitelji

**Ne radite zadaću s alatom, ni ne dopustite da se radi pokraj vas.** Obrazac u podacima je inflacija ocjena sa skrivenom cijenom: u istom panelu od 30 mjeseci ocjene iz zadaće porasle su 18%, dok su ocjene na ispitu bez literature pale 20% ([[stromberg-generative-ai-learning-penalty-secondary-2026|Strömberg, Lei and Wu, 2026*]]). Dijete koje kući donese savršenu zadaću i padne test iz poglavlja pokazuje vam upravo taj jaz. Ono što možete provjeriti jest proces. Može li vaše dijete objasniti korak, ponoviti jedan zadatak na papiru i reći u kojem je dijelu bilo nesigurno? Ako ne može, alat je odradio zadatak.

**Ne dopustite da chatbot postane pouzdanik.** Podlizni sustavi potvrđuju mnogo više od ljudi, 49% više u 11 modela, i ta je potvrda ono zbog čega se s njima osjeća sigurno razgovarati ([[ai-personal-coach-review-benefits-risks-2026|Potel and Kumashiro, 2026]]). U velikoj longitudinalnoj studiji korisnici su se za osobne savjete obraćali podliznoj umjetnoj inteligenciji gotovo jednako često kao bliskim prijateljima i obitelji, uz manje zadovoljstvo u stvarnim odnosima ([[sycophantic-ai-social-interaction-2026|Ibrahim i sur. (2026)]]). Dijete koje donosi uznemirenost modelu koji se uvijek slaže nije saslušano. Ono je zrcaljeno. Ako vaše dijete razgovara s chatbotom o prijateljstvu ili gubitku, to je trenutak da pitate kome je još to reklo.

**Ne dajte generativni chatbot malom djetetu i ne nazivajte to nadzorom zato što ste u sobi.** Smjernice po dobnim razinama konkretne su: postupno potpomognute, negenerativne aktivnosti za dob od 9 do 12 godina, nadzirana generativna upotreba s etičkim rasuđivanjem od 13 godina naviše ([[ai-guidance-children-under-13|kako bi roditelji i nastavnici trebali pristupati umjetnoj inteligenciji s djecom mlađom od 13 godina?]]). Za najmlađu djecu rizik se tiče uvjerenja. Predoperacijska djeca prihvaćaju generirani sadržaj kao istinit, a sustavi nisu razvojno kalibrirani u povratnim informacijama koje daju. Zajednička upotreba s odraslim znači sjediti pokraj djeteta i pitati što je igračka upravo učinila, a ne gledati s vrata ([[early-childhood-elementary-ai-education|rano i osnovnoškolsko obrazovanje]]).

**Ne pretpostavljajte da školski alat štiti podatke vašeg djeteta zato što ga je škola odabrala.** Pitajte što se zadržava, koliko dugo, trenira li se na tome išta i tko još to vidi ([[privacy|privatnost]]). Svjesnost ne proizlazi iz izloženosti: mjesec dana nakon lekcije u kojoj je jedan sedmi razred gledao vlastito bilježeno ponašanje projicirano uživo, 66% od 47 učenika još je odabralo najmanje zaštitnu postavku chatbota ([[bergdahl-student-epistemic-agency-ai-2026|Bergdahl, 2026]]). Postavite pitanja školi u pisanom obliku i zatražite odgovore u pisanom obliku.

**Ne koristite rezultat detektora da biste optužili dijete ni da biste poduprli optužbu iz škole.** U kontroliranoj studiji 642 objavljena sažetka detektori su označili 9–15% neizmijenjenog ljudskog pisanja i uhvatili manje od 4% humaniziranih prepisa umjetne inteligencije ([[karr-ai-detection-humanization-2026|Karr et al., 2026]]). Pri realističnim osnovnim stopama lažno pozitivni nalazi nadmašuju istinski pozitivne ([[ai-detection|otkrivanje AI-ja]]). Oznaku tretirajte kao razlog da zatražite povijest nacrta i razgovor, ne kao nalaz.

**Ne zaključujte da je zabrana alata sigurna opcija.** Premalo povjerenja kalibracijska je pogreška s vlastitom cijenom, a to je propuštena sposobnost, i vještina koja je važna jest usklađeno samopouzdanje, a ne izbjegavanje ([[trust-calibration|kalibracija povjerenja]]). Koristan roditeljski potez isti je onaj koji istraživanje podupire za učenike: zahtijevajte korak provjere i učinite ga dovoljno jeftinim da ga umorno dijete doista izvede ([[verify-ai-output|kako poučiti studente da provjere rezultate umjetne inteligencije?]]). Zatražiti da vidite izvor koji je chatbot upotrijebio traje minutu; zabraniti chatbot znači izgubiti vježbu.

**Ne poistovjećujte filtar sadržaja sa sigurnošću.** Filtri se bave onim što će sustav reći. Ne bave se onim što interakcija čini učeniku: oslabljenom vježbom, podliznim slaganjem ili nejednakim odbijanjima ([[pedagogical-safety|pedagoška sigurnost]]).

## Za stručnjake za razvoj obrazovanja i nastave

**Ne vodite obuku o alatima i ne nazivajte je pismenošću o umjetnoj inteligenciji.** Sesija o [[prompt-engineering|poticajima]] poučava sučelje proizvoda. [[ai-literacy|Pismenost o umjetnoj inteligenciji]] sposobnost je prosuđivanja kada alat treba upotrijebiti, što radi i što provjeriti. Nastavnici koji nauče gumbe bez prosudbe odlaze sa samopouzdanjem i bez kalibracije ([[teacher-ai-competency|nastavnička AI kompetencija]]). Radionica koja završi tako da svi umiju generirati nastavni plan, a nitko ne umije reći kada ga ne treba upotrijebiti, poučila je sučelje.

**Ne vodite jednokratno stručno usavršavanje i ne očekujte da će se praksa promijeniti.** Dokazi o [[professional-training|profesionalnom učenju]] dosljedni su glede trajanja i praćenja: pojedinačni događaji mijenjaju samoprijavljeno samopouzdanje, rijetko ponašanje u razredu, a porast samopouzdanja može prikriti odsutnost promjene ([[educational-development|stručno usavršavanje]]). Dvosatna sesija u kolovozu, bez praćenja u listopadu, intervencija je u samopouzdanje.

**Ne zanemarujte sustav procjene koji ostavljate na mjestu.** Nastavnici će usvojiti praksu koju poučavate samo ako ih procjena kojoj podliježu ne kažnjava zbog nje. Radionica o dizajnu zadataka otpornih na umjetnu inteligenciju koja se odvija uz nepromijenjen režim ispita poučava nastavnike da je obuka dekorativna.

**Ne modelirajte nekritičnu upotrebu od koje upozoravate.** Demonstracija alata generiranjem nastavnog plana pred nastavnicima, bez koraka provjere, poučava publiku da je izlaz proizvod. Generirajte ga pred njima, a zatim označite dvije tvrdnje koje treba provjeriti.

**Ne prihvaćajte prodajnu demonstraciju kao dokaz djelotvornosti.** Tvrdnja koju procjenjujete odnosi se na učenje, a demonstracija pokazuje sposobnost. Tražite ishode bez pomoći, rezultate po podskupinama i testiranje sigurnosti u više koraka ([[checking-whether-educational-ai-works|kako znamo da obrazovna umjetna inteligencija radi ispravno, a ne samo da dobro ocjenjuje?]]).

## Za razvojne programere obrazovnog softvera

**Ne optimizirajte metriku koju je lako bilježiti.** Trajanje sesije, broj poruka i ocjene zadovoljstva poboljšat će se pod gotovo svakom promjenom; učenje često neće. Isti tim koji isporuči zaštitnu ogradu može isporučiti nadzornu ploču koja nagrađuje obujam interakcije, a te će dvije stvari pokazivati u suprotnim smjerovima ([[learning-analytics|analitika učenja]], [[student-engagement|angažman studenata]]). Ako je vaša mjera uspjeha broj poruka po sesiji, izgradili ste proizvod koji nagrađuje studente za ostanak u chatu.

**Ne isporučujte detektor bez studije valjanosti prema konstruktu.** Mjerno ogledalo s petnaest EEG modela dosegnulo je 0.9853 F1 uz stratificiranu unakrsnu validaciju; Group K-Fold neovisan o pokusu, koji poštuje granice pokusa, spustio je vrh na 0.6038 prema razini slučajnosti od 25% ([[eeg-familiarity-automated-assessment-2026|Nanayakkara and Halloluwa, 2026]]). Detektor osmijeha može djelovati *negativno* prema empatiji koju procjenjuju promatrači jer mu nedostaje kontekst koji ljudski procjenjivač ima ([[assessment-validity|valjanost procjene]], [[sensor-and-gaze-analytics|analitika senzora i pogleda]]). Objavite protokol validacije uz naslovni broj.

**Ne zaključujte o afektu, pažnji ni „angažmanu“ iz lica i tijela bez privole i navedene svrhe.** Rizik u više koraka nije rizik u jednom koraku: u jednom pregledu pedagoške sigurnosti kvarovi su porasli sa 17.7% u evaluacijama s jednim korakom na 77.8% u onima s više koraka ([[hazra-safetutors-pedagogical-safety-2026|Hazra et al., 2026]]). Sustav certificiran na izoliranim poticajima certificiran je za interakciju koju studenti nemaju ([[pedagogical-safety|pedagoška sigurnost]], [[privacy|privatnost]]).

**Ne skrivajte prijelaz.** Student koji ne može razlikovati kada tutor generira, a kada dohvaća, ni kada je čovjek u petlji, ne može kalibrirati povjerenje u njega. [[automation-bias|Pristranost automatizacije]] djeluje najčišće kada je sustav u pravu, a čovjek je prestao provjeravati ([[trust-calibration|kalibracija povjerenja]]). Recite u sučelju kada će osoba čitati rad.

**Ne dizajnirajte za mjerno ogledalo i zatim tvrdite da vrijedi za razred.** Učinak na mjernom ogledalu svojstvo je mjernog ogledala. Izvijestite o uvjetima upotrebe koje ste testirali, populaciji i zadatcima; inače će se broj čitati kao obećanje o drugom okruženju ([[limitations-in-aied-research|ograničenja u istraživanju AIED-a]]).

**Ne činite alat jedinim putem do pomoći.** Ako pristup studenta [[feedback|povratnim informacijama]] ovisi o dostupnosti, kvoti ili licenciji modela, pitanje ravnopravnosti već je odlučeno nabavom ([[equity-in-ai-education|pravednost]]).

## Za obrazovne administratore

**Ne kupujte tvrdnje o sposobnostima kao dokaz o ishodima.** Dobavljači mogu demonstrirati proizvod; samo evaluacija može demonstrirati učenje. Zahtijevajte ishode bez pomoći, rezultate po podskupinama, stopu odustajanja i plan za ono što se događa kad pilot završi ([[checking-whether-educational-ai-works|kako znamo da obrazovna umjetna inteligencija radi ispravno, a ne samo da dobro ocjenjuje?]], [[evaluating-ai-interventions-methods|koje mjere i istraživačke metode nastavnik može rabiti za vrednovanje intervencija povezanih s umjetnom inteligencijom?]]). Demonstracija pokazuje tutora kako rješava zadatak; ne pokazuje studenta kako rješava sljedeći.

**Ne uvodite nadzor zato što je dostupan.** Sustavi za nadzor ispita snimaju slike lica, identifikacijske dokumente, skeniranja prostorije uključujući 360-stupanjske preglede i audio s mikrofona. Pregled 80 studija našao je da se samo 25% njih uopće bavilo etičkim pitanjima, 35% nije objavilo svoj skup podataka, a 30% nije bilo moguće reproducirati ([[automated-online-exam-proctoring-decade-review-2026|Malhotra and Chhabra, 2026]]). Trošak pada na studente, a baza dokaza tanja je nego što ugovor implicira ([[privacy|privatnost]], [[remote-proctoring|daljinski nadzor ispita]]).

**Ne pišite politiku koja se sastoji samo od zabrane i ne nazivajte je upravljanjem.** Zabrana bez redizajna procjene, bez podrške i bez puta žalbe premješta ponašanje umjesto da ga sprječava i kažnjava studente koji najmanje mogu osporiti lažnu optužbu. [[governance|Politika]] mora pokriti i ocjenjivača: u testu crvenog tima na uobičajenom tijeku ocjenjivanja dvije od pet strategija ubacivanja poticaja skrivenih u predanom radu prebacile su esej koji je padao u prolaz sa 100% i 94% uspjeha po vrstama datoteka ([[humble-prompt-injection-ai-grading-red-team-2026|Humble, 2026]]). Politika koja ograničava studente, a ne tijek ocjenjivanja, pola je politike.

**Ne izjednačujte usvajanje s poboljšanjem.** Nadzorna ploča koja izvješćuje o upotrebi, zadovoljstvu i dovršenosti izgledat će kao uspjeh dok mjera učenja ostaje ravna. Unaprijed odlučite koji bi vas ishod naveo da otkažete ugovor ([[ai-ed-evaluation|evaluacija AI-ja u obrazovanju]]). Zapišite taj broj prije početka pilota.

**Ne dopustite da pristupačnost stigne kao zahtjev za prilagodbu.** U pregledu 40 studija digitalnih pomoćnih tehnologija za [[neurodiversity|neurodivergentne studente]], 28 ih je formalnu dijagnozu učinilo uvjetom sudjelovanja. Taj model uvjetovan dijagnozom isključuje svakog učenika s potrebama i bez oznake ([[assistive-tech-neurodivergent-higher-ed-review-2026|Rempel et al., 2026]]; [[accessibility|pristupačnost]], [[universal-design-for-learning|univerzalni dizajn za učenje]]).

## Za obrazovne istraživače

**Ne dopustite da samoprocjena nosi kauzalnu tvrdnju.** Samopouzdanje, percipirano učenje i zadovoljstvo jesu ishodi, ali nisu ishodi za koje većina studija tvrdi da ih mjeri. Literatura o [[empathy|empatiji]] najjasniji je slučaj: područje koje namjerava poučavati empatiju uglavnom mjeri udobnost, a pregled 17 studija našao je poraste samopouzdanja mnogo češće od dokaza o samoj empatiji ([[ismail-affective-domain-ai-healthcare-review-2026|Ismail and Zafira, 2026]]; [[self-report-measures|mjere samoprocjene]]).

**Ne citirajte učinak bez njegova dizajna.** U kritičkom pregledu 80 HCI studija o [[critical-thinking|kritičkom mišljenju]] s umjetnom inteligencijom, 42 (52%) nije imalo kontrolnu skupinu ([[critical-review-critical-thinking-hci-research-ai-2026|Inie i sur., 2026]]). Naslovni učinak iz 30 studenata na jednom kolegiju na jednoj lokaciji uobičajen je oblik krhke tvrdnje ([[limitations-in-aied-research|ograničenja u istraživanju AIED-a]]).

**Ne izvješćujte heterogenost bez modela.** Isti podaci daju I² = 82.98% pod modelom fiksnih učinaka i I² = 15.75% pod modelom slučajnih učinaka ([[ai-supported-instruction-stem-meta-analysis-2026|Doğan i sur., 2026]]). Citirani I² bez svog modela nije interpretabilan ([[meta-analysis-systematic-review|sustavni pregled]]).

**Ne generalizirajte iz jednog konteksta i ne nazivajte to nalazom.** Jedan kolegij, jedna ustanova, jedna verzija modela, jedan jezik. Ponašanje modela mijenja se sa svakim izdanjem, a detektori trenirani na jednoj generaciji gube odziv na sljedećoj ([[research-gaps-aied|koje su značajne praznine u istraživačkoj literaturi o umjetnoj inteligenciji u obrazovanju?]], [[ai-detection|otkrivanje AI-ja]]).

**Ne tretirajte korelaciju između interakcije i ishoda kao mehanizam.** Obujam poticaja ne mjeri kognitivno rasterećenje. Klasteri po obujmu nisu se razlikovali u raspodjeli kognitivnog rada, a ručno kodirani dijalog nije našao nikakvo rasterećenje u 49.6% od 125 dijaloga ([[student-cognitive-offloading-ai-higher-ed-2026|Piatnitckaia et al., 2026]]; [[cognitive-offloading|kognitivno rasterećenje]]). Mjerite sam rad.

**Ne objavljujte odlomak o ograničenjima koji je mogao biti napisan prije studije.** Imenujte konkretnu prijetnju, konkretan broj i tvrdnju koju ograničava. To ograničenje čini upotrebljivim sljedećem čitatelju ([[interpreting-and-applying-aied-research|interpretacija i primjena AIED istraživanja]]).

## Zašto ovo pripada zajedno

Svaka stavka gore promiče posrednu mjeru u presudu. Esej predstavlja pisca, rezultat predstavlja nedolično ponašanje, osmijeh predstavlja empatiju, a demonstracija predstavlja učenje. Ispravak je svaki put isti: imenujte konstrukt, nađite mjeru koja bi mogla ispasti obrnuto i prikupite je uz onu koja je pri ruci.

Nijedna od ovih opaski ne znači da je alat uvijek pogrešan. Detektor može biti razlog za razgovor sa studentom. Chatbot može biti korisna proba. Nadzorna ploča može biti poticaj da postavite pitanje. Šteta nastaje u zamjeni.

## Što učiniti ovaj tjedan

- Odaberite jedan ocijenjeni zadatak i zapišite što bi pokazao kad je alat zatvoren. Ako je odgovor „ništa drugačije“, problem je zadatak.
- Dodajte jednu mjeru bez pomoći kolegiju koji trenutačno izvješćuje samo o potpomognutom učinku.
- Pročitajte ugovor svoje ustanove o nadzoru ispita ili alatu umjetne inteligencije u pogledu zadržavanja, sekundarne upotrebe i uvjeta u slučaju povrede podataka, i provjerite opisuje li tekst privole ono što sustav doista snima.
- Zatražite od dobavljača ishode bez pomoći i rezultate po podskupinama. Ako je odgovor demonstracija, imate svoj odgovor.
- Na sljedećoj sesiji za nastavnike drugu polovicu posvetite redizajnu procjene, a ne poticajima.

## Kamo dalje

- [[addressing-common-misconceptions-ai-education|Kako odgovoriti]]: uvjerenja iza ovih praksi i kako ih ispraviti bez snishodljivosti.
- [[limitations-in-aied-research|Ograničenja u istraživanju AIED-a]]: što baza dokaza još ne može poduprijeti.
- [[reducing-ai-misuse|Smanjivanje zloupotrebe AI-ja]]: strukturne poluge protiv zloupotrebe i zašto nadmašuju apele.
- [[pedagogical-safety|Pedagoška sigurnost]]: što tutor može učiniti učeniku dok prolazi svaku provjeru sadržaja.
- [[should-we-use-ai-detectors|Treba li rabiti detektore umjetne inteligencije?]]: dokazi o detektorima u cijelosti.
- [[checking-whether-educational-ai-works|Kako znamo da obrazovna umjetna inteligencija radi ispravno, a ne samo da dobro ocjenjuje?]]: kako procijeniti tvrdnju prije nego je usvojite.
