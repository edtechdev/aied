---
title: 運算思維
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/computational-thinking"
source_updated: "2026-12-15T17:05:00-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
contributors: [editor]
type: concept
foundations: [ai-literacy]
technology: [adaptive-learning, generative-ai, llm, prompt-engineering]
discipline: [cs education, stem education]
level: [k 12]
confidence: high
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
connected_concepts: [cs-education, stem-education, ai-literacy, k-12, prompt-engineering, adaptive-learning, llm, generative-ai, higher-ed, educational-robotics, game-based-learning, project-based-learning, physics-education, scaffolding, critical-thinking, teacher-education, simulation, socratic-method, misconceptions, agentic-ai]
connected_articles: [ai-pbl-computational-thinking-2026, computational-thinking-ai-agent-creation, reshaping-cs-education-genai, prompt-problems-nl-programming-mistakes, llm-computational-thinking-physics-2026, hashmi-socratic-physics-chatbot-2025, visual-query-tracer-declarative-logic-learning, llm-intervention-design-cs-review, academic-league-of-ai-2026, ai-play-framework-early-childhood-2026, edusim-llm-robotic-simulation-education-2026, computational-thinking-educational-robotics-secondary-2026, microbit-robotics-machine-learning-teacher-training-2026, chat-debugging-human-ai-collaboration-circuits, student-misconceptions-conditionals-loops-taxonomy, genai-oop-programming-assessments-2026, game-based-gamified-robotics-education-review-2026, solving-vs-evaluating-genai-solutions, zhang-ct-ai-training-test-2026, computational-thinking-aica-2026, ai-writes-code-student-writes-model-2026, code-to-learn-genai-artifact-construction-2026, astor-computational-thinking-meta-review-2026, tsingidou-ct-robotics-kindergarten-2026, praise-non-programmer-ai-model-implementation-2026, koraneekij-codecraft-computational-thinking-2026, muniz-samayoa-genai-erosion-critical-democratic-citizenship-2026, huang-ai-literacy-vocational-problem-solving-2026, gutierrez-genai-pedagogical-agent-esd-scoping-review-2026, kaya-preservice-elementary-ai-teaching-efficacy-2026, rahimi-shaping-driven-language-learners-learning-2026]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **運算思維** —— 一種問題解決取向，涉及分解、模式辨識、抽象與演算法設計。在 [[ai-education|教育中的 AI]] 中，運算思維既是理解 AI 系統的先備條件，也是一種 AI 工具能協助培養的能力。

## 值得思考的問題

- 當你把一個問題拆成幾個部分、找出模式、抽象出要點，並設計出步驟來解決它——你其實已經在做運算思維，即使沒有電腦也一樣。你最近在哪裡做過這樣的事？
- 一個常見的假設是，運算思維等同於寫程式或「電腦素養」。它們可能有何不同，而這個差異為何可能影響你怎麼教它？
- 研究顯示，限制學生判斷 AI 建議能力的，是他們在基本概念上的不足——而不是 AI 工具本身。學習者必須先理解什麼，才能批判性地評估 AI 的輸出？
- 有人主張，運算思維應讓[[learners|學習者]]從被動消費 AI 輸出，轉向與 AI 一起建造、批判與設計。一個把學生當成生產者而非消費者的教室，實際上會是什麼樣子？
- 生成式 AI 如今能為學生的運算思維成長評分——然而人類與 AI 都難以處理最困難的構念：系統思考。你認為[[assessment|評量]]的自動化應該停在哪裡，為什麼？
- 機器人研究發現，運算思維只有在概念被明確化並對應到 [[curriculum-design|課程]] 時才會發展，而不是被當成孤立的科技練習。教「科技技能」卻不點名其底層的思考，風險是什麼？

## 引言

## AI 時代教室中的運算思維

研究匯聚於一項核心主張：運算思維（CT）是學生批判性參與 AI 所需的概念基石，也是最直接因設計良好的 AI 支持學習而深化的一項能力。以下證據依所連結的文章歸為四個主題。

