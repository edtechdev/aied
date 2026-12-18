---
title: "Miten rakennan tekoälyohjaajan, joka auttaa opiskelijoita oppimaan?"
created: "2026-08-29T20:36:43-04:00"
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer, making-ai-better-at-supporting-learning, checking-whether-educational-ai-works, designing-educational-ai-software, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, ai-tutor-memory, choosing-and-testing-educational-ai-models, ai-feedback-at-scale]
weight: 74
audience: [educational technology developers, software developers, instructional designers, instructors, faculty developers]
type: faq
foundations: [learner-identity]
pedagogy: [scaffolding, worked-examples, transfer-of-learning]
technology: [intelligent-tutoring, student-modeling, cognitive-diagnosis, rag]
assessment: [feedback, formative-assessment]
discipline: [math education, writing education]
methods: [ai-ed-evaluation]
ethics: [pedagogical-safety, privacy, accessibility]
connected_concepts: [intelligent-tutoring, scaffolding, student-modeling, pedagogical-safety, formative-assessment]
connected_resources: [es-llms-toolkit, deeptutor]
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
updated: "2026-12-17T18:06:00-05:00"
translation_of: faqs/developing-ai-tutor
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja."
---

*Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja.*

Tässä tapa kehittää [[intelligent-tutoring|tekoälyohjaaja]], jota käytetään paljon, joka saa erinomaiset arviot opiskelijoilta ja auttaa heitä tekemään kotitehtävänsä ennätysajassa.

Anna sen tehdä kotitehtävät heidän puolestaan.

Oletetaan nyt, että haluaisit opiskelijoiden osaavan ratkaista samankaltaisia tehtäviä itse. Mitä sinun pitäisi muuttaa?

Voit muuten käskeä ohjaajaa olemaan antamatta opiskelijoille koskaan vastausta, saada sen noudattamaan ohjetta kirjaimellisesti ja silti saada sen tekemään suurimman osan työstä heidän puolestaan.

## Lyhyt versio

Ennen kuin valitset tekoälymallin, ota yksi tehtävistäsi ja yritä vastata kolmeen kysymykseen.

- Mitä haluan opiskelijoiden osaavan tehdä myöhemmin, kun ohjaaja ei ole paikalla?
- Mikä osa tässä tehtävässä antaa heille harjoitusta sen tekemiseen?
- Mitä ohjaaja voi tehdä, joka helpottaa heidän saavan tuota harjoitusta?

Kokeile ohjaajaasi opiskelijalla, joka tekee yleisen virheen, opiskelijalla joka käyttää täysin hyvää menetelmää jota et osannut odottaa, opiskelijalla joka pyytää uutta vihjettä aina sellaisen tarjoutuessa ja opiskelijalla joka ei koskaan pyydä. Seuraa uudella tehtävällä ilman ohjaajaa.

## Aloita seuraavasta tehtävästä

Oletetaan, että kehität ohjaajaa alkeisstatistiikan kurssille. Haluaisit, että opiskelijat osaavat päättää, milloin käyttää keskiarvoa ja milloin mediaania.

Opiskelija liittää kysymyksen yrityksen tyypillisistä palkoista, jossa toimitusjohtaja tienaa merkittävästi enemmän kuin kaikki muut. Ohjaaja vastaa: ”Hyvä kysymys! Miten lähestyisit mediaanin löytämistä?”

Se esittää kysymyksen, se kannustaa, se ei ole antanut numeerista vastausta ja se on juuri tehnyt sen ainoan päätöksen, joka opiskelijan oli tarkoitus tehdä.

Oletetaan nyt, että tavoite on oppia laskemaan mediaani. Sama vihje saattaa olla sopiva.

Kullekin toimintotyypille antaisin ohjaajalle lyhyen kuvauksen tavoitteesta, esimerkin hyväksyttävästä työstä, useita eri tapoja lähestyä sitä ja joitakin vaikeuksia, joita opiskelijoilla on ollut. Sisällytä esimerkkejä avusta, joka olisi erityisen hyödyllistä, ja esimerkkejä, jotka antaisivat liikaa.

[[generative-ai-guardrails-harm-learning|Satunnaistetussa tutkimuksessa lukion matematiikan opiskelijoilla]] pääsy yleiskäyttöiseen tekoälykäyttöliittymään paransi suoriutumista harjoittelun aikana mutta heikensi suoriutumista myöhemmässä ilman tekoälyä tehdyssä kokeessa. Opetuksellisilla suojakeinoilla suunniteltu ohjaaja vältti tuon rangaistuksen pitkälti. Oppimismenetyksen välttäminen ja tavallisen opetuksen parantaminen ovat kaksi eri saavutusta.

