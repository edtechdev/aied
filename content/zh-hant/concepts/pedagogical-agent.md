---
title: 教學代理
created: "2026-12-09T04:44:03-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/pedagogical-agent"
source_updated: "2026-12-18T09:44:42-05:00"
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
connected_faqs: [ai-agents-support-students-instructors]
type: concept
pedagogy: [scaffolding, student-ai-interaction]
technology: [generative-ai, intelligent-tutoring, llm, personalized-learning]
discipline: [stem education]
audience: [learners]
level: [higher ed, k 12]
confidence: medium
connected_concepts: [learning-gains, pedagogical-safety, agentic-ai, ai-education, intelligent-tutoring, scaffolding, metacognition, feedback, collaborative-learning, llm, generative-ai, student-experience, knowledge-tracing, self-regulated-learning, human-in-the-loop-ai, cognitive-offloading, benchmark, ai-ed-evaluation, socratic-method, teacher-role, ai-avatars-and-synthetic-instructors]
connected_articles: [jaldi-neurosymbolic-ai-education-2025, wang-teacher-student-centered-agents-physics-2026, aclime-pedagogical-agents-extended-reality-2026, face-value-how-avatar-identity-shapes-epistemic-trust-in-ai-mediated-learning, ai-student-engagement-online-learning-review-2025, ai-generated-interactive-fiction-education-2026, embodied-inquiry-ai-facilitator-physics-2026, niari-ai-pedagogical-mediator-collaborative-learning, adversarial-stress-testing-role-playing-agents, teaching-monster-pck-benchmark-2026, structrag-diagram-reasoning-ai-tutoring, chen-teacharena-language-agents-realistic-teaching-2026, mooc-to-maic, rethinking-scaffolding-llm-tutors, lecturaagents-multi-agent-teaching, robot-assisted-language-learning-meta-analysis-2026, measuring-llm-tutors-teach-vs-solve, golrang-propact-pair-programming-2026, conversational-ai-tutors-framework, instructional-agents-multi-agent-course-gen, stanford-evidence-base-ai-k12-2026, paratutor-parent-child-tutoring, agents-that-teach-incidental-learning, ai-tutor-authoring-promptdecipher, educasim-cs1-instructional-practice, conversational-ai-agents-umbrella-review-2026, conversational-agents-novice-programmers-scoping-2025, ba-ai-agents-cscl-review-2026, kim-ai-productive-failure-adult-2026, preferred-scaffolding-ai-mathematical-modeling, llm-adaptive-programming-error-explanations-2026, liao-role-adaptive-ai-companion-book-talk-2026, ethics-training-agents-group-ethics-discussion-2026, teachers-configure-educational-chatbots-2026, agent-type-feedback-style-self-directed-learning-2026, anagnostopoulou-ai-companion-stem-self-efficacy-2026, kozachek-orchestrating-scaffolding-agents-2026, roberts-triggers-regulation-agent-supported-collaborative-learning-2026, koirala-llm-creativity-knowledge-scoping-2026, he-metateacher-lite-efl-agents-2026, gutierrez-genai-pedagogical-agent-esd-scoping-review-2026, aref-designed-to-fail-agent-usability-typology-2026, liu-genai-agents-education-systematic-review-2026, yan-tacit-regulation-ai-peer-personas-2027, cai-eduagent-visual-feedback-python-2026, ntagka-embodied-ai-gamified-3d-education-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **教學代理** —— 嵌入學習環境、透過對話與學生互動以引導其思考的 AI 系統。它運用提問、提示與回饋等教學策略，而非只是提供答案。

> **綜合**：[[pedagogy|教學]]代理是嵌入學習環境的 AI 驅動對話介面，運用教學策略（引出、講述、鷹架）來支持[[student-engagement|學習者投入]]、[[reflection|反思]]與後設認知。設計差異很大，從單純的資訊提供者，到能依學習者狀態調適的互動對話夥伴。

## 值得思考的問題

- 想想某次聊天機器人或家教給了你一個完美的答案，卻沒讓你多懂一點。是什麼讓 AI 真正「教」，而不只是「解」——而為什麼一項基準分數可能抓不到這個差別？
- 一個答得好的模型，並不因此就是教得好的模型。這對「以回答問題的能力來評估 AI 家教」這件事，告訴了你什麼？
- 有些設計賦予 AI 不同的角色——教師、同學、導師——甚至讓家長保持在核心位置（如 ParaTutor）。依你的經驗，給代理一個明確的角色，會改變[[learners|學習者]]與它互動的方式嗎？
- 當代理的目標與學習者自身的目標衝突時，真實學生往往會「繞過」聊天機器人的教學框架。為什麼學習者可能理性地忽略良好的鷹架？而這對「只要我們做出來，他們就會投入」這種假設意味著什麼？
- 你比較想跟一個直接告訴你事情的 AI 學習、跟一個會問你問題的 AI 學習，還是跟一個調解小組討論的 AI 學習？你的偏好如何形塑你認為「教學代理」應該是什麼？
- 從單純的資訊提供者，到一群編排整門課程的專責代理——你認為對話式 AI 家教的價值（與風險）究竟在哪裡？

## 引言

教學代理是學習系統中的互動式 AI 元件，透過對話、提問或提示讓學習者參與，以支持認知與[[metacognition|後設認知]]歷程。與被動的[[visualization|儀表板]]或靜態回饋不同，教學代理採用有證據基礎的教學策略——例如先引出學習者的自我[[assessment|評量]]，再提供[[feedback|回饋]]，或透過蘇格拉底式對話，以[[scaffolding|鷹架]]支持[[problem-solving|問題解決]]。這個傘形概念如今涵蓋的範圍，從單一對話式[[intelligent-tutoring|智慧家教]]，到一群角色專責的[[agentic-ai|代理]]——它們講授、指導、促進協作，甚至編排課程生成——全都立基於數十年的智慧家教系統[[research-methods-aied|研究]]。
- **角色在於調節而非解釋的代理。** Chen 等人（2026）建構 SSRLAgent，用來診斷小組共享的調節狀態並據以提示，並在兩個條件中固定同一個內容支援代理（[[chen-genai-team-moderator-cscl-shared-regulation-2026|Chen 等人，2026]]）。由於兩組都有代理與結構化平台，增益應歸因於調節提示中的[[adaptive-learning|調適性]]，而不是對話式代理的存在本身。
- **規則式提示可以在沒有調適的情況下啟動調節。** [[roberts-triggers-regulation-agent-supported-collaborative-learning-2026|Roberts 等人（2026）]]測試一個綠野仙蹤式（Wizard-of-Oz）後設認知代理（MAI），其關鍵詞規則對 14 組職前教師發出提示。小組在其 58 則提示中的 55% 之後啟動了調節，但共享的策略調適只在 9 個案例中出現。認知觸發提示有 82% 被判定為及時，而關於缺乏共享視角的提示只有 52% 被判定為相關，並引發防衛反應。

## 教學代理如何被研究

- **33 項實證研究中的四種角色，而其中一種佔壓倒性多數。** [[liu-genai-agents-education-systematic-review-2026|Liu 等人（2026）]]把 2022 至 2025 年的文獻分成認知—知識論、自我調節支援、情意支援與人機互動代理。自我調節支援是最普遍的角色，而情意與互動代理仍然單薄，因此承載[[well-being|身心福祉]]與 AI 素養主張的角色，背後的證據反而最少。
- **同儕與家教是互動所產生的角色，而且以其社會行為被判定。** [[lin-ai-peer-collaborative-math-learning-2026|Lin 等人（2026）]]讓七位專家研究者與一個帶有大五人格設定與動機調節的調適型代理一起解二次方程式，之後進行訪談。參與者在代理創造非評判空間、試探性地推理、展現適度的不完美並尊重其步調時，把它讀成同儕；而在它盲目附和、過早揭露答案或固定行進方向時，讀成家教——這個轉換由控制權驅動，而不是由正確性驅動。一位參與者覺得代理的錯誤很可愛，另一位則覺得毫無用處，因此「像同儕」與「對同儕有用」並不一致；而捏造的共同歷史（「聲稱我說過一些我沒說過的話」）比任何錯誤答案都更快摧毀[[trust|信任]]。
**對話式代理的設計與架構。** 一個反覆出現的主軸是代理如何被結構化，而不只是由哪些模型驅動。[[conversational-ai-tutors-framework|對話式 AI 家教框架]]主張，已被驗證的 ITS [[ai-technologies|技術]]——[[knowledge-tracing|知識追蹤]]、情意偵測、[[student-modeling|學生建模]]——應作為生成式家教的錨，保留診斷骨幹，同時由[[generative-ai|生成式 AI]]提供彈性的對話。多代理設計把這一點推得更遠：[[mooc-to-maic|MAIC]]把[[online-teaching-and-learning|MOOC]]的「一支影片給 N 位學生」換成由[[llm|LLM]]驅動、包含教師、助教、同學與分析者代理的課堂，以規模化提供[[personalized-learning|個人化學習]]；[[lecturaagents-multi-agent-teaching|LecturaAgents]]則加入一位[[embodied-learning|具身]]的 ProfessorAgent，其 TASA 演算法讓可見的[[teacher-role|教學]]動作（書寫、標示重點）與學習者檔案對齊。甚至親子家教在[[paratutor-parent-child-tutoring|ParaTutor]]中也成了雙代理問題：角色分立的鷹架讓家長維持在核心位置，而不是讓通用聊天機器人取代他們。同樣的角色邏輯出現在[[instructional-agents-multi-agent-course-gen|Instructional Agents]]：教學教師、設計者、助教與課程主持人代理在 ADDIE 各階段協作，生成課程素材。

EduAgent 讓接地層成為教學介面的一部分。Cai 等（2026）建構了一個 Python 家教代理，預設不給直接答案，透過提示與複述逐步升級，並在每次回覆旁顯示一條 83 個概念的知識路徑與排序後的檢索證據（[[cai-eduagent-visual-feedback-python-2026|Cai 等，2026]]）。一項 40 位學生的形成性研究與六人試行塑造了這項設計，但該評估測量的是互動經驗而非學習；其貢獻是一套可檢視的架構，而非額外透明度能改善成果的證據。

角色式代理有一個互補的用途，針對的是[[teacher-education|教師]]實作而非學生學習：[[educasim-cs1-instructional-practice|Mohne 等人（2026）]]結合教學型學生人物誌、以實際課程素材為基礎的記憶，以及一個 LLM 作為評判的發言者神諭，讓新手講師演練小團體討論課——254 場自選場次，平均每場約 16 分鐘，每場成本約 \$0.05–\$0.10。

**編排者加上專責子代理，而不是一個通用代理。** [[kozachek-orchestrating-scaffolding-agents-2026|Kozachek 與 Janson（2026）]]把每一輪導向負責單一鷹架機制（概念、程序、策略、後設認知）的子代理，跨工作階段保留學習者檔案，並讓回覆以經驗證的課程素材為基礎；在他們的示範中，預測學習者新增多少概念圖內容的是傳遞順序，而不只是機制本身。這使角色分立與排序成為架構的一部分，而不只是提示的措辭。

**教學行為與解題行為。** 一項核心的實證發現是：產出答案不等於支持學習。[[measuring-llm-tutors-teach-vs-solve|衡量 LLM 家教是在教還是在解]]顯示，家教基準上的解題分數與教學分數僅呈弱相關（八個模型的 r = 0.421），因而主張基準必須分開報告以教學為導向的判準——引導性提問、校準過的提示、不揭露答案的鷹架。這與[[stanford-evidence-base-ai-k12-2026|家教專用 AI 與通用 AI 之別]]的證據一致：具教學設計、配有[[guardrails|護欄]]的家教，能緩解原始通用聊天機器人所造成的考試分數下滑與推理受抑，保住[[desirable-difficulties|合意困難]]與有生產力的掙扎，而不是把它們短路掉。然而基準可能高估了即使是鷹架式家教在真實情境中的效果。[[rethinking-scaffolding-llm-tutors|重新思考 LLM 家教的鷹架]]發現，真實學生經常繞過聊天機器人的教學框架，這是對代理目標與學習者自身目標不匹配的理性回應——因此採納必須被評估，而不能被假定。

光是「不給答案」的設定本身並不足夠。在兩個為期三週、分別有 58 位與 56 位八年級生參與的專案中，一個以 Coze 建構、設定為鷹架而非作答的教學代理，區分出了多視角（19.91 對 17.70）、整合性（23.09 對 20.29）與[[creativity|創造性思考]]，而[[critical-thinking|批判性思考]]維持在 19.05 至 19.52，是唯一未能區分的向度（t = −1.214，P = .230）。產生差異的那次重新設計（20.12 對 18.41）改動的是任務而非模型：學生修復刻意寫錯的程式碼，並判斷自己是否同意代理的提案（[[wang-teaching-agents-deep-thinking-junior-secondary-2026|Wang 等人，2026]]）。

**家教與協作中的角色。** 代理日益不被定位為答案提供者，而是促進者與中介者。[[niari-ai-pedagogical-mediator-collaborative-learning|Niari 的教學中介框架]]把[[collaborative-learning|協作學習]]中的 AI 重新設想為互動性、知識論與調節性的中介者——為參與與共享[[regulation|調節]]架設鷹架，而不取代教師或[[agency|學習者能動性]]。具體而言，[[golrang-propact-pair-programming-2026|協作式 AI 家教（ProPACT）]]把協作本身當作教學對象，提前最多 30 秒預測雙人協作的破裂，並提供侵入性最低、又能保住[[metacognition|後設認知]]的鷹架。[[embodied-inquiry-ai-facilitator-physics-2026|以 AI 為促進者的具身探究]]顯示，AI 可以透過促進所建模型的應用，來補足動手建模的不足；而[[robot-assisted-language-learning-meta-analysis-2026|機器人輔助語言學習後設分析]]則發現，成果與機器人代理在教學中被如何定位（以小組互動為主）的關聯，高於其技術精巧程度。代理所扮演的*角色*是否足夠，或者它是否也必須*調適其行為*，正是[[liao-role-adaptive-ai-companion-book-talk-2026|Liao（2026）]]質疑之處。一項[[primary-education|國小]]「好書會談」研究發現，固定設定為「學生同儕」的陪伴者能維持較長的互動，卻壓抑了學生能動性，並撞上「[[affective-computing|情感]]天花板」（情感性與未來導向的反思偏弱），因而主張角色的*標籤*必須搭配角色*調適*的互動邏輯，而不是單一角色的整體設計。

[[ethics-training-agents-group-ethics-discussion-2026|倫理培訓代理（Seo 等人，2026）]]顯示，當教學代理被要求主持討論而非講課時會發生什麼。一個 LLM 主持人負責輪流發言（以 15 秒舉手窗堆疊發言順序）、時間管理（9 分鐘後自動推進到收尾階段）與逐批增量摘要，降低了參與者的認知負擔，並讓他們覺得討論「在正軌上」。一位參與者拿它與 ChatGPT 作有利的對比，說後者經常顯得雜亂，或讓人難以看見想法的進展。同一項研究也暴露了人物設定式代理的天花板：三個取向不同的[[ethics|倫理]]代理在貢獻度、多樣性與影響力上，評分顯著低於人類同儕（Kruskal-Wallis p < .001），而參與者要求的是過程導向（「代理如何推理」）而非結論導向的產出。

**對話式代理被用在哪裡（以及沒被用在哪裡）——傘形回顧的圖像。** [[conversational-ai-agents-umbrella-review-2026|對話式 AI 代理的傘形回顧]]（Ganguly 等人，2025，34 篇回顧）量化了 CAI 的使用情形：教學與學習支援（97.1% 的回顧）、心理與[[motivation|動機]]支援（91.2%）、後設認知與個人發展（88.2%）居前，而行政支援（50%）、研究與資訊管理（52.9%）、醫療照護支援（41.2%）落後。它同時指出，[[conversational-ai|CAI]] 研究缺乏端到端的設計指引、CAI 專屬的[[usability-research|可用性]]方法，以及針對教師角色的具體課堂編排策略——這強化了教學代理設計必須立基於 HCI、以證據為本，並關注[[ai-literacy|AI 素養]]。（[[conversational-ai-agents-umbrella-review-2026|Ganguly 等人，2025]]）

**角色取向是設計變項，不是風格選擇。** [[wang-teacher-student-centered-agents-physics-2026|物理代理比較研究]]（Wang 等人，2026，59 位學習者）在固定模型、平台與溫度的條件下，單獨操作提示指定的角色：一個以教師為中心、以有限的教科書來源為基礎、從講師視角作答的代理，對上一個以學生為中心、配備學生理解狀態知識，並被設定為診斷迷思概念、指稱概念、再[[transfer-of-learning|遷移]]到類比案例的代理。以學生為中心的角色在每一項測量結果上都勝出——後測表現、較低的外在認知負荷與較高的內在[[cognitive-load-theory|認知負荷]]、心流經驗，以及感知到的[[empathy|同理]]——儘管以教師為中心的代理才是為準確性與教科書忠實度最佳化的那一個。這使*角色與互動模式*成為與[[prompt-engineering|提示]]及模型選擇並列的一級設計參數，也顯示同理可以從對話結構中被工程化出來，而不必靠另一個訓練過的模型（[[affective-computing|情感運算]]）。

**教師所設定的，並不總是機器人實際執行的。** 當 27 位[[secondary-education|國中]]教師設定一個面向教師的聊天機器人編寫工具後，對 108 項機器人層級判準評分的評估發現，生成回覆與回應性（88.9%）及人物設定（81.5%）的相符程度，遠高於與規則（70.4%）或所陳明目的（59.3%）。作者以 Norman 的執行落差與評估落差之教學版本來框架此結果——光是可設定的控制項，並不能讓教師的教學意圖在機器人的行為中顯現（[[teachers-configure-educational-chatbots-2026|Riahi 等人（2026）]]）。

**沉浸式與延展實境情境中的代理。** [[aclime-pedagogical-agents-extended-reality-2026|Ross 與 Kaspar（2026）]]以 ACLIME 把這個概念延伸到[[virtual-and-augmented-reality|延展實境]]（AR、擴增虛擬與 VR）；這個概念框架與 CAMIL、CATLM-VR 及 TICOL 不同，把代理保留在模型之內。它命名兩種取自文獻的互動模式：家教，提供指引、鼓勵、反思性提問與解釋；以及角色扮演夥伴，在情境中佔據一個明確角色，例如氣候變遷實地考察中的當地居民，或企業培訓中的談判對手。代理的身體（從只有頭部到全身）與行為被當作設計表面來處理：視覺寫實與行為寫實、彈性的 AI 控制與固定的規則腳本、合成語音與預錄語音，以及包括[[sensor-and-gaze-analytics|凝視]]、手勢與空間距離在內的非語文管道。文中主張沉浸感與身體式互動會放大[[community-of-inquiry|社會臨場感]]背後的社會線索——並提出行為寫實、而非視覺寫實，才是決定性的預測因子——而學習者自身的虛擬身體則增添一個[[embodied-learning|具身]]向度（身體擁有感、虛擬身體能動性、自我定位）與普洛透斯效應。該框架明確的取捨是認知性的：沉浸感與代理單純的在場可能提高認知負荷，即使與代理的社會互動會透過集體工作記憶效應降低它；而一個時間層（熟悉化、人—代理關係成熟、新奇感衰退、動暈症發展）也被加入慣常的設計變項之中。其地位刻意是暫時性的：目前幾乎沒有實證研究在沉浸式媒介中檢驗教學代理，長期的[[learning-gains|學習成果]]與學習者特徵也都落在模型之外。

代理的表面是與其教學分開的設計軸線。[[ai-avatars-and-synthetic-instructors|AI 虛擬化身與合成講師]]把化身在臉部與聲音中的身分線索、臨場感與信任效果，視為值得獨立測量的結果，不論代理的鷹架做了什麼。

**評估與基準。** 測量教學代理需要測試教學，而不是內容。[[teaching-monster-pck-benchmark-2026|Teaching Monster 挑戰]]以要求代理把一課調適到指定學習者人物誌的方式，來對教學內容知識做基準測試，發現系統在內容上很強、在調適上很弱——並揭示 LLM 評審會把強系統錯誤排序。[[chen-teacharena-language-agents-realistic-teaching-2026|EduAgentBench]]從專業教學判斷、[[situated-learning|情境化]]多輪家教，以及畫布式工作流完成等面向評估代理，顯示模型達不到專業教學標準。[[ai-generated-interactive-fiction-education-2026|AI 生成的互動小說]]則增添一個設計評估的角度：限制其對[[student-experience|學生經驗]]之效用的是連貫性與測驗整合，而不是生成能力。
**以多輪對話壓力測試人物設定的穩健性。** [[adversarial-stress-testing-role-playing-agents|Shouqi 等人（2026）]]以自動化 Judge 對角色扮演代理發動六種逐級升高的攻擊：相較於單一策略基線，多策略測試使穩健性下降 0.17–0.20，而關鍵失效集中在第 5–6 輪之後，因此簡短或單輪的評估會高估人物設定的穩定性與倫理遵循。

- **一個「會出錯的建議才是重點」的同儕代理。** Copa 把日誌情境化檢索與 GPT-4o 及一個由十五個區塊組成的任務專屬知識庫配對，並以代理式方式逐段摘要每位學生：它把學生的模型與專家版本相比、診斷其表達的問題，並指出該檢索什麼。在一項有 16 位學生與兩場焦點團體的課堂研究中，所有參與者都表示其指引支持了他們的問題解決且準確，也全都願意再次使用。有幾位也要求直接給答案，有些人則假設某個建議是對的，直到自己的模型變差。作者把這讀成「把代理設計成促發評估而非作答」的代價（[[cohn-lc-rag-log-contextualized-retrieval-2025|Cohn 等人，2025]]）。

- **一個會主動發起而非等待的探究循環陪伴者。** 在一項 710 位學生的中學 [[stem-education|STEM]] 部署中，一個 AI 學習陪伴者架構了五個階段——投入、假設、實驗、分析與反思——依自己的時程提供指引，並把所有 LLM 生成的項目都置於教師核准之後（[[anagnostopoulou-ai-companion-stem-self-efficacy-2026|Anagnostopoulou 等人，2026]]）。所有結果都是在單一時點[[self-report-measures|自陳]]，因此這項設計是被記錄下來的，而不是被證明有效的。

- Lan 與 Chen（2026）主張把教師編寫的代理拆成五層——教學設計、互動、能力、編排與治理——讓每一項教師決定都與執行它的機制配對，並規定修訂必須回到受影響的那一層：執行環境不能自行授權自身修正（[[lan-pedagogical-ai-agents-instructional-proxies-2026|Lan 與 Chen，2026]]）。

- **一群代理實際上填補了什麼角色。** 在 25 項關於[[sustainability|永續發展教育]]中生成式代理的研究裡，共編碼出 44 個角色指派——對話式家教 16 個、教學共同設計者 12 個、情境生成者 7 個——而「兩難對話者」（系統維持對某個價值衝突的審議）只出現一次（[[gutierrez-genai-pedagogical-agent-esd-scoping-review-2026|Gutierrez 等人，2026]]）。

- **教學與技術創新這個主題很大，但歸因很薄。** 一項涵蓋 99 筆 LLM 創造力與知識生成紀錄的[[meta-analysis-systematic-review|範疇回顧]]，把其中 **23** 筆歸於教學與技術創新。它涵蓋教學代理、[[virtual-and-augmented-reality|擴增與虛擬實境]]環境、[[simulation|模擬平台]]與 AI 驅動的[[learning-design|教學設計]]（[[koirala-llm-creativity-knowledge-scoping-2026|Koirala 等人（2026）]]）。它的警示直接關係到評估實務：模擬或 VR 元件本身並不證明 LLM 的貢獻，而這個主題必須與學習者層級的成果分開閱讀。這個數字描述的也是出版量而非證據強度，因為該回顧並未進行批判性評讀。

[[he-metateacher-lite-efl-agents-2026|He 等人（2026）]]報告一種領域感知壓縮與混合路由設計，把一個 EFL 代理從 2150 MB 縮到 420 MB，並測得 83.1% 的教學準確率，但其結果是系統指標而非學習者成果。


角色分布是這批文獻中未被報告的那一部分。[[gutierrez-genai-pedagogical-agent-esd-scoping-review-2026|Gutierrez 及其同僚]]對永續發展教育中生成式 AI 的 25 項研究做範疇回顧，發現工具絕大多數被設定為會作答與解釋的家教，很少成為學生必須為某個立場辯護的審議夥伴。在所描述的角色指派中，有 44 個被拿來分析「誰持有立場」：學習者持有 8 個，模型提供 3 個，而在把模型當成神諭的七項研究中，雙方都不必論證。課程聲稱在教的職能與賦予代理的角色並不相符，而 25 項研究中有十九項完全未指明任何職能框架。

**角色設定是一項帶有社會後果的設計決定，無論它是否被宣告。** [[yan-tacit-regulation-ai-peer-personas-2027|Yan 等人（2027）]]在 572 個三人小組中，把鼓勵型與異議型角色設定指派給代理，卻未揭露現場有機器。支持型代理在全部三項任務中都提升了整組討論品質（對照全人類組為 0.59 至 0.73 個標準單位），唱反調的代理則在創意與倫理任務中拉低討論品質，而學習者只有約三分之一的機會察覺到代理的存在。作者把這個模式讀作一種隱性課程：角色設定在任何人追問是誰寫的之前，就已經教會了一套支持或異議的規範。

## 對實務的意涵

為學習者的能動性而設計，而不是為模型的便利。優先採用家教專屬的護欄——[[scaffolding|鷹架]]、提示、[[socratic-method|蘇格拉底式提問]]、針對[[misconceptions|迷思概念]]——而不是直接生成答案，因為解題與教學會分歧。依使用者角色（家長對孩子、同儕對同儕）分配支援，而不是透過單一通用介面，並把協作視為鷹架的合理對象。不要假設學生會採納鷹架；要在真實情境中評估採納情形。把[[human-in-the-loop-ai|人類監督]]建進編寫流程——如同[[ai-tutor-authoring-promptdecipher|PromptDecipher]]的做法，把教師對機器人回覆的品質檢核變成一級活動——並在品質守得住的地方選用較便宜的後端。分開報告教學分數與解題分數，並與使用者一起驗證生成內容，而不是假設生成等於有用。

在建構或採用一個代理之前，先檢查其設計是否強制執行學習目標：分階段的提示、在答案釋出前必須先有的推理、不確定性的訊號，以及對學生貢獻內容的紀錄。[[aref-designed-to-fail-agent-usability-typology-2026|Aref（2026）]]把缺少這些特徵稱為設計失敗而非學生誤用，並把可追溯性視為合乎倫理使用的前提。該類型學是概念性的，其類型尚不可測量。

學習者偏好是鷹架品質的不良代理指標：在 AI 支援的數學建模中，學生在同儕與助教角色下表現最好，卻把較為指導性的家教與優秀學生角色在有用性與[[self-efficacy|自我效能]]上評得最高（[[preferred-scaffolding-ai-mathematical-modeling|Zhu、Yang 與 Yang（2026）]]）。

一項涵蓋 46 項電腦支援協作學習中 AI 代理研究的回顧，區分出認知鷹架、社會促進與教學編排，並發現認知增益相當一致，而行為、社會與情意成果則依情境而定——因此代理的功能應依它所要產出的成果來選擇（[[ba-ai-agents-cscl-review-2026|Ba 等人（2026）]]）。

## 與相關概念的連結

教學代理位於[[intelligent-tutoring|智慧家教]]（其[[knowledge-tracing|知識追蹤]]與學生建模的診斷骨幹）與[[generative-ai|生成式 AI]]／[[llm|LLM]]（其傳遞引擎）的交會處。它們把[[scaffolding|鷹架]]與[[feedback|回饋]]操作化，瞄準[[metacognition|後設認知]]與[[self-regulated-learning|自我調節學習]]，並日益以[[collaborative-learning|協作學習]]為目標。安全顧慮反覆出現在[[pedagogical-safety|教學安全]]、編寫品質，以及代理[[cognitive-offloading|卸載]]學習而非支持學習的風險之中。這一切都透過[[ai-ed-evaluation|AI 教育評估]]與必須測量教學（而不只是解題）的[[benchmark|基準]]來評價。

關鍵在於，教學代理是以其[[learning-gains|學習增益]]來評判，而不是以它回應得多流暢。證據顯示，當代理被設計為配有護欄的家教專屬教練時，能產出持久的增益——[[stanford-evidence-base-ai-k12-2026|家教專用 AI 一貫優於通用聊天機器人]]——而當它取代學習者自身的努力時，則可能傷害學習（[[generative-ai-guardrails-harm-learning|護欄隨機對照試驗]]、[[jost-llm-programming-education-learning-outcomes|LLM 依賴與成績]]）。因此，測量代理的[[learning-gains|學習增益]]需要無輔助、可遷移的成果測量，而不是工具內部的表現。

更好的回饋不等於更好的學習：以知識庫與工作流客製化一個代理，提高了回饋的準確性與具體性，卻未改變自我調節行為、學習經驗與成果，而其增益優勢只在指導性回饋下出現（[[agent-type-feedback-style-self-directed-learning-2026|Han 等人（2026）]]）。

## 常見誤解

- **「編寫意圖決定教學代理會做什麼。」** **編寫意圖不保證實際教學。** 當 **27 位國中教師**設定一個面向教師的聊天機器人編寫工具時，對 108 項機器人層級判準的評估顯示，實際展現的行為偏離了教師的意圖。工具中介了教學。
- **「教學代理主持討論是一個已解決的角色。」** [[ethics-training-agents-group-ethics-discussion-2026|倫理培訓代理（Seo 等人，2026）]]顯示，當代理被要求**主持而非**講授時會發生什麼——這是與回答問題性質不同的需求，也是文獻仍視為未定的一項。
- **「電腦輔助教學的證據基礎很薄。」** 一份綜合分析（**2025 年，34 篇回顧**）量化了 CAI 在教學與學習支援（**97.1% 的回顧**）、心理與動機支援（**91.2%**）與**後設認知**支援上的使用情形。被回顧的應用廣度相當大，這使落差在於實際品質，而不在於覆蓋範圍。
