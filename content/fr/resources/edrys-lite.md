---
title: "edrys-Lite"
created: "2026-12-02T20:45:00-05:00"
updated: "2026-12-02T20:45:00-05:00"
type: resource
summary: "Une salle de classe de laboratoire à distance, open source et entièrement dans le navigateur : les étudiants rejoignent par un lien, partagent du matériel réel à une station et travaillent ensemble dans des salles, avec un serveur de développement local qui permet à un agent d'IA de construire le laboratoire et à un agent tuteur de répondre aux étudiants pendant le cours."
url: https://edrys-labs.github.io/
source_code: https://github.com/edrys-labs/edrys-Lite
author: "André Dietrich, Sebastian Zug and the edrys-labs contributors"
resource_type: [application, developer tool]
access: [free]
license: "MPL-2.0"
last_verified: "2026-12-01"
foundations: [learning-design]
pedagogy: [active-learning, experiential-learning]
technology: [simulation, llm]
audience: [instructors, software developers]
level: [higher ed, k 12]
confidence: high
connected_resources: [liascript]
translation_of: resources/edrys-lite
source_updated: "2026-12-01T18:30:00-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

**edrys-Lite** est une salle de classe de laboratoire à distance qui fonctionne entièrement dans le navigateur. Un [[teacher-role|enseignant]] écrit un cours sous forme de fichier `lab.yml` qui nomme ses salles, ses stations et ses modules ; les étudiants ouvrent un lien, et celui qui occupe la station partage du matériel réel — un Arduino, un robot, un instrument série — avec tous les occupants de la salle par une connexion pair à pair. Rien à installer sur un serveur, ni base de données, ni compte : l'identité est une paire de clés générée dans le navigateur, et l'état du cours est synchronisé par un CRDT, si bien que deux étudiants qui modifient le même code ne s'écrasent pas mutuellement.

Là où un réseau bloque WebRTC, le cours peut se rabattre sur un relais WebSocket, qui est la seule brique d'infrastructure qu'un établissement puisse avoir à héberger lui-même.

## Ce que vous pouvez en faire

Une **station** est un onglet de navigateur relié à du matériel. Une **salle** regroupe des étudiants et peut être déplacée, scindée en sous-groupes ou verrouillée pour que seul l'enseignant déplace les personnes d'une salle à l'autre. Un **module** est un volet — un éditeur, un terminal, un traceur série, une surface vidéo, un quiz — et les modules dialoguent entre eux par une petite API temps réel, de sorte que les mesures d'une station peuvent apparaître dans le graphique d'un étudiant et que le code d'un étudiant peut s'exécuter sur la carte de la station. Le projet fournit une bibliothèque de modules et de modèles de travaux pratiques : systèmes embarqués pour un cours de la TU Bergakademie Freiberg, robotique ROS2, un projet de départ web-serial, un modèle Arduino Alvik.

Cela en fait un [[virtual-labs|laboratoire à distance]] pour les classes qui disposent réellement de matériel, mais pas en quantité suffisante, plutôt qu'un [[simulation|simulateur]]. L'appareillage reste réel ; ce qui passe en ligne, c'est le banc, la file d'attente et la salle.

### Les deux agents

Le projet a ajouté une couche d'IA fin 2026, et les deux agents sont délibérément asymétriques.

**Un agent enseignant** s'exécute dans le serveur de développement local (`edrys-dev`) et c'est votre propre agent de codage — Claude Code ou Copilot — relié par MCP. Il modifie `lab.yml` et vos modules depuis un panneau de discussion ancré à côté du cours en direct, et il peut lire le cours en cours d'exécution : salles, utilisateurs, quel module a envoyé quel message, et les erreurs de votre propre code. Un bouton « Exécuter » relié à personne devient visible sous la forme d'un message qui n'est jamais arrivé, plutôt que d'une supposition tirée de la configuration.

