---
title: "Quand les enseignants devraient-ils introduire l'aide de l'IA, et quand devraient-ils la retirer progressivement ?"
created: "2026-12-25T23:03:30-05:00"
updated: "2026-12-25T23:03:30-05:00"
type: faq
weight: 79
connected_faqs: [skills-before-delegating-to-ai, ask-ai-for-help-not-answers, designing-ai-into-learning, ai-disabled-neurodivergent-learners]
connected_concepts: [scaffolding, cognitive-apprenticeship, prior-knowledge, transfer-of-learning]
pedagogy: [worked-examples, desirable-difficulties, cognitive-apprenticeship, scaffolding, prior-knowledge, transfer-of-learning]
assessment: [evaluative-judgment]
ethics: [accessibility]
audience: [instructors, instructional designers, faculty developers]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-25"
    agent: hermes-agent
source_updated: "2026-12-21T03:32:54-05:00"
translation_of: faqs/introduce-and-fade-ai-assistance
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

## La version courte

**Introduisez l'aide quand les étudiants n'ont pas de moyen de commencer ou que leurs tentatives ne les font plus avancer. Retirez un signal lorsqu'ils peuvent prendre cette décision seuls. Essayez un nouvel exemple avant de retirer le signal suivant.**

Un étudiant peut être prêt à travailler sans IA sur une partie d'un devoir et avoir encore besoin d'une démonstration sur une autre. Planifiez le changement autour d'une décision que vous pouvez observer, comme choisir des preuves pour une affirmation. Une règle du type « l'IA est autorisée à partir de la semaine quatre » vous dit peu de choses sur qui est prêt.

