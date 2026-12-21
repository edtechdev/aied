---
title: 學習科學
created: "2026-12-09T04:58:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/learning-sciences"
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
pedagogy: [cognitive-psychology, learning-theories, pedagogy]
technology: [intelligent-tutoring, learning-analytics]
discipline: [learning sciences]
audience: [researchers, instructional designers, instructors, policymakers]
level: [k 12, higher ed, adult learning]
page_kind: [framework, synthesis]
confidence: high
methods: [research-methods-aied]
connected_concepts: [learning-theories, cognitive-psychology, pedagogy, learning-design, research-methods-aied, theory-development-aied, design-based-research, teacher-education, educational-development, discipline-specific-aied, intelligent-tutoring, learning-analytics, assessment-validity, educational-measurement, cognitive-offloading, learning-gains, transfer-of-learning, teacher-role, equity-in-ai-education, educational-policy-ai]
connected_articles: [competent-generative-ai-use-measures-review-2026, deceptive-overgeneralization-adaptive-learning-2026, demographic-signals-llm-student-assessment-2026, learning-paths-patterns-learning-design-2026, pause-ai-cognitive-offloading-self-reflection-2026, perrotta-zero-shot-governance-2026, rachatasumrit-example-problem-ratio-2026, reichert-human-centered-llm-chatbot-design-teachers-2026, sutedjo-faculty-genai-tpack-21-2026, wang-tutor-copilot-human-ai-live-tutoring-rct-2024, genai-support-threaten-learning-k20-expert-consensus-2026, three-pathways-student-ai-interaction-2026, agent-type-feedback-style-self-directed-learning-2026, metacognitive-processes-genai-interaction-logs-2026, sun-student-genai-entanglement-literacy-demands-2026, genai-reliance-human-agency-collaborative-learning-2026, wang-genai-metacognitive-prompting-preconceptions-2026, luo-education-technology-empirical-leading-educational-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **學習科學** —— 研究人們如何學習、以及如何設計讓學習發生的環境的跨領域研究領域，援引[[cognitive-psychology|認知心理學]]、[[learning-theories|學習理論]]、[[cs-education|電腦科學]]與語言學，並以實證證據而非僅憑理論來評判其設計。它是環繞[[ai-education|教育中的 AI]] 的研究領域，而不是學校裡的某一門科目。它提供 AI 系統所操作化的機制（知識構件、[[mastery-learning|精熟門檻]]、[[transfer-of-learning|遷移]]）、AI 系統所嵌入的設計物件（[[learning-design|規劃好的課程序列]]、[[intelligent-tutoring|教學系統]]、[[feedback|回饋]]機制），以及評判 AI 系統的標準（[[learning-gains|學習增益]]、[[assessment-validity|評量效度]]、[[equity-in-ai-education|公平性]]）。它組織性的問題不是某個工具表現得好不好，而是學習者是否改變了。

## 值得思考的問題

- 學習者通過了每一道練習題，於是精熟門檻結束了這個題組——接著卻在「應該保留行動」的情境中誤用了規則。這是誰的錯：學習者的、模型的，還是停止規則的？
- 序列探勘可以把 554 門課程描述成模式，卻不必觀察任何一間教室。研究「設計的意圖」而非「實際發生的活動」，讓這個領域獲得了什麼、又失去了什麼？
- LLM 回饋中的人口統計敏感度，在它追蹤學習者自述的教育程度時看起來像調適，在它讓情緒傾向轉變時看起來像偏誤。一個無法區分兩者的領域，還應該繼續用開放式模型來評量嗎？
- 學習科學對因果設計的胃口——隨機分派、反事實稽核、學習者的可執行模型——是否窄化了「什麼算得上是教育中 AI 的證據」？

## 引言

學習科學研究學習與學習環境的設計，而其界定來自方法，不亞於來自主題：實驗、課堂試驗、對學生資料的[[quantitative-research|量化]]建模、對設計與情境的[[qualitative-research|質性]]分析，以及在實際使用中建構介入並加以修訂的設計本位研究。這樣的廣度把這個領域與供給框架、實務與工具的鄰近領域區隔開來。每一條界線都重要，因為在界線的另一側，這個領域已確立了不同的東西。

這些方法所產出的實質知識，涵蓋[[learners|學習者]]拿生成式模型做什麼、哪些安排會改變結果，以及這個領域自身的工具在何處失靈。[[discipline-specific-aied|學科特定的 AIEd]] 採取相反的切法，主張學科內容會改變支持應該做什麼；學習科學採取跨領域的視角，而它們所檢驗的機制則匯聚在[[cognitive-psychology|認知心理學]]之下。

### AI 在學習科學中如何出現

- **先談機制，再談模型。** [[deceptive-overgeneralization-adaptive-learning-2026|An、McLaren 與 Stamper（2026）]]以 Riichi Mahjong 的[[intelligent-tutoring|智慧教學系統]]進行了十一項實驗（N = 192），顯示把規則編譯成過度概括的產生式——有行動而無其適用限制——的學習者，在第一道「不得行動」題目上誤用該規則的比例為 61.5%–100%，而在[[knowledge-tracing|貝氏知識追蹤]]下預期錯誤率為 12%。在 95% 精熟門檻下，系統在學習者遇到需要保留行動的案例之前就結束了練習，因此這個缺陷未被偵測到。短時間的「不得行動」練習，搭配指出缺失限制的[[feedback|回饋]]，把誤用率降到 0.0%–23.1%（Cohen's h 1.70–2.44），而對十三個 [[k-12]] *Decimal Point* 資料集的次級分析，也在整數偏誤中發現同樣的結構（比較錯誤的 84%–88%）。
- **一份共識描繪了 GenAI 在何處有助、何處有害於學習。** 一項由 30 位學習科學家參與、預先註冊的德爾菲研究對 65 項學習歷程評分，並在 42 項上達成共識：GenAI 威脅初始習得與[[critical-thinking|高層次思考]]，但強化鞏固（[[genai-support-threaten-learning-k20-expert-consensus-2026|Kendeou 等人，2026]]）。
- **推動自我調節投入的是回饋風格，而非代理類型。** 在一項有 51 位[[graduate-education|研究生]]的 2 × 2 實驗中，[[socratic-method|蘇格拉底式]]回饋與較強的理解監控相關，而指導式回饋則帶來較高的[[cognitive-load-theory|認知負荷]]；兩種風格以固定、未做對抗平衡的順序進行，因此這個對比是與條件相關，而非因果（[[agent-type-feedback-style-self-directed-learning-2026|Han 等人（2026）]]）。

- **最佳解取決於內容。** [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit、Koedinger 與 Carvalho（2025）]]把範例—問題比例視為內容與處理的交互作用：在一項有 95 位參與者、以幾何面積教材進行的 2×2 實驗中，純練習訓練對逐字事實產生較大的[[learning-gains|學習增益]]，而整合範例的訓練則對可類化的技能產生較大增益（β = 0.41, p = .038, d = 0.38）。一個[[simulating-students|模擬學習者]]（Apprentice Learner）只有在被賦予 ACT-R 風格的[[cognitive-psychology|記憶與遺忘機制]]時，才重現了這個交叉。更多練習並非一律更好：以記憶為導向的內容值得提取練習，以歸納為導向的技能則值得整合範例。

