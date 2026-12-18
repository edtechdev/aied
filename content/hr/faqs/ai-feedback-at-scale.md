---
title: "Kako mi umjetna inteligencija može pomoći davati bolje povratne informacije u velikom opsegu?"
created: "2026-09-16T15:58:20-04:00"
updated: "2026-12-17T18:06:00-05:00"
connected_faqs: [writing-instruction-ai-best-practices, checking-whether-educational-ai-works, ai-save-instructor-time, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, developing-ai-tutor, evaluating-ai-interventions-methods]
connected_podcasts: [compressed-to-the-middle, correct-answer-trap]
connected_videos: [ai-in-the-feedback-loop, demystifying-ai-grading]
weight: 70
type: faq
technology: [human-in-the-loop-ai]
assessment: [ai-feedback-quality, automated-assessment, feedback, feedback-literacy, formative-assessment, evaluative-judgment, self-assessment, peer-assessment]
methods: [mixed-methods-research, meta-analysis-systematic-review]
research_method: [experiment]
audience: [instructors, assessment designers, assessment professionals, instructional designers, educational technology developers, faculty developers]
level: [higher ed, secondary]
connected_concepts: [feedback, feedback-literacy, ai-feedback-quality, formative-assessment, evaluative-judgment]
pedagogy: [transfer-of-learning, icap-framework]
translation_of: faqs/ai-feedback-at-scale
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-01"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik.*

Pretpostavimo da predajete pet grupa kolegija s 30 studenata u svakoj. Za svakog studenta provedete samo 10 minuta dajući [[feedback|individualnu povratnu informaciju]] o zadatku.

To je 25 sati. Za jedan zadatak.

A sada pretpostavimo da bi umjetna inteligencija svim 150 studentima mogla dati stranicu komentara u nekoliko minuta. Kako biste otkrili je li to poboljšanje?

Evo pitanja koje biste studentima mogli postaviti sljedeći put kad ih vidite.

> Što ste učinili drukčije zbog povratne informacije koju ste dobili na prošlom zadatku? Možete li mi pokazati primjer?

Usput, ako se ne mogu sjetiti ničega, kada ste im sljedeći put pružili priliku da je upotrijebe?

## Kratka verzija

**Dajte studentima nešto što mogu učiniti s povratnom informacijom dok je još mogu upotrijebiti.** Komentar dan prije roka za predaju zadatka može vrijediti znatno više od stranice komentara dva tjedna nakon što je zadatak ocijenjen.

Rabio bih umjetnu inteligenciju da studentima omogućim prvi krug vježbe, da mi pomogne prepoznati problem koji ima nekoliko studenata i da mi pomogne sastaviti ili poboljšati komentar. Počeo bih mala. Isprobajte jedan kriterij na jednom zadatku, neka studenti nešto učine s prijedlogom i pogledajte što će učiniti na sljedećem zadatku.

## Čiji je rad napredovao?

U [[farrokhnia-genai-feedback-student-revisions-2026|eksperimentu sa 70 sveučilišnih studenata koji su pisali argumentacijske eseje na perzijskom]] jedan je način poticanja ChatGPT-a proizveo bolje ocijenjenu povratnu informaciju od jednostavnijeg poticaja i od iskusnog nastavnika. Jesu li studenti koji su dobili bolje ocijenjenu povratnu informaciju više napredovali u esejima? Istraživači nisu pronašli tu prednost.

Drugo je pitanje mogu li studenti bolje napisati *novi* tekst. U [[genai-feedback-design-multisite-experiment|studiji sa 1.176 studenata prve godine u 48 grupa na četirima sveučilištima]] studenti su obrađivali znanstvene argumente. Neki su izravno dobili komentare umjetne inteligencije. Drugi su prvo vrednovali vlastiti rad. Treća je skupina vrednovala svoj rad, dobila [[peer-assessment|povratnu informaciju vršnjaka]] i zatim povratnu informaciju umjetne inteligencije. Bila je i skupina sa samo vršnjacima.

Na kasnijem zadatku bez umjetne inteligencije skupine koje su vrednovale svoj rad prije dobivanja komentara umjetne inteligencije postigle su bolji rezultat od skupine koja je izravno dobila te komentare. To je promjena koju možete isprobati na gotovo svakom kolegiju. Ne zahtijeva drukčiji model umjetne inteligencije.

## Neka student ide prvi

Primjerice, prije nego umjetna inteligencija komentira laboratorijsko izvješće, zamolite studente da učine sljedeće.

- Podcrtajte svoj zaključak.
- Istaknite ono opažanje ili mjerenje koje ga najbolje podupire.
- Stavite upitnik uz tvrdnju u koju niste sigurni.
- O čemu biste željeli drugo mišljenje?

