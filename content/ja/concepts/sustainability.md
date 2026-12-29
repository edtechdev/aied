---
title: サステナビリティ
created: "2026-10-10T22:55:24-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
foundations: [ai-education]
technology: [generative-ai]
ethics: [ethics, sustainability]
discipline: [teacher education]
level: [higher ed, k 12]
confidence: high
institutions: [educational-policy-ai, governance]
source_updated: "2026-12-15T07:57:47-05:00"
translation_of: concepts/sustainability
translation_note: "英語ページの自動翻訳です。母語話者による確認はまだ行われていません。"
contributors: [editor]
ai_assist:
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-10"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-24"
    agent: hermes-agent
connected_concepts: [ethics, governance, ai-education, higher-ed, k-12, teacher-education, teacher-role, learning-design, engineering-education, critical-thinking, cognitive-offloading, agency, open-source, critiques-of-ai-in-education]
connected_resources: [learn-with-ai]
connected_podcasts: [learnification-trap]
connected_videos: [critiques-of-ai-in-education]
connected_articles: [lim-ai-wearables-environmental-empathy-2024, gillette-partnership-ethics-genai-higher-education-2026, daniel-ai-sustainability-scoping-review-2026, alsuhaymi-sustainable-education-ai-digitalization-2026, liu-ai-sustainable-engineering-education-2026, riandi-teacher-ai-green-energy-education-2026, talebzadeh-ai-green-education-2026, shen-sustainable-ai-knowledge-base-cs-education-2026, llm-environmental-impact-student-usage-2026, zhu-e3-hot-embodied-intelligence-sustainable-learning, komodromos-generative-ai-pedagogical-sustainability-2026, de-koning-greening-genai-higher-education-2026, alqurni-sustainable-adoption-artificial-intelligence-metaverse-2026, pinzon-salazar-integrating-gamification-artificial-intelligence-sustainability-2026, dewa-thinking-acting-rationally-hcai-sustainability-2026]
---
*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

> **サステナビリティ** — 2つの関心事の交差点です。すなわち、教育においてサステナビリティの成果のために AI を*使う*方法(AI for sustainability。持続可能な開発のための教育やグリーン教育を含む)と、AI 自体を*持続可能*にする方法(sustainable AI。教育における AI システムの環境的・倫理的・社会的なフットプリントの削減)です。AI の利用者であり開発者でもある教育機関は、環境的・社会的な目標を進めると同時に、責任ある倫理的な AI の利用を確保しなければなりません。

## 検討すべき問い

- このページは2つの経路を区別しています。「AI for sustainability」(AI を使ってサステナビリティの成果を進めること)と「sustainable AI」(AI 自身の環境的・倫理的フットプリントを削減すること)です。ある AI ツールが一方の目標を進めながら他方を損なう例を考えられますか。
- [[llm|大規模言語モデル]]の学習と実行には、現実の炭素と水のフットプリントが伴います。教育機関が価値としてサステナビリティを掲げながらエネルギー集約的な AI を導入するとき、どのような緊張が生じるでしょうか。そして誰がそれを衡量すべきでしょうか。
- 読み進める前に、「持続可能な教育」をどう定義しますか。このページはそれを、教育をサステナビリティの道具として使うこととは異なる、価値に基づく人間中心の営みとして扱っています。この2つはどう違うでしょうか。
- 教育が[[learners|学習者]]の「サステナビリティ意識」を育むことを期待されるなら、AI はその中でどのような役割を担いうるでしょうか。そして、カリキュラムへの AI の統合が、まさにそのフットプリントが教えに静かに矛盾しながら、サステナビリティを教えることはありうるでしょうか。
- 教育機関が AI の利用において真に持続可能であるとはどういうことでしょうか。そしてその決定(調達、導入、教育)のうちどれが最も重要だと思いますか。

## はじめに

AI 教育におけるサステナビリティは、重なり合う3つの枠組みにわたります。**持続可能な教育**(価値に基づく人間中心の教育的営み)、**教育におけるサステナビリティ**(教育をサステナビリティの道具として使うこと)、**持続可能な開発のための教育**(ESD。特に[[k-12|持続可能な開発目標4]]を中心とした地球規模の政策課題)です。AI はこのそれぞれと異なる形で交わります。そしてこの分野は2つの中核的な経路を区別します。**AI for sustainability**(サステナビリティの成果を達成する道具としての AI)と**sustainable AI**(AI 自身の環境的・倫理的フットプリントの削減)です。

環境の経路には、記録された空白があります。[[gillette-partnership-ethics-genai-higher-education-2026|Gillette ら（2026）]]は、研究の現場となった大学の[[educational-policy-ai|方針文書]]で[[generative-ai|生成 AI]]の環境への帰結が議論されていなかったと報告し、それらを欠いた機関の指針は、教員と学生が抱く懸念に対応できていないと論じています。

