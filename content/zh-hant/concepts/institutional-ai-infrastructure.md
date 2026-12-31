---
title: 機構 AI 基礎設施
connected_faqs: [future-directions-aied]
created: "2026-12-09T03:18:34-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/institutional-ai-infrastructure"
source_updated: "2026-12-15T17:05:00-05:00"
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
connected_resources: [mindrouter, amplify-genai, canvas-mcp]
technology: [llm, generative-ai, open-source, edtech-platform]
ethics: [privacy]
audience: [administrators, educational technology developers, faculty developers]
level: [higher ed, k 12]
discipline: [information technology]
confidence: high
connected_concepts: [open-source, rag, privacy, governance, edtech-platform, llm, digital-divide, assessment, shadow-ai, critiques-of-ai-in-education]
connected_articles: [huijts-suilen-institutional-ai-sovereignty-gateway-2025, rodenbeck-purdue-on-prem-genai-inference-2025, rahaman-soa-on-prem-ai-gateway-2026, sheneman-mindrouter-institutional-ai-sovereignty-2026, guadalupe-academic-chatbot-local-llm-2026, zulfiqar-iqbal-local-ai-infrastructure-slms-primary-2026, pardos-borchers-institutional-workflows-oecd-2026, mcnamara-aim-cai-continuous-assessment-2026, on-premises-rag-tutoring-business-education-2026, lata-ferpa-compliant-local-llm-autograder, making-ai-work-for-students-ofs-2026, watson-generative-ai-meaning-mediating-infrastructure-2026, badarneh-obstacles-faculty-ai-jadara-university-2026, asare-strategic-foresight-ai-readiness-2026, yang-multi-level-barriers-generative-adoption-2026, natarajan-faculty-readiness-driven-digital-transformation-2026, sumra-institutional-support-students-interest-mediating-2026, gabia-ranking-challenges-adoption-elementary-education-2026, gorbunova-barriers-artificial-intelligence-adoption-instructors-2026, hadyaoui-scalable-adaptive-assessment-collaborative-elearning-2026, elger-usc-aihub-design-empirical-characterization-2026, browser-sized-agents-slm-webllm-tutor-2026]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **機構 AI 基礎設施** —— 機構自行營運的運算、服務、路由與控制層，使模型能在其自身規則下跨教學、研究與行政使用。它涵蓋保存權重的 GPU 與叢集、回應請求的推論伺服器、計量並路由這些請求的 [[llm|閘道]]、讓整體安排可被檢視的模型卡與稽核日誌、把學生紀錄連接到模型的資料管線，以及讓這一切持續運作的人員。它與 [[edtech-platform|教育科技平台]]（面向學習者的容器）或 [[governance|治理]]（約束兩者的政策）並不是同一個物件。

## 值得思考的問題

- 模型在你的機構裡實際在哪裡執行？有人能立刻點名那個不必查資料就能回答的人嗎？
- 下列六種採納形態中，你已經處於哪幾種？你又以為自己處於哪一種？
- 若百分之九十的使用量來自百分之十的使用者，按席位授權或計量閘道哪一種更符合你的預算？而你知道自己的使用屬於哪一種形態嗎？
- 政策文件寫著請求不得離開司法管轄區。你的技術堆疊中有什麼在執行這件事，而不是要求人們自行記得？
- 當一項課程銜接建議出錯時，誰該負責？你的基礎設施是否記錄了足夠的資訊，讓日後能回答這個問題？
- 對一所[[primary-education|小學]]而言，當模型很小、在校舍內執行，而非前沿規模且位於遠端時，什麼會改變？

## 引言

機構在 [[generative-ai|生成式 AI]] 的頭幾年花錢買取用權：這裡一份 [[conversational-ai|聊天機器人]] 授權，那裡一個寫作助理，各自有其條款與資料路徑。結果是一個沒有人能用一句話描述的組合，以及一組沒有任何單一辦公室能回答的問題（那段提示去了哪裡、誰核准了這個模型、我們花了多少錢）。「這一層中介的是意義，而不只是交付工具」的論證，發展於 [[critiques-of-ai-in-education|對教育中 AI 的批判]] 之下。

