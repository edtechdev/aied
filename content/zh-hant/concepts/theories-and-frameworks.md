---
title: 理論與架構
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/theories-and-frameworks"
source_updated: "2026-12-15T07:57:47-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: concept
foundations: [ai-education, theory-development-aied, philosophy-of-ai-in-education]
pedagogy: [learning-theories]
assessment: [assessment-validity, item-response-theory]
methods: [research-methods-aied]
confidence: high
connected_concepts: [bloom-taxonomy, item-response-theory, learning-sciences, learning-theories, limitations-in-aied-research, philosophy-of-ai-in-education, research-methods-aied, technology-acceptance-model, theory-development-aied, tpack, universal-design-for-learning]
connected_articles: [genai-chatbots-language-learning-affordances-review-2026, ai-game-based-learning-systematic-review-2026, rismanchian-ai-education-four-decades-aixed-2026, educating-minds-generative-ai-2026, activity-theory-teacher-pd-ai-agent-design-2026, activity-theory-teachers-adoption-ai-sem-2026, generativism-learning-theory, learning-with-machines-toward-a-theory-of-epistemic-co-agency, absent-cognitive-baseline-2026, yan-agentivism-learning-theory-ai-2026, ai-literacy-instrument-development-systematic-review-2026, mishra-control-vs-agency-history-2025, wells-genai-research-assistant-sociology-2026, gavrilas-kotsis-ai-frameworks-integrative-review-2026, dawson-owl-assessment-frameworks-tasks-ai-2026, boyd-ai-psychology-human-connection-2026]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---


*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **理論與架構** —— 一份工作中清單，收錄教育中的 AI 研究實際使用的解釋性與組織性結構。理論解釋學習為何發生（[[learning-theories|學習理論]]、[[self-determination-theory|自我決定理論]]、[[sociocultural-learning|社會文化學習]]、[[activity-theory-aied|活動理論]]）；架構組織設計、教學與採納的決定（[[tpack|TPACK]]、[[samr-model|SAMR]]、[[technology-acceptance-model|科技採納模型]]、[[icap-framework|ICAP]]、[[universal-design-for-learning|通用學習設計]]）；模型則讓學習的主張變得可檢驗、可計算（[[item-response-theory|項目反應理論]]、[[assessment-validity|評量效度]]、[[knowledge-tracing|知識追蹤]]）。用這份清單找出研究賴以立足的視角，或為自己的工作挑選一個。

## 值得思考的問題

- 理論預測某件事改變時會發生什麼；架構告訴你該注意什麼。當一項研究打著某個架構的旗號報告了一項增益，卻沒有做出任何可能落空的預測，實際上學到了什麼？
- [[tpack|TPACK]]、[[samr-model|SAMR]]、[[universal-design-for-learning|UDL]]、[[technology-acceptance-model|採納模型]] 與 [[icap-framework|ICAP]] 都早於 [[llm|大型語言模型]]。當工具本身能書寫、解釋與調適時，它們哪些部分仍然成立，而你會如何判斷？
- 下列收錄的理論中，有幾項是過去幾年內為 AI 而創造的。要讓其中一項被證明是錯的，需要什麼條件，而有人嘗試過嗎？
- 採納常被報告為階段之間的移動。如果一位同事說他們的課程今年「從替代移動到重新定義」，在相信之前你會要求什麼獨立證據？
- 這個領域大量借用理論，而少有檢驗。挑一項你依賴的發現：它能否被重新表述為對 [[self-determination-theory|某個理論]] 的檢驗，而那需要什麼測量？

## 引言

每一個 AI 家教、[[feedback|回饋]]系統與儀表板，都內嵌了關於人如何學習的假設，無論設計者是否把它們說出來。這份清單蒐集了那些假設所出自的理論、架構與模型，大致依當前研究文獻對它們的依賴程度排序，並簡短說明每一項擅長什麼。三個標籤之間的區別真實但細微，因此它們在接近末尾處被摘要處理，而不是當作主題本身。實務上要緊的是：某項主張立足於哪個視角，以及那個視角是否撐得住這項主張。

## 文獻所套用的學習理論

這些理論解釋機制：它們指出發揮作用的部件，並預測當那些部件改變時會發生什麼。在 AI 文獻中，它們大多是從心理學與 [[learning-sciences|學習科學]] 借來的，被當作圍繞新工具的解釋架構使用。

- **[[learning-theories|學習理論（總類）]]** —— 整個家族，包括 [[behaviorism|行為主義]] 與 [[constructivist|建構主義]] 這兩個古典極端，以及在 AI 實作中反覆出現的「名為建構主義、實作為行為主義」落差。連結主義與[[cognitive-load-theory|認知負荷理論]]也涵蓋於此。
- **[[constructivist|建構主義]]** —— 學習作為主動的知識建構。它支撐了 [[project-based-learning|專題導向]] 的工作、對話式的 [[intelligent-tutoring|AI 家教]]，以及「演練—回饋系統違背自身宣稱的教學法」這項批判。
- **[[sociocultural-learning|社會文化理論]]** —— 學習由工具與社會互動中介，這正是為什麼 AI 被理論化為中介性的人工製品，而不只是輔助物。

