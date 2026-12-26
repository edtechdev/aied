---
title: "Portefeuille électronique (e-portfolio)"
created: "2026-08-20T09:00:00-04:00"
updated: "2026-12-25T23:03:30-05:00"
type: concept
pedagogy: [student-engagement]
technology: [generative-ai]
assessment: [assessment, authentic-assessment, automated-assessment, feedback, formative-assessment, process-oriented-assessment]
discipline: [language learning]
level: [higher ed]
confidence: high
translation_of: concepts/eportfolio
source_updated: "2026-12-21T19:00:02-05:00"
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
connected_concepts: [assessment, authentic-assessment, formative-assessment, feedback, feedback-literacy, generative-ai, self-regulated-learning, metacognition, student-engagement, language-learning, higher-ed, reflection]
connected_articles: [ni-lam-multiliteracies-ai-portfolio-2026, sutama-chatgpt-eportfolio-speaking-2026, responsible-assessment-ai-era-stanford-2026, zhan-boud-du-authentic-assessment-scoping-review-2025, beyond-detection-authentic-assessment-ai-2025, elsayed-pedagogical-symbiosis-posthuman-learner, pbl-structural-conditions-ai-2026, learn-framework-responsible-genai-pbl-2026, portuguez-castro-genai-supported-portfolio-assessment-complex-2026]
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **Portefeuille électronique (e-portfolio)** — une collection numérique des travaux d'un [[learners|apprenant]], de ses réflexions et des preuves de ses acquis, utilisée pour l'[[assessment|évaluation]], l'apprentissage et l'appréciation. À l'ère de l'IA, les portefeuilles électroniques sont apparus comme une forme d'évaluation relativement **robuste face à l'IA et assistée par l'IA** : ils saisissent le *processus* d'apprentissage (raisonnement, rédaction, réflexion) plutôt que le seul artefact final, ce qui les rend précieux face à l'effondrement de l'artefact-comme-indicateur, et l'[[generative-ai|IA générative]] peut soutenir leur création, la [[feedback|rétroaction]] et leur évaluation.

## Questions à examiner

- Un portefeuille électronique saisit le processus d'apprentissage — brouillons, révisions, réflexions — et pas seulement l'artefact final. Pourquoi le processus pourrait-il être précisément ce que l'IA ne peut pas facilement fabriquer, et à quoi cela rend-il les portefeuilles utiles dans une salle de classe saturée d'IA ?
- L'IA étant capable de produire à la demande des produits finis soignés, l'« artefact-comme-indicateur » de l'apprentissage s'est effondré. Selon vous, que peut apprendre un évaluateur d'un portefeuille qu'il ne peut plus tenir d'une dissertation ou d'un examen isolé soumis par l'étudiant ?
- Certaines recherches recommandent les portefeuilles annotés, les soutenances orales et les enregistrements de parcours pour sonder le raisonnement en temps réel, à l'image de la pratique professionnelle. En quoi cela rendrait-il l'évaluation différente des dissertations et des examens que vous avez passés — et plus juste ou plus difficile à mettre à l'échelle ?
- L'IA peut soutenir le processus même du portefeuille — en donnant de la rétroaction, en aidant à la rédaction et en [[prompt-engineering|suscitant]] la réflexion. Où passe la frontière entre une IA qui aide réellement l'étudiant à apprendre et une IA qui fait discrètement le travail de pensée que le portefeuille est censé révéler ?

## Introduction

Les portefeuilles électroniques sont une forme d'[[authentic-assessment|évaluation authentique]] et d'[[formative-assessment|évaluation formative]] : ils rassemblent les travaux des étudiants au fil du temps, souvent accompagnés de commentaires réflexifs, en un ensemble de preuves qui peut être évalué de manière holistique. Leur force est de mettre au jour le *processus* d'apprentissage — brouillons, révisions, rétroaction et [[reflection|autoréflexion]] — qui est précisément ce que l'IA ne peut pas facilement fabriquer et ce que les évaluateurs doivent examiner pour apprécier un apprentissage authentique. Cela fait des portefeuilles un candidat de premier plan pour la refonte de l'évaluation à l'ère de l'IA générative.

## Les portefeuilles électroniques à l'ère de l'IA

