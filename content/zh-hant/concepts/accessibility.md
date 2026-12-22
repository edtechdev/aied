---
connected_resources: [splatworks, fpds-apps-and-resources, id-toolbox, idstack, teacher-dev]
title: 無障礙
created: "2026-12-09T04:20:46-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/accessibility"
source_updated: "2026-12-18T15:17:04-05:00"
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
connected_faqs: [designing-educational-ai-software, equity-ethics-pedagogical-safety-research, ai-disabled-neurodivergent-learners, ai-inclusive-equitable-teaching, evidence-against-ai-detectors-education]
type: concept
foundations: [learning-design]
ethics: [accessibility, assistive-technology, equity-in-ai-education, inclusive-learning, universal-design-for-learning]
level: [special education]
confidence: high
connected_concepts: [differential-effects-across-learner-groups, inclusive-learning, special-education, universal-design-for-learning, equity-in-ai-education, educational-policy-ai, neurodiversity, assistive-technology, learning-design, generative-ai, educational-robotics, intelligent-tutoring, adaptive-learning, agency, virtual-and-augmented-reality, speech-and-voice-technologies, legal-issues-and-risks, arts-and-media-education, ocr-handwriting-recognition]
connected_articles: [chan-ai-institutionalization-index-global-universities-2026, shin-ai-policies-sld-2026, zhang-ai-students-disabilities-meta-analysis-2024, adhd-video-segmentation-computing-education, text-simplification-its, llm-question-generation-deaf-hard-of-hearing-2026, kutti-ai-voice-first-learning-companion, tactile-statistical-graphs-accessibility, pepper-robot-sign-language-lis-2025, genai-minoritized-knowledges-disability, gemini-lualatex-physics-video-transcription-2026, khlaif-assistive-genai-visually-impaired-2026, assistive-tech-neurodivergent-higher-ed-review-2026, wright-transcription-not-generation-2026, ad4edu-lecture-audio-description-2026, airri-machine-resistant-reading-interface-2026, teach-access-ai-accessibility-higher-education-2025, ghanbar-ai-accessibility-deaf-efl-iran-2026, alanazi-required-functions-technologies-students-hard-2026, mrayhi-accessibility-first-generative-chatbot-support-2026, gulen-exploring-experiences-online-distance-learners-2026, garcia-valencia-generated-explanations-kidney-transplantation-accuracy-2026, huang-spatial-learning-visually-impaired-students-2026]
connected_podcasts: [the-illusion-of-universal-access]
connected_videos: [ai-in-education-equity]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **無障礙** —— 教育科技、內容與介面的設計，使身心障礙者與多元需求的學習者能夠感知、操作並理解它們。在[[ai-education|教育中的 AI]] 中，無障礙涵蓋學習*媒介*的具體操作障礙：影片字幕、替代文字、逐字稿、螢幕閱讀器與鍵盤相容性、色彩對比、文本簡化、觸覺輸出、手語支援，以及與輔助[[ai-technologies|科技]]的相容性。

## 值得思考的問題

- 你上一次設計或挑選數位學習工具時，是否先確認它的字幕、替代文字、鍵盤導覽與色彩對比可用，之後才考慮它的[[pedagogy|教學法]]？這個順序為什麼可能重要？
- 一支字幕準確的影片算是「無障礙」，而一門把討論結構安排成納入聾人學習者溝通需求的課程，則是「支持那位學習者」。你會在哪裡劃下「移除技術障礙」與「真正服務一位學生」之間的界線？
- [[research-methods-aied|研究]]顯示，以 AI 切分並搭配固定暫停的[[video-education|教學影片]]消除了[[neurodiversity|ADHD]] 與非 ADHD [[learners|學習者]]之間的表現落差。你能想起某個「為單一學習者設計的修正」，最後讓班上所有人都受益的例子嗎？
- 有人主張無障礙是必要條件，但不足以構成充分條件——一個無障礙的工具不會自動成為融合、且對障礙者公平的工具。能夠使用一個工具，與真正從它獲得服務，差別在哪裡？
- 許多 AI 工具主要以英文、以西方為中心的資料訓練。這可能如何限制它們服務那些第一語言是手語、或認識世界的方式不同於主流的學習者？
- AI 能大規模自動化無障礙——生成字幕、簡化文本、產出觸覺輸出。在信任這種自動化無障礙之前，你會想親手驗證什麼，為什麼？

## 引言

