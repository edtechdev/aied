---
title: "LearnHarness"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/learnharness"
source_updated: "2026-11-02T07:40:00-05:00"
translation_note: "ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።"
type: resource
summary: "በAGPL-3.0 ፈቃድ የተለቀቀ ነጻና ክፍት ምንጭ የዴስክቶፕ መተግበሪያ ሲሆን፣ በውስጡ የAI agentዎች ተማሪው አስቀድሞ የተረዳውን ይለካሉ፣ ወደ ግቡ የሚወስድ የጥገኝነት ካርታ ያቅዳሉ፣ በአንድ ጊዜ አንድ የአመክንዮ እርምጃ ያስተምራሉ፣ ልምምድንም ያስተካክላሉ — በዓረፍተ ነገሮችና በአመክንዮ ሰንሰለቶች የተሠራ ቀጣይ የእውቀት ግራፍ ጋር፤ በኋላ የሚመጡ ክፍለ ጊዜዎች ከመጀመሪያ ሳይጀምሩ ያንን ያነባሉ።"
url: https://learnharness.ai
source_code: https://github.com/amosblomqvist/learnharness
author: "Amos Blomqvist"
author_url: https://github.com/amosblomqvist
resource_type: [ai tutor, application]
access: [free]
license: "AGPL-3.0"
last_verified: "2026-11-02"
foundations: [agentic-ai]
pedagogy: [mastery-learning, scaffolding, productive-failure]
technology: [generative-ai, intelligent-tutoring, llm]
audience: [learners, instructors, educational technology developers]
confidence: high
connected_resources: [deeptutor]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
connected_videos: [learnharness-agent-harness]
connected_concepts: [agentic-ai, intelligent-tutoring, mastery-learning, scaffolding]
---

*ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።*

**LearnHarness** ለ[[agentic-ai|በagent የሚደገፍ]] ትምህርት የሚያገለግል የዴስክቶፕ መተግበሪያ ሲሆን፣ ትምህርት ክፍልን በርዕስ ዝርዝር ላይ ሳይሆን [[prior-knowledge|ተማሪው አስቀድሞ በሚረዳው ነገር]] ላይ ያዋቅራል። ፕሮጀክቱ አራት እርምጃዎችን ይገልጻል፦ **መለካት**፣ ግቡ የሚመሠረትባቸውን ሐሳቦች በመመርመር ግንዛቤ የሚያበቃበትን ቦታ ማግኘት፤ **ማቀድ**፣ ወደ ግቡ የሚወስደውን የጥገኝነት ካርታ በማውጣት እንደ የትምህርት ካርታ ማሳየት፤ **ማስተማር**፣ በመተንበይ–ማብራራት–ማረጋገጥ ምት በአንድ ጊዜ አንድ የአመክንዮ እርምጃ በመሥራት ግራ መጋባት ከላዩ ላይ አንድ ነገር ከመገነባቱ በፊት እንዲስተካከል ማድረግ፤ እና **መለማመድ**፣ በተማሪው ራሱ ችግሮች ላይ ያነጣጠረ ተከታታይ የችግሮች ፍሰት።

## በእሱ ምን ማድረግ ይቻላል

ልዩ የሆነው ግብዓት የአስተሳሰብ መስክ ነው፦ ተማሪዎች መልስ ብቻ ከመስጠት ይልቅ አመክንዮአቸውንና ጥርጣሬአቸውን ይጽፋሉ ወይም ይናገራሉ፤ ፕሮጀክቱ ይህን እንደ ትክክል/ስህተት መዝገብ ሳይሆን agentው አመክንዮን የሚያይበት መንገድ አድርጎ ይመለከተዋል። በተጨማሪም ጥያቄዎችን በጀርባ ማጣራት፣ ምስላዊ ማብራሪያዎችን መፍጠርና በይነተገናኝ ማሳያዎችን መገንባት ይችላል።

የሚከማቸው ነገር የዓረፍተ ነገሮችንና የአመክንዮ ሰንሰለቶችን የያዘ [[knowledge-graph|የእውቀት ግራፍ]] ሲሆን፣ ከመነሻ ክፍለ ጊዜዎቻቸው ጋር የተገናኘና በኋላ በሚመጡ የማስተማርና የልምምድ agentዎች እንደ ዐውድ የሚነበብ ነው፤ ማስታወሻዎችም ሊገቡ ይችላሉ። ፕሮጀክቱ ግራፉ ሐሳቦችንና ግንኙነቶችን እንጂ የችሎታ ደረጃ ግምገማዎችን አያከማችም ይላል።

## ለማን ነው

በአስቸጋሪ የትምህርት ይዘት ላይ የሚሠሩ ራሳቸውን የሚመሩ ተማሪዎች፣ እንዲሁም promptዎቹና ሁኔታው ሊመረመሩ ሲችሉ በagent ተወላጅ የሆነ [[intelligent-tutoring|የAI አስተማሪ]] ምን እንደሚመስል ማየት የሚፈልጉ አስተማሪዎች ወይም ገንቢዎች ናቸው። በTypeScript የተጻፈ ሲሆን ከምንጩ ይሠራል፤ ሙከራዎቹም የሞዴል ጥሪ የሌላቸውና ወሳኝ መሆናቸው ተመዝግቧል።

## ማስታወሻዎችና ማስጠንቀቂያዎች

ነጻ የሚለው ሶፍትዌሩን እንጂ የሞዴል ማስኬጃውን አይመለከትም፦ ተማሪዎች የአቅራቢ ቁልፎችን፣ የደንበኝነት ምዝገባን፣ አካባቢያዊ የClaude Code CLI ወይም ከOpenAI ጋር ተኳኋኝ የሆነ ማንኛውንም endpoint ያቀርባሉ፤ ለአቅራቢውም ያለ ተጨማሪ ክፍያ ይከፍላሉ፤ ቀጥታ የሚሠራ መለኪያ የሚገመተው የሚታወቁ የAPI ወጪዎችን ብቻ ነው። መዝገቦች፣ ውይይቶችና ቁልፎች በማሽኑ ላይ እንደ ተራ ፋይሎች ይቆያሉ፤ ነገር ግን ፕሮጀክቱ አካባቢያዊ ማከማቻ ከመስመር ውጭ ማቀነባበርን አያመለክትም በማለት ያስጠነቅቃል፣ ምክንያቱም የሞዴል ጥያቄዎች፣ አማራጭ የድምፅ ጽሑፍ ማስተላለፍና የድር ምርምር ሁሉም ወደ ውጫዊ አገልግሎቶች ይደርሳሉ። የWindows x64 ገጣሚ ፊርማ የለውም፣ ስለዚህ Windows ማስጠንቀቂያ ይሰጣል። ስለ ውጤታማነት የተዘገበ ጥናት የለም፣ ስለዚህ ጉዳዩ በተለካ ውጤት ላይ ሳይሆን በተገለጸው ምክንያት ላይ የተመሠረተ ነው፤ የGitHub ማከማቻው በ2 ኖቬምበር 2026 ሲመረመር በግምት 4,800 ኮከቦች ነበሩት።
