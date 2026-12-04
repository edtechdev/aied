---
title: "Knowledge Spaces"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/knowledge-spaces"
source_updated: "2026-11-27T14:35:00-05:00"
translation_note: "ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።"
type: resource
summary: "ነጻና በMIT ፈቃድ የተሰጠ፣ የትምህርት ክፍል ቁሳቁሶችን ወደ Knowledge Space Theory የእውቀት ግራፍ፣ መላመድ ግምገማዎችና ግላዊነት የተስተካከሉ የማስተማር እቅዶች የሚቀይር አሥር የClaude Code Agent Skills ስብስብ።"
url: https://github.com/vanderbilt-data-science/knowledge-spaces
source_code: https://github.com/vanderbilt-data-science/knowledge-spaces
author: "Vanderbilt Data Science Institute"
author_url: https://www.vanderbilt.edu/datascience/
resource_type: [agent skill]
access: [free]
license: "MIT"
last_verified: "2026-11-27"
foundations: [learning-design, curriculum-design]
technology: [adaptive-learning, knowledge-graph, intelligent-tutoring, personalized-learning, learning-analytics]
assessment: [assessment]
audience: [instructors, instructional designers, educational technology developers, researchers]
level: [higher ed]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
connected_concepts: [adaptive-learning, knowledge-graph, assessment, personalized-learning, learning-analytics, curriculum-design, intelligent-tutoring]
---

*ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።*

**Knowledge Spaces** ከVanderbilt Data Science Institute የተገኘ፣ በትምህርት ክፍል የራሱ ቁሳቁሶች ላይ ሙሉ የKnowledge Space Theory ሂደትን የሚተገብር አሥር የClaude Code Agent Skills ስብስብ ነው። ሥርዓተ ትምህርቱን፣ የመማሪያ መጽሐፉን ወይም የስታንዳርዶች ሰነዱን ከሰጡት፣ ስኪሎቹ የማይከፋፈሉ የእውቀት ዓንቀጾችን ያወጣሉ፣ የቅድመ ሁኔታ ግንኙነቶችን ያቀርባሉ፣ የሚቻሉትን የእውቀት ሁኔታዎች ይገነባሉ፣ ከዚያም ያንን አወቃቀር ለመላመድ ግምገማና ለማስተማር እቅድ ይጠቀሙበታል። ውጤቱ የJSON [[knowledge-graph|የእውቀት ግራፍ]] ነው።

## በእሱ ምን ማድረግ ይቻላል

አራት ደረጃዎች ስኪሎቹን ያደራጃሉ። የጎራ ትንተና ዓንቀጾችን ያወጣና የመማሪያ ዓላማዎችን ይከፋፍላል፤ የአወቃቀር ግንባታ የቅድመ ሁኔታ ግንኙነቱን ይገነባና የሚቻሉ ሁኔታዎችን፣ ጠርዞችንና የመማሪያ መንገዶችን ይቘጥራል፤ አተገባበሩ በBLIM ወይም በPoLIM የሚደረግ መላመድ ግምገማን፣ ግላዊነት የተስተካከለ ቁሳቁስ ማመንጨትንና በቅጽበት የሚደረግ የትምህርት እቅድ ያካትታል፤ ጥገናው ደግሞ [[curriculum-design|ሥርዓተ ትምህርቱ]] ሲቀየር አወቃቀሩን ያስተካክላል። አወቃቀሩ ከመጠቀሙ በፊት አንድ የማረጋገጫ ስኪል የሒሳብና የትምህርታዊ ባህሪያቱን ያረጋግጣል። ፕሮጀክቱ ሂደቱን በKnowledge Space Theory፣ Competence-Based KST፣ Formal Concept Analysisና Evidence-Centered Design ላይ መሠረት ያደርገዋል፤ ከ60 በላይ ማጣቀሻዎች ያሉት የጽሑፍ ዝርዝርም አለው።

## ለማን ነው

ከትምህርት ክፍል በስተጀርባ ያለውን የቅድመ ሁኔታ አወቃቀር ማየት ለሚፈልጉ አስተማሪዎች፣ የ[[adaptive-learning|መላመድ]] መንገዶችን ለሚገነቡ [[learning-design|የትምህርት ንድፍ አዘጋጆች]]ና ከግራ የወጣ መለያ ሳይሆን መሠረታዊ ሞዴል ለሚፈልጉ ገንቢዎች ነው። ተመራማሪዎች ሂደቱን ለጥናት አወቃቀሮችን ለማመንጨት ሊጠቀሙበት ይችላሉ፣ ነገር ግን የሚመጡትን ግራፎች እንደ ተረጋገጡ የጎራ ሞዴሎች ሳይሆን እንደ መላምቶች መውሰድ አለባቸው።

## ማስታወሻዎችና ጥንቃቄዎች

ማከማቻው በMIT ፈቃድ የተሰጠና በነጻ መቅዳት የሚቻል ነው፣ ነገር ግን ራሱን የቻለ መሣሪያ አይደለም፦ Claude Code CLIንና Python 3.9 ወይም ከዚያ በላይ ይፈልጋል፤ ስኪሎቹን መጠቀምም የAnthropic ሞዴል አጠቃቀምን ስለሚያስከፍል ሶፍትዌሩ ነጻ ሲሆን የማስተዋል ስሌቱ ግን ነጻ አይደለም። Claude የቅድመ ሁኔታዎችን ሲያቀርብ እንደ የጎራ ባለሙያ ይሠራል፤ የማረጋገጫ ስኪሉም ውስጣዊ የሒሳብና የትምህርታዊ ባህሪያትን እንጂ እነዚያ ግንኙነቶች ለአንድ የተወሰነ ሥርዓተ ትምህርት ትክክል መሆናቸውን አያረጋግጥም፤ አስተማሪው አሁንም ግራፉን መገምገም አለበት። ፕሮጀክቱ አዲስ ነው — ሦስት ኮሚቶች፣ ምንም የተለቀቀ ሥሪት የለም፣ በ27 ኖቬምበር 2026 ሲመረመርም 35 ኮከቦችና 5 ፎርኮች ነበሩት — የራሱ የአስተዋጽኦ ማስታወሻዎችም ከእውነተኛ የተማሪ መረጃ ጋር የሚደረግ ልምዳዊ ማረጋገጫና ከLMS ጋር ቅንጅት አሁንም መሠራት ያለባቸው ሥራዎች መሆናቸውን ይዘረዝራሉ።

## የተያያዙ ፅንሰ-ሐሳቦች

[[adaptive-learning]], [[knowledge-graph]], [[assessment]], [[personalized-learning]], [[learning-analytics]], [[curriculum-design]], [[intelligent-tutoring]]
