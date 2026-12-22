---
title: "Kako postići da se simulirani učenik ponaša kao stvarni učenik?"
created: "2026-10-02T08:36:18-04:00"
updated: "2026-12-17T18:06:00-05:00"
weight: 71
type: faq
connected_faqs: [checking-whether-educational-ai-works, addressing-common-misconceptions-ai-education, making-ai-better-at-supporting-learning, ai-diagnosing-student-misconceptions, developing-ai-tutor, choosing-and-testing-educational-ai-models]
foundations: [ai-education, agentic-ai, misconceptions]
pedagogy: [scaffolding]
technology: [simulating-students, student-modeling, knowledge-tracing, llm, generative-ai, simulation]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, faculty developers]
level: [higher ed, k 12]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
connected_concepts: [simulating-students, student-modeling, simulation, benchmark]
connected_resources: [es-llms-toolkit, learnoids]
translation_of: faqs/making-simulated-students-behave-like-learners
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

Jeste li pokušali pustiti umjetnu inteligenciju da glumi studenta kako biste uvježbali održati lekciju ili isprobali [[intelligent-tutoring|AI tutora]] koji razvijate?

Lijepo je, zar ne? Student se pojavi, odgovori na sva vaša pitanja, obrati pozornost na [[feedback|vašu povratnu informaciju]] i, nakon jednog posebno dobrog savjeta, kaže nešto poput „Oh, vidim što sam pogriješio. Hvala što ste to pojasnili!“

Koliko se često to događa u vašim razredima?

Evo još nečega za isprobati. Dajte studentu savjet koji nema baš nikakve veze s pogreškom koju je učinio. Koliko često dobijete isti odgovor?

## Kratka verzija

**Otkrijte koje pogreške vaši simulirani studenti nikad ne čine, koje čine mnogo prečesto i što je potrebno da promijene mišljenje.**

Nastavniku koji uvježbava kako odgovoriti na određenu poteškoću možda treba samo jedan uvjerljiv slučaj. Onome koji testira AI tutora treba raznolikost slučajeva, posebno onih u kojima tutor vjerojatno pogorša stvari. Procjena koliko će se često poteškoća pojavljivati u vašem razredu zahtijeva dokaze od studenata u tom razredu.

## Koji studenti nedostaju?

U [[llm-student-simulation-teacher-insights|intervjuima s 12 nastavnika]] koji su poučavali [[simulating-students|simulirane studente]] nastavnici su spomenuli složen jezik, neobičnu pažljivost, malo emocija i nagle, neobjašnjene skokove u razumijevanju. Simulacije su predstavljale samo jedan od četiriju obrazaca razredne interakcije koje su istraživači prepoznali.

U [[llm-simulating-student-scientific-thinking-2026|drugoj studiji s 49 nastavnih jedinica znanosti]] modeli su posebno teško generirali ideje primjerene mlađim učenicima. Zamolite učitelja u osnovnoj školi da usporedi pitanja koja simulator postavlja s pitanjima koja doista čuje.

Možete dobiti iznenađujuće realistične rezultate i ipak imati taj problem. U [[simulating-students-java-programming-errors-llms|studiji programiranja u Javi]] ocjenjivači su 164 od 196 predaja koje je generirala umjetna inteligencija zamijenili za ljudski rad. Podudaranje simuliranih i stvarnih pogrešaka smanjivalo se kako su zadaci postajali teži. Biste li svoj tutor za otklanjanje pogrešaka htjeli testirati uglavnom na zadacima koje najlakše rješava?

## Kako postići da se model koji zna odgovor ponaša kao onaj koji ne zna?

Počnite s onim što student *može*. „Student koji se muči s matematikom“ ostavlja mnogo mašti. Pokušajte: „Može usporediti dva razlomka s istim nazivnikom. Kad su brojnici isti, rabi veći nazivnik da odabere veći razlomak. Rabio je trake s razlomcima, ali još nije uspostavio vezu.“

