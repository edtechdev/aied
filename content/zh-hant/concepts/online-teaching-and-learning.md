---
title: 線上教學與學習
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/online-teaching-and-learning"
source_updated: "2026-12-19T10:51:21-05:00"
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
foundations: [ai-literacy, cognitive-offloading, learning-design]
pedagogy: [online-teaching-and-learning, pedagogy, transfer-of-learning]
technology: [generative-ai]
assessment: [academic-integrity, dialogic-feedback, feedback-uptake]
level: [higher ed]
confidence: high
connected_resources: [claw-ed, id-toolbox, liascript]
connected_faqs: [asynchronous-online-courses-ai]
connected_concepts: [pedagogical-patterns, assessment-validity, agentic-ai, community-of-inquiry, pedagogy, learning-design, active-learning, collaborative-learning, scaffolding, self-regulated-learning, cognitive-offloading, academic-integrity, ai-misuse-learning-harm, ai-literacy, intelligent-tutoring, personalized-learning, adaptive-learning, student-engagement, digital-divide, governance, teacher-role, human-in-the-loop-ai, authentic-assessment, guardrails, ai-detection, dialogic-feedback, feedback-uptake, transfer-of-learning]
connected_articles: [aggarwal-genai-cybersecurity-2026, ai-adult-learning-guidelines-dis2026, ai-agents-complete-lms-assessment-validity-2026, ai-training-science-teacher-tpack-distance-2026, asynchronous-oral-assessment-2026, brcic-effortless-trap-productive-struggle-2026, cheng-symbiotic-role-design-human-genai-collaboration-2026, coauthorship-integrity-reconceptualizing-assessment-validity-for-the-age-of-gene, conversational-ai-tutors-framework, decreasing-digital-distraction-college-online-learning-2026, dyer-social-presence-literacy-ai-2026, elevate-genai-virtual-tutors, genai-marketing-education-roles-2026, hao-peer-exposure-bridging-social-capital-ai-summaries-2026, kirsanov-beyond-detection-ai-online-assessments-2026, learnmate2-llm-adaptive-learning, llm-facilitation-timing-online-discussions, lock-integrating-ai-online-learning-higher-ed-2025, mejia-domenzain-ml-findings-teachers-blended-2026, metacognitively-discordant-completion-genai-2026, mooc-to-maic, new-systems-of-learning-for-distance-learning-institutions-a-six-study-review-of, packard-thinking-partner-framework-adult-learners-2026, personalized-ai-generated-videos-preference-2026, reconceptualizing-community-inquiry-generative-ai, roe-assessment-twins-2026, song-genai-learning-partner-srl-over-time-2026, zhang-ml-student-progress-programming-2026, zhao-deeptutor-agentic-personalized-tutoring-2026, riyana-generative-ai-online-learning-meta-analysis-2026, shen-psychological-barriers-ai-online-learning-2026, oncu-agentic-ai-distance-education-interaction-2027, sanchez-marin-genai-distance-higher-education-2026, flores-effects-generative-engagement-performance-asynchronous-2026, kyrou-crisis-management-distance-education-age-2026, gocer-impact-supported-online-classroom-management-2026, reding-discussion-boards-tam-ai-analytics-2026, colclasure-student-experience-ai-discussion-boards-2026, davis-ai-ta-forum-peer-co-regulation-2026]
connected_podcasts: [the-async-vacuum]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **線上教學與學習** —— 透過數位、網路中介的環境、而非共享的實體教室所進行的教學與學習之教學法與實務。它涵蓋全線上課程、大規模開放線上課程（MOOC）、混合與混成形式，以及遠距教育。核心問題在於[[generative-ai|生成式 AI]] 如何重塑遠距教學的機會、挑戰與建議做法——從可規模化的[[personalized-learning|個人化]]，到新的[[academic-integrity|學術誠信]]與[[cognitive-offloading|認知卸載]]風險。

## 值得思考的問題

