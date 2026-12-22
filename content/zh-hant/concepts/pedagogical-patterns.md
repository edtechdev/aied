---
title: 教學模式
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/pedagogical-patterns"
source_updated: "2026-12-16T08:25:18-05:00"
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
foundations: [ai-education, learning-design]
pedagogy: [pedagogy, scaffolding]
assessment: [formative-assessment, peer-assessment, ai-feedback-quality]
audience: [instructors, instructional designers, faculty developers]
level: [higher ed, k 12]
confidence: high
connected_faqs: [designing-ai-into-learning, evidence-against-ai-detectors-education]
connected_resources: [learning-design-wiki, ai-ready-learning-pathways]
connected_concepts: [pedagogy, learning-design, scaffolding, feedback, formative-assessment, peer-assessment, ai-feedback-quality, evaluative-judgment, feedback-literacy, human-in-the-loop-ai, oral-assessment, process-oriented-assessment, productive-failure, retrieval-spacing-interleaving, desirable-difficulties, misconceptions, refutation-text, learning-by-teaching, socratic-method, collaborative-learning, cognitive-offloading, metacognition, prompt-engineering, transfer-of-learning, assessment-validity, academic-integrity, ai-literacy, online-teaching-and-learning, higher-ed, k-12]
connected_articles: [pairr-ai-peer-review-2025, gift-ai-pairr-business-writing-2025, stillman-dear-gemini-pairr-critical-ai-literacies-2026, ai-peer-feedback-l2-writing-engagement-2026, chang-genai-peer-feedback-collaborative-argumentation-2026, rethinking-ai-writing-feedback-literacy, farrokhnia-genai-feedback-student-revisions-2026, guardrails-ai-teaching-assistants-programming-2026, ai-standardized-patient-scaffolding-medical-2026, hashmi-socratic-physics-chatbot-2025, agent-type-feedback-style-self-directed-learning-2026, adaptive-pretesting-retention, barcaui-chatgpt-cognitive-crutch-knowledge-retention-2025, ai-tutor-modality-randomized-field-experiment-2026, rachatasumrit-example-problem-ratio-2026, adaptive-scaffolding-cognitive-engagement-its, structured-reflection-ai-explanatory-feedback-2026, generative-ai-guardrails-harm-learning, guided-llm-scaffolding-independent-learning, preferred-scaffolding-ai-mathematical-modeling, puech-pedagogical-steering-llm-productive-failure-2025, pedagogy-ai-mistakes, kumar-genai-computing-education-systematic-review-2026, lukesova-clue-before-correction-2026, wang-genai-novice-learner-learning-by-teaching-2026, chatgpt-teachable-agent-programming-lbt-2024, explique-teachable-agent-algorithms-546-students-2026, socrates-students-instructors-llms-lbt-2025, code-review-genai-cs1, asynchronous-oral-assessment-2026, aivaluate-anxiety-assessment-2026, ai-supported-oral-assessment-tvet-2026, quantum-education-its, agentic-education-coding, pbl-biomedical-engineering-genai-2026, walkington-teachers-multi-agent-personalized-problem-generation-2026, zhao-learnlens-feedback-educators-loop, humble-prompt-injection-ai-grading-red-team-2026, golrang-propact-pair-programming-2026, cheng-symbiotic-role-design-human-genai-collaboration-2026, paratutor-parent-child-tutoring, ai-tutors-vs-tenacious-myths-personalized-dialogue-2026, akdogan-heat-temperature-conceptual-change-thesis-2025, ai-supported-inquiry-photosynthesis-respiration-2026, ai-enhanced-flipped-classroom-three-year-2026, flipped-learning-genai-design-education-2026, jing-genai-learning-outcomes-higher-ed-meta-analysis-2026, ai-tutor-statistical-programming-adoption-2026, beck-genai-literacy-economics-hands-on, ccct-cooperative-learning-technique, ai-assisted-seminar-learning-information-literacy-2026, alam-process-oriented-collaborative-essays-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **教學模式** —— 研究實際檢驗過的*有序活動序列*，並關注[[generative-ai|生成式 AI]]在序列中的哪個位置介入、以及[[human-in-the-loop-ai|人類判斷]]必須留在何處。[[pedagogy|教學法]]編目的是取徑（[[active-learning|主動學習]]、[[problem-based-learning|問題導向學習]]、[[collaborative-learning|協作學習]]），[[learning-design|學習設計]]描述的是課程如何被設計；下列模式編目的則是學生與教師實際*做*了什麼、以什麼順序做，以及嘗試之後發生了什麼。PAIRR——草稿、同儕審閱、AI 審閱、反思、修改——是文獻記錄最完整的例子，而其背後的模式跨學科反覆出現：先努力，再用 AI，關鍵處留給人類判斷。

## 值得思考的問題

- 模式是*序列*，不是工具。挑一個你正在教的作業，寫下學生會依序做出的動作。在這個順序裡，AI 該在哪裡幫上忙？又在哪裡會替學生做掉本該由他們自己完成的工作？
- 這裡有幾個模式刻意給 AI 一個*微弱*的角色——給提示而不給答案，提問而不給修正。為什麼一個刻意不那麼有幫助的教學者，反而能帶來更好的學習？這對你的機構正在採購的 AI 工具意味著什麼？
- 這裡證據最強的模式（讓學生[[learning-by-teaching|教 AI]]）要求學生解釋，而它改善了說明與提問的品質，卻*沒有*改善客觀回憶。如果你採用它，你會怎麼改變你的評量方式？
- 當[[ai-feedback-quality|AI 回饋]]的品質高於[[teacher-role|教師]][[feedback|回饋]]時，學生並沒有修改得更多。這說明「產出回饋」與「讓學生真的用回饋」之間有什麼差別？
- 情境會改變答案：有些模式是在線上、非同步的環境中測試，有些則是在有實驗室的實體課堂中測試。這些模式裡，哪些你能在自身環境中不加新工具就執行？哪些需要你沒有的基礎設施？
- 這裡幾乎每個模式都把人類留在判斷的位置上——評分、驗證或詮釋。這是設計選擇、有證據支持的必要條件，還是目前為止被檢驗範圍的限制？

## 引言

教學法回答的是*我們該怎麼教*；更狹窄、更操作性的問題則是**動作該以什麼順序發生，而 AI 屬於這個順序的哪個位置？** 這個區別之所以重要，是因為同一個工具會因其在序列中的位置而產生相反的結果。生成式 AI 助理若被放在學生嘗試問題之前，會穩定壓低之後的無輔助表現；若放在嘗試之後，以提示而非答案的形式介入，同一類系統就能消除這項傷害。

下列每個模式都附上證據狀態，因為證據並不均勻，而這項差異對任何正在決定要採用什麼的人都重要：

- **已檢驗** —— 至少有一篇文章報告對照性或比較性測試。
- **混合** —— 已檢驗，但沒有對照組、結果互相衝突，或所檢驗的變項與其他因素糾纏在一起。
- **設計提案** —— 該想法僅以提案或框架的形式出現，未報告任何測試。這些另收於*設計提案（尚未檢驗）*，不構成證據。

這些模式依它們在課堂中承擔的功能分組：把努力放在協助之前、把 AI 回饋與人類回饋配對、驗證理解而非產出、讓學習者成為教師、結構化協作，以及直面某個特定的[[misconceptions|迷思概念]]。情境（線上、實體、混成）與學科隨每個模式一併報告，並在最後綜合整理。

## 把努力放在協助之前的模式

這些模式共享一個結構性主張：學習者必須先投入一次嘗試，AI 才能有所貢獻。這是本文獻中最一致受到支持的設計規則。

### 先回憶或嘗試，再讓 AI 回答

**證據：已檢驗。** 序列是：先憑記憶嘗試，接受教學或一個例子，在間隔的場次中練習，只有在投入嘗試之後才諮詢 AI，接受依回應而定的回饋（該回饋會探查迷思概念），並且只有在回應顯示足夠投入時才前進。

在一門混成統計課程的 89 名學生中，自適應間隔提取的條件產生最高的後測分數（M = 78.19）。它也顯著優於學習者自主導向的 AI 學習（M = 67.28，d = 0.92，p = .003），而固定間隔在統計上與自適應無從區別（[[adaptive-pretesting-retention|Akgun & Toker，2026]]）。對照案例具有決定性：在一項 120 名學生的[[rct|隨機試驗]]中，*伴隨*無限制 ChatGPT 學習的組別，在 45 天後的無預警測驗中保留得更少——正確率 57.5%，相對於傳統[[learners|學習者]]的 68.5%，t(83) = −3.19，p = .002，d = 0.68。該組研讀的時間也少了約 45%，即使把研讀時間作為共變項納入，劣勢依然存在（[[barcaui-chatgpt-cognitive-crutch-knowledge-retention-2025|Barcaui，2025]]）。一項在線上 MBA 進行的預註冊隨機現場實驗發現，效益與*完成的週數*相關，而非與暴露的分鐘數相關（每多完成一週教學輔導增加 2.00 分，p = .018），讀起來像是[[retrieval-spacing-interleaving|間隔練習]]比總時數更重要（[[ai-tutor-modality-randomized-field-experiment-2026|Yang 等人，2026]]）。

這條規則的因果證據是一項現場實驗，涵蓋約 50 個土耳其[[secondary-education|高中]]數學班、近 1,000 名學生（[[generative-ai-guardrails-harm-learning|Bastani 等人，2025]]）。無限制的 GPT-4 使有輔助的練習表現提高 48%，並使無輔助考試相對對照組下降 17%；而有防護機制的 GPT-4 使練習表現提高 127%，考試成績則大致不變。[[guardrails|防護機制]]只有兩項：以提示取代答案，以及把教師撰寫、針對特定問題的內容（正確解法、常見錯誤）植入提示，使提示本身準確。投入資料把傷害定位在抄寫：沒有防護的學生大多直接索取答案，而兩個 AI 組的學生都誤判了自己的學習。

### 生產性失敗：先嘗試，再教學

**證據：混合，且比它的名聲更單薄。** 學生嘗試一個針對尚未教過之概念的問題，教學者保留解法並引出多次嘗試，只有在絕對必要時才提供協助，隨後以比較與直接教學進行鞏固。

唯一以受引導教學者檢驗完整序列的現場研究，使用了新加坡 17 名高中生。受引導條件取得更高的生產性失敗分數，在問題一致性上顯著（p = .046），學生每次平均產生 2.6 種表徵（p = .05），但**並未測量任何學習成果**（[[puech-pedagogical-steering-llm-productive-failure-2025|Puech 等人，2025]]）。這裡最強的證據是間接的，來自一項 26 名學生的隨機受試者內研究。在該研究中，立即給答案的[[scaffolding|鷹架]]在模型抽象上顯著*差於*同儕、助教與教學者角色（β = −0.692，p = .015；β = −1.039，p < .001；β = −0.769，p = .005），儘管學生*偏好*指令式教學者——偏好與能力背道而馳（[[preferred-scaffolding-ai-mathematical-modeling|Zhu 等人，2026]]）。

### 錯誤分析與錯誤範例

**證據：混合。** 學生診斷某個作品中的錯誤——一張違反參照完整性的 AI 生成圖、一個漏掉 join 的查詢、一段 [[llm|LLM]] 程式碼——並獲得迫使他們推斷修法的線索，而不是直接拿到修正；他們修好它，再反思產出的哪些部分不可信。

一項 13 名學生的線上資料庫課程前後測研究，分數從 7 分制中的 4.25 升至 6.83（t(12) ≈ 5.10，p < .001，d = 1.49），做法是以刻意的 AI 失敗案例建立每週的批判與精煉循環，但沒有對照組，因此無法把增益與[[curriculum-design|課程]]或教師區分開來（[[pedagogy-ai-mistakes|Hosseini，2026]]）。一篇涵蓋 72 項運算教育研究的[[meta-analysis-systematic-review|系統性回顧]]指出，錯誤分析是一項*獨立的能力*：學生在修正 LLM 生成程式碼上的表現，顯著差於傳統程式設計考試題目（[[kumar-genai-computing-education-systematic-review-2026|Kumar 等人，2026]]）。沒有任何研究報告針對錯誤範例教學本身的對照測試。

### 附自我解釋的範例解題

**證據：混合——兩半的結果分歧。** 呈現一個範例解題，其中留有必須補上的理由，或含有必須找出的錯誤；學生完成或修復它，解釋自己的推理，然後嘗試下一個問題。

在一項 113 名學生的課堂研究中，自適應指派引導式與含錯範例優於隨機指派題型（後測 M = 72.3 與 72.5，對照組 65.7，A = .58，p = .005 與 p = .002）。[[knowledge-tracing|知識追蹤]]變體把低[[prior-knowledge|先備知識]]學生的成就落差縮小了 77.1%（β = 9.4，p = .001）（[[adaptive-scaffolding-cognitive-engagement-its|Dey Tithi 等人，2026]]）。但在詳盡的 AI 回饋上*加上*自我解釋步驟，在一項 302 名參與者的預註冊實驗中，每一項指標都變差。它使回饋時間加倍（4.1 對 2.1 分鐘，p < .001），完成的題數減少 40%（2.0 對 3.4，p < .001），每個回合沒有增益（OR = 1.03，p = .486），並降低了課程結束時的精熟度（65% 對 79%，d = .41，p < .001）（[[structured-reflection-ai-explanatory-feedback-2026|Asher 等人，2025]]）。

練習前該給多少範例，本身就取決於內容，而本節「先範例、再問題」的框架並未處理這一點。在一項 95 名參與者、以幾何面積教材進行的 2×2 實驗中，純練習訓練對逐字事實產生較大增益，而範例與練習交替則對可遷移的技能產生較大增益（β = 0.41，p = .038，d = 0.38）（[[rachatasumrit-example-problem-ratio-2026|Rachatasumrit、Koedinger 與 Carvalho，2025]]）。不能抽象地評判一個序列是「範例對練習」，因為正確的配比取決於目標是事實還是技能。

## 把 AI 回饋與人類回饋配對的模式

關於 AI 回饋最常被重複的發現是：它與人類回饋*結合*時比單獨使用更有效——而決定學生是否使用它的，並不是它的品質。

### PAIRR：同儕與 AI 審閱加上反思

**證據：混合（廣泛實施，但未對照）。** 學生閱讀並反思 AI 與回饋如何運作，寫草稿，給予並接受同儕審閱，就同一份草稿向 AI 索取依規準而來的回饋，批判性地比較兩者，寫下修改計畫，進行修改，並反思哪些回饋改變了什麼。

迄今針對[[higher-ed|大學生]]使用 AI 回饋規模最大的研究，追蹤了橫跨十門寫作課程與三門寫作密集[[stem-education|STEM]]課程的 654 名學生。其中，58% 偏好 ChatGPT 與[[peer-assessment|同儕回饋]]結合，36% 只偏好同儕，只有 6% 只偏好 AI；75% 認為兩者相似且相互強化；31% 稱 AI 回饋「過於籠統」，而 28% 認為同儕回饋更具體；只有 5.3% 對 AI 回饋表現出過度自信（[[pairr-ai-peer-review-2025|Sperber 等人，2025]]）。該模式也在一門 34 名學生的高年級商業寫作課程中執行，其中約四分之一經編碼的[[reflection|反思]]，對 AI 回饋表達懷疑或指出其不準確（[[gift-ai-pairr-business-writing-2025|MacArthur 等人，2025]]）。兩者報告的都是知覺資料；兩者都沒有對照條件，這就是此模式被列為*混合*而非*已檢驗*的原因。

同一套 2024 年實施的第三篇報告，問的不是學生如何評價工具，而是學生怎麼稱呼它。[[stillman-dear-gemini-pairr-critical-ai-literacies-2026|Stillman 等人（2026）]]描述 13 個班級、10 門寫作密集課程與 654 名學生，並報告只有約半數（51.7%）採用反思提示所提供的老師或協作者角色。其餘的則稱它為工具、程式、機器人或電腦，或發明「回饋販賣機」之類的比喻。作者把這套詞彙讀作素養成果，也是寫作者能動性的證據，而他們的資料同樣屬於知覺性質，因此上方的證據等級不變。

### 同儕與 AI 的回饋合併

**證據：已檢驗。** 比較性證據來自 PAIRR 方案之外。一項 122 名中國 EFL 學生的準實驗發現，AI 加同儕的整合式回饋在行為、情意與認知[[student-engagement|投入]]上都高於僅有同儕回饋（所有 p < .001；partial η² = 0.28、0.28、0.32），並在 IELTS 四個面向上改善寫作（F(1,119) = 42.68，p < .001，partial η² = 0.26）。增益以任務達成度最大（d = 1.41）——但沒有延後後測，因此持久性未經測量（[[ai-peer-feedback-l2-writing-engagement-2026|Liu，2026]]）。在一項 45 名師資生、12 組的隨機研究中，GenAI 支持的同儕回饋在論證上勝過單純的同儕回饋，而*提示鷹架*的變體在反駁資料、回應對立觀點等高階要素上表現最好（[[chang-genai-peer-feedback-collaborative-argumentation-2026|Chang 等人，2026]]）。

### AI 批評，然後修改

**證據：已檢驗——附帶一個重要的零結果。** 寫草稿，依[[rubrics|評分規準]]向 AI 索取回饋，對照規準與來源批判性地評估該回饋，寫下修改計畫，修改，然後反思。

一項 120 名英語系學生的 2 × 2 因子對照實驗發現，同時接受過濾與評價訓練的組別，寫作品質增益最高（M = 7.92）。其他條件分別為 6.10、4.56 與 3.10，深度修改從 28% 升至 48%，且優勢在新題目上、以及在移除 AI 支援之後仍然存在（[[rethinking-ai-writing-feedback-literacy|Dai，2026]]）。零結果才是有啟發的部分：在一項 70 名學生的隨機三組實驗中，以思維鏈提示取得的 AI 回饋，品質顯著*高於*零樣本 AI 回饋（p = .01）與教師回饋（p = .008）。然而這項品質優勢**並未轉化為更大的修改增益**——教師回饋帶來了相當的改善（[[farrokhnia-genai-feedback-student-revisions-2026|Farrokhnia 等人，2026]]）。

### 人類在迴圈中審閱 AI 產出

**證據：混合——審閱步驟很少是被檢驗的變項。** AI 生成草稿產出，自動驗證代理檢查其真實性、可讀性或[[hallucination-risk|幻覺]]，未通過的檢查回到迴圈中精煉，教師則在內容送達學生之前審閱、編輯，並接受或捨棄。

一個含 8 位教師的四代理迴圈產生 212 道題目，其中 166 道原樣被接受，真實性檢查也如預期運作（標記 10 道真實性問題、20 處數量或單位編輯，最終題目中未發現數學錯誤）。興趣契合是弱點，學生在 422 次回應中有 160 次拒絕該主題（[[walkington-teachers-multi-agent-personalized-problem-generation-2026|Walkington 等人，2026]]）。一個由 30 位教師評分、把教育者留在迴圈中的回饋工具，在九個項目上從未低於 4.1/5，並使每份作業的中位數時間從 10–30 分鐘降至 5 分鐘以下，但作者坦承沒有學生評估，因此不支持任何學習主張（[[zhao-learnlens-feedback-educators-loop|Zhao 等人，2025]]）。一項紅隊實驗讓風險具體化：5 次提示注入中有 2 次在未被察覺的情況下改變了成績，成功率分別為 100%（9/9）與 94%（17/18），使教師成為[[automated-assessment|AI 評分]]產出唯一真正的檢查關卡（[[humble-prompt-injection-ai-grading-red-team-2026|Humble，2026]]）。

## 驗證理解而非產出的模式

因為 AI 能產出稱職的作品，這些模式把[[assessment|評量]]移向作品本身無法提供的證據。

### 口試與答辯驗證

**證據：已檢驗作為一種形式，但結果關乎分數與情意，而非學習。** 程式作業允許使用 AI 後提交，接著在 48 小時內進行強制性的 15 分鐘口頭程式碼審查，學生必須解釋程式並現場執行整合測試，成績 70% 來自審查、30% 來自評分規準。

一項橫跨三學期、96 名學生的準實驗發現，儘管採行新政策，考試表現沒有統計上顯著的變化（其中一次考試約提升 2%），而貼上字元佔總字元比例從 61.0% 升至 68.1%（p < 0.0001）。90% 的學生表示審查促使他們更理解自己的程式碼，65% 表示審查有助於避免過度依賴（[[code-review-genai-cs1|Fowles 等人，2026]]）。非同步錄製的口頭作答顯著高於實體選擇題（期中 Md = 92.5 對 70，p < .001；期末 Md = 94.2 對 86.4，p = .002），跨形式相關僅為中度（τ = .44 與 .25）。作者提醒，這些是*形式上的分數差異，不是學習增益的證據*，且作弊行為未被測量（[[asynchronous-oral-assessment-2026|Pentland 等人，2026]]）。方向並非一致正面：學生在聊天式答辯中較為平靜（M = 6.50 對 5.86，p = .028），但對面答辯在理解自己作品上被評為顯著較好（p = .004）（[[aivaluate-anxiety-assessment-2026|Yusuf 等人，2026]]）。

### 分階段檢查點與過程證據

**證據：混合——未對機制本身進行對照測試。** 課程作業以分階段模組進行，每個模組以檢查點作結，同時驗證產出*與*取徑——用硬編碼得到正確結果會被退回——並設有前進前檢查，把學習者送回被略過的步驟。

一項 5 名研究生、自訂進度的量子資訊課程個案研究記錄了 75 次互動，並確認產出與取徑的雙重檢查點如預期運作，但沒有對照組（[[quantum-education-its|Elhaimeur & Chrisochoides，2026]]）。一項 27 名參與者、使用停止區塊檢查點的試行，報告十項受評技能領域的[[self-efficacy|自我效能]]全面提升且顯著（p < 0.001），但在受試者內前後測設計中，增益無法與練習效應分離（[[agentic-education-coding|Naboulsi，2026]]）。一項為期三年、248 名[[engineering-education|生醫工程]]學生的準實驗發現，加入含里程碑與規準的四模組問題導向學習後，A 等第比例提高（66.4% 對 39.1%，Δ = +27.3 點，p = 0.042），排除受疫情影響的那一年後仍然成立，但比較是歷史性且非隨機的（[[pbl-biomedical-engineering-genai-2026|Nnamdi 等人，2026]]）。

## 讓學習者成為教師的模式

### 透過教 AI 學徒來學習

**證據：已檢驗，且是這裡證據最強的模式。** 學生研讀內容，然後向一個被設定為持初學者立場的 AI 解釋，該 AI 從不揭露目標解釋；AI 會要求說明、舉例與驗證推理，順序由低階到高階，並持續到解釋令人滿意為止。

68 名師資生的準實驗發現，向 GAI 初學者解釋在界定翻轉教室（M = 4.18 對 3.29，p < 0.001，r = 0.474）及其活動（M = 4.91 對 3.06，p < 0.001，r = 0.642）上得分較高，產生更多且品質更高的問題（兩者 p < 0.001）。但該組在**客觀題上沒有組間差異**（M = 23.18 對 21.57，p = 0.416）（[[wang-genai-novice-learner-learning-by-teaching-2026|Wang 等人，2026]]）。一項 41 名學生的隨機實驗室實驗發現知識測驗分數較高（調整後 11.86 對 10.53，F = 35.54，η² = 0.74），程式碼更清楚易讀，但**程式碼正確性沒有差異**（[[chatgpt-teachable-agent-programming-lbt-2024|Chen 等人，2024]]）。一項為期 11 週、546 名學生的部署發現，每多一次深度學習行為，預期小考嘗試次數減少 2.7%（IRR 0.973，p < .001），此比較受到任務時間的混淆，且學期末的繞道行為升至 30–35% 的外部內容重用（[[explique-teachable-agent-algorithms-546-students-2026|Wang 等人，2026]]）。一致的形狀是：說明與生成性工作的增益，而非客觀回憶的增益。

## 結構化協作的那些模式

### 共用一個 AI 的角色分工

**證據：已檢驗，但多在受控或非受控的實驗情境，而非普通課堂。** 兩名學習者共用一個 AI，並被指派明確角色與輪替規則；AI 依需要扮演某個角色，其產出提供給整個小組。在一個結對程式設計變體中，共用的 AI 會建模兩人的共同注意與投入，提前最多 30 秒預測崩解，並從什麼都不做逐級升級鷹架，直到給出指令式提示。

一項 26 對學習者的受試者內實驗發現，回饋條件取得更高的除錯成功率（t[49.96] = −13.51，p < .0001）並更快完成（t[44.70] = 4.39，p < .0001），但它需要雙[[sensor-and-gaze-analytics|眼動追蹤]]與瞳孔測量硬體，且未檢驗能否[[transfer-of-learning|遷移]]到無監督的結對工作（[[golrang-propact-pair-programming-2026|Golrang 等人，2026]]）。一項 58 名研究生、16 組的準實驗發現，角色設計把心智圖內容分數從 3.65 提升到 4.59（1–5 的 SOLO 量表；z = 3.771，p < 0.001），而節點與分支數維持不變——但沒有對照組，無法排除練習效應（[[cheng-symbiotic-role-design-human-genai-collaboration-2026|Cheng 等人，2026]]）。

### 分級協作的迭代草稿

**證據：實務描述——僅一次首次實施，沒有比較條件，也沒有測量成果。**

學生以小組形式、至少跨越兩個有紀錄的階段寫一篇論文，從固定題目中選擇，評分同時看迭代與協作的證據以及成品；GenAI 在明訂界線內被允許，而非被禁止或要求。

在倫敦瑪麗女王大學一個一年級商業分析學位學徒模組中，23 名學生、11 個自行組隊的小組以此方式寫出迭代的 1,500 字論文，GenAI 被禁止提交生成文字與產出參考文獻清單。作者描述的是全課程的[[pedagogy|教學]]重新設計，並報告初現的洞見而非成果。他們的主張是：使過程證據具有承重作用的是評分規準，而非指示；而在使用該工具的學生中，有些人把它產出的內容當成待檢驗的主張——可測試的反論、可接受或拒絕的結構（[[alam-process-oriented-collaborative-essays-2026|Alam & Jackson，2026]]）。

### AI 輔助討論

**證據：混合——唯一的直接實施是案例描述。** 學生分析一個情境並獨立回答引導問題，以標準化提示就同樣的問題詢問 ChatGPT，對照自己的答案評估 AI 回應的準確性，精煉自己的答案，最後以全班討論收束。

這個經濟學活動刻意利用一個 AI 錯誤——ChatGPT 把歌詞中描繪的行為稱為「完全彈性」的需求，而正解是缺乏彈性——把驗證 AI 產出變成討論本身（[[beck-genai-literacy-economics-hands-on|Beck & Brodersen，2025]]）。它報告的是教師印象，而非測量成果。一個 67 名師培生的已檢驗協作討論序列發現，實驗組優於講授對照組（M = 51.45 對 43.89，p = 0.001，g = 0.839），[[regulation|共同調節]]上升（p = 0.043，g = 0.512）——但 AI 被用來*設計*這項技術，而非中介討論（[[ccct-cooperative-learning-technique|Tutal，2026]]）。

## 直面特定迷思概念的模式

### 反駁與概念改變

**證據：已檢驗——但結果直接衝突。** 引出學習者的特定信念，呈現一篇[[refutation-text|反駁文本]]或一段個人化的 AI 對話來直面它，處理反證與正確解釋，重述正確概念，然後在延遲後重新測驗。

一項 375 名成人的預註冊實驗發現，個人化的迷思概念 AI 對話在立即的信念減弱上顯著大於教科書式反駁與中性 AI 對話，效果持續到第 10 天，但到 2 個月時已與教科書式反駁趨同（[[ai-tutors-vs-tenacious-myths-personalized-dialogue-2026|Corbett & Tangen，2026]]）。一項 413 名十年級學生的所羅門四組準實驗則發現*相反*的結果：專家撰寫與 AI 生成的概念改變文本都顯著比互動式 ChatGPT 對話有效，後者相對對照組沒有顯著優勢，而增益幾乎完全限於高成就學生（[[akdogan-heat-temperature-conceptual-change-thesis-2025|Akdogan，2025]]）。第二篇論文明確標示這項衝突，並歸因於[[prompt-engineering|提示設計]]與領域。反駁文本本身在兩項研究中都勝過對照組。

## 情境與學科

模式決定情境需要什麼，而有好幾個模式只在單一環境中被檢驗。彙總估計使這種依賴關係成為[[quantitative-research|量化]]的問題。橫跨 35 項實驗與準實驗研究、175 個效果量，生成式 AI 對[[undergraduate-education|大學部]][[learning-gains|學業表現]]的彙總效果為 g = 0.46，而教學模式對其有調節作用（Q = 14.63，p = 0.001）。翻轉教室從 7 個效果量達到 g = 1.96，傳統教室 g = 0.46，[[self-directed-learning|自主學習]] g = 0.26（[[jing-genai-learning-outcomes-higher-ed-meta-analysis-2026|Jing 等人，2026]]）。介入時長也有調節作用，學業表現效果從 0 至 4 週的 g = 5.07，降至超過 12 週的 g = 0.01。作者把極大的短期估計視為描述性而非可推論，因此「教學中的 AI」的效果量是關於某種設計的主張，而這裡的模式就是那些設計。

- **線上與非同步。** 提取與間隔、蘇格拉底變體、附自我解釋的範例解題、提示鷹架的使用、非同步[[oral-assessment|口試評量]]，以及教 AI 的部署。非同步環境使*排序*具有承重作用，因為系統看不到學生是否先嘗試過。
- **實體與混成。** [[productive-failure|生產性失敗]]、錯誤分析、翻轉變體、口頭程式碼審查、角色分工協作，以及概念改變研究。課堂時間往往是被重新分配而非被取代——在口試審查模式中，講授移到影片，課堂時間才能容納面談。
- **已檢驗證據涵蓋的學科。** [[writing-education|寫作]]與[[language-learning|語言學習]]（PAIRR、同儕與 AI 合併回饋、AI 批評然後修改）、[[math-education|數學]]（提取與間隔、生產性失敗、範例解題、錯誤分析），以及[[cs-education|資訊科學]]（蘇格拉底助理、錯誤分析、口頭程式碼審查、教 AI 的學習、角色分工結對）都有代表。[[medical-education|醫學]]（臨床面談中的蘇格拉底鷹架）、[[teacher-education|師資培育]]（角色分工論證、教 AI 的學習）與[[business-education|商業]]（翻轉 MBA 教學輔導）也出現。[[physics-education|物理]]、[[science-education|科學]]與[[vocational-education|技職]]情境則承載概念改變與口試評量的研究。

## 證據目前還不支持什麼

直白地說，因為這些是最容易被悄悄略過的發現：

- **更好的 AI 回饋不會產生更多修改。** 品質更高的思維鏈回饋在品質上勝過教師回饋，卻沒有帶來修改優勢（Farrokhnia 等人，2026）。
- **[[socratic-method|蘇格拉底提問]]並非自動更好。** 一項 132 名學生的隨機試驗發現，具完整脈絡的蘇格拉底助理在支持任務完成上顯著*較差*，低於其他所有配置（平均秩 48.63，μ = 3.53，對照 4.27、4.16 與 4.12；χ²(3) = 12.14，p = .007）。該條件的外在使用 LLM 最多（23%），完整理解的回答最少（48% 對 67%）（[[guardrails-ai-teaching-assistants-programming-2026|Eastwood 等人，2026]]）。一項醫學 RCT 發現，含蘇格拉底教學者的[[agentic-ai|多代理]]系統在[[summative-assessment|考試]]與溝通分數上勝過對照組（[[ai-standardized-patient-scaffolding-medical-2026|Yang 等人，2026]]）。
- **學生偏好較無效的角色。** 指令式教學輔導被偏好，而立即給答案的鷹架壓低了模型抽象（Zhu 等人，2026）。
- **驗證形式改變分數，卻未展示學習。** 口試形式提高分數並降低[[anxiety-and-stress|焦慮]]，其中一項研究發現面對面更有利於理解，而沒有研究測量作弊。
- **沒有對照測試分離出對 AI 產出的人類審閱**，而檢查點機制從未作為操弄變項被檢驗。
- **生產性失敗與錯誤分析立基於小型、無對照的研究**（n = 17 與 n = 13），測量的是策略忠實度或[[self-report-measures|自陳]]，而非學習成果。

## 設計提案（尚未檢驗）

下列模式出自一份教師指南《*AI-Ready Course Design*》（2026 年 9 月）。該指南明確聲明其範例是**設計提案，而非已檢驗的介入**，且沒有任何研究檢驗它們。它們記錄於此，作為值得嘗試與評估的設計想法，絕不可被讀作證據。

- **論證＋修改歷程**（作文、[[humanities-education|人文]]）。把只交論文的作法，改為先交初步論點、兩段附註的來源段落、修改後的論文與 150 字的決策說明；允許在第一稿之後使用 AI 批評。評量主張與證據的連結，以及一項被接受或被拒絕、並對照來源說明理由的建議。
- **資料＋有理由的主張**（科學、實驗課）。把打磨過的實驗報告，改為原始觀察、一張圖、一段不確定性說明，以及把結果連結到主張的解釋；AI 可以批評所提供的詮釋，學生則對照自己的資料驗證該批評。
- **嘗試＋錯誤分析**（微積分預備、微積分）。把只交答案的作業，改為初步嘗試、對一份有瑕疵範例解的分析，以及修正後的解釋；只有在嘗試之後才允許提示。這是上述錯誤分析模式的設計形式，也因此承襲該模式薄弱的證據基礎。
- **立場＋挑戰＋再思考**（心理學、社會學）。把「發一篇、回兩篇」改為以課程概念為基礎、針對案例的主張；由同儕提供反例，作者則以證據修改或辯護。
- **專案＋連結檢查**（商業、健康專業）。把允許使用 AI 的建議——針對虛構組織或病人案例——與兩項關鍵決定的簡短說明，以及對某項條件改變的回應配對；公開兩個組成部分之間的評分關係。
- **計畫＋嘗試＋調適**（大學成功）。把泛泛的時間管理反思，改為一週讀書計畫、簡短的嘗試紀錄，以及與實際情況連結的修正；AI 可在學生指認限制之後，建議排程選項。

Digital Promise 的 [AI-Ready Learning Pathways](/aied/resources/ai-ready-learning-pathways/) 提供了一套可直接用於課堂的常規流程，建立在同樣的排序邏輯上。它的八項 AI 互動常規涵蓋：嘗試、支持、重試；解釋、探問、精煉；創作、批評、修改；比較、驗證、決定；擴展、評估、選擇；釐清、規劃、監控；聆聽、反思、回應；以及觀察、測試、解釋。每項常規都標明學習活動、AI 的角色、學生的思維紀錄與 AI 素養時刻，因此模式可以被規劃，而不是即興發揮。這些常規是設計鷹架，而非已檢驗的介入，上文各項證據等級仍決定教師該信任哪一種順序。

該指南自身的告誡同樣適用：錄影、反思與日誌本身都可能是 AI 協助的產物，因此在完全非同步的課程中，錄影不應被視為獨立精熟的驗證。它的兩個框架——評量孿生與以非同步口試評量作為防弊手段——仍是等待驗證的框架；上文引用的非同步口試評量研究測量的是形式分數，完全沒有測量作弊。

## 對實務的意涵

教師可以把學生的嘗試放在任何 AI 貢獻之前，並把嘗試本身留作紀錄的一部分。提供提示與教師撰寫內容的受防護教學輔導保住了考試表現，而無限制的存取則降低了它。

教學設計者可以把協助設定為提示與提問，而非答案。做到這件事的是兩項改動：以提示取代答案，以及把教師撰寫的解題筆記植入教學輔導。

評量設計者可以把 AI 回饋與同儕或人類回饋配對，並教學生評判兩者。多數學生偏好兩者結合，而過濾與評價的訓練帶來最大的寫作增益。

方案負責人可以用 AI 指派給模型的角色、而非它的流暢度來評判一項 AI 採購。偏好可能與能力背道而馳：學習者選擇指令式教學輔導，即使它產生的模型抽象較弱。

教師可以使用口試或過程檢查點來驗證理解，而不把分數差異當成學習增益。口試研究中作弊未被測量，而錄音的反思本身也可能是 AI 協助的產物。

課程設計者可以把已檢驗的順序在改寫成新學科時完整保留。好幾個模式只在單一情境中被檢驗，證據等級應該伴隨設計一起移動。
## 常見誤解

- **「任何由 AI 提供的練習都是練習。」** 一項自適應間隔提取條件產生**最高的後測分數（M = 78.19）**，並**顯著優於學習者自主導向的 AI 學習（M = 67.28）**。學習者自主的安排表現不如結構化的安排，因此[[agency|自主]]並不自動是更好的設計。
- **「用[[conversational-ai|聊天機器人]]讀書比不用好。」** **反例足以定論**：在一項 **120 名學生**的[[rct|隨機試驗]]中，使用無限制 ChatGPT 的人，在**無預警測驗**時記得**更少**。在被檢驗的那種安排下，這個工具對保留有害。
- **「這個模式的證據是一項大型彙總試驗。」** **最強的支援是間接的**，來自一項**26 名學生的隨機受試者內實驗**，其中立即給答案的[[scaffolding|鷹架]]表現顯著不同。證據支持這個模式，但規模仍然單薄。
