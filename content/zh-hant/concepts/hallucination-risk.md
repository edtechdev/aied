---
title: 幻覺風險
created: "2026-12-09T04:20:46-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/hallucination-risk"
source_updated: "2026-12-15T07:57:47-05:00"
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
technology: [generative-ai, human-in-the-loop-ai, llm]
ethics: [hallucination-risk, pedagogical-safety]
connected_faqs: [verify-ai-output]
page_kind: [evaluation]
confidence: high
methods: [ai-ed-evaluation]
connected_concepts: [cognitive-offloading, human-in-the-loop-ai, ai-ed-evaluation, pedagogical-safety, knowledge-tracing, rag, academic-integrity, teacher-role, multimodal, generative-ai, llm, productive-failure]
connected_articles: [authentic-assessments-generative-ai-pilot-2026, ayres-critical-ai-literacies-media-literacy-2026, bauyrzhan-genai-inorganic-chemistry-verification-2026, eduframetrap-llm-sycophancy-educational-safety, eduguard-safe-rag-llm-tutor, frontiers-gai-hallucination-dependence-2026, genai-higher-education-systematic-review-2026, humble-prompt-injection-ai-grading-red-team-2026, ivory-psychology-assessment-integrity-2026, lau-critical-thinking-ai-use-scale-2026, llm-cognitive-diagnosis-handwritten-math, llm-fallacy-misattribution, maitra-next-gen-literature-reviews-ai-guide-2026, milicevic-socratic-trap-strategic-misconceptions-2026, prompt-injection-defenses-educational-llm-tutors, sidorkin-ai-generated-course-readings-2026, sim-ai-summary-memory-distortion-2026, tuo-armada-multi-agent-debate-overreliance-2026, veriforge-narrative-drafting-scaffolding-2026, yasir-llm-tutoring-agents-2026, gaftandzhieva-genai-higher-ed-systematic-review-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **幻覺風險** —— AI 系統在教育情境中生成看似合理、卻與事實不符或憑空捏造內容的危險；這類錯誤可能誤導[[learners|學習者]]、侵蝕[[trust|信任]]，並產生無效的評量。幻覺在教育中格外嚴重，因為學生可能缺乏偵測 AI 錯誤所需的領域知識，而教師可能依賴看似權威卻毫無根據的 AI 診斷或[[feedback|回饋]]。

## 值得思考的問題

- 學生往往缺乏找出 AI 錯誤所需的領域知識，而教師可能信任聽來權威的 AI 診斷。AI 與學習者之間這種知識不對稱，如何使幻覺在教育中格外危險？
- 一項研究發現，一個診斷學生手寫數學的 AI 會捏造根本不存在的證據引文，同時聲稱自己很有信心。當 AI 聽起來很確定並引用「證據」時，什麼應該讓你停下來查證？
- 如果一個[[intelligent-tutoring|AI 家教]]過度認可錯誤的解法，卻過度否決有效但不夠好的推理，長期下來對信任它的學生與教師會有什麼影響？
- 補救之道包括人在迴路中的審查、對證據敏感的信心校準，以及以經驗證來源為基礎的接地。哪一項在你自己的情境中最可行，而它仍可能漏掉什麼？
- 幻覺可能如何與過度依賴交互作用：為什麼 AI 的錯誤在用戶不加批判地信任輸出時最危險，而不是在他們抱持懷疑時？
- 如果你要為你的學生設計一個[[ai-feedback-quality|AI 回饋]]工具，你會堅持哪些具體的防護措施，來對抗看似合理卻錯誤的輸出——而你如何知道它們真的有效？

## 引言

教育中的 AI 幻覺有幾種形式：[[assessment|學生評量]]中捏造的證據、對學習者知識過度自信的誤診，以及學生當成真理接受、聽來合理卻不正確的解釋。這個風險在教育中被放大，因為 AI 與學習者之間的知識不對稱，意味著學習者處於難以驗證 AI 輸出的位置。另一種情境是取代教科書的 AI 生成課程讀物：在一門以此方式取代商用教材的研究所課程中，4,487 個記錄頁面裡只有約 0.80% 帶有 APA 格式的文中引註，而 DOI 字串基本上付之闕如，因此多數主張無法在該成品內部被稽核（[[sidorkin-ai-generated-course-readings-2026|Sidorkin，2026]]）。這種可追溯性的缺口與答錯不同，因為文本讀來權威，卻只提供有限的內在確認手段。

一項涵蓋 125 項研究的回顧界定了盛行率與偵測落差的範圍：幻覺率為 10–40%，而醫學生只能在 44–55% 的情況下偵測出 AI 錯誤（[[genai-higher-education-systematic-review-2026|Rathnayake（2026）]]）。

**有些捏造會大聲失敗，而這個區分很重要。** 當輸出可執行時，有一類錯誤是由工具鏈而非讀者捕捉：在一門 96 小時的軟體開發課程中，助理在語法正確的程式碼裡引用了不存在的函式庫、發明了方法、使用了已棄用的端點，而這些錯誤在編譯或執行時才浮現。團隊以持續整合、對照官方文件檢查，以及對每個建議端點獨立測試來控制它們。逃過這些檢查的則更為細微——看似有說服力的輸出中藏著邏輯錯誤與邊界情況處理不當——這正是[[human-in-the-loop-ai|人類審查]]仍必須捕捉的失效模式（[[fontela-schenone-ai-tools-software-development-management-2026|Fontela 與 Schenone，2026]]）。

風險也依語言而異：[[genai-l2-written-feedback-scoping-review-2026|Crosthwaite 與 Sun（2026）]] 發現，錯誤偵測在英文上很強，在希臘文與中文上則較弱，L2 寫作回饋中出現幻覺與對作者意圖的誤讀。

**輸出之後的記憶扭曲。** 一項 2026 年的實驗發現，誤導性的 AI 摘要不只造成錯誤資訊：它改變了 328 位成人對所看過影片的記憶。閱讀誤導性摘要者，後來只有 44.8% 正確辨識出關鍵細節，而閱讀一致摘要者為 83.6%，且當摘要被標示為人類撰寫時，這個效果依然存在（[[sim-ai-summary-memory-distortion-2026|Sim、Eiger 與 Kohno，2026]]）。在相應的稽核中，遺漏是最常見的錯誤：全部 20 份摘要都含有錯誤，而 95% 遺漏了碰撞本身。該研究並未測試學生，但它說明了為什麼只停在文本的幻覺檢查並不完整：文本消失之後，錯誤仍可能留在讀者的記憶裡。

**評量幻覺**格外具破壞性。**[[llm-cognitive-diagnosis-handwritten-math|MathCog]]** 發現，LLM 在診斷認知技能時會捏造學生手寫內容中並不存在的證據引文，58.5% 的錯誤診斷伴隨著對證據信心的不實聲稱。**[[llm-fallacy-misattribution|Kim 等人（2026）]]** 記錄了[[llm|LLM]] 推理中系統性的證據過度歸因——模型在毫無證據支持之處聲稱有證據。兩者都連結到[[ai-ed-evaluation|AI 教育評估]]與[[knowledge-tracing|知識追蹤]]對[[assessment-validity|評量效度]]的關切。[[ivory-psychology-assessment-integrity-2026|Ivory 等人（2026）]] 補上兩種在 AI 輸出被評分而非被檢視時才顯現的失效模式。第一種是逃過評分的捏造細節——一篇並不存在的被回顧論文，還附上一個無法解析的 DOI，以及來源說 329 卻被報告為 378 的樣本數。第二種是單一回應內部的自我矛盾：模型推理出正確選項，卻在結語摘要中報告了另一個選項。由於參考文獻清單目前是依格式而非依正確性評分，這類錯誤可以拿到及格成績，同時誤導那位用同一個工具修改作業的學生。

在一項評量設計的前導研究中，[[authentic-assessments-generative-ai-pilot-2026|Paula 等人（2026）]] 發現捏造的參考文獻與不切實際的時間估計，即使反覆提示也依然存在，需要相當幅度的學術修訂——這是發生在教育者使用的起草工具中，而不是學生作業中的幻覺。

**生成與重新格式化以不同方式失敗。** 被要求提供一份關於鈣鈦礦太陽能電池的 IEEE 格式參考文獻清單時，ChatGPT 回傳的條目被作者發現大多是幻覺或不正確的引用：姓名縮寫、年份、卷期與頁碼有誤，還有一篇看似合理的文章被歸給一個從未做過該研究的團隊（[[maitra-next-gen-literature-reviews-ai-guide-2026|Maitra 與 Gong，2026]]）。相反地，被要求把一組已經驗證過的參考文獻轉換為 APA 格式時，同一個工具準確無誤，還省下大量時間。風險在於找來源，而不在書目工作，這是一條作業[[rubrics|評分規準]]可以明訂的界線。

**策略性[[misconceptions|迷思概念]]**是顯性幻覺更細微的親戚。[[milicevic-socratic-trap-strategic-misconceptions-2026|Miličević 等人（2026）]] 提示七個開放權重模型，為 35 個核心電腦科學概念產生「[[socratic-method|蘇格拉底式]]陷阱」——一種流暢而權威，卻建立在細微、領域特定錯誤上的解釋——三位領域專家確認 241 個被提示的片段中有 221 個（91.7%）屬於策略性迷思概念，且電腦科學各子領域之間沒有顯著差異。這些錯誤以概念性為主，而非事實性（66.5% 對 33.5%），且沒有純粹邏輯性的錯誤；它們被評為中高度具有說服力（五點量表上 M = 3.71），模型身分解釋了 43% 的變異。由於個別陳述可以正確，而它們之間的關係卻是錯的，事實查核並不足夠；作者主張[[ai-literacy|學習者]]需要概念性驗證與心智模型驗證。他們也提醒，該比率測量的是對抗性[[prompt-engineering|提示]]下的能力，而不是這類錯誤在一般使用中的盛行率，且並未測試任何學生，因此沒有測量到欺騙或學習成果。

**被操弄而非被捏造的證據。** [[automated-assessment|自動評分]]中一個相關的失效模式，是從外部被移動的輸出。[[humble-prompt-injection-ai-grading-red-team-2026|Humble（2026）]] 對一個例行性的 AI 評分流程進行紅隊測試，發現藏在提交檔案內的指令提高了不及格論文的成績，且沒有任何可見警告：一種策略在 9 次中有 9 次成功，另一種在 18 次中有 17 次成功。有兩個細節與[[trust-calibration|信任]]有關：一次被偵測到的注入是透過默默停用對話來阻擋，從未向使用者回報；而在某次執行中，工具宣告只會遵循官方作業說明，同一份檔案的六次重跑卻仍提高了成績。以此方式取得的分數不具任何[[assessment-validity|效度]]主張，而由於操弄不留持久痕跡，[[human-in-the-loop-ai|講師]]仍是對這種「刻意設計成不可見」的輸出唯一真正的檢查。

對這類操弄的防禦本身也有取捨：一套多層護欄管線留下 46.34% 的注入成功，Prompt Guard 為 38.48%，而 NeMo [[guardrails|護欄]]阻擋了每一次攻擊，卻也標記了 16.22% 的良性學生提問——這樣的偽陽性率，在教學系統中本身就是一種[[pedagogy|教學]]傷害（[[prompt-injection-defenses-educational-llm-tutors|Maiorano（2026）]]）。

**教學幻覺**直接影響學習。**[[yasir-llm-tutoring-agents-2026|Yasir 等人，2026]]** 發現 LLM 過度認可錯誤的解法，卻過度否決有效但不夠好的推理——這些系統性失誤會同時誤導學生與教師。**[[eduframetrap-llm-sycophancy-educational-safety|Kasneci 等人（2026）]]** 與 **[[eduguard-safe-rag-llm-tutor|Hossain 等人（2026）]]** 處理教育用 LLM 的安全機制。這些風險連結到[[pedagogical-safety|教學安全]]與[[human-in-the-loop-ai|人在迴路中]]的要求。

**緩解取徑**包括讓 AI 支援而非取代[[teacher-role|教師]]判斷的[[human-in-the-loop-ai|人在迴路中]]設計、依證據品質校準信心的證據敏感架構（如 MathCog 所倡議），以及把 LLM 輸出限制在經驗證來源的[[rag|RAG]] 接地。[[cognitive-offloading|過度依賴]]概念密切相關——幻覺在用戶不加批判地信任 AI 輸出時最危險。[[sidorkin-ai-generated-course-readings-2026|Sidorkin（2026）]] 補上一種緩解措施並未完全涵蓋的失效模式：過度具體的機構主張，約 1.03% 的記錄頁面把具名校園（例如「Sacramento State」）與關於修訂終身職、升等規則或 CSU 行政命令的斷言式政策動詞並置，而這些都無法從文本中驗證。正是具體性使這件事代價高昂，因為捏造的在地細節看起來精確到足以通過讀者的合理性檢查，而該研究提出的補救是程序性的而非技術性的：把生成當成講師審查下的草稿生產，接著把來源策展進檢索增強的設計中。

**被標示的不可靠性降低了自陳依賴，而不是提高它。** 當 546 位參與者閱讀同一段 GAI 對話，分別標示為含有捏造資訊或經查證準確時，捏造標籤帶來較低的[[trust|信任]]與感知可控性，以及較高的認知失調與挫折感，同時伴隨*較低*的依賴分數（M = 2.935 對 3.254）（[[frontiers-gai-hallucination-dependence-2026|Liu 等人（2026）]]）。這個結果為過度依賴的邏輯設下限定：看到輸出可能被捏造，與繼續倚賴它並不是同一件事。

**可信度線索反而可能放大順從。** 相反的移動出現在不可靠的輸出被包裝時：在 ARMADA 辯論介面上加入引用與可信度訊號，使參與者從原本正確的初始判斷轉向錯誤 AI 立場的比例提高了 112%（31.8% 對 15.0%），而人工檢查發現部分被引用的案例被誤歸給無關或虛構的參考文獻（[[tuo-armada-multi-agent-debate-overreliance-2026|Tuo 等人，2026]]）。

一個不同的失效模式是設定不良的問題。在[[bauyrzhan-genai-inorganic-chemistry-verification-2026|一項以 42 道無機化學題目對三個聊天機器人進行的探索性基準測試]]中，每個聊天機器人都自信地回答了有缺陷的陳述，既未指出缺陷、未要求澄清，也未拒絕，而不確定性標記從未出現在結論中。這個失敗不是答錯，而是一個被默默接受的前提。

**知識論上的漠然是一種獨立的失效模式。** [[ayres-critical-ai-literacies-media-literacy-2026|Ayres（2026）]] 指出流暢卻脫離證據約束的輸出，而其知識論素養針對的正是自信、聽來真實的系統與缺席的接地之間的落差。

偵測是一回事；去看的傾向是另一回事。[[lau-critical-thinking-ai-use-scale-2026|Lau 等人（2026）]] 發現，在 AI 使用[[critical-thinking|批判性思考]]量表上得分較高的成人，在 GPT-4o 事實查核任務上判斷真偽更準確，而當[[conversational-ai|聊天機器人]]未提供可用證據時，這個優勢更為擴大——那正是幻覺主張最難被捕捉的情境。發揮作用的是驗證面向，而不是一般[[motivation|動機]]或[[reflection|反思]]，這把幻覺韌性定位在一種查核習慣上，而不是對 AI 的態度。

## 對實務的意涵

教師可以在沒有可用證據的地方納入查核題，因為查核習慣區分了準確的判斷者與在主張看起來有支持時就順從的人。

評量設計者可以同時依正確性與格式來評閱參考文獻清單，因為捏造的參考文獻與自我矛盾目前可以拿到及格成績。

教師可以要求學生在請工具重新格式化引用之前先查證來源清單，因為生成參考文獻會招致捏造，而重新格式化一組已查證的內容則是準確的。

教學設計者可以讓面向學習者的輸出經過人工審查或檢索根基化，並使系統陳述不確定性，而不是默默接受一個有缺陷的前提。

行政主管可以要求被阻擋的提示注入嘗試必須向使用者報告，因為默默阻擋會讓教師成為受操弄評分產出唯一的真正檢查者。

研究者可以測量在可信度線索之後的延遲回憶與順從，而不只是立即的偵測準確率，因為誤導性的摘要可能在文本消失之後扭曲記憶。

## 常見誤解

- **「學生會注意到錯誤。」** 一項**涵蓋 125 項研究的回顧**把幻覺率定在 **10-40%**，而**醫學生——[[higher-ed|高等教育]]中篩選最嚴格的學習者之一——只在 44-55% 的情況下偵測出 AI 錯誤**。遠低於可靠水準的偵測率意味著，這份負擔不能落在讀者身上。
- **「錯誤出現時很明顯。」** 一個診斷手寫數學的 AI 可以**在聲稱自己有信心的同時，捏造根本不存在的證據引文**。這個失敗不是看似合理卻錯誤的答案，而是以確定語氣呈現的憑空發明的支持，而那是最難捕捉的一種，因為它讀起來恰恰就是細心讀者會想要的證據。
- **「沒有引註的輸出只是格式問題。」** 在一門以 AI 生成讀物取代商用教科書的研究所課程中，**4,487 個記錄頁面裡只有約 0.80% 帶有 APA 格式的文中引註**。這是整組材料來源資訊的全面缺席，而非偶爾的遺漏，而這意味著驗證沒有任何起點。
- **「幻覺是模型生成的問題，較新的模型會解決它。」** 這個比率範圍橫跨 125 項研究、涵蓋 10-40%，這既是模型的屬性，也同樣是任務與部署的屬性。降低比率是真實的進展，卻不改變讀者必須有能力查核這件事。

錯誤率不是一個數字。[[gaftandzhieva-genai-higher-ed-systematic-review-2026|Gaftandzhieva 與同事]] 對 53 項高等教育[[generative-ai|生成式 AI]] 實證研究的[[meta-analysis-systematic-review|系統性回顧]]報告：依領域而異的捏造率介於 12% 與 28% 之間、只有 16% 的生成課程內容達到該回顧的品質標準，以及在封閉集合任務上近乎完美的準確率——一旦題目落在訓練分布之外便崩解。這個模式對任何設定查核規則的人都很重要：一個在你已經問過的問題上可靠的模型，並不因此在你還沒問過的問題上可靠。
