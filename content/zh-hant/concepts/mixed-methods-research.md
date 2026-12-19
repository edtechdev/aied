---
title: 混合方法研究
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/mixed-methods-research"
source_updated: "2026-12-15T07:57:47-05:00"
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
research_method: [survey]
confidence: high
methods: [mixed-methods-research, qualitative-research, quantitative-research, research-methods-aied]
connected_concepts: [research-methods-aied, qualitative-research, quantitative-research, educational-measurement, learning-gains, theory-development-aied, ai-ed-evaluation, student-experience]
connected_articles: [genai-over-reliance-learning-2026, t2i-competence-paradox-2026, fouad-bentley-trust-utility-gap-physics-2026, same-ai-different-pathways, genai-feedback-design-multisite-experiment, hazra-safetutors-pedagogical-safety-2026, becker-chatgpt-typology-physics-2026, edtech-privacy-deferral-2026, bluesky-aied-discourse-social-media-analysis-2026]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **混合方法研究** —— 在單一研究中刻意結合[[quantitative-research|量化]]與[[qualitative-research|質性]]取徑的設計與實務，使兩者的長處互補、弱點相互抵銷。在[[ai-education|教育中的 AI]] 中，混合方法設計被廣泛使用，因為 AI 的影響同時是可測量的（[[learning-gains|學習成效]]、[[student-engagement|學生投入]]）與承載意義的（[[trust|信任]]、[[agency|能動性]]、身分認同）——而單靠一份問卷或一場訪談，都無法同時捕捉兩者。

## 值得思考的問題

- 假設一份問卷顯示學生對某項 AI 工具表示高度滿意，但考試分數並未提升。哪一個數字才「對」？結合量化與質性取徑能讓兩者互相解釋。一場訪談如何說明單靠數字無法說明的事？
- 一種常見看法是：數字客觀、訪談只是軼事，因此量化證據較優越。更好的做法是把兩者視為互補：數字提供廣度與精確性，文字提供深度與意義。一個沒有脈絡的數字，何時會比一場訪談更容易誤導人？
- 有一種設計模式（序列解釋式）先蒐集量化資料，再用訪談解釋令人意外的結果。你能想到某個教育成果在數字上令人費解，直到質性記述揭露其機制為止嗎？
- 三角驗證是核心價值：當獨立的取徑匯聚時，信心上升；當它們分歧時，分歧本身就帶有資訊。你是否曾經遇過關於同一件事的兩個證據來源彼此矛盾——而你從那場衝突中學到什麼？
- 混合方法可以同時捕捉效果（多少學習成效）與意義（信任、身分認同、能動性）——這是任何單一問卷或訪談都無法獨自捕捉的。如果你要研究某項 AI 工具是否有助於學生，你會配對哪些量化與質性問題，並以什麼順序進行？

## 引言

混合方法設計整合了量化方法的廣度、精確性與因果力量，以及質性方法的深度、脈絡與意義。其價值主張是**三角驗證**：當獨立的取徑匯聚於同一結論時，信心隨之提高；當它們分歧時，分歧本身即具資訊量。

在 394 項[[generative-ai|GenAI]] 高等教育研究中，213 項（54%）採用混合方法，109 項（28%）為量化設計，72 項（18%）為質性設計——這是該領域最常見的選擇（[[mapping-genai-higher-ed-scoping-review|Lin 等人（2026）]]）。

## 常見的設計模式

