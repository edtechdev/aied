---
title: 教育中的機器人
created: "2026-12-09T04:35:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/educational-robotics"
source_updated: "2026-12-17T06:06:33-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
contributors: [editor]
type: concept
foundations: [computational-thinking]
pedagogy: [embodied-learning]
technology: [educational-robotics]
connected_faqs: [ai-guidance-children-under-13]
discipline: [stem education, cs education]
level: [k 12, higher ed]
confidence: high
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-09"
    agent: hermes-agent
connected_concepts: [early-childhood-elementary-ai-education, computational-thinking, cs-education, stem-education, embodied-learning, human-ai-collaboration, project-based-learning, game-based-learning, llm, motivation, student-engagement, social-emotional-learning, agency, trust, well-being, ethics, privacy, language-learning, k-12, higher-ed, ai-technologies]
connected_articles: [pepper-social-robot-formal-education-scoping-review-2026, robot-assisted-language-learning-meta-analysis-2026, white-wu-robotics-ai-education-2026, computational-thinking-educational-robotics-secondary-2026, roboblockly-conversational-block-robotics-ct-2026, edusim-llm-robotic-simulation-education-2026, knowledge-based-design-generative-social-robots-2026, teachy-mini-generative-social-robot-higher-ed-2026, motibo-digital-storytelling-robots-motivation-2026, robobuddy-llm-social-robots-classroom-2025, remind-robot-mediated-roleplay-antibullying-2026, task-context-trust-educational-hri-2026, human-autonomy-agency-hri-review-2025, icub-humanoid-storytelling-llm-hri-2025, pepper-robot-sign-language-lis-2025, social-robot-study-companions, enhancing-creative-writing-with-robot-llm-integration-the-interplay-of-embodimen, game-based-gamified-robotics-education-review-2026, bots-blocks-project-based-robotics-education-2026, educational-robotics-pathways-2026, tsingidou-ct-robotics-kindergarten-2026, ai-toys-child-development-2026, creative-project-approach-ai-early-childhood-2025, teaching-with-robots-five-types-perspective-2026, arc-hubs-k12-ai-robotics-rural-2026, teaching-rl-humanoid-robotics-high-school-2026, aifred-desk-robotic-ai-guidance-2026, vlm-task-planning-humanoid-robot-autism-education-2026, bologa-peaks-plateaus-robotics-adoption-2026, naslund-hadley-impact-educational-robot-intervention-second-2026, xiang-effects-educational-robotics-extended-education-2026, hsu-beyond-first-lego-league-era-2026, ferrer-social-robots-education-global-analysis-2026, redondo-duarte-machine-learning-educational-robotics-implementation-2026, langer-influence-individual-characteristics-childrens-learning-2026, chen-abii-school-findings-long-term-2026, zhang-robot-assisted-speaking-practice-rasp-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **教育中的機器人（教育機器人）** —— 把實體或模擬的機器人當作[[teacher-role|教學]]與學習的工具。教育機器人涵蓋很寬的光譜：從教導運算思維與程式設計的可程式化套件，到能家教、說故事、示範手語或演練社交技能的社交輔助與人形機器人。它的價值在於培養[[problem-solving|問題解決]]、[[critical-thinking|批判性思考]]、[[creativity|創造力]]與 STEAM 投入，並透過具身互動讓抽象的運算概念變得具體可觸。機器人的證據涵蓋融入[[curriculum-design|課程]]的程式設計、以 LLM 驅動的對話式家教、社交輔助的[[storytelling-in-education|說故事]]機器人，以及用於社會情緒學習的角色扮演。它由兩個密切相關、在此一併納入的領域所支撐：**社交機器人**（為社交互動與關係建立而設計的機器人）與**人機互動（HRI）**（研究人如何感知、信任並與機器人一起學習）。

## 值得思考的問題

- 課堂上的機器人增添了一種螢幕上的聊天機器人無法提供的具身[[community-of-inquiry|社會臨場感]]。你認為機器人的身體與社交線索，會如何改變學生學習、信任與投入的方式——又可能讓他們分心於什麼？
- 社交機器人用人類般的語言、手勢與人格來教學、說故事或演練社交技能。一個外觀與行為都像人的機器人，對學習必然更好嗎？或者那樣的社會臨場感會帶來純軟體工具沒有的風險（錯誤資訊、過度依賴、隱私）？
- LLM 如今讓社交機器人能流暢對話。如果機器人能像家教一樣說話，還有什麼仍然取決於它的具身體現——而加上一個「身體」在哪裡才真的對學習有意義，而不只是新奇？
- 想想你曾經透過實際操作某個物件、或看著自己的動作產生可見結果而學會某件事的經驗。程式設計一個實體機器人，為什麼可能比在螢幕上寫程式，更有效地讓抽象概念（例如程式邏輯）落地？

## 引言

教育機器人是[[ai-education|教育中的 AI]] 中一項獨立但密切相關的應用。不同於純軟體的[[intelligent-tutoring|智慧家教]]或 [[llm|LLM]] 聊天機器人，機器人增添了一種**具身**、且往往是**社交**的臨場感——一個[[learners|學習者]]看得見、可以操作、而且（日益）能與之交談的實體代理。這種具身性是其[[pedagogy|教學]]價值的核心：它把抽象的程式邏輯落在可觀察的行為上，也能支持無身體的系統無法建立的人際連結與情緒投入。

證據比研究的數量所暗示的更薄：一篇關於教育中 AI 與機器人的回顧發現，多數實證研究的學習者年齡在 13 歲以下、為期四週或更短，且集中在少數早期投入的國家；[[learning-gains|學習表現]]是被研究最多的成果，而倫理、公平與[[educational-policy-ai|政策]]落後於部署（[[white-wu-robotics-ai-education-2026|White 與 Wu（2026）]]）。

## 社交機器人與人機互動

教育機器人的社交面向由兩條路線形塑。

**社交機器人**是為透過社交互動與人接觸而設計的機器人，運用語言、手勢、臉部表情與人格等類人線索來溝通、教學、協助或陪伴。在教育中，社交機器人（如 iCub、Pepper、Reachy 等人形機器人，以及陪伴型機器人）被用於家教、說故事、角色扮演、語言支援，以及作為學習夥伴。它們的社會臨場感是與軟體式[[agentic-ai|AI 代理]]的關鍵差異，使其能建立關係與情緒投入。[[llm|大型語言模型]]的進展大幅擴展了社交機器人能說與能做的事，促成流暢、可調適的對話式家教——同時也帶來錯誤資訊、[[cognitive-offloading|過度依賴]]與[[privacy|隱私]]侵害等風險，因而促使人們採取知識庫式的設計取徑。

**人機互動（HRI）**是研究人與機器人如何互動的跨領域學科，涵蓋感知、溝通、協作，以及該互動中的社會、認知與[[ethics|倫理]]動態。在教育中，HRI 是學習者如何感知、信任並與機器人一起學習的基礎——無論是程式設計一個機器人、與家教機器人對話，或演練社交情境。HRI [[research-methods-aied|研究]]檢視機器人的外觀、行為、任務情境與具身性如何形塑[[usability-research|使用者經驗]]、信任、能動性與學習。教育 HRI 的關鍵關切包括保住人的[[agency|能動性]]、建立[[trust|信任]]、支持[[self-efficacy|自我效能]]，並確保與機器人的互動是支持而不是削弱自主與社會學習。它把機器人連結到[[human-ai-collaboration|人機協作]]與[[social-emotional-learning|社會情緒學習]]。

## 機器人如何被用於教育

[[teaching-with-robots-five-types-perspective-2026|Christ 等人（2026）]] 提出的是一套角色類型學，而不是一份技術清單：他們從工作坊歸納出的五種課堂機器人類型，依*教學功能與抽象層次*而異，而不是依硬體而異。a 型執行通用社交模式的非互動示範（一段腳本化的情緒劇場，接著討論升級、誤解等動態）。b 型是觸碰感應的互動機器人，支持參與式實體劇場、[[embodied-learning|具身學習]]、界線覺察與情緒調節。c 型是口語夥伴，會展現[[empathy|同理]]並記住與單一學生的互動，為自我揭露創造一個受保護的一對一環境。d 型由隱藏的專家從外部引導，像一個擁有額外自由度的戲偶，目標是壓平社會階層。e 型則是非互動機器人，重播最近在學校觀察到的行動，讓學生反思情境中的行為——它與 a 型的對比，正在於它是情境特定而非一般化的抽象。這套類型學明確表明自己是一個未經驗證的設計空間，立基於單一國家的心理健康計畫，因此它是一份設計與評估機器人角色的選單，而不是其中任何一種奏效的證據。

- **運算思維與程式設計：** 可程式化機器人（例如 LEGO、積木式平台）幫助學習者把程式碼連結到真實的結果。[[computational-thinking-educational-robotics-secondary-2026|Valls i Pou]] 把運算思維連結到中學 STEAM 課程，而 [[roboblockly-conversational-block-robotics-ct-2026|RoboBlockly Studio]] 把積木程式設計與[[conversational-ai|對話式 AI]] 代理及具身機器人[[feedback|回饋]]結合。[[edusim-llm-robotic-simulation-education-2026|EduSim-LLM]] 讓初學者用自然語言控制模擬機器人。

- **家教與知識傳遞：** [[knowledge-based-design-generative-social-robots-2026|知識庫式設計研究]]與 [[teachy-mini-generative-social-robot-higher-ed-2026|Teachy Mini]] 開發以 LLM 驅動的生成式社交機器人，為高等教育學生提供家教，並處理錯誤資訊與[[cognitive-offloading|過度依賴]]等風險。[[task-context-trust-educational-hri-2026|關於信任的研究]]顯示，機器人做什麼（任務情境）比它的外觀更能形塑學習者的信任，其中教學任務期間的信任最高。

- **說故事與投入：** [[motibo-digital-storytelling-robots-motivation-2026|MotiBo]] 與 [[robobuddy-llm-social-robots-classroom-2025|RoboBuddy]] 運用互動式、LLM 驅動的社交機器人來說故事，以提升動機與投入，而 [[icub-humanoid-storytelling-llm-hri-2025|iCub 的敘事 HRI 研究]]則探索人類與人形機器人之間的共創式說故事。

- **社會情緒學習與[[inclusive-learning|共融]]：** [[remind-robot-mediated-roleplay-antibullying-2026|REMind]] 用機器人中介的角色扮演來演練反霸凌的旁觀者介入，而 [[pepper-robot-sign-language-lis-2025|以 Pepper 機器人進行的研究]]探索機器人手語溝通，以支持聾人學習者。[[pepper-social-robot-formal-education-scoping-review-2026|一篇範疇回顧]]梳理了 Pepper 在正式教育中的使用。

- **自主與能動性：** [[human-autonomy-agency-hri-review-2025|一篇系統性回顧]]綜整 HRI 如何影響人的自主與能動感，把設計架構與[[regulation|法規]]要求（歐盟 AI 法案、IEEE 倫理對齊設計）連結起來。[[social-robot-study-companions|社交機器人作為學習夥伴]]與 [[enhancing-creative-writing-with-robot-llm-integration-the-interplay-of-embodimen|機器人與 LLM 在創意寫作中的整合]]進一步探索機器人的角色。

- **專案式與遊戲式取徑：** [[bots-blocks-project-based-robotics-education-2026|Bots and Blocks]] 呈現一門專案式機器人課程，而 [[game-based-gamified-robotics-education-review-2026|一篇系統性回顧]]比較機器人教育中的遊戲式學習與遊戲化。

- **完整機器人工作流程中的強化學習與模擬到實體。** [[teaching-rl-humanoid-robotics-high-school-2026|Dong、Cao 與 Wang（2026）]] 把一套端到端的研究型機器人工作流程——組裝、電路檢查、以模擬為基礎的策略訓練，以及實體部署——轉化為一門[[k-12|高中]]課程，以單一開放式人形機器人（ToddlerBot，零件成本據報低於 6,000 美元）為基礎，共八次、每次三小時。學生兩人共用一台機器人，先訓練[[reinforcement-learning|行走策略]]（於[[simulation|模擬]]中完成），再部署到硬體上；安全關卡（通過站立測試才能行走）讓相依順序變得可見。由於共用的成品獎勵的是團隊而不是個人，該架構把機器人表現與個人理解分開。學生輪替角色、每位學生在每個檢查點分別提交預測與說明，而「有支援的踩踏」明確不被當作概念精熟的證據——作者警告，通過一個機器人里程碑並不等於理解它。

- **競賽機器人作為生態系問題，而不是套件問題。** [[arc-hubs-k12-ai-robotics-rural-2026|Jacobson 等人（2026）]] 把 K–12 機器人的關鍵限制放在持續的在地技術導師支持，而不是課程或硬體，並顯示這種支持在地理上是分布不均的：在印第安納州，FIRST LEGO League 的參與在 2020 年遠距賽季崩塌，都市參與逐步回升，鄉村參與則沒有，到 2025–2026 年仍停留在 2020 年後的水準附近。他們的 ARC 架構把「導師支持」當成被工程化的對象——大學開設一門有學分的課程，培育[[undergraduate-education|大學生]]擔任鄰近隊伍的工作坊導師，而成熟的學校方案則成為次級樞紐，讓有經驗的學生擔任更多學校的同儕導師，於是觸及範圍透過自我強化的循環，擴散到任何一所[[higher-ed|大學]]的招生圈之外。一項單一大學的試驗創造了三支鄉村 FLL 隊伍，並把大學生的社群連結從 1.86 提升到 4.00（五點量表），是所測量到的最大變化（領先「有信心教導技術概念」的 +1.29）。一項針對印第安納州 1,925 所公立學校的空間顯式馬可夫模擬，在溫和假設下預測 40 年後會有 992 個學校方案，而沒有 ARC 的情況為 161 個。證據屬於可行性層級——七位導師與四位[[parents-and-families|家長]]、回溯性自我報告、沒有對照組——但這個框架可以搬到任何機器人方案：會規模化或無法規模化的是導師能量與樞紐的地理分布，而不是機器人（[[arc-hubs-k12-ai-robotics-rural-2026|Jacobson 等人，2026]]）。

- **即使平台免費，採納仍可能停滯。** 六年的羅馬尼亞註冊資料（[[bologa-peaks-plateaus-robotics-adoption-2026|Bologa 等人，2026]]）顯示，一個免費的 AI 機器人平台上的學生人數在 2020 年達到 31,184 的高峰，到 2025 年降至 6,516。教師註冊數從 2,526 降至 405，而作者的系統動力學模型把受過訓練的教師能力與現場支持——而非成本或套件取得——指認為主要約束。都市—鄉村落差持續存在，而模擬的技能增益在 8–10 歲的新進者上高於 11–14 歲。

- **兒童發展與年幼學習者：** [[ai-toys-child-development-2026|AI 玩具與兒童發展]]把視角轉向幼兒期的商業 AI 玩具，檢視 AI 玩具如何影響兒童的發展與遊戲。這把教育機器人從課堂機器人延伸到兒童在家裡遇到的消費性玩具，並對遊戲中的[[pedagogical-agent|代理]]、[[trust-calibration|信任校準]]、[[agency|能動性]]與最年幼學習者的[[well-being|身心福祉]]提出問題——這個領域的設計指引，比學齡機器人課程的指引更薄。
- **幼兒[[ai-literacy|AI 素養]]中的實物程式設計與社交機器人。** Lee（2026）在 Play With AI（PL-AI）課程中，為學前與幼兒園階段整合了不插電遊戲、實物程式設計（Bee-Bot、Ozobot），以及與社交 AI 機器人的引導式對話。這項[[design-based-research|設計本位研究]]記錄了這些具身、實物的機器人活動如何支持兒童對 AI 概念萌發的推理，並以四項設計原則——具身遊戲、實物程式設計、引導式對話與教師共同設計——為[[early-childhood-elementary-ai-education|幼兒園與小學階段]]的機器人與 AI 教育提供一套符合發展的模型。

- **年幼學習者的兩種典範：程式設計機器人與生成式社交機器人。** [[creative-project-approach-ai-early-childhood-2025|Yang、Li 與 Lee（2025）]] 把幼兒期機器人定位為兩種[[pedagogy|教學]]典範的配對，各有不同的理論基礎。**程式設計機器人**（Bee-Bot、KIBO、Matatalab）承襲 Papert 的 LOGO，體現[[constructivist|建構主義]]——兒童透過製作來學習，並透過實物程式設計建立[[computational-thinking|運算思維]]。**生成式社交機器人**由[[generative-ai|生成式 AI]] 驅動，立基於[[sociocultural-learning|社會建構主義]]，扮演對話夥伴或家教，在兒童的最近發展區內[[scaffolding|鷹架]]學習，並支持社會情緒發展。他們為把兩種機器人都納入專案取徑而提出的五步**創意專案取徑**，讓教師保持促進者的角色，引導兒童與機器人的互動、在自動化與[[creativity|創造力]]之間取得平衡，並保住兒童的[[agency|能動性]]。

- **幼兒園運算思維機器人實際做了什麼。** 一篇涵蓋 53 項研究的[[meta-analysis-systematic-review|系統性回顧]]發現，[[problem-based-learning|問題導向學習]]、說故事與鷹架是最常被使用的策略，而多數研究並未指明任何運算思維架構，且使用臨時自製的[[assessment|評量]]工具，而非 TechCheck-K 這類經驗證的工具（[[tsingidou-ct-robotics-kindergarten-2026|Tsingidou 與 Sapounidis（2026）]]）。
- **以 LLM 進行規劃，而不是對話。** [[vlm-task-planning-humanoid-robot-autism-education-2026|Kudláčková（2026）]] 使用視覺語言模型，把 Shoebox Tasks（一種用於[[neurodiversity|自閉症]]光譜學習者的視覺結構化活動）的照片轉換成 PDDL 問題，由 Nao 人形機器人執行或示範，並以六項任務的計畫正確性評分，而不是以任何學習者成果評分。

## 具身性與教學

一個核心主題是：機器人在支持真實學習目標時才有效——而不是作為孤立的技術練習。一個安裝在桌面的機器人投影裝置，在有人可求助時與筆記型電腦上的 ChatGPT 打成平手（6.7 對 7.3/10，p = .41），但在撤除協助後仍保住分數（7.0 對 4.4/10，p = .003），短期[[transfer-of-learning|遷移]]分數高出 60%——作者把這項依任務而異的增益歸因於空間共位，而不是一般性的替代（[[aifred-desk-robotic-ai-guidance-2026|Orlando 等人（2026）]]）。機器人的價值取決於教學脈絡：教導運算思維（[[computational-thinking|運算思維]]）、支持 [[stem-education|STEAM]]、建立[[cs-education|程式設計]]技能、激發學習者動機（[[motivation|動機]]、[[student-engagement|投入]]），或支持[[social-emotional-learning|社會情緒學習]]與[[equity-in-ai-education|共融]]。機器人也連結到[[project-based-learning|專案式學習]]、[[game-based-learning|遊戲式學習]]與[[experiential-learning|體驗式學習]]。關鍵設計考量包括保住學習者的[[agency|能動性]]、建立[[trust|信任]]、支持[[self-efficacy|自我效能]]，並把學習扎根於[[embodied-learning|具身互動]]。在[[language-learning|語言學習]]中，[[robot-assisted-language-learning-meta-analysis-2026|後設分析證據]]指向具身機器人輔助語言學習的成效。

- **通往學習 AI 驅動機器人的路徑。** [[educational-robotics-pathways-2026|一項質性研究]]訪談參與機器人＋AI 課程的[[secondary-education|高中生]]，發現學習來自真實世界的實作、設計與遊戲式的創意表達（建構主義、知識論多元論的視角）。

- Lan 與 Chen（2026）提出一個檢驗，用來判斷更換身體何時只是表面調適。唯有不變的核心——目標、階段順序、分支規則、判準、人格與語氣禁令——能在替換後存活，替換才算可接受；而當新的身體增加了要求卻未推進目標時，該組態就應被否決（[[lan-pedagogical-ai-agents-instructional-proxies-2026|Lan & Chen, 2026]]）。

## 實務意涵

即使在兩人共用一台機器人時，講師也可以要求每位學生在每個檢查點提交個別的預測與解釋，使一台能運作的機器不會被讀成共享的理解，因為共享的成品獎勵的是團隊，同時掩蓋了個別的缺口。

課程設計者可以在選擇硬體之前先指定教學法與評量工具，寧可採用經驗證的運算思維測量，而不是臨時的自製檢核。

行政人員可以資助在地的導師培育管道與學校樞紐，而不是計算買了多少套件，因為參與程度取決於導師能力多於設備。

教師教育者可以把機器人角色對應到具名的教學功能，並把五類型學當作一份待在地檢驗的選單，而不是已確立的模型。

教學設計者可以把機器人嵌入一項教學任務中，而不是依賴它的外觀，因為任務脈絡對學習者信任的形塑，勝過外觀。

研究者可以進行超過數週的研究，並在學習增益之外同時報告倫理、公平與政策的成果。

## 常見誤解

- **「機器人因為是機器人，所以能教運算思維。」** 一篇涵蓋 **53 項研究**的系統性回顧發現，**問題導向學習、說故事與鷹架**是最常被使用的策略——是教學法承擔了成果，而那也是研究實際做的事。
- **「實體機器人在各方面都勝過螢幕式替代方案。」** 增益是**依任務而異**的：[[aifred-desk-robotic-ai-guidance-2026|Orlando 等人，2026]] 的短期遷移分數**高出 60%**（4.4/10，p = .003），而作者把它歸因於**空間共位，而非一般性的替代**。這項主張說的是特定任務上的共位，不是泛指實體性。
- **「幼兒園的運算思維太早，沒有意義。」** 被回顧的證據直接涵蓋幼兒園機器人，這意味著這個年齡層是被研究過的，而不是被假定為不適合。
