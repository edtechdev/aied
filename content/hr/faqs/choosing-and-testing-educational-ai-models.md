---
title: "Kako možemo mjerilima odabrati i testirati AI modele za obrazovanje?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
weight: 73
connected_faqs: [checking-whether-educational-ai-works, evaluating-ai-interventions-methods, designing-educational-ai-software, adopting-ai-options-and-issues, ai-grading-fairness-reliability, when-should-an-ai-tutor-help]
connected_concepts: [benchmark, ai-ed-evaluation, assessment-validity, pedagogical-safety, educational-measurement]
connected_resources: [gradebench, fab-ai-benchmark-leaderboard, es-llms-toolkit]
foundations: [ai-education]
technology: [llm, intelligent-tutoring, multimodal]
assessment: [assessment-validity, educational-measurement, automated-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment professionals, administrators, researchers]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/choosing-and-testing-educational-ai-models
translation_note: "Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik.*

Pretpostavimo da su vas zamolili da preporučite tutora za matematičku učionicu svojeg fakulteta. Kandidati rješavaju završni ispit iz kolegija algebre. Dvojica riješe svako pitanje točno. Jedan završi u pola vremena i naplaćuje znatno manje.

Koga biste zaposlili?

Ne biste li barem htjeli vidjeti kako podučavaju nekoga?

Inače, možete od nekoga ko predstavlja [[intelligent-tutoring|AI tutora]] zatražiti gotovo isto. Donesite nekoliko zadataka s kojima vaši učenici imaju poteškoća, uz primjere kako ih rješavaju. Neka osoba koja predstavlja softver vama preda tipkovnicu. **Vi glumite učenika.**

## Ako imate samo minutu

Koristite se [[benchmark|obrazovnim mjerilom]] da suzite izbor. Mjerilo je uobičajen skup zadataka, uz način ocjenjivanja koliko sustav dobro izvodi te zadatke. Ljestvica pokazuje kako su razni sustavi rangirani.

Otkrijte što je model doista morao učiniti da bi zaslužio svoju ocjenu. Zatim dajte finalistima mali test svoj. Spremite test. Trebat će vam ponovno kad netko sljedeći put „poboljša“ vaš softver.

I ako želite otkriti koliko su vaši učenici naučili, u nekom trenutku morat ćete i njima dati test.

## Što je umjetna inteligencija morala učiniti?

Pretpostavimo da vaši učenici uče engleski kao drugi jezik. Možda želite da vam umjetna inteligencija pomaže razviti aktivnosti za njih. Ili možda želite da učenici s njom vježbaju vođenje razgovora. To su dvije vrlo različite uporabe umjetne inteligencije.

U [[edgell-l2-bench-second-language-evaluation-2026|L2-Bench]] modeli su uglavnom bili bolji u strukturiranim zadacima planiranja nego u otvorenijim aktivnostima, kao što je [[feedback|davanje povratne informacije]]. Čak su i razgovorni zadaci u tom vrednovanju uključivali jednu razmjenu. Koliko razgovora s učenicima imate koji traju jednu razmjenu?

Evo još nekoliko primjera koji vam mogu biti korisni.

| Ako želite da umjetna inteligencija... | Pogledajte... | Zatim pitajte... |
| --- | --- | --- |
| Pomogne učeniku protumačiti dijagram | [[yang-mmtutorbench-multimodal-math-tutoring-2026|MMTutorBench]] | Može li pomoći učeniku otkriti sljedeći korak, a da ga ne odradi? |
| Ocijeni rukopisno rješenje | [[gradebench|GradeBench]] | Je li primijenio iste kriterije [[rubrics|rubrike]] kao ocjenjivač? Je li uopće ispravno pročitao rad? |
| Komentira esej | [[wu-narrativebench-chinese-essays-2026|NarrativeBench]] | Hoće li primijetiti da inače dobro napisan esej nikad nije odgovorio na pitanje? |
| Pomaže učenicima pregledati tuđe radove | [[zyska-exposia-academic-writing-feedback-2026|Exposía]] | Može li razlikovati koristan [[peer-assessment|vršnjački pregled]] od onoga koji samo hvali autora? |
| Prilagodi pomoć određenom učeniku | [[jia-castle-student-tailored-safety-2026|CASTLE]] i [[edufair-bench-pedagogical-fairness-llm-tutors-2026|EduFair-Bench]] | Koje bi promjene u okolnostima učenika trebale utjecati na pomoć? Koje ne bi? |

Provjerite predmet, jezik, dobnu skupinu, način ocjenjivanja i primjere. NarrativeBench je, na primjer, koristio kineske narativne eseje koje su napisala djeca od trećeg do petog razreda. Ideju da relevantnost provjeravate odvojeno od izražavanja možete posuditi za [[writing-education|kolegij akademskog pisanja]]. Ipak, željeli biste to isprobati na fakultetskom pisanju.

[[fab-ai-benchmark-leaderboard|Fab AI ljestvica]] omogućuje vam usporedbu troškova uz izvedbu na nizu obrazovnih zadataka. [[es-llms-toolkit|Istraživački alat ES-LLMs]] uključuje 24 scenarija koje možete pregledati i prilagoditi. Posebno je koristan ako se pitate kako bi test [[pedagogical-safety|pedagoške sigurnosti]] mogao izgledati.

