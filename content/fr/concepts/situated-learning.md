---
title: Apprentissage situé
created: "2026-08-16T09:22:41-04:00"
updated: "2026-12-17T13:44:20-05:00"
type: concept
foundations: [ai-education, learning-design]
pedagogy: [constructivist, experiential-learning, learning-theories, situated-learning, sociocultural-learning]
confidence: high
connected_concepts: [learner-identity, learning-theories, constructivist, experiential-learning, embodied-learning, distributed-cognition, collaborative-learning, adaptive-learning, personalized-learning, teacher-role, learning-design, ai-education, virtual-and-augmented-reality]
connected_articles: [ai-cosmos-agentic-infrastructure-situated-learning-2026, vargas-situated-learning-ai-review-2024, genai-educational-outcomes-meta-analysis, li-ai-science-situated-learning-teachers-2025, raffaghelli-situated-ai-ethics-2026, vargas-ai-catalyst-situated-learning-2026, yasar-llms-iterative-pedagogical-design-2026, yan-domain-grounded-heritage-chatbot-2026, sun-responsibility-orientations-professional-judgment-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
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
translation_of: concepts/situated-learning
source_updated: "2026-12-15T20:30:00-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **L'apprentissage situé** — la théorie, ancrée dans les travaux du début des années 1990 de Lave et Wenger (1991), selon laquelle l'apprentissage n'est pas un acte isolé et décontextualisé, mais se produit par la participation à des activités, des contextes et des cultures authentiques. La connaissance est co-construite par les [[learners|apprenants]] et leurs pairs au sein de [[collaborative-learning|communautés de pratique]], et les novices apprennent par la participation périphérique légitime — absorbant la culture, le langage et les pratiques des membres experts à mesure qu'ils se déplacent de la périphérie vers le centre d'une communauté. L'accent porte sur l'apprentissage par l'action dans des situations du monde réel, où l'[[assessment|évaluation]] émerge de la tâche elle-même plutôt que d'en être séparée.

## Questions à examiner

- Pensez à quelque chose que vous savez réellement bien faire — une compétence, un métier, un artisanat. L'avez-vous surtout appris d'un enseignement abstrait ou en participant à une communauté réelle qui faisait cette chose ? Qu'est-ce que cela suggère de l'endroit où vit réellement la connaissance ?
- Lave et Wenger décrivent des novices qui apprennent par la « participation périphérique légitime » — en commençant à la lisière d'une communauté de pratique et en se déplaçant vers l'intérieur. Où avez-vous observé (ou été) un tel nouveau venu, et qu'est-ce qui lui a permis de passer de la périphérie au centre ?
- Si la connaissance est « située » dans des contextes authentiques, qu'est-ce que cela implique pour la classe traditionnelle, qui sépare délibérément l'apprentissage des situations du monde réel — et pour les outils d'IA conçus pour délivrer des contenus décontextualisés ?
- Comment un système adaptatif ou une simulation pourraient-ils ancrer l'apprentissage dans une pratique authentique plutôt que de le sortir du contexte ?
- Quels obstacles la [[research-methods-aied|recherche]] dit-elle se dresser sur la voie d'un apprentissage conduit par l'IA situé dans des contextes réels, et lesquels avez-vous vus dans votre propre institution ?

## Introduction

L'apprentissage situé est l'une des théories de l'activité et du contexte au sein des [[learning-theories|théories de l'apprentissage]]. Il reprend les thèmes vygotskiens de la construction sociale, mais y ajoute un fort accent sur l'intégration intime du « faire » et de l'« apprendre », et sur l'importance des communautés de pratique. Comme posture éducative, il affronte la scolarisation traditionnelle et standardisée en mettant au premier plan le contexte [[sociocultural-learning|socioculturel]] de l'apprenant comme élément clé de l'acquisition de compétences et de l'appropriation de connaissances pertinentes pour sa réalité.

Dans la littérature sur l'[[ai-education|IA dans l'éducation]], l'apprentissage situé importe parce qu'il fournit une lentille de conception pour l'IA : les [[adaptive-learning|systèmes adaptatifs]], le [[intelligent-tutoring|tutorat intelligent]] dans des scénarios authentiques et les [[virtual-and-augmented-reality|simulations]] [[simulation|immersives]] peuvent ancrer l'éducation conduite par l'IA dans des contextes du monde réel, tandis que l'apprentissage situé offre en retour à l'IA un ancrage porteur de sens dans la pratique et la complexité authentiques. Les deux sont largement traités comme complémentaires, la guidance humaine demeurant essentielle à l'ancrage [[ethics|éthique]].

- **Contextualiser la matière elle-même est un geste d'apprentissage situé.** DagFlow-AI génère un jeu de données statistiques construit autour d'un intérêt déclaré par l'étudiant — une étude de cas portait sur l'inquiétude d'une étudiante à propos du changement climatique et de la santé — tout en maintenant fixes les objectifs d'apprentissage et le niveau de compétence ([[arthur-dagflow-agentic-synthetic-data-statistics-2026|Arthur et al., 2026]]). Accorder les *données* à l'apprenant, plutôt que l'explication, traite le contexte de la pratique comme ce qui doit être situé. Les auteurs concèdent la limite : des données synthétiques ne peuvent enseigner la collecte de données, la mesure ou la conception d'étude, si bien que le contexte est réel pour l'apprenant mais pas pour le monde.

