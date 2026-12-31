---
title: AIEd 研究方法
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/research-methods-aied"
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
foundations: [ai-education]
assessment: [educational-measurement]
research_method: [experiment]
level: [higher ed]
page_kind: [evaluation]
confidence: high
connected_faqs: [research-gaps-aied, evaluating-ai-interventions-methods, equity-ethics-pedagogical-safety-research, reporting-interpreting-aied-research, classroom-research-ai-sotl]
methods: [ai-ed-evaluation, benchmark, rct, research-methods-aied]
connected_concepts: [longitudinal-research, interpreting-and-applying-aied-research, ai-ed-evaluation, rct, benchmark, meta-analysis-systematic-review, ai-assisted-educational-research, educational-measurement, assessment-validity, simulation, ai-education, higher-ed, limitations-in-aied-research, learning-gains, theory-development-aied, qualitative-research, quantitative-research, mixed-methods-research, design-based-research, usability-research, self-report-measures, learning-sciences, discourse-analysis]
connected_articles: [ai-methodologies-science-education-research-2026, access-not-enough-ai-tutoring-2026, genai-can-harm-teaching-rct-2026, genai-over-reliance-learning-2026, acceptance-ai-english-tools-2026, hazra-safetutors-pedagogical-safety-2026, zerkouk-comprehensive-review-its-2025, ai-assisted-collaborative-learning-model-dbr, teachbench-llm-teaching-evaluation, ground-truth-reliability-aied, llm-student-simulation-teacher-insights, raise-framework-ai-education-reporting-2026, ai-lms-middle-school-longitudinal, ai-in-the-wild-college, same-ai-different-pathways, tep-aied-model-reporting-2026, t2i-competence-paradox-2026, rismanchian-ai-education-four-decades-aixed-2026, weidlich-chatgpt-effect-search-cause-2025, bartos-ai-learning-meta-meta-analysis-2026, oneill-presumed-effective-meta-analysis-2026, synthetic-educational-data-structural-fidelity-2026, porcaro-ai-grading-benchmark-2026, nouri-ai-research-methodology-students-2026, alsamani-ai-visual-instruction-dyslexia-2026, zawacki-richter-ai-evidence-synthesis-odde-2026, reboucas-de-lira-cognitive-competences-mixai-reflective-portfolios-2026]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **AIEd 研究方法** —— 研究者用來研究[[ai-education|教育中的 AI]]的一組實證設計、資料蒐集策略與分析技術：AI 工具是否、以及如何支持（或傷害）學習，又是在什麼條件下。這些研究橫跨實驗、調查、質性、設計本位、計算基準與回顧等方法。每種方法各有其優勢與限制，而在其間取捨，涉及內在效度（對因果主張的信心）、外在效度（可推論性）、生態效度（真實世界的真實性），以及研究快速變動之 AI 工具的可行性之間的權衡。

## 值得思考的問題

- 哪一種證據會說服你某個 AI 個別指導確實有效：在受控情境中的隨機試驗，還是在真實課程裡進行的研究？兩者各有取捨。如果你必須判斷一個[[intelligent-tutoring|AI 個別指導]]是否有助於學習，你寧可承受哪一種失誤：無法歸因於因果，還是無法推論到你的課堂？
- 在閱讀之前，你能說出內在效度、外在效度與生態效度之間的差別嗎？每一種設計都在這三者之間取捨。一項在因果上極為嚴謹的研究，為什麼仍可能幾乎無法告訴你有關真實課堂的有用資訊？
- 某項基準顯示某個 AI 在準確率上得分很高，但高基準準確率並不蘊含教育效能。為什麼一個「通過測驗」的系統仍可能無助於學生學習——而這又缺少了哪一種證據？
- 設計本位研究在真實介入上反覆迭代，卻無法把增益歸因於特定機制，而隨機對照試驗能隔離因果，卻在人為條件下進行。有鑑於 AI 變動之快，你認為一項嚴謹的隨機對照試驗在被測工具過時之前，還能保持多久的相關性？
- 德爾菲專家共識建立的是專家之間的一致，而不是實證效果。什麼時候從專家的信念來建立能力架構是正當的，什麼時候該改用關於什麼有效的資料——而在實務上你要如何分辨兩者？
- 三角檢證就是答案：結合基準評鑑、實驗、測量與質性研究，以判斷工具是否有效、以及如何有效。在閱讀之前，像「這項 AI 能改善學習」這樣的主張裡，每一種方法會需要出現在哪裡，才能讓你產生信心？

## 引言

AIEd 研究的核心張力在於：因果推論最強的設計——隨機實驗——往往最難在真實課堂中以真實的 AI 工具執行；而最真實的場域（現場部署、個案研究、日誌資料分析）提供的因果控制卻較弱。沒有任何單一方法能解決這件事；這個領域是靠跨方法三角檢證，並明確說明每種設計能支撐哪一種主張而前進。每種方法也都帶有橫向的限制——可推論性、測量效度、AI 變動之快、可複製性，以及理論運用薄弱——讀者必須加以權衡；見[[limitations-in-aied-research|AIEd 研究中的限制]]。