把 AI 當成基礎設施來處理，就是回應。它意味著共用的服務層、對每個請求套用機構規則的閘道，以及足以看見成本、負載與故障的遙測。文獻中的主張並不是這麼做比較便宜，而是它讓機構成為做決定的那一方——這是另一種主張，也是更難檢驗的一種。

在教學端，機構層主要表現為阻礙。在 31 項關於大學[[language-learning|英語]]教師的研究中，機構的不足產生 68 筆編碼為能力挫折的指涉，學生端則為 51 筆。機構支持佔 23 筆能力滿足的指涉，關係需求則為 5 筆；[[educational-policy-ai|政策]] 不明確或付之闕如，是該回顧指名的四項限制之一，另外三項是止於工具功能的訓練，以及薄弱的同儕支持。一個尚未做決定的機構，被體驗為對能力的威脅，而不是被保留的許可，而這正是「基礎設施讓機構成為做決定的那一方」這項主張的成本面。這些計數反映的是文獻中的關注比重，而不是教師（[[lin-contextual-factors-language-teachers-genai-2026|Lin 等人，2026]]）。

此處蒐集的論文也擴大了什麼算得上基礎設施。其中兩篇涉及聊天與教學的推論，一篇關於註冊組，一篇關於評量紀錄。一旦課程銜接、工作量 [[learning-analytics|分析]] 與證據累積都依賴嵌入向量與模型呼叫，後勤辦公室就和 GPU 機架一樣是堆疊的一部分。論點是：機構在哪裡悄悄把一項決定委派給模型，那裡就是基礎設施。

## 你實際上在選擇什麼

這個領域描述的是六種形態，不是兩種。它們的差別在於誰持有資料、誰能改變模型，以及誰吸收失敗。

**免費外包工具。** 教職員或學生免費使用供應商的服務。加拿大 Contact North 的 [[intelligent-tutoring|AI Tutor]] Pro 是最清楚的案例：免費、匿名、無需帳號，具備討論、[[self-assessment|自我檢查]] 與學習指南建構等模式。Playlab 屬於同一區間，讓[[teacher-role|教育者]]建構以自身 [[curriculum-design|課程]] 為基礎的應用程式，而由供應商代管模型。成本不是零，而是遞延的：沒有機構稽核軌跡、沒有配額控制，條款還可能未經通知就變更。這是適合試辦、卻不適合定居的位置。

**商業教育租戶上的席位。** 學區或大學購買 ChatGPT Edu、Microsoft 365 Copilot、Google Gemini for Education 或類似的租戶。採購快速，SSO 與管理主控台隨附在內，而供應商掌握模型選擇與資料保留。機構獲得身分整合，卻失去繞過供應商路由的能力。

**你自己代管的平台。** [Amplify GenAI](/aied/resources/amplify-genai/) 部署到機構自己的 AWS 帳號，因此文件與對話留在機構控制的基礎設施內，而由供應商提供應用程式。Vanderbilt 的試辦報告約每使用者每月 \$3，涵蓋 1,300 位使用者，其中半數的 token 支出低於 \$1。這種形態買到資料控制，但沒有買到 GPU。

**混合供應商之上的閘道。** 在本地與商業後端之前設一個單一入口，附上配額、SSO、日誌與區域路由。Fontys 以三層建構這件事；[MindRouter](/aied/resources/mindrouter/) 與 SPIN 實作其變體。這是把政策文件變成強制限制的形態，也是需要平台工程師而非採購人員的形態。

**你自己的推論。** GPU、排程器、模型伺服器，以及操作它們的人。愛達荷大學的 MindRouter 是參考案例；喬治亞理工學院的 SPIN 是在 HPC 中心內部下的同一個賭注。這是唯一一種機構不必徵求任何人同意，就能回應傳票、監管者或供應商調價的形態。

