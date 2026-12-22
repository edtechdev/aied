---
title: 特殊教育
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/special-education"
source_updated: "2026-12-15T09:33:29-05:00"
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
connected_resources: [teacherserver]
type: concept
foundations: [ai-education]
ethics: [equity-in-ai-education, inclusive-learning, neurodiversity]
connected_faqs: [ai-disabled-neurodivergent-learners]
level: [special education, k 12, higher ed]
confidence: high
connected_concepts: [differential-effects-across-learner-groups, inclusive-learning, equity-in-ai-education, neurodiversity, universal-design-for-learning, learning-design, student-experience, ai-literacy, k-12, higher-ed, cs-education, generative-ai, discipline-specific-aied]
connected_articles: [tutor-case-bench-challenging-behaviors-2026, seung-basham-cognitive-offloading-swld-2026, special-r1-rl-special-education, dyslexlens-dyslexic-learners-ai, llm-question-generation-deaf-hard-of-hearing-2026, neurodivergent-computing-students, adhd-video-segmentation-computing-education, genai-minoritized-knowledges-disability, embodied-string-learning-blindness-low-vision-musicians, assistive-tech-neurodivergent-higher-ed-review-2026, adapted-stories-social-story-intervention-2026, vlm-task-planning-humanoid-robot-autism-education-2026, randolph-ai-special-education-replication-2026, nzeyimana-ai-special-education-bibliometric-2026, jin-neurodivergent-teachers-llm-robot-2026, disciplinary-literacy-srsd-ai-generated-texts-2026, wang-llm-special-education-materials-2026, keeley-ai-literacy-special-education-graduate-2026, gadzhimusieva-development-pilot-evaluation-driven-learning-2026, zraydi-promoting-innovation-inclusive-education-behavioural-2026, rappa-support-learning-agency-students-disability-2026]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **特殊教育** —— 為身心障礙[[learners|學習者]]設計與實施的教學，涵蓋認知、身體、感官與神經發展上的差異。[[ai-education|教育中的 AI]] [[research-methods-aied|研究]]探討 AI 工具如何透過[[personalized-learning|個人化]]、[[scaffolding|適性鷹架]]與無障礙介面，支持多元的學習者需求，同時也檢視[[ai-technologies|AI 系統]]忽略或邊緣化身心障礙學習者的風險。

> ⚠️ **特殊教育主要是[[k-12]]的用語。** 它根植於美國《身心障礙者教育法案》（IDEA），以及規範中小學階段特殊教育服務、以權利保障為基礎的個別化教育方案（IEP）制度。在[[higher-ed|高等教育]]——且愈來愈多在 K-12 也是——更常見的框架是 **[[universal-design-for-learning|通用設計學習]]**（一套讓所有學習者受益的前瞻性設計框架），搭配[[accessibility|無障礙]]與[[assistive-technology|輔助科技]]，而不是另立一個「特殊教育」類別。一篇 K-12 特殊教育文章與一篇大學 UDL 文章談的是重疊但不同的情境；兩者都納入，是因為研究文獻橫跨兩者。當一份來源涉及高等教育與身心障礙學習者時，通常更適合連結到[[universal-design-for-learning|通用設計學習]]、[[accessibility|無障礙]]或[[inclusive-learning|融合學習]]，而非特殊教育。

## 值得思考的問題

- 「特殊教育」主要是 K-12、以權利保障為基礎的用語，根植於 IDEA 與 IEP；高等教育則更常談通用設計學習與無障礙。你認為這些情境為何不同，而這樣的差異又揭示了什麼？
- AI 的個人化承諾看似專為需求多元的學習者量身打造。但如果一個系統能適配「個別的認知特質」，當它對障礙的模型過於粗略、或根本不存在時，可能出什麼錯？
- 研究中包含為特定障礙輪廓設計的 AI 工具（例如讀寫障礙，或聾與聽障學習者）。相對於從一開始就為所有學習者做通用設計，你認為為狹窄輪廓設計有什麼風險？
- 為「平均」學習者打造的 AI 系統，可能如何——即使並非刻意——忽略或邊緣化身心障礙學習者？而防止這件事又是誰的責任？
- 一件 AI 工具要真正「納入」而不只是「遷就」一位身心障礙學習者，意味著什麼？在實務上你又會如何辨認其中的差別？

