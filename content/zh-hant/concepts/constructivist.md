---
connected_resources: [vibes-diy]
title: 建構主義
created: "2026-12-09T04:35:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/constructivist"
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
foundations: [learning-design]
pedagogy: [active-learning, collaborative-learning, experiential-learning, learning-theories, scaffolding, self-regulated-learning]
technology: [generative-ai]
confidence: high
connected_concepts: [community-of-inquiry, cognitive-psychology, active-learning, learning-by-teaching, scaffolding, self-regulated-learning, collaborative-learning, experiential-learning, project-based-learning, embodied-learning, learning-design, generative-ai, intelligent-tutoring, cognitive-offloading, agency, critical-thinking, ai-literacy, misconceptions, learning-theories, behaviorism, chemistry-education, theory-development-aied, productive-failure]
connected_articles: [lee-learner-question-types-ai-education-2026, mishra-control-vs-agency-history-2025, code-to-learn-genai-artifact-construction-2026, ai-writes-code-student-writes-model-2026, ai-vocational-education-training-review, generative-refusal-ai-tools-for-thought, genai-mindtool-generative-learning, ai-agents-constructive-conflict-design-education-2026, hingle-collaborative-ai-literacy-2025, ai-internal-feedback-evaluative-judgments, icap-cognitive-engagement-llm-agents, conversational-ai-tutors-framework, embodied-inquiry-ai-facilitator-physics-2026, beyond-detection-authentic-assessment-ai-2025, teacher-ai-teaming-five-levels, learning-with-machines-toward-a-theory-of-epistemic-co-agency, ojeda-ramirez-community-based-ai-learning, vargas-ai-catalyst-situated-learning-2026, niari-ai-pedagogical-mediator-collaborative-learning, educational-robotics-pathways-2026, cogevolution-student-cognitive-evolution-agent-2026, synthetic-position-self-authorship-2026, stromberg-generative-ai-learning-penalty-secondary-2026, levin-new-constructionism-papert-peirce-2026, lee-living-generative-considering-constructionist-learning-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **建構主義** —— 一種[[learning-theories|學習理論]]，主張知識是由[[learners|學習者]]透過經驗、[[reflection|反思]]與互動主動建構而成，而不是被動地從教師或系統接收。在[[ai-education|教育中的 AI]] 中，建構主義支撐著一項設計承諾：AI 工具應支持學習者自己的知識建構——[[prompt-engineering|提示]]、提問與[[scaffolding|鷹架]]——而不是替他們完成[[cognitive-offloading|認知工作]]。（[[ai-vocational-education-training-review|Deutscher et al., 2026]]）（[[genai-mindtool-generative-learning|Dabbagh et al. (2026)]]）

## 值得思考的問題

- 你是否曾在課堂上「學會」某件事，後來卻發現自己其實解釋不出來、也用不上？當時缺的是什麼——而這又透露出真正的理解是怎麼形成的？
- 建構主義主張知識是被建構的，而不是被傳遞的。如果真是如此，當 AI 家教直接把正確答案給出來時，會發生什麼事？
- 「名為建構主義、實為[[behaviorism|行為主義]]」這句話，形容的是宣稱支持[[active-learning|主動學習]]、實際上卻在做反覆練習的 AI 工具。你見過這種落差嗎？如果你正在評估一項工具，你會怎麼偵測它？
- Papert 的建造主義主張，我們最有力的學習方式是打造可分享的成品。在 AI 時代，有一套架構把它說成：「AI 寫程式碼，但學生寫模型。」當 AI 接手了機械性的操作，學生實際上在建構什麼？
- 有些 AI 工具採行「生成式拒絕」——扣住答案，改為提出問題。什麼情況下，刻意扣住協助會比直接提供協助更有教學價值？
- 如果知識是被建構的，那麼 AI 素養就不是靠聽關於 AI 的講課學來的，而是靠使用 AI、批判 AI、與 AI 一起動手做學來的。這對「該如何教你或你的學生 AI 素養」意味著什麼？

## 引言

建構主義是一群理論，而不是單一學說，但其核心主張是共通的：學習者不是吸收意義，而是建構意義。在這個觀點下，理解不是所傳遞事實的累積，而是把經驗主動組織成心智模型。這對教育中的 AI 該如何被設計、評估與教學，有直接的意涵——它也有助於說明[[generative-ai|生成式 AI]] 進入課堂的許諾與風險。

**[[mishra-control-vs-agency-history-2025|Mishra 等人]]** 對照了 Papert 的建造主義（Logo、微世界、把除錯當成學習）與 Anderson 的認知家教，把兩者定位為 AIED 歷史中「創造性能動性」與「系統性控制」這兩種相互競爭的願景。

## 核心概念

- **知識是被建構的，而不是被傳遞的。** 學習者透過作用於世界、把新資訊與[[prior-knowledge|先備知識]] 相互調和，並反思結果，來建立理解。一個只負責給出正確答案的 AI 家教，繞過了那個產出持久理解的建構活動。（[[generative-refusal-ai-tools-for-thought|Kang, 2026]]）
- **先備知識形塑新的學習。** 新觀念是透過學習者既有的心智模型被詮釋的，因此教學必須讓學習者已知的東西浮現，並以其為基礎——這項原則直接關係到[[misconceptions|迷思概念]]，也關係到會適性配合學習者的 AI 家教。
- **社會互動支持建構。** 其中一大支派——社會建構主義——主張意義是透過對話、協作與具文化[[situated-learning|情境]] 的活動共同建構的。這把建構主義連結到[[collaborative-learning|協作學習]]，也連結到[[socratic-method|蘇格拉底式教學法]] 那類由 AI 提問、而非下指令的取徑。（[[ai-agents-constructive-conflict-design-education-2026|Han et al., 2026]]）
- **建構在活動中看得見。** 學習者透過生成、解釋與產出，顯露（並鞏固）自己的理解——這正是[[icap-framework|ICAP 架構]] 把「建構式」與「互動式」[[student-engagement|投入]] 排在「主動式」與「被動式」之上的原因。（[[hingle-collaborative-ai-literacy-2025|Hingle et al., 2025]]）（[[icap-cognitive-engagement-llm-agents|Do et al., 2026]]）
這套理論有一個界線：建構主義預設了以人為中心的知識論能動性，因而不足以說明一個會模擬推理、並共同建構意義的 AI；被提出的補充是「知識論共能動性」，讓學習者把 AI 的產出視為可爭議的，並對「什麼算作知識」保有知識論主權（[[learning-with-machines-toward-a-theory-of-epistemic-co-agency|Samuel (2026)]]）。

## 建造主義

**建造主義** 是建構主義中與 Seymour Papert 相關的分支，它加上一項特定主張：當學習者建構*外在、可分享的成品*——他們自己設計、打造與除錯的實體或數位物件——學習的力量最大。Piaget 式的建構主義關注知識的內在心智建構，建造主義則主張，這種建構最好透過做出具體可觸之物來支持，並藉此使它可見（Harel & Papert, 1991）。在[[history-of-aied|AIED 的歷史]] 中，建造主義代表這個領域「控制 vs. 能動性」核心張力的「能動性」一極，與 Anderson 結構化的認知家教相對。

- **Logo 與微世界。** Papert 與人共同開發了 Logo（1967），以及它標誌性的「海龜」——一個程式設計微世界，兒童在其中透過指揮與除錯一個可見的代理，探索幾何與其他強而有力的觀念。除錯被重新界定為學習中自然且有價值的一部分，而不是失敗。（[[mishra-control-vs-agency-history-2025|Mishra et al., 2025]]）
- **建構優先於教學。** 建造主義批判「教學主義」——認為[[teacher-role|教學]] 是知識的有效傳遞——並改把學習者定位為透過專題與實驗建構理解的[[agentic-ai|自主代理]]（Papert, 1980, *Mindstorms*）。
- **通往現代[[edtech-platform|教育科技]] 的譜系。** Logo 對創造性、動手建構的重視，支撐了[[game-based-learning|遊戲式學習]]、[[project-based-learning|專題式學習]]、[[educational-robotics|機器人]]（LEGO Mindstorms、[[cs-education|Scratch]]、可程式化積木），以及更廣泛的自造者運動。
- **建造主義在 AI 中的遺產。** 建造主義意味著 AI 工具應作為**用來建構的材料**——由學習者主導的思考工具與創造性共同建構者——而不是提供答案的教師。這正是生成式 AI 的[[genai-mindtool-generative-learning|心智工具]] 框架的直接源頭，也是那些在學習過程中保住[[agency|學習者能動性]] 的設計承諾的直接源頭。（[[educational-robotics-pathways-2026|McLaughlin et al., 2026]]）

- **生成式 AI 時代的建造主義：學的是寫模型，不是寫程式碼。** 會產生程式碼的 AI 問世，反而讓建造主義作為一種設計回應被*重新活化*，而不是被削弱。Gousopoulos 的**以生成式 AI 從程式碼走向學習（Code-to-Learn with Generative AI, CtL-GenAI）** 框架，為以 AI 打造軟體的[[secondary-education|高中階段]]學生，整合了建造主義、[[cognitive-load-theory|認知負荷理論]]、[[self-regulated-learning|自我調節學習]]、[[icap-framework|ICAP]] 投入模型、[[productive-failure|有生產力的失敗]] 與[[sociocultural-learning|社會文化]] 鷹架。它的組織性命題——**「AI 寫程式碼，但學生寫模型」**——重新界定了建構的標的：當生成式 AI 承擔了寫程式碼的語法工作，學習者的建構就轉向打造並除錯程式碼所表達的*概念模型*。CtL-GenAI 把模型作者身分界定為一個具有四個面向與有序層級、並帶有可觀察指標的構念。它形式化一套部分計分、可否證的測量模型，以檢驗這樣的學習是否真的發生。（[[code-to-learn-genai-artifact-construction-2026|Gousopoulos, 2026]]）（[[ai-writes-code-student-writes-model-2026|Gousopoulos, 2026]]）這是建造主義經典的「做出可分享之物並加以除錯」的更新版：學生做出並反思的成品，是一個被化為可見的心智模型，而不只是原始碼。它把這套理論扣上一套明確的測量方案，使這項主張得以在實證上被檢驗。

因此，建造主義既是學習理論，也是一種批判：它堅持教育的目的不是複製既有的知識結構，而是讓學習者有能力建構並轉化它們——這個立場對於「教育中的 AI 是強化還是挑戰既有的階層」有明確的意涵。

## 建構主義與教育中的 AI

### 支持建構主義學習的 AI

設計良好的 AI 能讓建構規模化。[[intelligent-tutoring|智慧型家教]] 與 [[intelligent-tutoring|AI 家教]] 系統可以提出問題、引導[[help-seeking|求助]]，而不是直接把答案送出去；[[simulation|模擬]] 與[[game-based-learning|遊戲式學習]] 環境讓學習者建立並檢驗心智模型；由 AI 支援的[[project-based-learning|專題式學習]] 與[[experiential-learning|經驗學習]] 活動，則給學習者真實的建構任務。核心的設計模式是**[[scaffolding|鷹架]]**——隨能力成長而淡出的校準式支持——而不是代為完成。（[[conversational-ai-tutors-framework|Kirk Vanacore et al., 2026]]）（[[embodied-inquiry-ai-facilitator-physics-2026|Tufino et al., 2026]]）

把*學習者提出的問題* 加以分類，是看見建構正在發生、並據以行動的一種方式。[[lee-learner-question-types-ai-education-2026|Lee、Atif 與 Kang（2026）]] 把 11 位資訊科技學生在 12 門課程中提出的 434 個真實學習者問題，歸入三種建構主義教學角色——知識傳遞者、促進者與共同學習者——並訓練四個 transformer 模型來辨識。DeBERTa 辨識事實性、知識傳遞者問題的精確率為 96.67%，但辨識促進者問題只有 78.79%，而每個模型最常混淆的，都是這兩個較高階的角色：偵測對話式、探究式的提問，遠比偵測資訊尋求來得困難。由於這套分類把問題當成知識論投入的診斷證據，而不只是輸入，它支持一項鮮明的建構主義設計動作——當學習者反覆只問事實性問題時，系統可以引導出反思性、探究性的提問，以發展[[metacognition|後設認知]] 與批判性探究，而不是順著學習者問題所暗示的深度去回答。

### 風險：「名為建構主義，實為行為主義」

實證研究一再發現，宣稱的建構主義目標與實際的 AI 實作之間存在落差。例如一項關於技職教育中 AI 的[[meta-analysis-systematic-review|系統性回顧]] 發現，建構主義理論在技職論述中被高舉，**實務上卻由行為主義的反覆練習設計主導**，並警告一種教育上的「圖靈陷阱」——用 AI 複製人類教學，而不是擴增它。（[[ai-vocational-education-training-review|Deutscher et al., 2026]]）

這個模式在整個領域中普遍存在：

- 當生成式 AI 替學生完成寫作、推理或程式碼，學習者就失去了那份任務原本要建立的建構性思考歷程——這正是[[cognitive-offloading|認知卸載]] 與[[cognitive-offloading|過度依賴]] 的核心關切。（[[generative-refusal-ai-tools-for-thought|Kang, 2026]]）
- 這種損失如今可以被測量，而且它跟著工作走，而不是跟著工具走。在 26,811 名中國中學生中，生成式 AI 使作業分數提高 18%、完成時間縮短 30%，但[[summative-assessment|閉卷考試]] 分數在六個月內下降了 20%。這項下滑集中在約 81% 的使用者身上——也就是完成時間顯示作業被外包的那群——而把作業時間維持得與非使用者相當的使用者，學習效率並未變差（[[stromberg-generative-ai-learning-penalty-secondary-2026|Strömberg、Lei 與 Wu（2026）*]]）。預測學習的變項不是 AI 使用，而是學習者是否仍然親自完成那份建構。
- 強調適性回饋與效率的 AI 實作，往往無法滿足建構主義所隱含的學習者能動性、批判性反思與自主決策目標。（[[ai-vocational-education-training-review|Deutscher et al., 2026]]）

### 命名的陷阱：生成式 AI 的產出不是生成式學習

這個領域反覆出現的一種混淆，繞著一個名稱碰撞打轉。**生成式 AI** 指的是一類*技術*——會生成文字、圖像或程式碼的模型。**生成式學習**（Wittrock 的生成式學習理論）指的則是一種*學習者活動*——學習者透過摘要、繪圖、畫心智圖、自我測驗與自我解釋等策略，在新資訊與先備知識之間建立連結，主動製造意義。兩者不是同一件事，把它們混為一談會帶來實質的[[pedagogy|教學]] 後果：由 AI *替*學生產出摘要或心智圖，正好與學生*親自執行*生成式學習動作相反。[[genai-mindtool-generative-learning|Dabbagh 與 Fake（2026）]] 直接建立在這個區分之上，主張生成式 AI 心智工具唯有在*學習者*主導建構活動時，才支持生成式學習——在 AI 協助下生成心智圖是生成式學習；讓 AI 整份生成心智圖則不是，無論產出多流暢、多正確。

決定性的問題是**由誰執行意義製造**：
- 學生是建構出一段解釋，還是只是收到一段解釋？
- 是 AI 促使學習者連結觀念，還是替他們把連結供上？
- 成品（摘要、心智圖、程式碼、模型）是學習者建構的*產物*，還是它的替代品？

這與[[icap-framework|ICAP]] 的階層相呼應——建構式與互動式投入高於主動式與被動式——但把它說得更銳利：一項工具可以產出看起來明顯「像建構式」的成品，而學習者其實處在*被動*或*主動*模式。因此，要評估一項生成式 AI 工具是否支持生成式學習，得檢查建構性的心力實際上發生在哪裡，而不是檢查有沒有生成式產出。這是同一個「名為建構主義、實為行為主義」的陷阱，套用在生成這個特定案例上：[[ai-writes-code-student-writes-model-2026|模型作者身分]]（AI 寫程式碼，學生寫模型）是一種具體的解法——即使 AI 提供了表面成品，學習者仍建構了*概念模型*。

### 立基於建構主義的設計回應

- **生成式拒絕** —— 策略性地扣住生成的文字、改以提出問題的 AI 工具，把[[desirable-difficulties|認知摩擦]] 還給使用者，讓表述本身的勞務建立理解。（[[generative-refusal-ai-tools-for-thought|Kang, 2026]]）
- **思考工具優先於答案機器** —— 把生成式 AI 當成由學習者主導的[[genai-mindtool-generative-learning|Dabbagh et al. (2026) 心智工具]]，而不是讓工具取代學習者。（[[genai-mindtool-generative-learning|Dabbagh et al. (2026)]]）
- **建設性衝突** —— 挑戰學習者設計或推理的對抗式 AI 代理，促使其重新考慮、並更深地建構替代方案，承襲蘇格拉底式教學的傳統。（[[ai-agents-constructive-conflict-design-education-2026|Han et al., 2026]]）

- **模擬的反對不是反對。** 一個能隨叫隨到發聲、卻從不真正抵抗的對立立場，只演練了對話的編排，卻扣住了讓對話有力的東西：它沒有具身、沒有利害、不承擔後果，因此與人類他者不同，它提供不了修復的途徑（[[synthetic-position-self-authorship-2026|Du et al. (2026)]]）。
- **透過比較產生的內在回饋** —— 讓學習者把自己的作品與 AI 生成的[[rubrics|範例]] 相比，使比較這個動作本身產生學習。（[[ai-internal-feedback-evaluative-judgments|Chen et al., 2026]]）
- **能辨識問題類型的提示** —— 把學習者的問題分類到建構主義角色，使系統能刻意把學生從資訊尋求推向探究式、對話式的提問，而不是照映問題所暗示的認知深度。由於促進者與共同學習者的意圖對自動分類器而言仍難以區分，這項設計會在分類結果驅動[[feedback|回饋]] 或[[scaffolding|鷹架]] 之前，保留人工驗證。（[[lee-learner-question-types-ai-education-2026|Lee et al., 2026]]）
- **以社群作為評價標準** —— 學習者用 AI 作為設計資源，為自己的社群設計真實的東西，同時以社群知識與社群實務者作為評斷成果的標準，並在批判性投入需要時，保留設限、拒絕或策略性不使用的空間。（[[ojeda-ramirez-community-based-ai-learning|Ojeda-Ramirez、Gyles 與 Peppler（2026）]]）

## 建構主義與「關於 AI 的教育」

建構主義也形塑 AI 素養本身該怎麼教。如果知識是被建構的，那麼 AI 素養就不是靠講述模型而習得，而是靠主動使用 AI、批判 AI、與 AI 一起動手建構——生成成品、詰問產出，並反思整個互動。（[[hingle-collaborative-ai-literacy-2025|Hingle et al., 2025]]）這把[[ai-literacy|AI 素養]] 定位為一種主動、參與式的能力，而不是一套被動的知識。它把建構主義連結到[[critical-thinking|批判性思考]]，以及學習者與 AI 相遇時的[[agency|能動性]]。

## 實務意涵

1. **保住建構活動。** AI 應該鷹架學習者自己的思考——提示、提問、支持——而不是代替它。設計者應自問：這項工具增加了學習者的建構心力，還是取代了它。（[[generative-refusal-ai-tools-for-thought|Kang, 2026]]）
2. **用[[icap-framework|ICAP]] 的透鏡。** ICAP 把投入分為建構式、互動式、主動式與被動式——用它來評估 AI 互動是否真的引出建構式與互動式模式，而不是被動消費。在學習目標需要時，設計者應偏好較深（建構式與互動式）的模式。（[[hingle-collaborative-ai-literacy-2025|Hingle et al., 2025]]）
3. **讓理論與實作對齊。** 研究者應超越「AI 有沒有用」，追問它*如何*體現一套學習理論，並檢查是否存在「名為建構主義、實為行為主義」的落差。（[[ai-vocational-education-training-review|Deutscher et al., 2026]]）
4. **研究學習者能動性與[[transfer-of-learning|遷移]]。** 建構主義的承諾意味著，評估不該只看眼前的測驗增益，還要看學習者能否遷移並獨立運用他們所建構的理解。（[[research-methods-aied|研究方法]]）

## 常見誤解

- **「從提出的問題就能看出是不是建構主義教學。」** 一個 DeBERTa 分類器**辨識事實性知識傳遞者問題的精確率達 96.67%，但促進者問題只有 78.79%**，而且**每個模型都混淆了這兩個較高階的角色**。最重要的那個構念，正是自動偵測處理得最差的那一個。
- **「從一堂課的表面特徵就能看出它的教學法。」** 分類器的失敗不是實作細節。促進者與建構主義角色之所以是難例，正因為它們是由教師如何處理學習者的思考來界定，而這層關係無法只從問題文本還原。
- **「建構主義意味著教師不講解。」** 這套理論把學習定位於學習者從經驗中的建構，而這與直接教學相容。把它當成禁止講述，就同時誤讀了理論，也誤讀了關於[[worked-examples|範例解題]] 的證據。
