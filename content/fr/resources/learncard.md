---
title: "LearnCard"
created: "2026-12-13T14:30:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "Un portefeuille, un SDK et un réseau open source pour les W3C Verifiable Credentials, avec une CLI et une compétence d'agent pour émettre des badges, et un connecteur MCP qui permet à Claude ou ChatGPT de lire les titres d'un apprenant et d'enregistrer des résumés de séance comme dossiers vérifiables."
url: https://learncard.com/
source_code: https://github.com/learningeconomy/LearnCard
author: "Learning Economy Foundation"
author_url: https://www.learningeconomy.io/
resource_type: [application, developer tool, agent skill]
access: [free]
license: "MIT (LearnCard SDK and app)"
last_verified: "2026-12-13"
foundations: [learner-identity]
technology: [open-source, edtech-platform]
audience: [learners, instructors, administrators, software developers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/learncard
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
source_updated: "2026-12-16T03:20:22-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
connected_concepts: [learner-identity, open-source, edtech-platform]
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

**LearnCard** est la tentative open source de la Learning Economy Foundation pour un [[learner-identity|dossier d'apprentissage portable]] qui soutient [[lifelong-learning|l'apprentissage tout au long de la vie]], que l'apprenant détient plutôt que l'établissement : une application portefeuille sur le web, iOS et Android, plus un SDK et un réseau pour émettre des W3C Verifiable Credentials, le plus souvent des Open Badges 3.0, afin qu'un badge obtenu dans un système puisse être vérifié dans un autre sans appeler l'émetteur.

## Ce que vous pouvez en faire

**Émettez un titre à quiconque possède une adresse e-mail.** Le flux est émetteur → titre → détenteur → vérificateur. `send()` livre à un profil, un DID, ou un e-mail ou téléphone via une Universal Inbox qui remet au destinataire un lien de revendication ; à la revendication, le titre est stocké chiffré sous un DID que le détenteur contrôle. L'émetteur peut marquer le statut d'un titre mais ne peut pas accéder à la copie des données du détenteur.

**Donnez à un assistant IA le dossier réel de l'apprenant.** Le connecteur MCP à `https://mcp.learncard.ai/` permet à Claude (Pro ou supérieur) ou à ChatGPT (Plus ou supérieur) de lire les titres d'un apprenant avec son consentement, afin que le tutorat s'appuie sur ce que la personne a démontrablement fait — et d'enregistrer un résumé de séance comme titre vérifiable. L'apprenant approuve l'accès à la connexion et peut le révoquer.

**Construisez avec, depuis un agent.** `npx @learncard/cli skill install` écrit une compétence LearnCard dans un projet Claude Code, Cursor ou Codex, et la documentation publie `llms.txt`, `llms-full.txt` et n'importe quelle page en `.md`. La CLI renvoie une ligne JSON par commande, refuse les écritures sans `--write`, et la consigne aux agents est sans ambiguïté : rester sur `--network staging`, ne jamais demander en interactif, ne jamais afficher la graine.

**Utilisez les parties [[open-source|open source]] sans les parties hébergées.** Le portefeuille, le SDK et les composants réseau tiennent dans un seul dépôt MIT ; la plateforme sœur, LearnCloud, est un service LER hébergé.

## À qui cela s'adresse

Aux services de scolarité, aux concepteurs de programmes et aux équipes de [[edtech-platform|plateforme]] qui veulent des micro-certifications portables ; aux développeurs qui construisent des tuteurs ou des tableaux de bord sur des dossiers d'apprenants ; aux apprenants qui veulent un seul portefeuille à travers écoles, clubs et employeurs.

## Remarques et réserves

Les fonctions tournées vers l'IA reposent sur des offres de conversation payantes, et le connecteur ne lit un portefeuille que si l'apprenant l'autorise. Émettre en production est une action réelle : la documentation de l'agent indique qu'un envoi ne peut être rappelé, et la graine dans le `.env` d'un dossier constitue toute l'autorité de l'émetteur, si bien que la règle « staging d'abord » de la CLI n'est pas une formalité. Les badges numériques ont un long historique de faible adoption, et un format standard résout la vérification, pas la question de savoir si quiconque vérifie.

La même fondation gère LearnCloud, ScoutPass (le portefeuille du World Scouting, qui aurait émis plus de 70,000 badges lors de sa première semaine), SuperSkills! avec la LEGO Foundation, Metaversity, le Skills Bridge et l'Internet of Education.

## Concepts liés

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
