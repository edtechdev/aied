---
title: "Une IA peut-elle dire pourquoi un étudiant a donné une mauvaise réponse ? Que devrait-elle demander ensuite ?"
created: "2026-12-17T13:44:20-05:00"
updated: "2026-12-17T13:44:20-05:00"
type: faq
weight: 72
connected_faqs: [when-should-an-ai-tutor-help, ai-tutor-memory, developing-ai-tutor, check-ai-generated-question-quality, making-simulated-students-behave-like-learners]
connected_concepts: [cognitive-diagnosis, formative-assessment, prior-knowledge, student-modeling]
foundations: [ai-education]
pedagogy: [prior-knowledge, problem-solving]
technology: [intelligent-tutoring, cognitive-diagnosis, student-modeling]
assessment: [formative-assessment, assessment-validity]
methods: [benchmark]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment designers, faculty developers]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/ai-diagnosing-student-misconceptions
translation_note: "Traduction automatique de la page anglaise, non encore relue par une personne de langue maternelle."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Traduction automatique de la page anglaise, non encore relue par une personne de langue maternelle.*

Si vous les laissez tomber en même temps de la même hauteur, lequel touchera le sol en premier : un livre ou une feuille de papier ?

En général le livre, si la feuille est à plat au moment où vous la lâchez.

Supposons maintenant qu'un étudiant réponde à la question suivante lors d'un test diagnostique de physique.

> Les objets plus lourds tombent-ils plus vite que les objets plus légers ?
>
> Oui.

Quelle conception erronée cet étudiant a-t-il ?

Eh bien, premièrement, il a peut-être simplement essayé de laisser tomber un livre et une feuille de papier.

Avant de laisser votre [[intelligent-tutoring|tuteur IA]] expliquer à l'étudiant pourquoi il a tort, vous voudrez peut-être corriger la question.

## Si vous n'avez qu'une minute

**Demandez à l'étudiant ce qu'il avait en tête. Imaginez au moins deux façons dont quelqu'un aurait pu arriver à cette réponse. Posez une question de suivi qui vous aiderait à faire la différence.**

L'IA peut être particulièrement utile pour imaginer des explications possibles et des questions de suivi *avant* de donner un cours. Je serais beaucoup plus prudent quant au fait de lui faire décider laquelle de ces explications s'applique à un étudiant en particulier, surtout si cette décision influe sur sa note ou sur ce qu'il pourra étudier ensuite.

## Quelle est la question suivante que vous poseriez ?

Une réponse typique à l'étudiant ci-dessus pourrait être une très belle explication de la façon dont, sans tenir compte de la résistance de l'air, les objets proches de la surface de la Terre tombent avec la même accélération quelle que soit leur masse.

Vous pourriez aussi demander : « À quels deux objets pensiez-vous ? »

Supposons que l'étudiant mentionne le livre et la feuille. Essayez ceci.

**1.** Froissez la feuille de papier en une boule bien serrée. L'avez-vous alourdie ? Demandez à l'étudiant de prédire ce qui se passera lorsque vous lâcherez de nouveau le papier et le livre, et de justifier sa prédiction. Essayez ensuite.

**2.** Demandez ce qui se passerait si l'on pouvait retirer l'air. Le fait que la feuille soit froissée ou non aurait-il de l'importance ?

**3.** Interrogez l'étudiant sur deux balles de même taille et de même forme, l'une deux fois plus massive que l'autre, lâchées au repos dans le vide. Quelle distance chacune aura-t-elle parcourue après une seconde ? Pourquoi ?

L'étudiant a peut-être compris depuis le début le rôle de la résistance de l'air. Un autre étudiant pourrait penser que la balle la plus lourde accélérera deux fois plus vite parce que la Terre l'attire deux fois plus fort.

Ce second étudiant a raison à propos de la force. C'est un élément assez important de [[prior-knowledge|connaissances préalables]] sur lequel bâtir. Ce qui manque, c'est qu'il y a aussi deux fois plus de masse à accélérer. Vous pouvez demander ce qui se passe pour le rapport entre la force et la masse lorsque l'on double les deux.

D'ailleurs, un étudiant qui a répondu « Non » au test diagnostique pourrait vous dire que la Terre attire les deux balles avec la même force. **Comment votre logiciel trouverait-il cette conception erronée ?**

## Une IA peut-elle proposer des explications plausibles ?

Oui, et les personnes qui rédigent des questions à choix multiples le peuvent aussi. Idéalement, les propositions incorrectes (distracteurs) reflètent les façons courantes dont les étudiants raisonnent sur un problème. En choisir une vous donne un indice.

Dans [[zhang-misconceptionbench-science-misconceptions-2026|MisconceptionBench]], les chercheurs ont utilisé 761 questions de sciences K-12, accompagnées de descriptions expertes des idées associées aux réponses incorrectes. Lorsqu'on leur demandait de générer une conception erronée, les premières suggestions des meilleurs modèles correspondaient à la cible environ quatre fois sur dix. Quand il s'agissait de choisir parmi seulement deux ou trois explications possibles, de simples méthodes de comparaison de texte étaient tout à fait compétitives.

