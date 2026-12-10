---
title: "OmniEdu"
created: "2026-11-29T11:46:59-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Otevřené základní modely pro K–12 o velikosti 4B, 9B a 27B, vydané spolu s instrukční směsí, datovou pipeline, konfigurací doladění a sadou nástrojů pro vyhodnocování."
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
translation_note: "Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*Automatický strojový překlad této anglické stránky, který ještě nebyl zkontrolován rodilým mluvčím.*

**OmniEdu** je zveřejněná část [[omniedu-open-educational-foundation-models-2026|článku o OmniEdu]]: tři modely pro K–12 o velikosti 4B, 9B a 27B na základech Qwen, vydané spolu s instrukční směsí o 69 999 příkladech, šestistupňovou pipeline, která ji vytvořila, konfigurací doladění a sadou nástrojů pro vyhodnocování. Článek uvádí, jakých skóre modely dosahují; repozitář je to, co laboratoři nebo místní školské správě umožní modely hostovat a přetrénovat.

## Co s ním můžete dělat

Kteroukoli ze tří velikostí si můžete spustit sami. Váhy BF16 mají v podobě safetensors celkem 8,46, 17,53 a 50,96 GiB a buildy FP8 zmenšují stažení o 37–44 % (5,14, 11,09 a 28,30 GiB); listopadové vydání Pro z roku 2026 k tomu přidává buildy GGUF pro lokální inferenci. Repozitář obsahuje recept pro vLLM na endpoint kompatibilní s OpenAI s kontextem 32 768 tokenů a vypnutým uvažováním (thinking), protože trénink používal šablonu bez uvažování. Pythonový balíček `omniedu` obaluje chat, vstup obrázků, výukové instrukce specifické pro úlohu, dávkové běhy JSONL a evaluační sadu pokrývající dvanáct vzdělávacích a obecných benchmarků, včetně skórování otevřených odpovědí. Instrukční směs se načítá z Hugging Face jako `core_v6_full_system_prompted` a `data_preparation/` spolu s `training/` obsahují pipeline a konfiguraci LLaMA-Factory, na níž stojí běh [[llm-training-and-fine-tuning|doladění]] s plnými parametry.

## Pro koho je určen

Pro vyučující a výzkumníky, kteří chtějí reprodukovatelný základ pro K–12, do něhož mohou nahlédnout, a ne volání API; pro vývojáře, kteří na vahách hostovaných ve vlastní režii stavějí vrstvu [[intelligent-tutoring|inteligentního doučování]] nebo [[scaffolding|scaffoldingu]]; a pro skupiny, které zkoumají design supervize, protože každý příklad ve směsi je označen podle schopnosti, nikoli podle předmětu nebo zdroje.

## Poznámky a upozornění

Kód má licenci Apache-2.0; váhy a každý datový soubor a benchmark třetí strany si zachovávají vlastní licence, takže komerční nasazení vyžaduje vlastní posouzení. Menší stažení FP8 nezaručuje nižší paměť při servírování — Transformers mohou při načtení dekomprimovat blokově kvantované váhy FP8, a proto repozitář pro tento formát odkazuje na vLLM, a vizuální věž zůstává nekvatovaná. Autoři uvádějí, že skóre [[benchmark|benchmarku]] neprokazují [[learning-gains|výukové přínosy ve třídě]] a že výstupy potřebují revizi pedagogem, než se použijí s důsledky. Jejich vlastní výsledky jsou nevyrovnané: proprietární model stále vede v míře výher u scaffoldingu a diagnostika stavu znalostí končí nejvýš kolem 54 %.
