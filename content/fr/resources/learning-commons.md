---
title: "Learning Commons"
created: "2026-11-04T19:42:56-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: resource
summary: "Infrastructure d'IA ouverte pour les produits éducatifs : un graphe de connaissances des référentiels et des programmes, des évaluateurs pour noter les sorties de LLM, des agent skills agnostiques du modèle pour les workflows enseignants, et Curriculum Sync pour charger des programmes dans un système de gestion de l'apprentissage."
url: https://learningcommons.org/
source_code: https://github.com/learning-commons-org
author: "Learning Commons"
author_url: https://learningcommons.org/about-us/
resource_type: [collection of tools, dataset or benchmark, agent skill]
access: [free with account]
license: "Code MIT (Knowledge Graph, Evaluators) and Apache-2.0 (Agent Skills); educational datasets licensed per publisher and per dataset"
last_verified: "2026-12-17"
foundations: [curriculum-design]
technology: [open-source]
audience: [software developers, educational technology developers, curriculum designers]
level: [k 12]
confidence: high
translation_of: resources/learning-commons
source_updated: "2026-12-17T13:51:04-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-04"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
connected_concepts: [curriculum-design, open-source, educational-nlp, agentic-ai, edtech-platform, llm]
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

**Learning Commons** publie trois outils ouverts pour poser des fonctionnalités d'IA sur un contenu de programme réel — un **[[knowledge-graph|graphe de connaissances]]** des référentiels académiques, des programmes et de la recherche en science de l'apprentissage, une bibliothèque d'**Evaluators** pour juger le texte généré, et des **[[agentic-ai|Agent Skills]]** agnostiques du modèle pour les workflows enseignants courants — et exploite une plateforme qui ajoute Curriculum Sync pour charger des programmes dans un [[edtech-platform|système de gestion de l'apprentissage]].

## Ce que vous pouvez en faire

**Aligner un contenu généré sur un référentiel.** Le Knowledge Graph modélise les référentiels, les [[curriculum-design|programmes]] et la recherche comme des entités et des relations sous un schéma partagé. Un produit peut chercher le référentiel auquel un item devrait s'aligner, parcourir les relations de prérequis ou ancrer le contenu d'un tuteur dans le programme qu'il est censé enseigner, sans construire ni maintenir son propre pipeline de données.

**Noter la sortie générée avant que les étudiants ne la voient.** Les **Evaluators** mesurent des attributs de la [[llm|sortie d'un LLM]] — complexité textuelle, [[feedback|la rétroaction]], alignement sur les référentiels et compétences durables — et sont livrés sous forme de SDK Python et TypeScript sur npm et PyPI. En pratique, ils fonctionnent comme une vérification de régression lorsqu'un prompt ou un modèle change, comme une comparaison entre modèles candidats, ou comme un filtre sur les items et les explications générés.

**Empaqueter un workflow enseignant avec des Agent Skills.** Learning Commons publie des [Agent Skills](https://github.com/learning-commons-org/agent-skills), des compétences ouvertes et agnostiques du modèle qui aident les assistants d'IA à produire des supports pédagogiques alignés sur les référentiels pour le K-12, en regroupant instructions, références et [[guardrails|garde-fous]] pour un workflow enseignant précis. La série actuelle couvre cinq tâches : générer un court contrôle de compréhension en mathématiques, auditer et corriger un plan de cours existant par rapport aux référentiels qu'il cite, différencier une leçon en trois niveaux de maîtrise (inférieur, conforme, supérieur), créer un plan de cours aligné sur les référentiels, et préparer un enseignant à anticiper les difficultés des élèves dans une leçon existante. Les skills utilisent le format ouvert Agent Skills — installables avec `npx skills add learning-commons-org/agent-skills` et utilisables dans Claude Code, Cursor ou Codex — et peuvent s'appuyer sur le Knowledge Graph via un serveur MCP facultatif. Le dépôt contient des grilles d'évaluation dans `evals/`, et la [documentation](https://docs.learningcommons.org/agent-skills/understanding-agent-skills/introduction) explique les skills et leurs cas d'usage ; les compétences et grilles initiales ont été codéveloppées avec Anthropic.

**Déplacer un programme dans un système de gestion de l'apprentissage.** Curriculum Sync est l'étape de la plateforme qui transforme une carte de référentiels en quelque chose qu'un cours peut réellement utiliser dans le SGA.

## À qui cela s'adresse

Aux développeurs qui intègrent des fonctions d'IA dans des produits de programme et d'[[assessment|évaluation]], et aux équipes chargées des programmes ou des référentiels qui fournissent les données auxquelles ces produits s'alignent. Les [[teacher-role|enseignants]] peuvent utiliser les Agent Skills seuls, mais le cadrage du dépôt lui-même est celui d'une infrastructure pour ceux qui livrent des outils.

## Remarques et réserves

Le fait d'être [[open-source|open source]] ne rend pas les données ouvertes. Le code du Knowledge Graph et des Evaluators est sous MIT et celui des Agent Skills sous Apache-2.0, tandis que chaque jeu de données porte sa propre étiquette d'accès — Open, Open + Gated ou Gated — et les contenus Gated ne sont pas couverts par les licences ouvertes que cite le dépôt ; vérifiez donc le catalogue avant de présumer d'un droit de réutilisation. Le contenu des prompts des évaluateurs est CC BY 4.0, mais les corpus annotés CLEAR et PERSUADE 2.0 qu'il utilise sont sous CC BY-NC-SA 4.0. La plateforme et les jeux de données qui la sous-tendent exigent un compte.
