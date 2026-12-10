---
title: "OmniEdu"
created: "2026-11-29T11:25:55-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "4B、9B、27B のオープンな K–12 基盤モデルで、混合データセット、データパイプライン、ファインチューニングの設定、評価ツールキットとともに公開されています。"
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
connected_concepts: [llm-training-and-fine-tuning, open-source, curriculum-design, intelligent-tutoring, scaffolding, multimodal, benchmark]
connected_articles: [omniedu-open-educational-foundation-models-2026]
connected_videos: [omniedu-explained]
contributors: [editor]
translation_of: resources/omniedu
source_updated: "2026-11-29T02:30:00-05:00"
translation_note: "英語ページの自動翻訳です。母語話者による確認はまだ行われていません。"
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

**OmniEdu** は、[[omniedu-open-educational-foundation-models-2026|OmniEdu 論文]]の公開部分です。Qwen をバックボーンとする 4B、9B、27B の 3 つの K–12 モデルを、69,999 例の混合データセット、それを作り出した 6 段階のパイプライン、ファインチューニングの設定、評価ツールキットとともに公開したものです。論文が報告するのはモデルが取るスコアであり、研究室や学区がモデルを自前でホストし、再訓練できるようにするのはリポジトリの側です。

## できること

3 つの規模のいずれかを自分で動かせます。BF16 の重みは safetensors で合計 8.46、17.53、50.96 GiB で、FP8 ビルドはダウンロード量を 37–44% 削減し（5.14、11.09、28.30 GiB）、2026 年 11 月の Pro リリースではローカル推論向けの GGUF ビルドが追加されました。リポジトリには、32,768 トークンのコンテキストで thinking モードを無効にした OpenAI 互換エンドポイント用の vLLM レシピが同梱されています。訓練には非 thinking のテンプレートが使われたためです。`omniedu` Python パッケージは、チャット、画像入力、タスク固有の教授指示、JSONL バッチ実行、そして 12 の教育・一般ベンチマークにわたる評価スイートを包み、自由記述の回答の採点にも対応します。混合データセットは Hugging Face から `core_v6_full_system_prompted` として読み込め、`data_preparation/` と `training/` には、フルパラメータの [[llm-training-and-fine-tuning|LLMの訓練とファインチューニング]]実行を支えるパイプラインと LLaMA-Factory の設定が入っています。

## 対象となる人

API 呼び出しではなく、自分で点検できる再現可能な K–12 のベースラインを求める教員と研究者、自分でホストする重みの上に [[intelligent-tutoring|知的個別指導]]や [[scaffolding|足場かけ]]の層を築く開発者、そして監督の設計を研究するグループです。混合データセットのすべての例が、科目や出典ではなく能力によってラベル付けされているからです。

## 注記と注意点

コードは Apache-2.0 です。重みと、すべての第三者データセットおよびベンチマークはそれぞれ独自のライセンスを保つため、商用展開には別途の検討が必要です。FP8 のダウンロードが小さいことは、配信時のメモリが小さいことを保証しません。Transformers は読み込み時にブロック単位の FP8 重みを展開することがあり、リポジトリがその形式について vLLM を指すのはこのためです。また、視覚タワーは量子化されないままです。著者らは、[[benchmark|ベンチマーク]]のスコアが教室での[[learning-gains|学習効果]]を立証するものではなく、結果に重大な影響がある用途の前には教育者による確認が必要だと述べています。彼ら自身の結果も一様ではありません。独自モデルが依然として足場かけの勝率で上回り、知識状態の診断は 54% 前後で頭打ちです。
