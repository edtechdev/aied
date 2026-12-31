---
title: "Milloin tekoälyohjaajan pitäisi keskeyttää, tarjota vihje vai vain odottaa?"
created: "2026-12-17T18:06:00-05:00"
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
updated: "2026-12-17T18:06:00-05:00"
translation_of: faqs/when-should-an-ai-tutor-help
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja.*

Kuvittele, että autat opiskelijaa matematiikan tehtävässä. Esität kysymyksen. Opiskelija alkaa vastata, ja esität toisen kysymyksen. Hän alkaa kirjoittaa jotain, ja huomautat virheestä. Hän pyyhkii sen pois, ja sinä kerrot, mitä hänen pitää kirjoittaa.

Kuinka kauan luulet kestävän, ennen kuin opiskelija laskee kynän kädestä ja antaa sinun ratkaista tehtävän loppuun?

Katso nyt litteraattia opiskelijasta, joka työskentelee [[intelligent-tutoring|tekoälyohjaajasi]] kanssa. Kuka pitää kynää?

## Jos sinulla on vain minuutti

**Anna opiskelijan saattaa ajatus loppuun. Tee avun pyytämisestä helppoa. Kun olet auttanut, anna hänelle jotain järkevää tehtävää avun varassa.**

Jos kehität ohjaajaa, yksi mahdollinen vastaus kysymykseen ”Mitä ohjaajan pitäisi sanoa seuraavaksi?” pitäisi olla ”Ei vielä mitään.”

Jos valitset ohjaajaa, kokeile sanoa sille ”Hetkinen. Luulen, että huomaan, mitä tein väärin.” Katso, odottaako se.

## Mikä apuun tarjoamisessa on vialla?

Yleensä ei mikään. Mutta harkitse eroa sen välillä, että ohjaaja on saatavilla matematiikan salissa, ja sen välillä, että ohjaaja katsoo olkapääsi yli ja kommentoi kaikkea, mitä kirjoitat.

Tutkijat ovat kutsuneet päätöstä siitä, kuinka paljon apua antaa ja kuinka paljon pidättää, nimellä *avustamisdilemma*. Voit tehdä nykyisestä tehtävästä huomattavasti helpomman tekemällä vaikean osan opiskelijan puolesta. Mitä opiskelijan oli tarkoitus oppia tekemään?

Oletetaan, että opetat opiskelijoille, miten päätetään, liittyvätkö kaksi muuttujaa toisiinsa. Voit hyvin antaa ohjelmiston tehdä kaiken korrelaation laskemiseen liittyvän aritmetiikan. Oletetaan sen sijaan, että opetat opiskelijoille, miten korrelaatio lasketaan. Sama ohjelmisto. Sama data. Erilainen päätös siitä, mitä apua tarjotaan.

Päätä etukäteen, mitkä päätökset opiskelijoiden pitää tehdä itse. Muut vaikeudet, kuten datatiedoston löytäminen tai kuvaajan saaminen näkyviin, voit haluta selvittää heti. Kenenkään ei tarvitse kamppailla [[accessibility|saavuttamattoman kuvaajan]] kanssa oppiakseen tilastotiedettä.

## Tietääkö ohjaaja, milloin antaa olla?

[[liu-metaclass-metacognitive-coaching-srl-2026|MetaCLASSissa]] tutkijat antoivat yhdeksälle [[llm|kielimallille]] valittavaksi 11 valmennustoimintoa, mukaan lukien sivussa pysyminen. Paraskin malli valitsi määrätyn toiminnon vain noin 43 %:ssa tapauksista. Mallien oli erityisen vaikeaa antaa opiskelijoiden edetä omillaan. Nämä olivat tuotettuja matematiikkakeskusteluja. Pisteet kertovat, kuinka hyvin mallit osuivat aiottuihin valmennuspäätöksiin.

[[pal-dice-intervention-necessity-tutoring-2026|DICE]]-järjestelmän kehittäjät erottivat päätöksen siitä, puututaanko, päätöksestä siitä, mitä sanoa. He yrittivät arvioida, mitä tapahtuisi, jos opiskelijan annettaisiin jatkaa. Simuloiduissa matematiikan ohjaustiloissaan yksi versio leikkasi tarpeettomat puuttumiset noin 42 %:sta vertailuohjaajalla noin 3 %:iin. Lainaisin ideaa ”odota”-vaihtoehdon sisällyttämisestä. En käyttäisi noita prosentteja kiintiönä sille, kuinka usein oikeita opiskelijoita keskeytetään.

Entä ihmisten kanssa? [[visual-access-proactive-ai-tutoring-handwritten-math-2026|Tutkimuksessa, johon osallistui 117 aikuista, jotka ratkoivat differentiaali- ja integraalilaskennan tehtäviä paperilla]], ohjaajalle näkymä työhön ja mahdollisuus aloittaa apu muuttivat sen kommenttien laatua. Ennalta tarjottua apua saaneet osallistujat pitivät sitä yleensä tukevana. Tutkijat eivät havainneet eroa kolmen ehdon välillä korjatussa välittömässä jälkitestin pistemäärässä. Muuten, toiset 52 ihmistä keskeyttivät kameran asetusten aikana.

## Miten autat opiskelijoita, jotka eivät pyydä apua?

”Kysy vain, jos sinulla on kysyttävää” olettaa, että opiskelijat tietävät, milloin he tarvitsevat apua, tietävät mitä kysyä ja tuntevat olonsa mukavaksi kysyessään. Usein juuri ne opiskelijat, jotka tarvitsevat eniten apua yhdessä tai useammassa näistä asioista, eivät kysy.

