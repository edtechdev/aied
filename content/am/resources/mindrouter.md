---
title: "MindRouter"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/mindrouter"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።"
type: resource
summary: "ከIdaho ዩኒቨርሲቲ የመጣ፣ የካምፓሱን የvLLM እና የOllama GPU አንጓዎች ክላስተር ከOpenAI ጋር ተኳኋኝ በሆነ አንድ API ጀርባ የሚያስቀምጥ፣ ፍትሐዊ የተራ መመደብ፣ ለእያንዳንዱ ተጠቃሚ የቶከን ኮታዎች፣ SSO፣ የኦዲት መዝገብ አያያዝና ቀጥታ የGPUና የኃይል ክትትል የሚጨምር በApache-2.0 ፈቃድ ስር የሚገኝ የinference ጌትዌይ።"
url: https://github.com/ui-insight/MindRouter
source_code: https://github.com/ui-insight/MindRouter
author: "University of Idaho (ui-insight)"
resource_type: [developer tool, agent skill]
access: [free]
license: "Apache-2.0"
last_verified: "2026-11-12"
technology: [generative-ai, llm, open-source]
audience: [administrators, educational technology developers, faculty developers]
level: [higher ed]
connected_resources: [amplify-genai]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
connected_concepts: [llm, open-source, edtech-platform]
---

*ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።*

አብዛኞቹ በካምፓስ ውስጥ የሚደረጉ የAI ውይይቶች የሚጀምሩት የትኛውን ሞዴል መግዛት እንዳለብን በመጠየቅ ሲሆን፣ ይበልጥ አስቸጋሪው ጥያቄ ላይ ከመድረሳቸው በፊት ይቆማሉ፦ የሚሠራው የት ነው፣ ማን ይለካዋል፣ መዝገቦቹንም ማን ማየት ይችላል። MindRouter ለዚህ ሁለተኛው ጥያቄ መልስ ነው። እሱ ተቋሙ በራሱ በሚያስተዳድራቸው GPUዎች ላይ የሚሠሩ የvLLM እና የOllama አንጓዎችን የያዘ የተለያየ አወቃቀር ያላቸውን [[llm|LLM]] አገልጋዮች ፊት ለፊት የሚቀመጥ፣ የOpenAI፣ የAnthropic እና የOllama ዘይቤዎችን የሚናገር አንድ API የሚያጋልጥ፣ አሁን ያለው የደንበኛ ኮድ እንደቀጠለ እንዲሠራ በመካከላቸው የሚተረጉም በራሱ የሚስተናገድ ጌትዌይ ነው።

## በእሱ ምን ማድረግ ይችላሉ

መሣሪያውን ከአቅራቢ የመጨረሻ ነጥብ ይልቅ ወደ ጌትዌይ ያመላክቱ። ከሱ ጀርባ MindRouter የጋራ ውልግል የሚያስፈልጉትን ክፍሎች ይይዛል፦ ፍትሐዊ የተራ መመደብ (weighted deficit round robin)፣ ለእያንዳንዱ ተጠቃሚ የቶከንና የጥያቄ ኮታዎች፣ በሚና ላይ የተመሠረተ መዳረሻ ከአማራጭ SSO ጋር በAzure AD/Entra፣ በGoogle፣ በማንኛውም የOIDC አቅራቢ ወይም በSAML 2.0፣ እንዲሁም የpromptዎች፣ የምላሾችና የውጤት ፋይሎች ሙሉ የኦዲት መዝገብ አያያዝ። የGPU ጎን-አገልጋይ ወኪል (sidecar agent) ለእያንዳንዱ አንጓ አጠቃቀምን፣ ማህደረ ትውስታን፣ የሙቀት መጠንና ኃይልን ያሳውቃል፤ በዚህም አንድ [[administrator]] ለእያንዳንዱ ጥያቄ የሚወጣውን የኃይል ወጪ ማየትና ጥገና ሲያስፈልግ የኋላ አገልጋይን በአግባቡ ማጥፋት ይችላል። ከውይይት በላይ ይሸፍናል፦ ኢምቤዲንግ (embeddings)፣ ራዕይ፣ ምስልና ቪዲዮ ማመንጨት፣ [[speech-and-voice-technologies|ጽሑፍ ወደ ንግግር]] እና ንግግር ወደ ጽሑፍ፣ የሰነድ OCR። እንዲሁም ለኮድ አጋዥዎች የMCP አገልጋዮችንና የagent ስኪሎችን ያቀርባል።

