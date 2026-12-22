---
title: 學生支持與成功
created: "2026-12-09T04:58:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/student-support-and-success"
source_updated: "2026-12-15T17:05:00-05:00"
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
foundations: [ai-education, human-ai-collaboration]
pedagogy: [help-seeking, student-experience, student-engagement]
technology: [learning-analytics, conversational-ai, machine-learning, student-modeling, recommender-systems-and-learning-paths, generative-ai]
assessment: [learning-gains]
methods: [rct, quantitative-research]
institutions: [change-management, educational-policy-ai, governance]
ethics: [equity-in-ai-education, privacy]
audience: [administrators, institutions, researchers, instructors]
level: [higher ed, undergraduate]
confidence: high
connected_faqs: [ai-agents-support-students-instructors, institutional-ai-policy]
connected_concepts: [higher-ed, student-experience, learning-gains, learning-analytics, student-modeling, knowledge-tracing, recommender-systems-and-learning-paths, help-seeking, well-being, career-development-and-readiness, administrator, stakeholders, change-management, governance, educational-policy-ai, equity-in-ai-education, privacy, human-in-the-loop-ai, rct]
connected_articles: [cefa-ai-learner-support-review-2026, mata-sustaining-ai-enabled-student-support-2026, chatbot-outreach-course-performance-2026, lopez-pernas-llm-appropriate-student-support-2026, sc2r-counterfactual-recourse-educational-2026, fairness-theatre-early-warning-systems-2026, at-risk-students-ml-prediction, predicting-attrition-competitive-programming, villegas-ch-federated-explainable-learning-analytics-2026, precision-education-student-digital-twins-2026, learning-analytics-to-educational-interventions-2026, course-specific-rag-help-seeking-higher-ed-2026, virtual-tutoring-computer-assisted-learning-takeup-2026, najem-behavioral-clustering-adaptive-learning-recommendation-2026, trace-course-grade-prediction-2026, zhang-ml-student-progress-programming-2026, ai-higher-ed-service-delivery-systematic-review-2026, sposato-ai-educational-leadership-taxonomy-2025, students-at-stake-ai-deployment-risks-2026, ai-campus-wellbeing-tools, shastry-gray-empathy-offloading-2026, coursegraph-cs-course-comparison-2026, credentials-carry-evidence-ai-agents-2026, akcapinar-ai-cheating-risk-lms-prediction-2026, rienties-institutional-ai-assistant-co-design-2026, gupta-ai-virtual-assistant-adoption-engineering-2026, ai-conversational-interfaces-information-seeking-2026, beyond-helpline-number-students-safer-gpai-2026, martinez-martinez-valuable-resources-feature-selection-2026, almazroei-ensemble-machine-learning-shap-lime-2026, prohorovs-understanding-higher-education-students-reluctance-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **學生支持與成功** —— 機構端協助學生留下、進展與完成學業的工作：**學業諮詢、行政協助、外展聯繫、轉介，以及稀缺支持資源的分配**。機構支持是機構*對*學生做的事，而不是*在*課程*之內*發生的事。[[higher-ed|高等教育]]是這個部門較廣的傘形概念，[[student-experience|學生經驗]]涵蓋 AI 如何落在學生自身的經驗上；[[learning-gains|學習增益]]衡量學習是否發生。最獨特的發現是，AI 支持確實能推動**任務完成**——一個有期限、二元、由學生控制且機構可觀察的行動——卻大致不動**持續就讀、學分與畢業**。把這些成果分開來看，正是重點。

## 值得思考的問題

- 你想推動的是哪一項成果？註冊提醒與留校計畫是不同的介入、有不同的證據，而這裡的研究顯示，其中一項買不到另一項。
- 如果模型把某位學生標記為有風險，接下來會發生什麼？誰採取行動、以什麼量能行動，而什麼能讓這項建議變得可行，而不只是準確？
- 支持量能是有限的。當 AI 對它進行排序或分配時，對那些人類諮詢師本來就會注意到的學生，會造成什麼影響？
- 當自動化訊息、轉介或風險分數出錯時，誰負責？學生看見後果；機構擁有這套系統。
- 你的支持資料會流動嗎？跨辦公室共享是讓精準鎖定得以實現的條件，也是最常讓精準鎖定悄悄停止的原因。

## 引言

學生支持位於這段關係的機構端。它的工作是學業諮詢、外展、轉介，以及有限人力與財務量能的分配；它的證據基礎是行政紀錄、註冊事件、修得學分，以及學生是否回來。[[generative-ai|生成式 AI]] 進入這塊領域的時間晚於它進入教學，而這裡的文獻大多關於**非生成式**系統——簡訊[[conversational-ai|聊天機器人]]、預警模型、聯邦式風險預測——生成式工具則以諮詢師、助理與知識庫回應者的身分到來。

關鍵區別在於**一次輕推能做什麼**與**一條軌跡需要什麼**。支持科技擅長有期限的二元決定：在某個日期前註冊、完成這份表格、加入 Early Start。它們對累積性成果——持續就讀、學分、畢業——則困難得多，而這些成果受教學、財務、就業、家庭狀況與先前準備共同形塑。最強的證據來自一項為期四年的隨機評估，它大幅推動了註冊，卻完全沒有推動畢業。

## 支持的功能

研究聚成五項功能，而叢集界線很重要，因為它們承載不同的證據。

一項涵蓋 61 篇研究的 AI 學習者支持回顧發現，該領域集中於[[adaptive-learning|適性系統]]與[[personalized-learning|個人化]]（41 次使用）以及剖析與預測（30 次），聊天機器人與推薦系統則處理初次接觸與例行詢問。它也發現缺口：沒有任何介入處理學習者的轉銜階段，且只有兩項研究指明學生次群體，因此多數系統中的「一般學習者」其實是統計平均值（[[cefa-ai-learner-support-review-2026|Cefa 等人，2026]]）。
使用通用聊天機器人尋求情緒支持的學生，要求把升級機制設計成連結，而不是轉介：23 位工作坊參與者指明了維持[[student-engagement|互動]]、可執行的指示、可觸及的去處，以及校準過的急迫性（[[beyond-helpline-number-students-safer-gpai-2026|Dash 等人，2026]]）。

**外展與溝通。** 機構大規模地向學生發送訊息，而最強的評估檢驗它是否改變了任何事。一項針對加州州立大學北嶺分校 CSUNny（非生成式簡訊聊天機器人）的四年隨機研究，追蹤兩個大學部世代（N = 8,708）走過八個學期（[[mata-sustaining-ai-enabled-student-support-2026|Mata、Russell 與 Page，2026]]）。2018 年 7 月 31 日送出的一則註冊提醒，使受處理學生在 8 月 16 日前註冊的機率高出 34 個百分點，到 9 月 15 日前則只高出 2 個百分點；Early Start 提醒帶來 6 月 7 日前多 11 個百分點、6 月 22 日前多 20 個百分點的註冊。接受度維持住了：年度退出率從未超過 4%。喬治亞州立大學一項預先註冊的多學期試驗，在兩門大型非同步課程（N = 1,568 與 N = 915）以每週二到三則客製訊息推播學生。這使獲得 A 或 B 的勝算提高四個百分點（對照組為 61%），並使兩門課的 DFW 率各變動約三個百分點（[[chatbot-outreach-course-performance-2026|Meyer 等人，2026]]）。

**學業諮詢與學習規劃。** 課程與成績預測提供規劃的輸入——一個模型同時預測學生會修哪些課以及會拿到什麼成績（[[trace-course-grade-prediction-2026|Savala，2026]]），另一個則以本質上可解釋的決策樹，預測大型線上程式設計課程的模組層級進度（[[zhang-ml-student-progress-programming-2026|Zhang、Jeffries 與 Koprinska，2026]]）。轉學分本身就是一個諮詢問題：CourseGraph 把課程內容建模為知識圖譜，以評估轉學生的外部課程對等性（[[coursegraph-cs-course-comparison-2026|Nijdam 等人，2026]]）。在機構層級，一項涵蓋 155 項高等教育 AI 與服務遞送研究的回顧發現，學習分析是最常見的應用，共 46 項研究（29.7%），領先聊天機器人與虛擬助理的 31 項（20.0%）與預測分析的 29 項（18.7%）（[[ai-higher-ed-service-delivery-systematic-review-2026|Nyamboga，2026]]）。

**轉介與支持分配。** 預測不是計畫，而兩者之間的落差正是這個領域最銳利批評所在。SC2R 把它形式化為**可行動性落差**：風險分數唯有在其建議於語意上可行且可機器檢核時，才成為決策支持——受時間、預算、不可變性與可得性所限，而不只是模型上有效（[[sc2r-counterfactual-recourse-educational-2026|Le、Abel 與 Laforge，2026]]）。模型能否妥善分配支持，在實證上有爭議：被要求為 4,500 個合成學生情境推薦支持方案時，三個 LLM 對學生需求的敏感度有限，且模型之間高度不一致（[[lopez-pernas-llm-appropriate-student-support-2026|López-Pernas 等人，2026]]）。

**學術支持的可及性。** 課程特定的檢索系統，瞄準最不可能向人求助的學生。Beacon 以單一程式設計模組的核可教材建置，獲得高相關性評價（89%），且多數學生認為它支持而非取代其學習（66.7%），這是一項涵蓋 15 位學生與 4 位教師的小型評估（[[course-specific-rag-help-seeking-higher-ed-2026|Zhou 等人，2026]]）。輔導的採用率本身就是問題：一項為期兩年、針對學習困難學生的虛擬輔導層[[rct|隨機對照試驗]]，必須把採用率與學習分開檢驗，因為觸及需要支持的學生，並不等同於提供支持（[[virtual-tutoring-computer-assisted-learning-takeup-2026|Fryer 等人，2026]]）。

**行政協助。** 領導與行政被當作獨立的應用領域研究，並以一個十領域分類法描繪 AI 落在教育領導的何處（[[sposato-ai-educational-leadership-taxonomy-2025|Sposato，2025]]）。機構自營的服務越過諮詢而進入健康領域：一套整合式校園身心福祉架構，把預防——改善回饋蒐集的方式——與透過心理健康偵測的介入配對（[[ai-campus-wellbeing-tools|Tang，2026]]）。憑證認證緊鄰其側：當代理能代學生完成一門課，一個寫著「已修得」的憑證就失去意義，這使完課紀錄成為一個設計問題（[[credentials-carry-evidence-ai-agents-2026|Srivastava，2026]]）。

**校內助理與公共聊天機器人競爭的是可用性，而非能力。** 在開放大學的五項共同設計研究（315 位學生、20 位教職員）中，所提出的 i-AIDA 最強賣點是全天候可取用，獲 96 位學生調查中 73% 同意，而直接使用把需求從 18 位學生中的 9 位提升到 18 位中的 16 位（d = .81）（[[rienties-institutional-ai-assistant-co-design-2026|Rienties 等人，2026]]）。學生在其他生成式工具之間給它 10 分中的 7.58 分，而約 10–15% 基於價值而非[[usability-research|可用性]]反對，稱 AI 輔助學習稀釋了正當的學習。

一個 AI 支持管道所取代的東西，值得同樣的記帳。在四項研究（N = 249、494、743 與 737）中，相信 AI 有能力提供情緒支持，提高了把該支持卸載給它的意願，而效果完全透過知覺能力傳遞（總效果 c = 0.83；間接效果 ab = 0.73）（[[shastry-gray-empathy-offloading-2026|Shastry 與 Gray，2026]]）。在一項行為測量上，表示不會卸載的參與者選用了更少的[[empathy|同理心]]詞彙，因此把學生導向 AI 身心福祉管道，可能以[[self-report-measures|自陳測量]]看不出來的方式減損人類支持。

## 從預測到支持

風險預測——預警系統、輟學模型、風險分類器——屬於**[[learning-analytics|學習分析]]** 的範疇，而*預測分析*被視為同一件事。建模工作相當可觀。[[machine-learning|監督式分類器]]從學業表現、人口統計與註冊紀錄中，在學生退學前辨識出他們（[[at-risk-students-ml-prediction|Gheisari 與 Salarian，2026]]）。一個雙層架構結合 Codeforces 行為紀錄（n = 1,816）與來自十所大學的心理統計調查資料，以預測競賽程式設計中的流失（[[predicting-attrition-competitive-programming|Alam 等人，2026]]）。一個聯邦式架構在不共享原始學生資料的情況下，跨機構預測表現與輟學，在 OULAD 上達到 AUC = 0.918，對照集中式為 0.925（[[villegas-ch-federated-explainable-learning-analytics-2026|Villegas-Ch 等人，2026]]）。一個精準教育願景把這套邏輯延伸到[[simulating-students|學生數位分身]]與「預防性學生成功」（[[precision-education-student-digital-twins-2026|Han 等人，2026]]）。
預測也完全可以不用人口統計特徵來做：在開放大學的課程紀錄上（28,785 位學生、22 門課程），一個只使用資源互動次數的隨機森林，在課程最後階段達到約 70% 的四類正確率，而作者基於[[ethics|倫理]]理由刻意排除了人口統計資料表（[[martinez-martinez-valuable-resources-feature-selection-2026|Martínez-Martínez、Montoliu 與 Remolar（2026）]]）。

取捨相當明顯——早期階段的正確率接近 50%——因此無人口統計的模型是治理成本較低的選項，而不是對等的替代品。

*這裡*該談的是分數之後的那一步：**支持分配**。兩項發現界定了它的限制。第一，排序與校準的分裂——聯邦式風險模型在分布偏移下仍保住 AUC，但校準明顯退化，因此一個仍能正確排序學生的模型，仍可能錯估每個人需要幫助的可能性。第二，促能因素研究：一項關於「學習分析到介入」的國際 Delphi 與 AHP/SNAP 分析辨識出七項促能因素，並把**機構策略導向**排在最高（優先值 0.2072），且對其他因素的影響最大（PageRank 0.2430），把瓶頸定位在機構規劃而非模型（[[learning-analytics-to-educational-interventions-2026|Svetec、Divjak 與 Kadoić，2026]]）。把 14,003 筆學生紀錄行為分群為六種輪廓、並對應到建議的學習物件，就是這一切所指向的推薦層（[[najem-behavioral-clustering-adaptive-learning-recommendation-2026|Najem 等人，2026]]）。

一項誠信成果也加入同一條流程。[[akcapinar-ai-cheating-risk-lms-prediction-2026|Akçapınar（2026）]]從學期初的 LMS 軌跡預測 AI 輔助作弊風險（AUC 0.763），並建議僅透過低利害的外展行動來處理，決策閾值以觸及率而非指控為選擇標準：把閾值降到 0.30，辨識出 23 位高風險學生中的 21 位，精確率為 60%。

## 成果階梯：每一項測量實際意味著什麼

「成功」一詞至少隱藏了五種不同的測量，而 AI 支持對它們的推動並不均等。把它們區分開來，是最有用的分析動作。

- **任務完成**是單一、有期限、二元、由學生控制且機構在數日內即可觀察的行動——在期限前註冊、送出表格、加入 Early Start。輕推在此奏效，而效果可以又大又立即（CSUN 註冊提醒的 34 個百分點，然後是 2 個百分點）。
- **學分（註冊與修得的單位）**是累積性的，取決於課程可得性、順序，以及學生負擔得起幾個學期。在 CSUN 的評估中，註冊單位、修得單位或累計修得單位都沒有顯著的處理效果。
- **持續就讀**是跨學期的延續——依學期順序註冊——它也沒有變動，在 N = 8,708、具備偵測 0.05 個標準差以上效果之檢定力的情況下。
- **留校率**是持續就讀所產生的機構比率，通常以學程或世代層級報告。課程層級的 DFW 率是這份文獻中最接近領先指標的東西，而它們小幅變動（喬治亞州立試驗中每門課 −3 個百分點）。
- **畢業**是最終的、跨多年的成果。在 CSUN 研究中，對照組第四年的平均畢業率為 0.190，而處理效果在統計上不顯著。

作者對這個模式的解釋就是核心主張：提醒作用於一個離散且近期的決定，而持續就讀與 GPA 是累積性的，受教學、財務、就業、家庭狀況與先前準備形塑。他們的結論是，透過這類工具進行溝通，**單靠它本身**，可能不足以改變這些成果——而這些虛無結果是精確的，而非檢定力不足。即使學習成果沒有變動，提前註冊對人力配置與空間規劃仍具機構價值。

一個支持管道可以推動機構工作量，卻不推動這座階梯的任何一階。在一門超過 800 位學生的一年級[[engineering-education|工程]]設計課程中，每位學生的求助表單問題從 1.16 降到 0.5，減少 57%，而問題類型組成維持在 29% 作業、33% 成績、27% 軟體與 11% 其他（[[gupta-ai-virtual-assistant-adoption-engineering-2026|Gupta 等人，2026]]）。作者明確指出這是工作量結果，而非成就結果——這正是支持商業論證通常省略的記帳。

## 公平，以及依分數行動的風險

支持系統對學生採取行動，這使它們的失敗模式不同於家教。一項對六種事後公平介入的壓力測試，針對一套以 168,550 筆學生紀錄建置、由廠商控制的複製預警系統，發現這些介入未能交付它們所承諾的公平（[[fairness-theatre-early-warning-systems-2026|McConvey 等人，2026]]）。一份學生倡議回顧把風險面組織在招生、招募與財務補助，以及**學生成功服務**上——這些是機構 AI 最直接作用於學生的領域（[[students-at-stake-ai-deployment-risks-2026|Student Defense，2026]]）。隱私與公平在這裡是結構性的，而非附帶的：聯邦式學習之所以存在，正因為跨機構共享學生紀錄不可接受，而 CSUN 計畫中的[[human-in-the-loop-ai|人在迴路中]]成分，正是作者主張能觸及那些不理會電子郵件與電話的學生之處。行政人員回答聊天機器人回答不了的問題，再把答案加進聊天機器人所引用的材料。

## 機構條件

這份文獻中的持久性是一種組織屬性，而非技術屬性。CSUN 計畫能存續四年，是因為該管道由中央擁有、由大學部教務辦公室與註冊組共同監督，並由單一溝通專員撰寫以維持一致語氣。它的精準鎖定則基於同樣組織性的理由而衰減：由於學生資料未集中，一則財務補助提醒需要一個辦公室找出未申請者、另一個辦公室轉交該子集，而這樣的摩擦沉重到使精準行銷活動從 2018-19 學年占所有活動的 36% 降到 2022-23 學年的 6%。工作座落何處、誰擁有資料，以及跨單位協調是否可持續，決定了支持系統實際能做什麼——這也是為什麼這項工作取決於[[change-management|變革管理]]、[[governance|治理]]與[[educational-policy-ai|教育 AI 政策]]，而不只是部署。

自動化的可取用不是照護：痛苦、失能與困頓需要詮釋、升級，以及一個對回應負責的人（Zagami, 2026）。這使得具名的升級路徑，以及一個可被要求負責的人，成為機構條件的一部分，而不是系統失敗時的備援（[[zagami-connection-requires-refusal-2026|Zagami，2026]]）。

## 與相關概念的連結

學生支持與[[student-experience|學生經驗]]相連，作為學生端的對應——同樣的科技從學生而非機構的角度來看——並與[[help-seeking|求助]]相連，那是需要支持的學生實際取得支持的機制；外展與課程特定助理都是降低求助成本的嘗試。[[learning-analytics|學習分析]]擁有餵養分配的預測，[[student-modeling|學生建模]]與[[knowledge-tracing|知識追蹤]]擁有其下的模型，而[[recommender-systems-and-learning-paths|推薦系統與學習路徑]]擁有推薦層。它透過校園心理健康與預防系統連結到[[well-being|身心福祉]]，透過完成之後的成果連結到[[career-development-and-readiness|職涯發展與準備度]]，透過依分數行動的風險連結到[[equity-in-ai-education|公平]]與[[privacy|隱私]]，並以決定這一切能否存續的角色與流程，連結到[[administrator|行政人員]]、[[stakeholders|利害關係人]]與[[change-management|變革管理]]。它也連結到[[belonging|歸屬感]]——多數支持工作試圖產生的成果——以及[[pedagogical-safety|心理安全感]]，那是學生一開始願意承認自己需要幫助的條件。

[[learning-gains|學習增益]] 是鄰接的測量節點：它的成果是行政性的而非教學性的，而兩者不會同步變動。

## 聊天機器人與網站：機構資訊的取得

學生服務日益透過對話助理受理問題，而一項 2026 年的隨機實驗直接檢驗了這個取捨：299 位 18–25 歲成人透過大學網站，或一個以學程 PDF 為基礎的 GPT-4o 助理，尋找五項學程資訊。聊天機器人更快（312 秒對 505 秒）、更準確（95.6% 對 78.5%，OR = 7.84），並在每一項知覺測量上評價更好，唯有行為意圖沒有差異。（[[ai-conversational-interfaces-information-seeking-2026|Goebert 等人，2026]]）

例外正是營運上重要的那一項：在詢問課程加簽該聯繫誰的問題上，網站勝出，96.5% 對 85.2%。與具名人物或辦公室綁定的資訊，正是可導覽網站仍勝過生成式答案之處，因此助理更適合部署為網站上的一層，而非取代網站。

## 實務意涵

行政人員可以為期限完成率與持續率或畢業率設定各自獨立的目標，並在一項訊息方案只推動了前者時，誠實報告後者。提醒作用於近期的決定；已獲得的學分與取得學位所需的年數，則受該管道之外的力量形塑。

行政人員可以把跨單位的資料共享保留為一項有歸屬、有經費的服務，而不是假設它會自行發生。在所研究的方案中，一旦一個單位必須辨識出子集、另一個單位必須把它傳遞下去，針對性的訊息就減少了。

方案主持人可以在每一個風險旗標背後要求一份可行的計畫，檢查時機、預算、不可變動性與可用性，因為一項無法付諸實行的建議，會讓一個分數留在本應有支持的地方。

講師可以提供一門綁定課程的助理，讓不會向人求助的學生仍得到答案，然後檢查最需要它的學生是否真的使用它。一個小樣本的高相關性評分，並不能顯示協助觸及了最不可能求助的人。

行政人員可以為任何接收困境或危機揭露的管道，指派一位可問責的真人。一個無法理解個案、也無法把它交給負責人的全天候回覆，是一道篩網，而不是一項支持服務。

## 常見誤解

**「預測哪些學生會陷入困境就是介入。」** 預測是支持的輸入，不是支持。證據刻意把它們分開。一個止於分數的預警儀表板，增加了測量卻沒有增加幫助。

**「一個提高持續就讀的留校計畫，證明 AI 奏效。」** 它證明的是計畫奏效，而 AI 層必須與它所觸發的外展分開評估。CSUNny 試驗直接顯示了限制：八個學期退出率低於 4%，是關於*訊息傳遞*的結果，而不是生成式或預測式系統也能達到同樣效果的證據。

**「成果階梯會塌陷：投入就是留校。」** 每一階測量的都不同——選擇加入、回應、持續、完成——而一個計畫可以推動較低的階梯，卻讓較高的階梯持平。把有回應者的比例當成成功來報告，正是犯了這種替代。

**「公平顧慮是停止使用資料的理由。」** 它是謹慎依分數行動的理由。依預測因子行動可以分配支持，也可以分配懷疑，而風險集中在模型分類最不利的學生身上——這使補救之道成為對使用的治理，而不是放棄測量。
