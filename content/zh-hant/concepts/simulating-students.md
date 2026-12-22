---
title: 模擬學生
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/simulating-students"
source_updated: "2026-12-17T20:22:47-05:00"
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
connected_faqs: [checking-whether-educational-ai-works, making-simulated-students-behave-like-learners, how-can-ai-assist-with-educational-research]
connected_resources: [learnoids]
foundations: [agentic-ai, teacher-role]
technology: [cognitive-diagnosis, generative-ai, intelligent-tutoring, knowledge-tracing, llm, pedagogical-agent, simulation, student-modeling]
audience: [instructors]
confidence: high
connected_concepts: [learners, simulation, virtual-labs, student-modeling, ai-assisted-educational-research, knowledge-tracing, cognitive-diagnosis, agentic-ai, pedagogical-agent, intelligent-tutoring, adaptive-learning, personalized-learning, generative-ai, llm, learning-analytics, teacher-role, ai-avatars-and-synthetic-instructors]
connected_articles: [muller-role-prompted-gpt-empathetic-communication-2026, radmehr-alps-simulated-students-long-horizon-2026, rudolph-llm-simulated-counselling-clients-2026, hachimi-ii-learner-behavior-modeling-student-simulation-2026, tutorloop-sensor-cognitive-feedback-2026, llm-student-simulation-teacher-insights, llm-student-simulation-misconception-faithfulness, llm-educational-simulation-adhd, simulating-students-java-programming-errors-llms, adaptive-virtual-patient-psychotherapy-training, medeasy-ai-standardized-patients, simulating-students-diverse-cognitive-levels-2025, inside-llm-student-simulator-reasoning-2026, teachlm-post-training-llms-education, educasim-cs1-instructional-practice, bondurant-shaughnessy-ai-pedagogies-practice-2026, cogevolution-student-cognitive-evolution-agent-2026, lopez-pernas-llm-appropriate-student-support-2026, llm-agents-collaborative-problem-solving-simulation-2026, studentsim-llm-student-simulators, ai-web-agents-lesson-design-2025, simulating-learner-task-selection, durable-skills-measurement-ai-teammates-2026, agent-based-educational-science-2026, meds-math-education-digital-shadows-2026, swim-student-writing-simulation-2026, misconception-acquisition-dynamics-llms-2026, llm-distractor-generation-student-reasoning-2026, llm-simulating-student-scientific-thinking-2026, simulated-students-tutoring-dialogues-2026, simulating-novice-students-machine-unlearning-2026, student-development-agent-risk-free-simulation-2025, preservice-teachers-noticing-ai-simulations-2026, beagle-grounded-learner-emulation-2026, llm-goal-selection-self-directed-learning-2026, li-tutor-engagement-rl-2026, duan-kaser-knowledge-aligned-student-error-simulator-2026, abukhanova-ai-student-teachers-lesson-planning-2026, dai-support-teaching-practice-self-efficacy-2026, fadel-learnoids-one-million-synthetic-students-2022]
connected_podcasts: [the-leaderboard-illusion]
connected_videos: [ai-tutor-buyers-guide]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **模擬學生** —— 以基於 LLM 的代理來建模學習者的行為、認知與社會動態，用於教育研究、設計與培訓。模擬學生讓研究者得以評估教學取向、建模多元的學習者樣貌、在部署前測試教育 AI，以及培訓教師——這些工作若要用真實[[learners|學習者]]有系統地做，往往困難、緩慢，或在倫理上受到限制。

## 值得思考的問題

- 如果你得打造一個 AI「學生」來練習教學，什麼會讓你覺得它可信——而一個總是給出正確答案的系統，為什麼可能反而是真實學習者的糟糕替身？
- 能幹的 AI 給出完美答案，真實學生給出不完美的答案，兩者之間的落差就是「能力悖論」。你在自己與 AI 相處的經驗中在哪裡見過這種張力，而你認為要讓一個模擬學習者真正逼真，需要什麼？
- 有哪些[[ethics|倫理]]與實務上的理由，會讓你寧願在模擬學生身上測試一套家教系統或[[curriculum-design|課程]]，而不是在真人身上——而你懷疑這種取捨引入了哪些效度風險？
- 模擬學生可以在表面上不像人，卻仍具「知識論上的忠實」。在你繼續讀下去之前，你想像中「可信的表面」與「對學習者實際所知之真實模型」之間有何區別？
- 你要如何判斷一項由模擬學生產出的發現，是否值得信任到足以改變你教真人的方式？

