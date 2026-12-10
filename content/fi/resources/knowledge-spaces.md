---
title: "Knowledge Spaces"
type: resource
summary: "Ilmainen, MIT-lisensoitu kymmenen Claude Code Agent Skill -taidon sarja, joka muuttaa kurssimateriaalit Knowledge Space Theory -tietograafiksi, mukautuviksi arvioinneiksi ja personoiduiksi opetussuunnitelmiksi."
url: https://github.com/vanderbilt-data-science/knowledge-spaces
source_code: https://github.com/vanderbilt-data-science/knowledge-spaces
author: "Vanderbilt Data Science Institute"
author_url: https://www.vanderbilt.edu/datascience/
resource_type: [agent skill]
access: [free]
last_verified: "2026-11-27"
foundations: [learning-design, curriculum-design]
technology: [adaptive-learning, knowledge-graph, intelligent-tutoring, personalized-learning, learning-analytics]
assessment: [assessment]
audience: [instructors, instructional designers, educational technology developers, researchers]
level: [higher ed]
connected_concepts: [adaptive-learning, knowledge-graph, assessment, personalized-learning, learning-analytics, curriculum-design, intelligent-tutoring]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/knowledge-spaces
source_updated: "2026-11-27T14:35:00-05:00"
translation_note: "Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Tämän englanninkielisen sivun automaattinen konekäännös, jota ei ole vielä tarkastanut äidinkielinen puhuja.*

**Knowledge Spaces** on Vanderbilt Data Science Instituten kymmenen Claude Code Agent Skill -taidon sarja, joka toteuttaa täyden Knowledge Space Theory -putken kurssin omien materiaalien päällä. Anna sille opetussuunnitelma, oppikirja tai standardiasiakirja, ja taidot poimivat atomiset tietoyksiköt, ehdottavat esitietosuhteet, rakentavat mahdolliset tietotilat ja käyttävät sitten tätä rakennetta mukautuvaan arviointiin ja opetuksen suunnitteluun. Tuotos on JSON-muotoinen [[knowledge-graph|tietograafi]].

## Mitä sillä voi tehdä

Neljä vaihetta jäsentää taidot. Alueanalyysi poimii yksiköt ja pilkkoo oppimistavoitteet; rakenteen rakentaminen muodostaa esitietosuhteen ja luettelee mahdolliset tilat, reunat ja oppimispolut; soveltaminen kattaa mukautuvan arvioinnin BLIM- tai PoLIM-mallilla, personoidun materiaalin tuottamisen ja juuri oikeaan aikaan tapahtuvan luentosuunnittelun; ylläpito päivittää rakenteen, kun [[curriculum-design|opetussuunnitelma]] muuttuu. Validointitaito tarkistaa matemaattiset ja koulutukselliset ominaisuudet ennen kuin rakennetta käytetään. Projekti perustaa putkensa Knowledge Space Theoryyn, kompetenssipohjaiseen KST:hen, Formal Concept Analysisiin ja Evidence-Centered Designiin, ja lähdeluettelossa on yli 60 viitettä.

## Kenelle se on tarkoitettu

Opettajille, jotka haluavat nähdä kurssin taustalla olevan esitietorakenteen, [[learning-design|opetussuunnittelijoille]], jotka rakentavat [[adaptive-learning|mukautuvia]] polkuja, ja kehittäjille, jotka tarvitsevat periaatteellisen mallin ad hoc -merkinnän sijaan. Tutkijat voivat käyttää putkea rakenteiden tuottamiseen tutkimusta varten, mutta heidän tulisi pitää syntyviä graafeja hypoteeseina eikä validoituina aluemalleina.

## Huomioita ja varauksia

Repositorio on MIT-lisensoitu ja vapaasti kloonattavissa, mutta se ei ole itsenäinen työkalu: se vaatii Claude Code CLI:n ja Python 3.9:n tai uudemman, ja taitojen käyttö kuluttaa Anthropic-mallien käyttöä, joten ohjelmisto on ilmainen mutta inferenssi ei. Claude toimii alan asiantuntijana ehdottaessaan esitietoja, ja validointitaito tarkistaa sisäiset matemaattiset ja koulutukselliset ominaisuudet, ei sitä, ovatko nämä suhteet oikeita tietylle opetussuunnitelmalle; opettajan on silti tarkistettava graafi. Projekti on nuori – kolme committia, ei julkaisuja ja 35 tähteä ja 5 haarukkaa 27.11.2026 tarkistettuna – ja sen omat osallistumisohjeet listaavat empiirisen validoinnin oikealla opiskelijadatalla ja LMS-integraation työksi, joka on vielä tekemättä.

## Liittyvät käsitteet

[[adaptive-learning]], [[knowledge-graph]], [[assessment]], [[personalized-learning]], [[learning-analytics]], [[curriculum-design|opetussuunnitelman suunnittelu]], [[intelligent-tutoring]]
