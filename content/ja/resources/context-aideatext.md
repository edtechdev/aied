---
title: "conText（AIdeaText）"
created: "2026-11-12T11:27:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "ノートの写真、PDF、テキストを読み取り、英語またはスペイン語でソクラテス式に対話しながら、学生が話すそばから結びつけた考えをライブのグラフとして描く、無料のブラウザチューター。"
url: https://context.aideatext.ai/?lang=en
author: "AIdeaText"
author_url: https://aideatext.ai/
resource_type: [custom app builder, ai tutor, application]
access: [free]
last_verified: "2026-11-12"
pedagogy: [socratic-method, metacognition, scaffolding]
technology: [conversational-ai, knowledge-graph, speech-and-voice-technologies]
assessment: [formative-assessment]
audience: [learners, instructors, faculty developers]
level: [k 12, higher ed]
source_updated: "2026-11-13T12:50:00-05:00"
translation_of: resources/context-aideatext
translation_note: "英語ページの自動翻訳です。母語話者による確認はまだ行われていません。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-12"
    agent: hermes-agent
connected_concepts: [socratic-method, knowledge-graph, metacognition, scaffolding, formative-assessment, speech-and-voice-technologies]

---


*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

conText は、[[intelligent-tutoring|AI チュータリング]]がよく語りながらほとんど実装しない方向の、最も明快な小さな実演です。モデルは学生の問いに答えず、次の問いを尋ね、学生の考えは話すそばからグラフに描かれます。ノートのページの写真、PDF、テキストをアップロードすると、ツールはまず理解した内容を述べ、それから音声による[[socratic-method|ソクラテス式]]の対話を始めます。学生が名指しした考えはそれぞれライブの[[knowledge-graph|知識グラフ]]のノードになり、会話がそれらを結ぶにつれて辺が現れ、パネルは結びついていない考えがいくつ残っているかを報告します。

## できること

ループは意図的に短いものです。資料を入れ（最大 10 MB、PDF 8 ページまたはテキスト 15,000 文字）、チューターがそれを読み返し、会話は音声で行います。サイトによれば、チューターは採点せず、学生の代わりに書きません。グラフは、セッションを後から価値あるものにする成果物です。学生が実際に関係づけた考えと、緩いまま残った考えが分かり、これはチャットの記録よりはるかに具体的に振り返れるものです。セッションはグラフの XML ファイルとして書き出し、別の日に再アップロードして続けられます。削除ボタンは即座に消し、そうでなければサーバーは 1 時間後に破棄します。

答えを保留するチューターと、推論の視覚的な記録という組み合わせは、[[scaffolding|スキャフォールディング]]と[[metacognition|メタ認知]]的省察が達成しようとする範囲の真ん中にあります。そして[[teacher-role|教員]]には、完成したエッセイや正しい数字ではなく、具体的に尋ねられる何かを与えます。サイト自身の枠づけは、[[generative-ai|生成 AI]]が正しい結果を出せるようになった今、正しい結果はもはや理解を証明しないので、過程を見えるようにしなければならない、というものです。

## 対象となる人

読解や問題演習に取り組み、答えを代わりに出されるのではなく問われたい学生。学生が考えを結びつけられるかを低いリスクで確認したい教員。過程の証拠の具体的な例を探す教員開発担当者。教員向けには英語、スペイン語、ポルトガル語、フランス語の[[curriculum-design|カリキュラム]]準拠ガイドがあり、ツール自体は英語とスペイン語で動き、ウォークスルー動画はスペイン語です。

## 注記と注意点

学生向けツールには価格もアカウントも公開されておらず、機関への展開（クラウド、オンプレミス、ハイブリッド）は個別の提案と打ち合わせを通じて提供されます。「無料」は 2026 年 11 月時点の公開デモの状態として扱い、保証とは考えないでください。テキストと画像は Claude を基盤とするホスト型サービスに送られ、サイト自身が、アップロード前に氏名、金額、住所、会社名を除くよう利用者に求めています。これは匿名化の負担をプラットフォームではなくアップロードする人に移すものです。セッションは書き出さない限り 1 時間後に自己削除されます。基盤企業は機関向けに、より広い推論グラフ評価プラットフォームも販売しており、演繹・帰納・仮説形成・類推のグラフを区別するという主張は 4 本の参照テキストに基づきます。サイトはそれを実演と呼び、規模での検証はこれからだとしています。
