---
title: "Transfert des apprentissages"
created: "2026-05-07T18:02:28-04:00"
updated: "2026-12-25T23:03:30-05:00"
type: concept
foundations: [cognitive-offloading]
pedagogy: [desirable-difficulties, metacognition, scaffolding, transfer-of-learning]
technology: [intelligent-tutoring]
level: [k 12]
confidence: high
assessment: [feedback-uptake]
connected_faqs: [introduce-and-fade-ai-assistance, check-learning-after-ai-feedback]
translation_of: concepts/transfer-of-learning
source_updated: "2026-12-24T09:19:38-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
contributors: [editor]
ai_assist:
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
connected_concepts: [pedagogical-patterns, metacognition, desirable-difficulties, cognitive-offloading, scaffolding, sociocultural-learning, intelligent-tutoring, k-12, self-regulated-learning, learning-theories, productive-failure, feedback-uptake]
connected_articles: [ai-particle-physics-education-redesign-2026, ai-speaking-practice-communicative-readiness-2026, aifred-desk-robotic-ai-guidance-2026, awosiji-residual-competence-transfer-ai-mediated-learning-2026, chen-communicative-readiness-llm-language-teaching-2026, cognitive-offloading-speedup-illusion, cognitive-washout-ai-skill-decay-2026, educational-llm-alignment, error-based-instruction-challenge-ai-stem-2026, huang-structured-genai-l2-writing-transfer-2026, layer-sensitive-cognitive-offloading-writing-2026, learnity-graphs-lifelong-learning-framework-2026, lu-ai-mediated-feedback-feedbackwriter-rct-2026, puech-pedagogical-steering-llm-productive-failure-2025, rachatasumrit-example-problem-ratio-2026, sheeba-sisly-affective-preparation-l2-writing-2026, shi-genai-experiential-learning-management-education-2026, stanford-evidence-base-ai-k12-2026, vibe-compiler-metacognition-genai-agency-2026, wan-ai-radiology-education-meta-analysis-2026, yan-agentivism-learning-theory-ai-2026, young-people-learning-generative-ai-rapid-review-2026]
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **Transfert des apprentissages** — la mesure dans laquelle des connaissances ou des compétences acquises dans un contexte (par exemple, la pratique avec un outil d'IA) persistent et s'appliquent dans un contexte différent (par exemple, une performance indépendante sans l'outil). Dans l'[[ai-education|IA en éducation]], le transfert est la question ouverte centrale : les gains de performance que les étudiants montrent *avec* les outils d'IA se traduisent-ils en apprentissages durables qu'ils peuvent démontrer *sans* eux.

## Questions à examiner

- Voici un schéma frappant : les étudiants montrent souvent des gains immédiats sur des tâches assistées par IA, mais ces gains peuvent s'évanouir — voire s'inverser — lorsque l'IA est retirée. Avant de lire les explications, pourquoi, selon vous, un outil qui aide clairement sur le moment pourrait-il finalement laisser les étudiants plus mal lotis sans lui ?
- Rappelez-vous quelque chose que vous avez appris à faire avec un tuteur, une calculatrice ou un assistant, puis que vous avez dû faire seul. La compétence s'est-elle transférée, ou vous sentiez-vous dépendant de l'aide ? Qu'est-ce qui différenciait les expériences qui se transféraient bien de celles qui ne se transféraient pas ?
- Une intuition courante veut que « la pratique est la pratique » — que faire une tâche avec de l'aide développe la même compétence que la faire seul. En quoi cette intuition peut-elle induire en erreur, surtout lorsque l'aide est une IA qui accomplit le raisonnement à votre place au lieu de vous y guider ?
- La distinction est entre les « effets avec » une technologie et les « effets de » celle-ci — mieux performer en utilisant l'outil, par opposition à devenir plus capable sans lui. Si vous êtes enseignant, concepteur ou étudiant, lequel de ces deux est votre véritable objectif, et comment sauriez-vous que vous l'avez atteint ?
- Les données suggèrent que la quantité de travail cognitif que vous déléguez importe : délester les tâches de surface comme la grammaire nuit moins au transfert que délester le raisonnement profond et la structure. Pensez à la dernière fois que vous avez utilisé l'IA sur un devoir. Quelle « couche » avez-vous déléguée, et que prédit votre choix sur ce que vous retiendriez ?
- Plusieurs conditions pourraient favoriser un transfert positif — des [[pedagogy|garde-fous pédagogiques]] ([[guardrails|garde-fous]]), un soutien qui s'estompe, une calibration à la préparation de l'apprenant. Si vous conceviez (ou étiez l'utilisateur d') un outil d'apprentissage par IA, qu'exigeriez-vous pour que les gains obtenus en l'utilisant deviennent une capacité durable sans lui ?

## Introduction

Le transfert des apprentissages est une préoccupation fondamentale en éducation [[research-methods-aied|recherche]], et les outils d'IA l'ont rendue urgente. Le schéma empirique déterminant documenté à travers les études sur l'IA en éducation est un **paradoxe du transfert** : les étudiants qui utilisent l'IA montrent typiquement des gains immédiats et mesurables sur les tâches où l'IA est disponible, mais ces gains échouent souvent à persister — voire s'inversent — lorsque l'IA est retirée et que les étudiants doivent démontrer leur compréhension de manière indépendante. Ce schéma met en cause le [[cognitive-offloading|sur-appui]], la théorie de la charge cognitive et la [[metacognition|la métacognition]] comme mécanismes à l'œuvre, et il se rattache directement aux débats sur la conception de l'[[intelligent-tutoring|tutorat par IA]].

L'état de préparation n'est pas le transfert : la pratique orale assistée par IA a été associée à une [[anxiety-and-stress|anxiété]] à l'oral plus faible et à une plus grande volonté de communiquer avec des humains, mais aucune des deux études n'a observé de prise de parole humaine réelle, laissant la voie qui mène de la répétition avec l'IA à la capacité communicative humaine à l'état de proposition pédagogique non testée ([[ai-speaking-practice-communicative-readiness-2026|Wang & Li (2026)]]).

### Le paradoxe du transfert

Les étudiants qui utilisent l'IA montrent typiquement des **gains immédiats et mesurables** sur les tâches où l'IA est disponible. Pourtant, lorsque l'IA est retirée :

- Les effets deviennent **mitigés ou négatifs**
- Les gains **ne se transfèrent souvent pas** à des contextes non évalués
- Les étudiants peuvent devenir **dépendants de l'outil** au détriment du raisonnement indépendant

Le corpus de données probantes, synthétisé dans la revue [[stanford-evidence-base-ai-k12-2026|Stanford Evidence Base on AI in K-12]], est cohérent d'un domaine à l'autre :

| Étude | Contexte | Effet immédiat | Effet de transfert | Mécanisme |
|---|---|---|---|---|
| Bastani et al. (2025) | [[secondary-education|Mathématiques au lycée]] | Notes de pratique plus élevées | **~17% moins bien** aux examens finaux à livre fermé | Le chatbot généraliste faisait le travail |
| Chen et al. (2025) | Devoirs de [[cs-education|programmation]] | Scores de devoirs plus élevés | **Aucune amélioration** aux examens sans assistance | Le tuteur [[llm|grands modèles de langue]] résolvait les problèmes à la place des étudiants |
| Lehmann et al. (2025) | Programmation | Davantage de sujets couverts | **Compréhension dégradée** ; écarts creusés | IA générale pour des apprenants à faibles connaissances préalables |
| Stadler et al. (2024) | Recherche académique | Accomplissement plus rapide des tâches | **Raisonnement de moindre qualité** que la recherche | Engagement cognitif [[student-engagement|réduit]] |
| Kosmyna et al. (2025) | Rédaction de dissertation | Qualité de dissertation plus élevée | **83% n'ont pas pu se rappeler** leurs propres citations | Auteur externalisé |

Les cinq études montrent un schéma de **transfert négatif ou nul** lorsque l'intervention est une IA généraliste.

### Mécanismes qui minent le transfert

**Déplacement métacognitif.** Le fait que l'IA accomplisse le raisonnement réduit les occasions pour les étudiants de surveiller leur propre compréhension et de choisir des stratégies. Les étudiants qui avaient utilisé l'IA étaient moins capables d'expliquer leurs réponses lorsqu'on les interrogeait. Cela rejoint la recherche sur la [[metacognition|la métacognition]] en matière d'auto-surveillance et les [[vibe-compiler-metacognition-genai-agency-2026|données montrant que les cours structurés augmentent la compétence métacognitive, contrairement aux assistants LLM bruts]].

**Suppression de la charge germane.** L'IA généraliste réduit non seulement la charge cognitive extrinsèque (distrayante), mais aussi la charge *germane* — l'effort mental productif qui encode une connaissance durable. Une pratique plus facile procure un meilleur ressenti mais laisse des traces plus faibles. Voir la [[cognitive-load-theory|théorie de la charge cognitive]] et la distinction entre le [[stanford-evidence-base-ai-k12-2026|tutorat spécifique et l'IA généraliste]].

**Sur-appui / effet d'expertise inversé.** Des novices à qui l'on donne des réponses ne construisent pas de schémas. L'IA généraliste fournit des réponses ; le tutorat efficace fournit des guidances structurées. Lorsque des novices reçoivent des raccourcis de niveau expert, l'apprentissage est perturbé — le principe des [[desirable-difficulties|les difficultés souhaitables]] à l'envers.

**Performance dépendante de l'outil.** Les étudiants peuvent optimiser pour les affordances spécifiques de l'outil d'IA ([[prompt-engineering|l'ingénierie des invites]], la dépendance à la structure de code générée) plutôt que de bâtir une généralisation disciplinaire — une forme de [[cognitive-offloading-speedup-illusion|délestage cognitif]] qui semble productive mais qui déplace l'apprentissage durable.

**Découplage social.** Un partenaire LLM peut soutenir un sujet, poser des relances et simuler un rôle sans porter de finalités, de relations ou de responsabilité au-delà du tour suivant, de sorte que [[chen-communicative-readiness-llm-language-teaching-2026|Chen et Faya-Ornia (2026)]] qualifient la conversation avec l'IA de semi-authentique et traitent le contexte social comme une dimension du transfert distincte de la modalité, du cadre et du temps. Une tâche appariée sur le contenu reste donc à une longue distance de transfert d'une personne.

Une classe protégée peut aussi inculquer une mauvaise habitude : [[shi-genai-experiential-learning-management-education-2026|Shi, Dai & Zhang (2026)]] avertissent que les [[simulation|simulations]] dont les règles sont fixées à l'avance filtrent l'incertitude et renforcent le respect des règles, de sorte que les habitudes de décision qui s'y forment peuvent devenir un handicap cognitif lorsque les étudiants rencontrent des intérêts concurrents et une information incomplète dans des contextes réels.
**Délestage sensible à la couche et transfert.** [[layer-sensitive-cognitive-offloading-writing-2026|Chen (2026)]] teste directement la distinction « effets avec / effets de la technologie » de Salomon, Perkins & Globerson dans la rédaction assistée par [[generative-ai|IA générative]] : une quasi-expérience de huit semaines a montré que la collaboration ouverte avec l'IA maximisait la performance de rédaction assistée, mais produisait les *plus faibles* résultats de transfert proche indépendant, sans IA, tandis qu'un soutien borné accompagné de réflexion préservait la compétence indépendante. Les couches de délestage plus profondes (raisonnement, structure) prédisaient un transfert moins bon que les couches de surface (grammaire). C'est la preuve directe, en classe, que les gains de performance obtenus *avec* le soutien de l'IA ne se transfèrent pas à la performance indépendante obtenue *sans* ce soutien — et que la profondeur de la délégation, et pas seulement le fait d'utiliser l'IA, façonne le transfert.

**Une seconde quasi-expérience reproduit le schéma en écriture en langue seconde.** [[huang-structured-genai-l2-writing-transfer-2026|Huang (2026)]] a constaté que 373 étudiants universitaires ayant suivi un dispositif d'écriture en quatre étapes avec l'IA surpassaient les utilisateurs d'IA non structurés sur une dissertation argumentative différée et sans IA, tandis que l'accès non structuré ne produisait aucun avantage différé.

Un exemple complémentaire, bien que confondu, vient de la [[physics-education|physique]] : la refonte par l'université de la Ruhr à Bochum d'un cours d'introduction à la physique nucléaire et des particules ([[ai-particle-physics-education-redesign-2026|Mikhasenko et al., 2026]]) a permis à des étudiants de mener à bien, avec l'aide de l'IA, des problèmes de recherche collaboratifs et riches en ressources, mais ces mêmes étudiants obtenaient en moyenne 20,6/80 à un examen écrit conventionnel sans aide, plusieurs tentatives sérieuses n'ayant pas pu mener à bien des calculs standard. Les auteurs y lisent la preuve que la performance assistée ne se transfère pas automatiquement à la performance non sollicitée, et leur remède est un choix délibéré de conception : faire de l'examen écrit le seul déterminant de la note, publier à l'avance les problèmes de tutorat pour que le temps de cours devienne une discussion préparée, et ajouter une préparation préalable, des [[worked-examples|exemples résolus]] et de la consolidation autour du travail exploratoire où l'IA est permise.

Son image inversée est la [[deskilling|déqualification]], où une capacité ne se forme jamais ou s'efface faute d'usage.

## Conditions favorisant un transfert positif

Les données limitées suggèrent que le transfert est possible lorsque :

- **Des garde-fous pédagogiques sont présents** — indices étape par étape, ciblage des [[misconceptions|idées fausses]], [[socratic-method|questionnement socratique]] (variante tutorat de Bastani et al., 2025)
- **Les stratégies traditionnelles sont préservées** — la prise de notes associée à l'usage de l'IA a amélioré la rétention (Kreijkes et al., 2026)
- **L'IA est utilisée pour la pratique [[formative-assessment|formatif]], et non [[summative-assessment|sommative]]** — de l'étayage pendant l'apprentissage, pas pendant l'évaluation
- **Le format de pratique correspond à la connaissance transférée.** [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit, Koedinger & Carvalho (2025)]] constatent que les gains de la pratique par récupération échouent fréquemment à se transférer à des problèmes non familiers — ils renforcent la mémoire d'une procédure sans permettre son emploi dans de nouveaux contextes — et qu'une généralisation durable à des applications nouvelles exige d'associer la pratique à des exemples résolus qui soutiennent l'induction de la compétence. Le ratio optimal exemples–problèmes dépend donc de savoir si le contenu est un fait littéral ou une compétence généralisable.
- **L'expertise de l'apprenant est calibrée** — l'outil adapte le soutien à la préparation, au lieu de fournir par défaut une assistance complète