這裡的主題是方法，而不是發現。[[learning-sciences|學習科學]]是這些方法所服務的實質領域。重點在於一項研究該如何設計、測量與報告，而該領域涵蓋的是關於人們如何學習、以及學習環境該如何設計的既有認識。它把設計本位與混合方法視為學習科學的招牌取徑，而不是眾多選項中的兩個。

第二個框架問題是分析層級。[[learning-environments-as-systems|學習環境作為系統]]主張，研究測量的層級——學習者、課程、機構、政策——是一個帶有後果的理論決定，因為在某一層級引入的效果會傳播到其他層級；只測量引入層級的設計，可能完全錯過機制。

鄰近的一支是[[ai-assisted-educational-research|AI 輔助教育研究]]，涵蓋把 AI 當作這個領域自身工作的工具：文獻搜尋、篩選、回顧自動化、質性編碼、分析與寫作。其範圍包括教學學術這類實務者研究，並且與用來確立 AI 是否有效的實證設計保持區隔。

[[ai-methodologies-science-education-research-2026|Martin、Rost、Koenen 與 Graulich（2026）]]把同樣的檢視加在該領域自身的知識生產上，援引 Chang（2004）的計量法則問題：測量某個量，需要一條把它連到可觀察事物的定律，然而若不先認識那個量，這條定律就無法被實證檢驗。他們主張，由 AI 衍生的測量函數——源自訓練資料與最佳化，而非源自研究者——可能加劇而非解決這個問題。這類函數看起來精確，卻可能在知識論上不透明，因此研究者的角色轉為詮釋與驗證計算輸出。他們的七階段反思架構（問題界定；工具與測量；實驗與基於證據的推論；比較與複製；建立規範與共識；實施及其後果；持續精進）被定位為分析輔助，而非已驗證的方法；他們並主張，可比較性必須延伸到學生群體之間，而不只是模型表現良好的那些子集。

### 報告嚴謹度與 TEP-AIED 模型

AI 融入教育研究的報告品質本身就是一個研究議題。[[tep-aied-model-reporting-2026|TEP-AIED 模型（Hwang、Xie、Wah 與 Gasevic，2026）]]提供一個結構化架構，用以嚴謹地呈現 AI 融入教育的研究，把研究報告的必要成分——理論／技術／教育問題的界定、設計、資料、分析與結果——組織起來，讓讀者與審稿者能評估主張是否獲得支持、工作是否可複製。它回應的是這個領域長期存在的報告弱點（工具描述含糊、未說明模型版本、省略評鑑細節），這些弱點由[[limitations-in-aied-research|限制]]頁面記錄。像 TEP-AIED 這樣的報告架構，與既有的報告檢核表（例如[[rct|CONSORT]] 風格的試驗指引、PRISMA 風格的回顧指引）並列，是這個領域邁向[[educational-measurement|方法透明]]與可複製性的一部分。

[[raise-framework-ai-education-reporting-2026|RAISE（Allison，2026）]]從相反方向處理同一個問題——以檢核表而非敘事結構的形式。它提出**橫跨十個主題域的 30 個項目**：教育正當性與理論基礎、AI 系統規格、AI 角色與互動、[[accessibility|無障礙]]與文化適配、場域與參與者、人類參與、研究設計與評鑑、倫理與可信度、透明性與可複製性，以及限制與意涵。另有一份可編輯版本，附帶一份**倫理與風險矩陣**，涵蓋學習者能動性、取用上的[[equity-in-ai-education|公平]]、資料[[governance|治理]]與演算法透明性。兩個架構直接互相指涉：TEP-AIED 認為 RAISE 很全面，但批評其廣度，主張「其廣度與細緻度可能使它複雜，較不易用於例行性的實證應用」，而 RAISE 自身的定位是不強制任何方法或模型，只要求把選擇攤在陽光下。合起來讀，它們標記出這份文獻的取捨：較完整的稽核檢核表，對上較精簡的三面向敘事。它們也在同樣的不可退讓事項上一致：為 AI 系統命名與標示版本、揭露提示與互動設計、界定處理與對照條件、報告倫理審查與風險緩解，以及說明結果測量的是表現、保留或[[transfer-of-learning|遷移]]。若要讓一項研究能依這些條件被評斷，報告工具必須在設計階段就被採用，而不是在寫稿階段才拼湊起來——這正是兩個架構都堅持的重點。對完整出版紀錄的歷史分析本身也是一種方法選擇，負有透明性義務。[[rismanchian-ai-education-four-decades-aixed-2026|Rismanchian 與 Doroudi]]依作者對摘要與全文的判斷，把每篇論文定位在他們的 AI×Ed 架構中，明確承認這不是系統性、也無法規模化的資料驅動分類，並將其完整資料集公開為補充材料以供複製。

### 實驗與準實驗設計

