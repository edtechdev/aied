---
title: "Miten tarkistan, ovatko tekoälyn tuottamat tietovisailujen ja tenttien kysymykset todella hyviä?"
created: "2026-10-30T16:00:00-04:00"
updated: "2026-12-13T21:52:18-05:00"
type: faq
connected_faqs: [ai-grading-fairness-reliability, redesign-assessment-ai-era, checking-whether-educational-ai-works, does-ai-help-students-learn]
weight: 78
technology: [generative-ai, llm]
assessment: [automated-question-generation, assessment-validity, educational-measurement, formative-assessment, summative-assessment]
methods: [quantitative-research, research-methods-aied]
research_method: [experiment, case study]
audience: [instructors, assessment designers, instructional designers]
level: [higher ed, secondary]
source_updated: "2026-12-13T21:05:00-05:00"
translation_of: faqs/check-ai-generated-question-quality
translation_note: "Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-30"
    agent: hermes-agent
---

*Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja.*

Pyydät luentomuistiinpanoistasi kaksikymmentä kysymystä. Ne palaavat vastausavaimineen, selityksineen, vaikeustasomerkintöineen ja [[bloom-taxonomy|Bloomin taksonomian]] luokkineen muotoillussa asiakirjassa, joka näyttää valmiilta. Nimesi on juuri menossa siihen.

Tässä lyhyt vastaus: tuotetut kysymykset ovat ehdokkaita, eivät arviointi. Ratkaise jokainen itse, tarkista, mitä tehtävä vaatii opiskelijan todella tekevän, ja selvitä, miten opiskelijat siihen vastaavat, ennen kuin se lasketaan. Kahdessa suurimmassa tutkimuksessa kiinnostava signaali ei ole se, että tuottaminen toimii, vaan se, missä se epäonnistuu. Kurssikohtaisen työnkulun sisällä toistuva tuottaminen tuotti käyttökelpoisia monivalintatenttejä 71 korkeakoululuokalle ([[assessing-quality-ai-generated-exams-field-2025|Isley et al., 2025]]). Datatieteen 311 käyttöön otetun kysymyksen auditoinnissa mallin vaikeustasomerkinnät seurasivat lähes täydellisesti niiden rinnalle tuotettuja Bloomin tasoja (Spearman ρ = 0,90), mutta seurasivat opiskelijoiden todellisia pistemääriä vain arvolla ρ = 0,06 ([[student-llm-use-ai-question-difficulty-data-science-2026|An ja Wang, 2026]]). Merkintä kuvasi kehotetta, ei tehtävän mittausta.

## Lyhyt versio

**1.** Kirjoita ylös tavoite ja näyttö, jonka tyydyttävä vastaus antaisi, ennen kuin tuotat mitään.

**2.** Rakenna suunnitelma, jotta näet, mitä tavoitteita joukko kattaa ja kuinka usein.

**3.** Ratkaise jokainen tehtävä itse ennen kuin luotat avaimeen, ja lue selitys väitteenä, joka on tarkistettava.

**4.** Kysy, mitä opiskelijan on tehtävä vastatakseen. Kysymys, joka sanoo ”analysoi” ja vaatii muistamista, on muistamiskysymys.

**5.** Kohtele vaikeustasomerkintöjä kehotteen metatietoina, älä psykometriikkana.

**6.** Pilotoi tehtävät ja tarkastele, miten ne toimivat, ja korjaa sitten heikot.

## Aloita siitä oppimisesta, josta haluat näyttöä

Tuottaminen on niin halpaa, että tuotoksen muoto tulee hiljaa määritelmäksi. Jos muistiinpanosi tuottavat siistejä monivalintatehtäviä, päädyt mittaamaan, osaavatko opiskelijat valita uskottavien väitteiden joukosta, mitä tahansa tavoitetta opetussuunnitelma väittää.