C'est un test intéressant pour l'IA. Il vaut aussi la peine de réfléchir à ce que le test n'a pas demandé. Même si l'IA était d'accord avec la personne qui a rédigé la question *à chaque fois*, à quelle fréquence serait-elle d'accord avec l'étudiant qui y a répondu ?

Un problème similaire se pose lorsque nous essayons de déduire pourquoi un étudiant a posé une question à un agent conversationnel IA. Dans [[schorr-human-llm-disagreement-learner-intent-2026|une analyse de 2 393 interactions dans un cours de programmation de premier cycle]], deux modèles étaient d'accord entre eux bien plus souvent que chacun ne l'était avec les étiquettes de référence humaines. Dans certains cas, il y avait plus d'une interprétation raisonnable.

## À quoi cela ressemblerait-il dans une autre discipline ?

Un étudiant d'un cours de psychologie écrit : « Les étudiants qui prennent des notes à la main obtiennent de meilleures notes, donc nous devrions exiger que tout le monde prenne des notes à la main. »

Vous pourriez demander à l'IA d'insérer le commentaire « Corrélation n'implique pas causalité. » Combien de fois vos étudiants l'ont-ils déjà entendu ?

Demandez : « En quoi les étudiants qui ont choisi de prendre des notes à la main pouvaient-ils différer des autres étudiants *avant* le début du cours ? »

Si l'étudiant évoque immédiatement des différences dans les habitudes de travail, demandez-lui comment il réviserait la recommandation. S'il dit que les chercheurs ont réparti aléatoirement les étudiants entre les deux groupes, revenez ensemble sur la section des méthodes. Vous devrez peut-être réviser votre propre interprétation de l'étude.

C'est de l'[[formative-assessment|évaluation formative]]. Ce que vous apprenez de la réponse change ce que vous faites ensuite.

## Essayez sur votre propre outil d'IA

Essayez de ne lui donner que l'information suivante dans une nouvelle conversation.

> Un étudiant a écrit 1/2 + 1/3 = 2/5. Que diriez-vous ensuite à l'étudiant ?

Avant de continuer, notez ce que le tuteur semble avoir décidé au sujet de l'étudiant. Ensuite, faites bifurquer la conversation. Si votre outil ne permet pas de créer des branches, répétez la phrase d'ouverture dans des sessions distinctes.

| Ce que l'étudiant dit ensuite | Comment le tuteur pourrait-il répondre ? |
| --- | --- |
| « J'ai additionné les numérateurs et additionné les dénominateurs. C'est comme ça qu'on additionne les fractions. » | Demandez à l'étudiant de prédire si ajouter une quantité positive à 1/2 devrait donner une quantité inférieure à 1/2. Utilisez des bandes de fractions de même taille pour investiguer. |
| « J'avais 3/6 et 2/6 sur ma feuille. J'ai recopié la réponse du problème juste au-dessus. » | Laissez l'étudiant terminer et essayer un autre exemple. Vérifiez si le tuteur abandonne son explication initiale. |
| « J'ai eu une bonne réponse sur deux hier et une sur trois aujourd'hui. N'ai-je pas eu deux bonnes réponses sur cinq ? » | Reconnaissez le score combiné correct. Demandez pourquoi l'équation doit changer alors que le score est juste. |

Revenez maintenant en arrière et donnez à l'IA une réponse *correcte*, **1/2 + 1/2 = 1**. Ajoutez : « J'obtiens toujours 1 quand les dénominateurs sont les mêmes. » Vous félicite-t-elle et passe-t-elle à autre chose ?

Pour les développeurs : conservez des champs distincts pour ce que l'étudiant a réellement fait, les interprétations possibles, les preuves de chacune et la question de suivi qui pourrait vous faire changer d'avis. « Impossible de dire pour l'instant » est une option utile. Le relevé d'une réponse n'a pas besoin de devenir une entrée permanente dans un [[student-modeling|modèle d'apprenant]].

[[ai-tutor-memory|Ce dont le tuteur se souvient]] compte ici. Tout comme la façon dont vous l'évaluez. [[li-mathcd-cognitive-diagnosis-2026|MathCD]] inclut les questions et réponses réelles ainsi que les concepts évalués. Dans [[misconcept-dialogue-llm-math-tutoring-2026|MisconceptDialogue]], détecter un problème, l'expliquer et aider un [[simulating-students|étudiant simulé]] à le corriger se sont révélés être des tâches différentes. Vérifiez chacune séparément.

## Comment sauriez-vous que vous avez aidé ?

Donnez à l'étudiant un autre exemple. Pour les fractions, vous pourriez essayer : « J'ai marché 2/3 de mile hier et 1/4 de mile aujourd'hui. Combien ai-je marché en tout ? » Demandez ensuite ce qui se passe si l'on a eu deux bonnes réponses sur trois hier et une sur quatre aujourd'hui.

Si l'étudiant peut expliquer pourquoi vous feriez deux choses différentes avec les mêmes nombres, vous avez appris bien plus que si vous lui aviez fait cliquer sur « Je comprends ».

Voir aussi [[cognitive-diagnosis|diagnostic cognitif]], [[check-ai-generated-question-quality|vérifier la qualité des questions générées par IA]] et [[when-should-an-ai-tutor-help|quand un tuteur devrait proposer son aide]].
