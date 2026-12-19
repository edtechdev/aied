---
title: 教育中 AI 的理論發展
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/theory-development-aied"
source_updated: "2026-12-15T17:05:00-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: concept
foundations: [ai-education, limitations-in-aied-research]
pedagogy: [learning-theories]
research_method: [literature review]
page_kind: [framework]
confidence: medium
methods: [research-methods-aied]
connected_concepts: [learning-theories, philosophy-of-ai-in-education, limitations-in-aied-research, research-methods-aied, generative-ai, constructivist, metacognition, cognitive-offloading, learning-gains, ai-education, ai-ed-evaluation, community-of-inquiry, cognitive-surrender, critiques-of-ai-in-education]
connected_articles: [ranieri-biagini-ai-higher-education-taxonomy-review-2026, yan-agentivism-learning-theory-ai-2026, deceptive-overgeneralization-adaptive-learning-2026, reclaiming-epistemic-agency-co-agency-2026, generativism-learning-theory, learning-with-machines-toward-a-theory-of-epistemic-co-agency, du-yuan-epistemic-dependence-2026, absent-cognitive-baseline-2026, cognitive-commons-ai-expertise-regeneration, genai-performance-vs-learning, constructing-epistemic-ai-literacy-student-ai-co-programming, credential-cognitive-stewardship-ai-assessment, ai-cognitive-partner-co-regulation-learning, epistemic-proactivity-math, strydom-human-gai-paradigms-2026, critical-thinking-paradox-genai-learning-2026, dollinger-equitable-assessment-ai-2026, shaw-nave-cognitive-surrender-2026, reconceptualizing-community-inquiry-generative-ai, farazouli-navigating-uncertainty-teachers-genai-2026, rismanchian-ai-education-four-decades-aixed-2026, daoism-ai-education-philosophy-2026, edubehaviors-auditable-coding-educational-dialogues-2026, metacognitive-ownership-human-ai-regulation-2026, synthetic-position-self-authorship-2026, capability-decision-model-teacher-readiness-2026, ai-connectedness-adolescent-mental-health-2026, page-cognitive-partnership-cycle-human-ai-2026, friction-paradox-generative-ai-education-abroad-2026, webb-pck-genai-2026]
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

> **[[ai-education|教育中的 AI]] 裡的理論發展**——為解釋[[learners|學習者]]、教師與 AI 系統如何互動而創造、推進並批判性檢視理論與概念架構的學術工作。隨著生成式 AI 重塑教育，這個領域一方面提出*新的*與 AI 一同學習的理論，一方面也重構既有的[[learning-theories|學習理論]]——而理論使用上已被記錄下來的弱點，仍是 AIEd 研究一個橫跨性的限制。

## 值得思考的問題

- 我們常說「把某個理論應用到」教育中的 AI，但問題在於這個領域是否真的在發明新理論。在你繼續讀下去之前：當一個熟悉的架構（例如[[behaviorism|行為主義]]或建構主義）被拉長來涵蓋生成式 AI，它可能說對了什麼，又可能悄悄扭曲了什麼？
- 想想某次你使用 AI 而覺得理解增長了——或者相反。用工具學習與和機器共構知識之間有何差別？你會在哪裡劃下那條線，而說機器是共同行動者究竟有沒有道理？
- 許多 AI 教育研究被批評為理論使用薄弱、甚至完全不用理論。如果你讀到一項顯示某個 AI 工具「有效」的研究，它必須告訴你什麼關於為何與如何有效的說明，你才會認為這項發現具有理論意義，而不只是一個效果量？
- 有一套被提出的理論主張，AI 原生的學生會高估自己的學習，因為 AI 膨脹了他們的表現。你是否注意到自己或他人在大量使用 AI 之後，覺得自己比在沒有 AI 時實際能展現的更為勝任？什麼會是最強的證據，說明這是真實的現象，而不只是某項研究的假象？
- 理論（解釋學習的機制）不同於哲學（追問學習與心智根本上是什麼）。在你自己的思考中，哪裡會讓你在兩者之間移動——例如不只追問某個架構是否妥善解釋了學習，也追問它是否捕捉到學習真正是什麼？
- 新理論正在出現——生成主義、知識共能動性、認知共有財。作為讀者，什麼會說服你其中一個是真正的進展，而不只是為舊觀念換上的時髦標籤？請為「好的 AI 學習新理論該能解釋什麼」設定你自己的檢驗標準。

