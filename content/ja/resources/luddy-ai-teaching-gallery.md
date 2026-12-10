---
title: "Luddy AI Teaching Gallery（AI 教育実践ギャラリー）"
type: resource
summary: "インディアナ大学 Luddy 情報・計算・工学部の教員と学生のために作られた AI 教育ツールを Akesha Horton がまとめた一覧で、コース監査コンサルタント、構造化された AI 応答アクティビティ、11 個の Canvas プラグイン、6 か月の教員プログラム、教員向けガイドを収録し、いずれも公開ページ、多くはソースコード付きです。"
url: https://akesha.github.io/gallery/
source_code: https://github.com/akesha
author: "Akesha Horton"
author_url: https://akesha.github.io/drkesha/
resource_type: [app gallery, collection of tools]
access: [free]
last_verified: "2026-11-28"
foundations: [ai-literacy, curriculum-design]
pedagogy: [reflection]
assessment: [process-oriented-assessment]
technology: [generative-ai, conversational-ai]
audience: [instructors, instructional designers, faculty developers]
level: [higher ed]
connected_concepts: [educational-development, ai-literacy, teacher-ai-competency, curriculum-design, process-oriented-assessment, academic-integrity, feedback, reflection, generative-ai]
connected_faqs: [faculty-development-ai, faculty-ai-competencies, redesign-assessment-ai-era]
connected_resources: [ai-infused-assignment-playbook, master-instructional-design]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/luddy-ai-teaching-gallery
source_updated: "2026-11-28T17:08:50-05:00"
translation_note: "英語ページの自動翻訳です。母語話者による確認はまだ行われていません。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent

---


*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

**Luddy AI Teaching Gallery** は、インディアナ大学 Luddy 情報・計算・工学部（Indiana University's Luddy School of Informatics, Computing, and Engineering）の教員と学生のために作られた AI 関連の取り組みを、Akesha Horton が厳選してまとめた一覧です。公開中のプログラム、稼働するツール、プロトタイプ、個人プロジェクトが混在しており、読者が実際に仕事に使えるのは教育に関わる部分です。各項目は公開ページを開きますが、ほとんどのツールはギャラリーから直接リンクされるのではなく、[github.com/akesha](https://github.com/akesha) 配下の個別リポジトリとして公開されています。

## できること

[[learning-design|コース設計]]に最も役立つのは **Luddy Course Coach**（[course-coach-2ms.pages.dev](https://course-coach-2ms.pages.dev/)）で、1 つのコースを約 45 分で監査する AI コンサルタントです。評価対象のあらゆる要素を、学生が支援なしに自分で担うべき *Bedrock* と、AI が協働者となる *Signature* に分類し、それぞれについて AI による代替リスクを評価します。大規模なプロジェクトは、手を抜く AI と要領のよい学生に対してストレステストされ、最後に、各課題にそのまま貼り付けられる AI 利用状況の文言を載せた Strategic Audit Report を提示します。このページは、すべての評定は人間が承認すること、AI 検出器は使わないこと、IU のデータ規則の範囲内で動作することを明記しています。

**DAIL**（[akesha.github.io/dail](https://akesha.github.io/dail/)）は学生向けの対になるツールで、1 つの AI 応答を構造的に監査するものです。学習者はまず自分の答えを述べ、意図的に [[prompt-engineering|プロンプト]] を組み立て、出力のどこが正しくどこが誤っているかを分類し、点数を付け、修正します。学習者が何を受け入れ何を却下したかを記録した「AI Use Note」を書き出すため、単なる点数ではなく [[process-oriented-assessment|プロセス]] の記録となり、[[ai-literacy|AI リテラシー]] への具体的な入り口になります。

**Canvas プラグイン**のギャラリー（[akesha.github.io/canvasplugins](https://akesha.github.io/canvasplugins/)、ソース: [akesha/canvasplugins](https://github.com/akesha/canvasplugins)）には、11 個の単一ファイル HTML ツールが並びます。週間スケジュール、ワークフローグラフ、スプリントボード、見積もりの較正、振り返りなどです。いずれも学生が入力した内容から何かを計算し、作業がまだ変えられるうちにそれを返します。また、どれも学生のブラウザの外には何も保存しません。

教員向けには **100 Days of #AIinED**（[akesha.github.io/100daysofAIinED](https://akesha.github.io/100daysofAIinED/)、ソース: [akesha/100daysofAIinED](https://github.com/akesha/100daysofAIinED)）があります。10 月から 3 月までの 6 か月にわたる [[educational-development|教員学習プログラム]] で、4 月にショーケースを行い、AI を使わないという弁明可能な判断も正しい完了として数えます。これに並んで 3 つのガイドがあります。Q&A アシスタントを内蔵したフィールドガイド、CS 教員向けのエビデンスハブ、176 件の教育ブログ記事を振り返る回顧録です。

学生向けツールは、職業上の会話のための AI ロールプレイ練習（[akesha/scenario](https://github.com/akesha/scenario)）、答えを拒むように作られたチューター、ターミナルと Git のブラウザ内チュートリアルを扱っています。

## 対象となる人

1 つのコースで AI をどこに触れさせるかを決める教員とインストラクショナルデザイナー、そして 1 時間のワークショップではなくコホート型のプログラムを運営する教員開発担当者です。学生向けツールは、モデルに習熟することではなく AI の出力についての [[evaluative-judgment|判断]] を目的とするコースに適しています。

## 注記と注意点

- **ショーケースであり、製品ラインではありません。** ギャラリー自身がそう述べています。公開中のプログラムもあれば、稼働するツールもあり、模擬データを使ったプロトタイプもあります。同じページにあるタロットアプリ、ビジョンボード、ミュージックビデオは個人の作品です。
- **ライセンスはなく、採用もほとんどありません。** 2026-11-28 に読んだ限りでは、教育関連のリポジトリにはライセンスの記載がなく、スターも付いていません。アカウント内で MIT を掲げているリポジトリは 1 つだけです。公開コードは読めますが、再利用の許諾はされていません。
- **一人の設計者による作品群です。** サポート窓口を備えた維持されたエコシステムではなく、項目はリリース済みのツールとプロトタイプの間でばらつきます。
- **コンプライアンスに関する主張は著者によるものです。** 「WCAG 2.2 AA」「IU のデータポリシーに準拠」「AI 検出器は一切使わない」といった記述が各ページにありますが、いずれも独立した監査を受けていません。
- **Course Coach が与えるのは助言であり、証拠ではありません。** 再設計が学習を改善することを示すことはできず、その提言は添付された [[assessment|評価]] 資料が述べている内容をそのまま引き継ぎます。
- **一部の項目はアクセスが制限されています。** Syllabus Studio は IU のログインを必要とするため、学外の読者には説明だけが表示されます。
