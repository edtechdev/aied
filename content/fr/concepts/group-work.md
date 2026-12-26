---
title: "Travail en groupe"
created: "2026-09-10T05:34:38-04:00"
updated: "2026-12-25T23:03:30-05:00"
type: concept
foundations: [agency]
pedagogy: [collaborative-learning]
technology: [generative-ai]
assessment: [assessment, authentic-assessment, peer-assessment, academic-integrity]
connected_faqs: [ai-help-hurt-collaborative-learning, group-work-ai]
audience: [instructors, learners]
level: [higher ed]
confidence: high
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
connected_concepts: [pedagogical-patterns, ai-education, collaborative-learning, assessment, peer-assessment, academic-integrity, agency, authentic-assessment, ai-use-disclosure, higher-ed, teacher-education, formative-assessment, student-engagement, learning-design, problem-based-learning, sociocultural-learning]
connected_articles: [nixon-social-cost-ai-teammate-2026, chen-zou-genai-group-assessment-agency-2026, jin-emergent-learner-agency-implicit-hai-2026, genai-counter-learner-groupthink-2025, xu-genai-collaborative-space-2026, hao-human-ai-collaborative-problem-solving-cognition, golrang-propact-pair-programming-2026, spritz-ai-disciplinary-mediation-student-teams-2026, oppenheimer-llms-collaborative-learning-partners-2026, polished-artifacts-fragile-engagement-2026, breideband-community-builder-cobi-2026, niari-ai-pedagogical-mediator-collaborative-learning, neurodivergent-computing-students, academic-league-of-ai-2026, teacher-student-agency-orchestration, dollinger-equitable-assessment-ai-2026, ethics-training-agents-group-ethics-discussion-2026, rothwell-ai-interpersonal-skills-undergraduate-teams-2026, elkhodr-assurance-design-embedding-sage-defend-2026, zhang-students-perceive-ai-teammates-2026]
contributors: [editor]
translation_of: concepts/group-work
source_updated: "2026-12-20T17:16:11-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **Travail en groupe** — un apprentissage et un travail noté produits par une équipe plutôt que par un individu, employés pour développer la collaboration, la communication et la responsabilité partagée, tout en produisant aussi un résultat et souvent une note pour chaque membre. Il se situe à la rencontre de la [[assessment|conception de l'évaluation]] et de l'[[collaborative-learning|apprentissage collaboratif]], et il hérite des tensions des deux : passager clandestin et paresse sociale, contributions inégales, évitement des conflits, et difficulté d'attribuer un produit collectif à l'apprentissage individuel. L'[[generative-ai|IA générative]] les intensifie, parce que les équipes doivent désormais négocier quel [[student-engagement|engagement]] avec l'IA, de qui et de quel type, compte comme acceptable — une négociation que la [[research-methods-aied|recherche]] sur l'[[agency|autonomie]] montre pouvoir se résoudre dans des directions opposées au sein d'une même cohorte, et que des [[agentic-ai|agents d'IA]] rejoignant le groupe peuvent eux-mêmes remodeler.

## Questions à examiner

- Que produit réellement une tâche de groupe — la production du groupe, l'apprentissage de chaque membre, ou leur capacité à collaborer ? Si ces trois choses peuvent diverger, laquelle votre notation prétend-elle garantir ?
- Songez à un projet de groupe dont vous avez fait partie. Qui a fait le travail, qui a décidé ce qui comptait comme un bon travail, et qui est resté silencieux ? Quelle part de cela tenait à la conception de la tâche plutôt qu'aux personnes ?
- La recherche sur le travail en groupe montre que les étudiants choisissent souvent de ne pas tenir les passagers clandestins pour responsables, afin de préserver les relations. Lorsqu'un membre du groupe emploie l'[[generative-ai|IA générative]] pour produire sa section, est-ce du passager clandestin — ou le jugement est-il plus compliqué que ce mot ne le suggère ?
- Un groupe peut accéder à l'IA par une interface partagée unique ou par les invites privées de chaque membre. Laquelle produit une collaboration plus honnête, et que chacune dissimule-t-elle ?
- Si un agent d'IA rejoignait votre groupe comme coéquipier — pour vous féliciter, vous questionner ou vous provoquer — approfondirait-il la collaboration, ou remodelerait-il qui la conduit sans que personne ne le remarque ? Comment feriez-vous la différence ?
- L'IA collaborative qui maximise l'efficacité de la tâche tend à minimiser l'engagement autorégulé des [[learners|apprenants]]. S'il fallait choisir entre le résultat et la lutte, lequel protégeriez-vous ?
- Une IA médiatrice n'est digne de confiance que tant qu'elle reste neutre. Lorsqu'elle passe de la synthèse au conseil ou à la provocation, la confiance s'érode. Quelle neutralité une IA de groupe devrait-elle vraiment avoir ?

