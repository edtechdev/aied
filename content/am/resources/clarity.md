---
title: "Clarity"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/clarity"
source_updated: "2026-09-24T05:29:55-04:00"
translation_note: "ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።"
type: resource
summary: "ክፍት ምንጭ የሆነ የAgent Skill እና ግላዊ የአሳሽ አርታዒ፣ ለግልጽ ጽሑፍ የሚያገለግሉ አሥራ ስምንት ሕጎችን ለጽሑፍ ወደ ረቂቅ፣ ዳግም አጻጻፍ እና ግምገማ ሁነታዎች ይለውጣሉ።"
url: https://clarity.addy.ie/
source_code: https://github.com/addyosmani/clarity
author: "Addy Osmani"
author_url: https://addyosmani.com/
resource_type: [agent skill, application]
access: [free]
license: "MIT"
last_verified: "2026-09-24"
foundations: [ai-literacy, critical-thinking]
technology: [generative-ai, prompt-engineering, open-source]
assessment: [feedback]
discipline: [writing education]
audience: [instructors, learners, researchers, instructional designers]
level: [higher ed, adult learning]
confidence: high
connected_resources: [education-agent-skills, id-toolbox]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
connected_concepts: [ai-literacy, critical-thinking, generative-ai, prompt-engineering, feedback, assessment, writing-education]
---

*ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።*

**Clarity** የAgent Skill ን ከአሳሽ አርታዒ ጋር ያጣምራል፤ ሁለቱም «ማንባቢውን የሚያገኝ» ጽሑፍ ለመጻፍ በአሥራ ስምንት ሕጎች ላይ የተመሠረቱ ናቸው። ክህሎቱ እንደ Claude Code እና Codex ባሉ የኮድ ወኪሎች ውስጥ በ`npx skills add addyosmani/clarity` ይጫናል፣ ከዚያም በሦስት ሁነታዎች ይሠራል፦ የግምገማ ሁነታ ረቂቅን ይተቻልና ፋይሉን ሳይነካ ይተወዋል፣ የዳግም አጻጻፍ ሁነታ ረቂቅን በቦታው ላይ ያርትዓል፣ የቃለ-መጠይቅ ሁነታ ደግሞ መጀመሪያ ጸሐፊውን ጥያቄዎች ይጠይቃልና ከመልሶቹ ጋር አብሮ ይጽፋል። ጸሐፊው የሚያገኘው [[feedback|ግብረመልስ]] ከቅጥ ይልቅ ወደ ይዘት ያነጣጥራል። ሕጎቹ ጽሑፉ ለማን እንደሆነና እሱም ምን እንደሚያውቅ ይጠይቃሉ፣ ከርዕሰ-ጉዳዮች ይልቅ የይገባኛል ጥያቄዎችን፣ ከረቂቅ ሐሳቦች ይልቅ ተጨባጭ ነገሮችን ያስገድዳሉ፣ ሙሌትንም የቃላት ችግር ሳይሆን ጽሑፉ ለምን እንደሆነ አለማወቅ ችግር አድርገው ይመለከቱታል።

የአሳሽ አርታዒው በገጹ ውስጥ በአካባቢው ይሠራል፤ ረቂቅንም አይሰቅልም። የማሽን ጽሑፍ ምልክቶችን፣ የንባብ ቀላልነትንና በይዘት ላይ ያሉ ክፍተቶችን ያሳያል፣ ይህም [[generative-ai|አመንጪ AI]] ያመነጨውን ጽሑፍ ወደ ማንባቢ ከመድረሱ በፊት ለመገምገም ጠቃሚ ያደርገዋል። ፕሮጀክቱ ግቡ በሚታወቅ መልኩ የጸሐፊው የሆነ ጽሑፍ መሆኑን፣ [[ai-detection|የAI ማወቂያ]]ን ለማለፍ የተነደፈ ጽሑፍ መሆን እንዳልሆነ በግልጽ ይናገራል፤ ይህም AI የተደገፈ [[writing-education|ጽሑፍ]]ን በተመለከተ መመሪያ ሲያወጡ አስተማሪዎች የሚለዩት ልዩነት ነው።

## በመቀበሉ በፊት ማወቅ ያለብዎት ነገር

ማከማቻው የግምገማ ፕሮቶኮል፣ በ`samples/` ውስጥ የቀድሞና የኋለኛ ናሙናዎችን እና ከክህሎቱ ጀርባ ያሉ የማጣቀሻ ፋይሎችን ያትማል፣ ስለዚህ ገምጋሚ ሕጎቹ እንዴት እንደሚሠሩ ማየት ይችላል እንጂ የይገባኛል ጥያቄውን በእምነት መቀበል አይጠበቅበትም፤ በዚህ ያለው ገጽ ማንኛውንም የተለካ ውጤት አይደግምም። ጸሐፊው Addy Osmani ነው፣ ፈቃዱ MIT ነው፣ ሥራውም የማንኛውም ተቋም ምርት ሳይሆን ራሱን የቻለ ነው። አዲስና ንቁ ነው፦ በኦገስት 2026 የተፈጠረ፣ 54 commit፣ ሦስት የተለቀቁ ስሪቶች ሲኖሩት የመጨረሻው በዚያው ሴፕቴምበር ስሪት 0.2.1 ነበር፣ በሴፕቴምበር 2026 ሲፈተሽም በግምት 250 ኮከቦች ነበሩት። ሦስት አስተዋጽኦ አድራጊዎች ለውጦችን አስገብተዋል። የክህሎቱ መመሪያዎች አንባቢው አስቀድሞ በሚያሂደው ወኪል ውስጥ ይጫናሉ፣ ስለዚህ የተለመዱት የ[[prompt-engineering|prompt ምህንድስና]] ማስጠንቀቂያዎች ይሠራሉ፦ የትችቱ ጥራት በተሰጠው ረቂቅ ላይ ይመሠረታል።
