---
title: "Enseignement de la statistique et de la science des données"
created: "2026-10-27T03:54:43-04:00"
updated: "2026-12-17T13:44:20-05:00"
type: concept
foundations: [ai-education]
pedagogy: [inquiry-based-learning, situated-learning, scaffolding]
technology: [generative-ai, llm, intelligent-tutoring, simulation]
assessment: [assessment-validity]
discipline: [statistics and data science education]
confidence: medium
connected_concepts: [math-education, cs-education, stem-education, discipline-specific-aied, assessment-validity, automated-question-generation, personalized-learning, inquiry-based-learning, situated-learning, intelligent-tutoring, explainable-ai]
connected_articles: [arthur-dagflow-agentic-synthetic-data-statistics-2026, ai-tutor-statistical-programming-adoption-2026, student-llm-use-ai-question-difficulty-data-science-2026, tactile-statistical-graphs-accessibility, lund-socially-accountable-data-science-xai-2026, su-genai-statistical-output-reasoning-2026, dong-graduate-curricula-ready-prepare-social-2026]
translation_of: concepts/statistics-and-data-science-education
source_updated: "2026-12-15T07:57:47-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-26"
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
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **L'enseignement de la statistique et de la [[science-education|science des données]]** — apprendre aux [[learners|apprenants]] à raisonner sur les données : formuler une question, planifier une étude, collecter et inspecter des données, les analyser, et communiquer ce que les preuves permettront ou non d'affirmer. Dans l'[[ai-education|IA en éducation]], il partage avec l'[[math-education|enseignement des mathématiques]] l'accent mis sur le raisonnement à réponses justes ou fausses, mais sa pédagogie signature repose sur le **matériau** : le jeu de données, le graphique, le code. C'est pourquoi la question propre à l'IA y est rarement « le modèle peut-il expliquer un concept » et plus souvent « peut-il produire ou étayer l'artefact sur lequel repose la leçon ». Ces artefacts sont un jeu de données synthétique à la structure connaissable, un graphique tactile qu'un étudiant aveugle peut lire, une question d'entraînement dont la difficulté annoncée est honnête, un tuteur R qui retient la réponse. Parce que l'artefact peut désormais être généré, le risque central de la discipline est que les artefacts générés portent des affirmations que personne n'a validées.

## Questions à examiner

- Quand un cours de statistique utilise un jeu de données généré, qu'apprend un étudiant sur l'origine des données — et cela change-t-il quelque chose que la réponse soit « nulle part » ?
- Un LLM a étiqueté des questions d'entraînement Facile, Moyenne et Difficile. Ses étiquettes suivaient presque parfaitement les niveaux de Bloom qu'il avait inventés en parallèle, et ne corrélaient pratiquement pas avec la performance réelle des étudiants. Qu'est-ce qui rendrait une étiquette de difficulté digne de confiance ?
- La statistique est souvent le cours où les étudiants rencontrent pour la première fois de vrais problèmes de données. Si l'IA fournit les données et l'[[scaffolding|étayage]] de l'analyse, quelle part de cette rencontre reste-t-il ?
- L'enseignement de la statistique est-il une branche de l'enseignement des mathématiques, ou une discipline distincte avec ses propres [[pedagogy|pédagogies]] ? Votre réponse change-t-elle ce que l'IA devrait être construite pour faire ?

## Introduction

L'enseignement de la statistique et de la science des données prend le cycle d'investigation comme objet enseignable — les recommandations du Guidelines for Assessment and Instruction in Statistics Education (GAISE) et le cadre Problem, Plan, Data, Analysis, Conclusion (PPDAC) en constituent les deux cartes standard du domaine. Ses pédagogies diffèrent de l'[[math-education|enseignement des mathématiques]] d'une manière qui compte pour la conception de l'IA : l'enseignement des mathématiques évalue un raisonnement mené vers une réponse déterminée, tandis que l'enseignement de la statistique évalue un raisonnement mené à travers une **investigation**, où les données, le plan et les limites de l'inférence sont eux-mêmes le contenu. C'est pour cette raison que la statistique est traitée comme une discipline distincte plutôt que comme une branche des mathématiques. La statistique se situe à côté des mathématiques dans le [[curriculum-design|programme]] et s'en nourrit, mais un outil conçu pour vérifier une dérivation répond à une question différente de celle d'un outil conçu pour générer un jeu de données dont un étudiant doit découvrir les relations.

