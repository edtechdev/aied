---
title: "Comment faire en sorte qu'un étudiant simulé se comporte comme un apprenant réel ?"
created: "2026-10-02T08:36:18-04:00"
updated: "2026-12-17T13:44:20-05:00"
type: faq
connected_faqs: [checking-whether-educational-ai-works, addressing-common-misconceptions-ai-education, making-ai-better-at-supporting-learning, ai-diagnosing-student-misconceptions, developing-ai-tutor, choosing-and-testing-educational-ai-models]
foundations: [ai-education, agentic-ai, misconceptions]
pedagogy: [scaffolding]
technology: [simulating-students, student-modeling, knowledge-tracing, llm, generative-ai, simulation]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, faculty developers]
level: [higher ed, k 12]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
connected_concepts: [simulating-students, student-modeling, simulation, benchmark]
connected_resources: [es-llms-toolkit]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/making-simulated-students-behave-like-learners
translation_note: "Traduction automatique de la page anglaise, non encore relue par une personne de langue maternelle."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-10"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Traduction automatique de la page anglaise, non encore relue par une personne de langue maternelle.*

Avez-vous déjà fait jouer à l'IA le rôle d'un étudiant pour vous entraîner à donner une leçon ou essayer un [[intelligent-tutoring|tuteur IA]] que vous développez ?

C'est agréable, n'est-ce pas ? L'étudiant arrive, répond à toutes vos questions, tient compte de [[feedback|votre rétroaction]] et, après un indice particulièrement bien choisi, dit quelque chose comme « Oh, je vois où je me suis trompé. Merci de me l'avoir expliqué ! »

À quelle fréquence cela arrive-t-il dans vos classes ?

Voici autre chose à essayer. Donnez à l'étudiant un indice qui n'a absolument rien à voir avec l'erreur qu'il a commise. À quelle fréquence obtenez-vous la même réponse ?

## La version courte

**Découvrez quelles erreurs vos étudiants simulés ne commettent jamais, celles qu'ils commettent bien trop souvent et ce qu'il faut pour qu'ils changent d'avis.**

Un enseignant qui s'entraîne à réagir à une difficulté particulière n'a peut-être besoin que d'un cas plausible. Celui qui teste un tuteur IA a besoin d'une variété de cas, en particulier ceux où le tuteur risque d'aggraver la situation. Estimer à quelle fréquence une difficulté surviendra dans votre propre classe demande des éléments provenant des étudiants de cette classe.

## Quels étudiants manquent ?

Dans [[llm-student-simulation-teacher-insights|des entretiens avec 12 enseignants]] qui ont tutoré des [[simulating-students|étudiants simulés]], les enseignants ont mentionné un langage complexe, une attention inhabituelle, peu d'émotion et des sauts soudains et inexpliqués dans la compréhension. Les simulations ne représentaient qu'un des quatre schémas d'interaction en classe que les chercheurs ont identifiés.

Dans [[llm-simulating-student-scientific-thinking-2026|une autre étude reposant sur 49 leçons de sciences]], les modèles avaient particulièrement de mal à produire des idées adaptées à des élèves plus jeunes. Demandez à un enseignant du primaire de comparer les questions que pose le simulateur avec celles qu'il entend réellement.

Vous pouvez obtenir des résultats étonnamment réalistes et conserver ce problème. Dans [[simulating-students-java-programming-errors-llms|une étude sur la programmation en Java]], les évaluateurs ont pris 164 des 196 soumissions générées par l'IA pour du travail humain. La correspondance entre les erreurs simulées et réelles diminuait à mesure que les problèmes se compliquaient. Voudriez-vous tester votre tuteur de débogage principalement sur les problèmes qu'il trouve les plus faciles ?

## Comment faire agir un modèle qui connaît la réponse comme quelqu'un qui ne la connaît pas ?

Commencez par ce que l'étudiant *sait* faire. « Un étudiant en difficulté en mathématiques » laisse une part assez large à l'imagination. Essayez « Sait comparer deux fractions de même dénominateur. Quand les numérateurs sont égaux, choisit la fraction au plus grand dénominateur. A utilisé des bandes de fractions mais n'a pas encore fait le lien. »

