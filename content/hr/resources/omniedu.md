---
title: "OmniEdu"
created: "2026-11-29T11:46:59-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Otvoreni temeljni modeli za K-12 obrazovanje s 4B, 9B i 27B parametara, objavljeni zajedno sa smjesom instrukcija, podatkovnim procesom, konfiguracijom finog podešavanja i skupom alata za evaluaciju."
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
translation_note: "Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*Automatski strojni prijevod ove engleske stranice, koji još nije pregledao izvorni govornik.*

**OmniEdu** je objavljeni dio [[omniedu-open-educational-foundation-models-2026|rada o OmniEdu]]: tri K-12 modela s 4B, 9B i 27B parametara na Qwen okosnicama, objavljena zajedno sa smjesom instrukcija od 69.999 primjera, procesom u šest faza koji ju je proizveo, konfiguracijom finog podešavanja i skupom alata za evaluaciju. Rad izvješćuje o tome što modeli postižu; repozitorij je ono što laboratoriju ili školskom okrugu omogućuje da ih ugošćuje i ponovno trenira.

## Što možete raditi s njim

Svaku od tri veličine možete pokrenuti sami. BF16 težine ukupno iznose 8,46, 17,53 i 50,96 GiB kao safetensors, a FP8 inačice smanjuju preuzimanje za 37–44% (5,14, 11,09 i 28,30 GiB), dok izdanje Pro iz studenoga 2026. dodaje GGUF inačice za lokalno izvođenje. Repozitorij donosi vLLM recept za OpenAI-kompatibilnu krajnju točku s kontekstom od 32.768 tokena i onemogućenim razmišljanjem, jer je treniranje rabilo predložak bez razmišljanja. Python paket `omniedu` obuhvaća chat, unos slika, nastavne upute specifične za zadatak, grupna izvršavanja JSONL datoteka i evaluacijski skup koji se proteže na dvanaest obrazovnih i općih mjerila, s ocjenjivanjem otvorenih odgovora. Smjesa instrukcija učitava se s Hugging Facea kao `core_v6_full_system_prompted`, a `data_preparation/` i `training/` drže proces i LLaMA-Factory konfiguraciju iza pokretanja punog [[llm-training-and-fine-tuning|finog podešavanja]].

## Za koga je

Nastavnici i istraživači koji žele ponovljivu K-12 osnovu koju mogu pregledati, a ne API poziv; programeri koji na težinama koje sami ugošćuju grade sloj [[intelligent-tutoring|inteligentnog podučavanja]] ili [[scaffolding|postupne potpore]]; i skupine koje proučavaju dizajn supervizije, jer je svaki primjer u smjesi označen po sposobnosti, a ne po predmetu ili izvoru.

## Napomene i upozorenja

Kod je pod licencijom Apache-2.0; težine i svaki skup podataka i mjerilo treće strane zadržavaju vlastite licence, pa komercijalna primjena traži vlastiti pregled. Manje FP8 preuzimanje ne jamči manju memoriju za posluživanje — Transformers može pri učitavanju dekomprimirati blokovno FP8 težine, zato repozitorij za taj format upućuje na vLLM, a vizijski toranj ostaje nekvantiziran. Autori navode da rezultati na [[benchmark|mjerilima]] ne dokazuju [[learning-gains|dobitke u učenju]] u učionici i da rezultati trebaju pregled nastavnika prije uporabe sa stvarnim posljedicama. Njihovi su vlastiti rezultati neujednačeni: vlasnički model i dalje vodi po stopi pobjeda u zadacima postupne potpore, a dijagnostika stanja znanja doseže najviše oko 54%.
