---
title: 環境教育
created: "2026-12-09T04:04:59-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/environmental-education"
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
foundations: [ai-education]
pedagogy: [inquiry-based-learning, situated-learning, critical-pedagogy]
technology: [generative-ai, llm, open-source]
ethics: [sustainability, ethics, global-south]
institutions: [educational-policy-ai, governance]
discipline: [environmental education]
confidence: medium
connected_concepts: [sustainability, global-south, critical-pedagogy, inquiry-based-learning, science-education, engineering-education, teacher-education, curriculum-design, ethics, governance]
connected_articles: [daniel-ai-sustainability-scoping-review-2026, ai-assisted-inquiry-ssi-climate, aied-carbon-footprint-reporting, llm-environmental-impact-student-usage-2026, shen-sustainable-ai-knowledge-base-cs-education-2026, liu-ai-sustainable-engineering-education-2026, riandi-teacher-ai-green-energy-education-2026, talebzadeh-ai-green-education-2026, alsuhaymi-sustainable-education-ai-digitalization-2026, zhu-e3-hot-embodied-intelligence-sustainable-learning, beghi-teaching-environmental-science-communication-multimodal-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **環境教育** —— 關於氣候、永續性與自然世界的教學，在[[ai-education|教育中的 AI]]裡同時成為兩件事：一是 AI 可透過[[inquiry-based-learning|探究]]與[[situated-learning|情境]]學習來支持的一門學科，二是 AI 本身加上的成本——因為每台學生筆電上跑的耗能[[llm|語言模型]]，都帶著自己的環境足跡。這兩半被放在一起處理，因為用高碳排工具來教的[[sustainability|永續性]]教育，會引出任何單一框架都無法獨自回答的問題。

## 值得思考的問題

- 「AI 與環境教育」可以指兩種非常不同的事：用 AI 來*教*氣候與永續性，以及降低*使用 AI* 在課堂上造成的環境成本。你在自己的機構裡聽到的是哪一種——而哪一種有預算科目跟著？
- 如果一所[[higher-ed|大學]]用耗能的[[llm|大型語言模型]]在每台學生筆電上教氣候科學，它是在推進環境教育，還是在削弱它？答案要能是「兩者皆是」，必須有什麼條件成立？
- [[ai-assisted-inquiry-ssi-climate|一項實驗]]發現，AI 輔助的探究比單純探究更能改善氣候決策，而增益集中在最弱的步驟上。你會在課堂上信任一個 AI 支持的氣候單元嗎？你會需要先看到什麼？
- 幾乎沒有[[ai-education|AIED]]論文報告自己的運算量或碳足跡。未被報告的[[sustainability|永續性]]衝擊是研究問題、採購問題、教學問題，還是以上皆非？

## 引言

**環境教育**培養[[learners|學習者]]對生態系統、氣候與人與環境相互依存的理解，以及據此行動的性情與能力。它在制度上常被框定為永續發展教育（ESD）或「綠色教育」。在教育中的 AI 情境裡，這個詞帶著一股貫穿整個領域、卻未必總被點名的張力。這股張力把**AI 作為環境教育的工具**（用[[generative-ai|生成式]]工具教氣候與永續內容）與**AI 自身的環境足跡**（機構所部署模型的碳、水與能源成本）對立起來。這是不同的問題，有不同的證據、行動者與補救方式；把兩者混為一談——如若干論文與多數策略文件所做的那樣——就無法說清誰該為哪件事負責。([[daniel-ai-sustainability-scoping-review-2026|Daniel 等，2026]])([[aied-carbon-footprint-reporting|Eimler 等，2026]])

## 兩種被稱為「以 AI 進行環境教育」的事

- **AI 用於環境教育** —— 用 AI 教環境內容、建立永續意識，或支持綠色技能。這一半有框架、有一項[[teacher-role|教師]]調查研究，還有一項課堂實驗。
- **教育中 AI 的足跡** —— 教學所用模型與基礎設施的排放與資源使用，不論科目為何。這一半有一份報告實務的回顧、一項工程[[benchmark|基準測試]]，以及一項小型的介面研究——而關於「用於環境教育的 AI」的足跡，則完全空白。

第三條較弱的支線把「永續學習」當成[[pedagogy|教學]]屬性而非環境屬性：指學習能持續並遷移，而不被[[cognitive-offloading|認知卸載]]短路。它共用永續性的詞彙，但並不是一項環境主張。([[zhu-e3-hot-embodied-intelligence-sustainable-learning|Zhu 等，2026]])

## 用 AI 教環境與氣候主題

最強的證據是一項三組準實驗，以氣候變遷作為社會性科學議題。在結構化的[[inquiry-based-learning|探究]]任務中與 AI 夥伴合作的學生，在決策[[rubrics|評分規準]]上勝過僅做探究的同儕（d = 0.69）與傳統講述（d = 1.88），且增益最大之處正是學生進入時最弱的步驟——監測與調適性管理，以及產生替代方案。AI 條件是*外加於*探究，而非取代探究；資料蒐集與分析則完全沒有把組別區分開來，這意味著 AI 支持的是關於取捨的推理，而不是證據蒐集。([[ai-assisted-inquiry-ssi-climate|Gousopoulos，2026]])

在[[curriculum-design|課程]]層次，AI-SEE 架構以四大支柱（智慧驅動、綠色賦能、責任引領、實踐整合）把 AI 橫向整合進[[engineering-education|工程課程]]，而不是當成外掛式的永續模組；一項 144 名學生的先導研究報告指出，永續意識與行為[[student-engagement|投入]]在個人、學業、專業與社會層面均有提升。作者提醒，這是來自中國一個交通運輸方案的單一機構、自陳、單一時間點的訪談證據。([[liu-ai-sustainable-engineering-education-2026|Liu 等，2026]])

兩項較小的研究處理設計端。在永續發展教學法的限制下，AI 輔助的[[learning-design|教學設計]]改善了職前教師的教案，效果量大到難以置信（d = 2.80，28 組，無對照組）。另有一項針對 122 位在職教師的結構方程模型研究發現，在科學與綠色能源任務上*實際*使用 AI，加上參與開發符合 ESD 的教材，能預測 AI 整合能力，而抽象的 AI 知識與態度則不能——不過二分式的[[self-report-measures|問卷]]與薄弱的知識構念，限制了它能推論多遠。([[talebzadeh-ai-green-education-2026|Talebzadeh（2026）]])([[riandi-teacher-ai-green-energy-education-2026|Riandi 等，2026]])

戶外與田野情境是獨立的一條支線，也是最薄的一條。一項初步回顧辨識出 60 筆紀錄、評估 24 篇全文、納入 12 項戶外教育中的 AI 研究；應用集中在輔助分類、資料品質、紀錄與假設生成，幾乎都在中等教育或研究情境，而作者並未發現學習成效改善的穩健證據。他們的六階段循環把[[inquiry-based-learning|探究]]放在第一位：AI 只在第四階段出現，此時學生已在沒有 AI 的情況下提出假設，而每一項產出都要對照觀察、野外圖鑑與教育者來檢核（[[peluso-cassese-outdoor-education-ai-framework-2026|Peluso Cassese 等，2026]]）。

## 教育中 AI 的環境足跡

這一半是證據最薄的地方。一項回顧 AIED 2025 全部 396 篇會議論文的研究發現「採用 LLM 卻不揭露」：多數專案使用[[llm|大型語言模型]]，85 篇報告了任何運算成本，只有 57 篇提到環境衝擊——而且使用的指標彼此不相容，因此這個領域無法匯總自己的證據。作者主張，不報告環境成本本身就是一種[[ethics|倫理]]關切，並提出一套[[open-source|開源]]方法（CodeCarbon，加上對專有模型的雙參數 FLOPs 估計）。([[aied-carbon-footprint-reporting|Eimler 等，2026]])

在學習者這一側，一項在即時使用 LLM 時揭露延遲—碳排取捨的生態回饋介面，在一門運算倫理課程中對 89 位資訊科學[[undergraduate-education|大學部]]學生進行研究：學生在約 45% 的低延遲互動中選擇低碳模式，但在高延遲時不到 5%，而永續意識顯著提高了這個選擇。樣本小、技術背景也異常豐富，但這是唯一直接顯示足跡資訊真能移動學習者的證據——而它顯示的綁定限制是耐心，不是價值觀。([[llm-environmental-impact-student-usage-2026|Kim 等，2026]])

減緩的證據來自一套地端[[cs-education|資訊科學]]知識庫助理，跑在單一張消費級 GPU（12 GB VRAM）上、使用開放授權內容：最佳情況每次查詢 1.8 mWh——約等於 30 名學生各送出十次查詢的一堂課 0.54 Wh——並以量化感知的[[llm-training-and-fine-tuning|微調]]同時抑制壓縮本身造成的準確率下降與[[hallucination-risk|幻覺]]上升。這是工程基準測試，不是學習研究，但它顯示足跡問題也有設計槓桿（接地、量化、部署位置），而不只是使用紀律的槓桿。([[shen-sustainable-ai-knowledge-base-cs-education-2026|Shen 等（2026）]])

## 綠色技能、永續意識與教師量能

這些研究合起來描繪出一項分配不均的綠色技能議程：永續意識作為課程成果、符合 ESD 的教材開發作為教師能力的機制，以及氣候決策作為可測量的推理技能。價值批判支線提供了但書：一項概念分析主張，AI 對永續教育的貢獻是**有條件的、以治理為中介的**，唯有當採用被置於明確的教育價值與以人為中心的目的之下時，AI 才支持永續性——這把[[governance|治理]]與[[critical-pedagogy|批判教育學]]放進環境教育之內，而不是擺在旁邊。([[alsuhaymi-sustainable-education-ai-digitalization-2026|Alsuhami 等，2026]])

組織這批文獻的[[meta-analysis-systematic-review|範圍回顧]]提供了這個領域對自身規模的評斷：應用集中在能源管理、氣候監測與綠色校園方案，但規模有限，往往缺乏倫理或環境指引，而許多研究仍停留在概念或小型先導階段。涵蓋範圍偏重北美與歐洲，來自[[global-south|全球南方]]的研究除了少數南非研究之外幾乎付之闕如。([[daniel-ai-sustainability-scoping-review-2026|Daniel 等，2026]])

## 證據尚未確立的事

- **針對環境教育本身的足跡證據付之闕如。** 碳與能源數字來自一般 LLM 研究與一項資訊科學情境的基準測試；沒有任何研究測量 AI 支持的氣候或 ESD 課程的環境成本。
- **足跡介入的學習增益證據付之闕如。** 生態回饋在類實驗室研究中改變了選擇；沒有任何研究顯示它改變習慣、[[assessment|評量]]結果或採購。
- **課程框架的因果證據付之闕如。** AI-SEE 是單一場域的自陳案例，E3-HOT 是未實作研究的設計藍圖；SDP 教案設計的結果沒有對照組。
- **大規模或跨情境證據付之闕如。** 此處每一項實證結果都是單一場域，而教師研究建立在小型立意取樣與薄弱工具之上。
- **這兩半很少被放在一起研究**，儘管兩者都作用於同一間教室。

## 實務意涵

1. **說清楚你在回答哪一個問題。** 把「永續性」同時用在「用 AI 教氣候」與「AI 自身足跡」的策略，會掩蓋[[daniel-ai-sustainability-scoping-review-2026|Daniel 等（2026）]]所辨識出的課責缺口；把兩份議程分開，各自有各自的負責人。
2. **把足跡揭露當成領域的基礎設施。** 在準確率旁邊報告運算量與碳排——即使測量不完美也附上永續聲明——是走出指標不相容問題的唯一途徑。
3. **為沒有耐心的學習者設計。** 如果低碳選項要付出可感知的延遲代價，多數學生不會選它：把延遲壓低、把控制項攤開，並用具體的結果語言描述衝擊，而不是抽象的碳單位。
4. **在教學法允許的地方偏好更輕的部署。** 把模型接地在授權的本地資料集上，並以微調搭配量化，以一小部分的能源得到可用的準確率——在大規模雲端推論之前，先重用這個模式。
5. **透過教材開發而非意識宣傳建立教師能力**，並補上[[global-south|全球南方]]的缺口，而不是從北美與歐洲情境進口證據。

## 常見誤解

- **「AI 在環境教育中主要提供資訊。」** 被測到的增益在於**決策**：在結構化的[[inquiry-based-learning|探究]]任務中與 AI 夥伴合作的學生，在決策測量上勝過僅做探究的同儕（**d = 0.69**）與傳統講述（**d = 1.88**），且增益**集中在最弱的步驟**。效果在於推理品質，出現在學生最弱的地方。
- **「探究本身就是有效成分。」** AI 輔助的探究**比單純探究更能改善氣候決策**，因此 AI 的貢獻是外加於教學結構，而不是可以與之互換的。
- **「小樣本的大效果仍然是大效果。」** 在永續發展教學法下，AI 輔助的[[learning-design|教學設計]]**以 28 位參與者得到 d = 2.80 的教案改善**——審查者自己的用詞是*難以置信地大*，而來自那種樣本的效果量，該被當成訊號而不是估計值。
