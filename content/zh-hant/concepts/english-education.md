---
title: 英語教育
created: "2026-12-09T04:04:59-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/english-education"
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
technology: [generative-ai]
assessment: [ai-feedback-quality, automated-assessment, academic-integrity]
ethics: [equity-in-ai-education]
discipline: [english education, language learning, writing education]
level: [higher ed, k 12]
confidence: high
connected_faqs: [ai-support-reading-comprehension]
connected_resources: [teacher-dev]
connected_concepts: [language-learning, writing-education, reading-education, multilingual-learning, higher-ed, k-12, generative-ai, llm, automated-assessment, ai-feedback-quality, feedback-literacy, equity-in-ai-education, bias-mitigation, academic-integrity, discipline-specific-aied]
connected_articles: [alharbi-ethical-genai-eap-2026, feedback-literacy-scripts-eap-writing, genai-differentiated-eap-reading-materials-2026, tact-pedagogically-adaptive-esl-tutoring, sutama-chatgpt-eportfolio-speaking-2026, irwin-muller-efl-peer-feedback-literacy, ai-vs-human-assessment-efl-tpck-2026, acceptance-ai-english-tools-2026, ai-tools-arab-english-classrooms, self-referential-l2-writing-llm-assessment, ai-interlocutor-l2-spoken-dialogue, genai-linguistic-diversity-academic-writing, governing-unseen-ai-literacy-language-teachers-2026, structural-silence-underrepresented-language-ai-2026, liu-emerging-tech-tefl-review-2026, bird-multimodal-educational-literature-2026, li-language-educators-genai-review-2026, zhao-ji-appraisal-human-ai-revisions-2026, ai-limitations-efl-higher-education-review-2026, minnillo-pairr-adult-esl-self-regulation-2026, huang-trust-emotions-agency-ai-language-2026, jabeen-nlp-technical-english-2026]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **英語教育** —— 將 AI 應用於英語的[[teacher-role|教學]]與學習，尤其是**學術英語（EAP）**，以及更廣義的英語教學（EFL／ESL／L2）。這是[[discipline-specific-aied|學科特定]]的 [[ai-education|AIEd]] 分支，既不同於一般的[[language-learning|語言學習]]（任何語言的第二語言／外語習得），也不同於[[writing-education|寫作教育]]（把寫作視為通用技能）：它以英語作為目標語言與學術語域為核心，並有其標誌性教學法——溝通能力、文類導向的學術寫作、矯正性回饋，以及學術語域的讀寫——這些教學法形塑了 AI 如何被設計、使用與評估。

## 值得思考的問題

- 英語是大型語言模型處理得最好的語言。這讓英語[[learners|學習者]]在學術寫作上獲得強大的鷹架——但它是否也可能悄悄鞏固一種對標準學術英語的偏誤，從而邊緣化[[multilingual-learning|多語]]與世界英語寫作者？你認為哪一種結果占上風？
- 學術英語（EAP）以文類導向的學術寫作、矯正性回饋與學術語域為核心，這不同於一般語言學習或一般寫作教學。為什麼學術英語的特定語域會改變 AI 工具需要做的事，使其不同於通用的寫作支援？
- 如果你用來修訂英文的 AI，本身最擅長的正是你想掌握的那套「標準學術英語」，它在什麼時候幫上忙，又在什麼時候把你自己的聲音或方言壓平？你會如何分辨兩者的差別？
- 自動化回饋與 AI 家教在英語寫作與口說教學中日益普遍。關於溝通能力、語域與讀者意識，AI 回饋可能漏掉哪些人類教師或同儕會察覺的東西？

## 引言

英語是受 AI 影響最深的學科分支之一，因為[[llm|大型語言模型]]以英語為主：它們最擅長生成、修訂與評估英文文本，而這正是 EAP 與 EFL／ESL 教學的核心。這種英語優勢形成一種獨特的雙面性——一方面是學術英語的強大[[scaffolding|鷹架]]，另一方面是對標準學術英語的牢固偏誤，可能邊緣化多語學習者。

## 範圍與焦點

