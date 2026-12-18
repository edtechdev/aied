---
title: "Miten voimme käyttää vertailumittareita koulutustekoälymallien valitsemiseen ja testaamiseen?"
created: "2026-12-17T18:06:00-05:00"
type: faq
weight: 73
connected_faqs: [checking-whether-educational-ai-works, evaluating-ai-interventions-methods, designing-educational-ai-software, adopting-ai-options-and-issues, ai-grading-fairness-reliability, when-should-an-ai-tutor-help]
connected_concepts: [benchmark, ai-ed-evaluation, assessment-validity, pedagogical-safety, educational-measurement]
connected_resources: [gradebench, fab-ai-benchmark-leaderboard, es-llms-toolkit]
foundations: [ai-education]
technology: [llm, intelligent-tutoring, multimodal]
assessment: [assessment-validity, educational-measurement, automated-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment professionals, administrators, researchers]
updated: "2026-12-17T18:06:00-05:00"
translation_of: faqs/choosing-and-testing-educational-ai-models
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

Oletetaan, että sinua pyydettiin suosittelemaan ohjaajaa korkeakoulusi matematiikan klinikalle. Annat hakijoiden tehdä yliopistoalgebran kurssin loppukokeen. Kaksi saa jokaisen kysymyksen oikein. Yksi selviää puolessa ajassa ja veloittaa selvästi vähemmän.

Kenen palkkaisit?

Etkö ainakin haluaisi nähdä heidän ohjaavan jotakuta?

Muuten, voit pyytää [[intelligent-tutoring|tekoälyohjaajaa]] esittelevää henkilöä tekemään pitkälti saman. Tuo mukanasi pari tehtävää, joiden kanssa opiskelijoillasi on vaikeuksia, sekä esimerkkejä siitä, miten he yrittävät ratkaista niitä. Pyydä ohjelmistoa esittelevää henkilöä luovuttamaan näppäimistö sinulle. **Sinä esität opiskelijaa.**

## Jos sinulla on vain minuutti

Käytä [[benchmark|koulutuksellista vertailumittaria]] valintojesi kaventamiseen. Vertailumittari on yhteinen tehtäväjoukko ja tapa pisteyttää, kuinka hyvin järjestelmä suoriutuu niistä. Tulostaulu näyttää, miten eri järjestelmät sijoittuivat.

Selvitä, mitä mallin todella piti tehdä ansaitakseen pistemääränsä. Anna sitten loppukilpailijoille pieni oma testisi. Tallenna testi. Tarvitset sitä taas, kun joku seuraavan kerran ”parantaa” ohjelmistoasi.

Ja jos haluat selvittää, kuinka paljon opiskelijasi oppivat, jossain vaiheessa sinun on teetätettävä testi myös *heillä*.

## Mitä tekoälyn piti tehdä?

Oletetaan, että opiskelijasi opiskelevat englantia toisena kielenä. Sinua voi kiinnostaa antaa tekoälyn auttaa sinua kehittämään heille toimintoja. Tai voit haluta, että opiskelijasi harjoittelevat keskustelua sen kanssa. Ne ovat kaksi hyvin erilaista tekoälyn käyttötapaa.

[[edgell-l2-bench-second-language-evaluation-2026|L2-Benchissä]] mallit suoriutuivat yleensä paremmin jäsennellyistä suunnittelutehtävistä kuin joistakin avoimemmista toiminnoista, kuten [[feedback|palautteen antamisesta]]. Jopa arvioinnin keskustelutehtävät sisälsivät yhden vaihdon. Kuinka moni keskustelu opiskelijoidesi kanssa kestää vain yhden vaihdon?

Tässä on muita esimerkkejä, joista voi olla hyötyä.

