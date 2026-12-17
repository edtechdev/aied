---
title: Apprentissage par problèmes
created: "2026-08-20T06:55:00-04:00"
updated: "2026-12-17T13:44:20-05:00"
type: concept
foundations: [critical-thinking]
pedagogy: [active-learning, collaborative-learning, scaffolding]
technology: [generative-ai]
discipline: [medical education, engineering education]
level: [higher ed]
confidence: high
connected_concepts: [project-based-learning, case-based-learning, active-learning, collaborative-learning, scaffolding, critical-thinking, metacognition, cognitive-offloading, authentic-assessment, generative-ai, ai-literacy, medical-education, engineering-education, higher-ed, productive-failure]
connected_articles: [chen-pbl-pjbl-genai-meta-analysis-2026, pbl-structural-conditions-ai-2026, educators-engagement-ai-pbl-review-2026, genai-simulate-patient-history-pbl-2026, learn-framework-responsible-genai-pbl-2026, ai-enhanced-pbl-chatgpt-scaffolding-2026, pbl-biomedical-engineering-genai-2026, ai-pbl-computational-thinking-2026, genai-counter-learner-groupthink-2025, dai-chatbots-problem-posing-primary-2026, jiang-chatgpt-inquiry-steam-review-2026, kim-ai-productive-failure-adult-2026, puech-pedagogical-steering-llm-productive-failure-2025, rhaimi-productivemath-2025, genai-scenario-based-healthcare-education-2026, chen-osman-preservice-physics-tpack-ctd-pbl-2026, facilitator-vs-ai-mediated-pbl-pharmacology-2026]
connected_faqs: [ai-help-hurt-collaborative-learning]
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
translation_of: concepts/problem-based-learning
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
source_updated: "2026-12-15T07:57:47-05:00"
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **L'apprentissage par problèmes (ABP)** — une pédagogie centrée sur l'apprenant dans laquelle les étudiants acquièrent des connaissances et des compétences en travaillant à comprendre et à résoudre un problème réaliste, souvent mal structuré, un facilitateur guidant l'investigation plutôt qu'en dispensant l'enseignement. À l'ère de l'IA, les caractéristiques structurelles de l'ABP — l'investigation guidée par le problème, la [[collaborative-learning|construction collaborative des connaissances]], la facilitation plutôt que l'enseignement et la [[reflection|réflexion métacognitive]] — se révèlent être précisément les conditions dans lesquelles l'intégration de l'[[generative-ai|IA générative]] devient éducativement productive plutôt que substitutive.

## Questions à examiner

- Dans l'apprentissage par problèmes, le *problème* est le moteur du [[curriculum-design|programme]] — et non une illustration de contenus enseignés ailleurs. Vous souvenez-vous d'un moment où vous avez appris quelque chose en profondeur parce que vous résolviez d'abord un véritable problème ?
- Les caractéristiques de l'ABP (investigation guidée par le problème, collaboration, facilitation, réflexion) sont exactement les conditions dans lesquelles l'IA devient un partenaire productif plutôt qu'un raccourci. Pourquoi cela pourrait-il être ?
- L'IA rompt le lien entre un artefact remis et l'effort qui l'a produit — le problème de « l'artefact comme substitut ». En quoi évaluer le processus plutôt que seulement le produit aide-t-il, et qu'est-ce qui rend le processus [[assessment|d'évaluation]] difficile ?
- L'ABP est né dans la formation médicale en partie parce que la compétence professionnelle exige un jugement adaptatif, non une exécution routinière. Quelle est la différence entre les deux, et en quoi l'IA change celle des deux que nous entraînons ?
- Si une IA peut aujourd'hui rendre les « problèmes pervers » et les cas complexes du monde réel accessibles à davantage d'étudiants, que peut-on perdre lorsque le défi devient plus facile à atteindre ?
- Où une IA, dans un dispositif d'ABP, devrait-elle tracer la frontière entre donner un problème, un indice ou une réponse ? Qu'est-ce qui détermine laquelle de ces trois actions est la bonne à un moment donné ?

## Introduction

