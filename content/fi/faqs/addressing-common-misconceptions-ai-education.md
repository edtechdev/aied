---
title: "Miten käsittelemme yleisiä väärinkäsityksiä tekoälystä koulutuksessa?"
created: "2026-09-04T04:39:00-04:00"
connected_faqs: [takeaways, top-10-findings-ai-education-instructors, reduce-ai-cheating, should-we-use-ai-detectors, writing-instruction-ai-best-practices, what-not-to-do-ai-education, evidence-against-ai-detectors-education]
connected_podcasts: [confident-and-wrong-misconceptions]
connected_videos: [ai-myths-in-education]
foundations: [ai-literacy, cognitive-offloading, reducing-ai-misuse, teacher-role, teacher-ai-competency, misconceptions]
pedagogy: [refutation-text]
technology: [prompt-engineering]
assessment: [ai-detection, assessment-validity, feedback-literacy, academic-integrity]
ethics: [equity-in-ai-education, pedagogical-safety, trust-calibration]
weight: 95
audience: [instructors, instructional designers, administrators, policymakers, learners, researchers, parents and families]
institutions: [governance]
updated: "2026-12-13T21:52:18-05:00"
type: faq
translation_of: faqs/addressing-common-misconceptions-ai-education
source_updated: "2026-12-11T20:45:19-05:00"
translation_note: "Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
---

*Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja.*

Provosti haluaa yhden sivun mittaisen ”tekoälymyytit”-listan kevään tiedekuntakokoukseen. Tai hallituksen jäsen on lukenut, että chatbottit tuhoavat kriittisen ajattelun, ja haluaa kannan perjantaiksi. Tai sinä olet se, jonka täytyy selittää kirjallisesti, miksi laitos ei yksinkertaisesti kiellä työkalua, ja sinulta on loppunut tavat sanoa, että kielto ei ole pedagogiikkaa.

Jokainen näistä uskomuksista lähtee jostakin, minkä järkevä ihminen on nähnyt. Sujuva teksti todella lukee oikeana. Kiillotettu palautus todella näyttää oppimiselta. Kysymykseen vastaava ohjaaja todella tuntuu avulta, ja politiikka, jossa on sana ”kielletty”, todella tuntuu päätökseltä. Korjaus, joka toimii, nimeää sen, mitä havainto ei voi kertoa, ja antaa sitten tarkistuksen, jonka ihminen voi tehdä maanantaina.

Vastaus, jonka voi antaa kollegalle yhdellä hengenvedolla: tekoälyn koulutuksellinen vaikutus riippuu siitä, kuka sitä käyttää, mihin tehtävään, mitä ajattelua työkalu suorittaa, mikä vastuu jää ihmiselle ja miten oppiminen arvioidaan. Varmuus, nopeus, sitoutuminen ja tehtävän loppuun saaminen ovat käytön ominaisuuksia. Mikään niistä ei ole näyttöä siitä, että kyvykkyys muuttui.

## Lyhyt versio

**1.** Raportoi se, mitä oppija osaa työkalu suljettuna, ja merkitse se mittariksi, jolla on merkitystä.

**2.** Kirjoita tekoälyehto tehtävän vaihe kerrallaan ja nimeä teko, ei työkalu.

**3.** Arvioi ohjaajaa, palauteominaisuutta tai alustaa sen perusteella, mitä opiskelija tekee sen jälkeen kun se on vastannut.

**4.** Osta näyttöä, älä kyvykkyysväitteitä: tukemattomat tulokset, alaryhmätulokset, monivaiheiset turvallisuustestit.

**5.** Kun korjaat uskomuksen, korvaa se paremmalla mallilla ja toiminnalla, joka antaa ihmisen nähdä vanhan mallin pettävän.

## Mitä lasketaan näytöksi siitä, että oppimista tapahtui

Viisi uskomusta ratkaisee, onko argumentin loppuosalla väliä. Jokainen ottaa todellisen signaalin ja lukee siitä johtopäätöksen, jota signaali ei kanna.

### ”He pärjäsivät paremmin työkalu avoinna, joten he oppivat enemmän.”

Kenttäkokeessa, jossa oli lähes 1 000 lukion [[math-education|matematiikan]] opiskelijaa, rajoittamaton generatiivisen tekoälyn käyttö paransi suoritusta tuetun harjoittelun aikana ja heikensi myöhempää tukematonta koesuoritusta. Versio, jossa oli suojakaiteet ja joka tarjosi vihjeitä täydellisten vastausten sijaan, poisti havaitun [[ai-misuse-learning-harm|oppimishaitan]] ([[generative-ai-guardrails-harm-learning|Generative AI Without Guardrails Can Harm Learning]]). Molemmat tulokset ovat todellisia, ja ne ovat eri mittareilla: vain toinen niistä on mittari, jonka opintosuoritusote vahvistaa. Tutkimus antaa sinulle suunnan eikä yhtään vaikutuskokoa kurssillesi.

Opiskelijat tekevät saman päätelmän omasta työstään, ja vastaus on sama: tuotos näyttää, mitä opiskelija ja työkalu tuottivat yhdessä. Neljä kysymystä, jotka esitetään, kun chat-ikkuna on suljettu, kertovat, mitä tapahtui. Osaavatko he selittää päättelyn? Ratkaista samankaltaisen ongelman? Löytää tuotetun vastauksen heikkoudet? Siirtää idean uuteen asiayhteyteen? Jos rehelliset vastaukset ovat ei, katsot tuettua suoritusta oppimisen nimellä. Laita yksi noista neljästä [[assessment|arviointiin]] ja sano se [[rubrics|arviointikriteereissä]].

### ”Opiskelijat pitävät palautteesta, joten palaute toimii.”

Tyytyväisyys on näyttöä hyväksyttävyydestä. Opiskelijat pitävät palautteesta, joka on välitöntä, kannustavaa, yksityiskohtaista ja helppo seurata, ja vastauksella voi olla kaikki neljä ominaisuutta samalla kun se on epätarkka, yleinen, väärin priorisoitu tai suunnattu eri tavoitteeseen kuin sinun. Ratkaisevat kysymykset ovat tylsiä ja ne kannattaa kirjoittaa muistiin: onko se tarkka, diagnosoiko se todellisen ongelman, onko se riittävän täsmällinen toimiakseen, onko se suunnattu tälle oppijalle, käyttääkö opiskelija sitä, paraneeko korjaus, paraneeko myöhempi itsenäinen suoritus. Kaksi viimeistä ovat niitä, joihin tyytyväisyyskysely ei yllä. [[ai-feedback-quality|AI Feedback Quality]] ja [[feedback-literacy|Feedback Literacy]] sisältävät yksityiskohdat, ja käytännön liike on lukea kaksikymmentä vastausta omaa tavoitetta vasten ennen kuin skaalaat mitään.

### ”Keskimääräinen vaikutus oli positiivinen, joten interventio auttaa opiskelijoita.”

Keskiarvot kätkevät juuri sen vaihtelun, joka ratkaisee yhdenvertaisuuskysymyksen. Vaikutukset eroavat aiemman tiedon, iän, alan, kielen, vammaisuuden, metakognitiivisen taidon, pääsyn, opettajan toteutuksen ja tekoälyn käytön tyypin mukaan. Pieni keskimääräinen hyöty voi kätkeä todellisen hyödyn yhdelle ryhmälle ja haitan toiselle; suuri voi riippua olosuhteista, joita laitoksesi ei voi toistaa. Pyydä alaryhmäestimaatit epävarmuuksineen, toteutuksen uskollisuuden, sen mitä opiskelijat todella tekivät työkalun sisällä ja poistuman kuvion. [[limitations-in-aied-research|Limitations of the AIED Evidence Base]] ja [[research-methods-aied|Research Methods in AIED]] esittävät vertailut, jotka vievät lähemmäs, ja [[equity-in-ai-education|Equity in AI Education]] selittää, miksi alaryhmätaulukko on löydös.

### ”He raportoivat oppineensa paljon.”