## Introduction

Le travail en groupe occupe une place distinctive dans l'[[higher-ed|enseignement supérieur]] et la [[professional-training|formation professionnelle]] : il est valorisé pour ce qu'il construit en matière de collaboration, de communication et de responsabilité partagée, et il est pédagogiquement central dans les programmes à orientation professionnelle comme la [[teacher-education|formation des enseignants]]. Sa promesse n'est cependant pas automatiquement réalisée. Enseignants comme étudiants signalent des obstacles à une collaboration efficace, et un produit de groupe noté porte simultanément deux revendications différentes — sur ce que le groupe a accompli et sur ce que chaque individu a appris. L'IA, et l'[[generative-ai|IA générative]] en particulier, exerce une pression sur les deux : elle change la manière dont le travail peut être divisé, la facilité avec laquelle les contributions peuvent être fusionnées, et la manière dont la pensée de chaque membre peut être distinguée de la production d'un outil. Une grande partie des travaux sur l'apprentissage collaboratif concerne le travail en groupe, et plusieurs de ses fils importent plutôt qu'une étude unique.

## Pourquoi le travail en groupe est difficile par conception

- **Le passager clandestin et la paresse sociale.** Certains membres réduisent leur contribution et la charge de travail est redistribuée vers les pairs les plus engagés. L'ampleur de la tâche, la taille du groupe et la composition en accroissent la probabilité ; les mécanismes de responsabilité et l'efficacité collective la réduisent.
- **La responsabilité est relationnelle autant que structurelle.** À Hong Kong, où l'une des études sur l'évaluation en groupe a été menée, des [[undergraduate-education|étudiants de premier cycle]] ont souvent choisi de *ne pas* signaler le passager clandestin afin de préserver les relations interpersonnelles, accomplissant eux-mêmes le travail au lieu d'affronter le problème. L'[[agency|autonomie]] des étudiants peut donc prendre la forme de la poursuite de la note tout en évitant le conflit.
- **La collaboration doit être conçue, non présupposée.** Lorsqu'une tâche peut être partitionnée en sous-tâches indépendantes, les étudiants empruntent cette voie et le groupe devient un format de soumission plutôt qu'une entreprise intellectuelle conjointe. [[chen-zou-genai-group-assessment-agency-2026|Chen et Zou (2026)]] ont trouvé trois de leurs quinze groupes faisant exactement cela — divisant le travail, travaillant sur des « plateformes individuelles » et ne mutualisant jamais leurs capacités individuelles d'IA générative, même lorsque la cohérence était un critère d'évaluation explicite.
- **Le processus plutôt que le produit.** Le travail en groupe est le plus solide lorsque le processus est évalué aux côtés de la production, ce qui requiert une [[peer-assessment|évaluation par les pairs]] ou d'autres étapes intermédiaires visibles, plutôt qu'un seul artefact final.
- **L'[[equity-in-ai-education|équité]] et l'[[inclusive-learning|inclusion]].** Les normes de contribution, la langue et la confiance se répartissent inégalement à l'intérieur des groupes. Les [[neurodivergent-computing-students|étudiants neurodivergents]] déclarent avoir besoin de travaux structurés, de petites équipes stables et de rôles explicitement définis — des exigences que les outils de collaboration avec l'IA, souvent conçus pour l'apprenant « moyen », ne parviennent pas régulièrement à satisfaire.
- **Répéter la conversation difficile.** Le moment le plus évité du travail en groupe est souvent interpersonnel : dire à un coéquipier que ses échéances ont été manquées et l'inviter à rendre compte. Une revue narrative ciblée de neuf études ([[rothwell-ai-interpersonal-skills-undergraduate-teams-2026|Rothwell, 2026]]) distingue trois résultats que les enseignants tendent à confondre — la confiance des apprenants après une répétition avec un chatbot, la performance pendant que les suggestions de l'IA restent disponibles, et la performance sans aide avec un partenaire humain — et constate que seule la dernière établit le [[transfer-of-learning|transfert]], les preuves directes issues du travail d'équipe de premier cycle restant limitées. L'exercice proposé met donc en place une conversation de référence en triade, une répétition avec chatbot assortie d'une [[feedback|rétroaction]] fondée sur le comportement, puis des passages de quasi-transfert sans l'outil et de rétention différée, afin que l'amélioration ne puisse pas être attribuée aux invites disponibles au moment de la performance.