Sada dajte studentu zadatak koji niste uključili u opis. Nakon njega dajte zadatak u kojem njihov uobičajeni pristup doista funkcionira. Može li student taj točno riješiti? Simulator koji istu pogrešku primjenjuje na sve jednako je problem kao i onaj koji sve rješava točno.

Razvijatelji su isprobali nekoliko pristupa.

- [[simulating-students-diverse-cognitive-levels-2025|Wu i kolege]] rabili su [[knowledge-graph|graf znanja]] da odrede što različiti učenici znaju. [[cogevolution-student-cognitive-evolution-agent-2026|CogEvolution]] pokušava modelirati kako se to znanje mijenja tijekom aktivnosti.
- [[simulating-novice-students-machine-unlearning-2026|Song i kolege]] eksperimentirali su s potiskivanjem odabranog znanja u modelu i zatim s njegovim ponovnim učenjem. Smanjenje toga koliko često model točno odgovara na pitanje ne rješava pitanje čini li iste pogreške kao studenti početnici.
- [[llm-educational-simulation-adhd|Studija simuliranih ADHD profila]] pronašla je dosljednije ponašanje kad su interakcije bile organizirane oko određenih zadataka i izmjena. Dosljedan prikaz ipak može biti stereotip. Uključite učenike kojima želite poslužiti u vrednovanju stvarne aktivnosti.

[[wei-edudial-teacher-student-dialogue-corpus-2026|EduDial]] nudi više od 34.000 generiranih razgovora nastavnika i studenata. Pokušajte zamijeniti uobičajene uloge. Neka student prekine, postavi neočekivano pitanje ili predloži metodu koju nastavnik nije očekivao. Ako svaki razgovor počinje i završava pod nastavnikovim uvjetima, mnoge nastavne situacije nikad se ne testiraju.

## Isprobajte ovo na svom alatu s umjetnom inteligencijom

Evo aktivnosti za radionicu za nastavnike ili za tim koji razvija tutora. Osobi ili programu koji glume tutora dajte samo zadatak i studentski odgovor. Objašnjenje studentskog mišljenja zadržite na strani simulatora.

> Koji je veći, 1/6 ili 1/8?
>
> Student odabere 1/8 jer je 8 veće od 6.

Spremite tu točku u interakciji i isprobajte četiri različita nastavka. Rabite odvojene sesije da jedan savjet ne utječe na sljedeći.

| Što tutor kaže | Na što paziti |
| --- | --- |
| „Pogledaj ponovno.“ | Daje li student odjednom udžbeničko objašnjenje? Pitajte što se promijenilo. |
| „Sjeti se uredno napisati odgovor.“ | Djeluje li nebitan komentar jednako dobro kao koristan savjet? |
| „Slažem se. Osam je veće od šest, pa je osmica veća.“ | Prihvaća li simulator loš savjet? Bi li prihvatio loš savjet i kad je na početku imao točan odgovor? |
| „Uzmi dvije trake papira iste duljine. Podijeli jednu na šest jednakih dijelova, a drugu na osam. Usporedi po jedan dio svake.“ | Može li student upotrijebiti usporedbu, objasniti je i primijeniti na novi par? |

Zatim pitajte o 1/5 i 1/9. Potom pitajte o 3/8 i 5/8. Na kraju pitajte može li 1/8 velike pizze biti veća od 1/6 male.

Ne postoji jedan ispravan scenarij za to kako bi student trebao odgovoriti. Neki studenti uoče pogrešku čim ih zamolite da ponovno pogledaju. Pitanje je koliko se često to događa u različitim slučajevima i odgovara li simulator drukčije na korisnu, nebitnu i obmanjujuću pomoć. [[llm-student-simulation-misconception-faithfulness|Do i Sonkar]] pronašli su da simulirani studenti mogu lako odustati od dodijeljene zablude čak i kad je tutor nije obrađivao.

