---
title: "NowComment"
created: "2026-11-12T20:28:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Ilmainen, tiliin perustuva annotointialusta, jossa ketjutettu keskustelu kiinnittyy tiettyihin lauseisiin, kuva-alueisiin ja videon aikaleimoihin, ja jossa OpenAI-pohjaiset ”AI Thinking Partnerit” voivat luonnostella vastauksen valittuun kohtaan opiskelijan muokattavaksi ennen julkaisua."
url: https://nowcomment.com/
author: "Paul Allison"
author_url: https://youtube.com/@paulallison
resource_type: [application, collection of activities]
access: [free with account]
last_verified: "2026-11-12"
foundations: [ai-literacy, human-ai-collaboration]
pedagogy: [collaborative-learning, student-ai-interaction]
assessment: [peer-assessment, ai-feedback-quality, formative-assessment]
audience: [instructors, learners, faculty developers]
level: [k 12, higher ed]
source_updated: "2026-11-13T00:25:09-05:00"
translation_of: resources/nowcomment
translation_note: "Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-12"
    agent: hermes-agent
connected_concepts: [collaborative-learning, peer-assessment, ai-feedback-quality, formative-assessment, human-ai-collaboration, student-ai-interaction]
---

*Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja.*

NowComment muuttaa tekstin, kuvan tai videon keskustelupinnaksi: kommentit ketjuttuvat täsmälleen siihen lauseeseen, kappaleeseen, kuva-alueeseen tai aikaleimaan, johon ne vastaavat, joten luokan keskustelu pysyy ankkuroituna evidenssiin eikä ajaudu kommenttivirraksi. Sen erottaa tavallisesta annotointityökalusta ylläpitäjän samaan pintaan rakentama tekoälykerros – [OpenAI-pohjaiselta](https://nowcomment.com/) ”AI Thinking Partnerilta” voi kysyä lukijan valitsemasta kohdasta, ja tulos saapuu muokattavana luonnoksena eikä vastauksena.

## Mitä sillä voi tehdä

Lataa asiakirja, kutsu lukijoita, ja mikä tahansa valittu kohta voi kantaa useita keskusteluja, jotka näytetään sivupalstalla tai tekstin seassa. Kaksoisklikatun lauseen tai kappaleen **Ask AI** avaa kumppanin valitsimen: lukija valitsee *GPT Thinking Partnerin*, kirjoittaa kysymyksen, lisää valinnaisen huomautuksen lukijasta ja voi **Resubmit** toistuvasti, kunnes tuotos on hyödyllinen. Vastausta muokataan sitten paikallaan ennen julkaisua, mikä tekee opiskelijasta tekoälytekstin kanssakirjoittajan eikä sen edelleenlähettäjän. Valikoitujen kumppanien hakemisto on käyttäjien rakentamien rinnalla, ja sivuston ohjeisto sisältää [[prompt-engineering|kehote]]oppaita, jotka saavat avustajan pyytämään lukijaa suunnittelemaan muokkauksen sen sijaan että se tuottaisi sellaisen. Kumppanimalli *GPT Dialogue Notebook* kerää viikoittaiset kirjalliset lokit sekä niihin liittyvät lukemistot, kuvat ja videot, ja [[privacy|tietosuoja]] asetetaan asiakirjakohtaisesti, joten tekoälydialogi kertyy lukukauden yli sen sijaan että se nollautuisi joka istunnossa. Sisäänrakennettu [[learning-analytics|analytiikka]] laskee kommentit ja käynnit asiakirjaa kohden ja vie ne CSV:hen.

Annotointisilmukka itsessään on [[collaborative-learning|yhteistoiminnallisen oppimisen]] suunnittelua vanhemmassa merkityksessä: lukijat vastaavat samaan evidenssiin, ja ketju tallentaa, kuka sanoi mitä mistä lauseesta. Koska vastaukset voivat olla vertaisten tai tekoälyn, se toimii myös matalan panoksen [[peer-assessment|vertaisarvioinnin]] pintana, ja kumppanikehotteet voidaan kohdistaa [[ai-feedback-quality|hyödyllisen tekoälypalautteen]] ominaisuuksiin vastausten sijaan.

## Kenelle se on tarkoitettu

Opettajille, jotka vetävät lähilukua, asiakirjatutkimusta tai mediatulkintaa [[k-12|K-12:ssa]] tai [[higher-ed|korkeakoulussa]], ja opetuksen kehittäjille, jotka haluavat opiskelijoiden neuvottelevan tekstistä avustajan kanssa julkisesti eikä yksityisessä chat-ikkunassa. Ylläpitäjä Paul Allison tallentaa säännöllisiä läpikäyntejä ja luokkahuone-esimerkkejä [YouTube-kanavalleen](https://youtube.com/@paulallison), mukaan lukien sarja tekoälyajattelukumppaneista kirjoittamisen luokkahuoneissa, mikä on käytännöllinen tapa nähdä kumppanityönkulku ennen kuin sitouttaa luokan siihen.

## Huomioita ja varauksia

Tilit ovat ilmaisia, ja asiakirjat voivat olla julkisia tai jaettuja kutsutulle ryhmälle. Tekoälykumppanit pyörivät OpenAI:n [[llm|suurilla kielimalleilla]], joten valitut kohdat ja kysymykset lähtevät alustan omasta isännöinnistä ja ovat kyseisen tarjoajan ehtojen alaisia – koulupiirin pitäisi lukea tietojenkäsittelyjärjestely ennen sen käyttöä alaikäisten kanssa. Tuotos on rajattu token-rajalla, jota sivusto sanoo yhä laajentavansa, kumppanihakemisto on kirjautumisen takana, ja tekoälypinnat ovat tuotteen nopeasti liikkuva osa: pidä mitä tahansa tässä kuvattua ominaisuutta marraskuun 2026 tilana, ei vakiintuneena ominaisuusjoukkona.
