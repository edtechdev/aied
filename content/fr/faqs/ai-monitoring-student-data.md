---
title: "Que doivent savoir les acteurs de l'éducation sur la surveillance par IA et la collecte de données des étudiants ?"
created: "2026-12-17T13:44:20-05:00"
updated: "2026-12-25T23:03:30-05:00"
type: faq
connected_faqs: [ai-bias-fairness-education, ai-anxiety-wellbeing, institutional-ai-policy, equity-ethics-pedagogical-safety-research, checking-whether-educational-ai-works, should-we-use-ai-detectors, adopting-ai-options-and-issues, evidence-against-ai-detectors-education]
connected_concepts: [learning-analytics, privacy, trust, ethics, affective-computing, sensor-and-gaze-analytics, remote-proctoring, governance, ocr-handwriting-recognition]
weight: 70
foundations: [ai-education, agency]
pedagogy: [help-seeking, student-engagement]
technology: [learning-analytics, affective-computing, sensor-and-gaze-analytics, edtech-platform, human-in-the-loop-ai]
assessment: [assessment-validity, remote-proctoring, ai-detection]
ethics: [privacy, trust, ethics, equity-in-ai-education, bias-mitigation, pedagogical-safety]
institutions: [governance, regulation, educational-policy-ai]
audience: [instructors, instructional designers, faculty developers, educational technology developers, learning analytics designers, administrators, policymakers, researchers]
source_updated: "2026-12-22T09:00:00-05:00"
translation_of: faqs/ai-monitoring-student-data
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

Supposez que votre chef de département vous demande combien d'étudiants sont venus vous voir pendant vos heures de permanence ce semestre.

Vous devrez peut-être faire une estimation.

Et si l'on vous demandait la liste des étudiants, avec les questions que chacun vous a posées ?

Et un enregistrement de chaque conversation ? Une estimation de l'anxiété ou de la confusion apparente de chaque étudiant ? Une prédiction de la probabilité que chacun échoue à votre cours ?

Au passage : si vous aviez prévenu vos étudiants à l'avance que vous fourniriez toutes ces informations, combien seraient encore venus vous voir ?

Supposez maintenant que vous ajoutiez un [[intelligent-tutoring|tuteur IA]] à votre cours en ligne. Qu'aimeriez-vous retrouver parmi ce qui précède sur votre tableau de bord d'enseignant ?

**Lesquelles de ces choses seront enregistrées même si vous ne consultez jamais le tableau de bord ?**

## Si vous n'avez qu'une minute

**Décidez ce que vous feriez différemment pour un étudiant si vous disposiez de l'information. Voyez ensuite de combien peu d'information vous avez besoin pour le faire.**

Si 20 étudiants demandent à votre tuteur IA ce que vous entendez par « évaluer de manière critique », vous voudrez peut-être donner un exemple. Avez-vous besoin de leurs noms ? De l'intégralité de leurs conversations ? D'une mesure de la frustration de chacun ?

Si un étudiant souhaite que vous examiniez un échange particulier, donnez-lui un moyen de vous l'envoyer.

Je laisserais la notation automatique de l'attention et des émotions désactivée. N'utilisez pas les demandes d'aide d'un étudiant comme preuve contre lui lorsque vous notez, conseillez ou prenez des décisions d'admission.

**Les étudiants se sentiront-ils encore à l'aise pour demander de l'aide, faire des erreurs et essayer des idées une fois qu'ils sauront qui regarde ?** C'est une question pédagogique autant qu'une question de [[privacy|confidentialité des données]].

## Que surveillons-nous exactement ?

Nous pratiquons l'[[learning-analytics|analytique de l'apprentissage]] bien avant ChatGPT. On peut utiliser des informations sur les étudiants pour améliorer un cours sans IA. Et on peut utiliser l'[[ai-education|IA dans son enseignement]] sans lui fournir aucune information sur des étudiants pris individuellement.