- **把設計當成可分析的物件。** [[learning-paths-patterns-learning-design-2026|Divjak、Svetec 與 Horvat（2026）]]把[[learning-analytics|學習分析]]轉向[[learning-design|學習設計]]本身，對 554 門課程中、在一個免費課程設計工具裡規劃的 29,064 項活動進行編碼。習得是最常見的學習類型，也是最常見的進入點；最強的馬可夫轉移是評量 → 討論（0.332），信心最高的規則是習得 → 評量 → 練習 → 練習（0.743，lift 1.45）。學習類型與預期成果層級一致，習得從 Bloom 層級 1 時約占活動的 50%，降到層級 6 時約 20%。作者強調這些都是實施前的設計：與翻轉、[[inquiry-based-learning|探究式]]或[[project-based-learning|專題式]]序列相似，並不構成意圖的證據。

- **稽核那些負責評量的模型。** [[demographic-signals-llm-student-assessment-2026|Rooein、Benedetto 與 Hovy（2026）]]稽核了六個[[llm|LLM]]在[[automated-essay-scoring|論文評分]]、[[formative-assessment|形成性回饋]]與問答上的表現，固定任務輸入不變，只改變人口統計脈絡（192,480 次呼叫）。在明確的人設下評分穩定，但 Llama-70B 在隱含的對話歷史下把自己的分數抬高了 1.57 分（p < 0.001），而[[higher-ed|高等教育]]得到的回應可讀性較低、正向程度較高——情緒落差約達四個標準差。可讀性效果縮小，長度效果則變大，且部分係數在條件之間改變了正負號。作者把它定位為稽核工具，而非部署判決，並把人口統計訊號與主題訊號的糾纏，解讀為對[[assessment-validity|效度]]與[[equity-in-ai-education|公平性]]的威脅。