Les articles réunis ici partagent un schéma qui découle du centrage de la discipline sur l'artefact. L'IA y apparaît comme productrice ou étayeuse du matériau de la leçon plutôt que comme explicatrice de ses concepts : un tuteur conçu sur mesure pour R, une chaîne de traitement qui génère des graphiques tactiles, un générateur de jeux de données synthétiques, un audit de questions d'entraînement générées automatiquement. Cette configuration rend la question probatoire plus aiguë que dans la plupart des disciplines, car lorsque l'artefact est généré, chaque affirmation qu'il contient — un niveau de difficulté, le signe d'un coefficient, une distribution — a été décidée par autre chose que l'enseignant.

## Pourquoi la statistique est distincte de l'enseignement des mathématiques

L'[[math-education|l'enseignement des mathématiques]] porte le plus grand rameau disciplinaire et couvre le raisonnement, la [[problem-solving|résolution de problèmes]], le [[affective-tutoring|tutorat affectif]] et le [[cognitive-diagnosis|diagnostic cognitif]]. L'enseignement de la statistique et de la science des données le recoupe sur les compétences préalables et partage l'ombrelle de la [[stem-education|l'enseignement des STIM]], mais sa pédagogie signature est l'**investigation**, et son mode de défaillance caractéristique est un échec de validité plutôt qu'un échec d'exactitude. Un étudiant qui calcule une moyenne correcte à partir du mauvais échantillon a fait l'arithmétique juste et la statistique fausse, et les cadres d'évaluation que ce domaine enseigne — validité, échantillonnage, portée d'une conclusion — sont faits pour attraper exactement cela.

Traiter les deux comme une seule matière masquerait la distinction sur laquelle les preuves reviennent sans cesse. Les études de science des données portent sur le **matériau généré et son calibrage** : la courbe d'adoption d'un tuteur R, des questions d'entraînement dont les métadonnées ne correspondent pas à la performance des étudiants, des jeux de données dont les relations sont affirmées plutôt qu'observées, des graphiques dont les paramètres de conception dérivent de la recherche sur la perception. Aucun de ces objets n'est un problème d'enseignement des mathématiques.

La frontière n'est pas nette sur ses bords. La programmation statistique relève de l'[[cs-education|l'enseignement de l'informatique]] dans la plupart des établissements, et plusieurs articles y sont classés ici ; le travail sur l'accessibilité des graphiques statistiques recoupe la [[special-education|éducation spécialisée]] et la conception [[accessibility|accessible]] ; la science des données responsable recoupe l'[[cs-education|l'enseignement de l'informatique]] et l'[[ethics|l'éthique]]. Ce groupe est un regroupement réel, non un ensemble clos.

[[lund-socially-accountable-data-science-xai-2026|Lund et ses collègues (2026)]] marquent ce recouvrement du côté du curriculum : quatre piliers de la responsabilité (répondabilité, responsabilité, mise en application, réflexivité) croisés avec quatre dimensions d'[[explainable-ai|XAI]], enseignés à travers des fiches de modèle notées, des audits d'explication LIME et SHAP et des évaluations d'impact, les auteurs concédant que l'explication n'est pas la responsabilité.

## Les artefacts générés et la question de la validité