## 引言

模擬學生是一種[[research-methods-aied|方法論]]工具：以代理代替真實學習者，讓家教系統、課程與教學策略得以被評估與迭代，而不必招募一批批人類學生。[[llm|大型語言模型]]使這個範式遠比其前身的規則式模擬學習者更具可擴展性、語言上也更逼真，同時也帶來新的效度挑戰。

AI 中介的近似物把核心問題磨得更鋒利：模擬代表的是誰，以及教師應該注意到什麼。在數學師資培育中，[[bondurant-shaughnessy-ai-pedagogies-practice-2026|以文字呈現的模擬學生作品與聊天機器人夥伴]]用於演練，延伸了原本就組織專業訓練的「實務的近似物」。一項[[conversational-ai|聊天機器人]]研究產出四種不同的提問樣貌，然而職前教師的[[self-assessment|自我評估]]與觀察者記錄的互動品質並不一致，這使得能增加追問與探索性提問的自動化演練後[[feedback|回饋]]，成為有用但不充分的指引。模擬器、受訓者與回饋三者必須一起讀。模擬讓教師能注意到什麼，也由它的設計決定：在[[preservice-teachers-noticing-ai-simulations-2026|Galiç 等人（2026）為期三週的等號介入]]中，17 位職前數學教師在關注、詮釋與形塑之間移動，而不是走一條固定序列。但一對一、以文字為基礎的設置，使「形塑」塌縮成提問與[[prompt-engineering|提示]]；而以迷思概念為先的設計，把注意力拉向錯誤偵測，而非學生的強項。模擬器決定了受訓者能演練教學的哪一個切片。

單靠監督式微調，只能讓模擬器微弱地以提示中的能力為條件，因為其目標獎勵的是複製回應文字，而不是把回應品質與能力綁在一起。[[cross-ability-preferences-item-difficulty-2026|Fernandez 等人（2026）]]改以直接偏好優化來對齊模擬器，其偏好對由學生 IRT 能力差距所形成的配對構成；在 CodeWorkout 上，這種配對勝過所有直接預測難度的基線，且在 1B 規模上，於每一項難度指標都勝過 SMART 模擬器，同時產生分布上更逼真的回應。

## 為什麼要模擬學生

- **評估教學法：** 以可控、可重複的方式，在眾多學習者樣貌上測試教學取向。
- **建模多元學習者：** 捕捉認知層次、學習風格、[[prior-knowledge|先備知識]]與[[misconceptions|迷思概念]]上的變異，而這種變異在真實班級中難以湊齊。
- **測試教育 AI：** 在實際上線前驗證家教與[[assessment|評量]]系統，並產生訓練資料。
- **[[teacher-education|師資培育]]：** 讓教師在模擬的、往往不完美的學習者身上練習家教與班級經營。

- **模擬涵蓋的是最簡單的學生，而且很少經過驗證。** 十二位教導 LLM 學生的教師回報了過於複雜的語言、缺少情緒、不自然的專注與知識跳躍，而這些模擬只代表了四種真實學生行為象限中的一種——同時，模擬學習者的研究中只有 3% 在使用後對其進行驗證（[[llm-student-simulation-teacher-insights|Martynova 等人（2026）]]）。

## 核心挑戰：逼真的不完美

學生模擬的關鍵困難在於，LLM 被訓練成產生正確、打磨過的答案的「有幫助的助理」。然而真實學生並不完美——他們犯下具特徵的錯誤、抱持迷思概念，並且逐步學習。一個回答完美（或過於隨機）的模擬學生，並不是學習者的有效模型。研究將此概念化為**能力悖論**：能力廣泛的 LLM 被要求模仿只具部分知識的學習者時，會產生不真實的錯誤模式與學習動態。[[llm-simulating-student-scientific-thinking-2026|Nguyen 與 Cao（2026）]]為這種偏移指出了方向。對照取自 49 堂符合 NGSS 的科學課的課堂內嵌學生想法，六個模型把多數想法維持在預期知識範圍內，約三分之二維持在目標閱讀程度或以下。它們恰好在學習者年紀最小之處超標：[[k-12|小學與國中階段]]的想法更常超出目標年級的知識範圍與閱讀程度，而課堂想法整體而言比學生想法更偏向較廣的推理、更多技術詞彙，以及更少的不確定標記（「maybe」、「it seems」）。模型選擇也不是單一維度——一個能貼近課堂想法的系統，仍可能把它們講得高於年級程度，因此修補通常是教學性的，因為明確的年級程度重新提示能把多數模型拉回範圍內。要處理這個問題，必須約束模擬，使其反映真實的知識論狀態——學習者知道什麼、錯誤如何構成、狀態如何演變——而不是模型完整的能耐。技法包括以[[knowledge-graph|知識圖譜]]或[[knowledge-tracing|知識追蹤]]模型為基礎的認知原型、明確的知識論狀態規格，以及學習的狀態轉移模型，而不是單純以人物設定為條件的角色扮演。

