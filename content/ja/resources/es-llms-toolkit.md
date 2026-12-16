---
title: "ES-LLMs Research Toolkit（ES-LLM 研究ツールキット）"
type: resource
summary: "ES-LLMs 個別指導アーキテクチャの MIT ライセンスの再現用ツールキットで、教育的ルール、24 シナリオの安全性ベンチマーク、合成学生シミュレーター、評価ルーブリック、複数 LLM の判定器を収録しています。"
url: https://github.com/nizamkadirteach/aied2026-es-llms
source_code: https://github.com/nizamkadirteach/aied2026-es-llms
author: "Nizam Kadir"
author_url: https://orcid.org/0000-0002-6725-1133
resource_type: [research collection, developer tool, dataset or benchmark]
access: [free]
last_verified: "2026-11-27"
foundations: [agentic-ai]
technology: [llm, intelligent-tutoring, knowledge-tracing]
assessment: [assessment]
ethics: [explainable-ai, trust-calibration]
audience: [researchers, educational technology developers, instructional designers]
level: [middle school]
connected_concepts: [intelligent-tutoring, llm, agentic-ai, knowledge-tracing, assessment, explainable-ai]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/es-llms-toolkit
source_updated: "2026-11-28T05:20:00-05:00"
translation_note: "英語ページの自動翻訳です。母語話者による確認はまだ行われていません。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

**ES-LLMs Research Toolkit** は、[[intelligent-tutoring|知的個別指導]] アーキテクチャの公式な再現用リポジトリで、[[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir（2026）]] で述べられている設計は、[[pedagogy|教育的な意思決定]]を返答の文言から切り離します。コードは MIT ライセンスで、配備できるチューターとしてではなく研究用ツールキットとして構成されています。ルールベースのオーケストレーターと専門エージェント、24 シナリオの[[pedagogical-safety|教育的安全性]]ベンチマーク、4 種類の合成学生アーキタイプを用いたモンテカルロ・[[simulation|シミュレーター]]、7 次元のルーブリックを備えた複数 LLM の判定器、そして論文で用いた人手評価の資料が含まれます。

## できること

`benchmark` フォルダには、ヒントの悪用や話題から外れた妨害のケースを含む 24 シナリオの安全性セットが JSON で入っています。`simulator` は BKT のパラメータから合成学生のセッションを大量に実行します。`evaluator` には判定用のプロンプトと、6 つのフロンティアモデルで対話ログを採点するスクリプトがあり、`metrics` はヒントの効率と制約の遵守を計算します。`evaluation` フォルダには人手評価のルーブリックがあり、`examples` フォルダには匿名化された専門家のスコアとシミュレーション出力が含まれます。Colab ノートブックがパイプラインを実演し、公開サンドボックスはリポジトリからリンクされています。

## 対象となる人

論文の比較を再現したり反論したりしたい研究者と、制約の多い [[llm|LLM]] チューターを作る開発者で、決定論的なオーケストレーターと単一の描画ステップからなる実例を求める人です。インストラクショナルデザイナーはルールと[[rubrics|ルーブリック]]を読むことで、監査可能な [[agentic-ai|マルチエージェント]] の個別指導方針がどのようなものかを知ることができますが、このリポジトリはコースですぐに使えるアプリケーションではありません。

## 注記と注意点

このツールキットは研究用のプロトタイプであり、LMS 統合でもホスト型の個別指導サービスでもありません。実行には Python が必要で、LLM の判定器と描画にはプロバイダの API キーが必要です。MIT ライセンスが対象とするのはコードであり、モデル利用ではありません。サンドボックスと評価データは著者自身による公開物で、このリポジトリにはタグ付きのリリースがなく、2026-11-27 に確認した時点でスターは 2 件でした。そのため、維持された製品ではなく初期の再現パッケージとして扱ってください。ベンチマークとルーブリックはこの論文の教育的ルールを符号化しており、別のチューターを評価するためにそれを使うことは、それらのルールが正しい基準であると仮定することになります。まさにそこが、別の評価で検証すべき問いです。

## 関連する概念

[[intelligent-tutoring|知的個別指導]]、[[llm|大規模言語モデル（LLM）]]、[[agentic-ai|エージェンティックAI]]、[[knowledge-tracing|知識追跡]]、[[assessment|評価]]、[[explainable-ai|説明可能AI]]
