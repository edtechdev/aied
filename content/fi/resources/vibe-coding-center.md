---
title: "Vibe-Coding Center"
created: "2026-11-13T08:43:40-05:00"
type: resource
summary: "Kouluttajan kenttäopas staattisen koulutussivuston rakentamiseen tekoälykoodausavustajalla: neljä Markdown-ohjetiedostoa suunnitteluun, turvallisuuteen, opiskelijoiden tietosuojaan ja korjaamiseen, sekä kirjasto agenttivalmiita taitoja ja ladattava paketti."
url: https://mguhlin.github.io/vcc/
source_code: https://github.com/mguhlin/vcc
author: "Miguel Guhlin"
resource_type: [agent skill, ebook or guide, collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-11-24"
foundations: [ai-literacy, learning-design, design-thinking]
technology: [generative-ai, open-source, vibe-coding]
ethics: [accessibility, privacy]
audience: [instructors, instructional designers, faculty developers]
level: [k 12, higher ed]
connected_resources: [vibes-diy, fpds-apps-and-resources]
translation_of: resources/vibe-coding-center
source_updated: "2026-11-24T09:45:00-05:00"
translation_note: "Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
connected_concepts: [vibe-coding, ai-literacy, accessibility, learning-design, design-thinking, generative-ai, privacy]
updated: "2026-12-09T22:45:00-05:00"

---


*Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja.*

**The Vibe-Coding Center** on Miguel Guhlinin ilmainen kenttäopas [[teacher-role|opettajalle]], joka haluaa [[vibe-coding|vibe-koodata]] pienen staattisen koulutussivuston tekoälykoodausavustajan kanssa – poistumislipukkeen, visailun, luokan portfolion – viemättä mukana paljastunutta API-avainta tai opiskelijadataa.

## Mitä sillä voi tehdä

Neljä ohjetiedostoa kantaa ohjeistuksen: `WEB_DESIGN.md`, `EDU_COMPLIANCE.md`, `securevcc.md` ja uudempi neljäs opas, Vibe-Code Rescue, jatkuvasti hajoavan projektin vakauttamiseen. Lataa ne projektin juureen täytetyn `PROJECT_BRIEF.md`:n viereen, joka kertoo, mitä olet rakentamassa ja kenelle se on tarkoitettu, ja pyydä sitten avustajaa lukemaan ja soveltamaan kaikki neljä; opas sanoo suoraan, että läsnäolo ei ole aktivointia, joten tiedostot on nimettävä pyynnössä. Luettavat oppaat selittävät jokaisen, mukaan lukien ”neljä tarkistusta ennen jakamista” -läpikäynti: kerää vähemmän opiskelijadataa, tarkasta paljastunut API-avain, sovita työkalun suunnittelu sen oppimistehtävään ja toista ja korjaa vika ennen kuin luotat korjaukseen.

Oppaiden rinnalla on kirjasto, jossa on 25 uudelleenkäytettävää taitoa oppimisen, kirjoittamisen, näytön ja sovelluskehityksen työnkulkuihin, kukin Markdownina varustettuna asennuskehotuksella ja käyttökehotuksella, sekä konseptiluonnokset ja hero-kuvitukset, jotka vihjaavat valmiista sovelluksista sen sijaan että toimittaisivat niitä. Jokainen taito voidaan luoda myös projektin sisällä agenttitaitona. Täydellinen paketti sisältää neljä esiteltyä opasta, 29 agenttivalmista taitotiedostoa oppaat itse mukaan lukien, SecureVCC:n viite- ja provenienssitiedostot, osoitinesimerkit sekä AGENTS.md:lle että CLAUDE.md:lle, hero-kuvituksen ja molemmat visuaaliset selitykset sekä sivuston lähdekoodin resurssien tarkistus- ja uudelleenrakennusskripteineen. SHA-256-manifesti toimitetaan latauksen mukana, eikä lukeminen vaadi tiliä.

Sisarsivu [EduSynth Hub examples](https://mguhlin.github.io/funquiz/examples.html) näyttää tulokset toimivina staattisina työkaluina eikä kuvakaappauksina: poistumislipukegeneraattori, joka kirjoittaa kysymyksen valitulla SOLO-taksonomian tasolla, opiskelijaportfolio, joka on yksi HTML-tiedosto GitHub Pagesissa, ja haettava täydennyskoulutuksen resurssikirjasto – kaikki toimivat selainpuolella ilman LMS-kirjautumista.

## Kenelle se on tarkoitettu

Opettajille ja [[learning-design|opetussuunnittelijoille]] [[k-12|K–12:ssa]] ja [[higher-ed|korkeakoulutuksessa]], jotka osaavat kuvata haluamansa työkalun ja ovat valmiita tarkistamaan, mitä avustaja tuotti. Se sopii myös osastolle, joka haluaa yhden jaetun tarkistuslistan ennen kuin kukaan julkaisee opiskelijoille suunnatun työkalun, ja opettajille, jotka opettavat [[ai-literacy|tekoälylukutaitoa]] rakentamisen eikä kritiikin kautta.

## Huomioita ja varauksia

Keskus on ohjeistusta, ei vaatimustenmukaisuustuote: koulutusopas erottaa insinöörilliset suojatoimet oikeudellisesta tarkastuksesta ja koulun valtuutuksesta, joten insinööritarkastus ei korvaa kumpaakaan. Turvallisuusopas vaatii lähdenäyttöä ja turvallisia synteettisiä testejä sen sijaan, että piilotettu painike, toimiva kirjautuminen tai puhdas skanneriraportti tulkittaisiin todisteeksi siitä, että yksityiset tiedot on suojattu. Julkaistujen HTML-sivujen uudelleenrakentaminen vaatii Pythonin ja `requirements.txt`:ssä luetellun riippuvuuden, joka on rakennusriippuvuus eikä vierailijan riippuvuus. Repo on MIT-lisensoitu, kun taas kolmannen osapuolen kuvitus ja linkitetyt projektit pitävät omat ehtonsa, jotka on dokumentoitu `CREDITS.md`:ssä; sivusto mainitsee suunnittelun hionnan tekijäksi unslopin, jonka on tehnyt Damir Sokolovsky, CC BY 4.0 -lisenssillä.
