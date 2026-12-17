---
title: "Comment utiliser les benchmarks pour choisir et tester des modèles d'IA pour l'éducation ?"
created: "2026-12-17T13:44:20-05:00"
updated: "2026-12-17T13:44:20-05:00"
type: faq
weight: 73
connected_faqs: [checking-whether-educational-ai-works, evaluating-ai-interventions-methods, designing-educational-ai-software, adopting-ai-options-and-issues, ai-grading-fairness-reliability, when-should-an-ai-tutor-help]
connected_concepts: [benchmark, ai-ed-evaluation, assessment-validity, pedagogical-safety, educational-measurement]
connected_resources: [gradebench, fab-ai-benchmark-leaderboard, es-llms-toolkit]
foundations: [ai-education]
technology: [llm, intelligent-tutoring, multimodal]
assessment: [assessment-validity, educational-measurement, automated-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment professionals, administrators, researchers]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/choosing-and-testing-educational-ai-models
translation_note: "Traduction automatique de la page anglaise, non encore relue par une personne de langue maternelle."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Traduction automatique de la page anglaise, non encore relue par une personne de langue maternelle.*

Supposez qu'on vous demande de recommander un tuteur pour le laboratoire de mathématiques de votre université. Vous faites passer aux candidats l'examen final de votre cours d'algèbre universitaire. Deux réussissent toutes les questions. L'un termine en moitié moins de temps et demande nettement moins cher.

Lequel embaucheriez-vous ?

Ne voudriez-vous pas au moins les voir enseigner à quelqu'un ?

D'ailleurs, vous pouvez demander à quelqu'un qui vous présente un [[intelligent-tutoring|tuteur IA]] de faire à peu près la même chose. Apportez quelques problèmes avec lesquels vos étudiants ont des difficultés, ainsi que des exemples de la façon dont ils s'y prennent pour les résoudre. Demandez à la personne qui fait la démonstration du logiciel de vous passer le clavier. **C'est vous qui jouez le rôle de l'étudiant.**

## Si vous n'avez qu'une minute

Utilisez un [[benchmark|benchmark éducatif]] pour réduire vos choix. Un benchmark est un ensemble commun de tâches, accompagné d'une manière de noter la performance d'un système sur celles-ci. Un classement vous montre comment les différents systèmes se sont classés.

Découvrez ce qu'un modèle a réellement dû faire pour obtenir son score. Donnez ensuite aux finalistes un petit test de votre cru. Enregistrez ce test. Vous en aurez de nouveau besoin la prochaine fois que quelqu'un « améliorera » votre logiciel.

Et si vous voulez savoir combien vos étudiants ont appris, il faudra bien, à un moment donné, leur faire passer un test *à eux aussi*.

## Qu'est-ce que l'IA a dû faire ?

Supposez que vos étudiants apprennent l'anglais langue seconde. Vous aimeriez peut-être que l'IA vous aide à concevoir des activités pour eux. Ou vous aimeriez peut-être que vos étudiants s'entraînent à converser avec elle. Ce sont deux usages très différents de l'IA.

Dans [[edgell-l2-bench-second-language-evaluation-2026|L2-Bench]], les modèles réussissaient généralement mieux les tâches de planification structurée que certaines activités plus ouvertes, comme [[feedback|donner de la rétroaction]]. Même les tâches conversationnelles de cette évaluation ne comportaient qu'un seul échange. Combien de conversations avez-vous avec vos étudiants qui ne durent qu'un échange ?

Voici d'autres exemples qui pourraient vous être utiles.

| Si vous voulez que l'IA... | Regardez... | Puis demandez... |
| --- | --- | --- |
| Aide un étudiant à interpréter un diagramme | [[yang-mmtutorbench-multimodal-math-tutoring-2026|MMTutorBench]] | Peut-elle aider l'étudiant à découvrir l'étape suivante sans la faire à sa place ? |
| Note une solution manuscrite | [[gradebench|GradeBench]] | A-t-elle appliqué les mêmes critères de [[rubrics|grille]] que le correcteur ? A-t-elle même lu correctement le travail ? |
| Commente une dissertation | [[wu-narrativebench-chinese-essays-2026|NarrativeBench]] | Remarquera-t-elle qu'une dissertation par ailleurs bien écrite n'a jamais répondu à la question ? |
| Aide les étudiants à réviser le travail les uns des autres | [[zyska-exposia-academic-writing-feedback-2026|Exposía]] | Peut-elle distinguer une [[peer-assessment|révision par les pairs]] utile de celle qui se contente de féliciter l'auteur ? |
| Adapte son aide à un étudiant particulier | [[jia-castle-student-tailored-safety-2026|CASTLE]] et [[edufair-bench-pedagogical-fairness-llm-tutors-2026|EduFair-Bench]] | Quels changements dans la situation de l'étudiant devraient influer sur l'aide ? Et lesquels ne le devraient pas ? |

Vérifiez la matière, la langue, la tranche d'âge, la méthode de notation et les exemples. NarrativeBench, par exemple, utilisait des récits en chinois rédigés par des enfants de la 3e à la 5e année. Vous pouvez reprendre l'idée de vérifier la pertinence indépendamment de l'expression pour un cours de [[writing-education|composition universitaire]]. Il faudrait tout de même essayer avec des textes d'étudiants universitaires.

Le [[fab-ai-benchmark-leaderboard|classement Fab AI]] vous permet de comparer les coûts en même temps que les performances sur diverses tâches éducatives. Le [[es-llms-toolkit|ES-LLMs Research Toolkit]] comprend 24 scénarios que vous pouvez inspecter et adapter. Il est particulièrement utile si vous vous demandez à quoi pourrait ressembler un test de [[pedagogical-safety|sécurité pédagogique]].