- **[[mindset|心態]] 與 [[belonging|歸屬感]]** —— 兩種關於自我的信念，可解釋持續性：能力是否被視為可發展的，以及學生是否算作其所獲知識之群體的一員。兩者都不是工具的特性，因此無論使用什麼科技，它們都適用。
- **[[activity-theory-aied|活動理論]]** —— 把整個活動系統（包括其中的矛盾）當作分析單位。常見於以教師為對象的 AI 研究，那裡的趣味通常在於工具、規則與社群之間的張力。
- **[[situated-learning|情境學習]]** 與 **[[embodied-learning|具身學習]]** —— 學習與情境及身體相繫，是「把 AI 當作純語言媒介」的對照力量。
- **[[distributed-cognition|分散認知]]** —— 思考分散於人與人工製品之間，這把 AI 的協助框定為認知勞動的重新分配，而非其替代。
- **[[community-of-inquiry|探究社群]]** —— 讓線上經驗得以運作的社會、認知與教學臨場感；它既是關於該經驗的理論，也是設計架構。
- **[[self-determination-theory|自我決定理論]]** —— 自主、勝任與關聯作為動機的前提條件。當 AI 使用提升了投入卻未提升學習時，常被援引的解釋。
- **[[cognitive-psychology|認知主義]]** —— 資訊處理、工作記憶，以及「感覺自己在學」與「實際在學」之間的落差。
- **社會知覺理論（溫暖與勝任）** —— 從社會認知與服務機器人研究引入，它框定使用者如何判斷 [[agentic-ai|AI 代理]] 的可信度：知覺到的勝任直接預測 ChatGPT 回饋的可信度，而溫暖只透過類人的 [[empathy|同理]] 發揮作用（SEM，230 位學生；[[chatgpt-feedback-credibility-perceived-learning|Pérez-López 等人（2026）]]）。
- **第四類能供性被提出，但未經檢驗。** 以一套三分式的能供性架構編碼 24 項研究後，回顧者發現投入、安全與自我效能無法歸入科技、[[pedagogy|教學]] 或社會這三類，於是提出以 Bandura 的交互決定論為基礎的情感能供性（[[genai-chatbots-language-learning-affordances-review-2026|Lopez 與 Arabadzhy（2026）]]）。

## 學習者與學習歷程的模型

- **[[self-regulated-learning|自我調節學習]]** —— 規劃、監控與評估自己的學習。用來追問 AI 支持是否觸及真正要緊的階段、或只觸及執行階段的主力構念。
- **[[metacognition|後設認知]]** —— 對自己思考的思考，也是當 AI 被指控替學生思考時最常被點名的構念。
- **[[motivation|動機]]** —— [[learners|學習者]]為何投入，也是 AI 研究中把投入與學習區分開來的構念。
- **[[self-efficacy|自我效能]]** —— 對自身能力的信念，與能力不同，且是 AI 使用與結果之間常見的中介變項。
- **[[agency|能動性]]** —— 由誰主導工作：這個領域「控制 vs. 自主」張力背後的構念，也是最新理論中委派能動性機制背後的構念。
- **[[desirable-difficulties|合意困難]]**、**[[retrieval-spacing-interleaving|提取、間隔與交錯]]** 以及 **[[refutation-text|駁斥式文本]]** —— 讓摩擦在教學上有價值的發現，被應用於「AI 應該做多少」的決定。
- **[[transfer-of-learning|學習遷移]]** —— 支持撤除後能力是否仍持續；近期理論把它當作區分「學習」與「協助」的判準，而不是若干結果之一。

## 教學、融入與採納架構

