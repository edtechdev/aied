---
title: 心理學教育
created: "2026-12-09T04:13:18-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/psychology-education"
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
foundations: [ai-literacy, critical-thinking]
pedagogy: [student-ai-interaction]
technology: [generative-ai]
assessment: [assessment-validity]
level: [higher ed, graduate]
confidence: medium
audience: [instructors, curriculum designers, faculty developers]
connected_resources: [integrating-generative-ai-in-psychology-courses]
connected_concepts: [social-sciences-education, humanities-education, ai-literacy, assessment-validity, feedback, self-efficacy, student-ai-interaction]
connected_articles: [richmond-nicholls-genai-psych-feedback-ai-literacies, baudin-ai-generated-mcq-psychology-exams-2025, ai-tutor-statistical-programming-adoption-2026, akkurt-counselor-trainees-chatgpt-simulated-client-2025, armagan-bogatekin-ai-attitudes-psychology-trainees-2026, mental-health-literacy-students-llms-2026, reed-ai-literacy-ethical-judgment-scenarios-2026, critical-genai-use-predictors, hu-psychological-predictors-continued-chatgpt-use-2026, hawkins-feedback-literacy-ai-essay-writing, burke-ai-proliferation-college-students-replication-2026, integrating-generative-ai-in-psychology-courses, bernal-suarez-virtual-patient-suicide-risk-assessment-2026, toffolo-critical-ai-engagement-sotl-2026, li-resistance-feedback-counselor-training-2026, graham-virtual-client-simulation-psychology-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **心理學教育** —— 把心理學當作一門學科來教：導論與方法課程序列、大學主修，以及通往實務的臨床與諮商訓練。在這批文獻中，它的 AI 研究量是所有學科裡最大的，而其中大部分研究根本不研究心理學的[[curriculum-design|課程]]。心理學學生是[[higher-ed|高等教育]]裡最方便的樣本。他們為關於[[motivation|動機]]與回饋的通用研究提供受訪者。較小的一組研究才真正檢視課程本身：某個二年級單元的評量設計、一門統計課裡的[[intelligent-tutoring|AI 家教]]，以及 AI 既是工具又是專業風險的臨床訓練。這個區別很重要，因為「心理學學生以某種方式使用[[generative-ai|生成式 AI]]」這項發現，並不是關於「如何教心理學」的發現。

## 值得思考的問題

- 心理學學生是高等教育裡最容易招募的樣本，因此大多數「[[student-ai-interaction|學生與 AI]]」的研究，其實是關於心理學學生的研究。一份來自參與者池的發現，能告訴你關於你自己課程的什麼，又不能告訴你什麼？
- 一份生成的題庫可以達到可接受的信度標準，卻幾乎只測到記憶層次。對學生拿到的成績而言，哪一件事更重要：分數前後一致，還是題目真的測到這個學位所宣稱的能力？
- R-Tutor 研究在統計課裡提示模型去引導，而不是去給答案。如果家教把答案扣住不給，那麼它教了什麼，是一個有問必答的[[conversational-ai|聊天機器人]]所教不了的？
- 諮商學員曾與一位順從、情緒平淡、文化中立的模擬個案練習。這三項特質裡，哪一項最令你擔心學員第一次接真實個案時的表現，為什麼？
- 臨床訓練是工具變成專業主張、而不只是輔助學習的地方：一個會建議治療方式的系統，等於在對一個人作出判斷。你會把兩者的界線劃在哪裡，而你的學程裡應該由誰來劃？

## 引言

心理學在這批文獻裡的位置很特別。它提供了這個學科的方法、構念與大部分受訪者，同時它教的科目，其核心技能——設計研究、讀懂統計、評判證據——正是生成式 AI 最常被指控抄捷徑的那些技能。這樣的組合，使心理學教育既是 AI 文獻裡記錄最完整的學科，也是作為一門課程被研究得最少的學科之一。

把兩者分開，就是這個學科 AI 問題的全部。關於「教心理學」本身已知的東西，比研究量所暗示的窄得多：大學主修裡的評量設計、統計課程序列裡的一個 AI 家教、AI 以專業問題之姿到來的臨床與諮商訓練，以及關於心理學學生知道什麼、相信什麼的調查證據。把心理學學生當成便利樣本、用來回答關於「一般學生」的問題，這樣的研究並不是關於這個學科的證據，而這個差別每一次都值得說清楚。

## 心理學為何主導這批文獻

有三個條件解釋了這樣的量。心理學系設有參與者池，所以要招募數百位[[undergraduate-education|大學生]]填一份問卷，幾乎不花成本。教學與學習的學術研究在這個學科裡根基穩固，這給了[[teacher-role|講師]]一條發表課程層級成果的路，而醫學與法律主要是透過認證來走這條路。而且這個領域所研究的構念——動機、自我效能、回饋、[[critical-thinking|批判性思考]]——正是 AI 文獻想要測量的同一批構念，這使心理學成為發展與驗證工具的自然場所。

結果是一批「學科是場景、而不是主題」的文獻。一項在五所大學、991 位大學生（其中 300 位是心理學主修）中做的調查，告訴你一般學生如何使用 AI；它不會告訴你，心理學學位是否應該要求一門禁用這項工具的統計課。這兩個問題都值得問，而這個區別的存在，正是為了第二個問題。

## 課程層級的證據

最清楚的課程研究，是一項[[assessment|評量設計]]。[[richmond-nicholls-genai-psych-feedback-ai-literacies|Richmond 與 Nicholls]] 在二年級心理學的「媒體作業」中，以 ChatGPT 取代[[peer-assessment|同儕評量]]；這份作業要求學生把一篇已發表的論文改寫成給一般讀者的新聞稿與影片，而重新設計的重點在於任務要求什麼，而不是工具是否被允許。

評量生成是第二條軸線。[[baudin-ai-generated-mcq-psychology-exams-2025|Baudin]] 讓 ChatGPT-4 為一門實驗心理學課程寫了 80 道選擇題，並以 120 位學生對這些題目跑完整套心理計量程序：內部一致性可接受、重測信度中等、11.25% 的題目鑑別度不佳，布魯姆分布則是 73.75% 記憶、對比 8.75% 分析或評價。這些題目可靠地證明了學生能說出一些名稱，卻對他們能否設計一項研究保持沉默。

統計是第三條，也是證據最強的介入。[[ai-tutor-statistical-programming-adoption-2026|Préau 與同事]]在圖賓根為心理學大學生的一門整學期 R 程式設計課程，部署了一套專為此打造的「R-Tutor」，採預先註冊的[[longitudinal-research|縱貫設計]]，並提示家教去引導而不是給答案。

**一個大學部課程中以查證為重點的重新設計。** Toffolo、Vaassens 與 Hargis（2026）重新設計一門三年級心理學課程的兩份作業，讓學生生成一份學術文本、對照課程讀物查核其來源，並反思他們的使用。在 51 位學生中，自陳的 GenAI 素養從 79.88 上升到 93.76，批判性評估從 19.27 上升到 23.45，而經驗較少的學生總增益更大；這個未設對照的前後測設計無法顯示因果或持久的效果（[[toffolo-critical-ai-engagement-sotl-2026|Toffolo 等人（2026）]]）。

有一本編著用課程、而不是用研究來組織同一個問題。[[integrating-generative-ai-in-psychology-courses|《將生成式 AI 融入心理學課程》]]收錄了心理學教學學會的二十一篇記述，依講師即將要教的課程分組：基礎與跨切面、臨床與諮商，以及包含統計的[[research-methods-aied|研究方法]]。它的章節是實務者報告而不是研究，證據強度也參差不齊，但它們提供了這裡的實驗文獻所不能提供的東西，也就是真的在特定課堂裡跑過的設計。其中有三項承諾反覆出現：先讓學生有階段性的取用權，使他們有東西可以拿來評判工具；要求查證並讓查證看得見；以及把「講師判斷何時不該使用這項工具」本身當成預期的學習成果。

## 臨床與諮商訓練

臨床心理學是 AI 以專業問題、而不是以輔助學習工具的身分進場的地方。這裡的兩項研究正沿著這條線分開：一項談模擬個案對學員做了什麼，一項談學員之間彼此差得多遠。

[[akkurt-counselor-trainees-chatgpt-simulated-client-2025|Akkurt、Maurya 與 Brown]] 用 GPT-4o 作為諮商學員的模擬個案。九份逐字稿加上一場四人的焦點團體，是很薄的證據，但模式很明確：[[simulation|模擬器]]降低了表現焦慮、建立了信心，而那位個案太容易順從、不帶情緒層次、也維持文化中立——正好移除了諮商訓練存在的目的所要練習的那些抗拒與身分動態。

[[armagan-bogatekin-ai-attitudes-psychology-trainees-2026|Armagan-Bogatekin]] 對 286 位心理學學生與心理治療學員在六個領域上建模，並在每一個領域都找到三到四個潛在類別。沒有「平均學員」這種東西：懷疑、學習焦慮、工作焦慮與風險關切各自形成不同的剖面，而這些剖面又隨工具是回饋輔助還是治療建議系統而不同。

第二項模擬個案研究從焦慮轉向評量。[[bernal-suarez-virtual-patient-suicide-risk-assessment-2026|Bernal-Suárez 與 González-Martín（2026）]]讓 21 位應屆畢業生訪談一位 [[llm|LLM]] 病人，並施測哥倫比亞篩檢量表：信心上升了，但有 38.1% 把病人評在高度風險類別之下，而逐字稿編碼把錯誤分成兩類——從未問出口的問題，以及後來被撤回的揭露。

**督導回饋可以用一個微調的開放模型來規模化。** Li、Xie 與 Lan（2026）以專家標註的諮商師回應訓練一個對抵抗有意識的回饋督導模型，並在與在職諮商師進行的隨機三組試驗中測試；完整的結構化回饋改善了督導評定的全部四個實務面向，而單一分數則沒有（[[li-resistance-feedback-counselor-training-2026|Li 等人（2026）]]）。該試驗測試的是在職專業訓練，而非職前課程，且其成果是督導對書面回應的評分，而非當事人成果。

## 心理學學生知道什麼、相信什麼、實際做什麼

學生端的證據是這批文獻裡最大的一塊，也是對這個學科最不具針對性的一塊。

知識與判斷：[[mental-health-literacy-students-llms-2026|Richter 與同事]]讓 150 位心理學學生分類 30 句心理健康陳述，並與四個 LLM 各跑 80 次加以比較；[[reed-ai-literacy-ethical-judgment-scenarios-2026|Reed 與同事]]則檢驗[[ai-literacy|AI 素養]]是否能預測應用層面的[[ethics|倫理]]判斷，對象是 531 位大學生與六則情境短文。

傾向：[[critical-genai-use-predictors|Hefter、Paaßen 與 Berthold]]發現，批判性地使用 GenAI 可由知識預測，而知識分別以[[self-report-measures|自我報告]]與客觀測驗測量。其餘的解釋力來自知識論取向與智識價值觀；[[hu-psychological-predictors-continued-chatgpt-use-2026|Hu]] 發現持續使用由[[trust|信任]]與學業[[self-efficacy|自我效能]]中介，而[[anxiety-and-stress|AI 焦慮]]削弱了第一條連結；[[hawkins-feedback-literacy-ai-essay-writing|Hawkins 與同事]]在一項模擬的 AI 輔助寫作任務中發現，回饋素養是論文成績唯一顯著的預測因子（β = 0.46）。

使用：[[burke-ai-proliferation-college-students-replication-2026|Burke 與同事]]調查五所大學的 991 位大學生，發現大學部的使用率為 81%，最常見的任務是「讀書」取代了「寫作」，而有 30.2% 認為使用 AI 算作弊的學生仍然照用。

上述每一項研究，都是關於「剛好是心理學學生」的學生。這既是這個學科作為研究場域的優勢，也是它作為一批文獻的弱點。

## 研究借用的心理學

教育中的 AI 研究，仰賴一小組遠早於它而建立的心理學理論。把它們點名出來很重要，因為每一個理論對於「工具是否有幫助」都預測了不同的東西。

[[cognitive-offloading|認知卸載]]說，一個移除努力的工具，會連學習一起移除。[[productive-failure|有生產力的失敗]]說，答案之前的掙扎才是教學發生之處。[[scaffolding|鷹架]]說，協助必須被安排、被撤除，而不是單純提供。一項研究可以同時引用這三者，卻設計出一個三者都不滿足的工具——這就是為什麼理論屬於方法章節，而不是引言。

另外三個理論把人與群體帶進視野。[[mindset|心態]]追問能力是否被視為固定，[[belonging|歸屬]]追問學生是否算得上成員，[[theory-of-planned-behavior|計畫行為理論]]追問表態的意圖是否會變成行動。每一個都解釋一種不同的失敗——放棄的學生、退出的學生、說得正確卻做得相反的學生——而沒有哪一個是工具本身的屬性。

這裡最常反覆出現的框架是個體認知類的：[[self-regulated-learning|自我調節學習]]與[[metacognition|後設認知]]、自我效能、用於動機的[[self-determination-theory|自我決定理論]]，以及透過其素養變體出現的[[feedback|回饋]]（[[feedback-literacy|回饋素養]]）。上一節的研究正是這個模式的典型：每一項都從這個家族取一個構念，把它當成機制來測量，再報告路徑往哪個方向走。Akkurt 是例外，也是更有意思的那一個：一個[[situated-learning|情境化]]的設計，學員在其中演練一項實作，而不是習得一個命題。

有兩項限制值得說明。理論通常是被當成框架進口，很少被拿來與對手理論對打，這正是[[theory-development-aied|教育中 AI 的理論發展]]所記錄的弱點。而個體作為分析單位是有爭議的：[[sociocultural-learning|社會文化]]與[[activity-theory-aied|活動理論]]的論述，連同[[distributed-cognition|分散式認知]]，把學習定位在房間裡而不是頭腦裡，這改變了聊天機器人正在做的是什麼事。[[learning-theories|學習理論]]保存了地圖，[[cognitive-psychology|認知心理學]]則保存了這些研究大多預設的機械結構。

當一篇論文說「鷹架」或「批判性思考」時，要問清楚它指的是哪一個理論的版本：同一個詞在每個理論裡做的工作都不一樣。

## 對實務的意涵

- **先決定這個學位是為了什麼，再決定 AI 可以做什麼。** 心理學畢業生需要能評判證據、設計研究、解讀統計。如果這些就是目標成果，那麼評量問題就是：還有哪些任務能提供這些成果的證據。
- **把統計課當成測試案例。** 它在這個學科裡有最強的介入證據（R-Tutor），也最明顯有把 AI 當計算機、而不是當家教的誘惑。
- **用布魯姆層次、而不是信度層次來稽核生成的題庫。** Baudin 的題庫信度良好，卻大多只到記憶。
- **在臨床訓練裡，把工具與界線一起教。** 學員的剖面並不相同，而治療建議型工具所提出的專業身分問題，沒有任何能力訓練能回答。
- **不要把參與者池樣本推論到自己的課程。** 通用發現描述的是學生；你的課程是一項設計決定。

## 常見誤解

- **「心理學學生可以代表一般學生。」** 他們是方便取得的樣本，並不具代表性；使用他們的研究通常也這麼說。
- **「心理學教育裡的 AI 主要關乎臨床工具。」** 研究量最大的一塊是[[writing-education|寫作]]、回饋與讀書習慣；臨床工具是一條小而晚近、且獨立的軸線。
- **「生成的題目只要信度好就能用。」** 有信度卻沒有涵蓋高階成果，產生的是一份把錯的東西測得很準的測驗。
- **「學員不是支持 AI 就是反對 AI。」** 潛在類別證據說的是每個領域有四個以上的剖面，並隨工具而異。
