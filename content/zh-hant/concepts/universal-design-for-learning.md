---
title: 通用設計學習
created: "2026-12-09T04:04:59-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/universal-design-for-learning"
source_updated: "2026-12-18T06:13:28-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-09"
    agent: hermes-agent
type: concept
foundations: [learning-design]
ethics: [equity-in-ai-education, inclusive-learning]
connected_faqs: [ai-disabled-neurodivergent-learners, ai-inclusive-equitable-teaching]
audience: [learners]
level: [special education]
confidence: high
connected_concepts: [inclusive-learning, accessibility, assistive-technology, equity-in-ai-education, special-education, neurodiversity, learning-design, personalized-learning, culturally-relevant-pedagogy, authentic-assessment, student-experience, generative-ai, pedagogy, bias-mitigation, reducing-ai-misuse, k-12]
connected_articles: [seung-basham-cognitive-offloading-swld-2026, authentic-products-authenticated-processes-2026, tactile-statistical-graphs-accessibility, neurodivergent-computing-students, ai-learning-tools-engineering-education-needs, assistive-tech-neurodivergent-higher-ed-review-2026, faculty-accessible-course-design-ai-2026, alenezi-ai-universal-design-learning-kuwait-2026, mcdonald-inclusive-assessment-genai-2026, bubnys-sustainable-ai-reflective-learning-2026, marino-udl-alignment-intellectual-disability-2026, jamil-inclusia-ai-inclusive-education-2026, pieterson-inclusive-ai-neurodivergent-neurotypical-2026, korakakis-ai-prompt-architect-pro-2026, horowitz-inclusive-critical-ai-literacy-udl-2026, mokhlesse-ai-udl-nexus-teacher-education-2026, makhmudova-dx-inclusive-block-programming-2026, becerra-making-lectures-accessible-abstractive-summarisation-2026, madhav-ram-scaffold-engagement-spectrum-novel-udl-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **通用設計學習（UDL）** —— 一套教學設計框架，透過前瞻性地內建[[student-engagement|投入]]、表徵與行動／表達的彈性途徑，讓教學對最廣泛的[[learners|學習者]]群體都可及且有效，而不是為個別學習者事後改裝調整措施。

## 值得思考的問題
- UDL 的核心主張是：學習者變異是常態，不是例外——因此要從一開始就為多條路徑而設計，而不是為那些落後的學生修補單一路徑。你是否傾向為「平均」學習者設計，事後再補上調整措施？這種預設做法可能失去了什麼？
- 回想某一次，某種特定格式（密集的文字、一場講述、只有一種呈現作業的方式）把你或你教過的某個人排除在外。三個 UDL 原則——投入、表徵、行動／表達——中，哪一個出了問題，而彈性的替代方案會是什麼樣子？
- 生成式 AI 能生成個人化範例、字幕、摘要與多種評量格式——看起來像是給 UDL 的禮物。然而 AI 也可能帶著偏誤、壓縮[[agency|學習者能動性]]。一個為個人化而打造的工具，怎麼會最後*窄化*了某些學生的學習路徑，而不是拓寬它？
- 一個常見的[[misconceptions|迷思概念]]是：UDL 意味著降低標準，或讓每個人得到不同的成果。試想一份作業允許學生以文章、影片、圖示或程式碼展現同一個學習成果。這是稀釋標準，還是更公平地評量同一種能力？請為你的看法辯護。
- UDL 把「修正學習者」變成「修正設計」。挑一個你經歷過或設計過的挫折學習經驗。如果障礙是設計問題而不是學生問題，你會怎麼改設計，讓它對所有人都消失？
- 假設單一溝通風格、或懲罰神經多樣表達的 AI，可能排除學習者。如果你使用或設計 AI 輔助工具，「預設」風格可能在哪些地方悄悄排除了學習者——而要做一次稽核，需要什麼？

## 引言
UDL 立足於一個洞見：學習者變異是常態，不是例外。與其設計單一路徑、再為落後的學生加上支持，UDL 從一開始就設計多條路徑，讓障礙對每個人都被移除。它是[[inclusive-learning|融合學習]]、[[equity-in-ai-education|公平]]與[[special-education|特殊教育]]的核心視角。

### 三項原則

- **多元的投入方式** —— 學習的「為什麼」：以多樣的方式激發動機並維持興趣、連結到相關性，並支持[[self-regulated-learning|自我調節]]。
- **多元的表徵方式** —— 學習的「什麼」：以多樣格式（文字、音訊、視覺、互動）呈現資訊，讓所有學習者都能感知與理解。
- **多元的行動與表達方式** —— 學習的「如何」：提供多樣的途徑讓學習者展現自己所知（書寫、口說、動手做、展演）。
- **三種手段的落實程度並不相同，而落實得最少的那一種最難評判。** 六名評分者依據改編自 UDL 指南的 26 項指標，為一個面向智能障礙學生的兩年制[[higher-ed|高等教育]]方案打分。表徵平均在 5 項指標中有 4.50 項完全落實（90.0%），而行動與表達為 11 項中的 6.50 項（59.1%），後者的評分中有 19.7% 被標記，機會校正一致性從 .78 降到 .38（[[marino-udl-alignment-intellectual-disability-2026|Marino 等人，2026]]）。得分最低的指標是學生自主設定目標、自我監控進展與支架淡出。那些評分測量的是對齊程度而非效果，而且六名評分者都是方案內部人員，其中三人是共同作者。

### AI 時代的 UDL

[[generative-ai|生成式 AI]]為 UDL 帶來新的機會與新的風險。AI 可以個人化表徵、提供替代路徑，支持[[personalized-learning|個人化學習]]與無障礙。但它也可能編碼偏誤、假設主流的溝通風格，而且——如果它削減了學習者能動性——會侵蝕投入原則。關於[[ai-misuse-learning-harm|AI 誤用]]與公平的[[research-methods-aied|研究]]顯示，AI 工具必須以融合原則來設計，否則就會複製[[equity-in-ai-education|公平]]落差。因此 UDL 既指引 AI 如何部署，也指引 AI 素養與評量如何設計，才能在不同學習者變異之間維持公平。

**時序是無障礙的屬性，不是交付細節。** 四位職前[[teacher-role|教師]]把 Gemini 代理放上[[educational-robotics|Raspberry Pi 5 機器人]]，與學習較慢的學生練習[[language-learning|英語]]，發現節奏在內容之前就決定了參與：回應太快，或追問立刻發出，都會結束這段交流。他們也是在既有的框架內實踐 UDL，而非自行發明——依據一份 UDL 導向的系統提示參考，涵蓋簡單詞彙、簡短回應、重複、鼓勵性[[feedback|回饋]]與語音選項——這支持的是一個情境調適的主張，而不是獨立設計的主張（[[lee-kim-vibe-coding-agents-educational-robot-2026|Lee 與 Kim，2026]]）。

以設計確保公平，是把這個立場付諸實作的一種具體方式。Wenzel、Geiger 與 Liening（2026）把他們針對商業[[simulation|模擬]]遊戲中 AI [[conversational-ai|對話代理]]的 CAIS-GBL 架構，建立在明確的**以設計確保公平**取徑之上，並與通用設計學習對齊，推導出橫跨認知、[[motivation|動機]]、[[affective-computing|情意]]與[[sociocultural-learning|社會文化]]投入的後設需求。他們的設計原則與功能旨在回應學習者在優勢、挑戰與興趣上的個別差異——這是把 UDL 原則具體應用到適性、AI 支持之[[game-based-learning|遊戲式學習]]設計上的一例。

預設設定可以在教師想到要要求之前就落實 UDL。在一套給希臘化學教師使用的無程式碼工具中，[[korakakis-ai-prompt-architect-pro-2026|Korakakis 等人（2026）]]把高對比、鍵盤導覽、螢幕閱讀器相容性與 WCAG 2.1 AA 對比選項在生成的應用程式中預先選取，因此教師必須取消選取才能移除無障礙措施。設計者報告，教師鮮少在未被要求時主動提出這些功能；把它們設為預設，改變了誰能取得無障礙教材，而不需要專門知識。這個案例是一份沒有成果資料的設計紀述，但它顯示 UDL 立場如何能嵌入提示生成介面，而不是在建置完成後才補上。
一個工具可以服務全部三項 UDL 原則，卻仍然窄化講師能做的決定。[[alenezi-ai-universal-design-learning-kuwait-2026|Alenezi（2026）]]主張，正因如此，把工具對映到一項 UDL 原則既必要卻不充分，並在其檢核中提出年度去專業化稽核與供應商依賴登錄。

在這批文獻中，AI 也以 UDL 的障礙而非工具的身分出現。在[[faculty-accessible-course-design-ai-2026|Sidhu、Atif 與 Newland（2026）]]針對安大略省一所大學 69 位教授的[[mixed-methods-research|混合方法]]研究中，四個關鍵主題之一是[[generative-ai|生成式 AI]]正在逆轉無障礙課程設計的進展。標題引語「AI 減少了我原本可用的選項」出自他們的訪談，因為那些原本在做融合工作的帶回家作業與草稿型作業，正是 AI 現在能直接完成的作業。他們在教師層級的發現說明了為什麼這個倒退會落在一個本已單薄的基礎上：90% 的受訪者相信自己營造了無障礙的學習環境，87% 說自己會主動考慮無障礙。然而不到一半（46%）認為大學提供了足夠的資源，而大約五分之一從未聽過像 OCR 可讀 PDF 或顏色無關連結這樣基本的技術。需求跑在供給前面——安大略省大學的註冊人數從 2013 到 2022 年成長 17%，而向無障礙服務登記的人數上升 126%——因此這項研究的主張是：UDL 支持必須獲得資源，以補償 AI 移除掉的評量選項。

- **UDL 加上 AI 的平台設計從取用開始，而不是從調適開始。** [[jamil-inclusia-ai-inclusive-education-2026|Jamil 與 Muallif（2026）]]為瑪琅市的融合教育提出 INCLUSIA.ID：包含支持需求診斷、[[multimodal|多模態]]內容與彈性的回應模式，由教師決定，AI 僅提供建議。該論文是概念性綜合，沒有測試任何原型。

一項針對建立在融合學習設計架構上的 AI 回饋工具所進行的小型質性測試，使該架構的承諾變得複雜。在 Pieterson 等人（2026）對 18 位大學部學生的研究中，學生覺得一套 AI 簡報回饋應用程式直覺易用，但兩組都希望對它所偵測到的內容有更清楚的解釋，而神經多樣學生更常要求人的溫度與可自訂的視覺選項（[[pieterson-inclusive-ai-neurodivergent-neurotypical-2026|Pieterson 等人，2026]]）。作者把這些解讀為跡象，顯示以 UDL 為基礎的 AI 工具仍需要參與式測試，且「學習者變異」可能掩蓋神經多樣族群內部的差異。

### 連結

UDL 連結到[[inclusive-learning|融合學習]]、[[equity-in-ai-education|公平]]、[[special-education|特殊教育]]、[[learning-design|學習設計]]與[[culturally-relevant-pedagogy|文化相關教學法]]。在評量上，它與[[authentic-assessment|真實性評量]]強調的表徵[[bias-mitigation|公平性]]相交，也與[[reducing-ai-misuse|減少 AI 誤用]]相交，作為防止工具懲罰特定溝通風格的護欄。由於 UDL 是高等教育身心障礙情境中最常被援引的框架（在那裡「特殊教育」是[[k-12]]的用語），對於學院與大學的身心障礙學習者研究，它往往是最該連結的頁面。

## 對實務的意涵
UDL 把「修正學習者」變成「修正設計」。對與 AI 共事的教師與設計者而言，三項原則可轉譯為具體動作：

**投入——提供多種激發與維持動機的方式。**
- 讓學習者選擇如何投入：問題導向、遊戲式、討論，或自訂進度等選項。
- 用 AI 讓相關性浮現——個人化範例、真實世界連結，或主題選擇——而不是單一制式任務。
- *示例：* 一門課程用 AI 生成與不同學習者興趣（商業、健康、藝術）相連的多樣[[worked-examples|範例解題]]，讓學生挑選能激勵自己的情境。

**表徵——以多種格式呈現資訊。**
- 把同樣內容以文字、音訊、影片與互動形式提供——AI 可自動生成字幕、逐字稿、摘要，以及不同閱讀程度的替代解釋。
- *示例：* 教師用 AI 助理產出一份密集閱讀的平實語言摘要與音訊版本，讓學習者選擇自己的進入點。搭配[[accessibility|無障礙]]（字幕、替代文字），讓每一種格式都可用。

**行動與表達——讓學習者以多樣方式展現所知。**
- 提供評量成果形式的選擇（文章、簡報、影片、圖示、程式碼），並對齊同一個學習成果。
- *示例：* 一份專案允許以書面報告、AI 輔助的影片解說，或現場演示繳交——並以 AI [[scaffolding|鷹架]]支持每一種模式。在[[assessment|評量]]設計上，這與[[authentic-assessment|真實性評量]]的表徵公平性平行。

唯有當選項看起來同樣可信，選擇才真正具有包容性。一項理學院研究中的學生喜歡在影片與文章之間選擇，但表示同儕擔心文章會被評得較差，因此共用的規準與被說明的評分邏輯，才是把一份格式菜單變成融合、而不是策略性猜測的關鍵（[[mcdonald-inclusive-assessment-genai-2026|McDonald 等，2026]]）。

**為 AI 素養與能動性而設計。**
- 教學生如何、何時使用 AI，並設置檢核點讓學習者（而不是工具）負起責任——見[[ai-literacy|AI 素養]]與[[reducing-ai-misuse|減少 AI 誤用]]。
- *示例：* 一份對齊 UDL 的作業讓學生用 AI 打草稿，但要求對自身貢獻提出[[metacognition|後設認知]][[reflection|反思]]，保住投入與能動性原則。

**用 AI 移除障礙，而不是增加障礙。**
- 部署 AI 來縮小表現落差（例如：附停頓的 AI 分段影片對 ADHD 學習者有幫助），並降低無障礙格式的成本。
- 防範假設單一溝通風格、或懲罰神經多樣表達的 AI——連結到[[accessibility|無障礙]]、[[equity-in-ai-education|公平]]與[[neurodiversity|神經多樣性]]。

- **針對功能性障礙，而非診斷。** [[assistive-tech-neurodivergent-higher-ed-review-2026|Rempel 等（2026）]]發現，那批涵蓋 40 項研究、針對神經多樣學生[[assistive-technology|輔助科技]]的文獻，是圍繞調整措施與以診斷為門檻的工具組織起來的；他們主張，針對學生實際面對的橫向障礙來設計，才讓一個工具可能真正具有通用性。

**等同而不相同。** [[bubnys-sustainable-ai-reflective-learning-2026|Bubnys 等（2026）]]把 UDL 的菜單延伸到 AI 支持的反思工作：學生應有可相比的路徑——文字或音訊反思、AI 輔助或非 AI 路線、同步的人員支持、不會獎勵與目標無關之技術熟練度的透明規準。關鍵在於，可主張的權利、有意義的學習者選擇與必要的無障礙，是不可補償的前提，而不是能用其他地方的優異表現來抵銷的分數。原則是「等同而不相同」：可以使用不同的媒介或自動化程度，但它們必須提供達成同一成果的可相比機會，而融合必須被設計進去，而不是當成事後調整措施。

## 常見誤解
**「教材無障礙的課程就已落實 UDL。」** 無障礙是 UDL 三項原則之一，也是最容易稽核的一項，因此往往成為唯一做到的一項。建立彈性的投入方式與行動表達方式，才是這套框架更大的部分；一門 PDF 都加了標籤、但評量只接受一種格式的課程，只完成了可測量的那一小部分。

**「相信自己無障礙的教師就是無障礙的。」** 信念與實踐會系統性地分離。這些研究在教師層級的發現顯示，**90% 的受訪者相信自己營造了無障礙的學習環境，87% 說自己會主動考慮無障礙**——考量到稽核所見，這些自陳比率不可能全部準確，這也提醒我們，UDL 的落實不能用問卷、以它通常被評估的方式來評估。

**「UDL 意味著更仔細地為平均學生設計。」** 核心主張恰恰相反：學習者變異是常態而非例外，因此設計從一開始就提供多條路徑，而不是為落後的學生修補單一路徑。事後改裝正是 UDL 要取代的東西，而一條調校良好的單一路徑仍然是一條單一路徑。

**「AI 讓 UDL 自動實現，因為它能生成替代格式。」** 它讓表徵原則變便宜，卻沒有觸及投入與表達。把文字轉成音訊只處理了三種途徑中的一種；一門課現在可以完全多格式，卻仍要求每位學生以同一種方式展現學習。
