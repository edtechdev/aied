---
title: "Neurodiversité"
created: "2026-08-12T21:20:35-04:00"
updated: "2026-12-25T23:03:30-05:00"
type: concept
ethics: [equity-in-ai-education, inclusive-learning, neurodiversity]
connected_faqs: [ai-guidance-children-under-13, ai-disabled-neurodivergent-learners]
audience: [learners, instructors, instructional designers]
level: [special education, higher ed, k 12]
confidence: high
translation_of: concepts/neurodiversity
source_updated: "2026-12-22T09:10:35-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
contributors: [editor]
ai_assist:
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
connected_concepts: [special-education, inclusive-learning, universal-design-for-learning, equity-in-ai-education, differential-effects-across-learner-groups, student-experience, personalized-learning, learning-analytics, generative-ai, cognitive-offloading, student-modeling, executive-function]
connected_articles: [adhd-video-segmentation-computing-education, ai-learning-tools-engineering-education-needs, angelier-ai-detection-pitfalls-inclusive-assessment-2026, assistive-tech-neurodivergent-higher-ed-review-2026, dabaghi-ai-dyslexia-education-review-2026, deep-adhd-ai-cognitive-emotional-ethical-2026, genai-minoritized-knowledges-disability, genai-reliance-executive-functioning-2026, gibson-neuro-inclusive-edtech-scoping-2026, neurodivergent-computing-students, seung-basham-cognitive-offloading-swld-2026, tactile-statistical-graphs-accessibility, tanji-genai-japanese-students-neurodevelopmental-2026, zhang-ai-students-disabilities-meta-analysis-2024, le-cunff-neurodivergent-students-genai-higher-ed-2027, jin-neurodivergent-teachers-llm-robot-2026, pieterson-inclusive-ai-neurodivergent-neurotypical-2026, syharat-supplement-not-substitute-relational-experiences-2026, zhu-metaplan-genai-metacognitive-adhd-2026]
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **Neurodiversité** — le cadrage selon lequel les différences neurologiques telles que l'autisme, le TDAH, la dyslexie et la dyspraxie sont des variations naturelles de la [[cognitive-psychology|cognition humaine]] plutôt que des déficits à corriger. En éducation, une approche affirmative de la neurodiversité conçoit des environnements d'apprentissage qui accueillent et exploitent ces différences plutôt que d'imposer la conformité à une norme cognitive unique.

## Questions à examiner

- La neurodiversité est la thèse selon laquelle les différences neurologiques sont des variations naturelles plutôt que des déficits à corriger. Comment ce changement de cadrage modifie-t-il ce que devrait être « aider » un apprenant autiste, TDAH ou dyslexique dans votre propre contexte ?
- Imaginez un outil d'IA générative qui produit de longues réponses très textuelles. Quels [[learners|apprenants]] neurodivergents pourrait-il aider, et quels apprenants pourrait-il désavantager — et pouvez-vous penser à des choix de conception qui feraient pencher la balance dans un sens ou dans l'autre ?
- Une IA qui réduit la [[cognitive-load-theory|charge cognitive]] peut soutenir les apprenants qui ont du mal avec les fonctions exécutives ou les attentes sociales, alors qu'une IA qui encourage la dépendance peut les saper. Où placez-vous la frontière entre soutien et dépendance excessive pour un apprenant donné ?
- Les outils d'IA qui supposent un style de communication dominant peuvent reconduire les inégalités. Vous souvenez-vous d'un moment où un outil ou une salle de classe « taille unique » a supposé que tout le monde apprenait de la même manière, et de ce qu'il négligeait ?
- Comment le neurotype d'un apprenant pourrait-il changer la manière dont ses signaux comportementaux sont interprétés dans les analytiques de l'apprentissage ? Quel risque apparaît lorsque l'IA lit l'[[student-engagement|engagement]] ou la difficulté sans savoir comment fonctionne un cerveau particulier ?
- Les données probantes les plus solides portent sur un changement de conception général qui a aidé tout le monde et réduit un écart, et non sur un outil construit pour un seul diagnostic. Pourquoi des changements universels pourraient-ils surpasser ceux conditionnés au diagnostic — et qu'est-ce que cela implique quant à la manière dont vous dépenseriez un budget d'accessibilité limité ?