## 引言

AIEd 中的理論發展位於兩個地帶的交界：一是這個領域所援用的應用性[[learning-theories|學習理論]]，二是 AI 時代正在生產的新構念。[[learning-theories|學習理論]]盤點的是應用於 AI 的既有理論（行為主義、建構主義、認知負荷、自我決定理論等），而本概念追蹤的是*理論化本身的過程與產物*：哪些新的[[theories-and-frameworks|理論與架構]]正在誕生、既有理論如何被推進，以及 AIEd 研究是否善於理論化這個方法論問題。
- **一個明確界定自身比較條件的架構。** Nakamura（2026）把認知勞動的劃分當作解釋單位，將各種操作置於從周邊到構成性的漸進連續體上，指出界定增強與侵蝕的比較條件，並推導出七項附帶條件的可檢驗命題（[[nakamura-augmentation-erosion-cognitive-offloading-stem-2026|Nakamura，2026]]）。由於這些命題預測的是不同配置之間的差異，只報告平均效果的研究無法證實或否證它們。

## 與 AI 一同學習的新理論

一群逐漸增多的文章明確地為 AI 時代創造新理論，而非套用既有框架：

- **生成主義。** [[generativism-learning-theory|生成主義]]被提出作為一套新的學習理論，主張行為主義、認知主義、[[constructivist|建構主義]]與連結主義各自建立在一個生成式 AI 所打破的假定上。可觀察的產出證明學習（行為主義）、認知操作發生在學習者內部（認知主義）、意義是被建構而非被供應的（建構主義），以及困難之處在於導航到既有知識而非生成知識（連結主義）。它提出四個構念——知識論夥伴關係、分散式能動性、生成式素養與調適性後設認知——並為每一項推導出一個評量指標，直接力圖為 AI 中介的學習命名一個獨特的理論典範。它沒有做的，是陳述可能失敗的命題：它是一篇綜合既有證據的立場論文，因此不同於下文的能動主義，它提供的是一套詞彙與一份測量議程，而不是一個可否證的理論。

- **AI 連結感。** [[ai-connectedness-adolescent-mental-health-2026|Fu 與 Zhao（2026）]]透過關懷倫理與新生態理論，為 AI 時代重建連結感，把「人工智慧連結感」界定為一種心理上真實、卻在倫理上不對稱的連結，包含三個面向與六項可否證的命題，尚待量表發展。

合成立場則加入一個確實陳述命題的競爭提案：它命名了*合成式提升*與*作者性懸置*——一個聲音濃密卻無作者的自我——並預測一種交叉交互作用，其中某段人生決策敘事的作者性評分與連貫性評分會朝相反方向移動（[[synthetic-position-self-authorship-2026|Du 等人（2026）]]）。
- **能動主義。** [[yan-agentivism-learning-theory-ai-2026|Yan 與 Gašević（2026）]]提出能動主義，作為[[human-ai-collaboration|人機互動]]的中程學習理論，把學習界定為人類能力的持久成長，而非與 AI 成功完成任務，並指明四項機制：讓渡能動性、知識論監控與查證、重建式內化，以及降低支持下的移轉。使它有別於當前其他提案的是可否證性：它陳述六項命題，包括當 AI 保留學習者對問題界定、標準設定與證成的責任時，學習會強於 AI 直接提供答案的情況。它同時主張，要求查證應能改善延後表現，而未經重建的反覆低摩擦讓渡，則應削弱學習者對自身能力的校準。

教師端的理論化如今也做出同樣的可檢驗性承諾：能力—決策模型把 [[tpack|AI-TPACK]] 能力置於態度與[[theory-of-planned-behavior|知覺行為控制]]的上游，並指明四項否證條件——中介失效、區辨崩解、調節虛無與情境冗餘——儘管該模型仍未經檢驗（[[capability-decision-model-teacher-readiness-2026|Mnguni（2026）]]）。

