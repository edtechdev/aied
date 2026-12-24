---
title: 學習遷移
created: "2026-12-09T04:13:18-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/transfer-of-learning"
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
foundations: [cognitive-offloading]
pedagogy: [desirable-difficulties, metacognition, scaffolding, transfer-of-learning]
technology: [intelligent-tutoring]
level: [k 12]
confidence: high
connected_concepts: [pedagogical-patterns, metacognition, desirable-difficulties, cognitive-offloading, scaffolding, sociocultural-learning, intelligent-tutoring, k-12, self-regulated-learning, learning-theories, productive-failure, feedback-uptake]
connected_articles: [ai-particle-physics-education-redesign-2026, ai-speaking-practice-communicative-readiness-2026, aifred-desk-robotic-ai-guidance-2026, awosiji-residual-competence-transfer-ai-mediated-learning-2026, chen-communicative-readiness-llm-language-teaching-2026, cognitive-offloading-speedup-illusion, cognitive-washout-ai-skill-decay-2026, educational-llm-alignment, error-based-instruction-challenge-ai-stem-2026, huang-structured-genai-l2-writing-transfer-2026, layer-sensitive-cognitive-offloading-writing-2026, learnity-graphs-lifelong-learning-framework-2026, lu-ai-mediated-feedback-feedbackwriter-rct-2026, puech-pedagogical-steering-llm-productive-failure-2025, rachatasumrit-example-problem-ratio-2026, sheeba-sisly-affective-preparation-l2-writing-2026, shi-genai-experiential-learning-management-education-2026, stanford-evidence-base-ai-k12-2026, vibe-compiler-metacognition-genai-agency-2026, wan-ai-radiology-education-meta-analysis-2026, yan-agentivism-learning-theory-ai-2026, young-people-learning-generative-ai-rapid-review-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **學習遷移** —— 在一種情境中習得的知識或技能（例如使用 AI 工具練習）能持續存在、並應用於另一種情境（例如沒有工具時的獨立表現）的程度。在 [[ai-education|教育中的 AI]] 裡，遷移是核心的未解問題：學生*在使用* AI 工具時展現的表現增益，是否能轉化為*沒有*工具時仍能展現的持久學習。

## 值得思考的問題

- 有個引人注目的模式：學生在 AI 輔助任務上往往立刻出現增益，但一旦移除 AI，這些增益可能消失——甚至反轉。在讀後面的解釋之前，你認為一個在當下顯然有幫助的工具，為什麼最後可能讓學生在沒有它時處境更糟？
- 回想一件你曾在家教、計算機或助理協助下學會、之後必須獨自完成的事。那項技能有延續過來嗎，還是你感覺依賴了那項輔助？遷移得好的經驗與沒遷移的經驗，差別在哪裡？
- 一種常見的直覺是「練習就是練習」——在有協助的情況下做一件事，建立的是和獨自完成一樣的技能。這個直覺可能在哪裡誤導我們，尤其當協助是替你完成推理、而不是引導你走過推理的 AI 時？
- 這裡的區分是「與科技共處的效應」與「科技本身的效應」：使用工具時表現更好，對比沒有工具時變得更有能力。如果你是教師、設計者或學生，哪一個才是你真正的目標，你又怎麼知道自己達成了？
- 證據顯示，你委派出去多少認知工作很重要：卸載文法這類表層任務對遷移的傷害，小於卸載深度推理與結構。想想你上一次在作業中使用 AI。你委派的是哪一個「層」，而這個選擇預測了你會保留什麼？
- 有幾項條件可能支持正向遷移：[[pedagogy|教學法]]的[[guardrails|護欄]]、逐步撤除支持、依學習者準備度調整。如果你在設計（或你就是使用者）一套 AI 學習工具，你會堅持哪些條件，讓使用時的增益變成沒有它時的持久能力？

## 引言

學習遷移是教育[[research-methods-aied|研究]]中的根本關切，而 AI 工具讓它變得急迫。貫穿 AI 教育研究的界定性實證模式是一個**遷移悖論**：使用 AI 的學生通常在 AI 可用的任務上立即出現可測量的增益，但一旦移除 AI、學生必須獨立展現理解時，這些增益往往無法持續——甚至反轉。這個模式牽涉[[cognitive-offloading|過度依賴]]、認知負荷理論與[[metacognition|後設認知]]等作用機制，並直接連結到關於[[intelligent-tutoring|AI 家教]]設計的爭論。

準備度不等於遷移：AI 輔助的口說練習與較低的說話[[anxiety-and-stress|焦慮]]、較高的與人溝通意願相關，但兩項研究都沒有觀察真人說話，於是從 AI 排練到人類溝通能力的路徑，仍是一項未經檢驗的教學提案（[[ai-speaking-practice-communicative-readiness-2026|Wang 與 Li（2026）]]）。

### 遷移悖論

使用 AI 的學生通常在 AI 可用的任務上出現**立即可測量的增益**。然而一旦移除 AI：

- 效應變得**混合或負向**
- 增益往往**無法遷移**到未受評量的情境
- 學生可能**依賴工具**，犧牲獨立推理

證據基礎彙整於[[stanford-evidence-base-ai-k12-2026|史丹佛 K-12 AI 證據基礎]]回顧，在各領域間一致：

| 研究 | 情境 | 立即效應 | 遷移效應 | 機制 |
|---|---|---|---|---|
| Bastani 等人（2025） | [[secondary-education|高中]]數學 | 練習成績較高 | 閉卷期末考**差約 17%** | 通用型聊天機器人代做了工作 |
| Chen 等人（2025） | [[cs-education|程式設計]]作業 | 作業分數較高 | 無協助考試**無進步** | [[llm|LLM]] 家教替學生解題 |
| Lehmann 等人（2025） | 程式設計 | 涵蓋主題較多 | **理解受損**；差距擴大 | 對低先備知識者的通用 AI |
| Stadler 等人（2024） | 學術研究 | 任務完成較快 | 推理品質**低於**搜尋 | 認知[[student-engagement|投入]]降低 |
| Kosmyna 等人（2025） | 論文寫作 | 論文品質較高 | **83% 記不起**自己引用的句子 | 外包作者身分 |

五項研究全都在通用型 AI 作為介入時，呈現**負向或零遷移**的模式。

### 削弱遷移的機制

**後設認知位移。** AI 完成推理，減少了學生監控自身理解與選擇策略的機會。使用 AI 的學生在被追問時，較無法解釋自己的答案。這連結到[[metacognition|後設認知]]關於自我監控的研究，以及[[vibe-compiler-metacognition-genai-agency-2026|結構化課程能提升後設認知能力、而原始 LLM 助理不能]]的證據。

**增生性負荷受抑制。** 通用型 AI 不僅降低外在（干擾性）認知負荷，也降低*增生性*負荷——也就是把持久知識編碼進去的那份有生產力的心智努力。練習變得更輕鬆，感覺更好，留下的痕跡卻更弱。參見[[cognitive-load-theory|認知負荷理論]]，以及[[stanford-evidence-base-ai-k12-2026|家教專用 AI 與通用 AI]]的區分。

**過度依賴／專業反轉。** 直接拿到答案的新手不會建構基模。通用型 AI 提供答案；有效的家教提供結構化引導。當新手拿到專家層級的捷徑，學習就被打斷——這是[[desirable-difficulties|合意困難]]原則的反向運作。

**依賴工具的表現。** 學生可能針對 AI 工具的特定可供性進行最佳化（[[prompt-engineering|提示工程]]、依賴生成的程式碼結構），而不是建立領域的通則化——這是一種[[cognitive-offloading-speedup-illusion|認知卸載]]，感覺有生產力，卻置換了持久學習。

受保護的課堂也可能教出錯誤的習慣：[[shi-genai-experiential-learning-management-education-2026|Shi、Dai 與 Zhang（2026）]]警告，規則事先固定的[[simulation|模擬]]會過濾掉不確定性並強化遵循規則，因此在其中形成的決策習慣，一旦學生在真實情境遇到相互競爭的利益與不完整資訊，就可能成為認知負債。
**層級敏感的卸載與遷移。** [[layer-sensitive-cognitive-offloading-writing-2026|Chen（2026）]]在[[generative-ai|生成式 AI]]輔助寫作中，直接檢驗 Salomon、Perkins 與 Globerson 關於「與科技共處的效應」與「科技本身的效應」的區分：一項八週準實驗發現，開放式 AI 協作最大化了有支持的寫作表現，卻產生*最低*的獨立無 AI 近遷移結果，而帶有反思的限縮式支持則保住了獨立能力。較深的卸載層級（推理、結構）預測的遷移比表層（文法）更差。這是直接的課堂證據，說明 AI 在支持存在時的表現增益，不會遷移到支持撤除後的獨立表現——而且決定遷移的是委派的深度，不只是是否使用 AI。

一個互補（雖有混淆）的例子來自[[physics-education|物理]]：波鴻魯爾大學（Ruhr University Bochum）重新設計一門核子與粒子物理導論課程（[[ai-particle-physics-education-redesign-2026|Mikhasenko 等人，2026]]），學生在 AI 協助下成功完成協作、資源豐富的研究問題。然而同一批學生在傳統無協助的筆試中平均只有 20.6/80，其中幾次認真的嘗試仍無法完成標準計算。作者將此解讀為：有協助的表現不會自動遷移到無提示的表現，而他們的補救之道是刻意的設計：讓筆試成為唯一的成績決定因素、提前釋出習題讓課堂時間變成有準備的討論，並在允許 AI 的探索性工作周圍加上先備準備、[[worked-examples|範例解題]]與統整。

它的鏡像則是[[deskilling|技能退化]]——能力從未形成，或因疏於使用而消退。

## 支持正向遷移的條件

有限的證據顯示，在下列情況下遷移是可能的：

- **有教學護欄**——逐步提示、針對[[misconceptions|迷思概念]]、[[socratic-method|蘇格拉底式提問]]（Bastani 等人，2025 家教變體）
- **保留傳統策略**——記筆記搭配 AI 使用提升了保留（Kreijkes 等人，2026）
- **AI 用於[[formative-assessment|形成性]]而非[[summative-assessment|總結性]]練習**——在學習期間提供鷹架，而不是在評量期間
- **練習形式與所欲遷移的知識相配。** [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit、Koedinger 與 Carvalho（2025）]]發現，提取練習的增益經常無法遷移到不熟悉的問題——它們強化對某個程序的記憶，卻未能讓該程序在新情境中被使用——而要使通則化持久地適用於新應用，必須讓練習搭配支持技能歸納的範例解題。因此最佳的範例—問題比例，取決於內容是逐字的事實還是可通則化的技能。
- **學習者的專業程度經過校準**——工具依準備度調整支持，而不是預設提供完整協助。

