---
title: 文化回應教學
created: "2026-12-09T04:04:59-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/culturally-relevant-pedagogy"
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
foundations: [ai-literacy, curriculum-design]
technology: [generative-ai, intelligent-tutoring, llm]
ethics: [equity-in-ai-education, inclusive-learning]
audience: [learners]
level: [k 12, higher ed]
confidence: high
connected_concepts: [equity-in-ai-education, curriculum-design, ai-literacy, k-12, teacher-ai-competency, teacher-role, bias-mitigation, critical-pedagogy, human-in-the-loop-ai, student-experience, higher-ed, language-learning, cs-education, pedagogy]
connected_articles: [zhai-science-literacy-generative-ai-coherence-2026, llm-cultural-relevance-k12, civic-education-ai-lesson-plans, ojeda-ramirez-community-based-ai-learning, genai-minoritized-knowledges-disability, nsmq-riddles-science-math-benchmark, cross-cultural-student-perceptions-genai-computing, international-students-conversational-ai-adaptation, connected-ai-lesson-planning-vietnam, culturally-aware-student-stress-chatbot-2026, hsu-genai-international-critical-peer-2026, williams-exploring-potential-low-barrier-tools-2026, natasya-development-iftar-learning-integrated-ethno-2026, andersen-indigenous-personas-genai-2026]
connected_podcasts: [the-illusion-of-universal-access]
connected_videos: [ai-in-education-equity]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **文化回應教學** —— 由 Gloria Ladson-Billings（1995）提出，把邊緣化學生的文化參照置於[[curriculum-design|課程設計]]的核心。它建立在三大支柱上：**學業成就**（尊重文化身分的嚴謹標準）、**文化能力**（對文化與權力的批判意識），以及**[[critical-pedagogy|社會政治意識]]**（讓學生有能力挑戰不平等的制度）。隨著 AI 工具進入教室，文化回應教學已成為評估[[generative-ai|AI]] 是放大還是抹除非主流文化知識的核心視角。

## 值得思考的問題

- 文化回應教學建立在學業成就、文化能力與社會政治意識之上。這三大支柱中，哪一根最難用 AI 工具達成——為什麼？
- 一項研究發現，94% 的 AI 生成教案不含任何可辨識的多元文化內容，且幾乎沒有達到轉化或社會行動的層次。如果 AI 預設產出單一文化內容，那麼補上缺失視角是誰的責任？
- AI 訓練資料以西方與英語圈為主。一個系統「主動邊緣化」某些認識世界的方式，是什麼意思——而這與單純缺乏取用機會有何不同？
- 社群本位 AI 學習主張，[[learners|學習者]]自身的生活認識論應作為評估 AI 產出的標準，並把拒絕與不使用視為有效的回應。你會如何把社群知識置於核心，作為判斷 AI 相關性與傷害的依據？
- 具文化根基的資料能大幅提升 AI 的相關性——一個印度知識資料集讓小型模型從接近零，進步到足以與大上許多的通用模型匹敵。如果更好的資料就是解方，那麼該由誰來建構與擁有它？
- 一項跨文化研究發現，相同的 AI 使用行為在一個國家被判定為[[ethics|合乎倫理]]，在另一個國家則不道德，無論書面政策怎麼寫。這對「用一致規則治理 AI 使用」這件事說明了什麼？

## 引言

## AI 在文化回應教學中的雙面角色

AI 可以支持教師讓教學具文化回應性，但若未經提示，其預設產出也有**強化主流敘事**的風險。

- **對教師的支持：** Wang et al.（2025）建構了 **CulturAIEd**，一套由[[llm|LLM]]驅動的系統，協助[[k-12|K-12]]教師設計文化回應的[[ai-literacy|AI 素養]]活動，方式是結合學生人口統計資訊與[[rubrics|評分規準]]驅動的指引（把 CRT 檢核表疊加進生成流程）。在四位教師的試行中，它**提升了教師的信心**——包括辨識文化回應機會以及修改既有活動——其中 78% 認為 AI 建議有助於使教材更多元。這項工具直接針對阻礙文化回應教學落實的時間、訓練與資源障礙。
- **分階段的調適歷程，而非單一提示。** CulturAIEd 的試行讓教師依序經歷獨立調適、檢核表引導的修訂，再到工具輔助的細修；作者警告，以大規模資料訓練的模型可能複製文化刻板印象，因此產出仍只是草稿，須對照自己學生的認識來修訂（[[llm-cultural-relevance-k12|Wang et al., 2025]]）。
- **單一文化產出的風險：** [[civic-education-ai-lesson-plans|Trust et al. (2025)]] 分析了 310 份 AI 生成的公民教案（2,230 項活動）：**94% 不含任何可辨識的多元文化內容**，而在確實含有的 144 項活動中，有 137 項停留在最低的「附加」層次——**只有一項達到「轉化」，沒有任何一項達到「社會行動」。** 三個[[conversational-ai|聊天機器人]]產出的教案範本在結構上完全相同，且皆為單一文化。這是 AI 若無[[teacher-ai-competency|教師]]主動介入、便會預設產出同質化課程的具體證據。

