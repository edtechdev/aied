---
title: "Što bi edukatori trebali znati o AI nadzoru i prikupljanju podataka o studentima?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
connected_faqs: [ai-bias-fairness-education, ai-anxiety-wellbeing, institutional-ai-policy, equity-ethics-pedagogical-safety-research, checking-whether-educational-ai-works, should-we-use-ai-detectors, adopting-ai-options-and-issues, evidence-against-ai-detectors-education]
connected_concepts: [learning-analytics, privacy, trust, ethics, affective-computing, sensor-and-gaze-analytics, remote-proctoring, governance, ocr-handwriting-recognition]
weight: 70
foundations: [ai-education, agency]
pedagogy: [help-seeking, student-engagement]
technology: [learning-analytics, affective-computing, sensor-and-gaze-analytics, edtech-platform, human-in-the-loop-ai]
assessment: [assessment-validity, remote-proctoring, ai-detection]
ethics: [privacy, trust, ethics, equity-in-ai-education, bias-mitigation, pedagogical-safety]
institutions: [governance, regulation, educational-policy-ai]
audience: [instructors, instructional designers, faculty developers, educational technology developers, learning analytics designers, administrators, policymakers, researchers]
translation_of: faqs/ai-monitoring-student-data
source_updated: "2026-12-17T09:45:30-05:00"
translation_note: "Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik.*

Pretpostavimo da vas je voditelj katedre pitao koliko je studenata došlo kod vas na konzultacije ovaj semestar.

Vjerojatno biste morali procijeniti.

A što ako bi od vas tražili popis studenata, zajedno s pitanjima koja vam je svaki od njih postavio?

A što kažete na snimku svakog razgovora? Procjenu koliko je svaki student djelovao tjeskobno ili zbunjeno? Predviđanje kolika je vjerojatnost da će svaki od njih pasti vaš kolegij?

Usput, da ste studentima unaprijed rekli da ćete dostaviti sve te informacije, koliko bi ih došlo kod vas?

Pretpostavimo sada da svojem online kolegiju dodajete [[intelligent-tutoring|AI tutora]]. Što biste od navedenoga željeli vidjeti na svojoj nastavničkoj nadzornoj ploči?

**Što će od toga biti zabilježeno čak i ako nikada ne otvorite nadzornu ploču?**

## Ako imate samo minutu

**Odlučite što biste za studenta učinili drugačije da imate tu informaciju. Zatim provjerite koliko vam je informacija doista potrebno za to.**

Ako 20 studenata pita vaš AI tutor što znači „kritički procijeniti”, možda biste htjeli dati primjer. Trebaju li vam njihova imena? Cijeli njihovi razgovori? Mjera frustracije svakog studenta?

Ako student želi da pogledate određenu razmjenu, dajte mu način da vam je pošalje.

Automatsko bodovanje pažnje i emocija ostavio bih isključeno. Nemojte studentove zahtjeve za pomoći koristiti kao dokaz protiv njega pri ocjenjivanju, savjetovanju ili odlukama o upisu.

**Hoće li se studenti i dalje ugodno osjećati pitajući za pomoć, griješeći i isprobavajući ideje kad znaju tko gleda?** To je obrazovno pitanje jednako kao i pitanje [[privacy|privatnosti podataka]].

## Što točno nadziremo?

[[learning-analytics|Analitiku učenja]] radimo davno prije ChatGPT-a. Informacije o studentima možete koristiti za poboljšanje kolegija i bez umjetne inteligencije. A [[ai-education|AI u nastavi]] možete koristiti bez toga da mu date ikakvu informaciju o pojedinim studentima.

Na primjer, pretpostavimo da vaš [[edtech-platform|sustav za upravljanje učenjem]] javlja da student nije otvorio 4. poglavlje.

- **Što je zabilježeno?** Nema zapisa da je student otvorio poveznicu na 4. poglavlje u vašem kolegiju.
- **Što smo zaključili?** Student nije pročitao zadano štivo.
- **Što smo poduzeli?** Oduzeli smo bodove za sudjelovanje.

A što ako je student prvi tjedan nastave preuzeo cijeli udžbenik?

