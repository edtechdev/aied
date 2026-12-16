---
title: "SkillNet"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/skillnet"
source_updated: "2026-12-04T10:43:15-05:00"
translation_note: "ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።"
type: resource
summary: "ክፍት ምንጭ፣ በራስ የሚስተናገድ የትምህርት ክፍል ገንቢ፤ አንድን ርዕስ ወይም የተጫኑ ሰነዶችን ወደ ትምህርቶች፣ መልመጃዎች፣ በምንጮች ላይ የተመሠረተ አስተማሪና በOpenUI በቅጽበት የሚመነጩ ገጽታዎች ይለውጣል።"
url: https://skillnet.es/
source_code: https://github.com/ANFAIA/SkillNet
author: "ANFAIA"
author_url: https://skillnet.es/
resource_type: [custom app builder, application, ai tutor, developer tool]
access: [free]
license: "Apache-2.0"
last_verified: "2026-12-04"
technology: [adaptive-learning, generative-ai, personalized-learning, open-source]
level: [higher ed, adult learning]
audience: [instructors, learners, educational technology developers]
confidence: high
connected_concepts: [adaptive-learning, generative-ai, personalized-learning, open-source]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።*

**SkillNet** ከANFAIA ፕሮጀክት የተገኘ፣ በApache 2.0 ፈቃድ የተለቀቀና በራስዎ መሠረተ ልማት ላይ በDocker የሚሠራ [[open-source|ክፍት ምንጭ]] ተስተካካይ የትምህርት ክፍል ሥርዓት ነው። አንድ ርዕስ ይሰጡታል ወይም የPDF፣ DOCX፣ Markdown ወይም TXT ቁሳቁስ ይጭናሉ፤ ሥርዓቱ ትምህርቶችንና መልመጃዎችን የያዘ ትምህርት ክፍል ይገነባል፣ የተመዘገቡትን ምንጮች የሚመለስና ምንጩንና ማስረጃውን የሚያሳይ አስተማሪ ያስቀምጥበታል፣ ምዝገባዎችን፣ ሙከራዎችንና የብቃት ደረጃንም ይመዘግባል። ጣቢያው የተለቀቀውን ቅጂ በልማት ላይ እንደሆነ ይገልጻል።

## በእሱ ምን ማድረግ ይቻላል

የሚለየው ክፍል ገጽታው ነው። SkillNet እያንዳንዱን የመማር ልምድ በ[OpenUI](https://github.com/thesysdev/openui) ያዘጋጃል፤ እሱም አመንጪ የUI ማዕቀፍ ሲሆን፣ የOpenUI Lang ቋንቋው በሞዴል የሚመነጭ የገጽታ ምልክት ማድረጊያን የተጠራቀመ፣ በዥረት መልክ የሚሠራ ቅርጸት ነው፤ የአካል ክፍሎች ቤተ መጻሕፍት ወደ prompt መመሪያዎች ይቀየራል፣ ማሳያውም ቶከኖች እየመጡ ሳለ ውጤቱን ይስላል። SkillNet እውነተኛዎቹን ጥቅሎች `@openuidev/react-lang@0.2.9` እና `@openuidev/lang-core@0.2.10` በትክክለኛ ስሪት ቁጥሮች ላይ አስተካክሎ ይይዛል፣ prompt ን ከራሱ የፊት ገጽ አካል ካታሎግ በግንባታ ደረጃ ያመነጫል፣ የተመለሰውን ዘይቤም ራሱ በሚመዘግባቸው አካላት ላይ ያሳያል። የማስተካከያ ሰነዱ ምላሽ ሰጪውን ንብርብር ጠፍቶ ይይዘዋል፦ የመሣሪያ አቅራቢ የለም፣ ተግባራት የሉም፣ ወደ ሞዴሉ የሚመለስ የሁኔታ ማሻሻያም የለም፤ ስለዚህ ገጽታዎቹ በተማሪ ይለያያሉ እንጂ እርስ በርስ አይወያዩም። የመማሪያ አካላቱ ለማስተማር ከተገነባው የReact አካል ቤተ መጻሕፍት ከሆነው Didact ከተወሰነ ንዑስ ስብስብ ይመጣሉ። አቅራቢዎች ሲዋቀሩ ፖድካስቶችን፣ መረጃ ግራፊክሶችን፣ የስላይድ ስብስቦችንና በድምፅ የተተረኩ ቪዲዮዎችንም ያመነጫል፤ የREST API እና አማራጭ የA2A እና MCP አስማሚዎችም ሌሎች መሣሪያዎች እንዲመሩት ያስችላሉ።

## ለማን ነው

ይህ ለ[[adaptive-learning|ተስተካካይ ትምህርት]] ቡድኖች ይስማማል፤ ሙሉውን ቁልል መመርመርና በራሳቸው ማስተናገድ ከሚፈልጉ (API ብቻ ከመጥራት ይልቅ)፣ ከባዶ ሞዴል ከመነሳት ይልቅ የራሳቸውን ቁሳቁስ ማስገባት ለሚመርጡ አስተማሪዎችና የትምህርት ክፍል ንድፍ አዘጋጆች፤ እና [[generative-ai|አመንጪ UI]] ን እንደ ሥራ ላይ የዋለ አብነት ለሚመረምሩ ገንቢዎች፤ ምክንያቱም ይህ በሞዴል የተመነጨ ጽሑፍ ሳይሆን በሞዴል የተመነጩ ገጽታዎችን የሚያሳይ የተለቀቀ የመማሪያ ምርት ነው። ጣቢያው ከክፍል ትምህርትና ከግል ጥናት ጋር አያይዞ ስለሚዘረዝረው ለተቋማዊ የሥራ ላይ ማስገቢያም ይስማማል።

## ማስታወሻዎችና ጥንቃቄዎች

በራስ ማስተናገድ የመዳረሻ ሞዴሉ ነው፦ ሶፍትዌሩ ነጻ ነው፣ ሆኖም የሞዴል ማስላት ወጪ የእርስዎ ነው፤ በOpenAI ተኳኋኝ አቅራቢ ወይም በአካባቢ ሞዴል። OpenUI በ0.2.x API ላይ ነው፤ ከሱ ጋር የሚያዋህዱ ገንቢዎችም ይሰበራል ብለው ይጠብቃሉ፤ ስለዚህ SkillNet ትክክለኛ ስሪቶችን ወስኖ የስሪት መንሸራተት ሙከራ ይይዛል። ምላሽ ሰጪው ንብርብር መጥፋቱ በ[[personalized-learning|ግላዊነት]] ላይ እውነተኛ ገደብ ነው፦ ሥርዓቱ ተማሪው የሚያየውን ገጽታ መቀየር ይችላል እንጂ በእሱ በኩል እንዲሠራና ያንን መልሶ እንዲያስገባ አይፈቅድለትም። የጣቢያው የራሱ አቀራረብ መስተጋብራዊ ልምዶችን በደንብ ማመንጨት አሁንም ውድና ቀርፋፋ መሆኑን፣ የመጀመሪያዎቹ ምሳሌዎችም አጠቃላይ ችሎታ ሳይሆኑ ማሳያዎች መሆናቸውን ይናገራል።

## የተያያዙ ፅንሰ-ሐሳቦች

- [[generative-ai|አመንጪ AI]]
- [[adaptive-learning|ተስተካካይ ትምህርት]]
- [[personalized-learning|ግላዊነት የተስተካከለ ትምህርት]]
- [[open-source|ክፍት ምንጭ]]