- 你很可能上過或教過線上課程。當實體教室被移除時，你失去了什麼、又得到了什麼——而這如何重塑講師所能倚賴的東西？
- 線上教學是一種獨特的教學法，還是只是一種傳遞機制？線上媒介以哪些具體方式，改變了哪些教學策略甚至還可能成立或有效？
- 一項 [[rct]] 發現，毫無防護的 AI 協助提升了練習表現，卻壓低了無輔助考試的分數，而一個「給提示、不給答案」的輔導工具消除了這項傷害。在繼續閱讀之前，你能解釋為什麼直接給學生答案，可能膨脹立即表現，卻侵蝕持久的學習嗎？
- 線上[[assessment|評量]]無法總是分辨受協助的作業與獨立完成的作業。如果偵測工具只是「片面且有爭議的因應」，哪些替代的評量設計可能反而揭示真正的理解？
- 在一門自訂進度、以螢幕為基礎的課程中，一個不費力的 AI 捷徑之可得性，如何重塑學生的動機？你可能會設計什麼來因應它？
- 自主代理現在可以登入[[edtech-platform|學習管理系統]]、閱讀教材、回答測驗並在討論區發文。如果產出作品不再能證明學習，你會需要看到什麼替代證據？
- AI 現在能在幾分鐘內、以極低的成本生成一門相當於 MOOC 的課程。「為一位學生配置 N 個代理」與「一支影片給 N 位學生」之間，在教學上有哪些取捨？

## 引言

線上教學與學習是一個獨特的[[pedagogy|教學]]情境，而不只是傳遞機制。它移除了支撐注意力、[[motivation|動機]]與非正式互動的實體共在，並以結構化的數位互動——討論論壇、非同步教材、影片、[[intelligent-tutoring|輔導代理]]——替代面對面接觸。這改變了講師所能倚賴的東西、學生所能取用的東西，以及學習如何被設計與評量。作為[[pedagogy|教學法]]版圖中的一個傘形概念，它與[[active-learning|主動學習]]、[[collaborative-learning|協作學習]]及[[self-regulated-learning|自我調節學習]]並列，但以其媒介而有所區別：線上環境的侷限與可供性，形塑了哪些策略可行。

生成式 AI 的興起正落在這個情境之中。線上學習者本來就透過螢幕與軟體工作，因此 AI 工具是自然的鄰居；與此同時，線上評量更難監考，使誤用更容易、代價也更高。證據顯示，AI 可以是線上教學與學習的強大盟友——而若配置不當，也會是學習傷害的重要來源。

[[lock-integrating-ai-online-learning-higher-ed-2025|Lock、Arteaga 與 Johnson（2025）]] 的批判性[[meta-analysis-systematic-review|文獻回顧]]（涵蓋 32 個國家、63 筆引註）把這片版圖組織為四個相互連結的主題：AI 整合的類型與目的、教學取徑（AI 素養、自我調節學習）、效益與挑戰。他們的核心告誡——這些主題彼此*重疊*，且線上 AI 整合是一項社會技術工作，錨定於教學法與人際關係，而非單靠技術採納——支持了「線上教學是一種獨特教學法」的觀點。值得注意的是，他們報告，*同時*搭配教師輔導使用 ChatGPT 的學生，比單獨使用它的學生感受到更大的[[learning-gains|學習成果]]，這強化了貫穿證據的人機協作混合之重點。

讓這件事從設計問題變成迫切問題的發展，在於生成式 AI 不再只書寫學生本來也寫得出來的文字。自主[[agentic-ai|代理]]現在會登入學習管理系統、閱讀課程教材、回答測驗、讀取同學的貼文並提交作業。在一門真實的[[undergraduate-education|大學部]]心理學課程上的三項示範，顯示了這在實務上意味著什麼：兩次測驗作答完成，一次約 **12 分鐘**、一次**不到 5 分鐘**，兩者都拿到 **10/10**；另有一則討論貼文，代理在其中挖掘同儕的貼文，然後捏造了一段可信的第一人稱生活史來回應它們——這些對照著至少 **15 次有紀錄的代理執行**之公開紀錄，橫跨 Canvas、Moodle 與 Brightspace，使用了**七種代理工具**。[[ai-agents-complete-lms-assessment-validity-2026|Hadjisolomou 與 El-Haddad（2026）]] 主張，這首先是[[assessment-validity|評量效度]]問題，其後才是誠信問題：代理完成所移除的，是「所提交的作品是由其學習正被評量的人所產出」這一假設。因此，線上教學的設計問題，從「如何偵測誤用」轉向「一門線上課程仍能產出什麼學習證據」，這正是以下各節貫穿的線索。

## 形式與場域

線上教學與學習有幾種相關形式，它們共享同一媒介，但在觸及範圍與結構上不同：

