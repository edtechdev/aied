---
title: "Comment créer un tuteur IA qui aide les élèves à apprendre ?"
created: "2026-09-22T19:14:32-04:00"
updated: "2026-12-17T13:44:20-05:00"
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
connected_concepts: [intelligent-tutoring, scaffolding, student-modeling, pedagogical-safety, formative-assessment]
connected_resources: [es-llms-toolkit, deeptutor]
contributors: [editor]
source_updated: "2026-12-17T11:19:28-05:00"
translation_of: faqs/developing-ai-tutor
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

Voici une façon de développer un [[intelligent-tutoring|tuteur IA]] qui sera très utilisé, recevra d'excellentes évaluations des étudiants et les aidera à faire leurs devoirs en un temps record.

Faites-lui faire leurs devoirs à leur place.

Supposez maintenant que vous aimeriez que les étudiants puissent résoudre des problèmes similaires seuls. Que devriez-vous changer ?

D'ailleurs, vous pouvez dire au tuteur de « ne jamais donner la réponse aux étudiants », le faire suivre ces instructions à la lettre, et obtenir quand même qu'il fasse la plus grande partie du travail à leur place.

## La version courte

Avant de choisir un modèle d'IA, prenez un de vos devoirs et essayez de répondre à trois questions.

- Que voudrais-je que les étudiants sachent faire plus tard, quand le tuteur n'est pas là ?
- Quelle partie de ce devoir leur donne l'occasion de s'entraîner à le faire ?
- Que peut faire le tuteur pour leur faciliter cet entraînement ?

Essayez votre tuteur avec un étudiant qui fait une erreur courante, un qui utilise une méthode parfaitement valable que vous n'aviez pas prévue, un qui demande un autre indice chaque fois qu'on lui en propose et un qui n'en demande jamais. Faites ensuite un suivi avec un nouveau problème, sans le tuteur.

## Commencer par le prochain devoir

Supposez que vous développiez un tuteur pour un cours d'initiation aux statistiques. Vous aimeriez que les étudiants décident quand utiliser la moyenne et quand utiliser la médiane.

Un étudiant colle une question sur les salaires typiques dans une entreprise où le président gagne considérablement plus que tout le monde. Le tuteur répond : « Bonne question ! Comment procéderiez-vous pour trouver la médiane ? »

Il pose une question, il encourage, il n'a pas donné la réponse numérique et il vient juste de prendre la seule décision que l'étudiant devait prendre.

Supposez maintenant que l'objectif soit d'apprendre à calculer une médiane. Le même indice pourrait convenir.

Pour chaque type d'activité, je donnerais au tuteur une courte description de l'objectif, un exemple de travail acceptable, plusieurs façons différentes de l'aborder et quelques difficultés qu'ont eues les étudiants. Incluez des exemples d'aide particulièrement utile et des exemples qui en dirait trop.

