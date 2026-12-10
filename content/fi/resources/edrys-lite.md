---
title: "edrys-Lite"
created: "2026-12-02T20:45:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Avoimen lähdekoodin selainpohjainen luokkahuone etälaboratorioille: opiskelijat liittyvät linkillä, jakavat oikeaa laitteistoa asemalla ja työskentelevät yhdessä huoneissa, ja paikallinen kehityspalvelin antaa tekoälyagentin rakentaa laboratorion ja tuutoriagentin vastata opiskelijoille sen aikana."
url: https://edrys-labs.github.io/
source_code: https://github.com/edrys-labs/edrys-Lite
author: "André Dietrich, Sebastian Zug and the edrys-labs contributors"
resource_type: [application, developer tool]
access: [free]
license: "MPL-2.0"
last_verified: "2026-12-01"
foundations: [learning-design]
pedagogy: [active-learning, experiential-learning]
technology: [simulation, llm]
audience: [instructors, software developers]
level: [higher ed, k 12]
confidence: high
connected_resources: [liascript]
translation_of: resources/edrys-lite
source_updated: "2026-12-01T18:30:00-05:00"
translation_note: "Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja."
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja.*

**edrys-Lite** on etälaboratorioiden luokkahuone, joka toimii kokonaan selaimessa. [[teacher-role|Opettaja]] kirjoittaa luokan `lab.yml`-tiedostona, joka nimeää sen huoneet, asemat ja moduulit; opiskelijat avaavat linkin, ja se, jolla asema on, jakaa oikeaa laitteistoa — Arduinon, robotin, sarjaporttilaitteen — kaikkien huoneessa olevien kanssa vertaisverkkoyhteydellä. Palvelimelle ei tarvitse asentaa mitään, tietokantaa ei ole eikä tiliä tarvita: identiteetti on selaimessa luotu avainpari, ja luokan tila synkronoidaan CRDT:llä, jotta kaksi samaa koodia muokkaavaa opiskelijaa ei kirjoita toistensa yli.

Kun verkko estää WebRTC:n, luokka voi turvautua sen sijaan WebSocket-välityspalvelimeen, joka on ainoa infrastruktuurin osa, jonka oppilaitos voi joutua ylläpitämään itse.

## Mitä sillä voi tehdä

**Asema** on laitteistoon liitetty selainvälilehti. **Huone** ryhmittelee opiskelijat, ja sitä voi siirtää, jakaa pienryhmähuoneisiin tai lukita niin, että vain opettaja siirtää ihmisiä niiden välillä. **Moduuli** on paneeli — editori, pääte, sarjaporttikuvaaja, videopinta, tietovisa — ja moduulit puhuvat toisilleen pienen reaaliaikaisen API:n kautta, joten aseman mittaukset voivat näkyä opiskelijan kaaviossa ja opiskelijan koodi voi ajaa aseman kortilla. Projekti toimittaa moduuli- ja laboratoriomallikirjaston: sulautetut järjestelmät TU Bergakademie Freibergin kurssille, ROS2-robotiikka, web-serial-aloituspaketti ja Arduino Alvik -malli.

Tämä tekee siitä [[virtual-labs|etälaboratorion]] luokille, joilla on laitteisto mutta ei tarpeeksi sitä, eikä [[simulation|simulaattorin]]. Laite pysyy todellisena; verkkoon siirtyvät penkki, jono ja huone.

### Kaksi agenttia

Projekti lisäsi tekoälykerroksen loppuvuodesta 2026, ja kaksi agenttia ovat tarkoituksella epäsymmetrisiä.

**Opettaja-agentti** toimii paikallisella kehityspalvelimella (`edrys-dev`) ja on oma koodausagenttisi — Claude Code tai Copilot — joka on yhdistetty MCP:n kautta. Se muokkaa `lab.yml`:ää ja moduulejasi live-luokan viereen kiinnitetystä keskustelupaneelista, ja se voi lukea käynnissä olevaa luokkaa: huoneet, käyttäjät, mikä moduuli lähetti minkä viestin ja omasta koodistasi tulevat virheet. ”Suorita”-painike, jota ei ole kytketty mihinkään, tulee näkyviin viestinä, joka ei koskaan saapunut, eikä arvauksena asetuksista.

**[[pedagogical-agent|Tuutoriagentti]]** tarjotaan opiskelijoille luokan yläpalkin painikkeella. Se vastaa laboratorioon liittyviin kysymyksiin opiskelijan kielellä, antaa vihjeitä ratkaisujen sijaan ja lukee senhetkistä `lab.yml`:ää sekä sitä, mitä kyseisen opiskelijan huoneen moduulit jakavat. Laboratoriotiedoston vieressä oleva `tutor.md` ohjaa sitä — ”tehtävä 2 koskee viivearvoja, älä anna lukuja” — eivätkä opiskelijat koskaan saa sitä tiedostoa.

