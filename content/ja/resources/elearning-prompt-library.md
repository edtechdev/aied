---
title: "eLearning プロンプト ライブラリとActionMap Prompt Studio"
created: "2026-11-23T09:12:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Sunil Iyer による 2 つのインストラクショナル・デザイン向けリポジトリ。適用する学習理論でタグ付けされたコピー＆ペースト用 AI プロンプト 22 件のライブラリと、パフォーマンス目標と SOP から JSON プロンプトを組み立て、モデルの返答を固定のアクセシブルなシェルで描画するブラウザ専用ビルダー ActionMap Prompt Studio です。"
url: https://github.com/linuxsunil/elearning-prompt-library
source_code: https://github.com/linuxsunil/elearning-prompt-library
author: "Sunil Iyer"
author_url: https://github.com/linuxsunil
resource_type: [prompt or gem library, application]
access: [free]
license: "MIT"
last_verified: "2026-11-23"
foundations: [ai-literacy, learning-design]
pedagogy: [learning-theories]
technology: [generative-ai, prompt-engineering]
audience: [instructional designers, educational technology developers, curriculum designers]
connected_resources: []
translation_of: resources/elearning-prompt-library
source_updated: "2026-11-28T17:58:00-05:00"
translation_note: "英語ページの自動翻訳です。母語話者による確認はまだ行われていません。"
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]

---


*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

**eLearning プロンプト ライブラリ** は Sunil Iyer による GitHub リポジトリで、インストラクショナル・デザイナー、eLearning 開発者、L&D プロジェクト・マネージャー向けに書かれた [[prompt-engineering|AI プロンプト]] を集めています。22 個のプロンプトファイルが 7 つのカテゴリ・フォルダに分かれています。[[learning-design|インストラクショナル・デザイン]]、コンテンツ開発、Articulate Storyline と Rise、評価、プロジェクト管理、QA とレビュー、AI メディアです。各ファイルは角括弧のプレースホルダーを伴うコピー＆ペースト用のブロックで、それぞれが適用する[[learning-theories|学習理論]]を名乗っています。付属のリファレンス文書には 6 つの系統に分かれた 60 の理論が挙げられています。著者の主張は、汎用のプロンプトは教育らしく見えながら人々の学び方に根ざしていないコンテンツを生むというもので、すべてのプロンプトに名指しの理論をタグ付けすることがこの一式を使いものにしている、というところにあります。

**ActionMap Prompt Studio** は同じ著者によるブラウザ専用の相棒で、[linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio) にあります。パフォーマンス目標と元になる手順を受け取り、同じ 60 の理論から主理論と副理論を選び、出力を JSON に限定したマスター・プロンプトを組み立てます。プロンプトは手作業で Gemini、Claude、[[generative-ai|ChatGPT]] にコピーされ、返答が貼り戻され、固定のコース・シェルがそれを単一の自己完結した `.html` ファイルに描画します。サーバー上では何も動かず、API キーも不要です。

## できること

ライブラリはツール別ではなく、制作作業別に整理されています。インストラクショナル・デザインのプロンプトは、[[bloom-taxonomy|Bloom のタキソノミー]]に照らしたギャップ分析、認知負荷の監査、SME のメモから授業案への変換、理論の選択、Gagné の 9 出来事モジュールの設計、アクション・マッピング、UDL アクセシビリティ監査を扱います。コンテンツのプロンプトは、ストーリーボードの骨組み、ナレーション・スクリプト、ARCS モチベーションの見直しを作ります。Storyline と Rise のプロンプトはトリガー論理、Rise ブロックの順序、HTML5 インタラクション仕様に取り組み、評価のプロンプトは分岐シナリオ、問題バンク、Kirkpatrick 評価計画を扱います。プロジェクト管理の 2 件と QA の 2 件が一式を締めくくります。

プロンプトはツール非依存で、README は Claude、ChatGPT、Gemini のいずれでも動作すると記しています。貢献ガイドでは、各作者に反復のヒントを載せた短い「Notes」を 3 〜 5 件求めています。

スタジオは同じ理論一式を 3 段階の制作経路に変えます。目標と SOP を入力すると、判断エンジンが理論を選び、改訂版 Bloom の動詞ルールと grade 8（中学 2 年相当）の読みやすさ上限をプロンプトに埋め込みます。そのプロンプトをモデルにコピーし、JSON を貼り戻します。レイアウトはシェルが供給するので、マークアップの下手なモデルでもページを壊せません。

リポジトリには、1 つの原資料——フィッシング対応の SOP——から作った 2 つの書き出しが含まれます。フリップカードと正誤判定を備えた受動的な学習ページと、偽装された役員メールから始まりタイムラインで結果を示すアクション・マッピング済みのシミュレーションです。この 2 つは著者の主張を最も明快に示す例ですが、独立した検証ではなく著者自身による比較です。

出力は単一の HTML ファイルで、README によればウェブ配信、Rise 360 への埋め込み、SCORM ラッピングに向きます。

## 対象となる人

空のプロンプト欄ではなく、理論をタグ付けした出発点を求めるインストラクショナル・デザイナーと教育技術開発者、そして Articulate Rise や Storyline のコースを作る L&D チームです。どの理論が案件に合うかをすでに知っていて、プロンプトの足場が欲しい人に向いています。成人と[[professional-training|職場学習]]を狙った専門制作向けの一式であり、学生向けの教室ツールではありません。

スタジオは同じ人が後の段階、成果物が文書ではなくシナリオになる場面に向きます。元になる手順を求めるので、教育ツールである前に職場やコンプライアンスのツールです。

## 注意事項

- **件数が食い違っています。** ライブラリの README バッジとカテゴリ表はどちらも 23 件と言っていますが、リポジトリにある Markdown のプロンプトファイルは 22 件で、自前の索引表も 22 で止まっています。
- **理論のタグ付けは著者自身の対応づけです。** プロンプトが名乗った理論を実際に適用していると裏づけるものはありません。「エビデンスに基づく」「制作就緒」は著者の主張であり、各出力はコースに入れる前に専門内容の確認が必要です。スタジオの 60 理論のライブラリも同じ未検証の対応づけです。
- **アクセシビリティは主張であって監査ではありません。** スタジオのシェルは固定で WCAG 2.1 AA 準拠と説明されていますが、第三者の確認は報告されていません。モデルが書いたページよりましな出発点として扱い、準拠の記録とは考えないでください。
- **デモの比較は著者のものです。** 1 つの SOP からの 2 つの書き出しは、受動的なページとアクション・マッピング済みのシミュレーションを並べています。後者がより多く教えるかどうかは測られていません。
- **ライセンスが 2 つで異なります。** プロンプト ライブラリは MIT ライセンスで、帰属表示を条件に自由に複製・改変できます。スタジオのリポジトリはライセンスを明示していないため、コードは読めても再利用の許諾はありません。
- **ごく新しく、未検証です。** ライブラリは貢献者 1 名、スター 2 つで、2026 年 11 月 15 日に作成されました。スタジオは 2026 年 11 月 26 日に作成され、コミット 8 件、スター 2 つです。どちらもリリースは公開されていません。採用数は 2026 年 11 月 28 日時点で読んだ値です。
- **モデル依存です。** スタジオの出力品質はモデルが返す JSON にかかっています。壊れた返答も不適切な理論の選択も、そのままシェルに入ります。