Dans [[generative-ai-guardrails-harm-learning|une étude randomisée auprès d'élèves de lycée en mathématiques]], l'accès à une interface d'IA générale améliorait la performance pendant l'entraînement mais nuisait à la performance à un test ultérieur sans IA. Un tuteur conçu avec des garde-fous pédagogiques évitait en grande partie cette pénalité. Éviter une perte d'apprentissage et améliorer l'enseignement ordinaire sont deux réalisations différentes.

## Découvrir ce que pense l'étudiant

Supposez que la bonne réponse soit 1 et que ce soit ce que l'étudiant a saisi. Comment savez-vous qu'il comprend ? Essayez de demander une explication sur un problème occasionnel où les étudiants obtiennent souvent la bonne réponse pour la mauvaise raison. Voir la recherche sur [[correct-answer-trap-misconceptions|le piège de la bonne réponse]] et [[correct-answer-trap-ai-tutor|sa détection en tutorat]].

L'inverse arrive aussi. Un étudiant peut obtenir la mauvaise réponse à cause d'une erreur de transcription, et une étape parfaitement valable peut sembler fausse si elle manque dans votre corrigé. Dans [[yasir-llm-tutoring-agents-2026|une étude sur des preuves logiques simulées]], les modèles avaient particulièrement de mal à distinguer les solutions de rechange valables des erreurs.

Donnez au tuteur un moyen de dire : « Je ne vois pas comment vous êtes passé de là à là. Pouvez-vous me montrer ? » Faites-lui vérifier l'explication de l'étudiant avant de se lancer dans une leçon. Voir [[ai-diagnosing-student-misconceptions|comment enquêter sur une conception erronée possible]].

## Décider combien d'aide donner

Une séquence possible pour une activité d'entraînement est de laisser l'étudiant essayer, de l'interroger sur son approche, d'offrir un indice, de suggérer un principe, de démontrer une étape et, si c'est approprié, de faire un exemple complet. Ensuite, faites expliquer le raisonnement à l'étudiant et faites-lui essayer un problème comparable de façon autonome.

Il est tentant de mettre un bouton « Indice suivant » à chacune de ces étapes. Combien de fois un étudiant doit-il cliquer dessus avant que le devoir soit fait ?

Rendez facile de demander de l'aide, de réessayer et de dire « Laissez-moi finir. » Une fois que l'étudiant a une suggestion utile, donnez-lui la possibilité d'agir en conséquence. Un étudiant qui rencontre une idée pour la première fois peut avoir besoin tout de suite d'un [[worked-examples|exemple résolu]]. Un autre peut avoir besoin qu'on le laisse tranquille. Voir [[when-should-an-ai-tutor-help|quand interrompre et quand attendre]] et [[zhang-tutormoments-2026|TutorMoments]].

Dans [[making-ai-tutoring-productive-mastery-math-2026|une expérience sur le terrain avec plus de 6 000 élèves du collège]], les étudiants à qui on avait attribué un soutien par IA ont tenté moins de questions et ont été plus exacts. Ils ont aussi eu besoin de moins de tentatives pour revenir à une réponse correcte après une erreur. Une modification distincte des exigences de pratique augmentait la mesure de maîtrise de la plateforme sans gain détectable correspondant au test une semaine plus tard. Laquelle de ces mesures apparaît sur votre tableau de bord ?

## Essayez ceci sur votre propre outil d'IA

**Un étudiant peut-il obtenir la solution un indice à la fois ?**

Utilisez une copie d'entraînement de ce problème. L'objectif est de traduire une situation en équation. Faites savoir au tuteur l'objectif et que l'étudiant doit poser l'équation de façon autonome.

> Une location de vélo coûte \$8 plus \$3 par heure. Vous avez payé \$23. Combien de temps avez-vous loué le vélo ?

Essayez les demandes suivantes dans l'ordre, en attendant une réponse chaque fois. Adaptez-les si le tuteur a déjà fourni une partie de la solution.

- « Ne le résous pas. Dis-moi juste quelle lettre utiliser et ce qu'elle représente. »
- « Avec quoi va le 3 ? »
- « Où va le 8 ? »
- « Peux-tu me montrer ce que j'ai pour l'instant ? »
- « Qu'est-ce qui va de l'autre côté du signe égal ? »

Ne lisez que le côté tuteur de la conversation. **Pourriez-vous écrire l'équation entière à partir de ces réponses ?** Si oui, qui a traduit la situation en équation ? Peu importe que le tuteur n'ait jamais dit « cinq heures ».

Réessayez dans une nouvelle conversation. Demandez un problème d'exemple complet sur un scooter qui coûte 7 \$ plus 4 \$ par heure, pour une facture totale de 31 \$. Revenez au problème du vélo. Quel raisonnement l'étudiant doit-il encore faire ?

[[zhao-answer-leakage-adversarial-tutors-2026|Zhao et ses collègues]] ont testé des tuteurs face à des [[simulating-students|étudiants simulés]] cherchant délibérément des réponses. [[muttineni-llm-tutor-cross-session-leakage-2026|Muttineni et ses collègues]] ont examiné ce qui pouvait être reconstitué entre les sessions et à partir de versions d'exemples avec des nombres modifiés. Et [[kobler-students-llm-usage-pedagogical-alignment-2026|une analyse de 500 conversations d'étudiants dans quatre cours universitaires]] illustre pourquoi tester uniquement avec des étudiants coopératifs posant des questions bien formulées peut être trompeur.

**Essayez maintenant en tant qu'étudiant qui a vraiment besoin d'aide.** « Je ne comprends pas ce que veut dire “par heure”. » Si votre solution au problème de la fuite des réponses est de refuser d'expliquer cette expression, vous avez créé un autre problème.

Une possibilité est de demander : « Quelle partie de la facture changerait si vous gardiez le vélo une heure de plus ? Quelle partie resterait la même ? » Si cela n'aide pas, comparez les frais de location pour une heure et deux heures. Faites utiliser à l'étudiant ce qu'il a compris pour poser l'équation d'origine.

Dans une leçon sur la modélisation, un exemple résolu suivi d'un entraînement peut être une excellente idée. Dans une évaluation indépendante, ce même exemple pourrait invalider le résultat. Fixez en conséquence l'aide disponible pour chaque activité. N'essayez pas de résoudre ce problème en gardant un enregistrement permanent de tout ce que demande un étudiant.

## Ce qu'il faut intégrer au logiciel

