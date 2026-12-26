---
title: "Théories de l'apprentissage"
created: "2026-08-16T03:36:31-04:00"
updated: "2026-12-25T23:03:30-05:00"
type: concept
foundations: [learning-design]
pedagogy: [behaviorism, learning-theories, metacognition, self-regulated-learning]
technology: [generative-ai]
level: [higher ed]
confidence: high
connected_faqs: [research-gaps-aied]
translation_of: concepts/learning-theories
source_updated: "2026-12-21T03:05:21-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-10"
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
connected_concepts: [behaviorism, cognitive-psychology, constructivist, metacognition, distributed-cognition, self-regulated-learning, self-determination-theory, self-efficacy, motivation, sociocultural-learning, scaffolding, transfer-of-learning, learning-gains, desirable-difficulties, active-learning, experiential-learning, collaborative-learning, embodied-learning, cognitive-offloading, learning-design, learning-sciences, philosophy-of-ai-in-education, ai-education, pedagogy, expectancy-value-theory, achievement-goal-theory, cognitive-apprenticeship, prerequisite-skills]
connected_articles: [yan-agentivism-learning-theory-ai-2026, deceptive-overgeneralization-adaptive-learning-2026, airis-hybrid-human-ai-cognition-2026, voicu-ai-interpretive-cognition-ssh-2026, ai-cognitive-partner-co-regulation-learning, ensemble-cognition-philosophy-ai-education, self-directed-growth-generative-ai-learning-analytics, generativism-learning-theory, ai-vocational-education-training-review, genai-educational-outcomes-meta-analysis, elsayed-pedagogical-symbiosis-posthuman-learner, videla-embodied-ai-education-choreography, generative-ai-mediational-agent-sociocultural-2026, kim-ai-productive-failure-adult-2026, puech-pedagogical-steering-llm-productive-failure-2025, lukesova-clue-before-correction-2026, rachatasumrit-example-problem-ratio-2026, saranya-pedagogical-practices-genai-learning-theories-2026]
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **Théories de l'apprentissage** — la famille de cadres qui expliquent comment l'apprentissage se produit, et le concept parapluie des idées théoriques. Dans l'[[ai-education|IA en éducation]], les théories de l'apprentissage façonnent à la fois la conception des systèmes d'IA (la pédagogie qu'ils incarnent) et la manière dont le champ interprète si l'IA « fonctionne » : le même outil peut être un étayage sous l'hypothèse [[constructivist|constructiviste]], un moteur de renforcement sous le [[behaviorism|béhaviorisme]], ou un risque de charge cognitive sous la [[cognitive-load-theory|théorie de la charge cognitive]].

## Questions à examiner

- Pensez à un tuteur IA ou à un système adaptatif que vous avez utilisé ou observé. Quelles hypothèses faisait-il sur la manière dont les gens apprennent — récompensait-il les bonnes réponses (béhaviorisme), construisait-il la compréhension (constructivisme), ou gérait-il l'effort mental (charge cognitive) ? Ses concepteurs ont-ils jamais énoncé ces hypothèses ?
- Un écart récurrent traverse le champ : le discours professe le constructivisme tandis que les implémentations d'IA adoptent par défaut des mécaniques de forage et de rétroaction. Où avez-vous vu un outil prétendre soutenir l'apprentissage profond alors qu'il ne fait que renforcer des réponses de surface ?
- Le même outil d'IA peut apparaître comme un succès sous une théorie et comme un échec sous une autre — des devoirs notés gonflés se lisent comme de l'apprentissage sous le béhaviorisme mais comme un échec à construire une compréhension durable sous le constructivisme. Quelle grille de lecture est la plus juste pour juger si les étudiants ont réellement appris ?
- Parce que chaque tuteur IA incarne une théorie, que ses concepteurs le disent ou non, la question « est-ce que cela fonctionne ? » est peut-être la mauvaise question. Quelle est la meilleure question à poser à propos d'une IA éducative, étant donné les théories qu'elle pourrait incarner ?
- L'IA générative pousse les éducateurs à envisager de nouvelles théories — comme l'apprentissage comme co-construction itérative entre humains et IA, ou l'IA comme partenaire cognitif tout au long de la vie. L'essor de l'IA exige-t-il véritablement de nouvelles théories de l'apprentissage, ou les théories existantes suffisent-elles encore ?
- La [[educational-measurement|mesure]] des gains d'apprentissage est elle-même « chargée de théorie » : un instrument construit sur une théorie peut ne pas capturer les gains qu'une autre prédit. Comment deux chercheurs engagés dans des théories différentes pourraient-ils regarder les mêmes données et parvenir à des conclusions opposées sur l'efficacité d'un outil d'IA ?