**效能研究**檢驗某項介入是否產生其預期的學習效果，通常採用實驗或準實驗設計，比較有無介入下的結果。實驗隨機把學習者分派到不同條件（例如 AI 個別指導對人類家教，或 AI 鷹架對無輔助），以估計對學習增益、[[student-engagement|投入]]或[[motivation|動機]]等結果的因果效果。**隨機對照試驗**是內在效度的黃金標準。[[access-not-enough-ai-tutoring-2026|一項關於人類支持加上 AI 個別指導的隨機現場研究]]與[[genai-can-harm-teaching-rct-2026|一項關於教學中生成式 AI 的隨機對照試驗]]都運用分派來隔離因果效果。**準實驗**設計（前後測、受試者間，或在無隨機化下的配對組）在既有班級中較可行，但在因果主張上較弱。
- **工具驗證與基線檢查先於效果估計。** [[genai-cognitive-scaffold-geometric-reasoning-2026|Davor（2026）]]比較迦納兩班既有的[[secondary-education|高中]]班級（86 位學生，每組 43 位），探討生成式 AI 作為幾何鷹架的效果；他在研究前先以 G*Power 分析決定樣本量，並對幾何推理與證明測驗進行前導測試，得到 Spearman-Brown 折半信度 0.859。兩組在前測時無顯著差異，而以先前表現為共變數的 ANCOVA 仍保留組別效果（F(1, 83) = 50.30，p < .001，partial η² = .377）。在沒有隨機分派的情況下，正是前導信度與基線等價檢查，讓這項校正後的比較得以被詮釋。

- **優勢：** 因果推論最強；結果測量乾淨；支持效果量估計與效能主張。
- **限制：** 成本高且緩慢；人為條件可能降低生態效度；快速變動的 AI 工具使長期實驗很快過時；小樣本常使有意義效果的檢定力不足；[[ethics|倫理]]上對扣留可能有幫助之工具的限制。
- **範例：** [[access-not-enough-ai-tutoring-2026|Robinson 等人（2026）]]、[[genai-can-harm-teaching-rct-2026]]、[[adaptive-pretesting-retention|Akgun 等人（2026）]]、[[agent-voice-accents-k12-group-learning|Ravi 等人（2026）]]、[[ai-use-critical-thinking-medical-students-2026|Arshad 等人（2026）]]。
- **預註冊適用於次級分析，而不只是試驗。** [[crediting-assisted-work-inflates-mastery-2026|Srivastava（2026）]]對相同的 ASSISTments 日誌（12,716 位學生、985,813 筆計分事件）套用四種[[knowledge-tracing|知識追蹤]]更新規則，這些規則只在如何為提示列計分上不同；在含註冊網址的檔案存在之前，驗證性那一半資料一直封存，最後報告四項預註冊預測全部成立。把任何完成都計為掌握，對後續無輔助表現的預測僅略高於一個技能難度常數（合併 AUC 0.604 對 0.595），卻宣告 93.9% 的學生—技能配對已掌握，而在嚴格規則下為 72.8%。當同一份日誌能支撐多種結論時，事先固定分析正是讓比較可信的關鍵。
- **明確編碼 AI 排除。** 只有在限制已被記錄且遵循情形已被查核時，無 AI 後測才算經過驗證的排除；僅有監督式或以紙筆進行的測驗並不足夠（[[wei-assisted-performance-unaided-retention-2026|Wei（2026）]]）。

### 調查與結構方程模型研究

橫斷面調查測量自陳的態度、知覺、動機、[[self-efficacy|自我效能]]與[[technology-acceptance-model|科技接受]]，通常以迴歸或結構方程模型（SEM／PLS-SEM）建模，以檢驗假設的關係與中介。這類研究主導了研究文獻，尤其是在接受度、動機與心理機制等問題上。

- **優勢：** 樣本大；涵蓋廣、成本低；能檢驗心理機制的複雜中介模型；適合研究難以觀察的態度。
- **限制：** 橫斷面資料無法建立因果；共同方法／自陳偏誤；便利抽樣限制可推論性；中介變項是從共變推得，而非操弄而來。

工具本身值得另外檢視。問卷、訪談或日誌能建立什麼、不能建立什麼——以及人們所報告的與實際所做所為之間已被記錄的落差——都收在[[self-report-measures|自陳測量]]。
- **範例：** [[acceptance-ai-english-tools-2026|Wu 等人（2026）]]、[[genai-motivation-engagement-2026|Ahmed 等人（2026）]]、[[ai-autonomous-learning-accomplishment-2026|Wang 等人（2026）]]、[[genai-over-reliance-learning-2026|Gao 等人（2026）]]、[[ai-use-critical-thinking-medical-students-2026|Arshad 等人（2026）]]。

### 質性方法

訪談、焦點團體與主題分析，能產生關於學生與教師如何經驗 AI 工具、賦予它們什麼意義，以及標準化測量所遺漏的張力與傷害的豐富脈絡化描述。[[hazra-safetutors-pedagogical-safety-2026|關於 AI 個別指導安全的研究]]與[[ai-changing-teaching-workflows|AI 如何改變教學工作流程]]高度依賴質性證據。完整處理見[[qualitative-research|質性研究]]：主題分析、扎根理論、現象學／現象圖學、論述分析、觀察與民族誌、個案研究，以及訪談／焦點團體，各自附有[[rubrics|範例]]。

