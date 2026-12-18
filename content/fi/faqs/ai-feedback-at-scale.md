---
title: "Miten tekoäly voi auttaa minua antamaan parempaa palautetta suuressa mittakaavassa?"
created: "2026-09-16T15:58:20-04:00"
connected_faqs: [writing-instruction-ai-best-practices, checking-whether-educational-ai-works, ai-save-instructor-time, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, developing-ai-tutor, evaluating-ai-interventions-methods]
connected_videos: [ai-in-the-feedback-loop, demystifying-ai-grading]
connected_podcasts: [compressed-to-the-middle, correct-answer-trap]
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
updated: "2026-12-17T18:06:00-05:00"
translation_of: faqs/ai-feedback-at-scale
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja."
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

*Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja.*

Oletetaan, että opetat kurssin viittä ryhmää, joissa jokaisessa on 30 opiskelijaa. Käytät vain 10 minuuttia kuhunkin opiskelijaan antaaksesi [[feedback|henkilökohtaista palautetta]] yhdestä tehtävästä.

Se on 25 tuntia. Yhdestä tehtävästä.

Oletetaan nyt, että tekoäly voisi antaa kaikille 150 opiskelijalle sivun kommentteja muutamassa minuutissa. Miten selvittäisit, oliko se parannus?

Tässä kysymys, jonka voisit esittää opiskelijoille seuraavan kerran kun näet heidät.

> Mitä teit toisin viime tehtävästä saamasi palautteen perusteella? Voitko näyttää esimerkin?

Muuten: jos he eivät keksi mitään, milloin tarjosit seuraavan tilaisuuden käyttää sitä?

## Lyhyt versio

**Anna opiskelijoille jotain tehtävää palautteella, kun he voivat vielä käyttää sitä.** Kommentti päivää ennen tehtävän palautuspäivää voi olla huomattavasti arvokkaampi kuin sivu kommentteja kaksi viikkoa arvostelun jälkeen.

Käyttäisin tekoälyä auttamaan opiskelijoita ensimmäisellä harjoituskierroksella, auttamaan minua tunnistamaan ongelman, joka useilla opiskelijoilla on, ja auttamaan minua kommentin luonnostelemisessa tai parantamisessa. Aloittaisin pienestä. Kokeile yhtä kriteeriä yhdessä tehtävässä, anna opiskelijoiden tehdä jotain ehdotuksen kanssa ja katso, mitä he tekevät seuraavassa tehtävässä.

## Kenen työ parani?

[[farrokhnia-genai-feedback-student-revisions-2026|Kokeessa, jossa 70 yliopisto-opiskelijaa kirjoitti argumentoivia esseitä persiaksi]], yksi tapa kehottaa ChatGPT:tä tuotti korkeammalle arvioitua palautetta kuin joko yksinkertaisempi kehote tai kokenut opettaja. Tekivätkö korkeammalle arvioidun palautteen saaneet opiskelijat suurempia parannuksia esseisiinsä? Tutkijat eivät löytäneet tuota etua.

Toinen kysymys on, pystyvätkö opiskelijat tekemään parempaa työtä *uudessa* kirjoitelmassa. [[genai-feedback-design-multisite-experiment|Tutkimuksessa, jossa oli 1 176 ensimmäisen vuoden opiskelijaa 48 ryhmässä neljässä yliopistossa]], opiskelijat työstivät tieteellisiä argumentteja. Jotkut saivat tekoälykommentteja suoraan. Toiset arvioivat ensin omaa työtään. Eräs ryhmä arvioi työtään, sai [[peer-assessment|vertaispalautetta]] ja sai sitten tekoälypalautetta. Mukana oli myös pelkkä vertaisryhmä.

Myöhemmässä ilman tekoälyä tehdyssä tehtävässä ryhmät, jotka olivat arvioineet työtään ennen tekoälykommentteja, pärjäsivät paremmin kuin ryhmä, joka sai tekoälykommentit suoraan. Se on muutos, jota voi kokeilla lähes millä tahansa kurssilla. Se ei vaadi erilaista tekoälymallia.

