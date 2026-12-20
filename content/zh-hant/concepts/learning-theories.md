---
title: 學習理論
created: "2026-12-09T04:35:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/learning-theories"
source_updated: "2026-12-16T03:20:22-05:00"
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
pedagogy: [behaviorism, learning-theories, metacognition, self-regulated-learning]
technology: [generative-ai]
level: [higher ed]
confidence: high
connected_faqs: [research-gaps-aied]
connected_concepts: [behaviorism, cognitive-psychology, constructivist, metacognition, distributed-cognition, self-regulated-learning, self-determination-theory, self-efficacy, motivation, sociocultural-learning, scaffolding, transfer-of-learning, learning-gains, desirable-difficulties, active-learning, experiential-learning, collaborative-learning, embodied-learning, cognitive-offloading, learning-design, learning-sciences, philosophy-of-ai-in-education, ai-education, pedagogy]
connected_articles: [yan-agentivism-learning-theory-ai-2026, deceptive-overgeneralization-adaptive-learning-2026, airis-hybrid-human-ai-cognition-2026, voicu-ai-interpretive-cognition-ssh-2026, ai-cognitive-partner-co-regulation-learning, ensemble-cognition-philosophy-ai-education, self-directed-growth-generative-ai-learning-analytics, generativism-learning-theory, ai-vocational-education-training-review, genai-educational-outcomes-meta-analysis, elsayed-pedagogical-symbiosis-posthuman-learner, videla-embodied-ai-education-choreography, generative-ai-mediational-agent-sociocultural-2026, kim-ai-productive-failure-adult-2026, puech-pedagogical-steering-llm-productive-failure-2025, lukesova-clue-before-correction-2026, rachatasumrit-example-problem-ratio-2026, saranya-pedagogical-practices-genai-learning-theories-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **學習理論** —— 解釋學習如何發生的一組架構，也是與理論相關概念的傘形概念。在[[ai-education|教育中的 AI]]裡，學習理論既形塑 AI 系統如何被設計（它們體現的教學法），也形塑這個領域如何詮釋 AI 是否「有效」：同一個工具在[[constructivist|建構主義]]假定下可以是鷹架，在[[behaviorism|行為主義]]下可以是增強引擎，而在[[cognitive-load-theory|認知負荷理論]]下則可能是認知負荷的危害。

## 值得思考的問題

- 想想你用過或看過的一個 AI 家教或適性系統。它對人如何學習做了什麼假定——是獎勵正確答案（行為主義）、建構理解（建構主義），還是管理心理努力（認知負荷）？它的製作者曾說明這些假定嗎？
- 這個領域反覆出現一道落差：論述高舉建構主義，而 AI 實作卻預設演練與回饋機制。你在哪裡看過一個工具宣稱支持深度學習，實際上卻只是強化表層回應？
- 同一個 AI 工具在一個理論下看起來成功，在另一個理論下看起來失敗——膨脹的作業分數在行為主義下讀作學習，在建構主義下則讀作未能建立持久理解。哪一種透鏡更能公平判斷學生是否真的學到了？
- 因為每個 AI 家教都內嵌一套理論，無論設計者說不說，「它有效嗎？」可能問錯了問題。考量它可能體現的理論，關於一個教育 AI，更好的問題是什麼？
- 生成式 AI 正促使教育者考慮新理論——例如學習作為人與 AI 之間反覆的共同建構，或 AI 作為跨生命全程的認知夥伴。AI 的興起真的需要新的學習理論，還是既有理論仍然足夠？
- 學習成效的[[educational-measurement|測量]]本身就是「負載理論的」：依某一理論建構的工具，可能捕捉不到另一理論所預測的成效。兩位抱持不同理論承諾的研究者，可能會如何看著同一批資料，卻對一個 AI 工具是否有效得出相反結論？

## 引言

學習理論是教育中 AI 背後教學假定之傘形概念。它們位於這個領域的核心，因為每個 AI 家教、適性系統與回饋工具都內嵌關於人如何學習的假定，無論設計者是否說明。每個理論都有自己的文獻，合起來構成評估 AI 設計與效果的概念透鏡。檢驗那些架構的研究領域則是另一回事：[[learning-sciences|學習科學]]透過實驗、課堂試驗與[[design-based-research|設計本位研究]]實證地研究學習，並把理論視為有待確認或否證之物，而理論文獻則陳述架構本身。單數的「learning science」一詞指的就是這條理論支線。

## 學習理論的版圖

有幾個學習理論家族在 AI 教育研究中反覆出現，各自擁有自己的概念：

- **古典學習理論。** [[behaviorism]]（學習作為透過增強與演練而生的可觀察行為改變）與[[constructivist|建構主義]]（學習作為主動的知識建構）是在 AI 研究中反覆出現的兩個極端。這個領域經常展現「名為建構主義、實作為行為主義」的落差，論述高舉建構，而 AI 實作卻預設演練與回饋機制。（[[ai-vocational-education-training-review|Deutscher 等人，2026]]） [[cognitive-psychology|認知主義]]是第三個古典極端——學習作為內在心智表徵的改變——也是最能把 AIED 招牌貢獻解釋清楚的理論（[[knowledge-tracing|知識追蹤]]、[[cognitive-diagnosis|認知診斷]]、[[student-modeling|學生建模]]、[[intelligent-tutoring|智慧個別指導]]）。
- **社會文化與發展理論。** [[sociocultural-learning|社會文化學習]]主張學習與發展透過社會參與而產生，並由文化工具與更有知識的他人中介——涵蓋[[sociocultural-learning|最近發展區]]、[[scaffolding|鷹架]]、學徒制、實務社群與[[distributed-cognition|分散式認知]]。在 AI 時代，[[generative-ai|生成式 AI]]日益被框定為一種*中介代理*，既中介活動，也對互動產生偶發性的貢獻。（[[generative-ai-mediational-agent-sociocultural-2026|Warschauer 等人，2026]]）
- **認知與認知架構。** [[cognitive-psychology|認知心理學／認知主義]]是這個家族的傘形概念：認知負荷理論（工作記憶限制如何形塑教學）、雙歷程理論（快速直覺對比緩慢審慎的處理），以及[[metacognition|後設認知]]（監控與調節自身的學習）說明 AI 工具所啟動或繞過的*內在*機制。
- **動機與自我導向。** [[self-determination-theory|自我決定理論]]（自主、勝任、關聯）、[[self-efficacy|自我效能]]（對自身能力的信心）、[[self-regulated-learning|自我調節學習]]（目標設定、監控與調整），以及[[motivation|動機]]說明[[learners|學習者]]為何以某種方式與 AI 互動。
- **學習情境與活動。** [[experiential-learning|經驗學習]]、[[active-learning|主動學習]]、[[project-based-learning|專題式學習]]、[[collaborative-learning|協作學習]]、[[transfer-of-learning|學習遷移]]、[[desirable-difficulties|合意困難]]與[[embodied-learning|具身學習]]描述能產生持久學習的活動與情境類型。

一項涵蓋 163 項 GenAI 研究的 2026 年系統性回顧，把文獻對應到五個理論傳統，發現建構主義與連結主義設計佔主導，行為主義增強設計則大致侷限於初等階段的適性平台（[[saranya-pedagogical-practices-genai-learning-theories-2026|Saranya 與 Saravanan，2026]]）。其審查者是從所描述的實務推斷每項研究的理論，因為原始研究很少指名理論，這本身就是一項關於這個領域如何報告理論的發現。

一旦[[agentic-ai|代理]]在未被要求的情況下行動，理論缺口就更大了。[[raman-agentic-ai-design-logic-evidence-theory-2026|Raman 等人（2026）]]編碼 170 篇代理式 AI 教育論文，發現 153 篇（90.0%）未涉入任何學習理論，6 篇（3.5%）指名一個理論，164 篇（96.5%）除了淺薄提及之外沒有任何整合。核心架構近乎缺席：[[cognitive-load-theory|認知負荷]]出現在一篇論文中，而基模理論與[[sociocultural-learning|社會文化理論]]則一篇都沒有，儘管三者都直接關係到代理應如何安排節奏、結構與中介教學。該回顧提出鷹架預期、自主負荷與分散自主，作為把既有架構延伸至會主動發起的代理之構念。

## 學習理論與學習成效

學習理論最終以其成果來評估，而[[learning-gains|學習成效]]正是理論與證據交會之處。每個理論對什麼*算作*學習以及如何測量，做出不同預測：行為主義預測演練與回饋任務上的可觀察表現提升；建構主義預測能遷移到新問題的更深理解；社會文化理論預測參與與中介[[problem-solving|問題解決]]的提升；認知負荷理論則只在教學尊重工作記憶限制時預測提升。因此，測量選擇決定了評估能確認哪一個理論的預測。在 AI 時代，AI 協助下的表現與無協助的[[learning-gains|學習成效]]之間的鮮明分歧（見[[generative-ai-reduced-study-time-math|Rismanchian 等人（2026）]]、[[stromberg-generative-ai-learning-penalty-secondary-2026|Strömberg 等人（2026）*]]），可以透過這個透鏡來讀：行為主義的解讀把膨脹的作業分數視為成功，而聚焦持久理解的建構主義解讀，則把同樣的證據視為未能學習。

**彙整證據是正向的，而它測量的構念比理論所測的更窄。** 一項涵蓋 53 項研究的 PRISMA [[meta-analysis-systematic-review|後設分析]]把 GenAI 協助置於學業成就 g = 0.40、[[critical-thinking|高階思考]] 0.72、[[writing-education|寫作]] 0.76 與動機 0.81，其中 GenAI 回饋是最大的機制，g = 1.27（[[genai-educational-outcomes-meta-analysis|Dong（2026）]]）。這些是納入研究所選工具上的成效，因此它們確立了行為主義或認知主義式「它有效」的解讀，卻讓建構主義關於持久、可遷移理解的預測未受檢驗。各國次群體也出現分歧，從中國的 g = 0.71 到土耳其不顯著的 g = 0.01，因此彙整估計是一個待在地檢驗的平均值，而不是工具本身的屬性。

## 學習理論對教育中 AI 為何重要

學習理論之所以重要，有三個理由：

- **它們預測 AI 的效果。** 一個 AI 工具改善或傷害學習，取決於它啟動哪一種機制。一個直接給出答案的家教，在建構主義透鏡下有害（它繞過建構），在行為主義下中性（它強化），並引發認知負荷顧慮（它卸載而非建構）。[[cognitive-offloading|認知卸載]]與[[cognitive-offloading|過度依賴]]捕捉了這件事的風險面。
- **它們揭露理論與實務的落差。** 實證研究反覆發現，AI 實作體現的理論與論述所宣稱的不同——最顯著的是建構主義語言搭配行為主義的演練與回饋機制。（[[ai-vocational-education-training-review|Deutscher 等人，2026]]）因此評估 AI 需要追問一個系統*實際上*體現哪個理論，而不只是它是否「有效」。
- **它們正被積極重新思考。** 生成式 AI 正[[prompt-engineering|促使]]教育者重新檢視古典理論是否足夠。[[generativism-learning-theory|生成主義]]主張，AI 時代的學習日益透過人類學習者與 AI 系統之間的反覆共同建構而發生，延伸而非取代古典四理論（行為主義、認知主義、建構主義、連結主義）。（[[generativism-learning-theory|Li 等人，2026]]）

## 近期 AIED 工作的新理論方向

近期的理論工作把古典支線往幾個方向延伸，每一個都重新以人—AI 關係為中心，而不是把 AI 當成中性工具：

- **人—AI 共同[[regulation|調節]]。** 一套發展架構把 AI 定位為**認知夥伴**，而非外部工具，它在生命全程中共同調節思考、學習與自我控制。（[[ai-cognitive-partner-co-regulation-learning]]）該架構援引[[executive-function|執行功能]]、[[metacognition|後設認知]]、分散式認知與社會文化發展，賦予 AI 四種角色——鷹架、後設認知支持、外部記憶／[[cognitive-offloading|認知卸載]]系統，以及決策夥伴——而這套架構從中年童年之後最為相關。
- **群集認知。** 一套[[philosophy-of-ai-in-education|哲學]]架構把思考重新概念化為從人類與人工代理之間的動態互動中湧現，而不是僅存於個別心智之中。（[[ensemble-cognition-philosophy-ai-education|Jho 等人，2026]]）它挑戰「意識典範」（自主、意識與穩定性的假定），並闡明五項特徵——分散能動性、動態中心性、認知編排、多表徵整合與情境敏感切換——同時把 AI 的**功能能動性**與道德責任區分開來。
- **[[self-directed-learning|自我導向]]成長／A2PL。** 一項對[[self-directed-learning|自我導向學習]]的延伸，把生成式 AI 與[[learning-analytics|學習分析]]整合，以培養**自我導向成長**，並透過「學習者潛能嚮往」（Aspire to Potentials for Learners, A2PL）模型操作化。（[[self-directed-growth-generative-ai-learning-analytics|Mao，2025]]）它把學習者抱負（人文主義）、複雜思考（建構主義）與[[self-assessment|自我評量]]（實用主義）重新配置為單一能力，把 GAI 定位為非指示性的協作鷹架，而不是內容提供者。

- **欺騙性過度類化。** [[deceptive-overgeneralization-adaptive-learning-2026|An、McLaren 與 Stamper（2026）]]延伸 ACT-R／知識—學習—教學傳統，理論化觀察到的正確性何時掩蓋了不完整的條件式理解。學習者編譯出一個過度類化的產生式，省略了某項應用限制卻仍正確表現——這是適性精熟系統、甚至傳統教學都可能漏掉的失敗模式，除非它們檢驗*何時該保留*某項行動。
- **可執行的 KLI 理論。** [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit、Koedinger 與 Carvalho（2025）]]把知識—學習—教學架構奠基於一個可執行的計算模型（帶有 ACT-R 式記憶機制的 Apprentice Learner 架構），該模型重現了人類資料中的交叉互動：純練習有助於逐字事實記憶（藉由延緩遺忘），而範例整合練習則有助於可類化的技能歸納。因為 KLI 把常數（事實）知識繫於記憶過程，把變數（技能）知識繫於歸納，結果是一個預測性的內容—處理交互作用，而不是測驗與範例解題建議之間的矛盾——而該模型唯有在具備記憶機制時才成功，這顯示練習與範例扮演不同且互補的角色。

