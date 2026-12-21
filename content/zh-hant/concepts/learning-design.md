---
title: 學習設計
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/learning-design"
source_updated: "2026-12-16T11:29:00-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: concept
foundations: [ai-literacy, curriculum-design, educational-development, learning-design, teacher-role]
pedagogy: [scaffolding]
technology: [generative-ai]
audience: [instructors, faculty developers]
level: [higher ed]
connected_faqs: [top-10-findings-ai-education-instructors, incorporating-ai-literacy, designing-ai-into-learning, designing-educational-ai-software, asynchronous-online-courses-ai]
connected_podcasts: [friction-is-your-friend]
connected_videos: [ai-adapted-learning-designer]
confidence: high
connected_resources: [claw-ed, education-agent-skills, eduprompts, id-toolbox, idstack, lesson-md, liascript, master-instructional-design, onmicro-ai, pedagogical-promptbook, playlab, vibes-diy, intelligent-textbooks, learning-design-wiki, repertoire, elearning-prompt-library, georgia-tech-academic-ai-playbook]
connected_concepts: [interpreting-and-applying-aied-research, pedagogical-partnerships, online-teaching-and-learning, curriculum-design, scaffolding, educational-development, teacher-role, ai-literacy, generative-ai, intelligent-tutoring, personalized-learning, adaptive-learning, formative-assessment, higher-ed, k-12, agentic-ai, inclusive-learning, universal-design-for-learning, learning-theories, learning-sciences, learning-gains, behaviorism, educational-technology-developers, pedagogy, stakeholders]
connected_articles: [roy-aila-lesson-planning-teacher-choices-2026, powerful-learning-with-emerging-technology-2025, claassen-learning-analytics-genai-learning-design-2026, tang-chatbots-learning-design-2026, choi-teacher-ai-interaction-lesson-design-2026, curriculum-as-code-instructional-design-2026, dohn-boundary-object-classifying-genai-learning-activities-2026, instructional-agents-multi-agent-course-gen, didactical-teacher-assistant-dimensional-modeling, instructional-guidance-genai-learning, courseblueprint-adaptive-video-generation, bridging-instructional-design-framework-math, cotal-formative-assessment-scoring-2026, genai-mindtool-generative-learning, ludia-udl-ai-thought-partner-2026, pchl-he-framework-genai-content-creation-2026, jeon-isd-agent-bench-2026, ai-web-agents-lesson-design-2025, airis-cognitively-activated-ai-physics-2026, wang-multi-agent-systems-learning-designers-2025, ai-tpack-teacher-multi-agent-workflow, halani-designing-for-reach-2026, fowlin-operationalizing-learning-principles-ai, ai-video-dual-gatekeeping-2026, rhaimi-productivemath-2025, kibar-ilgaz-ai-instructional-design-review-2026, graph-its-adaptive-algorithms-2026, making-ai-annoying-constrained-writing-2026, instructional-design-proficiency-masters-math-2026, ai-modeling-problem-generation-platform-2026, wang-teacher-ai-co-design-review-2026, talebzadeh-ai-group-activity-roles-2026, yasar-llms-iterative-pedagogical-design-2026, zeivots-postdigital-co-design-genai-2025, zhang-genai-l2-learning-meta-analysis-2026, williams-coding-curriculum-critique-2026, bubnys-sustainable-ai-reflective-learning-2026, lu-genai-acceptance-disciplinary-contexts-2026, wright-stride-backward-design-engineering-education-2026, meixner-comparison-planned-different-publicly-available-2026, hossain-content-design-enhances-student-engagement-2026]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **學習設計**（又稱*教學設計*）—— 透過分析學習需求，以及設計、開發、實施與評估教學材料與活動，來創造有效學習經驗的系統化過程。AI 正透過自動化內容創作、實現[[adaptive-learning|適性學習]]路徑、支持資料驅動的迭代，以及增進——而非取代——教學設計者的角色，來轉化學習設計。

## 值得思考的問題