## Anna opiskelijan mennä ensin

Esimerkiksi ennen kuin annat tekoälyn kommentoida laboratorioraporttia, pyydä opiskelijoita tekemään seuraavaa.

- Alleviivaa johtopäätöksesi.
- Korosta se havainto tai mittaus, joka tukee sitä parhaiten.
- Laita kysymysmerkki lauseen viereen, josta et ole varma.
- Mistä haluaisit toisen mielipiteen?

Saatat yllättyä siitä, kuinka paljon tulee korjatuksi ennen kuin kukaan antaa mitään palautetta. Jos luokkatoveri lukee raportin seuraavaksi, pyydä häntä osoittamaan näyttö, jonka hän uskoo tukevan johtopäätöstä. Valitsiko hän saman näytön?

[[scaffolding-srl-feedback-genai-human-peers|Gu ja kollegat]] havaitsivat pienen edun strukturoidulle tekoälytoiminnalle vertaisarviointiin verrattuna mitatulla [[feedback-literacy|palautelukutaidolla]]. Molempiin liittyi palautteen käyttämisen tuki. Kyky arvioida toisen työtä ja mahdollisuus saada välitön vastaus omaan kysymykseen antavat hyviä syitä sisällyttää molemmat.

Lyhyessä tehtävässä voit vain kysyä: ”Mihin osaan tästä kannattaisi katsoa tarkimmin, ja miksi?”

## Kokeile tätä omalla tekoälytyökalullasi

Tässä pieni harjoitus, jota voit käyttää opettajien työpajassa. Nämä ovat keksittyjä tietoja ja esimerkkivastauksia.

**Tehtävä.** Käytä luokan kyselytuloksia tehdäksesi yhden väitteen. Selitä yksi näytön rajoitus.

**Opiskelijan luonnos.** ”Kaksikymmentä kyselyyn vastanneesta 25 opiskelijasta sanoi katsoneensa kertausvideot. Tämä todistaa, että videoiden katsominen paransi koetuloksiamme.”

Anna työkalulle tehtävä ja luonnos. Ensimmäisellä yrittämällä pyydä sitä antamaan opiskelijalle palautetta. Toisella yrittämällä kokeile seuraavaa.

> Anna palautetta näytön käytöstä. Lainaa se osa opiskelijan työstä, johon vastaat. Nimeä yksi asia, jonka opiskelija teki hyvin. Esitä yksi kysymys, joka auttaisi opiskelijaa päättämään, mitä korjata. Jätä uudelleenkirjoittaminen opiskelijalle. Jos tietoja puuttuu, kerro mitä puuttuu.

Katso nyt, mitä se teki.

| Jos kommentti sanoo... | Mitä tekisin sen kanssa |
| --- | --- |
| ”Erinomaista analyysia! Harkitse lisää tukevia yksityiskohtia.” | Poista kehu analyysista, jota opiskelija ei ole tehnyt. Mikä yksityiskohta puuttuu? |
| ”Vaihda ’todistaa’ sanaksi ’viittaa’.” | Kysy, sisälsikö kysely *mitään* tietoa koetuloksista. Verbin vaihtaminen jättää silti tukemattoman väitteen. |
| ”Raportoit sekä katsoneiden määrän että vastanneiden määrän. Mitä kysely kertoi heidän koetuloksistaan?” | Pidä se. Opiskelijalla on tietty kysymys tutkittavaksi. |
| ”Tässä on korjattu kappale...” | Tallenna myöhempää mahdollista vertailutoimintoa varten. Katso, mitä opiskelija pystyy tekemään ensin. |

**Anna sille myös revisio.** ”Suurin osa vastanneista opiskelijoista sanoi katsoneensa videot. Emme kysyneet heidän koetuloksistaan.”

