---
title: 基準測試
created: "2026-12-09T04:58:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/benchmark"
source_updated: "2026-12-17T20:22:47-05:00"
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
technology: [generative-ai, llm]
assessment: [assessment]
connected_faqs: [reporting-interpreting-aied-research, checking-whether-educational-ai-works, choosing-and-testing-educational-ai-models, making-simulated-students-behave-like-learners]
page_kind: [evaluation]
confidence: high
methods: [ai-ed-evaluation, benchmark]
connected_resources: [gradebench, raid-benchmark-leaderboard, fab-ai-benchmark-leaderboard]
connected_concepts: [ai-ed-evaluation, bias-mitigation, human-in-the-loop-ai, formative-assessment, knowledge-tracing, generative-ai, automated-essay-scoring]
connected_articles: [tutor-case-bench-challenging-behaviors-2026, standardized-assessment-llm-english-proficiency-2026, omniphys-multimodal-physics-benchmark-2026, assessment-latent-structure-human-llm-2026, cdpk-pedagogy-benchmark-llms, jeon-isd-agent-bench-2026, shen-sustainable-ai-knowledge-base-cs-education-2026, authentic-products-authenticated-processes-2026, llm-cognitive-diagnosis-handwritten-math, educlaw-bench-pedagogical-llm-agents-2026, responsible-assessment-ai-era-stanford-2026, anvil-ai-educational-animations, icle-plus-plus-essay-scoring, teaching-monster-pck-benchmark-2026, cfes-p24-multimodal-slide-auditing-2026, diagramir-educational-math-diagram-evaluation, eeg-familiarity-automated-assessment-2026, algorag-rag-theoretical-cs-education-2026, muse-vlm-artistic-image-benchmark-2026, studentbench-ai-human-tutoring-gre-2026, bloom-classifier-ai-assisted-questions-2026, llm-benchmark-secondary-science-topics-2026, llm-tutor-pedagogical-metric-degradation-2026, nkrumah-ai-skill-extraction-engineering-2026, yu-cc-eval-tcsol-benchmark-2026, chowdhury-geodial-multimodal-tutoring-dataset-2026, jia-castle-student-tailored-safety-2026, sun-rubric-spans-short-answer-scoring-2026, schorr-human-llm-disagreement-learner-intent-2026, pal-dice-intervention-necessity-tutoring-2026, edgell-l2-bench-second-language-evaluation-2026, yacobson-benchmarking-standard-chemistry-exams-llms-2026, kachroo-different-students-different-physics-teacher-2026]
connected_podcasts: [the-leaderboard-illusion]
connected_videos: [ai-tutor-buyers-guide]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **基準測試** —— 用來衡量 AI 模型在教育任務上表現的標準化測驗套件與評估框架。基準測試讓跨模型、跨方法的比較得以重現，對於評估教育中 AI 系統的可靠性、公平性與[[pedagogy|教學]]品質至關重要。

## 值得思考的問題

- 基準測試是用來衡量 AI 模型在教育任務上表現的標準化測驗套件。在閱讀之前，你認為多數 AI 基準測試實際測的是什麼——而為什麼那可能與一位好家教所需要的東西不是同一回事？
- 教學基準測試（Pedagogy Benchmark）測的是教學知識——[[teacher-role|教學]]策略、評量方法、特殊教育教學法——而不是內容知識。為什麼一個對某個學科掌握得極好的 AI，教起它來仍可能失敗？而一個忽略教學法的基準測試，又為什麼會看不到這一點？
- 這裡的一課是[[research-methods-aied|方法論]]上的：你如何驗證一個基準測試，會劇烈改變結果——天真的驗證所回報的表現，遠高於嚴謹的、獨立於試次的方法。模型開發者或廠商可能如何被誘使，把驗證設計得好看？你又會怎麼看出來？
- 基準測試的表現往往不會轉移到真實世界的效用。你能不能想到一個情境：某個 AI 在基準測試中「勝出」，卻在實際課堂中失敗——而這個落差告訴你，單靠基準測試分數有什麼問題？
- 基準測試的設計本身就可能編碼或放大偏誤。如果一個基準測試是由某些任務、某些語言、某些族群所構成，它最後測的是誰的學習——又忽略了誰的學習？