- **CT 作為 AI 素養與批判性參與的基礎。** 若干研究顯示，正是 CT 讓學習者得以評估——而不只是消費——AI 的輸出。[[chat-debugging-human-ai-collaboration-circuits|聊天除錯研究]] 發現，當[[undergraduate-education|大學生]]在 LLM 協助下除錯類比電路時，真正的限制因素是他們*在基本概念與批判性思考上的不足*，而非工具本身，因為學生缺乏判斷 AI 建議所需的核心概念。[[llm-intervention-design-cs-review|一份 LLM 介入設計的回顧]] 同樣結論：讓有效介入有別於「工具挫折」的關鍵，是 [[cs-education|資訊科學教育]] 朝向運算思維、而非語法熟練的推進。在 [[early-childhood-elementary-ai-education|幼兒階段]]，[[ai-play-framework-early-childhood-2026|AI-Play 架構]] 透過教導兒童「AI 是由零件組成的系統」與「AI 從範例中學習」，建立不插電、遊戲式的 [[ai-literacy|AI 素養]]——這是 CT 在發展上有所依據的第一層。而 [[academic-league-of-ai-2026|一個 AI 學術聯盟]] 透過 [[project-based-learning|專案式學習]] 把 CT 連結到真實的公民 AI 專案，將 [[ai-literacy|AI 素養]] 嵌入實務。這些合起來顯示，CT 是 AI 素養中可遷移的認知核心。

- **教育機器人作為 CT 的載體。** 機器人是 [[k-12]] 與 [[stem-education|STEM 教育]] 中發展 CT 最常被研究的場域。[[computational-thinking-educational-robotics-secondary-2026|中學階段的研究]] 主張，唯有當 CT 概念被明確化並對應到 [[stem-education|STEAM]] 課程，而非被當成孤立的技術練習時，教育機器人才會增進 [[problem-solving|問題解決]] 與批判性思考。[[game-based-gamified-robotics-education-review-2026|一項涵蓋 95 項研究的系統性回顧]] 證實機器人能培育 CT、[[creativity|創造力]] 與問題解決，且 [[game-based-learning|遊戲式學習]] 適合非正式情境，而遊戲化則在正式課堂中占主導並支持專案式學習。[[microbit-robotics-machine-learning-teacher-training-2026|教師培育的證據]] 顯示，一項整合 Micro:bit、機器人與 [[machine-learning|機器學習]] 的介入，在職前教師教育中帶來顯著的 CT 知識增益（d = 0.638），並主張機器人應被嵌入課程，讓未來教師能教 CT。LLM 能進一步降低門檻：[[edusim-llm-robotic-simulation-education-2026|EduSim-LLM]] 把 LLM 與機器人模擬結合，讓初學者以自然語言控制機器人，使嵌入 CT 的機器人教學無須低階程式設計即可參與。
- **AI 作為「更有能力的同儕」，能在資源不足的機器人課程中承載 CT。** 奈及利亞一項為期 14 週、103 名大一生的準實驗發現，AI 支持的 [[problem-based-learning|問題導向學習]]（ChatGPT 與 Teachable Machine，置於 [[sociocultural-learning|最近發展區]] 之內）在後測的運算思維與機器人程式設計[[learning-gains|成就]]上優於傳統教學，且無性別調節效果（[[ai-pbl-computational-thinking-2026|AI-PBL 機器人研究（2026）]]）。

- **LLM 作為 CT 評量與發展的工具。** [[generative-ai|生成式 AI]] 提供可規模化的方式來測量與鷹架 CT。[[llm-computational-thinking-physics-2026|物理 CT 評量研究]] 顯示，LLM 在大型 [[physics-education|物理教育]] 課程中，於「資料實務」與「計算問題解決實務」的成長評分上能與人類評分者一致——然而人類與 LLM 都難以處理更複雜的「系統思考」構念，這劃出了自動化的明確界線。[[visual-query-tracer-declarative-logic-learning|視覺化查詢追蹤]] 顯示 [[visualization|視覺化]] 能如何鷹架抽象的計算，建立支持 CT 發展的直覺。[[student-misconceptions-conditionals-loops-taxonomy|一份條件與迴圈迷思概念的分類法]] 為 [[scaffolding|鷹架]] 與自動化的迷思概念偵測提供細緻的目標，並連結到 [[misconceptions|迷思概念]]。然而這些工具唯有在 [[pedagogy|教學]] 設計領先時才最有效：[[llm-intervention-design-cs-review|那份資訊科學回顧]] 發現，為期一學期、具鷹架[[feedback|回饋]]的「虛擬導師」設計能穩定改善 CT，而無結構的工具取用則增加挫折。

一旦實作被自動化，可持久的能力就會轉移：一份工作坊報告點名抽象、運算思維與「驗證光譜」為應教授的能力，並引用一項近 1,000 名學生參與的試驗——不受限的 GPT-4 取用使練習表現提升 48%，但在 AI 被撤除後考試分數下降 17%（[[reshaping-cs-education-genai|Lee 等人（2026）]]）。