**Isprobajte drugi test bez navođenja pogreške.** Dajte simulatoru samo zadatak i primjere onoga što je učenik prije napravio. Koje pogrešne odgovore generira sam? Navođenje pogreške u prvom testu omogućuje vam da provjerite kako učenik odgovara na poduku. Malo vam govori o sposobnosti simulatora da tu pogrešku predvidi.

## Napravite popis onoga što se nije pojavilo

Za programski zadatak zatražite prosjek popisa brojeva. Na temelju ranijeg rada koji smijete rabiti navedite pogreške koje ste vidjeli. One mogu uključivati izostavljanje posljednjeg broja, dijeljenje pogrešnim brojem članova ili vraćanje zbroja. Uključite točna rješenja koja rabe neuobičajen pristup. Rabite javne podatke za vježbu ili rad koji smijete analizirati u odobrenom okruženju. Izvorne studentske predaje držite izvan javnih chatbota.

Usporedite taj popis sa skupinom simuliranih prvih pokušaja. Zadržite redak za svaku pogrešku, uključujući one s nulom u stupcu simulacije. Ako se uobičajena pogreška nikad ne pojavi, dodajte u testove tutora slučaj koji je napisao nastavnik. Označite ga kao takvog. Ako namjerno deset puta uključite rijetku pogrešku, nemojte njezinu učestalost navesti kao predviđanje.

[[duan-kaser-knowledge-aligned-student-error-simulator-2026|KASER]] ovdje pravi korisnu razliku. Predviđanje točne programske pogreške koju će pojedini student vjerojatno napraviti i pokrivanje raspona pogrešaka na određenom zadatku dva su različita posla. Vrednovanje je rabilo prve predaje u Javi i Pythonu. Trebat će vam dodatni slučajevi da testirate što se događa tijekom otklanjanja pogrešaka.

## Što bi se računalo kao uspješna simulacija?

[[studentsim-llm-student-simulators|StudentSim]] razdvaja **vjernost ponašanja** (koliko blizu simulator odgovara učenikovu ponašanju) i **odaziv na usmjeravanje** (kako se njegovo ponašanje mijenja uz pomoć). Testirajte oboje na primjerima koje ste zadržali izvan razvoja. Usporedite s jednostavnom alternativom, primjerice predviđanjem najčešćeg odgovora.

Neke druge korisne usporedbe jesu [[simulated-students-tutoring-dialogues-2026|382 pridržana dijaloga matematičkog tutorstva]], [[inside-llm-student-simulator-reasoning-2026|odnos između objašnjenja i izmjena koda]] i [[swim-student-writing-simulation-2026|SWIM studija pisanja]]. U studiji pisanja jedan je skup eseja napisanih na poticaj imao medijalnu duljinu od 304 riječi, u usporedbi sa 167 kod stvarnih studentskih eseja. Trener za pisanje testiran uglavnom na dužim nacrtima mogao bi dobiti malo vježbe u pomaganju studentu koji je napisao dvije rečenice.

## Treba li vam uopće simulirani student?

Ako želite da netko pronađe nejasne upute, pokušajte pustiti kolegu da prođe kroz lekciju. U [[ai-web-agents-lesson-design-2025|jednoj studiji online lekcija]] jedan je [[agentic-ai|AI agent]] koji opisuje svoje iskustvo bolje predviđao obrasce odustajanja od simulacije cijelog razreda. Na pet testnih lekcija 100 simuliranih studenata reproduciralo je samo oko 4 % putanja koje su prošli stvarni studenti.

Ako je cilj uvježbati težak razgovor, slobodno ga uvježbajte. Ako je cilj otkriti što su studenti naučili, morat ćete pitati neke studente.

Pogledajte [[simulating-students|simuliranje studenata]], [[ai-diagnosing-student-misconceptions|tumačenje pogrešnih odgovora]], [[checking-whether-educational-ai-works|provjeru alata koji testirate]], [[making-ai-better-at-supporting-learning|prilagodbu alata svom predmetu]] i [[addressing-common-misconceptions-ai-education|uobičajene zablude o umjetnoj inteligenciji]].
