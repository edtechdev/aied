---
connected_resources: [process-feedback]
title: AI 偵測
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/ai-detection"
source_updated: "2026-12-19T10:51:21-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
contributors: [editor]
type: concept
foundations: [ai-literacy, cognitive-offloading]
technology: [generative-ai, llm]
assessment: [ai-detection, assessment, assessment-validity, process-oriented-assessment, academic-integrity]
ethics: [equity-in-ai-education]
audience: [learners]
level: [higher ed]
confidence: high
connected_faqs: [addressing-common-misconceptions-ai-education, should-we-use-ai-detectors, reduce-ai-cheating, ai-guidance-children-under-13, evidence-against-ai-detectors-education]
institutions: [educational-policy-ai]
connected_concepts: [academic-integrity, llm, generative-ai, assessment, assessment-validity, authentic-assessment, ai-literacy, cognitive-offloading, equity-in-ai-education, bias-mitigation, higher-ed, ai-education, legal-issues-and-risks]
connected_articles: [roe-ai-humanizers-legitimacy-assessment-2026, hashem-cheating-habitus-ai-governance-discourse-2026, lieske-ai-proposals-counter-ai-cheating-2026, sessional-academics-contract-cheating-digital-misconduct-2026, tench-ai-policy-isnt-a-playbook-2026, evaluation-age-ai-output-evidence-2026, best-response-student-ai-dialog-2026, detecting-llm-generated-text-latent-prompt, ivory-psychology-assessment-integrity-2026, llm-detecting-llm-generated-content-education, beyond-detection-authentic-assessment-ai-2025, responsible-assessment-ai-era-stanford-2026, coauthorship-integrity-reconceptualizing-assessment-validity-for-the-age-of-gene, student-rationalization-ai-writing, socially-fluent-ai-identity-detection, ssaho-ai-academic-integrity-review-2025, bassett-ai-detectors-education-2026, teichmann-detecting-undetectable-misconduct-2026, mohamed-temimi-assessment-imperfect-information-disclosure-2026, hadra-ai-detector-accuracy-efl-2026, van-vlasselaer-ai-detector-reliability-2026, munoz-misconduct-allegation-evidence-2026, wright-transcription-not-generation-2026, sharma-judgment-visible-genai-assessment-2026, weidlich-inference-at-risk-assessment-validity-2026, ai-written-admissions-essays-penalized-2026, detecting-gpt-assisted-writing-stylometric-2026, angelier-ai-detection-pitfalls-inclusive-assessment-2026, argus-academic-integrity-genai-2026, student-llm-code-detection-cs1-2026, kazakh-ai-text-detectors-2026, making-ai-work-for-students-ofs-2026, qureshi-better-writing-greater-suspicion-ai-authorship-2026, budhiraja-automated-quizzing-outsourced-writing-2026, atamhenwan-combinations-human-written-words-llm-2026, boer-linguistic-differences-self-written-generative-2026, investigation-pangram-ai-detector]
connected_podcasts: [the-async-vacuum]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-09"
    agent: hermes-agent

---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **AI 偵測** —— 用來辨識學術提交作業中 AI 生成內容的[[ai-technologies|技術]]與方法，以及更廣的問題：當學生使用大型語言模型（LLM）產出並非出於自己的作品時，機構該如何回應這項風險。它涵蓋以分類器為基礎的做法、潛在提示與似然度技術、浮水印與風格分析，且日益涉及關於偵測極限的爭論，以及與其監控不如重新設計評量的主張。

## 值得思考的問題

- 如果 AI 偵測器把學生的文章標記為 AI 生成，你對這個標記正確有多大信心——而在據此行動之前，你會想看到什麼證據？
- 有一種論點認為，AI 偵測不僅不可靠，在概念上也不成立：二元的「人類 vs. AI」忽略了學生的作品通常是與 AI 一起、而非由 AI 創造出來的。如果作品是混合的，「偵測 AI」到底是什麼意思？
- 偵測工具可能對非母語寫作者有偏誤，產生偽陽性，不公平地懲罰學生。你會如何權衡[[legal-issues-and-risks|誤指]]的風險，與抓到真正誤用的價值？
- 偵測可能削弱而非守護誠信，培養出一種侵蝕信任的猜疑氛圍。被監看如何改變你或學生在評量中的行為？
- 研究指出，偵測應是有限、情境化的工具，而不是第一時間就採用的策略，且評量設計應承認 AI 的角色。除了偵測，還有什麼替代做法更能驗證學生實際學到了什麼？
- AI 偵測器無法在真實的提交作業中被獨立驗證——被標記的文本是否真的由 AI 生成，並沒有基準真相。在誠信調查中，依據一個無法驗證的機率行事，你有多自在？