- **CT 橫跨 K-12、教師教育與評量重新設計。** CT 貫穿整個 [[k-12]] 到 [[higher-ed|高等教育]] 的光譜，並正在重塑評量。在幼兒端，AI-Play 把 CT 與 AI 素養延伸到 Pre-K–K2 學習者與非技術家庭。在大學端，[[genai-oop-programming-assessments-2026|OOP 評量研究]] 發現 2026 年的 GenAI 系統在真實的程式設計考試上優於平均學生，卻仍在介面、抽象類別與繼承上失敗——這些反覆出現的概念缺口，正好標示出 CT 難以自動化之處。[[solving-vs-evaluating-genai-solutions|一項隨機 A/B 交叉研究]] 顯示，評估與批判任務產生與生成相當的成果，意味著 CT 可透過評判有缺陷的 AI 解法來演練，儘管增益仍需刻意的鷹架。支撐這一切的是教師：Micro:bit 研究把 CT 教學直接連結到 [[teacher-education|教師培育]]，而 [[hashmi-socratic-physics-chatbot-2025|蘇格拉底聊天機器人研究]] 把 CT 所要求的精確問題表述，連結到可測量的課程表現。

- **一份經效度驗證的工具指出 CT 最困難之處。** 一份 34 題的運算思維測驗以證據中心設計建構，並在 461 名 AI 程式設計學生中經項目反應理論驗證，其難度集中在資料表徵、邏輯運算子的排序與迴圈結構，而非平均分布於課程大綱（[[zhang-ct-ai-training-test-2026|Zhang 與 Zhang（2026）]]）。
- 測量方式的選擇會改變結論：在 23 組同構念配對中，有 13 組的運算思維與批判性思考條目得出不一致或混合的結論，因此一份自陳式 CT 問卷與一項任務型測量往往彼此不符（[[same-construct-same-conclusion-self-report-vs-performance-2026|Fan 等人（2026）]]）。
- 運算思維也被當成一種傾向來測量：在一項為期三週的五年級遊戲研究中，調整後的[[self-report-measures|自陳]] CT 傾向有利於 GenAI 班級，4.325 對 4.037（p = .046，partial eta-squared = .052，n = 78）。演算法知識測驗則未能區分兩者（80.7 對 74.9），顯示傾向與知識測量所追蹤的是不同構念（[[zhou-genai-contextual-games-computational-thinking-2026|Zhou 等人，2026]]）。

子技能的輪廓使前後測設計所報告的單一 CT 分數變得複雜。[[koraneekij-codecraft-computational-thinking-2026|Koraneekij 與 Khlaisang（2026）]] 讓 28 名非資訊領域的泰國大學生進行八週、每次三小時的課程，把五步驟的 [[design-thinking|設計思考]] 循環與低程式碼應用程式建置配對，並以三點式 [[rubrics|評分規準]] 評分專案作品。運算思維平均從第一堂的 1.13 升至 1.80，再升至 2.49，其中演算法思考是最強的一支，達 2.08，軌跡為 1.46 到 1.93 再到 2.86。邏輯思考平均為 1.54，在前兩堂之間幾乎沒有變動（1.04 到 1.29），第三堂才達到 2.29——這提醒我們，某一成分的增益並不代表其他成分也跟著提升。

## 系統思考作為一種 CT 實務

系統思考是 Weintrop 與同僚為數學與科學所發展的運算思維分類法四大領域之一，另三者為資料實務、計算問題解決實務，以及建模與模擬實務。其定義精確：**界定系統邊界，並把微觀層次的互動綜合成宏觀層次行為的能力**。那是一種學習者層次的認知能力——一種對系統進行推理的方式——並且不同於把學習環境視為一個系統的環境層次立場（[[learning-environments-as-systems|學習環境即系統]]）。

它也是評量最先崩解的領域。[[llm-computational-thinking-physics-2026|Savage、Shanker、Michlitsch 與 Rebello（2026）]] 依該分類法編碼一門入門計算物理課程中 936 名學生的書面解釋，先以 10 名學生（60 份回應，Fleiss' κ = 0.53）校準人類基準，再以多數決編碼 50 名學生（300 份回應）。學生在資料實務的成長最大（p < 0.001，d = 1.03），在計算問題解決（d = 0.52）與系統思考（d = 0.45）則有中度增益。但系統思考是*人類與模型*都最不可靠的構念：人類一致性 κ = 0.51、LLM κ = 0.48，相較之下資料實務為 κ = 0.90、建模與模擬為 κ = 0.78。作者的解讀是，困難源自構念的複雜度而非模型的缺陷——一個要求學生既辨識成分*又*解釋其互動與後果的多成分構念，比定義明確的構念更難編碼。建模與模擬的 d = 0.00 則出於另一個原因，即天花板效應：教學前的平均已達 2 分中的 1.62，因此該題測量的是基線知識而非成長。

