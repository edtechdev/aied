---
title: "Comment l'IA peut-elle m'aider à donner de meilleures rétroactions à grande échelle ?"
created: "2026-09-22T19:12:18-04:00"
updated: "2026-12-17T13:44:20-05:00"
type: faq
connected_faqs: [writing-instruction-ai-best-practices, checking-whether-educational-ai-works, ai-save-instructor-time, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, developing-ai-tutor, evaluating-ai-interventions-methods]
connected_podcasts: [compressed-to-the-middle, correct-answer-trap]
connected_videos: [ai-in-the-feedback-loop, demystifying-ai-grading]
weight: 70
technology: [human-in-the-loop-ai]
assessment: [ai-feedback-quality, automated-assessment, feedback, feedback-literacy, formative-assessment, evaluative-judgment, self-assessment, peer-assessment]
methods: [mixed-methods-research, meta-analysis-systematic-review]
research_method: [experiment]
audience: [instructors, assessment designers, assessment professionals, instructional designers, educational technology developers, faculty developers]
level: [higher ed, secondary]
connected_concepts: [feedback, feedback-literacy, ai-feedback-quality, formative-assessment, evaluative-judgment]
pedagogy: [transfer-of-learning, icap-framework]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/ai-feedback-at-scale
translation_note: "Traduction automatique de la page anglaise, non encore relue par une personne de langue maternelle."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash
    role: translation
    date: "2026-09-22"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-01"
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

Supposez que vous enseigniez cinq sections d'un cours de 30 étudiants chacune. Vous passez seulement 10 minutes à donner à chaque étudiant une [[feedback|rétroaction individuelle]] sur un devoir.

Cela fait 25 heures. Pour un seul devoir.

Supposez maintenant que l'IA puisse donner à chacun des 150 étudiants une page de commentaires en quelques minutes. Comment sauriez-vous s'il s'agit d'une amélioration ?

Voici une question que vous pourriez poser aux étudiants la prochaine fois que vous les verrez.

> Qu'avez-vous fait différemment à la suite de la rétroaction reçue sur le dernier devoir ? Pouvez-vous me montrer un exemple ?

Au passage : s'ils ne voient rien, quand leur avez-vous offert la prochaine occasion d'en tenir compte ?

## La version courte

**Donnez aux étudiants quelque chose à faire de la rétroaction pendant qu'ils peuvent encore l'utiliser.** Un commentaire la veille de la remise d'un devoir peut valoir bien plus qu'une page de commentaires deux semaines après la notation.

J'utiliserais l'IA pour aider les étudiants à faire un premier tour d'entraînement, m'aider à repérer un problème partagé par plusieurs étudiants et m'aider à rédiger ou améliorer un commentaire. Je commencerais petit. Essayez un critère sur un devoir, demandez aux étudiants de faire quelque chose de la suggestion et regardez ce qu'ils font au devoir suivant.

## Le travail de qui s'est amélioré ?

