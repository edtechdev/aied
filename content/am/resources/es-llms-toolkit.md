---
title: "የES-LLMs ምርምር መሣሪያ ስብስብ"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/es-llms-toolkit"
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።"
type: resource
summary: "የMIT ፈቃድ ያለው፣ ለES-LLMs የማስተማሪያ አርክቴክቸር የመልሶ ማምረት መሣሪያ ስብስብ፦ የማስተማር ዘዴ ሕጎች፣ የ24 ሁኔታ ደህንነት መመዘኛ፣ ሰው ሠራሽ ተማሪ ማስመሰያ፣ የግምገማ መስፈርቶችና ብዙ-LLM ዳኛ።"
url: https://github.com/nizamkadirteach/aied2026-es-llms
source_code: https://github.com/nizamkadirteach/aied2026-es-llms
author: "Nizam Kadir"
author_url: https://orcid.org/0000-0002-6725-1133
resource_type: [research collection, developer tool, dataset or benchmark]
access: [free]
license: "MIT"
last_verified: "2026-11-27"
foundations: [agentic-ai]
technology: [llm, intelligent-tutoring, knowledge-tracing]
assessment: [assessment]
ethics: [explainable-ai, trust-calibration]
audience: [researchers, educational technology developers, instructional designers]
level: [middle school]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
connected_concepts: [intelligent-tutoring, llm, agentic-ai, knowledge-tracing, assessment, explainable-ai]
---

*ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።*

**ES-LLMs Research Toolkit** በ[[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]] የተገለጸው፣ [[pedagogy|የማስተማር ዘዴ]] ውሳኔዎችን ከመልሱ አቀራረብ የሚለየው የ[[intelligent-tutoring|ብልህ ማስተማር]] አርክቴክቸር ይፋዊ የመልሶ ማምረት ማከማቻ ነው። ኮዱ በMIT ፈቃድ የተለቀቀ ሲሆን ከሚተገበር ማስተማሪያ ይልቅ እንደ የምርምር መሣሪያ ስብስብ የተደራጀ ነው፦ በሕግ ላይ የተመሠረተውን አስተባባሪና ልዩ ወኪሎችን፣ የ24 ሁኔታ [[pedagogical-safety|የማስተማር ደህንነት]] መመዘኛን፣ አራት ሰው ሠራሽ የተማሪ ዓይነቶች ያሉት የሞንቴ ካርሎ [[simulation|ማስመሰያ]]ን፣ ሰባት ገጽታ ያለው የግምገማ መስፈርት ያለው ብዙ-LLM ዳኛን፣ እና በጽሑፉ የተጠቀመውን የሰው ግምገማ ቁሳቁሶች ይዟል።

## በእሱ ምን ማድረግ ይቻላል

የ`benchmark` አቃፊ የ24 ሁኔታ ደህንነት ስብስቡን በJSON መልክ ይዟል፤ የፍንጭ አላግባብ አጠቃቀምና ከርዕስ ውጪ ትኩረት ማፍረስ ጉዳዮችን ጨምሮ። የ`simulator` ብዙ ቁጥር ያላቸውን ሰው ሠራሽ የተማሪ ክፍለ ጊዜዎች ከBKT መለኪያዎች ያስኬዳል። የ`evaluator` የዳኛ ጥያቄዎችንና የውይይት መዝገቦችን በስድስት የፊት መስመር ሞዴሎች ለመመዘን የሚያገለግል ስክሪፕት ይዟል፤ `metrics` ደግሞ የፍንጭ ቅልጥፍናንና የገደብ አክብሮትን ያሰላል። የ`evaluation` አቃፊ የሰውን የግምገማ መስፈርት ይዟል፤ የ`examples` አቃፊ ደግሞ ማንነታቸው የተደበቀ የባለሙያዎች ነጥቦችንና የማስመሰያ ውጤት ያካትታል። የColab ማስታወሻ ደብተር የሥራውን ሂደት ያሳያል፤ ይፋዊ የሙከራ አካባቢም ከማከማቻው ተገናኝቷል።

## ለማን ነው

የጽሑፉን ንጽጽሮች ለመድገም ወይም ለመቃወም የሚፈልጉ ተመራማሪዎች፣ እና ገደብ የበዛበት [[llm|LLM]] ማስተማሪያ የሚገነቡና አንድ የአቀራረብ ደረጃ ብቻ ያለው ወሳኝ አስተባባሪ ሠርተው ለማየት የሚፈልጉ ገንቢዎች ናቸው። የመማሪያ ንድፍ አውጪዎች ሕጎቹንና [[rubrics]] በማንበብ ሊመረመር የሚችል የ[[agentic-ai|ብዙ-ወኪል]] የማስተማር ፖሊሲ ምን እንደሚመስል ማየት ይችላሉ፤ ሆኖም ማከማቻው ለትምህርት ክፍል ዝግጁ የሆነ መተግበሪያ አይደለም።

## ማስታወሻዎችና ጥንቃቄዎች

መሣሪያ ስብስቡ የምርምር ሞዴል እንጂ የLMS ውህደት ወይም የሚስተናገድ የማስተማር አገልግሎት አይደለም። ለማስኬድ Python ይፈልጋል፤ ለLLM ዳኛውና ለአቀራረቡ ደግሞ የአቅራቢ የAPI ቁልፎች ያስፈልጋሉ፤ የMIT ፈቃድ ኮዱን እንጂ የሞዴል አጠቃቀምን አይሸፍንም። የሙከራ አካባቢውና የግምገማ መረጃው የጸሐፊዎቹ የራሳቸው ልቀት ናቸው፤ ማከማቻው በ27 ኖቬምበር 2026 ሲመረመር የተለዩ ልቀቶች አልነበሩትም፤ ሁለት ኮከቦችም ነበሩት፤ ስለዚህ እንደ የተጠበቀ ምርት ሳይሆን እንደ መጀመሪያ የመልሶ ማምረት ጥቅል ይዩት። መመዘኛውና መስፈርቶቹ የዚህን ጽሑፍ የማስተማር ዘዴ ሕጎች ያካትታሉ፤ ሌላ ማስተማሪያን ለመመዘን መጠቀማቸው እነዚያ ሕጎች ትክክለኛ መስፈርት ናቸው ብሎ መገመትን ይጠይቃል፤ እሱ ደግሞ የተለየ ግምገማ ሊፈትነው የሚገባው ጥያቄ ነው።

## የተያያዙ ፅንሰ-ሐሳቦች

[[intelligent-tutoring]], [[llm]], [[agentic-ai]], [[knowledge-tracing]], [[assessment]], [[explainable-ai]]
