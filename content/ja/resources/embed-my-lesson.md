---
title: "EmbedMy Lesson"
created: "2026-12-13T14:40:00-05:00"
updated: "2026-12-13T14:40:00-05:00"
type: resource
summary: "ChatGPT、Claude、Grok 向けのオープンソースのアプリとコネクターで、説明した授業をその場で再生できる H5P アクティビティ（55 種類のコンテンツタイプのいずれか）に変えてチャットの返信の中に収め、Moodle や WordPress 用の .h5p ファイルを返します。"
url: https://embed-my.org/
source_code: https://github.com/embed-my/website
author: "Missing Elements"
author_url: https://embed-my.org/support/
resource_type: [application, developer tool]
access: [free]
license: "MIT (site and H5P Toolkit); the H5P runtime the play page loads is GPL-3.0, and each H5P library keeps its own license"
last_verified: "2026-12-13"
foundations: [learning-design]
technology: [generative-ai, llm]
assessment: [formative-assessment]
audience: [instructors, instructional designers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/embed-my-lesson
translation_note: "英語ページの自動翻訳です。母語話者による確認はまだ行われていません。"
source_updated: "2026-12-13T09:17:40-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [formative-assessment, learning-design, generative-ai, llm]
---

*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

**EmbedMy Lesson** は、H5P のオーサリングを AI チャットの中に持ち込みます。クイズ、インタラクティブ動画、分岐するシナリオを説明すると、返信の中にその場で再生できるアクティビティが入り、さらに Moodle、WordPress、その他の H5P サイトに置ける `.h5p` ファイルが付いてきます。ChatGPT、Claude、Grok 向けのコネクターとして動作し、カスタムコネクターを受け付けるチャットでのアドレスは `https://mcp.embed-my.org/mcp` です。

## できること

**H5P をインストールせずに [[formative-assessment|確認]] を作る。** H5P アクティビティは通常、それを作るための H5P サイトを必要とします。ここではアクティビティをチャットが書き、ブラウザで構築するため、5 問のクイズ、語句を並べ替える課題、一連のダイアログカード、インタラクティブブックが、ホストするものを何も必要とせずに返信の中に届きます。アプリは 55 種類の H5P コンテンツタイプを知っており、名前で指定するか、説明から一つを選びます。

**自分の教材をアクティビティに変える。** 出発点はトピック、貼り付けたテキスト、PDF、YouTube や Vimeo の動画でかまいません。動画の場合、チャットは映像を見ません。長さと内容をあなたが伝え、チャットが問いを配置し、あなたはアクティビティを最後まで再生して確認します。

**結果を別の場所へ持ち出す。** 各カードは標準の `.h5p` パッケージをダウンロードできるので、チャットで作った成果物を機関自身の [[learning-design|コース設計]] と LMS で配布できます。

**頼みながら繰り返す。** 「2 問目をやさしくして」と伝えると、エディタのセッションではなく、変更されたアクティビティを含む新しいカードができます。

## 対象となる人

H5P 的なインタラクティブ性を求めつつ、サーバーもプラグインのインストールも H5P エディタの習得も望まない教師とインストラクショナル・デザイナーが対象です。すでに [[generative-ai|生成 AI]] を教材づくりに使い、テキストの壁ではなく持ち運べる形式で出力したい人にも向いています。コネクターを受け付けるチャットアプリが唯一の前提条件で、そのサブスクリプションが実質的なコストです。

## 注記と注意点

無料で MIT ライセンス、アカウントも不要です。ファイルは端末に残り、サーバーは何も保持しないとサイトは述べており、詳細はプライバシーのページにあります。効率に関する主張 — アクティビティの約 70% はブラウザ側のビルドが書き、同じ授業をそのまま頼んだ場合の 5,680 トークンに対して 1,730 トークンで済む — はプロジェクト自身による [[llm|モデル]] 出力の測定であり、ベンチマークではなく方向性として有用です。生成される問いはチャットのものなので、どのアクティビティも学習者が触れる前に確認が必要です。パッケージは現在の H5P ライブラリで作られ、Moodle 4.5.11、5.0.7、5.1.4 以降、または WordPress の H5P プラグイン 1.17 以降が必要です。このサイトは H5P Group とは提携していません。

## 関連する概念

- [[formative-assessment]]
- [[learning-design]]
- [[generative-ai]]
- [[llm]]
