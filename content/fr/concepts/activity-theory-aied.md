---
title: "Théorie de l'activité"
created: "2026-08-26T08:20:00-04:00"
updated: "2026-12-25T23:03:30-05:00"
type: concept
foundations: [teacher-role]
pedagogy: [activity-theory-aied, learning-theories, sociocultural-learning]
technology: [generative-ai, learning-analytics]
audience: [instructors]
level: [higher ed, k 12]
confidence: high
translation_of: concepts/activity-theory-aied
source_updated: "2026-12-21T22:54:42-05:00"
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
connected_concepts: [sociocultural-learning, learning-theories, distributed-cognition, situated-learning, agency, teacher-role, learning-analytics, generative-ai, technology-acceptance-model]
connected_articles: [jiang-genai-activity-theory-disciplines-2026, genai-runaway-object-math-higher-ed, raffaghelli-situated-ai-ethics-2026, activity-theory-teachers-adoption-ai-sem-2026, lee-anson-k12-teachers-ai-activity-theory, ai-disruption-engineering-education-chat-2026, activity-theory-teacher-pd-ai-agent-design-2026, chat-anchored-learning-analytics-ai-literacy-2026, llm-family-education-activity-theory-2026, generative-ai-mediational-agent-sociocultural-2026, mensah-genai-licensure-exam-prep-ghana-2026, gedera-reshaping-business-education-activity-theory-2026]
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **La théorie de l'activité** (Cultural-Historical Activity Theory, CHAT) — un cadre vygotskien qui analyse l'apprentissage et le travail comme des *systèmes d'activité collectifs, orientés vers un objet et médiés par des outils*, composés d'un sujet, d'un objet, d'outils et d'artefacts médiateurs, d'une communauté, de règles et d'une division du travail. Dans le champ de l'[[ai-education|IA en éducation]], la théorie de l'activité sert à la fois de **lentille analytique** (pour comprendre comment l'IA refaçonne les systèmes d'activité de l'enseignement, de l'apprentissage et de la recherche) et d'**instrument de conception** (pour diagnostiquer les contradictions systémiques et refondre les interventions). Elle considère les systèmes d'IA — l'[[generative-ai|IA générative]] y comprise — comme des *artefacts médiateurs* qui reconfigurent la division du travail, les règles et la communauté de l'activité éducative, pour le meilleur comme pour le pire.

## Questions à examiner

- La théorie de l'activité voit l'apprentissage non comme une cognition individuelle mais comme un système collectif de sujet, d'outils, de règles, de communauté et de division du travail. Si vous introduisez un nouvel outil d'IA dans une classe, lesquels de ces éléments vous attendez-vous à voir changer — et lesquels resteront obstinément les mêmes ?
- Une idée clé est que les contradictions au sein d'un système d'activité sont le moteur du développement, et non des bogues à éliminer. Pouvez-vous penser à une tension dans votre propre travail ou vos études qui vous a effectivement poussé à changer votre façon de faire ?
- La théorie de l'activité recadre l'adoption de l'IA par un [[teacher-role|enseignant]] comme une propriété du système tout entier — normes, règles, répartition de la charge — plutôt que comme une simple affaire d'attitudes individuelles. Quelles raisons systémiques pourraient expliquer qu'un enseignant compétent résiste à un outil d'IA réellement bon ?
- Lorsque l'IA prend en charge des tâches, elle reconfigure qui fait quoi, déplaçant la division du travail entre étudiants, enseignants et outils. Quel travail cognitif, dans votre propre contexte, s'est discrètement déplacé des humains vers les machines — et qui l'a remarqué ?
- Parce que chaque discipline fonctionne comme son propre système d'activité, le même outil d'IA peut produire des résultats différents selon les matières. Pourquoi un outil qui transforme les cours d'écriture changerait-il à peine un cours de mathématiques, ou l'inverse ?
- La théorie de l'activité sert à la fois à analyser comment l'IA refaçonne l'enseignement et à concevoir des interventions qui corrigent les tensions qu'elle met au jour. En quoi voir votre propre pratique d'enseignement ou d'étude comme un système d'activité pourrait-il changer la manière dont vous diagnostiquez un problème ?

## Introduction

## Le concept