**繼續參與的意願是一條獨立的保真度軸線。** 模擬學生必須能夠離開，而助理模型從不離開。在七個教育對話語料庫上，依行為、情感與認知投入（0–4）進行盲評，真實學生與真實家教平均為 2.06、2.09 與 1.37；真實學生與 LLM 家教為 2.48、2.42 與 1.87；LLM 學生與真實家教為 2.79、2.68 與 2.26；完全合成的對話則為 2.99、2.98 與 2.65（[[li-tutor-engagement-rl-2026|Li 等人，2026]]）。每一個合成的一方都提高了分數，這意味著針對它訓練的家教，是在對一個參與度異常高的學生進行訓練。當一個受過教學訓練的家教遇到一個可以退出的學生時，代價就顯現了：它的解答洩漏率從 8.2% 升到 53.2%，且有 22.4% 的對話提早結束。

另一種槓桿是移除知識，而不是約束輸出。在 Mistral-7B 中壓抑 16 個指定的知識成分，使準確率從遺忘比例 10% 時的約 0.75 降到 40% 時的低於 0.5，而基礎模型維持在 0.85 左右；被壓抑的知識經證明可透過監督式再學習與教練引導的對話回復（[[simulating-novice-students-machine-unlearning-2026|Song、Guo 與 Lin，2026]]）。

人物設定的穩定性是互動設計問題，而不是模型選擇問題：以五個 LLM 交叉三種提示設計與四種[[neurodiversity|ADHD]]強度的人物設定，腳本化、以任務為錨的互動消除了觀察者評定的行為漂移——比未腳本化的對話少了多達 97%——而在沒有明確人物設定指示的情況下，基線的學生表徵偏向高 ADHD 症狀（[[llm-educational-simulation-adhd|Gonnermann-Müller、Haase 與 Leins（2026）]]）。

- **錯誤多樣性是模擬的目標，而不是雜訊。** KASER 訓練一個學生程式碼模擬器，以程式碼相似度、錯誤匹配與多樣性作為獎勵；在真實的 Java 與 Python 提交上，它在每位學生的錯誤預測與每道題目的錯誤涵蓋上優於提示與微調基線（[[duan-kaser-knowledge-aligned-student-error-simulator-2026|Duan 等人（2026）]]）。
- 相反的失敗也會發生：在一項盲研究中，專家標註者把 196 份 LLM 生成的 Java 提交中的 164 份（83.7%）誤判為人類所寫，因此模擬器的錯誤在功能上可能與真實錯誤難以區分——儘管與真實錯誤的對齊程度隨題目難度上升而下降（[[simulating-students-java-programming-errors-llms|Keramati 等人（2026）]]）。

以角色扮演提示的 LLM 在感知軸上也失敗。[[thome-perceived-text-complexity-student-profiles-2025|Thome 等人（2025）]]讓 ChatGPT-4o 與 Claude Sonnet 3.5 分別以 193 位真實學生各自的角色，評估德語句子的難度。即使揭示了 12 個標籤，模型的表現仍不如平均基線——RMSE 1.171 與 1.252，對比 1.070——而且標籤分布錯位：兩者都集中在簡單標籤，而學生把 45.27% 的測試句子評為非常簡單。以人物設定為條件的角色扮演，尚未能重現目標受眾如何體驗文本。

[[zhang-interview-informed-llms-survey-response-modeling-2026|Zhang 等人（2026）]]為學生模擬加上問卷回應軸，依每個人的訪談逐字稿生成 BREQ 回應，使訪談內容對某些模型改善了對齊與多樣性，而人口統計變項貢獻甚微。LLM 回應在每一種條件下都產出不足的人類變異性，且題項層次的模仿並未重建測驗層次的心理計量結構，因為只有 Claude 搭配訪談提示在相對自主性指數上改善了對齊。