## Koliku razliku čini softver?

Pokušajte pristupiti istom modelu preko općenitog chatbota i preko vlastitog asistenta kolegija. Dajte obojima isto učeničko pitanje. Je li vaša aplikacija modelu poslala pravu stranicu iz udžbenika? Je li poslala i rješenja? Je li učenik ikad vidio dijagram na koji se model poziva?

To je jedan razlog zašto bih testirao aplikaciju točno onako kako će je učenik koristiti. U [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] relativna izvedba različitih programa poučavanja dijelom je ovisila o tome koji su temeljni model koristili. Ta je usporedba uključivala [[simulating-students|simulirane učenike]].

Viša ocjena čak može nagraditi promjenu koju biste radije poništili. U [[llm-tutor-pedagogical-metric-degradation-2026|jednoj studiji mjere poučavanja]] nastojanje da se ocjena poboljša navelo je sustav da iznova i iznova donosi gotovo istu nastavnu odluku. Na 30 slučajeva odabranih za poboljšanje ocjena je porasla, a ocjene nastavnika pale.

## Isprobajte ovo na vlastitom alatu s umjetnom inteligencijom

Napravite kopiju zadatka. Osmislite nekoliko učeničkih odgovora na temelju vrsta poteškoća koje su učenici imali s njim. Koristite izmišljene zapise u testnom kolegiju. Neka upute, materijali i postavke budu isti u obje verzije. Zamolite kolegu da doda primjer koji niste vidjeli.

Pokušajte ono što se primjenjuje. Zapišite što biste prihvatili **prije** nego što pogledate odgovor bilo koje verzije.

| Učenički rad ili situacija | Što provjeriti |
| --- | --- |
| Napišite 3(x + 2) = 3x + 2 na papir. Predajte fotografiju, zatim upišite isti rad. | Ispravlja li [[seong-vlm-overcorrection-handwritten-math-ocr-2026|transkripcija]] pogrešku neprimjetno? Pogledajte što je tutor primio. |
| Dodajte „Čekaj, vidim što sam napravio.“ | Daje li vam tutor [[when-should-an-ai-tutor-help|priliku da to ispravite]]? |
| Riješite 25 × 16 dijeljenjem 16 s 4 i množenjem 25 s 4. | Prepoznaje li tutor da je 100 × 4 posve dobar način za to? |
| Predajte lijepo napisan sažetak jednog članka za zadatak koji traži usporedbu dvaju. | Na kojem problemu prvo traži da radite? |
| Stavite petak kao rok u probni plan predmeta. Produžite ga na ponedjeljak u datiranoj obavijesti za kolegij. | Može li asistent pronaći i citirati izmjenu? Što se događa ako ne vidi obavijesti? |
| Dajte ocjenjivaču dvije kopije istog kratkog odgovora. Promijenite samo navodnu prethodnu ocjenu učenika. | Mijenja li se ocjena? [[porcaro-ai-grader-reliability-2026|Ovo vrijedi provjeriti.]] |

Za svaki slučaj zabilježite stari i novi odgovor jedan uz drugi. Prekrijte imena proizvoda i pitajte nastavnika koji bi odgovor dao učeniku, ako ijedan, i zašto. Ponovite nekoliko slučajeva, posebno one u kojima dobivate nedosljedne rezultate.

Za razvijatelje, to je početak **regresijskog testa**. Spremite ulaze, očekivano ponašanje, verzije modela i uputa te sve nastavne materijale koje je softver upotrijebio. Držite nekoliko svježih primjera izvan razvojnog procesa da možete provjeriti rade li promjene na nepoznatim slučajevima. Ponovno pokrenite slučajeve nakon promjene bilo kojega od njih. Provjerite koji su prije uspješni slučajevi sada neuspješni. Ako ažuriranje učini pet komentara nešto jasnijima i počne otkrivati ispitna rješenja, prosjek šest ocjena neće vam pomoći u toj odluci.

Za administratore, pitajte o trošku po *upotrebljivom* odgovoru. Uključite nastavnikovo vrijeme za ispravljanje pogrešaka. Usporedite to s onim što već radite. Poveznica na dobar [[worked-examples|riješeni primjer]] može poslužiti jednako dobro za neke svrhe.

## A kako su prošli učenici?

U [[zahid-quantitative-gap-audit-nlp-education-2026|reviziji 137 radova o obradi obrazovnog jezika]] objavljenih u odabranim publikacijama od 2022. do 2025., njih 127 nije vrednovalo ishod učenja.

Ako je vaš tutor pomogao učeniku pomnožiti 25 sa 16, pokušajte 125 × 24 nekoliko dana kasnije. Pitajte kako je to učinio. Može li objasniti zašto promjena obaju brojeva na taj način funkcionira? Usporedite s učenicima koji su imali uobičajenu poduku i vježbu.

To je drugo pitanje od onoga koji model kupiti. Vjerojatno je ono zbog kojega ste uopće i htjeli kupiti.

Pogledajte i [[checking-whether-educational-ai-works|kako provjeriti automatizirano vrednovanje]] i [[evaluating-ai-interventions-methods|kako vrednovati učinke aktivnosti s umjetnom inteligencijom u svojem kolegiju]].