- **以遷移作為區辨學習與協助的判準。** [[yan-agentivism-learning-theory-ai-2026|Yan 與 Gašević（2026）]]以支持減弱下的遷移為核心，建立他們的人機學習理論：有協助的表現只有在支持撤除後能力仍持續時，才算學習，這使遷移成為檢驗本身，而不是若干結果之一。他們的命題是方向性的：在 AI 支持的作業中要求來源查核或說明理由，應能改善延遲後的表現；而反覆、低摩擦的委派若不伴隨重建，則應削弱學習者對自身能力的校準。

- **引導與工作同處一地。** 對照上表的負向遷移模式，一項 36 人參與的比較發現，由[[educational-robotics|桌上機器人]]協助的[[learners|學習者]]在協助撤除後仍維持 7.0/10 的分數，而 ChatGPT 協助的學習者降到 4.4/10，短期遷移分數高出 60%（[[aifred-desk-robotic-ai-guidance-2026|Orlando 等人（2026）]]）。這是任務後約 35 分鐘測得的短期遷移，沒有延遲保留測驗，樣本是同一校園的 36 位參與者。

這與[[intelligent-tutoring|AI 家教]]研究一致：帶有教學護欄的家教專用工具優於通用型[[conversational-ai|聊天機器人]]；也與[[scaffolding|鷹架]]的原則一致——支持應隨能力成長而逐步撤除。

