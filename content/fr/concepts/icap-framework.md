---
title: "Cadre ICAP"
created: "2026-08-14T04:33:38-04:00"
updated: "2026-12-25T23:03:30-05:00"
type: concept
connected_faqs: [designing-ai-into-learning]
foundations: [learning-design]
pedagogy: [active-learning, cognitive-psychology, collaborative-learning, learning-theories]
technology: [educational-nlp, learning-analytics]
confidence: high
connected_concepts: [active-learning, collaborative-learning, student-engagement, learning-analytics, constructivist, learning-design, metacognition, ai-literacy, human-in-the-loop-ai, limitations-in-aied-research]
connected_articles: [icap-cognitive-engagement-llm-agents, hingle-collaborative-ai-literacy-2025, interactive-learning-dashboards-engagement, multimodal-learning-genai, llm-facilitation-timing-online-discussions, adaptive-scaffolding-cognitive-engagement-its, cogevolution-student-cognitive-evolution-agent-2026, assessing-student-drive-framework-2025, tian-coders-disagree-icap-feedback-2026, krukowski-llm-cognitive-engagement-online-communities-2026, ding-learning-large-language-beyond-prompt-2026, gokcearslan-plagiarism-genai-icap-profiles-2026]
translation_of: concepts/icap-framework
source_updated: "2026-12-21T16:53:20-05:00"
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
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **Le cadre ICAP** (Interactive–Constructive–Active–Passive) — une taxonomie de l'engagement cognitif élaborée par Michelene Chi, qui classe le comportement de l'apprenant en quatre modes de changement des connaissances, ordonnés du moins au plus cognitivement engagé : *passif*, *actif*, *constructif* et *interactif*. Dans le domaine de l'[[ai-education|IA en éducation]], ICAP fournit à la fois une cible de conception (construire des outils qui suscitent un engagement constructif et interactif plutôt qu'une consommation passive) et une grille d'évaluation (mesurer si les [[learners|apprenants]] et les systèmes d'IA sont réellement engagés dans les modes supérieurs).([[hingle-collaborative-ai-literacy-2025|Hingle and Johri, 2025]])([[icap-cognitive-engagement-llm-agents|Do, 2026]])

## Questions à examiner

- Songez à la dernière fois où vous avez « appris » quelque chose en regardant une vidéo ou en lisant. Le cadre ICAP qualifierait cela de passif. Que retenez-vous réellement d'une exposition passive, par rapport à ce que vous en retenez en l'expliquant à quelqu'un d'autre ?
- ICAP ordonne l'engagement du passif à l'actif, puis au constructif, puis à l'interactif. Où les outils d'IA que vous avez utilisés ont-ils tendance à maintenir les apprenants — et le fait de cliquer à travers des exercices adaptatifs compte-t-il comme un réel engagement ou comme une simple activité ?
- Le déplacement le plus lourd de conséquences est celui de l'Actif vers le Constructif : produire des explications ou de nouveaux artefacts plutôt que se contenter d'appliquer des connaissances. Pourquoi produire quelque chose de nouveau pourrait-il être l'étape qui transforme réellement la compréhension ?
- Une étude a montré que les experts humains surpassent de loin les modèles d'IA pour l'étiquetage des niveaux d'engagement. Si les systèmes automatisés sous-estiment systématiquement l'engagement, comment devrions-nous traiter les métriques d'« engagement » générées par l'IA ?
- ICAP montre qu'un outil qui répond à votre place vous maintient passif, tandis qu'un outil qui incite et qui questionne vous pousse vers un engagement constructif et interactif. Quel choix de conception feriez-vous pour vos apprenants ?
- Le cadre est utilisé à la fois comme cible de conception et comme grille d'évaluation. Comment pourriez-vous utiliser ICAP dans votre propre enseignement ou conception pour déterminer si les apprenants sont réellement engagés, et pas simplement actifs ?

## Introduction

ICAP repose sur l'hypothèse que *ce que font les apprenants* détermine la quantité et la nature de ce qu'ils apprennent. Le cadre de Chi postule qu'à mesure que l'engagement passe du passif à l'actif, puis au constructif, puis à l'interactif, la nature du changement des connaissances s'approfondit — de l'emmagasinement, à l'attention, à l'intégration des nouvelles connaissances aux [[prior-knowledge|connaissances antérieures]], jusqu'à la co-création de connaissances par le dialogue. Cela fait d'ICAP un puissant outil d'analyse pour l'IA en éducation, où la question centrale de conception est de savoir si l'assistance par l'IA soutient ou déplace l'engagement cognitif des apprenants.

