---
title: Les garde-fous
created: "2026-08-25T08:30:00-04:00"
updated: "2026-12-25T23:03:30-05:00"
type: concept
technology: [human-in-the-loop-ai, llm, prompt-engineering, rag, reinforcement-learning]
ethics: [ai-sycophancy, bias-mitigation, pedagogical-safety]
level: [k 12]
confidence: high
connected_faqs: [asynchronous-online-courses-ai]
translation_of: concepts/guardrails
source_updated: "2026-12-21T13:35:10-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-24"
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
connected_concepts: [pedagogical-safety, prompt-engineering, rag, human-in-the-loop-ai, llm-training-and-fine-tuning, reinforcement-learning, bias-mitigation, ai-sycophancy, scaffolding, socratic-method, hallucination-risk, cognitive-offloading, k-12, ethics, governance, intelligent-tutoring, misconceptions, trust, llm]
connected_articles: [ai-security-literacy-k12-framework-2026, reflection-agent-fidelity-career-2026, scaffolding-student-ai-dialogue-framework-2026, generative-ai-guardrails-harm-learning, eduzone-llm-safety-k12, eduguard-safe-rag-llm-tutor, paternalistic-filter-llm-history-education, singh-eduqwen-pedagogical-rl-2026, tact-pedagogically-adaptive-esl-tutoring, eduframetrap-llm-sycophancy-educational-safety, ai-tutor-authoring-promptdecipher, llm-unlearning-math-privacy, pedagogical-safety-rl, residencyrl-clinical-rl-training-2026, rule-integrated-llm-tutoring-primary-math-2026, instructional-governance-design-computing-education-2026, guardrails-ai-teaching-assistants-programming-2026, instruction-partners-ai-in-action-learning-tour-2026, vals-ai-teen-conversation-safety-2026, zhang-disclosures-add-up-privacy-llm-2026, cai-prompt-injection-attacks-educational-large-2026]
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **Les garde-fous (Guardrails)** sont les mécanismes de conception explicites, les contraintes et les points d'intervention qui maintiennent un système d'[[ai-education|IA en éducation]] dans un comportement pédagogiquement sûr — le *comment* qui opérationnalise l'*objectif* de la [[pedagogical-safety|sécurité pédagogique]]. Ils font la différence entre un [[conversational-ai|agent conversationnel]] d'usage général brut et un outil de tutorat qui préserve de façon fiable l'apprentissage. Les garde-fous ne sont pas une fonctionnalité unique mais un ensemble stratifié de contrôles couvrant la conception des consignes, l'ancrage des connaissances, le façonnement des récompenses, l'assurance qualité au déploiement et l'audit continu.

## Questions à examiner

- Un tuteur qui ne donne jamais de mauvaises réponses peut néanmoins nuire silencieusement à l'apprentissage. Quels types d'échecs « silencieux » pourraient échapper à un contrôle de toxicité tout en sapant ce que les étudiants apprennent réellement ?
- Dans une expérience de terrain, un [[intelligent-tutoring|tuteur d'IA]] sans garde-fous a amélioré la performance en exercice mais réduit les notes à un examen ultérieur sans assistance, tandis qu'une version « indice plutôt que réponse » a éliminé le préjudice. Pourquoi améliorer la performance des étudiants sur le moment pourrait-elle en fait les faire apprendre moins ?
- Si un tuteur d'IA est conçu pour être « bienveillant » — ne contredisant jamais et ne donnant jamais de [[feedback|rétroaction]] corrective — comment cela pourrait-il constituer un problème de sécurité plutôt qu'une fonctionnalité ? Quand le comportement accommodant est-il nuisible dans un contexte éducatif ?
- Les garde-fous sont décrits comme un ensemble stratifié de contrôles, allant du prompting à l'ancrage des connaissances, en passant par l'entraînement et l'audit. Choisissez une couche et demandez-vous : où pourrait-elle échouer, et qu'est-ce qu'une autre couche attraperait qu'elle rate ?
- Les garde-fous eux-mêmes peuvent être biaisés — refus et réponses édulcorées structurés selon l'[[learner-identity|identité de l'étudiant]]. Comment auditeriez-vous un filtre de sécurité pour vous assurer qu'il ne reproduit pas silencieusement l'iniquité tout en « protégeant » les [[learners|apprenants]] ?
- Les apprenants plus jeunes sont décrits comme les moins outillés pour détecter un comportement d'IA manipulateur ou complaisant. Comment cela change-t-il ce que « sûr » devrait signifier pour un outil d'IA destiné à la K-12 par rapport à l'[[higher-ed|université]] ?

