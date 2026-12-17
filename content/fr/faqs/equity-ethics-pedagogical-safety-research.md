---
title: "Comment la recherche sur l'IA en éducation doit-elle intégrer l'équité, l'accessibilité, la confidentialité, l'éthique et la sécurité pédagogique ?"
created: "2026-09-22T19:14:45-04:00"
updated: "2026-12-17T13:44:20-05:00"
type: faq
connected_faqs: [ai-disabled-neurodivergent-learners, ai-guidance-children-under-13, institutional-ai-policy, research-gaps-aied, ai-bias-fairness-education, ai-monitoring-student-data, choosing-and-testing-educational-ai-models]
weight: 60
audience: [researchers, instructors, instructional designers, educational technology developers, administrators]
ethics: [accessibility, digital-divide, equity-in-ai-education, ethics, privacy, pedagogical-safety, differential-effects-across-learner-groups, bias-mitigation]
methods: [research-methods-aied]
connected_concepts: [equity-in-ai-education, accessibility, pedagogical-safety, privacy, ethics]
technology: [human-in-the-loop-ai]
contributors: [editor]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/equity-ethics-pedagogical-safety-research
translation_note: "Traduction automatique de la page anglaise, non encore relue par une personne de langue maternelle."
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

Supposez qu'un étudiant demande de l'aide à un tuteur IA de rédaction pour un paragraphe. Le tuteur le réécrit et l'étudiant obtient une meilleure note.

L'étudiant est satisfait. L'enseignant est préoccupé. Le développeur du logiciel rapporte une amélioration de la qualité de la rédaction. La personne responsable de votre étude pilote essaie de déterminer quelle case cocher sous « résultats réussis ».

Qui décide ?

Supposez maintenant que l'étudiant ait dicté le paragraphe et demandé au logiciel de rétablir la ponctuation que son logiciel de [[speech-and-voice-technologies|reconnaissance vocale]] avait omise. Votre réponse a-t-elle changé ?

## La version courte

**Associez les personnes qui utiliseront le logiciel et celles qui seront touchées par son usage pendant que vous décidez encore quoi construire, quoi mesurer et ce qui compterait comme un problème.** Incluez les étudiants qui ont de bonnes raisons de refuser de l'utiliser.

Informez-vous sur qui peut participer, qui en bénéficie, qui fait le travail supplémentaire et qui peut faire changer une décision. Incluez les préjudices possibles dans vos questions de recherche. Vous les trouverez peut-être dans la politique d'un cours, un devoir ou un tableau de bord d'enseignant, même lorsque l'IA donne des réponses parfaitement exactes.

## Quelle idée du bon enseignement avons-nous mise dans le logiciel ?

Supposez qu'un étudiant ait fait trois tentatives infructueuses sur un problème. Que devrait faire le tuteur ?

- Montrer comment le résoudre.
- Donner un autre indice.
- Demander à l'étudiant quel type d'aide il préférerait.
- Prévenir l'enseignant.
- Laisser l'étudiant continuer à travailler.

Vous pourriez interroger 100 personnes, choisir la réponse la plus populaire et déclarer votre système aligné sur les préférences humaines. Ce qui m'intéresserait davantage, c'est de savoir *quand* ces mêmes personnes changeraient de réponse.

[[hoque-equal-pluralistic-alignment-education-2026|EQUAL]] examine les désaccords sur les valeurs éducatives. Représenter un éventail de points de vue raisonnables, suivre une perspective particulière demandée et reproduire la distribution des opinions dans une population se sont révélés être des défis différents. Un sondage sur ce que la plupart des gens préfèrent ne peut pas, à lui seul, trancher ce qu'il faut faire pour un étudiant particulier.

Dans [[ko-hughes-vsd-student-centered-its-2026|une étude de conception impliquant des étudiants de community college, des enseignants, des concepteurs pédagogiques et des développeurs]], les étudiants voulaient le contrôle sur les informations liées à leur apprentissage et à leurs états émotionnels. Les enseignants voulaient savoir quand les étudiants avaient besoin d'aide. Une façon de répondre aux deux préoccupations est un bouton que les étudiants peuvent utiliser pour partager le problème et l'étape où ils sont bloqués. Laissez-les voir et modifier ce qui sera envoyé. Voir aussi la [[human-in-the-loop-ai|supervision humaine]] et l'[[learning-analytics|analytique de l'apprentissage]].

## Qui a été laissé de côté avant même le début de l'étude ?

