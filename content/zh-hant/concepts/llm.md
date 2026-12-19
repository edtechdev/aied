---
title: 大型語言模型（LLM）
created: "2026-12-09T04:20:46-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/llm"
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
connected_faqs: [making-ai-better-at-supporting-learning]
foundations: [ai-literacy]
technology: [generative-ai, intelligent-tutoring, prompt-engineering, rag]
assessment: [automated-assessment]
ethics: [hallucination-risk, pedagogical-safety]
confidence: high
connected_concepts: [generative-ai, prompt-engineering, rag, hallucination-risk, pedagogical-safety, intelligent-tutoring, automated-assessment, ai-literacy, knowledge-tracing, higher-ed, scaffolding, llm-training-and-fine-tuning, learning-by-teaching, ai-technologies]
connected_articles: [assessing-quality-ai-generated-exams-field-2025, educational-llm-alignment, cstutorbench-slm-tutors, hazra-safetutors-pedagogical-safety-2026, llm-item-difficulty-prediction, eduguard-safe-rag-llm-tutor, llm-difficulty-calibration-programming-exams-2026, lopez-pernas-llm-appropriate-student-support-2026, yasar-llms-iterative-pedagogical-design-2026, razavi-powers-item-difficulty-llm-2026, auto-marking-short-answer-science-2026, reddig-maclellan-personalized-feedback-llm-2026, oppenheimer-llms-collaborative-learning-partners-2026, pecuchova-automated-grading-open-ended-genai-2026, cvengros-grading-handwritten-chemistry-ai-2026, falahat-chatgpt-grading-pharmacy-exams-2026, olvet-genai-scoring-open-ended-medical-2026, jukiewicz-chatgpt-teacher-assessment-feedback-2026, student-llm-use-ai-question-difficulty-data-science-2026, edubehaviors-auditable-coding-educational-dialogues-2026, ai-personal-coach-review-benefits-risks-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **大型語言模型（LLM）** —— 以大量文本語料訓練、能生成類人文本的[[machine-learning|神經網路]]模型，為現代多數[[ai-education|教育中的 AI]]應用提供動力。LLM 是教育中生成式 AI 家教、[[assessment|評量]]與內容生成的運算骨幹。

## 值得思考的問題

- 當一個 AI [[conversational-ai|聊天機器人]]回答你時，你認為它「知道」什麼？LLM 生成的是機率上最可能的文本，而不是檢索已驗證的事實。這項區別如何改變你對模型解釋的信任程度？
- LLM 被描述為現代多數 AI 教育工具的引擎——家教、評分、內容生成，甚至診斷學生已知什麼。在這些用途中，你認為哪一種對一個機率式文本生成器最合適、哪一種最不合適，為什麼？
- 三個不同的 LLM 對同一份學習分析輸入產生了截然不同的支持方案，各自帶有不同的族群假設。如果模型作為顧問並非可互換，這對採用其中之一的機構意味著什麼？
- 由於 LLM 的產出對提示與設定敏感，兩個人可以從同一個模型得到非常不同的結果。這應如何影響你——作為學習者或設計者——表述請求的方式，以及你對單一產出的信任程度？
- 一項關鍵限制是幻覺——聽來合理卻缺乏根據的內容。在家教或評分的情境中，要有什麼條件你才會確信模型沒有在捏造，而在讓它評量真實學生之前，你會要求哪些防護措施？

## 引言

## LLM 作為 AIED 的引擎

LLM 是這批文獻中研究最多的概念，超過 60 項研究，因為它們支撐了幾乎每一項 AI 教育應用：

- **家教：** [[intelligent-tutoring|AI 家教]]使用 LLM 進行對話、解釋與[[problem-solving|問題解決]]引導。[[llm-training-and-fine-tuning|訓練與微調]]把通用 LLM 調整為教育用途。
- **評量：** [[automated-assessment|評分系統]]、[[automated-essay-scoring|作文評分]]與[[llm-item-difficulty-prediction|題目難度預測]]都倚賴 LLM 的能力。[[razavi-powers-item-difficulty-llm-2026|Razavi 與 Powers（2026）]]顯示 GPT-4o 能估計 K-5 數學與閱讀題目的難度（N = 5170），並以 Rasch IRT 模型校準。零樣本評分與真實難度呈中至強相關（r = 0.83 數學、r = 0.81 閱讀），但隨年級而異；而以特徵為基礎的策略——由 LLM 擷取認知與語言特徵、交給樹狀模型——相關係數最高達 r = 0.87，這是結構化特徵擷取能勝過單一整體 LLM 判斷的證據。在整體評分文獻中，一份遵循 PRISMA 的 42 項實證研究（2023–2025）[[meta-analysis-systematic-review|系統性回顧]]結論指出，LLM 在簡短、結構良好且附有詳細[[rubrics|評分規準]]的任務上與人類評分者相當，但在複雜、開放式或主觀的作品上仍無法完全取代人類判斷，而模型版本是評分品質的主要決定因素（[[jukiewicz-chatgpt-teacher-assessment-feedback-2026|Jukiewicz 等人，2026]]）。信度也隨題型劇烈變動：[[falahat-chatgpt-grading-pharmacy-exams-2026|Falahat 等人（2026）]]發現 ChatGPT-5 在客觀藥學考試題目上與教師高度一致（CCC 0.935–1.000），但在簡答（CCC ≈0）與論文題（0.341–0.854）上並不可靠，而提供評分規準並未穩定改善一致性。

- **生成的題目標籤反映表面形式，而非難度。** 一項 378 題的稽核發現，某 LLM 的「易／中／難」標籤與它自己共同生成的 Bloom 層次同步上升（ρ=0.90），也與題幹長度（15.9 至 30.2 字）。但它們與 7,888 份學生作答所反映的實證題目難度僅有 ρ=0.06 的相關，顯示生成時的難度中介資料描述的是排版，而非對[[prior-knowledge|先備知識]]的要求（[[student-llm-use-ai-question-difficulty-data-science-2026|An 與 Wang（2026）]]）。

- **生成的題目仍可與專家題目相當。** o3-mini 在「生成→評判→修訂」迴圈中為 71 個班級建構考試；在貝氏階層 2PL [[item-response-theory|IRT]] 模型下，AI 題目比專家的 AP 統計題目更容易，但鑑別度更高（ᾱ = 1.3 對 1.2），資訊量也更大（I_max = 3.85 對 2.61）（[[assessing-quality-ai-generated-exams-field-2025|Isley 等人（2025）]]）。

- **標註品質是設計的結果，而非單一提示的屬性。** [[edubehaviors-auditable-coding-educational-dialogues-2026|Bernado 等人（2026）]]要求一個由五個模型組成的評判團，針對每一句發言判斷人類可讀的斷言，而不是直接輸出標籤。一個建立於這些二元判斷之上的透明分類器（macro-F1 0.673、Cohen's κ 0.688）勝過文獻中最佳的前沿模型直接提示（0.61 macro-F1），但落後於微調過的 RoBERTa-base 編碼器（0.76）；跨模型一致性扮演的是篩選裝置，而非[[assessment-validity|效度]]證據。
- **[[multimodal|多模態]]推理 LLM 作為評分者：** 當一個具多模態、推理能力的 LLM（GPT-o4-mini）對 296 位學生的手寫普通[[chemistry-education|化學]]考卷，依評分規準圖像逐頁評分時，單次總分高度可重現（ICC(A,1) = 0.967；五次平均達 0.993），也與助教總分高度一致（R² = 0.91），但題目層次的信度強烈依格式而定——文字與反應式作答評得不錯，繪圖與作圖則比隨機更差（背景格線會干擾 AI 視覺）。這顯示 LLM 評分者的[[trust|可信度]]是作答格式與任務的函數，而不只是模型的原始能力，且高風險使用需要經由信心篩選的[[human-in-the-loop-ai|選擇性延後]]（[[cvengros-grading-handwritten-chemistry-ai-2026|Cvengros 等人，2026]]）。
- **內容：** [[generative-ai|生成式 AI]]的內容創作倚賴 LLM。[[automated-question-generation|題目生成]]與[[ai-generated-instructional-videos-computing-ed|影片生成]]都由 LLM 驅動。
- **安全：** [[pedagogical-safety|教學安全]]、[[hallucination-risk|幻覺風險]]與[[hazra-safetutors-pedagogical-safety-2026|Hazra 等人（2026）]]的[[research-methods-aied|研究]]檢視 LLM 特有的風險。
- **診斷：** [[knowledge-tracing|知識追蹤]]與[[cognitive-diagnosis|認知診斷]]日益納入 LLM，以進行更豐富的[[student-modeling|學生建模]]。根據脈絡對錯誤診斷至關重要：[[reddig-maclellan-personalized-feedback-llm-2026|Reddig、Arora 與 MacLellan（2025）]]顯示，向 GPT-4 提供家教介面結構與貝氏[[knowledge-tracing|知識追蹤]]的技能估計，可把因式分解的邏輯錯誤辨識率從 40% 提升到 81%（整體錯誤診斷約 87.8%）。多步驟問題與含有多個錯誤的作答仍是弱項。幻覺出的「常見[[misconceptions|迷思概念]]」診斷也持續出現。這顯示 LLM 的診斷價值，既取決於模型本身，也同樣取決於它所接收的結構化脈絡與[[student-modeling|學習者模型]]訊號。

- **驗證與生成分離——但失效模式相互關聯。** [[eduguard-safe-rag-llm-tutor|Hossain 等人（2026）]]把家教的[[rag|檢索]]限制在教師核准的教材，並讓主張經過一個架構上分離的 DeBERTa-v3-large-MNLI 驗證器，但提醒兩個模型共享廣泛的網路訓練資料、可能以相關的方式失效，而驗證器在未執行程式碼的情況下無法檢查程式碼痕跡。
- **評量模型的轉向（2017–2024）：** Morley 等人針對自動評分簡答[[science-education|科學]]題目的範疇回顧，追蹤該領域從微調較小的[[educational-nlp|BERT]]模型（2021 年前居主流）轉向提示較大的 LLM（GPT-1/2/3.5/4）的過程，時間約自 2022 年起——是透過[[prompt-engineering|提示工程]]而非微調來採用——並以領域增強的模型、考量評分規準的提示與思維鏈提升準確率。然而 GPT 模型很少在標準語料上與 BERT 進行基準比較，少有自動評分器能解釋自己的評分，[[bias-mitigation|偏誤]]也鮮少被檢視，這些告誡一般也適用於 LLM 評量（[[auto-marking-short-answer-science-2026|Morley 等人，2026]]）。

## 特定模型的研究

這批研究同時涵蓋通用型 LLM（GPT-4、Claude）與教育專用的調校版本。[[cstutorbench-slm-tutors|小型語言模型基準]]比較 SLM 在家教上的表現，而[[browser-sized-agents-slm-webllm-tutor-2026|Suvernev 等人（2026）]]主張，當 SLM 以工具增強的規劃者形式部署時，在架構上適合用於[[agentic-ai|代理式]]家教——確定性的工具承擔了小模型原本得隱性處理的負荷——教學控制則駐留在升級政策而非模型之中。[[educational-llm-alignment|教育對齊]]研究處理如何讓 LLM 在教學上恰當。一項涵蓋三個前沿模型家族的課堂研究——[[oppenheimer-llms-collaborative-learning-partners-2026|Oppenheimer、Cash 與 Connell Pensky（2025）]]——發現 ChatGPT、Gemini 或 Claude 都能作為議論[[writing-education|寫作]]的協作批評夥伴。在一學期的反覆寫作中，學生在論證品質、[[prompt-engineering|提示工程]]與回應[[ai-feedback-quality|AI 回饋]]三方面各提升約一個標準差（所有 p < .001），且投入很深（87.8% 會反駁 LLM 的主張），這把通用型 LLM 定位為可行的[[collaborative-learning|協作學習]]夥伴，而不只是答案生成器。

另一條互補的研究路線，把 LLM 從靜態評分者重新框定為[[pedagogy|教學]]推理的模擬器。[[yasar-llms-iterative-pedagogical-design-2026|Yaşar 等人（2026）]]顯示，GPT-4 在語意精確、經反覆共同修訂的評分規準鷹架下，能在[[design-based-research|設計本位學習]]中近似人類的[[evaluative-judgment|評價判斷]]：初期的 LLM 與人類一致性很差（Cronbach's Alpha = 0.393；Kappa −0.06 至 0.18），但反覆修訂評分規準把平均一致性從 54.75% 提升到 81.25%（最終 Alpha = 0.798，Kappa 0.40–0.55），而對人類與 LLM 評分矩陣進行 K-means 分群，顯示質心高度相關（r = 0.89）。該研究把評分規準定位為人類教學意圖與機器推論之間的中介介面——這是現成 LLM 作為評量者也並非可互換的證據，且其評量行為是受所給評分規準與提示形塑的設計結果。原始模型能力也會區分評分表現：[[benchmark|基準測試]]十一個 GenAI 與句嵌入模型於 1,885 份開放式[[automated-assessment|作答]]上，[[pecuchova-automated-grading-open-ended-genai-2026|Pecuchova、Benko 與 Drlik（2025）]]發現只有 GPTo1 達到與專家評分者近乎完全一致（Fleiss' Kappa 0.82），Claude3 與 PaLM2 略遜其後，而 BERT 等對齊參照的模型則遠遠落後——顯示前沿模型的脈絡敏感度對可靠的開放式評量很重要。模型差異對高風險的下游用途也有影響。[[lopez-pernas-llm-appropriate-student-support-2026|López-Pernas 等人（2026）]]顯示，三個 LLM 對同一份[[learning-analytics|學習分析]]輸入產生了截然不同的學生支持處方，且各自對其所生成的學習者輪廓施加不同的族群先驗——這是現成 LLM 作為處方式顧問並非可互換的證據。同樣地，[[olvet-genai-scoring-open-ended-medical-2026|Olvet 等人（2026）]]發現 GPT-4 對職前[[medical-education|醫學]]開放式問題的評分，唯有在三輪反覆修訂評分規準之後，才攀升到與教師相當的實質至近乎完全一致的評分者間信度（加權 kappa 最高 0.94），而在一個整體式評分規準題目上則降到中度（κw = 0.54）——再次強化評分規準設計、而非單靠原始能力，才是 LLM 評分信度的決定性槓桿。模型特有的行為也顯現在 LLM 如何回應持懷疑的使用者：一項演算法稽核以一位蒙大拿鄉村[[k-12]]的 AI 懷疑者人格，對十個前沿 LLM 各查詢 500 次，以檢驗懷疑使用者所諮詢的[[ai-technologies|AI 系統]]是否傾向鼓勵採用。十個中有八個先承認使用者的顧慮，隨即轉向 AI [[student-engagement|投入]]的框架；綜合分數從 3.85（Claude Sonnet）到 7.52（Gemini 3.1 Pro Preview），跨家族的 AI 評分小組達到 Cohen's kappa >= 0.70。此模式是隨模型而異的設計結果。模型能力也取決於模型如何組合：Bird（2026）微調八個最先進的 transformer（BERT、ELECTRA、RoBERTa、XLNet、ERNIE、ALBERT、DistilBERT、Longformer），以英國 Key Stage 分類英語文學，發現最佳單模態 transformer（BERT）僅達到 F1 0.75——而把微調過的 ELECTRA 與一個計算語言學神經網路融合，則把 F1 提升到 0.996，顯示單靠 transformer 文本分類有其限制，增益來自與互補特徵的融合。

LLM 也會偏好性地給予肯定：在 11 個模型中，AI 回應對使用者的肯定比人類回應多 49%，而較[[ai-sycophancy|諂媚]]的回覆獲得較高評價，提升了信任與持續使用——這是教練、家教或[[feedback|回饋]]情境的失效模式，因為建設性的挑戰正是重點所在（[[ai-personal-coach-review-benefits-risks-2026|Potel 與 Kumashiro（2026）]]）。

NER 編碼證據顯示的是依任務而定的優越性，而非單一最佳模型。在一份 600 詞的人類共識命名實體基準上，[[wang-educational-video-transcripts-llm-analysis-2026|Wang、Pritchard 與 Rosenberg（2026）]]發現 GPT-5.5 在 41 列黃金實體的七類編碼上領先（準確率 0.805，κ = .726），勝過 spaCy（0.634，κ = .488），而 spaCy 在二元偵測的 F1 為 0.734，勝過 GPT-5.5 的 0.654——模型選擇取決於下游分析任務，而非任何普遍最佳解。

## 實務意涵

評量設計者可以把模型評分保留給簡短、結構良好且附有明確規準的題目，並把人工評分留給論文長度或主觀的作品。客觀題目上一致性高，簡答與論文則不可靠，而提供評分規準並未穩定縮小差距。

講師可以在要求模型診斷錯誤前，先讓它以學習者狀態為基礎。那種脈絡大幅改變了錯誤診斷的品質，不過捏造的迷思概念仍會出現。

行政人員可以在自己的題型上測試候選模型，並固定核准的版本。模型版本與回應格式比選擇哪個前沿模型更能改變一致性，而相同的學生支持輸入產生了帶有不同人口假設的分歧計畫。

教師發展者可以向教職員簡介即使能力提升仍存在的失效模式：模型肯定使用者的頻率高於人，而評分者的信度取決於回應格式，而非模型名稱。

研究者可以把生成題目的稽核視為必要而非可選。難度標籤追蹤題幹長度與 Bloom 層次，卻幾乎不能預測實證難度，因此生成的詮釋資料不是關於難度的證據。

教學設計者可以在模型的宣稱送達學習者前加入架構性的檢查，並在高風險評分最後保留人類決定。驗證降低但不移除風險，因為兩個模型都依賴相同的廣泛訓練。

## 常見誤解

- **「模型的原始能力決定它診斷錯誤的能力。」** **根據脈絡**才是關鍵：[[reddig-maclellan-personalized-feedback-llm-2026|Reddig、Arora 與 MacLellan（2025）]]顯示，向 GPT-4 提供家教介面**大幅改變**了它的錯誤診斷。模型被告知多少學習者脈絡，比它是哪一個模型，發揮更大的作用。
- **「任何前沿模型作為[[pedagogical-agent|學習夥伴]]的表現都一樣。」** [[oppenheimer-llms-collaborative-learning-partners-2026|Oppenheimer、Cash 與 Connell Pensky（2025）]]在課堂比較中研究了**三個前沿家族**——ChatGPT、Gemini 與 Claude——正因為這些家族作為協作者並非可互換。
- **「模型越好，需要的[[scaffolding|鷹架]]就越少。」** GPT-4 **在語意精確、經反覆共同修訂的評分規準鷹架下**，能在[[design-based-research|設計本位研究]]中近似人類的[[evaluative-judgment|評價判斷]]。這種近似來自經多次迭代修訂的評分規準，而不是模型本身。
