---
title: 支援技術
created: "2026-10-10T22:31:17-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
foundations: [learning-design]
ethics: [accessibility, assistive-technology, equity-in-ai-education, inclusive-learning]
connected_faqs: [ai-disabled-neurodivergent-learners]
level: [special education]
confidence: high
source_updated: "2026-12-16T03:20:22-05:00"
translation_of: concepts/assistive-technology
translation_note: "英語ページの自動翻訳です。母語話者による確認はまだ行われていません。"
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-24"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-10"
    agent: hermes-agent
connected_concepts: [accessibility, inclusive-learning, special-education, universal-design-for-learning, equity-in-ai-education, educational-policy-ai, neurodiversity, learning-design, speech-and-voice-technologies]
connected_articles: [shin-ai-policies-sld-2026, zhang-ai-students-disabilities-meta-analysis-2024, kutti-ai-voice-first-learning-companion, tactile-statistical-graphs-accessibility, text-simplification-its, llm-question-generation-deaf-hard-of-hearing-2026, gemini-lualatex-physics-video-transcription-2026, khlaif-assistive-genai-visually-impaired-2026, assistive-tech-neurodivergent-higher-ed-review-2026]
---

*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

> **支援技術（Assistive Technology）** — 障害のある人々が、学習や日常生活において、知覚し、操作し、コミュニケーションし、参加することを助ける機器、ソフトウェア、およびサービスです。[[ai-education|AI を活用した教育]]において、支援技術は、スクリーンリーダー、音声からテキストへの変換および[[speech-and-voice-technologies|テキストから音声への変換]]、キャプション、点字および触覚出力、手話ツール、そしてますます、内容と相互作用を個人のニーズに適応させる AI を活用した配慮にわたります。

## 考えるべき問い

- 支援技術は、アクセシビリティの道具の層です——個人がアクセスの隔たりを橋渡しするために用いる、具体的な機器とソフトウェアです。読み進める前に、あなたはアクセシビリティと支援技術を同じものと考えていましたか。それらを区別して扱うことは、学習環境の設計の仕方をどう変えうるでしょうか。
- [[research-methods-aied|研究]]は、AI に基づく介入が、障害のある学生の[[learning-gains|学習成果]]に対して中程度の正の効果をもたらすことを見出しています（g = 0.588）。しかしこのページは、アクセスの道具が、それ自体だけではインクルーシブな教授や学習者の主体性を確保しないと警告しています。学生にアクセスを与えることと、真に彼らを包摂することの違いは何でしょうか。
- このページは、米国の AI 政策文書が、特定の学習障害のある学生のための支援技術と配慮にほとんど対処していないことを指摘しています。配慮はなぜ、AI 政策の隙間をとても容易く通り抜けてしまうのでしょうか——そして、その際に誰が損をするでしょうか。
- [[generative-ai|生成 AI]]は、自動的にキャプションを付け、テキストを単純化し、触覚的な代替物を生成でき——適応のコストを下げられます。しかしこのページは、AI が生成した代替物の質を、[[pedagogy|教育学的]]な正確さについて評価するよう注意を促しています。アクセス可能にすることを意図した内容を、「単純化された」版や「触覚的な」版が誤って表すとしたら、何がうまくいかないでしょうか。
- AI は、音声優先の学習の仲間から触覚的なグラフ、手話ツールまで、支援的な道具を広げています。教育者または設計者として、あなたはまずどの学習者の特定の障害に AI で対処したいでしょうか——そして、道具を選ぶ前に、その学習者について何を知る必要があるでしょうか。

## はじめに