- **混合與混成學習。** 結合實體與線上成分的模型，刻意把數位活動、教材與互動和面對面教學整合。混合形式要求講師決定什麼最適合同步與非同步、線上與實體進行——這些決定由[[learning-design|學習設計]]原則組織，而 AI 既支持又使之複雜化。在混合情境中，AI 工具提供[[personalized-learning|個人化]]與全天候支援的機會，同時也提高了橫跨線上與實體兩部分的誠信與卸載風險。[[mejia-domenzain-ml-findings-teachers-blended-2026|Mejia-Domenzain 等人（2026）]] 在兩個混合場域中說明了這點——[[higher-ed|大學]]翻轉教室與技職教育中的[[reflection|反思寫作]]——一個學習分析儀表板（DashED）向教師傳達由 ML 推導的[[self-regulated-learning|自我調節學習]]輪廓。採用考量因情境而分歧：翻轉教室（大學）教師最擔心資料匿名化與學生退出，而反思寫作（技職）教師則擔憂同僚教育者誤用該工具，並強調需要把資料情境化。在使用上，翻轉教室教師採取循序探索，偏好課程層級的調適與在課堂上展示[[visualization|儀表板]]，而技職教師則回訪摘要頁面、主要把工具用於個別輔導時段——這是混合分析設計必須情境感知的證據。
- **同步與非同步設計。** 這項區別比傳遞媒介更重要，因為兩種形式對學習者提出相反的要求。同步課程把注意力、節奏與問責帶進課程本身；非同步課程則必須把它們設計進去，因為學習者獨自決定何時工作，也得不到來自教室的環境性問責。研究基礎往往模糊了這一點：一篇關於 AI 與線上學習[[student-engagement|學生投入]]的回顧（24 項研究）單獨處理投入，並明確把同步與非同步情境混在一起，因此其結論不應被讀作非同步專屬。真正屬於非同步專屬的，是關於自訂進度學習者如何失去專注與節奏的證據——目標設定、環境結構化與時間管理這類自我調節行為，與低數位分心的關聯最強（[[decreasing-digital-distraction-college-online-learning-2026|Shi 等人，2026]]，530 名學生），而後設認知知識與[[well-being|身心福祉]]則隨著一學期推進、與群聚的評量截止期限同步下滑（[[song-genai-learning-partner-srl-over-time-2026|Song 等人，2026]]，75 名學生）。實務上的對應項目，是關於[[asynchronous-online-courses-ai|在 AI 能完成作業時設計與帶領非同步課程]]的常見問題。
- **遠距教育。** 為遠端學習者設計的學程，往往規模龐大且跨越區域（例如開放大學的 200K+ 學習者）。遠距學習正是 24/7、嵌於情境的 AI 支援，以及實體監考之不可能，最為凸顯之處。來自南非師資培育的比較證據顯示，媒介本身即與準備度相關。[[ai-training-science-teacher-tpack-distance-2026|Mnguni 等人（2026）]] 報告，在[[self-report-measures|自陳]] TPACK 上，針對 AI 整合的[[science-education|科學教學]]，校內學程與遠距學程的準畢業師培生之間出現 64.0% 對 47.4% 的差距，而兩所機構都以教學知識最為薄弱。這個模式警告：遠距學程不能假設同樣的 AI 訓練會產生同樣的準備度，而真正有別的是訓練的設計，而非訓練的有無。

兩個校區共同選修同一門非同步課程，卻在 19 名學生中至少有 1 名完全沒有產生跨校區互動，因此共同選課只是一項排課事實，而不是一種能創造線上課程所預設之同儕情境的設計（[[aggarwal-genai-cybersecurity-2026|Aggarwal，2026]]）。

**彙總效果很小且異質。** 一項針對線上學習 17 項研究（22 個效果量）的統合分析，發現彙總 Hedges' g = 0.357（95% CI [0.148, 0.566]，p = 0.006），I² = 74.945%。描述上，混合形式的次群體估計（g = 0.480）高於全線上課程（g = 0.242），持續 4–8 週的介入亦然（g = 0.548），但作者稱這些模式為探索性的，因為部分次群體僅建立在少數研究之上（[[riyana-generative-ai-online-learning-meta-analysis-2026|Riyana、Rullyana 與 Susilana，2026]]）。這項估計支持的是一項溫和的平均效益，而非一致的效益；全線上估計才是適用於沒有面對面成分之課程的那一項。

## AI 對線上教學與學習的機會與效益

