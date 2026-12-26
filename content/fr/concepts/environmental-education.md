---
title: "Éducation à l'environnement"
created: "2026-09-20T12:40:00-04:00"
updated: "2026-12-25T23:03:30-05:00"
type: concept
foundations: [ai-education]
pedagogy: [inquiry-based-learning, situated-learning, critical-pedagogy]
technology: [generative-ai, llm, open-source]
ethics: [sustainability, ethics, global-south]
institutions: [educational-policy-ai, governance]
discipline: [environmental education]
confidence: medium
translation_of: concepts/environmental-education
source_updated: "2026-12-21T06:13:49-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
contributors: [editor]
ai_assist:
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
connected_concepts: [sustainability, global-south, critical-pedagogy, inquiry-based-learning, science-education, engineering-education, teacher-education, curriculum-design, ethics, governance]
connected_articles: [daniel-ai-sustainability-scoping-review-2026, ai-assisted-inquiry-ssi-climate, aied-carbon-footprint-reporting, llm-environmental-impact-student-usage-2026, shen-sustainable-ai-knowledge-base-cs-education-2026, liu-ai-sustainable-engineering-education-2026, riandi-teacher-ai-green-energy-education-2026, talebzadeh-ai-green-education-2026, alsuhaymi-sustainable-education-ai-digitalization-2026, zhu-e3-hot-embodied-intelligence-sustainable-learning, beghi-teaching-environmental-science-communication-multimodal-2026]
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **L'éducation à l'environnement** — enseigner le climat, le développement durable et le monde naturel, ce qui, dans l'[[ai-education|IA en éducation]], est devenu deux choses à la fois : une matière que l'IA peut soutenir par un apprentissage [[inquiry-based-learning|par enquête]] et [[situated-learning|situé]], et un coût que l'IA impose, puisque les [[llm|grands modèles de langue]] énergivores qui tournent sur l'ordinateur portable de chaque étudiant portent une empreinte environnementale propre. Les deux moitiés sont traitées ensemble, parce que l'éducation à la [[sustainability|durabilité]] dispensée par un outil à forte intensité carbone soulève une question qu'aucun cadre unique ne résout à lui seul.

## Questions à examiner

- « L'IA et l'éducation à l'environnement » peut recouvrir deux choses très différentes : utiliser l'IA pour enseigner *au sujet du* climat et du développement durable, et réduire le coût environnemental de *l'usage de* l'IA dans les salles de classe. Laquelle entendez-vous dans votre établissement — et laquelle dispose d'une ligne budgétaire ?
- Si une [[higher-ed|université]] enseigne les sciences du climat avec un [[llm|grand modèle de langue]] énergivore sur l'ordinateur portable de chaque étudiant, a-t-elle fait progresser l'éducation à l'environnement ou l'a-t-elle sapée ? Que faudrait-il pour que la réponse soit « les deux » ?
- [[ai-assisted-inquiry-ssi-climate|Une expérience]] a montré que l'enquête assistée par IA améliorait la prise de décision en matière de climat par rapport à l'enquête seule, les gains se concentrant sur les étapes les plus faibles. Feriez-vous confiance à une séquence sur le climat assistée par IA dans votre classe, et que voudriez-vous constater au préalable ?
- Presque aucun article d'[[ai-education|AIED]] ne rend compte de son empreinte de calcul ou de carbone. Un impact [[sustainability|de durabilité]] non déclaré est-il un problème de recherche, d'approvisionnement, d'enseignement, ou aucun des trois ?

## Introduction

L'**éducation à l'environnement** développe la compréhension qu'ont les [[learners|apprenants]] des systèmes écologiques, du climat et de l'interdépendance entre l'humain et son environnement, ainsi que les dispositions et les compétences pour agir en conséquence. Elle est souvent désignée institutionnellement comme l'éducation au développement durable (EDD) ou l'« éducation verte ». Dans un contexte d'IA en éducation, le terme porte une tension qui traverse le domaine sans toujours être nommée. La tension oppose **l'IA comme outil pour l'éducation à l'environnement** (enseigner les contenus sur le climat et le développement durable au moyen d'outils [[generative-ai|génératifs]]) à **l'empreinte environnementale de l'IA elle-même** (le coût en carbone, en eau et en énergie des modèles que les établissements déploient). Ce sont des questions distinctes, avec des données probantes, des acteurs et des remèdes différents ; les confondre — comme le font plusieurs articles et la plupart des documents stratégiques — rend impossible de dire qui est responsable de quoi.([[daniel-ai-sustainability-scoping-review-2026|Daniel, 2026]])([[aied-carbon-footprint-reporting|Eimler, 2026]])

