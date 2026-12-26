---
title: "DeepTutor"
created: "2026-09-20T17:30:00-04:00"
updated: "2026-12-25T23:03:30-05:00"
type: resource
summary: "Open DeepTutor est un espace de travail d'apprentissage agentique open source et local-first pour le tutorat, la prise de notes, les parcours de maîtrise, la lecture et la pratique, avec une mémoire d'apprenant inspectable et une recherche multi-moteurs."
url: https://deeptutor.info/
source_code: https://github.com/HKUDS/DeepTutor
author: "HKU Data Intelligence Lab (HKUDS)"
resource_type: [ai tutor, developer tool, collection of tools, agent skill]
access: [free]
license: "Apache 2.0"
last_verified: "2026-12-20"
foundations: [agentic-ai, ai-literacy]
pedagogy: [mastery-learning, self-regulated-learning, scaffolding]
technology: [intelligent-tutoring, personalized-learning, rag, llm]
assessment: [automated-question-generation]
level: [higher ed]
audience: [instructors, learners, researchers, instructional designers, educational technology developers]
confidence: high
connected_resources: [openmaic]
translation_of: resources/deeptutor
source_updated: "2026-12-20T06:55:36-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
contributors: [editor]
ai_assist:
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-10"
    agent: hermes-agent
connected_articles: [zhao-deeptutor-agentic-personalized-tutoring-2026]
connected_concepts: [agentic-ai, intelligent-tutoring, personalized-learning, rag, open-source, mastery-learning, knowledge-tracing, automated-question-generation]
connected_videos: [deeptutor-ollama-lifelong-tutoring]
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

**DeepTutor** — désormais distribué sous le nom **Open DeepTutor** — est l'implémentation open source et local-first du cadre de tutorat évalué dans [[zhao-deeptutor-agentic-personalized-tutoring-2026|l'étude DeepTutor]], et il a largement dépassé la portée de cet article pour devenir un espace de travail d'apprentissage natif pour agents. Le site du projet est deeptutor.info et le code source est sur GitHub. Le tutorat, la génération de questions, la pratique vers la maîtrise, la lecture et les carnets partagent un même moteur et un même contexte de session, si bien que le profil d'apprenant construit pendant la résolution de problèmes conditionne les explications et les exercices qui suivent.

## Ce que vous pouvez en faire

Huit espaces organisent l'espace de travail : Workspaces, Chat, Calendar, Notebook, Learning et Resources suivent l'espace de travail actif, tandis que Partners et Personalization appartiennent au compte. Chat fait tourner une même boucle d'agent sur des modes qui incluent Chat, Ask Questions, Quiz, Research, Visualize et Solve, en s'appuyant sur des bases de connaissances réutilisables, des livres, des carnets, des banques de questions, des personas et des compétences. Learning réunit Books, Mastery Paths, Reading et Practice, avec des conversations liées à l'activité et les preuves de maîtrise rattachées à une carte de points de connaissance. Notebook — l'espace Co-Writer renommé — transforme les sources en pages et en blocs ; les apprenants peuvent importer du texte Word, Markdown ou PDF, discuter d'un passage avec l'assistant Dito intégré au carnet, insérer des enregistrements depuis Favorites, et exporter des pages en Markdown ou Word ou exporter des cartes mémoire vers Anki.

Les bases de connaissances fondent les réponses sur des citations liées aux sources. Chaque base peut utiliser LlamaIndex, PageIndex, GraphRAG, LightRAG, LightRAG Server, WeKnora, Tencent IMA, MarginNote 4, Kiwix ou un coffre Obsidian relié. La mémoire est inspectable plutôt qu'opaque : les traces L1, les faits L2 et la synthèse L3 sont visibles et modifiables, avec un Memory Graph reliant chaque résumé aux preuves qui le fondent. Les Partners et les sous-agents peuvent consulter des agents actifs comme Claude Code, Codex et Grok CLI, ou lancer des Partners persistants avec leur propre mémoire, leurs ressources et leurs canaux de messagerie. Un binaire `deeptutor` expose un REPL de terminal et une interface native pour agents, et des compétences peuvent être installées depuis les registres EduHub et ClawHub aux côtés de personas, de services MCP et d'applications CLI.

## À qui cela s'adresse

Aux enseignants et chercheurs de l'enseignement supérieur et aux apprenants autodirigés qui veulent un espace de travail de [[intelligent-tutoring|tutorat intelligent]] local-first avec une mémoire d'apprenant lisible, ainsi qu'aux développeurs qui construisent sur le même moteur. Les institutions qui doivent garder les données d'apprentissage et l'accès aux modèles en local peuvent l'exécuter avec leurs propres clés de fournisseur. Les installations depuis les sources utilisent Python 3.11–3.14 et Node.js 22 LTS ; les versions de bureau intègrent le moteur, et les voies PyPI et Docker sont documentées sur deeptutor.info.

## Remarques

Sous licence Apache 2.0, en version 1.7.7 à décembre 2026 (publiée le 12 décembre), avec environ 68 000 étoiles GitHub selon le site du projet. La série 1.7 a ajouté l'installation modulaire, l'espace d'apprentissage remanié, les blocs de carnet avec Dito, les leçons vidéo narrées, les aperçus de PDF cités, les files de suivi et l'import Markdown/PDF dans les carnets. L'évaluation publiée qui le soutient — 10,8 % d'amélioration moyenne sur les métriques personnalisées par rapport à de solides lignes de base et 29,4 % de raisonnement agentique général plus fort sur cinq modèles de référence, sur le benchmark TutorBench — est résumée sur [[zhao-deeptutor-agentic-personalized-tutoring-2026|la page de l'article]], dont les limites s'appliquent également ici. Comme pour toute pile IA open source, vous fournissez les clés des fournisseurs de modèles ; les versions d'aperçu de bureau pour Windows ne sont pas signées et peuvent déclencher un avertissement SmartScreen, et les mainteneurs affirment qu'il n'existe pas de produit en ligne payant.
