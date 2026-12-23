---
title: 閱讀教育
created: "2026-12-09T04:13:18-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/reading-education"
source_updated: "2026-12-18T06:13:28-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: concept
foundations: [ai-education]
pedagogy: [scaffolding, motivation, cognitive-psychology]
technology: [educational-nlp, generative-ai, llm]
assessment: [assessment, assessment-validity]
ethics: [neurodiversity, accessibility]
audience: [instructors, curriculum designers, researchers]
level: [primary education, k 12, higher ed]
connected_faqs: [ai-support-reading-comprehension]
confidence: medium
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
connected_concepts: [ai-education, language-learning, writing-education, english-education, educational-nlp, assessment, motivation, scaffolding, neurodiversity, accessibility, generative-ai]
connected_articles: [air-scale-motivations-ai-reading-2026, almirabi-ai-reading-assessment-motivation-2026, genai-differentiated-eap-reading-materials-2026, llm-children-reading-story-generation, text-simplification-its, clara-developmental-appropriateness-children-stories-2026, bird-multimodal-educational-literature-2026, clark-ai-generated-language-readability-2026, sidorkin-ai-generated-course-readings-2026, airri-machine-resistant-reading-interface-2026, chatgpt-feedback-orientation-chinese-reading-2026, dabaghi-ai-dyslexia-education-review-2026, kreijkes-llm-note-taking-reading-comprehension-2026, afonso-reading-with-ai-northern-ireland-2026, robledo-ai-tutoring-foundational-literacy-2026, beerwinkle-prism-tutor-science-reading-2026, aldamen-ai-assisted-reading-strategies-efl-2026, akinwumi-mko-2-adaptive-scaffolding-2026, cubilla-bonnetier-development-validation-sara-assisted-reading-2026, hutchison-taxonomy-literacy-practices-engaging-artificial-2026, kzltas-primary-school-classrooms-chatgpts-text-2026, aldamen-adapt-reading-input-mixed-proficiency-2026, ironsi-enhancing-reading-comprehension-autonomy-foreign-2026, al-nawaiseh-effectiveness-mobile-applications-enhancing-english-2026, sanz-tejeda-impact-generative-academic-reading-writing-2026, liu-asr-reading-tool-listening-at-scale-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **閱讀教育** —— 閱讀的教學與評量：理解、流暢度、詞彙與閱讀動機，以及為讀者設計難度適切的文本。在[[ai-education|教育中的 AI]] 中，相關文獻沿著四條線發展：在閱讀過程中支持讀者的工具、評量閱讀的工具、依讀者程度改寫或生成文本的工具，以及貫穿這三者的[[educational-measurement|測量]]問題——文本為什麼難，而**可讀性**是否捕捉到了它。閱讀是自成一個領域，不同於[[language-learning|語言學習]]（習得另一種語言）、[[english-education|英語教育]]（EAP／EFL／ESL，本身即帶有一條閱讀與可讀性的研究線）與[[writing-education|寫作教育]]（撰寫文本）：它關乎讀者與文本相遇的經驗。證據有前景但不均勻——幾項先導研究、少數經效度驗證的工具，少有對照比較。在只有小型研究之處，證據即照實如此陳述。

## 值得思考的問題

- 當一項 AI 工具幫學生理解一段文字時，學生學到了什麼——內容、一種閱讀策略，還是如何向工具要答案？這三者之中，你想評量的是哪一個？
- 可讀性公式計算字數與句長。這漏掉了讀者閱讀文本經驗中的什麼，而你又會改為測量什麼？
- 如果 AI 能把任何文本改寫成學生的閱讀程度，程度本身是否就不再重要——或者學生終究仍須面對困難的文本？
- 當閱讀評量被自動生成時，誰受益：[[teacher-role|教師]]的工作量、學生的動機，還是分數的效度？這三者能同時改善嗎？
- 閱讀難度也是可及性問題。為閱讀困難的學生、[[multilingual-learning|多語學習者]]與神經多樣性學生設計的工具，應如何不同於通用型閱讀助理？

## 引言

閱讀教育是 AI 教育研究中一條年輕的支線。多數研究規模小且近期發表，而且環繞的是文本而非讀者：生成一段文章、簡化它、為它評分，或判斷它的難度。把這些研究串連起來的問題是：機器能否判斷某段文本對某位特定讀者會有多難，以及它能否據此行動，而不移除閱讀本應完成的工作。

四條研究線如下：

- 在閱讀時**支持讀者**，包括動機性與陪伴型工具。
- **評量閱讀**，透過生成的文章、小測驗，以及對閱讀作業的[[ai-feedback-quality|AI 回饋]]。
- **依目標程度改寫與生成文本**，從簡化到差異化教材。
- **測量可讀性與文本難度**，這是其他三者所依賴的層次。

## 在閱讀過程中支持讀者

以[[generative-ai|生成式 AI]]閱讀所產生的理解結果並不一致——某項研究有進步，另一項則沒有[[transfer-of-learning|知識遷移]]——而 AIR 量表正是建立在一個假設上：變異來自讀者為何伸手取用這項工具。Brann、Etgar 與 Sidi 開發並驗證了一份 21 題量表，涵蓋四種動機：任務導向、感覺良好、翻譯與低投入（[[air-scale-motivations-ai-reading-2026|Brann 等人，2026]]）。其證據來自探索性樣本中的 425 位英國[[higher-ed|高等教育]]學生，以及驗證性樣本中的 414 位，適配指標為 CFI .95 與 RMSEA .056。這項區分對實務很重要：為了完成任務而使用工具的讀者，與為了避免費力而使用工具的讀者，處於不同的姿態，而低投入正是作者標記為須留意淺層處理的動機。

另一條路徑則明確教導策略，而不是在閱讀當下協助讀者。PRISM 是一套以網路為基礎的中學智慧家教，將知識習得與轉化（Knowledge Acquisition and Transformation, KAT）架構與文本與圖像理解的整合模型結合，並把每一課對應到一項常受測驗的德州科學標準與一種文本結構。在一項設計案例中，[[beerwinkle-prism-tutor-science-reading-2026|Beerwinkle 等人（2026）]]記錄了四次實務者審閱循環與內部審閱，這些審閱塑造了篇章、圖示與問題；該研究沒有蒐集任何學生成果資料，而直接的學生回饋超出該專案的 IRB 核准範圍。這個案例顯示的是明確的理解與視覺化教學在課程設計層次需要什麼，而不是 PRISM 是否改善了閱讀。

這是一項測量結果，而非成效研究，而這項區分很重要。目前尚無針對閱讀陪伴工具的[[rct|對照試驗]]，顯示出持久的理解進步。

## 評量閱讀

閱讀評量是 AI 最常以省力工具之姿出現的地方。Almirabi 的實務者個案研究以六份選擇題小測驗建構「AI 中介動機性閱讀評量」，對象是 53 位阿拉伯語 L1 的 EFL [[undergraduate-education|大學部學生]]，從教科書文章轉向 AI 生成文章，從無監考的線上施測轉向有監考的紙筆測驗（[[almirabi-ai-reading-assessment-motivation-2026|Almirabi，2026]]）。分數從教科書小測驗的 69.4% 上升到循環平均 76.5%，而在排除無監考小測驗後，AI 彙總成績比教科書小測驗高 4.2 分。作者明確指出，文章來源、施測方式、監考與順序並未被隔離，而[[motivation|動機]]從未被測量，因此資料與「動機性效益」相容，卻不構成其證據。

第二項研究朝反方向前進，把 AI 回饋視為以學生為中心的歷程，而非評分的便利措施。在深圳一項為期兩個月、200 位七年級生的準實驗中，ChatGPT 支持的[[feedback|回饋]]應用於中文閱讀，在回饋量測上產生 30.40 分的增益，在回饋取向上為 17.95，而傳統回饋班則見下降（[[chatgpt-feedback-orientation-chinese-reading-2026|Chen 等人，2026]]）。其主張的機制是[[feedback-literacy|回饋素養]]，而非理解，而[[assessment|評量]]問題——分數在不同條件下是否意義相同——仍懸而未決。

## 可讀性：文本為何難

可讀性是這個領域最古老的測量，也是 AI 最常動搖的一項。Flesch–Kincaid 或 Lexile 分數從表層特徵估計難度，主要是字詞與句長。CLARA 正是針對一項反對意見而建立：兩則分數相同的故事，可能要求不同的認知、語言與社會情緒工作；其 122 個標籤的發展性分類法，對照出版商年齡參考達到 0.904 的重疊準確率，與盲評教育者排序的一致性為 0.81，而 FKGL 公式為 0.603（[[clara-developmental-appropriateness-children-stories-2026|Yin 等人，2026]]）。[[assessment-validity|效度]]問題正是重點——一個公式可以很可靠，卻仍在測量錯誤的東西。

另兩項研究擴大了這道落差。Bird 融合 transformer 分類與計算語言學特徵，把英語文學作品定位到英國的 Key Stage，達到 F1 0.996，並把成果包裝成教師可用的工具（[[bird-multimodal-educational-literature-2026|Bird，2026]]）。Clark 等人則完全深入表層之下，測量具有已知處理成本的構式——低頻 n-gram、長依存、堆疊名詞、名詞化動詞、無生命主語、縮減的賓語關係子句——並發現近期模型相對於自身保留意義的改寫版本與人類基準，都過度使用這些構式（[[clark-ai-generated-language-readability-2026|Clark 等人，2026]]）。據此證據，可讀性是文本處理需求與生產者的一種屬性，而不只是其長度統計的屬性。

實務後果是：年級程度分數對任何文本都是薄弱的保證，對 AI 撰寫的文本尤其薄弱。

目標讀者知覺如今可直接測量。[[thome-perceived-text-complexity-student-profiles-2025|Thome 等人，2025]] 從 193 位德國[[secondary-education|高中]]生蒐集了 3,954 筆標註的資料集，請他們評定職涯輔導學習指南與維基百科的句子，結果發現讀者與公式意見相左：儘管該樣本的 Flesch 閱讀易讀性分數偏低，72.8% 的標註仍屬非常容易或容易。對一個基於讀者輪廓的模型做 SHAP 分析顯示，驅動該知覺的是讀者特質——家中使用的語言是最具影響力的個人層級特徵（0.09），領先性別（0.08）與自評德語能力（0.07）——因此年級程度分數不只漏掉文本的處理需求，也漏掉它所測量的是誰的閱讀經驗。

## 改寫與生成文本

最大的研究群集是為讀者生成或改寫文本。三種取徑的差別在於它們控制什麼：

- **程度控制生成。** 以專家設計的兒童閱讀[[curriculum-design|課程]]，加上 GPT-4o 與 Llama 3.3 70B 生成的故事，去[[llm-training-and-fine-tuning|微調]]三個 8B 模型，結果在難度相關指標上勝過兩個更大的零樣本模型，安全問題微乎其微（[[llm-children-reading-story-generation|Li 等人，2026]]）。
- **差異化教材。** 一套以角色提示驅動的 GenAI 工作流程，用於[[english-education|EAP]] 閱讀教材，其成效改善主要來自增加依能力分層的支持——註解、句子拆解、修辭線索、批判性提示——而不是改變文章層級的複雜度，其中高效能[[learners|學習者]]的效果最大（d = 1.40）（[[genai-differentiated-eap-reading-materials-2026|Gao，2026]]）。
- **量身打造的課程讀物。** 一門研究所課程以依興趣與理解程度量身打造的隨選讀物，取代教科書；24 位學生評定其有用，75% 同意自己學得更多，而作品分析則發現可追溯性缺失與引註不一致（[[sidorkin-ai-generated-course-readings-2026|Sidorkin，2026]]）。

簡化是第四種變體，其瓶頸在於評估而非生成。MuTSE 把以逐模型提示構成的生成流程，與分層的語意對齊引擎配對，使簡化版本能在教學上有意義的判準上被比較與評分，而不是只靠單一的可讀性數字（[[text-simplification-its|Roscan 等人，2026]]）。

## 讀者、介面與取用

閱讀也是取用問題。AIRRI 把作業材料呈現為擾動過的影像，以擊敗截圖轉[[llm|LLM]] 的流程，其作者誠實報告可讀性代價：受訪的四位設計與字體排印專家都判定條紋疊加可讀，而擷取錯誤率卻達到 100%（[[airri-machine-resistant-reading-interface-2026|Airri 等人，2026]]）。機器可讀性與人類可讀性之間的取捨，是一項附帶可及性代價的設計決定。

對有閱讀障礙的學習者，一份遵循 [[meta-analysis-systematic-review|PRISMA]] 指引、涵蓋 2018 至 2024 年 72 項研究的回顧發現，AI 被用於偵測、[[assistive-technology|輔助支持]]與[[personalized-learning|個人化學習]]，但其證據基礎零碎，實驗驗證很少；生成式 AI 所佔的比例極小（[[dabaghi-ai-dyslexia-education-review-2026|Dabaghi 等人，2026]]）。閱讀困難正是[[neurodiversity|神經多樣性]]與[[accessibility|可及性]]交會於一般閱讀議程之處，而不是一個獨立主題。

## 對實務的意涵

教師可以在評斷助理的產出之前，先問讀者為何伸手取用它，因為這份經驗證的量表把任務導向的使用，與作者標記為需留意淺層處理的低投入動機分開。

教師可以把助理與做筆記配對，而不是讓對話取代筆記，因為單獨做筆記在保留與理解上都勝過聊天機器人，而且有些學生把它措辭抄進了自己的筆記。

課程設計者可以在篇章周圍增加註解與句子拆解等支持層，而不是降低篇章的程度，因為該差異化研究把增益定位在這些支持上。

評量設計者可以要求在把分數變化讀成學習之前，先固定篇章來源、施測方式與監考安排，因為在該閱讀評量案例中，這些條件是一起變動的。

教師教育者可以要求候選教師以目標讀者群測試難度，而不是用可讀性公式，因為在公式預測為困難之處，學生卻評為容易。

教師發展人員可以查核早期讀寫工具是否依經驗證的順序教導音—符對應，並使用可解碼文本，因為一般閱讀工具與基準鮮少檢驗這一點。

## 證據顯示與未顯示什麼

這條支線測量豐富而成效匱乏。有經效度驗證的工具（AIR）、經驗證的難度模型（CLARA、Bird），以及一組日益增長的生成與簡化工具。把閱讀介入與理解增益連結起來的對照研究極少，而數項評量研究把文章來源與施測方式或監考混雜在一起。樣本規模很小：閱讀評量個案 53 位學生、量身打造讀物研究 24 位、最大的準實驗為 200 位七年級生，而這還不算 2026 年北愛爾蘭的評估。證據記錄的是一個設計空間，而不是一項已確立的效應。

[[primary-education|小學低年級]]的流暢度目前是例外：在一所[[k-12|學校]]，每週登入至少 10 分鐘、持續 6 週的一年級與二年級學生，成績增益高於低劑量的同儕（g = 0.56），這是劑量對比，而非試驗（[[burns-ai-tutor-reading-growth-2026|Burns 與 Morton（2026）]]）。

迄今對 [[intelligent-tutoring|AI 閱讀家教]]最大規模的檢驗是劑量反應，而非試驗。在北愛爾蘭，114 所學校的 5,004 名 P3、P5、P7 與 Year 8 學生使用 Amira Learning。在平台自有的閱讀測量上，改善幅度從每週低於 10 分鐘的效應量 0.06，上升到 30 分鐘以上的 0.45。778 對的配對比較把最高層級的差異定在 0.25。只有 7.03% 的學生達到預定劑量，而每一項測量都來自平台內部，因此這條曲線所描述的，同樣是學生在 Amira 任務上的練習，而非閱讀成長（[[afonso-reading-with-ai-northern-ireland-2026|Afonso 與 Alexander，2026]]）。

[[kreijkes-llm-note-taking-reading-comprehension-2026|Kreijkes 與同事（2026）]]在一項預註冊實驗中測試[[conversational-ai|聊天機器人]]是否幫助讀者，對象是七所英格蘭中學的 344 位 Year 10 學生。每位學生以 LLM、以做筆記，或兩者並用的方式閱讀兩篇歷史文章；三天後，單獨做筆記在字面保留（d = 0.44）、理解（d = 0.38）與自由回憶（d = 0.21）上都勝過 LLM。LLM＋筆記在前兩項挽回了一些差距，但在自由回憶上沒有（beta = -0.08, p = .854）。學生評定 LLM 較容易、較有幫助也較有趣，成績卻較低，而合併條件組中有 25.63% 的學生，把超過 70% 的措辭抄進自己的筆記。

**早期基礎讀寫素養是另一個設計問題。** 一份 2026 年的 Fab AI 指南主張，AI 閱讀家教必須知道目標語言的音—符對應、以經效度驗證的順序引入語音，並提供可解碼文本——這些能力是一般閱讀工具與現有 AI 家教[[benchmark|基準]]大多未檢驗的（[[robledo-ai-tutoring-foundational-literacy-2026|Robledo 與 Davidson，2026]]）。

## 常見誤解

- **「可讀性分數能告訴你一段文本是否合適。」** 分數測量的是表層特徵；CLARA 與 FKGL 的比較，以及 Clark 等人提出的處理特徵，都顯示它漏掉了多少難度成分。
- **「AI 生成的文本因為是依程度生成，所以比較容易。」** 就模型輸出來說，證據指向相反的方向：前沿模型過度使用與理解成本相關的構式。
- **「與 AI 一起閱讀是一種行為。」** AIR 量表發現四種不同的動機，而它們預測不同型態的使用。
- **「如果 AI 能改寫文本，閱讀程度就不再重要。」** 差異化改變的是文章周遭的支持，多於文章的結構複雜度，而那是不同於降低其程度的介入。
