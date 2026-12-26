---
title: "Exemples travaillés"
type: concept
foundations: [learning-design]
pedagogy: [scaffolding, desirable-difficulties]
technology: [generative-ai, intelligent-tutoring]
audience: [instructors, instructional designers, learners]
level: [higher ed, secondary]
confidence: high
connected_concepts: [scaffolding, desirable-difficulties, prior-knowledge, cognitive-psychology, problem-solving, productive-failure, intelligent-tutoring, feedback, learning-design, transfer-of-learning, cognitive-apprenticeship, dialogic-feedback]
connected_faqs: [when-should-an-ai-tutor-help, ask-ai-for-help-not-answers]
connected_articles: [hahn-ai-worked-examples-physics-undergraduate-2026, rachatasumrit-example-problem-ratio-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, adaptive-scaffolding-cognitive-engagement-its, llm-adaptive-programming-error-explanations-2026, naim-bypass-offload-scaffold-llm-learning-2026, ai-particle-physics-education-redesign-2026, helpcoach-ai-help-seeking-scaffolding-2026, zhang-perceptual-scaffolding-desirable-difficulties-math-2026]
created: "2026-11-28T18:40:00-05:00"
updated: "2026-12-25T23:03:30-05:00"
assessment: [dialogic-feedback]
translation_of: concepts/worked-examples
source_updated: "2026-12-22T07:40:10-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **Exemples travaillés** — des problèmes entièrement ou partiellement résolus qu'un [[learners|apprenant]] étudie avant d'en tenter de semblables sans aide. La thèse didactique est que les novices dépensent leur mémoire de travail à traduire un énoncé en un chemin de solution, et qu'un exemple montre ce chemin pour que l'effort aille à le comprendre plutôt qu'à le chercher. La thèse tient surtout pour les apprenants dépourvus des [[prior-knowledge|connaissances préalables]] pertinentes et surtout pour les compétences plutôt que pour les faits, ce qui explique que les exemples travaillés fonctionnent mieux comme étayage programmé que comme mobilier par défaut de l'enseignement.

## Questions à examiner

- Quand vous montrez une solution au tableau, que sont censés faire les étudiants pendant que vous la montrez ? Si vous ne pouvez pas nommer l'activité, qu'apprennent-ils ?
- Les exemples travaillés aident les novices et peuvent nuire aux étudiants qui ont déjà les connaissances préalables. Comment sauriez-vous dans quel groupe se trouve un étudiant donné avant de choisir ?
- Un exemple travaillé retire la recherche qui rend la [[problem-solving|résolution de problèmes]] exigeante. Quand ce retrait aide-t-il, et quand retire-t-il l'apprentissage ?
- Les étudiants préfèrent souvent l'exemple statique à une version interactive. Que vous dit cette préférence sur ce à quoi ils l'utilisent ?
- Si un [[intelligent-tutoring|tuteur IA]] peut générer un exemple à la demande, qu'est-ce qui l'empêche de devenir la réponse par défaut à toute difficulté ?

## Introduction

Les exemples travaillés se situent à la frontière de l'assistance et de l'instruction. Dans la conception classique, une solution est découpée en étapes et un apprenant les étudie, dans le but d'induire la règle qui les relie. L'alternative est la pratique non guidée, où l'apprenant cherche la méthode — productive pour certaines tâches et frustrante pour d'autres.

La distinction compte davantage dans un enseignement soutenu par l'IA qu'elle ne comptait dans les manuels, parce qu'un tuteur peut produire un exemple pour n'importe quel problème à n'importe quel moment. Cette disponibilité transforme un étayage conçu en étayage ambiant, et c'est dans la différence entre les deux que se décident les résultats d'apprentissage.

Dans l'[[cognitive-apprenticeship|apprentissage cognitif par modelage]], un exemple travaillé peut être le début d'une conversation. Arrêtez-vous avant que l'expert ne choisisse une méthode. Quel indice devrait influencer le choix ? Laissez les apprenants comparer leur explication avec celle de l'expert et essayer la décision sur un nouveau problème.

## Pourquoi ils fonctionnent, et pour qui

Le mécanisme concerne l'[[cognitive-psychology|attention]]. Quand un apprenant n'a pas de connaissances préalables pertinentes, un énoncé de problème accompagné d'une page blanche consomme de l'attention sur le choix de la procédure, et il en reste peu pour comprendre la structure. Un exemple fournit la structure, si bien que la même attention peut aller au pourquoi de chaque étape.