- **知識共能動性。** [[learning-with-machines-toward-a-theory-of-epistemic-co-agency|與機器一同學習]]建構「邁向知識共能動性的理論」，一個以理論為基礎的模型，說明學習者與生成式 AI 系統如何共同生產知識與理解。
- **認知夥伴循環。** [[page-cognitive-partnership-cycle-human-ai-2026|Page（2026）]]提出認知夥伴循環，一個六階段的遞迴模型——人類提問、AI 擴展、人類反思、整合、修訂與新問題——把學習定位於學習者認知位置的改變，而非提示詞的精緻程度，並指出同一遞迴可能替代或扭曲思考的四種失敗模式。
- **缺席的認知基線（ACB）。** [[absent-cognitive-baseline-2026|缺席的認知基線]]理論化 AI 原生學生在學業[[self-assessment|自我評估]]上的結構性缺口——一個三面向架構，解釋為何當 AI 膨脹表現時，學生會高估自己的學習。
- **認知共有財。** [[cognitive-commons-ai-expertise-regeneration|認知共有財與專業再生]]援引公共池塘資源理論與[[distributed-cognition|分散式認知]]，解釋為何理性的 AI 採用決定，可能耗盡各專業賴以更新的共享專業知識池。
- **表現與學習之分。** [[genai-performance-vs-learning|表現與學習]]理論化 AI 膨脹的任務表現與持久學習之間的鮮明分歧，這個區別在[[learning-gains|學習增益]]證據中反覆出現。
- **知識論[[ai-literacy|AI 素養]]（EAIL）。** [[constructing-epistemic-ai-literacy-student-ai-co-programming|知識論 AI 素養]]把 AI 素養重新界定為一種以過程為導向的知識論能力，核心在於學生與生成式 AI 共同程式設計時，知識如何被建構與證成。

- **三系統理論。** [[shaw-nave-cognitive-surrender-2026|Shaw 與 Nave（2026）]]以**系統 3** 擴充雙歷程理論——由 AI 進行的外部、自動化、資料驅動的推理，可以補充、取代或壓制系統 1 與系統 2——並把**[[cognitive-surrender|認知投降]]**，即不加批判地採納 AI 產出，命名為其典型失敗。
- **認知守護。** [[credential-cognitive-stewardship-ai-assessment|學歷憑證與認知守護]]理論化在 AI 滲透的評量情境中，保護知識與學習的[[governance|機構]]責任。
- **共同[[regulation|調節]]與知識論主動性。** [[ai-cognitive-partner-co-regulation-learning|AI 作為共同調節中的認知夥伴]]把[[executive-function|執行功能]]、[[metacognition|後設認知]]、分散式認知與[[sociocultural-learning|社會文化]]發展整合為一個發展模型；[[epistemic-proactivity-math|知識論主動性]]則理論化學生在[[math-education|數學]]中對 AI 的能動立場。
- **人—生成式 AI [[student-engagement|投入]]典範。** [[strydom-human-gai-paradigms-2026|Strydom（2026）]]回應這個領域的「理論赤字」，把七種實際施行的人—生成式 AI 投入典範（防衛式、可能性導向、增強式、開拓式、共生式、價值導向、[[equity-in-ai-education|公平]]）扎根於 Schommer 的個人知識論信念多面向模型——這是一套知識論的、而非以工具為焦點的理論，說明個人如何以不同方式相對於 AI 為自己定位。
- **生態共能動性架構。** [[reclaiming-epistemic-agency-co-agency-2026|Poudyal（2026）]]主張[[generative-ai|生成式 AI]]把知識論權威從教師重新分配到學生、再到機器。它提出一個架構，以三個相互依存的面向界定共能動性——關係性、調節性（對應於[[self-regulated-learning|SRL 循環]]）與[[pedagogy|教學]]性（教師採納連續體）——全數受人類知識論問責這一不可協商的條件所約束（可爭議性、來源溯跡，以及道德與智識功勞的不可讓渡）。它把[[agency|能動性]]定位為*知識論的*設計問題，而非[[usability-research|可用性]]顧慮，為機構治理生成式 AI 整合提供了比「平衡」更精確的語言。
- **關係性知識論能動性與知識論依賴。** [[du-yuan-epistemic-dependence-2026|Du 與 Yuan（2026）]]提出一套批判—整合式論述，說明 AI 中介的依賴何時保留、何時取代判斷。他們以六項診斷標準（可爭議性、可回復性、移轉、可溯跡性、分散式責任、知識論多元性）操作化有生產力的依賴與有害依賴之間的界線，並追蹤四條社會技術路徑（流暢的權威、無摩擦的讓渡、不透明的合成、制度化的依賴）。其規範性提案**關係性知識論能動性**，延伸關係性自主與知識共能動性的路線，同時保留一項明確的不對稱——AI 可以形塑推理，卻不承擔對等責任，也不具正當權威——並在機構層次整合責任與知識論正義。作為一套與 AI 一同學習的理論，它把這個領域的問題從「AI 有幫助還是有害」移向「哪些知識論行動被保留、被轉化或被取代」，並使*依賴的設計*，而非單純的使用，成為教學與機構介入的對象。