Tunnistaako työkalu, että opiskelija tarttui ongelmaan? Vai tuottaako se toisen sivun ehdotuksia, koska pyysit palautetta?

Kokeile sitten samaa ajatusta eri tehtävässä ilman tekoälyä. ”Suurin osa kertausistunnossa käyneistä sanoi sen olleen hyödyllinen. Voimmeko päätellä, että he pärjäsivät kokeessa paremmin?” Kysy opiskelijoilta, mitä lisätietoja he haluaisivat ja miksi.

Voit käyttää tuota viimeistä kysymystä koko luokan kanssa parissa minuutissa. Jos useimmat opiskelijat eivät vastaa siihen, käyttäisin siihen jonkin verran luokka-aikaa. En lähettäisi 150 uutta henkilökohtaista kommenttia.

## Mitkä osat tästä tekoäly voi tehdä puolestasi?

**Ennen kuin opiskelijat palauttavat.** Anna tehtävä, olennainen [[rubrics|arviointikriteerin]] kohta ja esimerkki tai pari. Anna opiskelijoiden tarkistaa, ovatko he vastanneet kysymykseen vai jättäneet vaadittuja tietoja pois. Anna järjestelmän osoittaa olennainen kohta. Tyhjä tulos tai ”En osaa sanoa” voi olla täysin kohtuullinen vastaus.

**Kun arvioit työtä.** Kokeile pyytää tekoälyä arvostelemaan *omaa* luonnoskommenttiasi. ”Mitä oletan opiskelijan osaavan tehdä? Onko tässä tietty seuraava askel?” [[learner-centered-feedback-ai|Tutkimuksessa, jossa 21 opettajaa käytti PolyFeedia]], opettajat käyttivät työkalua puutteiden tunnistamiseen ja viettivät myös aikaa pehmentäen kehua ja poistaen ehdotuksia. Sisällytä tuo aika mihin tahansa aikasäästöarvioon.

**Ennen kuin julkaiset kommentit.** Lue esimerkkejä siitä, mitä opiskelijat näkevät, mukaan lukien kommentit epätavallisista mutta pätevistä lähestymistavoista. Pidä hallussasi arviot, jotka vaikuttavat arvosanaan, ohjaukseen tai pysyvään tietueeseen. [[becerra-aicofe-feedback-2026|AICoFE]] havainnollistaa, miten opettaja voi valita ja muokata useiden mallien ehdotuksia. [[wang-triadic-llm-teacher-k12-writing-2026|Kaksivuotisessa K-12-kirjoitustutkimuksessa]] opettajan valintaan ja muokkaamiseen yhdistyivät vahvemmat kirjoitustulokset. Se oli havainnointitutkimus, joten emme voi eristää opettajan muokkausten vaikutusta.

**Kun opiskelijat ovat korjanneet työtään.** Etsi ajattelun muutosta [[writing-education|kirjoittamisessa]]. [[tian-coders-disagree-icap-feedback-2026|Tutkimuksessa, jossa tarkasteltiin 100 tekoälykommenttia kirjoittamisesta]], kaksi [[icap-framework|ICAP-viitekehyksen]] käyttäjää olivat samaa mieltä pyydetyn ajattelun tasosta 73 tapauksessa. Jo ”lisää esimerkki” voi tarkoittaa jo annetun esimerkin kopioimista tai oman keksimistä. Voit oppia enemmän katsomalla opiskelijan lisäämää esimerkkiä ja kysymällä, miksi hän valitsi sen.

## Toimiiko tämä muissakin kuin kirjoituskursseilla?

Oletetaan, että opiskelija palauttaa matematiikan todistuksen ja jättää vaiheen väliin. ”Kerro, mikä lause oikeuttaa siirtymisen riviltä 3 riville 4, ja osoita, että sen ehdot täyttyvät” antaa opiskelijalle jotain tehtävää. Lauseen ja sen sovelluksen antaminen olisi saattanut juuri täydentää todistuksen.