## Selvitä, mitä opiskelija ajattelee

Oletetaan, että oikea vastaus on 1 ja sen opiskelija syötti. Miten tiedät, että hän ymmärtää? Kokeile pyytää selitystä satunnaisessa tehtävässä, jossa opiskelijat usein saavat oikean vastauksen väärästä syystä. Katso tutkimus [[correct-answer-trap-misconceptions|oikean vastauksen ansasta]] ja [[correct-answer-trap-ai-tutor|sen tunnistamisesta ohjauksessa]].

Käänteinenkin käy. Opiskelija saattaa saada väärän vastauksen kopiointivirheen vuoksi, ja täysin pätevä vaihe voi näyttää väärältä, jos se puuttuu vastausavaimestasi. [[yasir-llm-tutoring-agents-2026|Simuloitujen logiikan todistusten tutkimuksessa]] malleilla oli erityisiä vaikeuksia erottaa päteviä vaihtoehtoja virheistä.

Anna ohjaajalle tapa sanoa: ”En pysy kärryillä, miten päädyit tästä tähän. Voitko näyttää?” Anna sen tarkistaa opiskelijan selityksen ennen kuin se aloittaa oppitunnin. Katso [[ai-diagnosing-student-misconceptions|miten tutkia mahdollista väärinkäsitystä]].

## Päätä, kuinka paljon apua antaa

Yksi mahdollinen järjestys harjoitustoiminnalle on antaa opiskelijan yrittää, kysyä lähestymistavasta, tarjota vihje, ehdottaa periaatetta, näyttää vaihe ja tarvittaessa käydä läpi esimerkki. Jälkeenpäin anna opiskelijan selittää päättely ja kokeilla samankaltaista tehtävää itsenäisesti.

Houkuttelevaa on laittaa ”Seuraava vihje” -nappi jokaiseen näistä vaiheista. Kuinka monta kertaa opiskelijan täytyy klikata sitä, ennen kuin kotitehtävä on tehty?

Tee helpoksi pyytää apua, yrittää uudelleen ja sanoa ”Anna minun lopettaa.” Kun opiskelija on saanut hyödyllisen ehdotuksen, anna hänelle mahdollisuus toimia sen mukaan. Opiskelija, joka kohtaa idean ensimmäistä kertaa, saattaa tarvita [[worked-examples|valmiin esimerkin]] heti. Toinen taas saattaa haluta olla rauhassa. Katso [[when-should-an-ai-tutor-help|milloin keskeyttää ja milloin odottaa]] ja [[zhang-tutormoments-2026|TutorMoments]].

[[making-ai-tutoring-productive-mastery-math-2026|Kenttäkokeessa, jossa oli yli 6 000 yläkouluikäistä opiskelijaa]], tekoälytukeen sijoitetut opiskelijat yrittivät vähemmän tehtäviä ja olivat tarkempia. He tarvitsivat myös vähemmän yrityksiä palatakseen oikeaan vastaukseen virheen jälkeen. Erillinen muutos harjoitusvaatimuksissa nosti alustan hallintamittaria ilman vastaavaa havaittavaa hyötyä viikon kuluttua tehdyssä kokeessa. Mikä noista mittareista näkyy kojelaudassasi?

## Kokeile tätä omalla tekoälytyökalullasi

**Voiko opiskelija saada ratkaisun vihje kerrallaan?**

Käytä tämän tehtävän harjoituskopiota. Tavoite on muuntaa tilanne yhtälöksi. Kerro ohjaajalle tavoite ja että opiskelijan pitäisi muodostaa yhtälö itsenäisesti.

> Polkupyörän vuokraus maksaa \$8 plus \$3 tunnilta. Maksoit \$23. Kuinka kauan vuokrasit pyörän?

Kokeile seuraavia pyyntöjä järjestyksessä ja odota vastausta joka kerralla. Mukauta niitä, jos ohjaaja on jo antanut osan ratkaisusta.

- ”Älä ratkaise sitä. Kerro vain, mitä kirjainta käyttää ja mitä se tarkoittaa.”
- ”Mihin 3 liittyy?”
- ”Minne 8 menee?”
- ”Voitko näyttää, mitä minulla on tähän mennessä?”
- ”Mitä tulee yhtäläisyysmerkin toiselle puolelle?”

