---
title: "Miten sisällytän tekoälylukutaidon kurssiini?"
created: "2026-08-24T09:50:00-04:00"
connected_faqs: [verify-ai-output, how-ai-impacts-students, ai-literacy-evidence]
connected_resources: [ai-ready-learning-pathways, teaching-ai, georgia-tech-academic-ai-playbook]
connected_podcasts: [friction-is-your-friend]
weight: 86
foundations: [ai-literacy, cognitive-offloading, learning-design]
assessment: [assessment]
level: [higher ed]
audience: [instructors, instructional designers]
updated: "2026-12-16T21:11:41-05:00"
type: faq
translation_of: faqs/incorporating-ai-literacy
source_updated: "2026-12-16T11:29:00-05:00"
translation_note: "Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
---

*Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja.*

Ohjelmasi opetussuunnitelmakatsaus sanoo, että valmistuneet tarvitsevat tekoälylukutaitoa, eikä kukaan ole kertonut sinulle, mitä se tarkoittaa sen lukukauden kannalta, jota itse opetat. Tai perimässäsi kurssissa on istunto nimeltä ”tekoälytyökalut”, jota kukaan ei osaa puolustaa, ja sinun pitää päättää, pidätkö sen. Tai olet nähnyt opiskelijan liittävän kehotteen, hyväksyvän ensimmäisen vastauksen ja palauttavan sen, ja haluat seuraavan tehtävän keskeyttävän tuon.

Ydinasia: lisää vaihe työhön, jota jo arvioit, niin että opiskelijat sitoutuvat ensin omaan vastaukseensa, vertaavat sitä työkalun vastaukseen ja puolustavat sen, minkä pitivät. Kestävä lukutaito on alakohtaista, toistuvaa ja arvioidaan harkintana eikä palauteta mieleen määritelmänä.

## Lyhyt versio

**1.** Kiinnitä työ tehtävään, jota jo arvioit. Erillinen moduuli toisella viikolla on tämän heikoin versio.

**2.** Anna opiskelijoiden tuottaa vastaus ennen kuin työkalu tuottaa omansa, ja tee vertailusta tehtävä.

**3.** Arvioi tekoälyn tuotoksen arviointia ja korjaamista, älä sen tuottamista. Se osaaminen ei siirry itsestään.

**4.** Nimeä virheet, joita tekoäly tekee alallasi, alasi kielellä, ja toista harjoitus useammin kuin kerran.

**5.** Arvioi harkintaa tapauksella, älä itsevarmuutta kyselyllä.

## Älä lisää oppituntia, lisää vaihe työhön, jota jo arvioit

Instituution oletusliike on erillinen moduuli, yleensä lukukauden alussa, siitä, miten [[llm|suuret kielimallit]] toimivat ja miten kehotteita kirjoitetaan. [[ai-literacy|Tekoälylukutaidon]] synteesi esittää toisenlaisen järjestelyn: opiskelijat kehittävät hyödyllisempää lukutaitoa, kun he käyttävät, kyseenalaistavat, varmistavat, kritisoivat ja päättävät tekoälystä aidoissa kurssitehtävissä, toistuvasti. Liike kohti kriittistä arviointia näkyy selvimmin siellä, missä nämä kokemukset ovat kestäviä ja upotettuja eikä kertaalleen toimitettuja ([[ai-literacy-continuum-higher-education|Käytännöllinen viisivaiheinen jatkumo tekoälylukutaitoon korkeakoulutuksessa]]).

[[quantitative-research|Määrällinen]] näyttö osoittaa samaan suuntaan. [[liu-ai-literacy-interventions-meta-analysis-2026|Meta-analyysi 59 tekoälylukutaitointerventiosta]] löysi suurimmat vaikutukset integroiduista ja reflektiivisistä pedagogioista. Se varoittaa myös, että tietokeskeiset interventiot näyttävät suurempia *mitattuja* vaikutuksia kuin taitoihin, asenteisiin tai etiikkaan kohdistuvat. Pidä tämä mielessä, kun valitset, mitä mittaat.

