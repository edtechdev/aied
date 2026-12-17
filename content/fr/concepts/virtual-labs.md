---
title: "Laboratoires virtuels et à distance"
created: "2026-12-08T16:20:12-05:00"
updated: "2026-12-17T13:44:20-05:00"
type: concept
pedagogy: [experiential-learning, active-learning]
technology: [simulation, virtual-and-augmented-reality, llm]
foundations: [learning-design]
audience: [instructors, curriculum designers]
level: [k 12, higher ed]
confidence: medium
connected_concepts: [simulation, virtual-and-augmented-reality, experiential-learning, stem-education, science-education, chemistry-education, biology-education, physics-education, engineering-education, medical-education, nursing-education, assessment-validity, transfer-of-learning, student-modeling, simulating-students, accessibility, learning-design, generative-ai, llm]
connected_articles: [lizano-sanchez-remote-laboratories-scoping-review-2026, li-ahmad-ai-virtual-lab-flipped-physics-2026, benzion-ai-physics-simulations-virtual-lab, chatgpt-virtual-lab-teaching-assistant-biology-2026, ai-multifactorial-virology-lab-teaching-2026, caee-digital-twins-stem-education-systematic-review-2026, xu-simulation-adaptive-tutoring-digital-twins-2026]
connected_resources: [edrys-lite, liascript]
translation_of: concepts/virtual-labs
source_updated: "2026-12-15T07:57:47-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-08"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **Laboratoires virtuels et à distance** — le travail de laboratoire mené sans banc dans la pièce : un **laboratoire à distance** permet à un étudiant de manipuler un appareil réel depuis un navigateur, tandis qu'un **laboratoire virtuel** remplace l'appareil par un modèle. Dans l'[[ai-education|IA en éducation]], les deux sont généralement comptés comme un seul traitement, « le laboratoire en ligne », et c'est ainsi qu'une décision curriculaire tourne mal. L'un conserve la mesure réelle, la contamination et la panne ; l'autre conserve la portée, la répétabilité et des places quasi gratuites. L'[[generative-ai|IA générative]] apparaît désormais des deux côtés de cette ligne — comme [[intelligent-tutoring|tuteur]], comme couche de production, et comme l'objet même de l'étude.

## Questions à examiner

- Quand un étudiant ne peut pas accéder à un laboratoire physique, que faut-il préserver pour que l'expérience reste une expérience — l'équipement, la mesure, l'incertitude, la panne ?
- Un laboratoire à distance fait tourner un équipement réel que l'étudiant ne touche jamais ; un laboratoire virtuel fait tourner un modèle. Lequel des deux enseigne une compétence scientifique, et lequel enseigne une procédure ?
- Qu'arrive-t-il à un cours de laboratoire lorsque l'appareil est simulé si bien que rien ne peut casser de façon imprévue ?
- Si une [[k-12|école]] pouvait s'offrir soit un montage à distance partagé, soit trente places virtuelles, que devrait-elle acheter, et pour quel niveau ?

## Introduction

Le travail de laboratoire est le lieu où l'[[science-education|enseignement des sciences]] maintient sa prétention à porter sur le monde plutôt que sur des symboles. C'est aussi la partie la plus coûteuse du curriculum, la plus difficile à planifier, et la première victime de la distance, de la pénurie et des règles de sécurité. Trois dispositifs se disputent désormais cette place : le banc physique, le **laboratoire à distance** où un étudiant manipule un appareil réel depuis un navigateur, et le **laboratoire virtuel** où l'appareil est un modèle. L'IA est entrée dans les trois, parfois comme l'objet étudié et parfois comme un tuteur posté à côté.

La distinction n'est pas pédante. Dans un laboratoire à distance la mesure est réelle, l'échantillon est consommé et l'équipement peut se bloquer ; ce qui manque à l'étudiant, c'est la présence physique. Dans un laboratoire virtuel rien ne peut se bloquer, ce qui supprime à la fois la frustration et la leçon. Lire les données comme si « laboratoire en ligne » était un seul traitement, c'est ainsi qu'une décision curriculaire tourne mal.

