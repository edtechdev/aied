---
title: "OCR et reconnaissance de l'écriture manuscrite"
created: "2026-12-19T13:30:44-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
confidence: medium
technology: [multimodal, intelligent-tutoring, cognitive-diagnosis]
assessment: [automated-assessment, assessment-validity, academic-integrity, feedback]
ethics: [accessibility, assistive-technology, privacy]
methods: [benchmark]
connected_concepts: [multimodal, automated-assessment, assessment-validity, cognitive-diagnosis, intelligent-tutoring, math-education, accessibility, academic-integrity, privacy]
connected_articles: [seong-vlm-overcorrection-handwritten-math-ocr-2026, hans-handwritten-answer-sheet-parsing-2026, gao-homework-in-the-wild-mllm-perception-2026, chowdhury-rubric-grading-handwritten-programming-2026, sun-edu-circuit-hw-handwritten-solutions-2026, llm-cognitive-diagnosis-handwritten-math, visual-access-proactive-ai-tutoring-handwritten-math-2026, penquiry-pen-based-llm-qa-2026, wright-transcription-not-generation-2026, genai-cybersecurity-ocr-multimodal-instruction-2025]
connected_faqs: [choosing-and-testing-educational-ai-models, ai-grading-fairness-reliability, ai-diagnosing-student-misconceptions, developing-ai-tutor, when-should-an-ai-tutor-help, ai-disabled-neurodivergent-learners, ai-monitoring-student-data]
translation_of: "concepts/ocr-handwriting-recognition"
source_updated: "2026-12-18T11:04:00-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

> **La reconnaissance optique de caractères (OCR)** transforme l'image d'un texte en texte que vous pouvez rechercher, modifier ou faire lire à voix haute. **La reconnaissance de l'écriture manuscrite** permet aux étudiants de travailler sur papier ou sur un tableau blanc numérique et d'obtenir une [[feedback|rétroaction]] sans avoir à retaper ce qu'ils ont écrit. Si le logiciel rate un signe moins, un [[intelligent-tutoring|tuteur IA]] peut passer les dix minutes suivantes à expliquer une erreur que l'étudiant n'a jamais commise. Il peut aussi [[seong-vlm-overcorrection-handwritten-math-ocr-2026|corriger une erreur en la recopiant]] et manquer l'occasion d'aider. **Avant d'agir sur un commentaire ou une note, vérifiez ce que le logiciel a lu.**

## Questions à examiner

- Un étudiant écrit **3(x + 2) = 3x + 2**. Vous le photographiez et demandez à un outil d'IA de le recopier exactement. Quelle expression prédisez-vous voir apparaître à droite ? Essayez.
- Vous et l'IA attribuez la même note à un étudiant sur un problème qui vaut dix points. Qu'est-ce qui vous convaincrait que vous avez accordé des points pour le même travail ?
- Un étudiant barre une réponse et en écrit une autre au-dessus. Quelles parties voudriez-vous voir si vous corrigiez la réponse ? Et si vous cherchiez à comprendre comment l'étudiant a appris à résoudre le problème ?
- Un étudiant peut écouter un chapitre numérisé à l'aide d'un lecteur d'écran. Comment vérifieriez-vous que le logiciel lit les deux colonnes dans le bon ordre ?

## Introduction

Supposons que vous demandiez à un collègue de retaper les réponses manuscrites de vos étudiants pour pouvoir les corriger sans voir l'écriture de qui que ce soit. À mi-parcours, vous découvrez que votre collègue a corrigé certaines des réponses. Combien de temps supplémentaire consacreriez-vous à affiner votre [[rubrics|grille d'évaluation]] ?

Revenez sur **3(x + 2) = 3x + 2**. Si le logiciel remplace le membre de droite par **3x + 6**, il a bien traité l'algèbre mais manqué la réponse de l'étudiant. Pourquoi un tuteur demanderait-il à l'étudiant de revoir la propriété de distributivité alors que le travail qu'il a reçu montrait que l'étudiant l'appliquait correctement ?

[[seong-vlm-overcorrection-handwritten-math-ocr-2026|Seong et ses collègues]] ont rencontré ce problème lorsqu'ils ont demandé à 15 [[multimodal|modèles vision-langage]] de transcrire des [[math-education|mathématiques]] manuscrites. Même des consignes explicites de laisser les erreurs telles quelles n'ont guère permis de le résoudre. Une transcription peut correspondre à presque tous les caractères d'une page et pourtant perdre le seul caractère qu'il fallait voir.