無障礙與三個鄰近概念不同，但關係密切。**[[inclusive-learning|融合學習]]**是更上位的傘形概念，談的是為所有學習者變異（身體、認知、感官、情境）設計教育。**[[special-education|特殊教育]]**是針對經診斷有障礙的學習者的教學領域，包含個別化調整措施。**[[universal-design-for-learning|通用設計學習]]**則是主動式的設計框架（[[student-engagement|投入]]、表徵、行動與表達的多元途徑）。**無障礙**位於這個概念星叢之中，扮演*技術與程序層*：移除感知與操作格式的障礙，而不是重新設計教學法。兩者可以在一個光譜上分開來看——無障礙問的是「每個人是否都能取用這份內容與這個工具？」，而支持身心障礙學生問的是「教學是否真正服務每一位學習者，包含調整措施與障礙特定的支持？」兩者都重要，而 AI 與兩者都相交。

### 為什麼這個區別重要

一支字幕準確、逐字稿標記正確的影片是*無障礙的*；一門把討論結構安排成納入聾人學習者溝通偏好的課程，則是*在支持那位學習者*。兩者重疊——無障礙的媒體是融合教學的前提——但它們需要不同的設計動作，也依據不同的證據。無障礙立足於標準與法律（WCAG、美國[[assistive-technology|Assistive Technology Act]] 與 IDEA），而無障礙的學習與特殊教育則立足於教學法與[[student-experience|學習者經驗]]。

### 主要研究主題

**格式無障礙：字幕、逐字稿與文本。** 搭配固定暫停的**[[adhd-video-segmentation-computing-education|AI 切分教學影片]]**消除了 ADHD 與非 ADHD 學習者之間的表現落差——無障礙成為讓所有人受益的催化劑。**[[text-simplification-its|MuTSE]]**評估以 [[llm|LLM]] 為基礎的[[intelligent-tutoring|文本簡化]]，把內容複雜度對應到每位學習者的閱讀程度，是一層[[human-in-the-loop-ai|人在迴路中]]的無障礙機制。**[[llm-question-generation-deaf-hard-of-hearing-2026|Chen et al.]]** 為聾與聽障學習者建構 LLM [[automated-question-generation|試題生成]]，正面處理以文字為基礎的 AI 提示與以手語為第一語言之間的落差。

**感官取用：非視覺與觸覺輸出。** **[[kutti-ai-voice-first-learning-companion|Kutti AI]]**讓口語對話成為視覺障礙兒童的主要模態，移除對視覺的依賴。**[[tactile-statistical-graphs-accessibility|3D 列印觸覺圖表]]**把視覺統計資料轉為盲生與低視力學生可觸摸的輸出。**[[pepper-robot-sign-language-lis-2025|手語機器人]]**把[[educational-robotics|教育機器人]]延伸到聾人學習者的溝通無障礙。

**先拒絕、再取用：要求對方提供圖，而不是猜。** [[croteau-mllm-visual-math-reasoning-refusal-2025|Croteau & Heffernan（2025）]]發現，當任務關鍵的圖被抽走時，六個多模態模型在 95.4%–98.9% 的執行中選擇拒絕而非猜測——取用系統應把這種棄答視為「請提供圖或結構化描述」的請求，而不是一個猜測。釋出的 gold（76 題）與 ultra-gold（61 題）共識子集，為描述替代實驗提供了測試基底，可在依賴圖形的數學題上比較原圖與經審核的文字描述。

**為電影撰寫的旁白描述不會移轉到課堂錄影。** 以投影片為基礎的講課會指涉圖示、方程式與指向手勢，其停頓中位數僅 0.5 秒，因此 [[ad4edu-lecture-audio-description-2026|Psychias & Gao（2026）]]建立了課堂專用的基準與可依規則診斷的指標；以機器評審排序的配對進行[[llm-training-and-fine-tuning|後訓練]]，並未讓遵循度均勻提升。

**為視覺障礙學習者而用的[[generative-ai|生成式 AI]]。** **[[khlaif-assistive-genai-visually-impaired-2026|Khlaif et al.（2026）]]**——一項[[qualitative-research|質性]]個案研究，對象為三所巴勒斯坦大學的 21 位視覺障礙[[undergraduate-education|大學生]]——發現生成式 AI 能依個別學習檔案調整步調、內容與呈現方式，並在把內容跨模態（文字、音訊、視覺）轉換的同時簡化複雜的學術文本，使原本無法取用的教材變得可用。學習者把即時性界定為基礎的無障礙要求，而非便利性；而六項相互依存的技術屬性——互動性、易用性、可負擔性、多模態、整合性與可擴充性——決定了生成式 AI 在[[global-south|低資源脈絡]]中是否真正無障礙，其中[[usability-research|可用性]]、可負擔性與無障礙彼此強化，而不是各自分立的設計考量。