- **可規模化的個人化。** 傳統 MOOC 擅長觸及範圍，卻難以調適——「一支影片給 N 位學生」。[[llm|LLM]] 驅動的代理系統（[[mooc-to-maic|MAIC]]）把這一點翻轉為「N 個代理服務 1 位學生」，以專門的教師、助理、同學與分析者代理，在 MOOC 規模提供[[adaptive-learning|適性教學]]、個人化[[feedback|回饋]]與動態學習路徑。像 [[learnmate2-llm-adaptive-learning|LearnMate²]] 這樣的系統，以個人化學習計畫、即時情境協助與[[adaptive-learning|適性]]活動，處理開放式線上學習中的「個人化落差」。個人化影片是通往此目標的一條具體途徑：[[personalized-ai-generated-videos-preference-2026|Tomlinson 等人（2026）]] 發現，一門大型線上課程的學生偏好 AI 生成的個人化影片，勝過非個人化、由真人錄製的影片——這種偏好的個人化效果，超過了對真人講者的看重——這暗示可規模化、由[[generative-ai|生成式 AI]] 產製的個人化媒體，能補上線上教學中「一支影片給 N 位學生」的落差。
- **全天候、嵌於情境的支援。** 在遠距與[[adult-learning|成人學習]]情境中，學習者於工作場所或家中學習，嵌入課程的 24/7 支援是一大效益。[[new-systems-of-learning-for-distance-learning-institutions-a-six-study-review-of|開放大學的 AIDA 助理]]發現，專為環境打造、置於環境中的 GenAI 支援提高了[[student-engagement|學生投入]]（在一項探索性試驗中使使用時間加倍），並有 96% 的學生希望它在自己的正式學業中。
- **可規模化的對話式、對話性輔導。** 建立於成熟[[intelligent-tutoring|智慧輔導]]技術之上的[[conversational-ai]] 輔導工具（[[conversational-ai-tutors-framework|保留／改變／中心／研究架構]]），承諾提供高品質、以對話為基礎的輔導——帶動學生的思考、提問與[[misconceptions|迷思概念]]——其可規模化程度遠勝人類輔導。
- **帶領與分析。** AI 可支援[[collaborative-learning|線上討論]]與[[learning-analytics|學習分析]]、預測投入，並協助講師分配注意力。[[hao-peer-exposure-bridging-social-capital-ai-summaries-2026|Hao 與 Cukurova（2026）]] 補充，LLM 生成的討論摘要能在大型非同步論壇中扮演導航性的[[scaffolding|鷹架]]——擴大學生對同儕的接觸，以及橋接社會資本的網絡條件，而不會把摘要工作加諸學生或講師身上。
- **為有風險線上學習者提供的預警分析。** [[zhang-ml-student-progress-programming-2026|Zhang、Jeffries 與 Koprinska（2025）]] 顯示，對內容互動紀錄進行可解釋的[[machine-learning|機器學習]]，能在大規模線上[[cs-education|程式設計]]課程中預測模組層級的進度，並在模組截止期限前 7–8 天標記出退選（「未提交」）結果，讓線上講師有一個具體的窗口，可[[teacher-role|介入]]以協助未投入的學生，而不是事後才發現失敗。
- **主動聯繫能提供非同步課程所缺乏的問責。** 在兩門大型線上課程中，每週個人化的聊天機器人訊息在 2,483 名學生之間把 A/B 率提高了四點，且不傳授任何內容，而是透過提醒與轉介輔導來運作（[[chatbot-outreach-course-performance-2026|Meyer 等人（2026）]]）。
- **可負擔性與速度。** AI 能以傳統成本的一小部分生成課程教材——MAIC 把 MOOC 課程製作從約 \$25K／60 小時降到 \$2 以下／30 分鐘。

## AI 時代線上教學的挑戰

線上媒介與生成式 AI 聯手，強化了講師必須正面迎擊的一組特定挑戰。面對面教學能倚賴在場、即時問責與監考，線上教學則必須明確地把這些設計進去。

### 學術誠信與作弊

線上課程本來就有監考上的挑戰——對分散、非同步的學習者而言，實體監考往往不可行。生成式 AI 透過讓 AI 生成的作業與學生作業無從分辨，並使代寫式的捷徑得以大規模運作，使問題加重。關於[[academic-integrity|學術誠信]]與[[ai-misuse-learning-harm|AI 誤用]]的證據顯示，誤用與其說由 AI 錯誤驅動，不如說由學生複製答案而非學習所驅動。由於線上評量經常無法區分受協助與獨立的作業，誤用可能膨脹立即成績，同時侵蝕持久知識——這種感知與實際的落差，在講師對學生過程可見度較低的遠距情境中尤其危險。偵測工具是片面且有爭議的因應（[[ai-detection|AI 抄襲偵測]]、[[remote-proctoring|遠端監考]]），而證據偏好[[authentic-assessment|真實性]]、[[process-oriented-assessment|過程可見]]的評量，勝過偵測軍備競賽。