La théorie de l'activité descend de la psychologie historico-culturelle de Vygotsky et de Leontiev (avec le développement ultérieur d'Engeström) et constitue un courant central de la tradition [[sociocultural-learning|socioculturelle]] plus large. Sa thèse centrale est que l'activité humaine n'est pas réductible à une cognition individuelle ni à un usage isolé d'outils ; elle est un **système collectif, orienté vers un objet et médié par des outils**. Le modèle canonique d'Engeström d'un système d'activité comprend six éléments en interaction :

- **Sujet** — l'individu ou le groupe dont l'autonomie constitue le point de vue de l'analyse (par exemple un étudiant, un enseignant, un département).
- **Objet** — le motif ou le but vers lequel l'activité est dirigée ; la « matière première » que l'activité transforme.
- **Outils et artefacts médiateurs** — les instruments, technologies, signes et langages par lesquels le sujet agit sur l'objet.
- **Communauté** — le groupe qui partage l'objet et constitue le contexte social de l'activité.
- **Règles** — les normes, conventions et réglementations explicites et [[social-norms-ai-use|implicites]] qui gouvernent l'activité.
- **Division du travail** — la manière dont les tâches, le pouvoir et la responsabilité sont répartis dans la communauté.

Un trait distinctif en est la **contradiction** : les systèmes d'activité contiennent des tensions structurelles qui s'accumulent historiquement (au sein d'un élément, entre des éléments, ou entre un ancien élément ou outil et un élément nouvellement introduit). Les contradictions ne sont pas des bogues à éliminer mais le *moteur du développement* — lorsqu'elles sont aggravées, elles poussent les participants à questionner les normes établies et à s'en écarter, ouvrant la voie à une transformation expansive (Engeström, 2001).

Le créneau des outils est celui que l'IA générative met sous tension. Un essai socioculturel de 2026 soutient qu'un [[llm|LLM]] médiatise l'activité et génère en même temps des contributions contingentes qui reconfigurent sa trajectoire : l'appeler un outil sous-estime son influence, tandis que l'appeler un collaborateur lui attribue une intentionnalité, une responsabilité et une appartenance à la communauté qu'il n'a pas ([[generative-ai-mediational-agent-sociocultural-2026|Warschauer, Tate et Ritchie, 2026]]). Leur *agent médiationnel* occupe la position d'outil sans tenir de position dans la communauté, ce qui signifie que la division du travail doit être analysée autour des contributions et non seulement des instruments.

## Pourquoi la théorie de l'activité importe pour l'IA en éducation

L'IA introduit de nouveaux **outils et artefacts médiateurs** dans les systèmes d'activité éducatifs existants, ce qui produit à la fois des opportunités et des contradictions. La théorie de l'activité fournit à la recherche en AIED un vocabulaire et une méthode pour analyser ces changements :

- **L'IA comme artefact médiateur qui reconfigure la division du travail.** Les systèmes d'IA ne se contentent pas de transmettre de l'information ; ils prennent en charge des tâches, changent qui fait quoi et redistribuent le travail cognitif entre humains et machines. Des études recourent à la théorie de l'activité pour examiner comment l'IA déplace la division du travail entre étudiants, enseignants et outils — par exemple dans l'écriture collaborative ou le tutorat — et ce que cela signifie pour l'[[agency|autonomie humaine]].
- **Le travail se redistribue plus vite que les règles ne changent.** Une [[meta-analysis-systematic-review|revue de cadrage]] de 53 études d'IHM sur les LLM dans l'éducation familiale a trouvé des systèmes produisant des supports, structurant le dialogue, interprétant le contexte et reliant les familles à des savoirs externes, tandis que les [[parents-and-families|parents]] conservaient la relecture, l'adaptation et la décision ; le travail de vérification et de réparation restait non documenté ([[llm-family-education-activity-theory-2026|Luo et coll., 2026]]). Les règles régissant la participation étaient surtout anticipées plutôt que mises en œuvre, ce décalage entre un nouvel outil et un jeu de règles inchangé que le cadre prédit.
- **Analyser l'adoption par les enseignants et l'[[educational-development|développement professionnel]].** La théorie de l'activité recadre l'adoption de l'IA par les enseignants comme une propriété du système d'activité tout entier (normes de la communauté, règles, division du travail, attentes [[governance|institutionnelles]]) plutôt que des seules attitudes individuelles. Des travaux [[quantitative-research|quantitatifs]] [[activity-theory-teachers-adoption-ai-sem-2026|modélisent les six composantes de la théorie de l'activité comme des construits mesurables]] prédisant l'intention des enseignants d'adopter l'IA ; des travaux [[qualitative-research|qualitatifs]] [[lee-anson-k12-teachers-ai-activity-theory|documentent les six sentiments des enseignants]] (inadapté, impersonnel, imparfait, incertain, aidant, inévitable) ; et des travaux d'intervention [[activity-theory-teacher-pd-ai-agent-design-2026|utilisent la CHAT pour diagnostiquer et refondre]] le développement professionnel des enseignants, traitant le désengagement comme une réponse rationnelle à des systèmes qui contrecarrent les besoins.
- **Changement des normes et perturbation systémique.** Parce que l'IA introduit un nouvel outil dans le système d'activité, elle génère des contradictions avec les règles et les normes existantes. Des études de l'usage de GenAI par les étudiants [[ai-disruption-engineering-education-chat-2026|montrent comment de nouvelles règles implicites émergent]] à mesure que les étudiants s'adaptent — transformant les normes autour de l'autodirection, des objectifs d'apprentissage, du rôle de l'enseignant et de l'[[ethics|éthique]].
- **Ancrer l'[[learning-analytics|analytique de l'apprentissage]] et la mesure.** La théorie de l'activité peut fonder la *conception* de l'analytique en faisant correspondre les facettes de la mesure aux éléments du système d'activité. Un pipeline d'analytique ancré dans la CHAT [[chat-anchored-learning-analytics-ai-literacy-2026|fait correspondre la participation temporelle, la qualité du discours et la sophistication conceptuelle aux éléments de la CHAT]] afin de détecter précocement la participation à risque dans les petites classes fondées sur la discussion.
- **Disciplinarité et variation entre contextes.** Parce que les systèmes d'activité sont situés historiquement et culturellement, la théorie de l'activité explique pourquoi le même outil d'IA produit des résultats différents selon les disciplines et les contextes — chaque discipline fonctionnant comme un système d'activité doté de ses propres règles, de sa communauté et de sa division du travail [[jiang-genai-activity-theory-disciplines-2026|(par exemple les différences dans l'usage et la déclaration de GenAI selon les domaines académiques chez les étudiants de premier cycle)]].
- **Un outil, deux systèmes d'activité, une pénétration inégale.** Parmi dix universitaires en mathématiques analysés à travers la CHAT, GenAI est resté un outil périphérique dans le système d'activité de la recherche, tandis qu'il refaçonnait le rôle de l'enseignant vers celui de médiateur du [[critical-thinking|raisonnement critique]] dans l'enseignement, l'adoption se propageant par l'usage étudiant et les réseaux de pairs plutôt que par la politique [[governance|institutionnelle]] ([[genai-runaway-object-math-higher-ed|Bakogianni et al., 2026]]).
- **GenAI dans la préparation à l'examen de certification est un système d'activité sous tension.** [[mensah-genai-licensure-exam-prep-ghana-2026|Mensah et coll. (2026)]] ont interrogé 12 futurs enseignants ghanéens sur la préparation à l'examen de certification des enseignants et ont trouvé GenAI traité comme une ressource parmi les notes de cours, les pairs et les attentes institutionnelles plutôt que comme un remplacement de la préparation. La lunette de la théorie de l'activité a fait apparaître des tensions sur la vérification, la confiance et la division du travail dans les groupes d'étude, tandis que les auteurs maintiennent ces tensions comme des rapports de participants plutôt que comme la preuve d'une transformation systémique.

## La théorie de l'activité et les cadres apparentés

La théorie de l'activité se situe dans la famille [[sociocultural-learning|socioculturelle]] et est souvent associée à d'autres cadres, ou mise en contraste avec eux : la **[[distributed-cognition|cognition distribuée]]** et l'**[[situated-learning|apprentissage situé]]** partagent son insistance sur le contexte et la médiation ; la **[[community-of-inquiry|communauté d'enquête]]** et les communautés de pratique partagent son orientation collective ; et les modèles d'**acceptation technologique** (par exemple le [[technology-acceptance-model|TAM]]) offrent un compte concurrent, davantage centré sur les croyances individuelles, de l'adoption, que la théorie de l'activité critique pour aplatir les dimensions collective et structurelle. Dans la recherche en AIED, la théorie de l'activité est fréquemment combinée à d'autres théories — par exemple associée à la [[self-determination-theory|théorie de l'autodétermination]] dans la conception d'interventions de développement professionnel des enseignants, ou à la théorie des systèmes écologiques dans les cadres d'éthique situationnelle de l'IA [[raffaghelli-situated-ai-ethics-2026|(Raffaghelli et al., 2026)]].

