---
title: "eLearning-kehotekirjasto ja ActionMap Prompt Studio"
created: "2026-11-23T09:12:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Sunil Iyerin kaksi opetussuunnittelun varastoa: 22 kopioitavan tekoälykehotteen kirjasto, jossa jokainen kehote on merkitty sillä oppimisteorialla, jota se soveltaa, sekä ActionMap Prompt Studio, vain selaimessa toimiva rakentaja, joka muuntaa suoritustavoitteen ja SOP:n JSON-kehotteeksi ja renderöi mallin vastauksen kiinteään saavutettavaan kehykseen."
url: https://github.com/linuxsunil/elearning-prompt-library
source_code: https://github.com/linuxsunil/elearning-prompt-library
author: "Sunil Iyer"
author_url: https://github.com/linuxsunil
resource_type: [prompt or gem library, application]
access: [free]
license: "MIT"
last_verified: "2026-11-23"
foundations: [ai-literacy, learning-design]
pedagogy: [learning-theories]
technology: [generative-ai, prompt-engineering]
audience: [instructional designers, educational technology developers, curriculum designers]
connected_resources: []
translation_of: resources/elearning-prompt-library
source_updated: "2026-11-28T17:58:00-05:00"
translation_note: "Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja."
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]

---


*Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja.*

**eLearning-kehotekirjasto** on Sunil Iyerin GitHub-varasto, joka kokoaa [[prompt-engineering|tekoälykehotetta]], jotka on kirjoitettu opetussuunnittelijoille, eLearning-kehittäjille ja L&D-projektipäälliköille. Kaksikymmentäkaksi kehotetiedostoa on seitsemässä kategoriakansiossa — [[learning-design|opetussuunnittelu]], sisällöntuotanto, Articulate Storyline ja Rise, arviointi, projektinhallinta, laadunvarmistus ja tarkastus sekä tekoälymedia. Jokainen tiedosto on kopioi-liitä-lohko, jossa on hakasulkeisiin merkityt paikkamerkit, ja jokainen nimeää soveltamansa [[learning-theories|oppimisteorian]]; oheinen viiteasiakirja luettelee kuusikymmentä teoriaa kuudessa perheessä. Tekijän näkemys on, että yleisluontoiset kehotteet tuottavat sisältöä, joka näyttää opetukselliselta olematta kuitenkaan juurtunut siihen, miten ihmiset oppivat, ja että jokaisen kehotteen merkitseminen nimetyllä teorialla on se, mikä tekee joukosta käyttökelpoisen.

**ActionMap Prompt Studio** on saman tekijän vain selaimessa toimiva kumppani osoitteessa [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio). Se ottaa suoritustavoitteen ja lähdemenettelyn, valitsee ensisijaisen ja toissijaisen teorian samasta kuudenkymmenen teorian joukosta ja kokoaa pääkehoteen, jonka tuotos on rajattu JSONiin. Kehote kopioidaan käsin Geminiin, Claudeen tai [[generative-ai|ChatGPT:hen]]; vastaus liitetään takaisin; ja kiinteä kurssikehys renderöi sen yhdeksi itsenäiseksi `.html`-tiedostoksi. Mikään ei pyöri palvelimella, eikä API-avainta tarvita.

## Mitä sillä voi tehdä

Kirjasto on järjestetty tuotantotehtävän eikä työkalun mukaan. Sen opetussuunnittelukehotteet kattavat aukkoanalyysin suhteessa [[bloom-taxonomy|Bloomin taksonomiaan]], kognitiivisen kuorman tarkastuksen, asiantuntijamuistiinpanojen (SME) muuntamisen tuntisuunnitelmaksi, teorian valinnan, Gagnén yhdeksän tapahtuman moduulin suunnittelun, toimintakartoituksen ja UDL-saavutettavuustarkastuksen. Sisältökehotteet rakentavat storyboard-runkoja, kerrontakäsikirjoituksia ja ARCS-motivaatiokatsauksen. Storyline- ja Rise-kehotteet käsittelevät laukaisinlogiikkaa, Rise-lohkojen järjestystä ja HTML5-vuorovaikutusmäärittelyjä; arviointikehotteet kattavat haarautuvat skenaariot, kysymyspankit ja Kirkpatrick-arvioinnin suunnittelun; ja kaksi projektinhallinta- ja kaksi laadunvarmistuskehottetta täydentävät joukon.

Kehotteet ovat työkaluriippumattomia — README:n mukaan ne toimivat Claudessa, ChatGPT:ssä tai Geminissä — ja osallistumisopas pyytää jokaiselta tekijältä kolmesta viiteen lyhyttä ”Huomiota”, joissa on iterointivinkkejä.

