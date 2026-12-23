---
title: 技職教育與訓練
created: "2026-12-09T04:13:18-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/vocational-education"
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
technology: [human-in-the-loop-ai, intelligent-tutoring, simulation]
assessment: [authentic-assessment]
pedagogy: [career-development-and-readiness, professional-training]
discipline: [vocational education]
audience: [instructors, curriculum designers, institutions]
level: [adult learning, higher ed]
confidence: high
connected_resources: [unesco-2026-integrating-ai-in-tvet-guide]
connected_concepts: [professional-training, adult-learning, higher-ed, career-development-and-readiness, simulation, authentic-assessment, intelligent-tutoring, human-in-the-loop-ai, cognitive-offloading, self-efficacy]
connected_articles: [wang-legacy-curriculum-ai-cte-renewal-2026, ai-vocational-education-training-review, ai-ive-pbl-vocational-design-creativity-2026, ai-supported-oral-assessment-tvet-2026, ai-pedagogical-accompaniment-amico, ai-autonomous-learning-accomplishment-2026, astra-atco-training-simulator, crewscaler-ai-upskilling-framework, genai-xr-architectural-design-education-2026, huang-ai-literacy-vocational-problem-solving-2026, cao-ai-curriculum-reform-vocational-2026, setiyawan-understanding-pre-service-vocational-teachers-2026, ying-mediated-feedback-gamified-programming-education-2026, yang-use-artificial-intelligence-higher-vocational-2026, weil-vocational-education-ai-literacy-challenges-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **技職教育與訓練** —— 教育中為具名職業、行業與技術職務培育人才的那個區塊，以貼近實務的職能而非學科知識為組織軸心。職場學習描述的是為在職者提供的[[lifelong-learning|技能提升]]，VET 還包含進入某一行業的初階養成；[[higher-ed|高等教育]]指的是學位學習，VET 則往往不是學位，並由國家資格框架所界定。它的定義性特徵是：學習者以「能用設備做什麼」被評量；教學發生在工坊、[[simulation|模擬器]]或工作現場附近；而承擔實作教學的人類訓練師，往往正是真正的關鍵限制。在 AI 研究裡，VET 既是獨特的[[learners|學習者族群]]——其學術自信與可展示的技能及職業身分相繫——也是一套獨特的證據基礎，比學校或大學文獻更薄、更零碎。

## 值得思考的問題

- 如果一份資格證明的是學習者能做什麼，那麼有多少 AI 輔助的學習可算作真實練習，又有多少取代了建立職能所必需的重複？
- 當[[agentic-ai|AI 代理]]扮演過去由人類訓練師扮演的對手角色——病人、飛行員、客戶——失去了什麼？哪些判斷是合成對手無法模擬的？
- [[oral-assessment|口語評量]]難以隨班級規模擴展。若 AI 只呈現證據而不做判斷，[[assessment|評量]]量能的哪些部分被緩解，哪些只是被轉移到[[teacher-role|教師]]身上？
- VET 中的 AI 證據基礎裡，沒有任何研究是在職場場域進行的，然而 VET 的定義正是工作本位學習。要讓「在學習真正發生的地方」所做的研究具備可信度，需要什麼條件？
- 歐盟《AI 法案》把在職業訓練中評估學習成果的 AI 視為高風險，而有些司法管轄區則完全沒有相關規範。採購是否應遵循可得的最嚴格標準？

## 引言

技職教育與訓練為特定職業培育人才——汽車技師、飛航管制員、室內設計師、照護工作者——而它的通貨是可展示的職能，不是累積的學分。評量傾向於實作本位，教學與設備相繫，而督導實作的熟練訓練師很稀缺。

它的鄰近概念主要差在範圍。[[professional-training|專業訓練]]涵蓋職場與企業內的技能提升，對象多為已在職者；VET 還涵蓋初階的職業養成。[[adult-learning|成人學習]]指涉的是學習者特質，而不是職業專屬性。[[higher-ed|高等教育]]指的是授予學位的學習，而許多 VET 是由資格框架組織的，例如 NZQA 的單元標準或 EQF。[[stem-education|STEM 教育]]與 VET 在技術領域重疊，但 STEM 教育旨在概念理解，VET 則旨在可用的程序。[[career-development-and-readiness|職涯發展與準備度]]指的是 VET 課程被據以評判的就業力傾向；VET 指的則是被課責要生產出這些傾向的教學系統。

AI 在 VET 中的特殊之處，在於這個部門「說它想要什麼」與「它實際建構出什麼」之間的落差：[[constructivist|建構主義理論]]被廣泛宣稱，行為主義的演練系統卻居於主導，而以[[agency|學習者能動性]]為核心的設計仍屬罕見。反覆出現的設計問題不是 AI 能否傳遞教學，而是它能否吸收技職學習中人力成本高昂的那些部分——逼真的情境、及時的[[feedback|回饋]]、角色扮演的對手、口語證據——而不取代生產職能的那份練習。

一門跟著工具現在會做什麼走的課程，有可能讓它原欲現代化的行業發生[[deskilling|技能退化]]。

## AI 在技職教育與訓練中如何出現

- **年輕、零碎且地理集中的證據基礎。** VET 中 AI 的第一份[[meta-analysis-systematic-review|系統性回顧]]（[[ai-vocational-education-training-review|Deutscher et al., 2026]]）依 PRISMA 準則，透過 ERIC、Web of Science 與 Elicit 找出 2015–2026 年間發表的 26 項實證研究：九項屬技術領域、九項屬領域通用、五項在企業管理、三項在健康照護。研究場域為六項課堂、八項線上、四項混成、八項模擬本位——而儘管 VET 具工作本位性格，卻沒有任何一項在職場。26 項中有 17 項來自亞洲；只有九項共用至少一筆參考文獻，且沒有任何一項互相引用。五項為隨機實驗，21 項採前實驗或準實驗設計，多數在介入後立即測量結果，而只有三項讓學習者在 AI 賦能的設計中扮演主動角色。作者警告一種教育上的「圖靈陷阱」——用 AI 複製人類教學，而非擴增[[human-in-the-loop-ai|人類判斷]]——並呼籲以失敗案例與邊界條件，取代當前的主流成功敘事。

- **模擬吸收了稀缺的角色扮演者。** [[astra-atco-training-simulator|Chew et al.（2026）]]針對飛航管制訓練中的一項量能限制：*simpilots*，在模擬空域中同時扮演飛行員與管制員的專業人類訓練師。ASTRA 以自主的[[llm|LLM]] 驅動模擬飛行員取而代之，在保留情境複雜度的同時移除人力瓶頸，並讓[[adaptive-learning|適性]]練習得以規模化。這是系統描述而非效能試驗，但它點出了一個在 VET 中反覆出現的機制：當稀缺的投入是扮演對手角色的熟練人類時，代理可以承擔這個角色，讓練習得以擴張。

- **沉浸式、代理支援的專題工作能提升設計能力——但有選擇性。** [[ai-ive-pbl-vocational-design-creativity-2026|Jin et al., 2027]] 提出 AI-IVE-PBL：一個四維度、五階段（探索、構想、建模、溝通、精煉）的模型，在中國一所職業院校的一年級室內設計課程中，於 VR 環境裡搭配由 LLM 支持的數位人助理運行。在一項為期 12 週的兩組準實驗中（63 份有效回應；31 對 32），沉浸式代理組在 ANCOVA 下於設計能力（η²p = .138）與[[creativity|創造能力]]（η²p = .111）得分較高。認知投入為 d = 0.90，[[student-engagement|行為投入]] d = 0.75，[[motivation|動機]] d = 0.74，滿意度 d = 0.69，[[cognitive-load-theory|認知負荷]]較低（d = −0.52）。創新思考與情意投入未達顯著，作者歸因於既有認知模式在短期內的天花板。每一項結果都是[[self-report-measures|自陳]]，沒有設計成品或專家評分。對照[[genai-xr-architectural-design-education-2026|Xiao et al.（2026）]]——其[[generative-ai|生成式 AI]]加 XR 的流程使設計[[self-efficacy|自我效能]]下降，且盲審小組未見優勢——這項差異看起來與其說是硬體，不如說在於誰掌握階段結構與[[rubrics|評分規準]]。

- **分階段的流程讓第一次嘗試在無協助下進行。** Tukeyev、Rysbek 與 Mansurova（2026）在一所技職學院以 22 位配對學生試行一套哈薩克語程式設計序列，依序安排無協助的嘗試、對 LLM 程式碼的批判性驗證，以及獨立[[transfer-of-learning|遷移]]到新任務（[[kazakh-programming-education-genai-2026|Tukeyev、Rysbek 與 Mansurova，2026]]）。官方登錄的分數提高了 2.50 分，但兩個時期涵蓋不同的模組，且沒有同時進行的對照組，因此作者把結果呈現為可行性證據，而非效果。

- **評量正是真實性問題最尖銳之處。** [[ai-supported-oral-assessment-tvet-2026|Adams, 2026]] 記錄了 AkoVoice，在四個 Level 3 汽車班與一個 Level 3 工程班試行，設計上是讓 AI 呈現評分規準證據、由人類評量者做判斷。在 33 位受調查的學習者中，21 位（64%）同意這項口語任務很真實，同比例的人表示它提供了清楚表達自己所知的途徑；沒有人不同意即時口說比書面作品集更適合這種[[authentic-assessment|真實性評量]]。相同問題的字數在不同學習者之間相差五到八倍，卻未提升事實性問題的準確度；而有九位以 2 到 13 個字作答的學習者全被正確評分，最短的是兩個字「3500 kgs」，以數值比對命中。整個擷取、儲存、AI 判斷草擬與教師回報的循環，在一台 8 GB 顯示記憶體的 Windows 筆電上離線完成（透過 Ollama 執行 Mistral 7B、faster-whisper、Chatterbox），可在一個 wifi 會被鋼構架阻斷的工坊裡同時評量多達 12 位學習者，錄音經加密並於 90 天後刪除。論文指出，歐盟《AI 法案》把在職業訓練中評估學習成果的 AI 視為高風險，而紐西蘭沒有專屬的 TVET 框架。

- **有界線的陪伴，而非取代。** [[ai-pedagogical-accompaniment-amico|Paolo（2026）]]主張，AI 在技術與技職情境中的價值取決於可課責的[[pedagogy|教學]]中介，而不是像人。其 Amico 原型把 AmicoMio——導向技術清晰度與逐步任務指引——與 AmicoTuo——導向反思性對話與產婆式提問——配成一對。設計原則是*關係性橋樑*：互動刻意保持暫時性、指向人際接觸，並以安全防護機制為界，成人則保留「人在指揮中」的責任。探索性先導（N = 30，義大利與中國，20 次有界線的會談）發現參與者把系統當成有界線的支援工具，未回報任何取代或依賴的期待。

- **當 AI 輔助學習取代努力時，會帶來心理成本。** [[ai-autonomous-learning-accomplishment-2026|Wang et al.（2026）]]以結構方程模型調查中國 1,264 位職業院校學生，發現 AI 輔助的自主學習與韌性（承諾、控制、挑戰）呈負相關，與學業成就下降——一種負向[[self-assessment|自我評價]]的耗竭面向——呈正相關。韌性部分中介了此關係。此設計為橫斷面、自陳、單一機構，因此無法建立因果，但其框定對 VET 很重要：當自信是透過反覆練習建立時，AI 作為替代品可能同時削減堅持的傾向與精熟的主觀經驗。

- **在不交出驗證的前提下加速[[curriculum-design|課程]]生產。** [[crewscaler-ai-upskilling-framework|Nguyen et al., 2026]] 把 AI 應用於專業技能提升的全部五個階段——知識取得、內容開發、審閱與驗證、[[intelligent-tutoring|家教輔導]]與評量開發——同時把藍圖設計、學科審閱與[[misconceptions|迷思概念]]撰寫留給人類。其外部驗證包括 NASBA CPE 認證、三位學習者中有三位僅用該框架自有教材通過 NVIDIA 認證考試，以及一個對應 53 項技能藍圖的 530 題題庫。它之所以列在這裡，是因為它把驗證當成第一級階段：[[hallucination-risk|幻覺]]偵測在教育管線中大多缺席，而論文報告預設的 LLM 家教僅達到 52–70% 正確的教學行動。

- **感受到的支持是機構槓桿，不是學生的缺陷。** 在中國六所高等職業院校的 784 位學生中，[[huang-ai-literacy-vocational-problem-solving-2026|Huang et al.（2026）]]發現[[ai-literacy|AI 素養]]與自陳[[problem-solving|複雜問題解決]]的關聯（總效果 0.480）隨感受到的學校 ICT 支持而增強：條件間接效果從 0.117 升到 0.176、從 0.038 升到 0.127。
- **課程更新是持續的義務，不是定期審查。** [[wang-legacy-curriculum-ai-cte-renewal-2026|Wang（2026）]]辨識出五個相互作用的更新維度——職業轉型、課程時效性、教師能力對齊、學程架構與外部對齊——以及六項領導判斷測驗，用來決定一門課該保留、修訂、整合、取代或退場。
- **以判斷而非產出作為技職職能。** 依職業判準——準確性、標準、法規遵循、安全——評估 AI 生成的成品，才是技職職能變得可觀察的地方，而不是在成品本身（[[zheng-ai-evaluative-judgement-vocational-2026|Zheng and Tang (2026)]]）。

## 對實務的意涵

**給教師**

- 把職場本位的研究當成缺失的那塊證據，並讓你的先導研究納入這類場域；課堂內的增益對一份行業資格而言是必要條件，不是充分條件。
- 把 AI 工具框定為有界線的設備，而不是權威。先導證據顯示學習者本來就是這樣看待它們，而這個框定值得說明白。
- 把真實性檢查與效度檢查分開：問這項任務取樣了什麼職業表現，而不只是問學生覺得它真不真實。

**給開發者**

- 為有界線、任務範圍明確且有清楚終點的協助而設計，這符合技職學習者在這些先導研究中實際使用系統的方式。
- 針對職場的變異而設計——設備、安全規則、客戶互動——而不是針對實驗室配置，因為部署會發生在職場。

**給研究者**

- 至少把部分研究放到職場場域。一個以工作本位學習定義自身、證據基礎裡卻沒有職場研究的部門，還沒有真正檢驗過它的核心主張。

## 常見誤解

**「VET 中的 AI 證據基礎告訴我們技職教育的事。」** 它告訴我們的是課堂裡的替代品，而這是嚴重的缺口，不是細節：**VET 中的 AI 證據基礎裡沒有任何研究設於職場**，然而 VET 正是由工作本位學習*定義*的。一項關於模擬技職任務中 AI 工具的發現，還沒有遇過讓這個部門之所以獨特的那些條件——真實的客戶、真實的安全後果、職場設備的真實變異。

**「對設計或創造能力有顯著效果，就能移轉到職業職能。」** 這裡最強的[[quantitative-research|量化]]結果來自一項**為期 12 週、兩組、63 份有效回應（31 對 32）的準實驗**。其中沉浸式代理組在 ANCOVA 下於設計能力（η²p = .138）與創造能力（η²p = .111）得分較高，認知投入為 d = 0.90。每組三十一名學生在課堂任務上，是關於那項任務的證據，而職業職能並不在測量結果之列。

**「學習者會在實作訓練中過度依賴 AI。」** 先導證據指向相反方向。探索性先導（**N = 30**，義大利與中國，**20 次有界線的會談**）發現參與者把系統當成有界線的支援工具，**未回報任何取代或依賴的期待**。這是探索性的、樣本也小，但它確實顯示，技職學習者把工具看成設備而非權威的這種框定，是值得據以設計的資源。

**「學習者認可一項模擬任務，就表示它評到了對的東西。」** 在**33 位受調查的學習者中，21 位（64%）**同意這項口語任務很真實，同比例的人表示它提供了清楚表達自己所知的途徑——而沒有人不同意即時口說適合這種[[authentic-assessment|真實性評量]]。真實性與溝通清晰度值得知道，卻不是效度：一項任務可以感覺真實，卻仍然取樣不到它所要代表的職業表現。
