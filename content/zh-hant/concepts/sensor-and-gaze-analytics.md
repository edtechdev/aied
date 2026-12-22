---
title: 感測與凝視分析
created: "2026-12-09T04:28:17-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/sensor-and-gaze-analytics"
source_updated: "2026-12-16T10:25:44-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
contributors: [editor]
type: concept
foundations: [ai-education, limitations-in-aied-research]
pedagogy: [student-engagement, self-regulated-learning, embodied-learning]
technology: [affective-computing, learning-analytics, multimodal, student-modeling, machine-learning]
assessment: [assessment-validity, educational-measurement, remote-proctoring, automated-assessment]
methods: [ai-ed-evaluation]
ethics: [privacy, bias-mitigation, neurodiversity, equity-in-ai-education]
level: [higher ed, k 12]
confidence: medium
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-09"
    agent: hermes-agent
connected_concepts: [student-modeling, learning-analytics, multimodal, affective-computing, student-engagement, self-regulated-learning, embodied-learning, educational-measurement, automated-assessment, assessment-validity, remote-proctoring, academic-integrity, privacy, bias-mitigation, neurodiversity, equity-in-ai-education, accessibility, machine-learning, cognitive-psychology, intelligent-tutoring]
connected_articles: [bodonhelyi-automatic-mind-wandering-detection-benchmark-2027, nissan-nursing-empathy-computer-vision-2026, gaze-informed-ai-children, e3sense-multimodal-learner-engagement-sensing-2026, engagement-assessment-video, student-attention-estimation-fairness-2026, corbin-ai-glasses-wearable-ai-assessment-2026, eeg-familiarity-automated-assessment-2026, seeing-cognitive-representations-eeg-reconstruction, physiological-signals-exam-outcomes-ml, affective-text-wearable-student-health, tutorloop-sensor-cognitive-feedback-2026, arif-automated-online-proctoring-yolov11-2026, your-brain-on-chatgpt-cognitive-debt-essay-writing, kim-ai-embodied-learning-review-2026, bodonhelyi-mind-wandering-observability-2026, berns-conner-identifying-reading-disabilities-eye-movements-2026, edquen-barboza-application-artificial-intelligence-measure-attention-2026, cohn-multimodal-methods-mmla-review-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **感測與凝視分析** —— 運用眼動追蹤、腦電圖、皮膚電活動、心率變異，以及由攝影機推得的姿勢，來推論[[cognitive-psychology|注意力]]、[[student-engagement|投入]]、[[cognitive-load-theory|認知負荷]]與情感等學習者狀態。在[[ai-education|教育中的 AI]] 中，這些訊號有望提供一種測驗與自我報告無法提供的、連續且非語言的學習視角。它們也位於這個領域最困難的推論問題的核心：感測器記錄的是身體，而不是心智，而每一項關於學習者思考或感受什麼的主張，都是疊加在那份紀錄之上的詮釋（[[kim-ai-embodied-learning-review-2026|Kim 與 Han，2026]]）。

## 值得思考的問題

- 網路攝影機可以顯示你的眼睛在整堂課期間都停在影片播放器之內。這就代表你在專心嗎？
- 如果家教系統能即時估計你的認知負荷，它應該在沒有先問你的情況下，就依那個估計行動嗎？
- 學生的視線可能因為抽動症、視覺障礙或文化規範而離開螢幕。對那樣的學生而言，「注意力偏低」的標記意味著什麼？
- [[higher-ed|大學]]應該被允許為了改善課程而蒐集腦部與心臟資料嗎？而真正的同意需要什麼？
- 「投入準確率 75%」這個數字聽起來很精確。感測器實際觸及的是哪一層投入，又漏掉了哪一層？
- 監考系統如今會判讀姿勢與頭部動作。偵測不端行為與評判一個身體之間的界線在哪裡？

## 引言

感測與凝視分析描述一類方法，把對學習者的物理測量轉化為教育推論。這些測量包括眼睛停留的位置與時間長短、頭皮的電活動、汗腺反應、心跳的逐拍變異，以及頭部與軀幹的位置和運動。這些推論包括注意力、投入、認知負荷、困惑、壓力，以及在[[assessment|評量]]情境中的可疑程度。焦點在於那一層測量：關於更廣大的方案及其主張，見[[affective-computing|情感運算]]；關於家教在取得推論之後應如何行動，見[[affective-tutoring|情感家教]]。

吸引力很直接。[[self-report-measures|自我報告]]是回溯性的、粗糙的，而測驗只在少數時刻取樣學習。感測器持續運作，且幾乎不耗費學習者的意識努力。這樣的組合使感測成為[[learning-analytics|學習分析]]與[[student-modeling|學生建模]]的核心，也產生了大量文獻，其中感測在技術上令人印象深刻，詮釋卻很單薄。

一項涵蓋 23 項研究、將 AI 與[[embodied-learning|具身學習]]配對的[[meta-analysis-systematic-review|系統性回顧]]，讓這種失衡變得具體。分析與評估占編碼後 AI 角色的 40.0%，辨識與偵測占 22.5%，而回饋與教練占 15.0%。感測類角色占角色標籤的 62.5%，參與類角色則為 35.0%（[[kim-ai-embodied-learning-review-2026|Kim 與 Han，2026]]）。這個領域善於觀察[[learners|學習者]]，卻不善於改變接下來發生什麼。

## 每一種訊號實際測量到什麼

**視線與凝視。** 眼動儀報告眼睛指向何處、停留多久、何時跳視，以及分散的範圍有多廣。WebGazer 這類螢幕式系統從網路攝影機估計視線，眼鏡則直接追蹤眼睛。TutorLoop 把視線轉換為兩個量：注意力是視線點落在內容區域內的百分比，工作負荷則是視線熵，其推理是分散的視線會追蹤認知負荷（[[tutorloop-sensor-cognitive-feedback-2026|TutorLoop，2026]]）。反之，為兒童設計的視線導向助理 Ollie，是在圖片中定義感興趣區域，並在兒童看向其中之一時觸發旁白（[[gaze-informed-ai-children|Wu 等人，2026]]）。

**腦電圖。** EEG 以高時間解析度記錄頭皮上的電壓波動。它是這類訊號中唯一直接觸及皮質活動者，這也是它吸引評量研究的原因。實用的教育系統使用乾式電極與少量通道：E3Sense 以 125 Hz 取四通道乾式 EEG，並分析其中兩個額部通道（[[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan 等人，2026]]）。研究級設備則採取相反的做法：Kosmyna 等人（2025）使用 32 通道 EEG，比較學生以[[llm|LLM]]、搜尋引擎或不用工具寫作的情況，發現 LLM 組的神經連結最弱（[[your-brain-on-chatgpt-cognitive-debt-essay-writing|Kosmyna 等人，2025]]）。該研究也是對單一通道證據最清楚的警告，因為其核心主張建立在一場可選的交叉設計場次上，而 54 位參與者中只有 18 位出席。

**fNIRS 超掃描。** 同時記錄兩位學習者，測量的是腦間同步，而不是單一大腦：[[ai-exemplar-attribution-creativity-education-2026|Xiaoyong 等人（2026）]]發現，歸因於人類的[[rubrics|範例]]提高了前運動區同步與想法獨特性，歸因於 AI 則使之降低，而兩種行為增益在移除後都未留存。

**皮膚電活動。** EDA 測量汗腺導電度，這是交感神經喚起的指標。它對壓力、努力與情緒強度都有反應，卻無法區分三者。同一個構念出現在手環上，也出現在由眼動儀框架固定、相隔數公分的額部電極上（[[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan 等人，2026]]）。

**心率與心率變異。** 心率追蹤喚起程度，而逐拍變異則是自主神經恢復的指標。在一項為期一年、458 位學生配戴 Oura 戒指的研究中，情緒耗竭的語言與較低的睡眠效率及較低的心率變異相關（[[affective-text-wearable-student-health|情感文字與穿戴式感測，2026]]）。兩項測量都無法指認原因。

**以攝影機為基礎的姿勢與動作。** 一套監考系統可以從每一影格擷取十七個身體特徵點，並推導姿勢偏移、頭部動作趨勢與上半身動作（[[arif-automated-online-proctoring-yolov11-2026|Arif 等人，2026]]）。這測量的是動作。把它稱為可疑行為，是另一個未受支持的步驟。

這些訊號在取樣率、雜訊與儀器負擔上各不相同。E3Sense 把十二個 EEG、六個眼部與三個 EDA 視窗對齊為一個共用的 120 秒、166 維表徵（[[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan 等人，2026]]）。EduGage 同時運行七種裝置類型，並結論指出輕量的組合承載了大部分可用的訊號（[[engagement-assessment-video|Leng 等人，2026]]）。

## 這些訊號被用來做什麼

**[[video-education|影片學習]]中的投入偵測。** E3Sense 請 30 位大學生為每部影片的五個片段評分，產生 450 筆評分。一個融合模型在保留的參與者上達到 75.0% 的平衡一級內準確率，相較於 63.0% 的眾數基準（[[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan 等人，2026]]）。EduGage 在 16 位參與者與 715 個探測視窗上報告 MAE 為 0.81 與 83.75% 的一級內準確率（[[engagement-assessment-video|Leng 等人，2026]]）。兩者都把估計視為近似值。

**教室中的注意力估計。** 一個[[multimodal|多模態 Transformer]]在 DIPSER 這個涵蓋 57 位受試者的自然情境資料集上，把臉部影像與穿戴式訊號融合，達到 MAE 0.283。它相對於僅用視覺的基準，優勢有限；作者結論指出臉部特徵是主要的資訊來源（[[student-attention-estimation-fairness-2026|Fragkiadakis 等人，2026]]）。

**認知負荷與回饋時機。** TutorLoop 使用由視線推得的注意力與工作負荷，透過一個[[reinforcement-learning|強化學習]]代理在四種[[feedback|回饋類型]]中選擇。在 187 位參與者中，完整系統的介入頻率低於基準，卻提升了注意力並降低了工作負荷（[[tutorloop-sensor-cognitive-feedback-2026|TutorLoop，2026]]）。

**監考與誠信。** 以姿勢為基礎的監考在其自有的標註情境集上報告近乎上限的表現：99.56% 的準確率與 0.9957 的 AUC（[[arif-automated-online-proctoring-yolov11-2026|Arif 等人，2026]]）。穿戴式 AI 從另一側改變同一個問題。智慧眼鏡移除了監考所依賴的視線下移與姿勢改變，Corbin 與同事稱此條件為雙重透明（[[corbin-ai-glasses-wearable-ai-assessment-2026|Corbin 等人，2026]]）。

**情感與[[well-being|身心福祉]]。** 考試期間蒐集的生理訊號預測了成績類別，隨機森林在 30 次重複中達到平均 0.96（[[physiological-signals-exam-outcomes-ml|Yamazaki 與 Rimal，2026]]）。最主要的預測因子是皮膚電活動、加速計動作與皮膚溫度。那是喚起與動作，不是理解。

**評量研究。** EEG 曾被檢驗作為熟悉度與心智表徵的直接測量。兩條路線都具前景，也都仍屬探索性，下一節將處理這一點。

## 推論落差

上述每一種用途都依賴一條鏈：一個生理或行為事件、由它計算出的特徵、以標籤訓練的模型，以及一項關於心智狀態的主張。每一環都會滲漏。

標籤往往是最弱的一環。E3Sense 預測學習者自己的片段評分，而其中 63% 的評分落在兩個「已投入」等級上。模型可以靠學到分布、而非狀態，取得好分數。當研究者加入學習者自己對投入的定義後，準確率從 64.6% 升到 71.5%，這顯示標籤與訊號測量的部分是不同的東西（[[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan 等人，2026]]）。

[[assessment-validity|驗證]]可以膨脹模型。一項針對十五個 EEG 熟悉度預測模型的基準測試，在分層交叉驗證下達到 0.9853 的 F1。尊重時間結構、與試驗無關的分組 K 折交叉驗證，把峰值降到 0.6038 的 F1，而隨機水準是 25%（[[eeg-familiarity-automated-assessment-2026|Nanayakkara 與 Halloluwa，2026]]）。第一個數字描述的是洩漏；第二個描述的是學習。

**這種膨脹是系統性的，不是某一間實驗室的失誤。** 以單一「與人無關」的協定重跑 14 個資料集，把這個領域報告的準確率壓向隨機水準。在中國 EEG 資料集上，原本依賴使用者的評估所得的 87.6% AUC，在測試學習者未見過之後變成 59.1%，而沒有任何模態——EEG、臉部影片、眼動追蹤或生理訊號——明顯超越隨機水準（[[bodonhelyi-automatic-mind-wandering-detection-benchmark-2027|Bodonhelyi 等人，2027]]）。較簡單的分類器表現與深度模型及聯邦模型相當或更好，這正是單薄訊號的樣子。心智漫遊是測試案例；協定才是論證，因為每一項「感測器讀出心智狀態」的主張，都是一項關於推廣到模型從未見過的學習者的主張。

**分心偵測器可以達到它的指標，卻什麼也沒偵測到。** Bodonhelyi 等人（2026）顯示，當閾值在不平衡資料上調校時，少數類別的 F1 存在一個下限：把每個片段都標記為分心，會得到 F1 = 2p/(1+p)。一套廣泛使用的網路攝影機流程在兩個投入資料集上跨過了這個下限，達到 91.2 AUROC，但在三個分心基準上沒有任何組態顯著超過它，而兩位不看標籤的人類評分者僅處於隨機水準。他們結論，影片可能只看得到那些在行為上浮現的注意力脫鉤片段（[[bodonhelyi-mind-wandering-observability-2026|Bodonhelyi 等人，2026]]）。

神經相關物不是分數。由 EEG 重建的影像在 55 筆參與者與影片的配對觀察中，與測驗表現的相關為 R² = 0.79。答對的題目也顯示比答錯者更高的語意相似度。然而有一位參與者產出高品質的重建卻答錯，因此重建品質不能被讀成正確性（[[seeing-cognitive-representations-eeg-reconstruction|Su 等人，2026]]）。

注意力不是學習。在 TutorLoop 中，注意力與學習的相關為 r = 0.017，而工作負荷則呈負相關，r = -0.168（[[tutorloop-sensor-cognitive-feedback-2026|TutorLoop，2026]]）。一個把注意力訊號最大化的系統，優化的會是接近雜訊的東西。

訊號也可能把構念反轉。在 37 場錄製的護理[[simulation|模擬]]中，微笑偵測器與觀察者評定的[[empathy|同理心]]呈負相關（r = −0.322），而身體接觸偵測則與四項觀察者測量一致，相關為 0.46 至 0.54；觀察者把對疼痛病人露出的微笑讀成不協調，而模型讀的是臉部動作（[[nissan-nursing-empathy-computer-vision-2026|Nissan 等人，2026]]）。

感測器可以在研究宣稱互動之處，只記錄到共同在場：[[hur-computational-analysis-teacher-group-interactions-2026|Hur 等人（2026）]]發現，一個以姿勢為基礎的偵測器只達到 55% 的召回率，在人類編碼者於[[teacher-role|教師]]與學生小組互動中辨識出的 20 個事件裡只捕捉到 11 個。教師在 49.2% 的編碼片段中位於小組邊界之內，而學生看向教師的比例只有 25.4%，且兩項比較中都沒有音訊特徵改變，因此這條管線登錄的是空間上的共同在場，而不是持續的互動。

生理剖面不是診斷。考試壓力模型從喚起與動作預測成績類別，作者堅持該輸出應與個人處境及心理健康脈絡並置，而不是放進高利害決定之中（[[physiological-signals-exam-outcomes-ml|Yamazaki 與 Rimal，2026]]）。

最後，蒐集不是整合。Kim 與 Han 發現，多數多模態研究是平行地蒐集各串流，只有一項在研究之後才把臉部情感、視線與臉部偵測對齊，而沒有任何一項在學習者使用系統的當下即時融合其輸入（[[kim-ai-embodied-learning-review-2026|Kim 與 Han，2026]]）。一整頁同步的通道看起來可以像學習者模型，實際上卻只是一份紀錄。

## 感測學習者的倫理

**同意被機構權力削弱。** 一個必須上課或應試的學生，無法自由拒絕攝影機或穿戴式裝置。人口屬性甚至可能不是自願提供的：DIPSER 的性別、年齡與族裔標籤，是由電腦視覺模型從影像推論而來，而不是由參與者提供（[[student-attention-estimation-fairness-2026|Fragkiadakis 等人，2026]]）。為了檢驗模型是否公平對待某人而推論他是誰，本身就是一種剖析行為。

**生物特徵資料不是一般分析資料。** EEG、EDA 與心率變異都與健康相鄰，且在許多法域屬於特殊類別資料。它們能揭露睡眠、壓力與醫療狀況，遠超出一門課程所需。一套為兒童設計的視線導向系統，即使在小規模前導中也引來一位家長的[[privacy|隱私]]異議（[[gaze-informed-ai-children|Wu 等人，2026]]）。

**功能蔓延是常態路徑。** 身心福祉監測變成風險標記，風險標記變成評分證據。Corbin 與同事展示了這種漂移的評量版本：一旦物理隔離失效，查核就從作品移到身體，學生必須證明自己的眼鏡是矯正用、裝置是治療用（[[corbin-ai-glasses-wearable-ai-assessment-2026|Corbin 等人，2026]]）。

**公平性失效集中於不一樣的身體。** 以臉部為基礎的注意力估計取決於膚色、眼鏡與光線。以視線為基礎的注意力懲罰避免眼神接觸的學習者，包括部分自閉症與[[neurodiversity|神經多樣]]學生。以姿勢為基礎的監考會標記抽動、自我刺激動作與文化性的動作規範。該監考研究並未檢驗被標記的姿勢是否對應不端行為，也未檢驗偵測器是否公平對待[[special-education|身心障礙學生]]或視線上的文化差異（[[arif-automated-online-proctoring-yolov11-2026|Arif 等人，2026]]）。[[regulation|法規]]在這裡不是解方；它是把錯誤洗成規則的一種方式。

**公平性主張需要受試者層級的證據。** 一個針對性別的正則化器把驗證集上的 MAE 差距從 0.02 降到 0.005，接著在保留的受試者上同時提高了該差距與最差組別的誤差（[[student-attention-estimation-fairness-2026|Fragkiadakis 等人，2026]]）。把單一次分割報告為[[bias-mitigation|公平性]]的證明，是一種帶有[[equity-in-ai-education|公平]]代價的設計失敗。

**隱私可以被設計進去。** TutorLoop 在客戶端執行 WebGazer，因此原始視線資料從未離開瀏覽器（[[tutorloop-sensor-cognitive-feedback-2026|TutorLoop，2026]]）。這項選擇顯示，部分成本是架構性的，而不是本質性的。更難的問題是：這項推論究竟該不該存在。

## 對實務的意涵

- 教師可以不再把視線、姿勢或臉部標記當成注意力或不端行為的證據，因為訊號記錄的是身體，而不是心智狀態。
- 評量設計者可以要求在讓任何以感測器為基礎的偵測器影響分數之前，先在模型從未見過的學習者上驗證。
- 管理者可以拒絕在學生無法於不受學業懲罰的情況下拒絕時，把生物特徵感測設為課程要求，並防止身心狀態監測成為評分證據的途徑。
- 研究者在發表每一個準確率數字時，可以同時報告標籤來源、保留分割，以及隨機或較簡單模型的基線。
- 教師發展人員可以向教學團隊簡報哪些訊號會錯分自閉症、身心障礙與文化不同的學習者，使標記永遠不被讀成定論。
- 教學設計師可以在推論允許時把原始感測資料留在裝置上，並先問這項推論是否根本不該存在。

## 常見誤解

**「眼動追蹤能告訴你注意力在哪裡。」** 它告訴你眼睛指向何處。視線可以停在簡報上，而學習者想著別的事；它也可以因為與注意力無關的理由離開螢幕。TutorLoop 的注意力測量與學習的相關為 r = 0.017，這幾乎等於毫無關係（[[tutorloop-sensor-cognitive-feedback-2026|TutorLoop，2026]]）。

**「生理訊號是心智狀態的直接讀出。」** EDA 是交感神經喚起的指標，心率變異則是自主神經恢復的指標。兩者都無法區分壓力、努力與興奮。一個從 EDA、動作與皮膚溫度預測考試成績的模型，學到的是身體的喚起特徵，而不是學生的理解（[[physiological-signals-exam-outcomes-ml|Yamazaki 與 Rimal，2026]]）。

**「分類準確率高，就代表系統偵測到了那個狀態。」** 準確率取決於標籤、分割與基準率。當驗證尊重試驗界線時，EEG 熟悉度預測從 0.9853 掉到 0.6038 的 F1（[[eeg-familiarity-automated-assessment-2026|Nanayakkara 與 Halloluwa，2026]]）。監考的 99.56% 描述的是一套量身訂做的標註情境集，而不是現場考試（[[arif-automated-online-proctoring-yolov11-2026|Arif 等人，2026]]）。

**「投入是單一事物，所以一個分數就能代表它。」** 這個構念有三條線索，而感測器主要觸及第一條。E3Sense 發現學習者以不同比例透過認知、行為與情緒指標來定義它，而這些定義改變了預測（[[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan 等人，2026]]）。單一數字掩蓋了被測量的是哪一層。

**「模型在驗證分割上公平，在教室裡就公平。」** 一個把驗證誤差在各性別群組間拉平的正則化器，反而使保留集上的差距更糟（[[student-attention-estimation-fairness-2026|Fragkiadakis 等人，2026]]）。公平性是部署的屬性，不是檢查點的屬性。