以預測的行為模型作為生成條件，不需[[llm-training-and-fine-tuning|微調]]也能運作：一個免訓練的框架從[[knowledge-graph|知識圖譜]]建立每位學生的認知原型，並以該原型為束搜尋候選評分，報告模擬準確率提升 100%（[[simulating-students-diverse-cognitive-levels-2025|Wu 等人（2025）]]）。其品質隨學生的認知層次上升，因此較弱的學習者仍是最難模擬的情況。

- **預測學習者，而不是扮演學習者。** [[hachimi-ii-learner-behavior-modeling-student-simulation-2026|Jiang 等人（2026）]]把模擬重新界定為第三人稱預測：由學習者歷史建立的學生模型提供先驗，推論出的學習者狀態約束下一個動作，模擬出的能力分布以 Wasserstein-1 距離計，落在比真實分布近 2.4–8.4 倍的位置。

CogEvolution 建模的是認知動態，而不是靜態的人物設定——一個 [[icap-framework|ICAP]] 深度感知器決定每次狀態更新的幅度，演化式更新則維持在最近發展區半徑之內——達到 R²LC = 0.92，而靜態代理為 0.45，移除 ICAP 模組後降到 0.58（[[cogevolution-student-cognitive-evolution-agent-2026|Zhang 等人（2026）]]）。

**漂移是時間視野的問題，不是人物設定的問題。** [[radmehr-alps-simulated-students-long-horizon-2026|Radmehr 等人（2026）]]顯示，逐回合生成會在軌跡拉長時失去所指派的樣貌，而在生成動作之前先規劃與樣貌對齊的區段，即使每個樣貌只有三條真實軌跡，仍能維持密度與評審評定的一致性。

## 保真度重於表面逼真

效度是核心關切：模擬學生只有在行為**知識論上忠實**——反映所欲模擬學習者的知識狀態——而不只是語言上說得通時，才有用。研究警告[[ai-sycophancy|諂媚]]，也就是「模擬學生」只是一味同意家教，而不是展現它本應體現的迷思概念。這連結到[[trust-calibration|信任校準]]，以及更廣的問題：評估一個代理是否真正建模了某個構念，而不是複製表面行為。

這種失敗已被量化：在從 4B 到 120B 參數的七個模型中，模擬器不論收到何種回饋，幾乎以一致的比例翻轉到正確答案，因此輸出相似度完全不能說明其背後的信念狀態；而以選擇性翻轉分數（Selective Flip Score）訓練，把忠實度提升了最多 +0.56（[[llm-student-simulation-misconception-faithfulness|Do、Sonkar 與 Sachan（2026）]]）。

**模擬個案移除了澄清階段，受訓者的行為也隨之改變。** [[rudolph-llm-simulated-counselling-clients-2026|Rudolph 等人（2026）]]在 GeCCo 類別系統下，比較 64 場人對人的聊天諮商角色扮演與 74 場人與 LLM 的對話（Mixtral 8x7B，4-bit），發現 LLM 個案會直接揭露提示中內嵌的問題，而不是繞著它打轉。因此諮商者在 17.63% 的編碼行為中達到問題解決，對比人類個案時的 10.67%；他們更依賴事實反映而非促進性引導，也更常以形式性話語結束會談（11.95% 對 5.95%）。設計上的後果是：主要建立在模擬個案上的課程，訓練的是會談的後半段——引出不情願的陳述，正是模擬個案跳過的部分，因此一個讓個案有所保留的提示能把這一段補回來。

模擬病人可以產生一種「感受到的成長」，卻沒有行為改變的證據。一場以角色提示的 GPT-4o 對話，使醫學生自評的溝通能力提高 0.94 分，而他們對其回饋有用性的評價與此提升無關，且沒有對照組能把練習與新奇效應分開（[[muller-role-prompted-gpt-empathetic-communication-2026|Müller 等人，2026]]）。

## 與其他概念的關聯

