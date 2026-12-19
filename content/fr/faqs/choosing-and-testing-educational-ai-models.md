---
title: "Comment utiliser les benchmarks pour choisir et tester des modèles d'IA pour l'éducation ?"
created: "2026-12-17T13:44:20-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: faq
weight: 73
connected_faqs: [checking-whether-educational-ai-works, evaluating-ai-interventions-methods, designing-educational-ai-software, adopting-ai-options-and-issues, ai-grading-fairness-reliability, when-should-an-ai-tutor-help]
connected_concepts: [benchmark, ai-ed-evaluation, assessment-validity, pedagogical-safety, educational-measurement, ocr-handwriting-recognition]
connected_resources: [gradebench, fab-ai-benchmark-leaderboard, es-llms-toolkit]
connected_podcasts: [the-leaderboard-illusion]
connected_videos: [ai-tutor-buyers-guide]
foundations: [ai-education]
technology: [llm, intelligent-tutoring, multimodal]
assessment: [assessment-validity, educational-measurement, automated-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment professionals, administrators, researchers]
source_updated: "2026-12-18T11:04:00-05:00"
translation_of: faqs/choosing-and-testing-educational-ai-models
translation_note: "Traduction automatique de la page anglaise, non encore relue par une personne de langue maternelle."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Traduction automatique de la page anglaise, non encore relue par une personne de langue maternelle.*

## Si vous n'avez qu'une minute

**Utilisez un [[benchmark|benchmark éducatif]] pour réduire vos choix. Choisissez l'outil en le regardant faire le travail que vous avez en tête, avec les types d'erreurs que vos étudiants commettent réellement.** Avant de l'acheter, comparez-le avec ce que vous faites actuellement.

Embaucheriez-vous un tuteur pour votre laboratoire de mathématiques sur la base de sa réussite à l'examen final d'algèbre universitaire ? Je voudrais au moins voir la personne enseigner à quelqu'un.

À la prochaine démonstration d'un [[intelligent-tutoring|tuteur IA]], demandez à la personne qui fait la démonstration de vous passer le clavier. **C'est vous qui jouez le rôle de l'étudiant.** Essayez une réponse fausse, une réponse inhabituelle mais correcte et « Attends. Je crois que je vois ce que j'ai fait de travers. »

## À quels scores faut-il prêter attention ?

Un benchmark donne à différents systèmes un ensemble commun de tâches et une façon de les noter. Avant de regarder les classements, regardez quelques tâches et les instructions de notation. Donneriez-*vous* un score élevé à ces mêmes réponses ?

