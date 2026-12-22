---
title: "Mitä opettajien tulisi tietää tekoälyvalvonnasta ja opiskelijatietojen keräämisestä?"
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
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
translation_of: faqs/ai-monitoring-student-data
source_updated: "2026-12-17T09:45:30-05:00"
translation_note: "Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja."
---

*Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja.*

Kuvittele, että osastonjohtajasi kysyisi, kuinka moni opiskelija kävi luonasi tapaamisvastaanotollasi tällä lukukaudella.

Joutuisit ehkä arvaamaan.

Entä jos sinulta pyydettäisiin luettelo opiskelijoista ja jokaisen heistä esittämistä kysymyksistä?

Entä äänite jokaisesta keskustelusta? Arvio siitä, kuinka ahdistuneelta tai ymmällään kukin opiskelija vaikutti? Ennuste siitä, kuinka todennäköisesti kukin heistä hylkää kurssisi?

Muuten, jos olisit kertonut opiskelijoille etukäteen, että aiot toimittaa kaikki nämä tiedot, kuinka moni heistä olisi tullut luoksesi?

Oletetaan nyt, että lisäät [[intelligent-tutoring|tekoälyohjaajan]] verkkokurssillesi. Mitkä edellä mainituista haluaisit nähdä opettajan kojelaudallasi?

**Mitkä näistä asioista tallennetaan, vaikka et koskaan katsoisi kojelautaa?**

## Jos sinulla on vain minuutti

**Päätä, mitä tekisit toisin jonkin opiskelijan kohdalla, jos sinulla olisi tämä tieto. Katso sitten, kuinka vähän tietoa tarvitset sen tekemiseen.**

Jos 20 opiskelijaa kysyy tekoälyohjaajaltasi, mitä tarkoitat ”kriittisellä arvioinnilla”, saatat haluta antaa esimerkin. Tarvitsetko heidän nimensä? Heidän koko keskustelunsa? Mittarin jokaisen opiskelijan turhautumisesta?

Jos opiskelija haluaa sinun katsovan tiettyä keskustelun kohtaa, anna hänelle tapa lähettää se sinulle.

Jättäisin automaattisen tarkkaavaisuuden ja tunnetilan pisteytyksen pois päältä. Älä käytä opiskelijan avunpyyntöjä todisteena häntä vastaan arvostelussa, ohjauksessa tai sisäänottopäätöksissä.

**Tuntevatko opiskelijat vielä olonsa mukavaksi pyytää apua, tehdä virheitä ja kokeilla ideoita, kun he tietävät, kuka katsoo?** Se on yhtä lailla koulutuksellinen kysymys kuin [[privacy|tietosuojakysymys]].

## Mitä oikeastaan seuraamme?

Olemme tehneet [[learning-analytics|oppimisanalytiikkaa]] kauan ennen ChatGPT:tä. Voit käyttää tietoa opiskelijoista kurssin parantamiseen ilman tekoälyä. Ja voit käyttää [[ai-education|tekoälyä opetuksessasi]] antamatta sille lainkaan tietoa yksittäisistä opiskelijoista.

Oletetaan esimerkiksi, että [[edtech-platform|oppimisen hallintajärjestelmäsi]] raportoi, ettei eräs opiskelija ole avannut luvun 4 sisältöä.

- **Mitä tallennettiin?** Ei ole merkintää siitä, että opiskelija avasi linkin kurssisi lukuun 4.
- **Mitä päättelimme?** Opiskelija ei tehnyt lukemista.
- **Mitä teimme asialle?** Vähensimme osallistumispisteitä.

Entä jos opiskelija latasi koko oppikirjan kurssin ensimmäisellä viikolla?

Ohjelmisto on voinut pitää täysin virheetöntä kirjaa. Virheen toimitti ihminen. Tekoäly voi automatisoida myös kaksi viimeistä vaihetta.

Ja oletetaan, ettei opiskelija *tehnyt* lukemista. Vastaisitko toisin, jos saisit tietää, että luvun 4 linkki oli rikki kaikilla puhelinta käyttävillä?

## Millaisia opiskelijatietoja joskus kerätään?