La preuve la plus tranchante de ce rameau est un audit de validité de construit portant sur des questions de [[retrieval-spacing-interleaving|rappel actif]] générées par LLM dans trois cours de science des données. Sur une étude de 10 semaines, les étiquettes Facile, Moyenne et Difficile du modèle suivaient presque parfaitement les niveaux de Bloom qu'il avait générés en même temps que les questions, et étaient essentiellement sans rapport avec la manière dont les étudiants y réussissaient réellement. Les étiquettes décrivaient la mise en forme des questions, non leur difficulté, ce qui fait de la [[assessment-validity|validité]] la préoccupation opérante : les métadonnées d'items générés doivent être calibrées contre les données de réponse des étudiants avant qu'un enseignant leur fasse confiance, et la structure corrélationnelle qui les fait *paraître* cohérentes est produite par le même modèle à la même étape. La même étude a constaté que les étudiants utilisaient massivement les [[llm|LLM]] pour le débogage et les questions de concept et déclaraient une satisfaction élevée, tandis que leur bénéfice perçu en matière d'apprentissage profond diminuait au fil du semestre — satisfaction et apprentissage se séparant dans la même salle de cours ([[student-llm-use-ai-question-difficulty-data-science-2026|An & Wang, 2026]]).

Zou, Oliveira et Chee ajoutent un filtre automatisé plutôt qu'une étiquette : sur 1 260 distracteurs écrits par un LLM pour 315 problèmes de Parsons en science des données, 750 (59,52 %) ont passé toutes les vérifications, et 90,78 % de ceux qui compilaient modifiaient aussi la sortie du programme ([[zou-semantic-distractors-parsons-problems-2026|Zou, 2026]]). Quatre exemplaires validés ont augmenté la compilabilité de 10,91 % en relatif, mais le gain n'a atteint le ciblage sémantique que pour les distracteurs fondés sur la logique ; les substitutions fondées sur les méthodes ont échoué, si bien que la vérification doit prendre le type d'erreur comme paramètre.