支援技術は、[[accessibility|アクセシビリティ]]の具体的な*道具の層*です。アクセシビリティが環境の設計上の特性（誰もがアクセスできるか？）であるのに対し、支援技術は、個人がアクセスの隔たりを橋渡しするために用いる具体的な装置とソフトウェアです。それは[[special-education|特別支援教育]]と[[inclusive-learning|インクルーシブな学習]]にとって基盤的です——特定の学習障害、視覚または聴覚の障害、運動の課題のある学生は、[[curriculum-design|カリキュラム]]にアクセスするために支援的な道具に依拠しています。米国では、[[educational-policy-ai|支援技術法（2004 年）]]と障害者教育改善法（IDEA、2004 年）が、障害のある学生にこれらの道具を提供するための法的根拠を与えています。

### 主要な研究テーマ

**AI は支援技術を広げている。** 生成 AI と LLM は、支援的な道具を変革しています——[[text-simplification-its|LLM に基づくテキストの単純化]]は[[intelligent-tutoring|知的チューターシステム]]における読解水準を適応させ、[[kutti-ai-voice-first-learning-companion|音声優先の AI]]は盲および低視力の[[learners|学習者]]にとって視覚への依存を取り除き、[[tactile-statistical-graphs-accessibility|AI が生成した触覚的なグラフ]]は視覚的なデータを触れられる出力に変換します。**[[zhang-ai-students-disabilities-meta-analysis-2024|Zhang 他]]**は、AI に基づく介入（[[educational-robotics|ロボット]]、ソフトウェア、知的な VR）が、障害のある学生の学習成果に対して中程度の正の効果をもたらすことを見出しています（g = 0.588）。**[[khlaif-assistive-genai-visually-impaired-2026|Khlaif 他（2026）]]**は、パレスチナの 21 名の視覚障害のある[[undergraduate-education|学部生]]に関する[[qualitative-research|質的]]事例研究を加え、生成 AI が、ペース、内容、伝達の仕方を個別化し、複雑なテキストを単純化し、内容を様態間で変換する、支援の層として機能することを示しています——学習者は一貫して、それを教師を補うものとして見ています。

**政策と供給。** **[[shin-ai-policies-sld-2026|Shin 他]]**は、米国の AI 政策文書が、特定の学習障害のある学生のための支援技術と配慮にほとんど対処していないことを記録し、支援技術法と IDEA に根ざした政策指針を求めています。

**識字困難について、検知・支援・[[personalized-learning|個別化学習]]にわたる AI。** 2026 年の学際的な[[meta-analysis-systematic-review|システマティックレビュー]]（Dabaghi、D'Urso & Sciarrone、PRISMA 準拠、2018–2024 年、n=72）は、識字困難のある学生のための AI による支援を写像し、AI が検知、支援的な支援、個別化学習に用いられていることを見出しています——ただし、これらの糸は、統合されるのではなく並行して発展しており、統合された教育理論よりも技術的な機会によって駆動されています。機械学習に基づく学習支援ツールは五つの領域（特定の応用、[[student-engagement|関与]]、個別化、推薦、一般的な支援）に分類されますが、生態学的妥当性と教室での実践的な展開を見落としながら、技術的な性能と分類の正確さを重視しています。検知の研究（脳波、[[sensor-and-gaze-analytics|視線追跡]]、機械学習モデル）は、早期介入にとって診断的な見込みを示していますが、しばしば専門的な装置と制御された環境を必要とし、典型的な[[k-12|学校]]環境における拡張可能性とアクセシビリティを制限しています。未解決の課題には、限られた実験的検証、拡張可能性、繊細な学生データに関する[[ethics|倫理]]／[[privacy|プライバシー]]の懸念、限られた[[teacher-role|教師]]の支援と訓練、そして言語的・文化的障壁（研究の大半は英語話者の集団を対象としています）が含まれます——これは、支援的な道具が、アクセスの隔たりを真に橋渡しするために、検証され、拡張可能で、倫理的に基盤づけられなければならないという注意喚起です。

**支援的な道具の限界。** 支援技術はアクセスを可能にしますが、それ自体だけではインクルーシブな教授や学習者の[[agency|主体性]]を確保しません。**[[genai-minoritized-knowledges-disability|批判的な研究]]**と、障害のある学生のための[[agentic-ai|主体性のある]]役割の推進は、アクセスが意味のある参加と対にならなければならないことを私たちに思い出させます。

