---
title: "EmbedMy Lesson"
created: "2026-12-13T14:30:00-05:00"
updated: "2026-12-13T14:30:00-05:00"
type: resource
summary: "Avoimen lähdekoodin sovellus ja liitin ChatGPT:hen, Claudeen ja Grokiin, joka muuttaa kuvatun oppitunnin toistettavaksi H5P-aktiviteetiksi — millä tahansa 55 sisältötyypistä — keskustelun vastauksessa ja palauttaa .h5p-tiedoston Moodlea tai WordPressiä varten."
url: https://embed-my.org/
source_code: https://github.com/embed-my/website
author: "Missing Elements"
author_url: https://embed-my.org/support/
resource_type: [application, developer tool]
access: [free]
license: "MIT (site and H5P Toolkit); the H5P runtime the play page loads is GPL-3.0, and each H5P library keeps its own license"
last_verified: "2026-12-13"
foundations: [learning-design]
technology: [generative-ai, llm]
assessment: [formative-assessment]
audience: [instructors, instructional designers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/embed-my-lesson
translation_note: "Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja."
source_updated: "2026-12-13T09:17:40-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [formative-assessment, learning-design, generative-ai, llm]
---

*Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja.*

**EmbedMy Lesson** tuo H5P-sisältöjen tekemisen tekoälykeskusteluun. Kuvaile visailu, interaktiivinen video tai haarautuva skenaario, niin vastaus sisältää toimivan aktiviteetin, joka toistuu suoraan, sekä `.h5p`-tiedoston, jonka voi pudottaa Moodleen, WordPressiin tai mille tahansa muulle H5P-sivustolle. Se toimii liittimenä ChatGPT:hen, Claudeen ja Grokiin; osoite keskustelulle, joka hyväksyy mukautettuja liittimiä, on `https://mcp.embed-my.org/mcp`.

## Mitä sillä voi tehdä

**Rakenna [[formative-assessment|tarkistus]] ilman H5P-asennusta.** H5P-aktiviteetti tarvitsee yleensä H5P-sivuston, jolla se kirjoitetaan. Tässä aktiviteetin kirjoittaa keskustelu ja rakentaa selain, joten viiden kysymyksen visailu, sanojen vetäminen, dialogikortit tai interaktiivinen kirja saapuu vastauksessa ilman mitään isännöitävää. Sovellus tuntee 55 H5P-sisältötyyppiä, pyytää niitä nimeltä tai valitsee yhden kuvauksen perusteella.

**Muuta oma materiaalisi aktiviteetiksi.** Lähtökohtana voi olla aihe, liitetty teksti, PDF tai video YouTubesta tai Vimeosta. Videon kohdalla keskustelu ei katso klippiä: kerrot sen pituuden ja mitä siinä sanotaan, ja se sijoittaa kysymykset kohtiin, jotka tarkistat sitten toistamalla aktiviteetin läpi.

**Vie tulos muualle.** Jokainen kortti lataa vakion `.h5p`-paketin, joten keskustelussa tehty artefakti voidaan toimittaa oppilaitoksen oman [[learning-design|kurssisuunnittelun]] ja LMS:n kautta.

**Iteroi pyytämällä.** "Tee toisesta kysymyksestä helpompi" tuottaa uuden kortin, jossa aktiviteetti on muuttunut, eikä editori-istuntoa.

## Kenelle se on tarkoitettu

Opettajille ja opetussuunnittelijoille, jotka haluavat H5P-tyylistä interaktiivisuutta mutta eivät palvelinta, liitännäisen asennusta tai opeteltavaa H5P-editoria. Se sopii myös kaikille, jotka käyttävät jo [[generative-ai|generatiivista tekoälyä]] oppimateriaaliin ja haluavat tuotoksen siirrettävässä muodossa tekstimuurin sijaan. Ainoa edellytys on keskustelusovellus, joka hyväksyy liittimiä, ja se tilaus on todellinen kustannus.

## Huomioita ja varauksia

Se on ilmainen, MIT-lisensoitu eikä vaadi tiliä; sivusto kertoo, että tiedostot jäävät laitteelle eikä palvelin säilytä mitään, ja yksityiskohdat ovat tietosuojasivulla. Tehokkuusväite — että noin 70% aktiviteetista kirjoittaa selainrakennus, 1,730 tokenia vastaan 5,680 samasta tunnista suoraan kysyttynä — on projektin oma mittaus [[llm|mallin]] tuotoksesta, hyödyllinen suuntana eikä vertailuarvona. Luodut kysymykset ovat keskustelun, joten jokainen aktiviteetti on tarkistettava ennen kuin oppijat kohtaavat sen. Paketit rakennetaan nykyisillä H5P-kirjastoilla ja vaativat Moodlen 4.5.11, 5.0.7, 5.1.4 tai uudemman taikka WordPressin H5P-liitännäisen 1.17 tai uudemman. Sivusto ei ole sidoksissa H5P Groupiin.

## Liittyvät käsitteet

- [[formative-assessment]]
- [[learning-design]]
- [[generative-ai]]
- [[llm]]