實務意涵是評分規準設計的問題，而不是模型的問題。他們的建議是改寫評分規準，把「辨識系統成分」與「解釋這些成分如何互動」分開計分，並把整合性構念上偏低的自動化一致性，解讀為修正工具的訊號，而不是放棄自動化。這與 [[rubrics|評分規準]] 研究從評分端得出的做法相同：校準的是工具，不是模型。

這個構念也延伸到物理之外。[[muniz-samayoa-genai-erosion-critical-democratic-citizenship-2026|Muñiz 與 Castro Samayoa（2026）]] 把系統思考列為 Aoun 所稱*防機器人*（robot-proof）的能力之一——批判性思考、系統思考與文化敏捷性——這些能力由實務養成，而非由委派養成。[[huang-ai-literacy-vocational-problem-solving-2026|Huang 與同僚（2026）]] 則界定自己的「系統性思考」構念與之區別，把自己的構念視為一套窄化的四構面測量（結構化、推理、排定優先順序、整合），並明確不願把它稱為廣義的系統思考。而 [[gutierrez-genai-pedagogical-agent-esd-scoping-review-2026|Gutierrez、Govea 與 Valencia-Silva（2026）]] 警告，投入並不等於系統思考——當評分規準被用來認證一個它並非為之而寫的能力時，這項區別就很重要。

## CT 與從 AI 消費者轉向生產者、創造者與設計者的轉變

AI 時代 CT 的一個核心目標，是讓學生與教師超越對 AI 輸出的*被動消費*，走向與 AI 一起、並為 AI 而*創造、建置與設計*——這個議程把 CT 與建造主義學習（從做中學）對齊。研究日益把這個生產者／創造者／設計者的轉向明確化。[[ai-writes-code-student-writes-model-2026|模型作者身分研究]] 把與 GenAI 一起的從建造中學習，重新框定為可測量的「模型作者身分」歷程——學生撰寫、除錯並迭代 AI 模型，而不只是消費 AI 生成的程式碼或答案。[[code-to-learn-genai-artifact-construction-2026|CtL-GenAI 架構]] 把它操作化為 GenAI 時代的 [[constructivist|建造主義]]，將學生用 AI 建構的成品視為 CT 發展的引擎。[[computational-thinking-ai-agent-creation|透過 AI 代理創建來發展 CT]] 顯示，設計而不只是使用 AI 代理，會直接演練分解、抽象與演算法推理。

新的統合分析證據使這幅圖像更為清晰。[[astor-computational-thinking-meta-review-2026|一份涵蓋 128 篇 CT 系統性回顧的統合回顧]] 發現，該領域正匯聚於一個統一的 CT 定義：以抽象模型進行推理，並運用計算步驟與演算法解決問題——這正是以生產為導向的學習所要求的那種模型建構（而非答案消費）思考。[[tsingidou-ct-robotics-kindergarten-2026|CT 幼兒園機器人研究]] 顯示，即使是幼兒學習者也能透過與機器人的遊戲式建構成為生產者，運用問題導向學習、[[storytelling-in-education|說故事]] 與鷹架——這是把科技視為可建構之物、而非僅可操作之物的發展上第一步。而 [[solving-vs-evaluating-genai-solutions|評估與批判研究]] 證明，CT 可透過評判與除錯有缺陷的 AI 解法來演練——這是一種面對 AI 輸出、足以抵抗被動消費陷阱的生產者立場。

實務上的結論是，CT 教學應被設計成讓學習者*用 AI 做出東西*——撰寫模型、建置代理、建構成件，並批判 AI 輸出——而不是接收現成的解法。這既深化 CT，也把 [[ai-literacy|AI 素養]] 建構為參與式與創造性的，而不只是概念性的。教師則需要支持，才能從使用 AI 工具轉向設計 AI 增強的學習活動（見 [[teacher-role|教師角色]] 與 [[professional-training|專業訓練]]）。

CT 1.0 與 CT 2.0 的區分可以作為這類課程的設計檢查。Tedre 等人（2021）的框架保留了規則性的核心——抽象、分解、演算法——並加入資料驅動的實踐：清洗和標註資料，然後按特定目的訓練模型。[[kaya-preservice-elementary-ai-teaching-efficacy-2026|Kaya 等人（2026）]]建構了一個涵蓋這兩部分、包含十項活動（Scratch 與 Zoombinis、Finch 機器人、Code.org 的 AI for Oceans、Teachable Machine、[[ethics|倫理]]討論）的為期五週教師教育模組，結果顯著提高了 39 名職前[[primary-education|小學]]教師教授 AI 的信心，卻沒有改變他們「教學會影響學生學習結果」的信念。訓練出一個模型，與教別人訓練模型，是兩種不同的能力；一個模組可以只提供前者。