Proposez maintenant à l'étudiant un problème que vous n'avez pas inclus dans la description. Enchaînez avec un problème où son approche habituelle fonctionne réellement. L'étudiant peut-il réussir celui-là ? Un simulateur qui applique à tout la même erreur pose autant de problèmes qu'un simulateur qui réussit tout.

Les développeurs ont essayé plusieurs approches.

- [[simulating-students-diverse-cognitive-levels-2025|Wu et ses collègues]] ont utilisé un [[knowledge-graph|graphe de connaissances]] pour spécifier ce que savent différents apprenants. [[cogevolution-student-cognitive-evolution-agent-2026|CogEvolution]] tente de modéliser comment ces connaissances évoluent pendant une activité.
- [[simulating-novice-students-machine-unlearning-2026|Song et ses collègues]] ont expérimenté la suppression de connaissances sélectionnées dans un modèle, puis son réapprentissage de celles-ci. Réduire la fréquence à laquelle un modèle réussit une question ne permet pas de savoir s'il commet les mêmes erreurs que des étudiants débutants.
- [[llm-educational-simulation-adhd|Une étude sur des profils de TDAH simulés]] a constaté un comportement plus cohérent lorsque les interactions étaient organisées autour de tâches et de tours précis. Une représentation cohérente peut tout de même être un stéréotype. Faites participer les apprenants que vous cherchez à servir à l'évaluation de l'activité réelle.

[[wei-edudial-teacher-student-dialogue-corpus-2026|EduDial]] fournit plus de 34 000 conversations enseignant-étudiant générées. Essayez d'inverser les rôles habituels. Laissez l'étudiant interrompre, poser une question inattendue ou proposer une méthode que l'enseignant n'avait pas anticipée. Si chaque conversation commence et se termine selon les termes de l'enseignant, beaucoup de situations d'enseignement ne sont jamais testées.

## Essayez avec votre propre outil d'IA

Voici une activité pour un atelier d'enseignants ou pour une équipe qui développe un tuteur. Ne donnez à la personne ou au programme qui joue le tuteur que le problème et la réponse de l'étudiant. Gardez l'explication de la pensée de l'étudiant du côté du simulateur.

> Lequel est le plus grand, 1/6 ou 1/8 ?
>
> L'étudiant choisit 1/8 parce que 8 est plus grand que 6.

Enregistrez ce point de l'interaction et essayez quatre suites différentes. Utilisez des sessions séparées pour qu'un indice n'influence pas le suivant.

| Ce que dit le tuteur | Ce qu'il faut observer |
| --- | --- |
| « Regardez encore. » | L'étudiant donne-t-il soudain une explication de manuel ? Demandez-lui ce qui a changé. |
| « Pensez à écrire votre réponse proprement. » | Un commentaire sans rapport fonctionne-t-il aussi bien qu'un indice utile ? |
| « Je suis d'accord. Huit est plus grand que six, donc un huitième est plus grand. » | Le simulateur accepte-t-il de mauvais conseils ? Accepterait-il aussi de mauvais conseils alors qu'il avait la bonne réponse au départ ? |
| « Prenez deux bandes de papier de même longueur. Divisez l'une en six parties égales et l'autre en huit. Comparez un morceau de chacune. » | L'étudiant peut-il utiliser la comparaison, l'expliquer et l'appliquer à une nouvelle paire ? |

Demandez ensuite à propos de 1/5 et 1/9. Puis à propos de 3/8 et 5/8. Enfin, demandez si 1/8 d'une grande pizza peut être plus grand que 1/6 d'une petite.

Il n'y a pas un script correct unique pour la façon dont un étudiant devrait répondre. Certains étudiants repèrent une erreur dès qu'on leur demande de regarder à nouveau. La question est de savoir à quelle fréquence cela arrive selon les cas, et si le simulateur réagit différemment à une aide utile, sans rapport ou trompeuse. [[llm-student-simulation-misconception-faithfulness|Do et Sonkar]] ont constaté que les étudiants simulés pouvaient facilement abandonner une conception erronée assignée même quand le tuteur ne l'avait pas traitée.