## Introduction

Le paradigme de la neurodiversité déplace l'objectif du travail sur l'[[special-education|éducation spécialisée]] et l'[[accessibility|accessibilité]], de « réparer l'apprenant » vers « adapter l'environnement ». Il recoupe la [[universal-design-for-learning|conception universelle de l'apprentissage]] et l'[[inclusive-learning|apprentissage inclusif]] mais met l'accent sur l'affirmation de l'identité et une conception fondée sur les forces plutôt que sur l'accommodement comme compensation.

À l'ère de l'IA, ce cadrage devient un critère de conception plutôt qu'un slogan. L'[[generative-ai|IA générative]] offre une promesse réelle pour les apprenants neurodivergents — des moyens alternatifs d'engagement, de représentation et d'expression, un soutien aux fonctions exécutives, et une réduction de la charge extrinsèque — et un risque réel, puisque les outils qui supposent un style de communication dominant, conditionnent le soutien à un diagnostic formel, ou encouragent la dépendance peuvent désavantager précisément les apprenants qu'ils prétendent servir. Les données probantes sont cartographiées catégorie par catégorie, y compris là où elles s'épuisent.

## Ce que couvre la recherche

Deux revues définissent la forme du champ, et toutes deux décrivent une fragmentation plutôt qu'une consolidation.

[[assistive-tech-neurodivergent-higher-ed-review-2026|Une revue de cadrage PRISMA-ScR (Rempel et al., 2026)]] a interrogé cinq bases de données et une décennie de publications (2015–2025), passant au crible 766 références pour retenir 40 études empiriques sur les technologies d'assistance numériques destinées aux étudiants neurodivergents dans l'[[higher-ed|enseignement supérieur]]. Le champ s'est réorganisé autour de l'[[generative-ai|IA générative]] — 15 des 40 études — les formats immersifs arrivant en deuxième position avec 11. Sa critique centrale est une critique de conception : l'accommodement individuel et les outils spécifiques à un neurotype, organisés autour du diagnostic formel, ne peuvent pas traiter les différences fonctionnelles qui traversent les neurotypes, si bien qu'elle recommande à la place une conception universelle et un développement participatif. Elle note également que les outils les plus immersifs sont les moins extensibles.

- **Les classes du primaire montrent la même concentration.** Une revue de cadrage sur les technologies éducatives destinées à des [[k-12|classes primaires]] neuro-inclusives (3 340 références examinées, 93 études) a trouvé des données probantes concentrées sur les apprenants autistes et sur un soutien académique et cognitif individualisé, les résultats sociaux, communicationnels et d'interaction entre pairs étant négligés et la valeur éducative étant validée principalement par les chercheurs plutôt que par les usagers des classes ([[gibson-neuro-inclusive-edtech-scoping-2026|Gibson, Tervola & Goodacre (2026)]]).

[[dabaghi-ai-dyslexia-education-review-2026|La revue interdisciplinaire sur l'IA et la dyslexie (Dabaghi, D'Urso et Sciarrone, 2026)]] couvre la période 2018–2024 sur 72 études et montre que l'IA est employée pour la détection, le soutien à l'assistance et la [[personalized-learning|personnalisation]], ces trois volets évoluant en parallèle plutôt qu'en intégration, et le champ étant davantage mû par l'opportunité technologique que par une théorie éducative consolidée. Ses travaux de détection ([[sensor-and-gaze-analytics|EEG]], oculométrie, modèles de [[machine-learning|apprentissage automatique]]) montrent une promesse diagnostique pour l'intervention précoce mais nécessitent souvent un équipement spécialisé et des conditions contrôlées, ce qui limite l'emploi dans les classes ordinaires. C'est le test pratique que ce pan entier ne cesse d'échouer : le soutien doit être intégré au cours que l'étudiant suit réellement.