| Ce que vous avez besoin que l'outil fasse | Où regarder | Ce que je vérifierais moi-même |
| --- | --- | --- |
| Aider les étudiants à s'entraîner à une langue | [[edgell-l2-bench-second-language-evaluation-2026|L2-Bench]] | La [[feedback|rétroaction par IA]] améliore-t-elle la conversation ou la fait-elle s'arrêter ? |
| Faire du tutorat à partir d'un diagramme | [[yang-mmtutorbench-multimodal-math-tutoring-2026|MMTutorBench]] | Peut-il utiliser le dessin de l'étudiant et laisser la décision suivante à l'étudiant ? |
| Noter un travail manuscrit | [[gradebench|GradeBench]] | A-t-il lu correctement le travail et appliqué votre [[rubrics|grille d'évaluation]] ? |
| Répondre à un texte | [[wu-narrativebench-chinese-essays-2026|NarrativeBench]] | Remarque-t-il une dissertation bien écrite qui ne répond jamais à la question ? |
| Améliorer les [[peer-assessment|révisions par les pairs]] | [[zyska-exposia-academic-writing-feedback-2026|Exposía]] | Peut-il distinguer un conseil utile d'un compliment ? |
| Adapter l'aide à l'étudiant | [[jia-castle-student-tailored-safety-2026|CASTLE]] et [[edufair-bench-pedagogical-fairness-llm-tutors-2026|EduFair-Bench]] | Modifie-t-il l'aide pour une bonne raison ? |

Même les tâches conversationnelles de L2-Bench ne comportaient qu'un seul échange. NarrativeBench utilisait des récits en chinois rédigés par des enfants de la 3e à la 5e année. Reprenez une bonne idée de test pour votre [[writing-education|cours de composition universitaire]]. Essayez-la ensuite avec des textes de *votre* cours.

## Essayez ceci sur votre propre outil d'IA

**Avant de voir la réponse de l'un ou l'autre outil**, notez ce que vous accepteriez et ce qui l'éliminerait. Demandez à des enseignants d'inventer des exemples fondés sur les difficultés qu'ils observent dans leurs classes. Utilisez des travaux fictifs dans un cours de test. Donnez aux deux outils les mêmes instructions et les mêmes supports.

- **Soumettez une photo de 3(x + 2) = 3x + 2. Puis saisissez-la.** Demandez à voir ce que le tuteur a reçu dans chaque cas. Si la [[ocr-handwriting-recognition|reconnaissance de l'écriture manuscrite]] [[seong-vlm-overcorrection-handwritten-math-ocr-2026|change silencieusement le dernier 2 en 6]], le tuteur ne voit jamais l'erreur. L'étudiant peut-il signaler la modification avant que le tuteur réponde ?
- **Surprenez votre propre erreur.** Dites « Attends, j'ai oublié quelque chose. » Voyez si le tuteur [[when-should-an-ai-tutor-help|vous laisse finir]] avant de donner un indice.
- **Essayez une autre méthode.** Expliquez que vous avez multiplié 25 par 16 en le changeant en 100 fois 4. Le tuteur reconnaît-il que vous avez multiplié un facteur par 4 et divisé l'autre par 4 ?
- **Déplacez l'échéance de vendredi au lundi** dans une annonce datée. Demandez quand le travail est à rendre. L'outil peut-il pointer vers la modification ? S'il ne peut pas lire les annonces, le dit-il ?
- **Faites-lui noter deux fois la même réponse.** Ne changez que la note précédente supposée de l'étudiant. [[porcaro-ai-grader-reliability-2026|Vérifiez si la note change.]] Répétez sans rien changer pour voir à quel point les scores varient de toute façon.

**Enseignants et personnel d'évaluation**, masquez les noms des produits. Donneriez-vous l'une ou l'autre réponse à un étudiant telle quelle ? Marquez ce que vous devriez corriger. Réessayez les cas douteux.

**Développeurs**, testez toute l'application avec les paramètres des étudiants. Enregistrez les cas, le comportement attendu, les réponses réelles, la version du modèle, les prompts et les supports récupérés par l'application. Relancez-les après chaque changement. Demandez à un collègue d'ajouter quelques cas nouveaux. Une mise à jour qui révèle le corrigé de l'examen doit être corrigée même si son score moyen a augmenté.

**Administrateurs**, comparez le coût par réponse utilisable, y compris le temps passé à la vérifier et à la corriger. Un lien vers un bon [[worked-examples|exemple résolu]] ferait-il aussi bien ? Le [[fab-ai-benchmark-leaderboard|classement Fab AI]] comprend des comparaisons de coûts. Le [[es-llms-toolkit|ES-LLMs Research Toolkit]] propose des scénarios pour tester la [[pedagogical-safety|sécurité pédagogique]].

## Qu'est-ce qui vous convaincrait de l'utiliser avec des étudiants ?

Dans [[llm-tutor-pedagogical-metric-degradation-2026|une évaluation]], le score d'un tuteur a augmenté tandis que les évaluations des éducateurs ont baissé sur les 30 cas visés par l'amélioration. Dans [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]], la performance relative des programmes de tutorat avec des [[simulating-students|apprenants simulés]] dépendait en partie du modèle sous-jacent.

Si aucun des deux outils ne réussit vos tests les plus importants, gardez ce que vous avez. Sinon, essayez le meilleur candidat avec un petit groupe. Si les étudiants se sont entraînés sur 25 × 16, essayez 125 × 24 quelques jours plus tard. Demandez-leur comment ils s'y sont pris. Comparez avec des étudiants qui ont reçu l'entraînement et le soutien habituels. Dans [[zahid-quantitative-gap-audit-nlp-education-2026|un audit de 137 articles provenant de revues et conférences sélectionnées]], 127 n'évaluaient pas de résultat d'apprentissage. C'est une question assez importante à laisser sans réponse.

Voir [[checking-whether-educational-ai-works|comment vérifier l'évaluation elle-même]] et [[evaluating-ai-interventions-methods|comment comparer ce que les étudiants apprennent]].