## AI 系統中的認識論邊緣化

除了教案生成之外，文化回應教學還連結到一個更深的批判：AI 的訓練資料與設計流程編碼了西方、英語圈的認識論框架，邊緣化了其他認識世界的方式。

- **認識論殖民性：** Tali-Otmani（2026）主張，生成式 AI 系統並非認識論上中立——以西方為主的訓練資料**主動邊緣化少數群體的知識**，對[[special-education|身心障礙學習者]]造成「雙重邊緣化」：他們的認識論既在訓練資料中代表性不足，也被排除於設計之外。這把[[equity-in-ai-education|公平]]議題從*取用*延伸到*誰的知識被認可*。
- **重新分配認識論權威：** [[ojeda-ramirez-community-based-ai-learning|Ojeda-Ramirez, Gyles & Peppler (2026)]] 提出**社群本位 AI 學習**，一個把學習者生活化與社群本位的認識論重新定位為評估 AI 產出之標準的框架。其三項承諾——**認識論[[llm-training-and-fine-tuning|微調]]**、**權威的重新分配**，以及**[[situated-learning|情境化]]的辨識力**——以地方歷史與社群專業來校準[[trust|信任]]，並把拒絕與策略性不使用視為對 AI 有效的文化回應教學回應。

## 具文化根基的資料與評估

有一系列研究處理文化回應教學背後的*內容*與*評估*落差。

- **非西方訓練資料：** IKS-Instruct 提供一個 **24,795 筆範例的[[multilingual-learning|多語言]]指令資料集**，用於[[teacher-role|教導]] LLM 印度知識體系，涵蓋七種[[language-learning|語言]]與 41 種[[pedagogy|教學]]技巧。一個經領域調校的 7B 精簡模型達到中位數評審分數 6.39（相較於大上許多的通用模型的 6.54）——而基礎模型在 IKS 特定構面上得分**接近零**，顯示具文化根基的資料能提升多少相關性。
- **[[global-south|全球南方]][[benchmark|基準]]：** **NSMQ Riddles** 基準從迦納全國科學與數學競賽 11 年的題目中蒐羅 1.8K 道科學／數學謎題——是首批全球南方教育基準之一——並發現頂尖 LLM 的表現**不如最優秀的學生參賽者**，暴露了模型評估方式中的地理偏誤。
- **文化重於政策：** 一項針對加拿大與韓國[[cs-education|資訊工程]]學生的跨文化調查發現，**驅動 AI 使用倫理判斷的是文化，而非政策文本**——相同行為在不同學生群體間被判定不同，這強化了以具文化意識的溝通取代抽象規則的需要。
- **文化導航是 AI 支援最弱的一環：** 國際學生對對話式 AI 的評分以文法、結構與摘要最高（平均 4.27），文化導航最低（平均 3.49）（[[international-students-conversational-ai-adaptation|Nourian et al. (2026)]]）。
- **文化調適作為設計動作：** [[culturally-aware-student-stress-chatbot-2026|Bashir 與 Afzal（2026）]] 在一個 AI [[well-being|身心福祉]]支持系統（[[culturally-aware-student-stress-chatbot-2026|Sukoon]]）中，透過三個動作把文化相關性操作化。第一，一份雙語的 20 題評估，附有平行的英文與烏爾都文標籤；第二，一段系統提示，指示模型以符合巴基斯坦社會與文化規範的方式回應，並在適當時使用烏爾都文與羅馬烏爾都文表達；以及第三，對當地顯著壓力源（家庭期待、經濟壓力、階層化的師生關係）的明確敏感度。其理由既是倫理也是實證的——[[explainable-ai|特徵重要性]]把師生關係列為壓力預測因子第二名——但他們承認，調適存在於提示之中而非 NLP 流程裡，且文化適切性僅以非正式測試評估，並未由該系統所服務的學生評估。

## 實務指引

立基於研究，教育者與設計者可以把文化回應教學套用到 AI 上：

