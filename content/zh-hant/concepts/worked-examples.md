---
title: 解題範例
created: "2026-12-09T03:18:34-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/worked-examples"
source_updated: "2026-12-17T11:19:28-05:00"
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
foundations: [learning-design]
pedagogy: [scaffolding, desirable-difficulties]
technology: [generative-ai, intelligent-tutoring]
audience: [instructors, instructional designers, learners]
level: [higher ed, secondary]
confidence: high
connected_concepts: [scaffolding, desirable-difficulties, prior-knowledge, cognitive-psychology, problem-solving, productive-failure, intelligent-tutoring, feedback, learning-design, transfer-of-learning]
connected_faqs: [when-should-an-ai-tutor-help]
connected_articles: [hahn-ai-worked-examples-physics-undergraduate-2026, rachatasumrit-example-problem-ratio-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, adaptive-scaffolding-cognitive-engagement-its, llm-adaptive-programming-error-explanations-2026, naim-bypass-offload-scaffold-llm-learning-2026, ai-particle-physics-education-redesign-2026, helpcoach-ai-help-seeking-scaffolding-2026, zhang-perceptual-scaffolding-desirable-difficulties-math-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **解題範例** —— [[learners|學習者]]在自行嘗試類似題目之前先研讀的、完整或部分完成的解題過程。其教學主張是：新手的工作記憶耗費在把題目陳述轉譯為解題路徑上，而範例展示了那條路徑，使心力用於理解它，而不是搜尋它。這個主張主要成立於尚未具備相關[[prior-knowledge|先備知識]]的學習者，也主要成立於技能而非事實，這就是為什麼解題範例更適合當作排定時程的鷹架，而不是教學中理所當然的常設配備。

## 值得思考的問題

- 當你在黑板上示範一個解法時，學生在你示範的過程中應該在做什麼？如果你說不出那個活動是什麼，他們在學什麼？
- 解題範例對新手有幫助，也可能傷害已經具備先備知識的學生。你要如何在選擇之前知道某位學生屬於哪一組？
- 解題範例移除了使[[problem-solving|問題解決]]費力的那一段搜尋。這種移除何時有幫助，何時又把學習一併拿走？
- 學生往往偏好靜態範例勝過互動版本。這個偏好告訴你他們用它來做什麼？
- 如果一個[[intelligent-tutoring|AI 教學系統]]能隨需生成範例，有什麼能阻止它成為每一次卡關的預設答案？

## 引言

解題範例位於協助與教學的交界。在古典的說明中，一個解法被拆解為步驟，學習者研讀這些步驟，目標是歸納出連結它們的規則。另一條路是無引導的練習，由學習者自行搜尋方法——對某些任務有生產性，對另一些則令人挫折。

這個區別在 AI 支持的教學中比在教科書中更重要，因為教學系統可以在任何時刻為任何題目產出範例。這種可得性把一個被設計的鷹架變成無所不在的鷹架，而兩者的差別正是學習成果被決定的地方。

## 為什麼有效，以及對誰有效

機制與[[cognitive-psychology|注意力]]有關。當學習者沒有相關的先備知識，題目陳述加上一張空白頁面會把注意力耗在選擇程序上，能留給理解結構的所剩無幾。範例提供結構，因此同樣的注意力可以投入「為什麼每一步接得下去」。

[[yusuf-genai-expertise-reversal-cognitive-load-2026|Yusuf 以 GenAI 支持進行的實驗]]清楚顯示了這條界線。支持降低了外在負荷，而對專業度較低的學習者，它最能提升他們在沒有支持時的表現，詳細的引導對他們也有幫助。對專業度較高的學習者，同樣的高強度引導反而提高外在負荷、降低分數，因為引導已變成必須處理的素材，而不是可以借用的結構。這就是專業反轉效應，也是任何想把範例在一個年級中標準化的人最重要的單一告誡。

[[naim-bypass-offload-scaffold-llm-learning-2026|一項以 LLM 研究繞道、卸載與鷹架三條路徑的研究]]把同樣的調節作用定位在先備知識上：同一份支持對一位學生形成[[scaffolding|鷹架]]，對另一位卻是繞道。[[llm-adaptive-programming-error-explanations-2026|關於程式設計中自適應錯誤解釋的研究]]把設計後果說得明白：把專業反轉當成調整引導份量的理由，而不是事先選定一個強度。

## 決定範例是否有幫助的幾項告誡

**知識的種類決定比例。** [[rachatasumrit-example-problem-ratio-2026|一項操弄範例與練習題混合比例的實驗]]發現最佳解取決於內容：研讀範例支持可遷移的技能學習，而練習測驗支持逐字的事實學習，沒有任何單一的範例對練習題比例能同時適合兩者。定於一套時程的課程，是在為一種知識最佳化，而忽略另一種。

**傳遞形式買到的是[[usability-research|可用性]]，不是學習。** [[hahn-ai-worked-examples-physics-undergraduate-2026|一項比較靜態解題範例、AI 腳本化解題範例與對話式智慧範例的研究]]發現每個條件都有改善，而它們在學習上沒有可靠的差異。在四週後的追蹤中，靜態條件優於腳本條件，而獲得自由選擇的學生壓倒性地使用靜態材料。對話式版本在可用性上得分較高。因此一個 AI 外殼必須在投入度或可得性上證明自己，而不是在學習上。

**範例可能排擠產生理解所需的努力。** 解題範例與[[desirable-difficulties|合意困難]]同屬一個家族，但指向相反方向：它們刻意移除一項困難。[[zhang-perceptual-scaffolding-desirable-difficulties-math-2026|關於數學中知覺鷹架的研究]]在實務中顯示了這個張力：讓題目變得可讀懂的支持，也可能讓它太好想。問題不是要不要搭鷹架，而是鷹架把哪一種處理留給學生。

**自適應排程勝過固定菜單。** [[adaptive-scaffolding-cognitive-engagement-its|一項比較自適應策略的智慧教學研究]]發現兩種自適應策略都勝過非[[adaptive-learning|自適應]]教學，而[[reinforcement-learning|強化學習]]策略在大多數指派中選擇引導式範例，仍勝過固定序列。[[helpcoach-ai-help-seeking-scaffolding-2026|HelpCoach]] 從[[help-seeking|求助]]這一側得到同樣的結論：只在問題含糊時觸發的自適應時機，可避免變成專業反轉問題。OATutor 在一個[[open-source|開源]]教學系統中顯示同樣的原則：以範例引導的練習是被排定的，而不是到處提供。

**解題範例不能取代對學習者自身嘗試的回饋。** 範例文獻談的是初始習得。一旦學生開始產出作品，問題就轉為[[feedback|回饋]]對其嘗試說了些什麼，而一個正確解法的範例回答的是另一個問題。

## 在 AI 支持下使用範例，而不要過度搭鷹架

在 AI 支持的課程中，實務風險在於範例成為對任何困難的第一反應。[[ai-particle-physics-education-redesign-2026|一項粒子物理課程的重新設計]]把範例嵌入先備準備、解題範例、回饋與鞏固的序列，這正是證據所支持的模式：範例放在練習之前，並隨能力成長而撤除。

從上述研究可得出兩條設計規則。第一，把範例綁在正在學習的知識上——技能用範例，事實用練習與提取。第二，讓撤除成為一條看得見的規則，而不是一次判斷，使不再需要範例的學生不會持續收到它。

更難的規則關於時機。尚未嘗試過的學生不知道該在範例中看什麼，而曾經有生產性地掙扎過的學生則準備好看見結構。把範例放在一次嘗試之後——即使是不成功的嘗試——才能保住範例原本要用來啟發的[[desirable-difficulties|生產性失敗]]。

取得一個[[generative-ai|生成式解題器]]，與呈現一個靜態範例是不同的設計問題。[[chiappe-productive-cognitive-latency-2026|Chiappe、Ortega González 與 Dans Álvarez de Sotomayor（2026）]] 提出*生產性認知延遲*：在這段受調節的間隔中，一項具形成性價值的操作仍必須由學習者完成，系統才能代為解決。他們指出的悖論，正是支配範例使用的同一種不對稱：知識較多的學習者更能評估協助，因此未受調節的取用會擴大它原本要縮小的落差。他們的規則是：這段間隔要被設計，而不是留給固定的延遲。

## 對實務的意涵

- **把範例放在練習之前，而不是取代練習。** 研讀一個已解案例，然後在沒有協助下嘗試類似的一題，再進行比較。學習就是在比較中鞏固的。
- **讓範例配合先備知識。** 具備相關背景的學生獲益較少，甚至可能退步；讓他們先嘗試，再把範例當作參考查閱。
- **程序用範例，事實用練習。** 一套貫穿整門課的範例對練習題比例，會對其中一半的內容是錯的。
- **不要期待由 AI 傳遞的範例教得更多。** 它可能更好用、更容易取得；學習證據並未顯示它勝過一個做得很好的靜態範例。
- **把掙扎留在示範之前。** 在任何嘗試之前就提供的範例，移除了使後續說明有意義的那段搜尋。

## 常見誤解

- **「範例越多，支持越多。」** 超過學習者已具備結構的那一點之後，範例增加的是要處理的素材，而不是可借用的結構，專業度較高的學生反而表現更差。
- **「對話式範例一定比印刷範例教得更多。」** 在該比較中，可用性與偏好改變了，學習沒有，而學生在有選擇時選了靜態版本。
- **「解題範例與生產性掙扎是對立的，所以只能選一個。」** 它們是有序的：掙扎使範例可讀懂，範例使下一次掙扎有生產性。
- **「範例是安全的預設，因為它不會害人。」** 對已經具備知識的學習者，它會；它也可能悄悄取代事實所需的[[retrieval-spacing-interleaving|提取練習]]。