## 引言

在特殊教育這個領域，AI 的個人化與適性能力特別有前景。不同於一體適用的教學，[[intelligent-tutoring|智慧家教]]理論上能適配個別的認知特質、溝通需求與學習步調。相關研究橫跨針對特定障礙輪廓的 AI、神經多樣學習者的經驗，以及對 AI 與障礙的批判性觀點。

**障礙特定的 AI 家教** 依特定學習者的需求量身調整 AI。**[[special-r1-rl-special-education|Special-R1]]** 把[[reinforcement-learning|強化學習]]延伸到五種障礙輪廓上認知與溝通多樣性的建模，運用對人物設定敏感的提示與思考獎勵，為每位學習者形塑家教的回應。**[[dyslexlens-dyslexic-learners-ai|DysLexLens]]** 分析讀寫障礙學習者如何使用與感受 AI 工具，既揭示 AI 在讀寫支持上的價值，也揭露持續存在的取用障礙。**[[llm-question-generation-deaf-hard-of-hearing-2026|Chen 等人]]** 為[[accessibility|聾與聽障學習者]]設計了一套以[[llm|LLM]]驅動的提問生成系統，引入視覺題與情緒題策略，並與目標社群反覆修正題目，以克服以文字為基礎的 AI 提示與以手語為基礎的第一語言之間的落差。**[[embodied-string-learning-blindness-low-vision-musicians|Shi 等人（2026）]]** 與盲及低視力音樂家共同發展非視覺的學習策略，以由障礙者主導的[[embodied-learning|具身]]設計為核心。這些研究連結到[[inclusive-learning|融合學習]]與[[neurodiversity|神經多樣性]]。

**神經多樣學習者的經驗** 以自閉症與 ADHD 學生為核心。**[[neurodivergent-computing-students|Zastudil 等人]]** 發現神經多樣的資訊系學生需要結構化的作業、小而穩定的團隊，以及明確的角色定義——這些是[[collaborative-learning|協作學習]]工具必須回應的設計要求。**[[adhd-video-segmentation-computing-education|Pimenova 等人（2026）]]** 證實，經 AI 分段的影片消除了 ADHD 的表現落差。兩者都連結到[[learning-design|學習設計]]與[[universal-design-for-learning|通用設計學習]]。

**批判性觀點** 檢視 AI 如何邊緣化身心障礙學習者。**[[genai-minoritized-knowledges-disability|Tali-Otmani]]** 主張，由於訓練資料以西方為中心，AI 系統實際上正主動邊緣化以障礙為中心的知識——這連結到[[equity-in-ai-education|公平]]上關於知識正義的關切。

**橫跨偵測、支持與個人化學習的讀寫障礙 AI。** 一篇 2026 年的跨領域[[meta-analysis-systematic-review|系統性回顧]]（Dabaghi、D'Urso 與 Sciarrone，依 PRISMA 指引，2018–2024，n=72）描繪了 AI 如何在教育中支持讀寫障礙學生，發現 AI 被用於偵測、輔助支持與個人化學習——但這三條路線是平行演進而非整合發展，其驅動力與其說是整合過的教育理論，不如說是技術上的機會。以機器學習為基礎的助學工具可歸為五個領域（特定應用、投入、個人化、推薦、通用支持），卻偏重技術效能與分類準確率，而忽略生態效度與實際的課堂部署。偵測研究（EEG、眼動追蹤、ML 模型）以早期介入為優先，並展現出診斷潛力，但往往需要專門設備與受控環境，限制了其在典型學校情境中的可擴展性與無障礙程度。尚未解決的挑戰包括實驗驗證有限、可擴展性、涉及敏感學生資料的[[ethics|倫理]]／隱私顧慮、教師支持與培訓有限，以及語言與文化障礙（多數研究以英語人口為對象）。

**一幅橫跨六十年的領域地圖。** 一項針對 1964 至 2024 年間 977 篇 Scopus 收錄出版品的書目計量分析發現，產出在 2010 年後急遽加速，集中在美國（12.4%）與中國（9.0%），且技術導向的叢集比教學導向的叢集更密集（[[nzeyimana-ai-special-education-bibliometric-2026|Nzeyimana 與 Hussein，2026]]）。