## 引言

AI 偵測位於[[academic-integrity|學術誠信]]、[[generative-ai|生成式 AI]]、[[llm|大型語言模型]]與[[assessment|評量]]的交會處。它興起於機構面對學生使用 LLM 起草文章、程式碼與簡答題之際。這個領域有兩條交纏的線：**技術偵測**（AI 生成內容能被多可靠地辨識？）與**機構回應**（考量其極限與公平性顧慮，偵測應該帶來什麼？）。

## 偵測取徑

研究勾勒出主要的技術家族：

- **零樣本似然度／潛在提示法：** [[detecting-llm-generated-text-latent-prompt|EchoPrompt]] 是一種免訓練的零樣本偵測器，利用機器生成文本固有的潛在提示依賴性。它還原一個通用的助理回應前綴，並測量指令微調模型與基礎模型之間的似然度增益差異，因此在無需訓練的情況下達到最先進的偵測表現，且在領域轉移與改寫攻擊下仍具穩健性。這與忽略生成機制的純機率統計偵測器形成對比。
- **LLM 自我偵測：** [[llm-detecting-llm-generated-content-education|Leinonen & Denny (2026)]] 檢驗 LLM 能否在程式設計、[[reflection|反思寫作]]與簡答題任務中可靠地偵測自己生成的內容。偵測結果證明**高度依賴任務**：在程式設計與較長的反思回答上可靠，在簡答題上則很差，LLM 常把自己寫的輸出評得比真實的學生作品*更*像人類。提示詞的細微變化會大幅降低準確率。
- **分類器與浮水印取徑：** 統計分類器與浮水印被廣泛部署於商用工具，不過隨著 LLM 輸出日益精細，其可靠性仍有爭議。
- **構想來源而非文字來源：** [[idealens-detecting-ai-ideas-2026|IdeaLens]] 餵給分類器的不是文字，而是一份論述角色與改寫內容的大綱，讓它預測一份文件承載的是誰的構想。當 AI 撰寫文本背後的人類規劃越詳細，它的 AI 標記率從 94.9% 降到 6.8%，而 Pangram 4 維持在約 92%，且它把 94.7% 經 AI 潤飾的人類文件標為人類。作者聲明其預測是統計估計，不得單獨作為 AI 使用的確鑿證據。

**作者身分可以被提問，而不只是比對。** Auth+ 從提交的文本與儲存的語料庫生成六個關於風格、內容與記憶的問題，然後評分學生正確回答了多少題，每題允許 30 至 60 秒。在兩項各有 36 位[[undergraduate-education|大學生]]的實驗室實驗中，它以敏感度 0.71 與特異度 0.79 區分自己的寫作與外包文本，第二項則為 0.81 與 0.73（[[budhiraja-automated-quizzing-outsourced-writing-2026|Budhiraja 等，2026]]）。花五分鐘研讀另一位學生的文本，使 36 人中的 20 人越過及格門檻，因此記得一份文件並不等於寫過它。

## 偵測的極限與風險

研究一致告誡不要單獨依賴偵測：

