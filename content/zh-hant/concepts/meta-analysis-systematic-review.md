---
title: 後設分析與系統性回顧
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/meta-analysis-systematic-review"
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
connected_faqs: [reporting-interpreting-aied-research]
research_method: [literature review]
page_kind: [evaluation]
confidence: high
methods: [ai-ed-evaluation, meta-analysis-systematic-review, research-methods-aied]
connected_concepts: [interpreting-and-applying-aied-research, research-methods-aied, rct, ai-ed-evaluation, ai-assisted-educational-research, benchmark, educational-measurement, assessment-validity, learning-gains, summative-assessment, ai-education, higher-ed, simulation]
connected_articles: [edurev-100741-tpack-genai-review, genai-meta-analysis-programming-learning, ai-vocational-education-training-review, ai-collaborative-learning-systematic-review, genai-higher-education-systematic-review-2026, zerkouk-comprehensive-review-its-2025, chatgpt-critical-creative-thinking-review, stanford-evidence-base-ai-k12-2026, liu-ai-literacy-interventions-meta-analysis-2026, genai-writing-performance-meta-analysis-2026, ai-literacy-heptagon-2026, genai-scenario-based-healthcare-education-2026, alsheikh-mapping-ai-integration-higher-education-2026, agarwal-ethical-values-norms-aied-2026, li-language-educators-genai-review-2026, dabaghi-ai-dyslexia-education-review-2026, riedmann-reinforcement-learning-education-review-2026, weidlich-chatgpt-effect-search-cause-2025, bartos-ai-learning-meta-meta-analysis-2026, oneill-presumed-effective-meta-analysis-2026, teacher-intervention-k12-ai-based-instruction-2026, chen-digital-ai-foreign-language-skills-meta-analysis-2026, jing-genai-learning-outcomes-higher-ed-meta-analysis-2026, yu-k12-ai-education-ai-literacy-meta-analysis-2026, yalcin-genai-programming-education-systematic-review-2026, genai-cognitive-offloading-learner-agency-review-2026, khodjaev-genai-outcomes-meta-analysis-2026, tie-responsible-genai-use-academic-writing-review-2026, kim-ai-embodied-learning-review-2026, govea-sotomayor-personalized-learning-meta-analysis-2026, schroeder-ai-assisted-data-extraction-systematic-reviews-2026, ngo-genai-learning-outcomes-scoping-review-2026, shehata-llm-pedagogy-synthesis-2026, ling-knowledge-structures-thematic-evolution-ai-theoretical-education-2026, aray-araauz-ecuador-genai-systematic-mapping-review-2026, otto-fragmented-yet-concentrated-meta-analysis-overlap-2026, min-young-meta-analysis-chatgpt-influence-learning-2026, garcia-carreno-genai-risks-benefits-systematic-review-2025, dos-chatgpt-higher-education-systematic-review-2025]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **後設分析與系統性回顧** —— 研究者用來彙整與評讀一批研究、而非執行單一新實驗的證據合成方法家族。**系統性回顧** 以一套透明、可重現的流程，針對一個聚焦的問題檢索、篩選、評讀並合成文獻；**後設分析** 則更進一步，以統計方式合併符合條件研究的效果量，產生加權的摘要估計並檢驗調節因子。在[[ai-education|教育中的 AI]] 領域，這些方法是建立證據基礎的核心：確認 AI 工具是否有效、在什麼條件下有效、對誰有效，同時也揭露研究缺口、偏誤與領域的方法學品質。([[genai-meta-analysis-programming-learning|Maier et al., 2026]])([[zerkouk-comprehensive-review-its-2025|Zerkouk et al. (2025)]])

## 值得思考的問題

- 想像你讀了十篇探討 AI 家教是否有效的研究——兩篇顯示大幅進步，三篇顯示毫無差異，五篇顯示小幅正向效果。你會如何決定該下什麼結論？這個張力正是系統性回顧與後設分析被設計來化解的問題。
- 系統性回顧與後設分析常被當成同一件事，但兩者不同：回顧依一份留有紀錄的流程進行合成，後設分析則以統計方式合併效果量。即使已有一份嚴謹的回顧，什麼情況下合併效果量會不恰當，或根本不可能？
- 系統性回顧位居證據階層的頂端，部分是因為它們彌補了樣本過小、設計異質，以及研究之間結果相互衝突等問題。你在何處見過單一戲劇性的研究左右了輿論，儘管合併後的證據其實混雜得多？
- 後設分析產生一個加權的摘要估計——一個像「平均效果為 0.125 個標準差」的單一數字。這個合併平均值對於效果有所差異的條件、學習者或情境，究竟遮蔽了什麼——而這對你是否據此行動有何影響？
- 兩種方法都承諾採用透明、可重現的流程（通常是 PRISMA），正因為檢索什麼、納入什麼的選擇本身就可能使結果產生偏誤。對於一份不揭露其檢索與篩選決定的回顧，你會給多少信任？

## 引言

系統性回顧與後設分析位居傳統證據階層的頂端，正因為它們合成了許多個別研究，彌補了任何快速變動的應用領域都會出現的樣本過小、設計異質與結果衝突。在教育中的 AI 領域，新工具與新研究不斷湧現，回顧扮演盤點的關鍵角色：描繪哪些主題已被研究、彙整已知的內容，並標記證據薄弱或方法學不足之處。它們與提供[[qualitative-research|質性]]合成的敘事型或整合型文獻回顧不同，差別在於對有紀錄流程的承諾，以及（就後設分析而言）統計合併。([[ai-literacy-heptagon-2026|Hackl et al., 2026]])