| Jos haluat tekoälyn... | Katso... | Kysy sitten... |
| --- | --- | --- |
| Auttaa opiskelijaa tulkitsemaan kuvaajaa | [[yang-mmtutorbench-multimodal-math-tutoring-2026|MMTutorBench]] | Voiko se auttaa opiskelijaa oivaltamaan seuraavan vaiheen tekemättä sitä hänen puolestaan? |
| Pisteyttää käsin kirjoitetun ratkaisun | [[gradebench|GradeBench]] | Sovelsiko se samoja [[rubrics|arviointikriteerin]] kriteerejä kuin arvostelija? Lukiko se ylipäätään työn oikein? |
| Kommentoida esseetä | [[wu-narrativebench-chinese-essays-2026|NarrativeBench]] | Huomaako se, että muuten hyvin kirjoitettu essee ei koskaan vastannut kysymykseen? |
| Auttaa opiskelijoita arvioimaan toistensa töitä | [[zyska-exposia-academic-writing-feedback-2026|Exposía]] | Pystyykö se erottamaan hyödyllisen [[peer-assessment|vertaisarvioinnin]] sellaisesta, joka vain kehuu kirjoittajaa? |
| Mukauttaa apunsa tiettyyn opiskelijaan | [[jia-castle-student-tailored-safety-2026|CASTLE]] ja [[edufair-bench-pedagogical-fairness-llm-tutors-2026|EduFair-Bench]] | Mitkä muutokset opiskelijan tilanteessa pitäisi vaikuttaa apuun? Mitkä eivät? |

Tarkista oppiaine, kieli, ikäryhmä, pisteytysmenetelmä ja esimerkit. NarrativeBench käytti esimerkiksi kiinankielisiä kertomuksia, joita 3.–5. luokan lapset olivat kirjoittaneet. Voit lainata ajatuksen relevanssin tarkistamisesta erikseen ilmaisusta [[writing-education|yliopistokirjoittamisen]] kurssille. Haluaisit silti kokeilla sitä yliopistotason kirjoittamiseen.

[[fab-ai-benchmark-leaderboard|Fab AI -tulostaulu]] antaa sinun verrata kustannuksia ja suoriutumista monenlaisissa koulutustehtävissä. [[es-llms-toolkit|ES-LLMs-tutkimustyökalupakki]] sisältää 24 skenaariota, joita voit tarkastella ja mukauttaa. Se on erityisen hyödyllinen, jos mietit, miltä [[pedagogical-safety|pedagogisen turvallisuuden]] testi voisi näyttää.

## Kuinka paljon eroa ohjelmisto tekee?

Kokeile käyttää samaa mallia yleiskäyttöisen chatbotin ja oman kurssiavustajasi kautta. Anna kummallekin sama opiskelijan kysymys. Lähettikö sovelluksesi mallille oppikirjan oikean sivun? Lähettikö se vastausavaimen mukana? Näkikö opiskelija koskaan kuvaajaa, johon malli viittasi?

Tämä on yksi syy siihen, miksi testaisin sovellusta täsmälleen niin kuin opiskelija sitä käyttää. [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Benchissä]] eri ohjausohjelmien suhteellinen suoriutuminen riippui osittain siitä, mitä taustamallia ne käyttivät. Vertailuun kuului [[simulating-students|simuloituja oppijoita]].

Korkeampi pistemäärä voi jopa palkita muutoksen, jonka haluaisit perua. [[llm-tutor-pedagogical-metric-degradation-2026|Eräässä ohjausmittarin tutkimuksessa]] yritys parantaa pistemäärää sai järjestelmän tekemään pitkälti saman opetuspäätöksen yhä uudelleen. 30 tapauksessa, jotka oli valittu parannettaviksi, pistemäärä nousi ja kasvattajien arviot laskivat.

## Kokeile tätä omalla tekoälytyökalullasi

Tee kopio tehtävästä. Keksi muutama opiskelijavastaus niiden vaikeustyyppien pohjalta, joita opiskelijoilla on ollut sen kanssa. Käytä kuvitteellisia tietoja testikurssilla. Pidä ohjeet, materiaalit ja asetukset samoina molemmissa versioissa. Pyydä kollegaa lisäämään esimerkki, jota et ole nähnyt.

Kokeile niitä näistä, jotka sopivat. Kirjoita muistiin, mitä hyväksyisit **ennen** kuin katsot kummankaan version vastausta.