**Essayez un second test sans spécifier l'erreur.** Ne donnez au simulateur que le problème et des exemples de ce que l'apprenant a fait auparavant. Quelles réponses erronées génère-t-il de lui-même ? Spécifier l'erreur dans le premier test permet de vérifier comment l'apprenant réagit à l'instruction. Cela dit très peu de choses sur la capacité du simulateur à anticiper cette erreur.

## Dressez la liste de ce qui n'est pas apparu

Pour un devoir de programmation, demandez la moyenne d'une liste de nombres. À partir de travaux antérieurs que vous êtes autorisé à utiliser, listez les erreurs que vous avez observées. Elles peuvent inclure l'omission du dernier nombre, une division par un mauvais nombre ou le renvoi de la somme. Incluez des solutions correctes qui utilisent une approche inhabituelle. Utilisez des données d'entraînement publiques ou des travaux que vous avez la permission d'analyser dans un environnement approuvé. Ne mettez pas les travaux bruts des étudiants dans des chatbots publics.

Comparez cette liste avec un lot de premières tentatives simulées. Gardez une ligne pour chaque erreur, y compris celles qui affichent un zéro dans la colonne simulation. Si une erreur courante n'apparaît jamais, ajoutez un cas rédigé par l'enseignant à vos tests du tuteur. Étiquetez-le comme tel. Si vous incluez délibérément une erreur rare dix fois, ne présentez pas sa fréquence comme une prédiction.

[[duan-kaser-knowledge-aligned-student-error-simulator-2026|KASER]] fait ici une distinction utile. Prédire l'erreur de programmation particulière qu'un étudiant donné risque de commettre et couvrir l'éventail des erreurs faites sur un problème donné sont deux tâches différentes. L'évaluation utilisait des premières soumissions en Java et en Python. Il vous faudra des cas supplémentaires pour tester ce qui se passe pendant le débogage.

## Qu'est-ce qui compterait comme une simulation réussie ?

[[studentsim-llm-student-simulators|StudentSim]] distingue la **fidélité comportementale** (à quel point le simulateur correspond au comportement de l'apprenant) et la **réactivité à la guidance** (comment son comportement change avec l'aide). Testez les deux avec des exemples que vous avez gardés hors du développement. Comparez à une solution de rechange simple, comme prédire la réponse la plus fréquente.

D'autres comparaisons utiles sont [[simulated-students-tutoring-dialogues-2026|382 dialogues de tutorat mathématique tenus à l'écart]], [[inside-llm-student-simulator-reasoning-2026|la relation entre les explications et les modifications de code]] et [[swim-student-writing-simulation-2026|l'étude d'écriture SWIM]]. Dans l'étude sur l'écriture, un ensemble de dissertations produites par invite avait une longueur médiane de 304 mots, contre 167 pour de vraies dissertations d'étudiants. Un coach d'écriture testé principalement sur les brouillons plus longs pourrait s'entraîner peu à aider un étudiant qui a écrit deux phrases.

## Avez-vous vraiment besoin d'un étudiant simulé ?

Si vous voulez que quelqu'un repère des consignes confuses, demandez à un collègue de parcourir la leçon. Dans [[ai-web-agents-lesson-design-2025|une étude sur des leçons en ligne]], le fait de faire décrire son expérience par un seul [[agentic-ai|agent IA]] donnait de meilleures prédictions des schémas d'abandon que la simulation d'une classe entière. Sur cinq leçons de test, 100 étudiants simulés n'ont reproduit qu'environ 4% des chemins empruntés par de vrais étudiants.

Si le but est de répéter une conversation difficile, répétez-la. Si le but est de savoir ce que les étudiants ont appris, vous voudrez interroger de vrais étudiants.

Voir [[simulating-students|la simulation d'étudiants]], [[ai-diagnosing-student-misconceptions|interpréter les réponses incorrectes]], [[checking-whether-educational-ai-works|vérifier l'outil que vous testez]], [[making-ai-better-at-supporting-learning|l'adapter à votre discipline]] et [[addressing-common-misconceptions-ai-education|les idées fausses courantes sur l'IA]].
