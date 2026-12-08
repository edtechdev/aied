---
title: "NowComment"
created: "2026-11-12T11:22:00-05:00"
updated: "2026-11-13T20:20:00-05:00"
type: resource
summary: "Une plateforme d'annotation gratuite avec compte où la discussion filaire s'attache à des phrases, des régions d'image et des horodatages vidéo précis, et où des « partenaires de réflexion IA » fondés sur OpenAI peuvent rédiger une réponse sur un passage sélectionné que l'étudiant modifie avant de publier."
url: https://nowcomment.com/
author: "Paul Allison"
author_url: https://youtube.com/@paulallison
resource_type: [application, collection of activities]
access: [free with account]
last_verified: "2026-11-12"
foundations: [ai-literacy, human-ai-collaboration]
pedagogy: [collaborative-learning, student-ai-interaction]
assessment: [peer-assessment, ai-feedback-quality, formative-assessment]
audience: [instructors, learners, faculty developers]
level: [k 12, higher ed]
translation_of: resources/nowcomment
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-12"
    agent: hermes-agent
connected_concepts: [collaborative-learning, peer-assessment, ai-feedback-quality, formative-assessment, human-ai-collaboration, student-ai-interaction]
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

NowComment transforme un texte, une image ou une vidéo en surface de discussion : les commentaires sont organisés en fils contre la phrase, le paragraphe, la région d'image ou l'horodatage exact auxquels ils répondent, si bien qu'une conversation de classe reste ancrée dans les preuves au lieu de dériver en fil de commentaires. Ce qui le distingue d'un simple outil d'annotation, c'est la couche IA que le mainteneur a intégrée à cette même surface — un [« partenaire de réflexion » fondé sur OpenAI](https://nowcomment.com/) peut être interrogé sur un passage que le lecteur a sélectionné, et le résultat arrive comme un brouillon modifiable plutôt que comme la réponse.

## Ce que vous pouvez en faire

Téléversez un document, invitez des lecteurs, et tout passage sélectionné peut porter plusieurs conversations, affichées dans une colonne latérale ou en ligne. Par-dessus, les fonctions IA sont la raison de s'y intéresser maintenant. **Demander à l'IA** sur une phrase ou un paragraphe double-cliqué ouvre un sélecteur de partenaire : le lecteur choisit un *GPT Thinking Partner*, écrit une question, ajoute une note facultative sur le lecteur, et peut **Resoumettre** à plusieurs reprises jusqu'à ce que la sortie soit utile. La réponse est ensuite modifiée sur place avant d'être publiée, ce qui fait de l'étudiant un coauteur du texte IA plutôt que son transmetteur. Un répertoire de partenaires validés côtoie ceux construits par les utilisateurs, et les matériels d'aide du site incluent des guides d'[[prompt-engineering|invite]] qui amènent l'assistant à demander au lecteur de planifier une révision plutôt que d'en produire une. Un motif compagnon de *GPT Dialogue Notebook* recueille des journaux écrits hebdomadaires ainsi que les lectures, images et vidéos auxquelles ils se rattachent, avec la [[privacy|confidentialité]] réglée par document, afin que le dialogue IA s'accumule sur un semestre au lieu de repartir à zéro à chaque session. Les [[learning-analytics|analyses intégrées]] comptent les commentaires et les visites par document et s'exportent en CSV.

La boucle d'annotation elle-même est une conception d'[[collaborative-learning|apprentissage collaboratif]] au sens ancien : les lecteurs répondent aux mêmes preuves, et le fil enregistre qui a dit quoi à propos de quelle phrase. Comme les réponses peuvent être celles de pairs ou de l'IA, elle fonctionne aussi comme surface d'[[peer-assessment|évaluation par les pairs]] à faible enjeu, et les invites des partenaires peuvent viser les qualités d'un [[ai-feedback-quality|retour par IA utile]] plutôt que des réponses.

## À qui cela s'adresse

Aux enseignants qui mènent une lecture attentive, une étude de documents ou une analyse de médias dans le [[k-12|primaire-secondaire]] ou le [[higher-ed|supérieur]], et aux développeurs pédagogiques qui veulent que les étudiants négocient un texte avec un assistant au grand jour plutôt que dans une fenêtre de chat privée. Le mainteneur, Paul Allison, enregistre régulièrement des démonstrations et des exemples de classe sur [sa chaîne YouTube](https://youtube.com/@paulallison), dont une série sur les partenaires de réflexion IA dans les classes de rédaction, ce qui est la façon pratique de voir le flux de travail du partenaire avant d'y engager une classe.

## Remarques et réserves

Les comptes sont gratuits, et les documents peuvent être publics ou partagés avec un groupe invité. Les partenaires IA fonctionnent sur des [[llm|grands modèles de langage]] OpenAI, si bien que les passages et questions sélectionnés quittent l'hébergement de la plateforme et relèvent des conditions de ce fournisseur — un district devrait lire l'accord de traitement des données avant de l'utiliser avec des mineurs. La sortie est plafonnée par une limite de jetons que le site dit encore élargir, le répertoire de partenaires est derrière une connexion, et les surfaces IA sont une partie du produit qui évolue vite : traitez toute capacité décrite ici comme l'état du site en novembre 2026, non comme un ensemble de fonctionnalités stabilisé.