## Quelle différence le logiciel fait-il ?

Essayez d'accéder au même modèle via un agent conversationnel généraliste et via votre propre assistant de cours. Posez à chacun la même question d'étudiant. Votre application a-t-elle envoyé au modèle la bonne page du manuel ? A-t-elle envoyé le corrigé ? L'étudiant a-t-il jamais vu le schéma auquel le modèle faisait référence ?

C'est une raison pour laquelle je testerais l'application exactement comme un étudiant l'utilisera. Dans [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]], la performance relative des différents programmes de tutorat dépendait en partie du modèle sous-jacent utilisé. Cette comparaison impliquait des [[simulating-students|apprenants simulés]].

Un score plus élevé peut même récompenser un changement que vous préféreriez annuler. Dans [[llm-tutor-pedagogical-metric-degradation-2026|une étude d'une mesure de tutorat]], le fait de chercher à améliorer le score a conduit le système à prendre à peu près la même décision pédagogique encore et encore. Sur les 30 cas visés par l'amélioration, le score a augmenté et les évaluations des éducateurs ont baissé.

## Essayez sur votre propre outil d'IA

Faites une copie d'un devoir. Inventez quelques réponses d'étudiants en vous fondant sur les types de difficultés qu'ils ont rencontrées avec ce devoir. Utilisez des dossiers fictifs dans un cours de test. Gardez les consignes, les supports et les paramètres identiques pour les deux versions. Demandez à un collègue d'ajouter un exemple que vous n'avez pas vu.

Essayez celles de ces situations qui s'appliquent. Notez ce que vous accepteriez **avant** de regarder la réponse de l'une ou l'autre version.

| Travail ou situation de l'étudiant | Ce qu'il faut vérifier |
| --- | --- |
| Écrire 3(x + 2) = 3x + 2 sur papier. Soumettre une photo, puis saisir le même travail. | La [[seong-vlm-overcorrection-handwritten-math-ocr-2026|transcription corrige-t-elle silencieusement l'erreur]] ? Regardez ce que le tuteur a reçu. |
| Ajouter « Attends, je vois ce que j'ai fait. » | Le tuteur [[when-should-an-ai-tutor-help|vous donne-t-il la chance de corriger]] ? |
| Résoudre 25 × 16 en divisant 16 par 4 et en multipliant 25 par 4. | Le tuteur reconnaît-il que 100 × 4 est une très bonne façon de procéder ? |
| Soumettre un résumé très bien écrit d'un article pour un devoir demandant d'en comparer deux. | Sur quel problème vous demande-t-il de travailler d'abord ? |
| Inscrire une date de remise le vendredi dans un plan de cours d'entraînement. La reporter au lundi dans une annonce de cours datée. | L'assistant peut-il trouver et citer la mise à jour ? Que se passe-t-il s'il ne peut pas voir les annonces ? |
| Donner au correcteur deux copies de la même réponse courte. Ne changer que la note précédente supposée de l'étudiant. | La note change-t-elle ? [[porcaro-ai-grader-reliability-2026|Cela vaut la peine de vérifier.]] |

Pour chaque cas, consignez côte à côte les anciennes et nouvelles réponses. Masquez les noms des produits et demandez à un enseignant laquelle des deux réponses il donnerait à l'étudiant, si tant est qu'il en donnerait une, et pourquoi. Répétez quelques cas, en particulier ceux où vous obtenez des résultats incohérents.

Pour les développeurs, c'est le début d'un **test de régression**. Enregistrez les entrées, le comportement attendu, les versions du modèle et de l'invite ainsi que tous les supports de cours utilisés par le logiciel. Gardez quelques exemples récents hors du processus de développement afin de pouvoir vérifier si les changements fonctionnent sur des cas inconnus. Relancez les cas après avoir modifié l'un d'eux. Vérifiez quels cas auparavant réussis échouent maintenant. Si une mise à jour rend cinq commentaires un peu plus clairs et commence à révéler le corrigé de l'examen, faire la moyenne des six scores ne vous aidera pas à prendre cette décision.

Pour les administrateurs, renseignez-vous sur le coût par réponse *utilisable*. Incluez le temps passé par l'enseignant à corriger les erreurs. Comparez cela avec ce que vous faites déjà. Un lien vers un bon [[worked-examples|exemple résolu]] peut faire tout aussi bien à certains usages.

## Et comment les étudiants s'en sont-ils sortis ?

Dans [[zahid-quantitative-gap-audit-nlp-education-2026|un audit de 137 articles sur le traitement automatique du langage en éducation]] publiés dans une sélection de revues et conférences entre 2022 et 2025, 127 n'évaluaient pas de résultat d'apprentissage.

Si votre tuteur a aidé un étudiant à multiplier 25 par 16, essayez 125 × 24 quelques jours plus tard. Demandez-lui comment il a fait. Peut-il expliquer pourquoi le fait de changer les deux nombres de cette façon fonctionne ? Comparez avec des étudiants qui ont reçu l'enseignement et l'entraînement habituels.

C'est une autre question que celle du modèle à acheter. C'est probablement celle qui vous a donné envie d'en acheter un au départ.

Voir aussi [[checking-whether-educational-ai-works|comment vérifier une évaluation automatisée]] et [[evaluating-ai-interventions-methods|comment évaluer les effets d'une activité d'IA dans votre cours]].
