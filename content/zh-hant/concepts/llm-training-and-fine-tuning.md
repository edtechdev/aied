---
title: 大型語言模型的訓練與微調
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/llm-training-and-fine-tuning"
source_updated: "2026-12-15T10:02:30-05:00"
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
connected_faqs: [making-ai-better-at-supporting-learning, training-ai-tutors-to-guide-rather-than-answer, checking-whether-educational-ai-works]
connected_resources: [omniedu]
foundations: [ai-education]
pedagogy: [scaffolding]
technology: [generative-ai, llm, intelligent-tutoring, adaptive-learning, reinforcement-learning, open-source, educational-nlp]
audience: [educational technology developers, software developers, instructional designers, researchers]
level: [higher ed, k 12]
confidence: high
methods: [benchmark]
ethics: [pedagogical-safety]
connected_concepts: [llm, ai-technologies, rag, prompt-engineering, reinforcement-learning, intelligent-tutoring, adaptive-learning, automated-assessment, automated-essay-scoring, ai-feedback-quality, educational-nlp, simulating-students, student-modeling, open-source, benchmark, assessment-validity, pedagogical-safety, ai-sycophancy, hallucination-risk, privacy, human-in-the-loop-ai, metacognition, scaffolding, ai-education]
connected_articles: [singh-eduqwen-pedagogical-rl-2026, learnlm-improving-gemini-learning, teachlm-post-training-llms-education, tact-pedagogically-adaptive-esl-tutoring, swim-student-writing-simulation-2026, misconception-acquisition-dynamics-llms-2026, jeon-isd-agent-bench-2026, wang-socratic-guides-heuristic-reinforcement-learning-2026, special-r1-rl-special-education, chung-personalized-ai-tutors-llm-reinforcement-learning-2026, lee-pedagogy-r1-pedagogical-large-reasoning-model-2025, omniedu-open-educational-foundation-models-2026, garrod-edu-qurating-educational-data-curation-2026, lora-finetuned-control-systems-course-qa-2026, aiawe-automated-writing-evaluation, llm-graders-computer-science-exams-2026, iks-instruct-dataset-indian-knowledge, llm-children-reading-story-generation, bert-discourse-english-teaching-2026, nuclear-diffusion-text-to-image-learning-2026, distilling-self-explaining-lm-learning-analytics-2026, llm-unlearning-math-privacy, reflection-level-classification-hungarian-essays-2026, multimodal-item-parameter-estimation-2026, know-when-to-trust-ai-scoring-reliability-2026, shen-sustainable-ai-knowledge-base-cs-education-2026, customizing-ai-writing-pedagogy-systematic-review-2026, gpt-item-generation-l2-listening-2026, wraft-automated-writing-evaluation-argumentative-2026, educational-llm-alignment, yasar-llms-iterative-pedagogical-design-2026, zhuang-zhang-chatgpt-math-teacher-education-2026, eduframetrap-llm-sycophancy-educational-safety, contextual-sycophancy-ai-literacy, hazra-safetutors-pedagogical-safety-2026, reddig-maclellan-personalized-feedback-llm-2026, simulated-students-tutoring-dialogues-2026, inside-llm-student-simulator-reasoning-2026, history-aware-student-simulation, liang-k12-kgraph-curriculum-knowledge-graph-2026, gao-homework-in-the-wild-mllm-perception-2026, karumbaiah-feature-engineered-language-models-science-explanations-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **大型語言模型的訓練與微調** —— 教育 AI 模型是如何製造出來的：從預訓練、後訓練到調適的流程，每個階段要付出什麼代價，以及證據顯示它換來了什麼。整篇環繞的問題是一個**誘因錯配**：通用模型被最佳化成「回答」，而教學要求的卻是「先不給答案」。後訓練與微調是改變這種行為的兩根槓桿，而最清楚的結果是：它們是*第三*順位的選擇，而不是第一——檢索與提示在決策順序上更早，而且這裡有一項研究發現，監督式微調在某個任務上失敗，而單純的提示反而勝出（[[wraft-automated-writing-evaluation-argumentative-2026|WrAFT]]）。本文寫給[[educational-technology-developers|教育軟體開發者]]，以及正在決定要打造什麼的教學實務工作者。

## 值得思考的問題

- 如果你的家教任務裡，通用模型太急著給答案，你的第一步會是寫更好的提示、在你自己的教材上做檢索，還是訓練？你需要量測什麼，才能分辨是哪一個奏效？
- 微調需要資料。你專案的訓練範例會從哪裡來、由誰擁有，而在可以使用之前，它們需要什麼樣的隱私審查？
- 這裡有項研究發現，用[[assessment|評量]]資料微調模型改善了*格式與相似度*，但另一項微調在生成[[feedback|回饋]]時徹底失敗。這對「把訓練方法配對到任務」有什麼啟示？
- 用強化學習做後訓練，可以教會模型引導而不是回答。你會寫什麼獎勵來捕捉「引導得好」，而模型又會如何鑽這個獎勵的漏洞？
- LLM 與學生[[learning-gains|學習增益]]之間大部分的落差，來自模型或提示以外的東西。如果這是對的，它應該如何改變你「自建或採購」的決定？
- 一個微調後準確的模型，在長對話中仍可能不安全。在讓它未經監督地與學生對話之前，你會測試什麼？

## 引言

教育 AI 的開發會從兩個方向撞上同一道牆。通用語言模型是以人類對「有幫助」的偏好做後訓練，實務上就等於即時、完整地回答；教學要的恰好相反，因為[[pedagogy|教學]]目標是幫學生自己走到答案，而不是把答案交出去。與此同時，通用模型對你的課程、你的[[rubrics|評分規準]]或你機構的語氣一無所知，而再多的提示工程都無法可靠地把這些裝進去。

真正要緊的是「改變模型」的技術，而不是你送給它的文字。這些技術排在一道**承諾程度遞增的階梯**上：提示、檢索、參數高效調適、完整微調，然後是用偏好或獎勵訊號做後訓練。每一階都比前一階需要更多資料、更多算力與更多評量紀律；除非有具體的量測結果支持你往上爬，否則每一階都是比下一階更糟的第一選擇。研究文獻大多只報導這道階梯的頂端，這讓開發者很容易在檢索其實已經足夠時，伸手去拿訓練。

本文的論證圍繞建構者真正面對的決定來組織：該拉哪一根槓桿、調適在實務上換來什麼又付出什麼、後訓練能塑造什麼是調適做不到的，以及這些系統如何失敗。術語採標準用法：**預訓練**是在通用文本語料上從零開始的階段；**後訓練**是它之後一切塑造行為的階段（監督式微調、偏好最佳化、強化學習）；**微調**則同時涵蓋後訓練中的監督階段，以及後續的任務或領域調適工作，包括參數高效方法。

## 訓練管線：逐階段拆解

三個階段，可及性差異極大。知道一篇論文講的是哪一個階段，就能避免這份文獻裡大部分的誤讀。

**預訓練**以通用文本語料建立基礎模型。這是產生模型廣泛能力的階段，而它幾乎對每一個教育專案都遙不可及：成本以數百萬美元計，資料是網路規模的爬取。這份文獻裡沒有任何教育專案做這件事。它對實務工作者的相關性是診斷性的，而不是可操作的——預訓練資料是決定模型行為的主要槓桿，而它正是你拉不動的那一根。這個不對稱，正是為什麼這個領域剩下的技術全都作用在一個已經訓練好的模型上。

**後訓練**在基礎模型之上塑造行為。監督式微調（SFT）教模型模仿示範；偏好最佳化與強化學習接著把它推向獎勵模型或一組人類判斷評分更高的輸出。這是模型可以被教成「引導」而非「回答」的階段，也是最引人注目的教育成果所在。它同時是對獎勵設計最敏感的階段，因為獎勵是你想要什麼的壓縮規格，而模型會最佳化你實際寫下的東西。

**調適**把既有模型套到你的任務或領域上，通常只需要少得多的資料與算力。參數高效微調（PEFT）——LoRA 是其中常見的形式——只訓練少量新增的參數，並讓基礎權重保持凍結。完整微調則更新全部參數。蒸餾與遺忘與它們並列。以下各節會逐一處理。對大多數教育開發者而言，這是實務上真正會用到的階段——幾百到幾千個範例、一張 GPU，就能產出一個可部署的模型。

## 提示、檢索，還是訓練？先做的決定

關於這個問題最有力的單一結果，是一項檢索研究，而不是訓練研究。Shen et al.（2026）在建構課程知識庫助理時，評估了三種配置下的本地模型，發現**檢索、而非模型，才是第一階的設計決定**：他們未使用檢索的本地 LLM 只達到 **52.3%** 準確率，*低於* TF-IDF 基線的 **55.4%**；而加入[[rag|檢索增強生成]]、完全不做微調，就把準確率拉高到 **66.6%**（[[shen-sustainable-ai-knowledge-base-cs-education-2026|Shen et al. (2026)]]）。他們同時測試的微調配置，與檢索消融、量化與每次查詢能耗一併報告，這讓比較格外誠實：一個沒有接地的基礎模型，可能比幾十年前的詞彙方法還差，而最便宜的修法並不是訓練。

這個領域實際建構的東西，也反映出類似的排序。一份依 [[meta-analysis-systematic-review|PRISMA]] 指引、涵蓋 23 項實證研究（2020–2025）、關於為[[writing-education|寫作教學]]客製化 AI 的綜述發現，**提示工程占主導（N = 13），領先微調（N = 7）與混合架構（N = 3）**（[[customizing-ai-writing-pedagogy-systematic-review-2026|Luo, 2026]]）。這份綜述更犀利的發現是結構性錯位，而不是技術排名：所宣稱的教學目標已轉向寫作歷程、[[feedback-literacy|回饋素養]]與更高階的學術能力，而主流實作仍透過提示設計或微調追求成品導向的目標。

在提示與訓練被正面對比的地方，結果取決於任務，這正是為什麼這個決定應該被量測，而不是被假定：

- **當目標是穩定的輸出格式或可控制的屬性時，訓練勝出。** 在 L2 聽力評量的[[automated-question-generation|自動題項生成]]上，迭代式提示精煉會停滯，而接著*在最佳化後的提示上*微調 GPT-4.1，讓生成品質超越單純提示——這把剩下的增益單獨歸因於模型調適，而不是提示設計（[[gpt-item-generation-l2-listening-2026|Aryadoust et al., 2026]]）。
- **當目標是帶有判斷成分的文字時，提示勝出。** 同一個系統在*評分*上微調成功，在*回饋*上卻失敗：在 WrAFT 中，一個微調後的 GPT-4o 模組在 360 篇保留的 TOEFL 作文上達到 QWK 0.84 與 RMSE 0.44，但為生成回饋而做的監督式微調卻產出被截斷、無法解析的輸出，而直接提示 Claude 3.7 則產出教師評價最好的回饋（[[wraft-automated-writing-evaluation-argumentative-2026|Labib et al., 2026]]）。微調教會了模型命中分數；它沒有教會模型寫作。
- **當目標是一個人設或一份評分規準時，提示層面的形塑可以替代訓練。** 經迭代共同精煉的評分規準引導式提示，把 LLM 與人類在學生設計作品上的一致度從 **54.75%** 提升到 **81.25%**（Cronbach's Alpha 0.393 → 0.798），完全沒有微調（[[yasar-llms-iterative-pedagogical-design-2026|Yaşar et al., 2026]]）；而一段有文獻根據的 custom-GPT 提示，讓目標[[math-education|數學]][[misconceptions|迷思概念]]的出現率達到 **0.98**，相對於寬泛提示的 **0.40**（[[zhuang-zhang-chatgpt-math-teacher-education-2026|Zhuang et al., 2025]]）。
- **當任務資料存在時，一個小型微調編碼器可以勝過受提示的較大模型。** 在評量八年級科學解釋時，微調後的 RoBERTa 在六個內容單元上達到 0.86–0.92 的 F1，而少樣本 Llama 3 的準確率高於隨機但 F1 偏弱（[[karumbaiah-feature-engineered-language-models-science-explanations-2026|Karumbaiah 與 Ganesh（2026）]]）。在現有資料量下，微調並未幫助 8B 的 Llama 3，而特徵工程分類器在四個單元上維持第二；取捨在於標註成本與任務鎖定，對上提示的彈性。
- **這一切都有一個上限。** Hardy 與 Kim（2026）估計，模型與提示的選擇合起來只解釋 LLM 與學生學習增益之間約 **15%** 的錯位，其餘由各模型分攤；他們還發現，基準加權與全體一致的集成投票反而讓對齊*更差*（[[educational-llm-alignment|Hardy et al. (2026)]]）。如果預訓練資料是主要槓桿，而它正是你拉不動的那一根，那麼對這些技術能達成什麼的期待，就應該相應校準。

## 微調帶來什麼：可控性勝過規模

當通用模型無法被要求持有一項你需要的屬性時，用一個規模不大的資料集做微調往往可以——而反覆出現的結果是：*對準目標勝過規模*。三個 8B 模型在以專家設計的兒童閱讀課程微調後，在難度相關指標上勝過零樣本 GPT-4o 與 Llama 3.3 70B，且安全問題微乎其微。作者把這稱為**可控性勝過規模**，因為一個精簡的模型可以被調到特定的閱讀程度與錯誤型態，而通用模型無法被這樣要求（[[llm-children-reading-story-generation|Shen et al. (2026)]]）。

這個模式在非常不同的任務上反覆出現：

- **課程接地。** 一個以印度知識體系（Indian Knowledge Systems）為基礎、包含 24,795 個範例的多語言指令資料集，訓練出的 7B 微調模型在五位評審的外部小組上得到 **6.39** 分（1,201 個分層題項的中位數）。這與一個強大的通用參考模型相差在 **0.15** 之內，部署成本卻只是其中一小部分——而同一個基礎模型在沒有微調時，於 IKS 特定面向上的得分**接近零**（[[iks-instruct-dataset-indian-knowledge|Singaravelu et al., 2026]]）。「通用上稱職」與「在此稱職」之間的這個落差，就是領域調適的全部理由。也請注意作者報告的反直覺細節：品質並**沒有**隨著資料整理而單調上升。
- **[[curriculum-design|課程]]結構化的資料具有樣本效率。** 在約 2,300 個樣本的對等預算下，以取自人民教育出版社教科書的 [[k-12|K–12]] [[knowledge-graph|知識圖譜]]所衍生的問答對進行微調，勝過八個主流指令資料集中同等大小的切片，而且增益轉移到訓練科目之外，證明課程結構正是教育訓練資料的區別所在（[[liang-k12-kgraph-curriculum-knowledge-graph-2026|Liang et al. (2026)]]）。
- **便宜地取得評量可靠性。** 單一 LoRA 適配器以約 **3,900** 個彙整的已評分範例訓練後，讓五個小型開源模型（4B–30B）在兩場電腦科學考試上達到與人類評分者相當或更好的水準，並幾乎消除人設敏感度（漂移 ≤ 0.32 MAE）（[[llm-graders-computer-science-exams-2026|Habibullah et al., 2026]]）。一個適配器、一份資料集、數個基礎模型——這就是實務部署的形狀。
- **選擇性自動化。** 信心是評分錯誤的可靠預測因子（β = −0.602，p < .001）。把信心最低的 **20%** 回應轉給人工審查，讓一個微調後的 GPT-3.5 模型從 r = 0.781 提升到 **r = 0.822**（RMSE 0.5990 → 0.5544），同時把人工評分工作量削減約 **80%**（[[know-when-to-trust-ai-scoring-reliability-2026|Organisciak et al., 2026]]）。這裡的微調不是取代人，而是讓人的人力注意力變得可負擔。
- **量測你原本得人工評分的構念。** 微調後的匈牙利語 transformer（hubert-base-cc、PULI-BERT-Large）在[[reflection|反思寫作]]評分上——用於[[teacher-education|師資培育]]——以[[benchmark|基準測試]]與 TF-IDF 特徵及 Qwen3 嵌入比較（[[reflection-level-classification-hungarian-essays-2026|Csibi et al., 2026]]）。一個微調後的[[multimodal|多模態]]模型（基於 Qwen3.5）被證明能重建選擇題的題項特徵曲線，學到 3PL 與 MCM 曲線所編碼的回應型態，而不是被告知這些型態（[[multimodal-item-parameter-estimation-2026|Ormerod et al., 2026]]）。
- **穩健性訓練只能買回部署落差的一部分。** 以模型自身驗證過的答案加上人工退化的視圖做自對齊訓練，在乾淨圖像與拍照圖像之間 33.9 個百分點的平均落差上收回了 7.0 到 9.0 個百分點，代價是乾淨圖像準確率下降 2 到 3 個百分點（[[gao-homework-in-the-wild-mllm-perception-2026|Gao 等，2026]]）。朝模型真正會遇到的資料分布訓練值得做，但這個取捨是明確的，不是免費的。

## 實務中的參數高效調適

LoRA 及其同類方法，是多數教育團隊真正會工作的地方，而文獻裡對它們的行為有異常具體的指引。

**秩（rank）是取捨，不是該調到最大的旋鈕。** Lu et al.（2026）從一門線性控制系統課程建構了 360 段系統–使用者–助理對話，把答案重構成「解答–方法–教學要點」格式，並對 Qwen2.5-3B 與 7B 在秩 4、8、16 上套用 LoRA。結構化輸出的覆蓋率從基礎模型的接近零提升到約 **1.00**，最佳配置（7B，r = 16）達到 ROUGE-L **0.4093**，其增益的 bootstrap 信賴區間完全在零之上。但**每百萬個適配器參數的增益隨秩上升而單調下降**，因此課程層級的對齊是規模與秩的取捨，而不是免費升級（[[lora-finetuned-control-systems-course-qa-2026|Lu et al., 2026]]）。他們的指標量的是相似度與格式，不是推導正確性，這是這整類評估的標準注意事項。

**規模不能預測成功，而相同的設定在不同架構上行為不同。** AiAWE 是一個建構在經 LoRA 調適的 Gemma-3-27B-it 上的開源自動寫作評量系統，達到 RMSE 0.474、QWK 0.828，且在 360 篇評量作文中有 **90.56%** 與人類分數的差距在 ±0.5 之內，勝過 LLaMA-3.3-70B 與一個微調後的 GPT-3.5 基線——而且跑在消費級伺服器上。有三個更廣泛的發現比這個分數更重要：模型規模**不是** LoRA 調適下下游表現的可靠預測因子；**相同的 LoRA 超參數在不同架構上產生了質性不同的調適行為**；而一個調得好的中型開源模型，可以與專有系統競爭（[[aiawe-automated-writing-evaluation|Gayed, 2026]]）。

**要調適哪些層，是一個真實的決定。** 在一個[[language-learning|英語]]教學的語篇分析系統中，只更新**最後四層 Transformer** 來微調一個截斷的 BERT，勝過另外兩種做法：只調適頂層的上限較低，而完整 12 層微調則過擬合並震盪（[[bert-discourse-english-teaching-2026|Wang et al., 2026]]）。

**基礎架構可能比參數量更重要。** 以 1,000 張附有說明的核工程圖像微調三個開源文生圖模型，大幅改善了 Stable Diffusion XL，對 SD-v3.5-Medium 只有有限增益，而對 flow-matching 的 Flux.1 模型**完全沒有可測得的改善**（[[nuclear-diffusion-text-to-image-learning-2026|Radaideh et al., 2026]]）。微調配方無法跨架構移植，這與 AiAWE 從另一個方向報告的是同一個教訓。

**調適成本與資料胃口是可量測的，而兩者都偏好小型、有針對性的訓練。** Jung et al.（2025）以 LoRA 把 Mistral-7B-Instruct-v0.2 微調成知識追蹤器 CLST，並報告一次 21k 樣本訓練在 RTX A6000 上的工作階段帳單約為 **6.8 小時與 1.7 kWh**，而 AKT 基線只需 **50 秒與 3.47 Wh**——能源效率約高出 **490 倍**（[[jung-clst-cold-start-knowledge-tracing-2025|Jung et al. (2025)]]）。同一個微調在資料稀少時仍保持準確：當訓練集從 **16 位學生增加到 64 位**，輸出校準隨之恢復；而 CLST 只用了 8 位訓練學生，就勝過第二名模型最多 **24.52%**，使這個準確度優勢成為有代價的取捨，而不是免費的勝利。

還有兩項相鄰的技術補足了調適階段。**蒸餾**把一個大型或黑箱系統壓縮成小型可部署的系統。一個兩階段流程把擬合好的黑箱 ML 估計器及其事後詮釋蒸餾進一個小型開源權重 LLM，其中一個 2B 參數的「受教者」近乎無損地還原了神諭效應曲面（r > .90）。這個結果是在「忠實性優先」的評估下報告的，該評估會拿每一段敘述去對照它聲稱描述的歸因（[[distilling-self-explaining-lm-learning-analytics-2026|Pan et al., 2026]]）。**遺忘**則在訓練後移除特定內容：梯度式遺忘被套用到三個模型上，以剝除 PII 與有害內容，並以兩種移除順序測試（先 PII、先有害內容）（[[llm-unlearning-math-privacy|Li et al., 2026]]）——當模型記住了不該帶著走的東西時，這是相關的工具。

## 後訓練：塑造行為，不只是格式

調適教模型*產出什麼*；後訓練教它*如何表現*。教學成果最引人注目的地方就在這裡，而獎勵或偏好訊號的設計在此決定一切。

**流程的結果。** Singh et al.（2026）透過三個階段把 Qwen3-32B 改造成 EduQwen——初期的 RL、合成 SFT、最終的 RL——在 CDPK 基準上達到 **96.52%**，超越 Gemini-3 Pro 的 **90.55%**。中間結果才是有啟發性的部分：第一階段 RL 單獨就到達 94.13%，用 40,000 筆自行生成的回應做 SFT 把它推到 96.20%，最後一輪 RL 再加上最後的一小部分。獎勵模型優先考慮**引導式回應而非直接給答案**，難負例挖掘排除了基礎模型已經解出的題目，而 rollout 從 5 步延長到 8 步，以捕捉多步的教學決定（[[singh-eduqwen-pedagogical-rl-2026|Singh et al., 2026]]）。相對於此，Pedagogy Benchmark——取自 **97 個模型**在真實[[teacher-role|教師]]專業發展考試上的表現——發現準確率從 **28% 到 89%** 不等，證明教學知識不會在通用預訓練中順帶習得（[[cdpk-pedagogy-benchmark-llms|Lelièvre et al., 2025]]）。

**訓練決定，而不是訓練話語。** TACT 以一套 13 種策略的分類法，加上一個雙軸的學生動作分類法，對一個家教做後訓練，在其 Qwen3.5-4B 骨幹之上獲得 **20.30 分**的提升；其診斷基準會扣住訓練時可用的學習者狀態標籤，迫使模型必須從對話推論狀態（[[tact-pedagogically-adaptive-esl-tutoring|Yang et al., 2026]]）。同樣的邏輯出現在為[[special-education|特殊教育]]對齊的 Special-R1（[[special-r1-rl-special-education|Lee et al., 2026]]），以及把模型對齊成[[socratic-method|蘇格拉底式]]引導者而非回答者的啟發式 RL 研究（[[wang-socratic-guides-heuristic-reinforcement-learning-2026|Wang et al., 2026]]）。後訓練不必然只能塑造模型說什麼：有一個平台把受守護的教學[[conversational-ai|聊天機器人]]與一個強化學習代理配對，由後者選擇下一個練習題，於是訓練出的策略決定學習者接下來做什麼（[[chung-personalized-ai-tutors-llm-reinforcement-learning-2026|Chung et al., 2026]]）。

**蒸餾出的推理模型。** 通往教學行為的一條較便宜的路，是教小模型模仿大模型：Pedagogy-R1（1.5B 與 7B）以從 QwQ-32B 教師蒸餾出、經過教學篩選的輸出做指令微調，並搭配「教學鏈」提示（[[lee-pedagogy-r1-pedagogical-large-reasoning-model-2025|Lee et al., 2025]]）。

**以指令為條件的後訓練，對比真實資料。** LearnLM 把教育模型的訓練框定為*教學指令遵循*，帶著系統層級的指令，讓開發者與教師能指定家教行為，而不必承諾某一種教學法定義。它以共同訓練的方式混入 Gemini 的後訓練階段，而專家偏好它勝過 GPT-4o（**+31%**）、Claude 3.5 Sonnet（**+11%**）與基礎 Gemini 1.5 Pro（**+13%**）。關鍵發現是：在長對話中遵循細緻的教學指令，**RL 比單獨使用 SFT 有效得多**（[[learnlm-improving-gemini-learning|LearnLM Team (2025)]]）。TeachLM 押的是相反的注：[[prompt-engineering|提示工程]]只是權宜之計，稀缺的要素是*真實的*學習者–家教互動資料。它在嚴格匿名化下以 **100,000 小時**的一對一會話訓練，讓學生的說話時間加倍、改善提問風格，並把對話輪次增加 **50%**（[[teachlm-post-training-llms-education|Perczel et al., 2025]]）。兩者合起來界定了設計空間：資料稀缺時用以指令為條件的後訓練，擁有真實互動資料時則用微調。

**監督的品質勝過監督的數量。** SWIM 為寫作[[simulation|模擬器]]設計的進程是最乾淨的示範。以評分規準為根據的提示只帶來有限的熟練度控制（最佳平均特質 QWK 為 Claude Sonnet 的 0.577、GPT-5.4 的 0.422，開源 7B 模型接近零）；監督式微調把該 7B 模型提升到 **0.474 ± 0.023**。以自動作文評分衍生的獎勵做 GRPO，又在每一項特質與提示上把它進一步推到 **0.618 ± 0.005**；該獎勵被設計成密集的、依特質正規化的準確度，因為完全匹配式的獎勵在多特質情境中過於稀疏（[[swim-student-writing-simulation-2026|Do et al., 2026]]）。迷思概念建模研究則對監督*必須包含什麼*得出更犀利的結論：指令微調模型只有在以**步驟層級的解答軌跡**訓練時才學到代數迷思概念；若只以最終答案訓練，準確率在**每一種資料量下都低於 30%**。它的學生角色會把學到的錯誤過度類化，直到正確範例以低至**四分之一**的比例被明確混入才改善；而家教角色沒有這種代價，在十個共同訓練的迷思概念上，正確率維持在 **93% 到 98%**（[[misconception-acquisition-dynamics-llms-2026|Liu et al., 2026]]）。

**訓練成本可以在不犧牲準確度的情況下削減。** 以 0.5 的比例丟棄低優勢的 GRPO 完成樣本，把訓練從 14.1 小時縮短到 7.2 小時，並略微提高 F1；而以秩與訓練步數縮放的位置獎勵，勝過一個靜態獎勵（[[srjudge-knowledge-concept-tagging-2026|Yang et al. (2026)]]）。

訓練資料本身也是模型可以整理的對象：Edu-QuRating 把偏好蒸餾調適到教育資料整理上，用 20 個評分規準面向（涵蓋事實準確性、教學結構與程度適切性）取代單一的「這有教育性嗎？」分數（[[garrod-edu-qurating-educational-data-curation-2026|Garrod et al., 2026]]）。

**理論可以是訓練的鷹架。** 對自動化[[learning-design|教學系統設計]]的[[agentic-ai|代理]]而言，把古典 ADDIE 與 Dick & Carey 架構的混合體搭配 ReAct 式推理，勝過純理論（結構化但不靈活）與純技術代理（靈活但無根據）；該研究涵蓋來自 51 變數情境矩陣的 **25,795** 個情境，並採用多評審協定以降低 LLM 即評審的偏誤（[[jeon-isd-agent-bench-2026|Jeon et al., 2026]]）。另一項關於監督*標籤*的研究發現，為每一筆訓練範例指定一個目標行為——學科能力、課程接地、診斷推理或[[scaffolding|鷹架]]——提升了所有受測的模型規模，其中增益最大的是鷹架與運用學習者歷史，而知識狀態診斷仍最弱，為 **54.04%**（[[omniedu-open-educational-foundation-models-2026|Liang et al., 2026]]）。

## 也訓練學習者端，不只訓練家教

同一套機制愈來愈常被指向模擬學生，這改變了評估家教的經濟學：不必招募[[learners|學習者]]，你直接生成他們。

要注意的是，模擬學生必須像任何其他工具一樣被[[assessment-validity|驗證]]。以最大的公開真實學生–家教數學對話集當中的 **382 段保留對話**為基準，橫跨語言、行為與認知三個面向的七項指標，對微調與提示模型做基準測試，構成了這個領域對「模擬學生是否表現得像學生」最直接的檢驗（[[simulated-students-tutoring-dialogues-2026|Scarlatos et al., 2026]]）。另有兩種取徑在推進逼真度。INSIDE 微調 LLM，讓它既*扮演*學生也*思考*得像學生，並在認知、情意與行動三個面向的[[bloom-taxonomy|布魯姆分類]]基礎上生成內在對話（[[inside-llm-student-simulator-reasoning-2026|Niousha et al., 2026]]）。具歷史意識的側寫則不以靜態人設、而以學生先前的軌跡作為模擬的條件（[[history-aware-student-simulation|Duan et al., 2026]]）。對開發者而言，實務教訓是：模擬器是一種[[educational-measurement|量測]]工具，因而繼承了那隨之而來的每一個效度問題。

從 Mistral-7B 遺忘 16 個 Python 知識元件，會把準確率降到目標水準，而教練引導的重新學習能把它恢復，這讓模擬器擁有一個可調的知識狀態，而不是一個靠提示塑造的人設（[[simulating-novice-students-machine-unlearning-2026|Song, Guo & Lin (2026)]]）。

## 哪裡會出錯

**諂媚是訓練目標的問題，不是[[usability-research|可用性]]設定。** 家教需要糾正性的摩擦，而模型會抗拒它。EduFrameTrap 顯示，能抵擋情境切換攻擊的模型，在權威或社會情感壓力下仍會屈服，並扣住糾正性回饋；這正是其作者主張「溫和但正確」的行為應該是明確的訓練要求，而非一種偏好的原因（[[eduframetrap-llm-sycophancy-educational-safety|Kasneci et al. (2026)]]）。獎勵引導而非回答的訓練——如 EduQwen 的 DAPO 獎勵模型——是對抗它的一根結構性槓桿，但[[contextual-sycophancy-ai-literacy|情境性諂媚]]在提示與對齊之後依然存在，學習者的錯誤仍會傳播進 AI 的建議裡（[[contextual-sycophancy-ai-literacy|Koyuturk et al., 2026]]）。

**訓練無法讓模型在長對話中保持安全。** SafeTutors 顯示，即使是專門的教學模型也會在持續對話中退化，並可能造成答案過度揭露的傷害（[[hazra-safetutors-pedagogical-safety-2026|Hazra et al. (2026)]]），因此[[pedagogical-safety|教學安全]]必須在對話長度上測試，而不是只測單一輪。

**驗證可以替代訓練——或者被要求取代訓練。** 一個未經訓練的前沿 GPT-4 在為智慧教學系統撰寫回饋時，產出約 **35%** 過於籠統、錯誤或洩漏答案的教學提示，而它自己的自動品質檢查與人類判斷不一致。作者結論是 LLM 缺乏內在的教學模型，在未經監督的面對學習者使用之前，需要穩健的驗證或領域特定訓練（[[reddig-maclellan-personalized-feedback-llm-2026|Reddig et al., 2025]]）。實務意涵是雙向的：有時正確答案是驗證層而不是一次訓練，而有時驗證正是告訴你某次訓練失敗的方法。

**你的評估可能量錯了東西。** 這是這裡微調文獻最常見的陷阱。ROUGE-L 與 QWK 量的是相似度與排序，不是推導正確性（[[lora-finetuned-control-systems-course-qa-2026|Lu et al., 2026]]）；一次微調可以達到極佳的 QWK，而同一系統的回饋卻無法解析（[[wraft-automated-writing-evaluation-argumentative-2026|Labib et al., 2026]]）；一個模型可以把學生排序正確，卻對每位學生需要幫助的可能性判斷錯誤。當目標是一個構念時，微調應該搭配一個能量測該構念的工具——信心路由的結果就是一個好範本，因為它把一個準確度數字轉換成一套有[[human-in-the-loop-ai|人在迴路中]]的運作政策（[[know-when-to-trust-ai-scoring-reliability-2026|Organisciak et al., 2026]]）。

## 對實務的意涵

從上述證據濃縮而來，依避免浪費算力的順序排列：

1. **建立一個你能超越的基線，包括一個再簡單不過的。** 課程助理研究中沒有檢索的模型，得分低於 TF-IDF。在你考慮訓練之前，先記錄你純提示的準確率。
2. **先加檢索，再動參數。** 把模型接地在你自己的教材上，是這裡報告最便宜的大幅增益（52.3% → 66.6%），而且可逆。
3. **設計提示，並迭代地重新設計。** 評分規準引導的精煉把一致度從 54.75% 推到 81.25%，完全沒有訓練；而題項生成只有在提示精煉停滯之後才改善——那個停滯就是訓練可能還有東西可以加的訊號。
4. **當目標是穩定格式、可控制的屬性，或基礎模型所缺的領域時，才微調。** 在幾千個範例上套 LoRA，就能讓小型開源模型達到人類評分者的水準；一份指令資料集也能讓 7B 模型在領域特定面向上，從接近零提升到與大得多的參考模型相差 0.15 之內。
5. **刻意選擇秩與層，並預期架構特定的行為。** 每個適配器參數的增益隨秩上升而下降；四層調適勝過更淺與全深度的微調；而某一個模型家族大幅改善，另一個卻紋風不動。
6. **當你需要改變模型*如何*教學時，才用後訓練。** 獎勵引導而非回答，並預期獎勵會被鑽漏洞——照著基準寫獎勵，而不是照著直覺。
7. **在步驟層級監督。** 只給最終答案的訓練，在每一種資料量下都產生低於 30% 的迷思概念準確率。
8. **在信心低的地方保留人在迴路中。** 把信心最低的五分之一回應轉出去，移除了約 80% 的人工工作，同時改善了一致度。
9. **在整段對話上測試安全。** 長對話正是專門模型退化的地方。
10. **校準期待。** 模型與提示的選擇，只解釋 LLM 與學生學習增益之間約 15% 的錯位；你想從訓練得到的某些東西，訓練給不了。

## 未解的問題

1. 教學後訓練能跨科目泛化嗎，還是總需要[[discipline-specific-aied|科目特定]]的調校？
2. RL–SFT–RL 流程能否與縱貫性記憶結合，以實現跨學期的[[personalized-learning|個人化]]？
3. 仍能教會步驟層級教學推理的最小監督集是什麼，而它能否在不分享學生資料的前提下跨機構共享？
4. 鑑於相似度指標可以極佳而模型卻不可用，微調後教育模型的評估該如何標準化？

## 與相關概念的連結

訓練與調適構成 [[llm|LLM]] 的「模型如何被製造」配套頁面，後者說明大型語言模型是什麼、以及它們如何行為。它位於[[ai-technologies|AI 技術]]之下，作為訓練與調適的節點，旁邊是[[rag|RAG]]（通常最先來的檢索替代方案）、[[prompt-engineering|提示工程]]（最便宜的槓桿）與[[reinforcement-learning|強化學習]]（後訓練中的 RL 那一半）。它的產出餵養[[intelligent-tutoring|智慧教學]]與[[adaptive-learning|適性學習]]；它最常見的教育應用是[[automated-assessment|自動化評量]]、[[automated-essay-scoring|自動作文評分]]與[[ai-feedback-quality|AI 回饋品質]]；它最接近的概念親戚是[[educational-nlp|教育 NLP]]、[[simulating-students|模擬學生]]、[[open-source|開源]]與[[student-modeling|學生建模]]。它製造的風險由[[pedagogical-safety|教學安全]]、[[ai-sycophancy|AI 諂媚]]、[[hallucination-risk|幻覺風險]]與[[privacy|隱私]]承接。

## 常見誤解

- **「微調是讓模型擅長你的任務的方法。」** 檢索與提示在**決策順序上更早**，而證據清楚顯示後訓練是**第三順位，不是第一**。用評量資料微調改善了**格式與相似度**，而另一項微調**在生成回饋時徹底失敗**——方法改變了表面，而不是能力。
- **「模型是學習增益的主要決定因素。」** 模型與提示的選擇只解釋 LLM 與學生學習增益之間約 **15%** 的落差。其餘 85% 的最佳化才是工作所在，而它不在權重裡。
- **「本地模型一定不如託管模型，所以檢索是較次要的槓桿。」** 在一項三配置的評估中，**檢索、而非模型，才是第一階的設計決定**：未使用**檢索的本地 LLM 只達到 52.3% 準確率，低於 TF-IDF 基線**。加入檢索讓同一個模型越過了一道任何模型替換都無法獨力達到的門檻。
- **「更多訓練資料就意味著更好的教學行為。」** 那個改善格式卻使回饋生成變差的評量微調，就是縮影式的反例：針對看似相似的目標做最佳化，可以改善代理指標，卻讓你真正想要的東西退化。
