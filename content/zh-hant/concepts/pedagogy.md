---
title: 教學法與教學策略
created: "2026-12-09T04:28:17-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/pedagogy"
source_updated: "2026-12-15T07:57:47-05:00"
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
connected_faqs: [designing-ai-into-learning]
type: concept
foundations: [ai-education, learning-design]
pedagogy: [pedagogy]
level: [higher ed, k 12]
confidence: high
connected_concepts: [pedagogical-partnerships, online-teaching-and-learning, learning-theories, learning-sciences, learning-gains, learning-design, metaphors-and-analogies, active-learning, collaborative-learning, project-based-learning, case-based-learning, experiential-learning, game-based-learning, socratic-method, scaffolding, learning-by-teaching, self-regulated-learning, culturally-relevant-pedagogy, universal-design-for-learning, critical-pedagogy, teacher-role, teacher-ai-competency, ai-literacy, curriculum-design, higher-ed, k-12, llm-training-and-fine-tuning]
connected_articles: [genai-didactic-pedagogical-mediator-2026, pedagogy-first-technology-second-teacher-knowledge-2026, wang-zhang-pedagogical-partnerships-genai-2026, ai-communities-of-inquiry-2026, instructional-guidance-genai-learning, generative-ai-guardrails-harm-learning, agentic-ai-pedagogical-best-practice-2026, jeon-isd-agent-bench-2026, ai-learning-tools-engineering-education-needs, kibar-ilgaz-ai-instructional-design-review-2026, liu-ai-literacy-interventions-meta-analysis-2026, cognitive-distribution-student-genai-interaction-2026, fowlin-operationalizing-learning-principles-ai]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **教學法與教學策略** —— 教育者用來教學與促進學習的方法與取徑，也是「教學如何發生」的傘形概念（相對於[[learning-theories|學習理論]]，後者解釋學習如何發生）。在[[ai-education|教育中的 AI]] 裡，教學法居於核心，因為教學策略的選擇形塑了 AI 工具如何被部署：同一個生成式 AI 工具，在一種教學法下是[[scaffolding|鷹架]]，在另一種下是[[socratic-method|蘇格拉底式]]對談者，在第三種下則是答案產生器。個別教學法各有文獻記載，並被當成評價 AI 設計與課堂使用的教學透鏡。

## 值得思考的問題

- 教學策略（教學法）與「學習如何發生」的理論，差別在哪裡？你能說出自己使用的一種策略，以及它可能立基於哪個學習理論嗎？
- 任何 AI 工具都編碼了一套教學法，不管設計者有沒有說出來。拿一個只會回答問題的[[conversational-ai|聊天機器人]]來看——它正在悄悄實施什麼教學法，而那是有意的嗎？
- 同一個[[generative-ai|生成式 AI]] 在一種教學法下可以是鷹架，在另一種下是蘇格拉底式夥伴，在第三種下是答案產生器。你能描述一個工具被這樣三種不同用法使用的樣子嗎？
- 證據顯示，AI *如何*被使用，和它*是否*被使用一樣要緊。你觀察過同一個 AI 幫助一個班、卻傷害另一個班嗎？差別在哪裡？
- 如果你要建議一所[[k-12|學校]]採購 AI 工具，你會問哪些問題，來挖出它內建的教學法——而不只是它的功能清單？
- 想一個你試過的學習者中心策略（主動、協作、專案式）。它為什麼奏效，或為什麼失敗，而一個 AI 工具可能怎麼改變那個結果？

## 引言

教學法與教學策略關切的是教育者*如何*教——組織學習的活動、結構與方法——而[[learning-theories|學習理論]] 解釋的是*學習如何發生*的底層機制。兩者互補：一套教學法操作化一個或多個理論，而教學法是從理論通往課堂實務的橋樑。每個 AI 工具都內建了關於理想教學互動的教學假設，不論設計者有沒有說明。

## 教學法的版圖

個別的教學策略與教學法構成一個豐富的集合，可組織成幾個家族：