[[yusuf-genai-expertise-reversal-cognitive-load-2026|Les expériences de Yusuf avec un soutien par IA générative]] montrent clairement la frontière. Le soutien réduisait la charge extrinsèque et élevait le plus la performance non assistée chez les apprenants de moindre expertise, et un guidage détaillé les aidait. Chez les apprenants de plus haute expertise, le même guidage élevé augmentait la charge extrinsèque et abaissait les scores, parce que le guidage était devenu du matériel à traiter plutôt qu'une structure à emprunter. C'est l'effet d'inversion de l'expertise, et c'est la mise en garde la plus importante pour quiconque est tenté d'uniformiser les exemples sur une cohorte.

[[naim-bypass-offload-scaffold-llm-learning-2026|Une étude des voies de contournement, de délestage et d'étayage avec les LLM]] situe la même modération dans les connaissances préalables : le même soutien qui [[scaffolding|étaye]] un étudiant en contourne un autre. [[llm-adaptive-programming-error-explanations-2026|Des travaux sur les explications d'erreur adaptatives en programmation]] rendent la conséquence de conception explicite en traitant l'inversion de l'expertise comme une raison d'adapter la quantité de guidage plutôt que de choisir un niveau à l'avance.

## Les réserves qui décident si un exemple aide

**Ce qu'est le savoir décide du ratio.** [[rachatasumrit-example-problem-ratio-2026|Une expérience manipulant le mélange d'exemples et de problèmes]] a trouvé que l'optimum dépend du contenu : étudier des exemples soutenait l'apprentissage de compétences généralisables, tandis que les tests de pratique soutenaient l'apprentissage de faits littéraux, sans ratio exemple/problème unique qui convienne aux deux. Un cours qui fixe un seul calendrier optimise pour un type de savoir et néglige l'autre.