Studio muuntaa saman teoriakokoelman kolmivaiheiseksi tuotantopoluksi. Syötät tavoitteen ja SOP:n; päätösmoottori valitsee teoriat ja upottaa kehotteeseen uudistetun Bloomin taksonomian verbisäännöt ja 8. luokan luettavuuskaton; kopioit kehotteen malliin ja liität JSONin takaisin. Kehys tarjoaa sitten asettelun, joten malli, joka kirjoittaa huonoa merkintäkieltä, ei voi rikkoa sivua.

Sen varastoon kuuluu kaksi vientiä yhdestä lähdeasiakirjasta, tietojenkalasteluun vastaamisen SOP:sta: passiivinen opintosivu, jossa on käännettävät kortit ja Oikein/Väärin-arvostelu, sekä toimintakartoitettu simulaatio, joka avautuu väärennetystä johtajan sähköpostista ja raportoi seuraukset aikajanalla. Tämä pari on selkein osoitus tekijän väitteestä, ja se on tekijän oma vertailu eikä riippumaton testi.

Tuotos on yksi HTML-tiedosto, joka README:n mukaan sopii verkkopalvelimelle, Rise 360 -upotukseen tai SCORM-paketointiin.

## Kenelle se on tarkoitettu

Opetussuunnittelijoille ja koulutusteknologian kehittäjille, jotka haluavat teorialla merkityn lähtökohdan tyhjän kehotelaatikon sijaan, sekä L&D-tiimeille, jotka rakentavat Articulate Rise- tai Storyline-kursseja. Se sopii henkilölle, joka jo tietää, mikä teoria sopii projektiin, ja haluaa kehotteen runkorakenteen. Se on ammattituotantoon tarkoitettu kokonaisuus, joka suuntautuu aikuisten ja [[professional-training|työpaikalla tapahtuvaan oppimiseen]], ei oppilaille tarkoitettu luokkahuonetyökalu.

Studio sopii samalle henkilölle myöhemmässä vaiheessa, kun tuotos on skenaario eikä asiakirja. Se vaatii lähdemenettelyn, joten se on työpaikka- tai vaatimustenmukaisuustyökalu ennen kuin se on opetustyökalu.

## Huomioita ja varauksia

- **Lukumäärät ovat ristiriidassa.** Kirjaston README-tunnus ja sen kategoriataulukko sanovat molemmat 23 kehotetta; varastossa on 22 Markdown-kehotetiedostoa, ja sen oma hakemistotaulukko päättyy 22:een.
- **Teoriamerkintä on tekijän oma kartoitus.** Mikään ei vahvista, että kehote soveltaa nimeämäänsä teoriaa. ”Näyttöön perustuva” ja ”tuotantovalmiiksi” ovat tekijän väitteitä, ja jokainen tuotos tarvitsee vielä asiantuntijatarkastuksen ennen kuin se menee kurssille. Studion kuudenkymmenen teorian kirjasto on sama vahvistamaton kartoitus.
- **Saavutettavuus on väite, ei tarkastus.** Studion kehyksen sanotaan olevan lukittu ja WCAG 2.1 AA -yhteensopiva, eikä kolmannen osapuolen tarkastusta raportoida. Pidä sitä parempana lähtökohtana kuin mallin kirjoittamaa sivua, ei vaatimustenmukaisuustodistuksena.
- **Demon vertailu on tekijän oma.** Kaksi vientiä yhdestä SOP:sta näyttävät passiivisen sivun toimintakartoitettua simulaatiota vasten; sitä, opettaako jälkimmäinen enemmän, ei mitata.
- **Lisenssit eroavat toisistaan.** Kehotekirjasto on MIT-lisensoitu, vapaasti kopioitavissa ja muokattavissa nimeämällä alkuperä. Studion varasto ei ilmoita lisenssiä, joten sen koodi on luettavissa mutta ei uudelleenkäyttöön lisensoitu.
- **Hyvin nuori ja tarkastamaton.** Kirjastolla on yksi osallistuja ja kaksi tähteä, ja se luotiin 15. marraskuuta 2026; studio luotiin 26. marraskuuta 2026 kahdeksalla commitilla ja kahdella tähdellä. Kummastakaan ei ole julkaistu versioita. Käyttöönoton lukumäärät ovat luettuina 28. marraskuuta 2026.
- **Malliriippuvainen.** Studion tuotoksen laatu nojaa siihen JSONiin, jonka malli palauttaa; virheellinen vastaus ja sopimaton teoriavalinta päätyvät molemmat kehykseen muuttumattomina.
