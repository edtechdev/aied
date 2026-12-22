---
title: 問題解決
created: "2026-12-09T04:13:18-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/problem-solving"
source_updated: "2026-12-15T07:57:47-05:00"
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
foundations: [critical-thinking]
pedagogy: [cognitive-psychology, problem-solving]
technology: [generative-ai]
confidence: medium
connected_concepts: [critical-thinking, computational-thinking, collaborative-learning, problem-based-learning, inquiry-based-learning, creativity, scaffolding, self-regulated-learning, cognitive-psychology]
connected_articles: [hao-human-ai-collaborative-problem-solving-cognition, ai-assisted-collaborative-learning-model-dbr, llm-critical-thinking-teamwork-review, adaptive-ai-scaffold-collaborative-problem-solving-2026, genai-assisted-problem-posing-physics-2026, genai-feedback-design-multisite-experiment, dai-chatbots-problem-posing-primary-2026, llm-computational-thinking-physics-2026, rule-integrated-llm-tutoring-primary-math-2026, rachatasumrit-example-problem-ratio-2026, das-genai-mechanical-engineering-problem-generation-2026, alave-pilots-problem-solving-qualitative-inquiry-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **問題解決** —— 界定、分析並化解新穎或複雜挑戰的過程 —— 是 21 世紀的核心能力，而 AI 工具既放大它也威脅它。在本文回顧的研究中，生成式 AI 同時扮演鷹架、對話夥伴與答案引擎，其教育價值取決於[[learners|學習者]]是否仍是主要的決策者，或把推理外包給機器。效率與更深的認知及調節性[[student-engagement|投入]]之間的這個張力，界定了當前關於 AI 與問題解決的[[research-methods-aied|研究]]。

## 值得思考的問題

- 想一個你真正解決得很好的難題。是什麼讓那段掙扎有生產力？如果有人直接把答案交到你手上，會失去什麼？
- 「認知債務」命名了這個問題：把推理委派給 AI，能產生正確的成品，代價卻是理解。你是否曾有過得到正確答案、卻沒有真正理解的經驗？後來的代價是什麼？
- AI 工具幫助學生探索多重視角、生成自己的問題——卻也可能助長「後設認知惰性」。你如何區分 AI 作為思考夥伴，與 AI 作為思考的替代品？
- 一項實驗發現，反思式與混合式回饋在延後且無 AI 的情況下，於遷移表現上勝過直接的 AI 回饋。為什麼讓你多做一些工的回饋，反而可能帶來更持久的學習？
- [[teacher-role|教學]]學生*提出*自己的問題（而不只是解決既定的問題），如何支持遷移與自學？什麼時候，生成一個問題比回答一個問題教會你更多？
- 如果把 AI 的錯誤當成質疑與查證的觸發點，一項限制就成了學習機會。你是否曾從 AI 的錯誤中學到比從它的正確答案更多的東西？

## 引言

生成式 AI 對問題解決提供明確的支持。[[llm|LLM]] 工具幫助學生探索替代方案、納入跨學科視角，並模擬真實世界的場景——例如[[medical-education|臨床]]與[[ethics|倫理]]兩難，或[[stem-education|STEM]] 中的原型測試——同時提供可規模化、即時的[[feedback|回饋]]，並把[[assessment|評量]]轉向情境式與能力導向的取向。在一項[[ai-assisted-collaborative-learning-model-dbr|設計本位研究]]中，AI 被定位為結構化協作任務裡的「智慧[[pedagogical-agent|學習夥伴]]」，在問題解決表現上帶來顯著的[[learning-gains|增益]]，學生也越來越常使用 AI 來產生多重視角，而不是尋求單一答案。

然而同樣的工具，也可能侵蝕它們所聲稱支持的技能。關於[[hao-human-ai-collaborative-problem-solving-cognition|人機協作問題解決]]的研究顯示一個鮮明的取捨：任務表現最高的互動型態，同時也是自我[[regulation|調節]]最低的型態，因為學生把推理委派給 AI，並換來作者所稱的「認知債務」——取得正確的成品，代價卻是理解這個自我建構的過程。關於[[ai-collaborative-learning-skills-impacts|協作學習]]的研究同樣警告「後設認知惰性」，也就是把認知努力外包出去，會削弱獨立分析與自我調節學習。

### AI 教育研究中的問題解決

文獻透過不同但趨於一致的角度處理問題解決。[[llm-critical-thinking-teamwork-review|一項 PRISMA 系統性回顧]]發現，LLM 經常產生不完整或錯誤的回應，促使學生質疑、查證並改進資訊——把模型的不完美轉化為驗證與修正的循環，從而強化[[critical-thinking|批判性思考]]與心智獨立。其他研究則不把問題視為既定，而是把*問題提出*放在核心：[[genai-assisted-problem-posing-physics-2026|訓練學生生成自己的物理問題]]支持[[transfer-of-learning|遷移]]與自學，而[[dai-chatbots-problem-posing-primary-2026|生成式 AI 聊天機器人]]則改善了國小學生的問題提出品質，並在[[inquiry-based-learning|探究式學習]]中降低[[cognitive-load-theory|認知負荷]]。

問題的*生成*是與問題解決不同的設計決定，而且它能同時改變表現與偏好。在一項 14 位機械[[engineering-education|工程]]學生的受試者內研究中，Das 與同事比較了原始教科書題目、由[[generative-ai|生成式 AI]]改寫的版本，以及結合教科書內容與 AI 框架的版本（[[das-genai-mechanical-engineering-problem-generation-2026|Das et al., 2026]]）。學生在 AI 生成題目上的得分較高（6.62），高於教科書加 AI（4.44）與教科書題目（3.31），但他們偏好的卻是教科書版本（0.92），高於結合版（0.13）與 AI 版（−0.23）。心智負荷不因題目來源而異，而是因主題而異：鍛造在 20 點量表上為 15.13，彎曲為 7.11。

作者把表現結果解讀為問題表徵更豐富的可能效果，而不是更深學習的證據，並提醒 14 人的樣本、固定順序、單一答案題目與單一模型版本，使這項發現屬於探索性質。實務上的意涵是：把生成題目與幫助學生解析情境的鷹架配對使用，而不是全盤取代教科書題目。

鷹架與評量同樣是核心。由序列探勘個別學生歷程型態而來的[[adaptive-ai-scaffold-collaborative-problem-solving-2026|自適應 AI 鷹架]]，提升了協作[[math-education|數學]]問題解決時的任務表現——不過最大程度的鷹架也增加了腳本化行為。讓鷹架不至於退化成給答案的，是鷹架*內部*的結構，而不只是鷹架的存在。一套由診斷、意圖選擇與受限回應生成三部分構成的規則導引 LLM 家教，在 40 場真實的五年級（Grade 5）課堂中的 36 場（90%）把家教與學生維持在預定的輪替腳本上，其防爆雷與僅在完成後才回應的閘門也減少了過早給答案的情況（[[rule-integrated-llm-tutoring-primary-math-2026|Looi, Liu and Sun, 2026]]）。作者最強烈的設計主張是減法式的：算術留在家教角色之外，交還給學生，因為家教在 40 場中有 4 場產生了錯誤的算術。

在[[educational-measurement|測量]]方面，[[llm-computational-thinking-physics-2026|LLM 能與人類評分者一致]]地偵測[[computational-thinking|運算思維]]的成長，在大規模的[[physics-education|物理]]課程中亦然；而[[computational-thinking-educational-robotics-secondary-2026|運算思維]]則被提出作為明確的概念黏著劑，使[[educational-robotics|教育機器人]]培養真正的問題解決，而不是孤立的技術練習。

### AI 如何既幫助又阻礙

AI 對問題解決的雙重性格，在研究之間相當一致。在幫助的一面，[[conversational-ai|聊天機器人]]在問題提出上勝過搜尋引擎，因為它改善提問品質並整合認知網絡；自適應鷹架提升表現；協作式 AI 設計同時提高[[critical-thinking|批判性思考]]與問題解決分數，而學生仍維持主要決策者的位置。在阻礙的一面，過度委派降低了調節性投入，缺乏[[reflection|反思]]的直接回饋鼓勵被動接受，而高度依賴 AI 來形成共識，則威脅人際技能的發展與[[motivation|內在動機]]。值得注意的是，[[genai-feedback-design-multisite-experiment|一項多站點隨機實驗]]發現，反思式與混合式回饋設計在日後、且不使用 AI 的情況下測量的遷移表現上，勝過直接的[[ai-feedback-quality|AI 回饋]]——這說明 AI 的教育價值與其說取決於可得性，不如說取決於在修訂過程中保住[[agency|學生能動性]]、[[evaluative-judgment|評價判斷]]與所有權。文獻中浮現的設計原則包括：把對話性的張力置於無縫的效率之前、促成主動的共同調節，以及保留後設認知鷹架與「心智在迴路中」的監督。

幫助或阻礙並不是同一個問題。在 94 項 LLM 教學研究中，包裝式使用占了 38 項結構良好研究的 71.05%，也占了 56 項結構不良研究的 71.43%，因此包裝本身無法區分兩者；真正區分的是包裝之外的東西。通用聊天機器人出現在 26.32% 的結構良好研究與 3.57% 的結構不良研究中，而[[multimodal|多模態]]產製與[[agentic-ai|多代理]]、模擬或角色扮演取徑則反向而行，在結構良好研究為 0.00% 與 2.63%，在結構不良研究則各為 12.50%。失敗模式跟著結構走：當生成的答案可以對照標準查核時，失敗是替代；當不能時，失敗是堆疊（[[liu-instructional-problem-solving-llm-review-2027|Liu et al., 2027]]）。

### 意涵

對教育者而言，證據的整體權衡指向結構化、歷程導向的整合：[[prompt-engineering|提示工程]]訓練讓學生從漫無焦點的[[student-ai-interaction|AI 互動]]轉為有生產力的互動，把 AI 嵌入協作探究任務能帶來持久的[[learning-gains|增益]]，而刻意把 AI 的錯誤當成觸發點，則把一項限制轉化為學習機會。對設計者而言，「效率不等於深度學習」這項一致的發現，支持一種會質疑、挑戰與搭鷹架、而不是給答案的 AI。對機構而言，負責的整合需要把[[generative-ai|生成式 AI]]與明確的[[ai-literacy|AI 素養]]訓練配對，並搭配獎勵推理與論證、而非正確成品的評量[[rubrics|評分規準]]。以[[cognitive-psychology|認知心理學]]為基礎的研究反覆出現的主題是：問題解決是透過費力的投入而學會的——而 AI 的角色應該是保住那份努力，而不是抹去它。

### 與其他概念的連結

問題解決是[[critical-thinking|批判性思考]]與[[computational-thinking|運算思維]]的應用結果，並透過[[problem-based-learning|問題本位學習]]與[[inquiry-based-learning|探究式學習]]架構來培養。它依賴能維持認知需求的[[scaffolding|鷹架]]，依賴[[self-regulated-learning|自我調節]]與[[metacognition|後設認知]]的監督以避免[[cognitive-offloading|認知卸載]]，也依賴人與 AI 在其中共同工作的[[collaborative-learning|協作]]結構。[[cognitive-psychology|認知心理學]]與[[transfer-of-learning|學習遷移]]文獻，為「為什麼學習者自行提出的問題與反思式回饋能帶來更持久的[[learning-gains|問題解決增益]]」提供了理論基礎。要混入多少[[worked-examples|範例]]才算合適，本身取決於內容。[[rachatasumrit-example-problem-ratio-2026|Rachatasumrit, Koedinger & Carvalho (2025)]] 顯示，可類化的問題解決技能最好透過範例整合的練習來學習，因為範例提供類化出一條正確規則所需的歸納資訊。純練習則有強化虛假相關特徵、而非一般化程序的風險。

## 以 LLM 代理模擬協作問題解決

- **以參與者專屬的[[llm|LLM]] 代理模擬協作問題解決。** Fang（2026）以真實參與者的對話訓練個別 LLM 代理，以重現協作問題解決，並檢驗這些[[simulation|模擬]]：以[[network-analysis|認知網絡分析]]（ENA）驗證後，模擬與真實對話在統計上無法區分（ENA 距離 0.17；置換檢定 p = 0.65）。這提供了一種可規模化的方式，用來研究與生成真實的協作問題解決話語——對這項 21 世紀技能的研究，以及練習環境的設計，都有意涵。

### 協作問題解決技能的自動編碼

- 測量[[collaborative-learning|協作問題解決（CPS）]]能力，通常需要把模擬任務的歷程資料編碼成特定的 CPS 技能。對預訓練語言模型施以[[prompt-engineering|情境感知提示]]，可以自動化這項編碼：為情境依賴建立模型，並融合認知與社會能力，在 CPS 任務資料集上優於強基線——這處理了人工編碼的勞力密集問題，並促成大規模、即時的評量。

## 對實務的意涵

**給教師**

- 讓學生先提出問題，再解決問題。提出問題需要建構結構，而遷移正是在此建立，這也是 AI 最容易代學生完成的一步。
- 在任務本身中區分思考夥伴與替代品：要求學生的問題框定、取徑與論證留下紀錄，讓紀錄顯示誰做了生成性的工作。
- 留意那種流暢地探索多重視角、卻沒有形成自己立場的學生；那是披著投入外表的後設認知惰性。

**給開發者**

- 為學生生成的問題與結構而設計，而不只是為既定問題提供更好的提示。
- 為框定步驟埋設量測，而不只是解題步驟；一個只追蹤答案、不追蹤問題形成的系統，看不見真正重要的成果。

**給研究者**

- 參與者專屬的代理模擬是研究協作調節的強力工具。請據此定位並報告它們，而不是把它們當成關於無監督學生協作的證據。

## 常見誤解

**「幫助學生探索視角的 AI，就是在幫他們思考。」** 同一種行為支持兩種非常不同的結果：AI 工具幫助學生探索多重視角並生成自己的問題，也可能助長後設認知惰性。區分的關鍵在於學生是在做框定，還是接收框定——一個提供候選視角的系統，已經代做了這項練習原本要求的生成步驟。

**「問題解決才是目標，問題提出只是附加價值。」** 問題提出正是遷移建立的所在，因為它要求學習者建構結構，而不是在系統提供的結構裡操作。一個只提供結構良好問題的[[curriculum-design|課綱]]，訓練的是在結構良好問題上的表現，而那不是學生之後會遇到的條件。

**「協作問題解決的模擬可以取代協作本身。」** 模擬重現的是互動型態，而被培養的技能，是由真正在場的參與者共同調節一個問題。模擬真實協作者的參與者專屬代理，是研究那種調節的研究工具——有用之處在於它們揭示了歷程，而不是一種讓學生在沒有同儕的情況下也能練習的方法。