L'ABP est né dans la formation médicale (Université McMaster, années 1960) et s'est depuis diffusé aux [[medical-education|professions de santé]], au génie et à l'[[k-12|enseignement primaire et secondaire]]. L'apprenant assume la responsabilité de diagnostiquer ses besoins d'apprentissage, d'identifier des ressources et de construire des solutions, tandis que le facilitateur étaye le processus. La thèse distinctive de l'ABP est que le *problème* est le moteur du curriculum — non une illustration de contenus enseignés ailleurs, mais le contexte dans lequel ces contenus sont appris.

[[ngambi-ai-learning-ecosystems-domino-framework-2026|Ng'ambi et van der Merwe (2026)]] offrent une comparaison directe : dix conversations fondées sur les problèmes ont soutenu le dialogue et atteint une explication plus profonde, tandis que trente conversations procédurales structurées se sont effondrées en demande-réponse-remerciement et se sont arrêtées.

## L'ABP à l'ère de l'IA

La [[research-methods-aied|recherche]] montre que l'ABP est devenu un point focal de la réflexion sur l'intégration productive de l'IA.

- **Les conditions structurelles de l'ABP rendent l'intégration de l'IA productive.** [[pbl-structural-conditions-ai-2026|Rowe (2026)]] soutient que les caractéristiques centrales de l'ABP — investigation guidée par le problème, construction collaborative, facilitation, réflexion [[metacognition|métacognitive]] — sont exactement les conditions dans lesquelles l'IA fonctionne comme un partenaire du [[educational-development|développement professionnel]] plutôt que comme un raccourci qui le contourne. L'alignement est structurel, et non rétrospectif : l'ABP a été conçu autour de ces conditions avant l'existence de l'IA, ancré dans le constat que la compétence professionnelle requiert un jugement adaptatif plutôt qu'une exécution routinière.
- **L'IA relève le plafond de complexité des problèmes.** Le même argument soutient que l'IA élargit la catégorie de problèmes que l'ABP peut traiter, en rendant accessibles aux étudiants des « problèmes pervers » et des cas complexes du monde réel qui leur étaient auparavant inaccessibles.
- **Le problème de l'artefact comme substitut.** L'IA rompt le lien entre un artefact remis et l'[[student-engagement|engagement]] qui l'a produit — un problème auquel l'ABP est bien placé pour répondre, car il évalue le *processus* et la compréhension démontrée, et non seulement le produit. Cela relie l'ABP à l'[[authentic-assessment|évaluation authentique]] et à l'[[process-oriented-assessment|évaluation fondée sur le processus]] ainsi qu'à la littérature sur la [[cognitive-offloading|dépendance excessive]].

La méta-analyse à trois niveaux qui regroupe l'ABP soutenu par l'IA générative avec l'apprentissage par projets maintient la performance de produit et de solution dans un modèle distinct précisément parce qu'elle mesure une production collaborative humain-IA plutôt qu'un apprentissage internalisé. Cette estimation est la plus élevée que rapportent les auteurs de la revue (g = 1,958), tout en ne reposant que sur six études et en portant un intervalle de prédiction approximatif à 95% de [−0,740, 4,656] qui croise le zéro — la [[quantitative-research|forme quantitative]] de la mise en garde sur l'artefact comme substitut évoquée plus haut ([[chen-pbl-pjbl-genai-meta-analysis-2026|Chen et al. 2026]]).

- **ChatGPT comme [[scaffolding|étayage adaptatif]].** [[ai-enhanced-pbl-chatgpt-scaffolding-2026|La Sunra et coll. (2026)]] montrent que ChatGPT, intégré comme étayage adaptatif au sein d'un dispositif d'ABP augmenté par l'IA, améliore la [[critical-thinking|pensée critique]] et l'[[personalized-learning|apprentissage personnalisé]] dans l'enseignement primaire et secondaire (120 élèves de huitième année). L'IA y est traitée comme un soutien interne à l'ABP plutôt que comme une machine à réponses.
- **Un agent injecteur de controverse peut contrer la pensée de groupe.** Un agent d'IA générative, qui prenait la parole à trois moments déterminés d'une séance d'ABP interprofessionnelle, introduisait des perspectives controversées, et les étudiants ont rapporté que le réfuter leur offrait une manière socialement acceptable de s'exprimer, le désaccord stimulant la réflexion même lorsqu'ils rejetaient les réponses de l'agent ([[genai-counter-learner-groupthink-2025|Wiss et coll. (2025)]]).
- **Données quasi expérimentales issues de la formation initiale des enseignants.** [[chen-osman-preservice-physics-tpack-ctd-pbl-2026|Chen et Osman (2026)]] ont comparé un module CTD-ABP assisté par IA de huit semaines à un enseignement conventionnel auprès de 130 enseignants de [[physics-education|physique]] de troisième année de formation initiale (65 par condition), DeepSeek étant utilisé via des gabarits de prompts spécifiques aux tâches comme étayage borné — génération d'idées de leçon, organisation des ressources, comparaison d'explications, invites de [[feedback|rétroaction]] entre pairs et planification de la révision. Chaque sortie de l'IA devait passer une vérification d'exactitude des contenus, de pertinence pédagogique, de faisabilité et d'[[ethics|éthique]] avant d'entrer dans un artefact pédagogique. Le groupe expérimental a rapporté un score post-test plus élevé en [[tpack|TPACK]] (M = 4,04 contre 3,40, d = 1,02) et une [[problem-solving|résolution collaborative de problèmes]] perçue comme supérieure (M = 3,62 contre 3,05, d = 0,88), et les plus forts effets d'interaction portaient sur la construction partagée de connaissances et la régulation sociale — précisément les dimensions du processus collaboratif que l'argument structurel ci-dessus prédit que l'IA devrait renforcer plutôt que court-circuiter. Les auteurs précisent explicitement que l'IA n'a pas été isolée comme variable indépendante : le changement différentiel s'attache à l'ensemble de la condition composée de tâches fondées sur les problèmes, d'une collaboration structurée, d'un étayage par l'[[teacher-role|enseignant]], d'une [[peer-assessment|rétroaction entre pairs]] et d'une révision réflexive, et les deux résultats étaient des perceptions [[self-report-measures|auto-déclarées]] plutôt que des pratiques observées.
- **Les cadres d'usage responsable.** [[learn-framework-responsible-genai-pbl-2026|Uden et Hwang (2026)]] avancent le cadre **LEARN**, informé par les neurosciences ([[lifelong-learning|L'apprentissage tout au long de la vie]], Engagement, Active Processing, Reflection, Neuro-based Design), pour fonder éthiquement l'usage de l'IA générative au sein de l'ABP, en contrant la [[cognitive-offloading|décharge cognitive]] et l'érosion de l'intégrité.
- **Implémentations par domaine.** Les cadres d'ABP en [[engineering-education|génie biomédical]] utilisent l'IA générative pour la synthèse et l'assistance au code avec des paquets de réplication ([[pbl-biomedical-engineering-genai-2026|Nnamdi et coll. 2026]]) ; l'ABP assisté par IA développe la [[computational-thinking|pensée computationnelle]] en [[educational-robotics|robotique éducative]] ([[ai-pbl-computational-thinking-2026|ABP assisté par IA pour la pensée computationnelle]]) ; et des patients virtuels générés par IA générative soutiennent les tutoriels de recueil d'antécédents médicaux ([[genai-simulate-patient-history-pbl-2026|Mool et coll. 2026]]).
- **Synthèse des données probantes.** [[educators-engagement-ai-pbl-review-2026|Amdan et coll. (2026)]] [[meta-analysis-systematic-review|examinent systématiquement]] 50 études (2015–2024) sur l'engagement des éducateurs envers l'IA dans l'ABP, dans un cadre d'[[human-ai-collaboration|interaction humain-machine]].
- **L'IA générative dans l'ABP par scénarios.** [[genai-scenario-based-healthcare-education-2026|Neto et collègues (2026)]] incluent l'apprentissage par problèmes parmi les approches par scénarios de leur revue systématique de l'IA générative dans la formation aux professions de santé, constatant que la [[prompt-engineering|conception de prompts]] fonctionne comme une spécification pédagogique et que la collaboration hybride humain-IA surpasse les approches entièrement automatisées. La revue souligne la nécessité d'un alignement plus fort des contenus générés sur les cadres pédagogiques et de pratiques de prompting plus reproductibles dans les contextes d'ABP.
- **Un retrait progressif transforme le choix final en tâche de jugement.** Dans [[abril-jimenez-human-centred-engineering-genai-2026|Abril-Jimenez et al. (2026)]], 105 étudiants de deuxième année en génie ont utilisé l'IA générative pour explorer un problème et construire des prototypes, puis ont sélectionné une solution avec les outils délibérément restreints et des critères fixés à l'avance. Les auteurs attribuent l'évaluation critique à cette restriction, non à l'outil.

