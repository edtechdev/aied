---
title: 提取、間隔與交錯
created: "2026-12-09T04:58:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/retrieval-spacing-interleaving"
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
pedagogy: [desirable-difficulties, metacognition, self-regulated-learning, mastery-learning, prior-knowledge, transfer-of-learning]
foundations: [cognitive-offloading]
technology: [generative-ai, llm]
assessment: [formative-assessment, assessment]
level: [higher ed, k 12]
audience: [instructors, learners, instructional designers]
page_kind: [synthesis]
confidence: high
connected_concepts: [pedagogical-patterns, desirable-difficulties, cognitive-psychology, prior-knowledge, metacognition, self-regulated-learning, mastery-learning, knowledge-tracing, cognitive-offloading, transfer-of-learning, formative-assessment, productive-failure, learners]
connected_articles: [adaptive-pretesting-retention, memdora-ai-spaced-repetition, llm-interaction-depth-task-quality-recall-2026, rachatasumrit-example-problem-ratio-2026, schuetze-knowledge-tracing-forgetting-2026, bilingual-llm-lecture-companion-srl-2026, student-cheat-sheets-make-or-take, knowloop-confusion-to-consolidation-2026, simulating-learner-task-selection, nie-personavlm-long-term-personalization-2026, learning-to-learn-in-the-age-of-generative-ai-a-scoping-review-and-conceptual-fr, agentic-ai-pedagogical-best-practice-2026, ai-tutor-modality-randomized-field-experiment-2026, pan-chatgpt-prequestions-memory-comprehension-2026, karrar-automating-language-input-investigating-effect-2026]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **提取、間隔與交錯** —— 三項具體的讀書技巧，它們讓練習變得費力，並因此讓所學變得持久。提取練習要求[[learners|學習者]]從記憶中產出答案，而不是辨認答案；間隔把練習分散到不同時間，而不是集中於一次；交錯混合不同題型，而不是把它們分塊集中。它們共享一個特徵：每一項都在練習*期間*降低表現，卻在練習*之後*提高保留——這正是[[transfer-of-learning|表現—學習落差]]的可操作形式。它們是[[cognitive-psychology|認知心理學]]的主力工具，而在[[ai-education|AI 支持的學習]]中，它們正是[[generative-ai|生成式 AI]]最容易抹去的具體行為，因為一個隨問隨答的[[llm|LLM]]移除了提取、壓平了時程表、也抹平了混合。這些是具體的技巧。其背後的原理——Bjork 的努力—學習取捨，以及為何更難的練習會產生更持久的學習——在[[desirable-difficulties|合意困難]]中處理；各項技巧的差異，在於其研究測量了什麼，以及 AI 如何落實或削弱它。

## 值得思考的問題

- 你是否曾反覆重讀某一章，直到覺得熟悉，卻在一週後無法解釋它？重讀實際上給了你什麼？
- 提取練習意味著在查核*之前*先從記憶作答。當 AI 助理只差一次按鍵時，你的讀書常規必須具備什麼條件，那個提取才會仍然發生？
- 間隔重複系統會以學習者不會自己選擇的間隔安排複習。一個讓人覺得不對勁的時程，是特性還是缺陷？
- 交錯混合不同題型，感覺比區塊練習更混亂。如果關於交錯的 AI 證據幾乎不存在，你對採用它應該有多大的信心，又會憑什麼決定？
- [[adaptive-pretesting-retention|Akgun 與 Toker（2026）]]發現，與 AI 自由聊天過的學生分數最差，即使他們的前測表現最好。自由聊天組缺少了什麼，而結構化組擁有什麼？
- [[llm-interaction-depth-task-quality-recall-2026|Tsiligkiris（2026）]]發現更深的 LLM 提問改善了任務品質，卻沒有改善回憶。這對「把流暢度當作學習證據」說明了什麼？

## 引言

提取練習、間隔與交錯通常被一起教、一起引用，因為它們各自被獨立發現，行為卻相似：每一項都犧牲練習*看起來*有多好，換取有多少能留存下來。它們以[[desirable-difficulties|合意困難]]原則的實例出現，但也各自可獨立操作——複習者可以安排間隔、家教可以不給答案、[[curriculum-design|課程]]可以混合題型，而不必援引底層理論。它們的操作性格，正是它們成為[[cognitive-psychology|認知心理學]]與 AI 設計之間自然橋樑的原因，也是以下研究往往報告兩項結果測量而非一項的原因：練習期間的表現，以及延遲之後的保留。