## 引言

基準測試是[[ai-education|教育中 AI]] 研究的證據基礎。它們提供標準化的資料集、任務與指標，讓研究者得以比較模型、追蹤進展並找出失效模式。在研究文獻中，基準測試出現在多個領域：

- **[[cstutorbench-slm-tutors|CSTutorBench]]** 評估用於 CS 家教任務的小型語言模型。
- **[[anvil-ai-educational-animations|ANVIL]]** 以人類製作的替代品為對照，對 AI 生成的教育動畫進行基準測試。
- **[[teaching-feedback-classification-benchmark|教學回饋基準測試]]** 評估[[ai-feedback-quality|回饋品質]]分類的跨語言遷移。
- **[[cdpk-pedagogy-benchmark-llms|教學基準測試（CDPK + SEND）]]** 測的是教學知識——教學策略、[[assessment|評量方法]]與[[special-education|特殊教育教學法]]——而不是內容知識，並回報 97 個模型在成本與準確率之間的「價值前緣」（多數一般基準測試測的是內容知識；教學法是一個獨立、且對教育至關重要的面向）。
- **[[jeon-isd-agent-bench-2026|ISD-Agent-Bench]]** 在 25,795 個教學設計情境上，對以 [[llm|LLM]] 為基礎的[[learning-design|教學設計]]代理進行基準測試，顯示以古典 ISD 框架（ADDIE、Dick & Carey、快速原型）為基礎的混合式代理，表現優於純理論或純技術取向——這項基準測試結果對教育中[[agentic-ai|代理式 AI]] 的設計有直接意涵。
- **[[tutor-case-bench-challenging-behaviors-2026|TutorCaseBench]]** 把家教評估建立在有文獻記載的案例文獻上，而非模擬人物：來自特殊教育與教育心理學案例的 923 段對話，其中 11 個模型中最強者，在 55.8% 的開放式案例中達成了文獻記載的介入。

- **把學習者調適列為明確的基準測試判準。** 教學怪獸挑戰賽（Teaching Monster Challenge）會為對指定學習者人物誌的調適評分，但其自動化 LLM 評審只在一個很弱的尾端上做出區分——頂尖系統的分數接近其天花板，而其排名與群眾偏好不一致（Spearman ρ = −0.17）（[[teaching-monster-pck-benchmark-2026|Lin et al. (2026)]]）。

## 基準測試在 AIEd 中為何重要

基準測試與[[ai-ed-evaluation|AI 教育評估]]及[[assessment-validity|評量效度]]相連——沒有嚴謹的基準測試，關於[[intelligent-tutoring|AI 家教]]成效的主張就無從驗證。它們也與[[bias-mitigation|偏誤緩解]]交會，因為基準測試的設計可能編碼或放大偏誤。基準測試表現與真實世界效用之間的張力，在多篇文章中被探討，並連結到[[transfer-of-learning|學習遷移]]的關切——這在[[generative-ai|生成式 AI]] 應用中尤其如此。

- **診斷型基準測試暴露了證據上的過度自信。** 在[[llm-cognitive-diagnosis-handwritten-math|MathCog]] 中，全部 18 個受評 LLM 在 3,036 筆教師標註的手寫數學判定上，macro F1 都低於 0.5，過度歸因證據強度並捏造證據引文——這些失效由作者以 OverAttr 與 FalseAttr 指標量化。
- **當失效的是指標而非系統：** [[algorag-rag-theoretical-cs-education-2026|AlgoRAG]] 在全部 179 道理論[[cs-education|電腦科學]]考題上得到 BLEU-4 = 0.0000，而一份六項判準的教學[[rubrics|評分規準]]給出 0.7620，因為邏輯等價的證明在符號、變數命名與證明策略上往往不同。零分說明的是 n-gram 重疊，而不是答案品質——這正是反對把表面指標當作形式領域 AIEd 系統頭條數字的一般理由。
- **構念層級的反事實基準測試。** CFES-P24 把多媒體學習原則表達為確定性、可逆的投影片轉換，用以稽核 MLLM 是否回應特定的教學設計構念，而不是產出看似合理的整體評分。一次凍結的試點顯示構念辨識（操作、原則、修補、證據定位）為 8/8，而比較判斷（方向 6/8）與嚴重度校準（0/8）失敗——主張以分層計分卡取代複合分數。（[[cfes-p24-multimodal-slide-auditing-2026|Ma et al., 2026]]）

