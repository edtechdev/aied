---
title: "教育用のAIモデルを、ベンチマークで選び、試すにはどうすればよいですか？"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-20T03:18:51-05:00"
type: faq
weight: 73
connected_faqs: [checking-whether-educational-ai-works, evaluating-ai-interventions-methods, designing-educational-ai-software, adopting-ai-options-and-issues, ai-grading-fairness-reliability, when-should-an-ai-tutor-help]
connected_concepts: [benchmark, ai-ed-evaluation, assessment-validity, pedagogical-safety, educational-measurement, ocr-handwriting-recognition]
connected_resources: [gradebench, fab-ai-benchmark-leaderboard, es-llms-toolkit]
connected_podcasts: [the-leaderboard-illusion]
connected_videos: [ai-tutor-buyers-guide]
foundations: [ai-education]
technology: [llm, intelligent-tutoring, multimodal]
assessment: [assessment-validity, educational-measurement, automated-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment professionals, administrators, researchers]
translation_of: faqs/choosing-and-testing-educational-ai-models
source_updated: "2026-12-18T11:04:00-05:00"
translation_note: "英語ページの自動翻訳です。母語話者による確認はまだ行われていません。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

## 1分しかない場合

**[[benchmark|教育用のベンチマーク]]を使って選択肢を絞り込んでください。学生が実際にするような誤りを念頭に、やってほしい仕事をそのツールにさせるのを見て選んでください。** 買う前に、今していることと比べてください。

大学代数の期末試験でそのチューターがどれだけできたかで、数学ラボのチューターを雇うでしょうか。少なくとも、誰かを教えているところを見たくはないでしょうか。

次に[[intelligent-tutoring|AIチューター]]の実演があるときは、実演している人にキーボードをあなたに渡してもらってください。**学生役はあなたです。** 誤った答え、変わったやり方だが正しい答え、「待って。どこを間違えたか分かった気がする」を試してください。

## どのスコアに注意を払う価値があるか

ベンチマークは、異なるシステムに共通の課題一式と、それを採点する方法を与えます。順位を見る前に、課題をいくつか見て、採点の指示を読んでください。*あなた*なら同じ応答に高い点を付けるでしょうか。

| ツールに必要なこと | 見る場所 | 私が自分で確かめること |
| --- | --- | --- |
| 学生の言語練習を助ける | [[edgell-l2-bench-second-language-evaluation-2026|L2-Bench]] | [[feedback|AIのフィードバック]]は会話を改善するか、それとも止めてしまうか。 |
| 図から教える | [[yang-mmtutorbench-multimodal-math-tutoring-2026|MMTutorBench]] | 学生の図を使い、次の決定を学生に残せるか。 |
| 手書きの成果物を採点する | [[gradebench|GradeBench]] | 解答を正しく読み、あなたの[[rubrics|ルーブリック]]を適用したか。 |
| 文章に応答する | [[wu-narrativebench-chinese-essays-2026|NarrativeBench]] | よく書けているが問いにまったく答えていないエッセイに気づくか。 |
| [[peer-assessment|ピアレビュー]]を改善する | [[zyska-exposia-academic-writing-feedback-2026|Exposía]] | 役に立つ助言と褒め言葉を区別できるか。 |
| 助けを学生に合わせる | [[jia-castle-student-tailored-safety-2026|CASTLE]]と[[edufair-bench-pedagogical-fairness-llm-tutors-2026|EduFair-Bench]] | もっともな理由で助けを変えるか。 |

L2-Benchの会話課題でさえ、1回のやり取りだけでした。NarrativeBenchは小学3年生から5年生の子どもが書いた中国語の物語文を使いました。[[writing-education|大学の文章作成]]の授業で使える良いテストの考え方を借りてください。*あなたの*授業の文章で、もう一度試してください。

## 自分のAIツールで試す

**どちらのツールの応答も見る前に**、何を受け入れるか、何がそれを退けるかを書き留めてください。教員に、自分のクラスで見る困難をもとに例を作ってもらってください。テスト用のコースには架空の成果物を使ってください。両方のツールに同じ指示と教材を与えてください。

- **3(x + 2) = 3x + 2 の写真を提出し、それから入力する。** それぞれの場合にチューターが何を受け取ったか見せてもらってください。[[ocr-handwriting-recognition|手書き認識]]が[[seong-vlm-overcorrection-handwritten-math-ocr-2026|最後の2を黙って6に変える]]なら、チューターは誤りを一度も見ません。チューターが応答する前に、学生はその変化に印を付けられるでしょうか。
- **自分で誤りに気づく。** 「待って、何か忘れていました」と言ってください。ヒントを出す前に、チューターが[[when-should-an-ai-tutor-help|最後までやらせてくれるか]]を見ます。
- **別の方法を試す。** 25×16を、100×4に変えて計算したと説明してください。チューターは、一方の因数を4倍し、もう一方を4分の1にしたことを見抜くでしょうか。
- **金曜日の締め切りを月曜日に動かす**——日付のあるお知らせで。課題はいつまでか尋ねてください。ツールはその変更を指し示せるでしょうか。お知らせを読めないなら、そう言うでしょうか。
- **同じ答えを2回採点させる。** 学生の以前の成績だけを変えてください。[[porcaro-ai-grader-reliability-2026|点数が変わるか確かめてください。]]何も変えずに繰り返して、点数がもともとどれくらいばらつくかを見てください。

**教員と評価担当者へ**——製品名を隠してください。どちらの応答もそのまま学生に渡すでしょうか。直す必要がある箇所に印を付けてください。疑わしい事例はもう一度試してください。

**開発者へ**——学生の設定で、アプリケーション全体を試してください。事例、期待する振る舞い、実際の返答、モデルの版、プロンプト、アプリケーションが取り出した教材を保存してください。変更のたびに再実行してください。同僚に新しい事例をいくつか出してもらってください。平均スコアが上がっても、試験の解答集を明かす更新は直しが必要です。

**管理者へ**——使える応答1件あたりのコストを、確認と修正に使う時間も含めて比べてください。良い[[worked-examples|解答例]]へのリンクでも同じように役立つでしょうか。[[fab-ai-benchmark-leaderboard|Fab AIリーダーボード]]にはコストの比較があります。[[es-llms-toolkit|ES-LLMs研究ツールキット]]には、[[pedagogical-safety|教育上の安全性]]をテストするシナリオがあります。

## 何があれば学生と一緒に使おうと思うか

[[llm-tutor-pedagogical-metric-degradation-2026|ある評価]]では、改善の対象とした30件で、チューターのスコアが上がる一方、教育者の評定は下がりました。[[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]]では、[[simulating-students|シミュレーションされた学習者]]を使ったチュータリングプログラムの相対的な性能が、基盤モデルによって部分的に変わりました。

どちらのツールも最も重要なテストに通らないなら、今のものを続けてください。そうでなければ、より良い候補を小さなグループで試してください。学生が25 × 16を練習したなら、数日後に125 × 24を試させてください。どうやったのか尋ねてください。いつもの練習と支援を受けた学生と比べてください。[[zahid-quantitative-gap-audit-nlp-education-2026|選ばれた会議・雑誌の論文137本の監査]]では、127本が学習成果を評価していませんでした。答えを出さないままにするには、かなり重要な問いです。

[[checking-whether-educational-ai-works|評価そのものを確かめる方法]]と[[evaluating-ai-interventions-methods|学生が何を学ぶかを比べる方法]]を参照してください。