- **效度與公平性失靈：** 偵測工具可能對非母語寫作者有偏誤，產生偽陽性而不公平地懲罰學生，這項顧慮連結到[[bias-mitigation|偏誤緩解]]與[[equity-in-ai-education|公平]]。
- **顯著的錯誤率與信任侵蝕：** 不可靠的偵測會侵蝕學生的[[trust|信任]]與評量程序的誠信。
- **任務依賴性：** 如同自我偵測研究所示，準確率隨任務類型劇烈變動，因此沒有單一偵測器能在所有評量中可靠。
- **粒度改變判定。** 在附有來源標記的 PISA 2025 文章中，一款嵌入向量偵測器在學生風格改寫下，全文 AI 召回率維持在 0.94 以上，而句層級召回率最低降到 0.59（[[schaller-ai-text-detection-authentic-writing-2026|Schaller et al. (2026)]]）。
- **即使是經過驗證的偵測器，也建立在一個歷史基線上：** 一項為期六年的 CS2 研究以其 LLM 之前的基線驗證偵測器：在 LLM 公開之前 H 分數接近零，到 2026 年升至平均 11.9（[[argus-academic-integrity-genai-2026|Racovan et al. (2026)]]）。
- **誠信上的進退兩難，已被量化。** [[karr-ai-detection-humanization-2026|一項針對 642 篇已發表摘要的對照研究（Karr et al. 2026）]]顯示，[[educational-policy-ai|政策]]失靈不只是概念上的，而是可測量的：符合指引的輕度 AI 編輯被標記率為 38–80%，未經修改的近期原文為 9–15%（非 STEM 遠高於 STEM），而經人性化服務處理的 AI 文本在超過 96% 的情況下躲過偵測。因為偵測器依據的是表層風格（長詞與學術詞密度），而非作者意圖，誠實的 AI 協助招來懲罰，而刻意的人性化規避則逃脫——作者主張偵測器分數絕不應作為單獨的不端證據。
- **偵測與規避是同一商業市場的兩面。** [[roe-ai-humanizers-legitimacy-assessment-2026|Roe et al. (2026)]] 編目了 55 個 AI 人性化網站——即改寫 AI 文本以躲過偵測的服務——並發現他們分析的三個全都位在 Google 第一頁，以免費增值層級搭配聯盟計畫販售。他們的政治經濟論證對偵測器政策很重要：偵測廠商販售的是作者身分的分類，而人性化服務販售的是改變那項分類的承諾，因此偵測優先的體制不僅在規避面前失效，還製造了付費規避的需求。這些網站展演而非假定自身的正當性——文字框下方未經說明的大學與企業標誌、無法驗證的使用者宣稱（三個網站上約 300 萬、10,000 名學生、150 萬）、99.8%–100% 的成功率宣稱，以及「1.6 兆參數」的玄虛化——而沒有任何一個列出註冊營業地址。對偵測決策的後果是：封鎖一項工具並不會移除它背後的需求結構。
- **執法可能依學術資本而非依行為篩選學生（屬於主張，尚未測量）。** [[hashem-cheating-habitus-ai-governance-discourse-2026|Hashem (2026)]] 援引四份 UNESCO 與 OECD 出版品，主張更扎實的學科知識與[[prompt-engineering|提示]]素養，讓學生能把 AI 輸出修訂成可被接受的學術語域。若果真如此，AI 協助的可見度追蹤的是[[equity-in-ai-education|學術資本]]，而不是所獲協助的量，以偵測為主的執法便成為那項資本的篩選器。該論文是無數據的論述分析，未提供標記或處分結果的資料，並把這項主張陳述為需要就 AI 使用模式、偵測結果與不端裁決進行比較證據的假設。
- **一次校對就移動判定，這把風格與作者身分分開。** 在 135,389 組編輯前後的手稿配對中，作者、主題與內容維持固定，同樣的編輯卻讓 13 款偵測器對人類文本給出相反方向的結果——MAGE 的偽陽性降低 10.7 個百分點、RADAR 降低 4.7，而 Fast-DetectGPT 上升 4.6（[[park-style-confound-ai-detection-non-native-writing-2026|Park, Jeong and Kim (2026)]]）。基線比率從 0.0% 到 100.0%，並隨編輯強度而變。
- 偵測也被讀成關於錯誤對象的證據。在來自 33 位教職員與 121 位學生的開放式文字中，受訪者把工具描述為審查構想：一名學生以構想是原創的來解釋 0% 的分數，同時承認 ChatGPT 修正了文法，其他人則相信生成式 AI 在他們的機構被禁止，與其公布的政策相反。教職員的評分把偵測器放在 5.382，學生為 4.885（七分量表），且未檢定差異；兩個角色的自由文字回應中，沒有一則支持偵測器。把標記讀成對構想的判定、而非對文本特徵的判定，是任何閾值都修不好的錯誤（[[roe-genai-future-feedback-student-staff-perspectives-2024|Roe et al., 2024]]）。

