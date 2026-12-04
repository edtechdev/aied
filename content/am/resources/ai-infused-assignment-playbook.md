---
title: "በAI የተዋሃደ የተግባር መመሪያ"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/ai-infused-assignment-playbook"
source_updated: "2026-10-10T10:25:00-04:00"
translation_note: "ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።"
type: resource
summary: "የSarah Lewis 95 ገጽ መመሪያ (CC BY 4.0)፦ ተማሪዎች አመንጪ AIን በግልጽ እየተጠቀሙም ራሱን አስተሳሰብ እንዲያደርጉ የሚያስችሉ ተግባራትን ለመንደፍ የተዘጋጀ፤ መማርን እንደ ኔትወርክ ግንባታ በሚመለከት ሐሳብ ላይ የተመሠረተና 17 ተስማሚ የተግባር አብነቶችን ከግምገማ መስፈርቶች፣ ከሰነድ ማድረጊያ ሠንጠረዦችና ከእውቀት ፍተሻዎች ጋር አዘጋጅቶ የሚያቀርብ።"
url: https://zenodo.org/records/23218828
author: "Sarah Lewis"
author_url: https://ror.org/04r1hh402
resource_type: [ebook or guide, collection of activities, assessment instrument]
access: [free]
license: "CC BY 4.0"
last_verified: "2026-10-10"
foundations: [ai-literacy, critical-thinking, cognitive-offloading]
pedagogy: [active-learning, metacognition, productive-failure]
technology: [generative-ai, prompt-engineering]
ethics: [ai-use-disclosure, pedagogical-safety]
assessment: [formative-assessment, authentic-assessment]
audience: [instructors, faculty developers, administrators]
level: [higher ed, graduate]
confidence: high
connected_resources: [pedagogical-promptbook, student-guide-to-ai, process-feedback, id-toolbox]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
connected_concepts: [ai-literacy, critical-thinking, cognitive-offloading, metacognition, academic-integrity, formative-assessment, authentic-assessment, curriculum-design, ai-use-disclosure, prompt-engineering]
---

*ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።*

**በAI የተዋሃደ የተግባር መመሪያ** ከSarah Lewis (የባሪ ዩኒቨርሲቲ፣ ማኅበራዊ ሥራ) የቀረበ፣ አመንጪ AIን ከነባር ተግባራት ላይ ከመጨመር ይልቅ በዓላማ ለማዋሃድ ለሚፈልጉ አስተማሪዎች የተዘጋጀ ተግባራዊ መመሪያ ነው። የማስተማር ዘዴን መሠረት — የመማሪያ ዓላማዎች፣ ተቺ አስተሳሰብ፣ የተማሪ ተዋንያንነት፣ ግልጽነት እና ለAI አጠቃቀም ተገቢ ወሰኖች — ከሚለዋወጡ የተግባር አብነቶች፣ ከንድፍ ማዕቀፎች፣ ከprompt፣ ከምሳሌዎችና አስተማሪዎች በተለያዩ የትምህርት ዘርፎች ሊጠቀሙባቸው ከሚችሉ የትግበራ መመሪያዎች ጋር ያጣምራል። ግቡ ለAI አንድ የተወሰነ አቀራረብ መደንገድ ሳይሆን፣ የAI አጠቃቀም ዓላማ ያለው፣ ግልጽና ተማሪዎች እንዲማሩትና እንዲያሳዩት ከሚጠበቅባቸው ነገር ጋር የተጣጣመ የመማሪያ ተሞክሮዎችን እንዲነድፉ መርዳት ነው።

## በእሱ ምን ማድረግ ይቻላል

መመሪያው በምዕራፍ 1 በቀረበው ሐሳብ ዙሪያ የተዋቀረ ነው፦ መማር የመረጃ ክምችት ሳይሆን *የኔትወርክ ግንባታ* ነው — በ[[ai-literacy|የAI ክህሎት]] ውይይት መሐል ያለው የ[[cognitive-offloading|የግንዛቤ ጭነት ማስተላለፍ]] ጥያቄ — ስለዚህ እውነተኛው ጥያቄ AI ያንን የኔትወርክ ግንባታ ሥራ እንደሚደግፍ ወይስ እንደሚያልፈው ነው። እያንዳንዱ ተግባር በአምስት የ[[formative-assessment|ቅርጽ ሰጪ]] የንድፍ መርሆዎች ላይ የተገነባ ነው፦ **የተዋቀረ prompt እንጂ ግልጽ ያልሆነ የAI አጠቃቀም አይደለም** (ተማሪዎች prompt ከመስጠታቸው *በፊት* ዓላማቸውን፣ አግባብ ያላቸውን ፅንሰ-ሐሳቦች፣ የአሁኑን ግንዛቤያቸውንና የሚፈልጉትን የተወሰነ እርዳታ ይለያሉ); **የAI ውጤቶችን በተቺነት መገምገም** (ተማሪዎች የሚቀበሉትን፣ የሚያስተካክሉትንና የሚክዱትን ይመዘግባሉ፤ ምክንያቱንም ያብራራሉ); **ሰነድ ማድረግና ግልጽነት** (prompt፣ የAI ምላሽ ቅንጭቦች፣ የውሳኔ መዝገቦችና ምክንያቶች አጠቃቀሙ እንዲገመገም ያደርጋሉ); **ሜታኮግኒቲቭ ማሰላሰል**; እና በአጭር የተዘጋ ማስታወሻ ፍተሻዎች የሚደረግ **የእውቀት ማረጋገጫ**።