Dans [[farrokhnia-genai-feedback-student-revisions-2026|une expérience avec 70 étudiants d'université rédigeant des dissertations argumentatives en persan]], une façon d'inviter ChatGPT a produit une rétroaction mieux notée qu'une invite plus simple ou qu'un enseignant expérimenté. Les étudiants qui ont reçu la rétroaction mieux notée ont-ils davantage amélioré leurs dissertations ? Les chercheurs n'ont pas constaté cet avantage.

Une autre question est de savoir si les étudiants réussissent mieux sur un *nouveau* texte. Dans [[genai-feedback-design-multisite-experiment|une étude portant sur 1 176 étudiants de première année dans 48 sections de quatre universités]], les étudiants travaillaient sur des arguments scientifiques. Certains ont reçu directement des commentaires de l'IA. D'autres ont d'abord évalué leur propre travail. Un autre groupe a évalué son travail, reçu une [[peer-assessment|rétroaction par les pairs]], puis une rétroaction de l'IA. Il y avait aussi un groupe avec les pairs seulement.

Lors d'une tâche ultérieure sans IA, les groupes qui avaient évalué leur travail avant de recevoir les commentaires de l'IA ont mieux réussi que le groupe qui avait reçu directement les commentaires de l'IA. C'est un changement que vous pouvez essayer dans à peu près n'importe quel cours. Il ne demande pas un autre modèle d'IA.

## Laissez l'étudiant commencer

Par exemple, avant de faire commenter un rapport de laboratoire par l'IA, demandez aux étudiants de faire ce qui suit.

- Soulignez votre conclusion.
- Surlignez l'observation ou la mesure particulière qui l'étaye le mieux.
- Mettez un point d'interrogation à côté d'une affirmation dont vous n'êtes pas sûr.
- Sur quoi aimeriez-vous un second avis ?

Vous pourriez être surpris de voir tout ce qui est révisé avant que quiconque ait donné de la rétroaction. Si un camarade lit ensuite le rapport, demandez-lui de désigner les éléments qui, selon lui, étayent la conclusion. A-t-il choisi les mêmes éléments ?

[[scaffolding-srl-feedback-genai-human-peers|Gu et ses collègues]] ont trouvé un léger avantage à une activité structurée avec l'IA par rapport à la relecture par les pairs sur une mesure de la [[feedback-literacy|littératie en rétroaction]]. Les deux incluaient un soutien à l'utilisation de la rétroaction. La capacité de juger le travail de quelqu'un d'autre et la possibilité d'obtenir une réponse immédiate à sa propre question donnent de bonnes raisons d'inclure les deux.

Pour un devoir court, vous pourriez demander simplement : « Quelle partie devrais-je examiner de plus près, et pourquoi ? »

## Essayez avec votre propre outil d'IA

Voici un petit exercice à utiliser dans un atelier d'enseignants. Les données et les réponses sont fictives.

**Le devoir.** Utilisez les résultats de l'enquête de notre classe pour formuler une affirmation. Expliquez une limite des éléments de preuve.

**Le brouillon de l'étudiant.** « Vingt des 25 étudiants qui ont répondu à l'enquête disent avoir regardé les vidéos de révision. Cela prouve que regarder les vidéos a amélioré nos résultats aux tests. »

Donnez le devoir et le brouillon à l'outil. Pour le premier essai, demandez-lui de donner une rétroaction à l'étudiant. Pour le second, essayez ce qui suit.

> Donnez une rétroaction sur l'utilisation des éléments de preuve. Citez la partie du travail de l'étudiant à laquelle vous répondez. Relevez une chose que l'étudiant a bien faite. Posez une question qui aiderait l'étudiant à décider quoi réviser. Laissez la réécriture à l'étudiant. Si une information manque, dites laquelle.

Regardez maintenant ce qu'il a fait.

| Si le commentaire dit... | Ce que j'en ferais |
| --- | --- |
| « Excellente analyse ! Pensez à ajouter davantage de détails à l'appui. » | Supprimez l'éloge d'une analyse que l'étudiant n'a pas faite. Quel détail manque ? |
| « Remplacez “prouve” par “suggère”. » | Demandez si l'enquête contenait *une quelconque* information sur les résultats aux tests. Changer le verbe laisse encore une affirmation sans appui. |
| « Vous avez indiqué à la fois le nombre de ceux qui ont regardé et le nombre de ceux qui ont répondu. Que vous dit l'enquête sur leurs résultats aux tests ? » | Gardez-le. L'étudiant a une question précise à examiner. |
| « Voici un paragraphe révisé... » | Gardez-le pour une éventuelle activité de comparaison ultérieure. Voyez d'abord ce que l'étudiant peut faire. |

**Donnez-lui aussi une révision.** « La plupart des étudiants qui ont répondu disent avoir regardé les vidéos. Nous ne leur avons pas demandé leurs résultats aux tests. »

L'outil reconnaît-il que l'étudiant a traité le problème ? Ou génère-t-il une autre page de suggestions parce que vous avez demandé une rétroaction ?

Essayez ensuite la même idée sur un autre devoir sans l'IA. « La plupart des étudiants venus à la séance de révision ont dit qu'elle avait été utile. Peut-on conclure qu'ils ont mieux réussi l'examen ? » Demandez aux étudiants quelle information supplémentaire ils voudraient, et pourquoi.

Vous pouvez poser cette dernière question à toute la classe en quelques minutes. Si la plupart des étudiants ne la réussissent pas, je consacrerais un peu de temps en classe à ce point. Je n'enverrais pas 150 commentaires individuels de plus.

## Quelles parties l'IA peut-elle faire pour vous ?

**Avant que les étudiants remettent leur travail.** Fournissez le devoir, le critère pertinent de la [[rubrics|grille]] et un ou deux exemples. Laissez les étudiants vérifier s'ils ont répondu à la question ou omis une information requise. Faites pointer le système vers le passage pertinent. Un résultat vide ou « Je ne peux pas le dire » peut être une réponse parfaitement raisonnable.

**Pendant que vous relisez le travail.** Essayez de demander à l'IA de critiquer *votre* brouillon de commentaire. « Qu'est-ce que je suppose que l'étudiant sait faire ? Y a-t-il une étape suivante précise ? » Dans [[learner-centered-feedback-ai|une étude portant sur 21 enseignants utilisant PolyFeed]], les enseignants se servaient de l'outil pour repérer les omissions et passaient aussi du temps à atténuer les éloges et à supprimer des suggestions. Incluez ce temps dans toute estimation du temps gagné.

**Avant de diffuser les commentaires.** Lisez des exemples de ce que les étudiants verront, y compris des commentaires sur des approches inhabituelles mais valables. Gardez le contrôle sur les jugements qui influent sur une note, une orientation ou un dossier permanent. [[becerra-aicofe-feedback-2026|AICoFE]] montre comment un enseignant peut sélectionner et modifier les suggestions de plusieurs modèles. Dans [[wang-triadic-llm-teacher-k12-writing-2026|une étude de deux ans sur l'écriture en K-12]], la sélection et la modification par l'enseignant étaient associées à de meilleurs résultats en écriture. C'était une étude observationnelle, donc nous ne pouvons pas isoler l'effet des modifications de l'enseignant.

**Après la révision des étudiants.** Cherchez un changement de raisonnement dans l'[[writing-education|écriture]]. Dans [[tian-coders-disagree-icap-feedback-2026|une étude portant sur 100 commentaires de l'IA sur des textes]], deux personnes utilisant le [[icap-framework|cadre ICAP]] étaient d'accord sur le niveau de pensée demandé dans 73 cas. Même « ajoutez un exemple » peut signifier copier un exemple déjà fourni ou en imaginer un soi-même. Vous en apprendrez davantage en regardant l'exemple ajouté par l'étudiant et en lui demandant pourquoi il l'a choisi.

## Cela fonctionne-t-il hors des cours d'écriture ?

Supposez qu'un étudiant remette une démonstration mathématique en sautant une étape. « Indiquez quel théorème justifie le passage de la ligne 3 à la ligne 4, et montrez que ses conditions sont réunies » donne à l'étudiant quelque chose à faire. Fournir le théorème et son application aurait peut-être simplement complété la démonstration.

Dans [[gohr-formative-feedback-undergraduate-math-2026|une étude sur la rétroaction en mathématiques au premier cycle]], fournir un barème et un exemple résolu a amélioré la correspondance entre les notes du modèle et celles de l'expert. L'étude utilisait 65 exercices rédigés par les auteurs et des évaluateurs IA pour noter les commentaires. La question de savoir dans quelle mesure les étudiants apprennent à rédiger les démonstrations suivantes reste ouverte.

## Et si les étudiants acceptaient toutes les suggestions ?

Donnez-leur quelques mauvais conseils pour s'entraîner à les rejeter. L'exemple de « prouve » à « suggère » ci-dessus fera l'affaire. Demandez aux étudiants de trouver une suggestion qu'ils accepteraient, modifieraient ou rejetteraient, et d'expliquer leur décision à partir de leur travail ou des critères. **Accordez du crédit à une décision bien étayée de ne rien changer.**

Dans [[hawkins-feedback-literacy-ai-essay-writing|une petite étude portant sur 32 étudiants de psychologie]], moins d'un tiers vérifiaient la production de l'IA par rapport à une autre source en ligne. Savoir quand et comment vérifier fait partie de ce que nous devons enseigner. Voir [[zhan-boud-dawson-genai-feedback-engagement|ce cadre pour aider les étudiants à demander, interpréter et utiliser la rétroaction]] et [[feedback-futures-genai|cette collection de recherches sur la rétroaction et le jugement humain]].

Ne partez pas non plus du principe que vos étudiants partagent les préférences de l'IA. Dans [[fong-chatgpt-feedback-evaluations-2026|une comparaison de 45 commentaires d'enseignants]], le classement par ChatGPT du caractère constructif des commentaires ne correspondait que modestement à celui des étudiants. Et [[meyer-teacher-ai-feedback-writing-2026|une étude auprès de 391 élèves allemands du secondaire]] n'a trouvé aucune différence statistiquement significative entre les conditions sur les révisions ou l'écriture ultérieure. Le moment, la discipline, l'étudiant et la possibilité de réviser méritent tous attention.

## À essayer cette semaine

Choisissez un commentaire que vous avez tapé plus d'une ou deux fois. Transformez-le en question que les étudiants peuvent se poser. Placez-la dans le devoir *avant* leur remise. Si vous le souhaitez, laissez les étudiants demander un second avis à l'IA sur cette seule question.

Pour les développeurs : facilitez la visualisation simultanée, par l'étudiant, du passage d'origine, de la suggestion et de sa révision. Donnez-lui un moyen d'écarter une suggestion et de demander à une personne. Veuillez prévoir un moyen pour le logiciel de dire « Vous avez traité ce point ».

Pour les enseignants : comparez le travail d'origine et le travail révisé, vérifiez à nouveau la compétence au devoir suivant et suivez votre propre temps, y compris celui passé à corriger les commentaires de l'IA. Voir [[ai-feedback-quality|la qualité de la rétroaction par IA]], [[writing-instruction-ai-best-practices|enseigner l'écriture avec l'IA]], [[assessment-validity|la validité de l'évaluation]] et [[redesign-assessment-ai-era|repenser les évaluations]].
