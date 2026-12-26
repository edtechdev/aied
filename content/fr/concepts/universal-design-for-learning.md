---
title: "Conception universelle de l'apprentissage"
created: "2026-08-12T21:20:35-04:00"
updated: "2026-12-25T23:03:30-05:00"
type: concept
foundations: [learning-design]
ethics: [equity-in-ai-education, inclusive-learning]
connected_faqs: [ai-disabled-neurodivergent-learners, ai-inclusive-equitable-teaching]
audience: [learners]
level: [special education]
confidence: high
connected_concepts: [inclusive-learning, accessibility, assistive-technology, equity-in-ai-education, special-education, neurodiversity, learning-design, personalized-learning, culturally-relevant-pedagogy, authentic-assessment, student-experience, generative-ai, pedagogy, bias-mitigation, reducing-ai-misuse, k-12]
connected_articles: [seung-basham-cognitive-offloading-swld-2026, authentic-products-authenticated-processes-2026, tactile-statistical-graphs-accessibility, neurodivergent-computing-students, ai-learning-tools-engineering-education-needs, assistive-tech-neurodivergent-higher-ed-review-2026, faculty-accessible-course-design-ai-2026, alenezi-ai-universal-design-learning-kuwait-2026, mcdonald-inclusive-assessment-genai-2026, bubnys-sustainable-ai-reflective-learning-2026, marino-udl-alignment-intellectual-disability-2026, jamil-inclusia-ai-inclusive-education-2026, pieterson-inclusive-ai-neurodivergent-neurotypical-2026, korakakis-ai-prompt-architect-pro-2026, horowitz-inclusive-critical-ai-literacy-udl-2026, mokhlesse-ai-udl-nexus-teacher-education-2026, makhmudova-dx-inclusive-block-programming-2026, becerra-making-lectures-accessible-abstractive-summarisation-2026, madhav-ram-scaffold-engagement-spectrum-novel-udl-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-10"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-01"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
contributors: [editor]
translation_of: concepts/universal-design-for-learning
source_updated: "2026-12-21T16:31:16-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **Conception universelle de l'apprentissage (Universal Design for Learning, UDL)** — un cadre pédagogique qui conçoit l'enseignement de manière à le rendre accessible et efficace pour la plus large gamme d'[[learners|apprenants]], en intégrant de façon proactive des moyens flexibles d'[[student-engagement|engagement]], de représentation et d'action/expression, plutôt qu'en ajoutant a posteriori des aménagements pour des individus.

## Questions à examiner

- L'affirmation centrale de l'UDL est que la variabilité des apprenants est la norme, et non l'exception — il faut donc concevoir de multiples voies dès le départ plutôt que de réparer un seul parcours pour ceux qui peinent. Avez-vous tendance à concevoir pour un apprenant « moyen » en ajoutant des aménagements plus tard ? Que risque-t-on de perdre dans cette approche par défaut ?
- Pensez à un moment où un format particulier (un texte dense, un cours magistral, une seule façon de montrer son travail) vous a exclu, vous ou une personne à qui vous enseigniez. Lequel des trois principes de l'UDL — engagement, représentation ou action/expression — était en jeu, et à quoi aurait ressemblé une alternative flexible ?
- L'IA générative peut créer des exemples personnalisés, des sous-titres, des résumés et de multiples formats d'évaluation — ce qui semble un cadeau pour l'UDL. Pourtant, l'IA peut aussi porter des biais et réduire l'[[agency|autonomie de l'apprenant]]. Comment un outil conçu pour personnaliser pourrait-il finir par *restreindre* plutôt qu'élargir les parcours d'apprentissage de certains élèves ?
- Une [[misconceptions|idée reçue]] fréquente veut que l'UDL signifie abaisser les exigences ou donner à chacun des résultats différents. Examinez un devoir qui permet aux élèves de rendre un essai, une vidéo, un schéma ou du code pour le même résultat d'apprentissage. S'agit-il d'un nivellement par le bas, ou d'une façon plus juste d'évaluer la même compétence ? Défendez votre point de vue.
- L'UDL transforme « réparer l'apprenant » en « réparer la conception ». Choisissez une expérience d'apprentissage frustrante que vous avez vécue ou conçue. Si l'obstacle était un problème de conception plutôt qu'un problème d'élève, que changeriez-vous à la conception pour l'éliminer pour tout le monde ?
- Une IA qui suppose un seul style de communication ou pénalise l'expression neurodivergente peut exclure des apprenants. Si vous utilisez ou concevez des outils assistés par l'IA, où les styles « par défaut » pourraient-ils exclure discrètement des apprenants — et que faudrait-il pour l'auditer ?