- **把[[hallucination-risk|幻覺]]與能耗納入評估，而不只是準確率。** [[shen-sustainable-ai-knowledge-base-cs-education-2026|Shen et al. (2026)]] 把幻覺評分為對檢索到的開放授權文本區塊的蘊含關係（與專家判斷的 κ = 0.76），並記錄每次查詢 1.8 mWh；他們的消融實驗把檢索放在第一位：一個不做檢索的本地 LLM 得分 52.3%，低於 55.4% 的 TF-IDF 基線。

- **驗證可以勝過判斷，尤其是對生成內容。** [[diagramir-educational-math-diagram-evaluation|Kumar et al. (2025)]] 把生成的數學圖形反向轉譯為受結構描述約束的中介表徵，並執行確定性規則檢查，與人類評分者的一致性（Cohen's κ 0.48–0.56）高於 LLM 即評審（0.39–0.47），並讓一個小模型以低 10 倍的成本達到最佳評審的水準。
- **生理基準測試中獨立於試次的評估。** [[eeg-familiarity-automated-assessment-2026|Nanayakkara & Halloluwa (2026)]] 以 15 個 ML/DL 模型進行 EEG 熟悉度預測的基準測試，並顯示驗證方案的選擇會劇烈改變頭條結果：標準分層交叉驗證容許時間洩漏，回報高達 0.9853 F1，而獨立於試次的 Group K-Fold 驗證把峰值降到 0.6038 F1。這一課——具時間與洩漏意識的評估對可信的教育基準測試至關重要——從 EEG 延伸到任何使用序列性或時間結構資料的基準測試。

- **分布偏移是洩漏之外的第二條基準測試軸線。** 一個同時回報分類器同分布分數與遷移分數的基準測試，回報的是兩個不同的量：一個 Bloom 層級分類器在其策劃題庫上維持 macro F1 0.88，卻在兩組 [[automated-question-generation|AI 生成題目]]上掉到 0.48 與 0.20，而以有標籤的分布外資料重新訓練可回升至 0.82，因此單一的同分布排行榜數字，會高估一個實際部署工具會有的表現（[[bloom-classifier-ai-assisted-questions-2026|Castanares et al., 2026]]）。

- **評分規準的結構是評分基準測試的遷移軸。** RUSPAN 一次性為所有評分規準層級評分，並遮蔽評分規準片段使其不互相注意；沒有這層遮蔽，當語言與評分規準結構同時改變時，表現就會下降。在 PT-ASAG 上，遮蔽後的模型取得一致的增益，顯示評分基準測試的遷移取決於評分規準的措辭，而不只是語言（[[sun-rubric-spans-short-answer-scoring-2026|Sun 等人（2026）]]）。

- **一個為測試跨資料集遷移而建立的資料集。** ICLE++ 以整體分數與十項特質層級分數標註議論文，以揭示[[automated-essay-scoring|自動作文評分]]研究對 ASAP 的依賴——ASAP 的計時、僅限母語者的文章把長度與品質混在一起；以特質標註訓練的模型，跨資料集遷移表現優於僅以整體分數訓練的模型（[[icle-plus-plus-essay-scoring|Li & Ng, 2026]]）。

- **以人類常模建立的基準測試，對 LLM 而言可能不是在測同一個構念。** [[assessment-latent-structure-human-llm-2026|Strugatski et al. (2026)]] 比較人類與[[multimodal|多模態]] LLM 的作答結構，材料是一個[[chemistry-education|化學]]診斷測驗與一份[[quantitative-research|量化]]推理考題；LLM 與人類的因素一致性始終低於人對人的基線，平行分析保留的因素數也不同。

