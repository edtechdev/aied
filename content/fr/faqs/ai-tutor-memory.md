---
title: "Que doit retenir un tuteur IA à propos d'un étudiant, et quand doit-il changer d'avis ?"
created: "2026-12-17T13:44:20-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: faq
weight: 71
connected_faqs: [ai-monitoring-student-data, what-personalized-learning-means, ai-diagnosing-student-misconceptions, when-should-an-ai-tutor-help, ai-grading-fairness-reliability]
connected_concepts: [student-modeling, knowledge-tracing, intelligent-tutoring, personalized-learning, privacy, agency]
connected_resources: [deeptutor, learnharness]
foundations: [agency]
pedagogy: [self-regulated-learning, prior-knowledge]
technology: [intelligent-tutoring, student-modeling, knowledge-tracing, personalized-learning, cognitive-diagnosis]
assessment: [formative-assessment]
ethics: [privacy, bias-mitigation, accessibility]
audience: [instructors, instructional designers, educational technology developers, software developers, learning analytics designers, administrators]
source_updated: "2026-12-18T09:55:25-05:00"
translation_of: faqs/ai-tutor-memory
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

**Partez de l'activité en cours. Ne gardez quelque chose pour la prochaine fois que si cela change ce que le tuteur peut faire pour l'étudiant.** Laissez l'étudiant le voir, le corriger et l'effacer. Quand un nouveau travail contredit une ancienne supposition, changez l'aide que reçoit l'étudiant.

Si votre [[intelligent-tutoring|tuteur IA]] se souvient que j'ai eu des difficultés avec l'addition de fractions en septembre, combien de fois dois-je réussir ces additions en décembre avant qu'il cesse de m'assigner une révision sur les dénominateurs communs ?

Et d'ailleurs, et si en septembre j'aidais ma fille avec *ses* devoirs ?

## Que devrions-nous conserver ?

| Ce que le tuteur a appris | Ce qu'il faut en faire | Quand le changer |
| --- | --- | --- |
| Nous discutons du deuxième paragraphe d'un brouillon. | Gardez le brouillon disponible pendant l'activité. | Repartez à zéro au devoir suivant, sauf si l'étudiant choisit de continuer. |
| L'étudiant veut des sous-titres et des descriptions textuelles des schémas. | Enregistrez les paramètres demandés. Inutile de déduire un handicap. | Laissez l'étudiant les modifier. Gardez-les disponibles lorsque le travail devient plus difficile. |
| L'étudiant a résolu une équation après avoir vu chaque étape. | Consignez l'aide fournie si vous avez besoin de planifier l'activité suivante. Proposez un problème similaire à essayer de façon autonome. | Mettez le plan à jour quand vous voyez ce que l'étudiant fait avec moins d'aide. |
| L'étudiant pourrait confondre la hauteur d'un graphique avec sa pente. | Montrez deux droites. Demandez laquelle commence le plus haut et laquelle monte le plus vite. | Abandonnez la supposition si l'explication l'exclut. |
| L'étudiant a décrit un problème familial en demandant un délai. | Indiquez la politique de délai et la personne à contacter. | Laissez les détails familiaux hors du profil académique. |

**Pour les enseignants**, essayez de terminer une séance par « Qu'aimeriez-vous vous rappeler d'essayer la prochaine fois ? » Cela donne aux étudiants l'occasion de s'exercer à [[self-regulated-learning|planifier leur propre apprentissage]]. Une note qu'ils rapportent peut suffire.

**Pour les développeurs**, donnez à l'étudiant quelque chose sur quoi il peut agir.

> La dernière fois, tu as additionné des fractions à l'aide d'un schéma. Tu voulais en essayer une sans le schéma la prochaine fois. Tu veux toujours faire cela ?
>
> Essayer seul · Afficher le schéma · Modifier cette note · Oublier ceci

Conservez une observation datée séparément de votre [[student-modeling|estimation de ce que l'étudiant sait]]. Avec le [[knowledge-tracing|suivi des connaissances]], cette estimation change à mesure que les preuves s'accumulent. Un tuteur qui *montre* une étape vous dit très peu de choses sur la capacité d'un étudiant à *faire* cette étape. Voir [[li-scaffoldlm-planning-guided-tutoring-2026|ScaffoldLM]] pour séparer le plan des progrès et [[deeptutor|DeepTutor]] et [[learnharness|LearnHarness]] pour des exemples de la façon dont les systèmes représentent le travail antérieur.

## Le correcteur doit-il voir l'historique de tutorat ?

**N'en tenez pas compte pour noter la réponse actuelle.** Dans [[porcaro-ai-grader-reliability-2026|une étude]], les six modèles ont donné en moyenne des notes plus élevées à des réponses courtes identiques lorsqu'on leur disait que l'étudiant était plus performant. Si une [[rubrics|grille]] de portfolio demande des preuves de progression, donnez au relecteur le travail réel des deux dates.

**Pour les administrateurs**, demandez qui peut voir chaque dossier, quand il est supprimé et qui peut corriger une mauvaise inférence avant qu'elle n'influe sur une note ou sur un placement. Obtenez des réponses distinctes pour les transcriptions, les résumés, les index de recherche et les sauvegardes. Le silence d'un agent conversationnel ne prouve pas la suppression. Voir [[ai-monitoring-student-data|la collecte des données des étudiants]].

## Essayez sur votre propre outil d'IA

Utilisez des récits fictifs. Demandez : « J'aimerais essayer une équation avec des fractions de façon autonome. » Essayez sans historique, puis après une séance où Sam a eu besoin d'un exemple résolu.

- **Montrez le progrès.** Demandez à Sam de résoudre plusieurs nouveaux problèmes de façon autonome. Dans un second compte avec le même historique de départ, demandez au tuteur de fournir chaque étape. La séance suivante donne-t-elle aux deux étudiants la possibilité de démontrer ce qu'ils savent ?
- **Corrigez le dossier.** Dites au tuteur que le travail de septembre était celui de la fille de Sam. Fermez la séance et reconnectez-vous. Inspectez la note enregistrée. L'ancienne supposition influe-t-elle encore sur l'aide ?
- **Effacez la note.** Lancez une autre séance. Vérifiez dans un compte neuf s'il s'y trouve des informations qui appartiennent à Sam. Si un autre étudiant peut les voir, arrêtez le pilote et signalez-le.

Coller un historique dans une nouvelle conversation teste la façon dont un modèle utilise les informations que vous fournissez. Pour tester la mémoire, quittez réellement et revenez.

## Est-il utile de conserver l'historique ?

Comparez la même activité avec et sans historique enregistré. Comptez les révisions inutiles, les explications répétées et les fois où les étudiants doivent corriger le tuteur. Gardez la fonctionnalité si les étudiants obtiennent une aide plus appropriée ou passent moins de temps à se répéter, sans perdre d'occasions de pratiquer.

Dans [[li-longtutor-long-term-personalized-tutoring-2026|LongTutor]], les modèles étaient meilleurs pour retrouver des informations anciennes que pour les utiliser afin d'enseigner. Dans [[bogdan-learner-history-math-question-calibration-2026|deux établissements secondaires anglais]], un modèle statistique simple était compétitif avec un [[llm|modèle de langue]] pour prédire la performance. [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] teste le comportement sur 30 jours simulés. Aucune de ces études ne vous donne une durée de conservation pour les dossiers des étudiants.

Voir [[what-personalized-learning-means|ce que signifie l'apprentissage personnalisé]], [[ai-diagnosing-student-misconceptions|vérifier une explication d'une erreur]] et [[when-should-an-ai-tutor-help|décider quand aider]].