模型的產出升格為集體知識的地位，卻缺少該地位所需的社群認可——Webb 等人（2026）稱之為偽 cPCK，而這正是這個領域需要一個新的理論構念、而非更好的介面的原因（[[webb-pck-genai-2026|Webb 等人（2026）]]）。

## 推進既有理論

其他工作則是把既有理論延伸進 AI 情境，而非創立新典範：[[critical-thinking-paradox-genai-learning-2026|批判性思考悖論]]的研究把[[cognitive-load-theory|認知負荷理論]]與減負教學整合為一個三層架構；[[dollinger-equitable-assessment-ai-2026|公平評量]]在生成式 AI 的衝擊下重新理論化[[assessment|評量]]。[[reconceptualizing-community-inquiry-generative-ai|Ba、Gašević、Lim 與 Anderson（2026）]]重新概念化[[community-of-inquiry|探究社群]]架構本身：他們不把生成式 AI 框定為工具、對話夥伴或思辨性的「第四種臨在」，而是把它重新定位為一種*知識論條件*，重新配置認知、社會與[[teacher-role|教學]]臨在如何被施展、被證明與被治理。他們把 CoI 的各種臨在重述為人—生成式 AI 組裝體的社會技術成就，並提出一個以配置為基礎的啟發式，其中生成式 AI 的涉入與探究品質透過人類問責而有條件地相關。其中許多是概念架構工作（[[drummond-genai-business-schools-framework-2026|商學院架構]]、[[valid-student-simulation-llm-2026|有效模擬]]），把理論操作化以至於實務可用。

[[metacognitive-ownership-human-ai-regulation-2026|Lin 與 Chang（2026）]]延伸[[self-regulated-learning|自我調節學習]]與人—AI 調節，指出學習者所治理的是什麼——標準、[[evaluative-judgment|評判]]與控制授權——而不只是 AI 做了什麼。

[[corbin-recognition-feedback-2026|Corbin、Tai 與 Flenady（2026）]]把 Honneth 與 Brandom 的承認理論引入[[feedback|回饋]]理論，主張使一則評語成為行動理由的，是相互賦予地位，而非資訊品質。

摩擦悖論提供了另一個延伸既有理論的例子：[[friction-paradox-generative-ai-education-abroad-2026|Gupta（2026）]]把 Bjork 與 Bjork 的[[desirable-difficulties|合意困難]]與 Kapur 的[[productive-failure|有生產力的失敗]]應用於海外教育中的關係性相遇，主張關鍵在於學生[[transfer-of-learning|移轉]]給生成式助理多少詮釋能動性，而不在於使用得多頻繁。該架構是概念性的，並以競爭假設的形式陳述五項命題。

[[ranieri-biagini-ai-higher-education-taxonomy-review-2026|Ranieri 與 Biagini（2026）]]推進 Zawacki-Richter 等人（2019）對該領域的功能類型學：在 154 篇應用功能可分類的出版品中，有 90 篇（58.4%）逸出其四個類別，而他們的架構把功能與讓渡控制、知識論位置及內嵌教學法交叉起來。