Un agent GPT configuré avec une grille peut suivre les classements d'enseignants sur la pensée complexe dans les portfolios d'étudiants, bien que l'accord varie selon la compétence. [[portuguez-castro-genai-supported-portfolio-assessment-complex-2026|Portuguez-Castro et Castillo-Martínez (2026)]] ont analysé 120 portfolios électroniques de 17 cohortes d'une école de commerce de cycle supérieur au Pérou et comparé les notations d'enseignants et d'IA dans un pilote de 12 portfolios. L'agent utilisait les critères de la grille eComplex opérationnalisés par ingénierie d'invites plutôt que par notation automatisée. L'accord exact était le plus fort pour la pensée critique et systémique et le plus faible pour la pensée scientifique ; le portfolio captait le raisonnement réflexif et éthique plus pleinement que la vérification d'hypothèses. Le pilote est petit et porte sur un seul programme.

La recherche montre que les portefeuilles électroniques occupent une place de plus en plus centrale dans l'intégration productive de l'IA et la refonte de l'évaluation.

- **L'évaluation par portefeuille est relativement robuste face à l'IA générative.** [[zhan-boud-du-authentic-assessment-scoping-review-2025|Zhan, Boud et Du (2025)]] identifient les **portefeuilles de contribution sociale** et les artefacts co-créés dotés de chaînes de provenance vérifiables parmi les formes d'évaluation authentique les plus robustes face à l'IA générative. [[beyond-detection-authentic-assessment-ai-2025|Beyond detection (2025)]] recommande de même les **portefeuilles annotés / soutenances orales / parcours enregistrés** pour sonder le raisonnement en temps réel, à l'image de la pratique professionnelle.
- **L'évaluation de portefeuille assistée par l'IA.** [[ni-lam-multiliteracies-ai-portfolio-2026|Ni et Lam (2026)]] étudient les perceptions des étudiants concernant l'**évaluation de portefeuille assistée par l'IA** pour le développement des multilittératies, montrant que l'IA peut soutenir le *processus* du portefeuille (rétroaction, rédaction, réflexion) et renforcer l'[[student-engagement|engagement]], tandis que les étudiants évaluent de manière critique la [[ai-feedback-quality|rétroaction de l'IA]].
- **ChatGPT + portefeuille électronique pour l'[[language-learning|apprentissage des langues]].** [[sutama-chatgpt-eportfolio-speaking-2026|Laksana et coll. (2026)]] associent ChatGPT à l'évaluation par portefeuille électronique (modèle CEA) pour l'expression orale en EFL : la MANOVA a montré des gains significatifs en performance orale (F(1)=48.554, p<.001) et en [[feedback-literacy|littératie de la rétroaction]] (F(1)=16.135, p<.001), les portefeuilles électroniques soutenant à la fois la capacité orale et les capacités [[metacognition|métacognitives]] à exploiter efficacement la rétroaction.
- **Les portefeuilles comme stratégie d'évaluation à l'ère de l'IA.** [[responsible-assessment-ai-era-stanford-2026|Responsible assessment (2026)]] plaide pour passer de l'épreuve unique à une **évaluation continue et intégrée par les portefeuilles** et aux approches par compétences. [[pbl-structural-conditions-ai-2026|Rowe (2026)]] désigne les portefeuilles (accompagnés d'oraux et de pratique observée) comme des réponses partielles au problème ouvert de l'évaluation à grande échelle lorsque l'artefact-comme-indicateur s'est brisé.
- **Les portefeuilles comme traces d'apprentissage évaluables.** [[learn-framework-responsible-genai-pbl-2026|Uden et Hwang (2026)]] emploient des **portefeuilles d'apprentissage personnels** comme mécanisme du cadre LEARN — des traces d'apprentissage évaluables (portefeuilles, déclaration des usages de l'IA) qui rendent la dépendance à l'IA transparente et vérifiable.
- **Portefeuilles symbiotiques pour les apprenants hybrides.** [[elsayed-pedagogical-symbiosis-posthuman-learner|Elsayed (2026)]] propose un **portefeuille symbiotique** pour l'apprenant post-humain/hybride, évalué au moyen d'une [[rubrics|grille d'évaluation]] à cinq critères (dialogue génératif, audit épistémique, réflexion critique, etc.) — un modèle explicite pour évaluer le travail collaboratif humain + IA.

## Pourquoi les portefeuilles électroniques importent pour l'intégration de l'IA

Parce que les portefeuilles électroniques mettent au premier plan le **processus, la réflexion et la compréhension démontrée** plutôt qu'un artefact final unique, ils répondent directement au problème central de l'IA : lorsque l'IA peut produire un produit soigné, le produit ne témoigne plus de l'engagement qui le sous-tend. Les portefeuilles électroniques déplacent l'évaluation vers les preuves qui survivent — brouillons, révisions, traces de raisonnement et [[self-assessment|autoévaluation réflexive]] — tandis que l'IA elle-même peut aider à produire de la rétroaction, à [[scaffolding|étayer]] la réflexion et, moyennant une conception appropriée de la grille, à soutenir l'évaluation. Cela fait des portefeuilles électroniques une pierre angulaire de l'[[authentic-assessment|évaluation authentique]], de l'[[formative-assessment|évaluation formative]] et de l'[[process-oriented-assessment|évaluation fondée sur le processus]] à l'ère de l'[[generative-ai|IA générative]], et un lieu naturel pour la [[feedback-literacy|littératie de la rétroaction]] et l'[[self-regulated-learning|apprentissage autorégulé]].

## Implications pour la pratique

**Pour les enseignants**

- Exigez le processus, pas seulement le produit : des brouillons datés, des explications de révision et une réflexion sur ce qui a changé et pourquoi. Ce sont les artefacts que l'IA ne peut pas fournir à la place de l'apprenant.
- Associez le portefeuille à au moins une mesure de performance sans aide, afin que la preuve de processus et la preuve de capacité figurent toutes deux au dossier.
- Utilisez l'IA *à l'intérieur* du flux de travail du portefeuille — pour la rétroaction sur les brouillons — plutôt qu'à l'extérieur, ce qui est la configuration testée par l'étude citée.

**Pour les développeurs**

- Construisez pour l'historique de révision et le versionnage plutôt que pour une vue finale soignée ; la [[pedagogy|pédagogie]] vit dans le diff.
- Rendez les invites de réflexion assez structurées pour être évaluables, car la réflexion non structurée est l'endroit où le texte généré par l'IA passe le plus facilement.

**Pour les chercheurs**

- Concevez pour l'isolement des composants lorsque vous étudiez des ensembles IA-plus-portefeuille ; sinon le champ accumule des effets de combinaison qu'il ne peut pas décomposer.

## Idées fausses courantes

**« Un portefeuille électronique est un dossier numérique de travaux terminés. »** La valeur évaluative vient de la saisie du *processus* — raisonnement, rédaction, révision, réflexion — plutôt que de l'artefact final. C'est précisément pourquoi les portefeuilles électroniques résistent comparativement bien à l'IA : quand l'artefact peut être généré, une évaluation fondée sur le processus conserve une preuve qu'une évaluation fondée sur le produit a perdue.

**« L'IA rend les portefeuilles électroniques aussi faciles à falsifier que des dissertations. »** Le mode de défaillance est différent et les preuves montrent le format évoluant dans l'autre sens. Combiner ChatGPT à une évaluation par portefeuille électronique (un modèle CEA) en expression orale en anglais langue étrangère a produit des gains significatifs sur la performance orale (**F(1) = 48,554, p < ,001**) et sur la [[feedback-literacy|littératie de la rétroaction]] (**F(1) = 16,135, p < ,001**), les portefeuilles soutenant la couche réflexive. Le portefeuille n'est pas devenu le maillon faible une fois l'IA ajoutée au cours ; c'est lui qui portait l'évaluation.

**« Un résultat multivarié significatif prouve que le portefeuille était l'ingrédient actif. »** Il prouve que l'ensemble a fait bouger les résultats. L'étude combinait un outil d'IA, une structure de portefeuille et des tâches orales, et un plan de cette forme ne peut pas isoler le composant qui a produit le gain. L'affirmation défendable porte sur la combinaison, et la prudence des [[learning-gains|gains d'apprentissage]] s'applique : les gains rapportés doivent être rattachés à un composant avant de pouvoir être réutilisés.

**« Les portefeuilles électroniques remplacent le besoin d'une évaluation sans aide. »** Ils la complètent. Un portefeuille atteste un processus et une progression dans le temps ; il n'atteste pas ce qu'un apprenant sait faire sans soutien, et confondre les deux réintroduit le problème de l'artefact-comme-substitut que le format avait été adopté pour résoudre.