Softver je mogao voditi potpuno točan zapis. Mi smo unijeli pogrešku. AI može automatizirati i posljednja dva koraka.

A pretpostavimo da student *nije* pročitao štivo. Biste li reagirali drugačije da otkrijete da je poveznica na 4. poglavlje bila pokvarena za sve koji koriste telefon?

## Koje se vrste podataka o studentima katkad prikupljaju?

Ono što neki alat **opaža, zaključuje, čuva i dijeli** mogu biti četiri različite stvari. Ovi primjeri dolaze iz različitih proizvoda i istraživačkih projekata. Provjerite koje značajke vaša ustanova doista koristi.

| Podatak | Što bi se moglo prikupiti ili zaključiti? | Što bi moglo poći po zlu i što biste mogli učiniti drugačije? |
| --- | --- | --- |
| Aktivnost u kolegiju | Prijave, klikovi, vrijeme na stranici, pauze u videu, prisutnost i objave u raspravama. | Ostavljena otvorena stranica može izgledati kao višesatno učenje. Zamolite studente da primijene ideju iz štiva. |
| Studentski rad i vježbanje | Odgovori, netočni pokušaji, zahtjevi za nagovještaj, nacrti, revizije, kod i povratna informacija. | Ako svaku pogrešku brojite protiv studenata, dajete im prilično dobar poticaj da vježbaju negdje drugdje. Recite im koji se pokušaji računaju i odvojite vježbanje od ocjenjivanja. |
| Razgovori i datoteke | Upiti, odgovori, naslovi razgovora, audio, transkripti, preuzeti radovi, fotografije i dokumenti. | Student može spomenuti invaliditet, obiteljski problem ili osobne podatke nekog drugog. Dopustite studentu da podijeli odabranu razmjenu. Provjerite ko može dohvatiti ostalo. |
| Pisanje i aktivnost na računalu | Ritam tipkanja, stanke, zalijepljeni tekst, uređivanje, prebacivanje prozora i snimke zaslona. | Student može pisati izvan mreže, koristiti diktiranje ili prijeći na odobrenu literaturu. Raspitajte se o radu prije nego zaključite o autorstvu. |
| Podaci o računu, uređaju i lokaciji | Adrese e-pošte, IP adrese, identifikatori uređaja, kolačići, vrijeme prijave i ponekad lokacija ili zapisi kampuske Wi-Fi mreže. | Zapisi prikupljeni za otklanjanje smetnji s vezom mogu se kombinirati za praćenje nečijeg kretanja. Ograničite pristup i isključite nepovezane upotrebe. |
| Okolina ispita | Snimke web-kamere i mikrofona, skeniranje sobe, glasovi u pozadini i drugi ljudi koji se zateknu kod kuće. | Cimer se nikada nije upisao na vaš kolegij. Razmotrite nadziranu opciju na kampusu ili drugi način pokazivanja vještine. |
| Identitet i biometrijski podaci | Fotografije osobne, prepoznavanje lica ili brojčani prikaz lica ili glasa koji se koristi za prepoznavanje osobe. | Neuspješno podudaranje moglo bi studentu onemogućiti pristup ispitu. Omogućite drugi način provjere identiteta bez odgode. Pitajte čuva li sustav biometrijski zapis koji se može ponovno upotrijebiti. |
| Pažnja i emocije | Pogled, pokreti glave, izrazi lica, glas ili izbor riječi koji se koriste za procjenu dosade, anksioznosti, pažnje ili zbunjenosti. | Pogled prema dolje dok se zadatak rješava na papiru može izgledati kao nedostatak pažnje. Zamolite studente da vam pokažu kako su pristupili zadatku. |
| Fiziološki signali | Otkucaji srca, elektrodermalna vodljivost ili, u nekim istraživačkim okruženjima, električna aktivnost mozga zabilježena pomoću [[seeing-cognitive-representations-eeg-reconstruction|EEG-a]]. | Promjena u pobuđenosti ima mnogo mogućih objašnjenja. Pitajte koja obrazovna odluka opravdava prikupljanje tjelesnog signala uopće. |
| Kombinirani zapisi i predviđanja | Ocjene, povijest upisa, bilješke savjetnika i zapisi o financijskoj pomoći kombinirani s podacima o aktivnosti radi predviđanja odustajanja ili preporuke kolegija. | Procjena može pratiti studenta u drugi kolegij ili utjecati na preporuku savjetnika. Pokažite dokaze, dopustite studentima da ih isprave i navedite kada predviđanje prestaje vrijediti. |