Možda ćete se iznenaditi koliko se toga doradi prije nego bilo tko pruži povratnu informaciju. Ako zatim kolega čita izvješće, zamolite ga da pokaže dokaz za koji misli da podupire zaključak. Jesu li odabrali isti dokaz?

[[scaffolding-srl-feedback-genai-human-peers|Gu i kolege]] pronašli su malu prednost strukturirane aktivnosti s umjetnom inteligencijom pred recenzijom vršnjaka na mjeri [[feedback-literacy|pismenosti o povratnoj informaciji]]. Obje su uključivale potporu za upotrebu povratne informacije. Sposobnost prosuđivanja tuđeg rada i prilika da dobijete neposredan odgovor na vlastito pitanje dobri su razlozi da uključite oboje.

Za kratak zadatak mogli biste jednostavno pitati: „Koji dio ovoga trebam najpažljivije pogledati i zašto?“

## Isprobajte ovo na svom alatu s umjetnom inteligencijom

Evo male vježbe koju možete upotrijebiti na radionici za nastavnike. Ovo su izmišljeni podaci i primjeri odgovora.

**Zadatak.** Upotrijebite rezultate naše ankete u razredu da iznesete jednu tvrdnju. Objasnite jedno ograničenje dokaza.

**Studentski nacrt.** „Dvadeset od 25 studenata koji su odgovorili na anketu reklo je da je gledalo videe za ponavljanje. To dokazuje da je gledanje videa poboljšalo naše ocjene ispita.“

Dajte alatu zadatak i nacrt. U prvom pokušaju zamolite ga da studentu da povratnu informaciju. U drugom pokušajte sljedeće.

> Dajte povratnu informaciju o upotrebi dokaza. Citirajte dio studentskog rada na koji odgovarate. Istaknite jednu stvar koju je student dobro napravio. Postavite jedno pitanje koje bi studentu pomoglo da odluči što doraditi. Prepisivanje ostavite studentu. Ako informacija nedostaje, recite što nedostaje.

Sada pogledajte što je napravio.

| Ako komentar kaže... | Što bih s njim učinio |
| --- | --- |
| „Izvrsna analiza! Razmislite o dodavanju više potpornih pojedinosti.“ | Izbrišite pohvalu za analizu koju student nije napravio. Koja pojedinost nedostaje? |
| „Promijenite 'dokazuje' u 'upućuje'.“ | Pitajte je li anketa uključivala *bilo kakvu* informaciju o ocjenama ispita. Promjena glagola i dalje ostavlja nepotkrijepljenu tvrdnju. |
| „Naveli ste i broj onih koji su gledali i broj onih koji su odgovorili. Što vam je anketa rekla o njihovim ocjenama ispita?“ | Zadržite ga. Student ima konkretno pitanje koje treba istražiti. |
| „Evo dorađenog odlomka...“ | Spremite ga za moguću aktivnost uspoređivanja kasnije. Najprije vidite što student može sam. |

**Dajte mu i dorađenu inačicu.** „Većina studenata koji su odgovorili rekla je da je gledala videe. Nismo pitali o njihovim ocjenama ispita.“

Prepoznaje li alat da je student riješio problem? Ili generira još jednu stranicu prijedloga jer ste zatražili povratnu informaciju?

Zatim istu ideju isprobajte na drugom zadatku bez umjetne inteligencije. „Većina studenata koji su došli na ponavljanje rekla je da je bilo korisno. Možemo li zaključiti da su bolje riješili ispit?“ Pitajte studente koje bi dodatne informacije željeli i zašto.

To posljednje pitanje možete postaviti cijelom razredu u nekoliko minuta. Ako većina studenata pogriješi, potrošio bih nešto vremena na nastavi na to. Ne bih poslao još 150 pojedinačnih komentara.

## Koje dijelove ovoga može umjesto vas obaviti umjetna inteligencija?

**Prije nego studenti predaju.** Pružite zadatak, relevantan kriterij [[rubrics|rubrike]] i jedan ili dva primjera. Neka studenti provjere jesu li odgovorili na pitanje ili izostavili obavezne informacije. Neka sustav pokaže na relevantan odlomak. Prazan rezultat ili „Ne mogu utvrditi“ može biti posve razuman odgovor.

**Dok pregledavate rad.** Pokušajte zamoliti umjetnu inteligenciju da kritizira *vaš* nacrt komentara. „Što pretpostavljam da student zna napraviti? Postoji li konkretan sljedeći korak?“ U [[learner-centered-feedback-ai|studiji s 21 nastavnikom koji su rabili PolyFeed]] nastavnici su rabili alat da prepoznaju propuste, a trošili su i vrijeme na ublažavanje pohvale i uklanjanje prijedloga. Uračunajte to vrijeme u svaku procjenu uštede vremena.