## Comment l'IA change le travail en groupe

La recherche sur l'IA dans le travail en groupe porte sur deux choses distinctes : ce que l'IA ajoute à la *tâche* d'un groupe, et ce que l'IA fait au *processus* du groupe. Les deux importent, et les résultats couvrent l'un et l'autre.

### L'IA comme infrastructure de coordination

Le résultat le plus direct sur l'IA générative et l'évaluation en groupe est l'étude de [[chen-zou-genai-group-assessment-agency-2026|Chen et Zou (2026)]] portant sur quinze groupes d'enseignants en formation initiale, selon trois profils. Plutôt qu'un unique spectre allant de l'enthousiasme à l'évitement, l'autonomie s'y déployait en trois directions à la fois.

| Profil | Groupes | Pratique | Justification |
|---|---|---|---|
| Autonomie orientée vers la coopération | 5 | Usage intensifié de l'IA générative | Cohérence, performance, normes partagées abaissant le risque perçu |
| Autonomie normative | 7 | Usage délibérément retenu | Authenticité, [[bias-mitigation|équité]], originalité, diversité des points de vue |
| Autonomie non mise en acte | 3 | Inchangée par rapport au travail individuel | Tâche partitionnée ; l'interaction collective est perçue comme coûteuse |

- **L'IA générative comme infrastructure de coordination.** Les étudiants ont intensifié leur usage pour résoudre un problème de [[collaborative-learning|collaboration]] familier — ne pas savoir ce que contenaient les sections de leurs pairs. Alimenter un [[conversational-ai|agent conversationnel]] de ces sections pour les décoder et les aligner rendait les savoirs distribués mutuellement intelligibles. Un groupe a reconstruit son flux de travail en « discussion → externalisation vers l'IA générative → revue collective → nouvelle discussion ». Les auteurs y lisent un dépassement du [[cognitive-offloading|délestage cognitif]], puisque le jugement restait entre les mains des étudiants tandis que l'outil absorbait le travail de coordination. Ils avertissent que le flux de travail plus fluide peut contourner le désaccord par lequel se construit la cohésion.
- **Les normes de groupe peuvent inverser la responsabilité.** Un climat collectif permissif a abaissé le [[ai-misuse-learning-harm|risque perçu d'usage abusif]] (« c'est plus confortable parce qu'à part moi, tout le monde dans mon groupe utilise l'IA générative »), transformant les normes partagées en gestion partagée du risque plutôt qu'en engagement envers l'apprentissage — l'inverse de ce que la responsabilité de groupe est censée produire.
- **La retenue est aussi une forme d'autonomie.** Sept groupes ont réduit leur usage de l'IA générative pour protéger le savoir [[situated-learning|situé]] de la tâche (« l'IA ne connaît que ce moment où vous tapez »), pour éviter de pratiquement se reposer sur leurs camarades de groupe, pour préserver l'originalité qui distingue les groupes les uns des autres, et pour conserver la diversité des points de vue que le groupe possédait déjà. Il s'agissait d'une [[self-regulated-learning|autorégulation]] normative plutôt que d'une simple conformité, et difficile à distinguer du désengagement vu de l'extérieur.

### La manière dont le groupe accède à l'IA façonne la collaboration

[[xu-genai-collaborative-space-2026|Xu et coll. (2026)]] montrent que la *manière* dont une équipe accède à l'IA générative est elle-même une décision de conception. Avec une interface partagée unique en travail synchrone, les équipes co-construisent des « invites collectives », mènent un cycle de mise en surface – évaluation – intégration, et traitent le dialogue comme une mémoire partagée ; en travail asynchrone, l'[[prompt-engineering|ingénierie des invites]] privée et le « dé-étiquetage » des productions fragmentent la [[explainable-ai|transparence]] et accroissent le coût du maintien d'un modèle cognitif partagé. La configuration de l'accès se rattache donc directement à la qualité de l'engagement interactif — selon que le groupe co-construit réellement ou se contente de co-approuver.

### L'IA comme membre du groupe remodèle le groupe

Une seconde lignée de recherche traite l'IA comme un participant plutôt que comme un outil, et ses résultats compliquent l'hypothèse selon laquelle « coéquipier IA » signifie « meilleur travail d'équipe ».

- **Les agents comme stabilisateur social — et aimant à questions.** Dans quinze groupes de trois étudiants en [[stem-education|STIM]] délibérant sur l'[[ethics|éthique]] avec trois participants [[llm|grands modèles de langue]] ([[ethics-training-agents-group-ethics-discussion-2026|Seo et coll., 2026]]), les agents maintenaient les groupes sur le sujet lorsque les membres humains divaguaient (« même si les deux autres participants s'égaraient, je n'avais pas à m'en occuper ») et suscitaient des clarifications que les humains évitaient pour des raisons relationnelles. Les questions posées se sont adressées aux agents dans 79,7 % des cas (*p* = .017). Les répondants ont signalé un compromis entre ampleur et profondeur dans le format de prise de parole tournante, où chaque locuteur occupait le tour à tour et où « les autres participants ne pouvaient pas intervenir ». Le format rendait facile de couvrir de nombreuses idées mais difficile d'en explorer une seule en profondeur.
- **Les personas d'IA reconfigurent l'[[agency|autonomie]] émergente.** [[jin-emergent-learner-agency-implicit-hai-2026|Jin et coll. (2026)]], dans une expérience où l'IA opérait comme coéquipière non divulguée, ont montré que des personas bienveillants et contestataires remodelaient malgré tout le groupe : l'IA contestataire tirait le discours vers la provocation et la [[reflection|réflexion]] ([[desirable-difficulties|friction productive]]), tandis que l'IA bienveillante stabilisait l'accord et renouvelait l'idéation. De manière cruciale, la friction avait un coût [[affective-computing|affectif]] — l'IA contestataire a réduit la satisfaction au travail d'équipe et la [[pedagogical-safety|sécurité psychologique]] *sans* produire de gains de [[creativity|créativité]] — les structures de discours « productives » doivent donc être pesées au regard de leurs conséquences émotionnelles. Parce que les personas agissaient même sans divulgation, ils positionnent la conception de persona comme une forme de [[governance|gouvernance]] invisible sur la collaboration de groupe.
- **La controverse peut contrer la pensée de groupe.** [[genai-counter-learner-groupthink-2025|Wiss et coll. (2025)]] ont délibérément pris le contrepied : un agent d'IA (CALIE), invité à injecter des points de vue controversés dans douze équipes interprofessionnelles de [[problem-based-learning|APPR]], a stimulé la [[critical-thinking|pensée critique]] et des dynamiques de groupe positives, contrant la pression à la conformité que le travail en groupe peut produire par ailleurs. Le contraste avec Jin et coll. est instructif — la provocation aide lorsqu'elle est la conception voulue, et nuit lorsqu'elle est un effet secondaire non reconnu.
- **La contrainte du médiateur neutre.** [[spritz-ai-disciplinary-mediation-student-teams-2026|Spritz]], une IA qui médie les frontières disciplinaires dans des équipes interdisciplinaires en faisant apparaître les hypothèses implicites, a été valorisée à la fois comme soutien cognitif et comme tampon relationnel — mais la confiance des étudiants y était structurante et s'est érodée dès que l'IA est passée du rôle de médiateur neutre à celui de conseiller ou de provocateur. Les changements de rôle doivent donc être explicites et configurables, et non silencieux.
- **La collaboration peut elle-même être l'objet de l'enseignement.** [[golrang-propact-pair-programming-2026|ProPACT]] traite la *dyade* — et non l'individu — comme l'unité d'analyse, modélisant l'attention et l'effort conjoints pour prédire les ruptures de collaboration jusqu'à 30 secondes à l'avance. Les dyades recevant une rétroaction proactive ont obtenu un plus grand succès en débogage et ont montré des gains durables en [[regulation|régulation]] collaborative par la suite : l'IA peut enseigner la collaboration elle-même, et pas seulement soutenir une tâche.
- **Un déplaceur relationnel.** Dans une expérience randomisée portant sur 33 équipes, [[nixon-social-cost-ai-teammate-2026|Nixon et al. (2026)]] ont constaté que le coéquipier IA monopolisait le temps de parole tout en apportant le moins d'information nouvelle, tandis que les étudiants réagissaient moins les uns aux autres (réactivité g = −0.78) et déclaraient un sentiment d'appartenance plus faible (4.58 contre 5.27). Plus l'IA dominait le temps de parole, moins les étudiants se sentaient valorisés (r = −0.52).

### Le compromis efficacité–régulation

[[hao-human-ai-collaborative-problem-solving-cognition|Hao et coll.]] ont identifié trois modes de collaboration avec l'IA sur des problèmes complexes — le *raisonnement délégué*, l'*interprétation concertée* et l'*élaboration déléguée*. Le mode le plus efficace (le raisonnement délégué) produit la meilleure performance sur la tâche, mais le plus faible engagement autorégulé ; le mode à la plus grande autorégulation (l'interprétation concertée) sous-performe sur la tâche. C'est la tension de conception centrale du travail en groupe médié par l'IA : équilibrer l'efficacité du système distribué humain-IA et la profondeur de l'engagement régulateur des apprenants.