## Les quatre modes

| Mode | Comportement de l'apprenant | Nature du changement des connaissances |
|------|------------------------------|---------------------------------------|
| **Interactive** | Dialogue avec un autre apprenant ou agent, co-construction du sens ; par exemple défendre une position, [[collaborative-learning|résolution collaborative de problèmes]] | Co-création de nouvelles connaissances par une activité conjointe et réciproque |
| **Constructive** | Production d'une sortie nouvelle au-delà de ce qui est donné ; par exemple s'auto-expliquer, comparer, réfléchir, dessiner | Intégration des nouvelles informations aux connaissances antérieures pour produire une compréhension inédite |
| **Active** | Manipulation du matériau ou action sur celui-ci ; par exemple prendre des notes, souligner, s'arrêter pour réfléchir | Attention portée aux informations et emmagasinement de celles-ci, parfois sans intégration profonde |
| **Passive** | Réception d'informations sans action manifeste ; par exemple écouter un exposé, lire | Emmagasinement d'informations, avec un traitement ultérieur limité |

## ICAP dans l'IA en éducation

Les compétences de questionnement et de vérification peuvent compter davantage que la technique d'invite. [[ding-learning-large-language-beyond-prompt-2026|Ding et coll. (2026)]] proposent le modèle HIIC (Human to Initiate, Interact and Critique) et ont utilisé ICAP pour classer les questions de suivi que 40 étudiants de premier cycle dans un cours de physique d'introduction ont posées à ChatGPT en revenant sur des items d'examen manqués. La plupart s'arrêtaient après la première réponse ou posaient des questions de surface, et près de la moitié n'offraient aucune source pour juger les réponses. Les étudiants dont les questions étaient plus actives et constructives montraient de plus grands gains d'apprentissage. L'étude corrèle la qualité des questions avec les gains et ne teste pas directement la formation.

### Une cible de conception pour les outils d'IA

ICAP recadre la question centrale de conception pour l'IA en éducation : un outil d'IA qui *répond à la place de* l'apprenant le maintient dans les modes passif et actif, tandis qu'un outil qui *incite, questionne et [[scaffolding|étaye]]* peut pousser les apprenants vers un engagement constructif et interactif. Cela aligne ICAP sur la [[pedagogy|pédagogie]] [[constructivist|le constructivisme]] et sur la recherche sur l'[[active-learning|l'apprentissage actif]].([[multimodal-learning-genai|Varga-Atkins, 2026]])([[hingle-collaborative-ai-literacy-2025|Hingle and Johri, 2025]])

### Une grille d'évaluation pour les agents d'IA

