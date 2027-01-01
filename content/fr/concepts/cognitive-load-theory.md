---
title: "Théorie de la charge cognitive"
created: "2026-12-11T11:40:00-05:00"
updated: "2026-12-25T23:03:30-05:00"
type: concept
foundations: [cognitive-offloading]
pedagogy: [cognitive-load-theory, worked-examples, scaffolding, desirable-difficulties]
technology: [generative-ai, intelligent-tutoring]
audience: [instructors, instructional designers, researchers]
level: [higher ed, secondary]
confidence: high
translation_of: concepts/cognitive-load-theory
source_updated: "2026-12-21T06:13:49-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
connected_concepts: [cognitive-offloading, cognitive-surrender, worked-examples, scaffolding, desirable-difficulties, prior-knowledge, metacognition, self-regulated-learning, distributed-cognition, learning-design]
connected_articles: [wenzel-conversational-ai-feedback-cognitive-load-game-2026, wu-genai-use-patterns-knowledge-organization-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, hahn-ai-worked-examples-physics-undergraduate-2026, genai-cognitive-scaffold-geometric-reasoning-2026, brcic-effortless-trap-productive-struggle-2026, metacognitive-training-optimal-cognitive-offloading-2026, critical-thinking-paradox-genai-learning-2026, sidorkin-extended-executive-cognition-2025, englmeier-ai-scaffolding-self-paced-learning-2025, cognitive-load-genai-reading-rct-2027, ye-ai-verification-burden-academic-exhaustion-2026, pan-flow-experience-programming-llm-agent-2027, xie-lightening-load-effects-agent-generated-2026, lai-genai-programming-outcomes-2027]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **Théorie de la charge cognitive (cognitive load theory)** — une conception de l'enseignement bâtie sur une seule contrainte : la mémoire de travail ne retient que quelques éléments nouveaux à la fois, tandis que la mémoire à long terme retient des schémas qui permettent à un expert de traiter de nombreux éléments comme un seul. Un enseignement qui surcharge la mémoire de travail empêche la construction de schémas qu'il cherche justement à produire. La théorie compte en [[ai-education|éducation à l'IA]] parce qu'elle sépare deux choses qu'un outil peut faire en même temps : retirer le travail qui faisait obstacle, et retirer le travail qui était le but.

> **Une mise en garde sur la base de preuves.** La théorie de la charge cognitive a été critiquée sur des motifs conceptuels et méthodologiques. Ses trois types de charge ne peuvent pas être distingués avant l'enseignement, ce qui permet d'expliquer après coup n'importe quel résultat, et ses hypothèses d'additivité et de mesure ne sont pas étayées. La plupart des études mesurent la charge par une seule auto-évaluation. Les tâches de laboratoire qui sous-tendent la théorie sont brèves, et plusieurs de leurs résultats s'amenuisent ou s'inversent en classe ([Holton, 2009](https://edtechdev.wordpress.com/2009/11/16/cognitive-load-theory-failure/)).

## Questions à examiner

- Quand un outil abaisse la difficulté d'une tâche, quelle part de la difficulté a-t-il retirée — la part qui faisait obstacle, ou la part qui était l'apprentissage ?
- Un exemple travaillé aide un novice et peut nuire à un expert. Qu'est-ce qui, dans votre cours, vous dit lequel des deux est un étudiant donné, à ce moment-là, pour cette tâche ?
- La rétroaction par IA peut élever l'effort sur la matière au lieu de l'abaisser. Votre évaluation le remarquerait-elle, ou seulement la note de satisfaction ?
- Si la charge est portée conjointement par une personne et un outil, que signifie un score de mémoire de travail individuel ?
- Laquelle des mesures de charge de vos enquêtes institutionnelles survivrait à la question « charge de quoi, pour qui » ?

## Introduction

Le compte rendu de Sweller, développé à partir des années 1980, traite l'apprentissage comme la construction de schémas en [[cognitive-psychology|mémoire à long terme]] sous un goulot d'étranglement étroit. La mémoire de travail peut traiter une poignée d'éléments en interaction, et pas davantage, mais un schéma compte pour un élément une fois qu'il existe. Tout ce que la théorie prédit sur l'enseignement découle de cette asymétrie : ce qui submerge un novice est une seule étape pour un expert, et une conception qui ignore la différence peut être à la fois trop difficile et trop facile dans la même salle.

En éducation à l'IA, la théorie remplit deux fonctions. Elle explique pourquoi une assistance peut être réellement utile — un outil peut porter les parties d'un problème qu'un apprenant ne peut pas encore porter, laissant l'attention à la relation enseignée. Elle explique aussi pourquoi une assistance peut être inerte ou nuisible : si l'outil effectue le traitement qui aurait construit le schéma, l'apprenant termine avec un produit et sans structure. La distinction n'est pas rhétorique. Deux études récentes ont mesuré les deux charges séparément dans le même plan et ont trouvé l'outil soulageant l'une tout en modifiant l'autre en sens inverse. Elle n'est pas non plus la même affirmation que le [[cognitive-offloading|délestage]], qui décrit ce qu'un apprenant remet à un outil, ni que la [[cognitive-surrender|capitulation cognitive]], qui demande si l'apprenant conserve le jugement.

## L'architecture que la théorie suppose

Trois engagements font l'essentiel du travail. La mémoire de travail est limitée par le nombre d'éléments nouveaux et en interaction qu'elle peut retenir, et non par le temps passé. La mémoire à long terme est pratiquement illimitée et stocke des schémas qui regroupent ces éléments. L'expertise est donc un changement de ce qui compte comme un élément, ce qui rend les prescriptions pédagogiques conditionnelles aux [[prior-knowledge|connaissances préalables]] plutôt qu'absolues.

La quantité centrale de la théorie est l'*interactivité des éléments* : combien de parties d'une tâche doivent être tenues ensemble pour la comprendre. Une liste de vocabulaire a une faible interactivité parce que les items peuvent être appris un par un. Une équation a une forte interactivité parce que ses termes ne prennent sens qu'ensemble. La difficulté qui vient de l'interactivité ne peut pas être retirée sans retirer le contenu, ce qui explique que la théorie la distingue de la difficulté qui vient de la présentation.

C'est là que se rencontrent les [[worked-examples|exemples travaillés]], l'[[scaffolding|étayage]], les [[desirable-difficulties|difficultés souhaitables]] et la [[retrieval-spacing-interleaving|pratique de récupération]]. Chacun est une réponse différente à la même question : quel traitement la [[learning-design|conception]] doit-elle faire, et lequel l'apprenant doit-il faire ?

## Trois charges, et une révision

La taxonomie familière sépare la charge intrinsèque, fixée par l'interactivité des éléments relativement à l'apprenant ; la charge extrinsèque, imposée par la manière dont la matière est présentée et traitée ; et la charge pertinente, l'effort de construction et d'automatisation des schémas. La règle de conception s'ensuit : réduire l'extrinsèque, gérer l'intrinsèque, protéger la pertinente.

Cette taxonomie a été révisée. Une reformulation de 2019 par Sweller et ses collègues a abandonné la charge pertinente comme source indépendante et l'a traitée comme les ressources de mémoire de travail qu'un apprenant alloue au traitement intrinsèque. De nombreux articles empiriques, dont les deux ci-dessous, rapportent encore trois mesures séparées, et la différence compte à la lecture : une hausse de la « charge pertinente » peut signifier que l'apprenant travaille plus dur sur la matière, et non qu'une troisième sorte de charge est apparue.

La prédiction la plus nette de la théorie est l'effet d'inversion de l'expertise : un guidage qui aide un novice peut gêner quelqu'un qui possède déjà le schéma, parce que le guidage devient redondant et doit néanmoins être traité. C'est une prédiction sur l'enseignement, et non sur les [[learners|apprenants]], et elle est testable avec un outil dans la boucle.

## Ce que l'IA générative fait à chaque charge

[[wu-genai-use-patterns-knowledge-organization-2026|Wu et ses collègues (2026)]] ont interrogé 1,157 étudiants d'[[higher-ed|université]] chinois sur une tâche de cours récente et ont divisé la répartition du travail de deux manières. L'usage substitutif confiait au modèle l'analyse centrale, le raisonnement ou la génération de contenu ; l'usage augmentatif s'appuyait sur les explications, les indices et la rétroaction tandis que l'étudiant poursuivait la tâche. Les deux abaissaient la surcharge perçue (β = −0.159 et −0.252) et la charge extrinsèque (β = −0.223 et −0.227). Au-delà, ils divergeaient nettement.

La substitution prédisait *moins* d'effort consacré à comprendre et à intégrer la matière (β = −0.228) ; l'augmentation en prédisait plus (β = 0.303). Cet effort était le prédicteur le plus fort de l'organisation que les étudiants trouvaient ensuite à leurs connaissances (β = 0.533, avec 38.9% de la variance expliquée), et les voies médiées suivaient la même coupure : −0.121 par l'investissement pour la substitution, contre 0.162 pour l'augmentation. Soulager la charge et faire le travail cognitif sont deux résultats, et un outil peut produire le premier en supprimant le second.

[[wenzel-conversational-ai-feedback-cognitive-load-game-2026|Wenzel, Geiger et Liening (2026)]] ont séparé l'accès de l'usage dans une simulation de gestion de cinq semaines avec 234 étudiants et 1,147 observations hebdomadaires. Le simple fait de fournir une rétroaction par [[conversational-ai|IA conversationnelle]] ne modifiait ni la charge extrinsèque (β = .071, p = .481) ni la charge pertinente (β = .019, p = .807). Les étudiants qui l'utilisaient régulièrement rapportaient une charge pertinente plus élevée que les non-utilisateurs (β = −.468, p < .001) et que les témoins (β = −.253, p = .028), tandis que la charge extrinsèque n'était jamais réduite, ni par l'accès ni par l'usage.

Le schéma interne de cette étude est le plus intéressant théoriquement. La charge intrinsèque entraînait la charge extrinsèque (β = .647), l'[[metacognition|autorégulation métacognitive]] entraînait la charge pertinente (β = .363), et la charge extrinsèque était associée négativement à la charge pertinente (β = −.178), ce que la théorie spécifie. Les deux charges ont aussi décliné sur les cinq semaines (extrinsèque β = −.388), un effet de nouveauté visible sur une mesure cognitive plutôt que sur une mesure d'engagement.

Un humour aligné sur le contenu peut abaisser la charge intrinsèque sans supprimer la tâche. [[xie-lightening-load-effects-agent-generated-2026|Xie, Liu et Hu (2026)]] ont mené une expérience 2 × 2 avec 116 étudiants d'université chinois et un agent pédagogique d'IA générative qui délivrait un humour lié au contenu ou des explications neutres, et des questions ouvertes ou fermées. L'humour réduisait la charge cognitive intrinsèque sans élever la charge extrinsèque ni abaisser la charge pertinente, et améliorait la rétention des connaissances et la motivation intrinsèque ; le format des questions n'avait aucun effet significatif.

## Quand l'aide devient la charge

[[yusuf-genai-expertise-reversal-cognitive-load-2026|Yusuf et ses collègues (2026)]] ont mené quatre expériences de huit semaines avec des étudiants de troisième année en [[cs-education|informatique]] en Arabie saoudite (88, 158, 172 et 165 étudiants), mesurant la charge chaque semaine et testant la performance après le retrait du soutien. La deuxième expérience a produit le croisement que la théorie prédit : un guidage détaillé réduisait la charge extrinsèque et élevait les scores non assistés des apprenants de moindre expertise, mais élevait la charge extrinsèque et abaissait les scores des apprenants de plus haute expertise.

Les autres expériences bornent l'effet. Des tâches plus difficiles élevaient la charge intrinsèque et nuisaient aux novices environ deux fois plus, sans inverser à elles seules la valeur du soutien. Un accès personnalisé au compte aidait les apprenants plus faibles et ne nuisait pas aux plus forts. Un bénéfice décroissant à mesure que l'expertise croît n'est pas la même chose qu'une inversion, et seule la condition de guidage atteignait le second cas.

[[hahn-ai-worked-examples-physics-undergraduate-2026|Hahn et ses collègues (2026)]] ont testé directement la question du mode de mise en œuvre. Quatre-vingt-six [[undergraduate-education|étudiants de premier cycle]] répartis en neuf groupes de travaux dirigés ont traité un problème sur la loi de Gauss avec un exemple travaillé intelligent délivré par un agent conversationnel, un exemple travaillé statique apparié, ou un script de cours magistral. Les trois conditions s'amélioraient et ne se séparaient pas. Quatre semaines plus tard, dans un échantillon réduit et auto-sélectionné, l'exemple statique surpassait le script et les deux conditions d'exemple travaillé ne différaient toujours pas. Dans les devoirs à choix libre, 62–71% des étudiants n'utilisaient que l'exemple statique et au plus 8% n'utilisaient que l'agent conversationnel.

Une quasi-expérience avec 86 élèves du [[secondary-education|secondaire supérieur]] au Ghana correspond au même schéma : un étayage génératif conçu pour solliciter et questionner plutôt que pour résoudre élevait les scores de démonstration en géométrie par rapport à un groupe témoin, et le gain tenait après ajustement sur la base de départ ([[genai-cognitive-scaffold-geometric-reasoning-2026|Boateng et coll., 2026]]). La [[visualization|visualisation]] seule ne construisait pas la compétence de démonstration : l'étayage fournissait donc un guidage plutôt qu'un affichage.

Concevoir pour la charge, autrement dit, n'exige pas le mécanisme de mise en œuvre le plus récent. L'exemple travaillé statique met déjà en œuvre la prescription de la théorie, et la version conversationnelle n'a ajouté aucun apprentissage mesurable.

L'aide devient aussi une charge quand la vérifier coûte plus que la tâche elle-même. Dans une enquête en trois vagues auprès de 538 étudiants d'université chinois, [[ye-ai-verification-burden-academic-exhaustion-2026|Ye et Zhao (2026)]] distinguent deux coûts de l'étude assistée par l'IA : la charge de vérification, l'effort d'établir si une affirmation est crédible, et la fragmentation de l'interaction, la perturbation de la continuité de la tâche. Les trois caractéristiques des sorties élevaient les deux, la contradiction le plus fortement (0.300 et 0.273) ; la charge de vérification montrait l'association la plus forte avec la surcharge (0.329 contre 0.226), et l'épuisement émotionnel la voie directe la plus forte vers le désengagement (0.286). Les connaissances perçues du domaine n'amortissaient que légèrement les voies de la charge vers la surcharge (−0.093 et −0.071).

Une expérience auprès de 70 novices en programmation a constaté qu'un agent LLM dynamique abaissait la charge extrinsèque et élevait la charge pertinente tout en préservant la charge intrinsèque ; les conditions de l'étude étaient regroupées, si bien que les charges sont liées à la conception adaptative plutôt qu'au modèle seul ([[pan-flow-experience-programming-llm-agent-2027|Pan et al., 2027]]).

## Concevoir pour la charge avec l'IA

Le cas positif le plus clair est un outil conçu pour solliciter plutôt que pour résoudre. Dans une étude quasi-expérimentale auprès de 86 élèves du secondaire supérieur ghanéens, un étayage par [[generative-ai|IA générative]] qui générait des représentations et posait des questions de justification élevait les scores de raisonnement et de démonstration en géométrie de 12.37 à 21.74, contre un gain bien plus faible dans le groupe témoin, et l'avantage tenait sous ANCOVA. L'outil portait la charge représentationnelle tout en laissant l'argument à l'étudiant.

La règle de conception qui s'ensuit est étroite et testable. Retirer la charge extrinsèque — consignes confuses, attention divisée, explication redondante, recherche d'un fichier perdu. Protéger le traitement qui construit le schéma, même lorsqu'un outil pourrait le faire plus vite. Calibrer sur l'expertise, parce que le même guidage est un étayage pour un étudiant et une taxe pour un autre.

Le compte rendu d'[[englmeier-ai-scaffolding-self-paced-learning-2025|Englmeier (2025)]] sur les environnements d'IA à rythme libre ajoute la version régulatrice du même point : les apprenants qui peinent dans les formats à rythme libre diffèrent par la [[self-regulated-learning|planification et la surveillance]], et pas seulement par la [[motivation|motivation]], de sorte que l'étayage doit viser la régulation plutôt que la transmission de contenu.

## Là où la théorie est contestée

**Mesure.** La charge est généralement [[self-report-measures|auto-déclarée]], et les trois catégories sont difficiles à séparer en pratique. Les auteurs de l'étude de Yusuf plaident pour les mesurer séparément précisément parce qu'elles se comportaient différemment : la charge extrinsèque suivait la redondance du soutien, tandis que la charge intrinsèque suivait les exigences de la tâche. Une seule note de « difficulté » aurait confondu les deux.

**Statut du construit.** La rétrogradation de la charge pertinente en 2019 a retiré de l'architecture l'une des trois catégories principales de la théorie. Les études qui la rapportent encore ne sont pas nécessairement fausses, mais un lecteur devrait vérifier quelle version de la théorie un article utilise avant de comparer des coefficients.

**Réfutabilité.** Les explications par la charge sont souvent proposées après le résultat : une tâche qui a fonctionné est dite avoir géré la charge, et une tâche qui a échoué est dite l'avoir surchargée. La théorie est testable lorsqu'elle formule à l'avance une prédiction directionnelle, comme le fait l'inversion de l'expertise, et plus faible lorsqu'elle sert à redécrire un résultat.

**Unité d'analyse.** [[distributed-cognition|La cognition distribuée]] et [[sidorkin-extended-executive-cognition-2025|la cognition exécutive étendue de Sidorkin (2025)]] soutiennent que, dans un travail riche en outils, la charge est portée conjointement par la personne et le système. La théorie de la charge cognitive modélise une mémoire de travail ; un apprenant plus un agent n'est pas une mémoire de travail, et la théorie n'a pas de compte rendu stabilisé du couple.

**Temps.** [[critical-thinking-paradox-genai-learning-2026|Lin et Al-Hada (2026)]] nomment la *dette cognitive* : une réduction cumulative possible de la performance non assistée qui survit à l'épisode assisté. Des mesures de charge en une seule séance ne peuvent pas la voir, et c'est la principale raison de traiter une séance confortable comme une preuve faible d'apprentissage.

**Un essai randomisé retrouve la réduction de charge lorsque l'aide est facultative et ancrée sur le texte assigné.** [[cognitive-load-genai-reading-rct-2027|Veng et Rutherford (2026)]] ont donné à 92 [[language-learning|apprenants d'anglais]] un accès facultatif à un chatbot pendant la lecture de textes de statistique, contre un groupe témoin actif qui répondait aux mêmes enquêtes de charge en fenêtre surgissante et un groupe en pratique habituelle. La compréhension a progressé par rapport aux deux, et seule la voie de la charge extrinsèque portait un effet indirect significatif : la charge extrinsèque baissait, la charge pertinente montait, et la charge intrinsèque ne bougeait pas. C'est la conception qui fait la différence : l'accès était facultatif et ancré sur le texte assigné, si bien que l'aide arrivait là où la lecture se bloquait plutôt qu'en se substituant à la lecture elle-même.

## Implications pour la pratique

- **Écrivez le budget de charge avant de choisir l'outil.** Nommez quel traitement la tâche est censée construire, puis décidez ce que l'outil peut faire. Si la tâche est de construire un argument, un outil qui en produit un a supprimé la tâche.
- **Réduisez d'abord la charge extrinsèque, et vérifiez qu'elle a baissé.** Les deux études qui l'ont mesurée ont trouvé que l'outil ne l'abaissait pas de lui-même. L'accès n'est pas le traitement : l'effet n'apparaissait que pour les étudiants qui utilisaient régulièrement la rétroaction.
- **Calibrez le guidage sur l'expertise, et attendez un croisement.** Un guidage élevé aidait les novices et élevait la charge extrinsèque des étudiants plus savants dans la même expérience. Un réglage par défaut unique sera faux pour l'un de ces groupes.
- **Préférez la mise en œuvre plus simple qui réalise la conception.** Un exemple travaillé statique égalait un exemple délivré par agent conversationnel, et les étudiants le choisissaient quand ils avaient le choix.
- **Mesurez la performance non assistée, pas le confort de séance.** La charge qui compte est celle qui persiste quand le soutien est retiré.
- **Ne traitez pas une difficulté plus faible comme un succès.** L'usage substitutif abaissait les deux mesures de charge et prédisait moins d'investissement ; l'usage augmentatif les abaissait et en prédisait plus.

## Idées fausses courantes

- **« La théorie de la charge cognitive dit de rendre l'apprentissage facile. »** Elle dit de retirer la charge qui ne sert à aucun apprentissage et de protéger celle qui en sert. Les [[desirable-difficulties|difficultés souhaitables]] sont la violation délibérée de la version facile, et la théorie les soutient.
- **« Si l'IA réduit la charge, elle améliore l'apprentissage. »** L'usage substitutif réduisait la surcharge et la charge extrinsèque et prédisait moins d'effort sur la matière, ce qui prédisait à son tour des connaissances moins organisées.
- **« Plus de guidage est toujours plus sûr. »** Un guidage redondant pour un expert devient une nouvelle charge, ce qui est le croisement que Yusuf et ses collègues ont observé avec un tuteur fondé sur l'IA générative.
- **« La charge peut se lire dans une enquête de satisfaction. »** Les deux sont séparables : dans l'étude de simulation, les charges ont baissé sur cinq semaines tandis que l'histoire d'engagement de l'intervention ne changeait pas, et l'accès seul ne déplaçait aucune mesure de charge.
- **« La théorie de la charge cognitive porte sur la mémoire de travail individuelle, donc elle ne peut pas décrire l'usage de l'IA. »** Elle décrit bien la moitié individuelle ; le couple est un problème théorique ouvert, et c'est ce dont débattent les comptes rendus de la cognition distribuée et étendue.
