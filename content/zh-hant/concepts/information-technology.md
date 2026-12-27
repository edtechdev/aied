---
title: 資訊科技教育
created: "2026-12-09T04:04:59-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/information-technology"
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
foundations: [ai-literacy, cognitive-offloading]
ethics: [equity-in-ai-education]
pedagogy: [professional-training]
discipline: [information technology, cs education]
audience: [administrators, curriculum designers, instructional designers, instructors, learners, policymakers]
level: [higher ed, adult learning]
confidence: high
institutions: [governance]
assessment: [academic-integrity]
connected_concepts: [cs-education, stem-education, business-education, vocational-education, higher-ed, professional-training, ai-literacy, academic-integrity, governance, cognitive-offloading, equity-in-ai-education]
connected_articles: [ai-gamification-security-education-2026, atif-dickson-deane-scaffold-shortcut-genai-srl-2026, genai-expertise-pathways-sysadmin, institutional-ai-policy-health-informatics-2026, lee-learner-question-types-ai-education-2026, student-mental-models-genai, student-regulatory-awareness-genai, bach-ai-flipped-learning-programming-2026, alban-yanez-responsible-genai-software-engineering-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **資訊科技教育** —— 計算教育的一個分支，培養實務工作者去選擇、部署、保護、管理並治理組織實際運作的社會技術系統，而不是把計算本身當作一門學科來研究。它最接近的鄰居、也是大部分邊界混淆的來源，是[[cs-education|資訊科學教育]]：電腦[[science-education|科學教育]]以演算法、程式設計與形式基礎為核心，而資訊科技教育以應用配置、網路安全、資料與資訊管理，以及這些系統的組織[[governance|治理]]為核心。[[generative-ai|生成式 AI]] 從兩個方向同時抵達這個領域——既是學生必須學會評估、保護與監管的對象，也是一種工具，會指導他們、分類他們的問題，並悄悄改寫他們正在被培養進入的[[professional-training|專業]]職涯路徑。

## 值得思考的問題

- 如果 AI 壓縮了歷史上用來養成資訊科技專業能力的「建構—失敗—除錯」循環，那麼一份[[curriculum-design|課程]]應該刻意保護哪些基礎能力，又有哪些可以交給工具？
- 學生知道學校的規定，卻仍說不出自己的使用是否合規。這是溝通失敗，還是說，以規則為主的工具根本不適合用來規範一種在個人帳號上私下進行的實務？
- 資訊科技教育介於資訊科學、商業與技職教育之間。AI 治理能力應該由誰負責——一門課、一條課程主軸，還是學程層級的學習成果？
- 如果一個 transformer 分類器能以大約 79% 的精確率區分高層次學習者問題，資訊科技學程究竟該不該把提問的[[formative-assessment|形成性回饋]]自動化？
- 學生對 GenAI 的心智模型大多是陳述性的、淺薄的。這能預測[[ai-misuse-learning-harm|誤用]]嗎？還是只反映了他們無法解釋自己其實做對了的決定？

## 引言

資訊科技教育是計算領域的應用支翼。它訓練人在組織內部讓系統運作起來——網路、資料庫、安全營運、健康資訊管理、電子化政府服務——而它的畢業生通常由專業團體與雇主評量，而不只是由學術界評量。相對於[[cs-education|資訊科學教育]]的獨特之處，在於分析單位。資訊科學教育以程式與演算法為對象；資訊科技教育以已部署的系統，以及實務工作者對它的判斷為對象。資訊科學爭論 AI 程式碼生成是否侵蝕程式設計技能，資訊科技則爭論 AI 故障排除是否侵蝕診斷技能、AI 起草的政策文件是否對任何人具約束力，以及畢業生能否治理他們所管理的資料系統。

鄰近學科以不同方式彼此重疊。[[stem-education|STEM 教育]]是母類別，共用其工具，但資訊科技教育更常是專業碩士或應用型學士學位，畢業生進入受監管的工作場所。[[business-education|商業教育]]透過資訊系統與電子化政府學程與之相鄰，這些學程經常與資訊科技課程共用課程與學生。[[vocational-education|技職教育]]是另一個職業鄰居：兩者都為實務而訓練，但技職學程針對的是界定明確行業中的技術員層級能力，而資訊科技教育假定抽象的系統推理，並培養出既撰寫治理文件、也遵循治理文件的人。[[higher-ed|高等教育]]指的是層級而非領域，而這個領域另有一層認證與法遵的要求——健康資訊學認證、學生所處理資料的 HIPAA 與 FERPA 義務——它形塑了什麼算得上是正當的課程。

這個領域中 AI 的獨特之處在於，同一項技術既是課程內容，也是[[pedagogy|教學法]]。彙整的證據都指向一個令人不安的主題：資訊科技教育目前的 AI 議程由誠信與工具採用主導，而這個領域自身工作場所所要求的治理、安全與資料倫理能力，大多出現在學生實際收到的文件之外。

## AI 如何出現在資訊科技教育中

- **[[game-based-learning|遊戲化]]的網路安全訓練。** Li 與同事建構了幾款簡短、適合行動裝置的遊戲，涵蓋從密碼安全到簡訊與電話詐騙辨識，結合測驗式、敘事式與[[simulation|模擬]]式設計，並採用 TikTok 小遊戲等互動形式，動機來自傳統影片訓練投入度低、效果有限（[[ai-gamification-security-education-2026|Li 等人，2026]]）。他們以 59 名大學生（9 位技術專家、50 位一般使用者）進行的兩層評估，報告的是改善網路安全投入與注意力的潛力，而非已證實的[[learning-gains|學習成果]]。
- **GenAI 作為[[self-regulated-learning|自我調節學習]]中的鷹架或捷徑。** 一項針對澳洲 267 名資訊科技[[graduate-education|研究生]]的[[mixed-methods-research|混合方法]]研究，區分了鷹架式的[[cognitive-offloading|認知卸載]]（[[learners|學習者]]釐清目標、產生想法、取得[[feedback|回饋]]後加以批判與調整，[[agency|能動性]]仍留在他們身上）與替代式卸載（幾乎不驗證就接受輸出，控制權轉移到工具）（[[atif-dickson-deane-scaffold-shortcut-genai-srl-2026|Atif 等人，2026]]）。信心形塑了取向：有信心的學生在目標設定與監控上行使自主，信心較低的同儕則把 GenAI 讀成捷徑或[[academic-integrity|不端行為]]。這個學生群體是有差異的，並非同質地具備 AI 素養；作者建議要求學生為 AI 輸出提出理由或加以調整，作為一項明確的[[learning-design|學習設計]]動作。
- **專業實務中被壓縮的專業養成路徑。** 十四場與資訊科技專業人員的半結構化訪談發現，GenAI 在故障排除、撰寫腳本與系統驗證中，既扮演類導師的指導者，也扮演縮短路徑的工具（[[genai-expertise-pathways-sysadmin|Abou Khamis 等人，2026]]）。不熟悉領域的表現被加速，減少了對歷史上養成專業能力的「建構—失敗—除錯」循環的暴露；AI 輔助的速度也重設了團隊與自我期待，產生一種雙速文化與生產力罪惡感。該研究把關於[[metacognition|後設認知]]成本與[[deskilling|技能退化]]的課堂顧慮，帶進[[professional-training|專業訓練]]與職場學習。

## 評量與資訊科技 AI 使用的學習者端

- **學習者的問題作為診斷訊號。** Lee、Atif 與 Kang 把 12 門資訊科技課程中 434 則真實學生提問，分類到三種[[constructivist|建構主義]]教學角色——知識傳遞者、促進者與共同學習者——並以[[human-in-the-loop-ai|人在迴路中]]的審查達成共識標記（Fleiss' kappa 0.60 升至 0.83），再把資料集擴增到 582 題平衡問題（[[lee-learner-question-types-ai-education-2026|Lee 等人，2026]]）。各班結果並不平均：DeBERTa 在事實性問題上得分 86.36% 準確率與 96.67% 精確率，促進者類別的精確率滑落至 78.79%，而微調後的 BERT 在共同學習者項目上有 92.00% 召回率，但精確率只有 74.19%。錯誤來自角色之間的概念相似性、學習者意圖模糊，以及領域措辭被誤讀為認知深度；作者警告擴增可能引入了詞彙捷徑，而這個只有 11 名學生、僅限資訊科技的樣本，也還不能推論到其他領域。
- **廣而淺的心智模型。** 從一門必修科技倫理課程中 86 名[[undergraduate-education|大學部學生]]繪製的 64 份可用概念圖，浮現五類心智模型：以技術流程為基礎、以教育工具為基礎、過渡型、後果覺察型與整合型（[[student-mental-models-genai|Ganguly 等人，2026]]）。每份圖都呈現陳述性知識，25 份呈現程序性，17 份呈現條件性，只有 9 份整合了三者。技術叢集與社會—規範叢集相距甚遠，作者將其讀為[[ai-literacy|AI 素養]]與[[ethics|倫理]]意識分別發展；他們主張，以誠信為中心的指引只處理了學生如何概念化這項工具的其中一個向度。
- **規則已知，合規卻不確定。** 一項針對商業資訊系統與電子化政府學程 151 名大學部學生的調查發現，多數學生積極使用 GenAI，但超過半數不確定自己的使用是否符合機構規範。[[regulation|法規]]意識與實際行為之間的關聯只有弱到中等，且依賴的多是私下取得的工具，而非機構提供的工具（[[student-regulatory-awareness-genai|Bischof 等人，2026]]）。知道規則，並不能強烈預測學生做了什麼。

## 機構政策與治理落差

- **是指引，不是政策。** 一項對全部 48 個經認證的健康資訊學與健康資訊管理碩士學程的環境掃描發現，40 個（83%）至少有一份公開的 AI 文件，但最常見的文件類型是諮詢性指引（21 個，53%），而非正式政策（7 個，18%）（[[institutional-ai-policy-health-informatics-2026|Eldredge 等人，2026]]）。學術誠信主導了詞彙（n = 139），領先引註（n = 59）與[[assessment|評量]]（n = 50），而 HIPAA（n = 5）、FERPA（n = 11）、公平取用（n = 2）與揭露要求（n = 1）幾乎不存在，電子健康紀錄則完全未被提及。潛在狄利克雷分配產生四個主題，圍繞誠信、學生 GenAI 使用、大學研究工具與 ChatGPT 互動。由於只分析了公開文件，作者把[[privacy|隱私]]與公平語言的缺席，視為關於已公布指引的發現，而不是關於機構實務的發現。
- **公平的盲點。** 包容（n = 9）、[[accessibility|可及性]]（n = 9）、調整措施（n = 4）與公平取用（n = 2）出現的比率，無法支持任何「[[equity-in-ai-education|公平]]已被處理」的主張，即使有數個學程要求課程作業使用 AI。連同對專業[[governance|治理]]能力的單薄處理，這是這批證據留下的最清楚設計任務：把誠信規則連結到這些畢業生將負責執行的取用、隱私與資料治理條款。

## 實務意涵

**給教師**

- 在把任何回饋分流自動化之前，報告各班的精確率，而不是總體準確率。促進者類別的精確率數字，才決定了有多少學生會收到錯誤的協助。
- 把解釋本身當作一項交付成果來教，讓「說不清楚的勝任」能與誤用區分開來。
- 閱讀[[educational-policy-ai|機構政策]]時，區分指引與治理，並追問當流程管線中的工具出錯時，誰負責任。

**給開發者**

- 依學習者類別公布混淆矩陣；一個在事實性問題上強、在共同學習者貢獻上弱的模型，會系統性地漏掉[[collaborative-learning|協作]]類案例。
- 不要把分流分類器定位成促進者的替代品。在 74-79% 的精確率下，它只是分流輔助。

**給學程設計者**

- 建構這個領域所缺的治理產物：指名責任、審查節奏與事件處理路徑。一份 AI 指引文件能回應認證問題，卻回應不了問責問題。

## 常見誤解

**「資訊科技教育就是加上更多廠商工具的資訊科學教育。」** 邊界在於研究對象。資訊科學教育以演算法、程式設計與正式基礎為核心；資訊科技教育以應用配置、網路安全、資料與資訊管理，以及社會技術系統的組織治理為核心。這項區分改變了[[intelligent-tutoring|AI 家教]]應該擅長什麼：資訊科技學習者需要對已部署系統失效模式的判斷，而不是關於某個計算的證明。

**「一個準確到能辨識問題類型的分類器，就準確到能自動化形成性回饋。」** 總體準確率掩蓋了真正要緊的各類別誤差。在事實性問題上，最好的模型達到 **86.36%** 準確率與 **96.67%** 精確率，但促進者的精確率降至 **78.79%**，而共同學習者 **92.00%** 的召回率只伴隨 **74.19%** 的精確率。自動化會把其中大約四分之一導向錯誤的介入——而且錯誤集中在教學上有趣的類別，而不是容易的類別。

**「多數學程都有一份 AI 文件，就代表 AI 治理已經到位。」** 在對全部 **48 個經認證**的健康資訊學與健康資訊管理碩士學程的環境掃描中，**40 個（83%）**至少有一份公開的 AI 文件——但這項發現的標題是指引，不是政策。一套已公布的建議不是治理機制：它既不指派責任，也不指明系統失效時會發生什麼。

**「說不清自己 AI 輔助決定的學生，就是在誤用 AI。」** 另一種解釋是：他們說不清一個自己其實做對了的決定。資訊科技工作充滿了理據隱默的勝任實務，而把說不清的勝任當成不端，是把教學目標誤診為紀律問題——它需要的是解釋的練習，而不是一條政策。