- **學習者中心與主動取徑。** [[active-learning|主動學習]]（學生投入做與想，而非被動接收）、[[project-based-learning|專案式學習]]（透過延伸專案學習）、[[experiential-learning|體驗式學習]]（透過直接經驗學習）與[[learning-by-teaching|以教促學]]（透過向他人解釋來學習）。
- **協作與社會取徑。** [[collaborative-learning|協作學習]]（透過[[group-work|小組工作]]學習）、[[sociocultural-learning|社會文化學習]]（透過社會參與與中介學習）與[[socratic-method|蘇格拉底式提問]]（透過引導式對話與提問學習）。
- **經驗本位取徑。** [[experiential-learning|體驗式學習]]（透過直接經驗與反思學習）、[[situated-learning|情境學習]]（在真實脈絡中學習）與[[embodied-learning|具身學習]]（透過身體／具身互動學習）。
- **結構化與引導式取徑。** [[scaffolding|鷹架]]（暫時、逐漸撤除的支援）、[[learning-design|學習設計]]（系統性的教學設計）、[[self-regulated-learning|自我調節學習]]（[[learners|學習者]]主導自己的學習）與[[sociocultural-learning|社會文化學習]]（包含結構化、教師引導的社會文化支持）。
- **線上與遠距教學法。** [[online-teaching-and-learning|線上教學與學習]] 本身就是一種教學脈絡，而不只是傳遞管道：媒介形塑了哪些策略可行（[[active-learning|主動學習]]為非同步論壇重新構想、[[collaborative-learning|協作學習]]透過數位討論、[[intelligent-tutoring|家教代理]]取代面對面互動）。在這個媒介中，AI 同時帶來新機會（可規模化的[[personalized-learning|個人化]]、隨時在線的支援）與新風險（[[academic-integrity|學術誠信]]、[[cognitive-offloading|認知卸載]]），使教學意圖成為決定性的因素。
- **動機與[[student-engagement|投入]]取徑。** [[game-based-learning|遊戲式學習]]（透過遊戲學習）、[[self-determination-theory|自我決定論]]（支持自主、勝任與關聯）與[[motivation|動機]]導向策略。
- **[[equity-in-ai-education|公平]]意識的教學法。** [[culturally-relevant-pedagogy|文化回應教學]]、[[universal-design-for-learning|通用學習設計]]、[[critical-pedagogy|批判教學法]]與[[inclusive-learning|融合學習]]，確保策略服務多元學習者。

**取徑不是序列，而這個差別決定結果。** 以上所述的都是*哪一種*教學在發生。[[pedagogical-patterns|教學模式]]描述的是課堂內動作的*順序*——學生先做什麼、AI 在哪裡進場、人的判斷留在哪裡——而那些經過檢驗的序列另有文獻記載，因為同一個工具會因它在順序中的位置而助人或傷人。在 AI 提供協助之前先嘗試問題、並得到提示而非答案，是證據基礎中最一致受到支持的安排；把助理放在最前面，則是壓低後續無協助表現最有文獻記載的方式之一。採用一套教學法卻沒有決定那個順序，等於讓最關鍵的變項懸而未決。

在[[medical-education|醫學教育]]中，[[fowlin-operationalizing-learning-principles-ai|Fowlin 及其同僚（2025）]]主張先獨立建立一項核心技能，再引入 AI 作為夥伴，由學習者批判它的建議。在一場[[case-based-learning|案例式學習]]討論中，學生可以先說明自己的詮釋，再與 AI 的替代版本比較，並為哪些細節應該改變他們的推理提出辯護。作者提出的是設計架構。他們並未檢驗這個順序是否能防止[[deskilling|技能退化]]。

## 教學法如何出現在教育中的 AI

[[research-methods-aied|研究]] 從幾個方向檢視 AI 與教學交會處的教學法：

