---
title: "L'écriture technique et professionnelle"
created: "2026-12-11T13:45:00-05:00"
updated: "2026-12-17T13:44:20-05:00"
type: concept
foundations: [ai-literacy]
pedagogy: [scaffolding]
assessment: [ai-feedback-quality, academic-integrity]
discipline: [engineering education, writing education]
level: [higher ed]
audience: [instructors, curriculum designers]
confidence: high
translation_of: concepts/technical-and-professional-writing
source_updated: "2026-12-15T17:05:00-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
connected_concepts: [writing-education, engineering-education, assessment, feedback, academic-integrity, ai-literacy, scaffolding, prompt-engineering, generative-ai]
connected_articles: [student-chatgpt-engineering-report-2024, uses-misuses-ai-writing-engineering-reports-2024, chatgpt-technical-writing-chemeng-lab-2025, student-adoption-genai-technical-communication-2025, adoption-genai-engineering-education-2025, ai-resilient-communication-udl-2026, genai-writing-framework-technical-comm-2025, dialogic-science-communication-llm-2026, chatgpt-software-documentation-audience-2025]
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **L'écriture technique et professionnelle** — l'écriture qu'un praticien produit au travail : rapports de laboratoire, notes de service, propositions, modes d'emploi et spécifications, jugés sur leur exactitude à l'égard d'un système et sur leur [[usability-research|utilisabilité]] pour un public nommé. L'[[generative-ai|IA générative]] couvre la part de ce travail qui ne requiert aucun objet externe, comme la prose de liaison, la structure et le registre, et aucune de celle qui exige de vérifier une valeur mesurée ou de lire un instrument.

## Questions à examiner

- Lorsqu'un rapport de laboratoire se lit bien mais que ses références sont fausses, quelles parts de la note devraient bouger ?
- Si un étudiant peut produire une note de service propre mais ne peut pas expliquer le processus qu'elle décrit, qu'a certifié le cours ?
- Quelles conventions de genre de votre cours un modèle pourrait-il satisfaire sans rien savoir, et lesquelles exigent de connaître le système ?
- Autoriser l'IA dans un cours technique change-t-il la quantité que les étudiants écrivent, ou seulement le poli de l'écriture ?
- Que présumerait un employeur d'un diplômé dont les rapports auraient été polis par l'IA pendant quatre ans ?

## Introduction

L'écriture technique et professionnelle est l'écriture qu'un praticien produit au travail : rapports de laboratoire, documents de conception, notes de service, propositions, modes d'emploi, spécifications, et la communication scientifique qui porte des résultats vers des non-spécialistes. Elle diffère de la dissertation par ce que le lecteur est en droit de présumer. Une dissertation se juge sur l'argument et l'expression ; un document technique se juge sur son exactitude à l'égard d'un système, sur son utilisabilité pour un public nommé, et sur sa conformité aux conventions que ce lecteur tient déjà.

Cette différence compte pour l'[[generative-ai|IA générative]], parce que le modèle est fort exactement sur la part de l'écriture technique qui ne requiert aucun objet externe, et faible sur celle qui en requiert un. Il peut produire de la prose de liaison, une structure de sections, un registre et des conventions de genre à partir d'une invite. Il ne peut pas vérifier une valeur mesurée, inventer une citation qui se résout, ni lire l'instrument. L'écart entre ces deux capacités est ce que mesurent les études ci-dessous, et il est plus étroit que l'enthousiasme ne le suggère et plus large que la panique ne le fait.

Les preuves issues de l'ingénierie et de la communication professionnelle se trouvent ici ; le cas général de ce que l'IA fait à l'enseignement de l'écriture se trouve sur [[writing-education|l'enseignement de l'écriture]] ; le contexte disciplinaire se trouve sur l'[[engineering-education|formation en ingénierie]] ; les questions d'évaluation qu'elle soulève relèvent de l'[[assessment|évaluation]] et de l'[[academic-integrity|intégrité académique]].

## Ce que les preuves montrent

