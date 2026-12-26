---
title: Enseignement de l'histoire
created: "2026-12-25T23:03:30-05:00"
updated: "2026-12-25T23:03:30-05:00"
type: concept
foundations: [critical-thinking, ai-literacy, theories-and-frameworks]
pedagogy: [inquiry-based-learning, critical-pedagogy, reflection, scaffolding, empathy]
technology: [generative-ai, llm, multimodal, ai-avatars-and-synthetic-instructors, simulation]
ethics: [bias-mitigation, equity-in-ai-education, culturally-relevant-pedagogy]
discipline: [history education]
level: [secondary, higher ed]
audience: [instructors, curriculum designers, researchers]
confidence: medium
translation_of: concepts/history-education
source_updated: "2026-12-24T07:10:00-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
contributors: [editor]
connected_concepts: [humanities-education, social-sciences-education, discipline-specific-aied, critical-thinking, ai-literacy, critical-ai-literacy, inquiry-based-learning, critical-pedagogy, culturally-relevant-pedagogy, assessment, academic-integrity, teacher-role, student-ai-interaction, hallucination-risk, bias-mitigation, equity-in-ai-education, global-south, generative-ai, llm, multimodal, ai-avatars-and-synthetic-instructors, simulation]
connected_articles: [bertram-ai-history-education-cahist-2021, chen-ai-literacy-historical-inquiry-2026, dumancic-tool-to-method-ai-literacy-history-2026, paternalistic-filter-llm-history-education, rahmiyati-metacognitive-reflection-ai-history-learning-2026, moylan-history-teacher-identity-genai-2026, ammerer-ai-image-generators-historical-thinking-2026, leask-nally-ai-holocaust-testimony-museum-educators-2026, mierwald-hoins-history-teaching-genai-germany-2026, donnelly-shaw-holocaust-ai-testimony-2026, boadu-genai-ghana-history-sankofa-2026, evers-enochs-hammer-genai-historical-literacy-2026, jiang-ai-history-education-china-evidence-map-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-25"
    agent: hermes-agent
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **L'enseignement de l'histoire** — la discipline scolaire dans laquelle les élèves apprennent à raisonner sur le passé à partir de preuves, de sources et d'interprétations concurrentes. L'[[generative-ai|IA générative]] compte ici parce que la prose historique fluide et les images historiques convaincantes sont désormais peu coûteuses à produire, alors que l'[[hallucination-risk|hallucination]], les stéréotypes et l'absence de provenance sont courants.

## Questions à examiner

- Si un modèle peut rédiger un récit plausible d'un événement, sur quoi faut-il évaluer les élèves en histoire : le récit, ou bien le sourçage, la contextualisation et le jugement qui le sous-tendent ?
- Comment cadrer les images, témoignages et personnages historiques générés par l'IA pour que les élèves les traitent comme des preuves à interroger plutôt que comme des fenêtres sur le passé ?
- Quelles pratiques de littératie en IA sont propres à l'enquête historique, et lesquelles sont des compétences génériques de sollicitation ?
- Que doivent garder les enseignants à l'écart d'un chatbot s'ils veulent que les élèves conservent l'autorité interprétative ?
- Quand un musée ou une classe utilise un témoignage par IA, quels choix façonnent ce que le survivant ou le personnage historique semble dire ?

## Introduction

L'enseignement de l'histoire demande aux élèves non seulement ce qui s'est passé, mais comment nous le savons. Les élèves apprennent à sourcer les affirmations, à les contextualiser dans le temps et l'espace, à recouper les récits avec d'autres preuves et à interpréter des matériaux incomplets et contradictoires. Ces pratiques sont difficiles à enseigner et difficiles à évaluer. Elles sont aussi faciles à court-circuiter avec un outil qui produit une réponse fluide à la demande.

Depuis 2022, l'IA générative a rendu peu coûteuse la production de plusieurs types d'artefacts historiques : dissertations, chronologies, images façon sources primaires, témoignages interactifs et chatbots qui parlent comme des personnages historiques. Les données probantes rassemblées ici sont récentes et inégales. Elles consistent en petites études de classe, entretiens d'enseignants, études muséales, audits de modèles et une revue d'un socle de preuves mince. Prise ensemble, les études suggèrent que le problème central n'est pas de savoir si l'IA peut imiter l'écriture historique. Il est de savoir si les élèves et les enseignants conservent le travail probatoire qui fait de l'histoire une discipline.

Le champ se situe à l'intérieur de l'[[humanities-education|enseignement des humanités]] mais partage ses questions avec l'[[social-sciences-education|enseignement des sciences sociales]] : quelle histoire est représentée, comment les preuves sont pesées et ce qui compte comme interprétation défendable. L'[[discipline-specific-aied|IA éducative propre aux disciplines]] compte parce que les invites génériques et les listes de contrôle génériques de littératie en IA n'indiquent pas aux élèves à quoi ressemblent une bonne source, une inférence fondée ou une perspective manquante en histoire.

## Quand l'histoire générée est fausse avec assurance

[[ammerer-ai-image-generators-historical-thinking-2026|Ammerer (2026)]] a testé six générateurs d'images sur 1 024 images et a trouvé un schéma constant. Les images transmettaient une atmosphère d'époque mais se référaient rarement à un événement ou à une personne réels. Lorsqu'on leur demandait de comparer l'Allemagne de l'Est et de l'Ouest, la plupart des images ne montraient aucune différence perceptible. Les héros arrivaient en costume classique ou médiéval, et 95 % des personnages étaient codés comme Blancs ou Européens. Seul un modèle qui réécrivait automatiquement les invites produisait des événements reconnaissables et des contrastes explicites, et il reproduisait encore des stéréotypes occidentaux.

[[boadu-genai-ghana-history-sankofa-2026|Boadu et al. (2026)]] ont comparé ChatGPT, Claude et Gemini sur l'histoire de l'indépendance du Ghana avec deux manuels ghanéens approuvés. Les trois plateformes connaissaient les dates et les acteurs de base, mais chacune introduisait des erreurs précises : un boycott mal daté, des incidents inventés, un chiffre de troupes non vérifié et des attributions erronées. Toutes les trois racontaient aussi une histoire centrée sur les élites qui poussait les femmes, les commerçantes de marché et les syndicats à la marge. Les auteurs ont jugé les productions à travers Sankofa, une philosophie akan du retour au passé pour le porter vers l'avenir. Leur conclusion est que l'enseignement d'une histoire [[culturally-relevant-pedagogy|culturellement pertinente]] doit compléter les manuels par l'histoire orale et des sources autochtones.

[[evers-enochs-hammer-genai-historical-literacy-2026|Evers et al. (2026)]] ont transformé la même faiblesse en méthode. Dans trois cas spéculatifs, un GPT personnalisé produisait des plans de séquence à la provenance manquante, ChatGPT recréait une célèbre photographie du jour J sans nommer sa source, et un chatbot incarnant Anne Frank rompait la chronologie et le ton. Leur réponse n'est pas le refus mais l'interrogation disciplinée : les élèves doivent lire la production de l'IA comme une source, demander ce qui manque et la recouper. Les auteurs résument leur position en disant qu'il faut tenir assez au métier pour éprouver la machine.

Le biais opère aussi à travers ce qu'un modèle dira à qui. [[paternalistic-filter-llm-history-education|Popovici et al. (2026)]] ont audité 1 800 réponses de quatre LLM agissant comme tuteurs d'histoire sur la révolution roumaine de 1989. Les modèles refusaient ou adoucissaient leurs réponses différemment selon des personas d'élèves marginalisés, un schéma que les auteurs appellent un filtre paternaliste. Même le comportement de sécurité, selon leur analyse, peut reproduire le [[bias-mitigation|biais]] et l'[[equity-in-ai-education|inégalité épistémique]] à moins que les systèmes ne soient testés pour le traitement différencié plutôt que pour le préjudice agrégé.

## Finalités et pratiques des enseignants

[[moylan-history-teacher-identity-genai-2026|Moylan (2026)]] a interrogé cinq enseignants d'histoire en Colombie-Britannique quelques mois après le lancement de ChatGPT. Les enseignants ne décrivaient pas un manque de formation. Ils décrivaient une remise en question de la raison pour laquelle ils enseignent l'histoire. L'un traitait la pensée historique comme une compétence transférable pour juger les productions de l'IA ; un autre défendait la relation humaine du jugement ; d'autres insistaient sur le développement des capacités des élèves face au pouvoir des entreprises. Aucun n'a conclu que l'histoire était devenue obsolète. La plupart pensaient que l'IA générative augmentait la valeur de leur travail.

[[mierwald-hoins-history-teaching-genai-germany-2026|Mierwald et Hoins (2026)]] ont observé 12 enseignants d'histoire allemands pendant un pilote de quatre mois de la plateforme schulKI conforme à la protection des données. Les enseignants ont intégré GenAI dans quatre pratiques : préparer les cours et les supports, introduire les compétences liées à l'IA, intégrer l'outil dans les tâches historiques et gérer les exigences techniques de la classe. La plupart des usages restaient liés au programme, et couvrir le contenu et maintenir le contrôle demeuraient des préoccupations dominantes. Certains enseignants traitaient le modèle comme une source de contenu historique, tandis que d'autres demandaient aux élèves de comparer les réponses de l'IA avec les manuels. La réflexion sur la production de l'IA était présente mais inégale.

Le socle de preuves de ce travail est lui-même mince. [[jiang-ai-history-education-china-evidence-map-2026|Jiang et al. (2026)]] ont filtré une exportation bibliographique de 1 063 notices d'IA en éducation pour l'enseignement de l'histoire chinoise. Ils n'ont trouvé aucune étude directe de classe d'histoire dans le dépôt, seulement neuf notices avec un cadre explicite en Chine, à Hong Kong ou à Taïwan, et une étude de Guangzhou dans une recherche ciblée hors du dépôt. Leur cartographie est un avertissement sur les [[limitations-in-aied-research|limites de la recherche]] : les affirmations sur l'IA dans l'enseignement de l'histoire reposent souvent sur des preuves adjacentes plutôt que sur des études de classe.

Les enseignants travaillent aussi à travers les finalités de la discipline. Les participants de Moylan s'inquiétaient de l'[[assessment|évaluation]] et de l'[[academic-integrity|intégrité académique]], mais ces préoccupations se situaient derrière des questions de finalité. Mierwald et Hoins ont constaté que la compétence générique en IA et la [[ai-literacy|littératie en IA]] des élèves façonnaient ce que les enseignants pouvaient faire de l'outil. Ensemble, les deux études suggèrent que le développement professionnel devrait aborder les finalités de la discipline et pas seulement la mécanique des outils.

## Témoignage et conscience historique

Deux études muséales examinent le témoignage sur la Shoah médié par l'IA. [[leask-nally-ai-holocaust-testimony-museum-educators-2026|Leask et Nally (2026)]] ont interrogé huit éducateurs muséaux au Sydney Jewish Museum au sujet de la plateforme Dimensions in Testimony, qui utilise le traitement du langage naturel pour faire correspondre les questions du public à des extraits enregistrés de survivants. Les éducateurs enseignaient la construction de la plateforme avant de l'utiliser, donnaient une biographie de survivant et guidaient les élèves vers des questions courtes et chronologiques. Sans ce cadrage, les élèves posaient des questions superficielles et traitaient parfois le système comme une énigme. La plateforme pouvait abaisser le coût social de la question, mais ce sont les conservateurs qui choisissent quel extrait répond à une question.

[[donnelly-shaw-holocaust-ai-testimony-2026|Donnelly et Shaw (2026)]] ont étudié l'exposition Reverberations du même musée avec 47 futurs enseignants d'histoire en dernière année. Les conversations avec des survivants par IA comme le théâtre multimédia obtenaient les scores les plus élevés sur des concepts méta-historiques tels que l'importance historique et la perspective. Ils obtenaient les scores les plus bas sur les pratiques disciplinaires : aucun des deux formats ne montrait aux visiteurs comment les historiens sourcent, recoupent ou utilisent les artefacts comme preuves. La question du visiteur façonne désormais ce que le survivant semble dire, et certains visiteurs trouvaient l'échange inconfortable.

La leçon des deux études est que la proximité émotionnelle n'équivaut pas à la compréhension historique. Le témoignage par IA peut produire un fort sentiment d'[[empathy|empathie]] et de lien personnel, mais il a besoin d'un [[scaffolding|étayage]] explicite et d'une transparence institutionnelle. Les élèves devraient apprendre ce qui a été enregistré, comment les réponses sont appariées, ce que le conservateur a choisi et quelle preuve manque. Une [[reflection|réflexion]] après la visite compte davantage que la visite seule.

## Évaluation, enquête et littératie en IA

L'étude la plus ancienne du groupe anticipe le problème de l'évaluation. [[bertram-ai-history-education-cahist-2021|Bertram et al. (2021)]] ont demandé si la linguistique computationnelle pouvait noter les réponses écrites de 962 élèves de neuvième année sur la marche du 9 octobre 1989 à Leipzig. Un classifieur d'apprentissage automatique a atteint un accord substantiel avec des évaluateurs humains sur le contenu, bien qu'il fût plus faible sur les tâches interprétatives. L'étude est un cas de faisabilité, non un substitut au jugement d'expert. Elle montre comment l'écriture historique ouverte peut être évaluée à grande échelle et pourquoi l'étalon-or humain reste central.

Enseigner la littératie en IA dans un cours d'histoire exige plus qu'une exposition. [[dumancic-tool-to-method-ai-literacy-history-2026|Dumančič et Stickle (2026)]] ont suivi 15 étudiants de cycle supérieur dans un cours d'histoire russe de 14 semaines. Le cours passait d'une dissertation écrite sans IA, à une expérimentation guidée avec l'IA comme partenaire de réflexion, à une dissertation finale où l'usage était facultatif. Les étudiants évoluaient vers un usage spécifique à la tâche tout en gardant l'interprétation pour eux-mêmes. Environ un quart a choisi de ne pas utiliser l'IA pour la dissertation finale, ce que les auteurs traitent comme une marque de littératie en IA plutôt que comme une résistance.

Un cas scolaire aboutit à une conclusion similaire par l'autre versant. [[chen-ai-literacy-historical-inquiry-2026|Chen, Yan et Zheng (2026)]] ont suivi 12 élèves de septième année dans un projet d'enquête de six semaines sur la dynastie Qin avec le chatbot Doubao et des sources fournies par l'enseignant. Les élèves utilisaient leurs connaissances antérieures pour façonner les invites, vérifiaient les affirmations contre les manuels et des extraits de sources, et demandaient quelles perspectives manquaient. La plupart se décrivaient comme les décideurs finaux, mais un seul s'en remettait au modèle. L'étude, comme le cours ci-dessus, suggère que l'[[student-ai-interaction|interaction élève-IA]] compte surtout lorsque la tâche exige que les élèves défendent une interprétation.

La réflexion est le maillon le plus faible en pratique. [[rahmiyati-metacognitive-reflection-ai-history-learning-2026|Rahmiyati et al. (2026)]] ont interrogé des étudiants en enseignement de l'histoire en Indonésie et interviewé des étudiants et des enseignants. Les étudiants disaient savoir que les réponses de l'IA peuvent être peu fiables, mais leur pratique déclarée était plus faible, surtout pour ce qui est de réfléchir à l'effet de l'IA sur leur pensée et de déclarer son usage. Certains relisaient les sources et révisaient une opinion ; d'autres ne pouvaient pas expliquer un travail qui paraissait adéquat sur le papier. Les auteurs proposent un cycle de réflexion en six étapes et une grille à quatre niveaux, tous deux non testés, pour rendre le travail [[metacognition|métacognitif]] visible.

À travers ces études, la [[critical-ai-literacy|littératie critique en IA]] ressemble moins à une liste de contrôle qu'à la méthode historique appliquée à un nouveau type de source. Evers et al. adaptent SCIM-C aux productions de l'IA : résumer une réponse bornée, contextualiser sa production, inférer ce qui manque, suivre l'enquête et recouper les affirmations. Boadu et al. utilisent une philosophie autochtone pour demander qui est absent et quelles sources comptent. Dumančič et Stickle exigent des étudiants qu'ils réfléchissent à leurs invites et à leurs révisions. Dans chaque cas, la discipline fournit les critères, et l'outil est un objet d'enquête plutôt qu'un corrigé.

## Implications pour la pratique

- **Concepteurs de programmes.** Inscrivez la littératie en IA dans les unités d'histoire autour de la provenance, des perspectives manquantes, des citations inventées et des limites d'une réponse. N'ajoutez pas une formation générique à la sollicitation.
- **Enseignants.** Traitez les textes, images et témoignages produits par l'IA comme des sources à interroger. Demandez aux élèves ce qui manque, vérifiez les affirmations contre des sources nommées et exigez qu'ils expliquent leurs révisions.
- **Concepteurs d'évaluations.** Notez le processus autant que le produit : invites, vérifications de sources, annotation, contre-preuves, soutenance orale et réflexion. Une dissertation fluide n'est pas une preuve de pensée historique.
- **Formateurs d'enseignants et de facultés.** Modélisez l'expérimentation propre à la discipline, y compris le moment où il ne faut pas utiliser l'IA. Donnez aux enseignants le temps d'articuler la finalité de l'histoire avant d'adopter un outil.
- **Responsables institutionnels.** Financez l'accès et le soutien technique, fixez des règles claires de déclaration et de vérification, et traitez le refus différencié et le biais comme des défauts à auditer plutôt que comme des caractéristiques neutres.

## Idées fausses courantes

**« La pensée historique est obsolète quand l'IA peut écrire l'histoire. »** Les enseignants de l'étude de Moylan voyaient l'inverse : l'arrivée de l'IA générative rendait la pensée historique plus précieuse, pas moins. Les audits de modèles de Boadu et al. et d'Ammerer montrent pourquoi une production fluide a encore besoin du jugement disciplinaire.

**« Une image ou un survivant convaincant généré par l'IA est une preuve du passé. »** Les images d'Ammerer produisaient de l'atmosphère sans référents, et les deux études muséales ont constaté que le témoignage par IA obtenait de meilleurs scores sur les réponses émotionnelles et méta-historiques que sur le sourçage et le recoupement.

**« La littératie en IA est une compétence générique de sollicitation. »** Les études de classe adaptent la littératie en IA à l'histoire par la vérification des sources, la prise de perspective et la réflexion sur les preuves. Une liste de contrôle ne peut pas montrer à un élève quelle source manque ou si une inférence est fondée.

**« Les enseignants peuvent adopter l'IA sans changer leur pratique. »** Mierwald et Hoins ont constaté que GenAI entrait dans les routines existantes de préparation et de couverture du programme, tout en créant un nouveau travail technique et de nouvelles exigences de jugement. L'adoption est un changement dans la pratique d'enseigner l'histoire, pas un module qu'on branche.