模擬學生位於[[simulation|模擬]]、[[student-modeling|學生建模]]與[[knowledge-tracing|知識追蹤]]的交會處。它是[[generative-ai|生成式 AI]]在教育中的一種獨特用途（建模學習者而非教導學習者），也是[[agentic-ai|代理式 AI]]多代理系統的一種應用。它支持[[intelligent-tutoring|智慧家教]]、[[adaptive-learning|適性學習]]、[[personalized-learning|個人化學習]]與[[teacher-role|教師角色]]的發展，並與[[professional-training|專業訓練]]中的病人模擬重疊（例如[[special-education|特殊教育]]與[[medical-education|醫學教育]]情境）。在範式層次上，[[agent-based-educational-science-2026|Zhang、Jiang 與 Tang（2026）]]把它延伸到評估之外：他們的立場論文主張，教育科學的理論與其資料及方法裝置之間存在結構性錯配，並提出以代理為基礎的教育科學——代理建模學習者、教師、[[parents-and-families|家長]]與同儕。在這種取徑中，模擬裝置本身（而非個別代理）作為研究工具，產生時間延展的發展軌跡與反事實設計，這些在教室中執行起來緩慢、昂貴或倫理上不可行，並把實證資料重新定位為校準、驗證與邊界條件。該論文並未報告任何對此的實證驗證：學生發展代理只在概念上被指定，作者自己的回顧也承認[[llm|LLM]]仍未能捕捉個體間的變異，且驗證生成式社會模擬仍是該領域未解的挑戰。「模擬將改變證據與複製如何運作」的主張是一項提案，而不是已展示的結果。

一項實證性的配套研究出自同一團隊：一個學生發展代理在 MAIC 平台上預測 42 位真實學生課後的非認知成果，在全部五個面向的 RMSE 上都勝過課前平均基線（[[student-development-agent-risk-free-simulation-2025|Jiang 與 Zhang，2025]]）。它的目標是發展而非行為——代理的狀態會饋入其後續動作——而主張在代理上做原型，可以讓學生不必參與研究最不確定的階段。

## 模擬學生與學生建模之別

關鍵區別在於**表徵真實學習者**與**生成合成學習者**。[[student-modeling|學生建模]]是為實際學生建立運算表徵——他們知道什麼、感受什麼、需要什麼——以便適性系統能為*那位*學習者個人化教學。相較之下，模擬學生是*按需創造*虛構學習者，不是為了服務某個真實個體，而是代替一個群體，讓教學法與[[ai-technologies|AI 系統]]能在離線狀態下被測試。

兩者互補而非競爭。高保真的模擬學生通常*包含*一個學生模型（一個知識論狀態、一組迷思概念、一個[[student-engagement|學生投入]]樣貌），並援用[[student-modeling|學生建模]]與[[knowledge-tracing|知識追蹤]]所形式化的同一批構念。兩者共有的效度挑戰相同：表徵必須忠實反映學習者的真實狀態，而不是系統的預設行為。但*目的*不同——學生建模診斷真實學習者以便對其採取行動；模擬則編造學習者以供測試或訓練。這就是為什麼模擬學生的研究日益被用來稽核 AI（見下文），而學生建模的研究仍朝向即時的[[adaptive-learning|適性學習]]與[[personalized-learning|個人化學習]]。

**數位孿生**一詞被用在這兩邊，但不該如此。實驗室機台的孿生鏡射設備狀態，屬於[[virtual-labs|虛擬與遠端實驗室]]；學習者的孿生則是一個維持得夠新、足以向前推演的學生模型——這正是模擬學生所需，也是模擬學生借用資料模型卻不借用該比喻的原因。

鏡像問題則反向而行。[[ai-avatars-and-synthetic-instructors|AI 化身與合成教師]]模擬的是教的人而非學的人，因此模擬學生把方法攤在檢視之下，而合成教師站在學習者面前，學習者既是受益者也是評判者。

## 兩軸保真度：行為吻合與引導回應性

[[studentsim-llm-student-simulators|StudentSim（Yang 等人，2026）]]把效度問題形式化為兩項必須同時成立的要求：**行為保真度（F）**——模擬器多吻合學生自身的回應——與**引導回應性（R）**——它多可靠地朝家教引導所指之處更新。其[[benchmark|基準]] StudentSimEval 把公開的學習者資料集（西洋棋、第二語言英語寫作、[[math-education|數學]]）轉成標準化的逐學生協定，任何模擬器都可在此擬合，並在留出的紀錄上評分。兩階段**先池化再特化**的流程（共享的行為模式池加上逐學生的轉接器）產出一系列在兩軸上都強的模擬器，勝過領域特定的狀態追蹤（在 R 上弱）與僅靠提示的 LLM 角色扮演（在 F 上弱）。這為該領域提供了一套具體的兩軸詞彙，用以判斷一個模擬學習者是否真正有用，而不只是看似合理。作為概念驗證，一個凍結的 StudentSim 被用作西洋棋家教[[reinforcement-learning|強化學習]]迴圈中的獎勵，產出的家教被專家評為比以頂尖 LLM 模擬器為獎勵、或完全不做 RL 訓練的家教更準確、引導更好、也更個人化。