- **把 AI 當成草稿產生器，而非權威。** Trust et al. 的公民課研究顯示，教師必須補上 AI 省略的[[critical-thinking|高階思考]]與多元文化視角；[[human-in-the-loop-ai|人類判斷]]對文化真實性與社群對齊仍不可或缺。
- **把人口統計與文化脈絡疊加進提示與工具。** CulturAIEd 與[[connected-ai-lesson-planning-vietnam|ConnectED]]（一套越南的、對齊課程的教案規劃系統）顯示，結構化、具地方根基的提示範本加上教師驗證關卡，比通用生成更能提升文化契合度。
- **把社群知識置於評估標準的核心。** 依循社群本位 AI 學習，讓學習者以具地方根基的相關性、傷害與有用性標準來評判 AI 產出，並尊重在拒絕或不使用才是正確選擇的情境。
- **採用並評估具文化根基的資料集。** IKS-Instruct 與 NSMQ Riddles 說明[[discipline-specific-aied|領域特定]]、非西方的資料能實質提升相關性與誠實的評估。
- **讓 AI 在起草前先訪談教師。** [[zhai-science-literacy-generative-ai-coherence-2026|Zhai et al. (2026)]] 描述一個文化回應的教案規劃器，其互動式半自動提示架構先詢問脈絡與文化問題，再依教師自己的回答起草，而不是產出通用教案。

## 對實務的意涵

**給教師**

- 絕不要把未經提示的 AI 教案當成文化回應教學直接使用。94% 這個數字就是預設行為，因此文化內容必須明確指定並逐項檢核。
- 把你自己的補充內容對照「附加／轉化／社會行動」階梯分類，並至少比感覺自然的位置再上一階。大多數生成的多元性都停在最底層。
- 不要假設你機構的政策會跟著學生走。形塑他們倫理判斷的是文化脈絡，而非規則手冊。

**給開發者**

- 把文化適切性當成流程問題，而非提示問題。該試行本身的限制就在於調適只存在於提示中，這意味著提示一改，調適就消失。
- 用完整階梯評估生成內容，報告有多少項目達到轉化或社會行動——只停在附加層次的多元性統計數字會看起來令人滿意，卻意義不大。
- 在你所建置的任何機制中讓師生關係可見；在所引研究中，特徵重要性把它列為壓力預測因子第二名，而它正是通用生成無法提供的資產。

**給研究者**

- 依層次而非有無來報告文化內容，因為 94% 對 6% 的有無比例，對那 6% 究竟是什麼毫無說明。
- 在報告試行結果時，明確區分教師知覺結果與學生結果。

## 常見誤解

**「AI 的產出在文化上是中立的，除非你提示它談文化。」** 預設不是中立，而是主流。在分析過的 **310 份 AI 生成公民教案**（**2,230 項活動**）中，**94% 沒有提供任何可辨識的多元文化內容**。在確實提供的 144 項活動中，**137 項停在最低的「附加」層次，只有一項達到「轉化」，沒有任何一項達到「社會行動」。** 未經提示時，模型複製了不多元的預設，因此為文化而[[prompt-engineering|提示]]並不是一種[[bias-mitigation|偏誤緩解]]，而是它之所以出現的唯一原因。

**「加入多元文化例子就構成文化回應教學。」** 該框架自身的層級結構說的卻是另一回事，而生成產出也顯示這個區分在操作上為何重要。附加內容不動結構與單元的假設；轉化改變內容被框構的方式；社會行動要求學習者據此行動。把再現與轉化混為一談，正是為何一個語料庫在多元性上可以有 6% 非空、卻仍離文化回應非常遙遠。

**「機構的 AI 使用政策決定學生認為什麼合乎倫理。」** 文化的作用比政策文本更大。一項針對加拿大與韓國[[cs-education|資訊工程]]學生的跨文化調查發現，**驅動 AI 使用倫理判斷的是文化，而非政策**——相同行為在不同學生群體間被判定不同。因此單一的機構全體政策不會產生共享的倫理，而把它當成會產生，就會誤讀你的學生。

**「一項四位教師的試行顯示教師更有信心，就是這套做法有效的證據。」** 那是關於教師知覺的證據，值得擁有，但不是同一回事。在該試行中，教師辨識文化回應機會的信心提升了，且 **78% 認為 AI 建議有助於使教材更多元**——而作者承認文化調適存在於**提示之中而非 NLP 流程裡**，且文化適切性是「被評估」而非「被工程化」的。信心加上有幫助，並不等於對學生展現了文化相關性。