- **[[tpack|TPACK]]** —— 融合科技、教學與內容的教師知識；以教師為對象的 AI 研究的預設架構。
- **[[bloom-taxonomy|布魯姆分類法]]** —— 關於任務認知要求的共享詞彙，既用來編碼題項也用來排序題項；在教育中的 AI 裡，它已同時成為測量問題與設計問題。
- **[[technology-acceptance-model|採納模型]]** —— 意圖作為知覺有用性與易用性的函數。被使用得如此廣泛，以致這個領域依賴意圖而非行為，本身成為一項長期批判。[[theory-of-planned-behavior|計畫行為理論]] 是這個家族的另一半：它保留了採納模型所丟棄的社會期待，也解釋了單憑知覺有用性無法解釋的意圖—行為落差。
- **期望確認模型（ECM）** —— 滿意度作為先前期望的確認，而結果變項是持續使用而非初次採納。在一項 24 位[[undergraduate-education|大學部學生]]參與、為期一學期的社會學方法試行中，87% 認為 Copilot 良好或優秀，91% 會推薦它，但只有 57% 打算繼續使用（[[wells-genai-research-assistant-sociology-2026|Wells，2026]]）。這個落差正是該模型的重點：滿意的使用者仍可能選擇不再回來，因此滿意度與持續使用需要分開測量。
- **[[icap-framework|ICAP]]** —— 把投入排序為被動、主動、建構、互動；用來追問一段 [[student-ai-interaction|AI 互動]] 實際上能供什麼模式。
- **[[samr-model|SAMR]]** —— 從替代到重新定義。作為成熟度敘事很受歡迎，作為測量工具則很弱。
- **[[universal-design-for-learning|通用學習設計]]**、**[[inclusive-learning|融合學習]]** 與 **[[accessibility|可及性]]** —— 關於誰被服務到的設計架構，也是在身心障礙與 [[equity-in-ai-education|AI 教育中的公平]] 工作中最常被援引的架構。
- **[[learning-design|學習設計]]**、**[[curriculum-design|課程設計]]** 與 **[[design-thinking|設計思考]]** —— 在任何工具被選定之前，任務、序列與方案如何被結構起來。
- **[[change-management|變革管理]]** —— 一套系統究竟是否被採用，這通常是機構問題而非教學問題。

## 測量與計算模型

- **[[item-response-theory|項目反應理論]]** —— 題項與能力的估計，也是讓一份測驗的數字變得可解釋的模型。
- **[[educational-measurement|教育測量]]** —— 工具的地景，包括專為 [[ai-literacy|AI 素養]] 打造的量表。
- **[[assessment-validity|效度]]** —— 一項工具是否測量了它宣稱的構念，這決定了某項被報告的結果是否支持附加於其上的理論主張。
- **[[self-report-measures|自陳測量]]** —— 這份文獻中最主流、也最脆弱的證據來源；上述若干構念已知在自陳與表現之間有明顯落差。
- **[[knowledge-tracing|知識追蹤]]** 與 **[[student-modeling|學生建模]]** —— 從互動資料估計學習者隨時間變化的狀態。
- **[[cognitive-diagnosis|認知診斷]]** —— 把表現歸因於特定的技能成分，是診斷式教學在建模上的對應物。
- **[[benchmark|基準]]**、**[[ai-ed-evaluation|AI 教育評鑑]]** 與 **[[psychometrically-aware-ai|AI 設計中的心理計量意識]]** —— 系統與介入如何被評分、比較與稽核。
- **[[design-based-research|設計本位研究]]** —— 從被設計的介入中生成理論、而不是事先檢驗理論的方法。

## 為 AI 時代創造的理論

有四項提案是在建構理論，而非借用理論。它們是文章頁而不是概念節點，因為每一項都是單一的論證：

- **[[generativism-learning-theory|生成主義]]** —— 一套新的學習理論，主張隨著 [[generative-ai|生成式 AI]] 的普及，古典的四個理論顯示出顯著的概念限制。
- **[[learning-with-machines-toward-a-theory-of-epistemic-co-agency|知識共能動性]]** —— 一個關於學習者與 AI 系統如何共同產出知識與理解的模型。
- **[[absent-cognitive-baseline-2026|缺席的認知基線]]** —— 理論化為何 AI 原生的學生會在 AI 膨脹表現時高估自己的學習。
- **[[yan-agentivism-learning-theory-ai-2026|代理主義]]** —— 一套中程理論，指出四個機制（委派能動性、知識監控與驗證、重建性內化，以及支持減弱下的遷移），並提出六項可檢驗的命題。

## 區辨三種標籤

這些詞在文獻中被寬鬆地使用，而它們的差別值得一段文字，而不是一整頁：

- **理論解釋一個機制**，並預測其部件改變時會發生什麼。它可以落空，這也是為什麼檢驗它的研究能報告效果量。
- **架構組織或規定。** 它指出該注意哪些成分，通常不預測量級，也無法被否證。
- **模型是一種形式化表徵**，最常見的是關於測量或學習者狀態的表徵。它可以被擬合、比較，並以架構做不到的方式被證明是錯的。
- **這些標籤彼此重疊。** [[community-of-inquiry|探究社群]] 同時是理論與設計架構；[[activity-theory-aied|活動理論]] 既是解釋性的也是分析性的。把標籤當作關於某個來源主張什麼的線索，而不是歸檔用的類別。

## 相關層次