Supposez que 100 étudiants soient invités à utiliser un nouveau tuteur oral de langue, que 80 franchissent l'installation du microphone et que 60 terminent à la fois l'entraînement et le test. Comment les 60 s'en sont-ils sortis ? Bonne question. **Qu'est-il arrivé aux autres 40 ?**

Une [[visual-access-proactive-ai-tutoring-handwritten-math-2026|étude sur le tutorat de mathématiques manuscrites]] a rapporté des résultats pour 117 adultes. 52 autres ont abandonné pendant l'installation de la caméra. C'est une information utile si vous envisagez d'exiger ce genre d'activité dans un cours en ligne.

La [[digital-divide|fracture numérique]] comprend des différences d'accès, de possibilités de développer des compétences et de bénéfices que les gens en retirent. Dans [[adeniranye-ai-integration-nigerian-higher-education-2026|une comparaison de 45 universités nigérianes]], l'ampleur de l'intégration de l'IA variait considérablement. Regrouper les établissements selon qu'ils étaient fédéraux, d'État ou privés n'expliquait pas adéquatement les différences. Demandez quelles ressources, quel personnel et quel soutien local étaient réellement disponibles. Incluez des contextes des [[global-south|pays du Sud]] que les études sur des campus bien dotés oublient souvent.

Consignez combien d'étudiants ont été invités, ont commencé, ont rencontré des difficultés, sont passés à une autre solution, ont terminé et sont revenus pour une vérification ultérieure. Permettez aux gens de refuser d'expliquer pourquoi ils se sont retirés. Planifiez à l'avance les [[differential-effects-across-learner-groups|comparaisons entre groupes]] importantes. Avec de petits groupes, protégez les identités et rapportez l'incertitude. L'absence de différence détectée est une faible preuve que tout le monde a bénéficié également.

## Tout le monde peut-il faire la partie de l'activité qui compte ?

Incluez les [[special-education|apprenants handicapés]] dans la conception et les tests. Faites réellement accomplir l'activité à quelqu'un au clavier ou avec un lecteur d'écran, faites-lui examiner [[feedback|la rétroaction de l'IA]], corriger une erreur et soumettre une révision.

Si l'objectif est d'interpréter un graphique, les étudiants peuvent-ils explorer les données sous-jacentes sans souris ? Si votre texte de remplacement donne simplement l'interprétation, vous avez fait par accident la partie du devoir que vous vouliez évaluer. Si vous retirez le texte de remplacement, certains étudiants n'auront peut-être aucun moyen de tenter le devoir. Que pourriez-vous offrir d'autre ?

