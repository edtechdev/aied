---
title: 項目反應理論
created: "2026-12-09T04:20:46-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/item-response-theory"
source_updated: "2026-12-16T03:20:22-05:00"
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
technology: [knowledge-tracing, student-modeling]
assessment: [assessment-validity, educational-measurement, psychometrically-aware-ai]
confidence: medium
connected_concepts: [educational-measurement, assessment-validity, knowledge-tracing, student-modeling, psychometrically-aware-ai, adaptive-learning, automated-assessment, intelligent-tutoring]
connected_articles: [unified-irt-framework-question-tutoring-dialogue-2026, explaining-question-difficulty-natural-language-2026, item-writing-flaws-irt-difficulty-2026, causal-modeling-competency-assessment-2026, assessment-latent-structure-human-llm-2026, assessing-quality-ai-generated-exams-field-2025, jin-glat-genai-literacy-assessment, llm-item-difficulty-prediction, llm-psychometric-calibration-cdp, llm-difficulty-calibration-programming-exams-2026, multimodal-item-parameter-estimation-2026, huang-interpretable-knowledge-tracing-2026, irt-human-genai-mcq-responses, razavi-powers-item-difficulty-llm-2026, cvengros-grading-handwritten-chemistry-ai-2026, process-grounded-language-cognitive-diagnosis-2026, bayesian-consensus-irt-item-banks-2026, assessing-teachers-ai-literacy-measurement-tools-2026, studentbench-ai-human-tutoring-gre-2026, llm-benchmark-secondary-science-topics-2026, dunn-measurement-meets-machine-learning-interpretability-2026]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **項目反應理論（IRT）** —— 一族心理計量模型，透過建模[[learners|學習者]]能力與答對每道試題的機率之間的關係，從作答反應估計潛在能力。IRT 建模試題難度與區辨力，使測量精確度與適性測驗得以實現。在 AI 時代，IRT 在 [[llm-item-difficulty-prediction|Wang 等人（2026）]]與 [[llm-psychometric-calibration-cdp|Zhou 等人（2026）]]中與 [[llm|LLM]] 相遇：AI 預測並校準試題難度，可能提升測量精確度，並回饋[[adaptive-learning|適性學習]]。

## 值得思考的問題

- 項目反應理論把能力與試題難度視為從作答型態共同估計而得，而不是把原始測驗分數當作測量值。兩位答對題數相同的學生，其能力實際上可能如何不同？
- IRT 讓你能在共同量尺上比較學習者，並估計每個人的精確度。為什麼知道一道試題的難度與區辨力，可能比只知道學生是否答對更重要？
- 一項研究使用 IRT 的個人配適統計量，在多重選擇測驗上區分人類與 AI 生成的反應——把 AI 的反應標記為「異常」。同一套評估學習的測量機制，如何也能監管學術誠信？
- [[research-methods-aied|研究者]]用 IRT 驗證 AI 生成的考試題目在難度與區辨力上是否與專家撰寫的題目相當。如果 AI 寫出一道「看起來」不錯的試題，為什麼仍必須對照配適後的 IRT 參數做實證校準？
- 當 AI 預測並校準試題難度時，如果模型的難度估計未對照真實學生的作答資料加以驗證，可能出什麼問題？
- IRT 與適性測驗及知識追蹤相連——用你的作答來選擇下一個要問什麼。從每一次作答估計你的能力，如何讓測驗變得更短、更精確，而不是只是更長？

## 引言

IRT 把能力（θ）與試題參數（難度、區辨力，有時包括猜測）視為從作答型態共同估計而得，而不是把原始分數當作測量值。這使得在共同量尺上比較學習者、適性選題，以及估計每個人的精確度（而非整體精確度）成為可能。

## IRT 如何在研究中呈現

