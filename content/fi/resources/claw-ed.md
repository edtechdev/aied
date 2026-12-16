---
title: "Claw-ED"
created: "2026-09-23T21:05:00-04:00"
type: resource
summary: "Paikallisesti toimiva tekoälyopetusavustaja, joka muuttaa oman opetussuunnitelmasi lähteistä muokattaviksi tuntiluonnoksiksi, opiskelijamateriaaleiksi ja dioiksi valitsemallasi mallilla ilman kiinteää toimittajaa."
url: https://sirhanmacx.github.io/Claw-ED
source_code: https://github.com/SirhanMacx/Claw-ED
author: "SirhanMacx (MacxLabs)"
author_url: https://macxlabs.app/
resource_type: [custom app builder, developer tool, application, collection of tools]
access: [free]
license: "MIT (original code; third-party components keep their own terms)"
last_verified: "2026-09-23"
foundations: [learning-design]
pedagogy: [online-teaching-and-learning]
technology: [open-source]
audience: [instructors]
level: [k 12]
confidence: high
connected_resources: [education-agent-skills]
translation_of: resources/claw-ed
source_updated: "2026-09-23T21:05:00-04:00"
translation_note: "Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-03"
    agent: hermes-agent
connected_concepts: [learning-design, online-teaching-and-learning, open-source, teacher-ai-competency]

---


*Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja.*

**Claw-ED** on paikallisesti toimiva opetusavustaja, joka luonnostelee tunteja omista opetusmateriaaleistasi. Opettaja tuo lähteensä, pyytää tuntia ja saa muokattavia luonnoksia sekä opiskelijoille suunnattuja materiaaleja ja dioja, jotka on tuotettu sillä mallilla, jonka opettaja valitsee, eikä yhdellä kiinteällä toimittajalla.

## Mitä sillä voi tehdä

Työnkulku etenee tuonnista luonnosteluun, katselmointiin ja vientiin, ja luonnoksia kohdellaan lähtökohtina, joita opettaja muokkaa, ei valmiina monisteina. Tuntityöt jonotetaan ja ne voidaan palauttaa, joten pitkä epäonnistunut tuotanto voidaan jatkaa alusta aloittamisen sijaan, ja tuotetut artefaktit voi ladata. Se avaa työkalunsa myös [[agentic-ai|agentille]] MCP-palvelimen kautta ja voi yhdistyä Google Driveen, joten koulu voi kytkeä sen olemassa olevaan tallennukseen ja aikataulutukseen.

Projekti on tarkoituksella malliriippumaton. Se dokumentoi paikalliset Ollama-mallit, edulliset OpenRouter-reitit ja isännöidyt vaihtoehdot rinnakkain, ja sen malliopas on päivätty, mikä tekee selväksi, että suositukset ovat luettelopohjaisia lähtökohtia eivätkä opettajien pisteyttämiä laatukäsityksiä.

## Huomioita ja varauksia

Ohjelmisto on ilmainen ja [[open-source|avointa lähdekoodia]] MIT-lisenssillä alkuperäisen koodinsa osalta, vaikka kolmannen osapuolen komponentit pitävät omat ehtonsa, ja sen ajaminen tarkoittaa omasta mallipäättelystä maksamista, jos käytät isännöityä mallia. Projekti nimittää itseään opettajien tarkastamaksi betaksi ja sanoo README:ssään suoraan, että sen CI:n läpäiseminen ei osoita opetuksen laatua live-malleilla, mikä on oikea tapa lukea vihreää testisarjaa tällä alalla: se varmentaa ohjelmiston, ei [[pedagogy|pedagogiikkaa]]. Sitä ylläpitää MacxLabs, ja se ottaa vastaan opettajien tarkastamia esimerkkitunteja kontribuutioina.
