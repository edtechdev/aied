---
title: 網路分析
created: "2026-12-09T04:04:59-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/network-analysis"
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
technology: [knowledge-graph, learning-analytics]
confidence: high
methods: [network-analysis, research-methods-aied]
connected_concepts: [learning-analytics, knowledge-graph, meta-analysis-systematic-review, student-modeling, student-engagement, collaborative-learning, metacognition, ai-literacy, scaffolding, feedback]
connected_articles: [caeai-response-length-ai-ethics-education-2026, penny-transition-network-analysis-efl-writing-2026, tracing-genai-literacy-interaction-patterns, hao-human-ai-collaborative-problem-solving-cognition, misiejuk-cognitive-offloading-prompting-2026, youtube-frames-chatgpt-education, agency-gap-ai-writing, synthetic-educational-data-structural-fidelity-2026, dang-human-ai-collaboration-competency-2026, saqr-transition-network-analysis-framework-2025]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **網路分析** —— 一類[[research-methods-aied|研究方法]]，把實體（人、概念、行動或代碼）建模為**節點**，並以代表關係或轉移的**邊**加以連接，再分析所得網路的結構與動態，以揭示頻次計數或成對比較所看不見的模式。在教育中的 AI 研究裡，網路分析用來描繪[[learners|學習者]]與 AI 工具之間的互動模式、建模知識或論述元素如何共現，並追蹤行為的時間序列。它包含幾種彼此不同的變體——**認識論網路分析**（ENA，建模代碼／構念的共現）、**社會網路分析**（SNA，建模人與人之間的關係），以及**轉移網路分析**（TNA，建模狀態的時間序列）——每一種都以不同方式操作化「學習即連結」。（[[tracing-genai-literacy-interaction-patterns|Chen 等人（2026）]]）（[[penny-transition-network-analysis-efl-writing-2026|Woollaston 等人，2026]]）（[[misiejuk-cognitive-offloading-prompting-2026|Misiejuk 等人，2026]]）

## 值得思考的問題

- 當你在教育情境中聽到「網路分析」，腦中浮現什麼畫面——學生之間的友誼圖、概念之間的連結，還是別的東西？這些與單純計算某件事發生了幾次，有何不同？
- 假設你想知道學生是否真的會處理 AI 寫作工具給的回饋，而不只是取得答案。為什麼「他們點了幾次」這種指標，可能漏掉一連串行動（例如修訂迴圈 vs. 聊天迴圈）才能說出的故事？
- 三種變體都很重要：認識論、社會與轉移網路分析。在還不知道細節的情況下，你能猜出研究下列問題時該用哪一種嗎：(a) 人們如何協作、(b) 學生推理中哪些概念會共現、(c) 學習者如何隨時間在狀態之間移動？
- 研究者發現，高素養與低素養的學習者使用同一個 AI 工具，卻產生非常不同的推理網路結構。這對「用單一平均分數評估 AI 工具」這件事說明了什麼？
- 「密度」與「中心性」等網路指標，描述互動是隨機的，還是圍繞樞紐組織起來的。一個以某位學習者為中心的組織化網路，何時是良好協作的徵象——又何時是問題的徵象？

## 引言

網路分析方法共有一個核心前提：連結的結構——不只是它們存在與否或出現頻率——本身帶有意義。它們不問「X 發生了多少」，而是問「元素如何連結，而這種連結性揭示了關於[[metacognition|認知]]、[[collaborative-learning|協作]]或學習過程的什麼？」這使它們在教育中的 AI 領域格外有價值，因為研究者日益想理解學習者與[[student-ai-interaction|AI 互動]]的*過程*（學習者如何穿梭於[[feedback|回饋]]、對話與修訂之間），而不只是產出（最終分數、錯誤率）。

## 研究中使用的變體

- **認識論網路分析（ENA）** —— 文獻中最常見的變體（約 24 篇文章討論）。ENA 建模論述或活動片段中代碼或構念的共現，產生的網路顯示哪些概念、技能或認識論行動在特定情境中傾向於相互連結。它用來比較不同群體（例如高素養 vs. 低素養學習者、人類 vs. AI 協作者）如何組織其認知。（[[tracing-genai-literacy-interaction-patterns|Chen 等人（2026）]]）（[[hao-human-ai-collaborative-problem-solving-cognition|Hao 等人，2026]]）
- **ENA 也描繪[[teacher-role|教育者]]的能力談話。** 對紐西蘭 Aotearoa 24 位高等教育教育者的訪談應用認識論網路分析，建模七個 HACC 向度之間的連結，發現首席教育者的網路在第一軸上與資深教育者（U = 10.00, p = .04）及早期職涯教育者（U = 7.00, p = .01）有顯著差異（[[dang-human-ai-collaboration-competency-2026|Dang 等人（2026）]]）。
- **社會網路分析（SNA）** —— 建模人（學習者、教師、代理人）之間的關係，以揭示協作結構、影響力、中心性與社群。適合研究[[collaborative-learning|協作]]與同儕學習。（[[misiejuk-cognitive-offloading-prompting-2026|Misiejuk 等人，2026]]）
- **轉移網路分析（TNA）** —— 把離散狀態（例如輔導會話中的學習者行動）的時間序列建模為有向網路，量化在狀態之間移動的機率。TNA 用來揭示學習者與 AI 互動中的行為迴圈、路徑與採納動態。（[[penny-transition-network-analysis-efl-writing-2026|Woollaston 等人，2026]]）

