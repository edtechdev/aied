---
title: 量化研究
created: "2026-12-09T04:04:59-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/quantitative-research"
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
assessment: [educational-measurement]
research_method: [survey, experiment]
confidence: high
methods: [quantitative-research, research-methods-aied]
connected_concepts: [longitudinal-research, research-methods-aied, qualitative-research, mixed-methods-research, educational-measurement, item-response-theory, rct, learning-gains, student-engagement, self-efficacy, technology-acceptance-model, self-report-measures]
connected_articles: [access-not-enough-ai-tutoring-2026, genai-can-harm-teaching-rct-2026, acceptance-ai-english-tools-2026, tian-genai-learning-adoption-pathways-2026, teacher-education-ai-literacy-sdt-2026, jin-glat-genai-literacy-assessment, ai-lms-middle-school-longitudinal, adaptive-pretesting-retention, synthetic-educational-data-structural-fidelity-2026, liu-course-integrated-ai-tutoring-rct-2026, sriram-ethical-ai-medical-education-bibliometric-2026, li-nursing-genai-interaction-self-regulated-learning-2026, wang-ai-disruption-design-innovation-competence-2026, callejon-gil-explainable-ai-entrepreneurial-intention-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **量化研究** —— 一組蒐集並分析*數值*資料，以描述模式、檢驗關係、估計因果效果的實證方法。在[[ai-education|教育中的 AI]] 中，量化方法衡量 AI 工具是否及如何影響[[learning-gains|學習成果]]、[[student-engagement|學生投入]]、[[motivation|動機]]與[[self-efficacy|自我效能]]，並對 AI 使用的心理與行為機制進行建模。它們提供廣度、精確度與因果推論力，而這正是[[qualitative-research|質性方法]]為了深度與情境所交換掉的。

## 值得思考的問題

- 「使用[[intelligent-tutoring|AI 家教]]的學生成績更高」——在閱讀之前，這是關於因果還是相關的主張？哪一項證據能讓其中一方轉變成另一方？
- 橫斷面調查可以檢驗複雜的中介模型，卻永遠無法確立因果。為什麼兩個變項在調查中可能彼此相關，即使誰都不是對方的原因？你能想到在教育中，自己真的被這種相關誤導的方式嗎？
- 量化工具的價值取決於它所測量的東西，而工具可能測量錯誤的構念。當你填寫一份關於「信心」或「投入」的自我報告調查時，它實際上可能捕捉到什麼？你又會如何查明？
- 隨機對照試驗（RCT）隨機把[[learners|學習者]]分派到不同條件，以估計因果效果。隨機分派為什麼有力？而當「處理」是一項可能有所幫助的 AI 工具、且有部分學生被拒絕使用時，會出現哪些實務與[[ethics|倫理]]問題？
- 縱貫設計追蹤同一批學習者一段時間——這對於區辨被 AI 撐高的表現與持久的學習至關重要。為什麼單一時間點的高分快照，無法顯示學習是否真的發生？
- 量化研究提供廣度與因果力，質性研究提供深度與意義。在閱讀後面的配對之前，你認為數字單獨最可能在哪個學習主張上誤導過你？你又會加上哪種方法來檢查？

## 引言

量化研究涵蓋描述性設計（測量普遍率與模式）、相關／觀察性設計（檢驗變項之間的關係），以及實驗與準實驗設計（估計因果效果）。貫穿其間的是把觀察系統性地化約為數字並以統計方法分析，以及對**信度、效度與可推論性**的重視——這也是[[educational-measurement|教育測量]]的核心關切。

## 量化研究的主要取徑

### 縱貫與面板設計

對同一批學習者重複測量，會把相關轉變成一條軌跡：面板模型把穩定的特質與特定時點的變化分開，成長模型則估計跨波次變化的形狀與速率。設計家族、在 AI 研究中特別容易造成傷害的威脅（樣本流失、工具漂移、被協助的表現），以及較強的範例，都放在[[longitudinal-research|縱貫研究]]頁面處理。

### 調查與相關研究
橫斷面調查測量自我報告的態度、知覺、動機、[[self-efficacy|自我效能]]與科技接受度，通常以迴歸或結構方程模型（SEM/PLS-SEM）建模，檢驗假設的關係與中介變項。這類研究主導了文獻，尤其是在接受度、動機與心理機制問題上。[[acceptance-ai-english-tools-2026|AI 輔助英語工具的接受度]]以 SEM 建立在[[technology-acceptance-model|TAM]]之上；[[tian-genai-learning-adoption-pathways-2026|GenAI 採用途徑]]使用 PLS-SEM、fsQCA 與重要性—表現分析；[[teacher-education-ai-literacy-sdt-2026|教師 AI 素養]]則使用以[[self-determination-theory|自我決定理論]]為基礎、經因素驗證的調查。

- **優勢：** 樣本大；涵蓋廣、成本低；可檢驗複雜的中介模型；對於難以觀察的態度具可行性。
- **限制：** 橫斷面資料無法確立因果；自我報告偏誤；便利抽樣限制了可推論性；中介效果是從共變推論而來，而非操弄而來。關於這些限制在工具端的處理，見[[self-report-measures|自我報告測量]]。
- **飽和中介模型無法檢驗自己的排序。** 一項針對 1,020 名護理學生單一波次的調查，把 1.36 的總效果拆成 0.92 的直接效果與 0.44 的間接效果（透過[[self-regulated-learning|自我調節學習]]，占總效果的 32.35%），而該模型的自由參數與觀察到的共變數一樣多，因此是依建構方式重現資料（[[li-nursing-genai-interaction-self-regulated-learning-2026|Li 等人（2026）]]）。
- **「部分」標籤可能建立在一個幾乎觸及零的信賴區間上。** 在 438 名中國大學生中，AI 使用到表現的直接路徑為 β = 0.18，95% CI (0.02, 0.34)（[[yuan-ai-assisted-learning-engagement-performance-2026|Yuan 等人（2026）]]）。
**接近零的總間接效果可能藏著兩條活路徑。** 在一項 568 名設計系學生的自我報告波次中，間接關聯經促進焦點為 0.0929、經預防焦點為 -0.0884，合計 0.0045，而直接路徑承擔了總效果的 98.7%（[[wang-ai-disruption-design-innovation-competence-2026|Wang 等人（2026）]]）。

### 實驗與準實驗研究
實驗隨機把學習者分派到不同條件（例如 AI 家教 vs. 人類家教，或 AI 鷹架 vs. 無協助），以估計對結果的因果效果。**隨機對照試驗（[[rct]]）**是內部效度的黃金標準。[[access-not-enough-ai-tutoring-2026|一項結合人類支持與 AI 家教的隨機田野研究]]與[[genai-can-harm-teaching-rct-2026|一項關於教學中生成式 AI 的 RCT]]，都以分派來分離因果效果。**準實驗**設計（前後測、無隨機化的配對組）在原班教室中更可行，但因果主張較弱。

[[kestin-ai-tutoring-outperforms-active-learning-rct-2025|Kestin 等人（2025）]]改採受試者內交叉設計：每位學生兩次接觸同樣的[[physics-education|物理]]內容，一次是在課堂上的[[active-learning|主動學習]]課程，一次是透過課程自己的 AI 家教，兩次前後都施測，因此每位學習者都是自己的對照，人與人之間的差異會抵銷。

- **優勢：** 因果推論最強；結果測量乾淨；支持效果量估計與效能主張。
- **限制：** 成本高、速度慢；人工條件降低生態效度；快速變動的 AI 工具使實驗很快過時；小樣本對效果偵測力不足；扣留有幫助的工具存在倫理限制。
- **群組隨機化的取用試驗需要檢查實際使用率。** 在處理組教室中約 15% 的學生曾使用該家教的情況下，研究的意向治療估計反映的是導入這項工具的效果——包括它所帶來的許可與替代——而不是個別使用場次的孤立效果（[[liu-course-integrated-ai-tutoring-rct-2026|Liu 等人（2026）]]）。

### 縱貫研究
縱貫設計追蹤同一批學習者一段時間，捕捉單一時點測量會漏掉的變化、成長與持久學習。[[ai-lms-middle-school-longitudinal|一項縱貫 LMS 研究]]追蹤學生一整個學年。縱貫設計對於區辨被 AI 撐高的表現與[[genai-performance-vs-learning|持久學習]]至關重要。

跨資料集的比較需要一個固定的工作點。一項對合成教育資料的結構檢查發現，以各資料集自己的閾值分析，會逆轉在共同工作點上成立的對比；而其替代比較只需要合成資料本身及其自身的置換——一種以置換為基礎的虛無模型，而非絕對閾值（[[synthetic-educational-data-structural-fidelity-2026|Inoue 與 Yasutake（2026）]]）。

### 計算與心理計量量化
量化方法也包括以工具直接測量構念——這是[[educational-measurement|教育測量]]與[[item-response-theory|項目反應理論]]的領域。[[jin-glat-genai-literacy-assessment|GLAT]] 是一份 20 題、以 IRT 驗證的量化工具；[[educational-measurement|測量工具]]橫跨[[ai-literacy|AI 素養]]、接受度與自我效能，提供了調查與實驗研究所依賴的經驗證量表。

書目計量分析是另一個量化家族：[[sriram-ethical-ai-medical-education-bibliometric-2026|Sriram 等人（2026）]]透過國家、機構與關鍵詞共現網絡，描繪 1,403 篇[[medical-education|醫學教育]]出版品，讀的是文獻的形狀，而不是評價其研究——這正是為什麼他們的結論（[[governance|治理]]研究未能跟上能力測試）是關於這個領域的主張，而不是關於學習的主張。

## 量化研究如何出現在教育中的 AI

- **效能與因果主張。** RCT 與準實驗檢驗 AI 工具是否改善學習（[[access-not-enough-ai-tutoring-2026|Robinson 等人，2026]]、[[genai-can-harm-teaching-rct-2026]]、[[adaptive-pretesting-retention|Akgun 等人（2026）]]）。

- **預註冊與複製。** [[chatbot-outreach-course-performance-2026|Meyer 等人（2026）]]在試驗前就陳明假設與分析計畫，並把隨機化比較彙整跨越兩個學期與兩門大型非同步課程，因此估計值建立在一個固定計畫與一次複製之上，而不是單一樣本。
- **機制建模。** SEM/PLS-SEM 檢驗 AI 採用與學習的中介與調節變項（[[tian-genai-learning-adoption-pathways-2026|Tian 等人（2026）]]、[[acceptance-ai-english-tools-2026|Wu 等人（2026）]]、[[teacher-education-ai-literacy-sdt-2026|Chiu 等人（2026）]]）。

- **區分個體內與個體間效果的面板模型。** [[genai-reliance-human-agency-collaborative-learning-2026|Wu 與 Lu（2026）]]在三波協作寫作資料上估計隨機截距交叉延遲面板模型，把學生之間穩定的差異與個體內的時間順序分開——這項區分才使得「依賴升高先於感知[[agency|能動性]]下降」的讀法成立，而不只是兩者同時發生。
- **測量與量表發展。** 量化工具的發展與驗證已有充分記載（[[jin-glat-genai-literacy-assessment|GLAT]]、[[educational-measurement|教育測量]]）。

- **表現與持久學習之別。** [[barcaui-chatgpt-cognitive-crutch-knowledge-retention-2025|Barcaui（2025）]]把 120 名學生隨機分派到 AI 輔助或傳統學習，並在介入後 45 天以一份突擊的 20 題測驗測量保留，因此結果是延遲之後仍存活的部分，而不是課程結束時出現的部分。

## 對實務的意涵

研究者可以在招募前登記主要結果以及該設計能偵測到的最小效果，因為這項承諾決定了幾個相關結果中的哪一個會被相信。

研究者可以在意向治療估計旁，報告有多少被分派者曾經使用該工具，使提供存取不被讀成使用的效果。

研究者可以在延遲後測驗學習，而不只在會話結束時測驗，因為有這樣做的設計把表現與持久保留分開了。

研究者可以偏好有測量基線或隨機順序的設計，而非單一波次共變數模型，因為完全參數化的模型依其建構方式就會重現資料。

政策制定者在一項數千名學生的研究被稱為大型時，可以要求提供叢集數與採用率，因為依講師分派會使有效樣本只剩幾十人。

研究者可以在比較資料集之前先固定一個工作點，因為以各資料集自己的閾值分析，會逆轉在共同工作點上成立的對比。


## 優勢與限制

- **優勢：** 精確度與統計檢定力；可推論到界定的人口；因果推論（配合實驗設計）；高效率的大樣本涵蓋；可累積且跨研究可比較。
- **限制：** 只捕捉可測量的部分，常漏掉過程、意義與情境（見[[qualitative-research|質性研究]]）；自我報告偏誤；工具可能測量錯誤的構念（見[[educational-measurement|測量問題]]）；相關不等於因果；相對於 AI 的變化速度，可能顯得人工且緩慢。
- **彙整在回顧尺度上可能失效。** 一項涵蓋 [[higher-ed|高等教育]]中 [[generative-ai|GenAI]] 的 103 項研究 PRISMA 回顧，因為設計、對照組與測量過於異質而沒有進行[[meta-analysis-systematic-review|後設分析]]，改為報告結果類型學的一致性 κ = 0.781（[[hawi-genai-higher-ed-uses-outcomes-risks-2026|Hawi 與 Samaha（2026）]]）。

量化與[[qualitative-research|質性]]方法是互補的——量化研究提供廣度與因果力，質性研究提供深度與意義。[[mixed-methods-research|混合方法設計]]把兩者結合。完整的各方法比較，以及實驗、調查、質性與其他設計之間的對照，見[[research-methods-aied|研究方法]]。

## 常見誤解

- **「意向治療估計描述的是工具做了什麼。」** 在一項群組隨機化的取用試驗中，**處理組教室裡約 15% 的學生曾使用該家教**，ITT 估計反映的是**導入**這項工具的效果，而不是使用它的效果。低使用率使 ITT 數字成為關於實施的陳述，而把它報告成工具效果，則誇大了實際測量到的東西。
- **「任務上的表現就是結果。」** [[barcaui-chatgpt-cognitive-crutch-knowledge-retention-2025|Barcaui（2025）]]把**120 名學生**隨機分派到 AI 輔助或傳統學習，並測量**保留**——這是把立即表現與持久學習分開的設計。只停在任務上的研究，測量的是比較容易的那個量。
- **「跨資料集比較很直接。」** 一項對合成教育資料的結構檢查發現，**以各資料集自己的閾值分析，會逆轉在共同工作點上成立的對比**。比較的正負號取決於一項分析選擇，而這正是預註冊工作點存在所要防止的那種脆弱性。