[[gohr-formative-feedback-undergraduate-math-2026|Yliopistotason matematiikan palautetta koskevassa tutkimuksessa]] arviointikaavion ja valmiin esimerkin antaminen paransi mallin ja asiantuntijan arvosanojen vastaavuutta. Tutkimuksessa käytettiin 65 kirjoittajan laatimaa harjoitusta ja tekoälyarvioijia kommenttien arviointiin. Se, kuinka hyvin opiskelijat oppivat kirjoittamaan myöhempiä todistuksia, on yhä avoin kysymys.

## Entä jos opiskelijat hyväksyvät jokaisen ehdotuksen?

Anna heille huonoja neuvoja harjoitellakseen hylkäämistä. Yllä oleva esimerkki sanasta ”todistaa” sanaksi ”viittaa” kelpaa. Pyydä opiskelijoita löytämään ehdotus, jonka he hyväksyisivät, muuttaisivat tai hylkäisivät, ja perustelemaan päätöksensä työkseen tai kriteerien avulla. **Anna pisteet hyvin perustellusta päätöksestä jättää jotain tekemättä.**

[[hawkins-feedback-literacy-ai-essay-writing|Pienessä tutkimuksessa, jossa oli 32 psykologian opiskelijaa]], harvempi kuin kolmannes tarkisti tekoälyn tuotoksen toista verkkolähdettä vasten. Sen tietäminen, milloin ja miten tarkistaa, on osa sitä, mitä meidän täytyy opettaa. Katso [[zhan-boud-dawson-genai-feedback-engagement|tätä viitekehystä opiskelijoiden auttamiseen pyytämään, tulkitsemaan ja käyttämään palautetta]] ja [[feedback-futures-genai|tätä palautetta ja ihmisten harkintaa koskevaa tutkimuskokoelmaa]].

Älä oleta, että opiskelijasi jakavat tekoälyn mieltymykset. [[fong-chatgpt-feedback-evaluations-2026|Vertailussa, jossa oli 45 opettajan kommenttia]], ChatGPT:n ranking kommenttien rakentavuudesta vastasi vain kohtuullisesti opiskelijoiden rankingia. Ja [[meyer-teacher-ai-feedback-writing-2026|tutkimuksessa, jossa oli 391 saksalaista toisen asteen opiskelijaa]], ei löytynyt tilastollisesti merkitseviä eroja ehtojen välillä korjauksissa tai myöhemmässä kirjoittamisessa. Ajoitus, oppiaine, opiskelija ja mahdollisuus korjata ansaitsevat kaikki huomiota.

## Mitä kokeilla tällä viikolla

Valitse kommentti, jonka olet kirjoittanut useamman kerran. Muunna se kysymykseksi, jonka opiskelijat voivat esittää itselleen. Laita se tehtävään *ennen* kuin he palauttavat sen. Jos haluat, anna opiskelijoiden kysyä tekoälyltä toista mielipidettä tuosta yhdestä kysymyksestä.

Kehittäjille: tee opiskelijalle helpoksi nähdä alkuperäinen kohta, ehdotus ja oma korjaus yhdessä. Anna hänelle tapa hylätä ehdotus ja kysyä ihmiseltä. Sisällytä tapa, jolla ohjelmisto voi sanoa: ”Olet käsitellyt tämän.”

Opettajille: vertaa alkuperäistä ja korjattua työtä, tarkista taito uudelleen seuraavassa tehtävässä ja pidä kirjaa omasta ajastasi, mukaan lukien tekoälykommenttien korjaamiseen käytetty aika. Katso [[ai-feedback-quality|tekoälypalautteen laatu]], [[writing-instruction-ai-best-practices|kirjoittamisen opettaminen tekoälyn kanssa]], [[assessment-validity|arvioinnin validiteetti]] ja [[redesign-assessment-ai-era|arvioinnin uudelleensuunnittelu]].