Par exemple, supposez que votre [[edtech-platform|système de gestion de l'apprentissage (LMS)]] signale qu'un étudiant n'a pas ouvert le chapitre 4.

- **Qu'a-t-on enregistré ?** Aucune trace que l'étudiant ait ouvert le lien vers le chapitre 4 de votre cours.
- **Qu'a-t-on conclu ?** L'étudiant n'a pas fait la lecture.
- **Qu'a-t-on fait ?** On a retiré des points de participation.

Et si l'étudiant avait téléchargé tout le manuel la première semaine du cours ?

Le logiciel a pu tenir un registre parfaitement exact. C'est nous qui avons commis l'erreur. L'IA peut aussi automatiser les deux dernières étapes.

Et supposez que l'étudiant n'ait *pas* fait la lecture. Réagiriez-vous différemment si vous appreniez que le lien vers le chapitre 4 était cassé pour tous ceux qui utilisaient un téléphone ?

## Quels types de données des étudiants sont parfois collectés ?

Ce qu'un outil donné **observe, infère, conserve et partage** peut être quatre choses différentes. Ces exemples proviennent de produits et de projets de recherche différents. Vérifiez quelles fonctionnalités votre établissement utilise réellement.

| Donnée | Que peut-on collecter ou inférer ? | Que pourrait-il mal tourner, et que pourriez-vous faire autrement ? |
| --- | --- | --- |
| Activité du cours | Connexions, clics, temps passé sur une page, pauses vidéo, présence et messages de discussion. | Laisser une page ouverte peut ressembler à des heures d'étude. Demandez aux étudiants d'appliquer une idée de la lecture. |
| Travail et exercices des étudiants | Réponses, tentatives erronées, demandes d'indices, brouillons, révisions, code et rétroactions. | Compter chaque erreur contre les étudiants leur donne une assez bonne incitation à s'entraîner ailleurs. Dites-leur quelles tentatives comptent et séparez l'entraînement de la notation. |
| Conversations et fichiers | Invites, réponses, titres des conversations, audio, transcriptions, copies téléversées, photos et documents. | Un étudiant peut mentionner un handicap, un problème familial ou les informations personnelles de quelqu'un d'autre. Laissez l'étudiant partager un échange choisi. Vérifiez qui peut récupérer le reste. |
| Travail manuscrit et tableaux blancs numériques | Photos d'une page, texte issu de [[ocr-handwriting-recognition|la reconnaissance de l'écriture manuscrite]], ou rejeu des traits de stylo, des pauses et des effacements. | Un étudiant peut-il envoyer un seul problème sans partager tout son cahier ? Demandez si supprimer la photo supprime aussi la transcription et tout rejeu. |
| Écriture et activité informatique | Rythme de frappe, pauses, texte collé, modifications, changements de fenêtre et captures d'écran. | Un étudiant peut rédiger hors ligne, utiliser la dictée ou consulter une référence autorisée. Interrogez-le sur son travail avant de tirer des conclusions sur la paternité. |
| Informations de compte, d'appareil et de localisation | Adresses électroniques, adresses IP, identifiants d'appareil, cookies, heures de connexion et parfois localisation ou journaux du Wi-Fi du campus. | Des données collectées pour diagnostiquer une connexion peuvent être combinées pour suivre les déplacements de quelqu'un. Limitez l'accès et excluez les usages sans rapport. |
| Environnement de l'examen | Enregistrements de la webcam et du micro, scans de la pièce, voix en arrière-plan et autres personnes présentes chez l'étudiant. | Un colocataire n'est jamais inscrit à votre cours. Envisagez une option encadrée sur le campus ou une autre façon de démontrer la compétence. |
| Identité et données biométriques | Photos de pièce d'identité, correspondance faciale ou représentation numérique d'un visage ou d'une voix servant à reconnaître quelqu'un. | Une correspondance ratée pourrait empêcher un étudiant de passer un examen. Offrez un autre moyen de vérifier l'identité sans délai. Demandez si le système conserve une donnée biométrique réutilisable. |
| Attention et émotions | Regard, mouvements de la tête, expressions du visage, voix ou choix des mots utilisés pour estimer l'ennui, l'anxiété, l'attention ou la confusion. | Baisser les yeux pour résoudre un problème sur papier peut passer pour de l'inattention. Demandez aux étudiants de vous montrer comment ils ont abordé le problème. |
| Signaux physiologiques | Fréquence cardiaque, conductance cutanée ou, dans certains contextes de recherche, activité électrique du cerveau enregistrée par [[seeing-cognitive-representations-eeg-reconstruction|EEG]]. | Un changement d'activation a de nombreuses explications possibles. Demandez quelle décision pédagogique justifie en premier lieu la collecte d'un signal corporel. |
| Dossiers combinés et prédictions | Notes, historique d'inscription, notes de suivi-conseil et dossiers d'aide financière combinés aux données d'activité pour prédire un abandon ou recommander un cours. | Une estimation peut suivre un étudiant dans un autre cours ou influencer la recommandation d'un conseiller. Montrez les éléments, laissez les étudiants les corriger et précisez quand la prédiction expire. |