**Un [[pedagogical-agent|agent tuteur]]** est proposé aux étudiants par un bouton dans la barre du cours. Il répond aux questions sur le laboratoire dans la langue de l'étudiant, en donnant des indices plutôt que des solutions, et lit le `lab.yml` courant ainsi que ce que partagent les modules de la salle de cet étudiant. Un `tutor.md` placé à côté du fichier du laboratoire le guide — « la tâche 2 porte sur les valeurs de délai, ne donne pas les chiffres » — et les étudiants ne reçoivent jamais ce fichier.

Chaque question lance un processus séparé, sans outils, sans serveurs MCP et sans aucun de vos réglages, dans un dossier vide, si bien qu'un étudiant ne peut atteindre ni vos fichiers ni votre shell par le tuteur. Pour les agents dépourvus d'un unique interrupteur « sans outils », le serveur désactive chaque outil et écarte de toute façon toute réponse qui en a utilisé un. Des limites de débit s'appliquent par étudiant et par heure, ainsi que par classe, la discussion est chiffrée entre le navigateur et l'onglet de l'enseignant, et les étudiants sont informés qu'une IA répond et que l'enseignant peut lire la conversation.

## À qui cela s'adresse

Les cours qui possèdent déjà l'appareillage et ne peuvent pas y asseoir tout le monde : systèmes embarqués, robotique, contrôle et instrumentation, et la version scolaire du même problème, où un seul Arduino sert une classe. C'est aussi pour les développeurs qui veulent construire des modules de travaux pratiques plutôt qu'une plateforme : les modules sont des composants web ordinaires, et le fichier du cours est un court document YAML.

## Remarques et réserves

Le logiciel est gratuit sous licence Mozilla Public License 2.0. **Les agents ne sont pas gratuits de la même manière** : chaque question consomme du crédit sur le compte auquel l'agent est connecté, et répondre à une classe avec un forfait personnel Claude ou [[generative-ai|ChatGPT]] peut enfreindre ses conditions, si bien qu'une classe a besoin d'une clé d'API. Le tuteur exige Node.js 20 ou plus récent et un agent de codage local, ce qui signifie que la machine de l'enseignant fait partie de la salle de classe : l'onglet doit rester ouvert pendant que les étudiants travaillent.

Les limites sont honnêtes. Le tuteur ne voit ni l'écran ni le terminal d'un étudiant, il lui demande donc de coller la sortie. `tutor.md` n'est pas un coffre à secrets, car un étudiant déterminé peut amener le tuteur à le répéter. Les deux agents se trompent, et le projet le dit : essayez d'abord le laboratoire comme étudiant dans un second navigateur, lisez le code écrit par un agent avant qu'il ne s'exécute sur une station, et surveillez les questions pendant les premières séances.

La plateforme est décrite dans un chapitre de congrès : Dietrich, Zug, Aubel and Hyadi (2026), *Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*, in Auer et al. (eds), Smart Technologies for an All-Electric Society (STE 2025), Springer, pp. 83–95, [https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8). Ce chapitre n'est pas en accès libre, donc tout ce qui précède provient de la documentation, des dépôts et du blog du projet ; son résumé décrit la même architecture — WebRTC pour le transport, Yjs pour l'état distribué, la conception sans serveur argumentée comme scalabilité et résilience, et le partage de modules comme REL.

## Pourquoi il a sa place aux côtés des laboratoires virtuels et à distance

C'est une mise en œuvre concrète de la configuration que la littérature ne cesse de décrire et construit rarement : appareillage réel, accès à distance, plusieurs étudiants sur un même banc, aucun serveur à maintenir. Il porte aussi la [[pedagogy|pédagogie]] de la même manière qu'un banc de laboratoire — le travail de conception se trouve dans le fichier du cours et les tâches, pas dans la plateforme —, ce qui est précisément la lacune que la [[meta-analysis-systematic-review|revue de portée]] sur les laboratoires à distance nomme. Et il place l'assistance par [[llm|LLM]] là où cette littérature est la plus mince, à l'intérieur de la séance de laboratoire plutôt qu'à côté, avec une séparation explicite entre l'agent qui construit et l'agent qui aide.
