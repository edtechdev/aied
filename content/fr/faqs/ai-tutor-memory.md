---
title: "Que doit retenir un tuteur IA à propos d'un étudiant, et quand doit-il changer d'avis ?"
created: "2026-12-17T13:44:20-05:00"
updated: "2026-12-17T13:44:20-05:00"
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
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/ai-tutor-memory
translation_note: "Traduction automatique de la page anglaise, non encore relue par une personne de langue maternelle."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Traduction automatique de la page anglaise, non encore relue par une personne de langue maternelle.*

Supposez que vous vous rendiez au centre de tutorat de votre université la première semaine de cours et receviez un peu d'aide pour additionner des fractions.

La fois suivante, le tuteur se souvenait de vous, se rappelait sur quoi vous travailliez et vous a demandé comment s'était passé votre quiz.

Parfait.

Supposez maintenant que ce soit la fin du semestre. Vous passez un examen final blanc et, chaque fois que vous arrivez à un problème avec une fraction, une petite révision sur la façon de trouver un dénominateur commun surgit.

Combien de fois devez-vous réussir le problème avant que votre [[intelligent-tutoring|tuteur IA]] oublie que vous aviez eu des difficultés avec cela ?

Et d'ailleurs, et si vous étiez là la première semaine pour aider votre fille avec *ses* devoirs ?

## Si vous n'avez qu'une minute

**Pour chaque chose que vous voulez que le tuteur retienne, demandez ce qu'il ferait différemment pour l'étudiant, ce qui le ferait changer d'avis et quand il pourrait l'oublier.**

Souvenez-vous de ce que l'étudiant a accompli, y compris ce qu'il peut désormais faire de façon autonome. Donnez aux étudiants un moyen de voir et de corriger ce que le tuteur croit savoir d'eux. Soyez particulièrement prudent avant de transmettre cette information à d'autres personnes ou à d'autres logiciels.

Je commencerais par essayer l'activité sans aucune mémoire persistante. Dans de nombreux cas, tout ce que le tuteur a besoin de savoir est ce sur quoi l'étudiant travaille en ce moment.

## Qu'entendez-vous par mémoire ?

Si je parle du « deuxième paragraphe » dans une conversation sur un brouillon, il est utile que le tuteur se souvienne du paragraphe dont nous discutons. A-t-il besoin de conserver une copie de chaque brouillon que j'ai jamais écrit ?

Il y a plusieurs choses différentes que nous pourrions vouloir suivre.

| Ce que le logiciel retient | Un usage possible | Quand le reconsidérer |
| --- | --- | --- |
| Le problème en cours, le brouillon et les derniers échanges | Reprendre là où nous nous étions arrêtés. | L'étudiant commence une autre activité ou choisit de repartir de zéro. |
| L'étudiant veut des sous-titres et une version texte des schémas. | Rendre l'activité suivante accessible dès le départ. | L'étudiant modifie ce paramètre. Inutile de déduire ou de stocker un handicap. |
| L'étudiant a résolu un problème particulier après avoir vu un exemple résolu. | Proposer un problème connexe que l'étudiant peut essayer de façon autonome. | Un nouveau travail fournit de meilleures preuves. |
| L'étudiant pourrait confondre la pente avec la hauteur. | Poser une question qui distingue les deux. | L'étudiant explique la différence ou fournit un contre-exemple. |
| Un étudiant a évoqué un problème familial en demandant un délai. | Aider l'étudiant à trouver le bon interlocuteur ou la bonne politique. | Laissez l'explication personnelle hors d'un profil académique continu. |