- **測量能力，以及其限制。** [[competent-generative-ai-use-measures-review-2026|Verí（2026）]]把勝任[[generative-ai|生成式 AI]]使用的工具整理成四個領域——知識與使用、認識論監督、依賴校準，以及對使用工具的[[agentic-ai|代理]]之控制——並拒絕把它們化約成單一的能力連續體。三個同樣本中自評與實測[[ai-literacy|AI 素養]]的相關，合併後為 r = .055（95% CI [-.047, .156]，報告 N = 2,765），作者認為這足以否定把[[self-report-measures|自評]]當作與表現分數可互換，但不足以設定切截點。沒有任何經驗證的工具涵蓋使用工具的代理所帶來的全部決策；所提出的分層題組是一項設計假設。

- **關於學習者自身卸載的自評。** [[pause-ai-cognitive-offloading-self-reflection-2026|Alam（2026）]]把[[cognitive-offloading|認知卸載]]文獻轉譯為 PAUSE，一個僅在瀏覽器端運作、涵蓋四個領域的自我檢核，每一道 LLM 時代的題目都錨定到一個來源，沒有總分、沒有儲存、生產環境中沒有模型；它的分帶是描述性的而非常模化的，而任何讀數都不得用來支持評量、入學或聘用決定。它自陳的限制很重要：對卸載的自評容易受它所關切的能力本身影響、刻意把 AI 當成[[scaffolding|鷹架]]使用的受試者在好幾道題目上會被讀成卸載，而 AI 相關的卸載是否不同於一般科技依賴，仍未定論。
- 一項針對 909 位奧地利學生的[[self-report-measures|自評]]調查發現，聊天機器人會話只有一種讀數具資訊性：感受到的效率可預測成績（b = 0.09），而把處理工作[[cognitive-offloading|外包]]出去則每分使成績下降 −0.25，兩個量表相關為 .51（[[liebenwein-chatbot-cognitive-offloading-school-performance-2026|Liebenwein 等人，2026]]）。