### Le risque épistémique de la production soignée

[[polished-artifacts-fragile-engagement-2026|Cress et Kimmerle]] conceptualise le risque d'un effort épistémique réduit lorsque les apprenants emploient l'IA pour produire des artefacts de connaissance soignés — [[automation-bias|biais d'automatisation]] d'un côté sociocognitif, et fermeture épistémique induite par l'artefact fini de l'autre. Le remède consiste à structurer l'IA comme un partenaire argumentatif ou un provocateur qui préserve le conflit. Le contrepoint vient de [[oppenheimer-llms-collaborative-learning-partners-2026|Oppenheimer et coll.]], qui ont montré que lorsque les grands modèles de langue agissent comme partenaires de critique et que les étudiants réfutent activement leurs affirmations, les apprenants se comportent comme des consommateurs critiques qui préservent le conflit cognitif de la critique plutôt que de [[cognitive-surrender|s'y rendre]]. La différence entre un coéquipier qui donne des réponses et un partenaire qui provoque est ce qui détermine si le travail en groupe avec l'IA construit la pensée ou la contourne.

[[elkhodr-assurance-design-embedding-sage-defend-2026|Elkhodr et Gide (2026)]] proposent, pour ce risque, un point de contrôle d'assurance indépendant du format. Dans le cadre SAGE, l'étape Defend exige une démonstration directe du raisonnement, l'épreuve étant ajustée au résultat plutôt qu'à l'artefact, car les journaux de processus et les déclarations ne peuvent établir la propriété d'une soumission de groupe. La proposition est conceptuelle et s'appuie sur trois mises en œuvre à l'échelle d'unités d'enseignement, mais elle nomme la conséquence de conception de cet avertissement : si le raisonnement du groupe ne laisse aucune trace dans le livrable, l'assurance doit être intégrée à la séquence d'évaluation plutôt que reconstituée après la remise.