## 系統性回顧與後設分析的差異

| | 系統性回顧 | 後設分析 |
|---|---|---|
| **核心活動** | 依有紀錄的流程檢索、篩選、評讀並合成研究 | 以統計方式合併符合條件研究的效果量 |
| **產出** | 敘事／主題式合成與證據地圖，通常附 PRISMA 流程圖 | 附信賴區間的合併效果估計，以及調節因子分析 |
| **統計合併** | 選用（許多回顧屬質性） | 必要 |
| **適用時機** | 描繪零碎分散的文獻，回答「哪些主題被研究過、顯示了什麼？」 | 當存在多項可比的[[quantitative-research|量化]]研究時，回答「整體效果有多大？」 |
| **優勢** | 範圍與評讀透明、可重現 | 提高檢定力與精確度；能偵測調節因子與異質性 |

兩者都遵循 **PRISMA**（Preferred Reporting Items for Systematic Reviews and Meta-Analyses）作為報告標準，該標準記錄檢索、篩選與[[inclusive-learning|納入]]的過程，以達成[[explainable-ai|透明]]與可重現。整合型回顧可能遵循 PRISMA 原則以求透明，但不會進行統計合併。([[ai-collaborative-learning-systematic-review|Kovari, 2025]])([[ai-literacy-heptagon-2026|Hackl et al., 2026]])

## 教育中 AI 的證據合成

### 回顧能達成什麼

教育中 AI 的系統性回顧與後設分析有幾項截然不同的用途：

- **建立證據基礎** —— 判定 AI 工具（家教、[[feedback|回饋]]、[[assessment|評量]]、[[conversational-ai|聊天機器人]]）是否帶來[[learning-gains|學習成效]]，以及成效幅度多大。
- **描繪領域及其缺口** —— 範疇回顧記錄哪些主題已被研究、證據集中在何處、哪裡仍有缺漏（例如職場情境、非英語文獻、失敗案例）。([[ai-vocational-education-training-review|Deutscher et al., 2026]])
**回報頻率時，要計「紀錄」而非「研究」。** 在一項從 21,720 筆紀錄納入 31 項研究的範疇回顧中，五項研究就提供了 192 筆實務紀錄中的 62 筆，因此這些百分比描述的是擷取出的材料，而非獨立觀察值或盛行率（[[tie-responsible-genai-use-academic-writing-review-2026|Tie, Gil Ortega and Zhao (2026)]]）。
- **辨識調節因子與條件** —— 後設分析檢驗效果是否因[[learners|學習者族群]]、領域、AI 系統類型或研究設計而異，從而揭示工具對誰有效、在什麼條件下有效。但調節因子的可信度取決於其背後的研究：在[[genai-writing-performance-meta-analysis-2026|一項 2026 年針對 GenAI 支持之 L2 寫作的後設分析]]中，唯一通過方法學控制考驗的調節因子是研究的偏誤風險分類；某個在次群組分析中看似顯著的教學模式差異，在納入研究品質與樣本量之後便瓦解。承載效果的是方法學品質，而非教學法——因此看似成立的教學法調節因子，值得與合併估計受到同等檢視。虛無的調節因子則從反面傳達同樣的教訓。在[[chen-digital-ai-foreign-language-skills-meta-analysis-2026|Chen 與 Wei 針對數位與 AI 科技促進外語能力的後設分析]]（40 項研究、3,367 名參與者、合併 g = 0.962）中，存活的調節因子是研究設計（準實驗 g = 1.019，對比真實驗 g = 0.474）、介入時長與工具數量。語言技能類型、科技類型、教育階段、場域與樣本量則未顯示顯著的組間差異，而作者結論：成效無法歸因於某個科技標籤或某個技能類別。[[yu-k12-ai-education-ai-literacy-meta-analysis-2026|Yu 與同事針對 K-12 AI 教育的後設分析]]（16 項研究、57 個效果量、g = 0.892）發現其三項受檢調節因子（出版來源、出版年份、學校階段）全數為虛無，並將殘餘異質性（I2 = 94.68%）解讀為該領域根本尚未對如何測量[[ai-literacy|AI 素養]]取得共識的證據。當調節因子回到虛無而異質性仍居高不下，合成結論往往同時關於結果構念或初級研究設計，而不只是關於介入本身。
- **揭露方法學品質** —— 回顧經常發現領域依賴檢定力不足、前實驗或準實驗設計，以及立即的後測，因而使結論趨於保守（[[ai-vocational-education-training-review|Deutscher et al., 2026]]、[[zerkouk-comprehensive-review-its-2025|Zerkouk et al. (2025)]]）。對實際作為的報告薄弱也是這幅圖像的一部分，它限制了後續任何合成所能說的內容。[[yalcin-genai-programming-education-systematic-review-2026|Yalcin 與同事針對程式設計教育中 GenAI 的系統性回顧]]在其 46 項研究中，有 26 項無法辨識出教學取向，46 項中有 32 項出現在研討會論文集。該回顧因此只能為不到一半的納入研究編碼教學法，最後呈現的是混雜的成效證據：部分研究顯示考試與程式能力提升，另一些則相對於教師回饋未見顯著差異。合成會繼承其領域的報告習慣。
- 回顧也可能未能審視自身的語料。一項涵蓋 45 項研究、關於 AI 在[[libraries|圖書館服務]]（2019–2025）的合成，按效益而非研究設計或效果估計來引用作者，於是同一批研究同時支持了成效改善與基礎設施障礙；它還兩次報告其納入集合——先是 45 項研究，後是 155 項（[[giwa-ai-library-education-national-development-2026|Giwa and Giwa, 2026]]）。

