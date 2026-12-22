---
title: 可用性研究
created: "2026-12-09T03:18:34-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/usability-research"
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
connected_faqs: [designing-educational-ai-software]
research_method: [system development, user study, interviews]
page_kind: [evaluation]
confidence: high
methods: [usability-research]
connected_concepts: [research-methods-aied, qualitative-research, human-ai-collaboration, student-experience, ai-ed-evaluation, learning-design, design-thinking, intelligent-tutoring]
connected_articles: [icub-humanoid-storytelling-llm-hri-2025, rhaimi-productivemath-2025, supplynet-visual-exploratory-learning, anvil-ai-educational-animations, code-anchor-multi-view-visualization, learn-framework-responsible-genai-pbl-2026, feedback-futures-genai, llm-chatbots-cs-multiple-choice, conversational-ai-agents-umbrella-review-2026, aref-designed-to-fail-agent-usability-typology-2026, woollaston-tammy-usability-effectiveness-translation-practice-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **可用性研究** —— 對使用者如何與軟體系統互動，以及該系統的可用性、有用性與使用者經驗（UX）的實證研究。可用性研究取材自人機互動（HCI），評估一個 AI 教育工具是否好用、易學、有效率且令人滿意——這些品質決定[[learners|學習者]]是否真的採用它並從中受益。它與針對學習現象的[[qualitative-research|質性探究]]，以及[[quantitative-research|量化效能]]研究不同，但彼此互補：可用性研究聚焦於*人與系統之間的互動*，而不是學習成果本身。

## 值得思考的問題

- 你能否想起某個軟體工具——教育用或其他的——它在教學上站得住腳、或確實強大，卻因為令人困惑或挫折而讓你不再使用？那樣的失敗，正是可用性研究試圖在它造成學習損失之前先解釋的東西。
- 一個常見的假設是，工具的教育效果可由學習增益是否提升來判斷。但一個工具可能無法使用，卻在試驗中看似「有效」；也可能好用，卻教不會任何東西。為什麼一項顯示學習增益的研究，仍可能漏掉這個工具在實務上用起來很痛苦？
- 在閱讀方法之前，你會怎麼查明一個[[intelligent-tutoring|AI 教學系統]]對學習者而言是否令人困惑、挫折或容易出錯？你實際上會做什麼或觀察什麼——而使用者自己對滿意度的報告，會漏掉哪些仔細觀察才抓得到的東西？
- 放聲思考是核心方法：使用者在工作時說出自己的想法，即時暴露困惑與心智模型。如果你是使用 AI 工具的學習者，關於自己的困惑，你能說出哪些一個簡單的「你喜歡它嗎？」問卷永遠抓不到的東西？
- [[self-report-measures|自陳式]]滿意度可能與客觀表現分歧——人們可能說自己很愛一個暗中拖慢他們的工具，或低估一個其實有幫助的工具。你在哪裡見過人們所說與其行為所顯示之間的這個落差？
- 可用性研究告訴你一個工具好不好用，而不是它教不教得會。如果你在評估一個 AI 學習工具，你會如何把可用性證據與學習證據結合——而一個兩者都通過的工具，仍可能達不到什麼？

## 引言

可用性與 UX 研究回答這類問題：學生能不能弄懂怎麼使用這個 AI 教學系統？這個 AI 工具是否令人困惑、挫折或容易出錯？它是否符合[[teacher-role|教師]]或學習者的工作流程？這些問題是效能研究所測[[learning-gains|學習增益]]（或其缺乏）的前提——有時也是其隱藏的成因。一個教學上站得住腳卻無法使用的 AI 工具，在實務上會失敗；可用性證據說明了原因。

## 核心方法

- **放聲思考法。** 使用者在執行任務時說出自己的想法，即時顯露理解、困惑與心智模型。[[code-anchor-multi-view-visualization|一項關於多視圖程式碼視覺化的研究]]與[[learn-framework-responsible-genai-pbl-2026|LEARN 框架]]用放聲思考來理解學習者如何弄懂 AI 輔助工具；[[feedback-futures-genai|回饋的未來]]檢視學習者如何處理 AI 生成的[[feedback|回饋]]。
- **使用者研究。** 結構化的任務導向評估測量效率、錯誤率、滿意度與完成度。[[rhaimi-productivemath-2025|ProductiveMath]] 評估一個[[generative-ai|生成式 AI]] 應用程式在支持[[productive-failure|生產性失敗]]教學上的可用性；[[supplynet-visual-exploratory-learning|SupplyNet]] 對一個視覺探索學習工具進行使用者研究；[[llm-chatbots-cs-multiple-choice|CS 選擇題的 LLM 聊天機器人]]評估互動品質。
- **訪談與觀察。** 質性可用性訪談與觀察捕捉使用者經驗、偏好與痛點。[[icub-humanoid-storytelling-llm-hri-2025|一項說故事人形機器人的可用性研究]]以結構化評估詢問[[parents-and-families|家長]]是否願意讓[[educational-robotics|機器人]]與孩子互動；[[genai-architectural-design-studios|設計工作室中的 AI]] 在真實設計工作中觀察並訪談使用 AI 的學生。
- **系統性可用性評估。** 啟發式評估、認知走查，以及問卷式的 UX 測量（例如 SUS），依既定準則系統性地評估可用性。

## 可用性研究在文獻中的樣貌

- **AI 學習工具評估。** [[rhaimi-productivemath-2025|ProductiveMath]]、[[supplynet-visual-exploratory-learning|SupplyNet]] 與[[anvil-ai-educational-animations|教育動畫]]都就可用性與 UX 接受評估。
- **人機與[[conversational-ai|對話式 AI]] 互動。** [[icub-humanoid-storytelling-llm-hri-2025|該人形說故事研究]]是一項針對[[llm|LLM]] 驅動互動的明確可用性研究；[[conversational-ai-agents-umbrella-review-2026|一項對話式 AI 代理的傘形回顧]]指出可用性與互動品質是反覆出現的主題。
- **設計與精煉。** 可用性發現回饋到迭代設計（見[[design-thinking|設計思考]]與[[learning-design|學習設計]]），在效能測試之前或同時改進工具。
- **可用性屬性作為設計失敗的診斷。** [[aref-designed-to-fail-agent-usability-typology-2026|Aref（2026）]] 把 Nielsen 的五項屬性——易學性、效率、可記憶性、錯誤與滿意度——重新對準教育 AI 代理。她的論點是：其中任何一項的落差，都是內建於成品之中的學習失敗，而不是學生對它的誤用。該類型學是概念性的，並未提供測量工具。
- **跨情境使用同一份工具，以及限制它的天花板。** [[mendonca-llm-feedback-perceived-usefulness-programming-2026|Mendonça 等人（2026）]] 固定領域、任務與工具，讓教育層級變動，因此 144 位學生對 893 則回饋答案與 237 份報告的評分，比較的是情境而非學科——而只有感知準確性在不同層級間有差異。該研究也指出這類使用者評估的極限：72.2% 至 86.4% 的學生平均至少達到 5 分中的 4 分，而作者表示其不顯著的差異並不構成等價，因為事先並未設定邊際。
- **評分者設計被當成研究發現的一部分來報告。** [[bespoke-industry-personalized-lecture-videos-2026|Puech 等人（2026）]] 讓 25 位領域相符的專家，以[[rubrics|評分規準]]（錨定在「標準[[online-teaching-and-learning|MOOC]] 講座品質」）評判 92 支重新生成的講座影片，並把每支影片分配給單一審查者（k = 1），以便把專家小組分散到更多影片，而不是收集重複評分。這項取捨是被建模而非被隱藏的：隨機截距模型把約 35% 的殘差變異歸給審查者（ICC = 0.35），信賴區間也以審查者為叢集，這正是專家小組能報告「87% 達到或高於門檻」並附上誠實範圍的方式。

## 與其他研究取向的關係

可用性研究與[[qualitative-research|質性研究]]共用資料蒐集方法（訪談、觀察、放聲思考），但*目的*不同：質性研究詮釋意義與經驗，以建立理解與理論，而可用性研究依可用性／UX 準則評估一件成品。它也與[[ai-ed-evaluation|AI 教育評估]]（評估一個系統是否管用）以及[[educational-measurement|測量]]（量化可用性構念）重疊。可用性被視為一條獨立但相連的方法學支線——與[[human-ai-collaboration|人機協作]]、[[student-experience|學生經驗]]，以及有效 AI 學習工具的設計相關。關於它如何嵌入更廣的方法版圖，見[[research-methods-aied|研究方法]]。

## 優勢與限制

- **優勢：** 直接辨識出阻礙採用與學習的可用性障礙；產出可據以行動的設計指引；透過解釋工具在使用中*為何*有效或失敗，補足效能研究與質性研究；相較於大型實驗，相對快速且便宜。
- **限制：** 可用性發現不確立學習效果（好用的工具仍可能教不會）；樣本小且情境特定，限制了可推廣性；自陳滿意度可能與客觀表現分歧；依賴研究者與任務設計。

## 對實務的意涵

教學設計者可以在概念仍開放時，先與真實使用者進行一次簡短的放聲思考。在決策鎖定之後才到的發現，往往以匆忙的補丁或束之高閣作結。

教師可以依學習證據而非贊同評分來判斷一項工具。可用性調查的高分與溫暖的學生評語描述的是互動，兩者都沒有顯示理解發生了改變。

教師發展人員可以把棄用讀成對介面的回饋，而不是動機問題，因為沒有人打開的工具不可能產生任何可測量的效果。一個在可避免的成本之後退出的學生，正是在告訴設計者某些調查測不到的事。

研究者可以在進行比較之前先設定等效邊際，因為跨情境的不顯著差異不能確立各情境等效。與合併一致性並列報告審查者層級的變異，可以保全專家小組數字的誠實。

評鑑主持人可以把可用性與學習測量留在同一項研究中並兩者都報告，因為可用性證據解釋了效果為何出現或未出現。

## 常見誤解

**「好用的系統就是好的教育系統。」** 可用性研究處理的是人與系統之間的互動，不是學習成果，而兩者在兩個方向都會分離：教學上強大的工具可能因令人挫折而被棄用，而一個毫無摩擦的工具可能什麼都教不了。容易使用是使用的前提，不是使用值得的證據。

**「可用性是開發尾聲的打磨活動。」** 它是一個擁有核心技術的方法家族——觀察、任務分析、放聲思考、啟發式審查——形塑設計，而不是完成設計。在[[pedagogy|教學法]]固定之後才發現摩擦，往往導致兩種結果之一：圍繞問題重新設計介面，或直接棄用工具。

**「放棄工具的學生是缺乏動機。」** 棄用往往是使用者對一項設計者從未測量的互動成本的正確判讀。既然沒有人使用的工具不可能產生效果，棄用率本身就是一項教育成果。

**「可用性測試等同於測量學習。」** 它們回答不同的問題，彼此都不能替代對方；失敗模式在於把任何一方當成足以支持採用。