最新的實證評估讓那些錯誤率變得具體，而不只是籠統。[[hadra-ai-detector-accuracy-efl-2026|Hadra, Cambridge, and Mesbah (2026)]] 以一份平衡的 192 篇文本語料，對 Turnitin 與 Originality 進行測試，語料包含真實的 EFL 課程作業、[[technical-and-professional-writing|專業寫作]]、AI 輸出與 50/50 混合文本。宏觀準確率僅達 0.69 與 0.61，兩者的宏觀 F1 都低於 0.55，且兩者在混合文本上實質無用（Originality 的敏感度為 0.02），準確率隨文本變長而顯著下降，在科學寫作上再次下降，另外還有一個邊緣顯著的傾向，會誤判合法的 EFL 學生作業。[[van-vlasselaer-ai-detector-reliability-2026|Van Vlasselaer, Van Droogenbroeck and Spruyt (2026)]] 以一份受基準真相控制、160 篇碩士論文的語料測試四款商用工具：其中三款（Turnitin、GPTZero、Copyleaks）在完全由 AI 生成的論文上幾乎完全失敗，只有 Pangram 表現令人信服。當套用到 1,163 篇真實提交的論文時，它標記了其中 45.5%，作者堅持這個數字不是盛行率，因為實際提交作業沒有基準真相。兩項研究得到相同的程序結論：偵測器分數可以促使人進一步審查，但它不是一項認定。校準問題也從另一個方向切入：由於 GPTZero 的高信心標籤在 2020–2022 年間的申請人層級偽陽性率為 0.7%、0.5% 與 1.4%，[[ai-written-admissions-essays-penalized-2026|Isley, Gaebler, and Goel (2026)]] 把它的標記讀成一個美國公共政策碩士班六個招生週期的保守盛行率序列——在明文禁止之下，提交至少一篇被標記文章的申請人比例從 2023 年的 21.8% 升至 2024 年的 45.1%，再到 2025 年的 56.1%，國際申請人達到 69.3%，本國申請人為 38.6%。人類讀者是更弱的工具：五名招生人員區分 50 篇人類與 50 篇 AI 文章，達到 AUC 0.70（95% CI [0.65, 0.75]），高於隨機但遠低於商用偵測器。

在一份人類段落可證明早於 ChatGPT 的哈薩克語語料上，五款以英語訓練的偵測器標記了最高 81.4% 的人類段落與 79.6% 的已發表學生文章，而一旦重新校準到 1% 偽陽性率，它們最多只抓到 1.3% 的機器文本（[[kazakh-ai-text-detectors-2026|Ozaman (2026)]]）。

即使是表現良好、可解釋的偵測器，也把錯誤留在文件層級。[[detecting-gpt-assisted-writing-stylometric-2026|Kumar, Siddiqui, and Fuchsberger (2026)]] 以九項可解釋的文體計量特徵訓練視窗層級分類器——型例比（type-token ratio）、僅出現一次詞比率（hapax ratio）、詞熵、非停用詞比率、詞性比率與句長變異——共 90 位參與者先獨立依相同提示寫作，再改寫 GPT 輸出。每位參與者的所有視窗都留在同一折，測試集為 18 位未見過的寫作者。隨機森林在 36 份留出文件上達到 ROC-AUC 0.870 與 F1 0.842，卻把 18 份獨立撰寫文件中的 4 份標為 GPT 協助，偽陽性率 22.2%（95% CI 9.0–45.2%）；[[explainable-ai|SHAP]] 歸因把最大權重放在僅出現一次詞比率。作者把模型定位為決策支援，應促使人進行脈絡化審查，而不是自動的不端篩檢，而它達到的準確率並未降低其錯誤的代價——每一個偽陽性都是一份被指控 GPT 協助的獨立撰寫文件，這是效度問題，不是調參問題。

定義與程序層面的問題，與統計層面的問題並存。[[wright-transcription-not-generation-2026|Wright (2026)]] 主張，對「AI 使用」的一刀切禁令是圍繞平台身分而非功能起草的，因此它們把非生成式的格式轉換——語音轉文字、OCR、純文字轉 LATEX——連同原本想禁止的生成式撰稿一起納入。由於偵測器把低困惑度的寫作讀成機器作者身分，隨之而來的偽陽性最重地落在身心障礙與[[equity-in-ai-education|公平]]處境不利的學生身上。[[sharma-judgment-visible-genai-assessment-2026|Sharma (2026)]] 從設計端得到相同結論的版本，把偵測最多定位為誠信基礎設施的補充層，因為它問的是生成式 AI 是否被使用，而不是決策如何作成。

偵測研究也承載一個比準確率問題更長久的效度論證。[[weidlich-inference-at-risk-assessment-validity-2026|Weidlich (2026)]] 把偵測器輸出視為一種條件性、機率性的訊號，可以促使人進一步查詢，但本身無法確立不端或能力，這使以偵測為中心的[[governance|治理]]不足以支撐[[assessment-validity|評量效度]]。分類表現在工具、任務類型、學科、模型版本與人機編輯實務之間系統性變動，公式化的 STEM 寫作尤其容易受到演算法偏誤影響。試圖透過偵測恢復評量安全，於是冒著引入與構念無關的變異的風險，威脅公平性與分數的解釋。

