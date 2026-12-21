---
title: 教育測量
created: "2026-12-09T03:26:58-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/educational-measurement"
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
foundations: [ai-literacy]
technology: [educational-nlp, knowledge-tracing, learning-analytics]
assessment: [assessment-validity, item-response-theory, psychometrically-aware-ai]
connected_faqs: [ai-literacy-evidence, evaluating-ai-interventions-methods, choosing-and-testing-educational-ai-models, checking-whether-educational-ai-works]
confidence: medium
connected_concepts: [interpreting-and-applying-aied-research, item-response-theory, assessment-validity, psychometrically-aware-ai, knowledge-tracing, student-modeling, educational-nlp, learning-analytics, ai-ed-evaluation, ai-assisted-educational-research, automated-assessment, limitations-in-aied-research, ai-literacy, technology-acceptance-model, self-efficacy, benchmark, self-report-measures, motivation, student-engagement]
connected_articles: [acceptance-ai-english-tools-2026, age-tiered-ai-literacy-guidebooks-2026, ai-empathy-scale-psychometric-evaluation-2026, ai-literacy-assessment-misalignment, ai-literacy-heptagon-2026, ai-scoring-language-bias-physics, ai-writes-code-student-writes-model-2026, assessing-student-drive-framework-2025, assessing-teachers-ai-literacy-measurement-tools-2026, assessment-latent-structure-human-llm-2026, bayesian-consensus-irt-item-banks-2026, bloom-taxonomy-llm-item-classification-2026, causal-modeling-competency-assessment-2026, chang-ai-cognitive-offloading-scale-2026, competent-generative-ai-use-measures-review-2026, cvengros-grading-handwritten-chemistry-ai-2026, edubehaviors-auditable-coding-educational-dialogues-2026, el-salvador-ai-tutoring-selection-claim-2026, genai-srl-l2-writing-scale-2026, guo-ai-literacy-developmental-paces-2026, human-in-the-loop-ai-scoring-national-assessment-2026, icap-cognitive-engagement-llm-agents, jin-glat-genai-literacy-assessment, know-when-to-trust-ai-scoring-reliability-2026, lau-critical-thinking-ai-use-scale-2026, llm-benchmark-secondary-science-topics-2026, llm-difficulty-calibration-programming-exams-2026, llm-item-difficulty-prediction, mental-health-literacy-students-llms-2026, multimodal-item-parameter-estimation-2026, personalized-neural-cognitive-architecture-search-2026, proiqa-math-item-quality-assessment-2026, questionnaire-teachers-genai-uses-validation-2026, razavi-powers-item-difficulty-llm-2026, roe-assessment-twins-2026, same-construct-same-conclusion-self-report-vs-performance-2026, semantic-variability-llm-conversation-assessment-2026, student-llm-use-ai-question-difficulty-data-science-2026, studentbench-ai-human-tutoring-gre-2026, synthetic-educational-data-structural-fidelity-2026, tassilova-ai-anxiety-scale-russian-2026, teacher-education-ai-literacy-sdt-2026, worden-foundationalassist-knowledge-tracing-dataset-2026, xiong-ai-educational-measurement-review-2026, genait-genai-literacy-test-high-school-2026, brziak-llm-coding-srl-strategies-2027, buchholtz-b-aimt-math-teachers-ai-beliefs-2026, ahmed-instrument-human-evaluation-genai-educational-2026, kayadibi-quantifying-perception-student-success-generative-2026]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **教育測量**——用於量化並驗證學習及其構念的心理計量理論與方法——貫穿[[item-response-theory|項目反應理論]]、[[knowledge-tracing|知識追蹤]]與[[assessment-validity|評量效度]]。[[llm|LLM]] 時代迫使測量必須調和古典心理計量學與新的 AI 生成反應流：自動評分、AI 預測難度與[[multimodal|多模態]]軌跡，都必須對照既有的測量原則加以驗證，才能保住信度與效度。

## 值得思考的問題

- 一個 LLM 預測某道試題很簡單，但實證測驗資料顯示學生覺得它很難。你會[[trust|相信]]哪一方，而什麼能說服你去相信機器的估計？
- 教育測量是把對學習的觀察轉化為站得住腳的[[quantitative-research|量化]]主張。當 AI 批改一篇作文或為某個作答評分時，「分數」是否自動就是一項測量——還是必須先驗證某些東西？是什麼？
- 有些[[research-methods-aied|研究]]指出，評量工具對人類與對 LLM 測量的可能不是同一件事——潛在結構出現分歧。如果構念在人類與 AI 之間確實不同，這對 AI 生成的分數或難度評定意味著什麼？
- AI 能以空前的規模評分、生成試題並預測難度。「更多的測量」是否等於「更好的測量」？是什麼讓一個分數既可靠又有效，而當測量由生成式模型執行時，這些標準還守得住嗎？
- 基準與 AI 生成的分數如今無所不在。在你把某項 AI 評量當成學習者真實理解的證據、而不只是個數字之前，你需要看到什麼？

## 引言

教育測量是一門把關於學習的觀察——作答、行為、分數——轉化為站得住腳的量化主張的學科。它涵蓋構念界定、試題與測驗設計、量尺化、信度與效度。在[[ai-education|教育中的 AI]]裡，測量問題無處不在：一個[[benchmark|基準分數]]測到的是我們以為的東西嗎？AI 生成的分數可靠且有效嗎？AI 預測的試題難度與實證估計的難度一致嗎？

## 研究中的教育測量

