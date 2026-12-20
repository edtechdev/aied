---
title: "教育階段"
created: "2026-12-09T03:18:34-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/education-levels"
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
foundations: [ai-education, learner-identity]
pedagogy: [scaffolding, self-regulated-learning, prior-knowledge]
technology: [adaptive-learning, personalized-learning]
assessment: [assessment, learning-gains]
methods: [meta-analysis-systematic-review]
audience: [learners, parents and families]
institutions: [educational-policy-ai, governance]
ethics: [differential-effects-across-learner-groups, equity-in-ai-education, privacy, pedagogical-safety]
discipline: [teacher education]
level: [preschool, primary education, middle school, secondary, k 12, higher ed, undergraduate, graduate, adult learning, special education]
confidence: medium
connected_concepts: [primary-education, secondary-education, undergraduate-education, graduate-education, k-12, early-childhood-elementary-ai-education, higher-ed, adult-learning, special-education, teacher-education, vocational-education, learners, parents-and-families, differential-effects-across-learner-groups]
connected_articles: [adaptive-intelligent-tutoring-primary-mathematics-2026, dai-chatbots-problem-posing-primary-2026, chatgpt-music-education-junior-high-2026, ai-lms-middle-school-longitudinal, stromberg-generative-ai-learning-penalty-secondary-2026, llm-reliance-types-undergrad, ai-assisted-seminar-learning-information-literacy-2026, ai-mediated-research-agency-formation-2026, data-privacy-ai-african-higher-education-2026, ai-adoption-readiness-ukraine-education-managers-2026, ai-ive-pbl-vocational-design-creativity-2026, preschool-teachers-ai-behavioral-intention-2026, vahedian-children-attitudes-ai-chatbot-2026, yim-ai-literacy-primary-schools-review-2025, perez-montesdeoca-genai-secondary-systematic-review-2026, torres-peralta-perceived-learning-engagement-homework-2026, kumar-chatgpt-academic-assignments-2025, zaripova-genai-self-regulation-neuroai-competence-2026, zhi-modeling-measuring-graduate-genai-literacy-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **教育階段** —— 組織 `level` 中繼資料的那些階段：**學前**、**小學教育**、**國中**、**中等教育**、**K-12**、**高等教育**、**大學部**、**研究所**、**成人學習**、**特殊教育**，以及 **[[teacher-role|教師]] 培育**。這個傘狀頁面涵蓋整個領域，而不是任何單一階段：它說明當你跨越這些階段時什麼改變了、為什麼學校與大學之間的分界比所教的科目更重要，以及 AI 證據在哪裡密集、在哪裡薄弱。

## 值得思考的問題

- 研究所專題討論與小學二年級的[[math-education|數學]]課都算「教育」，但一項有助於其中一方的工具，可能傷害另一方。是階段的什麼——而不是科目的什麼——改變了「好的 AI 使用」看起來像什麼？
- 一項針對 132 名小學二年級學生的試驗發現，適性數學家教並不優於固定順序。你會預期大學生也出現同樣的虛無結果嗎？而適性化默默預設了哪一種學習者能力？
- 「K-12」與「高等教育」各自把好幾個不同的情境壓縮成一個標籤。這些標籤掩蓋了哪些比較？
- 如果某個階段的證據基礎薄弱，誠實的回應是什麼都不說、向鄰近階段借用，還是設計一項研究？

## 引言

`level` 中繼資料欄位標示一份來源所屬的教育階段——是階段，不是年齡：**學前**、**小學教育**、**國中**、**中等教育**、**K-12**、**高等教育**、**大學部**、**研究所**、**成人學習**、**特殊教育**。其中有些命名的是學校教育的一個階段，有兩個命名的是大學學業中差異極大的兩個半段，另有兩個命名的對象是一群 [[learners|學習者人口]]，而不是一個階段。一份來源可以同時帶有好幾個階段。師資培育不是一個階段：它是一個專業領域，標記在 [[discipline-specific-aied|學科]] 之下，因為它貫穿大學部與研究所（職前），也貫穿 K-12 與成人學習（在職）。

各階段頁面承擔深入的工作，任何對這個領域的閱讀都應搭配它們。學校階段之內：[[early-childhood-elementary-ai-education|幼兒教育]]（學前與最初幾年）、[[primary-education|小學教育]]（約 5 到 11 歲），以及 [[secondary-education|中等教育]]（國中與高中合稱），並由 [[k-12|K-12]] 收納橫跨各階段的發現。大學學業之內：[[higher-ed|高等教育]] 作為傘狀頁面、[[undergraduate-education|大學部教育]] 處理受外部判斷的課程作業，而 [[graduate-education|研究所教育]] 處理指導、研究訓練與 [[professions-education|專業學程]]。兩條階梯之外：[[adult-learning|成人學習]]、[[vocational-education|技職教育]]、[[special-education|特殊教育]] 與 [[teacher-education|師資培育]]。

## 什麼讓一個階段有別於另一個階段

各階段的差異同時沿著好幾條軸線發生，而 AI 研究通常只變動其中一條。

- **自我調節的能力。** 同一個小學二年級數學家教的兩個版本——內容、介面、[[feedback|回饋]]與口語提示完全相同，唯一差別在於系統是否依循 [[knowledge-tracing|貝氏知識追蹤]] 的精熟估計來選擇任務——在 132 名七歲兒童之間並未產生後測差異（F(1, 124) = 0.32, p = .574）。作者的第一個解釋是發展性的：[[adaptive-learning|適性系統]] 預設學習者能投入回饋、調節努力並保持專注，而年幼兒童的 [[self-regulated-learning|自我調節]] 能力有限（[[adaptive-intelligent-tutoring-primary-mathematics-2026|Sibley 等人，2026]]）。
- **誰中介了互動。** 在學校階段，有一位成人站在學習者與工具之間。一項針對 270 位學前教師的調查發現，採用意圖由 [[technology-acceptance-model|知覺有用性]]、易用性、AI [[self-efficacy|自我效能]] 與 [[anxiety-and-stress|AI 焦慮]] 驅動——而該研究刻意排除了以兒童為對象的 AI（[[preschool-teachers-ai-behavioral-intention-2026|Duan 等人，2026]]）。
- **評量是為了什麼。** 中等教育的[[assessment|評量]]承載外部利害；大學評量是課程作業與學位資格；研究所評量是研究者的養成。
- **[[prior-knowledge|先備知識]]。** 先備知識主導了該試驗的後測表現（F(1, 124) = 206.99, p < .001, η²p = .63），因此階段標籤與知識水準相關，但不等於知識水準。

## 學校階段與大學階段

最具後果的分界是學校與大學之間的斷裂，而兩個最常見的標籤，一個掩蓋了它，另一個跨越了它。

在學校階段之內，被測量的成果隨階段劇烈改變。在小學，成果是科目學習：97 名中國小學三年級學生使用 [[conversational-ai|生成式 AI 聊天機器人]] 進行 [[science-education|科學探究]]，比搜尋引擎對照組提出了更好的問題（t = 2.47, p = 0.015）（[[dai-chatbots-problem-posing-primary-2026|Dai 等人，2026]]）。在中等教育，成果往往變成態度而非[[learning-gains|成就]]。一項針對 508 名台灣國中生的調查發現，體驗吸引力透過愉悅感形塑以 [[generative-ai|ChatGPT]] 學歌詞的使用意圖（XM → PEOU β = 0.630；PE → ATU β = 0.369），其中 81.5% 使用免費版——這是一項被偽裝成科技接受度發現的取用[[equity-in-ai-education|公平]]事實（[[chatgpt-music-education-junior-high-2026|Weng 等人，2026]]）。中等教育也承載了文獻中最大的學習警訊：在 26,811 名中國 7–12 年級學生之間，作業分數上升 18%、完成時間下降 30%，而 [[summative-assessment|閉卷考試]] 分數在六個月內下降約 20%，且集中在行為顯示作業外包的那約 81% 學生身上（[[stromberg-generative-ai-learning-penalty-secondary-2026|Strömberg 等人（2026）*]]）。

大學階段又再分裂。大學部學業是受外部判斷的課程作業：在一所少數族裔服務型 R1 大學的大學部寫作者之間，[[ai-literacy|AI 素養]] 預測的是學生處於*哪一種* [[llm|LLM]] 依賴，而不是他們用了多少（[[llm-reliance-types-undergrad|Hossain, 2026]]）。研究所學業是研究訓練，成果從表現轉向養成。在 420 名天文學博士候選人與博士後研究員之間，AI 依賴與研究 [[agency|自主性]] 呈負相關（r = −.355）、與 [[self-efficacy|自我效能]] 呈負相關（r = −.321），而通往創新行為的間接路徑主要經由自主性（−.115）而非自我效能（−.069）。指導支持削弱了與自主性之間的負向連結（B = .077, p = .020）（[[ai-mediated-research-agency-formation-2026|Han 等人，2026]]）。博士候選人是依據「AI 依賴似乎會侵蝕的那種判斷力」被評價的；大學部學生則不是。把兩者一起塞進「高等教育」，就掩蓋了這件事。

## AI 素養作為一種發展序列

小學 AI 素養的四個成分，已包含研究所架構視為進階的內容。在 25 項實證研究中，[[yim-ai-literacy-primary-schools-review-2025|Yim 與 Su（2025）]] 發現與 AI 互動的數位素養出現在 19 項、[[computational-thinking|運算思維]] 10 項、[[ethics|AI 倫理]] 10 項、批判性[[statistics-and-data-science-education|資料素養]] 5 項。智慧代理出現在 15 項研究、不插電活動在 3 項，因此最早的階段是透過製作與檢視一個模型來教 AI，而不是透過使用它。

到了中等教育，這個構念轉變為時間壓力下的判斷。在 33 項研究中，每一個受測工具在高階[[biology-education|生物]]題目上都低於 20%，而 BingChat 與 Bard 在基本題目上達到 92.11%（[[perez-montesdeoca-genai-secondary-systematic-review-2026|Pérez-Montesdeoca 等人（2026）]]）。增益出現在學生比較並拒絕輸出的地方，並在工具代勞的地方消退。學生說自己學到什麼，幾乎追不上他們實際對輸出做了什麼：在一項 1477 名受訪者的研究中，知覺學習與投入指數的相關為 0.052（[[torres-peralta-perceived-learning-engagement-homework-2026|Torres-Peralta 等人（2026）]]）。

在大學部層次，樞紐是素養而非倫理。在 304 名大學部與研究生之間，數位素養預測自陳的作業表現（β = 0.393），而倫理意識則沒有（β = −0.006）（[[kumar-chatgpt-academic-assignments-2025|Kumar 等人（2025）]]）。到了研究所，落差在於判斷：研究生在倫理與學術自主上比大學部學生高出 d = 1.47，而一旦倫理與自我調節進入模型，使用頻率對能力的預測為 β = 0.030（[[zaripova-genai-self-regulation-neuroai-competence-2026|Zaripova 等人（2026）]]）。研究所架構增添了[[metacognition|後設認知]][[reflection|反思]]，那是小學四成分所缺的向度（[[zhi-modeling-measuring-graduate-genai-literacy-2026|Zhi 等人（2026）]]）。

讀成一個序列，這個連續體改變的是每個階段該評量什麼，而不是該教什麼。小學的作品要求一個孩子能解釋的成品，中等教育的作品要求一個學生能辯護的比較，研究所的作品要求一份說明哪些主張屬於候選人自己的陳述（[[academic-integrity|學術誠信]]）。在一端足夠的工具，在另一端不是證據。

## 證據集中在哪裡，以及哪裡薄弱

證據分布不均，而 level 欄位讓這種失衡變得可見。

**密集。** 高等教育是覆蓋最完整的階段：此處參考的頁面包括一項 60 名工程學生的八週平台試驗（[[ai-assisted-seminar-learning-information-literacy-2026|Huang, 2026]]）、一項 395 位教育管理者的調查（[[ai-adoption-readiness-ukraine-education-managers-2026|Kremen 等人，2026]]）、一項 18 篇非洲高等教育研究的後設綜合（[[data-privacy-ai-african-higher-education-2026|Duncan, 2026]]），以及一項 420 名研究者的博士訓練研究（[[ai-mediated-research-agency-formation-2026|Han 等人，2026]]）。小學與中等教育也帶有成果證據。

**薄弱，有些地方甚至付之闕如。** 此處參考的頁面完全沒有報告學前階段的兒童成果研究；最接近的證據是一項排除兒童導向工具的教師意圖調查（[[preschool-teachers-ai-behavioral-intention-2026|Duan 等人，2026]]）。國中主要出現在一個*提案中*的設計與[[longitudinal-research|縱貫研究]]裡，而非已報告的成果（[[ai-lms-middle-school-longitudinal|Etchie 等人，2026]]）。技職階段最強的證據，是來自單一課程的 63 份 [[self-report-measures|自陳]] 回應，其作者表示需要複製驗證（[[ai-ive-pbl-vocational-design-creativity-2026|Jin 等人，2027]]）。研究所證據是橫斷性的，反向路徑模型的適配略優於發展性模型，因此從依賴到自主性降低的方向是推論而來，而非獲得確認（[[ai-mediated-research-agency-formation-2026|Han 等人，2026]]）。此處所參考的文獻，沒有報告**成人學習**或**特殊教育**作為階段的 AI 成果證據；它們在 [[adult-learning|成人學習]] 與 [[special-education|特殊教育]] 有各自的覆蓋，而學齡階段的發現並未被類推到填補這個缺口。

國中階段的成果如今已存在：在 178 名印尼國中生之間，文化嵌合的診斷任務預測符號表現（β = 0.42）與投入（β = 0.37），而 AI 診斷側寫與專家判斷相符（ICC = 0.81）（[[culturally-embedded-ai-diagnostic-assessment-2026|Anggara 等人（2026）]]）。

有一個模式在所調查的每一個層級都成立：人的那一層吸收了最難的案例。即使演算法建議達到 F1 = 0.64，人類專家在[[engineering-education|工程]]學生身上仍守在可信度判斷的節點（[[ai-assisted-seminar-learning-information-literacy-2026|Huang, 2026]]）；指導支持是唯一能削弱博士訓練中 AI 依賴負向連結的條件（[[ai-mediated-research-agency-formation-2026|Han 等人，2026]]）。而採用者是學前教師，不是兒童（[[preschool-teachers-ai-behavioral-intention-2026|Duan 等人，2026]]）。

## 適齡設計實際改變了什麼

- **自主性與支持。** 對年幼學習者，調整的是*支持的層次*——更多 [[scaffolding|鷹架]]、引導或提示——而不是任務難度；難度適性在初等小學階段並沒有帶來任何好處，而精熟門檻控管可能反而拖住了適性組的學生（[[adaptive-intelligent-tutoring-primary-mathematics-2026|Sibley 等人，2026]]）。
- **閱讀程度。** 一個依年齡調整的聊天機器人，針對 7–9 歲、9–11 歲與 12–14 歲使用不同的提示變項，而從小一到國二的 63 名兒童把它當成可信的資訊來源（[[vahedian-children-attitudes-ai-chatbot-2026|Vahedian Movahed 等人，2025]]）。
- **中介。** 在學校階段由 [[parents-and-families|家長]] 與教師中介，在大學階段由 [[librarians|圖書館員]] 與指導者中介——而大學端的對應物是專業知能，不是監護：工程平台在演算法最沒把握的地方留一個人（[[ai-assisted-seminar-learning-information-literacy-2026|Huang, 2026]]）。
- **評量的利害。** 國中 LMS 設計依活動來管制 AI，在練習模式提供範圍受限的提示，在計分項目上關閉 AI（[[ai-lms-middle-school-longitudinal|Etchie 等人，2026]]）——這是中等教育學習懲罰證據讓它變得具體的一項預防措施（[[stromberg-generative-ai-learning-penalty-secondary-2026|Strömberg 等人（2026）*]]）。
- **對未成年人的資料保護義務。** 義務隨年齡而擴展：對未成年人，提案是結構性的——資料最小化、適齡回應限制、角色為基礎的存取控制、可稽核的日誌（[[ai-lms-middle-school-longitudinal|Etchie 等人，2026]]）——而兒童的數位安全意識不能被預設，因為有些兒童願意向聊天機器人吐露祕密（[[vahedian-children-attitudes-ai-chatbot-2026|Vahedian Movahed 等人，2025]]）。對成人，義務轉向同意、控制與跨境資料流（[[data-privacy-ai-african-higher-education-2026|Duncan, 2026]]）。
- **契合階段的治理。** 整備度是分層的：395 位烏克蘭管理者在個人整備度上的得分比系統整備度高出 0.68 分（d = 0.73），最常提及[[regulation|法規]]缺位（58.5%），而 [[personalized-learning|個人化]]——廠商最常承諾的效益——在各種應用中評分最低（29.4%）（[[ai-adoption-readiness-ukraine-education-managers-2026|Kremen 等人，2026]]）。

## 對實務的意涵

- **先讀 level 欄位，再讀主題欄位。** 來自某一階段的發現，對另一個階段而言是假設，不是可移轉的結果。
- **對最年幼的階段，調整支持，而不是任務難度**（[[adaptive-intelligent-tutoring-primary-mathematics-2026|Sibley 等人，2026]]）。
- **不要把工具搬過學校／大學的分界，卻不重新指定誰握有知識論權威。** 在博士訓練中會降低自主性的依賴，是研究養成的風險（[[ai-mediated-research-agency-formation-2026|Han 等人，2026]]）。
- **依活動而非熱情來管制 AI**，並讓[[privacy|隱私]]義務隨年齡擴展（[[ai-lms-middle-school-longitudinal|Etchie 等人，2026]]、[[data-privacy-ai-african-higher-education-2026|Duncan, 2026]]）。
- **為該階段的中介成人而設計**——家長、教師、圖書館員或指導者——並把他們的整備度與機構的整備度分開測量（[[ai-adoption-readiness-ukraine-education-managers-2026|Kremen 等人，2026]]、[[ai-assisted-seminar-learning-information-literacy-2026|Huang, 2026]]）。
- **當某個階段沒有證據時，就明白說出來**，而且**不要把意圖誤認為成就**：好幾項階段特定研究報告的是態度或 [[self-report-measures|自陳]] 成果，而不是學習。

## 常見誤解

**「階段標籤會告訴你一位學習者能做什麼。」** 階段與知識水準相關，但並不相等。在該小學二年級家教試驗中，[[prior-knowledge|先備知識]] 主導了後測表現（**F(1, 124) = 206.99, p < .001, η²p = .63**）——這麼大的效果，使年級標籤在學習者實際的先備知識旁邊成了微弱的預測項。依階段設計而忽略階段內部的分布，就是為一個寬廣分布的平均值設計。

**「所教的科目比教育階段更重要。」** 學校／大學的分界更重要。跨越這條界線改變的不是內容，而是自我調節的能力、評量契約的性質，以及誰要為學習負責——這就是為什麼一項有助於研究所專題討論的工具，即使在內容相當的情況下，也可能傷害一堂小學二年級的課。

**「[[intelligent-tutoring|適性家教]] 對每個階段都同樣有幫助。」** 那個隔離變項的比較很有啟發性：同一個小學二年級數學家教的兩個版本——內容、介面、回饋與口語提示完全相同——差別**僅在於任務選擇是否依循貝氏的 [[knowledge-tracing|知識追蹤]] 模型**。適性任務選擇是一項對階段敏感的介入，它的效益取決於該階段的學習者能否對適性化採取行動。

**「集中在高等教育的證據可以向下類推。」** 不行，而文獻的分布是一項警訊，不是一項方便。證據在哪裡密集、在哪裡薄弱，是研究生產結構的性質，而不是 AI 最常被使用之處的性質，因此一項從大學樣本得出的 K-12 主張，是一次跨越最重要界線的外推。