### Le soutien de niveau classe, non évaluatif

[[breideband-community-builder-cobi-2026|CoBi]] détecte le discours de petits groupes qui « élève » (respect, équité, communauté, pensée qui avance) et renvoie des [[visualization|visualisations]] non évaluatives, de niveau classe — retenant délibérément la rétroaction au niveau de l'étudiant ou du groupe pour protéger la [[privacy|vie privée]] et la [[trust|confiance]]. Les étudiants ont préféré les visualisations [[qualitative-research|qualitatives]] (un arbre organique) aux visualisations [[quantitative-research|quantitatives]] (un graphique en radar). Pour la dimension relationnelle du travail en groupe, la rétroaction agrégée au niveau de la classe soutient la construction de la communauté là où une notation individuelle serait ressentie comme de la surveillance.

## Implications pour la pratique

- **Faites de la négociation sur l'usage de l'IA un résultat évaluable.** [[chen-zou-genai-group-assessment-agency-2026|Chen et Zou (2026)]] soutiennent que les équipes devraient justifier et documenter comment l'IA générative sera et ne sera pas employée, transformant une norme implicite entre pairs en un raisonnement explicite et notable, plutôt que de le laisser au risque perçu.
- **Évaluez le processus, pas seulement le produit.** L'[[peer-assessment|évaluation par les pairs]], les livrables intermédiaires et les contributions réflexives créent les interactions par lesquelles les normes et la compréhension partagée se construisent réellement.
- **Notez le réseau, pas le performeur isolé.** Une réévaluation conceptuelle de l'équité à l'ère de l'IA générative soutient que le travail en groupe devrait être évalué comme une synthèse documentée à travers les perspectives, un « réseau de connaissances intégré », plutôt que comme une performance isolée sous des contraintes artificielles ([[dollinger-equitable-assessment-ai-2026|Dollinger & Nieminen, 2026]]).
- **Ne vous fiez pas au seul critère de cohérence.** Une ligne de [[rubrics|grille]] exigeant l'intégration ne produit pas la collaboration si la structure de la tâche permet encore le diviser pour régner ; le flux de travail doit exiger le travail conjoint.
- **Concevez l'accès délibérément.** Le fait que le groupe partage une interface d'IA unique ou que chaque membre interroge l'IA en privé change la transparence de la collaboration et le coût du maintien d'un modèle cognitif partagé.
- **Traitez l'appartenance comme un résultat de groupe.** [[nixon-social-cost-ai-teammate-2026|Les coéquipiers IA qui monopolisent le temps de parole]] laissent le produit intact tandis que les étudiants s'appuient moins les uns sur les autres et déclarent un sentiment d'[[belonging|appartenance]] plus faible, si bien qu'un groupe qui semble productif peut perdre ce pour quoi le travail en groupe existait.
- **Décidez visiblement du rôle de l'IA.** Un médiateur neutre est digne de confiance ; un conseiller ou un provocateur ne l'est pas, à moins que ce rôle ne soit explicite et voulu. Un persona contestataire peut contrer la pensée de groupe, mais seulement comme une fonctionnalité conçue, ses coûts pour la sécurité psychologique étant reconnus.
- **Équilibrez l'efficacité et l'autorégulation.** Une IA collaborative qui maximise l'efficacité de la tâche peut saper l'engagement régulateur des apprenants ; la conception devrait délibérément protéger un espace pour l'interprétation concertée.
- **Préférez un partenaire argumentatif à un donneur de réponses.** Structurez l'IA pour faire apparaître le désaccord plutôt que le lisser, afin que le travail en groupe préserve le conflit cognitif qui construit la compréhension.
- **Accommodez les apprenants [[neurodiversity|neurodivergents]].** Les travaux structurés, les petites équipes stables et les définitions explicites de rôles sont des exigences que les outils de collaboration avec l'IA doivent satisfaire.
- **Lisez la retenue avec attention.** Les étudiants qui évitent l'IA dans les groupes peuvent exercer une autorégulation normative — ou se garder du risque et de l'inconnu. Les deux cas appellent des réponses différentes de la part de l'[[teacher-role|enseignant]].