- **Le transfert comme critère qui sépare l'apprentissage de l'assistance.** [[yan-agentivism-learning-theory-ai-2026|Yan et Gašević (2026)]] bâtissent leur théorie de l'apprentissage humain-IA autour du transfert sous soutien réduit : la performance assistée ne compte comme apprentissage que si la capacité persiste une fois le soutien retiré, ce qui fait du transfert le test plutôt qu'un résultat parmi d'autres. Leur proposition est directionnelle : exiger la vérification des sources ou une justification pendant le travail assisté par IA devrait améliorer la performance différée, tandis qu'une délégation répétée à faible friction, sans reconstruction, devrait affaiblir la calibration par les apprenants de leur propre compétence.

- **Le guidage est colocalisé avec le travail.** En contraste avec le schéma de transfert négatif du tableau ci-dessus, une comparaison portant sur 36 participants a montré que les [[learners|apprenants]] assistés par un [[educational-robotics|robot de bureau]] maintenaient leur score à 7,0/10 une fois l'aide retirée, tandis que les apprenants assistés par ChatGPT chutaient à 4,4/10, soit un score de transfert à court terme supérieur de 60% ([[aifred-desk-robotic-ai-guidance-2026|Orlando et al. (2026)]]). Le résultat porte sur un transfert à court terme mesuré environ 35 minutes après la tâche, sans test de rétention différée, auprès de 36 participants sur un seul campus.