- **序列解釋式（QUAN → qual）。** 先蒐集量化資料，再以質性資料解釋或脈絡化令人意外或顯著的量化發現。[[genai-over-reliance-learning-2026|一項關於 GenAI 與永續學習的混合方法研究]] 將三波問卷與教育者訪談配對，以解釋「從增進到過度依賴」的量化模式。
- **序列探索式（QUAL → quan）。** 質性工作建構理論、產生假設，或為後續以量化方式檢驗的工具設計提供依據。[[becker-chatgpt-typology-physics-2026|一份 ChatGPT 採用的質性類型學]] 產生的類別，可為後續問卷設計提供依據。
- **具測量恆等性的探索式序列設計。** [[trust-calibration-genai-collaborative-regulation-2026|Bu 與 Li（2026）]] 編碼訪談以辨識該模型的四個向度，據此建構一份 22 題的工具，然後在 642 人的分析樣本上檢驗性別與學科領域之間的形貌、量尺與純量恆等性。此設計顯示質性取徑支撐一份[[self-report-measures|問卷工具]]，而恆等性檢定確認各構念在不同群體間的行為一致。
- **匯聚／平行式。** 量化與質性取徑同時進行，並在分析階段整合。[[t2i-competence-paradox-2026|能力悖論研究]] 平行使用講師焦點團體、學生問卷與後續訪談；[[fouad-bentley-trust-utility-gap-physics-2026|信任—效用落差研究]] 則結合問卷與訪談證據，探討[[physics-education|物理]]系學生對 AI 的採用。
- **機器生成的量化取徑。** [[zhang-interview-informed-llms-survey-response-modeling-2026|Zhang 等人（2026）]] 在匯聚設計下，從參與者的訪談逐字稿生成 BREQ 量化取徑，這是一條不單靠人力勞動的整合路徑。[[llm|LLM]] 與人類的相關性介於中至高（ρ = .5 至 .73），題目、個人與測驗層級的 RMSE 量化了與人類回應的距離，而反向措辭的第 6、7、11 題標示出最清楚的三角驗證效益，指出訪談與問卷證據分歧之處。

## 混合方法在研究中的樣貌

- **解釋機制。** [[same-ai-different-pathways|Shen（2026）]] 結合不同取徑，拆解 AI 中介學習在跨學科—機構脈絡中的機制，而在那裡單憑量化差異會顯得難以理解。
- **以經驗補足成果資料。** [[hazra-safetutors-pedagogical-safety-2026|AI 家教安全]] 將量化傷害指標與[[pedagogy|教學]]傷害的質性記述配對；[[t2i-competence-paradox-2026|Liu 等人，2026]] 則把量化問卷結果與質性的身分協商記述配對。
- **整合而不合併。** [[wang-reflective-ai-use-engagement-programming-2026|Wang 與 Zhao（2026）]] 協調一份問卷（N = 131）、66 份批判性投入文本的人工編碼，以及程式設計日誌（N = 1,423）；這些資料來自不同樣本且從未合併，研究把無 AI 的軌跡分支指派為邊界檢定的角色，而非驗證性的角色。每一條取徑都被賦予一項不同的推論任務，而不是並排報告。
- **設計與評估。** [[genai-feedback-design-multisite-experiment|一項關於 GenAI 回饋設計的多站點實驗]] 結合實驗性的成果測量與來自學習者的質性回饋，把量化效果估計與設計指引整合起來。
- **大型試驗中的過程證據。** [[mata-sustaining-ai-enabled-student-support-2026|Mata 等人（2026）]] 將系統觀察與行政人員討論，對照一項為期四年、涵蓋八個學期 8,708 名學生的隨機評估計畫，其檢定力足以偵測 0.05 個標準差的效果，因此同一項研究既解釋了讓[[conversational-ai|聊天機器人]] 計畫得以持續的組織條件，也報告了對 GPA 與續讀率界線嚴謹的虛無結果。
- 一條取徑也可能失去它原本為之蒐集的比較。在一項橫跨三校的配對問卷中，34 位教職員與 234 或 235 位學生回答了十組平行題項，接著 33 位教職員與 121 位學生的自由文字被彙整進同一次主題分析。評分可以依角色比較；記述卻不能。兩者之間的分歧——教職員對偵測器的評分高於學生，而兩個角色的開放式文字都不支持偵測器——最終無法解釋。整合要求[[qualitative-research|質性取徑]] 承載量化取徑所比較的分組變項（[[roe-genai-future-feedback-student-staff-perspectives-2024|Roe 等人，2024]]）。

- **三角驗證一個政策現象。** 一項關於 EdTech 中學生隱私遞延的研究，將十二場半結構化訪談與一份 48 個平台的文件稽核配對，該稽核由兩位編碼者評分以計算評分者間信度（Cohen's κ 平均 = 0.781），並以訪談解釋[[privacy|隱私]]為何被延後，以稽核顯示遞延所產生的揭露模式。這是一種匯聚設計，其中任一取徑都無法獨自支持該主張（[[edtech-privacy-deferral-2026|Nair 與 Greenstadt，2026]]）。

## 優勢與限制