同樣的傳統可以拉長到一整門課。在一項體驗式質性研究中，[[nouri-ai-research-methodology-students-2026|Nouri、Panahi 與 Ghalavand（2026）]]在為期 17 週的研究方法課程中，向 14 位醫學圖書資訊學學生蒐集了 138 份經驗登錄表，再對這些重複且與參與者相連的紀錄進行主題分析。學生把 AI 描述為支持性的研究夥伴，能減少不確定感、幫助他們開始撰寫研究計畫，同時也回報了憑空捏造的參考文獻、獨立推理的減弱，以及對於獲准使用究竟算學習支持還是作弊的不確定。作者將此解讀為一種引入知識論與倫理張力的認知中介，並主張研究方法教育需要明確的[[critical-ai-literacy|批判性 AI 素養]]指引，而不只是提供工具。

- **優勢：** 深刻的生態與概念洞見；浮現預料之外的現象、風險與機制；對理論建構，以及研究[[trust|信任]]、[[agency|自主性]]與作者身分等仍有爭議的構念而言不可或缺。
- **限制：** 可推論性有限；依賴詮釋與研究者；樣本小；對因果主張的支持較弱；研究之間的發現難以整合。
- **範例：** [[hazra-safetutors-pedagogical-safety-2026|Hazra 等人（2026）]]、[[ai-changing-teaching-workflows|Ler（2026）]]、[[scaffolding-critical-engagement-genai-minority-students|Wang 等人（2026）]]。

### 混合方法設計

混合方法研究結合量化與質性兩支——通常是序列式（例如 QUAL→QUAN→qual）——讓質性資料解釋或脈絡化量化發現。[[genai-over-reliance-learning-2026|一項關於生成式 AI 與永續學習的混合方法研究]]把三波調查與教育者訪談配對；[[t2i-competence-paradox-2026|能力悖論研究]]則使用教師焦點團體、學生調查與後續訪談。

- **優勢：** 三角檢證提高信心；兼具量化廣度與質性深度；能解釋預料之外的結果，並連結機制與量級。
- **限制：** 複雜、耗費資源、方法要求高；若未仔細設計，整合可能流於表面；仍繼承各支的弱點（例如自陳）。
- **範例：** [[genai-over-reliance-learning-2026|Gao 等人（2026）]]、[[t2i-competence-paradox-2026|Liu 等人（2026）]]、[[same-ai-different-pathways|Shen（2026）]]、[[fouad-bentley-trust-utility-gap-physics-2026|Fouad 等人（2026）]]。

### 設計本位研究（DBR）

DBR 在真實情境中反覆設計、實施與精進某項教育介入，在理論、設計與真實實務之間循環。它是發展 AI 學習環境與[[pedagogy|教學]]模型的常見取徑。完整的 DBR 循環、範例及其優勢／限制，見專屬的[[design-based-research|設計本位研究]]概念頁。一個典型的 AIEd 例子是 AI 輔助[[collaborative-learning|協作學習]]模型研究（[[ai-assisted-collaborative-learning-model-dbr|Putra 等人]]），它執行四階段的 DBR 循環——需求分析、模型設計、八週課堂實施、模型精進——並在四階段學習循環（問題確認 → AI 輔助協作探究 → 協作[[problem-solving|問題解決]] → 反思與發表）上反覆迭代。其他範例發展了[[ai-literacy|AI 素養]][[teacher-education|師資培育]]（[[genai-literacy-training-teacher-education-dbr-2026|Le 等人（2026）]]），以及為[[critical-thinking|批判性思考]]設計的[[generative-ai|生成式 AI]][[scaffolding|鷹架]]（[[critical-thinking-genai-scaffolding|Vendrell 等人（2026）]]）。

- **優勢：** 生態效度高且實務相關性強；同時產出可用的成品與理論；能回應真實課堂的複雜性與持續演變的 AI 工具；非常適合發展模型並依真實實施證據加以精進。
- **限制：** 內在效度弱（少有或沒有對照組）；發現受情境綁定、難以推論；時程長；難以分離是哪個設計要素造成結果——DBR 展示可行性與改善，卻無法把學習增益歸因於特定機制。
- **範例：** [[ai-assisted-collaborative-learning-model-dbr|Putra 等人（2026）]]、[[genai-literacy-training-teacher-education-dbr-2026|Le 等人（2026）]]、[[critical-thinking-genai-scaffolding|Vendrell 等人（2026）]]、[[human-centered-ai-teacher-educators-2026|Baran 等人（2026）]]。