Što s rasom, dobi, invaliditetom ili prvim jezikom? Možda imate dobar razlog provjeriti označava li sustav češće jednu skupinu studenata od druge. Onima koji su ovlašteni za takvu analizu dajte samo informacije koje su im potrebne. To ne znači da softver za podučavanje treba znati status invaliditeta studenta da bi ponudio nagovještaj.

Jedan se izvor podataka o studentima lako zanemari: **vi**. Jeste li ikada zalijepili studentov e-mail, objavu u raspravi ili zadaću u AI alat kako bi vam pomogao odgovoriti?

Čak i nakon što uklonite ime, koliko je anonimna e-pošta jedinog studenta u vašoj utorkom navečer kliničkoj skupini koji je prošli tjedan propustio rotaciju? Za pomoć u objašnjavanju pravila nadoknade mogli biste upotrijebiti izmišljeni primjer.

## Kako mogu analitikom učenja poboljšati svoje poučavanje?

Pretpostavimo da svoj razred pitate koliko će koštati udžbenik od \$100 ako cijena poraste 20 % i potom padne 20 %.

Priličan broj njih odgovori \$100.

Zanimalo bi me zašto. Evo upita koji biste mogli dati AI asistentu bez toga da mu date imenik ocjena.

> Moji studenti misle da porast od 20 % nakon kojeg slijedi pad od 20 % ostavlja cijenu nepromijenjenom. Predloži dva moguća objašnjenja za njihov odgovor i jedno pitanje koje bi mi pomoglo razlikovati ih.

Na primjer, misle li studenti da se dva postotka automatski poništavaju ili im je teško izračunati drugi postotak?

Pokušajte ih pitati: „Koliko je 20 % od \$120?”

Zatim zamolite studente da objasne zašto je cijena porasla za \$20, a pala za \$24, ostavljajući vam udžbenik od \$96. Tjedan kasnije pokušajte sa sličnim pitanjem o povećanju i smanjenju plaće.

Upravo ste informacije o svojim studentima iskoristili za procjenu djelotvornosti *svojega poučavanja*.

U [[lim-assignment-report-intelligent-tutoring-randomized-encouragement-2025|studiji sustava za tutorsko podučavanje matematike ASSISTments]] istraživači su nasumično potaknuli neke nastavnike da pogledaju izvještaj o zadaći. Pronašli su dokaze da je gledanje izvještaja pomoglo većem broju studenata da dovrše sljedeću zadaću. Nisu pronašli pouzdano poboljšanje na mjeri učenja u studiji.

Ako doista trebate doći do pojedinog studenta, koju biste poruku radije primili?

> Naš sustav ranog upozoravanja identificirao vas je kao nezainteresiranog studenta s visokim rizikom od pada.

> Ne vidim vašu prvu zadaću u imeniku ocjena. Ako ste je predali, javite mi da provjerim što se dogodilo. Ako vam je teško započeti, bi li vam pomoglo da zajedno prođemo prvo pitanje?

Usput, je li vam bio potreban AI da pošaljete drugu poruku?

## Što ako je sustav ranog upozoravanja točan 90 %?

Pretpostavimo da smo sustav procijenili na zapisima iz prošlog semestra. Dali smo mu samo informacije koje bi bile dostupne tjedan dana prije roka za zadaću. Od 100 studenata, njih 10 propustilo je zadaću.

Sustav točno prepoznaje 90 % studenata koji su je propustili i 90 % onih koji su je predali.

**Od studenata koji su označeni, koliko ih je doista propustilo zadaću?**

| Što se dogodilo | Označeni | Neoznačeni |
| --- | ---: | ---: |
| Propustili zadaću | 9 | 1 |
| Predali je | 9 | 81 |

**Polovica.** Devet od 18 upozorenja bile su lažne uzbune. Sustav je također propustio jednog studenta kojem bi pomoć mogla koristiti.

