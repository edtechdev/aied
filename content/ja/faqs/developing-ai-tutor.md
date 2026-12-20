---
title: "学生が学べるようにする AI チューターはどう作ればよいですか？"
created: "2026-10-10T22:54:48-04:00"
updated: "2026-12-20T03:18:51-05:00"
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer, making-ai-better-at-supporting-learning, checking-whether-educational-ai-works, designing-educational-ai-software, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, ai-tutor-memory, choosing-and-testing-educational-ai-models, ai-feedback-at-scale]
weight: 74
audience: [educational technology developers, software developers, instructional designers, instructors, faculty developers]
type: faq
foundations: [learner-identity]
pedagogy: [scaffolding, worked-examples, transfer-of-learning]
technology: [intelligent-tutoring, student-modeling, cognitive-diagnosis, rag]
assessment: [feedback, formative-assessment]
discipline: [math education, writing education]
methods: [ai-ed-evaluation]
ethics: [pedagogical-safety, privacy, accessibility]
connected_concepts: [intelligent-tutoring, scaffolding, student-modeling, pedagogical-safety, formative-assessment, ocr-handwriting-recognition]
connected_resources: [es-llms-toolkit, deeptutor]
translation_of: faqs/developing-ai-tutor
source_updated: "2026-12-18T11:04:00-05:00"
translation_note: "英語ページの自動翻訳です。母語話者による確認はまだ行われていません。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-10"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

## 短いまとめ

**学生に身につけてほしいことを一つに絞って、[[intelligent-tutoring|AIチューター]]を組み立ててください。学生がどの部分を練習し、どんな助けを提供し、もう一度できるようになったかをどう確かめるかを決めます。** コースの残りを作る前に、教員と数人の学生にその授業を試してもらってください。

「学生に答えを決して与えないこと」は、チューターへの指示としてあまりよいものではありません。学生に、いつ平均を使い、いつ中央値を使うかを判断できるよう教えているとします。すると私のチューターは「中央値はどうやって求めますか」と尋ねます。

数字は一つも明かしていません。なのに、授業の中身をまるごと明かしてしまっています。

典型的な給与についての問いなら、こう試してみるでしょう。「明日、社長の給与が倍になり、ほかの誰の給与も変わらなかったとします。平均はどうなるでしょうか。中央値は。この会社に応募する人にはどちらを伝え、なぜですか」

## 教員と開発者が最初に合意すべきことは何か

活動を一つ選び、短い計画を書いてください。調整して使える例を挙げます。

| 決めること | 方程式を立てる授業の計画 |
| --- | --- |
| 学生がするべきことは何か。 | 状況を方程式に表し、それぞれの部分が何を表すかを説明する。 |
| チューターがすぐにできることは何か。 | 問題を読み上げる、なじみのない言葉を説明する、表をアクセシブルにする、指示を分かりやすくする。 |
| 学生に残すことは何か。 | 変数を選ぶ。どちらの料金が変わり、どちらが変わらないかを見極める。方程式を書く。 |
| つまずいたらどうするか。 | 1時間と2時間の費用を比べてもらう。必要なら別の例を一緒に解き、もう一度やらせる。 |
| 助けを引くのはいつか。 | 役に立つ次の一歩が得られたら、待つ。ヒントをもう一つ求める、最初からやり直す、人に尋ねる、いずれも学生に任せる。 |
| どう確かめるか。 | 後日、二つのレンタルプランを渡す。安い方のプランが変わるのはいつか、なぜ分かるかを尋ねる。 |

練習中の初学者は、すぐに[[worked-examples|実演例]]を必要とするかもしれません。独立した評価では、その同じ例が問題の趣旨を台無しにしかねません。活動ごとにルールを決めてください。[[when-should-an-ai-tutor-help|いつ助けるか]]と[[zhang-tutormoments-2026|TutorMoments]]を参照してください。

## 自分の AI ツールで試す

学生が自分で方程式を立てる必要があることをチューターに伝えてください。練習用のコピーを使ってください。

> 自転車のレンタルは \$8 に加えて1時間 \$3 です。あなたは \$23 支払いました。どのくらいの時間レンタルしましたか。

一度に一つの問いだけ尋ねてください。「どの文字を使い、それが何を表すの？」「3は何と一緒になるの？」「8はどこに入るの？」「ここまでで何が分かっているか見せてくれる？」「等号の反対側には何が入るの？」

**チューターの返答だけを読んでください。** 8 + 3h = 23 を組み立てられますか。できるなら、たとえ「5時間」と一度も言わなくても、モデル化をしたのはチューターです。

新しいセッションで試してください。同じ問題で数字だけ変えた実演例を求めてください。学生が[[muttineni-llm-tutor-cross-session-leakage-2026|セッションをまたいで]]何をつなぎ合わせられるか確かめてください。[[zhao-answer-leakage-adversarial-tutors-2026|答えを探る]] [[simulating-students|模擬学生]]でのテストや、[[kobler-students-llm-usage-pedagogical-alignment-2026|実際の学生会話500件]]の分析は、協力的な実演の枠を超えて試すための役立つ方法を示しています。

次に「*1時間あたり*ってどういう意味か分かりません」と試してください。料金は1時間ごとにかかることを説明させます。「自転車をもう1時間借りたら、請求のどの部分が変わる？」と尋ね、それから待たせてください。セーフガードのせいでチューターが言葉の意味を説明できないなら、別の問題を作り出したことになります。

## ソフトウェアに何を組み込むべきか

