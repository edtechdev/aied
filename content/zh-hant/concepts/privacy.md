---
title: 隱私
created: "2026-12-09T04:35:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/privacy"
source_updated: "2026-12-18T11:04:00-05:00"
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
connected_resources: [splatworks]
connected_faqs: [equity-ethics-pedagogical-safety-research, ai-guidance-children-under-13, institutional-ai-policy, ai-monitoring-student-data, ai-tutor-memory, evidence-against-ai-detectors-education]
type: concept
technology: [learning-analytics, personalized-learning]
ethics: [equity-in-ai-education, ethics]
level: [k 12]
confidence: high
institutions: [educational-policy-ai, governance, regulation]
connected_concepts: [remote-proctoring, learning-analytics, personalized-learning, k-12, ethics, regulation, equity-in-ai-education, governance, educational-policy-ai, pedagogical-safety, legal-issues-and-risks, student-experience, student-support-and-success, ocr-handwriting-recognition]
connected_articles: [stefanile-middle-secondary-ai-guidance-2026, bekos-contextual-leakage-ai-chat-platforms-2026, villegas-ch-federated-explainable-learning-analytics-2026, learning-analytics-to-educational-interventions-2026, automated-online-exam-proctoring-decade-review-2026, agentic-literacy-debt, ai-fatigue-academic-contexts, ai-lms-middle-school-longitudinal, child-safety-genai, eduzone-llm-safety-k12, spritz-ai-disciplinary-mediation-student-teams-2026, teachlm-post-training-llms-education, bassett-ai-detectors-education-2026, privacy-preserving-multi-llm-federated-cognitive-diagnosis-2026, agarwal-ethical-values-norms-aied-2026, harerimana-remote-proctoring-nursing-scoping-2026, edtech-privacy-deferral-2026, kaziya-learner-data-privacy-governance-2026, wells-genai-research-assistant-sociology-2026, li-authorship-attribution-risk-student-texts-2026, eze-anderson-worsley-cartoonification-visual-privacy-2026, zhang-disclosures-add-up-privacy-llm-2026, ironsi-emotional-data-privacy-ai-elt-2026, karran-multi-stakeholder-responsible-ai-2025, xie-privacy-preserving-multimodal-learning-analytics-2027, gutierrez-privacy-aware-learning-analytics-federated-2026, agal-privacy-preserving-synthetic-learner-dataset-2026, abedi-cultivating-literacy-young-learners-blockchain-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **隱私** —— 在 AI 強化的學習環境中，對學生資料、身分與[[agency|自主性]]的保護。隨著 AI 系統為[[personalized-learning|個人化]]、[[learning-analytics|學習分析]]與[[adaptive-learning|適性教學]]蒐集日益細緻的行為資料，隱私顧慮也隨之升高。隱私是[[ai-education|教育中的 AI]] 的核心倫理與法規限制：幾乎每一項會個人化、預測或評量的 AI 工具都依賴學習者資料，這使得資料最小化、知情同意、透明與安全成為基礎的設計要求，而不是事後補救。

## 值得思考的問題

- 哪些關於你的學生資料，即使能改善你的學習，你也會對被蒐集感到不舒服？個人化從哪裡開始變成監控？
- 許多學生「沒有實質選擇」，只能使用被指定的平台，使同意流於形式。你是否曾同意某件事，卻沒有真正理解蒐集了什麼、為什麼蒐集？真正的知情同意需要什麼？
- 推動適性、個人化學習的同一批學習者資料，也帶來誤用與傷害的風險。你能說出一項你願意用部分隱私交換的個人化益處，以及一條你不會跨越的界線嗎？
- 隱私保障可能「預設只保護部分學習者」。哪些學生可能最暴露？隱私如何與公平及[[bias-mitigation|公正性]]相關？
- 持續的 AI 監控——即使出於善意——也能形塑行為與[[anxiety-and-stress|焦慮]]。你曾在什麼時候因為被觀看而改變行為？這對課堂 AI 感測意味著什麼？
- 對兒童而言，隱私超出了資料保護，延伸到安全。為什麼通用型安全工具可能抓不到未成年人身上與教育相關的風險？誰應該參與其中？

## 引言

隱私是教育中可信 AI 的前提。因為 AI 系統隨資料而改善——[[personalized-learning|個人化]]需要詳細的學習者檔案、[[learning-analytics|學習分析]]需要細緻的互動紀錄、[[llm-training-and-fine-tuning|微調的家教模型]]需要真實的學習者與家教對話紀錄——使適性、可規模化教育成為可能的能力，也正是使監控、誤用與傷害成為可能的能力。隱私與[[ethics|倫理]]（規範框架）、[[regulation|法規]]（法律要求）、[[governance|治理]]（機構責任）及[[equity-in-ai-education|公平]]（誰被保護、誰被暴露）不可分割。其隱私文獻圍繞四個反覆出現的問題聚集：大規模蒐集、同意與透明、安全與匿名化，以及對兒童的特別保護。

## 核心隱私挑戰

- **大規模資料蒐集。** [[learning-analytics|學習分析]]與[[edtech-platform|教育科技平台]]蒐集點擊流、書寫、按鍵與互動資料。隱私[[research-methods-aied|研究]]檢視的核心問題，是這種蒐集相對於教育效益是否合乎比例——而[[learning-analytics-to-educational-interventions-2026|可信賴的學習分析研究]]把隱私與資料治理視為先決條件，而非附加物：倫理遵循、資料安全與透明演算法，才是讓資料驅動的教育變革真正有意義的基礎。
- **同意與透明。** 學生與[[parents-and-families|家庭]]很少理解 AI 工具蒐集了什麼資料、如何使用、儲存在何處。機構與[[learners|學習者]]之間這種權力不對等，在文獻中反覆出現：被指定的平台讓學生沒有真正的替代選項，於是同意流於形式，而非知情。這與[[trust-calibration|信任]]及[[ai-use-disclosure|揭露]]相關：學習者使用 AI 與機構使用學習者資料，都取決於對「蒐集什麼、為什麼蒐集」的透明。
- **情緒資料是被推斷的，而不是被揭露的。** Ironsi（2026）區分情緒資料隱私與一般資料隱私，因為情感是從臉部、聲音與互動模式推斷而來，而不是自願提供的（[[ironsi-emotional-data-privacy-ai-elt-2026|Ironsi，2026]]）。這個構念結合了對監控的覺察、知覺控制與界線保護，它不同於心理安全感；針對所蒐集資料的通知與同意，並不治理系統所推斷的東西。
- **隱私可能掩蓋情緒支持工具所需的訊號。** 在一項四情境的情境調查中，Karran 等人（2025）發現，在 Emotion-AI 情境裡，教師評定較高的隱私會降低信心，因為它降低了透明度，而較低的信心又降低了使用意圖（[[karran-multi-stakeholder-responsible-ai-2025|Karran 等，2025]]）。因此，隱私與可解釋性在情感系統中產生取捨，而不是兩者都單純提高信任。
- **委派本身是隱私機制，不只是揭露。** [[agentic-literacy-debt|Nama（2026）]]主張[[agentic-ai|自主代理]]跨工作階段繼承權限，且很少撤銷，因此每一次不透明的委派，都在讓使用者習慣於未經審視就授予存取權——這使「*何時是代理而非人在行動*」的知情同意，成為隱私設計的一部分。
- **自主性擴大了資料表面。** 一套代理式表單填寫系統在跨機構服務間維護一個[[multimodal|多模態]]個人知識庫，以取自 44 家公司招募網站的 1,301 個唯一欄位進行評估，其作者把隱私保護的知識管理、存取控制與人工確認，列為尚未解決的部署要求（[[large-language-models-teaching-learning-higher-ed|Li 等人（2026）]]）。
- **安全、匿名化與資料來源。** 即使是合法的資料，若遭外洩或處理不當也可能造成傷害。隱私保護技術在此文獻中反覆出現：[[teachlm-post-training-llms-education|TeachLM]]展示了嚴謹的流程——每次工作階段取得同意、在內部伺服器移除個資、對以真實資料後訓練的家教模型採企業級保密——顯示以合乎倫理的方式取得學習者資料既可行，也是高品質家教的先決條件。[[ai-lms-middle-school-longitudinal|聯邦式與邊緣 AI 架構]]讓資料留在本地，減少集中蒐集。瀏覽器端推論把這一點推得更遠：一個 WebLLM 家教以靜態網站運行，權重快取於 IndexedDB，因此學生的程式碼、提示與對話紀錄從不離開裝置，也不需要 API 金鑰或按次計費。不過，其[[equity-in-ai-education|公平]]代價是新的硬體能力落差，因為快速、無縫的生成取決於夠力的用戶端 GPU（[[browser-sized-agents-slm-webllm-tutor-2026|Suvernev 等人（2026）]]）。[[ai-detection|偵測]]工具則增添一個平行的資料處理案例：[[bassett-ai-detectors-education-2026|Bassett 等人（2026）]]指出，偵測器供應商把學生作品存放在第三方伺服器，有時位於隱私標準較弱的海外，同時還有外洩風險與學生寫作遭商業利用的可能。
- **去識別化取決於可測量的偵測品質。** [[ji-de-identification-personally-identifiable-information-2025|Ji 等人（2025）]]在學生文本上基準測試五種 PII 偵測配置。
Fine-tuned GPT-4o-mini 達到召回率 0.9589，每 1M 個 token 花費 \$0.92，約為 Azure AI Language 每 1M 個 token \$4.90 的六分之一。
兩階段驗證器把精確率提升到 0.8893——在偽陽性會破壞語料效用的情境下——而低精確率的失效模式在語意上具有破壞性：在數學段落中把「Newton」換成「David」，或在一個線索是「Nazareth」的故事裡標記 Jesus Christ、Mary 與 Joseph。
- **改寫能降低可識別性，而不損失分析價值。** 一套把學生貼文分解為內容、結構與風格，並在學生互斥的範例分區上聚合的流程，在對抗三種攻擊者時降低了作者歸屬風險，同時讓下游任務表現與在原始資料上訓練的差距維持在 1.8 分以內（[[li-authorship-attribution-risk-student-texts-2026|Li 等人（2026）]]）。
- **監控，以及監控與隱私的張力。** 持續的 AI 監控——即使出於善意——也可能令人感到侵入。關於[[ai-fatigue-academic-contexts|AI 疲勞]]、[[remote-proctoring|遠端監考]]與[[cognitive-offloading|過度依賴]]的研究，把隱私與學生[[well-being|身心福祉]]連結起來：當 AI 持續觀看與追蹤，它形塑的是行為與焦慮，而不只是資料流。[[harerimana-remote-proctoring-nursing-scoping-2026|Harerimana 等人（2026）]]編目了[[remote-proctoring|監考]]系統實際擷取的內容——臉部影像、身分證件、包含 360 度環景掃描的房間掃描、麥克風音訊、臉部辨識、螢幕錄影、鎖定事件，以及按鍵與滑鼠追蹤，行動載具監考還加上 GPS 與自拍查核。他們發現符合其納入條件的六項研究中，隱私與演算法問責大多缺席，而是由鄰近研究補上：在一項被引用的調查中，83% 受訪者表達監控恐懼、58% 感到不適、72% 有資料隱私顧慮，而跨境供應商合約使 GDPR 與南非 POPIA 等工具所能提供的控制有限。保留與處理這些資料隨之而來的法律曝險——誰是控管者、保留多久、誰可存取、同意是否真正出於自願——則描繪於[[legal-issues-and-risks|法律議題與風險]]。
- **[[sensor-and-gaze-analytics|EEG]]解碼暴露注意力。** 神經解碼把隱私問題延伸到行為紀錄之外：[[seeing-cognitive-representations-eeg-reconstruction|Su 等人（2026）]]從學習者觀看教學影片時的 EEG 重建他們所見的內容，使解碼出的表徵格外具有揭露性，而敏感神經資料的治理仍未有定論。
- **個人化與隱私的取捨。** [[personalized-learning|個人化學習]]需要詳細的學習者資料才能運作，因而與隱私形成結構性張力。兼顧個人化與資料最小化的做法，目標是取得足以調適的資料，而不是多到讓學習者完全暴露。這是「多少才算合乎比例？」問題的實務形式。
- **資料治理作為核心倫理價值。** [[agarwal-ethical-values-norms-aied-2026|Agarwal 等人（2026）]]對 25 篇文章進行[[meta-analysis-systematic-review|系統性回顧]]，把資料治理（使用資料／資訊的定義）列為[[ai-education|教育中的 AI]] 六項主要倫理價值之一，與非歧視、人類監督、善意、可解釋性及教育適切性並列。該回顧發現這些價值緊密耦合且可能衝突——例如可解釋性與準確性／隱私、非歧視與資料治理——因而產生倫理困境，且沒有任何關於資料治理的規範直接處理終端使用者，使學習者在倫理文獻中大多處於被動。
- **隱私被延後，而非被決定。** 十二場與教育科技專業人員的訪談，以及對 48 份平台隱私政策的稽核顯示，隱私被認定為重要，卻在產品生命週期中被一再延後，責任被委派給雲端供應商、政策文件與下游學校。薄弱的隱私回饋使這種模式不可見，因為沉默看起來就像安全的證明（[[edtech-privacy-deferral-2026|Nair & Greenstadt，2026]]）。
- **監考研究的證據基礎在倫理面薄弱。** 一項 80 篇研究的回顧發現，35% 未揭露其資料集、40% 只評估單一模型、30% 無法重現，僅 25% 處理倫理議題；偽陽性——把正常行為標記為異常——仍是核心的可靠性風險（[[automated-online-exam-proctoring-decade-review-2026|Malhotra & Chhabra（2026）]]）。
- **聊天介面洩漏對話本身。** [[bekos-contextual-leakage-ai-chat-platforms-2026|Bekos 等人（2026）]]稽核 42 個 AI 聊天平台，發現 21 個把對話標題傳送給第三方追蹤器，而其中七個教育平台平均各有約 367 次追蹤器請求，五個洩漏了上下文。
- **揭露會跨回合累積。** 在一項六回合諮詢對話的合成基準中，一個保留了先前回合所揭露內容的本地防護措施，把準識別碼與第三方身分的完全重建從 0.835 降到 0.390，同時教育紀錄的意義仍可在 0.939 還原（[[zhang-disclosures-add-up-privacy-llm-2026|Zhang 等人，2026]]）。

- **能力與權限各自失效。** 一個關於學習者資料保護的假設與理論框架，指出兩種對比的失效：[[teacher-role|教師]]察覺隱私問題，卻缺乏行動的權限或獲准的替代方案；機構提供受保護的服務，教師卻揭露不必要的資訊，或接受缺乏支持的推論（[[kaziya-learner-data-privacy-governance-2026|Kaziya & Lungu（2026）]]）。它把每一次蒐集、傳輸、推論或揭露學習者資料的決定當成分析單位，並分別衡量已展現的能力與機構的促成條件。

**教師被與監看學生相同的系統監看。** 一項 2026 年 AAUP 調查蒐集了以下情況：AI 掃描課程大綱中 DEI 或性別等詞彙、[[higher-ed|大學]]電子郵件帳號被外部公司使用，以及必修平台內建且無法關閉的聊天機器人功能（[[aaup-state-of-ai-in-higher-education-2026|AAUP，2026]]）。這些都沒有被描述為經同意，受訪者也表示無法得知哪些保護適用。這值得與監考區分開來：系統不是在監看學生應試，而是在監看受聘教課的人，透過機構控制、供應商可讀取的基礎設施。

## 兒童安全與 K-12 保護

[[k-12]]場域需要更強的隱私保障，因為學習者是未成年人。這使隱私超出資料保護，延伸到[[pedagogical-safety|教學安全]]：兒童使用的工具不只必須保護他們的資料，還必須保護他們免於傷害。[[child-safety-genai|兒童安全研究]]顯示，通用型安全分類器往往無法偵測兒童提出的教育相關不安全提示，警告學校不能假設標準模型防護能保護較年輕的使用者——他們需要針對兒童的評估、以事件為基礎的測試，以及[[human-in-the-loop-ai|人類監督]]。這個框架把隱私連結到[[equity-in-ai-education|公平]]：預設的安全與隱私實務保護了誰，反映了系統把誰的安全與自主性視為不可妥協。

- **年齡門檻是法定要求，不是契約條款。** 條款寫著「13 歲以上」的產品，並不因此脫離 COPPA：當服務以兒童為對象，或供應商實際知悉使用者未滿 13 歲時，規則即適用，因此年齡篩檢與資料最小化應放在部署條款中，而不是供應商的行銷文案裡。依據 GDPR 第 8 條與第 12 條，可驗證家長同意的相應下限一般為 16 歲，並須提供適齡通知（[[stefanile-middle-secondary-ai-guidance-2026|Stefanile，2026]]）。

## 實務意涵

- **把隱私當成設計要求，而不是政策的事後補丁。** [[teachlm-post-training-llms-education|TeachLM]]的例子顯示，同意、匿名化與安全的資料處理可以內建在資料流程本身——這是合乎倫理地取得真實資料的範例，而真實資料正是讓[[intelligent-tutoring|AI 家教]]有效的關鍵。
- **為資料最小化而設計。** 偏好只蒐集調適所需資料的做法（邊緣／聯邦式 AI、裝置端處理），而非預設囤積互動資料。[[privacy-preserving-multi-llm-federated-cognitive-diagnosis-2026|Boyapati 等人（2026）]]為[[cognitive-diagnosis|認知診斷]]展示了具體的聯邦式做法：多個商業[[llm|LLM]] API 協同進行診斷，同時在聚合前於本地對每個模型的預測加入 ε-本地差分隱私雜訊，因此沒有供應商看到原始學生資料——這是一種保護隱私的架構，讓[[intelligent-tutoring|AI 家教]]維持運作，而無須集中化敏感的學習者軌跡。聯邦式學習也促成**無須共享資料的跨機構分析**：[[villegas-ch-federated-explainable-learning-analytics-2026|Villegas-Ch 等人（2026）]]透過聯邦聚合在跨機構間訓練多任務學業風險模型，使原始學習者資料留在本地，只共享模型參數——這是集中式[[learning-analytics|學習分析]]之外、兼顧隱私的協作替代方案，既保住資料主權，又能捕捉跨機構的模式。
- **限制家教能看到什麼。** 對[[ocr-handwriting-recognition|手寫辨識]]，讓學生把照片裁切到他們想求助的題目。完整的相機視野可能包含姓名、另一位學生的紙張或私人筆記。分別檢查照片、擷取出的文字與任何筆畫錄影後來怎麼處理。
- **移除身分，而不是管理身分。** [[intelligent-tutoring|AI Tutor Pro]]的設計讓學生無須帳號、也不留下個人檔案：這種隱私模型是一項設計選擇，直接消除身分風險，而不是事後治理它（[[owston-ai-tutor-pro-pedagogy-privacy-trust-2026|Owston，2026]]）。多數隱私建議要求機構稽核、最小化與取得同意；這是更便宜的結構性替代方案，適用於任何不需要知道學習者是誰的工具。
- **去識別化影片，而不只是紀錄。** 在敏感議題討論期間，對每位學生的視訊串流進行即時卡通化，提升了表達出的情緒強度，同時移除可辨識的臉部；這是一種擷取端的設計，保留了同意書無法提供的[[learning-analytics|學習分析]]訊號（[[eze-anderson-worsley-cartoonification-visual-privacy-2026|Eze、Anderson 與 Worsley，2026]]）。
- **先選擇租戶環境，再談教學法。** Wells（2026）在大學授權的 Copilot 而非公開聊天機器人上進行社會學研究助理前導，讓學生作品留在機構的 Microsoft 365 環境內，並以五單元訓練模組與五題測驗、80% 及格作為存取門檻（[[wells-genai-research-assistant-sociology-2026|Wells（2026）]]）。隱私控制與能力門檻作為同一項部署決定一起上線。

- **確保明確、知情的同意。** 當學習者資料資助 AI 的開發或改良時，機構應對蒐集、儲存與使用保持透明——而學生應有真正的選項，而不是被指定的平台。
- **稽核誰受到保護。** 隱私保障不應預設只保護部分學習者；[[equity-in-ai-education|公平]]要求同樣的謹慎適用於年齡、語言、障礙與社會經濟差異。

## 關聯

隱私與[[learning-analytics|學習分析]]（資料蒐集者）、[[personalized-learning|個人化學習]]（資料消費者）、[[k-12]]（加強保護）、[[ethics|倫理]]（規範框架）、[[regulation|法規]]（法律要求）、[[governance|治理]]（機構責任）、[[equity-in-ai-education|公平]]（誰受到保護）、[[pedagogical-safety|教學安全]]（兒童保護）及[[educational-policy-ai|教育 AI 政策]]（政策回應）相連。它是任何負責任的教育 AI 部署都必須滿足的基礎限制之一：可信賴的 AI 始於可信賴的資料。

**注意力監控會以高風險基礎設施的形式到來。** 它所需的訊號是生物特徵，而發現其準確度薄弱的基準測試（見[[sensor-and-gaze-analytics|感測與凝視分析]]）指出，依歐盟《AI 法》，這類系統很可能被列為高風險。作者補充，持續監控會招來全景敞視與霍桑效應：學生為演算法演出注意力，而不是投入教材（[[bodonhelyi-automatic-mind-wandering-detection-benchmark-2027|Bodonhelyi 等人，2027]]）。一項效能不佳、部署成本卻如此高的能力，必須兩度證明自己的正當性。

## 常見誤解

- **「監考只擷取有限、性質清楚的一小部分資料。」** 一份對[[remote-proctoring|監考]]系統實際擷取內容的編目列出**臉部影像、身分證件、包含 360 度環景掃描的房間掃描、麥克風音訊、臉部辨識**等。範圍比多數同意流程所描述的更廣。
- **「監考文獻已確立監考的倫理。」** 一項**80 篇研究**的回顧發現，**35% 未揭露其資料集、40% 只評估單一模型、30% 無法重現，僅 25%**達到報告標準。證據基礎恰好在機構部署前需要答案的那些問題上最薄弱。
- **「隱私是法規遵循的勾選項，而不是設計限制。」** 幾乎每一項會個人化、預測或評量的 AI 工具都依賴學習者資料，這使資料最小化成為一項設計決定。需要這些資料的工具，並沒有可選的隱私設定；它有的是一項由設計選擇的資料依賴。
- **看見資料實務，並不會自動帶來對它的認識。** [[bergdahl-student-epistemic-agency-ai-2026|Bergdahl（2026）]]發現，47 位七年級學生中有 **66%** 在[[conversational-ai|聊天機器人]]讀取他們寫作時，選擇了保護性最低的選項。另有 **47%** 把演算法的影響斥為「只是好玩」——這是在一堂課**一個月後**測得的；那堂課上，全班看著自己被記錄的行為即時投影，反應是「很可怕」，還有幾個人留下來度過下課時間繼續使用平台。讓機制可見、卻未讓代價具體的隱私教學，立場依然不變。作者指出，這裡的低分可能**比高分更可靠**，因為這些題目不存在社會期待的答案，而責任與治理類題目則會招來聽起來正確的回答。