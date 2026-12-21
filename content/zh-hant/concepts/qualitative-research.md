---
title: 質性研究
created: "2026-12-09T04:58:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/qualitative-research"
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
research_method: [interviews, case study]
confidence: high
methods: [qualitative-research, research-methods-aied]
connected_concepts: [research-methods-aied, mixed-methods-research, quantitative-research, theory-development-aied, ai-assisted-educational-research, educational-measurement, educational-nlp, ai-ed-evaluation, equity-in-ai-education, trust, agency, cognitive-offloading, self-report-measures]
connected_articles: [chain-behind-claim-warrantability-2026, liu-tool-tutor-crutch-programming-2026, trio-ethnography-llm-programming-education, absent-cognitive-baseline-2026, t2i-competence-paradox-2026, fouad-bentley-trust-utility-gap-physics-2026, genai-teacher-feedback-comparison, hazra-safetutors-pedagogical-safety-2026, zha-ai-literacy-biology-case-study, becker-chatgpt-typology-physics-2026, scaffolding-critical-engagement-genai-minority-students, human-vs-llm-ordered-coding, agreement-not-quality-llm-coding-verification, same-ai-different-pathways, drummond-genai-business-schools-framework-2026, favero-critical-ai-tutors-empower-enslave-2025, genai-runaway-object-math-higher-ed, khlaif-assistive-genai-visually-impaired-2026, wu-efl-emotional-dynamics-genai-writing-2026, braune-game-changer-qualitative-artificial-intelligence-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **質性研究** —— 研究人們如何*經驗、詮釋並賦予*現象意義的實證方法家族，通常透過文字、觀察與人工製品而非數字來進行。在[[ai-education|教育中的 AI]] 裡，質性方法揭示學生與教師實際上*如何*經驗[[generative-ai|AI 工具]]——標準化測量所漏掉的意義、張力、傷害與機制。由於教育中的 AI 變動快速，其效果往往由情境、感知以及像[[trust|信任]]與[[agency|能動性]]這類有爭議的構念所中介，因此質性研究與[[quantitative-research|量化]]設計並列不可或缺（見[[research-methods-aied|研究方法]]）。

## 值得思考的問題

- 一份問卷告訴你 40% 的學生不信任[[intelligent-tutoring|AI 家教]]；一場焦點團體告訴你他們*為什麼*不信任。哪一個數字對你來說比較可行動，而那個「為什麼」又加上了百分比給不了的什麼？
- 質性發現通常不具統計上的可推論性，卻往往是「概念上可推論的」——也就是可轉移到其他情境的機制與動態。在閱讀前，一個發現「在概念上可推論、在統計上不可推論」是什麼意思？
- 有一個告誡很重要：當人類共識並非真值時，人與 LLM 的編碼*一致*並不等於編碼*品質*。你是否曾把「兩位審查者意見一致」當成某件事正確的證明？一致何時是真值的訊號，何時只是共同的錯誤？
- 如果 AI 現在能大規模協助質性編碼，這會威脅質性研究之所以有價值的詮釋深度，還是只是自動化了它的苦工？你會如何判斷某一項研究裡發生的是哪一種？
- 質性工作以代表性不足的聲音為中心——少數族裔學生、抱持懷疑的非使用者——而大型調查往往漏掉他們。想一個你聽過的教育中 AI 主張。那個頭條數字很可能*沒有*捕捉到誰的經驗？
- 選一個你在意的爭議構念——信任、能動性或傷害。在閱讀前，勾勒你會如何用文字與觀察而不是數字來研究它，並記下你這樣做會失去什麼。

## 引言

質性研究不是單一方法，而是一個由*研究什麼*以及*如何蒐集與分析證據*所組織的家族。把它們統一起來的，是對意義建構、情境與深度的強調，而非廣度與因果控制。質性發現通常**不**具統計意義上的可推論性，但往往是*概念上可推論的*——揭示可轉移到其他場域的機制、類別與動態。質性工作在研究 AI 接受度、信任、傷害、[[teacher-role|教學]]實務與學習過程上特別突出。

## 質性研究的主要取徑

### 主題分析
主題分析在質性資料中辨識、編碼並詮釋模式（「主題」）——通常是訪談或焦點團體逐字稿、開放式問卷作答或文件。它是本領域質性研究中最廣為使用的取徑。訪談與開放式作答本身即是[[self-report-measures|自陳資料]]，因此它們同樣承受關於行為能主張到什麼程度的限制——關於自陳證據在何處強、何處失靈，見該頁。[[fouad-bentley-trust-utility-gap-physics-2026|一項關於物理領域信任–效用落差的研究]]以主題分析處理學生訪談資料，浮現[[discipline-specific-aied|領域特定]]的懷疑與採用偏好；[[genai-teacher-feedback-comparison|一項 GenAI 與教師回饋的比較]]分析學生對有用性與可信度的感知；[[ai-adult-learning-guidelines-dis2026|成人 AI 學習指引]]從專家與學習者輸入的主題編碼中歸納設計原則。[[ai-changing-teaching-workflows|AI 如何改變教學工作流程]]則依賴對教育者陳述的主題分析。

編碼信度可以被做成持續進行的程序，而不是一次性的檢查。[[preservice-teachers-noticing-ai-simulations-2026|Galiç et al. (2026)]] 在 Krippendorff's α = .803 下編碼 304 則注意陳述，監控五個重疊案例的一致性（合併 κ = 0.937），並在一致性低於 0.85 的再校準門檻時，重新編碼有爭議的陳述再繼續；編碼後的陳述接著進入一項[[network-analysis|認識論網路分析]]，建模哪些面向共同出現，而不是一份扁平的主題清單。

[[ober-prompt-engineering-interview-transcripts-2026|Ober et al. (2026)]] 展示一種混合變體：以主題建模為主題分析搭鷹架，並讓 LLM 生成的標籤回饋到編碼簿的精煉。在六場焦點團體、13 位教師中，由人主導的流程從一份含六個初步扎根理論主題的 Version 1 編碼簿，演進到精煉後的 Version 2：新增了一個「教學」類別、把整體技能與子技能優先順序分開，並讓社會與情境面向明確化。兩個 GPT-4 實作——ChatGPT-4o 與 Copilot——為資料衍生的主題貼上標籤，差異僅屬微小：在 33.3%（21 個中的 7 個）的溝通 H 集群與 43.8%（16 個中的 7 個）的數位素養 H 集群上標籤完全相同，而人工審查未發現[[hallucination-risk|幻覺]]。

### 扎根理論
扎根理論*從資料中*建構理論，而不是檢驗一個先驗框架，使用迭代編碼（開放 → 軸向 → 選擇）直到理論飽和。它適合為新興的教育中 AI 現象建構新理論。[[liu-tool-tutor-crutch-programming-2026|Liu et al.]] 發展出一套關於*工具、家教或拐杖*的扎根理論——一套三模式類型學，說明學生如何以認知方式[[scaffolding|搭鷹架]]或卸載到 AI，研究場域是[[cs-education|程式設計教育]]——直接為[[cognitive-offloading|認知卸載]]建立理論。[[favero-critical-ai-tutors-empower-enslave-2025|一項關於批判性 AI 家教的扎根理論研究]]檢視這類家教是賦權還是奴役[[learners|學習者]]。[[genai-feedback-design-multisite-experiment|以人為本的 GenAI 回饋設計]]在多場域研究中採用扎根分析。關於這類扎根理論如何回饋本領域的理論建構，另見[[theory-development-aied|理論發展]]。

### 現象學與現象圖學
現象學取徑研究一個現象的*生活經驗*——用 AI 學習是什麼樣子——而現象圖學研究人們經驗與理解一個現象的*質性上不同的方式*（產出「描述類別」）。[[absent-cognitive-baseline-2026|缺席的認知基線]]援引學生在 AI 下[[self-assessment|自我評量]]的生活經驗，為一個結構性落差建立理論；[[metacognitively-discordant-completion-genai-2026|一項現象學研究]]捕捉以 AI 完成工作、卻明知自己並不理解的經驗；[[genai-runaway-object-math-higher-ed|一項社會文化、詮釋性研究]]分析 GenAI 如何在[[math-education|數學]]學術實作中成為「逃逸物件」。

### 論述分析
論述分析檢視語言的使用如何建構意義、身分與權力。在這批文獻中，它運作於兩種不同的材料上。第一種是機構文本。[[yarwood-assessment-policy-power-cda-2026|Yarwood (2026)]] 以 Fairclough 的三個面向閱讀五所英國[[higher-ed|大學]]的[[assessment|評量]]政策，發現效率、監控、標準化與牧養權力在發揮框構作用；[[mcinnes-salvaging-constructive-alignment-genai-2026|McInnes et al. (2026)]] 以同樣方式閱讀 14 份建設性對齊指引文件。

第二種是言談。[[dewitt-conflicted-student-generative-ai-2026|Dewitt et al. (2026)]] 記錄學生如何在修辭上運作，以在使用工具的同時保住作者感；[[mills-genai-misconceptions-middle-school-2026|Mills 與 Morrison (2026)]] 把反身性主題分析與 Fairclough 式閱讀配對，看學生如何談論生成式 AI 能做什麼。

第三種材料對本領域而言是新的：機器生產的語料。[[nspa-neuro-symbolic-pedagogical-alignment-2026|NSPA]] 讓模型評判長段的課堂言談，而[[scaffolding-critical-engagement-genai-minority-students|一項關於少數族裔預備班學生的研究]]分析[[prompt-engineering|提示工程]]任務中的協作言談。所得是規模，代價是效力根據。

[[genai-higher-ed-agency-responsibility-discourse-2026|Poudyal (2026)]] 展示論述編碼在被化約為可數規則時如何變得可稽核。在 366 篇摘要與 91,405 個 token 中，只有當行動者先於謂語、且兩者相隔不超過六個詞時，關聯才計入，而名詞鄰近被排除，使「[[governance|AI 治理]]」永遠不算 AI 在治理的證據——這是一種規則式近似，而非依存剖析，其限制設計本身已說明。那個取捨正是[[educational-nlp|教育 NLP]] 為論述工作提供的：以規模與可檢視性，換取研究者透過沉浸於資料所掙得的閱讀。

### 觀察與民族誌
觀察研究在情境中觀看行為；民族誌把它延伸為對一個場域的持續、沉浸式研究，研究者往往作為參與觀察者。[[trio-ethnography-llm-programming-education|一項三重民族誌]]追蹤 LLM 支持的程式設計教育中學生的詮釋如何演變；[[zha-ai-literacy-biology-case-study|一項課堂個案研究]]觀察[[ai-literacy|AI 素養]]如何整合進[[biology-education|生物]]教學。觀察方法捕捉的是*實際*行為（學習者用 AI 做了什麼），而不是回報的行為——補足了在態度[[educational-measurement|量化測量]]上占主導地位的自陳問卷。

### 個案研究
個案研究是對一個有界個案（一門課、一個機構、一位學習者）的深入探究，使用多種資料來源。[[drummond-genai-business-schools-framework-2026|一項商學院個案研究]]產出一套由學生參與形塑的 GenAI 教學與學習框架；[[zha-ai-literacy-biology-case-study|一項生物個案研究]]記錄 AI 素養的整合。個案研究以廣度換取深度，擅長理論生成與可轉移的洞見，而非推論。[[khlaif-assistive-genai-visually-impaired-2026|Khlaif et al. (2026)]] 對三所巴勒斯坦大學的 21 位視覺障礙[[undergraduate-education|大學部學生]]進行質性個案研究，以半結構訪談的主題分析顯示 GenAI 如何作為[[assistive-technology|輔助科技]]服務[[inclusive-learning|融合學習]]——這是一個個案研究浮現量化測量所漏掉的機制（個人化調適、教師增能、教育平權）的例子。
- 被選擇的變異不是被發現的變異：三位 EFL 學習者從 241 位受調查學生中依程度、性別與 GenAI 使用史挑出，在三個任務中走出截然不同的情緒軌跡，然而最大變異個案無法估計任何一條軌跡有多常見（[[wu-efl-emotional-dynamics-genai-writing-2026|Wu, Yang and Lin (2026)]]）。

[[ai-emotional-alerts-teachers-mathematics-classroom-2026|Swidan (2026)]] 為一位教師與八位學生三角檢證影片、警示系統自身的紀錄與刺激回憶訪談，顯示一個情感訊號唯有透過教師的回應才取得意義。由單一作者進行的兩階段事件編碼，沒有獨立編碼或經驗證的情感偵測，標記了一次單編碼者個案分析所能主張的效力極限。

### 訪談與焦點團體
半結構式**訪談**與**焦點團體**是所有上述取徑的主要資料蒐集工具。它們引出豐富、具情境的陳述。質性證據有很大一部分建立在訪談（例如[[genai-expertise-pathways-sysadmin|專業知能路徑]]）與焦點團體（例如[[t2i-competence-paradox-2026|文字轉圖像的能力悖論]]、[[ai-adult-learning-guidelines-dis2026|Reddig et al. (2026)]]）之上。品質取決於謹慎的題目設計、為變異而抽樣，以及嚴謹的分析。

Dyer 與同事對 22 位年輕人舉辦 12 場推測性參與式工作坊，外加四場一對一會談，把工具放在他們面前去測試、拆解與重新想像，而不是問他們過去用[[conversational-ai|聊天機器人]]做過什麼。拼貼、標語牌與小誌承擔了大部分的引導，而在額外支持需求（additional support needs）學校的場次，則依一套為極少口語參與者設計的共創流程進行。分析是後質性的，尋求異議、離群時刻與資料的「微光」，而不是窮盡式編碼，作者也既不主張信度統計，也不主張飽和。那是一種與上述判準不同的效力根據：目標是更銳利的分歧，而不是可轉移的機制（[[dyer-young-people-generative-ai-learning-spaces-2026|Dyer et al., 2026]]）。

## 質性研究如何出現在教育中的 AI

- **機制與過程。** 質性工作揭示 AI *為何*有助或有害。[[same-ai-different-pathways|Shen (2026)]] 運用質性支線，拆解 AI [[sociocultural-learning|中介學習]]在不同情境中的機制
- **信任、能動性與身分認同。** 有爭議、主觀的構念往往最適合以質性方式研究。[[t2i-competence-paradox-2026|Liu et al., 2026]] 浮現藝術與設計學生如何協商易用性、風險與創作身分；[[genai-runaway-object-math-higher-ed|Bakogianni et al. (2026)]] 捕捉 AI 在重塑學術身分與實務中的角色。
- **公平與代表性不足的聲音。** 質性工作以常被大型調查排除的視角為中心——[[scaffolding-critical-engagement-genai-minority-students|少數族裔學生]]、[[becker-chatgpt-typology-physics-2026|抱持懷疑的非使用者]]。這連結到[[equity-in-ai-education|公平]]。
- **類型學與分類學建構。** [[becker-chatgpt-typology-physics-2026|一份 ChatGPT 採用的質性類型學]]區分務實使用者與抱持懷疑的非使用者——這些類別回饋到後續調查工具的設計。
- **跨文件的可比編碼。** [[genai-governance-australian-higher-ed-2026|Poudyal (2026)]] 把 15 個固定情境應用到 20 所大學的公開政策，得出 300 個可比的分類，並回報一位獨立的第二編碼者只與其中 57.3% 相符（κ = 0.395）——讓編碼方案的脆弱性看得見，而不是把一致性留在未說明之處。

## AI 與質性分析

一個近期獨特的發展，是用 [[llm|LLM]] 協助質性編碼。證據發人警惕：[[human-vs-llm-ordered-coding|Misiejuk et al. (2026)]] 顯示 LLM 與人類編碼出現分歧，錯誤會沿著時間分析層層擴散；[[agreement-not-quality-llm-coding-verification|一致不等於品質]]顯示，當人類共識並非真值時，人與 LLM 的編碼*一致*不等於編碼*品質*。LLM 協助的編碼可以擴規模、加速質性分析，但其產出需要對照[[human-in-the-loop-ai|人類判斷]]加以驗證——這是質性研究與[[educational-nlp|教育 NLP]] 及[[ai-ed-evaluation|AI 教育評估]]的重要交會。

[[keith-llm-prompting-human-coding-theory-concepts-essays-2026|Keith et al. (2026)]] 回報了首批正向的量化單一 LLM 編碼結果：在四個模型、五個零樣本提示與 8,040 列資料上，人類與模型在列舉判斷上相關達 r = .75。當模型判斷一項定義是否正確時，一致性降到 r = .56，估計的逐構念誤差從 .11 升到 .27，而偏誤從列舉的 0.027 到定義正確性的 0.254。與人類編碼者相符與否，主要由模型身分而非提示的鋪陳所驅動——在這個界定明確的二元任務中，只要模型選得好，零樣本提示就能達到高一致性。

**流暢產出的問題與可辯護性。** [[chain-behind-claim-warrantability-2026|Holster (2026)]] 闡明了為什麼準確率與揭露，對 AI 協助的質性工作而言都是不足的標準。因為 LLM 能在幾分鐘內把大批文件重整成流暢的主題、引文與盛行率主張，它們可能掩蓋產生這些結果的分析路徑——而人們傾向於把容易處理、流暢的產出評為更真。Holster 提出**可辯護性**作為準確率與揭露的補充：當從來源資料到主張的路徑維持*可檢視、可爭議、可修訂*時，一個 AI 協助的詮釋才是可辯護的。其建構性機制是**語意透鏡**（對一組文件跨抽象層次所做的、有紀錄的重組）與一套相對於主張的**辯護人造物**清單——來源連結的主題表、透鏡堆疊與證據河流——被設計進工具之中，使流暢的分析同時產出一份可回溯的路徑紀錄。這把本領域的稽核軌跡傳統延伸到生成式時代，並給審查者具體可爭議的對象，而不只是最終的詮釋。
- **在[[agentic-ai|多代理]] LLM 編碼中，信度不等於準確率。** 一套由文獻啟發的流程，讓兩個 AI 編碼者獨立編碼、辯論並調和分歧，在每個資料集與標籤上都達到高於 Cohen's kappa 0.85 的編碼者間一致性，而效標 F1 卻落在 0.31 到 0.89 之間（平均 0.68，SD 0.16）——那是兩個都錯的代理之間的高一致性。較長的編碼簿（t = -11.702）與較相似的摘錄（t = -9.249）降低了初始準確率，討論回合與準確率呈正相關（t = 7.997），而正確解決衝突與協作模式則呈負相關（t = -9.720 與 -8.420），因此收斂是正確性的薄弱代理。實務意涵是：AI 協助的編碼需要對照人類參照進行清單層級的裁決，而不是把代理間一致性當作品質訊號。（[[llm-qualitative-coding-consensus-2026|Kim, 2026]]）

一個微調過的 BERT 分類器成為第一個達到人類編碼者間信度的自動編碼器：[[ye-fine-tuned-bert-coding-comparison-gpt4-2026|Ye et al. (2026)]] 在樣本外雙編碼資料集（N = 134）上回報與人類編碼者的 Cohen's Kappa 為 0.85，而兩位人類編碼者之間為 0.83。BERT 也達到準確率 0.93、精確率 0.92、召回率 0.98 與 F1 0.95，並推廣到另一個研究團隊的文章上，Kappa 0.86（n = 150）。作者把這項結果與一套訓練–驗證–應用–再訓練的工作流程配對，保留一份雙編碼的人類樣本作為常設的信度檢查。

[[zambrano-llm-human-ai-codebook-development-2026|Zambrano et al. (2026)]] 顯示 GPT-4o 能僅憑其預訓練知識生成有理論根據的編碼簿，涵蓋 Zimmerman 全部三個循環階段與 Winne 與 Hadwin 四個階段中的三個。人類的精煉仍決定了可用性：兩位人類編碼者合併了重疊的提案，例如規劃 vs. 目標設定、監控 vs. 評鑑，最終的[[self-regulated-learning|自我調節學習]]編碼簿定在 11 個構念，且沒有杜撰的例子。這個工作流程是協作而非委派，由模型提案、由人類合併與重新命名。

## 對實務的意涵

研究者在開始編碼之前可以設定一個再校準閾值，並在一致性降到閾值以下時重新編碼有爭議的項，這讓信度成為一項持續的程序，而不是最終的一個數字。

研究者可以對照人類編碼的參照來裁決 AI 編碼，而不是接受模型之間的一致性，因為兩個 AI 編碼者可能在一致性高於慣用閾值的同時兩者都錯。

研究者可以保留一個由人工雙重編碼的子集，作為分類器部署後重新驗證的參照檢查。

研究者可以隨主張一併釋出來源連結的主題表與透鏡堆疊，因為流暢的 AI 輸出會掩蓋分析路徑，而讀者無法爭議無法回溯的東西。

研究者可以使用 LLM 提出候選的編碼簿標籤，並保留人類編碼者來合併與重新命名，因為最終編碼簿的可用性是由那樣的提煉、而非僅由模型決定。

研究者可以報告新資料何時停止產生新的編碼，而不是以參與者人數作為充分性的證據，因為飽和是分析的屬性。

## 優勢與限制

- **優勢：** 深度的生態與概念洞見；浮現意料之外的現象、風險與機制；對理論建構不可或缺（見[[theory-development-aied|理論發展]]）；捕捉意義、情境與有爭議的構念；以代表性不足的視角為中心；擅長研究標準化測量趕不上的快速變動現象。
- **限制：** 統計可推論性有限；依賴詮釋與研究者（信度顧慮）；樣本小；對因果主張的支持較弱；發現難以跨研究綜合；耗時且耗人力。

質性與量化方法是互補而非對立的——關於它們如何對比與三角檢證，見[[research-methods-aied|研究方法]]；關於結合兩者的設計，見[[mixed-methods-research|混合方法]]。

## 常見誤解

**「質性發現不可推論，因為樣本很小。」** 它們通常不具*統計*可推論性，卻經常具*概念*可推論性——它們所指認的機制與動態會轉移到其他場域，即使頻率不會。一場解釋學生為何不信任家教的焦點團體，產生了一個問卷產生不了的機制；因為它沒有信賴區間就丟掉它，等於丟掉真正能帶著走的那一部分。

**「AI 現在會做質性分析了，所以這個方法可以擴規模。」** 它擴的是編碼，不是詮釋。這種做法行得通的地方，都是因為編碼任務先被做成可比的——一項研究把 **15 個固定情境** 套用到 **20 所大學** 的公開政策上，得出 **300 個可比的分類**，那是結構化工具的設計，而不是開放的詮釋性設計。質性工作的洞見在於類別的建構，而那是模型繼承的，不是它生產的。

**「飽和是參與者人數的屬性。」** 它是分析的屬性：當新資料不再產生新編碼時，你就停。兩項樣本數相同的研究，可能離飽和一樣遠——這就是為什麼一份把參與者人數當成充分性證據的報告，並沒有就覆蓋率證明任何事。

**「量化與質性發現彼此競爭。」** 它們回答不同的問題：問卷告訴你有多少學生不信任家教，訪談告訴你為什麼。把它們當成對同一件事的敵對說法，會產生一種虛假的二選一，而文獻回顧章節不斷在複製它。