- **信度是一條基準測試軸線：重複施測與跨模型一致性，把可解題目與模型特異題目分開。** [[croteau-mllm-visual-math-reasoning-refusal-2025|Croteau & Heffernan (2025)]] 對 376 道必須附圖的數學題，讓六個模型各跑三次，並釋出共識測試平台。題目層級的執行穩定性維持在 79.0%-85.4% 的一致率，跨模型家族的成對 Cohen's kappa 平均為 0.54，而六個模型在多數正確下都解出的 76 題（「gold」）加上 3/3 全解的 61 題（「ultra-gold」）成為可重現的基準子集——單次執行的準確率是部署決策的薄弱依據。

- **基準測試的人類參照本身也是一項信度估計。** 在一項學習者意圖標註的基準測試中，兩個零樣本 LLM 彼此同意程度接近人與人的水準（κ 0.67 對 0.73），但與人類參照的同意程度只有 κ ≤ 0.53；歧義與相互競爭的詮釋——而不只是模型錯誤——驅動了這些不一致（[[schorr-human-llm-disagreement-learner-intent-2026|Schorr 等人（2026）]]）。

- **時間跨度是一條基準測試軸線，不是細節。** [[educlaw-bench-pedagogical-llm-agents-2026|Lee et al. (2026)]] 把一個[[pedagogical-agent|家教代理]]放進與[[simulating-students|模擬學習者]]連續 30 天的關係中，發現每個轉接器都在第 5–10 天就停滯，沒有任何轉接器在超過一個基礎模型層級上領先學習增益，而五個評分軸大致彼此獨立。