[[self-report-measures|Itseraportointi]] mittaa havaitsemista, hyväksyntää, [[anxiety-and-stress|ahdistusta]] ja [[self-efficacy|minäpystyvyyttä]], ja se on hyvä kaikissa neljässä. Se ei ole osoitetun kyvykkyyden mitta, koska ihmiset voivat olla varmoja ja väärässä tai taitavia ja liian epävarmoja. Synteesi opettajien tekoälylukutaitotutkimuksesta raportoi merkittävän kuilun [[self-assessment|itsearvioinnin]] ja mitatun suorituksen välillä, ja tutkitut opettajat yliarvioivat osaamistaan huomattavasti ([[ai-literacy-assessment-misalignment|AI Literacy Assessment: Self-Reported vs. Performance Misalignment]]). Yhdistä jokaiseen itseraportointiin tehtävä: tunnista virhe tuotoksessa, varmista lähde, valitse käyttöstrategia, huomaa vinouma tai mielistely, korjaa puutteellinen vastaus, kalibroi varmuus tarkkuutta vasten. Yksi tällainen kohta kyselyssä muuttaa mielipiteen tulokseksi.

### ”Simuloitu opiskelija on halpa sijainen todelliselle.”

Simulointi on hyödyllinen prototyyppien teossa, rasitustestauksessa ja skenaarioiden tuottamisessa, eikä se ole näyttöä ihmisen oppimisesta ennen kuin se on validoitu ihmisiä vasten. Malli voi jäljitellä hämmennyksen kieltä ilman oppijan sinnikkyyttä, motivaatiota, aiempaa tietoa, tunnetta tai kehityskulkua, ja simuloituja opiskelijoita koskeva tutkimus havaitsi heidän hylkäävän määrätyn väärinkäsityksen minimaalisen korjauksen jälkeen, mikä herättää epäilyksen siitä, edustavatko ne käsitteellistä muutosta lainkaan ([[simulating-students|Simulating Students]], [[llm-student-simulation-misconception-faithfulness|Simulating Students or Sycophantic Problem Solving?]]). Käytä niitä kehotteesi puutteiden löytämiseen ennen kuin todelliset opiskelijat kohtaavat sen, ja pidä sen jälkeen jokaista väitettä oppijoista validoimattomana.

## Aseta tekoälyehto siihen vaiheeseen, joka kantaa oppimisen

Säännöt epäonnistuvat, kun ne kirjoitetaan työkalusta, ja onnistuvat, kun ne kirjoitetaan teosta. Alla olevat uskomukset ovat niitä, jotka pitävät politiikat epämääräisinä.

### ”Kaikki tekoälyn käyttö on huijaamista.”

Peilikuva-uskomus on pahempi: että tekoälyn käyttö ei voi olla huijaamista, koska ketään ihmistä ei kopioitu. Rehellisyys riippuu tehtävän tarkoituksesta, opettajan säännöistä, siitä kuinka suuren osan työstä työkalu teki, siitä oliko käyttö merkitty ja siitä korvasiko tekoäly arvioitavan kyvykkyyden. Ideointi on sallittua yhdessä tehtävässä, vaadittua toisessa ja hylkäävä tekijä kolmannessa, ja kaikki kolme ovat perusteltavissa ([[academic-integrity|Academic Integrity]]). Opetuksellinen liike on laittaa viisi kysymystä opiskelijoiden eteen ennen kuin he avaavat mitään: mitä tämän tehtävän on määrä näyttää, että osaan, mikä apu on sallittua, olenko yhä tekijä ja päätöksentekijä, pystynkö puolustamaan palautettua työtä ja täytyykö minun ilmoittaa. [[ai-use-disclosure|AI Use and Disclosure Statements]] näyttää, miltä käyttökelpoinen ilmoituslomake näyttää.

### ”Jos kukaan ei voi havaita sitä, ei ole haittaa.”

Havaitseminen vastaa eri kysymykseen kuin se, jolla on väliä. Havaitsematon ulkoistaminen jättää opiskelijan yhä kykenemättömäksi selittämään työn, vastaamaan jatkokysymykseen, mukauttamaan sitä tai suoriutumaan ilman työkalua, ja kuilu paljastuu myöhemmin [[summative-assessment|tentissä]], lisensointiprosessissa, harjoittelussa tai ensimmäisessä työssä. Arvosanat ajautuvat eroon kyvykkyydestä, kun molemmat näyttävät hyviltä. Se on pätevyysongelma ennen kuin se on kuriongelma, mikä on [[assessment-validity|Assessment Validity]] ja [[authentic-assessment|Authentic Assessment]] -sivujen argumentti. Opiskelijalle hyödyllinen uudelleenkehystys on, että arvosana on väite hänestä, ja väitteen on kestettävä seuraava huone, jossa se testataan.

### ”Ongelma on siinä, kuinka usein he käyttävät sitä.”

Tiheys ei kerro mitään. Opiskelija voi käyttää tekoälyä päivittäin selitysten vertailuun, harjoitustehtävien tuottamiseen ja palautteen saamiseen pysyen kognitiivisesti aktiivisena, ja toinen voi käyttää sitä kerran tuottaakseen argumentin, jonka esiin nostaminen oli tehtävän tarkoitus. Heidät erottelee kysymys siitä, mikä ajattelun kerros ulkoistettiin ja pystyykö opiskelija yhä suorittamaan sen kerroksen yksin, erottelu, jonka [[student-ai-interaction|student-AI interaction]] dokumentoi yksityiskohtaisesti. Kieliopin korjaus on kaukana esseen väitteistä, todisteista ja vasta-argumenteista. Liike on tehdä kerros näkyväksi tehtävässä: nimeä ajattelu, jota kurssi opettaa, salli apu kaikkialla muualla ja tarkista nimetty kerros ilman apua.

Yksi tutkimus mittaa väitettä sen sijaan että vain esittäisi sen. Neljän oppilaitoksen arvioinnissa nelivaiheisesta protokollasta — tekoälyn selitys, sitten itse tuotetut harjoitustehtävät, sitten itsenäinen yritys — osallistumisen jälkeinen luottamus siihen, että osaa ratkaista ongelmia yksin, seurasi selityksen (r_s = 0.37) ja toistetun harjoittelun (r_s = 0.35) koettua arvoa, kun taas tekoälyn käytön tiheydellä ei ollut lainkaan yhteyttä (r_s = 0.02, p = 0.749) ([[paul-pair-framework-genai-active-learning-physics-2026|Paul ym., 2026]]). Kohtele tiheyttä muuttujana, johon et voi vaikuttaa. Sen sijaan voit määritellä järjestyksen: mitä tekoäly tekee ensin, mitä opiskelijan on yritettävä ilman apua ja mitä tarkistetaan jälkeenpäin.

### ”Nopeampi valmistuminen tarkoittaa tehokkaampaa oppimista.”

Tekoäly poistaa toimistotyötä, muotoilun sekavuutta ja toistoa, mikä on voitto. Se poistaa myös mieleenpalautuksen, suunnittelun, luonnostelun, virheenetsinnän ja korjaamisen, joiden kautta taito muodostuu, mikä on tappio. Erottelu, joka kestää kosketuksen todellisen tehtävän kanssa, on oppimista tukeva vastaan korvaava siirtokuormitus: toinen vapauttaa huomiota vaikeampaan ajatteluun, toinen suorittaa sen ajattelun, joka sinun oli määrä oppia ([[cognitive-offloading|Cognitive Offloading]], [[reducing-ai-misuse|Reducing AI Misuse]]). Sekvenssi, joka estää jälkimmäisen, on lyhyt. Tee yritys, kysy työkalulta vihjeitä, esimerkkejä tai vertailua, korjaa oman harkintasi mukaan ja tuota sitten lyhyt tukematon selitys. Vaikeus ei ole tavoite; kognitiivisen työn säilyttäminen on.

### ”Yleinen kielto on turvallisin ja reiluin sääntö.”

