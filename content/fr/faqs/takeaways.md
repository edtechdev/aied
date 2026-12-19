---
title: "Quels sont les principaux enseignements de la recherche sur l'IA en éducation, et que devrions-nous faire différemment ?"
created: "2026-12-11T20:33:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: faq
weight: 110
connected_faqs: [top-10-findings-ai-education-instructors, addressing-common-misconceptions-ai-education, does-ai-help-students-learn, study-with-ai, redesign-assessment-ai-era, what-not-to-do-ai-education]
connected_concepts: [learning-gains, cognitive-offloading, metacognition, assessment-validity, transfer-of-learning, limitations-in-aied-research]
foundations: [ai-education, ai-literacy, cognitive-offloading, teacher-role]
pedagogy: [metacognition, self-regulated-learning, help-seeking]
assessment: [assessment-validity, academic-integrity, self-report-measures]
methods: [ai-ed-evaluation]
ethics: [trust-calibration, privacy]
audience: [learners, instructors, parents and families, instructional designers, faculty developers, educational technology developers, administrators, policymakers, researchers]
contributors: [editor]
confidence: high
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: drafting
    date: "2026-12-11"
    agent: "Codex"
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
source_updated: "2026-12-18T09:45:11-05:00"
translation_of: faqs/takeaways
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

## Si vous n'avez qu'une minute

L'enseignement le plus important de la [[ai-education|recherche sur l'IA en éducation]] est probablement que **l'IA peut vous aider à mieux réussir un travail tout en vous rendant moins capable de faire seul un travail similaire.**

Elle peut aussi vous aider à apprendre à faire des choses que vous ne saviez pas faire auparavant.

Par exemple, imaginez que vous donniez à près de 1 000 élèves du [[secondary-education|secondaire]] quelques problèmes de mathématiques à travailler. Certains élèves pouvaient utiliser leurs manuels et leurs notes, d'autres pouvaient aussi utiliser un [[conversational-ai|agent conversationnel]] d'IA généraliste, et un troisième groupe avait accès à un [[intelligent-tutoring|tuteur IA]] conçu avec l'aide de leurs enseignants.

**Quel groupe vous attendriez-vous à voir le mieux réussir un examen ultérieur, alors qu'aucun élève ne pourrait utiliser l'IA ?**

Voici ce que [[generative-ai-guardrails-harm-learning|Bastani et ses collègues (2025)]] ont trouvé.

| Élèves ayant utilisé… | Performance aux problèmes d'entraînement | Performance à un examen ultérieur sans IA |
| --- | --- | --- |
| Aucune IA | Groupe de comparaison | Groupe de comparaison |
| Un agent conversationnel d'IA généraliste | 48% plus élevés | 17% plus faibles |
| Un tuteur IA conçu pour soutenir l'apprentissage | 127% plus élevés | Pas de différence significative |

Les deux outils d'IA reposaient sur le même modèle sous-jacent (GPT-4). Les enseignants ont contribué à concevoir l'un d'eux pour fournir des indices, anticiper les erreurs courantes et guider les élèves dans les problèmes. L'autre était semblable à ce que les élèves pourraient rencontrer avec un agent conversationnel généraliste. Les pourcentages sont des différences relatives par rapport au groupe qui s'est entraîné sans IA.

Remarquez au passage que même les élèves qui ont obtenu des résultats **127% meilleurs** à leurs problèmes d'entraînement n'ont pas significativement mieux réussi l'examen.

Dans une autre [[kestin-ai-tutoring-outperforms-active-learning-rct-2025|expérience menée auprès d'étudiants de licence en physique]], en revanche, les étudiants qui utilisaient un tuteur IA spécialement conçu ont obtenu plus du double des [[learning-gains|gains d'apprentissage]] médians des étudiants d'une classe en [[active-learning|apprentissage actif]], et en moins de temps. Cela concernait deux leçons particulières, l'apprentissage étant mesuré peu après.

Alors, l'IA aide-t-elle ou nuit-elle à l'apprentissage ?

Après tout, le fait que quelqu'un vous aide à faire vos devoirs aide-t-il ou nuit-il à votre apprentissage ?

Cela dépend probablement beaucoup de ce que vous et cette autre personne faites.

S'il fallait réduire les implications de milliers d'articles de recherche à quelques recommandations, ce serait les suivantes.