## 2部構成の分類

ナレッジベースの記述は、[[daniel-ai-sustainability-scoping-review-2026|Daniel 他 (2026)]]を基盤として、この分野を相互に関連しつつも異なる2つの経路に整理しています。

- **AI for sustainability** — AI を使ってサステナビリティの成果を進めること。教育においてこれには、エネルギー管理のための AI、気候モニタリング、グリーンキャンパスプログラム、学習者のサステナビリティ意識を涵養する AI 統合型カリキュラム(持続可能な[[engineering-education|工学教育]]のための AI-SEE 枠組みなど)が含まれます。これは持続可能な開発のための教育という地球規模の課題に根ざしています。
- **Sustainable AI** — AI 自身の直接的な環境的・倫理的影響を削減すること。これには大規模言語モデルの炭素と水のフットプリント、エネルギー効率的なオンプレミス導入、教育における AI の利用自体が責任ある持続可能なものとなることを確保するために必要な倫理的・ガバナンスの枠組みが含まれます。

## 教育におけるサステナビリティのための AI の活用

増え続ける研究群は、AI を[[environmental-education|サステナビリティ教育]]と成果の*ための*道具として扱っています。

- **サステナビリティ意識を涵養する AI 統合型カリキュラム。** [[liu-ai-sustainable-engineering-education-2026|Liu 他 (2026)]]は AI-SEE 枠組み(知性駆動・グリーン賦権・責任牽引・実践統合)を提案します。これは AI を[[curriculum-design|カリキュラム]]全体にわたって認知的[[scaffolding|足場かけ]]およびシステムレベルのサステナビリティ分析のための資源として統合するものです。144人の学生を対象とした工学の事例では、個人的・学問的・職業的・社会的な水準にわたって行動的な[[student-engagement|関与]]を生み出し、教室を超えた社会的な拡散とともに、サステナビリティ意識を高めました。
- **グリーン教育と持続可能な教育における AI。** [[talebzadeh-ai-green-education-2026|Talebzadeh (2026)]]は、持続可能な開発の教授法の制約の下での AI 支援による[[learning-design|教授設計]]が、教師のワークフローと[[pedagogy|教授学的]]な設計を改善することを見出しました。[[riandi-teacher-ai-green-energy-education-2026|Riandi 他 (2026)]]は、教師の科学・グリーンエネルギー分野における AI の実践的な利用と、ESD に沿った教材の開発への関与が——抽象的な AI の知識や態度よりも——AI を[[k-12|グリーンエネルギー教育]]に統合する能力を予測することを見出しました。
- **価値に基づく営みとしてのサステナビリティ。** [[alsuhaymi-sustainable-education-ai-digitalization-2026|Alsuhami & Atallah (2026)]]は、AI の持続可能な教育への貢献は条件的でガバナンスを介在すると論じています。導入が技術化や商品化ではなく、明示的な教育的価値と人間中心の目的に従属するときにのみ、AI はサステナビリティを支えるのです。これはサステナビリティを[[ethics|教育における倫理]]と[[critical-pedagogy|批判的教育学]]に結びつけます。

感情的な経路についての証拠は、その枠づけよりも薄いものです。小規模な実演では、汚染された風景を生成的に埋めた画像が、実際の写真のおよそ2倍の皮膚電気的覚醒を生みましたが、[[empathy|共感]]と管理責任（stewardship）は測定されていませんでした（[[lim-ai-wearables-environmental-empathy-2024|Lim et al., 2024]]）。

## AI 自身を持続可能にする

第2の経路は、教育の場における AI 自身のフットプリントに関わります。

- **大規模モデルの環境への影響。** [[llm-environmental-impact-student-usage-2026|LLM の利用に関する研究]]は、大規模言語モデルの炭素と水のフットプリントを記録しており、大学生の間での高い普及率を踏まえると無視できません。これが持続可能な AI の直接的な環境的次元です。
- **エネルギー効率的でオンプレミスの導入。** [[shen-sustainable-ai-knowledge-base-cs-education-2026|Shen 他 (2026)]]は、AI のナレッジベース支援ツールが[[open-education|オープンな教育資源]]とともに民生用のハードウェアで動作しうることを示し、教育における AI の環境的・コスト的なフットプリントを削減しています。これは持続可能な AI の具体的な設計パターンです。
- **倫理的・ガバナンスの枠組み。** 持続可能な AI は環境的であるだけではありません。透明性、説明責任、[[human-in-the-loop-ai|人間による監督]]、[[equity-in-ai-education|公正な]]アクセスを確保する[[governance|aIガバナンス]]と[[ethics|教育における倫理]]の枠組みが必要です。[[daniel-ai-sustainability-scoping-review-2026|Daniel 他 (2026)]]は、これが現在の大学の応用にはしばしば欠けていると指摘しています。