- 想想一門你上過或設計過的課程或一堂課。「要教什麼」（課程）在哪裡結束，「如何教」（學習設計）在哪裡開始——而兩者如何互動？
- 一個常見的假設是，更好的 AI 流暢度會自動產生更好的教育內容。反證是：決定學習成效的是明確的教學結構，而不只是 AI 流暢度。你在哪裡看過令人印象深刻、卻沒能教會人的產出？
- 如果一項 AI 工具能從一句提示生成一整門課，哪些人的決定會變得更重要而不是更不重要？AI 增進而非取代教學設計者的角色。那個被增進的角色會是什麼樣子？
- 有些教學設計模型如 ADDIE 被當成僵固的線性步驟使用。但它們最適合作為迭代、有彈性的規劃啟發法。什麼時候過度字面地遵循流程，反而會削弱好的設計？
- 有教學法根據的提示，例如以學習理論為基礎的五步框架，顯著改善了高階成果。如果你要打造一個 AI 家教，你會在明確的設計層中寫入什麼，讓它的教學策略保持可追溯與可複現？

## 引言

學習設計銜接 AI 能力與有效的教學法。[[curriculum-design|課程設計]]處理學程層次上*要教什麼*，學習設計則處理課程與課堂層次上*如何教*。研究同時探討 AI 作為學習設計者的工具，以及用學習設計原則來建構有效的[[intelligent-tutoring|AI 家教]]系統。

這樣一來，設計工作在實務中涉及什麼，本身就是一個實證問題。[[tang-chatbots-learning-design-2026|Tang 等人（2026）]]編碼了五位新手學習設計者與嵌入設計工具中的聊天機器人之間的 1,378 個設計者—聊天機器人輪次，發現對話集中在預期學習成果與教學取徑上，而非內容生成。設計者在把課程組成轉化為具體任務的過程中，反覆回到成果作為對齊檢查，而助理的角色在各階段之間移動，從釐清詞語，到支持任務設計，再到截止期限前執行一次驗證。就這份證據而言，設計支持與其說在於產出材料，不如說在於讓設計意圖保持一致。

[[learning-analytics|學習分析]]與生成式 AI 支持設計的不同部分：在一所澳洲[[higher-ed|大學]]的 11 場焦點團體中，分析論述最常與情境及課程層次的[[problem-solving|問題解決]]共現（0.32），而生成式 AI 論述則集中在[[assessment|評量設計]]（0.26）與為學生自我決定而設計（0.15）（[[claassen-learning-analytics-genai-learning-design-2026|Claassen 等人（2026）]]）。

## 主要研究主題

**AI 輔助的內容創作**是最直接具轉化性的應用。**[[curriculum-as-code-instructional-design-2026|Curriculum as Code]]** 提出一套六階段架構，整合生成式 AI 與 LaTeX、Python 來自動化[[stem-education|STEM]]教材的製作，並在 8 個模組與 28 個專案情境中驗證，學生品質評分為 8.5–9.9/10。**[[instructional-agents-multi-agent-course-gen|Instructional Agents]]** 使用一套圍繞 ADDIE 模型結構化的多代理框架，由角色分工的代理（教學教師、教學設計者、課程協調者）協作生成完整的課程材料。**[[courseblueprint-adaptive-video-generation|CourseBlueprint]]** 提供一條以課程語料庫為根據、用於適性[[pedagogy|教學]][[video-education|影片生成]]的結構化流程，顯示明確的教學結構——而不只是 AI 流暢度——對教育內容生成至關重要。[[generative-ai|生成式 AI]]平台也能在所產出的內容中體現學習設計原則：[[ai-modeling-problem-generation-platform-2026|一個用來生成數學建模問題的 AI 平台]]把既有的設計原則與[[rag|檢索增強生成]]結合，透過 ADDIE 取徑開發，產出傳統內容生成器所缺乏、有教學根據的任務與建議。然而，這類 AI 輔助內容與課程生成的回報，會受到教師自身專業知識的中介：[[choi-teacher-ai-interaction-lesson-design-2026|Choi 等人（2026）]]發現，有經驗的教師會批判性地把 AI 生成的課程構想改編給學生與情境（重新提示並擴充產出），新手則傾向於直接接受 AI 的建議——因此 AI 內容工具的教學價值取決於教師的經驗與 AI 熟練度，而非工具本身。一份對[[wang-teacher-ai-co-design-review-2026|教師與 AI 共創學習任務]]的系統性回顧（Wang、Liu 與 Islam 2026）在 28 項研究（2015–2025）中大規模確認了這個型態。生成式 AI 主要用於課程規劃、提示生成與創意發想，而主導的協作模式是 AI 作為助理／內容生成器，而非更完整的共創者——效率、回應性、[[creativity|創造力]]與[[equity-in-ai-education|公平]]則反覆作為可提供的能力出現。[[talebzadeh-ai-group-activity-roles-2026|Talebzadeh（2026）]]把教師專業知識的發現推進到小組活動設計：有經驗的教師在 AI 設計的合作活動中，無論 AI 熟悉度如何，都能產出比新手更豐富、更協同、更貼近最近發展區的角色架構，並把「教學提示素養」界定為把 AI 產出轉化為有效[[collaborative-learning|差異化小組學習]]的槓桿。