這些不同於**[[knowledge-graph|知識圖譜]]**——後者是用來表徵並推理事實的資料結構（本體／三元組儲存），而不是研究過程或關係結構的分析方法。

## 網路分析在教育中的 AI 研究裡

網路方法在整個證據基礎中被用來回答聚合指標無法回答的問題：

- **打開學習者與 AI 互動的「黑箱」。** TNA 揭示*過程*——學習者使用 AI 工具時走過的行為迴圈與路徑（例如 [[conversational-ai|聊天機器人]] 鷹架的 [[writing-education|寫作]] 中，「修訂迴圈」vs.「聊天迴圈」）——而不只是最終產出。（[[penny-transition-network-analysis-efl-writing-2026|Woollaston 等人，2026]]）
- **比較群體之間的認知結構。** ENA 顯示不同群體如何以不同方式連結構念——例如 [[metacognition|後設認知]] 在人機協作中如何與委派 vs. 人類推理共現，揭示不同的協作模式。（[[hao-human-ai-collaborative-problem-solving-cognition|Hao 等人，2026]]）
- **追蹤 AI 素養與互動特徵。** 對互動日誌做 ENA，可辨識 [[llm|LLM]] 使用的不同模式（迭代式策略精煉 vs. 線性指令），區分學習者的 [[ai-literacy|熟練度]] 與發展。（[[tracing-genai-literacy-interaction-patterns|Chen 等人（2026）]]）
- **分析論述與框架。** ENA 被應用於 [[qualitative-research|質性]] 與 [[multimodal|多模態]] 資料（例如教育中 [[generative-ai|ChatGPT]] 的 YouTube 框架），以揭示公共或學科論述的結構。（[[youtube-frames-chatgpt-education]]）
- **補充 [[self-report-measures|自我報告]] 與成品指標。** 因為網路方法使用觀察到的行為資料，能揭露學習者所聲稱與實際所做的落差——這是回饋採納文獻中反覆出現的發現。

- **圖結構作為驗證量，而非描述性摘要。** [[synthetic-educational-data-structural-fidelity-2026|Inoue 與 Yasutake（2026）]] 追蹤 β0——在固定歐氏閾值下，學習者每週鄰近圖的連通分量數——以檢驗合成群體是否重現真實群體；他們偏好這個量，因為它僅由圖本身決定，不像模組度最大化那樣需要最佳化或隨機種子，且當七分之一到三分之一的學習者獨自落在一個分量時仍有定義。

## 方法學考量