Se, mitä tietty työkalu **havainnoi, päättelee, tallentaa ja jakaa**, voi olla neljä eri asiaa. Nämä esimerkit tulevat eri tuotteista ja tutkimushankkeista. Tarkista, mitä ominaisuuksia oppilaitoksesi todella käyttää.

| Tieto | Mitä saatetaan kerätä tai päätellä? | Mitä voisi mennä pieleen, ja mitä voisit tehdä toisin? |
| --- | --- | --- |
| Kurssiaktiivisuus | Kirjautumiset, klikkaukset, sivulla vietetty aika, videon tauot, läsnäolo ja keskustelupostitukset. | Sivun auki jättäminen voi näyttää siltä kuin opiskelisi tunteja. Pyydä opiskelijoita soveltamaan lukemisen ideaa. |
| Opiskelijoiden työ ja harjoittelu | Vastaukset, väärät yritykset, vihjeiden pyynnöt, luonnokset, muokkaukset, koodi ja palaute. | Jokaisen virheen laskeminen opiskelijaa vastaan antaa heille aika hyvän syyn harjoitella muualla. Kerro, mitkä yritykset lasketaan, ja pidä harjoittelu erillään arvostelusta. |
| Keskustelut ja tiedostot | Kehotteet, vastaukset, chatin otsikot, ääni, litteraatit, ladatut kirjoitelmat, valokuvat ja asiakirjat. | Opiskelija saattaa mainita vamman, perheongelman tai jonkun muun henkilötietoja. Anna opiskelijan jakaa valitsemansa keskustelun kohta. Tarkista, kuka voi hakea loput. |
| Kirjoittaminen ja tietokoneen käyttö | Kirjoitusrytmi, tauot, liitetty teksti, muokkaukset, ikkunoiden vaihtaminen ja näyttökaappaukset. | Opiskelija saattaa kirjoittaa ilman verkkoa, käyttää sanelua tai vaihtaa hyväksyttyyn lähdeteokseen. Kysy työstä ennen kuin teet johtopäätöksiä tekijyydestä. |
| Tilitiedot, laitteet ja sijainti | Sähköpostiosoitteet, IP-osoitteet, laitetunnisteet, evästeet, kirjautumisajat ja joskus sijainti tai kampusalueen Wi-Fi-tiedot. | Yhteyden vianetsintää varten kerättyjä tietueita voidaan yhdistää jonkun liikkeiden seuraamiseen. Rajoita pääsyä ja sulje pois asiaankuulumattomat käytöt. |
| Tenttiympäristö | Verkkokameran ja mikrofonin tallenteet, huoneen skannaukset, taustalla kuuluvat äänet ja muut ihmiset, jotka sattuvat olemaan kotona. | Kämppäkaveri ei koskaan ilmoittautunut kurssillesi. Harkitse valvottua vaihtoehtoa kampuksella tai toista tapaa osoittaa taito. |
| Henkilöllisyys ja biometriset tiedot | Kuvat henkilöllisyystodistuksesta, kasvojen tunnistus tai kasvojen tai äänen numeerinen esitys, jota käytetään jonkun tunnistamiseen. | Epäonnistunut tunnistus voi estää opiskelijan pääsyn tenttiin. Tarjoa toinen tapa vahvistaa henkilöllisyys nopeasti. Kysy, säilyttääkö järjestelmä uudelleenkäytettävää biometristä tietuetta. |
| Tarkkaavaisuus ja tunteet | Katse, pään liikkeet, ilmeet, ääni tai sanavalinnat, joilla arvioidaan tylsistymistä, ahdistusta, tarkkaavaisuutta tai ymmällään oloa. | Paperilla tehtävän ratkaisemisen takia alaspäin katsominen voi näyttää tarkkaamattomuudelta. Pyydä opiskelijoita näyttämään, miten he lähestyivät tehtävää. |
| Fysiologiset signaalit | Sydämen syke, ihon johtavuus tai joissakin tutkimusasetelmissa aivotoiminnan sähköinen aktiivisuus, jota tallennetaan [[seeing-cognitive-representations-eeg-reconstruction|EEG:llä]]. | Vireystilan muutokselle on monia mahdollisia selityksiä. Kysy, mikä koulutuksellinen päätös perustelee kehollisen signaalin keräämisen ylipäätään. |
| Yhdistetyt tietueet ja ennusteet | Arvosanat, ilmoittautumishistoria, ohjausmuistiinpanot ja taloudellisen tuen tiedot yhdistettyinä aktiivisuustietoihin keskeyttämisen ennustamiseen tai kurssisuositukseen. | Arvio voi seurata opiskelijaa toiselle kurssille tai vaikuttaa ohjaajan suositukseen. Näytä todisteet, anna opiskelijoiden korjata se ja täsmentä, milloin ennuste vanhenee. |

