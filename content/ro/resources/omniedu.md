---

title: "OmniEdu"
created: "2026-11-29T11:46:59-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Modele fundamentale deschise pentru K–12 la 4B, 9B și 27B, publicate împreună cu mixul de instrucțiuni, conducta de date, configurația de ajustare fină și un set de instrumente de evaluare."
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
translation_note: "Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*Traducere automată a acestei pagini în limba engleză, încă neverificată de un vorbitor nativ.*

**OmniEdu** este partea publicată a [[omniedu-open-educational-foundation-models-2026|lucrării OmniEdu]]: trei modele K–12 la 4B, 9B și 27B pe arhitecturi de bază Qwen, publicate împreună cu mixul de instrucțiuni de 69.999 de exemple, conducta în șase etape care l-a produs, configurația de ajustare fină și un set de instrumente de evaluare. Lucrarea raportează ce scoruri obțin modelele; depozitul este ceea ce permite unui laborator sau unui district să le găzduiască și să le reantreneze.

## Ce poți face cu el

Rulează singur oricare dintre cele trei dimensiuni de model. Ponderile BF16 însumează 8,46, 17,53 și 50,96 GiB ca safetensors, iar versiunile FP8 reduc descărcarea cu 37–44% (5,14, 11,09 și 28,30 GiB), cu o lansare Pro din noiembrie 2026 care adaugă versiuni GGUF pentru inferență locală. Depozitul livrează o rețetă vLLM pentru un endpoint compatibil OpenAI la un context de 32.768 de tokeni cu gândirea dezactivată, pentru că antrenarea a folosit un șablon fără gândire. Un pachet Python `omniedu` împachetează chatul, intrarea de imagini, instrucțiunile didactice specifice sarcinii, rulările batch în JSONL și o suită de evaluare care acoperă douăsprezece benchmark-uri educaționale și generale, cu scorare pentru răspunsuri deschise. Mixul de instrucțiuni se încarcă din Hugging Face ca `core_v6_full_system_prompted`, iar `data_preparation/` și `training/` conțin conducta și configurația LLaMA-Factory din spatele rulării de [[llm-training-and-fine-tuning|ajustare fină]] cu parametri compleți.

## Pentru cine este

Instructori și cercetători care vor o bază K–12 reproductibilă pe care o pot inspecta, în loc de un apel API; dezvoltatori care construiesc un strat de [[intelligent-tutoring|tutoriat inteligent]] sau de [[scaffolding|sprijin de tip schelă]] pe ponderi pe care le găzduiesc singuri; și grupuri care studiază designul supravegherii, pentru că fiecare exemplu din mix este etichetat după capabilitate, nu după materie sau sursă.

## Note și precauții

Codul este Apache-2.0; ponderile și fiecare set de date și benchmark terț își păstrează propriile licențe, așa că o implementare comercială are nevoie de propria revizuire. O descărcare FP8 mai mică nu garantează o memorie de servire mai mică — Transformers poate decomprima la încărcare ponderile FP8 pe blocuri, motiv pentru care depozitul trimite la vLLM pentru acel format, iar turnul de vedere rămâne necuantizat. Autorii afirmă că scorurile la [[benchmark|benchmark]] nu stabilesc [[learning-gains|câștiguri de învățare]] în clasă și că rezultatele au nevoie de revizuirea unui educator înainte de o utilizare cu consecințe. Rezultatele lor sunt inegale: un model proprietar conduce încă la rata de câștig pe sarcinile cu sprijin de tip schelă, iar diagnosticarea stării de cunoaștere nu trece de aproximativ 54%.
