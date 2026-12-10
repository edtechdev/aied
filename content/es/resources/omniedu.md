---
title: "OmniEdu"
created: "2026-11-29T11:25:59-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Modelos fundacionales abiertos de K–12 en 4B, 9B y 27B, publicados con la mezcla de instrucciones, la canalización de datos, la configuración de ajuste fino y un conjunto de herramientas de evaluación."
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
translation_note: "Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-07"
    agent: hermes-agent

---


*Esta es una traducción automática de la página en inglés y todavía no ha sido revisada por una persona hablante nativa.*

**OmniEdu** es la parte publicada de [[omniedu-open-educational-foundation-models-2026|el artículo de OmniEdu]]: tres modelos de K–12 de 4B, 9B y 27B sobre bases Qwen, publicados junto con la mezcla de 69.999 ejemplos de instrucciones, la canalización de seis etapas que la produjo, la configuración de ajuste fino y un conjunto de herramientas de evaluación. El artículo informa de lo que puntúan los modelos; el repositorio es lo que permite a un laboratorio o a un distrito alojarlos y reentrenarlos.

## Qué puede hacer con él

Ejecute cualquiera de las tres escalas usted mismo. Los pesos BF16 suman 8,46, 17,53 y 50,96 GiB como safetensors, y las compilaciones FP8 recortan la descarga un 37–44% (5,14, 11,09 y 28,30 GiB), con una versión Pro de noviembre de 2026 que añade compilaciones GGUF para inferencia local. El repositorio incluye una receta de vLLM para un endpoint compatible con OpenAI con un contexto de 32.768 tokens y el pensamiento desactivado, ya que el entrenamiento usó una plantilla sin pensamiento. Un paquete de Python `omniedu` envuelve el chat, la entrada de imágenes, instrucciones docentes específicas de cada tarea, ejecuciones por lotes en JSONL y un conjunto de evaluación que abarca doce puntos de referencia educativos y generales, con puntuación para respuestas abiertas. La mezcla de instrucciones se carga desde Hugging Face como `core_v6_full_system_prompted`, y `data_preparation/` y `training/` contienen la canalización y la configuración de LLaMA-Factory que hay detrás de la ejecución de [[llm-training-and-fine-tuning|ajuste fino]] de parámetros completos.

## Para quién es

Para docentes e investigadores que quieren una línea base de K–12 reproducible que puedan inspeccionar en lugar de una llamada a una API; para desarrolladores que construyen una capa de [[intelligent-tutoring|tutoría inteligente]] o de [[scaffolding|andamiaje]] sobre pesos que alojan ellos mismos; y para grupos que estudian el diseño de la supervisión, ya que cada ejemplo de la mezcla está etiquetado por capacidad y no por asignatura ni por fuente.

## Notas y advertencias

El código es Apache-2.0; los pesos y todos los conjuntos de datos y puntos de referencia de terceros conservan sus propias licencias, así que el despliegue comercial necesita su propia revisión. Una descarga FP8 más pequeña no garantiza menos memoria de servicio: Transformers puede descomprimir los pesos FP8 por bloques al cargarlos, y por eso el repositorio remite a vLLM para ese formato, mientras que la torre de visión sigue sin cuantizar. Los autores afirman que las puntuaciones de los [[benchmark|puntos de referencia]] no establecen [[learning-gains|ganancias de aprendizaje]] en el aula y que las salidas necesitan revisión docente antes de cualquier uso con consecuencias. Sus propios resultados son desiguales: un modelo propietario sigue liderando la tasa de victoria en andamiaje, y el diagnóstico del estado de conocimiento se queda cerca del 54%.