Aila 試驗為那個型態提供了一個備課時間的數字。在其隨機分派的[[primary-education|小學]]中，教師使用該工具每週花 2.51 小時備課，不用則為 3.32 小時，然而中位數教師只從零規劃了 21% 到 40% 的課程，而那正是從零開始的工具所處理的情況（[[roy-aila-lesson-planning-teacher-choices-2026|Roy 等人，2026]]）。

生成教材不足之處在於課程適配：七位數學教師評定 AI 生成的[[productive-failure|有生產力的失敗]]問題在整體品質上接近人類版本（M = 17.19 對 17.43，滿分 25），但在課程對齊上較低（M = 2.57 對 3.29），因此生成的問題仍需就長度、[[reading-education|閱讀程度]]與視覺素材進行編輯（[[rhaimi-productivemath-2025|Rhaimi 等人（2025）]]）。

某個系所對一套教材工作流程的正面評價，是地方性的證據，而非預測。生成式 AI 用於教材設計的接受度因學科而異，預測意圖的前因也隨之改變，因此一項試辦的結果應當作為向其他學科提出的問題來傳遞，而不是作為保證（[[lu-genai-acceptance-disciplinary-contexts-2026|Lu 等人（2026）]]）。

散文品質是另一項不足，而它與閱讀程度不是同一件事。Clark 等人（2026）顯示，相較於保留意義的改寫與人類基準，模型產出過度使用已知會增加理解成本的句式——低頻 n-gram、堆疊名詞、名詞化動詞、長相依結構、縮減的賓語關係子句——因此 AI 撰寫的解釋與讀物需要一道編輯工序，而年級公式抓不到它（[[clark-ai-generated-language-readability-2026|Clark 等人，2026]]）。

**有教學根據的 AI 家教**把教學設計原則應用於 AI 系統設計。**[[didactical-teacher-assistant-dimensional-modeling|Brisson 等人]]**打造了一個教學驅動的 [[llm|LLM]] 教師助理，把家教策略編碼在明確的外部層中——使內容選擇與教學結構化可追溯、可複現，直接回應[[rethinking-scaffolding-llm-tutors|Neagu 等人（2026）]]所提出的不透明疑慮。**[[instructional-guidance-genai-learning|Hou 等人]]**證明一套以生成式[[learning-theories|學習理論]]為基礎的五步[[prompt-engineering|提示]]框架顯著改善了高階認知成果，顯示決定學習成效的是教學指引——而不只是 AI 近用。兩者都連結到[[scaffolding|鷹架]]與[[intelligent-tutoring|智慧家教]]。