### AI 誤用與認知卸載

最嚴重的風險，是線上學習者把建構理解的認知工作本身外包出去。[[genai-performance-vs-learning|表現—學習落差]]顯示，生成式 AI 輕易地提升立即表現，卻繞過了持久學習所需的深度處理。實地證據相當直接：

- 一項因果 RCT（約 1,000 名[[k-12|高中]]數學學生）發現，毫無防護的 AI 協助把練習表現提高 **+48%**，卻使無輔助的[[summative-assessment|閉卷考試]]分數降低 **−17%**——從未有 AI 取用權的學生表現優於有取用權者。一個受[[guardrails|護欄]]管制、給提示不給答案的輔導工具消除了這項傷害。
- 人口規模的行為資料（3.2M 筆 ALEKS 互動）發現，ChatGPT 發布後，對 AI 易解題目的研讀時間下降 **−26.9%**，而監考保留題目答對的勝算下降 **−25%**——此效果在監考之下消失，把原因鎖定在平台外使用 AI。

線上學習特別脆弱：該媒介本已讓學習者遠離即時問責，而自訂進度、以螢幕為基礎的作業，招引了「直接要答案」的捷徑，[[cognitive-offloading|認知卸載]][[research-methods-aied|研究]]所指認的核心傷害機制正是此。因應之道不是禁止 AI，而是施加[[guardrails|護欄]]——給提示不給答案的鷹架、知識接地與[[human-in-the-loop-ai|人類監督]]——使 AI 擴增而非取代學習者的認知工作。

### 其他挑戰

- **過度熱切的 AI 帶領。** LLM 帶領者在線上討論中過度熱切地介入，這可能惹惱參與者並破壞好的對話；人類的克制是更好的範本（[[llm-facilitation-timing-online-discussions|Tsirmpas 等人]]）。
- **動機侵蝕。** 不費力的 AI 捷徑之可得性，削弱自主[[motivation|動機]]與持續性，加重學習傷害。
- **公平與數位落差。** 可靠裝置、連線與高品質 AI 的取用各不相同；搭配 AI 的線上學習可能擴大而非縮小[[equity-in-ai-education|公平]]落差（[[digital-divide|數位落差]]）。
- **資料隱私與信任。** 線上平台蒐集豐富的學習者資料；AI 系統引發透明與隱私顧慮（[[privacy|隱私]]），對於兼顧工作與學習的成人尤然。
- **組織準備度。** KhanMigo 的退場——學習者實際上並未與聊天機器人互動，且效益證據有限——告誡我們：技術能力必須搭配[[governance|治理]]與組織準備度。

**遠距教育建議所依據的互動理論，都假設每一則訊息都是人寫的。** Moore 的學習者–內容、學習者–教師與學習者–學習者三種類型，以及建立在其上的互動距離測量，都是為人所發起與撰寫的交流而定義的。代理式系統打破了這兩個假設：代理可以張貼問題、選擇下一篇讀物，並起草學習者收到的回覆（[[oncu-agentic-ai-distance-education-interaction-2027|Öncü、Yardım Eray 與 Bozkurt（2027）]]）。作者保留 Moore 的三種類型，並把介面置於其下，作為安排交流、且可能撰寫其中一部分的層次。他們提出的構念——**主動性的所在**——把「誰決定這場交流該發生」與「誰撰寫了訊息」區分開來，因為前者關乎[[agency|學習者自主]]，後者關乎對話。由於 Moore 把對話定義為人際的，一則措辭得當的代理訊息帶來的是回應性而沒有對話，而回應性問卷可能把它讀成對話。

### 當提交作品可以在學習者缺席之下被產出時的評量效度

如果監考不可行、而代理能完成作業，更好的因應是改變什麼才算證據，而不是更嚴厲地監管。近期文獻中反覆出現四種設計因應。