Entä rotu, ikä, vammaisuus tai äidinkieli? Sinulla voi olla hyvä syy tarkistaa, merkitseeko järjestelmä yhtä opiskelijaryhmää useammin kuin toista. Anna valtuutetuille henkilöille vain se tieto, jonka he tarvitsevat analyysiin. Se ei tarkoita, että ohjaustyökalun pitäisi tietää opiskelijan vammaisuustilanne voidakseen tarjota vihjeen.

Yksi helposti ohitettava opiskelijatietojen lähde olet **sinä**. Oletko koskaan liittänyt opiskelijan sähköpostiviestin, keskustelupostituksen tai tehtävän tekoälytyökaluun auttaaksesi itseäsi vastaamaan?

Vaikka poistaisit nimen, kuinka anonyymi on sähköpostiviesti ainoalta opiskelijalta tiistai-illan kliinisessä ryhmässäsi, joka oli poissa viime viikon harjoittelusta? Voit pyytää apua korvaavan käytännön selittämiseen kuvitteellisen esimerkin avulla.

## Miten voisin käyttää oppimisanalytiikkaa opetukseni parantamiseen?

Oletetaan, että kysyt luokaltasi, mitä \$100:n oppikirja maksaa, jos hinta nousee 20 % ja laskee sitten 20 %.

Aika moni vastaa \$100.

Haluaisin tietää miksi. Tässä on kehote, jonka voisit antaa tekoälyavustajalle antamatta sille arvostelukirjaa.

> Opiskelijani ajattelevat, että 20 %:n nousu ja sitä seuraava 20 %:n lasku jättää hinnan ennalleen. Ehdota kaksi mahdollista selitystä heidän vastaukselleen ja yksi kysymys, joka auttaisi minua erottamaan ne toisistaan.

Esimerkiksi: ajattelevatko opiskelijat, että kaksi prosenttia kumoavat toisensa automaattisesti, vai onko heillä vaikeuksia laskea toista prosenttiosuutta?

Kokeile kysyä: ”Paljonko on 20 % \$120:sta?”

Pyydä nyt opiskelijoita selittämään, miksi hinta nousi \$20 ja laski \$24, jolloin oppikirjan hinnaksi jäi \$96. Kokeile viikkoa myöhemmin samankaltaista kysymystä, jossa on palkankorotus ja palkanalennus.

Olet juuri käyttänyt tietoa opiskelijoistasi arvioidaksesi *opetuksesi* tehokkuutta.

[[lim-assignment-report-intelligent-tutoring-randomized-encouragement-2025|ASSISTments-matematiikanohjausjärjestelmää koskevassa tutkimuksessa]] tutkijat kehottivat satunnaisesti joitakin opettajia katsomaan tehtäväraporttia. He löysivät näyttöä siitä, että raportin katsominen auttoi useampia opiskelijoita saamaan seuraavan tehtävän valmiiksi. He eivät löytäneet luotettavaa parannusta tutkimuksen oppimismittarissa.

Jos sinun on kuitenkin saavutettava yksittäinen opiskelija, kumpi viesti olisi sinulle mieluisampi?

> Varhaisvaroitusjärjestelmämme on tunnistanut sinut etääntyneeksi opiskelijaksi, jolla on suuri epäonnistumisriski.

> En näe ensimmäistä tehtävääsi arvostelukirjassa. Jos olet palauttanut sen, kerrothan minulle, jotta voin tarkistaa, mitä tapahtui. Jos alkuun pääseminen tuntuu vaikealta, auttaisiko ensimmäisen kysymyksen läpikäyminen yhdessä?

Muuten, tarvitsitko tekoälyä toisen viestin lähettämiseen?

## Entä jos varhaisvaroitusjärjestelmä on 90 %:n tarkkuudella oikeassa?