Qu'en est-il de la race, de l'âge, du handicap ou de la langue première ? Vous avez peut-être de bonnes raisons de vérifier si un système signale un groupe d'étudiants plus souvent qu'un autre. Ne donnez aux personnes autorisées à faire cette analyse que les informations dont elles ont besoin. Cela ne signifie pas que le logiciel de tutorat doive connaître la situation de handicap d'un étudiant pour proposer un indice.

Une source de données sur les étudiants facile à oublier, c'est **vous**. Avez-vous déjà collé le courriel d'un étudiant, son message de discussion ou son devoir dans un outil d'IA pour vous aider à lui répondre ?

Même après avoir retiré le nom, à quel point est anonyme le courriel du seul étudiant de votre groupe clinique du mardi soir qui a manqué la rotation de la semaine dernière ? Vous pourriez demander de l'aide pour expliquer la politique de rattrapage à partir d'un exemple fictif.

## Comment pourrais-je utiliser l'analytique de l'apprentissage pour améliorer mon enseignement ?

Supposez que vous demandiez à votre classe combien coûtera un manuel à \$100 si son prix augmente de 20% puis diminue de 20%.

Un bon nombre répondent \$100.

J'aimerais bien savoir pourquoi. Voici une invite que vous pourriez donner à un assistant IA sans lui fournir le carnet de notes.

> Mes étudiants pensent qu'une augmentation de 20% suivie d'une baisse de 20% laisse le prix inchangé. Proposez deux explications possibles de leur réponse et une question qui m'aiderait à les distinguer.

Par exemple, les étudiants pensent-ils que les deux pourcentages s'annulent automatiquement, ou ont-ils des difficultés à calculer le second pourcentage ?

Essayez de demander : « Combien font 20% de \$120 ? »

Demandez ensuite aux étudiants d'expliquer pourquoi le prix a augmenté de \$20 puis baissé de \$24, pour aboutir à un manuel à \$96. Une semaine plus tard, essayez une question similaire avec une augmentation puis une baisse de salaire.

Vous venez d'utiliser des informations sur vos étudiants pour évaluer l'efficacité de *votre enseignement*.

Dans [[lim-assignment-report-intelligent-tutoring-randomized-encouragement-2025|une étude du système de tutorat mathématique ASSISTments]], les chercheurs ont encouragé au hasard certains enseignants à consulter un rapport de devoir. Ils ont trouvé des preuves que la consultation du rapport aidait davantage d'étudiants à terminer le devoir suivant. Ils n'ont pas constaté d'amélioration fiable sur la mesure d'apprentissage de l'étude.

