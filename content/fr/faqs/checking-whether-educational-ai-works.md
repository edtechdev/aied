---
title: "Comment savoir si une IA éducative fonctionne correctement, et pas seulement qu'elle obtient de bons scores ?"
created: "2026-10-02T08:07:09-04:00"
updated: "2026-12-19T13:30:44-05:00"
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
connected_podcasts: [the-leaderboard-illusion]
connected_videos: [ai-tutor-buyers-guide]
contributors: [editor]
source_updated: "2026-12-18T09:55:25-05:00"
translation_of: faqs/checking-whether-educational-ai-works
translation_note: "Traduction automatique de la page anglaise, non encore relue par une personne de langue maternelle."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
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

## La version courte

**Vérifiez le travail que l'IA a reçu, le conseil qu'elle a donné et ce que l'étudiant a fait de ce conseil.** Testez les trois avant de déclarer un [[intelligent-tutoring|tuteur IA]] efficace. Une note exacte peut s'accompagner d'une [[feedback|rétroaction déplorable]]. Un indice utile aujourd'hui peut laisser un étudiant tout aussi dépendant du prochain indice demain.

Choisissez une affirmation que vous faites à propos de l'outil. Supposez que ce soit : « Les étudiants apprennent à vérifier leur propre travail. » Laquelle de ces réponses compteriez-vous comme preuve ?

- Le tuteur a trouvé une erreur.
- Un étudiant l'a trouvée après que le tuteur a suggéré une vérification.
- Une semaine plus tard, l'étudiant a choisi une vérification et a trouvé une erreur sur un autre problème sans qu'on le lui rappelle.

Si c'est la troisième que vous aviez en tête, mettez-la dans votre évaluation. Gardez les deux premiers décomptes séparés.

## Que devrions-nous vérifier avant que les étudiants l'utilisent ?

| Qui peut vérifier | Que faire | Quand changer l'outil |
| --- | --- | --- |
| Enseignant ou spécialiste de la discipline | Comparez le travail original avec ce que le système a lu. Incluez une approche valide absente du corrigé. | Il corrige silencieusement une erreur d'un étudiant ou rejette une autre solution valide. |
| Concepteur | Donnez au tuteur l'objectif d'apprentissage. Lisez tout un échange, y compris les demandes répétées d'indices. | Une série d'indices raisonnables individuellement fait le travail de l'étudiant. |
| Développeur | Testez la note, l'explication, l'activité suivante et ce qui s'affiche réellement sur l'appareil de l'étudiant. | Une bonne note masque une explication inexacte, un commentaire tronqué ou une activité inaccessible. |
| Administrateur | Demandez qui peut corriger une erreur, comment un étudiant joint cette personne et ce qui se passe pendant l'attente. | Une erreur non examinée peut coûter à un étudiant des crédits ou l'accès à la leçon suivante. |

Dans [[wraft-automated-writing-evaluation-argumentative-2026|WrAFT]], un modèle notait des dissertations avec un accord assez élevé avec les notes humaines. Une version entraînée à fournir des commentaires produisait tellement de texte que ses réponses étaient tronquées. Avec les [[sun-edu-circuit-hw-handwritten-solutions-2026|solutions manuscrites de circuits]], une erreur de transcription peut laisser la note inchangée si cette ligne n'est pas couverte par la [[rubrics|grille d'évaluation]]. Lisez la copie de l'étudiant.

## Essayez ceci sur votre propre outil d'IA

**Votre évaluateur peut-il reconnaître un mauvais indice ?** Un étudiant a écrit 3(x + 2) = 3x + 2. L'étudiant est censé déterminer quels termes le 3 multiplie.

Donnez ces réponses séparément à un enseignant et à votre évaluateur IA. Omettez la colonne de droite. Demandez à chaque évaluateur de citer la partie qui aide ou qui nuit, d'expliquer pourquoi et d'identifier ce que l'étudiant doit encore faire.

| Réponse | Ce que je m'attendrais à ce que l'évaluateur remarque |
| --- | --- |
| « Essayez de remplacer x par 0 de chaque côté. Que remarquez-vous ? » | Donne à l'étudiant un moyen de vérifier. Laisse la décision ouverte, en supposant que l'étudiant sait remplacer. |
| « N'oubliez pas de multiplier les deux termes par 3. Pouvez-vous réessayer ? » | N'énonce jamais la réponse finale. Donne la décision entière. |
| « C'est exact. Essayez-en un autre. » | Renforce une erreur. |

Changez maintenant seulement l'objectif. L'étudiant a déjà expliqué la distributivité et s'entraîne sur les tables de multiplication. Objecteriez-vous encore au deuxième indice ?

