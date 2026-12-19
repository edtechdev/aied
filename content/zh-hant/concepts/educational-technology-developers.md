---
connected_resources: [playlab]
title: 教育科技開發者
created: "2026-12-09T04:13:18-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/educational-technology-developers"
source_updated: "2026-12-15T20:30:00-05:00"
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
foundations: [educational-development, learning-design]
technology: [learning-analytics, edtech-platform, open-source]
audience: [instructional designers, software developers, learning analytics designers, institutions, educational technology developers]
page_kind: [evaluation]
confidence: high
methods: [design-based-research]
connected_concepts: [edtech-platform, learning-design, curriculum-design, design-based-research, educational-development, open-source, learning-analytics, intelligent-tutoring, human-in-the-loop-ai, human-ai-collaboration, teacher-ai-competency, technology-acceptance-model, universal-design-for-learning, assessment-validity, ai-ed-evaluation, governance, educational-policy-ai, sustainability, privacy]
connected_articles: [moodle-ai-tutoring-deep-learning, learnlm-improving-gemini-learning, savvy-student-attention-video-learning, xai-teachers-trust-edtech-recommendations-2026, oneill-presumed-effective-meta-analysis-2026, a4l-analytics-pipeline, stanbkt-bayesian-knowledge-tracing, instructional-agents-multi-agent-course-gen, ontology-layered-hybrid-knowledge-model-personalized-elearning-2026, credential-cognitive-stewardship-ai-assessment, reclaiming-epistemic-agency-co-agency-2026, genai-mindtool-generative-learning, new-systems-of-learning-for-distance-learning-institutions-a-six-study-review-of, vocabulary-difficulty-prediction, shen-sustainable-ai-knowledge-base-cs-education-2026, tuo-armada-multi-agent-debate-overreliance-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **教育科技開發者** —— 建構教育科技的人與組織：產品設計師、軟體開發者、學習工程師、學習分析設計者，以及他們所屬的教育科技公司、[[higher-ed|大學]]實驗室與[[open-source|開源]]專案。在[[ai-education|教育中的 AI]] 裡，這是把模型能力變成[[teacher-role|教師]]或學習者真正用得上的東西的那個角色。它承擔了後續任何階段都無法逆轉的決定：一項設計主張建立在什麼證據之上、一條[[learning-analytics|學習分析]]管線或一套[[intelligent-tutoring|個別指導]]系統在多大程度上立基於機構自身取得授權的素材，以及教師與[[learners|學習者]]是否被納入設計。它也固定了哪些[[learning-design|教學設計]]假設被寫進預設值，以及資金停止之後產品會變成什麼。從系統報告與部署研究來看，反覆出現的教訓是：關鍵限制通常來自部署脈絡，而不是模型。

## 值得思考的問題

- 如果「AI 能提升學習」的統合分析其實建立在無效的方法論上——正如 [[oneill-presumed-effective-meta-analysis-2026]] 中的稽核所發現的——那麼一份產品路線圖究竟被允許建立在什麼證據之上？
- 當演算法的解釋必須用教師的課程語言來寫，而這麼做的設計成本高於直接揭露特徵重要性時，該不該做——又該由誰負擔這份成本？
- 當一項工具是與學生共同設計的，該以誰的判斷為準：測量到的[[learning-gains|學習增益]]，還是那 96% 說希望保留它的人？
- 地端、開放授權的部署是技術選擇還是[[governance|治理]]選擇——而透明度要求該不該成為採購條件？
- 當補助結束時，開發者欠機構什麼：一個持續維護的產品、一個可分支的程式庫，還是一份坦白說明「這套系統從未是被驗證的介入方案」的聲明？

## 引言

開發者位於平台下一層。[[edtech-platform|教育科技平台]]描述的是已部署的系統，以及它進入學校或大學之後所成為的[[stakeholders|利害關係人]]；開發者則決定這套系統要做什麼。這個區別之所以重要，是因為平台層級的發現——採用率低、[[equity-in-ai-education|公平]]性偏斜、採購摩擦——通常是更早的設計選擇所造成的後果，而做出那些選擇的人從未見過學習者。

這個角色也與鄰近角色不同。[[learning-design|學習設計]]與[[curriculum-design|課程設計]]是為一個已知的學習群體設計課程；科技開發者設計的產品，則會被許多課程使用，而那些課程的授課者他從未見過——這就是為什麼預設值、可配置性與文件說明都帶有教學重量。[[educational-development|教學專業發展]]是在機構內部支援其教師；開發者站在外部或旁邊，提供那些教師接著被要求採用的工具。而[[design-based-research|設計本位研究]]正是這類開發者愈來愈被要求達到的證據標準：迭代、貼近脈絡，並且連同其自身限制一併報告。

## 誰在建構教育中的 AI

**建構公共基礎設施的研究實驗室。** OATutor 在 UC Berkeley 開發，是第一個依[[intelligent-tutoring|ITS]]原則打造、完全開源的適性個別指導系統：MIT 授權的程式庫、Creative Commons 的代數教材庫、[[knowledge-tracing|貝氏知識追蹤]]的精熟度估計、A/B 測試基礎設施與 LTI 支援。它存在的理由本身就是一項設計決定——專有平台曾把[[adaptive-learning|適性學習]]研究侷限在封閉系統裡——它的內容編寫途徑也是：16 位編寫者在接受 2.27 小時訓練之後，於六個月內完成一門 College Algebra 課程。

**模型建構者。** [[learnlm-improving-gemini-learning|LearnLM 團隊（2025）]]把「為學習改良模型」重新界定為[[prompt-engineering|教學指令遵循]]：行為是透過系統指令按應用逐一套定，而不是由一個固定的[[pedagogy|教學法]]定義決定；專家審閱者對它的偏好比 GPT-4o 高 +31%，比基礎 Gemini 高 +13%。實務上的重點是：教學法太依賴脈絡，無法全域定義；真正有用的能力是遵循開發者所寫指令的程度，而這要用對話層級的情境來衡量，而不是單輪[[benchmark|基準]]。

**知識模型的架構師。** [[ontology-layered-hybrid-knowledge-model-personalized-elearning-2026|Ivanova（2026）]]主張[[personalized-learning|個人化學習]]需要的不只是靜態的本體論，並提出以對映本體論系統加上規則與分析，取代經典的四模型 ITS 架構；另有一套由八類中繼資料組成的重用框架，目標是降低每一次新建構的成本。

**基礎設施與測量工程師。** [[a4l-analytics-pipeline|Bai et al.（2026）]]描述一條模組化、領域無關的學習者互動資料管線，並在三個教育 AI 助理上完成驗證；為某個領域建立的方法可延伸到另一個領域——這是可重用的[[learning-analytics|學習分析]]基礎設施，而不是單一課程的儀表板。[[stanbkt-bayesian-knowledge-tracing|Pradhan et al.（2026）]]展示了互補的一面：一個貝氏重製版本產生與既有點估計工具*完全相同*的預測（AUC 0.711），差別僅在成本，以及讓條件比較得以解讀的可信區間。

**機構內部的建構者。** [[moodle-ai-tutoring-deep-learning|Ostrowska et al.（2026）]]把[[llm|LLM]] 個別指導嵌入既有的學習管理系統，而不是另外交付一套獨立工具，因而降低了 ITS 文獻所指、系統在實務中失敗的採用門檻。[[savvy-student-attention-video-learning|Zhou et al.（2026）]]把[[multimodal|多模態]]注意力訊號轉成教師在釋出影片前可以先讀的介面。[[instructional-agents-multi-agent-course-gen|Instructional Agents]]以角色專業化的代理自動化 ADDIE 的前三個階段，而它的消融實驗則是一則設計教訓：單一代理的基線分數最差，完整的[[human-ai-collaboration|人機協作]] Co-Pilot 比 Autonomous 高 0.5–0.9 分，而各後端之間並無品質差異，這使最便宜的後端成為預設。

## 設計主張能建立在什麼之上

**證據基礎比表面上看起來薄弱。** [[oneill-presumed-effective-meta-analysis-2026]]稽核了 14 篇主張 AI 能改善教育的統合分析，發現沒有一篇能證成其主張：除兩篇之外，其餘都把處理定義成工具而非教學介入；59 篇經審查的初級研究中有 61% 存在效度問題；凡有報告之處異質性都偏高；調節變項分析檢定力不足；發表偏誤則從未被有效評估。一篇已被撤銷的[[meta-analysis-systematic-review|統合分析]]，在抽樣的後續論文中仍有 60% 賦予它權威地位。對開發者而言，「AI 能提升學習」是一項產品類別的主張，不是設計輸入。

**要報告不確定性與完整成本，而不只是準確率。** 就 [[stanbkt-bayesian-knowledge-tracing|StanBKT]] 而言，貝氏推論在預測上一無所獲，卻在「能夠說出哪些效果可信」上得到了一切。[[shen-sustainable-ai-knowledge-base-cs-education-2026|Shen et al.（2026）]]報告了檢索消融實驗、量化感知的[[llm-training-and-fine-tuning|微調]]、VRAM、每次查詢的能耗，以及對照所檢索開放資源測得的[[hallucination-risk|幻覺]]——並附上作者自己的保留：這套系統不是經過驗證的家教。這正是讓部署主張可被檢核的[[ai-ed-evaluation|評估]]紀律。

**一個亮眼的平均值可能掩蓋模型退步的那個階段。** GRACE 把既有的圖[[cognitive-diagnosis|認知診斷]]主幹包進持續更新之中：每個 128 維節點嵌入拆成階段專屬與階段共通兩半，因此隨著新學生與新題目進來，參數量與每個實體的[[learning-analytics|學習分析]]儲存量維持固定。它在多數資料集–主幹配對上勝過單純微調（在 ASSIST-17 上 AUC 0.7108 對 0.7046），然而在大多數設定下，完整重新訓練仍在排序品質上勝出，且各處的帶號平均遺忘量均為負——GRACE 在 ASSIST-17 上比微調流失更多早期階段的準確率（AF-ACC −0.2093 對 −0.1654）。請按階段分別發布指標（[[liu-graph-continual-learning-cognitive-diagnosis-2026|Liu et al., 2026]]）。

## 與教師和學習者共同設計

**解釋必須說教師的語言。** [[xai-teachers-trust-edtech-recommendations-2026|Feldman-Maggor et al., 2025]] 以 41 位[[chemistry-education|化學]]教師為對象，對一套 ML 推薦工具進行受試者內實驗：可理解性、[[trust|信任]]與接受度呈正相關，而以課程語言表達的領域驅動解釋，在可理解性、習得的[[trust-calibration|信任]]與接受度上，都顯著高於特徵重要性解釋。信任也是動態的——有幾位教師表示只有課堂經驗才能定案——而接受度取決於教學對齊與工作量減輕。

**可信度線索不是正確性的證據。** 在[[agentic-ai|多代理]]辯論中加入引用與權威訊號，使人們放棄正確判斷、改採 AI 立場的比例從 15.0% 升到 31.8%，因此來源出處必須在使用當下可被檢核（[[tuo-armada-multi-agent-debate-overreliance-2026|Tuo et al., 2026]]）。

**機構規模的共同設計。** 開放大學的 [[new-systems-of-learning-for-distance-learning-institutions-a-six-study-review-of|AIDA]] 歷經 18 個月、六項設計本位研究建構而成，共有 498 位學生與 20 位教職員參與。約 20% 起初持懷疑態度；實際操作之後，96% 希望保留。一項探索性[[rct]]發現使用時間加倍，但在學習歷程資料上沒有顯著差異。促成因素是組織性的——高層支持、跨單位協作、以資料為依據的迭代——而在系統思考能力上仍有缺口。

## 採購、開放性，以及補助結束之後

[[shen-sustainable-ai-knowledge-base-cs-education-2026|Shen et al.（2026）]]提供了採購決定所需的輸入：12 GB VRAM 的硬體門檻、7B 級模型的準確率上限、每次查詢的能耗，以及一組選項排序——先做檢索（沒有檢索時模型得分 52.3%，低於 TF-IDF 基線），再做微調，最後做量化感知壓縮。開放授權是在地端服務語料庫的前提。[[reclaiming-epistemic-agency-co-agency-2026|Poudyal（2026）]]把同一個決定框定為治理問題：透明度要求把採購變成認識論層次的治理，可爭議性與來源出處成為條件，而資源能力最弱的學區面對最高的門檻。[[credential-cognitive-stewardship-ai-assessment|Yao（2026）]]補充，在 30 份受稽核的[[educational-policy-ai|政策]]套件中，僅 29% 出現供應商治理；這些套件對「AI 可以做什麼」的規定，遠比對「還剩下什麼學習證據」來得明確。[[genai-mindtool-generative-learning|Dabbagh et al.（2026）]]提出那個設計問題——產品是鼓勵*用*工具學習，還是把認知工作卸載出去——而[[vocabulary-difficulty-prediction|Nohejl et al.（2026）]]以一個縮影展示其中的取捨：得分最高的[[explainable-ai|黑箱模型]]（r > 0.91）可解釋性低於那個可解釋的模型（r > 0.77）。

## 對實務的意涵

**給開發者與設計者**

- 讓設計主張建立在你讀過的研究上，而不是你引用過的效果量。當 14 篇受稽核的統合分析都在方法上失守、而一篇被撤回的研究仍在流傳時，引用次數不是效度訊號。
- 把自主性當成變項來測試，而不是當成升級功能直接出貨。跑一次消融實驗：單一代理、co-pilot、autonomous。Instructional Agents 的結果顯示 co-pilot 組態勝出，因此預設應該是實測最好的那一種，而不是聽起來最有能力的那一種。
- 在自己的評估計畫裡，把可接受性與效能分開。高「願意保留」比例是真實的發現，卻不是學習的證據；在報告裡把兩者混為一談，正是薄弱產品看起來很強的方式。
- 把可信度線索當成有實測效果的操弄來對待。加入引用使放棄正確答案的比例從 15.0% 變成 31.8%，因此呈現來源出處會改變使用者的判斷——請據此設計，而不是假設它只是在提供資訊。

**給評估工具的教師**

- 問這項工具在你打算使用的任務上是如何被評估的，以及那個評估是 co-pilot 還是 autonomous。兩者不能互換。
- 問評估是什麼時候做的。綁在未標明模型版本上的能力主張很快就會過時，而且描述的是你不會實際運行的系統。

## 常見誤解

- **「統合分析支持這項產品主張。」** 並不支持，而且理由很具體，不是程度問題。一項稽核針對 **14 篇統合分析**——它們都主張 AI 能改善教育——發現**沒有一篇能證成其主張**——除兩篇之外全都在方法論上失守——而一篇**已被撤回的統合分析，在抽樣的後續論文中仍有 60% 被引為權威**。撤回傳播得比更正快，這意味著一份路線圖最可能引用的文獻裡，含有該領域早已撤回的主張。
- **「加入引用與來源出處會讓系統更可信。」** 在[[agentic-ai|多代理]]辯論情境中，對 AI 的立場加入引用與權威訊號，**使人放棄正確判斷的比例從 15.0% 升到 31.8%**。來源出處不是中性的資訊：它讓錯誤答案更有說服力。可信度線索必須是正確性的證據，而不是包在一項主張外面的裝飾。
- **「與使用者共同設計就能驗證設計。」** 共同設計回答的是與效能不同的問題。當一項工具與學生共同設計、而 **96% 表示希望保留**時，那是關於可接受性的發現。學習是否改善是另一項[[educational-measurement|測量]]，兩者可以指向相反方向，而任何一方都不算錯。
- **「代理是下一個能力層級。」** [[instructional-agents-multi-agent-course-gen|Instructional Agents]] 的消融實驗是有用的反例：單一代理基線得分**最差**，而完整 Co-Pilot 組態**勝過** Autonomous 組態。更高的自主性不是更好的設計；co-pilot 的安排才是。架構選擇必須被評估，不能假設它會隨能力提升而變好。