- **具身性作為對 AI 典範的本體論挑戰。** [[videla-embodied-ai-education-choreography|Videla、Penny 與 Ross（2026）]]主張，一道本體論鴻溝把具身、生成式認知與 AI 所體現的表徵語彙分開，因此 AI 應被去中心化，而不是被當作中性工具並置於知識論中心。

## 理論之間如何連結

與其把學習理論當成抽象哲學，每一個都扎根於使用它的教育中 AI 研究。[[constructivist|建構主義]]與[[behaviorism|行為主義]]頁面記錄 AI 設計如何體現（或背叛）各理論；認知負荷理論、[[self-regulated-learning|自我調節學習]]、[[metacognition|後設認知]]與[[transfer-of-learning|學習遷移]]把理論連結到具體的 AI 機制與成果。這呼應了其他傘形領域如[[feedback|回饋]]與[[assessment|評量]]的處理方式：一個由互動概念構成的連貫系統，而不是孤立的頁面。這條界線值得說明：[[learning-environments-as-systems|學習環境作為系統]]不是一種學習理論。它不對學習者內在發生什麼提出主張；它把環境視為多層級系統，並追問介入與測量應如何置於其中。

## 學習理論與「關於 AI 的教育」

學習理論也以內容的形式出現在[[ai-literacy|AI 素養]]課綱中：學習者研究行為主義、認知主義、建構主義與連結主義，以理解他們所用工具背後的[[pedagogy|教學]]假定。（[[generativism-learning-theory|Li 等人，2026]]）教這條支線，讓學生（與教育者）獲得詞彙，去批判一個 AI 產品為何如此打造——以及它的機制是否服務於眼前的學習目標。