- **L'IA peut porter la transmission des savoirs par le tuteur, mais non la régulation sociale de l'apprentissage en groupe.** Dans une quasi-expérimentation de quatre semaines en pharmacologie, [[facilitator-vs-ai-mediated-pbl-pharmacology-2026|Shetty et Rao (2026)]] ont constaté que l'ABP à médiation par l'IA égalait les gains académiques de l'ABP mené par un facilitateur (p intergroupes = 0,474), tandis que les groupes menés par un facilitateur conservaient des avantages en matière de dynamique de groupe (26,51 contre 24,74, p = 0,035) et de pensée critique (14,75 contre 13,09, p < 0,001).

Des preuves issues des notes d'examen accompagnent désormais ces arguments de conception, dans un dispositif qui ne peut pas isoler l'IA. Dans une étude autocontrôlée portant sur 121 étudiants de quatrième année en médecine d'urgence, les notes d'examen final sur deux phases d'enseignement étaient de 68,97 avec l'ABP assistée par ChatGPT contre 60,23 avant, soit une différence moyenne de 8,74 (IC à 95 % 7,16–10,31), et le taux de réussite est passé de 55,4 % à 78,5 % ([[cheng-chatgpt-problem-based-learning-emergency-medicine-2026|Cheng et coll., 2026]]). Les auteurs sont explicites : l'ABP et ChatGPT sont entrés ensemble, dans un ordre fixe et sur des sujets différents : le gain s'attache donc à la condition entière plutôt qu'au modèle.