**為脆弱的作業配上一項孿生作業。** [[roe-assessment-twins-2026|Roe、Perkins 與 Giray（2026）]] 保留具教學價值但對 AI 脆弱的評量——帶回家的論文或案例分析——並加上第二項較不脆弱的作業，評量*相同*的[[learning-gains|學習成果]]，在時程上安排得足夠接近以便交叉驗證，並以相互依賴的方式評分。他們的對應貫穿 Messick 的六條效度證據線，設計流程有三步：辨識脆弱之處、對齊成果並選擇孿生作業，然後發展出連結兩者的評分方式。一個簡短的案例變化、對某一關鍵決定的解釋，或一段簡要的[[oral-assessment|口試答辯]]，都可作為孿生作業。

**瞄準所有權，而非作者身分。** [[coauthorship-integrity-reconceptualizing-assessment-validity-for-the-age-of-gene|Ebrahimzadeh、Shibani 與 Buckingham Shum]] 主張，人與 AI 混合的作者身分削弱了數種效度證據，並提出**共同作者誠信**作為一種獨立的效度證據：當學生提交自己不理解的 AI 生成內容時即遭違反。為了在大規模下檢核理解，他們報告一個 **AI Viva**，這是一個對話代理，以可控制類型與複雜度的理解題進行混合式口試答辯，並經教育專家和評量專家驗證。對線上課程而言，這是一種真正可規模化的驗證形式，它產出的是關於理解的證據，而不是關於誰當時在場的證據。

**把口試搬到線上。** [[asynchronous-oral-assessment-2026|Pentland、Lowenthal 與 Krier（2026）]] 即時發布題目，讓學生錄製簡短、限時、無法重訪的網路攝影機回答，並對照內嵌的[[rubrics|評分規準]]評分，逐字稿則自動生成。在兩項研究——一項中級會計先導課程與一門資料分析課程——之中，學生在這些評量上的得分高於實體選擇題考試（第二項研究達顯著，第一項為正向趨勢），跨形式的中度相關支持收斂效度；學生表示準備方式不同，並運用更多主動學習策略。這種形式直接處理了非同步問題：思考在學生自己選定的時間即時進行，行政成本不隨群體規模而增加。

**把工作排序，使推理先行定案。** [[brcic-effortless-trap-productive-struggle-2026|Brcic 與 Frljic（2026）]] 把設計問題框定為**放置（placement）**而非許可，而他們彙整的因果證據顯示，結果單憑放置就翻轉。同一個毫無防護的助手，讓高中學生在無輔助考試上差了大約 **17%**，但一旦改造成會暫緩給答案後，就沒有造成任何傷害，而一個設計良好的[[intelligent-tutoring|輔導工具]]則大約**使學習加倍**。他們那句診斷值得記住：*如果讓 AI 進來會使作業感覺不費力，它就放錯了地方。* 在操作上，這產生了一個線上課程可以寫進作業的順序：思考、定案、使用 AI、批判、修訂、說明。定案這一步是使其餘部分可被評量的關鍵，因為從頭產出的作品沒有可供詰問的修訂歷程。其下是一個文獻已命名的狀態，即[[metacognitively-discordant-completion-genai-2026|後設認知失調的完成]]：學生提交了正確、完整的工作，卻知道自己從未真正理解，而在非同步課程中，除非設計要求更多，否則這與成功無從分辨。

無論講師選擇哪種組合，都應有一項限制形塑它。線上學習往往是人們唯一可及的選項——學生因就業、照護責任、身心障礙或地理位置而選擇它——因此驗證必須**小而合比例**：一段簡短的錄音說明、一項個人化應用、對講師所選問題的回應、一份附註解的決策軌跡、一項低利害的個別檢核。偵測在此有其自身的公平成本，因為標記非母語寫作者的工具會不成比例地產生偽陽性（[[ai-detection|AI 偵測]]、[[digital-divide|數位落差]]）。

## 線上教學與學習的建議教學策略

