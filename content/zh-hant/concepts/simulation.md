---
connected_resources: [openmaic, primer]
title: 模擬
created: "2026-12-09T04:51:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/simulation"
source_updated: "2026-12-17T11:19:28-05:00"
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
pedagogy: [active-learning, experiential-learning]
technology: [adaptive-learning, pedagogical-agent, reinforcement-learning]
confidence: high
connected_concepts: [active-learning, adaptive-learning, pedagogical-agent, reinforcement-learning, student-modeling, constructivist, trust-calibration, professional-training, chemistry-education, biology-education, ai-technologies, virtual-and-augmented-reality, virtual-labs, ai-avatars-and-synthetic-instructors]
connected_faqs: [making-simulated-students-behave-like-learners]
connected_articles: [ismail-affective-domain-ai-healthcare-review-2026, hernandez-ai-clinical-simulation-scoping-2026, van-patten-freeman-rath-ai-counselor-education-scoping-2026, learner-agency-ai-simulation-2026, benzion-ai-physics-simulations-virtual-lab, adaptive-virtual-patient-psychotherapy-training, ai-enabled-serious-games, anvil-ai-educational-animations, astra-atco-training-simulator, supplynet-visual-exploratory-learning, medeasy-ai-standardized-patients, remind-robot-mediated-roleplay-antibullying-2026, residencyrl-clinical-rl-training-2026, genai-scenario-based-healthcare-education-2026, conversational-agents-business-simulation-gaming-2026, llm-agents-collaborative-problem-solving-simulation-2026, astra-multi-agent-tutoring-benchmark-2026, simulation-assisted-drone-learning-stem-2026, an-goel-self-directed-modeling-2026, zhuang-zhang-chatgpt-math-teacher-education-2026, jiang-ai-powered-simulation-nursing-education-2026, sophie-clinical-communication-ai-assessment-2026, caee-digital-twins-stem-education-systematic-review-2026, li-ahmad-ai-virtual-lab-flipped-physics-2026, theelen-classroom-simulations-four-layer-framework-2026, herrera-alcaino-simulation-curricular-coherence-2026, alvarez-rubio-pedagogy-first-conversational-ai-simulation-2026, tischkau-ai-simulated-patient-formats-2026, ai-multifactorial-virology-lab-teaching-2026, john-currie-pharmacy-simulation-ai-2027, falling-carrington-ai-mirror-physiotherapy-2026, zheng-ai-training-assisted-reproductive-technology-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **模擬** —— 運用建模的環境、代理或情境，在安全、可重複、且往往原本難以進入的脈絡中，透過練習與回饋來支持學習。模擬讓[[learners|學習者]]行動、犯錯並看見後果，而無須付出真實世界的代價，且日益由 AI 與代理式建模驅動。

## 值得思考的問題

- 回想你曾在安全、低風險的環境中透過實作學會某件事的經驗——實驗室、模擬演練、飛行或遊戲模擬器。是什麼讓那樣的練習有效？如果模擬過於逼真，或不夠逼真，又可能失去什麼？
- 模擬讓學習者犯錯並看見後果，卻「無須付出真實世界的代價」。當犯錯的代價降到幾近於零時，你認為獲得了什麼，又可能失去什麼？
- 如果 AI 能模擬病人、學生或對話夥伴供人練習，你會在「有價值的演練」與「無法遷移到真實人際互動的練習」之間，把界線畫在哪裡？
- 為什麼學習者對模擬極限——也就是其[[trust|可信度]]——的覺察，可能和模擬多忠實地建模現實一樣重要？
- 同一套幫助人學習的模擬技術，怎麼可能同時誤導人？你需要知道什麼，才能分辨這兩種結果？

## 引言

模擬處於[[experiential-learning|體驗式]]與[[active-learning|主動]]學習[[pedagogy|教學法]]的核心。它提供刻意練習、[[productive-failure|生產性失敗]]與[[feedback|回饋循環]]，用以建立技能與判斷。AI 以兩種方式轉變了模擬：它驅動更逼真且適性的模擬環境，也生成[[simulating-students|模擬學習者]]、病人或對話者，使練習得以規模化。行為證據顯示，學習者*如何*投入模擬會系統性地變化，而非一致相同。追蹤在 VERA 中建構生態模型的線上學習者，[[an-goel-self-directed-modeling-2026|An、Hammock 與 Goel（2025）]] 把[[student-engagement|學生投入]]分為觀察（頻繁執行與調整參數，但少有模型建構）、建構（動手建構，但少有模擬）與探索（完整的建構—參數化—模擬循環）。探索者產出最複雜也多樣的模型，而偏重觀察的學習者大多複製既有模型——這是支持把模擬環境設計成推動學習者走向完整循環活動的論據。
- **明確的機制可以被檢視，學得的生成器則否。** DagFlow-AI 從有向無環圖加上各變數的分布與公式來建構合成資料，因此資料生成過程是一份教師能閱讀並修正的文件（[[arthur-dagflow-agentic-synthetic-data-statistics-2026|Arthur 等人，2026]]）。這與 GAN、VAE 合成刻意形成對照：後者需要種子資料集，且產出的是不透明的過程。其取捨在於，要達到穩定的模擬得經過好幾次迭代。

### AI 與模擬

- **AI 驅動的環境：** 適性模擬依學習者狀態調整難度與情境，連結到[[adaptive-learning|適性學習]]與以[[reinforcement-learning|強化學習]]為基礎的教練。
- **虛擬病人作為證照準備：** 在一門 600 小時的德國護理課程中加入 AI 虛擬病人平台，使 B2 考試首次應試的失敗率從 66.7% 降至 25.0%（n = 25），效益集中在主動口說（[[ullrich-ai-virtual-patient-nurses-language-2026|Ullrich 等人（2026）]]）。
- **[[virtual-and-augmented-reality|虛擬環境]]與 AI 層是可分離的兩項效益。** 在三週的 9 年級歐姆定律單元中，搭配 AI 支援虛擬實驗室的調整後成就為 30 分中的 23.45 分，同一實驗室但無 AI 為 20.51 分，實體實驗室則為 16.57 分（[[li-ahmad-ai-virtual-lab-flipped-physics-2026|Li 與 Ahmad（2026）]]）。各班維持原班編制，但各自由不同的教師授課，因此這描述的是三種教室安排，而非單獨的代理。一個病毒學實驗室單元則顯示相反的歸因問題：該班通過虛擬練習的比例高得多，但這套模擬伴隨著課程圖、有根據的助理與適性路由一起到來，因此無法分離出它自身的貢獻（[[ai-multifactorial-virology-lab-teaching-2026|Liu 等人，2026]]）。

- **由提示生成的模擬，讓客製實驗室變得觸手可及。** 教師可以用可重複使用的提示範本，生成課程所需主題的瀏覽器端模型（滑桿、動畫、隨時間變化的圖表），並且對每一個模型做兩次驗證——先驗技術正確性，再對照已知的解析解——而不是勉強接受最接近的已發表模擬（[[benzion-ai-physics-simulations-virtual-lab|Ben-Zion 等人，2025]]）。

- **自動化人類對口。** [[astra-atco-training-simulator|Chew 等人（2026）]] 以自主的[[llm|LLM]] 模擬機師，取代在航空管制模擬中擔任專家角色扮演者的人力，移除了訓練量能的瓶頸；他們微調的語音流程把新加坡腔航空英語的詞錯率從 107.80% 降至 23.45%，不過所有評估都是元件層級，並未實際跑過一梯受訓學員。

- **對抗式模擬器作為訓練夥伴。** [[residencyrl-clinical-rl-training-2026|ResidencyRL（Liévin 等人，2026）]] 把一個策略代理與在 57K 例情境流程中刻意以對抗方式行動的 LLM 病人模擬器配對；以之進行訓練，使漏判紅旗徵象的比率降低約三分之一，而盲性臨床醫師在 87.6% 的並列比較中偏好受訓後的代理。

- **把缺漏的病例狀態明確編碼。** 一套多代理標準化病人系統把意圖辨識、依病例生成回應與會後評量分開，並區辨四種缺漏資訊——臨床上為陰性、病人並不知道、尚未評估，以及病例中不存在——因為把它們一律併入「正常」，會注入沒有依據的臨床事實（[[medeasy-ai-standardized-patients|Gao 等人（2026）]]）。
- **模擬代理：** AI 能模擬病人（供醫學訓練）、學生（供[[teacher-role|教師]]練習）或對話夥伴，使高風險的人際練習變得可及且可重複。在[[teacher-education|師資培育]]中，[[zhuang-zhang-chatgpt-math-teacher-education-2026|Zhuang 與 Zhang（2025）]] 建構了 *Student GPT*——一個客製化的 ChatGPT [[conversational-ai|聊天機器人]]，扮演一名持有常見比例推理[[misconceptions|迷思概念]]的[[secondary-education|國中]]學生，讓職前[[math-education|數學]]教師能以可負擔、內容特定的方式練習診斷學生的思考。他們以[[affective-computing|情意]]、溝通、技術（ACT）編碼框架，系統性評估模擬學生在角色扮演上的強項（清晰度、相關性、錯誤一致性）與真實性弱點（像教師的語氣、角色混淆）。

- **讓反事實歷史成為一級功能。** SupplyNet 的情境化多代理[[llm|LLM]] 系統會生成由學習者決定所湧現的供應鏈動態，而非照本演出；其分支時間軸讓學習者能回頭重訪先前的選擇而不受懲罰——14 位參與者中有 13 位高度評價它能連結決定與表現，對照組則為 3 位（[[supplynet-visual-exploratory-learning|Li 等人（2026）]]）。
- **有根據的動態，而非被提示的人設。** [[adaptive-virtual-patient-psychotherapy-training|Chen 等人（2026）]] 從近 2,000 小時的真實心理治療逐字稿中，參數化虛擬病人的揭露動態，然後逐回合更新其水準；在與 20 位臨床醫師共 1,033 回合的互動中，其揭露程度隨治療師的[[empathy]]與探問而上升，而同一個 LLM 上僅用提示的基準則持平不變。
- **角色扮演把學習者放進那個角色。** 模擬代理提供對口，角色扮演則把那個角色交給學習者。[[remind-robot-mediated-roleplay-antibullying-2026|Sanoubari 與同事（2026）]] 讓 18 位 9 至 10 歲的兒童觀看由社交[[educational-robotics|機器人]]演出的霸凌情境，思考每個角色的處境，再透過操作機器人化身來演練挺身而出，並報告其在挺身而出的[[self-efficacy|自我效能]]上有增益，同時對「當面制止霸凌者是否真能阻止它」有更校準的信念。他們「機器人中介的應用戲劇」框架，讓人類引導者留在論壇劇場的角色中，把自動化限制在敘事控制上——這是有用的提醒：角色扮演中真正費力的是[[reflection|反思]]，而不是機具。[[lock-integrating-ai-online-learning-higher-ed-2025|Lock、Arteaga 與 Johnson（2025）]] 把角色扮演與模擬並列為 AI 支援的[[online-teaching-and-learning|線上學習]]所援用的策略。

成本與交付形式是與保真度可分開的問題。一項兩梯次的前導研究，以 19 位一年級醫學生跑了一個 LLM 病人案例，每名學生每次約 US\$2，外加一位教師與一位職員各一小時的時間，用於引導式團體會談（[[tischkau-ai-simulated-patient-formats-2026|Tischkau 等人（2026）]]）。引導式團體交付與獨自用筆電進行，在九個措辭相同的題項上沒有可偵測的差異（r = 0.02 至 0.11），複合中位數也相同，因此引導所增添的東西並未顯現在學習者的評分中。

- **模擬學習者：** 學生行為模型讓[[research-methods-aied|研究者]]與設計者能在實際上線前測試[[intelligent-tutoring|教學系統]]與[[curriculum-design|課程]]，為[[student-modeling|學生建模]]與[[knowledge-tracing|知識追蹤]]提供基礎。
- **信任與保真度：** 模擬的價值取決於它多忠實地建模真實情境——也取決於學習者對其極限的覺察，這連結到[[trust-calibration|信任校準]]。
- 學生模擬器在真正要緊之處未能通過保真度考驗：即使是最好的微調模型，也漏掉真實學生會犯的錯誤，而[[prompt-engineering|提示]]的表現最差，因此模擬器必須先被測量，才能被信任（[[simulated-students-tutoring-dialogues-2026|Scarlatos 等人（2026）]]）。

- **像人與否是互動的屬性，而不是模型的屬性。** 一旦兩個後端都被渲染在同一個化身之後，以文字為基礎的「更像人」優勢就消失了：參與者稱商業模型自然（54% 對 22%），但溝通表現完全相同；語音、延遲與輪流發言重塑了同一段對話品質被感知的方式（[[sophie-clinical-communication-ai-assessment-2026|Hasan 等人（2026）]]）。
- **[[generative-ai|生成式 AI]] 在模擬式學習中的應用。** [[genai-scenario-based-healthcare-education-2026|Neto 與同事（2026）]] [[meta-analysis-systematic-review|系統性回顧]] 醫療教育中情境式、案例式、問題式與模擬式學習裡的生成式 AI，發現高階認知技能有正向結果，其他面向則結果不一致，而混合的[[human-ai-collaboration|人機協作]]勝過全自動取徑。[[conversational-agents-business-simulation-gaming-2026|Wenzel、Geiger 與 Liening（2026）]] 為商業模擬[[game-based-learning|遊戲]]開發 AI 對話代理以提供適性支持，處理模擬式學習中[[formative-assessment|形成性]]回饋有限與缺乏結構化反思的常見缺口。
- **「真實性落差」界定了 AI 模擬能取代什麼。** 在[[medical-education|臨床]]模擬中，[[jiang-ai-powered-simulation-nursing-education-2026|Jiang 等人（2026）]] 對 AI 驅動護理模擬所做的[[mixed-methods-research|混合方法]]系統性回顧（19 項研究，N=1,253）發現，AI 對認知知識與情意成果有效，對複雜心理動作技能則不一致。他們命名了一個**真實性落差**：學習者感知到在情感共鳴、非語文線索辨識，以及觸覺／身體檢查等向度上的不足。這個落差解釋了*為什麼* AI 模擬最適合高度結構化的目標（基礎溝通、病史詢問），且應置於**階梯式模擬連續體**中，把進階心理動作與情感複雜的情境交給人類標準化病人與臨床實習。技術不穩定（例如語音辨識延遲）也可能增添無關的[[cognitive-load-theory|認知負荷]]與[[anxiety-and-stress|焦慮]]，因此保真度與穩定性本身就是設計槓桿。這與 [[genai-scenario-based-healthcare-education-2026|Neto 等人]] 發現混合人—AI 取徑勝過全自動取徑的結果相互呼應。
- **教師與 AI 共同設計的模擬。** 能同時支持概念學習與能力發展的互動式模擬，在動手實作領域中很稀少，而生成式 AI 的產出往往缺乏教學效度。在[[stem-education|無人機 STEM 教育]]中，嵌入其餘條件相同的動手課程的教師—AI 共同設計模擬，以準實驗的前測—後測設計在 30 位[[secondary-education|中等學校]]學生身上評估，檢視模擬支持的教學是否帶來更優的[[learning-gains|學習成果]]（[[simulation-assisted-drone-learning-stem-2026|Yeung 等人，2026]]）。另外，[[agentic-ai|多代理]]教學[[benchmark|基準測試]]如 ASTRA，使用模擬的社會智慧代理來研究[[cs-education|入門程式設計]]中參與均衡的[[collaborative-learning|協作]]（[[astra-multi-agent-tutoring-benchmark-2026|Oyelere（2026）]]）。

- **模擬中的[[agency|學習者控制]]是被行使的，而不是被授予的。** 一項在群集模擬中進行的 2 × 2 實驗（[[learner-agency-ai-simulation-2026|Su、Nair 與 Nagashima，2026]]）讓部分學生取得參數滑桿、部分學生取得可選的對話代理，部分兩者都有；每個條件都進步了，但在控制[[prior-knowledge|先備知識]]後，兩項可供性都未產生可靠差異（p = .849 與 p = .108）。真正預測[[learning-gains|增益]]的，是學習者在哪裡、操弄參數多久：在概念最複雜的那一課持續使用滑桿，與增益正向相關，而在較容易的那一課出現同樣行為則為負向。對模擬設計者的意涵是：提供控制項並不是介入本身——幫助學習者決定要改變什麼，並記下什麼改變了，才是。
- **能動性是被設計的一層，而不是技術的屬性。** [[theelen-classroom-simulations-four-layer-framework-2026|Theelen 等人（2026）]] 依所代表的實務、模擬的情境、能動性與適性如何分配，以及學習如何被編排來分類模擬，而不是依沉浸程度分類。
- **數位孿生是一套要付硬體帳單的模擬，而帳單決定了誰能參與。** 一項涵蓋 11 項[[engineering-education|工程]]與 STEM [[higher-ed|高等教育]]數位孿生研究的[[meta-analysis-systematic-review|系統性回顧]]發現，每一項實作都交付了具即時同步功能的可用原型，卻只有三項報告了統計顯著的[[learning-gains|學習增益]]。實體機台在五項研究中把同時參與人數上限壓在 1 至 3 人，而社會互動減少是六項研究中最常被提及的教學挑戰（[[caee-digital-twins-stem-education-systematic-review-2026|Pelayo-González 等人（2026）]]）。
- **代理式模擬能把一套[[metacognition|後設認知]]理論建模為可檢驗的系統。** 一個結合五層 AMERT 模型與 NetLogo 模擬的代理式、受數位孿生啟發的框架，讓研究者改變學習者原型與任務條件，觀察後設認知軌跡，不過作者強調其產出是假設生成，而非關於真實學習者的證據（[[agent-based-digital-twin-metacognition-2026|Guo，2026]]）。模擬成了原本難以觀察的理論之虛擬實驗室。
- **推論增益是在腳本化案例內部測得的。** 一項涵蓋三十項 AI 臨床模擬研究的範疇回顧（[[undergraduate-education|大學部]][[medical-education|醫學教育]]）發現，其中二十三項（76.7%）建立在文字型虛擬病人或聊天機器人上，而案例大多是界線明確的，資料元素經過預先揀選、變異有限（[[hernandez-ai-clinical-simulation-scoping-2026|Hernández Rincón 等人，2026]]）。因此，所報告的臨床推理增益描述的是在精選情境內的表現，而不是處理界定不清情境的能力。該回顧更持久的貢獻是過程證據：時間戳記的日誌與逐字稿揭露了窄淺的資料蒐集、未修訂的假設與過度自信，這些都藏在薄弱的診斷表現之後，而[[summative-assessment|書面考試]]看不見。

- **課程才是決定模擬價值的單位。** 課程橋接模型主張，模擬的報酬取決於經驗如何在整個學程中被排序——情境重用、推理需求的變化、證據餵養進展——而不是取決於平台保真度（[[herrera-alcaino-simulation-curricular-coherence-2026|Herrera Alcaíno，2026]]）。
- **模擬當事人的應用已超出證據基礎。** 一項涵蓋 14 份來源、關於生成式 AI 在諮商師教育中應用的範疇回顧發現，AI 模擬當事人是主導應用，卻沒有任何研究測量受訓者的能力、使用對照條件，或測試危機與風險評估情境（[[van-patten-freeman-rath-ai-counselor-education-scoping-2026|Van Patten-Freeman 等人，2026]]）。

### 連結

模擬連結到[[active-learning|主動學習]]、[[adaptive-learning|適性學習]]與[[pedagogical-agent|教學代理]]。它是體驗式與[[constructivist|建構主義]]學習的機制，並因 AI 生成適性、逼真練習環境的能力而被放大。

模擬式學習如今包含合成病人、學生與角色扮演夥伴，而[[ai-avatars-and-synthetic-instructors|AI 化身與合成教師]]主張，它們的同意、揭露與人物保真度問題，與設備或情境保真度的問題並不相同。

## 模擬一詞不再適用的地方

在這份文獻中，有三種東西被稱為模擬，而它們教的是不同的技能。**虛擬實驗室**模擬的是儀器，因此每個讀值都是算出來的、每個故障都是設計好的；它是實驗的模型。**遠端實驗室**什麼都沒有模擬，因為設備與測量都是真實的，只缺了那間教室。**數位孿生**則在實體系統旁維持一個即時的運算對應體，讓學生能比較模型預測了什麼、機台實際做了什麼。

這項區別關係到一項研究能主張什麼。把虛擬實驗室稱為「模擬」、把遠端實驗室稱為「動手實作」的比較，等於同時測試兩件不同的事，而已發表的研究經常這麼做。[[virtual-labs|虛擬與遠端實驗室]]涵蓋各種安排及其證據；模擬涵蓋的是取代世界的模型。

**擬真度分為內容與歷程，而歷程正是代理通常失手的地方。** 一個為物理治療學生打造的文字型病人代理擁有可信的病史、症狀與情緒，卻始終合作且可預測（[[falling-carrington-ai-mirror-physiotherapy-2026|Falling 與 Carrington（2026）]]）。學生學會提出更清楚、更明確、更線性的問題，因為那是系統會回答的，於是對話坍縮成資訊蒐集。難度落在互動上，而不是病人身上：同一個代理被某些學生說難溝通，被另一些學生說很吸引人。他們另一個以毛利健康模式為基礎的代理則暴露了更進一步的缺口：學生與資深臨床醫師都問出了關於工作、家族（whānau）與居住的脈絡，卻把它擺在生物醫學圖像旁邊，沒有讓它重塑下一個問題。

## 無法委派的東西

關於模擬對話的大多數研究，問的是代理多忠實地扮演它的角色。[[alvarez-rubio-pedagogy-first-conversational-ai-simulation-2026|Álvarez-Rubio（2026）]] 問的是更前置的問題：在簡報、情境與回饋三段式的模擬循環中，[[teacher-role|教師]]究竟有什麼是完全不能交出去的。該論文區分四種委派操作：執行、傳達、促進，以及承擔一項承諾。執行與傳達讓教師能在事後修正失敗；促進則交出了關於活動結構的判斷。第四種失敗的方式不同，因為承諾的本質條件是可答責性——一種與可能要求理由者之間的關係。代理可以執行回饋的功能；它不能成為必須為此答覆的那一方。依此論述，一個把回饋做得和人類一樣好的聊天機器人，永遠不會因此變得可答責，因此更強的回饋證據也無法移動這條界線。

這套框架是以檢驗而非型錄的形式流通。三個問題決定任何功能：什麼會轉移到代理身上、教師能否修正失敗，以及誰能被要求為代理的話語背書。第三個問題沒有答案的功能，就不是候選項。套用到準備工作上，這項檢驗得出六項判定——診斷與後勤可委派，明列的目標部分可委派，而虛構契約、[[pedagogical-safety|心理安全]]與[[assessment|評量]]條款則被拒絕。在回饋環節，論文提出代理可能採取的三種立場：專家、角色與產婆式（Maieutic），並報告產婆式的失敗模式：一個被設計成從不回答、以教學為目的的代理，讓學生感到挫折。這是設計框架，不是成果研究。作者聲明並未為研究蒐集任何資料，所報告的部署是一項前導，經由教師自身的觀察來解讀。

模擬病人是否達成它們原本被打造來達成的情意成果，是另一個問題。[[ismail-affective-domain-ai-healthcare-review-2026|一篇關於 AI 支持醫療教育中情意領域的回顧]]發現文獻量少，成果多為[[self-report-measures|自陳]]的信心，少有研究測量被觀察的溝通。

一篇關於模擬式藥學教育的敘事性回顧，把生成式 AI 定位為既有模擬之上的放大層，而非一種新的模態（[[john-currie-pharmacy-simulation-ai-2027|John 與 Currie]]）。預測式、生成式與代理式工具在這一層之內承載不同的風險。這篇回顧的證據，恰在其架構最繁複之處最為單薄：從模擬[[transfer-of-learning|轉移]]到職場表現，是設計的前提，而非已證成的成果。

## 實務意涵

- 講師可以把 AI 模擬放在證據最強之處，例如病史詢問與基礎溝通等結構化目標，並把複雜的心理動作與情緒負荷高的情境保留給人類標準化病人與臨床實習。
- 課程設計者可以依模擬在序列化課程中的位置來判斷它，而不是依平台擬真度，決定哪些情境會重複，以及一次經驗的證據如何餵養下一次。
- 教師發展者可以在讓職前教師用它練習前，先測量模擬學生對真實學生所犯錯誤的對應程度，因為即使是調校過的模擬器也會漏掉那些錯誤。
- 評量設計者可以把評量條件與回饋匯報的可回答性留在教師手上，而不是交給代理，不論代理的匯報品質如何。
- 教學設計者可以把參數控制與「該改什麼」的指引及「改了什麼」的紀錄配對，因為單有控制權並不會產生增益。
- 研究者可以說明一項模擬研究測量的是情境內表現還是遷移到實務，並避免把腳本化案例的增益呈現為對界定不清問題的準備。

## 常見誤解

- **「模擬比較便宜，所以是次等的。」** 自主的[[llm|LLM]] 模擬機師**取代了在航空管制模擬中擔任角色扮演者的專家，移除了訓練量能的瓶頸**——限制在於人力，不在於保真度。在人類角色扮演者稀缺之處，LLM 模擬不是替代品，而是唯一可得的選項。
- **「模擬器應該表現得像平均案例。」** [[residencyrl-clinical-rl-training-2026|ResidencyRL（Liévin 等人，2026）]] 把一個策略代理與**刻意以對抗方式行動的 LLM 病人模擬器**配對。一個被設計成配合的模擬器，會讓學習者的練習比臨床現場容易，而那正是訓練需求的反面。
- **「腳本化情境能教會不確定性下的決策。」** SupplyNet 的情境化多代理系統生成的是**由學習者決定湧現的動態，而非腳本化的**序列。腳本化情境排練的是一條已知路徑；湧現式情境排練的才是決策。
