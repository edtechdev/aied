---
title: "eLearning Prompt Library እና ActionMap Prompt Studio"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/elearning-prompt-library"
source_updated: "2026-11-28T17:58:00-05:00"
translation_note: "ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።"
type: resource
summary: "የSunil Iyer ሁለት የማስተማር ዘዴ ንድፍ መጋዘኖች፦ 22 የቅዳና-ለጥፍ የAI promptዎች ቤተ-መጻሕፍት፣ እያንዳንዱም የሚጠቀመው የመማር ቲዎሪ ተመድቦበታል፤ እንዲሁም ActionMap Prompt Studio፣ የአፈጻጸም ግብና SOPን ወደ JSON prompt የሚቀይርና የሞዴሉን መልስ በቋሚ ተደራሽ ቅርፊት ውስጥ የሚያሳይ በአሳሽ ብቻ የሚሠራ ገንቢ።"
url: https://github.com/linuxsunil/elearning-prompt-library
source_code: https://github.com/linuxsunil/elearning-prompt-library
author: "Sunil Iyer"
author_url: https://github.com/linuxsunil
resource_type: [prompt or gem library, application]
access: [free]
license: "MIT (the prompt library; the studio states none)"
last_verified: "2026-11-28"
foundations: [ai-literacy, learning-design]
pedagogy: [learning-theories]
technology: [generative-ai, prompt-engineering]
audience: [instructional designers, educational technology developers, curriculum designers]
connected_resources: []
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]
---

*ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።*

**eLearning Prompt Library** በSunil Iyer የተሠራ የGitHub መጋዘን ነው፤ ለማስተማር ዘዴ ንድፍ አዘጋጆች፣ ለeLearning ገንቢዎችና ለL&D የፕሮጀክት አስተዳዳሪዎች የተጻፉ [[prompt-engineering|የAI promptዎችን]] ይሰበስባል። ሃያ ሁለት የprompt ፋይሎች በሰባት የምድብ አቃፊዎች ውስጥ ይገኛሉ — [[learning-design|የማስተማር ዘዴ ንድፍ]]፣ የይዘት ዝግጅት፣ Articulate Storyline እና Rise፣ ግምገማ፣ የፕሮጀክት አስተዳደር፣ QA እና ክለሳ፣ እንዲሁም የAI ሚዲያ። እያንዳንዱ ፋይል በቅንፍ የተዘጉ የቦታ ያዢዎችን የያዘ የቅዳና-ለጥፍ ብሎክ ነው፣ እያንዳንዱም የሚጠቀመውን [[learning-theories|የመማር ቲዎሪ]] ይጠቅሳል፤ አንድ ተጓዳኝ የማጣቀሻ ሰነድም ስልሳ ቲዎሪዎችን በስድስት ቤተሰቦች ይዘረዝራል። የጸሐፊው አቀራረብ እንዲህ ነው፦ አጠቃላይ promptዎች ሰዎች እንዴት እንደሚማሩ ላይ ያልተመሠረተ፣ ግን የማስተማሪያ መስሎ የሚታይ ይዘት ያመነጫሉ፤ እያንዳንዱን prompt በተሰየመ ቲዎሪ መመደብ ደግሞ ስብስቡ አገልግሎት እንዲሰጥ የሚያደርገው ነው።

**ActionMap Prompt Studio** የዚሁ ጸሐፊ በአሳሽ ብቻ የሚሠራ ተጓዳኝ መሣሪያ ነው፤ በ[linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio) ይገኛል። የአፈጻጸም ግብና የምንጭ አሠራር ይወስዳል፣ ከዚያው የስልሳ ቲዎሪ ስብስብ ዋናና ሁለተኛ ቲዎሪ ይመርጣል፣ ውጤቱም በJSON ብቻ የተገደበ ዋና prompt ያጠናቅቃል። promptው በእጅ ወደ Gemini፣ Claude ወይም [[generative-ai|ChatGPT]] ይቀዳል፤ መልሱም መልሶ ይለጠፋል፤ ከዚያም ቋሚ የትምህርት ክፍል ቅርፊት በራሱ የተሟላ አንድ `.html` ፋይል አድርጎ ያቀርበዋል። በአገልጋይ ላይ የሚሠራ ነገር የለም፣ የAPI keyም አያስፈልግም።

## በእሱ ምን ማድረግ ይቻላል