**你已在運行的工具裡的 AI。** 一個 Moodle 題型、一個討論平台的 AI 夥伴、一個論文[[feedback|回饋]]工具。組織負擔小，改變一門課一門課地到來，而這也正是它的極限：中心沒有任何東西從中學習。

這些形態彼此嵌套。閘道可以架在代管平台之前；代管平台可以呼叫本地模型；免費工具可以是那個無法為上述任何一項提供理由的試辦。有用的問題不是哪種形態最好，而是每種形態默默替你做了哪個決定。

**這個部門真正的預設值，是供應商租戶上的席位。** 並非每所機構都刻意做出選擇。[[making-ai-work-for-students-ofs-2026|OfS 與 Advance HE（2026）]] 研究 127 所機構，發現多數透過既有的 Microsoft 365 授權提供工具，最常見的是 Copilot Chat，其價值在於封閉環境讓機構資料留在合規範圍內。沒有授權的機構人員轉向更強大的免費工具，有時還帶著學生資料，而參與者指出，今天的免費或低價方案會變成明天未編列預算的漲價。

## 閘道層

三個實作如今以罕見的一致性描述同一個架構動作。

Fontys ICT 的 [[huijts-suilen-institutional-ai-sovereignty-gateway-2025|Huijts 與 Suilen]] 把三件事分開：綁定機構身分的 ChatGPT 式前端、執行預算與區域限制的路由核心，以及由本地與商業模型組成的供應商層。六個月、300 位使用者之後，每月 \$500 的上限從未被突破，而每個工作階段開始時都會顯示一張模型卡，載明能力、代管區域、成本與替代方案。

[[sheneman-mindrouter-institutional-ai-sovereignty-2026|MindRouter]] 把同一個想法推進到排程。請求依角色加權（[[administrator|行政人員]] 10、教師 5、職員 2、學生 1），透過 Weighted Deficit Round Robin 處理，而後端選擇再加上延遲、負載與管理員偏好的軟性分數。閘道保存稽核日誌，並且同時計量能源與 token。

[[rahaman-soa-on-prem-ai-gateway-2026|喬治亞理工學院的 SPIN]] 在 API 邊界把這個切分明確化：僅有 CPU 的虛擬機上跑 LiteLLM 與 PostgreSQL，Slurm 內的 GPU 節點上跑 vLLM 與 Triton，而後端主機、埠與金鑰在請求時從資料庫解析。替換模型變成一次對用戶端不可見的資料庫更新。

這些差異很有啟發。Fontys 治理的是多供應商的組合，MindRouter 治理的是稀缺的共用容量，SPIN 治理的是在一個設計來結束工作的批次排程器上的推論。三者都收斂到同一個主張：API 介面就是契約，其背後的模型可以替換。

## 服務是一種政策，不是一項基準

[[rodenbeck-purdue-on-prem-genai-inference-2025|Purdue 的兩項服務]] 以約 \$100,000 的硬體，讓 10+ 個 [[open-source|開源]] 模型服務超過 1000 位使用者，每月約 40% 活躍。真正重要的決定是團隊保留 Ollama 而非 vLLM，儘管 vLLM 有 4-5 倍的吞吐優勢，因為對一個想嘗試各種東西的社群而言，支援多種模型比原始速度更重要。

SPIN 的負載測試給出圖像的另一半。面對一個模擬引擎、每秒 1000 個並行請求，一台 8 vCPU 的閘道虛擬機達到理想聚合速率的 76%，而 8 個工作節點的裸機達到 98%。代理層很便宜，直到它不再便宜，而那個門檻是可測量的，不是神祕的。

這兩項結果都不能推廣成一條規則。它們確立的是吞吐量、模型廣度與營運簡潔性彼此交換，而這項交換應該刻意做出，而不是從供應商的預設值繼承而來。

## 邊緣改變了論證

[[zulfiqar-iqbal-local-ai-infrastructure-slms-primary-2026|Zulfiqar 與 Iqbal]] 描述一種[[k-12|學校]]規模的替代方案：一台翻新的桌上型電腦或迷你 PC，搭配入門級 GPU，代管一個 1B 到 13B 參數的模型，每台伺服器的指示性價格為數百到數千澳元。他們的經濟論證是一所 400 名學生的學校，無法吸收跨教室累積的雲端 API 成本。他們的誠實之處在於承認並不存在全面的生命週期成本比較，因此這項節省是假設，而不是發現。