DBR 以[[rct|實驗]]的因果控制，換取生態真實性與反覆精進：對於「我們如何設計這個 AI 學習環境，讓它在實務中可行？」這類問題，它是合適的工具，而其證據最強之處在於概念驗證與設計指引，而非因果效能。閱讀 DBR 的學習增益，需要和其他設計一樣的[[limitations-in-aied-research|謹慎]]——若沒有無輔助、受控的結果測量，增益可能反映的是[[learning-gains|學習增益]]頁面所記錄的同一種「AI 膨脹表現」混淆。

### 系統性回顧與統合分析

回顧整合證據基礎，而不是執行新的實驗。系統性回顧與範疇回顧以透明的協定來搜尋、篩選、評讀與綜合一組研究；統合分析則進一步跨研究合併效果量，以產生加權的摘要估計並檢驗調節變項。[[zerkouk-comprehensive-review-its-2025|一項完整的 ITS 回顧]]與[[genai-higher-education-systematic-review-2026|一項關於高等教育生成式 AI 的系統性回顧]]是此取徑的例子。

- **優勢：** 能有效綜合大量而零碎的文獻；統合分析產生合併效果估計並偵測調節變項；對基於證據的實務與找出研究缺口不可或缺。
- **限制：** 取決於納入研究的品質（垃圾進、垃圾出）；發表偏誤；方法與結果測量的異質性使綜合困難；有鑑於 AI 變動之快，很快過時。
- Google Scholar 的相關性排序是動態的，因此包含它的 PRISMA 搜尋無法僅憑查詢字串完整重現（[[ai-mathematics-education-prisma-review-2026|Omirzakova 與 Tileubay（2026）]]）。

- **後設研究提醒（2026）：** 對 AIEd 綜合證據基礎的批評顯示，許多早期統合分析受到構念不一致、未解決的異質性、效果量之間未處理的相依性，以及無效的發表偏誤評估所削弱——因而膨脹了標題式的 AI 效果量（見[[bartos-ai-learning-meta-meta-analysis-2026|Bartoš 等人（2026）]]、[[oneill-presumed-effective-meta-analysis-2026]]與[[weidlich-chatgpt-effect-search-cause-2025|Weidlich 等人（2025）]]）。請把合併的 AIEd 效果量視為上限。
- **範例：** [[zerkouk-comprehensive-review-its-2025|Zerkouk 等人（2025）]]、[[genai-higher-education-systematic-review-2026|Rathnayake，2026]]、[[chatgpt-critical-creative-thinking-review|Li 等人（2026）]]、[[zerkouk-comprehensive-review-its-2025|Zerkouk 等人（2025）]]、[[agentic-ai-education-scoping-review|Wang 等人（2026）]]。

完整的處理見專屬的[[meta-analysis-systematic-review|系統性回顧]]概念頁，涵蓋 AI 教育中的系統性回顧與統合分析——包括它們與初級設計的關係、PRISMA 報告，以及其優勢與限制。

### 計算與基準評鑑

計算評鑑直接評估[[ai-technologies|AI 系統]]——對照基準、真實標註或人類判斷——而不是研究人類學習者。這包括[[benchmark|基準]]，以及[[llm|LLM]] 作為評判者的取徑。這是最接近[[ai-ed-evaluation|AIEd 評鑑]]的方法（差別見下文）。

- **優勢：** 快速、可規模化、可複製；能讓模型與系統版本彼此直接比較；對系統開發與品質保證不可或缺。
- **限制：** 測量的是系統輸出，而不是學習——高基準準確率並不蘊含教育效能；真實標註與評分規準的品質本身仍有爭議；可能漏掉人類能感知的教學品質。[[rismanchian-ai-education-four-decades-aixed-2026|Rismanchian 與 Doroudi]]主張，LLM 的自然語言彈性使純技術指標不足，需要受人類啟發的評鑑取徑——[[simulating-students|模擬學生]]、AI [[teacher-role|教師]]測試，以及過去僅保留給人類受試者的行為科學分析——來判斷與學習相關的品質，並主張謹慎研究 LLM 也能對人類學習產生洞見。
- **以互斥的參與者、而非隨機切分，防止偵測器評鑑中的資料滲漏。** [[detecting-gpt-assisted-writing-stylometric-2026|Kumar 等人（2026）]]以 90 位寫作者建立文體計量[[ai-detection|偵測器]]，每人各產出一份無輔助與一份改寫樣本；他們讓同一位參與者的每個視窗都落在同一折，使作者風格無法跨越切分滲漏，並完全保留 18 人作為留出。隨機森林達到 ROC-AUC 0.870、F1 0.842，但把 18 份獨立撰寫文件中的 4 份標為 GPT 輔助（22.2%）；作者把這個偽陽性率視為與部署相關的結果，並將該模型定位為決策支援，而非自動化的違規篩檢。
- **範例：** [[teachbench-llm-teaching-evaluation|Li 等人（2026）]]、[[jeon-isd-agent-bench-2026|Jeon 等人（2026）]]、[[ground-truth-reliability-aied|Thomas 等人（2026）]]、[[cong-confidence-asag-2026|Cong 等人（2026）]]、[[drawedumath-vlm-struggling-students-2026|Lucy 等人（2026）]]。
- **自動化流程的報告標準，以及受稽核的基準。** 兩篇 2026 年的論文把方法問責延伸到研究本身之外。PRISMA-LLM 對映 888 篇回顧自動化論文與 14,726 筆標註，發現軟體或產品論文中 38.0% 未報告任何評鑑，而 LLM 論文為 9.3%；且 52% 的僅正面 LLM 評鑑仍有一項高門檻疑慮未獲解決，並提出一套報告方式，指明自動化在回顧流程的哪個環節介入（[[prisma-llm-ai-assisted-systematic-reviews-2026|Zabaleta 等人（2026）]]）。一項對六個[[physics-education|物理]]基準的專家重新評分稽核，顯示工具層級也有同樣問題：在 250 筆受稽核的退回中，只有 12 筆（4.80%）是真正的模型錯誤，而 143 筆是題目缺陷、95 筆是評分者錯誤（[[frontier-models-physics-benchmark-audit-2026|Ansari 等人（2026）]]）。兩者都主張，計算評鑑需要一份受稽核的誤差預算，其結果才能被讀成關於學習者或模型的發現。
- **把人類一致性檢查內建到偵測器開發中，而不是事後補做。** [[baker-taylorizable-process-textual-detector-development-2026|Baker 與其同事（2026）]]提出文本式認知構念偵測器的七步驟流程——資料集選擇、構念界定、編碼簿草擬、人類評分者間一致性檢查、類別精煉、偵測器建構與應用——使人類編碼標籤的信度先於任何[[llm|LLM]] 作為評判者的部署。它要求把機率校正後的一致性指標（Cohen 或 Fleiss 的 κ、Krippendorff 的 α）、學生層級的交叉驗證，以及子群誤差分析列為最低標準，並主張一旦這類[[educational-nlp|偵測器]]進駐已部署的平台，誤測就會成為傷害的來源。