Oletetaan, että arvioimme järjestelmää viime lukukauden tietueilla. Annoimme sille vain tietoa, joka olisi ollut käytettävissä viikko ennen tehtävän palautuspäivää. Sadasta opiskelijasta 10 jätti tehtävän tekemättä.

Järjestelmä tunnistaa oikein 90 % niistä, jotka jättivät tehtävän tekemättä, ja 90 % niistä, jotka palauttivat sen.

**Kuinka moni merkityistä opiskelijoista todella jätti tehtävän tekemättä?**

| Mitä tapahtui | Merkitty | Ei merkitty |
| --- | ---: | ---: |
| Jätti tehtävän tekemättä | 9 | 1 |
| Palautti tehtävän | 9 | 81 |

**Puolet.** Yhdeksän 18:sta hälytyksestä oli väärä hälytys. Järjestelmä myös jätti huomaamatta yhden opiskelijan, joka olisi saattanut hyötyä avusta.

Tässä toinen tapa olla 90 %:n tarkkuudella oikeassa. Ennusta, että *kaikki* palauttavat tehtävän.

Nämä luvut ovat keksittyjä. Pyydä toimittajaasi täyttämään sama taulukko kaltaistesi kurssien tiedoilla. Kysy, ketkä merkitään tarpeettomasti ja ketkä jäävät huomaamatta. [[fairness-theatre-early-warning-systems-2026|Ontarion collegesta peräisin olevaa 168 550 tietuetta käyttäneessä preprintissä]] tutkijat kokeilivat kuutta tapaa tehdä rekonstruoidusta varhaisvaroitusjärjestelmästä oikeudenmukaisempi. Jotkin muutokset siirsivät virheitä ryhmästä toiseen. Mikään ei ratkaissut ongelmaa johdonmukaisesti.

Käyttäisitkö näitä 18 hälytystä muistutuksen lähettämiseen? Varoituksen lisäämiseen kunkin opiskelijan ohjausmuistiinpanoihin? Pääaineen vaihdon suosittelemiseen?

Muuten, kuinka paljon maksaisi muistuttaa kaikkia 100 opiskelijaa siitä, että tehtävä on erääntymässä?

Kun alat ottaa opiskelijoihin yhteyttä, tulee toinenkin mutka. Jos opiskelija palauttaa tehtävän *siksi*, että otit häneen yhteyttä, oliko se väärä hälytys? Vertaa uutta tapaa tavalliseen yhteydenottoosi. Selvitä, kuka sai hyödyllistä apua ajoissa, kuka sai työn valmiiksi ja mitä he oppivat. Pidä opiskelijoille tapa pyytää apua riippumatta siitä, merkittiinkö heidät.

## Eikö olisi hyödyllistä tietää, milloin opiskelijat ovat ymmällään?

Toki. Haluaisin myös tietää, *mistä* he ovat ymmällään.

Oletetaan, että katsot opiskelijan ratkaisevan matematiikan tehtävää. Opiskelija rypistää otsaa, katsoo poispäin ja lopettaa kirjoittamisen. Pitäisikö tekoälyohjaajan keskeyttää? Antaa vihje? Tehdä tehtävästä helpomman?

Entä jos opiskelija oli juuri oivaltamaisillaan?

Yksi tapa saada selville on antaa opiskelijan valita.

> Haluaisitko vihjeen, samankaltaisen esimerkin vai vähän lisää aikaa?

Sen voi tehdä ilman, että kytkee verkkokameran päälle.

[[affective-computing|Affektilaskenta]] sisältää pyrkimyksiä päätellä tunteita ilmeistä, äänestä ja käyttäytymisestä. [[sensor-and-gaze-analytics|Silmänliikkeiden seurannalla]] voidaan arvioida, minne katsoit. Mitä tarvittaisiin, että voitaisiin todeta, [[student-engagement|olitko sitoutunut]]?

[[tettegah-lived-affective-ethical-ai-2026|Sharon Tettegah]] nostaa esiin kysymyksen, jota kannattaa harkita. Kenen tapa ilmaista kiinnostusta, vaivautuneisuutta tai kunnioitusta opetimme järjestelmän tunnistamaan? Kuinka mukavalta tuntuisi, jos osallistumisarvosanasi riippuisi odotetun määrän katsekontaktia?

