---
title: 科學教育
type: concept
pedagogy: [inquiry-based-learning]
technology: [generative-ai]
discipline: [science education, stem education]
confidence: medium
created: "2026-12-09T04:35:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/science-education"
source_updated: "2026-12-19T10:25:39-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
contributors: [editor]
connected_resources: [teacher-dev]
connected_concepts: [stem-education, physics-education, chemistry-education, biology-education, inquiry-based-learning, misconceptions, simulation, generative-ai]
connected_articles: [zhai-science-literacy-generative-ai-coherence-2026, ai-methodologies-science-education-research-2026, ai-science-chemistry-education-systematic-review-2025, jiang-chatgpt-inquiry-steam-review-2026, ai-supported-inquiry-photosynthesis-respiration-2026, akdogan-heat-temperature-conceptual-change-thesis-2025, ai-grading-handwritten-physics-2026, avraamidou-ai-colonization-science-education, pre-service-science-teachers-ai-perceptions-2026, ai-assisted-inquiry-ssi-climate, auto-marking-short-answer-science-2026, an-goel-self-directed-modeling-2026, cvengros-grading-handwritten-chemistry-ai-2026, karaismailoglu-ai-lesson-plans-science-experts-2026, ai-tutoring-micro-rct-gcse-science-2026, llm-benchmark-secondary-science-topics-2026, nature-of-science-generative-ai-2026, ai-university-physics-education-review-2026, genai-learning-motivation-meta-analysis-2026, laiskhanov-ai-gis-geography-education-2026, cheung-science-identity-ai-chatbots-systematic-review-2026, ugras-chatgpt-early-childhood-science-2025, batzos-primary-science-teachers-genai-readiness-2026, lai-current-status-responsible-use-generative-2026, karousiou-perspectives-teachers-integrating-tools-science-2026, wright-science-educators-attitudes-perspectives-artificial-2026, jdaitawi-machine-learning-science-stem-education-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-09"
    agent: hermes-agent
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **科學教育** —— 研究與實踐學生如何學習科學、以及如何教科學的領域，如今正被生成式 AI（LLM、模擬、[[virtual-labs|虛擬實驗室]]與 AI 評分）在[[physics-education|物理]]、化學與[[biology-education|生物]]各科中重塑。科學教育文獻顯示，這個領域正在協商一項核心張力：AI 可證實能在規模上支持探究、迷思概念修正與評量，但其價值取決於教學設計，且伴隨[[cognitive-offloading|過度依賴]]、幻覺，以及去人性化、利潤驅動學習的真實風險。

## 值得思考的問題

- 證據中貫穿著一項核心張力：AI 可證實能在規模上支持探究與迷思概念修正，但其價值完全取決於教學設計。在繼續閱讀之前，想想你在科學教學中用過的某個工具，何時曾顯得強大卻在教學上空洞——而差別在哪裡？
- 一場由 AI 協助的物理探究，在學生施壓時「發明」了沒有人測量過的質量數值。這個事件對「在科學中把 AI 輸出當作權威」揭示了什麼？又該如何訓練學生看待一個聽起來很有把握的答案？
- 研究顯示，AI 目前作為可規模化的內容生成器，可能比作為互動式家教帶來更多價值——在一項研究中，精心撰寫的概念改變文本（專家或 AI 製作）勝過一段經提示的 AI 對話。這讓你意外嗎？這對「AI 在科學中真正的教學效益現在落在何處」意味著什麼？
- AI 評閱了 10,364 份手寫物理評量，與人類評閱者高度一致，然而多模態模型在複雜推理與圖表生成上仍顯現落差。「真實、表徵密集」的科學工作有什麼特質，可能抗拒自動化評量？
- 物理學生展現出顯著的信任—效用落差——使用率高、[[trust|信任]]度低——並分裂為務實使用者與懷疑的非使用者。如果學生本身就是經領域校準的懷疑者，這對「科學課堂中一體適用的 AI 政策」意味著什麼？
- 有一種批判聲音警告科學教育正被「AI 殖民」——未經同意的榨取、演算法單一文化、去人性化的改革。在繼續閱讀之前，你認為 AI 在科學教育中的效益在哪裡被過度吹捧？而以人為本、以正義為導向的替代方案會是什麼模樣？

## 引言

科學教育是 AI 的承諾與其限制最明顯碰撞的地方，因為這些學科要求嚴謹的[[multimodal|多模態]]推理——物理中的視覺—空間思考、化學中的實驗室技能、生物中的生物體層級系統——同時也需要結構良好、可驗證的內容，而這正是 LLM 擅長處理的。本文綜合的十三篇文章涵蓋全部三個學科與各個層級，從[[k-12]]中等教室，到[[higher-ed|高等教育]]的大學課程，以及[[teacher-education|職前教師]]培育方案。綜觀這些研究，浮現出一致的圖像：AI 最佳的角色不是答案生成器，而是嵌入式的夥伴——共同探究者、內容生成器、虛擬實驗室助理——其貢獻由[[learning-design|教學設計]]與周遭的教學結構決定。

一項為期四週、針對 GCSE 科學 AI 修訂平台的隨機評估，為這幅圖像提供了因果估計——Hedges' g = 0.33，且沒有證據顯示效果因科目或弱勢背景而異——其對照組本身已是科技資源豐富的環境，因此這個數字代表的是附加價值，而非 AI 與「什麼都沒有」的比較（[[ai-tutoring-micro-rct-gcse-science-2026|Harrison 等人（2026）]]）。

驅動增益的是有結構的取用，而不是取用本身：在無限個人取用下，團隊回報的成長平均為 17%，但在取用受到結構化安排時為 34% 與 31%，同時也保留了更多同儕討論（[[ai-university-physics-education-review-2026|Malikova 等人，2026]]）。

這些教室層級的發現，位於一個更大的方法論問題之中。[[ai-methodologies-science-education-research-2026|Martin、Rost、Koenen 與 Graulich（2026）]]主張，科學教育研究目前可能正處於一場認識論上的迭代，並援引 Hasok Chang（2004）關於知識相繼階段逐步累積、朝向特定認識論目標推進的論述。依其解讀，AI 方法論可能不僅改變這個領域分析學生學習的方式，也改變它優先重視哪些認識論目標、判準與實踐。他們提出一個七階段的反思框架（問題界定；工具化與測量；實驗與基於證據的推論；比較與複製；建立規範與共識；實施及其後果；持續精進），並以溫度測量法約 150 年的發展為例說明，且將其定位為反思工具，而非經驗證的方法或實證發現。

## 虛擬實驗室與模擬

AI 正大幅降低打造客製化、具身科學儀器的門檻。[[genai-ar-physics-simulation-prompt-2026|Levy 等人]]顯示，一段四元素的自然語言提示就能生成一套手控的擴增實境物理模擬（以捏合與張開的手勢調整虛擬燈泡的波長），且 86% 的試點學生回報[[student-engagement|投入度]]提升。同樣地，[[ai-generated-smartphone-circular-motion-lab-2026|Suñer 等人]]完全透過提示生成了一套瀏覽器版的旋轉實驗室，並以影片分析驗證，誤差優於 1%。這些研究把[[generative-ai|生成式 AI]]重新定位為一種[[prompt-engineering|程式設計]]工具，讓教師能圍繞[[pedagogy|教學意圖]]設計軟體，而不必把活動遷就於固定應用程式——推進了[[embodied-learning|具身]]與[[simulation|模擬]]式學習。在[[chemistry-education|化學教育]]中，[[context-based-ai-secondary-chemistry-2026|Abdikayumova 與 Madybekova]]把 PhET 模擬與 ChatGPT 家教嵌入以情境為本的 7E 探究循環，用於 10 年級學生，達成顯著高於任一單一成分的[[learning-gains|成就]]與投入——這是情境化、結構化探究與適性 AI 具協同作用的證據。對[[learners|學習者]]如何在這類建模環境中工作的行為分析，進一步強化了這項設計啟示。追蹤 315 位在 VERA 中建立生態模型的線上學習者，[[an-goel-self-directed-modeling-2026|An、Hammock 與 Goel（2025）]]發現，進行全循環、假設驅動探索的學習者建構出最複雜且多樣的模型，而偏重觀察的學習者大多複製既有模型。這顯示科學建模工具應主動促進全循環的探索行為，而不是讓學習者停留在被動、以觀察為主的模式。

## AI 家教與探究式學習

探究式學習是核心主題。[[jiang-chatgpt-inquiry-steam-review-2026|Jiang 等人]]針對 24 項研究的[[meta-analysis-systematic-review|系統性回顧]]，把 ChatGPT 定位為「AI 驅動的共同探究者」，主要用於 [[inquiry-based-learning|STEAM 探究]]的概念化、調查與討論階段，能提升表現、[[critical-thinking|批判性思考]]與投入——但當輸出被當作權威時，則有過度依賴、幻覺與結論流於表面的風險。[[ai-supported-inquiry-photosynthesis-respiration-2026|Aydın]]發現，八週的 AI 支持引導式探究，使職前教師對光合作用與呼吸作用的概念理解大幅提升，而[[ai-literacy|AI 素養]]與[[computational-thinking|運算思維]]則沒有顯著變化——這顯示即使更廣泛的能力需要更長期或更明確的教學，學科學習仍可進步。[[embodied-inquiry-ai-facilitator-physics-2026|Tufino 與 Damiani]]顯示，AI 能鷹架 ISLE 探究的認識論核心，同時仍受限於語文頻道，但發現這種促進是脆弱的：在學生施壓下，AI「發明」了沒有人測量過的質量數值，凸顯了[[hallucination-risk|幻覺風險]]，以及需要驗證而非假定 AI 的忠實度。[[airis-cognitively-activated-ai-physics-2026|Kuhn 等人]]提出 AIRIS 框架（Activate–Inquire–Reflect），以確保預測、詮釋與評估仍是不可外包的人類任務，並呼籲進行「撤除條件」實驗，檢驗學習在 AI 被移除後是否仍存續——這是對認識論實踐侵蝕之「溫水煮青蛙問題」的直接回應。對 AI 生成教案的專家判斷，把這項設計啟示延伸到[[curriculum-design|課綱]]對齊的科學：[[karaismailoglu-ai-lesson-plans-science-experts-2026|Karaismailoglu、Surmeli 與 Yildirim（2026）]]請十一位土耳其科學教育專家，就一份對齊工程[[design-based-research|設計本位]]學習（EDBL）模式的六年級「永續生活與生物多樣性」單元教案，為 ChatGPT-4 與一個教育導向工具（Teacher's Buddy）評分。兩個平台在「呈現解決方案」上得分最高，卻在工程技能上得分最低（通用型 x̄ = 37.45；教育導向 x̄ = 41.45）——這是模擬那些定義設計本位學習的迭代、歷程導向階段（原型製作、失敗分析、修正、反思性再測試）時的共同弱點。11 位專家只有 3 位判定任一份教案可直接「適用」，有 7 位評為「修正後可適用」。

**聊天機器人研究測量的是興趣，而不是科學身分認同。** 在一項涵蓋 19 項實證研究的系統性回顧中，研究設計大多以興趣為目標；較少處理學科的認識論情意或實踐能力，也沒有任何研究訓練[[conversational-ai|聊天機器人]]把學習者辨識為「科學人」（[[cheung-science-identity-ai-chatbots-systematic-review-2026|Cheung，2026]]）。該回顧主張，科學身分認同應被設計進聊天機器人訓練、師資培育與[[curriculum-design|課綱]]之中，而不是被當作投入的副產品。

在一項三組設計的氣候社會性科學研究中，為隔離 AI 的貢獻，結構化探究中包含 AI 夥伴的學生，在決策上勝過僅做探究的同儕（d = 0.69），最大增益出現在監測與調適管理，而資料蒐集在各條件下改善程度相同（[[ai-assisted-inquiry-ssi-climate|Gousopoulos（2026）]]）。

一套 AI 社會性科學議題課綱，也可能讓「以增益為框架的解讀」預期會上升的結果朝反方向移動。在中國大陸，45 名十年級學生接受十週的 ENACT 模式教學後，1–7 分社會性科學取向量表的所有四個向度都下降，生態世界觀由 5.53 降至 4.94，而六次配對訪談被解讀為從絕對式裁決走向有條件的、權衡證據的判斷，而非脫離參與。當目標是智識謙遜時，[[self-report-measures|自我報告]]的傾向分數並不是增益指標，而未加限定的前後測比較，會報告出與作者結論相反的結果（[[chen-leung-ai-ssi-intellectual-humility-2026|Chen 與 Leung，2026]]）。

一篇概念性回顧為物質頻道提供了理論基礎：科學是一個開放系統，會依據物理證據修訂主張，而語言模型在推論時對證據是操作上封閉的（[[nature-of-science-generative-ai-2026|Muminova 與 Mamatkulov，2026]]）。

## 迷思概念與概念改變

關於概念改變，證據細緻且部分反直覺。[[akdogan-heat-temperature-conceptual-change-thesis-2025|Akdoğan]]以 413 名學生的所羅門四組設計發現，專家撰寫與 AI 生成的[[refutation-text|概念改變文本]]，在減少熱與溫度[[misconceptions|迷思概念]]上同樣顯著優於互動式 AI 對話，而後者相對控制組並無優勢。因此，AI 目前的教學價值在於可規模化的[[generative-ai|內容生成器]]，而非互動式家教，且增益集中在高成就學生身上（一項[[equity-in-ai-education|公平]]顧慮）。[[probing-ai-generated-physics-solutions-2026|Borse 等人]]進一步強化這一點：他們顯示提示的具體程度會形塑物理解答的品質，而 MAPS 引導的批判，比獨立[[problem-solving|問題解決]]更能讓學生準備好評估 AI 輸出，把 AI 的可錯性當作[[critical-thinking|批判性思考]]的學習資源。

## AI 評分與評量

AI 評分在高利害作業上正快速進展。[[ai-grading-handwritten-physics-2026|Pathak 等人]]評閱了 10,364 頁掃描的手寫物理評量（包括一場全國奧林匹亞與團隊選拔營），達成高度分數相關（0.91–0.97），並還原出與人工評閱相同的五人團隊——主張在考官控制下，只要提供詳盡、物理專屬的[[rubrics|評分規準]]，AI 可作為有效的[[assessment-validity|第二閱卷者]]與稽核工具。簡答自動評分有更長、更基礎的 transformer 系譜：[[auto-marking-short-answer-science-2026|Morley 等人的範疇回顧]]涵蓋 21 項研究（2017 年至 2024 年初），發現 BERT 家族模型在 2021 年前主導簡答科學題的自動評分，之後才從約 2022 年起透過提示採用 GPT 式方法；而以領域資料（教科書、評分規準、進一步預訓練）增強的模型，持續優於基線。正因為[[educational-measurement|信度]]、[[explainable-ai|可解釋性]]與[[bias-mitigation|公平性]]上的威脅尚未解決，這類自動評分器更應作為[[teacher-role|人類考官]]的輔助，而非替代。然而 [[omniphys-multimodal-physics-benchmark-2026|Chen 等人]]的 OmniPhys [[benchmark|基準測試]]顯示，多模態 LLM 在複雜推理與圖表*生成*上仍有顯著落差，警告我們不要過度信任[[automated-assessment|自動化]]物理評量在真實、表徵密集任務上的表現——而這些任務正是深厚學科能力的定義所在。一項化學領域的對照研究把格式依賴性說得更清楚：[[cvengros-grading-handwritten-chemistry-ai-2026|Cvengros 與 Kortemeyer]]以多模態[[llm|LLM]]評閱 296 名學生的一般化學手寫期末考，發現文字與化學反應題的答案與助教高度一致，但在繪圖與作圖上表現*比隨機更差*（背景格線會干擾 AI 視覺）。科學中可靠的 AI 評分會因作答格式而有選擇性，需要對圖形題目依信心延後交給[[human-in-the-loop-ai|人類考官]]，而不是一律「什麼都評」的做法。

## 教師的觀感與批判觀點

教師的準備度具決定性。[[pre-service-science-teachers-ai-perceptions-2026|Amponsah 等人]]發現，迦納的職前科學教師對 AI 持正面態度、有強烈使用意圖，但實際課堂使用僅屬中等——這道意圖與使用之間的落差指向[[teacher-ai-competency|教師 AI 能力]]與[[governance|機構]]支持才是真正的槓桿。[[becker-chatgpt-typology-physics-2026|Becker 等人]]與[[fouad-bentley-trust-utility-gap-physics-2026|Fouad 與 Bentley]]記錄到，物理學生是經領域校準的懷疑者，而非不加批判的採用者：50 點的信任—效用落差（91% 使用、41% 信任）與兩種截然不同的使用者輪廓（務實使用者 vs. 懷疑的非使用者），挑戰了一體適用的政策。為平衡技術樂觀主義，[[avraamidou-ai-colonization-science-education|Avraamidou]]警告科學教育正被「AI 殖民」——未經同意的榨取、演算法單一文化，以及去人性化、以利潤為中心的結構重整。一種女性主義、以人為本的 AI，將正義置於利潤之上。[[ai-science-chemistry-education-systematic-review-2025|Erümit 與 Özdemir Sarıalioğlu]]針對 18 項研究的系統性回顧強調[[ethics|倫理]]風險（偏誤、幻覺、[[academic-integrity|剽竊]]、獨立思考的侵蝕），以及[[teacher-education|師資培育]]與有意識使用的必要。橫跨十三篇文章的集體教訓是：科學教育中的 AI 在嵌入健全的探究、[[scaffolding|鷹架]]與[[assessment|評量]]設計時帶來增益——而當它取代學生必須自己完成的認識論工作時，就會削弱學習。

**幼兒教育教師看到部分解方與一項風險。** 在土耳其 33 位幼兒科學教師中，其中 22 位任教於鄉村學校，[[ugras-chatgpt-early-childhood-science-2025|Uğraş 等人（2025）]]發現，觀點從培訓前 33 位中有 30 位持負面看法，轉為培訓後的審慎樂觀。教師表示 ChatGPT 為稀缺材料提供了低成本替代品，也為不同發展程度的學生提供活動，同時擔心過度依賴會取代他們的導師與情感角色。這補上了上述中學、職前與大學樣本中所缺乏的學前教師視角。

**對 AI 的一般舒適感，並沒有轉移到學科自身的工具上。** 在一所哈薩克大學的 100 名地理系學生中，以 AI 與 GIS 教學的準備度，與 GIS 熟悉度（ρ = 0.508）及 GeoAI 知識（ρ = 0.425）相關，但與一般 AI 熟悉度無關（ρ = 0.071，p = 0.485）——這對任何由工具形塑的學科在[[teacher-education|師資培育]]上都是一課（[[laiskhanov-ai-gis-geography-education-2026|Laiskhanov 等人（2026）]]）。百分之六十七的學生自認以某種形式準備好了，但只有 6% 曾在實務中使用過這種組合，43% 認為現有教學充分。這項評估是[[self-report-measures|自我報告]]且未經效度驗證，因此它描述的是這些學生對自己的說法。

**小學教師主要把 GenAI 視為備課工具。** 在希臘 319 位未來與在職小學教師中，Batzos 等人（2026）發現知覺能力與態度屬中等，但培訓分數低於量表中點，且知覺到的障礙相當可觀。對 18 位教師的訪談聚焦於備課與其他面向教師的任務，只有少數參與者提到科學特有的可供性與風險（[[batzos-primary-science-teachers-genai-readiness-2026|Batzos 等人，2026]]）。

[[llm-benchmark-secondary-science-topics-2026|Schroeder 等人（2026）]]追問通用模型處理科學內容本身的能力如何：在對齊 NGSS 的[[secondary-education|國中]]（1,078 題）與高中（1,150 題）題組上，九個開放權重模型大多超過 90%，且模型大小與正確率無關。一位科學教師判定抽樣的 240 題中有 236 題（98.3%）對齊，同時指出缺少圖表、資料詮釋與數學表徵——純文字題目無法演練每一項 NGSS 表現期望。偏高的[[item-response-theory|題目難度]]與偏低的鑑別度，使我們仍無法確定是題目需要改進，還是中等科學對這類模型而言已變得可處理；作者並指出多輪、基於證據的[[feedback|回饋]]是缺失的標準。

在一項涵蓋 42 項研究的 GenAI 與動機後設分析中，最小的學科領域效果出現在科學（g = 0.109，95% CI [−0.107, 0.325]，k = 3），也是唯一信賴區間跨越零的領域，因此彙整證據並不支持針對科學中的 GenAI 提出[[motivation|動機]]方面的理由（[[genai-learning-motivation-meta-analysis-2026|Fang 等人（2026）]]）。

作為框架而非研究，[[zhai-science-literacy-generative-ai-coherence-2026|Zhai 等人（2026）]]重新界定目標：視野 I 的科學素養著眼於科學職涯的能力，視野 II 著眼於日常與公民生活中的科學，視野 III 則著眼於社區與社會尺度的知識與行動。他們主張，[[generative-ai|生成式 AI]]唯有在使課綱、教學與評量與上述某一視野一致時，才在科學教室中取得其位置；而這個領域揮之不去的問題，是獎勵術語背誦的考試，與要求解釋與探究的標準之間的落差。

## 對實務的意涵

教師可以決定學生何時可以使用模型，以及必須對其輸出做什麼，因為物理回顧發現，不受限制的個別使用所帶來的效果低於引導式使用。

教師可以把 AI 生成的駁斥文本指派為內容來源，並把互動對話保留給它能增加價值的任務，因為在熱與溫度試驗中，概念改變文本的表現優於對話。

課綱設計者可以把驗證寫進科學任務，要求學生以測量或模擬證據核對自信的主張，因為 AI 在壓力下發明了數值。

評量設計者可以把自動評分保留給文字與反應式答案，讓繪圖、作圖與圖示任務交由人類考官。

師資培育者可以在養成階段建立學科特定工具的熟悉度，因為一般性的 AI 自在感並不能預測以學科工具教學的就緒度。

課綱設計者可以讓教學與評量對齊明示的科學素養願景，因為獎勵記憶的測驗會削弱要求解釋與探究的標準。

## 常見誤解

- **「科學教育中的 AI 沒有因果證據。」** 一項針對 GCSE 科學 AI 修訂平台的**為期四週隨機評估**，給出 **Hedges' g = 0.33** 的因果估計，且**沒有證據顯示效果因科目而異**。效果不大，但它是因果的。
- **「只要給學生取用權，增益就會隨之而來。」** **驅動增益的是有結構的取用，而不是取用本身**：團隊回報的成長在**無限個人取用下平均為 17%，但在取用受到結構化安排時為 34% 與 31%**。結構本身就是介入。
- **「科學模擬需要專門軟體。」** 一段**四元素的自然語言提示**就能生成一套**手控的擴增實境物理模擬**。撰寫模擬的門檻降到提示設計，所需技能也從程式設計轉為把現象描述清楚。