### 未解的問題

1. **時間尺度：** 遷移會隨數週／數月的使用而改善，還是依賴會加深？
2. **領域差異：** 在結構良好的領域（數學）中，遷移是否優於結構不良的領域（寫作）？
3. **個別差異：** [[prior-knowledge|先備知識]]高的學生，遷移損失是否比新手少？
4. **技能補救：** 明確的「關掉 AI」練習課，能否逆轉工具依賴？

時間尺度的問題如今有了一個形式化版本。[[cognitive-washout-ai-skill-decay-2026|Yajee（2026）]]把撤除後的這段間隔命名為認知沖刷（cognitive washout），並提出四種可能的結局：彈性回彈、部分高原、潛在鷹架與過度恢復。該文主張，決定嚴重程度的是可逆性，並提出一套可預註冊的三臂、二十二週研究方案來測量它。上述研究都是在協助結束後數小時內測量遷移，因此之後那幾週，正是第一個未解問題中真正仍未被測量的部分。

這個缺口也不限於上述研究。一項涵蓋 41 篇 ESL/EFL 生成式 AI 輔助[[writing-education|學術寫作]]研究的回顧，只找到一篇（Tekir）使用延遲後測來檢查反思性增益是否持續，沒有任何一篇證明增益能在工具撤除後存續。沒有其他納入的研究在模型消失後再回到同一批寫作者，因此在這個領域，撤除後的間隔不是測量稀少，而是完全未被測量（[[indongo-ithindi-srl-genai-academic-writing-review-2026|Indongo 與 Ithindi，2026]]）。

