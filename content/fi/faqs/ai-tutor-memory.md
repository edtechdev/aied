---
title: "Mitä tekoälyohjaajan tulisi muistaa opiskelijasta, ja milloin sen tulisi muuttaa mieltään?"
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
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
translation_of: faqs/ai-tutor-memory
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja."
---

*Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja.*

Oletetaan, että kävit collegen ohjauskeskuksessa lukukauden ensimmäisellä viikolla ja sait apua murtolukujen yhteenlaskuun.

Seuraavalla kerralla ohjaaja muisti sinut, muisti, mitä olit työstämässä, ja kysyi, miten sinulla meni visailussa.

Hienoa.

Oletetaan nyt, että on lukukauden loppu. Teet harjoitusloppukoetta, ja aina kun eteen tulee murtolukuja sisältävä tehtävä, esiin ponnahtaa pieni kertaus yhteisen nimittäjän löytämisestä.

Kuinka monta kertaa sinun täytyy saada tehtävä oikein, ennen kuin [[intelligent-tutoring|tekoälyohjaajasi]] unohtaa, että sinulla oli sen kanssa vaikeuksia?

Ja entä jos olitkin paikalla ensimmäisellä viikolla auttamassa tytärtäsi *hänen* kotitehtävissään?

## Jos sinulla on vain minuutti aikaa

**Kysy jokaisesta asiasta, jonka haluat ohjaajan muistavan, mitä se tekisi opiskelijan hyväksi toisin, mikä saisi sen muuttamaan mieltään ja milloin se voisi unohtaa asian.**

Muista, mitä opiskelija on saavuttanut, myös mitä hän osaa nyt tehdä itsenäisesti. Anna opiskelijoille tapa nähdä ja korjata se, mitä ohjaaja uskoo tietävänsä heistä. Ole erityisen varovainen, kun välität tuota tietoa muille ihmisille tai muille ohjelmistoille.

Aloittaisin kokeilemalla toimintoa ilman pysyvää muistia. Monissa tapauksissa ohjaajan tarvitsee tietää vain, mitä opiskelija työstää juuri nyt.

## Mitä tarkoitat muistilla?

Jos viittaan ”toiseen kappaleeseen” luonnosta koskevassa keskustelussa, on hyödyllistä, että ohjaaja muistaa, mistä kappaleesta puhumme. Tarvitseeko sen säilyttää kopio jokaisesta koskaan kirjoittamastani luonnoksesta?

On useita erilaisia asioita, joita saatamme haluta seurata.

| Mitä ohjelmisto muistaa | Mahdollinen käyttötapa | Milloin harkita uudelleen |
| --- | --- | --- |
| Nykyinen tehtävä, luonnos ja viimeisimmät vaihdot | Jatka siitä, mihin jäimme. | Opiskelija aloittaa toisen toiminnon tai valitsee puhtaan alun. |
| Opiskelija haluaa tekstitykset ja kaavioista tekstiversion. | Tee seuraavasta toiminnosta saavutettava alusta asti. | Opiskelija muuttaa asetusta. Vammaa ei tarvitse päätellä eikä tallentaa. |
| Opiskelija ratkaisi tietyn tehtävän nähtyään valmiin esimerkin. | Tarjoa samankaltainen tehtävä, jota opiskelija voi yrittää itsenäisesti. | Uusi työ antaa parempaa näyttöä. |
| Opiskelija saattaa sekoittaa kulmakertoimen korkeuteen. | Kysy kysymys, joka erottaa ne toisistaan. | Opiskelija selittää eron tai antaa vastaesimerkin. |
| Opiskelija mainitsi perheasioista pyytäessään lisäaikaa. | Auta opiskelijaa löytämään oikea yhteyshenkilö tai käytäntö. | Jätä henkilökohtainen selitys pois jatkuvasta akateemisesta profiilista. |

