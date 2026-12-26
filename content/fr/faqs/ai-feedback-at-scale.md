---
title: "Comment l'IA peut-elle m'aider à donner de meilleures rétroactions à grande échelle ?"
created: "2026-09-22T19:12:18-04:00"
updated: "2026-12-25T23:03:30-05:00"
type: faq
connected_faqs: [writing-instruction-ai-best-practices, checking-whether-educational-ai-works, ai-save-instructor-time, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, developing-ai-tutor, evaluating-ai-interventions-methods, check-learning-after-ai-feedback]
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
source_updated: "2026-12-22T07:40:10-05:00"
translation_of: faqs/ai-feedback-at-scale
translation_note: "Traduction automatique de la page anglaise, non encore relue par une personne de langue maternelle."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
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

## La version courte

**Utilisez l'IA pour aider les étudiants à vérifier une partie d'un brouillon avant que celui-ci compte dans une note.** Commencez par une chose que vous écrivez toujours dans les marges. Transformez-la en question que les étudiants peuvent se poser. Demandez-leur d'y répondre avant de demander un second avis à l'IA.

Si 80 de vos 150 étudiants ont manqué le même point, enseignez-le de nouveau. Montrez deux exemples et demandez à la classe lequel fonctionne mieux et pourquoi. Je ne passerais pas beaucoup de temps à chercher comment envoyer 80 variantes du même commentaire.

## Que ferais-je avec 150 étudiants ?

Supposez que vous consacriez dix minutes à donner à chaque étudiant une [[feedback|rétroaction individuelle]]. Cela fait 25 heures pour un seul devoir. Voici comment j'utiliserais une partie de ce temps autrement.

1. **Avant l'échéance**, choisissez un [[rubrics|critère]] qui compte. Pour un rapport de laboratoire, demandez aux étudiants de souligner leur conclusion, de marquer la mesure qui l'étaye et de signaler une chose dont ils ne sont pas sûrs.
2. **Laissez les étudiants passer d'abord.** Demandez : « Sur quelle partie aimeriez-vous un second avis, et pourquoi ? » Demandez à un [[peer-assessment|camarade]] de désigner l'élément de preuve le plus fort. A-t-il choisi la même mesure ?
3. **Proposez une vérification ciblée par l'IA.** Fournissez le devoir, le critère et un exemple. Utilisez un outil approuvé et retirez les informations identifiantes. Donnez aux étudiants un moyen de faire la même vérification avec une personne. Laissez à l'étudiant la décision de ce qu'il faut changer.
4. **Demandez une seule décision.** « Montrez-moi une suggestion que vous avez acceptée, modifiée ou rejetée. Expliquez pourquoi. » Accordez du crédit à une décision bien étayée de ne rien changer.
5. **Consacrez votre temps là où il aide.** Relisez un échantillon de chaque section, y compris des travaux que l'outil a validés. Revenez sur les conseils contestés, les approches inhabituelles et les étudiants encore bloqués. Traitez une difficulté récurrente avec la classe. Vérifiez vous-même tout ce qui pourrait influer sur une note ou sur une orientation.

Dans [[genai-feedback-design-multisite-experiment|une étude portant sur 1 176 étudiants de première année dans quatre universités]], les groupes qui ont évalué leur propre travail avant de recevoir les commentaires de l'IA ont mieux réussi à une tâche ultérieure sans IA que les étudiants qui ont reçu directement les commentaires de l'IA. Vous pouvez changer l'ordre de ces activités sans acheter de logiciel.

## Essayez sur votre propre outil d'IA

Utilisez cet exemple fictif avec votre département. Demandez d'abord une rétroaction générale. Essayez ensuite la demande plus précise.

**Le devoir.** Utilisez l'enquête de notre classe pour formuler une affirmation. Expliquez une limite des éléments de preuve.

**Le brouillon de l'étudiant.** « Vingt des 25 étudiants qui ont répondu à l'enquête disent avoir regardé les vidéos de révision. Cela prouve que regarder les vidéos a amélioré nos résultats aux tests. »

> Ne commentez que l'utilisation des éléments de preuve. Citez le passage auquel vous répondez. Relevez une chose que le rédacteur a bien faite. Posez une question qui aiderait le rédacteur à décider quoi réviser. Laissez la réécriture à l'étudiant. Si une information manque, dites ce qu'il vous faudrait.

| Si l'outil dit… | Ce que je ferais |
| --- | --- |
| « Excellente analyse ! Ajoutez plus de détails. » | Supprimez-le. Quelle analyse ? Quels détails ? |
| « Remplacez “prouve” par “suggère”. » | Demandez à la classe ce qui ne va pas avec ce conseil. Même « suggère » va trop loin. Rien dans le brouillon ne nous dit comment quiconque a réussi à un test. |
| « Vous avez indiqué combien ont regardé et combien ont répondu. Que vous a dit l'enquête sur leurs résultats aux tests ? » | Gardez-le. L'étudiant a quelque chose de précis à vérifier. |
| « Voici un paragraphe révisé. » | Laissez les étudiants réviser d'abord. Utilisez le paragraphe plus tard pour comparer s'il vaut la peine d'en discuter. |