[Imprimer ou enregistrer une feuille de planification pour les enseignants](#fiche-pour-les-enseignants-qui-planifient-le-retrait-progressif-de-laide-de-lia)

## Devrais-je toujours exiger une tentative avant d'offrir de l'aide ?

Non. Demandez aux étudiants de vous montrer comment ils commenceraient, ou ce qu'ils remarquent, sur un court exemple non noté. Choisissez votre réponse en fonction de ce qui se passe.

- **Il leur manque un point de départ.** Enseignez l'idée manquante ou montrez immédiatement un [[worked-examples|exemple résolu]]. Un novice qui n'a jamais vu quelqu'un raisonner à voix haute sur la tâche peut avoir besoin d'une démonstration avant qu'un indice ait du sens.
- **Ils ont un plan plausible et le testent.** Laissez-leur du temps. Dites-leur comment [[ask-ai-for-help-not-answers|demander un indice]] s'ils en ont besoin. Une erreur qu'ils explorent peut faire partie d'un [[desirable-difficulties|défi utile]].
- **Ils répètent une action qui échoue.** Demandez-leur d'expliquer ce qu'ils attendaient. Traitez le malentendu ou montrez une étape, puis laissez-les essayer un autre cas.
- **Ils peuvent déjà expliquer et appliquer l'idée.** Laissez-les commencer seuls. Si travailler avec l'IA est aussi un objectif du cours, faites-leur comparer leur jugement avec celui de l'outil par la suite.

Utilisez l'IA quand l'étudiant bénéficierait d'un autre cas de pratique ou d'un signal opportun que vous avez testé. Si vous ne savez pas pourquoi l'étudiant est bloqué, demandez-lui de vous raconter sa tentative avant de le renvoyer vers l'outil. Ayez une version sans IA du signal prête pour quiconque en a besoin.

## À quoi cela pourrait-il ressembler sur plusieurs devoirs ?

Imaginez un cours d'histoire qui apprend à décider ce qu'une source primaire peut étayer. Les étudiants lisent la lettre d'un propriétaire d'usine affirmant que les ouvriers ont accueilli favorablement un nouvel horaire. Vous voulez que les étudiants examinent la perspective représentée et ce qu'ils auraient encore besoin de savoir.

Dans l'[[cognitive-apprenticeship|apprentissage cognitif par modelage]], un enseignant explique les décisions qu'un lecteur expérimenté prendrait en silence. Vous pourriez dire : « Cette lettre me dit ce que le propriétaire voulait que le lecteur croie. J'aimerais savoir ce que les ouvriers ont dit du changement. Je me demande à qui la lettre était adressée. »

Réduisez ensuite l'[[scaffolding|étayage]] de cette décision. Voici une séquence possible.

**1. Comparez deux interprétations.** Proposez deux lectures d'une autre lettre vérifiées par l'enseignant, dont l'une exagère les preuves. Demandez à l'étudiant de choisir l'affirmation la plus défendable et d'indiquer les termes qui la soutiennent.

**2. Donnez un signal.** Demandez à un tuteur IA approuvé de demander « Quelle perspective manque ? » et d'attendre. Écoutez l'étudiant nommer une perspective manquante et expliquer comment elle pourrait changer la conclusion.

**3. Laissez la décision à l'étudiant.** Donnez à l'étudiant une nouvelle source, comme un récit de journal sur une grève, sans consigne sur la perspective. L'étudiant remarque-t-il la limite et nuance-t-il son affirmation sans rappel ?

**4. Revenez à la compétence plus tard.** Passez à une photographie. Voyez si l'étudiant adapte la question au nouveau média et identifie des preuves qui valent la peine d'être cherchées.

Un étudiant qui réussit seulement après « Quelle perspective manque ? » sait comment répondre à la question. La compétence suivante est de reconnaître **quand la poser**. Laissez l'étudiant choisir une question avant de révéler la suggestion du tuteur. Si cela reste trop difficile, comparez deux sources ensemble et réessayez.

## Et si les étudiants qui reçoivent de l'aide produisent un meilleur travail ?

Vérifiez ce qu'ils savent faire plus tard. Dans une expérience en classe de mathématiques au secondaire, les étudiants disposant d'un assistant IA général ont mieux réussi pendant la pratique accompagnée et moins bien à un examen ultérieur sans aide que leurs pairs utilisant des supports standard. Une version avec des indices conçus par l'enseignant évitait en grande partie cette chute ([[generative-ai-guardrails-harm-learning|Bastani et al., 2025]]).

La quantité d'encadrement compte aussi. Dans une expérience de programmation, un encadrement détaillé a aidé les étudiants ayant moins de [[prior-knowledge|connaissances préalables]] mais a nui à la performance autonome des étudiants plus expérimentés ([[yusuf-genai-expertise-reversal-cognitive-load-2026|Yusuf et al., 2026]]).

Aucune des deux études n'établit de calendrier pour retirer l'aide. [[faraon-learning-cannot-be-delegated-genai-2026|Faraon (2026)]] propose de changer ce que fait l'IA à chaque étape, de l'exécution à l'offre d'alternatives jusqu'à l'incitation adressée à l'apprenant. Utilisez cette proposition pour planifier un essai. Vérifiez le [[transfer-of-learning|transfert]] avant de décider que cela a fonctionné.

## Quels soutiens doivent rester ?

Maintenez les [[accessibility|aides à l'accessibilité]] et les aménagements. Dans l'exemple d'histoire, un étudiant peut utiliser la synthèse vocale tout du long et juger encore de façon autonome quel témoignage manque. Si l'outil approuvé fournit à la fois la narration et l'interprétation, cherchez un moyen de conserver la narration pendant que les étudiants produisent leur propre interprétation.

Lorsque le travail professionnel implique un usage continu de l'IA, ajoutez une seconde tâche avec l'outil disponible. Demandez aux étudiants de contester une suggestion douteuse, d'expliquer ce qu'ils ont accepté et de montrer comment ils l'ont vérifié. Cela évalue le [[evaluative-judgment|jugement]] dans un contexte plus proche du travail qu'ils feront réellement.

## Fiche pour les enseignants qui planifient le retrait progressif de l'aide de l'IA

Choisissez une tâche que vous enseignez plus d'une fois. Planifiez pour une décision à la fois.

1. **Cible.** Que devraient finir par remarquer, choisir ou expliquer les étudiants sans rappel ?
2. **Point de départ.** Quel court exemple montrera s'ils ont besoin d'une démonstration, d'un indice ou de temps pour réfléchir ?
3. **Aide initiale.** Que fournirez-vous, vous, un pair ou un outil d'IA ? Que feront encore les étudiants ?
4. **Premier signal à retirer.** Qu'entendriez-vous ou verriez-vous qui vous indiquerait que les étudiants peuvent essayer sans lui ?
5. **Nouvel exemple.** Que changerez-vous pour que répéter simplement la dernière réponse ne fonctionne pas ?
6. **Suivi.** Quand reviendrez-vous vérifier ? Quelles aides à l'accessibilité resteront en place ?

Après la leçon, complétez cette note. « Avec le signal, les étudiants pouvaient ___. Sans lui, ils ___. La prochaine fois, je garderai ___, retirerai ___ et réenseignerai ___. »
