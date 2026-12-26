---
connected_resources: [matt-pocock-skills]
title: Apprentissage autodirigé
created: "2026-08-20T06:35:00-04:00"
updated: "2026-12-25T23:03:30-05:00"
type: concept
foundations: [agency]
pedagogy: [lifelong-learning, motivation, self-efficacy, self-regulated-learning]
technology: [generative-ai]
level: [higher ed, adult learning]
confidence: high
connected_concepts: [self-regulated-learning, agency, self-efficacy, motivation, metacognition, cognitive-offloading, ai-misuse-learning-harm, ai-literacy, adult-learning, lifelong-learning, higher-ed]
connected_articles: [scherer-self-directed-genai-use-secondary-2026, genai-thoughtless-use-self-directed-learning-2026, ai-lifelong-learning-policy, self-directed-growth-generative-ai-learning-analytics, genai-educational-outcomes-meta-analysis, andragogy-cognitive-delegation-genai-2026, kim-ai-andragogy-2026, an-goel-self-directed-modeling-2026, llm-goal-selection-self-directed-learning-2026, ma-ai-medical-education-lmic-2026, wang-genai-self-directed-learning-hci-2026, lee-craft-scaffolding-self-directed-learning-2026, pereira-genai-adoption-heis-curriculum-pedagogical-practice-2026, alakabawy-genai-self-directed-learning-design-thinking-2026, eyal-self-regulated-self-determined-learning-2026, newfield-ethical-equitable-heutagogy-integrating-support-2026, broza-high-low-heutagogy-orientations-mathematics-2026, magwa-scaffolding-tool-self-directed-learning-2026, achuthan-learner-autonomy-meta-analysis-self-2026]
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
translation_of: concepts/self-directed-learning
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
source_updated: "2026-12-21T20:32:50-05:00"
contributors: [editor]
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **L'apprentissage autodirigé (SDL)** — le processus par lequel les [[learners|apprenants]] prennent l'initiative et la responsabilité de diagnostiquer leurs propres besoins d'apprentissage, de fixer des objectifs, d'identifier des ressources, de choisir et de mettre en œuvre des stratégies, et d'évaluer les résultats, souvent avec une structure externe limitée. À l'ère de l'IA, l'apprentissage autodirigé est à la fois un résultat clé (l'usage de l'IA soutient-il ou érode-t-il la capacité des apprenants à diriger leur propre apprentissage ?) et une vulnérabilité (la commodité de l'IA générative peut miner l'autonomie même et l'[[self-efficacy|auto-efficacité]] que l'apprentissage autodirigé exige).

## Questions à examiner

- L'apprentissage autodirigé signifie diagnostiquer ses propres besoins, fixer des objectifs et évaluer les résultats avec une structure externe limitée. Avant de lire, à quel point êtes-vous réellement à l'aise pour diriger votre propre apprentissage — et un outil d'IA vous a-t-il déjà rendu *moins* capable de le faire, sans que vous le remarquiez ?
- L'apprentissage autodirigé est à la fois un résultat espéré et une vulnérabilité : la commodité de l'IA générative peut éroder l'autonomie et l'auto-efficacité mêmes que l'apprentissage autodirigé exige. Pourquoi un outil qui vous donne des réponses instantanées rendrait-il *plus difficile* le fait de diriger votre propre apprentissage par la suite ?
- On a constaté que l'usage irréfléchi de l'IA générative — adopter des sorties sans [[critical-thinking|évaluation critique]] — nuit à l'apprentissage autodirigé à la fois directement et en érodant l'auto-efficacité et la motivation. Vous souvenez-vous d'un moment où vous avez accepté une réponse d'IA sans l'évaluer ? Qu'est-ce que cela vous a coûté, si tant est que cela vous ait coûté quelque chose ?
- L'apprentissage autodirigé et l'apprentissage autorégulé (SRL) sont étroitement apparentés mais distincts : l'apprentissage autorégulé concerne la [[regulation|régulation]] de l'apprentissage sur le moment, tandis que l'apprentissage autodirigé concerne la responsabilité d'ensemble dans le temps. Où voyez-vous, dans votre propre pratique, la frontière entre « gérer cette tâche » et « diriger mon propre apprentissage » ?
- Le préjudice de l'usage irréfléchi de l'IA a frappé la motivation plus durement chez certains étudiants et l'auto-efficacité plus durement chez d'autres. Si l'érosion de ces ressources psychologiques est inégale selon les apprenants, quelle préoccupation d'[[equity-in-ai-education|équité]] cela soulève-t-il quant à savoir qui perd le plus à la commodité de l'IA ?
- Fixez-vous un objectif avant de lire : nommez un objectif d'apprentissage que vous poursuivez actuellement surtout par vous-même, une manière dont un outil d'IA vous y aide et une manière dont il pourrait discrètement vous en retirer la direction.

