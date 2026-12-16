---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-04T10:43:15-05:00"
translation_of: resources/skillnet
source_updated: "2026-12-04T10:43:15-05:00"
translation_note: "Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja."
type: resource
summary: "Itsenäisesti ylläpidettävä avoimen lähdekoodin kurssinrakentaja, joka muuttaa aiheen tai ladatut asiakirjat tunneiksi, harjoituksiksi, lähteisiin nojaavaksi ohjaajaksi ja OpenUI:lla lennossa tuotetuiksi käyttöliittymiksi."
url: https://skillnet.es/
source_code: https://github.com/ANFAIA/SkillNet
author: "ANFAIA"
author_url: https://skillnet.es/
resource_type: [custom app builder, application, ai tutor, developer tool]
access: [free]
license: "Apache-2.0"
last_verified: "2026-12-04"
technology: [adaptive-learning, generative-ai, personalized-learning, open-source]
level: [higher ed, adult learning]
audience: [instructors, learners, educational technology developers]
confidence: high
connected_concepts: [adaptive-learning, generative-ai, personalized-learning, open-source]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja.*

**SkillNet** on ANFAIA-hankkeen mukautuva kurssijärjestelmä, joka on [[open-source|avointa lähdekoodia]], julkaistaan Apache 2.0 -lisenssillä ja ajetaan omalla infrastruktuurilla Dockerissa. Annat sille aiheen tai lataat PDF-, DOCX-, Markdown- tai TXT-materiaalia; se rakentaa kurssin, jossa on tunteja ja harjoituksia, miehittää sen ohjaajalla, joka hakee ilmoittautuneet lähteet ja palauttaa alkuperän, ja kirjaa ilmoittautumiset, yritykset ja hallinnan. Sivusto merkitsee julkaisun kehitteillä olevaksi.

## Mitä sillä voi tehdä

Erottava osa on käyttöliittymä. SkillNet koostaa jokaisen oppimiskokemuksen [OpenUI](https://github.com/thesysdev/openui) -työkalulla, generatiivisen käyttöliittymän kehyksellä, jonka OpenUI Lang on tiivis ja virtausta ensisijaisesti tukeva muoto mallin tuottamalle käyttöliittymämerkinnälle; komponenttikirjasto muunnetaan kehotteen ohjeiksi ja renderöijä piirtää tuloksen tokenien saapuessa. SkillNet kiinnittää todelliset paketit, `@openuidev/react-lang@0.2.9` ja `@openuidev/lang-core@0.2.10`, tarkkoihin versioihin, tuottaa kehotteen omasta käyttöliittymäkomponenttien luettelostaan rakennusvaiheessa ja renderöi palautetun murteen komponenteille, jotka se rekisteröi itse. Sen mukautusdokumentti pitää reaktiivisen kerroksen pois päältä: ei työkaluntarjoajaa, ei toimintoja, ei mallille takaisin virtaavia tilapäivityksiä, joten käyttöliittymät vaihtelevat oppijakohtaisesti mutta eivät keskustele keskenään. Oppimiskomponentit tulevat Didactin kiinnitetystä osajoukosta, opetusta varten rakennetusta React-komponenttikirjastosta. Kun tarjoajat on määritetty, se tuottaa myös podcasteja, infografiikoita, diaesityksiä ja kerrottuja videoita, ja REST-rajapinta sekä valinnaiset A2A- ja MCP-sovittimet antavat muiden työkalujen ohjata sitä.

## Kenelle se on

[[adaptive-learning|Mukautuvan oppimisen]] tiimeille, jotka haluavat tarkastella ja ylläpitää koko pinon sen sijaan että kutsuisivat rajapintaa; opettajille ja kurssisuunnittelijoille, jotka lataavat mieluummin omat materiaalinsa kuin aloittavat tyhjästä mallista; ja kehittäjille, joita kiinnostaa [[generative-ai|generatiivinen käyttöliittymä]] toimivana mallina, sillä tämä on julkaistu oppimistuote, joka renderöi mallin tuottamia käyttöliittymiä eikä mallin tuottamaa tekstiä. Se sopii myös organisaation perehdytykseen, jonka sivusto luettelee luokkahuoneiden ja itsenäisen opiskelun rinnalle.

## Huomioita ja varauksia

Itse ylläpitäminen on käyttömalli: ohjelmisto on ilmainen, mutta mallin päättely on sinun maksettavasi, OpenAI-yhteensopivan tarjoajan tai paikallisen mallin kautta. OpenUI on 0.2.x-rajapinnassa, jonka sen omat integraattorit odottavat rikkoutuvan, minkä vuoksi SkillNet kiinnittää tarkat versiot ja pitää ajautumistestin. Reaktiivisen kerroksen poissaolo on todellinen raja [[personalized-learning|personoinnille]]: järjestelmä voi muuttaa, minkä käyttöliittymän oppija näkee, mutta ei antaa hänen toimia sen kautta ja syöttää sitä takaisin. Sivuston oma muotoilu on, että hyvien vuorovaikutteisten kokemusten tuottaminen on yhä kallista ja hidasta, ja että varhaisimmat esimerkit ovat esittelyjä eivätkä yleinen kyvykkyys.

## Liittyvät käsitteet

- [[generative-ai|Generatiivinen tekoäly]]
- [[adaptive-learning|Mukautuva oppiminen]]
- [[personalized-learning|Personoitu oppiminen]]
- [[open-source|Avoin lähdekoodi]]
