---
title: "የMoodle AI ጽሑፍ ጥያቄ ዓይነት"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/moodle-qtype-aitext"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።"
type: resource
summary: "ነፃ ምንጭ የሆነ የMoodle ጥያቄ ዓይነት (GPL v3) ሲሆን፣ ነፃ ጽሑፍ መልሶችን በትልቅ የቋንቋ ሞዴል ከየጥያቄው ጋር በተያያዘ በተጻፈ prompt እና አማራጭ የምልክት አሰጣጥ መርሐ ግብር መሠረት ይገመግማል፤ OpenAI፣ Azure ወይም በራሱ የተስተናገደ የOllama ሞዴል ይጠቀማል፣ የAI ግብረመልስም ለሰው ገምጋሚ ያሳያል።"
url: https://github.com/marcusgreen/moodle-qtype_aitext
source_code: https://github.com/marcusgreen/moodle-qtype_aitext
author: "Marcus Green"
resource_type: [developer tool]
access: [free]
license: "GPL v3 or later"
last_verified: "2026-11-12"
technology: [generative-ai, llm, open-source]
assessment: [automated-essay-scoring, ai-feedback-quality, formative-assessment]
foundations: [academic-integrity]
audience: [instructors, educational technology developers, administrators]
level: [higher ed, k 12]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
connected_concepts: [automated-essay-scoring, ai-feedback-quality, formative-assessment, assessment-validity, open-source, academic-integrity]
---

*ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።*

አብዛኞቹ የAI የፈተና ውህደቶች እያንዳንዱን መልስ ወደ ቋሚ የግምገማ ጥሪ ይልካሉ። ይህ የMoodle ጥያቄ ዓይነት ግን ተቃራኒውን ያደርጋል፦ [[rubrics|የግምገማ መስፈርቱን]] የሚጽፈው አስተማሪው ነው። እያንዳንዱ ጥያቄ ሞዴሉ መልሱን እንዴት እንደሚገመግም የሚነግረውን **prompt** እና ምልክቶች እንዴት እንደሚሰጡ የሚገልጽ አማራጭ **የምልክት አሰጣጥ መርሐ ግብር** ይይዛል፤ ስለዚህ "በያውነት ጊዜ አንድ ዓረፍተ ነገር ጻፍ" የሚል እቃ ያለ ስህተት አሥር ምልክቶች፣ ለተበላሸ ሰዋሰው ዜሮ፣ ለእያንዳንዱ የፊደል ስህተት አንድ ምልክት እንዲቀነስ መወሰን ይችላል። ሞዴሉ ምልክትና [[feedback|አስተያየት]] ይመልሳል፣ አስተማሪውም በእጅ ሲያመላክት ያንን አስተያየት ከመልሱ ጎን ማየት ይችላል።

## በእሱ ምን ማድረግ ይችላሉ

በማንኛውም የMoodle ፈተና ውስጥ የAIText ጥያቄ ያክሉ፣ promptኑንና የምልክት አሰጣጥ መርሐ ግብሩን ይጻፉ፣ ከዚያም በቅድመ-እይታ ሙከራዎች ውስጥ ከመዞር ይልቅ በአርትዖት ቅጹ ውስጥ ባለው AJAX **prompt መፈታኛ** promptዎችን ይፈትኑ። ግምገማው የሚካሄደው ከጥያቄ ዓይነቱ ጋር አብረው መጫን ያለባቸው ሁለት አጃቢ የጥያቄ ባህሪያት (ፈጣንና የዘገየ) አማካኝነት ነው፤ ይህም የAI ምልክት አሰጣጥን ከMoodle ዋና ባህሪያት ለይቶ ይይዛል፤ የቀድሞውን `interactivecountback` ባህሪ የተጠቀሙ ነባር ሙከራዎች በማሻሻያ ጊዜ ይዛወራሉ። ሞዴሉ የማይደረስበት ከሆነ ግምገማው ስህተት ከመስጠት ይልቅ ይወርዳል፣ ስለዚህ ሙከራ አይጠፋም። ጥያቄው የፈተና አገር በቀል ዓይነት ስለሆነ ውጤቶች እንደሌላው እቃ ሁሉ በውጤት መዝገብ ውስጥ ይገባሉ፤ ይህም [[automated-assessment|ራስ-ሰር ግምገማን]] እንደ ማሳያ ሳይሆን እንደ ሙከራ ከመውሰድ በፊት አንድ የትምህርት ክፍል ቡድን የሚፈልገው ነገር ነው።

