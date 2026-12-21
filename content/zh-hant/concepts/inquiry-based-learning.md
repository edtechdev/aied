---
title: 探究式學習
created: "2026-12-09T04:04:59-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/inquiry-based-learning"
source_updated: "2026-12-16T03:20:22-05:00"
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
foundations: [critical-thinking]
pedagogy: [active-learning, inquiry-based-learning, metacognition, problem-based-learning, scaffolding, self-regulated-learning]
technology: [generative-ai]
discipline: [stem education]
confidence: high
connected_concepts: [problem-based-learning, project-based-learning, active-learning, critical-thinking, metacognition, self-regulated-learning, scaffolding, cognitive-offloading, generative-ai, llm, stem-education, collaborative-learning, higher-ed, k-12, productive-failure]
connected_articles: [jiang-chatgpt-inquiry-steam-review-2026, dai-chatbots-problem-posing-primary-2026, luo-ibl-patterns-llm-bloom-2026, mujib-ai-ibl-creative-math-2026, zhao-genai-higher-order-thinking-meta-2026, niri-steam-ai-literacy-review-2026, kim-ai-productive-failure-adult-2026, puech-pedagogical-steering-llm-productive-failure-2025, lukesova-clue-before-correction-2026, ai-supported-inquiry-photosynthesis-respiration-2026, ai-information-extraction-undergraduate-thesis-2026, ai-assisted-inquiry-ssi-climate, geoscience-field-learning-genai-2026, facilitator-vs-ai-mediated-pbl-pharmacology-2026, yahya-generative-ai-inquiry-based-learning-review-2026, chang-harnessing-generative-facilitate-epistemic-understanding-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **探究式學習（IBL）** —— 一種以學習者為中心的[[pedagogy|教學法]]：學生透過提出問題、獨立探索，並在探究、反思與修訂的循環中建構知識來發展理解，而教師的角色是[[scaffolding|鷹架]]，而不是講授。在 AI 時代，IBL 以問題驅動、以探索為核心的結構成為焦點：[[generative-ai|生成式 AI]] 與[[llm|LLM]]工具可以扮演互動式的「共同探究者」，支持提問與調查——但前提是設計上要保留、而不是繞過探究的認知工作。

## 值得思考的問題

- 探究式學習以學生驅動的問題與探究歷程本身為核心。由你自己的問題所驅動的學習，和由別人的問題所驅動的學習，差別在哪裡？
- 關鍵在於 AI 究竟是支持你調查的「共同探究者」，還是繞過認知工作的替代品。當你用 AI 探索一個問題時，是誰在做探究？
- 關於 AI 支持探究的證據並不一致：一項研究發現它改善了創造性表現與態度，卻沒有改善批判性[[problem-solving|問題解決]]；另一項研究發現它深化了概念理解，卻沒有提升[[ai-literacy|AI 素養]]。這對「AI 單獨能與不能發展什麼」說明了什麼？
- 若把 AI 產出視為權威，會有過度依賴與結論流於表面的風險，你會如何教學生把評價 AI 生成的答案納入探究循環？
- 探究與有生產力的失敗相連：[[learners|學習者]]在教學之前先探索，因此掙扎本身就在為學習做準備。一個會保留答案、引出多次嘗試的 AI，如何支持而非移除那份掙扎？
- 當 AI 降低了提問的摩擦，促進者的角色是什麼？如果學生能立刻得到答案，教師現在需要鷹架什麼，而那是他們過去不必做的？

## 引言

探究式學習以學生驅動的問題與探究歷程本身為核心，通常會經歷幾個階段（定向 → 概念化 → 調查 → 討論 → 結論）。它是[[problem-based-learning|問題導向學習]]與[[project-based-learning|專案式學習]]常被歸入的較大類別：IBL 強調*提問與發現的歷程*，PBL 強調結構不良的*問題*，而專案式學習強調有形的*成品*。

## 探究式學習在研究中的樣貌

**AI 作為共同探究者。** 一項針對 STEAM 中 ChatGPT 用於探究式學習的[[meta-analysis-systematic-review|系統性回顧]]（[[jiang-chatgpt-inquiry-steam-review-2026|Jiang 等人（2026）]]，24 項研究）發現，ChatGPT 主要用於概念化、調查與討論階段——作為學習工具、家教、學習夥伴、領域專家與[[teacher-role|教學]]助理。這樣的使用改善了表現、[[critical-thinking|批判性思考]]、[[student-engagement|投入]]與[[motivation|動機]]，但當產出被視為權威時，也帶來過度依賴、[[hallucination-risk|幻覺]]與結論流於表面的風險。

**以問題提出作為起點。** 一項以 97 位國小三年級學生進行的準實驗（[[dai-chatbots-problem-posing-primary-2026|Dai 等人，2026]]）顯示，生成式 AI [[conversational-ai|聊天機器人]]在科學問題提出上顯著優於搜尋引擎，提升了問題品質、產生更整合的知識論[[network-analysis|網路]]，同時降低[[cognitive-load-theory|認知負荷]]。

**LLM 驅動 IBL 的認知層次模式。** 一項分析 117 份訪談逐字稿與互動紀錄的探索性研究（[[luo-ibl-patterns-llm-bloom-2026|Luo 等人]]）辨識出橫跨 Bloom 認知層次的 14 種互動模式，顯示學生的先備知識如何形塑 LLM 的使用，並凸顯針對高階思考階段提供鷹架、以緩解過度依賴的必要。

**成果證據並不一致。** 一項在[[math-education|數學]]中進行的 AI 支持 IBL 實驗（[[mujib-ai-ibl-creative-math-2026|Mujib 等人]]）改善了創造性數學表現與態度，卻沒有改善批判性問題解決能力——這顯示 AI-IBL 主要支持[[creativity|創造力]]與[[affective-computing|情感]]發展。一項涵蓋 29 項實驗的後設分析（[[zhao-genai-higher-order-thinking-meta-2026|Zhao 等人]]）發現，生成式 AI 對高階思考有中度正向效果，以問題解決最強，且 8–16 週的介入與[[self-regulated-learning|自我調節學習]]程度較高的學習者受益最多。一項在土耳其以 48 位職前科學教師進行的準實驗（[[ai-supported-inquiry-photosynthesis-respiration-2026|Aydın]]），採用為期 8 週、整合問題導向與設計本位學習的 AI 支持引導式探究方案，發現對光合作用與細胞呼吸的概念理解有顯著的組別×時間交互增益，但對 AI 素養或自評[[computational-thinking|運算思維]]*沒有*顯著效果——這證明 AI-IBL 能深化領域理解，而 AI／CT 能力的發展則需要更明確、更有針對性的設計。

[[ai-assisted-inquiry-ssi-climate|Gousopoulos（2026）]]在一項三組氣候研究中，把 AI 的貢獻與探究本身分離開來：AI 輔助探究組在決策上的增益高於僅做探究的同儕（d = 0.69），其中監測與調適性管理的增益最大（d = 1.37），而基本資料蒐集在所有條件下都同等改善。

**[[equity-in-ai-education|公平]]與脈絡。** 一個概念架構把生成式 AI 共同設計與[[open-education|開放教育實務]]銜接起來，以支持資源匱乏情境中的探究導向 STEM 教學，並運用 AI 生成、[[multilingual-learning|多語言]]、切合脈絡的[[simulation|模擬]]。

**AI 鷹架的證據比較。** [[ai-information-extraction-undergraduate-thesis-2026|An 與同事（2026）]]顯示，一套 AI 驅動的資訊擷取系統如何把[[undergraduate-education|大學部]]文獻回顧從摘要轉向**證據組織與比較**——學生從孤立閱讀，轉向跨研究比較與以證據為基礎的論證，以支持研究本位學習與論文完成。這具體展示了[[generative-ai|AI]] 如何在[[stem-education|STEM]] 大學部研究中鷹架探究歷程。

## 探究式學習為何對 AI 整合重要

IBL 以問題驅動、以歷程為焦點的結構，是有生產力地使用 AI 的自然歸宿：學生是*與* AI 作為夥伴一起學習，而不是*從* AI 這個替代品身上學習。證據匯聚於一個核心張力：AI 能降低資訊檢索與問題形成的摩擦（減少[[cognitive-load-theory|認知負荷]]，並促成更深的[[reflection|反思]]），但若沒有設計上的鷹架，就有過度依賴與繞過高階認知的風險。促進者的角色、鷹架的設計，以及評價技能的明確教導，是決定 AI 深化或取代探究的槓桿。

有一項研究是以 AI 取代促進者，而不是在促進者身旁加一個工具。在一門為期四週的藥理學課程中，136 位醫學系二年級學生被分為促進者帶領與 AI 帶領的問題導向學習兩組。兩組在前後測選擇題上都顯著進步，組間差異不顯著（p = 0.474），但促進者帶領組在批判性思考（14.75 對 13.09，p < 0.001）與[[group-work|小組評量]][[rubrics|評分規準]]（26.51 對 24.74，p = 0.035）上得分較高（[[facilitator-vs-ai-mediated-pbl-pharmacology-2026|Shetty 與 Rao，2026]]）。探究成果依性質而分歧：內容知識經得起這樣的替換，推理歷程則否——這正是「促進者就是槓桿」的意思。

### 有生產力的失敗與探究

[[productive-failure|有生產力的失敗（PF）]]是探究式學習最有結構的近親：學習者在直接教學*之前*先探索問題並生成解法，然後再鞏固。兩者共享同一個前提：學習者自行生成的嘗試（即使失敗）會[[prior-knowledge|活化先備知識]]，並讓學習者準備好從教學中學習。AI 時代的 PF [[research-methods-aied|研究]]進一步闡明 AI 應如何鷹架探究而不短路它：[[kim-ai-productive-failure-adult-2026|Kim 等人（2026）]]推導出在問題探索與解法生成中保留掙扎的 AI 設計原則；[[puech-pedagogical-steering-llm-productive-failure-2025|Puech 等人（2025）]]顯示[[intelligent-tutoring|LLM 家教]]可被引導去保留答案、引出多次嘗試；[[lukesova-clue-before-correction-2026|先給線索再更正]]的任務則體現了以線索為基礎（而非直接給答案）的鷹架，讓學習者繼續自己做推理。這些把探究與 PF 連結到一項更廣的要求：AI 不得移除[[desirable-difficulties|有生產力的掙扎]]，因為持久的學習正是透過它形成的。

那篇論文提出了一個[[productive-failure|有生產力的失敗]]序列未交代的區分：扣住地圖，與扣住教學，是兩回事。Bauschard 在初學者這一點上接受 Kirschner、Sweller 與 Clark 的主張——一個即將評判機器化學答案的學生，必須先被教會[[chemistry-education|化學]]——因此既有的知識並不是探究所延後的部分。成人所扣住的是承襲假設的框架，包括任何關於這份工作將值多少的預測，而嘗試回答問題所需的知識則是直接教導的。扣住地圖因此成為「該移除哪個框架」的決定，而不是「少教一點」的決定（[[bauschard-education-agi-world-pedagogy-standing-2026|Bauschard，2026]]）。

在戶外田野情境中，同一項要求變成空間性的：生成式 AI 可能在學習者接觸證據之前就先結構化他們會注意到什麼，因此「田野優先」的順序——在觀察與初步詮釋被記錄下來之前，先扣住生成的解釋——才能保護探究（[[geoscience-field-learning-genai-2026|Choi，2026]]）。

**一份涵蓋 66 項研究的圖譜顯示，生成式 AI 最常與調查階段並列，最不常出現在定向階段。** [[yahya-generative-ai-inquiry-based-learning-review-2026|Yahya 等人（2026）]]把生成式 AI 的使用編碼到五個探究階段上，發現支持最常出現在調查（45 項研究，68.2%），其次是結論（29，43.9%）、討論（28，42.4%）與概念化（27，40.9%），定向最後（20，30.3%）。有十一項研究涵蓋全部五個階段，19 項涵蓋一個階段，九項未指名任何階段。只有 8 項研究（12.1%）測量探究技能，其中 4 項設有對照條件，因此這是一張工具被放在哪裡的圖譜，而不是探究獲得了什麼。

## 實務意涵

- 教師可以要求學生在打開聊天機器人之前，先把自己的問題與暫定的方法寫下來，這樣工具就無法提供起點。
- 教師可以等到學生記下觀察與初步詮釋之後，再給出生成的解釋，因為預先結構化的覺察會移除探究原本應該遇見的證據。
- 教師可以為工作階段中涉及推理的部分保留一位人類促進者，因為用 AI 促進者取代這個角色雖保住了內容增益，卻降低了批判性思考與小組作業的分數。
- 課程設計者可以為一個單元指明一項探究技能的成果，因為多數被對映的研究只報告工具放在哪裡，很少測量探究獲得了什麼。
- 教學設計者可以把家教引導向「先給線索、再更正」的提示，拒絕直接給答案而要求再試一次，讓推理留在學生身上。
- 師資培育者可以先教會學生判斷機器答案所需的領域知識，再期待探究能以最少的教學運行。

## 常見誤解

**「AI 天生適合探究式學習，因為兩者都是探索性的。」** 這種契合完全取決於設計：[[generative-ai|生成式 AI]] 與[[llm|LLM]]工具可以扮演互動式的共同探究者，支持提問與調查，**但唯有在設計上保留學生對問題的所有權時才成立**。若用法相反，一個探索中的學生是在追隨一個答案，而不是在進行探究，而兩者從外表看起來很相似。

**「任何加進探究單元的 AI 都會讓它更好。」** AI 的貢獻必須與探究本身分離開來。[[ai-assisted-inquiry-ssi-climate|Gousopoulos（2026）]]在一項氣候研究裡以三組設計做到這一點：AI 輔助探究組在**決策（d = 0.69）**上的增益高於僅做探究的同儕，證據落在一個具體成果上，而不是落在這個取徑的普遍優越性上。

**「探究按定義就是沒有結構的。」** 教師提供鷹架，而結構在於問題設計與反思循環，而不在於內容的傳遞。移除鷹架不會讓探究更真實；它只會讓探究失去鷹架。

**「只要學生有興趣，學生主導的問題自然就會問得好。」** 生成一個可處理的問題，正是活動要發展的技能——這就是為什麼一套直接提供好問題的系統，等於已經代為施展了這個活動本來要教的探究技能。