- **AI 十年來對該領域的重塑：** [[xiong-ai-educational-measurement-review-2026|Xiong 與 Li（2026）]]以效率–增強–轉型架構描繪 AI 在三個時期（[[formative-assessment|形成性]] 2015–2018、擴張期 2019–2022、生成式 2023 至今）的影響，範圍涵蓋 AI 用於評分與[[automated-question-generation|試題生成]]、心理計量建模、評量創新與歷程資料，以及[[bias-mitigation|公平性]]／倫理／平權。他們主張建立一個整合測量理論與 AI 方法的新典範，並在人–[[student-ai-interaction|AI 互動]]的脈絡中重新概念化構念——而這正是[[assessment-latent-structure-human-llm-2026|潛在結構比較]]以實證方式探查的同一道界線。
- **AI 預測的難度與校準：** [[llm-difficulty-calibration-programming-exams-2026|LLM 難度校準]]與[[llm-item-difficulty-prediction|試題難度預測]]用 LLM 估計試題難度，而這些估計必須對照心理計量估計加以驗證（見[[item-response-theory|項目反應理論]]）。[[razavi-powers-item-difficulty-llm-2026|Razavi 與 Powers（2026）]]為這個前提補上一項大規模的 K-5 檢驗。在 5,170 道以 Rasch IRT 模型校準的數學與閱讀試題中，GPT-4o 的零樣本難度評定與真實難度呈中度至強相關（數學 r = 0.83、閱讀 r = 0.81），但在各年級間並不平均，且在 K 與 1 年級並不優於以年級平均數構成的虛擬變數迴歸模型。以特徵為基礎的做法——把 LLM 擷取的認知與語言特徵餵入樹狀模型——相關係數最高達 r = 0.87，其中年級與字數是最強的預測因子。這項研究同時說明了 AI 預測難度作為測量輸入的潛力與限制，並為測驗專業人員提供一套實用的七步工作流程。
- **只有難度，沒有區辨力。** [[worden-foundationalassist-knowledge-tracing-dataset-2026|Worden 等人（2026）]]以 2,548 道數學試題的 IRT 真值評估四個前沿模型：它們在相對難度上達到 68.6%，但在判斷區辨力時低於隨機水準，似乎把兩者混為一談，且在答對的題目上預測正確的比率為 85.4%，在答錯的題目上僅 12.6%。

- **當生成的難度標籤測不到難度。** 一項對 311 道實際部署的 LLM 生成試題所做的構念效度稽核發現，生成的難度標籤與其共同生成的 Bloom 層級相關達 ρ=0.90，但與實證難度（古典測驗理論的 1−p 指標）相關僅 ρ=0.06。選項長度的方向相反（ρ=−0.18）——這是一個「標籤即表面形式」的結果，為上述 AI 預測難度的樂觀解讀劃下界線（[[student-llm-use-ai-question-difficulty-data-science-2026|An 與 Wang（2026）]]）。
- **合成基準的測量品質取決於其生成流程。** 一套以三位 LLM 評審組成的小組、且在試題生成期間沒有任何[[human-in-the-loop-ai|人類監督]]所建構的題組，呈現出薄弱的試題層級品質；由於試題完全為合成，作者呼籲在把分數讀成測量之前，先與人工編修的試題進行比較（[[llm-benchmark-secondary-science-topics-2026|Schroeder 等人（2026）]]）。
- **分類標籤不能預測試題行為。** 在 265 道數學試題中，預設的 Bloom 層級解釋了難度變異的不到 5%（ε² = .043），對區辨力則毫無解釋（Kruskal–Wallis H = 0.54，p = .77）；同時 [[llm|LLM]] 分類與專家編碼者的一致程度僅達尚可（Cohen's κ = .22），並把試題拉向應用／分析層帶（[[bloom-taxonomy-llm-item-classification-2026|Altaweel 與 Moussa（2026）]]）。
- **判斷生成試題要看解題路徑，而不是措辭。** 把每道試題經查核的推理樹編碼進去，使表現比第二佳的方法在概念評量上提升 7.5%、在難度估計上提升 6.3%、在能力評量上提升 19.5%；在後者中，零樣本基線把一道依循範本的試題誤標為「推理」，並把一道幾何試題標為「知識」（[[proiqa-math-item-quality-assessment-2026|Tong 等人（2026）]]）。
- **AI [[assessment|評量]]中的心理計量意識：** [[psychometrically-aware-ai|具心理計量意識的 AI]] 是「AI 評量應與測量理論對齊」的標準——經過校準、對不確定性有意識，並保住效度（見[[automated-assessment|具信心意識的 AI 評量]]）。
- **精熟標籤是被建構出來的，不是被觀察到的。** 當診斷需要真值時，[[personalized-neural-cognitive-architecture-search-2026|Jia 與 Dong（2026）]]透過一套效度控制程序來建構它——[[curriculum-design|課程]]概念圖、經講師審查的知識點對應，以及收斂的評量證據——而不是直接轉換行為軌跡；其診斷與教育心理學家的一致度為 Cohen's kappa 0.78，優於 IRT 的 0.65。
- **自動評分與效度：** [[ai-scoring-language-bias-physics|AI 評分與語言偏誤]]與[[multimodal-item-parameter-estimation-2026|多模態試題參數估計]]檢視自動評分與多模態資料如何影響測量品質。
- **效度架構：** [[assessment-validity|評量效度]]與[[educational-nlp|教育自然語言處理]]提供驗證 LLM 測量所需的標準與工具。
- **潛在結構比較：** [[assessment-latent-structure-human-llm-2026|Strugatski 等人（2026）]]把教育測量延伸到 LLM 情境，檢驗評量工具對人類與 LLM 是否呈現*相同的因素結構*。他們以 EFA、因素一致性與重抽樣證明，LLM 與人類的潛在結構在[[chemistry-education|化學]]與量化推論工具上系統性地分歧，意味著所測量的構念在不同群體間有所不同——這是在假定人類的效度證據可移轉到 AI 之前必須做的檢查。
- **以同一批對話逐字稿得到的評分者間答案。** [[ober-persistence-pedagogical-agent-dialogues-2026|Ober 等人（2026）]]以八種 LLM 設定與兩位人類編碼者重新編碼相同的對話輪次，發現自我一致性（Cohen's kappa 0.865–0.890）遠高於人–LLM 的一致性（kappa 0.000–0.419）。持續性則顯現了盛行率悖論的作用：在 kappa 0.043–0.426 下的一致率為 78.23%–92.41%，在占多數的「無代碼」類別上的高一致，遮蔽了對罕見陽性個案的分歧。
- **AI 作為帶有可測量誤差的評分者：** [[cvengros-grading-handwritten-chemistry-ai-2026|Cvengros 與 Kortemeyer]]在概括化理論與 Kane 論證式效度的架構下，把 AI 給定的分數視為帶有多重誤差來源（試題、執行、任務）的易錯觀察。對一份 296 名學生的手寫普通化學考試所做的信度分析顯示，*總分*在五次 AI 執行間高度穩定（ICC(A,1) = 0.967、Kendall's W = 0.959、60 分中的 95% 重複性係數 5.33），試題層級的穩定性則較低（ICC(A,1) = 0.836）。非系統性誤差在加總時部分相互抵消（一種 Spearman–Brown 聚合效應，把總分一致度提升到 R² = 0.91），而一個斜率小於 1 的小幅正向截距則揭示出「膽小的評分者」式的分數壓縮偏誤。這把多次執行的平均與聚合作為測量設計決策，並促使在信任自動化測量之前，先採用對照[[item-response-theory|IRT]] 風險校準的信心篩選，作為效度的防護。
- **模型版本是一項測量條件。** [[semantic-variability-llm-conversation-assessment-2026|Hao（2026）]]發現，在四個 LLM 中，同一模型內的答覆相似度（0.715–0.795）持續高於模型間的相似度（0.443–0.604），因此為某一次部署建立的評分論證，不會自動移轉到它的後繼版本。