- **中介代理。** Warschauer、Tate 與 Ritchie（2026）主張，生成式 AI 打破了社會文化理論中中介手段與社會互動的區分，提出*中介代理*——一個既中介行動，又產生偶發、不可問責之貢獻的系統，佔據工具與社會夥伴之間的混雜空間。這產生五項以人為先的參與習慣（人類認知的首要性、有目的的[[student-engagement|投入]]、監督性能動性、知識論警覺、反思性自我調節）。（[[generative-ai-mediational-agent-sociocultural-2026|Warschauer 等人，2026]]）

## 為 AI 時代提出的理論

與古典家族並列，還有一批理論專門處理與 AI 系統一起學習，而這些架構承載了較舊理論留而未決的設計意涵。[[yan-agentivism-learning-theory-ai-2026|能動主義（Yan 與 Gašević 2026）]]是一個中程理論的例子。它把學習定義為人類能力的持久成長，而不是任務的成功完成，並指出四項機制：委派的能動性、知識論監控與驗證、重建式內化，以及在減少支持下的遷移。它同時陳述六項可檢驗命題，其中包括：保留學習者對問題界定、標準設定與證成的責任之 AI 支持，會比直接給出答案的支持產生更強的學習。

[[elsayed-pedagogical-symbiosis-posthuman-learner|Elsayed（2026）]]的**教學共生**提出更強的本體論主張：學習者是*後人類*實體，其認知是混雜的，而非工具輔助的，並由四項原則組織：認知卸載與擴增、知識論共同建構、後設認知共生，以及動態身分形成；操作化為一份共生歷程檔案[[rubrics|評分規準]]與一個「認知編舞師」的[[teacher-role|教師角色]]；它明確未經檢驗。

