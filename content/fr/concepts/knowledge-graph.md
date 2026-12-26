---
title: "Graphe de connaissances"
created: "2026-08-09T16:55:17-04:00"
updated: "2026-12-25T23:03:30-05:00"
type: concept
foundations: [ai-education, curriculum-design]
technology: [generative-ai, intelligent-tutoring, knowledge-tracing, learning-analytics, llm, student-modeling]
confidence: high
translation_of: concepts/knowledge-graph
connected_resources: [context-aideatext]
source_updated: "2026-12-21T19:55:58-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
contributors: [editor]
ai_assist:
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-10"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-01"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
connected_concepts: [adaptive-learning, knowledge-tracing, intelligent-tutoring, cognitive-diagnosis, student-modeling, learning-analytics, curriculum-design, learning-design, generative-ai, llm, rag, agentic-ai, ai-technologies, recommender-systems-and-learning-paths]
connected_articles: [incipit-axiom-grounded-scaffolding-literary-creation-2026, ontology-layered-hybrid-knowledge-model-personalized-elearning-2026, learnity-graphs-lifelong-learning-framework-2026, veriforge-narrative-drafting-scaffolding-2026, quantum-education-its, multimodal-knowledge-graph-educational-reasoning, coursegraph-cs-course-comparison-2026, proprl-prerequisite-relation-learning, knowledge-gap-detection-ai-tas, visual-query-tracer-declarative-logic-learning, fair-explainable-edu-recommendations, hybrid-cf-kg-recommendation-multimodal-teaching-2026, xie-hillm-cd-2026, graph-its-adaptive-algorithms-2026, cogevol-learning-environment-generation-2026, ai-multifactorial-virology-lab-teaching-2026, segarra-student-misalignment-chatbot-2026, ben-chaabene-neuro-symbolic-synergy-education-survey-2026]
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **Graphe de connaissances (knowledge graph)** — une représentation structurée de concepts et de leurs relations, utilisée pour modéliser les connaissances d'un domaine, la compréhension de l'apprenant et les dépendances d'apprentissage dans les systèmes d'[[ai-education|IA en éducation]]. Les graphes de connaissances permettent aux systèmes d'IA de raisonner sur ce que les étudiants savent, ce qu'ils doivent apprendre ensuite, et sur la manière dont les concepts sont liés entre eux.

## Questions à examiner

- Un graphe de connaissances ne capte pas seulement des concepts, mais aussi leurs relations — prérequis, similarité, hiérarchie. Pourquoi savoir comment les concepts sont liés pourrait-il être plus utile à un système adaptatif qu'une liste plate de compétences ?
- À quoi ressemblent les relations de prérequis dans un domaine comme le vôtre ? Pouvez-vous penser à un sujet pour lequel les étudiants butent régulièrement parce qu'il leur manque un concept fondamental que le graphe révélerait ?
- Les graphes de connaissances servent à détecter les lacunes de connaissances — les cas où les [[learners|apprenants]] n'ont pas acquis les concepts fondamentaux. Comment la mise en évidence d'une telle lacune pourrait-elle changer ce qu'un tuteur d'IA décide d'enseigner ensuite ?
- Les graphes de connaissances peuvent être construits manuellement ou automatiquement par des LLM à partir de textes éducatifs. Quels sont les risques de laisser une IA construire la structure conceptuelle sur laquelle un tuteur raisonnera ensuite ?
- Si les graphes de connaissances fournissent la structure de domaine sur laquelle les agents d'IA raisonnent, qu'advient-il de la [[trust|confiance]] et de l'exactitude lorsque le graphe lui-même contient une erreur ou une relation biaisée ?
- Un graphe de connaissances est présenté comme l'ossature structurelle qui rend possible un diagnostic fin et des parcours personnalisés. Dans votre propre [[teacher-role|enseignement]] ou votre propre conception, que faudrait-il qu'un graphe de connaissances de votre discipline capte — et que laisserait-il de côté ?

## Introduction