## 為何不該使用（或試圖使用）AI 偵測器

[[bassett-ai-detectors-education-2026|Bassett et al. (2026)]] 主張生成式 AI 偵測**根本不該用於教育**，其理由超出「要小心」，直指「這在概念上不成立」。他們的論證整合了不依賴 AI 偵測器的理由：

1. **無法驗證的機率估計。** AI 偵測器輸出的是文本由 AI 生成的機率，依據的是語言標記（困惑度、突發性）。與其他機率工具（垃圾郵件過濾器、醫療診斷）不同，其結果**無法被獨立驗證**：在真實條件下，被標記的文本是否真的由 AI 生成並沒有基準真相，因此驗證退化成循環論證。訊號偵測指標（偽陽性／偽陰性率）只在受控測試中適用，不適用於真實提交作業。
2. **可疑的訓練與測試資料。** 偵測器以生成式 AI 出現之前的人類寫作訓練與驗證（例如 Turnitin 以 2019 年前的 700,000 篇論文測試）。這類文本能代表當代學生寫作的假定——當今學生的寫作已受 AI 形塑——並未經驗證，且表現隨模型、提示與平台而變。
3. **「語言標記互斥」是有缺陷的假定。** 沒有原則性的理由說明人類不能寫出被歸給 AI 的語言特徵（或 AI 不能寫出人類的），因此標記基礎本身就不穩固。
4. **假二分法。** 把文本分類為人類或 AI 生成，忽略了學生的作品經常是*與* AI 一起、而非*由* AI 創造的——那是一條混合的連續體。這個二元不只是不足，而是無意義，使偵測從一開始就在概念上有缺陷。
5. **程序不公與證據不足。** 學術誠信調查必須達到蓋然性權衡的標準；AI 偵測器分數——單獨或結合語言標記、風格比較、LLM 判斷或學生沉默——都達不到。接受調查的學生也保有沉默權，而以偵測驅動的程序會侵蝕這項權利。
6. **安全與隱私風險。** 偵測器把學生作品存放在伺服器上（有時在海外，[[privacy|隱私]]保護較弱），造成外洩、誤用與商業剝削的風險。
7. **偵測削弱而非守護誠信。** 依賴偵測器與監控培養出猜疑氛圍，侵蝕學生的[[trust|信任]]與評量本身的誠信。

Bassett 等人總結認為，AI 偵測是對一個無法靠監控與懲罰解決之問題的不可行解法：焦點必須轉向承認 AI 在學習中的角色、以及承認無監督評量無法被保全之現實的[[assessment|評量設計]]。這以直接、基於證據的論證整合了[[beyond-detection-authentic-assessment-ai-2025|超越偵測]]的立場，主張讓偵測工具退場。

在涵蓋 16 種類型的 40 項心理學評量中，有 36 項（90%）所產生的 ChatGPT 輸出被判定足以及格，而四項失敗的是需要臨場、視覺成品或學生自身資料集的任務——這證明決定 AI 作品是否算作[[learning-gains|成就]]的是及格界線，而不是偵測（[[ivory-psychology-assessment-integrity-2026|Ivory et al. (2026)]]）。

**實務落後於證據。** [[making-ai-work-for-students-ofs-2026|OfS and Advance HE (2026)]] 研究 127 所機構，發現偵測器的使用在研究共識已反對它多年之後仍持續。教職員描述分數以支持性證據的身分進入不端案件，有些機構已完全停止使用偵測器，而 Turnitin 告訴研究者，其工具輸出在確立作者身分時應只是其中一項資料點。學生描述了接收端：一旦被標記，就沒有證明作者身分的途徑，只能採取移除破折號或刻意加入錯誤以降低分數之類的策略。

### 偵測器偏誤與軍備競賽的機制

偵測不只是不精確；它的錯誤是有模式的。[[teichmann-detecting-undetectable-misconduct-2026|Teichmann (2026)]] 彙整了反對把偵測器分數當證據的累積論證：在最早最全面的[[benchmark|基準]]中，沒有一款工具達到 80% 準確率；簡單改寫或「人性化」大約就把那樣的表現再砍一半；在現實的基本率下，偽陽性多於真陽性；而非母語英語使用者被系統性誤判，因為偵測器視為 AI 訊號的特徵，同樣是勝任的第二語言寫作的特徵。人類判斷填補不了這個缺口——專家與新手評分者都無法區分 AI 與學生文體，而且錯了還很有信心。錯誤的不對稱意味著粗心但誠實的人被抓到，而刻意不誠實的人逃脫，因為偵測器同時是不透明的（沒有閾值、沒有訓練資料、沒有獨立複製），因此無法在聽證中回應或交互詰問。