## 測驗效應：提取練習勝過重複閱讀

提取練習——試著回想材料，而非重讀——比額外的研讀更能強化記憶，而這項發現已穩固到可以據以建構，而非重新爭辯。那份學習如何學習的[[meta-analysis-systematic-review|範疇回顧]]把提取練習放在其三層框架的**工具**層（認知與[[metacognition|後設認知]]技能的向度、[[self-regulated-learning|自我調節]]的歷程、以及提取練習等工具），把它定位為學習如何學習中具體、可教導的成分，用來抵衡[[cognitive-offloading|GenAI 過度依賴]]並保護[[agency|學習者能動性]]。

最具資訊量的檢驗是一種分離。[[llm-interaction-depth-task-quality-recall-2026|Tsiligkiris（2026）]]記錄 22 位[[graduate-education|研究生]]在神經經濟學案例任務中逐次提示的[[llm|LLM]]互動，並把*深度*（尋求解釋的「為什麼／如何／解釋」提示所占比例）與數量和節奏分開。深度影響了作品得分（β = 6.27，p = .006），卻不影響學生隨後能立即從記憶中產出多少（β = −0.014，p = .728）；他們的回憶追蹤的是他們原本已知的內容。作者的解讀是：精緻化驅動理解，而提取驅動鞏固——並且在沒有明確提取要求的 LLM 支持學習中，學習者可能體驗到高流暢度，卻幾乎不需要在無協助下提取任何東西。這是一項以「缺席」形式陳述的提取練習發現：機制沒有被啟動，所以保留結果沒有變動。

提取練習不是萬靈丹。[[rachatasumrit-example-problem-ratio-2026|Rachatasumrit、Koedinger 與 Carvalho（2025）]]進行一項 2×2 實驗，95 位參與者，交叉操弄知識內容（逐字事實 vs. 可類化技能，幾何面積教材）與訓練時程。他們測得內容與時程的交互作用（β = 0.41，p = .038，d = 0.38）：在**事實**上，測驗勝過範例；在**技能**上，整合範例的練習勝過測驗。作者也指出，提取練習的增益經常無法延伸到不熟悉的問題。因此，當目標是特定內容的記憶時，提取練習最強；當目標是可類化的技能時，它需要與[[worked-examples|解題範例]]搭配——這也是他們的 AI 設計意涵：[[intelligent-tutoring|智慧型家教]]應依正在學習的知識成分，調整範例與練習的比例。

同樣的邏輯貫穿那項小抄研究：[[student-cheat-sheets-make-or-take|Chen、Sakhnini 與 Istead]]把*製作*小抄視為主動、生成式的讀書策略（選擇、濃縮、組織），而非行政雜務，並把 AI 時代的風險框定為：把這項成品的製作外包出去，因而失去製作過程所提供的後設認知演練。

## 間隔與分散練習

間隔效應——同樣總量的練習，分散到不同時段比集中於一次能產生更持久的學習——是三項技巧中最被演算法化利用的一項，而應用系統正是圍繞它建構。

[[memdora-ai-spaced-repetition|Memdora]] 是把間隔當作工程問題處理最清楚的例子。它把排程建立在 Ebbinghaus 遺忘曲線上，引用「約 **70% 的新學材料在 24 小時內未經複習即被遺忘**」這個數字，並整合 **FSRS-6**，描述為當前最先進的間隔重複演算法。它的論點是：單靠排程並不足夠；既有工具把快閃卡互動化約為單一的二元手勢「翻面並自評」，作者稱之為一種貧乏的模型，未能利用認知科學關於提取練習的證據。因此 Memdora 的貢獻是一套**涵蓋 17 種具認知基礎的互動類型**的分類法，分屬語言、背誦與考試三類，每一種都對應到呈現在卡片上的同儕審查證據。它另外加上一套以努力為基礎的獎勵系統，補償實際的認知投入而非應用程式在場、一套在閱讀當下生成卡片的統一生成流程，以及一個在個別卡片層級報告[[learning-gains|學習成效]]的課堂層。

[[bilingual-llm-lecture-companion-srl-2026|Malhotra（2026）的雙語授課伴侶]]從另一端攻擊那項製作成本：它在瀏覽器中轉錄英語—印地語授課內容，並在裝置上生成快閃卡，為印度教室而建——依 UDISE+ 資料，當地約 54% 的學校有網路存取。

