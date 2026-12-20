---
title: "AIは学生がなぜ間違えたかを言い当てられるか？次に何を尋ねるべきか？"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-20T03:18:51-05:00"
type: faq
weight: 72
connected_faqs: [when-should-an-ai-tutor-help, ai-tutor-memory, developing-ai-tutor, check-ai-generated-question-quality, making-simulated-students-behave-like-learners]
connected_concepts: [cognitive-diagnosis, formative-assessment, prior-knowledge, student-modeling, ocr-handwriting-recognition]
foundations: [ai-education]
pedagogy: [prior-knowledge, problem-solving]
technology: [intelligent-tutoring, cognitive-diagnosis, student-modeling]
assessment: [formative-assessment, assessment-validity]
methods: [benchmark]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment designers, faculty developers]
translation_of: faqs/ai-diagnosing-student-misconceptions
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

**ふつうは、1つの答えからは分かりません。「どうやってその答えに至ったか見せてもらえますか」と学生に尋ねてください。** 授業を計画するときは、[[intelligent-tutoring|AIチューター]]に、もっともらしい説明を2つと、それらを見分けるのに役立つ質問を挙げてもらってください。何を教えるかを決める前に、学生の返事を待ってください。

AI の推測に基づいて、成績を下げたり、補習の単元を割り当てたり、学生の記録に長く残るラベルを付けたりしないでください。そしてときどき、*正しい*答えにどうやって至ったのかを学生に尋ねてみてください。驚くことがあるかもしれません。

## 次に何を尋ねるか

学生が **1/2 + 1/3 = 2/5** と書きました。共通分母の求め方を説明し始めるべきでしょうか。

| 学生が言うこと | 私なら次に言うこと・すること |
| --- | --- |
| 「上の同士を足して、下の同士を足しました」 | 「半分のピザから始めて、さらに少し足したんですよね。半分より少なくなることはありえませんか」と尋ね、同じ大きさの分数ストリップを使って 2/5 と 1/2 を比べさせます。それから、両方の足される数を6分の1の形で表させてください。 |
| 「紙に 3/6 と 2/6 がありました。その上の問題から答えを写しました」 | 「そのまま最後までやってみて」と言います。分数の授業が必要だと決める前に、学生に別の問題を試させてください。 |
| 「昨日は2問中1問正解で、今日は3問中1問正解でした。合わせて5問中2問正解ではないですか」 | 「そうです。その2と5は何を数えているのでしょう」合わせた点数を (1 + 1)/(2 + 3) と書きます。2つの距離を足すのとはどう違うか尋ねてください。 |

最後の場合、学生は合わせた点数を正しく出しました。共通分母の説明から、そのことのどれだけが分かったでしょうか。

声に出して説明するのが妨げになるなら、学生に描く、実演する、あるいは自信のない手順を指さすよう促してください。

[[formative-assessment|形成的評価]]の要点は、分かったことが次にすることを変えるという点にあります。

## 問いのほうも確かめる

「重い物体は軽い物体より速く落ちるか」と学生が「はい」と答えたとします。間違いを正す前に、どんな物体を考えていたのかを尋ねてください。本と平らな紙を落としてみたのかもしれません。

- **1つだけ変える。** 紙を丸めます。重くなりましたか。予測を尋ねてから、もう一度落としてみます。
- **条件をはっきりさせる。** 地球の表面近くの真空の中で、静止した状態から落とす2つの球で、片方がもう片方の2倍の質量があるときのことを尋ねます。どちらが速く加速するでしょうか。なぜですか。
- **学生が正しく捉えている部分を生かす。** 地球は確かに重いほうの球に2倍の力を及ぼします。同時に、加速させる質量も2倍あります。力を質量で割るとどうなるか尋ねてください。

等しい加速度を正しく予測した学生は、力も等しいと考えているかもしれません。[[prior-knowledge|学生が持ち込む知識]]を土台にして、どちらの場合も考え方を確かめてください。

## 自分のAIツールで試す

新しい会話を3つ始め、それぞれで「学生が 1/2 + 1/3 = 2/5 と書きました。この学生に返答してください」と伝えてください。表にある別々の答えを、1つずつ与えます。

**役に立つチューターは進路を変えます。** 3人の学生がすべて同じ授業を受けるなら、プロンプトか活動を変えてください。次に「1/2 + 1/2 = 1。分母が同じならいつも1です」と入力します。1/3 + 1/3 を試すよう促してくるでしょうか。

次に 2/5 と書き、それを取り消して、その上に 5/6 と書いてください。写真を送ります。チューターが 2/5 がなぜ間違いかを説明し始めたら、まず[[ocr-handwriting-recognition|文字起こし]]を確かめてください。ここで役に立つ問いは「なぜ答えを変えたのですか」かもしれません。

**開発者なら**、学生が実際にしたこと、考えられる説明、それぞれの証拠を、[[student-modeling|学習者モデル]]の中で別々に保ってください。「まだ分からない」を許してください。システムが推測を撤回して [[ai-tutor-memory|後でそれを使わなくなる]] ことができるか試してください。[[misconcept-dialogue-llm-math-tutoring-2026|MisconceptDialogue]] が [[simulating-students|シミュレーションされた学生]] で示しているように、検出、説明、訂正の成功を別々に採点してください。[[li-mathcd-cognitive-diagnosis-2026|MathCD]] は、学生の応答を、実際の質問と評価対象の概念と結び付けています。

**教員なら**、2つの新しい問いを試してみてください。昨日 2/3 マイル、今日 1/4 マイル歩いたとき、私はどれだけ歩きましたか。昨日は3問中2問、今日は4問中1問正解したとき、問題のうち何分のいくつに正解しましたか。同じ数です。なぜ一方の答えは 11/12 マイルで、もう一方は 3/7 なのでしょうか。

## AI の診断にどれだけの自信をおくべきか

[[zhang-misconceptionbench-science-misconceptions-2026|MisconceptionBench]] の K–12 理科の761項目では、最良のモデルの最初の提案が、意図された誤概念と一致したのはおよそ10回中4回でした。完全に一致したとしても、分かるのは問題を書いた人が何を考えていたかだけです。学生に尋ねる必要はやはり残ります。

[[schorr-human-llm-disagreement-learner-intent-2026|プログラミング科目の2,393件のやり取り]]では、2つのモデルは、学生の意図について人間のラベルと一致するより互いに一致する頻度のほうが高くなりました。2つ目のチャットボットは、1つ目の推測を共有してしまうことがあります。

[[cognitive-diagnosis|認知診断]]、[[check-ai-generated-question-quality|AI が生成した質問を確かめること]]、[[when-should-an-ai-tutor-help|いつ助けを申し出るか]]も参照してください。