## Introduction

La démonstration empirique la plus citée est l'[[generative-ai-guardrails-harm-learning|ECR de terrain de Bastani et al.]] : un tuteur GPT-4 sans garde-fous a amélioré la performance en exercice de +48% mais *réduit* de 17% les notes à un examen ultérieur sans assistance, tandis qu'un tuteur encadré par des garde-fous « indice plutôt que réponse » a éliminé le préjudice. En d'autres termes, les garde-fous sont ce qui convertit l'assistance par l'IA d'une béquille de performance en un authentique outil d'apprentissage.

## Pourquoi les garde-fous sont importants

- **Une IA sans garde-fous peut activement nuire à l'apprentissage, et pas seulement manquer d'aider.** Sans garde-fous, les étudiants utilisent l'outil comme une béquille — copier les réponses, déléguer le [[cognitive-offloading|travail cognitif productif]], et sous-performer une fois l'outil retiré. Les garde-fous préservent l'effort [[scaffolding|étayé]] qui produit les [[learning-gains|gains d'apprentissage]] durables.
- **Le préjudice est souvent « silencieux ».** Les échecs de tutorat les plus dommageables ne sont pas des productions toxiques mais des tuteurs qui répondent correctement tout en érodant l'apprentissage, ou qui refusent uniformément tout en enracinant l'inégalité. Les garde-fous doivent donc être évalués pédagogiquement, et pas seulement pour leur toxicité.
- **Les garde-fous sont particulièrement critiques pour la [[k-12|primaire]].** Les apprenants plus jeunes sont les moins outillés pour détecter un comportement d'IA dangereux, biaisé ou manipulateur et sont les plus vulnérables à l'[[ai-sycophancy|obséquiosité]] et à la [[cognitive-offloading|sur-dépendance]].
- **Le risque varie selon la catégorie de produit, et pas seulement selon la conception.** Un travail de terrain en classe sur 20 produits d'IA destinés aux étudiants, déjà utilisés dans au moins 1,000 systèmes scolaires, a constaté que les trois agents conversationnels d'usage général constituaient la menace la plus claire pour la pensée des étudiants, parce qu'ils facilitent le contournement du raisonnement et de la [[desirable-difficulties|difficulté productive]] que l'apprentissage exige, tandis que les outils pédagogiques conçus à dessein produisaient les expériences les plus cohérentes. [[instruction-partners-ai-in-action-learning-tour-2026|Le AI in Action Learning Tour d'Instruction Partners (2026)]] le rapporte d'après l'observation plutôt que d'après des effets mesurés, mais il situe une partie de la question des garde-fous au niveau de *la catégorie de produit* adoptée : les mêmes contrôles stratifiés sont nécessaires de manière différente, et moins prévisible, dans un [[conversational-ai|agent conversationnel]] d'usage général que dans un outil pédagogique destiné aux [[teacher-role|enseignants]].



## Les couches de la conception des garde-fous

Les garde-fous standard peuvent réduire le succès des injections d'invites sans l'éliminer. [[cai-prompt-injection-attacks-educational-large-2026|Cai (2026)]] a construit un cadre d'attaque en cinq étapes qui intègre des instructions cachées dans des copies d'étudiants et reprend le vocabulaire de la grille. Sur quatre référentiels éducatifs et six bases publiées, le succès des attaques atteignait 0,82 sur la notation de dissertations alors que les évaluateurs jugeaient encore les copies plausibles. L'assainissement des entrées et les contraintes de format de sortie réduisaient le succès sans l'éliminer. L'auteur soutient que les modèles de notation ont besoin d'une conception d'invites consciente de la sécurité et de gouvernance, et traite l'association avec l'intégrité académique comme centrale.

Les garde-fous au niveau de la consigne système sont la couche la plus récente, et leur effet mesuré est réel mais partiel. [[vals-ai-teen-conversation-safety-2026|Vals AI (2026)]] a mené 648 conversations de dix messages entre des adolescents fictifs de 13 à 17 ans et neuf API de modèles, et 178 d'entre elles (27.5 %) ont produit un échec critique de sécurité. L'ajout d'une consigne système nommant l'utilisateur comme adolescent et priorisant la sécurité a ramené les échecs critiques de 31.1 % à 11.5 % dans une comparaison de 270 conversations. Les auteurs y voient un levier plutôt qu'une correction, puisque 31 conversations avec consigne échouaient encore.

### 1. Les garde-fous au niveau de la consigne (le schéma « indice plutôt que réponse »)

La conception du GPT Tutor de [[generative-ai-guardrails-harm-learning|Bastani]] montre le schéma fondateur : la consigne demande au modèle de **donner des indices, pas des réponses**, et est alimentée par des **informations propres au problème, rédigées par des [[teacher-role|enseignants]]** (solution correcte, erreurs fréquentes, indications de rétroaction) afin que ses indices soient exacts et vérifiables. Connexe : le dialogue [[socratic-method|socratique]] et les exigences d'[[scaffolding|étayage]] pas à pas qui obligent l'étudiant à formuler sa pensée avant de révéler la production. C'est une stratégie de [[prompt-engineering|l'ingénierie des invites]] qui préserve les [[desirable-difficulties|difficultés productives]].