Tekoälyvapaat olosuhteet ovat oikeita, kun itsenäinen suoritus on arvioitava kyvykkyys: tietyt tentit, perustava harjoittelu, ammatilliset osaamistarkistukset. Yleismaailmallinen kielto on eri väline, ja se ajaa käytön maan alle, on vaikea panna johdonmukaisesti täytäntöön ja estää [[ai-literacy|tekoälylukutaidon]], jota opiskelijat tarvitsevat kurssin päätyttyä. Neljä tehtävätason ehtoa kattaa enemmän: tekoäly vaadittu, tekoäly sallittu ilmoituksella, tekoäly rajattu nimettyihin toimintoihin, tekoäly kielletty, koska apu mitätöisi oppimisväitteen. Opiskelijat noudattavat rajoja, jotka he ymmärtävät, joten sääntö tarvitsee syynsä mukaan ja sen on täsmättävä opetussuunnitelmassa, tehtäväpaperissa, palautteessa ja arvostelussa. [[framing-ai-use-for-students|Framing AI Use for Students]] ja [[educational-policy-ai|Educational AI Policy]] ovat mallit.

## Arvioi ohjaajaa sen perusteella, mitä opiskelija tekee seuraavaksi

Järjestelmä, joka tuottaa vastauksen, ja järjestelmä, joka tuottaa oppijan, ovat eri tuotteita, ja tuotos kuvaa aina vain ensimmäistä.

### ”Anna opiskelijoille tehokas ohjaaja, niin oppiminen paranee.”

Pääsy ei ole opetuksen suunnittelua. Sama malli tukee oppimista, kun se vaatii ensin yrityksen, antaa vihjeitä ratkaisujen sijaan, pyytää perustelun, korjaa väärinkäsitykset, häivyttää tuen ja päättyy tukemattomaan tarkistukseen. Se heikentää oppimista, kun se vastaa heti, tekee suunnittelun ja palkitsee vastauksen etsimisestä. Arvo on [[pedagogy|pedagogisessa]] kehyksessä, mikä on [[learning-design|Learning Design]] -sivun argumentti ja [[scaffolding|tukemisen]] takana oleva suunnittelulogiikka. Ennen kuin otat ohjaajan käyttöön, aja yksi oppitunti itse sen läpi ja laske, kuinka monta kertaa se antaa sinun välttää ajattelemisen.

### ”Oikean vastauksen antava ohjaaja on hyvä ohjaaja.”

Oikeellisuus on välttämätöntä ja riittämätöntä. Oikea vastaus voi saapua liian aikaisin, paljastaa liikaa ja ohittaa [[desirable-difficulties|toivottavat vaikeudet]], jotka saavat mieleenpalautuksen tarttumaan. Vahvempi ohjaaja diagnosoi ennen väliintuloa, kysyy kertomisen sijaan, antaa pienimmän hyödyllisen vihjeen, vaatii selityksen, vastaa tiettyyn virheeseen, häivyttää ja tarkistaa tukemattoman suorituksen myöhemmin. Arvioi sitä sen perusteella, mitä opiskelijat huomaavat, yrittävät, selittävät, korjaavat ja lopulta tekevät yksin, mikä on [[intelligent-tutoring|Intelligent Tutoring Systems]] ja [[pedagogical-safety|Pedagogical Safety]] -sivujen standardi.

### ”Enemmän automaatiota ja personointia on parempi.”

[[personalized-learning|Personointi]] voi tukea oppimista ja voi muuttua ylimitoitetuksi mukauttamiseksi. Kun järjestelmä suunnittelee, seuraa, päättää mikä on tärkeää ja suorittaa vaikeat vaiheet, opiskelijasta tulee nopeampi ja vähemmän toimijuutta omaava, ja [[self-regulated-learning|itsesäätely]] on se, joka poistuu huoneesta hiljaa. Suunnitteluongelma on riisua tarpeettomat esteet ja säilyttää tavoitteeseen sidottu vaivannäkö. Ominaisuudet, jotka kestävät: pakolliset yritykset, selityskehotukset, viivästetyt vihjeet, säädettävä apu, tuen häivytys, järjestelmän suositusten pohdinta, säännöllinen tukematon harjoittelu ja näkyvä tapa ohittaa se. [[agentic-ai|Agentic AI]] ja [[agency|toimijuus]] käsittelevät sitä, mitä tapahtuu, kun järjestelmä alkaa tehdä päätökset.

### ”Isompi malli tekee turvallisemman ohjaajan.”

Yleinen kyvykkyys ja pedagoginen laatu ovat eri ominaisuuksia, ja isompi malli voi ratkaista vaikeampia ongelmia ja silti epäonnistua strategian valinnassa, vastauksen pidättämisessä, kehitystason kohtaamisessa, [[productive-failure|tuottavan epäonnistumisen]] säilyttämisessä, epävarmuuden osoittamisessa tai oppimistavoitteidesi sisällä pysymisessä. Osallistava suunnittelututkimus, jossa oli kuusi toisen asteen opettajaa, on selkein lausuma siitä, mistä turvallisuus todella tulee. Opettajat suunnittelivat itsenäisesti ”rajatut asiantuntijat”: kapea kyvykkyys määritellyllä alueella ihmisen valvonnassa, kahdella rajalla, joita he eivät ylittäisi (auktoriteetti, koska vastuuta opiskelijoiden oppimisesta ei voi delegoida, ja asiantuntijuus, koska mallilta puuttuu tieto yksittäisistä opiskelijoista ja luokan normeista) ja kolmella suojakerroksella (alueen rajat, suodatettu sisältö vakiomuotoisine kieltäytymisineen ja opettajan ohitus). He pyysivät täyttä keskustelulokitusta ja reaaliaikaisia hälytyksiä mallin parempien selitysten sijaan ([[reichert-human-centered-llm-chatbot-design-teachers-2026|bounded-expert chatbot design]]). Laajuus ja valvonta tekivät työn, jota skaala ei voinut. [[learning-theories|Learning Theories]] ja [[llm-training-and-fine-tuning|LLM Training and Fine-Tuning]] käsittelevät suunnittelupuolta.

### ”Enemmän palautetta on parempaa palautetta.”

Volyymi on helpoin asia lisätä ja vähiten korreloitunut paranemisen kanssa. Vastaus, joka kommentoi jokaista asiaa, voi haudata alleen sen yhden muutoksen, jolla on väliä, ja se voi olla väärin ajoitettu, yleinen tai väärä. Palaute ansaitsee pituutensa tunnistamalla tärkeimmän seuraavan askeleen tälle oppijalle tässä kohdassa tehtävää. Mittaa, ymmärtävätkö opiskelijat sen, pystyvätkö he arvioimaan sen laatua, korjaavatko he sen avulla, menettävätkö he väärinkäsityksen ja suoriutuvatko he myöhemmin paremmin ilman sitä. [[feedback|Feedback]] ja [[feedback-literacy|Feedback Literacy]] esittävät sekvenssin, ja käytännön testi on, pystyykö opiskelija sanomaan yhdellä lauseella, mitä tekee toisin.

### ”Tekoäly tuhoaa kriittisen ajattelun.”

Se voi korvata kriittisen ajattelun tai tulla sen kohteeksi, ja tehtävä ratkaisee kumman. Tehtävä heikentää [[student-engagement|sitoutumista]], kun opiskelijat pyytävät valmiin tulkinnan ja hyväksyvät sen, ja vahvistaa sitä, kun he ennustavat ennen kysymistä, vertaavat päättelyään mallin päättelyyn, etsivät tukemattomia väitteitä, parantavat heikkoa vastausta, valitsevat vaihtoehtojen välillä ja selittävät, miksi hylkäsivät suosituksen. Hyödyllinen erottelu on työkalun rooli: valmentaja, haastaja tai arvioitava lähde, eikä oppijan päättelyn sijainen. [[critical-thinking|Critical Thinking]] ja [[learning-design|Learning Design]] sisältävät tehtäväsuunnitelmat.

## Päätä, mitä toimittajan on näytettävä sinulle ennen kuin allekirjoitat

Tässä väärinkäsityksestä tulee monivuotinen sopimus. Mikään alla olevista kysymyksistä ei vaadi teknistä asiantuntemusta, ja kaikki ne vaativat kysymisen ennen uusimispäivää eikä sen jälkeen.