Täsmennä ensin tavoite, sitten näyttö, jonka tyydyttävä vastaus antaisi, ja sitten tieto, jonka opiskelijoiden odotetaan tuovan mukanaan. Sisällytä kurssimateriaalit, odottamasi [[misconceptions|väärinkäsitykset]], sallitut työkalut ja vastausmuoto. Jos haluat opiskelijoiden tulkitsevan näyttöä, tehtävän on vaadittava tulkintaa, eikä sanan lisääminen määritelmäkysymykseen tee sitä. Pitkä skenaario voi silti olla vastattavissa yhdellä tutulla lauseella, joka paljastaa ratkaisun.

Arvioinnin suunnitelma on taulukko tavoitteista tehtäviä vasten, ja sen arvo on siinä, että se paljastaa aukot ennen opiskelijoita. Se tekee myös vaihtokaupan näkyväksi: jokainen helpoimmasta materiaalista tuotettu tehtävä on tehtävä, jota et käyttänyt tavoitteeseen, josta välität eniten.

## Tarkista jokainen tehtävä kuudella ulottuvuudella

Aloita avaimesta. Onko se puolustettavissa arvovaltaista kurssisisältöä vasten, ja kestääkö selitys itsenäisen tarkistuksesi? Avain ja selitys tulevat usein samasta virheellisestä vaiheesta, joten toisen tarkistaminen ei tarkista toista.

Kysy sitten, mitä tehtävään vastaaminen todella vaatii opiskelijalta lukemisen ja valitsemisen välissä. Tässä tuotetut tehtävät epäonnistuvat useimmin, ja tässä merkintä on vähiten luotettava.

Tarkista seuraavaksi yhteensopivuus: tuottaako vastaaminen näyttöä aiotusta tavoitteesta vai jostakin viereisestä ja helpommin arvioitavasta?

Lue sanamuoto kuin opiskelija. Onko tarvittava tieto läsnä, ja onko konstruktiisi liittymätön monitulkintaisuus poistettu?

Katso vaihtoehdot ja pisteytyssäännöt yhdessä. Ovatko harhauttajat uskottavia ja erottuvatko ne toisistaan ja avaimesta, ja tunnistaako avain hyväksyttävät vaihtoehtoiset vastaukset, jotka [[rubrics|rubriikkisi]] hyvittäisi?

Kysy lopuksi, ketä tehtävä sulkee ulkopuolelle. Lukukuorma, kulttuurinen konteksti, kuvitus ja muotoilu voivat asettaa vaatimuksia, jotka eivät liity tavoitteeseen. Monikieliselle tai vammaiselle opiskelijalle tehtävä, joka palkitsee nopeasta lukemisesta, mittaa jotain, mitä et tarkoittanut, ja [[differential-effects-across-learner-groups|alaryhmien suoriutuminen]] on se, missä se näkyy.

Toinen malli voi auttaa havaitsemaan ongelmia, eikä kahden mallin yksimielisyys ole riippumaton varmistus oikeellisuudesta. Ne jakavat koulutusdatan ja epäonnistumistavat. Ratkaise tehtävä itse ja anna sitten pätevän henkilön katsoa ne, jotka lasketaan.

Kuusi ulottuvuutta tehtävä kerrallaan jättää silti huomaamatta sen, mitä joukko tekee kokonaisuutena. Laske tehtävätyypit erän yli — mitä jokainen tehtävä vaatii opiskelijaa tekemään — ja vertaa tuota jakaumaa ihmisen laatimaan yksikköön samasta tavoitteesta. 1 477 opetussuunnitelmatehtävää vastaan kuusi mallia tuottivat joukkoja, joissa laskentatehtävät olivat noin 81 % kokonaismäärästä, kun ihmisten joukossa osuus oli 49 %, laskenta ja rakentaminen yhdessä noin 96 %, ja analysointi ja yhdistäminen kumpikin alle 1 % ([[tan-llm-homogenization-teaching-2026|Tan et al., 2026]]). Moninaisuuden pyytäminen mallilta ei korjaa jakaumaa: kaksi moninaisuuskehotemenetelmää laskivat laskennan 64 %:iin, yhä selvästi ihmisten osuuden yläpuolelle, ja jättivät harvinaiset tyypit sijoilleen. Tuotettu kysymyspankki voi olla tarkka, hyvin avaimistettu ja hyvin linjattu ja silti poistaa hiljaa suurimman osan yksikön tulkitsevasta työstä.