## Introduction

L'apprentissage autodirigé est un proche voisin de l'[[self-regulated-learning|apprentissage autorégulé (SRL)]], non un synonyme. Là où l'apprentissage autorégulé met l'accent sur la régulation cognitive, motivationnelle et comportementale de l'apprentissage sur le moment (planification, surveillance, contrôle, réflexion), l'apprentissage autodirigé met l'accent sur la responsabilité d'ensemble de l'apprenant pour la direction et la gestion de son propre apprentissage dans le temps, souvent dans des contextes informels ou choisis par lui. L'apprentissage autodirigé est fondateur de l'[[adult-learning|apprentissage des adultes]] et de l'[[lifelong-learning|apprentissage tout au long de la vie]], et c'est une théorie de premier plan dans l'enseignement à distance et l'[[online-teaching-and-learning|éducation en ligne]], où les apprenants doivent soutenir leur autonomie sans horaire de cours. L'apprentissage autodirigé devient aussi de plus en plus *traitable* par l'étude empirique : en analysant les parcours de clics de 315 apprenants en ligne qui ont construit 822 modèles dans VERA, [[an-goel-self-directed-modeling-2026|An, Hammock et Goel (2025)]] ont identifié trois signatures comportementales de l'autodirection — Observation, Construction et Exploration. Ils ont aussi constaté que les apprenants progressaient de la construction pratique vers une Exploration plus complète, menée par des hypothèses, tandis que l'Observation persistait à travers toutes les phases, montrant que le degré et le type d'autonomie que les apprenants exercent dans une tâche en ligne non structurée peuvent être distingués à partir de leurs seules données de traces.

## Comment l'IA générative remodèle l'apprentissage autodirigé

Le soutien par l'IA améliore substantiellement l'apprentissage autorégulé et autodirigé, mais les gains de régulation cognitive et métacognitive sont modérés et les gains de réussite modestes. [[achuthan-learner-autonomy-meta-analysis-self-2026|Achuthan (2025)]] a regroupé des études contrôlées et codé les résultats par dimensions et par phases plutôt qu'en un score unique. La prévision et l'autoréflexion s'amélioraient, la régulation comportementale non, et les outils conversationnels ou interactifs produisaient des effets significatifs là où les outils instructionnels et adaptatifs n'en produisaient pas. L'auteur explique cette scission par ce qu'un outil peut observer à l'intérieur d'une tâche numérique. La plupart des études reposaient sur l'auto-déclaration et inféraient la médiation à partir des résultats.

L'IA générative peut agir comme un étai toujours disponible dans l'enseignement à distance, mais le bénéfice perçu peut dépasser la profondeur de l'apprentissage. [[magwa-scaffolding-tool-self-directed-learning-2026|Magwa (2026)]] rapporte une étude de cas instrumentale au campus de Masvingo de l'Université ouverte du Zimbabwe, à partir d'entretiens avec des enseignants et un coordinateur d'assurance qualité ainsi que de groupes de discussion d'étudiants. Les participants décrivaient trois fonctions : un soutien personnalisé à l'apprentissage, une rétroaction instantanée, et une réflexion et une fixation d'objectifs fondées sur les données. L'auteur lit cela comme une médiation dans la zone de développement proximal et avertit que les preuves reposent sur des perceptions plutôt que sur un apprentissage observé. Un seul campus régional et un échantillonnage par choix raisonné bornent les conclusions.