[[adaptive-pretesting-retention|Akgun 與 Toker（2026）]]提供了關於間隔*如何被結構化*最強的實驗證據。在一項 89 位應用統計課程[[undergraduate-education|大學生]]的三組隨機研究中，三組都在為期七週、次數與時機完全相同的間隔時段中練習；差別只在互動結構。自適應間隔提取（G1）達到最高後測分數（M = 78.19）與最高的觀察練習努力（M = 0.85）；固定間隔提取（G2）居次（M = 74.55，努力 0.74）；學習者自主導向、無強制提取的 AI 學習在兩項上均墊底（M = 67.28，努力 0.49）。多變量效果顯著（Wilks' Λ = .664，partial η² = .185），G1 在保留上領先 G3，d = 0.92（p = .003）。在教學上重要的細節是：G1 的代理被設定為*保留不給*：針對[[misconceptions|迷思概念]]的答案相依探測、在表面答案之後要求精緻化、唯有達到充分的概念投入才前進，且直接解答被明確排除在其允許輸出之外。作者自己的解讀是：前測是一項前載的催化劑，而非其效益能在開放式 AI 存取下存活的獨立介入。

一項隨機現場實驗報告，分散於時間而非集中，才是有效的劑量：每週精熟追蹤的是完成的教學輔導週數，而非投入的分鐘數，每多完成一週在 55 分中增加 2.00 分（p = .018）（[[ai-tutor-modality-randomized-field-experiment-2026|Yang、Van Alstyne 與 Dellarocas（2026）]]）。

另有兩項發現，讓間隔做對了什麼、又尚未做對什麼更為清晰。[[schuetze-knowledge-tracing-forgetting-2026|Schuetze、Yan 與 Carvalho（2025）]]把[[knowledge-tracing|知識追蹤]]模型配適到一份六次連續再學習的資料集。BKT、BKT-with-Forgetting 與 Additive Factors Model 在回顧式配適時能重現學習趨勢（AUC 0.74–0.79）。然而在部署中的家教所需要的時間基礎交叉驗證下，它們把未來表現高估約 58%、51% 與 47%，而且**未能捕捉間隔效應**，有時甚至預測出相反的各間隔條件序位。換言之，[[adaptive-learning|自適應系統]]所做的排程決定，可能建立在並未表徵間隔所依賴之效應的模型上。而[[nie-personavlm-long-term-personalization-2026|LLM 學生建模與長期記憶]]直接指出了這項設計缺口：多數家教系統缺乏縱貫記憶，而這種記憶應如何與間隔重複及遺忘曲線互動，仍是未解問題。

### 證據尚未確立的事

兩個應用系統都尚未產出自己的保留證據：Memdora 一文報告相對於傳統間隔重複工具改善了保留，但並未描述支撐該主張的任何延遲間隔結果研究；而雙語授課伴侶——它自動生成快閃卡以移除阻礙實證提取與間隔練習的製作成本，卻把排程簡化為二元的「會了／還在學」評分，而非分級的 SM-2 與 FSRS 演算法——明白表示**尚未進行任何學習成效研究**，只有一份預註冊的研究方案。排程機制的證據，比它理應產生的學習更充分。

## 交錯

交錯——在單次練習中混合題目或題型，而不是依類型分塊——是三項中證據最弱的一項，而這一點應該直說，而不是用篇幅填充。交錯在[[desirable-difficulties|合意困難]]上只作為費力條件清單中的一個實例出現，且沒有任何研究以區塊練習為對照來檢驗交錯操弄。

確實存在的是鄰近的研究，值得仔細區分。[[simulating-learner-task-selection|模擬學習者任務選擇]]把**交錯**與**區塊**建模為[[mastery-learning|精熟學習]][[simulation|模擬]]中八種候選學習者策略中的兩種，與優勢瞄準、弱點瞄準及結果知情規則並列。那裡的發現關於選擇架構而非記憶：某些學習者策略會因為過度練習而系統性延遲進展，而任務選擇的限制修復了適應不良的策略，卻讓交錯、區塊、優勢瞄準與弱點瞄準維持在穩定的過度練習水準。這是交錯作為一種系統可以容納或限制的*可選行為*的證據——不是交錯能改善保留的證據。其餘的提及都是這個詞的無關意義（[[knowloop-confusion-to-consolidation-2026|Fang 等人（2026）]]中交錯的代理階段；幾何[[benchmark|基準]]中交錯的視覺—文字解題軌跡），不應計為交錯證據。