## Que doit lire le logiciel ?

Vous rencontrerez peut-être le terme **reconnaissance de texte manuscrit (HTR)** pour désigner la conversion de l'écriture manuscrite en texte. Lire une feuille de réponses implique au moins trois décisions, même lorsque l'écriture est parfaitement lisible.

- **Reconnaître les marques.** S'agit-il d'un signe moins, d'une barre de fraction ou d'un trait tracé par l'étudiant sur une réponse ?
- **Déterminer ce qui va avec quoi.** La barre de fraction s'étend-elle sous toute l'expression ? À quelle question répond le travail dans la marge ? Où pointe la flèche ?
- **Décider de ce qu'il faut conserver.** L'étudiant a-t-il remplacé la réponse ou ajouté une étape ? Le commentaire au crayon est-il de l'étudiant, d'un camarade ou de l'enseignant ?

Ces décisions dépendent en partie de ce que vous prévoyez faire du résultat. [[hans-handwritten-answer-sheet-parsing-2026|Wu et ses collègues]] ont marqué l'emplacement des effacements, des réponses barrées et des réécritures dans plus de 5 000 images de réponses en mathématiques d'élèves de huitième année. Supprimer une réponse barrée peut rendre la réponse finale plus facile à lire. Si vous avez demandé aux étudiants de trouver et de corriger leurs propres erreurs, vous venez de supprimer une partie des preuves que vous aviez demandées.

Certaines applications extraient le texte et le transmettent à un autre programme. D'autres envoient directement l'image à un [[multimodal|modèle multimodal]]. Avec l'**encre numérique**, une application peut enregistrer des traits de stylo individuels au fur et à mesure de l'écriture. La photo d'une solution terminée peut vous laisser deviner laquelle de deux lignes est apparue en premier. Un enregistrement peut vous montrer la séquence. Avez-vous besoin d'autant d'informations pour répondre à la question de l'étudiant ?

## Quand la reconnaissance aide-t-elle ?

**Rendre une lecture accessible.** Si vous disposez encore du document source accessible, partagez-le. Si tout ce que vous avez est une numérisation et que vous ne pouvez pas y sélectionner un mot, essayez l'OCR. Écoutez ensuite le résultat. Le lecteur d'écran s'interrompt-il au milieu d'une phrase dans la première colonne pour lire jusqu'à la deuxième ? Vérifiez aussi les titres, les tableaux et les équations. Le [guide du W3C pour vérifier les PDF numérisés](https://www.w3.org/WAI/WCAG22/Techniques/pdf/PDF7) propose plusieurs façons de tester l'ordre de lecture. Le fait de pouvoir rechercher dans le document ne dit que très peu de choses sur l'[[accessibility|accessibilité]] du reste du document.

**Poser une question difficile à taper au clavier.** Essayez de décrire une courbure particulière sur l'une des quatre courbes d'un graphique. Combien de temps cela vous a-t-il pris ? Dans [[penquiry-pen-based-llm-qa-2026|Penquiry]], les étudiants pouvaient utiliser un stylo pour pointer la partie du support sur laquelle portait leur question. Dans un laboratoire de cybersécurité, [[genai-cybersecurity-ocr-multimodal-instruction-2025|Patel et ses collègues]] ont constaté que l'extraction du texte d'une diapositive fonctionnait bien pour des consignes riches en texte. Un modèle capable aussi de voir la diapositive traitait mieux les contenus visuellement complexes.

**Obtenir de l'aide pendant qu'on travaille sur papier.** [[visual-access-proactive-ai-tutoring-handwritten-math-2026|Kotalwar et ses collègues]] ont donné à un [[intelligent-tutoring|tuteur IA]] une vue caméra d'un travail de mathématiques manuscrit. Le tuteur a alors vérifié plus souvent le travail des étudiants. Dans cette expérience avec 117 adultes, les chercheurs n'ont trouvé aucune différence statistiquement significative dans les scores aux tests ultérieurs entre les groupes avec et sans vue caméra. Le fait de voir le travail change ce que fait le tuteur. Savoir si les étudiants apprennent davantage est une autre question.