- **Faites attention à ce que la personne qui utilise l'IA apprend à faire.** Réussir une activité éducative et apprendre de cette activité sont deux choses différentes.
- **Utilisez l'IA pour créer des occasions supplémentaires de vous entraîner, d'obtenir de la [[feedback|rétroaction]], d'explorer des idées et d'appliquer ce que vous apprenez.** Méfiez-vous particulièrement de son usage pour supprimer ces occasions.
- **Ne partez pas du principe que vous reconnaîtrez quand l'IA se trompe, ni quand vous devenez excessivement dépendant d'elle.** Nous ne sommes particulièrement doués ni pour l'un ni pour l'autre (voir le [[automation-bias|biais d'automatisation]] et la [[metacognition|métacognition]]).
- **Réexaminez certaines de nos pratiques éducatives existantes.** L'IA met au jour des problèmes dans la manière dont nous avons traditionnellement enseigné, évalué, motivé et soutenu les étudiants.
- **Apprenez-en davantage sur la façon dont les gens apprennent.** Comprendre l'apprentissage, la motivation, le comportement humain et l'enseignement efficace vous servira probablement plus longtemps que de savoir utiliser tel ou tel outil d'IA.

## Qui êtes-vous ?

- [Je suis étudiant](#si-vous-êtes-étudiant) · [Fiche pour les étudiants](#fiche-pour-les-étudiants-qui-utilisent-lia-pour-étudier)
- [Je suis enseignant ou formateur](#si-vous-êtes-enseignant-ou-formateur) · [Fiche pour les enseignants](#fiche-pour-les-enseignants-qui-aident-les-étudiants-à-apprendre-avec-lia)
- [Je suis parent ou proche aidant](#si-vous-êtes-parent-ou-proche-aidant) · [Fiche pour les familles](#fiche-pour-les-parents-et-proches-aidants-qui-aident-leurs-enfants-à-apprendre-avec-lia)
- [Je suis concepteur de dispositifs de formation](#si-vous-concevez-des-dispositifs-de-formation) · [Fiche pour la conception](#fiche-pour-les-concepteurs-de-dispositifs-de-formation-qui-décident-de-ce-que-lia-doit-faire)
- [J'assure le développement professionnel des enseignants](#si-vous-assurez-le-développement-professionnel-des-enseignants) · [Fiche pour le développement professionnel](#fiche-pour-les-responsables-du-développement-professionnel-qui-aident-les-enseignants-à-prendre-des-décisions-sur-lia)
- [Je développe des logiciels éducatifs ou des outils d'IA](#si-vous-développez-des-logiciels-éducatifs-ou-des-outils-dia) · [Fiche pour les développeurs](#fiche-pour-les-développeurs-de-logiciels-éducatifs-qui-conçoivent-des-outils-dia)
- [Je suis administrateur ou décideur politique](#si-vous-êtes-administrateur-ou-décideur-politique-en-éducation) · [Fiche pour les administrateurs](#fiche-pour-les-administrateurs-et-décideurs-politiques-qui-prennent-des-décisions-sur-lia)
- [Je mène des recherches en éducation](#si-vous-menez-des-recherches-en-éducation) · [Fiche pour les chercheurs](#fiche-pour-les-chercheurs-qui-étudient-si-lia-améliore-lapprentissage)

Si vous n'avez que quelques minutes, essayez la fiche correspondant à votre rôle. Chacune présente un résultat de recherche, quelques pratiques à réexaminer et des suggestions immédiatement utilisables. La discussion plus longue suit chaque fiche.

## Si vous êtes étudiant

### Fiche pour les étudiants qui utilisent l'IA pour étudier

**La version courte.** Vous pouvez passer une heure à étudier avec l'IA, comprendre tout ce qu'elle vous dit et pourtant obtenir une mauvaise note à l'examen. Combien de cette heure avez-vous consacré à essayer de vous souvenir, d'expliquer ou d'utiliser quelque chose par vous-même ? Pour changer, demandez à l'IA de vous poser quelques-unes des questions.

Dans [[kreijkes-llm-note-taking-reading-comprehension-2026|une expérience menée dans sept établissements du secondaire]], les élèves préféraient généralement utiliser un agent conversationnel que prendre des notes. Trois jours plus tard, les élèves obtenaient de meilleurs résultats sur les trois mesures de l'apprentissage après avoir pris des notes qu'après avoir utilisé seul l'agent conversationnel.

**Comment j'utiliserais l'IA pour étudier**

- **Avant de demander une explication, essayez d'en donner une.** Fermez le livre. Notez ce dont vous vous souvenez. Dessinez un schéma. Commencez le problème. Vous avez alors une bien meilleure idée de ce qu'il convient de demander.
- **Si vous êtes perdu, demandez de l'aide.** Demandez qu'on vous montre un exemple résolu d'un problème *similaire*. Cachez l'étape suivante et voyez si vous pouvez deviner quoi faire et pourquoi.
- **Demandez à l'IA de vous interroger.** « Pose-moi une question à la fois. Fais-moi utiliser ce que j'ai appris dans une situation nouvelle. Attends ma réponse. Demande-moi pourquoi une autre réponse pourrait sembler correcte. »
- **Ne laissez pas l'IA avoir le dernier mot.** Quand elle est d'accord avec vous, vérifiez dans vos supports de cours la partie dont vous êtes le moins sûr. Si vous ne parvenez pas à trancher un désaccord, montrez les deux explications à votre enseignant ou à un tuteur.
- **Renseignez-vous sur ce qui est autorisé pour chaque travail.** Si vous êtes en retard, demandez à votre enseignant ce qu'il faut traiter en priorité. Laisser l'IA terminer le travail de cette semaine à votre place risque de rendre le travail de la semaine prochaine considérablement plus difficile.

**Avant votre prochain examen**, prédisez combien de questions sur dix vous réussirez. Faites-les dans des conditions d'examen. Quelques jours plus tard, essayez d'autres questions sur ce que vous avez raté. Quelles habitudes de travail méritent d'être conservées ?

### Combien apprenez-vous réellement ?

Pensez au dernier travail que vous avez réalisé avec l'aide de l'IA.

- Si vous deviez réaliser demain un travail similaire sans IA, comment pensez-vous que vous vous en sortiriez ?
- Pourriez-vous expliquer vos réponses à quelqu'un d'autre ? Pourriez-vous expliquer pourquoi certaines réponses alternatives seraient incorrectes ?
- Si l'IA vous avait donné une réponse incorrecte, quelle est la probabilité que vous l'ayez remarqué ?
- Vous est-il déjà arrivé de bien réussir des devoirs puis d'être surpris de vos mauvais résultats à un examen portant sur la même matière ?

Avant de lire la suite, vous pourriez réellement essayer de répondre à l'une des questions de ce travail sans regarder vos réponses précédentes.

Comment vous en êtes-vous sorti ?

### « Mais j'ai compris tout ce que l'IA m'a expliqué. »

C'est probablement vrai. Malheureusement, comprendre quelque chose pendant qu'on vous l'explique ne signifie pas nécessairement que vous saurez le rappeler ou l'appliquer plus tard.

Avez-vous déjà regardé quelqu'un jouer d'un instrument de musique, pratiquer un sport, dessiner ou résoudre un problème de mathématiques en trouvant cela relativement facile, jusqu'à ce que vous essayiez vous-même ?

Quelque chose de similaire se produit lorsque vous étudiez. Relire vos notes, regarder des vidéos et lire des explications générées par l'IA peuvent tous vous donner une *impression de savoir* trompeuse.

Les psychologues l'étudient dans le cadre de la [[metacognition|métacognition]] (notre capacité à surveiller et à réguler notre propre pensée et notre propre apprentissage).

Dans une [[kreijkes-llm-note-taking-reading-comprehension-2026|étude menée auprès d'élèves de sept établissements du secondaire]], les élèves ont appris des événements historiques en prenant des notes, en interagissant avec un agent conversationnel d'IA, ou les deux.

Les élèves ont trouvé l'usage de l'agent conversationnel plus facile, plus agréable et plus utile que la prise de notes.

Trois jours plus tard, les élèves ont obtenu de meilleurs résultats après avoir pris des notes qu'après avoir utilisé seul l'agent conversationnel, et ce sur **les trois mesures de l'apprentissage**, y compris la [[reading-education|compréhension en lecture]].

Malheureusement, la quantité d'apprentissage que vous *sentez* n'est pas nécessairement une bonne indication de ce que vous apprenez réellement.

### « Pourquoi devrais-je apprendre cela si l'IA peut le faire à ma place ? »

C'est en fait une bonne question, et une question à laquelle vos enseignants devraient être préparés à répondre.

Certaines choses, à l'avenir, ne mériteront probablement plus que vous passiez autant de temps à apprendre à les faire.

Cependant, imaginez que vous engagiez quelqu'un pour préparer votre déclaration de revenus, concevoir un pont, diagnostiquer une maladie ou développer un logiciel pour votre entreprise.

Seriez-vous à l'aise d'engager quelqu'un qui saurait demander à l'IA de faire ces choses mais serait incapable de vous dire si les résultats sont corrects ?

L'une des difficultés à devenir [[reducing-over-reliance|excessivement dépendant de l'IA]] lorsqu'on apprend quelque chose pour la première fois, c'est que vous risquez de sauter précisément certaines des expériences qui finiraient par vous permettre d'utiliser efficacement l'IA et d'en reconnaître les erreurs.

Plus vous en savez sur un sujet, plus l'IA peut potentiellement vous être utile.

### Quelques suggestions pour étudier avec l'IA

**1. Essayez d'abord de répondre vous-même à la question.**

Même si vous êtes assez certain de vous tromper.

Essayer de répondre à une question peut vous aider à identifier des lacunes dans votre compréhension et vous donner un point précis à rechercher lorsque vous recevez de la rétroaction.

Si vous n'avez aucune idée de par où commencer, demandez un [[worked-examples|exemple résolu]] montrant comment résoudre un problème similaire.

**2. Demandez à l'IA de vous interroger plutôt que de simplement vous expliquer les choses.**

L'une des stratégies d'étude les plus efficaces est la [[retrieval-spacing-interleaving|pratique de récupération]] (se tester soi-même).

Par exemple, vous pourriez essayer l'invite suivante avec du contenu que vous êtes autorisé à partager.

> Je prépare un examen d'introduction à la psychologie. Pose-moi une question à la fois en te fondant sur ces objectifs d'apprentissage. Inclus des situations où je dois appliquer ce que j'ai appris. Attends ma réponse avant de me donner de la rétroaction. Si je me trompe, aide-moi à comprendre pourquoi. Demande-moi de temps en temps une autre question sur un point que j'ai raté plus tôt.

Vous trouverez probablement cela plus difficile que de faire générer un guide d'étude par l'IA.

C'est en partie la raison pour laquelle il faut le faire.

**3. Utilisez l'IA pour comprendre pourquoi vous vous trompez.**

> Voici comment j'ai tenté de résoudre ce problème. À quel moment ai-je commencé à me tromper ? Ne résous pas encore le reste du problème à ma place.

**4. Étalez votre travail sur plusieurs jours.**

Demandez à l'IA de vous aider à planifier plusieurs séances d'étude plus courtes. Revenez de temps en temps sur la matière du début du semestre pour la travailler.

Pouvoir répondre à une question cinq minutes après avoir étudié quelque chose est un exploit bien plus facile que de pouvoir y répondre deux semaines plus tard.

**5. Demandez un second avis (surtout quand l'IA est d'accord avec vous).**

Les outils d'IA donnent parfois raison aux utilisateurs même lorsque ceux-ci se trompent (voir la [[ai-sycophancy|flatterie de l'IA]]).

Vérifiez les informations importantes dans votre manuel, vos supports de cours, les sources originales, auprès de vos enseignants, de vos tuteurs, etc.

**6. Renseignez-vous sur les usages de l'IA autorisés pour chaque travail.**

Ce qui est encouragé dans un cours peut être considéré comme de la tricherie dans un autre. Même au sein d'un même cours, l'usage approprié de l'IA peut varier d'un travail à l'autre.

Et si vous utilisez l'IA parce que vous êtes débordé, perdu, en retard dans votre travail ou inquiet d'échouer, envisagez de dire à votre enseignant que vous rencontrez des difficultés. Vous disposez peut-être de bien plus d'options pour [[help-seeking|obtenir de l'aide]] que vous ne le pensez.

### Quelque chose à essayer cette semaine

Avant votre prochain examen, prédisez la note que vous obtiendrez. Puis faites un examen blanc sans regarder vos notes et sans l'aide de l'IA.

Comparez votre note prédite et votre note réelle.

Vous apprendrez peut-être quelque chose de bien plus utile sur la façon de préparer votre examen que ce que vous apprendriez en passant le même temps à relire vos notes.

**Voir aussi**

- [[study-with-ai|Comment utiliser l'IA pour étudier et apprendre efficacement ?]]
- [[prepare-students-ai-careers|Comment préparer les étudiants à une carrière impliquant l'IA ?]]
- [[verify-ai-output|Comment vérifier les informations produites par l'IA ?]]
- [[cognitive-offloading|Décharge cognitive]]
- [[help-seeking|Recherche d'aide]]

## Si vous êtes enseignant ou formateur

### Fiche pour les enseignants qui aident les étudiants à apprendre avec l'IA

**La version courte.** Supposez que vous puissiez empêcher chaque étudiant de votre cours d'utiliser l'IA pour tricher. Se mettraient-ils alors à commencer plus tôt, à lire plus attentivement, à demander de l'aide et à utiliser votre rétroaction ? Intégrez ces occasions à votre cours. Par exemple, permettez aux étudiants d'utiliser votre rétroaction pour améliorer leur note.

Dans une [[generative-ai-guardrails-harm-learning|expérience en mathématiques au lycée]], les élèves disposant d'un agent conversationnel généraliste ont obtenu des résultats **48% meilleurs aux problèmes d'entraînement et 17% moins bons à un examen ultérieur sans IA** que le groupe de comparaison. Les élèves utilisant un tuteur IA conçu avec l'aide de leurs enseignants ne présentaient pas de différence significative à l'examen par rapport au groupe de comparaison.

**Ce que je réexaminerais dans mon propre cours**

- **Qu'est-ce qui rapporte les points ?** Essayez un travail avec l'IA. Qu'est-ce qui pourrait vous valoir la note maximale sans que vous sachiez le faire ? Si les étudiants sont censés évaluer des preuves, accordez des points pour l'explication des raisons pour lesquelles ils ont rejeté une source plausible.
- **Quand les étudiants doivent-ils utiliser l'IA ?** Distinguez ce qu'ils devront faire de façon autonome, ce qu'ils feront avec l'IA et le moment où ils devront la mettre en doute. Donnez des exemples pour chaque travail. « Vous pouvez demander à l'IA des objections à votre argument. Vous décidez laquelle mérite une réponse et vous expliquez pourquoi. »
- **Pourquoi les étudiants confient-ils le travail à l'IA ?** Demandez-leur. S'ils attendent minuit pour commencer, faites ensemble les cinq premières minutes une semaine plus tôt. S'ils ne savent pas comment commencer, accompagnez-les à travers un exemple.
- **À quoi utilisez-vous l'IA ?** Demandez à l'IA de rédiger des exemples contrastés pour la discussion. Vérifiez-les vous-même. Relisez toute rétroaction générée par l'IA avant de la transmettre. N'utilisez pas un [[should-we-use-ai-detectors|score de détecteur]] comme preuve de tricherie.

**Vérifiez une semaine plus tard.** Les étudiants peuvent-ils évaluer une nouvelle source, expliquer un résultat surprenant ou adapter une solution ? Maintenez les aménagements en place. Si l'objectif est de juger des conseils donnés par l'IA, incluez quelques conseils douteux.

### Une petite expérience de pensée

Imaginez un étudiant qui fait ce qui suit.

- Il n'assiste pas à vos cours magistraux et ne regarde pas vos [[video-education|vidéos pédagogiques]].
- Il ne lit pas les lectures assignées.
- Il utilise l'IA pour réaliser la plupart des devoirs, des dissertations et des messages de discussion.
- Il mémorise juste assez d'informations pour réussir les quiz ou examens restants.
- Il termine le semestre avec relativement peu de connaissances ou de compétences supplémentaires.

Quelle note cet étudiant pourrait-il potentiellement obtenir dans votre cours ?

Un A ? Un B ? Un C ?

Imaginez maintenant un autre étudiant qui fait toutes les lectures, assiste aux cours, lutte avec les travaux, commet des erreurs, reçoit de la rétroaction et améliore sensiblement sa compréhension et ses compétences au fil du semestre.

Cet étudiant pourrait-il potentiellement obtenir une note inférieure à celle du premier ?

Si c'est le cas, vous voudrez peut-être réexaminer certains aspects de la conception de votre cours et de vos pratiques de notation.

Remarquez au passage qu'une version de ce problème existait bien avant ChatGPT.

### « Mon plus gros problème avec l'IA, c'est que les étudiants l'utilisent pour tricher. »

C'est certainement une préoccupation légitime.

Cependant, imaginez que quelqu'un invente demain un [[ai-detection|détecteur d'IA]] parfaitement fiable, qui fonctionne avec tous les outils d'IA actuels et futurs.

Quel pourcentage de vos étudiants ferait alors ce qui suit ?

- Lire les lectures assignées ?
- Commencer les travaux plus tôt ?
- Étudier plus efficacement ?
- Chercher de l'aide lorsqu'ils rencontrent des difficultés ?
- Appliquer la rétroaction que vous leur donnez ?
- Se souvenir et se servir de ce qu'ils ont appris six mois après la fin de votre cours ?

Supprimer une façon d'éviter d'apprendre n'amène pas nécessairement les étudiants à s'engager dans les activités qui les aideraient à apprendre.

Et bien sûr, nous ne disposons actuellement de rien qui ressemble à un détecteur d'IA parfaitement fiable. Les détecteurs existants peuvent identifier à tort des textes humains, ne pas identifier des textes générés par l'IA et affecter de manière disproportionnée certains groupes d'étudiants. Je recommanderais de ne pas utiliser les scores des détecteurs pour établir qu'un étudiant a triché.

Voir [[should-we-use-ai-detectors|Devons-nous utiliser des détecteurs d'IA ?]].

### Réexaminez ce que vos travaux évaluent

Supposez que l'un de vos objectifs d'apprentissage soit que les étudiants puissent évaluer la crédibilité d'une information.

Vous demandez aux étudiants de rédiger un travail de recherche intégrant cinq sources scientifiques.

Auparavant, en réalisant ce travail, les étudiants devaient peut-être faire tout ce qui suit.

1. Formuler une question de recherche.
2. Rechercher des informations pertinentes.
3. Lire et comparer plusieurs sources.
4. Évaluer la crédibilité de ces sources.
5. Concilier des résultats contradictoires.
6. Construire et communiquer un argument fondé sur des preuves.

L'IA peut désormais potentiellement accomplir ces six étapes.

Même si le travail obtenu est excellent, que pouvez-vous inférer de la capacité de l'étudiant à faire l'une ou l'autre de ces choses ?

Il s'agit d'une question de [[assessment-validity|validité de l'évaluation]].

Vous pourriez envisager d'intégrer certaines des activités suivantes au travail demandé.

| Au lieu de vous appuyer entièrement sur… | Vous pourriez aussi demander aux étudiants de… |
| --- | --- |
| Une bibliographie | Expliquer pourquoi ils ont retenu une source et rejeté une autre. |
| Une [[meta-analysis-systematic-review|revue de la littérature]] | Concilier deux résultats de recherche apparemment contradictoires. |
| Un problème de mathématiques résolu | Diagnostiquer une erreur dans la solution de quelqu'un d'autre. |
| Un rapport de laboratoire | Expliquer un résultat inattendu et proposer une expérience de suivi. |
| Un programme informatique | Modifier le programme en réponse à une nouvelle exigence. |
| Un message de discussion | Répondre à une objection précise d'un camarade et reconsidérer sa position initiale. |
| Un travail final | Expliquer deux révisions substantielles qu'ils ont faites et pourquoi. |

Bien sûr, l'IA peut aussi potentiellement aider les étudiants à réaliser ces activités supplémentaires.

C'est une raison pour laquelle je ne passerais pas trop de temps à chercher des travaux totalement imperméables à l'IA. Efforcez-vous plutôt de recueillir plusieurs types différents de preuves de l'apprentissage des étudiants, y compris des occasions pour eux de démontrer leur compréhension dans des conditions adaptées à la compétence que vous évaluez.

Pour un [[asynchronous-online-courses-ai|cours en ligne asynchrone]], cela pourrait inclure de brefs entretiens individuels, des explications enregistrées accessibles, des cas interactifs ou des occasions périodiques d'appliquer une matière déjà apprise à des situations inconnues.

Voir [[redesign-assessment-ai-era|Repenser l'évaluation à l'ère de l'IA]].

### Réexaminez pourquoi vos étudiants utilisent l'IA

Si un étudiant utilise l'IA pour faire vos travaux à sa place, qu'est-ce qui cause ce comportement ?

Peut-être que l'étudiant…

- Ne voit guère de lien avec le travail demandé.
- Croit que tout le monde utilise l'IA.
- A attendu la dernière minute.
- Ne croit pas être capable de réussir le travail.
- Occupe deux emplois et s'occupe de membres de sa famille.
- Ne sait pas comment étudier ni par où commencer.
- Se soucie davantage de perdre des points que d'apprendre.
- A découvert qu'il pouvait obtenir une meilleure note en faisant réaliser le travail par l'IA.

La même intervention fonctionnerait-elle aussi bien pour ces huit étudiants ?

Probablement pas.

Plusieurs théories psychologiques bien établies peuvent nous aider à réfléchir à ces questions.

| Théorie ou cadre | Questions que vous pourriez vous poser sur votre cours |
| --- | --- |
| [[self-determination-theory|Théorie de l'autodétermination]] | Les étudiants ont-ils des choix qui ont du sens ? Des occasions de connaître la réussite ? Des liens avec d'autres personnes ? |
| [[theory-of-planned-behavior|Théorie du comportement planifié]] | Que croient les étudiants au sujet de l'usage de l'IA ? Que pensent-ils que font leurs camarades ? Se sentent-ils capables de faire le travail eux-mêmes ? |
| [[self-efficacy|Sentiment d'efficacité personnelle]] | Les étudiants disposent-ils de preuves suffisantes qu'ils peuvent réussir par leurs propres efforts ? |
| [[self-regulated-learning|Apprentissage autorégulé]] | Les étudiants ont-ils appris à planifier, à surveiller leur compréhension, à demander de l'aide et à ajuster leurs stratégies d'apprentissage ? |
| [[belonging|Sentiment d'appartenance]] | Les étudiants se sentent-ils à l'aise d'admettre qu'ils rencontrent des difficultés ? |

Ces théories ouvrent bien plus de possibilités pour traiter le [[ai-misuse-learning-harm|mauvais usage de l'IA]] que l'ajout d'un paragraphe supplémentaire à votre programme.

Par exemple, si la procrastination contribue au mauvais usage de l'IA, vous pourriez demander aux étudiants de réaliser les cinq premières minutes d'un travail important en classe ou dans le cadre d'une activité en ligne antérieure.

Si les étudiants doutent de leur capacité à réussir, donnez-leur des exemples des difficultés et des progrès d'anciens étudiants, des occasions de s'entraîner à faible enjeu et une rétroaction qu'ils peuvent réellement utiliser avant de recevoir une note finale.

### « Mais les étudiants utiliseront l'IA dans leur carrière. Ne devrions-nous pas les laisser l'utiliser dès maintenant ? »

Souvent, oui.

Cependant, considérez la différence entre ce qu'un comptable expérimenté et un étudiant débutant en comptabilité peuvent apprendre en utilisant l'IA pour préparer un état financier.

Le comptable gagne peut-être du temps en réalisant une tâche qu'il a déjà appris à faire. L'étudiant gagne peut-être du temps en évitant l'activité par laquelle il aurait appris à la faire.

Vous pouvez distinguer trois objectifs pédagogiques différents.

- **Apprendre à réaliser une compétence de façon autonome.** Faites pratiquer et démontrer la compétence par les étudiants eux-mêmes, avec un étayage pédagogique approprié.
- **Apprendre à réaliser une compétence avec l'IA.** Apprenez aux étudiants à utiliser efficacement l'IA et à reconnaître et corriger ses erreurs.
- **Apprendre quand et s'il convient d'utiliser l'IA.** Demandez aux étudiants de comparer des solutions de rechange et de justifier leurs décisions.

Les trois pourraient potentiellement être des objectifs d'apprentissage dans un même cours.

### Rendez vos politiques d'usage de l'IA plus précises

Plutôt que de simplement dire aux étudiants que l'IA est autorisée ou interdite, donnez quelques exemples liés au travail concerné.

Par exemple, pour un travail de recherche, vous pourriez donner aux étudiants les consignes suivantes.

- **Encouragé.** Demander à l'IA de suggérer des contre-arguments possibles à votre propre thèse.
- **Autorisé avec déclaration.** Obtenir de la rétroaction sur l'organisation de votre brouillon et expliquer quelles suggestions vous avez intégrées.
- **Non autorisé.** Remettre une analyse de sources générée par l'IA que vous n'avez pas lues.

Expliquez pourquoi vous avez établi ces distinctions, en fonction de ce que les étudiants apprennent à faire. Voir [[course-ai-policy|Élaborer une politique d'usage de l'IA pour un cours]].

### Et si vous utilisiez l'IA vous-même ?

Il existe également des résultats prometteurs à ce sujet.

Dans une [[roy-chatgpt-lesson-preparation-nfer-2024|étude randomisée portant sur 68 établissements du secondaire en Angleterre]], les enseignants de sciences qui utilisaient ChatGPT consacraient environ 56 minutes par semaine à préparer les leçons et les ressources des classes étudiées, contre 82 minutes pour le groupe de comparaison. Des évaluateurs indépendants n'ont pas trouvé de différence significative dans la qualité des supports.

Voici quelques usages de l'IA que vous pourriez essayer.

- Générer des exemples et des contre-exemples d'un concept difficile.
- Repérer les conceptions erronées potentielles ou les aspects déroutants d'un travail.
- Élaborer des problèmes d'entraînement supplémentaires avec rétroaction.
- Créer des cas et des scénarios en lien avec les intérêts et les objectifs de carrière des étudiants.
- Proposer d'autres manières d'expliquer une notion avec laquelle les étudiants ont du mal.
- Repérer d'éventuels problèmes d'alignement entre vos objectifs d'apprentissage, vos activités et vos évaluations.

Je serais beaucoup plus prudent s'il s'agit de confier à l'IA la [[ai-grading-fairness-reliability|notation]], la [[ai-feedback-at-scale|rétroaction à enjeux]] et les décisions concernant des étudiants individuels. Relisez vous-même les contenus générés et protégez la [[privacy|vie privée des étudiants]].

Vous pourriez aussi réfléchir à ce que vous feriez du temps gagné. Par exemple, pourriez-vous consacrer un peu plus de ce temps à interagir avec les étudiants qui, autrement, recevraient relativement peu d'attention individuelle ?

### Quelque chose à essayer avant le prochain semestre

Choisissez un travail important de votre cours. Réalisez-le vous-même avec l'IA, dans des conditions semblables à celles dont disposent vos étudiants.

Posez-vous ensuite les questions suivantes.

1. Que devais-je savoir pour réaliser ce travail ?
2. Sur quoi pouvais-je me permettre de ne rien savoir du tout ?
3. Lesquelles de ces choses veux-je réellement que mes étudiants apprennent ?
4. Quels changements pourrais-je apporter pour donner aux étudiants plus de pratique et obtenir de meilleures preuves de leur apprentissage ?

**Voir aussi**

- [[reducing-over-reliance|Comment empêcher les étudiants de dépendre excessivement de l'IA ?]]
- [[reduce-ai-cheating|Comment réduire la tricherie liée à l'IA ?]]
- [[incorporating-ai-literacy|Comment intégrer la littératie de l'IA dans mes cours ?]]
- [[asynchronous-online-courses-ai|L'IA dans les cours en ligne asynchrones]]
- [[what-not-to-do-ai-education|Que devraient éviter de faire les acteurs de l'éducation avec l'IA ?]]

## Si vous êtes parent ou proche aidant

### Fiche pour les parents et proches aidants qui aident leurs enfants à apprendre avec l'IA

**La version courte.** Vous n'avez pas besoin de connaître la réponse pour être utile. Si vous utilisez l'IA, demandez-lui des façons de découvrir ce que pense votre enfant. Donnez à votre enfant l'occasion de vous apprendre quelque chose.

Pensez à la dernière fois que vous avez aidé votre enfant. Qui a lu les consignes, décidé quoi essayer, remarqué une erreur et trouvé comment la corriger ? Vous ? Votre enfant ? L'agent conversationnel ?

Dans [[paratutor-parent-child-tutoring|une petite étude portant sur 23 familles travaillant des problèmes de mathématiques]], les enfants de 10 à 12 ans restaient plus impliqués dans le raisonnement lorsque l'IA aidait les parents à les guider que lorsque les familles utilisaient un agent conversationnel généraliste. Les chercheurs ont étudié les conversations. Ils n'ont pas établi combien les enfants se souvenaient par la suite.

- **Demandez : « Montre-moi où tu as bloqué. »** Laissez à votre enfant le temps d'expliquer. Demandez-lui s'il aimerait un indice, un exemple ou quelqu'un pour l'écouter pendant qu'il réfléchit.
- **Ne prenez pas le relais quand vous êtes pressé.** Cela vaut aussi pour le fait de demander à l'IA de réécrire l'histoire de votre enfant ou de terminer les derniers problèmes. Si cela se répète, dites à l'enseignant combien de temps le travail prend.
- **Utilisez l'IA ensemble quand c'est pertinent.** Choisissez un sujet qui intrigue votre enfant. Demandez à l'IA une prédiction que vous pourrez tester ensemble. « Lequel de ces objets va flotter ? » Vérifiez ses suggestions ensemble. Demandez : « Comment pourrions-nous savoir si c'est vrai ? »
- **Ne partez pas du principe que les mêmes règles s'appliquent partout.** Vérifiez avec l'enseignant ce qui est autorisé. Choisissez des outils adaptés à l'âge de l'enfant et gardez les noms, les notes et les informations familiales privées hors des échanges.

**Qu'est-ce que vous valorisez ?** Si la première chose que nous demandons chaque jour est « As-tu terminé ? », nous ne devrions pas être trop surpris que terminer devienne l'objectif. Essayez de temps en temps : « Que peux-tu m'apprendre à faire maintenant que tu ne savais pas faire la semaine dernière ? »

### Quand faut-il s'inquiéter ?

Supposez que votre enfant passait auparavant une heure à faire ses devoirs de mathématiques, se retrouvait souvent bloqué et vous demandait parfois de l'aide.

Aujourd'hui, il termine ses devoirs en 15 minutes, obtient presque tout juste et demande rarement de l'aide.

Considéreriez-vous cela comme une bonne nouvelle ?

Cela pourrait certainement l'être. Il a peut-être développé une bien meilleure compréhension de la matière.

Cela pourrait aussi signifier que quelqu'un ou quelque chose d'autre fait de plus en plus le travail à sa place.

Dans une [[generative-ai-guardrails-harm-learning|vaste expérience menée auprès de lycéens en mathématiques]], les élèves ayant accès à un agent conversationnel d'IA généraliste ont obtenu des résultats 48% meilleurs aux problèmes d'entraînement, mais ensuite 17% moins bons à un examen sans IA que les élèves qui s'étaient entraînés sans lui.

### « Mon enfant ne devrait pas avoir besoin d'aide pour ses devoirs. »

En réalité, apprendre [[help-seeking|comment et quand demander de l'aide]] est une compétence importante en soi.

Considérez les différentes manières dont vous pourriez aider un enfant à apprendre à faire du vélo.

Vous pourriez tenir le vélo pendant qu'il apprend à garder l'équilibre, lui montrer comment utiliser les freins ou l'aider à se relever après une chute.

Vous pourriez aussi l'installer dans une remorque et le promener dans le quartier.

Avec la seconde approche, vous irez probablement bien plus loin.

La même question se pose pour l'aide aux devoirs apportée par les parents, les tuteurs, les frères et sœurs et l'IA.

### Quelques choses que vous pourriez essayer

- Demandez de temps en temps à votre enfant de vous enseigner quelque chose qu'il a appris récemment.
- Demandez-lui ce qu'il a d'abord trouvé difficile et ce qui l'a aidé à comprendre.
- Demandez-lui de vous montrer un exemple de ce que l'IA a produit de faux.
- Encouragez-le à tenter un problème avant de demander de l'aide, lorsque c'est pertinent.
- S'il a du mal, aidez-le à formuler une question précise à poser à son enseignant.
- Demandez à son enseignant quels usages de l'IA sont appropriés pour les activités qu'il réalise.
- Renseignez-vous sur les informations qu'un outil d'IA collecte, les âges auxquels il est destiné et la supervision ou l'autorisation requise.

Vous n'avez pas nécessairement besoin de connaître la réponse vous-même pour être utile.

Par exemple, avec un outil approuvé et adapté à son âge, vous pourriez poser la question suivante.

> Mon enfant a du mal à comprendre pourquoi 1/4 est plus petit que 1/3. Propose une activité que nous pouvons faire ensemble avec des objets que nous avons à la maison. Inclus quelques questions que je peux poser pour découvrir ce qu'il pense.

Vous finirez peut-être par plier deux feuilles de papier identiques, l'une en trois et l'autre en quatre. Demandez à votre enfant de prédire quelle part sera la plus grande avant de superposer l'une et l'autre.

Remarquez au passage que demander à un enfant d'expliquer ce qu'il pense peut être bien plus instructif que de simplement vérifier s'il a trouvé la bonne réponse.

### Et si mon enfant est accusé d'avoir utilisé l'IA pour tricher ?

Demandez quelles preuves existent, ce que disaient les consignes du travail et si votre enfant a la possibilité d'expliquer son travail.

Le [[should-we-use-ai-detectors|score d'un détecteur d'IA]] ne suffit pas à établir qu'un élève a triché.

Et si votre enfant devient excessivement dépendant de l'IA, cherchez à comprendre pourquoi. L'[[anxiety-and-stress|anxiété]], les difficultés avec la matière, le manque de confiance, les pressions de temps et l'incertitude quant aux attentes peuvent nécessiter des formes de soutien différentes.

**Voir aussi**

- [[parents-and-families|Parents et familles]]
- [[ai-guidance-children-under-13|Recommandations sur l'usage de l'IA pour les enfants de moins de 13 ans]]
- [[ai-anxiety-wellbeing|Anxiété liée à l'IA et bien-être]]

## Si vous concevez des dispositifs de formation

### Fiche pour les concepteurs de dispositifs de formation qui décident de ce que l'IA doit faire

**La version courte.** Repérez les verbes de vos objectifs d'apprentissage. Regardez maintenant l'activité. Qui, réellement, a l'occasion de *comparer*, de *diagnostiquer*, d'*interpréter*, de *concevoir* ou de *défendre* quoi que ce soit ? Laissez l'IA écarter les obstacles à la pratique de ces compétences. La pratique, elle, doit rester.

Un étudiant peut avoir une longue conversation avec un tuteur IA tout en apportant très peu de réflexion originale. Compter le nombre d'interactions ne vous dira pas dans quelle mesure l'étudiant était engagé intellectuellement.

Dans [[kestin-ai-tutoring-outperforms-active-learning-rct-2025|deux leçons de physique universitaire]], les étudiants ont obtenu des gains immédiats plus importants avec un tuteur IA spécialement conçu que dans une classe en apprentissage actif. Cela nous apprend quelque chose sur ces leçons. Cela ne nous dit pas ce qui se passera si nous plaçons une fenêtre de discussion à côté d'un texte à lire.

**Quatre décisions de conception à réexaminer**

- **Quelles difficultés devraient disparaître ?** Laissez l'IA aider les étudiants à se repérer dans les supports, à écouter un passage ou à traduire des consignes. Si l'objectif consiste à concilier des récits contradictoires, laissez le désaccord aux étudiants.
- **Qu'apporte l'apprenant ?** Si les étudiants cliquent pour afficher une explication, essayez de leur demander d'écrire d'abord la leur. Demandez ensuite à des binômes de résoudre une divergence entre leurs explications. Voir le [[icap-framework|cadre ICAP]].
- **Qui a besoin de quelle quantité d'aide ?** Donnez un exemple résolu aux débutants. Laissez-leur terminer une partie du suivant. Rendez les indices disponibles sur demande. Retirez progressivement les indices à mesure que les apprenants progressent. Maintenez la disponibilité des sous-titres, des lecteurs d'écran et des autres aménagements.
- **Que se passe-t-il après la rétroaction ?** Donnez aux étudiants l'occasion de réviser, d'expliquer une décision et de réessayer dans une situation différente. Une explication qui apparaît au dernier écran d'une leçon arrive peut-être trop tard pour être très utile.

**Ajoutez deux colonnes à votre storyboard.** « Que fait l'apprenant ? » et « Que fait l'IA ? » Si un verbe de votre objectif n'apparaît que dans la colonne de l'IA, vous avez trouvé un bon point de départ pour reconcevoir.

### Qui fait l'apprentissage ?

Supposez que vous ayez conçu une leçon en ligne dans laquelle les étudiants devaient auparavant faire ce qui suit.

- Lire plusieurs articles.
- Identifier les idées les plus importantes.
- Comparer différentes explications.
- Organiser ces idées dans une carte conceptuelle.
- Expliquer les relations entre les concepts.

Vous décidez de rendre la leçon plus captivante et plus accessible en y intégrant un outil d'IA qui résume les articles, dégage les idées principales, génère une carte conceptuelle et explique les relations entre les concepts.

Les étudiants adorent. Ils réalisent l'activité en deux fois moins de temps.

Qu'est-il advenu des objectifs d'apprentissage ?

Vous venez peut-être de réussir à automatiser la majeure partie de l'activité d'apprentissage.

### « Mais nous réduisons la charge cognitive. »

Réduire la [[cognitive-load-theory|charge cognitive]] peut certainement être utile, en particulier pour les étudiants qui ne connaissent pas un sujet.

Cependant, les implications pédagogiques dépendent beaucoup de la question de savoir *quelles* activités cognitives vous supprimez.

Par exemple, considérez deux usages de l'IA dans un cours d'histoire.

- L'IA aide un étudiant à se repérer dans une collection mal organisée de documents historiques.
- L'IA identifie les perspectives contradictoires de ces documents et élabore une interprétation de leurs divergences.

Si l'objectif d'apprentissage consiste à interpréter des récits historiques contradictoires, la différence entre ces deux usages est assez importante.

Un même résumé généré par l'IA peut être extrêmement utile pour un objectif d'apprentissage et contre-productif pour un autre.

Voir la [[cognitive-offloading|décharge cognitive]] et les [[worked-examples|exemples résolus]].

### Réexaminez ce qui constitue une activité d'apprentissage interactive

Un cadre que je trouve particulièrement utile pour penser les activités pédagogiques enrichies par l'IA est le [[icap-framework|cadre ICAP]] de Michelene Chi.

Considérez quatre manières différentes d'intégrer une explication générée par l'IA dans une leçon.

| Type d'engagement | Exemple |
| --- | --- |
| Passif | Lire une explication générée par l'IA. |
| Actif | Surligner les parties importantes de l'explication. |
| Constructif | Élaborer une explication alternative ou identifier une hypothèse implicite. |
| Interactif | Travailler avec un autre étudiant pour résoudre un désaccord sur l'explication, en s'appuyant sur le raisonnement de l'autre. |

Le simple fait d'interagir avec un agent conversationnel ne constitue pas nécessairement un engagement interactif au sens que ce cadre donne à ce terme. Un étudiant peut avoir une longue conversation avec un outil d'IA tout en apportant très peu de réflexion originale.

### Concevez pour réduire progressivement la dépendance à l'étayage pédagogique

La recherche sur l'[[scaffolding|étayage]], les [[worked-examples|exemples résolus]], l'apprentissage par modelage cognitif et la pratique guidée a une longue histoire, particulièrement pertinente pour concevoir des activités d'apprentissage soutenues par l'IA.

Par exemple, vous pourriez concevoir une séquence dans laquelle les étudiants font ce qui suit.

1. Étudier l'exemple de quelqu'un qui résout un problème et explique ses décisions.
2. Terminer un problème partiellement résolu.
3. Résoudre un problème avec des indices disponibles.
4. Résoudre seul un problème similaire.
5. Appliquer ce qu'ils ont appris dans une situation inconnue.
6. Évaluer une solution générée par l'IA contenant une erreur plausible.

L'IA pourrait être utile pour concevoir et soutenir chacune de ces activités.

La quantité et le type d'aide dont les étudiants ont besoin varient beaucoup selon leurs [[prior-knowledge|connaissances préalables]]. Exiger d'un parfait débutant qu'il lutte indéfiniment avant de recevoir la moindre explication peut être tout aussi contre-productif que de donner immédiatement toutes les réponses.

### Réexaminez ce que vous entendez par accessibilité

L'IA peut apporter une aide très utile pour la transcription, la traduction, les représentations alternatives, l'organisation, la lecture et la communication.

Gardez-vous de supposer qu'un aménagement nuit à l'apprentissage simplement parce qu'il rend une tâche plus facile.

Par exemple, si un étudiant utilise la [[speech-and-voice-technologies|synthèse vocale]] pour accéder à un manuel de [[biology-education|biologie]], et que votre objectif est la compréhension de la respiration cellulaire, quel but pédagogique servirait-il à rendre l'accès au texte plus difficile pour cet étudiant ?

La réponse pourrait être différente dans une activité conçue spécifiquement pour évaluer la fluidité de lecture autonome.

Voir [[ai-disabled-neurodivergent-learners|Comment l'IA peut-elle soutenir les apprenants en situation de handicap et neurodivergents ?]].

### Quelque chose à essayer lors de votre prochain projet de conception

Ajoutez deux colonnes à votre document d'alignement de cours ou à votre storyboard.

| Objectif d'apprentissage | Que fait réellement l'apprenant ? | Que fait l'IA ? |
| --- | --- | --- |
| Évaluer des explications concurrentes | Identifier les hypothèses et peser les preuves | Fournir des explications alternatives à évaluer |
| Diagnostiquer une erreur | Localiser et expliquer l'erreur | Générer des exemples contenant des erreurs courantes |
| Communiquer avec un client | Poser des questions et répondre aux préoccupations | Simuler un client ayant des besoins particuliers |
| Construire un argument | Sélectionner des preuves et défendre une position | Soulever des objections et identifier des faiblesses possibles |

Si la plupart des verbes de vos objectifs d'apprentissage ont migré dans la colonne de l'IA, vous voudrez peut-être revoir votre conception.

**Voir aussi**

- [[designing-ai-into-learning|Intégrer l'IA à l'apprentissage]]
- [[learning-design|Conception pédagogique]]
- [[transfer-of-learning|Transfert des apprentissages]]
- [[universal-design-for-learning|Conception universelle de l'apprentissage]]

## Si vous assurez le développement professionnel des enseignants

### Fiche pour les responsables du développement professionnel qui aident les enseignants à prendre des décisions sur l'IA

**La version courte.** Si des enseignants quittent un atelier plus à l'aise avec l'IA, est-ce nécessairement une bonne nouvelle pour les étudiants ? Demandez aux enseignants d'apporter un élément qu'ils enseignent, de le réviser, de l'essayer et de revenir avec des preuves de ce que leurs étudiants ont appris.

Dans une [[ai-literacy-assessment-misalignment|prépublication portant sur 288 enseignants du primaire et du secondaire]], 43 enseignants évaluaient systématiquement leur littératie de l'IA comme relativement élevée et obtenaient des résultats plus faibles à une évaluation. 59 autres présentaient le schéma inverse. Certains d'entre nous auraient peut-être besoin d'un peu *moins* de confiance dans leur façon d'utiliser l'IA.

**Ce que je changerais au développement professionnel des enseignants**

- **Partez d'un problème que rencontrent les enseignants.** Les étudiants remettent-ils des travaux qu'ils ne savent pas expliquer ? Ignorent-ils la rétroaction ? Attendent-ils trop longtemps avant de demander de l'aide ? Ces problèmes appellent des changements différents dans l'enseignement. Certains n'exigeront pas d'IA.
- **Laissez les gens découvrir ce qu'ils supposent.** Avant de montrer les résultats d'une étude, demandez aux participants de les prédire. Avant de faire la démonstration d'un outil, demandez-leur ce qu'un étudiant pourrait sauter s'il l'utilisait pour l'un de ses travaux.
- **Faites pratiquer la prise de décision aux participants.** Donnez-leur une explication d'IA plausible mais trompeuse, une rétroaction qui passe à côté d'une conception erronée ou une accusation de tricherie contestée. Que feraient-ils ensuite ? Quelle preuve les ferait changer d'avis ?
- **Donnez aux collègues le temps de travailler sur leurs propres cours.** Associez des personnes qui enseignent des compétences semblables. Demandez-leur de réviser un travail, de concevoir une pratique ou de planifier une vérification de la compréhension. Donnez-leur le temps d'essayer les révisions des autres.
- **Assurez un suivi après qu'ils ont donné la leçon.** Demandez aux collègues de comparer quelques échantillons anonymisés de travaux d'étudiants. Qu'ont fait les étudiants différemment ? Qui rencontrait encore des difficultés ? Que changeriez-vous la prochaine fois ?

**Un changement à apporter à votre formulaire d'évaluation.** Demandez : « Qu'est-ce que vos étudiants vont s'entraîner à faire qu'ils ne pratiquaient pas auparavant ? » Fixez une date au calendrier pour découvrir ce qui s'est passé.

### Quelle a été l'efficacité de votre dernier atelier sur l'IA ?

Quel pourcentage des participants a par la suite fait l'une des choses suivantes ?

- Modifier un travail ou une évaluation.
- Changer sa manière de donner de la rétroaction.
- Intégrer une activité de [[ai-literacy|littératie de l'IA]] à un cours.
- Changer sa manière de traiter les soupçons d'inconduite académique.
- Recueillir de meilleures preuves de l'apprentissage des étudiants.

Comment le sauriez-vous ?

Nous faisons parfois, à propos de l'apprentissage des enseignants, les mêmes suppositions que nous encourageons ceux-ci à réexaminer à propos de l'apprentissage des étudiants.

Nous proposons une présentation, faisons la démonstration de quelques outils intéressants, partageons une liste de ressources et demandons aux participants dans quelle mesure ils ont trouvé l'expérience utile.

Puis nous espérons qu'ils appliqueront ce qu'ils ont appris.

### « Les enseignants doivent se sentir plus à l'aise avec l'IA. »

Certains, assurément.

D'autres ont peut-être besoin de se sentir un peu moins à l'aise avec certaines des façons dont ils l'utilisent déjà.

Dans une [[ai-literacy-assessment-misalignment|étude portant sur 288 enseignants]], les chercheurs ont comparé la littératie de l'IA déclarée par les enseignants à leurs résultats à une évaluation de littératie de l'IA.

Parmi les participants, 43 s'évaluaient systématiquement de façon relativement élevée tout en obtenant des résultats plus faibles à l'évaluation. 59 autres présentaient le schéma inverse. Globalement, les relations entre la compétence perçue et la compétence démontrée étaient faibles. Cette étude était disponible sous forme de prépublication et portait sur des enseignants du primaire et du secondaire ; je serais donc prudent quant à la généralisation des chiffres exacts aux enseignants du [[higher-ed|supérieur]].

Accroître la confiance dans l'usage de l'IA et accroître la compétence dans l'usage de l'IA sont deux objectifs de développement professionnel différents.

### Quelques alternatives à l'atelier classique sur les outils d'IA

**1. Demandez aux participants d'essayer de réaliser leurs propres travaux avec l'IA.**

Demandez-leur d'identifier ce que les étudiants pourraient éviter d'apprendre tout en réussissant le travail.

Laissez-leur ensuite le temps de le reconcevoir.

**2. Demandez aux participants d'évaluer quelques exemples réels.**

Voici quelques possibilités, en utilisant au besoin des exemples fictifs ou correctement anonymisés.

- Trois travaux d'étudiants, dont certains rédigés avec l'aide de l'IA.
- Plusieurs questions à choix multiples générées par l'IA et contenant différents types de problèmes.
- Une rétroaction générée par l'IA sur une réponse d'étudiant volontairement défaillante.
- Un cas d'[[academic-integrity|intégrité académique]] étudiant impliquant des preuves ambiguës.
- Un plan de leçon généré par l'IA qui paraît impressionnant mais offre peu d'occasions aux étudiants de s'entraîner.

Demandez aux participants de prendre des décisions individuellement avant d'en discuter avec leurs collègues.

**3. Intégrez la prédiction et la rétroaction à vos ateliers.**

Avant de présenter des résultats de recherche, demandez aux participants de les prédire.

Par exemple, dans une [[generative-ai-guardrails-harm-learning|expérience en mathématiques au lycée]], des élèves se sont entraînés avec un agent conversationnel généraliste, un tuteur IA spécialement conçu ou sans IA. Quel groupe les participants s'attendraient-ils à voir le mieux réussir à un examen sans IA ? Dans quelle mesure sont-ils convaincus de pouvoir identifier un texte généré par l'IA ?

Les gens sont peut-être plus enclins à réexaminer une croyance lorsqu'ils ont d'abord eu l'occasion de reconnaître qu'ils la portent.

Voir le [[refutation-text|texte de réfutation]] et les [[misconceptions|conceptions erronées]].

**4. Développez des communautés d'apprentissage [[discipline-specific-aied|propres à chaque discipline]].**

Un enseignant d'anglais, un formateur en soudage, un formateur en soins infirmiers et un enseignant de calcul différentiel peuvent avoir des préoccupations très différentes au sujet de l'IA.

Donnez aux participants l'occasion de travailler avec leurs collègues sur des problèmes particuliers liés à l'enseignement de leur discipline.

**5. Assurez un suivi après l'atelier.**

Par exemple, vous pourriez organiser un programme en trois séances.

| Séance | Activité |
| --- | --- |
| Avant le semestre | Reconcevoir un travail existant avec des collègues. |
| Pendant le semestre | Examiner les travaux des étudiants, leurs questions et les difficultés imprévues. |
| Après le semestre | Évaluer les résultats, réviser le travail et partager des exemples. |

### Quelque chose à réexaminer

Supposez que tous les outils d'IA que vous avez présentés dans vos ateliers l'an dernier disparaissaient demain.

Quelle part de ce que les participants ont appris leur serait encore utile ?

Les connaissances en [[assessment|conception de l'évaluation]], en [[motivation|motivation des étudiants]], en [[feedback|rétroaction]], en [[learning-theories|sciences de l'apprentissage]], en [[accessibility|accessibilité]], en [[verify-ai-output|vérification]] et en [[ethics|prise de décision éthique]] survivraient probablement à bon nombre de changements technologiques.

J'en ferais des thèmes récurrents tout au long d'un programme de développement professionnel sur l'IA.

**Voir aussi**

- [[faculty-development-ai|Comment concevoir un développement professionnel sur l'IA qui change réellement les pratiques ?]]
- [[faculty-ai-competencies|Compétences des enseignants en matière d'IA]]
- [[educational-development|Développement pédagogique]]

## Si vous développez des logiciels éducatifs ou des outils d'IA

### Fiche pour les développeurs de logiciels éducatifs qui conçoivent des outils d'IA

**La version courte.** Une fonctionnalité peut fonctionner exactement comme prévu et faciliter les façons pour les étudiants d'éviter d'apprendre. Avant de la livrer, demandez-vous ce que les étudiants s'entraîneront *davantage* à faire et ce qu'ils s'entraîneront *moins* à faire.

Remarquez au passage que la personne qui pourrait tirer le meilleur parti de votre fonctionnalité d'IA est peut-être un enseignant ou un tuteur. Dans une [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|étude randomisée sur Tutor CoPilot]], 66% des étudiants dont les tuteurs humains avaient accès à des suggestions d'IA ont réussi une vérification de fin de séance, contre 62% dans le groupe de comparaison. Il n'y avait pas de différence significative aux tests de mathématiques de fin d'année.

**Décisions à réexaminer avant votre prochaine version**

- **Regardez l'action par défaut.** « Améliorer mon texte » remplace-t-il un paragraphe ? Essayez de signaler une phrase ambiguë et de laisser l'auteur la réviser. Si la saisie clavier est l'obstacle, proposez la dictée.
- **Ne partez pas du principe que vous savez pourquoi quelqu'un a fait une erreur.** La personne a peut-être mal compris le concept, les consignes ou l'interface. Posez une question qui permette de distinguer ces possibilités. Laissez les gens corriger les suppositions de l'outil.
- **Donnez aux apprenants le contrôle de l'aide.** Proposez des exemples, des indices, l'annulation et un moyen de recommencer. N'enfermez pas un débutant dans une série interminable de questions. Laissez un étudiant qui dit « Attends, je vois » terminer.
- **Testez ce qui pourrait mal tourner pour différents utilisateurs.** Essayez une réponse correcte avec un raisonnement fautif et une solution valide absente du corrigé. Un étudiant qui utilise un lecteur d'écran peut-il relire et corriger la rétroaction ? Donnez aux étudiants un moyen de joindre une personne. La fonctionnalité peut-elle fonctionner sans stocker leurs conversations ?

**Qu'est-ce qui vous convaincrait que la fonctionnalité a aidé ?** Faites essayer une nouvelle tâche plus tard. Rendez compte séparément de ce que les étudiants savent faire seuls, de ce qu'ils savent faire avec de l'aide et de leur capacité à reconnaître une erreur de l'IA. Un seul score de « maîtrise » peut masquer ces trois distinctions.

### Votre produit passerait-il ce test ?

Supposez que des étudiants utilisent votre application éducative pendant tout un semestre.

Leurs scores dans l'application s'améliorent. Ils réalisent plus d'activités. Ils déclarent la trouver utile. Les enseignants déclarent qu'elle leur fait gagner du temps.

Puis quelqu'un évalue indépendamment la capacité des étudiants à appliquer ce qu'ils ont appris à des problèmes inconnus.

Il n'y a aucune différence entre les étudiants qui ont utilisé votre application et ceux qui ne l'ont pas utilisée.

Considéreriez-vous encore votre produit comme une réussite ?

Peut-être, selon son objectif et son coût. Mais si vous affirmez qu'il améliore l'apprentissage, vous avez un problème.

### « Une fois que l'IA sous-jacente sera suffisamment intelligente, nous aurons un excellent tuteur. »

Imaginez que vous engagiez un tuteur de calcul différentiel capable de faire ce qui suit.

- Résoudre correctement tous les problèmes de votre manuel.
- Générer instantanément une explication de chaque solution.
- Donner aux étudiants des réponses complètes chaque fois qu'ils les demandent.

Ce tuteur découvre rarement ce que pensent les étudiants, ne remarque pas quand ils deviennent de plus en plus dépendants d'une assistance et n'a aucune idée de ce dont ils se souviennent d'une séance à l'autre.

Considéreriez-vous cette personne comme un excellent tuteur ?

Être savant dans une discipline et savoir aider quelqu'un d'autre à l'apprendre sont deux compétences différentes.

Cette distinction a une longue histoire dans la recherche en éducation (voir les [[tpack|connaissances pédagogiques du contenu et le modèle TPACK]]).

### Chaque décision d'interface est potentiellement une décision pédagogique

Considérez quelques-unes des solutions de rechange disponibles lorsqu'un étudiant rencontre un problème difficile.

| Fonctionnalité | Alternative qui mérite d'être étudiée |
| --- | --- |
| Afficher la réponse | Montrer un exemple résolu apparenté |
| Générer une explication | Demander d'abord à l'étudiant ce qu'il pense qu'il se passe |
| Réécrire ma dissertation | Identifier un point qui demande à être clarifié |
| Donne-moi un autre indice | Demander à l'étudiant d'appliquer l'indice précédent |
| Félicitations ! | Expliquer quelle partie du raisonnement a été efficace |
| Continuer vers la leçon suivante | Planifier plus tard une occasion de récupérer et d'appliquer le concept |
| Afficher un score de maîtrise | Montrer ce que l'étudiant sait faire seul et avec de l'aide |

Ce sont des hypothèses de conception qui méritent d'être testées. Certains étudiants auront besoin d'un enseignement plus explicite, et faire de chaque interaction une série interminable de [[socratic-method|questions socratiques]] peut être frustrant et inefficace.

### Envisagez de développer des outils d'IA pour ceux qui aident les étudiants à apprendre

L'un des exemples les plus intéressants est [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Tutor CoPilot]].

Plutôt que de remplacer les tuteurs humains par l'IA, les chercheurs ont développé un outil d'IA qui fournissait des suggestions aux tuteurs humains pendant les séances de tutorat.

Dans une expérience randomisée, les étudiants dont les tuteurs avaient accès à l'outil étaient **4 points de pourcentage plus susceptibles de démontrer la maîtrise** du sujet lors d'un ticket de sortie. Chez les étudiants travaillant avec des tuteurs moins bien évalués, la différence atteignait 9 points de pourcentage.

Cela suggère des alternatives intéressantes au développement d'un énième agent conversationnel généraliste pour étudiants.

Par exemple, et si l'IA aidait un enseignant ou un tuteur à faire l'une des choses suivantes ?

- Identifier la conception erronée sous-jacente d'un étudiant.
- Trouver une question de relance utile.
- Repérer que plusieurs étudiants rencontrent la même difficulté.
- Élaborer une représentation différente d'un concept difficile.
- Remarquer quels étudiants n'ont pas d'occasions de participer.

### Réexaminez ce que signifie la personnalisation

Donner à chaque étudiant une explication légèrement différente de la même matière est une forme de [[personalized-learning|personnalisation]] relativement limitée.

Supposez que deux étudiants répondent incorrectement à la même question de mathématiques.

L'un ne comprend pas les fractions. L'autre comprend parfaitement les fractions mais a mal interprété l'énoncé de la question.

Ils ont probablement besoin d'interventions pédagogiques différentes.

Un [[adaptive-learning|système adaptatif]] réellement utile devrait aider à identifier ces différences, reconnaître l'incertitude de son diagnostic et donner aux étudiants et aux enseignants l'occasion de corriger ses hypothèses.

### Que devriez-vous mesurer ?

En plus de l'[[usability-research|utilisabilité]], de l'engagement, de l'achèvement et de la satisfaction, envisagez de mesurer ce qui suit.

- La performance à des évaluations élaborées indépendamment.
- La rétention plusieurs semaines ou plusieurs mois plus tard.
- Le [[transfer-of-learning|transfert]] à des problèmes et des situations inconnus.
- L'évolution de la quantité d'aide dont les étudiants ont besoin.
- La capacité des étudiants à reconnaître leurs propres erreurs.
- Les différences de résultats entre étudiants ayant des niveaux différents de connaissances préalables, de maîtrise de la langue et de besoins d'[[accessibility|accessibilité]].
- Le travail supplémentaire que le système crée pour les enseignants.
- Ce qui se passe lorsque le système fournit des conseils incorrects ou inappropriés.

Et donnez aux enseignants et aux étudiants un contrôle réel sur le fonctionnement du système et sur ce qu'il advient de leurs données.

**Voir aussi**

- [[designing-educational-ai-software|Bonnes pratiques pour concevoir des logiciels éducatifs d'IA]]
- [[developing-ai-tutor|Développer un tuteur IA]]
- [[what-personalized-learning-means|Que signifie l'apprentissage personnalisé ?]]
- [[checking-whether-educational-ai-works|Vérifier si l'IA éducative fonctionne]]
- [[pedagogical-safety|Sécurité pédagogique]]

## Si vous êtes administrateur ou décideur politique en éducation

### Fiche pour les administrateurs et décideurs politiques qui prennent des décisions sur l'IA

**La version courte.** Si tout le monde dans votre établissement utilisait l'IA deux fois plus souvent l'an prochain, considéreriez-vous cela comme une réussite ? Décidez quel résultat étudiant vous voulez améliorer. Essayez un petit projet pilote et comparez-le avec l'aide que les étudiants reçoivent déjà.

**Si les étudiants ne reçoivent pas d'aide, cherchez pourquoi.** Un agent conversationnel disponible à minuit pourrait aider un étudiant qui travaille le soir. Il fera peut-être très peu pour quelqu'un qui ne se rend pas compte qu'il prend du retard.

**Avant d'adopter, d'imposer ou de renouveler un outil**

- **Comparez les façons de résoudre le même problème.** Que permettrait d'acheter la même somme en heures de tutorat, en accompagnement académique, en supports accessibles ou en temps d'enseignement pour améliorer les cours ? Tenez compte de la formation, du soutien technique et du temps consacré à corriger des erreurs.
- **Demandez ce qui s'est amélioré et pour qui.** Demandez une comparaison avec ce que font les étudiants actuellement. Regardez l'apprentissage ultérieur, l'achèvement des études et l'accès à l'aide. Cherchez qui a cessé d'utiliser le service et pourquoi.
- **Mettez votre politique à l'épreuve de décisions réelles.** Demandez séparément aux étudiants, aux enseignants et aux conseillers si traduire des consignes, réviser un brouillon et générer une solution sont autorisés. Si leurs réponses diffèrent, donnez des exemples et précisez qui décide.
- **Donnez aux étudiants un moyen de contester les erreurs.** Dans une [[ai-scoring-language-bias-physics|étude portant sur 116 explications de physique]], les 11 approches automatisées avaient tendance à sous-estimer la compréhension lorsque les étudiants s'exprimaient moins clairement. Vérifiez les erreurs entre les groupes. Désignez une personne capable de renverser une décision à temps pour qu'elle compte.
- **Protégez l'accès et la vie privée.** Cherchez ce qui est enregistré, qui peut le voir et ce qui se passe lorsque des étudiants ne peuvent pas payer, ne peuvent pas utiliser l'interface ou refusent de fournir des informations personnelles. Proposez un autre moyen d'obtenir la même aide sans pénalité ni attente plus longue.

**Convenez d'une raison de changer de cap avant de commencer.** Par exemple : « Si nous obtenons des réponses plus rapides mais que moins d'étudiants voient leur problème résolu avant l'échéance, nous rétablirons le personnel en soirée. » Donnez aux étudiants une voix dans cette décision.

### Supposez que vous disposiez de \$100,000 supplémentaires pour améliorer la réussite des étudiants.

Dans quoi investiriez-vous parmi les possibilités suivantes ?

- Un assistant IA pour tout le campus.
- Des tuteurs humains supplémentaires.
- Un assistant IA pour les tuteurs existants.
- Un service de détection d'IA.
- Des décharges d'enseignement pour reconcevoir les cours à forte inscription.
- Un accompagnement académique supplémentaire.
- Un programme de développement professionnel des enseignants.
- Une aide financière d'urgence pour les étudiants.

De quelles informations auriez-vous besoin pour prendre cette décision ?

Considérez maintenant comment votre établissement prend actuellement ses décisions d'achat de produits d'IA.

Les alternatives sont-elles comparées entre elles ?

### « Nous avons besoin d'une stratégie en matière d'IA. »

C'est probablement le cas.

Vous voudrez peut-être aussi examiner si vos stratégies existantes pour améliorer l'apprentissage des étudiants, leur rétention, l'accessibilité, la préparation au monde du travail et l'efficacité des enseignants répondent suffisamment aux possibilités et aux problèmes liés à l'IA.

Par exemple, si les étudiants ne profitent pas des services de tutorat existants, mettre un tuteur IA à disposition 24 heures sur 24 peut aider à surmonter les difficultés d'emploi du temps.

Cela aidera probablement bien moins les étudiants qui ne réalisent pas qu'ils sont en difficulté, qui sont gênés de demander de l'aide ou qui ne savent pas formuler une question utile.

Donner accès à une ressource éducative et faire en sorte que les étudiants en profitent sont deux problèmes différents.

Voir la [[help-seeking|recherche d'aide]] et le [[student-support-and-success|soutien et la réussite des étudiants]].

### Réexaminez la manière dont vous élaborez vos politiques d'IA

Voici une manière relativement simple d'évaluer la [[educational-policy-ai|politique d'IA]] de votre établissement.

Présentez les mêmes scénarios à un groupe d'étudiants, d'enseignants, de conseillers et d'administrateurs.

Par exemple, imaginez qu'un étudiant fasse chacune des choses suivantes.

- Utiliser l'IA pour traduire les consignes d'un travail.
- Utiliser l'IA pour générer le plan d'une dissertation.
- Utiliser l'IA pour repérer des fautes de grammaire.
- Utiliser l'IA pour réécrire plusieurs paragraphes.
- Utiliser l'IA pour comprendre pourquoi son programme informatique ne fonctionne pas.
- Utiliser l'IA pour générer des questions d'entraînement à partir de ses notes.
- Utiliser un outil d'accessibilité qui intègre de l'[[generative-ai|IA générative]].

Demandez aux participants d'indiquer si chaque activité est autorisée, interdite, soumise à déclaration ou dépend du travail concerné.

Comparez ensuite leurs réponses.

Si les personnes chargées d'élaborer et d'appliquer la politique ne s'accordent pas sur la manière dont elle s'applique aux situations courantes, vous pourriez réexaminer le caractère raisonnable de l'exigence que les étudiants la comprennent.

### Soyez particulièrement prudent avec les décisions automatisées qui touchent les étudiants

Les outils d'IA peuvent potentiellement aider à noter, à conseiller, à repérer les étudiants en difficulté et à répartir les services de soutien.

Ils peuvent aussi désavantager systématiquement certains groupes d'étudiants.

Par exemple, dans une [[ai-scoring-language-bias-physics|étude portant sur 116 explications écrites de concepts de physique]], les chercheurs ont évalué 11 approches de [[automated-assessment|notation automatisée]] différentes. Toutes avaient tendance à sous-estimer la compréhension conceptuelle dans les explications de moindre qualité linguistique.

Fait intéressant, des problèmes similaires ont aussi été identifiés chez les correcteurs humains.

Un score global d'exactitude ou de concordance peut masquer des différences très lourdes de conséquences sur qui reçoit une évaluation inexacte.

Pour tout usage de l'IA à enjeux, j'aimerais obtenir des réponses à quelques questions.

- Qui est responsable de la révision des décisions ?
- Comment un étudiant peut-il contester une décision ou faire appel ?
- À quelle fréquence le système se trompe-t-il, et avec qui ?
- Quelles informations sont collectées et conservées ?
- Que se passe-t-il si des étudiants ne peuvent pas utiliser le système ou préfèrent ne pas le faire ?
- Que se passe-t-il si le fournisseur modifie ses conditions, ses modèles ou ses tarifs ?

### Quelques questions à poser aux fournisseurs d'IA

1. Qu'ont réellement appris les étudiants grâce à votre produit ?
2. Comment cet apprentissage a-t-il été mesuré ?
3. Que faisaient les étudiants du groupe de comparaison ?
4. Comment les étudiants ont-ils réussi lorsqu'ils n'utilisaient pas votre produit ?
5. De quoi se souvenaient-ils plusieurs semaines ou plusieurs mois plus tard ?
6. Quels étudiants ont le moins bénéficié ?
7. Quelqu'un d'indépendant de votre entreprise a-t-il reproduit ces résultats ?
8. De quel temps d'enseignement, de quelle formation, de quel soutien et de quelle infrastructure supplémentaires aurons-nous besoin ?
9. Obtiendrions-nous des résultats similaires avec quelque chose de bien moins coûteux ?
10. Quelle preuve vous convaincrait que votre produit ne convient pas à notre établissement ?

Cette dernière question pourrait être particulièrement intéressante.

### Un investissement qui vaut la peine, quels que soient les outils d'IA que vous achèterez

Donnez aux enseignants le temps, l'aide et les occasions de travailler avec leurs collègues et des concepteurs pédagogiques pour améliorer leurs cours et leurs évaluations.

Un investissement dans la capacité des enseignants à concevoir des expériences d'apprentissage efficaces, à évaluer des preuves et à exercer leur jugement professionnel continuera peut-être de profiter aux étudiants bien après l'expiration de votre abonnement actuel à l'IA.

**Voir aussi**

- [[institutional-ai-policy|Comment rédiger et mettre en œuvre une politique d'IA institutionnelle ?]]
- [[adopting-ai-options-and-issues|Options et enjeux de l'adoption de l'IA]]
- [[governance|Gouvernance de l'IA]]
- [[equity-in-ai-education|Équité dans l'éducation à l'IA]]
- [[should-we-use-ai-detectors|Devons-nous utiliser des détecteurs d'IA ?]]

## Si vous menez des recherches en éducation

### Fiche pour les chercheurs qui étudient si l'IA améliore l'apprentissage

**La version courte.** Les étudiants pourraient-ils remettre de meilleurs travaux, obtenir de meilleures notes et déclarer avoir davantage appris, tout en apprenant moins ? Incluez une tâche qui montre ce que les étudiants savent faire avec ce qu'ils ont appris une semaine ou un mois plus tard.

Dans une [[generative-ai-guardrails-harm-learning|expérience en mathématiques au lycée]], les élèves utilisant un agent conversationnel généraliste ont mieux réussi pendant l'entraînement et moins bien réussi à un examen sans assistance que les élèves sans IA. Dans [[kestin-ai-tutoring-outperforms-active-learning-rct-2025|deux leçons de physique universitaire]], les étudiants utilisant un tuteur spécialement conçu ont obtenu des gains immédiats plus importants que les étudiants d'une classe en apprentissage actif. Quelle étude nous dit si l'IA fonctionne ?

Aucune des deux ne répond à cette question de manière générale. Ce qui m'intéresserait davantage, c'est *ce que les étudiants et les enseignants ont fait différemment* et la manière dont cela pourrait expliquer les résultats.

**Questions à trancher avant de recueillir des données**

- **Quelle compétence étudiez-vous ?** Distinguez le fait de faire le travail seul, celui de bien le faire avec l'IA et celui de reconnaître quand il faut mettre l'IA en doute. Chacun appelle une évaluation différente.
- **Que comparez-vous ?** Si un seul groupe bénéficie de pratique, d'indices et d'occasions de réviser, vous comparez deux approches pédagogiques. Ajoutez un groupe bénéficiant d'un soutien similaire si vous voulez isoler ce qu'apporte l'IA.
- **Que s'est-il réellement passé ?** Documentez le modèle, les consignes, le matériel et l'implication des enseignants. Examinez comment les étudiants ont demandé de l'aide, utilisé la rétroaction ou écarté des conseils. Deux étudiants ayant accès au même outil peuvent avoir vécu des expériences très différentes.
- **Qu'est-ce qui a duré ?** Incluez une tâche inconnue et une vérification différée. Si l'objectif est la collaboration avec l'IA, incluez des situations où ses suggestions sont plausibles mais fausses.
- **Quelle expérience manque ?** Cherchez des différences selon les connaissances préalables et l'accès. Rendez compte de qui a abandonné et du degré d'incertitude des estimations. Protégez la vie privée lorsque vous rendez compte de petits groupes.

**Avant de soumettre l'article**, remplacez « l'IA a amélioré l'apprentissage » par une phrase qui nomme les apprenants, l'activité, la comparaison, ce qui s'est amélioré, le moment où vous l'avez mesuré et l'aide disponible.

### Que serait-on en droit de conclure de votre étude ?

Supposez que vous constatiez que les étudiants utilisant l'IA font toutes les choses suivantes.

- Terminer un travail plus rapidement.
- Produire des dissertations de meilleure qualité.
- Déclarer une plus grande satisfaction.
- Déclarer avoir davantage appris.
- Obtenir de meilleures notes dans le cours.

Seriez-vous en droit de conclure que l'IA a amélioré l'apprentissage des étudiants ?

Peut-être. Mais vous pourriez aussi obtenir ces cinq résultats dans une situation où les étudiants auraient moins appris.

C'est l'un des problèmes méthodologiques les plus lourds de conséquences de la [[research-methods-aied|recherche sur l'IA en éducation]].

### Réexaminez la variable dépendante

Considérez les distinctions suivantes.

| Si vous vous intéressez à… | Méfiez-vous de vous appuyer exclusivement sur… | Envisagez aussi de mesurer… |
| --- | --- | --- |
| L'apprentissage | La qualité du travail assisté par l'IA | La performance autonome et la rétention différée |
| La [[critical-thinking|pensée critique]] | Une échelle de pensée critique auto-déclarée | L'évaluation d'affirmations et de preuves inconnues |
| La littératie de l'IA | La confiance dans l'usage de l'IA | La détection et la correction d'erreurs plausibles de l'IA |
| La métacognition | L'amélioration perçue | L'exactitude des prédictions sur sa propre performance |
| L'engagement | Les clics, les messages et le temps passé sur la tâche | Les explications, les révisions, les questions et le raisonnement |
| L'[[ai-feedback-quality|efficacité de la rétroaction]] | La qualité de la rétroaction générée | La manière dont les apprenants utilisent la rétroaction et réussissent ensuite |
| La [[creativity]] | La qualité d'un produit généré | La production autonome d'idées et la diversité des solutions ultérieures |
| Le développement professionnel des enseignants | La participation et la satisfaction | Les changements de [[pedagogy|pratiques pédagogiques]] et d'[[student-experience|expérience étudiante]] |
| L'équité | La performance moyenne | Les différences de bénéfices, d'erreurs et d'accès entre les groupes |

Voir les [[self-report-measures|mesures auto-déclarées]] et la [[assessment-validity|validité de l'évaluation]].

### « L'IA améliore-t-elle l'apprentissage ? »

L'usage de livres améliore-t-il l'apprentissage ?

Le travail avec une autre personne améliore-t-il l'apprentissage ?

L'usage d'Internet améliore-t-il l'apprentissage ?

Ce sont toutes des questions potentiellement étudiables, même si vous aurez peut-être du mal à savoir quoi faire des réponses.

Un système d'IA peut faire office de manuel, de corrigé, de tuteur, de patient simulé, de correcteur, de collaborateur, de calculatrice, de moteur de recherche, de coach ou de personne qui fait vos devoirs à votre place.

Parfois au sein d'une même conversation.

Nous avons besoin de bien plus de précision sur ce que les gens font avec l'IA, sur ce qu'ils auraient fait autrement et sur ce qui change en conséquence.

### Accordez plus d'attention à la condition de comparaison

Supposez qu'un tuteur IA offre aux étudiants une pratique individualisée, une rétroaction immédiate, des exemples résolus, des indices et des occasions de corriger leurs erreurs.

Les étudiants du groupe de comparaison écoutent un cours magistral.

Si le groupe IA réussit mieux, quelle part de la différence est attribuable à l'IA ?

Que se passerait-il si vous offriez au groupe de comparaison les mêmes occasions de pratique, la même rétroaction, les mêmes exemples et les mêmes indices au moyen de supports pédagogiques classiques ?

C'est une variante d'un débat vieux de plusieurs décennies dans la recherche sur les technologies éducatives, portant sur la contribution relative des médias et des méthodes pédagogiques.

L'IA complique considérablement ce débat, puisqu'elle peut participer dynamiquement à la méthode pédagogique elle-même et la modifier.

### Envisagez d'autres perspectives théoriques

Une grande partie des discussions sur l'IA repose sur une hypothèse implicite : le savoir serait quelque chose qui peut être transféré d'un système de traitement de l'information à un autre.

Si l'apprentissage consistait principalement à recevoir des informations exactes et correctement mises en forme, le problème éducatif serait bien plus simple qu'il ne l'est.

Plusieurs autres perspectives suggèrent des questions de recherche différentes.

| Perspective théorique | Exemple de question de recherche |
| --- | --- |
| [[constructivist|Constructivisme]] | Comment l'aide de l'IA influence-t-elle la construction et la révision, par les apprenants, de leurs propres explications ? |
| [[sociocultural-learning|Apprentissage socioculturel]] | Comment l'IA modifie-t-elle la participation, l'apprentissage par immersion, le dialogue et les relations au sein d'une communauté d'apprentissage ? |
| [[distributed-cognition|Cognition distribuée]] | Quelles capacités émergent de l'activité combinée des personnes, des systèmes d'IA et d'autres ressources ? |
| [[embodied-learning|Apprentissage incarné]] | Que se passe-t-il lorsque la manipulation physique, la perception, l'expérimentation et l'action sont remplacées par des explications langagières ? |
| [[situated-learning|Apprentissage situé]] | Les apprenants peuvent-ils appliquer ce qu'ils ont appris dans des activités soutenues par l'IA dans les situations où ce savoir est réellement nécessaire ? |
| [[self-determination-theory|Théorie de l'autodétermination]] | Dans quelles conditions l'IA soutient-elle ou mine-t-elle l'[[self-determination-theory|autonomie, la compétence et les relations]] ? |
| [[activity-theory-aied|Théorie de l'activité]] | Comment l'introduction de l'IA modifie-t-elle les objectifs, les rôles, les règles et la division du travail au sein d'une activité éducative ? |

Par exemple, imaginez que vous essayiez d'apprendre à quelqu'un à faire du vélo uniquement par une conversation avec un tuteur IA extrêmement savant.

Considérez maintenant quelle part de notre compréhension de concepts plus abstraits (force, équilibre, accélération, limites, taux de variation, etc.) pourrait aussi impliquer des expériences d'action sur le monde et d'interaction avec lui.

À quoi pourrait ressembler un tuteur IA conçu dans une perspective incarnée ou énactiviste ?

Peut-être passerait-il bien moins de temps à générer des explications et bien plus à amener les étudiants à manipuler des objets, à faire des prédictions, à observer des phénomènes, à tester des idées et à reconsidérer leurs interprétations.

Ce sont des possibilités théoriques et de conception que j'aimerais particulièrement voir étudiées.

### Quelques questions de recherche auxquelles j'aimerais voir davantage d'attention accordée

- Que se passe-t-il lorsque les étudiants ont accès à l'IA tout au long d'un cursus complet ?
- En quoi les étudiants qui développent d'abord une expertise sans IA diffèrent-ils de ceux qui la développent avec une aide extensive de l'IA ?
- Quels types de connaissances et d'expériences sont nécessaires pour reconnaître les erreurs générées par l'IA ?
- Quand la [[cognitive-offloading|décharge cognitive]] libère-t-elle des ressources pour une pensée plus élaborée, et quand nuit-elle au développement de l'expertise ?
- Comment l'IA influence-t-elle la volonté des étudiants de persévérer, de demander de l'aide, de tolérer l'incertitude et de réviser leurs croyances ?
- Comment une interaction intensive avec l'IA influence-t-elle les interactions des étudiants avec leurs enseignants et leurs camarades ?
- L'IA peut-elle aider les enseignants à devenir plus efficaces même lorsqu'elle n'est plus disponible ?
- Quelles interventions relativement peu coûteuses, sans IA, produisent des résultats éducatifs comparables ou meilleurs ?
- Comment concevoir une IA éducative qui aide les gens à devenir progressivement moins dépendants de son assistance ?
- Quelles capacités éducatives deviennent possibles grâce à une [[human-ai-collaboration|collaboration durable entre humains et IA]] qu'aucun des deux ne pourrait accomplir seul ?

Cette dernière question est particulièrement importante. Mesurer la performance autonome est essentiel lorsque nous nous intéressons au développement de capacités autonomes. Cela ne rend pas compte de tout ce que nous pourrions légitimement vouloir que les étudiants apprennent sur le travail avec d'autres personnes et d'autres technologies.

Nous avons besoin de bonnes mesures des deux.

**Voir aussi**

- [[limitations-in-aied-research|Limites de la recherche sur l'IA en éducation]]
- [[research-gaps-aied|Lacunes notables dans la littérature de recherche]]
- [[evaluating-ai-interventions-methods|Évaluer les interventions d'IA]]
- [[reporting-interpreting-aied-research|Bonnes pratiques pour rendre compte et interpréter la recherche sur l'IA en éducation]]
- [[theories-and-frameworks|Théories et cadres]]

## Quelques points à garder en tête sur la recherche en IA en éducation

Disposer de milliers d'articles de recherche sur un sujet ne signifie pas nécessairement que nous avons autant de preuves indépendantes et également fiables à l'appui d'une conclusion particulière.

Certains de ces articles sont des expérimentations, d'autres des enquêtes, d'autres des revues de la littérature, d'autres décrivent le développement de nouvelles technologies, d'autres sont des articles théoriques, et d'autres encore des prépublications qui n'ont pas encore été soumises à l'évaluation par les pairs.

Par ailleurs, une part considérable de la [[history-of-aied|recherche sur l'IA en éducation est antérieure à la sortie de ChatGPT]].

Plusieurs raisons invitent à la prudence dans l'interprétation des résultats individuels.

- De nombreuses études portent sur un nombre relativement faible de participants, dans des cours ou des établissements particuliers.
- Beaucoup mesurent des résultats à relativement court terme.
- Certaines s'appuient fortement sur la perception qu'ont les participants de leur propre apprentissage.
- Certaines comparent des approches pédagogiques très différentes.
- Les outils d'IA peuvent beaucoup changer entre le moment où une étude est menée et celui où elle est publiée.
- Les étudiants qui choisissent d'utiliser une technologie particulière peuvent déjà différer de ceux qui ne l'utilisent pas.
- Une amélioration moyenne peut masquer des différences importantes entre ceux qui en bénéficient et ceux qui rencontrent des difficultés.

Voir [[limitations-in-aied-research|Limites de la recherche sur l'IA en éducation]] pour en savoir plus.

Je serais particulièrement prudent quant à la généralisation à partir d'un titre indiquant que l'IA améliore ou dégrade l'apprentissage d'un certain pourcentage.

Cependant, nous n'avons pas non plus besoin d'attendre dix ans de plus pour prendre des décisions éducatives éclairées.

Nous disposons déjà de décennies de recherche sur l'apprentissage, la mémoire, la motivation, la rétroaction, la pratique, la conception pédagogique, l'interaction humain-machine et le développement de l'expertise, qui peuvent éclairer ces décisions.

L'IA nous offre des manières nouvelles et intéressantes d'appliquer, d'étudier et parfois de réexaminer cette recherche.

## Une dernière réflexion

Imaginez que vous puissiez acquérir tous les produits de l'éducation de quelqu'un d'autre.

Vous pourriez avoir tous ses travaux rendus, ses notes, ses travaux de recherche, ses programmes informatiques, ses [[technical-and-professional-writing|rapports de laboratoire]], ses bonnes réponses aux questions d'examen, etc.

Auriez-vous alors son éducation ?

De toute évidence, il manque des choses assez importantes.

Imaginez maintenant que vous ayez accès à quelqu'un qui pourrait vous fournir des explications supplémentaires chaque fois que vous en auriez besoin, vous aider à travailler ce avec quoi vous avez du mal, remettre en question vos hypothèses, vous faire découvrir d'autres perspectives, simuler des situations que vous pourriez rencontrer dans votre carrière et vous donner de la rétroaction chaque fois que vous tentez quelque chose de nouveau.

Que pourriez-vous apprendre que vous ne pouviez pas apprendre auparavant ?

L'IA rend potentiellement ces deux scénarios accessibles à bien plus de personnes.

**Laquelle de ces expériences nos systèmes éducatifs sont-ils conçus pour encourager, récompenser et rendre possible ?**

## Où aller ensuite

Si vous souhaitez explorer une partie de la recherche qui sous-tend ces recommandations, vous pourriez commencer par les pages suivantes.

- [[top-10-findings-ai-education-instructors|Les 10 principaux résultats de la recherche sur l'IA en éducation]]
- [[addressing-common-misconceptions-ai-education|Les idées fausses courantes sur l'IA en éducation]]
- [[does-ai-help-students-learn|L'IA aide-t-elle les étudiants à apprendre ?]]
- [[what-not-to-do-ai-education|Que devraient éviter de faire les acteurs de l'éducation avec l'IA ?]]
- [[making-ai-better-at-supporting-learning|Comment rendre l'IA meilleure pour soutenir l'apprentissage ?]]
- [[interpreting-and-applying-aied-research|Comment interpréter et appliquer la recherche sur l'IA en éducation]]
