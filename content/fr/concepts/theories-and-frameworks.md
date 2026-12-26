---
title: "Théories et cadres"
created: "2026-09-19T05:40:00-04:00"
updated: "2026-12-25T23:03:30-05:00"
type: concept
foundations: [ai-education, theory-development-aied, philosophy-of-ai-in-education]
pedagogy: [learning-theories]
assessment: [assessment-validity, item-response-theory]
methods: [research-methods-aied]
confidence: high
connected_concepts: [bloom-taxonomy, item-response-theory, learning-sciences, learning-theories, limitations-in-aied-research, philosophy-of-ai-in-education, research-methods-aied, technology-acceptance-model, theory-development-aied, tpack, universal-design-for-learning]
connected_articles: [genai-chatbots-language-learning-affordances-review-2026, ai-game-based-learning-systematic-review-2026, rismanchian-ai-education-four-decades-aixed-2026, educating-minds-generative-ai-2026, activity-theory-teacher-pd-ai-agent-design-2026, activity-theory-teachers-adoption-ai-sem-2026, generativism-learning-theory, learning-with-machines-toward-a-theory-of-epistemic-co-agency, absent-cognitive-baseline-2026, yan-agentivism-learning-theory-ai-2026, ai-literacy-instrument-development-systematic-review-2026, mishra-control-vs-agency-history-2025, wells-genai-research-assistant-sociology-2026, gavrilas-kotsis-ai-frameworks-integrative-review-2026, dawson-owl-assessment-frameworks-tasks-ai-2026, boyd-ai-psychology-human-connection-2026]
translation_of: concepts/theories-and-frameworks
source_updated: "2026-12-24T07:35:56-05:00"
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
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **Théories et cadres (Theories and frameworks)** — l'inventaire de travail des structures explicatives et organisationnelles que la recherche sur l'IA en éducation utilise réellement. Les théories expliquent pourquoi l'apprentissage se produit ([[learning-theories|théories de l'apprentissage]], [[self-determination-theory|théorie de l'autodétermination]], [[sociocultural-learning|théorie socioculturelle]], [[activity-theory-aied|théorie de l'activité]]) ; les cadres organisent les décisions de conception, d'enseignement et d'adoption ([[tpack|TPACK]], [[samr-model|SAMR]], [[technology-acceptance-model|modèles d'adoption des technologies]], [[icap-framework|ICAP]], [[universal-design-for-learning|conception universelle de l'apprentissage]]) ; les modèles rendent les affirmations sur l'apprentissage testables et calculables ([[item-response-theory|théorie de la réponse aux items]], [[assessment-validity|validité de l'évaluation]], [[knowledge-tracing|traçage des connaissances]]). Utilisez l'inventaire pour trouver la lunette sur laquelle repose une étude, ou pour en choisir une pour vos propres travaux.

## Questions à examiner

- Une théorie prédit ce qui se produit lorsque quelque chose change ; un cadre vous indique à quoi prêter attention. Lorsqu'une étude rapporte un gain sous la bannière d'un cadre mais ne fait aucune prédiction qui aurait pu échouer, qu'a-t-on réellement appris ?
- Le [[tpack|TPACK]], le [[samr-model|SAMR]], la [[universal-design-for-learning|conception universelle de l'apprentissage]], les [[technology-acceptance-model|modèles d'adoption]] et le [[icap-framework|cadre ICAP]] précèdent tous les [[llm|grands modèles de langue]]. Lesquelles de leurs parties tiennent-elles encore lorsque l'outil peut écrire, expliquer et s'adapter de lui-même, et comment le sauriez-vous ?
- Plusieurs des théories cataloguées ci-dessous ont été forgées pour l'IA au cours des dernières années. Que faudrait-il pour que l'une d'elles soit fausse, et quelqu'un a-t-il cherché à le montrer ?
- L'adoption est souvent rapportée comme un mouvement à travers des stades. Si un collègue rapporte que son cours est passé cette année « de la substitution à la redéfinition », quelles preuves indépendantes demanderiez-vous avant de le croire ?
- Une grande partie de ce champ applique une théorie empruntée plutôt qu'il ne la teste. Choisissez un constat dont vous vous servez : pourrait-il être recadré comme un test de la [[self-determination-theory|théorie de l'autodétermination]], et quelle mesure cela exigerait-il ?