## L'étudiant a-t-il laissé la réponse vide ?

Dans une prépublication portant sur 48 examens manuscrits de programmation, [[chowdhury-rubric-grading-handwritten-programming-2026|Chowdhury et ses collègues]] ont constaté qu'un système omettait ou plaçait mal **13 % des réponses** lorsqu'il convertissait les copies en texte. Certaines réponses se retrouvaient sous la mauvaise question. Pensez à ce qui se passe si le logiciel attribue un zéro pour une réponse vide et ne signale que les cas où il ne sait pas combien de points accorder.

Et si les [[automated-assessment|notes automatisées]] correspondaient aux vôtres ? [[sun-edu-circuit-hw-handwritten-solutions-2026|Sun et ses collègues]] ont comparé les transcriptions et les notes de plus de 1 300 solutions manuscrites de problèmes de circuits. Un modèle pouvait mal lire une étape et obtenir quand même la bonne note si les règles de notation n'accordaient pas de points à cette étape. Supposons maintenant que vous utilisiez le même système pour donner une [[feedback|rétroaction]] sur la façon de résoudre le problème. Cette étape pourrait bien être exactement ce dont vous aviez besoin de discuter.

C'est une question de [[assessment-validity|validité de l'évaluation]]. Quelle confiance devriez-vous accorder à une conclusion sur le raisonnement d'un étudiant lorsque les preuves qui la soutiennent ont pu changer en chemin vers le correcteur ?

## Essayez ceci avec votre propre outil d'IA

Composez trois versions du même problème. Rédigez une solution correcte. Dans la deuxième, commettez une erreur plausible. Dans la troisième, barrez cette erreur et corrigez-la. Gardez une copie de chacune. Utilisez un compte d'essai avec les mêmes paramètres que vos étudiants.

1. Soumettez chaque version sous forme de photo. Comparez le travail affiché par l'outil avec l'original. Si vous ne pouvez pas voir ce que le correcteur a utilisé, dites-le lorsque vous rapportez les résultats. Un chatbot peut produire une transcription différente lorsque vous lui demandez de recopier le travail séparément.
2. Saisissez le même travail sous forme de texte, erreurs comprises. Si la réponse change, répétez les deux essais. Vérifiez à quelle fréquence la réponse change même lorsque vous soumettez exactement la même chose.
3. Essayez une photo prise en biais, une marque de crayon pâle et une réponse qui se poursuit au verso. Ne changez qu'une chose à la fois. Quel changement aurait coûté des points à un étudiant ?

Quelle différence une photo peut-elle faire ? Dans la prépublication [[gao-homework-in-the-wild-mllm-perception-2026|Homework in the Wild]], la précision de 15 modèles a chuté en moyenne de **34 points de pourcentage** lorsque les chercheurs ont remplacé des problèmes numériques propres par des photos que les étudiants avaient prises des mêmes problèmes. C'est une différence de précision de résolution de problèmes sur un [[benchmark|référentiel]]. Elle englobe des difficultés comme la séparation des questions imprimées d'avec les annotations des étudiants.

Supposons qu'un étudiant écrive **−(x + 2) = −x + 2**. Où commenceriez-vous à chercher le problème ? Les quatre premières questions ci-dessous portent sur la séance de tutorat. Pour répondre à la dernière, donnez à l'étudiant une nouvelle occasion de travailler de façon autonome.

| Élément à vérifier | Question à poser |
| --- | --- |
| Reconnaissance | Le système a-t-il conservé les deux signes moins et le signe plus à droite ? |
| Interprétation | A-t-il lu le premier signe moins comme s'appliquant à tout ce qui est entre parenthèses ? |
| Diagnostic | Quelle preuve permettrait de distinguer une faute de copie d'une incompréhension des nombres négatifs ? |
| Réponse | L'indice a-t-il donné à l'étudiant une chance de trouver et de réparer l'erreur ? |
| Apprentissage | L'étudiant pourra-t-il demain simplifier −(y − 3) sans indice ? |

Même une copie parfaite laisse place à un mauvais [[cognitive-diagnosis|diagnostic]]. Dans [[llm-cognitive-diagnosis-handwritten-math|MathCog]], les modèles tiraient parfois des conclusions sur les compétences des étudiants à partir de très peu de preuves, citant même des étapes qui n'étaient pas là. Essayez de demander à l'étudiant : « Comment es-tu passé de cette ligne à la suivante ? »