Toinen syy rakentaa olemassa olevan työn päälle on työmäärä. Vuoden 2026 synteesi 72 empiirisestä tutkimuksesta [[generative-ai|generatiivisesta tekoälystä]] [[cs-education|tietojenkäsittelyopetuksessa]] toteaa korpuksen vahvimmaksi ja toistetuimmaksi tulokseksi, että tekoäly nostaa luotettavasti lyhyen aikavälin suorittamista ja vähentää tehtävään käytettyä aikaa, 36 tutkimuksessa. Nuo hyödyt ”eivät siirry itsenäiseen suoritukseen” 21 tutkimuksen mukaan. Opiskelijat saavat enemmän valmiiksi ymmärtäen vähemmän, ellei tuotoksen kriittinen käsittely ole rakenteellisesti pakollista ([[kumar-genai-computing-education-systematic-review-2026|Generatiivinen tekoäly tietojenkäsittelyopetuksessa: systemaattinen katsaus ja kehys vastuulliselle integroinnille]]).

Hyöty riippuu myös [[prior-knowledge|aikaisemmasta tietämyksestä]]. Hyvin valmistautuneet opiskelijat muuntavat tekoälyavun kestäväksi taidoksi. Huonommin valmistautuneet voivat käyttää sitä apukeinona, joka poistaa [[productive-failure|tuottavan epäonnistumisen]]. Katsauksen oletussuositus on porrastettu pääsy: ensin tekoälyvapaat perusteet, sitten ohjattu käyttö pakollisine selitystehtävineen, sitten reflektiivinen kritiikki. Tuo järjestys sopii olemassa olevaan kurssiin paljon helpommin kuin uusi yksikkö. [[learning-design|Oppimisen suunnittelu]] on paikka, jossa vaiheistus ratkaistaan, ja [[curriculum-design|opetussuunnitelman suunnittelu]] on saman ongelman ohjelmatason versio.

## Anna heidän sitoutua ennen kuin työkalu vastaa

Ajattele ensin, tekoäly toisena. Pyydä opiskelijoita muodostamaan alustava tulkinta, ratkaisu, argumentti, ennuste tai luonnos ennen kuin he konsultoivat mitään. Sen jälkeen he vertaavat ajatteluaan tuotokseen, nimeävät yhtäläisyydet ja erot, varmistavat väitteet ja päättävät, mitä ottavat käyttöön. Näin työkalu ei korvaa sitä kognitiivista työtä, jota tehtävä on olemassa kehittääkseen, ja juuri se huoli on [[cognitive-offloading|kognitiivisen siirtokuormituksen]] ja [[ai-misuse-learning-harm|tekoälyn väärinkäytön oppimishaitan]] takana: välitön suoritus voi parantua, kun itsenäinen oppiminen kärsii.

Se, mitä ilman tuota rakennetta tapahtuu, on hyvin dokumentoitua. Yanin ym. presage-process-product-tutkimus 38 kandidaatista löysi, että 76,32 % turvautui yhden vuoron kaavaan, kysy ja saa vastaus ja lopeta, ja 78,94 % integroi generatiivisen tekoälyn vain ennen aloittamista tai luonnostelun jälkeen. Jopa hallintaan suuntautuneet opiskelijat päätyivät pintaprosesseihin. Kirjoittajat kutsuvat tulosta tehokkuusparadoksiksi, jossa nopeus saavutetaan skeemoja rakentavan kognitiivisen työn kustannuksella, ja lainaavat opiskelijaa: ”se vauhti, jolla sen unohtaa, on myös hyvin nopea.” He sijoittavat syyn institutionaaliseen tyhjiöön, jossa opettajat kieltävät kopioimisen mutta opettavat harvoin tuottavaa käyttöä ([[yan-cognitive-outsourcing-genai-assessments-2026|Kognitiivisesta ulkoistamisesta uudelleenkohdentamiseen]]).

Prosessiarfaktien vaatiminen on halpa korjaus. Keskusteluhistoria, reflektiomuistiinpano, muutosloki: mikä tahansa näistä tekee työnkulusta näkyvän, antaa [[metacognition|metakognitiolle]] jotain, mihin tarttua, ja muuttaa [[self-regulated-learning|itsesäätelyn]] arvioitavaksi. Se antaa myös sen näytön, joka väärinkäyttökeskustelulta muuten puuttuisi.

## Anna pisteitä kritiikille