## Introduction

La politique d'IA et les étayages d'IA peuvent être conçus comme un seul système plutôt que comme deux réponses séparées. [[madhav-ram-scaffold-engagement-spectrum-novel-udl-2026|Madhav Ram et coll. (2026)]] ont combiné des entretiens avec trois personnels de soutien et une enquête auprès de 37 étudiants d'une université britannique pour concevoir un AI Engagement Spectrum destiné aux enseignants et un AI Scaffold destiné aux étudiants dyslexiques. Le spectre traduit les résultats visés en autorisations au niveau du devoir sur cinq étapes d'écriture, tandis que l'étayage soutient la lecture, la planification, la rédaction et la révision avec des points de contrôle humains dans la boucle. La conception répond à une adoption inégale des technologies d'assistance et au risque de délestage cognitif. C'est un travail de conception exploratoire, non un essai de résultats.

L'UDL repose sur l'idée que la variabilité des apprenants est la norme, et non l'exception. Plutôt que de concevoir un parcours unique en ajoutant un soutien pour ceux qui peinent, l'UDL conçoit de multiples parcours dès le départ afin que les obstacles soient levés pour tous. C'est une grille de lecture essentielle pour l'[[inclusive-learning|apprentissage inclusif]], l'[[equity-in-ai-education|équité]] et l'[[special-education|éducation spécialisée]].

### Les trois principes

- **Moyens multiples d'engagement** — le « pourquoi » de l'apprentissage : des façons variées de motiver et de soutenir l'intérêt, de le rattacher à des enjeux et d'accompagner l'[[self-regulated-learning|autorégulation]].
- **Moyens multiples de représentation** — le « quoi » de l'apprentissage : présenter l'information dans des formats variés (texte, audio, visuel, interactif) afin que tous les apprenants puissent la percevoir et la comprendre.
- **Moyens multiples d'action et d'expression** — le « comment » de l'apprentissage : offrir des façons variées aux apprenants de montrer ce qu'ils savent (écrire, parler, construire, interpréter).
- **Les trois moyens ne se réalisent pas au même rythme, et le moins réalisé est le plus difficile à juger.** Six évaluateurs ont noté un programme [[higher-ed|postsecondaire]] de deux ans destiné à des étudiants en situation de déficience intellectuelle au regard de 26 indicateurs adaptés des lignes directrices de l'UDL. La représentation atteignait en moyenne 4,50 indicateurs sur 5 pleinement satisfaits (90,0 %), contre 6,50 sur 11 pour l'action et l'expression (59,1 %), où 19,7 % des notations étaient signalées et où l'accord corrigé du hasard tombait à .38 depuis .78 ([[marino-udl-alignment-intellectual-disability-2026|Marino et coll., 2026]]). Les indicateurs les moins bien notés étaient la fixation d'objectifs par l'étudiant, l'autosurveillance des progrès et l'estompage du soutien. Ces notations mesurent l'alignement plutôt que l'effet, et les six évaluateurs étaient des initiés du programme, dont trois coauteurs.

### L'UDL à l'ère de l'IA

L'[[generative-ai|IA générative]] crée de nouvelles opportunités et de nouveaux risques pour l'UDL. L'IA peut personnaliser la représentation et offrir des voies alternatives, au service de l'[[personalized-learning|apprentissage personnalisé]] et de l'accessibilité. Mais elle peut aussi encoder des biais, présupposer des styles de communication dominants et — si elle réduit l'autonomie de l'apprenant — saper le principe d'engagement. La [[research-methods-aied|recherche]] sur l'[[ai-misuse-learning-harm|usage néfaste de l'IA]] et l'équité montre que les outils d'IA doivent être conçus selon des principes inclusifs, sans quoi ils reconduisent les écarts d'[[equity-in-ai-education|équité]]. L'UDL éclaire donc à la fois la manière dont l'IA est déployée et la façon dont la littératie en IA et l'évaluation sont conçues pour être équitables face à la variabilité des apprenants.