La théorie de l'activité est l'une des traditions systémiques dont s'inspirent les [[learning-environments-as-systems|environnements d'apprentissage considérés comme des systèmes]]. Son système d'activité — sujet, objet, outils, communauté, règles, division du travail — est le modèle de composantes et d'interactions le plus pleinement spécifié, et son insistance sur le fait que les contradictions sont le moteur du développement en fait un instrument de diagnostic, et pas seulement une description.

## Thèmes clés de la recherche

Un assistant d'enseignement par IA générative conçu sur mesure dans des cours de gestion a médiatisé l'apprentissage autodirigé et redistribué le travail de rétroaction entre étudiants et enseignant. [[gedera-reshaping-business-education-activity-theory-2026|Gedera et Griffiths (2026)]] ont utilisé la théorie de l'activité et un devis mixte séquentiel explicatif à l'Université de technologie d'Auckland, combinant enquêtes, entretiens et notes de terrain réflexives. Les étudiants rapportaient une rétroaction formative plus rapide, une compréhension étayée et une plus grande autonomie ; l'enseignant décrivait un soulagement face aux tours répétés de rétroaction. Une qualité inégale de rétroaction et des difficultés pour les locuteurs non natifs de l'anglais sont aussi apparues. C'est un seul établissement et un seul outil.