- **人類專業知識的位置。** [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Wang 等人（2024）]]報告了最清楚的分工：在一項為期兩個月、約有 900 位新手 K-12 家教與約 1,800 位學生的[[rct|隨機對照試驗]]中，取自資深家教推理的即時建議把主題精熟度提高了 4 個百分點（62% 到 66%，p < 0.01），對評等較低的家教則提高 9 個百分點，成本約為每位家教每年 \$20。這些建議把家教推向引導性提問。增益是近端的——年終測驗並未改變。[[reichert-human-centered-llm-chatbot-design-teachers-2026|Reichert 等人（2026）]]發現教師是透過設計抵達同樣的立場：六位[[secondary-education|中學]]教師在製作[[conversational-ai|聊天機器人]]原型時，界定出一個有界線的專家，守住權限界線（對學習與安全的責任不可委派）與專業界線（模型缺乏他們對個別學生的認識），並把內容呈現、練習與矯正性[[feedback|回饋]]委派出去，同時保留目標設定與[[summative-assessment|總結性評量]]。
- **在以技能為目標的[[human-ai-collaboration|協作]]中，設計變項是夥伴的立場，而非任務的分工。** 有一種模型讓 LLM 在同一次會話中，於新手所回應的虛擬學生與要求新手解釋推理的共同分析者之間轉換；在程式設計案例中，代理把區段長度標準化，但修訂自己編碼的次數少於三位人類研究者（[[ke-role-fluid-ai-partnership-skills-2026|Ke 等人，2026]]）。

- **領域層次的能力。** [[sutedjo-faculty-genai-tpack-21-2026|Sutedjo、Chowdhury 與 Liu（2026）]]以一份為生成式 AI 改編的[[tpack|TPACK]]工具調查 127 位教師。內容知識與教學內容知識很強（M = 4.70–5.15），科技整合知識則明顯較低，整體 TPACK 最低為 2.55，內容知識與任何科技整合領域均無相關，而三個整合領域彼此相關極高（r = .81–.91），可能構成單一因素。[[perrotta-zero-shot-governance-2026|Perrotta（2026）]]透過一個已停用的英國公務機關原型解讀[[governance|治理]]層，其程式碼庫就是一段系統提示加上一條橫跨商業模型的檢索管線。作者主張基礎模型的通用性既使其能被快速改作[[educational-policy-ai|政策]]工具，也使異常輸出成為一種永遠只能減輕的風險——那是一種從迴圈外探頭監督、而非坐在迴圈裡的治理。

- **被描繪出來的整合缺口：** [[malik-bashir-reconceptualizing-learning-sciences-hybrid-intelligence-2026|Malik 與 Bashir（2026）]]以[[meta-analysis-systematic-review|PRISMA]] 2020 與主題分析綜整 32 項研究，得出四個主題：領域內的認識論碎裂、理論與科技的矛盾（運算系統靠預測與可測量的行為運作，教育理論則強調情境與社會互動）、透過分析而來的學習資料化，以及作為新興典範的[[human-ai-collaboration|混合智慧]]。他們的混合智慧框架是概念性綜合，而非經驗證的模型——作者明言它尚待實證檢驗——但這張四主題地圖對於這個領域不斷撞上的「理論到運算」轉譯問題，是個有用的稽核透鏡。
- **學生如何使用生成式模型，比他們是否使用更重要。** 對 50 段大學生的往來對話編碼後發現，64% 是被動的複習或交易性提問，只有 36% 是策略性對話，而一份以[[reflection|反思]]為結構的作業把平衡移向了對話（[[three-pathways-student-ai-interaction-2026|Zahra，2026]]）。
- **個人內部的依賴先於感知[[agency|能動性]]的下降。** 跨三波資料——來自 342 位[[undergraduate-education|大學生]]、分布於一門 AI 支援的[[collaborative-learning|協作]][[writing-education|寫作]]課程中的 85 個固定小組——顯示高於自身平常水準的 GenAI 依賴可預測其後感知到的人類能動性較低，而反向路徑較弱且未獲統計支持（[[genai-reliance-human-agency-collaborative-learning-2026|Wu 與 Lu（2026）]]）。

- **GenAI 使用的分布是一項機構選擇。** [[sun-student-genai-entanglement-literacy-demands-2026|Sun、Dohn 與 Rehm（2026）]]依認識論工作如何在學生與系統之間分配，對 102 項高等教育研究分類，發現助理（Assistant）與促成者（Enabler）兩種糾纏各占 42.16% 而居主導，並把這種偏斜解讀為機構正當性，而非科技能力。