ንድፉ በተጨማሪም የግምገማ መስፈርቱን [[ai-feedback-quality|የግብረመልስ ጥራት]] በሚወሰንበት ቦታ ያስቀምጣል፦ በአቅራቢው ነባሪ ውስጥ ሳይሆን በአስተማሪው በተጻፈው prompt ውስጥ። መስፈርቶቹ ሊታዩና ሊሻሻሉ ይችላሉ፣ ሆኖም የጥራቱ ጣሪያ መስፈርቱ ራሱ ነው፣ ግልጽ ያልሆነ promptም ግልጽ ያልሆነ ምልክት አሰጣጥ ያመጣል። ተቋማት ወደ እሱ የሚዞሩት [[formative-assessment|የምርመራ ግምገማ]] በሚመረኮዝባቸው ዝቅተኛ ተጽዕኖ ያላቸውና ተደጋጋሚ ፍተሻዎች ውስጥ ነው፤ በሌላ መንገድ አንድ ሰው በሌሊት አርባ አጭር መልሶችን ማንበብ ይኖርበታል።

## ለማን ነው

ጣቢያውን አስቀድመው የሚያስተዳድሩ የMoodle አስተዳዳሪዎችና ገንቢዎች፣ ያለ የተለየ መድረክ ወይም የንግድ ፈቃድ የAI ምልክት አሰጣጥ የሚፈልጉ አስተማሪዎች፣ እንዲሁም ለማጥናት ቁጥጥር የሚደረግበት የግምገማ ሂደት የሚያስፈልጋቸው ተመራማሪዎች። Moodle 4.5 ወይም ከዚያ በኋላ ያለውን ስሪት እና የሞዴል API መዳረሻ ይፈልጋል፣ ይህም በMoodle የAI ንዑስ ሥርዓት በኩል OpenAI ወይም Azure፣ ወይም በLocal AI Manager በኩል በራሱ የተስተናገደ የOllama አብነት ሊሆን ይችላል፤ የኋለኛው የተማሪዎችን ጽሑፍ በአካባቢያዊ መሠረተ ልማት ላይ ይይዛል። ተሰኪው በMarcus Green ይጠበቃል፣ በMoodle ተሰኪዎች ገበያ ላይ ይገኛል፣ በጽሑፉ ወቅትም 33 ኮከቦችና 36 ሹካዎች ነበሩት።

## ማስታወሻዎችና ማስጠንቀቂያዎች

[[open-source|ክፍት ምንጭ]] በGPL v3 ወይም ከዚያ በኋላ ባለው ፈቃድ፣ ሆኖም ነፃ መሆን ለማስኬድ ነፃ ማለት አይደለም፦ የሞዴሉን API የሚከፍል አንድ ሰው አለ፣ የምልክት አሰጣጡ ጥራትም በሞዴል ምርጫና በ[[prompt-engineering|prompt ንድፍ]] ላይ ይመሠረታል። ርቀት ላይ ያለ አቅራቢ ሲጠቀም ነፃ ጽሑፍ መልሶች የMoodle አገልጋይን ለቀው ይወጣሉ፣ ስለዚህ ምን ሊላክ እንደሚችል የሚወስነው የተቋሙ የውሂብ ስምምነት ነው፤ በራሱ የተስተናገደው የOllama መንገድ የተማሪዎችን ሥራ ወደ ውጭ መላክ ለማይችሉ ጣቢያዎች አለ። ማከማቻው የታተመ የትክክለኛነት ወይም የስምምነት ጥናት አልገለጸም፣ ስለዚህ የ[[llm]] ምልክት አሰጣጥ ከሰው ምልክት አሰጣጥ ጋር እኩል ነው በሚል ግምት ተሰኪውን መቀበል የለበትም። [[assessment-validity|ትክክለኛነት]] ማንኛውም ውጤት ክብደት ከመያዙ በፊት በአካባቢው ከሰው ውጤቶች ጋር ተነጻጽሮ መረጋገጥ አለበት። አጃቢ ባህሪያቱ ጠንካራ ጥገኝነት ናቸው፦ የጥያቄ ዓይነቱን ብቻ መጫን ጥያቄዎቹ ምልክት የማይደረግባቸው ያደርጋል።
