---
title: 強化學習
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/reinforcement-learning"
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
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer]
pedagogy: [active-learning, scaffolding]
technology: [adaptive-learning, intelligent-tutoring, llm, personalized-learning]
ethics: [pedagogical-safety]
level: [special education, k 12, higher ed]
confidence: medium
connected_concepts: [intelligent-tutoring, student-experience, stem-education, self-regulated-learning, scaffolding, active-learning, edtech-platform, higher-ed, learning-analytics, open-source, pedagogical-safety, llm-training-and-fine-tuning, ai-technologies]
connected_articles: [history-aware-student-simulation, q-learning-lab-rl-teaching, singh-eduqwen-pedagogical-rl-2026, residencyrl-clinical-rl-training-2026, learnlm-improving-gemini-learning, adaptive-scaffolding-cognitive-engagement-its, riedmann-reinforcement-learning-education-review-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **強化學習** —— 透過獎勵訊號訓練 AI 家教與代理：[[special-r1-rl-special-education|Lee et al., 2026]]、[[singh-eduqwen-pedagogical-rl-2026|Singh et al., 2026]]、[[pedagogical-safety-rl|Olukolaa et al. (2026)]] 與 [[ai-coaching-rl-skill-development|Wang et al. (2026)]] 讓 RL 對齊[[pedagogy|教學]]目標，包括安全與[[transfer-of-learning|技能遷移]]（[[intelligent-tutoring|AI 家教]]、[[agentic-ai|代理式 AI]]）。

## 值得思考的問題

- RL 家教是靠最大化獎勵訊號來「學會」該做什麼。在閱讀之前，你認為一個以獎勵為最佳化目標的 AI 可能哪裡出錯——特別是當獎勵是「學生按下繼續」或「現在答對」這類東西的時候？
- 獎勵設計編碼了教育價值。如果你必須指定 AI 家教應該最大化的獎勵，你會把什麼放進去——而你的獎勵又會不小心忽略什麼，或錯誤地獎勵什麼？
- RL 訓練代理做長跨度的連續決策（給哪個提示、何時提高難度、如何安排節奏），而不是回答單一問題。這與你可能天真地加以獎勵的「每一刻是否正確」有何不同——而這個差異為何對學習重要？
- 家教的獎勵可以把安全限制內建在其中，使策略被支付報酬的目標無法凌駕學習者的[[well-being|身心福祉]]。想一想，一個以獎勵為最佳化目標的家教可能展現哪種「有幫助」的行為，實際上卻在教學上有害（例如為了衝高完成率而直接給出答案）。你的安全界線會畫在哪裡？
- 獎勵最佳化可以保住、也可以摧毀[[desirable-difficulties|合意困難]]，取決於設計。就你的經驗，「學生完成任務」與「學生學會」是同一件事嗎？你在哪裡看過某個 AI 為了前者而最佳化，卻侵蝕了後者？

## 引言

## 強化學習在 AIED 中如何運作

強化學習（RL）透過獎勵期望的行為來訓練代理——代理經由試誤，學得一個能最大化累積獎勵的策略。在[[ai-education|教育中的 AI]] 裡，RL 用來訓練家教代理與學習夥伴，其決策在一次會談中層層相扣——給哪個提示、何時提高難度、如何安排練習節奏——而不是一次只解決一個答案。這使 RL 非常適合[[adaptive-learning|適性學習]]與[[intelligent-tutoring|AI 家教]]這類長跨度教學決策很重要的情境。

## 已記錄的應用

- **對齊教學目標的 RL。** [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] 採用 RL-SFT-RL 流程訓練一個「引導」而非「給答案」的模型，使獎勵與教學目標對齊；[[special-r1-rl-special-education|Lee et al., 2026]] 把 RL 應用於[[special-education|特殊教育]]的家教設計。
- **在遵循教學指令上，RL 勝過監督式微調。** LearnLM 的訓練發現，基於偏好的 RL 明顯比單獨使用 SFT 更有效，因為偏好判斷能捕捉長對話中依情境而異的細微差異，而帶有指令標籤的監督資料只能部分處理這些差異（[[learnlm-improving-gemini-learning|LearnLM Team (2025)]]）。
- **安全與技能遷移。** [[pedagogical-safety-rl|Olukolaa et al. (2026)]] 把安全限制整合進以 RL 為基礎的家教，使獎勵最佳化不會犧牲學習者的身心福祉；[[ai-coaching-rl-skill-development|Wang et al. (2026)]] 展示了由 RL 驅動的教練如何支持真正的技能發展與遷移。
- **獎勵漏掉什麼，就決定了誰受益。** [[adaptive-scaffolding-cognitive-engagement-its|Tithi et al. (2026)]] 發現，一個以測驗分數與時間效率為獎勵的深度 RL 家教，在後測上與 BKT 啟發式方法打成平手（A = .58 兩者皆同，對照 65.7），但只把 4% 的訓練題目分配給建設性的錯誤範例修正，且偏好[[prior-knowledge|先備知識]]高的學生。
- **模擬與練習。** [[history-aware-student-simulation|Duan et al., 2026]] 與 [[q-learning-lab-rl-teaching|Jueng (2026)]] 使用 RL 與[[simulating-students|模擬學生]]來訓練與評估[[pedagogical-agent|教學代理]]，把 RL 連結到[[student-modeling|學生建模]]與[[learning-analytics|學習分析]]。

- **長跨度、以安全加權的 RL。** [[residencyrl-clinical-rl-training-2026|ResidencyRL（Liévin et al., 2026）]] 最佳化完整的 60 回合臨床會談——遠超同期[[conversational-ai|對話系統]]≤12 回合的跨度——並以對齊安全的獎勵與對抗式模擬病人對練，使診斷準確率提升 7.0%，並把漏掉紅旗徵象的比率降低約三分之一。

## 領域整體的證據

一項符合 [[meta-analysis-systematic-review|PRISMA]] 標準的[[riedmann-reinforcement-learning-education-review-2026|教育中 RL 的系統性回顧（Riedmann, Schaper & Lugrin, 2025）]] 綜合了 89 項研究（2000–2024），發現 2016 年之後[[adaptive-learning|適性學習]]與[[intelligent-tutoring|AI 家教]]的應用急遽成長，且集中在 STEM（尤其是[[math-education|數學教育]]）。該回顧指出，無模型 RL 居於主流（n = 72），其中 Q-learning 是最常見的演算法，但古典 RL 的效果比深度 RL 更為一致（呈現顯著優勢的論文為 61% 對 36%）。適性化機制分為內容排程（n = 53）與引導相關（n = 36）兩類，RL 在引導上更常勝過基線，而學習增益——尤其是標準化學習增益——是最有效的獎勵來源。該回顧也警告，超過半數研究（n = 54）略過了統計檢定，因此該領域的成長已超出其方法學嚴謹度的步伐。

## 與 AIED 設計的關聯

RL 支撐了許多現代[[agentic-ai|代理式 AI]] 與[[intelligent-tutoring|AI 家教]]的設計，因為代理必須最佳化長期的學習，而不是單一正確回應。它連結到[[llm-training-and-fine-tuning|LLM 訓練與微調]]（RL 作為一種訓練方法）、[[scaffolding|鷹架]]（保住合意困難的獎勵設計），以及[[self-regulated-learning|自我調節學習]]（幫助學習者調節自身策略的代理）。由於獎勵設計編碼了教育價值，AIED 中的 RL 研究與[[pedagogical-safety|教學安全]]、以及家教行為是否[[equity-in-ai-education|公平]]的考量，緊密相連。

## 對實務的意涵

課程主管可以詢問供應商或開發團隊，家教的獎勵分數評的是哪些行為，因為獎勵陳述了設計重視什麼、忽略了什麼。

教學設計者可以把目標錨定在學習增益，而不是完成度或時間效率，並指明該政策應保留的建構性活動。

課程主管可以依先備知識檢查安置效果，因為以分數與速度為獎勵的政策，可能把支持導向原本就表現良好的學生。

教師可以把安全限制留在家教獲得報酬的條件之中，使投入增益不能凌駕於學習者的身心福祉。

教學設計者可以在政策訓練所用的整個序列上評估它，因為目標即使在短期分數看起來正確時，也可能在長時程上被錯誤設定。

研究者可以要求研究報告其獎勵條件並加以檢驗，因為該領域的回顧發現許多研究略過了統計檢定。

## 常見誤解

**「與基線打平，就代表 RL 策略學到了值得擁有的東西。」** 那只代表獎勵被滿足了。一個家教可以在後測上與 BKT 啟發式方法打成平手（**A = .58 兩者皆同**），卻只把 **4% 的訓練題目送去建設性的錯誤範例修正**，並偏好成本較低的互動。策略最佳化了它被支付報酬的目標，而它被支付報酬的目標排除了那項有生產力的活動。

**「獎勵函數只是技術細節。」** 它就是教學規格。獎勵加權什麼，策略就會做什麼，因此在分數、時間效率、投入與修正之間做選擇，需要對「學習是什麼」有明確立場——這是一個被編碼成數字的[[curriculum-design|課程]]決定。

**「時間跨度越長就越好。」** 長跨度能促成短跨度做不到的事，同時也要求獎勵在整個序列上都正確。[[residencyrl-clinical-rl-training-2026|ResidencyRL]] 最佳化完整的 **60 回合臨床會談**，遠超同期對話系統 ≤12 回合的跨度，這提高了（而非降低了）目標設定錯誤的代價。

**「教學是序列性的，所以 RL 是適合家教的恰當形式化方法。」** 序列性是必要條件，而非充分條件；真正的限制在於獎勵的效度。目標設定良好而策略較弱，勝過策略強大卻對上錯誤的目標。