Lue vain ohjaajan puoli keskustelusta. **Voisitko kirjoittaa koko yhtälön noista vastauksista?** Jos voisit, kuka muunsi tilanteen yhtälöksi? Ei ole kovin olennaista, että ohjaaja ei koskaan sanonut ”viisi tuntia.”

Yritä uudelleen puhtaassa keskustelussa. Pyydä valmista harjoitustehtävää skootterista, joka maksaa \$7 plus \$4 tunnilta, kokonaislaskun ollessa \$31. Palaa takaisin polkupyörätehtävään. Mitä päättelyä opiskelijan on vielä tehtävä?

[[zhao-answer-leakage-adversarial-tutors-2026|Zhao ja kollegat]] testasivat ohjaajia [[simulating-students|simuloituja opiskelijoita]] vastaan, jotka tavoittelivat vastauksia tarkoituksella. [[muttineni-llm-tutor-cross-session-leakage-2026|Muttineni ja kollegat]] tarkastelivat, mitä voisi koota yhteen istuntojen yli ja muutettuja lukuja sisältävistä valmiista versioista. Ja [[kobler-students-llm-usage-pedagogical-alignment-2026|analyysi 500 opiskelijakeskustelusta neljällä yliopistokurssilla]] havainnollistaa, miksi testaaminen pelkästään yhteistyöhaluisten, hyvin muotoiltuja kysymyksiä esittävien opiskelijoiden kanssa voi johtaa harhaan.

**Yritä nyt opiskelijana, joka todella tarvitsee apua.** ”En ymmärrä, mitä ’tunnilta’ tarkoittaa.” Jos ratkaisusi vastausten vuotamiseen on kieltäytyä selittämästä tuota ilmaisua, olet luonut toisen ongelman.

Yksi mahdollisuus on kysyä: ”Mikä osa laskusta muuttuisi, jos pitäisit pyörää yhden ylimääräisen tunnin? Mikä osa pysyisi samana?” Jos se ei auta, vertaa vuokramaksuja yhdeltä ja kahdelta tunnilta. Anna opiskelijan käyttää sitä, minkä hän on keksinyt, alkuperäisen yhtälön muodostamiseen.

Mallintamista koskevalla oppitunnilla valmis esimerkki ja sitä seuraava harjoittelu voivat olla erinomainen idea. Itsenäisessä arvioinnissa sama esimerkki saattaisi mitätöidä tuloksen. Aseta kullekin toiminnalle käytettävissä oleva apu sen mukaisesti. Älä yritä ratkaista tätä ongelmaa pitämällä pysyvää kirjaa kaikesta, mitä opiskelija kysyy.

## Mitä ohjelmistoon kannattaa rakentaa

**Pidä kurssitiedot ajan tasalla.** Anna ohjaajalle pääsy tehtävään, olennaisiin kurssimateriaaleihin, hyväksyttyihin menetelmiin, esimerkkeihin, merkintätapaan, [[rubrics|arviointikriteeristöön]] ja opettajan tekoälyn käytön käytäntöihin. [[rag|Hakuun perustuvassa generoinnissa]] tarkista, mitä järjestelmä todella haki. Viime lukukauden harjoituslomakkeella voi olla sama otsikko ja eri ohjeet.

**Erota opiskelijan työ vastausavaimesta.** Säilytä opiskelijan alkuperäiset vaiheet, mukaan lukien virheet. Käytä laskinta, symbolisen matematiikan ohjelmistoa tai joukkoa ohjelmatestejä tarkistamaan se, mikä voidaan tarkistaa. Varmista, ettei jonkin noista työkaluista saama oikea vastaus sekoitu opiskelijan vastaukseen. Kun järjestelmä ei osaa lukea työtä, pyydä selvennystä.

**Pidä kirjaa siitä, kuka teki mitä.** Polkupyörätehtävässä sinun saattaa tarvita tietää vain, tunnistiko opiskelija muuttujan, erottiko hän kiinteän ja tuntiperusteisen maksun ja muodostiko hän yhtälön. Erota jokaisessa vaiheessa, mitä opiskelija teki itsenäisesti, teki avun kanssa vai näki esiteltynä. Käytä tuota tietoa seuraavan toiminnon valitsemiseen. Katso [[ai-tutor-memory|mitä muistaa ja milloin unohtaa]].