Ja kamera itse voi muuttaa sitä, mitä yrität havainnoida. [[fernando-multi-agent-scaffolding-articulation-gap-2026|Teknisiä haastatteluja harjoitelleita 31 opiskelijaa koskeneessa tutkimuksessa]] noin kolmannes kertoi tuntevansa olevansa vaivautunut, kun verkkokamera seurasi heidän reaktioitaan.

On kaksi muutakin kysymystä, jotka mielestäni usein sekoitamme.

- Luotatko siihen, että tekoälyohjaaja auttaa sinua englannissa?
- Luotatko siihen, että se selvittää, miltä sinusta tuntuu, ja raportoi tiedon opettajallesi?

[[ironsi-emotional-data-privacy-ai-elt-2026|Ironsin kyselyssä 112 ensimmäisen vuoden opiskelijalle]] 15-minuuttisen esittelyn jälkeen opiskelijat näkivät mahdollisia hyötyjä ja ilmaisivat huolta tunne-elämän yksityisyydestä. Suuremmat yksityisyyshuolet liittyivät vähäisempään luottamukseen ohjelmiston tulkintoihin. Tämä oli tutkimus opiskelijoiden käsityksistä. Se ei testannut, pystyykö ohjelmisto kertomaan, miltä kenestä tahansa tuntui.

[[huang-trust-emotions-agency-ai-language-2026|Toisessa 732 kielenoppijan kyselyssä]] suurempi luottamus tekoälyn palautteeseen liittyi siihen, että tunsi hallitsevansa omaa oppimistaan paremmin. Mitä luottamukselle tapahtuisi, jos työkaluun, jonka opiskelijat kokivat jo hyödylliseksi, lisättäisiin tunne-elämän seuranta?

## Entä jos olen huolissani huijaamisesta?

Oletetaan, että [[remote-proctoring|etävalvontapalvelusi]] raportoi, että opiskelija katsoi poispäin näytöltä 14 kertaa tentin aikana.

**Kuinka monta kertaa rehellinen opiskelija katsoisi poispäin näytöltä?**

Olitko sallinut ruttupaperin? Missä opiskelijan laskin oli? Pystyykö koko kysymyksen lukemaan vierittämättä? Kokeilitko itse suorittaa tentin samoissa olosuhteissa?

[[harerimana-remote-proctoring-nursing-scoping-2026|Sairaanhoidon koulutuksen etävalvontaa koskeva katsaus]] kuvaa niiden tietojen kirjoa, joita nämä järjestelmät keräävät. Sen vahvistaminen, kuka tentin suorittaa, ja kaiken heidän makuuhuoneessaan kahden tunnin aikana tapahtuvan tallentaminen ovat kaksi eri päätöstä.

Käsittelisin valvontalippua suunnilleen samoin kuin [[ai-detection|tekoälyn kirjoitustunnistimen]] pistettä. En käyttäisi kumpaakaan todisteena väärinkäytöksestä. Tarkista asiaankuuluvat todisteet, selitä huoli kahden kesken ja anna opiskelijalle mahdollisuus vastata ennen päätöstä. Tarjoa oikea-aikainen valitusmahdollisuus henkilölle, joka voi muuttaa lopputulosta ja korjata tietueen.

Jos haluat selvittää, osaavatko opiskelijat tulkita laboratoriotulosta, kokeile antaa heille hieman erilainen tulos ja kysyä, mitä jos mitään he muuttaisivat tulkinnassaan. Se on kysymys siitä, [[assessment-validity|mitä arviointi oikeastaan mittaa]].

## Emme tallenna keskustelua. Mitä muuta joku voisi saada selville?

Oletetaan, että opiskelijan keskustelun otsikko on ”Miten kerron opettajalleni, että asun autossani?”

Kuinka paljon keskustelusta sinun pitäisi lukea?

[[bekos-contextual-leakage-ai-chat-platforms-2026|Preprintissä (2026), joka raportoi 42 tekoälychatsivuston auditoinnista]], tutkijat havaitsivat, että 21 lähetti keskustelujen otsikoita kolmannen osapuolen seurantatyökaluille. Yhdeksän lähetti kehotteiden varsinaisen tekstin. He testasivat sekoitusta yleiskäyttöisistä ja erikoistuneista sivustoista, mukaan lukien koulutustyökalut, kun seurantasuostumus oli hyväksytty. Oppilaitoksesi versio voi olla konfiguroitu toisin. Pyydä IT-henkilöstöäsi tarkistamaan testitilillä.

