---
title: 經驗學習
created: "2026-12-09T04:04:59-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/experiential-learning"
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
pedagogy: [active-learning, embodied-learning, experiential-learning, project-based-learning]
level: [higher ed]
confidence: high
connected_concepts: [active-learning, project-based-learning, embodied-learning, simulation, educational-robotics, higher-ed, learning-theories, pedagogy, virtual-and-augmented-reality, reflection]
connected_articles: [zwolinski-teaching-empathy-real-virtual-ai-2026, genai-counter-learner-groupthink-2025, workforce-readiness-smart-manufacturing-wrl-2026, zhu-e3-hot-embodied-intelligence-sustainable-learning, genai-cybersecurity-ocr-multimodal-instruction-2025, bots-blocks-project-based-robotics-education-2026, edusim-llm-robotic-simulation-education-2026, white-wu-robotics-ai-education-2026, ai-lms-middle-school-longitudinal, li-ai-science-situated-learning-teachers-2025, ai-personas-fieldwork-experiential-learning-2026, hands-on-learning-necessity-age-of-ai-review-2026, shi-genai-experiential-learning-management-education-2026, gelli-experiential-language-learning-2026, li-ahmad-ai-virtual-lab-flipped-physics-2026, metacognitive-awareness-experiential-vs-instructional, yusuf-service-learning-mapping-2026, mahfouz-experience-human-assessing-credentialing-lived-2026, yotov-education-learners-eyes-practical-experience-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **經驗學習** —— 透過直接經驗、[[reflection|反思]]，以及在真實或動手情境中應用知識的學習（「從做中學」）。經驗取徑汲取 Kolb 的經驗學習循環（具體經驗、反思觀察、抽象概念化、主動實驗），強調[[learners|學習者]]在行動、觀察結果並反思時，學習得最深刻。在[[ai-education|AI 教育]] 中，經驗學習包括動手實驗室、專題式工作、[[educational-robotics|機器人]]、[[simulation|模擬]] 與真實世界的[[problem-solving|問題解決]]。

## 值得思考的問題

- Kolb 的循環描述從做中學：具體經驗、反思、觀察、概念化，然後主動實驗。想一項你真正學會的技能。它是否依循那個迴路——而單靠一堂講授，能產生同樣的深度嗎？
- 經驗學習往往是 AI、資安與機器人教育中的預設做法，學生透過操作真實工具來學習。為什麼動手、應用的實作能彌合講授留下的理論—實務落差？
- 有些經驗取徑如今在[[virtual-labs|虛擬實驗室]] 與模擬機器人裡使用 AI 助理。當「經驗」本身是被模擬或由 AI 協助的，它還算是真正的體驗嗎——還是真實後果的缺席改變了所學到的東西？
- 你曾在什麼時候看到「從做中學」沒能產生學習？哪些條件——反思、回饋、真實問題——似乎是經驗真正能教會人所需的？

## 引言

經驗學習與[[active-learning|主動學習]]、[[project-based-learning|專題式學習]]、[[embodied-learning|具身學習]] 與[[simulation|模擬]] 密切相關。它與 AI、資安及機器人教育特別相關，學生在應用情境中操作工具與系統來發展技能，而不只是透過講授。一個關鍵理據是彌合專業養成中的理論—實務落差。

## 經驗學習在研究中的樣貌

- **緊急替代，以及一套衡量它能走多遠的[[rubrics|評分規準]]。** [[ai-personas-fieldwork-experiential-learning-2026|Elhajj 等人（2026）]] 記錄了一次因 2024 年黎巴嫩衝突而被迫的替代：貝魯特美國大學一門研究所經驗學習課程的學生，因無法進入社群進行需求評估，改為訪談 ChatGPT 生成的利害關係人角色。兩位評分者對全部十組提示評分，發現這樣的分野很說明問題——與教育目標的對齊（平均 5.00）與觀點多樣性（4.90）很強，而真實性與寫實度（4.38），以及尤其是團體動力與連貫性（3.80，其中一場由 30 個角色組成的焦點團體退化為連續訪談）與限制及缺口（3.20）則偏弱；這是因為情緒平板、矛盾缺席與文化特殊性稀薄，在每一個情境中都反覆出現。作者的結論是一條界線而非裁決：角色可在無法取用或不安全之處作為演練與權宜替代，但在情緒複雜度、文化特殊性與人際動力*本身*就是學習目標的地方則不行。他們的緩解方式是結構性的——把模擬角色扮演與真實訪談配對，讓學生得以比較，並訓練學生盤問角色產出中的偏誤與過度類化，而不是把它當成田野證據。

- **資安實驗室：** [[genai-cybersecurity-ocr-multimodal-instruction-2025|LLM 輔助的資安教學]] 把[[generative-ai|生成式 AI]] 教學助理整合進虛擬實驗室平台，支持動手的經驗式技能建構。
- **機器人專題：** [[bots-blocks-project-based-robotics-education-2026|Bots and Blocks]] 採用專題式、動手的方式教機器人，回應傳統課程缺乏實作經驗的問題。
- **模擬與具身學習：** [[edusim-llm-robotic-simulation-education-2026|EduSim-LLM]] 讓初學者在模擬機器人上實驗，而[[embodied-learning|具身]] 的機器人互動把學習扎根於直接經驗。
- **當裝置本身不是重點時，虛擬實驗室可以勝過實體實驗室。** 9 年級學生在歐姆定律上，於 AI 支援的虛擬實驗室、沒有 AI 的同一實驗室，以及實體實驗室中，分別在 30 分中得分 23.45、20.51 與 16.57，每一對比較都顯著（[[li-ahmad-ai-virtual-lab-flipped-physics-2026|Li 與 Ahmad（2026）]]）；作者承認，在操作裝置本身就是目標的地方，實體實驗室的劣勢可能會縮小。

- **AI 作為不確定性的基礎設施，而非效率工具。** [[shi-genai-experiential-learning-management-education-2026|Shi、Dai 與 Zhang（2026）]] 賦予生成式 AI 一個角色，負責在商業模擬中產生干擾事件與連鎖後果，使團隊在不完整資訊下修訂計畫，並警告受保護的模擬可能留下在教室外成為負債的決策習慣。

- **做與被告訴，以五週衡量。** 在一項 126 位一年級工程學生的準實驗中，一場兩小時的生成式 AI 經驗學習課程，帶來 +0.25 的[[metacognition|後設認知]] 知識增益，而講授約為零。這是中等效果（d = -0.37），在多重比較校正後未達顯著（p = .055），而[[self-report-measures|自我報告]] 的 AI 投入在兩組於五週時相當（3.99 與 3.93）（[[metacognitive-awareness-experiential-vs-instructional|Benazet i Montobbio 等人，2026]]）。這個結果為該理據設下的界限值得直說：單一場動手課程把後設認知知識推往正確方向，卻沒有解決這項比較，因此「做」的優勢必須由反覆的循環堆疊而來，而不是從單一實驗室假定。

## 在 AI 支援課程中，動手學習的兩種形式

一篇針對 AI 支援的[[design-education|設計教育]] 中動手學習、涵蓋 32 項同儕審查研究的主題回顧（[[hands-on-learning-necessity-age-of-ai-review-2026|Yu、Liu 與 Zhu，2026]]）主張，AI 是重組而非取代經驗學習，並提出一項其他文獻傾向於抹平的區分：*具身動手*，依賴身體動作、工具與材料；以及*認知動手*，透過持續操作、判斷與調整 AI 生成的產出而發展。兩者都經歷同樣的行動—[[feedback|回饋]]—反思—精煉循環，但從不同來源取得回饋——前者是真實世界的材料阻力，後者是語言與視覺成果——因此不應被視為等價或互為替代。該回顧的告誡是，生成效率可能壓縮探索階段：多項納入研究報告探索性草圖與逐步試誤減少，因此 AI 帶來的更多迭代未必意味著更深的迭代，學生也可能錯過那些使動手工作具有教育性的失敗與材料限制遭遇。與此一致的是，單靠[[prompt-engineering|提示]] 在回顧的研究中並未提升[[creativity|創造力]]，而多步驟操作（生成、修改、挑選）則有——再次把學習定位在學習者的判斷，而不是生成。

當構念是[[empathy|同理心]]時，這個排序依然成立：在三種教導碩士生的方式中，使用輪椅與老化體驗裝的真實角色扮演產生最大的前後測增益，VR 次之，純對話式的 ChatGPT 角色練習殿後（[[zwolinski-teaching-empathy-real-virtual-ai-2026|Zwoliński 等人（2026）]]）。接觸時間也依同樣順序下降，作者承認這使比較帶有混淆。

經驗學習連結到[[active-learning|主動學習]]、[[project-based-learning|專題式學習]]、[[embodied-learning|具身學習]]、[[simulation|模擬]]、[[educational-robotics|教育機器人]] 與[[higher-ed|高等教育]] 的專業養成。

工作整合的經驗可以是進階能力的必要條件：在一座智慧製造實驗室的 89 項贊助畢業專題中，從[[career-development-and-readiness|勞動力準備度]] 第 6 級進到第 7 級，取決於產業嵌入的實習安置，而不是額外的課程（[[workforce-readiness-smart-manufacturing-wrl-2026|Smith 等人（2026）]]）。

在 26 項社區參與研究中，AI 集中在準備（18）與行動（15），在評鑑（8）與反思（3）則稀薄，因此這個循環較後段、整合性的階段，仍是服務學習的設計缺口（[[yusuf-service-learning-mapping-2026|Yusuf 等人，2026]]）。

## 對實務的意涵

**給講師**

- 結構化循環，而不是活動：做、然後反思、然後概念化、然後在新情境中測試。一場在「做」之後就停下來的課程，產生的是熟悉感，不是學習。
- 在概念抽象的地方加入實作成分，在實作已變成整門課的地方移除它。動手是手段，有時間成本、有[[transfer-of-learning|遷移]]效益，而這個比例是設計決定。
- 把 AI 保留給反思階段，也就是學習者正在理解發生了什麼事的時候。

**給開發者**

- 建立反思提示與學習者所做之事的紀錄，使意義建構階段有材料、證據可稽核。
- 在錯誤後果本身就是[[curriculum-design|課程]] 的領域裡，不要把模擬呈現為操作真實系統的替代品。

**給學程設計者**

- 檢查應用型學程是否包含應用性工作，而不是實驗室代理人；遷移的主張取決於那次遭遇的真實性。

## 常見誤解

**「經驗學習就是動手活動。」** 活動是表面；學習機制是做、反思、概念化與測試的循環。一場沒有結構化反思的實驗課，產生的是熟悉感而非概念改變，這就是為什麼「我們加了一個實作成分」不是經驗學習的證據。

**「AI 可以替代經驗學習中的經驗。」** 它能模擬某些系統，卻無法提供在 AI、資安與機器人等應用領域形成能力的經驗——在那些領域，學生透過操作真實工具與系統來發展技能。模擬的資安環境教的是程序；運作中的系統教的是錯誤設定的後果。

**「更多[[authentic-assessment|真實性任務]] 必然更好。」** 真實性同時提高遷移價值與評量難題：真實系統產出多變、難以評分的證據，任務越真實，結果就越不像一個分數。設計必須同時撐住兩者，這就是為什麼反思結構與任務本身同樣重要。

**「[[intelligent-tutoring|AI 家教]] 之於經驗學習，就像它之於講授內容。」** 契合度較弱，因為家教能提供解釋，卻無法提供與系統相遇的經驗。它在這套[[pedagogy|教學法]] 中的自然位置，是在反思與概念化階段，也就是學習者正在理解發生了什麼的時候——而不是取代「做」。[[gelli-experiential-language-learning-2026|Symonette 等人（2026）]] 把這場相遇生成出來，而不是照腳本演出：GELLI 依學習者的目標，在執行時建構帶有角色、支持與反思的情境場景，而在一項 40 位日語學習者的受試者內研究中，它在詞彙回憶（d = 0.45）與信心（d = 0.45）上勝過專家撰寫的影片，但在口說上則否。