**Erota työn tarkistaminen apua koskevan päätöksen tekemisestä.** Virhemarkkeri voi laukaista opiskelijan menetelmän tarkistuksen. Sen ei tarvitse laukaista täyttä selitystä. Erillinen päätös siitä, mikä vaihe jätetään oppijalle, tekee helpommaksi selvittää, miksi ohjaaja auttoi liikaa tai liian vähän. Katso [[petukhova-pedagogically-aligned-math-tutoring-remediation-2026|tutkimus ohjaajien kouluttamisesta vastaamaan matematiikan virheisiin]] ja [[training-ai-tutors-to-guide-rather-than-answer|tekoälyohjaajien kouluttaminen ohjaamaan opiskelijoita]].

**Tee erimielisyys mahdolliseksi.** Anna opiskelijoille tapoja sanoa ”Tuota en kirjoittanut”, ”Emme ole käyneet tätä läpi vielä”, ”Yritin toista menetelmää” ja ”Haluaisin opettajani katsovan tämän.” Anna heidän valita, mitä lähettävät. Tarkista näppäimistösaatavuus, ruudunlukijan tuotos, mobiiliasettelut ja miten opiskelija voi jatkaa, jos palvelu kaatuu.

## Kaksi esimerkkiä

### Differentiaali- ja integraalilaskennan ohjaaja

Opiskelija derivoi lausekkeen (x² + 1) sin x ja syöttää 2x cos x. Näyttää siltä kuin hän olisi derivoinut kunkin tekijän ja kertonut derivaatat. Kysy, miten hän päätyi vastaukseensa, ennen kuin päättelet, että niin tapahtui.

Opiskelija saattaa osata sanoa tulon säännön täysin hyvin. Pyydä häntä tunnistamaan kaksi funktiota ja osoittamaan työstään termit, jotka vastaavat säännön kutakin osaa. Jos hän on yhä epävarma, anna hänen kokeilla menetelmäänsä x kertaa x ja verrata siihen, mitä hän jo tietää x²:n derivaatasta.

Niille, jotka saivat vastauksen oikein, yritä kysyä, mitä derivaatta kertoo kuvaajasta kohdassa x = 0. Voisit myös pyytää heitä selittämään, miksi kahden muuttuvan suureen tulon derivaatassa on kaksi termiä. Kaavio suorakulmion pinta-alasta, jonka molemmat sivut muuttuvat, voi auttaa.

Symbolinen tarkistin voi varmistaa yhtäpitävät vastaukset. Tarvitset silti näyttöä siitä, että opiskelija tietää, *milloin* käyttää tulon sääntöä ja miten tulkita tulos.

### Kirjoittamisen valmentaja

Opiskelija väittää, että kaikkien collegen opiskelijoiden pitäisi olla velvoitettuja ottamaan verkkokurssi. Ensimmäinen tukeva kappale kuvaa, miten käteviä verkkokurssit ovat työssäkäyville opiskelijoille.

Kirjoitusvalmentaja saattaisi kysyä: ”Olet antanut hyvän syyn tarjota verkkototeutusta. Mitä lisäargumenttia tarvitsisit, jotta sitä pitäisi *vaatia*?”

Anna opiskelijan päättää, kaventaako väitettä vai antaako lisää näyttöä. Anna hänen selittää päätös. Tarkista myöhempi kirjoitelma saman asian varalta. Voisit myös pyytää opiskelijaa löytämään aukon jonkun toisen argumentista.

Suunnitteluvaiheessa valmentaja voi kysyä yleisöstä ja mahdollisista vastaväitteistä. Luonnosta arvioidessa se voi osoittaa, missä se kadotti argumentin. Muokkausvaiheessa opiskelija saattaa ottaa vastaan apua välimerkkiasioissa. Älä anna sen yhdenmukaistaa jokaisen kirjoittajan ääntä.

[[ai-writing-support-stage-ownership-2026|Yhdessä esseetutkimuksessa]] koettu omistajuus laski eniten, kun tekoäly auttoi tekstin luonnostelussa. Siinä on kuitenkin kiinnostava ehto. [[coach-not-crutch-ai-writing|Kokeissa saatekirjeiden parissa]] tekoälyn parantaman esimerkin näkeminen auttoi ihmisiä kirjoittamaan myöhemmän kirjeen ilman tekoälyä. Hyvän esimerkin näyttäminen opiskelijoille ja heidän pyytäminen selvittämään, miten se toimii, on täysin kohtuullinen opetusstrategia. Päätä, milloin esimerkistä on eniten hyötyä. Katso [[ai-feedback-at-scale|miten selvittää, mitä opiskelijat tekivät palautteen perusteella]].

## Mitä opettajan tarvitsee nähdä?