**Le rythme est une propriété de l'accessibilité, et non un détail de livraison.** Quatre [[teacher-role|enseignants]] en formation initiale ont placé des agents Gemini sur un [[educational-robotics|robot Raspberry Pi 5]] pour la [[language-learning|pratique de l'anglais]] avec des apprenants lents, et constatent que la cadence décide de la participation avant le contenu : une réponse trop rapide, ou une relance déclenchée immédiatement, met fin à l'échange. Ils mettent aussi en œuvre l'UDL à l'intérieur d'un cadre fourni plutôt qu'en l'inventant, à partir d'une référence de prompt système orientée UDL couvrant un vocabulaire simple, des réponses courtes, la répétition, une [[feedback|rétroaction]] encourageante et des options de voix, ce qui étaye une thèse d'adaptation contextuelle plutôt que de conception indépendante ([[lee-kim-vibe-coding-agents-educational-robot-2026|Lee et Kim, 2026]]).

L'équité par la conception est une manière concrète d'opérationnaliser cette position. Wenzel, Geiger et Liening (2026) fondent leur cadre CAIS-GBL pour les [[conversational-ai|agents conversationnels]] d'IA dans des jeux de [[simulation]] en gestion sur une approche explicite d'**équité par la conception** alignée sur la conception universelle de l'apprentissage, et en dérivent des méta-exigences couvrant l'engagement cognitif, [[motivation|motivationnel]], [[affective-computing|affectif]] et [[sociocultural-learning|socioculturel]]. Leurs principes et fonctionnalités de conception visent à prendre en charge les différences individuelles de forces, de difficultés et d'intérêts — une application concrète des principes de l'UDL à la conception d'un [[game-based-learning|apprentissage par le jeu]] adaptatif et assisté par l'IA.

Les paramètres par défaut peuvent mettre en œuvre la CUA avant qu'un enseignant pense à la demander. Dans un outil sans code pour des enseignants de chimie grecs, [[korakakis-ai-prompt-architect-pro-2026|Korakakis et al. (2026)]] ont présélectionné dans les applications générées le contraste élevé, la navigation au clavier, la compatibilité avec les lecteurs d'écran et les options de contraste WCAG 2.1 AA, de sorte que les enseignants devaient les désélectionner pour omettre l'accès. Les concepteurs rapportent que les enseignants demandaient rarement ces fonctionnalités sans y être incités ; les rendre par défaut a changé qui recevait des matériaux accessibles sans exiger de connaissances spécialisées. Le cas est un compte rendu de conception sans données de résultats, mais il montre comment une posture de CUA peut être intégrée dans une interface de génération d'invites plutôt qu'ajoutée après la construction.
Un outil peut servir les trois principes de la CUA et néanmoins restreindre ce qu'un enseignant décide. [[alenezi-ai-universal-design-learning-kuwait-2026|Alenezi (2026)]] soutient pour cette raison que rattacher un outil à un principe de la CUA est nécessaire mais non suffisant, et propose un audit annuel de déprofessionnalisation ainsi qu'un registre de dépendance aux fournisseurs parmi ses contrôles.

[[makhmudova-dx-inclusive-block-programming-2026|Makhmudova (2026)]] porte cette logique de paramètres par défaut dans le soutien à la dyslexie : DX+ rend la typographie, l'espacement, la couleur et la synthèse vocale synchronisée configurables pour tous les étudiants plutôt que conditionnés à un diagnostic, et associe ces contrôles de présentation à un canevas de programmation par blocs, un transpileur multi-cibles déterministe et un module de tutorat offrant uniquement des indices. Le cadre est conceptuel et non implémenté, mais il rend explicite le choix de conception universelle : les soutiens d'accessibilité appartiennent à l'environnement, pas à un sous-groupe étiqueté.