- **Comment l'IA redistribue la division du travail** dans les systèmes d'activité d'enseignement, d'apprentissage et de recherche.
- **Les contradictions systémiques** comme moteurs du changement de normes et de la transformation expansive dans l'éducation augmentée par l'IA.
- **L'adoption par les enseignants et le développement professionnel** comme phénomènes relevant du système d'activité (et non pas seulement individuels).
- **La variation disciplinaire et interculturelle** de l'usage de l'IA, expliquée par les différences entre systèmes d'activité.
- **L'analytique de l'apprentissage ancrée dans la théorie**, qui fonde la mesure sur les éléments du système d'activité.
- **L'objet de l'activité médiée par l'IA** — selon que l'objet de l'apprentissage se déplace de la maîtrise vers la production, et ce que cela signifie pour les [[learning-gains|résultats d'apprentissage]].

## Implications pour la pratique

Pour les concepteurs et les éducateurs, la théorie de l'activité conseille de regarder au-delà de l'outil d'IA lui-même pour considérer tout le système d'activité dans lequel il entre : les règles qui gouvernent l'usage acceptable, la communauté et ses normes, la division du travail entre l'humain et la machine, et l'objet ou le motif de l'activité. Une intégration durable de l'IA exige de *refondre le système* — traiter les contradictions, mettre à jour les normes et rééquilibrer les rôles — et pas seulement de fournir de meilleurs outils ou une formation individuelle. Pour les chercheurs, la théorie de l'activité offre une unité d'analyse rigoureuse (le système d'activité, et non l'individu) et une méthode (l'intervention [[formative-assessment|formatif]], l'analyse des contradictions) pour étudier et façonner le rôle de l'IA dans l'éducation.

## Idées fausses courantes

**« L'adoption de l'IA par un enseignant est une question d'attitude individuelle. »** La théorie de l'activité la recadre comme une propriété du système d'activité tout entier — sujet, outils, règles, communauté et division du travail — de sorte que la résistance est fréquemment une réponse rationnelle à un système qui n'a pas changé. Un enseignant qui décline un outil qui ajoute du travail, redistribue mal son attention ou contredit les normes de son département lit correctement le système ; les [[self-report-measures|enquêtes]] d'attitude enregistreront cela comme une disposition et manqueront la cause.

**« Si l'on change les croyances de l'enseignant, la pratique suivra. »** L'unité du changement est plus grande que la personne. Les interventions qui modifient les normes, la répartition de la charge de travail et les règles partagées changent la pratique plus fiablement que celles qui visent la conviction individuelle, parce que l'objet de l'activité se produit collectivement. Cela explique aussi pourquoi les adoptants individuellement enthousiastes reviennent en arrière lorsque leur département ne bouge pas avec eux.

**« La théorie de l'activité est une lentille descriptive sans conséquences pour la conception. »** Elle oriente la conception vers les contradictions entre les éléments du système — l'outil qui entre en conflit avec les règles, la division du travail qui entre en conflit avec l'objet —, c'est-à-dire là où le changement s'actionne réellement. Une lentille qui localise les contradictions vous donne un endroit où intervenir, pas seulement un vocabulaire.