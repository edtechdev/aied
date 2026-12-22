---
connected_resources: [master-instructional-design]
title: 職場學習
created: "2026-12-09T04:58:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/professional-training"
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
foundations: [ai-literacy, educational-development]
technology: [generative-ai, llm, simulation]
pedagogy: [lifelong-learning]
audience: [instructors, administrators, learners]
level: [adult learning, higher ed]
confidence: high
connected_concepts: [lifelong-learning, adult-learning, vocational-education, educational-development, ai-literacy, simulation, higher-ed, generative-ai, llm, adaptive-learning, personalized-learning, virtual-and-augmented-reality]
connected_articles: [muller-role-prompted-gpt-empathetic-communication-2026, ismail-affective-domain-ai-healthcare-review-2026, bodek-prompted-to-explore-microlearning-2026, prunuske-cognitive-windows-research-meetings-2026, ai-engineering-computing-workforce-grey-literature-2026, workforce-readiness-smart-manufacturing-wrl-2026, crewscaler-ai-upskilling-framework, ai-coaching-rl-skill-development, adaptive-virtual-patient-psychotherapy-training, astra-atco-training-simulator, ai-adoption-training-public-sector, ithaka-sr-ai-skills-college-graduates-2026, cognitive-commons-ai-expertise-regeneration, li-language-educators-genai-review-2026, zhuang-zhang-chatgpt-math-teacher-education-2026, faculty-development-centers-genai-training-optimization-2026, adaptive-ai-model-teacher-educators-2025, assessing-teachers-ai-literacy-measurement-tools-2026, mesenhoeller-teachers-ai-differentiation-acceptance-2026, pinto-ai-initial-teacher-training-mathematics-review-2026, cigerci-primary-teachers-perceptions-ai-mathematics-2026, kenzhebayeva-ai-role-rotation-pedagogical-model-2026, skill-sustaining-reliance-reflective-ai-engagement-2026, jongkind-genai-patient-medical-communication-2026, cowhitt-deliberative-instructional-agents-2026, morales-cevallos-ai-forensic-science-education-2026, xiong-teachers-ai-attitudes-chinese-higher-ed-2026, li-resistance-feedback-counselor-training-2026, sobko-ai-tools-physical-education-training-2026, andrade-martinez-educommunication-ai-university-prosumers-2026, huang-unpacking-teachers-engagement-generative-facilitated-2026, lademann-teacher-training-age-impact-literacy-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **職場學習** —— 以 AI 進行勞動力發展、企業學習與專業技能習得。專業訓練把 [[ai-education|教育中的 AI]] 從正規學校教育延伸到職場與 [[lifelong-learning|終身學習]] 的情境。

## 值得思考的問題

- 想想一項你是在工作現場、而不是在教室裡學會的技能。是什麼讓那段職場學習有效？AI 教練可以如何複製或改進它？
- 「[[career-development-and-readiness|勞動力準備度]]」層級架構指出，最高階的能力階段「取決於嵌入產業的實務經驗，而非課程作業」。這對我們該如何訓練人有什麼意涵——又對 AI [[simulation|模擬]] 的限制有什麼意涵？
- 虛擬病人與訓練模擬器讓專業人員能安全地練習。無論模擬器多逼真，哪些判斷與人際技能是它難以捕捉的？
- 「雙軌難題」指的是快速變動的 AI 技能，與步調較慢的政策及 [[curriculum-design|課程]] 之間的張力。如果今天要為[[learners|學習者]]挑選幾項耐久的職能優先培養，你會選哪些？
- 成人學習者要在工作與學業之間取得平衡，而且往往透過螢幕進行。AI 驅動的專業訓練如何既幫助、又複雜化這樣的平衡——尤其是在資料、[[trust|信任]]與時間方面？

## 引言

## AI 在專業訓練中的應用

- **模擬與練習：** [[adaptive-virtual-patient-psychotherapy-training|虛擬病人訓練]] 與 [[astra-atco-training-simulator|ATCO 訓練模擬器]] 打造了 AI 驅動的專業實作環境。在 [[teacher-education|師資培育]] 中，AI 角色扮演模擬把這套做法延伸到實務導向的教學：[[zhuang-zhang-chatgpt-math-teacher-education-2026|Student GPT]] 模擬一位抱持[[misconceptions|迷思概念]]的國中數學學生，讓職前教師練習診斷並補救學生的錯誤，這與實務導向[[teacher-role|教師]]學習中的「實務近似」相呼應，也為 TeachLivE 這類昂貴平台提供了可負擔的替代方案。

[[ai-coaching-rl-skill-development|Wang 等人（2026）]] 補上一則關於教練策略的教訓：依學習者估計能力逐步撤除協助，使模擬器單圈時間縮短 27.9%（p = 0.005）、每圈失誤減少 3.52 次；而依固定時程進行的規則式撤除，則未產生可靠的單圈時間變化。
- **自願參加的純文字演練沒有帶來任何改變。** 在第一次標準化病人課程之前，201 位醫學系一年級學生獲邀使用 GPT-4o 病人，其中 49 人使用；他們在緊張程度、準備度、[[self-efficacy|自我效能]] 與自評能力上，與 84 位對照組學生沒有差異；19 位未使用者中有 6 位提出理由，指出技術或登入問題（[[jongkind-genai-patient-medical-communication-2026|Jongkind 等人（2026）]]）。
- **同理心演練的遷移並不平均。** 一次角色提示的 GPT-4o 對話，讓 162 位醫學生自評的溝通能力提高 d = 0.58，但研究沒有對照組（[[muller-role-prompted-gpt-empathetic-communication-2026|Müller 等人（2026）]]）；一項涵蓋 17 篇研究的回顧則發現，信心提升遠比同理心本身的證據更常見（[[ismail-affective-domain-ai-healthcare-review-2026|Ismail 與 Zafira（2026）]]）。[[empathy|同理心]] 彙整了這些證據，以及其背後的[[educational-measurement|測量]]問題。
- **一場受限制的單次工作坊，反而顯示出限制在哪裡。** 伊朗的教師與研究生在為期兩天的工作坊中建構文法練習、IELTS 提示，並以角色扮演進行 AI 對話；他們指出受制裁限制的平台、城鄉連線落差，以及考試導向的[[assessment|評量]]，才是真正的關鍵限制（[[isaee-ai-efl-teacher-development-workshop-2026|Isaee 等人，2026]]）。

- **結構化回饋能訓練諮商師，單靠分數則不行。** 在一項有 110 位執業諮商師參與的[[rct|隨機試驗]]中，五個模組的督導式[[feedback|回饋]]使督導評定的回應品質在五點量表上提高 0.40 至 0.51 分，而只給分數、不給評語則未產生可測量的變化（[[li-resistance-feedback-counselor-training-2026|Li、Xie 與 Lan（2026）]]）。
- **終身學習的整合：** [[lifelong-learning|終身學習]] 與 [[adult-learning|成人學習]] 的 [[research-methods-aied|研究]] 把專業訓練連結到持續教育。
- **被設計來審議、而非給答案的代理。** [[cowhitt-deliberative-instructional-agents-2026|Cowhitt 與 Gibson（2026）]] 為教師專業學習設計教學代理，這些代理不直接給答案，而是迫使教師為自己的決定提出理由；其設計取自 8 個叢集、33 個審議編碼。
- **公部門：** [[ai-adoption-training-public-sector|公部門的 AI 採用]] 檢視政府情境中的訓練。
- **勞動力準備度架構：** [[workforce-readiness-smart-manufacturing-wrl-2026|Smith 等人]] 提出勞動力準備度（WRL）架構，把技術準備度層級（TRL）量表改編為九個職能階段，並依四大支柱評分（數位／[[ai-literacy|AI 素養]]、網實整合流暢度、[[human-ai-collaboration|人機協作]]、資料驅動決策），且受「不得有薄弱支柱」規則約束。來自智慧製造頂石課程的證據顯示，最高的準備度階段取決於嵌入產業的實務經驗，而非課程作業——這指向工作整合學習對專業 AI 訓練的必要性。
- **教師與雇主的優先事項並不一致。** 一項針對 500 位美國教師的調查與一個雇主座談小組，在 26 項 AI 技能中只有一項就重要性達成一致——即為 AI 輔助工作設定務實的期待——而 26 項技能中只有三項是由半數以上教師所教授（[[ithaka-sr-ai-skills-college-graduates-2026|Fried（2026）]]）。
一項為期六週、有 105 位[[chemistry-education|化學]]教師參與的 AI 支持方案，著眼於專業知能的研究面，而非工具操作的流暢度。研究能力與社會情緒監測相關（r = .664, p < .01），也與使用 AI 的準備度相關（r = .622, p < .01）。每一個測量向度從前測到後測都有改善，Cohen's dz 介於 0.47 與 0.63。教師的敘述從「AI 是資訊檢索工具」轉向「AI 是從屬於自身判斷的[[scaffolding|鷹架]]工具」。此設計為單組兩次測量，因此無法斷定這些改善來自方案，而非時間、新奇感或重複測驗（[[ussenbay-chemistry-teachers-ai-professional-development-2026|Ussenbay 等人，2026]]）。

- **一學期的 AI 任務改變的是享受度，而非自評能力。** [[sobko-ai-tools-physical-education-training-2026|Sobko 與 Kravchuk（2026）]] 把生成式 AI 任務嵌入一個教練學位的五門課程，並以邊際同質性檢定在學期前後調查 31 位學生。對享受核心理論課與實作課的正面回應從 21.9% 上升到 74.2%（p < 0.001），認為 AI 輔助課程比傳統課程更有趣的比例從 31.3% 上升到 71.0%（p = 0.05）。十項中有六項沒有變化，包括 AI 生成的內容是否需要[[critical-thinking|批判性評估]]與查證這一項。單組設計且沒有對照條件，使這些增益無法與重新設計的課程或其新奇感分開。
- **[[discipline-specific-aied|特定學科]] 的專業發展證據薄弱。** 一項 [[li-language-educators-genai-review-2026|語言教育者的系統性回顧]]（Li 等人，2026）發現，23 篇研究中只有三篇報告了結構化的 [[educational-development|專業發展]]；然而有做到的研究都匯聚於知識、信心與身分認同的提升。這說明結構化、學科特定的訓練（把技術技能與實務智慧配對）既稀缺又有效，也說明專業發展應從意識提升與倫理，進展到動手掌握工具，再走向 AI 增能課程的共創。
- **以建模為形式的師培者專業發展：** [[adaptive-ai-model-teacher-educators-2025|Eyal（2025）]] 開設為期一年、180 小時的課程，22 位高等教育師培者共同設計了「調適性 AI 素養模型」，以三條相互關聯的軸線（情境契合、專業需求、動態發展）與一份 20 題的反思式 [[self-assessment|自我評估]] 問卷，取代固定的能力階梯。其設計前提是 AI 素養具情境性：資源有限環境中的職前教師、學科教師與校長需要不同的職能，因此專業發展應針對角色特定的判斷，而不是一套標準化的 [[rubrics|評分規準]]。
- **技術專業的 AI 實務可能跑在它的教學路徑之前。** 在一項 560 筆紀錄的回顧中（Scopus 426、PubMed 1、IEEE 133），[[morales-cevallos-ai-forensic-science-education-2026|Morales-Cevallos 等人（2026）]] 找到 21 項實證研究，其中 18 項屬技術面、僅 3 項屬教育面。他們的 [[curriculum-design|課程]] 論證建立在師徒制的限制、把 [[ai-literacy|演算法素養]] 視為基礎要求，以及[[explainable-ai|可解釋性]]在交互詰問下的必要性；然而其六支柱架構並未事先指定或驗證，而唯一的學生樣本（韓國的一項 [[k-12|K-12]] 方案）並未對鑑識專業人員測試任何訓練介入。
- **訓練該瞄準什麼：** 這個領域的測量基礎落後於它所描述的技術。在一項涵蓋 33 項教師 AI 素養工具的 [[meta-analysis-systematic-review|系統性回顧]] 中，[[assessing-teachers-ai-literacy-measurement-tools-2026|Zainal、Mohd Matore 與 Maat（2026）]] 發現 29 項（87.9%）針對一般 AI 概念，只有四項（12.1%，全部發表於 2025 年）處理生成式 AI。如果測量工具反映訓練應該建立什麼，那麼這樣的分布就顯示：教學中的生成式 AI 職能是最少被測量、也最迫切需要專業發展的目標。
- **勞動力預測：** [[ai-engineering-computing-workforce-grey-literature-2026|Fletcher 等人]] 回顧美國關於 AI 與工程／資訊勞動力的灰色文獻，提出「雙軌難題」（快速變動 vs. 迫切的政策），並建議 [[higher-ed|高等教育]] 優先培養耐久的 AI 職能、[[ethics|倫理]] 與 [[governance|治理]]，以及與新興角色對齊的技能本位證照（例如 [[prompt-engineering|提示工程]]、AI 稽核、[[educational-policy-ai|AI 政策]]），以在自動化經濟中維持以人為本的工作。
- **在產出量指標下，維持技能的設計會落敗。** [[skill-sustaining-reliance-reflective-ai-engagement-2026|de Jong（2026）]] 主張，反思性互動與推動專業工作採用 AI 的那個「更快決策、更高產出」的承諾彼此衝突。受控研究能吸收這樣的摩擦，而以速度或數量衡量績效的環境卻不行；當競爭對手提供沒有摩擦的對等支援時，維持技能的設計反而成為競爭劣勢——論文指出，這個問題或許屬於組織政策或政府，而不是互動設計。
- **在職學習中把任務委派出去，換來速度、賠上技能。** 這個產出量問題的職場版本，如今有了隨機分派的測量。[[shen-ai-skill-formation-2026|Shen 與 Tamkin（2026）]] 把 52 位在職開發者隨機分派去學一個不熟悉的 Python 函式庫，一組有 GPT-4o 助手、一組沒有。有助手的一組在無輔助測驗中低了 17%（d = 0.738），且沒有顯著的時間節省；最快的模式（只要求生成程式碼）在 19.5 分鐘內完成，測驗正確率 39%，而要求解釋或自行解決錯誤的模式則為 65–86%。這份文獻反覆描述的誘因（先交件、之後再學），正是研究中[[deskilling|技能流失]]最大的情境，這使職場中的 AI 使用成為訓練設計問題，而不只是生產力問題。
- **以[[oral-assessment|口試評量]]評估職場能力。** 一項 TVET 設計研究處理長久以來文字導向評量，與專業證照所認證的口語、情境能力之間的落差，並運用 [[llm|LLM]] 支援互動式口試。在四個班級中，33 位學習者有 21 位認為語音形式逼真，且無人對其優於書面 [[eportfolio|作品集]] 表示異議；系統在單一筆電上完全離線運作，最多可同時服務 12 位學習者，並在 90 天後刪除錄音，評分仍留給評分者（[[ai-supported-oral-assessment-tvet-2026|Adams，2026]]）。這是 AI 擴大專業訓練中可評量職能範圍的具體例子，而不只是把既有的書面形式自動化。不過其研究班級是 Level 3 的汽車與工程課程，因此證據落在[[vocational-education|初次職業培育]]，而非職場進修。
- **會議是理解變得可評量的地方。** 當生成式工具代筆分析，一份打磨過的研究進度報告就不再能顯示受訓者是否理解這份工作，因此 [[prunuske-cognitive-windows-research-meetings-2026|Prunuske 與 Adams-Phillips（2026）]] 為研究會議提出三個診斷窗口（[[metacognition|後設認知]]校準、概念解釋、協作意義建構），並搭配能揭露摘要所遺漏之處的提問。

- **教師要求以自身任務為基礎的訓練。** 在橫跨四所中國大學、14 位教師的訪談中，他們要求的是扎根於學科的訓練，而非泛泛的鼓勵；有幾位教師把頻繁使用 AI 與 [[ai-literacy|AI 素養]] 區分開來，並指出許多同事仍無法寫出有效的提示（[[xiong-teachers-ai-attitudes-chinese-higher-ed-2026|Xiong 等人（2026）]]）。

- **解釋準備度落差的是機構條件，而非國家脈絡。** 一項比較調查訪問了 568 位大學教師，來自中國（n = 340）與哈薩克（n = 228）的教師發展中心（[[faculty-development-centers-genai-training-optimization-2026|Bi、Araily、Lyu 與 Xiu，2026]]），發現哈薩克教師在基線時於全部七個 [[generative-ai|GenAI]] 準備度向度上都領先，最大落差出現在學科遷移、提示設計與 AI 支援的評量。階層迴歸拆解了「國家」這項解釋：一旦先前的 GenAI 使用與近期訓練進入模型，國家差異便急遽下降；而在加入機構支持、被感知的實驗許可、[[multilingual-learning|多語]] 資源取用、政策清晰度與風險敏感度之後，國家差異變得不顯著——降幅達 80%。接觸機會的分布並不平均（哈薩克教師明顯多數在過去六個月內受過 AI 訓練，中國教師則約為四分之一），而中國教師同時報告了較高的政策清晰度與較高的風險敏感度。結構化的提示任務訓練在後測的提示設計上，以相當大的幅度優於傳統的 GenAI 熟悉化訓練。依此證據，教師準備度是由「供給」與「許可」所產生——中心提供什麼、允許什麼——而不是由它所處的國家體制決定。

- **短期訓練改變的是判斷，不是意圖。** 一項針對 100 位德國教師的三小時前後測先導研究（[[mesenhoeller-teachers-ai-differentiation-acceptance-2026|Mesenhöller 與 Böhme，2026]]）發現，在一個以實作為導向、關於用 AI 做差異化教學的短期課程之後，知覺有用性（d = .32）與 [[technology-acceptance-model|知覺易用性]]（d = .25）顯著上升，而行為意圖並未從原本已高的基線（M = 3.07）移動。作者把這個落差讀成一種徵兆：接受度取決於一場課程無法提供的條件，例如時間、基礎設施與明確的機構規則。短期形式值得辦理，但唯有把它們與這些條件配對，才能把良好的判斷轉化為實際使用。
- **為期十二週的微學習形式可以改變自陳使用。** [[bodek-prompted-to-explore-microlearning-2026|Bodek、Park 與 Valcin（2026）]] 每週寄給 81 位教師一則 GenAI 提示、一個 Teams 空間與一枚選用的徽章；在 27 位年終回覆者中，自陳「從未或很少使用」的比例從 40.7% 降至 7.4%（Wilcoxon Z = -3.52, p = .001），51.9% 為學生設計了一項 GenAI 活動。證據是單一機構的[[self-report-measures|自我陳述]]，且沒有對照組。
- **初次師培需要持續的追蹤，而非一次性工作坊。** 一項涵蓋 11 篇研究、關於 AI 在國小[[math-education|數學]]初次師培中應用的系統性回顧（[[pinto-ai-initial-teacher-training-mathematics-review-2026|Pinto 等人，2026]]）發現，九項介入是單次課程或少數幾次嵌入既有課程的活動，態度通常只在事後取樣一次，而倫理僅在三篇研究中出現。作者主張，AI 職能需要在整個師培序列中發展——從預備階段進入實習，再到初任教學的前幾年——並以追蹤配合這樣的進程。
- **與正面觀感穩定相關的是接觸與重複，而不是人口變項。** 在一項針對 302 位土耳其國小數學教師的 [[mixed-methods-research|混合方法]] 研究中（[[cigerci-primary-teachers-perceptions-ai-mathematics-2026|Ciğerci 與 Uygun，2026]]），先前的 AI 訓練（t = 3.661）與 AI 使用頻率（F = 41.280）是最一致地與正面看法相關的變項，而意願（M = 3.98）與態度（M = 3.82）則明顯高於個人經驗（M = 3.00）。作者把先前訓練視為學校最能著力的槓桿，這指向反覆、持續的使用，而非單次介紹。
- **角色輪替是承重的結構。** 一項針對哈薩克 62 位職前教育心理學家的[[design-based-research|設計本位]]研究（[[kenzhebayeva-ai-role-rotation-pedagogical-model-2026|Kenzhebayeva 等人，2026]]），在八週內讓學生輪替四個專業職位，並由生成式 AI 提供初步構想。作者主張價值在於輪替而非工具，因為每個角色都以不同方式框定同一個案例，而後續循環也出現更多要求理論辯護的情形。他們報告的是投入程度，而非測量到的成效，因為研究並未蒐集前後測的職能資料。
- **進入敏捷工作的檢查清單。** 211 個學生團隊的待辦清單歸納出 17 種錯誤類型與一份檢查清單；參加檢查清單工作坊的碩士班團隊平均有 1.67 類錯誤，對照組則為 2.6 類（[[spichkova-genai-agile-requirements-2026|Spichkova（2026）]]）。

- **一門為學習與發展實務工作者而設、改版四次的課程。** 一門五週的非同步選修課在學生要求更多時間後延長為十週；工具成本、註冊前先談倫理，以及工具的時效性推動了其他修改，全都記錄在一份學習工程的變更日誌中（[[da-silva-ai-course-learning-development-2025|da Silva（2025）]]）。

## 與學術教育的區別

專業訓練與學術教育的不同，在於它著重應用技能、立即可用的職場相關性，以及成人學習者的特質。[[adult-learning|成人學習]] 理論與 [[adult-learning|成人學習]] 原則為專業 AI 訓練的設計提供依據。它的另一條界線是 [[vocational-education|職業教育與訓練]]：VET 招收尚未從事該職業的人，並以技職或技術資格作結，因此它承擔初次職業準備，以及認證該資格的架構。相對地，專業訓練則從既有的職位出發——技能再造、繼續專業教育或廠商認證——並預設參與者已具備 VET 所授予的職能。

**專業知能的再生作為訓練課題。** 認知公地架構（[[cognitive-commons-ai-expertise-regeneration|Lovett 2026]]）主張，人力資源發展必須超越組織層級的技能再造，走向專業層級的守護：在暴露於 AI 的產業中取消初階的養成職位，會耗盡所有組織共同依賴的專業知能庫，而這種耗損有時間延遲，要在 5–20 年後才會顯現。這把專業訓練從個人職能發展，重新框定為集體公地的維護。
**讓 AI 產出與驗證配對，並尋求外部衡量。** [[crewscaler-ai-upskilling-framework|Nguyen 等人（2026）]] 在五階段技能提升流程中，把自動化的[[hallucination-risk|幻覺]]檢查與 SME 稽核置於起草與交付之間，並把架構最強的主張建立在 NASBA CPE 認證與廠商認證考試上，而不是自訂的成功指標。

## 對實務的意涵

教師可以把第一次 AI 演練排進必修課堂時間，並事先檢查取用狀況，因為自願參與的病人聊天機器人只吸引到少數學生，且幾位未使用者回報登入問題。

師資發展人員可以把撤除鷹架綁在學習者展現出的能力上，而不是綁在行事曆上，因為在模擬器研究中，只有以能力為基礎的淡出產生可測量的增益。

師資發展人員可以在回饋訓練中以督導式評語取代單純分數，因為諮商師的回應品質在結構化回饋下改善，而在只有分數時沒有。

行政人員可以不把更快的產出當成成功採用的證據，因為試驗中受協助的開發者並沒有更快，且在無輔助測驗上得分更低。

課程設計者可以把產業嵌入階段建進學程序列，並以工作整合實習加以確認，因為最高的準備階段是由經驗、而非課程所把關。

方案負責人可以在整條訓練序列中資助持續的、有學科基礎的專業發展，而不是單次的意識提升課程，因為師資培育回顧發現一次性的形式，以及學科特定的供給薄弱。
## 常見誤解

**「課程作業能產生職業職能。」** 該架構把最高的職能階段放在嵌入產業的經驗之後，而非課程作業之後，這是訓練方案所能宣稱成效的真實限制。課程可以建立先備條件；被把關的階段則需要實際工作。

**「按時程撤除支援，等同於依證據撤除支援。」** 並非如此。依學習者 *估計能力* 撤除協助，使模擬器單圈時間縮短 **27.9%（p = 0.005）**、每圈失誤減少 **3.52 次**；而依固定時程的規則式撤除，則未產生可靠的變化。相同份量的支援，以不同的訊號釋放，就是不同的介入。

**「AI 素養訓練可以跨角色通用。」** 多數測量工具並不測量角色特定的職能：在一項涵蓋 **33 項教師 AI 素養工具** 的系統性回顧中，**29 項（87.9%）** 針對一般 AI 概念，只有 **4 項（12.1%）** 處理工作實際需要的 [[pedagogy|教學]] 或職業用途。以一般性工具為基礎的方案，測量到的是代理指標。

**「模擬器可以取代職場訓練。」** 它培養程序、移除後果，這既有價值，也正是不可能遷移的部分——在安全關鍵的工作中，後果本身就是課程。