重複使用他人的模型也屬於生產者立場：實作一個已發表的 AI 模型——選擇、安裝、執行與驗證——可以被教成一項可學習、有結構的技能，並為每個預期中的失敗預備替代路徑；三名沒有程式設計背景的 [[chemistry-education|化學]] 系學士生，在四個月內重現並擴充了一個酶—受質預測模型（[[praise-non-programmer-ai-model-implementation-2026|Achterweust 等人（2026）]]）。

## 對實務的意涵

對教育者而言，一致的訊息是：CT 是透過*明確、有鷹架、可觀察*的投入而發展，而非透過被動使用 AI。把機器人與明確的 CT 概念對應到課程；運用 LLM 進行 [[simulation|模擬]]、自然語言控制與可規模化的 CT 成長評量，同時把系統思考這類構念留給人類判斷；並重新設計評量，強調對 AI 輸出的評估與診斷，而非原始生成。無論情境為何——幼兒階段的不插電遊戲、[[secondary-education|中學]] [[stem-education|STEM 教育]] 中的機器人，或 [[higher-ed|高等教育]] 中的虛擬導師——都要讓活動的結構要求學生對分解、模式、抽象與演算法進行推理，而不是接收現成的解法。

## 與相關概念的連結

運算思維是 [[ai-literacy|AI 素養]] 與 [[critical-thinking|批判性思考]] 之下共同的認知基礎，是 [[cs-education|資訊科學教育]] 與 [[k-12]] 運算課程的課程核心，也是 [[educational-robotics|教育機器人]]、[[game-based-learning|遊戲式學習]] 與 [[project-based-learning|專案式學習]] 最適合服務的概念目標。當 [[llm|大型語言模型]] 與 [[generative-ai|生成式 AI]] 被當成鷹架工具使用時，它們會深化運算思維；而它也是學生迷思概念分類法與具 CT 意識的評量所意圖測量的能力。教師透過 [[teacher-education|教師培育]] 與 [[professional-training|專業訓練]] 發展它，而它可遷移到 [[physics-education|物理教育]] 與廣義的 [[stem-education|STEM]] 等領域。

- **運算思維能預測 AI 助理學習。** [[computational-thinking-aica-2026|八年級學生]] 中運算思維高者，在一門 AI 程式設計助理課程中顯著優於低 CT 的同儕，並把助理用於理解而非取回答案。

## 常見誤解

- **「AI 使運算思維變得不再必要。」** [[chat-debugging-human-ai-collaboration-circuits|聊天除錯研究]] 發現，當大學生在 LLM 協助下除錯電路時，**限制因素是他們在基本概念與批判性思考上的不足——而非工具**。CT 正是讓學習者得以評估、而非接受一項輸出的能力，而這也正是讓 AI 協助得以有用的能力。
- **「AI 協助能在資源不足的環境中拉平起跑點。」** 在特定條件下可以。一項**為期 14 週、103 名奈及利亞大一生參與的準實驗**發現，AI 支持的問題導向學習（ChatGPT 與 Teachable Machine）帶來增益，而 AI 作為「更有能力的同儕」，在其他資源缺席之處承載了 CT。但那是關於一項有結構的介入的發現，而不是把 [[conversational-ai|聊天機器人]] 交給學生就會有的性質。
- **「LLM 無法可靠地評量 CT。」** [[llm-computational-thinking-physics-2026|物理 CT 評量研究]] 發現，LLM 在大型課程中於資料實務與計算問題解決實務的成長評分上能**與人類評分者一致**。規模化 CT 評量的障礙一直是評分者的人力，而這項限制正在鬆動——這把設計問題轉移到：工具測量的是 CT，還是順從。
- **「CT 是一種程式設計技能，機器人只是剛好會教它。」** 一項**涵蓋 95 項研究的 [[meta-analysis-systematic-review|系統性回顧]]** 證實機器人能培育 CT、創造力與問題解決，但也指出**情境會調節結果**：[[game-based-learning|遊戲式]] 實施適合非正式情境，而遊戲化在正式情境中則有所不同。CT 是一組遷移並不均勻的實務，因此遷移的主張需要它實際使用的那套任務設計。