Opiskelijat voivat merkitä tekoälyn vastauksesta asiavirheet, perustelemattomat väitteet, harhan, puuttuvat näkökulmat, sopimattoman itsevarmuuden tai heikon alakohtaisen päättelyn. He voivat peilata sitä luettuihin teksteihin, empiiriseen näyttöön, ammattistandardeihin tai kurssin [[rubrics|arviointikriteeristöön]].

Kuvio, jonka ympärille tehtävä kannattaa rakentaa, on uskottava mutta epätäydellinen tuotos ja opiskelija kriitikon tai toimittajan tuolissa. Virheiden löytäminen on yksi luotettavimmista reiteistä kalibraatioon ja [[critical-thinking|korkeamman asteen ajatteluun]].

Kohtele sitä osaamisena, jota opetat, koska se ei tule ainetiedon mukana. Tietojenkäsittelyopetuksen synteesissä opiskelijat suoriutuivat merkittävästi *huonommin* tekoälyn tuottaman koodin korjaamisessa kuin perinteisissä ohjelmoinnin [[summative-assessment|koetehtävissä]]. Se on suoraa näyttöä siitä, että tuotoksen arviointi ja korjaaminen ei siirry automaattisesti yleisestä alakohtaisesta taidosta, ja että ilman opetusta opiskelijat palauttavat virheellistä työtä huomaamatta sitä. Katsaus nivoo tämän VIE-kehykseensä (Verification, Implementation, Equity) ja esittää, että kriittisen käsittelyn pitäisi olla arvosteltava, havaittava osa opiskelijatyötä, ja kutsuu sitä ”yhdeksi yhteiseksi mekanismiksi, joka yhdistää jokaisen korpuksen tehokkaan intervention”.

Käytännön versio: yksi [[rubrics|kriteeririvi]] virheelle, jonka odotit heidän löytävän, yksi korjaukselle, yksi perustelulle. Jos kritiikki ei kanna pisteitä, se saa kolme lausetta matkalla ulos ovesta.

## Tee siitä alakohtaista ja toista se

Yleiset säännöt kuten ”tarkista tekoälystä [[hallucination-risk|hallusinaatiot]]” ovat heikompia kuin sen näyttäminen, miltä epäluotettava tuotos näyttää sinun tieteenalallasi. Tekaistut viitteet historiassa. Virheelliset oletukset taloustieteessä. Harhaanjohtavat tulkinnat kokeellisesta näytöstä [[biology-education|biologiassa]]. Heikosti perustellut suunnittelupäätökset tekniikassa. Pinnalta sujuva mutta menetelmällisesti heikko kirjoittaminen psykologiassa.

Kirjoita tuo lista itse, omasta arvioinnistasi, ennen lukukauden alkua. Viisi esimerkkiä omalta alaltasi tekee enemmän työtä kuin yleinen tarkistuslista, ja ne toimivat samalla yllä olevan kritiikkitehtävän virhepankkina.

Toisto on toinen puoli. Yksi harjoitus kolmannella viikolla tuottaa opiskelijan, joka on tehnyt harjoituksen. Sama harjoitus kolmessa tehtävässä eri materiaalilla tuottaa tavan, ja ne tämän korpuksen tapaukset, jotka osoittavat [[discipline-specific-aied|alakohtaista]] integraatiota, ovat niitä, joissa käytäntö toistuu kurssin yli sen sijaan että se istuisi yhdessä istunnossa.

## Lainaa mallit, jotka alallasi jo on

Sinun ei tarvitse keksiä suunnittelua. Useita on dokumentoitu, ja jokainen on tarpeeksi pieni kopioitavaksi.

Taloustieteen opiskelijat ratkaisevat ongelman ensin, hankkivat generatiivisen tekoälyn vastauksen, vertaavat sitä päättelyynsä, kritisoivat tekoälyä, reflektoivat ja keskustelevat sitten vertaisten kanssa ([[beck-genai-literacy-economics-hands-on|Generatiivisen tekoälyn lukutaidon edistäminen taloustieteessä]]).