Cela rejoint la recherche sur l'[[intelligent-tutoring|tutorat par IA]] montrant que les outils spécifiques au tutorat, dotés de garde-fous pédagogiques, surpassent les [[conversational-ai|agents conversationnels]] généralistes, ainsi que les principes de [[scaffolding|étayage]] concernant l'estompage du soutien à mesure que la compétence grandit.

### Questions sans réponse

1. **Échelle de temps :** le transfert s'améliore-t-il au fil de semaines ou de mois d'utilisation, ou la dépendance s'aggrave-t-elle ?
2. **Différences entre domaines :** le transfert est-il meilleur dans les domaines bien structurés (mathématiques) que dans les domaines mal structurés (rédaction) ?
3. **Différences individuelles :** les étudiants à [[prior-knowledge|connaissances préalables]] élevées souffrent-ils moins d'une perte de transfert que les novices ?
4. **Remédiation des compétences :** des séances de pratique explicitement « sans IA » peuvent-elles inverser la dépendance à l'outil ?

La question de l'échelle de temps dispose désormais d'une formalisation. [[cognitive-washout-ai-skill-decay-2026|Yajee (2026)]] nomme *lessivage cognitif* l'intervalle qui suit le retrait de l'outil et lui donne quatre issues candidates : rebond élastique, plateau partiel, étayage latent et sur-récupération. La réversibilité, soutient l'article, est ce qui détermine la gravité, et il propose un protocole préenregistrable à trois bras sur vingt-deux semaines pour la mesurer. Les études ci-dessus ont testé le transfert quelques heures après la fin de l'assistance, de sorte que les semaines suivantes constituent la part de la première question ouverte qui reste véritablement non mesurée.

