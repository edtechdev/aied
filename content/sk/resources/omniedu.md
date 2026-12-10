---
title: "OmniEdu"
created: "2026-11-29T11:46:59-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Otvorené základové modely pre K–12 s 4B, 9B a 27B, zverejnené spolu s inštrukčnou zmesou, dátovým pipeline, konfiguráciou doladenia a sadou nástrojov na hodnotenie."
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
translation_note: "Automatický strojový preklad tejto anglickej stránky, ktorý ešte nebol skontrolovaný rodeným hovorcom."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*Automatický strojový preklad tejto anglickej stránky, ktorý ešte nebol skontrolovaný rodeným hovorcom.*

**OmniEdu** je zverejnená časť [[omniedu-open-educational-foundation-models-2026|článku o OmniEdu]]: tri modely pre K–12 s 4B, 9B a 27B na chrbticiach Qwen, publikované spolu so zmesou inštrukcií so 69 999 príkladmi, šesťfázovým pipeline, ktorý ju vytvoril, konfiguráciou doladenia a sadou nástrojov na hodnotenie. Článok uvádza, aké skóre modely dosahujú; repozitár je to, čo laboratóriu alebo školskému okresu umožní hostovať ich a pretrénovať.

## Čo s tým môžete robiť

Spustite ktorúkoľvek z troch veľkostí sami. Váhy BF16 majú ako safetensors spolu 8,46, 17,53 a 50,96 GiB a buildy FP8 znižujú stiahnutie o 37–44 % (5,14, 11,09 a 28,30 GiB), pričom novembrové vydanie Pro z roku 2026 pridáva buildy GGUF na lokálnu inferenciu. Repozitár obsahuje recept vLLM pre endpoint kompatibilný s OpenAI s kontextom 32 768 tokenov a vypnutým režimom thinking, keďže tréning používal šablónu bez thinking. Balík `omniedu` pre Python obaľuje chat, vstup obrázkov, inštrukcie špecifické pre učebnú úlohu, dávkové behy JSONL a hodnotiacu sadu pokrývajúcu dvanásť vzdelávacích a všeobecných benchmarkov, s bodovaním otvorených odpovedí. Zmes inštrukcií sa načítava z Hugging Face ako `core_v6_full_system_prompted` a `data_preparation/` spolu s `training/` obsahujú pipeline a konfiguráciu LLaMA-Factory za behom plno-parametrického [[llm-training-and-fine-tuning|doladenia]].

## Pre koho je určený

Vyučujúci a výskumníci, ktorí chcú reprodukovateľnú základňu pre K–12, ktorú môžu preskúmať, a nie volanie API; vývojári, ktorí stavajú vrstvu [[intelligent-tutoring|inteligentného tutorovania]] alebo [[scaffolding|lešenia]] na váhach, ktoré hostujú sami; a skupiny študujúce dizajn supervízie, keďže každý príklad v zmesi je označený podľa schopnosti, nie podľa predmetu alebo zdroja.

## Poznámky a upozornenia

Kód má licenciu Apache-2.0; váhy a každý dataset a benchmark tretích strán si zachovávajú vlastné licencie, takže komerčné nasadenie potrebuje vlastnú kontrolu. Menšie stiahnutie FP8 nezaručuje nižšiu pamäť pri obsluhe — Transformers môžu pri načítaní dekomprimovať blokovo kvantované váhy FP8, a preto repozitár pre tento formát odkazuje na vLLM, a vizuálna veža zostáva nekvantovaná. Autori uvádzajú, že skóre [[benchmark|benchmarku]] nepreukazuje [[learning-gains|učebné prínosy]] v triede a že výstupy potrebujú kontrolu vzdelávateľa pred následkami. Ich vlastné výsledky sú nevyrovnané: proprietárny model stále vedie v miere výhier pri lešení a diagnostika stavu vedomostí dosahuje strop okolo 54 %.
