---
title: 醫學與健康專業教育
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/medical-education"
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
type: concept
foundations: [teacher-role]
technology: [adaptive-learning, simulation]
assessment: [assessment]
discipline: [medical education]
audience: [learners, instructors]
level: [higher ed]
confidence: high
connected_concepts: [problem-based-learning, higher-ed, simulation, adaptive-learning, personalized-learning, game-based-learning, experiential-learning, situated-learning, distributed-cognition, teacher-role, assessment, feedback, ai-education, discipline-specific-aied, nursing-education, virtual-and-augmented-reality]
connected_articles: [wei-ai-pbl-cbl-medical-dental-meta-analysis-2025, zhu-ai-digital-pathology-residents-2026, giancotti-data-provenance-health-ai-curricula-2026, virtual-standardized-patients-osce-evaluation-2026, genai-medical-education-transformation-review-2026, ai-standardized-patient-scaffolding-medical-2026, zhang-platform-scores-miss-ai-teaching-agents-2026, sun-llm-nursing-education-professional-identity-2026, ai-teammate-task-distribution-medical-training-2026, genai-simulate-patient-history-pbl-2026, fowlin-operationalizing-learning-principles-ai, residencyrl-clinical-rl-training-2026, medgame-llm-medical-education-gamification, hdr-brachytherapy-agentic-ai-simulation-2026, alrazeeni-transforming-nursing-education-ai-2026, jiang-ai-powered-simulation-nursing-education-2026, wang-safety-gap-productive-struggle-2026, gen-mentor-dental-radiography-2026, genai-scenario-based-healthcare-education-2026, falahat-chatgpt-grading-pharmacy-exams-2026, olvet-genai-scoring-open-ended-medical-2026, sophie-clinical-communication-ai-assessment-2026, sriram-ethical-ai-medical-education-bibliometric-2026, llm-grading-assistants-public-health-2026, xiang-ai-nursing-education-kas-framework-2026, agency-gap-ai-writing, federated-learning-at-risk-student-prediction-2026, rony-nursing-educators-ai-tpack-2025, bursic-ai-residency-education-curriculum-2026, alshahrani-health-sciences-ai-use-2026, ago-prompt-literacy-allied-health-2026, ai-multifactorial-virology-lab-teaching-2026, ma-ai-medical-education-lmic-2026, koirala-llm-creativity-knowledge-scoping-2026, almutairi-medical-students-ai-use-kuwait-2026, li-faculty-student-co-learning-ume-gme-2026, wan-ai-radiology-education-meta-analysis-2026, gong-ai-proficiency-medical-educators-2026, almutlaq-knowledge-trust-ethics-clinical-training-2026, aveiro-robalo-ai-medical-students-paraguay-2026, rodriguez-enriquez-care-centered-health-professions-ai-2026, errifaiy-perceptions-attitudes-artificial-intelligence-moroccan-2026, inbaraj-interactive-digital-tools-health-professions-2026, wang-comparison-conventional-integrated-blended-learning-2026, alalwan-chatgpt-medical-education-cross-sectional-2026, bin-abdulrahman-theoretical-evolution-medical-education-frameworks-2026, niu-application-iterative-generative-augmented-teaching-2026, ng-attitudes-medical-life-sciences-university-2026, elkhyatt-attitude-perception-knowledge-artificial-intelligence-2026, zhang-current-status-future-prospects-artificial-2026, metwally-ai-virtual-patients-clinical-reasoning-2026, morlock-llm-use-genai-literacy-dental-students-2026, babker-ai-medical-education-evidence-update-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **醫學與健康[[professions-education|專業教育]]（HPE）** —— 醫學、護理、藥學與醫事健康專業人員的教學與訓練。AI 正透過臨床[[simulation|模擬]]、[[reinforcement-learning|強化學習]]訓練器、[[adaptive-learning|適性學習]]，以及在健康專業情境中應用基礎學習原則（經驗、情境與分散式認知），重塑這個領域。由於 HPE 具高風險、以能力為本、且深植於臨床，它對 AI 在技能習得、病人安全與教育者判斷中的角色，提出獨特的問題。護理是 HPE 中研究最密集的學程，完整內容見[[nursing-education|護理教育]]，該頁發展出能力邊界、身分認同形成與勞動力證據，此處僅作輪廓式呈現。

## 值得思考的問題

- 在醫學中，AI 的好處如可規模化的練習與適性回饋，必須與風險權衡，例如臨床實作技能的侵蝕——在那裡錯誤會直接對病人造成後果。你會把界線畫在哪裡：哪些該由 AI 做，哪些必須由受訓者親自練習？
- AI 如今能把由來已久的學習原則付諸實作，例如經驗學習、情境認知與分散式認知，並模擬或個人化練習。那麼，是什麼讓教育者的判斷仍然不可或缺？
- 強化學習訓練器與[[agentic-ai|代理式 AI]]如今被用於住院醫師的臨床與程序技能訓練。如果一個 AI 代理訓練住院醫師某項程序，你要如何在他們對病人實際操作之前，驗證他們確實安全地學會了？
- 由於健康專業教育具高風險且以能力為本，評量問題格外有份量。AI 輔助評量可能如何同時改善與威脅臨床能力的評鑑？
- 過度依賴 AI 在醫學中是特定的關切。你認為以 AI 訓練，可能如何造就一位更有自信、卻更無法獨立推理的臨床醫師——而什麼能防止這件事？

## 引言

醫學與健康專業教育中的 AI，是教育中 AI 研究一個成長中的支線。不同於一般[[higher-ed|高等教育]]，HPE 導向臨床能力、程序技能與專業判斷的發展，這形塑了 AI 工具如何被設計與評估。

### AI 如何在健康專業教育中現身

- **把基礎學習原則付諸實作。** [[fowlin-operationalizing-learning-principles-ai|Fowlin 等人]]（發展於南卡羅來納醫科大學）主張，AI 應被用來把由來已久的學習原則付諸實作——杜威的[[experiential-learning|經驗學習]]、[[situated-learning|情境認知]]與[[distributed-cognition|分散式認知]]——而不是取代教育者的引導角色。AI 強化[[personalized-learning|個人化]]與[[adaptive-learning|適性]]學習，而教師仍是[[student-engagement|學生投入]]與成果的核心。
- **臨床技能與強化學習。** [[residencyrl-clinical-rl-training-2026|ResidencyRL]] 以強化學習訓練住院醫師的臨床推理與程序技能，顯示 AI 能在真實臨床工作流程中扮演技能訓練夥伴。
- **模擬與代理式 AI。** [[hdr-brachytherapy-agentic-ai-simulation-2026|近距治療中的代理式 AI 模擬]]顯示 AI 代理如何支援醫學專科中的實作程序訓練。
- **職場本位評量是效度證據最少的 AI 應用場景。** [[kondo-ai-workplace-based-assessment-scoping-review-2026|Kondo 等人（2026）]]對照 Downing 的五個來源，梳理了 13 項把生成式 AI 應用於 Mini-CEX、DOPS 與可信賴專業活動的研究。內容、反應歷程與與其他變項的關係這三類涵蓋良好，內在結構只出現在兩項研究，後果則出現在四項。
- **醫學學習的遊戲化。** [[medgame-llm-medical-education-gamification|MedGame]] 應用[[game-based-learning|遊戲化]]與 LLM 來提升醫學生的投入。
- **護理與跨專業教育。** [[alrazeeni-transforming-nursing-education-ai-2026|護理教育的 AI 轉型]]記錄了 AI 如何重塑護理課程與教學。護理在此被保留為醫學、藥學、牙醫與醫事健康專業之中的一個學程，圍繞可規模化臨床能力這個共同問題來組織；護理專屬的紀錄——AI 已記錄的效益所止步的能力邊界、明確的專業身分認同取徑，以及學生的勞動力[[anxiety-and-stress|焦慮]]——屬於[[nursing-education|護理教育]]，此處僅交叉引用而不重述。
- **護理中的 AI 驅動模擬。** [[jiang-ai-powered-simulation-nursing-education-2026|Jiang 等人（2026）]]對 19 項研究（N = 1,253）所做的[[mixed-methods-research|混合方法]][[meta-analysis-systematic-review|系統性回顧]]發現，AI 驅動的[[simulation|模擬]]（GenAI／LLM、虛擬病人／假人、AI 增強的 VR／MR，以及[[conversational-ai|聊天機器人]]）在設計最嚴謹的研究中顯著改善認知知識與[[affective-computing|情意]]成果（[[self-efficacy|自我效能]]、溝通自信），但對複雜心理動作技能則不一致——一項[[rct|隨機對照試驗]]發現 AI 輔助模擬*劣於*標準化病人。他們提出的**「真實性落差」**概念——學習者感知到情緒共鳴、非語言線索與觸診檢查上的不足——說明了為何 AI 最適合高度結構化的目標（基礎溝通、病史詢問），並且應置於**階梯式模擬連續體**之中，與人類標準化病人及臨床實習並行而非取而代之。這是本領域[[simulation|模擬]]支線一個獨特且以證據為錨的精煉，也與接受—信任的發現平行：[[learners|學習者]]偏好被感知為「善意」的人類回饋，勝過僅被視為「有能力」的 AI。
- **LLM 與護理中[[learner-identity|專業身分認同]]的重構（2026）。** [[sun-llm-nursing-education-professional-identity-2026|Sun 等人（2026）]]對 47 個國家 489 項研究的批判性整合回顧（Whittemore & Knafl 架構），把問題從[[llm|LLM]] 能在護理教育中做什麼，轉向它們的整合對一名護理人員被形塑的*發展歷程*做了什麼。他們以 Benner 的技能習得、[[cognitive-load-theory|認知負荷理論]]、[[automation-bias|自動化偏誤]]與 Wenger 的身分形成為框架，發現同一項技術既強化也侵蝕能力，取決於被移轉的認知工作是目標能力的外圍負荷還是構成要素——無結構的依賴在倫理推理與臨床判斷上產生可測量的缺陷。他們的**專業身分認同張力模型**區分出支持專業形成的 LLM 整合，與默默替代它的整合；而**結構性同理壓抑**則把 AI 在關係性指標上看似「勝出」重新界定為系統性過勞的症狀，而非真正的 AI 同理。一張證據缺口圖顯示，政策後果最大的領域（專業身分認同、關係／倫理能力、長期成果）建立在最薄弱的嚴謹證據上——這是對護理教育中自信部署宣稱的一項警示。
- **臨床面談訓練中的多代理 AI 標準化病人。** 在一項 2026 年、分析 95 位醫學生的[[rct|隨機對照試驗]]中（[[ai-standardized-patient-scaffolding-medical-2026|Yang 等人]]），多代理 AI 標準化病人訓練在最終 OSCE 對齊的考試分數上，高於結構化的非 LLM 漸進揭露對照組（71.8% 對 55.6%；β = 16.4 個百分點；P = 3.30e-4），而二元診斷正確率在統計上完全相同（84% 對 86%；P = 1.000）。這種分離顯示，早期臨床訓練的增益可能先出現在問診歷程品質上——溝通（1–5 分 OSCE 量表上平均 3.53 對 2.64；P = 4.50e-4）、同理表達（「表達同理」檢核表項目 +31 個百分點）以及部分病史詢問行為——之後才在診斷終點上出現任何改善；而 AI 病人仍需要人類評分者與教師來做專業素養與準備度的判斷。
- **AI 決策支援對最弱的受訓者幫助最大。** 15 位住院醫師判讀 186 張前列腺切片，AI 輔助把經驗較少者的正確率從 62.3% 提升到 75.1%（+12.9 個百分點），經驗豐富者則從 77.9% 到 83.0%（+5.1 個百分點）（[[zhu-ai-digital-pathology-residents-2026|Zhu 等人（2026）]]）。AI 顯示把 786 個未輔助錯誤中的 39% 轉為正確診斷，卻也把 1,913 個正確判讀中的 3.9% 轉為錯誤；而固定的判讀順序使教育價值仍只是有待平衡設計研究檢驗的假設。
- **準則層級評分定位出 AI 病人做不到什麼。** 在三個韓國 OSCE 案例中，四個主幹模型裡有三個在可理解性、一致性與[[hallucination-risk|幻覺]]避免上，與專家參照的差距在 0.5 個 Likert 點以內，然而弱點集中在臨床推理與病人衛教，以及韓語否定形式對流暢度的懲罰（[[virtual-standardized-patients-osce-evaluation-2026|Yi、Park 與 Kim（2026）]]）。
- **把 AI 整合進住院醫師課程，先是治理問題，才是內容問題（2026）。** Bursic 等人訪談了十二位在加拿大與美國研究所醫學教育中主導 AI 工作的醫師。他們指出的五項障礙是結構性的，而非教學法的：審查週期慢於工具發布、[[teacher-ai-competency|教師專業知能]]除少數專家外普遍薄弱、[[governance|治理]]在[[privacy|隱私]]與資料所有權上尚未跟上、沒有國家級能力標準，以及與專業身分認同相關的文化抗拒（[[bursic-ai-residency-education-curriculum-2026|Bursic 等人（2026）]]）。他們的提案是一個模組化核心——[[ai-literacy|AI 素養]]、批判性評讀、偏誤偵測、人機後設認知、倫理——加上每六到十二個月檢視一次的專科與在地工具內容。臨床證據記錄了 AI 能教什麼；課程問題則是：一個學程究竟能否教得出來。

- **醫學教育者 AI 能力的共識地圖。** 一項與 60 位跨領域專家進行的德菲法共識產出 CAIP-ME，一套為醫學教育者設計、包含五個向度與 25 個能力項目的框架，從價值認知與倫理，到工具使用、教學整合、評量與專業發展；其中 11 項是所有人員的基礎項目，14 項屬發展性項目（[[gong-ai-proficiency-medical-educators-2026|Gong 等人，2026]]）。這套框架提供可觀察的評量指標，並建議作品集與多重來源證據，但它是專家共識，而不是已驗證的工具或成果研究，其專家小組也以中國為主。
- **學生預設把 AI 病人當成可搜尋的資料庫。** 學生以語音訪談一個 GenAI [[ai-avatars-and-synthetic-instructors|虛擬化身]]（一項[[problem-based-learning|PBL]] 先導研究），卻提出封閉式、講求效率的問題——其中一位問 AI 是不是「就只是一個題庫」——而會談持續 55–65 分鐘，舊版模組則為 36–39 分鐘（[[genai-simulate-patient-history-pbl-2026|Mool 等人，2026]]）。
- **主動性是任務分配之外的第二條軸線。** [[agency-gap-ai-writing|Jin 等人（2026）]]把 79 位醫學與護理學生及畢業生隨機分派到一個被動等待提示的代理，或一個主動推動序列提問的代理，讓其依據四人護理模擬的[[multimodal|多模態]]軌跡（各行為時間的長條圖、溝通網絡、病房熱圖）撰寫分析性文章。兩種條件在知識結構上差異明顯（Cliff's delta 為 -0.56 與 -0.78），最終分數卻沒有差異，因此工具落在分配中的哪個位置，以及它要求多少主動性，是兩個獨立的設計決定。
第二個治理缺口出現在生產端。健康專業教育中的[[educational-policy-ai|政策]]絕大多數規範學習者如何使用 AI，卻很少規範教師用它產出什麼，Chew（2026）把這視為結構性的問題：AI 生成的圖像、案例與試題以教學內容的身分進入課程，在那裡一個貌似合理的錯誤會觸及每一位學習者，且可能永遠不會產生學生犯錯時那樣的糾正訊號。他把這些失誤分為表徵、推理與評量三類，並主張後果的不對稱性——學習者的錯誤可被糾正，課程的錯誤則以既有知識的身分擴散——足以正當化四項機構能力：知道正在使用什麼、在學習者看到之前先測試、對發現採取行動（包括撤回），以及監控已核准工具是否漂移。按此論述，稽核能力可能是[[equity-in-ai-education|公平]]的一條新分界線（[[chew-ai-content-governance-medical-education-2026|Chew，2026]]）。

- **沒有共用學生紀錄的跨學程分析。** [[federated-learning-at-risk-student-prediction-2026|Kovor、Osei 與 Agyemang（2026）]]把 Open University [[learning-analytics|學習分析]]資料集切分為五個學程—學科客戶端，作為健康專業的類比，發現聯邦式邏輯迴歸保留了集中式效能的 99.3–99.9%，因此跨學程共享風險模型的障礙是組織性的，而非統計性的。彙整模型之所以失效，原因在於[[pedagogy|教學法]]的異質性：他們的示例中，護理學程的風險比例為 30–35%，同時進行的醫學學程則為 15–18%；而論壇活動在每個學科中都排名最後，因為這些學程中的[[collaborative-learning|同儕學習]]發生在臨床實習場域。
- **任務分配與 SCAN 框架。** [[ai-teammate-task-distribution-medical-training-2026|Tsim 等人]]把 AI 整合從學習者的「誤用」重新界定為*誤分類*——一種即時[[metacognition|後設認知]]評估的失敗。他們的 SCAN 框架（Substitute、Complement、Aid、Non-Negotiable）以 Vygotsky 的[[sociocultural-learning|最近發展區]]為基礎，依個別學習者的發展狀態分配[[generative-ai|生成式 AI]]任務，並指出 AI 鷹架任務中的被動投入是通往技能錯配的隱藏路徑，需要從 AI 重新引導到由人類[[human-in-the-loop-ai|知識論稽核者]]提供的專家協助。
- **人在迴路中的教學素材生成。** [[gen-mentor-dental-radiography-2026|Gen-Mentor]]（Dong 等人，2026）把一個視覺語言模型主幹整合進牙科放射線攝影流程：Faster R-CNN 定位四類目標發現（填充物、植體、阻生齒、蛀牙），條件式擴散模型生成類別專屬的合成 ROI 候選，VLM 產生可連結證據的說明文字，再由[[llm|LLM]] 改寫為案例描述、比較與測驗提示——全部都在結構化專家審查之前完成。以 45 位牙醫學生評估（SUS 平均 72.7），它展示了[[human-in-the-loop-ai|人在迴路中]]審查 AI 生成的教學素材，如何擴展案例多樣性與即時回饋支持，同時對學生看到的內容保留專家監督。
- **聊天機器人在指引知識上與高年級學生相當，但未超越。** 四個介面在一份 30 題牙科創傷評量上的得分為 77.1% 到 90.6%，五年級學生為 75.0%，且在 15 組兩兩比較中經校正後，沒有任何介面超越他們（[[davutluoglu-dental-trauma-ai-chatbot-knowledge-2026|Davutluoglu 等人（2026）]]）。

- **藥學考試的[[automated-assessment|AI 評分]]。** [[falahat-chatgpt-grading-pharmacy-exams-2026|Falahat、Das、Bhaumik 與 Thambi（2026）]]以一份 21 題藥學考試（16 位學生）評估 ChatGPT-5 對照人類教師的評分，題型涵蓋單選、多選全對、填空、列舉、簡答與申論。模型在客觀題上與教師高度一致（CCC 0.935–1.000），但在列舉、簡答（CCC ≈0）與申論（0.341–0.854）作答上則不可靠，而結構化的[[rubrics|評分規準]]並未穩定改善一致性——這項證據顯示，在健康專業高風險、以能力為本的[[assessment|評量]]中，AI 適合規格明確的題目，而主觀、開放式的臨床推理仍需[[human-in-the-loop-ai|人工審查]]。

- **一個經驗證的臨床溝通 LLM 評判者。** [[sophie-clinical-communication-ai-assessment-2026|Hasan 等人（2026）]]僅憑逐字稿、以一個評判者為 3E 溝通技能評分，該評判者與人類評分者共識的 Pearson 為 0.759、ICC(A,1) 為 0.746，落在個別人類評分者的分布之內，儘管其最弱的向度（明確表達）在多次會談之間並未改善。這兩條研究線測量的是溝通行為而非自我報告；[[empathy|同理]]則彙整了關於教導與評量他們所服務之構念的既有知識。
- **情境式健康照護教育中的 GenAI。** [[genai-scenario-based-healthcare-education-2026|Neto 與同事（2026）]]系統性回顧了 23 項橫跨情境式、案例式、問題導向與模擬式學習的健康照護教育 GenAI 研究（PRISMA 2020）。其核心發現是：**[[prompt-engineering|提示設計]]發揮教學規格的功能**——把專家撰寫時隱含的認知目標與品質準則編碼進去——然而只有 34.8% 的研究把生成內容對齊教學框架，也只有 34.8% 以足以重製的細節報告提示。GPT-4 主導了實作（44.4%），混合式[[human-ai-collaboration|人機協作]]優於全自動取徑，而證據在高階認知技能上最強，其他方面則不一致。這為醫學教育中的[[simulation|情境／模擬本位]]與[[problem-based-learning|問題導向]][[pedagogy|教學法]]提供了驗證與整合品質的[[benchmark|基準]]。

- **開放式考題的 AI 評分。** [[olvet-genai-scoring-open-ended-medical-2026|Olvet 等人（2026）]]檢驗[[generative-ai|GPT-4]] 能否可靠地為美國兩所醫學院的見習前[[assessment|評量]]開放式題目評分。在教師透過三輪錯誤模式分析反覆精煉評分規準後，AI 與教師的評分者間信度在其中三題達到顯著到幾近完美的一致（加權 kappa 最高 0.94），但整體式評分規準那一題只有中度（κw = 0.54）。不一致同時可追溯到雙方評分者（GPT-4 會對多答案或以規準外詞彙作答的回應過度給分；教師則過於寬容），而偶發的回饋不準確使[[human-in-the-loop-ai|人類仍需留在迴路中]]。作者主張自動化 OEQ 評分的理由更強了，因為約 82% 的美國醫學院對見習前作品採通過／不通過評分，在這種情況下精確的 AI 分數一致性並非總是必要。
- **重複執行無法重現同一個分數。** 在一門碩士層級公共衛生課程中，四個通用[[llm|LLM]] 為同一批 32 份匿名論文作答評分，對照兩位人類考官；ChatGPT 在思考模式下達到加權 kappa 0.718，但在五個不同日子重新評閱相同作答，只達到 Krippendorff's alpha 0.625（[[llm-grading-assistants-public-health-2026|Brevik 等人（2026）]]）。作者建議高風險用途應平均多次評估。

- **[[ai-ed-evaluation|評估 AI]] 教學代理，而不只是部署它們。** [[zhang-platform-scores-miss-ai-teaching-agents-2026|Zhang 等人（2026）]]在一門內分泌[[curriculum-design|課程]]中部署八個 LLM 教學代理，橫跨四種角色扮演範式（病人、學生、專家、家屬），並以八向度教學品質評分規準為 167 段學生對話評分。平台分數與規準品質明顯分歧；代理在知識向度上差異最大、在角色扮演上差異最小；適性難度校準是共同弱點；而強化代理的同理提升了角色扮演品質，卻未改善知識涵蓋。角色扮演範式可以被分離（超出預設的病人—醫師腳本）這項發現，指向依明確教學向度來設計與評估代理。

- **這個領域自身文獻的形狀。** [[sriram-ethical-ai-medical-education-bibliometric-2026|Sriram、Nichols、Ganti 與 Gue（2026）]]描繪了倫理 AI 醫學教育文獻本身：1995 到 2026 年間 1,403 篇 Web of Science 出版品，前二十年微不足道，接著 2023 年 113 篇、2024 年 256 篇、2025 年 500 篇。39 個國家達到作者門檻，由美國（533 篇）領先中國（189 篇）與英格蘭（95 篇）。被引用最多的是能力測試——尤其是 ChatGPT 在醫師執照考試上的表現——而不是治理研究。他們的解讀是：這個領域成長得快，卻沒有成長得均勻；而對[[governance|治理]]框架的實證評估，正是引用紀錄並未給予回報的工作。對於任何把 AI 醫學教育出版量當成安全使用問題已被回答之證據的人，這是一項有用的警示。

一份 153 篇報告的 GenAI 醫學教育範疇回顧描繪了各類應用——[[simulation|模擬]]與臨床技能最大（47 篇），領先評量生成與回饋（22 篇）及[[case-based-learning|案例本位學習]]與臨床推理（21 篇）——然而只有 13 篇帶有追蹤或保留訊號，且未發現任何病人層級的成果（[[genai-medical-education-transformation-review-2026|Zhao 等人（2026）]]）。

- **AI 支持的 PBL 與 CBL：六項隨機試驗，其中兩項為 CBL。** [[wei-ai-pbl-cbl-medical-dental-meta-analysis-2025|Wei 等人（2025）]]彙併四項試驗估計知識（46%，95% CI 0.18 至 0.73）、三項估計滿意度（0.7，95% CI 0.47 至 0.92），而臨床推理因工具不同而無法彙併。只有兩項試驗檢驗案例本位學習，回顧也未分別分析各形式，因此結果支持 AI 支持的問題導向設計，卻無法指出哪些案例特徵重要。

- **採用程度更受收入水準而非工具可得性牽動。** [[ma-ai-medical-education-lmic-2026|Ma 等人（2026）]]把 8,136 筆紀錄篩選至 33 項涵蓋 2015 年 3 月至 2025 年 3 月中低收入國家 AI 醫學教育的研究。納入研究中只有四項來自[[global-south|低收入國家]]，十五項來自中低所得國家、十四項來自中高所得國家，以中國與印度為主。應用跟隨資源：低收入情境使用可取得的對話工具，如 Snapchat AI 做作業與考試準備；中所得情境以通用[[generative-ai|生成式 AI]] 做案例情境分析與[[automated-question-generation|試題生成]]；資源較高的情境則使用專門系統。

- **健康專業的創造力文獻大多不是實驗性的。** 一份 PRISMA-ScR 範疇回顧專門檢視醫學與健康照護研究及教育中的 LLM 與[[creativity|創造力]]、知識生成，於 2025 年 5 月 7 日檢索 PubMed、Google Scholar 與 Dimensions，並圖繪 **99** 筆紀錄（[[koirala-llm-creativity-knowledge-scoping-2026|Koirala 等人（2026）]]）。其設計組合為 38 篇回顧、20 篇調查、18 篇概念論文、16 項實驗研究與 7 篇理論論文，因此 99 篇中有 63 篇屬非實驗性；納入資格要求醫學或健康照護應用，這使它成為學科層級的地圖，而非一般教育的地圖。

- **護理準備度不是護理成果。** 在該回顧的創造力教育主題（**23** 筆紀錄）中，最清楚的內部區分是 AI 系統能產出什麼，與學習者隨後能在無協助下做什麼。作者特別指出的[[nursing-education|護理]]條目測量的是構念之間的關聯，例如 AI 能力自我效能、態度與創新[[mindset|心態]]，並未評估使用 LLM 的效果（[[koirala-llm-creativity-knowledge-scoping-2026|Koirala 等人（2026）]]）。與該學科自身的證據缺口並讀，實務檢驗仍然相同：受協助的表現必須能在無協助的任務中存活，才算得上學習。

### 為何重要

HPE 是一個高風險、以能力為本的領域，AI 的好處（可規模化的練習、適性回饋、模擬）必須與風險（[[cognitive-offloading|過度依賴]]、臨床實作技能的侵蝕、倫理與安全顧慮）權衡。一般概念——[[teacher-role|教師角色]]、[[assessment|評量]]、[[feedback|回饋]]、[[equity-in-ai-education|公平]]與[[ethics|倫理]]——在健康專業中強度特別高，因為錯誤的後果會直接觸及病人。

[[wang-safety-gap-productive-struggle-2026|Wang 與 Shan（2026）]]把由此產生的「安全落差」——學生 AI 輔助表現與其無輔助查核能力之間的背離——命名出來，並為高風險臨床訓練開出處方：扣住解答、建設性的認知摩擦，以及[[socratic-method|蘇格拉底式]]或對抗式 AI 架構。

- **課程教了什麼關於資料來源。** [[giancotti-data-provenance-health-ai-curricula-2026|Giancotti 等人（2026）]]編碼 36 個美國健康 AI 學程公開宣傳的課程，發現 29 個（80.6%）涵蓋倫理，但只有 8 個（22.2%）在結構或資料集限制層級涵蓋資料來源，沒有任何學程處理運算的環境成本，七個碩士學位也全未達到來源門檻。92 位具名教師中，76.1% 來自運算學科，3.3% 來自社會科學或人文。這個缺口在臨床上是有後果的：論文開頭那些部署失敗是在上游引入的，出在訓練資料如何生成或標註，而那是一項可教的技能，課程似乎並未承載。
- **使用已跑在教學之前。** 在 310 位健康科學學生中，90% 使用過 ChatGPT，而 82.6% 從未接受正式 AI 教學；使用頻率與較高的 GPA 相關，61% 回報有[[ethics|倫理]]顧慮（[[alshahrani-health-sciences-ai-use-2026|Alshahrani 等人，2026]]）。

撒哈拉以南非洲的證據在物質限制下把那個缺口具體化。調查一所迦納公立大學六個醫事健康學程的 417 位[[undergraduate-education|大學生]]後，[[ago-prompt-literacy-allied-health-2026|Ago 等人（2026）]]發現 76.3%（n = 318）先前未接受負責任使用 AI 的教學，而學生指出付費訂閱與網路連線是使用上的限制。他們要求的是課程，而不是禁令：AI 素養與能力建構獲得 185 個編碼，超過建議支持策略的四分之三。

一項針對 475 位科威特醫學生、於單一機構進行的調查發現，學術用途的 AI 使用近乎全面（418 位學生，88%），且集中在考試準備而非臨床推理（[[almutairi-medical-students-ai-use-kuwait-2026|Almutairi]]）。多數使用者每週或每日依賴它，而有三分之一表示不知道機構的規定。便利樣本中的[[self-report-measures|自陳]]獲益，無法區分讀書輔助與真正的學習。

**共同學習模式把臨床教師放進 AI 對話之中。** [[li-faculty-student-co-learning-ume-gme-2026|Li、Li 與 Ma（2026）]]在感染科輪訓中比較了 124 位學生、每組 62 位；介入組以一種新課程取代問題導向課程——學生先對假設表態，再向[[rag|檢索增強]]的模型提問，然後與教師一同稽核其輸出。共同學習組在盲評的四站 OSCE 上得 86.45 分，對照 75.23 分，並在 11.4 天達到對不明熱推理的獨立授權，對照 16.8 天。受訪的教育者描述其數位焦慮較低；這項設計的弱點在於兩個梯次是接續進行的，而三個組成部分從未被分開檢驗。

**在放射學，統合證據是正向的，但確定性低。** [[wan-ai-radiology-education-meta-analysis-2026|Wan 等（2026）]]統合 23 項隨機試驗、1,233 位學習者，發現 AI 輔助教學在短期測驗表現上優於非 AI 教學（g = 0.96，95% CI 0.75–1.16；I² = 57.7%），但 23 項試驗中有 16 項處於高偏誤風險，存在小型研究效果的跡象（Egger P = 0.03），GRADE 確定性為低。統合的結果大多是一份筆試知識測驗，而不是不使用工具時的影像判讀。

## 對實務的意涵

- **用 AI 把學習原則付諸實作，而不是取代教育者。** [[fowlin-operationalizing-learning-principles-ai|Fowlin 等人]]主張 AI 應把經驗、情境與分散式認知的學習付諸實作，而教師仍是投入與成果的核心。
- **善用 AI 於臨床技能訓練。** [[residencyrl-clinical-rl-training-2026|ResidencyRL]] 與[[hdr-brachytherapy-agentic-ai-simulation-2026|代理式模擬]]顯示 AI 能在真實臨床工作流程中扮演技能訓練夥伴——把它嵌入能增加安全、可規模化練習的地方。
- **在高風險效益與過度依賴之間取得平衡。** HPE 以能力為本且高風險；防止 AI 取代臨床實作技能與判斷，並格外謹慎地應用[[feedback|回饋]]、[[assessment|評量]]與[[ethics|倫理]]的考量。
- **審慎調適遊戲化與跨專業的 AI。** [[medgame-llm-medical-education-gamification|遊戲化 LLM 學習]]與[[alrazeeni-transforming-nursing-education-ai-2026|護理教育轉型]]顯示潛力，但需要就安全與技能成果進行評估；就護理而言，那些安全與技能的證據——包括 AI 輔助模擬表現不如標準化病人的那項 RCT——彙整於[[nursing-education|護理教育]]。
- **依證據、而非手邊工具來安排課程。** 同一張 KAS 圖顯示證據在哪裡厚、在哪裡薄：倫理知識（14 項研究）、責任（14）、應用技能（16）與評估技能（18）具共識，而技術知識、應用知識與操作技能各為 9 項，協作為 7 項。在基礎設施不可靠之處，透過螢幕式案例與開放取用的模型演示觸及技術層，而不是等待高保真模擬。

## 實驗課程中以知識圖譜為依據的教學

一項 2026 年在中國病毒學[[virtual-labs|實驗]]課程進行的準實驗，圍繞課程[[knowledge-graph|知識圖譜]]、圖譜依據的檢索助理、具有公開閾值的適性路由，以及虛擬模擬重建了該模組，然後比較 30 位學生與未變動課程中的 30 位學生。實驗班在最終理論考試上高出 11.4 分（d = 1.39），在實驗操作檢核表上高出 13.3 分（d = 1.61）。（[[ai-multifactorial-virology-lab-teaching-2026|Liu 等人，2026]]）

這些數字附帶兩項警示：分派是按原班級進行，因此群集效應未被建模，區間很可能過窄；而四個組成部分是一起引入的，因此效果屬於整個套件，而非知識圖譜或助理本身。

## 常見誤解

- **「模擬的效益在醫學教育中已確立，所以 AI 模擬也會如此。」** 一份 **19 項研究（N = 1,253）** 的混合方法系統性回顧發現 AI 驅動模擬在該文獻中產生效果——這是一個不大的基礎，而 19 項研究中的 1,253 位參與者，對一項正被大規模部署的技術而言是狹窄的地基。
- **「問題是 LLM 能在臨床訓練中做什麼。」** 一份涵蓋 **47 個國家 489 項研究**的批判性整合回顧，把問題**從 LLM 能做什麼，轉向**它們該被託付什麼。能力問題大致已有答案；治理問題則沒有。
- **「標準化病人成本太高，無法規模化。」** 一項 **分析 95 位醫學生的隨機對照試驗**在臨床面談訓練中使用了**多代理 AI 標準化病人**。它所處理的限制是受過訓練的人類演員的可得性，那是人力配置問題，而不是保真度問題。
- **「採用一套已出版的 AI 能力框架，就解決了課程問題。」** [[xiang-ai-nursing-education-kas-framework-2026|Xiang 等人（2026）]]把 1,750 筆紀錄篩選至 23 項研究——15 篇回顧、4 篇[[qualitative-research|質性]]與 4 篇[[quantitative-research|量化]]，涵蓋 15 個國家、2022 至 2026 年——並對應到知識、態度與技能模型。應用領域集中在醫學教育（n = 11，47.8%）、一般教育（n = 9，39.1%）與其他教育（n = 3，13.0%），而他們比較的具名護理框架——N.U.R.S.E.S.、AI-ABCs 與 CARE——不是缺乏清楚的教學實施路徑，就是涵蓋孤立技能而無評量方法。他們建立的 12 個次向度地圖是一項尚待驗證的提案，這使它成為可供對照教學的對象，而不是已定案的課程。