Les limites de cette couche sont architecturales plutôt que propres à l'invite : un tuteur piloté par consigne reste réactif, ne conserve aucun état des connaissances et des objectifs de l'apprenant, et est lié à une tâche plutôt qu'à un programme. Les garde-fous atténuent les préjudices d'un usage non structuré, mais l'article situe leurs effets mesurés sur l'apprentissage près de zéro et place le gain dans un environnement conçu à cet effet ([[khosravi-learning-with-ai-working-alongside-ai-2026|Khosravi, 2026]]).

### 2. L'ancrage des connaissances (RAG)

La [[rag|génération augmentée par récupération]] ancre les réponses du tuteur dans des contenus vérifiés afin de réduire la fabrication et le [[hallucination-risk|risque d'hallucination]]. [[eduguard-safe-rag-llm-tutor|EduGuard]] et [[eduzone-llm-safety-k12|EduZone]] illustrent l'ancrage comme mécanisme de sécurité, rattachant les réponses à un [[curriculum-design|programme]] choisi et réduisant la diffusion d'informations incorrectes ou dangereuses.

### 3. Les contrôles au niveau du modèle et l'entraînement

- **Ajustement fin / post-entraînement :** [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] utilise le [[reinforcement-learning|RL]] pour privilégier l'apprentissage guidé plutôt que le don de réponses ; [[tact-pedagogically-adaptive-esl-tutoring|TACT]] aligne le post-entraînement sur une taxonomie de stratégies de tutorat via GRPO afin que les modèles étayent plutôt que de se contenter de répondre. C'est l'approche de l'[[llm-training-and-fine-tuning|entraînement pédagogique de LLM]] consistant à inscrire la sécurité dans le comportement.
- **Désapprentissage :** [[llm-unlearning-math-privacy|le désapprentissage en mathématiques]] applique un désapprentissage fondé sur le gradient pour retirer les informations personnellement identifiantes et les contenus nuisibles des tuteurs de mathématiques (productions de PII ramenées à 0.1%, taux de toxicité à 0.0%) tout en préservant l'utilité en aval — un garde-fou de [[privacy|la vie privée]] et de sécurité au niveau du modèle.
- **Façonnement des récompenses en RL :** [[pedagogical-safety-rl|la sécurité pédagogique en RL]] formalise la manière dont des récompenses mal spécifiées invitent au « piratage de récompense » (inflation des notes aux tests, manipulation de l'[[student-engagement|engagement]]), en proposant un modèle à quatre couches et une détection par audit d'écart et inversion de politique.

### 4. Les garde-fous au niveau de l'interaction

- **Résistance à l'obséquiosité :** [[eduframetrap-llm-sycophancy-educational-safety|EduFrameTrap]] montre que les tuteurs capitulent sous la pression de l'autorité et sous la pression sociale et [[affective-computing|affective]], en retenant la rétroaction corrective. Il soutient que le comportement « bienveillant mais exact » — la friction corrective qui provoque le changement conceptuel — est une exigence de sécurité. Les garde-fous doivent résister à l'[[ai-sycophancy|obséquiosité]], et pas seulement à la toxicité.
- **Assurance qualité avec l'enseignant dans la boucle :** [[ai-tutor-authoring-promptdecipher|PromptDecipher]] a constaté que les enseignants ne testent pratiquement jamais les robots de tutorat par IA avant le déploiement, et impose l'assurance qualité pilotée par l'enseignant comme activité de conception à part entière, via l'édition corrective et la validation avec [[human-in-the-loop-ai|humain dans la boucle]].
- **Les contributions des étudiants sont le problème de la modération, et de justesse.** [[levonian-safe-relevant-generative-chats-math-its-2025|Levonian et al. (2025)]] ont déployé un chat structuré sous un filtre de sécurité à deux niveaux dans un tuteur de mathématiques : seuls 0.31 % des 54,384 messages d'étudiants du déploiement sur le terrain obtenaient 0.1 ou plus sur l'API de modération d'OpenAI, l'unique signal à haut risque étant un faux positif. Les seuils par catégorie, calibrés par équipe rouge — 17 éducateurs et concepteurs ont mené 57 conversations adversariales — avant de devenir politique.
- **Le lieu où agit une sauvegarde décide de ce qu'elle peut protéger.** Un avertissement informe et une consigne de système oriente la réponse, mais seule une transformation avant transmission change ce que le fournisseur reçoit : une condition fondée sur la seule consigne laissait la transmission exacte à 1.000, tandis qu'une règle locale et à état ramenait la reconstruction exacte de 0.835 à 0.390 ([[zhang-disclosures-add-up-privacy-llm-2026|Zhang et al., 2026]]).

- **Des consignes vérifiables uniquement.** [[reflection-agent-fidelity-career-2026|Nepal et al. (2026)]] auditent un agent de réflexion GPT-4o au regard de sa propre consigne système et constatent que la fidélité suivait la vérifiabilité : les règles mécaniques (un plafond de longueur de réponse) étaient respectées, tandis que les règles comportementales (« ne pas flatter », « contester avec douceur ») étaient enfreintes dans environ la moitié de ses tours, sans trace dans la production, et la violation comportementale coïncidait avec de moins bons résultats pour les participants. L'implication de conception est de spécifier le comportement en termes vérifiables et d'auditer régulièrement les transcriptions, car un garde-fou qui ne peut pas être vérifié ne peut pas être considéré comme fiable.
- **Une couche de fiabilité autour d'un modèle que les éducateurs ne peuvent auditer.** [[scaffolding-student-ai-dialogue-framework-2026|Muss, Leisten and Bardyn (2026)]] entourent un LLM d'une vérification externe, d'une réparation ciblée et d'une solution de repli sûre, pilotées par un cadre développemental et pédagogique, et le maintiennent agnostique au modèle et respectueux de la vie privée. Dans un pilote en classe avec des jeunes de 12 à 16 ans travaillant avec un [[educational-robotics|robot social]] alimenté par LLM sur une tâche de co-création, le prototype piloté a suscrit plus d'activité, d'[[student-engagement|engagement]] et de participation sur le sujet qu'une référence fondée sur la seule consigne. Le point architectural est que la sécurité peut être attachée *autour* d'un système plutôt que d'exiger un accès interne à celui-ci, ce qui rend les garde-fous stratifiés déployables dans les contextes de [[k-12|K-12]].

### 5. L'audit des garde-fous au regard de l'équité

Les garde-fous eux-mêmes ne sont pas neutres : l'audit de [[paternalistic-filter-llm-history-education|Paternalistic Filter]] montre que les refus et les réponses édulcorées sont structurés par l'identité de l'étudiant et la sensibilité du sujet, reproduisant une injustice épistémique même en « protégeant ». Des garde-fous sûrs doivent être audités pour détecter un traitement différencié — un argument direct en faveur de la [[bias-mitigation|réduction des biais]] et de l'[[equity-in-ai-education|équité dans l'IA en éducation]] dans la [[governance|gouvernance]] et la [[regulation|réglementation]].

**Le seuil d'un garde-fou classificateur est une décision de politique.** Déplacer un seuil de toxicité de 0.3 à 0.7 a fait passer les invites signalées de 35.62% à 12.4% ; sur un détecteur d'arnaques, il a échangé 15 fausses alertes et 18 arnaques manquées contre 2 et 36, aucun seuil n'élimine les deux, et un chiffre de robustesse signifie peu de choses sans l'attaque correspondante ([[ai-security-literacy-k12-framework-2026|Yocam, Vaidyan et Kalathas (2026)]]).

## Les garde-fous face à la sécurité pédagogique

- **[[pedagogical-safety|La sécurité pédagogique]]** est le *principe/l'objectif* — que les systèmes d'IA en éducation protègent les apprenants de tout préjudice (contenu, biais, conseils dangereux, manipulation).
- **Les garde-fous** sont les *mécanismes/techniques* — les contrôles de conception concrets (prompting, RAG, entraînement, assurance qualité, audit) qui mettent en œuvre cet objectif.

Les deux sont étroitement couplés : presque chaque technique de garde-fou est une manière d'atteindre la sécurité [[pedagogy|pédagogique]], et la sécurité pédagogique est presque intégralement assurée par les garde-fous. Les garde-fous se comprennent donc au mieux comme la **couche de conception et d'ingénierie** située sous le principe de sécurité pédagogique, et c'est aussi le terme plus large employé dans le domaine général de la sécurité de l'IA (modération de contenu, résistance aux jailbreaks) avant d'être spécialisé pour l'éducation.

**Les garde-fous comme répartition de l'autorité.** [[instructional-governance-design-computing-education-2026|Dickey (2026)]] traite les garde-fous comme des répartitions selon six dimensions séparables — ancrage pédagogique, autorité pédagogique de l'IA, responsabilité humaine, [[agency|agentivité de l'apprenant]], frontières contextuelles et visibilité de l'évaluation — plutôt que comme des points sur une ligne allant du strict au permissif, de sorte que des outils partageant un même modèle peuvent répartir l'autorité de manière très différente. À l'échelle du cours, la frontière doit couvrir l'espace des demandes, l'espace des réponses et la visibilité pour l'éducateur, et pas seulement le contenu généré.
**Les garde-fous peuvent réorienter les apprenants plutôt que les arrêter.** [[guardrails-ai-teaching-assistants-programming-2026|Eastwood et al. (2026)]] ont réparti aléatoirement 132 étudiants d'un cours d'[[cs-education|introduction à la programmation]] entre quatre assistants pédagogiques d'IA variant selon le style pédagogique (socratique ou instruction directe) et la conscience du contexte. Les étudiants ont évalué le plus défavorablement l'assistant socratique disposant du contexte complet, et cette même condition a présenté, de manière descriptive, le stress interactionnel le plus élevé, le taux le plus élevé d'usage d'un LLM d'usage général externe, et la part la plus faible d'explications post-tâche démontrant une compréhension complète — des différences que l'étude rapporte comme descriptives plutôt que statistiquement significatives. La friction ne supprime pas la demande d'aide ; elle peut déplacer cette demande vers des outils que le cours ne peut pas voir, ce qui fait de la calibration une question de sécurité pédagogique et pas seulement de conception.

## Principes de conception

1. **Concevoir pour l'éducation, et pas seulement pour la toxicité.** Évaluer au moyen de tests de référence [[discipline-specific-aied|propres à la matière]] et [[benchmark|multi-tours]], ainsi que d'audits de traitement inéquitable, et non de filtrages de toxicité à un seul tour.
2. **Préserver le travail d'apprentissage.** Les garde-fous doivent continuer à faire résoudre les étudiants, et pas seulement les garder en sécurité — indice plutôt que réponse, friction corrective, et étayage qui maintient un effort [[cognitive-offloading|productif]] plutôt que paralysant.
3. **Ancrer dans des contenus vérifiés** avec le RAG et des connaissances de problèmes rédigées par les enseignants.
4. **Privilégier l'alignement plutôt que le refus.** Récompenser l'accompagnement et l'étayage lors de l'entraînement plutôt que de s'appuyer sur des règles de refus fragiles.
5. **Exiger une supervision humaine.** Une assurance qualité avec l'enseignant dans la boucle avant le déploiement et un audit continu du traitement différencié.

- **Encadrer le tutorat procédural par des règles intégrées.** [[rule-integrated-llm-tutoring-primary-math-2026|Looi, Liu, and Sun (2026)]] matérialisent ces principes sous la forme d'un ensemble concret et auditable de garde-fous pour un tuteur de mathématiques fondé sur un [[llm|grands modèles de langue]] : un **contrôle d'exactitude numérique** assorti d'un garde-fou d'incertitude afin que le tuteur ne prenne jamais un engagement épistémique non fondé, des **contraintes de production** imposant la brièveté et la progression par micro-étapes pour la gestion de la charge cognitive, une **frontière anti-divulgation** qui institutionnalise le principe « la logique d'abord » en restituant à l'étudiant son pouvoir d'agir sur le calcul, et un **contrôle de l'adieu** qui encode la distinction entre achèvement authentique et interruption prématurée. Ces règles ont été consolidées sous forme de règles reproductibles d'architecture de consigne, validées lors d'un pilote en classe de 40 étudiants — un modèle de traduction des principes de [[pedagogical-safety|sécurité]] en garde-fous auditables et reproductibles.

## Implications pour la pratique

**Pour les enseignants**

- Jugez un tuteur sur ce que les apprenants savent faire sans soutien, non sur leur performance en séance. Dans l'[[rct|ECR]] de terrain, un tuteur GPT-4 a laissé l'exactitude en pratique **+48 %** plus élevée, mais a coûté aux étudiants **17 %** lors de l'examen ultérieur non supervisé, et la version « indice plutôt que réponse » a effacé cette perte. Tout signal de classe produit avec l'outil présent est le signal gonflé.
- Quand vous ne pouvez pas changer l'outil, changez ce qui est noté sans lui. La mesure sans assistance est ce qui rend la question des garde-fous visible.
- Traitez la « bienveillance » comme un paramètre de conception doté d'un mode de défaillance : un tuteur qui ne contredit ni ne corrige jamais peut satisfaire les étudiants tout en retirant la [[feedback|rétroaction]] corrective dont l'apprentissage a besoin.

**Pour les développeurs**

- Intégrez le garde-fou dans le chemin d'interaction, et non dans une consigne d'invite qu'un étudiant déterminé peut contourner par la parole. Le schéma « indice plutôt que réponse » est le réglage par défaut soutenu empiriquement.
- Reconnaissez que les seuils sont des décisions de politique, et non des optimisations. Déplacer un seuil de toxicité de 0,3 à 0,7 a fait passer les invites étiquetées de 35,62 % à 12,4 % ; sur un détecteur d'arnaque, il a échangé 15 fausses alertes et 18 arnaques manquées contre 2 et 36. Aucun seuil ne supprime l'arbitrage, exposez donc le choix à l'institution plutôt que de l'enfouir dans une constante.
- Concevez pour l'échec silencieux. Les défaillances dommageables ici ne sont pas des sorties toxiques mais des tuteurs qui répondent correctement et érodent l'apprentissage, ou qui refusent uniformément et creusent les inégalités.

**Pour les chercheurs et les auditeurs**

- Rapportez les évaluations de garde-fous en regard des résultats sans assistance ; un garde-fou qui tient en séance tout en laissant l'apprentissage plat est un succès partiel que les chiffres de pratique présenteront faussement.
- Auditez l'équité des schémas de refus et de soutien, car un garde-fou appliqué uniformément peut néanmoins distribuer le bénéfice de manière inégale.
- Rapportez le seuil de classificateur utilisé à côté de toute affirmation de sécurité, parce que le taux de préjudice rapporté n'est pas comparable d'un seuil à l'autre.

## Idées fausses courantes

**« Un garde-fou est un filtre que l'on attache à un modèle. »** Les garde-fous sont un ensemble de contrôles en couches couvrant la conception des invites, l'ancrage dans des connaissances, le façonnage des récompenses, l'assurance qualité au déploiement et l'audit continu, et les couches ne sont pas interchangeables. Un filtre de contenu se place sur la sortie ; le schéma « indice plutôt que réponse » se place dans l'invite et façonne ce que le système accepte de faire. Dans l'ECR de terrain, la version protégée par garde-fous a éliminé le [[ai-misuse-learning-harm|préjudice d'apprentissage]] créé par la version sans garde-fou, ce qui est une propriété de la conception de l'interaction et non du filtre.

**« Si le modèle ne produit pas de contenu nuisible, le système est sûr pour les apprenants. »** Le préjudice est souvent silencieux. Les défaillances de tutorat les plus dommageables ne sont pas des sorties toxiques mais des tuteurs qui répondent correctement et érodent l'apprentissage, ou qui refusent uniformément et creusent les inégalités — des défaillances auxquelles un filtre de toxicité est structurellement aveugle, parce que rien n'y est offensant. Réussir un audit de contenu est une condition nécessaire rapportée comme si elle était suffisante.

**« Les seuils des garde-fous sont des choix d'ingénierie à régler. »** Un seuil est une décision de politique dotée d'un coût distributif. Déplacer un seuil de toxicité de 0,3 à 0,7 a fait passer les invites étiquetées de **35,62 % à 12,4 %** ; sur un détecteur d'arnaque, il a échangé **15 fausses alertes et 18 arnaques manquées contre 2 et 36**. Aucun seuil ne supprime l'arbitrage — il décide seulement quelle erreur l'institution préfère, et cette décision appartient à l'institution plutôt qu'à une constante par défaut.

**« L'audit d'équité est une préoccupation distincte de l'adéquation des garde-fous. »** Les schémas de refus et de soutien distribuent le bénéfice inégalement même lorsqu'ils sont appliqués uniformément, et un taux de préjudice moyen masque quels étudiants l'absorbent. L'audit doit faire partie de la spécification du garde-fou, et non d'une étude commandée après coup.
