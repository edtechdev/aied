/**
 * Copy for the resources index page (`/aied/resources`). The list itself is built
 * from the `resources` collection, which stays in English until those pages are
 * translated; the labels here are what a reader sees above it.
 */
export interface ResourcesStrings {
  /** <title> for the page. */
  title: string;
  /** The page heading. */
  h1: string;
  /** Intro paragraphs, in order. May contain inline HTML. */
  introHtml: string[];
  /** Shown when the collection is empty. */
  empty: string;
  /** Group heading per `resource_type` slug. */
  groupLabels: Record<string, string>;
  /** Labels for the searchable, sortable resource list. */
  listUi: {
    search: string;
    browseCategory: string;
    all: string;
    cost: string;
    free: string;
    freeAccount: string;
    freemium: string;
    openness: string;
    open: string;
    notOpen: string;
    openSource: string;
    openLicensed: string;
    sort: string;
    sortAdded: string;
    sortName: string;
    sortUpdated: string;
    showing: string;
    noResults: string;
    clear: string;
  };
}

const ja: ResourcesStrings = {
  title: 'リソース',
  h1: '無料のツールとリソース',
  introHtml: [
    '教育におけるAIのための、厳選された無料のツール、コレクション、計測手法、形式のセットです。まず研究を読むのではなく、今日そのまま使えるものを集めています。多くは教育者、インストラクショナルデザイナー、図書館員、研究者が作ったもので、その多くはプロの開発者ではない人々がAIの支援を受けて作っています。',
  ],
  empty: 'リソースはまだありません。',
  groupLabels: {
    application: 'アプリケーション',
    'ai tutor': 'AIチューター',
    'custom app builder': 'AIアプリ・教材ビルダー（RAG対応）',
    'agent skill': 'エージェントスキル',
    'developer tool': '開発者・サーバー向けツール',
    'prompt or gem library': 'プロンプトライブラリ',
    'collection of tools': 'ツールのコレクション',
    'app gallery': '授業用アプリのギャラリー',
    'collection of activities': '活動のコレクション',
    'assessment instrument': '評価とフィードバックのツール',
    'open format or specification': 'オープンな形式と仕様',
    'research collection': '研究とエビデンス',
    'ebook or guide': '電子書籍とガイド',
    'case study collection': '事例集',
    'dataset or benchmark': 'データセットとベンチマーク',
  },
  listUi: {
    search: 'リソースを検索',
    browseCategory: 'カテゴリー',
    all: 'すべて',
    cost: '費用',
    free: '無料',
    freeAccount: 'アカウント付き無料',
    freemium: 'フリーミアム',
    openness: 'オープン度',
    open: 'オープンソースまたはオープンライセンス',
    notOpen: '非公開',
    openSource: 'オープンソース',
    openLicensed: 'オープンライセンス',

    sort: '並び替え',

    sortAdded: '新着順',
    sortName: '名前 (A–Z)',
    sortUpdated: '最近更新された順',
    showing: '{total} 件中 {shown} 件を表示',
    noResults: '該当するリソースはありません。',
    clear: 'フィルターをクリア',
  },
};

export default ja;
