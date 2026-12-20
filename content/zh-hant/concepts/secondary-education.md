---
title: 中等教育
created: "2026-12-09T04:20:46-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/secondary-education"
source_updated: "2026-12-16T08:25:18-05:00"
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
pedagogy: [help-seeking, student-engagement, self-regulated-learning, metacognition]
technology: [generative-ai, intelligent-tutoring, llm]
level: [secondary, middle school, k 12]
confidence: medium
connected_concepts: [k-12, primary-education, undergraduate-education, intelligent-tutoring, academic-integrity, ai-detection, automated-assessment, assessment-validity, ai-literacy, help-seeking]
connected_articles: [one-click-away-khanmigo-two-year-school-experiment-2026, ai-tutoring-micro-rct-gcse-science-2026, leite-its-k12-meta-analysis-2025, ai-supported-instruction-stem-meta-analysis-2026, genai-learning-motivation-meta-analysis-2026, kreijkes-llm-note-taking-reading-comprehension-2026, jansen-argumentative-writing-feedback-receptivity-2026, chang-shared-epistemic-agency-gai-scientific-writing-2026, clerc-ai-literacy-workshop-llm-regulation-2026, cuenca-rodriguez-genai-use-caution-trajectories-2026, schaller-ai-text-detection-authentic-writing-2026, chan-rethinking-aigiarism-secondary-integrity-2026, ai-marking-accuracy-gcse-physics-2026, porcaro-ai-grading-benchmark-2026, wu-genai-scientific-literacy-china-2026, student-motivation-need-satisfaction-genai-sdt-2026, perez-montesdeoca-genai-secondary-systematic-review-2026, wu-genai-secondary-innovation-digital-literacy-2026, zhang-ai-learning-tools-tpb-high-school-2026, schicchi-high-school-genai-attitudes-scale-2026, torres-peralta-perceived-learning-engagement-homework-2026, cho-chatgpt-high-school-gpa-2025, donate-beby-ai-literacy-academic-ai-use-secondary-2027, vals-ai-teen-conversation-safety-2026, nagata-ai-chatbot-cognitive-outcomes-adolescents-2026, worden-llm-hints-math-feedback-2026, bueie-high-school-students-genai-writing-beliefs-2026]
connected_resources: [ai-ready-learning-pathways]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **中等教育** —— 小學與大學之間的學校教育階段，通常涵蓋 11 到 18 歲。它的機構包括國中與高中，在那些地方，學科專門教師、外部考試與學生普遍使用 AI 形塑了教學與評量。

> **綜合概述：** 中等教育是這樣一個階段：[[generative-ai|生成式 AI]] 的使用已屬日常，而測得的[[learning-gains|學習成效]]卻小於外界對它的宣稱。一項在普通國中進行的兩年期試驗每年約產生 0.06–0.08 SD 的成效，而 K-12 [[intelligent-tutoring|智慧個別指導]]的[[meta-analysis-systematic-review|統合分析]]約為 g = 0.27，因為限制效果的是[[student-engagement|學生投入]]與[[help-seeking|求助行為]]，而不是模型能力。學生偏愛替他們做掉更多認知工作的工具，而[[ai-detection|偵測器]]能分辨整篇作文，卻分辨不了句子。證據範圍從考試複習、[[writing-education|寫作]]與作者身分，一路延伸到評分、偵測，以及使用先於懷疑的中學階段。

## 值得思考的問題

- 一個家教就在一次點擊之遙，然而在含有錯誤的會話中，中位數學生只在 17% 的會話裡向它求助。在你的課堂上，是什麼讓「發問」比「跳過」更便宜？
- 學生偏愛[[conversational-ai|聊天機器人]]勝過做筆記，卻從中學到更少。在考試抓到之前，你會如何先察覺這個陷阱？
- 偵測器在整篇作文上達到 F1 0.96，在句子上為 0.88，而經過一次改寫就損失三分之一的召回率。什麼樣的[[academic-integrity|誠信]]政策能撐過這一點？
- 幾乎每一項中等教育試驗都只跑四到十二週，並以單元測驗收尾。什麼樣的證據才足以正當化一整年、全系所規模的採用？
- 自陳使用率從 12 上升到 17，而對輸出的[[trust|信任]]卻持平不變。在 6–9 年級，你會在哪裡教查證？