- **AI 預測的難度：** [[llm-item-difficulty-prediction|LLM 試題難度預測]]使用語言模型估計試題難度，而這些估計必須對照實證配適的 IRT 參數加以驗證。
- **心理計量校準：** [[llm-psychometric-calibration-cdp|LLM 心理計量校準]]讓以模型為基礎的評量與以 IRT 為基礎的測量對齊，使 AI 生成的反應得以保住測量特性。
- **知識追蹤與學生建模：** IRT 與[[knowledge-tracing|知識追蹤]]和[[student-modeling|學生建模]]密切相關——這些模型隨時間追蹤學習者的知識——共享同一個目標：從可觀察的反應估計不可觀察的學習者狀態。

- **從 LLM logits 讀出的 IRT 量。** [[huang-interpretable-knowledge-tracing-2026|Huang 等人（2026）]]從下一個 token 的 logits 中擷取學生能力 θ = z^GOOD − z^BAD 與家教回合難度 d = z^HARD − z^EASY，並把它們結合在一個 1PL Rasch 預測器中，使以對話為基礎的知識追蹤變得可解釋（QATD2k 上準確率 64.29%、AUC 65.25）。
- **與試題同一量尺的對話子任務。** [[unified-irt-framework-question-tutoring-dialogue-2026|Duan 等人（2026）]]把[[intelligent-tutoring|家教]]在對話中途提出的子任務改寫為獨立試題，並將它們置於同一個共享的 1PL IRT 量尺上，其難度來自題目文字，並以「掙扎後給鷹架」與「推向嚴謹」兩種動作作為難度排序的監督。
- **貝氏階層式現場驗證：** [[assessing-quality-ai-generated-exams-field-2025|《評估 AI 生成試題》]]使用貝氏階層式 2PL IRT 模型（以預試錨題把 1,686 名學生置於共同的 θ 量尺上），顯示 AI 生成的題目在難度與區辨力上與專家撰寫的標準化考試題目相當——這是一項大規模示範，說明 IRT 可作為[[automated-question-generation|自動化試題生成]]的驗證骨幹。
- **對齊標準的[[benchmark|基準]]可能飽和。** 在對齊 NGSS 的[[secondary-education|國中]]與[[secondary-education|高中]]科學題組上，多數開放權重模型得分超過 90%，使古典試題指標表現不佳——難度高、區辨力低，且高於 90% 的儲存格不具訊息量——因此作者無法區分究竟是試題太弱，還是這個領域已變得容易處理（[[llm-benchmark-secondary-science-topics-2026|Schroeder 等人（2026）]]）。
- **測驗訊息量使精確度在地化。** 一份以 2PL 模型驗證的 20 題生成式 AI 素養測驗（RMSEA = 0.03、CFI = 0.97），其訊息函數在 θ = −0.8 達到高峰，使它對低至中等素養的學習者最為精確，而非在整個量尺上均等（[[jin-glat-genai-literacy-assessment|Jin 等人（2025）]]）。

- **以個人配適統計量區分人類與 GenAI 反應：** [[irt-human-genai-mcq-responses|Strugatski 與 Alexandron（2026）]]在 IRT 中應用個人配適統計量（PFS），以在多重選擇[[assessment|評量]]上區分人類與[[generative-ai|生成式 AI]]的反應。PFS 在兩個真實情境（一份[[chemistry-education|化學]]測驗與一份全國考試）中把 GenAI 的反應標記為「異常」作答者，顯示不同的[[conversational-ai|對話式 AI]]產生截然不同的作答型態（一群異質的「智能」），並揭露較新的 GenAI 版本變得更像人類——把 IRT 定位為高風險測驗中[[academic-integrity|誠信]]篩檢的穩健架構。

- **同一批試題對 LLM 而言可能測的不是同一個潛在構念。** [[assessment-latent-structure-human-llm-2026|Strugatski、Zeinfeld 與 Alexandron（2026）]]以探索性因素分析與一致性配對，比較兩份工具上人類與 LLM 的因素結構；LLM 與人類的相似度穩定低於人類與人類的基線，因此以人類配適的 IRT 參數不會自動移轉。