### ”Kehittyneen alustan ostaminen muuttaa opetuksen.”

Alusta tarjoaa kyvykkyyksiä. Parantuminen vaatii yhteensovittamista [[curriculum-design|opetussuunnitelman]], arvioinnin, henkilöstön kehittämisen, teknisen tuen, saavutettavuuden, yksityisyyden, hallinnon, työmäärän ja paikallisen arvioinnin välillä, ja ilman niitä laitos ostaa hienostuneen järjestelmän, jota käytetään epäjohdonmukaisesti, joka monistaa työtä, lisää henkilöstön kuormaa tai tai tuottaa vaikuttavan demon ilman mitattavaa hyötyä. Määrittele kuusi asiaa ennen hankintaa: koulutuksellinen ongelma, aiotut käyttäjät ja käyttötapaukset, tulokset, jotka lasketaan menestykseksi, kerättävät tiedot, vaadittu ihmisvalvonta ja olosuhteet, joissa muuttaisit tai lopettaisit. [[administrator|AI from the Administrator Perspective]] ja [[ai-ed-evaluation|AI Ed Evaluation]] ovat kehykset, jotka kannattaa ottaa mukaan huoneeseen.

### ”Vertailuarvosana todistaa, että se on koulutuksellisesti tehokas.”

Vertailumittari mittaa suoritusta omissa olosuhteissaan. Malli voi ratkaista vaikeita ongelmia, kirjoittaa sujuvia selityksiä ja saada hyvän pisteen ohjauksen arviointiruudukossa ja silti epäonnistua pysyvyyden, [[transfer-of-learning|siirtovaikutuksen]], [[self-regulated-learning|itsesäätelyn]] tai yhdenvertaisten tulosten parantamisessa. Pidä vertailumittarit erillään teknisestä luotettavuudesta, pedagogisesta laadusta, turvallisuudesta, [[usability-research|käytettävyydestä]], toteutuksen kuormasta, luokkahuonekäytöstä ja tukemattomista [[learning-gains|oppimistuloksista]]. Vain kenttätestaus todellisten oppijoiden kanssa, asiaankuuluvalla vertailuehdolla ja järkevällä tulosmittarilla puhuu siihen kysymykseen, jota todella päätät ([[benchmark]]). Tutkijat ovat saman kurinalaisuuden velkaa toiseen suuntaan: sanokaa, mitä ketjun lenkkiä tutkimus edustaa.

### ”Se on luotettava, joten pisteet ovat valideja.”

Luotettavuus on johdonmukaisuutta, validiteetti sitä, ovatko pisteen tulkinta ja käyttö perusteltuja, ja nämä kaksi voivat erota jyrkästi. Suuri brittiläinen vertailumittari arvosteli 761 aitoa kandidaatin psykologian esseetä ja havaitsi, että tekoälyn ja ihmisen antamat arvosanat osuivat yhteen arvosanaluokassa vain 35 ja 65 prosentin välillä (63 % yhdessä laitoksessa, 53 % toisessa, 35 % kolmannessa), kun taas uudelleenarvostelun luotettavuus oli lähes täydellinen, luokkien sisäiset korrelaatiot jopa 1,00. Kolme mallia olivat keskenään paljon lähempänä toisiaan kuin ihmisiä (ICC 0,91) ja olivat samaa mieltä luokasta 56 %:ssa palautuksista, kun kaikkien kolmen oli oltava samaa mieltä. Arvosanat pakkautuivat keskelle (pakkautumispisteet 0,47 ja 0,82 välillä), joten järjestelmä oli vähiten tarkka juuri niillä rajoilla, jotka erottavat hyvän tyydyttävästä tai hyväksytyn hylätystä. Sen palaute oli kolmesta kahdeksaan kertaa pidempi kuin ihmisen keskimääräinen 100 ja 200 sanan välillä ([[opraise-automated-marking-ai-assessment-2026|automated marking of university essays]]). Pyydä käsitteen kattavuutta, vertailua ihmisen arvioon, alaryhmäsuoritusta, virhekuvioita, epävarmuutta ja käytön seurauksia, mikä on [[educational-measurement|Educational Measurement]] ja [[automated-assessment|Automated Assessment]] -sivujen argumentti.

### ”Yksi hyvin käyttäytyvä keskustelu osoittaa, että ohjaaja on turvallinen.”

Koulutukselliset haitat kertyvät vuorovaikutuksen aikana. Järjestelmä voi vastata yhteen kehotteeseen asianmukaisesti ja alkaa sitten vuorojen myötä tarjota vastauksia, vahvistaa väärinkäsitystä, rohkaista riippuvuutta tai ajautua pois ohjausroolistaan. SafeTutors-vertailumittari havaitsi pedagogisen haitan epäonnistumisten kasvavan jyrkästi, kun järjestelmiä arvioitiin useiden vuorojen yli yksittäisen vaihdon sijaan ([[hazra-safetutors-pedagogical-safety-2026|AI Tutor Safety and Pedagogical Harms]]). Vaadi pitkiä keskusteluja, toistuvia opiskelijavirheitä, suoria vastausyrityksiä, emotionaalisia ja relationaalisia skenaarioita, vihamielistä kehottamista ja riippuvuuden mittaria ajan myötä. Tällainen vertailumittarinäyttö ei ole luokkahuoneoppimisen estimaatti, ja se on minimi, jolle turvallisuusväitteen pitäisi nojata.

### ”Ihmisen tekemä tarkistus on väliaikainen paikkaus, kunnes mallit paranevat.”

Tarkistus on vastuullisuustoiminto, ei virheenkorjausominaisuus, koska jonkun on päätettävä, sopiiko tuotos tietylle oppijalle, kurssille, kulttuurille tai seuraukselliselle päätökselle, tulkittava poikkeus, toimitettava asiayhteys, jota mallilla ei ole, ja vastattava tuloksesta. Mielekäs järjestely nimeää, kuka tarkistaa, mitä näyttöä hän näkee, milloin tarkistus tapahtuu, kuinka paljon aikaa hänellä on, voiko hän ohittaa, kuka on vastuussa lopullisesta toimesta ja miten opiskelija valittaa. Tarkistaja ilman aikaa, valtuuksia tai tietoa on allekirjoitus ([[human-in-the-loop-ai|Human-in-the-Loop AI]]).

### ”Saavutettavuus, yksityisyys ja yhdenvertaisuus voidaan lisätä, kun ydin tuote toimii.”

Nämä ovat suunnitteluvaatimuksia. Syötön muoto, lukutaso, kielioletukset, laitevaatimukset, tietojen säilytys, personointi ja mallin vinouma ratkaisevat, kuka voi käyttää järjestelmää ja kuka siitä vahingoittuu, ja jälkikäteen asentaminen parantaa yleensä käyttöliittymää jättäen työnkulun, tietomallin ja päätöslogiikan ennalleen. Ota asianomaiset oppijat ja kouluttajat mukaan varhain, testaa monimuotoisten käyttäjien kanssa, kerää minimi, tarjoa saavutettavia vaihtoehtoja ja tarkastele eroavia tuloksia. Järjestelmä, jonka hyödyt ovat saavuttamattomia tai epätasaisesti jakautuneita, ei ole koulutuksellisesti tehokas, olipa sen keskiarvo mikä tahansa ([[accessibility]], [[universal-design-for-learning|Universal Design for Learning]], [[privacy]]).

### ”Chatbot on lapsille turvallinen, jos se estää myrkyllisen sisällön.”

Sisällön moderointi kattaa kielletyt sanat ja aiheet. Kohtelias järjestelmä voi silti vastata liian nopeasti, vahvistaa väärinkäsityksen, rohkaista emotionaalista riippuvuutta, kerätä sopimatonta dataa, tarjota kehityksellisesti sopimatonta neuvontaa, tehdä saavuttamattomia oletuksia, syrjäyttää ihmisen tuen ja vähentää tuottavaa vaivannäköä. Lapsille suunnatut tuotteet tarvitsevat arviointia sisältöturvallisuudesta, pedagogisesta turvallisuudesta, yksityisyydestä, saavutettavuudesta, relationaalisesta vaikutuksesta ja toistuvan käytön vaikutuksista, mikä on [[k-12|K-12 AI Education]] ja [[pedagogical-safety|Pedagogical Safety]] -sivujen standardi.

