---
title: "EmbedMy Lesson"
created: "2026-12-13T14:30:00-05:00"
updated: "2026-12-13T14:30:00-05:00"
type: resource
summary: "Une application et un connecteur open source pour ChatGPT, Claude et Grok qui transforme une leçon décrite en activité H5P jouable — parmi 55 types de contenu — dans la réponse de la conversation, et renvoie un fichier .h5p pour Moodle ou WordPress."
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
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
source_updated: "2026-12-13T09:17:40-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [formative-assessment, learning-design, generative-ai, llm]
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

**EmbedMy Lesson** place la création de contenus H5P à l'intérieur d'une conversation avec une IA. Décrivez un quiz, une vidéo interactive ou un scénario à embranchements : la réponse contient une activité fonctionnelle qui se joue sur place, plus un fichier `.h5p` à déposer dans Moodle, WordPress ou tout autre site H5P. Il fonctionne comme connecteur pour ChatGPT, Claude et Grok ; l'adresse d'une conversation qui accepte des connecteurs personnalisés est `https://mcp.embed-my.org/mcp`.

## Ce que vous pouvez en faire

**Créez une [[formative-assessment|évaluation]] sans installer H5P.** Une activité H5P exige normalement un site H5P sur lequel la rédiger. Ici, l'activité est écrite par la conversation et construite dans le navigateur : un quiz de cinq questions, un exercice de glisser-déposer de mots, un jeu de cartes de dialogue ou un livre interactif arrive dans la réponse sans rien à héberger. L'application connaît 55 types de contenu H5P, les demande par leur nom ou en choisit un à partir d'une description.

**Transformez votre propre matériel en activité.** Le point de départ peut être un sujet, un texte collé, un PDF ou une vidéo de YouTube ou Vimeo. Pour une vidéo, la conversation ne regarde pas le clip : vous indiquez sa durée et ce qu'il dit, et elle place des questions à des moments que vous vérifiez ensuite en déroulant l'activité.

**Emportez le résultat ailleurs.** Chaque carte télécharge un paquet `.h5p` standard, si bien qu'un artefact créé dans une conversation peut être diffusé via la [[learning-design|conception de cours]] et le LMS de l'établissement.

**Itérez en demandant.** « Rends la deuxième question plus facile » produit une nouvelle carte avec l'activité modifiée plutôt qu'une session d'éditeur.

## À qui cela s'adresse

Aux enseignants et concepteurs pédagogiques qui veulent une interactivité de type H5P sans serveur, sans installation d'extension et sans apprendre un éditeur H5P. Il convient aussi à quiconque utilise déjà l'[[generative-ai|IA générative]] pour son matériel de cours et veut une sortie dans un format portable plutôt qu'un mur de texte. Une application de conversation acceptant des connecteurs est le seul prérequis, et cet abonnement en est le coût réel.

## Remarques et réserves

Il est gratuit, sous licence MIT et ne demande aucun compte ; le site indique que les fichiers restent sur l'appareil et que le serveur ne conserve rien, avec les détails sur sa page de confidentialité. L'affirmation d'efficacité — qu'environ 70% d'une activité est écrite par la construction dans le navigateur, 1,730 tokens contre 5,680 pour la même leçon demandée simplement — est la mesure du projet lui-même sur la sortie du [[llm|modèle]], utile comme orientation plutôt que comme référence. Les questions générées sont celles de la conversation : chaque activité doit donc être vérifiée avant que les apprenants la rencontrent. Les paquets sont construits avec les bibliothèques H5P actuelles et exigent Moodle 4.5.11, 5.0.7, 5.1.4 ou ultérieur, ou l'extension H5P pour WordPress 1.17 ou ultérieure. Le site n'est pas affilié à H5P Group.

## Concepts liés

- [[formative-assessment]]
- [[learning-design]]
- [[generative-ai]]
- [[llm]]