- **一個以人類家教而非排行榜為對照的教學基準測試。** StudentBench 把 2,383 位成人隨機分派到 AI 家教、真人專家家教與影片對照組，使用新撰寫的 GRE 題目，發現合併後的 AI 家教在統計上等同於人類家教（p=.015），並比對照組高 5.5-6.9 個百分點；其教學品質排行榜由 2,028 次專家成對比較建立，排名的是教案與對話行為，而不是學生學到多少（[[studentbench-ai-human-tutoring-gre-2026|Northcutt et al. (2026)]]）。
- **稽核基準測試本身，如今已是一項獨立的研究貢獻。** 三件 2026 年的作品把基準測試工作推過排行榜聚合。EduFair-Bench 固定一位模擬學生、變動人口屬性，把一個家教基準測試變成公平性稽核，並附上逐回合的教學指標（[[edufair-bench-pedagogical-fairness-llm-tutors-2026|Zhao et al., 2026]]）。GeoVAD-Bench 在 600 道[[math-education|幾何]]題上診斷中介的視覺構作——感知、輔助品質、運用——而不是最終正確性（[[geovad-bench-visual-chain-of-thought-geometry-2026|Dong et al., 2026]]）。對六個[[physics-education|物理]]基準測試的專家重新評分，量化了這類分數所帶的誤差：受稽核的退回件中，57.20% 是題目瑕疵、38.00% 是評分者錯誤，只有 4.80% 是真正的模型失效（[[frontier-models-physics-benchmark-audit-2026|Ansari et al., 2026]]）。合起來，它們主張一個基準測試分數永遠應該連同它自己的受稽核誤差預算一起讀——這正是[[assessment-validity|評量效度]]對課堂工具所要求的同一種紀律。
- **解耦標註與出題，作為一種建構範式。** 多數基準測試為每一題或每張圖建立任務特定的問答對，這使擴展到新任務變得昂貴、資料難以跨任務重用，也讓題型與複雜度的控制有限。MUSE 把順序倒過來：先把每件作品標註成一份可重用的結構化表徵，涵蓋其視覺與語意內容，再依預先定義的生成規則具現 12 個任務，於是一張圖產生一個多視角的評估實例，難度與格式成為明確的設計變數，而不是副產品（[[muse-vlm-artistic-image-benchmark-2026|Zhu et al., 2026]]）。其相關性證據是支持這個設計的第二個理由——12 個任務測量的是相關但不冗餘的能力（拼圖任務與多數其他任務的相關性偏弱，ρ = 0.25 至 −0.10），而在六個外部基準測試上，一般多模態分數轉移到藝術教育圖像時並不均勻（BLINK 拼圖 vs. MUSE 拼圖 ρ = −0.20），這正是構念覆蓋的論據，反對把任何單一聚合分數當作教育相關能力的代理（[[muse-vlm-artistic-image-benchmark-2026|Zhu et al., 2026]]）。
- **多模態輸出生成是多數基準測試漏掉的那條軸線。** [[omniphys-multimodal-physics-benchmark-2026|Chen et al. (2026)]] 對從[[secondary-education|國中]]到[[higher-ed|大學]]的 15,246 道物理題與 19,850 張圖像評分，其中包含一個圖形編輯子集：合成或編輯結構化物理圖形，證明比作答更難，而領先模型仍低於 70% 的嚴格精熟。
- **K-12 科學的覆蓋與飽和問題。** 一個對齊 NGSS、涵蓋國中與[[secondary-education|高中]]科學的基準測試（1,078 + 1,150 道合成題，經三位評審驗證）發現，九個開放權重模型的一次性準確率超過 90%，而古典題目統計顯示難度值高、鑑別度低：模型大小並不能預測表現，作者因此追問這個測驗是否太簡單（[[llm-benchmark-secondary-science-topics-2026|Schroeder et al., 2026]]）。這是領域特定的案例，說明為何要連同排行榜一起讀一個基準測試自己的題目統計。
- **用一個平凡基線與 IRT 真值，來檢核頭條準確率。** [[worden-foundationalassist-knowledge-tracing-dataset-2026|Worden et al. (2026)]] 從 1,722,169 筆 ASSISTments 互動建立 FoundationalASSIST，保留題目文字與實際學生作答，以 51.3% 的全答對基線來評估[[knowledge-tracing|知識追蹤]]任務，並對照在同一批資料上擬合的兩參數 IRT 估計來讀模型能力。四個前沿模型以約五個百分點超越這個平凡基線（最佳 56.2%），卻在判斷題目鑑別度上低於隨機。一個為此目的而建的基準測試所能看見的失效是：它們在正確答案上有 85.4% 的時間預測正確，在錯誤答案上卻只有 12.6%，因此它們表面上的本領其實是樂觀偏誤。
- **評分者的設定本身就是一個變數。** [[llm-graders-computer-science-exams-2026|Habibullah et al. (2026)]] 在一份雙評分的 570 名學生考卷上掃過 171 種評分設定，發現一段簡短的「嚴格評分者」開場白，會把 17 個開放權重模型中的 14 個推出評分帶，接著在一份獨立的 1,038 名學生考卷上以 162 種設定複製，結果重現了這個弱點，卻沒有重現其方向。因此最佳設定（MAE 1.64/35，低於人類評分者彼此之間達到的 2.61/35）並不是 LLM 評分可行的證據——儘管一個在合併人類標籤上訓練的 LoRA 轉接器，把五個小模型帶到與人類相當，同時幾乎抹除了人物誌敏感性。
- **約束訓練資料，讓能力主張可歸因。** [[li-littlelearner-pedagogically-controlled-knowledge-exposure-2026|Li et al. (2026)]] 把 FineWeb-Edu 過濾成 88B 個 token 的美國 K–5 教材，並從頭訓練一個 5B 模型，然後用行為探針而非分數來檢查接縫——在 Beyond-K–5 段落上幾乎為零的保留、對 Beyond-K–5 Jeopardy 題目的崩潰，以及即使 pass@1024 也解出不到一半的 Grade 8 MathCAMPS 題目。因為先前的暴露是已知的，一個在擴規模、[[llm-training-and-fine-tuning|後訓練]]或脈絡範例之後出現的能力，才能歸功於這項介入；作者也回報這條界線不是人形的，因為模型有時能勝過下游技能，卻在其先備條件上失敗。
- **評分規則本身就是工具的一部分。** [[crediting-assisted-work-inflates-mastery-2026|Srivastava (2026)]] 對同一批 ASSISTments 2012–13 事件序列套用四種知識追蹤更新規則，差別只在於如何評分提示輔助的列，並把比較預先註冊在一道柵欄之後：在註冊檔案出現前，扣住確認用的那一半學生。把任何完成都計分，幾乎贏不過一個技能難度常數（合併 AUC 0.604 對 0.595，跨 985,813 筆計分事件），並宣告 93.9% 的學生–技能對已精熟，而把輔助列讀成失敗的初次嘗試的規則只宣告 72.8%（0.658）——一般的教訓是，精熟標籤是由證據規則定義的，不是由日誌定義的。
- **把模型能力回報為校準後的等級，而不只是準確率。** [[standardized-assessment-llm-english-proficiency-2026|Min et al. (2026)]] 用 2,050 份學習者作答，把 624 道專家標註題目對映到具名的能力等級，發現前沿模型超出了校準天花板——這是百分比所掩蓋的一項限制。