鄰近的兩個頁面刻意談的是別的事。[[philosophy-of-ai-in-education|教育中的 AI 哲學]] 追問規範性與概念性的問題——教育*為了什麼*、機器能否教學——並不預測效果量；一項研究可以在哲學上天真而在理論上嚴謹，或反之。[[theory-development-aied|理論發展]] 是建立、借用與修訂理論的後設活動，包括那項長期批判：許多 [[ai-education|AIED]] 工作是在套用既有理論，而不是檢驗它。蒐集架構是一項編目工作；理論發展則關乎生產與修訂它們。[[learning-environments-as-systems|學習環境作為系統]] 是第三個鄰居。它不是學習理論，也不預測效果量，而是一種關於分析單位的立場：學習環境是一個多層次系統，其各部分相互作用，因此一項研究測量哪個層次是理論決定，而不是取樣上的便利。

## 對實務的意涵

- **教師** 從一個問題出發時可以反推：如果學習者不投入，[[icap-framework|ICAP]] 與 [[self-determination-theory|SDT]] 指出不同的原因、建議不同的解方；如果問題是要不要採用某項工具，[[technology-acceptance-model|採納模型]] 與 [[samr-model|SAMR]] 對它問的是不同的事。
- **學習設計者** 從設計架構獲益最多——[[universal-design-for-learning|UDL]]、[[learning-design|學習設計]] 與 [[scaffolding|鷹架]]——並搭配一個能預測鷹架撤除後會發生什麼的理論。
- **研究者** 應說明一項研究宣稱的是哪個節點，以及設計是否真的能檢驗它；測量模型（[[item-response-theory|IRT]]、[[assessment-validity|評量效度]]、[[self-report-measures|自陳測量]]）決定某項被報告的結果是否支持該主張。
- **行政人員** 遇見這些架構時，遇上的是採納與變革問題，而階段模型常被當作成熟度敘事，而不是工具。

## 架構做不到的事

架構不是證據。它們通常借用自 LLM 之前的情境，並由套用者各自本地化；它們可以發揮品牌功能；階段模型則招來勾選式的採納，報告的是層級之間的移動，而不是學習。立基於架構的主張，應與 [[limitations-in-aied-research|這個領域跨領域的限制]]、測量該結果之工具的 [[assessment-validity|效度]]，以及 [[self-report-measures|自陳]] 的已知限制並讀。

機制與理論的對齊仍可能具有決定性：一項涵蓋 55 篇 AI 支持 [[game-based-learning|遊戲式學習]] 研究的主題綜整發現，成效取決於 AI 機制是否落實了它本該服務的教學法，而不是取決於演算法的精巧程度（[[ai-game-based-learning-systematic-review-2026|Kaşarcı 與 Yurt（2026）]]）。

一篇批判性的整合性回顧，把教育架構吸收 AI 的方式整理成五種模式：應用、情境特定化、構念延伸、關係重構，以及 AI 專屬的綜合（[[gavrilas-kotsis-ai-frameworks-integrative-review-2026|Gavrilas 與 Kotsis]]）。支持隨著主張擴張而變薄。前兩種建立在示範與重新定義之上，構念延伸建立在量表發展與專家共識之上，而後兩種僅建立在論證之上。

**架構不會自行轉譯成任務。** [[dawson-owl-assessment-frameworks-tasks-ai-2026|Dawson 等人（2026）]]把 33 項[[higher-ed|大學]][[assessment|評量]]設計對照澳洲國家 AI 評量架構進行編碼，發現當要求符合熟悉的任務常規時對齊會匯聚，而當可攜式的術語需要本地詮釋或課程權威時則幾乎消失。他們呼籲的是實際的轉譯範例，而不是更嚴格的定義。

## 常見誤解

**「把借來的理論套用到一項 AI 工具上，就是在使用理論。」** 這個領域的許多工作是在套用借來的理論，而不是檢驗它，差別在於那個架構是否做出了可能落空的預測。當一項研究打著某個架構的旗號報告增益，卻未承諾任何可否證的預測時，關於該架構什麼也沒學到——一個與清單上每個理論都相容的結果，對其中任何一個都不是證據。

**「一個架構的價值在於它多能描述你已經建好的系統。」** 那是事後貼標籤。一套能容納任何設計的分類法沒有區辨力，這正是描述性架構應以其排除了什麼來評判的原因。評鑑的問題不是「我的系統符不符合這個？」，而是「什麼樣的系統會被這個架構判為錯的？」

**「學習理論、學習者模型與採納架構是可以互換的視角。」** 它們回答不同的問題——學習如何發生、學習者的狀態是什麼、以及一項實務為何擴散——其證據類型也隨之不同。選錯層次，會產出一項拿正確變項去對抗錯誤預測的研究，讀起來像虛無結果，實際上卻是範疇錯誤。

**「架構越多，領域越成熟。」** 為 AI 時代創造的架構累積得比被檢驗的速度更快，而未經否證的累積是一種徵候，不是進展。成熟表現在相互競爭的預測被解決，而不是詞彙的增長。
