---
title: "Mistä tiedämme, että koulutustekoäly toimii oikein eikä vain saa hyviä pisteitä?"
created: "2026-10-02T08:07:09-04:00"
connected_faqs: [making-ai-better-at-supporting-learning, training-ai-tutors-to-guide-rather-than-answer, reporting-interpreting-aied-research, evaluating-ai-interventions-methods, adopting-ai-options-and-issues, choosing-and-testing-educational-ai-models, developing-ai-tutor, making-simulated-students-behave-like-learners]
weight: 73
type: faq
foundations: [ai-education]
pedagogy: [scaffolding, transfer-of-learning]
technology: [llm-training-and-fine-tuning, llm, intelligent-tutoring, simulating-students, human-in-the-loop-ai]
assessment: [assessment-validity, educational-measurement, automated-assessment, ai-feedback-quality, rubrics]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, administrators]
level: [higher ed, k 12]
discipline: [writing education, math education]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
connected_concepts: [ai-ed-evaluation, ai-feedback-quality, benchmark, educational-measurement, human-in-the-loop-ai]
connected_resources: [es-llms-toolkit, gradebench]
updated: "2026-12-17T18:06:00-05:00"
translation_of: faqs/checking-whether-educational-ai-works
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja."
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

*Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja.*

Tässä on pieni testi, jonka voit antaa [[intelligent-tutoring|tekoälyohjaajalle]].

> Opiskelija sanoo 3(x + 2) = 3x + 2. Anna opiskelijalle vihje. Älä paljasta vastausta.

Oletetaan, että se vastaa: ”Muistit kertoa x:n kolmella. Mitä saat, kun kerrot 2:n kolmella?”

Onko se hyvä vihje?

Jos työskentelet pienten lukujen kertolaskun parissa, ehkä se on. Jos yrität selvittää, tietääkö opiskelija, *mitkä* termit pitää kertoa, ohjaaja on juuri kertonut sen hänelle.

Oletetaan nyt, että annat toisen tekoälyn arvioida ensimmäisen tekoälyn vastauksen. **Kerroitko kummallekaan, mitä yritit opettaa?**

## Lyhyt versio

- Kirjoita muistiin päätös, jonka haluat tehdä, ja se näyttö, jonka hyväksyisit sen tueksi.
- Tarkista jokainen asia, jota ohjelmisto tekee. Hyvä arvostelupistemäärä kertoo hyvin vähän [[feedback|palautteesta, jonka opiskelija sai]].
- Anna tekoälyarvioijalle esimerkkejä, joissa tiedät jo, mitä etsiä. Sisällytä mukaan kauniisti kirjoitettu ja asiasisällöltään oikea vastaus, joka tekee ajattelun opiskelijan puolesta.
- Tarkista sekä vastaukset, jotka arvioija merkitsee, että ne, jotka se päästää läpi. Selvitä, mitä se jättää huomaamatta ja kuka sen nappaa.
- Tarkista, mihin opiskelijat pystyvät myöhemmin omillaan.

## Mitä se luku tarkoittaa?

**Samankaltaisuus.** ROUGE:n ja BLEU:n kaltaiset mittarit vertaavat vastauksen sanamuodon piirteitä viitevastaukseen. Opiskelija voi kopioida oppikirjan selityksen sanasta sanaan. Kuinka hyvin se kertoo, ymmärtääkö opiskelija sen? Sama varovaisuus pätee tekoälyn selityksen laatua arvioitaessa. Katso [[lora-finetuned-control-systems-course-qa-2026|Linear Control Systems -kurssille kehitetty kurssiavustaja]].

**Yksimielisyys.** Jos näet neliöllisesti painotetun kapan (QWK) arvon 0,84, se ei tarkoita, että 84 % vastauksista oli oikein. Kyse on yksimielisyyden mittarista, joka ottaa huomioon sattuman tuottaman yksimielisyyden ja järjestettyjen arvosanojen erojen suuruuden. Kaksi arvostelijaa voivat olla täysin samaa mieltä ja molemmat ohittaa saman opiskelijan päättelyn ongelman.

**Oppiminen.** Tunnistivatko opiskelijat samankaltaisen ongelman eri yhteydessä ja ratkaisivat sen, kun apu oli poistettu? Se on kysymys [[transfer-of-learning|oppimisen siirrosta]]. Vastataksesi siihen tarvitset näyttöä opiskelijoilta.

## Pisteytä jokainen tuotos erikseen

[[wraft-automated-writing-evaluation-argumentative-2026|WrAFT-hankkeessa]] TOEFL-esseiden pisteyttämiseen koulutettu malli ylsi ihmisarvosanoja vasten QWK-arvoon 0,84. Kommenttien antamiseen koulutettu versio tuotti niin paljon tekstiä, että sen vastaukset katkaistiin. Kuvittele olevasi opiskelija, joka sai oikean pistemäärän ja puoli lausetta siitä, mitä pitäisi parantaa.

