---
title: "Canvas MCP"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/canvas-mcp"
source_updated: "2026-11-16T07:29:00-05:00"
translation_note: "ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።"
type: resource
summary: "Claude፣ Cursor፣ Codex እና ሌሎች agentዎች በCanvas LMS ውስጥ እንዲያነቡና እንዲሠሩ የሚያስችል ክፍት ምንጭ የMCP አገልጋይ — ለተማሪ፣ ለአስተማሪና ለትምህርት ንድፍ ባለሙያዎች የሚያገለግሉ መሣሪያዎች፣ የመጻፍ ተግባራት በተገደቡ እና ለተማሪ መረጃ አማራጭ ስም-መሰወር ያለው።"
url: https://github.com/vishalsachdev/canvas-mcp
source_code: https://github.com/vishalsachdev/canvas-mcp
author: "Vishal Sachdev"
author_url: https://github.com/vishalsachdev
resource_type: [developer tool, agent skill]
access: [free]
license: "MIT"
last_verified: "2026-11-16"
foundations: [agentic-ai]
technology: [llm]
audience: [instructors, instructional designers, administrators, learners]
level: [higher ed]
connected_resources: []
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
connected_concepts: [agentic-ai, institutional-ai-infrastructure]
---

*ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።*

**Canvas MCP** በVishal Sachdev የተሠራ የ[[open-source|ክፍት ምንጭ]] Model Context Protocol አገልጋይ ሲሆን፣ የAI ደንበኛን ከCanvas LMS ቅጂ ጋር ያገናኛል፦ agentው የተማሪውን መጪ ሥራዎች መዘርዘር፣ የትምህርት ክፍሉን ተግባራትና የተላኩ ሥራዎች ማንበብ፣ ለክፍሉ መልእክት መላክ፣ ወይም ትምህርት ክፍሉን ለተደራሽነት መመርመር ይችላል — ይህም ሁሉ በአገልጋዩ በሚያቀርባቸው መሣሪያዎች እንጂ በአጋጣሚ የማያ ገጽ መቃኘት አይደለም።

## በእሱ ምን ማድረግ ይቻላል

አገልጋዩ ሦስት የመሣሪያ ቤተሰቦችን ያቀርባል። የተማሪ መሣሪያዎች «በዚህ ሳምንት ምን ማስገባት አለብኝ»፣ «ሁሉንም አስገብቻለሁ?»፣ «ስንት የፈተና ሙከራ ቀርቶኛል» የሚሉትን በCanvas የራሱ `self` የመጨረሻ ነጥቦች ላይ ይመልሳሉ። የአስተማሪ መሣሪያዎች ተግባራትን ይዘረዝራሉ እና ይፈጥራሉ፣ የተላኩ ሥራዎችን ያነባሉ፣ በአንድ ጊዜ ውጤት ይሰጣሉ፣ ውይይቶችን ይልካሉ እና የተግባር [[learning-analytics|ትንታኔ]] ያወጣሉ። የትምህርት ንድፍ ባለሙያዎች መሣሪያዎች የትምህርት ክፍል ጥራት ፍተሻዎችንና የWCAG ተደራሽነት ቅኝቶችን ይሸፍናሉ። በአጠቃላይ እስከ 128 መሣሪያዎች ይገኛሉ፣ ሆኖም ነባሪው መገለጫ ያነሱ ይመዘግባል፤ በባህሪ የተገደቡ መሣሪያዎች ቁጥሩን ይጨምራሉ። ከመሣሪያዎቹ በተጨማሪ፣ ስምንት የagent ክህሎቶች በርካታ ደረጃ ያላቸውን የሥራ ደንቦች ያዘጋጃሉ — ሳምንታዊ እቅድ፣ የጠዋት የትምህርት ክፍል ጤና ፍተሻ፣ የጅምላ ውጤት አሰጣጥ ውሳኔ ዛፍ፣ የእኩዮች ግምገማ ሂደት፣ ከሴሚስተር መጀመሪያ በፊት የትምህርት ክፍል ኦዲት — እነዚህም በ`skills.sh` በኩል ከ40 በላይ agentዎች ውስጥ ሊጫኑ ይችላሉ።

## ለማን ነው

agent በትምህርት ክፍል ዙሪያ ያለውን የተለመደ ንባብና የመልእክት ልውውጥ እንዲያስተናግድ የሚፈልጉ አስተማሪዎች፣ እና ከLMS ጋር የተገናኘ agent በትክክል ምን ሊደርስ እንደሚችል የሚገመግሙ [[institutional-ai-infrastructure|የተቋም ቡድኖች]]። የትምህርት ንድፍ ባለሙያዎች እዚህ ለራስ-ሰር የትምህርት ክፍል ግምገማ በጣም የቀረበውን ነገር ያገኛሉ። ፕሮጀክቱ ከአጠቃላይ [[conversational-ai|ቻትቦት]] ይልቅ በአንድ ተቋም LMS ደረጃ ላይ ያሉ [[agentic-ai|በagent ላይ የተመሠረቱ መሣሪያዎች]] የተሠራ ምሳሌ ነው።

## ማስታወሻዎችና ጥንቃቄዎች

ማዋቀሩ በአካባቢ ይከናወናል፦ Python 3.11 ወይም ከዚያ በላይ፣ የCanvas API ቶክንና URL፣ እና የMCP ደንበኛ፤ ለClaude Desktop ደግሞ በሁለት ጠቅታ የሚከፈት ቅጥያ አለ። ይፋዊው የሚስተናገድ አገልጋይ ከአገልግሎት ወጥቷል፣ ስለዚህ የጋራ ዝርጋታ ማለት ከተቋሙ የራሱ የማንነት ማረጋገጫ ጀርባ ራስን ማስተናገድ ማለት ነው። የመጻፍ መሣሪያዎች ተገድበዋል — የHTTP አገልጋዮች የመጻፍ መሣሪያዎች በግልጽ ካልተፈቀዱ በንባብ ብቻ ይሠራሉ፣ ስረዛዎች የማረጋገጫ ቶክን ይጠይቃሉ፣ የኮድ ማስኬጃም ሲወድቅ በራሱ በሚዘጋ ሳንድቦክስ ውስጥ ይሠራል። የግላዊነት ቁጥጥሮች በራስ ተነሳሽነት የሚበሩ ናቸው፦ የምላሽ ስም-መሰወር፣ የኢሜይል መደበቅና የPII ማጣሪያ መንቃት አለባቸው፤ README እነዚህ ለFERPA ግዴታዎች ድጋፍ ሊሰጡ እንደሚችሉ፣ ነገር ግን ተገዢነትን እንደማይመሠርቱ በጥንቃቄ ይገልጻል፤ ይህም በዝርጋታውና በተመረጠው የAI አቅራቢ ላይ የተመካ ነው። በአገልጋዩ ውስጥ ቴሌሜትሪ የለም፣ ነገር ግን Canvas እና የተመረጠው ደንበኛ የራሳቸውን መዝገብ ይይዛሉ። ፕሮጀክቱ በMIT ፈቃድ የተለቀቀ፣ በንቃት የሚገነባ ሲሆን፣ የራሱ መመሪያዎች ስለ አሁኑ የመሣሪያ ስሞችና ውቅር ስልጣን ያላቸው ናቸው።
