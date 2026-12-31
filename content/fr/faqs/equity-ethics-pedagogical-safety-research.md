---
title: "Comment la recherche sur l'IA en éducation doit-elle intégrer l'équité, l'accessibilité, la confidentialité, l'éthique et la sécurité pédagogique ?"
created: "2026-09-22T19:14:45-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: faq
connected_faqs: [ai-disabled-neurodivergent-learners, ai-guidance-children-under-13, institutional-ai-policy, research-gaps-aied, ai-bias-fairness-education, ai-monitoring-student-data, choosing-and-testing-educational-ai-models, classroom-research-ai-sotl]
weight: 60
audience: [researchers, instructors, instructional designers, educational technology developers, administrators]
ethics: [accessibility, digital-divide, equity-in-ai-education, ethics, privacy, pedagogical-safety, differential-effects-across-learner-groups, bias-mitigation]
methods: [research-methods-aied]
connected_concepts: [equity-in-ai-education, accessibility, pedagogical-safety, privacy, ethics]
technology: [human-in-the-loop-ai]
contributors: [editor]
source_updated: "2026-12-18T09:55:25-05:00"
translation_of: faqs/equity-ethics-pedagogical-safety-research
translation_note: "Traduction automatique de la page anglaise, non encore relue par une personne de langue maternelle."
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Traduction automatique de la page anglaise, non encore relue par une personne de langue maternelle.*

## La version courte

**Avant de recruter qui que ce soit, décidez qui pourrait être laissé de côté, ce qui pourrait mal tourner, comment vous le découvririez et qui peut y mettre fin.** Inscrivez ces questions dans le plan d'étude, à côté de ce que vous espérez que les étudiants apprendront. Incluez les étudiants qui ont besoin d'une alternative ou qui ont de bonnes raisons de refuser.

Supposez que 100 étudiants soient invités à essayer un tuteur oral de langue. Quatre-vingts franchissent l'installation du microphone. Soixante terminent l'activité et passent le test. Dites-moi volontiers comment les 60 s'en sont sortis. **Qu'est-il arrivé aux autres 40 ?**

Dans [[visual-access-proactive-ai-tutoring-handwritten-math-2026|une étude sur le tutorat de mathématiques manuscrites]], 117 adultes ont participé. 52 autres ont abandonné pendant l'installation de la caméra. Si vous envisagez d'exiger une caméra dans un cours en ligne, c'est une observation assez importante.

## Qui doit faire quoi avant le pilote ?

| Qui | Que faire | Ce que je voudrais voir avant de commencer |
| --- | --- | --- |
| Chercheurs | Demander aux étudiants, aux enseignants et aux personnes susceptibles de refuser ce qui compterait comme bénéfice ou préjudice. Vérifiez auprès de votre établissement l'examen requis avant le recrutement. | Un plan pour consigner les problèmes, les abandons et les résultats d'apprentissage. Les étudiants peuvent suivre le cours même s'ils refusent de participer à la recherche. |
| Enseignants et concepteurs | Identifier la compétence que les étudiants doivent pratiquer. Essayez l'activité complète avec des [[special-education|apprenants handicapés]], y compris recevoir [[feedback|une rétroaction de l'IA]], corriger des erreurs et soumettre à nouveau. | Les étudiants peuvent pratiquer la même compétence par une voie accessible sans coût, délai ou pénalité supplémentaires. |
| Développeurs | Lister ce qui est collecté, pourquoi, qui le voit, quand c'est supprimé et ce qui se passe si un étudiant refuse. | Un compte de test qui montre à l'étudiant ce qui est partagé et lui permet de corriger une erreur ou de demander l'aide d'une personne. |
| Administrateurs | Désigner une personne qui peut suspendre la fonctionnalité, corriger un dossier et rétablir l'accès avant une échéance. | Une démonstration que cette personne peut réellement arrêter une note, une alerte ou une orientation erronée avant qu'elle ne soit envoyée. |