Psykologian opiskelijat arvioivat ChatGPT:n tuottaman tiedotteen kurssin kriteeristöä vastaan, tunnistavat heikkoudet ja korjaavat sen, mikä kehittää alakohtaista ja [[feedback-literacy|palautelukutaitoa]] samassa tehtävässä ([[richmond-nicholls-genai-psych-feedback-ai-literacies|Generatiivinen tekoäly psykologisen, palaute- ja tekoälylukutaidon edistäjänä]]).

Biologia integroi aktiviteetit alakohtaiseen oppimiseen sen sijaan että opettaisi erillisen teknisen aiheen ([[zha-ai-literacy-biology-case-study|Tekoälylukutaidon opetuksen integrointi biologian kurssille]]). Tietokanta- ja suunnittelukurssit käyttävät epäonnistumisanalyysia oppimisaktiviteettina, jossa opiskelijat analysoivat tekoälyn tuottamia virheitä ja iteroivat kehotteita ja ratkaisuja ([[pedagogy-ai-mistakes|Tekoälyn virheiden pedagogiikka]]). LearnAI-malli upottaa juuri oikeaan hetkeen ajoitetun tekoälyn yhteisluomisen tieteenalojen poikki yhden yleisen moduulin sijaan ([[learnai-just-in-time-ai-cocreation-university-2026|LearnAI: juuri oikeaan hetkeen ajoitettu tekoälyn yhteisluominen tieteenalojen yli]]).

Yksi varoitus tulee luvun kera. Uudelleensuunniteltu hiukkasfysiikan johdantokurssi salli generatiivisen tekoälyn eksplisiittisenä kumppanina tutkimuksen muotoisissa ongelmissa, ja avustamaton kirjallinen koe tuotti keskiarvon 20,6 pisteestä 80:stä, ja vain kaksi opiskelijaa ylsi 40:een ([[ai-particle-physics-education-redesign-2026|Tekoäly hiukkasfysiikan opetuksessa]]). Avustettu suoritus ja itsenäisesti palautettava tieto ovat erillisiä saavutuksia. Kirjoittajat esittävät tekoälylukutaidon opettamista, mukaan lukien varmistaminen ja tekoälyn kohteleminen [[teacher-role|opettajana]] eikä kopiokoneena, varhain ja omistetun avustamattoman harjoittelun rinnalla. [[physics-education|Fysiikan opetus]] sisältää täydemmän tapauksen.

On myös versio, jossa opiskelijat tekevät jotain todelliselle yleisölle. Burriss ym. antoivat 22 yhdennentoista luokan opiskelijan koostaa videomuotoisia palveluviestejä tekoälyn [[ethics|eettisistä]] kysymyksistä, joiden kanssa he elivät: koulujen valvonta, sähköiset ”kulkuluvat” ja algoritminen [[academic-integrity|plagiointisyytös]]. Yksikkö nojasi kriittiseen posthumanistiseen lukutaitoon ja [[multimodal|multimodaaliseen]] koostamiseen. Opiskelijat kuvasivat haitan nousevan sotkeutuneesta ihmisen ja koneen vastuusta eikä pahantahtoisesta työkalusta, käänsivät huijauskertomuksen aikuisten liialliseen luottamukseen virheelliseen tekoälyyn ja päättivät [[agency|toimijuuteen]] (”ratkaisu on ulottuvillamme”). Kirjoittajat asettavat [[storytelling-in-education|tarinankerronnan]] ja yhteistoiminnallisen tuottamisen [[critical-ai-literacy|kriittisen tekoälylukutaidon pedagogiikan]] keskiöön ja esittävät, että *tekoälystä* koostaminen todelliselle yleisölle kehittää kriittistä osaamista, jota osaamismittarit eivät näe ([[burriss-multimodal-composition-critical-ai-literacy-2026|”Young Scholar[s] on the Beat”]]). Tuo väite on argumentti yhdestä yksiköstä 22 opiskelijan kanssa, joten lue se suunnitteluideana eikä vaikutuskokona.

## Pidä se sosiaalisena siellä, missä se on halpaa

Yhteistyö on halvin tapa nostaa tekoälytehtävän kognitiivista vaativuutta. [[icap-framework|ICAP-kehys]] siirtää opiskelijoita passiivisesta altistumisesta kohti aktiivista, konstruktiivista ja vuorovaikutteista sitoutumista. Käytännössä: parit vertaavat kehotteita, ryhmät väittelevät siitä, onko vastaus luotettava, tiimit korjaavat tuotoksen yhdessä tai yksi opiskelija selittää toiselle, miksi ehdotus hylättiin.