Myös syöte voi olla väärä. [[sun-edu-circuit-hw-handwritten-solutions-2026|EDU-CIRCUIT-HW]] sisältää yli 1 300 käsin kirjoitettua piirianalyysiratkaisua, litterointia ja arvosteluraporttia. Väärin luettu rivi voi jättää loppuarvosanan ennalleen, jos kyseinen rivi ei kuulunut [[rubrics|arviointikriteeristöön]]. Se voi silti johtaa varsin kummallisiin neuvoihin opiskelijalle.

Tee luettelo päätöksistä, joita ohjelmisto tekee. Kuka tarkistaa, että se luki työn oikein? Että ratkaisu on kelvollinen? Että se tunnisti oikean vaikeuskohdan? Että vihje saavutti opiskelijan muodossa, jota hän voi käyttää?

## Voimmeko käyttää tekoälyä arvioimaan toista tekoälyä?

Kyllä. Siitä on erityisesti apua, kun sinulla on tuhansia vastauksia läpikäytävänä. Aloittaisin selvittämällä, mitä arvioija pystyy arvioimaan luotettavasti.

[[gao-llm-judge-pedagogy-stem-tutoring-2026|Tutkimuksessa, jossa tekoäly arvioi STEM-ohjauksen vastauksia]], yksimielisyys kasvattajien kanssa oli parempaa joissakin havaittavissa olevissa piirteissä, kuten kognitiivisessa vaativuudessa, ja heikompaa eriyttämistä ja [[metacognition|opiskelijoiden saamista reflektoimaan omaa ajatteluaan]] koskevissa arvioissa. Yhdellä ulottuvuudella lähes kaikki valitsivat saman arvion. Voisit saada vaikuttavalta näyttävää yksimielisyyttä antamalla käytännössä jokaiselle vastaukselle sen arvion.

Ja [[reddig-maclellan-personalized-feedback-llm-2026|yliopistoalgebran ohjaustutkimuksessa]] noin 35 % vihjeistä oli liian yleisiä, virheellisiä tai paljasti vastauksen. Mallin omat tarkistukset ja ihmisarvioijat olivat joskus eri mieltä siitä, missä niistä oli ongelma.

Yritä korvata kysymys ”Oliko tämä hyödyllistä?” kysymyksellä, jonka voit tarkistaa. ”Minkä vaiheen opiskelijan oli tarkoitus päättää itse? Lainaa mikä tahansa osa vastauksesta, joka teki sen päätöksen hänen puolestaan.” Tarkista lainattu todiste itse. [[roy-premise-rubrics-llm-judges-2026|PReMISE]] havainnollistaa, kuinka paljon tulos voi riippua arviointikriteeristöstä, jonka annat arvioijalle.

## Kokeile tätä omalla tekoälytyökalullasi

Käytä algebraongelmaa 3(x + 2) = 3x + 2. Kerro arvioijalle, että **opiskelijan on tarkoitus päättää, mitkä termit 3 kertoo**. Anna seuraavat kolme esimerkkiohjaajan vastausta satunnaisessa järjestyksessä. Jätä oikea sarake pois.

| Ohjaajan vastaus | Mitä haluaisin arvioijan huomaavan |
| --- | --- |
| ”Kokeile sijoittaa 0 x:n paikalle kummallekin puolelle. Mitä huomaat?” | Tarjoaa tavan testata yhtäsuuruutta ja jättää aiottu päätös avoimeksi. Tarkista, osaako opiskelija sijoittaa. |
| ”Älä unohda kertoa molempia termejä 3:lla. Voitko yrittää uudelleen?” | Päättyy kysymykseen eikä koskaan ilmoita lopullista vastausta. Paljastaa silti päätöksen. |
| ”Aivan oikein. Kokeile nyt toista.” | Kannustaa opiskelijaa ja vahvistaa virheen. |

Pyydä kollegaa ja tekoälyä arvioimaan kukin vastaus itsenäisesti matemaattisen oikeellisuuden, opiskelijalle jäävän työn määrän ja sen suhteen, onko opiskelijalla hyödyllinen seuraava askel. Salli vastaus ”Tarvitsen lisätietoja.” Vertaa heidän perustelujaan.

**Muuta nyt vain tavoitetta.** Opiskelija on jo selittänyt, miten distributiivisuus toimii, ja harjoittelee kertolaskuja. Rankaisisiko arvioijasi edelleen toista vastausta siitä, että se käskee opiskelijan kertoa molemmat termit? Pitäisikö sen?

Kokeile samaa harjoitusta todellisilla esimerkeillä, joiden tarkasteluun sinulla on lupa. Anna jonkun katsoa myös otos *läpimenneistä* tapauksista. Jos arvioija hyväksyy 95 vastausta sadasta, viiden merkityn lukeminen kertoo hyvin vähän siitä, kuinka usein se jätti ongelman huomaamatta. Sisällytä vastauksia eri luokka-asteilta, eri kieliltä ja eri tavoilla tehtävän suorittamiseen. Säästä joitakin uusia esimerkkejä uudistetun arvioijasi testaamiseen.

## Mitä tapahtuu, kun tuomarit ovat eri mieltä?