這個概念整理**英語教育**中的 AI [[research-methods-aied|研究]]——語言學習中以英語為目標語言的部分（包括 EFL／ESL／L2 情境），以及學術英語語域（EAP）。核心主題：

- **學術英語（EAP）：** 針對高等教育寫作、閱讀與回饋中所使用的文類導向、學科特定英語提供 AI 支援——這不同於一般寫作教學。
- **英語教學（EFL／ESL／L2）：** 為學習英語的學習者提供的[[intelligent-tutoring|AI 家教]]、對話對象與[[feedback|回饋]]工具。
- **英語特定的[[assessment|評量]]：** 對英語寫作與口說的自動化評估與回饋，包括 EAP 寫作修訂與 L2 寫作評量。
- **閱讀與文學[[reading-education|可讀性]]：** [[bird-multimodal-educational-literature-2026|Bird（2026）]]結合 transformer 文本分類與計算語言學特徵，依英國 Key Stage 對英語文學作品分類，F1 達到 0.996——這是文類導向 EAP 閱讀支援與閱讀程度對齊的可規模化、資料驅動補充。
- **語言公平：** AI 的英語主導地位，與多語及世界英語寫作者需求之間的張力。

## 英語教育與語言學習有何不同

[[language-learning|語言學習]]是更上位的框架，涵蓋任何第二語言／外語的習得——口說、書寫與讀寫能力——途徑包括 AI 對話對象、發音工具與會話練習。英語教育是其中**以英語為特定對象**的案例，而在英語教育之內，EAP 又是**以特定語域為對象**的案例：

| 向度 | [[language-learning|語言學習]] | **英語教育** |
|-----------|----------------------|-----------------------------------|
| 目標語言 | 任何 L2（法語、西班牙語、日語……） | 專指英語 |
| 焦點 | 一般的 L2 習得：[[speech-and-voice-technologies|口語對話]]、發音、讀寫能力 | 以英語為目標語言，加上學術英語語域 |
| 標誌性情境 | 會話、發音、一般流利度 | **EAP**：學術寫作、閱讀、回饋、文類 |
| 代表性 AI | L2 對話對象、[[speech-and-voice-technologies|發音回饋]]、機器人輔助 L2 | EAP 寫作工具、EFL 同儕回饋、英語學術寫作評量 |

兩者高度重疊（多數英語學習同時也是 L2 習得），但英語教育把英語作為目標語言與學術語域推到前景——例如[[alharbi-ethical-genai-eap-2026|EAP 中的倫理 GenAI 整合]]、[[feedback-literacy-scripts-eap-writing|GenAI 的 EAP 寫作修訂]]與[[genai-differentiated-eap-reading-materials-2026|EAP 閱讀材料改編]]，都具有一般語言學習研究沒有的 EAP 特定性。

## 英語教育與寫作教育有何不同

[[writing-education|寫作教育]]關注寫作作為通用的認知與修辭技能——橫跨所有語言與學科，從[[composition|作文]]到學術誠信。英語教育則專注於**英語**，並在 EAP 之內專注於**學術語域**：

| 向度 | [[writing-education|寫作教育]] | **英語教育** |
|-----------|----------------------|-----------------------------------|
| 範圍 | 一般的寫作（任何語言、任何文類） | 以英語為目標語言，加上學術英語語域 |
| 標誌性關切 | 作文、修訂、[[agency|能動性]]、作者身分 | EAP 文類、學術語域、L2／EFL 寫作、英語的[[feedback-literacy|回饋素養]] |
| 評量角度 | [[automated-essay-scoring|自動作文評分]]、廣義的寫作回饋 | 英語特定的評量（EAP 寫作、EFL [[peer-assessment|同儕回饋]]、L2 寫作評量） |
| 公平角度 | 寫作回饋中的偏誤 | 偏誤，加上英語主導與多語之間的張力（世界英語） |

許多寫作教育文章以英語為先（例如[[marked-pedagogies-linguistic-bias-writing-feedback|Marked Pedagogies]]），但它們被框定為一般寫作研究；英語教育則把**以英語為目標**與**學術英語**這兩個向度重新置於中心，而通用寫作與通用語言學習頁面往往低估了它們。

