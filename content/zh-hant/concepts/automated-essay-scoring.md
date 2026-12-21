---
title: 自動作文評分
created: "2026-12-09T04:58:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/automated-essay-scoring"
source_updated: "2026-12-15T17:05:00-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
contributors: [editor]
connected_podcasts: [compressed-to-the-middle]
connected_videos: [demystifying-ai-grading]
connected_resources: [moodle-qtype-aitext]
type: concept
foundations: [ai-literacy]
technology: [generative-ai, llm, prompt-engineering]
assessment: [assessment, automated-assessment]
discipline: [writing education]
level: [higher ed, k 12]
confidence: high
connected_concepts: [bias-mitigation, equity-in-ai-education, automated-assessment, language-learning, educational-measurement, k-12, prompt-engineering, writing-education, ai-literacy, assessment-validity]
connected_articles: [xu-explainable-ai-essay-scoring-cot-2026, xin-auditable-automated-essay-scoring-2026, reflection-level-classification-hungarian-essays-2026, wraft-automated-writing-evaluation-argumentative-2026, automated-essay-scoring-critical-thinking-physics-2026, opraise-automated-marking-ai-assessment-2026, human-in-the-loop-ai-scoring-national-assessment-2026, zhang-races-consistent-essay-scoring-llms-2026, ai-scoring-language-bias-physics, choi-anchor-aes-prompting-2025, icle-plus-plus-essay-scoring, llms-do-not-grade-essays-like-humans-2026, psyscore-essay-scoring-zpd-feedback, self-referential-l2-writing-llm-assessment, aiawe-automated-writing-evaluation, automated-scoring-learning-diagnosis-mechanism-2026, llm-essay-scoring-feature-weighting-2026, llm-essay-assessment-framework-reliability-2026, falahat-chatgpt-grading-pharmacy-exams-2026, know-when-to-trust-ai-scoring-reliability-2026, swim-student-writing-simulation-2026, porcaro-ai-grading-benchmark-2026, ribeiro-teachers-writing-analytics-adoption-2026, llm-automated-essay-scoring-prompt-engineering-2026, liu-copilot-essay-rater-ethical-reasoning-2026, johnsi-multi-llm-essay-scoring-2026, celik-lost-middle-examining-scoring-reliability-2026, ryoo-automated-scoring-korean-essays-utilizing-2026, li-assisted-evaluation-revision-patterns-young-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-09"
    agent: hermes-agent

---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **自動作文評分（AES）** —— 以 AI 評估並評分書面作文，涵蓋傳統統計取徑、微調語言模型，以及日益普及、以[[llm|LLM]]為基礎的提示策略。AES 的[[research-methods-aied|研究]]涵蓋評分準確度、公平性與偏誤、心理計量效度，以及對教育者而言的實務[[accessibility|可及性]]。

## 值得思考的問題

- 自動作文評分已從傳統統計模型走向以 LLM 為基礎的提示。張力是實務性的：微調模型評分表現好，但對大多數教育者而言並不實際。在你自己的情境裡，你會優先選擇哪一種，為什麼？
- 一項重要發現是：只要在提示中放入範文，就能讓 LLM 與人類的一致性接近人類與人類之間的可靠度——而且較便宜的模型可以追上較昂貴的模型。這對「AES 的品質有多少取決於模型、多少取決於如何提示」說明了什麼？
- 對語言背景多元的學生，分數可能系統性偏低。在閱讀之前，如果你看到 AI 給一位非母語者的作文較低的分數，你會先假設那是「偏誤問題」，還是就當成「那個分數」？什麼會改變你的回應方式？
- 自我參照取徑以學生自己的先前作品、而非母語者常模為比較基準，來評估 L2 寫作者。比較基準的選擇如何改變一個分數的意義——而它可能對哪些學生更公平？
- 當 AES 用於回饋而非評分時，就與形成性評量交會。機器對一篇作文的回饋，什麼時候對正在發展中的寫作者真正有用，什麼時候又可能壓平人類編輯會給予的那種[[qualitative-research|質性]]回饋？

## 引言

自動作文評分在教育科技中有長遠的歷史，從早期統計模型到現代以 LLM 為基礎、不需大量預先評分資料集就能整體評估作文的取徑。AES 研究的關鍵張力在於準確度與可及性之間——微調模型雖能達到優異結果，卻耗費大量資源，對大多數教育者並不實際。

- **[[zhang-races-consistent-essay-scoring-llms-2026|Zhang 等人]]**的 RACES 以獎勵對齊讓 LLM 作文評分既準確又一致，回應了 AES 效度的一項核心關切。

[[xu-recentering-humans-ai-assisted-writing-scoring-2026|Xu、Lu 與 Abdi（2026）]]回顧十二項比較 AI 與人類評分 EFL 學術寫作的研究，整體報告中度一致性，在表層語言特徵上最強，在組織、連貫性與論證發展上最弱，而公平性極少被檢視。

在[[primary-education|高年級小學]]的回應文本寫作中，[[correnti-erevise-validity-argument-formative-assessment-2026|Correnti 等人（2026）]]發現，針對學生使用證據情形所提供的[[ai-feedback-quality|自動化回饋]]改善了特徵分數，而修改品質取決於教師是否在討論中採納該回饋，而不只取決於系統本身。

## 關鍵研究主題

**以提示為基礎的 AES** 已成為最可及的取徑。**[[choi-anchor-aes-prompting-2025|Choi 等人的錨定範文研究]]**顯示，在提示中放入範文可讓 LLM 與人類的一致性接近人類之間的可靠度，GPT-4o mini 以更低成本達到與 GPT-4o 相當的結果。這連結到更廣泛的[[prompt-engineering|提示工程]]研究，並使 AES 對[[teacher-role|教師]]使用變得可行。

**心理計量與特質層級評分** 超越整體分數。**[[psyscore-essay-scoring-zpd-feedback|PsyScore]]** 提供具心理計量意識的框架，進行特質調適評分，並附上以[[sociocultural-learning|ZPD]]為基礎的回饋。**[[icle-plus-plus-essay-scoring|ICLE++]]** 為整體作文評分建模細緻特質，推進自動化評估的精確度。

- **以推理軌跡作為解釋。** [[xu-explainable-ai-essay-scoring-cot-2026|Xu 等人（2026）]]微調 Qwen 模型，讓它在評分前先依四項 IELTS 特質推理，再依評審偏好套用 PPO。平均 QWK 從 0.5253（7B，僅 CoT）升至 0.5410（72B），而在 PPO 與 CoT 並用下，回饋 BLEU 從 0.2371 升至 0.2873；單靠規模擴增貢獻有限，從 7B 到 72B 只增加 2.5% BLEU。

- **以可稽核性作為評分目標。** [[xin-auditable-automated-essay-scoring-2026|Xin（2026）]]建置一套 ASAP 流程，其回饋層為每一項弱特質附上作文證據，並提供教師審閱旗標。Macro QWK 為 0.738，其最佳純評分器為 0.739，而以[[rubrics|評分規準]]為基礎的回饋達到 Trait Recall@2 0.829 與 0.912 的有效證據率，而僅用評分規準的回饋則未引用任何內容。

- **維度層級的特質評分受各維度背後資料所限。** [[automated-essay-scoring-critical-thinking-physics-2026|Firdausi 等人（2026）]]以 Ennis 的 FRISCO [[critical-thinking|批判性思考]]框架，針對 106 篇印尼十一年級[[physics-education|物理]]作文（83 篇訓練、23 篇測試，三位教師評分者在每個維度上的 kappa 一致性為 0.78–0.84），為每個維度各訓練一個分類器。一致性集中在表達而非推理：二次加權 kappa 在 Clarity 達 0.763、Situation 達 0.728，但 Focus 僅 0.374、Reason 0.332、Inference 0.227。其序位訊號是製造出來的，而非觀察到的。合成的 level-1 作文（由模板生成、裁切至原長度的 20–40%、移除關鍵詞）加上 LLM 改寫，使 Focus 從 0.028 的基準提升 +0.346 kappa——而某個配置達到 0.652 準確率卻僅有接近零或負值的 kappa——因此在序位式 AES 中，準確率不是可用的選擇標準。

**偏誤與公平性** 是關鍵關切。**[[ai-scoring-language-bias-physics|Feser & Tschisgale]]** 發現 AI 評分系統性低估語言背景多元的學生，凸顯 AES 部署中[[bias-mitigation|偏誤緩解]]與[[equity-in-ai-education|公平]]考量的必要。

**教師希望分數被呈現為可審閱的，而不是最終的。** 九位經驗豐富的巴西[[k-12|高中]]寫作教師評估一款 [[ai-education|AIED]]-Unplugged 作文評分應用程式，給予高度評價——SUS 中位數 92.5，TAM 在有用性、易用性、相關性與使用意圖上的中位數為 7，結果品質為 6。他們主動且未被詢問地表示，報告應帶有螢幕上的警告，說明它並非完全可靠、且必須經審閱才能讓學生看到；一位教師把這項義務解讀為正面特性（[[ribeiro-teachers-writing-analytics-adoption-2026|Ribeiro 等人（2026）]]）。他們要求更多細節而非更少：各能力項的診斷、整體摘要、供自己填寫評論的欄位，以及具體的改進示例。當效度研究爭論一致性比率時，這些使用者要求介面把系統與教師之間的判斷分工寫進去。

**與人類評分者的分歧是系統性的，不是隨機的。** 未經調校的 GPT 與 Llama 模型與人類分數僅呈弱一致性（QWK ≈ 0.17–0.28，而兩位人類評分者之間為 0.72），且偏誤方向取決於品質——對短篇、發展不足的作文偏高，對長篇、優秀但帶有少數表層錯誤的作文偏低（[[llms-do-not-grade-essays-like-humans-2026|Mathew 等人（2026）]]）。

**L2 與自我參照評量** 探討非母語寫作情境。**[[self-referential-l2-writing-llm-assessment|以側寫為基礎的 L2 評量]]** 採用自我參照取徑，把學生寫作與其自身先前作品比較，而非與母語者常模比較。

**[[explainable-ai|可解釋性]]與特徵加權** 打開 LLM 究竟如何評分的黑箱。**[[llm-essay-scoring-feature-weighting-2026|Wang 等人（2026）]]** 以十六項文本特徵，比較三種 LLM（Qwen、GPT、Gemini）與人類評分者在非母語英語作文上的表現，發現整體一致性很強，但加權方式明顯不同：LLM 強調語法準確度、詞彙精緻度與句法複雜度，而人類評分者優先考量內容完整性與視覺呈現。關鍵在於，LLM 會隨語言程度調整加權——對低程度學生更重視語言錯誤，對高程度學生則越來越獎勵語言的精緻度——而人類評分者維持較穩定的框架。**[[llm-essay-assessment-framework-reliability-2026|Liu、Ye 與 Yan（2026）]]** 進一步提出五模型評估框架（GPT-4.1、Llama 4 Maverick、Gemini 2.5 Flash、Claude Sonnet 4、DeepSeek R1），以 60 篇長作文為樣本，用因果發現揭示不同的評鑑啟發式。多數模型優先考量詞彙精確度與流暢度，其他模型則強調句法複雜度或跨領域整合，另有一些顯示不一致、分數壓縮或系統性低估。這些研究共同確立：AES 的效度不只取決於整體一致性，也取決於模型*如何*加權各項特徵，以及該加權是否在學習者次群體之間穩定——這直接為[[assessment-validity|評量效度]]與[[bias-mitigation|偏誤緩解]]的稽核提供依據。

**題型界線與作文評分的極限。** 在一場混合題型的大學考試中，[[falahat-chatgpt-grading-pharmacy-exams-2026|Falahat、Das、Bhaumik 與 Thambi（2026）]]發現 ChatGPT-5 與教師評分在客觀題上的一致性達顯著至幾近完美的程度（CCC 0.935–1.000），但在開放式作答上急遽下降——簡答題接近零甚至為負，論述題僅 0.341–0.854——而結構化評分規準並未穩定改善論述題的一致性。這界定了 AES 效度的範圍：模型的流暢度對界定明確的題目有幫助，但不會轉移到整體式作文評分，因為在那裡，對部分給分作答的情境詮釋仍偏向[[human-in-the-loop-ai|人類判斷]]。

**診斷一致性中的議題類型界線。** [[automated-scoring-learning-diagnosis-mechanism-2026|Yao 與 Fan（2026）]]以 DeepSeek-R1 在修改前標記特定的寫作議題，並在三個循環中把其標記與教師診斷比較（平均 F1 = 0.768，SD = 0.037）。一致性在具局部線索的議題上最高，例如詞彙選詞（F1 = 0.824），在議題取決於主張—證據關係時最低（來源使用與證據，0.579），因此在診斷角色上的一致性取決於議題類型，而不只取決於模型或提示。
**評分規準分布偏斜會使總體評分指標產生誤導。** 對某項評分規準維度的評分，可能是標籤分布偏斜的分類任務，而非連續分數。在 1,954 篇匈牙利學生作文中標記[[reflection|反思]]層級 0-3 時，68% 的作文落在層級 3，1.8% 落在層級 0，最佳淺層配置（SMOTEBoost 搭配 Qwen3 嵌入）在準確率、F1 與 ROC-AUC 平均後達到整體分數 0.7176，最佳微調 transformer 為 0.6872。然而某個 RidgeClassifier 配置以僅 0.5162 的準確率達到 0.7131 的 ROC-AUC，而類別平衡降低了每一項指標（準確率從未使用時的 0.6672 降至使用時的 0.6408）。作者把模型選擇讀成「哪一項指標重要」的問題，transformer 是靠少數類別的敏感度、而非總體一致性取得其地位（[[reflection-level-classification-hungarian-essays-2026|Csibi 等人，2026]]）。

**高風險部署的實地證據。** 來自真實高風險部署的實地證據（[[human-in-the-loop-ai-scoring-national-assessment-2026|烏拉圭的 *Acredita EB*，2024–2025；Curi 等人]]）顯示，經提示工程的 GPT-5 在一份 15 題的分析式西班牙語評分規準上，與受訓人類評分者達到 60–80% 的一致性，多數題目約比人類評分者間一致性低五個百分點，而低於人類的程度從未超過 15 個百分點。跨次執行一致性幾乎對所有題目都高於 90%。詞彙、句法與拼寫是最弱的維度，拼寫題必須交給確定性的文法檢查器（LanguageTool，68% 準確率、100% 一致性），因為詞元層級的拼寫法正是模型最不穩定之處。為某一考試版本建置的提示只需做主題特定的修改即可轉用到下一版，而 AI 系統性地比人類更嚴格——是低估而非高估。對 AES 設計而言，教訓是以提示為基礎的評分即使在國家級考試中也能接近人類一致性，而其殘餘弱點位於低階語言慣例層次，而非整體的[[writing-education|寫作]]品質。

詞元層級的信心、機率加權評分與集成，各自都改善了發散性思考評分的一致性——疊加技術達到 r = 0.846（RMSE = 0.4848），而只把信心最低的 20% 作答轉交人工審閱，就把人工工作量削減約 80%（[[know-when-to-trust-ai-scoring-reliability-2026|Organisciak & Acar（2026）]]）。

**人類[[benchmark|基準]]，以及它能與不能授權什麼。** [[opraise-automated-marking-ai-assessment-2026|OpRaise 研究]]是現有最強的一項測試，用來檢驗 LLM 評分是否已可例行使用，而它的答案取決於基準而非模型。它比較三套前沿系統（Claude Opus 4.6、GPT-5.4、Gemini 3 Flash），各自在 27 種提示配置下（涵蓋評分規準具體度、校準與評分策略），對照來自三所英國[[higher-ed|大學]]、125 位學生的 761 篇真實心理學作文的調節後分數。人類分數被採為基準真值，因為學術判斷是社會公認的標準，而作者指出人類評分者彼此之間僅有中度一致性——這界定了我們能合理要求 AI 與人類一致性達到多強。對照該基準，英國學位等級的一致性介於**依機構而異的 35% 至 65%**（Cambridge 63%、Nottingham 53%、Manchester Metropolitan 35%），且無法在機構之間轉移，因此報告的核心建議是針對機構自身的[[assessment|評量]]材料進行在地驗證。有兩項發現可推廣到該樣本之外。第一，可靠度與一致性會分離：每個模型重複評分的結果幾乎完全相同（ICC 1.00、1.00、0.97），模型彼此之間的一致性高於與人類的一致性（三模型 ICC 0.91），然而三者僅在**56%** 的提交作品上對學位等級達成一致——自我一致不是效度。第二，AI 分數向量尺中段壓縮（壓縮分數 0.47–0.82，AI 與人類平均上一致的交會點落在 50 幾分後段至 60 幾分前段），使 AI 恰好在區分 First 與 Upper Second、及格與不及格的等級邊界上最不準確。詞彙廣度、連接詞、句型複雜度與文本長度以微小但顯著的效果預測 AI 分數，而它們與人類分數的關係大致可忽略——這是[[ai-scoring-language-bias-physics|語言偏誤]]疑慮的直接示範，且沒有任何受測的提示策略能消除它。

**AES 作為訓練訊號，而非裁判。** 評分模型通常被當作評估者研究，但 SWIM 把它當作獎勵函數。[[swim-student-writing-simulation-2026|Do、Kontak 與 Sachan（2026）]]凍結一個多特質 AES 驗證器，對生成的學生作文評分，把預測的特質側寫轉成每篇作文的稠密獎勵（與目標側寫的平均特質正規化距離），用於 GRPO，且刻意不採用 Quadratic Weighted Kappa 指標本身。QWK 定義於一批目標—預測配對之上，不是逐樣本訊號，而在多特質情境下精確匹配獎勵又過於稀疏。所得增益再對照一個 DeBERTa 評分器與一個策略從未訓練過的僅供評估驗證器重新檢核（0.598 對 SFT 的 0.479，0.647 對 0.501），這項檢核區分了真正的能力控制與對[[reinforcement-learning|獎勵模型]]的適應。對 AES 研究而言，這是第二項效度要求：被當作訓練目標的評分器會成為被最佳化的對象，因此它自身的特質加權與語言偏誤會傳播到生成器所學的一切。同樣的特徵加權不對稱（語法準確度、詞彙精緻度與句法複雜度被模型賦予比人類評分者更高的權重）如今形塑的是訓練，而不只是分數。
**評分與回饋需要不同的方法，因此系統應將兩者分開。** [[wraft-automated-writing-evaluation-argumentative-2026|Labib 等人（2026）]]把一套 TOEFL 論證文寫作系統建成三個模組——評分、語法與書寫規範的表層回饋、以及組織、連貫性與論證的深層回饋——而非由單一模型做全部三件事。在某個模組上勝出的做法會在另一個模組上落敗：對 480 篇具基準分數的專有作文中的 120 篇進行 GPT-4o 的監督式[[llm-training-and-fine-tuning|微調]]，並在剩餘的 360 篇上測試，在 0-5 量尺上達到二次加權 kappa 0.84 與 RMSE 0.44，領先 Wang 與 Gayed（2024）的基準（QWK 0.78、RMSE 0.57）。然而同樣的微調對回饋模組產生不可用的輸出，那裡是靠直接提示 Claude 3.7 才生成教師認可的評語。
**帶來大部分增益的是提示，而不是評分規準。** [[llm-automated-essay-scoring-prompt-engineering-2026|Tao 與 Min（2026）]]藉由加入具分數的校準範例與要求的理由說明，把與 CEFR 標籤的一致性從 kappa 0.488 提升至 0.829，而單獨提供詳細評分規準則使其降至 0.460。

### 與相關概念的連結

AES 位於[[automated-assessment|自動化評量]]、[[writing-education|寫作教育]]與[[generative-ai|生成式 AI]]的交會處。當它用於回饋而非評分時，與[[formative-assessment|形成性評量]]相連；當它整合進迭代式寫作歷程時，與[[feedback|回饋迴路]]相連；當教育者理解並校準 AES 工具時，則與[[ai-literacy|AI 素養]]相連。[[assessment-validity|評量效度]]與[[educational-measurement|教育測量]]這兩個概念，對於確保 AES 分數有意義且公平至關重要。
- **一致性、誤差，以及混合式評分器多加了什麼。** 在一個小型的開放式行銷寫作語料中，LLM 在與人類評分者的絕對一致性上，勝過確定性規則與等權重混合式（ICC(2,1) .435 對 .266 與 .091），混合式顯著比單獨的 LLM 更差。分數離散度與一則近乎空白的作答顯示，這類估計對語料組成的依賴有多強（[[automated-scoring-marketing-posts-agreement-2026|Li，2026]]）。

開放系統也是這幅圖像的一部分：AiAWE 以經 LoRA 調適的 Gemma-3-27B-it 評分論證文，在 360 篇評估作文中達到 QWK 0.828、且有 90.56% 落在人類分數 ±0.5 之內——並報告在 LoRA 調適下，模型規模並不能可靠預測下游表現（[[aiawe-automated-writing-evaluation|Gayed，2026]]）。

- **「一致性最好的受提示模型就是最強的作文評分器。」** 在 ASAP 2.0 上，兩位專家評分者已發表的一致性為 **κ 0.745**，沒有任何受提示模型的點估計達到它：22 個模型的點估計從 **0.155** 到 **0.727**，而有 **18** 個的整個區間都低於該值。一個微調的 DeBERTa 評分器達到 **0.809**，而僅計算作文長度的規則達到 **0.636**，高於 **22** 個模型中的 **16** 個，儘管每個模型都保有超出長度之外的一致性。[[porcaro-ai-grading-benchmark-2026|要打敗的基準是訓練過的評分器，而不是路上遇到的模型]]。

## 近期證據

2026 年的一項測量研究把 Microsoft Copilot 作為評分者，與十位人類一起評閱 100 篇倫理推理作文。Copilot 的嚴苛度（+0.73 logits）落在人類範圍內，其評分量尺也有序，但在分析式規準上，與人類配對的精確一致性崩塌（B = .15、C = .19、D = .28），即使在這些規準上係數 alpha 上升（例如 .85 升至 .90）。這種規準層級的分裂，支持對結構化評分規準維度採取輔助性使用，而對詮釋性維度保留人類判斷。見[[liu-copilot-essay-rater-ethical-reasoning-2026]]。

## 對實務的意涵

- 教師可以在轉用更大的模型之前，先在提示中加入幾篇已評分的範文，因為一旦向提示提供錨點，較便宜的模型就能與更強的模型匹敵。

- 方案領導者可以把評分與回饋當成兩套分開的工具來運行，因為提升了作文分數的微調，卻為學生產出了無法使用的評語。

- 評量設計者可以呈現一項特質分數，並附上其背後的作文證據與一個審閱標記，讓教師能看見模型是對什麼做出反應。

- 教師發展人員可以查核語法與詞彙特徵在多大程度上驅動了分數，因為模型對語言特徵的加權與人類讀者不同。

- 研究者可以在自己機構的作文上驗證評分器，因為一致性會隨大學而異，並在成績邊界處壓縮。

- 教師可以向學生顯示一則警告，說明分數是暫時的且必須經過審閱，正如評估該應用程式的教師所要求的。

## 常見誤解

- **「自動評分的結果反映了學生的寫作。」** 序位訊號可以是**製造出來的，而非觀察到的**——以模板生成、退化至**原長度的 20-40%**、移除關鍵詞所建構的合成 level-1 作文。在刻意建構的極端值上驗證過的系統，可能從未在它將遇到的分布上受測。
- **「總體準確率就是要報告的指標。」** **偏斜的分布會使單一的總體分數產生誤導**：對某項評分規準維度的自動化評估，常是標籤分布極不均衡的分類任務，其中高準確率與有用的區辨力會分離。
- **「實地部署尚未被評估。」** 存在來自真實高風險部署（**烏拉圭的 Acredita EB，2024**）的實地證據，這是本研究文獻中最強形式的證據，也是大多數評分準確度研究從未提供的證據。