## Trois dispositifs, deux variantes, et où s'inscrivent les jumeaux numériques

Le laboratoire physique donne un contact non médiatisé avec la matière, et sa valeur pédagogique est liée à ce contact : l'étalonnage, la contamination, une lecture qui ne se stabilise pas. Le laboratoire à distance conserve l'appareil et supprime la salle, ce qui explique qu'un même montage puisse servir une école rurale, un second campus et un étudiant qui ne peut pas se déplacer. Le laboratoire virtuel ne conserve ni l'un ni l'autre, et devient en échange infiniment répétable, inspectable et bon marché.

Deux variantes supplémentaires brouillent la ligne. La **virtualisation** exécute le logiciel de laboratoire lui-même sur une machine partagée ou en nuage — un laboratoire de type bureau à distance disponible vingt-quatre heures sur vingt-quatre — ce qui change le coût d'hébergement plutôt que la [[pedagogy|pédagogie]]. La **réalité étendue et augmentée** superpose à l'un ou l'autre dispositif une interface spatiale, de sorte qu'un étudiant peut tourner autour de l'appareil ou manipuler un banc fantôme.

Les **jumeaux numériques** sont le cas le plus intéressant et le terme le plus confus de la littérature. Dans un contexte de laboratoire, un jumeau numérique est une contrepartie computationnelle vivante d'un montage physique, alimentée par des capteurs, qui reflète l'objet réel et peut être interrogée à ses côtés. Une [[meta-analysis-systematic-review|revue systématique]] des jumeaux numériques dans l'enseignement [[higher-ed|supérieur]] STIM n'a trouvé que onze études en cinq ans, dominées par des architectures à trois et cinq couches et convergeant vers du matériel libre bon marché ([[caee-digital-twins-stem-education-systematic-review-2026|CAEE, 2026]]). Une autre revue, portant sur 145 unités, demande si les données du jumeau sur l'équipement ou sur l'[[learners|apprenant]] changent jamais ce que fait ensuite un tuteur IA, et trouve la plupart des systèmes au bas de ce couplage ([[xu-simulation-adaptive-tutoring-digital-twins-2026|Xu et coll., 2026]]). C'est un instrument pour enseigner la relation entre un système et son modèle — maintenance prédictive, détection d'anomalies, écart entre ce qui était attendu et ce qui est arrivé. La même expression sert aussi pour une contrepartie d'un **apprenant** : un modèle dérivé des données des connaissances, du comportement et de la trajectoire d'un étudiant. Ce sont des objets différents servant des fins différentes, et le second relève de la [[student-modeling|modélisation de l'étudiant]] et de la [[simulating-students|simulation d'étudiants]], non de l'équipement. Les mélanger produit un non-sens où l'on audite la fidélité du jumeau d'un laboratoire à une personne.

## Ce que montrent réellement les données probantes

Le tableau le plus large vient d'une revue de portée de 470 articles publiés entre 2021 et 2026 ([[lizano-sanchez-remote-laboratories-scoping-review-2026|Lizano-Sánchez et coll., 2026]]). Son constat est structurel plutôt qu'un effet d'apprentissage : la recherche se concentre sur l'ingénierie universitaire, la physique apparaît à un volume intermédiaire, la chimie dans une minorité persistante et la biologie presque pas du tout, et ce déséquilibre se répète dans qui construit la technologie et qui l'étudie ensuite. Les auteurs observent qu'une grande partie du travail d'ingénierie traite l'apprentissage des étudiants comme une validation secondaire du fonctionnement d'une plateforme. Seule une minorité mesure le raisonnement scientifique, la compétence expérimentale ou la [[critical-thinking|pensée critique]], et moins encore inscrivent le laboratoire dans une séquence pédagogique conçue.