交錯所依據的，是與另兩項技巧相同的理論家族，以及它在[[cognitive-psychology|認知心理學]]文獻中的地位，而不是一項直接研究。把它當作尚未填補的空格。

## AI 如何落實與削弱這些技巧

**落實。** AI 最站得住腳的貢獻是排程與生成，也就是這些技巧中枯燥而無教學趣味的部分。自適應排程在 Memdora 中透過 FSRS-6 落實，也在隨時間估計精熟的知識追蹤架構中落實。自適應*前測*則由 Akgun 與 Toker 的答案相依代理落實——它讀取前次工作階段的表現訊號，在較弱領域提高概念深度，同時在較強領域維持挑戰。自動生成快閃卡與前測則由雙語授課伴侶落實，因為在那裡卡片製作正是阻礙間隔練習的首要成本。[[nie-personavlm-long-term-personalization-2026|縱貫學生記憶]]是能讓上述任一做法跨學期持續的架構，而[[agentic-ai-pedagogical-best-practice-2026|Woollaston 與同僚（2026）]]提供了刻意為之的設計詞彙：刻意摩擦、動態[[scaffolding|鷹架]]、[[human-in-the-loop-ai|人在迴路中]]的監督，以及經過考慮而非最大化的 AI 使用。

**削弱。** 失效模式很具體，且被反覆記錄。[[agentic-ai-pedagogical-best-practice-2026|Woollaston 等人（2026）]]把其六項[[pedagogy|教學]]風險中的第一項命名為先備知識活化：會預先取用並呈現內容的[[agentic-ai|代理]]，**繞過了活化先備知識的提取練習**，於是學習者在收到答案之前從未回想或整合自己已知的內容。[[prior-knowledge|先備知識]]把同樣的繞過風險陳述為[[generative-ai|生成式 AI]]的一般性質，並補上設計上的對策——先活化，再提供。流暢錯覺是學習者這一側的機制：LLM 隨問隨答提供完整、連貫的解釋，因此學習者分配較少努力於內在提取與重建，而整個過程 *感覺*很有生產力，這正是[[llm-interaction-depth-task-quality-recall-2026|Tsiligkiris（2026）]]所測得的分離。三組前測研究以實驗方式說明同一點：可自由使用 AI、且無強制提取的那一組，在學期末保留上表現最差，而各組的互動量並無顯著差異，因此落差是由結構而非學生投入程度所造成。

**保留提取要求。** 證據收斂到為數不多的設計特徵。前測代理的策略最為具體：以設定保留直接解答、探測迷思概念、在表面嘗試後要求精緻化、唯有達到充分的概念投入才前進。Tsiligkiris 建議在 LLM 使用*之後*，透過關閉工具的產出嵌入提取要求——簡答題、憑記憶繪製的概念圖、不使用模型的[[learning-by-teaching|教回來]]解說——並把鷹架與查核分開，讓模型可用於釐清與[[feedback|回饋]]，但不同的檢查點要求獨立回憶。[[knowloop-confusion-to-consolidation-2026|KnowLoop]]在一個已部署系統中展示了教回來的形式：一個同儕代理鷹架反思性的教回來，揭露了學習者無法言說的缺口，而其參與者要求能在釐清與鞏固之間流暢移動，而不是把它們當作嚴格分階段。[[student-cheat-sheets-make-or-take|Chen、Sakhnini 與 Istead]]補上[[assessment|評量]]端版本——重視製作過程而非成品——而[[learning-to-learn-in-the-age-of-generative-ai-a-scoping-review-and-conceptual-fr|Schorr 與同僚（2026）]]把這些工具定位為可學習的技能，能減少過度依賴並支持[[agency|學習者能動性]]。所有這些之下有一項不可協商的條件：必須有某個東西要求學習者產出模型尚未給出的答案。

## 對實務的意涵

教師可以把 AI 學習代理設定為保留直接解答、探測迷思概念、在表面答案後要求精緻化，並唯有在充分的概念投入時才前進。評量設計者可以在 AI 使用之後嵌入關閉工具的提取檢查點，例如簡答、憑記憶繪製的概念圖，或不使用模型的教回來解說。教學設計者可以依知識成分調整範例與練習的比例，對事實使用練習測驗，對可類化的技能使用範例解題。教師可以評分學習輔具的製作過程，而不是成品，把選擇、濃縮與組織留給學生，而不是外包給生成器。師資發展人員可以把這些技巧當作可學習的技能來教，並堅持必須有某個東西要求學生產出模型尚未給出的答案。研究者可以把交錯與分塊對照組相比較，因為目前還沒有直接比較，而它是這批證據基礎中三項技巧裡證據最薄弱的一項。