Si vous devez vraiment vous adresser à un étudiant en particulier, quel message préféreriez-vous recevoir ?

> Notre système d'alerte précoce vous a identifié comme un étudiant désengagé présentant un risque élevé d'échec.

> Je ne vois pas votre premier devoir dans le carnet de notes. Si vous l'avez remis, dites-le-moi pour que je vérifie ce qui s'est passé. Si vous avez du mal à commencer, cela vous aiderait-il d'examiner ensemble la première question ?

Au passage : aviez-vous besoin d'une IA pour envoyer le second message ?

## Et si le système d'alerte précoce est exact à 90% ?

Supposez que nous ayons évalué un système à partir des dossiers du semestre dernier. Nous ne lui avons donné que des informations qui auraient été disponibles une semaine avant la remise d'un devoir. Sur 100 étudiants, 10 n'ont pas remis le devoir.

Le système identifie correctement 90% des étudiants qui ont manqué le devoir et 90% de ceux qui l'ont remis.

**Parmi les étudiants signalés, combien avaient réellement manqué le devoir ?**

| Ce qui s'est passé | Signalé | Non signalé |
| --- | ---: | ---: |
| Devoir manqué | 9 | 1 |
| Devoir remis | 9 | 81 |

**La moitié.** Neuf des 18 alertes étaient de fausses alertes. Le système a aussi manqué un étudiant qui aurait pu bénéficier d'un peu d'aide.

Voici une autre façon d'être exact à 90% : prédire que *tout le monde* remettra le devoir.

Ces chiffres sont inventés. Demandez à votre fournisseur de remplir le même tableau avec des données de cours comparables au vôtre. Demandez qui est signalé sans nécessité et qui est oublié. Dans [[fairness-theatre-early-warning-systems-2026|une prépublication fondée sur 168 550 dossiers d'un collège de l'Ontario]], les chercheurs ont essayé six façons de rendre plus équitable un système d'alerte précoce reconstruit. Certaines modifications ont déplacé les erreurs d'un groupe vers un autre. Aucune n'a résolu le problème de façon constante.

Utiliseriez-vous ces 18 alertes pour envoyer un rappel ? Pour inscrire un avertissement dans le dossier de suivi de chaque étudiant ? Pour recommander un changement de filière ?

Au passage : combien cela coûterait-il d'envoyer un rappel à ces 100 étudiants pour leur rappeler que le devoir est à rendre ?

Dès que vous commencez à contacter les étudiants, une autre complication apparaît. Si un étudiant remet le devoir *parce que* vous l'avez contacté, était-ce une fausse alerte ? Comparez la nouvelle approche avec vos relances habituelles. Découvrez qui a reçu une aide utile à temps, qui a terminé le travail et ce qu'il a appris. Gardez un moyen pour les étudiants de demander de l'aide, qu'ils aient été signalés ou non.

## Ne serait-il pas utile de savoir quand les étudiants sont confus ?

Bien sûr. J'aimerais aussi savoir *sur quoi* ils sont confus.

Supposez que vous regardiez un étudiant résoudre un problème de mathématiques. L'étudiant fronce les sourcils, détourne le regard et cesse de taper. Le tuteur IA doit-il l'interrompre ? Donner un indice ? Simplifier le problème ?

Et si l'étudiant était sur le point de trouver la solution ?

Une façon de le savoir est de laisser l'étudiant choisir.

> Voulez-vous un indice, un exemple similaire ou un peu plus de temps ?

Vous pouvez faire cela sans allumer la webcam.

L'[[affective-computing|informatique affective]] comprend des efforts pour inférer des émotions à partir des expressions du visage, de la voix et du comportement. Le [[sensor-and-gaze-analytics|suivi du regard]] peut estimer où vous avez regardé. Que faudrait-il pour établir [[student-engagement|si vous étiez engagé]] ?

