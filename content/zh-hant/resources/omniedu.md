---
title: "OmniEdu"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/omniedu"
source_updated: "2026-11-29T02:30:00-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "以 4B、9B 與 27B 規模釋出的開放 K–12 基礎模型，連同指令混合資料、資料流程、微調設定與一套評測工具一起發布。"
url: https://github.com/haolpku/Omni-Edu
source_code: https://github.com/haolpku/Omni-Edu
author: "Hao Liang, Qihan Lin, Meiyi Qiang, Linzhuang Sun, Hengyi Feng, Mingrui Chen, Sizhe Qiu and Wentao Zhang"
resource_type: [developer tool, dataset or benchmark]
access: [free]
license: "Apache-2.0 for the code; model weights and third-party datasets keep their own licenses"
last_verified: "2026-11-29"
technology: [llm-training-and-fine-tuning, open-source, intelligent-tutoring, multimodal]
foundations: [curriculum-design]
pedagogy: [scaffolding]
methods: [benchmark, ai-ed-evaluation]
level: [k 12]
audience: [instructors, researchers, software developers]
confidence: high
connected_videos: [omniedu-explained]
connected_concepts: [llm-training-and-fine-tuning, open-source, curriculum-design, intelligent-tutoring, scaffolding, multimodal, benchmark]
connected_articles: [omniedu-open-educational-foundation-models-2026]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**OmniEdu** 是[[omniedu-open-educational-foundation-models-2026|OmniEdu 論文]]的釋出端：三個以 Qwen 為骨幹的 K–12 模型，規模為 4B、9B 與 27B，連同 69,999 筆示例的指令混合資料、產出它的六階段流程、微調設定與一套評測工具一起發布。論文報告的是模型得分；程式碼儲存庫才是讓實驗室或學區得以自行託管並重新訓練的部分。

## 你可以用它做什麼

自行執行三種規模中的任何一種。BF16 權重以 safetensors 計分別為 8.46、17.53 與 50.96 GiB，FP8 版本把下載量減少 37–44%（5.14、11.09 與 28.30 GiB），2026 年 11 月的 Pro 版本另加入供地端推論使用的 GGUF 版本。儲存庫附有 vLLM 配方，可在關閉思考模式下以 32,768 權杖脈絡提供 OpenAI 相容端點，因為訓練使用的是非思考範本。`omniedu` Python 套件包裝了聊天、影像輸入、各任務的教學指令、JSONL 批次執行，以及涵蓋十二項教育與通用基準的評測套件，並為開放式作答提供評分。指令混合資料可從 Hugging Face 以 `core_v6_full_system_prompted` 載入，`data_preparation/` 與 `training/` 則存放完整參數[[llm-training-and-fine-tuning|微調]]執行背後的流程與 LLaMA-Factory 設定。

## 適用對象

想要一個可檢視、可重現的 K–12 基準，而不是一次 API 呼叫的教師與研究者；在自己託管的權重上建立[[intelligent-tutoring|智慧家教]]或[[scaffolding|鷹架]]層的開發者；以及研究監督設計的團隊，因為混合資料中每一筆示例都是依能力標註，而不是依科目或來源標註。

## 注意事項與限制

程式碼為 Apache-2.0；權重與每一份第三方資料集和基準各自保留其授權，因此商業部署需要自行審查。較小的 FP8 下載不保證較低的服務記憶體——Transformers 可能在載入時解壓縮分塊 FP8 權重，這也是儲存庫針對該格式指向 vLLM 的原因，而視覺塔維持未量化。作者聲明[[benchmark|基準]]分數不能證明課堂[[learning-gains|學習成效]]，且輸出在具後果的使用前需經教育工作者審閱。他們自己的結果也不平均：專有模型在鷹架勝率上仍領先，知識狀態診斷最高約 54%。