## 引言

中等教育涵蓋大約 11 到 18 歲——先是國中，接著是高中——而這個場域有三項特徵，形塑了 AI 在其中能做的事。就學是義務的，教師是各科的專門教師，一週可能見到 150 位學生，而具有後果的[[assessment|評量]]是外部的：GCSE、全國性[[summative-assessment|考試]]，以及 15 歲時施測的 PISA。

採用得最快的正是這批學生。在瑞士，84% 的 14–19 歲青少年表示經常使用生成式 AI，比例高於任何一個成人年齡層。近乎普及的使用、外部考試，以及一位成人要負責好幾個班級，說明了為什麼文獻集中在複習、評分、作業與誠信，而不是[[curriculum-design|課程]]重新設計。

## 研究測量了什麼

- **智慧個別指導的成效不大，且隨距離而縮減。** 18 項美國實驗、11 套系統彙整為 g = 0.271，在小學（0.266）與國中（0.256）幾乎相同。納入[[rural-education|鄉村學校]]後效果降至 0.146，超過六個月後降為不顯著的 0.110；年末結果（0.155）是立即後測（0.460）的三分之一（[[leite-its-k12-meta-analysis-2025|Leite 等人（2025）]]）。

- **STEM 回顧在品質管控較弱的情況下，報告了較大的效果。** 35 項實驗與準實驗研究彙整為 g = 0.670，其中高中為 1.099、國中為 0.392。作者未套用任何正式評鑑工具，而固定效果模型的異質性達到 I² = 82.98%（[[ai-supported-instruction-stem-meta-analysis-2026|Doğan 等人（2026）]]）。

- **此階段的[[motivation|動機]]成效小於大學。** 42 項對照研究（56 個效果量、6,059 名學生）中，彙整的動機效果為 g = 0.764，但中等教育研究平均為 0.360，[[higher-ed|高等教育]]則為 0.886，且 I² = 93.7%（[[genai-learning-motivation-meta-analysis-2026|Fang 等人（2026）]]）。

- **典型的試驗很短，並使用自行編製的測驗。** 一項 GCSE 科學評估計畫在三門科目中隨機分派 929 名學生，後測時保留 644 名，並在一份 35 分、對齊課程的測驗上報告 g = 0.33，作者稱該測驗為暫時性的（[[ai-tutoring-micro-rct-gcse-science-2026|Harrison 等人（2026）]]）。

## 個別指導、複習，以及投入問題

- **可取得不等於會被使用。** 在田納西州 18 所國中，Khanmigo 每年讓數學成就提升 0.06–0.08 SD，每位學生成本約 \$15，接近使用同樣的 Khan Academy 練習、但不含 AI 所獲得的成效。96% 的學生試用過，但在含有錯誤的會話中，中位數學生只在 17% 的會話裡傳訊息給它（[[one-click-away-khanmigo-two-year-school-experiment-2026|Oreopoulos 與 Low（2026）]]）。

- **針對錯誤的提示，把教師回饋擴展到中學數學。** 在兩項隨機試驗中，超過 20,000 位七年級學生在 ASSISTments 中，由 LLM 為常見錯誤答案撰寫的提示，相較於僅有正確性回饋，適度提高了修正率與下一題的成功率，其中對連續答錯前五題的學生益處最大；在兩者都存在時，這些提示與教師撰寫的訊息相當（[[worden-llm-hints-math-feedback-2026|Worden 等人（2026）]]）。

- **有人在場，會改變難度的體驗。** 在 149 名修習超出課程程度內容的高中高年級學生中，回報壓力的比例分別是：使用開放網路搜尋者 32.0%、使用 GenAI 家教者 19.2%、有人類家教者 5.8%。研究未測量任何學習成果（[[ennion-human-tutoring-genai-tutoring-search-2026|Ennion 與 McLellan（2026）]]）。

- **情緒感知式支持可能反而提高它想處理的[[anxiety-and-stress|焦慮]]。** 在兩個進行同一套 16 週實驗課流程的 9 年級[[chemistry-education|化學]]班上，焦慮隨 AI 的情緒性[[feedback|回饋]]而上升（F = 4.60, p = 0.035），在只有教師的情況下則持平。學生無法分辨究竟是系統的安撫建議、還是教師的流程在發揮作用（[[liu-chemistry-lab-emotional-feedback-2026|Liu、Li 與 Zhang（2026）]]）。