Ja entä jos yritys poistaa keskustelun mutta säilyttää yhteenvedon, arvion opiskelijan taloudellisesta tilanteesta tai osittain tuohon keskusteluun perustuvan riskipisteen?

**Päätelmä opiskelijasta on myös tietoa opiskelijasta.** Sisällytä se, kun kysyt, kellä on pääsy, mitä korjataan ja mitä poistetaan.

Tässä on eettinen ongelma, vaikka jokainen sana olisi tarkka ja tiedot tallennettaisiin turvallisesti. Opiskelija saattaa olla hyvin halukas jakamaan tuon keskustelun jonkun kanssa, joka voi auttaa häntä löytämään asunnon. Haluaisiko hän, että se jaettaisiin sen tiedekunnan jäsenen kanssa, joka päättää kilpaillun harjoittelupaikan saajasta?

## Eivätkö opiskelijat suostuneet tähän?

Mitä tapahtuu, jos he klikkaavat ”Olen eri mieltä”?

Jos vastaus on, etteivät he voi suorittaa tehtävää, mitä olet saanut selville heidän halukkuudestaan tulla valvonnan kohteeksi?

[[karran-multi-stakeholder-responsible-ai-2025|Tutkimuksessa, johon osallistui 1 198 opiskelijaa, opettajaa ja vanhempaa]], osallistujat arvioivat neljää tekoälyn käyttötapaa, mukaan lukien kysymyksiin vastaaminen, ohjaus, arvostelu ja tunne-elämän tuki. Se, mitä ihmiset pitivät hyväksyttävänä, vaihteli sovelluksen ja sen mukaan, keneltä kysyttiin. Olisin varovainen kampuskyselyn suhteen, joka vain kysyisi, kannattavatko ihmiset ”tekoälyn käyttöä koulutuksessa”.

Anna opiskelijoille sananvaltaa siihen, mitä jaetaan. [[ko-hughes-vsd-student-centered-its-2026|Eräässä ammattikorkeakoulun ohjausprojektissa]] opiskelijat halusivat hallita sitä, mitä heidän opettajansa voivat nähdä. Opettajat halusivat tarpeeksi tietoa auttaakseen. Yksi suunnitteluratkaisu, jota kokeilisin, on **”Jaa tämä kysymys opettajalleni”** -painike. Näytä opiskelijoille täsmälleen, mitä lähetetään, anna heidän muokata sitä ja kerro, milloin vastausta voi odottaa.

Se on myös tapa rohkaista [[help-seeking|avun pyytämiseen]] ja antaa opiskelijoille jonkin verran [[agency|valtaa omaan oppimiseensa]]. Jos minun täytyy miettiä, laskeeko kysymyksen esittäminen arvosanaani, saatan päättää pitää sen omana tietonani.

### Mitä voisin kertoa opiskelijoilleni?

Tässä on kuvitteellinen esimerkki valinnaisesta harjoittelutyökalusta. Tarkista jokainen lupaus, mukaan lukien 30 päivää, ennen kuin mukautat sen luokkaasi.

> Voit harjoitella niin usein kuin haluat. Näen, mitkä kysymykset tuottivat luokalle eniten vaikeuksia. En näe yksittäisiä keskustelujasi, ellet itse valitse lähettää minulle osaa yhdestä. Harjoitteluyrityksesi ja vihjeiden pyyntösi eivät vaikuta arvosanaasi.
>
> Ohjaajaa ylläpitävä yritys säilyttää chateja 30 päivää ongelmien selvittämiseksi. Sen tukityöntekijät voivat nähdä ne. Älä liitä mukaan nimiä tai henkilötietoja. Voit käyttää kurssin harjoitustehtäviä ja vastausten selityksiä sen sijaan, ilman vaikutusta arvosanaasi.
>
> Jos haluat apua, uskot, että jokin tietue on väärin, tai haluat tietää enemmän siitä, mitä tallennetaan, lähetä minulle yksityinen kurssiviesti.

