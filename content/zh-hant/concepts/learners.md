---
title: 學習者
created: "2026-12-09T04:28:17-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/learners"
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
foundations: [agency, learner-identity, ai-literacy]
pedagogy: [self-regulated-learning, motivation, metacognition, student-engagement, help-seeking, prior-knowledge, desirable-difficulties]
technology: [student-modeling, knowledge-tracing, simulating-students, adaptive-learning, personalized-learning]
ethics: [equity-in-ai-education, inclusive-learning]
level: [higher ed, k 12, adult learning]
audience: [learners, instructors, researchers]
connected_faqs: [how-ai-impacts-students, does-ai-help-students-learn, reducing-over-reliance, study-with-ai]
confidence: high
connected_concepts: [differential-effects-across-learner-groups, student-experience, learner-identity, agency, student-ai-interaction, cognitive-offloading, self-regulated-learning, help-seeking, metacognition, motivation, self-efficacy, student-engagement, prior-knowledge, student-modeling, knowledge-tracing, simulating-students, ai-literacy, equity-in-ai-education, well-being, misconceptions, stakeholders, assessment]
connected_articles: [uneven-impact-generative-ai-student-learning-2026, student-perceptions-ai-study-productivity-2026, student-llm-interaction-taxonomy-review-2026, student-ai-conversations-cognitive-engagement-2026, layer-sensitive-cognitive-offloading-writing-2026, genai-performance-vs-learning, shaw-nave-cognitive-surrender-2026, metacognitively-discordant-completion-genai-2026, verification-quality-reliance-calibration-genai-2026, simulating-students-llm-review-2026, stanbkt-bayesian-knowledge-tracing, demographic-signals-llm-student-assessment-2026, ai-literacy-learning-engagement-psych-capital-2026, genai-student-experiences-uk-he-survey-2026, mulisa-students-genai-integrity-perspectives-2026, munoz-misconduct-allegation-evidence-2026, wright-transcription-not-generation-2026, sharma-judgment-visible-genai-assessment-2026, harerimana-remote-proctoring-nursing-scoping-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **學習者** —— 其知識、技能與理解透過學習、練習或教學而改變的人，無論是在正式課程、職場、自主學習或日常情境中。

> **綜合：** 學習者是[[ai-education|教育中的 AI]] 的主要受眾——[[k-12]]、[[higher-ed|高等教育]]與[[adult-learning|成人學習]]中的學生，他們的工作、理解與自我感受如今都受到 AI 形塑。學習者這一側的概念構成同一個家族：學習者經歷了什麼（[[student-experience|學生經驗]]）、他們正在成為誰（[[learner-identity|學習者身分認同]]）、他們仍選擇什麼（[[agency|能動性]]）、他們實際如何與工具互動（[[student-ai-interaction|學生與 AI 的互動]]）、他們的努力與[[self-regulated-learning|自我調節]]在工具之下是否撐得住（[[cognitive-offloading|認知卸載]]），以及 AI 系統如何對他們建模（[[student-modeling|學生建模]]）。貫穿這批研究反覆出現的發現是：同一項工具對不同學習者的幫助與傷害並不相同——獲益集中在[[prior-knowledge|先備知識]]、[[ai-literacy|AI 素養]]與驗證習慣本來就存在的地方，而反轉則集中在 AI 取代了任務原本要建立之思考的地方。

## 值得思考的問題

- 在你自己的情境中，一項新的 AI 工具會先觸及哪些學習者，又會把哪些人留在後面——你為什麼這樣判斷？
- 研究經常報告，學生*相信* AI 幫助了他們，而無輔助的測量卻顯示沒有增益、甚至退步。如果學習者自己的說法是不可靠的證據，你會接受什麼作為「學習確實發生」的證據？
- 本頁把學習者同時描述為使用 AI 的人，以及 AI 所建模的對象（[[student-modeling|學習者模型]]、[[knowledge-tracing|知識追蹤]]、[[simulating-students|模擬學生]]）。關於學習者的模型應該在哪些地方為教學提供資訊，又應該在哪些地方停止被信任？
- [[self-regulated-learning|自我調節]]與[[prior-knowledge|先備知識]]決定了 AI 的支持會變成學習還是替代。這是一個需要補救的學習者缺陷、一個需要解決的設計問題，還是一個需要修正的評量問題？
- 如果某一群學習者使用某項 AI 工具成效不佳，工具的設計者通常是最後才知道的人。在你的機構裡，一套在部署前後聽取學習者意見的例行做法，實際上會長什麼樣子？
- [[agency|學習者能動性]]與[[learner-identity|身分認同]]和成就一樣岌岌可危。其中哪一項你不願意用來交換可測量的[[learning-gains|分數提升]]——而你的評量設計會讓這個拒絕被看見嗎？

## 引言

學習者在研究中以兩種非常不同的樣貌出現，而把兩者混為一談，是這個領域多數混淆的來源。在第一種樣貌裡，學習者是**使用 AI 的人**：他們提問、接受或抵抗答案、失去或保住立足點，並報告支持、愧疚、焦慮與依賴的經驗。在第二種樣貌裡，學習者是**AI 系統所建模的對象**：[[knowledge-tracing|知識追蹤]]裡的一項技能估計、[[cognitive-diagnosis|認知診斷]]裡的一個潛在狀態，或是一個代替真實學習者的[[simulating-students|模擬學生]]。關於第一種的證據來自問卷、訪談、紀錄分析與實驗；關於第二種的證據來自測量機器本身——而關於學習者的模型是一項主張，不是一位學習者。

這兩種樣貌需要不同的證據，而以下列出的學習者這一側概念把它們區分開來、說明它們如何關聯，並連結其背後的研究。[[stakeholders]]涵蓋同一個領域的另一側——[[teacher-role|教師]]、[[administrator|行政人員]]、設計者與政策制定者——這兩頁應該一起讀。

## 誰算得上是學習者

研究處理的學習者涵蓋正規教育的全部範圍：[[k-12]]學生、[[higher-ed|大學]]生、[[vocational-education|技職]]與[[professional-training|專業]]學習者，以及[[adult-learning|成人]]與[[lifelong-learning|終身]]學習者，包括[[special-education|身心障礙學習者]]、[[neurodiversity|神經多樣]]學習者與[[multilingual-learning|多語]]學習者。有兩項慣例很重要。第一，「學習者」與「學生」並不是有意義地可互換：*學生*指稱一種機構角色，*學習者*指稱一種活動，而一個人可以是其一而不是另一（[[professional-training|職場訓練]]中的員工是學習者，但不是學生）。第二，學習者不是同質的群體，而這種異質性正是研究不斷浮現的東西——[[prior-knowledge|先備知識]]、[[self-regulated-learning|自我調節]]、語言、取用機會與障礙狀態，都會改變一項 AI 工具是否有幫助。

## 學習者經歷了什麼

[[student-experience|學生經驗]]是 AI 在教育中最被研究的向度之一，其核心教訓是效果混合而不一致。[[student-perceptions-ai-study-productivity-2026|關於學習生產力的調查研究]]發現，學習者報告了真實的效率增益——92.3% 表示 AI 改善了他們的理解——同時存在一個被標題數字掩蓋的落差：只有 38.5% 表示它減少了整體學習時間，而有一半的人表示有時會依賴 AI，而不是試著獨立學習。[[uneven-impact-generative-ai-student-learning-2026|對依賴模式的分析]]走得更遠：[[ai-literacy|AI 素養]]與評估能力程度不同的學生，最後與工具建立起性質上不同的關係，因此同一套課程政策對不同學習者產生不同結果——對某些人是支持，對另一些人是替代。[[genai-student-experiences-uk-he-survey-2026|學生用自己的話描述最小努力原則的拉力]]，而[[academic-integrity|學術誠信]]與[[misconceptions|迷思概念]]兩頁把它當成設計與政策問題，而不是道德問題。

情感與認知的故事並行：[[anxiety-and-stress|焦慮與壓力]]與[[well-being|身心福祉]]記錄了對被超越、對被指控不端，以及對正在攻讀之學位價值的焦慮。學習者對 AI 的心智模型——他們認為它是什麼、認為它用來做什麼——位在他們能否妥善使用它的上游，這就是為什麼[[misconceptions|迷思概念]]與[[framing-ai-use-for-students|為學生界定 AI 使用]]貫穿學習者這一側的研究。

學習者的敘述也讓主導學習者政策的誠信故事更複雜。[[mulisa-students-genai-integrity-perspectives-2026|對一所衣索比亞大學 27 位大學生的訪談]]發現，生成式 AI 的使用幾乎普遍，同時對其[[ethics|倫理]]解讀真正分歧——多數人認為這些工具提升了他們的成就，少數人稱在課程作業中使用是不端，而幾乎所有人都描述了一個不公平的競爭場域：使用 AI 的人分數高於勤勉的獨立工作者，其中一人把這種效果描述為扼殺了他的勤勉感。在文獻中，不端程序裡學生這一側比使用這一側更薄，但[[munoz-misconduct-allegation-evidence-2026|對 1,162 件 GenAI 指控的案卷分析]]顯示，當機構的回應到來時學習者面對的是什麼。最常被援引的證據是評分最低的那一類，沒有任何最低證據門檻決定案件是否推進，而證據薄弱的學生則被推向申訴。

## 身分認同、能動性與作者身分

學習者這一側的研究不只關於結果。[[learner-identity|學習者身分認同]]問的是學習者相對於一個學科、相對於 AI 正在成為誰，而證據指向兩個方向：設計良好的使用可以為學科[[belonging|歸屬]]搭建鷹架，而外包則可能侵蝕「這份工作屬於我自己」的感受。[[agency|能動性]]問的是學習者仍控制什麼。這個領域把兩者都視為真正岌岌可危的事，而不是成就的柔性附加物：一個用 AI 產出正確結果、卻不再認得背後推理的學習者，失去了成績不會記錄下來的東西。作者身分問題正是學習者自己最掙扎之處。[[mulisa-students-genai-integrity-perspectives-2026|就 GenAI 與誠信受訪的學生]]主張作品具原創性，因為不存在其他作者——「如果這不是我的原創想法，那會是誰的？」——而另一些人則結論作品並不代表他們。有人推理出應承認工具是它不可能成為的共同作者，因為 AI 不是人。

## 與 AI 互動：學習者實際做了什麼

[[student-ai-interaction|學生與 AI 的互動]]一頁蒐集了學習者向 AI 要求什麼、他們的提示與對話如何演變，以及為什麼互動品質比取用機會更能預測[[learning-gains|學習成果]]。[[student-llm-interaction-taxonomy-review-2026|一篇涵蓋 33 項研究、46 種分類架構的快速範疇回顧]]發現該證據基礎在概念上碎裂。各研究在資料來源、分類架構與分析單位上不同，因此「優質互動」在它們之間還不是一個可比較的構念，而該回顧的呼籲是建立一套以學習為導向之[[llm|大型語言模型]]使用的收斂分類法，而不是主張這樣的分類法已經存在。[[student-ai-conversations-cognitive-engagement-2026|對對話內容的研究]]發現學生會以各自特有的方式自我約束，[[student-engagement|投入]]程度從追問與檢驗主張，到接受第一個看似合理的答案都有。[[help-seeking|求助]]提供較早的框架：求助是一項技能，而向錯誤的協助者、以錯誤的方式求助，是 AI 並未消除的已知失效模式。

## 努力、自我調節，以及表現與學習的落差

這是學習者這一側證據最具後果的地方，因為它把學習者*帶著 AI 能做什麼*與*沒有 AI 能做什麼*分開。

[[cognitive-offloading|認知卸載]]蒐集過度依賴的證據；[[genai-performance-vs-learning|Yan 等人（2025）]]指出核心方法論要點：有輔助的表現與無輔助的能力必須分開測量。[[layer-sensitive-cognitive-offloading-writing-2026|對寫作的層級敏感研究]]把表面、結構、想法與推理的卸載分開，並發現受支持表現最高出現在限制最少的條件，同時八週後的獨立表現最低。[[shaw-nave-cognitive-surrender-2026|Shaw 與 Nave 的認知投降論述]]指出讓委派成為習慣而非策略的那種傾向。[[metacognitively-discordant-completion-genai-2026|後設認知失調]]記錄了令人不安的中間案例——學習者察覺自己不懂，卻仍然提交——而[[verification-quality-reliance-calibration-genai-2026|驗證研究]]顯示「檢查」本身是一項分級的技能，不是二元習慣。在設計這一側，[[desirable-difficulties|有益的困難]]與[[reducing-ai-misuse|減少 AI 誤用]]蒐集了能恢復任務原本所需努力的那些介入。

## 作為模型的學習者

學習者這一側概念中技術系譜最長的，是把學習者表徵給系統的那些。[[student-modeling|學生建模]]涵蓋這個家族：[[knowledge-tracing|知識追蹤]]估計技能隨時間的習得，[[cognitive-diagnosis|認知診斷]]定位特定的迷思概念，以及消費這些估計的[[adaptive-learning|適性]]與[[personalized-learning|個人化]]系統。[[simulating-students|模擬學生]]與[[simulating-students-llm-review-2026|其回顧]]把[[simulation|模擬]]當成檢驗[[intelligent-tutoring|教學輔導系統]]、以及在真實學習者不可得時生成資料的方式——一個被明確標示為暫代的替身，而不是替代品。這批文獻貫穿著兩項告誡：模型的估計是從行為推得的推論，對題目與介面的建構方式很敏感；而[[demographic-signals-llm-student-assessment-2026|對人口特徵訊號的研究]]顯示，評量系統可能捕捉到從未打算成為構念一部分的學習者身分代理變項（語言、背景）。[[self-report-measures|自我陳述測量]]涵蓋研究這一側的鏡像問題：學習者對自己學習所說的，往往與他們實際能做的不同。

## 學習者之間的公平

因為效益追隨先前的優勢，學習者這一側的工作與[[equity-in-ai-education|公平]]不可分。[[digital-divide|數位落差]]與付費模型層級的取用，決定誰能得到最強的工具；[[bias-mitigation|公平]]顧慮主導學習所得的模型如何對待不同群體；[[inclusive-learning|融合學習]]、[[accessibility|可及性]]、[[special-education|特殊教育]]與[[neurodiversity|神經多樣性]]涵蓋那些需求被預設設計忽略的學習者。這批研究的實務教訓是：「AI 幫助學生」不是一項發現——發現永遠是*哪些*學生、在*什麼*條件下、帶著*什麼*先備知識與取用機會。有兩個群體承擔了這份風險中不成比例的份額。[[wright-transcription-not-generation-2026|Wright（2026）]]主張，圍繞「[[generative-ai|生成式 AI]]」而非圍繞功能所寫的禁令，會一併捕捉到把學習者已自行撰寫之作品轉換格式的轉錄工具，因此隨之而來的偽陽性最重地落在依賴語音轉文字與 OCR 的身心障礙學習者身上，包括在 AI 驅動的 OCR 已取代停售輔助軟體的地方。[[harerimana-remote-proctoring-nursing-scoping-2026|一篇關於遠距監考的範疇回顧]]就評量條件提出平行論點，發現連線品質、資料成本與裝置故障決定誰根本能被評量——這是公平的發現而非技術的發現，且集中在低中收入環境。

## 學習者這條軸線如何定位

學習者這條軸線要與[[stakeholders|利害關係人]]一起讀，以理解學習者周遭的人；並與[[pedagogy|教學法]]及[[learning-design|學習設計]]一起讀，以理解教師如何使用這些發現。[[assessment]]決定哪些學習者能力曾經被看見；[[limitations-in-aied-research|AIEd 研究的限制]]說明了為什麼學習者這一側的證據有那麼多是短期的、自我陳述的，且建立在便利樣本上；而[[misconceptions|迷思概念]]通常是學習者自己的入口。

## 對實務的意涵

**給講師**

- 問學習者*做了什麼*，而不是只問他們感覺如何。感受到的理解（92.3%）與收回的時間（38.5%）差距足夠大，若據其一而假設另一，會誤導課程設計。
- 從結構上對抗最小努力的拉力，而不是倚賴學習者的德行，因為這種拉力已被記錄為對任務設計的正常反應。
- 事先向學習者說明若遭指控將面對的程序，因為程序證據顯示傷害往往就落在機構的回應上。

**給開發者**

- 不要行銷學習者自己並未回報的時間節省。同時提供理解與時間兩項指標，並分開標示。
- 為非學生的學習者設計：職場與自主導向的使用者，並不具備你的預設值可能假設的註冊情境。

**給研究者**

- 在取樣時明確保留學習者／學生的區別，並報告這項區別排除了誰。
- 既研究使用者，也研究被指控者；程序這一側是這批文獻較薄的一半。

## 常見誤解

**「學習者與學生是同一群人。」** 它們並不是有意義地可互換：*學生*指稱一種機構角色，*學習者*指稱一種活動，而一個人可以是其一而不是另一——[[professional-training|職場訓練]]中的人是從事了這項活動，而不是持有這個角色。把兩者混為一談，會把證據基礎窄化為擁有註冊紀錄的人，並悄悄丟掉[[self-directed-learning|自主]]學習者，以及[[lifelong-learning|終身學習]]研究所關注的那些成人與專業人士。

**「學習者報告 AI 改善了他們的理解，所以它替他們省下了時間。」** 這兩項主張在調查資料中是分開的。在關於學習生產力的研究中，**92.3%** 表示 AI 改善了他們的理解，而只有 **38.5%** 表示它減少了整體學習時間。標題數字描述的是感受到的理解；其下的落差顯示，改善的理解與收回的時間是不同的結果，而被廣泛複述的「AI 省時間」主張，是由較小的那個數字所承載。

**「學生用 AI 抄捷徑是道德上的缺陷。」** 最小努力的拉力是設計與政策問題，而不是品格問題——學生用自己的話描述了它，而[[reducing-ai-misuse|誤用]]與[[academic-integrity|誠信]]文獻把槓桿放在任務與環境設計上。用道德來框架它，對於同一個學生為何在兩門課中行為不同，什麼都解釋不了。

**「一旦提出不端指控，證據就在那裡。」** 案卷顯示的立足點更弱：被援引的是評分最低的證據，沒有證據門檻決定案件是否推進，而薄弱的案件最後落到申訴。只記錄學習者的使用、卻不記錄他們暴露於指控的程度，只涵蓋了經驗的一半。
