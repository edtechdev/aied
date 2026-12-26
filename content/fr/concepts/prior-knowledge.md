---
title: Connaissances antérieures
created: "2026-08-22T01:20:00-04:00"
updated: "2026-12-25T23:03:30-05:00"
type: concept
foundations: [learning-design]
pedagogy: [constructivist, learning-theories, metacognition, prior-knowledge, scaffolding]
technology: [personalized-learning, student-modeling]
confidence: high
assessment: [evaluative-judgment]
translation_of: concepts/prior-knowledge
source_updated: "2026-12-24T13:31:15-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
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
connected_concepts: [learners, constructivist, personalized-learning, student-modeling, misconceptions, icap-framework, knowledge-tracing, scaffolding, self-regulated-learning, transfer-of-learning, metacognition, cognitive-offloading, desirable-difficulties, learning-theories, productive-failure, retrieval-spacing-interleaving, prerequisite-skills, evaluative-judgment]
connected_faqs: [ai-diagnosing-student-misconceptions, introduce-and-fade-ai-assistance]
connected_articles: [agentic-ai-pedagogical-best-practice-2026, genai-mindtool-generative-learning, nie-personavlm-long-term-personalization-2026, lodge-loble-cognitive-offloading-2026, cognitive-offloading-llm-synthesis-writing, bridging-instructional-design-framework-math, knowledge-building-tutor-learning-2026, rachatasumrit-example-problem-ratio-2026, adaptive-intelligent-tutoring-primary-mathematics-2026, soobedar-de-villeneuve-knowledge-first-sequencing-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, zhang-learner-prior-language-knowledge-play-2026, stadler-prior-knowledge-llm-medical-scientific-inquiry-2027]
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **Connaissances antérieures** — les connaissances, compétences, croyances et modèles mentaux existants qu'un apprenant apporte à une nouvelle tâche d'apprentissage. C'est le prédicteur le plus puissant de l'apprentissage ultérieur : l'information nouvelle est interprétée à travers — et intégrée à — ce que l'apprenant sait déjà, si bien qu'un enseignement qui active et s'appuie sur les connaissances antérieures produit un apprentissage plus solide et plus durable qu'un enseignement qui traite chaque apprenant comme une page blanche. Dans l'[[ai-education|IA en éducation]], les connaissances antérieures sont centrales pour le [[student-modeling|modélisation de l'étudiant]] (adapter l'[[personalized-learning|enseignement]] à l'état actuel de l'apprenant), pour le principe [[constructivist|constructivisme]] selon lequel la connaissance est activement construite par-dessus les modèles mentaux existants, et pour le risque que des outils d'IA qui pré-récupèrent et font remonter des contenus contournent la [[retrieval-spacing-interleaving|pratique de récupération]] qui active les connaissances antérieures.

## Questions à examiner

- Qu'avez-vous appris en profondeur, et qu'avez-vous eu du mal à apprendre ? Quelle part de la différence tenait à ce que vous saviez déjà au moment de commencer ?
- Avoir des connaissances antérieures ne suffit pas — il faut les récupérer et les relier activement. Quand le fait de vous rappeler ce que vous saviez déjà (ou l'échec à le faire) a-t-il changé la qualité de votre apprentissage de quelque chose de nouveau ?
- Les connaissances antérieures peuvent *interférer* lorsqu'elles sont fausses (une idée fausse). Pouvez-vous penser à une croyance que vous entreteniez et qui a rendu plus difficile l'apprentissage d'une information nouvelle et correcte ?
- Une IA générative qui pré-récupère les réponses peut contourner la pratique de récupération qui active les connaissances antérieures. Comment un outil conçu pour vous aider à apprendre pourrait-il en réalité vous empêcher de vous rappeler ce que vous savez ?
- Si une IA doit estimer votre état de connaissances antérieures pour personnaliser, que se passe-t-il lorsque cette estimation est fausse ? À quel point êtes-vous confiant qu'un système puisse savoir avec précision ce que vous savez déjà ?
- En quoi « activer les connaissances antérieures » diffère-t-il du simple fait de poser une question aux étudiants avant d'[[teacher-role|enseigner]] ? Qu'est-ce qui rendrait cette activation propre à approfondir l'apprentissage qui suit ?

## Introduction

L'activation des connaissances antérieures est l'un des résultats les plus robustes des [[learning-sciences|sciences de l'apprentissage]] : les [[learners|apprenants]] n'absorbent pas la matière nouvelle dans le vide, ils la projettent sur des schémas existants, et la qualité de cette projection détermine la rétention et le [[transfer-of-learning|transfert]]. Le concept sous-tend les organisateurs avancés d'Ausubel, l'activation des connaissances antérieures avant tout nouvel enseignement, la pratique de récupération comme forme d'activation et de renforcement de ce qui est connu, et l'[[assessment|évaluation diagnostique]] de ce que les apprenants savent déjà. À l'ère de l'IA, les connaissances antérieures ont gagné en urgence parce que l'[[generative-ai|IA générative]] peut soit *soutenir* l'activation (en [[prompt-engineering|invitant]] les apprenants à se rappeler et à relier ce qu'ils savent), soit la *contourner* entièrement (en fournissant instantanément une réponse ou un contenu pré-récupéré que l'apprenant n'a jamais eu à récupérer ni à intégrer).

Pour identifier une [[prerequisite-skills|compétence préalable]], partez de ce qui vient ensuite et remontez. Un étudiant peut savoir ce que représente une équation mais avoir encore besoin de s'exercer à la réarranger avant une leçon de physique qui exige d'isoler différentes variables.

## Le rôle des connaissances antérieures

- **C'est le prédicteur le plus puissant de l'apprentissage.** Des décennies de [[research-methods-aied|recherche]] montrent que ce qu'un apprenant sait déjà est corrélé aux [[learning-gains|résultats d'apprentissage]] plus fortement que presque tout autre facteur, parce que l'information nouvelle est encodée relativement aux modèles mentaux existants. Les systèmes d'IA qui s'adaptent à l'état de connaissances antérieures de chaque apprenant recèlent donc une promesse particulière d'efficience et de [[transfer-of-learning|transfert]].
- **De combien plus fort, dans une comparaison randomisée.** Deux [[intelligent-tutoring|tuteurs intelligents]] de [[math-education|mathématiques]] de deuxième année autrement identiques, ne différant que par le fait que la sélection des tâches suivait ou non une estimation de maîtrise par traçage bayésien des connaissances, n'ont produit aucune différence aux scores post-test. Les connaissances antérieures prédisaient ces scores à η²p = .63 (F(1, 124) = 206.99, p < .001) tandis que la séquence adaptative en rendait compte à η²p = .00 ([[adaptive-intelligent-tutoring-primary-mathematics-2026|Sibley, Berner et Schmalfeldt (2026)]]). L'adaptation réorganise l'ordre de la pratique ; ce que l'apprenant y apportait portait encore le résultat.
- **L'activation importe, pas seulement la possession.** Avoir des connaissances antérieures ne suffit pas — elles doivent être activement récupérées et reliées à la matière nouvelle. C'est pourquoi « activer les connaissances antérieures » est un geste [[pedagogy|pédagogique]] standard, et pourquoi la pratique de récupération (se rappeler ce que l'on sait avant d'y ajouter) améliore l'apprentissage au-delà d'une simple ré-exposition.
- **Elles ne prédisent pas toujours qui accomplit le travail qui produit l'apprentissage.** Dans une étude de cinq jours sur l'[[learning-by-teaching|apprentissage par l'enseignement]] auprès de 23 tuteurs de [[k-12|collège]], les scores aux tests antérieurs n'ont pas prédit la part de réponses de construction de connaissances qu'un tuteur produisait, et les tuteurs à faibles connaissances antérieures qui construisaient des connaissances ont fini statistiquement au niveau de leurs pairs à fortes connaissances antérieures ([[knowledge-building-tutor-learning-2026|Ameen et al., 2026]]).
- **Elles façonnent l'interprétation.** Les apprenants interprètent l'information nouvelle à travers ce qu'ils croient déjà. Lorsque ces croyances sont fausses ([[misconceptions|idées fausses]]), les connaissances antérieures peuvent *interférer* avec l'apprentissage, ce qui explique pourquoi l'enseignement doit faire émerger et traiter les idées fausses plutôt que de présupposer un point de départ neutre.
- **Elles animent la modélisation de l'étudiant.** Pour personnaliser, un système d'IA doit estimer l'état de connaissances antérieures de l'apprenant — le fondement du [[knowledge-tracing|traçage des connaissances]], de la modélisation de l'étudiant et du [[scaffolding|étayage]] adaptatif. La qualité de ces estimations détermine si l'adaptation est véritablement utile ou trompeuse.
- **Le contenu de connaissance détermine quel processus la pratique recrute.** Le fait que l'apprentissage repose sur la mémoire ou sur l'induction est fixé par la structure de connaissances antérieures de la cible : [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit, Koedinger et Carvalho (2025)]] suivent le cadre KLI pour distinguer les composants de connaissance à conditions et réponses constantes (les faits, acquis par la mémoire et la pratique de récupération) de ceux à conditions et réponses variables (les compétences, acquises par l'induction et la généralisation à des entrées nouvelles) — ce qui explique pourquoi le dosage optimal d'[[worked-examples|exemples résolus]] et de pratique diffère entre contenu factuel et contenu de compétence.
- Le meilleur étayage par IA générative peut s'inverser selon les connaissances linguistiques antérieures. [[zhang-learner-prior-language-knowledge-play-2026|Zhang et al. (2026)]] ont suivi 118 étudiants chinois d'EFL âgés de 13 à 15 ans pendant dix semaines pendant qu'ils écrivaient des albums illustrés en anglais avec un agent conversationnel. Un étayage soutenant fondé sur des exemples aidait davantage les étudiants de niveau plus faible, tandis qu'un questionnement réflexif ouvert produisait des gains plus raides et un effort mental plus faible chez les étudiants de niveau plus élevé ; le croisement est compatible avec un effet d'inversion d'expertise, bien que les classes soient intactes et auto-sélectionnées par école.

## Les connaissances antérieures à l'ère de l'IA

L'IA générative a fait des connaissances antérieures une considération centrale de conception plutôt qu'une variable d'arrière-plan :

- **Le risque de contournement.** L'[[agentic-ai-pedagogical-best-practice-2026|IA agentique proactive]] qui pré-récupère et fait remonter des contenus peut contourner la pratique de récupération qui active les connaissances antérieures — l'apprenant n'a jamais à se rappeler ni à intégrer ce qu'il sait avant de recevoir une réponse. C'est l'un des six risques pédagogiques identifiés dans le cadre de bonnes pratiques pour l'éducation [[agentic-ai|agentique]], et cela rejoint directement l'[[cognitive-offloading|hyper-dépendance]] et le principe des [[desirable-difficulties|difficultés souhaitables]] selon lequel un traitement exigeant soutient l'apprentissage durable.
- **Les connaissances antérieures façonnent le schéma du délestage, pas seulement les résultats.** Dans une étude d'écriture de synthèse, le groupe à fortes connaissances et faible délestage a rédigé 80 % de sa dissertation, contre 2 % pour le groupe au délestage le plus lourd (moyenne de 25,1 consignes) ; le volume de consignes suivait donc les connaissances antérieures plutôt que l'effort ([[cognitive-offloading-llm-synthesis-writing|Poquet et al. (2026)]]).
- **L'écart de bénéfice se creuse.** Parce qu'un usage productif de l'IA dépend de ce qu'un apprenant sait déjà, les étudiants dotés de connaissances antérieures plus solides l'exploitent mieux, tandis que les novices sont les plus susceptibles de la traiter comme un substitut — un risque distributionnel qui peut creuser les écarts de réussite même lorsque l'accès est égal ([[lodge-loble-cognitive-offloading-2026|Lodge & Loble (2026)]]).
- **Les connaissances antérieures changent selon que l'outil aide ou non.** Dans une expérience avec 30 étudiants en médecine et 91 étudiants en sciences sociales, les étudiants en médecine rédigeaient de meilleures justifications avec un LLM tandis que les étudiants en sciences sociales faisaient mieux avec un moteur de recherche ([[stadler-prior-knowledge-llm-medical-scientific-inquiry-2027|Stadler et al. (2027)]]). Tous les utilisateurs de LLM déclaraient une charge cognitive plus faible, mais moins d'effort ne signifiait pas un raisonnement plus profond pour le groupe le moins préparé.
- **L'amorçage et l'activation comme conception.** Les [[genai-mindtool-generative-learning|approches GenAI comme mindtool]] « amorcent délibérément la tâche d'apprentissage » en activant les connaissances antérieures et la curiosité par des questions incitatives, des visuels générés par l'IA et des [[metaphors-and-analogies|analogies]] (par ex., « Que savez-vous déjà des écosystèmes ? ») avant d'introduire un contenu nouveau — modélisant la trajectoire de récupération-et-intégration plutôt que celle de la fourniture de réponses.
- **Modélisation de l'étudiant et mémoire.** Les systèmes d'IA modélisent de plus en plus l'état de connaissances antérieures des apprenants et leur [[longitudinal-research|mémoire longitudinale]] (par ex., en intégrant l'état de connaissances antérieures et les courbes d'oubli dans la mémoire du tutorat), permettant la répétition espacée et la révision adaptative qui s'appuient sur ce que chaque apprenant sait déjà. ([[nie-personavlm-long-term-personalization-2026|Nie et al., 2026]])
- **Un levier de personnalisation-adaptation.** Parce que les apprenants diffèrent largement par leurs connaissances antérieures, l'adaptation doit être accordée à l'individu — un argument central en faveur d'un [[personalized-learning|apprentissage personnalisé]] et d'un [[scaffolding|étayage]] adaptatif qui rencontrent les apprenants à leur état réel actuel plutôt qu'à une hypothèse de moyenne de classe.
- **Les connaissances antérieures étaient la seule caractéristique de l'apprenant à modérer le soutien adaptatif.** Les apprenants qui connaissaient déjà le contenu ont davantage progressé (g = 0,74, IC à 95 % [0,42, 1,05]) que ceux qui ne le connaissaient pas (g = 0,63 [0,46, 0,80]), et les deux groupes en ont bénéficié, ce qui correspond à une [[adaptive-learning|adaptativité]] qui retire l'aide redondante plutôt qu'à un renversement d'expertise ([[gao-adaptive-support-collaborative-learning-meta-2026|Gao et al., 2026]]).
- **Un cadre qui part de l'écart.** [[bridging-instructional-design-framework-math|Un cadre de conception pédagogique de raccordement]] pour les mathématiques traite les critères pédagogiques manquants, et non les outils manquants, comme le problème, et séquence les ressources numériques en fonction des connaissances antérieures que chacune est censée bâtir.
- **Vérifier les fondations avant la délégation.** Soobedar de Villeneuve (2026) soutient que les tâches augmentées par l'IA supposent des connaissances antérieures que les cours vérifient rarement, et appelle l'écart entre ce qu'un étudiant soumet et ce qu'il comprend l'écart de compétence. Le séquençage « connaissances d'abord » demande une vérification à faibles enjeux des concepts dont dépend une tâche avant que la tâche d'IA ne commence, par un format tel qu'une brève explication orale, une tâche mixte à livre fermé et ouvert, ou un exemple travaillé annoté. La proposition est un argument assorti d'un essai proposé, pas encore une intervention testée ([[soobedar-de-villeneuve-knowledge-first-sequencing-2026|Soobedar de Villeneuve, 2026]]).

## Qui a besoin de l'indice suivant ?

Donnez à une classe de programmation une courte boucle comportant une erreur de borne. Demandez à chacun de prédire la dernière valeur que la boucle imprimera et de tracer les deux dernières itérations. Un étudiant capable de tracer la boucle mais qui lit mal la condition d'arrêt a besoin d'un indice différent de celui qui ne parvient pas encore à suivre une variable changeante.

Dans une comparaison, des consignes détaillées ont aidé les programmeurs moins expérimentés mais ont augmenté l'effort mental inutile et nui à la performance autonome des étudiants plus expérimentés, selon [[yusuf-genai-expertise-reversal-cognitive-load-2026|Yusuf et al. (2026)]]. D'autres formes de soutien produisaient de plus petits bénéfices pour les apprenants expérimentés sans cette inversion.

Utilisez le tracé pour décider de la quantité d'[[scaffolding|étayage]] à offrir. Modélisez une itération pour le débutant. Donnez à l'étudiant expérimenté un cas de test qui échoue et demandez-lui un diagnostic. Revenez sur la décision au sujet suivant. Un étudiant capable de vérifier une boucle peut encore avoir besoin d'aide pour reconnaître un appel récursif défaillant.

Avant de permettre la [[cognitive-offloading|délégation]] d'une étape de débogage, demandez à l'étudiant comment il testerait une correction proposée par l'IA. Un exemple qui fonctionne peut cacher une erreur. Choisir un cas qui pourrait la révéler démontre un [[evaluative-judgment|jugement évaluatif]].

## Implications pour la pratique

1. **Activer avant de fournir.** Concevoir les interactions avec l'IA de manière à inviter les apprenants à récupérer et à formuler ce qu'ils savent déjà avant de fournir un contenu ou des réponses nouveaux — préservant la pratique de récupération plutôt qu'en la contournant.
2. **Modéliser l'état de connaissances antérieures de l'apprenant.** Bâtir la modélisation de l'étudiant et l'adaptation sur les connaissances antérieures estimées (et leurs idées fausses), et non sur une uniformité présupposée, afin de rendre la personnalisation véritablement réactive.
3. **Faire émerger et traiter les idées fausses.** Lorsque les connaissances antérieures sont incorrectes, elles interfèrent ; l'enseignement devrait susciter et corriger les idées fausses plutôt que d'ajouter un contenu nouveau par-dessus des fondations défectueuses.
4. **Peser le compromis de friction.** Activer les connaissances antérieures ajoute une difficulté souhaitable (récupération, intégration) que les réglages par défaut suppresseurs de friction de l'IA tendent à effacer — une tension à gérer délibérément plutôt qu'à laisser l'automatisation la résoudre par défaut.

## Idées fausses courantes

**« Les connaissances antérieures prédisent qui accomplit le travail cognitif. »** Elles prédisent les résultats plus fiablement qu'elles ne prédisent le comportement. Dans une étude de cinq jours sur l'apprentissage par l'enseignement auprès de **23 tuteurs de collège**, les scores aux tests antérieurs n'ont **pas** prédit la part de réponses de construction de connaissances qu'un tuteur produisait, et les tuteurs à faibles connaissances antérieures se sont appliqués à construire des connaissances plutôt qu'à en faire moins par défaut. Qui s'engage dans la lutte productive n'est pas simplement qui arrive en sachant le plus.

**« Le délestage est un trait stable de l'apprenant : le même étudiant déleste autant partout. »** Il suit les connaissances antérieures dans la tâche. Dans une étude d'écriture de synthèse, le **groupe à fortes connaissances et faible délestage a rédigé 80 % de sa dissertation contre 2 % pour le groupe au délestage le plus lourd**. Le délestage est donc largement une réponse à ce que l'apprenant possède déjà et à ce que la tâche exige, ce qui en fait une variable de conception plutôt qu'une variable de caractère.

**« Les étudiants ayant moins de connaissances antérieures ont besoin de plus de soutien par l'IA. »** C'est la direction la plus susceptible d'élargir l'écart, puisque le schéma de délestage mesuré concentre la perte de paternité là où les connaissances antérieures sont les plus minces. Un soutien qui fournit le travail à l'apprenant le moins équipé pour détecter la substitution supprime l'activité qui construirait les connaissances manquantes.

**« Les connaissances antérieures sont une donnée fixe que le cours ne peut pas faire bouger. »** C'est le facteur le plus lourdement pondéré dans l'apprentissage nouveau, ce qui fait de leur construction la tâche à plus fort levier plutôt qu'une condition de fond — la raison pour laquelle la connaissance du domaine est l'intervention à part entière, et pas seulement la covariable.