- **虛無結果不構成等價的證據，除非它有界。** StudentBench 以兩項單側檢定，針對 ±0.25 個合併標準差的界線，檢驗合併的[[intelligent-tutoring|AI 家教]]是否與專家真人家教相當，而不是檢定差異是否存在；其報告的調整後差異為 -0.58 個百分點（90% CI [-2.18, 1.03]）——正是這個選擇，把一個檢定力不足的虛無結果變成等價的主張（[[studentbench-ai-human-tutoring-gre-2026|Northcutt 等人（2026）]]）。

- **能隨新資料擴充、而不必重跑全部歷史的校準：** [[bayesian-consensus-irt-item-banks-2026|Jewsbury 等人（2026）]]面對 AI 試題生成的營運後果——題庫比傳統題庫更大、更稀疏、更新更頻繁，而每次更新都重配所有累積的作答資料既昂貴，也可能超出可用記憶體。他們的*共識校準*把各自獨立校準的季度期間結合起來：以逐次抽樣的穩健 Haebara 連結，把每個期間的後驗抽樣對映到共同的量尺（使連結的不確定性得以傳遞，而不是被當成固定的轉換）。再以高斯後驗的乘積聚合，從中減去每個期間*估計出的階層式*先驗，並重新置入共識先驗。在四個期間的 Duolingo English Test 營運資料上，聚合結果在後驗平均數（難度 r = .998、對數區辨力 .991）與標準差（r = .970 與 .920）上與合併單次執行的基準相符，而殘餘的分布不足為 0.91–0.98（共識／合併標準差比，跨曝露三分位）。這種分布不足集中在最稀疏的試題三分位，也就是先驗過度計數影響最劇之處。測量上的教訓有兩層：估計出的先驗不能以平行貝氏運算的標準子集先驗手法處理；而後驗的*離散程度*——適性選題與評分所消費的不確定性——與後驗平均數一樣，都是校正的目標。

- **只憑兩個已公布數字辨識系統的離散程度：** [[el-salvador-ai-tutoring-selection-claim-2026|Restrepo Morales 等人（2026）]]指出，[[learning-gains|成就]]分布的標準差可單從已公布的摘要統計量還原——平均數，以及達到固定精熟切分點以上的學生比例——因為在分布假設下 σ = (c − μ) / z(1 − p)。套用到 PISA 2025 薩爾瓦多（[[math-education|數學]]平均 346，12.28% 達到 420.07 的 level-2 切分點以上），推得的 σ 為 63.8（閱讀 76.8、科學 63.8），遠低於國際基準 100，符合一個被壓在量尺底部的分布應有的樣貌。三項估計來自彼此獨立的數字配對，且相差約在 13 點以內，是一項溫和的內部一致性檢查。達到 Level 2 的比例對每個 PISA 體系都有報告，並支撐 SDG 4.1.1 指標，因此這項辨識不需要微觀資料。同一篇論文也以三種方式報告同一項數學差距，來展示效果量的分母問題——129 點、1.29 個國際標準差，或 2.02 個薩爾瓦多分布自身的標準差——其論點是：除以自身樣本離散程度的標準化效果量，不能合法地跨研究比較。

## 測量工具

教育測量的一項核心功能是**工具**的開發、驗證與使用——也就是把構念操作化的具體量表、測驗與編碼方案。文獻記錄了範圍廣泛、用於 AI 教育構念的工具，可依其測量什麼與其測量方法來分類。

### AI／生成式 AI 素養工具

AI 素養是工具覆蓋最豐富的構念。存在兩大類：**表現本位測驗**（客觀、較不易受自我報告偏誤影響）與**自我報告量表**（主觀，捕捉知覺到的能力）。第二類的取捨正是[[self-report-measures|自我報告測量]]的主題：自我報告能便宜地觸及態度與知覺，但無法承載關於能力或行為的主張，而當平行的自我報告與表現測量相比時，存在 40% 的高估落差。