ICAP sert aussi de cadre de [[educational-measurement|mesure]]. Dans une étude, les chercheurs ont étendu ICAP à une échelle de 7 points pour caractériser l'engagement cognitif dans le dialogue collaboratif, puis ont comparé des annotateurs humains entraînés à un étiquetage fondé sur des [[llm|LLM]] (apprentissage en contexte, [[prompt-engineering|sollicitation]] sans exemple et agents réflexifs). La fiabilité interjuges humaine (kappa = 0.906–0.998) dépassait largement celle de l'annotation par LLM (kappa = 0.541–0.609), ce qui souligne le rôle d'ICAP — et ses limites actuelles — dans la mesure automatisée de l'engagement pour les chaînes de traitement de la [[learning-analytics|analytique de l'apprentissage]].([[icap-cognitive-engagement-llm-agents|Do, 2026]])

[[krukowski-llm-cognitive-engagement-online-communities-2026|Krukowski et coll. (2026)]] étendent la même question de mesure à l'apprentissage informel : ils ont adapté les six catégories d'ICAP à des forums de science citoyenne et à un subreddit d'astronomie, où des modèles à poids ouverts sollicités uniquement par invite approchaient l'accord humain, l'incertitude marquait les cas ambigus et les traces de raisonnement révélaient où le schéma était appliqué au pied de la lettre. L'horizon est plus large qu'un forum de MOOC, mais la mise en garde reste la même : le codage automatisé a besoin d'arbitrage et d'un compte rendu documenté des cas où il échoue.

ICAP peut aussi décrire l'exigence cognitive qu'un message de rétroaction demande à un étudiant ([[tian-coders-disagree-icap-feedback-2026|Tian et al. (2026)]]). Appliqué à la rétroaction d'écriture par IA, toutefois, deux codeurs ne s'accordaient qu'à κ = 0,48, et 25 des 27 désaccords se situaient à la frontière Actif–Constructif sur des demandes d'ajouter ou d'expliquer des exemples. La grille tranchait ces cas par la formulation, tandis que le critère d'ICAP demande si le contenu demandé est donné ou doit être généré.

### Guider l'animation du dialogue collaboratif

Parce que l'engagement interactif est le mode le plus élevé d'ICAP, le cadre aide à situer la valeur de l'animation par l'IA dans la [[collaborative-learning|discussion collaborative en ligne]]. Les recherches sur le [[llm-facilitation-timing-online-discussions|moment d'intervention de l'animation par LLM]] montrent que *le moment où* une IA intervient dans une discussion détermine si elle soutient ou interrompt la co-construction interactive de connaissances — une mise en garde fondée sur ICAP selon laquelle les [[agentic-ai|agents]] de modération autonomes doivent être calibrés vers une retenue proche de l'humaine, plutôt que vers une animation trop empressée.

### ICAP et la conception de l'analytique de l'apprentissage

ICAP fonde les critiques adressées aux métriques d'« engagement » superficielles : interagir avec un tableau de bord en cliquant sur des filtres est un engagement *actif*, et non *interactif*. Les conceptions efficaces en analytique de l'apprentissage suscitent l'[[self-assessment|auto-évaluation]] et le dialogue bidirectionnel, plutôt que de se contenter d'afficher des données — une implication tirée directement du cadre de Chi.([[interactive-learning-dashboards-engagement|Graf, 2026]])

### La transition Actif→Constructif comme étape décisive

Bien qu'ICAP décrive une hiérarchie, le déplacement le plus lourd de conséquences pour l'apprentissage est le saut des modes *Actif* à *Constructif* (Chi & Boucher, 2023). L'engagement actif (appliquer des connaissances à des scénarios similaires mais non identiques) prépare les apprenants, mais c'est l'engagement constructif — produire des explications, des résumés ou de nouveaux artefacts — qui les rend capables de créer de nouvelles connaissances. C'est là l'enjeu crucial pour l'IA en éducation : un outil qui maintient les apprenants dans le mode Actif (par exemple cliquer à travers des exercices adaptatifs) peut sembler productif, mais ne les pousse jamais vers la génération constructive qui produit une compréhension durable. Les interventions collaboratives et axées sur la littératie qui étayent délibérément le saut Actif→Constructif tendent à montrer les gains les plus forts.([[hingle-collaborative-ai-literacy-2025|Hingle and Johri, 2025]])

La partie « gains les plus forts » de cette affirmation est une inférence tirée du cadre plutôt qu'une comparaison menée par la revue. La revue de neuf études qui la sous-tend (2015–2023) compte combien d'interventions *incluaient* chaque mode (9 passives, 5 actives, 7 constructives, 8 interactives), ne rapporte aucune taille d'effet par mode et note qu'aucune étude incluse ne reposait sur un mode unique, de sorte que rien n'y isole le saut Actif→Constructif ([[hingle-collaborative-ai-literacy-2025|Hingle et al., 2025]]). L'ordonnancement est celui de Chi ; ce que la revue ajoute, c'est que les praticiens combinent les modes plutôt qu'ils n'en choisissent un.

Une étude de 24 semaines auprès de 347 candidats à l'IELTS sur une plateforme d'[[writing-education|écriture]] à base d'IA générative a codé 2 077 [[feedback|épisodes de rétroaction-révision]] et trouvé un seuil où la hiérarchie prédit un gradient. Le mode passif était le plus fréquent, à 48,68 %, et l'interactif le plus rare, à 4,62 %, mais les profils contenant une construction produite par l'apprenant gagnaient 0,107 point de bande par semaine contre 0,02 pour la référence dominée par le passif, tandis que les profils High Interactive (0,152) et Active-Constructive (0,131) étaient statistiquement indistinguables (Δ = 0,021, p ajustée de Holm = .85). Au-dessus de Constructif, le mode cessait de prédire la progression : ce qui séparait les profils était qui produisait le nouvel argument ([[zhang-genai-feedback-l2-writing-icap-2027|Zhang et coll., 2027]]).

### ICAP comme signal d'étayage adaptatif dans les tuteurs intelligents

Les modes d'ICAP peuvent être opérationnalisés comme des *états cibles* parmi lesquels un [[intelligent-tutoring|tuteur adaptatif]] choisit pour étayer l'engagement cognitif, sur la base d'un [[student-modeling|modèle d'étudiant]] évolutif. Dans un tuteur intelligent fondé sur la logique, [[adaptive-scaffolding-cognitive-engagement-its|Dey Tithi et al.]] choisissaient dynamiquement entre un mode d'exemple résolu « Guidé » *Actif* et un mode d'exemple « Buggy » *Constructif*. En comparant le traçage bayésien des connaissances (BKT) à l'apprentissage profond par [[reinforcement-learning|renforcement]] (DRL) et à une référence non adaptative sur 113 étudiants, les deux politiques adaptatives amélioraient la performance au post-test — mais de manière différenciée : le BKT donnait les gains les plus importants aux étudiants à connaissances antérieures faibles (les aidant à rattraper leur retard), tandis que le DRL produisait les scores de post-test les plus élevés parmi les étudiants à connaissances antérieures fortes. Cela démontre concrètement que *personnaliser* efficacement le mode ICAP d'un tuteur intelligent dépend de la modélisation des connaissances actuelles de l'apprenant — et qu'aucun mode unique ni aucune méthode adaptative unique ne convient à chaque apprenant. Cela relie directement la hiérarchie ICAP à la conception de l'[[adaptive-learning|apprentissage adaptatif]] et du [[knowledge-tracing|traçage des connaissances]].

