---
title: 學生投入
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/student-engagement"
source_updated: "2026-12-17T06:06:33-05:00"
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
foundations: [ai-education]
pedagogy: [motivation, self-regulated-learning, student-engagement]
technology: [generative-ai, learning-analytics]
audience: [learners]
level: [higher ed]
confidence: high
connected_faqs: [asynchronous-online-courses-ai]
connected_concepts: [learners, pedagogical-partnerships, community-of-inquiry, eportfolio, online-teaching-and-learning, motivation, self-determination-theory, student-experience, learning-analytics, educational-measurement, self-regulated-learning, cognitive-offloading, metacognition, student-modeling, adaptive-learning, research-methods-aied, higher-ed, framing-ai-use-for-students, stakeholders, self-report-measures, productive-failure, reflection, expectancy-value-theory, achievement-goal-theory]
connected_articles: [ai-feedback-literacy-agentic-engagement-panel-2026, rho-disengaged-conversational-behaviors-2026, assigned-ai-preclass-student-engagement-2026, confident-but-absent-ai-use-absenteeism-2026, gai-advocacy-practice-art-education-2026, e3sense-multimodal-learner-engagement-sensing-2026, student-attention-estimation-fairness-2026, ai-student-engagement-online-learning-review-2025, long-ai-higher-ed-engagement-teaching-methods-2026, genai-motivation-engagement-2026, critical-engagement-code-completion, icap-cognitive-engagement-llm-agents, genai-tutor-engagement-patterns, polished-artifacts-fragile-engagement-2026, ai-availability-student-motivation, genai-performance-vs-learning, scaffolding-critical-engagement-genai-minority-students, engagement-intensity-learner-modeling, learning-engagement-assistant-lea, engagement-assessment-video, engagement-forecasting-its, interactive-learning-dashboards-engagement, watanabe-dialogue-format-learner-characteristics-2026, wang-goal-setting-ai-engagement-2026, chatbot-engagement-genai-competency-emotion-2026, student-ai-conversations-cognitive-engagement-2026, gpt4-feedback-student-activation-2026, genai-writing-program-primary-l2-motivation-engagement, ai-ive-pbl-vocational-design-creativity-2026, domain-specific-chatbot-stem-enthusiasm-2025, ai-literacy-learning-engagement-psych-capital-2026, studentbench-ai-human-tutoring-gre-2026, liu-course-integrated-ai-tutoring-rct-2026, eight-mode-ai-engagement-typology-2026, al-nafjan-genai-eap-writing-engagement-2026, reding-discussion-boards-tam-ai-analytics-2026, polanco-dewitte-curriculum-tailoring-premium-2025, gao-classroom-climate-ai-literacy-engagement-2026, li-tutor-engagement-rl-2026, zheng-ai-literacy-nursing-students-2026, lin-longitudinal-emotional-engagement-ai-2026, dinh-efl-engagement-technology-acceptance-presentation-2026, khan-rethinking-student-engagement-datasets-virtual-2026, hassan-leveraging-artificial-intelligence-enhance-student-2026, salhab-impact-assisted-microlearning-student-engagement-2026, chen-enabled-learning-analytics-use-relates-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **學生投入** —— 學習者主動參與學習歷程的程度與品質，最常被拆解為行為、認知與[[affective-computing|情意]]三個面向。在[[ai-education|教育中的 AI]] 研究中，學生投入既是關鍵結果（某項 AI 工具能讓學生保持投入嗎？），也是機制（投入是否中介了 AI 設計與學習之間的關係？）。它在概念上與學習本身有別——投入是對學習的參與，不是認知增益的證明——也與用來衡量它的特定指標有別。

## 值得思考的問題

- 投入不等於學習：學生可以在行為上很活躍（點擊、花時間），但認知上很淺薄。你在哪裡看過產生極少學習的高「投入」，你又是怎麼察覺的？
- 想一想某個你深度投入某件事的時刻——真正在與一個想法搏鬥。那和只是忙碌或被娛樂的時候有什麼不同，而 AI 工具能可靠地創造那樣的狀態嗎？
- 投入被拆成行為、認知與情意三個可能彼此分歧的面向。你認為研究者為什麼堅持分開處理，而不是當成一件事？你會測量什麼來區分它們？
- 研究顯示，與 AI 的深度認知投入能預測學習，而淺層投入預測過度依賴。如果一項工具「很吸引人」但很淺，該負責的是誰——設計、任務，還是學習者？
- AI 工具要如何滿足[[agency|自主]]、勝任與關聯（投入背後的需求），又不讓這些特性變成排擠真正學習的淺層娛樂？

## 引言

投入是一個根植於教育心理學的多面向構念。**行為投入**指參與、努力、堅持與專注於任務的活動。**認知投入**指心智處理的深度——精緻化、[[critical-thinking|批判分析]]、自我[[regulation|調節]]，以及心智努力的投注。**情意投入**指情緒反應，例如興趣、愉悅、[[anxiety-and-stress|焦慮]]，以及對學習的認同。這些面向可能彼此分歧：學生可能行為上活躍（點擊、花時間）而認知上淺薄（被動接受產出），或情意上有興趣而行為上分心。這樣的多面向性，正是投入不能被等同於任何單一可觀察行為的原因。

## 學生投入在研究中的樣貌

- **投入作為 AI 設計的結果：** [[genai-motivation-engagement-2026|GenAI 動機研究]]顯示，在[[generative-ai|生成式 AI]]支持的學習中，投入取決於基本心理需求的滿足（[[self-determination-theory|自主、勝任、關聯]]）——投入是動機支持的下游結果，而不是單靠技術可得性。投入常以[[self-report-measures|自陳]]衡量，行為投入則來自互動紀錄，兩者不可互換。

- **群集隨機分派的課堂試驗中，投入增加而學習沒有增加：** [[domain-specific-chatbot-stem-enthusiasm-2025|Rücker 與 Becker-Genschow（2025）]]將 195 個九年級班級（實驗組 102 名學生）隨機分派到領域特定的數學聊天機器人，或傳統的差異化教材，進行一堂以希羅法（Heron method）估算平方根的課。聊天機器人組的情境興趣大幅上升（M = 2.63 vs 2.43，p = 0.00005，Cohen's d = 0.63），[[technology-acceptance-model|科技接受模型]]四個面向的接受度都高，但前後測表現比較並未發現顯著的組別×時間交互作用（F(1194) = 2.84，p = 0.094），外在[[cognitive-load-theory|認知負荷]]也略高。這項研究是少數在[[secondary-education|中等]][[math-education|數學]]中對客製化聊天機器人做的群集隨機檢驗之一，而它分裂的結果正是重點：興趣與[[learning-gains|成就]]走在不同的時程上，因此投入的發現並不是學習的證據。

- **品質重於數量：** [[critical-engagement-code-completion|AI 程式碼補全中的批判性投入]]、[[icap-cognitive-engagement-llm-agents|認知投入的話語分析]]與[[scaffolding-critical-engagement-genai-minority-students|批判性投入的鷹架]]顯示，對 AI 的*深度*（認知）投入能預測學習，而*淺層*（行為）投入則預測風險文獻中主導的[[cognitive-offloading|過度依賴]]與學習排擠。
- **能動性投入與 AI [[feedback-literacy|回饋素養]]共同發展。** 相隔六週的三波調查、399 名[[undergraduate-education|大學生]]顯示，兩個方向的個體內路徑都成立（β = 0.222 與 β = 0.263），因此投入不只是設計的結果，也是建構使用回饋能力的部分（[[ai-feedback-literacy-agentic-engagement-panel-2026|Xu（2026）]]）。

- **早期情意開放預示後續參與，而不是持續的驅動力：** 在兩門研究所教育課程（n = 44）中，[[lin-longitudinal-emotional-engagement-ai-2026|Lin 等（2026）]]發現結構化反思中的早期開放預測了後續討論活動（r = 0.516, R² = 0.266）與堅持指標（r = 0.447）。到了學期末，關聯較弱且不顯著（r = 0.289, p = 0.058），因此作者把早期開放讀成需要人類支持的訊號，而不是持久的投入槓桿。
- **脆弱且依情境而定：** [[polished-artifacts-fragile-engagement-2026|精緻成品、脆弱的投入]]與[[genai-tutor-engagement-patterns|跨機構的投入型態]]發現，投入隨任務、情境與學習者而異——能讓某位學生深度投入的 AI 工具，可能在另一位學生身上產生淺層、追逐產出的行為。

- **動機前因：** [[ai-availability-student-motivation|AI 可得性與動機]]顯示，光是知道 AI 可用，就可能降低努力投入的知覺價值，對新手[[learners|學習者]]尤其如此——投入受期待、價值與知覺勝任的形塑，不亞於工具特性。**[[wang-goal-setting-ai-engagement-2026|Wang 與 Wang（2026）]]**以目標設定理論延伸此點，研究 AI 輔助學習中的 **758 名大學[[multilingual-learning|英語學習者]]**，顯示**教師支持**直接提升投入，並透過學生的**精熟趨向與表現趨向目標**（而非逃避目標）運作。因此 AI 情境中的投入不只是個人或設計的結果——它同時也由教師與學習者被鼓勵採取的目標導向，**在社會層面上提供鷹架**。

- **課堂氛圍與 AI 素養是通往參與的兩條各自獨立、可相互替代的路徑。** [[gao-classroom-climate-ai-literacy-engagement-2026|Gao 等人（2026）]] 調查了中國一所大學的 570 名以英語為外語的學習者，並將知覺到的課堂社會氛圍、[[ai-literacy|AI 素養]]、韌性與自我效能對參與建模。標準化係數為氛圍 0.284、素養 0.158，模型解釋了參與變異量的 44.6%。一項模糊集分析發現四種組合足以產生高參與，而在 0.90 閾值上沒有任何條件是必要的，因此學習者可透過不同的路徑達到高參與。該設計為橫斷面、單次施測，因此這些只是關聯；而在共同方法因子之下，間接路徑失去了拔靴置信區間。

- **活力錨定從 AI 素養到創新行為的路徑。** 在一項針對 561 位職業護理學生的橫斷面調查中，[[zheng-ai-literacy-nursing-students-2026|Zheng 等（2026）]]發現，投入承載了 AI 素養與創新行為之間微弱關聯的大部分，而活力是子向度網絡中影響最大的節點。

這樣的[[scaffolding|鷹架]]有一個具雙重路徑的機構對應物。[[gai-advocacy-practice-art-education-2026|Chen（2026）]]的雙研究設計（160 名藝術學生參與情境實驗，425 名接受調查）發現，知覺到大學對生成式 AI 的倡議與實際教學及[[assessment|評量]]實務之間的不一致，會透過兩種相反的評價預測創造歷程投入——經由阻礙的負向路徑（β = −0.060，p = 0.004）與經由挑戰的正向路徑（β = 0.217，p < 0.001）——而路徑思考只強化了正向路徑，因此同一個機構條件讓某些學生投入，也讓另一些學生退出。

- **勝任與情緒作為投入驅力：** [[chatbot-engagement-genai-competency-emotion-2026|Zhao 等（2026）]]建模 **871 名大學生**與 [[llm|LLM]] 聊天機器人的互動，發現**生成式 AI 勝任**既直接、也透過**正向情緒**（情意路徑）間接地預測聊天機器人投入，且勝任與正向情緒都預測投入與正向學習情緒。因此投入同時是*技能*與*情意*的結果——缺乏[[teacher-ai-competency|AI 能力]]、並經歷焦慮或挫折的學習者會退出，這對把[[ai-literacy|AI 素養]]訓練當作投入介入、而非僅是技能目標，具有意涵。

- **學生與 AI 對話中與學科相關的認知投入。** [[student-ai-conversations-cognitive-engagement-2026|Chang 與 Li（2026）]]顯示，學生給 AI 的提示平均編碼了高出約 62% 的高階認知需求，但 Bloom 層次的投入樣貌依學科差異極大（[[stem-education|STEM]] 以應用為主 20.8%，語言以理解為主 31.7%，社會科學以創造為主 33.8%）。他們採用個體內設計，發現同一批學生在社會科學課程中產生的高階提示顯著多於 STEM 課程（p < .001），且課程層次的變異超過學生層次的變異——這顯示與 AI 的認知投入由學科情境形塑，而不只是個人風格。

- **[[ai-feedback-quality|AI 回饋]]維持行為活化。** [[gpt4-feedback-student-activation-2026|Geschwind 等（2026）]]為期一學期的田野實驗室實驗發現，在開放式任務上接受個別 GPT-4 回饋的學生，在八次每週任務中維持最高的參與度（到最後一次約 50%，講師或同儕回饋組約 30%），且每則答案多寫約 29 個字元。個別 AI 回饋同時在廣延邊際（參與）與強度邊際（每則回應的努力）上活化了投入，儘管學生對[[peer-assessment|同儕回饋]]的評價略高。

- **從學習構念預測學術性 AI 使用。** 一個探索性的[[machine-learning|機器學習]]架構分析 166 名大學生的問卷資料，以辨識與有意從事的學術性 ChatGPT 使用相關的學習構念，並使用 SHAP 分析維持[[explainable-ai|可解釋性]]。研究發現有助於理解投入、學習支持與其他構念如何形塑學生把 AI 工具納入學術工作。

- **取得 AI 工具可能*降低*測得的投入，而完成率不會顯示出來。** [[liu-course-integrated-ai-tutoring-rct-2026|Liu 等（2026）]]在美國一所大型公立大學的 13 個區塊中隨機分派家教使用權，發現平台紀錄的參與下降 0.90 個標準差，頁面瀏覽下降 0.37–0.38 個標準差，活躍天數下降 0.51–0.61 個標準差——而作業繳交與準時繳交則不受影響。這個分離正是測量上的教訓：只看作業完成度的課程什麼都看不到，因為減少的部分落在平台所記錄的討論、測驗與教師互動活動上。處理組的學生也回報向教師提問內容問題的次數較少（約 57% 對 44%），因此這個下降與其說是脫離課程，不如說與轉向替代人類接觸同時發生。

- **回覆延遲是投入的槓桿。** 在 1,137 次量化[[intelligent-tutoring|AI 家教]]會談中，較快的回覆伴隨較多的學生訊息與較多的正確練習（各模型的中位回覆時間為 1.9 秒至 31.0 秒；較低延遲與投入的相關為 Spearman ρ=-0.81，p=.0056）。作者將這條鏈解讀為：在教學品質上表現平庸的模型，如何仍達到人類水準的增益（[[studentbench-ai-human-tutoring-gre-2026|Northcutt 等（2026）]]）。

- **AI 使用可能伴隨更高的課堂缺席，而信心並不能預測它。** 一項針對 291 名葡萄牙大學生的 PLS-SEM 調查發現，一般 AI 使用與缺席呈正向關聯（β = 0.148，f² = 0.029），也與獨立學習的[[self-efficacy|自我效能]]呈正向關聯，但自我效能本身並不能預測缺席（β = −0.068，p = 0.276）——即該論文的「有信心但缺席」型態。出席的關聯並不強，且次於同儕影響（β = 0.510，f² = 0.326）與時間管理（β = −0.163）；又因為 AI 使用構念是單維的，混合了支持導向與替代導向的題項，該研究無法區分互補性與替代性使用，也無法確立方向（[[confident-but-absent-ai-use-absenteeism-2026|Franco 等（2026）]]）。

- **在 AI 輔助的音樂課中，投入、心流與情緒智力一同成長。** 一學期五波、850 名大學生的調查顯示三者平均皆有成長，投入與心流的斜率相關為 0.39，投入與情緒智力為 0.22；心流的成長承載了與情緒智力的連結（[[zhang-tang-ai-music-classroom-engagement-longitudinal-2026|Zhang 與 Tang，2026]]）。

## 衡量投入：指標選擇的問題

投入透過一系列可觀察訊號被操作化。**行為指標**衡量學習者*做*什麼（任務時間、活動次數、互動頻率、堅持度）；**認知指標**衡量學習者*怎麼想*（處理深度、批判性投入、話語分析）；**情意指標**衡量學習者*感受*什麼（情緒、動機、興趣）；**情境指標**捕捉多工與注意力。AI 教育研究日益把這些結合起來，並把投入視為 AI 工具設計與[[learning-gains|學習成果]]之間的中介機制，而非目的本身。

- **六類 AI 應用 + 多重方法測量：** [[ai-student-engagement-online-learning-review-2025|Zhou（2025）的系統性回顧]]檢視 24 項 WoS 研究，描繪出六類用於投入的 AI 應用——課程設計中的[[conversational-ai|聊天機器人]]、情緒／臉部／聲音辨識與[[sensor-and-gaze-analytics|眼動追蹤]]、用於資料分析的機器學習、師生互動支持、個人化回饋／推薦，以及智慧學習環境中的 AI 驅動機器人。它發現，整合多種 AI 模態與資料來源，比單一來源方法更能對認知、情緒與行為投入產生準確、即時的洞見——這強化了上述的指標選擇問題。

指標的選擇是定義性的：把投入測為*任務時間*的研究，可能在學生花更多時間與工具互動時得出 AI 工具提升投入的結論，而把投入測為*批判性處理*的研究，對同一工具可能得到相反的結論。這就是研究要把投入（參與）與學習（實際認知增益）區分開來的原因——見[[genai-performance-vs-learning|表現與學習之別]]——也是投入指標必須對照其宣稱所測之物加以驗證的原因。

當發文被計分時，貼文數量無法區分投入與順從。在四場聚焦團體、26 名 STEM 大學生中，多數人表示他們發文只是為了滿足分數，其中一人把討論作業描述為「只是另一件你得在清單上打勾的事」（[[reding-discussion-boards-tam-ai-analytics-2026|Reding、Gartner 與 Nugent，2026]]）。行為指標恰恰在活動被評分之處最為薄弱，因為分數供應了指標所記錄的活動。

**同一段使用的自陳與行為紀錄可能幾乎完全分歧。** Keith、Wood 與 Posey（2026）對同一批 171 名學生測量兩次 AI 投入型態：一次用 29 題的自陳工具，一次則分類 1,353 個對話輪次。在 |r| ≥ .30 的校正後，沒有任何成對的型態相關存活，平均總變異距離為 .701，與隨機重新配對僅相差 .002，而行為組成的解釋變異量增加 .166，自陳則為 .031。只有觀察到的型態能追蹤測驗分數，其中尋求解釋的輪次伴隨較高分數（r = .33，p < .001）（[[eight-mode-ai-engagement-typology-2026|Keith 等，2026]]）。關於學生如何投入的自陳，幾乎不帶有關於該學生實際如何投入的資訊，這使上述的指標選擇警告成為一項測量結果，而不只是提醒。

- **投入是脆弱、依情境而定的訊號：** [[polished-artifacts-fragile-engagement-2026|精緻成品、脆弱的投入]]與[[genai-tutor-engagement-patterns|跨機構的投入型態]]發現，投入隨情境、任務與學習者而異——同一項工具對某些學生產生強烈的投入，對另一些學生則產生淺層、追逐產出的行為。

- **來自學習[[edtech-platform|平台]]的行為遙測：** [[engagement-forecasting-its|努力與進度預測]]、[[learning-engagement-assistant-lea|學習投入助理]]、[[engagement-assessment-video|影片投入評估]]與[[interactive-learning-dashboards-engagement|學習儀表板]]，把行為與生理訊號（注意力、活動、堅持度）轉譯為用於適性回饋與教師介入的投入指標。

- **生理感測增添了一種模態——也帶來基線問題。** [[e3sense-multimodal-learner-engagement-sensing-2026|E3Sense]]把乾電極 EEG、眼動追蹤眼鏡與前額皮膚電極共置於頭部，並從 30 名大學參與者的 450 個區段層級投入評分（五級順序量尺）進行預測：在融合的[[multimodal|多模態]]表徵上使用 AdaBoost，達到 75.0% 的平衡「誤差一級內」準確率，而總是預測最常見評分的基準為 63.0%。這個差距之窄正是重點——「誤差一級內」的計分在偏斜的評分上把大部分分數送給了無感測器的基準——而詢問學習者投入對他們的意義，使同一測量從 64.6% 提升到 71.5%，證明決定這類分析能宣稱什麼的，是[[self-report-measures|自陳]]標籤，而不只是感測器。

- **公平性約束需要留出的受試者才站得住。** 一個多模態注意力估計器的性別導向正則化器，把驗證 MAE 差距從 0.02 降到 0.005，但在留出的受試者上卻同時擴大了差距與最差組別誤差，因此任何投入感測的主張都應納入考量子群、重複的受試者層級驗證（[[student-attention-estimation-fairness-2026|Fragkiadakis 等（2026）]]）。

- **投入作為學習者建模的訊號：** [[engagement-intensity-learner-modeling|投入強度作為學習者建模訊號]]用投入強度為適性 AI 系統提供資訊，把投入指標定位為[[student-modeling|學生建模]]與[[adaptive-learning|適性學習]]的輸入，而不只是評量輸出。

**完成可以是投入的衡量——只要任務符合時間。** 在一項預先註冊的佛蘭德斯[[rct|試驗]]中，2,440 名[[secondary-education|中等]]學生裡，退出被當作結果而非干擾：該模組安排在三個 50 分鐘的督導時段內，因此停止的學生是選擇退出。分派到課程裁適聊天機器人使完成率提高 13.2 個百分點（對照組基準為 23.8%），而通用聊天機器人則沒有顯著變化。兩種工具也篩選出不同的完成者。通用組保留了先前成就較高（0.079 個標準差，p < 0.001）與基線自信較高（p = 0.007）的學生，而裁適組大致中和了能力篩選（差異 0.032 個標準差，p = 0.082）（[[polanco-dewitte-curriculum-tailoring-premium-2025|Polanco-Jiménez & De Witte，2025]]）。因此，差異性流失既是一項可報告的投入結果，也是對任何僅以完成者計算的學習估計的威脅。

## 投入與學習之別

研究中的一個核心主題是，投入與學習必須被區分。產生高投入（任務時間、互動量）的 AI 工具，若投入是被動的、或替代了理解所需的[[cognitive-offloading|認知工作]]，就可能不產生學習——見[[genai-performance-vs-learning|表現與學習之別]]。反之，有生產力的掙扎與[[desirable-difficulties|合意困難]]即使表面投入感覺較低，也能產生學習。因此投入最好被視為一種*機制*——其價值在於它反映或促成了有意義的[[cognitive-psychology|認知處理]]——而不是終點結果。

這個區分不是紙上談兵。[[pramod-agentic-ai-motivational-pathways-2026|Pramod 與 Patil（2026）]]把投入置於其 PLS-SEM 模型的核心，一端是動機與[[community-of-inquiry|社會臨場感]]，另一端是*知覺到的*表現——這是他們模型中最大的係數，但仍然是一種知覺，而不是學習的測量。

投入也是學習發生的回合的前提，而這可以逐回合而非逐次測量。在家教訓練中，同一段對話在兩個目標下看起來非常不同：只依評定學習訓練時，76% 的學生留到最後一回合，而任何同時獎勵投入的目標都維持 95–97%，相對於未訓練基礎模型的 42%（[[li-tutor-engagement-rl-2026|Li 等，2026]]）。僅學習獎勵的訓練在第三回合達到高峰，到第七回合降至 0.10，因為已經洩漏答案的家教不再獲得額外分數，而離開的學生也沒有後續回合。在那裡，投入並未與學習競爭；它是讓後續學習回合得以存在的原因。

## 教學法中介了 AI 對投入的影響

一份關於[[higher-ed|高等教育中的 AI]]的系統性綜合（[[long-ai-higher-ed-engagement-teaching-methods-2026|Long 等，2026]]）強調，AI 工具所嵌入的**[[teacher-role|教學]]方法是決定它能否讓學生投入的關鍵中介**。聊天機器人、適性系統與預測分析，在互動式教學法——翻轉教室、[[project-based-learning|專題導向學習]]與有鷹架的[[feedback|回饋循環]]——之中部署時，最能提升投入，而非作為獨立工具。該回顧將此形式化為 **PMAISE 模型**（[[pedagogy|教學法]]對學生投入的 AI 中介，Pedagogical Mediation of AI for Student Engagement），描繪 AI [[ai-technologies|技術]]、教學策略與投入的情意、行為、認知面向之間的對齊。其意涵是，投入結果由工具*與*周遭的[[learning-design|教學設計]]共同生產：同一個 AI 可以在某種教學法中放大投入，在另一種教學法中抑制它。

一個二維的解釋從教學端說明同一點。Al Nafjan 的嚴謹—承諾對齊架構（Rigor–Commitment Alignment Framework）把生成式 AI 下的投入視為由任務的要求程度與教師對學生學習的承諾程度共同決定，並預測四種組態（[[al-nafjan-genai-eap-writing-engagement-2026|Al Nafjan，2026]]）。弱嚴謹加弱承諾（忽視型）與弱嚴謹加強承諾（放任型）都會落向表面使用，因為沒有任何東西要求學生評估或證成工具所產出的內容。高嚴謹加薄弱支持（懲罰型）被預測會把學生推向隱藏而非負責地使用，只有高嚴謹加高支持才被預測會產生深度、能動的投入。

該架構的承重主張是放大而非因果。四種組態之間的差異，應會隨著生成式 AI 變得容易取得、隨著評量獎勵最終成品、隨著寫作歷程持續不可見而擴大，因此工具放大的是任務與教師早已設定的條件，而不是自行創造投入型態。Al Nafjan 指出該架構是命題式的、尚未檢驗，這使四種樣貌成為等待實證檢驗的預期，而非觀察到的效果。

**學生問家教的問題是調節，不是資訊請求。** 將 18 名大學生向 GPT-4o [[physics-education|物理]]家教提出的 112 個自發問題編碼，得到 131 個後設認知功能碼：監控出現在 87 個問題、計畫 37 個、評價僅 7 個（[[kim-student-questioning-physics-tutoring-2026|Kim 與 Jho，2026]]）。監控伴隨最深的對話式採納，而評價性問題沒有產生任何最高層級的回應。界定問題是最常見的意圖，占問題的 32.1%，高於求解請求的 23.2%。與家教互動時的投入，展現在學生在索求答案之前問了什麼。

## 與相關概念的連結

學生投入與[[motivation|動機]]、[[self-determination-theory|自我決定理論]]相連，作為其心理驅力；也與[[student-experience|學生經驗]]相連，作為其生活脈絡。其測量依賴[[learning-analytics|學習分析]]與[[educational-measurement|教育測量]]，它們提供操作化上述面向的[[quantitative-research|量化]]工具。深度與淺層投入的區分，直接連結到[[self-regulated-learning|自我調節學習]]（自我調節的學習者會策略性地投入）、[[cognitive-offloading|認知卸載]]與[[cognitive-offloading|過度依賴]]（淺層依賴作為失敗模式），以及[[metacognition|後設認知]]。在系統設計上，投入訊號饋入[[student-modeling|學生建模]]與[[adaptive-learning|適性學習]]，而投入結果也出現在[[research-methods-aied|研究方法]]對 AI 教育介入的評估中。

- **學習者特質調節 TTS 對話式課程（2026）：** 在 LLM+TTS 生成的師生、生生與師師對話課程中，[[experiential-learning|經驗學習]]風格與批判性思考傾向和對話格式對 ARCS 導向動機有顯著交互作用，顯示 AI 生成的對話內容會依學習者輪廓而有不同的動機效果（[[watanabe-dialogue-format-learner-characteristics-2026|Watanabe 等，2026]]）。

- **小學階段的面向特定增益（2026）：** 一項為期九週、301 名 5、6 年級學生參與的生成式 AI 支持 L2 [[writing-education|寫作]]課程，提升了行為與情緒投入，但認知與後設認知投入未變，作者並指出寫作期間自我監控減少是一項持續的風險（[[genai-writing-program-primary-l2-motivation-engagement|Lu 等，2026]]）。這個型態是上述投入與學習之別的具體案例：更多活動與更多愉悅並沒有轉化為更深的處理。

- **分離也可能反向發生（2026）：** 在一門為期 12 週的職業室內設計課程中，嵌入 LLM 教學助理的沉浸式 VR 工作室，在認知（d = 0.90）與行為（d = 0.75）投入上高於傳統[[project-based-learning|專題導向]]教學，而情意投入沒有顯著差異（d = 0.38）——這與上述 L2 寫作案例正好相反（[[ai-ive-pbl-vocational-design-creativity-2026|Jin 等，2026]]）。此處認知與行為的增益伴隨*較低*的回報認知負荷，作者歸因於助理吸收了搜尋與跨學科整合的心力。對照寫作案例，這兩項研究顯示，AI 支持的介入會移動哪一個投入面向，是設計的屬性——話語密集的沉浸式[[collaborative-learning|協作]]相對獨自寫作支持——而不是 AI 輔助的一般屬性，且不能從高擬真或智慧回饋就假定有情感上的優勢。

- **AI 素養透過心理資源作用於投入（2026）：** 一項針對中國鄭州 1,198 名大學生的調節式中介研究（[[ai-literacy-learning-engagement-psych-capital-2026|Wang，2026]]）把投入建模為[[ai-literacy|AI 素養]]的結果，而非工具使用的副產品。AI 素養直接預測學習投入，也透過建立心理資本間接預測，間接路徑約占總效果的一半——部分中介，因此技術能力只有部分透過它所產生的心理資源轉化為投入。專業承諾這個以認同為基礎的變項，調節了心理資本到投入的連結，本身卻沒有直接效果；而心理資本轉化為投入的幅度，在把自己視為將進入該專業的學生身上明顯更強。這個型態是上述「學習者特質會調節 AI 如何影響投入」最清楚的現有例證。

- **AI 課前練習可以提升現場參與（2026）：** 一項預先註冊、759 名 MBA 學生的田野實驗發現，以語音式 AI 討論夥伴備課，使後續場次的自願貢獻提高約 31%，但僅在第二次使用之後；第一次使用之前的參與反而較低（[[assigned-ai-preclass-student-engagement-2026|Wang 等，2026]]）。

- **退出是輪次層級的動作，不是穩定狀態：** [[rho-disengaged-conversational-behaviors-2026|Rho 等（2026）]]把 Math Nation 中學生向 AI 可教代理發出的 5,522 則話語，編碼為六類對話式退出（假回答、嘲弄、消失、鏡射、保留、隨機／雜訊），發現投入率在話語中占主導的 75.7%。假回答與嘲弄對後測分數的盛行率關聯，並未通過人工標註的敏感度檢驗。與投入相關的結果是序列分析：表現最高的群集結合了中度退出與強烈的回復到投入轉移（保留 → 投入 p = 0.83），而最低的群集顯示持續的自我迴圈而無回復（投入自我迴圈 p = 0.96）。保留是唯一傾向持續而非化解的退出類型——持續與修復之別，而非有無之別，才是區分投入軌跡的關鍵。

## 對實務的意涵

**給教師**

- 在介入之前先選好結果測量。如果目標是持久的學習，就測量無輔助的表現；興趣與滿意度調查不會告訴你工具有沒有效。
- 當認知負荷也上升時，對愉悅感的上升保持懷疑。在群集隨機的例子中，較高的興趣伴隨略高的外在負荷，且沒有成就效果——愉快，但未必有生產力。
- 區分正在工作的學生，與看著精緻成品出現的學生。要求理由，而不是產出。

**給開發者**

- 為你宣稱的面向設置測量。發布任務時間或點擊指標並稱之為投入，會把行為活動與認知投注混為一談，而這正是證據所警告的錯誤。
- 不要期待投入類型之間會轉移。提升情境興趣並不意味著提升認知投入，因此只為興趣最佳化，可能提高使用量而讓學習持平。
- 特別留意新手身上的努力貶值，因為光是可得性就可能降低努力的知覺價值。

**給研究者**

- 報告面向與工具，避免只寫名詞。既然自陳與紀錄會分歧，「投入增加」需要在同一句話裡交代其操作化。
- 避免從情意推論成就。群集隨機的分裂結果，就是同時報告兩者（包括虛無結果）的範式。

## 常見誤解

**「投入上升，學習就上升。」** 這是 AI 投入文獻中代價最高的推論，而文獻裡有一個乾淨的反例。[[domain-specific-chatbot-stem-enthusiasm-2025|Rücker 與 Becker-Genschow（2025）]]比較 195 個隨機分派的九年級班級，上一堂希羅法的課：聊天機器人組的興趣與接受度大幅攀升，而知識測驗沒有顯示組別×時間交互作用，因此兩個結果走在不同的軌道上。實務教訓是：該測量的是工具理應服務的學習結果，而不是它產生的熱情。

**「投入是一件事，任務時間就能測量它。」** 這個構念是多面向的，而其面向在設計上就會分歧：學生可以行為上活躍——點擊、累積時間——而認知上淺薄，被動接受產出。對此構念的[[self-report-measures|自陳]]與互動紀錄測量不可互換，這就是為什麼在未指明面向與工具之前，關於「投入」的主張無法解讀。

**「行為活動越多，投入越深。」** 往往相反。對 AI 的深度認知投入能預測學習，而淺層行為投入則預測風險文獻中主導的[[cognitive-offloading|過度依賴]]與學習排擠；[[polished-artifacts-fragile-engagement-2026|精緻成品]]是典型案例，乾淨的產出顯示有活動，但思考並未發生。忙碌的互動紀錄與退出是可以並存的。

**「AI 預設就會讓學習更有趣。」** [[ai-availability-student-motivation|AI 可得性與動機]]顯示，光是知道 AI 可用，就可能降低努力投入的知覺價值，對新手學習者尤其如此。投入受期待、價值與知覺勝任的形塑，不亞於工具特性，並且隨任務、情境與學習者而異——某位學生的深度投入，是另一位學生的追逐產出。