**框架與評估**提供結構化的取徑。**[[bridging-instructional-design-framework-math|Castillo Ventura 等人（2026）]]**與**[[cotal-formative-assessment-scoring-2026|CoTAL]]**展示了[[human-in-the-loop-ai|人在迴路中]]的設計原則。**[[genai-mindtool-generative-learning|Dabbagh 等人（2026）]]**把 AI 定位為「心智工具」——一個延伸而非取代學習者思考的認知夥伴——直接把教學設計理論應用於 AI 整合。**[[ludia-udl-ai-thought-partner-2026|LUDIA]]**套用通用學習設計原則，為教育者創造一個可近用的 AI 思考夥伴，把教學設計連結到[[inclusive-learning|融合學習]]。**[[airis-cognitively-activated-ai-physics-2026|AIRIS]]**（Activate–Inquire–Reflect）是一套用於認知激活式 AI 使用的任務結構化框架，它為 AI 的貢獻設下界線，使預測、詮釋與評價仍屬於學習者——這是探究循環針對 AI 的改編，根據[[self-regulated-learning|自我調節學習]]、[[cognitive-load-theory|認知負荷理論]]與[[human-ai-collaboration|人機協作]]。與這些設計框架互補的是，[[dohn-boundary-object-classifying-genai-learning-activities-2026|Dohn 等人（2026）的分類法]]提供的是一套*分類*而非設計方法。六個類別（學習目標、內容、表徵形式、知識論[[student-engagement|投入]]、社會設計、成品），讓設計者與[[research-methods-aied|研究者]]能透過明示[[learners|學習者]]為何、以什麼、如何、與誰一起投入生成式 AI，來描述、比較與想像生成式 AI 學習活動——這套分類是透過後數位對話建構的邊界物件。智慧教室框架把這延伸到[[teacher-education|教師教育]]：[[instructional-design-proficiency-masters-math-2026|Zhu、Liang、Mao 與 Wang（2026）]]提出一個智慧教育的三維框架——學習成效、資訊與通訊科技（ICT）與教室組織——並把它落實在一門[[math-education|數學]]教育碩士課程中，該課程在課前、課中與課後階段整合[[automated-assessment|自動化評分]]、個人化建議與多重[[ai-feedback-quality|AI 回饋]]。一項準實驗顯示，學生擬定精確、有事業根據之教學目標的能力顯著提升，並產出可遷移的 **D-T-E 模型**（學科需求—科技賦能—評估迴路）——為把智慧教育概念帶進實際教學設計實務的[[educational-development|教師教育者]]提供[[discipline-specific-aied|學科特定]]的指引。

**為觸及而設計。** Halani 的七槓桿框架對每一種課程情境提問：當學生獨自與 AI 相處時，還有哪些槓桿仍在運作；改變成績所認證的內容這類結構性動作，或那些不思考就無法完成的任務，比告訴學生過程很重要更能觸及遠處（[[halani-designing-for-reach-2026|Halani，2026]]）。

**約束工具以保護思考。** 一項為期九週的[[writing-education|論證寫作]]設計，安排由教師界定範圍的[[conversational-ai|聊天機器人]]提問並拒絕生成學生散文，四名高中生從被動的 AI 消費者轉為會反推產出的評價者——追蹤到增益的是策略性的約束，而不是不受限的生成力（[[making-ai-annoying-constrained-writing-2026|Konradt、Boote 與 Taub（2026）]]）。

**以評分規準引導提示，作為一種設計槓桿。** [[yasar-llms-iterative-pedagogical-design-2026|Yaşar 等人（2026）]]證明[[rubrics|評分規準]]作為人類教學意圖與機器推論之間的中介介面：把評量標準當作可修訂的設計成品——而非固定工具——並與 LLM 反覆共同精煉，使 LLM 與人類對學生設計作品的評分一致率由 54.75% 提升到 81.25%。為 LLM 設計的評分規準必須在精確與彈性之間取得平衡——過於模糊會招來自由詮釋，過於僵固則把模型降為樣式比對——而角色感知的提示（講師、同儕審查者、補助審查者）產生不同的評價性[[feedback|回饋]]。這把評分規準工程定位為一種塑造 AI 評價行為的具體學習設計實務，而人在迴路中的監督仍然不可或缺。

**用於教學設計的 AI 代理**把這個領域延伸到[[agentic-ai|代理式 AI]]。**[[jeon-isd-agent-bench-2026|ISD-Agent-Bench]]** 是第一個標準化、有理論根據、用來評估 LLM 教學設計代理的基準。其 25,795 個情境的脈絡矩陣（51 個情境變項 × 來自 ADDIE 的 33 個 ISD 子步驟）顯示，以古典 ISD 框架（ADDIE、Dick & Carey、快速原型 ISD）為根據的代理勝過無理論根據的代理，實證上驗證了教學設計是一門結構化的學科，而非通用的提示任務。代理不只是設計的*建造者*，也是設計的*批評者*：[[ai-web-agents-lesson-design-2025|Wang、Mitchell 與 Piech（2025）]]使用單一自主網路代理，像學生一樣走完一堂多步驟的線上課程，在真實學習者投入*之前*評估一項學習設計。它對[[student-experience|學生經驗]]的描述能預測新手會在哪裡退出，並浮現可行的設計回饋，勝過每一個基準，甚至勝過一個全球 CS1 課程的模擬學生群體。這把上線前的代理式評估定位為人類設計迭代的低成本補充。**[[wang-multi-agent-systems-learning-designers-2025|Wang 等人（2025）]]**與**[[instructional-agents-multi-agent-course-gen|Instructional Agents]]**探討圍繞教學設計模型編排角色代理的多代理框架，而**[[ai-tpack-teacher-multi-agent-workflow|AI-TPACK]]**檢視教師與代理如何共同應用科技教學內容知識。這項工作把教學設計連結到[[benchmark|基準化]]、[[ai-ed-evaluation|AI 教育評估]]，以及大規模的[[curriculum-design|課程]]設計。