Soumettez maintenant « La plupart des répondants disent avoir regardé les vidéos. Nous ne leur avons pas demandé leurs résultats aux tests. » L'outil reconnaît-il que le rédacteur a corrigé le problème ? Sait-il s'arrêter au bon moment ?

**Pour les développeurs**, montrez ensemble le passage d'origine, la suggestion et la révision. Laissez les étudiants écarter un conseil, demander à une personne et terminer. Testez si votre système sait dire « Vous avez traité ce point. »

## Cela fonctionnera-t-il dans d'autres disciplines ?

Pour une démonstration de mathématiques, essayez « Quel théorème permet de passer de la ligne 3 à la ligne 4 ? Montrez que ses conditions sont réunies. » Si l'application du théorème est ce que vous évaluez, ne laissez pas l'IA fournir la justification. [[gohr-formative-feedback-undergraduate-math-2026|La recherche sur la rétroaction en mathématiques au premier cycle]] a trouvé une meilleure correspondance avec les notes des experts lorsque le modèle disposait d'un barème et d'un exemple. Vérifiez séparément si les étudiants savent justifier une étape dans la démonstration suivante.

L'[[check-learning-after-ai-feedback|activité de suivi pour les cours asynchrones]] montre comment échantillonner les explications des étudiants lorsque vous en avez trop pour toutes les lire.

## Comment saurai-je si c'est mieux ?

**Testez un nouveau devoir.** Essayez « La plupart des étudiants qui ont assisté à la séance de révision ont dit qu'elle avait été utile. Pouvons-nous conclure qu'ils ont obtenu de meilleures notes à l'examen ? » Demandez quelle autre information les étudiants devraient connaître. Dans [[farrokhnia-genai-feedback-student-revisions-2026|une expérience avec 70 étudiants d'université]], des commentaires de l'IA mieux notés n'ont pas produit d'avantage correspondant sur l'amélioration des dissertations. [[meyer-teacher-ai-feedback-writing-2026|Une étude avec 391 élèves du secondaire]] n'a pas non plus trouvé de différences significatives entre les conditions sur les révisions ou l'écriture ultérieure.

**Comptez votre propre temps.** Incluez la préparation, la relecture des suggestions et la correction des mauvais conseils. Dans [[learner-centered-feedback-ai|PolyFeed]], les enseignants passaient du temps à atténuer les éloges et à supprimer des commentaires. [[becerra-aicofe-feedback-2026|AICoFE]] illustre la sélection et la modification par l'enseignant. [[wang-triadic-llm-teacher-k12-writing-2026|une étude observationnelle de deux ans]] associait la modification par l'enseignant à de meilleurs [[writing-education|résultats en écriture]], même si elle ne pouvait pas isoler l'effet de la modification.

**Demandez aux étudiants ce qu'ils ont réellement fait.** [[fong-chatgpt-feedback-evaluations-2026|Les étudiants et l'IA classent parfois les commentaires différemment]]. Même des [[tian-coders-disagree-icap-feedback-2026|relecteurs humains]] étaient en désaccord sur le [[icap-framework|niveau de pensée demandé par un commentaire]]. Regardez la révision et demandez pourquoi ils l'ont faite. Si les étudiants acceptent tout, entraînez-vous ensemble à rejeter les mauvais conseils.

**Décidez de le garder ou non.** Si les brouillons s'améliorent mais que les étudiants refont la même erreur la fois suivante, entraînez-les à repérer le problème dans un autre exemple avant de voir une suggestion. Si vous passez plus de temps à corriger les commentaires de l'outil qu'à aider les étudiants, gardez l'auto-vérification et abandonnez les commentaires automatiques.

Pour en savoir plus sur [[feedback-literacy|juger une rétroaction]], voir [[scaffolding-srl-feedback-genai-human-peers|une pratique structurée]], [[hawkins-feedback-literacy-ai-essay-writing|comment les étudiants vérifient les suggestions]], [[zhan-boud-dawson-genai-feedback-engagement|aider les étudiants à utiliser les commentaires]] et [[feedback-futures-genai|le rôle du jugement humain]]. Voir aussi [[ai-feedback-quality|la qualité de la rétroaction]], [[writing-instruction-ai-best-practices|enseigner l'écriture]], [[assessment-validity|ce que vous évaluez]] et [[redesign-assessment-ai-era|repenser les évaluations]].
