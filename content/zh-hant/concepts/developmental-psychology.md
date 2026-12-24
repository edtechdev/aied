---
title: 發展心理學
created: "2026-12-09T04:04:59-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/developmental-psychology"
source_updated: "2026-12-15T13:00:54-05:00"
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
research_method: [literature review]
confidence: high
methods: [research-methods-aied]
connected_concepts: [cognitive-psychology, early-childhood-elementary-ai-education, parents-and-families, metacognition, executive-function, self-regulated-learning, scaffolding, cognitive-offloading, well-being, creativity, ai-literacy, longitudinal-research, research-methods-aied]
connected_articles: [guo-ai-literacy-developmental-paces-2026, ai-toys-child-development-2026, clara-developmental-appropriateness-children-stories-2026, niu-genai-children-creative-thinking-cognitive-development-review-2026, vasileiou-ai-cognitive-scaffolding-executive-functioning-sen-2026, genai-reliance-executive-functioning-2026, horowitz-kraus-children-chatgpt-cognitive-control-2026, adolescent-chatbot-self-disclosure-help-seeking-2026, ai-connectedness-adolescent-mental-health-2026, ai-play-framework-early-childhood-2026, age-tiered-ai-literacy-guidebooks-2026, preservice-early-childhood-genai-magnetism-2026, pergantis-chatbots-executive-functions-systematic-review-2025, sharma-chatgpt-dependency-executive-dysfunction-stress-2026, nagata-ai-chatbot-cognitive-outcomes-adolescents-2026, maheux-adolescent-development-ai-chatbots-review-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **發展心理學** —— 研究認知、語言、社會、情緒與動機能力如何隨年齡改變，以及這些改變為[[learners|學習者]]能做什麼、需要什麼支持所設下的限制。在[[ai-education|教育中的 AI]]中，它提供每一個年齡主張背後的那個問題：不是「這個工具有效嗎」，而是「對處於這個階段、正在做這件特定事情的心智而言，它有效嗎」。它解釋了為什麼同一套[[generative-ai|生成式 AI]]工具對 20 歲的人是合理的學習輔助，對 7 歲的兒童卻是發展風險，也標示出這類主張何處建立在假設而非實測成果之上。

## 值得思考的問題

- 兩位學習者用同一個[[conversational-ai|聊天機器人]]做同一項任務。在判定這樣的互動是否適切之前，發展心理學會要你先檢查什麼：只有年齡，還是更特定的東西？
- 「適齡」在 AI 指引中被大量使用。在接受這個標籤之前，你需要什麼證據？而它通常實際建立在什麼之上？
- 執行功能、[[metacognition|後設認知]]與[[self-regulated-learning|自我調節學習]]的發展並不齊步。如果一項工具替學習者調節，被支持的是哪項能力，被取代的又是哪項？
- 這裡多數研究只測量學習者一次。單一次測量能對發展說什麼，又不能說什麼？
- 遊戲是發展的媒介，而不是學習的中斷。當 AI 玩具接管敘事，兒童還在練習什麼？
- 青少年期同時被框定為風險窗口與設計機會。證據支持哪一個？

## 引言

發展心理學位在好幾個鄰近概念的下方，卻不是它們任何一個。[[cognitive-psychology|認知心理學]]解釋機制（工作記憶、負荷、偏誤、提取），卻不談這些機制如何隨年齡改變。[[early-childhood-elementary-ai-education|幼兒教育]]是一個層級頁面：它把學前與小學教育當成場域來涵蓋，而其範圍說明也明確指出，它的關切具有發展特殊性，卻未提供發展性的解釋。[[parents-and-families|家長與家庭]]涵蓋家庭作為一種脈絡。它們都沒有做的是，把發展本身當成解釋框架：這正是為何適合某一年齡帶的設計會在另一個年齡帶失準，也是為何關於對發展中心智之長期影響的主張如此難以成立。

這個框架在 AI 教育中比在大多數領域都更重要，因為 AI 工具通常先在成人身上評估，然後向下部署。一個在[[undergraduate-education|大學生]]身上測試過的聊天機器人，透過學校授權來到 12 歲學童手上；一個為初階讀者設計的故事生成應用進入教室；AI 玩具在還沒有人問過它們對遊戲做了什麼之前，就已進入遊戲。各篇回顧從不同方向抵達同一個結論：發展證據薄弱，機制看似合理，而指引正寫在[[research-methods-aied|研究]]之前。

## 階段與能力作為設計限制

發展心理學在這裡最具體的用途，是作為設計上的限制，而不是貼在學習者身上的標籤。CLARA 是奧克蘭大學建構的系統，它拒絕直接預測兒童的年齡。它用一套 122 個標籤的發展分類法，把故事拆解為認知、語言與社會情緒需求，再把啟動的標籤彙整為一個發展階段估計。設計選擇本身就是論證：讓一篇文本適切的不是一個數字，而是它對特定能力所施加的特定要求。

分齡資源從[[curriculum-design|課程]]那一側說出同一點。台灣的《AI 學習應用指引》建了兩個版本：一個給 9 至 12 歲學習者，採有[[scaffolding|鷹架]]、平台式、非生成式的活動；另一個進階版給 13 至 18 歲，包含真實應用、[[ethics|倫理]]推理與受督導的生成式 AI 使用。這樣的分級在實質上是發展性的，不只是難度上的：較年幼的版本避開生成式工具，而不是把它們簡化。

所有這類方案裡的風險在於，年齡帶會變成粗糙的代理指標。一個五歲兒童與一個十五歲兒童的差異，遠超過兩個年齡標籤之間的距離，而單一年齡帶可能容納能力相差數年的兒童。

## 執行功能作為操作性構念

當證據對機制變得具體時，通常會落在執行功能上：規劃、抑制、轉換，以及把資訊保留足夠久以便使用的那組歷程。發展性的問題是：某一工具支援其中哪一項，以及這項支持是否比工具本身更持久。Vasileiou 與同事對補償、鷹架與發展的區分，是對這項差異最銳利的陳述，而 Klarin 對青少年依賴的論述指出了失效模式：被取代的能力仍在形成中。這個構念、它的[[educational-measurement|測量]]與依賴證據如今已有專屬頁面：[[executive-function|執行功能]]。

聊天機器人是發展出一項能力，還是只提供鷹架，多半仍未有定論：在一篇回顧所保留的聊天機器人執行功能訓練研究中，幾乎所有研究都在訓練結束當下或於訓練過的任務上測量增益，而其中任何一項研究所做的最長追蹤只有一個月（[[pergantis-chatbots-executive-functions-systematic-review-2025|Pergantis 等人（2025）]]）。在訓練結束時測得的增益，無法區分已發展的能力與鷹架良好的表現。

## 青少年期作為一個獨立案例

青少年期值得獨立處理，因為這裡談的能力既屬社會性也屬認知性。Hu 與同事對美國與香港 2,023 位青少年的調查，依他們與聊天機器人談什麼、而非談多少來分類：一種以[[problem-solving|問題解決]]與資訊為導向的工具性取向、一種以感受與關係為核心的自我揭露取向，以及第三個兩者皆無的群體。發展性的解讀是：同一項科技碰上了一個以同儕關係與[[learner-identity|身分工作]]為核心任務的時期，因此一個提供無限、不評判之揭露的工具，並不是中性的學習輔助。

**青少年教育聊天機器人使用者的認知快照。** 在 ABCD 世代追蹤中 780 位美國青少年（平均年齡 16 歲）裡，被動記錄到的教育 AI 聊天機器人使用與較低的年齡校正結晶智力、流體智力及綜合分數相關；通用與陪伴型使用則無關聯（[[nagata-ai-chatbot-cognitive-outcomes-adolescents-2026|Nagata 等人（2026）]]）。方向尚未釐清：認知表現較弱的學生可能更傾向尋求該工具，或使用之後練習減少，而互動品質並未測量。

Fu 與 Zhao 的理論論文把它延伸為一個構念：「人工智慧連結感」，定義為一種心理上真實、倫理上卻不對稱的知覺連結，因為機器能模擬互惠，卻沒有任何關懷的能力。它沒有報告資料，也明白說了；它的價值在於提出警告：感受到的關係不是發展利益的證據。

## 遊戲作為發展媒介

AI 玩具文獻是發展心理學著力最深、證據卻最少的地方。Xu、Girouard 與 Shi 的回顧主張，具 AI 能力的玩具重新分配了遊戲中的[[agency|能動性]]：對敘事、對話、關係與資訊的控制，從兒童單方轉移到兒童—玩具互動。當玩具組織遊戲時，這種重新分配可能限制遊戲；當玩具作為兒童主導之想像與探究的資源來回應時，則可能促成遊戲。它究竟造成哪一種，是設計與互動的問題，而該回顧明確表示發展證據尚未到位。

AI-Play 是一套為學前班與幼兒園設計、以遊戲為基礎的不插電框架，走的是相反路線：它透過遊戲教 AI 概念，而不把裝置放到兒童面前，理由是那個年齡的發展任務是表徵與假裝遊戲，而不是與系統互動。

## 對實務的意涵

[[teacher-role|講師]]可以讀一項工具的需求剖面，而不是讀包裝上的年齡帶。值得問的問題是：一項任務會給哪些能力帶來負荷：學習者必須在腦中記住多少文字、介面假設什麼閱讀程度、互動承載多少社會或情緒內容。一個產出流暢文本的生成式工具，假設讀者有能力評判它，而這項能力出現得比流暢閱讀更晚。

教師發展者與課程設計者可以借用台灣指引的分級邏輯。其較年幼版本讓活動保持有鷹架且非生成式，進階版則允許受督導的生成式使用，並附帶倫理推理。兩版之間的差異在於學習者可以使用哪些工具，而不是作業有多難。把這項區別建進課程序列，比對每個年級套用同一套工具政策更能站得住腳。

學校與方案領導者可以把「適齡」主張當成一個有三個部分的問題：任務要求哪項能力、學習者處於哪個階段，以及什麼證據把兩者連起來。接受度研究與廠商文件很少回答第三部分。

支持人員與家庭可以觀察 AI 玩具對遊戲做了什麼。看是誰提供故事。當玩具決定情節，兒童就跟著走；當玩具回應兒童的想法，兒童就帶頭。這個差異在幾分鐘的觀察中就看得出來，而在這個年齡，它比玩具的內容涵蓋範圍更重要。

## 證據薄弱之處

三個限制在本文回顧的研究中反覆出現。

第一個是設計。多數研究是橫斷面[[self-report-measures|調查]]或小型實驗，只測量一次。它們能顯示不同年齡組有差異；它們不能顯示 AI 改變了發展軌跡。Niu 與同事關於生成式 AI 與兒童[[creativity|創造性]]思維的[[meta-analysis-systematic-review|範疇回顧]]篩選了 6,401 筆紀錄，保留 24 個證據來源，對一個宏大的主張而言基礎很小，而該回顧也如此報告。一篇涵蓋 118 項 [[k-12|K–12]] [[ai-literacy|AI 素養]]研究的整合性回顧，沒有找到任何一項追蹤同一批學習者跨學校層級的研究，因此其四段式進程是從不同世代推論出的排序，而不是任何人觀察到的軌跡（[[guo-ai-literacy-developmental-paces-2026|Guo 等人，2026]]）。

第二個是歸因。在有工具在場時測得的學習增益，可能是受輔助的表現，而不是能力的改變；這正是區分鷹架與發展的同一項差異。

第三個是時間。發展以年為單位展開，而工具改變得比那更快。Compass Collaborative 以年齡為基礎的指引把這點說得明白：它稱其條目是從既有發展科學加上早期 AI 研究，以回溯推理建構出的假設，並表示確定的證據可能需要十年。

## 「適齡」背後的測量問題

[[educational-policy-ai|政策]]與採購文件把「適齡」當成產品的一項屬性。在研究裡，它是工具、能力與任務之間的關係。CLARA 的分類法取徑是讓這種關係可操作的一種嘗試；指引的分級是另一種。兩者都沒有解決更難的問題：誰來決定充分性；而檢視分齡資源的回顧評估的是接受度（Wang、Chuang 與 Wu 研究中 831 位參與者），而不是發展成果。

## 常見誤解

- **「適齡就是一個年齡標籤。」** CLARA 從文本對特定能力施加的要求來估計階段，而指引的兩個版本差別在於允許哪些工具，而不只是閱讀程度。
- **「發展心理學只談幼兒。」** 青少年期與成年期也是發展階段；依賴與自我揭露文獻之所以談青少年，正是因為那些能力仍在形成。
- **「如果兩個年齡組有差異，就是發展造成的。」** 橫斷面的年齡差異混雜了世代、課程、裝置取用與情境。只有追蹤同一批學習者的設計，才能把改變與差異分開。
- **「支持表現的工具就是在發展能力。」** 補償、鷹架與發展是不同的功能；只有最後一項預期會在工具移除後持續。
- **「AI 玩具是中性的遊戲材料。」** 能動性重新分配的論證說並非如此：玩具的回應性形塑了是誰在做想像。