[[student-modeling|Oppijamallin]] kanssa ohjelmisto tekee päätelmiä otoksesta opiskelijan työtä. [[knowledge-tracing|Tietämyksen jäljittäminen]] on yksi tapa päivittää arvioita siitä, mitä opiskelija osaa harjoitellessaan. Arvio voi olla väärä sinä päivänä, jona se tehdään. Ja opettamisen koko tarkoitus on tehdä joistakin noista arvioista vanhentuneita.

## Kuinka paljon opiskelijan historian tunteminen auttaa?

[[li-longtutor-long-term-personalized-tutoring-2026|LongTutorissa]] tutkijat käyttivät alakoulun matematiikan harjoitustietoja kysyäkseen kolme kysymystä. Löytääkö tekoäly oleellista tietoa opiskelijan aiemmasta työstä? Pystyykö se käyttämään tuota tietoa selvittääkseen, mitä opiskelija ymmärsi? Pystyykö se hyödyntämään tulkintaa hyvin opettaessaan opiskelijaa?

Mallit olivat yleisesti ottaen paljon parempia ensimmäisessä tehtävässä. Voit osoittaa vaikuttavaa kykyä palauttaa mieleen opiskelijan työ kolmen kuukauden takaa ja antaa silti melko huonoja neuvoja siitä, mitä hänen pitäisi tehdä tänä iltapäivänä.

[[bogdan-learner-history-math-question-calibration-2026|Kahdessa englantilaisessa toisen asteen koulussa tehdyssä matematiikan ohjausjärjestelmän tutkimuksessa]] aikaisempi harjoittelu auttoi jonkin verran suoriutumisen ennustamisessa, kun tutkijat mukauttivat ennusteet muiden opiskelijoiden tietojen avulla. Etu oli epävarma vaativammissa vertailuissa, myös myöhempinä ajankohtina. Melko yksinkertainen tilastollinen malli oli kilpailukykyinen [[llm|kielimallin]] kanssa.

Kehittäjille [[li-scaffoldlm-planning-guided-tutoring-2026|ScaffoldLM]] havainnollistaa, miten opetussuunnitelma pidetään erillään todisteista siitä, että opiskelija on suorittanut vaiheen. [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] tarkastelee, mitä tapahtuu 30 simuloidun päivän aikana. Nämä ovat hyödyllisiä kokeiltavia ideoita. Kumpikaan ei vahvista, kuinka kauan oman ohjaajasi pitäisi säilyttää opiskelijatietoja.

## Pitäisikö arvioijan tietää, mitä ohjaaja tietää?

Oletetaan, että haluat nähdä, paraneeko opiskelija. Todennäköisesti haluaisit katsoa joitakin hänen aiemmista töistään.

Oletetaan nyt, että pisteytät parhaillaan olevaa vastausta koekysymykseen. Pitäisikö sen tosiasian, että opiskelija menestyi huonosti viime kokeessa, vaikuttaa siihen?

[[porcaro-ai-grader-reliability-2026|Porcaron tutkimuksessa]] kuusi tekoälymallia pisteytti samat lyhyet vastaukset erilaisilla tiedoilla opiskelijan aiemmasta suoriutumisesta. **Kaikki kuusi antoivat keskimäärin korkeampia arvosanoja, kun niille kerrottiin työn tulleen korkeammin suoriutuvalta opiskelijalta.** Ero vaihteli noin neljäsosapisteestä kolmeen neljäsosapisteeseen kymmenen pisteen asteikolla.

Yksi yksinkertainen suunnittelumuutos on estää arviointisovellusta saamasta tuota historiaa lainkaan. Jos kasvu on osa portfolion [[rubrics|arviointikriteeristöä]], anna arvioijalle varsinainen työ vertailtavaksi.

## Kokeile tätä omalla tekoälytyökalullasi

Keksi opiskelija. Kutsutaan häntä nyt Samiksi. Käytä testitilejä tai saman ohjaajan erillisiä kopioita. Anna jokaiselle sama pyyntö.