Evo još jednog načina da budete točni 90 %. Predvidite da će zadaću predati *svi*.

Ovo su izmišljeni brojevi. Zamolite dobavljača da ispuni istu tablicu podacima iz kolegija sličnih vašemu. Pitajte tko biva označen bez potrebe i koga se previdi. U [[fairness-theatre-early-warning-systems-2026|preprintu koji koristi 168.550 zapisa s jednog ontarijskog veleučilišta]] istraživači su isprobali šest načina da rekonstruirani sustav ranog upozoravanja učine pravednijim. Neke su promjene prebacile pogreške s jedne skupine na drugu. Nijedna nije dosljedno riješila problem.

Biste li tih 18 upozorenja iskoristili za slanje podsjetnika? Za stavljanje opomene u savjetnički dosje svakog studenta? Za preporuku promjene smjera studija?

Usput, koliko bi koštalo podsjetiti svih 100 studenata da je zadaća za predaju?

Čim počnete kontaktirati studente, javlja se još jedna komplikacija. Ako student preda zadaću *zato* što ste ga kontaktirali, je li to bila lažna uzbuna? Usporedite novi pristup sa svojim uobičajenim kontaktiranjem studenata. Saznajte tko je pravovremeno dobio korisnu pomoć, tko je dovršio rad i što je naučio. Ostavite studentima način da zatraže pomoć bez obzira na to jesu li označeni.

## Ne bi li pomoglo znati kad su studenti zbunjeni?

Naravno. Htio bih znati i *oko čega* su zbunjeni.

Pretpostavimo da gledate studenta kako rješava matematički zadatak. Student se namršti, skrene pogled i prestane tipkati. Treba li ga AI tutor prekinuti? Dati mu nagovještaj? Olakšati zadatak?

Što ako je student upravo trebao shvatiti rješenje?

Jedan način da saznate jest da studentu ponudite izbor.

> Želiš li nagovještaj, sličan primjer ili još malo vremena?

To možete učiniti bez uključivanja web-kamere.

[[affective-computing|Afektivno računarstvo]] uključuje nastojanja da se osjećaji zaključe iz izraza lica, glasa i ponašanja. [[sensor-and-gaze-analytics|Praćenje pogleda]] može procijeniti kamo ste gledali. Što bi bilo potrebno da se utvrdi [[student-engagement|jestete li bili angažirani]]?

[[tettegah-lived-affective-ethical-ai-2026|Sharon Tettegah]] postavlja pitanje vrijedno razmatranja. Čiji smo način izražavanja zanimanja, nelagode ili poštovanja naučili sustav prepoznavati? Koliko biste se ugodno osjećali da vaša ocjena za sudjelovanje ovisi o ostvarivanju očekivane količine kontakta očima?

A sama kamera može promijeniti ono što pokušavate promatrati. U [[fernando-multi-agent-scaffolding-articulation-gap-2026|studiji s 31 studentom koji su vježbali tehničke intervjue]] otprilike trećina ih je izvijestila da se osjećala samosvjesno dok je web-kamera pratila njihove reakcije.

Postoje još dva pitanja koja, mislim, često miješamo.

- Vjerujete li AI tutoru da će vam pomoći s engleskim?
- Vjerujete li mu da će odgonetnuti kako se osjećate i prenijeti tu informaciju vašem nastavniku?

U [[ironsi-emotional-data-privacy-ai-elt-2026|Ironsovoj anketi sa 112 studenata prve godine]] nakon 15-minutnog predstavljanja studenti su vidjeli moguće koristi i izrazili zabrinutost za emocionalnu privatnost. Veća zabrinutost za privatnost išla je s manjim povjerenjem u tumačenja softvera. To je bila studija o percepcijama studenata. Nije ispitivala može li softver odrediti kako se bilo tko osjeća.

U [[huang-trust-emotions-agency-ai-language-2026|drugoj anketi sa 732 učenika jezika]] veće povjerenje u AI povratnu informaciju išlo je s osjećajem veće kontrole nad vlastitim učenjem. Što bi se dogodilo s tim povjerenjem kad biste alatu koji su studenti već smatrali korisnim dodali praćenje emocija?