Le vide ne se limite pas non plus aux études mentionnées plus haut. Une revue de 41 études ESL/EFL sur la [[writing-education|rédaction académique]] assistée par IA générative n'en a trouvé qu'une, celle de Tekir, qui recoure à un post-test différé pour vérifier si les gains réflexifs persistaient, et aucune qui démontre que ces gains survivent au retrait de l'outil. Aucune autre étude incluse ne revient vers les mêmes scripteurs une fois le modèle retiré ; dans ce domaine, l'intervalle qui suit le retrait n'est donc pas faiblement mesuré, mais non mesuré ([[indongo-ithindi-srl-genai-academic-writing-review-2026|Indongo et Ithindi, 2026]]).

Une quasi-expérience d'écriture en L2 auprès de 60 étudiants revient bien aux mêmes rédacteurs après le retrait : une classe ayant reçu deux semaines de préparation affective avant l'accès à ChatGPT et Grammarly conservait environ 94 % de son score d'écriture au post-test quatre semaines après le retrait des outils ([[sheeba-sisly-affective-preparation-l2-writing-2026|Sheeba Sisly et coll., 2026]]). Le plan regroupait la préparation affective et l'accès aux outils et assignait des classes intactes, de sorte que le niveau retenu décrit un ensemble plutôt que la contribution de l'IA seule.