另外兩點讓實際利害更為鮮明。第一，隨著模型被最佳化得更接近人類文體，底層的統計訊號會縮小，因此軍備競賽是機構贏不了的。第二，實證上的極限案例更為刺眼：在一項隱蔽的田野研究中，94% 完全由 AI 生成的提交作業在五個心理學模組的線上[[summative-assessment|考試]]系統中未被察覺地通過，而 AI 作品平均得分高於真實學生。[[mohamed-temimi-assessment-imperfect-information-disclosure-2026|Mohamed and Temimi (2026)]] 補上一個反直覺的推論，決定監控究竟何時划算：因為敏感度會連同真陽性一起提高偽陽性，理性的嚇阻來自區辨力——標記隱藏使用與標記正當作品之間的差距。當額外的敏感度創造的新偽陽性多於新真陽性時，更多監控會讓隱匿相對更具吸引力，懲罰誠實學生的速度比辨識隱藏使用者還快。設計上的後果是：偵測器、規則與揭露程序不應分開建構。

測試時適應是那項主張漏掉的例外。面對逐一規避各偵測器而最佳化的人性化提示，監督式偵測崩潰了——Pangram 只抓到 27.0% 的對抗性 AI 文本——而一種在推論時無標籤批次上適應的正例—未標記方法維持 93.3%（[[ren-test-time-adaptation-ai-text-detection-2026|Ren, Raghavan and Garg (2026)]]）。他們的人類漂移實驗產生了促使這份謹慎的偽陽性：一個固定偵測器對人類文本的召回率在模擬的十年間從 85.9% 降到 73.4%。

- **五款工具、一份手稿、彼此不相容的答案——以及已經停止使用它們的機構。** [[angelier-ai-detection-pitfalls-inclusive-assessment-2026|Angelier (2026)]] 在同一天把一份由人類撰寫的手稿提交給五款商用偵測器，得到的分類從「0% 人類」（Winston AI）到「Human Generated」（GPTZero 的分類標籤，印在其 42% AI 數字旁）。Copyleaks 為 80.4% AI，Originality.ai 為「81% Likely AI」，第五款工具為 34% AI／66% 人類——在完全相同的文本上，三項輸出偏向 AI、兩項偏向人類，而把專有系統的多數票當成來源證據，沒有任何經過驗證的依據。同一篇論文記錄了機構的退場：Vanderbilt 於 2023 年 8 月停用 Turnitin 的 AI 偵測器，算的是約 75,000 篇論文乘上 1% 偽陽性率的算術；Curtin University 於 2025 年宣布類似的停用；University of Waterloo 在內部稽核後於 2025 年 9 月終止 Turnitin 的 AI 偵測功能，該稽核中人類撰寫的作品被分類為 100% AI 生成；University of Cape Town 自 2025 年 10 月起停用 AI 分數；University of the Free State 於 2026 年 7 月跟進；University of the Witwatersrand 表示從未採用這類工具；而紐約一家法院撤銷了一項以偵測器分數為依據的不端認定。兩項程序發現補完了這個論證：一次嚴重損毀的 PDF 擷取仍回傳與乾淨文字結果相差五個百分點的分類，而一份封存的偵測器輸出只能證明某個介面報告了什麼，無法重建產生它的專有模型狀態。

