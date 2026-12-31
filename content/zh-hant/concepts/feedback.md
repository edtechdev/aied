---
title: 回饋
created: "2026-12-09T03:26:58-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/feedback"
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
connected_resources: [clarity, pedagogical-promptbook, snorkl]
type: concept
assessment: [ai-feedback-quality, assessment, automated-assessment, feedback, feedback-literacy, formative-assessment, peer-assessment, dialogic-feedback, feedback-uptake, evaluative-judgment]
connected_faqs: [developing-ai-tutor, ai-feedback-at-scale, check-learning-after-ai-feedback]
connected_podcasts: [correct-answer-trap]
connected_videos: [ai-in-the-feedback-loop]
confidence: high
connected_concepts: [pedagogical-patterns, eportfolio, ai-feedback-quality, feedback-literacy, formative-assessment, summative-assessment, peer-assessment, self-assessment, automated-assessment, assessment, authentic-assessment, assessment-validity, self-regulated-learning, ai-literacy, scaffolding, writing-education, reflection, dialogic-feedback, feedback-uptake, evaluative-judgment]
connected_articles: [morris-same-feedback-different-source-2026, meyer-teacher-ai-feedback-writing-2026, liu-ai-feedback-motivational-pathways-2026, lu-ai-mediated-feedback-feedbackwriter-rct-2026, guberman-control-or-support-grading-2026, humburg-scistory-ai-supported-inquiry-science-learning-games-2025, jansen-argumentative-writing-feedback-receptivity-2026, ai-agents-joyful-assessment-third-space-2026, student-perspectives-ai-writing-grading-2026, usher-faraon-who-grades-best-2026, layer-sensitive-cognitive-offloading-writing-2026, farrokhnia-genai-feedback-student-revisions-2026, yilmaz-genai-feedback-srl-online-higher-ed-2026, chang-genai-peer-feedback-collaborative-argumentation-2026, luo-eaton-ai-student-feedback-ethics-2026, metacognitive-training-optimal-cognitive-offloading-2026, liu-deris-ai-feedback-literacy-uptake, mendoza-ai-feedback-feedback-literacy-srl, rethinking-ai-writing-feedback-literacy, jin-genai-learning-analytics-feedback-literacy, irwin-muller-efl-peer-feedback-literacy, ai-generated-feedback-higher-ed, care-full-feedback-genai, ai-feedback-ecosystem-higher-education-2026, learner-centered-feedback-ai, genai-feedback-design-multisite-experiment, ai-feedback-critical-thinking-writing-2026, richmond-nicholls-genai-psych-feedback-ai-literacies, zhao-learnlens-feedback-educators-loop, sequenced-ai-feedback-learning, becerra-aicofe-feedback-2026, automated-formative-assessments-a-level-sciences, fenton-oral-exams-ai-authentic-assessment-2025, marked-pedagogies-linguistic-bias-writing-feedback, shap-llm-rationales-teaching-quality-assessment, llm-adaptive-programming-error-explanations-2026, student-perceptions-ai-study-productivity-2026, yasar-llms-iterative-pedagogical-design-2026, gpt4-feedback-student-activation-2026, reddig-maclellan-personalized-feedback-llm-2026, yin-arthur-ai-teaching-assistant-engineering-econ-2026, mesny-innovative-assessment-grading-management-2026, jukiewicz-chatgpt-teacher-assessment-feedback-2026, tripartite-feedback-framework-ai-assessment-2026, structured-reflection-ai-explanatory-feedback-2026, bounded-reliance-ai-writing-feedback-2026, pivot-generative-video-tutors-stem-2026, llm-feedback-focus-adaptivity-student-writing-2026, nlp-student-evaluation-teaching-scoping-review-2026, nazaretsky-feedback-source-bias-2025, ai-powered-writing-feedback-awe-review-2026, zhao-ji-appraisal-human-ai-revisions-2026, xu-automated-feedback-tutor-training-2025, etq-ai-conversational-teacher-training-2026, assessment-feedback-trilemma-model-2026, porcaro-ai-grading-benchmark-2026, liu-ai-generated-teacher-feedback-writing-motivation-rct-2026, xian-process-visualization-feedback-news-translation-2026, zhang-genai-l2-learning-meta-analysis-2026, wang-human-ai-vs-teacher-collaboration-instructional-design-2026, mejeh-fromm-srl-adaptive-learning-feedback-2026, leppla-smokechem-ai-peer-feedback-argumentation-2026, elkhodr-eliciting-student-authority-over-feedback-2026, shafiee-rad-effects-dialogic-monologic-non-feedback-2026, xiangming-interplay-effects-feedback-individual-differences-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **回饋** —— 提供給學習者、關於其表現或理解的資訊，目的在於縮小目前表現與期望表現之間的落差。在[[ai-education|教育中的 AI]] 中，回饋已成為核心且快速轉變的主題：[[ai-technologies|AI 系統]]如今會生成回饋、傳遞回饋，甚至教學生如何使用回饋，重塑了回饋歷程的每一個階段。

## 值得思考的問題

- 回饋常被想像成遞交給學習者的資訊，但[[research-methods-aied|研究]]主張，唯有當學習者理解它並據以行動時，它才「算得上」回饋。如果回饋是一段關係而不是一則訊息，那麼我們傳遞回饋的方式該有什麼改變？
- 學生認為回饋來自 AI 還是來自人，會改變他們從中學到多少。你認為為什麼*來源*如此重要——這對你所處脈絡中的 AI 生成回饋意味著什麼？
- 立即回饋可能是個陷阱：「正確答案陷阱」顯示，只是照抄訂正的學生學得更少。即時回饋何時有幫助，何時又會短路它原本要支持的那個學習？
- 研究甚至發現，一套設計良好、旨在建立自主性的回饋序列——先鼓勵、再提示、最後給答案——反而*損害*了學習，儘管它提升了[[student-engagement|投入]]。如果學生對讓自己學得更少的回饋感覺良好，我們該最佳化什麼？
- 回饋被描述成一個由若干部分組成的系統：回饋循環、提供的品質、學習者的吸收能力，以及[[assessment|評量]]脈絡。如果你要改善自己課程中的回饋，你會先修哪一個部分，為什麼？

## 引言

回饋是一組相關概念的傘形概念。回饋位於評量與學習的交會處：沒有回饋，評量只測量表現而不改善表現；有了有效的回饋，評量就成了學習事件。研究把回饋視為一個具有多重面向的**系統**——回饋本身的品質（[[ai-feedback-quality|AI 回饋品質]]）、它藉以縮小學習落差的循環、學習者使用它的能力（[[feedback-literacy|回饋素養]]），以及它運作所在的評量脈絡（[[formative-assessment|形成性評量]]、[[peer-assessment|同儕評量]]、[[automated-assessment|自動化評量]]）。

- **[[yilmaz-genai-feedback-srl-online-higher-ed-2026|Yilmaz 等人]]** 顯示，學生對回饋*來源*（AI 或人）的知覺，形塑了他們從[[generative-ai|生成式 AI]] 回饋中進行的自我調節學習——這是對「回饋有效性」主張的關鍵限定。
- **[[nazaretsky-feedback-source-bias-2025|Nazaretsky 等人（2025）]]** 把來源與內容分離：472 位 EPFL 學生針對自己的作業，評價內容相當的人類回饋與 GPT-4.0 回饋，先盲評，再於揭露來源後重評一次，而多數人無法可靠分辨兩者（472 人中有 287 人猜對）。標籤一旦揭露，AI 版本的評分下降、人類版本上升——在真誠性上達到顯著（p < .01）——提供者可信度也清楚分化（人類 μ = 3.28，AI μ = 2.25，Cohen's d = 0.57）。偏誤附著於提供者而非文本，因為兩個版本在正確性與認知品質上相當。[[chatgpt-feedback-credibility-perceived-learning|Pérez-López 等人（2026）]] 把回饋可信度一路連到學習：230 位商管學生在 AI 輔助的論文寫作之後，可信度預測了知覺學習，並以知覺能力與類人[[empathy|同理心]]為其前因。

## 回饋系統

回饋最好理解成一個由相互作用部分組成的連結系統，而不是單一事件；每個部分都帶著自己的證據：

- **回饋循環** —— 回饋藉以縮小目前表現與期望表現之間落差的機制；也就是表現 → 回饋 → 修改 → 表現改善，這個驅動學習的循環。
- **[[ai-feedback-quality|AI 回饋品質]]** —— AI 生成回饋的正確性、有用性、及時性與[[pedagogy|教學]]價值；系統的提供端。
- **[[feedback-literacy|回饋素養]]** —— 學生理解、評價並據以行動所需的能力與傾向；系統的吸收端。
- **[[formative-assessment|形成性評量]]** —— 在學習仍在進行時，用回饋來改善學習、而不只是評斷學習的評量脈絡。
- **[[peer-assessment|同儕評量]]** —— 在[[learners|學習者]]之間交換的回饋，日益由 AI 增強，也是培養回饋素養的場域。
- **[[automated-assessment|自動化評量]]** —— AI 驅動的評分與回饋，從[[automated-essay-scoring|自動作文評分]]到具信心感知的簡答評分。
- **各部分之間彼此取捨。** 設計回饋意味著在[[usability-research|可用性]]、來源與永續性之間做選擇，而不是把三者都最大化；[[assessment-feedback-trilemma-model-2026|Pedlow 等人（2026）]] 把永續性視為那個絕不能依賴任何單一個人、資源或機構條件的支柱。

### 回饋循環

回饋循環是一個循環性歷程：AI 系統評量學生的作業、傳遞回饋、觀察學生的反應，並調整後續教學。AI 中介的回饋循環在多個時間尺度上運作：

- **立即回饋：** [[automated-assessment|自動化評分系統]]與[[intelligent-tutoring|AI 家教]]在[[problem-solving|解題]]過程中提供即時訂正。[[correct-answer-trap-ai-tutor|正確答案陷阱研究]]顯示，若學生只是照抄訂正，立即回饋可能短路學習。用 LLM 在家教系統內生成這種立即的矯正性回饋是可行的，但過程仍不完美。在 Apprentice Tutor College Algebra 平台上 6,926 筆記錄的互動中，[[reddig-maclellan-personalized-feedback-llm-2026|Reddig、Arora 與 MacLellan（2025）]]發現 GPT-4 產生的提示約有 66% 針對學生的特定錯誤，卻有約 35% 過於籠統、不正確，或過早洩漏答案。以 LLM 為基礎的自動品質檢查與人類判斷並不一致——這再次確認，立即循環中未經審核的 AI 回饋帶有真實的短路風險。
- **作業層級的回饋：** [[formative-assessment|形成性評量]]系統與[[ai-feedback-quality|AI 回饋品質研究]]檢視 AI 生成的作業回饋是否改善後續作品。[[sequenced-ai-feedback-learning|序列化回饋研究]]檢驗回饋的順序是否有影響。
- **課程層級的循環：** [[learning-analytics|學習分析儀表板]]與[[edtech-platform|教育平台]]彙整跨作業的回饋，以辨識型態並建議介入。

回饋循環的有效性取決於[[ai-feedback-quality|回饋品質]]——正確性、具體性、及時性與可據以行動性。[[becerra-aicofe-feedback-2026|AI 同儕回饋系統]]為循環增添了社會面向。

**循環中的人：** 回饋循環並非純然自動化——教師往往在 AI 生成的回饋送達學習者之前先行中介。[[learner-centered-feedback-ai|以學習者為中心的教師 AI 回饋工具研究]]（例如結合 ML 偵測器與 [[llm|LLM]] 改寫器的 PolyFeed 工具）發現，教師運用專業判斷**接受、編輯或拒絕** AI 建議——一種「協助但查核」的模式——並系統性地調節誇大的讚美與籠統的建議，以保護真實性與個人聲音。回饋的**關係性／[[affective-computing|情意]]面向**（師生關係、鼓勵）最抗拒 AI 代理，顯示循環的這一部分仍本質上屬於人。這種人在循環中的中介連接到[[human-in-the-loop-ai|人在循環中]]，也連接到[[teacher-role|教師角色]]。
- **關係性代價是可測量的，且可與品質分離。** 在一項有 287 位寫作者的三組[[rct|隨機對照試驗]]中，AI 回饋與教師回饋同樣提升了修改後作文的品質（*d* = 0.60 與 0.59），但教師回饋透過知覺關聯感提升了[[motivation|內在動機]]（[[liu-ai-generated-teacher-feedback-writing-motivation-rct-2026|Liu 與 Shi（2026）]]）。

接受者評判的是安排，而不是來源。在三個校區的七點量表上，教職員把「AI 回饋單獨運作」的舒適度評為 2.857，學生評為 3.179，兩者都低於中點。先 AI 回饋、後教師回饋的組合獲得教職員 4.912、學生 5.316，是兩組唯一評在中立之上的配置，題項數分別為 34 位教職員與 234 或 235 位學生。未報告差異檢定，因此這個差距是描述性的（[[roe-genai-future-feedback-student-staff-perspectives-2024|Roe 等人，2024]]）。

Luo 與 Eaton 的[[educational-policy-ai|政策]]回顧把同一點說得更銳利：50 所排名頂尖大學中只有 14 所對教師使用 AI 提供回饋有具體指引，而學生把未揭露的 AI 回饋描述為「不真誠」，使透明與同意成為[[ethics|倫理]]實踐的前提條件，而不是禮貌（[[luo-eaton-ai-student-feedback-ethics-2026|Luo 與 Eaton（2026）]]）。

LearnLens 把這種中介變成機制：它把教師的編輯當作不滿意的訊號，而不是一項訂正，因而把額外算力花在更深的反思上，而不是回傳快速答案；其教師每份作業的中位時間也從 10–30 分鐘降到五分鐘以下（[[zhao-learnlens-feedback-educators-loop|Zhao 等人（2025）]]）。

關係性的解讀比「取代」更為深入。在 12 位學生與 18 位教育者參與的工作坊中，[[ai-feedback-ecosystem-higher-education-2026|Bearman 等人（2026）]]發現學生把 AI 當成另一個但有缺陷的來源，拿它與[[rubrics|評分規準]]、講義、討論板和教育者評語相互權衡，並在人的回應緩慢時把它當作暫時的替代；有一位學生把教育者簡略的評語貼進[[conversational-ai|聊天機器人]]，以釐清下一步該怎麼做。AI 的存在改變的是關係，而不只是增加了評語，甚至有一位學生因為同儕討論板的回饋很可能是 AI 寫的，而不再信任它。作者因此提出「人作為循環」：由人幫助人逐步建立更強的回饋關係，取代對機器產出的監督。

[[care-full-feedback-genai|Winstone 等人（2026）]]把生成式 AI 回饋重新框定為「照顧」的事務——一種倫理、關係性的實踐，而非資訊傳遞——並指出一個安全空間悖論：工具降低了個人風險，卻可能使學生少了預先適應專業回饋情境摩擦的準備。

### AI 如何轉變回饋

AI 以三個具有後果的方向改變回饋，每個方向都升高了其他面向的賭注：

- **數量與即時性。** AI 能即時且大規模地生成回饋，大幅增加學生收到的回饋量。[[genai-feedback-design-multisite-experiment|多校區生成式 AI 回饋研究]]與[[ai-generated-feedback-higher-ed|高等教育中的 AI 回饋]]記錄了 AI 回饋在可接受度與支持感上被體驗為與教師回饋相當。一項依 PRISMA 指引、涵蓋 42 項實證研究（2023–2025）的[[meta-analysis-systematic-review|系統性回顧]]佐證了這種規模效益——LLM 能加速評分，並在大規模下提供快速、個人化的回饋，尤其在大型或[[higher-ed|高等教育]]班級中。它提醒這類回饋有時過於籠統或與所給的等第不一致，且在較長、[[multilingual-learning|多語]]或細緻的任務上可靠度會下滑（[[jukiewicz-chatgpt-teacher-assessment-feedback-2026|Jukiewicz 等人，2026]]）。

- **[[personalized-learning|個人化]]是一條偏誤向量。** 在控制八年級作文不變的情況下，四個 LLM 對被標記為特定種族、語言或障礙的學生過度讚美並保留批評——因此哪些學生屬性能進入回饋系統，是一個公平性決定，而不是中性決定（[[marked-pedagogies-linguistic-bias-writing-feedback|Tan、Phalen 與 Demszky（2026）]]）。
- **解釋必須被檢驗，而不是被信任。** 在依評分規準進行的教學品質評分中，與模型無關的 SHAP 歸因被證明比 LLM 生成的說明更忠實：刪除排名最前的句子會使預測以更一致的方式位移，且 SHAP 能跨架構轉移，LLM 的自我解釋則不能（[[shap-llm-rationales-teaching-quality-assessment|Bueno 等人，2026]]）。
- **評價對學習者形成要求。** 因為 AI 回饋可能不正確或出於幻覺，學生必須判斷是否[[trust|信任]]它並據以行動。這正是[[feedback-literacy|回饋素養]]與[[trust-calibration|信任校準]]變得關鍵之處：[[mendoza-ai-feedback-feedback-literacy-srl|Mendoza 等人（2026）]]顯示，只有具回饋素養的學生能把 AI 回饋轉化為[[self-regulated-learning|自我調節學習]]的增益，而[[llm-fallacy-misattribution|LLM 謬誤]]則捕捉了學生如何可能把 AI 回饋過度歸功於自身能力。
- **有用性與權威是兩個分開的判斷。** 十三位[[undergraduate-education|大學部學生]]被告知 ChatGPT 已為他們的寫作評分，他們覺得回饋清楚且有幫助，卻幾乎全部把這個判斷與「接受該系統作為評分者」分開，這種雙判斷的信任分裂使透明成為一種教學介入（[[student-perspectives-ai-writing-grading-2026|AlGhamdi，2026]]）。
- **對機器草稿的規準批判會鍛造出評判者。** 在一次心理系二年級的評量中，學生先依評分規準為 ChatGPT 草擬的新聞稿評分，再進行修改；94% 的人認為它在目的與方法的涵蓋上只達及格水準或更低，而 92% 認為它的文體合格，且早期投入規準能預測更好的稿件修改（d = 0.36）（[[richmond-nicholls-genai-psych-feedback-ai-literacies|Richmond 與 Nicholls，2025]]）。

- **回饋素養是由使用養成的，不是由人口變項決定的。** 在 486 位 EFL 大學生中，只有 AI 工具的使用頻率預測了 AI 回饋素養（β = 0.29）——主修或年級則沒有——因此為 AI 中介回饋提供鷹架式的取用機會，既是設計問題，也是[[equity-in-ai-education|公平]]問題（[[liu-deris-ai-feedback-literacy-uptake|Liu 與 Deris（2025）]]）。
- **實驗室的接受不等於學期的使用。** 18 位學生在實驗室課程中全都對生成式 AI 的解釋功能反應正面，然而該學期只有一半的人使用它，理由是內容不匹配、不相關，以及在教育者回饋已經清楚時顯得重複（[[jin-genai-learning-analytics-feedback-literacy|Jin 等人（2025）]]）。

- **限制吸收的是信任與照顧，而不是正確性。** 十七位 EFL 學生賦予一個 AI 寫作助理很高的專業性，卻因資料處理方式而懷疑它的可信度，並給它的善意最低的評價，只授權它處理廣泛的語言問題；有幾位也覺得它的建議數量難以消化（[[bounded-reliance-ai-writing-feedback-2026|Serpil 與 Mor，2026]]）。
- **任務層級的適切性：依知識論地位分類回饋。** [[tripartite-feedback-framework-ai-assessment-2026|Venetsanos（2026）]]主張，這個領域所依賴的框架——Hattie 與 Timperley 的層次、Boud 與 Molloy 的設計原則——說明了回饋在學習中運作的*位置*，卻沒有說明某項回饋任務涉及的是規則查核、事實查證，還是詮釋性判斷，而正是第二種區分決定了自動化是否站得住腳。他提出的三分法為：低階的結構與呈現回饋（格式、引用、文法、句層清晰度——依明確標準進行規則判斷，可安全自動化）。第二種是中階的事實與程序查證（某個計算是否正確使用指定的方法、某項陳述的事實是否與權威參考相符——與既有知識比對，而非評判推理）。第三種是高階的[[critical-thinking|批判性評價]]與綜合，其中判斷是詮釋性的，必須留給人。這些層次是面向而非階梯：同一個計算可以同時呈現正確、算術錯誤、且在方法上不恰當，並可能同時招來查證、過程回饋與自我調節回饋。這個框架最銳利的邊界案例是清晰度：句層清晰度屬於表層，但*論證*上的不清晰往往顯示概念掌握不完整，因此被標記的實例應升級為人工審查，而不是當作文字問題逕行改正——只修好文字，真正的問題仍原封不動。
- **角色感知的回饋。** [[yasar-llms-iterative-pedagogical-design-2026|Yaşar 等人（2026）]]顯示，以不同角色——教師、同儕審查者、補助審查者——[[prompt-engineering|提示]]同一個 LLM 去評價同一份學生作品，會產生質性上不同的回饋：教師鼓勵且重視過程，同儕支持且對話化，補助審查者正式且重視結果。這些差異是知識論上的，而不只是文體上的，凸顯了設計實務的不同面向——這是角色感知的提示能生成角色敏感的評價性回饋、而非單一通用回應的證據。
- **分工依階段而異。** 在一項隨機化的[[design-thinking|設計思考]]實驗中，生成式 AI 回饋在「同理」階段帶來較大增益，學生在該階段重視及時性與[[privacy|隱私]]，而教師在「原型」階段帶來較大增益，該階段重要的是脈絡錨定（[[fei-hybrid-intelligence-feedback-design-thinking-2026|Fei，2026]]）。

- **教師回饋可經實證分類為十種類型。** [[lee-feedback-taxonomy-math-data-mining-2025|Lee 等人（2025）]]由六位專家編碼者對 100 則教師針對[[secondary-education|國中]]數學開放式作答所寫的回饋訊息進行編碼。
一項對 108 個非空變項進行、採 Promax 旋轉的 12 因子最小秩因子分析，加上以輪廓係數選定的 K-means 分群，得出 10 種類型——直接訂正、針對性肯定、提示、非語言肯定、反詰提問、展示解題過程、籠統評語、直接批評、示範例，以及非特定正向回饋。
最大幾個叢集的出現次數分別為 26、16、4、2 與 1 次觀察。

- **回饋素養與校準是可分開的槓桿。** 在 120 位大學生中，一套回饋素養腳本（過濾–推理–行動–查核）提升了[[writing-education|寫作品質]]、有效吸收與深度修改，一項評量–表現校準活動改善了[[self-assessment|自我評量準確度]]並降低過度自信，而兩者合併帶來最大的寫作增益，並在移除 AI 支持後保有最強的維持效果（[[rethinking-ai-writing-feedback-literacy|Dai（2026）]]）。

- **清晰不等於有效。** 由 LLM 改寫的 Python 錯誤訊息被評為顯著更易讀、認知負荷更低，但在修復率、嘗試次數或修復時間上都沒有顯著增益（[[llm-adaptive-programming-error-explanations-2026|Moraru、Biswas 與 Gadiraju（2026）]]）。

### 什麼讓回饋有效：校準證據

[[metacognitive-training-optimal-cognitive-offloading-2026|Ngai 與 Gilbert（2026）]]針對回饋設計提供了一個乾淨的實驗結果，與 AIED 直接相關：**真實的、立即的、逐試次且連結到學習者自身先前預測的回饋，才會改變行為——單靠預測或信念並不足夠**。在他們的四組設計中，回饋結合先前的表現預測改善了校準與行為，而只有預測、沒有回饋則毫無效果，再加上明確的過度／不足自信標籤也沒有進一步作用。LLM 也能在這個過程中擔任校準夥伴：[[yasar-llms-iterative-pedagogical-design-2026|Yaşar 等人（2026）]]發現，在規準精煉之後，LLM 在套用表現門檻上展現出比部分人類評分者更高的一致性——這對於建立常模的會議與[[formative-assessment|形成性同儕回饋]]環境很有用，因為模型在其中協助校準[[evaluative-judgment|評價判斷]]，而不是取代它。這與回饋系統觀一致：回饋的力量在於縮小與學習者*自身*估計之間的落差（提供–吸收的配對），而有效的回饋應是立即的、正確的，並明確連結到學習者先前的預測——這既是 AI 回饋系統的設計原則，也是[[feedback-literacy|回饋素養]]訓練的原則。

然而，努力並不自動就是那個缺失的成分。在一項預註冊的受試者間實驗中，302 位學習入門 Python 的美國成人，[[structured-reflection-ai-explanatory-feedback-2026|Asher、Gold 與 Carvalho（2025）]]把個人化的 [[llm|Claude Sonnet 3.5]] 解釋性回饋，搭配一個結構化的三步驟自我解釋提示——針對每個錯誤的程式段落，說明正確程式碼做了什麼、以及學習者自己的嘗試為何失敗——而額外加入的反思毫無助益。[[reflection|反思實作]]組花 4.1 分鐘檢視回饋，單純實作組為 2.1 分鐘（t(267) = 11.30，p < .001），這使他們只能做 2.0 題練習而非 3.4 題（t(267) = 8.20，p < .001）。不論哪一組，每題的價值相同（反思 × 題號 OR = 1.03，z = 0.23，p = .486），因此實作組最終的精熟度更高，79% 對 65%（d = .41），而且在近[[transfer-of-learning|遷移]]、遠遷移或程式評價題目上從未落後。反思也沒能帶來它鎖定的後設認知效益：各組的學習判斷沒有差異，而實作組的校準更好（低估 11 分，相對於影片觀看者高估 20 分，d = −.93），並回報較少的[[cognitive-offloading|分心]]（d = −.80），反思組的反思平均只有 35 字。作者的解讀是，AI 回饋已經提供了自我解釋通常所添加的[[scaffolding|鷹架]]——一則指出錯誤、說明正確做法並描述背後概念的訊息，讓反思提示幾乎無事可做。在仍在學習不熟悉語法的同時撰寫反思，也直接與建立可遷移技能的多樣化重複相互競爭。這在處理深度軸上為[[desirable-difficulties|合意困難]]與[[productive-failure|建設性失敗]]劃出一個邊界條件：當努力帶來額外的提取、應用或比較時，它才有回報；而當學習者已經在接收針對其特定錯誤的個人化解釋時，它就是多餘的。這也關乎[[ai-feedback-quality|回饋品質]]如何與[[self-regulated-learning|吸收]]互動。回饋越詳盡、越有針對性，額外一層能增添價值的空間就越窄，這把設計焦點從深化單一回合，轉向把稀缺的練習時間花在數量、題目變異性，以及把反思安排在偵測到停滯之類的時刻。該研究只檢驗了一項未經審核的增益措施，作者也指出這些變體仍有待探索。

一句要求更深反思的提示，能幫助學生調節自己的作業嗎？[[mejeh-fromm-srl-adaptive-learning-feedback-2026|Mejeh 與 Fromm]] 在一門機率與統計課程中追蹤 194 位學生八週。適性回饋的類型很少改變[[self-regulated-learning|自我調節學習]]各階段之間的關係。學生自行選擇要打開哪些資源，而日誌記錄的是每週對各類資源的接觸，並未計入重複使用。試辦一項促發更深[[reflection|反思]]的提示時，要檢核查看的是誰打開它，以及他們在下一道題目上做了什麼。

- **焦點與[[adaptive-learning|調適性]]是回饋中可分開的面向。** 對三門大學寫作課程中教師與 LLM 的評語，以七種回饋焦點類型進行標註，顯示多數模型涵蓋幾乎每一種類型，卻沒有任何一個能匹配教師在各類型上的分布，也沒有任何一個會像專家教師那樣隨著草稿階段轉移焦點（[[llm-feedback-focus-adaptivity-student-writing-2026|Almousa 等人，2026]]）。
- **總體增益可能掩蓋相互抵銷的位移。** 三個月的 WISE Agent 回饋，對象是 260 位中國六年級學生，批判性思考傾向總分沒有變動（t=-0.854，p=0.394），然而求真上升（p<0.001），認知成熟下降（p=0.019）——作者把這個下滑讀成學生在重新校準被高估的理解。（[[ai-feedback-critical-thinking-writing-2026|Zhu 等人（2026）]]）

### 跨評量脈絡的回饋

回饋研究橫跨評量脈絡的完整範圍，每一種脈絡都有不同的回饋動態：

- **形成性回饋**是「為學習而回饋」的典型場域——[[formative-assessment|形成性評量]]透過在學習仍在進行時送達的回饋，餵養[[self-regulated-learning|自我調節學習]]（[[automated-formative-assessments-a-level-sciences|自動化形成性評量]]、[[ai-feedback-enactment-workflow-2026|回饋落實]]）。
- **總結性回饋**是附屬於[[summative-assessment|總結性評量]]的回饋——單元結束測驗、[[oral-assessment|口試]]，以及監考／閉卷考試。在 AI 時代，總結性情境正是「抗拒 AI」最關鍵的所在（見[[summative-assessment|總結性評量]]）：監考口試或閉卷評量上的回饋檢驗的是真實學習，而 AI 輔助作業上的回饋則可能被膨脹。[[fenton-oral-exams-ai-authentic-assessment-2025|口試評量]]把回饋時刻重新框定為即時、互動的對話——回饋變得立即、對話化，且與評量本身不可分，這正是它們抗拒 AI 取代的原因。
- **同儕回饋**增添社會層次——[[peer-assessment|同儕回饋]]培養回饋素養，且日益由 AI 增強（[[becerra-aicofe-feedback-2026|AI 同儕回饋]]、[[irwin-muller-efl-peer-feedback-literacy|EFL 同儕回饋中的生成式 AI]]）。然而同儕回饋的好壞取決於它實際被送達的程度。在一項為期一學期的現場實驗中，被指派同儕回饋的學生有不到三分之二完全沒收到文字回饋，而送達的部分也多是沒有針對性的讚美——因此當個別化的 GPT-4 回饋取代不可靠的同儕時，學生維持了最高的參與度，並產出內容最多的[[learning-gains|學習增益]]（[[gpt4-feedback-student-activation-2026|Geschwind 等人，2026]]）。這是 AI 的優勢在於*可靠度*而非本質優越的證據。
- **提示鷹架把生成式 AI 變成回饋促進者。** [[chang-genai-peer-feedback-collaborative-argumentation-2026|Chang 等人（2026）]]發現，被給予結構化提示（脈絡、目標、角色）以進行同儕回饋的學生，產出更多解釋與建議，且只有這一組在反駁資料與回應對立觀點上表現突出。
- **比較修改路徑能讓立場現形。** 一項對 168 篇論證文的評價分析發現，同儕回饋的修改變得更收縮，而 AI 的修改維持平衡的收縮／擴展混合，因此依序運行兩者，能讓學生看見各自如何處理對立觀點（[[zhao-ji-appraisal-human-ai-revisions-2026|Zhao 與 Ji，2026]]）。
- **自動化回饋**擴大傳遞規模——[[automated-assessment|自動化評分與回饋]]從作文評分到簡答評分。[[yin-arthur-ai-teaching-assistant-engineering-econ-2026|Arthur（Yin 等人 2026）]]把這延伸到非結構化的[[quantitative-research|量化]]問題：以每題為單位的 [[machine-learning|XGBoost]] 診斷骨幹，從學生提交到工程經濟計算公式題的數值答案推斷出規準標記的錯誤，並轉成自然語言回饋，而一套對話式機制只在信心低時要求中間答案——在回饋正確性與學生的作答負擔之間取得平衡。

- **自動寫作評量是一種傳遞端工具，帶有可測量的代價。** 一項涵蓋 50 項實證研究（2019–2024）的回顧發現，自動寫作評量在 25 項研究中改善了文法、標點與造句，並在 15 項研究中減輕教師的機械性訂正負擔，把時間釋放給論證、連貫性與組織。增益只發生在工具置身於結構化的起草與修改循環之內、而非獨立輔助工具時。重度依賴這些工具與較弱的[[critical-thinking|批判性思考]]和[[creativity|創造力]]相關，而工具複製了標準化英語規範，EFL 使用者回報這與其修辭傳統並不相符（[[ai-powered-writing-feedback-awe-review-2026|Gres 等人，2026]]）。

一個關鍵的跨脈絡洞見是，**回饋的可靠性取決於它所依附的評量本身的誠信**：回饋的可信任程度，不會超過它所回應的那個測量。在 AI 時代，這把教育者推向[[authentic-assessment|真實]]且抗拒 AI 的[[summative-assessment|總結性形式]]，讓學生收到的回饋反映真實學習，而不是 AI 輔助的產出。

「為學習而評量」的典範把回饋重新框定為一種總體哲學，而不是一個成分。[[mesny-innovative-assessment-grading-management-2026|Mesny、Roberge-Maltais 與 Galy（2026）]]綜合更廣泛的高等教育文獻，把[[formative-assessment|形成性]]、持續且個人化的回饋框定為該哲學的核心，在形成性與總結性目的之間取得平衡，並凸顯[[agency|學生能動性]]、自我[[regulation|調節]]與[[metacognition|後設認知]]能力。不過他們也指出，在[[business-education|管理教育]]中，回饋豐富的作法仍被不均地採用：自我評量與同儕評量（同儕回饋的場域）主導文獻，而重新評量——利用回饋驅動的第二次機會來改善學習——幾乎不存在。

- **被展示的可行動性不等於被落實的可行動性。** 在一項涵蓋 421 項研究、把 NLP 應用於開放式學生教學評量意見的範疇回顧中，61.3% 的成果達到「已展示結果」或更強的水準，但只有 11.6% 顯示出預期使用者曾評價或使用它的證據（[[nlp-student-evaluation-teaching-scoping-review-2026|Eicher 與 da Silva，2026]]）。

### 提供與吸收的配對

核心的回饋洞見是，**回饋品質與回饋素養是同一個系統的兩面**：高品質的回饋若沒有具素養的接受者便是靜止的，而具素養的學生從品質不佳的回饋中也所得有限。[[ai-feedback-quality|AI 回饋品質]]涵蓋提供端（回饋是否正確、及時、可行動？），而[[feedback-literacy|回饋素養]]涵蓋吸收端（學生能否判斷它並據以行動？）。回饋循環就是連結兩者的東西——品質良好的回饋被具素養的學習者收到之後，藉以縮小落差的機制。因此，設計有效的 AI 回饋意味著同時設計系統與學生。

一個結構良好的回饋系統，其大部分的產出是在「落實」而不是「提供」這一關流失的。在一項為期 24 週、347 位 IELTS 考生的研究中，每一份草稿都收到相同的論證層級回饋包，每位學習者也都能無限次使用聊天機器人，然而 2,077 份初稿中只有 1,066 份曾被修改，且 48.68% 的編碼事件是消極的。真正發生的修改幾乎總是對眼前這份文本有幫助——85.4% 提高了草稿分數，平均 +0.60 個級分——但在新題目上的成長仍區分了不同型態，每週分別為 0.107 與 0.02 個級分（[[zhang-genai-feedback-l2-writing-icap-2027|Zhang 等人，2027]]）。

[[corbin-recognition-feedback-2026|Corbin、Tai 與 Flenady（2026）]]把相互承認置於這個配對之下：每一方都必須先授予對方地位，品質或素養才能運作，因此同一則評語能引導某位學生，對另一位卻如風過耳。

哪些學生端能力重要，是可經實證分離的：在 1,507 位中學學生中，每人對一篇論證文收到一則標準化的自動回饋訊息，只有對回饋的行為投入與對回饋的工具性態度預測了修改表現——在任一面向位於第 75 百分位的學生，比位於第 25 百分位的可比學生多進步約 0.10 或 0.11 個 WLE 點，大約相當於第 46 到第 54 百分位——而整體接受度、認知投入與經驗性態度則與之無關，[[technology-acceptance-model|知覺有用性]]也沒有中介任何面向通往表現的路徑。有用性改而在另一個結果上發揮作用：整體接受度對情境興趣的效果完全透過知覺有用性（間接 β = 0.09，95% CI [0.06, 0.13]），因此修改增益追隨的是據以行動的持久習慣，而興趣追隨的則是對某一則訊息的評價。（[[jansen-argumentative-writing-feedback-receptivity-2026|Jansen 等人，2026]]）

來源之間的差異可能在於它如何校準，而不在於它評得多好：在一項隨機實驗中，思維鏈 AI 回饋在規準品質上勝過一位資深教師，卻沒有帶來更大的修改增益，而教師的回饋在各份草稿之間保持校準，生成式 AI 回饋則追隨初稿的強度（[[farrokhnia-genai-feedback-student-revisions-2026|Farrokhnia 等人（2026）]]）。

學生對來源相信多少，會改變他們如何處理完全相同的文字。在一項三條件實驗中，148 位成人收到由同一個模型針對自己 p5.js 程式碼所寫的回饋，標記為 AI 生成或由教學助理審閱，送達時間固定為 60 秒。相信有人讀過自己作品的那一組，停留在任務上的時間更長（948 秒對 741 秒，d = 0.61），教學視窗保持聚焦的時間也更長（850 秒對 662 秒，d = 0.56），而有用性評分沒有變動，程式品質也沒有改善。被歸為人類的那一組有近半數不相信標籤，而這些參與者寫出的程式比公開標記為 AI 的那一組更短、更不複雜。來源可信度是吸收的一部分，而且它很脆弱：錯誤歸屬的來源可能把投入壓到低於單純揭露的水準（[[morris-same-feedback-different-source-2026|Morris 與 Maes，2026]]）。

一個兩層模型展示這個配對如何圍繞機器組織起來，而不把判斷讓渡給它。在[[ai-agents-joyful-assessment-third-space-2026|El Khoury 與 Ma 的實作範例]]中，一個[[agentic-ai|代理]]為每份逐字稿產出以規準為基礎的證據報告草稿，每一項評分都綁定引用的摘錄，教師接著審閱報告、主持回饋討論，並判定這些證據對該位學生意味著什麼。作者把這種分工總結為：AI 負責組織證據，教師負責詮釋。他們關於吸收的主張是評價性的：在學生與同儕、教師之間的社會階層之外進行的回饋與反覆練習，比較容易嘗試，而以學生自己的步調演練，正是他們主張能把偶發的信心轉為穩定參與回饋之習慣的東西。

**吸收能力決定了 AI 回饋能產出什麼。** 在 486 位 EFL 學生中，AI 回饋使用通往自主性的連結，在模型化 AI 素養平均值以上一個標準差時為 0.48，在其下則為 0.23，並有一條 0.10 的序列間接路徑通向深度認知投入（[[he-ai-feedback-deep-engagement-efl-2026|He 等人（2026）]]）。

### 為何回饋對教育中的 AI 重要

回饋是教育中最具後果、證據也最充分的機制之一，而 AI 同時放大了它、也使它更複雜。架構良好的 AI 回饋能匹敵甚至超越人類回饋，並可跨班級規模化，但它要求新的學習者能力（[[feedback-literacy|回饋素養]]、[[ai-literacy|AI 素養]]），也帶來風險（不加批判的接受、[[cognitive-offloading|過度依賴]]）。當 AI 生成的回饋變得無所不在，教訓是把回饋當成一個完整的系統——品質、循環、素養與評量脈絡一起運作——而不是任何單一成分。

- **回饋可以以回饋提供者為對象。** 家教培訓是一個未被充分探索的回饋脈絡：能對家教開放式回應做序列標記、以標示讚美類型（努力型讚美——可欲的、過程導向的那一種——對照結果型、對照人格型這個最不可欲、把特質歸因於人的類型）的自動化系統，能提供改變家教教學行為的解釋性回饋。最關鍵的限制是專家標註的資料。一種擴增取徑——由 GPT-4o 生成合成標記回應，把 13 筆的低資源集擴充到 520 筆，再微調 GPT-3.5——補回了大部分落差：F2 在努力型讚美上 +20.5%，結果型 +17.3%，在*未見過*的人格型類別上 +16.5%。對未見讚美類型的泛化測試，正是把這與過度擬合區分開來的效度檢核，而其機制更接近教師模型蒸餾，而非古典的資料擴增。（[[xu-automated-feedback-tutor-training-2025|Xu 等人，2025]]）
- **看不見修改的回饋會被重複。** 在一款由代理批判草稿論證的[[science-education|科學學習]]遊戲中，學生進行了多輪修改，但一個量化後的 8B 模型對已改善的草稿給出實質上相同的批評，於是那個促成修改的循環，也製造了終結它的挫折感（[[humburg-scistory-ai-supported-inquiry-science-learning-games-2025|Humburg 等人，2025]]）。

- **「語氣是回饋品質的一個細節。」** 在該基準中，它追蹤的是被給予的數字：每一個模型在被告知一個與作品相矛盾的等第後，寫出的回饋語氣都追隨那個等第，而在 22 個模型中有 **八個**，每差一分的位移達到或超過隨作品品質變化的位移。只有語氣規則受過訓練標註者的驗證，樣本為 **1,655** 則家教回覆，因此實質內容並未被測量。[[porcaro-ai-grading-benchmark-2026|依錯誤等第撰寫回饋的評分者，會把錯誤洗成讚美或批評]]。

**回饋可以從過程而非成品建構。** 在[[xian-process-visualization-feedback-news-translation-2026|Xian 等人（2026）]]中，一組收到關於自身鍵盤與螢幕活動的個人化[[visualization|視覺化]]加上結構化反思，另一組則收到教師針對正確性、清晰度與編輯品質的書面評語。過程組在盲評的 0–100 編輯評分上進步 5.64 分，成品組為 1.91 分，組別 × 時間交互作用顯著（F(1, 20) = 4.94，p = 0.038，偏 eta 平方 0.198），對照組自身的增益則不顯著（p = 0.123）。每組十一位學生，意味著方向才是發現，而非幅度。

- **對 AI 回饋的需求可能測量的是匱乏，而不是偏好。** 在一門關於評分的榮譽課程中，學生歡迎 AI 生成的回饋，主要是因為他們收到的教師回饋太少，而不是因為他們判定它更好，而且他們希望它受教師判斷的約束（[[guberman-control-or-support-grading-2026|Guberman，2026]]）。

- **經人審核的 AI 回饋改善了修改，但沒有改善後測學習。** 在一項有 354 位大學生、1,366 篇論文的隨機試驗中，AI 中介的教學助理回饋提升了修改品質（Cohen's d = 0.50），後測分數則持平，而當教學助理採納更多建議時，增益也隨之增加（[[lu-ai-mediated-feedback-feedbackwriter-rct-2026|Lu 等人，2026]]）。

兩項新研究限縮了 AI 回饋能主張的範圍。在 391 位德國中學學生中，教師撰寫與 LLM 回饋之間沒有任一結果達到顯著差異：修改、後續寫作、任務時間與知覺在統計上無法區分。貝氏後驗在後續寫作（.80）與情意（.90）上偏向教師回饋，有四分之一到五分之二的機率質量落在等價區間內。只有立即的 AI 回饋被評為更有用、更有動機（[[meyer-teacher-ai-feedback-writing-2026|Meyer 等人，2026]]）。在一項為期八週、247 位大學生的研究中，知覺回饋品質預測了勝任感（β = 0.52）、自主性（β = 0.44）與關聯感（β = 0.28），這把部分效果定位在回饋如何被體驗，而不只是它的正確性（[[liu-ai-feedback-motivational-pathways-2026|Liu 等人，2026]]）。
**差異是面向上的，而不是整體上的。** 在一項有 36 位職前教師的交叉實驗中，教師回饋在撰寫教學目標上帶來較大增益，而 AI 回饋在設計教學流程上帶來較大增益，且教師回饋在每一個流暢性面向都領先（[[wang-human-ai-vs-teacher-collaboration-instructional-design-2026|Wang 等人，2026]]）。

L2 的綜合分析為這個階層提供了實證錨點。在 48 項對照研究中，生成式 AI 作為回饋與評量提供者時產生最大的效果（g = 1.15，移除離群值後降為 g = 0.83），高於它作為互動夥伴（g = 0.81）或教學整合者（g = 0.28）（[[zhang-genai-l2-learning-meta-analysis-2026|Zhang 等人，2026]]）。

**接收回饋是情緒工作，而這份工作隨來源而變。** 在與 29 位新加坡中學學生的訪談中，他們處理假設性的教師、同儕與 AI 回饋，從收到評語到使用它之間出現了六種調節策略：情境調整、注意力部署、認知改變、反應調節、能力調整，以及尋求社會支持（[[rasooli-emotional-regulation-feedback-teachers-peers-ai-2026|Rasooli 等人，2026]]）。哪一種策略出現，取決於學習者、回饋、關係、任務、教師與文化情境，而且並不均勻：任務價值決定了 AI 回饋是否被閱讀，而對和諧的顧慮幾乎只出現在學生如何控制自己可見的反應上。把接收者當成資訊之理性應用者的回饋設計，跳過了情緒先被處理的那一步。

## 對實務的啟示

教師可以告訴學生哪些評語來自 AI，並把教師的回應排在序列較後的位置，因為來源標籤與來源的安排都會形塑學生如何回應。

評量設計者可以把自動化評語限定在規則本位的呈現與事實查證任務上，把論證上的不清晰與詮釋性判斷升級給人類審閱者。

教師可以要求學生在看到回饋之前先記錄一項預測，因為連結到先前估計的真實回饋能改善校準與行為。

教師發展人員可以把回饋素養與校準活動建進課程，而不是假設更清楚的評語就會被採用，因為學習者是否真的據回饋行動並不一致。

行政主管可以在這類評語送達學生之前，要求揭露 AI 回饋並加入教師中介的步驟，因為隱藏的機器回饋會削弱信任。

教學設計者可以把自動寫作回饋嵌入結構化的起草與修改循環之中，而不是把它當成獨立的輔助工具提供。

## 常見誤解

- **「學生分辨不出 AI 回饋與人類回饋。」** 他們可以，而且標籤會改變判斷：**標籤一旦揭露，AI 版本的評分下降、人類版本上升——在真誠性上達到顯著（p < .01）**。提供者可信度形塑了對文體相同之回饋的評價。
- **「實驗室的接受能預測學期的使用。」** **實驗室的接受不等於學期的使用**：**全部 18 位學生**在實驗室課程中對生成式 AI 的解釋功能反應正面，**然而該學期只有一半的人使用它**。意圖與使用之間的落差就是設計問題。
- **「立即的矯正性回饋用 LLM 就解決了。」** 在家教系統內生成它是**可行但不完美**：在 Apprentice Tutor 蒐集到的 **6,926 筆記錄互動**中，回饋好到可以部署，卻沒好到可以假設它正確。
