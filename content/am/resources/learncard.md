---
title: "LearnCard"
created: "2026-12-13T14:30:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "ለW3C Verifiable Credentials ክፍት ምንጭ የኪስ ቦርሳ፣ SDK እና ኔትወርክ፣ ባጅ ለማውጣት CLI እና የagent ክህሎት፣ እንዲሁም Claude ወይም ChatGPT የተማሪን ምስክርነቶች እንዲያነብና የክፍለ ጊዜ ማጠቃለያዎችን እንደ ተረጋገጡ መዝገቦች እንዲመልስ የሚያስችል MCP አያያዥ።"
url: https://learncard.com/
source_code: https://github.com/learningeconomy/LearnCard
author: "Learning Economy Foundation"
author_url: https://www.learningeconomy.io/
resource_type: [application, developer tool, agent skill]
access: [free]
license: "MIT (LearnCard SDK and app)"
last_verified: "2026-12-13"
foundations: [learner-identity]
technology: [open-source, edtech-platform]
audience: [learners, instructors, administrators, software developers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/learncard
translation_note: "ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።"
source_updated: "2026-12-16T03:20:22-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
connected_concepts: [learner-identity, open-source, edtech-platform]
---

*ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።*

**LearnCard** የLearning Economy Foundation ክፍት ምንጭ ሙከራ ነው፦ ተቋሙ ሳይሆን ተማሪው የሚይዘው፣ ለ[[lifelong-learning|የዕድሜ ልክ ትምህርት]] ድጋፍ የሚሰጥ [[learner-identity|የዕድሜ ልክ የትምህርት መዝገብ]]፤ በድር፣ iOSና Android ላይ የኪስ ቦርሳ መተግበሪያ እንዲሁም W3C Verifiable Credentials — በተለምዶ Open Badges 3.0 — ለማውጣት SDK እና ኔትወርክ፣ ስለዚህ በአንድ ሥርዓት የተጠየቀ ባጅ አውጪውን ሳይደውል በሌላ ሥርዓት ሊረጋገጥ ይችላል።

## በእሱ ምን ማድረግ ይቻላል

**ኢሜይል አድራሻ ላለው ማንኛውም ሰው ምስክርነት ያውጡ።** ፍሰቱ አውጪ → ምስክርነት → ባለቤት → አረጋጋጭ ነው። `send()` ወደ መገለጫ፣ ወደ DID፣ ወይም በUniversal Inbox በኩል ወደ ኢሜይል ወይም ስልክ ያደርሳል፤ ይህም ተቀባዩ የመጠየቂያ አገናኝ እንዲያገኝ ያደርጋል፤ ሲጠይቅም ምስክርነቱ ባለቤቱ በሚቆጣጠረው DID ስር በምስጢር ተቀምጦ ይቀመጣል። አውጪው የምስክርነትን ሁኔታ ምልክት ማድረግ ይችላል፤ ግን በባለቤቱ የመረጃ ቅጂ ውስጥ መግባት አይችልም።

**የAI ረዳት የተማሪውን እውነተኛ መዝገብ እንዲያገኝ ያድርጉ።** በ`https://mcp.learncard.ai/` ያለው MCP አያያዥ Claude (Pro ወይም ከዚያ በላይ) ወይም ChatGPT (Plus ወይም ከዚያ በላይ) በፍቃድ የተማሪን ምስክርነቶች እንዲያነቡ ያስችላል፤ ስለዚህ ማስተማር ሰውየው በማረጋገጫ ምን እንደሠራ ላይ መገንባት ይችላል — የክፍለ ጊዜ ማጠቃለያንም እንደ ተረጋገጠ ምስክርነት መልሶ ማስቀመጥ ይችላል። ተማሪው በግንኙነት ጊዜ መዳረሻን ያጸድቃል፤ ማቋረጥም ይችላል።

**ከagent ጋር ይገንቡበት።** `npx @learncard/cli skill install` የLearnCard ክህሎትን ወደ Claude Code፣ Cursor ወይም Codex ፕሮጀክት ይጽፋል፤ ሰነዶቹም `llms.txt`፣ `llms-full.txt` እና ማንኛውንም ገጽ በ`.md` ያትማሉ። CLI ለእያንዳንዱ ትዕዛዝ አንድ የJSON መስመር ይመልሳል፣ ያለ `--write` ጽሑፎችን ውድቅ ያደርጋል፣ የagent መመሪያውም ግልጽ ነው፦ በ`--network staging` ላይ ይቆዩ፣ በጭራሽ አትጠይቁ፣ ዘሩን በጭራሽ አታትሙ።

**የ[[open-source|ክፍት ምንጭ]] ክፍሎቹን ያለ አስተናጋጅ ክፍሎቹ ይጠቀሙ።** የኪስ ቦርሳው፣ SDKውና የኔትወርክ ክፍሎቹ በአንድ MIT ማከማቻ ውስጥ ናቸው፤ እህት መድረኩ LearnCloud ደግሞ በአስተናጋጅ የሚቀርብ የLER አገልግሎት ነው።

## ለማን ነው

ተንቀሳቃሽ ጥቃቅን ምስክርነቶችን የሚፈልጉ ምዝገባ ባለሙያዎች፣ የፕሮግራም ንድፍ አውጪዎችና የ[[edtech-platform|መድረክ]] ቡድኖች፤ በተማሪ መዝገቦች ላይ አስተማሪዎችን ወይም ዳሽቦርዶችን የሚገነቡ ገንቢዎች፤ በትምህርት ቤቶች፣ ክለቦችና አሠሪዎች መካከል አንድ የኪስ ቦርሳ የሚፈልጉ ተማሪዎች።

## ማስታወሻዎችና ጥንቃቄዎች

የAIን የሚመለከቱ ባህሪያት በሚከፈልባቸው የውይይት ደረጃዎች ላይ ይተማመናሉ፤ አያያዥውም ተማሪው ፈቅዶ ሲሆን ብቻ የኪስ ቦርሳውን ያነባል። በምርት ላይ ማውጣት እውነተኛ ተግባር ነው፦ የagent ሰነዶች አንድ መላክ ሊመለስ እንደማይችል ይናገራሉ፤ በአንድ አቃፊ `.env` ውስጥ ያለው ዘርም የአውጪው ሙሉ ሥልጣን ነው፤ ስለዚህ የCLI መጀመሪያ ወደ staging የመሄድ ደንብ ሥነ ሥርዓት ብቻ አይደለም። ዲጂታል ባጆች ዝቅተኛ ተቀባይነት ያለው ረጅም ታሪክ አላቸው፤ መደበኛ ቅርጽም ማረጋገጫን ይፈታል እንጂ ማንም ያረጋግጥ እንደሆነ አይደለም።

ተመሳሳዩ ፋውንዴሽን LearnCloud፣ ScoutPass (የWorld Scouting ኪስ ቦርሳ፣ በመጀመሪያ ሳምንቱ ከ70,000 በላይ ባጆችን እንዳወጣ የሚናገረው)፣ ከLEGO Foundation ጋር SuperSkills!፣ Metaversity፣ Skills Bridge እና Internet of Educationን ያስኬዳል።

## የተያያዙ ፅንሰ-ሐሳቦች

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
