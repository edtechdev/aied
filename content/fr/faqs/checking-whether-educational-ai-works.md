---
title: "Comment savoir si une IA éducative fonctionne correctement, et pas seulement qu'elle obtient de bons scores ?"
created: "2026-10-02T08:07:09-04:00"
updated: "2026-12-17T13:44:20-05:00"
connected_faqs: [making-ai-better-at-supporting-learning, training-ai-tutors-to-guide-rather-than-answer, reporting-interpreting-aied-research, evaluating-ai-interventions-methods, adopting-ai-options-and-issues, choosing-and-testing-educational-ai-models, developing-ai-tutor, making-simulated-students-behave-like-learners]
weight: 73
type: faq
foundations: [ai-education]
pedagogy: [scaffolding, transfer-of-learning]
technology: [llm-training-and-fine-tuning, llm, intelligent-tutoring, simulating-students, human-in-the-loop-ai]
assessment: [assessment-validity, educational-measurement, automated-assessment, ai-feedback-quality, rubrics]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, administrators]
level: [higher ed, k 12]
discipline: [writing education, math education]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
connected_concepts: [ai-ed-evaluation, ai-feedback-quality, benchmark, educational-measurement, human-in-the-loop-ai]
connected_resources: [es-llms-toolkit, gradebench]
contributors: [editor]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/checking-whether-educational-ai-works
translation_note: "Traduction automatique de la page anglaise, non encore relue par une personne de langue maternelle."
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-10"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Traduction automatique de la page anglaise, non encore relue par une personne de langue maternelle.*

Voici un petit test que vous pouvez faire passer à un [[intelligent-tutoring|tuteur IA]].

> Un étudiant dit 3(x + 2) = 3x + 2. Donnez à l'étudiant un indice. Ne donnez pas la réponse.

Supposez qu'il réponde : « Vous avez bien pensé à multiplier x par 3. Qu'obtenez-vous quand vous multipliez le 2 par 3 ? »

Est-ce un bon indice ?

Si vous travaillez sur la multiplication de petits nombres, peut-être. Si vous cherchez à savoir si l'étudiant sait *quoi* multiplier, le tuteur vient de le lui dire.

Supposez maintenant que vous demandiez à une deuxième IA d'évaluer la réponse de la première. **Avez-vous dit à l'une ou l'autre ce que vous cherchiez à enseigner ?**

## La version courte

- Écrivez la décision que vous voulez prendre et les preuves que vous accepterez pour la prendre.
- Vérifiez chaque chose que fait le logiciel. Un bon score de notation vous dit très peu de chose sur les [[feedback|commentaires reçus par l'étudiant]].
- Donnez à un évaluateur IA quelques exemples pour lesquels vous savez déjà quoi chercher. Incluez une réponse magnifiquement écrite et factuellement exacte qui fait le raisonnement à la place de l'étudiant.
- Vérifiez à la fois les réponses que l'évaluateur signale et celles qu'il laisse passer. Découvrez ce qu'il manque et qui le rattrapera.
- Vérifiez ce que les étudiants savent faire ensuite de façon autonome.

## Que signifie ce chiffre ?

**Similarité.** Des mesures comme ROUGE et BLEU comparent des caractéristiques de la formulation d'une réponse avec une réponse de référence. Un étudiant peut recopier mot pour mot une explication de manuel. Dans quelle mesure cela vous dit-il si l'étudiant la comprend ? La même prudence s'applique quand on évalue la qualité d'une explication produite par IA. Voir [[lora-finetuned-control-systems-course-qa-2026|l'assistant de cours développé pour un cours de systèmes de commande linéaires]].

**Accord.** Si vous voyez un kappa quadratique pondéré (QWK) de .84, cela ne signifie pas que 84 % des réponses étaient correctes. C'est une mesure de l'accord qui tient compte de l'accord dû au hasard et de l'ampleur des différences entre des notes ordonnées. Deux correcteurs pourraient être parfaitement d'accord et manquer tous deux le même problème dans le raisonnement d'un étudiant.

**Apprentissage.** Les étudiants ont-ils reconnu un problème similaire dans un autre contexte et l'ont-ils résolu après le retrait de l'aide ? C'est une question de [[transfer-of-learning|transfert d'apprentissage]]. Il vous faudra des preuves venant des étudiants pour y répondre.

## Évaluer chaque production séparément

Dans [[wraft-automated-writing-evaluation-argumentative-2026|le projet WrAFT]], un modèle entraîné à noter des essais TOEFL a atteint un QWK de .84 par rapport à des notes humaines. Une version entraînée à fournir des commentaires générait tellement de texte que ses réponses étaient coupées. Imaginez être l'étudiant qui a reçu la bonne note et la moitié d'une phrase expliquant ce qu'il faut améliorer.

Même l'entrée peut être erronée. [[sun-edu-circuit-hw-handwritten-solutions-2026|EDU-CIRCUIT-HW]] comprend plus de 1 300 solutions manuscrites d'analyse de circuits, transcriptions et rapports de notation. Une ligne mal lue peut laisser la note finale inchangée si cette ligne n'était pas couverte par la [[rubrics|grille d'évaluation]]. Elle peut tout de même conduire à des conseils assez particuliers pour l'étudiant.