## Što ako me brine varanje?

Pretpostavimo da vaša usluga [[remote-proctoring|daljinskog nadzora ispita]] javlja da je student tijekom ispita 14 puta pogledao izvan zaslona.

**Koliko bi puta pošten student pogledao izvan zaslona?**

Jeste li dopustili papir za računanje? Gdje je bio studentov kalkulator? Je li mogao pročitati cijelo pitanje bez pomicanja zaslona? Jeste li pokušali sami polagati ispit pod istim uvjetima?

[[harerimana-remote-proctoring-nursing-scoping-2026|Pregled daljinskog nadzora ispita u obrazovanju medicinskih sestara]] opisuje raspon podataka koje ti sustavi prikupljaju. Provjera tko polaže ispit i snimanje svega što se dva sata događa u nečijoj spavaćoj sobi dvije su odvojene odluke.

Oznaku nadzora riješio bih otprilike kao i rezultat [[ai-detection|detektora AI pisanja]]. Ništa od toga ne bih koristio kao dokaz nedoličnog ponašanja. Provjerite relevantne dokaze, objasnite zabrinutost nasamo i dajte studentu priliku da odgovori prije nego donesete odluku. Omogućite pravovremenu žalbu osobi koja može promijeniti ishod i ispraviti zapis.

Ako trebate saznati mogu li studenti protumačiti laboratorijski rezultat, pokušajte im dati nešto drugačiji rezultat i pitati što bi, ako išta, promijenili u tumačenju. To je pitanje o [[assessment-validity|tome što procjena doista mjeri]].

## Ne čuvamo razgovor. Što bi još netko mogao saznati?

Pretpostavimo da je naslov razgovora jednog studenta „Kako da svom nastavniku kažem da živim u automobilu?”

Koliki bi dio tog razgovora trebali pročitati?

U [[bekos-contextual-leakage-ai-chat-platforms-2026|preprintu iz 2026. koji izvještava o reviziji 42 web-stranice s AI razgovorima]] istraživači su otkrili da je njih 21 slalo naslove razgovora praćenjima trećih strana. Njih devet slalo je stvarni tekst upita. Testirali su mješavinu općih i specijaliziranih stranica, uključujući obrazovne alate, s prihvaćenim pristankom na praćenje. Verzija u vašoj ustanovi može biti drugačije postavljena. Zamolite svoje IT osoblje da to provjeri s probnim računom.

A što ako tvrtka izbriše razgovor, ali zadrži sažetak, procjenu studentove financijske situacije ili ocjenu rizika djelomično utemeljenu na tom razgovoru?

**Zaključak o studentu također je informacija o studentu.** Uključite to kad pitate tko ima pristup, što se ispravlja i što se briše.

Ovdje postoji etičko pitanje čak i ako je svaka riječ točna i podaci su sigurno pohranjeni. Student bi mogao biti vrlo voljan podijeliti taj razgovor s nekim tko mu može pomoći pronaći smještaj. Bi li želio da se podijeli s nastavnikom koji odlučuje kome će pripasti tražena praksa?

## Nisu li studenti na to pristali?

Što se događa ako kliknu „Ne slažem se”?

Ako je odgovor da ne mogu dovršiti zadaću, što ste time saznali o njihovoj voljnosti da budu praćeni?

U [[karran-multi-stakeholder-responsible-ai-2025|studiji s 1.198 studenata, nastavnika i roditelja]] sudionici su razmotrili četiri upotrebe AI-a, uključujući odgovaranje na pitanja, podučavanje, ocjenjivanje i pružanje emocionalne podrške. Što su ljudi smatrali prihvatljivim variralo je ovisno o primjeni i o tome koga su pitali. Bio bih oprezan s anketom na kampusu koja jednostavno pita podržavaju li ljudi „upotrebu AI-a u obrazovanju”.

Dajte studentima riječ u tome što se dijeli. U [[ko-hughes-vsd-student-centered-its-2026|projektu podučavanja na veleučilištu]] studenti su željeli kontrolu nad onim što njihovi nastavnici mogu vidjeti. Nastavnici su željeli dovoljno informacija za pomoć. Jedan dizajn koji bih isprobao jest gumb **„Podijeli ovo pitanje s mojim nastavnikom”**. Pokažite studentima točno što će biti poslano, dopustite im da to urede i recite im kad mogu očekivati odgovor.

