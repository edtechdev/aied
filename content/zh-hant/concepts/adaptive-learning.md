---
title: 適性學習
created: "2026-12-09T04:58:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/adaptive-learning"
source_updated: "2026-12-15T17:05:00-05:00"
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
pedagogy: [scaffolding]
technology: [cognitive-diagnosis, intelligent-tutoring, knowledge-tracing, learning-analytics, llm, personalized-learning, student-modeling]
confidence: high
connected_concepts: [online-teaching-and-learning, knowledge-tracing, personalized-learning, intelligent-tutoring, student-modeling, scaffolding, cognitive-diagnosis, llm, learning-analytics, higher-ed, k-12, formative-assessment, behaviorism, ai-technologies, recommender-systems-and-learning-paths]
connected_articles: [adapt-adaptive-lesson-plan-transformer, adaptive-ai-scaffold-collaborative-problem-solving-2026, adaptive-pretesting-retention, adaptive-scaffolding-cognitive-engagement-its, ai-enhanced-pbl-chatgpt-scaffolding-2026, ai-powered-personalized-learning-elementary-fractions-2026, ai-student-engagement-online-learning-review-2025, alsheikh-mapping-ai-integration-higher-education-2026, an-goel-self-directed-modeling-2026, ayasrah-adaptive-assessment-conceptual-mastery-2026, bayesian-cognitive-diagnosis-personalized-learning-paths, bin-bakheet-adaptive-ai-stem-deep-learning-2026, burneo-can-edtech-close-learning-gaps-2026, chudziak-ai-math-tutoring-platform, chung-personalized-ai-tutors-llm-reinforcement-learning-2026, colearn-agentic-tutor-co-learning-loop-2026, configuration-aware-diagnostic-adaptive-scaffolding-2026, context-based-ai-secondary-chemistry-2026, deceptive-overgeneralization-adaptive-learning-2026, graph-its-adaptive-algorithms-2026, khalifeh-redefining-personalized-learning-ai-2026, making-ai-tutoring-productive-mastery-math-2026, mars-momentum-aware-adaptive-rating-assessment-2026, mejeh-fromm-srl-adaptive-learning-feedback-2026, riedmann-reinforcement-learning-education-review-2026, simon-student-engagement-adaptive-learning-2026, stanford-evidence-base-ai-k12-2026, turano-ai-tutoring-not-a-monolith-2026, virtual-tutoring-computer-assisted-learning-takeup-2026, zerkouk-comprehensive-review-its-2025, zhao-deeptutor-agentic-personalized-tutoring-2026, ma-ai-cal-rct-rural-china-2026, ding-adaptive-learning-engagement-career-2026, ulloa-zamora-pi-imi-adaptive-assessment-2026, andrini-why-adaptive-learning-outperforms-game-2026, banat-proposed-vision-developing-adaptive-learning-2026, yermaganbetova-evaluating-impact-integrated-learning-platform-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **適性學習** —— 由 AI 驅動的教育系統，依個別學習者的特質與表現調整內容、步調與[[pedagogy|教學策略]]。適性學習是許多[[ai-education|教育中的 AI]][[research-methods-aied|研究]]的運作目標：用[[student-modeling|學生模型]]讓教學變得個人化。

## 值得思考的問題

- 「適性」（adaptive）、「個人化」（personalized）、「個別化」（individualized）與「客製化」（customized）學習常被當成同義詞互換使用，但研究顯示它們並不是同一件事。你認為每個詞各是什麼意思，而這些假設又可能在哪裡出錯？
- 適性系統會根據「你懂什麼」的模型來調整內容與難度。如果那個模型建立在淺薄或不可靠的學習訊號上，可能出什麼問題？
- 一項關鍵發現是：從答對與否推論精熟的系統，可能在學習者還沒學會何時該收手之前就停止練習。你能不能想到某種技能，是你反覆答對、卻在真實情境中仍然準備不足的？
- 過度適性可能移除學生深度學習所需的生產性掙扎。如果 AI 在你一卡關的當下就把事情變簡單，學習者究竟失去了什麼？
- 後設分析顯示，驅動[[learning-gains|學習增益]]的是適性調整的機制，而不是特定世代的工具。如果「怎麼做」比「用哪個工具」更重要，那麼在挑選適性軟體時，你該看什麼？
- 以 LLM 為基礎的家教系統如今能調整語言與解釋風格，而不只是難度。把某件事的解說方式個人化，什麼時候有助於學習，什麼時候又可能悄悄侵蝕學習者自身的能動性？

## 引言

## 核心機制

- **量測—建模—調整循環：** [[knowledge-tracing|知識追蹤]]估計學生懂什麼，[[student-modeling|學生建模]]表徵學習者，系統再據此調整難度、內容與[[feedback|回饋]]。
- **規模化的個人化：** [[personalized-learning|個人化學習]]系統用適性演算法，為每位學生提供獨特的學習路徑。[[deeptutor]]與[[ai-powered-personalized-learning-elementary-fractions-2026|小學分數家教]]展示了適性個人化的實務樣貌。
- **內容排序：** [[adaptive-pretesting-retention|適性前測]]與[[adapt-adaptive-lesson-plan-transformer|教案轉換器]]最佳化內容呈現的順序與類型。
- **ITS 整合：** [[intelligent-tutoring|智慧教學系統]]是典型的適性[[edtech-platform|學習平台]]，把診斷與調整結合在一起。
- **由 AutoML 驅動的側寫與診斷：** 傳統教育模型難以處理多來源、異質的學習行為資料，這限制了學習者側寫與診斷模型的發展。一套由自動化[[machine-learning|機器學習]]驅動的個人化神經認知架構搜尋框架，把[[multimodal|多模態]]教育資料與異質方法整合起來，產生針對異質學習者樣貌量身打造的診斷模型，並支持對學習歷程進行動態、而非靜態的分析。

- **覆蓋率是設計上的限制條件，不是副作用。** [[ayasrah-adaptive-assessment-conceptual-mastery-2026|一份以模擬進行設計檢核的叢集隨機分配研究方案]]發現，受先備條件閘控的適性排序只在 8 個概念中涵蓋 6.3 個，固定順序則為 8.0；因此該研究把[[curriculum-design|課程]]覆蓋率設為明確的下限，而不是讓先備閘控來決定。

## 成效證據

證據並不一致：當適性調整建立在可靠的[[student-modeling|學生模型]]上時，適性系統能改善成果；但校準不良的調整可能傷害學習。[[personalized-learning|個人化學習研究]]區分了有效的適性調整與表面的客製化。[[khalifeh-redefining-personalized-learning-ai-2026|系統性回顧]]發現，「適性」、「個人化」、「個別化」與「客製化」學習的使用並不一致——因此效果量高度取決於適性如何被操作化定義，學界也呼籲建立統一的框架。

對「狀態感知適性」的回顧也應以同樣方式閱讀。在[[engineering-education|工程教育]]中，17 個直接結合生成式 AI 與數位孿生的系統裡有 11 個達到狀態感知的耦合，但可行性與知覺類成果，遠多於關於成就、保留或[[transfer-of-learning|遷移]]的證據（[[xu-simulation-adaptive-tutoring-digital-twins-2026|Xu 等人（2026）]]）。

一份 PRISMA 2020 回顧把 959 筆紀錄篩選到 22 項高等教育介入研究，其中適性路徑與[[recommender-systems-and-learning-paths|推薦系統]]名列主要的 AI 應用，但多數研究只是改善了既有實務，而不是轉變它（[[alsheikh-mapping-ai-integration-higher-education-2026|AlSheikh 等人（2026）]]）。

**驅動適性調整的是教學基礎，而不是技術能力。** 一份橫跨 15 年、涵蓋 127 項智慧教學研究的回顧發現，多數系統是圍繞技術能做到什麼來建構，而不是依循某項明確陳述的教學原則；該回顧並指出 ITS 的平均增益約為 20%，而人類家教可達 98%（[[zerkouk-comprehensive-review-its-2025|Zerkouk 等人（2025）]]）。

在一項為期兩年的學區隨機對照試驗中，真正的限制條件是採用率，而不是適性調整的機制：單憑設計調整，把註冊流程縮減為一個步驟，就讓首次使用率從約 45% 提高到 83%；而隨著採用率上升，意向治療（intent-to-treat）的增益也隨之增加（[[virtual-tutoring-computer-assisted-learning-takeup-2026|Oreopoulos 等人（2026）]]）。

- **在把功勞歸給適性之前，先對齊對照條件。** 在一項涵蓋中國 105 所鄉村小學、8,647 名學生的登記[[rct|隨機對照試驗]]中，一套 AI 驅動的適性電腦輔助學習（CAL）方案，與在內容、硬體、課表、遊戲化與回饋上都相同的非適性版本相互對照。單就適性調整而言，相對於常規 CAL 的結果為 -0.037 SD，其信賴區間排除了有意義的正向效果（[[ma-ai-cal-rct-rural-china-2026|Ma 等人，2026]]）。

一份依 PRISMA 指引、涵蓋 44 項研究的回顧發現，投入文獻偏向[[student-engagement|行為投入]]，在能動性投入上最為單薄，並報告了新奇效應——在針對 ALEKS 與 W-Pal 的[[longitudinal-research|縱貫研究]]中，一旦工具的新奇感消退，投入便隨時間下降（[[simon-student-engagement-adaptive-learning-2026|Simon、Zeng & Fryer（2026）]]）。

- **投入量追蹤了增益，但這個設計無法說明箭頭指向哪一邊。** Ding（2026）對 312 名[[secondary-education|高中]]學生進行了一項為期八週的單組前後測研究，學生每週三次、每次 30 分鐘，在監督下使用一個 AI 適性素養平台。素養從 68.4 升至 76.9，[[self-efficacy|學業自我效能]]從 4.43 升至 5.15，職業選擇信心從 3.38 升至 3.76。平台記錄的投入與素養增益相關，β = 0.53；在納入共變項後，與自我效能為 0.37、與職業信心為 0.43，但由於沒有對照組、平行版本也未做等值化，這些只是關聯而非效果（[[ding-adaptive-learning-engagement-career-2026|Ding，2026]]）。這個複合指標計算的是活躍時間與完成的任務數，而不是學生有多專注地學習；論文延伸之處在於把[[motivation|動機]]與職業構念視為適性練習的結果，而不只是學業成就。

## AI 時代：以 LLM 為基礎的適性調整及其風險

[[generative-ai|生成式 AI]]擴大了適性系統的能力範圍——對話式[[agentic-ai|代理式]]家教、以[[rag|RAG]] 為基礎的內容，以及由[[llm|LLM]] 驅動的[[intelligent-tutoring|教學]]，不只調整題目難度，也調整語言與解釋風格（例如 [[learnmate2-llm-adaptive-learning|LearnMate-2]]、[[deeptutor]]、[[chudziak-ai-math-tutoring-platform|多代理適性家教]]）。然而，以 LLM 為基礎的適性也帶來新的風險：少了可靠的[[student-modeling|學生模型]]，適性可能建立在淺薄的訊號上；過度適性會削減學生所需的生產性掙扎（見[[desirable-difficulties|合意困難]]、[[cognitive-offloading|認知卸載]]）；而如何在個人化與保住學習者的[[agency|能動性]]之間取得平衡，仍是未定的設計問題（見[[agentic-ai|代理式 AI]]）。還有一種由學習者主動要求的適性變體，完全不需要任何[[student-modeling|學生模型]]。在 Sidorkin（2026）的研究所課程裡，閱讀材料只在學生提出追問、要求重新框定、深化、簡化或在地化時才調整；而以理解為導向的請求，穩定地產生更密集的[[scaffolding|鷹架]]（定義性標記是基線文本的 3.4 到 8.7 倍）。要求每份閱讀至少三個追問，把材料變成了一場互動。但這也把適性的負擔轉移到學習者身上：在這裡，唯有學生知道該要求什麼，適性才會發生。

另一個互補的顧慮是協調。[[gutierrez-aid-cif-agent-mediated-curriculum-2026|Gutiérrez（2026）]]主張，當代理在一門多班授課的課程中於使用當下組合內容時，個人化必須封閉在課程可允許的路徑集合之內，而生成的內容必須通過事實、邏輯、規範與格式的容差。這把生成式媒介的可靠性重新界定為課程的屬性，而不是模型的屬性。

## 與個人化學習及智慧教學的關係

適性學習常與[[personalized-learning|個人化學習]]混為一談，但兩者不同。**適性學習**是*機制*——根據學習者模型即時調整內容、步調與難度。**個人化學習**是*更大的目標*——為個人量身打造整體的學習經驗，而即時適性只是其中一種實作方式。適性系統是通往個人化的典型*手段*。[[intelligent-tutoring|智慧教學]]則是經典的*平台*：ITS 把診斷（學生建模、知識追蹤）與調整結合起來，而以 LLM 為基礎的家教則以對話方式進行調整。適性學習與[[personalized-learning|個人化學習]]同屬[[student-modeling|學習者建模與適性教學]]家族的應用端成員——消費由[[student-modeling|學生建模]]、[[knowledge-tracing|知識追蹤]]與[[cognitive-diagnosis|認知診斷]]所產生的學習者表徵。

## 研究證據

- **關於適性與 AI 工具的[[meta-analysis-systematic-review|後設分析]]證據。** [[burneo-can-edtech-close-learning-gaps-2026|世界銀行的一份後設分析]]把 14 項[[rct|隨機對照試驗]]中的適性電腦輔助學習、智慧教學與生成式 AI 放在同一量尺上合併，估計平均學習增益約為 0.125 sd，且兩個技術世代之間沒有顯著差異——這顯示驅動增益的是適性調整的機制，而不是特定世代的工具。
- **可解釋的評分，加上時間預算式的路由。** [[mars-momentum-aware-adaptive-rating-assessment-2026|Sahu 等人（2026）]]保留少數幾個明確的學習者純量——評分敏感度、作答品質與動能——並在時間預算下安排題目，使評分更新的波動相對於固定 Elo 約減半，但在預測上落後於神經知識追蹤（AUC 0.7532 對 GKT 的 0.8658）。
- **在動態領域中比較適性演算法。** [[graph-its-adaptive-algorithms-2026|圖形化 ITS 研究]]在[[knowledge-graph|圖形化知識]]表徵框架中，針對動態課程比較多種適性學習演算法（包括貝氏知識傳播與直覺模糊邏輯）。

- **把 RL 當成適性機制，並以實證描繪其樣貌。** [[riedmann-reinforcement-learning-education-review-2026|Riedmann、Schaper & Lugrin（2025）]]綜合 89 項教育中的 RL 研究，發現適性可分成與內容相關（教學排序／內容排程，n = 53）與與引導相關（提示、[[feedback|回饋]]、活動選擇，n = 36）兩類機制——而 RL 在引導相關的適性上，比在內容排程上更常達到統計上顯著優於基線。他們建議適性學習採用無模型 RL，並提醒在回顧的研究中，古典 RL 的表現優於深度 RL。

- **以答對為基礎的適性可能太早停止練習。** [[deceptive-overgeneralization-adaptive-learning-2026|An、McLaren 與 Stamper（2026）]]發現，從答對與否推論精熟的適性系統，有在學習者遇到「該收手」的情境之前就終止練習的風險——使欺瞞性過度類化無法被偵測。他們建議在精熟停止規則觸發之前，加入「不要行動」的偵測任務，讓適性檢驗的是條件式理解（知道何時該保留行動），而不只是答對。

- **精熟連勝不等於持久的學習。** 在一項 6,000 名學生的國中現場實驗中，一套 AI 支援的「連續答對三次」精熟規則，把平台定義的達成度提高了約 28.7 個百分點，卻沒有改善一週後的延宕測驗；因此精熟指標需要以延宕學習來驗證，而不能取而代之（[[making-ai-tutoring-productive-mastery-math-2026|Oreopoulos 等人（2026）]]）。
- **由後測計算出來的指數，測的就是後測。** Ulloa-Zamora 等人（2026）提出 Pi–IMI，一套用於評估 AI 支持之適性環境的六項標準[[rubrics|評分規準]]，並把其算術應用於哥倫比亞一個線上碩士課程的 185 筆紀錄。複合 IMI 與它所依據的後測相關為 0.9197 與 0.9504，而在 44 種權重配置下，適性組的均值只在 0.307948 與 0.315847 之間變動。作者明確指出，這次應用沒有檢驗任何東西：兩個條件使用了不同且未做等值化的題庫，基線差距約為 44 分，而專家審查涵蓋的是學生從未作答的 24 條知覺陳述（[[ulloa-zamora-pi-imi-adaptive-assessment-2026|Ulloa-Zamora 等人，2026]]）。這篇論文的貢獻在於一份權重明確、可複現的規格，外加一次示範：由學習量數建構的複合指標不能充當獨立的[[assessment-validity|效度]]證據。
- **要調整的是認知投入的*型態*，而不只是難度。** [[adaptive-scaffolding-cognitive-engagement-its|Tithi 等人（2026）]]發現，BKT 與深度 RL 策略分別指派引導式（主動）或含錯（建構式）[[worked-examples|範例]]，兩者都優於隨機指派（在 113 名學生的邏輯家教中，後測 72.3 與 72.5 對 65.7），其中 BKT 對低[[prior-knowledge|先備知識]]學生最有效，DRL 則對高先備知識學生最有效。

- **更多回饋不等於更好的回饋。** 在一門為期八週、有 194 名學生的適性隨機過程課程中，指導式、資訊式與轉化式回饋被採用的情況各不相同，而轉化式回饋與認知超載相關，而非與更好的調節相關——適性必須配合學習者所處的階段與需求，而不是把回饋密度最大化（[[mejeh-fromm-srl-adaptive-learning-feedback-2026|Mejeh & Fromm（2026）]]）。

- **側寫不是特質。** 策略分數的變異主要來自情境而不是學生，234 名小學學習者的平均組內相關係數為 0.14，而 74.6% 的高協調需求失敗，在沒有介入的情況下直接又落入另一次失敗（[[configuration-aware-diagnostic-adaptive-scaffolding-2026|Geoffre、Yuan 與 Geoffre（2026）]]）。建立在穩定學習者類型之上的適性會丟掉大部分訊號；讀出學習者當下所處的狀態則不會。
- **把投入樣貌當成適性目標。** [[an-goel-self-directed-modeling-2026|An、Hammock & Goel（2025）]]追蹤 315 名線上學習者在 VERA 中建構的 822 個模型，把他們的投入分成觀察、建構與探索三種樣貌，發現學習者傾向從以建構為主的行為，進展到更完整、由假設驅動的探索，而觀察則在各階段持續存在。他們主張適性與個人化設計應辨識這些樣貌，並把回饋對準它們（例如推薦相似的模型，或支持更深的概念理解），以推動停留在表層的觀察者走向更具整合性、涵蓋完整循環的建模。
- **只被讀取、卻沒被寫入的記憶不是適性。** CoLearn 的凍結記憶對照組在仍然讀取學習者側寫的情況下提供固定題目，結果針對真正弱項的題目占比從 0.72 降到 0.57，最終精熟誤差也高於適性條件（[[colearn-agentic-tutor-co-learning-loop-2026|He 等人（2026）]]）。

- **增益來自排序，而不是更聰明的家教。** [[chung-personalized-ai-tutors-llm-reinforcement-learning-2026|Chung 等人（2026）]]以 LLM 引導的[[reinforcement-learning|強化學習]]訓練一套個人化家教，並在橫跨十所台北[[k-12|高中]]、為期五個月的 Python 課程中部署，把 770 名學生隨機分派到適性序列與固定的由易到難序列。適性排序把實體、無協助的[[summative-assessment|期末考]]成績提高了 0.156 SD（加入控制變項後為 0.150 SD）——而中介分析幾乎把效果全部歸因於投入（透過任務時間 0.185 SD、透過嘗試次數 0.149 SD），而不是教材變簡單或變難；且初學者與後段學校的增益最大。真正的適性槓桿是練習的順序，而不是對話的品質。

- **把精熟判斷保持為規則式，並把機器學習限制在監控。** 一套為 30 名六年級生設計、為期八週的適性 STEM 課程，以規則式精熟治理路徑，同時讓機器學習追蹤表現，使適性保持可稽核；但由於沒有前測、每個條件只有一間教室，其增益只是可供在地驗證的試辦範本（[[bin-bakheet-adaptive-ai-stem-deep-learning-2026|Bin Bakheet 等人，2026]]）。

- **要調整的是瓶頸屬性，而不是偏低的平均。** 知識狀態的轉移建模把[[critical-thinking|分析性思考]]列為最難習得、也最容易流失的屬性——最低的前向轉移機率 0.31、最高的後向轉移機率 0.22-0.23——使得針對被標記屬性的重新練習，比整體精熟成為更銳利的適性目標（[[bayesian-cognitive-diagnosis-personalized-learning-paths|Feng & Huang，2026]]）。
- **從歷程序列而非彙總分數進行適性。** [[adaptive-ai-scaffold-collaborative-problem-solving-2026|Wong、Bulathwela & Cukurova（2026）]]透過挖掘 65 名學生在三人小組中對話輪次的*順序*來推導鷹架規則，把適性學習從彙總的行為或表現量數，推向個別的歷程序列；最大程度的鷹架提高了專注行為，卻也提高了腳本化，且該設計尚未經過測試。
- **辨識跑在落實之前。** 在 90 位[[teacher-role|教育工作者]]中，有 74 位（82.2%）能指出需要適性的學習者，卻只有 50 位（55.6%）落實了任何適性措施；真正的障礙是關於學習者的資訊，而不是技術——只有 12% 提到技術（[[hilali-adaptive-learning-challenges-2026|Hilali 與 Chergui（2026）]]）。
- **控制權是處置的一部分。** 由誰控制適性，和調整什麼一樣重要：在 83 項研究中，系統控制在知識上產生 g = 1.05（95% CI [.65, 1.45]），教師控制為 g = .86 [.46, 1.26]，而學習者控制僅達 g = .31 [−.44, 1.05]（[[gao-adaptive-support-collaborative-learning-meta-2026|Gao 等人，2026]]）。

- **閉環記憶把家教與練習耦合起來。** [[zhao-deeptutor-agentic-personalized-tutoring-2026|DeepTutor]]儲存學生如何犯錯的三層軌跡森林，讓家教過程中暴露的弱項形塑下一個生成的題目，在個人化指標上提升 10.8%，在一般代理式推理上提升 29.4%。

## 對實務的意涵

**給講師與設計者**

- 精熟的定義應取決於你真正需要的條件，而不是平台看得見的東西。那 28.7 個百分點的達成度增益卻沒有帶來遷移改善，正是要預先設計避免的失敗模式：如果判準是連續答對三次，你得到的就會是連續答對三次。
- 對於任何你希望被保留的內容，讓練習越過答對訊號繼續下去。使用[[desirable-difficulties|間隔與交錯]]複習，而不是信任適性系統來決定學習者何時算完成。
- 在調整演算法之前，先移除註冊流程的摩擦。把一個步驟砍掉就讓採用率從 45% 變成 83%，效果勝過這份文獻中多數的教學改良。
- 為投入衰減做準備。縱貫研究記錄了下降；一個依賴持續自願使用的設計，需要有繼續被使用的理由。
- 檢查系統宣稱是對哪個構念進行適性。行為投入是被研究最多、對學習資訊量最少的；能動性投入在證據基礎中最單薄。

**給開發者**

- 在你引用任何效果量的同時，報告「適性」的操作型定義，因為文獻中的定義彼此分歧，合併後的數字也繼承了那份模糊。
- 在自己的驗證中，把精熟判準與學習成果區分開來。如果你的驗證量數就是驅動適性的同一個訊號，它就不是獨立的證據。

## 常見誤解

- **「適性就等於個人化，就等於個別化。」** [[khalifeh-redefining-personalized-learning-ai-2026|系統性回顧]]發現這四個詞**在文獻中的使用並不一致**，這意味著所報告的效果量高度取決於適性如何被操作化定義，而不是取決於適性本身。把使用不同詞彙的研究合併在一起的後設分析，是在合併不同的處置，其平均值並不描述其中任何一種。
- **「在系統中達到精熟，就是學會了。」** 在一項**6,000 名學生的國中現場實驗**中，一套 AI 支援的「連續答對三次」精熟規則，把**平台定義的達成度提高約 28.7 個百分點，卻沒有改善**遷移量數。這條規則最佳化的是平台自己的判準。這是目前最清楚的示範：精熟訊號是學習的模型，而不是學習本身。
- **「以答對為基礎的適性知道何時該停。」** [[deceptive-overgeneralization-adaptive-learning-2026|An、McLaren 與 Stamper（2026）]]發現，從答對與否推論精熟的系統有**太早終止練習**的風險——系統把一段連續答對讀成理解，於是撤走了學習者仍需要的練習。在成功時就停止的適性，可能正好減去那些產生保留的嘗試。
- **「瓶頸在於適性做得多好。」** 在一項**為期兩年的學區隨機對照試驗**中，真正的限制條件是**採用率**：單憑設計調整，把註冊流程縮減為一個步驟，就讓首次使用率從約 **45% 提高到 83%**，意向治療的增益也隨之增加。再聰明的適性，也服務不到那些從未接觸到它的人。
- **「投入一旦建立就會持續。」** 一份依 PRISMA 指引、涵蓋 **44 項研究**的回顧發現，投入文獻偏向行為投入、在能動性投入上最單薄，並報告了**新奇效應**——在針對 ALEX 與類似系統的縱貫研究中，投入隨時間下降。早期的投入並不是設計的穩定屬性。