## 本叢集的文章

- **EAP 特定：** [[alharbi-ethical-genai-eap-2026|EAP 中的倫理 GenAI 整合]]、[[feedback-literacy-scripts-eap-writing|GenAI 的 EAP 寫作修訂]]、[[genai-differentiated-eap-reading-materials-2026|EAP 閱讀材料改編]]。
- **EFL／ESL／L2：** [[tact-pedagogically-adaptive-esl-tutoring|TACT 的 ESL 家教]]、[[sutama-chatgpt-eportfolio-speaking-2026|ChatGPT 與 EFL 電子學習歷程檔的口說]]、[[irwin-muller-efl-peer-feedback-literacy|EFL 同儕回饋素養]]、[[ai-vs-human-assessment-efl-tpck-2026|AI 與人類的 EFL 評量]]、[[acceptance-ai-english-tools-2026|英語 AI 工具的接受度]]、[[ai-tools-arab-english-classrooms|阿拉伯英語課堂中的 AI]]、[[zhao-ji-appraisal-human-ai-revisions-2026|EFL 議論文的同儕與 AI 修訂之評價分析]]。
- **L2 英語寫作與評量：** [[self-referential-l2-writing-llm-assessment|自指式的 L2 寫作評量]]、[[ai-interlocutor-l2-spoken-dialogue|L2 口語對話的對話對象]]。
- **語言公平／世界英語：** [[genai-linguistic-diversity-academic-writing|GenAI 與學術寫作中的語言多樣性]]、[[governing-unseen-ai-literacy-language-teachers-2026|語言教師的 AI 素養]]、[[structural-silence-underrepresented-language-ai-2026|AI 基礎設施中被忽略的語言]]。

**成人 ESL 回饋可以是混合式，而不只是 AI 單一來源。** 在六個社區學院 ESL 班級中，Minnillo（2026）發現，一個把同儕回應、AI 寫作回饋與結構化反思配對的循環，相較於一般教學提升了對 AI 回饋的欣賞，而自陳的 AI 知識則未改變（[[minnillo-pairr-adult-esl-self-regulation-2026|Minnillo（2026）]]）。同儕回應留在循環之中，學生常用 AI 評論來填補他們在自覺同儕回饋中看到的缺口。

## 為何重要

AI 的英語主導地位是這個分支的定義性特徵。由於模型在英語、尤其是標準學術英語上最強，英語教育既獲得不成比例的好處（強大的 EAP 鷹架），也承擔獨特的風險（單語偏誤、對世界英語與多語寫作者的歧視）。此處的研究連結到[[equity-in-ai-education|公平]]、[[bias-mitigation|偏誤緩解]]、[[automated-assessment|自動化評量]]、[[ai-feedback-quality|AI 回饋品質]]與[[academic-integrity|學術誠信]]。

一項以 Scopus 為基礎、涵蓋 54 項 EFL 研究的綜合，把該領域最常被報告的[[limitations-in-aied-research|限制]]定位在學習者的[[agency|自主性]]：27 項研究（50%）出現對 AI 的[[cognitive-offloading|過度依賴]]，25 項（46%）出現[[critical-thinking|批判性思考]]減弱，而最突出的技術問題是 AI 產出不可靠，出現在 22 項（41%）之中（[[ai-limitations-efl-higher-education-review-2026|Espinoza-Celi & Vargas-Saritama（2026）]]）。

信任與情緒也位於那份自主性的上游。在 732 位中國 EFL 翻譯學習者中，對 AI 輔助回饋的信任，比享受或焦慮更能預測學習者自主性與知覺控制（[[huang-trust-emotions-agency-ai-language-2026|Huang 與 Pan，2026]]）。這項發現限定了過度依賴的圖像：該領域所報告被侵蝕的自主性，也是學習者對其所收到的回饋與評量的信任之結果。

## 對實務的意涵