- **AI 作為教學代理。** AI 工具體現教學法——一個[[intelligent-tutoring|家教]]若建立在[[socratic-method|蘇格拉底式提問]]上，會促使學習者推理，而一個產生答案的聊天機器人可能預設直接提供（關於教學立場為何要緊，見[[reducing-ai-misuse|減少 AI 誤用]]）。[[agentic-ai|代理式 AI]] 文獻顯示，把代理扎根於教學設計理論，表現優於原始的[[prompt-engineering|提示]]。[[genai-didactic-pedagogical-mediator-2026|Moganadas 等人（2026）]] 正式重新界定這個角色。他們不採「教師—[[student-modeling|學生模型]]」的二元關係、把 GenAI 當成外部補充或威脅，而是提出嵌套的**教師—學生—GenAI 三元模型**，其中 GenAI 在由機構與[[stakeholders|利害關係人]]治理的共享教學中介空間內，扮演有界的*教學中介者*。這由此得出五項可研究的命題：學習中介、教師角色轉變、AI 素養與學習者能動性、AI 透明的[[process-oriented-assessment|過程導向評量]]，以及機構[[governance|治理]]。
- **扎根是結構性的，不是文體性的。** 在 [[jeon-isd-agent-bench-2026|ISD-Agent-Bench]] 的 25,795 個生成教學設計情境中，結合古典 ISD 架構與推理的代理，表現優於只有理論或只有技法的配置，顯示教學扎根是架構上的優勢，而不是一種提示文體。
- **教學法決定 AI 的效果。** 一個反覆出現的發現是，AI *如何*被使用，和它*是否*被使用一樣要緊。[[instructional-guidance-genai-learning|教學引導研究]] 與[[generative-ai-guardrails-harm-learning|有護欄家教的隨機對照試驗]] 顯示，同一個 AI 會因教學包裝而傷人或助人（提示對比答案、結構化對比開放使用）。
- **教學知識重於技術知識。** 在 46 位教師與 2,832 位學生中，教師的教學性 AI 知識預測了學生對 AI 促進社會公益的知覺，以及他們學習 AI 的意圖，而單靠技術知識並不足夠——且兩者都無法預測學生的 AI 知識（[[pedagogy-first-technology-second-teacher-knowledge-2026|Shen 等人（2026）]]）。
- **卸載行政工作，是 AI 貢獻最清楚之處。** 一項涵蓋 28 項研究的 PRISMA 回顧發現，AI 最常強化教學規劃與[[assessment|評量設計]]，其中最常被報告的效益是評分、[[feedback|回饋]]與進度監控的自動化（18 項研究，64.2%）——而教學對齊則是最常被提及的挑戰（14 項）（[[kibar-ilgaz-ai-instructional-design-review-2026|Kibar 與 Ilgaz（2026）]]）。
- 一項 108 校群組[[rct|隨機對照試驗]]為那個主張設下界線：Aila 在 7% 的課程覆蓋率下每週減少 0.81 小時的備課時間，使用率在十週內下降，且未測量學生成效（[[roy-aila-lesson-planning-teacher-choices-2026|Roy 等人（2026）]]）。
**自動化與學習直接取捨。** [[agentic-ai-pedagogical-best-practice-2026|Woollaston 等人（2026）]] 讓六項教學原則——[[prior-knowledge|先備知識]]啟動、[[collaborative-learning|協作學習]]、[[problem-based-learning|問題導向學習]]、[[formative-assessment|形成性評量]]、[[scaffolding|鷹架]]、[[metacognition|後設認知]]——逐一檢視主動式代理的作為對每一項原則造成什麼影響，主張代理自動化得越多，學習者做的認知工作就越少，除非把摩擦、動態撤除與[[human-in-the-loop-ai|人類監督]]設計進去。
- **反思是一種 AI 既促成又威脅的教學法。** 結構化提示、日誌與[[eportfolio|作品集]]評註，是把經驗變成學習的機制，而[[reflection|反思]]頁面承載了證據。一項預註冊實驗發現，提示使花在回饋上的時間加倍、練習量減少 40%，卻沒有提升每題增益。對一個 AI 反思夥伴的編碼稽核發現，它違反了每一條行為指令，卻不留下可見痕跡。把提示設計在一個已完成的嘗試之上，並要求留下軌跡，而不是交出打磨過的成品。
- **教 AI 素養的教學策略。** 教學生*好好使用 AI* 本身就是一項教學任務——[[ai-literacy|AI 素養]]與[[reducing-ai-misuse|減少 AI 誤用]]研究發展出策略（先思考、再用 AI、後反思，AI 使用聲明，校準訓練），都屬於這個傘形概念。
- **隱喻與類比作為教學技法。** [[metaphors-and-analogies|隱喻與類比]] 蒐集了關於類比如何解釋 AI、在哪裡失效，以及學生如何把它們當作[[critical-thinking|批判性思考]]的一種形式來稽核的證據。