篩選信度可能取決於構念：在一項涵蓋 123 項 GenAI 研究、關於[[cognitive-offloading|卸載]]與[[agency|學習者能動性]]的 PRISMA-ScR 範疇回顧中，標題／摘要階段的一致性（Fleiss' κ = 0.7103）在全文階段降至 κ = 0.4884；作者將其歸因於「廣泛的 GenAI 相關性」與「對機制有實質相關性」之間的詮釋界線（[[genai-cognitive-offloading-learner-agency-review-2026|Wang et al. (2026)]]）。

### 教育中 AI 的實例

- **[[genai-meta-analysis-programming-learning|GenAI 與程式設計的後設分析]]** —— 合併關於生產力與學習取捨的證據，發現生產力顯著提升、但學習成效未顯著增加（g ≈ 0），說明後設分析有能力區分短期效率與持久學習。([[genai-meta-analysis-programming-learning|Maier et al., 2026]])

- **[[edurev-100741-tpack-genai-review|從 TPACK 視角看 GenAI 與學生學習的後設分析]]** —— 合併 71 項研究（74 個效果量），得出中至大的效果（g = 0.752），且其分解並不均勻：認知（g = 0.831）與情意（g = 0.729）成效強勁，但行為投入的效果小而無顯著（SMD = 0.057, p = 0.828）（Liu & Zhong, 2025）。
- **[[ai-vocational-education-training-review|AI 在技職教育與訓練（VET）的系統性回顧]]** —— 首份涵蓋 26 項研究的系統性回顧，記錄了名為[[constructivist|建構主義]]、實為行為主義的落差，以及職場研究的缺席。([[ai-vocational-education-training-review|Deutscher et al., 2026]])

