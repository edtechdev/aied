---
title: "GradeBench"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/gradebench"
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።"
type: resource
summary: "ከፍተኛ አቅም ያላቸው ሞዴሎች በእጅ የተጻፉ እውነተኛ የዩኒቨርሲቲ STEM መልሶችን አስተማሪው ከመረጣቸው የመስፈርት ንጥሎች ጋር እንዴት እንደሚያጣጥሙ የሚያሳይ ለሕዝብ ክፍት የደረጃ ሰንጠረዥ።"
url: https://gradebench.com/
author: "Yoonseok Yang, Hayoung Lim, Minjune Kim (Pensive)"
resource_type: [research collection, dataset or benchmark]
access: [free]
last_verified: "2026-11-17"
assessment: [automated-assessment]
technology: [generative-ai]
audience: [instructors, assessment professionals, researchers]
level: [higher ed]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
connected_concepts: [automated-assessment, assessment-validity, benchmark]
---

*ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።*

GradeBench ስለ [[automated-assessment|ራስ-ሰር ግምገማ]] ጠባብና ጠቃሚ ጥያቄ ያነሳል፦ የተማሪው በእጅ የተጻፈ መልስ፣ የአስተማሪው [[rubrics|የግምገማ መስፈርት]]፣ የማጣቀሻ መፍትሔ እና አስተማሪው በትክክል የመረጣቸው የመስፈርት ንጥሎች ከተሰጡ፣ ከፍተኛ አቅም ያለው ሞዴል ተመሳሳይ ንጥሎችን ይመርጣል? የወርቅ ምልክቶቹ ከፈተናዎችና ከአጭር ፈተናዎች የተገኙ እውነተኛ የአስተማሪዎችና የTA የመስፈርት ምርጫዎች እንጂ እንደገና የተገመገሙ የሞዴል ውጤቶች አይደሉም።

## በእሱ ምን ማድረግ ይችላሉ

የማንኛውንም የግምገማ አቅራቢ ትክክለኛነት የይገባኛል ጥያቄ ከመተማመንዎ በፊት የደረጃ ሰንጠረዡን ያንብቡ፤ ደረጃ ሰንጠረዡንም ከመተማመንዎ በፊት የተግባሩን አወቃቀር ያንብቡ። [[benchmark]] 464 ተግባራትን ይይዛል፤ እነዚህም ከአስር በላይ ተቋማት በ45 [[higher-ed|ዩኒቨርሲቲ]] ትምህርት ክፍሎች ከ125 ጥያቄዎች የተወሰዱ፣ ፕሮፌሰር ወይም TA መስመር በመስመር ያጣሯቸው የነፃ ምላሽ የፈተናና የአጭር ፈተና ንጥሎች ብቻ የተገደቡ፣ እንዲሁም ወደ ከፊል ነጥብ ያዘነበሉ ናቸው — ሙሉ ነጥብና ዜሮ ነጥብ ተግባራት ሞዴሎች ቀላል ስለሚያገኟቸው እያንዳንዳቸው በ5% ተገድበዋል።

የአሁኑ ደረጃ ሰንጠረዥ ከሰው ስምምነት በጣም በታች ይቆማል፦ ምርጡ ሞዴል 57.3% ትክክለኛ የመስፈርት መጣጣም ላይ ይደርሳል፣ ጣቢያውም ትክክለኛነትን በ1,000 መልሶች ወጪ ላይ ያስቀምጣል፤ በ0.8 ነጥብ የሚቀንስ ሞዴል ወጪው ከሰባት አንድ እጅ ገደማ ነው። ያ የወጪ ዘንግ በተግባር ጠቃሚው ክፍል ነው፣ ምክንያቱም ግምገማ የመጠን ሥራ ነው።

በነጻነት የተገነባ ሁለተኛ መሣሪያን ለማየት፣ ከLearning Design Alliance የቀረበውን [የAI ግምገማ መለኪያ](https://github.com/Learning-Design-Alliance/ai-grading-benchmark) ይመልከቱ፤ እሱም ከተስተናገደ ደረጃ ሰንጠረዥ ይልቅ እንደ ክፍት ማከማቻ ተዘጋጅቶ በ[[porcaro-ai-grading-benchmark-2026|የPorcaro ጥናት]] ተጠቃሎ ቀርቧል።

## ለማን ነው

የግምገማ መሣሪያ ውጤቶችን ያለ ግምገማ እንዲለቅ ለመፍቀድ የሚወስኑ አስተማሪዎች፣ የግዥ መስፈርቶችን የሚጽፉ የግምገማ ባለሙያዎች፣ እንዲሁም ከድርሰት ግምገማ ትስስር ይልቅ በመስፈርት ደረጃ የተገኘ ኢላማ የሚፈልጉ ተመራማሪዎች።

## ማስታወሻዎችና ማስጠንቀቂያዎች

GradeBench በPensive የታተመ ነው፤ Pensive የንግድ የAI ግምገማ መድረክ ነው፣ ስለዚህ መለኪያውና ምርቱ አንድ ባለቤት አላቸው፤ የተግባሩ አወቃቀር ተመዝግቦ ተከላካይ ነው፣ ሆኖም አቀራረቡን የአቅራቢው አድርገው ይዩት። የመስፈርት ስብስባቸው ቢያንስ አራት ንጥሎች ያሉትን የSTEM ፈተናዎች ይሸፍናል፤ ይህም ድርሰቶችን፣ አጭር መልሶችንና የውይይት ልጥፎችን ያገላልላል — አብዛኛው የ[[humanities-education|ሰብአዊ ትምህርት]] ግምገማ የሚካሄድባቸው ቅርጾች። ትክክለኛ የመስፈርት መጣጣም ጥብቅ መለኪያ ነው፦ ሁለት ገምጋሚዎች በአንድ ንጥል ላይ ሊለያዩና ሁለቱም ስለ ተማሪው ትክክል ሊሆኑ ይችላሉ። ውጤቶቹ በኖቬምበር 2026 የነበሩ የሞዴል ቅጂዎችን ይገልጻሉ፣ እንዲሁም ይለወጣሉ።