Jos et pysty täyttämään jotain osaa tuosta selityksestä, olet juuri tunnistanut kysymyksen, joka sinun pitää kysyä ennen kuin annat työkalun tehtäväksi.

## Mitä kysyisin ohjelmiston kehittäjiltä tai ostajilta?

Pyytäisin heitä **seuraamaan yhden kuvitteellisen opiskelijan kysymystä siitä hetkestä, kun se kirjoitetaan, siihen hetkeen, kun se poistetaan**. Käytä testitiliä. Avaa opiskelijan näkymä, opettajan näkymä ja ylläpitäjän näkymä. Selvitä sitten, mitä yritys ja kaikki muut yritykset, joita se käyttää, voivat nähdä.

[[tettegah-beets-responsible-ai-2026|Tettegahin ehdottama BEETS-viitekehys]] yhdistää [[bias-mitigation|harhan]], [[equity-in-ai-education|yhdenvertaisuuden]], [[ethics|eettisen vastuullisuuden]], [[trust|opiskelijoiden luottamuksen]] ja tietoturvan. Näin soveltaisin sitä tekoälyohjaajaan, joka merkitsee opiskelijoita, jotka pyytävät apua toistuvasti.

| Kysymys | Mitä kysyisin |
| --- | --- |
| Harha | Muuttaako saman kysymyksen esittäminen toisella kielellä, sanelun käyttäminen tai hitaampi kirjoittaminen merkinnän? Testaa se. |
| Yhdenvertaisuus | Kuka saa ohjaajan tämän seurauksena? Ketkä siirretään helpompiin tehtäviin? Mitä tapahtuu kamppaileville opiskelijoille, jotka eivät koskaan kirjaudu sisään? |
| Etiikka | Rohkaisimme opiskelijoita pyytämään apua. Päätimmekö myös antaa sisäänottolautakunnan nähdä, kuinka usein he pyysivät? Kuka voisi valtuuttaa tuon muutoksen? |
| Luottamus | Voivatko opiskelijat saada selville, miksi heidät merkittiin, olla eri mieltä ja nähdä, mitä asialle tehtiin? Kysyisivätkö he seuraavan kysymyksen? |
| Tietoturva | Voivatko toisen ryhmän opettaja, entinen työntekijä tai henkilö, jolle linkki on edelleenlähetetty, nähdä tietueen? Mitä ladatuille kopioille tapahtuu? |

**Jos opetat tai suunnittelet kursseja**, kokeile tehtävää opiskelijan roolissa. Kytke tarpeeton seuranta pois päältä. Varmista, että valinnaisesta ominaisuudesta kieltäytyminen jättää opiskelijoille verrattavissa olevan tavan osallistua samoin opintopistein, määräajoin ja avun saatavuudella. Säilytä yksilölliset mukautukset.

**Jos kehität koulutusohjelmistoja**, erota toisistaan tieto, joka tarvitaan vihjeen antamiseen nyt, ja se, mitä henkilöstä tallennetaan. Kun mahdollista, käsittele tiedot opiskelijan laitteella ja hävitä ne käytön jälkeen. Tarkista lokit, kolmannen osapuolen seurantalaitteet ja vientitiedostot kopioiden varalta. Pidä valinnainen seuranta oletuksena pois päältä. Anna käyttäjien tarkastaa, mitä järjestelmä päätteli, ja pyytää korjausta. Testaa, mitä korjauksen jälkeen tapahtuu. Palauttaako huomisen automaattinen päivitys virheellisen leiman takaisin?

**Jos hallinnoit ohjelmaa tai ostat ohjelmistoja**, määritä sopimuksessa, kuka saa käyttää kunkin tyyppistä tietoa, mihin tarkoitukseen ja kuinka kauan. Sulje pois mainonta ja valtuuttamaton uudelleenkäyttö mallin kouluttamiseen tai tutkimukseen. Sisällytä alihankkijat, tietoturvaloukkausten ilmoittaminen, varmuuskopiot, vientitiedostot ja poistaminen sopimuksen päättyessä. Pyydä jotakuta esittelemään poistaminen. Varaa aikaa henkilöstölle hälytysten tarkistamiseen ja opiskelijoille vastaamiseen.