- **優勢：** 三角驗證提高信心；量化的廣度加上質性的深度；能解釋意外的結果，並銜接機制與量級；同時產出效果與意義；非常適合複雜、具脈絡的 AI 教育現象。
- **限制：** 複雜、耗費資源，且方法論要求高；若各取徑只是並排報告而未真正融合，整合可能流於表面；仍繼承各取徑的弱點（例如問卷的自我報告偏誤、訪談的研究者依賴）；需要同時精通兩種方法論傳統。
- **限制推論的叢集限制。** [[human-ai-collaboration-academic-writing-2026|Alshehri 等人（2026）]] 指派兩個完整班級（n = 31、n = 22），因此只有兩個叢集時，所報告的 t 檢定忽略了組內嵌套，多層次模型也無法估計，使顯著性檢定對該設計能支持什麼過於樂觀。
- **工具選擇可能翻轉一條計算取徑。** VADER 與微調後的 RoBERTa 對同一則貼文給出相反的價性（VADER 下為 0.9413 的強正向，RoBERTa 下為 −0.9209），因此一個語料庫的量化解讀可能取決於使用哪個分類器（[[bluesky-aied-discourse-social-media-analysis-2026|Geraili Meykola 等人，2026]]）。

## 與更廣方法論地景的關係

混合方法位於[[quantitative-research|量化]]與[[qualitative-research|質性]]傳統之間，汲取兩者之長，同時加上刻意整合的設計紀律。它是對一項體認的方法論回應：AI 教育現象既有效果也有意義——而當廣度與深度結合時，這個領域進展最快（見[[research-methods-aied|研究方法]]）。它連結到[[educational-measurement|教育測量]]（量化工具）、[[theory-development-aied|理論發展]]（質性理論建構）與[[ai-ed-evaluation|AI 教育評估]]（整合成果與經驗證據）。

## 對實務的意涵

研究者可以在資料蒐集之前即說明整合點，而不是並排報告兩條取徑。把一條取徑讀成另一條的證明，會讓配對變成重複。

研究者在比較角色時，可以把分組變項留在質性取徑內。當自由文本跨教職員與學生合併時，評分的分歧就無法被詮釋。

方案領導者可以在樣本不同時，要求每條取徑承擔一項不同的推論任務。問卷、編碼文本與平台日誌可以在不合併的情況下協調，只要一條取徑作為邊界檢定，另一條解釋機制。

管理者可以為整合時間編列預算，並預期研究者具備兩種傳統的熟練度。整合是設計中代價高昂的部分，而淺薄的並排報告是常見的失敗。

研究者可以報告叢集數與任何計算取徑背後的分類器。兩個完整班級會使顯著性檢定過於樂觀，而兩個情感模型對同一則貼文給出相反的效價。

政策制定者可以在依據群體比較行動之前，先問一項工具是否經過跨群體的不變性檢驗。由訪談主題建構的量表，可以檢查它是否在任何地方都測量同一個構念。

## 常見誤解

- **「混合方法是 AI 教育研究中的小眾選擇。」** 在 **394 項 GenAI 高等教育研究**中，混合方法是**最常見的研究設計（213 項，54%）**，其次是量化（109 項，28%）與質性（72 項，18%）。這個領域的主流設計，並不是其方法論爭辯所預設的那一種。
- **「觀察與訪談證據可以承載關於系統的主張。」** 將系統觀察與[[administrator|行政人員]]討論，對照一項**為期四年、涵蓋八個學期 8,708 名學生的隨機評估**，其檢定力足以偵測 **0.05 個標準差**的效果，顯示質性取徑無法獨自做到的事：可靠地偵測小幅效果。混合方法並不是在取徑之間轉移檢定力的方式。
- **「三角驗證意味著兩個弱方法可以構成強主張。」** 配對的價值在於每條取徑回答不同的問題。一項同時執行兩者、再把質性發現報告為量化發現之確認的設計，並沒有進行三角驗證，只是重述。
- **匯聚可以是一條納入規則，而不是一套敘事。** [[liu-auditable-assessment-preservice-2026|Liu（2026）]] 只有在某項重新設計優先事項出現在五個獨立來源中至少兩個、且出現在一個面向實施的來源時，才予以計入，因此單憑知覺無法將它提升。

