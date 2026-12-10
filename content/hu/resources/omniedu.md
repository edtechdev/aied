---
title: "OmniEdu"
created: "2026-11-29T11:46:59-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Nyílt K–12-es alapmodellek 4B, 9B és 27B paraméterrel, az utasításkeverékkel, az adatfeldolgozó folyamattal, a finomhangolási konfigurációval és egy értékelő eszközkészlettel együtt közzétéve."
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
translation_note: "Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*Ennek az angol oldalnak a gépi fordítása, amelyet még nem ellenőrzött anyanyelvi beszélő.*

**OmniEdu** a [[omniedu-open-educational-foundation-models-2026|OmniEdu tanulmány]] közzétett oldala: három K–12-es modell 4B, 9B és 27B paraméterrel, Qwen alapokon, együtt közzétéve a 69 999 példás utasításkeverékkel, az azt előállító hatlépcsős folyamattal, a finomhangolási konfigurációval és egy értékelő eszközkészlettel. A tanulmány azt jelenti, mit érnek el a modellek; a repository az, ami lehetővé teszi, hogy egy labor vagy egy tankerület saját maga futtassa és újratanítsa őket.

## Mire használható

Futtassa bármelyik három méretet saját maga. A BF16-os súlyok safetensors formátumban összesen 8,46, 17,53 és 50,96 GiB-ot tesznek ki, az FP8-as buildok pedig 37–44%-kal csökkentik a letöltést (5,14, 11,09 és 28,30 GiB), és egy 2026 novemberi Pro kiadás GGUF buildokat ad hozzá a helyi inferenciához. A repository vLLM-receptet ad egy OpenAI-kompatibilis végponthoz, 32 768 tokenes kontextussal, kikapcsolt gondolkodási móddal, mivel a betanítás gondolkodás nélküli sablont használt. Egy `omniedu` Python-csomag magába foglalja a csevegést, a képi bemenetet, a feladatspecifikus tanítási utasításokat, a JSONL-es kötegelt futtatásokat és egy tizenkét oktatási és általános benchmarkot átfogó értékelési csomagot, a nyílt végű válaszok pontozásával. Az utasításkeverék `core_v6_full_system_prompted` néven töltődik be a Hugging Face-ről, a `data_preparation/` és a `training/` pedig a teljes paraméteres [[llm-training-and-fine-tuning|finomhangolási]] futás mögötti folyamatot és LLaMA-Factory-konfigurációt tartalmazza.

## Kinek szól

Oktatóknak és kutatóknak, akik egy reprodukálható, megvizsgálható K–12-es viszonyítási alapot akarnak, nem egy API-hívást; fejlesztőknek, akik [[intelligent-tutoring|intelligens tutorálási]] vagy [[scaffolding|állványozási]] réteget építenek a saját maguk által hosztolt súlyokra; és azoknak a csoportoknak, amelyek a felügyelet tervezését tanulmányozzák, mivel a keverék minden példája képesség szerint van címkézve, nem tantárgy vagy forrás szerint.

## Megjegyzések és fenntartások

A kód Apache-2.0 licencű; a súlyok és minden harmadik féltől származó adathalmaz és benchmark a saját licencét tartja meg, ezért a kereskedelmi üzembe helyezés külön felülvizsgálatot igényel. A kisebb FP8-as letöltés nem garantál alacsonyabb kiszolgálási memóriaigényt – a Transformers betöltéskor kicsomagolhatja a blokkonkénti FP8-as súlyokat, ezért mutat a repository erre a formátumra a vLLM felé, a látótorony pedig kvantálatlan marad. A szerzők kimondják, hogy a [[benchmark|benchmark]]pontszámok nem bizonyítanak tantermi [[learning-gains|tanulási nyereséget]], és hogy a kimeneteket oktatói felülvizsgálatnak kell megelőznie, mielőtt következményekkel járó felhasználásra kerülnek. Saját eredményeik egyenetlenek: az állványozási nyerési arányban még mindig egy kereskedelmi modell vezet, a tudásállapot-diagnosztika pedig 54% körül tetőzik.
