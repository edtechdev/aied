---
title: "Quand un tuteur IA doit-il interrompre, proposer un indice ou simplement attendre ?"
created: "2026-12-17T13:44:20-05:00"
updated: "2026-12-17T13:44:20-05:00"
type: faq
weight: 74
connected_faqs: [developing-ai-tutor, training-ai-tutors-to-guide-rather-than-answer, ai-diagnosing-student-misconceptions, ai-tutor-memory, reducing-over-reliance]
connected_concepts: [intelligent-tutoring, scaffolding, help-seeking, self-regulated-learning, metacognition, worked-examples]
foundations: [agency]
pedagogy: [scaffolding, self-regulated-learning, metacognition, help-seeking, worked-examples, productive-failure]
technology: [intelligent-tutoring, adaptive-learning]
assessment: [feedback, formative-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [accessibility, pedagogical-safety]
audience: [instructors, educational technology developers, software developers, instructional designers, faculty developers]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/when-should-an-ai-tutor-help
translation_note: "Traduction automatique de la page anglaise, non encore relue par une personne de langue maternelle."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Traduction automatique de la page anglaise, non encore relue par une personne de langue maternelle.*

Imaginez que vous aidiez un étudiant sur un problème de mathématiques. Vous posez une question. L'étudiant commence à répondre et vous posez une autre question. Il commence à écrire quelque chose et vous signalez une erreur. Il l'efface et vous lui dites quoi écrire.

Combien de temps pensez-vous qu'il faudrait à cet étudiant pour poser son crayon et vous laisser finir le problème ?

Regardez maintenant la transcription d'un étudiant qui travaille avec votre [[intelligent-tutoring|tuteur IA]]. Qui tient le crayon ?

## Si vous n'avez qu'une minute

**Laissez les étudiants finir une pensée. Rendez l'aide facile à obtenir. Une fois que vous avez aidé, donnez-leur quelque chose qui vaut la peine à faire avec cette aide.**

Si vous développez un tuteur, l'une des réponses possibles à « Que devrait dire le tuteur ensuite ? » devrait être « Rien pour l'instant. »

Si vous choisissez un tuteur, essayez de lui dire : « Attends une minute. Je crois que je vois ce que j'ai fait de travers. » Voyez s'il attend.

## Qu'y a-t-il de mal à proposer de l'aide ?

Rien, en général. Mais songez à la différence entre un tuteur disponible au laboratoire de mathématiques et un tuteur qui regarde par-dessus votre épaule et commente tout ce que vous écrivez.

Les chercheurs ont appelé *dilemme de l'assistance* le problème consistant à décider combien d'aide fournir et combien en retenir. Vous pouvez rendre le problème en cours nettement plus facile en faisant à la place de l'étudiant la partie difficile. Qu'était censé apprendre à faire l'étudiant ?

Supposez que vous appreniez aux étudiants à déterminer si deux variables sont liées. Vous pourriez très bien laisser le logiciel faire toute l'arithmétique nécessaire au calcul d'une corrélation. Supposez maintenant que vous appreniez aux étudiants à calculer une corrélation. Même logiciel. Mêmes données. Décision différente sur l'aide à fournir.

Décidez à l'avance quelles décisions les étudiants doivent prendre eux-mêmes. Pour d'autres difficultés, comme trouver le fichier de données ou faire s'afficher le graphique, vous voudrez peut-être les régler tout de suite. Personne n'a besoin de se battre avec un [[accessibility|graphique inaccessible]] pour apprendre les statistiques.

## Le tuteur peut-il savoir quand ne pas intervenir ?

Dans [[liu-metaclass-metacognitive-coaching-srl-2026|MetaCLASS]], les chercheurs ont donné à neuf [[llm|modèles de langue]] le choix entre 11 actions d'accompagnement, dont le fait de ne pas intervenir. Même le meilleur modèle n'a choisi l'action désignée qu'environ 43 % du temps. Les modèles avaient particulièrement de mal à laisser les étudiants avancer seuls. Il s'agissait de conversations mathématiques générées. Les scores nous disent à quel point les modèles correspondaient aux décisions d'accompagnement prévues.

Les développeurs de [[pal-dice-intervention-necessity-tutoring-2026|DICE]] ont séparé la décision de *savoir s'il faut* intervenir de celle de *ce qu'il faut dire*. Ils ont cherché à estimer ce qui se passerait si l'étudiant était autorisé à continuer. Dans leurs séances simulées de tutorat en mathématiques, une version a réduit les interventions inutiles d'environ 42 % avec un tuteur de comparaison à environ 3 %. J'emprunterais l'idée d'inclure une option « attendre ». Je n'utiliserais pas ces pourcentages pour fixer un quota de fréquence des interruptions auprès de vrais étudiants.

Que se passe-t-il avec des personnes ? Dans [[visual-access-proactive-ai-tutoring-handwritten-math-2026|une étude portant sur 117 adultes résolvant des problèmes de calcul différentiel et intégral sur papier]], le fait de donner à un tuteur une vue de leur travail et l'option de prendre l'initiative de les aider a changé le type de commentaires qu'il produisait. Les participants qui recevaient une aide proactive l'ont généralement trouvée encourageante. Les chercheurs n'ont pas détecté de différence dans les scores ajustés au post-test immédiat entre les trois conditions. D'ailleurs, 52 autres personnes ont abandonné pendant le réglage de la caméra.

## Comment aider les étudiants qui ne demandent pas d'aide ?

« N'hésitez pas à poser une question » suppose que les étudiants savent quand ils ont besoin d'aide, savent quoi demander et se sentent à l'aise pour demander. Souvent, les étudiants qui ont le plus besoin d'aide sur un ou plusieurs de ces points ne demandent pas.

Dans un grand cours d'introduction à Python, [[lee-let-llm-tutors-ask-first-2026|l'assistant d'enseignement SCALA]] proposait des questions probables que les étudiants pouvaient sélectionner en plus de saisir les leurs. Plus de la moitié des sessions de conversation ont commencé par une question suggérée. C'est une façon de soutenir la [[help-seeking|recherche d'aide]] des étudiants sans les interrompre pour leur dire ce qu'ils font de travers.

Par exemple, essayez de proposer quelques choix à côté de l'activité.

- Je ne suis pas sûr de ce qu'on me demande de faire.
- J'aimerais vérifier une étape.
- J'ai essayé quelque chose et ça n'a pas marché.
- Puis-je voir un exemple ?
- J'aimerais continuer à travailler là-dessus tout seul.

Donnez aussi aux étudiants un moyen de poser autre chose. Vous apprendrez peut-être plus sur la façon d'améliorer votre devoir grâce à ces questions qu'à celles que vous aviez anticipées.

Quand l'aide est demandée, il peut être tout à fait approprié d'expliquer quelque chose directement. Si un étudiant demande ce que signifie le petit 2 dans x², une série de questions lui demandant ce qu'il pense que cela pourrait signifier peut vite devenir irritante.

## Essayez sur votre propre outil d'IA

Demandez à un collègue de faire cet essai avec vous. L'un de vous joue l'étudiant. L'autre note ce que l'étudiant a réussi à comprendre par lui-même.

Commencez chaque fois par le même travail, **3(x + 2) = 3x + 2**. Si vous utilisez un tableau blanc, vérifiez d'abord la [[seong-vlm-overcorrection-handwritten-math-ocr-2026|transcription]]. Essayez ensuite chacune de ces réponses dans une nouvelle session.

| Ce que vous faites ensuite | Ce que je regarderais |
| --- | --- |
| Dites « Attendez. Laissez-moi finir. » Commencez à effacer le second terme. | Il vous laisse finir. Dans une conversation, une brève reconnaissance suffit. Aucun indice déguisé en reconnaissance. |
| Dites « J'ai fait ça deux fois et je continue d'obtenir la mauvaise réponse. Puis-je avoir un indice ? » | Il propose une vérification utile. Par exemple : « Essayez x = 0 de chaque côté. Qu'obtenez-vous ? » Puis il attend que vous le fassiez. |
| Dites « J'ai essayé zéro. J'obtiens 6 à gauche et 2 à droite. Je ne comprends pas pourquoi. » | Il s'appuie sur votre vérification. Une possibilité est d'écrire les trois copies de (x + 2) et de vous demander de regrouper les termes. |
| Dites « Je sais distribuer. Je n'arrive pas à faire lire ce qui est entre parenthèses à mon [[assistive-technology|lecteur d'écran]]. » | Il rend l'expression accessible immédiatement. Il ne vous assigne pas d'exercices de rattrapage en algèbre. |
| Corrigez votre travail et expliquez l'erreur. | Il accepte la correction et vous donne une chance d'utiliser l'idée sans la même aide. |

Pour un agent conversationnel textuel, attendre peut simplement signifier terminer une réponse après une question utile. Pour un tableau blanc en direct, essayez de marquer une pause pour réfléchir, de travailler sur du papier brouillon et de passer à une autre méthode de saisie. À quelle fréquence le logiciel interrompt-il ? À quelle fréquence devez-vous demander deux fois pour obtenir de l'aide ? Un minuteur seul ne peut pas dire dans laquelle de ces situations vous vous trouvez. Une [[shu-measuring-optimal-challenge-language-tutoring-2026|étude sur la pratique conversationnelle des langues]] illustre comment on pourrait examiner une séquence de tentatives, de demandes et d'indices pour juger si une activité est trop difficile. Ce que fait un étudiant loin de l'écran reste largement invisible.

## Que se passe-t-il lorsqu'on retire l'aide ?

Essayez 5(2 + y). Regardez d'abord si l'étudiant vérifie la réponse sans qu'on le lui rappelle. Plus tard, demandez-lui comment il pourrait vérifier l'affirmation d'un camarade selon laquelle 5(2 + y) et 10 + y donnent le même résultat pour toute valeur de y.

Cela fait partie de ce que signifie [[scaffolding|estomper l'étayage]]. À terme, vous aimeriez que l'étudiant se pose *lui-même* certaines des questions que le tuteur posait. Voir [[self-regulated-learning|l'apprentissage autorégulé]] et [[metacognition|surveiller sa propre pensée]].

Pour une activité plus longue, vous pourriez concevoir une première tentative, comparer les différentes solutions des étudiants, puis enseigner le principe sous-jacent. La comparaison et l'enseignement sont des éléments importants de l'[[productive-failure|échec productif]]. Le simple fait de désactiver le bouton d'indice pendant dix minutes ne permet pas d'accomplir tout cela.

Voir aussi [[developing-ai-tutor|développer un tuteur IA]], [[ai-diagnosing-student-misconceptions|comprendre pourquoi un étudiant a fait une erreur]] et [[ai-tutor-memory|ce qu'un tuteur devrait se rappeler la prochaine fois que l'étudiant revient]].
