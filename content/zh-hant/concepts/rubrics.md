---
title: 評分規準
created: "2026-12-09T04:28:17-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/rubrics"
source_updated: "2026-12-18T06:13:28-05:00"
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
connected_faqs: [evidence-against-ai-detectors-education]
foundations: [critical-thinking]
pedagogy: [metacognition, self-regulated-learning, scaffolding]
technology: [generative-ai, human-in-the-loop-ai, prompt-engineering]
assessment: [assessment, assessment-validity, authentic-assessment, automated-assessment, automated-essay-scoring, ai-feedback-quality, formative-assessment, peer-assessment, self-assessment, summative-assessment, academic-integrity]
ethics: [equity-in-ai-education]
level: [higher ed]
confidence: high
connected_concepts: [assessment, assessment-validity, authentic-assessment, automated-assessment, automated-essay-scoring, ai-feedback-quality, formative-assessment, summative-assessment, peer-assessment, self-assessment, evaluative-judgment, feedback, feedback-literacy, process-oriented-assessment, educational-measurement, human-in-the-loop-ai, prompt-engineering, scaffolding, academic-integrity, equity-in-ai-education, cognitive-offloading, curriculum-design, metacognition, teacher-ai-competency, ai-literacy]
connected_articles: [rubrics-genai-process-based-assessment-2026, zhao-ai-supported-grading-rubric-refinement-2026, deepshikha-ai-grading-rubric-prompt-engineering-2026, harmogen-ai-assessment-rubric-generation, human-ai-collaboration-design-education-rubric-2026, rubric-aware-grading-rec-cbm, cotal-formative-assessment-scoring-2026, olvet-genai-scoring-open-ended-medical-2026, pecuchova-automated-grading-open-ended-genai-2026, corbin-essay-time-genai-2026, ai-generated-feedback-higher-ed, yasar-llms-iterative-pedagogical-design-2026, zhang-teachers-judge-creativity-genai-2026, jukiewicz-chatgpt-teacher-assessment-feedback-2026, walton-bearman-assessment-judgment-2025, auto-marking-short-answer-science-2026, lasekan-making-learning-visible-genai-assessment-2026, sharma-judgment-visible-genai-assessment-2026, usher-faraon-who-grades-best-2026, nerantzi-traffic-light-assessment-genai-2026, mccorkle-aligned-genai-course-policy-2025, estaphan-ai-aware-rubric-transition-2026, vo-meta-memoria-genai-vr-interior-design-2026, nabelkova-criterion-assessment-reading-literacy-2026, cherner-introducing-edu-genai-rubric-theory-2026, castanares-decision-models-short-answer-grading-2026, abdul-fattah-fine-tuning-open-weight-short-answer-grading-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **評分規準** —— 一套明示的規準與表現描述語，使對作品所做的判斷，與對作品所做站得住腳的詮釋區分開來。分析式評分規準分別獨立評分各個向度，整體式評分規準則以整體印象閱讀作品。兩者都帶有等級描述語，把評分者的直覺轉化為學生可以套用在自己草稿上的東西。評分規準位於[[assessment|評量設計]]與[[evaluative-judgment|評價判斷]]之間：它們既是教學工具，也是測量工具，而自從[[generative-ai|生成式 AI]]讓流暢的產出變得廉價之後，它們所回答的問題已從*產出了什麼*轉向*學生貢獻了什麼*。

## 值得思考的問題

- 如果學生能隨時產出頂尖等級的作品，你的評分規準中還有哪些格子測量的是學生，而不是模型？
- 分析式評分規準較容易校準，也較容易餵給模型；整體式評分規準較快，也更接近專家讀者實際判斷的方式。你的情境需要哪一種，而各自要付出什麼代價？
- 誰來寫評分規準——[[teacher-role|講師]]、全班，還是模型？每一種選擇對學生與規準之間的關係各有什麼影響？
- 如果評分規準在學生動筆前就交給他們，它是在為思考搭鷹架，還是在教他們順從？什麼能告訴你正在發生的是哪一種？
- 一項 AI 能依評分規準可靠地評分，卻說不出理由。在這樣的產出算作成績之前，你的機構要求什麼？

## 引言

評分規準通常被描述成一張表：一軸是規準，另一軸是表現等級，每個格子裡有一段描述語。那張表是可見的部分。在它底下坐著一個主張——一件作品中值得獎勵的特質可以事先命名，這些特質可以彼此區分，而學會這些描述語的讀者，會以大致相同的方式閱讀同一件作品。[[walton-bearman-assessment-judgment-2025|Walton 與 Bearman（2025）]]把這個主張視為[[evaluative-judgment|評價判斷]]的核心：衡量品質並對照本身仍有爭議之標準的能力，而這種能力是透過反覆接觸真實作品而發展，不是透過閱讀規準。

兩種設計居於主導。**分析式**評分規準把各向度分開——論證、證據、方法、呈現——各自以自己的量尺評分，這使分歧可見且可診斷。**整體式**評分規準把作品當成整體來讀，給出一個等級，這較快，也往往更接近專家形成第一印象的方式，但可能掩蓋一項決定性的弱點。這項選擇不是裝飾性的：它決定學生能從結果中學到什麼，也決定模型可以被要求用它做什麼。

評分規準向來身兼二職。它們是測量工具，屬於[[educational-measurement|測量]]機制的一部分，而[[assessment-validity|評量效度]]正依賴這套機制；它們也是教學工具，是學生在寫作前後都會閱讀的成品。第二個角色正是近期許多研究所在。[[mccorkle-aligned-genai-course-policy-2025|McCorkle（2025）]]把一份對齊且公開的評分規準視為課程政策的一部分，讓學生可以對它進行推理；[[nerantzi-traffic-light-assessment-genai-2026|Nerantzi 的紅綠燈方案]]則把規準變成學生在提交前自行執行的檢查。

## 為何生成式 AI 動搖了成品評分規準

成品評分規準默默預設的前提是：成品帶有製作者本人的證據。[[rubrics-genai-process-based-assessment-2026|Oviedo 與 Díaz（2026）]]主張[[generative-ai|生成式 AI]]恰好打破了這個前提：由於模型能獨力產出流暢、結構良好的結果，附加在結果上的分數便不再能區分學生的能力與模型的貢獻。他們的回應是把評量對象從成品轉向過程，以 Biggs 的 3P 模型來閱讀，使過去測量最少的過程階段成為評分規準必須捕捉的首要事物。隨之而來的是三個向度：人類能動性與批判性督導、對話式[[scaffolding|鷹架]]（並與[[prompt-engineering|提示工程]]相連），以及立基於[[academic-integrity|誠信]]與透明的認知主權。

[[guo-sophistication-without-clarity-genai-delegation-2026|Guo 與同事（2026）]]把這種損失定位在單一規準上：在兩個學期之間，他們學生的寫作在完全沒有 AI 涉入的情況下增加了 14.9 個 Flesch 可讀性分數，而對相同提示的長度配對零樣本模型回應，得分比學生文本低 22.9 分。因此，獎勵詞彙洗練的評分規準格子，等於為未經編輯的委派免費提供的東西付費，並懲罰這門課正在建立的清晰度，這使該規準成為一個委派開關，而不是品質訊號。

一個設計案例顯示，偏向產品的評分規準如何能讓探索變成可選的，即使課程本意是要迭代。在一門為期 15 週的室內設計工作坊中，[[vo-meta-memoria-genai-vr-interior-design-2026|Vo（2026）]]把與生成式 AI 相關的規準加權到第一個專案成績的 64%，把與 VR 相關的規準加權到第二個專案的 59%，但兩者都沒有獎勵那些規準之內的迭代品質。學生可以重複使用一套行得通的提示做法，並把要求的迭代當成待勾選的格子；Vo 指出評分規準是主要的限制，並提議明確的基準，把基本執行與實質探索分開。這個案例從另一個方向支持過程對比產品的論點：評分規準不獎勵的東西，即使在工具存在的情況下，也會從學生的努力中消失。

評分規準的權重落在哪裡，決定模型能廉價地賺到什麼，因此權重是誠信屬性，而不是中性的量尺。High 的電影研究重新設計移動了權重：除役的論文評分規準把摘要權重設為 20%、討論設為 25%，而替代版本把 10% 給標題、25% 給劇情概要、15% 給海報。它也把標題、劇情概要與海報的[[creativity|新穎性]]加為一項規準，其任務是把高於平均的作品與平均作品區分開來，而不是獎勵品質，這使一項規準成為等級之間的區辨器，而不是品質訊號（[[david-high-film-studies-assessment-genai-2026|High，2026]]）。

這個論證在研究中以各種變體反覆出現。[[human-ai-collaboration-design-education-rubric-2026|Merit Report]]以第四項能力 AI-Validation Knowledge 擴充[[tpack|TPACK]]，理由是過程導向的評分規準，其好壞取決於講師判斷機率式產出的能力。[[lasekan-making-learning-visible-genai-assessment-2026|Lasekan（2026）]]與[[sharma-judgment-visible-genai-assessment-2026|Sharma（2026）]]都把判斷的可見性當成設計問題：評分規準必須讓推理軌跡可讀，而不只是最終主張。共同的線索是：評分規準不再只是評分輔助，而是「什麼算學生自己的作品」的規格。

## 為 AI 可見的作品設計評分規準

有三個設計動作反覆出現。第一是把互動而非成品拿來評分。Oviedo 與 Díaz 的過程向度、Merit Report 的協作規準，以及[[nerantzi-traffic-light-assessment-genai-2026|Nerantzi]]的紅綠燈等級，描述的都是學生對工具做了什麼——提示、修訂、驗證——而不是檔案看起來怎樣。第二是讓規準明確到可以被爭論。[[zhang-teachers-judge-creativity-genai-2026|Zhang 與同事（2026）]]調查了中國與美國的 654 位教師，發現成品層次的創造力規準會造成誤導，除非它們搭配學生貢獻了什麼的過程證據；他們也發現，依某個群體權重調校的評分規準未必能移轉到另一個群體——這是對「把評分規準當成無情境限制」的警告。第三是讓學生參與規準，這把評分規準連接到[[self-assessment|自我評量]]、[[feedback-literacy|回饋素養]]與[[metacognition|後設認知]]。

這類設計工作如今有一部分是用模型完成的。[[harmogen-ai-assessment-rubric-generation|HARMOGEN-R]]以推理增強的模型生成候選評分規準，並在 308 份開放式程式設計回應上與人類基線比較。[[deepshikha-ai-grading-rubric-prompt-engineering-2026|Deepshikha 與 Singh（2026）]]重新評閱 40 份研究所[[engineering-education|工程]]實驗報告，發現修訂後的評分規準加上零假設提示，使一致性明顯提升。該提示把錯誤階層量化，並移除隱含推論與補償性部分給分，這使槓桿落在規準的措辭上，而不是模型的能力上。實務意涵是：評分規準的起草已成為一項[[prompt-engineering|提示工程]]任務——評分規準是模型閱讀的規格，模糊的格子產生模糊的評分。

一項關於教育者轉向 AI 意識分析式評分規準的[[qualitative-research|質性]]研究報告指出，當規準指名過程、參與與合乎[[ethics|倫理]]的 AI 使用時，評分更站得住腳，而未揭露的 AI 使用仍無法偵測（[[estaphan-ai-aware-rubric-transition-2026|Estaphan 等人（2026）]]）。

過程規準也可能完全沒有訊號。在一份套用於 21 份提交提示的 CREATE 評分規準上，[[prompt-engineering|修補]]規準平均為 1.00，21 份全被評為 Beginning，而評估規準則未計分；學生只被要求在「覺得自在時」測試自己的提示，因此這份作業從未要求該規準原本要偵測的第二版草稿。一位作者評閱了這些學習單，評分者間信度從未檢驗，這使地板效應成為任務與工具的屬性，而不是學生的屬性（[[archambault-chatgpt-workshop-ai-literacy-2025|Archambault 等人，2025]]）。

## 評分規準與自動化評分

一旦評分規準可被機器讀取，它便成為模型與成績之間的介面。[[zhao-ai-supported-grading-rubric-refinement-2026|Zhao 與同事（2026）]]在兩門資訊課程試行一條 [[llm|LLM]] 評分流程，對每個評分規準項目做出與人類評分者相同的二元「有／無」判斷，並檢索最多五份先前人工評分的提交作品作為少樣本範例。AI 與人類的一致率達到 89–100%，而分歧成為精煉評分規準的工具，而不是不信任模型的理由。[[rubric-aware-grading-rec-cbm|REC-CBM]]把評分規準變成模型的內部表徵，因此分數背後的推理可以被檢視——這是對「準確的黑箱評分器不可用，因為教師無法驗證它」這項異議的回應。

這類文獻中的信度數字都是有條件的，而條件就是評分規準。[[olvet-genai-scoring-open-ended-medical-2026|Olvet 與同事（2026）]]在兩所醫學院進行三輪評分規準工程，在四題中的三題達到最高 0.94 的加權 kappa，而唯一一個整體式項目維持中等一致性——這個結果恰好對應分析式與整體式的區分。[[pecuchova-automated-grading-open-ended-genai-2026|Pecuchova、Benko 與 Drlik（2025）]]以 1,885 份開放式軟體工程回應對十一個模型進行基準測試，發現只有最強的模型達到近乎完美的一致性，而以參考答案為依據的模型會懲罰正確但分歧的答案。[[auto-marking-short-answer-science-2026|Morley 與同事（2026）]]發現，在簡答自動批改中，具評分規準意識、思維鏈與領域增強的模型表現最佳，同時警告不要未經中介地用於高風險情境。在這些研究中，模式是一致的：校準的是評分規準，不是模型，這就是為什麼[[human-in-the-loop-ai|人類監督]]持續以設計要求、而非臨時防護措施的形式出現。[[jukiewicz-chatgpt-teacher-assessment-feedback-2026|Jukiewicz 與同事（2026）]]從評分端得到相同結論：模型在封閉式與簡答作業上與人類評分者相當，但在複雜、開放、主觀的任務上不然。[[ai-generated-feedback-higher-ed|Grion 與同事（2026）]]發現，給予共同建構的評分規準與一份範例的 LLM，其回饋不劣於專家回饋，而負責校準的是評分規準。

與 GPT-4 進行的[[yasar-llms-iterative-pedagogical-design-2026|迭代式評分規準共同精煉]]，把 80 張設計海報上的 LLM 與人類一致率從 54.75% 提升到 81.25%，將評分規準視為教學意圖與機器推論之間可修訂的介面，而不是固定的工具。

評分規準本身的粒度設定了上限：在 39,500 篇論文與 144 份評分規準中，二元等級評分規準的完全一致率為 89%，五等級者降至 46%，而在模型有信心的情況下回升到 83%（[[kainth-classification-vs-generative-ai-grading-2026|Kainth，2026]]）。因此，細粒度的評分規準是模型能精確評分的邊界，多出來的等級買到的是人類評分者可用的區辨力，而不是機器能複製的一致性。

評分者之間的一致性證明的是評分規準的可用性，而不是它與被取代工具之間的等價性。五位講師在一場 EAP 標準化會議中，以團隊[[human-in-the-loop-ai|改寫]]過的 ChatGPT 起草評分規準評閱同樣五份文稿，回報組內相關係數 0.935；這些文稿是挑選來涵蓋整個分數範圍的，而沒有任何講師使用該單元原本會設定的評分規準。草稿自身的失敗在於其等級量尺是以數量而非品質區分，因此一份把兩個想法發展得好的文稿，得分與一份把六個想法寫得單薄的文稿相同——一致性所測量的是修訂，而不是模型（[[wang-wang-ai-generated-rubrics-eap-assessments-2026|Wang 與 Wang，2026]]）。

分析式結構不是信度的保證。在一項針對二十篇[[undergraduate-education|大學部]]工程論文的五向度比較中，兩位受訓過的評分者依同一份評分規準與校準作業，在[[critical-thinking|批判性思考]]上的一致率為 0.471、在[[information-and-media-literacy|資訊素養]]上為 0.706，而合併的組內相關係數讀作 0.784——整體一致性良好，卻建立在一個低於作者自訂門檻的向度上。評分者無法共享的那個向度，正是論文視為一項發現的同群差異所在。把評分規準拆成向度，買到診斷、付出可比較性，因此格子層次的係數應與格子層次的分數並列，作為[[assessment-validity|效度證據]]（[[pang-transferable-skills-academic-integrity-genai-2025|Pang 等人，2025]]）。

## 範例、錨定作品與標準化校準

描述語本身很少能讓一份邊界作品定案；一份具體範例通常可以。範例——每個等級的真實學生作品，加上證成該等級的閱讀——是評分規準的搭配工具，而它們有三種不同的用法。作為校準成品，它們讓評分者對著同一批成品爭論品質，而不是對著自己對標準的記憶，這正是[[corbin-essay-time-genai-2026|Corbin 與同事]]建議的論文評量做法：在教職員共同評判真實作品之後，讓學生用同樣的範例做同樣的事。作為鷹架，它們向學生展示一份任務可以採取的有效形式範圍，[[corbin-essay-time-genai-2026|Corbin]]把它與廢除那份教人順從的規準表並列。作為模型輸入，它們是[[zhao-ai-supported-grading-rubric-refinement-2026|Zhao]]檢索的少樣本範例，也是[[cotal-formative-assessment-scoring-2026|CoTAL]]與教育者反覆迭代的對象。[[usher-faraon-who-grades-best-2026|Usher 與 Faraon（2026）]]運用跨評分者（包括模型）的比較，揭露評分規準留下哪些未定之處。範例不是規準的替代品；它們是規準被閱讀時所對照的材料。

## 對實務的意涵

評量設計者可以把規準移到互動上，評分學生提示了什麼、修訂了什麼、驗證了什麼，而不只是他們提交的成品。

講師可以稽核那些模型能廉價提供的規準權重，例如精緻的詞彙，因為那些格子獎勵的是委派，而不是課程正在建立的品質。

評量設計者可以要求任務產出規準所指名的過程證據，因為當作業從未要求修訂時，一項關於修訂的規準無法區辨。

講師可以先與教職員、再與學生進行以範例為本的標準化校準，使規準是對著共享的作品被閱讀，而不是對照個人對標準的記憶。

教師發展者可以訓練教職員依評分者間的分歧來精煉評分規準，而不是在模型的分數出現落差時把規準當成固定的。

研究者可以在每個向度的分數旁報告格子層次的一致性，因為一個很強的合併係數可能掩蓋了一個評分者並未共享的向度。

## 常見誤解

- **評分規準讓評分變得客觀。** 它讓規準明確、讓分歧可見，這是不同的事。[[walton-bearman-assessment-judgment-2025|Walton 與 Bearman]]把判斷視為一種仍須發展的能力，而[[zhang-teachers-judge-creativity-genai-2026|Zhang 與同事]]顯示規準在不同群體之間的移轉很差。
- **格子越多，評分規準越好。** 一份有許多向度與許多等級的評分規準，套用起來可能更慢、更難維持一致，而且給學生更多要順從的東西，而不是更多要思考的東西。
- **評分規準可以原封不動交給模型。** 這裡每一項[[automated-assessment|自動評分]]研究，不是對評分規準做了工程化處理，就是依分歧對它進行精煉；[[deepshikha-ai-grading-rubric-prompt-engineering-2026|Deepshikha 與 Singh]]把增益歸因於規準的措辭。
- **評分規準只用於總結性評分。** 它們也被形成性使用——作為自檢（[[nerantzi-traffic-light-assessment-genai-2026|Nerantzi]]）、作為課程政策（[[mccorkle-aligned-genai-course-policy-2025|McCorkle]]），以及作為讓[[feedback|回饋]]可讀的一種方式。
- **AI 可見的作品需要一套從零開始的新評分規準。** 反覆出現的動作其實更窄：保留規準，把對象從成品轉向過程，並加入過程證據。