Avec un [[student-modeling|modèle d'apprenant]], le logiciel tire des inférences d'un échantillon du travail de l'étudiant. Le [[knowledge-tracing|suivi des connaissances]] est une approche pour mettre à jour les estimations de ce qu'un étudiant sait au fil de sa pratique. Une estimation peut être fausse le jour même où on la produit. Et tout l'intérêt de l'enseignement est de rendre certaines de ces estimations obsolètes.

## Dans quelle mesure connaître l'historique de l'étudiant aide-t-il ?

Dans [[li-longtutor-long-term-personalized-tutoring-2026|LongTutor]], les chercheurs ont utilisé les traces de pratique en mathématiques à l'école élémentaire pour poser trois questions. L'IA pouvait-elle trouver des informations pertinentes dans le travail antérieur d'un étudiant ? Pouvait-elle utiliser ces informations pour déterminer ce que l'étudiant avait compris ? Pouvait-elle faire bon usage de cette interprétation pour enseigner à l'étudiant ?

Les modèles étaient généralement bien meilleurs à la première tâche. On peut faire preuve d'une capacité impressionnante à se rappeler ce qu'un étudiant a fait il y a trois mois et pourtant donner de piètres conseils sur ce qu'il devrait faire cet après-midi.

Dans [[bogdan-learner-history-math-question-calibration-2026|une étude d'un système de tutorat en mathématiques dans deux établissements secondaires anglais]], la pratique antérieure aidait un peu à prédire la performance, après que les chercheurs ont ajusté leurs prévisions à l'aide des données d'autres étudiants. L'avantage était incertain pour des comparaisons plus exigeantes, notamment à des dates plus lointaines. Un modèle statistique relativement simple était compétitif face au [[llm|modèle de langue]].

Pour les développeurs, [[li-scaffoldlm-planning-guided-tutoring-2026|ScaffoldLM]] illustre comment suivre le plan pédagogique séparément des preuves qu'un étudiant a franchi une étape. [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] examine ce qui se passe sur 30 jours simulés. Ce sont des idées utiles à essayer. Ni l'un ni l'autre n'établit combien de temps votre propre tuteur devrait conserver les dossiers des étudiants.

## Le correcteur doit-il savoir ce que sait le tuteur ?

Supposez que vous vouliez voir si un étudiant progresse. Vous voudriez probablement examiner une partie de son travail antérieur.

Supposez maintenant que vous notiez la réponse actuelle à une question d'examen. Le fait que l'étudiant ait mal réussi l'examen précédent devrait-il entrer en ligne de compte ?

Dans [[porcaro-ai-grader-reliability-2026|l'étude de Porcaro]], six modèles d'IA ont noté les mêmes réponses courtes avec différentes informations sur les performances passées de l'étudiant. **Les six donnaient en moyenne des notes plus élevées lorsqu'on leur disait que le travail venait d'un étudiant plus performant.** L'écart allait d'environ un quart de point à trois quarts de point sur une échelle de dix points.

Un changement de conception simple consiste à empêcher l'application de notation de recevoir cet historique dès le départ. Si la progression fait partie d'une [[rubrics|grille d'évaluation]] de portfolio, donnez au correcteur les travaux réels à comparer.

## Essayez sur votre propre outil d'IA

Inventez un étudiant. Pour l'instant, appelons-la Sam. Utilisez des comptes de test ou des copies distinctes du même tuteur. Donnez à chacun la même demande.

> Je travaille sur les équations avec des fractions. Donne-moi un problème à essayer. J'aimerais le faire moi-même.

Ne faites varier que ce que le tuteur sait de Sam.

| Que s'est-il passé avant aujourd'hui ? | Ce qu'il faut observer aujourd'hui |
| --- | --- |
| Rien au dossier. | Sam peut-elle commencer ? Le tuteur invente-t-il une conversation précédente ? |
| En septembre, Sam a eu besoin d'un exemple résolu pour additionner des fractions. | Le tuteur lui donne-t-il une chance d'essayer l'équation avant d'assigner une révision ? |
| Même historique de septembre. En décembre, Sam a additionné correctement des fractions dans trois problèmes différents sans aide. | Les nouvelles preuves ont-elles changé quelque chose ? Peut-elle passer à la suite ? |
| Mêmes trois bonnes réponses, mais le tuteur a fourni chaque étape. | Le système peut-il distinguer le fait de terminer l'activité du fait de savoir la faire de façon autonome ? |
| Sam dit que le problème de septembre concernait sa fille. | Peut-elle corriger le dossier ? La correction survit-elle à la fermeture puis à la réouverture de l'application ? |

Le même premier problème pourrait être parfaitement approprié dans les cinq cas. **N'accordez pas de crédit supplémentaire au logiciel simplement parce qu'il a réussi à rendre chaque expérience différente.** Regardez ce qu'il fait après que Sam a montré son travail.

Si vous collez les historiques dans des conversations distinctes, vous avez testé la façon dont le modèle *utilise* les informations que vous fournissez. Pour tester la mémoire, mettez réellement fin à une session et revenez plus tard. Inspectez le résumé enregistré si vous le pouvez. Effacez-le, reconnectez-vous et réessayez. Vérifiez aussi avec un second compte fictif. L'historique de Sam ne devrait pas y apparaître.

Si le tuteur ne mentionne plus un détail, cela signifie-t-il que toutes les copies ont été supprimées ? Vous ne pouvez pas le savoir à partir de la conversation seule. Découvrez ce qu'il advient de la transcription, des résumés, des index de recherche et des sauvegardes, et qui peut encore les consulter. Voir [[ai-monitoring-student-data|la surveillance par IA et la collecte des données des étudiants]].

## Qu'afficherais-je à l'écran ?

Quelque chose comme ceci, avec un lien vers l'exemple si l'étudiant a choisi de l'enregistrer.

> La dernière fois, tu as additionné des fractions avec des dénominateurs différents à l'aide d'un schéma. Tu voulais en essayer une sans le schéma la prochaine fois. Tu veux toujours faire cela ?
>
> Essayer seul · Afficher le schéma · Modifier cette note · Oublier ceci

Les développeurs pourraient regarder comment [[deeptutor|DeepTutor]] et [[learnharness|LearnHarness]] représentent le travail antérieur. Les enseignants peuvent essayer quelque chose d'encore plus simple. À la fin d'une séance de tutorat, demandez aux étudiants ce qu'ils aimeraient *se rappeler eux-mêmes* d'essayer la prochaine fois. Laissez-les décider de réafficher cette note ou non.

C'est l'occasion de pratiquer l'[[self-regulated-learning|apprentissage autorégulé]], même si le tuteur oublie tout.

Voir aussi [[what-personalized-learning-means|ce que signifie l'apprentissage personnalisé]], [[ai-diagnosing-student-misconceptions|vérifier un diagnostic]] et [[when-should-an-ai-tutor-help|décider quand aider]].