## 教育学的な目標としての持続可能な学習

関連する一連の研究は、サステナビリティを環境的・制度的な関心事であるだけでなく、学習自身の特性として捉えています。この再枠づけが特定の利害に奉仕するというより広い議論は、[[critiques-of-ai-in-education|AI教育への批判]]のもとに集約されています。[[zhu-e3-hot-embodied-intelligence-sustainable-learning|Zhu 他 (2026)]]は、AI 支援による学習は認知的な外部委託と本物の文脈からの乖離のリスクを孕むと論じ、**持続可能な学習**——[[cognitive-offloading|認知的オフローディング]]によって短絡されるのではなく、持続し、移行し、現実の問題につながったままである学習——のための枠組み(E3-HOT)を提案しています。これはサステナビリティを[[agency|学習者の主体性]]と[[critical-thinking|批判的思考]]に結びつけます。

- **門番としての説明。** [[komodromos-generative-ai-pedagogical-sustainability-2026|Komodromos（2026）]]は、教育的サステナビリティを、経済的・社会的・環境的・制度的な条件——それらは維持可能でなければならない——の下で産み出される持続可能な学習価値として定義し、その価値を五つの柱のひとつではなく、補償によって解除できない関門として位置づけています。

## 他の概念とのつながり

教育におけるサステナビリティと AI は、[[ethics|教育における倫理]]、[[governance|aIガバナンス]]、[[ai-education|教育におけるAI]]、環境・エネルギー科学の交差点に位置します。能力形成のために[[teacher-education|教師教育]]と[[teacher-role|教授と教師の役割]]に、教授学のために[[learning-design|学習デザイン]]に依拠し、「持続可能な学習」という視点を通じて[[cognitive-offloading|認知的オフローディング]]と[[critical-thinking|批判的思考]]の扱いにつながります。両方の経路が横断的であるため、サステナビリティは[[higher-ed|高等教育]]、K-12、専門職の文脈に現れる基礎的なテーマです。

## 実践への含意

管理者は、AI政策とすべての調達依頼に炭素と水の数値を要求できる。それらを省いた指針は、学生と職員がすでに見ている緊張を未解決のまま残すからである。

教員教育者は、AIの概念をめぐるワークショップではなく、AIでサステナビリティの教材を作ることをめぐるワークショップを構成できる。グリーンエネルギーの教育において、教員が技術を把握していることは、整合した教材を作る実務的な関与よりも重要ではなかった。

ファカルティ・ディベロップメント担当者は、AI支援のカリキュラム設計にスクリーニングの段階を加え、生成された課題がサステナビリティの思考を広げるか、教科書のいつもの例を再利用しているかを確認できる。モデルは、レビュアーが介入しない限り、その素材の優先事項を受け継ぐ。

インストラクターは、キャンパスやシステムの問題にAIを使い、その出力を実際の制約に照らして確認することを学生に求める課題をクラスに与えることができる。道具が授業そのものになるのではなく、サステナビリティの内容に奉仕するように。

管理者は、日常的なアシスタントのために、普通のマシン上でのローカル配備と公開ライセンスの素材を選ぶことができる。同じ取り決めがエネルギーと支出をともに下げ、学生のデータを現場に保つ。

## よくある誤解

- **「抽象的なAIの知識が、教師がサステナビリティを教える能力を予測する。」** [[talebzadeh-ai-green-education-2026|Talebzadeh (2026)]]は、科学とグリーンエネルギーの文脈における教師の**AIの実践的な利用**と、**ESDに沿った教材の開発への関与**が、**抽象的なAIの知識や態度よりも**、その能力を予測することを見出しました。AIについて知ることと、それで作れることは分かれ、実践的な経路の方が多くを予測しました。
- **「サステナビリティの教授法の下でのAI支援の教授設計は、サステナビリティの教授法を生む。」** 同じ研究は、持続可能な開発の教授法の下でのAI支援の[[learning-design|教授設計]]が、設計を広げるのではなく特定の仕方で**制約した**ことを見出しました。従来の教材で訓練されたモデルは、設計の作業がそれを補正しない限り、従来の枠づけを再生産します。
- **「サステナビリティは話題であり、横断的なテーマではない。」** 両方の経路が水準をまたぐため、サステナビリティは[[higher-ed|高等教育]]、K-12、専門職の文脈に現れます。つまりそれは、独立した科目として教えるのではなく、各学問分野の内側で扱わなければならない基礎的なテーマなのです。
