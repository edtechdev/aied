---
title: 求助行為
created: "2026-12-09T04:44:03-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/help-seeking"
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
foundations: [ai-literacy]
pedagogy: [help-seeking, metacognition, scaffolding, self-regulated-learning, motivation]
technology: [generative-ai, intelligent-tutoring, llm]
connected_faqs: [reducing-over-reliance, study-with-ai, when-should-an-ai-tutor-help, ask-ai-for-help-not-answers]
audience: [learners]
level: [higher ed, k 12]
confidence: high
connected_concepts: [learners, self-regulated-learning, metacognition, scaffolding, intelligent-tutoring, student-experience, cognitive-offloading, learning-analytics, k-12, higher-ed, socratic-method, pedagogical-agent, ai-literacy, trust-calibration, affective-tutoring, feedback, active-learning, agentic-ai, student-support-and-success, expectancy-value-theory, achievement-goal-theory, motivation, prior-knowledge, desirable-difficulties]
connected_articles: [leite-its-k12-meta-analysis-2025, taufer-human-ai-interaction-haidl-2026, abdelghani-student-llm-epistemic-proactivity-math-2026, mihaylova-llm-feedback-live-programming-course-2026, humburg-scistory-ai-supported-inquiry-science-learning-games-2025, penquiry-pen-based-llm-qa-2026, tutortrace-learner-behavioral-states-2026, viberg-efficiency-effectiveness-srl-llm-help-seeking-2026, one-click-away-khanmigo-two-year-school-experiment-2026, virtual-tutoring-computer-assisted-learning-takeup-2026, studychat-student-dialogues-chatgpt-ai-course-2026, lak2026-hint-button-unproductive-use, ai-fallibility-warning-help-seeking, regulating-ai-tutor-adolescent-srl, guided-llm-scaffolding-independent-learning, rethinking-scaffolding-llm-tutors, uneven-impact-generative-ai-student-learning-2026, reed-resource-literacy-genai-composition-2026, course-specific-rag-help-seeking-higher-ed-2026, adaptive-scaffolding-contingency-comet-tutor-2026, helpcoach-ai-help-seeking-scaffolding-2026, guided-ai-tutor-impasse-resolution-2026, student-query-demand-hybrid-ai-support-2026, wyszynski-genai-user-input-engineering-statics-2026, huang-multi-agent-self-regulated-learning-cs-2026, habit-over-intention-genai-help-seeking-engineering-2026, zhao-help-seeking-avoidance-gai-anonymity-2026, aishy-genai-help-seeking-computing-2026, kobler-students-llm-usage-pedagogical-alignment-2026, elshall-ai-affordance-alignment-environmental-data-science-2026, fathi-help-seeking-exploring-expectancy-value-2026, wen-governing-learner-interaction-genai-programming-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **求助行為** —— [[learners|學習者]]察覺自己需要協助，並策略性地提出請求的過程，以及這個過程在 AI 支援的學習環境中如何展開。在[[ai-education|教育中的 AI]] 裡，求助行為是 AI 工具究竟支持或削弱學習的核心：求助行為的*品質*（何時求助、如何求助、求助什麼）強烈形塑學習成果，而 AI 家教、提示與[[pedagogy|教學]]代理者的設計，正是要引出有生產力的求助，而非只求答案。([[lak2026-hint-button-unproductive-use|An et al. (2026)]])([[ai-fallibility-warning-help-seeking|Nagashima et al., 2026]])

## 值得思考的問題

- 當你卡住時，你傾向直接要答案，還是請求能幫你自己想通的指引？你認為這兩種選擇分別會影響你真正留下什麼？
- 研究顯示，學生往往打算用 AI 學習，卻預設成要答案——這種「意圖—行為落差」與較差的表現有關。為什麼好的意圖如此容易崩解成求答案？
- 常駐的「提示按鈕」會把學習任務變成抄寫練習，因為它傳達出「協助永遠都在」的訊號。你能否回想起某次協助太容易取得，讓你跳過了原本該做的思考？
- 一項研究發現，光是警告學生 AI 可能會出錯，實際上就提高了他們的求助行為。相較於盲目[[trust|信任]]，健康的懷疑態度可能如何改變學生與家教互動的方式？
- 學習困難的學生往往最不可能主動求助。如果最需要支持的學生不開口，AI 工具與教師該如何回應？
- 設計提案主張延後提示，並把問題從「是否」提供協助，轉為「如何」提供協助。對你的學習者而言，設計良好的求助經驗會是什麼樣子——而什麼會讓他們真正採用它？

## 引言

求助行為是學習研究中發展成熟的構念，與[[self-regulated-learning|自我調節學習]]及[[metacognition|後設認知]]密切相關：它要求學習者監控自己的理解、察覺落差、判定需要協助，並形成有效的請求。隨著[[generative-ai|生成式 AI]] 家教的興起，求助行為有了新的重要性——也出現新的失敗模式。學習者往往*打算*用 AI 來學習，卻預設成直接要答案；這個落差在不同領域與年齡層的研究中都有記載。經典模型假設，請求是為了取得提問者所欠缺的知識。真實的學生需求還包含別的東西：[[student-query-demand-hybrid-ai-support-2026|Gupta et al. (2026)]] 發現，一個受檢索限制的助理，只處理了 1.3% 關於待交作業狀態的查詢。([[regulating-ai-tutor-adolescent-srl|Abdelghani et al., 2026]])([[guided-llm-scaffolding-independent-learning|Amanlou et al., 2026]])

## 有生產力與無生產力的求助行為

文獻中的核心區分，在於支持學習的求助行為，以及繞過學習的求助行為。

### 無生產力的求助行為模式

研究辨識出無生產力求助行為的具體、可觀察模式，尤其是在[[intelligent-tutoring|智慧型教學系統]]中：

- **過早的提示請求** —— 在任何解題嘗試之前就請求協助。即使是不確定的學生，先嘗試也會學得更多。([[lak2026-hint-button-unproductive-use|An et al. (2026)]])
- **表面化的提示閱讀** —— 推進提示的速度快到來不及閱讀（以約每秒 4 個字為判定基準），通常直接跳到揭露答案的最底層提示。([[lak2026-hint-button-unproductive-use|An et al. (2026)]])
- **求答案而非求學習** —— 要求 AI 產出答案，而不是解釋或引導。在一項 98 名九年級學生使用 GenAI 家教的研究中，互動主要以工具性請求為主；明確監控或評價自身學習幾乎不存在——儘管學生事先選擇了鷹架式支持。這個**意圖—行為落差**與*較低*的後測表現及較高的外在[[cognitive-load-theory|認知負荷]]有關。([[regulating-ai-tutor-adolescent-srl|Abdelghani et al., 2026]])
- **在任何獨立嘗試或人類來源之前先諮詢 AI。** [[uneven-impact-generative-ai-student-learning-2026|Manikonda et al. (2026)]] 直接把這種順序測量為**早期依賴**——在獨立思考、傳統搜尋或尋求教師之前先諮詢 GenAI——並發現在 118 名修習 AI 相關課程的學生中，它與較大的負面影響（β = .402, p = .004）以及學業獲益（β = .301, p < .001）相關。在低[[ai-literacy|評價素養]]時，與傷害的關聯並不存在，而在高評價素養時最強（b = .688，+1 SD 時，p < .001），因此最有能力判斷 AI 產出的學生，回報了最先諮詢 AI 所付出的最大代價：*先問誰*的選擇帶有下行風險，而評價答案的嫻熟並不能抵銷它。這也顯示，把 AI 用於組織、評價與拆解問題——**認知**性的使用，而非早期依賴——才是與正向影響相關的模式，因此求助行為的失敗模式是順序問題，而不是根本不該提問。
- **持續求助而未復原** —— 提問起初有生產力，但並非無限期：求助請求在起始時是最可復原的僵局類型（47.0%），但一旦協助失敗，掉得最遠（深度六以上時為 12.5%），因此值得追蹤的訊號是持續性，而不是請求本身 [[guided-ai-tutor-impasse-resolution-2026|Ahtisham et al. (2026)]]。
- **當協助可得時，時機與課程結構形塑學生如何提問。** 在四門課程中，可選的 AI 使用集中在考試截止日前後，而課程整合的工具則引來對照作業原句的解答請求；部署情境比學生偏好或系統設計更能預測使用（[[kobler-students-llm-usage-pedagogical-alignment-2026|Kobler 等（2026）]]）。
- **學習困難的學生最不可能主動求助** —— 這是求助行為的投入面。在[[one-click-away-khanmigo-two-year-school-experiment-2026|一項為期兩年的 Khanmigo 隨機對照試驗（Oreopoulos & Low 2026）]]中，即使有免費使用權與強制練習時間，中位數的學習困難學生仍只在約 17% 的出錯時段中傳訊給 AI 家教，且多為直接給答案或點擊——這與教育經濟學的發現一致：依賴主動性的介入，最難觸及那些最能受益的學生。[[virtual-tutoring-computer-assisted-learning-takeup-2026|TWiK（Oreopoulos et al. 2026）]]顯示，採用率對降低摩擦高度敏感（簡化註冊後，首次使用率從 45%→83%），但進入 ≠ 持續參與（出席仍斷斷續續）。

### 為何無生產力的求助行為傷害學習

**預設用途取徑**解釋了一個關鍵機制：當介面讓協助持續且顯著地可得（例如常駐的「提示按鈕」），它就向學習者發出「協助永遠都在」的訊號，創造出一種非預期的預設用途，可能使任務崩解為抄寫練習。快速取得最底層提示，繞過了學習所需的基模主動建構。([[lak2026-hint-button-unproductive-use|An et al. (2026)]])

### 求助行為的品質可以測量

兩項簡單、可解釋的指標——過早的提示請求與表面化的提示閱讀——可從標準教學日誌計算，且一致地與各學期較低的[[learning-gains|學習獲益]]相關，即使在控制[[prior-knowledge|先備知識]]之後亦然。這使它們適用於[[learning-analytics|學習分析]][[visualization|儀表板]]與即時介入，不像複雜的機器學習「破解系統」偵測器。([[lak2026-hint-button-unproductive-use|An et al. (2026)]])

求助的途徑也可能完全在課程之外展開。在[[lambert-genai-mental-health-support-students-2026|一項英國大學的學生調查]]中，學生使用生成式 AI 最常見的理由是情緒困擾時尋求建議，排在對[[well-being|心理健康]]的洞察之前，也排在把它當作個人治療師或教練之前——這是一種教師從未看見、也無法鷹架的求助形式。[[lambert-genai-mental-health-support-students-2026|Lambert 與同事（2026）]]把這個模式解讀為非正式求助，集中在身心福祉較低與有申報身心障礙的學生身上。這把設計問題變成照護責任問題：如果通用工具是學生最先傾訴困擾的地方，那麼轉介至人類支持的途徑，就必須能在該互動內部被看見。

## 設計能促進有生產力求助行為的 AI 系統

### 鷹架學生如何提問

針對**以推理為焦點的求助行為**——要求逐步提示與驗證，而非最終答案——進行明確訓練，會比不加批判的依賴帶來更好的結果。在一項準實驗的[[undergraduate-education|大學部]]統計學研究中，受引導的 LLM 使用（搭配以推理為導向的求助訓練）比不受限制的 LLM 使用，帶來更強的獨立表現與更好的[[self-assessment|自評校準]]。教訓是：**單靠 LLM 使用權是不完整的介入**；設計挑戰在於鷹架學生*如何*使用 AI，使它成為推理夥伴，而不是取得答案的工具。([[guided-llm-scaffolding-independent-learning|Amanlou et al., 2026]])

互動成本是同一個問題的一部分。[[penquiry-pen-based-llm-qa-2026|Rhee et al. (2026)]] 指出**指涉障礙**與**表達障礙**，讓以筆書寫的學習者完全無法向 [[llm|LLM]] 提問：指著圖表的某個區域或方程式的某一項，無法用鍵入的文字表達，而組織措辭的努力，恰好落在問題最脆弱的時刻。他們的 Penquiry 系統以把墨跡標記對齊到文件元素來解決指涉問題，並透過自動完成把稀少的墨跡關鍵詞擴展為完整查詢；兩項各 16 名參與者的迭代研究發現，提問的認知與身體負擔顯著下降。降低提問成本究竟會帶來*更好*的求助，或只是更多求助，仍未有定論；作者提出時間自適應的自動完成——課程前段提供基礎驗證，後段提供較高層次的提示——作為從降低摩擦走向[[scaffolding|支持淡出]]、而非永久拐杖的路徑。

鷹架也可以在任務進行中提供，而不是在任務之前。[[helpcoach-ai-help-seeking-scaffolding-2026|Jin et al. (2026)]] 建置了 HelpCoach，一個聊天介面的附加元件，它評估學生求助的具體程度，並在問題過於模糊時提示修改，使知識成分與鷹架類型變得明確。在一項 40 名學習網頁程式設計的[[higher-ed|大學生]]受試者間研究中，HelpCoach 參與者在初稿中寫出具體問題的比例顯著高於任務前訓練的對照基準（57.3% 對 40.5%），一週後保有顯著更多知識（d = 1.100），而第三項任務的具體性差異則不再顯著（43.7% 對 32.1%）。作者提醒，保留成效目前仍不能歸因於聊天機器人回覆更有針對性。

影響提問成本的第三個槓桿，是協助*來自哪裡*。[[course-specific-rag-help-seeking-higher-ed-2026|Gray and Hobbs (2026)]] 建置了 Beacon，一個以單一程式設計模組的核可教材為基礎的課程專屬[[rag|檢索增強]]助理，並以 15 名資訊科系學生與四位學者進行評估。89% 的參與者認為其答案與課程教材高度一致，66.7% 表示它支持而非取代了他們的學習，不過只有約一半到 60% 回報理解力或信心有所提升。其動機是一個有文獻記載的障礙：62.5% 的學生表示，自己在需要協助時有時會避免求助，75% 在主題無法理解時回報[[anxiety-and-stress|焦慮]]，因此一個私密、以模組為基礎的管道，被作為走向講師之前的第一道階梯。受訪學者保留了反方論點——他們重視 Beacon 不給出完整解答，並擔心不受限制的工具會讓學生跳過某個發展階段——這正是該設計透過拒絕代為完成工作而取得其位置的緣由。

資源成本是同一槓桿中較新的一個版本。一個針對 AI 輔助程式設計的設計框架，在每次請求上標示 token、能源與用水的估計值，主張可見的成本應讓學生據以判斷要尋求多少協助，而不是阻止提問（[[shahid-scout-token-energy-water-awareness-2026|Shahid and Imteaj (2026)]]）；其原型尚未在學習者身上評估。

### 透過透明化校準信任

一項 252 名學生的課堂實驗發現，在一個數學教學系統中，**警告學生 AI 可能出錯反而提高了求助行為**。對潛在系統錯誤保持透明，改善了學習者與系統的互動——把求助行為連結到[[trust-calibration|信任校準]]與[[hallucination-risk|幻覺風險]]。([[ai-fallibility-warning-help-seeking|Nagashima et al., 2026]])

### 重新思考提示與鷹架的傳遞

研究建議重新設計協助的傳遞方式，而不是移除協助：

- **延後提示的可得性** —— 要求最低投入時間或解題嘗試次數，之後才開放提示（尤其是最底層提示）。([[lak2026-hint-button-unproductive-use|An et al. (2026)]])
- **淡出階梯爬得越高，被採用得越少。** 在 CoMeT 中，家教每遇到一個未獲回應的決定就升一階，當學習者採用時再退回；515 段編碼的淡出事件中，只有 282 段是在回答之後發生：首次提問後的採用率為 37.0%，第三次之後為 21.8%（[[adaptive-scaffolding-contingency-comet-tutor-2026|Hou et al. (2026)]]）。因此延後協助取決於學習者願意持續回應提示，而測量到的衰減意味著鷹架後段的階梯，只觸及少數仍卡住的學生。
- **從*是否*轉向*如何*** —— 關鍵的設計問題是如何依照有生產力的掙扎原則來結構提示的傳遞，而不是究竟要不要提供提示。([[lak2026-hint-button-unproductive-use|An et al. (2026)]])
- **[[meta-analysis-systematic-review|後設分析]]支持由學生控制的傳遞。** 彙整 18 項美國 [[k-12]] 實驗，範例解析（g = 0.324）與隨選提示（g = 0.316）達顯著，而自動觸發的即時提示則否——不過作者警告，自我調節較弱的學生可能鑽隨選功能的漏洞（[[leite-its-k12-meta-analysis-2025|Leite et al., 2025]]）。
- **訊息長度是傳遞研究實際測量過的槓桿。** 在一門即時程式設計課程中，較長的 LLM 提示預測下一次提交較不正確、剩餘嘗試次數更多、重新提交更慢，每增加一個標準差為 204.9 個字元，涵蓋 14,809 個學生—練習配對（[[mihaylova-llm-feedback-live-programming-course-2026|Mihaylova et al., 2026]]）。[[reading-education|可讀性]]幾乎沒有推動任何結果，因此份量比難度更重要。
- **同一課程部分先前的提示，與整合步驟較低的成功率有關。** 在專案較早步驟獲得[[feedback|回饋]]的學生，最後一步的解題成功率為 95.6%，而沒有獲得者為 98.1%，對數勝算係數為 −1.096（[[mihaylova-llm-feedback-live-programming-course-2026|Mihaylova et al., 2026]]）。作者不把這解讀為傷害，因為尋求提示的學生很可能本來就是會在該處卡關的人，而這是[[self-regulated-learning|監控]]的問題。

### LLM 家教中的採用問題

現實中的學生經常**繞過[[conversational-ai|聊天機器人]]的[[scaffolding|鷹架]]**——未必有害，但往往是因為聊天機器人的教學框架與學生自身的學習目標不相符。因此，評估計畫必須測量學生是否*採用*了那些鷹架，而不只是家教是否提供了鷹架，不能假設學生自然會用。([[rethinking-scaffolding-llm-tutors|Neagu et al. (2026)]])

- **選用的協助按鈕無人點擊。** 在三個五年級教室中，學生很少召喚設計者為保護能動性而刻意設為選用的協助代理，轉而呼叫[[teacher-role|教師]]，而它所針對的困惑依然存在（[[humburg-scistory-ai-supported-inquiry-science-learning-games-2025|Humburg et al., 2025]]）。
- 在一款為期三週的五年級角色扮演遊戲中，GenAI 組的全部 42 名學生都向遊戲中的教師提問，61.9% 把能夠提問列為他們重視的部分；有幾位表示，他們問了不敢向真實教師提出的問題（[[zhou-genai-contextual-games-computational-thinking-2026|Zhou et al., 2026]]）。

## 求助行為與自我調節學習

求助行為是[[self-regulated-learning|自我調節學習]]不可分割的一部分：有生產力的求助要求學習者監控理解、判斷何時需要協助，並選擇適當的來源。在 GenAI 情境中，這變得更加嚴苛，因為學生還必須對 AI 行使[[agency|能動性]]，並保持知識論上的警覺，而不是順從它。研究支持以[[scaffolding|鷹架]]促進更具[[agentic-ai|代理性]]、在知識論上更主動的 AI 使用，並凸顯當求助退化為無條件的求答案時，[[cognitive-offloading|過度依賴]]與[[cognitive-offloading|認知卸載]]的風險。([[regulating-ai-tutor-adolescent-srl|Abdelghani et al., 2026]])([[guided-llm-scaffolding-independent-learning|Amanlou et al., 2026]])

大規模人口證據讓「替代」的故事變得複雜：在中國四個地區的 12,191 名 PISA 2025 學生中，較頻繁地把 GenAI 用於課業，伴隨的是較多而非較少的學業求助（β = 0.169）（[[wu-genai-scientific-literacy-china-2026|Wu et al. (2026)]]）。

日誌顯示，求助需求既落在時鐘上，也落在題目上。在一門 215 名學生的靜力學課程中，對教科書 ChatGPT 支援助理的提示在週日與週一達到高峰，並在凌晨 1 點到 3 點之間再次升高——那正是辦公時間關閉的時段（[[wyszynski-genai-user-input-engineering-statics-2026|Wyszynski, Barry and Dosse, 2026]]）。學生問什麼會隨難度變化：在一門[[graduate-education|研究所]]組合語言課程中，有提示的嘗試較不可能正確（OR = 0.35），而後設認知提示集中在中等難度的題目上，在那些題目上，有提示的嘗試成功勝算為 3.79 倍（[[huang-multi-agent-self-regulated-learning-cs-2026|Huang et al., 2026]]）。決定協助是否轉為反思的，是[[item-response-theory|題目難度]]，而不是提示設計。

### 以 LLM 為中介的求助行為：四階段過程

[[viberg-efficiency-effectiveness-srl-llm-help-seeking-2026|Viberg et al. (2026)]] 顯示，在日常 STEM 學習中，LLM 求助不是單一動作，而是一個分層、依情境而定的四階段過程。（1）*判斷是否需要協助*——學生先獨立嘗試任務，以保住學習價值。（2）*選擇向誰求助*——ChatGPT 作為低門檻的第一步，接著是同儕進行概念協商，最後是講師處理複雜或高風險的議題。（3）*決定協助的類型*——從提示與解釋，到鷹架[[problem-solving|問題解決]]、簡化例行工作，以及延伸學習。（4）*判斷所獲得的協助*——行使選擇性信任，並對照課程作業或與人類核實 AI 的產出。關鍵在於，學生偏好**工具性求助**（增進理解），勝過**執行性求助**（取得解答）；作者建議把這個區分改寫成新的「LLM 的 SRL」[[educational-measurement|測量]]題項。

在完全線上的[[composition|寫作]]課程中，工具的可得性不是瓶頸。[[reed-resource-literacy-genai-composition-2026|Reed (2026)]] 觀察到，學習困難的學生並不是缺乏支持的人，而是沒有察覺何時需要協助、哪項資源適合該任務，或回饋到手後如何判斷的人——而流暢的[[generative-ai|生成式 AI]] 產出很容易被誤認為權威支持。她的回應是讓求助變得*有結構*，而不只是可得：要求必經的接觸點，用來解讀任務要求、附理由地對應資源、比較回饋來源，並以[[reflection|反思]]收束整個迴路。

### 讓行為脈絡可見：TutorTrace

[[tutortrace-learner-behavioral-states-2026|Barron et al. (2026)]] 處理[[cs-education|AI 輔助程式設計教育]]中求助行為的行為前兆：人類家教會依學習者可觀察的行為調整，而不只依其明示的請求，但 AI 家教缺乏那樣的脈絡。**TutorTrace** 是一個資料集與處理流程，讓學習者的行為脈絡能從低階 IDE 遙測即時計算（四次部署，N=480；~180K 個事件、13,633 個行為片段、27 項指標），並推導出學習者活動的分類法，涵蓋第一次 AI 查詢*之前*、連續查詢*之間*，以及*整個工作階段*。這讓系統能分類一則查詢反映的是**有引導的**求助（之前有獨立工作），還是**依賴性的**求助（沒有獨立工作）——留出集預測的 AUROC=.717——並預測即將發生的查詢（AUROC=.726）。一項初步課堂評估發現，具行為感知的提示，把「沒有獨立工作的查詢間隔」占比從 50.0% 降到 20.7%。這把[[learning-analytics|學習分析]]遙測連結到[[intelligent-tutoring|適性教學]]，顯示行為脈絡可以在規模上被操作化，以鷹架學生*如何*求助，而不只是回應他們明示的問題。

**求助行為的軌跡預測遷移，而不只是它的水準。** [[abdelghani-student-llm-epistemic-proactivity-math-2026|Abdelghani et al. (2026)]] 編碼了 112 名[[secondary-education|中學生]]使用 LLM 建模[[math-education|數學]]問題的 880 個對話輪次，發現靜態的組成並不具資訊量：81.5% 的輪次是請求，只有 2.2% 是明確評價，而在請求中 54% 導向理解、46% 尋求答案。在沒有 AI 的情況下進行的後測表現，是由工作階段內的斜率而非其水準所預測。導向理解的求助在整段對話中下降（M = −0.20），而該軌跡對一個已包含前測分數的模型額外貢獻了 ΔR2 = .110（β = .34, p < .001）。靜態互動特徵只額外貢獻 ΔR2 = .023（p = .684）。因此求助品質必須被讀成一條曲線：一場以概念性問題開場、最後轉為求答案的對話，標誌著較弱的無輔助表現，而明確自我調節的溫和上升（M = +0.103）並未抵銷它。

**第二條流程從基礎設施端問同一個問題。** [[taufer-human-ai-interaction-haidl-2026|Taufer et al. (2026)]] 主張，人與 AI 的交流本身就是一種資料類別：他們的表示法把促使請求的運算狀態、請求、回應、使用者對回應的評價，以及隨後的執行，記錄為同一個物件。查詢隨後依該脈絡分類為錯誤復原、卡住的下一步、概念求助或驗證。在一項 35 名學生的 JupyterLab 部署中，涵蓋 140 個學生—作業配對，單純的互動次數與成功執行的儲存格僅呈 r = 0.12 的相關，而有 37 個配對有權存取卻從未使用，26 個在指派的條件之外使用。

- 當教學紀錄可能被評分時，保留請求是理性的，因此沒有求助不能解讀為沒有需求：同一個日誌指標在評量情境下意味著不同的東西（[[nakamura-observability-authenticity-paradox-stem-assessment-2026|Nakamura, 2026]]）。

## 實務意涵

1. **刻意設計求助的預設用途。** 常駐、顯著的協助按鈕可能助長繞道策略；延後取用並結構化傳遞，以支持[[desirable-difficulties|有生產力的掙扎]]。([[lak2026-hint-button-unproductive-use|An et al. (2026)]])
2. **鷹架求助行為本身。** 訓練學習者提出以推理為焦點的請求（逐步提示、驗證），而不是假設有取用權就等於善用。([[guided-llm-scaffolding-independent-learning|Amanlou et al., 2026]])
3. **以透明化校準信任。** 警告 AI 可能出錯，可以提高適切的求助與投入。([[ai-fallibility-warning-help-seeking|Nagashima et al., 2026]])
4. **測量採用，而不只是鷹架。** 評估學生是否真的投入教學框架，而不只是家教是否提供。([[rethinking-scaffolding-llm-tutors|Neagu et al. (2026)]])
5. **支持監控與能動性。** 求助鷹架應強化[[metacognition|後設認知]]與[[self-regulated-learning|自我調節學習]]，防範[[cognitive-offloading|過度依賴]]。
6. **觸及不開口求助的學生。** 主動聯繫可以在不更動學習教材的情況下提高求助：一項在大班大學課程中進行的預註冊實驗，透過學術聊天機器人傳訊給學生，提高了家教與補充教學的採用率，而中介分析把 17.8% 的成績效果歸因於求助行為的上升（p = .041）（[[chatbot-outreach-course-performance-2026|Meyer et al., 2026]]）。

## 當習慣取代提問

求助行為通常被當作一個決定來研究——判斷提問是否值得付出成本。一項 2026 年針對菲律賓 392 名[[engineering-education|工程]]學生與教育工作者的 PLS-SEM 研究顯示，一旦[[generative-ai|生成式 AI]] 嵌入其中，這個決定大致上早已作成：**習慣預測了對人類求助的取代，β = 0.711**，而[[technology-acceptance-model|行為意圖]]的預測值為 β = 0.039，該路徑在統計上與零無異。該樣本中半數的 GenAI 使用者（49.6%）回報較少向人求助，只有 15.8% 在卡住時把人列為第一項資源，相較之下 30.4% 列的是工具。

這對求助行為該如何被鷹架，帶來兩點意涵。第一，針對態度或讓提問更有吸引力的介入，是在與一個已經自動化的例行程序競爭——它們必須針對例行程序，而不是信念。第二，唯一*減少*取代的構念，是對[[academic-integrity|學術誠信]]的顧慮（β = −0.329），這顯示保留人類諮詢更可能透過必要的人際檢查點——同儕審查、[[oral-assessment|口試答辯]]、有監督的實驗室協助——而不是透過傳訊來達成。([[habit-over-intention-genai-help-seeking-engineering-2026|Pao et al., 2026]])

那份調查測量的是習慣；訪談則能說明它如何形成。[[traberg-help-becomes-habit-genai-reliance-2026|Traberg 與同事（2026）]] 描述了 15 名挪威學生身上的一個迴路：學業上的摩擦讓工具變得有吸引力，反覆有用的協助降低了下次使用前的斟酌，而週而復始的 AI 輔助練習改變了獨自工作的感受。他們「劃界線」與「保護思考的自我」這兩個主題顯示，學生自己也在抵抗這個迴路，這把實務槓桿放在困難工作期間的可得性，而不是意圖。

匿名性決定了聊天機器人是否會成為人的替代品。[[zhao-help-seeking-avoidance-gai-anonymity-2026|Zhao 與同事]] 兩度調查中國的大學生，發現人際求助迴避預測了把學業問題帶給生成式 AI 的傾向，而這個關聯只在學生相信自己的提問無法被辨識時才強：簡單斜率從知覺匿名性平均值之上一個標準差處的 0.779，到其下一個標準差處的 0.089。匿名性本身與該傾向無關。這種取代是關係性的，而不是技術性的，因為推著學生走向工具的，是被看見需要協助的成本，而那是[[learning-design|課程設計]]能降低、聊天機器人無法降低的。

時機可能比頻率更重要。在一項涵蓋孟加拉 11 所大學 80 名運算學生的調查中，20% 的人在嘗試新作業前先打開生成式 AI，他們回報在沒有 AI 時信心較低、抄襲多於先嘗試的同儕。學生在提問前堅持多久，比他們每週使用 AI 幾天更能預測信心與知覺到的技能流失（[[aishy-genai-help-seeking-computing-2026|Aishy 等（2026）]]）。這使作業的最初幾分鐘成為實務上的槓桿點：強制先嘗試或簡短無輔助的檢查點，能保護那個否則提問會變得自動化的時刻。

## 常見誤解

- **「需要協助的學生不會開口。」** 一項在大班大學課程中進行的**預註冊實驗**，透過學術聊天機器人向學生傳訊，發現**家教與補充支持的採用率提高**。輕推改變了行為，因此障礙在於[[prompt-engineering|提示]]，而不是意願。
- **「求助請求都是關於學習。」** **操作性支持需求**讓這個假設變得複雜：在 **4,093 則查詢**中，至少 **20.4% 問的是待交作業的狀態，而不是知識**。求助需求中有五分之一是行政性的。
- **「使用 AI 家教就意味著監控自己的學習。」** 在一項 **98 名九年級學生**使用 GenAI 家教的研究中，互動**以工具性請求為主，幾乎沒有對自身學習的監控或評價**。索取答案並不是這個構念所指的求助行為。
