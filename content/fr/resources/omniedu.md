---
title: "OmniEdu"
created: "2026-11-29T11:25:55-05:00"
updated: "2026-11-29T11:25:55-05:00"
type: resource
summary: "Modèles de fondation ouverts K–12 à 4B, 9B et 27B, publiés avec le mélange d'instructions, le pipeline de données, la configuration d'ajustement fin et une boîte à outils d'évaluation."
url: https://github.com/haolpku/Omni-Edu
source_code: https://github.com/haolpku/Omni-Edu
author: "Hao Liang, Qihan Lin, Meiyi Qiang, Linzhuang Sun, Hengyi Feng, Mingrui Chen, Sizhe Qiu and Wentao Zhang"
resource_type: [developer tool, dataset or benchmark]
access: [free]
license: "Apache-2.0 for the code; model weights and third-party datasets keep their own licenses"
last_verified: "2026-11-29"
technology: [llm-training-and-fine-tuning, open-source, intelligent-tutoring, multimodal]
foundations: [curriculum-design]
pedagogy: [scaffolding]
methods: [benchmark, ai-ed-evaluation]
level: [k 12]
audience: [instructors, researchers, software developers]
confidence: high
connected_concepts: [llm-training-and-fine-tuning, open-source, curriculum-design, intelligent-tutoring, scaffolding, multimodal, benchmark]
connected_articles: [omniedu-open-educational-foundation-models-2026]
contributors: [editor]
translation_of: resources/omniedu
source_updated: "2026-11-29T02:30:00-05:00"
translation_note: "Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
connected_videos: [omniedu-explained]
---

*Cette page est une traduction automatique de la page anglaise, non relue par un locuteur natif.*

**OmniEdu** est le versant publié de [[omniedu-open-educational-foundation-models-2026|l'article OmniEdu]] : trois modèles K–12 de 4B, 9B et 27B sur des bases Qwen, publiés avec le mélange d'instructions de 69 999 exemples, le pipeline en six étapes qui l'a produit, la configuration d'ajustement fin et une boîte à outils d'évaluation. L'article rapporte les scores des modèles ; le dépôt est ce qui permet à un laboratoire ou à un district de les héberger et de les réentraîner.

## Ce que vous pouvez en faire

Exécutez vous-même l'une des trois échelles. Les poids BF16 totalisent 8.46, 17.53 et 50.96 GiB en safetensors, et les versions FP8 réduisent le téléchargement de 37–44% (5.14, 11.09 et 28.30 GiB), une version Pro de novembre 2026 ajoutant des versions GGUF pour l'inférence locale. Le dépôt fournit une recette vLLM pour un point de terminaison compatible OpenAI avec un contexte de 32 768 tokens et la réflexion désactivée, l'entraînement ayant utilisé un gabarit sans réflexion. Un paquet Python `omniedu` encapsule le chat, l'entrée d'images, les consignes pédagogiques propres à une tâche, les exécutions par lots JSONL et une suite d'évaluation couvrant douze référentiels éducatifs et généraux, avec une notation des réponses ouvertes. Le mélange d'instructions se charge depuis Hugging Face sous `core_v6_full_system_prompted`, et `data_preparation/` ainsi que `training/` contiennent le pipeline et la configuration LLaMA-Factory derrière l'exécution d'[[llm-training-and-fine-tuning|ajustement fin]] sur tous les paramètres.

## À qui cela s'adresse

Aux enseignants et aux chercheurs qui veulent une base de référence K–12 reproductible qu'ils peuvent inspecter plutôt qu'un appel d'API ; aux développeurs qui construisent une couche de [[intelligent-tutoring|tutorat intelligent]] ou d'[[scaffolding|étayage]] sur des poids qu'ils hébergent eux-mêmes ; et aux équipes qui étudient la conception de la supervision, puisque chaque exemple du mélange est étiqueté par capacité plutôt que par matière ou par source.

## Remarques et réserves

Le code est sous Apache-2.0 ; les poids ainsi que chaque jeu de données et chaque référentiel tiers conservent leurs propres licences, si bien qu'un déploiement commercial demande sa propre revue. Un téléchargement FP8 plus petit ne garantit pas une mémoire de service plus faible — Transformers peut décompresser les poids FP8 par blocs au chargement, ce qui explique que le dépôt renvoie à vLLM pour ce format, et la tour de vision reste non quantifiée. Les auteurs affirment que les scores de [[benchmark|référentiel]] n'établissent pas de [[learning-gains|gains d'apprentissage]] en classe et que les sorties exigent une revue par un enseignant avant tout usage lourd de conséquences. Leurs propres résultats sont inégaux : un modèle propriétaire mène encore le taux de victoire à l'étayage, et le diagnostic de l'état des connaissances plafonne près de 54%.