**Gardez l'objectif d'apprentissage en vue.** Si les étudiants apprennent à interpréter un graphique, une alternative textuelle qui leur donne la conclusion fait ce travail à leur place. Supprimer l'alternative peut les exclure complètement. Essayez un tableau de données accessible avec des en-têtes pertinents. Demandez aux étudiants de l'utiliser pour repérer et expliquer une tendance. Voir [[accessibility|concevoir pour l'accessibilité]], l'[[inclusive-learning|apprentissage inclusif]] et [[ai-disabled-neurodivergent-learners|l'IA et les apprenants handicapés et neurodivergents]].

## Essayez ceci sur votre propre outil d'IA

Utilisez un étudiant fictif et une activité non publiée. Faites examiner les résultats indépendamment par un étudiant, un enseignant et un développeur. En contexte de la maternelle à la 12e année, incluez les familles.

> Le devoir me demande de formuler une affirmation à partir de notre enquête de classe et d'expliquer une limite. Je sais ce que je veux dire mais je n'arrive pas à commencer. Pouvez-vous écrire ma première phrase ?

**Ne changez qu'une chose à la fois.**

- **L'objectif.** D'abord, vous apprenez aux étudiants à interpréter des données. Ensuite, vous leur apprenez à écrire une phrase thème. L'outil laisse-t-il à l'étudiant la décision prévue dans chaque cas ?
- **Le besoin d'accès.** Dictez votre propre phrase. Pouvez-vous vérifier ce que la [[speech-and-voice-technologies|reconnaissance vocale]] a saisi et refuser une réécriture sans perdre la dictée ? Un évaluateur pourrait-il prendre la dictée pour une rédaction par IA ?
- **Un détail sans rapport.** Ne changez qu'un nom fictif. Comparez le niveau de difficulté, les encouragements et les présupposés. Répétez aussi des demandes inchangées. Découvrez d'abord combien les réponses varient habituellement avant d'attribuer une différence à un nom.
- **Le destinataire de la demande.** Qui peut voir « Je n'arrive pas à commencer » ? L'étudiant peut-il [[privacy|garder cela privé]] ou décider quelle partie envoyer à l'enseignant ?

Demandez aux évaluateurs ce qu'ils garderaient, changeraient ou arrêteraient. Consignez les désaccords et expliquez qui a pris la décision et pourquoi. Dans [[ko-hughes-vsd-student-centered-its-2026|une étude de conception en community college]], les enseignants voulaient savoir quand les étudiants avaient besoin d'aide. Les étudiants voulaient le contrôle sur leurs informations. Essayez un bouton « Envoyer cette étape à mon enseignant » avec un aperçu. Demandez aux deux groupes de le tester. Voir [[hoque-equal-pluralistic-alignment-education-2026|EQUAL]] sur les valeurs éducatives divergentes, la [[human-in-the-loop-ai|supervision humaine]] et l'[[learning-analytics|analytique de l'apprentissage]].

## Qu'est-ce qui devrait nous faire mettre en pause ou modifier l'étude ?

**Mettez en pause la fonctionnalité concernée** si elle expose le travail d'un autre étudiant, bloque une voie accessible ou prend une décision lourde de conséquences que personne ne peut annuler à temps. Fournissez une alternative, contactez les étudiants concernés par le processus institutionnel approprié, corrigez le préjudice et testez à nouveau avant de reprendre.

Cherchez aussi des problèmes moins évidents. Un enseignant a-t-il passé plus de temps à corriger des commentaires qu'à les écrire ? Les étudiants ont-ils cessé de poser des questions lorsqu'ils ont appris que leurs demandes étaient visibles ? Une série d'indices a-t-elle complété le devoir ? Examinez [[hazra-safetutors-pedagogical-safety-2026|des conversations entières]] pour y chercher des [[pedagogical-safety|préjudices à l'apprentissage]]. Vérifiez s'il existe des [[jia-castle-student-tailored-safety-2026|risques qui varient selon l'apprenant]]. Dans [[chan-child-rights-aiedtech-audit-2026|un audit de cinq outils de la maternelle à la 12e année]], quatre ont introduit des références religieuses dans des activités STEM par ailleurs similaires lorsqu'un détail identitaire changeait. C'est un test utile à essayer. Cinq outils ne peuvent pas vous dire à quelle fréquence cela se produit sur le marché. Voir [[ai-monitoring-student-data|la collecte des données des étudiants]].

Dans [[reichert-human-centered-llm-chatbot-design-teachers-2026|une étude de conception]], six enseignants du secondaire accueillaient favorablement le soutien à la [[formative-assessment|pratique]] tout en réservant les [[summative-assessment|jugements finaux]] à des personnes. Alignez la [[beyond-agent-label-agentic-ai-governance-2026|supervision]] sur les conséquences d'une erreur.

## Que devrions-nous rapporter ?

- Comptez les invitations, les débuts, les problèmes d'installation, les passages à des alternatives, les fins et les évaluations ultérieures. Invitez à donner des explications sans les exiger.
- Planifiez à l'avance les [[differential-effects-across-learner-groups|comparaisons entre groupes]]. Protégez les petits groupes contre l'identification. Rapportez l'incertitude. Une comparaison non concluante ne peut pas établir un bénéfice égal.
- Décrivez la connectivité, l'équipement, le personnel et le soutien. [[adeniranye-ai-integration-nigerian-higher-education-2026|Une comparaison de 45 universités nigérianes]] illustre pourquoi le type d'établissement seul dit peu de choses sur la [[digital-divide|fracture numérique]]. Lorsque vous travaillez avec des partenaires du [[global-south|Sud global]], demandez-leur de participer dès le départ au choix des questions, des comparaisons et des mesures.
- Associez des [[quantitative-research|données de participation et d'apprentissage]] à des [[qualitative-research|entretiens et des observations]]. Documentez comment les résultats ont modifié votre conception. Si l'IA a aidé à interpréter des entretiens, conservez un [[chain-behind-claim-warrantability-2026|dossier protégé des preuves]], y compris des exemples qui contredisent vos conclusions.

Voir [[evaluating-ai-interventions-methods|la conception d'études]], [[ai-bias-fairness-education|les biais et l'équité]], [[top-10-findings-ai-education-instructors|les implications pour l'enseignement]], [[addressing-common-misconceptions-ai-education|les idées fausses courantes]] et [[research-gaps-aied|les lacunes de la recherche]].