- **[[genai-higher-education-systematic-review-2026|GenAI 在高等教育的系統性回顧]]** —— 描繪五年期間的機會、挑戰與[[pedagogy|教學法]]創新。
- **[[zerkouk-comprehensive-review-its-2025|ITS 綜合回顧]]** —— 針對[[intelligent-tutoring|智慧型教學系統]]的系統性回顧，著重方法學嚴謹度。
- **[[chatgpt-critical-creative-thinking-review|ChatGPT 與批判性／創造性思考的系統性回顧]]** —— 合成關於[[llm|LLM]] 使用究竟支持或侵蝕[[critical-thinking|高層次思考]]的證據。
- **[[stanford-evidence-base-ai-k12-2026|K-12 教育中 AI 的證據基礎]]** —— 檢視[[k-12|校園]]中 AI 家教證據的強度。
- **[[liu-ai-literacy-interventions-meta-analysis-2026|AI 素養介入的後設分析]]** —— 涵蓋 59 項研究（172 個效果、7,211 名參與者）的三層次後設分析，估計整體效果很大（g = 0.837），同時顯示成效因地區與學習成果焦點而異（以知識為焦點的介入優於以技能、態度或[[ethics|倫理]]為目標者）。
- **[[ai-literacy-heptagon-2026|AI 素養七邊形]]** —— 遵循 PRISMA 原則的整合型文獻回顧，示範了止步於後設分析之前的質性合成。([[ai-literacy-heptagon-2026|Hackl et al., 2026]])
- **[[chen-digital-ai-foreign-language-skills-meta-analysis-2026|數位與 AI 科技促進外語能力的後設分析]]** —— Chen 與 Wei（2026）合併 40 項實驗與準實驗研究（3,367 名參與者），得出大效果（g = 0.962，95% CI 0.765 至 1.159），異質性高（I2 = 85.178），出版偏誤檢定也支持該估計（Orwin 安全失效數 N = 5853；Egger 檢定 p = 0.84465）。最具啟發性的是設計調節因子：準實驗報告 g = 1.019，真實驗則為 g = 0.474；而非線性的時長與工具數量模式，建立在只有一、兩項研究的次群組上。
- **[[jing-genai-learning-outcomes-higher-ed-meta-analysis-2026|GenAI 與高等教育學習成果的後設分析]]** —— Jing 與同事（2026）合併 35 項研究與 175 個效果量，得 g = 0.53（95% CI [0.48, 0.64]），以專業技能最高（g = 0.72），其次為學業表現（g = 0.46）與情緒態度（g = 0.44）。時長調節每一個面向，而下降本身才是重點：學業表現效果從 0 至 4 週介入的 g = 5.07，降至 4 至 12 週的 g = 0.64，12 週以上則為 g = 0.01（Q = 35.19, p < 0.001）。學科類型與學習方法不是顯著的調節因子。
- **[[yu-k12-ai-education-ai-literacy-meta-analysis-2026|K-12 AI 教育與 AI 素養的後設分析]]** —— Yu 與同事（2026）合併 16 項研究（57 個效果量、3,837 名學生、所有效果均為正向），得 g = 0.892（95% CI [0.548, 1.236]），經剪補法（trim-and-fill）調整後為 g = 0.952。三項受檢調節因子（出版來源、年份、學校階段）全數為虛無，作者將 94.68% 的異質性歸因於測量：這些研究把[[ai-literacy|AI 素養]]操作化成從 AI 知識與倫理，到態度、[[self-efficacy|自我效能]]與職涯興趣的各種東西。
- **[[yalcin-genai-programming-education-systematic-review-2026|GenAI 在程式設計教育的系統性回顧]]** —— Yalcin 與同事（2026）以 PRISMA 篩選 151 筆紀錄至 46 項研究，其中 26 項未提供可用的教學取向描述，38 項只檢視單一工具（僅 ChatGPT 就出現在 46 項中的 35 項）。該回顧能可靠地描繪工具、語言與發表場域，卻只能為不到一半的納入研究編碼教學法，乾淨地示範了初級研究報告薄弱如何限制合成所能下的結論。
- **[[nlp-student-evaluation-teaching-scoping-review-2026|NLP 應用於學生評鑑教學的範疇回顧與證據地圖]]** —— Eicher 與 da Silva（2026）就一條技術軸線與四個價值面向為 421 項研究評分，以六級量表編碼可操作性（從「宣稱有用」到「測得對決策的影響」），在 421 項研究中有 258 項（61.3%）達到可用的產出，但只有 49 項（11.6%）進行了目標使用者評估。把缺口轉化為一個可編碼的面向，讓該回顧能把「模型有效」與「回饋改變教學」之間那 49.7 個百分點的界線列為核心發現，而不是附帶說明。
- **[[genai-scenario-based-healthcare-education-2026|GenAI 在醫療情境學習的 PRISMA 2020 回顧]]** —— Neto 與同事（2026）系統性檢索五個資料庫（2025 年 11 月 9 日），尋找橫跨情境式、案例式、[[problem-based-learning|問題導向]]與[[simulation|模擬]]式醫療教育的同儕審查 GenAI 研究，將 1,151 筆紀錄篩選至 23 項納入研究，並以[[mixed-methods-research|混合方法]]評讀工具（MMAT）評讀。其主題合成浮現六個橫切主題，以[[prompt-engineering|提示設計]]作為教學規格為錨，同時記錄了驗證標準化、縱貫／比較設計與效率量化方面的缺口——這是嚴謹進行[[medical-education|領域特定]] GenAI 系統性回顧的範本。
- **[[li-language-educators-genai-review-2026|語言教育者與 GenAI 的系統性回顧]]** —— 一份對齊 PRISMA 的回顧，涵蓋 23 項 SSCI 索引的實證研究（2022 年 12 月至 2024 年 9 月），探討語言教育者如何知覺、採用並學習整合 GenAI，並透過亞里斯多德的知識類型學——episteme（理論理解）、techne（實作技能）與 phronesis（實踐智慧）——進行合成。它記錄了審慎、選擇性的採用，且偏重於檯面下的備課；三類知識皆存在持續的能力缺口；以及僅有三項結構化的專業發展介入——說明回顧如何同時揭露證據基礎與領域的方法學缺口（此處即結構化專業發展研究的稀缺）。
- **[[ai-higher-ed-service-delivery-systematic-review-2026|全球高等教育中 AI 與服務提供的系統性回顧]]** —— Nyamboga（2026）合成橫跨五個領域的 155 項研究，並以改編的 CASP 與 JBI 準則為各領域的確定性分級：AI 整合與基礎設施準備度評為高，領導為中，倫理治理與永續性為低。該回顧也以品質視角檢視自身的納入研究：117 項（75.5%）報告成功導入，124 項（80.0%）僅涵蓋短期影響，只有 23 項（14.8%）報告倫理、[[equity-in-ai-education|公平]]或治理上的失敗。合成可以逐領域報告證據有多確定，而不只是它指向哪個方向。
- **[[riedmann-reinforcement-learning-education-review-2026|強化學習在教育中的系統性回顧]]** —— Riedmann、Schaper 與 Lugrin（2025）套用 PRISMA 標準流程，合成 89 項[[reinforcement-learning|強化學習]]研究（2000–2024）。該回顧是合成方法及其限制的啟發性案例：它描繪了一個快速成長但方法學不齊的領域——超過半數研究（n = 54）未報告任何統計檢定——並僅對 15 篇適合合併的論文執行效果量分析，報告來自真實環境評估的中至大效果（Cohen's d）。它也進行出版偏誤檢定（漏斗圖、Egger 檢定、PET-PEESE），未發現顯著偏誤，但檢定力有限（n = 6）；它止步於主題式加上有限量化的合成，而非完整的後設分析，正因為異質的評估流程阻礙了更廣泛的合併——這是下文所述異質性與「垃圾進、垃圾出」限制的具體例證。
- **[[critical-review-critical-thinking-hci-research-ai-2026|AI 之人機互動研究中批判性思考的範疇回顧]]** —— Inie 與同事（2026）描繪 80 篇實證論文，並刻意不做品質評估，因此「宣稱的」影響指的是每篇論文自己陳述的結論。只有 23 篇（29%）定義了批判性思考，46 篇（57%）無法被歸派到任何理論立場，49 篇（61%）以[[self-report-measures|自我報告]]測量該構念——這正是何以有 50 篇（62%）能報告正向影響。當一個構念如此未經界定、其測量又不可通約時，描繪領域比合併領域更具資訊量；而不做評讀，也讓主張從「效果」轉為「研究宣稱了什麼」的描述。
- **[[alsheikh-mapping-ai-integration-higher-education-2026|高等教育 AI 整合的映射回顧（FACETS + SAMR）]]** —— 一份 PRISMA 2020 回顧，將 959 筆紀錄篩選至 22 項介入研究，示範如何以編碼框架（FACETS：形式、AI 使用案例、脈絡、教育焦點、科技、[[samr-model|SAMR]]）加上評估視角（SAMR）描繪零碎分散的文獻，並為轉型的深度分級。多數納入研究位於 SAMR 的替代／增強層次，顯示映射回顧能揭示一個廣而淺的整合領域——當目標是描述地景而非估計效果時，這是效果合併之外的替代方案。
- **[[teacher-intervention-k12-ai-based-instruction-2026|K-12 AI 教學中教師介入的系統性回顧]]** —— Lee（2026）將 1,565 筆紀錄篩選至 29 項研究，每個階段皆有兩位獨立評分者（篩選 κ = 0.655、合格性 κ = 0.647），並以 MMAT 品質評讀剔除一項研究。這是刻意止步於合併之前的合成範例。由於在大多數納入研究中，[[teacher-role|教師]]介入的獨立效果無法與 AI 系統設計、教學結構與課堂脈絡分離，該回顧報告的是條件式結果，以及由歷程、策略與效果構成的解釋框架，而非效果量。這正是區隔回顧與後設分析的同一項限制。
- **[[agarwal-ethical-values-norms-aied-2026|AIED 中倫理價值與規範的系統性回顧]]** —— Agarwal 與同事（2026）檢索 Web of Science、ERIC、IEEE CSDL 與 ACM DL（外加向後滾雪球），將 736 筆紀錄篩選至 25 篇納入文章，把零碎的[[ethics|AIED 倫理]]文獻整合為六項主要倫理價值（不歧視、資料守護、[[human-in-the-loop-ai|人類監督]]、善意、可解釋性、教育適切性），並將倫理規範映射到「利害關係人 × 價值」矩陣上。該回顧說明系統性流程如何合成一份概念上零碎、且大多非實證的文獻（25 篇中僅三篇是方法學論文或原創研究），並將其轉化為可操作的框架——在此即[[governance|治理]]與[[educational-policy-ai|政策]]的基礎。
- **[[chen-pbl-pjbl-genai-meta-analysis-2026|GenAI 在 PBL／PjBL 中的三層次後設分析]]** —— Chen 與同事（2026）合併 22 項對照研究與 66 個效果量，得出對學習者內在成果的大效果（g = 0.819，95% CI [0.655, 0.983]）。他們隨後報告 PET-PEESE 小樣本校正使估計降至 g = 0.378，而產品表現模型（g = 1.958，六項研究）的預測區間跨越零。另有兩項研究因未達 What Works Clearinghouse 的 0.25 SD 基線等價門檻而被剔除。所報告的效果取決於合成所套用的偏誤校正與設計篩選，兩者都應寫進詮釋，而不是放進註腳。