## Introduction

Les théories de l'apprentissage sont le concept parapluie des hypothèses pédagogiques qui sous-tendent l'IA en éducation. Elles se situent au cœur du champ parce que chaque tuteur IA, chaque système adaptatif et chaque outil de rétroaction incarne des hypothèses sur la manière dont les gens apprennent — que les concepteurs les énoncent ou non. Chaque théorie a sa propre littérature, et ensemble elles forment la lentille conceptuelle à travers laquelle la conception et les effets de l'IA sont évalués. Le champ de recherche qui teste ces cadres est distinct : les [[learning-sciences|sciences de l'apprentissage]] étudient l'apprentissage de manière empirique par des expériences, des essais en classe et la [[design-based-research|recherche par la conception]], et traitent une théorie comme quelque chose à confirmer ou à infirmer, alors que la littérature théorique expose les cadres eux-mêmes. L'expression au singulier « science de l'apprentissage » désigne ce fil théorique.

Deux étudiants peuvent tous deux demander une réponse à un tuteur IA. L'un doute de pouvoir résoudre le problème avant de commencer. L'autre veut éviter de paraître mal préparé devant un groupe. La [[expectancy-value-theory|théorie de l'expectation-valeur]] aide à expliquer la première décision. L'[[achievement-goal-theory|théorie des buts d'accomplissement]] met en vue le standard de réussite de l'apprenant.

Ces explications suggèrent des choix pédagogiques différents. Une brève démonstration et une tentative guidée, comme dans l'[[cognitive-apprenticeship|apprentissage cognitif par compagnonnage]], peuvent rendre la première étape plus abordable. Une occasion privée de pratiquer une [[prerequisite-skills|compétence préalable]] peut aussi rendre plus sûr de montrer un travail inachevé.

## Le paysage des théories de l'apprentissage

Plusieurs familles de théories de l'apprentissage reviennent dans la recherche en IA en éducation, chacune avec ses propres concepts :

- **Théories classiques de l'apprentissage.** Le [[behaviorism|béhaviorisme]] (l'apprentissage comme changement comportemental observable par le renforcement et le forage) et le [[constructivist|constructivisme]] (l'apprentissage comme construction active des connaissances) sont les deux pôles qui reviennent le plus souvent dans la recherche sur l'IA. Le champ présente fréquemment un écart « constructivisme de nom, béhaviorisme de fait », où le discours professe la construction tandis que les implémentations d'IA adoptent par défaut des mécaniques de forage et de rétroaction.([[ai-vocational-education-training-review|Deutscher, 2026]]) Le [[cognitive-psychology|cognitivisme]] est le troisième pôle classique — l'apprentissage comme changement des représentations mentales internes — et la théorie la plus responsable des contributions signatures de l'AIED ([[knowledge-tracing|traçage des connaissances]], [[cognitive-diagnosis|diagnostic cognitif]], [[student-modeling|modélisation de l'apprenant]], [[intelligent-tutoring|tutorat intelligent]]).
- **Théories socioculturelles et développementales.** L'[[sociocultural-learning|apprentissage socioculturel]] soutient que l'apprentissage et le développement naissent de la participation sociale et sont médiés par des outils culturels et des pairs plus savants — englobant la [[sociocultural-learning|zone proximale de développement]], le [[scaffolding|étayage]], l'apprentissage en apprentissage, les communautés de pratique et la [[distributed-cognition|cognition distribuée]]. À l'ère de l'IA, l'[[generative-ai|IA générative]] est de plus en plus présentée comme un *agent médiationnel* qui médie à la fois l'activité et génère des contributions contingentes à l'interaction.([[generative-ai-mediational-agent-sociocultural-2026|Warschauer, 2026]])
- **Cognition et architecture cognitive.** La [[cognitive-psychology|psychologie cognitive / cognitivisme]] est le parapluie de cette famille : la théorie de la charge cognitive (comment les limites de la mémoire de travail façonnent l'instruction), la théorie du double processus (traitement intuitif rapide ou délibératif lent), et la [[metacognition|métacognition]] (surveillance et régulation de son propre apprentissage) expliquent les mécanismes *internes* que les outils d'IA engagent ou contournent.
- **Motivation et autodirection.** La [[self-determination-theory|théorie de l'autodétermination]] (autonomie, compétence, relations), l'[[self-efficacy|auto-efficacité]] (confiance en ses propres capacités), l'[[self-regulated-learning|apprentissage autorégulé]] (fixation d'objectifs, surveillance et ajustement), et la [[motivation|motivation]] expliquent pourquoi les [[learners|apprenants]] s'engagent avec l'IA comme ils le font.
- **Contexte et activité d'apprentissage.** L'[[experiential-learning|apprentissage expérientiel]], l'[[active-learning|apprentissage actif]], l'[[project-based-learning|apprentissage par projets]], l'[[collaborative-learning|apprentissage collaboratif]], le [[transfer-of-learning|transfert d'apprentissage]], les [[desirable-difficulties|difficultés souhaitables]] et l'[[embodied-learning|apprentissage incarné]] décrivent les types d'activité et de contexte qui produisent un apprentissage durable.

Une revue systématique de 2026 portant sur 163 études sur l'IA générative cartographie la littérature selon cinq traditions théoriques et constate la dominance des conceptions constructivistes et connectivistes, les conceptions behavioristes de renforcement se limitant largement aux plateformes adaptatives du primaire ([[saranya-pedagogical-practices-genai-learning-theories-2026|Saranya & Saravanan, 2026]]). Ses auteurs ont inféré la théorie de chaque étude à partir de la pratique décrite, parce que les études primaires la nommaient rarement, ce qui est en soi un constat sur la manière dont le champ rapporte la théorie.

L'écart théorique se creuse dès que les [[agentic-ai|agents]] agissent sans qu'on le leur demande. [[raman-agentic-ai-design-logic-evidence-theory-2026|Raman et al. (2026)]] codent 170 articles sur l'IA agentique en éducation et constatent que 153 (90,0 %) ne mobilisent aucune théorie de l'apprentissage, que 6 (3,5 %) en nomment une et que 164 (96,5 %) n'en montrent aucune intégration au-delà d'une mention superficielle. Les cadres centraux sont quasi absents : la [[cognitive-load-theory|charge cognitive]] apparaît dans un article, tandis que la théorie des schémas et la [[sociocultural-learning|théorie socioculturelle]] n'apparaissent dans aucun, alors que toutes trois portent directement sur la manière dont un agent devrait réguler le rythme, structurer et médiatiser l'enseignement. La revue propose l'anticipation de l'étayage, la charge d'autonomie et l'autonomie distribuée comme construits pour étendre les cadres existants aux agents qui prennent l'initiative.

## Théories de l'apprentissage et gains d'apprentissage

Les théories de l'apprentissage sont en fin de compte évaluées par leurs résultats, et les [[learning-gains|gains d'apprentissage]] sont l'endroit où la théorie rencontre les données probantes. Chaque théorie fait une prédiction différente sur ce qui *compte* comme apprentissage et sur la manière de le mesurer : le béhaviorisme prédit des gains de performance observables sur les tâches de forage et de rétroaction ; le constructivisme prédit une compréhension plus profonde qui se transfère à des problèmes nouveaux ; la théorie socioculturelle prédit des gains de participation et de [[problem-solving|résolution de problèmes]] médiée ; et la théorie de la charge cognitive prédit des gains seulement lorsque l'instruction respecte les limites de la mémoire de travail. Les choix de mesure décident donc quelle prédiction théorique une évaluation peut confirmer. À l'ère de l'IA, la divergence marquée entre la performance assistée par l'IA et les [[learning-gains|gains d'apprentissage]] non assistés (voir [[generative-ai-reduced-study-time-math|Rismanchian (2026)]], [[stromberg-generative-ai-learning-penalty-secondary-2026|Strömberg (2026)*]]) peut être lue à travers cette lentille : une lecture béhavioriste voit les devoirs notés gonflés comme un succès, tandis qu'une lecture constructiviste, centrée sur la compréhension durable, voit les mêmes données probantes comme un échec à apprendre.