### 其他設計：縱貫、個案與模擬研究

除了這些主要家族之外，研究者也使用隨時間追蹤學習者的**[[longitudinal-research|縱貫]]**設計（[[ai-lms-middle-school-longitudinal|一項縱貫性 LMS 研究]]）、研究真實使用情況的**個案與現場**研究（[[ai-in-the-wild-college|對真實學生互動的大規模分析]]），以及由 LLM 代替學生或病人的**模擬**研究（[[llm-student-simulation-teacher-insights|LLM 作為模擬學習者]]、[[simulation|模擬]]）。這些設計以廣度或控制，換取真實性與接近原本難以觀察之現象的機會。

### 專家共識方法：德爾菲法

德爾菲法是一種結構化技術，用來在答案尚未由實證得知的問題上建立**專家共識**——最常用於發展實務者與研究者能共同接受的架構、能力清單與定義。在德爾菲研究中，一組專家回應連續幾輪問卷；每一輪之後，會回饋該群體回應的匿名摘要，專家修訂其答案，直到群體收斂於一致（通常由預先設定的門檻界定，例如 75%）。這是透過反覆、匿名的諮詢，而非單次調查或投票，來建立構念效度與專業共識的方式。

- **優勢：** 從多元專家小組產生共識，而無須面對面團體壓力（匿名降低支配效應）；在沒有已驗證測量工具時，很適合界定構念、能力與架構；反覆的輪次讓專家精煉並收斂；在完整實驗或大樣本不可行之處仍可行。
- **限制：** 共識反映的是專家判斷，而不是實證證據——它建立的是同意，不是效果；結果取決於小組組成與（主觀的）共識門檻；多輪進行可能緩慢；單一小組的判斷可能無法推論。
- **範例：** [[the-scaffolded-ai-literacy-sail-framework-results-of-a-delphi-study-for-equitabl|SAIL 架構研究]]（三輪、17 位專家，精煉 AI 素養能力層級）、[[hcap-human-centric-ai-pedagogy-framework-2026|HCAP 架構研究]]（三輪、30 位教師，界定 25 項 AI 教師能力）、[[ai-literacy-heptagon-2026|AI 素養七邊形]]（結合專家輸入／共識與 PRISMA 指引的回顧），以及。

德爾菲法常與其他方法結合——例如專家共識可用來驗證某個架構（如 SAIL 與 HCAP），再以設計本位研究或調查研究加以檢驗或實施。它與質性及專家判斷取徑並列，並有助於架構式工具的[[educational-measurement|效度]]。

### 研究與評鑑：關聯與區別

研究與評鑑密切相關，但有所不同。**研究**提出關於 AI 如何影響學習的可推論問題——「鷹架是否改善學習結果？」——並旨在建立能移轉到特定研究之外的理論與證據。**評鑑**（見[[ai-ed-evaluation|AIEd 評鑑]]）則評估某個*特定* AI 工具或系統是否有效——是否準確、可靠、教學上站得住腳、切合用途——對照基準、評分規準或[[stakeholders|利害關係人]]界定的標準。研究強調內在效度與推論；評鑑強調系統品質與本地決策。