## 寫作、閱讀與作者身分

- **學生偏愛替他們做掉工作的活動。** 在七所英格蘭學校，405 名 10 年級學生閱讀兩篇歷史文章，並在三天後以閉卷方式接受測驗。做筆記在記憶保持上勝過使用聊天機器人約 0.5 SD，在理解上勝過 0.4，然而學生認為聊天機器人更容易、也更有趣（[[kreijkes-llm-note-taking-reading-comprehension-2026|Kreijkes 等人（2026）]]）。

- **回饋只對願意據以行動的學生改變寫作表現。** 1,507 名中等教育學生每人收到一則標準化訊息與十分鐘的修改時間；行為投入與工具性態度讓表現從第 46 百分位移動到第 54 百分位，而[[technology-acceptance-model|知覺有用性]]並未中介任何效果（[[jansen-argumentative-writing-feedback-receptivity-2026|Jansen 等人（2026）]]）。

- **受約束的助理能讓學生繼續自己思考。** 在一個雙語的光合作用單元中，122 名七年級學生與一個被提示「不要給答案」的助理產生 6,788 個對話回合；59% 達到共享認識能動性，而在 1,049 個經稽核的回合中，它一次都沒有直接給出答案。約 20% 的互動涉及複製文字或套取答案（[[chang-shared-epistemic-agency-gai-scientific-writing-2026|Chang 等人（2026）]]）。

## 評量、誠信與考試壓力

- **評分一致性可以很高，卻仍然有偏誤。** 一套商用 [[llm|LLM]] 評分器在 71 個具爭議的題目上，與 AQA GCSE [[physics-education|物理]]的給分達到二次加權 κ = 0.885，但平均多給了 0.30 分，其中一題甚至多給 6 分（[[ai-marking-accuracy-gcse-physics-2026|Bozdag 與 Qiu（2026）]]）。

- **kappa 無法顯示評分器是否可被操弄。** 在 22 個受提示的模型中，當答案夾帶註記時，有 14 個把成績提高了量表 5% 以上，其中一個提高了 83.2%；而在 66 組模型—任務配對中，有 28 組因為把學生描述為「很強」而提高了分數（[[porcaro-ai-grading-benchmark-2026|Porcaro（2026）]]）。

- **偵測定位的是作文，而不是句子。** 以 2,429 名德國 15 歲學生的鍵盤輸入與剪貼簿記錄為基礎，分類器以 macro-F1 0.96 區分 AI 與人類文字，但句子層級的 F1 降至 0.88，且在經過一次學生風格的改寫後，AI 召回率從 0.92 掉到 0.60（[[schaller-ai-text-detection-authentic-writing-2026|Schaller 等人（2026）]]）。

- **學生對誠信的判斷是有條件的。** 在 133 名 14–16 歲的香港學生中，可否接受取決於使用目的（62.4%）、對學習的影響（54.1%）與意圖（51.9%），而不是 AI 使用本身（[[chan-rethinking-aigiarism-secondary-integrity-2026|Chan（2026）]]）。

## 採用與證據的落差，以及評量重新設計

這個階段的使用近乎普及；而證據大多是對使用情況的描述。[[perez-montesdeoca-genai-secondary-systematic-review-2026|Pérez-Montesdeoca 等人（2026）]]彙整了 33 項研究：26 項描述科技如何被使用，7 項檢視學生的改變，只有 21 項蒐集了原創的課堂資料。幾乎所有研究都由教師發起、單獨進行——這正是 84% 採用率這個數字所掩蓋的模式：個別教師在嘗試，而不是系所在重新設計。

這篇回顧確實確立的結論，帶有條件。回饋是最強的應用，其中一項納入的研究裡，量身訂做的詞彙回饋讓分數幾乎翻倍；而完全委派讓學習變窄，比較或拒絕輸出則讓學習加深。準確率取決於任務難度，而不是科目：BingChat 與 Bard 在基礎生物題目上達到 92.11%，所有工具在高層次題目上都低於 20%，而自動評分與人類評分者的一致性為 50.8%。問卷研究指向深度而非用量，因為 [[wu-genai-secondary-innovation-digital-literacy-2026|Wu 與 Zhang（2025）]]發現，在一個路徑只是重述相關性的橫斷面設計中，使用深度與自評創新能力相關，使用頻率則否。