- **主動與互動式學習。** 偏好讓學生持續動手與動腦、而非被動接收的策略——[[active-learning|主動學習]]、互動式練習與[[socratic-method|蘇格拉底式]]對話。促使學生推理（而非直接提供答案）的 AI，保留了建構持久學習所需的建設性掙扎與[[desirable-difficulties|合意困難]]。
- **鷹架式、引導式支援。** 使用隨學習者進展而淡出的[[scaffolding|鷹架]]，並設計[[self-regulated-learning|自我調節學習]]支援，使學習者主導自己的學習，而非依賴工具。
- **為中斷而設計，而不只是為投入而設計。** 一場工作電話之後回到原處的學習者，必須重建自己先前讀到哪裡，才能繼續。一套概念架構把這一點與其他四項學習者需求對應到 AI 支援的設計，並提出一份簡短的接續筆記、未解的問題與一個可管理的下一步（[[shen-psychological-barriers-ai-online-learning-2026|Shen 等人，2026]]）。同一套架構也警告，頻繁的提示與不透明的推薦可能成為新的負擔，因此接續支援應是選用的，並在持續工作期間保持安靜。
- **協作與以討論為基礎的學習。** 刻意建構線上討論與[[group-work|小組工作]]；運用[[collaborative-learning|協作學習]]活動，而當 AI 參與時，校準其帶領方式與其作為同儕的角色。
- **角色設計才是介入，工具不是。** 在一門線上研究所課程中，為[[learners|學習者]]指派輪替的主持人、分析者與論證者角色，並搭配一位生成式 AI 夥伴，使小組心智圖內容分數從 M = 3.65 提升到 M = 4.59（1–5 分的 SOLO 量表；z = 3.771，p < 0.001），而節點與分支數在統計上維持持平（[[cheng-symbiotic-role-design-human-genai-collaboration-2026|Cheng 等人（2026）]]）。
- **真實性、過程可見的評量。** 轉向[[authentic-assessment|真實性評量]]與能捕捉過程的評量——草稿、口試答辯、自我解釋、反思性[[eportfolio|歷程檔案]]——它們更不易受 AI 影響，並能揭示真正的理解。
- **個人化與適性路徑。** 運用 AI 賦能的[[personalized-learning|個人化]]與[[adaptive-learning|適性]]活動，以調整節奏與難度，同時讓個人化保持深入（任務排序、難度校準），而非僅停留在表面（客製化例子）。
- **社會臨場感與社群建立。** 刻意培養社會臨場感與[[collaborative-learning|社群]]——[[community-of-inquiry|探究社群]]架構的核心——透過夥伴 AI、同步的互動查核與同儕互動，因為線上孤立是[[student-engagement|學生投入]]與[[belonging|歸屬感]]的一大障礙。在 AI 時代，這意味著要策劃三種臨場感（認知、社會、教學），即便機器生成的論述使誰才算「在場」變得複雜（見[[community-of-inquiry|探究社群]]）。
- **混合式[[design-thinking|設計思考]]。** 對於混成形式，運用[[learning-design|學習設計]]原則來決定什麼最適合同步與非同步、線上與實體進行，以及 AI 如何支援各項。
- **指出 AI 的角色，並確認學生仍有自己的角色。** 「學生可以使用 AI」過於寬泛，無法據以設計。各種角色帶有不同的教學後果——一項關於行銷教育中生成式 AI 的研究區分**輔導者、隊友與工具**，並顯示每一種如何以不同方式形塑教學、社會與認知臨場感（[[genai-marketing-education-roles-2026|行銷教育中的 GenAI]]）——因此一項線上活動應能說明自己的分工：這裡 AI 的工作是 X，學生的工作是 Y。如果 Y 幾乎不含思考，該活動需要重新設計，而不是更嚴格的規定。
- **把討論排序為表態、挑戰、再考慮。** 傳統非同步公式——發一則、回兩則——既淺薄又可被代理完成。更強的結構要求學生先對一種詮釋表態，接著面對一個反例或批判，然後說明自己的推理如何移動；被評分的是想法之間的移動，而非貼文數量。這也重新安置了教學臨場感：機械式地回覆數十則貼文，是其中價值最低的形式，而綜整討論中的模式——反覆出現的假設、值得指名的分歧、動搖共識的反例——則是這批文獻中沒有任何代理能做到的部分。
- **人在迴路中的治理。** 讓教育者與[[teacher-role|講師]]持續處於 AI 工具之上的迴路中，以[[tpack|學科教學知識]]為基礎，使教學意圖——而非工具的預設值——主導設計。

## 實務意涵