[[deceptive-overgeneralization-adaptive-learning-2026|An、McLaren 與 Stamper（2026）]]推進 ACT-R 與知識—學習—教學架構，理論化*欺騙性過度類化*——一種知識編譯產生過度類化的產生式、使行動正確卻遺漏關鍵應用限制的失敗模式——並在自適應 ITS 與一份 [[k-12]] 小數學習資料集上，以實證方式驗證一套偵測／補救程序。

**後現象學與技術中介。** [[farazouli-navigating-uncertainty-teachers-genai-2026|Farazouli 等人（2026）]]把技術中介的既有後現象學架構（Ihde 1990；Verbeek 2006, 2011；Rosenberger & Verbeek 2015）推進到教育中 AI 的情境。他們並未提出新理論，而是應用它把生成式 AI [[conversational-ai|聊天機器人]]重新概念化為*多穩定的技術人工物*，其「腳本」（快速回應、聽起來自然且足以取得及格成績的文本）中介了教師的知覺並重新配置其實務。這動搖了教師的信心、重塑能力的意義，並把教師從可接受使用的工具性問題，推向重新評估自己的角色與教學的意義。這是一項理論*推進*的貢獻：它展示一套關於人—技術關係的哲學論述，如何解釋教師在生成式 AI 進入既有教育實務時所經歷的情緒與專業斷裂。

另一項架構貢獻是 [[rismanchian-ai-education-four-decades-aixed-2026|Rismanchian 與 Doroudi 的 AI×Ed 類型學]]，它沿著兩個軸線——AI 的角色（應用工具 vs. 對人類智慧的類比）與終端使用者（研究者到學習者）——延伸 Kahn（1977）最初的「三種互動」，以定位任何 AIED 計畫。除了為這個領域分類，它還主張復興「AI 作為人類智慧類比」這條理論與研究路線，運用學習的計算與代理者模型（例如他們自己對[[icap-framework|ICAP 架構]]的計算模型）來橋接當代[[learning-theories|學習理論]]與計算建模。這個領域在轉向應用性、資料驅動工作時，大體上放棄了那個方法論方向。

**比較哲學作為通往理論多元主義的途徑。** Xie（2026）示範了理論發展的另一條路徑。這篇論文不從單一傳統內部理論化教育中的 AI，而是安排一場比較對話，讓每個傳統「使另一個傳統所遮蔽的東西顯現」，並明確拒絕把它們綜合成單一架構——這種做法把理論多元主義當作一種方法論立場，而非未解決的分歧。他主張非西方傳統能做的，不只是使論辯多樣化；它們能重塑 AIED 理論的概念基礎，把道家的「道性」、自我修養（修道）與「真人」重建為重新思考[[agency|能動性]]、教育的知識論目的，以及 AI 中介條件下[[ethics|倫理]]行動的資源。他也明白陳述其限制：這項貢獻為單一作者、非實證研究，並警告這類轉譯需要情境化，以避免浪漫化與東方主義。（[[daoism-ai-education-philosophy-2026|Xie，2026]]）

## AIEd 的理論使用問題

這個領域的理論化並不均衡。[[limitations-in-aied-research|AIEd 研究中的限制]]記錄了 AIEd 研究經常薄弱或不加批判地使用理論——這是與可重現性及測量缺口並列的反覆出現的方法論弱點。各篇回顧發現許多 AIED 論文只是表面地應用理論，或完全不用理論（例如[[llm-critical-thinking-teamwork-review|文獻回顧]]指出少有研究把介入扎根於學習理論）。這使得理論的*發展*——以及理論的*使用*——不只是學術產出，更是品質問題，並連結到[[research-methods-aied|研究方法]]與[[ai-ed-evaluation|AI 教育評估]]。