- **工具對排名有共識，對數字沒有。** 三款商用偵測器能區分五種分級的 AI 使用條件（全部 p < 0.001），卻在絕對分數上只有微弱一致，ICC 0.57 到 0.95（[[cheng-ai-detection-tools-humans-2025|Cheng et al. (2025)]]），而一項涵蓋 90 項研究的系統性回顧結論指出，已發表的偽陽性率因工具與情境而差異極大，直接比較不可能（[[maghami-ai-detection-false-positives-2026|Maghami, Ho and Camilleri (2026)]]）。
- **偵測器輸出是檔案中最弱的證據，而證據品質並不決定案件。** 在編碼 1,162 件生成式 AI 不端指控後，偵測器輸出得到最低的證明力評分，到 2025 年降到項目中的 0.5%。證據品質與結果沒有關係，因為流程並未設定證據門檻（[[munoz-misconduct-allegation-evidence-2026|Munoz et al., 2026]]）。
- **學生改變自己的作品以求在偵測下生存，不只是改變答案。** 該報告記錄學生為避免被誤指而讓自己的答案變得遲鈍，以及[[teacher-role|教師]]在行銷的偵測器被證明不可靠後，退回到非正式的判斷——報告稱之為 AI-DAR（[[tench-ai-policy-isnt-a-playbook-2026|Tench, Weinstein & James, 2026]]）。
- **偵測器被關掉，只剩下直覺。** 一所機構的兼任評分者失去了 AI 偵測器，因為它會標記文法檢查工具，於是只能靠閱讀來找捏造的參考文獻（二十件中有十九件）與與課程教材的脫節（[[sessional-academics-contract-cheating-digital-misconduct-2026|Andriamora & Andriamora, 2026]]）。

## 超越偵測：重新設計評量

偵測屬於工具箱中的一個有限、情境化的選項，永遠不是第一步。[[beyond-detection-authentic-assessment-ai-2025|Kickbusch et al. (2025)]] 主張監控與偵測**誤診了問題**：在 AI 中介的世界裡，真實性無法被監管出來，必須被重新設計。他們把真實性重新概念化為在 AI 被預期、被宣告與被審視之處建構出來的東西，並提出不受學科限制的學習設計模式，把 AI 定位為合作者而非作弊應用。這把偵測連結到[[authentic-assessment|真實性評量]]、[[assessment-validity|評量效度]]、[[responsible-assessment-ai-era-stanford-2026|負責任的評量]]與[[coauthorship-integrity-reconceptualizing-assessment-validity-for-the-age-of-gene|共同作者誠信]]。

建設性的問題從「我們如何防止學生使用 AI？」轉為「我們如何讓他們在反映其未來工作的情境中，深思熟慮、負責任且有效地使用它？」偵測因此連結到[[ai-literacy|AI 素養]]（幫助學生[[reducing-ai-misuse|負責任地使用 AI]]）、[[cognitive-offloading|過度依賴]]（理解 AI 使用何時削弱學習）。更廣泛的目標是支持真正的學習，而非監管提交作業。它也連結到學生端的現象，例如[[student-rationalization-ai-writing|學生對 AI 寫作的合理化]]，以及[[socially-fluent-ai-identity-detection|Yan et al. (2026)]] 中的身分偵測挑戰。

- **可偵測性是作業設計的屬性，不只是偵測器的屬性。** [[student-llm-code-detection-cs1-2026|Ye et al. (2026)]] 發現生成程式碼的跨模型一致率為 87.79-88.14%，然而在高度受限的函式上，每 1,000 個檔案只有 1-14 個不同的抽象語法樹，而 2021 年的學生提交作業有 151-804 個。

- **生成文本的模型把偵測排在反制措施的最後。** [[lieske-ai-proposals-counter-ai-cheating-2026|Lieske and Wadley (2026)]] 向來自 Anthropic、Microsoft、Google、Meta、OpenAI、Perplexity 與 DeepSeek 的八個 LLM 與搜尋工具提出同一個提示。每個都被要求提名並排序六種在無監考作業中阻止 AI 作弊的技術，48 個答案被彙整為 15 種複合做法。偵測是唯一重複出現在第六順位的做法，在八個模型中出現四次，而[[personalized-learning|個人化]]、AI 協助的歷程測量與口頭追問居前。該論文沒有實證資料，其排名衡量的是模型共識而非成效；它在此的價值，是作為生成文本的系統如何權衡偵測與替代方案的證據。

## 實務意涵

- **偵測是情境化的：** 機構應節制使用偵測工具，並意識到其錯誤率、公平性極限與任務依賴性——而不是把它當成自動、單獨的閘門。
- **評量設計比監管更重要：** 投資於 AI 使用被預期並宣告的[[authentic-assessment|真實性]]與[[process-oriented-assessment|歷程本位評量]]，比單靠偵測更能處理誠信。
- **公平與平等：** 懲罰非母語寫作者或產生偽陽性的偵測工具，有放大既有不平等的風險。
- **AI 素養是互補的：** 幫助學生理解何謂適當與[[ai-misuse-learning-harm|有害的 AI 使用]]，比依賴監控更有生產力。