Le cadre Inclusive Critical AI Literacy traduit l'UDL en cinq domaines de littératie en IA et associe chacun à des résultats d'apprentissage et à des exemples d'engagement, de représentation et d'expression ; c'est une conception conceptuelle informée par une revue de portée, pas encore une intervention testée empiriquement ([[horowitz-inclusive-critical-ai-literacy-udl-2026|Horowitz et Foulkes, 2026]]).

L'IA apparaît aussi dans cette littérature comme un obstacle à l'UDL plutôt que comme un instrument de celui-ci. Dans l'étude [[mixed-methods-research|à méthodes mixtes]] de [[faculty-accessible-course-design-ai-2026|Sidhu, Atif et Newland (2026)]] portant sur 69 professeurs d'une université ontarienne, l'un des quatre thèmes clés est que l'[[generative-ai|IA générative]] inverse les progrès réalisés en matière de conception de cours accessibles ; la citation qui donne son titre à l'article, « AI is reducing options I had used », vient de leurs entretiens, parce que les devoirs fondés sur la prise à domicile et la rédaction étaient précisément ceux qui faisaient le travail d'inclusion que l'IA peut désormais accomplir entièrement. Leurs résultats au niveau des enseignants montrent pourquoi ce revers s'abat sur une base déjà mince : 90 % des répondants estiment créer un environnement d'apprentissage accessible et 87 % disent prendre activement en compte l'accessibilité, mais moins de la moitié (46 %) pensent que l'université offre des ressources suffisantes à cet égard, et environ un cinquième n'avait jamais entendu parler de techniques aussi élémentaires que les PDF lisibles par OCR ou les liens indépendants de la couleur. La demande dépasse l'offre — les inscriptions dans les universités ontariennes ont augmenté de 17 % entre 2013 et 2022, tandis que les inscriptions aux services d'accessibilité progressaient de 126 % — si bien que la thèse de l'étude est que le soutien à l'UDL doit être doté en ressources pour compenser les options d'évaluation que l'IA a supprimées.

Les résumés générés par machine rendent le principe de représentation testable. [[becerra-making-lectures-accessible-abstractive-summarisation-2026|Becerra et coll. (2026)]] ont comparé des résumés par IA et humains de cours enregistrés avec 25 étudiants actuels et anciens : les étudiants jugeaient les résumés par IA plus lisibles et plus utiles, tandis que l'exactitude était plus proche et favorisait légèrement les résumés humains pour les cours de sciences naturelles. Les erreurs de reconnaissance vocale sur les noms propres se propageaient aux résumés, et les mathématiques et certains contenus de sciences humaines montraient des performances plus faibles, si bien que les auteurs recommandent une curation par les éducateurs plutôt que le remplacement des résumés humains.

- **Une conception de plateforme UDL+IA commence par l'accès, et non par l'adaptation.** [[jamil-inclusia-ai-inclusive-education-2026|Jamil et Muallif (2026)]] proposent INCLUSIA.ID pour l'éducation inclusive à Malang City : un diagnostic des besoins de soutien, un contenu [[multimodal|multimodal]] et des modes de réponse flexibles, les enseignants décidant et l'IA ne faisant que conseiller. L'article est une synthèse conceptuelle sans prototype testé.

Un petit test qualitatif d'un outil de rétroaction par IA construit sur un cadre de conception pédagogique inclusive complique la promesse du cadre. Dans l'étude de Pieterson et al. (2026) portant sur 18 étudiants de premier cycle, les étudiants trouvaient intuitive une application de rétroaction par IA sur des présentations, mais les deux groupes souhaitaient des explications plus claires de ce qu'elle détectait, et les étudiants neurodivergents demandaient plus souvent de la chaleur humaine et des options visuelles personnalisables ([[pieterson-inclusive-ai-neurodivergent-neurotypical-2026|Pieterson et al., 2026]]). Les auteurs y voient des signes que les outils d'IA fondés sur l'UDL ont encore besoin de tests participatifs et que la « variabilité des apprenants » peut masquer des différences au sein des populations neurodivergentes.

### Connexions

