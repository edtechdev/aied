---
title: "Durabilité"
created: "2026-08-28T14:40:00-04:00"
updated: "2026-12-25T23:03:30-05:00"
type: concept
foundations: [ai-education]
technology: [generative-ai]
ethics: [ethics, sustainability]
discipline: [teacher education]
level: [higher ed, k 12]
confidence: high
institutions: [educational-policy-ai, governance]
translation_of: concepts/sustainability
source_updated: "2026-12-21T18:30:43-05:00"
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
connected_concepts: [ethics, governance, ai-education, higher-ed, k-12, teacher-education, teacher-role, learning-design, engineering-education, critical-thinking, cognitive-offloading, agency, open-source, critiques-of-ai-in-education]
connected_resources: [learn-with-ai]
connected_articles: [lim-ai-wearables-environmental-empathy-2024, gillette-partnership-ethics-genai-higher-education-2026, daniel-ai-sustainability-scoping-review-2026, alsuhaymi-sustainable-education-ai-digitalization-2026, liu-ai-sustainable-engineering-education-2026, riandi-teacher-ai-green-energy-education-2026, talebzadeh-ai-green-education-2026, shen-sustainable-ai-knowledge-base-cs-education-2026, llm-environmental-impact-student-usage-2026, zhu-e3-hot-embodied-intelligence-sustainable-learning, komodromos-generative-ai-pedagogical-sustainability-2026, de-koning-greening-genai-higher-education-2026, alqurni-sustainable-adoption-artificial-intelligence-metaverse-2026, pinzon-salazar-integrating-gamification-artificial-intelligence-sustainability-2026, dewa-thinking-acting-rationally-hcai-sustainability-2026]
connected_podcasts: [learnification-trap]
connected_videos: [critiques-of-ai-in-education]
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **Durabilité (Sustainability)** — l'intersection de deux préoccupations : comment l'IA peut être utilisée *au service de* résultats de durabilité en éducation (l'IA pour la durabilité, incluant l'éducation au développement durable et l'éducation écologique), et comment rendre l'IA elle-même *durable* (l'IA durable, en réduisant l'empreinte environnementale, éthique et sociale des systèmes d'IA dans l'éducation). En tant qu'utilisateurs et développeurs d'IA à la fois, les établissements d'enseignement doivent faire progresser les objectifs environnementaux et sociaux tout en garantissant un usage responsable et éthique de l'IA.

## Questions à examiner

- Le domaine sépare deux voies : l'« IA pour la durabilité » et l'« IA durable ». Pouvez-vous imaginer une manière dont un outil d'IA ferait progresser un objectif tout en sapant l'autre ?
- L'entraînement et l'exécution de [[llm|grands modèles de langage]] ont une empreinte carbone et hydrique réelle. Lorsqu'un établissement promeut la durabilité comme valeur tout en déployant une IA gourmande en énergie, quelles tensions apparaissent — et qui devrait les arbitrer ?
- Avant de poursuivre votre lecture, comment définiriez-vous l'« éducation durable » ? Elle est traitée comme un projet fondé sur des valeurs et centré sur l'humain, distinct de l'usage de l'éducation comme instrument au service de la durabilité — en quoi ces deux approches diffèrent-elles ?
- Si l'on attend de l'éducation qu'elle construise la « conscience de la durabilité » des [[learners|apprenants]], quel rôle l'IA pourrait-elle y jouer — et l'intégration de l'IA dans le curriculum pourrait-elle enseigner la durabilité tandis que sa propre empreinte contredirait silencieusement la leçon ?
- Que signifierait, pour un établissement d'enseignement, d'être véritablement durable dans son usage de l'IA, et lesquelles de ses décisions (achats, déploiement, enseignement) vous semblent les plus déterminantes ?

## Introduction

La durabilité dans l'AIED s'étend sur trois cadrages qui se recoupent : l'**éducation durable** (un projet pédagogique fondé sur des valeurs et centré sur l'humain), la **durabilité dans l'éducation** (utiliser l'éducation comme un instrument au service de la durabilité) et l'**éducation au développement durable** (EDD, l'agenda politique mondial, en particulier l'[[k-12|objectif de développement durable 4]]). L'IA intersecte chacun de ces cadrages différemment — et le champ distingue deux voies centrales : l'**IA pour la durabilité** (l'IA comme outil pour atteindre des résultats de durabilité) et l'**IA durable** (réduire l'empreinte environnementale et éthique propre à l'IA).