## Älä anna vaikeustasomerkinnän päättää

[[automated-question-generation|Kysymysten tuottamisen]] kirjallisuus on hyödyllisempää merkintöjen epäonnistumisesta kuin tuottamisen onnistumisesta. [[student-llm-use-ai-question-difficulty-data-science-2026|An ja Wang (2026)]] tarkastelivat 378 laadittua kysymystä datatieteen kursseilla, joista 311 otettiin käyttöön 54 opiskelijalle yhteensä 7 888 vastauksessa. Mallin helppo-, keskitason ja vaikea-merkinnät korreloivat sen omien rinnalla tuotettujen Bloomin tasojen kanssa arvolla ρ = 0,90 ja empiirisen [[item-response-theory|tehtävävaikeuden]] kanssa arvolla ρ = 0,06. Noin 70 % käyttöön otetuista tehtävistä sai jokaiselta opiskelijalta oikean vastauksen, mikä jätti vaikeustasomerkinnälle lähes ei lainkaan vaihtelua seurattavaksi edes periaatteessa.

Tästä seuraa kaksi opetusta. Ensinnäkin vaikeus on tehtävän ja populaation välisen vuorovaikutuksen ominaisuus, joten mitään ennen tehtävän käyttöönottoa tuotettua merkintää ei voi pitää mitattuna arvona. Toiseksi joukko tehtäviä, joihin kaikki vastaavat oikein, ei ole helppo arviointi vaan hyödytön: se ei kanna juuri lainkaan tietoa siitä, kuka tietää mitä.

Myönteinen tapaus on kapeampi kuin myyjien väitteet ja kannattaa tuntea tarkasti. [[assessing-quality-ai-generated-exams-field-2025|Isley et al. (2025)]] tuottivat kymmenen kysymyksen monivalintatenttejä 71 korkeakoululuokalle, noin 1 200 opiskelijalle, silmukalla, joka tuottaa, arvioi ja korjaa jokaisen tehtävän kunkin kurssin oman, opettajan toimittaman materiaalin ehdoilla, ja vertasivat tehtäviä sitten ihmisten laatimiin tentteihin. Kyse on työnkulusta, jonka sisällä on arvioija, kurssikohtaisesti ajettuna, ei yksittäisestä kehotteesta yleisen sisällön yli. Tuki koskee työnkulkoa noissa olosuhteissa, eikä se ulotu siihen, mitä sama malli tuottaa liittämällä siihen muokkaamattomat muistiinpanot.

## Aja tuota, tarkista, pilotoi ja korjaa -sykli

Tuota suunnitelmaa vasten ja pyydä aiottu tavoite, avain, tiivis ratkaisu ja väärinkäsitys, jonka kukin harhauttaja on tarkoitettu nappaamaan. Merkinnät tekevät suunnittelusta tarkasteltavaa. Ne eivät ole näyttöä siitä, että suunnittelu on kestävä.

Korjaa ennen kuin kerrytät. Poista perustelemattomat väitteet, päällekkäiset tehtävät, vahingossa syntyneet vihjeet kysymyksen rungossa, useat puolustettavat avaimet ja konstruktiin liittymätön monimutkaisuus, ja kirjaa, mitä muutit, koska korjausten kuvio kertoo, mikä osa kehotteesta on korjattava.

Pilotoi siellä, missä pilotointi on oikeasuhtaista. Vähäisten panosten harjoittelu tai hallittu pilotointi arvioinnin sisällä antaa sinulle vastausdataa. Kerro opiskelijoille, miten ilmoittaa monitulkintaisesta tai väärästä kysymyksestä, ja lue ne ilmoitukset, sillä ne ovat informatiivisin virhesignaalisi.

