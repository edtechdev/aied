---
title: "The Pedagogical Promptbook"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/pedagogical-promptbook"
source_updated: "2026-09-24T05:37:41-04:00"
translation_note: "ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።"
type: resource
summary: "በማስረጃ ላይ የተመሠረቱ የማስተማርና የትምህርት ንድፍ ልምምዶችን የሚያገለግል፣ የተገመገሙ promptዎችን የያዘ በክፍት ተደራሽነት የቀረበ መጽሐፍ፤ እያንዳንዱ ምዕራፍ promptውን፣ የልማቱን ሂደትና የግምገማ ውጤቶቹን ያትማል።"
url: https://edtechbooks.org/promptbook
author: "David Wiley"
resource_type: [prompt or gem library, ebook or guide]
access: [free]
license: "CC BY"
last_verified: "2026-09-24"
foundations: [learning-design, ai-literacy, critical-thinking]
pedagogy: [scaffolding, metacognition, community-of-inquiry, socratic-method]
technology: [generative-ai, prompt-engineering, pedagogical-agent]
assessment: [formative-assessment, feedback, authentic-assessment, ai-feedback-quality]
audience: [instructors, instructional designers, faculty developers]
level: [higher ed, adult learning]
confidence: high
connected_resources: [writing-rhetoric-studies-in-the-loop, id-toolbox]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
connected_concepts: [learning-design, prompt-engineering, generative-ai, pedagogical-agent, formative-assessment, feedback, authentic-assessment, scaffolding, metacognition, community-of-inquiry, socratic-method, ai-literacy]
---

*ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።*

**The Pedagogical Promptbook** ማስረጃውን አብሮ የያዘ promptዎችን ያሰባስባል። እያንዳንዱ ምዕራፍ አንድ የተመሠረተ ልምምድ ወስዶ ከሱ በስተጀርባ ያለውን ምርምር ይገመግማል፣ ደራሲያኑ ያንን ምርምር ወደሚሠራ prompt ለመቀየር ያሳለፉትን ድግግሞሾች ይከተላል፣ የpromptው አፈጻጸም እንዴት እንደተገመገመ ይዘግባል፣ በመጨረሻም ሙሉውን promptና ተያያዥ ቁሳቁሶችን ያትማል። ይህ አወቃቀር ያለ ማስረጃ ከሚሰራጩ የprompt ስብስቦች ይለየዋል፦ አንባቢው አንድ prompt ከምን ጋር እንደተፈተነና እንዴት እንደተለወጠ ማየት ይችላል፤ ማስረጃውም በራሱ ትምህርት ክፍል ላይ ይሠራ እንደሆነ መወሰን ይችላል።

ምዕራፎቹ ከአንድ ትምህርት ዓይነት ይልቅ [[learning-design|የማስተማር ንድፍን]] እና የማስተማር ልምምድን ይሸፍናሉ። እነሱም የግንዛቤ ተለማምዶን በAI ወኪል promptዎች ውስጥ ማካተትን፣ የማስተማር ዓላማን በትምህርት ክፍል ንድፍ ጊዜ ግልጽ ማድረግን፣ [[generative-ai|አመንጪ AI]]ን እንደ ትብብራዊ አጋር የሚያየውን የthink-pair-share ዓይነት፣ ለቅድመ-አገልግሎት አስተማሪዎች ከመማሪያ ንድፈ-ሐሳብ ባለሙያዎች ጋር የሚደረግ ውይይታዊ ሚና ጨዋታ፣ የ[[community-of-inquiry|የመጠየቅ ማህበረሰብ]] መድረክ ራስ-ሰር የውጤት መስጫ፣ ለግል ማስተማር የሚያገለግሉ [[formative-assessment|ምርመራዊ]] [[feedback|ግብረመልስ]] ሥርዓቶች፣ በእጅ የተጻፈ ሒሳብ ላይ የውጤት አሰጣጥ እገዛ፣ ለ[[authentic-assessment|እውነተኛ ግምገማ]] የኋላ-ተኮር ንድፍ፣ የARCS ተነሳሽነት ሞዴል፣ በ[[bloom-taxonomy|የBloom ታክሶኖሚ]] በኩል ገንቢ አሰላለፍ፣ ምንጮችን ለመገምገም የእኩዮች አስተማሪነት፣ እና የGagnéን የመማር ሁኔታዎች ያካትታሉ።

## ከመጠቀሙ በፊት ማወቅ ያለብዎት

መጽሐፉ በCC BY ፈቃድ ክፍት ተደራሽ ነው፤ ይህ ለማስተማሪያ ቁሳቁሶች ካለው የፈቃድ ስፋት በጣም ልጣፍ ያለው ጫፍ ነው፦ አስተማሪዎች [[prompt-engineering|promptዎችን]] መቅዳት፣ ማስተካከልና መጠቀም ይችላሉ፣ ለንግድ ሥራም ጭምር፣ ምንጩን በትክክል እስከጠቀሱ ድረስ። ይህም promptን ለተለየ ትምህርት ክፍል ወይም ለ[[pedagogical-agent|ወኪል]] ውቅር ማስተካከልን ቀላል ያደርገዋል፤ በተመሳሳይ ስብስቦች ላይ ያሉ የበለጠ ገዳቢ ፈቃዶች ግን ይህን አይፈቅዱም። መጽሐፉ በ2026 በEdTech Books ላይ ከPDF ማውረጃና ከDOI 10.59668/2340 ጋር ታትሟል፤ አርታኢው David Wiley ነው። እያንዳንዱ ምዕራፍ ውጤቱን ብቻ ሳይሆን የግምገማውን ንድፍም ስለሚዘግብ፣ የራሳቸውን promptዎች መፈተን ለሚፈልጉና የሌላውን ፍርድ ለመቀበል ለማይፈልጉ አስተማሪዎችም እንደ ሞዴል ይሠራል።