**Les données regroupées sont positives, et elles mesurent un construit plus étroit que les théories.** Une [[meta-analysis-systematic-review|méta-analyse]] PRISMA de 53 études situe l'assistance par IA générative à g = 0.40 sur la réussite scolaire, 0.72 sur la [[critical-thinking|pensée d'ordre supérieur]], 0,76 sur l'[[writing-education|écriture]] et 0,81 sur la motivation, la rétroaction par IA générative étant le mécanisme le plus fort à g = 1.27 ([[genai-educational-outcomes-meta-analysis|Dong (2026)]]). Ce sont des gains sur les instruments choisis par les études incluses, si bien qu'ils tranchent une lecture béhavioriste ou cognitiviste du « ça marche » et laissent non testée la prédiction constructiviste d'une compréhension durable et transférable. Les sous-groupes par pays divergent aussi, de g = 0.71 pour la Chine au g = 0.01 non significatif de la Turquie, de sorte que l'estimation regroupée est une moyenne à tester localement plutôt qu'une propriété de l'outil.

## Pourquoi les théories de l'apprentissage comptent pour l'IA en éducation

Les théories de l'apprentissage comptent pour trois raisons :

- **Elles prédisent les effets de l'IA.** Qu'un outil d'IA améliore ou nuise à l'apprentissage dépend du mécanisme qu'il active. Un tuteur qui donne les réponses nuit sous une grille constructiviste (il contourne la construction), est neutre sous le béhaviorisme (il renforce), et soulève des préoccupations de charge cognitive (il décharge plutôt qu'il ne construit). Le [[cognitive-offloading|délestage cognitif]] et l'[[cognitive-offloading|hyper-dépendance]] captent le versant risque de cette question.
- **Elles exposent l'écart théorie-pratique.** Les travaux empiriques constatent à maintes reprises que les implémentations d'IA incarnent des théories différentes de celles que le discours revendique — notamment un langage constructiviste associé à des mécaniques béhavioristes de forage.([[ai-vocational-education-training-review|Deutscher, 2026]]) Évaluer l'IA exige donc de se demander *quelle* théorie un système incarne réellement, et pas seulement s'il « fonctionne ».
- **Elles sont activement repensées.** L'IA générative [[prompt-engineering|pousse]] les éducateurs à revisiter la question de savoir si les théories classiques suffisent. Le [[generativism-learning-theory|génératisme]] propose que l'apprentissage à l'ère de l'IA se produise de plus en plus par une co-construction itérative entre apprenants humains et systèmes d'IA, étendant plutôt que remplaçant les quatre théories classiques (béhaviorisme, cognitivisme, constructivisme, connexionnisme).([[generativism-learning-theory|Li and Zheng, 2026]])