**Prije nego pustite komentare.** Pročitajte primjere onoga što će studenti vidjeti, uključujući komentare o neobičnim, ali valjanim pristupima. Zadržite kontrolu nad prosudbama koje utječu na ocjenu, upućivanje ili trajni zapis. [[becerra-aicofe-feedback-2026|AICoFE]] pokazuje kako nastavnik može odabrati i urediti prijedloge iz više modela. U [[wang-triadic-llm-teacher-k12-writing-2026|dvogodišnjoj studiji pisanja u osnovnom i srednjem obrazovanju]] odabir i uređivanje nastavnika bili su povezani s boljim ishodima pisanja. Bila je to opservacijska studija, pa ne možemo izdvojiti učinak nastavnikovih ispravaka.

**Nakon što studenti dorade rad.** Tražite promjenu u zaključivanju u [[writing-education|pisanju]]. U [[tian-coders-disagree-icap-feedback-2026|studiji sa 100 komentara umjetne inteligencije o pisanju]] dvoje se ljudi koristeći [[icap-framework|okvir ICAP]] složilo o razini mišljenja koja se traži u 73 slučaja. Čak i „dodaj primjer“ može značiti prepisivanje već dostavljenog primjera ili smišljanje vlastitog. Više ćete naučiti ako pogledate primjer koji je student dodao i pitate zašto ga je odabrao.

## Radi li to i izvan kolegija pisanja?

Pretpostavimo da student preda matematički dokaz i preskoči korak. „Navedite koja teorema opravdava prijelaz s retka 3 na redak 4 i pokažite da su njezini uvjeti zadovoljeni“ daje studentu nešto za rad. Navođenje teorema i njegove primjene moglo je upravo dovršiti dokaz.

U [[gohr-formative-feedback-undergraduate-math-2026|studiji o povratnoj informaciji u dodiplomskoj matematici]] pružanje sheme ocjenjivanja i razrađenog primjera poboljšalo je podudaranje između ocjena modela i stručnjaka. Studija je rabila 65 autorskih zadataka i ocjenjivače umjetne inteligencije da ocijene komentare. Koliko dobro studenti nauče pisati kasnije dokaze ostaje otvoreno pitanje.

## Što ako studenti jednostavno prihvate svaki prijedlog?

Dajte im nekoliko loših savjeta da uvježbaju odbijanje. Poslužit će gornji primjer zamjene „dokazuje“ s „upućuje“. Zamolite studente da pronađu prijedlog koji bi prihvatili, izmijenili ili odbili i objasne svoju odluku svojim radom ili kriterijima. **Dajte bodove za dobro potkrijepljenu odluku da se nešto ostavi kako jest.**

U [[hawkins-feedback-literacy-ai-essay-writing|maloj studiji s 32 studenta psihologije]] manje od trećine provjerilo je izlaz umjetne inteligencije prema drugom internetskom izvoru. Znati kada i kako provjeriti dio je onoga što trebamo poučavati. Pogledajte [[zhan-boud-dawson-genai-feedback-engagement|ovaj okvir za pomoć studentima da zatraže, protumače i upotrijebe povratnu informaciju]] i [[feedback-futures-genai|ovu zbirku istraživanja o povratnoj informaciji i ljudskoj prosudbi]].

Nemojte pretpostavljati ni da vaši studenti dijele sklonosti umjetne inteligencije. U [[fong-chatgpt-feedback-evaluations-2026|usporedbi 45 nastavničkih komentara]] ChatGPT-ov poredak konstruktivnosti komentara samo je umjereno odgovarao studentskim poredcima. A [[meyer-teacher-ai-feedback-writing-2026|studija s 391 njemačkim srednjoškolcem]] nije pronašla statistički značajne razlike među uvjetima u doradama ni kasnijem pisanju. Vrijeme, predmet, student i prilika za doradu svi zaslužuju pozornost.

## Što isprobati ovaj tjedan

Odaberite komentar koji ste upisali više od nekoliko puta. Pretvorite ga u pitanje koje studenti mogu postaviti sami sebi. Stavite ga u zadatak *prije* nego što ga predaju. Ako želite, dopustite studentima da pitaju umjetnu inteligenciju za drugo mišljenje o tom jednom pitanju.

Za razvijatelje: olakšajte studentu da vidi izvorni odlomak, prijedlog i svoju doradu zajedno. Dajte mu način da odbaci prijedlog i pita osobu. Molimo uključite način da softver kaže „Ovo ste riješili.“

Za nastavnike: usporedite izvorni i dorađeni rad, provjerite vještinu ponovno na sljedećem zadatku i bilježite vlastito vrijeme, uključujući vrijeme provedeno na ispravljanju komentara umjetne inteligencije. Pogledajte [[ai-feedback-quality|kvalitetu povratne informacije umjetne inteligencije]], [[writing-instruction-ai-best-practices|poučavanje pisanja uz umjetnu inteligenciju]], [[assessment-validity|valjanost ocjenjivanja]] i [[redesign-assessment-ai-era|redizajn ocjenjivanja]].