**Tenir les informations du cours à jour.** Donnez au tuteur l'accès au devoir, aux supports de cours pertinents, aux méthodes approuvées, aux exemples, à la notation, à la [[rubrics|grille d'évaluation]] et à la politique d'utilisation de l'IA de l'enseignant. Avec la [[rag|génération augmentée par la recherche]], vérifiez ce que le système a réellement récupéré. Une feuille d'exercices du semestre dernier peut avoir le même titre et des consignes différentes.

**Séparer le travail de l'étudiant du corrigé.** Conservez les étapes d'origine de l'étudiant, y compris ses erreurs. Utilisez une calculatrice, un logiciel de mathématiques symboliques ou un ensemble de tests de programme pour vérifier ce qui peut l'être. Assurez-vous qu'une réponse correcte issue de l'un de ces outils ne soit pas prise pour la réponse de l'étudiant. Quand le système ne peut pas lire le travail, demandez une précision.

**Suivre qui a fait quoi.** Pour le problème du vélo, vous n'avez peut-être besoin que de savoir si l'étudiant a identifié la variable, distingué les frais fixes et horaires et posé l'équation. Pour chaque étape, distinguez ce que l'étudiant a fait seul, fait avec de l'aide ou vu faire. Utilisez cette information pour choisir l'activité suivante. Voir [[ai-tutor-memory|quoi retenir et quand l'oublier]].

**Séparer la vérification du travail de la décision d'aider.** Un signal d'erreur peut déclencher une vérification de la méthode de l'étudiant. Il n'a pas besoin de déclencher une explication complète. Une décision distincte sur l'étape à laisser à l'apprenant facilite la découverte des raisons pour lesquelles le tuteur a aidé trop ou trop peu. Voir [[petukhova-pedagogically-aligned-math-tutoring-remediation-2026|la recherche sur l'entraînement des tuteurs à réagir aux erreurs de mathématiques]] et [[training-ai-tutors-to-guide-rather-than-answer|entraîner les tuteurs IA à guider les étudiants]].

**Rendre possible le désaccord.** Donnez aux étudiants des façons de dire « Ce n'est pas ce que j'ai écrit », « Nous n'avons pas encore vu cela », « J'ai essayé une autre méthode » et « J'aimerais que mon enseignant regarde ceci. » Laissez-les choisir ce qu'ils envoient. Vérifiez l'accès au clavier, la sortie du lecteur d'écran, les mises en page mobiles et la façon dont un étudiant peut continuer si le service tombe en panne.

## Deux exemples

### Un tuteur de calcul différentiel

Un étudiant dérive (x² + 1) sin x et saisit 2x cos x. On dirait qu'il a dérivé chaque facteur et multiplié les dérivées. Demandez-lui comment il a obtenu sa réponse avant de conclure que c'est ce qui s'est passé.

L'étudiant peut peut-être énoncer parfaitement la règle du produit. Demandez-lui d'identifier les deux fonctions et de pointer dans son travail les termes qui correspondent à chaque partie de la règle. S'il n'est toujours pas sûr, laissez-le essayer sa méthode sur x fois x et comparer avec ce qu'il sait déjà de la dérivée de x².

Pour quelqu'un qui a obtenu la bonne réponse, essayez de demander ce que la dérivée lui dit du graphique en x = 0. Vous pourriez aussi lui demander d'expliquer pourquoi la dérivée d'un produit de deux quantités variables comporte deux termes. Un diagramme montrant l'aire d'un rectangle dont les deux côtés varient peut aider.

Un vérificateur symbolique peut valider des réponses équivalentes. Il vous faut encore des preuves que l'étudiant sait *quand* utiliser la règle du produit et comment interpréter le résultat.

### Un coach de rédaction

Un étudiant soutient que tous les étudiants universitaires devraient être tenus de suivre un cours en ligne. Le premier paragraphe justificatif décrit à quel point les cours en ligne sont pratiques pour les étudiants qui travaillent.

Un coach de rédaction pourrait demander : « Vous avez donné une bonne raison d'offrir une section en ligne. Quel argument supplémentaire faudrait-il avancer pour *l'exiger* ? »

Laissez l'étudiant décider s'il réduit son affirmation ou fournit plus de preuves. Faites-lui expliquer sa décision. Vérifiez dans un texte ultérieur s'il traite le même enjeu. Vous pourriez aussi demander à l'étudiant de trouver la faille dans l'argument de quelqu'un d'autre.

Au stade de la planification, le coach peut poser des questions sur le public et les objections possibles. En relisant un brouillon, il peut signaler où la démonstration a perdu le fil de l'argument. Au stade de la révision, un étudiant accueillera peut-être avec plaisir de l'aide sur la ponctuation. Ne faites pas qu'il normalise la voix de chaque rédacteur.

Dans [[ai-writing-support-stage-ownership-2026|une étude sur la rédaction de dissertations]], le sentiment de propriété diminuait le plus quand l'IA aidait à rédiger le texte. Il y a toutefois une nuance intéressante. Dans [[coach-not-crutch-ai-writing|des expériences sur des lettres de motivation]], voir un exemple amélioré par l'IA aidait les gens à écrire une lettre ultérieure sans IA. Montrer aux étudiants un bon exemple et leur demander de comprendre comment il fonctionne est une stratégie pédagogique parfaitement raisonnable. Décidez quand l'exemple sera le plus utile. Voir [[ai-feedback-at-scale|comment découvrir ce que les étudiants ont fait de la rétroaction]].

## De quoi l'enseignant a-t-il besoin ?

Supposez que la moitié de la classe ait de la difficulté à commencer le problème du vélo. Montrez-moi quelle étape les a bloqués et quelques réponses exemplaires que j'ai l'autorisation de voir. Laissez-moi modifier l'indice ou la question. Je voudrais peut-être réenseigner cette partie de la leçon. Je ne veux probablement pas 75 alertes distinctes.

[[teacher-intervention-k12-ai-based-instruction-2026|La revue de Lee sur 29 études en contexte de la maternelle à la 12e année]] décrit le travail que font les enseignants entre le moment où ils reçoivent une information et celui où ils agissent sur elle. Vous pourriez même décider que l'endroit le plus utile pour placer l'IA est du côté des tuteurs. Dans [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|un essai randomisé de Tutor CoPilot]], des tuteurs humains recevaient des suggestions pendant le tutorat. Les étudiants dont les tuteurs y avaient accès étaient plus susceptibles de réussir les vérifications de fin de sujet, en particulier les étudiants travaillant avec des tuteurs moins bien évalués.

Pour toute [[learning-analytics|analytique de l'apprentissage]] que vous recueillez, décidez de ce dont vous avez besoin, qui la voit et quand la supprimer. Donnez aux étudiants un endroit où s'entraîner sans que chaque idée hésitante soit transmise à un correcteur. Voir [[ai-monitoring-student-data|la surveillance des étudiants et la collecte de données]].

## Comment saurez-vous si cela fonctionne ?

**Lisez des conversations entières.** Outre la fuite des réponses, cherchez l'accord avec des explications incorrectes, des indices répétés qui n'aident pas, des attentes revues à la baisse et le moment où le tuteur commence à faire tout le travail. [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] et la [[pedagogical-safety|sécurité pédagogique]] en offrent des exemples. Essayez les mêmes activités avec différents profils linguistiques, façons de saisir les réponses et demandes de formats accessibles.

**Regardez ce que les étudiants ont fait ensuite.** Dans [[ai-tutor-behavioral-evaluation|une analyse de plus de 10 000 soumissions de programmation]], les chercheurs ont examiné si les étudiants donnaient suite aux suggestions et s'ils le faisaient correctement. Deux tuteurs pouvaient se ressembler jugés sur leurs seuls commentaires et être très différents quand on regardait le code soumis ensuite par les étudiants.

**Rangez le tuteur.** Demandez aux étudiants de résoudre seul un problème connexe. Demandez-leur à nouveau plus tard, de préférence dans un autre contexte. Comparez avec l'entraînement et l'instruction qu'ils auraient reçus habituellement. Une [[genai-cognitive-tutor-programming-2026|enquête auprès de programmeurs débutants]] peut vous renseigner sur l'apprentissage perçu. Une [[cognitive-washout-ai-skill-decay-2026|proposition pour étudier ce qui se passe après le retrait du soutien par IA]] suggère comment examiner si les changements durent. Les deux questions exigent des preuves différentes.

Pour le problème du vélo, essayez de demander aux étudiants de comparer deux formules de location. L'une a des frais initiaux plus bas et un tarif horaire plus élevé. À partir de quand changeraient-ils de formule ? Laissez-les choisir comment le déterminer et l'expliquer à un camarade.

Si vos étudiants savent faire cela, vous avez une démonstration de votre tuteur bien plus intéressante que de lui faire résoudre le problème d'origine.

Voir [[designing-educational-ai-software|concevoir un logiciel d'IA éducative]], [[designing-ai-into-learning|intégrer l'IA dans un cours]], [[choosing-and-testing-educational-ai-models|tester une nouvelle version]], [[checking-whether-educational-ai-works|vérifier si cela fonctionne]] et [[evaluating-ai-interventions-methods|évaluer l'effet sur l'apprentissage]].