መጋዘኑ በመሣሪያ ፋንታ በምርት ተግባር የተደራጀ ነው። የማስተማር ዘዴ ንድፍ promptዎቹ ከ[[bloom-taxonomy|Bloom ታክሶኖሚ]] ጋር የሚደረግ የክፍተት ትንተና፣ የግንዛቤ ጭነት ኦዲት፣ የSME ማስታወሻዎችን ወደ ትምህርት እቅድ መቀየር፣ ቲዎሪ መምረጥ፣ የGagné ዘጠኝ-ክስተት ሞጁል ማቀድ፣ የተግባር ካርታ እና የUDL ተደራሽነት ኦዲት ይሸፍናሉ። የይዘት promptዎች የstoryboard ቅርፊቶችን፣ የትረካ ስክሪፕቶችንና የARCS ተነሳሽነት ግምገማ ይገነባሉ። የStoryline እና Rise promptዎች የቀስቃሽ አመክንዮ፣ የRise ብሎክ ቅደም ተከተልና የHTML5 መስተጋብር ዝርዝሮችን ይመለከታሉ፤ የግምገማ promptዎች የቅርንጫፍ ሁኔታዎችን፣ የጥያቄ ባንኮችንና የKirkpatrick ግምገማ ዕቅድን ይሸፍናሉ፤ ሁለት የፕሮጀክት አስተዳደርና ሁለት የQA promptዎችም ስብስቡን ያጠናቅቃሉ።

promptዎቹ ከመሣሪያ ነፃ ናቸው — README በClaude፣ ChatGPT ወይም Gemini ውስጥ እንደሚሠሩ ይናገራል — የአስተዋጽኦ መመሪያውም እያንዳንዱን ጸሐፊ ሦስት እስከ አምስት አጫጭር "Notes" እንዲያቀርብ ይጠይቃል፤ እነዚህም የድግግሞሽ ምክሮችን ይይዛሉ።

ስቱዲዮው ያውን የቲዎሪ ስብስብ በሦስት ደረጃዎች ወደ ምርት መንገድ ይለውጠዋል። ግቡንና SOPውን ያስገባሉ፤ የውሳኔ ሞተሩ ቲዎሪዎቹን ይመርጣል፣ የተሻሻለውን የBloom ግሥ ደንቦችንና የ8ኛ ክፍል የንባብ ቀላልነት ጣሪያንም በpromptው ውስጥ ያካትታል፤ ያንን prompt ወደ ሞዴል ቀድተው JSONውን መልሰው ይለጥፋሉ። ከዚያም ቅርፊቱ አቀራረቡን ያቀርባል፣ ስለዚህ ደካማ የማርክአፕ ጽሑፍ የሚጽፍ ሞዴል ገጹን ማጥፋት አይችልም።

መጋዘኑ ከአንድ የምንጭ ሰነድ — የphishing ምላሽ SOP — የተሠሩትን ሁለት ውጤቶች ያካትታል፦ የማሽከርከሪያ ካርዶችና ትክክል/ስህተት ግምገማ ያለው ተገብሮ የጥናት ገጽ፣ እንዲሁም በተሳለበበት የሥራ አስፈጻሚ ኢሜይል ላይ የሚከፈትና ውጤቶቹን በጊዜ መስመር ላይ የሚያሳይ በተግባር ካርታ የተሠራ ማስሜከሪያ። ይህ ጥንድ ለጸሐፊው መግለጫ ግልጽ ማሳያ ነው፤ እሱም የጸሐፊው የራሱ ንጽጽር እንጂ ገለልተኛ ፈተና አይደለም።

ውጤቱ አንድ የHTML ፋይል ነው፤ README እንደሚለው ለድር ማስተናገጃ፣ ለRise 360 ማቀፊያ ወይም ለSCORM መጠቅለያ ይስማማል።

## ለማን ነው

ባዶ የprompt ሳጥን ፋንታ በቲዎሪ የተመደበ መነሻ የሚፈልጉ የማስተማር ዘዴ ንድፍ አዘጋጆችና የትምህርት ቴክኖሎጂ ገንቢዎች፣ እንዲሁም Articulate Rise ወይም Storyline ትምህርት ክፍሎችን የሚገነቡ የL&D ቡድኖች። የትኛው ቲዎሪ ከፕሮጀክቱ ጋር እንደሚስማማ አስቀድሞ ለሚያውቅና የprompt ድጋፍ ማዕቀፍ ለሚፈልግ ሰው ይስማማል። ለአዋቂዎችና ለ[[professional-training|የሥራ ቦታ ትምህርት]] የታለመ የሙያ ምርት ስብስብ ነው፣ ለተማሪዎች የሚያገለግል የክፍል ውስጥ መሣሪያ አይደለም።

