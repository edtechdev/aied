---
title: "Enseignement des professions"
created: "2026-11-23T14:30:00-05:00"
updated: "2026-12-25T23:03:30-05:00"
type: concept
foundations: [ai-literacy]
technology: [generative-ai, simulation]
assessment: [assessment-validity, authentic-assessment]
level: [higher ed]
confidence: medium
audience: [instructors, administrators, curriculum designers]
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
connected_concepts: [discipline-specific-aied, medical-education, nursing-education, legal-education, teacher-education, design-education, libraries, stem-education, social-sciences-education, assessment-validity, authentic-assessment, professional-training]
connected_articles: [llm-turing-test-italian-legal-exams-2026, gutowski-hurley-genai-policy-legal-education-2025, hardie-genai-nursing-scoping-review-2026, sun-llm-nursing-education-professional-identity-2026, dabkowski-nursing-academics-genai-2026, harerimana-remote-proctoring-nursing-scoping-2026, genai-medical-education-transformation-review-2026, virtual-standardized-patients-osce-evaluation-2026, giancotti-data-provenance-health-ai-curricula-2026, zou-is-this-a-trap-student-teachers-genai-2026, shukla-ai-teacher-education-frameworks-review-2026, critsly-design-education-ai-critique-2026, ayinde-ai-academic-libraries-systematic-review-2026, re-building-digital-competence-future-healthcare-2026, elkhodr-supervising-mediated-sage-accountable-ownership-2026]
translation_of: concepts/professions-education
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
source_updated: "2026-12-21T20:45:03-05:00"
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **Enseignement des professions** — les programmes qui préparent à une pratique agréée ou certifiée : médecine, soins infirmiers, droit, enseignement, design et bibliothéconomie. Leurs [[curriculum-design|curricula]] sont ordonnés par un seuil externe — agrément, examens de licence, heures de pratique supervisée, examen de portfolio — si bien que le premier effet de l'IA se fait sentir sur la chaîne de preuves plutôt que sur les contenus. Un programme doit pouvoir montrer que le jugement qu'il certifie était celui du candidat, et l'[[generative-ai|IA générative]] rend les artefacts de ce jugement faciles à produire. Le groupe s'inscrit sous l'[[discipline-specific-aied|IA dans les disciplines]], auprès de l'[[stem-education|enseignement des STIM]] et de l'[[social-sciences-education|enseignement des sciences sociales]], et chaque profession conserve sa propre page : [[medical-education|médecine]], [[nursing-education|soins infirmiers]], [[legal-education|droit]], [[teacher-education|formation des enseignants]], [[design-education|design]] et [[libraries|bibliothèques]].

## Questions à examiner

- Si des modèles peuvent passer les examens du barreau et du notariat et être notés selon des standards d'experts, que certifie encore un seuil de licence — la compétence, ou la capacité de la reproduire ?
- Les programmes de soins infirmiers dérivent vers l'[[assessment|évaluation]] surveillée à mesure que l'usage de l'IA se répand. Est-ce une réponse défendable, ou l'aveu que le programme ne peut pas voir son propre travail développemental ?
- Si un [[simulation|patient virtuel]] peut répéter un raisonnement clinique de façon convaincante, que fournit encore le stage supervisé que la simulation ne peut fournir ?
- La formation des enseignants rapporte une adoption superficielle en même temps qu'une anxiété d'intégrité au sein d'un même groupe. Lequel des deux devrait façonner une norme de certification ?

## Introduction

L'enseignement professionnel se distingue moins par ses matières que par ses seuils. Une licence d'histoire est délivrée par un département ; un permis d'infirmier est délivré par un ordre, une licence de droit par un barreau, une habilitation pédagogique par un État, et un programme universitaire d'architecture ou de design est validé par un organisme d'agrément. Ces seuils exigent des preuves de pratique supervisée et de jugement exercé sous supervision, raison pour laquelle les curricula professionnels comportent des heures de stage, des rotations cliniques, des procès simulés, des séances d'enseignement en situation et des critiques de studio.

C'est cette structure qui détermine comment l'IA générative arrive. Dans une discipline évaluée par dissertations, l'outil menace la dissertation ; dans une profession évaluée par un jugement démontré, il menace la chaîne de preuves que le jugement a été exercé. Les études ci-dessous s'organisent autour de cette différence, et la [[professional-training|formation professionnelle]] est l'appellation plus large du versant « milieu de travail » du même problème.

## Comment l'IA apparaît à travers les professions

