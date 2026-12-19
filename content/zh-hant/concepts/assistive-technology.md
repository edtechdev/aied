---
title: 輔助科技
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/assistive-technology"
source_updated: "2026-12-16T03:20:22-05:00"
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
foundations: [learning-design]
ethics: [accessibility, assistive-technology, equity-in-ai-education, inclusive-learning]
connected_faqs: [ai-disabled-neurodivergent-learners]
level: [special education]
confidence: high
connected_concepts: [accessibility, inclusive-learning, special-education, universal-design-for-learning, equity-in-ai-education, educational-policy-ai, neurodiversity, learning-design, speech-and-voice-technologies]
connected_articles: [shin-ai-policies-sld-2026, zhang-ai-students-disabilities-meta-analysis-2024, kutti-ai-voice-first-learning-companion, tactile-statistical-graphs-accessibility, text-simplification-its, llm-question-generation-deaf-hard-of-hearing-2026, gemini-lualatex-physics-video-transcription-2026, khlaif-assistive-genai-visually-impaired-2026, assistive-tech-neurodivergent-higher-ed-review-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **輔助科技** —— 協助身心障礙者感知、操作、溝通，並參與學習與日常生活的裝置、軟體與服務。在[[ai-education|教育中的 AI]]裡，輔助科技涵蓋螢幕閱讀器、語音轉文字與[[speech-and-voice-technologies|文字轉語音]]、字幕、點字與觸覺輸出、手語工具，以及日益增多的 AI 驅動調整措施——它們把內容與互動調適到個別需求。

## 值得思考的問題

- 輔助科技是可及性的工具層——個人用來跨越取用落差的具體裝置與軟體。在閱讀之前，你是否把可及性與輔助科技當成同一件事？把它們視為不同的事物，可能如何改變你設計學習環境的方式？
- 關於 AI 介入措施的[[research-methods-aied|研究]]，報告了身心障礙學生的[[learning-gains|學習增益]]。然而，取用工具本身並不保證融合式教學或學習者的能動性。給一位學生得以取用，與真正把他納入，差別在哪裡？
- 為什麼美國的 AI 政策文件大多未能處理輔助科技，以及針對特定學習障礙學生的調整措施？而當調整措施從縫隙中掉落時，誰是輸家？
- [[generative-ai|生成式 AI]]能自動上字幕、簡化文本、生成觸覺替代品——降低調適的成本。但在你信任一份 AI 生成替代品的[[pedagogy|教學]]準確性之前，應該親手檢查什麼？如果一個「簡化版」或「觸覺版」扭曲了它原本要使之可及的內容，可能會出什麼錯？
- AI 正把輔助工具從語音優先的學習夥伴，擴展到觸覺圖表與手語工具。身為教育者或設計者，你最想先用 AI 處理哪一位學習者的特定障礙——而在選擇工具之前，你需要先了解那位學習者的什麼？

## 引言

輔助科技是[[accessibility|可及性]]的具體*工具層*。可及性是一個環境的設計屬性（每個人都能取用嗎？），而輔助科技則是個人用來跨越取用落差的特定設備與軟體。它是[[special-education|特殊教育]]與[[inclusive-learning|融合式學習]]的基礎——有特定學習障礙、視覺或聽覺損傷，以及動作困難的學生，都依賴輔助工具來取用[[curriculum-design|課程]]。在美國，[[educational-policy-ai|《輔助科技法》（2004）]]與《身心障礙者教育促進法》（IDEA, 2004）為提供這些工具給身心障礙學生提供了法律依據。

### 關鍵研究主題

**AI 正在擴充輔助科技。**生成式 AI 與 LLM 正在改變輔助工具——[[text-simplification-its|以 LLM 為基礎的文本簡化]]在[[intelligent-tutoring|智慧型教學系統]]中調適閱讀程度，[[kutti-ai-voice-first-learning-companion|語音優先的 AI]]為全盲與低視力[[learners|學習者]]移除視覺依賴，而[[tactile-statistical-graphs-accessibility|AI 生成的觸覺圖表]]把視覺資料轉為可觸摸的輸出。**[[zhang-ai-students-disabilities-meta-analysis-2024|Zhang 等人]]**報告一項合併的中等正向效果（g = 0.588），對象是身心障礙學習者的學習成果，彙整了包含[[educational-robotics|機器人]]、軟體與智慧型 VR 的 AI 介入措施。**[[khlaif-assistive-genai-visually-impaired-2026|Khlaif 等人（2026）]]**補上一項[[qualitative-research|質性]]個案研究：巴勒斯坦 21 位視覺損傷的[[undergraduate-education|大學部學生]]，顯示 GenAI 作為一層輔助機制，調校步調、內容與傳遞方式，簡化複雜文本，並在模態之間轉換內容——而學習者一貫地把它視為補充教師，而非取代教師。

**政策與供給。** **[[shin-ai-policies-sld-2026|Shin 等人]]** 記錄了美國的 AI 政策文件大多未能處理輔助科技，以及針對特定學習障礙學生的調整措施，並呼籲以《輔助科技法》與 IDEA 為基礎制定政策指引。

**閱讀障礙研究概述：支持、偵測與[[personalized-learning|個人化學習]]。**一項 2026 年的跨學科[[meta-analysis-systematic-review|系統性回顧]]（Dabaghi、D'Urso 與 Sciarrone，依 PRISMA 指引，2018–2024，n=72）描繪了 AI 對閱讀障礙學生的支持，發現 AI 被用於偵測、輔助支持與個人化學習——但這些支線是平行發展而非整合發展，其驅動力更多來自技術機會，而不是整合過的教育理論。以機器學習為基礎的助學工具可歸為五個領域（特定應用、[[student-engagement|投入]]、個人化、推薦、通用支持），卻偏重技術效能與分類準確率，而忽略了生態效度與實際的課堂部署。偵測研究（EEG、[[sensor-and-gaze-analytics|眼動追蹤]]、ML 模型）顯示對早期介入具有診斷潛力，但往往需要專門設備與受控環境，限制了它在典型[[k-12|學校]]情境中的可擴展性與可及性。未解挑戰包括實驗驗證有限、可擴展性、處理敏感學生資料的[[ethics|倫理]]／[[privacy|隱私]]顧慮、[[teacher-role|教師]]支持與訓練不足，以及語言／文化障礙（多數研究以英語人口為對象）——這提醒我們：輔助工具必須經過驗證、可擴展，並有倫理基礎，才能真正跨越取用落差。

**輔助工具的極限。**輔助科技促成取用，但本身不保證融合式教學或學習者的[[agency|能動性]]。**[[genai-minoritized-knowledges-disability|批判性研究]]**，以及為身心障礙學生爭取[[agentic-ai|能動]]角色的主張，提醒我們取用必須與有意義的參與配對。

一項 2026 年的範疇回顧，描繪了這十年數位輔助[[ai-technologies|科技]]的產出：這些科技服務[[neurodiversity|神經多樣性]]學生，並在[[higher-ed|高等教育]]中使用。跨五個資料庫篩選 766 筆紀錄，納入 40 項研究，其中 15 項含 AI 工具、11 項含[[virtual-and-augmented-reality|虛擬實境]]。它最核心的發現是：工具所瞄準的目標，與障礙實際所在的位置並不吻合——27 項研究直接支持學習，13 項處理閱讀與寫作，12 項處理學習管理，而注意力（n = 4）與社會溝通（n = 5）相對受到忽視，只有 6 項處理多重障礙（[[assistive-tech-neurodivergent-higher-ed-review-2026|Rempel 等人，2026]]）。

## 對實務的啟示

- **讓工具與學習者、任務相配。**螢幕閱讀器、字幕、語音與觸覺輸出各自處理不同的障礙——依個別需求與內容格式來選擇。
- **善用 AI 降低輔助調適的成本。**AI 能自動上字幕、簡化文本、生成替代版本，但要評估輸出品質的教學準確性。
- **讓供給有政策依據。**在採購或建置 AI 工具時，引用《輔助科技法》、IDEA 與 WCAG。
- **說清楚這項支持服務的是哪一種功能——並依那個功能來評估。**[[vasileiou-ai-cognitive-scaffolding-executive-functioning-sen-2026|Vasileiou 等人（2026）]]區分補償（以取用與參與來評估）、[[scaffolding|鷹架]]（有支持下的決定），以及發展（撤除支持或[[transfer-of-learning|遷移]]之後的策略使用）。他們為這份提醒補上一條規則：可及性支持不是補救教學——一項工具究竟是調整措施、策略教學，還是暫時的練習支持，「應該寫在學習計畫裡」。

## 常見誤解

- **「輔助科技瞄準的就是障礙所在之處。」**一項 2026 年針對神經多樣性學生數位輔助科技的範疇回顧，描繪了這十年的產出，發現**工具所瞄準的目標與障礙所在之處並不吻合**。直接學習支持記錄於 27 項研究；13 項涵蓋閱讀與寫作，12 項涵蓋學習管理。**只有 4 項研究處理注意力**，其他核心障礙也幾乎沒有被處理。被研究最多的目標，並不是最具限制性的那一個。
- **「中等效果量就能指出正確的工具。」**[[zhang-ai-students-disabilities-meta-analysis-2024|Zhang 等人]]發現，AI 介入措施（機器人、軟體與智慧型 VR）對身心障礙學生的學習成果產生中等正向效果（**g = 0.588**）。這是對差異極大的科技、服務差異極大的需求所取的平均，因此它支持的是這個類別，而不是類別之中的某一項選擇。
- **「以診斷為門檻的取用是站得住腳的設計。」**要求正式診斷才能參與，會排除有真實需求卻沒有標籤的學習者，這與[[universal-design-for-learning|通用設計]]相衝突，並把取用的成本推給學生的診斷文件。
- **「輔助工具越多，融合就越多。」**一項範疇回顧跨五個資料庫篩選了 **766 筆紀錄**，而產出的數量不等於需求的覆蓋——每一種障礙之下的研究數量，才是更有資訊量的數字。