**撤除工具改變的是條件而不是任務，因此同一任務的再測量的是獨立性，而不是遷移。** [[awosiji-residual-competence-transfer-ai-mediated-learning-2026|Awosiji（2026）]]主張以殘餘能力來評分 AI 中介的學習：AI 移除後的獨立表現，以基線為參照，並依四個層級之一報告。只有外側的兩層——近遷移與遠遷移——才是嚴格意義上的遷移，而前兩層檢驗的是撤除與延遲。同一套記帳方式也把依賴變成可測量的東西，因為兩位學習者可能在受輔助到獨立的落差上相同，其中一位卻在無輔助測量上獲益更多。這是一篇沒有資料的理論論文，其貢獻在於這套記帳方式，而不是證明任何方案能產生殘餘能力。

跨語言的遷移是紀錄中最薄弱的一種。在沙烏地阿拉伯一項為期十五週的[[english-education|EAP]]研究中，論證策略遷移到阿拉伯文的說法，建立在 330 段編碼[[reflection|反思]]中的 18 段[[self-report-measures|自我陳述]]之上，而且並未以第一語言執行任何論證任務來檢核；提供證據的同一批紀錄，也同時提供了「要反思」的指示。自我陳述的遷移是關於學習者相信自己做了什麼的陳述，它無法區分通則化，與「學生只是學會了一篇反思該長什麼樣」（[[ahmed-ai-supported-argumentation-saudi-english-2026|Ahmed 等人，2026]]）。

**提升分數的協助，未必能在自身移除後留存。** [[wan-ai-radiology-education-meta-analysis-2026|Wan 等人（2026）]]統合 23 項 AI 輔助放射學教學的隨機試驗，發現短期測驗表現上有大幅增益（g = 0.96，95% CI 0.75–1.16），但只有四項試驗、252 位學習者評估了不使用工具時的判讀，而它們異質到無法統合（I² = 89.5%；預測區間 −0.60 到 3.07）。作者指出，保留與無輔助遷移是這個領域尚未測量的成果。

