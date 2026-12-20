---
connected_resources: [idstack, lesson-md, master-instructional-design, designing-university-assessment-ai-2027]
title: 評量
created: "2026-12-09T04:44:03-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/assessment"
source_updated: "2026-12-16T12:10:43-05:00"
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
connected_faqs: [redesign-assessment-ai-era, reduce-ai-cheating, course-ai-policy, group-work-ai, asynchronous-online-courses-ai]
type: concept
technology: [generative-ai, learning-analytics]
assessment: [assessment, assessment-validity, automated-assessment, educational-measurement, formative-assessment, process-oriented-assessment, academic-integrity]
level: [higher ed]
page_kind: [evaluation]
confidence: high
methods: [ai-ed-evaluation]
connected_concepts: [learners, pedagogical-partnerships, formative-assessment, automated-assessment, authentic-assessment, assessment-validity, educational-measurement, automated-essay-scoring, automated-question-generation, oral-assessment, summative-assessment, item-response-theory, psychometrically-aware-ai, learning-analytics, feedback, feedback-literacy, academic-integrity, ai-detection, ai-ed-evaluation, eportfolio, speech-and-voice-technologies, peer-assessment]
connected_articles: [multimodal-assessment-literacy-l2-teachers-genai-2026, ai-agents-joyful-assessment-third-space-2026, mccorkle-aligned-genai-course-policy-2025, usher-faraon-who-grades-best-2026, responsible-assessment-ai-era-stanford-2026, beyond-detection-authentic-assessment-ai-2025, coauthorship-integrity-reconceptualizing-assessment-validity-for-the-age-of-gene, competency-based-education-genai-production-2026, genai-assessment-governance, ssaho-ai-academic-integrity-review-2025, bassett-ai-detectors-education-2026, aivaluate-anxiety-assessment-2026, graph-its-adaptive-algorithms-2026, asynchronous-oral-assessment-2026, assessing-student-drive-framework-2025, walton-bearman-assessment-judgment-2025, stamatoulis-genai-use-patterns-2026, luo-dawson-value-judgments-grading-2026, razavi-powers-item-difficulty-llm-2026, pecuchova-automated-grading-open-ended-genai-2026, mesny-innovative-assessment-grading-management-2026, olvet-genai-scoring-open-ended-medical-2026, jukiewicz-chatgpt-teacher-assessment-feedback-2026, computing-assessment-genai-workshop-report-2026, koretsky-genai-stem-assessment-2026, rubrics-genai-process-based-assessment-2026, nerantzi-traffic-light-assessment-genai-2026, zhang-teachers-judge-creativity-genai-2026, foster-ai-assessment-leadership-community-practice-2026, mejia-faculty-ai-use-assessment-tasks-2026, kilby-dialogue-as-assessment-ai-2026, odea-student-ai-interaction-assessment-agency-2026, sanchez-prieto-ai-mediated-agency-language-assessment-2026, valenzuela-ibarra-bottleneck-skills-curricular-design-2026, nedelcu-uml-neural-networks-assessment-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **評量** —— 蒐集並詮釋[[learners|學習者]]知道什麼、能做什麼的證據之過程，以及用以評估學習的方法。[[ai-education|教育中的 AI]] 已從根本上重塑評量：它驅動[[automated-assessment|自動化評分與計分]]、生成並調整評量題目，也在學生可以使用 AI 的情況下，對「評量實際上測量了什麼」提出深層問題。評量是串連[[formative-assessment|形成性評量]]、[[automated-assessment|自動化評分]]、[[assessment-validity|效度]]與[[educational-measurement|教育測量]]的傘形概念。

## 值得思考的問題

- 此處把評量定義為蒐集並詮釋學習者知道什麼、能做什麼的證據。在閱讀之前，你會怎麼完成「一份評量具有效度，如果……」這句話——而如果每位學生都能私下使用 AI 產出作業，你對這個答案的看法會有什麼改變？
- 學生*如何*使用生成式 AI（評價式整合，而非不加批判地走捷徑）能預測表現，而使用的頻率什麼都預測不了。這對「以限制使用來規範 AI」這種常見直覺，說明了什麼？
- 學習者可能交出專業水準的作品，卻無法在沒有工具的情況下重現——這切斷了表現與底層能力之間的推論。你是否遇過某項「能力」被核給一份學生其實無法獨力完成的作業？那揭示了什麼？
- 建設性的問題不是「我們如何阻止學生使用 AI？」，而是「我們如何在貼近他們未來工作的情境中，讓他們能夠深思熟慮地使用 AI？」若以此為目標，你所在領域的評量會長什麼樣子？
- DRIVE 架構主張評量學生對生成式 AI 的[[student-engagement|投入]]品質——而不只是成品——作法是看他們是否策略性地駕馭提示詞，並融入自己的想法。你會看什麼，來區分深刻、反思性的[[student-ai-interaction|AI 互動]]與表面的消費？
- 由 AI 中介的評量正朝向[[oral-assessment|口試]]、作品集與對話式形式多元發展，這些形式降低焦慮，也讓人覺得與專業相關。以你自己的經驗，哪一種評量形式最「抗 AI」——而抗 AI 與教育價值是同一回事嗎？

## 引言

評量之所以在 AI 與教育中居於核心，有兩個原因。第一，AI 本身被用來評量學生——大規模地批改論文、程式碼、簡答與考試。第二，課堂中的 AI 改變了評量能有效測量什麼，因為學生可能使用[[generative-ai|生成式 AI]]產出作業。因此，這個領域同時涵蓋使評量自動化的*工具*，以及 AI 所引發的*效度與誠信*問題。一項涵蓋 72 篇高等教育評量研究的 PRISMA 回顧發現，教育者把生成式 AI 用在整個評量循環——設計評量、練習、評分、學習與回饋的透明化——其中最常被指認的用途是設計評量與提供回饋（[[higher-ed-assessments-genai-systematic-review|Crompton and Burke (2026)]]）。

## AI 如何在評量中使用

- **自動化評量：**[[automated-assessment|以 AI 為基礎的評量]]涵蓋多種形式——選擇題、簡答、論文、程式碼與實作表現評量——透過[[automated-assessment|自動化評分]]、[[automated-essay-scoring|自動化論文評分]]與[[automated-question-generation|自動出題]]來運作。
- **形成性評量：**[[ai-technologies|AI 系統]]大規模生成、驗證並調整形成性評量題目，用以回饋持續進行的教學，而不只是用於[[summative-assessment|總結性]]評量。
- **學習分析與測量：**[[learning-analytics|學習分析]]與[[educational-measurement|教育測量]]把評量資料連結到學習歷程，運用[[item-response-theory|試題反應理論]]、[[knowledge-tracing|知識追蹤]]與[[student-modeling|學生建模]]來詮釋表現。[[razavi-powers-item-difficulty-llm-2026|Razavi and Powers (2026)]] 展示以大型語言模型估計試題難度，作為測量的輸入：在 5,170 道以 Rasch IRT 模型校準的 K-5 數學與閱讀試題中，GPT-4o 的零樣本評分與真實難度呈中度到強相關（數學 r = 0.83，閱讀 r = 0.81），但隨年級而異；而以特徵為基礎的做法（把大型語言模型擷取的特徵輸入樹狀模型）則達到最高 r = 0.87 的相關。該研究為測驗專業人員提供一套實用的七步驟工作流程，同時提醒其在 K-5 數學與閱讀之外的概化性仍不明確。
- **回饋迴路：**AI 評量日益回饋到[[feedback|回饋迴路]]之中，使從評量到學習的循環得以閉合。
- **回報的使用集中在設計一端，在分析一端變薄。**在墨西哥與智利五所大學 25 位教師的探索性調查中，18 位回報在評量中使用 AI：15 位用於規劃或設計活動，15 位用於開發工具，而分析學生回答的只有 5 位（[[mejia-faculty-ai-use-assessment-tasks-2026|Mejía González 等人（2026）]]）。資源開發（12）是最常見的原因，審閱或回饋（5）遠遠落後；在 14 位至少於一個領域排除 AI 的使用者中，有七位提到專業判斷或情境。這些計數描述的是一個非機率樣本，不能當作盛行率，但它們限定了「使用遍及整個評量週期」這項主張，因為詮釋學生回答正是這個群體使用下降之處。
- **評分規準讓判準可重現：**[[rubrics|評分規準]]陳述各個面向與等級描述語，把對一份作品的閱讀轉化為站得住腳的判斷，而它們也正是模型在評分時所讀取的規格。分析式規準把各面向分開，使歧異可被診斷；整體式規準通讀整份作品，速度較快，卻可能掩蓋一項決定性的弱點。由於生成式 AI 能隨時產出流暢的文字，近期的規準研究把對象從成品轉向歷程（[[rubrics-genai-process-based-assessment-2026|Oviedo and Díaz, 2026]]），並把規準的精修視為[[automated-assessment|自動化評量]]信度的一部分（[[zhao-ai-supported-grading-rubric-refinement-2026|Zhao et al., 2026]]）。
- **電子作品集評量：**[[eportfolio|電子作品集]]隨時間彙集學生的作品與[[reflection|反思]]，是一種以歷程為基礎、對 AI 相對穩健的評量形式。生成式 AI 可以協助作品集的*歷程*——生成回饋、[[scaffolding|鷹架]]反思，以及（在適切的[[rubrics|規準設計]]下）支持評分——而作品集對推理軌跡與草稿的重視，則能抵抗 AI 的捏造。[[ni-lam-multiliteracies-ai-portfolio-2026|AI 輔助的作品集評量]]與[[sutama-chatgpt-eportfolio-speaking-2026|ChatGPT + 電子作品集用於 EFL 口說]]顯示，AI 既能提升作品集的體驗，也能提升學習者的[[feedback-literacy|回饋素養]]。
- **開放式評分的信度取決於模型：**[[pecuchova-automated-grading-open-ended-genai-2026|Pecuchova, Benko & Drlik (2025)]] 以兩位專家評分者為基準，針對 1,885 份開放式軟體工程作答，評比了十一種生成式 AI 與句子嵌入模型：只有 GPTo1 達到幾近完美的一致性（Fleiss' Kappa 0.82），而以參考答案為基礎的模型則懲罰了正確但措辭不同的答案。由於 GPTo1 是唯一被認定可在無監督下部署的模型，卻帶有專有 API 成本，作者建議在資源受限的情境中採用混合策略，把先進模型與可負擔的選項或[[human-in-the-loop-ai|人類監督]]搭配。一項遵循 PRISMA 指引、涵蓋 42 篇實證研究（2023–2025）的[[meta-analysis-systematic-review|系統性回顧]]，在整個評分領域印證了這種條件式信度的圖像：大型語言模型在封閉式與簡答題上與人類評分者相當，但在複雜、開放式或主觀的作業上無法完全取代人類判斷，且並未出現一致的評分偏誤——模型有時較寬鬆，有時較嚴格，且往往避開極端分數（[[jukiewicz-chatgpt-teacher-assessment-feedback-2026|Jukiewicz et al., 2026]]）。反覆精修規準可以把大型語言模型的開放式評分推向接近人類的信度，這在高度利害相關的[[medical-education|醫學]]情境中亦然：[[olvet-genai-scoring-open-ended-medical-2026|Olvet et al. (2026)]] 發現，一旦教師依據錯誤型態分析反覆修訂分析式與整體式規準，GPT-4 在四題見習前考題中的三題上與教師評分者達到高度到幾近完美的一致性（加權 kappa 最高 0.94），而剩下的整體式規準題目仍僅有中度一致性（κw = 0.54）——這既顯示人在迴路中的規準工程有其回報，也顯示它在合成性、整體性任務上的限制。
- **AI 輔助的口試與實作評量。**一項[[vocational-education|技職教育]]設計研究把評量從偏重文字的形式，轉向由大型語言模型支持的互動式[[oral-assessment|口試]]：在四個群體中，33 位學習者有 21 位認為語音任務貼近真實，且無人不同意即時[[speaking-and-presentation|口說]]比書面作品集更能反映能力。相同題目的字數在不同群體之間相差五到八倍，另有九位學習者以兩到十三個字作答，且全部正確。該系統在單一筆記型電腦上離線運行，以 Mistral 7B 與 faster-whisper 同時服務多達 12 位學習者，錄音在 90 天後刪除，評分判斷則留給評量人員——這是為面向職場的資格設計[[human-in-the-loop-ai|人在迴路中]]評量的一個實例。（[[ai-supported-oral-assessment-tvet-2026|Adams, 2026]]）

**教師對於生成式 AI 是「用來評量的工具」還是「要防範的對象」，看法分歧。**對 30 位澳洲大學教師的現象學訪談，在評量領域產生了五個類別：把生成式 AI 的產出當作批判的素材（7 位教師）、批判其正確性（3 位）、保護評量免受誤用（8 位）、提升備課效率（8 位），以及迴避（4 位）——33% 以學生為焦點，67% 以教師為焦點（[[ellis-university-teacher-orientations-genai-2027|Ellis et al., 2027]]）。同樣的分歧也重現在課程設計與畢業生素養上，作者將其解讀為同一種取向，而非三個彼此獨立的決定。

## 效度與測量的挑戰

AI 引發根本的[[assessment-validity|效度]]問題：由 AI 評分的評量，測量的是學生的學習，還是[[prompt-engineering|AI 提示]]技巧？學生使用 AI 是否使傳統評量失效？主要挑戰包括：

- **構念效度：**[[competency-based-education-genai-production-2026|關於能力本位教育的研究]]顯示，生成式 AI 已切斷表現與底層能力之間的推論——學習者可能交出專業水準的作品，卻無法在沒有工具的情況下重現。這促使人們重新概念化究竟要評量哪些能力。
- **學生依知覺到的任務真實性調整 AI 使用，而不是依標籤。** 在倫敦兩所大學的十場焦點團體中，學生更願意在他們視為測驗隨機事實的評量上使用 AI，而對要求應用與綜合知識的評量則更為警惕；知覺到的真實性，比形成性／總結性的標籤更重要（[[odea-student-ai-interaction-assessment-agency-2026|O'Dea 等人，2026]]）。
- **重新對齊評量的三頂點架構。**[[koretsky-genai-stem-assessment-2026|Koretsky et al. (2026)]] 把無所不在的生成式 AI 視為效度與能力定義的問題，而非作弊問題，主張評量三角的三個頂點——認知、觀察與詮釋——必須一起重新對齊，而不是逐一修補。
- **共同作者身分與誠信：**[[coauthorship-integrity-reconceptualizing-assessment-validity-for-the-age-of-gene|共同作者誠信]]提出一種新的效度證據來源，當學生交出自己並不理解的 AI 生成內容時，這項證據即遭違反，並探討以對話式「AI Viva」作為回應。
- **心理計量品質：**[[psychometrically-aware-ai|具心理計量意識的 AI]]與[[automated-assessment|具信心意識的評量]]致力於讓 AI 評分保持可靠、無偏且可詮釋。
- **對 AI 評分者的評估：**[[ai-ed-evaluation|AI 教育評估]]提供方法與[[benchmark|基準]]，用以判定自動化評分者是否真的有效——就信度、[[pedagogy|教學法]]與[[equity-in-ai-education|公平性]]而言——而不只看標題式的準確率。
- **AI 與同儕評分的信度取決於品質（2026）：**比較 ChatGPT、同儕與[[teacher-role|教師]]對同一批[[undergraduate-education|大學部]][[group-work|小組專題]]的評分，[[usher-faraon-who-grades-best-2026|Usher & Faraon (2026)]] 顯示與教師評分的一致程度*取決於學生作品的品質*：ChatGPT 對低品質作品的分數膨脹最多，在高品質作品上與教師較為一致；同儕則在較弱的作品上最為一致，卻低估了優秀的專題。這項發現挑戰了「可靠／不可靠」的二分框架，指向條件式信度模型，依任務與表現水準來搭配替代評分者。
- **人類評分本身即負載價值（2026）：**[[luo-dawson-value-judgments-grading-2026|Luo & Dawson (2026)]] 顯示，即使是對生成式 AI 輔助作品的人類評分，也不是中性、依判準而行的行為。對 33 位大學教師的情境式訪談顯示，評分決定受到以人為本（誠實、勤勉）、以能力為本（獨立性、生成式 AI 技能、學科精熟）、以關係為本（信任）與以正義為本（公平、善益）的價值所驅動——這些考量延伸到作業之外，涉及教師對學生的推測。該研究把評量問題從「使用生成式 AI 算不算作弊？」重新定框為「教師的價值判斷如何形塑成績，而這些價值與所欲評量的成果有關嗎？」——凸顯了[[assessment-validity|效度]]，以及關於生成式 AI 使用將如何影響成績的「雙向[[explainable-ai|透明性]]」。

- **成品本身的證據權威，正是效度問題現在所在的位置。** Kilby（2026）主張，從一份完成的文本推論學生的推理，向來只是一種慣例，而 [[generative-ai|生成式 AI]] 移除了支撐這個慣例的條件（[[kilby-dialogue-as-assessment-ai-2026|Kilby，2026]]）。他的替代方案是參與：讓主張在被說出、被反駁、被修改與被應用的過程中，評分者能夠觀察這段交流。

## 誠信與偵測之爭

評量中的 AI 激化了[[academic-integrity|誠信]]的討論。其中一條路線聚焦於[[ai-detection|偵測 AI 生成的文字]]，而日益增多的[[research-methods-aied|研究]]主張，偵測是一種有限、情境性的工具——而非首要策略。[[beyond-detection-authentic-assessment-ai-2025|《超越偵測》]]與[[responsible-assessment-ai-era-stanford-2026|《負責任的評量》]]主張，真實性無法靠查緝而產生；它必須被重新設計，把 AI 定位為被揭露的協作者，並優先重視[[authentic-assessment|真實]]、[[process-oriented-assessment|以歷程為基礎]]的評量，而非監控。**[[walton-bearman-assessment-judgment-2025|Walton et al. (2025)]]** 以證據為此奠基，說明**學生實際上如何判斷**他們在生成式 AI 輔助下的評量歷程：對 26 位學生的捲動回溯訪談揭示了六種判斷事件的譜系——從批判性地評估 AI 的知識、透過 AI 的限制來學習，到不加批判地採納想法、把 AI 的貢獻誤認為自己的。**[[stamatoulis-genai-use-patterns-2026|Stamatoulis et al. (2026)]]** 補上[[quantitative-research|量化]]的對照：在 157 位學生中，生成式 AI *如何*被使用（以評價式整合支持理解，對比低度驗證的捷徑取用）能預測表現，而單純的使用**頻率既不能預測**表現，也不能預測學業[[self-efficacy|自我效能]]。合而觀之，這些研究把評量問題從學生*是否*使用 AI，重新定框為*他們如何判斷、如何形成使用的模式*。

[[bassett-ai-detectors-education-2026|Bassett et al. (2026)]] 走得更遠，主張根本不應使用偵測：其機率性的輸出無法獨立驗證，因為真實世界的文本來源無從得知；而偵測分數——無論單獨使用，或搭配語言標記、風格比對、大型語言模型的判斷，或學生的沉默——都達不到誠信調查所需的「證據優勢」標準。

一項涵蓋 25 篇研究的 PRISMA 回顧補上了偵測之爭所遺漏的風險因素：非英語母語者在以英語寫作遭遇困難時，顯示出高度的誠信違反傾向，因此誠信期待應搭配具體的學術寫作支持，而不只是執法（[[ssaho-ai-academic-integrity-review-2025|Balalle and Pannilage (2025)]]）。

## AI 時代的評量重新設計

評量文獻中的建設性問題，不是「我們如何阻止學生使用 AI？」，而是「我們如何讓他們在貼近其未來工作的情境中深思熟慮地使用 AI？」這把評量重新定框為：

Griffin 與 James 提出同一規則的時間版本：與其決定某項工具是否允許用於某項任務，作業先安排學生在無工具輔助下完成初稿——把[[productive-failure|先嘗試後教學]]的順序套用於工具使用，而非教學——接著是工具的選擇，然後是判斷要採納哪些建議，最後是作者身分確認。他們的分析單位是「一次使用」而非「一項工具」，這把範例與標準答案和聊天機器人歸入同一類，因為一份公開的範例其實提供了學生原本該自行建構的回應；他們會把範例移到初稿之後。此架構屬於提案，尚未經過試驗（[[griffin-silver-platter-productive-struggle-2025|Griffin and James, 2025]]）。

- **真實且以歷程為基礎的任務**，讓 AI 的使用可見並被評量。[[authentic-assessment|真實評量]]——檢視學生在有價值、貼近真實的任務上的表現——是回應 AI 挑戰的主要做法：任何[[llm|大型語言模型]]能可信模擬的任務都會失去效度，因此真實性必須圍繞即時的[[collaborative-learning|協作]]、數位與社會貢獻，以及個人的意義建構來重新設計。這連結到[[zhan-boud-du-authentic-assessment-scoping-review-2025|真實評量的設計架構]]、[[authentic-products-authenticated-processes-2026|真實的成品與經過驗證的歷程]]，以及[[tool-invariant-framework-agentic-ai|不受工具影響的歷程評量]]。
- **以效度證據為基礎的負責任評量設計**（[[responsible-assessment-ai-era-stanford-2026|ASSESSMENT et al., 2026]]）
- **由評量目標推導出的任務層級 AI 許可：**[[mccorkle-aligned-genai-course-policy-2025|McCorkle (2025)]] 展示[[educational-policy-ai|AI 政策]]之前先行的評量設計工作——盤點專案中的每一項任務、指明正在評量什麼、對應哪個目標，並據此逐項允許或禁止 AI（腦力激盪與圖片蒐集允許；撰寫學習目標與投影片設計則不允許）。同樣的對齊練習也可用來檢查評量所支撐的推論，因為它迫使教師說出成績所要保證的表現是什麼（[[assessment-validity|評量效度]]）。
- **超越語言模態的評量：**Jiang et al. (2026) 把[[multimodal|多模態]]評量素養定義為[[language-learning|第二語言]]教師針對能引發語言、視覺、聽覺、手勢與空間等模態回應之任務的知識、價值與能力。一項為期一年、30 位香港英語教師參與的計畫，把評量策略的知識從 5 分制中的 3.13 提升到 4.15（partial η² = 0.571），把支持學生的能力從 3.05 提升到 3.98（0.482），而三個價值子領域則持平。教師自身的經驗為架構增添了兩個面向：在競爭的課程優先事項中維持這項實務，以及批判性地動用生成式 AI（[[multimodal-assessment-literacy-l2-teachers-genai-2026|Jiang et al. (2026)]]）。
- **共同作者身分與揭露**作為評量契約的一部分
- **以歷程為基礎的規準，評的是互動，而非成品。**[[rubrics-genai-process-based-assessment-2026|Oviedo and Díaz (2026)]] 把 Biggs 的 3P 模型讀成三個關鍵的評分面向——人的能動性與批判性監督、與[[prompt-engineering|提示工程]]相連的對話式鷹架，以及扎根於[[academic-integrity|誠信]]與透明性的認知主權——主張一份完成的檔案不再承載「是誰的推理產出了它」的資訊。
- **把產出視為一種能力**——評量學習者指導工具並產出專業水準作品的能力（[[competency-based-education-genai-production-2026|Hughes, 2026]]）
- **評量互動歷程，而不只是成品**——[[assessing-student-drive-framework-2025|DRIVE 架構]]（Directive Reasoning Interaction + Visible Expertise）把學生*與生成式 AI 互動*的品質視為被評量的構念。它透過觀察學生是否策略性地駕馭提示詞（DRI），以及是否在交換過程中整合並發展自己的學科想法（VE），來區分表面的消費與深刻、反思性的互動，並把以歷程為焦點的判準扎根於[[self-directed-learning|自主學習]]與認知投入的理論，其脈絡近似[[icap-framework|ICAP]]階層。這使 DRIVE 成為*由 AI 中介的真實評量*的一個例子——一套用來評量學習者如何與生成式 AI 協作的規準，而不是偵測工具。

上述的重新設計，預設成績的意義仍與工具出現之前相同。Oyelere 與 Kadams 指出當它不再相同時會發生什麼：**評量證據債**，即成績所宣稱的內容與所繳成品所能支持的程度之間累積的落差，而隨著早期成績回饋到進級決定，這個落差會複合放大。他們的補救之道是逐項任務陳述主張：這份成績說學生知道什麼、適用哪些 AI 條件、動用了哪些證據管道。隨之而來的是五條管道——受限表現、歷程來源、可執行驗證、詮釋性辯護、[[transfer-of-learning|遷移]]探測。沒有任何單一管道能獨力證明能力。作者認為證據等效性仍未解決：一份可全程使用 AI 的帶回家專案，與一場受監督的可執行考試，可能指向相同的成果，卻認證不同的構念，因此其成績無從比較。他們最銳利的警告，是關於從行為推論：一場表現不佳的口試辯護，並不是[[shadow-ai|未經授權使用 AI]]的證據（[[oyelere-code-programming-assessment-genai-2026|Oyelere & Kadams, 2026]]）。

這批文獻中有一項提案，超越了「在現行架構內重新設計」的路線。[[ai-agents-joyful-assessment-third-space-2026|El Khoury and Ma (2026)]] 主張，以防範不當行為或偵測 AI 使用為核心的改革，把教育的想像窄化為控制與順從，因而提出**喜悅式評量**：一種安全、情感上能回應、賦權，並支持學生[[agency|能動性]]的評量，其中安全是最關鍵的條件，因為缺少它，情感上的敏銳就變成表演，賦權就變成壓力，能動性就變成風險。他們的框架翻轉了偵測議程——誠信成為設計出學生願意投入之評量的結果，而非起點——並把教師自建的[[agentic-ai|AI 代理]]（自訂 GPT、Gems、Copilot Studio 代理）定位為低風險的演練空間，讓學生在受評之前先練習，並主張由 AI 組織證據、由教師詮釋證據。

顏色標碼是屢屢被提出的替代方案，而某個機構的版本已經走到盡頭。[[nerantzi-traffic-light-assessment-genai-2026|Nerantzi, Palfreyman and Pavlopoulou (2026)]] 重建了一場關於里茲大學架構的座談討論，該架構自 2023 年起在所有學院施行，其中紅色禁止 AI、黃色把規則留給各模組導師、綠色則教導負責任的使用。他們的反對在於範圍：貼在作業上的顏色，回答了工具能否在此使用，卻沒有回答它能否用來理解讀物。2024/25 學年，[[business-education|商學院]]約 85% 的授課模組帶有紅色作業，而校方明訂的目標是把所有評量都轉為綠色，作者因此認為紅綠燈已然過時，應讓位給一個把[[human-in-the-loop-ai|人類判斷]]置於核心的架構。

**成品判準需要歷程證據——而判準在情境之間遷移得很差。**[[zhang-teachers-judge-creativity-genai-2026|Zhang et al. (2026)]] 調查中國與美國的 654 位高等教育教師，了解他們如何判斷生成式 AI 輔助成品中的[[creativity|創造力]]，結論是成品層次的創造力判準應搭配學生實際貢獻了什麼的歷程證據——提示詞、修訂歷程、反思性理由——以免把一份打磨過的成品誤認為學生創造性貢獻的證明。他們的跨文化結果另添一項警示：針對某一群體對新穎性或靈感的加權所調校的規準，未必能乾淨地移植到另一個群體，因此評量判準值得與它們所要評判的研究一樣，接受情境上的檢核。

這批文獻中有一條路線主張，問題本身無法被穩定下來。[[designing-university-assessment-ai-2027|《為 AI 世界設計大學評量》]]收錄十八章，把生成式 AI 視為必須在其中工作的條件，而非待解的謎題。其編者報告了專家在這些條件下提供建議時會發生什麼：提案會被重新表述成不同的問題，因為必須行動的教師承擔了顧問並不共同承擔的後果。該書唯一的多方案實施經驗發現，在每個單元都保證學習會製造出「保證失敗的單點」，因此十個方案只針對最重要的任務提供保證。到 2025 年 12 月，他們已重新設計 18 項評量任務以保證學習，另提出 17 項，並以每方案 50 小時的規模資助這項工作。

## 實務意涵

- **評量與學習不可分割：**好的 AI 評量應在評量學習的同時，也支持學習（[[feedback|形成性回饋]]）。
- **效度必須重新概念化：**當 AI 能產出學生的作業，評量就必須測量歷程、判斷與真實的產出，而不只是成品。
- **自動化必須被嚴格評估：**自動化評分者需要心理計量與[[bias-mitigation|公平性]]的評估，而不只是準確率的宣稱。
- **誠信從偵測轉向設計：**對評量中的 AI 最穩健的回應，是設計出預期、揭露並嚴格檢視 AI 使用的任務。
- **創新的實務可以同時處理多個問題。**[[mesny-innovative-assessment-grading-management-2026|Mesny, Roberge-Maltais & Galy (2026)]] 主張，五項相互強化的實務——[[authentic-assessment|真實評量]]、自我與[[peer-assessment|同儕評量]]、重新評量、[[mastery-learning|標準本位評分]]，以及去分數化（ungrading）——與「促進學習的評量」典範一致，能在生成式 AI 時代對抗傳統、偏重總結性、常模參照評分的危害。這些危害是淺層學習、[[motivation|內在動機]]受損、壓力與焦慮、不公平，以及[[academic-integrity|誠信]]受損。他們發現各領域的採行並不平均——自我與同儕評量居於主流，而聚焦於評分的創新仍屬邊緣——並呼籲教育者更積極、更互惠地投入評量與評分創新，並以漸進實驗與[[governance|機構]]支持為後盾。

- **由 AI 中介的評量正走向多元。**[[aivaluate-anxiety-assessment-2026|AIvaluate]] 顯示，一個以大型語言模型增強的[[conversational-ai|對話式代理]]降低了學生在實作評量期間的[[anxiety-and-stress|焦慮]]；[[asynchronous-oral-assessment-2026|Pentland (2026)]] 發現非同步口試帶來更高的投入，且被認為與專業相關；[[graph-its-adaptive-algorithms-2026|以圖形為基礎的 ITS]] 運用自適應的知識狀態追蹤來回饋評量。


## 近期證據

一份 2026 年的實務紀要描述一個由五位成員組成、為期兩年的「AI 與評量」[[sociocultural-learning|實務社群]]，主張 AI 並未創造出第六種評量角色。它反而把既有的五種角色壓縮成更緊密的迴圈：一個 25 位教師的寫作專案沒能產出原訂的規準，卻產出了教師資源；一個聊天機器人被縮減為年報小幫手；一項教師評議會的數位素養認定案以 53–33 落敗，後來被重新定框為自願性架構。這個案例支持由同儕中介的能力建構，而非等待機構政策。見[[foster-ai-assessment-leadership-community-practice-2026]]。

## 常見誤解

- **「誠信主要是偵測問題。」**對 26 位學生的**捲動回溯訪談**顯示，學生在生成式 AI 輔助下沿著一個**譜系**判斷自己的評量歷程；而在 157 位學生中，生成式 AI *如何*被使用——**以評價式整合支持理解，對比**直接替代——預測了結果。使用的模式比使用本身更能區分學生。
- **「非英語母語者才是作弊風險。」**一項涵蓋 25 篇研究的 **PRISMA 回顧**補上了偵測之爭所遺漏的風險因素：非母語者在語言要求上遭遇困難時，顯示出**高度的誠信違反傾向**。那是被誤讀為誠實問題的語言支持問題。
- **「禁止生成式 AI 的政策就能解決問題。」**學生報告的是判斷的譜系，而非遵循規則的模式，因此一項不觸及學生早已在進行的評價性推理的規則，不會被一致地遵守。