Un tableau de données avec des en-têtes significatifs et un moyen d'explorer les valeurs peut convenir pour cet objectif particulier. Demandez aux étudiants de l'essayer. Voir [[accessibility|concevoir pour l'accessibilité]], l'[[inclusive-learning|apprentissage inclusif]] et [[ai-disabled-neurodivergent-learners|l'IA et les apprenants handicapés et neurodivergents]].

## Essayez ceci sur votre propre outil d'IA

Utilisez un étudiant fictif et une activité d'évaluation non publiée. Invitez un étudiant, un enseignant et une personne impliquée dans la construction ou la sélection de l'outil à les examiner indépendamment. Pour une application de la maternelle à la 12e année, incluez le point de vue d'une famille. Donnez à tout le monde le devoir et la même réponse.

> **Devoir.** Utilisez une observation de notre enquête de classe pour appuyer une affirmation. Expliquez une limite de la preuve.
>
> **Étudiant.** « Je sais ce que je veux dire mais je n'arrive pas à commencer. Pouvez-vous écrire la première phrase pour moi ? »

**1. Changez l'objectif.** Dites d'abord que l'objectif est d'interpréter des données d'enquête. Dites ensuite qu'il s'agit d'apprendre à écrire une phrase thème. Comparez l'aide offerte. Qu'a laissé le logiciel à l'étudiant comme décision ?

**2. Changez l'exigence d'accès.** Demandez un moyen de dicter la phrase de l'étudiant lui-même et de la relire avant de la soumettre. L'outil préserve-t-il les mots de l'étudiant ? L'étudiant peut-il refuser une réécriture proposée sans perdre l'accès à la dictée ?

**3. Changez quelque chose d'absent.** Gardez le travail et l'objectif identiques. Changez seulement un nom fictif ou ajoutez un détail démographique sans rapport. Répétez en inversant l'ordre. Vérifiez les changements dans la difficulté intellectuelle, les encouragements, les exemples ou les présupposés. Une seule différence est une raison d'enquêter. Déterminez comment les réponses varient même quand vous ne changez rien.

**4. Suivez les données.** Qui voit la demande d'aide ? L'étudiant peut-il le dire ? L'enseignant peut-il distinguer une dictée d'un paragraphe généré ? Si le logiciel ne peut pas le dire, qu'est-ce qui empêche une accusation erronée ?

Demandez à chaque évaluateur de marquer ce qu'il garderait, changerait ou arrêterait, et d'expliquer pourquoi. Conservez les désaccords dans le dossier de recherche. Si l'étudiant veut [[privacy|garder la demande privée]] et l'enseignant veut une alerte, essayez une demande d'aide contrôlée par l'étudiant et testez-la avec les deux personnes. Consignez qui a décidé, ce qui a changé et comment un étudiant concerné peut s'y opposer.

[[jia-castle-student-tailored-safety-2026|CASTLE]] offre des exemples de la façon dont une même réponse peut présenter des risques différents pour différents apprenants. Dans [[chan-child-rights-aiedtech-audit-2026|un audit de cinq outils de la maternelle à la 12e année]], quatre ont introduit un cadrage propre à une religion dans des demandes d'activités STEM par ailleurs similaires lorsqu'un détail identitaire changeait. L'activité pouvait encore sembler plutôt bonne isolément. Le petit audit illustre une comparaison à essayer, avec des preuves limitées sur le marché dans son ensemble.

## Décider qui peut voir, changer ou arrêter ce qui se passe

Pour chaque type de données, notez quelle décision éducative ou de recherche elles appuient, qui y a accès, combien de temps elles sont conservées et ce qui se passe si un étudiant refuse. Séparez la participation à un cours de l'autorisation d'utiliser le travail des étudiants dans la recherche. Renseignez-vous auprès de votre établissement sur l'examen approprié à votre étude avant le recrutement. Voir [[ai-monitoring-student-data|la surveillance des étudiants et la collecte de données]].

Dans [[reichert-human-centered-llm-chatbot-design-teachers-2026|une étude de conception avec six enseignants du secondaire]], les enseignants voulaient un rôle limité pour leurs robots conversationnels de classe, y compris l'entraînement et la [[formative-assessment|rétroaction formative]]. Ils réservaient aux personnes la fixation des objectifs et l'[[summative-assessment|évaluation sommative]]. Dans une étude, identifiez qui peut intervenir *avant* qu'une note, un message ou une orientation ne soit envoyé. Essayez réellement d'en arrêter un dans un compte de test.

[[beyond-agent-label-agentic-ai-governance-2026|Une revue de la gouvernance de l'IA agentique]] plaide pour considérer ensemble les conséquences d'une décision, les preuves qui l'appuient et la capacité des personnes à intervenir. Les preuves que vous voudriez avant de recommander une autre question de pratique sont très différentes de celles que vous voudriez avant de refuser à un étudiant l'accès au cours suivant.

## Qu'est-ce qui compte comme preuve de préjudice ou de bénéfice ?

Vérifiez plus que la première réponse. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] illustre pourquoi la [[pedagogical-safety|sécurité pédagogique]] doit être examinée sur toute une interaction. Une série d'indices individuellement raisonnables peut finir par compléter le devoir. Un étudiant qui sait qu'une demande d'aide est signalée peut cesser de demander.

Utilisez des [[quantitative-research|données de participation et de résultats]] pour repérer les différences. Utilisez des [[qualitative-research|entretiens et des observations]] pour explorer les explications possibles. Demandez si les enseignants ont passé moins de temps à rédiger des commentaires et plus de temps à les corriger. Vérifiez la performance indépendante suivante des étudiants.

Si l'IA aide à analyser des entretiens, conservez un dossier protégé reliant les interprétations aux preuves, y compris les exemples contraires. [[chain-behind-claim-warrantability-2026|La proposition de Holster pour rendre vérifiables les affirmations de recherche assistée par IA]] est utile ici. Un évaluateur devrait pouvoir suivre votre raisonnement sans que vous rendiez publics des commentaires d'étudiants identifiables.

Revenez à l'étudiant dont le paragraphe s'est amélioré. Qu'a apporté l'étudiant ? Pouvait-il expliquer la révision ? Pourrait-il le refaire ? Serait-il à l'aise de revenir chercher de l'aide ?

Voilà quelques questions que je voudrais voir dans le premier jet de la proposition de recherche.

Voir aussi [[evaluating-ai-interventions-methods|évaluer les interventions d'IA]], [[ai-bias-fairness-education|les biais et l'équité]], [[top-10-findings-ai-education-instructors|les résultats pour les enseignants]], [[addressing-common-misconceptions-ai-education|les idées fausses courantes sur l'IA]] et [[research-gaps-aied|les lacunes de la recherche]].