Une expérience pratique de l'IA peut remodeler les attentes des étudiants en santé à l'égard du travail clinique. [[re-building-digital-competence-future-healthcare-2026|Røe et al. (2026)]] ont évalué un cours interprofessionnel de master en technologie de la santé avec des enquêtes pré-post et une analyse thématique réflexive des réponses libres de 47 étudiants, lue à travers DigCompEdu. Cinq thèmes ont émergé, dont l'intégration clinique future, les rôles interprofessionnels et les lignes directrices éthiques. Les étudiants anticipaient un usage de l'IA pour la documentation, le triage et l'étude tout en conservant le jugement humain, et demandaient des routines de vérification, une littératie de la gouvernance et des garde-fous de confidentialité. L'évaluation ne comporte pas de groupe de comparaison et porte sur 47 étudiants d'un seul cours.
- **Droit : l'examen lui-même comme cas d'épreuve.** [[llm-turing-test-italian-legal-exams-2026|Un test de Turing aveugle]] a fait passer aux modèles les examens italiens du barreau, de la magistrature et du notariat, comparés à une notation d'experts, ce qui fait du seuil de licence l'unité d'analyse plutôt que du séminaire. Au niveau du programme, [[gutowski-hurley-genai-policy-legal-education-2025|Gutowski et Hurley (2025)]] comparent les politiques d'[[educational-policy-ai|IA générative]] des facultés de droit selon cinq facteurs et proposent un cadre de [[governance|gouvernance]], parce que la [[case-based-learning|méthode des cas]] et le [[socratic-method|dialogue socratique]] supposent tous deux que l'étudiant a fait la lecture préparatoire.
- **Soins infirmiers : performance mesurée contre travail développemental.** [[hardie-genai-nursing-scoping-review-2026|Hardie et coll. (2026)]] passent en revue 103 études sur applications, attitudes et [[ethics|éthique]]. [[sun-llm-nursing-education-professional-identity-2026|Sun (2026)]] soutient que les LLM mettent au jour des lacunes structurelles du curriculum et reconstituent l'identité professionnelle, tandis que [[dabkowski-nursing-academics-genai-2026|Dabkowski (2026)]] documente des universitaires qui, face à l'ambiguïté des politiques, dérivent vers l'évaluation surveillée. [[harerimana-remote-proctoring-nursing-scoping-2026|La surveillance à distance dans l'évaluation en soins infirmiers]] fournit le coût de cette dérive : surveillance, perte d'[[equity-in-ai-education|équité]] et un argument de dissuasion construit sur la confiance plutôt que sur la surveillance.
- **Médecine : la simulation en tête, le curriculum à la traîne.** [[genai-medical-education-transformation-review-2026|Une revue de périmètre de 153 rapports sur l'éducation médicale]] constate que la simulation est l'application dominante et laisse la durabilité de l'apprentissage comme question ouverte. [[virtual-standardized-patients-osce-evaluation-2026|Des patients standardisés virtuels fondés sur les LLM]] ont été évalués par une conception stratifiée à correcteurs multiples contre la pratique OSCE, qui est la forme adéquate de preuve pour une compétence clinique. [[giancotti-data-provenance-health-ai-curricula-2026|Giancotti (2026)]] constate que les curricula d'IA en santé enseignent l'éthique dans 80,6 % des cas mais la provenance des données dans 22,2 %, ce qui marque l'écart entre savoir que les modèles peuvent se tromper et savoir d'où viennent leurs affirmations.
- **Enseignement : une adoption sans profondeur.** [[zou-is-this-a-trap-student-teachers-genai-2026|Zou (2026)]] interroge 85 futurs enseignants et constate une adoption superficielle, une anxiété d'intégrité et une faible littératie de l'évaluation au sein d'un même groupe. [[shukla-ai-teacher-education-frameworks-review-2026|Shukla (2026)]] passe en revue les cadres, les preuves empiriques et l'éthique produits par la formation des enseignants en réponse.
- **Design : la critique comme preuve.** [[critsly-design-education-ai-critique-2026|Les outils de critique par IA dans l'enseignement du design]] se jugent à leur capacité de lire le processus plutôt que la production, ce qui est la question propre au studio quant à l'utilité d'une critique.
- **Bibliothéconomie : la couche de service se reconstruit.** [[ayinde-ai-academic-libraries-systematic-review-2026|Ayinde (2026)]] passe en revue l'adoption de l'IA dans les bibliothèques universitaires, où l'expertise du professionnel siège dans une couche de découverte qui se trouve remplacée sous ses pieds.

## Le problème de la certification

SAGE-R traite l'appropriation responsable d'une recherche assistée par l'IA comme quelque chose que le candidat doit démontrer, et non déclarer. [[elkhodr-supervising-mediated-sage-accountable-ownership-2026|Elkhodr and Gide (2026)]] proposent un cadre pour encadrer la recherche aux cycles supérieurs en trois étapes, Utiliser, S'approprier et Défendre : chaque usage porte une appropriation par défaut, l'appropriation se construit là où l'assistance modifie une affirmation, et elle se montre à un jalon existant par des questions sur la contribution, la conséquence et la vérification indépendante. Un examen borné de documents d'orientation et de cas hypothétiques situe la proposition dans la gouvernance de la recherche. Elle est conceptuelle et non testée auprès de directeurs ou de candidats.

Chaque profession ici certifie un jugement qui ne peut être externalisé, et chacune doit désormais prouver que le jugement a été exercé. Trois réponses reviennent. La première consiste à rapprocher la preuve de la pratique : stations OSCE, validation clinique, critique de studio, séances d'enseignement. La seconde consiste à surveiller le candidat plutôt que l'artefact, ce à quoi servent la [[remote-proctoring|surveillance à distance]] et l'invigilation, et ce que la littérature infirmière chiffre en surveillance et en équité. La troisième consiste à changer ce que demande le seuil, suivant l'argument de [[assessment-validity|validité]] selon lequel un test du mauvais construit est pire qu'un test difficile du bon.

Les professions ont un avantage qui manque aux disciplines : un organe externe à qui demander de redéfinir le seuil. Elles ont aussi le risque correspondant, que le seuil bouge plus lentement que l'outil. L'étude italienne sur les examens juridiques est le cas le plus clair d'une profession mesurant son propre seuil contre un modèle plutôt que d'en débattre.

**Dans certaines professions, le rapport est la pièce à conviction.** La formation en sciences forensiques porte une contrainte probatoire que la plupart des disciplines ne connaissent pas : le compte rendu écrit d'une reconstruction est lui-même le produit du travail, de sorte qu'un document fluide est une affirmation sur les preuves plutôt qu'un brouillon ([[kelsall-preece-generative-ai-forensic-science-education-2026|Kelsall et Preece, 2026]]). Les auteurs soutiennent que cela rend les faiblesses de l'IA générative plus aiguës et ses usages plus étroits dans les programmes forensiques que dans l'[[higher-ed|enseignement supérieur]] général, et que la justification de la méthode et la détection des failles sont les compétences qui survivent à un système capable de produire une prose acceptable. L'article est une revue, non un essai contrôlé.

## Implications pour la pratique

- **Auditez la chaîne de preuves, non le syllabus.** Demandez-vous quel artefact de votre programme prouve le jugement, puis demandez à quel point il est facile de produire cet artefact sans l'exercer.
- **Traitez la simulation comme une répétition avec une question de validation.** Patients virtuels et scénarios cliniques d'IA exigent les mêmes preuves à correcteurs multiples que toute autre évaluation, et l'[[authentic-assessment|évaluation authentique]] est la norme à laquelle les tenir.
- **Chiffrez la surveillance.** Invigilation et surveillance à distance achètent une certitude sur la paternité et coûtent la confiance, l'équité et parfois la relation développementale elle-même.
- **Recourrez à l'organisme d'agrément.** Un programme qui ne peut pas certifier une performance assistée a un dossier à présenter à son ordre, et l'ordre est le seul organe qui peut changer le seuil.

## Idées fausses courantes

**« Les programmes professionnels sont protégés par leurs évaluations pratiques. »** Le pratique n'est protégé que là où il est observé ; les composantes écrites qui l'entourent — analyses de cas, [[eportfolio|portfolios]] réflexifs, notes juridiques — présentent la même exposition que toute dissertation.

**« La simulation se substitue au stage. »** La simulation répète un scénario défini en conditions contrôlées, et les revues en font l'application dominante précisément parce qu'elle est bornée. Ce qu'elle ne fournit pas, c'est le jugement non scripté que la supervision existe pour observer.

**« Détecter l'usage de l'IA résout le problème de la certification. »** La détection répond à la question de savoir si un outil a été utilisé, non à celle de savoir si le candidat peut pratiquer, et la littérature infirmière montre déjà des programmes choisissant l'invigilation parce qu'ils ne peuvent pas répondre à la seconde question.
