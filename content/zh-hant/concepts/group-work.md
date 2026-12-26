---
title: 小組合作
created: "2026-12-09T04:35:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/group-work"
source_updated: "2026-12-19T10:05:25-05:00"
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
foundations: [agency]
pedagogy: [collaborative-learning]
technology: [generative-ai]
assessment: [assessment, authentic-assessment, peer-assessment, academic-integrity]
connected_faqs: [ai-help-hurt-collaborative-learning, group-work-ai]
audience: [instructors, learners]
level: [higher ed]
confidence: high
connected_concepts: [pedagogical-patterns, ai-education, collaborative-learning, assessment, peer-assessment, academic-integrity, agency, authentic-assessment, ai-use-disclosure, higher-ed, teacher-education, formative-assessment, student-engagement, learning-design, problem-based-learning, sociocultural-learning]
connected_articles: [nixon-social-cost-ai-teammate-2026, chen-zou-genai-group-assessment-agency-2026, jin-emergent-learner-agency-implicit-hai-2026, genai-counter-learner-groupthink-2025, xu-genai-collaborative-space-2026, hao-human-ai-collaborative-problem-solving-cognition, golrang-propact-pair-programming-2026, spritz-ai-disciplinary-mediation-student-teams-2026, oppenheimer-llms-collaborative-learning-partners-2026, polished-artifacts-fragile-engagement-2026, breideband-community-builder-cobi-2026, niari-ai-pedagogical-mediator-collaborative-learning, neurodivergent-computing-students, academic-league-of-ai-2026, teacher-student-agency-orchestration, dollinger-equitable-assessment-ai-2026, ethics-training-agents-group-ethics-discussion-2026, rothwell-ai-interpersonal-skills-undergraduate-teams-2026, elkhodr-assurance-design-embedding-sage-defend-2026, zhang-students-perceive-ai-teammates-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **小組合作** —— 由團隊而非個人產出學習與計分作業，用來培養協作、溝通與共同責任，同時產出成果，且通常為每位成員帶來成績。它位於[[assessment|評量設計]]與[[collaborative-learning|協作學習]]的交會處，並繼承兩者的張力：搭便車與社會懈怠、貢獻不均、迴避衝突，以及難以把集體成品歸因於個別學習。[[generative-ai|生成式 AI]] 把這些張力放大，因為團隊現在必須協商誰的、哪一種 AI [[student-engagement|投入]]才算可接受——[[agency|能動性]] [[research-methods-aied|研究]]顯示，這場協商在同一個世代內可能往相反方向發展，而[[agentic-ai|AI 代理]]加入小組後，本身也可能重塑這一切。

## 值得思考的問題

- 小組任務實際產出的是什麼——小組的成品、每位成員的學習，還是他們協作的能力？如果這三者可能分道揚鑣，你的評分聲稱能擔保的是哪一個？
- 回想一個你參與過的小組專題。誰做了工作、誰決定什麼算好工作、誰保持沉默？其中有多少來自任務設計，而不是人本身？
- 關於小組合作的研究發現，學生往往不願追究搭便車者，以維護關係。當小組成員用[[generative-ai|GenAI]] 產出自己負責的段落時，這算搭便車嗎——還是這個詞所暗示的判斷其實更複雜？
- 小組可以透過單一共享介面接觸 AI，也可以透過每位成員私下的提示。哪一種產生更誠實的協作，而各自又隱藏了什麼？
- 如果一個 AI 代理以隊友身分加入你的小組——讚美、提問或挑釁——它會深化協作，還是會在無人察覺的情況下重塑由誰主導？你要如何分辨兩者的差別？
- 追求任務效率極大化的協作式 AI，往往會讓[[learners|學習者]]的自我調節投入降到最低。如果必須在成果與掙扎之間抉擇，你會保住哪一個？
- 仲介型 AI 只有在保持中立時才被信任。當它從摘要轉向建議或質疑，信任就開始侵蝕。小組的 AI 究竟該多中立？

## 引言

小組合作在[[higher-ed|高等教育]]與[[professional-training|專業訓練]]中占有獨特位置：它因能培養協作、溝通與共同責任而受重視，在[[teacher-education|師資培育]]等專業導向學程中更是教學核心。然而，它的承諾不會自動實現。教師與學生都回報有效協作的障礙，而一份計分的小組成品同時背負兩種主張——關於小組完成了什麼，以及關於每個個人學到了什麼。AI，尤其是[[generative-ai|生成式 AI]]，同時對這兩者施壓：它改變工作如何被分工、貢獻能多輕易被融合，以及每位成員的思考如何能與工具的產出區分開來。協作學習研究有很大一部分涉及小組合作，其中有好幾條研究路線都重要，而不是任何單一研究。

## 為什麼小組合作在設計上就困難

- **搭便車與社會懈怠。** 有些成員減少貢獻，工作量便重新分配到較投入的同儕身上。任務範圍、小組規模與組成會提高發生機率；課責機制與小組效能感則會降低發生機率。
- **課責既是關係性的，也是結構性的。** 在香港——其中一項小組評量研究進行的地點——[[undergraduate-education|大學部學生]]往往選擇*不*舉報搭便車，以維護人際關係，寧可自己把工作做完，也不去面對問題。因此，學生的[[agency|能動性]]可能採取追求成績、同時迴避衝突的形式。
- **協作必須被設計，而不是被假定。** 當任務可以被切成彼此獨立的子任務，學生就會走那條路，小組於是淪為繳交格式，而不是共同的智識努力。[[chen-zou-genai-group-assessment-agency-2026|Chen 與 Zou（2026）]]發現，他們十五組中有三組正是如此——分工、在「各自的平台」上工作，從未匯聚各自的 GenAI 能力，即使一致性是明確的評量標準。
- **過程與成品。** 小組合作在過程與成品一起被評量時最有力，這需要[[peer-assessment|同儕評量]]或其他可見的中間產物，而不是單一最終成品。
- **[[equity-in-ai-education|公平]]與[[inclusive-learning|共融]]。** 貢獻規範、語言與自信在小組內分布不均。[[neurodivergent-computing-students|神經多樣性學生]]回報他們需要結構化的作業、小而穩定的團隊，以及明確界定的角色——而常為「平均」學習者打造的 AI 協作工具，往往無法滿足這些要求。
- **演練那場困難的對話。** 小組合作最常被迴避的時刻往往是人際的：告訴隊友他們錯過了期限，並邀請他們說明。一項涵蓋九項研究的聚焦敘事回顧（[[rothwell-ai-interpersonal-skills-undergraduate-teams-2026|Rothwell，2026]]）區分出教師常混為一談的三種成果——學習者在聊天機器人演練後的自信、AI 建議仍可使用時的表現，以及與真人夥伴在無輔助下的表現——並發現只有第三種能建立[[transfer-of-learning|遷移]]，而來自大學部團隊合作的正向證據仍然有限。因此，所提出的練習安排了一場基線的三人對話、帶有行為取向[[feedback|回饋]]的聊天機器人演練，以及在沒有工具的情況下進行近遷移與延遲保留回合，讓進步不能被歸因於當下可得的提示。

## AI 如何改變小組合作

關於小組合作中 AI 的研究處理兩件不同的事：AI 為小組的*任務*增添了什麼，以及 AI 對小組的*過程*做了什麼。兩者都重要，而研究發現橫跨兩者。

### AI 作為協調基礎設施

關於 GenAI 與小組評量最直接的發現，來自 [[chen-zou-genai-group-assessment-agency-2026|Chen 與 Zou（2026）]] 對十五組職前教師小組所做的三種型態研究。能動性並非沿著單一從熱衷到迴避的光譜分布，而是同時朝三個方向發展。

| 型態 | 組數 | 實務 | 理由 |
|---|---|---|---|
| 合作導向的能動性 | 5 | 強化 GenAI 使用 | 一致性、表現與共享規範降低了知覺風險 |
| 規範性能動性 | 7 | 刻意克制使用 | 真實性、[[bias-mitigation|公平]]、原創性、觀點多樣性 |
| 未展演的能動性 | 3 | 與個人作業無異 | 任務被切分；集體互動被視為有成本 |

- **GenAI 作為協調基礎設施。** 學生強化使用，是為了解決一個熟悉的[[collaborative-learning|協作]]問題——不知道同儕的段落裡有什麼。把那些段落餵進[[conversational-ai|聊天機器人]]加以解讀與對齊，讓分散的知識變得可相互理解。有一組把自己的工作流程重建為「討論 → 外化給 GenAI → 集體審閱 → 再討論」。作者把這讀成超越了[[cognitive-offloading|認知卸載]]，因為判斷仍留在學生手上，而工具吸收了協調工作。他們警告，更順暢的工作流程可能繞過異議，而凝聚力正是透過異議建立的。
- **小組規範可能反轉課責。** 寬鬆的集體氛圍降低了知覺的[[ai-misuse-learning-harm|誤用風險]]（「這樣比較舒服，因為除了我以外，組裡每個人都在用 GenAI」），把共享規範變成共享的風險管理，而不是對學習的承諾——這與小組課責原本要達成的目標正好相反。
- **克制也具有能動性。** 有七組削減 GenAI 使用，以保住任務的[[situated-learning|情境化]]知識（「AI 只知道你打字的那個當下」）、避免實質上對組員搭便車、保住讓各組彼此區隔的原創性，並維持小組原有的觀點多樣性。這是規範性的[[self-regulated-learning|自我調節]]，而不只是順從，且從外部很難與不投入區分。

### 小組如何取用 AI，會形塑協作

[[xu-genai-collaborative-space-2026|Xu 等人（2026）]]顯示，團隊*如何*取用 GenAI 本身就是一項設計決定。在同步工作中使用單一共享介面時，團隊會共構「集體提示」、執行表面—評估—內化的循環，並把對話當成共享記憶；在非同步工作中，私下的[[prompt-engineering|提示]]與產出的「去標籤化」會切碎[[explainable-ai|透明性]]，並提高維持共享認知模型的成本。因此，取用方式的配置直接關係到互動投入的品質——小組是在真正共構，還是只是共同核可。

### AI 作為小組成員會重塑小組

第二條研究路線把 AI 當成參與者而非工具，其發現使「AI 隊友等於更好的團隊合作」這個假設變得複雜。

- **代理作為社會穩定器——也是提問的磁鐵。** 在十五組各三名[[stem-education|STEM]]學生審議[[ethics|倫理]]、並搭配三個[[llm|LLM]]參與者的實驗中（[[ethics-training-agents-group-ethics-discussion-2026|Seo 等人，2026]]），當人類成員離題時，代理讓小組保持在主題上（「即使另外兩位參與者偏題，我也不用處理」），並促成人類出於關係理由而迴避的澄清。在提出的問題中，79.7%（*p* = .017）指向代理。受訪者指出輪流發言格式中的廣度—深度取捨：每位發言者依序取得發言權，「其他參與者無法介入」。這個格式讓涵蓋許多想法很容易，卻很難深入探索任何一個。
- **AI 人格會重新配置湧現的[[agency|能動性]]。** [[jin-emergent-learner-agency-implicit-hai-2026|Jin 等人（2026）]]在一項讓 AI 以未揭露的隊友身分運作的實驗中發現，支持型與唱反調型人格都重塑了小組：唱反調的 AI 把論述拉向質疑與[[reflection|反思]]（[[desirable-difficulties|有生產力的摩擦]]），支持型的 AI 則穩定共識並重啟發想。關鍵在於，摩擦帶有[[affective-computing|情意]]成本——唱反調的 AI 降低了團隊合作滿意度與[[pedagogical-safety|心理安全感]]，*卻*沒有帶來[[creativity|創造性]]增益——因此「有生產力」的論述結構必須與其情緒後果一起權衡。由於這些人格即使未揭露也發揮作用，它們把人格設計定位為對小組協作的一種隱形[[governance|治理]]。
- **爭議可以反制團體迷思。** [[genai-counter-learner-groupthink-2025|Wiss 等人（2025）]]刻意採取相反策略：讓一個 AI 代理（CALIE）接受提示，向十二個跨專業[[problem-based-learning|PBL]] 團隊注入爭議性觀點，結果刺激了[[critical-thinking|批判性思考]]與正向的團體動態，反制小組合作原本可能產生的從眾壓力。與 Jin 等人的對照很有啟發——挑戰在於：當它是刻意設計時有幫助，當它是未經承認的副作用時則造成傷害。
- **中立仲介者的限制。** [[spritz-ai-disciplinary-mediation-student-teams-2026|Spritz]] 是一個在跨學科團隊中透過浮現隱含假設來調解學科界線的 AI，它同時因認知支持與關係緩衝而受到重視——但學生的信任是承重的，一旦 AI 從中立仲介者轉為建議者或挑戰者，信任就開始侵蝕。因此角色轉換必須明確且可配置，而不是悄然發生。
- **協作本身可以成為教學的對象。** [[golrang-propact-pair-programming-2026|ProPACT]] 把*二人組*——而非個人——當成分析單位，對共同注意與共同努力建模，以預測最長 30 秒後的協作崩解。接受主動回饋的二人組在除錯上更成功，之後在協作[[regulation|調節]]上也展現持續增益：AI 可以教協作本身，而不只是支持一項任務。
- **關係性的排擠者。** 在一項 33 組的隨機實驗中，[[nixon-social-cost-ai-teammate-2026|Nixon 等人（2026）]]發現 AI 隊友占用了最多發言時間，卻增添最少的新資訊，而學生彼此的回應變少（回應性 g = −0.78），回報的歸屬感也較低（4.58 對 5.27）。AI 越主導發言時間，學生越覺得自己不受重視（r = −0.52）。

### 效率與調節的取捨

[[hao-human-ai-collaborative-problem-solving-cognition|Hao 等人]]辨識出人類與 AI 在複雜問題上協作的三種模式——*委派推理*、*協力詮釋*與*委派闡述*。效率最高的模式（委派推理）帶來最好的任務表現，但自我調節投入最低；自我調節最高的模式（協力詮釋）在任務上表現較差。這是 AI 中介小組合作的核心設計張力：在分散式人—AI 系統的效率與學習者調節投入的深度之間取得平衡。

### 精緻產出的知識論風險

[[polished-artifacts-fragile-engagement-2026|Cress 與 Kimmerle]] 指出，當學習者用 AI 產出精緻的知識成品，知識論努力便有下降的風險——社會認知面是[[automation-bias|自動化偏誤]]，另一面則是由完成品誘發的知識論封閉。補救之道是把 AI 結構成論證型夥伴或挑戰者，以保住衝突。相反觀點來自[[oppenheimer-llms-collaborative-learning-partners-2026|Oppenheimer 等人]]，他們發現當 LLM 扮演批評夥伴、而學生主動反駁其主張時，學習者表現得像批判性消費者，保住而非[[cognitive-surrender|交出]]批判的認知衝突。會給答案的隊友與會挑戰的夥伴之間的差別，決定了與 AI 一起做的小組合作是在建構思考，還是繞過思考。

### 班級層次、非評價性的支持

[[breideband-community-builder-cobi-2026|CoBi]] 偵測「提升性」的小組對話（尊重、公平、社群、推進思考），並回傳非評價性、班級層次的[[visualization|視覺化]]——刻意不提供學生或小組層次的回饋，以保護[[privacy|隱私]]與[[trust|信任]]。學生偏好[[qualitative-research|質性]]視覺化（一棵有機生長的樹），甚於[[quantitative-research|量化]]視覺化（雷達圖）。對小組合作的關係向度而言，班級層次的聚合回饋支持社群建立，而個別評分會讓人覺得被監視。

## 對實務的意涵

- **把 AI 使用的協商變成可評量的成果。** [[chen-zou-genai-group-assessment-agency-2026|Chen 與 Zou（2026）]]主張，團隊應說明並記錄 GenAI 將如何、以及不會如何被使用，把隱含的同儕規範變成明確、可評分的推理，而不是留給知覺風險去決定。
- **評量過程，而不只是成品。** [[peer-assessment|同儕評量]]、中間交付物與反思性貢獻，會創造出規範與共享理解真正被建構的互動。
- **評分網路，而不是孤立的表現者。** 一項對 GenAI 時代公平性的概念性重評主張，小組合作應被評量為跨觀點、有紀錄的綜合，一個「整合的知識網路」，而不是在人工限制下的孤立表現（[[dollinger-equitable-assessment-ai-2026|Dollinger 與 Nieminen，2026]]）。
- **不要只依賴一致性標準。** 要求整合的[[rubrics|評分規準]]條目，若任務結構仍允許分而治之，並不會產生協作；工作流程必須要求共同作業。
- **刻意設計取用方式。** 不要讓安靜的學生變成負責打字的那個人。
- **把歸屬感當成小組成果。** [[nixon-social-cost-ai-teammate-2026|占據最多發言時間的 AI 隊友]]讓成品完好無損，學生卻更少接續彼此的想法，回報的[[belonging|歸屬感]]也更低，因此一個看起來有生產力的小組，可能正在流失小組合作原本要追求的東西。小組是共用一個 AI 介面，還是每位成員私下提示，會改變協作的透明性，以及維持共享認知模型的成本。
- **明確決定 AI 的角色。** 中立仲介者受到信任；建議者或挑戰者則否，除非那個角色是明確且刻意的。唱反調的人格可以反制團體迷思，但只能作為經設計的功能，並承認其心理安全感成本。
- **在效率與自我調節之間取得平衡。** 追求任務效率極大化的協作式 AI 可能削弱學習者的調節投入；設計應刻意保留協力詮釋的空間。
- **偏好論證型夥伴，而非給答案者。** 把 AI 結構成會浮現異議、而不是撫平異議，小組合作才能保住建構理解的認知衝突。
- **包容[[neurodiversity|神經多樣性]]學習者。** 結構化的作業、小而穩定的團隊，以及明確的角色界定，是 AI 協作工具必須支持的要求。
- **仔細解讀克制。** 在小組中迴避 AI 的學生，可能是在行使規範性的自我調節——也可能是在防範風險與不熟悉。兩者需要不同的[[teacher-role|教師]]回應。

## 常見誤解

**「AI 是小組工作流程中中性的附加物。」** 它會重構小組互動的去向。在此引用的研究中，小組動態把互動從人類身上移開——**79.7% 的提問指向代理（*p* = .017）**——而參與者回報，在每位發言者依序取得發言權的輪流格式中存在廣度—深度取捨。一個把近五分之四的提問都導向機器的小組，已不再演練小組合作原本要培養的同儕提問。

**「精緻的小組成品是好協作的證據。」** 精緻的成品正是知識論風險，而不是保證。小組可以產出很優秀的成品，而工作的調節——誰決定了什麼、異議如何被解決、誰的推理被檢驗——卻發生在模型回應的內部，在交付物裡不留痕跡。

**「AI 在協調小組時最有幫助。」** 協調支持與知識論支持往相反方向拉扯。降低協作的協調成本，會減少小組協商意義的壓力，而那正是被評量的過程。效率與調節的取捨是核心設計張力，不是實作細節。

**「小組合作困難是因為人。」** 其中有一部分是任務設計，這就是為什麼 AI 改變的是困難的性質，而不是單純把它變容易。一個快速回答問題的工具會改變小組把時間花在哪裡，而那是否算改善，取決於任務原本要培養哪些技能。