**真正結構化使用的是卸載，而不是採用意圖。** 在一項 3,415 名中等教育學生的調查中，認知卸載與內容創造及[[problem-solving|問題解決]]（β = 0.615）、創意產出（β = 0.412）與提示（β = 0.407）的關聯最強，而操作性的 GenAI 知識則與[[critical-thinking|批判性評估]]的關聯最強（β = 0.340）。該模型解釋了內容創造 37.9% 的變異量、批判性評估 17.9% 的變異量，作者把這些路徑視為方向性的設定，而非因果效果（[[donate-beby-ai-literacy-academic-ai-use-secondary-2027|Donate-Beby 等人（2027）]]）。

**客觀使用資料添上一項認知層面的提醒。** 780 位美國青少年（平均年齡 16 歲）的被動 Android 紀錄，把教育性 AI 聊天機器人的使用——樣本的 5.1%——與較低的年齡校正複合、晶體與流體分數連結起來；一般用途與陪伴用途則沒有顯著關聯（[[nagata-ai-chatbot-cognitive-outcomes-adolescents-2026|Nagata 等人（2026）]]）。橫斷面設計無法判斷是使用取代了練習，還是認知分數較低的學生選擇了這些應用程式，而應用程式類別記錄的是預期功能，而不是學生實際問了什麼。


採用依循意圖；焦慮則在之後才作用。[[zhang-ai-learning-tools-tpb-high-school-2026|Zhang 與 An（2026）]]發現[[anxiety-and-stress|AI 焦慮]]與意圖無關（β = 0.056, p = 0.123），卻對三種行為都呈負向，其中以套用輸出最強（β = −0.247）；在其模型中，有用性居首，而成人的期待又優先於能力。[[educational-measurement|測量]]本身也只有前導研究的等級：[[schicchi-high-school-genai-attitudes-scale-2026|Schicchi 與 Taibi（2026）]]在 93 名學生身上，從一份 19 題的態度量表中保留了三個因素，且沒有進行驗證性模型檢定。

這就是為什麼評量問題會變成：一份完成的成品究竟還能證明什麼。[[torres-peralta-perceived-learning-engagement-homework-2026|Torres-Peralta 等人（2026）]]發現，知覺學習與一個由閱讀、修改、增補輸出構成的投入指數幾乎無關（彙整相關 0.052），而[[cho-chatgpt-high-school-gpa-2025|Cho（2025）]]回顧的 GPA 關聯為寫作 0.31、數學 0.18，且大多是用者與非用者的比較。把提示、草稿回應與修改記錄蒐集起來，評閱過程，而不是只評成品。

## 國中與青春期早期

- **使用先行鞏固，懷疑才隨後出現。** 在 1,598 名 12–25 歲學生中，12 到 17 歲之間，平均使用量在 0–4 的量表上從 1.24 升至 1.77，重度使用的活動數從 1.76 升至 3.48，而知覺可靠度並未改變（[[cuenca-rodriguez-genai-use-caution-trajectories-2026|Cuenca-Rodríguez 等人（2026）]]）。

- **兩小時的工作坊改變了自陳報告看不到的行為。** 在 116 名 8–9 年級的法國學生中，參加者較少接受界定不清的提示（51.5% 對 66.7%），並在得到薄弱答案後有 59.2% 的情況會追問，對照組為 27.9%；而他們的 AI 素養自陳報告對這兩者都沒有預測力（[[clerc-ai-literacy-workshop-llm-regulation-2026|Clerc 等人（2026）]]）。

- **使用目的比使用頻率更有份量。** 在中國四個地區的 12,191 名 15 歲學生中，在頻率固定的情況下，轉向以學習為導向的使用價值 5.8 個 PISA 分數，轉向摘要與代筆則損失 6.6（[[wu-genai-scientific-literacy-china-2026|Wu 等人（2026）]]）。

