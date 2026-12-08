---
title: "Vibe-Coding Center"
created: "2026-11-13T20:20:00-05:00"
updated: "2026-11-29T11:25:55-05:00"
type: resource
summary: "Un guide de terrain pour les éducateurs qui veulent construire un site éducatif statique avec un assistant de codage IA : quatre fichiers d'instructions Markdown pour la conception, la sécurité, la vie privée des étudiants et la réparation, plus une bibliothèque de skills prêts pour un agent et un lot téléchargeable."
url: https://mguhlin.github.io/vcc/
source_code: https://github.com/mguhlin/vcc
author: "Miguel Guhlin"
resource_type: [agent skill, ebook or guide, collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-11-24"
foundations: [ai-literacy, learning-design, design-thinking]
technology: [generative-ai, open-source, vibe-coding]
ethics: [accessibility, privacy]
audience: [instructors, instructional designers, faculty developers]
level: [k 12, higher ed]
connected_resources: [vibes-diy, fpds-apps-and-resources]
translation_of: resources/vibe-coding-center
source_updated: "2026-11-24T09:45:00-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-13"
    agent: hermes-agent
connected_concepts: [vibe-coding, ai-literacy, accessibility, learning-design, design-thinking, generative-ai, privacy]
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

**The Vibe-Coding Center** est le guide de terrain gratuit de Miguel Guhlin pour un [[teacher-role|enseignant]] qui veut [[vibe-coding|vibe-coder]] un petit site éducatif statique avec un assistant de codage IA — un ticket de sortie, un quiz, un portfolio de classe — sans y joindre une clé d'API exposée ni des données d'étudiants.

## Ce que vous pouvez en faire

Quatre fichiers d'instructions portent les conseils : `WEB_DESIGN.md`, `EDU_COMPLIANCE.md`, `securevcc.md`, et un quatrième guide plus récent, Vibe-Code Rescue, pour stabiliser un projet qui ne cesse de casser. Téléchargez-les dans la racine d'un projet, accompagnés d'un `PROJECT_BRIEF.md` rempli qui consigne ce que vous construisez et à qui cela sert, puis demandez à l'assistant de lire et d'appliquer les quatre ; le guide précise que leur présence ne vaut pas activation, si bien que les fichiers doivent être nommés dans la demande. Des guides lisibles expliquent chacun d'eux, dont un parcours en quatre vérifications avant de partager : collecter moins de données sur les étudiants, inspecter une clé d'API exposée, adapter la conception d'un outil à sa tâche d'apprentissage, et reproduire puis réparer un bug avant de faire confiance au correctif.

À côté des guides se trouve une bibliothèque de 25 skills réutilisables couvrant des flux de travail d'apprentissage, de rédaction, de preuve et de développement d'applications, chacun fourni en Markdown avec un prompt d'installation et un prompt d'usage, plus des croquis de concept et des illustrations de tête qui suggèrent des applications abouties plutôt que de les fournir. Chaque skill peut aussi être créé dans un projet comme skill d'agent. Le lot complet contient les quatre guides présentés, 29 fichiers de skills prêts pour un agent en comptant les guides eux-mêmes, les fichiers de référence et de provenance de SecureVCC, des exemples de pointeurs pour AGENTS.md et CLAUDE.md, l'illustration de tête et les deux explications visuelles, ainsi que la source du site avec les scripts de revue des ressources et de reconstruction. Un manifeste SHA-256 accompagne le téléchargement, et la lecture ne demande aucun compte.

La page complémentaire d'[exemples de l'EduSynth Hub](https://mguhlin.github.io/funquiz/examples.html) montre les résultats sous forme d'outils statiques fonctionnels plutôt que de captures d'écran : un générateur de tickets de sortie qui rédige une question à un niveau choisi de la taxonomie SOLO, un portfolio étudiant qui tient en un seul fichier HTML sur GitHub Pages, et une bibliothèque de ressources de développement professionnel interrogeable, le tout fonctionnant côté client sans connexion à un LMS.

## À qui cela s'adresse

Aux enseignants et aux [[learning-design|concepteurs pédagogiques]] qui travaillent [[k-12|de la maternelle au secondaire]] ou dans l'[[higher-ed|enseignement supérieur]] et qui peuvent décrire l'outil qu'ils veulent et acceptent de vérifier ce que l'assistant a produit. Cela convient aussi à un département qui veut une liste de contrôle commune avant que quiconque publie un outil destiné aux étudiants, et aux enseignants qui enseignent la [[ai-literacy|littératie en IA]] par la construction plutôt que par la critique.

## Remarques et réserves

Le centre est un accompagnement, non un produit de conformité : le guide éducatif sépare les garde-fous d'ingénierie de la revue juridique et de l'autorisation de l'école, si bien qu'une revue d'ingénierie ne remplace ni l'une ni l'autre. Le guide de sécurité demande des preuves de source et des tests synthétiques sûrs plutôt que de traiter un bouton caché, une connexion qui fonctionne ou un rapport de scan propre comme la preuve que des informations privées sont protégées. Reconstruire les pages HTML publiées exige Python et la dépendance listée dans `requirements.txt`, qui est une dépendance de construction et non une dépendance pour le visiteur. Le dépôt est sous licence MIT, tandis que les illustrations de tiers et les projets liés conservent leurs propres conditions, documentées dans `CREDITS.md` ; le site crédite l'affinement de la conception à unslop, de Damir Sokolovsky, sous CC BY 4.0.
