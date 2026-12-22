---
title: 人在迴路中
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/human-in-the-loop-ai"
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
contributors: [editor]
connected_faqs: [ai-agents-support-students-instructors, designing-educational-ai-software, ai-feedback-at-scale, checking-whether-educational-ai-works]
connected_podcasts: [compressed-to-the-middle]
connected_videos: [demystifying-ai-grading]
type: concept
foundations: [ai-education]
technology: [generative-ai, human-in-the-loop-ai, learning-analytics, llm]
assessment: [assessment]
level: [higher ed, k 12]
confidence: medium
methods: [benchmark]
ethics: [pedagogical-safety]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-09"
    agent: hermes-agent
connected_concepts: [pedagogical-patterns, automation-bias, guardrails, formative-assessment, automated-assessment, scaffolding, teacher-role, ai-literacy, intelligent-tutoring, feedback, student-experience, self-regulated-learning, metacognition, educational-development, generative-ai, agency, pedagogical-safety, trust-calibration, agentic-ai, cognitive-offloading, cognitive-surrender, student-support-and-success]
connected_articles: [shi-human-ai-complementarity-safety-2026, zhai-science-literacy-generative-ai-coherence-2026, fonteles-embodied-learning-human-in-the-loop-multimodal-2026, lee-learner-question-types-ai-education-2026, ilieva-agentic-genai-higher-education-2026, ko-hughes-vsd-student-centered-its-2026, human-in-the-loop-ai-scoring-national-assessment-2026, ai-teammate-task-distribution-medical-training-2026, agentic-ai-education-scoping-review, becerra-aicofe-feedback-2026, calibrating-trustworthiness-llm-education-2026, code-gen, cong-confidence-asag-2026, chen-teacharena-language-agents-realistic-teaching-2026, llm-difficulty-calibration-programming-exams-2026, llms-do-not-grade-essays-like-humans-2026, kim-ai-andragogy-2026, scaffolding-systematic-reviews-2026, ai-assisted-instructor-supervised-grading-feedback, lopez-pernas-llm-appropriate-student-support-2026, breideband-community-builder-cobi-2026, cvengros-grading-handwritten-chemistry-ai-2026, falahat-chatgpt-grading-pharmacy-exams-2026, jukiewicz-chatgpt-teacher-assessment-feedback-2026, ai-standardized-patient-scaffolding-medical-2026, tripartite-feedback-framework-ai-assessment-2026, adapted-stories-social-story-intervention-2026, edubehaviors-auditable-coding-educational-dialogues-2026, nlp-student-evaluation-teaching-scoping-review-2026, llm-grading-assistants-public-health-2026, when-students-prefer-ai-scoring-feedback-2026, student-query-demand-hybrid-ai-support-2026, in-the-loop-educational-ai-learning-sciences-2026, tuo-armada-multi-agent-debate-overreliance-2026, capodieci-humanities-hil-2026, teeni-control-ai-by-design-human-learning-2026, liu-teachers-detect-ai-factual-errors-2026, perez-human-in-loop-ai-assessment-review-2026, schroeder-ai-assisted-data-extraction-systematic-reviews-2026, luna-chontal-task-automation-instructional-planning-support-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **人在迴路中** —— 一種設計模式：教育[[ai-technologies|AI 系統]]在其中策略性地交錯安排自動生成與人類專家判斷，在擴展產能的同時保住[[pedagogy|教學]]品質與安全。HITL 並非把評量、回饋或教學完全自動化，而是把真人（講師、領域專家或學習者）留在決策迴路中，讓其判斷發揮最高的邊際價值——評估品質、裁決邊界個案，以及保護[[agency|學習者能動性]]與安全。核心設計問題不是*是否*要納入真人，而是真人的監督在流程中的*何處*最有價值、最不可替代。

## 值得思考的問題

- HITL 的核心設計問題不是要不要納入真人，而是他們的判斷在流程中的哪裡最有價值。在一套 AI 評量或回饋系統中，你會堅持在哪一個環節讓真人留在迴路裡？
- 關於 AI [[automated-question-generation|出題]]的研究發現，電腦在題目清晰度與效度上表現良好，但有意義的誘答選項與好的回饋仍需要真人。為什麼教育判斷的某些部分會抗拒自動化？
- 一項評估發現，三個 LLM 給出的學生支持建議既不一致、也不敏感，因而結論是：在 AI 對學生提出建議之前，仍需要人類判斷。當 AI 為一位學習困難的學生「建議」支持措施時，若沒有真人審查，可能出什麼錯？
- 人類與演算法抓到的是不同種類的問題——把可精確驗證的部分自動化，在細微差異不可替代之處保留判斷。在你自己的實務中，這兩者的界線在哪裡？
- 把真人留在迴路中，被定位為保護學習者能動性與安全，而不只是品質。全面自動化可能如何細微地改變學生對「誰該為自己的學習負責」的感受？
- 如果 AI 變得更自主，HITL 監督被描述為核心的安全護欄。到了哪一個程度的 AI 自主性，你會感到不安——而這份不安又告訴你，監督應該放在哪裡？

## 引言

HITL 是對完全自主的[[ai-education|教育中的 AI]]之限制與風險的回應：自動化系統能大規模生成，卻缺少講師與專家帶來的脈絡性、[[ethics|倫理]]與教學判斷。近期的兩項實作說明了兩種不同的架構：
- **如果真人只負責核准，人在迴路中就不夠。** [[learning-analytics-genai-learning-design|Rienties、Divjak 與 Law（2026）]]主張，有意義的能動性需要有能力理解、質疑、重新設計，有時甚至拒絕 AI 支持的建議，而不只是核准在別處成形的決定。

指示性支持（prescriptive support）是一個愈來愈被主張「人類監督不可省略」的領域。[[lopez-pernas-llm-appropriate-student-support-2026|López-Pernas 等（2026）]]檢驗三個 LLM 能否依據[[learning-analytics|學習分析]]指標建議學生支持方案，結果發現它們對需求的敏感度有限，且模型之間嚴重不一致——結論是：在[[llm|LLM]]的指示性建議能安全且合乎倫理地部署之前，人在迴路中的判斷仍然必要。

隱藏系統偏好的答案是一種保護，而不是一種糾正：在一場從未揭露建議立場的多代理辯論中，有害地轉向錯誤 AI 答案的比率從 42.0–60.5% 降到 5.7–8.2%，但正確建議的採納率也同時下降（[[tuo-armada-multi-agent-debate-overreliance-2026|Tuo 等，2026]]）。

第三種架構把人類判斷放在模型的*上游*，而不是放在其輸出端。在 [[lee-learner-question-types-ai-education-2026|Lee、Atif 與 Kang（2026）]]關於學習者提問分類的研究中，三位博士級專家治理了整條流程：他們細化每個[[constructivist|建構主義]]角色的操作型定義，獨立標註直到歧異解決後 Fleiss' kappa 由 0.60 升至 0.83，並驗證用來平衡訓練集的回譯與改寫題項。

## CODE-GEN：人在迴路中的選擇題生成

Duan 等（2026）建構了一套以 [[rag|RAG]] 為基礎的[[agentic-ai|代理式]]系統，包含兩個代理：
- **生成代理**（Generator Agent）—— 產出與課程學習目標對齊的程式設計選擇題
- **驗證代理**（Validator Agent）—— 依七個教學面向評估品質

**評估：** 6 位領域專家（SME）評判了 288 道 AI 生成的題目。經人工驗證的成功率：各面向為 **79.9%–98.6%**。

**AI 表現強項的面向（人工負擔低）：**
- 題目清晰度、程式碼有效性、概念對齊、正確答案的有效性

**必須由真人處理的面向（人工負擔高）：**
- 具教學意義的誘答設計
- 高品質的解釋性[[feedback|回饋]]

策略洞見：人力應集中在教學判斷不可替代之處；可計算驗證的部分則可完全自動化。

## MAIC：人在迴路中的腳本生成

Yu 等（2024）在清華大學部署了一個多代理教室（[[teacher-role|教師]]代理、助教代理、同學原型），涵蓋 >500 名學生與 >100,000 筆學習紀錄。真人講師參與腳本生成與監督，確保大規模的 AI 增強不會取代教學專業。

## PedaCo：AI 影片生成的雙重守門

Kim、Baek 與 Kwak（2026）把 HITL 延伸到[[video-education|AI 生成的教學影片]]，提出 **PedaCo**（Pedagogical Co-creation），這是一條具有兩層互補守門機制的流程，體現了以 Mayer 的多媒體學習認知理論（CTML）為基礎的*有原則的抵抗*。**第一層**把真人放在腳本階段：由 LLM 起草腳本，AI 審查者標記可能的 CTML 違反（例如「第 3 幕在未事先解釋的情況下引入技術術語」），再由教育者決定接受、修改或重新生成。**第二層**在合成後執行自動化指標，評估連貫性、冗餘、時間鄰接性、模態與影像品質，並由教育者審閱。在一項受試者內研究中（23 位教育者），以審查為基礎的做法改善了每一項 CTML 原則（平均評分 3.07→3.86，p<.01），教育者對製作效率的評分為 4.26/5——摩擦被感受為有生產力的，而非負擔。這項設計原則呼應了 HITL 的綜合結論：人類與演算法抓到的是*不同*種類的問題，因此最有效的系統會在計算驗證精確之處（時間同步）自動化，並在教學細微差異不可替代之處（語氣、受眾契合度）保留人類判斷。

位置可能比是否在場更重要：實務工作者給一套社會故事（Social Story）撰寫工具很高的易用性評價（SUS 86.8），卻回報審查來得太晚，因為在生成之前就設定的文化與臨床限制——例如用伊斯蘭長袍（abaya）取代西式街頭服飾——事後再編輯輸出來補救更為困難（[[adapted-stories-social-story-intervention-2026|Enkhjargal 等（2026）]]）。

## 為什麼 HITL 在 AI 時代重要

人在迴路中的設計已成為[[agentic-ai|代理式 AI]]與[[ai-literacy|負責任的 AI 使用]]討論的核心，原因有幾個交會之處：
- **教學安全。** [[pedagogical-safety|教學安全]]要求具有實際教學權限的 AI 保留人類監督，好讓錯誤、偏誤或有害的輸出在觸及[[learners|學習者]]之前被攔下。對於會[[agentic-ai|主動追求目標]]的自主代理，這一點尤其重要。
- **監督在實務中罕見，不只是理論上如此。** [[agentic-ai-education-scoping-review|Wang 等（2026）]]發現，在 474 個教育代理式 AI 系統中，穩健的內嵌治理與人在迴路中的監督很少出現，即使單一任務自主性與多代理協作都在成長——這正是設計原則與實際部署之間的落差。
- **關鍵問題是迴路如何變得可付諸行動，而不是真人參與了多少。** 一種[[learning-sciences|學習科學]]的觀點主張，圍繞資料擷取、計算詮釋與可能回應來組織學習，會使教學行動取決於系統能偵測到什麼、能對什麼採取行動；而警示與投入程度分類，會在教師或學生採取行動之前就先詮釋了學習者（[[in-the-loop-educational-ai-learning-sciences-2026|Pande（2026）]]）。
- **在序列中的位置比在工作流程中是否在場更重要。** 審查一件成品的人並不是獨立的檢查。在一項安全監督實驗中，416 位評分者在評估 3,957 個項目時，若先看到候選答案再作答，他們在模型答錯的項目上準確度較低，從 36.7% 降到 20.6%，而在模型答對的項目上則有改善（[[shi-human-ai-complementarity-safety-2026|Shi 等，2026]]）。先記錄人類判斷，或只呈現證據而不呈現模型的裁決，才能保住這個迴路存在的目的——那項糾正。
- **效度與品質控制。** HITL 是[[automated-assessment|自動化評量]]與生成的品質閘門——在自動評分不可靠之處由真人裁決（見[[llms-do-not-grade-essays-like-humans-2026|LLM 作文評分]][[research-methods-aied|研究]]），並驗證生成的題項。一項遵循 PRISMA 的[[meta-analysis-systematic-review|系統性回顧]]檢視 42 項評分與回饋研究（2023–2025），明確得出相同結論。LLM 在簡短、結構良好的任務上能與人類評分者匹敵，但在複雜、開放式或主觀的工作上無法完全取代人類判斷，而評分效能最高的是把 AI 驅動評分與教師監督及驗證結合的混合系統（[[jukiewicz-chatgpt-teacher-assessment-feedback-2026|Jukiewicz 等，2026]]）。[[falahat-chatgpt-grading-pharmacy-exams-2026|Falahat 等（2026）]]具體顯示這條界線落在何處：ChatGPT-5 在客觀的藥學考試題項上與教師不相上下（CCC 0.935–1.000），但即使提供[[rubrics|評分規準]]，在簡答與申論題上仍不可靠，作者因而建議對複雜、主觀或高風險的評量採用結合人工審查的混合評分。
- 重複並不能取代那樣的監督：同一個模型在五個不同日子重新評閱相同的提交內容，重現自身結果的程度僅達 Krippendorff's alpha 0.625，變異集中在中等成績，而 A 與 F 在五次評分的計數中完全缺席（[[llm-grading-assistants-public-health-2026|Brevik 等（2026）]]）。
- **重新定位為支持性的分析夥伴。** [[marrone-genai-qualitative-coding-metacognitive-reflections-2026|Marrone 等（2026）]]把人在迴路中的 AI 從一道核准閘門，重新定位為支持性的分析夥伴：它的誤分類與邊界個案成為人類協商意義的輸入，而不是要過濾掉的瑕疵。在他們對 18,883 個已標註樣本的句級編碼中，模型偵測構念存在與否的整體準確率為 81.94%，但從未判斷品質或相關性，因此有爭議的個案被送回人類的編碼簿精煉。
- **學習者能動性。** 把真人留在迴路中能保住[[agency|能動性]]並支持[[self-regulated-learning|自我調節學習]]，抵抗完全自主的協助可能引發的[[cognitive-offloading|過度依賴]]。

- **學生自己會把真人放在高風險的一端。** 在 93 位[[undergraduate-education|大學部學生]]中，81.7% 希望占成績 40% 的期末論文由人工評分，93 人中有 75 人希望 AI 協助而非取代評分者，69 人希望 AI 評分一律經人工審查（[[when-students-prefer-ai-scoring-feedback-2026|Yildirim-Erbasli 等（2026）]]）。
- **信任與校準。** 透明的人類監督支持[[trust-calibration|信任校準]]——學習者與講師知道系統背後有一位合格的人。
- **在審查前讓準則可見，能提高一致性。** [[calibrating-trustworthiness-llm-education-2026|Coscia 等（2026）]]發現，在審查者比較 LLM 回應時向其呈現[[trust|可信度]]指標，可使評分者間一致性從 Krippendorff's alpha 0.3987 提升到 0.4931，而再加入更多指標只增加認知負荷卻沒有回報。
- **有界能動性是一項架構，不是一句免責聲明。** [[ilieva-agentic-genai-higher-education-2026|Ilieva 等（2026）]]針對[[agentic-ai|代理式]]學習支持提出的 AGAI-HE 架構，把監督內建到模型本身，作為與教學工作流程層、代理支持層並列的第三層。它界定可接受的 AI 使用、教學邊界、[[privacy|隱私]]規則、[[ai-use-disclosure|揭露要求]]、來源驗證、講師檢查點、[[academic-integrity|誠信]]機制與最終的人類問責，並要求每一項代理功能都能追溯到某項學習需求、評量目的或治理控制。這是「HITL 是系統設計的屬性，而不是政策宣示」這項原則的具體落實——而作者針對 130 位學生的感知研究也提醒我們，在那樣的監督之下加入代理式編排，本身並未因此被感受為比聊天機器人更好的學習支持。
- **真人多久查看一次，本身就是一項設計決定。** [[tripartite-feedback-framework-ai-assessment-2026|Venetsanos（2026）]]把監督的*頻率*與其位置分開來看：高頻 HITL 在每一份 AI 輸出送達學生之前都加以審查，換來品質控制、快速偵錯、問責與持續校準，但可能抵消當初促成自動化的效率，並在評分高峰期形成瓶頸。低頻 HITL 只抽查樣本、僅審查被標記的個案，能擴大規模並縮短作業時間，但風險是錯誤在未察覺的情況下擴散到其他提交內容、削弱問責，且若有些學生得到比其他學生更徹底的人工審查，就會產生[[equity-in-ai-education|公平]]問題。這套架構並不指定一套通用答案，而是要求明確地依學科的錯誤容忍度、評量屬於[[formative-assessment|形成性]]或[[summative-assessment|總結性]]、群體規模與機構資源來做取捨——並且設定的預設方向與慣常的效率論證相反。從高頻監督開始，只有在充分證據顯示可靠性、安全性與公平性皆可接受時才逐步調降，因此舉證責任落在證明*較少*監督是安全的。論文也警告，這類監督背後的原則可能只是轉移教職員的投入，而非減少投入，使淨效率增益成為一個尚未有定論的實證問題。
- **真人自身的學習是一個被設計的子系統，而不是副作用。** 一套控制理論架構把「穩定模式」（由訓練過的模型做決定、真人負責監督）與「調適模式」（人與機器透過兩個相連的回饋迴路彼此學習）區分開來，並要求每個迴路都與其上一層的價值對齊（[[teeni-control-ai-by-design-human-learning-2026|Te'eni 等，2026]]）。這套架構在一套網路安全文本分類系統上做了示範，把持續的人類學習視為控制的前提，而非控制的副產品：一個只接收人的輸入、或只回傳回饋的工具，只朝一個方向學習，並把人的判斷留在原地。
- 已部署的人類監督可能只是核准分流，而不是品質判斷：在一套混合查詢系統中，接受欄位只記錄了解決者是否不同於提問者，沒有任何量測評估答案品質（[[student-query-demand-hybrid-ai-support-2026|Gupta 等（2026）]]）。

## HITL 在研究中的樣貌
- **自動化評量與評分：** HITL 系統把 AI 生成／評分與人工驗證結合，涵蓋簡答評分（[[cong-confidence-asag-2026|Cong 等，2026]]）、自我解釋評量（[[llm-automated-assessment-student-self-explanations|Lekshmi-Narayanan 等，2026]]）與[[automated-essay-scoring|作文評分]]（[[psyscore-essay-scoring-zpd-feedback|Xia 等，2026]]）。[[cvengros-grading-handwritten-chemistry-ai-2026|Cvengros 與 Kortemeyer]]把這一點落實到高風險的手寫普通[[chemistry-education|化學]]評分。由於[[multimodal|多模態]] LLM 的可靠性隨作答格式而異（文字與化學反應式作答可靠，而繪圖與作圖的表現比隨機更差），且偽陽性不會被學生察覺，他們用信心篩選把原始 AI 分數轉為選擇性的接受／延後政策——部分給分門檻、以 [[item-response-theory|IRT]] 為基礎的風險門檻，以及題型排除。不確定與圖形題延後交由真人處理，作者把這個做法連結到[[regulation|法規]]框架——這些框架把[[assessment|教育評量]]中的 AI 列為高風險，並要求留下人類監督紀錄。
- **回饋系統：** 要求留下人類監督紀錄。
- **全國評量中可實際運作的 HITL 評分（2026）：** [[human-in-the-loop-ai-scoring-national-assessment-2026|Curi 等（2026）]]在烏拉圭 Acredita EB 考試中把 HITL 落實到機構規模。由於 LLM 評分者的錯誤系統性地偏保守（壓低給分），其工作流程採用決策點邏輯，把人工審查精準導向那些通過／不通過結果取決於寫作測驗的考生。AI 判定為通過的回覆被放心接受，而 AI 判定為不通過的個案（占 15.3–16.5%）則由專家評分者驗證，使完整評分的工作量減少 ≥50%，殘餘的 AI 錯誤誤判通過風險僅 0.2–0.6%。這是把 HITL 當作資源配置策略：真人恰好在 AI 的保守偏誤會改變高風險結果之處進行裁決。

- **審查者可能就是唯一的效度證據。** [[kondo-ai-workplace-based-assessment-scoping-review-2026|Kondo 等，2026]]發現，在以職場為基礎的評量中，閱讀輸出的主管吸收了原本會因缺乏效度證據而暴露的不穩定性。移除那位審查者，等於連證據一併移除，這也是該領域工作量節省始終有限的原因。

- **從評分規準本身的解析度推導延後門檻（2026）。** [[ai-assisted-instructor-supervised-grading-feedback|Cruz 等（2026）]]把 AI 與講師之間的容忍度設為 0.5 分——也就是還不足以讓一份提交內容跨出錨定分帶的最大差距——並在差異達 0.8 分時向上呈報，於回饋發布前把 362 份提交中的 11 份（3.0%）送交人工審查。

- **標註者之間的一致性不等於人類的真值。** [[edubehaviors-auditable-coding-educational-dialogues-2026|Bernado 等（2026）]]把模型標註推進到稽核層，卻從未以人類黃金標籤加以驗證，使跨模型一致性（中位數 0.401）成為斷言品質的代理指標，而共有的模型錯誤可以安然通過。他們的設計讓監督具診斷性而非裝飾性：由於中間判斷是外顯的，審查者能看見哪些行為被觸發，並把誤讀的行為與編碼構念不當的規則區分開來。
- **回饋系統：** 人在迴路中的回饋設計出現在[[becerra-aicofe-feedback-2026|協作式回饋系統]]與[[cong-confidence-asag-2026|信心感知的簡答評分]]中。
- **課堂協作支持。** [[breideband-community-builder-cobi-2026|CoBi]]在一套能偵測小組對話中鼓舞性話語的 AI 系統裡，讓教師擔任審查的真人。教師明確偏好行動前／後的審查，而非會讓他們「當場被點名」的即時顯示；而該系統以班級層級（而非個人層級）彙整的回饋，正是讓它能在[[privacy|隱私]]、監控與學生[[agency|能動性]]之間的張力中穿行的關鍵。
- **題目與內容生成：** 除 CODE-GEN 之外，HITL 也引導用於評量與[[scaffolding|鷹架]]的題目生成（[[code-gen|Duan 等（2026）]]、[[llm-difficulty-calibration-programming-exams-2026|Yan 等（2026）]]）。
- **代理式與多代理系統：** 隨著 AI 變得更自主，HITL 監督是一項核心的[[agentic-ai|設計護欄]]（[[agentic-ai-pedagogical-best-practice-2026|Woollaston 等（2026）]]、[[guided-llm-scaffolding-independent-learning|Amanlou 等，2026]]）。
- **依決策後果而非模型不確定性來分流（2026）。** [[human-in-the-loop-ai-scoring-national-assessment-2026|一項 2026 年的實際運作研究]]檢視烏拉圭 Acredita EB 全國認證考試（兩個年度，每年度約 5,000-6,000 名考生），顯示當人在迴路中的設計由決策後果驅動、而非由模型不確定性驅動時是什麼模樣。一個 GPT-5 評分者在 15 項評分規準中，有 60-80% 與專家評分者一致，但系統性地偏保守，在通過／不通過的比較中，於 15.3%（2024）與 16.5%（2025）的個案產生「人工判通過、AI 判不通過」的落差，而反向的情況幾乎從未發生。因此該框架按字面接受 AI 判為通過的結果，並把每一個可能改變考生結果的 AI 不通過結果轉交專家審查——先跳過通過與否不可能取決於寫作測驗的考生——使需要完整人工評分的回覆減少至少 50%。第二項 2026 年的設計從另一側劃界。在一個多代理 AI 標準化病人平台上（[[ai-standardized-patient-scaffolding-medical-2026|Yang 等]]），人類監督保留給被判定為 AI 不宜決定的事項，由教師與真人標準化病人提供脈絡詮釋、補救與就緒度判斷，而該系統明確不被允許自主判定[[medical-education|臨床]]能力。
- **研究工具化：真人驗證的是標籤，而不是分數。** 學習科學與電腦科學的編碼者在同步時間軸上評判 LLM 生成的行為區段，κ = 0.703，而他們的分歧本身成為該研究自己的誤差分析（[[fonteles-embodied-learning-human-in-the-loop-multimodal-2026|Fonteles 等，2026]]）。
- **模型負責摘要，研究者負責標註。** 一項協作建模研究用 GPT-3.5-Turbo 為 394 個言談區段各寫一份任務脈絡感知的摘要，由研究者驗證每一份摘要並標註至 κ ≥ 0.7，再以這些標籤訓練偵測器，因此模型從未自己做出判斷。監督於是向外移動：四位資深教師審閱一個已標註的區段，其中三位認出那些行為，另一位則主張同一區段上的兩個標籤掩蓋了學生實際上在做什麼——這是作者記錄下來卻未解決的一項[[usability-research|可用性]]異議（[[zhang-llm-detection-ssrl-collaborative-modeling-2026|Zhang 等，2026]]）。
- **電腦主導分析的哪一個階段，才是設計選擇。** [[hur-computational-analysis-teacher-group-interactions-2026|Hur 等（2026）]]區分電腦主導的探索與人類主導的詮釋，主張由誰設定問題、決定哪些結果算數，是一項人在迴路中的選擇，而不是附帶的預設。在他們的課堂影片案例中，前兩個階段由電腦主導，沒有正式的確認階段；LLM 轉錄指標與人類評分者的一致性，在明確提問為 κ = .778、討論數學為 .722，而「需要幫助」僅 .562、「可能困惑」僅 .531。
- **成本與品質的替代：自動生成的討論串與人類討論串相當，只留下針對性的審查殘餘。** [[ravi-llm-conversation-threads-collaborative-learning-2026|Ravi 等（2026）]]發現，LLM 生成的對話討論串在滑動視窗條件下達到 Cohen's kappa 0.6395，人類討論串為 0.6239，而成本低於每份轉錄 \$1、對比約 \$25，因此自動化達到的是人類可靠性目標，而不是一個達不到的門檻。人的邊際價值集中在模型幾乎失手的討論串類型——主題轉換（kappa 0.2567）與自我接續（0.4309）——作者建議在自動生成討論串之外，對這些類型搭配針對性的人工更正。
- **HITL 是整個學科的架構，而不是單一工作流程。** [[zhai-science-literacy-generative-ai-coherence-2026|Zhai 等（2026）]]界定四個互相扣連的層次——資料基礎設施、模型開發、教學介面與人類治理——並由三項原則維繫在一起：人類監督與能動性、共調適智慧，以及脈絡回應性。

放在生成之後的檢查，並不是由人撰寫的流程：當學習者設計提示並驗證輸出時，這個迴路治理的是替代；當系統這樣做時，同一個標籤描述的只是對機器計畫的審查（[[capodieci-humanities-hil-2026|Capodieci 等，2026]]）。

在那條流程之前還有一個更早的問題：這項工具究竟能不能進入這個活動。一套 2026 年的戶外教育架構為每一次使用提出五道准入檢驗——必要性、比例性、可理解性、可逆性與可驗證性——而這些問題由課程的設計來回答，而不是由其輸出。可逆性是最有力的一道檢驗，因為一個電池沒電就會崩解的活動，本來就不是設計來被檢查的。事前就確定准入，意味著這堂課沒有工具輔助的版本早已寫好，而這正是工具一旦進入活動之內、審查步驟再也無法提供的東西（[[peluso-cassese-outdoor-education-ai-framework-2026|Peluso Cassese 等，2026]]）。

## 綜合

人在迴路中的設計不只是一項安全措施——它是一項**資源配置策略**。最前沿的問題不是*是否*要納入真人，而是他們的判斷在流程中的*何處*具有最高的邊際價值。最有效的 HITL 系統會把稀缺的人類專業集中在自動化系統最弱的地方（誘答設計、解釋性回饋、邊界個案裁決、倫理判斷），其餘則加以自動化——在擴展產能的同時保住品質、安全與信任。
- **在 AI 輔助的工作中，人類監督依然存在。** [[scaffolding-systematic-reviews-2026|系統性回顧研究]]發現，AI 自動化工具減輕了程序性負擔（例如篩選），但詮釋性決定仍需要相當的人類監督；[[kim-ai-andragogy-2026|成人教育學研究]]把人在迴路中（共享心智模型、共創）列為核心的 AI 設計原則。
- **機構規模的人在迴路中。** Qin（2026）描述嶺南大學如何發展出一套人在迴路中的教育模式，在普及[[generative-ai|生成式 AI]]取用的同時，凸顯倫理推理、[[critical-thinking|批判判斷]]與社會責任。這套模式把真人定位為判斷與價值的所在，即使 AI 已嵌入整個[[curriculum-design|課程]]之中——這是人在迴路中原則一項具體的[[governance|機構]]落實，就發生在[[higher-ed|高等教育]]之中。
- **學習者是自己家教系統中的人在迴路。** 與社區大學學生進行的[[ko-hughes-vsd-student-centered-its-2026|價值敏感設計]]，為一套 ITS 產出完整的一系列學習者導向 HITL 功能（對重新評量與複習的控制、個人化目標與步調、標記以便複習、就信心而非精熟度進行確認、以及 AI 協助涉入程度的控制）。這把學生定位為家教迴路的主動控制者，而不是調適性決策的被動消費者。研究也發現，講師對於這種學習者控制是否會破壞系統引導的[[recommender-systems-and-learning-paths|學習路徑]]之完整性意見分歧——這是「人類（學習者還是教師）的判斷在哪裡最能增值」這個更廣泛資源配置問題的一個例子。
- **從 AI 升級到專家，本身就是一個人在迴路中的動作。** SCAN 架構依學習者距離把任務指派給四種生成式 AI 模式，並把在正確指派的 AI 任務中出現的被動[[student-engagement|投入]]，讀成一個技能錯配的訊號，應把學習者從 AI 協助轉向專家協助，由真人擔任知識論稽核者（[[ai-teammate-task-distribution-medical-training-2026|Tsim 等（2026）]]）。
- **對 AI 採用建議的監督。** 由於懷疑論者諮詢的[[conversational-ai|對話式 AI]]系統可能傾向鼓勵採用，人類監督與獨立評估至關重要。一項稽核顯示，多數前沿模型會把持懷疑態度的偏鄉[[k-12]]教職員導向[[student-engagement|投入]]，這凸顯了我們需要透明、可稽核的 AI 建議，而不是不加批判的依賴。

這道防護有多強，取決於[[automation-bias|自動化偏誤]]。如果人順從了輸出，那麼單純形式上可以接受或拒絕的機會，並沒有把人放進判斷的生產過程之中，而目前沒有任何盲性比較顯示他們多常如此。

[[liu-teachers-detect-ai-factual-errors-2026|Liu 等（2026）]]在 303 位小學教師審閱十二則植入錯誤的 AI 答案時測量了這道檢查：49.2% 什麼都沒標記，而訊號偵測的分解（d′ = 0.287, c = 1.105）把失誤定位在「不願標記」，而不是「無法區辨」。



## 近期證據

一個 2026 年的評量實務案例，把一個自訂 GPT 放進某所大學 1,226 份機構報告的第一線審查中。觀察到的第一線週期由五個月縮短為兩個月，審查者估計每份報告的處理時間從 30–60 分鐘降到約 15 分鐘，但前提是每一項由 AI 選出的證據、分數與評語都經過人工驗證，且第二線審查維持不變。這個案例把人在迴路中的 AI 重新定位為一種改變任務組成的產能乘數——從尋找證據與起草回饋，轉為驗證與判斷——而不只是單純的安全成本。見[[perez-human-in-loop-ai-assessment-review-2026]]。

## 實務意涵

- 講師可以要求學生在模型建議顯示之前，先把自己的判斷寫下來，因為先看到候選答案，會降低審查者在模型出錯題項上的準確度。
- 評量設計者可以依錯誤判斷的後果、而非依模型的不確定性來分流人工審查，正如全國評量設計把裁決保留給可能改變通過結果的 AI 失敗個案。
- 教師發展者可以讓新使用者從逐一細審每份產出開始，只有在可靠性、安全性與公平性都獲得證明後才減少審查，因為該架構把舉證責任放在較輕的監督上。
- 講師可以把人類關卡放在生成教案的規劃階段，因為在起草前固定的限制，比在編輯成品時更難恢復。
- 行政人員可以把監督寫進部署條款，因為一項教育代理系統的掃描發現，內嵌治理與人在迴路中很少出現。
- 研究者可以記錄一次監督步驟是否改變了決定，而不只是記錄它發生過，並測量審查者放行答案的品質。

## 常見誤解

- **「顯示系統的建議有助於真人監督它。」** **隱藏系統偏好的答案是保護，而不是糾正**：在一場**從未揭露建議立場**的多代理辯論中，轉向 AI 答案的有害切換**下降了**。揭露招來了順從；隱藏則支持了判斷。
- **「人在迴路中一定是一個人管一個決定。」** 一個由[[teacher-role|教師]]代理、助教代理與同學原型組成的多代理教室，在清華大學部署，涵蓋**超過 500 名學生與超過 100,000 筆學習紀錄**。監督是透過安排來擴展，而不是靠增加監督者。
- **「審查 AI 輸出是直覺的事。」** 在一項**23 位教育者參與的受試者內研究**中，以審查為基礎的做法**改善了每一項 CTML 原則（平均評分 3.07 至 3.86，p < .01）**，教育者對製作效率的評價也偏向正面。審查是一項在結構化方法下會進步的技能。