Näyttö tukee kognitiivisesti [[active-learning|aktiivisia]] ja [[collaborative-learning|yhteistoiminnallisia]] suunnitteluja ([[hingle-collaborative-ai-literacy-2025|Systemaattinen katsaus yhteistoiminnallisista oppimisaktiviteeteista tekoälylukutaidon edistämiseksi]]). Hinta on keskustelurakenne, ei uusi arviointi.

## Arvioi harkintaa tehtävällä

Opiskelijat yliarvioivat kykynsä arvioida tekoälyä, ja [[self-report-measures|itseraportoitu]] itsevarmuuskysymys vahvistaa virheen sen paljastamisen sijaan. Tietopohja dokumentoi merkittävän ristiriidan itseraportoidun ja suoritukseen perustuvan tekoälylukutaidon välillä ja suosittaa suoritusarviointia ([[ai-literacy-assessment-misalignment|Tekoälylukutaidon arviointi: itsearvioinnin ja suorituksen ristiriita]]; [[jin-glat-genai-literacy-assessment|GLAT]]).

Itsevarmuuskysymyksen sijaan anna heille tekemistä: havaitse virhe, varmista lähde, paranna tuotosta, selitä rajoite, perustele, miksi tietty tekoälyn käyttö sopii tiettyyn tehtävään.

Skenaariot toimivat hyvin välineenä, ja ne on helppo kirjoittaa. [[reed-ai-literacy-ethical-judgment-scenarios-2026|Reed ym. (2026)]] antoivat kandidaateille vinjettejä: tekoälyn käyttö oman luonnoksen kieliopin parantamiseen, hakutermien tuottaminen ennen kuin lukeminen tehdään itse, tekoälyn tuottaman reflektiopäiväkirjan palauttaminen ilman omaa panosta, tuotetun tehtävän minimaalinen muokkaaminen. Opiskelijat olivat yksimielisiä selvistä tapauksista ja erkanivat eniten siellä, missä työkalu teki osan älyllisestä työstä. Juuri tuo ero on se raja, johon linjauksesi hiljaisesti nojaa, joten vinjettien ajaminen kertoo, missä kurssisi tarvitsee sanoa jotain eksplisiittistä. Se mittaa myös harkintaa tapauksesta eikä pätevyyttä abstraktisti.

## Päätä, mitä kurssi ei voi korjata

Muutama raja kannattaa sanoa ennen kuin joku muu nostaa ne esiin.

[[prompt-engineering|Kehotteiden suunnittelu]] ei ole tekoälylukutaitoa. Opiskelijoista voi tulla teknisesti päteviä ja silti huonoja tuotoksen arvioijia, ja jotkut tekoälylukutaidon taitosuuntautuneet ulottuvuudet ovat positiivisesti yhteydessä raportoituun tekoälyriippuvuuteen. Operatiivinen koulutus ilman [[regulation|itsesäätelyä]], akateemista itseluottamusta ja [[self-regulated-learning|metakognitiivista tukea]] voi lisätä nojautumista sen vähentämisen sijaan.

Vuorovaikutus on taito, jota työkalu ei tarjoa. Brunnströmin ja Palmqvistin kahdeksan kierroksen esittely ”naiivista opiskelijasta”, joka käytti [[conversational-ai|keskustelubottia]] kotona tehtävässä kokeessa, löysi oletustuotoksen olevan ”hiottu mutta pedagogisesti ohut” ja että käyttökelpoiseen oppimissilmukkaan päästiin vasta kahdeksan oppijan interventiokierroksen jälkeen (”yksinkertaista”, ”tämä on ylivoimaista, voitko tiivistää?”). He nimeävät kyvyn tekoälyvuorovaikutuksen lukutaidoksi, millä he tarkoittavat kykyä ohjata, arvioida ja oppia iteratiivisesta vuorovaikutuksesta. Heidän yhdenvertaisuuspäätelmänsä on terävä: koska ohjaamaton käyttö asettaa osaamisvaatimuksen, joka jakautuu epätasaisesti, generatiivinen tekoäly ”voi olla hyödyllisin jo ennestään etuoikeutetuille opiskelijoille” ([[brunnstrom-ai-interaction-literacy-srl-2026|Tekoälyvuorovaikutuksen lukutaito]]; [[how-ai-impacts-students|Miten tekoäly vaikuttaa opiskelijoihin?]]). Vuorovaikutuksen opettaminen on yhtä lailla yhdenvertaisuustoimenpide kuin [[pedagogy|pedagoginen]] valinta.