To je i način da potaknete [[help-seeking|traženje pomoći]] i date studentima malo [[agency|kontrole nad vlastitim učenjem]]. Ako moram razmišljati hoće li mi postavljanje pitanja sniziti ocjenu, možda odlučim prešutjeti.

### Što bih mogao reći svojim studentima?

Evo hipotetskog primjera za neobavezan alat za vježbanje. Provjerite svako obećanje, uključujući onih 30 dana, prije nego ga prilagodite svojem razredu.

> Možeš vježbati koliko god često želiš. Vidim koja su pitanja razredu bila najteža. Ne vidim tvoje pojedinačne razgovore osim ako mi odlučiš poslati dio jednoga. Tvoji pokušaji vježbanja i zahtjevi za nagovještaj ne računaju se u ocjenu.
>
> Tvrtka koja vodi tutora čuva razgovore 30 dana radi otklanjanja problema. Njezino osoblje za podršku može ih vidjeti. Molimo izostavi imena i osobne podatke. Umjesto toga možeš koristiti vježbovne zadatke i objašnjenja odgovora u kolegiju, bez utjecaja na ocjenu.
>
> Ako želiš pomoć, misliš da je neki zapis pogrešan ili želiš saznati više o tome što se čuva, pošalji mi privatnu poruku u kolegiju.

Ako ne možete popuniti neki dio tog objašnjenja, upravo ste pronašli pitanje koje treba postaviti prije nego zadate alat.

## Što bih pitao ljude koji razvijaju ili nabavljaju softver?

Zamolio bih ih da **prate pitanje jednog izmišljenog studenta od trenutka kad je otipkano do trenutka kad je izbrisano**. Upotrijebite probni račun. Otvorite pogled studenta, pogled nastavnika i pogled administratora. Zatim saznajte što mogu vidjeti tvrtka i sve druge tvrtke koje koristi.

[[tettegah-beets-responsible-ai-2026|Tettegahin predloženi okvir BEETS]] povezuje [[bias-mitigation|pristranost]], [[equity-in-ai-education|ravnopravnost]], [[ethics|etičku odgovornost]], [[trust|povjerenje studenata]] i sigurnost. Evo kako bih ga primijenio na AI tutor koji označava studente koji više puta zatraže pomoć.

| Pitanje | Što bih pitao |
| --- | --- |
| Pristranost | Mijenja li oznaku postavljanje istog pitanja na drugom jeziku, korištenje diktiranja ili dulje tipkanje? Testirajte to. |
| Ravnopravnost | Tko zbog toga dobiva tutora? Tko biva prebačen na lakši rad? Što se događa sa studentima koji se muče, a nikada se ne prijave? |
| Etika | Poticali smo studente da traže pomoć. Jesmo li ujedno odlučili dopustiti prijemnom povjerenstvu da vidi koliko su često pitali? Tko bi mogao odobriti takvu promjenu? |
| Povjerenje | Mogu li studenti saznati zašto su označeni, usprotiviti se i vidjeti što je poduzeto? Bi li postavili sljedeće pitanje? |
| Sigurnost | Može li nastavnik u drugoj grupi, bivši zaposlenik ili netko s proslijeđenom poveznicom vidjeti zapis? Što se događa s preuzetim kopijama? |

**Ako predajete ili oblikujete kolegije**, isprobajte aktivnost kao student. Isključite nepotrebno praćenje. Pobrinite se da odbijanje neobavezne značajke studentima ostavi usporediv način sudjelovanja, s istim bodovima, rokovima i pristupom pomoći. Sačuvajte individualne prilagodbe.

**Ako razvijate obrazovni softver**, odvojite informacije potrebne za trenutni nagovještaj od onoga što se čuva o osobi. Kad je moguće, obrađujte informacije na studentovu uređaju i odbacite ih nakon upotrebe. Provjerite zapise, alate trećih strana i izvozne datoteke ima li kopija. Neobavezno praćenje držite isključenim prema zadanim postavkama. Dopustite korisnicima da pregledaju što je sustav zaključio i zatraže ispravak. Testirajte što se događa nakon ispravka. Vraća li sutrašnje automatsko ažuriranje pogrešnu oznaku odmah natrag?