**Un outil autorisé a produit des rapports plus courts et plus propres.** [[student-chatgpt-engineering-report-2024|Manteufel et Karimi (2024)]] ont comparé des rapports de thermodynamique du printemps 2022, avant l'existence de ChatGPT, avec ceux du printemps 2024, lorsque la divulgation était exigée et l'usage autorisé. La promotion ultérieure a remis 31 rapports sur 140 pages, contre 28 rapports sur 169 pages et 88 389 mots, avec moins de remises tardives, moins de rapports incomplets et moins de problèmes de grammaire. Les sections qui n'exigeaient aucune source externe étaient notées à 3,96 sur 5 ou au-dessus. La section des références était notée 2,65, la seule sous le point neutre, et le vocabulaire penchait vers « comprehensive », passé de 2 emplois à 76, et « crucial », passé de 18 à 93.

**Les enseignants pouvaient voir le style et ne pouvaient pas voir la paternité.** [[uses-misuses-ai-writing-engineering-reports-2024|Manteufel, Hood, Crom et Karimi (2024)]] décrivent la version du printemps 2023 du même cours, où ChatGPT était autorisé pour un rapport sur l'énergie durable. Les enseignants jugeaient la prose meilleure que dans les semestres sans IA, avec des phrases plus longues et des paragraphes plus serrés. Leur seul diagnostic était lexical : des tournures qu'aucun étudiant ne dirait à voix haute. L'article ne rapporte ni l'effectif, ni le nombre de rapports, ni le protocole de notation, et son chiffre de 3 % de similitude appartient à une remise du printemps 2022, avant que l'outil n'existe.

**L'usage facultatif a divisé la classe selon la qualité des invites, non selon le modèle.** [[chatgpt-technical-writing-chemeng-lab-2025|Das (2025)]] a rendu ChatGPT facultatif pour deux rapports de laboratoire dans un cours de génie chimique de dernière année comptant 24 étudiants. Un tiers de la classe l'a utilisé pour le premier rapport et une part plus large pour le second, qui portait un modèle pharmacocinétique ; 8 % ne l'ont pas déclaré. Trois quarts des notes A sont allées à des étudiants qui écrivaient sans aide, et aucun rédacteur indépendant n'est descendu sous B. Les différences suivaient la spécificité de l'invite et la maîtrise du domaine par l'étudiant, non le modèle : 70 % utilisaient la version gratuite de ChatGPT, 15 % une offre payante et 15 % Gemini.

**L'adoption a dépassé la confiance.** [[adoption-genai-engineering-education-2025|Ovi, Fierro et Smith (2025)]] ont interrogé deux fois l'ensemble des étudiants de la Colorado School of Mines, 601 étudiants en mai 2023 et 862 en septembre 2024. Le non-usage est passé de 30,8 % à 17,9 %, et 45,1 % étaient des utilisateurs hebdomadaires ou quotidiens à la seconde vague. Les usages dominants étaient interprétatifs plutôt que génératifs : expliquer un sujet à 62,3 %, remplacer une recherche à 55,7 %, déboguer à 48,4 %, contre rédiger du code à 26,5 % et produire un premier brouillon à 20 %. Le soutien à l'intégration de l'IA dans le curriculum atteignait 91,9 % tandis que 73 % citaient la désinformation comme une préoccupation.

**Un cours magistral a changé la manière dont les étudiants utilisaient l'outil, non le fait de l'utiliser.** [[student-adoption-genai-technical-communication-2025|Lai et Karrobi (2025)]] ont suivi 88 étudiants d'un cours de mesures en laboratoire à l'université de Boston, avec une enquête avant et après le cours, de part et d'autre d'un cours magistral et d'un atelier sur l'[[prompt-engineering|ingénierie des invites]]. Un cinquième n'avait jamais essayé l'outil auparavant. À la fin, près de 40 % ne déclaraient aucun usage pour l'écriture tandis que l'usage fréquent augmentait aussi, si bien que la distribution s'est polarisée. Les usages qui ont survécu étaient superficiels — l'édition, 28 mentions, et le remue-méninges, 27 — tandis que l'usage comme moteur de recherche s'effondrait de 15 à 3.