在課程規模上，[[on-premises-rag-tutoring-business-education-2026|CourseChat]] 在不同限制下展現同樣的邏輯：保留一個 8B 的正式環境模型，而捨棄無法通過課堂延遲門檻的更大候選模型。[[guadalupe-academic-chatbot-local-llm-2026|Guadalupe、Topón 與 Iza]] 以 3.57 秒達到 5 秒的中位數目標，卻在 p95 以 6.47 秒未達標，並將約 96% 的端到端時間追溯到生成。

在本機執行把隱私問題從契約性變成物理性，卻沒有回答它。一個完整記錄提示的本地部署仍然是一套保留系統；改變的是誰能被強制交出它。

## 後勤辦公室也是基礎設施

[[pardos-borchers-institutional-workflows-oecd-2026|Pardos 與 Borchers]] 主張，[[ai-education|教育中的 AI]] 真正有後果的場域不是聊天視窗，而是註冊組、諮詢辦公室與課程委員會。他們的例子是嵌入向量而不是對話：從選課歷史學習的課程向量、兩個機構向量空間之間的機器翻譯，以及把開放資源對應到標準的標記管線。

數字很具體。以嵌入向量為基礎的轉銜預測驗證了 65 筆既有課程銜接，目前正在 59 所機構與 [[higher-ed|高等教育]] 的四個系統中試辦。學分時數只解釋了感知工作量變異的 6%，而 LMS 活動特徵解釋了 36%。協作式 AI 標記把時間縮短約 50%，卻使準確率降低 35%。

採用研究的發現，是基礎設施規劃者應該記住的。在一項 2×2 實驗中，隱藏低信心的離群建議提高了管理員的接受度與生產力，而要求使用者標記建議則降低了接受度，除非離群值被顯示出來。一個更準確的推薦系統仍可能因為其輸出的呈現方式而失敗，這使介面設計成為基礎設施的一部分，而不是收尾工作。

## 評量作為一個管線問題

[[mcnamara-aim-cai-continuous-assessment-2026|AIM-CAI]] 主張，解讀學習所需的證據早已存在，卻碎裂在無法彼此讀取的系統中。其架構有六個功能層、三個限制單一快照能支持什麼的推論界線，以及七項治理要求，包括可稽核性、不確定性估計與人類覆寫。它是架構而不是部署，作者也這麼說。

[[lata-ferpa-compliant-local-llm-autograder|LaTA]] 提供較窄的案例：一個本地推理模型，把「將學生作品送交供應商」的 [[privacy|FERPA]] 問題移除，而不是加以管理。兩者合起來暗示，評量基礎設施不是學習平台的一項功能，而是一個有自己資料模型與自己失敗模式的獨立問題。這是 [[learning-environments-as-systems|學習環境作為系統]] 的基礎設施層次：決定一項課程層級工具究竟能否維持的那一層。

## 成本、延遲與可見性問題

各項實作反覆出現的主題是，成本與延遲只有在有人為它們裝上儀器時才會變得可見。Purdue 的 \$100,000 硬體數字是一個資本數字，附帶著未言明的人力成本。SPIN 的閘道基準測試界定了代理層的額外負擔，卻對端到端延遲一語不發。[[sheneman-mindrouter-institutional-ai-sovereignty-2026|MindRouter]] 的能源會計報告約 9.4 kW 的正常功耗，對比 14.1 kW 的觀測峰值與 22.1 kW 的理論最大值，而 17 天窗口內的 872,997,430 個 token，依論文中的費率推算，相當於相對商業同類方案每年節省 \$82,843 至 \$251,806。

學區規模的代管平台報告同類型的算術：PSD401 AI Studio 宣稱每 token 成本比商業替代方案低 67% 至 90%。沒有相同的分母，這些數字沒有一個能跨機構比較。可以比較的是「去測量」這個做法本身。