架構發展在可否證之前還有一個階段：那些會實際應用某套類型學的人，是否以同樣方式解讀其類別。某紐西蘭職業與[[higher-ed|高等教育]]機構的三位學術人員，對 AI—教師教學任務光譜的八個分類進行評分，得到 Fleiss' kappa 0.73，被解讀為相當高的一致性，並作為一套迭代式[[ai-ed-evaluation|架構評鑑]]議程的第一步提出。這項檢核有其上限——小組認可程序性的層級，卻拒絕評判共享的應用與評鑑層級，並在創造性與啟發性工作上出現分歧——因此對三位讀者的可讀性得以確立，而架構核心的分配問題仍未被檢驗（[[koh-ai-teacher-teaching-tasks-spectrum-practitioner-review-2025|Koh 等人（2025）]]）。

## 與教育中 AI 哲學的關係

理論發展與[[philosophy-of-ai-in-education|教育中 AI 的哲學]]是互補但不同的基礎工作路線。**理論發展**生產並實證檢驗與 AI 一同學習的*機制*——諸如生成主義、知識共能動性與缺席的認知基線等被命名的理論與架構，用以解釋並預測學習者與 AI 如何互動。**哲學**則追問這些機制所依賴的*預設*：什麼算作知識、誰算作知識者，以及學習者根本上是什麼。像[[learning-with-machines-toward-a-theory-of-epistemic-co-agency|知識共能動性]]這樣的理論提出一套機制，同時默默採納了關於分散式認知與[[agency|能動性]]的哲學承諾；哲學則使這些承諾顯明且可爭議。理論發展追問某個架構是否妥善解釋了學習，哲學則追問它是否捕捉到學習與心智真正是什麼——兩條路線在這個領域最基礎的文章中交會，那些文章往往同時做到兩者。
這個領域的批判者對這些理論所開啟或關閉之方向有何說法，是另一個問題，集結於[[critiques-of-ai-in-education|對教育中 AI 的批判]]。
## 對實務的啟示

**給講師與教學設計者**

- 當一項研究報告平均效果時，不要把它當成關於*你*的配置的指引。理論層級的宣稱談的是不同配置之間的差異，而一個平均值無法告訴你你正在運行哪一種。
- 對你採用的任何架構提出一個問題：它是否預測了某件在你自己的情境中可能被證明為假的事？如果做不到，它就不會幫你決定任何事。
- 預期既有類別會遺漏你的情況；超過一半可分類的出版品並不符合標準的四分法。

**給開發者**

- 報告配置，而非單一的標題式效果。如果你的設計體現了某種特定的讓渡控制與知識論立場組合，就明說出來——那才是理論所談的單位，也是另一個團隊重現時所需的單位。
- 不要憑平均結果的力道來行銷關於機制的宣稱；機制所需的證據類型是對比，而不是平均數。

**給研究者**

- 如果你想要理論貢獻，就為配置對比而設計。把平均效果的試驗當成理論發展發表，是這個領域最常見也最無用的產出。
- 為你引進的任何架構附加明確且可否證的命題，並報告哪些配置差異本來會否證它們。

## 常見誤解

**「發現工具有效就是理論貢獻。」** 並不是，原因在於結構。當一個架構的命題預測的是*配置之間的差異*時，只報告平均效果的研究**無法證實或否證它們**——其設計看不到理論所談的那個區別。一項顯示平均增益的試驗告訴你某件事發生了，卻沒告訴你是哪個機制造成的，因此理論受到的支持程度與之前完全相同。

**「把既有理論應用到 AI 就是理論發展。」** 理論使用問題說明了並非如此：應用不是推進，而這個領域反覆出現的模式，是把借來的構念當作詞彙，而非當作可檢驗的預測。這個區別之所以重要，是因為一個無法產生可否證差異的借用框架只是裝飾，而不是理論。

**「關於 AI 教學功能的既有類型學，已經涵蓋了這些系統所做的事。」** 它們並未涵蓋其中大部分。在 154 篇應用功能可分類的出版品中，有 **90 篇（58.4%）逸出**了先前架構的四個類別，這正是較新的工作要把功能與讓渡控制、知識論位置及內嵌教學法交叉起來的原因。一套在近五個案例中有三個分類錯誤的類型學，無法作為這個領域的共同詞彙，而這個缺口是關於現象本身的發現，而不是某篇論文的缺口。