**Le format de diffusion achète de l'[[usability-research|utilisabilité]], pas de l'apprentissage.** [[hahn-ai-worked-examples-physics-undergraduate-2026|Une comparaison d'un exemple travaillé statique, d'un exemple travaillé scénarisé par IA et d'un exemple intelligent conversationnel]] a trouvé chaque condition en progrès, sans différence fiable entre elles sur l'apprentissage. À un suivi de quatre semaines, la condition statique faisait mieux que la condition scénarisée, et les étudiants laissés libres de choisir utilisaient massivement le matériel statique. La version conversationnelle obtenait un meilleur score d'utilisabilité. Une enveloppe d'IA doit donc se justifier par l'engagement ou la disponibilité, non par l'apprentissage.

**Les exemples peuvent évincer l'effort qui produit la compréhension.** Les exemples travaillés appartiennent à la même famille que les [[desirable-difficulties|difficultés souhaitables]], mais ils pointent dans l'autre sens : ils retirent délibérément une difficulté. [[zhang-perceptual-scaffolding-desirable-difficulties-math-2026|Des travaux sur l'étayage perceptuel en mathématiques]] montrent la tension en pratique, où un soutien qui rend un problème lisible peut aussi le rendre trop facile à penser. La question n'est pas de savoir s'il faut étayer mais quel traitement l'étayage laisse à l'étudiant.

**La programmation adaptative surpasse un régime fixe.** [[adaptive-scaffolding-cognitive-engagement-its|Une étude de tuteur intelligent comparant des politiques adaptatives]] a trouvé les deux politiques adaptatives battant l'[[adaptive-learning|enseignement non adaptatif]], et la politique d'[[reinforcement-learning|apprentissage par renforcement]] choisissait des exemples guidés pour la plupart de ses affectations tout en surpassant une séquence fixe. [[helpcoach-ai-help-seeking-scaffolding-2026|HelpCoach]] aboutit à la même conclusion du côté de la [[help-seeking|recherche d'aide]] : un calendrier adaptatif qui ne se déclenche que sur des questions vagues évite de devenir le problème d'inversion de l'expertise. OATutor montre le même principe dans un tuteur [[open-source|open source]], où la pratique guidée par l'exemple est séquencée plutôt qu'offerte partout.

**Un exemple travaillé ne remplace pas la rétroaction sur la tentative propre de l'apprenant.** La littérature sur les exemples porte sur l'acquisition initiale. Une fois qu'un étudiant produit du travail, la question devient ce que la [[feedback|rétroaction]] dit de sa tentative, et un exemple de solution correcte répond à une autre question.

## Utiliser des exemples avec l'IA, sans surétayer

Le risque pratique dans un cours soutenu par l'IA est que l'exemple devienne la première réponse à toute difficulté. [[ai-particle-physics-education-redesign-2026|Une refonte de cours de physique des particules]] a intégré des exemples dans une séquence de préparation des prérequis, d'exemples travaillés, de rétroaction et de consolidation, ce qui est le schéma que les preuves soutiennent : des exemples placés avant la pratique, retirés à mesure que la compétence croît.

Deux règles de conception découlent des études ci-dessus. Premièrement, liez l'exemple au savoir appris — des exemples pour les compétences, de la pratique et de la récupération pour les faits. Deuxièmement, faites du retrait une règle visible plutôt qu'un jugement au cas par cas, afin qu'un étudiant qui n'a plus besoin de l'exemple ne continue pas de le recevoir.

La règle plus difficile concerne le calendrier. Un étudiant qui n'a pas encore essayé ne sait pas quoi chercher dans un exemple, et un étudiant qui a lutté de façon productive est prêt à voir la structure. Placer l'exemple après une tentative — même infructueuse — préserve la [[desirable-difficulties|lutte productive]] que l'exemple est censé éclairer.

L'accès à un [[generative-ai|solveur génératif]] est un problème de conception différent de la présentation d'un exemple statique. [[chiappe-productive-cognitive-latency-2026|Chiappe, Ortega González et Dans Álvarez de Sotomayor (2026)]] proposent la *latence cognitive productive* : l'intervalle régulé dans lequel une opération formativement précieuse doit encore être accomplie par l'apprenant avant que le système ne la résolve. Le paradoxe qu'ils nomment est la même asymétrie qui gouverne l'usage des exemples : les apprenants plus savants évaluent mieux l'assistance, si bien qu'un accès non régulé élargit l'écart qu'il est censé combler. Leur règle est que l'intervalle est conçu plutôt que laissé à un délai fixe.

## Quand un apprenant est bloqué pendant la révision

Un apprenant peut comprendre les mots « expliquez votre raisonnement » et n'avoir pourtant aucune idée de ce à quoi ressemble une explication. Lors d'[[dialogic-feedback|un échange de rétroaction]], montrez deux lignes d'une autre solution. Réfléchissez à voix haute à la raison pour laquelle la deuxième ligne découle de la première. Demandez ensuite à l'apprenant de fournir le lien manquant dans son propre exemple.

## Implications pour la pratique

- **Placez les exemples avant la pratique, pas à sa place.** Étudiez un cas résolu, puis tentez-en un semblable sans aide, puis comparez. C'est la comparaison qui consolide l'apprentissage.
- **Faites correspondre l'exemple aux connaissances préalables.** Les étudiants qui ont le bagage pertinent gagnent moins et peuvent perdre du terrain ; laissez-les tenter d'abord et consulter l'exemple comme référence.
- **Des exemples pour les procédures, de la pratique pour les faits.** Un ratio exemple/problème unique sur un cours sera faux pour la moitié de son contenu.
- **N'attendez pas d'un exemple fourni par l'IA qu'il enseigne davantage.** Il peut être plus utilisable et plus disponible ; les preuves d'apprentissage ne montrent pas qu'il surpasse un exemple statique bien fait.
- **Gardez la lutte avant la démonstration.** Un exemple offert avant toute tentative retire la recherche qui rend l'explication suivante signifiante.

## Idées fausses courantes

- **« Plus d'exemples travaillés, c'est plus de soutien. »** Au-delà du point où un apprenant possède la structure, un exemple ajoute du matériel à traiter plutôt qu'une structure à emprunter, et les étudiants de plus haute expertise font moins bien avec.
- **« Un exemple conversationnel doit nécessairement enseigner plus qu'un exemple imprimé. »** L'utilisabilité et la préférence ont bougé dans la comparaison ; l'apprentissage non, et les étudiants ont choisi la version statique quand le choix leur était donné.
- **« Les exemples travaillés et la lutte productive sont opposés, donc il faut choisir. »** Ils sont séquencés : la lutte rend l'exemple lisible, et l'exemple rend la lutte suivante productive.
- **« Les exemples sont un choix sûr parce qu'ils ne peuvent nuire à personne. »** Ils le peuvent, pour les apprenants qui ont déjà les connaissances, et ils peuvent remplacer discrètement la [[retrieval-spacing-interleaving|pratique de récupération]] dont les faits ont besoin.