學生模擬器重現可觀察的動作，卻無法重現動作背後的潛在推理。INSIDE 微調模型在每次動作前生成一段內部對話，在生成的推理與真實程式碼編輯之間達到最高的對齊（熟悉題目 51.8%，未見過的題目 57.9%），且未犧牲動作保真度（[[inside-llm-student-simulator-reasoning-2026|Niousha 等人，2026]]）。

## 描述而非模擬：單一代理何時勝過模擬群體

一個反覆出現的問題是：模擬一群學習者，是否是預測真實學生表現的最佳方式。[[ai-web-agents-lesson-design-2025|Wang、Mitchell 與 Piech（2025）]]提供了一個引人注目的反向結果：若目的是**在學生實際參與之前評估一段線上[[learning-design|學習設計]]經驗**——預測輟學與完成，並給出設計回饋——那麼一個自主走完課程、產出豐富[[student-experience|學生經驗]]描述的**單一「描述型」[[agentic-ai|網頁代理]]**，勝過直接模擬一群學生。他們的模擬學生（以人物設定為條件、抽樣以吻合預測完成率的代理）展現的行為幅度遠小於真實學習者——在五堂測試課上的一百個代理，只重現了真實學生走過路徑的約 **4%**——對課程難度也幾乎沒有提供洞見，運算成本卻高出許多。單一的先描述再預測流程（把代理產生的描述饋入[[llm|LLM]]以預測結果），在一門大規模的全球 CS1 課程上達到最佳的輟學分布預測（平均 JSD 0.060，勝過所有基線）。這對該領域是一個有生產性的邊界結果：當目標是結果預測或設計評論時，模擬學生的*分布*可能並不必要——甚至可能適得其反——因為對經驗的忠實描述，比一小片模擬軌跡承載更多訊號。它同時暗示，模擬的角色可能被限定在某些問題上（例如稽核 AI 如何對待多元樣貌，或培訓教師），在這些問題上，涵蓋真實的學習者變異比聚合結果預測更重要。

## 真實資料學生模型與互動式練習

兩條 2026 年的研究線索凸顯了模擬的實務價值。第一是**真實資料學生模型**——[[teachlm-post-training-llms-education|TeachLM]] 以 100,000 小時真實一對一家教與學生互動（經嚴謹匿名化）訓練學生模型，產出的合成學習者能對家教行為進行快速、可擴展、可複製的多回合評估；這回應了純粹以提示工程打造的學生模擬器在真實性與多樣性上的不足。第二是**互動式教學擬像**——[[educasim-cs1-instructional-practice|EducaSim]] 使用生成式代理（具人物設定、以課程為基礎的記憶，以及 LLM 作為評判的語音神諭）為受訓教師模擬小組討論課，加入可執行程式碼與語音互動，以及結構化的課後回饋與[[reflection|反思]]，並在大規模[[online-teaching-and-learning|線上課程]]的尺度上展示了低成本、接受度正向的體驗式[[pedagogy|教學]]。兩者都指向模擬不僅服務於評估，也服務於動手做的教師準備。

第三條 2026 年的線索關乎模擬器*如何*建造，而非它被用來做什麼，而它收斂到一個結論：提示設下的天花板，要靠訓練移除。[[swim-student-writing-simulation-2026|SWIM（Do、Kontak 與 Sachan，2026）]]把學生寫作模擬重新表述為以能力程度為條件的短文生成。它比較以[[rubrics|評分規準]]為基礎的提示、在真實分數與短文配對上做監督式微調，以及搭配由[[automated-essay-scoring|自動作文評分]]衍生的能力對齊獎勵的 GRPO，並以二次加權 Kappa 對每篇生成短文就其目標特質樣貌評分。提示即使對強大的專有模型也只給出有限的控制（最佳平均特質 QWK 為 Claude Sonnet 的 0.577、GPT-5.4 的 0.422，而提示一個開放的 7B 模型則近乎零），它對內容導向特質的對齊遠優於形式（0.695 對 0.458）。它產出一個理想化的高能力群體，正規化 Overall 分數平均 0.74，真實學生為 0.58；長度中位數 304 字，真實學生為 167。監督式微調把 7B 模型推到 0.474 ± 0.023，GRPO 推到 0.618 ± 0.005，這些增益在兩個策略從未訓練過的獨立評分器上仍成立，且訓練後的模型在沒有任何長度監督的情況下回復了人類的分數與長度分布。真實的低能力形式仍最難，因為訓練後的模型回復了語法，卻寫出太少的拼字與文法錯誤，而提示主要透過表面的破壞來模擬弱點。同樣的教訓從反方向出現於[[misconception-acquisition-dynamics-llms-2026|Liu 等人（2026）]]：他們對三個小型模型做指令微調，使其抱持代數迷思概念——資料的*組成*決定了結果。單一迷思概念會過度類化並損害正確解題，直到混入正確範例；數個迷思概念聯合訓練並無代價；而在任何資料量下，單靠最終答案的監督都無法習得迷思概念，使逐步解題軌跡成為必要的條件。

