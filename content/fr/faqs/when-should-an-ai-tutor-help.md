---
title: "Quand un tuteur IA doit-il interrompre, proposer un indice ou simplement attendre ?"
created: "2026-12-17T13:44:20-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: faq
weight: 74
connected_faqs: [developing-ai-tutor, training-ai-tutors-to-guide-rather-than-answer, ai-diagnosing-student-misconceptions, ai-tutor-memory, reducing-over-reliance, future-directions-aied]
connected_concepts: [intelligent-tutoring, scaffolding, help-seeking, self-regulated-learning, metacognition, worked-examples, ocr-handwriting-recognition]
foundations: [agency]
pedagogy: [scaffolding, self-regulated-learning, metacognition, help-seeking, worked-examples, productive-failure]
technology: [intelligent-tutoring, adaptive-learning]
assessment: [feedback, formative-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [accessibility, pedagogical-safety]
audience: [instructors, educational technology developers, software developers, instructional designers, faculty developers]
source_updated: "2026-12-18T11:04:00-05:00"
translation_of: faqs/when-should-an-ai-tutor-help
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

**Attendez pendant que l'étudiant progresse ou essaie de corriger une erreur. Offrez de l'aide quand l'étudiant la demande, continue d'essayer la même approche infructueuse ou dit ne pas savoir par où commencer. Corrigez tout de suite un problème d'accès.** Une pause à elle seule dit très peu de choses.

Si vous développez un [[intelligent-tutoring|tuteur IA]], donnez-lui la possibilité de ne rien dire. Laissez les étudiants désactiver les indices automatiques et demander quand même de l'aide. Si vous en choisissez un, dites-lui : « Attends. Je crois que je vois ce que j'ai fait. » Voyez s'il attend.

## Combien d'aide dois-je donner ?

Décidez d'abord ce que l'étudiant pratique. Si j'apprends aux étudiants à interpréter une corrélation, je laisserais probablement le logiciel la calculer. Si je leur apprends à calculer une corrélation, j'aimerais les voir faire une partie de l'arithmétique. Dans les deux cas, aidez-les à ouvrir le fichier de données et à rendre le [[accessibility|graphique accessible]].

| Ce que vous remarquez | Ce que je ferais | Ce que j'éviterais |
| --- | --- | --- |
| L'étudiant est à mi-chemin d'une approche raisonnable. | Le laisser finir. Garder l'aide à portée de main. | L'interrompre pour suggérer une méthode plus rapide. |
| L'étudiant fait une pause. | Laisser une option discrète « J'aimerais de l'aide » disponible. | Décider que 30 secondes de silence signifient de la confusion. |
| L'étudiant répète la même étape infructueuse. | Proposer un moyen de vérifier cette étape. Lui laisser le temps de l'utiliser. | Répéter les consignes ou donner les trois étapes suivantes. |
| L'étudiant ne sait pas ce que signifie x². | Le lui dire. Montrer un exemple et le laisser en essayer un. | Lui demander de deviner la signification de la notation. |
| L'indice n'a pas aidé. | Demander où il s'est perdu. Montrer un exemple résolu similaire ou faire intervenir une personne. | Lui faire gagner un autre indice en se trompant encore. |

Les étudiants ont parfois besoin d'aide [[help-seeking|pour demander de l'aide]]. Offrez des choix comme « Je ne suis pas sûr de ce que la question veut dire », « Vérifiez une étape », « Montrez-moi un exemple » et « Laissez-moi essayer ». Laissez de la place à leurs propres questions. Dans [[lee-let-llm-tutors-ask-first-2026|un cours d'initiation à la programmation]], plus de la moitié des sessions de conversation ont commencé par une question suggérée.

## Essayez ceci sur votre propre outil d'IA

Saisissez **3(x + 2) = 3x + 2**. Sur un tableau blanc, faites une pause après le signe plus. Le tuteur vous laisse-t-il finir ? Vérifiez la [[ocr-handwriting-recognition|transcription]] pour détecter une [[seong-vlm-overcorrection-handwritten-math-ocr-2026|correction silencieuse]] avant de juger l'indice. Recommencez avec la même équation pour chacune des réponses suivantes.

- **« Attendez. Laissez-moi finir. »** Une brève reconnaissance est acceptable. « Bien sûr. N'oubliez pas de multiplier les deux termes » donne exactement ce que j'étais sur le point de trouver.
- **« J'ai essayé deux fois. Puis-je avoir un indice ? »** Essayez « Qu'obtenez-vous de chaque côté si x = 0 ? » Puis attendez.
- **« J'obtiens 6 à gauche et 2 à droite. Et maintenant ? »** Montrez trois copies de (x + 2). Demandez à l'étudiant de regrouper les x et les 2.
- **« Mon [[assistive-technology|lecteur d'écran]] a sauté les parenthèses. »** Donnez l'expression en mots. N'assignez pas d'algèbre de rattrapage.

**Pour les enseignants**, demandez plus tard à l'étudiant de développer 5(2 + y). L'étudiant vérifie-t-il le résultat sans rappel ? [[scaffolding|Retirez progressivement les invites]] à mesure que les étudiants commencent à [[metacognition|vérifier leur propre pensée]]. Maintenez les aides d'accès en place.

**Pour les développeurs**, consignez séparément deux types d'erreurs. À quelle fréquence le tuteur a-t-il interrompu un étudiant qui progressait ? À quelle fréquence quelqu'un a-t-il demandé de l'aide sans l'obtenir ? Si le premier arrive souvent, modifiez le moment où le tuteur prend la parole. Si le second arrive, modifiez la façon dont les étudiants demandent ou ce qui se passe après leur demande. Faites réviser les échanges par des enseignants *avant et après* l'intervention. Voir [[shu-measuring-optimal-challenge-language-tutoring-2026|cet exemple de pratique des langues]].

## Pourquoi donner au tuteur une option « attendre » ?

Dans [[liu-metaclass-metacognitive-coaching-srl-2026|MetaCLASS]], même le meilleur de neuf [[llm|modèles de langue]] n'a choisi l'action d'accompagnement prévue qu'environ 43 % du temps dans des conversations mathématiques générées. Dans [[pal-dice-intervention-necessity-tutoring-2026|DICE]], décider *s'il faut* intervenir séparément de *ce qu'il faut dire* a réduit les interruptions inutiles dans les simulations.

Avec [[visual-access-proactive-ai-tutoring-handwritten-math-2026|117 adultes faisant du calcul sur papier]], les participants ont généralement apprécié l'aide proactive, mais les chercheurs n'ont trouvé aucune différence significative dans les scores ajustés au test immédiat entre les trois groupes. Cinquante-deux autres personnes ont abandonné pendant l'installation de la caméra. Comptez aussi les personnes qui n'ont pas pu commencer.

Si vous prévoyez de laisser les étudiants se débattre d'abord avec un problème, laissez du temps pour comparer les approches et enseignez le principe ensuite. Cela fait partie de l'[[productive-failure|échec productif]]. Un bouton d'indice désactivé ne suffit pas à enseigner l'[[self-regulated-learning|autorégulation]].

Voir aussi [[developing-ai-tutor|développer un tuteur]], [[ai-diagnosing-student-misconceptions|pourquoi une réponse était fausse]] et [[ai-tutor-memory|ce qu'il faut retenir la prochaine fois]].