- **刻意利用 AI 在學術英語上的優勢。** 由於模型在英語與標準學術英語上最強，EAP 講師可將 AI 用於文類導向寫作、閱讀材料差異化（[[genai-differentiated-eap-reading-materials-2026|EAP 材料]]）與修訂回饋——但應把 AI 定位為起草／回饋夥伴，而不是答案產生器。
- **守住學術英語語域與[[feedback-literacy|回饋素養]]。** [[feedback-literacy-scripts-eap-writing|EAP 寫作修訂]]顯示，回饋的生產力取決於學習者的回饋素養——教學生如何詮釋、判斷並據以行動，並以第二評分者的機制檢查 AI 品質。
- **留意英語主導帶來的公平張力。** 模型偏袒標準學術英語，邊緣化世界英語與多語寫作者（[[genai-linguistic-diversity-academic-writing|世界英語]]、[[marked-pedagogies-linguistic-bias-writing-feedback|Marked Pedagogies]]）——稽核回饋中的單語偏誤與被壓低的期待。
- **以合乎倫理的方式把 AI 整合進 EAP。** [[alharbi-ethical-genai-eap-2026|EAP 中的倫理 GenAI]]主張，[[higher-ed|高等教育]]英語教學中的使用應透明、負責，並守住學術誠信。
- **預期審慎、以備課為先的採用模式。** 一項[[li-language-educators-genai-review-2026|涵蓋 23 項研究的系統性回顧]]（Li 等人，2026）發現，語言教育者最看重[[generative-ai|GenAI]]在幕後備課上的價值——備課規劃、教材製作與寫作支援／回饋——但對直接進到課堂使用仍遲疑，主要顧慮集中在[[academic-integrity|學術誠信]]（抄襲與[[assessment-validity|評量效度]]）。採用的形塑因素包括專業身分、[[pedagogy|教學]]、技術、[[governance|機構]]與誠信，而能力落差對應 episteme（理解 AI 的能力與限制）、techne（[[prompt-engineering|提示工程]]、AI 增強的任務與評量設計、偵測 AI 生成文本）與 phronesis（[[ethics|倫理]]判斷、偏誤與[[privacy|隱私]]處理）——因此 EAP／EFL 講師應刻意建立這些能力，並規劃「先後端、再課堂」的推動順序。
- **依程度與需求差異化。** [[ai-vs-human-assessment-efl-tpck-2026|EFL 評量]]與適性教學研究支持依學習者程度調整 AI 支援與評估，而不是一體適用。

- **把科技比重放在產出型技能。** 在 33 項 TEFL 研究中，合併估計為小至中度效果（g = 0.38，經 trim-and-fill 降至 0.28），且隨教育階段升高，並偏向產出型技能——口說與寫作——而非接受型技能（[[liu-emerging-tech-tefl-review-2026|Liu、Hashim 與 Sulaiman（2026）]]）。

## 常見誤解

- **「在 EFL 中，AI 主要威脅的是作弊。」** 該領域自身最常被報告的[[limitations-in-aied-research|限制]]是**學習者自主性**，在一項**涵蓋 54 項研究**、以 Scopus 為基礎的綜合中，以[[cognitive-offloading|過度依賴]]的形式出現在 **27** 項研究裡。文獻記錄的代價是依賴，而不是不誠實，這需要不同的介入方式。
- **「語言教師不是熱烈採用，就是完全不用。」** 一項[[li-language-educators-genai-review-2026|涵蓋 23 項研究的系統性回顧]]（Li 等人）發現，**審慎、以備課為先的採用**才是模式。教師是經過斟酌地保持警戒，而不是分裂為熱衷者與拒絕者。
- **「整體效果足以證明投入合理。」** 一項涵蓋 **33 項 TEFL 研究**的[[meta-analysis-systematic-review|統合分析]]發現**小至中度的整體效果（g = 0.38，經 trim-and-fill 降至 0.28）**，且**隨教育階段升高**。校正後效果不大，且集中在較高階段，因此合併數據並不支持對初學者的主張。
- **「任何 AI 使用對語言學習都同樣有生產力。」** 同一項研究主張**把科技比重放在產出**——寫作與口說，而非消費。決定效果的是模態，而不是 AI 是否存在。