**Jos tarkistat hälytystä**, katso taustalla olevaa työtä ennen kuin luet tekoälyn suositusta, kun mahdollista. [[human-in-the-loop-ai|Ihminen silmukassa -tarkistus]] ei saavuta paljonkaan, jos tarkistajalla on viisi sekuntia aikaa, punainen kuvake eikä valtaa olla eri mieltä.

### Entä lait ja oppilaitoksen käytännöt?

Tarkista [[regulation|opetuspaikassasi sovellettavat säännöt]] oppilaitoksesi tietosuoja-, [[accessibility|digitaalisen saavutettavuuden]] ja lakiasioiden henkilöstön kanssa. Kysy, mitkä tietueet on säilytettävä, mitkä käytöt ovat sallittuja ja milloin opiskelijoille tai [[parents-and-families|perheille]] on ilmoitettava tai pyydettävä lupa. Pidä lakisääteiset tietueet erillään valinnaisesta seurannasta. Jos työskentelet lasten kanssa, selitä käytäntö heille heidän ymmärtämällään tavalla, vaikka aikuinen tekisi päätöksen.

Yhdysvalloissa aloita opetusministeriön [opiskelijoiden yksityisyyttä ja koulutusteknologiaa](https://studentprivacy.ed.gov/privacy-and-education-technology) koskevista FERPA-aineistoista ja liittovaltion kauppakomission [ohjeista lasten verkkoyksityisyydestä ja kouluista COPPA:n mukaisesti](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions). Euroopan unionissa [tekoälyasetuksen 5 artiklan 1 kohdan f alakohta](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5) kieltää tekoälyn käytön tunteiden päättelemiseen biometrisistä tiedoista oppilaitoksissa, lukuun ottamatta rajattuja poikkeuksia lääketieteellisistä tai turvallisuussyistä.

Oppilaitoksesi voi myös päättää sulkea jonkin käytännön pois [[educational-policy-ai|tekoälypolitiikassaan]], vaikka se olisi laillisesti sallittua.

## Yksi viimeinen kysymys

Oletetaan, että tekoälyohjaajaltasi apua pyytävien opiskelijoiden määrä putoaa puoleen viikolla sen jälkeen, kun kerroit heille voivasi lukea heidän keskustelunsa.

Tulivatko opiskelijasi yhtäkkiä paremmiksi aineessa?

Jos arvioit uutta järjestelmää, kysy opiskelijoilta kahden kesken myös, mitä he *lakkasivat* tekemästä. Sisälly mukaan opiskelijat, jotka lopettivat sen käytön. Sovi etukäteen, kuka voi toimia vastausten perusteella. Jos seuranta saa opiskelijat luopumaan harjoittelusta, kysymysten esittämisestä tai myöntämästä olevansa ymmällään, kytke se pois päältä tutkimuksesi ajaksi.

Ota opiskelijat mukaan päättämään, [[governance|mitä heidän tiedoilleen tapahtuu]]. Kuten tapaamisvastaanotollasikin, hyvä lähtökohta on [[pedagogical-safety|tehdä kysymisen turvalliseksi]].

## Minne seuraavaksi

- [[ai-bias-fairness-education|Miten voimme tunnistaa ja korjata harhaa koulutuksen tekoälyssä?]]
- [[ai-anxiety-wellbeing|Miten tekoäly vaikuttaa opiskelijoiden ahdistukseen ja hyvinvointiin?]]
- [[should-we-use-ai-detectors|Pitäisikö meidän käyttää tekoälyilmaisimia?]]
- [[adopting-ai-options-and-issues|Mitä vaihtoehtoja ja kysymyksiä on harkittava, kun tekoälytyökaluja otetaan käyttöön?]]
- [[institutional-ai-policy|Miten oppilaitoksen tekoälyperiaate kirjoitetaan ja otetaan käyttöön?]]
- [[checking-whether-educational-ai-works|Mistä tiedämme, että koulutustekoäly toimii oikein eikä vain saa hyviä pisteitä?]]
- [[equity-ethics-pedagogical-safety-research|Miten tekoälyä koskevan koulutustutkimuksen pitäisi huomioida yhdenvertaisuus, saavutettavuus, yksityisyys, etiikka ja pedagoginen turvallisuus?]]