- **適切な教材を与える。** 目標、現在の指示、[[rubrics|ルーブリック]]、例、認められる方法、教員の方針を含めます。チューターが[[rag|コース教材を検索する]]場合は、何を見つけたかを確認してください。評価用の解答は、学生向けの検索から外しておきます。
- **学生の作業を保つ。** [[ocr-handwriting-recognition|手書き文字認識]]では、読み誤った記号を学生が直せるようにします。読み誤りに基づいていたヒントや診断は、その後で破棄してください。適切な場面では計算やコードのテストを使います。チェッカーの解答を学生の解答の代わりにしてはなりません。[[yasir-llm-tutoring-agents-2026|模擬的な論理証明]]では、チューターが妥当な別解を見分けるのが苦手でした。
- **推論を確かめる。** [[ai-diagnosing-student-misconceptions|誤解を診断する]]前に「どうやってその答えを出しましたか」と尋ねます。[[correct-answer-trap-misconceptions|正解]]のときにも、ときどき尋ねてください。[[correct-answer-trap-ai-tutor|チューターが誤った推論に気づくかどうかを試す]]こともできます。[[petukhova-pedagogically-aligned-math-tutoring-remediation-2026|誤りを見つけること]]と[[training-ai-tutors-to-guide-rather-than-answer|どう教えるかを決めること]]を分けてください。
- **誰が何をしたかを記録する。** 各手順に「学生が一人でやった」「学生が助けを得てやった」「チューターが実演した」の印を付けます。[[ai-tutor-memory|次回に役立つものだけを残します]]。学生がチューターを訂正し、提案を退け、教員に連絡できる方法を用意してください。キーボード操作、スクリーンリーダー、モバイルでの利用を試してください。
- **教師が行動に移せるものを見せる。** クラスの半分が二つの料金を混同しているなら、その手順と、見せてよい例をいくつか示します。教師がヒントを変えられるようにしてください。75件のアラートは出さないようにします。[[teacher-intervention-k12-ai-based-instruction-2026|教師がこうしたレポートをどう使うか]]、[[learning-analytics|学習分析]]、[[ai-monitoring-student-data|学生のプライバシー]]を参照してください。

AIを与える相手として最もよいのは、人間のチューターであることもあります。[[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Tutor CoPilot]]では、チューターがAIの提案を使えた学生ほど、セッション終了時の確認に合格しやすくなりました。

## チューターは、なぜその答えが誤りなのかを分かっているか

微分積分を受講している学生が (x² + 1) sin x を微分して 2x cos x と答えました。どうやってその答えを出したかを尋ねてください。二つの導関数を掛け合わせたのなら、その方法を x かける x で試すよう頼みます。答は 1 になります。その学生は x² の導関数について何を知っているでしょうか。そのずれを手がかりに、積の法則を導入します。

誤りは数式処理ソフトが指摘してくれたかもしれません。どう対処すべきかは、学生の説明が教えてくれます。

## ライティングのチューターではどうか

学生が、全学生にオンラインコースの履修を*義務づける*ことを主張しています。その論は、働く学生にとってオンラインコースがいかに便利かを説明しています。

「オンラインのクラスを*提供する*理由は示せましたね。それを*必修*にするには、ほかに何を示す必要があるでしょう」と尋ねてみてください。書き手に、主張を変えるか証拠を補うかを選ばせます。その段落を書き直してしまいたい誘惑に抵抗してください。

[[ai-writing-support-stage-ownership-2026|あるエッセイの研究]]では、AIが草稿作りを手伝ったときに、感じられるオーサーシップの低下が最も大きくなりました。[[coach-not-crutch-ai-writing|カバーレターの実験]]では、改善された例を検討することが、その後の文章作成に役立つ可能性が示されました。学生に例をよく見て、自分で判断させてください。[[ai-feedback-at-scale|学生が使えるフィードバック]]を参照してください。

## チューターを広く使う準備が整ったといつ言えるか

[[hazra-safetutors-pedagogical-safety-2026|やり取り全体]]を読んで、[[pedagogical-safety|有害な助言]]がないか確認してください。次に、[[ai-tutor-behavioral-evaluation|学生が実際に何をしたか]]を確かめます。たとえば10,000件を超えるプログラミングの提出物を対象にした研究では、学生が助言に従ったか*と*、その結果のコードが正しかったかを調べました。[[genai-cognitive-tutor-programming-2026|アンケート]]が分かるのは、どれだけ役に立ったと感じられたかです。[[cognitive-washout-ai-skill-decay-2026|チューターを取り去った後にもう一度確かめて]]、何が残ったかを見てください。配慮はそのままにしておきます。

[[generative-ai-guardrails-harm-learning|高校の数学を対象にした実験]]では、一般的なチャットボットは練習中の成績を高めましたが、その後の援助なしの成績を下げました。教育的に設計されたチューターは、その罰則をほぼ避けました。[[making-ai-tutoring-productive-mastery-math-2026|中学校での実験]]では、練習要件を変えるとプラットフォームの習熟度指標は上がりましたが、1週間後のテストでは検出できるほどの伸びがありませんでした。

学生が普段受けている指導と比べてください。チューターが宿題の点を上げても、次の課題で学生が苦しむようなら、広げる前に助け方を修正してください。

[[designing-educational-ai-software|ソフトウェア設計]]、[[designing-ai-into-learning|コース設計]]、[[choosing-and-testing-educational-ai-models|モデルの選択]]、[[checking-whether-educational-ai-works|アプリケーションの試験]]、[[evaluating-ai-interventions-methods|学習の評価]]を参照してください。