デジタルな支援[[ai-technologies|技術]]に関する 2026 年のスコーピングレビューは、[[higher-ed|高等教育]]における[[neurodiversity|神経多様性]]のある学生のためのデジタルな支援技術を、この 10 年の成果として写像します。五つのデータベースで 766 件の記録を選別し、40 件の研究を含め、そのうち 15 件に AI に基づくツール、11 件に[[virtual-and-augmented-reality|仮想現実]]が含まれていました。その整理的な知見は、道具が狙うものと、障害が位置する場所との間の不一致です——27 件の研究が学習を直接に支援し、13 件が読み書き、12 件が学習の管理に対処した一方、注意（n = 4）と社会的コミュニケーション（n = 5）は比較的手薄で、複数の障害に対処したのは 6 件のみでした（[[assistive-tech-neurodivergent-higher-ed-review-2026|Rempel 他、2026]]）。

## 実践への含意

- **道具を学習者と課題に合わせる。** スクリーンリーダー、キャプション、音声、触覚出力は、それぞれ異なる障害に対処します——個人のニーズと内容の形式に基づいて選んでください。
- **AI を活用して支援的な適応のコストを下げる。** AI は自動的にキャプションを付け、テキストを単純化し、代替物を生成できますが、教育学的な正確さについて出力の質を評価してください。
- **その支援が果たす機能を述べ、そしてその機能に対して評価してください。** [[vasileiou-ai-cognitive-scaffolding-executive-functioning-sen-2026|Vasileiou 他（2026）]]は、補償（アクセスと参加によって評価される）を、[[scaffolding|足場かけ]]（支援を伴う意思決定）から、発達（フェーディングまたは[[transfer-of-learning|転移]]の後の方略の利用）から区別します。そして、このページの注意に向けられた規則を加えます。すなわち、支援へのアクセスは修繕ではない——ある道具が配慮、方略の教授、それとも一時的な練習の支援のいずれであるかは、「学習計画に述べられるべきである」ということです。
- **供給を政策に根ざさせる。** AI ツールを調達または構築する際には、支援技術法、IDEA、WCAG を参照してください。

## よくある誤解

- **「支援技術は障壁のある場所を標的にする。」** 神経発達の多様な学生のためのデジタル支援技術に関する2026年のスコーピングレビューは、この10年の成果を地図化し、**ツールが標的にするものと障壁が存在する場所の間の不一致**を見出しています。直接的な学習支援は27件の研究で記録され、13件が読み書き、12件が学習管理を扱っていました。**注意に対処したのはわずか4件の研究**で、その他の中心的な障壁もほとんど扱われていませんでした。最も研究されている標的は、最も制約の強いものではありません。
- **「中程度の効果量が正しいツールを特定する。」** [[zhang-ai-students-disabilities-meta-analysis-2024|Zhangら]]は、AIに基づく介入が障害のある学生の学習成果に中程度の正の効果（**g = 0.588**）をもたらすことを、ロボット、ソフトウェア、知的な VR にわたって見出しました。それは非常に異なるニーズに奉仕する非常に異なる技術にわたる平均であり、カテゴリーを支えるものであって、その中の選択を支えるものではありません。
- **「診断を条件とするアクセスは弁護可能な設計である。」** 参加に正式な診断を求めることは、ニーズはあるがラベルを持たない学習者を排除し、[[universal-design-for-learning|普遍的な設計]]と衝突し、アクセスのコストを学生の文書化に押しつけます。
- **「支援ツールが多いほど包摂が進む。」** スコーピングレビューは5つのデータベースにわたる**766件の記録**を絞り込みましたが、成果の量はニーズの網羅と同じではありません。障壁ごとの研究の数がより情報量の多い数値なのです。