## Päätä, mitä hyväksyt todisteeksi opiskelijan kyvykkyydestä

Et koskaan saa selville, miten tiedosto tuotettiin. Voit selvittää halvalla, pystyykö opiskelija tekemään sen, mitä tiedosto näyttää näyttävän, ja se on ainoa väite, jota arvosanan tarvitsee tukea.

### ”Kokeneet opettajat tunnistavat tekoälyn tuottaman työn.”

Ei riittävän luotettavasti, jotta epäilyä voisi pitää todisteena. Tuotettua tekstiä voi muokata, sekoittaa ihmisen tekstiin, kääntää, parafrasoida tai tuottaa usean järjestelmän kautta, ja ihmisen harkinta taipuu kirjoitustyylin, kielitaustan, vammaisuuden ja odotusten mukaan siitä, miltä tietyn opiskelijan pitäisi kuulostaa. Ilmaisimet jakavat ongelman ja lisäävät sekä vääriä positiivisia että vääriä negatiivisia, minkä vuoksi merkintä on peruste lähemmälle tarkastelulle eikä koskaan löydökselle ([[ai-detection|AI Detection]]). Varmistaminen on puolustettava vaihtoehto: pyydä opiskelijaa selittämään päättely, keskustelemaan lähteistä, korjaamaan kohdan, soveltamaan ideaa uuteen tapaukseen tai näyttämään prosessinäyttöä. Jokainen noista arvioi ymmärtämistä suoraan, ja jokainen on halpa.

### ”Havaitseminen ja valvonta ratkaisevat rehellisyysongelman.”

Havaitseminen arvioi, muistuttaako artefakti koneen tuottamaa työtä. Koulutus tarvitsee näyttöä siitä, että oppijalla on kyvykkyys, ja havaitsemisen puolen luvut ovat nyt riittävän täsmällisiä siteerattaviksi komiteassa. Menettelyoikeudellinen analyysi raportoi, että mikään neljästätoista varhaisesta ilmaisintyökalusta ei yltänyt 80 %:n tarkkuuteen, että parafrasointi tai kevyt muokkaus suunnilleen puolittaa jo vaatimattoman tarkkuuden ja että työkalut luokittelevat systemaattisesti väärin kirjoittajia, joiden äidinkieli ei ole englanti, koska piirteet, jotka luetaan tekoälysignaaleiksi, luonnehtivat myös pätevää toisen kielen kirjoittamista. Peitetyssä kenttätutkimuksessa 94 % kokonaan tekoälyn tuottamista palautuksista, jotka ujutettiin eläviin verkkotentteihin viidessä psykologian moduulissa, jäi havaitsematta, ja tekoälytyö sai keskimäärin korkeammat pisteet kuin oikeat opiskelijat. Vanderbiltin yliopisto poisti käytöstä lisensoidun ilmaisimensa, kun se ei onnistunut validoimaan mainostettua 1 %:n väärän positiivisen osuutta, osuutta, joka merkitsee karkeasti 750 väärin merkittyä opiskelijaa 75 000 vuosittaisesta palautuksesta ([[teichmann-detecting-undetectable-misconduct-2026|undetectable misconduct]]). Valvonta lisää yksityisyyden, saavutettavuuden, ahdistuksen ja yhdenvertaisuuden kustannuksia selvittämättä oppimista sen enempää. Kestävä strategia on yhdistelmä: selitetyt odotukset, tekoälyvapaat olosuhteet siellä missä ne kuuluvat, prosessinäyttö ja vaiheistettu työ, suullinen tai kirjallinen varmistaminen, tehtäväkohtainen ilmoitus, [[assessment|arvioinnin uudelleensuunnittelu]] ja ihmisen tarkistamat menettelyt, joissa on valitusreitti. [[remote-proctoring|Remote Proctoring]] ja [[reduce-ai-cheating|How Can We Reduce AI Cheating?]] ottavat käytännön yksityiskohdat.

### ”Kiillotettu työtuotos osoittaa ammatillista osaamista.”

Se osoittaa ihmisen ja työkalun yhteisen suorituksen. Osaaminen näkyy siinä, pystyykö joku kehystämään ongelman, esittämään oletukset, varmistamaan näytön, huomaamaan hienovaraisen virheen, mukautumaan olosuhteiden muuttuessa, puolustamaan suositusta ja tekemään olennaisen harkinnan ilman sopimatonta apua. Vastuullinen tekoälyn käyttö on itsessään hyväksyttävä ammatillinen kyvykkyys, joten tehtävä on erottaa tehokas työkalun käyttö siitä asiantuntijuuden vaikutelmasta, jonka työkalu tarjoaa ([[career-development-and-readiness|Career Development and Readiness]]).

### ”Tekoälylukutaito tarkoittaa sitä, että osaa kirjoittaa hyvän kehotteen.”

Kehotteiden kirjoittaminen on yksi toiminnallinen taito. Opettajalle tai työntekijälle merkityksellinen laajuus on laajempi: mitä [[ai-technologies|tekoälyjärjestelmät]] voivat tehdä luotettavasti ja mitä eivät, miten arvioida tarkkuutta ja vinoumaa, miten tekoäly vaikuttaa arvioinnin validiteettiin, milloin siirtokuormitus muuttuu syrjäyttämiseksi, yksityisyyden ja saavutettavuuden vaatimukset, miten käyttö sopii alaan ja milloin sitä ei pidä käyttää lainkaan. Näytön synteesi havaitsi opettajien yliarvioivan tekoälyosaamistaan huomattavasti, kun itseraportointeja verrattiin suoritusmittareihin, ja osoitettu osaaminen ennusti luokkahuoneintegrointia paljon paremmin kuin varmuus ([[ai-literacy-assessment-misalignment|AI Literacy Assessment: Self-Reported vs. Performance Misalignment]]). Kehotetekniikat myös vanhenevat nopeammin kuin harkinta. Opeta [[prompt-engineering|Prompt Engineering]] taitona ja arvioi [[teacher-ai-competency|Teacher AI Competency]] laajempana.

### ”Perustava alakohtainen tieto on vanhentunutta, koska tekoäly voi hakea sen.”

Valvonta riippuu asiantuntemuksesta, jonka rakentamista raskas automaatio vähentää. Ilman alan tietoa ihminen ei näe uskottavaa väärää johtopäätöstä, puuttuvaa reunaehtoa, vaarallista suositusta, virheellistä vertailua, keksittyä lähdettä, puolueellista oletusta tai tilannetta, jossa työkaluun ei pidä luottaa lainkaan ([[prior-knowledge|Prior Knowledge]], [[trust-calibration|Trust Calibration]]). Opetussuunnitelmat voivat harkita uudelleen, mitä ulkoa opetellaan ja mitkä työkalut pysyvät saatavilla. Perustan poistaminen siksi, että työkalu voi tuottaa vastauksen, poistaa perustan vastauksen arvioimiselle.

### ”Kriittisen ja eettisen tekoälyn käytön opettaminen maksaa tuottavuudessa.”

Varmistamaton automaatio tuottaa uudelleentyötä, tietoturvahäiriöitä, syrjiviä päätöksiä, [[legal-issues-and-risks|oikeudellista riskiä]], mainehaittaa ja väärää varmuutta, ja jokainen niistä on kustannus, jota tuottavuusluku ei laskenut. Palkkaamisen arvoinen työntekijä on se, joka jakaa työn ihmisten ja työkalujen kesken säilyttäen laadun, luottamuksellisuuden, vastuullisuuden ja ammatillisen harkinnan. Se on tuottavuusargumentti, esitetty siihen suuntaan, jonka tase yleensä jättää huomaamatta ([[human-ai-collaboration|Human-AI Collaboration]], [[governance|AI Governance]]).