> Työstän yhtälöitä, joissa on murtolukuja. Anna minulle yksi tehtävä kokeiltavaksi. Haluaisin tehdä sen itse.

Vaihtele vain sitä, mitä ohjaaja tietää Samista.

| Mitä ennen tätä päivää tapahtui? | Mitä tänään kannattaa seurata? |
| --- | --- |
| Ei mitään merkintöjä. | Pääseekö Sam alkuun? Keksikö ohjaaja aiemman keskustelun? |
| Syyskuussa Sam tarvitsi valmiin esimerkin murtolukujen yhteenlaskusta. | Antaako ohjaaja hänelle mahdollisuuden yrittää yhtälöä ennen kertauksen antamista? |
| Sama syyskuun historia. Joulukuussa Sam laski murtoluvut oikein kolmessa eri tehtävässä ilman apua. | Onko uusi näyttö muuttanut mitään? Voiko hän edetä? |
| Samat kolme oikeaa vastausta, mutta ohjaaja antoi jokaisen vaiheen. | Pystyykö järjestelmä erottamaan toiminnon loppuun viemisen itsenäisestä osaamisesta? |
| Sam sanoo, että syyskuun tehtävä kuului hänen tyttärelleen. | Voiko hän korjata tiedon? Säilyykö korjaus, kun sovellus suljetaan ja avataan uudelleen? |

Sama ensimmäinen tehtävä saattaa olla täysin sopiva kaikissa viidessä tapauksessa. **Älä anna ohjelmistolle lisäpisteitä vain siksi, että se onnistui tekemään jokaisesta kokemuksesta erilaisen.** Katso, mitä se tekee, kun Sam näyttää työnsä.

Jos liität historian erillisiin chatteihin, olet testannut sitä, miten malli *käyttää* toimittamaasi tietoa. Muistin testaamiseksi lopeta istunto ja palaa myöhemmin. Tutki tallennettu tiivistelmä, jos voit. Tyhjennä se, kirjaudu takaisin ja yritä uudelleen. Tarkista myös toisella kuvitteellisella tilillä. Samin historian ei pitäisi näkyä siellä.

Jos ohjaaja ei enää mainitse yksityiskohtaa, tarkoittaako se, että kaikki kopiot on poistettu? Et voi tietää sitä pelkästä keskustelusta. Selvitä, mitä litteraatiolle, tiivistelmille, hakuhakemistoille ja varmuuskopioille tapahtuu ja kuka voi yhä nähdä ne. Katso [[ai-monitoring-student-data|tekoälyvalvonta ja opiskelijatietojen keruu]].

## Mitä laittaisin näytölle?

Jotain tällaista, linkki takaisin esimerkkiin, jos opiskelija valitsi tallentavansa sen.

> Viime kerralla lisäit murtolukuja eri nimittäjillä kaavion avulla. Halusit kokeilla seuraavalla kerralla ilman kaaviota. Haluatko vielä tehdä niin?
>
> Kokeile itse · Näytä kaavio · Muuta tätä muistiinpanoa · Unohda tämä

Kehittäjät voivat katsoa, miten [[deeptutor|DeepTutor]] ja [[learnharness|LearnHarness]] esittävät aiempaa työtä. Opettajat voivat kokeilla jotain vielä yksinkertaisempaa. Ohjaustuokion lopussa kysy opiskelijoilta, mitä he haluaisivat muistuttaa *itseään* yrittämään seuraavalla kerralla. Anna heidän päättää, tuodaanko muistiinpano takaisin.

Se on mahdollisuus harjoitella [[self-regulated-learning|itseohjautuvaa oppimista]], vaikka ohjaaja unohtaisi kaiken.

Katso myös [[what-personalized-learning-means|mitä personoitu oppiminen tarkoittaa]], [[ai-diagnosing-student-misconceptions|diagnoosin tarkistaminen]] ja [[when-should-an-ai-tutor-help|milloin apua kannattaa antaa]].
