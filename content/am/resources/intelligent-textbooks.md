---
title: "ብልህ የመማሪያ መጻሕፍትን መገንባት"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/intelligent-textbooks"
source_updated: "2026-10-10T11:10:00-04:00"
translation_note: "ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።"
type: resource
summary: "የDan McCreary ክፍት ምንጭ መመሪያ ብልህ የመማሪያ መጻሕፍትን ለመገንባት፦ ፍለጋ፣ ዳሰሳ፣ የቃላት መፍቻዎች፣ ፈተናዎች፣ የፅንሰ-ሐሳብ ግራፎችና የተካተቱ ማስሊያዎች ያላቸው በመስመር ላይ የመማሪያ መጻሕፍት፣ በMkDocs Material እና በአመንጪ AI የተገነቡ፤ ከእነሱ ጋርም በAI የተመነጩ በይነተገናኝ MicroSims ቤተ-መጻሕፍት።"
url: https://dmccreary.github.io/intelligent-textbooks/
source_code: https://github.com/dmccreary/intelligent-textbooks
author: "Dan McCreary"
resource_type: [ebook or guide, collection of activities]
access: [free]
license: "MIT (site content); CC BY-SA for MicroSims"
last_verified: "2026-10-10"
foundations: [curriculum-design, learning-design, design-thinking, misconceptions]
pedagogy: [active-learning, constructivist, self-directed-learning]
technology: [generative-ai, simulation, knowledge-graph, open-source, vibe-coding]
ethics: [accessibility]
assessment: [formative-assessment]
audience: [instructors, faculty developers, administrators]
level: [higher ed, graduate]
confidence: high
connected_resources: [pedagogical-promptbook, id-toolbox, claw-ed]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
connected_concepts: [curriculum-design, learning-design, pedagogical-patterns, generative-ai, simulation, knowledge-graph, vibe-coding, open-source, design-thinking, educational-development]
---

*ይህ ገጽ ከእንግሊዝኛው ገጽ በማሽን የተተረጎመ ነው፤ በአፍ መፍቻ ተናጋሪዎች እስካሁን አልተገመገመም።*

