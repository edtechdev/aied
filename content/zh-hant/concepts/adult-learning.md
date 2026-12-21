---
title: 成人學習者
created: "2026-12-09T04:04:59-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/adult-learning"
source_updated: "2026-12-15T08:12:36-05:00"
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
connected_resources: [ai-guidance-by-age]
foundations: [ai-education, learning-design]
pedagogy: [professional-training]
research_method: [system development]
level: [adult learning, higher ed]
confidence: medium
methods: [usability-research]
technology: [edtech-platform]
connected_concepts: [self-directed-learning, online-teaching-and-learning, higher-ed, professional-training, vocational-education, lifelong-learning, inclusive-learning, agency, self-regulated-learning, generative-ai, human-in-the-loop-ai, cognitive-offloading, scaffolding, trust, ai-literacy, equity-in-ai-education, neurodiversity, governance, formative-assessment, rct, active-learning, discipline-specific-aied]
connected_articles: [ai-adult-learning-guidelines-dis2026, andragogy-cognitive-delegation-genai-2026, ai-lifelong-learning-policy, sovereign-hive-titl-further-education-2026, community-centered-ai-education-adults, new-systems-of-learning-for-distance-learning-institutions-a-six-study-review-of, institutional-governance-ai-universities, generative-ai-enhanced-learning-experiences-for-computational-thinking-a-systema, ai-assisted-se-curriculum-syllabus-analysis-2026, learner-ai-interaction-patterns-oop, dot-framework-survey-2026, kim-ai-productive-failure-adult-2026, kim-ai-andragogy-2026, packard-thinking-partner-framework-adult-learners-2026, guler-ai-adoption-swiss-adult-educators-2026, granit-dgani-heutagogical-andragogical-challenges-teacher-education-2026, medveckis-experience-artificial-intelligence-digital-transformation-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **成人學習** —— 教育成人的理論與實踐（成人教育學），以及如何設計 AI 工具與科技，以支持成人學習者的[[agency|自主性]]、既有經驗與現實關聯性。本頁綜整 13 篇文章。

## 值得思考的問題

- 成人學習理論假設學習者是[[self-directed-learning|自主導向]]的、會援引生活經驗，並希望所學與現實相關。但如果 AI 承擔了大部分認知工作，一位在沒有明顯協助下完成任務的學習者，真的能證明是他自己主導了學習嗎？什麼情況會讓你確信他們確實主導了？
- 如果你要為成人學習者設計 AI，你會觀察什麼，以確認那是真正的自主導向，而不是安靜的委派？
- 成人 AI 工具的設計指引強調要融入忙碌的生活——行動裝置友善、可離線使用、與真實問題連結。這些對你自己的學習而言哪一項最要緊，而一個忽略它們的工具會讓學習者付出什麼代價？
- 成人學習者常在職場或家中學習，因此線上傳遞成為主流——帶來彈性，也帶來卸載與誠信問題的風險。AI 協助的便利，與忙碌成人追求持久學習的目標之間，如何相互作用？
- 研究發現沒有任何單一的成人學習 AI 系統能滿足所有設計指引——需要整個生態系才夠。這對「期待一個工具滿足每位學習者需求」這件事有什麼啟示？
- 對邊緣化與神經多樣性的成人學習者而言，公平與其說是工具取用，不如說是教育者的關係性照顧。把「人」定位為照顧的所在，會如何改變你設計或採用 AI 工具的方式？

## 引言

成人學習根源於 Knowles 的成人教育學模型，假設學習者自主導向、援引生活經驗、受立即而實際的目標驅動，並且在學習與其現實角色相連結時受益最多。這些假設對 AI 設計很重要，因為生成式 AI 如今幾乎能參與學習的每一個階段——辨識需求、設定目標、詮釋資訊、產出成品，以及評估表現。當 AI 承擔這麼多認知工作，行為上獨立於工具，已不再能保證學習者真的主導了學習。研究因此把自主導向重新界定為一項主動的設計目標，而非理所當然的預設，並以目標所有權、委派控制與認知可回復性等判準來評估成人學習 AI。

研究基礎幾乎不包含不是大學生的成人。在 Compass Collaborative 的 [Explore the Evidence](https://compass.gse.harvard.edu/explore-the-evidence/) 地圖中，1,965 篇開放取用論文（2022 年至 2026 年 12 月）裡，只有 6% 僅限於 25 歲以上的成人，其中約四分之一關心教育者，而約 2% 研究其他專業的在職學習。


## 連結文章中的證據

- **成人教育學與生成式 AI 的認知委派。** [[andragogy-cognitive-delegation-genai-2026|Hyoung（2026）]]在 AI 中介的認知委派之下，重新檢視 Knowles 的六項成人教育學假設，主張在沒有明顯 AI 協助的情況下完成任務，並不證明有意義的自主導向。該文推導出五個分析向度——需求與目標所有權、委派控制、知識論校準、認知可回復性與[[transfer-of-learning|遷移]]，以及[[motivation|動機]]自主性——把成人學習與[[cognitive-offloading|認知卸載]]、[[self-regulated-learning|自我調節學習]]接軌，以評估學習者在[[generative-ai|生成式 AI]]時代是否仍真正自主導向。

- **成人學習 AI 工具的設計指引。** 以國家成人學習與線上教育 AI 研究所（AI-ALOE）的縱貫部署資料為基礎，DIS 2026 的論文[[ai-adult-learning-guidelines-dis2026|統整出 19 項具實證基礎的設計指引]]，供 AI 驅動的成人學習科技使用。這些指引源自七個已部署系統中約 1,600 份利害關係人陳述，涵蓋認知、社會與教學臨場感（[[community-of-inquiry|探究社群]]的框架），並強調工具應融入忙碌的成人生活（行動裝置友善、可離線使用）、把內容連結到真實問題、做出有意義的個人化、提供實質支持與[[feedback|回饋]]，並且對資料保持透明。沒有任何單一系統滿足所有指引；需要整個 AI-ALOE 生態系才足以涵蓋。

- **成人、遠距與終身學習的情境。** [[new-systems-of-learning-for-distance-learning-institutions-a-six-study-review-of|Rienties 等人]]說明開放大學如何透過六項[[design-based-research|設計本位研究]]，設計並評估一個嵌入式 AI 助理（AIDA）；使用它的學生在課程上投入的時間是兩倍，不過該研究警告，技術能力必須有[[governance|治理]]與組織準備度相匹配。[[ai-lifelong-learning-policy|Theodora 與 Tselios]]把 AI 在成人與[[lifelong-learning|終身學習]]中的雙重角色，界定為個人化、可規模化教育的促成者，同時也是公平與治理風險的來源，並呼籲以包容、以人為本的政策因應。[[community-centered-ai-education-adults|一項中西部案例研究]]為服務不足社區的 54 位成人共同設計了一套 AI 素養課程，發現以公平為導向的成人[[ai-education|AI 教育]]，必須在學習者既有的基礎[[ai-literacy|數位素養]]能力上與其相遇、圍繞[[privacy|資料隱私]]建立[[trust|信任]]，並連結到其生活經驗。[[sovereign-hive-titl-further-education-2026|Herron 的「主權蜂巢」／迴路中的導師（Tutor-in-the-Loop）框架]]把進修教育中的生成式 AI 公平視為氛圍性的調節，而非僅僅提供工具，並把教育者置於邊緣化與[[neurodiversity|神經多樣性]]成人所需的關係性與認知支持之中心。

- Crawford 與 Cowling 主張，生成式 AI 在高等教育中最具後果的效應不是作弊，而是社會性位移——聊天機器人吸收了學生原本會向同學、導師、圖書館員或顧問提出的問題（[[crawford-social-displacement-andragogy-2026|Crawford，2026]]）。他們的關係性成人教育學以五項條件回應：信任、關懷、重要性、心理安全感與互惠，外加一項教學動作——讓學生比較自己的回應、AI 的回應與同儕回饋，並說明哪一個有幫助。

## 與相關概念的連結

成人學習位於幾個緊密相連概念的交叉點。[[higher-ed|高等教育]]提供成人與遠距學習所發生的機構情境，[[professional-training|專業訓練]]涵蓋其職場面向，[[lifelong-learning|終身學習]]涵蓋其繼續教育面向。[[vocational-education|職業教育與訓練]]是鄰近的概念，但它命名的是一項職業，而不是一位學習者：成人學習描述學習者帶進任何情境的東西——自主導向、既有經驗、立即的實用目標。職業教育與訓練命名的則是為某項具名行業或技術角色所做的初步、貼近實務的準備，以操作設備所展現的能力來判定，並由資格架構而非成人教育學的傾向來界定。[[online-teaching-and-learning|線上教學與學習]]是成人學習者的主要傳遞媒介——他們常在職場或家中學習——因此其可供性（24 小時全年無休的取用、非同步支持）與風險（[[academic-integrity|誠信]]、[[cognitive-offloading|卸載]]）對成人[[learning-design|學習設計]]至關重要。[[self-regulated-learning|自我調節學習]]與[[agency|能動性]]命名 AI 必須保護而非侵蝕的學習者能力，[[cognitive-offloading|認知卸載]]則捕捉 AI 得以支持或削弱這些能力的機制。[[inclusive-learning|包容性學習]]與[[equity-in-ai-education|公平]]界定成人 AI 工具的公平義務，[[human-in-the-loop-ai|人在迴路中]]命名讓人類保持可答責的設計模式，[[scaffolding|鷹架]]則描述這類工具應提供的漸進支持。

## 對實務的意涵

- **把 AI 設計成自主導向的鷹架，而不是替代品。** 行為上獨立於工具，並不證明學習者主導了學習——要保住目標所有權、委派控制與認知可回復性（[[andragogy-cognitive-delegation-genai-2026|成人教育學與認知委派]]）。
- **融入忙碌的成人生活。** 讓工具非同步、可行動使用、可離線使用，並把內容連結到真實問題（[[ai-adult-learning-guidelines-dis2026|AI-ALOE 指引]]）。
- **為多樣的投入程度而設計，而不是假設深度。** 在職成人必須在工作、家庭與課程作業之間分配有限的認知資源，因此一項為期六學期的框架，是讓[[socratic-method|蘇格拉底式]]的 AI 對話比走捷徑更有回報，而不是強制要求（[[packard-thinking-partner-framework-adult-learners-2026|Packard 等人（2026）]]）。
- **讓人留在迴路中。** 把教育者定位為關係性與認知照顧的所在，對邊緣化與[[neurodiversity|神經多樣性]]的成人學習者尤其如此（[[sovereign-hive-titl-further-education-2026|迴路中的導師]]）。
- **處理基礎數位素養與資料信任。** 在期待採用之前，先建立[[ai-literacy|AI 素養]]與圍繞資料隱私的[[trust|信任]]（[[community-centered-ai-education-adults|社區 AI 教育]]）。
- **把 AI 扎根於[[learning-theories|學習科學]]與成人教育學，並偏好深度的[[personalized-learning|個人化]]。** 套用成人教育學理論、把內容連結到真實問題；偏好深度個人化（任務排序、難度校準），而非表面層次的調適。
- **把透明度與社群功能當作第一等公民。** 資料實務的透明度與社會／社群功能，是成人 AI 工具中最被忽略、卻最受重視的向度之一。
- **把技術與結構的可靠性視為前提條件。** 投入程度取決於穩定、包容的基礎設施，程度不亞於它取決於[[pedagogy|教學法]]品質——不穩定或具排他性的[[edtech-platform|平台]]，會摧毀原本健全的設計。

- **成人教育學的 AI 設計原則。** [[kim-ai-andragogy-2026|Kim 等人（2026）]]發現成人學習者重視 AI 作為[[collaborative-learning|協作學習]]的代理，並推導出成人教育學的三項 AI 設計原則：人在迴路中（共享心智模型、人機共創）、情感設計（校準對 AI 的依賴、具同理心的溝通），以及可調適性（持續調適、互通性）。他們的十一個情境原型也把每一項成人教育學原則對應到具體的 AI 可供性：以[[intelligent-tutoring|AI 家教]]與[[learning-by-teaching|可教代理]]支持參與，以監測與[[learning-analytics|分析工具]]支持自主與[[self-assessment|自評]]，以具同理心的[[conversational-ai|聊天機器人]]與[[simulation|模擬]]支持經驗，以案例庫與高層次提問產生器支持問題中心的作業，並以 AI 規劃工具與職涯教練支持關聯性。
- **保住[[desirable-difficulties|有生產力的掙扎]]。** 同一團隊的[[productive-failure|有生產力的失敗]]研究把 AI 支持對應到 PF 的兩個階段，並結論設計絕不能替學習者解決那份掙扎：對話代理在產生與探索階段扮演非指導性的思考夥伴，接著在整合階段支持比較、重組與遷移（[[kim-ai-productive-failure-adult-2026|Kim 等人（2026）]]）。

## 常見誤解

- **「一個好工具就能服務成人學習者。」** 研究發現**沒有任何單一的成人學習 AI 系統能滿足所有設計指引**——需要整個生態系才夠。成人帶著義務、斷續的作息與異質的目標而來，因此單一產品無法涵蓋整個設計空間。
- **「成人層級的數位素養可以理所當然地假設。」** [[community-centered-ai-education-adults|一項中西部案例研究]]為**服務不足社區的 54 位成人**共同設計了一套 AI 素養課程，發現以公平為導向的成人 AI 教育**必須先處理基礎數位素養與資料信任**。年齡不是數位熟練度的代理指標。
- **「採用是動機問題。」** 建立[[ai-literacy|AI 素養]]與圍繞資料隱私的[[trust|信任]]，必須先於期待採用。意願來自對自己的資料會如何被處理的信心，而不是來自對科技的熱情。