### 與相關概念的連結

學習遷移連結到[[metacognition|後設認知]]（對理解的自我監控）、認知負荷理論（生成性與外在負荷）、[[desirable-difficulties|合意困難]]（有生產力的掙扎）、[[scaffolding|鷹架]]（逐步撤除的支持）、[[cognitive-offloading|過度依賴]]（工具依賴）與[[sociocultural-learning|社會文化學習]]（通用型 AI 替學生完成工作，因而運作於 ZPD 之外）。它是介於有協助表現與真正學習之間的橋樑——[[stanford-evidence-base-ai-k12-2026|Walker 等人（2026）]]所做的區分，也是[[intelligent-tutoring|AI 家教]]成效的核心問題。

**第二項無 AI 測驗來自課堂研究，而不是回顧。** [[error-based-instruction-challenge-ai-stem-2026|Agastine 與 Badhri Narayanaa（2026）]]在 12 個預先分派的物理課堂中，測量移除 AI 後的延遲遷移：480 位學生中有 459 位完成了無 AI 測驗，而錯誤評析條件保留了班級層級的優勢，且該優勢在排除任一單一班級時依然成立。這項設計並非隨機化，因此估計依賴基線調整與班級層級建模，但它是少數嘗試檢驗錯誤評析工作能否越過工具的設計之一。

## 對實務的意涵

教師可以把無輔助任務設為課程的評分組成部分，而不是事後追加。那門把筆試作為唯一成績決定因素的物理課就是這個設計動作，因為受輔助的學習並未遷移到未被提示的計算中。

評量設計者可以為每項關鍵任務保留一個無工具版本並單獨評分，因為撤除後的重測測量的是獨立性而非遷移。近遷移與遠遷移、延遲與單純撤除，是關於學生保留什麼的不同主張。

教學設計者可以限定工具在練習序列中被允許做什麼。讓學生請求文法檢查與提示，同時讓工具不參與推理與結構，因為在寫作研究中，委託的深度與更差的獨立性相關。

教師教育者可以把學生的自我監控作為明確的教學對象，因為被讓位的後設認知是這種消退背後被點名的機制。在學生諮詢工具之前，提示他們重構一個答案，會鍛鍊受輔助學習所移除的監控。

研究者可以設計延遲後測與撤除間隔，而不是止步於工具在場時取得的分數。在寫作回顧中，沒有一項納入的研究在模型消失之後回到同一批寫作者。

## 常見誤解

**「AI 輔助任務上的增益證明可遷移的學習。」** 證據發現的正好是相反的模式：此處彙整的**五項研究全部**顯示，當通用型 AI 是介入方式時，遷移為**負向或零**——高中[[math-education|數學]]學生練習成績較高，閉卷期末考卻**差了約 17%**；一項論文寫作研究中，**83% 記不起自己引用的句子**。立即可見的有協助表現，是現有指標中最不具遷移性的一種。

**「如果學生能用 AI 做出來，他就會做。」** 那正是失敗的定義，而不是失敗的缺席。遷移要求能力在支持撤除後仍然存在，而檢驗撤除的研究發現，能力其實在工具裡。一位能在推理於他處完成的情況下產出成品的學習者，受訓的是另一種技能：操作工具。

**「遷移來自更強的模型。」** 遷移來自那些會產生它的條件——練習的通則性、情境的變異性，以及學習者自己生成推理的程度。模型能力提高了有協助表現的天花板，對模型消失後還剩下什麼則沒有特別作用。

**「引導總是有助於遷移，所以引導越多越好。」** 代替學習者執行推理的引導，取代了遷移所依賴的過程。分野在於：是讓學習者自己生成下一步的協助，還是替他生成下一步的協助——只有前者站在遷移這一側。