- **歷程證據是有頻道條件的。** [[metacognitive-processes-genai-interaction-logs-2026|Li 與 Liu（2026）]]以 79 位大學生進行一項 GenAI 輔助的教學設計任務，同時對互動紀錄與同步放聲思考編碼，發現較深層的監控證據在放聲思考紀錄中更常見，而較深層的[[regulation|調節]]證據在互動紀錄中更常見，因此單一痕跡都不足以作為[[metacognition|後設認知]]主張的判準。

- **方法與發現同等重要：小組[[student-ai-interaction|AI 互動]]的序列分析。** [[wang-genai-metacognitive-prompting-preconceptions-2026|Wang 等人（2026）]]圍繞 39 個聊天機器人提示，對 595 與 785 句發言編碼，以調整後殘差與 Yule's Q 檢驗滯後一期轉移，再以每個事件為一個個案進行流程探勘。這樣的搭配把 AI 放在某一種小組組成之互動網絡的中心，放在另一種小組組成的單一路徑上，這種差異是提示計數無法顯示的。它是一個範本，用來問 AI 在小組互動網絡中位於何處，而不是它出現了幾次。

## 學習科學與其鄰域的關係

[[design-based-research|設計本位研究]]是這個領域自己發展而非借來的方法：介入在運作中的課堂裡被建構與修訂，其理論理據也隨之修訂，因此一項研究同時產出一個成品與一條設計原則。這就是它與實驗室實驗的區別——實驗室實驗靠固定情境來隔離一個原因——也是這個領域的發現以設計知識、而非以效果量形式出現的原因。[[research-methods-aied|研究方法]]採取另一種切法：它把整套工具——實驗、調查、質性研究、[[benchmark|基準測試]]、回顧、共識方法——當成工具之間的選擇來綜覽，並依每一種工具所能支持的主張之效度來權衡。對這套工具庫的實質性解讀，則是問它對學習確立了什麼，並以「其設計主張能否經得起與學習者的接觸」來評判一種方法。

[[learning-theories|學習理論]]蒐集候選框架——[[behaviorism|行為主義]]、認知主義、[[constructivist|建構主義]]、[[sociocultural-learning|社會文化]]取徑、動機與[[self-regulated-learning|自我調節]]——作為閱讀 AI 的透鏡。學習科學共享這套詞彙，卻不共享那種立場：在這裡，理論是關於機制的主張，設計必須落實它或否證它，而這個領域的地位建立在實證與設計工作之上，而非框架的融貫性。理論提供框架所斷言的內容；學習科學提供框架所累積的證據。

這個領域也建構理論，而不只是檢驗借來的框架：[[theory-development-aied|理論發展]]涵蓋解釋學習者、教師與 AI 系統如何互動的概念工作，也是這個領域自身構念在被測量之前先被論證的地方。它的設計通常被要求產出的是[[transfer-of-learning|遷移]]——能夠撐過習得時的教學系統、學科或任務的知識與技能——這就是為什麼在工具內部測得的增益，被視為比在工具之外測得者更弱的主張。而由於設計過的環境是一種複合介入，把結果歸因於單一成分是這個領域長期存在的測量問題：[[educational-measurement|教育測量]]提供讓這種歸因至少可被爭論的心理計量裝置，這也是為什麼測量問題在這裡很早就出現，而不是事後才來。

[[cognitive-psychology|認知心理學]]是這個領域援引最重的機制層次學科，提供有限的工作記憶、編碼與提取、可分解的知識構件，以及[[student-modeling|學習者建模]]的診斷語言。學習科學使用這些機制卻不化約為它們：其分析單位是一個承載社會、[[motivation|動機]]與情境變項的設計環境，這是實驗室式的記憶解釋所沒有的，而其檢驗是對整個介入進行，而非對孤立的認知效果。