**政策與調整研究。** **[[shin-ai-policies-sld-2026|Shin et al.]]** 分析美國的 AI 政策文件，揭示針對特定學習障礙學生的指引存在空白，並提出調整措施與[[educational-policy-ai|政策]]建議，其基礎為[[assistive-technology|Assistive Technology]] Act 與 IDEA。**[[zhang-ai-students-disabilities-meta-analysis-2024|Zhang et al.]]** 對 29 項針對身心障礙學生的 AI 介入研究進行統合分析，發現對[[learning-gains|學習成效]]有中度正向效果（g = 0.588）——並主張 AI 不能只確保無障礙，還必須促成[[agentic-ai|具能動性]]的參與。

**學生能依預定順序讀取掃描檔嗎？** 用[[ocr-handwriting-recognition|光學字元辨識（OCR）]]處理一份雙欄講義後，用螢幕閱讀器聆聽它。第一句會不會跑進隔壁欄？檢查學生是否能分辨哪些指示屬於哪一題。

**涵蓋過廣的 AI 禁令與輔助性轉錄。** **[[wright-transcription-not-generation-2026|Wright（2026）]]**主張，對「使用 AI」的一律禁止涵蓋過廣，因為它們未區分語音轉文字轉錄與 OCR 和生成式撰稿：辨識技術轉換的是學生已經自行撰寫之內容的格式，而不是產出新內容，然而以平台身分為軸心寫成的政策卻把兩者一視同仁。受精細動作控制、書寫可讀性或打字準確度影響的學生——包括自閉症類群、發展性協調障礙、腦性麻痺與重複性勞損——長期仰賴獨立的語音轉文字與 OCR 工具，而報導顯示數款獨立語音轉文字產品已停產或功能退化，使 AI 驅動的轉錄填補了這個功能缺口。

把這種替代視為不當行為，在英國《2010 年平等法》的合理調整義務、預防性的公共部門平等義務、美國《身心障礙者法》與澳洲《1992 年身心障礙歧視法》之下都引發公平疑慮，儘管該文並未主張這種定性已在法庭上受檢驗。文中指出，障礙、輔助科技與 AI 不當行為政策的交會仍少被探究，這種替代的規模尚未被測量，而同樣的不精確也造成不同的偽陽性風險，因為偵測器會把非母語英文寫作者低困惑度的文字讀成機器作者。這種涵蓋過廣所造成的法律風險，繪製於[[legal-issues-and-risks|法律議題與風險]]。

**機器抵抗會帶來[[reading-education|可讀性]]代價。** 條紋疊加對擷取的破壞最大（字元錯誤 +35.9%，詞錯誤 +38.3%），然而四位排版與設計專家判定垂直條紋可讀，對角條紋則破壞字形並被判定不可讀，而極端的透明度變化只在同時損害人類可讀性的強度下才有幫助（[[airri-machine-resistant-reading-interface-2026|Salaun et al.（2026）]]）。

**針對閱讀障礙的 AI：偵測、支持與[[personalized-learning|個人化學習]]。** 一項 2026 年的跨領域[[meta-analysis-systematic-review|系統性回顧]]（Dabaghi, D'Urso & Sciarrone，依 PRISMA 指引，2018–2024，n=72）發現 AI 在偵測、輔助支持與個人化學習各方面支持閱讀障礙學生——但這些支線是平行發展而非彼此整合，其驅動力更多來自技術機會，而非整併後的教育理論。以機器學習為基礎的助學工具涵蓋五個領域（特定應用、投入、個人化、推薦、通用支持），卻偏重技術效能與分類準確度，而忽略生態效度與實際課堂部署。偵測研究（EEG、眼動追蹤、ML 模型）顯示對早期介入具有診斷潛力，但往往需要專門設備與受控環境，限制了在典型學校情境中的可擴充性與無障礙。尚待解決的挑戰包括實驗驗證有限、敏感學生資料的[[ethics|倫理]]／[[privacy|隱私]]顧慮、[[teacher-role|教師]]支持與訓練不足，以及語言／文化障礙（多數研究以英語人口為對象）——這再度說明無障礙必須經驗證、可擴充且具倫理基礎，而不只是技術上被演示過。

**無障礙本身的極限。** **[[genai-minoritized-knowledges-disability|批判性研究]]**警告，以英語圈、西方為中心資料訓練的 AI，可能邊緣化以障礙為中心的認識方式。無障礙的格式不保證教學是融合且公平的——這再度說明無障礙是必要條件而非充分條件，且必須連結到[[equity-in-ai-education|公平]]。