### 失讀症 AI 的跨學科回顧

**[[dabaghi-ai-dyslexia-education-review-2026|Dabaghi、D'Urso 與 Sciarrone（2026）]]** 提出一份 PRISMA 引導的跨學科系統性回顧（2018–2024，n=72），探討 AI 與生成式 AI 如何支持教育中的失讀症學生。該回顧將 AI 映射到偵測、輔助支持與[[personalized-learning|個人化學習]]，發現這些脈絡是平行演進而非整合，且其驅動力更多來自技術機會，而非成熟的教育理論。它記錄了生成式 AI 在此領域尚未被充分利用（GAI 研究全數來自 2024 年，集中於聊天機器人、師資培訓支持與探索性研究），以及以機器學習為基礎的助學工具可歸為五個領域（特定應用、[[student-engagement|投入]]、個人化、推薦、通用支持），但這些工具強調技術效能甚於生態效度。未解挑戰包括實驗驗證有限、診斷工具的可擴展性與[[accessibility|可及性]]、敏感學生資料的倫理／[[privacy|隱私]]顧慮、教師支持不足，以及語言／文化障礙。該回顧自身的方法學限制，正說明系統性回顧家族的核心張力：詮釋性分類偏誤、排除非英語研究、異質的評估流程阻礙[[quantitative-research|量化]]合成，以及快速演變的 GAI 證據基礎。透明的流程能描繪零碎的領域，但異質的評估阻礙統計合併，因此該回顧止步於主題合成，而非後設分析。

## AI 時代的合成挑戰：生產力與學習

探討生成式 AI 介入的回顧，面臨合成研究特別指出的獨特挑戰：**把生產力提升與持久的學習成效分開。** 由於[[generative-ai|生成式 AI]] 可能膨脹立即的任務表現（作業、輔助練習）卻未產生學習，後設分析必須謹慎選擇要合併哪個結果變項。[[genai-meta-analysis-programming-learning|GenAI 與程式設計的後設分析]]發現生產力大幅提升，但學習成效未顯著增加（g ≈ 0）——一個乾淨的例證。[[stromberg-generative-ai-learning-penalty-secondary-2026|大規模田野研究*]]與[[generative-ai-reduced-study-time-math|無輔助測量研究]]顯示，測得的效果取決於結果是 AI 輔助或監考／無輔助。因此回顧應分別報告輔助與無輔助的結果，區分表現與[[learning-gains|學習]]，並標記僅測量立即 AI 支持表現的研究。[[liu-ai-literacy-interventions-meta-analysis-2026|AI 素養後設分析]]提供了一個互補的警示：合併哪個**結果變項**也會形塑答案——以知識為焦點的[[ai-literacy|AI 素養]]介入顯示的效果大於以技能、態度或倫理為目標者，因此只合併知識結果的回顧，可能高估 AI 素養教學整體所能達成的效果。這連結到[[ai-ed-evaluation|AI 教育評估]]與[[summative-assessment|總結性評量]]。

同樣的現象也出現在時間向度上。[[jing-genai-learning-outcomes-higher-ed-meta-analysis-2026|Jing 與同事 2026 年針對高等教育 GenAI 的後設分析]]（35 項研究、175 個效果量、合併 g = 0.53）報告學業表現效果從 0 至 4 週介入的 g = 5.07，降至 4 至 12 週的 g = 0.64。12 週以上進一步降至 g = 0.01（Q = 35.19, p < 0.001），而情緒態度效果則在同一區間從高峰 g = 2.05 降至 g = 0.18。那麼大、那麼早出現的效果，多半反映的是任務層級的協助，而非持久的[[learning-gains|學習]]，因此由短期研究主導的合併估計，應被讀成真實實施所能維持之效果的上界。合併結果變項的回顧因此應同時記錄介入時長與效果量，因為時長是這些合成中少數站得住腳的調節因子之一。

## 優勢與限制

**優勢：**
- 能有效率地合成龐大而零碎的文獻
- 後設分析產生合併效果估計、提高統計檢定力，並偵測調節因子與異質性
- 系統性流程比敘事型回顧更能提升透明度與可重現性
- 對實證本位實務與辨識研究缺口不可或缺

**限制：**
- **垃圾進、垃圾出** —— 合成的品質取決於納入研究的品質；初級設計薄弱，合併結論就薄弱
- **出版偏誤** —— 虛無或負向結果較少被發表，膨脹了合併效果
- **異質性** —— 設計、結果測量與[[ai-technologies|AI 系統]]各不相同，使直接合併困難，並可能侵蝕單一效果量的意義。[[genai-writing-performance-meta-analysis-2026|GenAI 寫作後設分析]]把這一點具體化：一個大且統計顯著的合併優勢，伴隨著極端的跨研究異質性，以致新實施的預測區間仍然跨越零，意味著一次全新的部署很可能毫無效益。平均值的方向是穩健的，其幅度則否——這正是為何應以預測區間、而非僅憑合併估計，來決定是否採用。未解的異質性也可能來自結果端而非設計端：[[yu-k12-ai-education-ai-literacy-meta-analysis-2026|K-12 AI 素養後設分析]]發現 I2 = 94.68%，且無任何調節因子能解釋，並將其追溯至缺乏共識的[[ai-literacy|AI 素養]]測量，16 項研究在同一標籤下混合了認知與情意結果。由「測量了什麼」與「做了什麼」共同驅動的異質性，無法靠合併解決。
- **快速過時** —— AI 工具地景變化迅速，回顧可能很快失效
- **範圍限制** —— 單一資料庫或僅英語的檢索可能漏掉相關文獻。([[ai-collaborative-learning-systematic-review|Kovari, 2025]])([[ai-vocational-education-training-review|Deutscher et al., 2026]])
- 開放取用篩選是第三種範圍限制，且自有其代價。一份 2026 年關於 K-12 [[statistics-and-data-science-education|統計教育]]中 AI 的回顧，從 490 筆 Scopus 紀錄開始，僅因開放取用限制就在 426 筆英語紀錄中損失 196 筆，未套用任何偏誤風險工具，且 12 項研究中有四項來自同一個團隊（[[putri-ai-k12-statistics-education-review-2026|Putri, 2026]]）。

一份僅四項研究的後設分析從小型樣本一端顯示同樣的教訓。[[govea-sotomayor-personalized-learning-meta-analysis-2026|Govea Sotomayor 與 García Ortiz（2026）]]合併運算與工程領域四項 AI 個人化學習對照研究的 420 名學生，報告 *g* = 1.01，95% CI 0.33 至 1.68。在如此少的研究數下，Hartung-Knapp 校正是站得住腳的作法，它把區間擴大到 −0.10 至 2.11（*p* = .063），合併估計因此不再排除「無效果」。在 *k* = 4 的情況下，出版偏誤檢定根本無法執行，GRADE 確定性被評為非常低。合併四項研究所得的估計，無論看起來多大，都無法承載一項採用決定。

**後設研究警告：AIED 的合成基礎目前薄弱。** 越來越多的批評指出，領域中那些頭條級的 AI 效果量——尤其來自早期後設分析者——因出版偏誤、構念不一致與方法學捷徑而被膨脹。[[bartos-ai-learning-meta-meta-analysis-2026|Bartoš 與同事（2026）]]以後設分析處理來自 67 份後設分析的 1,840 個效果量，估計經出版偏誤校正後的 AI 效果約為所報告幅度的三分之一（SMD ≈ 0.196），且異質性極高。[[oneill-presumed-effective-meta-analysis-2026|O'Neill（2026）]]審查 14 份高影響力 AIED 後設分析，發現沒有任何一份具備一致的構念、有效的出版偏誤評估或已解決的異質性；其中十二份把相依效果量當作獨立處理。[[weidlich-chatgpt-effect-search-cause-2025|Weidlich 與同事（2025）]]顯示多數初級比較缺乏明確定義的處理、控制與學習測量。這意味著在合成品質改善之前，讀者應把 AIED 的合併效果量視為上界——完整分析見[[limitations-in-aied-research|AIEd 研究的限制]]。
- **報告標準尚未跟上自動化。** PRISMA-LLM 分析 SciLitBench——一個包含 888 篇回顧自動化論文、14,726 個標註的資料集——記錄到每月近 4.7% 的成長率，同時指出一個問責缺口：自 2023 年起，38.0% 的軟體與產品論文完全未報告評估，LLM 論文則為 9.3%；而 52% 僅報告正向結果的 LLM 評估，仍提出未達高標準的顧慮。由於 LLM 與軟體管線如今參與了可能改變證據基礎的階段，該框架要求揭露自動化在回顧流程的哪個環節運作、評估了什麼，以及檢查了哪些限制——這是[[limitations-in-aied-research|AIED 回顧批評]]為學習效果後設分析所記錄之透明性問題的直接延伸。（[[prisma-llm-ai-assisted-systematic-reviews-2026|Zabaleta et al., 2026]]）
- **一個刻意拒絕合併的回顧實例。** [[spyropoulou-genai-instructional-design-systematic-review-2026|Spyropoulou 與 Kameas（2026）]]合成 78 項關於 AI 支持[[learning-design|教學設計]]的研究（2022-2026），並判定量化合成**不恰當**，因為納入研究混合了實務者報告、小樣本個案研究與混合方法設計。他們沒有強行給出合併效果，而是進行質性主題合成，並明確表示證據強度是逐項加權而非預設。這種判斷正確的頻率遠高於文獻所反映的：當納入研究無法支持合併時，拒絕合併是關於該領域的發現，而不是回顧的方法學缺失。
- **品質評讀用來加權，而非排除。** 該回顧以 **MMAT 2018** 評讀每一項研究，並讓評讀結果影響各項合成發現所獲得的信心，而不是把較弱的設計篩掉。品質較低的研究因此以相應較低的權重貢獻，這保留了證據基礎的形狀——包括其弱點——而不是呈現一個被過濾過的版本。這項選擇之所以重要，是因為排除準則與加權規則可以在不改變流程合規性的情況下，改變一份回顧的結論。
- **品質評讀也可以排除並重計。** [[kim-ai-embodied-learning-review-2026|Kim 與 Han（2026）]]對其 23 項納入研究採取了另一條路：他們不採加權，而是把三篇評為 Low 與四篇無法評讀的論文剔除後，重算每一個頻率，剩下 16 篇，並報告哪些結果在剔除後仍然成立。深度學習仍居第一（22 個標籤中的 45.5%），[[multimodal|多模態]]使用幾乎沒變（占論文的 31.3%），成果排序的變動在 2.4 個百分點以內；但互動從 12.5% 降至 6.7%，內容創作從 7.5% 降至 3.3%，而影像資料從第一掉到第四，動作資料成為最常見的模態。兩者回答不同的問題：加權保留文獻的形狀，重計則顯示其中哪些模式是靠最弱的成員支撐的。
- **自我報告的優勢地位值得一條獨立的警示。** 作者在研究層級評讀之外，另行指出自我報告是納入研究的共同限制；在此案例中，這項警示有雙重作用：該回顧自身的實質發現正是關於教育者**高估自己的評量能力**，因此方法學限制與主題本身是同一個問題。當一份合成的納入研究以自我報告測量能力，而主題正是[[self-assessment|自我評量]]已被證明不可靠的領域時，這點必須寫進限制，而不是輕描淡寫帶過。
- **單人編碼被列為限制，而非略去。** 篩選與編碼由第一作者執行，邊界案例與第二作者共識解決，信度**未透過獨立雙人編碼量化**——因此詮釋性類別，尤其是 AI 角色與監督層級，帶有單人編碼偏誤的風險，作者也直言這一點。此領域許多回顧會省略這句話；把它寫出來，能讓讀者判斷這些詮釋性類別能承載多少重量。

## 與其他方法的關係

在方法學地景中，後設分析與系統性回顧屬於**合成**家族，與初級設計互補：

- **初級研究**（實驗、調查、質性工作、[[design-based-research|設計本位研究]]）產生個別發現；回顧加以彙整。見[[research-methods-aied|研究方法]]。
- 初級研究中的**效果量報告**（例如[[rct|隨機對照試驗]]）是後續後設分析得以進行的前提——回顧依賴研究報告可比、可擷取的效果量。
- **評估**（[[ai-ed-evaluation|AI 教育評估]]、[[benchmark|基準]]）評估個別系統；回顧評估關於系統與介入的*文獻*。
- **教育測量**（[[educational-measurement|教育測量]]、[[assessment-validity|評量效度]]）關切回顧所合併之結果測量的品質。
- **語料地圖不是回顧。** 對單一索引 2016–2025 年間 5,821 篇摘要進行主題建模，把文獻分成十個主題，沒有篩選、沒有評讀、也沒有流程，因此其產出描述的是摘要說了什麼，而不是研究發現了什麼。其中的盛行率計的是含有某主題詞彙的摘要數，而被報告為單薄的主題，反映的是出版量低，而非證據不存在。這張地圖定位注意力；它無法說明什麼有效，且承載其索引與語言篩選的所有邊界（[[limitations-in-aied-research|證據基礎的限制]]）（[[askarnia-aied-topic-modeling-2026|Askarnia, 2026]]）。

## 對實務的啟示

1. **報告可擷取的效果量。** 一份文獻要能被後設分析，初級研究必須報告可比的效果量與充分的方法細節——這是每一項 AIED 研究的責任（[[research-methods-aied|研究方法]]）。充分的細節包括教學取向：[[yalcin-genai-programming-education-systematic-review-2026|一份程式設計教育 GenAI 的系統性回顧]]只能為 46 項研究中的不到一半編碼教學法，因為 26 項從未描述自己做了什麼；而初級作者省略的細節，正是後續合成無法補回的細節。
2. **遵循透明的流程。** PRISMA 引導的檢索、篩選與評讀，使回顧可重現且站得住腳。
3. **謹慎詮釋合併效果。** 在得出強烈結論前，先關注異質性、出版偏誤與納入研究的品質。
4. **用回顧設定議程。** 回顧所記錄的缺口（失敗案例、職場情境、非英語與未被索引的文獻、長期結果）應指引新的初級研究該往哪裡去。（[[ai-vocational-education-training-review|Deutscher et al., 2026]]）
5. **把虛無的調節因子當作發現。** 當調節因子回到虛無而異質性仍高，這是關於領域狀態（構念不一致、設計報告單薄）的證據，與關於介入的證據同樣重要，應寫進合成敘事而非丟棄。（[[yu-k12-ai-education-ai-literacy-meta-analysis-2026]]）（[[chen-digital-ai-foreign-language-skills-meta-analysis-2026]]）
6. **未校正的調節因子 p 值不是發現。** Khodjaev 與同事（2026）報告七個調節因子中有三個在未校正時 p < .05，但經 Holm 校正後無一存活，其討論卻稱其教育階段假設在 padj = .233 下獲得支持（[[khodjaev-genai-outcomes-meta-analysis-2026|Khodjaev et al. (2026)]]）。要嘛報告校正後的值，要嘛把該調節因子報告為虛無。

## 醫療情境學習中的 GenAI

- **GenAI 在醫療情境學習的 PRISMA 2020 回顧。** Neto 與同事（2026）系統性檢索五個資料庫（2025 年 11 月 9 日），尋找橫跨情境式、案例式、問題導向與[[simulation|模擬]]式醫療教育的同儕審查 GenAI 研究，將 1,151 筆紀錄篩選至 23 項納入研究，並以[[mixed-methods-research|混合方法]]評讀工具（MMAT）評讀。其主題合成浮現六個橫切主題，以[[prompt-engineering|提示設計]]作為教學規格為錨，同時記錄了驗證標準化、縱貫／比較設計與效率量化方面的缺口——這是嚴謹進行[[medical-education|領域特定]] GenAI 系統性回顧的範本。

**AI 回饋文獻龐大、新近且集中。** 一份 2026 年的範疇回顧篩選超過 32,000 筆紀錄，納入 2008 至 2024 年間發表的 104 項研究：實驗設計（49 項）與混合方法（44 項）占多數，55 項研究來自亞洲國家（30 項來自中國、15 項來自美國），而 ChatGPT 是其中 41 項的研究工具（[[lipnevich-ai-driven-feedback-scoping-review-2026|Lipnevich et al., 2026]]）。缺席者比計數更重要。K-12 樣本、[[global-south|低收入國家]]與[[neurodiversity|神經多樣性學習者]]幾乎沒有代表，因此從這批文獻得出的合併估計，是關於少數幾個體系、使用一款商業模型的高等教育學生的估計。

## 常見誤解

- **「合併效果顯著就代表介入有效。」** [[yu-k12-ai-education-ai-literacy-meta-analysis-2026|Yu 與同事針對 K-12 AI 教育的後設分析]]（**16 項研究、57 個效果量、g = 0.892**）發現了很大的效果，不過作者對其有所保留。16 項研究是很窄的基礎，而在這麼窄的基礎上的大效果，是一個區間很寬的假設。
- **「回顧者預設就能準確報告領域的品質。」** 回顧的工作之一正是**揭露方法學品質**，而回顧**經常發現領域依賴檢定力不足、前實驗或準實驗設計**，並搭配立即的後測。合併的數字繼承了這些弱點。
- **「合併總能增加證據權重。」** [[chen-digital-ai-foreign-language-skills-meta-analysis-2026|Chen 與 Wei 的後設分析]]針對外語技能合併了 **40 項研究**，橫跨非常不同的科技，而其平均值無法描述其中任何一項具體介入。

