---
title: "Bibliothèque de prompts eLearning et ActionMap Prompt Studio"
created: "2026-11-23T09:12:00-05:00"
updated: "2026-11-28T17:46:00-05:00"
type: resource
summary: "Les deux dépôts de conception pédagogique de Sunil Iyer : une bibliothèque de 22 invites d'IA à copier-coller, chacune étiquetée avec la théorie de l'apprentissage qu'elle applique, et ActionMap Prompt Studio, un générateur uniquement en navigateur qui transforme un objectif de performance et une SOP en invite JSON et restitue la réponse du modèle dans une enveloppe accessible fixe."
url: https://github.com/linuxsunil/elearning-prompt-library
source_code: https://github.com/linuxsunil/elearning-prompt-library
author: "Sunil Iyer"
author_url: https://github.com/linuxsunil
resource_type: [prompt or gem library, application]
access: [free]
license: "MIT"
last_verified: "2026-11-23"
foundations: [ai-literacy, learning-design]
pedagogy: [learning-theories]
technology: [generative-ai, prompt-engineering]
audience: [instructional designers, educational technology developers, curriculum designers]
connected_resources: []
translation_of: resources/elearning-prompt-library
source_updated: "2026-11-28T17:58:00-05:00"
translation_note: "Traduction automatique de la page anglaise, non encore relue par une personne de langue maternelle."
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]
---

*Traduction automatique de la page anglaise, non encore relue par une personne de langue maternelle.*

La **Bibliothèque de prompts eLearning** est un dépôt GitHub de Sunil Iyer qui rassemble des [[prompt-engineering|invites d'IA]] écrites pour des concepteurs pédagogiques, des développeurs eLearning et des chefs de projet L&D. Vingt-deux fichiers d'invites se répartissent dans sept dossiers de catégorie — [[learning-design|conception pédagogique]], développement de contenu, Articulate Storyline et Rise, évaluation, gestion de projet, assurance qualité et relecture, et médias générés par l'IA. Chaque fichier est un bloc à copier-coller avec des espaces réservés entre crochets, et chacun nomme la [[learning-theories|théorie de l'apprentissage]] qu'il applique ; un document de référence associé recense soixante théories en six familles. La position de l'auteur est que les invites génériques produisent un contenu qui a l'air pédagogique sans s'ancrer dans la manière dont les gens apprennent, et que l'étiquetage de chaque invite avec une théorie nommée est ce qui rend l'ensemble utilisable.

**ActionMap Prompt Studio** est le compagnon du même auteur, qui fonctionne uniquement dans le navigateur, à l'adresse [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio). Il prend un objectif de performance et une procédure source, choisit une théorie principale et une théorie secondaire dans le même ensemble de soixante théories, et assemble une invite maîtresse dont la sortie est limitée à du JSON. L'invite est copiée à la main dans Gemini, Claude ou [[generative-ai|ChatGPT]] ; la réponse est recollée ; et une enveloppe de cours fixe la restitue dans un seul fichier `.html` autonome. Rien ne tourne sur un serveur, et aucune clé d'API n'est impliquée.

## Ce que vous pouvez en faire

La bibliothèque est organisée par tâche de production plutôt que par outil. Ses invites de conception pédagogique couvrent l'analyse des écarts par rapport à la [[bloom-taxonomy|taxinomie de Bloom]], un audit de la charge cognitive, la transformation de notes d'experts du domaine (SME) en plan de cours, la sélection d'une théorie, la planification d'un module aux neuf événements de Gagné, la cartographie des actions et un audit d'accessibilité UDL. Les invites de contenu construisent des squelettes de storyboard, des scripts de narration et une revue de motivation ARCS. Les invites Storyline et Rise portent sur la logique des déclencheurs, l'enchaînement des blocs Rise et les spécifications d'interaction HTML5 ; les invites d'évaluation couvrent les scénarios à embranchements, les banques de questions et la planification de l'évaluation Kirkpatrick ; et deux invites de gestion de projet et deux d'assurance qualité complètent l'ensemble.