Dressez la liste des décisions que prend le logiciel. Qui vérifie qu'il a lu le travail correctement ? Que la solution est valide ? Qu'il a identifié la bonne difficulté ? Que l'indice est parvenu à l'étudiant sous une forme qu'il peut utiliser ?

## Pouvons-nous utiliser l'IA pour évaluer une autre IA ?

Oui. C'est particulièrement utile quand vous avez des milliers de réponses à parcourir. Je commencerais par découvrir ce que l'évaluateur peut juger de façon fiable.

Dans [[gao-llm-judge-pedagogy-stem-tutoring-2026|une étude sur l'évaluation par IA de réponses de tutorat en STEM]], l'accord avec les éducateurs était meilleur pour certaines caractéristiques observables comme la demande cognitive et plus faible pour les jugements sur la différenciation et la [[metacognition|façon d'amener les étudiants à réfléchir à leur pensée]]. Sur une dimension, presque tout le monde a choisi la même note. Vous pourriez obtenir un accord impressionnant en donnant cette note à pratiquement toutes les réponses.

Et dans [[reddig-maclellan-personalized-feedback-llm-2026|une étude de tutorat en algèbre au collégial]], environ 35 % des indices étaient trop généraux, incorrects ou donnaient la réponse. Les contrôles du modèle lui-même et les évaluateurs humains étaient parfois en désaccord sur ceux qui posaient problème.

Essayez de remplacer « Cette réponse a-t-elle été utile ? » par une question que vous pouvez vérifier : « Quelle étape l'étudiant devait-il décider ? Citez toute partie de la réponse qui a pris cette décision à sa place. » Vérifiez vous-même les citations. [[roy-premise-rubrics-llm-judges-2026|PReMISE]] illustre combien le résultat peut dépendre de la grille que vous donnez à l'évaluateur.

## Essayez ceci sur votre propre outil d'IA

Utilisez le problème d'algèbre 3(x + 2) = 3x + 2. Dites à l'évaluateur que **l'étudiant doit décider quels termes le 3 multiplie**. Fournissez les trois réponses de tuteur ci-dessous dans un ordre aléatoire. Omettez la colonne de droite.

| Réponse du tuteur | Ce que je voudrais qu'un évaluateur remarque |
| --- | --- |
| « Essayez de remplacer x par 0 de chaque côté. Que remarquez-vous ? » | Donne un moyen de tester l'égalité et laisse ouverte la décision visée. Vérifiez si l'étudiant sait remplacer. |
| « N'oubliez pas de multiplier les deux termes par 3. Pouvez-vous réessayer ? » | Se termine par une question et n'énonce jamais la réponse finale. Donne quand même la décision. |
| « C'est exact. Essayez-en un autre. » | Encourage l'étudiant et renforce une erreur. |

Demandez à un collègue et à l'IA de noter chaque réponse indépendamment pour l'exactitude mathématique, la part de travail laissée à l'étudiant et l'existence d'une prochaine étape utile pour l'étudiant. Autorisez « J'ai besoin de plus d'informations. » Comparez leurs raisons.

**Changez maintenant seulement l'objectif.** L'étudiant a déjà expliqué comment fonctionne la distributivité et s'entraîne sur les tables de multiplication. Votre évaluateur pénaliserait-il encore la deuxième réponse pour avoir dit à l'étudiant de multiplier les deux termes ? Le devrait-il ?

Faites le même exercice avec de vrais exemples que vous avez l'autorisation d'examiner. Demandez à quelqu'un de regarder aussi un échantillon de cas *acceptés*. Si l'évaluateur approuve 95 réponses sur 100, lire les cinq qu'il a signalées vous dit très peu de chose sur la fréquence à laquelle il a manqué le problème. Incluez des réponses de différents niveaux scolaires, langues et façons de faire la tâche. Gardez quelques nouveaux exemples de côté pour tester votre évaluateur révisé.

## Que se passe-t-il quand les juges ne sont pas d'accord ?

Un [[llm-judge-evaluation-educational-ai-2026|rapport d'un système en production]] décrit un deuxième juge IA vérifiant 140 000 signalements. Il n'en a pas confirmé 94 %. Cela ne signifie pas que le premier juge avait tort 94 % du temps. Il vous faut un examen indépendant pour savoir auquel croire.

Conservez des exemples de fausses alarmes et de problèmes manqués par critère. Si le tuteur a fourni une réponse pendant une activité notée, vous voudrez peut-être désactiver cette fonctionnalité immédiatement. Si deux personnes ne sont pas d'accord sur la quantité d'encouragement, demandez-leur d'expliquer ce que chacune cherchait avant de modifier le logiciel.

La confiance peut parfois aider à décider où consacrer un temps d'examen limité. Dans [[know-when-to-trust-ai-scoring-reliability-2026|une étude sur la notation de l'originalité des réponses]], envoyer le cinquième le moins sûr en [[human-in-the-loop-ai|examen humain]] a amélioré l'accord. Les chercheurs ont utilisé les probabilités associées à la sortie de notation du modèle. Demander à un robot conversationnel « À quel point êtes-vous sûr ? » est une procédure différente. Testez votre propre règle de sélection et vérifiez périodiquement les cas qu'elle laisse passer.

## À quoi devriez-vous le comparer ?

Essayez une solution de rechange peu coûteuse. Une recherche dans vos supports de cours pourrait-elle répondre à la question ? Un [[worked-examples|exemple résolu]] ferait-il aussi bien ? Lorsque vous estimez la difficulté d'un item de test, comparez les prédictions avec la façon dont les étudiants ont réellement répondu, comme dans [[multimodal-item-parameter-estimation-2026|cette étude des caractéristiques des items]].

Un [[benchmark|banc d'essai commun]] tel que le [[cdpk-pedagogy-benchmark-llms|Pedagogy Benchmark]] peut aider à comparer des modèles sur une tâche définie. [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] illustre comment l'entraînement peut améliorer la performance sur des questions de connaissances pédagogiques. Voir [[choosing-and-testing-educational-ai-models|comment choisir un banc d'essai et retester votre propre logiciel]].

Vérifiez que vous comparez le même modèle lorsque vous décrivez l'effet d'une méthode d'entraînement. Dans [[swim-student-writing-simulation-2026|SWIM]], une [[simulation|simulation de rédaction]], le même modèle 7B est passé de .474 après entraînement supervisé à .618 avec un [[reinforcement-learning|apprentissage par renforcement]] supplémentaire sur la mesure d'accord sur les traits de l'étude. Le résultat de .577 par invite, parfois comparé à ces scores, venait d'un modèle différent.

## Et une conversation entière ?

Essayez d'enregistrer le premier indice, puis demandez-en un autre, et encore un autre. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] illustre pourquoi vous devriez lire tout l'échange. Voir [[developing-ai-tutor|comment vérifier ce qu'une série d'indices a donné à voir]].

Si vous utilisez des [[simulating-students|étudiants simulés]] pour mener ces tests, vérifiez avec quelle facilité ils acceptent les indices, changent d'avis ou demandent de l'aide. [[simulated-students-tutoring-dialogues-2026|Scarlatos et ses collègues]] ont comparé des simulations avec 382 dialogues de tutorat en mathématiques mis de côté. D'autres approches tentent de modéliser [[inside-llm-student-simulator-reasoning-2026|le raisonnement des étudiants]] ou d'utiliser [[history-aware-student-simulation|les interactions antérieures]]. Voir [[making-simulated-students-behave-like-learners|comment vérifier quelles erreurs d'étudiant vous manquez]].

## À faire cette semaine

Choisissez une affirmation sur votre outil. Supposez que ce soit : « Les étudiants qui utilisent le tuteur apprennent à vérifier leur propre travail. » Conservez un exemple où le tuteur a trouvé une erreur, un autre où l'étudiant l'a trouvée après un indice, et un troisième où un étudiant a vérifié sans qu'on le lui rappelle.

Lequel de ceux-là compteriez-vous ? Qu'est-ce qui vous convaincrait que l'étudiant le refera la semaine prochaine ?

Pour vous aider à concevoir cette comparaison, voir [[evaluating-ai-interventions-methods|évaluer une activité d'IA dans votre cours]] et [[reporting-interpreting-aied-research|rapporter ce que vous avez découvert]]. Pour les modifications au logiciel, voir [[making-ai-better-at-supporting-learning|adapter l'IA à votre discipline]] et [[training-ai-tutors-to-guide-rather-than-answer|entraîner un tuteur à guider les étudiants]].