**學習障礙學生（SWLDs）的認知卸載。** [[seung-basham-cognitive-offloading-swld-2026|Seung 與 Basham（2026）]]是一篇概念性回顧，刊於《Learning Disability Quarterly》探討 AI 與學習障礙學生的專輯；他們重新界定[[generative-ai|生成式 AI]]對 SWLDs 的用途，並以[[cognitive-offloading|認知卸載]]為分析透鏡。他們主張，生成式 AI 究竟是**補償性輔具或取巧捷徑**，取決於卸載決策如何與 SWLDs 的認知及[[motivation|動機]]特質（執行功能與工作記憶的挑戰、升高的認知負荷、迴避努力的表現目標、較低的學業自我效能，以及對生成式 AI 的過高期待）互動，也取決於教學設計。在閱讀與寫作上，生成式 AI 可以為取用搭起鷹架（文本分級、摘要、[[multimodal|多模態]]輸出、規劃、起草、修改回饋），同時保住高層次的[[student-engagement|投入]]——但過度的卸載可能繞過理解、規劃與監控這些對這類學習者本已脆弱的歷程，養成「[[metacognition|後設認知]]上的懶惰」，並在各個領域疊加讀寫困難。該文把**教學[[guardrails|護欄]]** 定位為關鍵的調節因素，並建議[[teacher-role|教導]]策略性的卸載、建立[[ai-literacy|AI 素養]]以校準對工具的[[trust|信任]]、安排精熟經驗的順序以建立[[self-efficacy|自我效能]]，以及讓任務與[[assessment|評量]]對齊以技能發展（而非替代）為優先的 IEP 目標。這把特殊教育的證據延伸到卸載的公平面向：同一件工具既能降低取用門檻，若無護欄，也可能取代 SWLDs 最需要的練習。
**AI 生成的介入內容需要生成前的控管，而不只是事後審查。** [[adapted-stories-social-story-intervention-2026|Enkhjargal 等人（2026）]]發現，實務工作者認為這套共同設計的社會故事工具高度可用（SUS 86.8），卻指出其圖像帶有泛泛的西方色彩，行為追蹤器也與目標連動的臨床判斷不相符——這些限制他們原本會在生成之前就先設定好。

**改編教材時，限制必須被重述，而不是被假設。** Wang 等（2026）把 20 堂課轉譯成六份由教師撰寫的特殊教育檔案，發現以檔案為根據的限制把規則驗證的遵循率從 0.56 提高到 0.99，而丟棄限制的修訂流程則從 0.97 降到 0.79（[[wang-llm-special-education-materials-2026|Wang 等（2026）]]）。重述限制把遵循率恢復到 0.96，顯示 AI 改編教材中的安全保障是一條明確的限制迴圈，而不是額外的模型能力。

[[vlm-task-planning-humanoid-robot-autism-education-2026|Kudláčková（2026）]]從材料而非對話出發：一個視覺語言模型讀取鞋盒任務（Shoebox Tasks）的照片——這些任務的設計讓目標在物件本身就可見——並將其轉換為計畫，由 Nao 人形機器人執行或示範，報告了六項任務的計畫準確率，且未使用任何學習者資料。

- **策略教學可遷移到模型撰寫的文章。** 四名身心障礙[[secondary-education|高中生]]在接受 SRSD 教學後，主題辨識與證據引用從約 28% 提升到 98% 以上，而在 AI 生成文章上的表現與已發表文章相當（[[disciplinary-literacy-srsd-ai-generated-texts-2026|Pardue 與 Beach（2026）]]）。
- **挑戰性行為正是家教[[benchmark|基準]]的止步之處。** 在取自特殊教育與教育心理學文獻的 923 段個案對話中，11 個模型中表現最佳者在 55.8% 的開放式個案與 43.3% 的長期計畫上滿足了有文獻記載的介入（[[tutor-case-bench-challenging-behaviors-2026|Park 等人（2026）]]）。

## 對實務的意涵

