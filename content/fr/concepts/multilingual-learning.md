---
title: "Apprentissage multilingue"
connected_resources: [mglearn]
created: "2026-08-19T09:55:00-04:00"
updated: "2026-12-25T23:03:30-05:00"
type: concept
technology: [llm]
ethics: [culturally-relevant-pedagogy, digital-divide, equity-in-ai-education, global-south, inclusive-learning, multilingual-learning]
discipline: [language learning]
confidence: medium
translation_of: concepts/multilingual-learning
source_updated: "2026-12-21T06:13:49-05:00"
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
connected_concepts: [differential-effects-across-learner-groups, language-learning, llm, equity-in-ai-education, global-south, digital-divide, culturally-relevant-pedagogy, inclusive-learning, generative-ai]
connected_articles: [ai-scoring-language-bias-physics, bilingual-llm-lecture-companion-srl-2026, bush-quadrilingual-code-switching-conversational-ai-2026, genai-chatbots-language-learning-affordances-review-2026, iks-instruct-dataset-indian-knowledge, kutti-ai-voice-first-learning-companion, llm-comparative-judgment-writing-screening-2026, llm-cultural-relevance-k12, multilingual-adaptive-learning-nigeria-2026, scaffolding-critical-engagement-genai-minority-students, structural-silence-underrepresented-language-ai-2026, wang-lote-teachers-generative-ai-engagement-2026, xiao-k12-teachers-genai-cultural-distance-2026, broughton-ai-coaching-teacher-efficacy-multilingual-2026, bakken-writing-communities-driven-cross-linguistic-2026, paul-theory-practice-human-synergy-ethical-2026, wan-digital-scaffolding-minority-language-learners-2026, cantero-sandoval-bakhtinian-framework-multilingual-writing-2026]
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> L'apprentissage multilingue dans l'IA éducative concerne la manière dont les [[ai-technologies|Technologies de l'IA]] éducatives et les systèmes fondés sur les grands modèles de langue soutiennent les apprenants à travers les langues, les dialectes et les contextes linguistiques à faibles ressources — ainsi que les risques d'exclusion linguistique lorsque les systèmes d'IA sont construits d'abord pour les langues dominantes.

## Questions à examiner

- La plupart des modèles d'IA sont entraînés d'abord sur des langues à fortes ressources comme l'anglais. Si vous pensez, étudiez ou êtes évalué dans une autre langue, en quoi cela pourrait-il vous désavantager systématiquement — même si l'outil semble « fonctionner » en anglais ?
- Qu'exige une véritable équité au-delà de la simple traduction du contenu de l'IA dans une autre langue ?
- L'évaluation automatisée peut présenter un biais linguistique, pénalisant les locuteurs non natifs même pour un même raisonnement. Si vous mettiez en œuvre une notation par IA, que vérifieriez-vous pour vous assurer qu'elle est équitable entre les langues, et pas seulement exacte dans une seule ?
- Des langues à faibles ressources peuvent être servies en [[llm-training-and-fine-tuning|ajustant finement]] des modèles sur des corpus curatés, même sous des contraintes matérielles pratiques. Quels compromis attendriez-vous entre l'efficience et la fidélité avec laquelle le modèle traite une langue à faibles ressources ?
- L'IA multilingue doit aller au-delà de la traduction pour refléter une pédagogie culturellement pertinente — un contenu linguistiquement *et* contextuellement approprié. Comment un contenu parfaitement traduit pourrait-il néanmoins échouer auprès d'un apprenant s'il ignore le contexte et la culture locaux ?

## Introduction

L'apprentissage multilingue concerne l'éducation des apprenants qui étudient ou pensent dans des langues autres que les langues dominantes, et c'est une dimension d'équité centrale de l'IA en éducation : l'[[generative-ai|IA générative]] est massivement entraînée et réglée sur des langues à fortes ressources, ce qui peut désavantager systématiquement tous les autres. Le thème s'étend du travail technique (adapter des modèles à des langues à faibles ressources et à des corpus dialectaux, la [[rag|recherche documentaire]] dans des langues non dominantes), aux préoccupations pédagogiques (l'[[culturally-relevant-pedagogy|enseignement ancré localement]]), en passant par l'équité structurelle (qui peut accéder à une IA éducative utile) — ce qui le rend inséparable de la [[digital-divide|fracture numérique]] et de l'[[equity-in-ai-education|équité]].

## Vue d'ensemble

L'apprentissage multilingue est une dimension d'équité centrale de l'[[ai-education|IA en éducation]]. L'IA générative et les [[llm|grands modèles de langue]] sont massivement entraînés et réglés sur des langues à fortes ressources, ce qui peut désavantager systématiquement les apprenants qui étudient ou pensent dans d'autres langues. Le thème s'étend des défis techniques (adapter des modèles à des langues à faibles ressources, à des corpus dialectaux, à la [[rag|RAG (génération augmentée par récupération)]] dans des langues non dominantes), aux préoccupations [[pedagogy|pédagogiques]] (enseignement culturellement pertinent et ancré localement), en passant par l'équité structurelle (qui accède à une IA éducative utile).

## Approches techniques

- **Ajustement fin pour les langues à faibles ressources :** Nwogo et al. (2026) ont [[multilingual-adaptive-learning-nigeria-2026|ajusté finement un grand modèle de langue ajusté aux instructions sur un corpus curaté de pidgin nigérian]] au sein d'une plateforme d'[[adaptive-learning|apprentissage adaptatif]], et ont analysé systématiquement les compromis de quantification (4/5/8 bits) entre fidélité sémantique et efficience computationnelle — montrant que des langues à faibles ressources peuvent être servies sous des contraintes matérielles pratiques. Voir aussi le [[bilingual-llm-lecture-companion-srl-2026|compagnon de cours bilingue fondé sur les grands modèles de langue]] pour l'[[self-regulated-learning|apprentissage autorégulé]].
- **Équité des corpus et des données :** construire des corpus curatés (par exemple, le pidgin nigérian, les systèmes de savoirs indiens via [[iks-instruct-dataset-indian-knowledge|IKS-Instruct]]) est une stratégie récurrente pour permettre la production des modèles dans les langues des apprenants.
- **Contextes [[speech-and-voice-technologies|vocaux d'abord]] et oraux :** les [[kutti-ai-voice-first-learning-companion|compagnons d'apprentissage vocaux d'abord]] et les [[structural-silence-underrepresented-language-ai-2026|analyses du silence structurel]] traitent les contextes où l'IA fondée sur le texte échoue pour les locuteurs de langues sous-représentées.

## Équité et pédagogie

L'IA multilingue doit aller au-delà de la traduction pour refléter la [[culturally-relevant-pedagogy|pédagogie culturellement pertinente]] — en générant un contenu linguistiquement et contextuellement approprié. Des études sur la [[llm-cultural-relevance-k12|pertinence culturelle des grands modèles de langue dans le primaire et le secondaire]] et sur l'[[scaffolding-critical-engagement-genai-minority-students|engagement critique envers l'IA générative chez les étudiants issus de minorités]] montrent que l'alignement linguistique et culturel détermine si les étudiants en bénéficient réellement. Non traité, le biais monolingue dans l'IA creuse la [[digital-divide|fracture numérique]] et sape l'[[equity-in-ai-education|équité]] dans les pays du [[global-south|Sud global]].

L'étayage numérique est souvent général plutôt que linguistique. [[wan-digital-scaffolding-minority-language-learners-2026|Wan et coll. (2026)]] ont interrogé des directeurs, des enseignants, des parents et des élèves de 4e année dans deux écoles primaires du Guangxi accueillant des apprenants de minorités linguistiques. L'infrastructure était solide et les plateformes multimédias routinières, mais la technologie fonctionnait comme une aide pédagogique générale plutôt qu'un étayage linguistique ciblé ; les élèves souhaitaient des sous-titres, de la dictée, de la reconnaissance vocale et des fonctions adaptées aux dialectes, tandis que les adultes insistaient sur la régulation et l'efficacité.

[[bakken-writing-communities-driven-cross-linguistic-2026|Bakken et coll. (2026)]] montrent à quoi la traduction peut ressembler quand elle reste visible et révisable plutôt que de devenir un substitut à la production. Dans une plateforme d'écriture transnationale reliant des élèves du primaire supérieur en Norvège, en Espagne, au Portugal et en Irlande, les élèves écrivaient des textes, recevaient des traductions de LLM et modifiaient les traductions de leurs pairs. Sur 151 répondants à l'enquête, l'engagement était élevé dans les trois rôles, tandis que les entretiens montraient une conscience émergente du public avec une édition qui restait largement au niveau de l'orthographe et de la ponctuation. Les auteurs lisent le cas comme une communauté d'écriture où le modèle est un membre supplémentaire, non un remplacement du jugement humain.

Un audit des principes d'IA liés à l'éducation de 28 [[higher-ed|universités]] australiennes a constaté qu'aucune des 28 n'aborde la situation des étudiants issus de milieux non anglophones. Les seules mentions de la langue étaient un usage autorisé à Edith Cowan et une interdiction de la traduction par IA à Bond, ce qui renvoie la question aux cours individuels plutôt qu'aux principes institutionnels ([[gu-cultural-sensitivity-ai-principles-2026|Gu, 2026]]).

[[paul-theory-practice-human-synergy-ethical-2026|Paul et coll. (2026)]] transforment cette lacune en cadre de conception. FABLE nomme cinq dimensions pour l'usage multilingue de l'IA : équité, autonomie, bienfaisance, intégrité de l'apprentissage et explicabilité. Le cadre provient d'une synthèse narrative critique et d'une enquête exploratoire auprès de 48 enseignants et praticiens de langues, qui convenaient modérément à fortement que les cinq dimensions étaient pertinentes et applicables ; les auteurs le présentent comme une preuve initiale de pertinence, non d'efficacité démontrée.

Le translanguaging est une affordance que les [[conversational-ai|agents conversationnels]] génératifs ajoutent et que les outils linguistiques antérieurs n'offraient pas. Dans une [[meta-analysis-systematic-review|revue systématique]] de 24 études, les apprenants demandaient des expressions contextualisées et des explications dans leur propre langue comme passerelle vers la [[language-learning|langue cible]], un usage que les auteurs de la revue classent comme une nouvelle sous-affordance plutôt que comme un simple réagencement de l'existant ([[genai-chatbots-language-learning-affordances-review-2026|Lopez & Arabadzhy (2026)]]).

Le coût linguistique de l'entrée en formation aux outils est mesurable : [[zangari-student-created-ai-agents-codesigned-instruction-2026|Zangari et al. (2026)]] ont constaté que les apprenants de l'anglais passaient significativement plus de temps sur un tutoriel guidé de construction d'[[agentic-ai|agents]] que les locuteurs natifs, tandis que la tâche de conception ouverte ne montrait aucune différence.

L'anglais domine même là où quatre langues sont d'usage quotidien. Parmi 42 étudiants de Curaçao et d'Aruba, deux tiers ont désigné l'anglais comme leur langue préférée pour l'IA, et seules les sessions GPT basculaient vers le papiamentu lorsque la conversation devenait locale ([[bush-quadrilingual-code-switching-conversational-ai-2026|Bush et al. (2026)]]).

**Les langues non prises en charge sont un mur structurel, et non un problème d'invite.** Dans des entretiens avec 30 [[teacher-role|enseignants]] de la [[k-12|maternelle au lycée]] en Afrique du Sud, à Taïwan et aux États-Unis, huit ne parvenaient pas à obtenir une production utilisable en sepedi, sesotho ou afrikaans, et un enseignant taïwanais n'obtenait aucune des deux langues locales ([[xiao-k12-teachers-genai-cultural-distance-2026|Xiao et al. (2026)]]). Les auteurs nomment **distance culturelle** l'écart entre le répertoire culturel par défaut d'un modèle et les exigences d'une classe, et le gradent selon l'effort dépensé par l'enseignant et selon que cet effort produit une sortie utilisable. Des modifications mineures marquent une faible distance, une réinvitation soutenue une distance moyenne, et les langues absentes, les savoirs non numérisés et les filtres de contenu une distance élevée, que nul effort d'enseignant ne comble. La distance s'attache à une tâche plutôt qu'à un outil ou à une culture, si bien que le même enseignant se situait à plusieurs niveaux.

[[broughton-ai-coaching-teacher-efficacy-multilingual-2026|Broughton et coll. (2026)]] montrent une autre manière d'alléger ce fardeau : dans une étude d'accompagnement en primaire d'une année, un agent d'IA traduisait les normes linguistiques WIDA en grilles de programme tandis que les accompagnateurs menaient des dialogues sur les données. Les enseignants jugeaient les grilles générées par l'agent plus utilisables que les tableaux source, mais l'outil ne pouvait pas porter le jugement entre langue et handicap qui restait aux éducateurs. Le cas ajoute un modèle de primaire et secondaire de l'IA comme étayage interprétatif pour les apprenants multilingues plutôt que comme outil de traduction ou de placement.

## Biais d'évaluation

Les préoccupations multilingues affectent aussi l'[[automated-assessment|évaluation automatisée]] : [[ai-scoring-language-bias-physics|la notation par IA peut présenter un biais linguistique]] (par exemple, en [[physics-education|physique]]), pénalisant les locuteurs non natifs. Garantir que les outils d'évaluation sont équitables entre les langues fait partie de l'[[assessment-validity|évaluation de la validité]].

Le jugement comparatif fondé sur les grands modèles de langue est un cas où le biais suivait la référence humaine plutôt que le modèle : les scores pour les [[writing-education|écrits]] informationnels des niveaux 3 à 6 convergeaient avec les [[rubrics|barèmes]] des chercheurs (r = ,59–,73) et montraient des profils de biais prédictif pour les apprenants multilingues similaires à ceux de la notation humaine, sans aucune preuve qu'une plus grande capacité ou un coût plus élevé du modèle améliorait la validité ([[llm-comparative-judgment-writing-screening-2026|Mercer et Reed (2026)]]).

## Implications pour la pratique

- **Étendez l'IA aux langues des apprenants, et pas seulement à l'anglais.** Ajustez finement ou configurez des modèles pour des langues à faibles ressources et non dominantes ([[multilingual-adaptive-learning-nigeria-2026|plateforme de pidgin nigérian]]) plutôt que d'imposer des outils uniquement anglophones ; associez l'IA à la [[rag|RAG (génération augmentée par récupération)]] et à des corpus locaux lorsque c'est possible.
- **Protégez l'évaluation du biais linguistique.** [[ai-scoring-language-bias-physics|La notation par IA]] peut pénaliser les locuteurs non natifs — utilisez une évaluation sensible à la langue ou modérée par un humain pour protéger l'[[assessment-validity|évaluation de la validité]] et l'[[equity-in-ai-education|équité]].
- **Reflétez la culture et le contexte, pas seulement la traduction.** L'IA multilingue doit aller au-delà de la traduction vers la [[culturally-relevant-pedagogy|pédagogie culturellement pertinente]] — générez un contenu linguistiquement et contextuellement approprié ([[llm-cultural-relevance-k12|pertinence culturelle dans le primaire et le secondaire]]).
- **Associez l'IA à des structures de soutien multilingues.** Utilisez des modes vocaux d'abord et oraux ([[kutti-ai-voice-first-learning-companion|compagnons vocaux d'abord]]) là où l'IA fondée sur le texte échoue, et soutenez l'[[self-regulated-learning|autorégulation]] dans les contextes bilingues ([[bilingual-llm-lecture-companion-srl-2026|compagnon de cours bilingue]]).
- **Surveillez la fracture numérique.** Le biais monolingue dans l'IA creuse la [[digital-divide|fracture numérique]] et sape l'accès dans les pays du [[global-south|Sud global]] — planifiez des infrastructures et un accès équitables en même temps que le choix de l'outil.

- **Le travail adaptatif retombe sur l'enseignant.** [[wang-lote-teachers-generative-ai-engagement-2026|Wang, Ding & Liu (2026)]] ont constaté que les enseignants universitaires de langues autres que l'anglais adaptent les invites, corrigent la langue du modèle, recontextualisent le contenu culturellement et changent d'outil de façon courante. Ce travail est imposé par la hiérarchie linguistique plutôt que par une faible compétence numérique, et il est invisible dans les statistiques d'adoption qui ne comptent que si l'outil a été utilisé.

## Idées fausses courantes

- **« La langue cible doit dominer dès le premier jour. »** Dans une **revue systématique de 24 études**, les apprenants demandaient des **expressions contextualisées et des explications dans leur propre langue comme passerelle vers la langue cible** — un usage que les auteurs de la revue classent comme une véritable nouvelle sous-affordance plutôt que comme un contournement. Le soutien dans la langue d'origine fonctionnait comme [[scaffolding|étayage]], non comme évitement.
- **« L'évaluation linguistique par l'IA est biaisée contre les scripteurs multilingues. »** Ici, le biais suivait **la référence humaine plutôt que le modèle** : le jugement comparatif fondé sur un LLM appliqué à des **écrits informatifs de la 3e à la 6e année** convergeait avec les grilles des chercheurs (r = .59-.73) et montrait le même schéma que les évaluateurs humains. Ce n'est pas une preuve d'équité en termes absolus — c'est la preuve que le modèle n'a pas introduit une nouvelle distorsion par-dessus celle qui existait déjà.
- **« La qualité de traduction de la sortie est la partie utile. »** L'usage de passerelle est explicatif et situé, non substitutif. Un outil qui remplace la production propre de l'apprenant supprime la pratique que la passerelle était censée rendre possible.
