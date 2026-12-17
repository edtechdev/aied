---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-04T10:43:15-05:00"
translation_of: resources/skillnet
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
type: resource
summary: "Créateur de cours auto-hébergé et open source qui transforme un sujet ou des documents téléversés en leçons, exercices, tuteur ancré dans les sources et interfaces générées à la volée avec OpenUI."
url: https://skillnet.es/
source_code: https://github.com/ANFAIA/SkillNet
author: "ANFAIA"
author_url: https://skillnet.es/
resource_type: [custom app builder, application, ai tutor, developer tool]
access: [free]
license: "Apache-2.0"
last_verified: "2026-12-04"
technology: [adaptive-learning, generative-ai, personalized-learning, open-source]
level: [higher ed, adult learning]
audience: [instructors, learners, educational technology developers]
confidence: high
connected_concepts: [adaptive-learning, generative-ai, personalized-learning, open-source]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

**SkillNet** est un système de cours adaptatif [[open-source|open source]] du projet ANFAIA, publié sous Apache 2.0 et exécuté sur votre propre infrastructure avec Docker. Vous lui donnez un sujet ou vous téléversez des documents PDF, DOCX, Markdown ou TXT ; il construit un cours avec des leçons et des exercices, le dote d'un tuteur qui recherche les sources inscrites et renvoie leur provenance, et enregistre les inscriptions, les tentatives et la maîtrise. Le site présente la version comme en cours de développement.

## Ce que vous pouvez en faire

La partie distinctive est l'interface. SkillNet compose chaque expérience d'apprentissage avec [OpenUI](https://github.com/thesysdev/openui), un cadre d'interface générative dont le langage OpenUI Lang est un format compact et orienté flux pour le balisage d'interface émis par le modèle ; une bibliothèque de composants est transformée en instructions de prompt, et un moteur de rendu dessine le résultat à mesure que les tokens arrivent. SkillNet épingle les vrais paquets, `@openuidev/react-lang@0.2.9` et `@openuidev/lang-core@0.2.10`, à des versions exactes, génère le prompt à partir de son propre catalogue de composants d'interface lors d'une étape de build, et rend le dialecte renvoyé sur des composants qu'il enregistre lui-même. Son document d'adaptation maintient la couche réactive éteinte : pas de fournisseur d'outils, pas d'actions, pas de mises à jour d'état renvoyées au modèle, de sorte que les interfaces varient selon l'apprenant mais ne dialoguent pas entre elles. Les composants d'apprentissage viennent d'un sous-ensemble épinglé de Didact, une bibliothèque de composants React conçue pour l'enseignement. Lorsque des fournisseurs sont configurés, il génère aussi des podcasts, des infographies, des diaporamas et des vidéos narrées, et une API REST ainsi que des adaptateurs A2A et MCP optionnels permettent à d'autres outils de le piloter.

## À qui il s'adresse

Aux équipes d'[[adaptive-learning|apprentissage adaptatif]] qui veulent inspecter et héberger toute la pile plutôt qu'appeler une API ; aux enseignants et concepteurs de cours qui préfèrent téléverser leurs propres supports plutôt que partir d'un modèle vierge ; et aux développeurs intéressés par l'[[generative-ai|interface générative]] comme patron de travail, puisque c'est un produit d'apprentissage publié qui rend des interfaces générées par le modèle plutôt que du texte généré par le modèle. Il convient aussi à l'intégration de nouveaux collaborateurs, que le site cite aux côtés des salles de classe et de l'étude individuelle.

## Notes et réserves

L'auto-hébergement est le modèle d'accès : le logiciel est gratuit, mais l'inférence du modèle est à votre charge, via un fournisseur compatible OpenAI ou un modèle local. OpenUI se trouve sur une API 0.2.x dont ses propres intégrateurs attendent la rupture, ce qui explique que SkillNet épingle des versions exactes et maintienne un test de dérive. La désactivation de la couche réactive est une limite réelle pour la [[personalized-learning|personnalisation]] : le système peut changer l'interface qu'un apprenant voit, non le laisser agir à travers elle et renvoyer cette action. La formulation du site est que bien générer des expériences interactives reste coûteux et lent, et que les premiers exemples sont des démonstrations et non une capacité générale.

## Concepts liés

- [[generative-ai|IA générative]]
- [[adaptive-learning|Apprentissage adaptatif]]
- [[personalized-learning|Apprentissage personnalisé]]
- [[open-source|Open source]]