**Ako vodite program ili nabavljate softver**, ugovorom navedite tko može koristiti svaku vrstu podataka, u koju svrhu i koliko dugo. Isključite oglašavanje i neovlaštenu ponovnu upotrebu za treniranje modela ili istraživanje. Uključite podizvođače, obavještavanje o incidentima, sigurnosne kopije, izvoz i brisanje po završetku ugovora. Zamolite nekoga da pokaže brisanje. Predvidite vrijeme za osoblje da pregleda upozorenja i odgovori studentima.

**Ako pregledavate upozorenje**, kad je moguće pogledajte izvorni rad prije nego pročitate preporuku AI-a. [[human-in-the-loop-ai|Ljudski pregled]] ne postiže mnogo ako pregledavatelj ima pet sekundi, crvenu ikonu i nikakvu ovlast da se ne složi.

### Što oko zakona i institucionalnih politika?

Provjerite [[regulation|pravila koja vrijede tamo gdje predajete]] s osobljem svoje ustanove za privatnost, [[accessibility|digitalnu pristupačnost]] i pravo. Pitajte koji se zapisi moraju čuvati, koje su upotrebe dopuštene i kada se studente ili [[parents-and-families|obitelji]] mora obavijestiti ili zatražiti dopuštenje. Obvezne zapise odvojite od neobaveznog praćenja. Ako radite s djecom, objasnite im praksu riječima koje razumiju čak i kada odluku donosi odrasla osoba.

U SAD-u počnite s resursima Ministarstva obrazovanja [o privatnosti studenata i obrazovnoj tehnologiji](https://studentprivacy.ed.gov/privacy-and-education-technology) o FERPA-i i [smjernicama Federalne trgovinske komisije o privatnosti djece na internetu i školama prema COPPA-i](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions). U Europskoj uniji [članak 5.(1)(f) Akta o umjetnoj inteligenciji](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5) zabranjuje upotrebu AI-a za zaključivanje o emocijama iz biometrijskih podataka u obrazovnim ustanovama, uz ograničene iznimke iz medicinskih ili sigurnosnih razloga.

Vaša ustanova može u svojoj [[educational-policy-ai|AI politici]] isključiti i praksu koja je zakonski dopuštena.

## Još jedno pitanje

Pretpostavimo da se broj studenata koji od vašeg AI tutora traže pomoć prepolovi tjedan dana nakon što im kažete da možete čitati njihove razgovore.

Jesu li studenti odjednom postali bolji u predmetu?

Ako procjenjujete novi sustav, nasamo pitajte studente i što su *prestali* raditi. Uključite i studente koji su prestali koristiti alat. Unaprijed se dogovorite tko može postupiti prema odgovorima. Ako praćenje odvraća studente od vježbanja, postavljanja pitanja ili priznavanja zbunjenosti, isključite ga dok ne istražite.

Uključite studente u odlučivanje o [[governance|tome što se događa s njihovim podacima]]. Kao i s konzultacijama, dobro mjesto za početak jest [[pedagogical-safety|učiniti sigurnim postavljanje pitanja]].

## Kamo dalje

- [[ai-bias-fairness-education|Kako možemo prepoznati i riješiti pristranost u obrazovnoj umjetnoj inteligenciji?]]
- [[ai-anxiety-wellbeing|Kako AI utječe na anksioznost i dobrobit studenata?]]
- [[should-we-use-ai-detectors|Trebamo li koristiti detektore AI-a?]]
- [[adopting-ai-options-and-issues|Što trebamo razmotriti pri uvođenju AI alata?]]
- [[institutional-ai-policy|Kako napisati i provesti institucionalnu politiku o umjetnoj inteligenciji?]]
- [[checking-whether-educational-ai-works|Kako znamo radi li obrazovni AI?]]
- [[equity-ethics-pedagogical-safety-research|Kako bi istraživači trebali pristupiti ravnopravnosti, pristupačnosti, privatnosti, etici i pedagoškoj sigurnosti?]]