Les graphes de connaissances constituent l'ossature structurelle de nombreux systèmes éducatifs intelligents. À la différence des listes plates de compétences ou de concepts, les graphes de connaissances captent les relations de prérequis, la similarité et l'organisation hiérarchique — autant d'éléments essentiels pour l'[[adaptive-learning|apprentissage adaptatif]], le [[knowledge-tracing|traçage des connaissances]] et la [[student-modeling|modélisation de l'apprenant]].

## Comment les graphes de connaissances sont utilisés en AIED

Les graphes de connaissances constituent un mécanisme structurel récurrent dans les [[research-methods-aied|recherches]] en AIED, au service de plusieurs rôles distincts :

- Les modèles de **[[knowledge-tracing|traçage des connaissances]]** utilisent des graphes de concepts pour propager les estimations de compétence des étudiants à travers les compétences apparentées, ce qui améliore la précision de prédiction lorsque les données sont peu nombreuses.
- Les systèmes de **[[student-modeling|modélisation de l'apprenant]]** exploitent les graphes de connaissances pour représenter ce que les apprenants savent d'une manière sémantiquement signifiante, ce qui rend possible un diagnostic fin.
- Les plateformes d'**[[adaptive-learning|apprentissage adaptatif]]** utilisent des graphes de prérequis pour séquencer les contenus et recommander des parcours de [[personalized-learning|apprentissage personnalisé]].
- **Le choix de l'algorithme sur le graphe change les résultats.** Dans G4L, la propagation de la maîtrise à travers un Evolving Knowledge Space Graph avec propagation bayésienne des connaissances a produit +24% de connaissances mesurées (0.717 → 0.887), contre +5% pour la Knowledge Space Theory et +1% pour le Weighted Distance Dependent Induction ([[graph-its-adaptive-algorithms-2026|Csépányi-Fürjes & Kovács, 2026]]).
- Les cadres de **[[cognitive-diagnosis|diagnostic cognitif]]** comme [[xie-hillm-cd-2026|HiLLM-CD]] construisent des arbres de concepts à partir de textes éducatifs à l'aide de LLM, ce qui supprime l'annotation manuelle.
- **Tutorat augmenté par un graphe de connaissances :** [[quantum-education-its|ITAS]] utilise un graphe de connaissances de concepts quantiques (avec des relations de prérequis explicites) pour piloter un système de tutorat multi-agents, parcourant le graphe pour sélectionner les sujets suivants lorsque la matière est contre-intuitive.
- **Modélisation des curricula et des cours :** [[coursegraph-cs-course-comparison-2026|CourseGraph]] compare les structures de cours d'informatique entre établissements à l'aide de représentations graphiques ; [[learnity-graphs-lifelong-learning-framework-2026|les graphes Learnity]] modélisent les parcours de [[lifelong-learning|formation tout au long de la vie]]. Un graphe de cours peut aussi ancrer l'enseignement lui-même : dans un module de laboratoire de virologie, l'assistant n'a répondu qu'à partir de ce graphe et a orienté les étudiants entre des paliers de pratique, et la classe redessinée a surpassé une classe inchangée, bien que les quatre composantes soient arrivées ensemble ([[ai-multifactorial-virology-lab-teaching-2026|Liu et al., 2026]]).
- **Apprentissage des relations de prérequis :** [[proprl-prerequisite-relation-learning|ProPrL]] apprend les [[recommender-systems-and-learning-paths|relations de prérequis]] entre concepts, formalisant les arêtes que les graphes de connaissances encodent.
- **La découverte de prérequis par apprentissage remplace les a priori d’experts.** [[xu-graph-knowledge-tracing-survey-2026|Xu et coll. (2026)]] constatent que les traceurs à graphes peuvent apprendre les prérequis à partir des données de réponse. GKT paramètre une matrice d’adjacence apprenable de bout en bout, SKT-L apprend les prérequis en s’entraînant, PKT applique une régularisation L1 pour retrouver des graphes de prérequis parcimonieux, évalués contre des structures de vérité de terrain via des scores F1, et le cadre bayésien variationnel de PSI-KT infère des graphes de prérequis dirigés mieux alignés sur les prérequis annotés par des humains que les modèles de référence.
- **Détection des lacunes de connaissances :** [[knowledge-gap-detection-ai-tas|la détection des lacunes de connaissances]] utilise un raisonnement fondé sur les graphes dans les assistants pédagogiques à base d'IA afin d'identifier les points où les apprenants n'ont pas les concepts fondamentaux.
- **Des graphes rédigés par les enseignants peuvent signaler un désalignement entre questions et activités.** Dans une unité d'ingénierie de quatrième année, Segarra Montesinos et Smits (2026) ont associé les questions de chatbot de 61 étudiants à des composantes de connaissances et les ont comparées à celles que le matériel actuel était censé enseigner ([[segarra-student-misalignment-chatbot-2026|Segarra Montesinos & Smits, 2026]]). Le détecteur fondé sur le graphe atteignait un F1 de 0,8583 à 0,035 seconde par requête, et son score signé désignait des prérequis manquants ou un contenu ultérieur prématuré pour un suivi par l'enseignant.
- **Raisonnement [[multimodal|multimodal]] et explicable :** les [[multimodal-knowledge-graph-educational-reasoning|graphes de connaissances multimodaux]] étendent la structure de graphe à travers les modalités de contenu ; les [[fair-explainable-edu-recommendations|recommandations équitables et explicables]] combinent des plongements issus de graphes de connaissances avec une modélisation séquentielle (un cadre hybride HKG-GRU).
- **Graphes structurés pédagogiquement pour la recommandation de ressources :** [[hybrid-cf-kg-recommendation-multimodal-teaching-2026|Liu, Sun & Song (2026)]] décomposent chaque entité de ressource pédagogique en quatre dimensions pédagogiques (contexte d'enseignement, niveau cognitif, caractéristique technologique, adaptabilité culturelle), calculent une similarité sémantique dépendant de l'utilisateur sur ces dimensions, et la fusionnent avec le filtrage collaboratif via un coefficient sensible à la compétence et à la progression — encodant la [[pedagogy|structure pédagogique]] directement dans le signal de recommandation plutôt qu'en traitant les ressources comme de simples articles de consommation.
- **Bases de connaissances à base d'ontologies :** [[ontology-layered-hybrid-knowledge-model-personalized-elearning-2026|Ivanova (2026)]] propose une architecture de base de connaissances hybride et stratifiée fondée sur la logique de descriptions, qui remplace les modèles classiques d'ITS à ontologie unique par des **systèmes d'ontologies mises en correspondance** — en y ajoutant des connaissances implicites procédurales (à base de règles), probabilistes/floues et extraites par apprentissage automatique — ainsi qu'un cadre de métadonnées pour décrire, découvrir et réutiliser les ontologies éducatives.
- **[[scaffolding|Étayage]] et écriture :** [[veriforge-narrative-drafting-scaffolding-2026|Veriforge]] et le [[visual-query-tracer-declarative-logic-learning|traçage visuel de requêtes]] appliquent une structure fondée sur les graphes à la rédaction narrative et à l'apprentissage de la logique déclarative.
- **Graphes littéraires curatés par des humains, et ce qu'un audit expose :** [[incipit-axiom-grounded-scaffolding-literary-creation-2026|Incipit]] met en graphe des prémisses littéraires — 1,455 enregistrements d'axiomes, 1,464 correspondances vers 149 œuvres, et 472 relations typées — avec des [[llm|modèles de langue]] proposant des formulations candidates que des curateurs humains ont sélectionnées et fondées. Son audit recalculé est aussi instructif que sa structure. Chaque point d'ancrage se résout et aucun doublon ni auto-lien ne subsiste, et pourtant 1,448 des 1,455 axiomes correspondent à exactement une œuvre (la réutilisation entre œuvres est donc rare), la taxonomie de contextes ne parvient pas à séparer ses deux types de contextes, et aucun enregistrement de provenance ne survit, ce qui laisse l'instantané incapable de reconstruire son propre pipeline. La validité structurelle n'est pas la qualité interprétative, et un graphe curaté sans provenance ne peut être ni audité ni rafraîchi.

## Construction de graphes de connaissances pilotée par les LLM

Des travaux récents explorent l'utilisation des [[llm|LLM]] pour construire automatiquement des graphes de connaissances à partir de contenus éducatifs. Le cadre [[xie-hillm-cd-2026|HiLLM-CD]] emploie des pipelines multi-agents à base de LLM pour générer des liens exercice-concept et des arbres de concepts hiérarchiques, réduisant la dépendance à l'annotation experte. Cela rejoint les applications plus larges de l'[[generative-ai|IA générative]] à la conception de programmes et à l'organisation automatisée des contenus, ainsi que la [[rag|génération augmentée par la recherche documentaire]], où une connaissance structurée en graphe peut améliorer la qualité de la recherche par rapport à une recherche par similarité plate.

## Relations avec d'autres concepts

Combiner les LLM avec des graphes de connaissances et l'informatique affective est proposé comme une voie vers des tuteurs à la fois explicables et attentifs sur le plan émotionnel. [[ben-chaabene-neuro-symbolic-synergy-education-survey-2026|Ben Chaabene et Hammami (2026)]] ont passé en revue 89 études sur la synergie technologique, les métriques d'évaluation et les lacunes en équité et en explicabilité, concluant que les systèmes hybrides améliorent l'interprétabilité, l'engagement et la personnalisation tout en manquant de modélisation métacognitive et de repères affectifs standardisés. Ils proposent trois métriques composites et recommandent un entraînement fédéré préservant la vie privée ainsi que des normes de gouvernance partagées. La revue illustre les métriques par des exemples travaillés plutôt que par des résultats d'apprentissage validés.

Les graphes de connaissances sont liés au [[learning-design|design pédagogique]] (définir quoi enseigner), à la [[curriculum-design|conception de programmes]] (comment le séquencer) et aux [[learning-analytics|analytiques de l'apprentissage]] (extraire des informations des données d'interaction des étudiants). Ils sont fondamentaux pour les systèmes de [[intelligent-tutoring|tutorat intelligent]], qui ont besoin de représentations structurées des domaines éducatifs. À mesure que les agents d'IA se généralisent dans l'éducation, les graphes de connaissances fournissent la structure de domaine sur laquelle raisonnent les [[agentic-ai|systèmes agentiques]] — un schéma observé dans [[quantum-education-its|ITAS]] et dans les assistants pédagogiques de détection des lacunes de connaissances.

## Implications pour la pratique

**Pour les enseignants**

- Demandez à quoi sert le graphe avant de demander s'il est exact : recommandation, séquencement des prérequis ou diagnostic. Les données probantes diffèrent fortement selon l'usage, et le séquencement des prérequis porte le résultat le plus solide.
- Quand un outil revendique un séquencement adaptatif, demandez la comparaison mesurée contre une base non adaptative plutôt qu'une description de la structure de connaissances.
- Attendez-vous à une faible réutilisation entre œuvres, et traitez un graphe dont les entités correspondent une à une à des sources uniques comme un catalogue avec des arêtes plutôt que comme une carte intégrée.

**Pour les développeurs**

- Traitez l'algorithme de propagation comme une décision de conception de premier ordre et déclarez l'algorithme comme partie de l'intervention ; l'écart de +24 % contre +5 % lui est attribuable.
- Auditez au-delà de la résolvabilité. Testez si les catégories sont séparables et si les entités sont réutilisées entre œuvres, car la propreté structurelle coexiste systématiquement avec une minceur pédagogique.
- Validez le graphe contre les résultats d'apprentissage, non contre les statistiques du graphe.

**Pour les chercheurs**

- Rapportez les contrastes graphe-référence au niveau de l'algorithme. « Fondé sur un graphe de connaissances » n'est pas un traitement ; la stratégie de parcours l'est.
- Rapportez les correspondances axiome-source et la séparabilité des taxonomies en même temps que la précision et le rappel, puisque les défaillances d'audit observées ici étaient invisibles aux métriques graphiques conventionnelles.

## Idées fausses courantes

**« Un graphe de connaissances est une carte conceptuelle avec un meilleur outillage. »** La prétention distinctive est relationnelle et computationnelle : un graphe est utile parce que les prérequis, la similarité et la hiérarchie sont explicites au point qu'un algorithme peut les parcourir, et non parce qu'il dessine des nœuds reliés. La question opérationnelle qui compte le plus est de savoir quel algorithme de parcours ou de propagation s'exécute sur le graphe, car ce choix est là où vit réellement l'effet pédagogique.

**« C'est posséder le graphe qui améliore les résultats. »** C'est l'algorithme appliqué au graphe qui change le résultat. Dans G4L, la propagation de la maîtrise à travers un graphe évolutif d'espaces de connaissances avec propagation bayésienne a produit **+24 % de connaissances mesurées** (0,717 → 0,887), contre **+5 %** pour une comparaison fondée sur les espaces de connaissances. Même idée générale d'un espace de connaissances structuré, résultat matériellement différent selon la méthode de propagation. Acheter ou construire un graphe est le début du problème de conception, non sa solution.

**« Un graphe construit par LLM qui passe un audit structurel est un graphe validé. »** La validité structurelle et la validité pédagogique se séparent exactement de cette manière. L'audit recalculé d'un tel graphe a trouvé que chaque extrémité se résout et qu'il ne reste aucun doublon ni auto-lien — une structure propre — et pourtant 1 448 de ses 1 455 axiomes correspondent à exactement une œuvre, si bien que la réutilisation entre œuvres est rare, que sa taxonomie de contextes ne sépare pas ses deux types de contexte et que ses affirmations centrales restent non prouvées. Les liens morts et les doublons sont les défaillances qu'un audit automatisé attrape ; la réutilisation mince et les catégories indifférenciées sont celles qu'il laisse passer.
