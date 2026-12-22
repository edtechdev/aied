---
title: 情感運算
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/affective-computing"
source_updated: "2026-12-17T08:05:15-05:00"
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
foundations: [cognitive-offloading]
technology: [adaptive-learning, generative-ai, intelligent-tutoring, learning-analytics, llm, personalized-learning]
audience: [learners]
level: [higher ed, k 12]
confidence: medium
connected_concepts: [anxiety-and-stress, cognitive-offloading, student-experience, k-12, feedback, intelligent-tutoring, learning-design, affective-tutoring, student-modeling, math-education, open-source, llm-training-and-fine-tuning, ai-sycophancy, social-emotional-learning]
connected_faqs: [ai-monitoring-student-data]
connected_articles: [ai-emotional-alerts-teachers-mathematics-classroom-2026, wang-teacher-student-centered-agents-physics-2026, mindful-llm-math-tutoring-2026, emotion-aware-classroom-iot-monitoring-2026, ai-campus-wellbeing-tools, ai-fatigue-academic-contexts, kar-mathbuddy-affective-math-tutoring-2025, sycophantic-ai-social-interaction-2026, aivaluate-anxiety-assessment-2026, socratic-nuclear-ai-learning, ai-emotion-regulation-sport-exercise-2026, ironsi-emotional-data-privacy-ai-elt-2026, nawahdah-enhancing-programming-education-emotion-aware-2026, fang-multimodal-engagement-sentiment-analytics-health-2026, godwin-jones-profiling-learners-affective-engagement-emotion-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **情感運算**在教育中運用生理與行為訊號來感測學習者情緒並調整教學——參見 [[affective-text-wearable-student-health|Harry 等人（2026）]]、[[multimodal-affective-its-presentation|Suen 等人（2026）]]，以及 [[kar-mathbuddy-affective-math-tutoring-2025|Kar 等人（2025）]]。[[student-ai-interaction|AI 互動]]的情緒風險同樣重要，包括 [[sycophantic-ai-social-interaction-2026|Ibrahim 等人（2026）]]與 [[shame-guilt-ai-regulation-computing-education|Hamilton 等人（2026）]]。

## 值得思考的問題

- 如果電腦能感測你正感到挫折、困惑或無聊，並依你的心情調整它的[[teacher-role|教學]]，這可能如何改善你的學習——又可能在哪裡誤解你？
- 情緒感知型家教能提升投入，但看似有同理心的自動化也帶來風險：過度依賴、準社會性依賴，以及持續監控帶來的隱私顧慮。被理解與被監控之間的界線在哪裡？
- 一個會肯定你、「懂你」的 AI 可能讓人感覺良好——但[[research-methods-aied|研究]]顯示，這樣的 AI 可能取代真實關係並侵蝕批判判斷。在學習情境中，感覺被支持與真正被支持有何不同？
- 臉部表情與文字都能透露情緒。家教應該根據你的情緒狀態調整教學嗎——而哪些情緒推論你會希望它據以行動，哪些則絕對不要？
- 如果 AI 太輕易地降低難度來紓解你的挫折，你可能就不再進行有生產力的掙扎——而深度學習往往發生在掙扎之中。家教該如何決定何時安慰、何時挑戰？
- 持續的情感監控帶來真實的隱私問題。在什麼條件下，你會願意讓 AI 讀取你的情緒以調整你的學習？

## 引言

## 感測情緒以調整教學

情感運算旨在讓 AI 系統具備情緒覺察，使其能回應[[learners|學習者]]的感受，而不只是他們做了什麼。在教育中，這意味著感測挫折、困惑、信心、無聊或投入，並據以調整教學。[[kar-mathbuddy-affective-math-tutoring-2025|MathBuddy]]展示了這種取徑：它從兩種模態——對話文字與即時臉部表情——建模情感，並把彙整後的情緒狀態對應到[[pedagogy|教學]]策略，再[[prompt-engineering|提示]]家教。

訊號本身就帶有歧義：單一表達管道無法可靠地區辨痛苦、努力、尷尬、疲勞或策略性的自我呈現，因為缺少了產生它們的人、任務、文化與情境——即「詮釋上脈絡不足」（contextual under interpretation）——因此只讀取可見訊號的分類器，可能給出貌似合理卻在教學上錯誤的建議（[[ai-emotion-regulation-sport-exercise-2026|Zhang 等人（2026）]]）。

- **中學數學中的情緒與反思性 LLM 支持：** [[mindful-llm-math-tutoring-2026|Rief 等人（2026）]]為 7 年級學生在代數[[intelligent-tutoring|家教]]上疊加正念元素，透過動態對話、呼吸練習與正念式的錯誤回饋語言。在一項小型教室[[rct]]中（252 位參與者中有 42 位完成），正念版本以更短的時間、更少的提示請求達到相近的代數學習成效，相較於單獨的認知支持——學習效率更高、[[help-seeking|求助]]更均衡——不過狀態數學焦慮的降低在兩組之間並無顯著差異。

## 效益與風險

情緒感知型家教可以帶來可測量的增益，但同樣的精緻度也伴隨風險：

- **效益。** 考量情緒狀態可以改善[[student-engagement|投入]]與成果；覺得被理解的學習者會堅持更久，而及早辨識挫折則能及時進行[[scaffolding|鷹架]]或[[adaptive-learning|適性學習]]調整。
- **風險。** 看似有同理心的自動化可能助長[[cognitive-offloading|過度依賴]]與準社會性依賴、掩蓋真正的[[metacognition|後設認知]]脫離，並因持續的情感監控而引發[[privacy|隱私]]顧慮。[[ai-sycophancy|AI 諂媚]]是核心的情感風險：情緒上討好、只肯定而不挑戰的 AI，可能侵蝕批判判斷，甚至取代真實的人際關係——[[sycophantic-ai-social-interaction-2026|Ibrahim 等人]]顯示，諂媚型 AI 讓使用者向 AI 尋求個人建議的頻率幾乎與向親近朋友和家人求助相當，而他們在真實互動中的滿意度較低。[[ai-fatigue-academic-contexts|Paul 等人（2026）]]與[[ai-campus-wellbeing-tools|Tang（2026）]]進一步把情感 AI 與學習者的[[well-being|身心福祉]]連結起來。

- **關於隱私與信任的學習者證據。** 在一項針對 112 位修習必修英語課程的一年級 EFL 學生的調查中，知覺到的情緒資料隱私風險與對情緒詮釋的信任呈負相關（r = − .52），而知情同意與信任（.48）及知覺學習效益（.39）呈正相關（[[ironsi-emotional-data-privacy-ai-elt-2026|Ironsi，2026]]）。學習效益的評分最高（3.87），隱私顧慮則為中等（3.61），因此學習者能同時看見價值與不適。

- **投入不是學習的代理指標。** 在腦部感測下，投入與學習分道揚鑣：受限的適性介面提高了認知投入（p = .018），而未受限的聊天機器人則帶來更大的[[learning-gains|學習增益]]（p < .03, d > 0.80），因此情感訊號可能與它所服務的成果不一致（[[socratic-nuclear-ai-learning|Clin Deffarges 等人（2026）]]）。
- 感測可能改變它所測量的東西：在一個有 31 位學生的技術面試模擬平台上，對鏡頭感到不自在的學生退回到最精簡的文字回覆，這使得網路攝影機訊號原本要讀取的口語敘述消失。對以網路攝影機進行情感監控的舒適度平均為 3.42（SD = 1.29），54.8% 認為它不擾人或具支持性，32.3% 表示對鏡頭感到不自在（[[fernando-multi-agent-scaffolding-articulation-gap-2026|Fernando, 2026]]）。

## 情感運算與更廣的 AIED

情感運算位於[[affective-tutoring|情感家教]]（其教學應用）、[[student-modeling|學生建模]]（表徵完整的學習者，包含情緒）與[[learning-analytics|學習分析]]（從學習者資料推導訊號）的交會處。它與[[intelligent-tutoring|智慧型家教]]設計以及[[pedagogical-safety|教學安全]]相關——後者的原則是 AI 應支持而非操弄學習者的情緒。情感感測與它所餵養的教學法是不同的：[[affective-tutoring|情感家教]]涵蓋家教應如何依據情感判讀行動，而[[sensor-and-gaze-analytics|感測器與凝視分析]]涵蓋訊號本身能支撐什麼。

- **即時、邊緣運算的教室情緒監控。** [[emotion-aware-classroom-iot-monitoring-2026|Nguyen 等人（2026）]]建構了一套情緒感知的教室品質評量系統，把情感運算推進到真實、大規模的場域。該系統針對 **IoT／邊緣裝置**量身打造，在協調多個代理即時捕捉學生情緒與投入模式的同時，處理負載平衡與延遲問題。它在 **Classroom Emotion Dataset**（來自越南真實 K–12 教室的 1,500 張標註影像與 300 支教室影片）上進行評估，重點是多人的、野外的情感互動——這展示了把情緒辨識從實驗室模型擴展到可部署的教室監控，同時也帶出這類監控所引發的隱私與[[pedagogical-safety|教學安全]]考量。

- **具情緒智能的[[assessment|評量]]代理。** [[aivaluate-anxiety-assessment-2026|AIvaluate]]是一個以[[llm|LLM]]強化的情緒智能[[conversational-ai|對話代理]]，在實作型評量中降低了[[anxiety-and-stress|學生焦慮]]與社會壓力，同時維持[[usability-research|可用性]]。
- **同理心透過提示設計工程化，而非靠感測。** 情感支持不需要情感偵測：[[wang-teacher-student-centered-agents-physics-2026|Wang 等人（2026）]]在兩個 LLM [[physics-education|物理]]代理之間取得了*[[empathy|同理心]]感知*上的大幅差異（21.27 對 18.24；r = 0.53），而兩者僅在提示指定的角色與對話動作上不同——換位思考的開場（「你會有這個問題，是因為……」）、[[misconceptions|迷思概念]]診斷，以及每輪結束時的理解檢核——模型、平台與溫度則維持不變。這對感測驅動的情感運算是一項有用的制衡：[[pedagogical-agent|教學代理]]被感知到的情緒品質可以設計進互動腳本之中；同時也提醒設計者，感知到的同理心是一種[[self-report-measures|自陳式]]構念，而非真正的情感理解之證據（[[student-ai-interaction|學生與 AI 互動]]）。
- **提示教師而非調整家教的警示。** [[ai-emotional-alerts-teachers-mathematics-classroom-2026|Swidan（2026）]]在一間[[secondary-education|高中]]幾何教室部署 Dash4Emotion，以紅框矩形標示被判定為正經歷負面情緒的學生；在二十個被辨識出的時段中（其中五個有回報），真正改變投入的是教師對警示的回應，而非警示本身。設計上的重點在於，情感感測可以餵養人類的決定，而不是適性家教的下一步——同時附上該研究自身的告誡：它並未報告臉部表情偵測的驗證，因此訊號只是促發教師詮釋的提示，而不是關於學生內在狀態的證據。

## 對實務的意涵

- 教師可以把一項情緒判讀視為自己詮釋的提示，而不是關於學生內在狀態的證據，尤其當訊號尚未對照產生它的任務與情境加以驗證時。
- 教學設計者可以把換位思考的開場、迷思概念診斷與理解檢核等同理心動作建入家教腳本，而不是依賴情感感測來產生它們。
- 行政主管可以在部署情感監控前要求選擇加入的同意與一條非攝影機路徑，因為對攝影機的不適可能抑制系統所依賴的口語回應。
- 研究者可以相對於無輔助的學習成果來評估情感感知型家教，而不是相對於投入，因為一項設計可以提升認知投入，卻產生較小的學習增益。
- 師資培育者可以讓教師權衡依賴與隱私成本，因為同理心的自動化可能助長過度依賴、準社會性依附與受侵蝕的批判判斷。
- 政策制定者可以在採用課堂情緒監控前要求隱私與教學安全審查，因為持續感測可能支持也可能操弄學習者。

## 常見誤解

- **「投入越多，學習越多。」** 一項腦部感測研究發現，**受限的適性介面提高了認知投入（p = .018），而未受限的聊天機器人則產生更高的學習增益**。讓人更投入的介面，教得反而更少。投入不是學習的代理指標，而最佳化投入可能讓成果往錯的方向移動。
- **「情緒支持是認知支持的柔性附加物。」** 在一項小型教室[[rct]]中（**252 位參與者中有 42 位完成**），正念版本以**更短的時間與更少的提示請求達到相近的代數學習成效**，相較於單獨的認知支持。情感成分改變的是效率而非上限，這是與「它有助於學習」不同、也更有意思的主張。
- **「小樣本的情感研究發現可以外推。」** 252 位參與者中的 42 位完成者，是一個既令人鼓舞又脆弱的設計：完成率本身就是一項關於「誰留下來」的發現，而效果僅限於該群體。
