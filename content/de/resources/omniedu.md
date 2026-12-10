---
title: "OmniEdu"
created: "2026-11-29T11:25:55-05:00"
updated: "2026-11-29T11:25:55-05:00"
type: resource
summary: "Offene K–12-Grundlagenmodelle mit 4B, 9B und 27B, veröffentlicht zusammen mit der Instruktionsmischung, der Datenpipeline, der Fine-Tuning-Konfiguration und einem Evaluations-Toolkit."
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
translation_note: "Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*Dies ist eine automatische Übersetzung der englischen Seite; sie wurde noch nicht von einer muttersprachlichen Person geprüft.*

**OmniEdu** ist die veröffentlichte Seite des [[omniedu-open-educational-foundation-models-2026|OmniEdu-Papers]]: drei K–12-Modelle mit 4B, 9B und 27B Parametern auf Qwen-Backbones, gemeinsam mit der Instruktionsmischung aus 69,999 Beispielen, der sechsstufigen Pipeline, die sie erzeugt hat, der Fine-Tuning-Konfiguration und einem Evaluations-Toolkit veröffentlicht. Das Paper berichtet, wie die Modelle abschneiden; das Repository ist das, was es einem Labor oder einem Schulbezirk erlaubt, die Modelle selbst zu hosten und neu zu trainieren.

## Was man damit tun kann

Führen Sie jede der drei Größen selbst aus. Die BF16-Gewichte umfassen als Safetensors insgesamt 8.46, 17.53 und 50.96 GiB, und die FP8-Builds senken den Download um 37–44% (5.14, 11.09 und 28.30 GiB), wobei ein Pro-Release vom November 2026 GGUF-Builds für die lokale Inferenz ergänzt. Das Repository liefert ein vLLM-Rezept für einen OpenAI-kompatiblen Endpunkt mit einem Kontext von 32,768 Token und deaktiviertem Thinking, da das Training eine Non-Thinking-Vorlage nutzte. Ein Python-Paket `omniedu` umschließt Chat, Bildeingabe, aufgabenspezifische Lehranweisungen, JSONL-Batchläufe und eine Evaluationssuite über zwölf pädagogische und allgemeine Benchmarks, mit Bewertung für offene Antworten. Die Instruktionsmischung lädt von Hugging Face als `core_v6_full_system_prompted`, und `data_preparation/` sowie `training/` enthalten die Pipeline und die LLaMA-Factory-Konfiguration hinter dem Full-Parameter-[[llm-training-and-fine-tuning|Fine-Tuning]]-Lauf.

## Für wen es gedacht ist

Lehrende und Forschende, die eine reproduzierbare K–12-Baseline wollen, die sie prüfen können, statt eines API-Aufrufs; Entwicklerinnen und Entwickler, die eine Schicht für [[intelligent-tutoring|intelligentes Tutoring]] oder [[scaffolding|Scaffolding]] auf Gewichten bauen, die sie selbst hosten; und Gruppen, die Aufsichtsdesign untersuchen, denn jedes Beispiel in der Mischung ist nach Fähigkeit etikettiert statt nach Fach oder Quelle.

## Anmerkungen und Vorbehalte

Der Code steht unter Apache-2.0; die Gewichte und jeder Datensatz und Benchmark Dritter behalten ihre eigenen Lizenzen, ein kommerzieller Einsatz braucht also eine eigene Prüfung. Ein kleinerer FP8-Download garantiert keinen geringeren Serving-Speicher — Transformers kann die blockweisen FP8-Gewichte beim Laden dekomprimieren, weshalb das Repository für dieses Format auf vLLM verweist, und der Vision-Tower bleibt unquantisiert. Die Autorinnen und Autoren stellen fest, dass [[benchmark|Benchmark]]-Scores keine [[learning-gains|Lerngewinne]] im Klassenzimmer belegen und dass Ausgaben vor folgenreichem Einsatz von Lehrkräften geprüft werden müssen. Ihre eigenen Ergebnisse sind ungleich: Ein proprietäres Modell führt weiterhin bei der Scaffold-Win-Rate, und die Diagnose des Wissensstands erreicht knapp 54%.