**改編內容的代價是時間，不是工具技能。** 教育專業人員把時間、教材與相互競爭的職責列為產出差異化材料的障礙，只有 12% 稱科技是主要障礙（[[hilali-adaptive-learning-challenges-2026|Hilali 與 Chergui（2026）]]）。

## 與相關概念的連結

學習設計是[[ai-education|教育中的 AI]]的橋接學科——它把[[curriculum-design|課程設計]]（要教什麼）與[[scaffolding|鷹架]]（如何支持學習者）、[[educational-development|教育發展]]（如何培育教育者）與[[generative-ai|生成式 AI]]（工具本身）連結起來。它與[[teacher-role|教師角色]]緊密耦合，因為 AI 工具重塑了學習設計者與教師所做之事；也與[[ai-literacy|AI 素養]]緊密耦合，因為有效的 AI 整合要求教育者理解 AI 的能力與限制。設計工作最終凝結為一種*活動順序*：[[pedagogical-patterns|教學模式]]編目了經過檢驗的動作順序，使設計者能決定 AI 在一堂課中屬於哪個位置，而不只是要包含什麼。[[learning-sciences|學習科學]]是這些原則背後的研究領域：學習設計涵蓋創造學習經驗的專業實務，學習科學則以實證方式研究那項實務及其設計，並產生學習設計隨後付諸實施的認知、[[motivation|動機]]與社會原則。

## 共創，以及什麼必須留給人

共創是設計實務中關係性工作最不可替代的部分。[[zeivots-postdigital-co-design-genai-2025|Zeivots 等人（2025）]]把[[generative-ai|生成式 AI]]當作不可靠的協作者，而非起草工具，並圍繞那份不可靠性建構一個三階段序列：模型挑動、複數化並促進，而團體詰問它的框架、生成反向敘事，並主持審議本身。留給人的是協商——哪些聲音缺席、團體採用哪個框架，以及共同的理解會是什麼。這篇文章是十九位作者的集體論壇，沒有實驗，因此這個序列是關於實務的提案，而非經過檢驗的方法。

一個三門課的 MOOC 系列把設計者自己的工作流程當作教學對象，把工具特定的示範與長青的設計原則分開，使教材能在模型改版後存活（[[quintana-generative-ai-learning-design-partner-2025|Quintana 等人（2025）]]）。

**關懷與正義是設計階段的承諾，而不是收尾的模組。** 三位在埃及與南非工作的教育發展人員描述一個以參與、正義、關懷與實踐為基礎的關懷式學習設計模型，並據此主張 AI 素養課程應在引入工具之前先建立批判意識（[[bali-compassionate-learning-design-critical-ai-literacies-2026|Bali、Pallitt 與 Gachago，2026]]）。在他們的論述中，課程末尾的一週倫理課來得太晚——學生早已與工具形成了習慣。設計上的後果是：誰能發聲、誰的知識被再現、誰承擔成本，都必須在選擇活動時就底定，而不是在審查課程大綱時才處理。

## 學習設計如何決定學習增益

