---
title: 開放教育
created: "2026-12-09T04:13:18-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/open-education"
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
technology: [open-source, generative-ai]
pedagogy: [active-learning, collaborative-learning]
foundations: [curriculum-design]
institutions: [educational-policy-ai, governance]
ethics: [equity-in-ai-education]
audience: [instructors, administrators, policymakers, curriculum designers]
level: [higher ed, adult learning]
confidence: high
connected_resources: [okstate-ai-oer-case-studies-doers-2026]
connected_concepts: [open-source, legal-issues-and-risks, regulation, generative-ai, educational-policy-ai, governance, equity-in-ai-education, curriculum-design, active-learning, collaborative-learning, authentic-assessment, sustainability, global-south, ai-literacy, digital-divide, accessibility, change-management]
connected_articles: [beznosko-local-ai-rag-physics-oer-2026, powell-chatbot-enhanced-oer-composition-2026, jordan-faculty-ai-oer-creation-2025, tlili-double-edged-sword-oer-generative-ai-2026, atenas-oer-digital-public-goods-2026, deimann-rethinking-openness-ai-2026, clinton-lisell-open-pedagogy-ai-tools-2026, duan-open-educational-practices-evolution-2026, guo-teachers-ai-literacy-open-education-practices-2026, rodes-paragarino-oer-generative-ai-framework-2026, gonzalez-miy-active-learning-mentoring-ai-oer-2026, ryu-developing-ai-literacy-oer-2026, ahmadfard-interactive-oer-review-2026, patino-ai-international-cooperation-open-education-2026, peng-personalized-recommendation-oer-2026, panda-editorial-digital-transformation-open-education-2026, salhab-integrating-generative-open-educational-practices-2026, bachtiar-personalized-learning-distance-education-impact-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **開放教育** —— 以開放授權內容進行教學的運動與實務，也是一套把學生當成內容生產者、而非消費者的教學法。它的兩項產物是開放教育資源與開放教學作業；授權是讓重複使用得以合法的那一環，而它的主張是既降低成本、又擴大作者群。[[generative-ai|生成式 AI]] 如今同時壓向這三者：它壓低了製作內容的成本，讓一份重新混製的資源究竟由誰所著變得模糊，也為機構提供了一個比它們被要求資助的共享資源更便宜的替代方案。

## 值得思考的問題

- 如果模型能在幾分鐘內起草一個課程單元，那麼授權、署名軌跡，以及開放內容附帶的審閱流程，還有什麼正當性？
- 一項資源可以在授權上開放、在實務上封閉：檔案可以下載，但它所處的課程假定學生有實驗室、有某種語言，或有某種連線，而這些學生其實都沒有。當你報告採用情況時，你衡量的是哪一種開放？
- 開放教學法要求學生公開發表自己的作品。學生用生成式工具做出的東西歸誰所有、由誰同意發布，而當它出錯時，成本又由誰承擔？
- [[teacher-role|教師]]的 [[ai-literacy|AI 素養]]可以預測開放的[[pedagogy|教學實務]]，但隨著機構支持提高，這個關係會減弱。這項反轉，對於建立在「支持只會帶來幫助」這個假設上的培訓方案，意味著什麼？
- 如果 AI 生成的文字不受著作權保護，那麼機器寫成的教科書是否自動就是開放的？這又對 OER 公共資助的論證造成什麼影響？

## 引言

開放教育不是[[open-source|開放原始碼]]，而混淆會讓兩邊都付出代價。開放原始碼關乎**開發者交付並授權的成品**，主要是程式碼、模型權重與資料集，好讓一套系統可以被授權、稽核、修改與重新部署。開放教育關乎**教師指派什麼、學生產出什麼**，其授權的存在，是為了讓另一個機構能在不必取得許可的情況下替換、翻譯、重製或修正一項資源。兩者共享一套法律機制（教育領域是 Creative Commons，程式碼領域是寬鬆的軟體授權）、一種生產模式（志工與補助資助的社群），如今也共享同一個對手：生成式 AI——它幾乎免費產出成品的能力，動搖了兩者的經濟論證。

差別在關鍵之處。開放原始碼的發布，是以「這套系統能否被重建與檢視」來評判。開放資源則是以「一位學生不同、語言不同、預算也不同的教師，是否真的用得上它」來評判——這是教學主張，不是技術主張，也正是開放教育始終在授權論證之外，同時帶著一套實務論證的原因。[[deimann-rethinking-openness-ai-2026|Deimann 與 Lukács（2026）]]把這一點說得最尖銳：在倡議開放二十五年之後，教育中段的制度體制仍原封不動，因為這場運動把心力集中在宣言與小眾專案上。

因此，AI 時代的文獻同時談三件事：資源、實務，以及在生成幾乎免費的情況下，兩者是否還能存續。關於資源，問題是誰來製作、誰來授權，以及 AI 寫的算不算數。關於實務，問題是開放教學法要求學生做什麼，以及它是否教會了他們任何可測量的東西。

## 開放性實際上涵蓋什麼

開放教育資源是以允許重複使用、修訂、重製與再散布的授權釋出的內容。這個領域的其他一切，都是那項許可與署名義務的下游。[[gonzalez-miy-active-learning-mentoring-ai-oer-2026|González Miy（2026）]]展示了這項義務在一項小規模專案中的樣貌：十一位參與者在線上工作兩週，產出一個六頁的網站、一個[[conversational-ai|聊天機器人]]、一本手冊與五支教學影片，以 CC BY-NC-SA 釋出，而整套成果在透明度上得分高，在授權、可複製性、可調適性與[[accessibility|無障礙]]上卻只得到中等分數。名義上開放，使用上部分開放。

授權文獻之所以細碎，是因為失敗本身細碎。[[ryu-developing-ai-literacy-oer-2026|Ryu（2026）]]從十六篇核心論文、十七篇延伸論文與三十六筆定向參考文獻的立意樣本中，建立了一套七原則的[[rubrics|評分規準]]，用來審閱以開放授權釋出的 AI 素養教材。[[atenas-oer-digital-public-goods-2026|Atenas、Farrow、Caldwell、Costello 與 Havemann（2026）]]主張，[[governance|治理]]的單位應從資源移到承載資源的基礎設施，因為一堆個別檔案、沒有被維護的平台，構成的是一項破碎化問題，而不是一處共享資源。

## 生成成本坍縮與數位公共財的轉向

課程製作正是變化已經可測量之處：[[mooc-to-maic|MAIC]] 回報，[[online-teaching-and-learning|MOOC]] 的製作從每門課約 \$25,000 與 60 小時，在 [[llm|LLM]] 驅動的[[agentic-ai|多代理]]生成下坍縮到 \$2 以下與 30 分鐘。如果製作成本趨近於零，「OER 省錢」的論證就失去力道，剩下的只有授權自由、可驗證性與品質保證。

 [[tlili-double-edged-sword-oer-generative-ai-2026|Tlili、Farrow、Bozkurt、Amiel、Wiley 與 Downes（2026）]]以五個框架問題組織這場轉向，並得出一個令人不安的法律解讀。由於美國著作權局認為單憑提示不足以構成著作行為，一份純 AI 生成的資源可能落入公共領域，並在嚴格解讀下符合「預設即開放」。他們對相反失誤的用詞是開放洗白（openwashing）：成品被呈現為開放，其訓練資料、產製流程或授權卻不是。作者身分問題在成為授權問題之前，先是法律問題，而[[legal-issues-and-risks|法律與著作權這一面]]貫穿的不只是所有權，也包括不當行為。

這批文獻的[[educational-policy-ai|政策]]回應是重新分類。Atenas 與其同僚主張把 OER 當成數位公共財，這把補救手段從「生產更多內容」移到「建立受公共治理的非商業基礎設施」。他們以 ROAM-X 原則與 FAIR 資料標準衡量這套基礎設施，並描述一個已經容納超過二十億件開放授權作品與 303 項網際網路普世性指標的地景。對於一個花了二十年做內容生產的運動而言，這是一次站得住腳的轉向。

開放的機構論證也建立在自主性上。[[panda-editorial-digital-transformation-open-education-2026|Panda（2026）]]在一篇社論中主張，開放與彈性學習中的數位轉型是教學的轉型，而不是技術的採用；一項技術唯有在地方脈絡中與合宜的教學法對齊時，才贏得可信度。[[rodes-paragarino-oer-generative-ai-framework-2026|Rodés-Paragarino 與 Atenas（2026）]]把它變成一條七支柱框架，用於 OER 與生成式 AI 的負責任整合，建構自文件分析、專家驗證，以及 2025 年 12 月在畢爾包舉行、81 位參與者的參與式工作坊。

## 開放教學法與實務的轉向

開放教學法把學生從消費者變成貢獻者：一份作業會產出某種被發表、被授權、可重複使用的東西。[[clinton-lisell-open-pedagogy-ai-tools-2026|Clinton-Lisell（2026）]]提供了這個想法在該領域最乾淨的檢驗。一門[[early-childhood-elementary-ai-education|兒童發展]]導論課程的兩個班級修訂同一本教科書，其中一班使用生成式 AI 工具。在 113 份作業中，兩班學生都回報[[information-and-media-literacy|資訊素養]]技能成長，而成長幅度在統計上無法區分：時間效果為 F(1, 84) = 47.30, p < 0.001, partial η2 = 0.36，時間與班級的交互作用則為 F(1, 84) = 0.04, p = 0.85。AI 班完成較多作業，分數略低，180 分中得 174.73，對上 173.86。

實務有自己的成熟度文獻。[[duan-open-educational-practices-evolution-2026|Duan（2026）]]依 [[meta-analysis-systematic-review|PRISMA]] 2020 篩選 540 筆紀錄，得出十四種開放教育實務模式，以三個構面加以比較，並結論生成式 AI 位於既有模式之下，而不是取代它們——這項論證被放在 [[tpack|TPACK]] 的對照位置上。[[ahmadfard-interactive-oer-review-2026|Ahmadfard（2026）]]在一份可追溯至 1970 年的結構化回顧中，對互動性得出類似結論：互動功能更像是一項設計論證，而不是已被證實的效果，而它報告的最強效果量借自更早的[[physics-education|物理教育]]研究，而不是在 OER 中測得。

另外兩項研究顯示，實務層多快就會變成治理層。[[patino-ai-international-cooperation-open-education-2026|Patiño、Martínez-Pérez、Ramírez-Montoya 與 Miranda（2026）]]記錄了一場 UNESCO 與 ICDE 的駐地計畫：110 位參與者來自 13 個國家、分成 10 組；但他們的問卷基礎是來自 54 所機構的 72 份回覆，且未報告回覆率，對於一份以聯合國 2030 議程為目標的路線圖而言，這是薄弱的支撐。[[guo-teachers-ai-literacy-open-education-practices-2026|Guo、Lu 與 Gao（2026）]]則調查 30 個中國省份的 512 位教師，探問 AI 素養是否轉化為開放教學實務，發現一條經由創新行為中介的間接路徑：在低機構支持時為 0.218，在高支持時降到不顯著的 0.042。

授權問題正是開放實務與[[generative-ai|生成式 AI]]在該領域正面碰撞之處。[[jordan-faculty-ai-oer-creation-2025|Jordan 等人（2025）]]付費給七位教師，讓他們在為期八週的同儕群組中用 ChatGPT 建構開放教材，結果發現該計畫自身的產出無法承載 Creative Commons 授權：模型生成的文字進入公共領域，缺少授權得以附著的作者身分。他們主張把受授權的層與模型生成的層分開。第二種取徑把模型留在課程之內：[[powell-chatbot-enhanced-oer-composition-2026|Powell 等人（2026）]]以一本開放教科書及其課程文件訓練寫作助理，使助理延伸資源而非取代它；[[beznosko-local-ai-rag-physics-oer-2026|Beznosko 等人（2026）]]則在本地硬體上展示了同樣的做法，從教師教材生成測驗，沒有任何內容送往廠商。

## 公平、永續性與全球南方

開放內容的[[equity-in-ai-education|公平]]論證是最古老的那一個：沒有標價的資源，不會被價格排除在外。它也是最容易被主張、最少被檢驗的那一個。AI 時代的版本較為謹慎。Atenas 與其同僚把 OER 框定為邊緣化社群的槓桿，也是有意義地參與資料蒐集的槓桿，同時警告過度依賴生成資源，有貶低人類[[creativity|創造力]]與判斷的風險。Tlili 與其同僚則點出生成侵蝕這根槓桿的機制：翻譯錯誤、訓練資料偏誤，以及一個[[hallucination-risk|幻覺]]迴路——生成的內容被回收進下一個模型的訓練資料。

永續性以兩種方式進場：作為資金，以及作為能源。數位公共財的論證本質上就是永續性論證：一堆由補助資助、破碎化的共享資源，活不過它的補助；受公共治理的基礎設施則可能。環境面的論證出現在更廣的開放性文獻與[[sustainability|永續性]]之中，其中模型推論成本的報告被當成開放實務的一項義務，而不是事後補充。

[[global-south|全球南方]]的面向，是證據最稀薄之處。這批研究中的非西方案例真實但稀少：一場拉丁美洲的合作駐地計畫、中國的開放大學教師，以及把基礎設施框定為參與的前提。開放會自動重新分配能力的說法，並不被這些研究支持，其中數篇也直言如此。

## 寫作與推薦系統遇上這套論證之處

這批研究中有兩篇談的是生產系統，而不是政策。[[peng-personalized-recommendation-oer-2026|Peng（2026）]]開發了一套用於 OER 的混合深度推薦器，在 2,400 筆互動紀錄上報告 93.6% 準確率、92.5% 精確率、91.0% 召回率與 90.2 的 F1 分數。它自己的比較表顯示 BERT4Rec 基線的 F1 為 90.8，召回率相同，而資料集一節則把使用者數、項目數與稀疏度留成佔位符。建模上的主張是節制的；模式則很熟悉——對一個強基線的領先幅度，比標題數字要小。

第二篇提醒我們，生成系統可以是開放的，而它的內容是封閉的。OATutor 把 MIT 的程式碼庫與 CC BY 的 OpenStax 代數課本配在一起，這意味著程式碼與內容的授權必須在設計上保持相容。這項單一的技術義務，是開放原始碼與開放教育關係最清楚的實務形式：不同的對象、同一套法律機制，以及一項落在任何同時組裝兩者的人身上的相容性限制。

## 實務意涵

講師在用 AI 建立資源時，可以把有授權的層與模型生成的層分開，因為生成的文字可能不帶有授權要附著所需的作者身分。方案主持人可以把一個受過訓練的助理留在課程內，以一本開放教科書及其文件為立基，使這項工具延伸資源而不是取代它。政策制定者可以資助受維護的公共基礎設施，而不是更多內容，把開放資源視為需要治理者的數位公共財，而不是另一份由補助資助的檔案。行政人員在宣稱開放帶來效益時，可以同時報告調適與重複使用，以及完成度與滿意度，因為調適正是授權所增添、而證據很少檢驗的部分。研究者可以檢驗第二所機構是否能修訂、翻譯或在地化一項資源，因為關於開放會重新分配能力的宣稱，被主張的次數多於被展示的次數。教學設計者可以在作業開始之前，同意誰擁有一位學生已發表作品的權利、誰同意其釋出，並把兩者都記錄下來。

## 常見誤解

**「開放教育與開放原始碼是同一種開放性。」** 它們共享授權機制與生產模式，卻不能互換。開放原始碼是關於一套可建構、可檢視之系統的主張；開放教育是關於一項可用、可調適之教學資源的主張。一所學校可以完全使用開放原始碼軟體，卻搭配一本封閉的教科書，而許多學校正是如此。

**「開放意味著對學生免費，而這就是全部的好處。」** 成本是可測量的那一半。另一半是許可：一項可以被修訂的資源，是另一個機構能修正、翻譯與在地化的資源。這批研究報告完成率與滿意度的頻率，遠高於報告調適的頻率，這正是調適主張至今大致未被檢驗的原因。

**「AI 讓內容便宜到 OER 已經過時。」** 相反的解讀不僅可行，而且有更好的支持。如果生成幾乎免費，稀有的財貨就變成授權、署名軌跡、審閱流程與被維護的平台。這就是這批文獻為何匯聚於治理與基礎設施，而不是生產。

**「在開放作業裡加上 AI 工具會改善學習。」** 這裡唯一的一項準實驗檢驗，在兩組都發現自陳的技能成長，且兩組之間沒有可偵測的差異，同時 AI 班的完成率較高、分數略低。AI 改變了學生產出什麼，卻沒有改變他們自陳學到了什麼。