**Retirer l'outil change les conditions plutôt que la tâche, si bien qu'un retest sur la même tâche mesure l'indépendance et non le transfert.** [[awosiji-residual-competence-transfer-ai-mediated-learning-2026|Awosiji (2026)]] propose de noter l'apprentissage médié par l'IA par la compétence résiduelle : la performance indépendante une fois l'IA retirée, rapportée à une base de référence et exprimée à l'un de quatre niveaux. Seuls les deux extrêmes, le transfert proche et le transfert lointain, sont du transfert au sens strict, tandis que les deux premiers testent le retrait et le délai. Cette même comptabilité rend la dépendance mesurable, puisque deux apprenants peuvent montrer la même chute de l'assisté à l'indépendant alors que l'un a gagné bien davantage sur la mesure non assistée. C'est un article théorique sans données, et son apport est la tenue des comptes plutôt que la preuve qu'un programme produit une compétence résiduelle.

Le transfert entre langues est la forme la plus ténue du corpus. Dans une étude [[english-education|EAP]] de quinze semaines menée en Arabie saoudite, l'affirmation selon laquelle des stratégies argumentatives se reportaient en arabe reposait sur 18 segments [[self-report-measures|auto-déclarés]] sur 330 [[reflection|réflexions]] codées, et aucune tâche d'argumentation n'a été menée dans la langue première pour le vérifier ; les mêmes journaux qui fournissaient les données fournissaient aussi la consigne de réflexion. Le transfert auto-déclaré est un énoncé sur ce que les apprenants croient avoir fait, et il ne permet pas de distinguer une généralisation d'un étudiant qui apprend ce que doit contenir une réflexion ([[ahmed-ai-supported-argumentation-saudi-english-2026|Ahmed et al., 2026]]).