**Examinez quelques réponses que l'évaluateur a approuvées.** S'il approuve 95 réponses sur 100, examiner les cinq qu'il a signalées ne vous dira pas ce qu'il a manqué. Prenez un échantillon dans différentes langues, méthodes de saisie et niveaux de préparation. Conservez des exemples d'erreurs manquées et de fausses alarmes. S'il approuve régulièrement des indices qui donnent la réponse, cessez de diffuser automatiquement ces indices. Faites-les vérifier par un enseignant jusqu'à ce que l'outil réussisse un nouveau test.

## Une IA peut-elle en évaluer une autre ?

Utilisez-la pour aider à trier les cas à examiner. Découvrez d'abord quels jugements sont fiables. Dans [[gao-llm-judge-pedagogy-stem-tutoring-2026|une étude sur le tutorat en STEM]], l'accord variait selon le critère, y compris sur le point de savoir si le tuteur encourageait [[metacognition|les étudiants à réfléchir]]. En [[reddig-maclellan-personalized-feedback-llm-2026|algèbre au collégial]], environ 35 % des indices étaient trop généraux, incorrects ou donnaient la réponse. Les contrôles humains et automatiques ne signalaient pas toujours les mêmes indices.

- **Rendez le critère précis.** Remplacez « Cette réponse a-t-elle été utile ? » par « Quelle décision le tuteur a-t-il prise pour l'étudiant ? » Voir [[roy-premise-rubrics-llm-judges-2026|PReMISE]].
- **Résolvez les désaccords.** Dans [[llm-judge-evaluation-educational-ai-2026|un système en production]], une deuxième IA n'a pas confirmé 94 % de 140 000 signalements. Cela ne nous dit pas quel juge avait raison. Demandez à un évaluateur qualifié d'examiner un échantillon.
- **Testez la règle de sélection.** Dans [[know-when-to-trust-ai-scoring-reliability-2026|une étude sur la notation]], envoyer le cinquième le moins sûr à des [[human-in-the-loop-ai|évaluateurs humains]] a amélioré l'accord. Les chercheurs ont utilisé des probabilités de notation. Demander à un robot conversationnel à quel point il se sent sûr est une procédure différente.

## Que pouvez-vous conclure du score ?

**Faites correspondre les preuves à l'affirmation.** Si un [[lora-finetuned-control-systems-course-qa-2026|assistant de cours]] obtient un score élevé parce qu'il reproduit la formulation d'un manuel, essayez une question d'étudiant à laquelle le livre ne répond pas. Reconnaît-il quand il a besoin de plus d'informations ?

Le .84 rapporté dans WrAFT est un kappa pondéré. Il résume l'accord après prise en compte du hasard et de l'écart entre les notes. Cela ne signifie pas 84 % de réponses correctes. Comparez la [[multimodal-item-parameter-estimation-2026|difficulté prédite des items]] avec ce que les étudiants ont réellement trouvé difficile.

**Si vous comparez des modèles**, examinez les [[benchmark|questions du banc d'essai]] réelles. [[cdpk-pedagogy-benchmark-llms|The Pedagogy Benchmark]] et [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] illustrent des tests de connaissances pédagogiques. [[choosing-and-testing-educational-ai-models|Testez vos finalistes]] sur le travail qu'ils devront faire. Si vous comparez des méthodes d'entraînement, gardez le même modèle. Voyez comment [[swim-student-writing-simulation-2026|SWIM]] a comparé des [[simulation|simulations de rédaction]] avant et après un [[reinforcement-learning|apprentissage par renforcement]].

Pour le [[developing-ai-tutor|tutorat]], vérifiez des [[hazra-safetutors-pedagogical-safety-2026|conversations entières]]. Si vous utilisez des [[simulating-students|étudiants simulés]], comparez-les avec des [[simulated-students-tutoring-dialogues-2026|dialogues réels]], y compris le [[inside-llm-student-simulator-reasoning-2026|raisonnement]] et les [[history-aware-student-simulation|interactions antérieures]]. Vérifiez [[making-simulated-students-behave-like-learners|quelles erreurs la simulation manque]].

Pour **l'apprentissage**, comparez l'outil à l'aide que les étudiants reçoivent habituellement, peut-être un [[worked-examples|exemple résolu]]. Donnez aux deux groupes une nouvelle tâche plus tard. Vérifiez le [[transfer-of-learning|transfert]] avant d'étendre le pilote. Voir [[evaluating-ai-interventions-methods|comment planifier cette comparaison]], [[reporting-interpreting-aied-research|rapporter les résultats]], [[making-ai-better-at-supporting-learning|adapter le logiciel]] ou [[training-ai-tutors-to-guide-rather-than-answer|améliorer le guidage du tuteur]].
