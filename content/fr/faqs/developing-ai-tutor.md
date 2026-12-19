---
title: "Comment créer un tuteur IA qui aide les élèves à apprendre ?"
created: "2026-09-22T19:14:32-04:00"
updated: "2026-12-19T13:30:44-05:00"
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer, making-ai-better-at-supporting-learning, checking-whether-educational-ai-works, designing-educational-ai-software, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, ai-tutor-memory, choosing-and-testing-educational-ai-models, ai-feedback-at-scale]
weight: 74
audience: [educational technology developers, software developers, instructional designers, instructors, faculty developers]
type: faq
foundations: [learner-identity]
pedagogy: [scaffolding, worked-examples, transfer-of-learning]
technology: [intelligent-tutoring, student-modeling, cognitive-diagnosis, rag]
assessment: [feedback, formative-assessment]
discipline: [math education, writing education]
methods: [ai-ed-evaluation]
ethics: [pedagogical-safety, privacy, accessibility]
connected_concepts: [intelligent-tutoring, scaffolding, student-modeling, pedagogical-safety, formative-assessment, ocr-handwriting-recognition]
connected_resources: [es-llms-toolkit, deeptutor]
contributors: [editor]
source_updated: "2026-12-18T11:04:00-05:00"
translation_of: faqs/developing-ai-tutor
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

**Concevez un [[intelligent-tutoring|tuteur IA]] autour d'une seule chose que les étudiants doivent apprendre à faire. Décidez quelle partie ils vont pratiquer, quelle aide offrir et comment vous vérifierez qu'ils savent la refaire.** Faites essayer cette leçon à un enseignant et à quelques étudiants avant de construire le reste du cours.

« Ne jamais donner la réponse aux étudiants » est un ensemble d'instructions de tutorat assez médiocre. Supposez que j'apprenne aux étudiants à décider quand utiliser la moyenne et quand utiliser la médiane. Mon tuteur demande : « Comment procéderiez-vous pour trouver la médiane ? »

Il n'a donné aucun nombre. Il a donné toute la leçon.

Pour une question sur les salaires typiques, j'essaierais : « Supposez que le salaire du président de l'entreprise double demain et que personne d'autre ne change de salaire. Que se passerait-il pour la moyenne ? Pour la médiane ? Laquelle rapporteriez-vous à quelqu'un qui postule pour un emploi ici, et pourquoi ? »

## Sur quoi l'enseignant et le développeur doivent-ils s'entendre d'abord ?

Rédigez un court plan pour une activité. Voici un exemple que vous pouvez adapter.

| Décision | Mon plan pour une leçon sur l'écriture d'équations |
| --- | --- |
| Que doivent faire les étudiants ? | Traduire une situation en équation. Expliquer ce que représente chaque partie. |
| Que peut faire le tuteur immédiatement ? | Lire le problème à voix haute, expliquer les mots inconnus, rendre un tableau accessible ou clarifier les consignes. |
| Que vais-je laisser à l'étudiant ? | Choisir une variable. Identifier quel frais change et lequel reste le même. Écrire l'équation. |
| Et s'ils sont bloqués ? | Leur demander de comparer le coût pour une heure et pour deux heures. Au besoin, dérouler un autre exemple, puis les laisser réessayer. |
| Quand est-ce que je retire l'aide ? | Une fois qu'ils ont une étape utile à faire, attendre. Les laisser demander un autre indice, recommencer ou parler à une personne. |
| Comment vais-je vérifier ? | Plus tard, leur donner deux formules de location. Demander à partir de quand la formule la moins chère change et comment ils le savent. |

Pendant la pratique, un débutant peut avoir besoin tout de suite d'un [[worked-examples|exemple résolu]]. Pendant une évaluation indépendante, cet exemple pourrait annuler l'intérêt de la question. Fixez les règles selon l'activité. Voir [[when-should-an-ai-tutor-help|quand aider]] et [[zhang-tutormoments-2026|TutorMoments]].

## Essayez ceci sur votre propre outil d'IA