- **一套評分規則可能被它所訓練的模型所遊戲。** 一個靠重複單一最佳決策就能最大化的[[adaptive-learning|調適性]]指標顯示，基準測試設計應公開 argmax、把調適性當作差值來評分，並回報高於隨機的基線（[[llm-tutor-pedagogical-metric-degradation-2026|Domínguez Figaredo & Fernández De la Cruz, 2026]]）。

配對規則本身是測量的一部分，而它的規模並非邊際性的。[[nkrumah-ai-skill-extraction-engineering-2026|Nkrumah 與同事（2026）]] 對 11 種設定——嵌入模型、[[generative-ai|生成式]] LLM 配置與一個 ReAct 代理——以一份經 ESCO 標註、含 926 個職缺樣本與 1,696 項黃金技能的基準測試評分，接著再透過一套八層配對流程重新評分。該流程從完全字串相符一路到 0.85 的嵌入相似度門檻，測得的召回率在全部 11 種設定上都上升了 11 到 72 個百分點。最大的一次躍升是 70.9 個百分點，發生在搭配思維鏈的 Gemini 2.5 Pro 上，其描述與黃金標籤在語意上相符、字面上卻很少相符——作者把這個擺盪讀成證據，說明精確字串比對評估所測到的，格式佔的和能力一樣多。

- **安全基準測試可以把學生輪廓納入構念的一部分。** CASTLE 收錄了橫跨 15 個風險領域與 14 項學生屬性的 92,908 個雙語情境，而全部 18 個受評模型在其平均安全測量上都低於 5 分中的 2.5 分。同一個答案因此可能對一位學習者安全、對另一位有害，所以一般性的安全分數並不能建立針對學生的安全（[[jia-castle-student-tailored-safety-2026|Jia 等人（2026）]]）。

- **基準測試可以審查不同資源與年齡脈絡下的表現。** L2-Bench 依一套經驗證的能力分類法評分第二語言學習設計任務，再依資源層級與學習者年齡的組合交叉列出結果。有數個模型在低資源任務與較年幼的學習者上得分較低，而每個模型都違反了文化敏感度、CEFR 等級、資源警覺或資料隱私等普遍標準；負面標準很容易被總分掩蓋（[[edgell-l2-bench-second-language-evaluation-2026|Edgell 等人（2026）]]）。

- **工作階段層級的基準測試需要配對的問題變體。** DICE-Bench 配對 10,273 個易、原始與難的變體，並保留相同的數學技能，然後在共享的回合預算下評分成功、回合數、過度干預與不安全接受。這樣的設計讓節制可以被測量：一套校準過的行動策略把過度干預從 0.420 降到 0.028，同時比 SocraticLM 更常解出全部三個變體（[[pal-dice-intervention-necessity-tutoring-2026|Pal 等人（2026）]]）。

## 基準測試的所在

基準測試不總是一篇論文。如今有三種介面承載了大部分的實務閱讀，而它們讓讀者能核對的東西各不相同。

