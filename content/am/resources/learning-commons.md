---
title: "Learning Commons"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
translation_of: "resources/learning-commons"
source_updated: "2026-12-17T13:51:04-05:00"
translation_note: "ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።"
type: resource
summary: "ለትምህርት ምርቶች ክፍት የAI መሠረተ ልማት፦ የመስፈርቶችና የሥርዓተ ትምህርቶች የእውቀት ግራፍ፣ የLLM ውጤትን ለመመዘን ገምጋሚዎች፣ ከሞዴል ነፃ የሆኑ ለአስተማሪ የሥራ ሂደቶች የኤጀንት ስኪሎች፣ እንዲሁም ሥርዓተ ትምህርቶችን ወደ የመማር አስተዳደር ስርዓት ለመጫን Curriculum Sync።"
url: https://learningcommons.org/
source_code: https://github.com/learning-commons-org
author: "Learning Commons"
author_url: https://learningcommons.org/about-us/
resource_type: [collection of tools, dataset or benchmark, agent skill]
access: [free with account]
license: "Code MIT (Knowledge Graph, Evaluators) and Apache-2.0 (Agent Skills); educational datasets licensed per publisher and per dataset"
last_verified: "2026-12-17"
foundations: [curriculum-design]
technology: [open-source]
audience: [software developers, educational technology developers, curriculum designers]
level: [k 12]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
connected_concepts: [curriculum-design, open-source, educational-nlp, agentic-ai, edtech-platform, llm]
---

*ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።*

**Learning Commons** በእውነተኛ የሥርዓተ ትምህርት ይዘት ላይ የAI ባህሪያትን ለመጨመር ሦስት ክፍት መሣሪያዎችን ያትማል — የአካዳሚክ መስፈርቶችን፣ ሥርዓተ ትምህርቶችንና የመማር ሳይንስ ምርምርን የሚያካትት **[[knowledge-graph|የእውቀት ግራፍ]]**፣ የተመነጨ ጽሑፍን ለመፍረድ **ገምጋሚዎች** ቤተ መጻሕፍት፣ እና ለተለመዱ የአስተማሪ የሥራ ሂደቶች ከሞዴል ነፃ የሆኑ **[[agentic-ai|የኤጀንት ስኪሎች]]** — እና ሥርዓተ ትምህርቶችን ወደ [[edtech-platform|የመማር አስተዳደር ስርዓት]] ለመጫን Curriculum Sync የሚጨምር መድረክ ያካሂዳል።

## በእሱ ምን ማድረግ ይቻላል

**የተመነጨ ይዘትን ከመስፈርት ጋር ማስማማት።** የእውቀት ግራፉ መስፈርቶችን፣ [[curriculum-design|ሥርዓተ ትምህርቶችን]]ና ምርምርን በአንድ የጋራ የመረጃ አቀራረብ ስር እንደ አካላትና ግንኙነቶች ይቀርጻል። አንድ ምርት አንድ ንጥል ማነጣጠር ያለበትን መስፈርት መፈለግ፣ የቅድመ-ሁኔታ ግንኙነቶችን መከታተል፣ ወይም የአጋዥ አስተማሪ ይዘትን ሊያስተምረው በሚገባው ሥርዓተ ትምህርት ላይ መሠረት ማድረግ ይችላል፤ የራሱን የውሂብ ማስተላለፊያ መስመር ሳይገነባና ሳያስተዳድር።

**የተመነጨ ውጤት ተማሪዎች ከማዩት በፊት ይመዝኑት።** **ገምጋሚዎቹ** የ[[llm|LLM ውጤት]] ባህሪያትን — የጽሑፍ ውስብስብነት፣ [[feedback|ግብረመልስ]]፣ ከመስፈርት ጋር መስማማትና ዘላቂ ክህሎቶችን — ይለካሉ፤ በnpmና በPyPI ላይም እንደ Pythonና TypeScript SDKዎች ይሰጣሉ። በተግባር ፕሮምፕት ወይም ሞዴል ሲቀየር እንደ ድግግሞሽ ማረጋገጫ፣ በእጩ ሞዴሎች መካከል እንደ ንጽጽር፣ ወይም በተመነጩ ንጥሎችና ማብራሪያዎች ላይ እንደ ማጣሪያ ይሠራሉ።