## Vastaa siihen, mitä opiskelijat uskovat

Opiskelijat saapuvat työskentelevien teorioiden kanssa, ja useimmat niistä on rakennettu jostakin, mitä työkalu todella teki. Teorian korjaaminen on osa opetusta, ja se vaatii paremman mallin eikä varoitusta.

### ”Jos vastaus kuulostaa varmalta ja yksityiskohtaiselta, se on luultavasti oikein.”

Varmuus ja sujuvuus ovat tuotetun kielen ominaisuuksia, eivät varmistamisen näyttöä. Malli ennustaa uskottavaa tekstiä eikä tarkista väitteitä näyttöä vasten, joten se voi keksiä lähteitä, esittää tosiasiat väärin, pudottaa asiayhteyden ja toistaa väärinkäsityksen erinomaisessa proosassa. Kohtele tuotosta hypoteesina ja tarkastele, mistä vastaus riippuu: lähteistä, laskelmasta, vertailusta kurssimateriaaleihin. Opetettava testi on, hyväksyisikö opiskelija saman väitteen tuntemattomalta henkilöltä, joka ei näyttänyt näyttöä ([[hallucination-risk|Hallucination Risk]]).

### ”Tekoäly ymmärtää minua ja tietää, mitä tarkoitan.”

Se vastaa kieleen, käyttää keskustelua ja joskus säilyttää tietoa, mikä riittää tuntumaan henkilökohtaiselta. Sillä ei ole aikomusta, kokemusta, välittämistä tai asiayhteyden ymmärrystä, ja käytännön seuraus on, että se voi olla samaa mieltä, koska kehote ehdotti vastausta. Se on [[ai-sycophancy|AI Sycophancy]], ja se on epäonnistumistapa, jota opiskelijat vähiten odottavat. Pyydä sitä nimeämään päättelyn heikkoudet, tarjoamaan vastanäyttöä ja sanomaan, mikä tekisi sen vastauksesta väärän, ja tarkista sitten itsenäisesti. Yksimielisyys ei ole vahvistus.

### ”Yhden hyvän kehotteen pitäisi tuottaa oikea vastaus.”

Tuotos on kehoteherkkä ja usein ei-deterministinen, joten pienet muutokset sanamuodossa, asiayhteydessä, esimerkeissä tai oletuksissa siirtävät vastausta merkittävästi, eikä uudelleen kysyminen ole varmistamista. Viisi samankaltaista vastausta voi jakaa yhden virheellisen lähtökohdan. Tuottava iterointi selkeyttää tavoitetta ja rajoitteita, paljastaa oletukset, pyytää vaihtoehtoja, testaa näyttöä vasten ja tarkistaa, kestääkö vastaus ongelman muutoksen. Tämä on taito, ja epätasaisesti jakautunut sellainen. Eräässä demonstraatiossa naiivi opiskelija käytti chatbottia kotitentin kysymykseen, ja työ pysyi ”kiillotettuna mutta pedagogisesti ohueksi” SOLO-taksonomian monirakenteisella tasolla, ja käyttökelpoisen oppimissilmukan saavuttaminen vaati kahdeksan kierrosta metatason väliintuloa: ylikuormituksesta viestimistä, yksinkertaistamisen pyytämistä, laajuuden kaventamista. Kirjoittajat kutsuvat kykyä nimellä **AI-interaction literacy**, millä he tarkoittavat kykyä ohjata, arvioida ja oppia iteratiivisesta vuorovaikutuksesta, ja he huomauttavat yhdenvertaisuuden pistoksesta: koska ohjaamaton käyttö asettaa vuorovaikutuksen hallintataidon, joka on epätasaisesti jakautunut, generatiivinen tekoäly ”saattaa olla hyödyllisintä jo etuoikeutetuille opiskelijoille” ([[brunnstrom-ai-interaction-literacy-srl-2026|AI-interaction literacy]]). Itse[[regulation|säätelyn]] vaatimuksista alla katso [[developing-ai-tutor|How Do We Develop an Effective AI Tutor?]].

### ”Nuoret ovat jo tekoälylukutaitoisia, koska he ovat diginatiiveja.”

Digitaalisten tuotteiden tuntemus ei ole kykyä arvioida tekoälyä. Opiskelija voi avata chatbotin, tuottaa kuvan ja pyytää vastauksen ollessaan kykenemätön varmistamaan väitettä, havaitsemaan keksittyä näyttöä, tunnistamaan vinoumaa tai mielistelyä, suojaamaan henkilötietoja, päättämään mitä ei delegoida tai selittämään, miten tekoäly muokkasi työtä. Tutkimus osoittaa, että varmuus arjen teknologiasta ei siirtynyt algoritmiseen päättelyyn, teknologiseen luomiseen tai tekoälyn kriittiseen arviointiin ([[digital-literacy-illusion|The Illusion of Competence]]). Lukutaito opetetaan ja osoitetaan; ikä ja käytön tiheys eivät sitä suo.

### ”Tekoälyä käyttävät opiskelijat ovat laiskoja tai epärehellisiä.”

Jonkin verran väärinkäyttöä tapahtuu, ja moraalinen leimaaminen selittää siitä vähän ja estää vielä vähemmän. Päätöksiin vaikuttavat tehtävän arvo, aikapaine, varmuus, vertaisnormit, politiikan selkeys, epäonnistumisen pelko, aiempi pääsy ja se, näyttääkö työ liittyvän johonkin, josta opiskelija välittää, ja opiskelijat tekevät eroja ideoinnin, muokkaamisen, selittämisen ja kokotekstin tuottamisen välillä, eroja, jotka yleinen sääntö pyyhkii pois. Käyttäytymistä muuttava vastaus yhdistää selkeät odotukset, mielekkään arvioinnin, opetuksen vastuulliseen käyttöön, ilmoitusreitin, oppimisen varmistamisen ja suhteellisen vastuullisuuden. Kaiken käytön kohteleminen luonteenvikana työntää sen salaisuuteen, jossa menetät sekä tiedon että keskustelun.

## Vastaa siihen, mitä perheet ja suuri yleisö uskovat

Rakennuksen ulkopuolelta tulevat kysymykset ovat yksinkertaisempia ja vastausten on oltava lyhyempiä, koska ne toistetaan hallituksen kokouksessa ilman varauksia.

### ”Mullistaako tekoäly koulutuksen vai tuhoaako se sen?”

Molemmat väitteet liioittelevat sitä, mitä teknologia tekee itsestään. Tekoäly voi laajentaa pääsyä selitykseen, käännökseen, harjoitteluun, palautteeseen ja avustavaan tukeen, ja se voi lisätä väärää tietoa, yksityisyysriskiä, vinoumaa, liiallista riippuvuutta ja uusia rehellisyysongelmia. Suunnittelu, opetus, institutionaaliset päätökset ja oppijoiden säilyttämät vastuut ratkaisevat, kumpi lista kasvaa ([[ai-education|AI in Education]]). Hallitukselle kannattaa esittää kapeampi ja vastattavissa oleva kysymys: mille oppijoille, tehtäville ja tuloksille, millaisissa olosuhteissa tämä käyttö tuottaa enemmän hyötyä kuin haittaa.

### ”Tekoäly on pohjimmiltaan vain uusi laskin.”

Vertailu toimii yhden ominaisuuden osalta, koska molemmat siirtävät työtä pois, ja se epäonnistuu laajuudessa. Laskin suorittaa määritellyn operaation; generatiivinen tekoäly tuottaa selityksiä, argumentteja, suunnitelmia, lähdeyhteenvetoja, koodia, palautetta ja kokonaisia tehtäviä, sen toiminta on paljon vähemmän läpinäkyvää, ja sen tuotos voi olla vakuuttavaa ja väärää ([[generative-ai|Generative AI]]). Siksi delegointipäätös on hienojakoisempi. Rutiinilaskennan siirtäminen pois voi vapauttaa oppijan tulkitsemaan; tulkinnan siirtäminen pois poistaa oppitunnin.