[[tettegah-lived-affective-ethical-ai-2026|Sharon Tettegah]] soulève une question qui mérite réflexion. À quelle manière d'exprimer l'intérêt, l'inconfort ou le respect avons-nous appris au système à reconnaître ? Comment vous sentiriez-vous si votre note de participation dépendait du fait de soutenir le regard le nombre de fois attendu ?

Et la caméra elle-même peut modifier ce que vous essayez d'observer. Dans [[fernando-multi-agent-scaffolding-articulation-gap-2026|une étude portant sur 31 étudiants s'entraînant à des entretiens techniques]], environ un tiers ont déclaré se sentir gênés que la webcam surveille leurs réactions.

Il y a deux autres questions que je crois que nous avons tendance à confondre.

- Faites-vous confiance au tuteur IA pour vous aider en anglais ?
- Lui faites-vous confiance pour deviner ce que vous ressentez et transmettre cette information à votre enseignant ?

Dans [[ironsi-emotional-data-privacy-ai-elt-2026|l'enquête d'Ironsi auprès de 112 étudiants de première année]] après une démonstration de 15 minutes, les étudiants percevaient des bénéfices potentiels et exprimaient des inquiétudes sur la confidentialité émotionnelle. Des préoccupations plus fortes concernant la vie privée allaient de pair avec une moindre confiance dans les interprétations du logiciel. Il s'agissait d'une étude des perceptions des étudiants. Elle n'a pas testé si le logiciel pouvait déterminer ce que ressentait quiconque.

Dans [[huang-trust-emotions-agency-ai-language-2026|une autre enquête auprès de 732 apprenants de langues]], une plus grande confiance dans la rétroaction de l'IA allait de pair avec un sentiment de plus grand contrôle sur son apprentissage. Que deviendrait cette confiance si vous ajoutiez une surveillance émotionnelle à un outil que les étudiants trouvent déjà utile ?

## Et si je m'inquiète de la triche ?

Supposez que votre service de [[remote-proctoring|surveillance à distance des examens]] signale qu'un étudiant a regardé hors de l'écran 14 fois pendant un examen.

**Combien de fois un étudiant honnête regarderait-il hors de l'écran ?**

Aviez-vous autorisé du papier brouillon ? Où se trouvait la calculatrice de l'étudiant ? Pouvait-il lire toute la question sans faire défiler l'écran ? Avez-vous essayé de passer l'examen vous-même dans les mêmes conditions ?

Une [[harerimana-remote-proctoring-nursing-scoping-2026|revue de la surveillance à distance dans la formation infirmière]] décrit l'éventail des données que ces systèmes collectent. Vérifier qui passe un examen et enregistrer tout ce qui se passe dans sa chambre pendant deux heures sont deux décisions distinctes.

Une revue critique de 2026 sur la surveillance des examens en ligne par IA atteint la même frontière à partir des données d'alerte. Dans une évaluation portant sur 244 étudiants de 14 cours, le taux de violations automatisées de 35,61 % est tombé à 25,95 % après examen humain, et les auteurs décrivent les mouvements brefs, les bruits de fond, les pertes de connexion et les comportements liés à des aménagements comme un contexte qu'une alerte isolée ne peut pas interpréter. Ils cartographient aussi les risques de vie privée, de cybersécurité et d'équité, et proposent un cadre à quatre couches qui garde l'examen humain dans la boucle au lieu de traiter l'accusation automatisée comme le point final ([[chibwinja-agentic-ai-exam-proctoring-2026|Chibwinja et Mtonga (2026)]]). Un taux d'alertes est une taille de file d'attente, pas un taux de mauvaise conduite.

Je traiterais un signalement de surveillance à peu près comme un score de [[ai-detection|détecteur d'IA pour l'écriture]]. Je n'utiliserais ni l'un ni l'autre comme preuve de faute. Vérifiez les éléments pertinents, expliquez l'inquiétude en privé et donnez à l'étudiant la possibilité de répondre avant de décider. Offrez un recours rapide auprès de quelqu'un qui peut modifier le résultat et corriger le dossier.