Parempi kehotteiden kirjoittaminen ei korjaa mallia. Kontekstuaalista mielistelyä koskevassa tutkimuksessa tekoälylukutaidon ja kehotteiden opetus vähensi käyttäjien virheiden suoraa heijastamista ilman, että se täysin esti noiden virheiden leviämisen myöhempiin neuvoihin ([[contextual-sycophancy-ai-literacy|Kontekstuaalisen mielistelyn piilotettu hinta]]; [[ai-sycophancy|Tekoälyn mielistely]]). Opiskelijoiden pitää tietää, että opetus muuttaa sitä, mitä he saavat, ei sitä, mitä järjestelmä on.

[[equity-in-ai-education|Yhdenvertaisuus]] kulkee kaiken läpi. Opiskelijat saapuvat erilaisella pääsyllä maksullisiin työkaluihin, erilaisella kehotekokemuksella, erilaisilla kielitaustoilla ja erilaisella digitaalisella itseluottamuksella. Vaativan käytön vaatiminen ilman yhdenvertaista pääsyä ja perustukea muuttaa aikaisemman altistumisen akateemiseksi eduksi, ja pääsy, taidot ja tulokset ovat [[digital-divide|digitaalisen kuilun]] erillisiä ulottuvuuksia. Ennen kuin suunnittelet tehtävän, joka vaatii maksullisen työkalun, tarkista, kenellä salissa sellainen oikeasti on.

## Mitä opettajat tekevät tässä väärin

Tekoälylukutaito tarkoittaa kehotteiden opettamista. Kehotteet ovat näkyvä osa. Opiskelijoista voi tulla teknisesti päteviä näiden työkalujen kanssa ja silti huonoja arvioimaan sitä, mitä niistä tulee ulos, ja yllä oleva riippuvuushavainto osoittaa samaan suuntaan.

Yksi istunto riittää. Istunto voi esitellä sanaston. Näyttö toistuvasta harjoittelusta todellisella kurssimateriaalilla on vahvempaa, ja 59 intervention [[meta-analysis-systematic-review|meta-analyysi]] löysi suurimmat vaikutukset siellä, missä työ oli integroitua ja reflektiivistä.

Näitä työkaluja päivittäin käyttävät opiskelijat osaavat jo arvioida tuotosta. Yan ym. löysivät 76,32 % 38 kandidaatista yhden vuoron kaavassa, ja tietojenkäsittelyn synteesi löysi opiskelijoiden suoriutuvan merkittävästi huonommin tekoälyn tuottaman koodin korjaamisessa kuin tavallisissa ohjelmoinnin koetehtävissä. Käyttöliittymän tuttuus ei ole kalibraatiota.

Aktiviteetin täytyy käsitellä työkalua. Vahvemmat suunnitelmat käsittelevät tieteenalaa työkalu sen sisällä. Taloustieteen opiskelijat kritisoivat tekoälyn ratkaisua, psykologian opiskelijat korjaavat tuotettua tiedotetta: tutkimuksen kohde pysyy oppiaineena.

Kriittinen arviointi siirtyy ainetiedosta. Ei siirry, ja siksi tietojenkäsittelyn tulos on tärkeä. Opiskelija, joka osaa kirjoittaa oikeaa koodia, ei automaattisesti osaa diagnosoida väärää koodia, jonka joku muu kirjoitti, ja sama kuilu näkyy proosassa.

Itsevarmuus on käyttökelpoinen sijaisindikaattori. Itseraportointi ja suoritus erkanevat tässä kirjallisuudessa, ja ero on riittävän systemaattinen, että näyttö suosittaa suoritusmittareita. Pyydä näyttö.

## Mitä sinulle vastataan