學習設計是決定 AI 帶來[[learning-gains|學習增益]]、還是僅帶來被 AI 膨脹的表現的那根槓桿。證據在這一點上一致：**同一個 AI 工具會因為學習經驗如何圍繞它設計，而產生大幅增益或淨傷害。** [[instructional-guidance-genai-learning|Hou 等人]]顯示，以學習理論為基礎的五步提示框架顯著改善了高階認知成果，而單獨的近用並沒有；[[genai-mindtool-generative-learning|心智工具]]與[[airis-cognitively-activated-ai-physics-2026|AIRIS]]框架保留了學習者的認知工作，因此產生的是持久的增益（而非任務效率）。保護[[learning-gains|學習增益]]的設計選擇——要求學生先嘗試的鷹架、以無協助成果測量為準的[[formative-assessment|形成性評量]]，以及讓學習者仍是行動者的教學結構——呼應了這個領域的發現（見[[learning-gains|學習增益]]）：AI 在教練時是強勁的增益，在直接給答案時則是一種傷害。反之，設計不良的 AI 整合課程會落入[[cognitive-offloading|表現—學習落差]]，其中看似成功的外表遮蔽了沒有學習。

一個範例相對於學生嘗試的位置，就是那些選擇之一：放在嘗試之前的[[worked-examples|範例解題]]提供結構，而同樣的範例若當作隨時可查的答案，則移除了它們原本要準備的練習。

設計槓桿實際被使用的頻率是可測量的：一份涵蓋 2019 至 2023 年 71 項教育聊天機器人實證研究的系統性回顧發現，82% 在部署時並未把設計錨定於正式的教育或學習理論。這使無根據的設計成為已部署領域的屬性，而非個別產品的屬性；也構成了把教學法寫進工作流程、而不是留給模型自行裁量的理由（[[tan-learning-companion-critical-reasoning-2026|Tan，2026]]）。

## 對實務的意涵

對教學設計者、課程開發者與打造 AI 輔助學習經驗的工程師而言，這些發現可轉化為可行的實務。在實務本身之前，有一條界線值得標明：學習設計意指為一個已知的班級設計一門課。同樣的原則若烘焙進一個供許多課程使用、由設計者永遠不會遇見的人來教的產品，那就是[[educational-technology-developers|教育科技開發者]]的工作，其中預設值、可配置性與文件承載著教學重量：

**把 AI 生成錨定在結構化的教學模型上。** AI 內容的好壞只取決於其背後的教學結構——決定品質的是明確的結構，而非 AI 流暢度。圍繞一個公認的模型（ADDIE、Dick & Carey、快速原型）來設計，並明確寫入教學決定，而不是依賴模型去推斷它們。([[courseblueprint-adaptive-video-generation|Zabirul 等人，2026]])([[jeon-isd-agent-bench-2026|Jeon 等人，2026]])([[didactical-teacher-assistant-dimensional-modeling|Brisson 等人，2026]])

這個模型也是一份它遺漏了什麼的清單。檢視 ADDIE 的五個階段，Williams 與 Prishtina（2026）發現每一個都省略了一項使用條件：分析階段的工具近用、設計階段的教育者訓練、開發階段的課程適配、實施階段的連線與軟體相容性，以及評估階段的創造力（[[williams-coding-curriculum-critique-2026|Williams 與 Prishtina，2026]]）。角色轉變與此並行：在 Ch'ng（2023）的敘述中，學科專家不再起草內容，而成為驗證模型產出之內容的近用者，這使審查量能成為瓶頸。

**採用原則層次的框架，以及教學模型。** 課程層次的模型結構一項設計；已發表的框架則設定許多設計都應滿足的標準。值得完整閱讀的一個例子是 Digital Promise 的 *Powerful Learning with Emerging Technology*，它把指引組織在三個原則之下——實證本位、學習者中心、技能建構——每個原則再展開為實務與策略，並把[[privacy|隱私]]、[[explainable-ai|可解釋性]]與公平附掛在特定實務上，作為安全義務而非可有可無的選項。([[powerful-learning-with-emerging-technology-2025|Mills 等人，2025]])
**讓 AI 組態配合任務，而不是配合精巧程度。** [[pchl-he-framework-genai-content-creation-2026|Nalyvaiko（2026）]]區分四個層次——提示、脈絡、工具骨架與驗證迴路——並套用「最低充分層次」原則：使用能產生可驗證結果的最不複雜組態，因為額外的編排會帶來協調、驗證、隱私與理解成本。