Tarkastele sitten, miten tehtävät toimivat: oikein vastanneiden osuus, mitkä harhauttajat keräävät vastauksia ja kulkeeko tehtävän onnistuminen yhdessä suoriutumisen kanssa arvioinnin muissa osissa. Tehtävä, jossa vahvat opiskelijat epäonnistuvat ja heikot onnistuvat, on virhe eikä vaikea kysymys. Pienessä luokassa nämä tilastot ovat epävakaita, joten yhdistä ne sisällön tarkistukseen ja opiskelijoiden selityksiin sen sijaan, että kohtelisit prosenttilukua tuomiona.

Korjaa ja pidä kirjaa: hyväksytty versio, tavoite, jota se palvelee, avain, perustelu, tarkistusmuistiinpanot ja käyttöhistoria. Suurissa tai korkeiden panosten kysymyspankeissa tähän kuuluvat arvioinnin asiantuntijat ja asianmukaiset psykometriset menetelmät, eikä [[educational-measurement|mittaamisen]] asiantuntemusta korvata huolellisella lukemisella.

## Miltä tämä näyttää kurssilla

Sosiologian johdantokurssilla tavoite voisi olla rakenteellisen selityksen erottaminen yksilöllisestä. Heikko tehtävä pyytää opiskelijoita määrittelemään sanan ”rakenteellinen”, mikä mittaa sanaston tunnistamista. Vahvempi ehdokas antaa lyhyen skenaarion perheestä ja työllistymispäätöksestä ja kysyy sitten, mikä selitys parhaiten tunnistaa rakenteellisen rajoitteen, kun harhauttajat edustavat uskottavia mutta erilaisia tulkintoja.

Opettaja tarkistaa, että skenaario todella tukee avainta, etteivät mitkään kaksi vaihtoehtoa ilmaise samaa ajatusta ja ettei vastaaminen riipu terminologiasta, jota kurssilla ei koskaan esitelty. Yhden rivin jatkokysymys ”mikä yksityiskohta tukee valintaasi?” tuo esiin päättelyn, jonka valittu vaihtoehto kätkee. Mukautus on testaamaton tehtävämuotona, ja sen arvo on kapeampi: yllä oleviin tarkistuskysymyksiin voi vastata ennen tehtävän käyttöönottoa, ja huono avain voidaan korjata ennen kuin opiskelijat näkevät sen.

Kun opiskelijat ilmaisevat epätyytyväisyyttä laajassa mitassa, signaalissa on rakenne. Analyysissa, joka kattoi 5 214 211 istuntoa oppikirja-alustalla esitetyistä harjoituskysymyksistä, alapeukut saapuivat 2,00 kertaa 1 000 istuntoa kohden vastaan 3,31 yläpeukkua, ja vain 22 844 kysymystä 809 848:sta sai koskaan arvion ([[johnson-student-ratings-automatically-generated-questions-2025|Johnson ym., 2025]]). Äänten kuvio ei ollut satunnainen: kysymykset, jotka vaativat adverbi-vastauksia, keräsivät 5,23 alapeukkua 1 000:tta kohden vastaan 1,76 adjektiivivastauksilla, ja lauseen tärkeys (vetosuhde 2,38) sekä vastaustekstin samankaltaisuus (1,64) liikuttivat myös arviota. Kirjoittajien viritetty nyrkkisääntö oli noin 1,62 ei-tykkäystä 1 000:tta kohden, kun molemmat tärkeyssignaalit olivat läsnä. Käytännön opetus on, että opiskelijoiden arviot ovat hidas mutta todellinen mittauskanava: alusta, joka poistaa toistuvasti ei-tykätyt kysymykset, sulkee silmukan, ja opettaja, joka pilotoi muutamaa tehtävää, saa saman signaalin nopeammin kysymällä, mitä yksityiskohtaa opiskelija epäili.