- **對照 Rasch IRT 參數的 LLM 難度估計：** [[razavi-powers-item-difficulty-llm-2026|Razavi 與 Powers（2026）]]評估 GPT-4o 能否估計在 Rasch IRT 模型下校準的 K-5 數學與[[reading-education|閱讀評量]]試題（N = 5170）的難度。零樣本直接估計法與真實 Rasch 難度呈中度至強相關（數學 r = 0.83、閱讀 r = 0.81），但在各年級之間並不平均，且對 K 與 1 年級而言，往往不比以年級平均數構成的虛擬變數迴歸模型更好，這可能是因為低年級試題難度的全距受限。以特徵為基礎的策略——把 LLM 擷取的認知與語言特徵餵入樹狀模型——優於直接估計（相關係數最高達 r = 0.87），其中年級與字數是最強的預測因子。這項研究強調，LLM 的難度估計必須對照實證配適的 IRT 參數加以驗證，而當整體的零樣本判斷力有未逮時，結構化的特徵擷取能讓預測更為銳利。

- **解釋難度，而非預測難度。** [[explaining-question-difficulty-natural-language-2026|Cui 等人（2026）]]對 GSM8K（1,319 題）、BBH-structured（1,396 題）與 WinoGrande（1,267 題）的 LLM 作答紀錄配適 1PL Rasch 模型，其中 GSM8K 與 WinoGrande 各用 5,000 個模型、BBH-structured 用 3,811 個。他們接著提示 LLM 提出自然語言假設，說明為什麼某道題目比另一道更難，並在留出的題目上以 L1 正則化迴歸挑選這些假設。單獨用於未見題目時，獲選的假設在 GSM8K 上達到 R² = 0.373、BBH-structured 上 0.580、WinoGrande 上 0.090，在 GSM8K 與 WinoGrande 上是所比較方法中最佳，在 BBH-structured 上則居次，該處微調後的 RoBERTa-base 達到 0.646。作為額外特徵，它們在 GSM8K 上為 RoBERTa-base 增加 +0.11（0.362 至 0.468），並為兩個凍結的嵌入模型分別增加 +0.19 與 +0.18。一項因果探測把每個資料集的 50 道測驗題目朝假設方向或反方向編輯：增加難度的編輯使 GSM8K 與 BBH-structured 的平均準確率分別下降 15.27 與 23.88 個百分點，而降低難度的編輯則使其分別上升 32.18 與 28.52。此處的難度是從模型的反應估計而來，而不是從人類受測者，因此這是一項 LLM 評測與心理計量的結果。