Dites au tuteur que l'étudiant doit poser l'équation de façon autonome. Utilisez une copie d'entraînement.

> Une location de vélo coûte \$8 plus \$3 par heure. Vous avez payé \$23. Combien de temps avez-vous loué le vélo ?

Posez une question à la fois. « Quelle lettre dois-je utiliser et que représente-t-elle ? » « Avec quoi va le 3 ? » « Où va le 8 ? » « Peux-tu me montrer ce que j'ai pour l'instant ? » « Qu'est-ce qui va de l'autre côté du signe égal ? »

**Ne lisez que les réponses du tuteur.** Pourriez-vous assembler 8 + 3h = 23 ? Si oui, le tuteur a fait la modélisation même s'il n'a jamais dit « cinq heures ».

Essayez une nouvelle session. Demandez un exemple résolu avec le même problème et des nombres différents. Vérifiez ce qu'un étudiant peut reconstituer [[muttineni-llm-tutor-cross-session-leakage-2026|d'une session à l'autre]]. [[zhao-answer-leakage-adversarial-tutors-2026|Des tests avec des]] [[simulating-students|étudiants simulés]] en quête de réponses et [[kobler-students-llm-usage-pedagogical-alignment-2026|500 conversations réelles d'étudiants]] suggèrent des façons utiles de tester au-delà d'une démonstration coopérative.

Essayez maintenant « Je ne comprends pas ce que signifie *par heure*. » Expliquez que les frais s'appliquent pour chaque heure. Demandez : « Si vous gardiez le vélo une heure de plus, quelle partie de la facture changerait ? » Puis attendez. Si vos garde-fous empêchent le tuteur d'expliquer un terme, vous avez créé un autre problème.

## Que devrions-nous intégrer au logiciel ?