Une étude primaire observe l'usage lui-même plutôt que de l'enquêter après coup. [[le-cunff-neurodivergent-students-genai-higher-ed-2027|Le Cunff, Dommett et Compton (2027)]] ont demandé à 24 étudiants, 12 neurodivergents et 12 neurotypiques, de résumer des sources dans Microsoft Copilot et de commenter la rediffusion de leur propre session. Les deux groupes résumaient, sourçaient, reformulaient et vérifiaient ; les raisons différaient. Les participants neurodivergents nommaient leurs besoins de traitement, utilisaient l'outil pour conserver de l'énergie et gérer les demandes exécutives, le décrivaient comme un [[scaffolding|étayage]] du travail universitaire, et certains humanisaient l'interaction, tandis que les récits neurotypiques reposaient sur la rapidité et la commodité.

## Autisme et TDAH dans la classe

[[neurodivergent-computing-students|Une enquête portant sur 24 étudiants neurodivergents en informatique (autistes et/ou TDAH) et 20 pairs neurotypiques]], accompagnée de quatre entretiens approfondis, a révélé un inconfort significatif face aux devoirs dépourvus de structure claire ou porteurs d'attentes ambiguës — et les mêmes structures qui conviennent aux apprenants neurotypiques dans l'[[active-learning|apprentissage actif]] collaboratif peuvent exclure les pairs neurodivergents. Les auteurs la présentent comme préliminaire et parmi les premières études à centrer les voix neurodivergentes dans l'[[cs-education|enseignement de l'informatique]], ce qui mesure aussi combien peu de données probantes existent.

