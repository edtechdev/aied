---
title: "OpenMAIC"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/openmaic"
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።"
type: resource
summary: "የMAIC ክፍት-ምንጭ የተለቀቀው ቅጂ፦ አንድን ርዕስ ወይም ሰነድ ወደ ስላይዶች፣ ጥያቄዎች፣ በይነተገናኝ ማስመሰያዎችና በፕሮጀክት ላይ የተመሠረቱ እንቅስቃሴዎች የሚቀይር፣ በAI አስተማሪዎችና በAI የክፍል ጓደኞች የሚያቀርብ ብዙ-ወኪል የመማሪያ ክፍል።"
url: https://github.com/THU-MAIC/OpenMAIC
author: "Tsinghua University MAIC team"
resource_type: [custom app builder, developer tool, collection of tools, agent skill]
access: [free]
license: "MIT"
last_verified: "2026-09-20"
foundations: [agentic-ai, learning-design]
pedagogy: [project-based-learning, online-teaching-and-learning]
technology: [generative-ai, llm, multimodal, conversational-ai]
assessment: [automated-question-generation]
level: [higher ed, k 12]
audience: [instructors, curriculum designers, instructional designers, learners, educational technology developers]
confidence: high
connected_resources: [deeptutor, lesson-md]
connected_videos: [openmaic-one-click-classroom]
connected_concepts: [agentic-ai, generative-ai, llm, open-source, project-based-learning, online-teaching-and-learning, personalized-learning, teacher-role, intelligent-tutoring, simulation]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
---

*ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።*

**OpenMAIC** በ[[intelligent-tutoring|የMAIC ጥናቱ]] የተገለጸው የMAIC ብዙ-ወኪል የመማሪያ ክፍል ክፍት-ምንጭ የተለቀቀው ቅጂ ነው፦ አንድን ርዕስ ይግለጹ ወይም የራስዎን ቁሳቁሶች ያያይዙ፤ እሱም ሙሉ ትምህርት ያመነጫል — ስላይዶች፣ ጥያቄዎች፣ በይነተገናኝ የHTML ማስመሰያዎችና በፕሮጀክት ላይ የተመሠረቱ እንቅስቃሴዎች — ከዚያም የሚናገሩ፣ በነጭ ሰሌዳ ላይ የሚስሉና በውይይት የሚሳተፉ በAI አስተማሪዎችና በAI የክፍል ጓደኞች አማካኝነት ያቀርበዋል። ሊነበብ ብቻ ሳይሆን ሊተገበር የሚችል የመማሪያ ክፍል ስር ያለው ኮድ ነው።

## በእሱ ምን ማድረግ ይቻላል

በአንድ ጠቅታ ማመንጨት ከprompt ወይም ከተሰቀለ ሰነድ፣ ከድምጽ ወይም ከቪዲዮ በደቂቃዎች ውስጥ ትምህርት ይፈጥራል። የብዙ-ወኪል ንብርብር ተማሪው ሊቀላቀልበት ወይም ወደ ውስጥ ሊጠራበት የሚችል የክፍል ውይይት፣ በሰሌዳ ሥዕሎች የታጀበ በስብዕናዎች መካከል የክብ ጠረጴዛ ክርክር፣ እንዲሁም አስተማሪው በስላይዶች ወይም በሥዕላዊ መግለጫዎች የሚመልስበት ነፃ-ቅርጽ ጥያቄና መልስ ይጨምራል። ክፍለ ጊዜዎች የስላይድ ጥቅሎችን፣ ጥያቄዎችን፣ በይነተገናኝ ማስመሰያዎችንና PBLን ይደግፋሉ፤ እንደ ሊስተካከል የሚችል `.pptx` ወይም በይነተገናኝ `.html` ይላካሉ። ስሪት 1.0.0 (August 2026) የወኪል የሥራ ወንበር ጨምሯል፦ ሙሉ ትምህርት ክፍሎችን የሚያቅድና የሚያሻሽል በውይይት የሚመራ የሥራ ቦታ፣ ሊሰረዙ፣ ሊቀጥሉ ወይም ሊመሩ የሚችሉ በአገልጋይ የተደገፉ ዘላቂ ክፍለ ጊዜዎች፣ እና ስላይዶችን፣ ጥያቄዎችን፣ በይነተገናኞችን፣ ምስሎችን፣ ቪዲዮንና ድምጾችን የሚሸፍኑ 24 አብሮ የተሰሩ ክህሎቶች። የ`SKILL.md` ጥቅል አንድ የወኪል አስፈጻሚ ማዕቀፍ ከመልእክት መተግበሪያ የመማሪያ ክፍሎችን እንዲገነባ ያስችላል።

## ለማን ነው

የተመነጩ ቁሳቁሶች አሁንም ሊያርትዷቸው የሚችሉ አስተማሪዎችና የትምህርት ክፍል ቡድኖች፣ ብዙ-ወኪል እንቅስቃሴዎችን የሚፈትኑ የማስተማር ንድፍ አዘጋጆች፣ እንዲሁም ከተስተናገደ ምርት ይልቅ በራስ ሊስተናገድ የሚችል የመማሪያ ክፍል የሚፈልጉ ገንቢዎች። ትምህርት ቤቶች በVercel ወይም በDocker ሊያሰማሩት ይችላሉ፤ ፕሮጀክቱም በopen.maic.chat የሚገኝ የተስተናገደ ማሳያ ያቀርባል።

## ማስታወሻዎች

በMIT ፈቃድ የተለቀቀ ነው፤ የእንግሊዝኛና የቻይንኛ የተጠቃሚ መመሪያ አለው፣ በDiscordና በFeishu ላይም ንቁ ማህበረሰብ አለው። ከሞዴል ነፃ ነው፦ ቢያንስ አንድ የLLM አቅራቢ ቁልፍ ማቅረብ አለብዎት፤ አማራጭ የአካባቢ ክፍሎችም (Lemonade ለአካባቢ ሞዴሎች፣ FunASR ለንግግር መለየት) የበለጠውን የስብስቡ ክፍል ከመስመር ውጭ እንዲያስኬዱ ያስችሉዎታል — ስለዚህ "free" ሶፍትዌሩን ነው የሚገልጸው፣ የመደምደሚያ ወጪን አይደለም። ከሱ በስተጀርባ ያለው ጽሑፍ በ*Journal of Computer Science and Technology* (2026፣ DOI 10.1007/s11390-025-6000-0) ላይ ወጥቷል፤ ማከማቻውም በSeptember 2026 ከ38,000 በላይ ኮከቦች ነበሩት።