**Une aide qui élève le score peut ne pas survivre à son propre retrait.** [[wan-ai-radiology-education-meta-analysis-2026|Wan et al. (2026)]] ont regroupé 23 essais randomisés sur un enseignement radiologique soutenu par l'IA et constaté un gain important sur la performance aux tests à court terme (g = 0.96, IC à 95 % 0.75–1.16), mais seuls quatre essais portant sur 252 apprenants évaluaient l'interprétation sans l'outil, et ceux-ci étaient trop hétérogènes pour être regroupés (I² = 89.5 % ; intervalle de prédiction −0.60 à 3.07). Les auteurs nomment la rétention et le transfert non assisté comme le résultat que le domaine n'a pas mesuré.

### Connexions avec les concepts liés

Le transfert des apprentissages est lié à la [[metacognition|la métacognition]] (auto-surveillance de la compréhension), à la théorie de la charge cognitive (charge germane vs extrinsèque), aux [[desirable-difficulties|difficultés souhaitables]] (lutte productive), à l'[[scaffolding|étayage]] (soutien qui s'estompe), au [[cognitive-offloading|sur-appui]] (dépendance à l'outil) et à l'[[sociocultural-learning|apprentissage socioculturel]] (l'IA généraliste opère en dehors de la ZPD en accomplissant le travail à la place des étudiants). Il est le pont entre la performance assistée et l'apprentissage authentique — la distinction entre le [[stanford-evidence-base-ai-k12-2026|Walker (2026)]] et la question centrale de l'efficacité de l'[[intelligent-tutoring|tutorat par IA]].

**Le second test sans IA vient d'une étude en classe, et non d'une revue.** [[error-based-instruction-challenge-ai-stem-2026|Agastine et Badhri Narayanaa (2026)]] ont mesuré le transfert différé avec l'IA retirée dans 12 classes de physique préconstituées : 459 des 480 étudiants ont passé le test sans IA, et la condition de critique d'erreurs conservait un avantage au niveau de la classe qui tenait lorsqu'une classe unique était exclue. Le plan n'est pas randomisé, si bien que l'estimation repose sur l'ajustement sur la base de départ et sur une modélisation au niveau de la classe, mais c'est l'une des rares tentatives de tester si le travail de critique d'erreurs se transporte au-delà de l'outil.

## Changer l'exemple et retirer l'indice séparément

Une révision solide montre [[feedback-uptake|comment un apprenant a utilisé le conseil]] dans les conditions d'origine. Dans un essai en économie, [[lu-ai-mediated-feedback-feedbackwriter-rct-2026|Lu et collègues (2026)]] ont trouvé un avantage des commentaires d'enseignant assistés par l'IA sur les révisions qui n'apparaissait pas au post-test.

Si un étudiant peine sur un [[check-learning-after-ai-feedback|nouveau problème]], rétablissez uniquement l'indice. La réussite peut indiquer une difficulté à reconnaître quand le principe s'applique. Si l'indice aide peu, revenez à un problème familier sans aide. Un étudiant qui peine aussi là a peut-être besoin de plus de pratique du principe lui-même.

## Implications pour la pratique

Les enseignants peuvent faire d'une tâche sans aide une composante notée du cours plutôt qu'une pensée de dernière minute. Le cours de physique qui a fait de l'examen écrit le seul déterminant de la note constitue le geste de conception, car le travail assisté ne s'était pas reporté au calcul non sollicité.

Les concepteurs d'évaluation peuvent conserver une version sans outil de chaque tâche clé et la noter séparément, car un retest après retrait mesure l'indépendance plutôt que le transfert. Le transfert proche et lointain, le délai et le simple retrait sont des affirmations distinctes sur ce qu'un étudiant a retenu.

Les concepteurs pédagogiques peuvent borner ce que l'outil a le droit de faire à l'intérieur d'une séquence de pratique. Laissez les apprenants demander des vérifications grammaticales et des indices pendant que l'outil reste hors du raisonnement et de la structure, car la profondeur de la délégation suivait une indépendance plus faible dans l'étude sur la rédaction.

Les formateurs d'enseignants peuvent faire de l'auto-surveillance de l'étudiant un objet explicite d'enseignement, car le déplacement métacognitif est un mécanisme nommé derrière l'estompage. Demander aux étudiants de reconstruire une réponse avant de consulter un outil exerce la surveillance que le travail assisté retire.

Les chercheurs peuvent concevoir un post-test différé et un intervalle de retrait plutôt que s'arrêter à un score pris pendant que l'outil est présent. Dans la revue sur la rédaction, aucune étude incluse ne revenait vers les mêmes scripteurs après le retrait du modèle.

## Idées fausses courantes

**« Des gains sur des tâches assistées par l'IA démontrent un apprentissage transférable. »** C'est le schéma inverse que les données probantes révèlent : **les cinq études** de la synthèse présentée ici rapportent un transfert **négatif ou nul** lorsque l'IA généraliste constitue l'intervention — des lycéens de [[math-education|mathématiques]] ayant de meilleures notes de pratique obtenant **environ 17 % de moins** aux examens sans documents, et une étude de rédaction où **83 %** des étudiants ne parvenaient pas à se rappeler leurs propres citations. La performance assistée immédiate est la mesure la moins transférable dont on dispose.

**« Si un étudiant peut le faire avec l'IA, il sait le faire. »** C'est la définition de l'échec, non son absence. Le transfert exige que la capacité survive au retrait du soutien, et les études qui testent ce retrait constatent que la capacité se trouvait dans l'outil. Un apprenant capable de produire un artefact pendant que le raisonnement s'accomplit ailleurs a été formé à une autre compétence : opérer l'outil.

**« Le transfert vient de modèles plus capables. »** Le transfert vient des conditions qui le produisent — la généralité de la pratique, la variabilité des contextes et la mesure dans laquelle l'apprenant a lui-même généré le raisonnement. La capacité du modèle relève le plafond de la performance assistée et ne fait rien de particulier pour ce qui subsiste lorsque le modèle disparaît.

**« Le guidage soutient toujours le transfert, donc plus de guidage vaut mieux. »** Un guidage qui accomplit le raisonnement se substitue au processus dont dépend le transfert. La distinction est entre une aide qui maintient l'apprenant producteur de l'étape suivante et une aide qui la produit à sa place — seule la première se situe du côté du transfert de cette ligne.
