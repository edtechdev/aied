---
title: Recherche quantitative
created: "2026-08-24T02:05:00-04:00"
updated: "2026-12-25T23:03:30-05:00"
type: concept
assessment: [educational-measurement]
research_method: [survey, experiment]
confidence: high
methods: [quantitative-research, research-methods-aied]
translation_of: concepts/quantitative-research
source_updated: "2026-12-20T05:29:26-05:00"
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
connected_concepts: [longitudinal-research, research-methods-aied, qualitative-research, mixed-methods-research, educational-measurement, item-response-theory, rct, learning-gains, student-engagement, self-efficacy, technology-acceptance-model, self-report-measures]
connected_articles: [access-not-enough-ai-tutoring-2026, genai-can-harm-teaching-rct-2026, acceptance-ai-english-tools-2026, tian-genai-learning-adoption-pathways-2026, teacher-education-ai-literacy-sdt-2026, jin-glat-genai-literacy-assessment, ai-lms-middle-school-longitudinal, adaptive-pretesting-retention, synthetic-educational-data-structural-fidelity-2026, liu-course-integrated-ai-tutoring-rct-2026, sriram-ethical-ai-medical-education-bibliometric-2026, li-nursing-genai-interaction-self-regulated-learning-2026, wang-ai-disruption-design-innovation-competence-2026, callejon-gil-explainable-ai-entrepreneurial-intention-2026]
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **Recherche quantitative** — la famille des méthodes empiriques qui recueillent et analysent des données *numériques* pour décrire des régularités, tester des relations et estimer des effets causaux. Dans l'[[ai-education|IA en éducation]], les méthodes quantitatives quantifient si et comment les outils d'IA affectent les [[learning-gains|résultats d'apprentissage]], l'[[student-engagement|engagement]], la [[motivation|la motivation]] et l'[[self-efficacy|le sentiment d'efficacité personnelle]], et modélisent les mécanismes psychologiques et comportementaux de l'usage de l'IA. Elles fournissent l'ampleur, la précision et la puissance inférentielle causale que les [[qualitative-research|méthodes qualitatives]] échangent contre la profondeur et le contexte.

## Questions à examiner

- « Les étudiants qui utilisent un [[intelligent-tutoring|tuteur IA]] obtiennent de meilleurs scores » — avant de lire, s'agit-il d'une affirmation sur la causalité ou sur la corrélation, et quel élément de preuve unique convertirait l'une en l'autre ?
- Une enquête transversale peut tester un modèle médiationnel complexe sans jamais établir de causalité. Pourquoi deux variables pourraient-elles être corrélées dans une enquête même lorsque aucune des deux ne cause l'autre ? Pouvez-vous imaginer une manière d'être réellement induit en erreur par une telle corrélation en éducation ?
- Les instruments quantitatifs ne valent que ce qu'ils mesurent, et des instruments peuvent mesurer le mauvais construit. Lorsque vous remplissez un questionnaire d'auto-déclaration sur la « confiance » ou l'« engagement », que pourrait-il capter à la place, et comment le découvririez-vous ?
- Un essai randomisé assigne aléatoirement des [[learners|apprenants]] à des conditions pour estimer un effet causal. Qu'est-ce qui rend l'assignation aléatoire puissante, et quels problèmes pratiques et [[ethics|éthiques]] surgissent lorsque le « traitement » est un outil d'IA potentiellement utile que l'on refuse à certains étudiants ?
- Les conceptions longitudinales suivent les mêmes apprenants dans le temps — essentiel pour distinguer la performance gonflée par l'IA de l'apprentissage durable. Pourquoi un instantané unique de scores élevés ne révélerait-il pas si l'apprentissage a réellement eu lieu ?
- Le travail quantitatif fournit l'ampleur et la puissance causale ; le travail qualitatif fournit la profondeur et le sens. Avant de lire l'appariement, où pensez-vous que les nombres seuls vous ont le plus vraisemblablement induit en erreur sur une affirmation d'apprentissage, et quelle méthode ajouteriez-vous pour le vérifier ?

