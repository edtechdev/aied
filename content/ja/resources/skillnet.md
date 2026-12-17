---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-04T10:43:15-05:00"
type: resource
summary: "トピックまたはアップロードした文書から、レッスン、演習、出典に基づくチューター、OpenUI でその場で生成されるインターフェースを組み立てる、オープンソースのセルフホスト型コースビルダー。"
url: https://skillnet.es/
source_code: https://github.com/ANFAIA/SkillNet
author: "ANFAIA"
author_url: https://skillnet.es/
resource_type: [custom app builder, application, ai tutor, developer tool]
access: [free]
license: "Apache-2.0"
last_verified: "2026-12-04"
technology: [adaptive-learning, generative-ai, personalized-learning, open-source]
level: [higher ed, adult learning]
audience: [instructors, learners, educational technology developers]
confidence: high
connected_concepts: [adaptive-learning, generative-ai, personalized-learning, open-source]
contributors: [editor]
translation_of: resources/skillnet
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "英語ページの自動翻訳です。母語話者による確認はまだ行われていません。"
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

**SkillNet** は ANFAIA プロジェクトによる[[open-source|オープンソース]]の適応型コースシステムで、Apache 2.0 の下で公開され、Docker を使って自前のインフラで動きます。トピックを与えるか、PDF、DOCX、Markdown、TXT の資料をアップロードすると、レッスンと演習を備えたコースを組み立て、登録済みの出典を検索して来歴を返すチューターを配置し、登録、試行、習熟度を記録します。サイトはこのリリースを開発中と表示しています。

## できること

特徴はインターフェースにあります。SkillNet は、モデルが出力するインターフェースマークアップのための簡潔でストリーミング優先の形式である OpenUI Lang を持つ生成 UI フレームワーク、[OpenUI](https://github.com/thesysdev/openui) で各学習体験を構成します。コンポーネントライブラリがプロンプト指示に変換され、レンダラーがトークンの到着に合わせて結果を描画します。SkillNet は実際のパッケージ `@openuidev/react-lang@0.2.9` と `@openuidev/lang-core@0.2.10` を正確なバージョンに固定し、ビルド手順で自身のフロントエンドコンポーネントカタログからプロンプトを生成し、返された方言を自身が登録するコンポーネント上に描画します。適応に関する文書ではリアクティブ層を切ったままにしています。ツールプロバイダーも、アクションも、モデルへ戻る状態更新もないため、インターフェースは学習者ごとに変わりますが、互いに会話することはありません。学習コンポーネントは、教育向けに作られた React コンポーネントライブラリである Didact の固定されたサブセットから来ています。プロバイダーを設定すると、ポッドキャスト、インフォグラフィック、スライドデッキ、ナレーション付き動画も生成し、REST API と任意の A2A および MCP アダプターによって他のツールから動かせます。

## 対象となる人

API を呼ぶのではなくスタック全体を点検して自前でホストしたい[[adaptive-learning|適応学習]]のチーム。空のモデルから始めるより自分の資料をアップロードしたいインストラクターとコース設計者。そして[[generative-ai|生成 UI]]を実用的なパターンとして関心を持つ開発者です。これはモデルが生成したテキストではなく、モデルが生成したインターフェースを描画する、公開済みの学習製品だからです。教室や個人学習と並んでサイトが挙げている、組織のオンボーディングにも向いています。

## 注記と注意点

セルフホストがアクセスの前提です。ソフトウェアは無料ですが、モデルの推論費用は OpenAI 互換のプロバイダーかローカルモデルを通じて自分で負担します。OpenUI は 0.2.x の API にあり、統合する側も破壊を前提としているため、SkillNet は正確なバージョンを固定し、ドリフトテストを保っています。リアクティブ層が無効なことは[[personalized-learning|パーソナライゼーション]]にとって実際の制約です。システムは学習者が見るインターフェースを変えられますが、その中で行為させ、その結果を戻すことはできません。サイト自身の位置づけでは、インタラクティブな体験をうまく生成するのは依然として高コストで遅く、初期の例は一般的な能力ではなくデモンストレーションです。

## 関連する概念

- [[generative-ai|生成AI]]
- [[adaptive-learning|適応学習]]
- [[personalized-learning|パーソナライズド・ラーニング（個別最適化学習）]]
- [[open-source|オープンソース]]