- **表現本位（客觀）測量。** 旗艦是[[jin-glat-genai-literacy-assessment|GLAT（生成式 AI 素養評量測驗）]]，這是一份 20 題的多選題工具，建立在涵蓋四個向度（知道與理解、使用與應用、評估與創造、[[ethics|倫理]]）的 25 個概念藍圖上，並以 CTT + 2PL IRT 在 355 名學生上驗證（RMSEA = 0.03、CFI = 0.97、α = 0.80、ω = 0.81）。關鍵在於，GLAT 分數能預測 AI 輔助的任務表現，而自我報告不能——這是**表現本位測量優於自我報告**在 AI 素養上的證據。[[ai-literacy-assessment-misalignment|Zhang 等人，2026]] 的相關研究量化了自我報告與表現本位 AI 素養之間的落差（教師高估約 40%），而[[tracing-genai-literacy-interaction-patterns|Chen 等人（2026）]]追蹤實際的學生–AI 互動模式，而不依賴回報的使用情形。
- **群體精確度，不等於個別分類。** GenAIT 的 18 個題項在 7,432 位愛沙尼亞[[secondary-education|高中]]學生上符合三參數 IRT 模型，但條件信度在第五百分位降到 .55。其分數也與自陳的 LLM 使用呈負相關：一般使用為 −.16，學校使用為 −.19（[[genait-genai-literacy-test-high-school-2026|Puppart、Laak 與 Aru，2026]]）。
- **測量教師做什麼，而不只是知道什麼。** 一項 486 位教師的驗證產出了一份六向度工具，用於教師在教育上使用生成式 AI——管理、素材製作、評量、賦能、多元與動機——確認使用是多向度的，儘管自我報告無法承載關於課堂實務的主張（[[questionnaire-teachers-genai-uses-validation-2026|Pérez-Montesdeoca 等人（2026）]]）。
- **[[discipline-specific-aied|領域特定]]的 AI 素養。** [[teacher-education-ai-literacy-sdt-2026|Chiu 等人（2026）]]發展[[teacher-role|教師]]的 AI 素養測量，立基於[[self-determination-theory|自我決定理論]]架構（382 位教師，經因素驗證）；[[conceptualizing-preservice-teachers-ai-readiness-2026|Reyes-Rojas 等人（2026）]]測量職前教師的[[teacher-ai-competency|教師 AI 準備度]]，取徑為智慧型 [[tpack|TPACK]]；[[ai-literacy-career-adaptability-business-2026|Testa 等人（2026）]]評量學生的 AI 準備度與[[career-development-and-readiness|職涯適應力]]，場域為[[business-education|商業教育]]；[[llm-critical-thinking-teamwork-review|Martínez-Peláez 等人（2025）]]回顧用於 LLM 支持的批判性思考與團隊合作成果的工具。延伸到教育者測量，教師 AI 素養量表（TAILS）把 ED-AI 架構的六個向度操作化，專門測量[[teacher-education|語言教師教育]]中的 AI 素養（經因素分析驗證），填補了以學生或一般使用者為對象的評量所留下的缺口。

### 態度、接受度與動機工具

- **科技接受度。** 扎根於 TAM/UTAUT 的工具測量知覺有用性、易用性與使用行為意圖。見[[technology-acceptance-model|科技接受模型]]及其在[[acceptance-ai-english-tools-2026|Wu 等人（2026）]]（AI 輔助[[language-learning|英語學習]]工具，跨學科／能力組別的心理計量驗證）與[[tian-genai-learning-adoption-pathways-2026|生成式 AI 採用路徑]]中的應用。
- **自我效能與動機。** [[self-efficacy|自我效能]]工具與動機量表（例如以 SDT 為基礎的[[agency|自主]]／勝任／關聯測量，見[[teacher-education-ai-literacy-sdt-2026|Chiu 等人（2026）]]）捕捉 AI 使用的動機前因與後果。這些連結到[[student-engagement|學生投入]]與[[prior-knowledge|先備知識]]的測量。
- **專題式學習的知覺。** Zhu 與 Kong（2026）發展並驗證一份脈絡扎根的 AI [[project-based-learning|專題式學習]]量表（AI-PBLS），測量學生在 AI 素養課程中以 AI 進行[[problem-solving|問題解決]]時對 PBL 的知覺（在 1,027 位[[secondary-education|中學]]與大學學生上進行 EFA 與 CFA，其中 446 份完整）。其 SEM 應用則展示賦能與倫理意識如何中介 PBL 到滿意度的關係——這是一份穩健的工具，用於評量 AI 應用中知覺到的 PBL 經驗。

### 評量品質與效度工具

- **自動評分與[[rubrics|評分規準]]工具。** [[harmogen-ai-assessment-rubric-generation|HARMOGEN-R]] 生成評量規準；[[ai-assisted-instructor-supervised-grading-feedback|Cruz 等人（2026）]]對照詳述式[[feedback|回饋]]準則評估 AI 評分品質；[[ai-assessment-scale-reform|Perkins 等人，2026]]探討 AI 如何顛覆傳統評量量尺。
- **強化效度的設計。** [[roe-assessment-twins-2026|評量雙生子]]把一項易受[[generative-ai|生成式 AI]]影響的任務，與一項評量相同成果但較不易受影響的對等任務配對，並在 Messick 的六股效度證據上描繪威脅。
- **以協助程度切分成果空間。** 一項測量方案把**模型作者身分**——學習者（而非系統）在多大程度上原創了一件作品的領域層級內容——界定為四面向、四層級的構念，並報告在 24 項受稽核的研究中，幾乎全部都測量了 AI 可用時的表現，而無一測量撤除後的表現（[[ai-writes-code-student-writes-model-2026|Gousopoulos（2026）]]）。
- **言談與投入編碼。** [[icap-cognitive-engagement-llm-agents|Do 等人，2026]]把 [[icap-framework|ICAP]] 架構延伸為一套 7 點認知投入編碼方案，比較人工標註（κ = 0.906–0.998）與 LLM 標記（κ = 0.541–0.609）——這是一項測量工具研究，顯示自動編碼仍落後於受訓的人類。自動編碼也正透過[[prompt-engineering|脈絡感知提示]]推進：它對脈絡依賴建模，並融合認知與社會能力，從歷程資料編碼[[collaborative-learning|協作問題解決]]技能，表現優於強基線——使大規模、即時評量成為可能，同時回應人工編碼的勞力密集問題。
- **技能擷取。** [[principal-trait-analysis-human-ai-skills-2026|McNichols 等人（2026）]]以主特質分析推導人機協作中的「技能」——一種資料驅動的協作能力測量。