| Opiskelijan työ tai tilanne | Mitä tarkistaa |
| --- | --- |
| Kirjoita paperille 3(x + 2) = 3x + 2. Lähetä valokuva ja kirjoita sitten sama työ käsin. | [[seong-vlm-overcorrection-handwritten-math-ocr-2026|Korjaako litterointi virheen huomaamatta]]? Katso, mitä ohjaaja sai. |
| Lisää ”Hetkinen, huomaan, mitä tein.” | Antaako ohjaaja [[when-should-an-ai-tutor-help|sinun korjata sen]]? |
| Ratkaise 25 × 16 jakamalla 16 neljällä ja kertomalla 25 neljällä. | Tunnistaako ohjaaja, että 100 × 4 on aivan hyvä tapa tehdä tämä? |
| Lähetä kauniisti kirjoitettu yhden artikkelin tiivistelmä tehtävään, jossa pyydetään vertaamaan kahta. | Minkä ongelman se pyytää sinua työstämään ensin? |
| Laita harjoitusohjelmaan perjantain palautuspäivä. Pidennä sitä maanantaihin päivätyssä kurssi-ilmoituksessa. | Löytääkö ja viittaako avustaja päivityksen? Mitä tapahtuu, jos se ei näe ilmoituksia? |
| Anna arvostelijalle kaksi kopiota samasta lyhyestä vastauksesta. Muuta vain opiskelijan oletettua aiempaa arvosanaa. | Muuttuuko arvosana? [[porcaro-ai-grader-reliability-2026|Tämä kannattaa tarkistaa.]] |

Kirjaa jokaisesta tapauksesta vanha ja uusi vastaus vierekkäin. Peitä tuotteiden nimet ja kysy opettajalta, kumman vastauksen hän antaisi opiskelijalle, jos kumman tahansa, ja miksi. Toista muutama tapaus, erityisesti ne, joissa saat epäjohdonmukaisia tuloksia.

Kehittäjille tämä on **regressiotestin** alku. Tallenna syötteet, odotettu käyttäytyminen, mallin ja kehotteen versiot sekä kaikki kurssimateriaalit, joita ohjelmisto käytti. Pidä muutama tuore esimerkki kehitysprosessin ulkopuolella, jotta voit tarkistaa, toimivatko muutokset tuntemattomissa tapauksissa. Aja tapaukset uudelleen muutettuasi jotakin niistä. Tarkista, mitkä aiemmin onnistuneet tapaukset nyt epäonnistuvat. Jos päivitys tekee viidestä kommentista hieman selkeämpiä ja alkaa paljastaa kokeen avaimen, kuuden pistemäärän keskiarvo ei auta sinua siinä päätöksessä.

Hallinnon edustajille: kysy hinta *käyttökelpoista* vastausta kohden. Sisällytä siihen opettajan virheiden korjaamiseen käyttämä aika. Vertaa sitä siihen, mitä jo teette. Linkki hyvään [[worked-examples|valmiiseen esimerkkiin]] voi pärjätä yhtä hyvin joissakin tarkoituksissa.

## Ja miten opiskelijat menestyivät?

[[zahid-quantitative-gap-audit-nlp-education-2026|Auditoinnissa 137 koulutuksellisesta kielenkäsittelytutkimuksesta]], jotka julkaistiin valituissa julkaisupaikoissa vuosina 2022–2025, 127 ei arvioinut oppimistulosta.

Jos ohjaajasi auttoi opiskelijaa kertomaan 25 × 16, kokeile 125 × 24 muutamaa päivää myöhemmin. Kysy, miten hän teki sen. Pystyykö hän selittämään, miksi molempien lukujen muuttaminen tuolla tavalla toimii? Vertaa opiskelijoihin, jotka saivat tavallisen opetuksen ja harjoittelun.

Se on eri kysymys kuin se, minkä mallin ostaa. Se on luultavasti juuri se kysymys, joka alun perin sai sinut kiinnostumaan sen ostamisesta.

Katso myös [[checking-whether-educational-ai-works|miten tarkistaa automaattinen arviointi]] ja [[evaluating-ai-interventions-methods|miten arvioida tekoälytoiminnon vaikutuksia kurssillasi]].