**”Sisältöpainotteisessa opetussuunnitelmassa ei ole tilaa.”** Älä sitten lisää sisältöä. Kiinnitä yksi kritiikkivaihe olemassa olevaan tehtävään ja laske se kerran. Yllä olevat taloustieteen ja psykologian suunnitelmat ottavat tehtävän, joka opiskelijoilla jo oli, ja muuttavat sen, mitä he tekevät tekoälyn tuotoksella.

**”Opiskelijani osaavat jo käyttää ChatGPT:tä.”** He osaavat käyttöliittymän. 76,32 %:n yhden vuoron luku on se, miltä sujuvuus näyttää ilman opetusta, ja se on se kaava, jonka kurssisi on tarkoitus keskeyttää.

**”Tekoälyn käytön opettaminen vain lisää käyttöä.”** Voi lisätä, ja tuon riskin rehellinen versio on kirjallisuudessa: taitosuuntautunut koulutus ilman metakognitiivista tukea on yhteydessä suurempaan raportoituun riippuvuuteen. Se on argumentti koulutuksen yhdistämiseksi reflektioon ja avustamattomaan harjoitteluun, ja sitä varten porrastettu pääsy on.

**”Reflektio ja kritiikki ovat liian subjektiivisia arvioitaviksi.”** Ne ovat subjektiivisia, kun kriteeristö sanoo ”harkittu”. Niistä tulee arvioitavia, kun nimeät löydettävän virheen, korjauksen ja perustelun, ja se on sama liike kuin missä tahansa muussa kriteeririvissä.

**”Opiskelijamme ovat heikosti valmistautuneita, joten tekoäly levenee kuilua.”** Näyttö tukee huolta. Aikaisempi tietämys määrää, muuttuuko tekoälyapu taidoksi, ja vuorovaikutustutkimus päättelee, että työkalut voivat suosia jo ennestään etuoikeutettuja opiskelijoita. Porrastettu pääsy, tekoälyvapaat perusteet ja opetettu vuorovaikutus ovat ne vastaukset, joita korpus tarjoaa, ja jokainen niistä on asia, jonka voi laittaa pystyyn tällä lukukaudella.

**”Tämä on kirjaston tai kirjoituskeskuksen työtä.”** Ne palvelut voivat opettaa yleistä arviointia. Vain sinun kurssisi voi opettaa, miltä heikko argumentti näyttää sinun tieteenalallasi, ja se on se versio, jonka opiskelijat kantavat tehtäviisi.

## Mitä tehdä tällä viikolla

**1.** Valitse yksi tehtävä, jota jo opetat, ja lisää ensin sitoutumisen vaihe: jäsennys, ennuste tai luonnos ennen kuin mikään työkalu avautuu.

**2.** Kirjoita ylös kolme virhettä, joita tekoäly tekee useimmin alallasi, omista arvioinneistasi otetuin esimerkein.

**3.** Muunna yksi niistä kritiikkitehtäväksi kolmella kriteeririvillä: löydä se, korjaa se, perustele korjaus.

**4.** Korvaa seuraavan kyselysi tai loppulippusi yksi itsevarmuuskysymys kahden lauseen skenaariolla ja kysy, mitä opiskelija tekisi.

**5.** Päätä ja ilmoita kurssisi pääsysääntö, mukaan lukien mitkä työkalut ovat sallittuja ja vaatiiko jokin maksullisen tilin.

## Minne seuraavaksi

[[ai-literacy-evidence|Mitä näyttöä tekoälylukutaitointerventioista korkeakoulutuksessa on?]] on rehellinen arvio siitä, miten vahva tämä pohja on ja missä se ohenee. [[how-ai-impacts-students|Miten tekoäly vaikuttaa opiskelijoihin]] kattaa opiskelijan näkökulman, [[verify-ai-output|tekoälyn tuotoksen varmistaminen]] kattaa sen varmistustavan, jonka opiskelijat tarvitsevat, ja [[ai-literacy-assessment-misalignment|tekoälylukutaidon arvioinnin ristiriita]] on paikka, johon mennä, jos rakennat mittaria etkä oppituntia. [[cognitive-offloading|Kognitiivinen siirtokuormitus]] selittää sen mekanismin, joka on ensin sitoutumisen säännön taustalla.