- **AI 素養教學最快移動知識。** 一項涵蓋 59 項研究（172 個效果量）的三層次[[meta-analysis-systematic-review|後設分析]]發現，以知識為焦點的介入（g ≈ .97）明顯優於針對技能（≈ .67）、態度（≈ .68）或[[ethics|倫理]]（≈ .64）者，因此把概念教學搭配持續練習，才能鎖定那些抗拒教學的成果（[[liu-ai-literacy-interventions-meta-analysis-2026|Liu 等人（2026）]]）。
- **教師實務中的教學法。** [[teacher-role|教師角色]]與[[teacher-ai-competency|教師 AI 能力]]檢視教師如何在既有的教學技能庫中採用 AI，而[[llm-training-and-fine-tuning|LLM 訓練與微調]]／[[pedagogical-agent|教學代理]]研究的是被訓練來遵循教學原則的 AI 工具。

## 與學習理論的關係

教學法與學習理論緊密相連：每套教學法都操作化一個或多個理論。例如，[[project-based-learning|專案式學習]]操作化[[constructivist|建構主義]]與[[experiential-learning|體驗式]]理論；[[socratic-method|蘇格拉底式方法]]汲取[[sociocultural-learning|社會文化學習]]與[[metacognition|後設認知]]；[[scaffolding|鷹架]]源自[[sociocultural-learning|最近發展區]]。[[learning-theories|學習理論]]是概念基礎，教學法則是教學實務的傘形概念；另見[[learning-design|學習設計]]，它關切選擇與排序策略的系統性過程。[[learning-sciences|學習科學]]又往外站一步：教學法涵蓋教學的實務與教育者所選的策略，而學習科學以實證方式研究那項實務，描述、建模與評鑑設計，以確立哪些設計改變了學習。

## 各教學策略下的學習增益

不同的教學策略產生不同種類與大小的[[learning-gains|學習增益]]，而證據讓我們得以比較：

- **主動與體驗式策略**通常產生比被動接收更強、更持久的學習，儘管它們感覺更費力——[[active-learning|主動學習]]、[[experiential-learning|體驗式學習]]、[[project-based-learning|專案式學習]]與[[learning-by-teaching|以教促學]]都透過做來建立理解。[[generative-ai-reduced-study-time-math|研究]] 顯示，保住費力練習（而不是讓 AI 走捷徑）的策略，才能保住[[learning-gains|學習增益]]。
- **結構化、引導式策略**（[[scaffolding|鷹架]]、[[self-regulated-learning|自我調節學習]]、[[learning-design|學習設計]]）產生可靠但較為溫和的增益——護欄證據（[[generative-ai-guardrails-harm-learning|PNAS 2025]]）顯示，[[guardrails|給提示不給答案]]的鷹架保住了無護欄直接給答案會摧毀的學習。
- **[[game-based-learning|遊戲式學習]]** 產生的投入與技能增益真實，但往往溫和且依脈絡而定——[[genai-educational-outcomes-meta-analysis|後設分析證據]] 發現遊戲輔助的 GenAI 相較其他形式沒有顯著的額外效益，因此遊戲最好用於動機與練習，而不是當成增益的捷徑。
- **協作與社會文化策略**（[[collaborative-learning|協作學習]]、[[sociocultural-learning|社會文化學習]]）的增益由互動品質中介，而 AI 作為夥伴或同儕的研究日益增加。
- **蘇格拉底式與對話本位策略**（[[socratic-method|蘇格拉底式方法]]）鎖定高階思考與推理——這些增益比技能增益更難測量，卻是[[critical-thinking|批判性思考]]的核心。

