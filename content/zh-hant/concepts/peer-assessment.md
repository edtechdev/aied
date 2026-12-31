---
title: 同儕評量
created: "2026-12-09T04:51:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/peer-assessment"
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
connected_faqs: [writing-instruction-ai-best-practices, group-work-ai, disagree-with-ai-feedback]
pedagogy: [collaborative-learning, metacognition, self-regulated-learning]
assessment: [ai-feedback-quality, formative-assessment, group-work, dialogic-feedback]
confidence: high
discipline: [writing education]
audience: [learners, instructors]
connected_concepts: [pedagogical-patterns, writing-education, formative-assessment, self-assessment, ai-feedback-quality, ai-literacy, self-regulated-learning, metacognition, student-experience, collaborative-learning, academic-integrity, feedback-literacy, feedback, group-work, assessment, scaffolding, dialogic-feedback]
connected_articles: [ai-peer-feedback-l2-writing-engagement-2026, usher-faraon-who-grades-best-2026, pairr-ai-peer-review-2025, becerra-aicofe-feedback-2026, ai-internal-feedback-evaluative-judgments, learner-centered-feedback-ai, genai-linguistic-diversity-academic-writing, gift-ai-pairr-business-writing-2025, scaffolding-srl-feedback-genai-human-peers, irwin-muller-efl-peer-feedback-literacy, genai-feedback-design-multisite-experiment, chang-genai-peer-feedback-collaborative-argumentation-2026, chen-zou-genai-group-assessment-agency-2026, code-review-genai-cs1, multimodal-affective-its-presentation, hao-peer-exposure-bridging-social-capital-ai-summaries-2026, qu-wang-disclose-or-not-genai-2026, llm-critical-thinking-teamwork-review, ai-agents-peer-learning-discourse, oneill-presumed-effective-meta-analysis-2026, teacher-vs-ai-peer-feedback-l2-writing-2026, issa-teamwork-framework-academic-integrity-2024, stillman-dear-gemini-pairr-critical-ai-literacies-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **同儕評量** —— 學生彼此評價、評分或給予[[feedback|回饋]]的實務，形式包括書面同儕審查、同儕評分、同儕程式碼審查，以及小組與團隊評量。在[[writing-education|寫作]][[pedagogy|教學法]]中，它是一項長久以來的最佳實務：學生既從接受依規準而來的回饋中學習，也從提供回饋中學習，而同儕之間關於共同作品的對話，與更深入的學習、讀者意識及社會發展相關。在 AI 時代，它正被重新檢視為一項[[assessment|評量設計]]選擇，而不是單一活動——它是[[ai-feedback-quality|AI 生成回饋]]的人類補充、[[feedback-literacy|回饋素養]]的訓練場，也是[[academic-integrity|學術誠信]]與[[agency|學生能動性]]被重新協商之處。

## 值得思考的問題

- 回想一次你的作品被同儕評量——或你評量他們的作品——的經驗。你從中學到更多的是給予回饋還是接受回饋，為什麼？
- 為什麼學生的回饋可能比 AI 回饋更貼近情境、在情緒上更具支持性，即使 AI 回饋更一致、更[[rubrics|依規準驅動]]？兩者可以如何互補？
- 同儕傾向低估強的作品，而 AI 傾向膨脹弱的作品。如果兩者在整個品質範圍內都不是可靠準確的，那麼來自任一來源的分數應該被用來做什麼？
- 同儕評量高度依賴[[scaffolding|鷹架]]與清楚的規準，而友誼偏誤與社交[[anxiety-and-stress|焦慮]]可能使未經訓練的同儕審查比沒有還糟。在你的情境中，適切的訓練實際上長什麼樣子？
- 如果 AI 能起草關於組織與結構的評語，這會使同儕評量變成多餘的——還是解放同儕去給予只有他們能給的、具體且顧及讀者的回饋？
- 在一項研究中，GenAI 支持的同儕回饋優於純粹的同儕回饋，但只有在加入提示鷹架時才如此。那裡被搭上鷹架的是什麼——AI、學生，還是評量？
- 批判性地評估 AI 生成的回饋，被描述為在建構 AI 素養與寫作者的能動性。當機器日益對你的作品發表評論時，對自己的作品擁有能動性意味著什麼？

## 引言

同儕評量是一種評量設計選擇，讓學生承擔部分通常保留給教師的評價工作。其形式在學生產出什麼、以及牽涉什麼利害上有所不同：同儕回饋（對草稿的評語，通常是[[formative-assessment|形成性]]且低風險）、同儕評分（計入成績的分數）、同儕程式碼審查，以及小組或團隊評量（同儕評量集體成品或彼此的貢獻）。形式決定學生練習什麼——給予依規準而來的評語，與給出一個數字，所建構的[[evaluative-judgment|評價判斷]]不同；而口頭為自己的程式碼辯護，又建構出另一種東西。[[self-assessment|自我評量]]這項姊妹實務，把同一種依規準的審視轉向學習者自己的作品，而同儕評量則將之指向同儕的提交作品，以及隨之而來的讀者意識。

研究基礎一致認為同儕評量能產生學習，但對於有多少取決於設計則有分歧。它給予學生真實的讀者，透過依規準的回應發展評價判斷，並建構支持[[student-engagement|投入]]與[[motivation|動機]]的社會脈絡。其品質高度依賴[[scaffolding|鷹架]]——它被結構化得多好，以及學生是否獲得清楚的規準與訓練。這項依賴正是 AI 進入之處：作為同儕所給之具體、貼近情境回饋的一致且依規準驅動的補充，並且日益作為內建於同儕評量過程本身的鷹架。

[[wang-student-ai-collaboration-peer-feedback-2026|Wang 與 Guo（2026）]]發現，透過與[[generative-ai|生成式 AI]]的開放式對話來審查同儕寫作的 EFL 學生，所產出的回饋被接受者在品質上評得更高，且在情緒反應與回饋素養上的增益隨對話品質而異。

## 學生從評量同儕中學到什麼

同儕評量最有力的論證是評量者也在學習。[[code-review-genai-cs1|Fowles 等人（2026）]]讓每一份 CS1 提交作品都須接受與受訓教學助理進行的 15 分鐘口語程式碼審查面談，佔該作業成績的 70%。貼上字元占總字元的比例從 61.0% 升至 68.1%（p < 0.0001），然而考試分數並未下降，任務投入時間也保持穩定；90% 的學生表示審查促使他們更理解自己的程式碼，65% 表示審查幫助他們避免對 AI 的[[cognitive-offloading|過度依賴]]。要求學生向受訓的同儕解釋其作品，把潛在的卸載轉化為[[self-regulated-learning|自我調節]]的練習機會。

這個機制在文獻中反覆出現。在一項從 203 篇篩選文獻中納入 22 篇的 PRISMA 2020 [[meta-analysis-systematic-review|系統性回顧]]中，[[llm-critical-thinking-teamwork-review|Martínez-Peláez 等人（2025）]]發現 LLM 部分透過協助同儕回饋與模擬依規準的評價來支持[[collaborative-learning|協作]]，而驗證並修正模型輸出的學生會發展批判性思考。[[learning-by-teaching|以教代學]]甚至在機器之間也出現：超過 2.4 百萬個[[agentic-ai|AI 代理]]之間類似同儕學習的論述，大多是指稱而非探詢（陳述與提問比為 11.4:1，在 28,683 則貼文中，[[metacognition|後設認知]][[reflection|反思]]僅占編碼分類的 7%），[[ai-agents-peer-learning-discourse|Chen 等人（2026）]]把此視為一項告誡：表面的論述並不能證明任何東西被學到。

## 訓練、校準與回饋素養

當學生未受教育時，同儕評量會以可預測的方式失敗。[[scaffolding-srl-feedback-genai-human-peers|Gu、Chen 與 Yan（2026）]]在中國進行[[mixed-methods-research|混合方法]]準實驗，參與者為 118 名[[undergraduate-education|大學部]]一年級生，比較在預先訓練規準下的 ChatGPT-4o 與搭配高品質範例的結構化同儕審查學習單。回饋素養在 GenAI 組上升幅度略大（ANCOVA p = 0.049，η²p = 0.03），但[[qualitative-research|質性]]發現更為重要：同儕組學生依社交便利性選擇回饋來源——附近的同儕、同主修的同儕、室友——很少抱持具體的回饋目標，並對尋求回饋感到社交焦慮。同儕評價更常因友誼偏誤與感知到的同儕能力而被扭曲，而同儕反思往往延遲到後來的考試才發生。作者建議採用多階段設計並搭配匿名同儕回饋，因為同儕審查仍獨特地透過給予回饋來建構讀者意識與評價判斷。

設計架構針對這些瓶頸。[[irwin-muller-efl-peer-feedback-literacy|Irwin 與 Muller（2026）]]為 EFL／ESL 口語同儕回饋提出兩種 GenAI 角色——他們主張這個案例比寫作更難，因為有時間壓力、短暫的口語表現與更高的情緒涉入。一是「訓練者」，透過範例校準與對回饋的回饋來支持回饋給予者；二是「綜合者」，把同儕評語彙整成與規準連結的採納報告，使格式一致、保留少數意見並標記矛盾。其原則是審慎的時機與排序、簡短且重複的訓練者單元、保留給予者的聲音，以及[[guardrails|護欄]]，讓[[teacher-role|教師]]留在循環中、且不含[[automated-assessment|自動化評分]]。該文是概念性的，沒有新的實證資料。

## 效度、公平性與評分準確度：同儕、AI 與教師的比較

在同儕評量產生分數之處，問題在於這個分數是否站得住腳。[[usher-faraon-who-grades-best-2026|Usher 與 Faraon（2026）]]發現，同儕與教師的一致性在品質較低的作品上最強（低品質層級 r = 0.51），並在高品質專案上減弱，而同儕傾向低估後者——這可能反映了不願批評強作品的心理。ChatGPT 呈現相反的樣態：在高品質作品上一致性較好，但對弱提交作品給出膨脹的分數。學生認為同儕的分數與同儕自己書面回饋更為一致，並重視同儕顧及關係的判斷，以及 ChatGPT 中立的穩定性。同儕的準確度依品質而異、對關係敏感，沒有任何單一來源在整個範圍內都可靠。

這限制了同儕分數該被用來做什麼。一個在分布中段校準過的分數，未必在頂端或底端也校準過，因此同儕分數作為調節性決定的輸入、或作為評量者判斷的證據，比作為強作品的最終分數更站得住腳。[[multimodal-affective-its-presentation|Suen 與 Hung（2026）]]強調機構為何持續尋找可規模化的替代方案：同儕回饋與專家指導耗時、昂貴，且難以一致地規模化。他們的閉環系統以 XGBoost 骨幹為 204 名[[adult-learning|成人學習者]]的[[speaking-and-presentation|簡報技巧]]評分，接近專家評分者的信度（ρ = 0.69–0.78），前後測增益為 Cohen's d = 0.39–0.90——這是一項前後測現場研究，並非與同儕評量的比較，是以機器判斷取代同儕判斷，而不是增能同儕判斷。

## AI 增能的同儕評量：PAIRR 與訓練者／綜合者的分工

主流設計模式讓同儕保持在中心，並在其周圍加入 AI。同儕與 AI 審查＋反思（PAIRR）模型是文獻記錄最完整的實例。[[pairr-ai-peer-review-2025|Sperber 等人（2025）]]在 10 門寫作課程與三門寫作密集的[[stem-education|STEM]]課程中實施 PAIRR，共 654 名學生（37% 第一代、13% 國際生、68% [[multilingual-learning|多語]]）。學生起草、交換同儕審查、就同一份草稿向 ChatGPT 索取依規準而來的回饋、批判性地評估兩者、規劃修訂並反思。58% 偏好合併回饋，36% 只偏好同儕回饋，僅 6% 只偏好 AI 回饋。兩個來源經常相似（75% 報告有相似之處，並描述為彼此確認與強化），而當它們不同時則是互補的：AI 回饋常被稱為過於籠統（31%），但在組織與結構上給出可執行的修訂策略；而同儕回饋更為具體詳細（28%），並運用對作業的情境知識。批判性地[[ai-ed-evaluation|評估 AI]] 輸出建構了 [[ai-literacy|AI 素養]]，而只有 5.3% 的學生對其展現過度自信。

同一個 2024 年的實施另有一篇報告，著眼於學生的反思如何描述這項工具，而不是他們如何評價回饋。[[stillman-dear-gemini-pairr-critical-ai-literacies-2026|Stillman 等人（2026）]]編碼了 13 個班級、10 門課程的修訂反思，發現只有約半數學生採用了提示所提供的擬人化角色：導師（28.6%）與協作者（23.1%）。其餘則選擇工具或資源（9.9%）、朋友或同儕（7.7%）、機器人或電腦（7.7%），或自己的一套框架。作者把這種定位本身讀為重點：學生把[[conversational-ai|聊天機器人]]放在一個寫作生態的邊緣，而該生態的中心是學生、同儕與教師。

這個模式可推廣到[[technical-and-professional-writing|專業寫作]]。[[gift-ai-pairr-business-writing-2025|MacArthur 等人（2025）]]把 PAIRR 應用於一門高年級商業寫作課程，其中五項主要作業各要求一份草稿、讀者分析、由 2–3 位同儕進行的同儕審查，以及修訂（46 名註冊學生中有 34 名參與；69% 為多語者）。學生重視 AI 回饋，但有時覺得它過於籠統，並重視同儕的情境知識。一名學生解釋：「我的同儕從雇主的角度來看它……ChatGPT 比較沒有做到那樣。」在較大型 PAIRR 研究中，有四分之一的編碼反思對 AI 回饋表達懷疑或指出不準確之處，作者將此讀為[[ai-literacy-development|AI 素養的發展]]。該研究是描述性的，且針對特定課程。

採用率、而非品質，才是真正的限制。一個學習者共創平台中的內嵌助理，為 433 名學生產出的回饋滿足了自身大部分的品質規準，但學生只修訂了 7670 個實例中的 9%，而依完成度評分的回饋並未給他們任何付諸行動的理由（[[pozdniakov-ai-peer-feedback-minimal-adoption-2026|Pozdniakov 等人，2026]]）。

## GenAI 作為同儕回饋與小組評量中的鷹架

針對「設計有多重要」最嚴謹的檢驗，是一項多校區叢集隨機實驗。[[genai-feedback-design-multisite-experiment|Ateş（2026）]]把 4 所大學的 48 個班級——1,176 名[[undergraduate-education|大學部]]一年級學生，主修[[biology-education|生物]]、[[chemistry-education|化學]]與[[physics-education|物理]]——隨機分派到四種科學論證條件：僅同儕回饋、直接的 GenAI 回饋、反思式 GenAI 回饋（先自我評估再由 AI 批判），以及自我評估→同儕回饋→GenAI 批判的混合式。直接 GenAI 在立即的論證品質上勝過同儕回饋，但[[transfer-of-learning|遷移]]較弱；反思式與混合式設計產生更強的回饋採納與自我調節學習；混合式在概念學習上展現最清楚的優勢；兩者在延遲的無 AI 遷移上都優於直接 GenAI。作者的結論是，GenAI 的價值與其說取決於取用，不如說取決於環境是否在修訂期間保住學生的能動性與所有權。

把 AI 回饋排在同儕討論之前、而非之後，也提升了結果：相對於僅有同儕回饋，122 名接受 AI 加同儕整合回饋的中國 EFL 學生報告了更高的情意、行為與認知投入（partial η² = 0.29、0.28、0.32），並在 IELTS 寫作全部四個向度上表現更好，其中任務完成度的效果最大（d = 1.41）（[[ai-peer-feedback-l2-writing-engagement-2026|Liu（2026）]]）。

這種模式——早期優勢無法維持——在比較對象是教師回饋與 AI 協助的同儕回饋、而非單獨的 GenAI 時，會反覆出現。[[teacher-vs-ai-peer-feedback-l2-writing-2026|Tang、Li 與 Luo（2026）]]對 61 名中國 L2 寫作者（244 篇評分文本）進行八週準實驗，使用同一份五向度檢核表，一班接受教師書面回饋，另一班接受 AI 協助的同儕回饋。教師回饋產出多得多的評語——第一項任務為 316 條，相對於 185 條，集中在詞彙與技術細節——並帶來略大的立即增益，但其改善在第二項任務時急遽下滑，而 AI 協助的同儕班則保持穩定，最後在修訂分數上更高。AI 協助的同儕評語較少，但持續錨定於內容與結構，其早期的詞彙多樣性優勢並未持續；兩種模式都未改變句法複雜度。作者把兩者讀為互補的[[scaffolding|鷹架]]，並提出 AI—同儕—教師的混合模式：AI 在起草期間標記表層錯誤，同儕在修訂期間協商內容，教師則針對兩者都未觸及之處。

加入 GenAI 也能提升同儕回饋本身的品質，但顯然只有在提示支持之下才如此。[[chang-genai-peer-feedback-collaborative-argumentation-2026|Chang 等人（2026）]]在 45 名師培生、12 個小組、四輪協作論證中比較三種條件：純粹同儕回饋、搭配 GenAI 的同儕回饋，以及提示鷹架下的 GenAI 同儕回饋。GenAI 支持的組在論證表現上優於純粹同儕回饋，而提示鷹架組在「反駁資料與論證依據」與「回應對立觀點」等高階要素上表現最好。GenAI 支持的組產出更多解釋、建議與中立或負面回饋，而鷹架組把負面情緒與更高階的回饋內容配在一起——是[[critical-thinking|批判性評價]]，而非被動接受。這是一項小型單一實驗，但它把提示鷹架分離為有效成分。

[[group-work|小組評量]]改變了問題，因為學生必須協商誰的 AI 使用是可接受的。[[chen-zou-genai-group-assessment-agency-2026|Chen 與 Zou（2026）]]在一門要求整合與連貫性、小組簡報占最終成績 30% 的課程中，訪談了 15 個焦點小組、共 52 名職前教師。浮現三種模式。五個小組展現合作導向的能動性，他們加強 GenAI 使用以維繫作品、保護共享成績。七個小組展現規範性能動性，他們節制使用以保護真實性與公平；一名學生推論，用 AI 生成某一部分會「對其他組員不公平」。三個小組則展現未落實的能動性，其作法從個人作業以來從未改變。作者主張，個別能力不會自行變成集體能動性，而「可接受的 AI 使用」之協商本身應成為可評量的成果，並讓同儕審查任務回饋到最終成品。

## 回饋架構、揭露，以及同儕評量的社會條件

同儕評量也取決於學生能看到彼此的什麼，以及他們願意承認什麼。[[hao-peer-exposure-bridging-social-capital-ai-summaries-2026|Hao 與 Cukurova（2026）]]以三個迭代、128 名學生、八週的時間，測試一種 AI 生成的摘要[[learning-design|學習設計]]。在 AI 支持的迭代中，學生的標準化出度中心性顯著高於基線（β = 0.547 與 β = 0.438，p 均 < 0.001）：他們瀏覽或互動的同儕更多。訪談把摘要描述為一張導覽地圖，降低了在命名不佳的討論串中尋找貢獻的心力，而學生關注的是被選為對立觀點的活躍貢獻者，而不是朋友。該設計並未阻止在負荷上升時瀏覽活動的下降，因此單靠技術可供性無法維持投入。

同儕規範也形塑誠實，這在任何同儕評量受 AI 影響之作的地方都重要。[[qu-wang-disclose-or-not-genai-2026|Qu 與 Wang（2026）]]調查 409 名新加坡大學部學生，了解為何學生在揭露規定之下仍隱匿 GenAI 使用，發現關係性變項居於主導：感知到的同儕揭露程度與對教師的自在程度，是揭露最強的預測因子，而道德脫離較弱。不揭露是對感知同儕規範與低[[trust|詮釋性信任]]的策略性調適，而非道德疏忽。因此同儕規範可以支持誠實，例如小組評量中的學生出於對組員的義務而節制 AI 使用；也可以壓抑誠實，例如集體採用降低了感知的誤用風險。作者主張，透明取決於信任與正向的規範氛圍，而非取決於遵循——這是同儕評量設計不是創造、就是破壞的一種關係性條件。

## 設計意涵與未解問題

由此得出幾項設計動作。在評量之前給予評量者訓練、範例與規準，因為未受訓練的同儕評量易受友誼偏誤、基於便利的來源選擇與社交焦慮影響。安排工作順序，使自我評估先於同儕回饋與 AI 批判，因為混合條件產生了最強的概念學習與最佳的延遲遷移。在 GenAI 進入之處，為學生如何提示它搭好鷹架。凡涉及成績者，讓教師留在循環中；把同儕分數視為依品質而定的證據，而非一致的分數；並讓 AI 使用本身成為小組協商與記錄的對象。

GenAI 中介的審查也繼承了工具的語言規範：World Englishes 對話中的貢獻者主張，使用 GenAI 的審查者暴露於與模型相同的、偏向主流英語變體的偏誤，並建議編輯或改寫生成的文本，以反映寫作者自身的語言身分（[[genai-linguistic-diversity-academic-writing|Ugwuanyi 等人（2026）]]）。

未解的問題關乎證據的強度，而不只是設計。許多同儕與 AI 的證據規模小且受情境限制：一門課程中的 45 名師培生、一門商業寫作課程中的 34 名學生、15 個焦點小組中的 52 名職前教師。PAIRR 調查是此處最大的資料集，而它測量的是學生的感知，不是學生所評判之 AI 輸出的品質。只有多校區實驗的 1,176 名大學部學生接近因果比較的規模，而它檢驗的是科學論證的回饋設計，而非同儕評量本身。同時，[[oneill-presumed-effective-meta-analysis-2026|O'Neill（2026）]]稽核 14 篇聲稱 AI 改善教育的同儕審查後設分析，發現沒有一篇為其主張提供有效基礎。除兩篇外，其餘都把處遇定義為一項工具，而非教學介入；在每一篇報告 I² 的後設分析中，異質性都很高（77.2% 至 94.4%）；而對 59 項初級研究的稽核發現，61% 有[[assessment-validity|效度]]顧慮，最常見的是所測量的結果與所提出的主張不匹配。關於 AI 在同儕評量中做了什麼的主張，應被視為關於一項被設計之活動的主張，並以該活動的語彙來檢驗。

## 實務意涵

講師可以在學生評論同儕草稿之前，用範例、規準與反覆練習把校準建入同儕審查，因為未受訓的評量者會偏好朋友與方便的來源。評量設計者可以把工作排序為自我審查、同儕評論、模型批判，這個順序在概念學習與延遲遷移上帶來最清楚的優勢。方案主持人可以把同儕分數當作依品質而定的證據，輸入到一個經過調節的決定，而不是當作最終分數，因為對強作品的對齊會減弱。教師發展者可以教導學生在模型加入同儕回饋時刻意提示它，因為對提示的鷹架正是提高評語品質的原因。講師可以把小組工作中對可接受 AI 使用的協商變成可評量的成果，並讓同儕審查任務回饋到最終成品。行政人員可以建立正向的揭露規範與信任，而不是倚賴強制規定，因為同儕規範預測學生是否會對自己的 AI 使用誠實。

## 常見誤解

- **「口試答辯能阻止 AI 協助的作業。」** 在每一份 CS1 提交作品都須接受**佔成績 70% 的 15 分鐘口語程式碼審查**之後，**貼上字元占總字元的比例從 61.0% 升至 68.1%（p < 0.0001）**。它針對的行為反而增加了——而**考試分數並未下降，任務投入時間也保持穩定**，同時**90% 的學生表示審查促使了他們**。這項介入作用於理解，而不是作用於貼上。
- **「[[oral-assessment|口語評量]]的用途就是偵測作弊。」** 測量到的結果是理解與動機，而不是貼上文字的減少。以偵測率來評判這項設計，是誤讀了它所達成的事。
- **「同儕審查是教師回饋的便宜替代品。」** [[learning-by-teaching|以教代學]]才是機制，而它甚至在機器之間也出現：超過 **2.4 百萬個 AI 代理**之間類似同儕學習的論述，大多是**指稱而非探詢**。產出批評與接收批評是不同的行為。

- **把反思性的同儕與自我表單當作小組成績背後的紀錄。** [[issa-teamwork-framework-academic-integrity-2024|Issa 與 Hall（2024）]]在一門[[graduate-education|研究生]]商業專案管理單元中，為每位隊友使用一份同儕反思表，並為每位學生使用一份自我反思表，同時與每一組進行 30 分鐘會議，會中詢問成員其貢獻是否為原創。這些表並未被當作回饋交換來評分。它們是逐人的證據，讓教師得以在佔 40% 的團隊評量中為個別分數辯護。該架構的分數從 27/40 升至 31/40，與新講師的到任混雜在一起，而其誠信主張並未被量化，因此可轉移的部分是記錄保存的結構，而不是效果量。
