---
title: 大學部教育
created: "2026-12-09T04:20:46-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/undergraduate-education"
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
pedagogy: [scaffolding, self-regulated-learning, prior-knowledge]
assessment: [formative-assessment, assessment, learning-gains]
technology: [generative-ai, conversational-ai, intelligent-tutoring, llm]
level: [undergraduate, higher ed]
confidence: medium
connected_concepts: [scaffolding, help-seeking, feedback-literacy, self-regulated-learning, desirable-difficulties, process-oriented-assessment, self-report-measures, ai-detection, learning-analytics, student-support-and-success, equity-in-ai-education, writing-education, stem-education]
connected_articles: [guardrails-ai-teaching-assistants-programming-2026, genai-use-changing-institutional-policy-physics-2026, caeai-chatgpt-interdisciplinary-stem-nonstem-2026, patrick-ai-higher-order-thinking-systematic-review-2025, genai-reliance-human-agency-collaborative-learning-2026, genai-cognitive-offloading-learner-agency-review-2026, ai-enabled-course-development-first-year-adjustment-2026, thulin-chatbot-mental-health-students-2026, torres-peralta-perceived-learning-engagement-homework-2026, kumar-chatgpt-academic-assignments-2025, zaripova-genai-self-regulation-neuroai-competence-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **大學部教育** —— 高等教育中導向學士學位的階段，通常以大型入門課程與持續評量來教學。它關切 AI 個別指導、回饋與學習支持如何能規模化地運作，同時保住學生在沒有協助下所能做到的事。

> **綜合：** 大學部教育是 AI 遇上最大班級與最標準化[[assessment|評量]]的地方：一、二年級的入門課程中，一位講師依共同的[[rubrics|評分規準]]教導數百名學生。這個層級的試驗，分歧沿著設計而非模型展開。一套從課程自身教學法打造的[[intelligent-tutoring|家教]]，勝過課堂上的[[active-learning|主動學習]]；而一套根基良好、卻在缺乏教學整合下部署的課程助理，則壓低了成績與參與。最強的證據關於大規模的[[feedback|回饋]]、[[help-seeking|求助]][[scaffolding|鷹架]]、經驗證的學習材料，以及能推動行政截止期限的主動聯繫；最弱的則關於「通用助理能提升學生在無協助下所能做到的事」這類主張。

## 值得思考的問題

- 如果一套家教把作業分數提高了兩分半，但考試成績沒有變動，這門課買到了什麼？
- 在一門課中，每七位學生有六位從未打開[[conversational-ai|聊天機器人]]，而成績卻下降了。單單是「可用」改變了什麼？
- 在一門 600 人的課程中，哪一種做法更站得住腳：偵測 AI 撰寫的提交作品，還是改變提交作品必須包含什麼？
- 一門大一課程能對學生在[[secondary-education|中學]]養成的 AI 習慣做什麼假設？
- 當設計單位是 900 人的群體而不是單一[[learners|學習者]]時，哪些[[personalized-learning|個人化]]主張還站得住？

## 引言

大學部學業是學士學位課程：講課、分組討論、實驗室與服務課程，持續被評量並累積成一項學歷資格。學生是自行安排讀書時間的成人，並在遠大於任何學校班級的群體中被教導。他們還不是研究者，也沒有指導教授負責形塑其判斷，這使這個層級與研究所教育有所區別。

規模是決定性的限制。一門[[physics-education|物理]]、經濟學或[[cs-education|程式設計]]的入門課程，可能註冊數百到數千名學生，由教學助理支撐，而每位助理要批閱數十份論文或證明。回饋的量、協助的可得性，以及察覺一位掙扎中的學生所需付出的成本，是反覆出現的設計問題。判斷 AI 是否有幫助的關鍵，不是系統有沒有產出答案，而是當系統產出答案時，學生自己還做了什麼。

## 這個層級的證據測量什麼

大學部的試驗容易計數，卻難以比較。結果通常是課程成績、講師自編的測驗，或套用在單一作品上的評分規準。

- **整體效果為正向，且取決於持續時間。** 三十五項實驗與準實驗研究、涵蓋 175 個效果量，得出大學部學生的 g = 0.53，[[learning-gains|學業表現]]的 g = 0.46（[[jing-genai-learning-outcomes-higher-ed-meta-analysis-2026]]）。學業效果從四週以下介入的 g = 5.07，降至十二週以上的 g = 0.01，異質性高於 96%。

- **延遲的[[educational-measurement|測量]]是例外。** 一門 120 人的商業課程在 45 天後進行的突擊測驗，是這裡少數的保留測量之一：接受 AI 協助的學生得分 57.5%，對照組為 68.5%，d = 0.68，而他們讀書 3.2 小時，對照組為 5.8 小時（[[barcaui-chatgpt-cognitive-crutch-knowledge-retention-2025]]）。

- **被評分的作品是慣常的證據單位。** 這對[[assessment-validity|評量效度]]很重要：一篇以評分規準評分的論文，或一組通過的測試，可能進步了，但這門課存在的目的所要建立的能力卻沒有進步。

## 大規模註冊下的家教與協助

最大的正向結果來自一套從課程自身教學法打造的家教，而不是通用助理。

- **經過設計的家教勝過課程自身的主動學習。** 在哈佛的「物理科學 2」課程中，194 位學生把同樣的兩堂課上了兩次，一次在課堂上，一次搭配客製家教。後測中位數為 4.5 對 3.5，任務時間為 49 分鐘對約 60 分鐘，模型化效果為 0.63（[[kestin-ai-tutoring-outperforms-active-learning-rct-2025]]）。該家教編碼了七項教學實務，並使用講師撰寫的解答。

- **同樣的技術在缺乏教學整合時反而退步。** 一套以課程為基礎的 GPT-4o 助理觸及 30 位[[teacher-role|講師]]、共 2,379 位學生。在同一門課的各個班級中，期末成績下降 4.12 分（0.37 SD），記錄到的參與次數下降約 0.90 SD；15% 的學生使用過它，平均約四次（[[liu-course-integrated-ai-tutoring-rct-2026]]）。第一代大學生的降幅為 0.50 SD，同儕則為 0.22 SD。

- **客製的檢索聊天機器人可能什麼都產生不了。** 在一門 454 人的行銷課程中，於班級內隨機分派，興趣、[[self-efficacy|自我效能]]、投入或測驗分數都沒有出現組別×時間的效果。學生每週登入 0.89 次，並把享受程度評為 80/100（[[thoeni-ai-chatbots-higher-education-expectations-evidence-2026]]）。

- **互動設計對結果的影響大於模型選擇。** HelpCoach 只對模糊的問題介入：初稿中有 57.3% 提出了具體問題，對照組為 40.5%，而一週後的保留分數為 6 分中的 1.9 對 0.3（[[helpcoach-ai-help-seeking-scaffolding-2026]]）。

## 分數與學習之間的落差

四項設計把在有支援的任務上的分數，與學生在無協助下所能做到的事分開來看，而它們的方向一致。

- **CS1：練習分數上升，概念知識沒有。** 在一門 275 人的 Java 課程中，[[generative-ai|ChatGPT]] 使用者在練習上得分 71.84%，使用一般網路資源的學生為 29.85%，而前後測知識增益為 0.71、0.85 與 0.83 分，沒有時間×組別交互作用（[[bassner-performance-learning-dissociation-ai-programming-2026]]）。

- **證明課程：作業增益沒有反映到考試。** 在 Carnegie Mellon，153 位獲得聊天機器人與證明回饋介面的學生，作業分數高出 2.56 分。下一次在無 AI 情況下應考的考試，沒有顯著差異，而每多 100 則聊天機器人訊息，與下一次考試低 3.02 分相關（[[ai-proof-learning-cognitive-offloading-2026]]）。

- **回饋：修訂更好，後測持平。** 在一門 354 人的經濟學課程中，AI 中介的回饋在 1,366 篇論文中把修訂品質提升了 d = 0.50，而盲測後測為 0.59 對 0.56（[[lu-ai-mediated-feedback-feedbackwriter-rct-2026]]）。

- **使用模式決定增益在移除後是否存續。** 一套現成的聊天機器人在 211 位 Middlebury 學生中，把無協助測驗分數提高了 6.7 分（0.27 SD），而且效果持續。那 32% 用它來自動化工作的學生，在工具可用時論文增益 0.54 SD，工具移除後為 0.02 SD（[[contractor-learning-impact-generative-ai-2026]]）。

通常提出的機制是[[cognitive-offloading|認知卸載]]：工具執行了任務原本要引出的那個歷程。隨之而來的是排序，而不是禁令——先嘗試、後求助，以及一次不使用工具的計分判斷。

## 學生如何描述自己

這個層級的調查問學生獲得了什麼，而他們的答案與他們自述做了什麼之間關聯鬆散。[[torres-peralta-perceived-learning-engagement-homework-2026|Torres-Peralta 等人（2026）]]調查了墨西哥索諾拉（Sonora）的 1,477 位受訪者，其中包括 765 位大學生。他們的投入指標建立在三項自陳行為上——閱讀、修改，以及加入自己的想法——而它與單一的 0–10 學習自評幾乎沒有連動，合併相關係數為 0.052。大學生使用 ChatGPT 多於高中生，而對自己學習的評價只略高一些。作者把這個結果讀為對[[assessment-validity|評量效度]]的警訊，而不是對學習的判定，因為並沒有測量任何結果。

當預測因子也是自我報告時，模型描述的是一種心態，而非機制。[[kumar-chatgpt-academic-assignments-2025|Kumar 等人（2025）]]為印度卡納塔卡邦（Karnataka）兩所大學的 304 位學生，建模通往自評作業表現的路徑。數位素養達到 β = 0.393，感知[[technology-acceptance-model|有用性]] β = 0.259，而[[ethics|倫理意識]]並未預測表現（β = −0.006，p = .924）。表現、素養與倫理全都是自評，因此最強的那條路徑說的是：把自己評為數位素養較高的學生，也把自己的作品評得較高。倫理這項虛無結果仍是有用的結果：作者把它讀為倫理形塑的是行為而非分數，並建議直接評量揭露與引註。

層級比較讓大學部這一側顯得參差不齊，而不是一致地低。[[zaripova-genai-self-regulation-neuroai-competence-2026|Zaripova 等人（2026）]]比較了烏茲別克一所技術大學的 381 位學生，並使用 302 人的平衡子樣本。大學部學生在倫理量表上平均 3.527，研究生為 4.627，倫理與學術自主性的 d = 1.47。感知[[cognitive-load-theory|認知負荷]]不因層級而異（p = .296）。分布本身承載了設計要點：研究生在倫理與[[self-regulated-learning|自我調節]]上的標準差，約為大學部數值的三分之一，而大學部學生達到了量表的最低值。因此，一個大一的群體裡，既有會批判性評估產出的學生，也有幾乎不具備這種傾向的學生。

合起來讀，這些調查顯示[[self-report-measures|自我報告]]能與不能確立什麼。它們確立的是分布與自我概念——一個群體有多分散、學生如何評價自己——而不是學習。前面的表現證據才是區分兩者的東西，從 57.5% 對 68.5% 的保留測驗，到移除聊天機器人後消失的 0.54 SD 增益。因此，自陳的增益與自陳的預測因子需要同樣的謹慎，只是方向相反。以自評測得的增益可能是能力，也可能是信心；以同樣方式測得的預測因子，可能只是因為同一個工具產生了兩者，才與結果連動。檢驗的標準是：一項設計是否改變了學生所做的某件事——一份修訂的草稿、一個經驗證的來源、一次被揭露的使用。

## 寫作、回饋與誠信

[[writing-education|寫作]]是 AI 使用最可見、而評量契約最薄弱的地方，因為一份流暢的提交作品不帶任何背後歷程的痕跡。

- **[[ai-feedback-quality|AI 回饋]]在論文上與講師相當，在關係上則落敗。** 在 312 位大一寫作者中，修訂後論文品質在 AI 回饋下提升 d = 0.60，在講師回饋下提升 d = 0.59，在預設的界線內屬等效。[[motivation|內在動機]]為 4.90 對 5.16，d = 0.31 的差距由感知關聯感中介（[[liu-ai-generated-teacher-feedback-writing-motivation-rct-2026]]）。

- **歷程要求提高了採用率，而品質不受損。** 在一門約 570 人的大一資訊課程中，自願採用率維持在三分之二左右，直到一套「先寫草稿再用 AI」、附有計分[[reflection|反思]]與揭露表單的工作流程，把它提高到 93%。在控制先前的寫作表現後，AI 使用並未預測論文品質（[[shakil-scaffolding-genai-ethical-essay-2026]]）。

- **偵測輸出可作為分流，而不是判定。** Argus 對 Purdue CS2 課程的六個開課班級評分：平均 H 分數在 2020 年為 1.1，2026 年為 11.9，而在人工審查後，584 位學生中有 45.7% 被標記。被標記的學生在監考考試上平均 61.9%，對照組為 73.5%，每位學生平均花費 1.5 分鐘的人力審查（[[argus-academic-integrity-genai-2026]]）。

- **偵測器的錯誤排除了裁決的可能。** 七款[[ai-detection|偵測器]]套用於 91 篇非母語英語寫作者的 TOEFL 論文，平均偽陽性率為 61.22%，而 97% 至少被其中一款標記（[[ragab-ai-integrity-verification-model-2026]]）。隨之而來的是在進程節點進行的受監督能力評量，把負擔移到[[academic-integrity|學術誠信]]政策上，而不是軟體上。

## 第一年：轉銜、輔導與支持

大一學生帶著在中學養成的習慣進來，也沒有什麼立場去質疑一個看似合理的答案。針對他們的工具，大多在做行政工作。

- **習慣先於懷疑到來。** 在 1,598 位 12 至 25 歲的學生中，自陳使用在 12 到 17 歲之間從 0-4 量表的 1.24 上升到 1.77，而判斷的可靠性沒有變動。到了大學，使用趨於平緩並轉向翻譯；對研究任務的強烈謹慎在四年級達到 23.3%，一年級為 10.1%（[[cuenca-rodriguez-genai-use-caution-trajectories-2026]]）。

- **經驗證的材料幫助了最需要它的學生。** 在一門大一經濟學課程中，170 位可取得 AI 生成、經教學助理驗證的播客與學習指南的學生，在滿分 50 分的考試中高出 2.34 分。這項增益有四分之三落在最低五分之一，低於 60% 的比例下降 24.7 個百分點，而驗證每位學生花費 1.8 分鐘的人力時間（[[verified-study-materials-learning-gains-2026]]）。

- **輔導主動聯繫推動的是截止期限，不是成績。** 一個簡訊聊天機器人在兩門大型[[online-teaching-and-learning|線上課程]]中，於 2,483 位學生之間，把獲得 A 或 B 的比例提高 4 個百分點，家教出席提高 2 個百分點（[[chatbot-outreach-course-performance-2026]]）。在八個學期、8,708 位學生的規模下，類似的服務把註冊率推動了 34 個百分點，而 GPA 與持續就讀率維持不變（[[mata-sustaining-ai-enabled-student-support-2026]]）。

- **早期預警模型屬於輔導，而不屬於懲戒。** 來自 52 位程式設計學生前八週的 LMS 軌跡，以 AUC 0.763 預測了之後的考試中風險事件；作者把該分數框定為提供支持的提示（[[akcapinar-ai-cheating-risk-lms-prediction-2026]]）。

## 連結

大學部介於兩個以不同方法研究的層級之間。[[secondary-education|中等教育]]假設強迫出席、有一位成人中介工具，並以教室為部署單位。大學部教學則假設學習者自行安排時間，並以課程為單位。[[higher-ed|高等教育]]是更寬廣的框架——[[governance|治理]]、[[educational-development|教學專業發展]]、採購與[[professions-education|專業學程]]——而關於評分準確性與[[educational-policy-ai|機構政策]]的多數證據都落在那裡。[[graduate-education|研究所教育]]把工作單位從課程作業轉向受指導的研究，問題於是變成判斷。[[education-levels|教育層級]]則列出完整的層級集合。

## 對實務的意涵

**給講師**

- **教互動，而不是教工具。** 單一堂 45 分鐘、關於模型哪裡會出錯的課程，把錯誤答案被修正為正確的比例從 41.3% 提高到 69.3%（[[structured-genai-training-physics-problem-solving-rct-2026]]）。
- **把計分權重放在無協助的表現上。** 每一項把兩者分開的設計都發現，有支援的作品先改善；把一件作品在無 AI 的情況下評分。
- **要求先嘗試再求助。** Carnegie Mellon 證明課程中「先嘗試」的介面沒有帶來考試上的懲罰；開放的聊天機器人則有。

**給課程與學程領導者**

- **把課程聊天機器人視為一項[[pedagogy|教學]]介入。** 同樣的技術在一門隨機分派的課程中沒有產生可測量的效果，在另一門則壓低了成績。
- **為驗證人力編列預算。** 經驗證的學習材料每位學生花費 1.8 分鐘的人力時間，並在最弱的學生身上產生最大的增益。
- **在擴大規模前監測[[differential-effects-across-learner-groups|子群效果]]。** 2,379 人試驗中的第一代大學生差異是最大的傷害，卻在課程平均中看不見。

**給研究者**

- **報告一項無協助的結果與一項延遲的結果**，否則作品效果會被讀成學習效果。
- **預先指定等效界線**，當你主張 AI 回饋與講師回饋一樣好時。

## 常見誤解

- **「課程聊天機器人是中性的基礎設施。」** 在 2,379 人的試驗中，15% 的學生使用了這個工具，而成績下降 0.37 SD，參與下降 0.90 SD。
- **「練習分數較高就代表學得更多。」** ChatGPT 使用者在 CS1 練習上得分 71.84%，對照組 29.85%，而概念增益在各組間統計上完全相同。
- **「偵測器能裁決一件誠信案件。」** 七款偵測器對非母語英語寫作者的論文平均有 61.22% 的偽陽性率，而 97% 至少被其中一款標記。
- **「每日使用就代表可以假定具備[[ai-literacy|AI 素養]]。」** 自陳使用在中學每一年都上升，而判斷的可靠性持平；對研究任務的謹慎只在四年級出現。