## 主權有公平的向度

閘道可能路由到一個對機構語言處理不佳的本地模型，而隨之而來的沉默並不是中性的。基礎設施論證與 [[digital-divide|數位落差]] 論證在此交會：擁有叢集與人員的機構獲得能力，沒有的機構則吸收供應商以任何價格提供的任何東西。免費方案真正有用，也真正脆弱，這使得把它們當成永久策略，成為一個關於哪些機構能得到服務的決定。

**基礎設施也中介意義。** [[watson-generative-ai-meaning-mediating-infrastructure-2026|Watson、Morgner 與 Brezovec（2026）]] 把生成式 AI 視為中介意義的基礎設施，它把提示、[[rubrics|評分規準]]、回饋與文類重新格式化為溝通上可信的形式，因此採購與稽核必須追問：一個系統認得誰的溝通風格、它把什麼樣的協助正常化，以及關於節奏與打磨的期待是否比支持漂移得更快。

## 對實務的意涵

資深行政主管可以先從指名每個單位實際處於哪種形態開始。六種形態的差別在於誰持有資料、誰吸收失敗，而多數機構同時處於好幾種：給職員的租戶、某個系所的免費工具、另一個系所的代管平台。一份一頁的清單，載明什麼在使用、資料去哪裡、誰能改變模型，比一份只描述其中一種形態的策略文件更有用。

IT 與圖書館主管可以讓閘道成為政策被執行的地方。Fontys、MindRouter 與 SPIN 收斂到同一份契約：一個 API 介面、每使用者配額、身分整合、區域路由，以及在請求送出前顯示的模型卡。活在 PDF 裡的規則與活在路由器裡的規則是不同的物件，而只有後者能在新模型出現時站得住。

財務與採購人員可以在選擇供應商之前先為成本裝上儀器。按席位授權、代管平台與計量閘道獎勵不同的使用形態，而要知道哪一種更便宜，唯一的方法是測量 token、活躍使用者與尖峰負載。Purdue 的服務以約 \$100,000 的硬體達到約 1000 位使用者；一項代管試辦報告約每使用者每月 \$3。沒有相同的分母，這些數字無法比較。

教學與學習中心可以把免費方案上的試辦當成試辦。免費工具是許多教育者之所以能嘗試任何東西的原因，而它們沒有稽核軌跡、沒有配額，條款還可能變更。一項成功的試辦應該移到機構能治理的形態。

沒有資料中心的學校領導仍然可以執行本地模型。一台翻新的桌上型電腦搭配入門級 GPU，可以為一棟校舍代管一個小模型，而隱私的增益是物理性的，不是契約性的。它仍然是一套保留系統，因此日誌與存取依然是設計決定。

系所主管可以看穿聊天視窗。課程銜接、工作量分析、標記與評量紀錄，是機構早已把決定委派給模型的地方，而那些系統需要與聊天機器人相同的治理，通常還受到更少的審視。

## 常見誤解

**「地端部署比較便宜。」** 授權費消失了，硬體、電力、冷卻與人員出現了。Purdue 的服務在任何人領薪操作它之前，硬體就花了約 \$100,000，而人力正是那個不會隨規模縮減的部分。

**「閘道只是一個代理。」** 代理轉發。閘道決定哪個模型、哪個區域、哪份預算、哪位使用者、什麼被記錄，以及使用者在按下送出之前被告知什麼。

**「本地就等於私密。」** 本地性改變的是誰能透過傳票取得資料，而不是資料是否被保留。稽核日誌、提示儲存與管理員存取都是設計選擇，而一個完整記錄的本地部署仍然是一個監控面。

**「買 GPU 就是策略。」** 沒有排程、配額與支援的容量會變成一個佇列。成功的案例描述治理與營運，至少與描述硬體一樣多。

**「AI 問題就是聊天機器人。」** 這批文獻描述的多數機構價值，落在課程銜接、工作量分析、標記與評量紀錄，而在那些地方，從來沒有學生打開過聊天視窗。