## L'apprentissage situé comme lentille de conception pour l'IA

La recherche traite l'apprentissage situé non pas comme une simple théorie abstraite, mais comme un cadre concret de conception et d'évaluation de l'IA dans l'éducation :

- **Opportunités et obstacles.** Une revue [[meta-analysis-systematic-review|systématique]] PRISMA de 60 articles (trois décennies) constate que l'IA peut augmenter l'apprentissage situé — par des systèmes adaptatifs ajustés aux besoins évolutifs des étudiants, du tutorat intelligent situé dans des scénarios authentiques, l'automatisation des tâches administratives et un soutien aux enseignants fondé sur les données. Les principaux obstacles sont l'apprentissage passif à sens unique de l'école traditionnelle, une emphase excessive sur les résultats prédéfinis, et la connaissance contextuelle limitée des enseignants. La guidance humaine demeure essentielle à l'ancrage éthique. ([[vargas-situated-learning-ai-review-2024|Vargas, 2024]])
- **L'IA comme catalyseur reliant l'éducation à la réalité.** L'IA peut agir comme un *catalyseur* de l'apprentissage situé en reliant l'éducation à la réalité et à des contextes authentiques, en permettant un apprentissage ancré dans des scénarios du monde réel. ([[vargas-ai-catalyst-situated-learning-2026|Vargas and Chiappe, 2026]])
- **Artefacts médiationnels dans l'investigation authentique.** Dans l'[[science-education|apprentissage des sciences]], les outils d'IA ([[virtual-labs|laboratoires virtuels]], simulations, tutorat intelligent) fonctionnent comme des « artefacts médiationnels » qui étendent l'apprentissage situé en permettant des communautés de pratique numériques et le franchissement de frontières entre l'école, le monde réel et les contextes interdisciplinaires — transformant les étudiants de « apprenants de connaissances » en « praticiens scientifiques ». ([[li-ai-science-situated-learning-teachers-2025|Li, 2025]])
- **Évaluation située dans l'apprentissage [[design-based-research|fondé sur la conception]] par la [[pedagogy|pédagogie]].** [[yasar-llms-iterative-pedagogical-design-2026|Yaşar et coll. (2026)]] ont ancré leur étude dans la théorie de l'apprentissage situé et la pédagogie de conception itérative, en évaluant 80 affiches de conception d'étudiants selon les rôles d'enseignant, d'évaluateur par les pairs et d'évaluateur de subventions. Un [[prompt-engineering|incitation]] sensible aux rôles a produit des [[feedback|retours d'information]] évaluatifs qualitativement différents — encourageants et orientés processus de la part des enseignants, bienveillants et conversationnels de la part des pairs, formels et orientés résultats de la part des évaluateurs de subventions — des différences qui étaient épistémiques, et pas seulement stylistiques, mettant au premier plan différents aspects de la pratique de la conception. Cela montre comment une évaluation située et propre à un rôle peut être imitée par un [[llm|LLM]] lorsqu'il est étayé par une [[rubrics|grille]] sémantiquement précise, et comment l'évaluation dans l'apprentissage fondé sur la conception émerge de la tâche authentique et de ses rôles, plutôt que d'en être séparée.
- **Éthique située de l'IA.** Le raisonnement éthique sur l'IA se traite lui aussi au mieux comme *situé* — ancré dans un contexte culturel-historique et écologique plutôt que dans des principes abstraits. ([[raffaghelli-situated-ai-ethics-2026|Raffaghelli, 2026]])
- **Scénarios et actifs réutilisables comme infrastructure.** [[ai-cosmos-agentic-infrastructure-situated-learning-2026|AI Cosmos (2026)]] opérationnalise l'apprentissage situé sous forme de scénario — objectif, agents spécialisés par rôle, connaissances interrogeables et un banc de travail à état — plus une mémoire d'actifs qui conserve les enregistrements de processus et les traces d'expérience avec leur provenance, afin que les scénarios ultérieurs puissent retrouver une pratique antérieure. Deux essais randomisés préenregistrés à trois bras ont trouvé un avantage de 7,0 points de gain d'apprentissage sur un assistant standard en raisonnement juridique (d = 0,56) et une part plus grande atteignant la maîtrise critériée en programmation compétitive (68 % contre 45 %), tandis qu'inviter le même modèle à jouer le rôle d'un enseignant ne produisait aucun bénéfice détectable. C'est un test rare de l'affirmation selon laquelle la situation et l'espace de travail portent davantage de l'apprentissage que l'explication conversationnelle.
- **Le jugement professionnel se comporte comme un acte situé plutôt que comme un trait stable.** Sun (2026) a demandé à 487 enseignants du primaire et du secondaire de juger quatre vignettes d'enseignement avec l'IA générative pour leur pertinence professionnelle, puis pour leur intention d'agir, produisant 1 948 observations appariées. Dans cet échantillon, 453 enseignants (93,0 %) ont changé de jugement au moins une fois, avec une variance de 0,693 entre enseignants et de 0,628 en leur sein ([[sun-responsibility-orientations-professional-judgment-2026|Sun, 2026]]). Une orientation générale à la responsabilité ne prédisait pas le jugement au niveau du cas (b = −0,033), tandis que l'intégrité professionnelle le prédisait (b = 0,289), ce qui soutient un enseignement du jugement par les cas plutôt que par les dispositions.

L'apprentissage situé se relie étroitement à l'[[embodied-learning|apprentissage incarné]] (tous deux soulignent l'ancrage de la cognition dans le contexte et l'action), à la [[distributed-cognition|cognition distribuée]] (apprentissage réparti entre les personnes, les outils et les contextes), à l'[[experiential-learning|apprentissage expérientiel]] et à la théorie [[constructivist|constructiviste]]. Dans l'éducation à l'IA, il fonde la critique de l'apprentissage décontextualisé et désincarné : une conception de l'IA qui garde les apprenants ancrés dans la pratique authentique préserve la dimension située qu'exige un apprentissage durable.

- **Ancrer le savoir comme couche située d'un guide conversationnel.** Un [[conversational-ai|chatbot]] GPT-4o ancré dans une base de données curatée du patrimoine industriel de Huwei Sugar Town — éléments marquants, résumés historiques et matériel d'entretien — a été mieux noté que l'application mobile ChatGPT par 186 [[higher-ed|étudiants universitaires]]. Il a surpassé le système généraliste sur l'ancrage culturel et la crédibilité (ΔM = 0,65, dz = 0,78), l'interprétation locale (ΔM = 0,56, dz = 0,77) et l'apprentissage perçu du patrimoine (ΔM = 0,51, dz = 0,66), sans différence significative d'[[usability-research|utilisabilité]] ([[yan-domain-grounded-heritage-chatbot-2026|Yan, 2026]]). Ce que la couche située apportait était une connectivité interprétative dans un lieu dont le sens réside dans les relations entre une usine, sa voie ferrée à écartement réduit et les quartiers résidentiels de la ville. L'étude a toutefois mesuré la perception plutôt que l'apprentissage, et a comparé deux applications déployées plutôt que d'isoler l'ancrage lui-même.

## Implications pour la pratique

- Les enseignants peuvent tester l'authenticité d'une tâche en se demandant si les personnes qui font ce travail accepteraient le résultat, et non par le degré d'élaboration du scénario ou de son cadrage.
- Les concepteurs d'évaluations peuvent formuler le critère de réussite autour de ce que les praticiens de cette communauté accepteraient, ce qui diffère d'une grille de classe.
- Les concepteurs de programmes peuvent séquencer les tâches de classe de sorte que la contribution d'un apprenant soit réellement utilisée par quelqu'un au-delà de la note, ce qui sépare la participation d'une périphérie simulée.
- Les développeurs pédagogiques peuvent concevoir des séances par cas où les enseignants jugent des dilemmes concrets et voient comment leurs jugements changent, plutôt que de filtrer selon une orientation générale à la responsabilité.
- Les concepteurs pédagogiques peuvent construire des activités qui obligent les apprenants à parcourir tout le cycle de choisir, construire et tester un modèle, plutôt que de s'arrêter à une étape.
- Les chercheurs peuvent traiter le scénario et son espace de travail comme l'intervention, car un essai contrôlé a montré que l'environnement situé portait plus d'apprentissage que le fait d'inviter le même modèle à jouer le rôle d'un enseignant.

## Idées fausses courantes

- **« L'apprentissage situé signifie ajouter un scénario réaliste à une leçon abstraite. »** L'affirmation de la théorie est plus forte qu'un habillage contextuel : l'apprentissage est constitué par la participation à une communauté de pratique, et ce qui est appris est ce que cette participation rend possible. Un exemple travaillé auquel on accole un habillage professionnel enseigne encore l'exemple, non la pratique.
- **« L'authenticité est une propriété de la tâche. »** L'authenticité est une relation entre l'activité et le travail légitime d'une communauté réelle. Une tâche peut être élaborée et rester scolaire dans sa forme — évaluée par un enseignant, pour une note, sans conséquence dans le monde qu'elle prétend représenter.
- **« Une évaluation qui émerge de la tâche signifie l'absence d'évaluation. »** Cela signifie que le critère est celui de la communauté, non celui de la classe : le travail est-il acceptable pour les personnes qui font ce travail. C'est une norme différente et généralement plus stricte qu'une grille.
- **« L'apprentissage en situation de travail (apprenticeship) exige un cadre physique. »** Le mécanisme est la participation périphérique légitime — passer du bord d'une pratique vers son centre avec une responsabilité réelle. Les cadres en ligne et simulés peuvent la soutenir ou peuvent simuler la périphérie sans jamais accorder de participation, et la différence tient à ce que la contribution de l'apprenant soit réellement utilisée.