ስቱዲዮው ያውን ሰው በኋለኛ ደረጃ ይስማማዋል፤ በዚያን ጊዜ የሚዘጋጀው ሰነድ ሳይሆን ሁኔታ ነው። የምንጭ አሠራር ስለሚጠይቅ ከማስተማሪያነቱ በፊት የሥራ ቦታ ወይም የተገዢነት መሣሪያ ነው።

## ማስታወሻዎችና ጥንቃቄዎች

- **ቁጥሮቹ አይስማሙም።** የመጋዘኑ README ባጅና የምድብ ሠንጠረዡ ሁለቱም 23 promptዎች ይላሉ፤ መጋዘኑ ግን 22 የMarkdown prompt ፋይሎችን ይይዛል፣ የራሱ የመረጃ ጠቋሚ ሠንጠረዥም በ22 ላይ ያበቃል።
- **የቲዎሪ መመደብ የጸሐፊው የራሱ ካርታ ነው።** አንድ prompt የሚጠቅሰውን ቲዎሪ በእውነት እንደሚጠቀም የሚያረጋግጥ ምንም የለም። "በማስረጃ የተደገፈ" እና "ለምርት ዝግ" የጸሐፊው መግለጫዎች ናቸው፤ እያንዳንዱ ውጤት ወደ ትምህርት ክፍል ከመግባቱ በፊት በመስኩ ባለሙያ መረጋገጥ ያስፈልገዋል። የስቱዲዮው የስልሳ ቲዎሪ ቤተ-መጻሕፍትም ያው ያልተረጋገጠ ካርታ ነው።
- **ተደራሽነት መግለጫ ነው፣ ኦዲት አይደለም።** የስቱዲዮው ቅርፊት የተቆለፈና ከWCAG 2.1 AA ጋር የሚስማማ ተብሎ ተገልጿል፤ በሦስተኛ ወገን የተደረገ ምርመራ ግን አልተዘገበም። ከሞዴል ከተጻፈ ገጽ የተሻለ መነሻ አድርገው ይመልከቱት፣ የተገዢነት መዝገብ አድርገው አይደለም።
- **የማሳያው ንጽጽር የጸሐፊው ነው።** ከአንድ SOP የተሠሩ ሁለት ውጤቶች ተገብሮ ገጽን ከተግባር ካርታ ካለው ማስሜከሪያ ጎን ለጎን ያሳያሉ፤ ሁለተኛው የበለጠ እንደሚያስተምር ግን አልተለካም።
- **ፈቃዱ በሁለቱ መካከል ይለያያል።** የprompt ቤተ-መጻሕፍቱ በMIT ፈቃድ ሥር ነው፤ በእውቅና ማጣቀሻ ለመቅዳትና ለማስተካከል ነፃ ነው። የስቱዲዮው መጋዘን ምንም ፈቃድ አይገልጽም፣ ስለዚህ ኮዱ ሊነበብ ይችላል እንጂ ለድጋሚ አጠቃቀም ፈቃድ የለውም።
- **በጣም አዲስና ያልተመረመረ።** ቤተ-መጻሕፍቱ አንድ አስተዋጽኦ አድራጊና ሁለት ኮከቦች አሉት፣ የተፈጠረውም ኖቬምበር 15, 2026 ነው፤ ስቱዲዮው ኖቬምበር 26, 2026 በስምንት commitዎችና በሁለት ኮከቦች ተፈጠረ። ለሁለቱም የተለቀቀ ልቀት የለም። የተቀባይነት ቁጥሮቹ ኖቬምበር 28, 2026 ላይ እንደተነበቡ ናቸው።
- **በሞዴል ላይ የተመሠረተ።** የስቱዲዮው የውጤት ጥራት ሞዴሉ በሚመልሰው JSON ላይ የተመሠረተ ነው፤ የተበላሸ መልስም ሆነ ተገቢ ያልሆነ የቲዎሪ ምርጫ ሳይለወጥ ወደ ቅርፊቱ ይገባል።