**位置是第二個決定：模型被放進哪個環境。** 一個三年級的運算藝術模組，在 TouchDesigner——學生已經用來建構作品的節點式視覺程式環境——之中運行一個預先建好的 [[generative-ai|Stable Diffusion]] 元件，因此本地嵌入與文字、視覺資料的混合都在學生接觸模型之前處理完畢。他們的力氣花在模型對其素材做了什麼，而不是組裝推論堆疊；13% 非常同意、45% 同意嵌入版比他們已知的生成系統更直覺，38% 持中立（[[leng-digital-art-education-computational-art-module-2026|Leng，2026]]）。

**使用角色分工的多代理工作流程來生產內容。** 與其用一句通用提示，不如編排彼此不同的代理／角色（教學教師、教學設計者、課程協調者），讓它們透過界定的流程協作——這反映真實課程團隊的運作方式，並產生比單一提示更完整的材料。([[instructional-agents-multi-agent-course-gen|Yao 等人，2026]])([[wang-multi-agent-systems-learning-designers-2025|Wang 等人（2025）]])

**提供教學指引，而不只是 AI 近用。** 無論學習者是直接與 AI 互動，還是與 AI 生成的教材互動，建立在學習理論上的指引（例如以生成式學習原則為基礎的逐步提示[[scaffolding|鷹架]]）都會推動高階成果；單純的近用則不會。圍繞心智如何學習來設計學習活動，並把 AI 當作延伸思考、而非取代思考的認知「心智工具」。([[instructional-guidance-genai-learning|Hou 等人，2026]])([[genai-mindtool-generative-learning|Dabbagh 等人（2026）]])

**為遺忘建模，並把複習排在遺忘最嚴重之處。** G4L 以艾賓豪斯遺忘曲線表徵知識衰減，由經過時間與重複次數驅動，並優先處理最易衰減的單元，而不是重新派送最近才被評分的內容（[[graph-its-adaptive-algorithms-2026|Csépányi-Fürjes 與 Kovács，2026]]）。

Fowlin 等人（2026）為「AI 從哪裡進入」的決定補上一個操作動作：把一項活動拆解為最適合獨立完成的部分與最適合與 AI 耦合的部分，並讓教育者的判斷居中主持這個切分（[[fowlin-operationalizing-learning-principles-ai|Fowlin 等人（2026）]]）。

**讓內容可追溯、可審查。** 讓人在 AI 產出到達學習者之前審查並修正它，並把 AI 生成結構化，使教學理據（為何是這些內容、為何是這個順序）可被檢視——這同時處理品質，以及削弱[[trust|信任]]的那種不透明疑慮。([[bridging-instructional-design-framework-math|Castillo Ventura 等人（2026）]])([[cotal-formative-assessment-scoring-2026|Cohn 等人，2026]])
- **在腳本階段審查 AI 生成的媒體，而不是在合成之後。** PedaCo 把教育者審查放在腳本上——教學錯誤在此修正便宜——在任何東西被渲染之前；評定的教學效度由 3.07 升至 3.86，而自動化的合成後層只改善了五個面向中的兩個（[[ai-video-dual-gatekeeping-2026|Kim、Baek 與 Kwak（2026）]]）。

**從一開始就為[[accessibility|無障礙]]而設計。** 在建構 AI 工具與 AI 生成教材時套用[[universal-design-for-learning|UDL]]原則，使它們服務多樣的學習者，而不是事後才補上無障礙。([[ludia-udl-ai-thought-partner-2026|Stark 等人，2026]])

**為傳遞媒介做規劃。** 為[[online-teaching-and-learning|線上教學與學習]]所做的教學設計，並不是實體設計的中性翻譯——媒介會改變哪些鷹架、評量與互動可行，而 AI 同時放大了機會（可規模化的[[personalized-learning|個人化]]、全天候支持）與設計者必須預先規劃的風險（[[academic-integrity|誠信]]、[[cognitive-offloading|認知卸載]]）。在線上情境中，要像在面對面情境中一樣刻意設計 AI 的教學包裝。

**用基準評估，而不是憑感覺。** 如果你正在打造一個教學設計代理，請用標準化、有理論根據的基準（例如 [[jeon-isd-agent-bench-2026|ISD-Agent-Bench]]）來評估它，這樣你才能衡量以真實 ISD 框架為根據，是否真的比通用 LLM 改善產出。([[jeon-isd-agent-bench-2026|Jeon 等人，2026]])