## 實務意涵

**給講師**

- 依你需要它做什麼來選擇理論：解釋學習如何發生、描述學習者的狀態，或解釋一項實務為何擴散。套錯層次，就是用錯的預測去測量對的變數。
- 明確陳述成果測量的理論承諾，因為從同一批資料來看，膨脹的作業分數在行為主義下讀作成功，在建構主義下讀作失敗。
- 當一個架構無法預測不同配置之間的差異時，它就不能在你的情境中被檢驗，也無法幫你做決定。

**給開發者**

- 公布你的系統所體現的理論，以及會否證它的預測；「奠基於建構主義」若沒有可否證的差異，就是一個沒有內容的宣稱。

**給研究者**

- 為理論之間的裁決而設計，而不是為架構的累積。成熟表現在相互競爭的預測被解決，而不是詞彙的增長。

## 常見誤解

**「學習理論中有一個是正確的，所以理論選擇只是品味問題。」** 這些理論對什麼算作證據做出不同主張，因此同樣的資料可以支持相反的結論。最清楚的例子：膨脹的作業分數在**行為主義下讀作學習**，在**建構主義下讀作未能建立持久理解**。因此理論選擇決定了介入是否成功，這使它成為一項測量決定，而不是風格偏好。

**「一個支持深度學習的工具，在任何架構下都會看起來像深度學習。」** 它會在一個架構下看起來成功，在另一個架構下看起來失敗，如上所述。這就是為什麼這個領域的成果測量需要對照一個明示的理論來證成，而不是當成中性的東西借用。

**「理論越多，代表這個領域被理解得越好。」** 沒有裁決的累積，是進步的反面。為 AI 時代提出的理論，其增殖速度快於被檢驗的速度，而成熟的徵象是相互競爭的預測被解決——這需要能區辨它們的設計，而不是能容納它們的目錄。

**「就理論而言，關於 AI 的教育與教育中的 AI 是同一件事。」** 它們援引不同的支線：一個追問學習者如何理解 AI 這門學科，另一個追問 AI 如何改變學習發生的方式。把兩者混為一談，會產生混合兩個不同證據基礎的文獻回顧，而對兩者都報告不出一幅連貫的圖像。