## Deux choses appelées « éducation à l'environnement avec l'IA »

- **L'IA pour l'éducation à l'environnement** — utiliser l'IA pour enseigner des contenus environnementaux, développer une conscience du développement durable ou soutenir les compétences vertes. Cette moitié compte des cadres d'analyse, une étude par questionnaire auprès des [[teacher-role|enseignants]] et une expérience de classe.
- **L'empreinte de l'IA dans l'éducation** — les émissions et l'usage des ressources des modèles et de l'infrastructure employés pour l'enseignement, quelle que soit la matière. Cette moitié compte une revue des pratiques de déclaration, un [[benchmark|repère de référence]] d'ingénierie et une petite étude d'interface — et rien sur l'empreinte de l'IA employée spécifiquement pour l'éducation à l'environnement.

Un troisième volet, plus faible, traite l'« apprentissage durable » comme une propriété [[pedagogy|pédagogique]] plutôt qu'environnementale : un apprentissage qui persiste et se transfère plutôt que d'être court-circuité par le [[cognitive-offloading|délestage cognitif]]. Il partage le vocabulaire de la durabilité mais n'est pas une affirmation environnementale.([[zhu-e3-hot-embodied-intelligence-sustainable-learning|Zhu, 2026]])

## Enseigner les sujets environnementaux et climatiques avec l'IA

La donnée probante la plus solide est une quasi-expérience à trois groupes utilisant le changement climatique comme question socio-scientifique. Les étudiants qui travaillaient avec un partenaire d'IA au sein d'une tâche d'[[inquiry-based-learning|enquête]] structurée ont surpassé leurs camarades en enquête seule (d = 0.69) et ceux suivant un enseignement traditionnel (d = 1.88) sur une [[rubrics|grille]] de prise de décision, avec les gains les plus importants sur les étapes où les étudiants entraient les plus faibles — le suivi et la gestion adaptative, et la production d'alternatives. La condition IA était *additionnelle* à l'enquête plutôt qu'un remplacement, et le recueil et l'analyse des données n'ont pas séparé les groupes du tout, ce qui suggère que l'IA a soutenu le raisonnement sur les compromis plutôt que la collecte de preuves.([[ai-assisted-inquiry-ssi-climate|Gousopoulos, 2026]])