Un second rameau demande ce qu'il advient des données elles-mêmes. La génération de données synthétiques est présentée comme une voie vers la [[personalized-learning|personnalisation]] : accorder un jeu de données aux intérêts d'un étudiant, à l'objectif d'apprentissage et à son niveau de compétence est une contrainte à trois termes que les jeux de données réels satisfont rarement. La conception qui en découle consiste à faire spécifier par des [[agentic-ai|agents fondés sur des modèles de langue]] un mécanisme générateur de données explicite — variables, graphe orienté acyclique, distributions, formules avec coefficients — qu'un programme exécute ensuite, de sorte que le processus soit inspectable et reproductible plutôt qu'un générateur opaque. La limite est énoncée par les auteurs eux-mêmes : les données synthétiques ne peuvent pas étayer de conclusions sur le monde ni enseigner la collecte de données, la mesure et le [[research-methods-aied|plan d'étude]], si bien que l'approche complète les données réelles plutôt qu'elle ne les remplace. Cette limite n'est pas accessoire en enseignement de la statistique : c'est la partie du cycle que le PPDAC place en premier et en deuxième.

## Étayer les outils de la discipline

Les résultats positifs les plus clairs concernent des outils conçus pour un cours précis et un langage précis. Un tuteur [[intelligent-tutoring|IA]] conçu sur mesure autour d'une API hébergée, avec une invite système le portant à guider plutôt qu'à répondre, a été déployé dans un cours de programmation R d'un semestre destiné à des [[undergraduate-education|étudiants de premier cycle]] en psychologie ([[ai-tutor-statistical-programming-adoption-2026|Préau et coll., 2026]]) : 76% à 84% des étudiants l'ont utilisé lors des semaines comptant pour l'examen. Ils ont [[self-report-measures|auto-déclaré]] consacrer 53% de leur temps d'outils d'étude avec lui, contre 8% pour des outils d'[[generative-ai|IA générative]] non éprouvés, l'usage est tombé à 50% à 58% une fois que le contenu hebdomadaire a cessé de compter pour l'examen, et est remonté à 64% la semaine précédant l'[[oral-assessment|examen oral]]. Une adoption qui suit d'aussi près le calendrier d'évaluation rappelle que l'appropriation d'un outil est un phénomène de comportement d'étude, pas seulement un signal de qualité.

La qualité de l'étayage compte indépendamment de l'accès. Une comparaison expérimentale entre un accès guidé et un accès non restreint au [[llm|grands modèles de langue]] a constaté qu'un entraînement explicite à un étayage centré sur le raisonnement — indices par étapes, vérification — produisait une meilleure performance autonome et un meilleur calibrage de l'[[self-assessment|auto-évaluation]] qu'une confiance non critique, ce qui situe le travail éducatif dans l'interaction structurée plutôt que dans le modèle. Le rameau sur l'accessibilité opère un déplacement analogue pour l'artefact : une chaîne de traitement JavaScript d'environ 1,500 lignes dérive les paramètres de conception tactile des dimensions de la plaque, propose cinq constructeurs de graphiques modulaires, et produit des fichiers STL prêts à imprimer en moins de 250 millisecondes avec un étiquetage [[assistive-technology|Braille]] et anglais en une seule passe. Facultativement, il utilise un modèle [[multimodal|multimodal]] pour extraire les spécifications d'un graphique à partir d'une image téléversée, avec une relecture obligatoire de l'[[teacher-role|enseignant]] avant impression. La génération est appariée à un contrôle humain dans les deux conceptions.

- **Une rétroaction par IA en quatre phases a déplacé la pensée critique.** Dans un cours d'analyse de premier cycle, un cycle structuré d'élicitation, d'enquête, de recadrage et de consolidation a produit un avantage ajusté de 5.64 points sur les commentaires de l'enseignant, la déduction formelle restant inchangée ([[structured-genai-feedback-critical-thinking-data-science-2026|Yin et al. (2026)]]).

**L'examen oral est le format qu'un chatbot ne peut pas passer à votre place.** Un [[conversational-ai|examinateur conversationnel]] à deux modèles, ancré dans les PDF du cours, a été déployé dans un cours de licence de statistique, et onze étudiants sur dix-neuf l'ont utilisé pour une pratique formative la semaine précédant l'examen ([[shingjergji-automatic-conversational-assessment-2026|Shingjergji et coll. (2026)]]). Les six qui sont aussi revenus pour une session sommative sans enjeu ont obtenu en moyenne 42.57 sur 46 à l'examen du cours, contre 39.2 pour les treize qui ne l'ont pas fait, tandis que leurs notes sommatives attribuées par le bot ne suivaient presque pas du tout les notes d'examen. Les deux volets pointent en sens opposé : comme entraînement, le dialogue mérite d'être planifié ; comme note, ce n'est pas encore une mesure. Cette distinction est l'argument propre à la discipline pour maintenir l'examen oral là où le construit est le raisonnement sous questionnement.

## Ce que les preuves n'établissent pas encore

- **Aucune preuve de gain d'apprentissage pour les jeux de données générés.** La conception de données synthétiques est démontrée par une seule étude de cas, sans utilisateurs étudiants et sans comparaison avec un jeu de données réel ni avec un enseignant construisant un générateur à la main.
- **Aucune métadonnée validée de difficulté ou de qualité.** Le seul audit a trouvé des étiquettes générées non corrélées à la performance, de sorte que le domaine dispose d'une démonstration de l'échec plutôt que d'une méthode de calibrage opérationnelle.
- **L'adoption n'est pas l'apprentissage.** Les preuves du tuteur R sont des données d'usage, d'autodéclaration et de prédiction, issues de 49 répondants au prétest et 34 au post-test dans un cours d'une université.
- **La plupart des étayages sont mono-site et non répliqués**, et le cadre curriculaire de science des données responsable est décrit par ses auteurs comme conceptuel et non testé.
- **Aucune étude ne teste le [[transfer-of-learning|transfert]] vers la pratique sur données réelles**, qui est pourtant le résultat auquel la discipline tient vraiment : savoir si un étudiant formé sur du matériau généré peut investiguer de vraies données.
- **Au [[k-12|niveau scolaire]], la répartition des rôles s'inverse.** Sur douze études retenues parmi 490 enregistrements, huit codent l'IA comme la matière que les élèves devaient comprendre, trois comme un outil et une comme le contexte des probabilités, et aucune ne compare l'apprentissage avec et sans IA. Le cycle enseigné s'arrête lui aussi tôt : l'analyse de données apparaît dans les 11 études qui décrivent des activités d'apprentissage et l'interprétation des résultats dans dix, mais la collecte ou la prise en compte des données dans huit et la formulation de questions d'investigation dans deux seulement. La seule taille d'effet, d = 0.21 sur 94 étudiants appariés, provient d'une [[assessment|évaluation]] des [[machine-learning|concepts d'apprentissage automatique]] qui ne couvrait pas l'interprétation des données ([[putri-ai-k12-statistics-education-review-2026|Putri, 2026]]).

## Implications pour la pratique

1. **Calibrer les métadonnées des items générés contre les données de réponse avant de leur faire confiance**, car des étiquettes d'apparence cohérente peuvent être produites par le même modèle qui a écrit les questions et ne portent aucune information sur la difficulté.
2. **Garder les artefacts générés inspectables.** Là où un mécanisme peut être spécifié — un DAG, une distribution, une formule —, le spécifier vaut mieux que d'échantillonner depuis une boîte noire, tant sur le plan pédagogique que pour la capacité de l'enseignant à vérifier ce que les étudiants trouveront.
3. **Ne pas laisser le matériau synthétique évincer la mesure et le plan**, puisque ce sont les parties du cycle d'investigation qu'un jeu de données généré ne peut pas enseigner et celles que le GAISE et le PPDAC placent en premier.
4. **Intégrer le contrôle humain dans la chaîne de traitement**, comme le fait le travail sur les graphiques tactiles avec une relecture obligatoire de l'enseignant avant impression, plutôt que de traiter la génération comme la fin du processus.
5. **Lire l'usage comme un signal de comportement d'étude.** Une adoption qui suit le calendrier des examens est une preuve sur les incitations ; évaluer un outil [[discipline-specific-aied|propre à une discipline]] exige donc des résultats mesurés après la disparition de l'incitation.

**Le matériau lui-même est un problème de conception, pas seulement l'explication.** Un cours de statistique ou de science des données a besoin de jeux de données qui correspondent à la question de l'étudiant, et leur génération est l'endroit où l'IA entre dans une partie du travail de ce rameau : [[arthur-dagflow-agentic-synthetic-data-statistics-2026|DagFlow-AI]] est une chaîne de traitement agentique qui produit des jeux de données synthétiques adaptés au contexte, avec un cas travaillé d'appariement des données à un étudiant dont l'intérêt portait sur le climat et la santé, en maintenant fixes les objectifs et le niveau de compétence. C'est de l'[[situated-learning|apprentissage situé]] appliqué au matériau plutôt qu'à l'explication. Les auteurs sont aussi explicites sur la limite : les données synthétiques ne peuvent pas enseigner la collecte de données, la mesure ou le plan d'étude, si bien que la pédagogie signature du rameau n'est que partiellement atteignable par cette voie.

## Idées fausses courantes

- **« La satisfaction et le bénéfice perçu indiquent qu'un outil d'IA pour la science des données fonctionne. »** Les étudiants ont massivement utilisé les LLM pour le débogage et les questions de concept et **ont déclaré une satisfaction élevée, tandis que leur bénéfice perçu en matière d'apprentissage profond diminuait au fil du semestre**. La satisfaction s'est maintenue et la trajectoire d'apprentissage auto-évaluée a chuté : aucun des deux chiffres n'est à lui seul le résultat.
- **« Un modèle non restreint vaut un tuteur guidé. »** Le gain venait de l'entraînement à l'étayage — une instruction explicite sur les indices par étapes et la vérification — qui a battu le simple accès au même modèle en performance autonome et en calibrage de l'auto-évaluation. C'est l'accompagnement, et l'entraînement à s'en servir, qui portaient l'effet.
- **« Se prémunir contre la fourniture de réponses suffit. »** Un tuteur propre au cours, sur une API hébergée, conçu pour orienter plutôt que fournir des réponses, a été adopté par **76% à 84%** des étudiants de premier cycle en psychologie pendant les semaines comptant pour un cours de programmation R d'un semestre. C'est une adoption, non la preuve que la protection a produit un apprentissage : la protection au niveau de l'invite est un levier parmi d'autres et ne produit pas à elle seule de l'apprentissage.