L'UDL se rattache à l'[[inclusive-learning|apprentissage inclusif]], à l'[[equity-in-ai-education|équité]], à l'[[special-education|éducation spécialisée]], au [[learning-design|design pédagogique]] et à la [[culturally-relevant-pedagogy|pédagogie culturellement pertinente]]. En évaluation, il recoupe l'accent mis par l'[[authentic-assessment|évaluation authentique]] sur l'équité [[bias-mitigation|représentationnelle]] et [[reducing-ai-misuse|la réduction des usages abusifs de l'IA]] comme garde-fou contre les outils qui pénalisent certains styles de communication. Parce que l'UDL est le cadre le plus fréquemment invoqué dans les contextes universitaires liés au handicap (où l'« éducation spécialisée » est un terme du [[k-12|primaire]]), c'est souvent la bonne page à lier pour la recherche sur les apprenants handicapés dans l'enseignement collégial et universitaire.

Mokhlesse et Hafdi Idrissi (2026) ont constaté que les futurs enseignants d'EFL ayant reçu une formation à l'UDL complétée par des outils d'IA produisaient de meilleurs scores de plans de leçon ajustés qu'un groupe témoin et qu'un groupe UDL seul ; la condition groupée comprenait une formation et un soutien supplémentaires, si bien que la contribution propre à l'IA reste incertaine ([[mokhlesse-ai-udl-nexus-teacher-education-2026|Mokhlesse & Hafdi Idrissi, 2026]]).

## Implications pour la pratique

L'UDL transforme « réparer l'apprenant » en « réparer la conception ». Pour les enseignants et les concepteurs qui travaillent avec l'IA, les trois principes se traduisent par des gestes concrets :

**Engagement — offrir de multiples façons de susciter et de soutenir la motivation.**
- Laissez les apprenants choisir leur mode d'engagement : options par problème, par le jeu, par la discussion ou en autonomie.
- Utilisez l'IA pour faire apparaître la pertinence — exemples personnalisés, liens avec le monde réel, choix du sujet — plutôt qu'une tâche générique unique.
- *Exemple :* un cours utilise l'IA pour générer des [[worked-examples|exemples travaillés]] variés rattachés à différents intérêts d'apprenants (gestion, santé, arts), permettant aux élèves de choisir le contexte qui les motive.

**Représentation — présenter l'information dans de multiples formats.**
- Proposez le même contenu en texte, en audio, en vidéo et en version interactive — l'IA peut générer automatiquement des sous-titres, des transcriptions, des résumés et des explications alternatives à différents niveaux de lecture.
- *Exemple :* un enseignant utilise un assistant d'IA pour produire un résumé en langage simple et une version audio d'un texte dense, afin que les apprenants choisissent leur point d'entrée. Associez-le à l'[[accessibility|accessibilité]] (sous-titres, texte alternatif) pour que chaque format soit utilisable.

**Action et expression — laisser les apprenants montrer ce qu'ils savent de façons variées.**
- Offrez un choix de production évaluée (essai, exposé, vidéo, schéma, code) aligné sur le même résultat d'apprentissage.
- *Exemple :* un projet autorise le rendu sous forme de rapport écrit, de vidéo explicative assistée par l'IA ou de démonstration en direct — avec des [[scaffolding|étayages]] d'IA soutenant chaque mode. Dans la conception de l'[[assessment|évaluation]], cela rejoint l'équité représentationnelle de l'[[authentic-assessment|évaluation authentique]].

Le choix n'est inclusif que lorsque les options semblent également crédibles. Les étudiants d'une étude menée dans une faculté des sciences aimaient choisir entre une vidéo et un essai, mais rapportaient que leurs pairs craignaient que l'essai soit moins bien noté ; ce sont des critères partagés et une logique de notation expliquée qui transforment un menu de formats en inclusion plutôt qu'en devinette stratégique ([[mcdonald-inclusive-assessment-genai-2026|McDonald et al., 2026]]).