界線會模糊：基準研究是能回饋研究的評鑑，而評鑑工具（評分規準、真實標註集、效度架構）則依賴研究釐清的[[educational-measurement|教育測量]]與[[assessment-validity|評量效度]]課題。反過來說，關於什麼支持學習的研究發現，應影響 AI 工具如何被[[ai-ed-evaluation|評鑑]]。兩者互補：計算與基準評鑑（[[benchmark|基準]]、[[ai-ed-evaluation|AIEd 評鑑]]）告訴我們某個 AI 系統在技術上是否站得住腳，而效能與調查研究（[[rct]]）則告訴我們它是否有助於人們學習。

### 如何在方法之間取捨

方法選擇依研究問題而定。因果效果問題偏好實驗（[[rct]]）；機制與知覺問題偏好調查與質性研究；系統品質問題偏好計算評鑑（[[benchmark|基準]]、[[ai-ed-evaluation|AIEd 評鑑]]）；綜合問題偏好回顧與統合分析；設計問題偏好 DBR；而關於專家認為某個構念、能力或架構應包含什麼的問題，則偏好德爾菲法等專家共識方法。有鑑於這個領域的異質性與 AI 變動的速度，文獻反映出一個刻意的轉向：三角檢證——把計算評鑑與效能、質性及專家共識證據結合起來，既判斷工具是否有效，也判斷它是否有助於學習。

同樣重要的是，閱讀任何單一研究時，要意識到影響整個 AIEd 研究的**橫向限制**——方法上的限制、AI 變動之快對上出版之慢、可複製性與 FAIR 實務的落差、對專有工具的依賴，以及理論運用薄弱或未經批判。見[[limitations-in-aied-research|AIEd 研究中的限制]]。

## 主要研究傳統的對照

三大研究傳統——[[quantitative-research|量化]]、[[qualitative-research|質性]]與實驗——在能主張什麼、犧牲什麼，以及各自何時適切上，有根本差異。理解這些對照，對設計與閱讀 AI 融入教育的研究都不可或缺。

### 各傳統能建立什麼

| 面向 | 量化／調查 | 質性 | 實驗 |
|---|---|---|---|
| 核心問題 | 有多少？關聯多強？ | 它意味著什麼？如何被經驗？ | X 是否導致 Y？ |
| 主要資料 | 數字、量表、自陳 | 文字、觀察、作品 | 在分派條件下測得的結果 |
| 推論目標 | 模式、相關、中介 | 意義、機制、類別 | 因果效果 |
| 內在效度 | 弱（相關性） | 弱（無控制） | 強（隨機分派） |
| 外在效度 | 強（大樣本） | 有限（小樣本、受情境限制） | 中等（受控條件） |
| 生態效度 | 中等 | 高 | 較低（人為條件） |

- **[[quantitative-research|量化研究]]**測量並建模變項之間的關係——調查、SEM／PLS-SEM、測量、縱貫追蹤。它提供廣度、精確度與可推論性，但無法從橫斷面資料建立因果，並繼承[[educational-measurement|測量]]的限制（包括自陳偏誤）。
- **[[qualitative-research|質性研究]]**詮釋意義與經驗——訪談、焦點團體、主題分析、扎根理論、現象圖學、論述分析、觀察／民族誌、個案研究。它提供深度、機制與理論建構（見[[theory-development-aied|理論發展]]），但可推論性有限，因果支持也弱。
- **實驗與準實驗設計**（見[[rct]]）透過隨機分派或配對比較估計因果效果——是內在效度的黃金標準，代價是成本、速度與生態效度。

### 測量與混合方法的連結

量化工作依賴[[educational-measurement|教育測量]]——為所研究的構念提供可靠、有效的工具。質性工作揭示這些工具可能漏掉的機制與意義。**實驗**工作估計某項介入是否*導致*工具所測量的結果。三者是互補的層次：工具量化構念，實驗建立因果，質性工作解釋數字背後的*如何與為什麼*。

[[mixed-methods-research|混合方法設計]]刻意結合量化與質性兩支，使其優勢互相抵銷弱點——量化廣度加上質性深度，並以三角檢證提高信心。

### 可用性與人機互動研究

一支不同的方法路線——[[usability-research|可用性與人機互動研究]]——評估使用者如何與 AI 系統互動：其可用性、有用性、可學習性與使用者經驗，運用放聲思考協定、結構化使用者研究、訪談與觀察。它最接近[[ai-ed-evaluation|AIEd 評鑑]]，並回答一個*先決*問題：一個教學上站得住腳的工具，若無法使用就會失敗。可用性研究與質性研究共享資料蒐集方法，但目標在於評估某個成品，而不是詮釋意義。

### 各傳統的效益與限制