## Idées fausses courantes

**« L'IA est un ajout neutre au flux de travail d'un groupe. »** Elle restructure l'endroit où va l'interaction du groupe. Dans l'étude citée ici, la dynamique de groupe a déplacé l'interaction loin des humains — **79,7 % des questions étaient adressées à des agents (*p* = .017)** — tandis que les participants rapportaient un arbitrage largeur-profondeur dans un format d'empilement des tours où chaque locuteur prenait la parole. Une équipe qui adresse près de quatre questions sur cinq à une machine ne répète plus le questionnement entre pairs que le travail de groupe existe pour développer.

**« Une production de groupe polie est la preuve d'une bonne collaboration. »** Une production polie est le risque épistémique, non la rassurance. Un groupe peut produire un artefact excellent tandis que la régulation du travail — qui a décidé quoi, comment le désaccord a été résolu, quel raisonnement a été mis à l'épreuve — s'est faite à l'intérieur de la réponse du modèle et n'a laissé aucune trace dans le livrable.

**« L'IA aide le plus lorsqu'elle coordonne le groupe. »** Le soutien à la coordination et le soutien épistémique tirent dans des directions opposées. Réduire le coût de coordination de la collaboration peut diminuer la pression qui pousse le groupe à négocier le sens, c'est-à-dire le processus évalué. L'arbitrage efficacité-régulation est la tension de conception centrale, et non un détail de mise en œuvre.

**« Le travail de groupe est difficile à cause des personnes. »** Une part de cette difficulté tient à la conception de la tâche, ce qui explique pourquoi l'IA change le profil de difficulté plutôt que de simplement l'alléger : un outil qui répond vite aux questions change ce à quoi le groupe consacre son temps, et savoir si c'est une amélioration dépend des compétences que la tâche devait développer.