**Intelligent Textbooks** የተባለው ጣቢያ የDan McCreary ደረጃ በደረጃ መመሪያ ሲሆን፣ *ብልህ የመማሪያ መጻሕፍትን* ለመገንባት ያገለግላል — እነዚህ በመስመር ላይ የሚገኙ የመማሪያ መጻሕፍት ከማይንቀሳቀሱ PDFዎች በላይ ሄደው ፍለጋ፣ የጣቢያ ዳሰሳ፣ የቃላት መፍቻ፣ ማውጫ፣ የፈተና አስተዳደር፣ የተቀናበሩ ቀመሮች፣ የማህበራዊ ሚዲያ ቅድመ-እይታዎች፣ የአገናኝ ማረጋገጫ እና በቀላሉ ለመመልከት የሚቻል **ፅንሰ-ሐሳብ ግራፍ** ይጨምራሉ፤ ግራፉ በአንድ ትምህርት ክፍል ውስጥ ያሉትን ፅንሰ-ሐሳቦች ሁሉና ጥገኝነታቸውን ያሳያል። መመሪያው ዛሬ ብዙ ትምህርት ክፍሎች እነዚህ ባህሪያት ያላቸውን ከፍተኛ ጥራት ያላቸውን በመስመር ላይ የመማሪያ መጻሕፍት ተጠቃሚ ሊሆኑ እንደሚችሉ ይከራከራል፤ እንዲሁም [MkDocs](http://mkdocs.com/) የግንባታ ስርዓቱን ከMaterial ገጽታና ከአመንጪ AI ጋር በማጣመር ይዘቱን እንዴት መፍጠርና ማቆየት እንደሚቻል ያሳያል።

ይህን መመሪያ የሚለየው ዋና እርምጃ መማሪያ መጽሐፉ *በMarkdown የሚጻፍና በAI የሚመነጭ* መሆኑ ነው፤ ይህም [[vibe-coding|በAI የሚደገፍ ደራሲነት]] የሚባለው ሁኔታ በ[[curriculum-design|የትምህርት ክፍል ይዘት]] ላይ የተተገበረ ተጨባጭ ምሳሌ ነው፦ ትልቅ ጣቢያን በእጅ ከማስተዳደር ይልቅ ትምህርት ክፍሉን ይግለጹ፣ አመንጪ AI ደግሞ ገጾችን እንዲፈጥርና እንዲያስተዳድር ይፍቀዱለት፤ የመሣሪያ ሰንሰለቱም ዳሰሳን፣ ፍለጋንና ፅንሰ-ሐሳብ ግራፉን ይይዛል። ተጓዳኝ የ[Claude Code Skills](https://dmccreary.github.io/ibook-skills/) ቤተ-መጻሕፍት ከአንድ የትምህርት ክፍል መግለጫ የደረጃ-2 መማሪያ መጽሐፍ ለመገንባት ከሚያስፈልጉት ተግባራት ከ90% በላይ ማሽን ማድረግ እንደሚችል ይናገራል።

## ተጓዳኝ ሀብት፦ MicroSims

ለዚህ መመሪያ ተፈጥሯዊው ጓደኛ የMcCreary **MicroSims** ቤተ-መጻሕፍት በ<https://dmccreary.github.io/microsims/> የሚገኝ ሲሆን (ምንጭ፦ [github.com/dmccreary/microsims](https://github.com/dmccreary/microsims))፣ ብልህ የመማሪያ መጽሐፍ የሚያካትታቸውን በይነተገናኝ ማስሊያዎች ያቀርባል። *MicroSim* (ማይክሮ-ሲሙሌሽን) አስተማሪዎች አንድን ፅንሰ-ሐሳብ ለማብራራት የሚረዳ፣ በAI የተመነጨ ቀላል በይነተገናኝ ማስሊያ ሲሆን፣ በብልህ የመማሪያ መጽሐፍ ወይም `iframe` በሚቀበል ማንኛውም ጣቢያ ውስጥ ሊካተት ይችላል። MicroSims በሦስት ምክንያቶች ይለያሉ፦ **በAI የሚደገፍ ምንጭ** (ደረጃውን የጠበቁ የንድፍ ዘይቤዎች የማስሊያን በተፈጥሮ ቋንቋ የተገለጸ መግለጫ ወደ ሊጋራ የሚችል ሀብት ይለውጣሉ)፣ **ሁለንተናዊ ማካተት** (አንድ የHTML `iframe` ኤለመንት ብቻውን በማንኛውም ገጽ ውስጥ ያስገባዋል)፣ እና **ግልጽና ሊሻሻል የሚችል ኮድ** (ጥቁር ሳጥን የለም — አንድ ጠቅታ ማስሊያውን በድረ-ገጽ አርታዒ ይከፍታል፤ የCreative Commons ፈቃድም ብዙ አስተማሪዎች ያለ ፈቃድ ክፍያ እንዲጠቀሙባቸው ያስችላል)። ቃሉን Valerie Lockhart በ2023 አስተዋወቀችው፤ ከዚያ በፊት አስተማሪዎችና ተማሪዎች በp5.js የJavaScript ቤተ-መጻሕፍት ትንሽ ወይም ዜሮ ሥልጠና በመጠቀም ማስሊያዎችን መገንባት እንደሚችሉ አስተውላ ነበር።

ፕሮጀክቱ በተጨማሪም የAI መሣሪያዎች ሊፈለጉ የሚችሉ መግለጫዎችን እንዲፈጥሩ ለMicroSim ሜታዳታ የJSON Schema ያትማል፤ በፋሴት የተከፋፈለ የMicroSim መዝገብም በመንገድ ካርታው ላይ አለ። ማዕቀፉን የሚገልጽ የምርምር ጽሑፍ — *MicroSims: A Framework for AI-Generated, Scalable Educational Simulations with Universal Embedding and Adaptive Learning Support* — በarXiv ላይ አለ ([2511.19864](https://arxiv.org/abs/2511.19864))። የናሙና ማስሊያዎች Bouncing Ball፣ Projectile Motion፣ String Harmonics፣ Conway's Game of Life፣ Euler's Formula እና የአክሲዮን ገበያ ተመላሾች ገበታን ያካትታሉ፤ እያንዳንዱ በጣቢያው ላይ በቀጥታ ይሠራል።

## ለማን ነው

የትምህርት ክፍል መማሪያ መጽሐፍ ለመገንባት ወይም ለማቆየት የሚፈልጉ አስተማሪዎችና የማስተማር ንድፍ ባለሙያዎች፣ በተለይም በከፍተኛ ትምህርትና በሙያዊ ሥልጠና፤ በተጨማሪም የመምህራን ልማት ባለሙያዎችና ትምህርታዊ ይዘትን በአመንጪ AI የሚጽፍ ማንኛውም ሰው። በMarkdown-and-Git የሥራ ፍሰት ምቹ የሆኑ (ወይም ለመማር ፈቃደኛ የሆኑ) እና AI የጣቢያውን መሠረተ ልማት — ፍለጋ፣ ዳሰሳ፣ ፅንሰ-ሐሳብ ግራፍ — እንዲይዝ ፈልገው በማስተማር ዘዴው ላይ ማተኮር ለሚፈልጉ አስተማሪዎች ይስማማል።

## ማስታወሻዎችና ማስጠንቀቂያዎች

ይህ የባለሙያ መመሪያና የመሣሪያ ሰንሰለት እንጂ በአቻ የተገመገመ ጥናት አይደለም — የትምህርት ውጤቶችን ማስረጃ ከማቅረብ ይልቅ አንድን የሥራ ፍሰትና የራሱን ትምህርታዊ ምክንያት («ብልህ የመማሪያ መጻሕፍት ተማሪዎችን ወደ እውቀት በሚያደርሰው ጉዞአቸው በፅንሰ-ሐሳቦች ውስጥ ያስተላልፋሉ») ያቀርባል። የMicroSim የምርምር ጽሑፍ ለተጨባጭ ድጋፍ በጣም ቅርብ የሆነው ነገር ሲሆን፣ እሱም በarXiv ላይ በራስ የታተመ ነው። ሁለቱም ፕሮጀክቶች ክፍት ምንጭ ናቸው (የintelligent-textbooks ማከማቻ MIT ፈቃድና 38 ኮከቦች እንዳሉት ይገልጻል፤ MicroSims ደግሞ የCreative Commons ፈቃድና 13 ኮከቦች) እንዲሁም በንቃት ይጠበቃሉ። የፅንሰ-ሐሳብ ግራፎችና የቃላት መፍቻ-ቅድሚያ አወቃቀር ለመገኘት በእውነት ጠቃሚ ናቸው፣ ሆኖም መመሪያው በተመጣጣኝ ደረጃ ቴክኒካዊ የሆነ የደራሲነት የሥራ ፍሰት — MkDocs፣ Git እና የአመንጪ-AI መሣሪያዎች — እንደሚያስፈልግ ይወስዳል፤ ይህም ለአንዳንድ መምህራን እንቅፋት ሊሆን ይችላል። በተካተተበት ጊዜ የMicroSims መዝገብ አሁንም በመንገድ ካርታው ላይ ብቻ ነው፤ ስለዚህ አንድን የተወሰነ ያለ ማስሊያ መፈለግ በጣቢያው የራሱ ፍለጋና ዳሰሳ ላይ ይመረኮዛል።