Au niveau du [[curriculum-design|programme]], le cadre AI-SEE intègre l'IA dans un [[engineering-education|programme d'ingénierie]] selon quatre piliers (piloté par l'intelligence, renforcé par le vert, porté par la responsabilité, intégré à la pratique) plutôt que comme un module de durabilité rapporté ; un pilote mené auprès de 144 étudiants a rapporté des gains de conscience du développement durable et d'[[student-engagement|engagement]] comportemental aux niveaux personnel, académique, professionnel et social. Les auteurs mettent en garde : il s'agit de données d'entretien issues d'un seul établissement, auto-déclarées, recueillies à un seul moment, dans un seul programme chinois des transports.([[liu-ai-sustainable-engineering-education-2026|Liu, 2026]])

Deux études plus modestes portent sur le volet conception. Une [[learning-design|conception pédagogique]] assistée par IA sous contraintes de pédagogie du développement durable a amélioré les plans de cours d'enseignants en formation initiale avec un effet invraisemblablement élevé (d = 2.80, 28 équipes, pas de groupe témoin). Par ailleurs, une étude par équations structurelles portant sur 122 enseignants en poste a montré que l'usage *pratique* de l'IA sur des tâches scientifiques et d'énergie verte, ainsi que la participation à l'élaboration de matériels alignés sur l'EDD, prédisaient la capacité d'intégration de l'IA, tandis que les connaissances abstraites sur l'IA et les attitudes ne le faisaient pas — bien qu'un [[self-report-measures|questionnaire]] dichotomique et un construit de connaissance faible limitent la portée de ces résultats.([[talebzadeh-ai-green-education-2026|Talebzadeh, 2026]])([[riandi-teacher-ai-green-energy-education-2026|Riandi, 2026]])

La communication est un résultat manquant dans cette littérature. [[beghi-teaching-environmental-science-communication-multimodal-2026|Beghi et coll. (2026)]] proposent un cadre à trois niveaux pour la communication en science de l'environnement, couvrant les niveaux micro, méso et macro, et l'explorent à travers six cas appliqués, dont des sentiers glaciologiques, un jeu d'empreinte carbone et une exposition enrichie par l'IA générative. Ils présentent la multimodalité comme le principe récurrent et notent que les formats immersifs et soutenus par l'IA peuvent élargir l'engagement, mais l'évaluation reste inégale et le cadre est un étayage exploratoire plutôt qu'un modèle validé.

Les contextes de plein air et de terrain constituent un axe à part, et le plus mince. Une revue préliminaire a recensé 60 enregistrements, évalué 24 textes intégraux et retenu 12 études sur l'IA en éducation en plein air ; les applications se regroupaient autour de la classification assistée, de la qualité des données, de la documentation et de la génération d'hypothèses, presque toutes en contexte secondaire ou de recherche, et les auteurs n'ont trouvé aucune donnée probante solide d'une amélioration des résultats d'apprentissage. Leur cycle en six phases place l'[[inquiry-based-learning|enquête]] en premier : l'IA n'apparaît qu'à la quatrième phase, après que les étudiants ont formulé des hypothèses sans elle, et chaque production est vérifiée au regard de l'observation, des guides de terrain et de l'éducateur ([[peluso-cassese-outdoor-education-ai-framework-2026|Peluso Cassese et al., 2026]]).

## L'empreinte environnementale de l'IA dans l'éducation

C'est ici que les données probantes sont les plus minces. Une revue de l'ensemble des 396 articles des actes de l'AIED 2025 a mis au jour une « adoption des grands modèles de langue sans déclaration » : la plupart des projets utilisent des [[llm|grands modèles de langue]], 85 articles ont déclaré un coût de calcul, et seulement 57 ont mentionné un impact environnemental — en employant des métriques incompatibles, de sorte que le domaine ne peut pas agréger ses propres données probantes. Les auteurs soutiennent que le fait de ne pas déclarer le coût environnemental constitue en soi une préoccupation [[ethics|éthique]], et proposent une méthode [[open-source|open source]] (CodeCarbon associée à une estimation des FLOPs à deux paramètres pour les modèles propriétaires).([[aied-carbon-footprint-reporting|Eimler, 2026]])

Du côté de l'apprenant, une interface de rétroaction écologique exposant le compromis latence-carbone pendant l'usage en direct d'un grand modèle de langue a été étudiée auprès de 89 [[undergraduate-education|étudiants de premier cycle]] en informatique dans un cours d'éthique du calcul : les étudiants ont choisi le mode le moins carboné dans environ 45% des interactions à faible latence, mais dans moins de 5% des cas à latence élevée, et la conscience du développement durable a augmenté significativement ce choix. L'échantillon est petit et inhabituellement bien informé sur le plan technique, mais c'est la seule donnée probante directe montrant que l'information sur l'empreinte fait bouger les apprenants — et elle suggère que la contrainte déterminante est la patience, non les valeurs.([[llm-environmental-impact-student-usage-2026|Kim et al., 2026]])

Les données probantes sur l'atténuation proviennent d'un assistant de base de connaissances en [[cs-education|informatique]] déployé sur site, sur un seul GPU grand public (12 Go de VRAM), avec des contenus sous licence ouverte : 1.8 mWh par requête au mieux — environ 0.54 Wh pour une classe de 30 étudiants soumettant dix requêtes chacun — avec un [[llm-training-and-fine-tuning|ajustement fin]] conscient de la quantification qui contient à la fois la perte de précision et l'augmentation de l'[[hallucination-risk|hallucination]] que la seule compression avait provoquée. C'est un repère de référence d'ingénierie, non une étude d'apprentissage, mais il montre que la question de l'empreinte a des leviers de conception (ancrage, quantification, lieu de déploiement), et pas seulement des leviers de discipline d'usage.([[shen-sustainable-ai-knowledge-base-cs-education-2026|Shen, 2026]])

## Compétences vertes, conscience du développement durable et capacité des enseignants

Ensemble, ces études décrivent un agenda de compétences vertes mis en œuvre de manière inégale : la conscience du développement durable comme résultat curriculaire, l'élaboration de matériels alignés sur l'EDD comme mécanisme de développement de la capacité des enseignants, et la prise de décision climatique comme compétence de raisonnement mesurable. Le volet critique en valeurs fournit la mise en garde : une analyse conceptuelle soutient que la contribution de l'IA à une éducation durable est **conditionnelle et médiée par la gouvernance**, ne soutenant la durabilité que lorsque l'adoption est subordonnée à des valeurs éducatives explicites et à des finalités centrées sur l'humain — ce qui place la [[governance|gouvernance]] et la [[critical-pedagogy|pédagogie critique]] à l'intérieur de l'éducation à l'environnement plutôt qu'à côté d'elle.([[alsuhaymi-sustainable-education-ai-digitalization-2026|Alsuhami and Atallah, 2026]])

La [[meta-analysis-systematic-review|revue de cadrage]] qui organise cette littérature fournit le propre verdict du champ sur l'échelle : les applications se concentrent autour de la gestion de l'énergie, du suivi du climat et des programmes de campus vert, mais sont limitées en ampleur, manquent souvent de lignes directrices éthiques ou environnementales, et une grande partie de la recherche reste conceptuelle ou à l'état de petit pilote. La couverture est biaisée en faveur de l'Amérique du Nord et de l'Europe, avec presque rien du [[global-south|Sud global]] au-delà de quelques études sud-africaines.([[daniel-ai-sustainability-scoping-review-2026|Daniel, 2026]])

## Ce que les données probantes n'établissent pas encore

- **Aucune donnée probante sur l'empreinte propre à l'éducation à l'environnement.** Les chiffres du carbone et de l'énergie proviennent d'études générales sur les grands modèles de langue et d'un repère de référence en contexte informatique ; rien ne mesure le coût environnemental d'un programme sur le climat ou d'EDD assisté par IA.
- **Aucune donnée probante sur les gains d'apprentissage liés aux interventions sur l'empreinte.** La rétroaction écologique a changé les choix dans une étude de type laboratoire ; rien ne montre qu'elle change les habitudes, les résultats d'[[assessment|évaluation]] ou l'approvisionnement.
- **Aucune donnée probante causale pour les cadres de programme.** AI-SEE est une étude de cas auto-déclarée sur un seul site et E3-HOT un schéma de conception sans étude de mise en œuvre ; le résultat de conception de leçon en SDP n'a pas de groupe témoin.
- **Aucune donnée probante à grande échelle ou intercontextes.** Chaque résultat empirique présenté ici provient d'un seul site, et les études sur les enseignants reposent sur de petits échantillons raisonnés avec des instruments faibles.
- **Les deux moitiés sont rarement étudiées ensemble**, bien que toutes deux concernent la même salle de classe.

## Implications pour la pratique

1. **Nommez la question à laquelle vous répondez.** Les stratégies qui emploient le mot « durabilité » à la fois pour l'IA au service de l'enseignement du climat et pour l'empreinte propre de l'IA masquent le déficit de responsabilité que relèvent [[daniel-ai-sustainability-scoping-review-2026|Daniel et coll. (2026)]] ; gardez les agendas séparés, avec des responsables distincts.
2. **Traitez la déclaration d'empreinte comme une infrastructure de champ.** Déclarer le calcul et le carbone aux côtés de la précision — avec un énoncé de durabilité même lorsque la mesure est imparfaite — est la seule issue au problème des métriques incompatibles.
3. **Concevez pour l'apprenant impatient.** Si l'option la moins carbonée coûte de la latence perçue, la plupart des étudiants ne la prendront pas : maintenez la latence basse, exposez les contrôles et décrivez l'impact en termes de résultats concrets, non en unités de carbone abstraites.
4. **Préférez un déploiement plus léger là où la pédagogie le permet.** Ancrer un modèle dans un jeu de données local sous licence et le quantifier avec ajustement fin a donné une précision utilisable pour une fraction de l'énergie — réutilisez ce schéma avant de passer à l'inférence en nuage à grande échelle.
5. **Développez la capacité des enseignants par l'élaboration de matériels, non par des campagnes de sensibilisation,** et comblez le manque de données du [[global-south|Sud global]] plutôt que d'importer des données probantes des contextes nord-américain et européen.

## Idées fausses courantes

- **« L'IA en éducation à l'environnement fournit surtout de l'information. »** Les gains mesurés portent sur la **prise de décision** : les étudiants travaillant avec un partenaire d'IA au sein d'une tâche d'[[inquiry-based-learning|enquête]] structurée ont surpassé leurs camarades en enquête seule (**d = 0.69**) et l'enseignement traditionnel (**d = 1.88**) sur une mesure de prise de décision, les gains étant **concentrés sur les étapes les plus faibles**. L'effet porte sur la qualité du raisonnement, aux points où les étudiants étaient les plus faibles.
- **« L'enquête seule est l'ingrédient actif. »** L'enquête assistée par IA **a amélioré la prise de décision climatique par rapport à l'enquête seule**, la contribution de l'IA s'ajoutait donc à la structure pédagogique plutôt que de s'y substituer.
- **« De grands effets issus de petits échantillons restent de grands effets. »** La [[learning-design|conception pédagogique]] assistée par IA sous contraintes de pédagogie du développement durable **a amélioré les plans de cours d'enseignants en formation initiale avec un d = 2.80 sur 28** participants — le mot des évaluateurs eux-mêmes est *invraisemblablement élevé*, et un effet de cette taille issu de cet échantillon doit être traité comme un signal plutôt que comme une estimation.
