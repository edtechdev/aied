---
title: "OmniEdu"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/omniedu"
source_updated: "2026-11-29T02:30:00-05:00"
translation_note: "ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።"
type: resource
summary: "ክፍት የK–12 መሠረታዊ ሞዴሎች በ4B፣ 9B እና 27B መጠኖች፣ ከመመሪያ ውህደቱ፣ ከመረጃ ማቀነባበሪያ ሰንሰለቱ፣ ከማስተካከያ ውቅሩና ከግምገማ መሣሪያ ጥቅል ጋር አብረው የተለቀቁ።"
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
connected_videos: [omniedu-explained]
connected_concepts: [llm-training-and-fine-tuning, open-source, curriculum-design, intelligent-tutoring, scaffolding, multimodal, benchmark]
connected_articles: [omniedu-open-educational-foundation-models-2026]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
---

*ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።*

**OmniEdu** የ[[omniedu-open-educational-foundation-models-2026|የOmniEdu ጽሑፍ]] የተለቀቀው ጎን ነው፦ በQwen መሠረት ላይ የተገነቡ ሦስት የK–12 ሞዴሎች በ4B፣ 9B እና 27B መጠኖች፣ ከ69,999 ምሳሌ የመመሪያ ውህደት፣ ያንን ያመነጨው ስድስት ደረጃ ሰንሰለት፣ የማስተካከያ ውቅሩና የግምገማ መሣሪያ ጥቅል አብረው ተለቀቁ። ጽሑፉ ሞዴሎቹ ምን ያህል እንደሚወጡ ይዘግባል፤ ማከማቻው ግን አንድ ላቦራቶሪ ወይም ወረዳ እነሱን እንዲያስተናግድና እንደገና እንዲያሠለጥን የሚያስችል ነው።

## በእሱ ምን ማድረግ ይቻላል

ከሦስቱ መጠኖች የፈለጉትን እራስዎ ማስኬድ ይችላሉ። የBF16 ክብደቶች በsafetensors አቀራረብ 8.46፣ 17.53 እና 50.96 GiB ድምር ይሆናሉ፤ የFP8 ግንባታዎች ደግሞ ማውረዱን በ37–44% ይቀንሳሉ (5.14፣ 11.09 እና 28.30 GiB)፤ በኖቬምበር 2026 የወጣው Pro ዝርያም ለአካባቢያዊ ማስኬጃ የGGUF ግንባታዎችን ጨምሯል። ማከማቻው ከOpenAI ጋር ተኳኋኝ የሆነ endpoint ለማቀናበር የvLLM የአሠራር መመሪያ ያካትታል፤ በ32,768 ቶከን አውድና አስተሳሰብ ተሰናክሎ፣ ምክንያቱም ሥልጠናው አስተሳሰብ-አልባ አብነት ተጠቅሞ ነበር። የ`omniedu` የPython ጥቅል ውይይትን፣ የምስል ግብዓትን፣ ለየተኛ ተግባር የሚሆኑ የማስተማሪያ መመሪያዎችን፣ የJSONL ባች ማስኬጃዎችንና አስራ ሁለት የትምህርትና አጠቃላይ መመዘኛዎችን የሚሸፍን የግምገማ ስብስብ ያካትታል፤ ለክፍት-መጨረሻ መልሶችም ነጥብ አሰጣጥ አለው። የመመሪያ ውህደቱ ከHugging Face በ`core_v6_full_system_prompted` ስም ይጫናል፤ `data_preparation/` እና `training/` ደግሞ ከሙሉ-ግቤት [[llm-training-and-fine-tuning|ማስተካከያ]] ሩጫ ጀርባ ያሉትን ሰንሰለትና የLLaMA-Factory ውቅር ይዘዋል።

## ለማን ነው

ከAPI ጥሪ ይልቅ ማየትና መመርመር የሚችሉትን ሊደገም የሚችል የK–12 መነሻ የሚፈልጉ አስተማሪዎችና ተመራማሪዎች፤ በራሳቸው በሚያስተናግዱት ክብደቶች ላይ [[intelligent-tutoring|ብልህ የማስተማር]] ወይም [[scaffolding|ድጋፍ ማዕቀፍ]] ንብርብር የሚገነቡ ገንቢዎች፤ እንዲሁም በውህደቱ ውስጥ ያለው እያንዳንዱ ምሳሌ በትምህርት ዓይነት ወይም በምንጭ ሳይሆን በችሎታ ስለሚመዘገብ የክትትል ንድፍን የሚያጠኑ ቡድኖች።

## ማስታወሻዎችና ጥንቃቄዎች

ኮዱ Apache-2.0 ነው፤ ክብደቶቹና እያንዳንዱ የሦስተኛ ወገን የመረጃ ስብስብና መመዘኛ የራሳቸውን ፈቃድ ይይዛሉ፤ ስለዚህ የንግድ ሥርጭት የራሱን ግምገማ ይፈልጋል። ትንሽ የFP8 ማውረድ ያነሰ የአገልግሎት ማህደረ ትውስታን አያረጋግጥም — Transformers በመጫን ጊዜ በብሎክ የተከፋፈሉትን የFP8 ክብደቶች ሊያሰፋ ይችላል፤ ለዚህም ነው ማከማቻው ለዚያ አቀራረብ vLLM የሚጠቁመው፣ የራዕይ ማማውም ባልተቀነሰ ሁኔታ ይቀመጣል። ደራሲዎቹ [[benchmark|የመመዘኛ]] ነጥቦች በክፍል ውስጥ የሚገኙ [[learning-gains|የትምህርት ትርፎችን]] አያረጋግጡም፤ ውጤቶችም ከባድ መዘዝ ካላቸው አጠቃቀም በፊት የአስተማሪ ግምገማ እንደሚያስፈልጋቸው ይገልጻሉ። የራሳቸው ውጤቶች እኩል አይደሉም፦ አንድ የባለቤትነት ሞዴል አሁንም በድጋፍ ማዕቀፍ የማሸነፍ መጠንን ይመራል፤ የእውቀት ሁኔታ ምርመራም በ54% አካባቢ ይቆማል።