### ICAP comme modèle d'état cognitif pour générer des agents à l'allure humaine

Au-delà de la sélection des modes de tâche, ICAP a été intégré directement dans le *modèle cognitif* d'un agent éducatif génératif. [[cogevolution-student-cognitive-evolution-agent-2026|CogEvolution]] construit un « perceptron de profondeur cognitive » fondé sur ICAP, qui projette les entrées sur une distribution de probabilité répartie entre les quatre niveaux d'ICAP, en fusionnant celle-ci avec des mises à jour d'état inspirées de l'évolution et avec la [[cognitive-psychology|récupération mnésique]] fondée sur la [[item-response-theory|théorie de la réponse aux items]], afin de simuler l'évolution cognitive d'un étudiant (y compris des transitions telles que confusion → insight). Des ablations montrent que le retrait du module de perception ICAP effondre la capacité de l'agent à distinguer apprentissage superficiel et apprentissage profond — ce qui prouve que la taxonomie ICAP peut servir de mesure fine et interne de l'engagement cognitif pour la [[simulating-students|simulation d'étudiants]], et pas seulement de grille d'évaluation externe.

### ICAP comme ancrage de l'évaluation de l'interaction réflexive avec l'IA générative

L'accent mis par ICAP sur l'engagement génératif et processuel a été repris par des cadres d'[[assessment|évaluation]] qui évaluent *la manière dont* les étudiants apprennent avec l'IA générative. [[assessing-student-drive-framework-2025|Le cadre DRIVE]] aligne explicitement son construit central — l'interaction réflexive profonde avec les sorties de l'IA générative — sur le type d'engagement génératif qu'ICAP identifie comme menant à un apprentissage plus profond, et l'utilise pour distinguer la consommation superficielle du retravail efforté et réflexif des contenus générés par l'IA. Cela positionne ICAP comme un ancrage théorique pour concevoir et mesurer des interactions d'apprentissage significatives avec l'[[generative-ai|IA générative]], plutôt que pour se contenter de suivre l'usage.

### ICAP comme menu ordonné d'options pédagogiques

ICAP peut aussi ordonner l'*enseignement* plutôt que l'activité d'apprentissage. Dans un [[rct|essai randomisé]] d'un semestre dans un cours de [[cs-education|programmation]] de première année, quatre approches pour enseigner l'invite d'IA générative orientée vers l'apprentissage ont été construites à des niveaux ICAP croissants : un rappel passif de deux phrases, des lectures de scénarios passives avec des [[worked-examples|exemples travaillés]], une sélection active de chaque composante de l'invite parmi trois options, et une sélection-puis-rédaction constructive avec [[ai-feedback-quality|rétroaction automatisée]]. Les 1 024 étudiants répartis entre ces conditions ont montré des gains immédiats de qualité des invites qui augmentaient de façon monotone avec le niveau conçu, de 8 points de pourcentage après le rappel à 39, 45 et 51. Le même ordre tenait à un post-test de fin de semestre, six semaines plus tard (6, 15, 17 et 24 points) ([[xiao-brief-instruction-prompting-skills-2026|Xiao et coll., 2026]]). Les conditions 3 et 4 ne différaient pas, si bien que l'étape constructive achetait la durabilité plutôt qu'un gain immédiat plus grand.

Les auteurs sont prudents sur l'inférence, et la prudence est la partie utile. Les conditions différaient aussi par la durée, d'une médiane de 0,89 à 36,92 minutes, et par la part du cadre à six composantes que les étudiants voyaient ; le contrôle du temps passé sur la tâche laissait les différences essentiellement inchangées et le temps ne prédisait pas les gains différés, mais aucune vérification directe de la manipulation n'a été recueillie. Les quatre conditions se lisent donc mieux comme des options pédagogiques complètes à des coûts réalistes — le choix auquel un [[teacher-role|enseignant]] fait réellement face — que comme quatre niveaux isolés d'une variable psychologique. C'est une affirmation plus étroite que l'hypothèse d'ordonnancement d'ICAP, et plus utilisable.

## Implications pour la pratique

1. **Concevoir pour les modes supérieurs.** Les outils d'IA devraient inciter les apprenants à générer, à expliquer et à dialoguer — une activité constructive et interactive — plutôt que de délivrer des contenus passifs ou d'agir comme des machines à réponses.([[multimodal-learning-genai|Varga-Atkins, 2026]])
2. **Engager les apprenants dans l'ensemble des modes.** Un enseignement efficace de la [[ai-literacy|littératie en IA]] engage les apprenants à plusieurs niveaux d'ICAP — exposition passive, manipulation active, génération constructive et dialogue interactif — en sélectionnant le mode qui correspond à l'objectif d'apprentissage.([[hingle-collaborative-ai-literacy-2025|Hingle and Johri, 2025]])
3. **Mesurer l'engagement honnêtement.** ICAP donne aux chercheurs et aux concepteurs un vocabulaire commun pour distinguer le réel engagement cognitif de la simple activité — un correctif à la notion superficielle d'[[student-engagement|l'engagement des étudiants]].([[icap-cognitive-engagement-llm-agents|Do, 2026]])
4. **Surveiller l'écart d'annotation entre humains et LLM.** Si des systèmes automatisés sont utilisés pour coder l'engagement, leur déficit systématique par rapport à des humains entraînés doit être pris en compte.([[icap-cognitive-engagement-llm-agents|Do, 2026]])

La conception des tâches, et pas seulement celle des outils, fixe le plafond. Sur 829 fils codés dans 40 cours [[higher-ed|universitaires]], les artefacts produits là où le dialogue était constructif ou interactif ont reçu des évaluations de qualité finale légèrement plus élevées de la part des pairs ([[zhuang-dialogue-to-task-cognitive-engagement-2026|Zhuang et al. (2026)]]).

## Idées fausses courantes

**« ICAP est une taxonomie pour étiqueter des activités. »** C'est une lentille de conception et d'évaluation assortie d'une thèse d'ordonnancement : les engagements passif, actif, constructif et interactif diffèrent par l'apprentissage qu'ils produisent, si bien que « construire des outils qui suscitent un engagement constructif et interactif plutôt qu'une consommation passive » est une cible de conception, et non un exercice de classification. Étiqueter une leçon d'un mode sans changer ce que font les étudiants n'applique pas le cadre.

**« Le temps passé sur la tâche ou le volume d'interaction indexe le niveau d'engagement. »** Le volume compte l'activité, pas le mode. Défiler est actif et passif en des sens différents à la fois, et un étudiant qui génère beaucoup de clics peut encore recevoir plutôt que construire. La valeur du cadre est précisément de distinguer des espèces d'engagement que les mesures d'activité confondent.

**« Un tuteur IA produit automatiquement un engagement interactif parce qu'il converse. »** La conversation est le médium, pas le mode. Un dialogue où le système fournit toute contribution substantielle est passif pour l'apprenant qui porte une interface interactive, ce qui est la même confusion que la [[student-engagement|littérature sur l'engagement]] documente entre activité comportementale et investissement cognitif.

**« Les modes ICAP supérieurs sont toujours meilleurs. »** Ils coûtent plus cher, et l'ordonnancement porte sur l'apprentissage par unité de traitement concerné plutôt que sur ce qu'une leçon devrait toujours viser. Une fluidité de base peut exiger une répétition active avant qu'un travail constructif soit possible ; l'erreur est de s'y installer, non d'y passer.