[[adhd-video-segmentation-computing-education|L'étude sur la segmentation vidéo (Pimenova, Begel et collègues, 2026)]] constitue le résultat individuel le plus solide des données probantes. En traitant les [[video-education|vidéos pédagogiques]] comme un problème de traitement a posteriori — les segmentant en blocs d'une seule instruction, avec des pauses fixes pour réduire la charge extrinsèque — elle a amélioré la performance de tout le monde dans un dispositif intra-participants (17 TDAH, 10 non-TDAH), et les erreurs et hésitations des participants TDAH ont chuté jusqu'à la parité avec leurs pairs non-TDAH. Un changement égalisateur qui n'exige ni diagnostic, ni divulgation, ni outil séparé constitue la démonstration la plus probante disponible de [[universal-design-for-learning|conception universelle de l'apprentissage]] par transformation automatisée des contenus.

## Troubles spécifiques de l'apprentissage, dyslexie et délestage cognitif

[[zhang-ai-students-disabilities-meta-analysis-2024|Zhang et al. (2024)]] ont mutualisé 29 études (quasi-)expérimentales d'interventions fondées sur l'IA pour des étudiants en situation de handicap et trouvé un effet positif global moyen (g de Hedges = 0.588, IC à 95% [0.349, 0.826]) sur 239 tailles d'effet issues de 41 échantillons indépendants. Deux détails importent davantage que le chiffre phare. Le premier est que l'effet varie selon la catégorie de handicap : les étudiants présentant des troubles spécifiques de l'apprentissage, des handicaps intellectuels et développementaux, ou sourds montraient un effet plus élevé (g = 0.952) que les étudiants présentant un trouble du spectre de l'autisme (g = 0.368), bien que les auteurs rapportent cette différence comme statistiquement non significative. Le second est le biais de publication : le test d'Egger était significatif (β = 2.837, p < .001) et la méthode trim-and-fill a ramené l'estimation mutualisée à g = 0.2694, toujours positive. Les « étudiants neurodivergents » ne constituent pas une population unique, et un effet mutualisé transversal aux catégories n'est pas une promesse faite à aucune d'elles.

Le versant du risque a sa propre littérature. [[seung-basham-cognitive-offloading-swld-2026|Seung et Basham (2026)]] soutiennent que l'IA générative a transformé le délestage cognitif, d'une aide à l'étude périphérique en une délégation de processus cognitifs d'ordre supérieur, avec des implications particulièrement conséquentes pour les étudiants présentant des troubles de l'apprentissage — les apprenants les plus susceptibles de se voir proposer le raccourci et les moins susceptibles d'en bénéficier si le processus délégué constituait l'enjeu de la tâche.

## Fonctions exécutives et dépendance

[[genai-reliance-executive-functioning-2026|Klarin, Hoff et Daukantaitė (2026)]] définissent la dépendance de manière étroite — préférer l'IA générative à son propre effort ou au soutien de l'[[teacher-role|enseignant]], plus la difficulté à entamer le travail scolaire sans elle — et la testent dans deux échantillons communautaires suédois d'adolescents (849 élèves du premier cycle du secondaire, n analytique = 735, et 898 élèves du second cycle, n analytique = 839). Les difficultés de fonctionnement exécutif agissaient sur la dépendance par l'intermédiaire de l'[[technology-acceptance-model|utilité perçue]] et de l'usage habituel dans les deux échantillons, avec de petits effets indirects (β = .10, IC à 95% [.06, .14] dans l'échantillon du premier cycle ; β = .08, IC à 95% [.04, .12] dans l'échantillon du second cycle). La lecture pratique : les étudiants qui ont le plus besoin d'un soutien à l'initiation sont précisément ceux pour lesquels un outil commode devient le plus facilement la voie par défaut plutôt qu'une option parmi d'autres — et les tailles d'effet sont ici suffisamment petites pour qu'il s'agisse d'un enjeu de conception, non d'un diagnostic.

Un étayage par l'IA générative construit autour d'invites réflexives peut augmenter les déclarations des étudiants sur leur planification et leur suivi. Dans un déploiement de deux semaines auprès de 22 étudiants universitaires avec TDAH, [[zhu-metaplan-genai-metacognitive-adhd-2026|Zhu et al. (2026)]] ont constaté des gains auto-déclarés dans les connaissances métacognitives et la régulation, et les étudiants décrivaient adapter les premières étapes suggérées plutôt que de les suivre.

## Précautions de conception

Les étudiants de troisième cycle neurodivergents peuvent traiter un mentor IA comme un supplément relationnel, non comme un substitut, et la confiance dépend du sujet. [[syharat-supplement-not-substitute-relational-experiences-2026|Syharat et Zaghi (2026)]] ont interrogé 17 étudiants d'une université publique de type R1 après une seule séance avec un Virtual Mentor basé sur ChatGPT, par analyse thématique réflexive. Les participants appréciaient la chaleur et le soutien à l'autorégulation qu'ils n'évoqueraient pas avec un directeur de thèse, mais certains trouvaient l'outil mécanique, verbeux et incapable d'apporter une expérience vécue ; l'état d'esprit préalable façonnait la franchise. L'étude porte sur une séance, une configuration et un petit échantillon, de sorte que la durabilité et les préjudices ne sont pas testés.

- **La chaleur humaine et la personnalisation font partie du cahier des charges de conception.** Dans une étude qualitative portant sur 18 étudiants de premier cycle utilisant un outil de rétroaction par IA pour leurs présentations, les étudiants neurodivergents demandaient plus souvent de la chaleur humaine et des options visuelles personnalisables, tandis que les deux groupes souhaitaient que le système explique ce qu'il avait détecté ([[pieterson-inclusive-ai-neurodivergent-neurotypical-2026|Pieterson et coll., 2026]]). L'étude est petite et repose sur l'auto-identification, si bien qu'il faut la traiter comme un signal de conception plutôt qu'une estimation de population.
- **Un soutien conditionné au diagnostic exclut les apprenants qu'il ne nomme pas.** La critique de la [[meta-analysis-systematic-review|revue de cadrage]] s'applique directement à la manière dont les fonctionnalités d'IA sont déployées : si une fonctionnalité se déverrouille avec une lettre d'accommodement, les apprenants présentant des différences fonctionnelles mais aucun diagnostic ne la voient jamais.
- **Des processus guidés par des détecteurs peuvent dissuader un usage légitime des accommodements.** Lorsqu'une technologie linguistique fonctionne comme un accommodement efficace pour un apprenant neurodivergent, une interdiction générale ou un processus guidé par un détecteur qui dissuade son usage légitime soulève des considérations d'égalité : le cas de faute annulé que documente la littérature sur la [[ai-detection|détection]] concernait un étudiant inscrit à un programme de soutien au spectre de l'autisme ([[angelier-ai-detection-pitfalls-inclusive-assessment-2026|Angelier (2026)]]).
- **Les outils peuvent exclure de manière épistémique, et pas seulement mal.** [[genai-minoritized-knowledges-disability|Tali-Otmani (2026)]] soutient que les données d'entraînement anglophones et centrées sur l'Occident marginalisent les manières de savoir non hégémoniques, et place la situation des apprenants handicapés au centre de cette critique — avertissant qu'une IA « inclusive » peut néanmoins encoder la question de savoir quels savoirs comptent.
- **Les signaux comportementaux sont lus par des systèmes qui ne connaissent pas l'apprenant.** L'interprétation de l'[[student-engagement|engagement]], de la difficulté ou de l'attention dans les [[learning-analytics|analytiques de l'apprentissage]] et la [[student-modeling|modélisation de l'apprenant]] suppose un schéma normatif de réponse ; voir [[differential-effects-across-learner-groups|Effets différentiels selon les groupes d'apprenants]] pour les données probantes d'équité relatives à cette hypothèse.
- **La dépendance est un résultat de conception, non un manquement de l'apprenant.** Étant donné le chemin de dépendance décrit plus haut, la question à poser de toute fonctionnalité d'IA est de savoir si elle se substitue au processus d'ordre supérieur que le devoir existe pour construire — le point que font Seung et Basham pour les troubles de l'apprentissage.

## Implications pour la pratique

Les concepteurs pédagogiques peuvent faire du soutien une caractéristique générale du cours plutôt qu'un élément déverrouillé par une lettre d'aménagement. La segmentation, une structure claire et des rôles explicites atteignent les apprenants qui en ont besoin sans exiger de divulgation.

Les enseignants peuvent d'abord regarder la vidéo et la segmenter en blocs d'une seule instruction avec des pauses. Le même changement a comblé l'écart : les erreurs des participants TDAH sont tombées au niveau de leurs pairs, et tous les apprenants en ont bénéficié.

Les responsables du développement professionnel du corps enseignant peuvent sensibiliser le personnel à la différence entre un soutien et un substitut. La dépendance naît de la difficulté des fonctions exécutives par le chemin de la commodité, si bien qu'un outil qui aide à entamer le travail scolaire peut aussi devenir la voie par défaut.

Les concepteurs d'évaluation peuvent examiner les processus guidés par des détecteurs pour les aménagements légitimes qu'ils dissuadent. Une interdiction générale peut pénaliser précisément l'usage d'assistance accordé à un étudiant neurodivergent.

Les administrateurs peuvent vérifier si les analytiques interprètent l'engagement et la difficulté à l'aune d'un modèle normatif unique. Les analytiques peuvent encoder une supposition normative sur la manière dont un apprenant devrait réagir, ce qui est une question d'équité avant d'être une question personnelle.

Les chercheurs peuvent associer les apprenants neurodivergents à la conception des fonctionnalités qui prétendent les servir. Les revues convergent vers un développement participatif, car la validité en classe a été jugée surtout par l'équipe de recherche.

## Là où les données probantes sont minces

- **Presque tout ici relève du groupe unique.** La méta-analyse sur le handicap n'a pas de comparateur neurotypique, si bien qu'elle établit que les interventions ont aidé, et non qu'elles ont aidé ce groupe différemment.
- **Les échantillons sont petits.** Vingt-quatre étudiants et quatre entretiens dans l'étude en informatique ; 17 et 10 dans l'étude vidéo sur le TDAH ; 72 études dans la revue sur la dyslexie, avec des volets toujours découplés.
- **Les frontières entre catégories diffèrent d'une étude à l'autre,** si bien que la comparaison inter-études d'un neurotype « identique » est limitée — et les différences entre catégories dans la méta-analyse sont rapportées comme non significatives.
- **Les propres évaluateurs du champ le décrivent comme mû par la technologie,** ce qui signifie que les données probantes d'intervention sont minces précisément là où les recommandations de conception sont les plus solides.

- **Une étude comparative existe désormais pour l'usage de l'IA générative.** [[tanji-genai-japanese-students-neurodevelopmental-2026|Tanji et al. (2026)]] ont interrogé 477 étudiants japonais d'université et de cycles supérieurs, avec et sans troubles neurodéveloppementaux, et n'ont trouvé aucune différence significative entre les groupes sur l'usage hebdomadaire, les compétences autoévaluées, les bénéfices perçus ou les besoins de soutien. Seules les interactions vocales et visuelles apparaissaient légèrement plus élevées dans le groupe DD, si bien que l'écart à groupe unique décrit plus haut dispose désormais d'un comparateur direct.

**Une posture d'enseignement peut être la cible de conception.** Une petite étude d'usagers portant sur 21 jeunes adultes, dont 10 avec une déficience intellectuelle et développementale, a constaté que les participants ND traitaient un robot propulsé par un [[llm|LLM]] comme un partenaire à instruire, lui donnant plus de rétroaction et plus d'orientations sur l'environnement que les participants NT ([[jin-neurodivergent-teachers-llm-robot-2026|Jin et al., 2026]]). L'étude se déroulait dans un logement simulé, et non dans une classe, mais elle suggère que l'[[agency|autonomie]], et pas seulement le soutien à la tâche, appartient au cahier des charges de conception pour les apprenants neurodivergents.

## Connexions

La neurodiversité est liée à l'[[special-education|éducation spécialisée]], à l'[[inclusive-learning|apprentissage inclusif]], à la [[universal-design-for-learning|conception universelle de l'apprentissage]] et à l'[[equity-in-ai-education|équité dans l'IA en éducation]]. Elle informe à la fois la manière dont l'IA est déployée pour l'[[student-experience|expérience étudiante]] et la manière dont les [[assessment|évaluations]] et les programmes de littératie sont conçus pour être équitables face à la variabilité cognitive. Pour savoir comment ces résultats se situent aux côtés d'autres groupes d'apprenants — langue, genre, statut socioéconomique, géographie — voir [[differential-effects-across-learner-groups|Effets différentiels selon les groupes d'apprenants]].

La revue de [[deep-adhd-ai-cognitive-emotional-ethical-2026|Deep, Ghosh et Natoli]] portant sur 28 études sur l'IA pour les étudiants universitaires ayant un TDAH répartit les preuves entre soutien, prédiction et éthique. La prédiction en est la partie la plus mince : un modèle pupillométrique atteignait un AUROC de 0.856, tandis qu'un classificateur SVM atteignait une exactitude de 66.1 à 68.8 pour cent, sous l'utilité clinique. L'arbitrage sur les fonctions exécutives en est le cœur éthique — un outil qui compense une exigence peut aussi absorber la pratique qui aurait construit la capacité ([[executive-function|fonction exécutive]]).

## Idées fausses courantes

- **« La recherche sur la neurodiversité est un recoin de niche de l'[[ai-education|AIED]]. »** Le champ s'est **réorganisé autour de l'[[generative-ai|IA générative]] — 15 des 40 études** — les formats immersifs venant ensuite avec 11. La littérature a suivi la technologie plutôt que de s'accumuler autour de questions stables.
- **« Plus d'IA pour la dyslexie signifie un meilleur soutien. »** [[dabaghi-ai-dyslexia-education-review-2026|La revue interdisciplinaire de l'IA pour la dyslexie (Dabaghi, D'Urso et Sciarrone, 2026)]] couvre **72 études entre 2018 et 2024** et constate que l'IA est employée dans une large gamme de finalités. L'étendue des applications n'est pas une preuve d'efficacité pour l'une d'entre elles.
- **« Les aménagements sont le bon cadre pour les apprenants neurodivergents. »** [[neurodivergent-computing-students|Une enquête auprès de 24 étudiants neurodivergents en informatique et de 20 pairs neurotypiques]] avec quatre entretiens approfondis a trouvé des besoins qui sont des **exigences de conception générales** — devoirs structurés, petites équipes stables, rôles explicites — plutôt que des ajustements individuels accordés après un diagnostic.