**以調整措施為焦點、以診斷為門檻的工具占據主流。** 一項涵蓋 40 項神經多樣性學生數位輔助科技研究的範疇回顧發現，28 項把正式診斷設為參與條件，只有三項是針對神經典型同儕而非學生本人運作，同時報告了反轉效果——認知超載、疲勞、分心與對生成式 AI 的過度依賴。（[[assistive-tech-neurodivergent-higher-ed-review-2026|Rempel et al.（2026）]]）

## 對實務的意涵

- **優先處理格式障礙。** 字幕、逐字稿、替代文字、對比與鍵盤可操作性是把關層——對需要它們的學習者而言，少了這一層，其他一切都不成立。
- **用 AI 大規模自動化無障礙。** AI 能生成字幕、簡化文本、產出觸覺／音訊替代版本並調整呈現——但要以人在迴路中的檢查評估輸出品質。
- **把無障礙視為必要條件而非充分條件。** 一個無障礙的工具不會自動成為融合或對障礙者公平的工具；把無障礙與[[inclusive-learning|融合學習]]設計及[[special-education|特殊教育]]支持搭配起來。
- **把調整措施建立在法律與政策上。** 設計或採購 AI 工具時，援引標準（WCAG）與法規（Assistive Technology Act、IDEA）。
- **把無障礙設為採購條件。** Teach Access（2025）建議在機構購買 AI 工具時，要求符合 WCAG、提供無障礙合規報告並以輔助科技進行測試，並讓身心障礙學生與教職員參與政策與採購審查（[[teach-access-ai-accessibility-higher-education-2025|Teach Access，2025]]）。該報告是實務工具包，而非成果研究，但它把無障礙從事後調整變成一項採購決定。
- **機構層級的 AI 部署正超前於 AI 無障礙政策。** [[chan-ai-institutionalization-index-global-universities-2026|Chan（2026）]]編碼了《泰晤士高等教育》2026 年排名全部 100 所大學，發現 0% 發布獨立的 AI 無障礙政策，而 93% 部署 AI 驅動的校園服務（註冊、住宿、資訊服務的[[conversational-ai|聊天機器人]]）。作者從寬解讀，認為無障礙義務可能內含於一般身心障礙服務政策之中，但就實際測量而言，對 AI 工具的要求在公開的機構紀錄中完全不存在。一句簡短的機構聲明——教學與行政所用的 AI 工具必須對身心障礙學生無障礙——就會領先整個受測領域。

- **[[physics-education|物理]]影片的數學無障礙轉錄（2026）：** 一套以 Gemini（音訊 + 每秒 1 幀影片取樣）與 LuaLaTeX 構成的 AI 工作流程，把物理教學影片編譯為 PDF/UA-2 與 ISO 32005 的數學無障礙 PDF，且通常能通過無障礙驗證——這是一條實用且免費的路徑，讓方程式密集的影片內容對盲生與低視力學生而言可被螢幕閱讀（[[gemini-lualatex-physics-video-transcription-2026|Looney et al.，2026]]）。

## 常見誤解

- **「看起來更差的無障礙功能就是更差。」** 條紋疊加**對擷取的破壞最大（字元錯誤 +35.9%，詞錯誤 +38.3%）**，然而**四位排版與設計專家判定垂直條紋可讀**，對角圖案則失敗。機器可讀性與人類可讀性是兩種不同的量測，最佳化其一可能損害另一。無障礙的主張必須說明它是為哪一種讀者而設。
- **「無障礙就等於提供調整措施。」** 一項涵蓋 **40 項**神經多樣性學生數位輔助科技研究的範疇回顧發現，**28 項把正式診斷設為參與條件**。那是診斷門檻模型，排除了每一位有需求卻沒有標籤的學習者——正好與通用設計相反。
- **「中度效果就解決了問題。」** [[zhang-ai-students-disabilities-meta-analysis-2024|Zhang et al.]] 統合分析**29 項研究**並發現中度正向效果；這是真實的，卻也完全沒有說明哪個工具適合哪種需求。異質介入之間的平均值不是一項建議。
- **「速度與即時性是便利。」** 在一項涵蓋三所巴勒斯坦大學、**21 位**視覺障礙[[undergraduate-education|大學生]]的質性個案研究中，學習者把即時性界定為**基礎的無障礙要求，而非便利性**。從外面看像錦上添花的東西，其實是參與的前提。