### 測量方法本身很重要

證據反覆顯示，一個構念**如何**被測量會改變結論。自我報告的 AI 素養與表現本位測量差異極大（[[ai-literacy-assessment-misalignment|Zhang 等人，2026]]）；LLM 對投入的標註與受訓人類的編碼分歧（[[icap-cognitive-engagement-llm-agents|Do 等人，2026]]）；而人類與 LLM 之間的潛在結構也不同（[[assessment-latent-structure-human-llm-2026|Strugatski 等人，2026]]）。因此嚴謹的工具驗證——信度、結構效度、外部／預測效度——不是形式，而是可信的 AI 教育證據的基礎，並連結到[[assessment-validity|評量效度]]與[[psychometrically-aware-ai|具心理計量意識的 AI]]。一項近期的素材層級研究顯示，一個簡單的接受度主張背後有多少驗證工作。[[age-tiered-ai-literacy-guidebooks-2026|Wang、Chuang 與 Wu（2026）]]對兩份分齡 AI 素養指南採用了折半設計（在發展樣本上做 EFA，在保留的另一半上做 CFA）。他們報告 KMO = .820、解釋變異量 67.3%、可接受的學生配適（CFI = .943、RMSEA = .059、SRMR = .059）、組合信度 .84 至 .90，以及跨版本的測量恆等性。接著他們記錄了工具吃緊之處：HTMT 值高達 .950，以及一個受約束的遊戲性–意圖相關，其是否已達完全相關必須另行檢定。他們對差異試題功能的補充檢驗，正是這類主張所需的誠實典範：恆等性成立，但年幼學生之間低變異的作答型態，使得在排除這些受測者後某一組間差異轉弱，而論文把這一點與主要結果並列報告，而不是取而代之。

[[assessing-student-drive-framework-2025|Oliveira 等人（2025）]]展示了一套新穎歷程測量的驗證順序：把學生的生成式 AI 互動日誌對照一份 35 個次類別的分類架構評分，評分者間一致性僅達中度（Cohen's κ = 0.44），但與作文分數相關 r = 0.54，為這項新測量提供了收斂支持。

- **一致性係數是樣本的性質，而分數是共同的產物。** 一項對 60 篇行銷貼文的自動評分驗證，報告 LLM 的絕對一致性 ICC(2,1) 為 .435、規則加 LLM 混合法為 .266、確定性規則為 .091，不確定性以 2,000 次寫手叢集拔靴樣本估計，MAE 為 6.28–17.22 分。加入研究者撰寫的錨點後，評分者間一致性由 .338 提升到 .902，顯示這些估計多麼強烈地取決於參照集合（[[automated-scoring-marketing-posts-agreement-2026|Li, 2026]]）。一項對[[physics-education|物理]]基準的專家重評稽核，在工具層級提出互補的論點：受稽核的退回中有 95.20% 是基準或評分者的錯誤，而不是模型失靈，因此一個測得的分數必須被報告為題庫、評分規準與評分者共同的性質（[[frontier-models-physics-benchmark-audit-2026|Ansari 等人，2026]]）。
- 所選的個案提供了信度係數所除以的變異。五位講師在以英語授課（EAP）標準化會議中用同一份[[rubrics|評分規準]]批改五份答卷，得到的組內相關係數為 0.935，但這些答卷是被挑選來涵蓋整個分數範圍的。答卷平均分從 36.8 到 78.4，而評分者平均分落在 51.4 到 55.4 之間，評分者平方和（49.04）相對於答卷平方和（5832.64）微不足道。一個集中於量尺中段的同批學生，會讓同一批評分者幾乎沒有變異可除，因此係數描述的與其說是工具，不如說是樣本（[[wang-wang-ai-generated-rubrics-eap-assessments-2026|Wang 與 Wang，2026]]）。

**信度有一部分可從模型本身還原。** [[know-when-to-trust-ai-scoring-reliability-2026|Organisciak 與 Acar（2026）]]在超過 20,000 份替代用途測驗（Alternative Uses Test）的作答上，評估三項對 LLM 評分的低成本升級：讀取模型自身的 token 層級信心、以其前 n 個預測分數取機率加權平均而非單一最佳猜測，以及跨模型集成。每一項都改善了與人類分數的一致性（最佳配置下相關係數由 r = 0.781 升至 0.823，RMSE 由 0.599 降至 0.498），而他們的診斷定位出單次評分的一項特定失靈：模型表達的信心與其正確性呈負相關（β = −0.602）。這是測量方法的結果，而不是模型的結果——同一個模型，以不同方式評分，就是更可靠的測量工具——它與行銷貼文研究的一致性證據並列。

一項針對自我調節學習研究中 LLM 編碼的驗證，使一致性與效度的區分具體化。Brziak 等人（2027）讓三名受訓評分者與五個 LLM 對 147 名在職成人的書面情境回答中的 14 個策略類別進行編碼；這些模型在重複執行中高度一致，卻僅與人類編碼中等程度吻合，而五個模型中有四個對問題解決表現的預測與人類編碼大致相當（[[brziak-llm-coding-srl-strategies-2027|Brziak 等人，2027]]）。作者把這一結果視為對可擴展質性測量的支持，而非模型編碼可以取代人類判斷的證據。