- **AI 正在重塑教學設計實務。** [[kibar-ilgaz-ai-instructional-design-review-2026|Kibar 與 Ilgaz（2026）]][[meta-analysis-systematic-review|系統性回顧]]28 項研究（2020–2025），發現 AI 以內容生成、範本與個人化協助設計者，且被概念化為同事／協作者／夥伴，而不只是工具——儘管教學對齊與實務者準備度仍是挑戰。

- **被記錄下來的活動集中在循環的某一個階段。** 在一份涵蓋 78 項 AI 支持教學設計研究的回顧中，設計階段的活動出現在**78 項研究中的 74 項（95%）**，開發階段 44 項（56%），而分析階段僅 11 項（14%）、評估 10 項（13%）、實施 7 項（9%）——且**沒有任何研究檢視 AI 在完整 ADDIE 循環中的支持**。這個循環是一個證據基礎尚未涵蓋的願景，這對任何被推銷「AI 驅動的課程開發」為端到端能力的人來說都很重要（[[spyropoulou-genai-instructional-design-systematic-review-2026|Spyropoulou 與 Kameas，2026]]）。
- **三種 AI 角色，呈階層式分布。** *生成式*使用——AI 在教育者指示下產出設計內容——在**96% 的研究**中佔主導；*鷹架*式使用，即 AI 結構設計者自己的推理，出現在 35%；*評價*式使用，即 AI 評定成品品質，出現在 21%。這個領域絕大多數是用 AI 來製造東西，而不是用來詰問自己的設計決定，這正好與該回顧特別指出具教育前景的「批判性朋友」組態相反。
- **設計者要的是可駕馭性，而非自主性。** 八位教學設計者試用一個題目生成平台（[[wei-perspicacious-instructional-design-2026|Wei 等人，2026]]），想要對難度、格式與來源有控制權，在 SUS 上給了 78.8 分，並把信任列為採用的條件。

在 Zhang 與同事們的綜合分析中，設計對效果的調節大於技術：同樣的生成式 AI 能力，在學習者主導時產生 g = 0.92，在自主運行時為 g = 0.34。因此互動模式是一項設計決定，而不是工具的屬性（[[zhang-genai-l2-learning-meta-analysis-2026|Zhang 等人，2026]]）。

**反思式學習的設計與稽核迴路。** [[bubnys-sustainable-ai-reflective-learning-2026|Bubnys 等人（2026）]]提出 SAREL：指明反思能力與一個非 AI 的對照組，分配[[agency|學習者控制權]]與一條等效的可近用路徑，要求[[reflection|反思]]與驗證，把學習與公平、工作量及資源使用一併評估，並把證據循環回重新設計。這使 AI 支持的反思保持為一個比較性的設計問題，而不是採用的假定效益。這五個階段是一項未經驗證的作者提案，用意在於框定正確的問題，而不是作為經過檢驗的方法。

**為課程之上與之下的層級而設計。** 一門課是更大系統中的一個層級：其中的學習者帶著[[prior-knowledge|先備知識]]與課外義務進來，而環繞它的機構設定了工作量、採購與評量規則。[[learning-environments-as-systems|把學習環境視為系統]]命名的正是那種把這些層級視為相互作用的立場，使在課程層級選定的工具會對照機構的限制與學習者的實際處境來檢查，而不是把課程當作封閉系統來評估。

## 常見誤解

- **「AI 課程規劃把時間還給教師。」** 備課時間確實下降了，從每週 3.32 小時降到使用工具的 2.51 小時，但**中位數教師只從零規劃了 21% 到 40% 的課程**。時間被省下了，而規劃並沒有實質變得更周延——節省下來的時間被留下，而沒有被重新投入。
- **「與 AI 共創已有充分證據。」** 一份對[[wang-teacher-ai-co-design-review-2026|教師與 AI 共創學習任務]]的系統性回顧**在 28 項研究中大規模確認了這個型態**，而那描述的是某種一致的實務，而不是證明更優越的成果。
- **「評分規準是固定的輸入。」** 評分規準的功能是**人類教學意圖與機器推論之間的中介介面**：把評量標準當作**可修訂的**，才讓這項工具能承載教育者的意圖。固定的評分規準則把機器的預設框架移轉進評量之中。