排行榜把基準測試變成持續進行的比較。[GradeBench](/resources/gradebench/) 以教師實際選用的評分規準項目，對來自 45 門大學課程的 464 份手寫 STEM 作答評分，最佳模型達到 57.3% 的完全符合評分規準。成本軸比排名更重要：一個落後 0.8 分的模型，每千份作答的成本約為其七分之一。它測的是評分，不是學習。

偵測器排行榜回答的是另一個問題。[RAID 排行榜](/resources/raid-benchmark-leaderboard/) 跨領域、解碼設定與對抗攻擊對[[ai-detection|偵測]]模型評分，而在 1% 偽陽性率下的真陽性率，是在機構規模下真正重要的那一欄——在那裡，1% 就是數百名學生。

有些基準測試的存在是為了比較取用，而不是能力。[Fab AI](/resources/fab-ai-benchmark-leaderboard/) 在教學法、基礎讀寫、SEND 與視覺推理上，評估低與中等收入國家教育用的模型，並在分數旁列出價格、參數量與開放權重欄位。其分布——前沿模型在九十出頭，次 2B 的開放模型在 21% 到 43% 之間——把部署取捨攤在明面上。

這個區別值得保留。排行榜分數是關於一組固定題目的主張，從來不是關於一間教室的主張，而這三種工具對[[educational-measurement|教育測量]]是為了什麼，看法並不一致。

任務組成是排行榜可以藏起來的那一部分。[[yu-cc-eval-tcsol-benchmark-2026|Yu 的 CC-Eval]] 在六個等權重的教學任務上對十一個免費或輕量級模型評分，發現模型內跨任務的差距大於模型間的差距：文化與語用落在 70.5 到 94.9，而最佳模型在「指出一段文字違反了哪一項課綱標準」上只達到 8.9%。

[[chowdhury-geodial-multimodal-tutoring-dataset-2026|Chowdhury et al. (2026)]] 釋出 GeoDial，1,341 段師生幾何對話，其中約 45% 的回合帶有圖形標記；微調後的模型改善了文字，卻沒有改善視覺標記。

## 實務意涵

- 教師可以在信任排行榜名次之前，先在自家的學生與任務上試用一個工具，因為同分布分數會高估一個部署工具在課堂上的實際表現。

- 行政人員可以向供應商要求獨立於試次的驗證，因為一個容易洩漏的切分，會把某個模型回報的表現從看似合理的水準拉高到近乎完美。

- 研究者可以在單次分數旁邊公布逐次執行的穩定性與跨模型一致性，因為單次執行會把題目標示為已解出，實際上並非如此。

- 評量設計者可以把一份經過稽核的錯誤預算附在基準測試結果上，因為專家的重新評分把大多數的剔除追溯到有缺陷的題目與評分者。

- 課程設計者可以在採用某個基準測試對模型或課程的主張之前，先檢視它自己的題目統計，因為一份測驗可能過於容易或鑑別力薄弱，而模型仍能全部答對。

- 教學設計者可以用可逆的構念層次轉換來探測一個模型，看它是辨識出一項原理，還是只做出看似合理的評分。

## 常見誤解

- **「排行榜名次告訴你一位家教有多好。」** StudentBench **把 2,383 位成人隨機分派到 AI 家教、真人專家家教與影片** 三種情境，並以人類家教而非其他系統為對照來評分。一個只對其他模型校準的基準測試，回答的是一個沒有人需要被回答的問題。
- **「模擬人物誌是評估家教的充分基礎。」** [[tutor-case-bench-challenging-behaviors-2026|TutorCaseBench]] 把評估建立在**有文獻記載的案例，而非模擬人物**上，使用 **923 段對話**。捏造的學生人物誌，會讓系統通過一些根本不會發生的案例。
- **「基準測試不檢核評審也可以信。」** 幻覺是以**對檢索到的開放授權文本區塊的蘊含關係（與專家判斷的 κ = 0.76）** 來評分——評審在校準過專家之後才被使用。一個未經校準的自動評審，產出的是意義不明的數字。