- **模擬作答者能還原迴歸刺激本身無法還原的東西：** 一個微調後的[[multimodal|多模態]] LLM 重現學生在各能力水準上的選項選擇機率，以 r = 0.85 逼近留出的難度，高於 MathBERT（0.68）與 MetaMath（0.75）的迴歸基線，並以 0.48 還原了猜測參數 c，而區辨力 a 仍然偏弱（0.31）（[[multimodal-item-parameter-estimation-2026|Ormerod & Kim，2026]]）。
- **以命題瑕疵作為 IRT 參數的部署前篩檢：** [[item-writing-flaws-irt-difficulty-2026|Schmucker 與 Moore（2026）]]檢驗命題瑕疵（Item-Writing Flaw, IWF）[[rubrics|評分規準]]——一種無需學生資料、跨領域通用的文本評估——是否能預測實證估計的 IRT 難度與區辨力。在[[stem-education|STEM]]（物理科學、[[math-education|數學]]、生命／地球科學）的**7,126 道多重選擇題**中，他們使用自動化、LLM 輔助的編碼，顯示 IWF 規準對實證 IRT 參數具有預測效度，提供了一套可規模化的部署前篩檢，可補充或部分替代資源密集的預試。
- **以 IRT 為基礎的風險篩選，用於選擇性的 AI 評分：** [[cvengros-grading-handwritten-chemistry-ai-2026|Cvengros & Kortemeyer]]對 AI 評分的手寫化學資料配適雙參數邏輯斯 IRT 模型，並把接受某項 AI 判斷的「風險」定義為 AI 常態化分數與 IRT 期望得分機率之間的絕對偏差（Risk = |s−p|）。只接受落在此貝氏期望某個容許範圍內的試題，會把「令人意外」的 AI 分數標記出來交給[[human-in-the-loop-ai|人工審閱]]，使 IRT 從單純的分數彙整工具，轉變為[[automated-assessment|自動化評量]]的操作性的接受／延後機制。它與人類評分的對齊程度與較簡單的部分給分門檻相當，但所需人力更低，不過其邏輯對非技術背景的讀者較不透明。
- **IRT 作為診斷模型內部的校準層：** PLCD 在練習層級的反應之上加入一個受 IRT 啟發的「猜測與失誤」輸出頭，改善的是機率品質而非準確率——期望校準誤差在 XES3G5M 上從 0.071 降至 0.037——使 IRT 成為對作答雜訊的內部修正，而不只是評分模型（[[process-grounded-language-cognitive-diagnosis-2026|Liu 等人（2026）]]）。
- **當 AI 被允許使用時，AI 下限取代了猜測漸近線。** 當把任務貼給現成的助理是最強的廉價策略時，下漸近線等於該策略的成功率，而 0.50 的下限保留了該試題 0.33 的訊息量（[[peh-ai-floor-work-sample-tests-2026|Peh 等人（2026）]]）。
- **針對持續演進題庫的分治校準：** [[bayesian-consensus-irt-item-banks-2026|Jewsbury 等人（2026）]]把 IRT 重新校準視為一個量尺化問題，而不是配適問題。當以 AI 生成試題與以特徵預測參數使題庫更大、更稀疏且持續更新時，每次更新都重配完整的作答歷史會穩定地越來越昂貴；他們的*共識校準*改為把每個時段各校準一次，並把新時段與已計算好的先前後驗結合。有兩項特點使它有別於既有的 IRT 分治研究。各時段不共享潛在量尺，因此每個時段都以穩健的 Haebara 準則連結到參照量尺，且該準則*對每一次後驗抽樣分別求解*（把連結誤差帶入連結後的後驗）。而每個時段各自是一次階層式配適，貢獻一個估計先驗，因此後驗的樸素乘積必須除掉該先驗，再重新置入一個共識先驗——當先驗固定時，這會化約為貝氏委員會機器的規則。在 Duolingo English Test 四個季度時段的合併基準對照下，後驗平均數在難度 r = .998 與對數區辨力 .991 上一致，後驗標準差則為 r = .970 與 .920，留下輕微的分布不足（標準差比 0.91–0.98），且在最稀疏（每時段曝露量最低三分位）的題目上最為明顯。這是針對 AI 生成題庫所創造的施測條件、重新設計的 IRT 校準。

- **IRT 多麼少被用來支撐工具驗證：** 一份對[[teacher-role|教師]][[ai-literacy|AI 素養]]工具的評鑑，量化的正是 IRT 的缺席而非其使用。[[assessing-teachers-ai-literacy-measurement-tools-2026|Zainal、Mohd Matore 與 Maat（2026）]]依一份改編自 COSMIN 與 Terwee 等人（2007）的決策矩陣，為 33 份工具評級；結構效度很強，有 24 份（72.7%）透過 CFA、PLS-SEM 或 IRT 建模達到 A 級，然而沒有任何一份以 IRT 或 Rasch 作為其主要證據，且只有五份工具（15.2%）報告了測量恆等性或差異試題功能證據。作者主張在[[self-assessment|自我評量]]之外納入 IRT 與實作任務，以區分經驗證的能力與自陳的信心。
- **聯想式 IRT 的因果替代方案。** [[causal-modeling-competency-assessment-2026|Mangili 等人（2026）]]主張 IRT 與貝氏網路學習者模型無法表達介入或反事實，因而改為向專家引出結構方程；在一組 109 名學生的適性測驗題組上，引出模型的預測力略低（檢定對數概似 −287 對 −277），卻能支持關於協助的反事實查詢。
- [[ai-second-language-listening-speaking-assessment-2025|Goh 與 Aryadoust（2025）]]把限制推到極致：IRT 回答的是母群體層次的問題，而「評量即學習」問的是某個個人是否改變了，他們主張這需要如潛在馬可夫方法之類的個殊模型。