ለአንድ ኮሌጅ የሚቀርበው ማስረጃ ፕሮጀክቱ የሰጠው ስም ነው፦ [[institutional-ai-infrastructure|የተቋም AI ሉዓላዊነት]]። promptዎችና ሰነዶች በሦስተኛ ወገን ደመና ውስጥ ከማለፍ ይልቅ ተቋሙ በራሱ በሚያስተዳድረው መሠረተ ልማት ላይ ይቆያሉ፤ ይህም ለፋኩልቲ ሴኔት ወይም ለ[[privacy|ውሂብ ግላዊነት]] ቢሮ ከአቅራቢ ጋር ከሚደረግ የውሂብ ማቀነባበሪያ ስምምነት ይልቅ ለመከላከል ቀላል ነው። ይህ ማስረጃ የሚቆም መሆኑ የተቋሙ GPUዎች፣ ኃይልና ሰው አቅም ካለው ጋር የተያያዘ ነው። ጌትዌይ የአካባቢ ማስተናገድን ሊተዳደር የሚችል ያደርገዋል፣ ርካሽ ግን አያደርገውም።

## ለማን ነው

አስቀድመው የGPU አቅም ያላቸው የምርምር ኮምፒውቲንግና ማዕከላዊ የIT ቡድኖች፣ የፋኩልቲና የተማሪ አጠቃቀምን በአንድ ቦታ መለካት የሚፈልጉ የማስተማርና የመማር ማዕከላት፣ እንዲሁም በአስተናጋጅ ድርጅታዊ መድረኮችና ሞዴል በራሳቸው በማስኬድ መካከል የሚመዝኑ አስተዳዳሪዎች። እሱ የተመዘገበ የSSO ውቅርና ብጁ የምርት ምልክት (branding) ያለው የDocker Compose ውልግል ሲሆን፣ በIdaho ዩኒቨርሲቲ ይጠበቃል፤ ደራሲውም በPEARC '26 ላይ አቅርቦት አድርጎታል፤ በኖቬምበር 2026 ሁኔታ ፕሮጀክቱ 22 ኮከቦችና 3 ፎርኮች አሉት።

## ማስታወሻዎችና ጥንቃቄዎች

ነፃ እና በApache-2.0 ፈቃድ ስር [[open-source|ክፍት ምንጭ]] ነው፣ ሆኖም ወጪው ከመጥፋት ይልቅ ይቀያየራል፦ ሃርድዌር፣ ኤሌክትሪክና ክላስተር ለማስኬድ የሚያስፈልገው የሰው ኃይል ጊዜ። ሶፍትዌሩ በመሠረተ ልማት መስፈርቶች መሠረት ወጣት ነው፤ ሦስት አስተዋጽኦ አድራጊዎች፣ አንድ መነሻ ተቋምና በመቶዎች የተቆጠሩ መለያዎች (tags) ያላቸው ልቀቶች አሉት፤ ስለዚህ አንድ ኮሌጅ እንደ ብቸኛው ወደ ሞዴል መድረሻ መንገድ ከመውሰድ ይልቅ ከአሁን ካለ አገልግሎት ጎን አስቀምጦ ሙከራ ማድረግ አለበት። በእውነተኛ የካምፓስ ጫና ሥር የመርሐግብሩና የኮታው ባህሪ ላይ የታተመ ግምገማ በማከማቻው ውስጥ የለም፤ የደራሲዎቹን የራሳቸውን ዘገባ ለማግኘት የPEARC ጽሑፍ መመልከቻ ቦታ ነው።
