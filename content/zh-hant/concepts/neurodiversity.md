---
title: 神經多樣性
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/neurodiversity"
source_updated: "2026-12-17T09:01:06-05:00"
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
ethics: [equity-in-ai-education, inclusive-learning, neurodiversity]
connected_faqs: [ai-guidance-children-under-13, ai-disabled-neurodivergent-learners]
audience: [learners, instructors, instructional designers]
level: [special education, higher ed, k 12]
confidence: high
connected_concepts: [special-education, inclusive-learning, universal-design-for-learning, equity-in-ai-education, differential-effects-across-learner-groups, student-experience, personalized-learning, learning-analytics, generative-ai, cognitive-offloading, student-modeling, executive-function]
connected_articles: [adhd-video-segmentation-computing-education, ai-learning-tools-engineering-education-needs, angelier-ai-detection-pitfalls-inclusive-assessment-2026, assistive-tech-neurodivergent-higher-ed-review-2026, dabaghi-ai-dyslexia-education-review-2026, deep-adhd-ai-cognitive-emotional-ethical-2026, genai-minoritized-knowledges-disability, genai-reliance-executive-functioning-2026, gibson-neuro-inclusive-edtech-scoping-2026, neurodivergent-computing-students, seung-basham-cognitive-offloading-swld-2026, tactile-statistical-graphs-accessibility, tanji-genai-japanese-students-neurodevelopmental-2026, zhang-ai-students-disabilities-meta-analysis-2024, le-cunff-neurodivergent-students-genai-higher-ed-2027, jin-neurodivergent-teachers-llm-robot-2026, pieterson-inclusive-ai-neurodivergent-neurotypical-2026, syharat-supplement-not-substitute-relational-experiences-2026, zhu-metaplan-genai-metacognitive-adhd-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **神經多樣性** —— 一種框架，主張自閉症、ADHD、閱讀障礙與動作協調障礙（dyspraxia）等神經差異，是人類[[cognitive-psychology|認知]]的自然變異，而不是有待矯正的缺陷。在教育上，肯定神經多樣性的取徑會設計出容納並善用這些差異的學習環境，而不是強迫所有人順從單一的認知常規。

## 值得思考的問題

- 神經多樣性主張神經差異是自然變異，而非有待修補的缺陷。這個定框的轉變，會如何改變你所在情境中「幫助」一位自閉症、ADHD 或閱讀障礙學習者應該是什麼樣子？
- 設想一款會產出冗長、文字密集回應的生成式 AI 工具。它可能幫助哪些神經多樣[[learners|學習者]]，又可能讓哪些人處於不利——你能想到哪些設計選擇，會把天平推向任何一邊？
- 能降低[[cognitive-load-theory|認知負荷]]的 AI 可以支持在執行功能或社會期待上有困難的學習者，但鼓勵依賴的 AI 也可能削弱他們。對某位特定學習者而言，你要在哪裡劃下支持與過度依賴之間的界線？
- 預設主流溝通風格的 AI 工具，可能複製既有的公平落差。你是否記得某次「一體適用」的工具或課堂假定每個人都以同樣方式學習，而它漏看了什麼？
- 學習者的神經類型，可能如何改變其行為訊號在學習分析中被解讀的方式？當 AI 在不知道某個大腦如何運作的情況下，解讀[[student-engagement|投入]]或掙扎，會出現什麼風險？
- 最強的證據支持的是讓所有人受益並縮小落差的一般性設計改變，而不是為單一診斷打造的工具。為什麼一般性的改變可能勝過以診斷為門檻的改變——這又意味著你該如何花用有限的無障礙預算？

## 引言

神經多樣性範式把[[special-education|特殊教育]]與[[accessibility|無障礙]]工作的目標，從「矯正學習者」轉為「調適環境」。它與[[universal-design-for-learning|通用學習設計]]和[[inclusive-learning|融合學習]]重疊，但更強調肯定身分與優勢取向的設計，而非把調整當成補償。

在 AI 時代，這個框架成為一項設計檢驗，而不只是一句口號。[[generative-ai|生成式 AI]] 對神經多樣學習者帶來真實的潛力——投入、表徵與表達的替代途徑，對執行功能的支持，以及減少外在負荷——也帶來真實的風險，因為假定主流溝通風格、把支持鎖在正式診斷之後，或鼓勵依賴的工具，可能正好讓它們聲稱服務的學習者處於不利。證據按類別逐一梳理，也包括證據在哪裡斷了線。

## 研究涵蓋的範圍

兩篇回顧界定了這個領域的形狀，而兩者描述的都是碎片化，而非整合。

[[assistive-tech-neurodivergent-higher-ed-review-2026|一項 PRISMA-ScR 範疇回顧（Rempel 等人，2026）]] 檢索了五個資料庫與十年的出版文獻（2015–2025），從 766 筆紀錄篩選到 40 項針對[[higher-ed|高等教育]]神經多樣學生數位輔助科技的實證研究。這個領域已圍繞[[generative-ai|生成式 AI]] 重新組織——40 項研究中有 15 項——沉浸式格式以 11 項居次。其核心批評是一項設計批評：以正式診斷為組織原則的個別調整與神經類型專屬工具，無法處理跨越神經類型的功能差異，因此它建議改採通用設計與參與式開發。它同時指出，最先進的沉浸式工具也是最難規模化的。
- **小學課堂呈現同樣的集中現象。** 一項針對神經共融[[k-12|小學課堂]]教育科技的範疇回顧（篩選 3,340 筆紀錄、93 項研究）發現，證據集中在自閉症學習者與個別化的學業及認知支持，社會性、溝通與同儕互動的結果受到忽略，而教育價值主要由研究者而非課堂使用者驗證（[[gibson-neuro-inclusive-edtech-scoping-2026|Gibson、Tervola 與 Goodacre（2026）]]）。

[[dabaghi-ai-dyslexia-education-review-2026|這篇關於閱讀障礙 AI 的跨領域回顧（Dabaghi、D'Urso 與 Sciarrone，2026）]] 涵蓋 2018–2024 年的 72 項研究，發現 AI 被用於偵測、輔助支持與[[personalized-learning|個人化]]，而這些支線是平行演進而非整合，領域的驅動力更多來自技術機會，而非整合過的教育理論。其偵測研究（[[sensor-and-gaze-analytics|EEG]]、眼動追蹤、[[machine-learning|機器學習]]模型）顯示出早期介入的診斷潛力，但往往需要專門設備與受控條件，限制了在普通課堂中的使用。這正是整條支線不斷失敗的實務檢驗：支持必須嵌在學生實際修讀的課程裡。

有一項初級研究觀察使用本身，而不是事後調查。[[le-cunff-neurodivergent-students-genai-higher-ed-2027|Le Cunff、Dommett 與 Compton（2027）]] 讓 24 位學生（12 位神經多樣、12 位神經典型）在 Microsoft Copilot 中摘要資料來源，並口述自己工作階段的重播。兩組都做了摘要、找來源、改寫與查核；理由不同。神經多樣參與者說出自己的處理需求，用工具節省精力、管理執行需求，把它描述為學業工作的[[scaffolding|鷹架]]，有些人還把互動擬人化，而神經典型的敘述則圍繞速度與便利。

## 課堂中的自閉症與 ADHD

[[neurodivergent-computing-students|一項針對 24 位神經多樣運算領域學生（自閉症和／或 ADHD）與 20 位神經典型同儕的調查]]，加上四場深度訪談，發現學生對缺乏清楚結構或帶有模糊期待的作業有顯著的不適——而適合神經典型學習者的協作式[[active-learning|主動學習]]結構，可能排除神經多樣的同儕。作者將其定位為初探性研究，也是最早把神經多樣聲音放在[[cs-education|運算教育]]中心的研究之一，這也衡量了現有證據有多稀少。

[[adhd-video-segmentation-computing-education|影片分段研究（Pimenova、Begel 與同事，2026）]] 是證據中最強的單一結果。把[[video-education|教學影片]]當成事後處理的問題——切分成單一指令的片段，搭配固定停頓以降低外在負荷——在參與者內設計中改善了所有人的表現（17 位 ADHD、10 位非 ADHD），而 ADHD 參與者的錯誤與猶豫降到與非 ADHD 同儕相當。一項不需要診斷、不需要揭露、也不需要另設工具的均等化改變，是透過自動化內容轉換實現[[universal-design-for-learning|通用學習設計]]最乾淨的示範。

## 特定學習障礙、閱讀障礙與認知卸載

[[zhang-ai-students-disabilities-meta-analysis-2024|Zhang 等人（2024）]] 合併 29 項針對身心障礙學生 AI 介入的（準）實驗研究，發現整體有中等正向效果（Hedges' g = 0.588，95% CI [0.349, 0.826]），來自 41 個獨立樣本的 239 個效果量。有兩個細節比標題數字更重要。第一，效果隨障礙類別而異：特定學習障礙、智能與發展障礙或聾的學生顯示較大的效果（g = 0.952），高於自閉症類群障礙學生（g = 0.368），不過作者報告此差異未達統計顯著。第二是出版偏誤：Egger 檢定顯著（β = 2.837，p < .001），而剪補法把合併估計降至 g = 0.2694，仍為正向。「神經多樣學生」不是單一群體，跨類別的合併效果也不是對其中任何一群的承諾。

風險那一側有自己的文獻。[[seung-basham-cognitive-offloading-swld-2026|Seung 與 Basham（2026）]] 主張，生成式 AI 已把認知卸載從周邊的學習輔助，變成高階認知歷程的委派，對有學習障礙的學生影響尤其重大。他們是最可能被提供捷徑，也最不可能從中受益的學習者，如果被委派的歷程正是這份作業的重點。

## 執行功能與依賴

[[genai-reliance-executive-functioning-2026|Klarin、Hoff 與 Daukantaitė（2026）]] 把依賴定義得很窄——偏好生成式 AI 勝過自己的努力或[[teacher-role|教師]]支持，加上沒有它就難以啟動課業——並在兩個瑞典青少年社區樣本中檢驗（849 位國中學生，分析 n = 735；898 位高中學生，分析 n = 839）。執行功能困難透過[[technology-acceptance-model|知覺有用性]]與習慣性使用，通往依賴，兩個樣本皆然，間接效果很小（國中樣本 β = .10，95% CI [.06, .14]；高中樣本 β = .08，95% CI [.04, .12]）。實務上的解讀是：最需要啟動支持的學生，正是便利工具最容易成為預設路徑而非選項之一的人——而這裡的效果量小到足以說明這是設計顧慮，不是診斷。

## 設計上的告誡

- **人的溫暖與可自訂性是設計綱要的一部分。** 在一項 18 位大學部學生使用 AI 簡報回饋工具的質性研究中，神經多樣學生更常要求人的溫暖與可自訂的視覺選項，而兩組都希望系統說明它偵測到什麼（[[pieterson-inclusive-ai-neurodivergent-neurotypical-2026|Pieterson 等人，2026]]）。這項研究規模小且採自陳身分認定，因此應視為設計訊號，而不是母體估計。
- **以診斷為門檻的支持，排除了它未點名的學習者。** [[meta-analysis-systematic-review|範疇回顧]]的批評直接適用於 AI 功能如何部署：如果某項功能得憑一紙正式調整文件才能開啟，有功能差異但沒有診斷的學習者永遠看不到它。
- **偵測驅動的流程可能嚇阻正當的調整使用。** 當一項語言科技對神經多樣學習者構成有效的調整，全面禁止或偵測驅動的流程若嚇阻其正當使用，就引發平等考量——[[ai-detection|偵測]]文獻記錄的那起遭撤銷的不端案例，涉及的是一位在自閉症類群支持方案中的學生（[[angelier-ai-detection-pitfalls-inclusive-assessment-2026|Angelier（2026）]]）。
- **工具可能在知識論上排除人，而不只是做得不好。** [[genai-minoritized-knowledges-disability|Tali-Otmani（2026）]] 主張，以英語圈、西方為中心的訓練資料邊緣化了非霸權的認知方式，並把身心障礙學習者的處境放在該批評的中心——這是個警告：「融合」的 AI 仍可能編碼了誰的知識才算數。
- **行為訊號是由不認識學習者的系統讀取的。** [[learning-analytics|學習分析]]與[[student-modeling|學生建模]]對[[student-engagement|投入]]、掙扎或注意力的解讀，假定了一套常態化的反應模式；關於這項假定的公平性證據，見[[differential-effects-across-learner-groups|跨學習者群體的差異效果]]。
- **依賴是設計結果，不是學習者的失敗。** 給定上述的依賴路徑，對任何 AI 功能該問的問題是：它是否取代了作業原本要建立的高階歷程——這正是 Seung 與 Basham 對學習障礙提出的論點。

## 對實務的啟示

教學設計者可以把支持做成課程的一般功能，而不是要靠一紙診斷函才能解鎖的東西。分段、清楚的結構與明確的角色，能觸及需要它們的學習者，而不必要求揭露。

教師可以先看過影片，再把它切成單一指令的片段並加上停頓。同樣的改變縮小了落差：ADHD 參與者的錯誤降到同儕的水準，而每位學習者都受益。

教師發展人員可以向教職員說明「支持」與「替代」之間的差別。依賴從執行功能困難經過便利而生長，因此一個幫人啟動課業的工具，也可能成為預設路徑。

評量設計者可以檢視偵測驅動的流程所嚇阻的正當調整。一概的禁止，可能懲罰的正是神經多樣學生被核准的輔助使用。

行政主管可以稽核分析是否用單一的常態模式來解讀投入與掙扎。分析可能編碼了關於學習者應如何回應的規範性假定，這先是公平問題，然後才是個人問題。

研究者可以讓神經多樣學習者參與設計那些聲稱服務他們的功能。幾篇回顧都指向參與式開發，因為課堂效度大多是由研究團隊判斷的。

## 證據薄弱之處

- **這裡幾乎一切都是單組研究。** 障礙後設分析沒有神經典型對照組，因此它確立的是介入有幫助，而不是對這個群體的幫助有所不同。
- **樣本很小。** 運算研究有二十四位學生與四場訪談；ADHD 影片研究是 17 與 10；閱讀障礙回顧有 72 項研究，各支線仍未串接。
- **類別界線因研究而異，** 因此對「同一種」神經類型的跨研究比較有限——而後設分析中類別之間的差異被報告為不顯著。
- **這個領域自己的回顧者形容它是技術驅動的，** 這意味著介入證據最薄之處，正是設計指引最強之處。

- **生成式 AI 的使用如今已有對照研究。** [[tanji-genai-japanese-students-neurodevelopmental-2026|Tanji 等人（2026）]] 調查 477 位日本大學與研究所學生（有無神經發展障礙皆有），發現兩組在每週使用、自評技能、知覺效益或支持需求上沒有顯著差異。只有語音與圖像互動在 DD 組略高，因此上述的單組缺口如今有一個直接對照。

**教學立場本身可以成為設計目標。** 一項 21 位年輕成人（其中 10 位有智能與發展障礙）的小型使用者研究發現，ND 參與者把一台 [[llm|LLM]] 驅動的機器人當成可教學的夥伴，給它的回饋與環境指引都多於 NT 參與者（[[jin-neurodivergent-teachers-llm-robot-2026|Jin 等人，2026]]）。該研究是在模擬住家而非課堂中進行，但它暗示[[agency|能動性]]——而不只是任務支持——也應納入神經多樣學習者的設計綱要。

## 與相關概念的連結

神經多樣性連結到[[special-education|特殊教育]]、[[inclusive-learning|融合學習]]、[[universal-design-for-learning|通用學習設計]]與[[equity-in-ai-education|公平]]。它既影響 AI 如何為[[student-experience|學生經驗]]部署，也影響[[assessment|評量]]與素養課程如何設計，以在認知變異之間維持公平。至於這些發現如何與其他學習者群體——語言、性別、社經地位、地理——並置，見[[differential-effects-across-learner-groups|跨學習者群體的差異效果]]。

[[deep-adhd-ai-cognitive-emotional-ethical-2026|Deep、Ghosh 與 Natoli]] 對 28 項 AI 用於 ADHD 大學生研究的回顧，把證據分成支持、預測與倫理三類。預測是最薄的一塊：一個瞳孔測量模型達到 AUROC 0.856，而一個 SVM 分類器達到 66.1 到 68.8 百分比的準確率，低於臨床實用性。執行功能的取捨是倫理核心——補償某項需求的工具，也可能吸收了原本會建立該能力的練習（[[executive-function|執行功能]]）。

## 常見誤解

- **「神經多樣性研究是[[ai-education|AIED]] 的冷門角落。」** 這個領域已**圍繞[[generative-ai|生成式 AI]] 重新組織——40 項研究中有 15 項**——沉浸式格式以 11 項居次。文獻是跟著技術移動，而不是圍繞穩定的問題累積。
- **「閱讀障礙的 AI 越多，支持就越好。」** [[dabaghi-ai-dyslexia-education-review-2026|這篇關於閱讀障礙 AI 的跨領域回顧（Dabaghi、D'Urso 與 Sciarrone，2026）]] 涵蓋 **2018-2024 年的 72 項研究**，發現 AI 被用於廣泛多樣的用途。應用的廣度不是其中任何一種用途有效性的證據。
- **「調整是神經多樣學習者的正確框架。」** [[neurodivergent-computing-students|一項針對 24 位神經多樣運算學生與 20 位神經典型同儕的調查]]，加上四場深度訪談，發現這些需求是**一般性的設計要求**——結構化的作業、小而穩定的團隊、明確的角色——而不是診斷之後才核准的個別調整。