## L'ABP comparé aux pédagogies voisines

L'ABP est étroitement apparenté à l'[[project-based-learning|apprentissage par projets]] — tous deux sont centrés sur l'apprenant et mus par le problème ou le contexte — mais l'ABP se centre sur un *problème* mal structuré dont la solution exige une investigation et une construction de connaissances, là où l'apprentissage par projets se centre sur la production d'un *artefact* ou d'un projet tangible. L'ABP est également proche de l'apprentissage par cas et de l'[[inquiry-based-learning|apprentissage par investigation]], qui partagent la structure guidée par le problème et menée par la facilitation. L'argument structurel en faveur d'une intégration productive de l'IA vaut pour toute pédagogie partageant ces caractéristiques, et non pour la seule ABP.

[[case-based-learning|L'apprentissage par cas]] est le voisin le plus proche : il part d'un cas préparé et d'une cible pédagogique définie, tandis que l'ABP laisse le problème plus ouvert et l'investigation davantage menée par l'étudiant.

## Pourquoi l'ABP importe pour l'intégration de l'IA

Parce qu'il met au premier plan le processus, la collaboration et la compréhension démontrée plutôt que la production d'artefacts, l'ABP est un terrain naturel pour l'[[ai-literacy|usage responsable de l'IA]] : les étudiants apprennent *avec* l'IA comme partenaire plutôt que *de* l'IA comme substitut. Le rôle du facilitateur et la conception du problème deviennent les leviers qui déterminent si l'IA soutient l'apprentissage ou le supplante — les mêmes préoccupations de [[human-in-the-loop-ai|supervision humaine]] et de conception de l'évaluation qui reviennent dans tout le domaine.

### L'échec productif et l'ABP

L'[[productive-failure|échec productif (PF)]] partage le noyau [[constructivist|constructiviste]] de l'ABP — les [[learners|apprenants]] affrontent les problèmes avant l'enseignement — mais en diffère par la structure : le PF retient délibérément l'enseignement et l'étayage jusqu'à *ce que* les apprenants aient lutté pour générer des solutions, là où l'ABP intègre la facilitation tout au long du processus. La littérature de l'ère de l'IA sur le PF éclaire directement la manière dont l'IA devrait se comporter au sein de dispositifs fondés sur les problèmes : [[kim-ai-productive-failure-adult-2026|Kim et coll. (2026)]] montrent que l'IA devrait préserver la [[desirable-difficulties|lutte productive]] par un soutien non directif tout au long des phases du PF ; [[puech-pedagogical-steering-llm-productive-failure-2025|Puech et coll. (2025)]] démontrent que des [[llm|tuteurs]] [[intelligent-tutoring|fondés sur les LLM]] peuvent être pilotés pour retenir les réponses et susciter de multiples tentatives de solution ; et [[rhaimi-productivemath-2025|ProductiveMath]] utilise l'IA pour aider à concevoir des problèmes de haute qualité de type PF/ABP. La question de conception — quand l'IA doit donner un problème, un indice ou une réponse — est partagée par les deux [[pedagogy|pédagogies]].


## Implications pour la pratique

Les enseignants peuvent fixer les critères d'évaluation avant que les étudiants n'ouvrent l'IA et retirer l'outil pour la sélection finale, afin que le choix parmi des solutions candidates devienne la tâche évaluée plutôt que la génération d'une solution.

Les enseignants peuvent confier explicitement à un facilitateur la responsabilité de la dynamique de groupe et de la pensée critique lorsqu'une IA porte la transmission du contenu, puisque ce sont les résultats qui n'égalaient pas la condition à médiation par l'IA dans l'essai en pharmacologie.

Les concepteurs pédagogiques peuvent borner l'assistant avec des gabarits spécifiques aux tâches et une étape de vérification, afin que les idées de leçon, ressources ou explications générées doivent passer des contrôles d'exactitude, de pertinence pédagogique et de faisabilité avant d'entrer dans un artefact.

Les concepteurs d'évaluations peuvent noter le journal d'enquête, les prompts, les révisions et les tentatives successives, plutôt que seulement le produit soumis, car un artefact poli ne montre plus l'effort qui l'a produit.

Les concepteurs de programmes peuvent inscrire des tâches partagées de construction de connaissances et de régulation sociale dans la séquence de groupe, puisque l'étude en formation initiale de physique a trouvé ses plus grands effets sur ces dimensions du processus.

Les responsables du développement professionnel des enseignants peuvent former les facilitateurs à juger quand l'assistant doit offrir un problème, un indice ou une réponse, en s'appuyant sur les résultats de l'échec productif selon lesquels un soutien non directif préservait la lutte productive.

## Idées fausses courantes

- **« Les résultats de l'ABP devraient être regroupés avec ceux de l'apprentissage par projets. »** La méta-analyse à trois niveaux maintient **la performance de produit et de solution dans un modèle séparé**, précisément parce qu'elle mesure **la collaboration humain-IA** plutôt que le raisonnement propre de l'apprenant. Les fusionner attribuerait à l'étudiant un artefact produit conjointement.
- **« Les gains collaboratifs sont un effet secondaire de l'usage de l'IA. »** Une étude a trouvé une résolution collaborative de problèmes perçue plus élevée (**M = 3.62 contre 3.05, d = 0.88**) et une résolution partagée de problèmes plus élevée (**3.40, d = 1.02**), avec **les effets d'interaction les plus forts sur la construction partagée de connaissances et la régulation sociale** — les dimensions du processus collaboratif que la conception prédit. Le mécanisme est la collaboration structurée, pas l'outil.
- **« L'ABP avec l'IA fait surtout gagner du temps à l'animateur. »** Les gains mesurables résident dans la qualité du processus, sur des dimensions qui n'existent que lorsque la structure du groupe est conçue pour elles. Une mise en œuvre de l'ABP qui ajoute de l'IA sans structurer la construction partagée de connaissances ne devrait pas attendre le même effet.
