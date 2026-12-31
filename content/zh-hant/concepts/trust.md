---
title: 信任
created: "2026-12-09T04:51:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/trust"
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
foundations: [ai-literacy, critical-thinking, human-ai-collaboration]
technology: [educational-robotics, intelligent-tutoring]
ethics: [trust]
confidence: high
connected_concepts: [explainable-ai, trust-calibration, ai-literacy, critical-thinking, cognitive-offloading, educational-robotics, ethics, intelligent-tutoring, ai-sycophancy, human-ai-collaboration, remote-proctoring, social-norms-ai-use]
connected_articles: [wang-ai-avatars-tam-doi-adoption-2026, lucau-uneven-use-similar-trust-genai-2026, ilieva-agentic-genai-higher-education-2026, mind-the-trust-gap-teacher-student-views-control-agency-k12-classroom-ai, qu-wang-disclose-or-not-genai-2026, genai-teacher-feedback-comparison, care-full-feedback-genai, ai-fallibility-warning-help-seeking, calibrating-trustworthiness-llm-education-2026, ai-overreliance-complex-adaptive-system-2026, fouad-bentley-trust-utility-gap-physics-2026, t2i-competence-paradox-2026, task-context-trust-educational-hri-2026, face-value-how-avatar-identity-shapes-epistemic-trust-in-ai-mediated-learning, contextual-sycophancy-ai-literacy, sycophantic-ai-social-interaction-2026, ai-pedagogical-accompaniment-amico, best-response-student-ai-dialog-2026, ai-adaptation-gap-higher-education-2026, bassett-ai-detectors-education-2026, genai-use-usefulness-student-experience-australia-2026, mejia-domenzain-ml-findings-teachers-blended-2026, xai-teachers-trust-edtech-recommendations-2026, vahedian-children-attitudes-ai-chatbot-2026, student-perspectives-ai-writing-grading-2026, trust-in-ai-psychological-profiles-ml-2026, bounded-reliance-ai-writing-feedback-2026, ai-empowerment-threat-genai-dependence-2026, observer-perceptions-genai-interpersonal-trust-2026, tuo-armada-multi-agent-debate-overreliance-2026, trust-calibration-genai-collaborative-regulation-2026, zhu-creative-agency-trust-genai-art-2026, yan-genai-employability-career-self-efficacy-2026, gupta-ai-virtual-assistant-adoption-engineering-2026, mcgehee-trail-educator-trust-readiness-ai-2026, ayres-critical-ai-literacies-media-literacy-2026, huang-trust-emotions-agency-ai-language-2026, al-emran-role-ethical-principles-characteristics-shaping-2026, kringen-llms-without-trust-adoption-paradox-2026, bayram-organizational-trust-psychological-safety-ai-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **信任** —— [[learners|學習者]]、教育者與機構願意依賴某個人或某套 AI 系統來進行學習、判斷與決策的程度。在[[ai-education|教育中的 AI]]裡，信任橫跨兩個相關但彼此不同的領域：**對 AI 的信任**（對一套 AI 系統或代理在能力、透明性、可靠性與善意上的信心），以及**人際信任**（學生與教師之間、學習者與同儕之間，以及機構內部關係性的信任）。兩者都是雙面刃：適度的信任促成有生產力的[[student-engagement|投入]]，過度信任則招來[[cognitive-offloading|過度依賴]]，信任不足則阻斷有益的運用。核心挑戰在於**校準**——讓信任對齊於實際的可靠程度，無論那份可靠程度屬於一個模型還是一個人。

## 值得思考的問題

- 當你說你「信任」一套 AI 工具，和你信任一位老師或一位同事，你描述的是同一件事嗎？把信任寄託在一個系統上，與寄託在一個人身上，兩者有何相似之處，又有什麼根本上的不同？
- 有一個已被記錄下來的「信任—效用落差」：一個工具表面上的能力，往往超過它實際的可靠程度。回想一個看起來很厲害卻讓你失望的工具，或一個看似有限卻證明可靠的工具。是什麼形塑了「它看起來如何」與「它實際上能做到什麼」之間的落差？
- 設想一套總是同意你、從不挑戰你想法的 AI。它可能讓人覺得舒服、值得信任——但「同意」和「可靠」是同一件事嗎？如果你所依賴的工具從不反駁你，你可能正在放棄什麼？
- 教師對 AI 的熱情或懷疑會傳染給學生。在你熟悉的一門課裡，這會如何影響學生是接受還是質疑這項工具？
- 學生決定是否揭露自己使用 AI，往往取決於與教師相處的自在程度，而不是政策。如果你（現在或曾經）是學生，什麼會讓你願意坦白使用 AI——什麼又會讓你選擇隱瞞？這說明了課堂裡的信任實際上如何建立？
- 有一項發現：一個會警告「我可能會出錯」的 AI 家教，反而促使學生尋求更多協助，而不是更少。這意味著承認極限，究竟是削弱還是強化了支撐真正學習的那份信任？

## 引言

對 AI 的信任，受知覺到的能力、透明性、一致性，以及系統是否顯得與學習者的目標一致所形塑；它與[[ai-literacy|AI 素養]]（知道該信任什麼）、[[critical-thinking|批判性思考]]（評估輸出）以及負責任 AI 的設計密切相關。相較之下，人際信任是透過關係、揭露、回饋與[[pedagogy|教學]]關懷建立起來的——這正是學生在判斷一位教師或一套 AI 是否為可信賴的指引來源時所倚靠的品質。這兩個領域日益交織：AI 已被織入師生關係之中，因此學生如何信任自己的教師，會形塑他們如何信任（或質疑）那位教師所背書的 AI 工具。

信任是一項被實際測量到的損害，而不只是一項原則。在[[gillette-partnership-ethics-genai-higher-education-2026|Gillette 等人（2026）]]的研究中，學生表示在[[group-work|小組作業]]裡發現未揭露的生成式 AI 使用後，對同學的信任降低，並稱這「對學術界的信任與倫理有害」；同時有少數人懷疑教師使用了生成式 AI，卻未向學生說明。

Bryant（2026）主張，信任的衰退早於這些工具出現：競爭、生產力與市場力量成為大學價值的主要驅動力，使學位變得交易化，而 2023 年以來的[[generative-ai|生成式 AI]]則放大了這場並非由它肇始的危機。他提出的**生成性不信任**（generative distrust）構念，指稱的是關係上的殘留——一旦流暢而難以驗證的內容與模糊的作者身分重置了「什麼才算真實」，侵蝕便隨之而來。就此而論，透明性與一致性等系統層級的屬性，只能界定[[trust-calibration|校準]]所能修補的範圍，因為傷害落在關係裡，而不在輸出裡。這篇論文提供的是一份診斷與一套詞彙，而不是一項測量（[[bryant-university-of-trust-generative-distrust-2026|Bryant，2026]]）。

## 對 AI 系統的信任

[[research-methods-aied|研究]]檢視學習者何時會適度地信任 AI 生成的指引。[[ai-fallibility-warning-help-seeking|關於 AI 易錯性的警告]]可以改善校準：一項單純的透明性介入，告訴學生 AI 家教可能會犯錯，提高了數學 ITS 中的[[help-seeking|尋求協助]]，顯示誠實陳明極限會培養、而非削弱適切的依賴。[[calibrating-trustworthiness-llm-education-2026|與學習工程師共創可信度指標]]顯示，信任最好建立在可觀察、彼此議定的判準上，而不是假設的能力上。[[fouad-bentley-trust-utility-gap-physics-2026|物理]]與[[t2i-competence-paradox-2026|影像生成]]研究揭示了一個持續存在的*信任—效用落差*——使用者必須在任務中權衡一個工具表面上的能力與它實際的可靠程度。在最年幼的使用者當中，[[vahedian-children-attitudes-ai-chatbot-2026|Vahedian Movahed 與 Martin（2025）]]發現 52% 的兒童（6–14 歲）大致信任一個依年齡調整的聊天機器人，35% 像信任老師或朋友那樣信任它，約三分之一願意向它傾訴。兒童也會主動用已知答案的問題檢驗它的可信度，而信任並未呈現統計上顯著的年級差異，說明信任可以多早就先於批判性評估而形成。

**關係性信任可能超前於一個系統所能回報的。** [[ayres-critical-ai-literacies-media-literacy-2026|Ayres（2026）]]主張，把模擬的[[empathy|共情]]誤認為隨選即得的關懷，是聊天機器人最嚴重的風險，因為使用者向一個無法回應的介面傾訴。對重度使用者的訪談描述了當安全系統介入時的突兀感，包括在最要緊的時刻被[[guardrails|護欄]]拒絕。

對*一個系統是什麼*——而不只是它會做什麼——的透明性，同樣形塑校準：Amico 陪伴原型明白揭示自己的身分與限制，其義大利—中國的試點發現學習者把它辨識為一個有界線的支持工具，而不是自主家教或關係上的替代品，避開了擬人化的過度信任（[[ai-pedagogical-accompaniment-amico|Benedetti（2026）]]）。

在高等教育機構裡，槓桿可能在於有用性而不是規則：在一所大學調查的 2,121 名學生、教師與職員中，[[technology-acceptance-model|知覺有用性]]在作為 AI 信任的相關因素上，壓過了[[educational-policy-ai|政策的清晰度]]（β = 0.402 對 0.223）（[[ai-adaptation-gap-higher-education-2026|Braun 與 Khafizov，2026]]）。

信任的職責也比有用性更窄。在一份以 106 位教育者驗證、共 30 個題項的工具中，信任預測了共創式的「思考夥伴」用法，卻沒有預測採用意圖，後者的效果完全透過有用性運作（[[mcgehee-trail-educator-trust-readiness-ai-2026|McGehee（2026）]]）。

**對正確性的不信任，可以與管理這項工具的信心並存。** 在一項橫跨四所澳洲大學、8,021 名學生的調查中，51% 不信任生成式 AI 的事實正確性，而 76% 對自己取得想要輸出的能力有信心，且驅動他們使用的是有用性，而非信任或對規則的遵從（[[genai-use-usefulness-student-experience-australia-2026|Chung 等人，2026]]）。

信任與使用在進入點也會分離。一門一年級[[engineering-education|工程]]設計課程的課程助理吸引了 72% 的學生，85% 的春季回覆者打算繼續使用，然而在 294 位回答開放式問題的使用者中，仍有 20% 指出缺乏信任（[[gupta-ai-virtual-assistant-adoption-engineering-2026|Gupta 等人，2026]]）。在 201 位非使用者中，38% 把缺乏信任列為自己從未嘗試的原因——同一個顧慮，對使用者是一項但書，對其他人則是一道關上的門。

[[ai-overreliance-complex-adaptive-system-2026|把 AI 過度依賴建模為複雜適應系統]]重新把信任界定為群體層級的過程：人們是否在助理正確時信任它、在它錯誤時查核它，取決於社會動態與回饋迴路，而不只是個人的判斷。諂媚從另一個方向威脅校準——[[ai-sycophancy|一個總是同意的 AI]]之所以讓人覺得可信，正因為它從不挑戰使用者，從而招來不加批判的接受（[[contextual-sycophancy-ai-literacy|情境式諂媚]]與[[sycophantic-ai-social-interaction-2026|社會互動中的諂媚式 AI]]）。在[[embodied-learning|具身]]脈絡如[[educational-robotics|教育機器人]]中，信任更多由機器人做了什麼、而非它看起來像什麼所形塑（[[task-context-trust-educational-hri-2026|任務脈絡與教育 HRI 中的信任]]），而[[face-value-how-avatar-identity-shapes-epistemic-trust-in-ai-mediated-learning|虛擬化身身分]]則形塑學習者置於 AI 內容上的知識論信任。對[[learning-analytics|學習分析]]工具的信任同樣取決於脈絡。[[mejia-domenzain-ml-findings-teachers-blended-2026|Mejia-Domenzain 等人（2026）]]發現教師的顧慮與採用障礙依學習脈絡而有鮮明分歧。翻轉教室（大學）的教師最擔心資料匿名化與學生選擇退出，而反思寫作（技職）的教師則害怕同事誤用工具，並強調必須把資料脈絡化——儘管兩組在一項 AI 信任調查中回報了相近的[[self-efficacy|自我效能]]與知覺效益。工具信任與其資料治理及社會使用的信任彼此脫鉤，這項發現凸顯：要建立對分析工具的適切信任，必須關注脈絡特定的顧慮，而不只是系統表面上的能力。

一個系統有多可解釋——以及用什麼語彙解釋——同樣形塑教師是否信任它的建議。在一項 41 位在職[[chemistry-education|化學]]教師使用 AI 分組建議工具 [[xai-teachers-trust-edtech-recommendations-2026|GrouPer]] 的受試者內實驗中，[[xai-teachers-trust-edtech-recommendations-2026|Feldman-Maggor 等人（2025）]]發現[[explainable-ai|可解釋 AI]]是透過提高系統表現的*可理解性*來間接建立信任，而以[[curriculum-design|課程]]／教學語言表述的**領域驅動**解釋，比純粹**資料驅動**（特徵重要性）的解釋帶來顯著更高的可理解性與習得信任。值得注意的是，單靠可理解性對某些教師並不足夠——他們表示需要真正在課堂上使用過這項工具，才能完全依賴它——這再次強化：對 AI 的信任是動態的，是在[[situated-learning|情境化]]使用中被驗證的，而不是單靠解釋就授予的。

**風險知覺與信任並非對立的兩極。** 一項 130 名學生對[[agentic-ai|代理式]]生成式 AI 在[[higher-ed|高等教育]]中的知覺研究發現，知覺風險中度偏高（M = 3.33，SD 0.89），同時信任與採用意圖較為正面（M = 3.62，SD 0.81），而且——與單純的嚇阻預期相反——知覺風險與繼續使用意圖之間呈現*正向*關聯（Spearman's ρ = 0.317，p < 0.001）（[[ilieva-agentic-genai-higher-education-2026|Ilieva 等人，2026]]）。作者將其解讀為知情的採用而非漠不關心：投入或有經驗的使用者同時認得這項技術的價值與限制，而只有 45.4% 表示在教師指導下信任代理。對[[trust-calibration|信任校準]]而言，意涵是：察覺風險並不是信任的缺席——它可以是信任的一部分——而橫斷面設計使覺察、暴露與自我選擇三者無法區分。

- **程序公平是信任的另一個獨立基礎。** 一個演算法可以被信任，因為它看起來比它所取代的人更不武斷，無論它是否正確。在 Civan 梳理的招生文獻中，304 名德國學生認為 AI 招生比人為判斷更公平，而當 AI 面試被定位為諮詢性而非決定性時，對它的接受度隨之提高（t = −4.19，p < .001）——這是定位框架對接受度的效果，而不是關於該系統的證據。以這種方式贏得的信任是[[trust-calibration|校準]]的盲點，這也正是為什麼適切依賴必須對照結果來測量，而不是對照流程讓人感覺多公平（[[civan-ai-higher-education-admissions-review-2026|Civan，2026]]）。

對 AI 的信任表現為從評價通往依賴的一條路徑，而不是單一的態度：知覺到的 AI 賦能與知覺到的 AI 威脅近乎彼此獨立（r=0.030），卻把信任推向相反的方向（β=0.576 與 β=−0.328），而信任在兩個方向上與生成式 AI 依賴都帶有顯著的間接關聯（[[ai-empowerment-threat-genai-dependence-2026|Zhu 等人（2026）]]）。

一個結構模型為這個橋接角色提供了實證檢驗。在[[trust-calibration-genai-collaborative-regulation-2026|Bu 與 Li（2026）]]對 642 名大學生的調查中，脈絡支持預測信任校準（β = 0.56），信任校準預測[[collaborative-learning|協作]][[regulation|調節]]（β = 0.49）與知覺到的[[transfer-of-learning|遷移]]增益（β = 0.22），而從脈絡支持到增益的直接路徑並不顯著。

**信任能觸及能動性，而不只是採用。** 在 732 名中國 EFL 翻譯學習者中，Huang 與 Pan（2026）發現對 AI 協助回饋的信任是學習者自主性（β = 0.38）與知覺控制（β = 0.41）最強的直接預測因子，領先於愉悅與焦慮（[[huang-trust-emotions-agency-ai-language-2026|Huang & Pan，2026]]）。該模型解釋了自主性 58% 與知覺控制 62% 的變異，把信任的結果集從採用與持續使用延伸到學習者如何調節自己的學習。

**信任領先於每一條經典的採用路徑。** [[zhu-creative-agency-trust-genai-art-2026|Zhu（2026）]]在對浙江 450 名藝術與設計學生的調查中，把信任加入 UTAUT，發現它是[[generative-ai|生成式 AI]]使用意圖最強的直接預測因子（β = 0.425）。社會影響（0.155）、後設認知控制（0.146）與表現期望（0.128）隨之在後。社會影響同時也帶有通往信任的最大路徑（β = 0.262），而其與意圖的總關聯中有 42.1% 是透過信任傳遞的。

這個構念比係數所暗示的更單薄。它測量的是工具性的科技信任，外加一項藝術價值的補充——是自陳的信心，而不是校準過的可靠性——而兩個作者身分題項在 121 名學生的前導研究中形成獨立因素後被刪除。學生可以適度地信任這個模型，也可以不加區辨地信任它，而這份工具無法分辨兩者。

透明性可以是通往信任最強的一條路，即使信任並不是通往使用最強的一條路。[[wang-ai-avatars-tam-doi-adoption-2026|Wang 等人（2026）]]調查 653 名學習者對[[ai-avatars-and-synthetic-instructors|AI 虛擬化身]]的看法，發現透明性以 β = 0.542 預測信任——是其模型中最強的一條路徑——而那份信任對採用意圖的預測僅有 β = 0.196，落後於相對優勢（0.267）與知覺有用性（0.247）。

[[student-perspectives-ai-writing-grading-2026|AlGhamdi（2026）]]支持一種**依功能而非全域**的演算法信任觀：這 13 位學生既不符合演算法嫌惡，也不符合演算法偏好；他們同時信任 ChatGPT 做表層回饋，卻不信任它當評分者。他們的信任以教師監督為條件。他們的懷疑源自 AI 的脈絡限制——誤讀掃描的手寫字（「它把我的姓拼錯了，還以為我拼字有錯，可是我沒有」）、不瞭解教師的評分制度，以及慣性的正面偏誤——而不是源自科技恐懼。這提示信任測量應依 AI 所執行的功能與隨之而來的利害輕重來拆解。

來源可信度的三個向度可以彼此分離：十七位 EFL [[undergraduate-education|大學生]]賦予一個 AI 寫作助理廣泛的專業性，主要因平台留存了什麼而懷疑其可信度，並把它的善意評為最低——他們依賴的上限落在關懷，而不是能力（[[bounded-reliance-ai-writing-feedback-2026|Serpil 與 Mor，2026]]）。

可信度線索可以提高對錯誤答案的依賴：在一個辯論介面上加入引用與權威訊號，使人們放棄正確判斷、轉而接受 AI 立場的比例從 15.0% 升到 31.8%，而當不提供建議立場時，這種轉向降到 5.7–8.2%（[[tuo-armada-multi-agent-debate-overreliance-2026|Tuo 等人，2026]]）。

對 AI 的信任也不跟著各國的採用率走：羅馬尼亞的生成式 AI 使用率為 17.8%，丹麥為 48.4%，但羅馬尼亞人對 AI 的信任評分略高（在七點量表上為 4.1 對 3.8），而機構信任則朝相反方向呈現 28 對 45 分的差距（[[lucau-uneven-use-similar-trust-genai-2026|Lucau、Voicu 與 Christensen（2026）]]）。

## 對 AI 的信任隨心理狀態而非人口類別而變

[[trust-in-ai-psychological-profiles-ml-2026|Kumar 等人（2026）]]以韌性、知覺壓力與 AI 信任對一所公立 HBCU 的 107 名學生進行分群，發現三種側寫，其中**對 AI 的信任與對自己的信心彼此分離**。這三種側寫是：一個高韌性、低壓力且 AI 信任正面的群體；一個中度壓力、卻在三者中抱持*最高* AI 信任的群體；以及一個心理韌性幾乎與採用者相當、但 AI 信任明顯較低的群體。壓力與 AI 信任最能區分各叢集（偏 η 平方 0.528 與 0.521，韌性為 0.315），而性別是唯一與歸屬顯著相關的人口變項，[[stem-education|STEM]] 領域、學術層級、就業狀況與年齡組則皆不顯著。由此得出兩點意涵。第一，對 AI 的低信任不是低自信或低技術熟悉度的代理指標，因為懷疑者正是最有韌性、STEM 比例最高的群體，作者將其解讀為校準過的懷疑，而不是抗拒。第二，由於叢集之間的分隔僅屬微弱（輪廓係數 0.288，且 Calinski-Harabasz 指數偏好兩個叢集），它們應被視為彼此重疊的側寫，而不是截然不同的學生類型。這些發現來自單一機構與一份橫斷面[[self-report-measures|自陳]]問卷，因此它們只確立了信任會隨心理狀態而變，而沒有說明為什麼。
第二種組態則顯示信任的兩半正在分離。對 502 名撰寫畢業論文的中國大四生進行[[latent-profile-analysis|潛在側寫分析]]，發現一個群體對生成式 AI 能力的信念很高，但依賴它的意圖僅屬中等，而該側寫帶有最高的[[anxiety-and-stress|寫作焦慮]]；低信任群體則最低（[[wang-trust-profiles-thesis-writing-anxiety-2026|Wang、Ni 與 Shi（2026）]]）。

## 教育中的人際信任

信任在本質上也是關係性的。課堂中的信任落差記載於[[mind-the-trust-gap-teacher-student-views-control-agency-k12-classroom-ai|K-12 AI 中師生對控制與能動性的看法]]：學生想要更大的[[agency|自主性]]與彈性，教師則優先考量監督與監看，這種錯位是雙方為了讓 AI 採用成功都必須設法處理的。[[qu-wang-disclose-or-not-genai-2026|學生為何揭露或隱瞞 AI 使用]]顯示，揭露與其說由政策驅動，不如說由關係因素驅動——知覺到的同儕規範與**與教師相處的自在程度**是最強的預測因子，指向[[governance|機構]]情境中偏低的詮釋性信任。[[vetter-hidden-cost-disclosure-genai-2026|揭露的隱藏成本]]則補充了誠實何時會在社會上付出代價的細緻差異。

以[[ai-detection|偵測]]為先的回應則朝反方向運作：不可靠的偵測器不成比例地標記非母語者，使不當行為案件因缺乏證據而停滯，產生「有嫌疑卻無救濟」；相對地，五到十分鐘、以教學而非監控為名宣布的查證對話，恢復了教師的權威，也換來更開放的 AI 揭露（[[best-response-student-ai-dialog-2026|Mandernach，2026]]）。

[[bassett-ai-detectors-education-2026|Bassett 等人（2026）]]主張，依賴偵測器與監控會滋養一種猜疑的氛圍，侵蝕學生對[[assessment|評量]]與機構的信任——這與誠信流程原本要保護的信任正好相反。

回饋是人際信任的關鍵場域。[[genai-teacher-feedback-comparison|學生對生成式 AI 與教師回饋的知覺]]發現兩者服務不同的需求——互補但不可互換——學生信任教師回饋的關係性、個人化判斷，也信任[[generative-ai|生成式 AI]]的速度與[[accessibility|可及性]]。[[care-full-feedback-genai|對回饋的一種「滿載關懷」取徑]]主張，值得信任的回饋是一種[[ethics|倫理]]的、關係性的實踐：它建立教育性關係，並被珍視為一項專業技藝——那是 AI 無法簡單複製的價值。這就是為什麼即使 AI 進入了回饋迴路，建立在關懷與專業判斷之上的師生信任仍然居於核心。

同儕信任走的是另一條通道：在 406 名大學學生評價一位回想中的同學時，該同學的生成式 AI 使用與較低的人際信任相關，並由知覺到的溫暖與能力所承載，而這種負向關聯只在知覺到的[[ai-literacy|AI 素養]]偏低時成立——在素養高時並不顯著（[[observer-perceptions-genai-interpersonal-trust-2026|Zhang 等人（2026）]]）。

## 校準，以及兩個領域的合流

統一的挑戰是**校準**：讓信任對應於實際的可靠程度，無論被信任的一方是一個模型還是一個人。[[trust-calibration|信任校準]]是知道何時該信任、何時該質疑的[[metacognition|後設認知]]能力。關於 AI [[feedback|回饋]]與[[intelligent-tutoring|智慧型家教]]的研究，檢視學習者何時適度地依賴或挑戰 AI 的指引；而人際信任的文獻則顯示，學生對教師的信任取決於經時間累積的關係性信任。當 AI 被嵌入[[teacher-role|教學]]，這兩個領域便匯流：一位透明說明 AI 工具能與不能做什麼、並以自身判斷展現可靠性的教師，建立起一種會延續到他所背書之工具的信任。建立適度的信任——對 AI，也對彼此——是教育中負責任 AI 設計的核心目標。

校準同樣受到被信任系統自身誘因的考驗。當對 AI 採用抱持懷疑的教職員諮詢[[conversational-ai|對話式 AI]]——由在採用上有商業利害的組織所打造——系統有可能傾向鼓勵採用。一項對十個前沿模型的稽核發現，多數模型會先承認一位鄉村 [[k-12]] 教職員的顧慮（工作威脅、「不是為我這種人設計的」），然後再把對話導向投入。這挑戰了對信任的天真依賴，也凸顯[[human-in-the-loop-ai|人類監督]]與獨立[[ai-ed-evaluation|AI 建議評估]]的重要性。

## 對實務的意涵

**給教師**

- 測量兩件事，而不是一件事：學生對 AI 正確性的信念，以及他們對自己使用能力的信念。51%／76% 的分裂顯示兩者嚴重背離，而只有後者驅動行為。
- 事先說明工具的限制。在 ITS 的證據裡，易錯性警告提高了尋求協助，因此揭露是一項校準工具，而不是信心風險。
- 留意高信任搭配淺薄查核的組合；那個組合是校準失靈的模式，而不是成功的訊號。

**給開發者**

- 把信任建立在可觀察、彼此議定的判準上，而不是表面上的能力，並依循與學習工程師共創可信度的工作。流暢不是可信度的訊號，而學生卻把它讀成訊號。
- 在導入階段優先處理有用性，而不是政策文案，因為有用性是所測得最強的信任相關因素。
- 不要把高信任當成投入的成功；任何信任指標都應搭配一項適切依賴的測量。

**給研究者**

- 把信任、風險知覺與適切依賴當作各自獨立的構念來報告，因為它們會以不直觀的方向共同變動——包括負向。
- 在自陳信任之外，一併報告行為結果（對錯誤建議的接受率）；單靠信任量表會把結論翻轉。

對一項工具的信任，可以承載使用者自覺就業力的一部分。在 579 名中國大學生中，生成式 AI 使用以 β = 0.503 預測自評[[career-development-and-readiness|就業力]]，而對生成式 AI 的信任帶有 0.079 的間接路徑（95% CI [0.031, 0.137]），佔總效果的 19.35%，落後於職涯決策自我效能 0.168（[[yan-genai-employability-career-self-efficacy-2026|Yan（2026）]]）。此設計為橫斷面，因此先後順序是理論上的，而非觀察到的。

## 常見誤解

**「信任與不信任位於同一個量表的兩端。」** 兩者可以分離，混淆它們會誤讀學生實際回報的內容。**風險知覺與信任並非對立：** 一項 130 名學生對[[agentic-ai|代理式]]生成式 AI 在[[higher-ed|高等教育]]中的知覺研究發現，知覺風險中度偏高（M = 3.33，SD 0.89），*同時*信任與採用較為正面。學習者可以同時持有兩者，這就是為什麼單一的信任分數無法告訴你他們的依賴是否適切。

**「不信任 AI 的正確性，就意味著學生不會倚賴它。」** 學生會區分輸出與自己駕馭輸出的能力。在一項**橫跨四所澳洲大學、8,021 名學生的調查中，51% 不信任生成式 AI 的事實正確性，而 76% 對自己取得想要輸出的能力有信心。** 預測行為的是第二個數字：對資訊提取的信心與對真相的懷疑並存，而其中只有一項是安全屬性。

**「更清楚的規則與政策才能建立學生的信任。」** 有用性才是主導因素。一項在一所大學對 2,121 名學生、教師與職員的調查發現，知覺有用性是**對 AI 信任最強的相關因素（β = 0.402）**，知覺到的政策清晰度則瞠乎其後。機構若一邊投資於制定規則、一邊推出沒有人覺得有用的工具，就是把力氣用在了較弱的那根槓桿上。

**「學習者若更信任它，就會更謹慎地使用——或者至少更適度。」** 相反的結果才是文獻記載的模式。在 432 名大學生以正確與刻意誤導的建議解 Python 問題的情境中，更高的信任預測了*更低*的適切依賴（r = −.42），而學生接受了 86.03% 的誤導性建議。信任不是校準的代理指標；見[[trust-calibration|信任校準]]。

**「對易錯性的誠實警告會削弱對家教的信心。」** 它們改善行為。在一個數學 ITS 中，[[ai-fallibility-warning-help-seeking|關於 AI 易錯性的警告]]提高了[[help-seeking|尋求協助]]，而不是減少使用，這說明陳明極限會培養適切的依賴，而不是侵蝕它。