在 382 段留出的數學對話上，以七項基於參照的指標對九種模擬方法做基準測試，提示在對話行為（0.4998 對 0.6840）、ROUGE-L（0.1648 對 0.3212）與餘弦相似度（0.5460 對 0.7390）上都落後於微調（[[simulated-students-tutoring-dialogues-2026|Scarlatos 等人，2026]]）。然而測試中最佳的方法——在 8B 模型上做偏好優化——僅略勝監督式微調，且在錯誤上更差，而一項三位家教的人工評估重現了該排名。

架構能強制提示做不到的事：一個神經符號模擬器透過半馬可夫控制器與注入瑕疵的知識追蹤來施加[[self-regulated-learning|自我調節學習]]結構，達到 0.31 的行為分歧度，基線為 0.53（[[beagle-grounded-learner-emulation-2026|Wang 等人，2026]]）。把它的後設認知詞彙注入基線從未勝過 0.63，移除符號控制器則把分歧度推到 6.81，而在 71 位評審的圖靈測試中，它的軌跡與真實學生無法區分（52.8%，d′ = 0.15）。

## 以模擬學生稽核 AI

除了評估教學法，模擬學生也充當**稽核 AI 系統本身的測試載具**——在 AI 接觸真實學生之前，以可控方式探查它在多元學習者樣貌下的行為。[[lopez-pernas-llm-appropriate-student-support-2026|López-Pernas 等人（2026）]]說明了這一點：他們用三個 LLM 生成 4,500 個合成學生情境，以稽核當前[[llm|大型語言模型]]能否作為處方性的[[learning-analytics|學習分析]]推薦者，發現其對學生需求的敏感度有限，且跨模型之間嚴重不一致。用模擬群體來壓力測試 AI 的建議（而不只是用來訓練或評估家教），是這個範式日益增長的角色，這與[[ai-ed-evaluation|評鑑教育中的 AI]]密切相關，而當稽核意在揭露不同學習者類型之間的差別待遇時，也與[[equity-in-ai-education|公平]]相關。

一項更銳利的效度測試問的是：模型究竟能否重現人類的*選擇*。在一個改編的[[self-directed-learning|自主學習]]遊戲中，五個前沿模型利用了單一解法，而 175 位人類參與者在多個目標之間探索，因此一個代替學習者的模型放棄了模擬本應重現的行為（[[llm-goal-selection-self-directed-learning-2026|Molinaro 等人（2026）]]）。

模擬也能預先測試學習者的選擇：[[simulating-learner-task-selection|Noh 等人（2026）]]對兩份真實家教資料集擬合加性因素模型與貝氏[[knowledge-tracing|知識追蹤]]，讓 1,000 位模擬學習者在八種策略下選擇技能。風險趨避規則造成的過度練習約為其他策略的三十倍，而「略低於精熟」的約束把它降到 1.8 倍。

第二條稽核軸線是[[metacognition|後設認知]]與情意層面。[[meds-math-education-digital-shadows-2026|MEDS（Esposito 等人，2026）]]是一個 28,000 筆紀錄的資料集：14 個[[llm|模型]]各有 2,000 個合成人物，每一個都以人類人物與基線助理兩種身分各跑一次。它記錄 18 道高中[[problem-solving|數學題]]的準確率，以及[[self-report-measures|自陳式]]信心，和它所代替的學習者會回報的[[self-efficacy|自我效能]]與[[anxiety-and-stress|數學焦慮]]分數。它的稽核訊號是校準落差：Qwen 系列與 Ministral 3B 宣稱的信心高於 0.90，而準確率停滯在 0.55 附近；Grok 4.1 Fast、DeepSeek Chat 與數個 Mistral Small 變體則信心不足，Ministral 14B 與 Anita 24B 維持在合理對齊。同一批執行也暴露了一種更安靜的保真度失敗：人類模式的人物產出寬廣、合理的分數分布，但基線助理回傳幾近相同、自信、低焦慮的答案——那是預設的自我肖像，而不是模擬學習者的。這延伸了上述的推薦者稽核，探查模型對自身能力與情意的主張，並從一個意想不到的方向使效度警告更為銳利。由於 MEDS 的人物是依建構而加權，而非從真實母體抽樣，其作者把該資料集呈現為稽核以提示為條件的[[generative-ai|生成式 AI]]行為的觀察性資源，並明確表示它不能代替真實[[student-experience|學生資料]]。