Là où une étude compare directement les modalités, le résultat mérite d'être énoncé avec précision. Dans une unité inversée de physique de 9e année sur la loi d'Ohm, 90 élèves répartis en trois classes intactes ont utilisé un laboratoire virtuel soutenu par l'IA, le même laboratoire virtuel sans IA, ou un laboratoire physique ([[li-ahmad-ai-virtual-lab-flipped-physics-2026|Li et Ahmad, 2026]]). La réussite s'est établie à 23,45, 20,51 et 16,57 sur 30 respectivement, et la [[cognitive-load-theory|charge cognitive]] intrinsèque a chuté dans le même ordre tandis que la charge germane augmentait. Le laboratoire physique était la condition la plus faible — un résultat qui devrait arrêter un comité de programme, et qui repose sur trois classes dans une seule école.

La comparaison qui décide le plus souvent de l'adoption n'oppose pas le virtuel au physique, mais l'IA à l'absence d'IA. L'ajout d'un [[conversational-ai|agent conversationnel]] à un laboratoire virtuel a élevé la réussite et la [[motivation|motivation intrinsèque]] par rapport au même laboratoire sans lui ([[li-ahmad-ai-virtual-lab-flipped-physics-2026|Li et Ahmad, 2026]]) ; un [[knowledge-graph|graphe de connaissances]], un assistant de récupération ancré dans un graphe, un routage adaptatif entre paliers de pratique et simulation virtuelle, ensemble, ont produit de meilleurs scores de théorie et de conduite de laboratoire qu'un module de virologie inchangé ([[ai-multifactorial-virology-lab-teaching-2026|Liu et coll., 2026]]). Construire la simulation elle-même est désormais bon marché : un LLM peut générer une simulation de physique interactive pour un besoin pédagogique précis dans le temps qu'il fallait autrefois pour une applet sur mesure ([[benzion-ai-physics-simulations-virtual-lab|Ben-Zion et coll., 2025]]).

Un résultat inverse l'enthousiasme. Testé comme **assistant virtuel d'enseignement** dans un laboratoire de biologie de [[undergraduate-education|premier cycle]], ChatGPT a été jugé moins exact et moins efficace pédagogiquement que des auxiliaires d'enseignement humains sur des questions produites par les étudiants à propos d'un exercice d'activité enzymatique ([[chatgpt-virtual-lab-teaching-assistant-biology-2026|Doğru et Faulconer, 2026]]). Un tuteur à côté du banc n'est pas automatiquement un progrès sur une personne à côté du banc.

Une implémentation ouverte rend ce dispositif concret. [[edrys-lite|edrys-Lite]] est un laboratoire à distance fondé sur le navigateur : l'[[teacher-role|enseignant]] écrit une classe sous forme de `lab.yml` nommant des salles et des postes, les étudiants rejoignent par un lien, et quiconque tient un poste partage un appareil réel avec la salle par une connexion pair à pair. L'appareil reste réel, ce qui le sépare de la littérature de simulation ci-dessus.

Sa couche d'IA, ajoutée fin 2026, sépare deux tâches que la discussion confond d'ordinaire. Un [[agentic-ai|agent]] enseignant s'exécute dans le serveur de développement local, modifie le fichier de classe et les modules, et lit la classe en direct, de sorte qu'une commande câblée à rien apparaît comme un message jamais arrivé plutôt que comme une supposition. Un [[pedagogical-agent|agent tuteur]] siège dans la session, donne des indices plutôt que des réponses, suit une fiche de tâches que les étudiants ne voient jamais, et répond à chaque question dans un processus isolé sans outils. Ni l'un ni l'autre n'est une étude : c'est un profil de projet, et la séparation est la partie qui vaut d'être copiée.

Ce qui manque, c'est un corpus de données sur le **transfert**. Presque rien ne mesure si une compétence acquise sur un montage à distance ou simulé survit au contact ultérieur avec l'appareil physique, question qui relève du [[transfer-of-learning|transfert d'apprentissage]] et de la [[assessment-validity|validité de l'évaluation]] plutôt que de la comparaison de plateformes.