關鍵的橫向發現與[[learning-gains|學習增益]]研究一致：**策略對學習的效果，更取決於它如何保住學習者的努力與有生產力的掙扎，而不是它掛哪個標籤**。任何教學法，即使是「好」的教學法，若 AI 被配置成繞過它原本要引出的認知工作，就會失敗（見[[cognitive-offloading|認知卸載]]、[[desirable-difficulties|合意困難]]）。

一個依與課堂授課相同的七項研究實證實務打造的家教，表現優於那堂課：在哈佛的入門[[physics-education|物理]]課程中，194 位學生的學習增益中位數是主動學習班的兩倍以上，且花費時間更少，作者將此歸功於隨需的個人化回饋與自訂步調（[[kestin-ai-tutoring-outperforms-active-learning-rct-2025|Kestin（2025）]]）。

學生與[[student-ai-interaction|AI 的互動]]，讀成一個不斷變動的認知分布過程，比讀成固定的依賴更恰當：在一門跨領域[[engineering-education|工程]]課程的 53 段 ChatGPT 對話中，延伸（緊密、迭代的共同思考）是最常見的互動類型，占 321 個提示層級編碼的 53.3%，高於外包的 29.6%（[[cognitive-distribution-student-genai-interaction-2026|Willcox、Lane 與 Arikan（2026）]]）。

這種對保住努力的重視並非絕對：一項四研究[[mixed-methods-research|混合方法]]設計（N = 912）發現，把 GenAI 框定為教學夥伴，會同時啟動批判性警覺與策略性卸載，而超過某個門檻的卸載會釋放容量給更高階的反思，而不是侵蝕它（[[wang-zhang-pedagogical-partnerships-genai-2026|Wang 與 Zhang（2026）]]）。

## 對實務的啟示

- **刻意地選擇教學法：** 教學策略決定 AI 工具是支持還是削弱學習，因此教學意圖應主導 AI 工具的選擇與配置。
- **把學習者能動性放在中心：** 主動、蘇格拉底式與鷹架式教學法保住 AI 否則可能侵蝕的有生產力掙扎與[[agency|能動性]]（見[[cognitive-offloading|認知卸載]]、[[desirable-difficulties|合意困難]]）。
- **把 AI 設計成實施良好教學法：** AI 代理與家教應扎根於既有的教學架構，而不是預設的答案生成。
- **用 AI 教，也教關於 AI 的事：** 教學法應既用 AI 來教，也教學習者如何負責地使用 AI。

## 常見誤解

- **「技術性的 AI 知識是教師最需要的。」** 在 **46 位教師與 2,832 位學生**中，**教師的教學性 AI 知識**預測了學生對 AI 促進社會公益的知覺。教學知識的表現優於技術知識，這逆轉了多數訓練投資的方向。
- **「AI 在教育中的主要貢獻是教學性的。」** 一項 **28 項研究的 PRISMA 回顧**發現，AI 最常強化的是**教學規劃與評量設計**——最清楚的貢獻是**卸載行政工作**，而不是教學。以教學增益為核心建構的論證，是在證據較弱的那一支上蓋房子。
- **「AI 素養教學會自動遷移成更好的教學。」** 一項涵蓋 **59 項研究（172 個效果量）**的三層次後設分析發現，**以知識為焦點的介入（g ≈ .97）**在移動知識上明顯優於其他取徑。移動知識是所測量的成果；它是否到達實務，是下一個問題。
