---
title: "Knowledge Spaces"
type: resource
summary: "Egy ingyenes, MIT-licencű, tíz Claude Code Agent Skillből álló készlet, amely a kurzusanyagokat Knowledge Space Theory szerinti tudásgráffá, adaptív értékelésekké és személyre szabott tanítási tervekké alakítja."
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
translation_note: "*Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő.*

**Knowledge Spaces** a Vanderbilt Data Science Institute tíz Claude Code Agent Skillből álló készlete, amely teljes Knowledge Space Theory folyamatot valósít meg egy kurzus saját anyagán. Adj neki tantervet, tankönyvet vagy standardokat tartalmazó dokumentumot, és a skillek atomi tudáselemeket nyernek ki, előfeltétel-viszonyokat javasolnak, felépítik a lehetséges tudásállapotokat, majd ezt a struktúrát adaptív értékelésre és tanítási tervezésre használják. A kimenet egy JSON [[knowledge-graph|tudásgráf]].

## Mire használható

Négy fázis szervezi a skilleket. A tartományelemzés elemeket nyer ki és felbontja a tanulási célokat; a struktúraépítés felállítja az előfeltétel-viszonyt, és felsorolja a lehetséges állapotokat, peremeket és tanulási útvonalakat; az alkalmazás lefedi a BLIM-mel vagy PoLIM-mel végzett adaptív értékelést, a személyre szabott anyaggenerálást és az igény szerinti óravázlat-tervezést; a karbantartás frissíti a struktúrát, amikor a [[curriculum-design|tanterv]] változik. Egy validációs skill használat előtt ellenőrzi a matematikai és oktatási tulajdonságokat. A projekt a folyamatot a Knowledge Space Theory, a kompetenciaalapú KST, a formális fogalomelemzés és a bizonyítékközpontú tervezés alapjára helyezi, több mint 60 hivatkozásból álló bibliográfiával.

## Kinek szól

Oktatók, akik látni akarják egy kurzus mögötti előfeltétel-struktúrát, [[learning-design|oktatástervezők]], akik [[adaptive-learning|adaptív]] útvonalakat építenek, és fejlesztők, akiknek elvi modellre van szükségük ad hoc címkézés helyett. A kutatók használhatják a folyamatot struktúrák előállítására vizsgálathoz, de a kapott gráfokat hipotézisként, nem validált tartománymodellként kell kezelniük.

## Megjegyzések és fenntartások

A repozitórium MIT-licencű és szabadon klónozható, de nem önálló eszköz: Claude Code CLI-t és Python 3.9-es vagy újabb verziót igényel, a skillek használata pedig Anthropic-modellhasználatot fogyaszt, tehát a szoftver ingyenes, az inferencia nem. Claude tartományi szakértőként működik az előfeltételek javasolásakor, a validációs skill pedig belső matematikai és oktatási tulajdonságokat ellenőriz, nem azt, hogy ezek a viszonyok egy adott tantervhez helyesek-e; a gráfot az oktatónak továbbra is át kell néznie. A projekt fiatal — három commit, nincs kiadás, és 2026. november 27-i ellenőrzéskor 35 csillag és 5 fork —, saját hozzájárulási jegyzetei pedig a valós diáktadatokon végzett empirikus validációt és az LMS-integrációt még elvégzendő munkaként sorolják.

## Kapcsolódó fogalmak

[[adaptive-learning]], [[knowledge-graph]], [[assessment]], [[personalized-learning]], [[learning-analytics]], [[curriculum-design|tantervtervezés]], [[intelligent-tutoring]]
