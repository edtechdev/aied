---
title: "Boîte à outils de recherche ES-LLMs"
type: resource
summary: "La boîte à outils de reproductibilité sous licence MIT pour l'architecture de tutorat ES-LLMs : règles pédagogiques, un banc d'essai de sécurité à 24 scénarios, un simulateur d'étudiants synthétiques, des grilles d'évaluation et un juge multi-LLM."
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
updated: "2026-11-28T18:30:00-05:00"
translation_of: resources/es-llms-toolkit
source_updated: "2026-11-28T05:20:00-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

**Boîte à outils de recherche ES-LLMs** est le dépôt officiel de reproductibilité de l'architecture de [[intelligent-tutoring|tutorat intelligent]] décrite dans [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]], qui sépare les [[pedagogy|décisions pédagogiques]] de la formulation d'une réponse. Le code est sous licence MIT et organisé comme une boîte à outils de recherche plutôt que comme un tuteur déployable : il contient l'orchestrateur à base de règles et les agents spécialisés, un banc d'essai de [[pedagogical-safety|sécurité pédagogique]] à 24 scénarios, un [[simulation|simulateur]] Monte Carlo avec quatre archétypes d'étudiants synthétiques, un juge multi-LLM doté d'une grille à sept dimensions, et les supports d'évaluation humaine utilisés dans l'article.

## Ce que vous pouvez en faire

Le dossier `benchmark` contient l'ensemble de sécurité à 24 scénarios, y compris des cas d'abus d'indices et de distraction hors sujet, au format JSON. Le `simulator` exécute de grands lots de sessions d'étudiants synthétiques à partir de paramètres BKT. Le dossier `evaluator` contient les invites du juge et un script pour noter les journaux de dialogue avec six modèles de pointe, tandis que `metrics` calcule l'efficacité des indices et le respect des contraintes. Le dossier `evaluation` contient la grille humaine, et le dossier `examples` inclut des scores d'experts anonymisés et la sortie de simulation. Un notebook Colab démontre le pipeline, et un bac à sable public est lié depuis le dépôt.

## À qui cela s'adresse

Aux chercheurs qui veulent reproduire ou contester les comparaisons de l'article, et aux développeurs qui construisent un tuteur [[llm|LLM]] fortement contraint et veulent un exemple concret d'orchestrateur déterministe à une seule étape de rendu. Les concepteurs pédagogiques peuvent lire les règles et les [[rubrics|grilles]] pour voir à quoi ressemble une politique de tutorat [[agentic-ai|multi-agents]] auditable, mais le dépôt n'est pas une application prête pour un cours.

## Remarques et réserves

La boîte à outils est un prototype de recherche, pas une intégration LMS ni un service de tutorat hébergé. L'exécuter exige Python et, pour le juge LLM et le moteur de rendu, des clés API de fournisseur ; la licence MIT couvre le code, pas l'usage des modèles. Le bac à sable et les données d'évaluation sont la publication des auteurs eux-mêmes, et le dépôt n'avait aucune version étiquetée et deux étoiles au 27 novembre 2026, alors traitez-le comme un paquet de reproductibilité précoce plutôt que comme un produit maintenu. Le banc d'essai et les grilles encodent les règles pédagogiques de cet article ; les utiliser pour juger un autre tuteur suppose que ces règles sont le bon étalon, ce qui est précisément la question qu'une évaluation séparée devrait tester.

## Concepts liés

[[intelligent-tutoring|Tutorat intelligent]], [[llm|grands modèles de langue]], [[agentic-ai|IA agentique]], [[knowledge-tracing|traçage des connaissances]], [[assessment|évaluation]], [[explainable-ai|IA explicable]]