**Concevoir pour la littératie en IA et l'autonomie.**
- Enseignez aux élèves comment et quand utiliser l'IA, et instaurez des points de contrôle qui maintiennent l'apprenant (et non l'outil) responsable — voir [[ai-literacy|littératie en IA]] et [[reducing-ai-misuse|réduction des usages abusifs de l'IA]].
- *Exemple :* un devoir aligné sur l'UDL laisse les élèves utiliser l'IA pour rédiger mais exige une [[reflection|réflexion]] [[metacognition|métacognitive]] sur leur propre contribution, préservant les principes d'engagement et d'autonomie.

**Utiliser l'IA pour supprimer des obstacles, pas pour en ajouter.**
- Déployez l'IA pour réduire les écarts de performance (par exemple les vidéos segmentées par l'IA avec pauses ont aidé les apprenants TDAH) et pour abaisser le coût des formats accessibles.
- Prémunissez-vous contre une IA qui présuppose un seul style de communication ou pénalise l'expression neurodivergente — reliez cela à l'[[accessibility|accessibilité]], à l'[[equity-in-ai-education|équité]] et à la [[neurodiversity|neurodiversité]].

- **Cibler les obstacles fonctionnels, et non les diagnostics.** [[assistive-tech-neurodivergent-higher-ed-review-2026|Rempel et al. (2026)]] ont constaté que le corpus de 40 études sur les [[assistive-technology|technologies d'assistance]] destinées aux élèves neurodivergents s'organisait autour de l'aménagement et d'outils conditionnés par le diagnostic, et soutiennent que concevoir en fonction des obstacles transversaux que les élèves rencontrent réellement est ce qui rend un outil plausiblement universel.

**L'équivalence sans l'identique.** [[bubnys-sustainable-ai-reflective-learning-2026|Bubnys et al. (2026)]] étendent le menu de l'UDL au travail réflexif assisté par IA : les étudiants devraient disposer de voies comparables — réflexion textuelle ou audio, parcours assisté par IA ou sans IA, soutien humain synchrone, critères transparents qui ne récompensent pas une aisance technique sans rapport avec l'objectif. Surtout, les droits applicables, un choix significatif de l'apprenant et l'accessibilité essentielle sont des prérequis non compensatoires plutôt que des notes qu'une forte performance ailleurs peut contrebalancer. Le principe est « l'équivalence sans l'identique » : différents médias ou niveaux d'automatisation peuvent être utilisés, mais ils doivent offrir des possibilités comparables d'atteindre le même résultat, et l'inclusion doit être conçue plutôt que traitée comme un aménagement apporté après coup.

## Idées fausses courantes

**« Un cours doté de supports accessibles a mis en œuvre la CUA. »** L'accessibilité est l'un des trois principes de la CUA et le plus facile à auditer, si bien qu'elle est souvent le seul à être réalisé. Construire des moyens flexibles d'engagement et d'action et d'expression constitue la plus grande part du cadre, et un cours dont les PDF sont balisés mais dont les évaluations n'admettent qu'un seul format a accompli la fraction mesurable.

**« Les enseignants qui croient être accessibles le sont. »** Croyance et pratique se séparent systématiquement. Les constats au niveau du corps enseignant dans ces études montrent que **90 % des répondants croyaient créer un environnement d'apprentissage accessible et 87 % déclaraient prendre activement en compte l'accessibilité** — des taux d'auto-attestation qui ne peuvent pas tous être exacts au vu de ce que les audits trouvent, et un rappel que la mise en œuvre de la CUA ne peut pas être évaluée par enquête de la manière dont elle l'est habituellement.

**« La CUA signifie concevoir plus soigneusement pour l'étudiant moyen. »** L'affirmation centrale est l'inverse : la variabilité des apprenants est la norme et non l'exception, si bien que la conception offre de multiples parcours dès le départ au lieu de corriger un parcours pour ceux qui échouent. Le rattrapage est ce que la CUA existe pour remplacer, et un parcours unique bien réglé reste un parcours unique.

**« L'IA rend la CUA automatique, puisqu'elle peut générer des formats alternatifs. »** Elle rend le principe de représentation bon marché et laisse l'engagement et l'expression intacts. Convertir du texte en audio traite un des trois moyens ; un cours peut désormais être entièrement multiformat et exiger encore de chaque étudiant qu'il démontre son apprentissage de la même manière unique.
