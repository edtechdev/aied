---
title: "DeepTutor"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/deeptutor"
source_updated: "2026-09-20T17:30:00-04:00"
translation_note: "ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።"
type: resource
summary: "የDeepTutor በagent ላይ የተመሠረተ የማስተማሪያ ማዕቀፍ ክፍት ምንጭ የተለቀቀው ቅጂ፦ ማስተማር፣ ጥያቄ ማመንጨት፣ የብቃት ልምምድ፣ ምርምርና ምስላዊ ማቅረብ በአንድ የሥራ ቦታ፣ ከሚመረመር የተማሪ ትውስታ ጋር።"
url: https://deeptutor.info/
source_code: https://github.com/HKUDS/DeepTutor
author: "HKU Data Intelligence Lab (HKUDS)"
resource_type: [ai tutor, developer tool, collection of tools, agent skill]
access: [free]
license: "Apache 2.0"
last_verified: "2026-12-20"
foundations: [agentic-ai, ai-literacy]
pedagogy: [mastery-learning, self-regulated-learning, scaffolding]
technology: [intelligent-tutoring, personalized-learning, rag, llm]
assessment: [automated-question-generation]
level: [higher ed]
audience: [instructors, learners, researchers, instructional designers, educational technology developers]
confidence: high
connected_resources: [openmaic]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
connected_videos: [deeptutor-ollama-lifelong-tutoring]
connected_articles: [zhao-deeptutor-agentic-personalized-tutoring-2026]
connected_concepts: [agentic-ai, intelligent-tutoring, personalized-learning, rag, open-source, mastery-learning, knowledge-tracing, automated-question-generation]
---

*ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።*

**DeepTutor** በ[[intelligent-tutoring|የDeepTutor ጥናት]] የተገመገመው የማስተማሪያ ማዕቀፍ ክፍት ምንጭ ትግበራ ሲሆን፣ ከዚያ ጽሑፍ ወሰን አልፎ አጠቃላይ በagent ላይ የተመሠረተ የመማሪያ የሥራ ቦታ ሆኗል። ማስተማር፣ ችግር መፍታት፣ ጥያቄ ማመንጨት፣ የብቃት ልምምድ፣ ምርምርና ምስላዊ ማቅረብ አንድ የችሎታ ማስኬጃ አካባቢና አንድ የክፍለ ጊዜ ዐውድ ይጋራሉ፣ ስለዚህ ችግሮችን በሚፈታበት ጊዜ የተገነባው የተማሪ መገለጫ በኋላ በሚመጡት ማብራሪያዎችና የልምምድ ዕቃዎች ላይ ተጽዕኖ ያሳድራል።

## በእሱ ምን ማድረግ ይቻላል

አሥር ዐይነት ዘዴዎች — ውይይት፣ ጥያቄዎችን መጠየቅ፣ ፈተና፣ ምርምር፣ ምስላዊ ማቅረብ፣ መፍታት፣ የትምህርት ክፍል ጥናት፣ የብቃት መንገድ፣ አጥለቅላቂ ንባብና አጥለቅላቂ መመልከት — በአንድ ማስኬጃ አካባቢ ላይ ይሠራሉ፤ እንደገና ጥቅም ላይ ሊውሉ ከሚችሉ የእውቀት መረጃ ቋቶች፣ መጻሕፍት፣ ረቂቆች፣ ማስታወሻ ደብተሮች፣ የጥያቄ ባንኮችና ገጽታዎች ይመነጫሉ። መረጃ ማምጣት ሆን ተብሎ ባለብዙ ሞተር ነው፦ በLlamaIndex፣ PageIndex፣ GraphRAG፣ LightRAG ወይም በርቀት በሚገኝ የLightRAG አገልጋይ ላይ የተመሠረቱ የቅጂ ቁጥር የተሰጣቸው የRAG ቤተ መጻሕፍት፣ እንዲሁም በራስ የሚስተናገደው የWeKnora ቋት፣ የTencent IMA ወይም የMarginNote ቤተ መጻሕፍት፣ ወይም የተገናኘ የObsidian ቪልት። ትውስታው ሊመረመር የሚችል እንጂ ግልጽነት የሌለው አይደለም፦ የL1 ዱካዎች፣ የL2 የገጽታ ማጠቃለያዎችና የL3 ውህደት ይታያሉ፤ ሊሻሻሉም ይችላሉ፤ እያንዳንዱን ማጠቃለያ ከስር ካለው ማስረጃ ጋር የሚያገናኝ Memory Graph አለ። የ`deeptutor` ፕሮግራም የተርሚናል REPL ይሰጣል፣ እንደ መሣሪያ ሊመራው ለሚፈልግ ማንኛውም agent ደግሞ NDJSON ያስተላልፋል፤ የEduHub ማኅበረሰብም ሊጫኑ የሚችሉ ክህሎቶችን ያሰራጫል።

## ለማን ነው

ጽሑፉ የሚዘግብበትን ማዕቀፍ ሊዘረጉ የሚችሉ ቅጂ የሚፈልጉ የከፍተኛ ትምህርት አስተማሪዎችና ተመራማሪዎች፣ ተሰኪ በሚደረግ ማስኬጃ አካባቢ ላይ የሚገነቡ ገንቢዎች፣ እና የራሳቸውን ግልባጭ ለማስኬድ ፈቃደኛ የሆኑ ራሳቸውን የሚመሩ ተማሪዎች ናቸው። ሰነዱ በdeeptutor.info ይገኛል።

## ማስታወሻዎች

በApache 2.0 ፈቃድ የተለቀቀ ሲሆን፣ በሴፕቴምበር 2026 ወደ ስሪት 1.6.9 ደርሶ ወደ 40,000 የGitHub ኮከቦች አሉት። ከሱ በስተጀርባ ያለው የታተመ ግምገማ — በTutorBench መመዘኛ ላይ ከጠንካራ መነሻዎች ጋር በግላዊነት በተስተካከሉ መለኪያዎች ላይ በአማካይ 10.8% መሻሻል እና በአምስት የጀርባ ሞዴሎች ላይ 29.4% የበለጠ አጠቃላይ የagent አመክንዮ — በ[[zhao-deeptutor-agentic-personalized-tutoring-2026|የጽሑፉ ገጽ]] ላይ ተጠቃሏል፤ የዚያ ገጽ ገደቦች በዚህም ላይ ይሠራሉ። እንደማንኛውም ክፍት ምንጭ የAI ቁልል፣ የሞዴል አቅራቢ ቁልፎችን እርስዎ ያቀርባሉ፤ የዴስክቶፕ ወይም የአገልጋይ ዝርጋታም Python 3.11 እና Node እንዲኖሩ ይጠብቃል።