## 模擬協作與社會動態

模擬也從個別學習者延伸到重現[[collaborative-learning|協作學習]]的社會動態。**參與者特定的 LLM 代理**——[[llm-agents-collaborative-problem-solving-simulation-2026|Fang（2026）]]在個別參與者的對話資料上微調 LLaMA 3.2-3B 代理，以在協作問題解決模擬中代表每位參與者，結合滑動視窗記憶與摘要化的記憶嵌入，以同時保留局部的發話輪替與主題連續性，並從經驗分布中以機率選擇發話者與主題碼。使用[[network-analysis|知識網絡分析（ENA）]]，模擬對話與真實對話在統計上無法區分（ENA 距離 0.17，遠在 95 百分位虛無閾值之內；置換檢定 p = 0.65），驗證了[[agentic-ai|LLM 代理]]能重現真實[[problem-solving|協作問題解決]]的發話輪替與主題碼軌跡。

2026 年的持久技能研究把模擬的慣常方向倒轉過來。不是模擬學生來稽核系統，而是系統模擬*隊友*來評量學生：一個執行 LLM 在 30 分鐘的小組任務中生成每位 AI 夥伴的發言，持有評分規準，並引導對話以製造目標技能得以出現的場合（[[durable-skills-measurement-ai-teammates-2026|Globerson 等人，2026]]）。在來自 188 位參與者的 373 場對話中，技能對應的引導把可評分證據提高到專案管理 92.4%、衝突解決 85%，顯著高於不受約束的獨立代理。AI 評量者是以兩位人類評分者校準，其彼此間的 Kappa 僅 0.45–0.64——這是有用的提醒：模擬器的上限，由人類對該構念所能達成的共識決定。

針對模擬器訓練出的成果也能遷移：TutorLoop 的強化學習代理在離線以模擬學生訓練後，未經重新訓練即原樣遷移到一個新的真實學習任務（N = 187），其較稀疏但時機更好的回饋勝過較密集的回饋（[[tutorloop-sensor-cognitive-feedback-2026|Xu 與 Zhang，2026]]）。

## 對實務的啟示

研究者可以在使用後驗證模擬器，並報告它涵蓋哪些學習者象限，因為很少研究這麼做，而模擬出來的人口偏向最簡單的學生。教師教育者可以在模擬個案中加入釐清階段，或把提示寫成讓個案保留問題，好讓受訓者練習引出一個不情願的敘述。教師發展人員可以腳本化以任務為錨的互動以維持人物設定的穩定，因為未腳本化的對話會漂移，而一對一的文字設置形塑了受訓者注意到什麼。教學設計者可以在學生接觸課程之前、當問題是成果預測或設計評論時，使用描述型代理而不是模擬群體。研究者可以同時依行為保真度與引導回應性來為模擬器評分，因為表面相似性無法說明答案背後的信念狀態。計畫主持人可以要求觀察者評定的回饋與模擬演練並行，因為受訓者的自評與觀察者於同一場演練中所記錄的品質並不一致。

## 常見誤解

- **「LLM 學生是夠好的代理。」** **模擬涵蓋的是最簡單的學生，而且很少經過驗證**：**十二位教師**在教導 LLM 學生後回報了**過於複雜的語言、缺少情緒**，以及其他偏離真實學習者之處。這個代理建模的是可處理的情況。
- **「一個有知識缺口的模擬學生，行為就像一個有同樣缺口的學習者。」** 在 Mistral-7B 中壓抑 **16 個指定的知識成分，使準確率從遺忘比例 10% 時約 0.75 降到 40% 時低於 0.5**，而基礎模型維持不變。這種退化是刻意工程化的，這正是它成為受控操弄而非模擬的原因。
- **「人物設定的穩定性是模型選擇問題。」** 它是**互動設計問題**：把**五個 LLM 交叉三種提示設計與四種 ADHD 強度的人物設定**，腳本化的差異跟隨的是提示設計而非模型。選擇更好的模型，並不能修好一個不穩定的人物設定。