Les invites sont indépendantes de l'outil — le README indique qu'elles fonctionnent dans Claude, ChatGPT ou Gemini — et le guide de contribution demande à chaque auteur trois à cinq courtes « Notes » contenant des conseils d'itération.

Le studio transforme le même ensemble de théories en un parcours de production en trois étapes. Vous saisissez l'objectif et la SOP ; le moteur de décision choisit les théories et intègre à l'invite les règles de verbes de la taxinomie de Bloom révisée ainsi qu'un plafond de lisibilité de niveau 8e année ; vous copiez cette invite dans un modèle et recolléz le JSON. L'enveloppe fournit ensuite la mise en page, si bien qu'un modèle qui produit un balisage médiocre ne peut pas casser la page.

Son dépôt comprend deux exports réalisés à partir d'un même document source, une SOP de réponse au hameçonnage : une page d'étude passive avec des cartes à retourner et une notation Correct/Incorrect, et une simulation issue d'une cartographie des actions qui s'ouvre sur un courriel de dirigeant usurpé et rapporte les conséquences sur une chronologie. Cette paire est la démonstration la plus claire de l'affirmation de l'auteur, et il s'agit de la comparaison de l'auteur lui-même, non d'un test indépendant.

La sortie est un seul fichier HTML, ce qui, selon le README, convient à un hébergement web, à une intégration dans Rise 360 ou à un empaquetage SCORM.

## À qui cela s'adresse

Aux concepteurs pédagogiques et aux développeurs de technologies éducatives qui veulent un point de départ étiqueté par une théorie plutôt qu'une boîte d'invite vide, et aux équipes L&D qui construisent des cours Articulate Rise ou Storyline. Il convient à quelqu'un qui sait déjà quelle théorie convient à un projet et veut l'échafaudage de l'invite. C'est un ensemble de production professionnelle destiné à l'apprentissage des adultes et en [[professional-training|milieu de travail]], et non un outil de classe pour des élèves.

Le studio convient à la même personne à un stade ultérieur, lorsque le livrable est un scénario plutôt qu'un document. Il demande une procédure source, il est donc d'abord un outil de travail ou de conformité avant d'être un outil d'enseignement.

## Remarques et mises en garde

- **Les décomptes se contredisent.** Le badge du README de la bibliothèque et son tableau des catégories indiquent tous deux 23 invites ; le dépôt contient 22 fichiers Markdown d'invites, et son propre tableau d'index s'arrête à 22.
- **L'étiquetage des théories est la cartographie de l'auteur.** Rien ne valide qu'une invite applique la théorie qu'elle nomme. « Fondé sur des preuves » et « prêt pour la production » sont des affirmations de l'auteur, et chaque production doit encore faire l'objet d'une vérification par un expert du domaine avant d'entrer dans un cours. La bibliothèque de soixante théories du studio est la même cartographie non validée.
- **L'accessibilité est une affirmation, pas un audit.** L'enveloppe du studio est décrite comme verrouillée et conforme à WCAG 2.1 AA, et aucun contrôle tiers n'est signalé. Traitez-la comme un meilleur point de départ qu'une page écrite par un modèle, non comme un justificatif de conformité.
- **La comparaison de la démonstration est celle de l'auteur.** Deux exports d'une même SOP montrent une page passive à côté d'une simulation issue d'une cartographie des actions ; on ne mesure pas si la seconde enseigne davantage.
- **Les licences diffèrent entre les deux.** La bibliothèque d'invites est sous licence MIT, libre de copie et d'adaptation avec attribution. Le dépôt du studio ne déclare aucune licence, son code est donc lisible mais non licencié pour réutilisation.
- **Très jeune et non vérifié.** La bibliothèque a un contributeur et deux étoiles et a été créée le 15 novembre 2026 ; le studio a été créé le 26 novembre 2026 avec huit commits et deux étoiles. Aucune version n'est publiée pour l'un comme pour l'autre. Les décomptes d'adoption sont ceux lus le 28 novembre 2026.
- **Dépendant du modèle.** La qualité de sortie du studio repose sur le JSON qu'un modèle renvoie ; une réponse malformée et un choix de théorie inapproprié arrivent tous deux dans l'enveloppe sans modification.