- **與目標學習者及其社群共同設計 AI。** [[llm-question-generation-deaf-hard-of-hearing-2026|為聾／聽障學習者生成題目]]顯示了與社群反覆修正 AI 的價值——用以跨越以文字為基礎的提示與以手語為基礎的第一語言之間的落差——讓學習者與其社群參與設計，而不是假設 AI 自然適合他們。
- **把 AI 對準特定的障礙輪廓，而不是泛泛的無障礙。** [[special-r1-rl-special-education|Special-R1]]對跨障礙輪廓的認知與溝通多樣性建模；[[dyslexlens-dyslexic-learners-ai|DysLexLens]]記錄了讀寫障礙學習者既有的讀寫支持價值與持續存在的取用障礙——選擇與每位學習者輪廓相符的工具，並對尚未被滿足的障礙保持警覺。
- **為神經多樣學習者把協作結構化。** [[neurodivergent-computing-students|神經多樣的資訊系學生]]需要結構化的作業、小而穩定的團隊與明確的角色——把這些設計要求套用到任何以 AI 為中介的協作活動。
- **用 AI 縮小（而非擴大）表現落差。** [[adhd-video-segmentation-computing-education|經 AI 分段的影片]]消除了 ADHD 的表現落差——在證據顯示能拉平結果的地方部署適性 AI，而不是只用它來自動化。
- **以障礙者主導的具身設計為核心。** [[embodied-string-learning-blindness-low-vision-musicians|盲／低視力音樂家]]的研究顯示，非視覺、由障礙者主導的策略勝過預設的視覺介面——與身心障礙學習者的專業共同打造並調整 AI。
- **防範知識上的邊緣化。** [[genai-minoritized-knowledges-disability|批判性觀點]]警告，以西方為中心的訓練資料可能邊緣化以障礙為中心的知識——在[[equity-in-ai-education|公平]]之外，也要稽核 AI 內容與工具在知識正義上的表現。

[[randolph-ai-special-education-replication-2026|Randolph 等人（2026）]]重複了那項 IEP 目標的 AI 研究，發現平均優勢在參與者內設計的模型中並未成立，且 ChatGPT 與人類評分之間的一致性很差，這提醒我們不要把 AI 起草的目標當成等同於人類撰寫的目標。

**投入是代理最先改變的事，也可能成為唯一被改變的事。** 丹麥一間特殊教育教室裡的八位神經多樣學生，在一次[[math-education|數學]]課中使用生成式 AI 代理，記錄了應用程式內的事件，並填答一份十二題的問卷，沒有對照組，也沒有學習成效的測量（[[gorczyca-khalid-generative-ai-agent-special-needs-2026|Gorczyca 與 Khalid，2026]]）。學生維持在任務上的時間更長，求助的次數也更多。值得留下的設計註記是：對異質的群體而言，代理在網路或格式失效下的脆弱性是一種無障礙屬性，而不是工程上的小麻煩。

**教 AI，而不只是從它那裡獲得幫助。** 在一項小型的非課堂研究中，十位就讀融合式高等教育方案、有智能與發展障礙（IDD）的青年，把一個以 LLM 驅動的[[educational-robotics|機器人]]當成可教導的夥伴，在它失敗時調整指令並運用環境線索（[[jin-neurodivergent-teachers-llm-robot-2026|Jin 等人，2026]]）。對轉銜與特殊教育方案而言，設計上的意涵是要測試能保住[[agency|學習者能動性]]的角色，同時測量該研究並未蒐集的結果。

## 常見誤解

- **「[[usability-research|可用性]]評分就等於認可了一件輔助工具。」** 實務工作者給他們共同設計的社會故事工具一次可用性過關（SUS 86.8），同時指出其制式的西方圖像，以及一個漏掉目標連動臨床判斷的行為追蹤器。高可用性與實質的失敗並存，因此 SUS 分數不是「合用」的背書。
- **「通用基準能告訴你家教如何處理特殊教育個案。」** 在取自特殊教育與教育心理學文獻的 **923 段個案對話**中，**11 個模型中最好的那一個**滿足了有文獻記載的判準——而**那正是家教基準的邊界**。標準評量觸及不到實務工作者最需要協助的那些個案。
- **「神經多樣學習者需要的是特別安排，不是設計要求。」** [[neurodivergent-computing-students|Zastudil 等人]]發現神經多樣的資訊系學生需要**結構化的作業、小而穩定的團隊與明確的角色定義**——這些是讓所有人受益的一般設計要求，而不是診斷之後才核給的個別調整。
