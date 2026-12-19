---
title: 情境學習
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/situated-learning"
source_updated: "2026-12-15T20:30:00-05:00"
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
foundations: [ai-education, learning-design]
pedagogy: [constructivist, experiential-learning, learning-theories, situated-learning, sociocultural-learning]
confidence: high
connected_concepts: [learner-identity, learning-theories, constructivist, experiential-learning, embodied-learning, distributed-cognition, collaborative-learning, adaptive-learning, personalized-learning, teacher-role, learning-design, ai-education, virtual-and-augmented-reality]
connected_articles: [ai-cosmos-agentic-infrastructure-situated-learning-2026, vargas-situated-learning-ai-review-2024, genai-educational-outcomes-meta-analysis, li-ai-science-situated-learning-teachers-2025, raffaghelli-situated-ai-ethics-2026, vargas-ai-catalyst-situated-learning-2026, yasar-llms-iterative-pedagogical-design-2026, yan-domain-grounded-heritage-chatbot-2026, sun-responsibility-orientations-professional-judgment-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **情境學習** —— 源自 Lave 與 Wenger（1991）在 1990 年代初的研究，主張學習並不是孤立、去脈絡化的行為，而是透過參與真實的活動、情境與文化而發生。知識由[[learners|學習者]]與同儕在[[collaborative-learning|實踐社群]]中共同建構，新手則透過合法的周邊參與（legitimate peripheral participation）學習——在從社群邊緣走向中心的過程中，吸收資深成員的文化、語言與實務。其重點在於在真實世界情境中做中學，[[assessment|評量]]也從任務本身浮現，而不是與任務分離。

## 值得思考的問題

- 想一件你真正擅長的事——一項技能、一門手藝、一種工藝。你主要是從抽象的講授中學會它，還是從參與一個真正在做這件事的社群中學會它？這對「知識究竟存在於何處」說明了什麼？
- Lave 與 Wenger 描述新手是透過「合法的周邊參與」學習——從實踐社群的邊緣起步，逐步往內移動。你在哪裡看過（或自己當過）這樣的生手？是什麼讓他們得以從邊緣走向中心？
- 如果知識是「情境化」於真實脈絡之中，這對刻意把學習與真實世界情境分離的傳統教室意味著什麼？對那些設計來傳遞去脈絡化內容的 AI 工具又意味著什麼？
- 一套適性系統或模擬，如何才能讓學習扎根於真實實務，而不是把它抽離脈絡？
- [[research-methods-aied|研究]]指出哪些障礙會阻撓把 AI 驅動的學習安置在真實情境中？其中哪些是你在自己的機構裡看過的？

## 引言

情境學習是[[learning-theories|學習理論]]中屬於活動與情境取向的理論之一。它承接 Vygotsky 式的社會建構主題，但更強烈強調「做」與「學」的緊密整合，以及實踐社群的重要性。作為一種教育立場，它把學習者的[[sociocultural-learning|社會文化]]脈絡置於前景——視之為習得技能、涵化與自身現實相關之知識的關鍵要素——以此對抗傳統、標準化的學校教育。

在[[ai-education|教育中的 AI]] 文獻裡，情境學習之所以重要，是因為它為 AI 提供了一種設計視角：[[adaptive-learning|適性系統]]、置於真實情境中的[[intelligent-tutoring|智慧型家教]]，以及[[virtual-and-augmented-reality|沉浸式]][[simulation|模擬]]，都能讓 AI 驅動的教育扎根於真實世界脈絡；而情境學習反過來也為 AI 提供了扎根於真實實務與複雜性的意義錨點。兩者普遍被視為互補，而人類引導對於[[ethics|倫理]]基礎仍不可或缺。
- **把素材本身情境化，就是一種情境學習的做法。** DagFlow-AI 會圍繞學生自己陳述的興趣，生成一套統計資料集——其中一個案例研究採用某位學生對氣候變遷與健康的關切——同時固定學習目標與技能水準（[[arthur-dagflow-agentic-synthetic-data-statistics-2026|Arthur et al., 2026]]）。把*資料*與學習者配對，而不是把解釋與學習者配對，等於把實務的脈絡當成真正需要被情境化的東西。作者也承認其限制：合成資料無法教導資料蒐集、測量或研究設計，因此這個脈絡對學習者而言是真實的，對世界而言則不然。

## 情境學習作為 AI 的設計視角

研究並不只把情境學習當成抽象理論，而是當成 AI 在教育中的具體設計與評估框架：

- **機會與障礙。** 一項涵蓋 60 篇文章（橫跨三十年）的 PRISMA [[meta-analysis-systematic-review|系統性回顧]]發現，AI 可以強化情境學習——透過貼合學生演變需求的適性系統、置於真實情境中的智慧型家教、行政任務的自動化，以及資料驅動的教師支持。主要障礙在於傳統學校的單向被動學習、過度強調預先設定的成果，以及教師有限的脈絡知識。人類引導對於倫理基礎仍不可或缺。（[[vargas-situated-learning-ai-review-2024|Vargas et al., 2024]]）
- **AI 作為連結教育與現實的觸媒。** AI 可以扮演情境學習的*觸媒*，把教育與現實及真實脈絡連結起來，使學習得以扎根於真實世界情境。（[[vargas-ai-catalyst-situated-learning-2026|Vargas et al., 2026]]）
- **真實探究中的中介性人造物。** 在[[science-education|科學學習]]中，AI 工具（[[virtual-labs|虛擬實驗室]]、模擬、智慧型家教）扮演「中介性人造物」（mediational artifacts）的角色，透過促成數位實踐社群，以及學校、真實世界與跨學科脈絡之間的跨界，延伸了情境學習——把學生從「知識的學習者」轉變為「科學實作者」。（[[li-ai-science-situated-learning-teachers-2025|Li, 2025]]）
- **[[design-based-research|設計本位]]學習中的情境化評量。** [[yasar-llms-iterative-pedagogical-design-2026|Yaşar 等人（2026）]]將其研究扎根於情境學習理論與迭代設計[[pedagogy|教學法]]，以教師、同儕評閱者與補助審查者三種角色，評閱 80 份學生設計海報。具角色意識的[[prompt-engineering|提示]]產生質性上截然不同的評價[[feedback|回饋]]——教師鼓勵且偏重過程，同儕支持且對話式，補助審查者正式且偏重成果——這些差異是知識論上的，而不只是風格上的，凸顯了設計實務的不同面向。這顯示，[[llm|LLM]] 在以語意精確的[[rubrics|評分規準]]加以鷹架時，可以模擬情境化、具角色特異性的評量；也顯示設計本位學習中的評量如何從真實任務及其角色中浮現，而不是與之分離。
- **情境化的 AI 倫理。** 關於 AI 的倫理推理本身，最好也視為*情境化的*——扎根於文化歷史與生態脈絡，而非抽象原則。（[[raffaghelli-situated-ai-ethics-2026|Raffaghelli et al., 2026]]）
- **專業判斷表現得像一種情境化行動，而不是一種穩定特質。** Sun（2026）讓 487 位 K-12 教師就四個 GenAI 教學情境判斷其專業適切性，再判斷行動意圖，產生 1,948 組配對觀察。在該樣本中，453 位教師（93.0%）至少改變過一次判斷，教師之間的變異為 0.693，教師內部的變異為 0.628（[[sun-responsibility-orientations-professional-judgment-2026|Sun（2026）]]）。一般性的問責取向未能預測個案層次的判斷（b = −0.033），而專業誠信則能預測（b = 0.289），這支持透過案例而非透過傾向來教判斷。

情境學習與[[embodied-learning|具身學習]]（兩者都強調認知扎根於脈絡與行動）、[[distributed-cognition|分散式認知]]（學習分散於人、工具與脈絡之間）、[[experiential-learning|經驗學習]]以及[[constructivist|建構主義]]理論密切相關。在教育中的 AI 裡，它為對去脈絡化、去身體化學習的批判提供了基礎：讓學習者持續扎根於真實實務的 AI 設計，才能保住持久學習所需的情境性。

- **以情境與可重用資產作為基礎設施。** [[ai-cosmos-agentic-infrastructure-situated-learning-2026|AI Cosmos（2026）]]把情境學習操作化為一種情境（scenario）——包含目標、角色特化的代理、可查詢的知識，以及具狀態的工作台——再加上一套資產記憶，連同來源脈絡一併保存過程紀錄與經驗軌跡，讓後續情境得以取用先前的實務。兩項預先註冊的三臂隨機試驗發現，在法律推理上相較於一般助理有 7.0 分的學習增益優勢（d = 0.56），在競賽程式設計中達到精熟標準的比例也更高（68% 對 45%）；而提示同一個模型扮演教師，則未產生可偵測的效益。這是對「情境與工作空間比對話式解說承載更多學習」這一主張的罕見檢驗。

- **把地方知識作為對話式導覽的情境層。** 一個以虎尾糖廠工業遺產策展資料庫（地標特徵、歷史摘要與訪談素材）為基礎的 GPT-4o [[conversational-ai|聊天機器人]]，在 186 位[[higher-ed|大學生]]的評分中高於 ChatGPT 行動應用程式。它在文化扎根與可信度（ΔM = 0.65, dz = 0.78）、地方詮釋（ΔM = 0.56, dz = 0.77）與感知到的遺產學習（ΔM = 0.51, dz = 0.66）上勝過通用系統，[[usability-research|可用性]]則無顯著差異（[[yan-domain-grounded-heritage-chatbot-2026|Yan, 2026]]）。這個情境層所換得的，是在一個意義存於工廠、窄軌鐵道與鎮上住宅街區之間關係的地方，那種詮釋上的連結感。不過，該研究測量的是感知而非學習，且比較的是兩個已部署的應用程式，並未把扎根效果本身單獨分離出來。

## 對實務的意涵

- 講師可以透過詢問實際從事該工作的人是否會接受結果，來檢驗一項任務的真實性，而不是看情境或其框架看起來有多繁複。
- 評量設計者可以圍繞該社群中的實務者會接受什麼來寫成功判準，那不同於課堂的評分規準。
- 課程設計者可以安排課堂任務的順序，使學習者的貢獻真的被成績之外的人使用，這正是參與與模擬周邊之間的差別。
- 教師發展者可以建構以案例為本的場次，讓教師判斷具體的兩難，並看見他們的判斷如何移動，而不是篩選一般的問責取向。
- 教學設計者可以設計需要學習者走完選擇、建構與測試模型整個循環的活動，而不是停在其中一個階段。
- 研究者可以把情境及其工作空間視為介入，因為一項對照試驗發現，情境化環境承載的學習多於提示同一個模型扮演教師。

## 常見誤解

- **「情境學習就是在抽象課程上加一個逼真的情境。」** 這個理論的主張比情境包裝更強：學習是由參與實踐社群所構成的，而所學到的就是那種參與所提供的東西。附上職場框架的範例演練，教的仍然是那個範例，而不是實務。
- **「真實性是任務本身的屬性。」** 真實性是活動與真實社群之合法工作之間的關係。一項任務可以很繁複，卻仍然是學校形狀的——由教師評分、為了成績、在它聲稱代表的世界上毫無後果。
- **「評量從任務中浮現，就等於沒有評量。」** 它的意思是判準屬於社群，而不屬於教室：這件工作對真正在做這份工作的人而言是否可以接受。那是與評分規準不同、而且通常更嚴格的標準。
- **「學徒制需要實體場域。」** 其機制是合法的周邊參與——帶著真實責任，從實務的邊緣走向中心。線上與模擬環境可以支持它，也可以模擬出周邊卻從不真正賦予參與；差別在於學習者的貢獻是否真的被採用。