[[pedagogy|教學法]]與[[learning-design|學習設計]]涵蓋實務——該用哪一種教學策略，以及如何把目標、活動與評量排成一套課程。兩者都是學習科學從外部研究的對象，是被描述與評估的客體；這個領域不會告訴教師下一步該伸手拿哪一招，它報告的是這些招式已被證明能做些什麼。學習設計是更近的親戚，因為兩者都產出可被實施與檢驗的東西，但設計者的產出是一門可教的課程，而這個領域的產出是關於設計的一般知識。

這些發現只有在進入教學之後才要緊，而這段旅程要經過三個頁面。[[educational-development|教學專業發展]]是攜帶它們的機構實務——教師發展、標準、政策與[[learner-identity|身分認同]]工作，決定一項經驗證的設計是否真能抵達教室，這就是為什麼這個領域的證據經常領先於機構已經實施的東西。[[teacher-education|師資培育]]是這些知識在教師走進教室之前必須著陸的地方，而[[teacher-role|教師角色]]則是它之後著陸的地方，落在關於何時介入、用哪個工具、何時讓學習者自己來的即時判斷中。三者都不生產學習科學的發現；三者都決定這些發現是否改變實務。

## 對實務的意涵
**給教師**

- 明確地教反面案例。95% 門檻的失敗就是理由：把「正確動作是保留行動」的條件建進練習裡，否則學習者會把它套用到所有地方。
- 不要在一門課裡固定範例—問題比例。內容與處理的交互作用意味著，對程序正確的比例，並不是對概念正確的比例。
- 使用能區辨的練習，搭配指出缺失限制、而非重述規則的回饋。那是在這裡有實測效果量的介入。
- 在你信任自己的精熟判準之前，先檢查它究竟認證了什麼。

**給開發者**

- 不要只憑正確性就結束練習。把「保留行動」的條件建模成一項獨立的技能，否則系統會認證過度概括。
- 讓比例成為一個參數而非常數，因為證據顯示最佳解取決於內容。
- 分別報告你的判準測量的是哪一個構念，以及你的驗證測量的是哪一個構念。

## 常見誤解

- **「高精熟門檻保證學習者能區辨。」** [[deceptive-overgeneralization-adaptive-learning-2026|An、McLaren 與 Stamper（2026）]]以[[intelligent-tutoring|智慧教學系統]]進行了**十一項實驗（N = 192）**，發現**在 95% 精熟門檻下，系統在任何案例要求學習者保留行動之前就結束了練習**，因此缺陷未被偵測到。對行動的精熟並不包含知道何時不該套用它，而門檻認證了錯誤的構念。
- **「範例越多越安全。」** [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit、Koedinger 與 Carvalho（2025）]]把範例—問題比例視為**內容與處理的交互作用**，而在 2×2 實驗中，最佳解**取決於內容**。不存在全球通用的正確比例，因此固定的教學模板是在跟一項交互作用對賭。
- **「修正[[misconceptions|迷思概念]]只是把正確答案告訴學生。」** 短時間的「不得行動」練習搭配指出缺失限制的[[feedback|回饋]]，把誤用率降到 **0.0%-23.1%（Cohen's h 1.70-2.44）**，而對**十三個 K-12 *Decimal Point* 資料集**的次級分析也發現同樣的結構性模式。有效的介入是搭配針對性回饋的區辨練習，而不是以斷言糾正——這正是[[refutation-text|駁斥文本]]研究普遍確立的。
- **「Bloom 層級越高，代表越多[[active-learning|主動學習]]。」** 習得主導了較低層級——**在 Bloom 層級 1 約占活動的 50%**——並**到層級 6 時縮到約 20%**。認知需求與活動類型一起變動，卻不是同一個軸，因此用 Bloom 層級標記一項任務，並不能告訴你學習者會拿它做什麼。