## Implications pour la pratique

- **Enseignants.** Vérifiez l'original avant d'attribuer un zéro pour un travail manquant. Dites aux étudiants comment signaler une réponse mal lue et qui l'examinera. Si le système a perdu la réponse d'un étudiant, vérifiez cette question sur les autres copies. Ne demandez pas à chaque étudiant de découvrir le problème et de présenter un recours séparé.

- **Étudiants.** Si le tuteur commence à expliquer une étape que vous n'avez jamais faite, trouvez la première ligne où sa copie diffère de la vôtre. Signalez la différence. Si une note est en jeu, demandez à l'enseignant de comparer le travail soumis avec la copie utilisée par le correcteur.

- **Concepteurs pédagogiques et responsables du développement professionnel des enseignants.** Remettez à vos collègues une numérisation et le texte extrait. Faites réagir la moitié du groupe à chaque version avant de comparer les notes. Quels commentaires devriez-vous retirer ? Recommencez avec un tableau de laboratoire ou un paragraphe dans lequel le logiciel a supprimé le mot *not*.

- **Développeurs de logiciels éducatifs.** Permettez aux étudiants de vérifier le travail reconnu avant de le soumettre. Rendez les corrections possibles au clavier et avec une [[assistive-technology|technologie d'assistance]]. Montrez aux relecteurs l'original à côté de la transcription. Donnez des codes distincts à « impossible à lire » et « laissé vide ». Orientez le travail illisible vers une personne avant de le noter. Gardez les corrections proposées séparées de la réponse soumise.

- **Administrateurs.** Demandez aux fournisseurs de faire la démonstration du processus avec les appareils, les langues, les écritures et les types de travaux que vos étudiants utilisent. Découvrez qui doit numériser à nouveau le travail ou le retaper et combien de temps cela prend. Offrez une autre voie de soumission et un moyen de faire un recours.

- **Enseignants et développeurs.** Pour protéger la [[privacy|vie privée des étudiants]], permettez aux étudiants de ne partager que le problème pour lequel ils ont besoin d'aide. Expliquez ce qui est conservé, qui peut le rejouer et quand c'est supprimé. Une demande d'aide sur une seule ligne exige rarement l'enregistrement de toute la séance d'étude.

## Idées fausses courantes

**« Si la réponse de l'étudiant est fausse à l'écran, elle doit être fausse sur papier. »** Regardez d'abord le travail soumis. Un signe moins pâle peut disparaître sur une photo. Un modèle peut aussi en insérer un. Si vous ne pouvez pas dire lequel s'est produit, demandez à l'étudiant de vous expliquer la démarche étape par étape avant de proposer plus d'exercices.

**« Une meilleure grille d'évaluation réglera la question. »** Une [[rubrics|grille d'évaluation]] peut préciser combien de points vaut une explication. Elle ne peut pas récupérer l'explication au verso de la feuille. Essayez de noter une copie vérifiée de la réponse, puis la copie du logiciel, avec les mêmes règles de notation. Une différence dans les notes vous donne une raison de vérifier la transcription avant de réviser les critères.

**« Exiger un travail manuscrit retire l'IA du devoir. »** Essayez de photographier votre propre devoir et de demander une solution à un outil d'IA. Une copie manuscrite vous indique comment la réponse a été enregistrée. Demandez aux étudiants d'expliquer un choix qu'ils ont fait ou d'adapter leur solution lorsque vous changez une condition.

**« Le syllabus interdit l'IA, donc les étudiants ne peuvent pas utiliser l'OCR. »** [[wright-transcription-not-generation-2026|Wright soutient]] qu'une politique d'[[academic-integrity|intégrité académique]] devrait distinguer la conversion du travail de l'étudiant vers un autre format du fait de fournir les idées ou la solution. Précisez la différence pour la tâche. Par exemple : « Vous pouvez convertir votre explication manuscrite en texte et corriger les éventuelles erreurs de copie. Choisissez les preuves et rédigez l'explication vous-même. » Vérifiez que les étudiants peuvent désactiver les suggestions et les réécritures sans perdre la fonction de transcription.