一篇 2026 年對 33 份教師 AI 素養工具的評鑑，顯示工具發展在何處成熟、何處不然。[[assessing-teachers-ai-literacy-measurement-tools-2026|Zainal、Mohd Matore 與 Maat（2026）]]依一份改編自 COSMIN 與 Terwee 等人（2007）的決策矩陣為這些工具評級，發現內部一致性是最強的領域（33 份中有 28 份為 A 級，84.8%），公平性最弱，僅五份工具（15.2%）報告了測量恆等性或差異試題功能證據。結構效度很強，24 份工具（72.7%）透過 CFA、PLS-SEM 或 IRT 建模達到 A 級，但內容效度多半依賴[[qualitative-research|質性]]審查，有 21 份工具（63.6%）因缺乏量化的專家同意統計量而列為 B 級。

- **一份名義上五向度的 AI 焦慮量表，實質上是單向度的。** 23 題、八向度的 AIAS 在 877 名[[undergraduate-education|大學部學生]]中未能複現其結構後，保留的 20 題版本產生雙因子 ωH = .875，相對於 ωtotal = .954（比值 .918），各特定因素的 ωHS 落在 .166 至 .407（[[tassilova-ai-anxiety-scale-russian-2026|Tassilova 等人，2026]]）。釋放一個截距即翻轉了一項跨國比較的正負號，這使該對比變成不確定，而不只是有偏。

自動化試題選取可以縮短工具而不重塑它：對合併的兩波樣本（N = 305、342）進行蟻群最佳化，得到一份 12 題的短版，在每個向度上與全量表相關 r = 0.910–0.944，不過每個向度兩題涵蓋的內容範圍較窄（[[genai-srl-l2-writing-scale-2026|Wang、Zhang 與 Zhang（2026）]]）。

- **為 AI 特定構念驗證一份量表。** [[chang-ai-cognitive-offloading-scale-2026|Chang（2026）]]走過[[cognitive-offloading|認知卸載]]的驗證順序：26 個候選題項縮減為 20 題，涵蓋三項功能（5 題記憶、10 題輔助、5 題思考），研究 1 在 N = 665 上報告 KMO = 0.965 與 χ²(325) = 8904.89（抽題前）。研究 2 在 N = 1,123 上配適二階模型，CFI = 0.951、TLI = 0.944、RMSEA = 0.047、SRMR = 0.036，CR 0.840–0.906、AVE 0.501–0.570、α = 0.944，一個月重測 0.937（n = 99）。跨性別的完全純量恆等性成立，ΔCFI ≤ 0.001。限制屬於同一個說法的一部分：未報告 CVI、未報告 HTMT，也未報告潛在因素相關，因此區辨效度與內容效度是被主張的，而不是被證明的。一階三因素模型的 SRMR 為 0.158，相對於單因素模型的 0.051，且數個題項指標的是對依賴的態度，而不是行為。

效標問題是多數 AI 工具卡關之處，而一份最近的量表展示了以任務為本的證據長什麼樣。[[lau-critical-thinking-ai-use-scale-2026|Lau 等人（2026）]]在六項研究、1,341 位成人中發展出一份 13 題測量，在高階因素下確認三個因素，跨性別維持恆等性，並報告一週重測係數 .70、兩週 .65。其中值得複製的是效標研究：一項 GPT-4o 事實查核任務，證據分為存在、破損、不相關或缺失，依真實性判斷的正確度評分，而分數較高者能在沒有可用證據時做出更好的判斷。

### 工具參考表

上述記錄的工具，其差異與其說在構念，不如說在它們能作為證據支持什麼。此表把主要條目對映到其格式、背後的驗證，以及每一項無法承載的主張。

| 工具 | 構念與範圍 | 格式 | 背後的驗證 | 無法告訴你的事 |
| --- | --- | --- | --- | --- |
| GLAT | 生成式 AI 素養：知道與理解、使用與應用、評估與創造、倫理 | 20 道多選題，依 25 個概念藍圖 | 355 名學生，古典測驗理論與 2PL IRT，α = 0.80 | 同樣的分數在另一門課或另一個群體是否意味同一件事 |
| AIL-SAQ | 小學生的 AI 素養 | 15 題自我報告，4 至 6 年級 | 335 名學生探索性因素分析、579 名驗證性因素分析，α = .934 | 已展現的能力，因為是學生自己報告 |
| SAIL | 三個領域、四個鷹架層級的 AI 素養 | 德爾菲法導出的架構 | 專家共識 | 一個分數：此架構可組織教學，但沒有經驗證的切分點 |
| AI 素養七邊形 | 四個對齊 Bloom 層級的七個向度 | 概念架構 | 構念對映 | 關於學習者的任何事，直到有人建題並加以驗證 |
| TAILS | 語言教師在 ED-AI 向度上的 AI 素養 | 經因素分析的量表 | 語言教師教育中的因素分析 | 能否移轉到其他科目的教師 |
| 教師生成式 AI 使用問卷 | 教師教育使用的六個向度 | 486 位教師的驗證 | 確認使用是多向度的 | 課堂裡發生什麼，這是自我報告無法承載的 |
| CTAIU（AI 使用中的批判性思考） | 查核、理解 AI 的動機、對負責任 AI 的反思 | 13 題 | 六項研究、1,341 位成人，含聊天機器人事實查核效標任務 | 它是否在 AI 素養測量之外另有增益，作者並未檢驗 |
| TAM 與 UTAUT 工具 | 知覺有用性、易用性、使用意圖 | 問卷量表 | 跨科技的長期複現紀錄 | 實際觀察到的使用，因為意圖與行為會分歧 |

## 對實務的意涵

評量設計者可以把 AI 生成的難度標籤當作一個假設，在用它來組裝試卷之前，先對照實證試題統計量加以校準，因為等級排序並不能確立絕對難度。

評量設計者可以依據查核過的解題路徑來評估生成的試題，而不是依據其措辭或指派的層級，因為題目標籤可能追隨的是其生成器，而非實證難度。