ምዕራፍ 3 ሙሉ በሙሉ የተሠራ የናሙና ተግባር (በAI የተሻሻለ ተደጋጋሚ ጽሑፍ) እና አሥራ ስድስት የተጠራቀሙ የአብነት መዝገቦችን ያካትታል — የAI ውይይት ማሰላሰል፣ የAI ሥነ-ጽሑፍ ግምገማ ረዳት፣ የAI አድልዎ መለያ፣ የAI የጥናት አጋር ማሰላሰል፣ በAI የተደገፈ ራስን መገምገም፣ የAI ክርክር አጋር፣ የAI ደንበኛ ማስመሰያ፣ የAI ሁኔታ ፍተሻ፣ በAI የተመራ የቡድን ፕሮጀክት፣ ከAI ንጽጽር ጋር የአቻ ግምገማ፣ ሙያዊ የAI አጠቃቀም መመሪያ ማዘጋጀት፣ እና ግልጽ የAI ውህደት ፖርትፎሊዮ። አባሪ A ሂደቱን ለመያዝ የAI–ሰው ትብብር መዝገብ ያቀርባል። መምህራን ነጠላ ተግባራትን እንደፈለጉ ሊወስዱ ወይም አንድ ስብስብን ለሙሉ ትምህርት ክፍል በAI የተዋሃደ ዋና አከርካሪ አድርገው ሊቀበሉ ይችላሉ።

## ለማን ነው

መምህራን በተለያዩ የትምህርት ዘርፎች፣ በተለይም በከፍተኛ ትምህርትና በሙያዊ ፕሮግራሞች (ጸሐፊዋ ከማኅበራዊ ሥራ የጻፈች ሲሆን፣ ነርሲንግና የጤና እንክብካቤ እንደ ትይዩ ዐውዶች ተጠቅሰዋል)፣ እንዲሁም የመምህራን ልማት ባለሙያዎችና የምስክርነት ማስረጃ የሚያዘጋጁ ሰዎች። ተማሪዎች AIን አስቀድመው እየተጠቀሙ እንደሆነና ኃላፊነት ያለው ምላሽ ይህን አጠቃቀም ወደ ግልጽነት ማምጣት፣ መዋቅር መስጠትና ተማሪዎች AIን በደንብ እንዲጠቀሙ ማስተማር እንጂ ከመጠቀም ይወገዱ ብሎ ተስፋ ማድረግ አለመሆኑን ያስባል።

## ማስታወሻዎችና ጥንቃቄዎች

ይህ ተግባራዊ መመሪያ እንጂ በምልከታ ላይ የተመሠረተ ጥናት አይደለም፤ ስለ ተማሪዎች AI አጠቃቀም የሚያቀርባቸው የይገባኛል ጥያቄዎች ከአዲስ መረጃ ይልቅ በተጠቀሱ የውጭ ምንጮች (BestColleges, Campbell, Digital Education Council, Flaherty) ላይ የተመሠረቱ ናቸው። "network construction" የሚለው ማዕቀፍና "illusion of understanding" የሚለው አቀራረብ ከሰፊው ሥነ-ጽሑፍ (Wigmore et al.; Williamson et al.) የተወሰዱ ሲሆን፣ እንደ የማስተማር ዘዴ ምክንያት እንጂ የመመሪያው የተፈተኑ ውጤቶች አድርገው አልቀረቡም። ተግባራቱ በጸሐፊዎች የተዘጋጁ አብነቶች ናቸው — አንዳቸውም በውጤት መጠን አልተዘገበም፤ ስለዚህ በአካባቢው ለመላመድና ለመገምገም የሚገባቸው ንድፎች ተደርገው ሊታዩ ይገባል። በ2026-10-07 ወጥቶ ስሪት 1 ሆኖ በZenodo ላይ በCC BY 4.0 ፈቃድ ተለቋል፤ ያለ አካውንት በነፃ ማውረድ ይቻላል። ገጹ በተካተተበት ጊዜ መዝገቡ ~35 እይታዎችንና ~14 ማውረዶችን ብቻ ያሳያል፣ ስለዚህ እስካሁን ጥቂት የውጭ አጠቃቀም ወይም የአቻ ግምገማ አይቷል።