## 證據薄弱之處

- **樣本小、情境單一。** 前測研究的分析樣本為單一應用統計課程的 89 位大學生，每組 27–34 人；LLM 互動研究 n = 22，採單組設計，無法支持因果主張；教回來研究有 22 位參與者。前測研究的作者指出，需要在不同領域與任務類型間複製，才能推廣。
- **保留間隔短或不存在。** 互動深度研究只測立即回憶，沒有延遲測量，因此其虛無結果是針對短期保留的虛無結果。Memdora 的保留優勢與[[llm-interaction-depth-task-quality-recall-2026|LLM 深度分離]]同樣都沒有被追蹤到間隔文獻所要求的數週長度；前測研究的七週窗口是現有最長的。
- **[[self-report-measures|自我報告]]與代理測量。** 前測研究中的練習努力，是由兩位評分者依[[rubrics|評分規準]]從對話紀錄評分的一項行為指標，作者明確指出這不是內在[[motivation|動機]]狀態的測量；LLM 深度測量是基於關鍵詞的代理，捕捉的是尋求解釋的表面形式，而非其品質。
- **工具與建模的限制。** [[knowledge-tracing|知識追蹤]]模型恰好在間隔決策需要它們的地方失效，而作者把過去的成功歸因於回顧式的全資料集配適，而非貼近部署現實的驗證。雙語伴侶的快閃卡品質未經對照真值驗證，沒有自動化事實查核層，且完全未進行任何成效研究。
- **交錯基本上沒有直接證據。** 不存在區塊對交錯的比較，只有一項模擬，其中交錯是多種可選策略之一。
- **受試族群與內容。** 證據基礎集中在[[higher-ed|高等教育]]、STEM 與統計教材，以及來自幾何與複迴歸內容的事實—技能區分；對[[k-12|K-12]]情境、對[[humanities-education|人文]]與寫作、以及對非西方教室的推廣，並未由這些研究確立。

[[pan-chatgpt-prequestions-memory-comprehension-2026|Pan、Schweppe、Teo、Indrajaya 與 Wenzel（2026）]]把生成式 AI 放到測驗效應的前端：兩個由 ChatGPT 生成的前問題，在閱讀一篇 675 字的文本之前先作答。在四項分別有 90、128、153 與 157 位成人的實驗中，前問題優於單純閱讀（練習過的問題 d = 1.12，未練習的問題 d = 0.78），並與人類生成的問題相當。學習者幾乎從未答對——實驗 1 的準確率為 0.056——卻仍學得更多，這正是前測效應的特徵。遷移隨距離衰減：受測問題優於未受測的同來源問題（d = 0.46），後者又優於未受測的不同來源問題（d = 0.32）。[[automated-question-generation|問題生成]]變便宜了；提取仍然不可省略。

## 常見誤解

**「更好的 AI 提問會產生更好的保留。」** 它產生更好的作品。[[llm-interaction-depth-task-quality-recall-2026|Tsiligkiris（2026）]]發現更深的 LLM 提問改善了獨立評分的任務品質（**β = 6.27，p = .006**），卻與立即後測回憶呈**虛無關聯（β = −0.014，p = .728）**，回憶增益反而由基線知識驅動。成品的品質與記憶的持久性是不同的結果，而更好的對話移動了前者，卻沒有移動後者。

**「有一種最佳的練習格式。」** 格式取決於正在學什麼。一項內容—處理交互作用（**β = 0.41，p = .038，d = 0.38**）顯示**純練習測驗對事實產生較高增益**，而**整合範例的練習對技能產生較高增益**。對所有內容都開提取練習，或對所有內容都開解題範例，會把一半的材料搞錯。

**「提取練習就是小考，而任何小考都算數。」** 機制是從記憶中產出答案，而不是辨認答案，這就是為什麼選擇題辨認任務是同一活動的較弱版本。一個生成無盡辨認題的 AI，產出的是名稱正確、機制錯誤的活動。

**「AI 能忠實地交付這些技巧，因為它們被界定得很清楚。」** 它也能悄悄地擊敗它們。間隔要求系統保留它最有能力隨問隨答提供的材料，而提取要求它不要作答——因此技巧的效力取決於一些限制，而一個順從的助理沒有誘因去施加這些限制。