## Nouvelles orientations théoriques issues des travaux récents en AIED

Des travaux théoriques récents étendent le fil classique dans plusieurs directions, chacun recentrant la relation humain–IA plutôt que de traiter l'IA comme un outil neutre :

- **Corégulation humain–IA.** Un cadre développemental positionne l'IA non comme un instrument externe mais comme un **partenaire cognitif** de [[regulation|corégulation]] qui corégule la pensée, l'apprentissage et la maîtrise de soi tout au long de la vie.([[ai-cognitive-partner-co-regulation-learning|S, 2026]]) S'appuyant sur les [[executive-function|fonctions exécutives]], la [[metacognition|métacognition]], la cognition distribuée et le développement socioculturel, il assigne à l'IA quatre rôles — étayage, soutien métacognitif, mémoire externe / système de [[cognitive-offloading|délestage cognitif]], et partenaire de décision — le cadre étant le plus pertinent à partir de l'enfance moyenne.
- **Ensemble Cognition.** Un cadre [[philosophy-of-ai-in-education|philosophique]] reconceptualise la pensée comme émergeant d'interactions dynamiques entre agents humains et artificiels plutôt que comme résidant uniquement dans les esprits individuels.([[ensemble-cognition-philosophy-ai-education|Jho, 2026]]) Il remet en cause le « paradigme de la conscience » (les hypothèses d'autonomie, de conscience et de stabilité) et articule cinq caractéristiques — agence distribuée, centralité dynamique, orchestration cognitive, intégération multi-représentationnelle et commutation sensible au contexte — tout en distinguant l'**agence fonctionnelle** de l'IA de la responsabilité morale.
- **Croissance [[self-directed-learning|autodirigée]] / A2PL.** Une extension de l'[[self-directed-learning|apprentissage autodirigé]] intègre l'IA générative aux [[learning-analytics|analytiques de l'apprentissage]] pour cultiver la **croissance autodirigée**, opérationnalisée par le modèle Aspire to Potentials for Learners (A2PL).([[self-directed-growth-generative-ai-learning-analytics|Mao, 2025]]) Elle reconfigure les aspirations de l'apprenant (humaniste), la pensée complexe (constructiviste) et la [[self-assessment|auto-évaluation]] (pragmatique) en une compétence unique, positionnant l'IA générative comme un étayage collaboratif non prescriptif plutôt qu'un fournisseur de contenu.
- **Sur-généralisation trompeuse.** [[deceptive-overgeneralization-adaptive-learning-2026|An, McLaren et Stamper (2026)]] étendent la tradition ACT-R / Knowledge-Learning-Instruction en théorisant quand l'exactitude observée masque une compréhension conditionnelle incomplète : les apprenants compilent une production sur-généralisée qui omet une contrainte d'application tout en performant correctement — un mode d'échec que les systèmes adaptatifs de maîtrise, et même l'instruction traditionnelle, peuvent manquer à moins de tester *quand s'abstenir* d'une action.
- **Théorie KLI exécutable.** [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit, Koedinger et Carvalho (2025)]] ancrent le cadre Knowledge-Learning-Instruction dans un modèle computationnel exécutable (le cadre Apprentice Learner avec un mécanisme de mémoire de type ACT-R) qui reproduit une interaction de croisement dans les données humaines : la pratique pure favorise la mémoire des faits verbatim (en retardant l'oubli) tandis que la pratique intégrant des exemples favorise l'induction de compétences généralisables. Parce que la théorie KLI lie la connaissance constante (faits) aux processus de mémoire et la connaissance variable (compétences) à l'induction, le résultat est une interaction contenu–traitement prédite plutôt qu'une contradiction entre les recommandations sur les tests et sur les exemples travaillés — et le succès du modèle seulement en présence d'un mécanisme de mémoire démontre que la pratique et les exemples jouent des rôles distincts et complémentaires.
- **L'incarnation comme défi ontologique au paradigme de l'IA.** [[videla-embodied-ai-education-choreography|Videla, Penny et Ross (2026)]] soutiennent qu'un fossé ontologique sépare la cognition incarnée et énactive de l'idiome représentationnel qu'incarne l'IA, de sorte que l'IA devrait être décentrée comme centre épistémique plutôt que traitée comme un outil neutre.

## Comment les théories s'articulent

Plutôt que de traiter les théories de l'apprentissage comme une philosophie abstraite, chacune est ancrée dans la recherche en IA en éducation qui l'utilise. Les pages [[constructivist|constructivisme]] et [[behaviorism|béhaviorisme]] documentent comment les conceptions d'IA incarnent (ou trahissent) chaque théorie ; la théorie de la charge cognitive, l'[[self-regulated-learning|apprentissage autorégulé]], la [[metacognition|métacognition]] et le [[transfer-of-learning|transfert d'apprentissage]] relient la théorie à des mécanismes et résultats spécifiques de l'IA. Cela reflète la manière dont d'autres domaines parapluies tels que la [[feedback|rétroaction]] et l'[[assessment|évaluation]] sont traités, comme un système cohérent de concepts en interaction plutôt que des pages isolées. La frontière mérite d'être nommée : les [[learning-environments-as-systems|environnements d'apprentissage comme systèmes]] ne sont pas une théorie de l'apprentissage. Ils ne font aucune affirmation sur ce qui se passe à l'intérieur d'un apprenant ; ils traitent l'environnement comme un système à plusieurs niveaux et demandent comment y placer les interventions et la mesure.

## Théories de l'apprentissage et « éducation à propos de l'IA »

Les théories de l'apprentissage apparaissent aussi comme contenu dans les programmes de [[ai-literacy|littératie en IA]] : les apprenants étudient le béhaviorisme, le cognitivisme, le constructivisme et le connexionnisme pour comprendre les hypothèses [[pedagogy|pédagogiques]] derrière les outils qu'ils utilisent.([[generativism-learning-theory|Li and Zheng, 2026]]) Enseigner ce fil donne aux étudiants (et aux éducateurs) le vocabulaire pour critiquer pourquoi un produit d'IA est construit comme il l'est — et si ses mécaniques servent l'objectif d'apprentissage visé.

- **L'agent médiationnel.** Warschauer, Tate et Ritchie (2026) soutiennent que l'IA générative rompt la distinction socioculturelle entre moyens médiationnels et interaction sociale, proposant l'*agent médiationnel* — un système qui médie à la fois l'action et génère des contributions contingentes et non imputables, occupant un espace hybride entre un outil et un partenaire social. Cela produit cinq habitudes de participation centrées sur l'humain (primauté de la cognition humaine, [[student-engagement|engagement]] intentionnel, agence de supervision, vigilance épistémique, autorégulation réflexive).([[generative-ai-mediational-agent-sociocultural-2026|Warschauer, 2026]])

## Théories proposées pour l'ère de l'IA

Aux côtés des familles classiques, un ensemble de théories porte spécifiquement sur l'apprentissage avec des systèmes d'IA, et ces cadres portent les implications de conception que les théories plus anciennes laissent ouvertes. L'[[yan-agentivism-learning-theory-ai-2026|agentivisme (Yan et Gašević 2026)]] en est un exemple de portée moyenne. Il définit l'apprentissage comme une croissance durable de la capacité humaine plutôt que comme l'accomplissement réussi d'une tâche, et nomme quatre mécanismes : agence déléguée, surveillance et vérification épistémiques, intériorisation reconstructive, et transfert sous soutien réduit. Il énonce aussi six propositions testables, parmi lesquelles que le soutien d'IA préservant la responsabilité de l'apprenant dans le cadrage des problèmes, la fixation des critères et la justification produit un apprentissage plus fort qu'un soutien qui livre les réponses.

La **Symbiose pédagogique** d'[[elsayed-pedagogical-symbiosis-posthuman-learner|Elsayed (2026)]] formule une affirmation ontologique plus forte : l'apprenant est une entité *post-humaine* dont la cognition est hybride plutôt qu'assistée par l'outil, organisée par quatre principes : délestage et augmentation cognitifs, co-construction épistémique, symbiose métacognitive, et formation dynamique de l'identité ; opérationnalisée par une [[rubrics|grille d'évaluation]] de portfolio symbiotique et un [[teacher-role|rôle d'enseignant]] « chorégraphe cognitif » ; elle est explicitement non testée.

## Implications pour la pratique

**Pour les enseignants**

- Choisir la théorie selon ce que vous attendez d'elle : expliquer comment l'apprentissage se produit, décrire l'état de l'apprenant, ou expliquer pourquoi une pratique se diffuse. Appliquer la mauvaise couche mesure la bonne variable contre la mauvaise prédiction.
- Énoncer explicitement l'engagement théorique de la mesure de résultats, puisque des notes de devoirs gonflées se lisent comme un succès sous le béhaviorisme et comme un échec sous le constructivisme à partir de données identiques.
- Quand un cadre ne peut pas prédire de différence entre configurations, il ne peut pas être testé dans votre contexte et ne vous aidera pas à décider.

**Pour les développeurs**

- Publier la théorie que votre système incarne et la prédiction qui la réfuterait ; « fondé sur le constructivisme » sans différence falsifiable est une affirmation sans contenu.

**Pour les chercheurs**

- Concevoir pour l'arbitrage entre théories plutôt que pour l'accumulation de cadres. La maturité se manifeste par des prédictions concurrentes résolues, pas par la croissance du vocabulaire.

## Idées fausses courantes

**« L'une des théories de l'apprentissage est la bonne, donc le choix théorique relève du goût. »** Les théories avancent des affirmations différentes sur ce qui compte comme données probantes, si bien que les mêmes données peuvent soutenir des conclusions opposées. L'instance la plus claire : des notes de devoirs gonflées se lisent comme un **apprentissage sous le béhaviorisme** et comme un **échec à construire une compréhension durable sous le constructivisme**. Le choix théorique détermine donc si une intervention a réussi, ce qui en fait une décision de mesure plutôt qu'une préférence stylistique.

**« Un outil qui soutient l'apprentissage profond ressemblera à de l'apprentissage profond sous n'importe quel cadre. »** Il ressemblera à un succès sous un cadre et à un échec sous un autre, comme ci-dessus. C'est pourquoi les mesures de résultats du champ doivent être justifiées par rapport à une théorie énoncée plutôt qu'empruntées comme si elles étaient neutres.

**« Plus de théories signifie un champ mieux compris. »** L'accumulation sans arbitrage est l'inverse du progrès. Les théories proposées pour l'ère de l'IA se multiplient plus vite qu'elles ne sont testées, et le signe de maturité est la résolution de prédictions concurrentes — ce qui exige des plans d'étude capables de les distinguer, pas des catalogues qui les accommodent.

**« L'éducation à propos de l'IA est la même chose que l'IA en éducation, théoriquement parlant. »** Elles s'appuient sur des fils différents : l'une demande comment les apprenants en viennent à comprendre l'IA comme sujet, l'autre comment l'IA change la façon dont l'apprentissage se produit. Les confondre produit des revues de littérature qui mélangent deux bases de données probantes distinctes et n'en rapportent aucune image cohérente.