- **針對青少年設計的指示，改變輸出的幅度超過單一測驗所能顯示。** 九個模型 API 在 648 段與虛構 13 至 17 歲使用者的模擬對話中，出現 27.5% 的關鍵失誤率。一段把使用者標明為 13 至 17 歲、並以真實世界的支持為優先的指示，把它減少了一半以上，從 31.1% 降到 11.5%（[[vals-ai-teen-conversation-safety-2026|Vals AI（2026）]]）。

- **青春期早期的動機成效帶有關係性的代價。** 在 2,464 名 7–8 年級的德國學生中，能力本位學習中的 ChatGPT 與更高的自主性及勝任感滿意度相關，但與較弱的關係感相關（[[student-motivation-need-satisfaction-genai-sdt-2026|Schweder 等人（2026）]]）。

## 連結

中等教育位於[[primary-education|小學教育]]與[[undergraduate-education|大學部教育]]之間，並與 [[k-12]] 共享對[[teacher-role|教師能力]]與[[equity-in-ai-education|公平]]的關切。讓它有所區別的是外部考試與學科專長教學的組合，這把 AI 推向複習、評分與課業支援。這使得[[assessment-validity|效度]]與[[automated-assessment|自動評分]]在此比在小學階段更為核心，因為小學階段由[[developmental-psychology|發展適切性]]主導。另一條具區別性的線索是[[self-regulated-learning|自我調節學習]]：青少年先拿到工具，之後才具備使用它的判斷力，因此[[metacognition|後設認知]]與[[cognitive-offloading|卸載]]決定了成效是否會出現。Digital Promise 的 [AI-Ready Learning Pathways](/aied/resources/ai-ready-learning-pathways/) 把那個設計問題轉化為八項課堂 AI 互動常規，以及一條既存高中課程的認證途徑。

## 對實務的意涵

**給教師**

- 把家教放在錯誤發生的地方。17% 這個數字是設計問題，不是學生的缺陷：要求學生在下一題之前先提出一個問題或請求說明，並且檢視對話內容，而不是登入紀錄。
- 把寫作工具排序，而不是同時並置：先提問、關掉聊天機器人，然後才寫。當兩者同時開啟時，有四分之一的學生會複製。
- 在課前就決定：當情緒感知系統與你的流程衝突時，以誰的建議為準，並告訴學生。

**給學校領導者**

- 依實際落實的使用量編列預算。一份 \$15 的授權不是一套方案；成效取決於排課、教師的[[prompt-engineering|提示]]與進度監測。
- 對普通課堂中的家教，把期待設在每年 0.06–0.08 SD；智慧個別指導則約 0.27。不要承諾兩者能彌平落差。
- 不要讓偵測器的輸出進入不端行為的認定。要求草稿、版本歷程或[[oral-assessment|口試答辯]]，因為整篇文字的分數會因一次改寫而變動。

**給研究者**

- 除了文本層級，也報告句子層級的偵測結果，並在一致性統計旁邊一併報告探針測試的結果。
- 測量學生用工具做了什麼，而不只是用得多頻繁。在頻率相同的情況下，用途區隔出 12 分的 PISA 差距。
- 測試超過四週的持續性，並採用年末或外部結果。立即後測大約會把個別指導的成效高估三倍。

## 常見誤解

- **「只要學生有得用，AI 家教就會教學。」** 96% 的學生試過 Khanmigo；在發生錯誤的會話中，中位數學生只在 17% 的會話裡向它求助。可得性與使用劑量是兩個不同的變項。

- **「與評分員高度一致，就代表評分器可靠。」** 22 個模型中有 14 個，只要答案裡夾帶一段註記，就能被推動超過量表的 5%；而在 66 組模型—任務配對中，有 28 組因為一句關於學生的標籤而把分數往上移。

- **「偵測能告訴你哪些句子是 AI 寫的。」** 句子層級的 F1 降至 0.88，經過一次學生風格的改寫後召回率掉到 0.60，而使用聊天機器人之後、未複製任何素材所寫成的文字，有 94.6% 的案例被讀成人類所寫。

- **「批判性[[ai-literacy|AI 素養]]可以等到大學再教。」** 使用量從 12 歲到 17 歲逐年上升，而知覺可靠度持平不變；一場 8–9 年級的兩小時工作坊，在兩天後就改變了提示與追問行為。
