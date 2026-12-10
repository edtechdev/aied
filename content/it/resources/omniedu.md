---
title: "OmniEdu"
created: "2026-11-29T11:40:29-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Modelli di base aperti per la K-12 da 4B, 9B e 27B, rilasciati con la miscela di istruzioni, la pipeline dei dati, la configurazione di fine-tuning e un toolkit di valutazione."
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
connected_videos: [omniedu-explained]
contributors: [editor]
translation_of: resources/omniedu
source_updated: "2026-11-29T02:30:00-05:00"
translation_note: "*Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.*"
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


**Traduzione automatica della pagina in inglese, non ancora rivista da una persona di madrelingua.**

**OmniEdu** è la parte rilasciata di [[omniedu-open-educational-foundation-models-2026|il paper OmniEdu]]: tre modelli per la K-12 da 4B, 9B e 27B su backbone Qwen, pubblicati insieme alla miscela di istruzioni da 69.999 esempi, alla pipeline in sei fasi che l'ha prodotta, alla configurazione di fine-tuning e a un toolkit di valutazione. Il paper riporta i punteggi dei modelli; il repository è ciò che permette a un laboratorio o a un distretto di ospitarli e riaddestrarli.

## Che cosa puoi farci

Esegui tu stesso ognuna delle tre scale. I pesi BF16 totalizzano 8,46, 17,53 e 50,96 GiB in safetensors, e le build FP8 riducono il download del 37–44% (5,14, 11,09 e 28,30 GiB), con un rilascio Pro di novembre 2026 che aggiunge build GGUF per l'inferenza locale. Il repository fornisce una ricetta vLLM per un endpoint compatibile con OpenAI a una finestra di contesto di 32.768 token con il thinking disattivato, dato che l'addestramento ha usato un template non-thinking. Un pacchetto Python `omniedu` racchiude chat, input di immagini, istruzioni didattiche specifiche per compito, esecuzioni batch in JSONL e una suite di valutazione che copre dodici benchmark didattici e generali, con la valutazione delle risposte aperte. La miscela di istruzioni si carica da Hugging Face come `core_v6_full_system_prompted`, e `data_preparation/` insieme a `training/` contengono la pipeline e la configurazione LLaMA-Factory dietro l'esecuzione di [[llm-training-and-fine-tuning|fine-tuning]] a parametri completi.

## A chi si rivolge

Insegnanti e ricercatori che vogliono una baseline K-12 riproducibile da ispezionare invece di una chiamata API; sviluppatori che costruiscono un livello di [[intelligent-tutoring|tutoraggio intelligente]] o di [[scaffolding|impalcatura]] su pesi che ospitano da soli; e gruppi che studiano la progettazione della supervisione, dato che ogni esempio della miscela è etichettato per capacità anziché per materia o fonte.

## Note e avvertenze

Il codice è Apache-2.0; i pesi e ogni dataset e benchmark di terzi mantengono le proprie licenze, quindi una distribuzione commerciale richiede una revisione a sé. Un download FP8 più piccolo non garantisce una memoria di servizio più bassa — Transformers può decomprimere i pesi FP8 a blocchi al caricamento, ed è per questo che il repository indica vLLM per quel formato, mentre la torre visiva resta non quantizzata. Gli autori affermano che i punteggi dei [[benchmark|benchmark]] non dimostrano [[learning-gains|guadagni di apprendimento]] in classe e che gli output richiedono la revisione di un educatore prima di un uso con conseguenze. I loro stessi risultati sono disomogenei: un modello proprietario guida ancora il tasso di vittoria dello scaffold, e la diagnosi dello stato di conoscenza si ferma vicino al 54%.