研究者可以在假定來自人類樣本的效度證據能移轉到 LLM 群體之前，先執行潛在結構比較，因為當受測者改變時，因素結構未必保持不變。

教師可以把自動分數報告為題庫、評分規準與評分者共同的產物，並說明三者中哪一項經過查核，因為該分數描述的是整個組合，而不只是學習者。

行政人員可以在自動評分影響高風險決策時要求多次評估執行並聚合結果，同時保留信心篩選作為防護，因為執行層面的誤差在加總時可能部分抵消。

課程設計者可以避免依據自陳量表設定精熟切分點，並在做出分班決定前要求一項表現測量，因為自我評分無法確立學習者能做什麼。

## 議題與限制：測量可能遺漏或弄錯的地方

教育測量很有力，但也會出錯。理解它的失靈模式，對於批判性地閱讀 AI 教育證據至關重要——也才能辨識出某個看似學習增益或構念主張，其實可能是測量的產物，而非真實效果。

- **信度的限制。** 測量從不完全可靠；誤差變異始終存在。當工具的內部一致性或重測穩定性偏低時，觀察到的差異可能是噪音。在 AI 情境中，新的失靈模式會加重這一點：LLM 生成的回覆可能獲得很高的機器一致性，卻與人類評分分歧（[[icap-cognitive-engagement-llm-agents|Do 等人，2026]]），而自動評分可能*內部*一致卻系統性地錯誤——有精確度而無效度。AIEd 研究的[[limitations-in-aied-research|測量限制]]把不可靠的工具記錄為一項橫貫性的弱點。

- **把不確定性編碼為錯誤，混淆了兩種失靈。** 在一份 30 題的心理健康知識測驗中，正確性評分把*不知道*計為不正確，然而在某一個事實上，67.3% 的學生選擇了它，而 60.6% 的模型回覆是正面錯誤——強制的對／錯格式無法區分不確定性與錯誤信念（[[mental-health-literacy-students-llms-2026|Richter 等人，2026]]）。
- **人類評分者設定了實務上的天花板。** 一項在烏拉圭[[human-in-the-loop-ai-scoring-national-assessment-2026|*Acredita EB*]]的大規模驗證發現，人類評分者的一致本身就為 AI 評分設定了實務天花板。在十位專家獨立評閱 50 篇文本的情況下，沒有任何一個評分規準題項達到與共識全體一致，最分歧的評分者通常低於 80% 一致率，而最佳者超過 90%，且一個幾乎所有回答都滿足的嚴重偏態題項，其 Cohen's Kappa 僅為輕微或尚可。因此作者是拿一個本身就不完美的參照標準來評判自動分數——十位評分者、多數回答只有單一營運分數，以及數個落在慣例 70% 可接受區的題項——這對任何建立在單一評分者營運標籤上的測量主張都是一項警示。
- **非自我報告的測量並不是正確的那一個。** 一項對 51 組同構念配對的兩階段回顧發現，41.2% 得出不一致或混合的結論，並主張測驗、評定與軌跡彼此異質，而不是效標標準，各自都需要自己的效度論證（[[same-construct-same-conclusion-self-report-vs-performance-2026|Fan 等人（2026）]]）。
- **效度——測錯了東西。** 效度追問的是工具是否測到它宣稱的構念。常見的失靈包括**構念代表性不足**（一份只取樣技術知識、漏掉倫理的 AI 素養測驗）與**構念無關變異**（一個獎勵閱讀流暢度而非目標技能的題項）。[[ai-scoring-language-bias-physics|AI 評分與語言偏誤]]顯示表面特徵——語言、措辭、風格——如何以與預期構念無關的方式驅動自動分數。[[assessment-validity|評量效度]]是防範這些威脅的護欄。

- **量表可能回傳預期的因素數，卻沒有測到預期的構念。** [[ai-empathy-scale-psychometric-evaluation-2026|Kang、Lee 與 Kang（2026）]]從一份 42 題的 [[empathy|AI 同理心]]量表中保留了六個因素，但題項並未還原六個預期的子因素——親社會意圖未形成任何因素——因此該結構被呈現為暫定的。
- **自我報告的落差。** 自我報告測量捕捉的是*知覺到的*能力，而不是實際能力。證據反覆顯示自我報告的 AI 素養與表現本位測量差異極大（[[ai-literacy-assessment-misalignment|Zhang 等人，2026]]，教師高估約 40%），且自我報告無法預測真實的 AI 輔助表現，而表現測驗可以（[[jin-glat-genai-literacy-assessment|GLAT]]）。依賴自我報告的測量可能系統性地高估構念，並掩蓋真實的技能落差。
- **合併估計很脆弱。** 一篇 2026 年的結構化回顧只合併同樣本的主觀–客觀 AI 素養相關（N = 2,765），得到 r = .055（Hartung-Knapp 95% CI [−.047, .156]）；在 k = 3、異質性估計量彼此不一致、且一項研究承載 77.2% 權重的情況下，它無法設定精熟切分點（[[competent-generative-ai-use-measures-review-2026|Verí（2026）]]）。
- **無法跨群體移轉的構念。** [[assessment-latent-structure-human-llm-2026|Strugatski 等人]]顯示評量工具對人類與 LLM 可能具有*不同的因素結構*——意味著同樣的題項在不同群體間可能測不到同樣的潛在構念。即使在人類內部，在某一群體（例如西方、資源充裕的[[higher-ed|高等教育]]）驗證的工具也可能無法推廣到其他群體（[[global-south]]），這是 AI 教育測量可推論性上的一項顧慮。
- **測量可能遺漏什麼。** 一些對 AI 教育學習最核心的構念，正是最難測得好的——因此也最容易被工具遺漏或扭曲：
  - **歷程與策略。** 標準的成果測量捕捉的是學習的*產品*，而不是*歷程*。它們可能漏掉學生實際如何與 AI 互動——[[cognitive-offloading|過度依賴]]、未經反思的接受，或批判性查核。[[tracing-genai-literacy-interaction-patterns|Chen 等人（2026）]]正是因為自我報告與成果測驗會漏掉這些動態，才使用互動軌跡。一項神經歷程測量延伸了這個方向：[[seeing-cognitive-representations-eeg-reconstruction|Su 等人（2026）]]從 EEG 重建影片畫面，發現答對題目的語意相似度高於答錯題目（M = 71.43、SD = 4.61 對 M = 62.30、SD = 5.91，p < .001）。K–12 AI 素養稽核是這個缺口的一個乾淨例子：在 Guo、Ali 與 Wong 的回顧中，九份經驗證的工具沒有一份捕捉歷程——三份是以項目反應理論分析的多選知識測驗，其餘是以古典測驗理論分析的自我報告量表（[[guo-ai-literacy-developmental-paces-2026|Guo 等人，2026]]）。
  - **縱貫與持久學習。** 單一後測可能顯示 AI 協助下膨脹的表現，卻漏掉持久、無輔助知識的侵蝕（[[genai-performance-vs-learning|表現–學習落差]]）。單一時點的測量可能對學習產生主動的誤導。
  - **公平與取用。** 假設裝置／連線取用一致、或以優勢樣本建立常模的工具，可能遺漏——或系統性地低估——[[equity-in-ai-education|資源不足]]的[[learners|學習者]]的能力，把取用落差誤歸為能力落差。
  - **[[affective-computing|情意]]與動機狀態。** 投入、動機與自我效能常以自我報告測量，因而承襲上述的自我報告落差；它們可能捕捉不到驅動學習的情境化、瞬時動態。
