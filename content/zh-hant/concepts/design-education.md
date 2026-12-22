---
title: 設計教育
created: "2026-12-09T04:35:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/design-education"
source_updated: "2026-12-18T09:44:42-05:00"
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
foundations: [ai-literacy, design-thinking]
pedagogy: [creativity, professional-training]
technology: [generative-ai]
assessment: [assessment-validity]
discipline: [design education]
audience: [instructors, instructional designers, curriculum designers, faculty developers]
level: [higher ed]
confidence: high
connected_concepts: [design-thinking, creativity, generative-ai, ai-literacy, higher-ed, arts-and-media-education, engineering-education, professional-training, assessment-validity, assessment, cognitive-offloading, critical-thinking, scaffolding, desirable-difficulties, human-in-the-loop-ai, curriculum-design, teacher-role, equity-in-ai-education, discipline-specific-aied, regulation]
connected_articles: [ai-agents-constructive-conflict-design-education-2026, ai-mediated-cognitive-divergence-2026, ai-interior-design-malaysia-2026, genai-architecture-education, genai-architectural-design-studios, genai-usage-design-students-survey, project-based-digital-storytelling-art-design-2026, t2i-competence-paradox-2026, same-ai-different-pathways, yasar-llms-iterative-pedagogical-design-2026, rana-genai-design-thinking-2025, critsly-design-education-ai-critique-2026, caeai-genai-architectural-design-creative-self-efficacy-2026, human-ai-collaboration-design-education-rubric-2026, wang-ai-disruption-design-innovation-competence-2026, chu-design-students-ai-agent-tam-ttf-2026, han-prompt-literacy-ai-dependence-design-2026, mokryn-ai-anchor-synthetic-stakeholders-2026, tang-leong-cultural-analysis-workflow-design-quality-2026, gong-task-augmentation-design-learning-2026, mohamed-graphic-design-education-genai-adaptive-curriculum-2026, seghier-ai-academic-integrity-architectural-education-2026, zhao-use-artificial-intelligence-technologies-fashion-2026, hou-nostalgia-driven-empowered-tripartite-efficacy-2026, sandhaus-design-intention-ai-saturated-work-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **設計教育** —— 在工作室導向學科中對設計師的專業養成：產品、服務、互動、室內與建築設計，透過迭代的專題工作來教，而被評量的對象既是成品本身，也同樣是成品背後的歷程。它的區別特徵有三：以工作室與評論作為學習場域；以可見的歷程證據（草圖、中間模型、迭代）作為學習的主要指標；以及一個事實——[[generative-ai|生成式 AI]] 如今讓學生被打分的那份打磨成品變得廉價。這使設計教育成為[[creativity|創造力]]、[[design-thinking|設計思考]]、[[assessment-validity|評量效度]]與[[professional-training|專業養成]]的檢驗案例。

## 值得思考的問題
- 如果工作室再也無法從完成的成品讀出學習，什麼該取代可見歷程作為證據——必交的歷程作品、[[oral-assessment|口試]]，還是某種能撐過 140 人規模的東西？
- 在一項實驗中，未獲支持的新手在對抗式代理提出利害關係人的反對意見之前，連一個想法都不曾修訂。設計教學應該刻意製造摩擦嗎——而有益的困難又在哪裡結束？
- 按這個說法，設計師的角色從產出形體，轉為判斷機器生成什麼。若是如此，[[curriculum-design|課程]]裡什麼該排在前面：手工技藝，還是對模型產出的批判性評估？
- 如果一個 [[llm|LLM]] 能近似講師、同儕與補助審查者對同一張海報的閱讀，那人類評論者還剩下什麼？
- 使用 GenAI 加 XR 流程的團隊，事後對自身設計能力報告了*更低*的信心，而盲評評審給他們簡報的評分並不優於對照組。在下結論說工具傷害了學習之前，你需要知道什麼——又是什麼會讓你無論如何都下這個結論？

## 引言
設計教育比[[arts-and-media-education|藝術、設計與媒體教育]]更窄，後者把工作室與表演學科合在一起——建築、音樂、視覺藝術、媒體與[[storytelling-in-education|數位說故事]]。它的主題是專業設計學科及其養成管道：[[eportfolio|作品集評量]]、認證期待、[[career-development-and-readiness|就業力]]，以及一種吸納生成式工具的速度快過其課程調整速度的實務文化。

它也與[[design-thinking|設計思考]]不同，後者是一種以人為中心的[[problem-solving|問題解決]]方法，在商業、教育與法律領域被當作可遷移的技能來教。在設計教育裡，歷程不是套用到某個學科上的方法；它本身就是學科，而工作室就是它被教導、被督導與被評量的地方。[[engineering-education|工程教育]]是最接近的專業鄰居——同樣以設計為重、同樣對實務負責——但工程評量立基於可計算的成品與公共安全責任，而設計的評量則立基於評論，以及生成式工具能夠明顯模擬的歷程證據。

## AI 如何出現在設計教育中
- **AI 是構想資源，其特徵風險是固著。** [[genai-architectural-design-studios|Gül 等人（2026）]] 在一項縱貫工作室研究中建構 GAI-A 平台，發現兩種有生產力的用法：GenAI 作為早期構想階段的視覺刺激，以及在開發階段作為解空間的組合式擴展器。他們主張，問題在於能力而非取用——沒有刻意閱讀模型的辨識力，豐沛的產出會造成[[design-thinking|設計固著]]與美學鎖定——這把[[teacher-role|教師角色]]從傳授技藝，移向指導學生何時、以及為何要把創意探索委派出去。

- **一個[[discipline-specific-aied|學科特定]]的在地工具擴大了搜尋空間，也拉平了參與。** [[genai-architecture-education|Kapsalis（2026）]] 在 Derby 主持兩場各八位建築系學生的焦點團體，進行 90 分鐘的在地執行 ComfyUI 流程工作坊。創造力分數最高的是構想生成（4.5）與實驗（4.2），在精煉決策上較低（3.7），而包容性題項落在 3.8–4.1，並與「無論先前是否使用過 AI 都能跟上」相關（ρ = .81）。工作坊中獲得的信心沒有轉移——在專業上使用這些技能的信心為 2.6，作者稱這是課程層級的問題。

- **未獲支持的新手不會修訂；對抗式代理改變了這點。** [[ai-agents-constructive-conflict-design-education-2026|Han & Martelaro（2026）]] 以 45 位新手互動設計師進行一項公民通報網站的組間實驗。他們的自我反思組從未修訂或刪除任何一個想法；與代理互動的學生做了約 3.6 倍的修改，觸及了其他組漏掉的[[stakeholders|利害關係人]]顧慮（[[accessibility|無障礙]]、[[privacy|隱私]]、對自動化的抗拒），並產出更強的提案。代理被評為有貢獻（M = 5.33），但有一位參與者覺得自己「在每個層面」都被批評，而作者堅持模擬的反對意見不能取代與真實公眾的接觸。
- **順序決定合成利害關係人是框定還是確認。** 先訪談 AI 模擬利害關係人、再接觸真人的團隊，把它當成暫時的框架；先從真人開始的團隊，只把它用來驗證（[[mokryn-ai-anchor-synthetic-stakeholders-2026|Mokryn 等人，2026]]）。

- **結構化流程讓作者身分在大規模下留在學生手上。** [[project-based-digital-storytelling-art-design-2026|Tian 等人（2026）]] 研究一門 15 週的敘事專題總整課程，426 位大學部學生與 48 位導師（約 1:9）把在地文化資產轉譯成[[multimodal|多模態]]敘事。專家對 92 件作品的評分以新穎性最強（M = 4.21），完整性最弱（M = 3.68）——想法比整合來得容易。31 位學生子群的創造性思考分數從 77.23 升到 94.68（d = 0.82）。AI 負責整理資訊與編輯；學生保留題材選擇、詮釋與最後決定，並有 31 件作品被區域文化與觀光局採用。

- **採用頻繁、在流程中分布不均，且帶著懷疑。** [[genai-usage-design-students-survey|Broadbent 等人（2026）]] 調查 280 位米蘭理工大學設計系學生，並閱讀 100 份碩士班 AI 使用日誌：71% 每天或每週使用 GenAI，65% 不信任它，85% 修改過它的產出。使用集中在研究與寫作——編輯寫作 77.5%、尋找資訊 74.5%、腦力激盪 68.0%——整份作業層級的使用罕見（18.6%）。擁有感大致保住：31% 報告失去擁有感或創意能動性，而只有原型生成與此顯著相關。規劃與詮釋一手研究仍留在學生手上，作者把這讀成學生可能不把研究算進創意歷程的證據。

- **意圖受態度把關，並由任務契合度形塑。** 一項針對中國[[higher-ed|大學]] 405 位設計研究所學生的調查，以整合的[[technology-acceptance-model|TAM]]—任務—科技契合架構建模意圖（[[chu-design-students-ai-agent-tam-ttf-2026|Chu & Liu（2026）]]）。態度是意圖的必要條件（d = 0.132, p < 0.001），態度量表須達到 22.1%，意圖才達到 80%。契合度對態度的路徑係數為 β = 0.224，與感知有用性（0.376）及易用性（0.185）並列。工作室任務的特性對契合度影響最大（β = 0.322），這正是前面幾點質性描述的實測形式：學生判斷的是工具是否契合眼前的工作。感知愉悅提升了易用性但未提升有用性（β = −0.033, p = 0.483），而模型解釋了意圖的 R² = 0.150。

- **依賴類型決定提示能力是否變成投入。** [[han-prompt-literacy-ai-dependence-design-2026|Han 與 Cao（2026）]] 調查 40 個原班級的 829 位設計系學生：自陳提示素養預測[[student-engagement|學習投入]]（β = 0.539），而投入預測[[self-efficacy|創造性自我效能]]（0.618）比預測創造性個人認同（0.474）更強。素養與投入的連結只在認知依賴下減弱（B = −0.155），簡單斜率為 0.607 與 0.297；功能依賴（p = 0.396）與情緒依賴（p = 0.941）不具調節作用。

- **淨效果是分歧而非提升。** [[ai-mediated-cognitive-divergence-2026|Crolla、Xia 與 Jiang（2026）]] 依循某個建成環境學院的 24 次訪談與 32 位教師調查，描述*認知分歧*：AI 放大先前的差異，讓較強的學生延伸推理，較弱的學生則把形成性工作委派出去，在不理解的情況下產出連貫成品——一種「能力的假象」，在提問之下就崩塌。在一個把可見歷程當作學習主要證據的領域，歷程可見度的喪失，加上作為[[desirable-difficulties|合意困難]]之摩擦階段的侵蝕，使之更加嚴重。教師的正面態度與[[pedagogy|教學]]相關性同步（β = 0.534, p = .004），而非與年資同步，且教師的緩解措施無法擴展到工作室規模之外——這支持把歷程證據的要求制度化。限制：單一機構、n = 32、教師感知。

**學生對 AI 的擔憂不全是對產出品質的擔憂。** Gong 與 Huang（2026）調查 290 位設計系學生對最近一項 GenAI 協助課程任務的看法，區分了 AI 產出的不確定性與對反覆實踐——素描、評論、修訂——正被壓縮的擔憂。實踐擔憂與設計身分威脅的關聯，比產出不確定性強三倍以上，而探索的熱情常與它並存（[[gong-task-augmentation-design-learning-2026|Gong 與 Huang，2026]]）。這項區分把風險定位在工作室存在所要產出的形成性工作，而不只是工具的信度。

- **對顛覆的意識並不只是令人洩氣。** 在 568 位中國設計系學生中，意識到 AI 可能取代部分設計工作，與自評創新能力呈正向關聯（β = 0.375），經由促進焦點路徑 0.0929 與預防焦點路徑 -0.0884，兩者幾乎彼此抵消（[[wang-ai-disruption-design-innovation-competence-2026|Wang 等人（2026）]]）。每一項測量都來自單一波的[[self-report-measures|自陳]]。

- **不同學科有不同的行為回報。** [[same-ai-different-pathways|Shen（2026）]] 比較 221 位設計系學生與 222 位商管系學生，發現[[ai-literacy|AI 素養]]同時預測[[prompt-engineering|提示]]熟練度與驗證行為（p < .001）。驗證直接預測設計組的任務品質，以及在商管組的校準準確度——開放式構想對照稽核式分析標準——而驗證發揮了[[metacognition|後設認知]]防護作用，抵抗[[cognitive-offloading|認知卸載]]。

- **當[[rubrics|評分規準]]居中時，工作室判斷可以被近似。** [[yasar-llms-iterative-pedagogical-design-2026|Yaşar 等人（2026）]] 透過反覆精煉規準描述，把 LLM 與人類對 80 張設計海報的一致率從 54.75% 提升到 81.25%；講師、同儕審查者與補助審查者的提示，對同一份作品產生了知識論上不同的[[feedback|回饋]]。作者把評分規準視為教學意圖與機器推論之間可修訂的介面，保留[[human-in-the-loop-ai|人類監督]]以對抗幻覺的理由說明。

- **學生會協商工具，而不是單純接受。** [[t2i-competence-paradox-2026|Liu、Meng 與 Zhang（2026）]] 調查 417 位藝術與設計系學生：績效期望、社會影響、新奇價值與創造能力預測使用文字轉圖像工具的意圖，而努力期望呈負向預測，被讀成以捷徑為導向的課程作業使用。他們的「能力悖論」是：創造能力支持意圖，卻隨著學生權衡作者身分與技能保存而預測更選擇性的使用——這是把歷程當作評量對象之工作室裡的[[assessment-validity|評量效度]]問題。[[rana-genai-design-thinking-2025|Rana 等人（2025）]] 從一門 12 週[[design-thinking|設計思考]]課程的 112 份反思得到相容的結論：益處居主導（86% 正向情緒），[[ethics|倫理]]顧慮驅動 62% 的負向情緒，而鷹架式的整合讓學生從懷疑轉向 72% 的正向取向。
- **GenAI 可以協助工作流程，同時削弱創造性自我信念。** 在一項 36 位學生的建築設計實驗中，DALL-E 3 流程在評定表現與[[cognitive-load-theory|認知負荷]]上與先例搜尋相當，然而整體創造性[[self-efficacy|自我效能]]下降（DiD = −0.543），而任務特定信心維持（[[caeai-genai-architectural-design-creative-self-efficacy-2026|Xiao 等人，2026]]）。

- **AI 評論可以綁定於作品，而非綁定於提示。** [[critsly-design-education-ai-critique-2026|Kadir（2026）]] 把工作室回饋導引為一個共享的設計、筆記與標記看板及五項界定明確的活動；該研究報告的是模擬的準備度（109 個標籤中 78% 達到分析層級以上），而非[[learning-gains|學習成果]]。
- **流程規準可以讓 AI 驗證成為被評分的對象。** [[human-ai-collaboration-design-education-rubric-2026|Orhon 等人（2026）]] 提出 Merit Report，一套四項規準的評分規準（有紀錄的策展意志 20%、構築轉譯 20%、規則式技術驗證 40%、同儕稽核 20%），評的是學生有紀錄的 AI 驗證流程，而不是成品的打磨程度，並由他們稱為 AI-Validation Knowledge 的[[tpack|TPACK]]延伸所支撐。
- **兩階段的配分與其自身理據相左。** 一門十週的[[undergraduate-education|大學部]]設計溝通模組，用六週進行佔模組成績 70% 的個人探索，接著用四週進行佔 30% 的團隊整合，每個階段都以一份書面[[reflection|反思]]收尾；48 位學生參與。自陳的圖像生成使用率從第 1 週 74% 的新使用者，變為第 10 週 41% 的固定使用者。沒有測量任何設計技能、專案成績或對照組，因此[[assessment-validity|評量效度]]的問題就在分數落在哪裡：這個架構所圍繞的協作、批判反思階段，只佔較小的一半（[[huang-dual-phase-design-learning-generative-ai-2026|Huang 等人，2026]]）。

- **把文化分析耦合到提示，提升了被評定的品質，但整套做法與來源限制了這項主張。** [[tang-leong-cultural-analysis-workflow-design-quality-2026|Tang 與 Leong（2026）]]在一門文化創意設計課程中比較 Material–Behavior–Spirit 卡片流程與自由提示；八位盲評評審依十一項規準評定來自 170 位學生的 199 份提交，共 1,082 次評分，有支持提交的作品在七分量表上平均為 4.37，對照為 3.64。0.73 分的差距（CR1 95% CI [0.34, 1.12]）出現在全部十項次要規準上，但該規準表現為單一構面：各規準的相關為 r = .77，一個成分承載了 79.0% 的變異量，因此評審記錄的是整體印象。分配以原班級為單位，且只有 42.9% 的有支持提交能追溯到有紀錄的生成工作階段，因此這支持的是作為整體做法的流程，而未把效果定位在提示耦合上。

## 生成式 AI 下的工作室與評論
生成式工具透過一套既有的儀式抵達這些學科：作品公開製作、以未完成狀態展示，並被批評。資料顯示的是，AI 最可靠地改變那個流程的*中段*，而對*兩端*改變最少。在 GenARch 研究中，[[genai-xr-architectural-design-education-2026|Xiao 等人（2026）]] 把 GenAI 加多使用者 XR 流程放進真實的大學部建築設計工作室，發現一種互補的分工：[[generative-ai|生成式 AI]] 把想法外化，讓團隊有具體的東西可以指、可以比較、可以爭論，而 XR 支持評估，讓學生能以完整尺度判斷比例、鄰接、採光與基地脈絡。

工具在流程兩端都顯得笨拙。一開始，團隊還沒有任何想法可以編碼進提示；到了後期，較豐富的概念讓[[prompt-engineering|提示]]更容易，卻提高了對遵循限制的期待，而當精度重要時，學生又回到 SketchUp 與 Revit。他們報告了尺寸保真度的失敗——「我請它做一面 10 英尺的 3D 模型牆，它並不是 10 英尺」——素材延遲從數秒到數分鐘，以及當團隊成員看著模型的不同部位時，共享注意力會漂移。給每位參與者一副頭戴裝置，本身並不會產生[[collaborative-learning|協調的協作]]。

工作室的問責確實移動了。在一項關於設計工作室中生成式模型的[[longitudinal-research|縱貫]]研究中，[[genai-architectural-design-studios|Gül 等人（2026）]] 區分把 GenAI 當作早期構想的視覺刺激，以及在開發階段擴展解空間的組合式用法，並把[[pedagogy|教學]]問題定位在能力而非取用：沒有區辨模型並刻意使用它們的辨識力，豐沛的產出會造成[[design-thinking|設計固著]]與美學鎖定。他們的結論把[[teacher-role|講師的角色]]從傳授技藝，移向指導學生何時、如何、以及為何要把創意探索委派出去。

競賽是與工作室不同的工具，差別在於它能證明什麼。2025 年 1 月，利物浦建築學院的 20 位學生，在三天內接下 45、75 與 90 分鐘的三份題目，從第一個提示到被排名並展出的作品；作者把難度歸因於時鐘與題目，而非模型。一個獎項、一個新奇工具、三個密集的日子與一個自我選擇的參與群體，各自都足以解釋那股熱情，因此這個形式所提出的[[assessment-validity|評量效度]]問題，與其說是教學問題，不如說同樣是評量問題：它在限制下產出作品，卻沒有顯示這些限制教會了什麼（[[medel-vera-generative-ai-architectural-pedagogy-competition-2026|Medel-Vera 與 Britton，2026]]）。

## 專業養成與法規
這裡的評量問題與專業問題不可分。[[ai-interior-design-malaysia-2026|Syed Abdul Rahman（2026）]] 描述馬來西亞室內設計師從初級形體生成者，轉向機器產出的批判性中介者與策展人，[[visualization|視覺化]]平台壓縮了時程，而生成的方案仍缺乏文化特定性、氣候回應性與可靠的施工可行性。其課程建議是排序而非替代——CAD/BIM、構造知識與人因先於生成式探索，並獎勵[[critical-thinking|批判性思考]]與倫理反思的評分準則。專業端仍未解決：室內設計的[[regulation|法規]]比建築更不正式，留下揭露、演算法錯誤的問責，以及初入職涯實務者的[[deskilling|技能退化]]等未解問題。該分析以文件為基礎，且僅限單一國家。

## 實務意涵
- 講師可以要求素描、中間模型與修訂歷程等歷程證據作為成績的一部分，使打磨過的成品不能代替學習。

- 評量設計者可以依明確規準評分有紀錄的驗證流程，而不是最終物件的光澤，使驗證成為被評量的能力。

- 計畫主持人可以把構造知識、人因與手工技藝排在生成式探索之前，把生成的方案保留給工作室的後期階段。

- 講師可以在接觸真實公眾前先部署模擬的利害關係人作為暫時框架，同時把真實參與保留為問責的來源。

- 教師發展者可以培訓工作室教師謹慎使用對抗式評論，因為未獲支持的新手可能永遠不修訂，而有些學生會把回推視為人身批評。

- 研究者可以把信心測量與學生作品的盲評配對，因為提高對工具信心的課程不會自動改善被評定的表現。

## 常見誤解
- **「設計工作室裡的 AI 主要是一種寫作輔助。」** 一項涵蓋**280 位米蘭理工大學設計系學生**與**100 份碩士班 AI 使用日誌**的調查發現，使用集中在研究與寫作——**編輯寫作 77.5%、尋找資訊 74.5%、腦力激盪 68.0%**——而**整份作業層級的使用罕見，為 18.6%**。模式是對各部分的擴增，不是對整體的取代，而數字顯示了實際實務落在何處。
- **「設計系學生是熱情的採用者。」** 同一群體顯示**71% 每天或每週使用 GenAI、65% 不信任它，而 85% 修改它的產出**。頻繁使用與低度[[trust|信任]]並存，因此一個以信任為價值前提的工具，誤讀了使用者。
- **「GenAI 在整個設計流程中普遍有幫助。」** 在一項縱貫工作室研究中建構的 GAI-A 平台發現**只有兩種有生產力的用法**：GenAI 作為早期構想的視覺刺激，以及在**開發階段作為解空間的組合式擴展器**。有用性是階段特定的。
- **「創造力增益太分散，無法測量。」** 在一個**31 位學生的子群**中，創造性思考分數從**77.23 升到 94.68（d = 0.82）**。這項增益是可測量的，且被限定在一個子群，這才是這項主張誠實的形式。