- **量化／調查：** 效益——樣本大、涵蓋廣、能檢驗複雜中介、效率高。限制——無法建立因果、自陳偏誤、便利抽樣、工具可能測錯構念。
- **質性：** 效益——洞見深刻、浮現預料之外的現象與傷害、對理論建構不可或缺、聚焦代表性不足的聲音。限制——可推論性有限、依賴研究者、樣本小、因果支持弱、難以綜合。
- **實驗：** 效益——因果推論最強、結果測量乾淨、可估計效果量。限制——昂貴／緩慢、人為條件、AI 快速變動使結果過時、小樣本檢定力不足、倫理限制。
- **混合方法：** 效益——三角檢證、廣度＋深度、能解釋預料之外的結果。限制——複雜、耗費資源、整合可能流於表面、繼承各支的弱點。
- **可用性／人機互動：** 效益——找出採用障礙、可操作的設計指引、快速且便宜。限制——無法建立學習效果、樣本小、自陳滿意度可能誤導。

實務上，AI 融入教育的研究很少乾淨地落在單一傳統中。最強的證據會三角檢證：計算或可用性評鑑建立系統可用，實驗建立它導致學習，量化工具測量構念，質性工作揭示機制與意義——合起來同時回答工具*是否*有助於學習，以及*如何與為什麼*。

[[bulut-technology-supported-formative-assessment-2026|Bulut（2026）]]加入一支與這四者不同的書目計量路線：以共詞與共同作者網絡對映 407 筆紀錄，追蹤一個領域的概念發展。作者明確表示，建立於其上的 SWOT 解讀是一種詮釋裝置，而不是獨立的分析技術，這標記了此傳統中綜合與分析之間的界線。

主題建模把這條書目計量路線延伸到整個語料，並加上時間軸。一個擬合 2016 至 2025 年間 5,821 篇摘要的十主題 LDA，把每篇摘要指派到機率最高的主題，再從這單一靜態擬合的逐年佔比讀出變化。這個設計帶有資料本身沒有的限制。一個主題佔比下降，既可登記為重新分類，也可登記為活動減少，因為一篇摘要在詞彙差異很小時就會在相鄰標籤間移動；而這十個標籤是作者自行從模型讀出的，沒有第二位編碼者，也沒有報告一致性數值。與[[meta-analysis-systematic-review|系統性回顧]]不同，這裡沒有任何機制篩選或評讀這些摘要（[[askarnia-aied-topic-modeling-2026|Askarnia，2026]]）。

- **「統計量一旦算出來就可以信任。」** 基準先檢查檢查本身。除了六組具名的統計量之外，每一次探測與每一個判定，都在植入效果與未植入效果的模擬評分者上執行過；若某項測量的檢查沒有找到植入的效果，該測量會被報告為「未測量」，而不是一項結果。它的報告由自身的 markdown 與程式碼生成，因此每個印出的數字都連回它來自的檔案與欄位，並在建置時重新計算。[[porcaro-ai-grading-benchmark-2026|一個判定是可以被檢驗的設計決定]]，這在任何真實結果被讀取之前就已成立。

## 對實務的意涵

研究者可以在設計階段採用 TEP-AIED 或 RAISE 等報告架構，指明系統版本、提示與比較條件，並說明結果測量的是表現、保留或遷移。

研究者可以記錄任何 AI 排除規則，並在把無 AI 後測視為無輔助表現的測量之前，先驗證遵循情形。

當同一份資料集能支持數個可辯護的結論時，研究者可以預先登錄分析，因為所選的計分規則會改變誰算作精熟。

鑑於綜合分析文獻在構念與異質性上的批評，課程計畫領導者可以把合併的 AIED 估計值當成本地增益可能達到的上限，而不是當成預測。

課程計畫領導者在採用工具前，可以要求學習成果證據，而不是基準準確度，因為高分描述的是該基準條件下的任務表現。

研究者可以在既有班級進行準實驗比較之前，先前導測試工具信度、檢查基線等價性，並報告檢定力估計。

## 常見誤解

**「基準準確率高就代表教育效能。」** 並非如此，而這個落差正是這個領域核心的測量問題：一個系統可以在準確率上得分很高，卻沒有產生任何學習，因為基準準確率測量的是在基準所設定之條件下的任務表現。教育效能需要的是在科技無法控制的條件下的學習者結果。

**「某一種研究傳統在方法上較優越。」** 這些傳統在構造上就是彼此交換限制。設計本位研究在真實介入上反覆迭代，卻無法把增益歸因於特定機制，而[[rct|隨機對照試驗]]能隔離因果，卻在人為條件下進行。在兩者之間選擇，是選擇你能做出哪一種主張，而不是哪一種方法更好。

**「寬鬆的測量規則只是微小的方法選擇。」** 它會改變發現。把任何完成都計為掌握，對後續無輔助表現的預測**僅略高於一個技能難度常數（合併 AUC 0.604 對 0.595）**，卻宣告**93.9% 的學生—技能配對已掌握，而在嚴格規則下為 72.8%**。這條規則在「誰被宣告為準備好了」上造成 21 個百分點的差距，而幾乎沒有換來任何預測上的改善。

**「統計顯著性就能決定某項介入是否有效。」** 它決定的是某個效果是否可被偵測到。它是否是*學習*效果，取決於結果測量、比較對象，以及測量當時的條件——這就是為什麼設計與報告的選擇，與分析本身同樣重要。