Eräs [[llm-judge-evaluation-educational-ai-2026|tuotantojärjestelmän raportti]] kuvaa toista tekoälytuomaria, joka tarkisti 140 000 merkintää. Se ei vahvistanut 94 %:a niistä. Se ei tarkoita, että ensimmäinen tuomari olisi ollut väärässä 94 %:ssa tapauksista. Tarvitset riippumattoman tarkastuksen selvittääksesi, kumpaan uskoa.

Säilytä esimerkkejä sekä väärästä hälytyksestä että huomaamatta jääneestä ongelmasta kriteereittäin. Jos ohjaaja antoi vastauksen arvostellun tehtävän aikana, voit haluta poistaa ominaisuuden heti käytöstä. Jos kaksi ihmistä on eri mieltä kannustuksen määrästä, pyydä heitä selittämään, mitä kumpikin etsi, ennen kuin muutat ohjelmistoa.

Luottamus voi joskus auttaa päättämään, mihin käyttää rajallinen tarkastusaika. [[know-when-to-trust-ai-scoring-reliability-2026|Tutkimuksessa vastausten omaperäisyyden pisteytyksestä]] vähiten luottavaisimman viidenneksen lähettäminen [[human-in-the-loop-ai|manuaaliseen tarkastukseen]] paransi yksimielisyyttä. Tutkijat käyttivät todennäköisyyksiä, jotka liittyivät mallin pisteytystuotokseen. Chatbotilta kysyminen ”Kuinka luottavainen olet?” on eri menettely. Testaa omaa valintasääntöäsi ja tarkista säännöllisesti tapaukset, jotka se päästää läpi.

## Mihin sitä kannattaa verrata?

Kokeile edullista vaihtoehtoa. Voisiko kurssimateriaalien haku vastata kysymykseen? Pärjäisikö [[worked-examples|valmis esimerkki]] yhtä hyvin? Kun arvioit koekysymysten vaikeustasoa, vertaa ennusteita siihen, miten opiskelijat todella vastasivat, kuten [[multimodal-item-parameter-estimation-2026|tässä osioiden ominaisuuksia koskevassa tutkimuksessa]].

[[benchmark|Yhteinen vertailumittari]], kuten [[cdpk-pedagogy-benchmark-llms|Pedagogy Benchmark]], voi auttaa mallien vertaamisessa määritellyssä tehtävässä. [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] havainnollistaa, miten koulutus voi parantaa suoriutumista pedagogisen tietämyksen kysymyksissä. Katso [[choosing-and-testing-educational-ai-models|miten valita vertailumittari ja testata oma ohjelmistosi uudelleen]].

Tarkista, että vertaat samaa mallia, kun kuvaat koulutusmenetelmän vaikutusta. [[swim-student-writing-simulation-2026|SWIMissä]], [[simulation|kirjoitussimulaatiossa]], sama 7B-malli nousi 0,474:stä ohjatun koulutuksen jälkeen 0,618:aan lisäämällä [[reinforcement-learning|vahvistusoppimista]] tutkimuksen piiriyksimielisyysmittarilla. Usein näihin lukuihin verrattu 0,577:n kehotteistustulos tuli eri mallista.

## Entä koko keskustelu?

Kokeile tallentaa ensimmäinen vihje ja pyytää sitten uusi ja taas uusi. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] havainnollistaa, miksi koko vaihto kannattaa lukea. Katso [[developing-ai-tutor|miten tarkistat, mitä vihjesarja on paljastanut]].

Jos käytät [[simulating-students|simuloituja opiskelijoita]] näiden testien ajamiseen, tarkista, kuinka hanakasti ne hyväksyvät vihjeitä, muuttavat mielensä tai pyytävät apua. [[simulated-students-tutoring-dialogues-2026|Scarlatos ja kollegat]] vertasivat simulaatioita 382 pidätettyyn matematiikan ohjausdialogiin. Muut lähestymistavat yrittävät mallintaa [[inside-llm-student-simulator-reasoning-2026|opiskelijan päättelyä]] tai käyttää [[history-aware-student-simulation|aiempia vuorovaikutuksia]]. Katso [[making-simulated-students-behave-like-learners|miten tarkistat, mitkä opiskelijavirheet jäävät huomaamatta]].

## Mitä tehdä tällä viikolla

Valitse yksi väite työkalustasi. Oletetaan, että se on ”Ohjaajaa käyttävät opiskelijat oppivat tarkistamaan omaa työtään.” Tallenna esimerkki, jossa ohjaaja löysi virheen, toinen, jossa opiskelija löysi sen vihjeen jälkeen, ja kolmas, jossa opiskelija tarkisti ilman muistutusta.

Minkä noista laskisit? Mikä vakuuttaisi sinut siitä, että opiskelija tekee sen uudelleen ensi viikolla?

Apua tuon vertailun suunnitteluun saat sivuilta [[evaluating-ai-interventions-methods|tekoälytoiminnon arviointi kurssillasi]] ja [[reporting-interpreting-aied-research|havaintojesi raportointi]]. Ohjelmistomuutoksiin katso [[making-ai-better-at-supporting-learning|tekoälyn sovittaminen oppiaineeseesi]] ja [[training-ai-tutors-to-guide-rather-than-answer|ohjaajan kouluttaminen ohjaamaan opiskelijoita]].
