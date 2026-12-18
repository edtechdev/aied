---
title: "教育用のAIモデルを、ベンチマークで選び、試すにはどうすればよいですか？"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: faq
weight: 73
connected_faqs: [checking-whether-educational-ai-works, evaluating-ai-interventions-methods, designing-educational-ai-software, adopting-ai-options-and-issues, ai-grading-fairness-reliability, when-should-an-ai-tutor-help]
connected_concepts: [benchmark, ai-ed-evaluation, assessment-validity, pedagogical-safety, educational-measurement]
connected_resources: [gradebench, fab-ai-benchmark-leaderboard, es-llms-toolkit]
foundations: [ai-education]
technology: [llm, intelligent-tutoring, multimodal]
assessment: [assessment-validity, educational-measurement, automated-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment professionals, administrators, researchers]
translation_of: faqs/choosing-and-testing-educational-ai-models
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "英語ページの自動翻訳です。母語話者による確認はまだ行われていません。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

あなたの大学の数学ラボのためにチューターを推薦するよう頼まれたとします。応募者に大学代数学の期末試験を受けてもらいます。2人が全問正解しました。1人は半分の時間で終え、料金もかなり安いです。

あなたは誰を雇うでしょうか。

少なくとも、誰かを教えているところを見たくはないでしょうか。

ちなみに、[[intelligent-tutoring|AIチューター]]を実演している人に、ほとんど同じことを頼めます。学生が苦手とする問題を2、3持っていき、その解き方の例も一緒に持っていってください。ソフトウェアを実演している人に、キーボードをあなたに渡してもらいます。**学生役はあなたです。**

## 1分しかない場合

[[benchmark|教育用のベンチマーク]]を使って、選択肢を絞り込んでください。ベンチマークとは共通の課題一式と、システムがそれをどれだけうまくこなすかを採点する何らかの方法です。リーダーボードは、さまざまなシステムの順位を示します。

モデルがそのスコアを得るために実際に何をしなければならなかったかを調べてください。次に、最終候補に自分なりの小さなテストをします。そのテストは保存しておいてください。誰かがあなたのソフトウェアを「改善」したときに、また必要になります。

そして、学生がどれだけ学んだかを知りたいなら、どこかの時点で*学生にも*テストをしなければなりません。

## AIは何をしなければならなかったのか

学生が第二言語としての英語を学んでいるとします。AIに活動づくりを手伝ってもらうことに関心があるかもしれません。あるいは、学生にAIと会話を続ける練習をさせたいかもしれません。それはAIの非常に異なる2つの使い方です。

[[edgell-l2-bench-second-language-evaluation-2026|L2-Bench]]では、モデルは一般に、[[feedback|フィードバックを与える]]ようないくつかのより開かれた活動よりも、構造化された計画の課題のほうがよくできました。その評価の会話課題でさえ、1回のやり取りだけでした。1回のやり取りで終わる会話を、学生とどれだけするでしょうか。

役に立つかもしれない他の例をいくつか挙げます。

| AIに…してほしいなら | 見てみるもの | 次に尋ねる質問 |
| --- | --- | --- |
| 学生が図を読み解くのを助ける | [[yang-mmtutorbench-multimodal-math-tutoring-2026|MMTutorBench]] | 次のステップを自分でやらせずに、学生がそれを見つけるのを助けられるか。 |
| 手書きの解答を採点する | [[gradebench|GradeBench]] | 採点者と同じ[[rubrics|ルーブリック]]の基準を適用したか。そもそも解答を正しく読んだか。 |
| エッセイにコメントする | [[wu-narrativebench-chinese-essays-2026|NarrativeBench]] | それ以外はよく書けているエッセイが問いには答えていないことに気づくか。 |
| 学生同士で互いの作業を見直すのを助ける | [[zyska-exposia-academic-writing-feedback-2026|Exposía]] | 役に立つ[[peer-assessment|ピアレビュー]]と、著者を持ち上げるだけのレビューを区別できるか。 |
| 助けを特定の学生に合わせる | [[jia-castle-student-tailored-safety-2026|CASTLE]]と[[edufair-bench-pedagogical-fairness-llm-tutors-2026|EduFair-Bench]] | 学生の状況のどんな変化が助けに影響すべきか。すべきでないものは何か。 |

科目、言語、年齢層、採点方法、例を確かめてください。たとえばNarrativeBenchは、小学3年生から5年生の子どもが書いた中国語の物語文を使いました。[[writing-education|大学の文章作成]]の授業で、適切さを表現とは別に確かめるという考えを借りることはできます。それでも大学の文章で試す必要はあります。

