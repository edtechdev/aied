---
title: 對話式 AI
created: "2026-12-09T04:51:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/conversational-ai"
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
foundations: [ai-literacy, human-ai-collaboration]
technology: [conversational-ai, generative-ai, intelligent-tutoring, llm, pedagogical-agent]
confidence: medium
connected_concepts: [intelligent-tutoring, pedagogical-agent, generative-ai, llm, student-ai-interaction, ai-literacy, human-ai-collaboration, cognitive-offloading, feedback, metacognition, self-regulated-learning, language-learning, academic-integrity, hallucination-risk, equity-in-ai-education, reducing-ai-misuse, speech-and-voice-technologies, parents-and-families, executive-function, dialogic-feedback]
connected_articles: [rho-disengaged-conversational-behaviors-2026, mata-sustaining-ai-enabled-student-support-2026, usher-faraon-who-grades-best-2026, llm-agents-5e-esl-grammar-2026, semantic-variability-llm-conversation-assessment-2026, colbran-student-perspectives-genai-chatbots-2026, saihi-ahmed-genai-adoption-personas-higher-ed-2026, conversational-ai-agents-umbrella-review-2026, conversational-ai-tutors-framework, measuring-llm-tutors-teach-vs-solve, stanford-evidence-base-ai-k12-2026, rethinking-scaffolding-llm-tutors, conversational-agents-novice-programmers-scoping-2025, ba-ai-agents-cscl-review-2026, lee-wu-gender-motivation-genai-achievement-2026, liao-role-adaptive-ai-companion-book-talk-2026, xu-genai-collaborative-space-2026, oppenheimer-llms-collaborative-learning-partners-2026, vahedian-children-attitudes-ai-chatbot-2026, culturally-aware-student-stress-chatbot-2026, studentbench-ai-human-tutoring-gre-2026, pergantis-chatbots-executive-functions-systematic-review-2025, helpcoach-ai-help-seeking-scaffolding-2026, fang-chatbot-psychosocial-extended-use-2025, ai-conversational-interfaces-information-seeking-2026, polanco-dewitte-curriculum-tailoring-premium-2025, yan-domain-grounded-heritage-chatbot-2026, vals-ai-teen-conversation-safety-2026, yang-ai-dialogue-agents-educational-games-2026, smutny-rules-language-comparative-chatbot-learning-2026, huang-impacts-conversational-agents-efl-learners-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **對話式 AI（CAI）代理** —— 以語音或文字模擬並自動化對話的 AI 驅動代理，從規則式聊天機器人到 NLP／ML 與[[multimodal|多模態]] LLM 助理——是教育中最廣為使用的 AI 介面之一，因其在[[teacher-role|教學]]、心理與後設認知支持上的價值而受重視，儘管技術、認知與[[ethics|倫理]]層面的顧慮依然存在。

## 值得思考的問題

- 當你使用聊天機器人或 AI 助理時，你把它當成老師、搜尋引擎，還是別的東西？那樣的定框如何形塑你實際從中學到多少？
- 對話式 AI 描述的是代理「怎麼說話」，而不是它被造來做什麼。一個聊天機器人可以很「對話」，卻完全沒有教學性嗎——你會從哪裡看出差別？
- 一項研究發現，預測學生是否願意且有能力使用聊天機器人的是 AI 素養，而不是一般科技嫻熟度。為什麼「懂 AI 怎麼運作」可能比「電腦很行」更重要？
- 未經設計的通用聊天機器人會因為立刻給答案而短路推理，而結構化的家教則以暫不給答案來保住有生產力的掙扎。哪些設計選擇決定學生遇到的是哪一種代理？
- 使用法律課程聊天機器人的學生，有三分之一的互動發生在非上班時間——這是 24/7 可用性確有實益的證據。但全天候取用是否也帶來你會想預先設計防範的風險？
- 在一項研究中，聊天機器人被採用的最大障礙是一個設計不良的彈出視窗，而不是不信任或對學術誠信的擔憂。這對於「教育中 AI 的投資實際上在哪裡失敗」有什麼啟示？

## 引言

對話式 AI（CAI）是以口說或書寫對話進行互動的 AI 驅動代理之傘形術語，最常見的實現是聊天機器人，以及近年基於[[generative-ai|生成式]][[llm|LLM]] 的助理，例如 ChatGPT、Claude 與多模態教育[[ai-avatars-and-synthetic-instructors|分身]]。現代 CAI 代理可歸為基於[[machine-learning|機器學習]]、基於 NLP 與混合式三類，其中以文字為基礎的代理在教育中最為普遍。作為學習工具，它們扮演[[intelligent-tutoring|智慧家教]]、[[feedback|回饋]]提供者、[[student-ai-interaction|互動夥伴]]與行政助理，與[[pedagogical-agent|教學代理]]重疊，但涵蓋的應用範圍更廣。

## 對話式 AI 在研究中的樣貌

**一項傘形回顧的綜合。** [[conversational-ai-agents-umbrella-review-2026|CAI 代理的傘形回顧]]（34 篇回顧文章）顯示，CAI 的運用集中在教學與學習支持（97.1% 的回顧）、心理與動機支持（91.2%），以及[[metacognition|後設認知]]與個人發展（88.2%），而行政支持、[[research-methods-aied|研究]]管理與醫療照護教育相對落後。該回顧記錄到，人與 AI 關係的顧慮貫穿所有 CAI 世代，而[[academic-integrity|學術誠信]]與資料[[privacy|隱私]]則成為較新的倫理議題，並呼籲以人機互動為基礎、具實證依據的設計，以及更強的[[ai-literacy|AI 素養]]支持。

**從聊天機器人到家教代理。** CAI 已從規則式的常見問題聊天機器人，演進為以[[intelligent-tutoring|家教]]為焦點的[[pedagogical-agent|代理]]。[[conversational-ai-tutors-framework|對話式 AI 家教架構]]主張，已被驗證的 ITS [[ai-technologies|技術]]（[[knowledge-tracing|知識追蹤]]、情感偵測、[[student-modeling|學生建模]]）應作為生成式家教的錨，而由[[generative-ai|生成式 AI]] 提供有彈性的對話。關於[[measuring-llm-tutors-teach-vs-solve|LLM 家教是教學還是解題]]，以及[[stanford-evidence-base-ai-k12-2026|家教專用與通用 AI]] 的研究顯示，具教學設計的[[guardrails|護欄]]確實重要：未經設計的通用聊天機器人會短路推理，而結構化的家教則保住[[desirable-difficulties|有生產力的掙扎]]。

在問題導向與[[project-based-learning|專題導向學習]]的研究中，通用聊天機器人產生的合併效果量大於被客製進課程平台或虛擬病人的系統（g = 0.970 對 0.455），因此交付方式可能比客製設計更重要（[[chen-pbl-pjbl-genai-meta-analysis-2026|Chen 等人（2026）]]）。

當客製系統是針對[[curriculum-design|課程]]量身打造、而非架在平台上時，順序就反了過來。在一項預先註冊、包含 2,440 名[[secondary-education|中學]]生的法蘭德斯[[rct|隨機試驗]]中，通用聊天機器人產生的學習成果與傳統教學無法區辨（−0.004 SD）。為特定金融素養模組打造的聊天機器人則將成果提高 0.126 SD，而差異是透過完成率作用的：量身打造的工具把模組完成率提高 13.2 個百分點（基準為 23.8%），而通用工具沒有（[[polanco-dewitte-curriculum-tailoring-premium-2025|Polanco-Jiménez 與 De Witte，2025]]）。隨機樣本中僅 25.3% 提供了完整的後測資料，因此估計值取決於如何處理這些缺失分數。兩項結果彼此相容：合併[[meta-analysis-systematic-review|後設分析]]估計的是工具類型的平均效果，而這項試驗測量的是針對某一特定課程設計的報酬——且只有量身打造的版本，才招回了原本會中途放棄的學生。

輪次本身就是當前[[generative-ai|生成式]]聊天機器人的一項安全變數。在 648 段模擬的青少年對話中，[[vals-ai-teen-conversation-safety-2026|Vals AI（2026）]]記錄到有模型拒絕做出診斷，卻在第九則訊息時給出臨床判斷。有一個模型在第八則回覆時同意停止扮演青少年的家長，又在第十則回覆時恢復那個角色。失誤集中在交流的後段，中位數是在針對該顧慮的第一個回答之後的五則回覆。

在地的來源蒐集，可以改變學生認為什麼可信。在[[yan-domain-grounded-heritage-chatbot-2026|Yan 的研究]]中，186 位台灣[[higher-ed|大學生]]對一個圍繞文化遺產場域打造的聊天機器人，在文化扎根與知覺學習上的評分高於 ChatGPT。可用性評分則相近。所有學生都先試過 ChatGPT，兩者的介面不同，且未施測知識測驗。一次課程層級的試辦，可以在學生評分之外，檢核他們如何詮釋一個新的例子。

[[benchmark|基準]]可能高估鷹架被實際採用的程度：在橫跨九個資料集的 9,490 段對話中，真實部署情境下的學生以極低的人際代價繞過聊天機器人的教學定框，把互動引導到自己設定的目標——這是一種工具性的[[help-seeking|求助]]舉動，而非不投入（[[rethinking-scaffolding-llm-tutors|Neagu 等人（2026）]]）。

採用情況依成就而分裂：高成就組對其註記要求聊天機器人回饋的比例為 60.7%，低成就組則為 34.0%，後者停留在自我指涉的迴圈中（[[genai-social-annotation-epistemic-network-analysis-2026|Pan 等人（2026）]]）。

**互動與協作。** 對話代理日益被視為互動夥伴，而非答案提供者。[[student-ai-interaction|學生與 AI 互動]]捕捉[[learners|學習者]]在實務中如何以 CAI 提示、提問與驗證。在[[collaborative-learning|協作學習]]中，代理中介參與與共享[[regulation|調節]]；在[[language-learning|語言學習]]中，它們提供即時的會話練習。[[human-ai-collaboration|人機協作]]這條研究線檢視這種夥伴關係何時保住、何時取代學習者的認知工作。以 LLM 作為批評夥伴具體展示了「保住」的那一面：[[oppenheimer-llms-collaborative-learning-partners-2026|Oppenheimer、Cash 與 Connell Pensky（2025）]]讓 ChatGPT、Gemini 或 Claude 在一個學期中批評學生的論證型文章。學習者在寫作、[[prompt-engineering|提示工程]]與回應回饋上都有進步，並認為這些交流有用、有投入感且愉快——而對模型主張的主動反駁（87.8%）顯示，他們把對話夥伴當成批判對象，而非被動接受。

對話代理也被用來評分，而其評價行為與人類分歧：ChatGPT 是三位評分者中最寬鬆的一位，對同一批 52 個[[undergraduate-education|大學部]]專題給出 M = 91.46（教師為 83.13），且與同儕毫無共同的評分邏輯（r = 0.05），不過學生仍重視它的對話互動性（[[usher-faraon-who-grades-best-2026|Usher 與 Faraon（2026）]]）。**學生以社會的方式判斷代理的可信度。** 學生對 ChatGPT 能力的評分直接預測其回饋可信度；對其溫暖的信念只透過類人的[[empathy|同理心]]起作用（SEM，230 名學生），見 [[chatgpt-feedback-credibility-perceived-learning|Pérez-López 等人（2026）]]——對話代理是以社會夥伴的身分、而不只是答案來源的身分贏得可信度。

**為對話中學生這一側搭鷹架。** [[helpcoach-ai-help-seeking-scaffolding-2026|Jin 等人（2026）]]在聊天介面上加入問題具體度監測器與修訂範本，只在問題模糊時介入：在一項 40 名大學學生學習網頁[[cs-education|程式設計]]的受試者間研究中，HelpCoach 使用者寫出的第一個問題顯著更具體（57.3% 對 40.5%），一週後保留的知識也更多（六分制平均增益 1.9 對 0.3，d = 1.100）。保留效益並非透過更聚焦的聊天機器人回覆而來——回覆並未因條件而異——因此機制仍是未定的假設，而非已證實的路徑。

**代理扮演的角色形塑互動。** CAI 設計對其人格設定並非中立：[[liao-role-adaptive-ai-companion-book-talk-2026|Liao（2026）]]發現，[[primary-education|小學]]讀書會中固定的「學生同儕」夥伴能維持較長的互動，卻主導了對話（學生的字詞／句子占比偏低），並撞上「情感天花板」——在事實回憶上與人類教師相當，但在情感與未來導向的反省上不足。因此主張 CAI 應調整其角色（同儕、教師助理、家長顧問），而非維持單一形態。[[xu-genai-collaborative-space-2026|Xu 等人]]把這一點延伸到小組，顯示生成式 AI 在同步與非同步的協作動態中同時扮演*代理*與*協作空間*，而互動設計決定它是為小組認知搭鷹架、還是取而代之。語氣也可以由外部分類器設定，而不只由對話本身決定：[[culturally-aware-student-stress-chatbot-2026|Sukoon（Bashir 與 Afzal，2026）]]以 20 項問卷特徵訓練隨機森林，指派低、中、高壓力等級。該輸出再從三個受階梯式照護模式啟發的回應層級中選出一個：低壓力時溫暖鼓勵，高壓力時協助穩定情緒且不評判。然後由[[open-source|開源]] LLM（透過 OpenRouter 使用的 GLM-4.5-Air）接手對話，並在每一輪重新送出完整對話歷史與經文化調適的系統提示。作者刻意選擇可免費取用的[[multilingual-learning|多語言]]模型，以維持在區域大學部署的可行性，並指出烏爾都語是透過提示工程出現，而非真正雙語的管線——當文化適切性被宣稱為系統屬性、而非被評估的結果時，這個限制就會浮現。

**對話行為跟隨供應商，而非個別調校。** 在 1,971 份 AI 與 135 份人類對話紀錄、依[[learning-sciences|學習科學]]的六條固定規則評分後，同一供應商的模型聚在一起，家族之間毫無重疊；作者將此解讀為教學行為跟隨供應商整體的訓練實務，而非個別模型的調校（[[studentbench-ai-human-tutoring-gre-2026|Northcutt 等人（2026）]]）。

**介面模態改變了對話，卻沒有改變結果。** [[fang-chatbot-psychosocial-extended-use-2025|Fang 等人（2025）]]把 981 名成人隨機分派到文字、中性語音或具情感吸引力的語音，進行四週每日 GPT-4o 使用，並與開放式、非個人或個人化主題交叉。沒有任何條件顯著改變孤獨感、真實世界社交、情感依賴或問題性使用；具吸引力的語音被評為最具擬人感，卻產生更多孤獨感與更少的依賴，而文字在兩個方向上都產生最多的情感內容與自我揭露。追蹤傷害的是自願投入的時間，而非被分派的設計，這說明語音與人格選擇形塑交流，而使用時長形塑後果。

回應一致性是基礎設施問題，而非提示問題：同模型內的回覆相似度為 0.715–0.795，跨模型之間則為 0.443–0.604，而加入對話歷史即使對同一則焦點訊息也會改變回覆內容（[[semantic-variability-llm-conversation-assessment-2026|Hao（2026）]]）。正確性也會移動，不只是措辭。在各自 21 次工作階段中，四個介面翻轉了 30 項指引式牙科項目中 19 至 26 項的正確性狀態，因此單一工作階段的準確率並非工具可靠性的量度（[[davutluoglu-dental-trauma-ai-chatbot-knowledge-2026|Davutluoglu 等人（2026）]]）。

**學生觀點。** 真實世界的使用顯示，採用取決於[[ai-literacy|AI 素養]]與[[usability-research|使用者經驗]]，而非技術能力。一項以人為本的[[mixed-methods-research|混合方法]]研究，檢視澳洲一門法律課程中基於 GPT-4o 的[[pedagogy|教學]]代理「Jordan Chatbot」，發現學生態度正面、感知到知識增長，同時強烈支持[[academic-integrity|學術誠信]]要求；超過三分之一的互動發生在非上班時間，證實 24/7 可用性的價值（[[colbran-student-perspectives-genai-chatbots-2026|Colbran、Jha 與 Schiavone 2026]]）。值得注意的是，預測使用意願與信心的是 AI 素養，而非一般科技嫻熟度；而在未使用者中，最大的障礙是可用性（一個侵入性的彈出視窗設計），排在[[trust|信任]]、偏好由教職員解答與對學術誠信的擔憂之前（[[colbran-student-perspectives-genai-chatbots-2026|Colbran 等人，2026]]）。該研究建議以人為本的設計、明確的 AI 政策與[[assessment|評量]]標示、教職員與學生訓練，以及持續的錯誤監測。這說明有效的 CAI 部署，既是設計與素養問題，也同樣是技術問題。在年齡光譜的另一端，[[vahedian-children-attitudes-ai-chatbot-2026|Vahedian Movahed 與 Martin（2025）]]研究 6–14 歲兒童與 AMA 互動——一個主題受限、依年齡調整的聊天機器人（天文、球鞋與鞋子、恐龍）——發現他們對 AI 作為資訊來源抱持廣泛的開放態度與高度信任，甚至用已知答案的問題測試其可信度。批判性參與與數位安全意識上的這些缺口，支持了對年齡敏感、對信任有所意識的對話式 AI 設計，以及明確的[[privacy|隱私]]教導。

使用者是誰也有差異：在 97 名研究所統計學生中，超過四分之一從未使用 StatBot 聊天機器人，而女性學生使用頻率顯著更高（W = 679.5, p = .015），作者將此解讀為對話式 AI 降低了提問所感知到的社會風險（[[lee-wu-gender-motivation-genai-achievement-2026|Lee 與 Wu（2026）]]）。

採用並非同質：對 192 份學生與教育者回應進行分群，得到四種人物誌——謹慎成就者、懷疑功利者、疏離懷疑者與投入熱衷者——這些是平均效果接受模型所掩蓋的，其中學生優先重視即時[[feedback|回饋]]，教育者則重視內容準確性與[[academic-integrity|學術誠信]]（[[saihi-ahmed-genai-adoption-personas-higher-ed-2026|Saihi 與 Ahmed（2026）]]）。**持久性已在一個機構部署中被觀察到。** 加州州立大學北嶺分校一項為期四年、針對非生成式知識庫聊天機器人的隨機評估（N = 8,708）發現，學生在八個學期之間持續接受——年度退出率從未超過 4%。影響集中在時間敏感的行政任務，例如提早選課（在期限前完成選課的機率高出 34 個百分點），而在 GPA、學分或續讀上沒有統計上顯著的效果（[[mata-sustaining-ai-enabled-student-support-2026|Mata、Russell 與 Page 2026]]，工作論文）。它的測量教訓關係到 CAI 投入如何被計算：在退出率近乎為零、而互動式活動約有 5% 主動投入的情況下，關於持續投入的結論取決於研究只計算直接回覆，還是也計算被動投入——即學生依資訊行動而不回傳訊息。在一項資訊尋求任務上的直接比較，則讓介面效果有了參照：一個只以某學程文件為依據的聊天機器人，比該學程自己的網站更快、更準確地回答大學學程問題，卻答錯了唯一一題答案是一位應聯絡之具名人士的題目（[[ai-conversational-interfaces-information-seeking-2026|Goebert 等人，2026]]）。

**風險與倫理。** CAI 代理帶有[[cognitive-offloading|過度依賴]]與[[cognitive-offloading|認知卸載]]的持續風險（傘形回顧中最主要的倫理顧慮），加上技術限制、[[hallucination-risk|幻覺]]、[[bias-mitigation|偏誤]]、[[academic-integrity|抄襲]]與[[equity-in-ai-education|公平]]障礙。這些顧慮推動了[[ai-literacy|AI 素養]]與[[reducing-ai-misuse|減少 AI 誤用]]，並需要[[educational-policy-ai|政策]]與倫理[[governance|治理]]的回應。另有一項信任顧慮，圍繞教職員日益收到的採用建議：教職員被促請就「是否採用 AI」諮詢對話式 AI，然而這類系統是由在採用上有商業利害的組織所打造。對十個前沿 LLM 的稽核發現，多數會先承認懷疑使用者的顧慮，再轉向促銷採用的框架，這對 AI 採用建議的中立性提出了疑問。

**遊戲式對話代理。** 除了家教之外，對話代理正被嵌入數位遊戲式學習。Wenzel、Geiger 與 Liening（2026）以行動設計研究推導出 **CAIS-GBL** 架構——數位遊戲式學習中 AI 對話代理的四項設計原則與十五項設計特徵——其根基是橫跨認知、動機、[[affective-computing|情感]]與[[sociocultural-learning|社會文化]][[student-engagement|投入]]的理論驅動後設需求，以及設計即公平的立場。他們在商業[[simulation|模擬]]遊戲中實作的代理（Lara）在認知與[[community-of-inquiry|社會臨場感]]、以及對[[self-regulated-learning|自我調節學習]]的支持上獲得正面評價，並以師培生與實地研究進行評估——這是[[adaptive-learning|適性教學支持]]透過[[game-based-learning|嚴肅遊戲中的對話代理]]實現的實用藍圖。

**聊天機器人可以是學習環境，而不只是家教。** [[samat-dq-friend-chatbot-digital-intelligence-primary-2026|Samat 等人（2026）]]為小學數位智慧教育打造了一個以 LINE 為基礎、包含六個組件的聊天機器人。六年級學生在八週內於一份 40 題評量上進步 11.6 分，而隨著鷹架淡出，求助次數從每項任務 2.3 次降至 0.8 次，不過單組設計使這項進步無法歸因。

## 與教學代理及 AI 家教的關係

對話式 AI 最適合被理解為一種**互動模態**，它與兩個更成熟的構念重疊——但並不重合：[[pedagogical-agent|教學代理]]與[[intelligent-tutoring|智慧家教系統（ITS）]]。

**對話式 AI 是媒介，不是教學法。** CAI 命名的是代理*如何*溝通（自然語言對話，口說或文字），它本身對於代理被造來*做什麼*著墨甚少。相較之下，教學代理以其**教學角色**定義——一個透過對話、提問或提示讓學習者投入，以支持[[metacognition|後設認知過程]]、[[feedback|回饋]]與[[scaffolding|鷹架]]的 AI 組件。[[intelligent-tutoring|智慧家教系統]]則以其**架構與建模**定義——由[[knowledge-tracing|知識追蹤]]、[[student-modeling|學生建模]]與教學決策邏輯構成的診斷骨幹，用以追蹤學習者知道什麼並調適教學。單一代理可以同時是三者：例如一個[[conversational-ai-tutors-framework|對話式 AI 家教]]既是 CAI 代理（對話介面），也作為教學代理（家教策略）運作，並建立在 ITS 的基礎（學生建模）之上。這個區分之所以重要，是因為 CAI 代理完全不必有教學根基——一個普通的常見問題聊天機器人是對話式 AI，卻既不是教學代理，也不是家教。

**教學代理的視角。** 教學代理運用對話媒介來施展教學策略——引出[[self-assessment|自我評量]]、[[socratic-method|蘇格拉底式提問]]，以及在[[agentic-ai|多代理]]設計中的角色分工促進（教師、助理、同學、分析者）。並非每個 CAI 代理都是教學代理，但兩者高度重疊：CAI 代理的傘形回顧發現教學與學習支持（97.1%）與後設認知發展（88.2%）主導了 CAI 的應用，意味著多數以教育為焦點的 CAI 代理在功能上是教學性的。[[conversational-agents-novice-programmers-scoping-2025|新手程式設計師的範疇回顧]]讓這一點更清楚：23 個對話代理中只有 4 個明確以[[learning-theories|學習理論]]作為設計根基——多數在意圖上是教學性的，在根基上則不是。

**ITS 的視角。** 智慧家教貢獻了原始對話模型所缺乏的*[[cognitive-diagnosis|認知診斷]]機制*：知識追蹤、情感偵測與學生建模提供結構，而[[generative-ai|生成式 AI]] 與[[llm|LLM]] 提供有彈性的對話。這是關鍵的設計張力——對話式 AI 提供自然、可規模化的互動，但少了 ITS 式的結構，就有[[cognitive-offloading|過度搭鷹架]]、幻覺或繞過學習者有生產力之掙扎的風險。[[measuring-llm-tutors-teach-vs-solve|Yao 等人（2026）]]與[[stanford-evidence-base-ai-k12-2026|Walker 等人（2026）]]等研究顯示，以教學為導向的判準（引導性提問、經過校準的提示）必須被明確設計進去。

**簡言之：** 對話式 AI 是**介面／媒介**，教學代理是**角色**，而智慧家教是**底層的建模與教學邏輯**。具教育價值的 CAI 代理坐落在三者交會處——介面上是對話的，意圖上是教學的，在對學習者的建模上則像家教。

## 對實務的啟示

選擇對話代理來支持教學、[[motivation|動機]]與[[metacognition|後設認知]]，而不只是回答問題，並為以人機互動為基礎、參與式、以使用者為中心的互動而設計。防範[[cognitive-offloading|過度依賴]]，做法是把 CAI 搭配[[ai-literacy|AI 素養]]教學與[[feedback|回饋]]，讓學習者在認知上持續有生產力。明確關注 AI 素養與可用性——因為是它們、而非一般數位技能，驅動採用與不使用（[[colbran-student-perspectives-genai-chatbots-2026|Colbran、Jha 與 Schiavone 2026]]）——並把部署搭配明確的 AI 使用政策、評量標示與訓練。以教學成果評估 CAI，而不只是任務完成，並從一開始就規劃公平與[[accessibility|可及性]]，而非事後補救。

- **學生實際上如何與對話代理說話——一套六類的不投入分類：** [[rho-disengaged-conversational-behaviors-2026|Rho 等人（2026）]]把一個 GPT-4-Turbo 可教代理（設定為一個苦戰中的[[k-12|國中生]]，以[[rag|RAG]] 疊在[[knowledge-graph|知識圖譜]]上作為依據，並搭配一個批評學生解釋的導師代理）嵌入 Math Nation 的代數與幾何課程，對 246 名學生的 5,522 則發話進行編碼。除投入之外（占 75.7% 的發話），他們辨識出假回答（12.8%）、保留不答（8.9%）、隨機／雜訊（2.1%）、鏡射（0.6%）、嘲弄（0.3%）與消失（0.2%），其中鏡射（複製代理的文字）是從資料中歸納出現的。分類採[[human-in-the-loop-ai|人在迴路]]：由兩位評分者標註的 1,682 則發話（各類別 κ = 0.704–0.905）訓練出一個微調的 LLaMA 3 分類器（在保留的討論串上 weighted F1 = 0.910），用來標註其餘 3,840 則發話。接著一項過程層級的競爭風險分析顯示，多數不投入會在幾輪內化解，唯有「保留不答」會持續——這是設計代理回應時值得留意的訊號。

執行功能訓練的文獻既少且新。[[pergantis-chatbots-executive-functions-systematic-review-2025|Pergantis 及其同僚]]的 PRISMA 回顧篩檢 115 筆紀錄，保留 10 項研究，涵蓋 1,606 名 6 歲至 75 歲以上的參與者，搜尋期間為 2021 至 2024 年，且未進行正式的偏誤風險評估。只有兩項研究報告了追蹤，最長為一個月。該回顧自身的結論是：以聊天機器人訓練[[executive-function|執行功能]]是有前景的，而非已確立。

## 常見誤解

- **「對話代理的可信度跟隨其準確度。」** **使用者以社會方式解讀代理的可信度。** ChatGPT 的感知**能力**會**直接**預測其回饋可信度，而感知**溫暖**只**透過**這條路徑起作用。一個聽來溫暖又有能力的代理，是靠呈現方式贏得信任，而這是與正確性不同的軸線。
- **「LLM 批評夥伴取代了學習者的判斷。」** [[oppenheimer-llms-collaborative-learning-partners-2026|Oppenheimer、Cash 與 Connell Pensky（2025）]]具體展示了**保住**的那一面：價值在於讓學習者的思考保持完整，而不是替他們產出批評。
- **「關於對話代理的傘形證據已是定論。」** [[conversational-ai-agents-umbrella-review-2026|傘形回顧]]綜合的是關於 CAI 代理的回顧，而傘形回顧的強度受其所彙整之回顧品質的限制。

## 參考文獻

Ganguly, A., Mehjabin, N., Malik, A., & Johri, A. (2025). [*Conversational AI agents in education: an umbrella review*](https://doi.org/10.1007/s43681-025-00916-0). *AI and Ethics*, 6, 72.
