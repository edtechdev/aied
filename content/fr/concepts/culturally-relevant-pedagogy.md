---
title: "Pédagogie culturellement pertinente"
created: "2026-05-08T10:44:35-04:00"
updated: "2026-12-25T23:03:30-05:00"
type: concept
foundations: [ai-literacy, curriculum-design]
technology: [generative-ai, intelligent-tutoring, llm]
ethics: [equity-in-ai-education, inclusive-learning]
audience: [learners]
level: [k 12, higher ed]
confidence: high
translation_of: concepts/culturally-relevant-pedagogy
source_updated: "2026-12-24T06:15:00-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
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
connected_concepts: [equity-in-ai-education, curriculum-design, ai-literacy, k-12, teacher-ai-competency, teacher-role, bias-mitigation, critical-pedagogy, human-in-the-loop-ai, student-experience, higher-ed, language-learning, cs-education, pedagogy]
connected_articles: [zhai-science-literacy-generative-ai-coherence-2026, llm-cultural-relevance-k12, civic-education-ai-lesson-plans, ojeda-ramirez-community-based-ai-learning, genai-minoritized-knowledges-disability, nsmq-riddles-science-math-benchmark, cross-cultural-student-perceptions-genai-computing, international-students-conversational-ai-adaptation, connected-ai-lesson-planning-vietnam, culturally-aware-student-stress-chatbot-2026, hsu-genai-international-critical-peer-2026, williams-exploring-potential-low-barrier-tools-2026, natasya-development-iftar-learning-integrated-ethno-2026, andersen-indigenous-personas-genai-2026]
connected_podcasts: [the-illusion-of-universal-access]
connected_videos: [ai-in-education-equity]
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **Pédagogie culturellement pertinente** — introduite par Gloria Ladson-Billings (1995), elle place au centre de la [[curriculum-design|conception des programmes]] les références culturelles des élèves marginalisés. Elle repose sur trois piliers : la **réussite scolaire** (des exigences rigoureuses qui honorent l'identité culturelle), la **compétence culturelle** (une conscience critique de la culture et du pouvoir) et la **[[critical-pedagogy|conscience sociopolitique]]** (donner aux élèves le pouvoir de contester des systèmes inéquitables). À mesure que les outils d'IA entrent dans les classes, la pédagogie culturellement pertinente est devenue un prisme central pour évaluer si l'[[generative-ai|IA]] amplifie ou efface les savoirs culturels non dominants.

## Questions à examiner

- La pédagogie culturellement pertinente repose sur la réussite scolaire, la compétence culturelle et la conscience sociopolitique. Lequel de ces piliers est le plus difficile à atteindre avec des outils d'IA — et pourquoi ?
- Une étude a montré que 94% des plans de leçon générés par l'IA ne contenaient aucun contenu multiculturel discernable, et que presque aucun n'atteignait le niveau de la transformation ou de l'action sociale. Si l'IA produit par défaut des résultats monoculturels, à qui revient la responsabilité d'injecter les perspectives manquantes ?
- Les données d'entraînement de l'IA sont majoritairement occidentales et anglophones. Que signifie, pour un système, « marginaliser activement » des façons de connaître — et en quoi cela diffère-t-il du simple manque d'accès ?
- L'apprentissage de l'IA ancré dans la communauté propose que les épistémologies vécues des [[learners|apprenants]] eux-mêmes constituent l'étalon d'évaluation des productions de l'IA, le refus et la non-utilisation étant traités comme des réponses valides. Comment placeriez-vous le savoir communautaire comme juge de la pertinence et du tort d'une IA ?
- Des données culturellement ancrées peuvent améliorer considérablement la pertinence d'une IA — un jeu de données sur les savoirs indiens a fait passer un petit modèle de près de zéro à un niveau rivalisant avec un modèle généraliste bien plus grand. Si de meilleures données sont la solution, qui devrait les construire et les détenir ?
- Une étude transculturelle a montré que des comportements d'usage de l'IA identiques étaient jugés [[ethics|éthiques]] dans un pays et non éthiques dans un autre, indépendamment de la politique écrite. Qu'est-ce que cela vous apprend sur la tentative de gouverner l'usage de l'IA par des règles uniformes ?

## Introduction

## Le rôle à double tranchant de l'IA dans la pédagogie culturellement pertinente

L'IA peut aider les enseignants à rendre l'enseignement culturellement adapté, mais ses productions par défaut risquent aussi de **renforcer les récits dominants** lorsqu'on les laisse sans consigne.

- **Soutien aux enseignants :** Wang et al. (2025) ont conçu **CulturAIEd**, un système [[llm|LLM]]-powered qui aide les enseignants du [[k-12|primaire et secondaire]] à concevoir des activités de [[ai-literacy|littératie en IA]] culturellement adaptées, en combinant des informations démographiques sur les élèves avec des consignes guidées par une [[rubrics|grille d'évaluation]] (une liste de vérification CRT intégrée à la génération). Dans un pilote mené auprès de quatre enseignants, il a **renforcé la confiance des enseignants** dans le repérage d'occasions d'adaptation culturelle et dans la modification d'activités existantes, 78% d'entre eux jugeant les suggestions de l'IA utiles pour diversifier les supports. L'outil cible directement les obstacles de temps, de formation et de ressources qui bloquent la mise en œuvre de la pédagogie culturellement pertinente.
- **Un processus d'adaptation par étapes, et non une simple invite.** Le pilote CulturAIEd a fait passer les enseignants par une adaptation autonome, une révision guidée par la liste de vérification, puis un affinement assisté par l'outil, et les auteurs avertissent que les modèles fondés sur des données larges peuvent reproduire des clichés culturels, de sorte que la production reste un brouillon à réviser au regard de la connaissance de ses propres élèves ([[llm-cultural-relevance-k12|Wang et al., 2025]]).
- **Risque de productions monoculturelles :** [[civic-education-ai-lesson-plans|Trust et al. (2025)]] ont analysé 310 plans de leçon d'éducation civique générés par l'IA (2,230 activités) : **94% ne contenaient aucun contenu multiculturel discernable**, et, parmi les 144 qui en contenaient, 137 se situaient au niveau « Additive » le plus bas — **un seul atteignait « Transformation » et aucun n'atteignait « Social Action ».** Les trois [[conversational-ai|agents conversationnels]] produisaient des modèles de leçon structurellement identiques et monoculturels. C'est la preuve concrète que l'IA produit par défaut des programmes homogénéisés si les [[teacher-ai-competency|enseignants]] n'interviennent pas activement.

## La marginalisation épistémique dans les systèmes d'IA

Au-delà de la génération de leçons, la pédagogie culturellement pertinente rejoint une critique plus profonde : les données d'entraînement et les processus de conception de l'IA encodent des cadres épistémiques occidentaux et anglophones qui marginalisent d'autres façons de connaître.

- **Colonialité épistémique :** Tali-Otmani (2026) soutient que les systèmes d'IA générative ne sont pas épistémiquement neutres — des données d'entraînement majoritairement centrées sur l'Occident **marginalisent activement les savoirs minorisés**, produisant une « double marginalisation » pour les [[special-education|apprenants en situation de handicap]], dont les épistémologies sont à la fois sous-représentées dans les données d'entraînement et exclues de la conception. Cela étend la conversation sur l'[[equity-in-ai-education|équité]] de l'*accès* à la question de *dont le savoir est validé*.
- **Redistribuer l'autorité épistémique :** [[ojeda-ramirez-community-based-ai-learning|Ojeda-Ramirez, Gyles & Peppler (2026)]] proposent l'**apprentissage de l'IA ancré dans la communauté**, un cadre qui repositionne les épistémologies vécues et communautaires des apprenants comme étalon d'évaluation des productions de l'IA. Ses trois engagements — l'**[[llm-training-and-fine-tuning|ajustement fin]] épistémique**, la **redistribution de l'autorité** et le **discernement [[situated-learning|situé]]** — calibrent la [[trust|confiance]] en fonction des histoires locales et de l'expertise communautaire, traitant le refus et la non-utilisation stratégique comme des réponses valides de pédagogie culturellement pertinente à l'IA.
- **L'autorité culturelle autochtone ne peut être attribuée à un personnage de chatbot.** Dans un jeu de rôle pilote, un chatbot Blackboard se nommait « Aunty Nira Thompson », une conseillère culturelle, sans autorat autochtone ni consultation ; il ne nommait aucune Nation ni détenteur de savoir et envoyait les étudiants consulter des Anciens qu'il n'avait jamais contactés ([[andersen-indigenous-personas-genai-2026|Andersen et al., 2026]]).

## Données culturellement ancrées et évaluation

Un modèle d'enquête ethno-religieux destiné à de futurs enseignants indonésiens de physique intégrait les valeurs Minangkabau et l'IA générative dans cinq phases d'enquête, dépassait les seuils de validité d'experts et élevait l'intelligence spirituelle et les compétences de la Société 5.0 dans trois cohortes. [[natasya-development-iftar-learning-integrated-ethno-2026|Natasya et al. (2026)]] ont employé une approche de recherche par la conception avec validation de contenu par experts, fidélité notée par des observateurs et gains pré-test/post-test en un seul groupe. La validité de contenu et la mise en œuvre étaient fortes, avec un V d'Aiken de 0.825 à 0.906 et une fidélité proche de 90 pour cent. Il n'y avait pas de groupe témoin et les résultats étaient mesurés immédiatement.

Un ensemble de travaux traite des lacunes de *contenu* et d'*évaluation* sous-jacentes à la pédagogie culturellement pertinente.

- **Données d'entraînement non occidentales :** IKS-Instruct fournit un **jeu de données d'instructions [[multilingual-learning|multilingue]] de 24,795 exemples** pour enseigner à des [[teacher-role|enseignants]] de LLM les systèmes de savoirs indiens (Indian Knowledge Systems) dans sept [[language-learning|langues]] et selon 41 techniques [[pedagogy|pédagogiques]]. Un modèle 7B compact ajusté au domaine a atteint un score médian de 6.39 attribué par les juges (contre 6.54 pour un modèle généraliste bien plus grand) — tandis que le modèle de base obtenait un score **proche de zéro** sur les dimensions spécifiques aux IKS, ce qui montre à quel point des données culturellement ancrées améliorent la pertinence.
- **Repères de référence du [[global-south|Sud global]] :** le repère **NSMQ Riddles** puise 1.8K devinettes scientifiques et mathématiques dans 11 ans du National Science and Maths Quiz du Ghana — l'un des premiers repères de [[benchmark|référence]] éducatifs du Sud global — et a montré que les LLM les plus avancés **obtiennent de moins bons résultats que les meilleurs candidats étudiants**, exposant un biais géographique dans la façon dont les modèles sont évalués.
- **La culture avant la politique :** une enquête transculturelle menée auprès d'étudiants en [[cs-education|informatique]] canadiens et sud-coréens a montré que **c'était la culture, et non le texte de la politique, qui déterminait les perceptions de l'éthique de l'usage de l'IA** — des comportements identiques étant jugés différemment selon les cohortes, ce qui renforce la nécessité d'une communication culturellement informée plutôt que de règles abstraites.
- **La navigation culturelle est le domaine où le soutien de l'IA est le plus faible :** les étudiants internationaux ont évalué l'IA conversationnelle au plus haut pour la grammaire, la structure et le résumé (moyenne 4.27) et au plus bas pour la navigation culturelle (moyenne 3.49) ([[international-students-conversational-ai-adaptation|Nourian et al. (2026)]]).
- **L'adaptation culturelle comme gestes de conception :** [[culturally-aware-student-stress-chatbot-2026|Bashir et Afzal (2026)]] opérationnalisent la pertinence culturelle dans un système d'IA de soutien au [[well-being|le bien-être]] ([[culturally-aware-student-stress-chatbot-2026|Sukoon]]) à travers trois gestes. Premièrement, une évaluation bilingue de 20 questions avec des libellés parallèles en anglais et en ourdou ; deuxièmement, une invite système demandant au modèle de répondre en cohérence avec les normes sociales et culturelles pakistanaises et d'employer des expressions en ourdou et en ourdou romanisé le cas échéant ; et troisièmement, une sensibilité explicite aux facteurs de stress localement saillants (attentes familiales, pression financière, relations hiérarchiques entre enseignants et étudiants). Leur justification est empirique autant qu'éthique — l'[[explainable-ai|importance des variables]] plaçait la relation enseignant-étudiant au deuxième rang des prédicteurs du stress — mais ils concèdent que l'adaptation réside dans l'invite plutôt que dans le pipeline de traitement du langage naturel, et que l'adéquation culturelle n'a été évaluée que par des tests informels, et non par les étudiants que le système cible.
- Une conception culturellement adaptée peut partir des contraintes de l'appareil dont dispose un apprenant. [[williams-exploring-potential-low-barrier-tools-2026|Williams et al. (2026)]] ont évalué TechTahi, un environnement basé sur navigateur et sans syntaxe où des étudiants maoris et pacifiques décrivent une application en langage naturel et prévisualisent le code retourné. Cinq étudiants auto-sélectionnés ont trouvé le flux copier-coller-aperçu abordable et ont demandé un soutien linguistique, des images locales et des exemples orientés vers la communauté ; l'enquête de première utilisation est un signal d'acceptabilité, pas une preuve d'apprentissage.

## Conseils pratiques

En s'appuyant sur la recherche, les éducateurs et les concepteurs peuvent appliquer la pédagogie culturellement pertinente à l'IA :

- **Traitez l'IA comme un générateur de brouillons, non comme une autorité.** Les résultats de Trust et al. sur l'éducation civique montrent que les enseignants doivent injecter la pensée [[critical-thinking|d'ordre supérieur]] et les perspectives multiculturelles que l'IA omet ; le [[human-in-the-loop-ai|jugement humain]] reste essentiel pour l'authenticité culturelle et l'alignement communautaire.
- **Superposez un contexte démographique et culturel dans les invites et les outils.** CulturAIEd et [[connected-ai-lesson-planning-vietnam|ConnectED]] (un système vietnamien de planification des leçons aligné sur le programme) montrent que des modèles d'invites structurés et localement ancrés, associés à des contrôles de validation par l'enseignant, améliorent l'adéquation culturelle par rapport à une génération générique.
- **Placez le savoir communautaire comme étalon d'évaluation.** Suivant l'apprentissage de l'IA ancré dans la communauté, faites juger par les apprenants les productions de l'IA à l'aune de critères localement ancrés de pertinence, de tort et d'utilité, et honorez les contextes où le refus ou la non-utilisation est le bon choix.
- **Adoptez et évaluez des jeux de données culturellement ancrés.** IKS-Instruct et NSMQ Riddles illustrent que des données non occidentales, propres à un [[discipline-specific-aied|domaine]], améliorent significativement à la fois la pertinence et l'honnêteté de l'évaluation.
- **Faites interroger l'enseignant par l'IA avant qu'elle ne rédige.** [[zhai-science-literacy-generative-ai-coherence-2026|Zhai et coll. (2026)]] décrivent un planificateur de leçons culturellement adapté dont l'architecture d'invites semi-automatisée et interactive pose d'abord des questions sur le contexte et la culture, puis rédige à partir des réponses de l'enseignant lui-même plutôt que de produire un plan générique.
- Avant qu'une grille ou une activité ne voyage vers un autre contexte, demandez à GenAI quelles hypothèses ses critères incorporent et quelles questions poser aux enseignants et aux étudiants locaux, en traitant chaque suggestion comme une hypothèse plutôt que comme un verdict ([[hsu-genai-international-critical-peer-2026|Hsu et Ching, 2026]]). Vérifiez la liste au regard du savoir des partenaires et de la pratique locale avant de réviser les critères.

## Implications pour la pratique

**Pour les enseignants**

- Ne livrez jamais un plan de cours d'IA sans invite comme s'il était culturellement pertinent. Le chiffre de 94 % est le comportement par défaut : le contenu culturel doit être spécifié explicitement et vérifié point par point.
- Classez vos propres ajouts sur l'échelle additif/transformation/action sociale et visez au moins un barreau plus haut que ce qui semble naturel. L'essentiel de la diversité générée reste au niveau le plus bas.
- Ne supposez pas que la politique de votre établissement voyage avec vos étudiants. Le contexte culturel façonne leurs jugements éthiques plus que le règlement.

**Pour les développeurs**

- Traitez la pertinence culturelle comme une affaire de pipeline, non d'invite. La limite reconnue du pilote est que l'adaptation résidait dans l'invite, ce qui signifie qu'elle disparaît quand l'invite change.
- Évaluez les contenus générés sur toute l'échelle, en rapportant combien d'items atteignent la transformation ou l'action sociale — un décompte de diversité qui s'arrête à l'additif paraîtra satisfaisant et ne voudra pas dire grand-chose.
- Rendez visible la relation enseignant-étudiant dans tout ce que vous instrumentez ; l'importance des variables la plaçait au deuxième rang des prédicteurs de stress dans les travaux cités, et c'est l'atout que la génération générique ne peut pas fournir.

**Pour les chercheurs**

- Rapportez le contenu culturel par niveau plutôt qu'en présence ou absence, car une présence de 94 % contre 6 % ne dit rien sur ce qu'est ce 6 %.
- Distinguez explicitement les résultats de perception enseignante des résultats étudiants lorsque vous rapportez des pilotes.

## Idées fausses courantes

**« Les productions d'IA sont culturellement neutres, sauf si l'on demande explicitement de la culture. »** Le défaut n'est pas neutre, il est dominant. Une analyse de **310 plans de cours d'éducation civique générés par IA (2 230 activités)** a trouvé que **94 % ne contenaient aucun contenu multiculturel discernable** — et parmi les 144 activités qui en contenaient, **137 se situaient au niveau « additif », le plus bas, une seule atteignait la « transformation », et aucune n'atteignait l'« action sociale ».** Laissés sans invite, les modèles reproduisaient un défaut non diversifié : [[prompt-engineering|demander de la culture]] n'est donc pas une [[bias-mitigation|atténuation de biais]], c'est la seule raison pour laquelle il en apparaît.

**« Ajouter des exemples multiculturels constitue une pédagogie culturellement pertinente. »** La hiérarchie du cadre dit le contraire, et la production générée montre pourquoi la distinction est opérationnellement importante. Le contenu additif laisse intactes la structure et les présupposés de l'unité ; la transformation change le cadrage du contenu ; l'action sociale demande aux apprenants d'agir sur lui. Confondre représentation et transformation, c'est ainsi qu'un corpus peut être non vide à 6 % en matière de diversité et rester très loin d'une réponse culturelle.

**« La politique institutionnelle d'usage de l'IA détermine ce que les étudiants considèrent comme éthique. »** La culture fait plus de travail que le texte de la politique. Une enquête interculturelle auprès d'étudiants canadiens et sud-coréens en [[cs-education|informatique]] a trouvé que **la culture, et non la politique, déterminait les perceptions de l'éthique d'usage de l'IA** — des comportements identiques étaient jugés différemment selon les cohortes. Une politique unique à l'échelle de l'établissement ne produit donc pas une éthique partagée, et la traiter comme si c'était le cas conduira à mal lire vos étudiants.

**« Un pilote auprès de quatre enseignants montrant qu'ils se sentent plus confiants prouve que l'approche fonctionne. »** C'est une preuve sur la perception des enseignants, qui a sa valeur et n'est pas la même chose. Dans ce pilote, la confiance des enseignants à repérer les occasions de pertinence culturelle s'est améliorée et **78 % ont trouvé les suggestions de l'IA utiles pour diversifier les supports** — tandis que les auteurs concèdent que l'adaptation culturelle réside **dans l'invite plutôt que dans le pipeline de traitement automatique du langage**, et que la pertinence culturelle a été évaluée plutôt qu'ingénierée. Confiance et utilité perçue ne sont pas une pertinence culturelle démontrée pour les étudiants.