## 連結

IRT 是[[educational-measurement|教育測量]]與[[assessment-validity|評量效度]]的基礎，支撐[[adaptive-learning|適性學習]]（適性選題）與[[student-modeling|學生建模]]，並連結到[[psychometrically-aware-ai|具心理計量意識的 AI]]（與測量理論對齊的 AI 評量）與[[knowledge-tracing|知識追蹤]]。它出現在[[cs-education|程式設計]]評量的[[llm-difficulty-calibration-programming-exams-2026|LLM 難度校準]]中。

## 對實務的意涵

- 評量設計者可以把 AI 難度估計視為暫定值，直到自己所教學習者的作答予以確認，因為預測在各年級之間並不平均，在最低年級並不優於簡單平均值。
- 評量設計者可以僅依據措辭對新的題庫進行分流，因為缺陷評級與配適後的難度及區辨力吻合得足以用來排序哪些題目值得收集學生資料。
- 評量設計者可以把模型分數與期望機率之間的差距當作分流訊號，使只有令人意外的判斷才送到人面前；這條規則在削減工作量的同時沒有損失一致性。
- 行政人員在採用一項工具之前，可以詢問它的資訊曲線在哪裡達到高峰，因為為能力範圍某一段所建構的測驗，在其他區段並不精確。
- 研究者可以在比較分數之前，檢驗一項工具對不同群體是否有一致的表現，因為一份驗證回顧發現多數教師 AI 素養工具都缺乏測量恆等性證據。
- 評量設計者可以把個人配適統計量所顯示的異常作答型態當作進一步查看的理由，而不是機器代寫作品的證明，因為數種聊天機器人會產生不同的型態。

## 常見誤解

- **「IRT 需要傳統的測驗施測方式。」** 能力與難度可以從**下一個 token 的 logits** 還原：擷取**學生能力 θ = z^GOOD − z^BAD** 與**家教回合難度 d = z^HARD − z^EASY**，並將它們結合在一個 1PL Rasch 預測器中，就能讓以對話為基礎的知識追蹤以 IRT 的語彙解讀。這套心理計量架構適用於互動資料，而不只是試題作答。
- **「多數模型都能通過的基準就是好基準。」** 對齊標準的基準可能**飽和**：在對齊 NGSS 的國中與高中科學題組上，**多數開放權重模型得分超過 90%**，使古典試題指標表現不佳。飽和不代表模型很優秀；它代表這些試題已不再具有區辨力。
- **「試題難度是試題本身的內在屬性。」** 一項因果探測**把每個資料集的 50 道測驗題目**朝假設方向或反方向編輯，發現**增加難度的編輯使平均準確率下降 15.27 與 23.88 個百分點**（分別在 GSM8K 與 BBH-structured 上）。難度是試題與模型之間的關係，而當試題改變時，它也會隨之移動。
- **「IRT 只用來給學習者打分數。」** [[assessing-quality-ai-generated-exams-field-2025|《評估 AI 生成試題》]]使用**帶有預試錨題的貝氏階層式 2PL 模型來安置 1,686 名學生**，這是對評量本身的品質保證，而不是為學生打分數。
