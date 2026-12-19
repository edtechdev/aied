---
title: 圖書館員
created: "2026-12-09T04:04:59-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/librarians"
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
type: concept
foundations: [ai-literacy, critical-thinking, human-ai-collaboration]
pedagogy: [scaffolding, inquiry-based-learning, collaborative-learning, metacognition]
technology: [generative-ai, llm, knowledge-graph, recommender-systems-and-learning-paths, human-in-the-loop-ai, educational-nlp]
ethics: [trust, trust-calibration, ethics]
institutions: [governance, educational-policy-ai]
assessment: [academic-integrity]
audience: [librarians, learners]
level: [higher ed, k 12]
confidence: medium
connected_concepts: [ai-literacy, information-and-media-literacy, libraries, evaluative-judgment, critical-thinking, academic-integrity, human-in-the-loop-ai, human-ai-collaboration, recommender-systems-and-learning-paths, knowledge-graph, scaffolding, inquiry-based-learning, research-methods-aied, higher-ed, learners]
connected_articles: [ai-assisted-seminar-learning-information-literacy-2026, genai-academic-search-workshop, maybee-disruptive-partnerships-sap-2025, aarc-ai-research-competency-2026, pearls-epistemic-verification-2026, hingle-collaborative-ai-literacy-2025, ithaka-sr-ai-skills-college-graduates-2026, bird-multimodal-educational-literature-2026, cognitive-offloading-llm-synthesis-writing, citation-errors-hallucinations-computing-education-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **圖書館員** —— 教授資訊素養、提供研究諮詢、建置館藏與探索系統，並日益成為 AI 搜尋與推薦工具之人類對應角色的圖書館與資訊專業人員。在研究裡，他們是處理模型無法解決之可信度問題的人——某項專利、技術標準或產業報告是否值得信賴——也是課程與政策共同設計的夥伴。因此他們在[[ai-education|教育中的 AI]] 中的位置是雙重的：既是教導來源評價與搜尋策略的教育者，也是圍繞 AI 檢索所建系統中的[[human-in-the-loop-ai|人類層]]。

選文是這份工作中如今已有工具可用的其中一環。Bird 的無程式碼介面把一個微調過的 transformer 與[[educational-nlp|計算語言學]]特徵融合，對貼上的文本回傳 Key Stage、閱讀年齡與排序後的詞彙，達到 F1 為 0.996，而沒有任何單一模型家族能接近（[[bird-multimodal-educational-literature-2026|Bird，2026]]）。

## 值得思考的問題

- AI 如今能在幾秒內回答圖書館員過去要處理的事實性參考問題。那份工作中，哪一部分曾經是*答案*——又有哪一部分是關於某個來源是否值得相信的判斷？
- 在嵌入式圖書館員研究中，來源評價問題在諮詢中占最多（38.5%），而這恰恰發生在 AI 最沒有把握的案例上。這是該修復的設計失誤，還是可信度判斷抗拒自動化的證據？
- [[genai-academic-search-workshop|CHIIR 2026 工作坊]]報告了一個[[trust|信任]]落差——學生[[trust-calibration|過度信任]]生成式 AI，而教師不信任它。這樣的落差由誰來彌補：圖書館員、講師，還是一個會顯示來源與信心的介面？
- [[ithaka-sr-ai-skills-college-graduates-2026|Ithaka S+R]]發現，機構既缺乏關於 AI 技能是什麼的共識，也缺乏評估它們的架構。資訊素養教學是這項工作的自然歸宿嗎——而這樣說，是否等於要求[[libraries|圖書館]]承擔其人力配置無法負荷的負擔？

## 引言

圖書館員是介於學習者的問題與學術紀錄之間的專業人員：參考與學科館員、主題專家、負責資訊素養教學的教學館員，以及管理館藏與典藏庫的職員。在[[ai-education|教育中的 AI]] 中，他們被提到的次數遠少於[[teacher-role|教師]]與[[administrator|行政人員]]，卻握有一個具體、可檢驗的角色。他們是[[generative-ai|生成式 AI]] 所造成之可信度問題的人類答案；他們教的是[[information-and-media-literacy|資訊素養]]與[[evaluative-judgment|評價判斷]]，而不只是提供來源；而這項教學也依賴他們——在最強的情況裡，他們是 AI 系統中一個經過設計的組件，而不是系統旁邊的一項服務。

這個角色與其鄰居不同。[[educational-technology-developers|教育科技開發者]]建構檢索與推薦系統；圖書館員決定那些系統不該被信任去斷定什麼。[[academic-integrity|學術誠信]]把 AI 使用框定為作者身分與揭露；圖書館員的框架——歸屬、來源、取用——與之相鄰，但更為具體。

## 資訊素養作為教學，而不只是協助

關於這個角色最詳盡的證據，來自[[ai-assisted-seminar-learning-information-literacy-2026|Huang 的嵌入式圖書館員研討課平台]]，它是為工程研究團隊打造，並以三個學程、為期八週、60 位學生的準實驗進行（30 位使用整合平台，30 位接受傳統圖書館教學）。整合組在以 ACRL 為基礎的五點資訊素養量表上進步 0.78 分，對照組為 0.25 分，組內增益最大的是搜尋技能（+0.87）與來源評價（+0.83），其次是資訊綜合（+0.73）與[[ethics|倫理使用]]意識（+0.70）。值得注意的是，僅看表現本位的題項仍產生大的效果，因此這些增益不純粹是信心。所教的內容對應到圖書館工作：搜尋策略的形成、來源評鑑、引註與典藏庫導航——這四類後來在諮詢紀錄中占了主導地位。

更廣的文獻補上了一個人力與傳遞的問題。[[genai-academic-search-workshop|CHIIR 2026 工作坊報告]]描述一位圖書館員以 2,076 位學生與 101 位圖書館員的調查為基礎，建構為期 15 週的數位素養[[curriculum-design|課程]]，並記錄了講者們的判斷：單次工作坊會讓學生帶著被誤解的基礎離開；同一份報告也計入一位圖書館員的教學觸及人數約為 1,700 位大一學生。

## AI 最弱之處，由圖書館員承擔

研討課平台刻意分工：演算法處理規模化的檢索，人類處理不確定性下的評價。紀錄顯示，工作集中在需要判斷的地方：評價與搜尋支援占了工作量的大部分，而 73.4% 的請求在六小時內獲得回覆。作者把這一點直接連結到模型表現：[[recommender-systems-and-learning-paths|推薦引擎]]達到精確率 0.68、召回率 0.61，高於布林關鍵字基線（0.52 與 0.48），但仍不足以對專利與標準做出可信度判斷，而自然語言查詢處理正確回答了 72.8% 的工程特定查詢。滿意度也遵循同樣的順序——圖書館員協助最高，為 5.0 分中的 4.3 分，領先推薦（4.1）、查詢（3.9）、研討課（3.8）、學習路徑（3.6）與[[knowledge-graph|知識圖譜]]（3.4）——而訪談記錄到 30 位學生中有 21 位提到對圖書館員在場的信任。使用方式並不均質——30 位中有 11 位倚賴 AI，8 位倚賴圖書館員，11 位兩者並用。

這個張力是雙向的。AI 處理得最差的案例是可信度問題，而平台自己的作者結論是：把人類專家留在可信度決策點上，就是實務上的教訓。但這項研究是單一場域、非隨機化，三個組件從未被分離，作者也稱結果「僅屬初步」，並指出圖書館員支援撤除後的持續性從未被檢驗。人類層究竟是增益的原因，還是圍繞一個精確率 0.68 推薦系統的安全網，仍然未定。

## 共同設計、夥伴關係，以及誰來支付驗證的成本

圖書館員也以共同設計者、而非服務提供者的身分出現。[[maybee-disruptive-partnerships-sap-2025|Maybee、LeGrand 與 Fundator]]記錄了普渡大學的「演算法素養夥伴」（Partners for Algorithmic Literacy）——一個由學術圖書館員促成的六週師生學習社群，[[undergraduate-education|大學部學生]]與教師在其中共同產製 AI 課程[[educational-policy-ai|政策]]與 AI 整合的[[group-work|小組專案]]。作者把它框定為對「學生[[ai-misuse-learning-harm|誤用 AI]]」這類缺陷敘事的替代方案，而 SPIRaL 方案的學生[[reflection|反思]]顯示資訊素養正被重新學習：參與者起初把它等同於來源評價，後來轉向把它讀成一種分層的學術實務，與[[agency|能動性]]相連。那個轉變——從檢查來源到判斷知識的產製——正是圖書館員所處位置能夠促成的轉變。

另外兩條線索界定了這個角色的極限。[[pearls-epistemic-verification-2026|PEARLS 架構]]在其六個驗證向度中列出取用（Access）、正當性（Legitimacy）與來源（Source），並指出驗證會消耗資料庫取用權、學科語言，有時還有付費工具——因此資源較少的[[learners|學習者]]，要證明自己負責地使用，承受的負擔更大，而圖書館員被列為共同設計所需的各方之一。[[aarc-ai-research-competency-2026|AARC 架構]]把教學目標講明白：驗證、引註與反思是反覆出現的承諾，透過研究歷程來評量——包括偵測捏造與偏誤——而不是透過成品。[[hingle-collaborative-ai-literacy-2025|Hingle 與 Johri]]的回顧顯示，圖書館已在使用的相同設計可以移轉：[[collaborative-learning|小組工作]]對資訊素養的好處可類推到[[ai-literacy|AI 素養]]學習，包括以[[agentic-ai|AI 代理]]作為夥伴的情況。

這個角色還有一個上述研究沒有測量的勞動力面向。Murph 主張，這個專業對生成式 AI 的回應幾乎完全朝向學生——一次性的提示工作坊、給大一寫作者的倫理簡報——而工具對圖書館員自身任務做了什麼，卻沒有人問。這種暴露集中在專業線以下：被要求試用 Copilot 的支援人員，以及圖書館仰賴其工時的學生雇員。工作中最需要建立判斷的部分，也恰恰是最容易被交出去的——這是先於任何人力配置決定的[[deskilling|技能退化]]風險。圖書館專業有 82.5% 為女性，這使得這個專業留置未受訓的那一層，成為分配問題，而不是排班問題（[[murph-ai-labor-academic-libraries-2025|Murph，2025]]）。

## 對實務的意涵

- **在可信度決策點上保留人類。** 精確率約 0.68 使大約三分之一的檢出素材無法匹配，而來源評價是最多人請求的諮詢類型——這是給任何 AI 搜尋或推薦層的設計提示。
- **把資訊素養當作教學。** 在表現本位題項上站得住腳的增益，是搜尋策略與來源評鑑，而這些是教學館員本來就在教的，也是歸屬與驗證 AI 產出同樣需要的（[[academic-integrity|學術誠信]]、[[critical-thinking|批判性思考]]）。
- **為異質路徑而設計。** 偏好 AI、偏好圖書館員與兩者並用者約略均分，依主題與工作量分流吸收了 312 件諮詢，平均每位參與者 10.4 件；單一強制路徑會讓部分學習者服務不足。
- **讓信心與來源可見。** 工作坊的「搜尋即學習」主軸追問哪些認知歷程不該被卸載，並呼籲保留決策點的介面——這是圖書館員能依其日常工作中「來源可見」的標準所指定的[[scaffolding|鷹架]]。
- **為人類層編列預算，而不只是為模型。** 這些諮詢之所以能在數小時內、以規模化方式獲得回覆，是因為人員被刻意分流；假設學習者會自行處理可信度判斷，等於把這項成本轉嫁給最沒有能力支付的人。

## 常見誤解

**「圖書館員對教育中的 AI 而言是邊緣的。」** 他們握有一個具體、可檢驗的角色，而證據測量了它。在 **312 件諮詢（平均每位參與者 10.4 件）**中，來源評價與品質占 **38.5%**，搜尋策略形成 **29.2%**，引註管理 **18.6%**，典藏庫導航 **13.7%**——而 **73.4% 在六小時內獲得回覆**。那不是邊緣服務；那是承擔了 AI 無法承擔之負荷的資訊素養功能。

**「AI 搜尋回答了學生過去帶去問圖書館員的問題。」** 在嵌入式圖書館員研究中，**來源評價問題在諮詢中占最多（38.5%），而這恰恰發生在 AI 最沒有把握的案例上**。工具的不確定性把工作導向能夠解決它的人類能力，這使所觀察到的模式成為一種分工，而不是淘汰。

**「資訊素養是一次性的新生訓練。」** 它是教學，不是協助：學生帶來的問題是評價與策略問題——這個來源可信嗎、我要怎麼搜尋——這些是可教的技能，而不是待完成的交易。把這項服務當成協助，會把一門課程變成一個服務台，並失去持久的能力。

**「誰來支付驗證的成本是別人的問題。」** 諮詢負荷落在圖書館人力上，而論文自己的問題正是：要求圖書館承擔這項工作，是否超出他們的員額。共同設計與夥伴關係之所以是文獻推薦的回應，正因為驗證成本是真實的，而且落在一個未曾為它編列預算的單位上。
