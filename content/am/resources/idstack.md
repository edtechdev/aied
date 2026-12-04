---
title: "idstack"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/idstack"
source_updated: "2026-09-24T05:08:48-04:00"
translation_note: "ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።"
type: resource
summary: "አንድ ትምህርት ክፍልን ከማስተማር ንድፍ የማስረጃ መሠረት ጋር የሚያመሳክሩ አስራ አንድ የClaude Code ስኪሎች ክፍት ምንጭ ስብስብ፤ እያንዳንዱን ምክር በማስረጃ ደረጃው ምልክት ያደርጋል።"
url: https://idstack.org/
source_code: https://github.com/savvides/idstack
author: "savvides"
resource_type: [agent skill, developer tool]
access: [free]
license: "MIT"
last_verified: "2026-09-24"
foundations: [learning-design, design-thinking, ai-literacy]
pedagogy: [online-teaching-and-learning, active-learning]
technology: [open-source, generative-ai, prompt-engineering]
ethics: [accessibility, universal-design-for-learning, bias-mitigation]
assessment: [assessment, formative-assessment, feedback]
audience: [instructional designers, instructors, curriculum designers, faculty developers]
level: [higher ed, adult learning]
confidence: high
connected_resources: [id-toolbox, education-agent-skills]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
connected_concepts: [learning-design, design-thinking, online-teaching-and-learning, accessibility, universal-design-for-learning, assessment, generative-ai, open-source]
---

*ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።*

**idstack** ለማስረጃ ላይ የተመሠረተ የ[[learning-design|ማስተማር ንድፍ]] አስራ አንድ ስኪሎችን የያዘ ክፍት ምንጭ ስብስብ ሲሆን፣ ከChrome የጎን ፓነል ቅጥያ ጋር አብሮ እንደ Claude Code ፕለጊን ይሰራጫል። ስኪሎቹ ትምህርት ክፍል ከመንደፍ ይልቅ ያንን ይመረምራሉ፦ ዓላማዎችን ከተሻሻለው [[bloom-taxonomy|የBloom ታክሶኖሚ]] ጋር አመሳክረው ይመድባሉ፣ በዓላማዎች፣ በተግባራትና በግምገማዎች መካከል ያለውን ገንቢ ተስማሚነት ይፈትሻሉ፣ የግንዛቤ ጭነት ችግሮችን ያመለክታሉ፣ ተደራሽነትንም ከWCAG 2.1 AA እና ከሁሉንም የሚያካትት የመማር ንድፍ ጋር አመሳክረው ይገመግማሉ። እያንዳንዱ ምክር የማስረጃ ደረጃ ይዟል፤ ከT1 ለሜታ-ትንታኔዎችና ለዘፈቀደ ሙከራዎች እስከ T5 ለባለሙያ አስተያየት። ፕሮጀክቱ ማጣቀሻዎቹ በአስራ አንድ የምርምር መስኮች የተከፋፈሉ 108 በእኩዮች የተገመገሙ ጥናቶችን እንደሚያስተጋቡ ይናገራል፤ ይህ ቁጥር የፕሮጀክቱ የራሱ የይገባኛል ጥያቄ ነው፣ ማጣቀሻ ዝርዝሩም በMarkdown ስለታተመ ገምጋሚ ማረጋገጥ ይችላል።

ትምህርት ክፍሎች በCanvas API ግንኙነት፣ በIMS Common Cartridge ፋይል፣ በSCORM ጥቅል፣ ከፍጥረት መሣሪያ በተወጣ የPDF ወይም በተለጠፉ ሰነዶች በኩል ይገባሉ። የጋራ የፕሮጀክት መግለጫ ትምህርት ክፍሉን በክፍለ-ጊዜያት መካከል ያስታውሳል፣ የሥራ መስመር ስኪል ደግሞ የተጠናቀቀውን ሥራ ዘሎ የንድፍ ደረጃዎችን በሰንሰለት ያገናኛል። ግምገማዎች በስምንቱ የQuality Matters መስፈርቶችና በCommunity of Inquiry ማዕቀፍ ላይ ሪፖርት ያደርጋሉ፤ የማስተማር፣ የማህበራዊና የግንዛቤ መገኘትን ለያይተው ከዚያም ምክሮችን በከባድነት ደረጃ ይደርድራሉ።

## ከመውሰዱ በፊት ማወቅ ያለብዎት

ፕለጊኑ ለመግጠም Claude Code እና bash shell ይፈልጋል፤ PowerShell እና cmd የማዋቀሪያውን ስክሪፕት ማሄድ አይችሉም፣ ለነጥብ አዝማሚያዎችም Python 3 ይመከራል። የትምህርት ክፍሉ ውሂብ በአንባቢው የራሱ ማሽን ላይ ባለው የፕሮጀክት አቃፊ ውስጥ ይቆያል፣ ተጠቃሚው ካልጠራው ውህደት በስተቀር — ለምሳሌ የCanvas API ጥሪ — ከዚያ አይወጣም። የChrome ቅጥያው ቀጥታ ግምት የአንባቢው የራሱ ነፃ የGoogle AI Studio API ቁልፍ ይፈልጋል፤ ሆኖም የማስመሰል ሁነታ ያለ ቁልፍ ያሳየዋል። ፕሮጀክቱ ራሱን በስሪት 3.5.1.0 ላይ beta ብሎ ይሰይማል፣ በአነስተኛ ስሪቶች መካከል ስለሚኖሩ ሰባሪ ለውጦችም ያስጠነቅቃል፤ በተሰየመ ደራሲ ሳይሆን በsavvides የGitHub አካውንት ስር ተለቋል።