Les orientations vers l'apprentissage auto-déterminé peuvent façonner la mesure dans laquelle les futurs enseignants utilisent l'IA. [[broza-high-low-heutagogy-orientations-mathematics-2026|Broza et coll. (2026)]] ont interrogé 78 futurs enseignants de mathématiques d'une école normale israélienne et les ont regroupés sur quatre dimensions de l'héutagogie. Un profil plus large à forte héutagogie associait un fort sentiment d'efficacité en résolution de problèmes à une forte cybergogie, tandis que le profil faible obtient les scores les plus élevés en réflexion et en apprentissage autodirigé. L'usage académique fréquent de l'IA générative plus que doublait la probabilité d'appartenir au profil élevé après contrôles. Les auteurs lisent les environnements riches en IA comme susceptibles de soutenir l'agentivité de l'apprenant, à partir d'un petit échantillon corrélationnel.

L'héutagogie prolonge l'agentivité de l'apprenant jusque dans les choix de conception de l'IA. [[newfield-ethical-equitable-heutagogy-integrating-support-2026|Newfield (2026)]] soutient que l'apprentissage auto-déterminé recadre l'enseignement autour d'apprenants qui fixent leurs propres finalités, et passe en revue comment l'IA peut étendre ou éroder cette agentivité dans le primaire et le secondaire, la formation professionnelle et technique, et la formation des adultes. Le tutorat intelligent et les systèmes adaptatifs soutiennent l'agentivité lorsque les recommandations sont explicables, optionnelles et configurables par l'apprenant et que les enseignants gardent leur jugement ; des justifications dissimulées et une surveillance peuvent la restreindre. L'équité, la vie privée, la préparation inégale et les politiques bornent la mise en œuvre. Aucune donnée n'est analysée ; l'appel à une littératie en IA héutagogique est un programme.

La recherche documente les deux faces de la relation entre l'IA générative et l'apprentissage autodirigé.

