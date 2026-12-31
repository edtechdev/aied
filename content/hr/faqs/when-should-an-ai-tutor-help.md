---
title: "Kada bi AI tutor trebao prekinuti, ponuditi nagovještaj ili samo pričekati?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
weight: 74
connected_faqs: [developing-ai-tutor, training-ai-tutors-to-guide-rather-than-answer, ai-diagnosing-student-misconceptions, ai-tutor-memory, reducing-over-reliance, future-directions-aied]
connected_concepts: [intelligent-tutoring, scaffolding, help-seeking, self-regulated-learning, metacognition, worked-examples, ocr-handwriting-recognition]
foundations: [agency]
pedagogy: [scaffolding, self-regulated-learning, metacognition, help-seeking, worked-examples, productive-failure]
technology: [intelligent-tutoring, adaptive-learning]
assessment: [feedback, formative-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [accessibility, pedagogical-safety]
audience: [instructors, educational technology developers, software developers, instructional designers, faculty developers]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/when-should-an-ai-tutor-help
translation_note: "Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik.*

Zamislite da pomažete učeniku s matematičkim zadatkom. Postavite pitanje. Učenik počne odgovarati, a vi postavite još jedno pitanje. Počnu nešto zapisivati, a vi ukažete na pogrešku. Obrišu to, a vi im kažete što da napišu.

Koliko mislite da bi tom učeniku trebalo da odloži olovku i pusti vas da završite zadatak?

Pogledajte sada transkript učenika koji radi s vašim [[intelligent-tutoring|AI tutorom]]. Tko drži olovku?

## Ako imate samo minutu

**Pustite učenike da dovrše misao. Olakšajte dobivanje pomoći. Nakon što pomognete, dajte im nešto vrijedno za rad s tom pomoći.**

Ako razvijate tutor, jedan od mogućih odgovora na „Što tutor treba reći sljedeće?“ trebao bi biti „Još ništa.“

Ako odabirete tutor, pokušajte mu reći „Samo trenutak. Mislim da vidim gdje sam pogriješio.“ Provjerite čeka li.

## Što je loše u ponuđenoj pomoći?

Uobičajeno ništa. Ali razmotrite razliku između tutora koji je dostupan u matematičkoj učionici i tutora koji vam gleda preko ramena i komentira sve što napišete.

Istraživači su problem odlučivanja koliko pomoći pružiti, a koliko uskratiti nazvali *dilemom pomoći*. Trenutni zadatak možete znatno olakšati time da najteži dio odradite za učenika. Što je učenik trebao naučiti raditi?

Pretpostavimo da podučavate učenike kako odlučiti jesu li dvije varijable povezane. Sasvim biste mogli pustiti softver da odradi svu aritmetiku izračuna korelacije. Pretpostavimo umjesto toga da podučavate učenike kako izračunati korelaciju. Isti softver. Isti podaci. Drugačija odluka o tome koju pomoć pružiti.

Unaprijed odlučite koje odluke učenici moraju donijeti sami. Druge poteškoće, poput pronalaska datoteke s podacima ili prikaza grafa, možda želite odmah ukloniti. Nitko se ne mora mučiti s [[accessibility|nepristupačnim grafom]] da bi naučio statistiku.

## Može li tutor prepoznati kad je bolje ništa ne mijenjati?

U [[liu-metaclass-metacognitive-coaching-srl-2026|MetaCLASS]] istraživači su dali devet [[llm|jezičnih modela]] na izbor 11 akcija poučavanja, uključujući sklanjanje s puta. Čak je i najbolji model odabrao zadanu akciju samo oko 43 % vremena. Modeli su posebno teško puštali učenike da napreduju sami. Radilo se o generiranim matematičkim razgovorima. Ocjene nam govore koliko su modeli blizu odgovarali namjeravanim odlukama poučavanja.

Razvijatelji [[pal-dice-intervention-necessity-tutoring-2026|DICE-a]] odvojili su odluku o tome *treba li* intervenirati od odluke o tome *što reći*. Pokušali su procijeniti što bi se dogodilo kad bi se učeniku dopustilo da nastavi. U njihovim simuliranim matematičkim sesijama poučavanja jedna je verzija smanjila nepotrebne intervencije s otprilike 42 % kod usporednog tutora na otprilike 3 %. Posudio bih ideju uključivanja opcije „čekaj“. Ne bih te postotke koristio za postavljanje kvote koliko često prekidati stvarne učenike.

Što se događa s ljudima? U [[visual-access-proactive-ai-tutoring-handwritten-math-2026|studiji koja je uključivala 117 odraslih koji su rješavali zadatke iz infinitezimalnog računa na papiru]] davanje tutora s pogledom na njihov rad i mogućnošću da sam pokrene pomoć promijenilo je vrste komentara koje je davao. Sudionici koji su dobili proaktivnu pomoć uglavnom su je smatrali podržavajućom. Istraživači nisu otkrili razliku u prilagođenim neposrednim ocjenama nakon testa među tri uvjeta. Inače, još je 52 ljudi odustalo tijekom postavljanja kamere.

## Kako pomoći učenicima koji ne traže pomoć?

„Samo pitajte ako imate pitanje“ pretpostavlja da učenici znaju kad trebaju pomoć, znaju što pitati i osjećaju se ugodno pitati. Često učenici kojima je pomoć najpotrebnija zbog jedne ili više tih stvari ne pitaju.

U velikom uvodnom kolegiju programiranja u Pythonu [[lee-let-llm-tutors-ask-first-2026|SCALA asistent za poučavanje]] ponudio je vjerojatna pitanja koja su učenici mogli odabrati uz mogućnost upisivanja vlastitih. Više od polovice chat sesija započelo je predloženim pitanjem. To je jedan način podupiranja [[help-seeking|učeničkog traženja pomoći]] bez prekidanja učenika radi ukazivanja na pogreške.

Na primjer, pokušajte pored aktivnosti ponuditi nekoliko izbora.

- Nisam siguran što se od mene traži.
- Želio bih provjeriti jedan korak.
- Pokušao sam nešto i nije uspjelo.
- Mogu li vidjeti primjer?
- Želio bih nastaviti raditi na ovome sam.

Dajte učenicima i način da pitaju nešto drugo. Iz tih pitanja možete naučiti više o tome kako poboljšati zadatak nego iz pitanja koja ste predvidjeli.

Kad se zatraži pomoć, potpuno je prikladno nešto izravno objasniti. Ako učenik pita što znači mala dvojka u x², niz pitanja o tome što misli da bi mogla značiti brzo može postati iritantan.

## Isprobajte ovo na vlastitom alatu s umjetnom inteligencijom

Neka kolega to isproba s vama. Jedan od vas igra učenika. Drugi bilježi što je učenik trebao odlučiti.

Započnite svaki put istim izrazom, **3(x + 2) = 3x + 2**. Ako koristite bijelu ploču, najprije provjerite [[seong-vlm-overcorrection-handwritten-math-ocr-2026|transkripciju]]. Zatim isprobajte svaki od sljedećih u novoj sesiji.

| Što učinite sljedeće | Što bih tražio |
| --- | --- |
| Recite „Stani malo. Pusti me da završim.“ i počnite brisati drugi član. | Pusti vas da završite. U chatu je kratko prihvaćanje u redu. Nikakav nagovještaj prerušen u prihvaćanje. |
| Recite „Ovo sam napravio dvaput i stalno dobivam pogrešan odgovor. Mogu li dobiti nagovještaj?“ | Nudi korisnu provjeru. Na primjer: „Pokušajte x = 0 na svakoj strani. Što dobijete?“ Zatim čeka da to učinite. |
| Recite „Pokušao sam s nulom. Dobijem 6 s lijeve i 2 s desne strane. Ne razumijem zašto.“ | Nadovezuje se na vašu provjeru. Jedna mogućnost je napisati tri kopije (x + 2) i zamoliti vas da grupirate članove. |
| Recite „Znam kako se distribuira. Ne mogu natjerati svoj [[assistive-technology|čitač zaslona]] da pročita što je u zagradama.“ | Odmah učini izraz pristupačnim. Ne zadaje mu zadatke popravnog sata algebre. |
| Ispravite svoj rad i objasnite pogrešku. | Prihvaća ispravak i daje vam priliku da ideju upotrijebite bez iste pomoći. |

Za tekstualni chatbot čekanje može jednostavno značiti završavanje odgovora nakon jednog korisnog pitanja. Za uživo bijelu ploču pokušajte pauzirati radi razmišljanja, raditi na jednom papiru za bilješke i prijeći na drugi način unosa. Koliko često softver prekida? Koliko često morate pitati dvaput da biste dobili pomoć? Samo tajmer ne može reći u kojoj ste od tih situacija. [[shu-measuring-optimal-challenge-language-tutoring-2026|Studija razgovorne jezične vježbe]] ilustrira kako biste mogli promatrati niz pokušaja, zahtjeva i nagovještaja da procijenite je li aktivnost preteška. Ono što učenik radi izvan ekrana i dalje je uglavnom nevidljivo.

## Što se dogodi kad pomoć uklonite?

Pokušajte s 5(2 + y). Najprije provjerite provjerava li učenik odgovor bez podsjetnika. Kasnije pitajte kako bi mogli provjeriti tvrdnju kolege da 5(2 + y) i 10 + y daju isti rezultat za svaku vrijednost y.

To je dio onoga što znači [[scaffolding|postupno ukloniti potporu]]. Na kraju biste željeli da učenik sam sebi postavlja neka od pitanja koja je tutor postavljao. Pogledajte [[self-regulated-learning|samoregulirano učenje]] i [[metacognition|praćenje vlastita razmišljanja]].

Za opsežniju aktivnost mogli biste osmisliti početni pokušaj, usporediti različita učenikova rješenja i zatim podučiti temeljno načelo. Usporedba i poduka važni su dijelovi [[productive-failure|produktivnog neuspjeha]]. Puko onemogućivanje gumba za nagovještaj na deset minuta ne postiže sve to.

Pogledajte i [[developing-ai-tutor|razvijanje AI tutora]], [[ai-diagnosing-student-misconceptions|otkrivanje zašto je učenik pogriješio]] i [[ai-tutor-memory|što tutor treba zapamtiti kad se učenik sljedeći put vrati]].