- **偵測可靠性的警告。** 一項關於 AI 與學術誠信的[[meta-analysis-systematic-review|系統性回顧]]結論指出，抄襲／AI 偵測工具不能用於 AI 生成的作品，應搭配多重評量方法與人工審查——再次強化偵測是有限、情境化的工具。([[ssaho-ai-academic-integrity-review-2025|Balalle et al., 2025]])
- **超越偵測：對話而非監控。** 一份關於 Grand Canyon University 學習驗證架構的實務紀錄（[[best-response-student-ai-dialog-2026|Mandernach 2026]]）主張，對[[student-ai-interaction|學生 AI 使用]]的最佳回應是對話，不是偵測。因為偵測器不可靠（且對非母語寫作者有偏誤），GCU 不再問「這名學生用了 AI 嗎？」，而是要求學生在簡短對話中展現理解——這是[[authentic-assessment|評量重新設計]]的延伸，把偵測視為死路，把驗證視為好的教學。

- **依賴跑在信心之前，代價是教學。** 在一項 20 位[[higher-ed|高等教育]]專業人員的調查中，15 位表示機構高度依賴 AI 偵測軟體，而只有 4 位對它表達信心，受訪者描述因監管而來的「[[pedagogy|教學]]倦怠」，排擠了[[learning-design|教學設計]]與學生輔導（[[evaluation-age-ai-output-evidence-2026|Chowdhury & Khan (2026)]]）。

**偵測最強的技術論證，仍然測量錯的東西。** AIDetx2 以單一流程處理三項任務，涵蓋 923,162 個樣本：人類與 AI 的分類、歸屬到生成模型，以及混合段落的定位。微調後的 BERT 達到 AUPRC 0.948，輕量模型為 0.931（[[silva-aidetx2-explainable-ai-text-detection-2026|Silva et al., 2026]]）。所有 AI 文本都來自五個開放權重模型，因此該基準的基準真相在來源上是合成的，而年代成為混淆因素。那些正是前述反對意見所說不會移轉到真實提交作業的受控條件：一個在已知來源上驗證過的偵測器，尚未在真正重要的案例上被驗證。


## 近期證據

在 2026 年的一項評分者研究中，教師對 AI 作者身分的判斷表現得像高敏感度、低特異度的篩檢：在最敏感的切點上，66 個正向標記中有 41 個涉及人類撰寫的文本，偽發現率為 62.1%。作者結論指出，評分過程中形成的懷疑不構成不端認定的可採證據基礎，也不應在後果重大的決策中取代 AI 偵測。見 [[qureshi-better-writing-greater-suspicion-ai-authorship-2026|Qureshi et al. (2026)]]。

## 常見誤解

**「偵測器不可靠，但它們在進步。」** 失靈是結構性的，不是成熟度的問題，而一個模型家族清楚展示了這點：當 AI 撰寫文本背後的人類規劃越詳細，它的 AI 標記率**從 94.9% 降到 6.8%**——偵測到的是人類的規劃，不是 AI 的寫作——而競爭對手的偵測器維持在約 92%，同一個系統**把 94.7% 經 AI 潤飾的人類文件標為人類**。準確率的宣稱完全取決於測試集採用了哪一種問題建構。

**「偽陽性很少，所以風險很小。」** 它們常見於正是你想要鼓勵的那種作品。符合指引的輕度 AI 編輯被標記率為 **38–80%**，而*未經修改*的近期原文為 **9–15%**，非 STEM 寫作遠高於 STEM。一個把十分之一未經改動的人類作品、以及大部分被允許的編輯都判為有罪的偵測器，不是在小幅誤差；它是在懲罰政策所邀請的行為。

**「偵測器回答的問題是寫作究竟是人類還是 AI 寫的。」** 那個二元在概念上不成立，而不只是難以計算。寫作協助存在於一條連續體上，多數機構的政策允許其中一部分，而輸出分數上沒有任何閾值對應到一個站得住腳的界線。測量到的失靈是政策失靈：偵測器承諾的分類，並不存在於學生實際提交的作品中。

**「偵測體制保護誠信。」** 它可能削弱誠信。偵測培養出猜疑氛圍，侵蝕學生與教職員之間的[[trust|信任]]，而[[academic-integrity|誠信]]文獻把持久的槓桿放在評量重新設計，而不是監管。軍備競賽的機制也意味著這個體制的成本持續上升而測量的東西越來越少：基線標記率在不同編輯強度間從 **0.0% 到 100.0%**，那不是一個區辨訊號。