- **編碼是基礎。** 所有網路變體都依賴把原始資料（發話、事件、關係）可靠地編碼為離散節點／代碼；以 LLM 為基礎的自動編碼日益普遍，但需要人工驗證（例如 TNA 研究中的 Fleiss' κ 為 0.70–0.71）。（[[penny-transition-network-analysis-efl-writing-2026|Woollaston 等人，2026]]）
- **把編碼者一致性當作持續檢查，而不是一次性的統計量。** [[preservice-teachers-noticing-ai-simulations-2026|Galiç 等人（2026）]] 以 Krippendorff's α = .803 編碼 304 則覺察陳述，並在研究過程中監測一致性，每當合併 κ 低於其 .85 的再校準閾值（在第 18 與 27 個案例）就重新編碼有爭議的陳述，到第 36–51 個案例時已無需再校準。重點在於這個序列：只在最後測量信度，會讓早期的轉移模型建立在編碼者漂移之上，而那些每週轉移模式正是該研究的發現。
- **網路層級指標總結結構。** 密度、互惠性、集中化與入／出強度描述互動是隨機的，還是圍繞「重力」樞紐組織起來的，以及交換的互惠程度。
- **群體差異需要統計比較。** 卡方檢定或置換檢定用來確立觀察到的網路差異（例如依熟練度）不是偶然。[[caeai-response-length-ai-ethics-education-2026|Shao 等人（2026）]] 顯示，虛無模型必須配合文本而建。在與二十位混合學科 [[higher-ed|研究生]] 的案例討論中，規模 3 的共同詞彙佔比從 5.2% 升至 8.0%，而內容詞元降至約其閱讀後水準的 0.65 倍。整體詞袋置換檢定會把這個上升判為顯著；他們的長度條件化詞元置換檢定則不然（Q6 p = .62, Q7 p = .15）。
- **在解讀其網路之前先驗證工具。** [[alatoai-ai-learning-environments-self-regulation-2026|Alatoai 與 Alshahri（2026）]] 以完整的量表發展流程建構 45 題的 AI-STEM-MLCS——專家內容效度比、先探索性、後驗證性因素分析（CFI = 0.983, RMSEA = 0.019）、McDonald's ω 為 0.888–0.905，以及兩週重測 ICC 為 0.751–0.900——之後才以探索性圖形分析建模四個向度。從一個節點是未經驗證量表分數的網路推導結構，正是這個順序要防範的情況；作者並把沙烏地特定的驗證指名為該結構可移轉性的邊界。
- **謹慎解讀。** 節點粒度（例如粗粒度的「聊天」節點）可能掩蓋意圖；自動分類帶有若干模糊性；橫斷面網路結構不能確立因果。
- **揭露聚合所隱藏之物的網路。** [[genai-social-annotation-epistemic-network-analysis-2026|Pan 等人（2026）]] 發現，以生成式 AI 標註的班級成績與投入都高於對照班，接著依中位表現切開實驗班，顯示增益並未共享：高成就組在其標註中發起 60.7% 的回饋請求，低成就組為 34.0%，後者停留在自我指涉的迴圈中（群體分離在 ENA X 軸顯著，U = 25.00, p = 0.01）。設計教訓是：一個群體層級的效果可以概括兩種不同的互動結構——而這兩組是原封不動的班級，因此該比較指認了模式，卻未將其歸因於因果。
- **共詞與共作者叢集記錄的是出版實務，不只是智識親近性。** [[bulut-technology-supported-formative-assessment-2026|Bulut（2026）]] 警告，書目計量的中心性與叢集反映哪些場次、語言與區域被索引，因此一個領域的地圖並不是對它的中立測量。

## 實務意涵

1. **偏好過程方法，而非只看成品的指標。** 要評估 AI 工具是否支持學習，應以序列／網路方法建模學習者實際如何投入（採納、對話、修訂），而不是只依賴最終分數。
2. **用 ENA 比較認知結構。** 當問題是不同學習者或模式（人類 vs. AI）如何組織其推理時，ENA 提供共現網路的直接、視覺化比較——這項技術很適合[[student-modeling|學生建模]]，用以呈現學習者如何連結概念。
3. **驗證自動編碼。** 面對大型日誌資料集，以 [[llm|LLM]] 為基礎的分類很強大，但在解讀網路結構之前，必須對照人工編碼檢查（並報告評分者間一致性）。
4. **把環境視為系統。** [[learning-environments-as-systems|學習環境作為系統]] 使用網路方法，把「部分與互動」的圖像操作化到各個層級。
5. **為差異化而設計。** 網路分析經常顯示，*同一個* AI 工具在不同學習者子群中產生不同的互動模式——這有助於適性設計，而不是一體適用的評估。

## 模擬協作對話的 ENA 驗證

- **以 ENA 驗證模擬對話。** Fang（2026）應用認識論網路分析，評估微調後的 LLM [[agentic-ai|代理人]]是否重現真實協作[[problem-solving|問題解決]]對話的結構。他把模擬的鄰接向量與實證網路相比，報告 ENA 距離為 0.17——落在虛無分布的 95 百分位閾值之內，置換檢定 p 值為 0.65——顯示 ENA 作為[[quantitative-research|量化]]檢核的能耐，可用來檢驗論述之生成式[[simulation|模擬]]的保真度，並與 ENA／SNA／TNA 在教育研究中的其他應用並列。

## 常見誤解

- **「網路分析因為是計算性的，所以客觀。」** **編碼是基礎**：所有網路變體都依賴把原始資料（發話、事件、關係）可靠地編碼為離散節點，而自動編碼的定義繼承自設定它們的人。[[visualization|視覺化]]看起來像是自然浮現的結構，其節點卻是詮釋性的選擇。
- **「網路結構的改變本身就自動是學習增益。」** 在與**二十位混合學科研究生**的案例討論中，**規模 3 的共同詞彙佔比從 5.2% 升至 8.0%**，而**內容詞元降至約其閱讀後水準的 0.65 倍**。兩項結構指標朝相反方向移動，因此「網路改變了」還不是一項發現，除非你說出是沿著哪項指標改變、以及為何重要。
- **「共享更多詞彙意味著更好的協作。」** 共同詞彙佔比上升，同時內容詞元多樣性下降，與趨向更小詞彙集的收斂一致。共識與窄化在結構上相似，這就是為什麼該指標需要它據以計算的內容。
