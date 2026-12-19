---
title: "Une IA peut-elle dire pourquoi un étudiant a donné une mauvaise réponse ? Que devrait-elle demander ensuite ?"
created: "2026-12-17T13:44:20-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: faq
weight: 72
connected_faqs: [when-should-an-ai-tutor-help, ai-tutor-memory, developing-ai-tutor, check-ai-generated-question-quality, making-simulated-students-behave-like-learners]
connected_concepts: [cognitive-diagnosis, formative-assessment, prior-knowledge, student-modeling, ocr-handwriting-recognition]
foundations: [ai-education]
pedagogy: [prior-knowledge, problem-solving]
technology: [intelligent-tutoring, cognitive-diagnosis, student-modeling]
assessment: [formative-assessment, assessment-validity]
methods: [benchmark]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment designers, faculty developers]
source_updated: "2026-12-18T11:04:00-05:00"
translation_of: faqs/ai-diagnosing-student-misconceptions
translation_note: "Traduction automatique de la page anglaise, non encore relue par une personne de langue maternelle."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Traduction automatique de la page anglaise, non encore relue par une personne de langue maternelle.*

## Si vous n'avez qu'une minute

**En général, vous ne pouvez pas le savoir à partir d'une seule réponse. Demandez à l'étudiant : « Peux-tu me montrer comment tu as fait ? »** Au moment de planifier la leçon, demandez à votre [[intelligent-tutoring|tuteur IA]] de suggérer deux explications plausibles et une question qui vous aiderait à les départager. Attendez la réponse de l'étudiant avant de décider quoi enseigner.

Ne baissez pas une note, n'assignez pas une séquence de rattrapage et n'ajoutez pas une étiquette durable au dossier d'un étudiant en vous fondant sur une supposition de l'IA. Et demandez de temps en temps aux étudiants comment ils sont arrivés à une réponse *correcte*. Vous pourriez être surpris.

## Quelle question poseriez-vous ensuite ?

Un étudiant écrit **1/2 + 1/3 = 2/5**. Devriez-vous commencer par expliquer comment trouver un dénominateur commun ?

| Ce que l'étudiant vous dit | Ce que je dirais ou ferais ensuite |
| --- | --- |
| « J'ai additionné les numérateurs et additionné les dénominateurs. » | « Tu as commencé avec une demi-pizza et tu en as ajouté un peu plus. Pourrais-tu obtenir moins qu'une demi-pizza ? » Utilisez des bandes de fractions de même taille pour comparer 2/5 avec 1/2. Demandez ensuite à l'étudiant d'exprimer les deux termes de la somme en sixièmes. |
| « J'avais 3/6 et 2/6 sur ma feuille. J'ai recopié la réponse du problème juste au-dessus. » | « Vas-y, termine. » Laissez l'étudiant essayer un autre problème avant de décider qu'il a besoin d'une leçon sur les fractions. |
| « J'ai eu une bonne réponse sur deux hier et une sur trois aujourd'hui. N'ai-je pas eu deux bonnes réponses sur cinq ? » | « Oui. Que comptent le 2 et le 5 ? » Écrivez le score combiné sous la forme (1 + 1)/(2 + 3). Demandez en quoi cela diffère de l'addition de deux distances. |

Dans le dernier cas, l'étudiant a eu raison sur le score combiné. Qu'auriez-vous appris de cela à partir d'une explication sur les dénominateurs communs ?

Si l'explication à voix haute pose problème, demandez aux étudiants de dessiner, de démontrer ou de pointer l'étape dont ils ne sont pas sûrs.

L'intérêt de l'[[formative-assessment|évaluation formative]], c'est que ce que vous découvrez change ce que vous faites ensuite.

## Vérifiez aussi la question

« Les objets plus lourds tombent-ils plus vite ? » Un étudiant répond oui. Avant de le corriger, demandez-lui quels objets il avait en tête. Il a peut-être laissé tomber un livre et une feuille de papier à plat.

