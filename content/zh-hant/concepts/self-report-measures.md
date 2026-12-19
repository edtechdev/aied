---
title: 自我報告測量
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/self-report-measures"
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
pedagogy: [self-efficacy, student-engagement]
assessment: [assessment-validity, educational-measurement, learning-gains]
ethics: [trust-calibration]
research_method: [survey]
audience: [researchers, instructors]
page_kind: [evaluation]
connected_faqs: [evaluating-ai-interventions-methods, does-ai-help-students-learn, reporting-interpreting-aied-research]
confidence: high
methods: [quantitative-research, research-methods-aied, qualitative-research]
connected_concepts: [interpreting-and-applying-aied-research, educational-measurement, self-assessment, research-methods-aied, quantitative-research, qualitative-research, mixed-methods-research, assessment-validity, item-response-theory, ai-literacy, trust-calibration, learning-gains, student-engagement, self-efficacy, learning-analytics]
connected_articles: [adaptive-pretesting-retention, ai-literacy-assessment-misalignment, ai-literacy-self-assessment-questionnaire-primary-2025, ai-use-critical-thinking-medical-students-2026, ai-vocational-education-training-review, assessing-teachers-ai-literacy-measurement-tools-2026, capability-decision-model-teacher-readiness-2026, competent-generative-ai-use-measures-review-2026, engagement-intensity-learner-modeling, genai-motivation-engagement-2026, genai-student-experiences-uk-he-survey-2026, hawkins-feedback-literacy-ai-essay-writing, high-school-genai-acceptance-tam-physics-2026, huang-genai-academic-information-resources-2026, jarvie-jiving-llms-programming-self-efficacy-2026, jelson-students-chatgpt-essay-writing-2026, jin-glat-genai-literacy-assessment, kares-xai-evaluation-alignment-2027, kharbach-k12-ai-literacy-frameworks-scoping-review-2026, martinez-genai-accessibility-minnesota-educators-2026, mejeh-fromm-srl-adaptive-learning-feedback-2026, moreira-choez-explainable-ml-faculty-digital-competence-2026, najem-behavioral-clustering-adaptive-learning-recommendation-2026, onodipe-enhance-not-replace-ai-classroom-2026, pause-ai-cognitive-offloading-self-reflection-2026, pinto-student-ownership-ai-agents-code-2026, pramod-agentic-ai-motivational-pathways-2026, predicting-attrition-competitive-programming, same-construct-same-conclusion-self-report-vs-performance-2026, student-genai-use-views-writing, student-llm-interaction-taxonomy-review-2026, tischkau-ai-simulated-patient-formats-2026, tracing-genai-literacy-interaction-patterns, voice-based-ai-feedback-interviews-higher-ed-2026, yahya-generative-ai-inquiry-based-learning-review-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **自我報告測量** —— 由被研究者本人同時作為資料來源的工具：問卷與調查、訪談、日誌、自評能力、自估使用量、知覺到的學習，以及滿意度。它們是[[ai-education|教育中的 AI]]研究的骨幹——139 項研究帶有調查法的標籤，多於任何其他設計，僅次於實驗與[[benchmark|基準測試]]——也是觸及態度、信念、意向與[[self-efficacy|自我效能]]的唯一可行方式。它們的限制是範疇性的，而不是統計性的：自我報告無法測量行為或學習，只能測量某人對行為或學習的說法，而在這份研究基礎中，兩者脫鉤的頻率高到本身就足以構成一項發現。

## 值得思考的問題

- 如果一項研究說學生「回報高度投入」，究竟測量了什麼——而你需要看到什麼，才能斷定他們真的投入了？
- 在一項研究中，自評與客觀測量的[[teacher-role|教師]][[ai-literacy|AI 素養]]，在四個向度上的相關僅為 r = 0.07 至 r = 0.24。你自己的[[self-assessment|自評]]最可能在哪裡偏離同一技能的測驗，為什麼？
- 滿意度容易測量，也容易改善——一個被調校成討使用者歡心的系統，在這項指標上會拿高分。為什麼這會讓滿意度成為學習的拙劣成果指標，而你又會改測什麼？
- 「幾乎所有學生都在課業上使用 AI」這個說法來自詢問學生。相對於記錄使用，詢問可能在哪兩個方向出錯？
- 一項調查在 31% 的回覆率下得到 112 份回覆，或從 572 份邀請中得到 90 份回覆。在接受它的百分比之前，你想知道關於「誰沒有回答」的什麼？
- 當一項研究把兩個在同一時點測量的自我報告變項做相關，你能為這個相關想出多少種各自獨立的解釋——而什麼設計能排除它們？
- 如果你要指導某人做一項小型評估計畫，你會讓哪些主張用問卷來支持，又會堅持哪些必須有日誌、表現或觀察證據？

## 引言

自我報告的範圍遠大於問卷。它包括使用 Likert 與其他評分格式的[[quantitative-research|橫斷面調查]]、由[[qualitative-research|質性研究者]]進行的訪談與焦點團體、日誌與經驗取樣、自評技能或信心、對工具使用頻率的回溯估計，以及被當作成果處理的知覺學習或滿意度。把它們統一起來的，是回應者的知識論位置：他們是在報告自己，而不是被觀察。

這不是需要為之道歉的弱點。許多有意思的構念——動機、[[anxiety-and-stress|焦慮]]、[[trust-calibration|信任]]、知覺有用性、[[student-engagement|學生投入]]意向——都是沒有任何日誌檔會記錄的內在狀態，而詢問是唯一站得住腳的觸及方式。問題出現在自我報告被用來支持它承載不了的主張時，這本質上是效度問題：工具是否測量了它所稱的構念，以及所提出的主張是否屬於自我報告看得見的那類事物。這個關切屬於[[educational-measurement|教育測量]]與[[assessment-validity|評量效度]]；更窄的問題是，當教育中的 AI 研究特別倚重自我報告時會發生什麼，以及證據基礎在哪裡顯示它崩解。

**與鄰近概念的關係。** [[research-methods-aied|研究方法]]編目各種設計及其優勢與限制，包括調查研究與 SEM 研究。[[quantitative-research|量化研究]]涵蓋數值方法這個家族。[[educational-measurement|教育測量]]涵蓋工具發展、[[item-response-theory|項目反應理論]]與心理計量驗證。測量工具與資料來源是更窄的主題：自我報告能與不能建立什麼、人們所報告的與他們所做的之間反覆出現的落差，以及如何批判性地閱讀一項自我報告的發現。

## 自我報告能建立什麼、不能建立什麼

自我報告適合態度、信念、意向、對工具的感受、情意狀態，以及自評的信心或困難度。一項涵蓋 394 項 GenAI 高等教育研究的範疇回顧發現，調查量表是最常被報告的[[assessment|評量]]方法（269 項研究，68.3%），領先測驗／小考／[[rubrics|評分規準]]（185，47.0%）與成品分析（167，42.4%）（[[mapping-genai-higher-ed-scoping-review|Lin 等人（2026）]]）。它不適合行為，也完全無法測量學習：一個人相信自己學到了東西，本身只是一種知覺，而知覺學習與[[learning-gains|學習增益]]是不同的量。

後果是一組在研究結果段落裡看起來相似、但強度不同的主張：

- 「學生覺得這位家教有幫助」——一種知覺，用詢問來測量是恰當的。
- 「學生規律使用這位家教」——一種行為，只能靠詢問來近似。
- 「學生用這位家教學得更多」——一種成果，完全無法靠詢問建立。
- 「教師有信心使用 AI」——一種自我信念，不是能力的證據。

對任何閱讀或設計這類研究的人，有兩項意涵。第一，自我報告工具是否真的在測量它名稱所指的構念，是個經驗問題，要靠驗證來回答，而不是靠題目的表面合理性。第二，在教育中的 AI 研究裡，這種誘惑的方向是一致的：工具是依使用者對它的感覺來評估的，而感覺正是自我報告最便宜就能捕捉的部分。[[self-assessment|自評]]是這個更大範疇的一員，而不是它的同義詞：自我報告測量觸及態度、[[trust|信任]]與滿意度，而自評則把學習者對自己的估計，特別對準自己的技能、信心或學習。

第二種失效模式是兩個自我報告構念之間的區辨崩解：把自我報告的 AI 能力與以效能感測量的[[theory-of-planned-behavior|知覺行為控制]]一起迴歸，可能是在拿一個一般性信心因子與它自己相比，這就是為什麼判準要事先固定——異質—同質（heterotrait–monotrait）比率低於 .85，以及一個把能力—控制相關約束為完全相關的嵌套模型檢定（[[capability-decision-model-teacher-readiness-2026|Mnguni（2026）]]）。

一份經過驗證的工具能讓那個限制變得精確，而不是模糊。[[ai-literacy-self-assessment-questionnaire-primary-2025|Thianwan 與 Srikoon（2025）]]的 AI 素養自評問卷（AIL-SAQ）是一份 15 題量表，在兩個樣本上確認了穩定的三因子結構（n = 335 為探索性、n = 579 為驗證性），整體 Cronbach's alpha 為 .934。其作者明確指出，它記錄的是知覺到的理解、態度與意識，而不是展現出來的能力，而自評的準確度取決於在兒童身上仍在發展的後設認知能力，因此兒童的自估是比成人更弱的訊號。

相反的選擇也站得住腳：PAUSE 是一份四領域的卸載自檢，不發表任何信度或效度證據、不提供總分，並聲明其讀數不得用來正當化任何有後果的決定，而其題目把刻意的鷹架與替代混為一談——一位為了鷹架而提早引入 AI 的回應者，會被讀成卸載（[[pause-ai-cognitive-offloading-self-reflection-2026|Alam，2026]]）。

## 知覺與行為的落差

這份文獻中最強的自我報告發現，不是自我報告整體上有偏誤，而是所報告的行為與所觀察的行為，以特定、有記錄的方式脫鉤。

由自我報告衍生的剖繪也有相同的行為。[[najem-behavioral-clustering-adaptive-learning-recommendation-2026|Najem 等人（2026）]]以自我報告的行為與心理代理變項、而非 LMS 互動軌跡，對 14,003 筆學生紀錄進行分群，結果六個剖繪在期末成績上分離得很明顯（η² = 0.770）——作者提醒，這種分離有一部分只是學生所報告內容的重述。

行為軌跡能分開自我報告量表分不開的[[learners|學習者]]：[[cognitive-offloading-llm-synthesis-writing|Poquet 等人（2026）]]發現，在文章作者身分從 80% 到 2% 的各種卸載剖繪之間，自我報告的[[cognitive-load-theory|認知負荷]]沒有顯著差異，而卸載最重的那一組卻回報了最高的心智需求。

[[ai-literacy-assessment-misalignment|一項同時建構教師 AI 素養的平行自我報告與客觀測量的研究]]發現，在 288 位教師的樣本中，**自我報告與客觀因子之間的一致性很弱（r = 0.07 至 r = 0.24）**。驗證性因素分析支持兩項測量的構念效度，同時顯示**自我報告與客觀因子之間的相關很低**。兩份工具都可信；它們只是測量了不同的東西。

兩個題目就足以製造出這個落差。在[[martinez-genai-accessibility-minnesota-educators-2026|一項明尼蘇達州教育工作者的調查]]中，83.1% 同意生成式 AI 有助於[[accessibility|可及性]]，但只有 31.9% 回報曾為此目的使用它。第二題是「可複選」，因此未勾選把「不使用」與「沒看到這個選項」混為一談——這是題目措辭的產物，而不是關於教育工作者的發現。在 288 位教師的完整樣本中，客觀因子與自我報告因子之間的相關從 r = 0.07 到 r = 0.24，而[[latent-profile-analysis|潛在剖繪分析]]發現 43 位教師自評高、在客觀測量上得分較低，另有 59 位呈現相反的模式。

[[jin-glat-genai-literacy-assessment|GLAT]]從另一個方向得到相同結論：在一項 83 位學生的受試者內研究中，它的 20 題表現本位測驗能預測[[generative-ai|GenAI]]輔助學習任務上的表現，**而自我報告的 ChatGPT 素養則不能**。作者的說法很直白——這個領域的工具壓倒性地依賴自我報告調查，「其捕捉的是知覺到的而非實際的能力，且容易有偏誤與高估」。

對行為的估計也顯示同樣的分裂。[[predicting-attrition-competitive-programming|一項大規模程式競賽研究]]回報**自我報告的信心與實際練習行為之間脫節**，前者是後者的拙劣代理。[[engagement-intensity-learner-modeling|一項學習者建模研究]]坦承，使用頻率是以「從不到每天」的量表自我報告，而非觀察而來，且由於預測變項與成果都來自自我報告，默許或極端反應風格等作答傾向可能就足以產生這些關聯。

有時「詢問」與「觀察」會被正面對決。[[student-llm-interaction-taxonomy-review-2026|一項涵蓋 33 項研究、46 種分類方式的範疇回顧]]發現，文獻大致平均分居自我報告與互動日誌資料兩側，並結論：這些分類「往往同時反映測量取徑與互動本身」——自我報告研究捕捉知覺與意向，日誌研究捕捉可觀察的對話行為，而兩者很少被整合。[[tracing-genai-literacy-interaction-patterns|GenAI 素養的歷程資料研究]]提出了這件事的建設性版本：學生是否迭代提示、修正輸出、管理[[hallucination-risk|幻覺]]，在互動日誌裡看得見，在問卷裡看不見。

一份 2026 年關於勝任[[generative-ai|生成式 AI]]使用之測量的結構化回顧與探索性[[meta-analysis-systematic-review|統合分析]]，從另一個方向為這個落差給出合併估計。合併三項直接報告的同樣本主觀—客觀相關（合計報告 N = 2,765）得到 r = .055（Hartung–Knapp 95% CI [−.047, .156]），再加入第四項研究的跨因子相關後也只達到 r = .079。三項主要效果都來自同一個研究計畫，而最大貢獻者所報告的相關與 p 值無法對上。回顧的結論是自我報告不能替代客觀表現分數——同時指出這些表現工具本身也很窄，涵蓋的是基礎知識，而不是職場上真正重要的監督與依賴行為（[[competent-generative-ai-use-measures-review-2026|Verí（2026）]]）。

一項兩階段系統性回顧把這個分歧落到結論層級並給出比率：在來自 47 份報告的 51 組同構念配對中，30 組一致、11 組不一致、10 組混合。不一致是雙向的：五組對比是自我報告的虛無結果搭配表現的正向結果，另有兩組相反（[[same-construct-same-conclusion-self-report-vs-performance-2026|Fan 等人（2026）]]）。

一所大學圖書館把兩股資料放在同一組命題上檢驗，發現它們指向不同方向。年度紙本借閱從 2017 年的 406,120 件降到 2025 年的 46,339 件，借閱人數從 30,033 降到 7,278，但這個下滑在 GenAI 時期之前就開始了，而 2023 年元月的斷點並未顯示水準或斜率的改變。調查把解釋重量放在構念上：深度閱讀需求預測紙本持續使用意向，H1 β = 0.908，而被假設的替代路徑接近零（H4 β = 0.038，*p* = 0.631），且平台 AI 功能在 2026 年上半年僅占操作量的 0.53%。在資料治理規範下，回應者無法與借閱紀錄連結，因此這個分歧只能在母體層級解讀，無法逐人對應（[[huang-genai-academic-information-resources-2026|Huang 等人（2026）]]）。

工具文獻本身就可以當作這個落差規模的證據來讀。[[assessing-teachers-ai-literacy-measurement-tools-2026|Zainal、Mohd Matore 與 Maat（2026）]]評鑑了 33 份教師 AI 素養工具，發現其中 31 份（93.9%）是測量知覺信心的自我報告量表，只有兩份（6.1%）客觀測驗知識，而在 2019 到 2025 年間沒有任何一份使用表現本位任務。他們的結論正是周邊證據從其他方向不斷抵達的那一個：自我報告分數標示的是信心而非能力，因此當要比較群體或計畫時，它們不能代替能力。

成果測量也承襲同一個落差。[[pramod-agentic-ai-motivational-pathways-2026|Pramod 與 Patil（2026）]]以 0.671 的係數，建模從[[agentic-ai|代理式 AI]]經由動機與[[community-of-inquiry|社會臨場感]]到他們所稱學習表現的路徑——這是該研究中最強的關係。他們自己的[[limitations-in-aied-research|限制]]段落指出，這個依變項反映的是學習者的知覺，而不是考試成績、作業表現或[[learning-analytics|學習分析]]。這正是閱讀路徑模型時要小心的一般模式：一個知覺成果上的大係數，量的是學生多麼一致地相信某件事有幫助，還說不上它是否真的有幫助。

意向是這個落差最尖銳的案例，因為一個意向分數可以涵蓋相反的行為。[[high-school-genai-acceptance-tam-physics-2026|Xue、Xu、Qi 與 Lu（2026）]]對 340 位學生中的 68 位重複施測並訪談八位，發現同一個表態意向涵蓋了學習導向、捷徑導向與混合使用——走捷徑的使用者理由是信心不足，而不是沒興趣。

- **「學生報告他們做了什麼。」** 軌跡以一種有用的方向否證了問卷。在一項文章寫作研究中，**77 篇中有 15 篇（19.5%）**交出的文章沒有任何打字的字詞，知覺所有權只在那個完全委派的組別下降，而把模型用於規劃或審閱的寫作者，其所有權回報與從未開啟模型的學生相當。因此自我報告區辨了兩端，卻把中間的一切抹平，這正是知覺測量能做到的，也是它做不到的。[[jelson-students-chatgpt-essay-writing-2026|以鍵擊測得的知覺—行為落差]]。

## 滿意度與知覺學習作為成果

滿意度是這份文獻中最常被自我報告的成果，出現在 63 項研究中。它同時也是學習最弱的代理指標，而研究中存在明確的反對論證。

- [[sequenced-ai-feedback-learning|關於序列化 AI 回饋的研究]]直接陳述這項設計原則：使用者滿意度與行為投入不是學習增益的可靠代理，因此學習必須被直接測量。
- [[puech-pedagogical-steering-llm-productive-failure-2025|關於教學引導的研究]]指出，目前的[[llm|語言模型]]被指令微調成追求使用者滿意度極大化的「有幫助的助理」，而家教的目標是學習極大化——這兩個目標可能衝突，這使滿意度不只是弱指標，還可能是誤導性的目標。
- [[preferred-scaffolding-ai-mathematical-modeling|一項鷹架研究]]主張，知覺有用性、易用性與立即滿意度不應被當作[[scaffolding|鷹架]]成效的充分指標。
- [[nie-personavlm-long-term-personalization-2026|關於人格對齊學生建模的研究]]觀察到，最佳化使用者滿意度不等於最佳化學習成果，而兩者可能脫鉤。

- [[kares-xai-evaluation-alignment-2027|一項預註冊的 XAI 研究（Kares 等人，2027）]]以 166 位參與者比較三種解釋方法，發現滿意度（3.98、3.92、3.87）與信任評分在統計上無法區分，而一項任務測量分開了這些方法，一項數學指標則以相反方向排列它們。評分在能力測量給出訊號的地方，沒有給出任何訊號。

值得帶走的模式是：當目標是學習時，滿意度會對錯的事情起反應。一個回答很快、輕易附和、減少努力的系統會得到高評價，而這些同樣的性質，正是研究與[[desirable-difficulties|有益的困難]]所稱的生產性掙扎減少、以及 AI 輔助作業表現膨脹相關的性質。回報的滿意度與測得的學習並非敵人；它們只是不能互相替代，而把前者當成後者的證據，是這個領域最常見的滑移。

文獻中最乾淨的受試者內案例，在同一批學生身上測量了這兩個量。[[onodipe-enhance-not-replace-ai-classroom-2026|Onodipe 等人（2025）]]在兩個學期之間調查商業統計與經濟學學生，同時導入家教提示、AI 生成的考試複習、AI 結構化的[[oral-assessment|口試]]與 AI 輔助的主題腦力激盪。自我報告的 ChatGPT 使用頻率從 2.987 上升到 4.375（1-7 量表，p < .001），信心從 3.663 上升到 4.000（p = .004），知覺投入從 2.433 上升到 2.65（1-3 量表，p = .006）——這是一個學生用了更多工具、也相信它有用的連貫故事。

考試分數說的是一個不同的故事：在簡單模型中，使用頻率與表現無關（-5.577，SE 5.566），在完整模型中則呈負相關（-13.918，SE 7.834，p = .076）。作者不把這個虛無結果當成有害的證明，因為掙扎的學生可能用更多 AI；這項研究顯示的是，每一項知覺測量都顯著移動，而評分表現卻沒有相應的移動。

**在生成式 AI 探究文獻中，知覺測量多於技能測量。** 在一項 66 項研究的回顧中，[[yahya-generative-ai-inquiry-based-learning-review-2026|Yahya 等人（2026）]]發現使用者知覺是最常被報告的成果領域（32 項研究，48.5%），其次為 25 項的情意成果，而只有 8 項研究（12.1%）測量探究技能，其中 4 項設有對照條件。作者未對證據確定性評級，因此這些知覺計數描述的是被問了什麼，而不是達成了什麼。

## 什麼讓一份自我報告工具可信

四項性質區分一份能支持主張的問卷，與一份不能的問卷。

- **構念效度。** 必須證明題目測量的是名稱所指的構念，最好以因素分析證明。前述的平行測量研究驗證了兩份工具，卻仍發現它們分歧——工具本身的效度，對它是否捕捉行為毫無說明。
- **信度與結構。** 經因素驗證的工具在文獻中反覆出現，從[[teacher-education-ai-literacy-sdt-2026|以自我決定理論為基礎的教師 AI 素養測量]]，到以[[technology-acceptance-model|TAM]]與 SEM 建模的接受度量表，見[[acceptance-ai-english-tools-2026|AI 輔助語言工具研究]]。
- **比較群體時需要恆等性。** 在不同母體間行為不同的量表，無法支持比較。[[same-ai-different-pathways|多群組 SEM 研究]]在報告其間接效果的同時，也報告測量恆等性檢定（組態、量尺、純量），而[[genai-thoughtless-use-self-directed-learning-2026|一項瑞士—中國比較]]發現只有內在價值達到量尺恆等性、未達純量恆等性——這是一項被陳述而非被隱藏的限制，也限制了其跨國差異能被解讀成什麼。
- **當構念是能力時，要有表現本位的替代方案。** GLAT 的 20 道多選題之所以存在，正是因為自我報告承載不了能力主張。
- **一份經過驗證的量表，仍需要看不到處理分配的填答者。** 一份特別建構的 26 題深度思考量表（α = .899、KMO = .848、四個向度、以 166 位學生預試）是一項班際比較試驗的唯一成果，而該試驗中的學生知道哪一班有代理系統，因此其 86.50 到 77.80 的比較，是彼此知情之組間的自我報告差異（[[wang-teaching-agents-deep-thinking-junior-secondary-2026|Wang 等人，2026]]）。

**這個領域的大多數工具報告信度，幾乎沒有一份報告效度。** [[kharbach-k12-ai-literacy-frameworks-scoping-review-2026|Kharbach 等人（2026）]]引用 Su 等人對 36 項 AI 素養研究的回顧，該回顧發現 63.8% 的工具報告了信度證據，而報告效度證據的不到 20%。同一份回顧在 50 個[[k-12]]架構中，只找到一份生成式 AI 專屬工具，即 27 題的 GAIAS。一份量表的內部一致性，對它是否測量了標題所稱的構念毫無說明。

一項近期的教職員調查顯示了這個失效的極端形式。[[moreira-choez-explainable-ml-faculty-digital-competence-2026|Moreira-Choez 等人（2026）]]對 315 位[[higher-ed|大學]]教職員施測 300 個題目，報告總量表 α = 0.997，卻未做任何因素分析，而一個 Naive Bayes 模型仍把 315 位回應者中的 314 位正確分類（準確率 0.9968），歸入低、中、高能力帶。一份題目行為近似重複的工具，可以被少數人口與機構變項幾乎完美地預測，因為它承載的獨立資訊很少：作者在 SHAP 分析中發現所屬機構是最大的整體貢獻者，而界定三個能力帶的切點並未被保留。

前後測的措辭可以製造出它所報告的改變。在一項 AI 模擬病人的兩世代先導研究中，[[tischkau-ai-simulated-patient-formats-2026|Tischkau 等人（2026）]]把會談前題目寫成期待、會談後題目寫成經驗，因此差異分數是在比較期待與記憶。他們暫定的 BSLS-P 在各次施測中，分量表 alpha 從 −0.39 到 0.87，而並未同步變動的題組仍承載了一項心理安全的主張。

一致的措辭不會消除膨脹。當一場六十分鐘的圖書館工作坊以相同的五點題目，對 43 位大一學生做前後測，「了解 ChatGPT 如何運作」的同意比例從 38% 上升到 85%，提示信心從 51% 上升到 79%。關於模型如何產生輸出的那一道多選題，從 33% 移動到 44%。在一次活動中，這麼大的信心增益伴隨那麼小的知識增益，標示出那個信心題目是對這場活動的反應，而不是[[learning-gains|學習增益]]（[[archambault-chatgpt-workshop-ai-literacy-2025|Archambault 等人，2025]]）。

## 抽樣、回應與未回應

因為問卷的施測成本低，抽樣問題通常正是推論性主張失守之處。這些研究把它們陳述得明確而有啟發性：

- [[genai-student-experiences-uk-he-survey-2026|一項關於學生 GenAI 使用的英國調查]]報告了 7 所機構的便利樣本、差異極大的[[governance|機構]]回覆率，以及可能偏向有強烈意見學生之未回應偏誤。它指出約 32% 的回應者描述了可說是違反政策的行為，而在一個社會讚許性與情境壓力使**低報**成為較可能誤差方向的填答格式中。
- [[ai-assisted-instructor-supervised-grading-feedback|一項關於 AI 輔助評分回饋的研究]]建立在 112 份回覆之上，回覆率 31%。
- [[ai-pedagogical-orientation|一項教職員研究]]取樣自 572 位受邀獲獎者中的 90 位[[stem-education|STEM]]教職員——16%。
- [[student-genai-use-views-writing|一項社會學調查]]從 844 位受邀者中取得 504 位回應者，作者指出回覆率因題目而異。
- [[the-scaffolded-ai-literacy-sail-framework-results-of-a-delphi-study-for-equitabl|一項德爾菲研究]]以 17 位回應者完成第一輪，這是它明白陳述的限制。
- 未配對的各波次是與低回覆率不同的缺陷。在一項十週的[[undergraduate-education|大學部]]設計模組中，47 位學生在第 1 週填答態度問卷、37 位在第 10 週填答，而報告從未說明有多少人兩次都填答，因此一個世代層級的變化是在沒有配對樣本的情況下被描述的。文中沒有檢定、效果量或信賴區間，而自我報告的圖像生成使用情形從 74% 新使用者變成 41% 固定使用者，卻被歸因於[[learning-design|課程設計]]（Huang 等人，2026）。這先是[[assessment-validity|評量效度]]的問題，然後才是統計問題：流失與改變混淆在一起，而配對差異無法從已印出的內容計算（[[huang-dual-phase-design-learning-generative-ai-2026|Huang 等人，2026]]）。

自我選擇會加重這一切。[[chatgpt-inoculation-training-verification-2026|一項接種研究]]招募 782 位參與者，並從自我報告為 ChatGPT 使用者的便利樣本中保留 100 個有效案例；[[genai-assisted-problem-posing-physics-2026|一項物理研究]]讓學生自行選擇加入一項加分任務，這很可能把觀點偏向認同者，並排除懷疑者。

兩種更為自我報告特有的誤差反覆出現。**內省限制與社會讚許性偏誤**在[[engagement-assessment-video|關於投入評估的研究]]與[[ccct-cooperative-learning-technique|依賴自我報告質性資料的研究]]中，都被指為自我報告的內在性質。**共同方法變異**發生在預測變項與成果來自同一批回應者、同一時點的時候。[[ai-use-critical-thinking-medical-students-2026|一項關於 AI 使用與批判性思考的調節中介研究]]以標準化自我報告工具、在單一時點操作化使用量、認知負荷與[[self-regulated-learning|自我調節學習]]，並因此提出共同方法偏誤。[[genai-motivation-engagement-2026|一項關於動機與投入的 PLS-SEM 研究]]同樣完全建立在自我報告上，無法建立其中介變項之間的時間順序。

施測模式是研究尚未計入的第二項威脅。[[voice-based-ai-feedback-interviews-higher-ed-2026|Tamme、Schilling 與 Hantel（2026）]]提議以 AI 主持的電話訪談取代書面課程問卷，並彙整了兩面皆有的模式效果證據：語音回答較長、涵蓋更多主題，而一項 634 位回應者的隨機比較則發現文字回答更具區辨性、也更坦率。

## 補救：加入非自我報告的證據

建設性的答案是一致的，而且沒有一個需要放棄問卷。

- **把自我報告與軌跡或日誌資料配對。** [[mejeh-fromm-srl-adaptive-learning-feedback-2026|一項 194 位學生、八週的適性學習科技研究]]在階層線性模型下結合自我報告與軌跡資料，這正是它得以追蹤自我調節學習各階段的展開、而不是依賴回憶的原因。
- **當主張是關於實務時，直接觀察實務。** [[hawkins-feedback-literacy-ai-essay-writing|一項螢幕錄影的評量任務加上影片刺激回憶訪談]]，在自我報告的 AI 使用與觀察到的實務之間搭起橋樑，捕捉到問卷無法捕捉的[[metacognition|後設認知]]覺察。
- **依評分規準評定行為，而不是詢問行為。** [[adaptive-pretesting-retention|關於保留的研究]]把練習投入視為由互動日誌衍生的行為指標，明確不是內在[[motivation|動機]]狀態的測量。
- **三角交叉。** [[genai-over-reliance-learning-2026|混合方法設計]]與[[mixed-methods-research|混合方法研究]]一般而言是以樣本量換取用一個資料來源檢核另一個資料來源的能力；[[ai-vocational-education-training-review|一項技職教育的系統性回顧]]對這種失衡很有啟發性，指出在其檢視的量化研究中，2 項完全依賴自我報告，而 5 項只使用客觀測量。
- **測量你真正在乎的成果。** 如果主張是關於學習，[[learning-gains|學習增益]]必須被測量，而不是從滿意度推論。

- **把自我報告與紀錄核對。** [[pinto-student-ownership-ai-agents-code-2026|Pinto 等人（2026）]]詢問 33 位軟體工程學生他們寫了什麼，並把答案與他們自己的提交歷史相比：所報告的作者身分與提交內容所宣稱的並不相關，因此學生自己對其貢獻的陳述不能替代它。

## 如何閱讀一項自我報告主張

- 先問這是哪一種主張。知覺可以問；行為只能近似；學習與能力這樣問不到。
- 檢查誰回答了、誰沒有。回覆率、抽樣框與自我選擇決定了百分比描述的是什麼——一項關於單一機構學生的研究描述的是那個場域，而不是一般學生。
- 檢查工具。它是否針對這個構念與母體做過驗證，而若比較群體，是否檢定過恆等性？
- 在相信檢定之前先檢查分布。一份經驗證的程式設計自我效能量表的兩個因子在符號檢定上都移動了（p = .0074 與 p = .012），而因子 1 的中位數從前測到後測都維持在 5.87，且所有因子都呈負偏（[[jarvie-jiving-llms-programming-self-efficacy-2026|Jarvie-Eggart 等人（2026）]]）。
- 留意單一來源設計。如果預測變項與成果都來自同一時點的同一份問卷，這些關聯既符合所提出的理論，也同樣符合共同方法變異。
- 把滿意度當作設計訊號，而不是學習成果。高滿意度加上未經檢驗的學習，是 AI 工具評估的標準配置，而證據顯示兩者會脫鉤。
- 偏好那些攤開其作法的研究：明示的回覆率、明示的限制，以及至少一個不來自詢問的證據來源。
- **檢查哪個方向才算進步。** 一個十週的 AI 社會性科學議題單元，在 1–7 導向量表的全部四個向度上都下降（生態世界觀 5.53 到 4.94），而作者依訪談證據把這個下降解讀為成長；當目標是謙遜時，較低的分數正是學習的預期結果（[[chen-leung-ai-ssi-intellectual-humility-2026|Chen 與 Leung，2026]]）。

## 對實務的啟示

- 教師可以規劃在打算主張學生從某項工具學到東西時，就把期末滿意度調查搭配一份計分任務或以日誌為基礎的測量。
- 評量設計者可以在能力主張重要時，於自我報告量表旁寫一題表現本位題目，因為知覺到的技能與展現出來的技能只有微弱的一致。
- 教師發展人員可以訓練課程團隊，在把某個百分比當成關於自己學生的發現來複述之前，先透過回覆率與抽樣框來解讀一項調查結果。
- 行政主管可以在方案審查中要求每一份調查工具都提供信度與效度證據，並把高滿意度讀成一個提示：去檢查實際測量到了什麼。
- 研究者可以在研究對行為或學習提出主張時，加入軌跡、日誌或觀察證據，並報告誰被邀請、誰沒有回答。
- 政策制定者可以在把調查的百分比當成關於整個系統學習者的證據之前，先檢查調查抽樣了哪個母體、以及有多少受邀者回應。

## 常見誤解

- **「問卷證據雖然薄弱，但大致沒有偏誤。」** 回應結構在被偏誤影響之前就已限制了估計：一項調查在**31% 的回覆率下得到 112 份回覆**，或**從 572 份邀請中得到 90 份回覆**。回應者池是一個自我選擇的子集，因此那個數字描述的是那個子集。
- **「問卷在這個領域是少數方法。」** 一項涵蓋**394 項 GenAI 高等教育研究**的範疇回顧發現，**調查量表是最常被報告的評量方法（269 項研究，68.3%）**，領先測驗與小考。這個領域的主流證據就是自我報告。
- **「自我報告與所測量的構念一致。」** **自我報告的認知負荷在文章作者身分從 80% 到 2% 的各種卸載剖繪之間沒有顯著差異**，而卸載最重者卻有可測量的差異。行為變動達四十倍的地方，主觀測量卻是平的。