## Introduction

Chaque tuteur IA, [[feedback|système de rétroaction]] et tableau de bord incorpore des hypothèses sur la manière dont les gens apprennent, que les concepteurs l'énoncent ou non. L'inventaire rassemble les théories, les cadres et les modèles d'où proviennent ces hypothèses, ordonnés sommairement selon l'ampleur de leur usage dans la littérature de recherche actuelle, et indique brièvement à quoi chacun est utile. Les distinctions entre les trois étiquettes sont réelles mais mineures, et elles sont résumées vers la fin plutôt que traitées comme le sujet. Ce qui importe pratiquement est de savoir sur quelle lunette repose une affirmation, et si cette lunette peut la soutenir.

## Les théories de l'apprentissage appliquées par la littérature

Celles-ci expliquent des mécanismes : elles nomment les pièces qui font le travail et prédisent ce qui suit lorsque ces pièces changent. Dans la littérature sur l'IA, elles sont pour l'essentiel empruntées à la psychologie et aux [[learning-sciences|sciences de l'apprentissage]], et employées comme cadres interprétatifs autour d'un nouvel outil.

- **Les [[learning-theories|théories de l'apprentissage (parapluie)]]** — la famille dans son ensemble, incluant les pôles classiques du [[behaviorism|béhaviorisme]] et du [[constructivist|constructivisme]], ainsi que l'écart « constructivisme de nom, béhaviorisme de fait » qui revient dans les implémentations d'IA. Le connexionnisme et la [[cognitive-load-theory|théorie de la charge cognitive]] sont également couverts ici.
- **Le [[constructivist|constructivisme]]** — l'apprentissage comme construction active des connaissances. Il sous-tend le travail par [[project-based-learning|projets]], le tutorat par dialogue [[intelligent-tutoring|fondé sur l'IA]], et la critique selon laquelle les systèmes d'exercices et de rétroaction violent leur propre pédagogie déclarée.
- **La [[sociocultural-learning|théorie socioculturelle]]** — l'apprentissage comme médiatisé par les outils et l'interaction sociale, ce qui explique que l'IA soit théorisée comme un artefact médiateur plutôt que comme une simple aide.
- **L'[[mindset|état d'esprit]] et l'[[belonging|appartenance]]** — deux croyances sur soi qui expliquent la persévérance : le fait de considérer la capacité comme développable, et celui de compter l'étudiant comme membre du groupe dont le savoir est proposé. Ni l'une ni l'autre n'est une propriété d'un outil, si bien que toutes deux s'appliquent quelle que soit la technologie employée.
- **La [[activity-theory-aied|théorie de l'activité]]** — prend le système d'activité entier, contradictions incluses, comme unité d'analyse. Fréquente dans les études d'IA tournées vers les enseignants, où le constat intéressant est habituellement la tension entre outils, règles et communauté.
- **L'[[situated-learning|apprentissage situé]]** et **l'[[embodied-learning|apprentissage incarné]]** — l'apprentissage comme lié au contexte et au corps, le contrepoids au traitement de l'IA comme un médium purement linguistique.
- **La [[distributed-cognition|cognition distribuée]]** — la pensée répartie entre des personnes et des artefacts, ce qui cadre l'assistance par l'IA comme une redistribution du travail cognitif plutôt que comme une substitution à celui-ci.
- **La [[community-of-inquiry|communauté d'enquête]]** — les présences sociale, cognitive et pédagogique qui font fonctionner une expérience en ligne ; à la fois une théorie de l'expérience et un cadre de conception.
- **La [[self-determination-theory|théorie de l'autodétermination]]** — l'autonomie, la compétence et le lien avec autrui comme préconditions motivationnelles. Souvent l'explication avancée lorsque l'usage de l'IA élève l'engagement sans élever l'apprentissage.
- **Le [[cognitive-psychology|cognitivisme]]** — le traitement de l'information, la mémoire de travail, et la divergence entre le sentiment d'apprendre et l'apprentissage réel.
- **La théorie de la perception sociale (chaleur et compétence)** — importée de la cognition sociale et de la recherche sur les robots de service, elle cadre la manière dont les usagers jugent la crédibilité d'un [[agentic-ai|agent d'IA]] : la compétence perçue prédisait directement la crédibilité de la rétroaction de ChatGPT, tandis que la chaleur n'agissait qu'à travers une [[empathy|empathie]] quasi humaine (MES, 230 étudiants ; [[chatgpt-feedback-credibility-perceived-learning|Pérez-López et al. (2026)]]).
- **Une quatrième catégorie d'affordances a été proposée, pas testée.** En codant 24 études à l'aune d'un schéma d'affordances en trois parties, les auteurs de la revue ont constaté que l'engagement, la sécurité et l'auto-efficacité ne se rangeaient dans les catégories technologique, [[pedagogy|pédagogique]] ni sociale, et ont proposé des affordances émotionnelles ancrées dans le déterminisme réciproque de Bandura ([[genai-chatbots-language-learning-affordances-review-2026|Lopez & Arabadzhy (2026)]]).

## Modèles de l'apprenant et du processus d'apprentissage

- **L'[[self-regulated-learning|apprentissage autorégulé]]** — planifier, surveiller et évaluer son propre apprentissage. Le construit de travail pour demander si le soutien par l'IA atteint les phases qui comptent ou seulement l'exécution.
- **La [[metacognition|métacognition]]** — penser à sa propre pensée, et le construit le plus souvent nommé lorsque l'IA est accusée de penser à la place des étudiants.
- **La [[motivation|motivation]]** — pourquoi les [[learners|apprenants]] s'engagent, et le construit qui sépare l'engagement de l'apprentissage dans les études sur l'IA.
- **L'[[self-efficacy|auto-efficacité]]** — la croyance en sa propre capacité, distincte de la compétence, et un médiateur fréquent entre l'usage de l'IA et les résultats.
- **L'[[agency|agentivité]]** — qui dirige le travail : le construit qui sous-tend la tension du champ entre contrôle et autonomie, ainsi que le mécanisme d'agentivité déléguée dans la plus récente des théories.
- **Les [[desirable-difficulties|difficultés désirables]]**, la [[retrieval-spacing-interleaving|récupération, l'espacement et l'entrelacement]], et le [[refutation-text|texte de réfutation]]** — des constats qui rendent la friction pédagogiquement précieuse, appliqués aux décisions sur ce qu'une IA devrait faire.
- **Le [[transfer-of-learning|transfert de l'apprentissage]]** — si la capacité persiste une fois le soutien retiré, ce que la théorie récente traite comme le critère séparant l'apprentissage de l'assistance plutôt que comme un résultat parmi d'autres.

## Cadres d'enseignement, d'intégration et d'adoption

- **Le [[tpack|TPACK]]** — le savoir de l'enseignant qui mêle technologie, pédagogie et contenu ; le cadre par défaut des études d'IA tournées vers les enseignants.
- **La [[bloom-taxonomy|taxonomie de Bloom]]** — le vocabulaire partagé pour la demande cognitive des tâches, utilisé tant pour coder les items que pour les séquencer ; en IA en éducation, elle est devenue un problème de mesure autant que de conception.
- **Les [[technology-acceptance-model|modèles d'adoption]]** — l'intention comme fonction de l'utilité perçue et de la facilité d'usage perçue. Assez utilisés pour que le recours du champ à l'intention plutôt qu'au comportement constitue une critique récurrente. La [[theory-of-planned-behavior|théorie du comportement planifié]] est l'autre moitié de cette famille : elle conserve l'attente sociale que les modèles d'adoption abandonnent et explique les écarts intention-comportement que l'utilité perçue seule ne peut expliquer.
- **Le modèle de confirmation des attentes (ECM)** — la satisfaction comme confirmation des attentes antérieures, pour un résultat de continuité plutôt que d'adoption initiale. Dans un pilote d'un semestre sur les méthodes de sociologie avec 24 [[undergraduate-education|étudiants de premier cycle]], 87 % ont jugé Copilot bon ou excellent et 91 % le recommanderaient, mais seuls 57 % avaient l'intention de continuer à l'utiliser ([[wells-genai-research-assistant-sociology-2026|Wells, 2026]]). L'écart est précisément le point du modèle : un utilisateur satisfait peut refuser de revenir, si bien que satisfaction et continuité exigent des mesures distinctes.
- **Le [[icap-framework|cadre ICAP]]** — classe l'engagement en passif, actif, constructif et interactif ; utile pour demander quel mode une [[student-ai-interaction|interaction avec l'IA]] rend réellement possible.
- **Le [[samr-model|SAMR]]** — de la substitution à la redéfinition. Populaire comme récit de maturité, faible comme instrument de mesure.
- **La [[universal-design-for-learning|conception universelle de l'apprentissage]], l'[[inclusive-learning|apprentissage inclusif]] et l'[[accessibility|accessibilité]]** — des cadres de conception portant sur qui est servi, et ceux que l'on invoque le plus souvent dans les travaux sur le handicap et l'[[equity-in-ai-education|équité]].
- **La [[learning-design|conception pédagogique]], la [[curriculum-design|conception de programmes]] et le [[design-thinking|conception par le design]]** — comment les tâches, les séquences et les programmes sont structurés avant même qu'un outil ne soit choisi.
- **La [[change-management|gestion du changement]]** — si un système est adopté ou non, ce qui est généralement une question institutionnelle plutôt que pédagogique.

## Modèles de mesure et computationnels

- **La [[item-response-theory|théorie de la réponse aux items]]** — l'estimation des items et des capacités, et le modèle qui rend les chiffres d'un test interprétables.
- **La [[educational-measurement|mesure éducative]]** — le paysage des instruments, incluant les mesures élaborées spécifiquement pour la [[ai-literacy|littératie en IA]].
- **La [[assessment-validity|validité]]** — si un instrument mesure le construit qu'il revendique, ce qui décide si un résultat rapporté soutient l'affirmation théorique qui lui est attachée.
- **Les [[self-report-measures|mesures auto-déclarées]]** — la source de données probantes dominante et la plus fragile de cette littérature ; plusieurs des construits ci-dessus sont connus pour diverger fortement entre auto-déclaration et performance.
- **Le [[knowledge-tracing|traçage des connaissances]]** et **la [[student-modeling|modélisation de l'apprenant]]** — estimer l'état d'un apprenant au fil du temps à partir des données d'interaction.
- **Le [[cognitive-diagnosis|diagnostic cognitif]]** — attribuer la performance à des composantes de compétence spécifiques, le pendant en modélisation de l'enseignement diagnostique.
- **Les [[benchmark|références d'évaluation]], l'[[ai-ed-evaluation|évaluation de l'IA en éducation]] et la [[psychometrically-aware-ai|conscience psychométrique dans la conception de l'IA]]** — comment les systèmes et les interventions sont notés, comparés et audités.
- **La [[design-based-research|recherche fondée sur la conception]]** — la méthode qui génère la théorie à partir d'interventions conçues plutôt qu'elle ne la teste à l'avance.

## Théories forgées pour l'ère de l'IA

Cinq propositions construisent la théorie plutôt qu'elles ne l'empruntent. Ce sont des pages d'articles plutôt que des nœuds de concepts, parce que chacune constitue un argument unique :

- **Le [[generativism-learning-theory|générativisme]]** — une nouvelle théorie de l'apprentissage soutenant que les quatre théories classiques présentent des limites conceptuelles significatives à mesure que l'[[generative-ai|IA générative]] prolifère.
- **La [[learning-with-machines-toward-a-theory-of-epistemic-co-agency|co-agency épistémique]]** — un modèle de la manière dont les apprenants et les systèmes d'IA produisent conjointement des connaissances et de la compréhension.
- **La [[absent-cognitive-baseline-2026|ligne de base cognitive absente]]** — théorise pourquoi les étudiants natifs de l'IA surestiment leur propre apprentissage lorsque l'IA gonfle la performance.
- **L'[[yan-agentivism-learning-theory-ai-2026|agentivisme]]** — une théorie de portée intermédiaire nommant quatre mécanismes (l'agentivité déléguée, la surveillance et la vérification épistémiques, l'internalisation reconstructive, et le transfert sous soutien réduit) et énonçant six propositions testables.
- **L'[[boyd-ai-psychology-human-connection-2026|adaptation relationnelle intégrée à la machine (MIRA)]]** — un modèle de portée intermédiaire de l'IA comme partenaire relationnel et médiateur relationnel, construit à partir de la recherche sur l'attachement, l'échange social et la confiance épistémique ; ses quatre principes (réciprocité linguistique, proximité psychologique, confiance interpersonnelle, substitution contre renforcement) prédisent quand un système ressemble à un confident plutôt qu'à un outil.

## Distinguer les trois étiquettes

Les mots sont employés librement dans la littérature, et la différence mérite un paragraphe plutôt qu'une page entière :

- **Une théorie explique un mécanisme** et prédit ce qui se produit lorsque ses parties changent. Elle peut échouer, ce qui explique que les études qui en testent une puissent rapporter des tailles d'effet.
- **Un cadre organise ou prescrit.** Il nomme les composantes auxquelles prêter attention, généralement sans prédire d'amplitudes, et il ne peut être falsifié.
- **Un modèle est une représentation formelle**, le plus souvent de la mesure ou de l'état de l'apprenant. Il peut être ajusté, comparé, et montré comme erroné d'une manière dont un cadre est incapable.
- **Les étiquettes se chevauchent.** La [[community-of-inquiry|communauté d'enquête]] est à la fois une théorie et un cadre de conception ; la [[activity-theory-aied|théorie de l'activité]] est explicative et analytique. Traitez l'étiquette comme un indice sur ce qu'une source affirme, et non comme une catégorie de classement.

## Couches connexes

Deux pages voisines portent délibérément sur autre chose. La [[philosophy-of-ai-in-education|philosophie de l'IA en éducation]] pose des questions normatives et conceptuelles — à quoi l'éducation sert-elle, une machine peut-elle enseigner — et ne prédit pas de tailles d'effet ; une étude peut être philosophiquement naïve et théoriquement solide, ou l'inverse. Le [[theory-development-aied|développement théorique]] est la méta-activité de construction, d'emprunt et de révision de la théorie, incluant la critique récurrente selon laquelle une grande partie des travaux en [[ai-education|AIED]] applique la théorie existante plutôt qu'elle ne la teste. Rassembler des cadres est un travail de catalogage ; le développement théorique porte sur leur production et leur révision. [[learning-environments-as-systems|Les environnements d'apprentissage considérés comme des systèmes]] sont un troisième voisin. Ce n'est pas une théorie de l'apprentissage et elle ne prédit aucune taille d'effet, mais une position sur l'unité d'analyse : un environnement d'apprentissage est un système à plusieurs niveaux dont les parties interagissent, si bien que le niveau mesuré par une étude est une décision théorique, et non une commodité d'échantillonnage.

## Implications pour la pratique

- Les **enseignants** partant d'un problème peuvent remonter le fil : si les apprenants ne s'engagent pas, le [[icap-framework|cadre ICAP]] et la [[self-determination-theory|théorie de l'autodétermination]] nomment des causes différentes et suggèrent des solutions différentes ; si la question est de savoir s'il faut adopter un outil, les [[technology-acceptance-model|modèles d'adoption]] et le [[samr-model|SAMR]] posent à son sujet des questions différentes.
- **Les concepteurs pédagogiques** tirent le plus des cadres de conception — la [[universal-design-for-learning|conception universelle de l'apprentissage]], la [[learning-design|conception pédagogique]] et l'[[scaffolding|étayage]] — associés à une théorie qui prédit ce qui se produit lorsque l'étayage est retiré.
- **Les chercheurs** devraient énoncer quel nœud une étude revendique et si la conception peut réellement le tester ; les modèles de mesure ([[item-response-theory|IRT]], [[assessment-validity|validité]], [[self-report-measures|auto-déclaration]]) décident si un résultat rapporté soutient cette affirmation.
- **Les administrateurs** rencontrent ces cadres comme des questions d'adoption et de changement, où un modèle par stades est souvent employé comme récit de maturité plutôt que comme instrument.

## Ce que les cadres ne peuvent pas faire

Les cadres ne sont pas des données probantes. Ils sont généralement empruntés à des contextes antérieurs aux LLM et localisés par quiconque les applique, ils peuvent fonctionner comme des marqueurs, et les modèles par stades invitent à une adoption par cases à cocher qui rapporte un mouvement à travers les niveaux plutôt qu'un apprentissage. Les affirmations qui reposent sur un cadre devraient être lues parallèlement aux [[limitations-in-aied-research|limites transversales du champ]], à la [[assessment-validity|validité]] de ce qui a mesuré le résultat, et aux limites connues de l'[[self-report-measures|auto-déclaration]].

**Les cadres ne se traduisent pas d'eux-mêmes en tâches.** [[dawson-owl-assessment-frameworks-tasks-ai-2026|Dawson et al. (2026)]] ont codé 33 conceptions d'[[assessment|évaluation]] dans l'[[higher-ed|enseignement supérieur]] à l'aune du cadre national australien d'évaluation de l'IA et ont constaté que l'alignement se concentrait là où les exigences correspondaient à des routines de tâches familières et disparaissait presque entièrement là où des termes transférables exigeaient une interprétation locale ou une autorité de programme. Ils appellent à des traductions travaillées, non à des définitions plus serrées.

L'alignement du mécanisme sur la théorie peut néanmoins être décisif : une synthèse thématique de 55 études sur l'[[game-based-learning|apprentissage par le jeu]] soutenu par l'IA a montré que l'efficacité dépendait de la mesure où le mécanisme d'IA mettait en œuvre la pédagogie qu'il était censé servir, et non de la sophistication algorithmique ([[ai-game-based-learning-systematic-review-2026|Kaşarcı et Yurt (2026)]]).

Une revue intégrative critique classe en cinq modes la manière dont les cadres éducatifs absorbent l'IA : l'application, la spécification contextuelle, l'extension du construit, la reconfiguration relationnelle et la synthèse propre à l'IA ([[gavrilas-kotsis-ai-frameworks-integrative-review-2026|Gavrilas et Kotsis]]). Les preuves s'amincissent à mesure que l'affirmation s'étend. Les deux premiers modes reposent sur des démonstrations et des redéfinitions, l'extension sur le développement d'échelles et le consensus d'experts, et les deux derniers sur le seul argument.

## Idées fausses courantes

**« Appliquer une théorie empruntée à un outil d'IA, c'est faire de la théorie. »** Une grande partie de ce domaine applique une théorie empruntée plutôt que de la mettre à l'épreuve, et la différence tient à ce que le cadre ait formulé une prédiction qui pouvait échouer. Quand une étude rapporte un gain sous la bannière d'un cadre sans s'engager sur aucune prédiction falsifiable, rien n'a été appris sur ce cadre — un résultat compatible avec toutes les théories du catalogue ne prouve aucune d'elles.

**« La valeur d'un cadre tient à la fidélité avec laquelle il décrit un système déjà construit. »** C'est de l'étiquetage a posteriori. Une taxonomie qui accueille n'importe quelle conception n'a aucun pouvoir discriminant, et c'est pourquoi les cadres descriptifs doivent être jugés sur ce qu'ils excluent. La question d'évaluation n'est pas « mon système entre-t-il dans ce cadre ? » mais « quel type de système ce cadre déclarerait-il erroné ? ».

**« Les théories de l'apprentissage, les modèles de l'apprenant et les cadres d'adoption sont des lunettes interchangeables. »** Ils répondent à des questions différentes — comment l'apprentissage se produit, quel est l'état de l'apprenant, et pourquoi une pratique se diffuse — et leurs types de preuves diffèrent en conséquence. Choisir la mauvaise couche produit une étude qui mesure la bonne variable contre la mauvaise prédiction, ce qui se lit comme un résultat nul alors qu'il s'agit d'une erreur de catégorie.

**« Plus de cadres signifie un domaine plus mûr. »** Les cadres forgés pour l'ère de l'IA s'accumulent plus vite qu'ils ne sont testés, et l'accumulation sans falsification est un symptôme plutôt qu'un progrès. La maturité se manifeste par la résolution de prédictions concurrentes, non par la croissance du vocabulaire.