## Introduction

La recherche quantitative couvre les conceptions descriptives (mesurer la prévalence et les régularités), les conceptions corrélationnelles/observationnelles (tester des relations entre variables) et les conceptions expérimentales et quasi-expérimentales (estimer des effets causaux). Ce qui les unifie est la réduction systématique des observations à des nombres, analysés par la statistique, et la priorité accordée à la **fiabilité, la validité et la généralisabilité** — les préoccupations centrales de l'[[educational-measurement|la mesure en éducation]].

## Les principales approches quantitatives

### Études longitudinales et de panel

La mesure répétée des mêmes apprenants transforme une corrélation en trajectoire : les modèles de panel séparent un trait stable d'un changement propre à l'occasion, et les modèles de croissance estiment la forme et le rythme du changement entre les vagues. Les familles de devis, les menaces qui mordent dans les études sur l'IA (attrition, dérive des outils, performance assistée) et les exemples les plus solides du corpus sont traités dans la page sur la [[longitudinal-research|recherche longitudinale]].

### L'enquête et la recherche corrélationnelle
Les enquêtes transversales mesurent les attitudes auto-déclarées, les perceptions, la motivation, l'[[self-efficacy|le sentiment d'efficacité personnelle]] et l'acceptation technologique, souvent modélisées par régression ou par modélisation par équations structurelles (SEM/PLS-SEM) pour tester des relations et des médiateurs hypothétiques. Celles-ci dominent la littérature, en particulier pour les questions d'acceptation, de motivation et de mécanismes psychologiques. [[acceptance-ai-english-tools-2026|L'acceptation des outils d'anglais assistés par l'IA]] s'appuie sur le [[technology-acceptance-model|TAM]] avec la SEM ; [[tian-genai-learning-adoption-pathways-2026|les trajectoires d'adoption de l'IA générative]] utilisent la PLS-SEM, la fsQCA et la cartographie importance-performance ; la [[teacher-education-ai-literacy-sdt-2026|littératie IA des enseignants]] utilise des enquêtes validées factoriellement fondées sur la [[self-determination-theory|la théorie de l'autodétermination]].

- **Forces :** de grands échantillons ; une couverture large et peu coûteuse ; le test de modèles médiationnels complexes ; la faisabilité pour des attitudes difficiles à observer.
- **Limites :** les données transversales ne peuvent établir de causalité ; le biais d'auto-déclaration ; l'échantillonnage de commodité limite la généralisabilité ; les médiateurs sont inférés de la covariance, non de la manipulation. Voir [[self-report-measures|les mesures auto-déclarées]] pour le traitement côté instrument de ces limites.
- **Un modèle de médiation saturé ne peut pas tester son propre ordonnancement.** Une enquête à une seule vague portant sur 1 020 étudiants en soins infirmiers a décomposé un effet total de 1.36 en un effet direct de 0.92 et un effet indirect de 0.44 via l'[[self-regulated-learning|apprentissage autorégulé]], soit 32.35% du total, avec un modèle qui compte autant de paramètres libres que de covariances observées et reproduit donc les données par construction ([[li-nursing-genai-interaction-self-regulated-learning-2026|Li et coll. (2026)]]).

- **Une étiquette « partielle » peut reposer sur un intervalle qui frôle zéro.** Chez 438 étudiants universitaires chinois, le chemin direct de l'usage de l'IA à la performance était de β = 0.18, IC à 95 % (0.02, 0.34) ([[yuan-ai-assisted-learning-engagement-performance-2026|Yuan et al. (2026)]]).
**Un effet indirect total proche de zéro peut masquer deux chemins actifs.** Dans une vague d'auto-déclaration portant sur 568 étudiants en design, l'association indirecte passait par 0.0929 via la focalisation sur la promotion et -0.0884 via la focalisation sur la prévention, pour une somme de 0.0045 tandis que le chemin direct portait 98.7% du total ([[wang-ai-disruption-design-innovation-competence-2026|Wang et coll. (2026)]]).

- Les corrélations et les coefficients conditionnels peuvent différer de signe, et pas seulement de taille : dans une décomposition de Shapley de l'intention entrepreneuriale de 531 étudiants en commerce ([[callejon-gil-explainable-ai-entrepreneurial-intention-2026|Callejon-Gil et coll., 2026]]), l'optimisme (r = 0.09) et la vigilance (r = 0.12) corrélaient positivement avec le résultat mais contribuaient négativement une fois la passion et la personnalité proactive incluses. Lire l'importance à partir des seules corrélations bivariées aurait inversé la direction des deux prédicteurs.

### La recherche expérimentale et quasi-expérimentale
Les expériences assignent aléatoirement des apprenants à des conditions (par ex., tuteur IA contre tuteur humain, ou assisté par l'IA contre non assisté) pour estimer des effets causaux sur les résultats. Les **essais contrôlés randomisés ([[rct|ECR]])** constituent l'étalon-or pour la validité interne. [[access-not-enough-ai-tutoring-2026|Une étude de terrain randomisée sur le soutien humain associé au tutorat par IA]] et [[genai-can-harm-teaching-rct-2026|un essai randomisé sur l'IA générative dans l'enseignement]] utilisent l'assignation pour isoler des effets causaux. Les conceptions **quasi-expérimentales** (pré/post, groupes appariés sans randomisation) sont plus faisables dans des classes intactes mais plus faibles sur les affirmations causales.

[[kestin-ai-tutoring-outperforms-active-learning-rct-2025|Kestin et al. (2025)]] adoptent à la place un croisement intra-sujet : chaque étudiant rencontre le même contenu de [[physics-education|physique]] deux fois, une fois dans une leçon d'[[active-learning|apprentissage actif]] en classe et une fois par le biais du propre tuteur IA du cours, avec des pré- et post-tests autour de chacune, si bien que chaque apprenant sert de propre témoin et que les différences interindividuelles s'annulent.

- **Forces :** l'inférence causale la plus forte ; une mesure nette des résultats ; le soutien à l'estimation des tailles d'effet et aux affirmations d'efficience.
- **Limites :** coûteuses et lentes ; des conditions artificielles réduisent la validité écologique ; des outils d'IA évoluant rapidement datent rapidement les expériences ; de petits échantillons sous-alimentent la détection d'effets ; des contraintes éthiques sur le retrait d'outils utiles.
- **Un essai randomisé par groupes sur l'accès exige une vérification de l'appropriation.** Avec environ 15% des étudiants des classes traitées qui ont un jour utilisé le tuteur, l'estimation en intention de traiter de l'étude reflète l'effet d'avoir introduit l'outil, permission et substitution comprises, plutôt que l'effet isolé des séances individuelles ([[liu-course-integrated-ai-tutoring-rct-2026|Liu et al. (2026)]]).

### La recherche longitudinale
Les conceptions longitudinales suivent les mêmes apprenants dans le temps, captant le changement, la croissance et l'apprentissage durable que la mesure à un instant unique manque. [[ai-lms-middle-school-longitudinal|Une étude longitudinale sur un LMS]] suit des étudiants sur une année scolaire. Les conceptions longitudinales sont essentielles pour distinguer la performance gonflée par l'IA de l'[[genai-performance-vs-learning|apprentissage durable]].

Les comparaisons entre jeux de données ont besoin d'un point de travail fixe : un contrôle structurel de données éducatives synthétiques a constaté qu'analyser chaque jeu de données à son propre seuil inversait un contraste qui tenait à un point partagé, et que sa comparaison par substitut n'exigeait que les données synthétiques et des permutations d'elles-mêmes — un nul fondé sur les permutations plutôt qu'un seuil absolu ([[synthetic-educational-data-structural-fidelity-2026|Inoue & Yasutake (2026)]]).

### La quantification computationnelle et psychométrique
Les méthodes quantitatives incluent aussi la mesure directe des construits par des instruments — le domaine de l'[[educational-measurement|la mesure en éducation]] et de l'[[item-response-theory|théorie de la réponse à l'item]]. Le [[jin-glat-genai-literacy-assessment|GLAT]] est un instrument quantitatif de 20 items validé par la TRI ; les [[educational-measurement|instruments de mesure]] portant sur l'[[ai-literacy|littératie en IA]], l'acceptation et l'auto-efficacité fournissent les échelles validées dont dépendent la recherche par enquête et par expérience.

L'analyse bibliométrique est une autre famille quantitative : [[sriram-ethical-ai-medical-education-bibliometric-2026|Sriram et al. (2026)]] cartographient 1,403 publications en [[medical-education|éducation médicale]] à travers des réseaux de cooccurrence de pays, d'institutions et de mots-clés, lisant la forme d'une littérature plutôt que d'en évaluer les études, ce qui fait de leur conclusion, selon laquelle la recherche sur la [[governance|gouvernance]] n'a pas suivi le rythme des tests de capacités, une affirmation sur le champ et non sur l'apprentissage.

## Comment la recherche quantitative apparaît dans l'IA en éducation

- **Efficience et affirmations causales.** Les essais randomisés et les quasi-expériences testent si les outils d'IA améliorent l'apprentissage ([[access-not-enough-ai-tutoring-2026|Robinson et al., 2026]], [[genai-can-harm-teaching-rct-2026|Sungu et al. (2026)]], [[adaptive-pretesting-retention|Akgun et al. (2026)]]).

- **Pré-enregistrement et réplication.** [[chatbot-outreach-course-performance-2026|Meyer et al. (2026)]] énoncent leurs hypothèses et leur plan d'analyse avant l'essai et regroupent la comparaison randomisée sur deux semestres et deux grands cours asynchrones, si bien que l'estimation repose sur un plan fixe et sur une réplication plutôt que sur un échantillon unique.
- **Modélisation des mécanismes.** La SEM/PLS-SEM teste les médiateurs et modérateurs de l'adoption de l'IA et de l'apprentissage ([[tian-genai-learning-adoption-pathways-2026|Tian et al. (2026)]], [[acceptance-ai-english-tools-2026|Wu et al. (2026)]], [[teacher-education-ai-literacy-sdt-2026|Chiu et al. (2026)]]).

- **Modèles de panel qui séparent les effets intra-personne des effets inter-personnes.** [[genai-reliance-human-agency-collaborative-learning-2026|Wu et Lu (2026)]] estiment un modèle de panel à effets aléatoires croisés sur trois vagues de données d'écriture collaborative, ce qui sépare les différences stables entre étudiants de l'ordre temporel intra-personne — la distinction qui autorise à lire l'accroissement de la dépendance comme précédant une chute de l'[[agency|agence]] perçue plutôt que comme l'accompagnant simplement.
- **Mesure et développement d'échelles.** Le développement et la validation d'instruments quantitatifs sont bien documentés ([[jin-glat-genai-literacy-assessment|GLAT]], [[educational-measurement|la mesure en éducation]]).

- **Performance contre apprentissage durable.** [[barcaui-chatgpt-cognitive-crutch-knowledge-retention-2025|Barcaui (2025)]] randomise 120 étudiants vers une étude assistée par l'IA ou traditionnelle et mesure la rétention par un test surprise de 20 questions 45 jours après l'intervention, si bien que le résultat est ce qui a survécu au délai plutôt que ce qui est apparu à la fin de la séance.

## Implications pour la pratique

Les chercheurs peuvent enregistrer au préalable le résultat principal et le plus petit effet que le plan peut détecter avant le recrutement, car cet engagement détermine lequel de plusieurs résultats corrélés sera cru.

Les chercheurs peuvent rapporter, à côté d'une estimation en intention de traiter, combien de participants assignés ont un jour utilisé l'outil, afin qu'une offre d'accès ne soit pas lue comme l'effet de l'utilisation.

Les chercheurs peuvent tester l'apprentissage après un délai plutôt qu'uniquement à la fin de la séance, puisque les plans qui l'ont fait séparaient la performance de la rétention durable.

Les chercheurs peuvent préférer un plan avec une ligne de base mesurée ou un ordre randomisé à un modèle de covariance à une seule vague, car un modèle entièrement paramétré reproduit ses données par construction.

Les décideurs politiques peuvent demander le nombre de grappes et le taux d'appropriation lorsqu'une étude portant sur plusieurs milliers d'étudiants est décrite comme grande, car une assignation par enseignant peut ramener l'échantillon effectif à quelques dizaines.

Les chercheurs peuvent fixer un seul point de travail avant de comparer des jeux de données, car analyser chacun à son propre seuil inversait un contraste qui tenait à un point partagé.

## Forces et limites

- **Forces :** la précision et la puissance statistique ; la généralisabilité à des populations définies ; l'inférence causale (avec les conceptions expérimentales) ; une couverture efficiente sur de grands échantillons ; un caractère cumulatif et comparable d'une étude à l'autre.
- **Limites :** elle capte ce qui est mesurable, manquant souvent le processus, le sens et le contexte (voir [[qualitative-research|recherche qualitative]]) ; le biais d'auto-déclaration ; les instruments peuvent mesurer le mauvais construit (voir [[educational-measurement|les problèmes de mesure]]) ; la corrélation sans causalité ; un caractère artificiel et lent relativement au changement de l'IA.
- **Le regroupement peut échouer à l'échelle d'une revue.** Une revue PRISMA de 103 études sur l'[[generative-ai|IA générative]] dans l'[[higher-ed|enseignement supérieur]] n'a réalisé aucune [[meta-analysis-systematic-review|méta-analyse]] parce que les conceptions, les comparateurs et les mesures étaient trop hétérogènes, rapportant à la place un accord sur la typologie des résultats de κ = 0,781 ([[hawi-genai-higher-ed-uses-outcomes-risks-2026|Hawi et Samaha (2026)]]).

Les méthodes quantitatives et [[qualitative-research|qualitatives]] sont complémentaires — le travail quantitatif fournit l'ampleur et la puissance causale, le travail qualitatif fournit la profondeur et le sens. Les [[mixed-methods-research|conceptions mixtes]] les combinent. Voir [[research-methods-aied|les méthodes de recherche en AIED]] pour la comparaison complète des méthodes et les contrastes entre les conceptions expérimentales, par enquête, qualitatives et autres.

## Idées fausses courantes

- **« Une estimation en intention de traiter décrit ce que fait l'outil. »** Dans un essai randomisé par groupes sur l'accès où **environ 15% des étudiants des classes traitées ont un jour utilisé le tuteur**, l'estimation en intention de traiter reflète **l'effet d'introduire** l'outil plutôt que l'effet de l'utiliser. Une appropriation faible fait d'un chiffre en intention de traiter un énoncé sur la mise en œuvre, et le présenter comme un effet de l'outil surestime ce qui a été mesuré.
- **« La performance à la tâche est le résultat. »** [[barcaui-chatgpt-cognitive-crutch-knowledge-retention-2025|Barcaui (2025)]] randomise **120 étudiants** entre étude assistée par IA et étude traditionnelle et mesure la **rétention** — la conception qui sépare la performance immédiate de l'apprentissage durable. Une étude qui s'arrête à la tâche a mesuré la quantité la plus facile.
- **« Les comparaisons entre jeux de données sont simples. »** Un contrôle structurel de données éducatives synthétiques a constaté qu'**analyser chaque jeu de données à son propre seuil inversait un contraste qui tenait à un point de travail partagé**. Le signe de la comparaison dépendait d'un choix analytique, ce qui est le type de fragilité qu'un point de travail préenregistré existe pour prévenir.