La voie environnementale présente un manque documenté : [[gillette-partnership-ethics-genai-higher-education-2026|Gillette et al. (2026)]] rapportent que les conséquences environnementales de l'[[generative-ai|IA générative]] n'étaient pas discutées dans les [[educational-policy-ai|documents de politique]] de l'université étudiée, et soutiennent qu'une orientation institutionnelle qui les omet ne répond pas aux préoccupations des enseignants et des étudiants.

De Koning et Nederhand (2026) soutiennent que l'impact environnemental de l'IA générative est largement absent des politiques de l'enseignement supérieur, et que le comportement des utilisateurs — choisir si et combien de fois formuler une invite — est un levier sous-exploité à côté des gains d'efficacité du matériel et des logiciels ([[de-koning-greening-genai-higher-education-2026|De Koning & Nederhand, 2026]]).

## La taxonomie en deux parties

La revue de portée de [[daniel-ai-sustainability-scoping-review-2026|Daniel et al. (2026)]] organise le champ en deux voies interconnectées mais distinctes :

- **L'IA pour la durabilité** — utiliser l'IA pour faire progresser les résultats de durabilité. En éducation, cela inclut l'IA pour la gestion de l'énergie, le suivi du climat, les programmes de campus verts et les curricula intégrant l'IA qui développent la conscience de la durabilité des apprenants (par exemple le cadre AI-SEE pour l'[[engineering-education|enseignement de l'ingénierie]] durable). Cette voie est fondée sur l'agenda mondial de l'éducation au développement durable.
- **L'IA durable** — réduire les impacts environnementaux et éthiques directs de l'IA elle-même. Cela couvre l'empreinte carbone et hydrique des grands modèles de langage, le déploiement économe en énergie et sur site, ainsi que les cadres éthiques et de gouvernance nécessaires pour garantir que l'usage de l'IA dans l'éducation est lui-même responsable et durable.

## Utiliser l'IA pour la durabilité en éducation

Un corpus croissant de travaux traite l'IA comme un outil *au service de* l'[[environmental-education|éducation à la durabilité]] et des résultats en matière de durabilité :

- **Des curricula intégrant l'IA qui développent la conscience de la durabilité.** [[liu-ai-sustainable-engineering-education-2026|Liu et al. (2026)]] proposent le cadre AI-SEE (intelligence-driven, green-empowered, responsibility-leading, practice-integrated), qui intègre l'IA à travers le [[curriculum-design|programme]] comme [[scaffolding|étayage]] cognitif et ressource pour l'analyse de la durabilité à l'échelle du système. Dans un cas d'ingénierie portant sur 144 étudiants, il a renforcé la conscience de la durabilité et produit un [[student-engagement|engagement]] comportemental aux niveaux personnel, académique, professionnel et social, avec une diffusion sociale au-delà de la salle de classe.
- **L'IA dans l'éducation verte et durable.** [[talebzadeh-ai-green-education-2026|Talebzadeh (2026)]] a constaté qu'une [[learning-design|conception pédagogique]] assistée par l'IA sous contraintes de pédagogie du développement durable améliorait les flux de travail des enseignants et la conception [[pedagogy|pédagogique]]. [[riandi-teacher-ai-green-energy-education-2026|Riandi et al. (2026)]] ont constaté que l'usage pratique de l'IA par les enseignants en sciences/énergie verte et leur participation à l'élaboration de matériels alignés sur l'EDD — davantage qu'une connaissance abstraite de l'IA ou des attitudes — prédisaient leur capacité à intégrer l'IA dans l'[[k-12|éducation à l'énergie verte]].
- **La durabilité comme projet fondé sur des valeurs.** [[alsuhaymi-sustainable-education-ai-digitalization-2026|Alsuhami & Atallah (2026)]] soutiennent que la contribution de l'IA à l'éducation durable est conditionnelle et médiatisée par la gouvernance : elle ne sert la durabilité que lorsque l'adoption est subordonnée à des valeurs éducatives explicites et à des finalités centrées sur l'humain, plutôt qu'à la technologisation et à la marchandisation. Cela rattache la durabilité à l'[[ethics|éthique]] et à la [[critical-pedagogy|pédagogie critique]].

Les preuves à l'appui de la voie affective sont plus minces que le cadrage ne le suggère. Dans une petite démonstration, des images d'un paysage pollué générées puis retouchées ont produit environ le double de l'activation électrodermique d'une photographie réelle, tandis que l'[[empathy|empathie]] et le sentiment de responsabilité n'ont pas été mesurés ([[lim-ai-wearables-environmental-empathy-2024|Lim et al., 2024]]).

## Rendre l'IA elle-même durable

L'adoption durable de l'IA peut dépendre davantage des conditions sociales que de l'efficacité environnementale. [[alqurni-sustainable-adoption-artificial-intelligence-metaverse-2026|Alqurni (2026)]] a modélisé dix construits combinant usage de l'IA et du métavers dans l'enseignement supérieur avec des préoccupations environnementales, sociales et de gouvernance, en interrogeant des étudiants universitaires en Arabie saoudite et en estimant par moindres carrés partiels. L'accès inclusif et la préparation du corps enseignant élevaient l'acceptation des étudiants, qui médiatisait les liens vers une adoption durable ; l'efficacité environnementale présentait une association directe modeste, tandis que l'usage éthique n'en présentait aucune. Le modèle est transversal et auto-déclaré, si bien que la durabilité est inférée plutôt qu'observée.

La seconde voie concerne l'empreinte propre de l'IA dans les contextes éducatifs :

- **Impact environnemental des grands modèles.** Les [[llm-environmental-impact-student-usage-2026|études sur l'usage des LLM]] documentent l'empreinte carbone et hydrique des grands modèles de langage, laquelle est significative compte tenu d'un taux d'adoption élevé parmi les étudiants universitaires. C'est la dimension environnementale directe de l'IA durable.
- **Déploiement économe en énergie et sur site.** [[shen-sustainable-ai-knowledge-base-cs-education-2026|Shen et al. (2026)]] démontrent que des assistants IA fondés sur une base de connaissances peuvent fonctionner sur du matériel grand public avec des [[open-education|ressources éducatives ouvertes]], réduisant l'empreinte environnementale et économique de l'IA dans l'éducation — un patron de conception concret pour une IA durable.
- **Cadres éthiques et de gouvernance.** L'IA durable n'est pas seulement environnementale : elle exige des cadres de [[governance|gouvernance]] et d'[[ethics|éthique]] garantissant la transparence, la responsabilité, la [[human-in-the-loop-ai|supervision humaine]] et un accès [[equity-in-ai-education|équitable]], ce qui, comme le notent [[daniel-ai-sustainability-scoping-review-2026|Daniel et al. (2026)]], fait souvent défaut dans les applications universitaires actuelles.

## L'apprentissage durable comme objectif pédagogique

La ludification et l'IA dans l'éducation à la durabilité ont besoin d'une théorie de la finalité, pas seulement de points. [[pinzon-salazar-integrating-gamification-artificial-intelligence-sustainability-2026|Pinzón-Salazar et coll. (2026)]] présentent une analyse conceptuelle synthétisant les applications d'énergie domestique jusqu'aux simulations d'entreprise et proposent un cadre où l'éducation est le cœur transformateur à l'intersection de la ludification, de l'IA et de la durabilité. Ils distinguent la ludification instrumentale, visant la conformité par des récompenses, de la ludification transformatrice, visant la conscience critique et l'engagement intrinsèque. Les preuves reposent sur des dispositifs courts, auto-déclarés et pré-post, et le cas de cours illustratif est descriptif. Le cadre n'est pas testé contre des données de résultats.

Un axe connexe conçoit la durabilité non seulement comme une préoccupation environnementale ou institutionnelle, mais comme une propriété de l'apprentissage lui-même. L'argument plus large selon lequel ce recadrage sert des intérêts particuliers est rassemblé sous [[critiques-of-ai-in-education|Critiques de l'IA en éducation]]. [[zhu-e3-hot-embodied-intelligence-sustainable-learning|Zhu et al. (2026)]] soutiennent que l'apprentissage assisté par l'IA risque une externalisation cognitive et un détachement des contextes authentiques, et proposent des cadres (E3-HOT) pour un **apprentissage durable** — un apprentissage qui persiste, se transfère et reste relié à des problèmes réels plutôt que d'être court-circuité par le [[cognitive-offloading|délestage cognitif]]. Cela rattache la durabilité à l'[[agency|autonomie]] et à la [[critical-thinking|pensée critique]].

- **Une conception de verrou.** [[komodromos-generative-ai-pedagogical-sustainability-2026|Komodromos (2026)]] définit la durabilité pédagogique comme une valeur durable d'apprentissage produite dans des conditions économiques, sociales, environnementales et institutionnelles qui peuvent être maintenues, puis fait de cette valeur un verrou non compensable plutôt qu'un pilier parmi cinq.

## Connexions avec d'autres concepts

La durabilité et l'IA en éducation se situe à l'intersection de l'[[ethics|éthique]], de la [[governance|gouvernance]], de l'[[ai-education|IA en éducation]] et des sciences de l'environnement et de l'énergie. Elle puise dans la [[teacher-education|formation des enseignants]] et le [[teacher-role|rôle enseignant]] pour le renforcement des capacités, dans le [[learning-design|design pédagogique]] pour la pédagogie, et relie le [[cognitive-offloading|délestage cognitif]] et la [[critical-thinking|pensée critique]] à travers la grille de l'« apprentissage durable ». Parce que les deux voies sont transversales, la durabilité est un thème fondateur qui apparaît dans l'[[higher-ed|enseignement supérieur]], le K-12 et les contextes professionnels.

## Implications pour la pratique

Les administrateurs peuvent exiger les chiffres de carbone et d'eau dans la politique d'IA et dans chaque demande d'achat, car une orientation qui les omet laisse non traitée une tension que les étudiants et le personnel voient déjà.

Les formateurs d'enseignants peuvent construire un atelier autour de la création d'une ressource pédagogique sur la durabilité avec l'IA plutôt qu'autour des concepts de l'IA. La maîtrise de la technologie par les enseignants importait moins pour l'enseignement de l'énergie verte que leur participation pratique à la production de matériels alignés.

Les développeurs de corps enseignant peuvent ajouter une étape de filtrage à toute conception de curriculum assistée par l'IA, en vérifiant si les tâches générées élargissent la réflexion sur la durabilité ou recyclent les exemples habituels du manuel. Un modèle hérite des priorités de son matériau source à moins qu'un relecteur n'intervienne.

Les enseignants peuvent confier aux classes une tâche qui utilise l'IA sur un problème de campus ou de système et qui demande aux étudiants de vérifier sa production au regard de contraintes réelles, afin que l'outil serve le contenu sur la durabilité plutôt que de devenir la leçon.

Les administrateurs peuvent choisir un déploiement local sur des machines ordinaires avec des matériels sous licence ouverte pour les assistants courants. La même disposition réduit à la fois l'énergie et les dépenses et garde les données des étudiants sur site.

## Idées fausses courantes

- **« Une connaissance abstraite de l'IA prédit la capacité des enseignants à enseigner la durabilité. »** [[talebzadeh-ai-green-education-2026|Talebzadeh (2026)]] a constaté que l'**usage pratique de l'IA** par les enseignants dans des contextes scientifiques et d'énergie verte et leur **participation à l'élaboration de matériels alignés sur l'EDD** — **davantage qu'une connaissance abstraite de l'IA ou des attitudes** — prédisaient leur capacité. Savoir des choses sur l'IA et savoir construire avec elle divergeaient, et la voie pratique prédisait davantage.
- **« Une conception pédagogique assistée par l'IA sous une pédagogie de la durabilité produit une pédagogie de la durabilité. »** Les mêmes travaux ont constaté que la [[learning-design|conception pédagogique]] assistée par l'IA sous une pédagogie du développement durable **contraignait** la conception de manière spécifique plutôt que de l'élargir. Un modèle entraîné sur des matériels conventionnels reproduit des cadrages conventionnels, sauf si le travail de conception corrige cet effet.
- **« La durabilité est un sujet, pas un thème transversal. »** Parce que les deux voies traversent les niveaux, la durabilité apparaît dans l'[[higher-ed|enseignement supérieur]], le K-12 et les contextes professionnels — ce qui signifie qu'elle est un thème fondateur qui doit être traité à l'intérieur de chaque discipline plutôt qu'enseigné comme une matière séparée.