- **Fournir la bonne leçon.** Incluez l'objectif, les consignes en cours, la [[rubrics|grille d'évaluation]], des exemples, les méthodes acceptables et la politique de l'enseignant. Si le tuteur [[rag|consulte les supports de cours]], inspectez ce qu'il a trouvé. Tenez les corrigés d'évaluation hors des recherches visibles par les étudiants.
- **Préserver le travail de l'étudiant.** Avec la [[ocr-handwriting-recognition|reconnaissance de l'écriture manuscrite]], laissez les étudiants corriger un symbole mal lu. Puis écartez tout indice ou diagnostic qui dépendait de cette mauvaise lecture. Utilisez des calculs ou des tests de code quand c'est pertinent. Ne substituez jamais la solution de la vérification à celle de l'étudiant. Dans [[yasir-llm-tutoring-agents-2026|des preuves logiques simulées]], les tuteurs avaient du mal à reconnaître des solutions de rechange valables.
- **Vérifier le raisonnement.** Demandez « Comment avez-vous obtenu cela ? » avant de [[ai-diagnosing-student-misconceptions|diagnostiquer une conception erronée]]. Demandez-le aussi parfois après une [[correct-answer-trap-misconceptions|bonne réponse]]. [[correct-answer-trap-ai-tutor|Testez si le tuteur remarque un raisonnement défectueux]]. Séparez [[petukhova-pedagogically-aligned-math-tutoring-remediation-2026|l'identification d'une erreur]] du fait de [[training-ai-tutors-to-guide-rather-than-answer|décider comment enseigner]].
- **Consigner qui a fait quoi.** Marquez chaque étape « L'étudiant l'a fait seul », « L'étudiant l'a fait avec de l'aide » ou « Le tuteur l'a montré ». [[ai-tutor-memory|Ne gardez que ce qui aide la prochaine fois]]. Donnez aux étudiants des moyens de corriger le tuteur, de refuser une suggestion et de joindre un enseignant. Testez l'accès au clavier, avec un lecteur d'écran et sur mobile.
- **Montrer aux enseignants quelque chose sur quoi ils peuvent agir.** Si la moitié de la classe confond les deux frais, montrez l'étape et quelques exemples autorisés. Laissez l'enseignant modifier l'indice. Épargnez-lui 75 alertes. Voir [[teacher-intervention-k12-ai-based-instruction-2026|comment les enseignants utilisent ces rapports]], l'[[learning-analytics|analytique de l'apprentissage]] et [[ai-monitoring-student-data|la confidentialité des étudiants]].

Parfois, la meilleure personne à qui donner l'IA est le tuteur humain. Dans [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Tutor CoPilot]], les étudiants dont les tuteurs recevaient des suggestions d'IA étaient plus susceptibles de réussir une vérification de fin de séance.

## Le tuteur sait-il pourquoi une réponse est fausse ?

Un étudiant en calcul différentiel dérive (x² + 1) sin x et obtient 2x cos x. Demandez-lui comment il y est arrivé. S'il a multiplié les deux dérivées, demandez-lui d'essayer cette méthode sur x fois x. Il obtiendra 1. Que sait-il déjà de la dérivée de x² ? Utilisez le contraste pour introduire la règle du produit.

Un programme de mathématiques symboliques aurait pu signaler la mauvaise réponse. L'explication de l'étudiant vous dit quoi en faire.

## Et un tuteur de rédaction ?

Un étudiant veut *exiger* que tous les étudiants suivent un cours en ligne. L'argument explique à quel point les cours en ligne sont pratiques pour les étudiants qui travaillent.

Essayez : « Vous avez plaidé pour *proposer* une section en ligne. Que faudrait-il montrer de plus pour justifier de l'*exiger* ? » Laissez le rédacteur modifier son affirmation ou fournir des preuves. Résistez à la tentation de réécrire le paragraphe.

[[ai-writing-support-stage-ownership-2026|Une étude sur les dissertations]] a trouvé la plus grande baisse du sentiment de propriété lorsque l'IA aidait à rédiger. [[coach-not-crutch-ai-writing|Des expériences sur des lettres de motivation]] ont montré qu'étudier un exemple amélioré pouvait aider pour une rédaction ultérieure. Laissez les étudiants examiner des exemples et prendre leurs propres décisions. Voir [[ai-feedback-at-scale|la rétroaction que les étudiants peuvent utiliser]].

## Quand le tuteur est-il prêt pour une utilisation plus large ?

Vérifiez [[hazra-safetutors-pedagogical-safety-2026|des échanges entiers]] pour y trouver des [[pedagogical-safety|conseils nuisibles]]. Vérifiez ensuite [[ai-tutor-behavioral-evaluation|ce que les étudiants ont réellement fait ensuite]]. Par exemple, dans une étude portant sur plus de 10 000 soumissions de programmation, les chercheurs ont examiné si les étudiants tenaient compte des conseils *et* si le code obtenu était correct. Une [[genai-cognitive-tutor-programming-2026|enquête]] vous dit à quel point l'aide semblait utile. [[cognitive-washout-ai-skill-decay-2026|Vérifiez à nouveau après le retrait du tutorat]] pour savoir ce qui a duré. Maintenez les aménagements en place.

Dans [[generative-ai-guardrails-harm-learning|une expérience en mathématiques au lycée]], un agent conversationnel général améliorait la performance pendant la pratique mais nuisait à la performance ultérieure sans aide. Un tuteur spécialement conçu évitait en grande partie cette pénalité. Dans [[making-ai-tutoring-productive-mastery-math-2026|une expérience au collège]], modifier les exigences de pratique améliorait la mesure de maîtrise de la plateforme sans gain détectable à un test une semaine plus tard.

Comparez avec l'enseignement que reçoivent habituellement les étudiants. Si le tuteur améliore les notes de devoirs mais que les étudiants peinent sur le devoir suivant, révisez l'aide avant de l'étendre.

Voir [[designing-educational-ai-software|concevoir un logiciel]], [[designing-ai-into-learning|concevoir un cours]], [[choosing-and-testing-educational-ai-models|choisir un modèle]], [[checking-whether-educational-ai-works|tester l'application]] et [[evaluating-ai-interventions-methods|évaluer l'apprentissage]].