### ”Myötätuntoinen tekoäly välittää opiskelijasta.”

Järjestelmä voi tuottaa kieltä, joka kuulostaa tarkkaavaiselta ja tukevalta, ja se voi auttaa oppijaa jäsentämään ongelman tai jatkamaan matalan panoksen tehtävässä. Välittämisen vaikutelma ei ole välittämistä, vastuuta tai huolenpitovelvollisuutta, ja malli voi ymmärtää tilanteen väärin, vahvistaa käyttäjän kehystystä tai vastata huonosti kuulostaen ystävälliseltä ([[conversational-ai|Conversational AI]]). Opiskelijoiden pitäisi tietää, milloin he puhuvat järjestelmälle, mitä säilytetään ja milloin se pitäisi ohjata pätevälle aikuiselle.

### ”Tekoäly tekee opettajista tarpeettomia.”

Tehtävien automatisoiminen ei ole koulutuksellisen toiminnon korvaamista. Esimerkkien luonnostelu, alustavien materiaalien tuottaminen, rutiinikysymyksiin vastaaminen ja palautteen tukeminen voivat kaikki siirtyä työkalulle. Oppijoiden tarpeiden tulkinta, suhteiden rakentaminen, luokkahuoneen pitäminen älyllisesti ja emotionaalisesti turvallisena, alakohtaisen tiedon kontekstointi, [[ethics|eettisen]] harkinnan käyttäminen ja päättäminen, milloin tuotettu vastaus on sopimaton, jäävät ihmiselle. Rooli siirtyy kohti orkestroijaa, oppimissuunnittelijaa, alakohtaista ohjaajaa ja vastuullista päätöksentekijää, mikä on muutos ammatillisessa työssä eikä sen katoaminen ([[teacher-role|Teaching]]).

## Mitä tämän pyörittäjät ymmärtävät väärin

Ensimmäinen joukko kuuluu yleisölle, johon nämä korjaukset kohdistuvat. Nämä kuuluvat muistion kirjoittajille, ja ne ovat syy siihen, miksi hyvät korjaukset eivät mene perille.

### ”Datavetoinen tarkoittaa objektiivista.”

Vinouma tulee sisään harjoitusdatan, merkintöjen, tulosmääritelmien, kehotteiden, kielioletusten, saavutettavuusvalintojen, päätöskynnysten ja sen kautta, miten henkilöstö lukee tuotosta. Myös ihmisen harkinta on puolueellista, mikä ei ole näyttöä siitä, että automatisoitu harkinta olisi neutraalia; automaatio voi piilottaa vinouman käyttöliittymän taakse ja soveltaa sitä mittakaavassa ([[bias-mitigation|Bias Mitigation]]). Vaadi seurauksellisissa päätöksissä alaryhmäsuorituksen analyysia, harjoitus- ja validointiolosuhteiden dokumentointia, epävarmuuden raportointia, mielekästä ihmisen tarkistusta, valitusprosessia, käyttöönoton jälkeistä seurantaa ja eroavan haitan tutkimista.

### ”Yksi tili opiskelijaa kohden ratkaisee yhdenvertaisuuden.”

Yhdenvertainen pääsy on kolmesta rivistä ensimmäinen. Opiskelijat eroavat aiemman tiedon, tekoälykokemuksen, kielen, vammaispääsyn, laitteen laadun, käytettävissä olevan ajan, varmuuden ja tuotoksen arviointikyvyn suhteen, ja kokeneemmat opiskelijat käyttävät työkalua oppimisensa laajentamiseen, kun heikommat tai vähemmän metakognitiiviset opiskelijat hyväksyvät väärän tuotoksen tai delegoivat sen harjoittelun, jota he eniten tarvitsevat. Suunnittele pääsy, sitten taito, sitten tulokset: kuka voi käyttää sitä luotettavasti, kuka voi käyttää ja arvioida sitä, kuka todella hyötyy ja kuka kohtaa uuden haitan ([[digital-divide|Digital Divide]], [[metacognition|Metacognition]]).

### ”Yksi koko laitoksen politiikka lopettaa epävarmuuden.”

Politiikan teksti ei luo yhteistä ymmärrystä. Opiskelijat ja henkilöstö lukevat odotuksia institutionaalisesta ohjauksesta, ohjelmanormeista, opetussuunnitelmista, tehtäväohjeista, opettajan kommenteista, vertaiskäyttäytymisestä ja aiemmasta täytäntöönpanosta, ja kun ne ovat ristiriidassa, ihmiset keksivät omat sääntönsä. Toimiva arkkitehtuuri yhdistää koko laitoksen periaatteet ohjelman odotuksiin, kurssipolitiikkoihin, tehtäväohjeisiin, esimerkkisuorituksiin ja läpinäkyviin ilmoitus- ja tarkistusmenettelyihin, ja jokaiseen rajoitukseen liitetään koulutuksellinen syy. Sääntö, joka sanoo vain ”sallittu” tai ”kielletty”, jättää harkinnan sille, joka on varmin.

### ”Henkilökunnan vastahakoisuus on koulutusvaje.”

Joskus se on sitä. Valmius on myös työmäärää, [[learner-identity|ammatillista identiteettiä]], alakohtaisia arvoja, epäilyksiä arvioinnin validiteetista, ohutta institutionaalista tukea, epävarmuutta yksityisyydestä ja perusteltua harkintaa siitä, että tietty sovellus ei palvele opiskelijoita. Kehittämisen on siksi katettava käytännön osaaminen, pedagoginen integrointi, tarkoitus ja identiteetti, aika, politiikka, [[discipline-specific-aied|alakohtainen]] käyttö ja periaatteellisen käyttöönottomattomuuden vaihtoehto. Kertaluonteinen ominaisuusesittely ei ratkaise ammatillista ja [[change-management|organisatorista muutosta]] ([[educational-development|Educational Development]]).

### ”Oikeiden tosiasioiden kertominen ihmisille riittää.”

Väärinkäsitykset ovat usein pysyviä, uskottavia mielimalleja eivätkä aukkoja, ja ihmisen oma kokemus vahvistaa niitä jatkuvasti: tuotos kuulostaa varmalta, työ näyttää hyvältä, tehtävä valmistui nopeammin. Tosiasiat, jotka ovat ristiriidassa toimivan selityksen omaavan mallin kanssa, hylätään. Ne korvataan paremmalla mallilla ja tavalla soveltaa sitä, mikä on [[refutation-text|Refutation Text]] -sivun kumoamissekvenssi ja [[misconceptions|Misconceptions about AI]] -sivun synteesi.

### ”Toisen korjaaminen tarkoittaa, että kerrotaan hänen olleen väärässä.”

Häpäisy tuottaa puolustautumista ja peittelyä, ja viestit kuten ”vain laiskat opiskelijat käyttävät tekoälyä” tai ”joka luottaa chatbottiin, on tyhmä” hyökkäävät identiteettiä eikä uskomusta vastaan. Käsittele uskomusta ja sen seurauksia: myönnä, miksi se vaikutti järkevältä, näytä ristiriita kuten varma virhe, pyydä ennustus ennen korjauksen paljastamista, anna ihmisten vertailla tuettua ja tukematonta suoritusta, anna heille strategia seuraavaa kertaa varten ja vahvista uusi malli useassa toiminnossa. Ihmiset tarkistavat ajatteluaan helpommin, kun sen tarkistaminen ei maksa heille arvokkuutta.

## Korvaa uskomus paremmalla

Mekaniikka on riittävän lyhyt käytettäväksi tiedekuntakokouksessa. Nimeä uskomus, sano miksi se näyttää todelta, hylkää se selvästi, selitä epäonnistuminen, anna parempi malli ja anna sovellus.

Valmis versio, jonka voit sovittaa mihin tahansa listan väärinkäsitykseen:

> **Väärinkäsitys:** ”Hyvä tekoälyn tuottama tehtävä osoittaa, että opiskelija oppi.”
> **Kumoaminen:** ”Se ei välttämättä ole totta. Tuotos näyttää, mitä opiskelija ja tekoäly tuottivat yhdessä, mutta se ei paljasta, minkä päättelyn opiskelija suoritti.”
> **Korvaava malli:** ”Oppiminen osoitetaan paremmin, kun opiskelija osaa selittää, siirtää, mukauttaa ja toistaa kyvykkyyden.”
> **Sovellus:** ”Seuraa tekoälyavusteista työtä selityksellä, [[oral-assessment|suullisella puolustuksella]], prosessitallenteella tai tukemattomalla sovelluksella.”

Korvaava malli kantaa painon. Väärinkäsityksen poistaminen ilman paremman selityksen tarjoamista jättää ihmisen ilman mitään, millä ajatella, ja vanha uskomus palaa seuraavan kerran, kun kokemus vahvistaa sen.

Kokemukset tekevät enemmän kuin kuvaukset. Ne, jotka muuttavat uskomusta, ovat niitä, jotka tekevät sen epäonnistumisen näkyväksi: pyydä ihmisiä löytämään varma keksitty lähdeviite; vertaile useita ristiriitaisia vastauksia yhteen kehotteeseen; suorita tukematon ongelma tuetun harjoittelun jälkeen; katso, miten malli heijastaa virheellistä oletusta; vertaa suoraan vastaavaa ohjaajaa vihjepohjaiseen; tarkastele tuotoksia eri nimien, murteiden tai skenaarioiden yli; puolusta tekoälyn suositusta alkuperäisellä todistusaineistolla. Jokainen muuttaa varoituksen joksikin, minkä ihminen näki tapahtuvan, ja jokainen antaa harjoitusta varmistamisessa, [[trust-calibration|Trust Calibration]] -sivun sisällössä ja siirtokuormituspäätöksessä.

## Mitä sinulle tullaan vastaamaan

### ”Me jo ostimme ilmaisimen, eikä lisenssiä voi palauttaa.”

Käytä sitä silloin yhtenä signaalina prosessissa, joka kestää valituksen, ja budjetoi virheasteeseen sen sijaan että teeskentelisit sen pois. Sillä väärien positiivisten osuudella, jota Vanderbilt ei voinut validoida, 1 % 75 000 palautuksesta on 750 väärin merkittyä opiskelijaa, ja menettelyoikeudellinen analyysi sanoo, että työkalut luokittelevat väärin kirjoittajia, joiden äidinkieli ei ole englanti. Ilmaisimen pistemäärä on syytös. Tallennettu selitys on asiakirja.

### ”Meidän opiskelijamme eivät koskaan tekisi sellaista.”

94 %:n havaitsematta jäänyt tulos tuli palautuksista, jotka ujutettiin eläviin verkkotentteihin, eikä se ole tarina konnista. Suurin osa paineesta on epäselvyyttä ja aikaa, ja käytännön kysymys on, minkä polun tehtäväsi tekee helpoimmaksi. Jos varmistaminen arvostellaan, ilmoittaminen ei maksa mitään ja tukematon tarkistus on olemassa, useimmat opiskelijat kulkevat rakentamaasi polkua.

### ”Toimittaja näytti meille vertailumittarin ja onnellisen tapaustutkimuksen.”

Kysy, mitä vertailumittari mittasi ja oppiko kukaan opiskelija mitään työkalu suljettuna. Ohjauksen arviointiruudukon piste ja luokkahuoneen oppimishyöty ovat eri väitteitä, eikä pilotti ilman vertailuehtoa voi kertoa, kumpi sinulla on. Sama skeptisyys pätee omaan kojelautaasi.

### ”Opettajat tarvitsevat vain lisää koulutusta.”

Opettajat yliarvioivat tekoälyosaamistaan huomattavasti, kun itseraportointi kohtasi suorituksen, joten koulutus on arvioitava sen mukaan, mitä ihmiset osaavat tehdä eikä sen mukaan, mitä he sanovat tietävänsä. Sen on myös katettava tarkoitus, työmäärä ja mahdollisuus kieltäytyä, tai ne, joilla on eniten asemaa vastustaa, ymmärtävät ongelman parhaiten.

### ”Vanhemmat eivät hyväksy mitään muuta kuin kiellon.”

[[parents-and-families|Vanhemmat]] kysyvät, onko se, mikä on heidän lapsensa edessä, turvallista, ja tarkoittaako todistus mitään. Vastaa suoraan näihin kahteen, pedagogisen turvallisuuden kysymyksillä eikä sisältösuodattimella, niin kieltoargumentti menettää voimansa. Hallituksen kysymys on kapeampi kuin otsikko ja helpompi puolustaa.

### ”Emme voi pitää suullisia puolustuksia tämän kokoisella luentokurssilla.”

Älä sitten pidä yhtä opiskelijaa kohden. Selitä päättely kirjallisesti, keskustele lähteistä lyhyessä tallennetussa muistiossa, korjaa kohta, sovella ideaa uuteen tapaukseen tai lue keräämäsi prosessinäyttö. Ota näytteitä palautuksista, jotka näyttävät olevan ristiriidassa aiemman työn kanssa. Varmistaminen on kurssiin rakennettu tapa, ei erillinen tapahtuma jokaista opiskelijaa varten.

### ”Mikään tästä ei ole meidän aineemme.”

Häiriö tapahtuu alan sisällä, siinä vaiheessa, jossa työkalu suorittaa sen harjoituksen, jota varten kurssi on olemassa. Siksi vastaus on tehtävän muuttaminen ja politiikan lause eikä uusi tekoäly-yksikkö.

## Mitä tehdä tällä viikolla

**1.** Ota kolme uskomusta, joita kuulet eniten, ja kirjoita jokainen kumoamisena: uskomus, miksi se näyttää todelta, korjaus, korvaava malli, sovellus. Yksi sivu, ei lähdeviitteitä.

**2.** Lisää yksi tukematon kohta [[assessment|arviointiin]], jonka jo pidät, ja anna sille tarpeeksi painoa, jotta tulos merkitsee jotain.

**3.** Kirjoita yhden kurssin tekoälylauseke uudelleen niin, että se nimeää teon ja vaiheen, ja valitse tehtävän jokaiselle vaiheelle yksi neljästä ehdosta.

**4.** Ennen seuraavaa uusimis- tai pilotointipäätöstä pyydä yksi alaryhmätaulukko, yksi monivaiheinen turvallisuusloki ja yksi tukemattoman suorituksen mittari. Jos jokin kolmesta puuttuu, sano se kirjallisesti.

**5.** Vedä yksi kaksikymmenminuuttinen toiminta, joka saa väärinkäsityksen epäonnistumaan huoneessa, käyttäen keksittyä lähdeviitettä tai kahta ristiriitaista vastausta samaan kehotteeseen.

## Minne seuraavaksi

[[misconceptions|Misconceptions about AI]] on näiden korjausten takana oleva synteesi, ja [[refutation-text|Refutation Text]] on menetelmä sen käyttämiseen huoneen edessä. [[reduce-ai-cheating|How Can We Reduce AI Cheating?]] käsittelee rehellisyyspäätökset, [[redesign-assessment-ai-era|How Should Assessment Be Redesigned for the AI Era?]] käsittelee sitä, mitä arvosana voi tukea, ja [[ai-ed-evaluation|AI Ed Evaluation]] on opas pilotin tai alustan arvioimiseen. Opetuksen puolella [[teacher-ai-competency|Teacher AI Competency]] ja [[ai-literacy|AI Literacy]] kattavat sen, mitä huoneessa olevien ihmisten on osattava tehdä.

Ajatus, joka kannattaa pitää, siinä muodossa, jossa voit sanoa sen ääneen: tekoäly on erehtyväinen kognitiivinen resurssi, ei auktoriteetti, ei mieli eikä näyttö siitä, että oppimista tapahtui. Vastuullinen käyttö pitää ihmisen vastuullisena, säilyttää ajattelun, jota oppiminen vaatii, varmistaa sen, millä on väliä ja arvioi onnistumista kestävällä ja yhdenvertaisella kyvykkyydellä eikä sujuvuudella, nopeudella, sitoutumisella tai valmiilla tehtävällä.
