---
title: "Vibe-Coding Center"
created: "2026-11-13T08:43:40-05:00"
type: resource
summary: "教育者が AI コーディングアシスタントとともに静的な教育サイトを構築するためのフィールドガイド。設計、セキュリティ、学生のプライバシー、修復のための 4 つの Markdown 指示ファイルに、エージェント対応のスキル集とダウンロード可能なバンドルを添えています。"
url: https://mguhlin.github.io/vcc/
source_code: https://github.com/mguhlin/vcc
author: "Miguel Guhlin"
resource_type: [agent skill, ebook or guide, collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-11-24"
foundations: [ai-literacy, learning-design, design-thinking]
technology: [generative-ai, open-source, vibe-coding]
ethics: [accessibility, privacy]
audience: [instructors, instructional designers, faculty developers]
level: [k 12, higher ed]
connected_resources: [vibes-diy, fpds-apps-and-resources]
translation_of: resources/vibe-coding-center
source_updated: "2026-11-24T09:45:00-05:00"
translation_note: "英語ページの自動翻訳です。母語話者による確認はまだ行われていません。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
connected_concepts: [vibe-coding, ai-literacy, accessibility, learning-design, design-thinking, generative-ai, privacy]
updated: "2026-12-09T22:45:00-05:00"

---


*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

**The Vibe-Coding Center** は、Miguel Guhlin による無料のフィールドガイドで、[[teacher-role|教員]]が AI コーディングアシスタントとともに小さな静的な教育サイト（エグジットチケット、クイズ、クラスのポートフォリオ）を [[vibe-coding|バイブコーディング]]するときに、露出した API キーや学生データを一緒に配布せずに済むようにするものです。

## できること

指針を担うのは 4 つの指示ファイル、`WEB_DESIGN.md`、`EDU_COMPLIANCE.md`、`securevcc.md`、そして壊れ続けるプロジェクトを安定させるための新しい 4 つ目のガイド Vibe-Code Rescue です。何を作り、誰に届けるのかを記した `PROJECT_BRIEF.md` を仕上げたうえで、これらをプロジェクトのルートにダウンロードし、4 つすべてを読んで適用するようアシスタントに依頼します。存在することは有効化ではないとガイドは明言しているため、ファイルは依頼の中で名指しする必要があります。読み物としてのガイドがそれぞれを説明しており、共有する前の 4 つのチェックというウォークスルーも含まれます。学生データを集めすぎないこと、露出した API キーを点検すること、ツールの設計をその学習課題に合わせること、修正を信じる前にバグを再現して直すことです。

ガイドに並んで、学習、ライティング、エビデンス、アプリ開発のワークフローを扱う 25 個の再利用可能なスキルのライブラリがあります。いずれも Markdown で提供され、セットアップ用のプロンプトと使用用のプロンプトが付き、完成したアプリを提供するのではなく示唆するコンセプトスケッチとヒーローイラストも添えられています。各スキルはプロジェクト内でエージェントスキルとして作成することもできます。完全なバンドルには、取り上げた 4 つのガイド、ガイド自身を含めて数えた 29 個のエージェント対応スキルファイル、SecureVCC のリファレンスと出所のファイル、`AGENTS.md` と `CLAUDE.md` の両方のポインタ例、ヒーローアートと 2 つのビジュアル解説、そしてリソースレビューと再ビルドのスクリプトを含むサイトのソースが入っています。ダウンロードの隣には SHA-256 マニフェストが付き、読むのにアカウントは要りません。

併設の [EduSynth Hub の実例](https://mguhlin.github.io/funquiz/examples.html)ページは、その成果をスクリーンショットではなく動く静的なツールとして示します。選んだ SOLO タキソノミーの水準で問いを書くエグジットチケット生成機、GitHub Pages 上の単一の HTML ファイルである学生ポートフォリオ、検索できる専門能力開発リソースのライブラリで、いずれも LMS のログインなしにクライアント側で動きます。

## 対象となる人

欲しいツールを説明でき、アシスタントが作ったものを点検する意欲のある、[[k-12|K-12]] と[[higher-ed|高等教育]]の教員および [[learning-design|インストラクショナルデザイナー]]です。学生向けのツールを誰かが公開する前に共有のチェックリストを 1 つ持ちたい部門や、批判ではなく制作を通じて [[ai-literacy|AI リテラシー]]を教える教員にも向いています。

## 注記と注意点

このセンターは指針であり、準拠のための製品ではありません。教育のガイドはエンジニアリング上の保護策を、法務のレビューや学校の承認から切り分けており、エンジニアリングのレビューはそのどちらにも代わりません。セキュリティのガイドは、隠れたボタン、動くログイン、きれいなスキャナ報告を個人情報が守られている証拠として扱うのではなく、出所のある証拠と安全な合成テストを求めます。公開された HTML ページの再ビルドには Python と `requirements.txt` に挙げられた依存関係が必要で、これはビルドの依存関係であり訪問者の依存関係ではありません。リポジトリは MIT ライセンスですが、第三者のアートワークとリンク先のプロジェクトは独自の条件を保ち、それは `CREDITS.md` に記録されています。サイトはデザインの洗練を Damir Sokolovsky による unslop に帰し、CC BY 4.0 の下にあると記しています。
