---
title: "ES-LLMs-tutkimustyökalupakki"
type: resource
summary: "ES-LLMs-tutorointiarkkitehtuurin MIT-lisensoitu toistettavuustyökalupakki: pedagogiset säännöt, 24 skenaarion turvallisuusvertailu, synteettisen opiskelijan simulaattori, arviointiruudukot ja monimallituomari."
url: https://github.com/nizamkadirteach/aied2026-es-llms
source_code: https://github.com/nizamkadirteach/aied2026-es-llms
author: "Nizam Kadir"
author_url: https://orcid.org/0000-0002-6725-1133
resource_type: [research collection, developer tool, dataset or benchmark]
access: [free]
last_verified: "2026-11-27"
foundations: [agentic-ai]
technology: [llm, intelligent-tutoring, knowledge-tracing]
assessment: [assessment]
ethics: [explainable-ai, trust-calibration]
audience: [researchers, educational technology developers, instructional designers]
level: [middle school]
connected_concepts: [intelligent-tutoring, llm, agentic-ai, knowledge-tracing, assessment, explainable-ai]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/es-llms-toolkit
source_updated: "2026-11-28T05:20:00-05:00"
translation_note: "Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja.*

**ES-LLMs-tutkimustyökalupakki** on virallinen toistettavuusrepositorio [[intelligent-tutoring|älykkään opastuksen]] arkkitehtuurille, joka on kuvattu julkaisussa [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]] ja joka erottaa [[pedagogy|pedagogiset]] päätökset vastauksen sanamuodosta. Koodi on MIT-lisensoitu ja järjestetty tutkimustyökalupakiksi eikä käyttöön otettavaksi ohjaajaksi: se sisältää sääntöpohjaisen orkestraattorin ja erikoistuneet agentit, 24 skenaarion [[pedagogical-safety|pedagogisen turvallisuusvertailun]], Monte Carlo -[[simulation|simulaattorin]], jossa on neljä synteettistä opiskelijatyyppiä, monimallituomarin seitsemän ulottuvuuden ruudukolla sekä paperissa käytetyt ihmisarviointimateriaalit.

## Mitä sillä voi tehdä

`benchmark`-kansio sisältää 24 skenaarion turvallisuusjoukon JSON-muodossa, mukaan lukien vihjeiden väärinkäyttö ja aiheesta poikkeavan häirinnän tapaukset. `simulator` ajaa suuria eriä synteettisiä opiskelijasessioita BKT-parametreista. `evaluator` sisältää tuomarin kehotteet ja skriptin dialogilokien pisteyttämiseen kuudella huippumallilla, kun taas `metrics` laskee vihjeiden tehokkuuden ja rajoitteiden noudattamisen. `evaluation`-kansiossa on ihmisarvioinnin ruudukko, ja `examples`-kansio sisältää anonymisoidut asiantuntijapisteet ja simulaation tulokset. Colab-muistikirja esittelee putken, ja julkiseen hiekkalaatikkoon on linkki repositoriosta.

## Kenelle se on tarkoitettu

Tutkijoille, jotka haluavat toistaa tai kyseenalaistaa paperin vertailut, ja kehittäjille, jotka rakentavat rajoiterikasta [[llm|LLM]]-ohjaajaa ja haluavat valmiin esimerkin deterministisestä orkestraattorista, jossa on yksi renderöintivaihe. Opetussuunnittelijat voivat lukea säännöt ja [[rubrics|ruudukot]] nähdäkseen, miltä auditoitava [[agentic-ai|moniagenttinen]] tutorointikäytäntö näyttää, mutta repositorio ei ole kurssivalmis sovellus.

## Huomioita ja varauksia

Työkalupakki on tutkimusprototyyppi, ei LMS-integraatio tai isännöity tutorointipalvelu. Sen ajaminen vaatii Pythonin ja LLM-tuomaria ja renderöijää varten tarjoajan API-avaimet; MIT-lisenssi kattaa koodin, ei mallien käyttöä. Hiekkalaatikko ja arviointidata ovat tekijöiden oma julkaisu, eikä repositoriossa ollut merkittyjä julkaisuja ja siinä oli kaksi tähteä 27.11.2026 tarkistettuna, joten sitä kannattaa pitää varhaisena toistettavuuspakettina eikä ylläpidettynä tuotteena. Vertailu ja ruudukot koodaavat tämän paperin pedagogiset säännöt; niiden käyttäminen toisen ohjaajan arvioimiseen olettaa, että nämä säännöt ovat oikea standardi, ja juuri sitä erillisen arvioinnin pitäisi testata.

## Liittyvät käsitteet

[[intelligent-tutoring]], [[llm]], [[agentic-ai|agenttinen tekoäly]], [[knowledge-tracing]], [[assessment]], [[explainable-ai]]