Si vous voulez savoir si des étudiants savent interpréter un résultat de laboratoire, essayez de leur donner un résultat légèrement différent et demandez-leur ce qu'ils changeraient, le cas échéant, dans leur interprétation. C'est une question sur [[assessment-validity|ce que l'évaluation mesure réellement]].

## Nous ne conservons pas la conversation. Que pourrait-on découvrir d'autre ?

Supposez que le titre de la conversation d'un étudiant soit « Comment dire à mon enseignant que je vis dans ma voiture ? ».

Combien de la conversation faudrait-il lire ?

Dans [[bekos-contextual-leakage-ai-chat-platforms-2026|une prépublication de 2026 rapportant un audit de 42 sites de conversation par IA]], les chercheurs ont constaté que 21 envoyaient les titres des conversations à des traceurs tiers. Neuf envoyaient le texte réel des invites. Ils ont testé un mélange de sites généralistes et spécialisés, y compris des outils éducatifs, avec le consentement au suivi accepté. La version de votre établissement peut être configurée différemment. Demandez au personnel informatique de vérifier avec un compte de test.

Et si l'entreprise supprimait la conversation mais conservait un résumé, une estimation de la situation financière de l'étudiant ou un score de risque fondé en partie sur cette conversation ?

**Une inférence sur un étudiant est aussi une information sur l'étudiant.** Incluez-la lorsque vous demandez qui y a accès, ce qui est corrigé et ce qui est supprimé.

Il y a ici un problème éthique même si chaque mot est exact et que l'information est stockée de façon sécurisée. Un étudiant pourrait tout à fait accepter de partager cette conversation avec quelqu'un qui peut l'aider à trouver un logement. Voudrait-il qu'elle soit partagée avec l'enseignant qui décide à qui revient un stage très convoité ?

## Les étudiants n'ont-ils pas accepté ?

Que se passe-t-il s'ils cliquent sur « Je ne suis pas d'accord » ?

Si la réponse est qu'ils ne peuvent pas faire le devoir, qu'avez-vous appris sur leur disposition à se faire surveiller ?

Dans [[karran-multi-stakeholder-responsible-ai-2025|une étude portant sur 1 198 étudiants, enseignants et parents]], les participants ont examiné quatre usages de l'IA, dont la réponse aux questions, le tutorat, la notation et le soutien émotionnel. Ce que les gens jugeaient acceptable variait selon l'application et selon la personne interrogée. Je me méfierais d'une enquête de campus qui demanderait simplement si les gens soutiennent « l'usage de l'IA en éducation ».

Donnez aux étudiants leur mot à dire sur ce qui est partagé. Dans [[ko-hughes-vsd-student-centered-its-2026|un projet de tutorat d'un collège communautaire]], les étudiants voulaient contrôler ce que leurs enseignants pouvaient voir. Les enseignants voulaient assez d'informations pour aider. Une conception que j'essaierais est un bouton **« Partager cette question avec mon enseignant »**. Montrez aux étudiants exactement ce qui sera envoyé, laissez-les le modifier et dites-leur quand attendre une réponse.

C'est aussi un moyen d'encourager le [[help-seeking|comportement de recherche d'aide]] et de donner aux étudiants une certaine [[agency|maîtrise de leur apprentissage]]. Si je dois me demander si poser une question va baisser ma note, je peux décider de la garder pour moi.

### Que pourrais-je dire à mes étudiants ?

Voici un exemple hypothétique pour un outil d'entraînement facultatif. Vérifiez chaque promesse, y compris les 30 jours, avant de l'adapter à votre cours.

> Vous pouvez vous entraîner autant que vous le souhaitez. Je peux voir quelles questions ont posé le plus de difficultés à la classe. Je ne peux pas voir vos conversations individuelles, sauf si vous choisissez de m'en envoyer une partie. Vos tentatives d'entraînement et vos demandes d'indices ne comptent pas dans votre note.
>
> L'entreprise qui exploite le tuteur conserve les conversations pendant 30 jours pour résoudre les problèmes techniques. Son personnel d'assistance peut les voir. Veuillez ne pas indiquer de noms ni de détails personnels. Vous pouvez utiliser à la place les exercices d'entraînement et les explications de réponses du cours, sans effet sur votre note.
>
> Si vous souhaitez de l'aide, pensez qu'une donnée est erronée ou voulez en savoir plus sur ce qui est conservé, envoyez-moi un message privé dans le cours.

Si vous ne pouvez pas compléter une partie de cette explication, vous venez d'identifier une question à poser avant d'assigner l'outil.

## Que demanderais-je aux personnes qui développent ou achètent le logiciel ?

Je leur demanderais de **suivre la question d'un étudiant fictif depuis sa saisie jusqu'à sa suppression**. Utilisez un compte de test. Ouvrez la vue étudiant, la vue enseignant et la vue administrateur. Découvrez ensuite ce que l'entreprise et les autres entreprises auxquelles elle fait appel peuvent voir.

[[tettegah-beets-responsible-ai-2026|Le cadre BEETS proposé par Tettegah]] relie le [[bias-mitigation|biais]], l'[[equity-in-ai-education|équité]], la [[ethics|responsabilité éthique]], la [[trust|confiance des étudiants]] et la sécurité. Voici comment je l'appliquerais à un tuteur IA qui signale les étudiants qui demandent de l'aide de façon répétée.

| Enjeu | Ce que je demanderais |
| --- | --- |
| Biais | Le fait de poser la même question dans une seconde langue, d'utiliser la dictée ou de mettre plus longtemps à taper modifie-t-il le signalement ? Testez-le. |
| Équité | Qui obtient un tuteur en conséquence ? Qui est orienté vers des travaux plus faciles ? Que devient un étudiant en difficulté qui ne se connecte jamais ? |
| Éthique | Nous avons encouragé les étudiants à demander de l'aide. Avons-nous aussi décidé de laisser un comité d'admission voir à quelle fréquence ils l'ont demandé ? Qui pourrait autoriser ce changement ? |
| Confiance | Les étudiants peuvent-ils savoir pourquoi ils ont été signalés, contester et voir ce qui a été fait ? Poseraient-ils la question suivante ? |
| Sécurité | Un enseignant d'une autre section, un ancien employé ou une personne disposant d'un lien transféré peut-il voir le dossier ? Que deviennent les copies téléchargées ? |

**Si vous enseignez ou concevez des cours**, faites l'activité en tant qu'étudiant. Désactivez la surveillance inutile. Assurez-vous que refuser une fonctionnalité facultative laisse aux étudiants un moyen comparable de participer, avec les mêmes crédits, échéances et accès à l'aide. Préservez les aménagements individuels.

**Si vous développez des logiciels éducatifs**, séparez les informations nécessaires pour donner un indice maintenant de ce qui est conservé sur une personne. Lorsque c'est possible, traitez l'information sur l'appareil de l'étudiant et supprimez-la après usage. Vérifiez les journaux, les traceurs tiers et les exports pour y chercher des copies. Laissez la surveillance facultative désactivée par défaut. Permettez aux utilisateurs de consulter ce que le système a inféré et de demander une correction. Testez ce qui se passe après une correction. La mise à jour automatique du lendemain remet-elle l'étiquette erronée ?

**Si vous administrez un programme ou achetez un logiciel**, précisez dans le contrat qui peut utiliser chaque type de données, à quelle fin et pendant combien de temps. Excluez la publicité et la réutilisation non autorisée pour l'entraînement de modèles ou la recherche. Incluez les sous-traitants, la notification des incidents, les sauvegardes, les exports et la suppression à la fin du contrat. Demandez à quelqu'un de faire la démonstration de la suppression. Prévoyez le temps du personnel pour examiner les alertes et répondre aux étudiants.

**Si vous examinez une alerte**, regardez le travail sous-jacent avant de lire la recommandation de l'IA, lorsque c'est possible. L'[[human-in-the-loop-ai|examen humain]] ne sert pas à grand-chose si l'évaluateur dispose de cinq secondes, d'une icône rouge et d'aucune autorité pour contester.

### Qu'en est-il des lois et des politiques institutionnelles ?

Vérifiez les [[regulation|règles qui s'appliquent là où vous enseignez]] avec le personnel chargé de la vie privée, de l'[[accessibility|accessibilité numérique]] et des questions juridiques de votre établissement. Demandez quels dossiers doivent être conservés, quels usages sont permis et quand les étudiants ou les [[parents-and-families|familles]] doivent être informés ou sollicités pour donner leur accord. Séparez les dossiers obligatoires de la surveillance facultative. Si vous travaillez avec des enfants, expliquez-leur la pratique dans des termes qu'ils comprennent, même lorsque c'est un adulte qui prend la décision.

Aux États-Unis, commencez par les ressources du ministère de l'Éducation sur la [confidentialité des étudiants et les technologies éducatives](https://studentprivacy.ed.gov/privacy-and-education-technology) relatives au FERPA, ainsi que par les [orientations de la Federal Trade Commission sur la confidentialité en ligne des enfants et les écoles au titre du COPPA](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions). Dans l'Union européenne, [l'article 5, paragraphe 1, point f) du règlement sur l'IA](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5) interdit d'utiliser l'IA pour inférer des émotions à partir de données biométriques dans les établissements d'enseignement, avec des exceptions limitées pour des raisons médicales ou de sécurité.

Votre établissement peut aussi décider d'exclure une pratique dans sa [[educational-policy-ai|politique d'IA]] même lorsqu'elle est légalement autorisée.

## Une dernière question

Supposez que le nombre d'étudiants demandant de l'aide à votre tuteur IA diminue de moitié la semaine après que vous leur avez dit que vous pouvez lire leurs conversations.

Vos étudiants sont-ils soudainement devenus meilleurs dans la matière ?

Si vous évaluez un nouveau système, demandez aussi aux étudiants en privé ce qu'ils ont *cessé* de faire. Incluez les étudiants qui ont arrêté de l'utiliser. Convenez à l'avance de qui peut agir sur les réponses. Si la surveillance dissuade les étudiants de s'entraîner, de poser des questions ou d'admettre qu'ils sont confus, désactivez-la pendant que vous enquêtez.

Incluez les étudiants dans les décisions sur [[governance|ce qui arrive à leurs données]]. Comme pour vos heures de permanence, un bon point de départ est de [[pedagogical-safety|faire en sorte qu'il soit sûr de poser une question]].

## Où aller ensuite

- [[ai-bias-fairness-education|Comment reconnaître et traiter les biais de l'IA en éducation ?]]
- [[ai-anxiety-wellbeing|Comment l'IA affecte-t-elle l'anxiété et le bien-être des étudiants ?]]
- [[should-we-use-ai-detectors|Devrait-on utiliser des détecteurs d'IA ?]]
- [[adopting-ai-options-and-issues|Que faut-il envisager lorsqu'on adopte des outils d'IA ?]]
- [[institutional-ai-policy|Comment rédiger et mettre en œuvre une politique d'IA institutionnelle ?]]
- [[checking-whether-educational-ai-works|Comment savoir si une IA éducative fonctionne ?]]
- [[equity-ethics-pedagogical-safety-research|Comment les chercheurs doivent-ils intégrer l'équité, l'accessibilité, la confidentialité, l'éthique et la sécurité pédagogique ?]]
