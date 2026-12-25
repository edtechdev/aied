---
title: AI 分身與合成講師
created: "2026-12-09T04:35:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/ai-avatars-and-synthetic-instructors"
source_updated: "2026-12-15T07:57:47-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
contributors: [editor]
type: concept
foundations: [human-ai-collaboration, teacher-role]
pedagogy: [professional-training, experiential-learning, situated-learning, video-education]
technology: [generative-ai, llm, pedagogical-agent, simulation, simulating-students, virtual-and-augmented-reality, conversational-ai]
assessment: [automated-assessment, assessment-validity, feedback, academic-integrity]
ethics: [trust, ai-use-disclosure, bias-mitigation, inclusive-learning]
discipline: [medical education, teacher education]
level: [higher ed]
audience: [instructors, instructional designers]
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
connected_concepts: [simulating-students, pedagogical-agent, simulation, virtual-and-augmented-reality, trust, trust-calibration, human-ai-collaboration, ai-use-disclosure, academic-integrity, teacher-education, teacher-role, professional-training, medical-education, assessment-validity, automated-assessment, bias-mitigation, inclusive-learning, embodied-learning, video-education, generative-ai, llm, conversational-ai, intelligent-tutoring, self-efficacy, speech-and-voice-technologies, audio-and-podcasts]
connected_articles: [wang-ai-avatars-tam-doi-adoption-2026, face-value-how-avatar-identity-shapes-epistemic-trust-in-ai-mediated-learning, hauk-student-avatars-dialogue-teacher-education-2026, gender-differences-ai-literacy-deepfake, elevate-genai-virtual-tutors, sophie-clinical-communication-ai-assessment-2026, genai-simulate-patient-history-pbl-2026, ai-psychotherapy-training-avatars, aclime-pedagogical-agents-extended-reality-2026, remind-robot-mediated-roleplay-antibullying-2026, personalized-ai-generated-videos-preference-2026, theelen-classroom-simulations-four-layer-framework-2026, voice-based-ai-feedback-interviews-higher-ed-2026, trikonet-trivalence-co-creativity-2026, stillman-dear-gemini-pairr-critical-ai-literacies-2026, wu-singing-syllabus-avatars-2026, mattison-undergraduates-trust-humans-genai-2026, xu-llm-empowered-virtual-avatars-immersive-2026, vera-garcia-synthetic-overhearing-ai-podcasts-2027, joshi-ears-examinations-ai-revision-podcasts-2026, shoulders-pharmacy-ai-generated-podcasts-appraisal-2026, paudel-pharmacology-ai-generated-podcasts-2025, yasuhara-notebooklm-radio-narrative-podcasts-2026, west-genai-podcasts-geography-2026, weiland-vr-video-ai-podcasts-learning-2026, smith-genai-podcast-organic-chemistry-2026, guha-teaching-on-demand-ai-medical-podcasts-2026, xuto-ai-podcasting-critical-thinking-nursing-2026, hilkenmeier-author-evaluated-ai-podcasts-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **AI 分身與合成講師** —— 由 [[generative-ai|AI]] 驅動、外觀如人並佔據[[teacher-role|教學角色]]的系統，無論是錄製好的講者、出聲的家教、[[pedagogical-agent|教學代理]]、模擬病人或模擬學生、角色扮演夥伴，或考官。這個類別是由「一張臉與一把聲音替代了某個人」來界定，而不是由某一項技術界定。正是這層表面讓這些系統引人投入，也正是它們特有的問題集中之處：[[trust|信任]]附著在身分線索上、逼真程度並不反映成效，而學習者可能不知道自己面對的是一個被模擬的人。

## 值得思考的問題

- 如果一堂[[video-education|授課影片]]由一張臉來呈現，而你後來得知那張臉是從你講師的相貌合成出來的，對你而言有什麼改變——是內容、是你對「這是誰教的」的感受，還是什麼都沒變？
- 一個[[simulating-students|模擬學生]]流利、配合，而且從不讓課程脫軌，很好對話。這樣的演練為你準備了什麼，又悄悄漏掉了什麼？
- 你會不會希望在互動之前先被告知這位病人是生成出來的？如果事後才知道，會如何改變你從這次晤談中帶走的東西？
- 哪一個是更大的誠信風險：學習者欺騙 AI 考官，還是 AI 考官誤讀學習者？
- [[collaborative-learning|同儕角色扮演]]免費、熟悉，且在社交上有一定難度。分身必須多提供什麼，你才會改選它？

## 引言

AI 分身是由模型驅動、經過渲染或動畫化的人類再現；合成講師則是將這樣的再現放進教學角色之中。兩者都不等於代理。[[theelen-classroom-simulations-four-layer-framework-2026|Theelen 等人（2026）]] 把再現與[[agency|能動性]]分開：分身是參與者所看見的東西，而其背後的演出者可能是同儕、模擬專家、腳本、規則式系統，或一個 [[llm|LLM]]。因此，兩個看起來完全相同的虛擬學生，可以提供全然不同的互動經驗。

本文依角色組織：合成人佔據的是哪一個角色、該角色有什麼證據，以及這層表面對學習者與系統之間的關係做了什麼。以下文獻涵蓋授課影片、家教、[[medical-education|臨床模擬]]、教師演練、角色扮演與[[assessment|評量]]。

## 合成人可以佔據的六種角色

**螢幕上的講師。** 一位複製而成的講者提供預錄影片。在一門大型線上[[undergraduate-education|大學部]]課程中，[[personalized-ai-generated-videos-preference-2026|Tomlinson 等人（2026）]] 以從講師複製的 HeyGen 分身，為每個主題製作三個依領域調整的版本，經審閱後發布，並推送至 LMS。

**家教或教學代理。** [[elevate-genai-virtual-tutors|ELEVATE]] 建構了一個完全在本地硬體上運行的 3D 分身家教，並附有一層面向教師的控制介面，用來調整人格、聲音、立場與節奏。[[aclime-pedagogical-agents-extended-reality-2026|ACLIME]] 在[[virtual-and-augmented-reality|沉浸式媒體]]中描述同一個角色：一個會引導、提問與解說的代理。

**模擬病人或案主。** [[sophie-clinical-communication-ai-assessment-2026|SOPHIE 2.0]] 提供 24 個瀏覽器端的臨床情境，搭配一位會說話的分身病人。[[ai-psychotherapy-training-avatars|Riachi 等人（2026）]] 把這個模式套用到接納與承諾治療，逐回合為受訓者的忠實度評分。

**模擬學生。** [[hauk-student-avatars-dialogue-teacher-education-2026|Hauk 等人（2026）]] 讓 21 位[[teacher-education|師培生]]與「Marco」進行十分鐘的語音對話；Marco 是一位[[secondary-education|國中階段]]的學生，會對移民發表貶抑言論。

**角色扮演夥伴。** [[remind-robot-mediated-roleplay-antibullying-2026|REMind]] 讓兒童操作機器人分身，演練旁觀者介入。ACLIME 稱此為第二種互動模式：一個在[[situated-learning|情境化]]對話中持有明確角色的代理。

**評量對話者。** SOPHIE 的評審依溝通[[rubrics|評分規準]]為逐字稿評分。[[voice-based-ai-feedback-interviews-higher-ed-2026|Tamme 等人（2026）]] 提出一種語音代理，以訪談方式詢問學生對課程的意見，取代[[self-report-measures|書面問卷]]。

## 證據支持什麼：逐一檢視各角色

證據最強之處，是合成人作為*實作中的夥伴*；最弱之處，是它作為*學習的替代品*。

就錄製式教學而言，所測量的結果是偏好，而不是[[learning-gains|成就]]。橫跨兩梯次開課、493 位回覆者，AI 生成的個人化影片排名高於非個人化的人類錄製影片（平均排名 2.26 對 2.69，p < .001）。排名最高的條件——人類錄製的個人化影片——從未真正存在，因此那份排名混合了經驗與想像。作者表示客觀的學習成果將於後續發表。([[personalized-ai-generated-videos-preference-2026|Tomlinson 等人，2026]])

就家教而言，證據是工程可行性。ELEVATE 透過串流語音，在消費級硬體上達到約五到六秒的首次音訊延遲，掩蓋了大部分可感知的延遲。研究未進行受控使用者研究，因此對學習與[[help-seeking|求助]]的影響仍未有答案。([[elevate-genai-virtual-tutors|Stacchio 等人，2026]])

就臨床溝通而言，證據最為成熟，但仍未觸及[[transfer-of-learning|遷移]]。SOPHIE 的評審僅閱讀逐字稿，相對人類評分者的共識達到 Pearson 0.759 與 ICC(A,1) 0.746——落在個別人類評分者的分布之內，而不是之外。在一項 59 位臨床人員與學生參與的遠距研究中，92% 認為它引人投入，83% 判斷它具有臨床相關性。兩次晤談之間分數上升，但由於沒有對照組，這樣的上升不能歸因於訓練。([[sophie-clinical-communication-ai-assessment-2026|Hasan 等人，2026]])

就[[simulating-students|模擬學生]]而言，證據關乎互動品質，而非成果。Hauk 的參與者認為這段對話明顯具功能性（M = 5.37），真實感卻只有中等（M = 3.71）；逐字稿重現了同樣的落差，覆蓋率分別為 87.1% 與 37.4%。分身承擔了引發挑戰的工作，占其文本的 51.1%，而教師則負責闡述與說明理由。單一學程的二十一位志願者、一次晤談，未與現場角色扮演比較。([[hauk-student-avatars-dialogue-teacher-education-2026|Hauk 等人，2026]])

就角色扮演而言，REMind 報告兒童在挺身而出方面的自覺[[self-efficacy|自我效能]]有顯著的前後增益，對「當面制止霸凌者是否真能阻止它」的信念也更為校準。但那是在遊戲測試情境中的 18 位九到十歲兒童，支持的是「有潛力」，而不是行為的持續改變。([[remind-robot-mediated-roleplay-antibullying-2026|Sanoubari 等人，2026]])

就評量而言，SOPHIE 的評審是最清楚的結果，語音訪談者則最不清楚。Tamme 的提案報告了一項技術前導與尚未正式分析的資料；關於語音能引出什麼的每一項主張，都仍是假設。([[voice-based-ai-feedback-interviews-higher-ed-2026|Tamme 等人，2026]])

課程溝通是另一種角色，而它的證據是一套工作流程，而不是一項效果。[[wu-singing-syllabus-avatars-2026|Wu（2026）]] 記錄了一套七階段流程，把大一「計算機科學導論」的課程大綱轉成由唇形同步分身演出的歌唱影片：由 ChatGPT 起草歌詞、Suno AI 生成音樂、HeyGem 在 Colab 中合成臉部。可移轉的部分是那組限制條件：正確性優先於押韻、每一行被改寫的政策文字都對應回官方大綱，而採用這套做法的講師承擔驗證成本。Wu 未報告任何學生資料，因此投入與記憶仍是假設，而歌唱版大綱是書面文件的補充，不是替代。

## 信任經由臉部傳遞

臉並不是[[pedagogy|教學內容]]的中性容器。在合計 396 位參與者的兩項實驗中，[[face-value-how-avatar-identity-shapes-epistemic-trust-in-ai-mediated-learning|Anthis 與 Kyriakidou-Zacharoudiou（2026）]] 發現分身的身分線索同時形塑了評價與實際的採納行為。白人分身，以及在 STEM 情境中的亞洲男性分身，被評為更可信、更能幹。年長的黑人女性分身則在每一項測量上都承受加乘的懲罰。參與者更容易採納與自身種族內群體相符、或符合其專業刻板印象的分身所給的指引。

有兩個細節讓這件事成為設計問題。領域調節了效果：STEM 與程序性任務放大了偏誤，反思性與人際任務則減弱它。而偏誤作用在行為上，不只是表態的態度上，這意味著自我報告的[[trust-calibration|信任]]會漏掉它。作者建議採用風格化或較不擬人化的分身、在不同任務間輪換多元的分身，並評量實際採納而非滿意度。([[face-value-how-avatar-identity-shapes-epistemic-trust-in-ai-mediated-learning|Anthis 等人，2026]])

權威也經由身體而來。ELEVATE 的設計者警告，身體與聲音會放大一個家教的權威。他們建議分身表達不確定性，並邀請學習者對照筆記或教科書加以驗證。([[elevate-genai-virtual-tutors|Stacchio 等人，2026]]) SOPHIE 則添了一層複雜性：在同一個分身背後，先前被評為更像人的模型失去了那項優勢，而不同後端之間的溝通表現完全相同（0.437 對 0.438）。「像人」屬於互動——聲音、延遲、輪替發言——而不屬於模型。([[sophie-clinical-communication-ai-assessment-2026|Hasan 等人，2026]])

反向證據是：即使提示本身提供了「人」的框架，學生也可以被教會去懸置它。[[stillman-dear-gemini-pairr-critical-ai-literacies-2026|Stillman 等人（2026）]] 詢問 654 位[[writing-education|寫作課學生]]，這個[[conversational-ai|聊天機器人]]感覺像家教、像協作者，還是像別的東西；只有大約一半（51.7%）選擇了任一種擬人選項。學生稱它是工具或程式，把它比作機器人或電腦，或發明[[metaphors-and-analogies|比喻]]，例如「用資料換取文字的[[feedback|意見販賣機]]」。作者把這種對人的框架的拒絕視為素養成果，這把效果的時間點定位在教學，而不是介面。

## 臨場感、逼真度與恐怖谷

逼真度不是一道階梯。[[aclime-pedagogical-agents-extended-reality-2026|ACLIME]] 把行為逼真度視為[[community-of-inquiry|社會臨場感]]的決定性預測因子，並警告更高的視覺保真度有落入恐怖谷的風險——當代理幾乎像人時，反而會引發突然的排斥。它也為這項取捨標了價：沉浸感與代理逼真度會提高外在[[cognitive-load-theory|認知負荷]]，而互動則可透過集體工作記憶降低內在負荷。它最醒目的警告相當直白——約 42% 的 VR 頭戴裝置使用者回報有動暈症，而後續效應從約十分鐘到數小時不等。([[aclime-pedagogical-agents-extended-reality-2026|Ross 等人，2026]])

實務研究大多支持這個主張的溫和版本。Hauk 的作者把中等的真實感讀為「與功能相稱的保真度」。一對一、純語音的演練能為新手穩定例行程序，而同儕動態與非語言線索可以之後再加。([[hauk-student-avatars-dialogue-teacher-education-2026|Hauk 等人，2026]]) 在 SOPHIE 中，47% 的參與者仍覺得很難對 AI 病人產生真正的[[empathy|同理]]，即使 66% 覺得與 AI 病人交談比與真人交談壓力更小。([[sophie-clinical-communication-ai-assessment-2026|Hasan 等人，2026]])

學習者並不一律想要更多逼真度。在 [[trikonet-trivalence-co-creativity-2026|TriKoNet]] 的探索性研究中，學生一致拒絕照片級的寫實再現。他們使用一個模組化的設計空間，自行編寫自己的角色概念，而不是採用既有的設定。([[trikonet-trivalence-co-creativity-2026|Ruhland, 2026]]) ELEVATE 指出，具身化對某些學習者是一道障礙，例如對感官刺激敏感、或對擬人代理感到不適的人，這使分身的組態成為必要條件，而不是偏好選項。([[elevate-genai-virtual-tutors|Stacchio 等人，2026]])

## 同意、揭露與深偽風險

在這些記述中，揭露呈現為一項設計決定，而不是一個被測量的變項。Hauk 的情境踩在仇恨言論的邊緣，其防護措施是程序性的。設計包含事前說明、主持指引、講師持續監看、可立即中止的選項、結構化的會後討論，以及去識別化的彙總分析。([[hauk-student-avatars-dialogue-teacher-education-2026|Hauk 等人，2026]]) Theelen 的架構要求學習者與師培者知道一項[[simulation|模擬]]中哪些部分由人、腳本或 AI 控制，並把這樣的透明視為可辯護之調適的條件。([[theelen-classroom-simulations-four-layer-framework-2026|Theelen 等人，2026]])

更難的問題是：模擬一個人本身是否就是一種小小的欺瞞。一個相信眼前這位苦苦掙扎的病人是真人的學習者，可能會投入一種「已揭露為模擬」時不會被喚起的照護，而在得知真相後感到被誤導。Hauk 的中等真實感評分顯示，參與者並未被分身的本質所騙；SOPHIE 的 47% 同理發現則顯示，有些人即使知道也仍然投入。兩項研究都沒有直接檢驗揭露。

[[ai-use-disclosure|揭露]]也有生產面。Tomlinson 的流程複製了講師的相貌與聲音。部分學生對 GenAI 提出基於原則的反對——環境成本、勞動、自動化、誠信——這些是更好的渲染技術無法回答的。([[personalized-ai-generated-videos-preference-2026|Tomlinson 等人，2026]]) 講師同意自己被複製，與學生同意被這個複製品教導，是兩個不同的問題，而此處沒有任何研究測量其中任何一個。

深偽素養是同一種能力的另一面。在一個 199 位學生的澳洲中學樣本中，男性顯著更可能製作或分享深偽內容（23.2% 對 10.0%）。作者主張應明確針對他們設計安全教育。([[gender-differences-ai-literacy-deepfake|Renzella 等人，2026]]) 一旦機構能生成令人信服的講師、令人信服的病人或令人信服的學生，驗證「現在說話的是誰」就同時成為[[academic-integrity|學術誠信]]問題與素養問題。口試答辯與過程證據——ELEVATE 的作者在隨需家教成為常態後所建議的做法——處理的是同一個根本問題。([[elevate-genai-virtual-tutors|Stacchio 等人，2026]])

## 對實務的意涵

- 講師可以在互動開始前揭露模擬中哪些部分由人、腳本或 AI 控制，並提供停止選項、持續監看與結構化的會後討論。
- 教學設計者可以在不同任務間輪換多元、風格化的分身，並評量學習者是否依指引行動，而不是他們是否把分身評為可信或討喜。
- 行政主管可以在複製講師的相貌與聲音之前，要求取得其另行同意，並在由複製講者授課時告知學生。
- 課程設計者可以把每個角色當成獨立的證據案例，把分身當成演練夥伴，而不是受監督實務的替代品。
- 師培教育者可以把分身演練與現場同儕角色扮演配對，設定中度真實感而非照片級寫實的期待，並為感官敏感的學習者調整分身顯示設定。
- 研究者可以比較分身主導的學習與人類教學條件，並報告實際採納與成就，因為流暢與臨場感不是效度證據。

## 證據的誠實狀態

這裡幾乎每一項研究都小且短。Hauk 有 21 位志願者、一次晤談。SOPHIE 有 59 位完成者，沒有對照組。心理治療培訓的評估研究有兩位心理師，各約 90 分鐘。PBL 前導研究有 26 位學生、一個案例。ACLIME 與 Theelen 是[[theories-and-frameworks|概念架構]]，而 TriKoNet 的基礎是單次晤談中的八個小組。([[genai-simulate-patient-history-pbl-2026|Mool 等人，2026]])([[ai-psychotherapy-training-avatars|Riachi 等人，2026]])([[aclime-pedagogical-agents-extended-reality-2026|Ross 等人，2026]])([[theelen-classroom-simulations-four-layer-framework-2026|Theelen 等人，2026]])([[trikonet-trivalence-co-creativity-2026|Ruhland, 2026]])

大型樣本關乎態度與偏好——396 位參與者談分身的身分，493 位回覆者談影片偏好——而兩者都是便利樣本或單一課程的族群。這組研究中沒有任何一項證明合成講師能比人類講師帶來更好的學習。站得住腳的主張更窄：這些系統可以逼近一次實作互動、在某一個領域內可與人類評分者達到可接受的評分一致性，並且能改變學習者如何評價教學的來源。

這份狹窄很重要。Theelen 的作者說得直接：流暢與臨場感不是[[assessment-validity|效度]]證據。([[theelen-classroom-simulations-four-layer-framework-2026|Theelen 等人，2026]]) 「聽起來像老師」只通過了房間裡最容易的那道門檻。

採用是與成效不同的問題：[[wang-ai-avatars-tam-doi-adoption-2026|Wang 等人（2026）]] 對 653 位學習者採用 AI 分身的意圖進行建模，發現感知透明度是信任最強的預測因子（β = 0.542）。該模型解釋了 38.9% 的意圖，其中相對優勢（β = 0.267）與有用性（β = 0.247）領先於態度（β = 0.126）。

## 常見誤解

**「愈逼真的分身教得愈好。」** 凡是兩者都被測量的地方，逼真度與成效就分道揚鑣。SOPHIE 的兩個後端在同一個分身背後產生完全相同的溝通分數，而 TriKoNet 的學生直接拒絕照片級的寫實設定。

**「只要分身夠有說服力，學習者就會把它當人。」** 醫學生把一個 genAI 病人當成可搜尋的題庫來提問，而且大多使用封閉式問句，即使他們對這次經驗的評價很高。([[genai-simulate-patient-history-pbl-2026|Mool 等人，2026]]) 信念與互動風格是各自獨立的結果。

**「合成講師是一種技術，所以研究發現可以互通。」** 為偏好最佳化的複製講師、為延遲最佳化的家教，與為臨床保真度最佳化的病人，是不同的成品，有不同的失效模式。來自某一角色的證據，不能授權對另一角色做主張。

**「分身的外觀只是裝飾。」** 身分線索改變了可信度評分與實際的指引採納，而對年長黑人女性分身的懲罰還會加乘。([[face-value-how-avatar-identity-shapes-epistemic-trust-in-ai-mediated-learning|Anthis 等人，2026]]) 組態是一項教學決定，也是一項[[equity-in-ai-education|公平]]決定。

**「模擬病人就是標準化病人，只是少了成本。」** 受訓心理師發現他們的虛擬病人既配合、又已在治療上相當進階，是一個「理想」案例，反而低估了行為上的僵固性。([[ai-psychotherapy-training-avatars|Riachi 等人，2026]]) 成本下降了；個案效度不會自動跟上。
