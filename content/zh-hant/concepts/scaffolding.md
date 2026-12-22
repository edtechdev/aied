---
connected_resources: [onmicro-ai]
title: 鷹架
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/scaffolding"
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
connected_faqs: [designing-ai-into-learning, developing-ai-tutor, asynchronous-online-courses-ai, when-should-an-ai-tutor-help, introduce-and-fade-ai-assistance]
type: concept
foundations: [ai-literacy, cognitive-offloading]
pedagogy: [metacognition, sociocultural-learning, socratic-method, help-seeking]
technology: [intelligent-tutoring]
assessment: [feedback, evaluative-judgment]
confidence: high
connected_concepts: [pedagogical-patterns, problem-based-learning, learning-by-teaching, sociocultural-learning, cognitive-offloading, feedback, ai-literacy, intelligent-tutoring, socratic-method, metacognition, adaptive-learning, learning-design, help-seeking, teacher-role, pedagogy, agentic-ai, productive-failure, cognitive-apprenticeship, evaluative-judgment, desirable-difficulties, prior-knowledge]
connected_articles: [agentic-ai-pedagogical-best-practice-2026, ai-integration-instructional-design-collaboratory-2026, ai-literacy-tool-design-programming-education-2026, ai-standardized-patient-scaffolding-medical-2026, ai-supported-experimental-design-chemistry-2026, assistance-dilemma-rl-tutoring-2026, bondurant-shaughnessy-ai-pedagogies-practice-2026, brcic-effortless-trap-productive-struggle-2026, chen-automated-scoring-interpreting-self-regulated-learning-2026, concept-catalyst-engineering-scaffolds, correct-answer-trap-ai-tutor, critical-thinking-genai-scaffolding, cruz-structured-ai-tutoring-computer-architecture-2026, englmeier-ai-scaffolding-self-paced-learning-2025, etq-ai-conversational-teacher-training-2026, genai-cognitive-scaffold-geometric-reasoning-2026, guided-ai-tutor-impasse-resolution-2026, guided-llm-scaffolding-independent-learning, kim-ai-productive-failure-adult-2026, kozachek-orchestrating-scaffolding-agents-2026, kumar-genai-computing-education-systematic-review-2026, making-ai-tutoring-productive-mastery-math-2026, niu-genai-children-creative-thinking-cognitive-development-review-2026, preferred-scaffolding-ai-mathematical-modeling, preservice-teacher-agency-genai-design-learning-2026, puech-pedagogical-steering-llm-productive-failure-2025, rethinking-scaffolding-llm-tutors, scaffolding-critical-engagement-genai-minority-students, scaffolding-systematic-reviews-2026, scan-framework-task-assignment-generative-ai-2025, stone-gpt5-kinematics-sensemaking-2026, structured-genai-training-physics-problem-solving-rct-2026, substitution-to-scaffolding-ai-harm-cycle-2026, vega-baudrit-genai-university-chemistry-education-review-2026, veriforge-narrative-drafting-scaffolding-2026, wang-chatgpt-comments-video-learning-scaffolding-2026, yu-verification-without-criteria-2026, zhang-tutormoments-2026, zhu-adaptive-teaching-assistance-genai-big-data-2026, fan-human-first-scaffolding-diagnostic-2026, liu-xin-cai-genai-self-explanation-2026, saxena-scaffolding-questioning-mathematics-2026, wang-genai-chatbots-language-education-domain-comparison-2026, genai-chatbots-audience-awareness-writing-2027, liu-metaclass-metacognitive-coaching-srl-2026, pal-dice-intervention-necessity-tutoring-2026, melanou-scaffolded-genai-tutor-learning-processes-2026, yun-structured-genai-scaffolding-project-based-2026, faraon-learning-cannot-be-delegated-genai-2026, sag-pedagogical-scaffold-enhancing-english-foreign-2026, han-scaffolds-shifts-novice-instructional-designers-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **鷹架** —— 為[[learners|學習者]]提供結構化支持，幫助他們完成尚無法獨立完成的任務，並隨著能力成長而淡出支持。在 [[ai-education|教育中的 AI]] 中，鷹架是確保 AI 工具支持學習而非取代學習的首要設計原則。

## 值得思考的問題

- 想想某次有人「幫」你學某件事，而那份幫助把工作做得太好，以致你反而學得更少。讓你能成長的支持，與取代你的支持之間，界線在哪裡？這正是 AI 家教的核心設計問題。
- 鷹架根植於最近發展區——支持要足以促成進展，但不能多到讓學習被繞過。在 AI 家教裡，「支持太多」看起來像什麼？你能只從學生的行為就偵測到它嗎？
- 一項關鍵發現：學生往往*偏好*較具指導性的 AI 家教角色，即使他們在協作式同儕與[[teacher-role|教師角色]]助理這兩種角色下*表現更好*。學習者的偏好會可靠地反映對學習最有利的做法嗎？而這種落差對於讓學生自行選擇鷹架，意味著什麼？
- 從不淡出的鷹架會造成依賴。自動化鷹架恰恰有這種風險：能力成長了，它卻原地不動。為什麼「淡出」是必要的？而如果 AI 系統沒有被刻意設計成要淡出，它為什麼可能做不到？
- 設計原則是「搭鷹架，不要替代」。學生自己要求的是「不會直接給你任何解答的 AI——你還是得自己找到正確答案才能學會」。這符合你經歷過的有效幫助嗎？還是你其實偏好那條捷徑，即使知道它讓你付出了代價？
- 閱讀前先設定一個目標：挑一個你在教的任務，草擬一則能保住學習者努力的提示，與一個會抽走努力的答案，兩者分別長什麼樣子。你要怎麼知道你的提示落在有生產力的掙扎區間？

## 引言

### 鷹架如何在 AIED 研究中呈現

- **以提示詞為基礎的鷹架：** [[guided-llm-scaffolding-independent-learning|引導式 LLM 鷹架]] 把結構化的[[prompt-engineering|提示]]教成一種學習介入。[[scaffolding-critical-engagement-genai-minority-students|批判性參與鷹架]] 採用[[culturally-relevant-pedagogy|文化回應式]]取徑。
- **針對學習者無法命名的缺口所設計的混合主動式鷹架：** [[veriforge-narrative-drafting-scaffolding-2026|Sun 等人（2026）]] 讓寫作者持續主導敘事綜合，系統只對領域探索主動出手，主動標記寫作者無法自行化成查詢的知識缺口。
- **蘇格拉底式鷹架：** [[socratic-method|蘇格拉底式 AI 對話]] 不給直接答案，以提問引導發現——這是[[desirable-difficulties|合意困難]]的一種鷹架形式。作為一項邊界條件，提問在起始階段有幫助，但會隨深度衰減，因此淡出規則從「引出」轉向「處理錯誤」：好處從起始階段 20 分的優勢，降到第四個卡住回合的 3 分，而處理錯誤則從 +5 升到 +12（[[guided-ai-tutor-impasse-resolution-2026|Ahtisham 等人（2026）]]）。
- **自適應淡出：** [[intelligent-tutoring|智慧型個別指導系統]] 依[[knowledge-tracing|知識追蹤]]的估計調整鷹架，對尚未精熟的概念提供較多支持，對已知的概念提供較少。
- **決定成敗的是功能，而非工具：** [[vasileiou-ai-cognitive-scaffolding-executive-functioning-sen-2026|Vasileiou 等人（2026）]] 為[[special-education|特殊教育]]中的 AI 支持提出一套三功能架構。*補償* 降低某項執行功能需求，使學習者得以參與（成功＝支持仍在的情況下取得取用）。*鷹架* 支持略超出當前能力的表現（成功＝在針對性協助下做出決定）。*發展* 建立不需工具即可使用的策略（成功＝淡出或遷移後仍使用策略）。每項功能各帶有不同的評量標準，而這個領域反覆出現的錯誤，是把支持期間的任務完成度當成發展來報告。這是一篇敘事性回顧，類別屬詮釋性質，並非統合的效果估計。
- **在[[medical-education|臨床]]面談訓練中依需求觸發的自適應鷹架：** MeduAI-SP [[rct|隨機試驗]]（[[ai-standardized-patient-scaffolding-medical-2026|Yang 等人，2026]]；N = 100 名三年級醫學生）把鷹架操作化為自適應、依需求觸發的支持。一位回合層級的評估代理會標記學習者卡住、遺漏關鍵病史、冒著過早結案風險或損害關係建立的情況，只有在這時，[[pedagogical-agent|家教代理]]才發出[[socratic-method|蘇格拉底式]]提示。對 207 場會談的專家標註發現，鷹架需求強烈依階段而異：從會談早期約 16.1% 的學生發話，上升到後期的 34.8%（整體標記 24.1%）——這是新手面談支持最需要在整合與診斷推理階段、而非初始資訊蒐集階段的實證證據。鷹架組在最終與 OSCE 對齊的[[summative-assessment|考試]]上優於結構化的循序揭露對照組（71.8% 對 55.6%；β = 16.4 個百分點；P = 3.30e-4），其中溝通面向的增益最大（Hedges' g = −0.79）。
- **提示系統：** [[correct-answer-trap-ai-tutor|AI 家教提示研究]] 檢視提示何時有幫助、何時反而鼓勵[[cognitive-offloading|過度依賴]]。

- **能提高犯錯後復原的鷹架。** 在一項 6,000 名學生的[[k-12|國中]]田野實驗中，AI 支持放慢了進度，也減少了嘗試的題數，但提高了犯錯後下一次嘗試的正確率，並減少回到正確答案所需的嘗試次數——這是「有生產力的減速」，而非供應答案（[[making-ai-tutoring-productive-mastery-math-2026|Oreopoulos 等人（2026）]]）。
- **真實的教師回饋大多是鷹架。** [[lee-feedback-taxonomy-math-data-mining-2025|Lee 等人（2025）]] 從 100 則教師針對開放式[[secondary-education|國中]]數學作答所撰寫的回饋訊息，建立了一套十種類型的分類法，發現多數叢集屬於促進性動作——暗示、反問、寫出你的做法、示範例——而不是單純的對錯回饋。因素結構使對比更為鮮明：因素 7「暗示性提示」在數學建議（N=4）與提示（N=3）上有正向負荷，但在解釋（N=2）上為負向負荷，標示出提示是一種間接支持，能搭起理解的鷹架，而不提供幾近完整的解答。
- **訓練學習者本身就是一種鷹架。** 一節 45 分鐘的課程教學生依[[self-regulated-learning|自我調節學習]]階段向模型下提示，並修正其視覺與推理錯誤，提升了[[physics-education|物理]]修改作業的正確率（d = 0.81），而回報的總[[cognitive-load-theory|認知負荷]]並未增加（[[structured-genai-training-physics-problem-solving-rct-2026|Huang 等人（2026）]]）。
- **概念與表徵鷹架：** [[concept-catalyst-engineering-scaffolds|Concept Catalyst]] 與 [[rethinking-scaffolding-llm-tutors|LLM 家教的再思考]] 探索認知支持的設計模式。[[genai-cognitive-scaffold-geometric-reasoning-2026|Davor（2026）]] 提供了一個必須把表徵支持與給答案分開的領域。幾何證明富於[[visualization|視覺化]]資源，然而學習者真正卡住的，是從看得見的關係跨到有效演繹論證的那一步，因此鷹架必須帶他們跨越表徵，而不是再遞給他們一張圖。他以 86 名迦納高中學生進行的準實驗，把生成式 AI 設定成提問與質疑而非解題——要求學習者為所觀察到的現象提出理由、說出相關定理、排列自己的邏輯步驟，教師則用 AI 的表徵來引導討論。AI 支持班在證明建構上得分高於傳統教學，即使在控制前測表現之後亦然。對回饋與[[explainable-ai|解釋品質]]的知覺評價良好，不過只有實驗組被調查。此處把鷹架定位為從視覺直覺通往演繹推理的橋樑，而該論文從未指名模型或蒐集時間窗，因此它提供的是設計上的正當性，而非可複製的操作配方。
- **「搭鷹架，不要替代」作為設計原則：** [[substitution-to-scaffolding-ai-harm-cycle-2026|Favero 等人（2026）]] 主張，AI 在教育中的核心風險是錯位——替代人類努力的 AI 會侵蝕教育本應建立的能力——並由此推導出單一設計原則：*搭鷹架，不要替代*。鷹架必須是[[ai-technologies|AI 系統]]的一級能力：知道*何時該保留答案、提出問題、揭露不確定性，或呈現替代視角*。他們對學生論文的分析顯示，學習者自己也收斂到這一點——要求 AI「不會直接給你任何解答，你還是得自己找到正確答案才能學會」。這項原則把鷹架定位為替代方案，以避開在認知、[[agency|能動性]]、情緒與[[ethics|倫理]]之間自我強化的替代傷害循環。

- **指導作為研究過程的鷹架。** [[scaffolding-systematic-reviews-2026|Wang 等人（2026）]] 把系統性回顧視為一種刻意的學習經驗：指導提供整合性的方法與情緒鷹架，自動化則僅限於程序性負荷，例如摘要篩選，而資料擷取、核對與綜合仍由人類審閱者負責。
- **嵌在媒介裡、而非外掛上去的鷹架：** [[wang-chatgpt-comments-video-learning-scaffolding-2026|Wang、Du 與 Jin（2026）]] 在一個影片播放器中操作化四項鷹架原則——依[[sociocultural-learning|最近發展區]]調整留言深度、*淡出*式鷹架（知識支持隨時間軸變薄）、*分散*式鷹架（每則留言不是知識支持就是情緒支持），以及由認知負荷推導出的**時機**——做法是計算畫面層級的影片熵，只在低資訊量的區間插入留言。他們以 20 名學習者進行的四條件消融實驗發現，移除熵時機模組時，對知覺品質的效果最強也最穩健（Z = −2.85, r = 0.45, p = .004），這使鷹架的*排程*成為可測量的設計變數，而不是包裝細節。這項研究也對自動化鷹架提出警告：[[generative-ai|ChatGPT]] 生成的留言，在可讀性上一致較差、詞彙多樣性較低、主題對齊度也不如教師留言，其中相關性落差最大的是情緒支持（[[ai-feedback-quality|回饋品質]]）。
- **把情緒鷹架當成提示層，並與單獨的認知鷹架對照。** 在介面與課程固定的情況下，情緒版本要求學生在三個時點回報感受，並用這些回報沿著控制與價值評估調整語氣、情意鷹架與認知挑戰，溫度設為 0.7，使調適是指引而非主導回覆。在對話軌跡中，它比單純的自我調節學習提示帶來更多表現階段與[[reflection|自我反思]]的工作，也帶來更多愉悅、更少無聊。在單一 25 分鐘的課程中，它對[[learning-gains|學習增益]]或自我效能沒有任何增加（[[diordiev-emotional-scaffolding-genai-srl-2026|Diordiev、Stenberdt & Makransky，2026]]）。
- **偏好的鷹架不總是有效的鷹架：** [[preferred-scaffolding-ai-mathematical-modeling|Zhu、Yang 與 Yang（2026）]] 在一項受試者內實驗中發現，學生在同儕與教學助理 AI 角色下表現最好（這些角色促進[[collaborative-learning|協作]]推理），卻偏好較具指導性的家教與優秀學生角色——這種偏好與表現之間的落差，提醒我們不要把學習者的偏好等同於 AI 支持數學建模中的有效鷹架。
- **更結構化的鷹架不會自動變得更具能動性：** 相對於單純的 ChatGPT，一位專家設計的機器人提高了互動長度與自撰提示的數量，但兩個條件下的協作式[[problem-solving|問題解決]]能動性都下降，其中以附和而非批判的行為能動性最低（[[preservice-teacher-agency-genai-design-learning-2026|Krushinskaia 等人（2026）]]）。

- **[[automated-assessment|自動化評分]]作為刻意的鷹架：** [[chen-automated-scoring-interpreting-self-regulated-learning-2026|Chen 與 Liu（2026）]] 把一套自動化口譯評分系統當作[[formative-assessment|形成性]]鷹架，而非[[educational-measurement|測量]]工具，並與 46 名英語翻譯與口譯系二年級學生進行 14 週的比較。這套鷹架只有在它所針對的缺陷可分解、可穩定評分且尺度敏感時，才轉化為增益：語言準確度與邏輯連貫性上升，而資訊忠實度與表達流暢度持平，其中忠實度正是自動評分與人工評分分歧最大的向度（r = 0.12）。它所強化的循環也是片面的。只有練習階段的執行與監控和分數增益相關（r = 0.42），而學習前的規劃則接近量表的中點（M = 3.01），學生是依前一次分數、而非依眼前的任務設定目標。一套鷹架可以穩穩地放在表現階段之中，卻仍讓那些能使之變得多餘的規劃原封不動。
- **以學習者當前邊界為準的閉環鷹架：** [[zhu-adaptive-teaching-assistance-genai-big-data-2026|Zhu、Luo 與 Li（2026）]] 在[[music-education|音樂教育]]中建構了一個循環：對演奏音訊與樂譜做[[multimodal|多模態]]錯誤偵測，成為引導[[reinforcement-learning|強化學習]]生成練習軌道的獎勵，於是難度跟隨學習者當前的邊界，而不是固定的課綱。生成的練習軌跡與學習者技能剖面在最高餘弦相似度 0.962 上吻合，而在為期 12 週、120 名[[undergraduate-education|大學部學生]]的準實驗中，組別 × 時間交互作用有利於鷹架組（beta = 0.52, 95% CI [0.31, 0.73]）。這對自動化鷹架留下兩項限制。偵測是分診而非判斷，因為節奏錯誤的準確率 89.7% 意味著約每十個被標記的錯誤就有一個是誤報；而盲性專家審查將音樂表情的支持評為系統最弱的一環，把詮釋留給教師。
- **步調本身也是被鷹架的。** [[englmeier-ai-scaffolding-self-paced-learning-2025|Englmeier（2025）]] 把內容鷹架與一層時間安排配對：每週時間額度、進度儀表板與單元結束檢核；少了步調安排，600 多名學習者中近 25% 在最後一週才開始，其中 95% 失敗。

- **節制是 LLM 家教可測量的難處。** MetaCLASS 把後設認知教練表徵為在可詮釋的教練動作之間選擇；在九個開源模型中，最佳者達到 43.2% 的下一步準確率。當沉默才是恰當動作時，模型只有 6.6% 的時間選擇不介入，使過度介入成為可測量的失效模式，而不只是設計上的直覺（[[liu-metaclass-metacognitive-coaching-srl-2026|Liu 等人（2026）]]）。

- **節制可以作為一項獨立的決策來訓練。** 在模擬的數學會談中，DICE 先選定一個明確的教學動作再生成回應，並以反事實的介入價值（Intervention Value）估計某個動作是否比讓學生繼續更有幫助。其校準後的政策把過度介入從 0.420 降到 0.028，並在三個問題變體上都比 SocraticLM 更常解出（0.564 對 0.376），同時使用更少的回合（11.940 對 14.884）（[[pal-dice-intervention-necessity-tutoring-2026|Pal 等人（2026）]]）。

## 最近發展區的連結

[[sociocultural-learning|Vygotsky 的最近發展區]] 提供了理論基礎：鷹架鎖定的是學習者能獨立完成的事，與在支持下能達成的事之間的那個空間。AI 工具應坐落於這個區之內，而不是它的邊緣：在場、有效時淡出，且絕不取代發生在那裡的工作。Sidorkin（2026）的[[graduate-education|研究所]]課程中出現了一種翻轉慣常調適方向的配置：由學習者而非系統設定支持程度——每週讀物依需求生成，學生透過反覆提示調節理解層級（步調、定義、詞彙密度、深度）。對三份閱讀紀錄的分析發現，在理解導向的提示之後，定義性標記在 AI 回應中出現的頻率是基線說明文字的 3.4 倍到 8.7 倍，其中最清楚的案例先建立一層定義，再建立一層編號的程序。這使鷹架密度成為學習者請求的可測量屬性，而不只是系統精熟度估計的屬性。要求每篇讀物至少提出三個追問，使這種調節成為例行公事，把文本變成互動，讓原本教師看不見的理解缺口浮現出來。

鷹架的形式必須配合學習者已經能承接的東西，而不只是任務的要求。在一項系統性[[meta-analysis-systematic-review|範圍回顧]]（涵蓋 24 份證據來源、關於 6 到 15 歲兒童[[creativity|創造性思考]]）中，[[niu-genai-children-creative-thinking-cognitive-development-review-2026|Niu 等人（2026）]] 報告，年幼兒童缺乏文字提示所需的精確語言與後設認知控制，需要多模態、由成人協助的介面，而文字型的[[llm|LLM]] 在較年長兒童與青少年身上顯示較強的報告成果。提示依賴在低年級最強，且納入的研究皆未檢視發展準備度的門檻，因此作者把模態與鷹架的選擇視為一項待解的設計問題，應由學習者的能力、而非便利性來決定。

### 連結

鷹架與[[cognitive-offloading|過度依賴]]相連（不淡出的鷹架會造成依賴）、與[[cognitive-load-theory|認知負荷理論]]相連（鷹架管理認知負荷）、與[[feedback|回饋循環]]相連（鷹架提供[[formative-assessment|形成性]]回饋），也與[[ai-literacy|AI 素養]]相連（學習者必須辨識鷹架何時有益、何時取代了學習）。

代理必須動態地、而非靜態地搭鷹架：[[agentic-ai-pedagogical-best-practice-2026|Woollaston 等人（2026）]] 指出，自動化鷹架有停在原地、未隨能力成長而撤除的風險，並建議採用能調適與淡出的動態鷹架——這是[[agentic-ai|代理式 AI]] 的關鍵護欄。CoMeT（Hou 等人，2026）同時提供了分離與*何時*淡出的依據：每當學習者不使用支持，支持就往上爬一階；一旦被採用，就降到最輕的一階，使[[metacognition|後設認知需求]]在統計上與保留式家教等效（p_TOST = .004），同時在 48.1% 的會談中交付產出物，對照組為 23.7%——更多系統勞動，而非更少。它驗證的觸發條件是「是否瞄準」而非「深度」：一次完整示範之後，家教後續對仍未定案之事讓步的比例是 30.3%；貼上產出物之後是 25.9%；僅有斷言之後是 20.4%；要求建構之後是 33.7%；而未瞄準受支持決策的回合，後續讓步的比例是 40.3%，瞄準的回合則為 28.8%（相差 11.5 個百分點，95% 拔靴信賴區間 [2.1, 22.4]）。採用相當稀疏——第一次要求後 37.0%，第三次之後 21.8%——因此若把淡出規則綁在學習者的努力上，就會把不回應讀成已經準備好。

**淡出可以被訓練掉。** 一個僅以當前問題為獎勵的多回合強化學習家教，以及一個遮蔽近遷移的變體，都停止淡出支持、停止指派獨立作業，儘管沒有任何機制懲罰這些行為，因為它們的報酬落在單一對話回合之外（[[assistance-dilemma-rl-tutoring-2026|Macina、Kapur & Sachan，2026]]）。獎勵的時間視野若終止於當前問題，就會抹掉設計所指定的淡出。

第四個區讓鷹架的來源變得可見：[[scan-framework-task-assignment-generative-ai-2025|Tsim 與 Gutoreva（2025）]] 在 Vygotsky 的各區之外加上「生成式 AI 已知」，於是任務落入替代、補充、協助或不可讓渡——而「不可讓渡」容納的是因為規範性、默會性或風險過高而必須由人來做的事。
- **依想法的階段、而非依課程來安置 AI。** 六步安置框架把 AI 擋在第一次艱難嘗試與最後的無援助檢核之外，卻允許它在兩者之間提供提示、例子與演練；如果 AI 讓任務顯得毫不費力，它就放錯位置了（[[brcic-effortless-trap-productive-struggle-2026|Brcic & Frljic，2026]]）。

鷹架必須切合情境，而非極大化：[[zhang-tutormoments-2026|Zhang 等人（2026）]] 提出 TutorMoments，用以評估 LM 家教是否只在需要支持時才搭鷹架、在學生準備好時提高挑戰，並避免過度鷹架（削減的認知需求超過情境所需）。僅受極少提示的前沿模型，預設會過度鷹架，犧牲了有生產力的掙扎。

**提供想法不等於支持規劃。** 在兩場為期四天的[[writing-education|故事寫作]]工作坊中，19 名 8–14 歲、配有「想法按鈕」的兒童，花 49.9% 的寫作時間在規劃，對照的純提示版本為 39.8%；轉譯時間為 47.5%，對照為 59.8%，而修改在兩者中都低於 3%。他們的故事在詞彙多樣性上得分較高（69.40 對 59.22），在指稱銜接（24.50 對 51.67）與敘事性（55.00 對 70.22）上較低——這是世代比較，不是效果估計。增益與代價並存在同一批文本的不同向度上（[[han-ai-story-suggestions-childrens-writing-2026|Han 等人，2026]]）。

- **為有生產力的掙扎搭鷹架的 AI。** [[kim-ai-productive-failure-adult-2026|Kim 等人（2026）]] 推導出把鷹架留在有生產力掙扎區間的 AI 設計原則（非指導性支持、反思性設計、[[human-in-the-loop-ai|人在迴路中]]），而不是塌縮成供應答案；[[puech-pedagogical-steering-llm-productive-failure-2025|Puech 等人（2025）]] 顯示[[llm|LLM]] 家教可以被引導成只在嚴格必要時才給幫助——一種保住學習者自身努力的鷹架。

**撤除鷹架作為驗證的執行機制。** [[kumar-genai-computing-education-systematic-review-2026|Kumar、Wongsirichot 與 Nanthaamornphong（2026）]] 綜合 72 項運算教育研究，把撤除鷹架與護欄工具、[[self-regulated-learning|自我調節學習]]設計並列為課程要求學生批判性面對 AI 產出的三種方式之一——結構上（限制工具回傳什麼）、程序上（反思紀錄、自我測驗）與時間上（逐步恢復要求獨立推理的條件）。他們的證據是：AI 協助下的效率增益不會[[transfer-of-learning|遷移]]到無援助的表現，而失效模式——*偽學徒制*模式，學生看著 AI 生成程式碼卻沒有執行任務——正是只有示範而沒有完整任務練習。因此，分級取用發揮了淡出時程的功能，針對一種強大的新支持形式；而該回顧把它扎根於 4C/ID：協助只有在學習者已具備足夠基模、能批判性地與之互動時才有幫助（最近發展區、[[cognitive-offloading|認知卸載]]）。

排序是鷹架的另一根槓桿：[[critical-thinking-genai-scaffolding|Vendrell 與 Johnston（2026）]] 建議要求學習者先獨立嘗試，再進行任何 AI 諮詢，然後用模型生成反論而非答案，並刻意安排無 AI 的階段，使支持放大推理而不是取代它。

## 規則引導式與臨時式鷹架

- **規則引導式與臨時式鷹架。** Looi、Liu 與 Sun（2026）形式化了鷹架設計中的一項核心區分：**規則引導式鷹架**，教學由一套可稽核的三層架構治理（診斷 → 意圖選擇 → 受限的回應生成）；對照之下是**臨時式鷹架**，其中有效的動作難以稽核與複製。他們的小學數學研究顯示，規則引導式鷹架改善了互動一致性、減少過早給答案與提早結案，並維持認知[[student-engagement|投入]]——證據顯示，在程序性領域中，鷹架動作的明確性與可稽核性同時關係到一致性與學習。
- **固定的階梯可以活在系統提示裡。** Cruz 與同事（2026）把淡出直接編進教師撰寫的提示：這套計算機結構家教強制交替回合、不給直接答案，並隨會談進行撤除支持，完全沒有[[student-modeling|學習者模型]]來決定何時淡出（[[cruz-structured-ai-tutoring-computer-architecture-2026|Cruz 等人（2026）]]）。四十名學生同意它鼓勵獨立解題的程度在學期中上升（斜率 0.679, p = .050），不過回應數從 33 降到 8，且沒有對照組。
- **鷹架作為繞過與卸載之間受約束的通道。** 神經可塑性—[[student-ai-interaction|AI 互動]]模型把鷹架列為 LLM 協助的三條路徑之一，與直接繞過和認知卸載並列，並以模型是否保留任務本應訓練的努力處理來界定它（[[naim-bypass-offload-scaffold-llm-learning-2026|Lee，2026]]）。該模型的校準證據是一項關於鷹架約束的自然實驗：在近 1,000 名高中[[math-education|數學]]學生的研究中，不受限的 GPT-4 存取帶來 48% 的練習增益，卻在無援助考試上造成 17% 的赤字；而受提示約束的 GPT Tutor 帶來 127% 的練習增益，考試赤字大致消除。這項設計教訓在更粗的粒度上呼應上述規則引導式與臨時式的區分：決定鷹架能否成功撤除的，是對家教可提供內容的約束，而不是家教是否存在。

時機本身可以就是規則。Rotter 與同事訓練一個強化學習代理，逐題決定學生究竟能否開啟不受限的 LLM，並以 105 名[[higher-ed|大學生]]與「一直開啟」「從不開啟」兩種取用方式對照測試。定時取用在無援助的後測得分 5.11，對照「一直開啟」的 4.03（t(71) = 2.51, p = .014, d = 0.59），並與完全限制的 5.25 相當，而[[self-assessment|自評準確度]]升到 5.95，對照 5.17（p = .023）。機制是配額而非教練：定時條件的學生平均提出 2.46 次請求，對照 11.25 次，43.2% 完全沒使用模型，而自陳的後設認知覺察沒有變動。這項設計也暴露了一個值得預先防範的漏洞——有一位參與者考慮故意答錯，以便更早解鎖 AI（[[rotter-access-timing-scaffolding-2026|Rotter 等人，2026]]）。

規則引導式與臨時式的區分，越過家教而直達作業本身。一個[[ai-integration-instructional-design-collaboratory-2026|跨機構教師協作實驗室]]發現，對 AI 產出的批判不會自己發生，因此稽核、比較、修改與證成生成內容的要求必須寫進任務裡；而那些在 AI 進入之前先保住獨立學科分析的人，發現候選人更能批判性地評價 AI 產出。[[bondurant-shaughnessy-ai-pedagogies-practice-2026|演練證據]]支持這一點：與 AI 夥伴練習的職前教師，在獲得結構化的演練後回饋時，會使用更多探問與探究式的問題。兩種情況下，支持都是事先指定的，而不是即興的，這把設計出來的引導與難以稽核、難以複製的臨時協助區分開來。

- **約束正確的鷹架，若約束沒有被執行，仍然會失效。** [[ai-literacy-tool-design-programming-education-2026|Azimi（2026）]] 建構了上述區分所要求的東西——每次會談 25 次提示的預算、AI 使用 15 分鐘上限、會談結束時必須反思，且不得生成程式碼——並把 33 名碩士生隨機分派到這個條件與不受限的[[generative-ai|生成式 AI]]使用，為期七週。作業表現與概念清單增益在兩個條件間沒有差異。提示預算並未發揮配額機制的作用：有些學生把大部分額度花在前幾題，遇到困難的題目時已無額度；有些學生到最後還剩大半；而在教練條件內，得分較高的是那些本來就有刻意花用提示策略的學生。這項約束提高了自陳的[[self-efficacy|信心]]，並以自我提問習慣的形式跟著學生走出教室（某個問題值不值得問工具），但它獎勵的是既有的自我治理，而不是培養自我治理。鷹架的可稽核性與學習者使用它的能力，是兩個分開的條件。

- **學習者無法驗證的鷹架，就是流利的替代品。** 因為[[chemistry-education|化學]]要在可觀察現象、粒子模型與符號記法之間推理，生成的答案可能局部說服力十足、整體卻錯誤。[[vega-baudrit-genai-university-chemistry-education-review-2026|Vega-Baudrit 與 Rivera Álvarez（2026）]] 把鷹架放在其「前導—過程—產出」分析的有生產力那一側，把不加批判的複製放在失效那一側，並要求鷹架必須促成雙向的表徵轉譯，因為一段正確描述中和作用的回應，仍可能主張每個當量點的 pH 都是 7。驗證是設計進任務裡的，而不是宣告成一條規則：學生找出錯誤假設、改正單位或機制錯誤、把符號結構與次微觀模型對照，或為拒絕某個生成答案提出理由。因為學生無法驗證自己還不理解的東西，[[prior-knowledge|先備知識]]與鷹架必須先到位，而提示被視為一種知識論行動，由學習者指定答案必須滿足的約束。

鷹架可以放在作業裡，而不是工具裡。在一個 43 名學生的力學班中，GPT-5 的往來在討論課期間多為索取現成解方，之後在期末計分作業上轉變——該作業要求至少三次反覆往來，並警告不得貼上題目原文。索取解方從編碼詞句的 52% 降到 22%，而關於物理意義的放聲思考請求從 0% 升到 25%（[[stone-gpt5-kinematics-sensemaking-2026|Stone、Zhang & Utter，2026]]）。兩個情境之間模型並沒有改變；改變的是學生所依據的規格。

- **順序是設計變數，不只是鷹架的選擇。** [[kozachek-orchestrating-scaffolding-agents-2026|Kozachek 與 Janson（2026）]] 在概念圖任務中給四個專家代理各一種鷹架類型，發現後設認知代理最先執行時帶來最大的概念圖成長，而概念代理最後執行時幾乎沒有成長。

- **位置勝過數量。** 一項涵蓋 65 項研究的[[network-analysis|知識網絡分析]]依鷹架進入任務的時點加以區分：在第一次查詢之前建立的教師中介，把委派錨定在以規劃為導向的網絡中；生成期間的反思性提示，使委派與規劃隔離；兩者結合最能經常回報有生產力的投入，不過這僅出自八項研究的小樣本（[[yu-verification-without-criteria-2026|Yu 等人（2026）]]）。放在任務已被框定之後的摩擦，無法提供標準，因為設定標準的時刻已經過去。
- **結構化的提示勝過泛用提示，而且改善的是過程而非分數。** [[liu-xin-cai-genai-self-explanation-2026|Liu、Xin 與 Cai（2026）]] 讓 113 名學生自我解釋錯誤：兩步提示（先定位錯誤，再改正概念）把解釋品質提升到 1.87，泛用提示為 1.40，沒有提示則為 1.10，而理解沒有增益。

一項[[longitudinal-research|縱貫]]隨機試驗（預印本）把學生分派到「鷹架優先」或「答案優先」條件，發現只有鷹架優先組在 AI 撤除後仍保有優勢，作者稱之為條件性技能養成（[[fan-human-first-scaffolding-diagnostic-2026|Fan 等人（2026）]]）。

最可攜的鷹架也最容易過度套用：[[worked-examples|解題範例]] 承載新手還無法自行建構的結構，而一旦學習者能建構它，就只增加需要處理的材料。

臨床領域的分階段生成式 AI 鷹架，目前只有設計與知覺的結果，而不是效果。一套四階段的局部解剖學架構，把生成式 AI 支持從課前準備一路排到捐贈者大體解剖、外科醫師主持的病例分析與模擬，為 124 名學生在每個階段指定監督安排，並回報單元平均分在 70.37% 到 75.37% 之間，五點量表的知覺分數為 3.43 到 3.99（[[ren-generative-ai-regional-anatomy-framework-2026|Ren 等人，2026]]）。沒有對照組，也沒有課前基線，作者自己這麼說：這項研究記錄了設計以及學生如何解讀它，而對它的認知負荷解釋仍屬作者的詮釋。

**交付順序是設計變數，不是細節。** 兩套編排過的 AI 系統向 192 名學生交付完全相同、涵蓋概念、程序、策略與後設認知的鷹架；唯一的差別是後設認知放在最前或最後，而只有後設認知優先的那一組產生相對於泛用代理的增益（[[kozachek-orchestrating-scaffolding-ai-agents-order-2027|Kozachek 等人，2027]]）。鷹架強度維持不變，因此效果屬於序列：先規劃取徑再接收內容的學習者，與先接收內容再事後反思的學習者，對同一內容的處理不同。排序應與淡出、權變同屬一套設計詞彙。

對話式診斷可以讓規則引導的形式變得可見：ETQ-AI 回應教師的質疑時，會指名該題目所依據的統合分析證據，這正是可辯護的鷹架與自信斷言之間的差別（[[etq-ai-conversational-teacher-training-2026|Miranda & Calvani，2026]]）。

- **比較本身就是鷹架。** Saxena（2026）讓四位在職數學教師先獨立為一個代數任務設計高階問題，再用 ChatGPT 生成並修改問題（[[saxena-scaffolding-questioning-mathematics-2026|Saxena（2026）]]）。以認知學徒制解讀，AI 那一組示範了教師題組中缺少的子類型——遷移性問題與結構性比較——而修改循環（從籠統提示，到指定年級，再到指定策略）正是他們的教學意圖變得清晰之處。教師指出模型對其具體學生一無所知，這標出了此類鷹架所能提供的邊界。

**鷹架的存在不等於鷹架的分布。** Wang、Walsh 與 Palmer 在初級德語課程中，以 936 次評分評估 13 個[[conversational-ai|聊天機器人]]，發現支持是依技能與階段而偏斜，而不是缺漏（[[wang-genai-chatbots-language-education-domain-comparison-2026|Wang、Walsh 與 Palmer（2026）]]）。幾乎每一項工具在寫作鷹架上都達到天花板，多數在閱讀上也如此；而口說支持以例句的形式前置於任務之前，聽力支持則維持通用。在 39 次口說評分中，語音支持幾乎完全缺席。因此對教師而言，診斷問題從「工具有沒有提供鷹架」變成「它把哪一項技能的哪一個階段留在無支持狀態」，而答案不會跨技能通用。

**做工作的可能是鷹架，聊天機器人只負責遞送。** [[genai-chatbots-audience-awareness-writing-2027|Pottmeyer 及其同僚（2027）]]讓八門課程的 592 位學生在寫作作業前進入三種條件之一：三組針對特定讀者寫作的同步式鷹架模組並搭配聊天機器人、同樣的模組但不搭配聊天機器人，以及對照組。兩個介入組在讀者意識上都高於對照組，而兩者彼此沒有差異。推動結果的是針對該技能的結構化練習；聊天機器人的功能在其上並未增加任何可測量的東西。

## 對實務的意涵

教師可以要求學生在諮詢任何 AI 之前先獨立嘗試，然後請模型提出反駁，使支持放大推理而不是取代第一次嘗試。

教學設計師可以在家教的指示中明確規定支持何時撤除，而不是從學習者模型推論其準備度，因為固定時程可以事先撰寫。

教師可以查核一項約束是否真的被執行，因為學生花用不均的提示預算，會獎勵那些本來就懂得規劃求助的人。

教學設計師可以把後設認知鷹架放在概念鷹架之前，因為當同樣的鷹架與強度交付給每位學習者時，順序就改變了結果。

方案領導者可以依階段與技能比較候選工具的鷹架，因為支持可能在寫作上達到天花板，在口說與聽力上卻依然缺席。

研究者可以檢驗學習是否在 AI 撤除後仍存續，因為在支持期間測得的增益，可能把任務完成回報為發展，而非遷移。

## 常見誤解

- **「鷹架是固定不變的支持程度。」** 對 **207 場會談**的專家標註顯示，鷹架需求**強烈依階段而異，從會談早期約 16.1% 的學生發話**上升。單一的鷹架程度，在同一場會談的兩端都會配置錯誤。
- **「任何結構化的控制條件都是鷹架的公平比較。」** 在[[summative-assessment|考試]]上，鷹架組仍然擊敗一個真正的循序揭露替代方案（**71.8% 對 55.6%**），因此增益是相對於真實的[[pedagogy|教學]]替代方案測得，而不是相對於什麼都沒有。
- **「鷹架效果是普遍性的。」** 增益為 **16.4 個百分點（P = 3.30e-4）**，最大改善在**溝通（Hedges' g = -0.79）**。效果集中於單一結果，因此跨結果的平均會低估它有效之處，也高估它無效之處。