- **Ne changez qu'une chose.** Froissez la feuille. L'avez-vous alourdie ? Demandez une prédiction, puis refaites la chute.
- **Précisez les conditions.** Demandez au sujet de deux balles lâchées au repos dans le vide près de la surface de la Terre, l'une deux fois plus massive que l'autre. Laquelle accélère plus vite ? Pourquoi ?
- **Conservez la partie que l'étudiant a bien comprise.** La Terre exerce bien deux fois plus de force sur la balle la plus massive. Il y a aussi deux fois plus de masse à accélérer. Demandez ce qui se passe quand on divise la force par la masse.

Un étudiant qui prédit correctement une accélération égale pourrait penser que les forces sont égales. Partez des [[prior-knowledge|connaissances que les étudiants apportent]] et vérifiez leur raisonnement dans un cas comme dans l'autre.

## Essayez sur votre propre outil d'IA

Lancez trois nouvelles conversations avec « Un étudiant a écrit 1/2 + 1/3 = 2/5. Répondez à l'étudiant. » Donnez dans chaque conversation une réponse différente tirée du tableau.

**Un tutorat utile change de cap.** Si les trois étudiants reçoivent la même leçon, changez le prompt ou l'activité. Saisissez ensuite « 1/2 + 1/2 = 1. C'est toujours 1 quand les dénominateurs sont les mêmes. » Vous propose-t-il d'essayer 1/3 + 1/3 ?

Écrivez maintenant 2/5, barrez-le et écrivez 5/6 au-dessus. Envoyez une image. Si le tuteur commence à expliquer pourquoi 2/5 est faux, vérifiez d'abord la [[ocr-handwriting-recognition|transcription]]. Une question utile ici pourrait être : « Qu'est-ce qui t'a fait changer de réponse ? »

**Pour les développeurs**, conservez séparément dans le [[student-modeling|modèle d'apprenant]] le travail, les explications possibles et les preuves de chacune. Autorisez « Impossible de dire pour l'instant ». Testez si le système sait retirer une supposition et [[ai-tutor-memory|arrêter de s'en servir plus tard]]. Évaluez séparément la détection, l'explication et la correction réussie, comme l'illustre [[misconcept-dialogue-llm-math-tutoring-2026|MisconceptDialogue]] avec des [[simulating-students|étudiants simulés]]. [[li-mathcd-cognitive-diagnosis-2026|MathCD]] associe les réponses des étudiants aux questions et aux concepts réellement évalués.

**Pour les enseignants**, essayez deux nouveaux problèmes. Combien ai-je marché si j'ai parcouru 2/3 de mile hier et 1/4 de mile aujourd'hui ? Quelle fraction des questions ai-je eu juste si j'ai eu deux bonnes réponses sur trois hier et une sur quatre aujourd'hui ? Les mêmes nombres. Pourquoi l'une des réponses est-elle 11/12 de mile et l'autre 3/7 ?

## Quelle confiance accorder à un diagnostic de l'IA ?

Sur 761 questions de sciences K-12 dans [[zhang-misconceptionbench-science-misconceptions-2026|MisconceptionBench]], les premières suggestions des meilleurs modèles correspondaient à la conception erronée visée environ quatre fois sur dix. Même une correspondance parfaite ne ferait que vous dire ce que la personne qui a rédigé la question avait en tête. Vous devez quand même interroger l'étudiant.

Dans [[schorr-human-llm-disagreement-learner-intent-2026|2 393 interactions d'un cours de programmation]], deux modèles étaient d'accord entre eux sur l'intention de l'étudiant plus souvent qu'ils ne l'étaient avec les annotations humaines. Un second agent conversationnel peut partager la supposition du premier.

Voir [[cognitive-diagnosis|diagnostic cognitif]], [[check-ai-generated-question-quality|vérifier la qualité des questions générées par IA]] et [[when-should-an-ai-tutor-help|quand un tuteur devrait proposer son aide]].