Jokainen kysymys käynnistää erillisen prosessin, jossa ei ole työkaluja, ei MCP-palvelimia eikä mitään asetuksistasi, tyhjään kansioon, joten opiskelija ei pääse tuutorin kautta käsiksi tiedostoihisi tai komentotulkkiisi. Agenteille, joilla ei ole yhtä ”ei työkaluja” -kytkintä, palvelin poistaa käytöstä jokaisen työkalun ja hylkää vastauksen, joka kuitenkin käytti sellaista. Käyttörajoitukset ovat opiskelija- ja tuntikohtaisia sekä luokkakohtaisia, chat salataan selaimen ja opettajan välilehden välillä, ja opiskelijoille kerrotaan, että tekoäly vastaa ja että opettaja voi lukea keskustelun.

## Kenelle se on tarkoitettu

Kursseille, joilla laitteisto on jo olemassa mutta kaikille ei riitä paikka sen ääressä: sulautetut järjestelmät, robotiikka, säätötekniikka ja instrumentointi sekä saman ongelman kouluversio, jossa yksi Arduino palvelee kokonaista luokkaa. Se on myös kehittäjille, jotka haluavat rakentaa laboratoriomoduuleja alustan sijaan — moduulit ovat tavallisia web-komponentteja ja luokkatiedosto on lyhyt YAML-dokumentti.

## Huomioita ja varauksia

Ohjelmisto on ilmainen Mozilla Public License 2.0 -lisenssillä. **Agentit eivät ole ilmaisia samassa mielessä**: jokainen kysymys kuluttaa saldoa siitä tilistä, johon agentti on kirjautunut, ja luokan vastaaminen henkilökohtaisella Claude- tai [[generative-ai|ChatGPT]]-tilauksella voi rikkoa sen ehtoja, joten luokka tarvitsee API-avaimen. Tuutori tarvitsee Node.js 20:n tai uudemman ja paikallisen koodausagentin, mikä tarkoittaa, että opettajan kone on osa luokkahuonetta — välilehden on pysyttävä auki, kun opiskelijat työskentelevät.

Rajoitukset ovat rehellisiä. Tuutori ei näe opiskelijan näyttöä tai päätettä, joten se pyytää liittämään tulosteen. `tutor.md` ei ole salainen varasto, sillä määrätietoinen opiskelija voi taivutella tuutorin toistamaan sen. Molemmat agentit tekevät virheitä, ja projekti sanoo sen itse: kokeile laboratoriota opiskelijana toisessa selaimessa ensin, lue agentin kirjoittama koodi ennen kuin se ajetaan asemalla ja seuraa kysymyksiä ensimmäisillä kerroilla.

Alusta on kuvattu konferenssiluvussa — Dietrich, Zug, Aubel ja Hyadi (2026), *Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*, teoksessa Auer et al. (toim.), Smart Technologies for an All-Electric Society (STE 2025), Springer, s. 83–95, [https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8). Luku ei ole avoimesti saatavilla, joten kaikki edellä oleva tulee projektin omasta dokumentaatiosta, repositorioista ja blogista; sen tiivistelmä kuvaa saman arkkitehtuurin — WebRTC tiedonsiirtoon, Yjs hajautettuun tilaan, palvelimeton suunnittelu skaalautuvuuden ja resilienssin argumenttina ja moduulien jakaminen OER:nä.

## Miksi se kuuluu virtuaali- ja etälaboratorioiden rinnalle

Se on konkreettinen toteutus järjestelystä, jota kirjallisuus toistuvasti kuvaa ja harvoin rakentaa: todellinen laitteisto, etäkäyttö, useita opiskelijoita yhdellä laitteistolla, ei ylläpidettävää palvelinta. Se kantaa myös [[pedagogy|pedagogiikan]] samalla tavalla kuin laboratoriopenkki — suunnittelutyö on luokkatiedostossa ja tehtävissä, ei alustassa — ja juuri tämän aukon etälaboratorioita koskeva [[meta-analysis-systematic-review|kartoittava katsaus]] nimeää. Ja se sijoittaa [[llm|LLM]]-avun sinne, missä kirjallisuus on ohuinta, laboratoriotilaisuuden sisään eikä sen viereen, ja tekee eksplisiittisen eron rakentavan ja auttavan agentin välillä.