**C'est le devoir, et non la politique, qui a décidé de ce qui pouvait être délégué.** [[ai-resilient-communication-udl-2026|Cavanaugh (2026)]] a construit un cours de communication technique et professionnelle autour de trois étapes : un brouillon humain avant toute exposition à l'IA, un brouillon d'IA non édité de la même tâche, puis une comparaison structurée. Pour un communiqué de presse externe, 20 % préféraient la version de l'IA, 48 % la leur et 32 % un hybride. Pour une note de service interne destinée à la propre équipe de l'étudiant, personne ne préférait la version de l'IA, 68 % préféraient la leur et 32 % l'hybride. Le même outil, le même cours, et un verdict différent dès que le public devenait relationnel.

**Les praticiens tracent la frontière de l'automatisation au niveau du jugement, non du type de tâche.** [[genai-writing-framework-technical-comm-2025|Getto, Kelley et Vance (2026)]] transforment la question en procédure : inventorier la tâche de documentation, la passer au crible de quatre questions diagnostiques, puis la placer sur une frontière entre le travail routinier qu'un modèle peut assumer et le jugement de spécialiste qu'il ne peut pas. Leurs tableaux de pertinence placent la documentation à quatre sur une échelle de six points, la recherche à cinq et l'enseignement à six, ce qui est un jugement de praticien plutôt qu'une mesure. La valeur du cadre est qu'il rend la frontière explicite avant qu'une invite ne soit écrite, et sa limite est que rien dans l'article ne teste si la frontière tient.

**C'est en entraînant le dialogue, et non le monologue, que se situe le gain mesurable.** [[dialogic-science-communication-llm-2026|Yacobson, Baram-Tsabari et Amir (2026)]] ont construit un cours de communication scientifique autour d'un modèle qui joue un interlocuteur, avec 37 participants s'exerçant à des échanges de questions et de réponses. La performance notée par des experts est passée de 0,20 à 0,30 sur une échelle en trois points ; la relation interpersonnelle a monté de 0,18 à 0,33, la prise de perspective et l'écoute de 0,09 à 0,25, et le contenu de 0,42 à 0,49. L'intégrité et l'humilité n'ont pas bougé, de 0,11 à 0,13. C'est le schéma que prédit un partenaire coopératif : les dimensions qu'un interlocuteur complaisant peut récompenser s'améliorent, et celle qui exige d'être contesté ne bouge pas.

**Adapter un document à un lecteur nommé est ce que le modèle fait bien, et la simplification en est le prix.** [[chatgpt-software-documentation-audience-2025|Bala, Sahling, Haase et Mendling (2025)]] ont réécrit trois ensembles de documentation [[open-source|libre]] avec ChatGPT-4, une fois pour des managers et une fois pour des développeurs, puis ont fait noter les trois versions par 25 praticiens. Le texte adapté aux managers était bien mieux noté auprès des managers — 4,75 contre 2,75 pour l'original d'Amazon sur un item en cinq points — et nettement moins bon pour les lecteurs techniques, ce qui était ce que l'invite demandait. Les versions adaptées aux développeurs étaient notées au niveau de l'original ou au-dessus pour les lecteurs techniques sur deux des trois documents, si bien que l'affirmation de l'article selon laquelle l'adaptation aux développeurs a en partie échoué ne correspond pas à ce que montre son tableau. Les indices de lisibilité ne distinguent pas du tout les deux adaptations, et les questions de l'enquête sur les erreurs factuelles n'ont jamais été rapportées.

## Pourquoi le genre décide de ce que l'outil peut porter

Lues ensemble, ces études situent précisément la compétence du modèle. Il tient les conventions d'un genre et le tissu conjonctif entre les affirmations. Il ne tient pas l'objet dont le document traite. C'est pourquoi un rapport de thermodynamique devient plus propre dans les sections qui décrivent la méthode et plus mauvais dans celle qui cite des sources, et pourquoi l'effet apparaît dans la prose que le barème pèse le plus.