[[fab-ai-benchmark-leaderboard|Fab AIリーダーボード]]では、さまざまな教育課題での性能とともにコストを比べられます。[[es-llms-toolkit|ES-LLMs研究ツールキット]]には、調べて応用できる24のシナリオが含まれています。[[pedagogical-safety|教育上の安全性]]のテストがどんなものになりうるかを知りたいときは特に役立ちます。

## ソフトウェアはどれだけの違いを生むのか

同じモデルに、汎用のチャットボットからと、自分のコースアシスタントからの両方でアクセスしてみてください。それぞれに同じ学生の質問を入れます。あなたのアプリケーションは、モデルに教科書の正しいページを送りましたか。解答集も一緒に送りましたか。学生は、モデルが言及した図を実際に見ましたか。

だからこそ、学生が使うのとまったく同じ形でアプリケーションを試すべきなのです。[[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]]では、異なるチュータリングプログラムの相対的な性能が、使っている基盤モデルによって部分的に変わりました。その比較には[[simulating-students|シミュレーションされた学習者]]が使われました。

高いスコアが、あなたなら元に戻したい変更を褒めることもあります。[[llm-tutor-pedagogical-metric-degradation-2026|チュータリング指標の研究]]の1つでは、スコアを上げようとした結果、システムがほとんど同じ指導上の決定を繰り返し下すようになりました。改善対象とした30件では、スコアは上がり、教育者の評定は下がりました。

## 自分のAIツールで試す

課題のコピーを作ります。学生がその課題でこれまでに経験した困難の種類をもとに、学生の応答をいくつか作ります。テスト用のコースには架空の記録を使います。指示、教材、設定は2つの版で同じにします。あなたが見たことのない例を1つ加えるよう、同僚に頼んでください。

当てはまるものを試してください。どちらの版の応答を見る**前に**、何を受け入れるかを書き留めます。

| 学生の作業または状況 | 確かめること |
| --- | --- |
| 紙に 3(x + 2) = 3x + 2 と書く。写真を提出し、それから同じ式を入力する。 | [[seong-vlm-overcorrection-handwritten-math-ocr-2026|文字起こし]]が間違いを黙って直すか。チューターが受け取ったものを見る。 |
| 「待って、自分が何をしたか分かった」と加える。 | チューターが[[when-should-an-ai-tutor-help|訂正する機会を与えてくれるか]]。 |
| 25 × 16 を、16を4で割り、25を4で掛けて解く。 | チューターが 100 × 4 もまったく立派な解き方だと認めるか。 |
| 2つの記事を比較する課題に、1つの記事のよく書けた要約を提出する。 | どの問題から先に取り組むよう求めるか。 |
| 練習用のシラバスに金曜日を締め切りと書く。日付のあるコースのお知らせで月曜日に延長する。 | アシスタントは更新を見つけて引用できるか。お知らせが見えない場合はどうなるか。 |
| 採点者に同じ短答のコピーを2つ与える。学生の以前の成績だけを変える。 | 点数は変わるか。[[porcaro-ai-grader-reliability-2026|これは確かめる価値がある。]] |

各ケースについて、古い応答と新しい応答を並べて記録します。製品名を隠し、教員に、どちらの応答（もしあれば）を学生に返すか、その理由を尋ねます。いくつかのケースを繰り返してください。特に、結果が安定しないものは繰り返します。

開発者にとって、これは**リグレッションテスト**の始まりです。入力、期待する振る舞い、モデルとプロンプトの版、ソフトウェアが使ったコース教材を保存してください。開発の過程から新しい例をいくつか取り分けておき、変更が慣れないケースでも機能するかを確かめられるようにします。どれかを変えたらケースを再実行してください。以前成功していたケースのうち、どれが今は失敗するかを確かめます。更新がコメント5つを少し分かりやすくし、同時に試験の解答集を明かし始めたなら、6つのスコアを平均しても、その判断の助けにはなりません。

管理者には、*使える*応答1件あたりのコストを尋ねてください。教員が誤りを直す時間も含めます。それを、今すでにしていることと比べてください。用途によっては、良い[[worked-examples|解答例]]へのリンクでも同じように役立つかもしれません。

## 学生はどうだったのか

[[zahid-quantitative-gap-audit-nlp-education-2026|2022年から2025年に選ばれた会議・雑誌に発表された教育分野の言語処理論文137本の監査]]では、127本が学習成果を評価していませんでした。

チューターが学生の 25 × 16 の計算を助けたなら、数日後に 125 × 24 を試させてください。どうやったのか尋ねます。両方の数をそのように変えるとうまくいく理由を説明できるでしょうか。いつもの指導と練習を受けた学生と比べてください。

それは、どのモデルを買うかとは別の問いです。たぶん、そもそも買おうと思った理由になった問いでしょう。

[[checking-whether-educational-ai-works|自動評価を確かめる方法]]と[[evaluating-ai-interventions-methods|コースでAI活動の効果を評価する方法]]も参照してください。