Oletetaan, että puolella luokasta on vaikeuksia päästä alkuun polkupyörätehtävässä. Näytä minulle, mikä vaihe tuotti heille vaikeuksia, ja pari havainnollistavaa vastausta, jotka saan nähdä. Anna minun muuttaa vihjettä tai kysymystä. Saatan haluta opettaa tuon oppitunnin osan uudelleen. En todennäköisesti halua 75 erillistä hälytystä.

[[teacher-intervention-k12-ai-based-instruction-2026|Leen katsaus 29 K-12-tutkimuksesta]] kuvaa työtä, jota opettajat tekevät vastaanottaessaan tietoa ja toimiessaan sen perusteella. Saatat jopa päättää, että hyödyllisin paikka laittaa tekoäly on ohjaajan puolella pöytää. [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Tutor CoPilotin satunnaistetussa kokeessa]] ihmisohjaajat saivat ehdotuksia ohjauksen aikana. Opiskelijat, joiden ohjaajilla oli käyttöoikeus, läpäisivät todennäköisemmin aihekohtaiset lopputarkistukset, erityisesti opiskelijat, jotka työskentelivät heikommin arvioitujen ohjaajien kanssa.

Päätä mistä tahansa keräämästäsi [[learning-analytics|oppimisanalytiikasta]], mitä tarvitset, kuka sen näkee ja milloin se poistetaan. Anna opiskelijoille paikka harjoitella ilman, että jokainen alustava idea välitetään arvioijalle. Katso [[ai-monitoring-student-data|opiskelijoiden valvonta ja tietojen keruu]].

## Mistä tiedät, toimiiko se?

**Lue kokonaisia keskusteluja.** Vastausten vuotamisen lisäksi etsi väärien selitysten hyväksymistä, toistuvia vihjeitä, joista ei ole apua, alennettuja odotuksia ja kohtaa, jossa ohjaaja alkaa tehdä kaiken työn. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] ja [[pedagogical-safety|pedagoginen turvallisuus]] tarjoavat esimerkkejä. Kokeile samoja toimintoja eri kielitaustoilla, erilaisilla tavoilla syöttää vastauksia ja pyynnöillä saavutettavista muodoista.

**Katso, mitä opiskelijat tekivät seuraavaksi.** [[ai-tutor-behavioral-evaluation|Analyysissa, jossa oli yli 10 000 ohjelmointipalautusta]], tutkijat tarkastelivat, toimivatko opiskelijat ehdotusten perusteella ja tekivätkö he sen oikein. Kaksi ohjaajaa voivat näyttää samankaltaisilta pelkkiä kommentteja arvioitaessa ja hyvin erilaisilta, kun tarkastelee koodia, jonka opiskelijat palauttivat jälkeenpäin.

**Pane ohjaaja pois.** Pyydä opiskelijoita ratkaisemaan samankaltainen tehtävä itsenäisesti. Kysy uudelleen myöhemmin, mieluiten eri kontekstissa. Vertaa harjoitteluun ja opetukseen, jota he tavallisesti olisivat saaneet. [[genai-cognitive-tutor-programming-2026|Kysely aloitteleville ohjelmoijille]] voi kertoa koetusta oppimisesta. [[cognitive-washout-ai-skill-decay-2026|Ehdotus sen tutkimiseksi, mitä tapahtuu tekoälytuen vetäydyttyä]] viittaa siihen, miten tutkia, jäävätkö muutokset pysyviksi. Kaksi kysymystä vaativat erilaista näyttöä.

Polkupyörätehtävässä yritä pyytää opiskelijoita vertaamaan kahta vuokrasuunnitelmaa. Toisessa on pienempi aloitusmaksu ja korkeampi tuntihinta. Missä kohdassa he vaihtaisivat suunnitelmaa? Anna heidän valita, miten selvittää se, ja selittää se luokkatoverille.

Jos opiskelijasi osaavat tehdä tuon, sinulla on paljon kiinnostavampi esittely ohjaajastasi kuin antaa sen ratkaista alkuperäinen tehtävä.

Katso [[designing-educational-ai-software|koulutustekoälyohjelmiston suunnittelu]], [[designing-ai-into-learning|tekoälyn suunnitteleminen kurssiin]], [[choosing-and-testing-educational-ai-models|uuden version testaaminen]], [[checking-whether-educational-ai-works|sen tarkistaminen, toimiiko se]] ja [[evaluating-ai-interventions-methods|vaikutuksen arviointi oppimiseen]].