**የአስተማሪ የሥራ ሂደትን በኤጀንት ስኪሎች ማሸግ።** Learning Commons [የኤጀንት ስኪሎችን](https://github.com/learning-commons-org/agent-skills) ያትማል፤ እነዚህ ለተወሰነ የአስተማሪ የሥራ ሂደት መመሪያዎችን፣ ማጣቀሻዎችንና [[guardrails]] በአንድ ላይ በማሰባሰብ AI ረዳቶች ከመስፈርት ጋር የተስማሙ የK-12 ማስተማሪያ ቁሳቁሶችን እንዲያዘጋጁ የሚረዱ ክፍት፣ ከሞዴል ነፃ የሆኑ ስኪሎች ናቸው። የአሁኑ ስብስብ አምስት ሥራዎችን ይሸፍናል፦ አጭር የሂሳብ የመረዳት ማረጋገጫ ማመንጨት፣ ነባር የትምህርት ዕቅድ በሚጠቅሳቸው መስፈርቶች ላይ ማወዳደርና ማስተካከል፣ የትምህርት ዕቅድን ወደ ከመስፈርት በታች/በመስፈርት/ከመስፈርት በላይ የብቃት ደረጃዎች መለየት፣ ከመስፈርት ጋር የተስማማ የትምህርት ዕቅድ መፍጠር፣ እና አንድ አስተማሪ በነባር ትምህርት ውስጥ የተማሪ ችግሮችን እንዲጠብቅ ማዘጋጀት። ስኪሎቹ ክፍት የሆነውን የኤጀንት ስኪል ቅርጸት ይጠቀማሉ — በ`npx skills add learning-commons-org/agent-skills` መጫን የሚቻሉና በClaude Code፣ Cursor ወይም Codex ውስጥ ሊያገለግሉ የሚችሉ — እንዲሁም አማራጭ የMCP አገልጋይ በኩል በእውቀት ግራፉ ላይ ሊመሠረቱ ይችላሉ። ማከማቻው በ`evals/` ውስጥ የግምገማ መስፈርቶችን ያካትታል፣ [ሰነዱ](https://docs.learningcommons.org/agent-skills/understanding-agent-skills/introduction) ስኪሎቹንና የአጠቃቀም ጉዳዮችን ያብራራል፤ የመጀመሪያዎቹ ስኪሎችና መስፈርቶች ከAnthropic ጋር በጋራ ተዘጋጅተዋል።

**ሥርዓተ ትምህርትን ወደ የመማር አስተዳደር ስርዓት ማዛወር።** Curriculum Sync የመስፈርት ካርታን አንድ የትምህርት ክፍል በLMS ውስጥ በተግባር ሊጠቀምበት የሚችል ነገር የሚያደርግ የመድረኩ ደረጃ ነው።

## ለማን ነው

የAI ባህሪያትን ወደ ሥርዓተ ትምህርትና [[assessment|ግምገማ]] ምርቶች የሚያካትቱ ገንቢዎች፣ እንዲሁም እነዚያ ምርቶች የሚስማሙበትን ውሂብ የሚያቀርቡ የሥርዓተ ትምህርት ወይም የመስፈርት ቡድኖች። [[teacher-role|አስተማሪዎች]] የኤጀንት ስኪሎቹን በራሳቸው ሊጠቀሙባቸው ይችላሉ፣ ነገር ግን የማከማቻው የራሱ አቀራረብ መሣሪያዎችን ለሚያወጡ ሰዎች የሚያገለግል መሠረተ ልማት ነው።

## ማስታወሻዎችና ጥንቃቄዎች

[[open-source|ክፍት ምንጭ]] መሆን ውሂቡን ክፍት አያደርግም። የእውቀት ግራፉና የገምጋሚዎቹ ኮድ MIT ነው፤ የኤጀንት ስኪሎች ደግሞ Apache-2.0 ናቸው፤ እያንዳንዱ የውሂብ ስብስብ ግን የራሱን የመዳረሻ መለያ — Open፣ Open + Gated፣ ወይም Gated — ይሸከማል፤ Gated ይዘት ማከማቻው በሚጠቅሳቸው ክፍት ፈቃዶች ውስጥ ስለማይካተት የመልሶ መጠቀም መብትን ከመውሰድዎ በፊት የውሂብ ስብስቦቹን ካታሎግ ያረጋግጡ። የገምጋሚዎቹ የፕሮምፕት ይዘት CC BY 4.0 ነው፣ ነገር ግን የሚጠቀምባቸው የተገለጹት CLEARና PERSUADE 2.0 ኮርፖራዎች CC BY-NC-SA 4.0 ናቸው። መድረኩና ከሱ በስተጀርባ ያሉት የውሂብ ስብስቦች መለያ ይፈልጋሉ።