- **L'IA peut soutenir l'apprentissage autodirigé.** L'[[ai-lifelong-learning-policy|IA et l'apprentissage tout au long de la vie]] et la [[self-directed-growth-generative-ai-learning-analytics|croissance autodirigée avec l'IA générative et l'analytique de l'apprentissage]] montrent que les outils d'IA peuvent [[scaffolding|étayer]] l'investigation indépendante, fournir des ressources à la demande et personnaliser les parcours d'apprentissage de manières qui renforcent l'autonomie de l'apprenant. Les [[genai-educational-outcomes-meta-analysis|preuves méta-analytiques]] sur les résultats éducatifs de l'IA générative et l'[[conversational-ai-informal-learning|IA conversationnelle dans l'apprentissage informel]] suggèrent un potentiel positif lorsque l'IA est utilisée comme une ressource que l'apprenant dirige.
- **Un étayage médié par l'enseignant peut structurer l'autodirection sans la garantir.** Lee et al. (2026) ont élaboré CRAFT au fil d'une étude qualitative multi-cas d'un an portant sur six enseignants du secondaire à Singapour ([[lee-craft-scaffolding-self-directed-learning-2026|Lee et al., 2026]]). Ses cinq étapes — Content, Response, AI and peers, Fusion et reflecT — structuraient la fixation d'objectifs, la génération d'idées et la rétroaction, mais la métacognition et la réflexion restaient sous-développées sans une médiation délibérée de l'enseignant.
- **Les apprenants veulent un partenaire de réflexion, non un oracle.** Interrogés, les apprenants adultes voulaient que l'IA suscite la [[reflection|réflexion]] et vérifie plutôt qu'elle ne fournisse des réponses, et qu'elle les laisse maîtres de l'[[recommender-systems-and-learning-paths|parcours d'apprentissage]] plutôt qu'elle ne le prescrive ([[kim-ai-andragogy-2026|Kim et coll. (2026)]]).

- **Déléguer le choix de l'objectif n'est pas la même chose que le soutenir.** Fixer l'objectif est l'acte central de l'apprenant, et les données probantes de benchmark disent que les modèles le font autrement. Face à 175 humains, GPT-5, Claude Sonnet 4.5 et Qwen3 32B ont re-sélectionné l'objectif précédent dans 0,93, 0,93 et 0,94 des essais, contre 0,54 ± 0,18 pour les personnes. L'entropie des objectifs était de 0,12 à 0,20 contre 1,67 ± 0,14, et les invites de chaîne de raisonnement comme de persona n'ont pas comblé l'écart. Un système qui propose quoi apprendre ensuite reproduit une recherche plus étroite que l'apprenant qu'il représente ([[llm-goal-selection-self-directed-learning-2026|Molinaro et al., 2026]]).
- Lorsque les institutions fournissaient peu, cinq des huit professeurs décrivaient avoir testé des invites seuls, souvent sur un téléphone pendant un cours, et les auteurs lisent ce schéma comme un déficit de formation professionnelle qui transfère le coût d'une nouvelle technologie sur le personnel individuel. L'apprentissage autodirigé est ici une compensation pour une offre absente plutôt qu'un choix de conception soutenant l'autonomie ([[pereira-genai-adoption-heis-curriculum-pedagogical-practice-2026|Pereira et Aparicio, 2026]]).

- **L'usage irréfléchi mine l'apprentissage autodirigé.** [[genai-thoughtless-use-self-directed-learning-2026|Zhao et Gu (2026)]] montrent qu'utiliser l'IA générative sans évaluer ce qu'elle renvoie a nui dans deux directions : cela a directement abaissé l'apprentissage autodirigé des [[undergraduate-education|étudiants de premier cycle]] et a aussi érodé l'[[self-efficacy|auto-efficacité]] et la [[motivation|motivation]] (le modèle expliquait 75,3% de la variance de l'apprentissage autodirigé ; TUGA β = −0,42). L'effet négatif sur la motivation était plus fort chez les étudiants de sexe masculin, et sur l'auto-efficacité plus fort chez les étudiantes. Cela rejoint le risque plus large de [[cognitive-offloading|dépendance excessive]].

- **Le coût de la réponse et le coût de la vérification ne sont pas symétriques, et cet écart est proposé comme le mécanisme de la dérive.** Wang (2026) soutient qu'une interface rend l'obtention de la réponse quasi gratuite tandis que la vérification reste coûteuse, et nomme cet écart asymétrie des coûts d'interaction — temps, opérations et effort subjectif comparés au sein d'une même tâche ([[wang-genai-self-directed-learning-hci-2026|Wang, 2026]]). L'article est une revue narrative de 31 sources sans données propres, et il propose trois propositions falsifiables : un coût de vérification attendu plus élevé augmente l'adoption non vérifiée, une recherche de sources intégrée à l'interface améliore la performance ultérieure sans IA, et les règles d'[[assessment|évaluation]] modèrent le choix. Sa conséquence est que l'érosion siège dans l'interface et dans les règles de notation, et pas seulement dans la volonté de vérifier de l'apprenant.

- **L'évaluation par IA générative peut soutenir l'autodirection sans la porter.** [[alakabawy-genai-self-directed-learning-design-thinking-2026|Alakabawy et coll. (2026)]] ont interrogé 379 étudiants de premier cycle et modélisé cinq composantes de l'apprentissage autodirigé avec la motivation et la pensée design. La plupart des parcours d'évaluation soutenus par l'IA générative suivaient la motivation, mais la composante d'auto-évaluation ne médiatisait pas la voie vers la pensée design, et le modèle ne trouvait aucun lien direct motivation–pensée design. Le résultat sépare le soutien à l'autodirection du résultat de pensée design auquel on l'associe souvent.

- **Usage non guidé à l'échelle d'une population.** Chez 4 062 étudiants de 136 [[k-12|établissements secondaires]] allemands, l'usage de l'IA générative pour accomplir des tâches et l'usage orienté vers l'apprentissage ont tous deux augmenté au cours d'une année scolaire (d = 0,35 et 0,33), seuls 5% des étudiants n'ayant jamais utilisé les outils ; un niveau de réussite antérieur plus faible prédisait un usage ultérieur plus important dans les six matières, mais aucune des deux formes d'usage ne prédisait la réussite ultérieure ([[scherer-self-directed-genai-use-secondary-2026|Scherer et coll. (2026)]]).

- **Les outils polyvalents servent d'aides à l'étude autodirigée.** Dans une [[meta-analysis-systematic-review|revue de portée]] sur l'IA en [[medical-education|formation médicale]] dans les pays à revenu faible et intermédiaire, les apprenants des contextes à revenu intermédiaire inférieur et supérieur employaient ChatGPT, Google Bard et Perplexity pour l'apprentissage autodirigé, l'analyse de scénarios de cas, la génération d'items, les tâches langagières et la communication éducative ([[ma-ai-medical-education-lmic-2026|Ma et coll. (2026)]]). Les apprenants des pays à faible revenu se tournaient vers des outils conversationnels accessibles comme Snapchat AI pour les devoirs, la préparation d'examens et la rédaction académique.

- **Décharge cognitive et délégation.** L'[[andragogy-cognitive-delegation-genai-2026|andragogie et la délégation cognitive]] et l'[[learning-by-chatting-genai-impact|apprentissage par conversation avec l'IA générative]] examinent comment les apprenants peuvent déléguer à l'IA un travail cognitif de manières qui contournent le traitement exigeant que l'apprentissage autodirigé requiert — un mode de défaillance d'outils par ailleurs favorables à l'autonomie. L'[[critical-thinking-genai-scaffolding|étayage de la pensée critique avec l'IA générative]] et l'[[test-driven-ai-assisted-learning|apprentissage assisté par IA mené par les tests]] modélisent des conceptions plus productives.

## La distinction SDL-SRL dans la pratique

Parce que l'apprentissage autodirigé met l'accent sur la direction initiée par l'apprenant, les interventions visant à le protéger se concentrent sur la préservation de l'[[agency|agentivité]] et de l'auto-efficacité plutôt que sur la simple régulation du comportement sur le moment. Les preuves que l'usage irréfléchi de l'IA érode la motivation et l'auto-efficacité — les ressources psychologiques dont dépend l'apprentissage autodirigé — suggèrent que promouvoir l'[[ai-literacy|usage responsable de l'IA]] n'est pas seulement une question d'intégrité, mais une question développementale : protéger la capacité des étudiants à diriger leur propre apprentissage.

[[eyal-self-regulated-self-determined-learning-2026|Eyal et Koloshi-Minsker (2026)]] ajoutent une distinction héutagogique à cette frontière SDL–SRL. Dans une analyse secondaire qualitative de 304 unités de réflexion issues de 75 enseignants en formation initiale dans un cours asynchrone, la plupart des apprenants régulaient leur travail à l'intérieur d'une structure définie par l'enseignant tout en dépendant encore de lui pour les objectifs, les parcours, les produits et les critères d'évaluation. Ils cartographient ces écarts sur des rôles d'étai d'IA générative différenciés — planificateur stratégique, tuteur socratique, pair simulé et coach de résilience — et traitent le cadre comme un produit de conception plutôt que comme une preuve testée.

## Recherche sur l'étayage à l'extraction par l'IA pour l'apprentissage fondé sur la recherche

- **L'extraction par l'IA comme étayage de l'apprentissage fondé sur la recherche.** An et collègues (2026) conçoivent un système d'extraction d'information alimenté par l'IA qui convertit les publications de recherche en jeux de données structurés et traçables, afin de soutenir l'achèvement des mémoires de premier cycle en [[stem-education|STEM]], positionné comme un **étayage épistémique** qui permet d'inspecter les relations preuves-affirmation tout en réduisant les exigences de manipulation de données de bas niveau. Dans un pilote [[mixed-methods-research|de méthodes mixtes]] de 20 étudiants portant sur 80 documents, les étudiants ont extrait plus de 90% des paramètres visés, le temps [[self-report-measures|auto-déclaré]] de revue de littérature a chuté d'environ 65%, et leur capacité à identifier les variables influentes a augmenté de 50% — ce qui soutient l'idée que l'[[generative-ai|IA]] peut rééquilibrer la [[cognitive-load-theory|charge cognitive]] vers un raisonnement de recherche autodirigé d'ordre supérieur, plutôt que vers la synthèse de routine.

## Implications pour la pratique

**Pour les enseignants**

- Distinguez ce que vous développez : la régulation en séance ou la responsabilité dans le temps. Les deux exigent des conceptions différentes, et améliorer l'une ne produit pas l'autre.
- Protégez les décisions qui constituent l'autodirection — quoi apprendre, comment juger le progrès, quand changer de cap — même là où l'IA pourrait les prendre. Les déléguer supprime la pratique.
- Enseignez l'évaluation en même temps que l'usage, puisque l'adoption irréfléchie des productions est le mécanisme documenté par lequel l'IA générative mine l'autodirection.

**Pour les développeurs**

- Rendez les décisions de l'apprenant visibles et révisables plutôt que fixées par défaut. Un système qui fournit toujours la direction la fournit à la place de la compétence en développement.
- Installez des points de réflexion où l'apprenant énonce son objectif et ses preuves, afin que la direction reste la sienne.

**Pour les chercheurs**

- Précisez quel construit une intervention visait ; les résultats d'autodirection et d'autorégulation ne doivent pas être employés indifféremment.

## Idées fausses courantes

**« L'apprentissage autodirigé et l'apprentissage autorégulé sont le même construit. »** Ils opèrent à des échelles de temps différentes : l'autorégulation concerne la régulation de l'apprentissage dans l'instant, tandis que l'autodirection concerne la responsabilité d'ensemble dans le temps — choisir quoi apprendre, fixer l'objectif et tenir la direction sur des mois. Une intervention qui améliore la régulation moment après moment n'a pas besoin de produire un apprenant autodirigé, et un étudiant peut être autodirigé sur un programme entier tout en se régulant mal dans une séance.

**« L'IA facilite l'apprentissage autodirigé parce qu'elle fournit de la structure. »** Elle peut supprimer l'exercice de la compétence. [[genai-thoughtless-use-self-directed-learning-2026|Zhao et Gu (2026)]] montrent que l'**usage irréfléchi de l'IA générative — adopter les productions sans évaluation critique — compromet significativement l'autodirection**. On pratique la direction de son propre apprentissage en prenant les décisions que l'IA générative peut désormais prendre à votre place : un assistant qui fournit toujours la direction la fournit donc à la place de la compétence.

**« La non-utilisation de l'IA indique un manque d'accès. »** Parmi les étudiants qui ne l'utilisent pas, la raison déclarée est souvent un choix pédagogique positif — vouloir faire le travail soi-même — plutôt qu'un obstacle. Lire la non-utilisation comme un déficit décrit mal une position qui, dans les données de l'[[student-experience|expérience étudiante]], est raisonnée.

**« L'autodirection signifie travailler seul. »** Elle signifie posséder la direction, ce qui peut s'exercer dans un environnement hautement étayé. Le trait distinctif est qui fixe et ajuste l'objectif, non la disponibilité d'une aide.