## Les disciplines qui portent la question

Le travail de laboratoire se concentre dans les matières qui l'exigent, et la carte conceptuelle devrait suivre l'appareil plutôt que la technologie. L'[[stem-education|enseignement STIM]] est le chapeau ; la [[chemistry-education|chimie]], la [[biology-education|biologie]] et la [[physics-education|physique]] sont là où vivent le titrage, la micropipette et le circuit. L'[[engineering-education|enseignement de l'ingénierie]] fournit l'essentiel de la recherche sur l'infrastructure — électronique, robotique, contrôle, fabrication et systèmes énergétiques — et c'est là que la littérature sur les jumeaux numériques est la plus dense. Dans les professions, l'[[medical-education|enseignement médical]] et la [[nursing-education|formation en soins infirmiers]] déroulent leur propre version de la question à travers des patients simulés et des habiletés cliniques, où une erreur coûte cher et une reprise est normale.

L'asymétrie disciplinaire compte pour quiconque planifie l'offre : un programme qui suppose qu'un laboratoire à distance existe pour la chimie ou la biologie, ou pour des élèves du pré-universitaire, suppose ce que la littérature n'étaye pas.

## Accès, coût et sécurité

Le plus fort argument en faveur des laboratoires à distance n'est pas la réussite mais la portée. La sous-catégorie [[equity-in-ai-education|équité]] de la revue documente des projets d'écoles rurales, le partage d'infrastructure panafricain et l'accès des personnes en situation de handicap, et l'argument est simple : un montage partagé entre institutions coûte moins par étudiant qu'un appareil dans chaque classe. Un laboratoire virtuel va plus loin, puisque la place marginale est presque gratuite. La sécurité plaide dans le même sens — un montage à distance ne peut pas blesser un étudiant, et un montage simulé peut être autorisé à échouer dangereusement à dessein.

La contre-argumentation porte sur ce qui disparaît. Manipuler un appareil enseigne l'étalonnage, le soin et la reconnaissance que la mesure est un acte physique qui a un coût, et aucune session de navigateur ne reproduit cela. La position honnête est que ces dispositifs se substituent à des parties différentes du travail de laboratoire : le distant pour l'accès à une mesure réelle, le virtuel pour la répétition, la variation et la reproductibilité, le physique pour le métier de l'expérience.

## Connexions

Les laboratoires virtuels et à distance s'inscrivent dans la [[simulation|simulation]] comme un cas particulier ayant un appareil réel d'un côté, et dans la [[virtual-and-augmented-reality|réalité virtuelle et augmentée]] lorsque l'interface devient spatiale. Ils sont une voie de diffusion pour l'[[experiential-learning|apprentissage expérientiel]] et dépendent de la [[learning-design|conception pédagogique]] pour la séquence d'enseignement qui les entoure. Les jumeaux numériques d'apprenants se relient à la [[student-modeling|modélisation de l'étudiant]] et à la [[simulating-students|simulation d'étudiants]] ; les jumeaux d'appareils se relient ici. L'[[accessibility|accessibilité]] et le coût portent l'argument d'adoption, et l'[[generative-ai|IA générative]] et les [[llm|LLM]] en sont la couche la plus récente : tuteur, générateur et, parfois, objet d'étude.

## Implications pour la pratique

**Pour les enseignants**

- Choisissez le dispositif en fonction de ce que vous devez préserver, non de ce que l'institution peut héberger. Le distant convient à un cours dont l'enjeu est la mesure réelle — étalonnage, lecture instable, échantillon qui se comporte mal ; le virtuel convient à la répétition, la variation et la reprise, où la même exécution peut être répétée cent fois sans coût.
- Pilotez un laboratoire virtuel plutôt que de supposer qu'il est l'option inférieure. La seule comparaison directe de cette littérature a vu un laboratoire virtuel de 9e année surpasser le physique sur la réussite (23,45 contre 16,57 sur 30) et abaisser la charge cognitive intrinsèque — dans trois classes intactes d'une seule école, ce qui est une raison de tester plutôt qu'une raison de remplacer.
- Traitez l'IA comme un achat distinct de la simulation. L'ajout d'un agent conversationnel au même laboratoire virtuel a élevé la réussite et la motivation intrinsèque ; l'ajout d'un assistant ChatGPT à un laboratoire de biologie a produit un tuteur que les étudiants ont jugé moins exact et moins efficace pédagogiquement que les auxiliaires humains présents à leurs côtés.
- Concevez le cours autour du laboratoire plutôt que l'inverse. Le reproche de la revue de portée est que le fonctionnement de la plateforme est mesuré tandis que la séquence environnante reste inexplorée, et c'est la séquence qui transforme une simulation en cours de laboratoire.

**Pour les concepteurs de programmes et de curriculums**

- Chiffrez honnêtement la substitution avant de promettre une couverture. Les montages à distance sont denses en ingénierie, intermédiaires en physique, minoritaires mais persistants en chimie et presque absents en biologie, et l'offre pré-universitaire est plus mince que le cas universitaire qui domine la recherche.
- Énoncez ce que vous abandonnez avec le banc. Un montage simulé répète la procédure mais pas le métier : la contamination, une lecture qui ne se stabilise pas et le coût de casser quelque chose s'apprennent en manipulant le réel, et c'est exactement ce que la substitution laisse tomber.
- Budgétez le montage partagé contre la place marginale. Un montage partagé entre institutions coûte moins par étudiant qu'un appareil dans chaque classe, et une place virtuelle ne coûte presque rien — c'est pourquoi la portée, et non la réussite, est le fort argument en faveur de l'un ou de l'autre.

**Pour les développeurs**

- Rapportez ce sur quoi votre plateforme a été validée : le fonctionnement de la plateforme, un score de conduite de laboratoire, ou le raisonnement scientifique. Le reproche de la revue est que le premier est systématiquement rapporté comme le troisième.
- Couplez les données du jumeau à l'action pédagogique suivante. La revue de 145 unités de jumeaux numériques a trouvé la plupart des systèmes au bas de ce couplage, ce qui laisse le jumeau un affichage plutôt qu'une entrée du tutorat.
- Réservez le mot « jumeau » à l'appareil. Un modèle des connaissances d'un apprenant relève de la [[student-modeling|modélisation de l'étudiant]] ; l'appeler jumeau numérique invite à un audit de fidélité contre une personne.

## Idées fausses courantes

- **« Les laboratoires à distance et virtuels sont le même traitement, l'un avec du matériel réel. »** Ils ne le sont pas : l'un préserve la mesure, la contamination et la panne, l'autre préserve la répétabilité et l'accès.
- **« Les laboratoires à distance sont moins bons que le travail manuel, donc c'est un compromis. »** La seule comparaison directe a trouvé le laboratoire virtuel supérieur au physique sur la réussite et la charge cognitive. C'est une seule étude, mais ce n'est pas une preuve d'infériorité.
- **« Un jumeau numérique est un modèle d'étudiant au nom plus flatteur. »** Le jumeau d'un montage reflète des états d'équipement ; le jumeau d'un apprenant modélise des connaissances et un comportement. Ils partagent une métaphore, non une méthode.
- **« Si la simulation est fidèle, l'apprentissage suit. »** La fidélité est une propriété de l'artefact. L'apprentissage dépend de ce qu'on demande à l'étudiant d'en faire, et c'est pourquoi l'écart central de la revue est pédagogique plutôt que technique.
- **« L'IA dans le laboratoire est toujours un assistant. »** Elle est parfois le garde — la reconnaissance faciale confirme quel étudiant a mené une expérience à distance — et parfois le sujet même de l'expérience.
