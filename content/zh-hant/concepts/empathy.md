---
title: 同理心
created: "2026-12-09T04:04:59-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/empathy"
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
foundations: [ai-literacy]
pedagogy: [professional-training, experiential-learning, social-emotional-learning]
technology: [affective-computing, affective-tutoring, generative-ai, simulation, sensor-and-gaze-analytics]
ethics: [pedagogical-safety, privacy]
audience: [instructors, medical educators, curriculum designers, researchers]
level: [higher ed, k 12]
confidence: medium
connected_concepts: [affective-tutoring, affective-computing, social-emotional-learning, professional-training, simulation, medical-education, nursing-education, sensor-and-gaze-analytics, assessment-validity, self-report-measures, human-ai-collaboration, ai-sycophancy, pedagogical-safety, well-being, arts-and-media-education]
connected_articles: [zwolinski-teaching-empathy-real-virtual-ai-2026, nissan-nursing-empathy-computer-vision-2026, muller-role-prompted-gpt-empathetic-communication-2026, ismail-affective-domain-ai-healthcare-review-2026, lim-ai-wearables-environmental-empathy-2024, shastry-gray-empathy-offloading-2026, ai-empathy-scale-psychometric-evaluation-2026, empathy-coaching-chatbot, wang-teacher-student-centered-agents-physics-2026, akbaba-nursing-ai-experiences-tam-2026, wu-ai-empathetic-communication-learning-2026, carlo-complexities-gaps-risks-simulating-empathy-2026, borg-self-experienced-empathetic-behaviour-patterns-2026, spangenberger-chatting-llm-elicits-affective-cognitive-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **同理心** —— 理解他人視角並分享其感受的能力，連同以幫助回應的衝動，以及帶著關懷依此理解行動的技巧。

> **同理心** —— 同理心從三個方向同時進入教育：它是[[teacher-role|教育者]]試圖教導的成果、試圖測量的構念，也是 AI 系統日益被宣稱能展現的東西。這三方面的證據都不齊整。教同理心是有效的——角色扮演、VR 與 LLM 對話都能產生可測量的前後測增益——但當體驗愈不[[embodied-learning|具身]]，效果就愈縮小，而比較研究把媒體形式與任務時間混在一起。測量同理心比教它更難：觀察者評分彼此一致，而[[sensor-and-gaze-analytics|電腦視覺代理指標]]在身體接觸上一致、在眼神接觸上不一致、在微笑上則反轉。AI 能大規模演練具同理心的對話，但控制最嚴謹的研究顯示，自我評估的能力上升，卻沒有觀察到的表現檢核。而最新的顧慮方向相反：相信 AI 能提供同理心，會讓人更不願意自己提供（[[shastry-gray-empathy-offloading-2026|Shastry & Gray，2026]]）。

## 值得思考的問題

- 如果角色扮演、VR 與聊天機器人都能提高同理心分數，那麼差異是學習，還是任務時間？
- 一位護理學生對著疼痛的病人微笑：觀察者讀到的是不協調，微笑偵測器讀到的卻是溫暖。[[assessment|評量]]該相信哪一個？
- 多數關於 AI 輔助同理心訓練的研究，測量的是信心而非觀察到的行為。如果信心上升而行為沒有改變，是訓練失敗了，還是只是尚未被檢驗？
- 當聊天機器人溫暖地回應，學生會說自己感到被理解。那是同理心、同理心的展演，還是無論是哪一種都同樣重要的東西？
- 如果人們一旦相信 AI 做得到，就把同理的責任卸載出去，這對一套部分透過 AI 練習來教同理心的課程意味著什麼？
- 誰該決定同理心是否為可評分的成果——而對於準確卻不溫暖的學生，又會如何？

## 引言

同理心通常至少被拆解為兩個成分：認知成分，即觀點取替；以及情意成分，即共享他人的感受；有些論述再加上動機成分，即助人的衝動。個人苦惱——對他人受苦的嫌惡反應——經常被一併測量，且其表現與其餘成分不同。這對教育之所以重要，是因為各成分可用不同方式教導，也能以不同程度的成功加以測量。

AI 從三個截然不同的位置進入，而把它們混為一談，正是文獻中混淆的主要來源。

1. **AI 作為教導人類同理心的教學方法。** [[simulation|模擬]]、VR 具身、以 LLM 生成角色進行的角色扮演，以及用來讓他人經驗變得鮮明的[[generative-ai|生成式]]影像。
2. **AI 作為測量工具。** 用電腦視覺在錄製的模擬中為身體語言評分，或是以同理心為一種在[[student-ai-interaction|AI 互動]]中展現的性向來處理的量表。
3. **AI 作為具同理心的行動者。** 扮演病人、教練或伴侶、被設計成看起來善解人意的[[conversational-ai|聊天機器人]]，這帶出一個問題：那份同理心是真實的、展演的，還是人類接觸的替代品。

前兩者關於[[learners|學習者]]；第三個關於系統。把兩者混在一起的頁面，會產生「AI 提升同理心」這類主張，而它其實意味著三件不同的事。

當同理心本身被委派給機器，[[deskilling|技能退化]]也會觸及情意領域。

## 同理心可以教嗎？

這項直接比較在設計上異常乾淨，在執行上卻異常混淆。[[zwolinski-teaching-empathy-real-virtual-ai-2026|Zwoliński 等人（2026）]]把一門無障礙課程的 64 位碩士生隨機分派到三種情境：以輪椅、老化模擬衣與懷孕模擬器進行的真實世界角色扮演；在 VR 實驗室中使用同一套設備；或是與 ChatGPT-4.0 進行角色建構對話。三組在 Davis 人際反應指數量表上都有顯著進步。角色扮演進步 13.2%，VR 進步 11.6%，AI 情境進步 8.8%。只有個人苦惱在組間有顯著差異。

這個排序很直覺，解讀卻不然。三種情境分別進行約 125、87 與 42 分鐘，因此該研究把媒體形式與劑量放在一起比較。說一段 42 分鐘的 [[llm|LLM]] 對話所產生的增益小於兩小時的具身練習，是公允的；說具身每分鐘的價值是它的三倍，則不公允。作者對這項混淆說得很明白，而他們學生自己的建議——結合 VR 的可重複性、真實世界的感官豐富度與 LLM 的調適性——是對證據的合理解讀。

[[medical-education|健康專業]]文獻增加了規模，卻沒有增加多少因果上的清晰度。[[ismail-affective-domain-ai-healthcare-review-2026|Ismail 與 Zafira（2026）]]回顧了 17 項關於 AI 促進情意領域發展的研究，發現介入集中於溝通訓練、虛擬病人、反思性[[feedback|回饋]]、壞消息告知模擬與 OSCE 式評量。多數報告的是信心、自我效能、反思性投入或自覺溝通技巧的增益。關於同理心本身、情緒回應性、關係真實性與非語言溝通的證據仍然有限。這正是核心發現：一個意圖教同理心的領域，測量到的多半是安心感。

第四條研究路線把這種模糊性說得更明白：穿戴式喚醒感測器與 AI 生成影像可以讓他人的處境變得鮮明，但皮膚導電度上升是喚醒的證據，不是同理心的證據，而這條路線的研究往往就停在這裡（[[lim-ai-wearables-environmental-empathy-2024|Lim 等人，2024]]）。

## 同理心可以測量嗎？

觀察者評分是最接近參考標準的東西，而其表現尚稱合理。在 [[nissan-nursing-empathy-computer-vision-2026|Nissan 等人（2026）]]的研究中，兩位教師以一份 12 題量表（α = 0.91）與一套六手勢量表（α = 0.93）為錄製模擬中的 37 位護理學生評分，手勢評分與量表的相關為 0.41 至 0.63。

演算法說出更有趣的故事。身體接觸偵測與四項觀察者測量一致，相關為 0.46 至 0.54。眼神接觸與熱區圖偵測則與觀察者判斷沒有顯著關聯。而微笑偵測器與三項觀察者測量呈*負*相關，與總體同理心的相關為 r = −0.322，因為觀察者看到的是學生對著疼痛的病人微笑，並將其讀成緊張或不協調。訊號是真的；解讀卻反了。這與[[sensor-and-gaze-analytics|感測與凝視分析]]中所記錄的推論落差相同，只是這裡的利害是一門臨床課程的成績。

[[self-report-measures|自我報告量表]]占據另一端。生成式 AI 互動同理心量表把同理心視為一種在 AI 使用中展現的人類性向，詢問受試者自身的認知、情意與動機反應；其初步因素結構並未重現預定的六個向度（[[ai-empathy-scale-psychometric-evaluation-2026|Kang 等人，2026]]）。性向問卷與行為觀察不可互換，兩者也都不能取代病人對那次接觸是否令人感到關懷的評分。

## AI 能演練同理心嗎？

可以，至少在演練這部分。[[muller-role-prompted-gpt-empathetic-communication-2026|Müller 等人（2026）]]讓 162 位醫學生在四種情境之一與角色提示的 GPT-4o 進行一次對話——共享決策、動機式晤談、性傳染病諮詢、告知壞消息——在平均 13 個回合之後，自評溝通能力從 0–10 量表的 5.89 上升到 6.83（d = 0.58）。學生對[[ai-feedback-quality|AI 回饋]]的實用性評分為 10 分中的 7.92，但回饋適切性並未預測增益（r = 0.08）。研究沒有對照組。

同樣的模式反覆出現：一段簡短、低利害的演練產生大幅的自我效能增益，而其機制更可能是演練本身，而非模型的評論。這不是捨棄工具的理由。標準化病人昂貴、稀缺且需要排程；聊天機器人這些都不是，而一個已經談過一次壞消息告知對話的學生，會以不同的方式使用標準化病人課程。這是停止把增益稱為能力證據的理由。

當同理心是一種對話品質而非技能時，證據就落在知覺上。[[wang-teacher-student-centered-agents-physics-2026|Wang 等人（2026）]]固定模型、平台與溫度，只改變提示中的角色與對話動作，便產生大幅的知覺同理心差異（21.27 對 18.24，r = 0.53）。就學生所體驗的意義而言，同理心可以被腳本化。把同理心腳本化在教育上是否為善，是另一個問題。

## 替代問題

最新的研究方向追問：AI 的同理心對人類的同理心做了什麼。[[shastry-gray-empathy-offloading-2026|Shastry 與 Gray（2026）]]在四項分別有 249、494、743 與 737 位參與者的研究中發現，人們愈相信 AI 有能力提供情緒支持，自己就愈不願意提供——即同理心卸載——且在控制特質同理心與先前 AI 使用後仍成立。當支持來源被指名時，參與者表示自己對 AI 的卸載會少於對朋友或治療師的卸載，因為他們對 AI 同理能力的評價較低。在一項行為測量上，那些說自己不會卸載的參與者，實際寫下的同理詞彙較少、漠然詞彙較多。

對教育而言，這有兩面。一套用 AI 練習同理心的[[curriculum-design|課程]]，可能正在建立這項技能；一種把情緒支持導向聊天機器人的校園文化，則可能正在侵蝕使用它的動機。這兩種效果可以並存，而目前文獻中沒有任何研究同時測量它們。

## 對實務的意涵
- **分開這三個問題。** 當有人主張 AI 提升同理心，先問他們指的是教人類、測量人類，還是模擬同理心。三者證據不同。
- **不要接受把[[self-efficacy|自我效能]]當成同理心成果。** 信心很便宜，幾乎任何演練之後都會上升；觀察、標準化病人或病人評分才是真正重要的測量。
- **把視覺分數當成第二讀者。** 身體接觸偵測可用於[[formative-assessment|形成性回饋]]；微笑與眼神接觸偵測則不行，除非有模型所不具備的情境脈絡。
- **把時間也編進預算，而不只是媒體形式。** 比較研究把兩者混在一起，而一個只花四分之一時間的較便宜方法，仍可能是更好的選擇——只是不等價。
- **留意卸載。** 如果 AI 成為情緒支持的預設管道，你試圖教導的同理心可能正被悄悄外包。

## 常見誤解

- **「AI 可以教同理心。」** AI 可以支持演練與[[reflection|反思]]；最嚴謹的回顧發現，同理心作為成果的證據有限，而控制最好的訓練研究測量的是自我評估。
- **「同理心就是溫暖的語言。」** 知覺到的同理心可以單靠[[prompt-engineering|提示設計]]製造出來，這是關於知覺的證據，不是關於理解的證據。
- **「微笑代表溫暖。」** 在令人痛苦的臨床接觸中，觀察者把微笑讀成不協調，而臉部動作偵測器讀成正向情感。情境是那個缺失的變項。
- **「自我報告量表測量同理心。」** 它們測量的是性向或自我概念；它們不測量一次接觸中的行為。
- **「愈沉浸愈好。」** 沉浸式方法顯示較大的增益，但成本與時間是好幾倍，而這些比較並未讓暴露量相等。
