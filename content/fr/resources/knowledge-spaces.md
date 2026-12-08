---
title: "Knowledge Spaces"
type: resource
summary: "Une suite gratuite de dix compétences d'agent Claude Code sous licence MIT qui transforme les supports de cours en graphe de connaissances de la Knowledge Space Theory, en évaluations adaptatives et en plans d'enseignement personnalisés."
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
updated: "2026-11-28T18:30:00-05:00"
translation_of: resources/knowledge-spaces
source_updated: "2026-11-27T14:35:00-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

**Knowledge Spaces** est une suite de dix compétences d'agent Claude Code du Vanderbilt Data Science Institute qui met en œuvre un pipeline complet de Knowledge Space Theory sur les supports d'un cours. Donnez-lui un syllabus, un manuel ou un référentiel de normes, et les compétences extraient des unités de connaissance atomiques, proposent des relations de prérequis, construisent les états de connaissance réalisables, puis utilisent cette structure pour l'évaluation adaptative et la planification de l'enseignement. La sortie est un [[knowledge-graph|graphe de connaissances]] au format JSON.

## Ce que vous pouvez en faire

Quatre phases organisent les compétences. L'analyse de domaine extrait les items et décompose les objectifs d'apprentissage ; la construction de la structure bâtit la relation de prérequis et énumère les états réalisables, les franges et les parcours d'apprentissage ; l'application couvre l'évaluation adaptative avec BLIM ou PoLIM, la génération de supports personnalisés et la planification de cours juste-à-temps ; la maintenance met la structure à jour quand un [[curriculum-design|programme]] change. Une compétence de validation vérifie les propriétés mathématiques et pédagogiques avant que la structure soit utilisée. Le projet ancre le pipeline dans la Knowledge Space Theory, la KST fondée sur les compétences, l'analyse formelle de concepts et l'Evidence-Centered Design, avec une bibliographie de plus de 60 références.

## À qui cela s'adresse

Aux enseignants qui veulent voir la structure de prérequis derrière un cours, aux [[learning-design|concepteurs pédagogiques]] qui construisent des parcours [[adaptive-learning|adaptatifs]], et aux développeurs qui ont besoin d'un modèle fondé sur des principes plutôt que d'un étiquetage ad hoc. Les chercheurs peuvent utiliser le pipeline pour générer des structures à étudier, mais doivent traiter les graphes obtenus comme des hypothèses plutôt que comme des modèles de domaine validés.

## Remarques et réserves

Le dépôt est sous licence MIT et libre à cloner, mais ce n'est pas un outil autonome : il exige la CLI Claude Code et Python 3.9 ou ultérieur, et l'usage des compétences consomme de l'usage de modèles Anthropic, si bien que le logiciel est gratuit mais pas l'inférence. Claude joue le rôle d'expert du domaine lorsqu'il propose des prérequis, et la compétence de validation vérifie des propriétés mathématiques et pédagogiques internes, pas si ces relations sont correctes pour un programme donné ; un enseignant doit encore examiner le graphe. Le projet est jeune — trois commits, aucune version publiée, et 35 étoiles et 5 forks au 27 novembre 2026 — et ses propres notes de contribution listent la validation empirique sur de vraies données étudiantes et l'intégration LMS comme travail restant à faire.

## Concepts liés

[[adaptive-learning|Apprentissage adaptatif]], [[knowledge-graph|graphe de connaissances]], [[assessment|évaluation]], [[personalized-learning|apprentissage personnalisé]], [[learning-analytics|analytique de l'apprentissage]], [[curriculum-design|la conception de programme d'études]], [[intelligent-tutoring|tutorat intelligent]]