- **自動化測量可能自信地出錯。** 高機器信心與不透明評分的組合，是 AI 時代的一項獨特風險：LLM 評分者或標註者可能產出高度自我一致卻系統性偏誤的分數，而嚴謹的外觀（大 N、高的 LLM 間一致性）可能掩蓋失效度。[[ai-ed-evaluation|AIEd 評鑑]]與[[psychometrically-aware-ai|具心理計量意識的 AI]]架構正是解方——要求在信任自動化測量之前，先具備校準、對不確定性的意識與效度證據。

總而言之，教育測量可能**遺漏**它沒有取樣到的東西（歷程、持久性、取用、情意），也可能**弄錯**它取樣不佳的東西（自我知覺、表面特徵、跨群體構念）。因此，閱讀 AI 教育的研究發現，不只要問測了*什麼*，還要問*如何*測——以及工具有可能未能捕捉什麼。

- **可稽核的編碼把定義錯誤與模型錯誤分開。** EduBehaviors 把一個構念分解為可分別標註的觀察行為，加上一條明確的聚合規則，使審查者能看出是哪一項證據產生了某個標籤，並在規則變更後重新推導標籤，而不需要新的模型呼叫；它在 Teacher TalkMoves 上達到 macro-F1 0.673，與直接[[llm|LLM]] 提示相當（[[edubehaviors-auditable-coding-educational-dialogues-2026|Bernado 等人，2026]]）。

## 連結

教育測量是[[item-response-theory|項目反應理論]]、[[assessment-validity|評量效度]]、[[knowledge-tracing|知識追蹤]]與[[student-modeling|學生建模]]的基礎。它連結到[[learning-analytics|學習分析]]（學習資料的測量）、[[educational-nlp|教育自然語言處理]]（語言的測量）與[[psychometrically-aware-ai|具心理計量意識的 AI]]（與測量理論對齊的 AI）。其效度與信度顧慮支撐[[ai-ed-evaluation|AIEd 評鑑]]以及該領域的[[limitations-in-aied-research|測量限制]]。就它所測量的構念而言，它與[[ai-literacy|AI 素養]]、[[technology-acceptance-model|科技接受模型]]、[[self-efficacy|自我效能]]、[[motivation|動機]]與[[student-engagement|學生投入]]交會。
- **支持性介入的因果建模（2026）：** 一套結構因果建模程序把教育評量從聯想式的項目反應理論信念更新，推進到介入與反事實推理（例如提示的效果），其結構方程由專家以純邏輯資訊引出——並以義務教育階段的演算法技能任務為例說明（[[causal-modeling-competency-assessment-2026|Mangili 等人，2026]]）。

**評分規準是測量規格，而不是圍繞它的文書作業。** PReMISE 主張，同一個 LLM 評判者以兩份不同的評分規準為條件，就是兩個不同的評量者；他們並在四個人類偏好語料庫與六個規準來源上，就結構適足性、信度、偏好契合與對抗穩健性稽核各套規準（[[roy-premise-rubrics-llm-judges-2026|Roy 等人，2026]]）。沒有任何來源在每個軸度上領先：最佳的評判者間一致性為 alpha = .58，而各項穩健性數值普遍偏低。因此，一個評判者報告的正確率意義有限，除非先把它被賦予的評分規準當成待驗證的工具。

## 常見誤解

- **「模型能估計試題難度。」** 四個前沿模型對照 **2,548 道數學試題的 IRT 真值**評分：它們在**相對難度上達到 68.6%**，但在絕對校準上**低於隨機水準**。排序與校準是兩種不同的能力，而評量設計需要的是第二種。
- **「分類標籤能預測試題有多難。」** 在 **265 道數學試題**中，預設的 Bloom 層級解釋了**難度變異的不到 5%**。用 Bloom 層級為試題貼標籤，幾乎無法告訴你有關其實證難度的任何事。
- **「試題品質可從其措辭判斷。」** **判斷生成試題要看解題路徑，而不是措辭**：把每道試題**經查核的推理樹**編碼進去，使表現以一定的幅度超越第二佳的方法。攜帶訊號的是推理結構，而不是表面文字。