Le barème est le mécanisme. Les [[rubrics|barèmes]] de rapport technique récompensent l'organisation, la clarté, la complétude et la mise en forme — les quatre choses qu'un modèle fournit au meilleur marché. Ils récompensent l'exactitude et l'appui sur les preuves, que le modèle ne peut pas fournir et qui sont plus difficiles à noter à grande échelle. Lorsque les enseignants notent la couche visible, une meilleure prose visible se lit comme un meilleur travail, et la note cesse d'attester l'ingénierie qui la sous-tend. La note de 2,65 obtenue par Manteufel sur les références est ce qui arrive quand un barème atteint effectivement la couche que le modèle ne peut pas toucher.

Le résultat de Cavanaugh ajoute la seconde moitié : la délégabilité est une propriété du critère de réussite, non de l'outil. Un communiqué de presse se juge au regard de conventions qu'un modèle a vues des milliers de fois, si bien qu'un brouillon d'IA y est compétitif. Une note de service destinée à sa propre équipe se juge sur une relation et un jugement situé, si bien que le même brouillon ne l'est pas. Le geste pédagogique qui en découle est d'écrire des critères relationnels ou probatoires, et non simplement formels, puis de vérifier si les étudiants savent dire lequel de leurs critères a survécu à la délégation.

L'incertitude tient à la conception des preuves. Six de ces neuf études sont des cas d'un seul cours ou d'une seule organisation sans groupe témoin, une est une coupe transversale répétée dans un même établissement, une est un cadre sans aucune évaluation, et une est une expérience documentaire notée par 25 praticiens. Aucune ne rapporte une note en aveugle de la qualité des rapports entre conditions. L'affirmation la plus forte que la littérature soutient porte sur l'endroit où tombent les gains et les pertes, non sur leur ampleur.

## Implications pour la pratique

- **Les enseignants de laboratoire.** Pondérer les références, l'incertitude et l'interprétation des données au-dessus de la mise en forme dans le barème du rapport. Ce sont les sections que l'IA ne peut pas remplir, et relever leur poids est ce qui restaure la note comme preuve.
- **Les coordinateurs de cours.** Exiger un brouillon humain avant l'exposition à l'IA, comme le fait Cavanaugh, et recueillir la comparaison. C'est dans la [[reflection|réflexion]] que les étudiants montrent s'ils savent dire quelles décisions étaient les leurs.
- **Les directeurs de programme.** Auditer les genres que votre curriculum envoie vers l'industrie. Les notes de service, les modes d'emploi et les spécifications sont ceux que les employeurs lisent, et ceux pour lesquels les brouillons d'IA sont les moins adéquats.
- **Les centres d'écriture et le personnel de [[feedback|rétroaction]].** Demander l'invite avant le brouillon. La spécificité des invites séparait les utilisateurs solides des faibles dans la classe de Das plus que le choix du modèle.

## Limites des preuves

Aucune étude ici n'a noté la qualité des rapports en aveugle, et aucune n'a suivi les étudiants dans la pratique professionnelle. Les [[self-report-measures|enquêtes d'adoption]] mesurent ce que les étudiants disent faire, non ce que montrent leurs documents. La littérature de communication professionnelle qui porterait le versant rhétorique — la théorie du public, la rédaction technique, la conception des modes d'emploi — est citée dans les revues du domaine mais n'a pas été ingérée ici.

## Idées fausses courantes

**« Si le rapport se lit bien, l'étudiant a appris la matière. »** Les preuves séparent ces deux choses. Une prose propre dans une section qui n'exige aucune preuve est la chose la moins coûteuse qu'un modèle produise.

**« L'IA ne peut pas aider à l'écriture technique parce qu'elle se trompe sur les faits. »** Elle aide substantiellement sur la couche qui ne porte aucun fait, soit l'essentiel du nombre de mots d'un rapport. C'est le problème, non la rassurance.

**« Interdire l'outil restaure les anciennes preuves. »** Les étudiants arrivent en l'ayant utilisé ailleurs. Le geste praticable est de concevoir des critères que l'outil ne peut pas satisfaire et de les tester.

**« La [[ai-detection|détection]] réglera la question. »** Aucune de ces études n'a trouvé de signal fiable au-delà du vocabulaire, et l'une d'elles a constaté que même ce signal exige une base de référence constituée de la parole propre à l'étudiant.