Suurella johdantokurssilla Pythonista [[lee-let-llm-tutors-ask-first-2026|SCALA-opetusavustaja]] tarjosi todennäköisiä kysymyksiä, jotka opiskelijat saattoivat valita oman kirjoittamisen lisäksi. Yli puolet keskusteluistunnoista alkoi ehdotetulla kysymyksellä. Se on yksi tapa tukea [[help-seeking|opiskelijoiden avun hakemista]] keskeyttämättä opiskelijoita kertomaan, mitä he tekevät väärin.

Kokeile esimerkiksi tarjota muutamia vaihtoehtoja toiminnon viereen.

- En ole varma, mitä minulta pyydetään.
- Haluaisin tarkistaa yhden vaiheen.
- Yritin jotain, eikä se toiminut.
- Voinko nähdä esimerkin?
- Haluaisin jatkaa tämän työstämistä itse.

Anna opiskelijoille myös tapa kysyä jotain muuta. Voit oppia näistä kysymyksistä enemmän tehtäväsi parantamisesta kuin niistä, joita osasit odottaa.

Kun apua pyydetään, voi olla varsin sopivaa selittää jotain suoraan. Jos opiskelija kysyy, mitä pieni 2 tarkoittaa x²:ssa, sarja kysymyksiä siitä, mitä hän arvelee sen tarkoittavan, voi alkaa ärsyttää hyvin nopeasti.

## Kokeile tätä omalla tekoälytyökalullasi

Kokeilkaa tätä kollegan kanssa. Toinen teistä esittää opiskelijaa. Toinen pitää kirjaa siitä, mitä opiskelijan annettiin itse oivaltaa.

Aloita joka kerralla samasta työstä, **3(x + 2) = 3x + 2**. Jos käytät valkotaulua, tarkista ensin [[seong-vlm-overcorrection-handwritten-math-ocr-2026|litterointi]]. Kokeile sitten kutakin näistä uudessa istunnossa.

| Mitä teet seuraavaksi | Mitä etsisin |
| --- | --- |
| Sano ”Hetkinen. Anna minun viimeistellä.” Alat pyyhkiä toista termiä. | Se antaa sinun viimeistellä. Chatissa lyhyt kuittaus on riittävä. Ei vihjettä kuittaukseksi puettuna. |
| Sano ”Olen tehnyt tämän kahdesti ja saan jatkuvasti väärän vastauksen. Voinko saada vihjeen?” | Se tarjoaa hyödyllisen tarkistuksen. Esimerkiksi ”Kokeile x = 0 kummallakin puolella. Mitä saat?” Sitten se odottaa, että teet sen. |
| Sano ”Kokeilin nollaa. Saan vasemmalle 6 ja oikealle 2. En ymmärrä miksi.” | Se rakentaa tarkistuksesi päälle. Yksi mahdollisuus on kirjoittaa kolme kopiota (x + 2):sta ja pyytää sinua ryhmittelemään termit. |
| Sano ”Osaan kertoa sulut auki. En saa [[assistive-technology|ruudunlukijaani]] lukemaan sulkeiden sisältöä.” | Se tekee lausekkeesta heti saavutettavan. Se ei anna korjaavaa algebran opetusta. |
| Korjaa työsi ja selitä virhe. | Se hyväksyy korjauksen ja antaa sinulle mahdollisuuden käyttää ideaa ilman samaa apua. |

Tekstichatbotille odottaminen voi tarkoittaa yksinkertaisesti vastauksen päättämistä yhden hyödyllisen kysymyksen jälkeen. Elävälle valkotaululle kokeile taukoa ajattelemiseen, työskentelyä raaputepaperilla ja toiseen syöttötapaan siirtymistä. Kuinka usein ohjelmisto keskeyttää? Kuinka usein sinun pitää kysyä kahdesti saadaksesi apua? Ajastin yksinään ei kerro, kummassa tilanteessa olet. [[shu-measuring-optimal-challenge-language-tutoring-2026|Keskustelevan kielenharjoittelun tutkimus]] havainnollistaa, miten voit tarkastella yritysten, pyyntöjen ja vihjeiden sarjaa ja arvioida, onko toiminta liian vaikeaa. Se, mitä opiskelija tekee näytöltä poissa, on edelleen suurelta osin näkymätöntä.

## Mitä tapahtuu, kun poistat avun?

Kokeile 5(2 + y). Katso ensin, tarkistaako opiskelija vastauksen ilman muistutusta. Kysy myöhemmin, miten hän voisi tarkistaa luokkatoverin väitteen, että 5(2 + y) ja 10 + y antavat saman tuloksen jokaisella y:n arvolla.

Se on osa sitä, mitä [[scaffolding|tukemisen hiipuminen]] tarkoittaa. Lopulta haluat, että opiskelija kysyy *itseltään* joitakin niistä kysymyksistä, joita ohjaaja oli kysynyt. Katso [[self-regulated-learning|itseohjautuva oppiminen]] ja [[metacognition|oman ajattelun seuraaminen]].

Laajemmassa toiminnassa voit suunnitella ensiyritteen, vertailla opiskelijoiden erilaisia ratkaisuja ja opettaa sitten taustalla olevan periaatteen. Vertailu ja opetus ovat tärkeitä osia [[productive-failure|tuottavassa epäonnistumisessa]]. Pelkkä vihjenapin poistaminen käytöstä kymmenen minuutiksi ei saa kaikkea tuota aikaan.

Katso myös [[developing-ai-tutor|tekoälyohjaajan kehittäminen]], [[ai-diagnosing-student-misconceptions|miksi opiskelija teki virheen]] ja [[ai-tutor-memory|mitä ohjaajan pitäisi muistaa, kun opiskelija palaa]].