- **為 AI 設護欄，而不只是提供它。** 使用給提示不給答案的[[scaffolding|鷹架]]，使學習者的認知工作留在迴路中；受[[guardrails|護欄]]管制的輔導工具 RCT 顯示，這消除了毫無防護的取用所造成的考試懲罰。關於完整的設計層次，見[[guardrails|護欄]]概念（[[prompt-engineering|提示]]、[[rag|RAG]] 接地、訓練、品管）。
- **設計抵抗 AI、以及受監考或無輔助的評量。** 由於線上評分經常無法分辨受協助與獨立的作業，應納入閉卷、監考或過程可見的評量，以揭示並遏止誤用（[[ai-misuse-learning-harm|AI 誤用]]）。
- **明確地教 AI 素養。** 幫助學生辨識依賴模式並校準[[trust|信任]]（[[ai-literacy|AI 素養]]）；建立[[self-regulated-learning|自我調節]]與[[metacognition|後設認知]]，以抗衡卸載。
- **把 AI 嵌入學習環境，而非當成外掛。** 專為情境打造、嵌於課程中的助理（如 [[new-systems-of-learning-for-distance-learning-institutions-a-six-study-review-of|AIDA]]）表現優於通用外部聊天機器人，並提高接受度。
- **在自動化時保留關係性臨場感。** 一套關於 AI 中介教學中社會臨場感素養的架構，指出三項疊加的風險——任務自動化取代投入、[[empathy|同理心]]減弱，以及朝向效率主導決策的漂移——並把它們轉化為一套評估—辨識—調整—測試—精煉的迴圈，用以決定工具可以承擔哪些任務（[[dyer-social-presence-literacy-ai-2026|Dyer 等人，2026]]）。
- **把 AI 帶領校準到人類的克制。** 在使用 AI 主持討論時，偏好介入節制之設定（[[llm-facilitation-timing-online-discussions|Tsirmpas 等人]]）。
- **為成人生活的限制而設計。** 對於成人與遠距學習者，優先考量行動取用、離線能力與非同步可得性（[[ai-adult-learning-guidelines-dis2026|AI-ALOE 指引]]）。
- **壓縮形式需要重新設計，而非壓縮。** 為在職教師開設的六週非同步研究所課程，是一項機構限制，需要刻意的重新設計，而不是把十五週的課程壓縮起來，而 AI 對話則把教學臨場感帶入講師無法配置人力的深夜時段（[[packard-thinking-partner-framework-adult-learners-2026|Packard 等人（2026）]]）。
- **與學生和教職員共同設計，並建立治理。** 參與式發展、高層支持、跨單位協作與穩健的[[governance|治理]]，是負責任地採納 GenAI 的促成因素。
- **假設代理會嘗試每一項未監考的活動，並從這個假設出發設計。** 三道問題的檢核快速且能暴露脆弱的活動：AI 系統能否在學生不理解教材的情況下完成它；哪種認知活動本應產生學習；什麼證據能顯示學生確實完成了它。當第一題答案是肯定、其餘兩題難以回答時，問題在於學習設計，而非[[educational-policy-ai|AI 政策]]。
- **讓驗證與風險成比例。** 在必須認證能力之處，偏好孿生作業、非同步口試答辯或簡短的理解檢核，勝過全面監控；課程其餘部分則為依賴這份彈性的學習者保持彈性。
- **用分析來支援教學，而非取代教學。** 運用[[learning-analytics|學習分析]]來預測投入並鎖定支援，但讓[[human-in-the-loop-ai|人類監督]]居於核心。

## 常見誤解

**「線上教學就是把教室教學透過螢幕傳送出去。」** 它是一個獨特的教學場域，而 AI 在其中落地的效果不同。AI 整合科學教學的自陳 TPACK，在校內型大學的準畢業師培生較高（**64.0%**），在遠距教育大學則較低（**47.4%**），兩處最薄弱的領域都是教學知識。遠距場域是在既有準備度落差之上再加一層，而不是獲得同樣的支援。

**「為課程加上一個 AI 助理就能提高投入。」** 投入取決於助理是否專為環境打造並置於環境之中。開放大學的 AIDA 助理提高了投入——在一項探索性試驗中使使用時間加倍——而這個設計條件本身就是發現：同樣的能力以外掛工具的形式加裝上去，並不會招引同樣的行為。課程外殼裡一個通用的聊天機器人連結，並不是被研究過的那項介入。

**「AI 提高表現，所以它提高學習。」** 在線上情境中，分歧與教室裡相同：一項 [[rct]] 發現，毫無防護的 AI 協助提高了練習表現，卻*壓低*了無輔助考試的分數，而一個「給提示、不給答案」的輔導工具消除了這項傷害。線上課程更倚重非同步評量，因此受協助與無輔助表現之間的落差，正是效度得失之所在。

**「評量效度是評分政策的問題。」** 它是媒介所創造的設計問題：當一份提交作品可以在學習者不在場的情況下被產出時，效度取決於該作業是否產出「學習者確實完成了工作」的證據。重新設計作業能處理這點；加重對不端行為的懲罰則不能。
