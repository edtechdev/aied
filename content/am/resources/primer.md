---
title: "Primer"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/primer"
source_updated: "2026-11-13T17:40:00-05:00"
translation_note: "ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።"
type: resource
summary: "ከዋርተን የአመንጪ AI ላቦራቶሪዎች የመጣ፣ ከአስተማሪ ጋር የተደረገን የተዋቀረ ቃለ-መጠይቅ የራሱ የአማካሪ፣ የልምምድና የግብረመልስ ኤጀንቶች ያሉት፣ ሊሠራ የሚችልና ራሱን የሚያስተካክል የትምህርት ማስመሰያ ወደሚሆን የሚቀይር ክፍት ምንጭ የይዘት አቀናባቢ ሥርዓት።"
url: https://gail.wharton.upenn.edu/primer/
source_code: https://github.com/wharton-generative-ai-labs/primer
author: "Wharton Generative AI Labs, University of Pennsylvania"
author_url: https://gail.wharton.upenn.edu/
resource_type: [custom app builder, developer tool]
access: [free]
license: "MIT"
last_verified: "2026-11-13"
foundations: [learning-design, agentic-ai]
pedagogy: [scaffolding]
technology: [generative-ai, simulation]
audience: [instructors, instructional designers, faculty developers, researchers, software developers]
level: [higher ed]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
connected_concepts: [simulation, open-source, agentic-ai, learning-design, scaffolding, teacher-role]
---

*ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።*

Primer ትምህርት ክፍልን ፕሮግራም ከመጻፍ ይልቅ ለAI በመግለጽ የትምህርት [[simulation|ማስመሰያ]] ለመገንባት የሚያገለግል [[open-source|ክፍት ምንጭ ሥርዓት]] ነው። የአስተማሪው ውሳኔ ማስመሰያው ምን እንደሚያስተምር ይወስናል፦ ቃለ-መጠይቅ አስተማሪው ስለ ትምህርት ክፍሉና ስለ ተማሪዎቹ የሚያውቀውን ያወጣል፣ የንድፍ ሰነድ ያንን እውቀት ለግምገማ የሚችል ያደርገዋል፣ አስተማሪው እስኪፈቅድ ድረስም ምንም አይገነባም።

## በእሱ ምን ማድረግ ይቻላል

ቃለ-መጠይቁ በአንድ ጊዜ አንድ ጥያቄ ያካሂዳል፦ ትምህርት ክፍሉ፣ የተማሪዎቹ ደረጃና [[prior-knowledge|ቀደም ያለ እውቀት]]፣ የተለመዱ [[misconceptions|የተሳሳቱ አመለካከቶች]]፣ የአስተማሪው አቀራረብ፣ እንዲሁም ስኬት እንዴት እንደሚገመገም። አስተማሪዎች ማውራት ወይም መጻፍ ይችላሉ፣ ሥርዓተ ትምህርቶችን፣ የትምህርት ክፍል ዕቅዶችን ወይም [[rubrics|የግምገማ መስፈርቶችን]] መጫንም ይችላሉ። የሚመጣው መልስ ዓላማዎችን፣ የሁኔታ ፍሰትን፣ ገጸ-ባህሪያትን፣ ስጋቶችንና የመላመድ አመክንዮን የሚሸፍን የንድፍ ሰነድ ነው፤ አስተማሪውም የትምህርት ክፍል ዕቅድን እንደሚያሻሽልና እንደሚፈቅድ ሁሉ ይህንም ያሻሽላል፣ ያፀድቃል። ከዚያም አምስት ኤጀንቶች ይገነቡታል፦ Intake፣ Design፣ Casting Director፣ Image Generation እና Experience Builder፤ የመጨረሻው ውጤቱን ለአንድ ተማሪ ወይም ለመላው ክፍል ያዘጋጃል።

በሥራ ጊዜ ሦስት ኤጀንቶች ከተማሪው ጋር ይገናኛሉ። አማካሪ ኤጀንት ቀደም ያለውን እውቀት ያነቃቃል፣ የተሳሳቱ አመለካከቶችንም ይጋልጣል። የልምምድ ኤጀንት የሮል-ጨዋታ አጋር ወይም ተማሪው ፅንሰ-ሐሳብን የሚያስረዳው ተማሪ ሆኖ ይጫወታል፤ ተማሪውም ሲጠየቅ ማብራሪያውን ያሻሽላል። የግብረመልስ ኤጀንት ከውይይቱ ጽሑፍ ተነስቶ ይሠራል፤ ስለ ተወሰኑ ጊዜዎችና ትምህርቱ ከሁኔታው አልፎ እንዴት እንደሚቀጥል ይወያያል። እያንዳንዱ ኤጀንት በዓለሙ ውስጥ ያለ ገጸ-ባህሪና ግቦችን የሚከታተል ማስረጃም የሚሰበስብ የማስተማር ንብርብር አለው፣ አስተማሪውም የግለሰብና አጠቃላይ ሪፖርቶችን ያገኛል።

## ለማን ነው

አስተማሪዎች፣ የማስተማር ንድፍ አዘጋጆችና የመምህራን ልማት ባለሙያዎች ለትምህርት ክፍሉ ኮድ ለመጻፍ ሳይፈልጉ ትምህርት ክፍልን በዝርዝር መግለጽ ይችላሉ። አስተማሪን በሉፕ ውስጥ የሚያካትት የይዘት አቀናባቢን ወይም [[agentic-ai|ብዙ-ኤጀንት የሥራ ፍሰቶችን]] የሚያጠኑ ተመራማሪዎች ለመመርመር የሚሠራ ሥርዓት ያገኛሉ፣ ገንቢዎችም ሊያሰፉት ይችላሉ፤ ምክንያቱም promptዎቹ፣ አብነቶቹ፣ የማረጋገጫ ዝርዝሮቹ፣ የማስተባበሪያ ዓይነቶቹና የTypeScript ኮዱ ሁሉም ክፍት ምንጭ ናቸው።

## ማስታወሻዎችና ጥንቃቄዎች

ደራሲዎቹ Primerን የተመረመረ የክፍል ምርት ከመባል ይልቅ የሙከራ ቅርጽ ይሉታል። በክፍል ውስጥ እንደ የመማር ጣልቃ ገብነት አልተገመገመም፣ ማንም ሰውም ከFERPA፣ COPPA፣ ከክልል የተማሪ ግላዊነት ሕግ ወይም ከወረዳ ፖሊሲ አንጻር አልመረመረውም፤ ስለዚህ ከተማሪዎች ጋር የሚጠቀምበት ተቋም ያንን ምርመራ በራሱ ነው የሚሸከመው። ሶፍትዌሩ በMIT ፈቃድ የተሰጠና ነፃ ነው፣ ግን ማስመሰያ ለማስኬድ የሞዴል መዳረሻ ያስፈልጋል፤ ይህም ገንዘብ ያስከፍላል። ከሞዴል ነፃ ስለሆነና በአካባቢ ወይም በክፍት ክብደት ሞዴሎች ላይ ስለሚሠራ የግላዊነት ደንቦች በሚበረቱበት ቦታ ማሰማራት ይችላል። ስለ አርክቴክቸሩና ስለ promptዎቹ የሚያብራራ ነጭ ወረቀት ከፕሮጀክቱ ገጽ ተገናኝቷል። በኖቬምበር 2026 ሲመረመር ማከማቻው 98 ኮከቦችና 16 ፎርኮች ነበሩት።
