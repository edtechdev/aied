---
title: "LearnCard"
created: "2026-12-13T14:30:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "Avoimen lähdekoodin lompakko, SDK ja verkosto W3C Verifiable Credentials -valtuuksille, sekä CLI ja agenttitaito merkkien myöntämiseen ja MCP-liitin, joka antaa Clauden tai ChatGPT:n lukea oppijan valtuudet ja tallentaa istunnon yhteenvedot takaisin varmennettavina tietueina."
url: https://learncard.com/
source_code: https://github.com/learningeconomy/LearnCard
author: "Learning Economy Foundation"
author_url: https://www.learningeconomy.io/
resource_type: [application, developer tool, agent skill]
access: [free]
license: "MIT (LearnCard SDK and app)"
last_verified: "2026-12-13"
foundations: [learner-identity]
technology: [open-source, edtech-platform]
audience: [learners, instructors, administrators, software developers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/learncard
translation_note: "Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja."
source_updated: "2026-12-16T03:20:22-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
connected_concepts: [learner-identity, open-source, edtech-platform]
---

*Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja.*

**LearnCard** on Learning Economy Foundationin avoimen lähdekoodin yritys [[learner-identity|siirrettäväksi oppijatietueeksi]], joka tukee [[lifelong-learning|elinikäistä oppimista]] ja jota oppija pitää hallussaan instituution sijaan: lompakkosovellus verkossa, iOS:ssä ja Androidissa sekä SDK ja verkosto W3C Verifiable Credentials -valtuuksien myöntämiseen, yleensä Open Badges 3.0 -merkkien, niin että yhdessä järjestelmässä lunastettu merkki voidaan varmentaa toisessa ilman yhteydenottoa myöntäjään.

## Mitä sillä voi tehdä

**Myönnä valtuus kenelle tahansa, jolla on sähköpostiosoite.** Kulku on myöntäjä → valtuus → haltija → varmentaja. `send()` toimittaa profiiliin, DID-tunnisteeseen tai sähköpostiin tai puhelimeen Universal Inboxin kautta, joka antaa vastaanottajalle lunastuslinkin; lunastettaessa valtuus tallennetaan salattuna haltijan hallitseman DID-tunnisteen alle. Myöntäjä voi merkitä valtuuden tilan mutta ei pääse käsiksi haltijan kopioon tiedoista.

**Anna tekoälyavustajalle oppijan todellinen tietue.** MCP-liitin osoitteessa `https://mcp.learncard.ai/` antaa Clauden (Pro tai parempi) tai ChatGPT:n (Plus tai parempi) lukea oppijan valtuudet suostumuksella, joten ohjaus voi rakentua sille, mitä henkilö on todistetusti tehnyt — ja tallentaa istunnon yhteenvedon takaisin varmennettavana valtuutena. Oppija hyväksyy pääsyn yhteyden muodostuksessa ja voi katkaista sen.

**Rakenna sen päälle agentista.** `npx @learncard/cli skill install` kirjoittaa LearnCard-taidon Claude Code-, Cursor- tai Codex-projektiin, ja dokumentaatio julkaisee `llms.txt`-, `llms-full.txt`-tiedostot ja minkä tahansa sivun `.md`-muodossa. CLI palauttaa yhden JSON-rivin komentoa kohden, kieltäytyy kirjoituksista ilman `--write`-valitsinta, ja agentin ohjeistus on yksiselitteinen: pysy `--network staging` -verkossa, älä koskaan kysy interaktiivisesti, älä koskaan tulosta siementä.

**Käytä [[open-source|avointa lähdekoodia]] olevia osia ilman isännöityjä.** Lompakko-, SDK- ja verkostokomponentit ovat yhdessä MIT-repositoriossa; sisarsovellus LearnCloud on isännöity LER-palvelu.

## Kenelle se on tarkoitettu

Kirjaajille, ohjelmasuunnittelijoille ja [[edtech-platform|alusta]]tiimeille, jotka haluavat siirrettäviä mikrovaltuuksia; kehittäjille, jotka rakentavat ohjaajia tai kojelautoja oppijatietueiden päälle; oppijoille, jotka haluavat yhden lompakon koulujen, kerhojen ja työnantajien yli.

## Huomioita ja varauksia

Tekoälyyn katsovat ominaisuudet nojaavat maksullisiin keskustelutasoihin, ja liitin lukee lompakkoa vain, jos oppija myöntää sen. Tuotantomittakaavainen myöntäminen on todellisen maailman toimi: agentin dokumentaatio sanoo, ettei lähetystä voi perua, ja kansioon tallennettu `.env`-siemen on myöntäjän koko valta, joten CLI:n staging ensin -sääntö ei ole muodollisuus. Digitaalisilla merkeillä on pitkä historia vähäisestä käytöstä, ja vakioformaatti ratkaisee varmentamisen, ei sitä, varmentaako kukaan.

Sama säätiö pyörittää LearnCloudia, ScoutPassia (World Scoutingin lompakko, joka sen mukaan myönsi yli 70,000 merkkiä ensimmäisellä viikollaan), SuperSkills!ia LEGO Foundationin kanssa, Metaversityä, Skills Bridgeä ja Internet of Educationia.

## Liittyvät käsitteet

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