Opiskelijoille, jotka tuottavat omia harjoituskysymyksiään, sama sääntö pätee heidän tasollaan: yritä tehtävää, tarkista selitys kurssilähteitä vasten ja vie ratkaisemattomat tapaukset jonkun luo, joka tuntee aiheen. [[study-with-ai|Opiskeluharjoittelu]], joka opettaa opiskelijat hyväksymään tuotetut avaimet kritiikittä, opettaa väärän tavan.

## Mitä sinulle tullaan sanomaan

**”Se antoi vastauksen ja selityksen.”** Molemmat voivat toistaa saman virheen, ja selitys tuottaa varmuutta juuri siksi, että se on sujuva. Varmista päättely materiaalejasi vasten, ei sen omaa toistoa vasten.

**”Nämä ovat vain harjoituskysymyksiä.”** Harjoittelu opettaa väärinkäsityksiä, kun väärät avaimet jäävät korjaamatta, ja opiskelijat kertaavat virheen yhtä mielellään kuin oikean vastauksen. Pienemmät panokset muuttavat sitä, kuinka paljon tarkistusta on oikeasuhtaista. Ne eivät muuta sitä, onko tarkkuudella väliä.

**”Opiskelijat pitivät tietovisailusta.”** Nautinto on näyttöä kokemuksesta. Helppo tietovisailu, jonka kaikki saavat mukavasti valmiiksi, tuntuu hyvältä ja mittaa vähän, ja datatieteen auditointi havaitsi, ettei tehtävien suosioon liittynyt mitään käyttökelpoista vaikeussignaalia.

**”Rubriikki tai Bloomin tagit osoittavat, että se osuu tavoitteisiin.”** Saman tuottamisvaiheen antamat Bloomin merkinnät ovat vähiten riippumatonta näyttöä, mitä on tarjolla. ρ = 0,90 merkintöjä vasten ja ρ = 0,06 opiskelijoiden suoriutumista vasten on täsmälleen se, miltä se näyttää mitattuna.

## Mitä tehdä tällä viikolla

**1.** Valitse yksi tavoite ja kirjoita näyttö, jonka tyydyttävä vastaus antaisi. Tuota sitten viisi tehtävää sitä vasten ja pyydä avain, ratkaisu ja aiottu väärinkäsitys kunkin harhauttajan takana.

**2.** Ratkaise kaikki viisi katsomatta avaimia ja kirjaa ne, joissa sinä ja malli olette eri mieltä.

**3.** Pyydä kollegaa tarkistamaan kaksi vahvinta ehdokasta yhteensopivuuden ja monitulkintaisuuden osalta ja poista kaikki, mitä kumpikaan teistä ei voi puolustaa.

**4.** Pilotoi selviytyjät lyhyellä jatkokysymyksellä, jossa opiskelijat kertovat, mikä yksityiskohta tukee heidän valintaansa.

**5.** Kirjaa, mitä muutit ja miksi, jotta seuraava erä lähtee paremmasta kehotteesta eikä samasta.

## Minne seuraavaksi

[[automated-question-generation]] on käsitesivu tuottamismenetelmille ja niiden mitatulle laadulle, ja [[educational-measurement]] kattaa tehtäväanalyysin, reliabiliteetin ja psykometriikan, jota pilotointi vain vihjaa. Molemmat ovat [[assessment-validity|arvioinnin validiteetin]] alla, joka on koko syklin palvelema standardi.

Saman ongelman harkintapuoli kuuluu [[ai-grading-fairness-reliability|tekoälyarvioinnille]], sillä hyvästä tehtävästä huonosti arvioitu ei ole parempi kuin huonosta tehtävästä hyvin arvioitu. Laajemmasta kysymyksestä siitä, mitä arvosanan pitäisi edustaa, kun opiskelijat voivat käyttää tekoälyä, katso [[redesign-assessment-ai-era|arvioinnin uudelleensuunnittelu tekoälyn aikakaudella]].
