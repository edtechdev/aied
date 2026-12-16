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
    sortName: string;
    sortUpdated: string;
    showing: string;
    noResults: string;
    clear: string;
  };
}

const zh: ResourcesStrings = {
  title: '资源',
  h1: '免费工具与资源',
  introHtml: [
    '这里汇集了一组精心挑选的、面向教育中的人工智能的免费工具、资料集、测评工具和文件格式：都是可以今天就去使用的东西，而不是需要先读一遍的研究。它们大多由教育工作者、教学设计者、图书馆员和研究者制作，其中许多是由并非专业开发者的人借助 AI 完成的。',
    '这里的内容并非全部都是交互式的。除了浏览器工具和 AI 辅导工具，还有现成的提示词库、课堂活动集、简报与政策文件、测评工具，以及开放的文件格式。每条条目都链接到一个介绍该工具的页面：它由谁制作、属于哪一类东西、源代码是否开放、费用是多少，以及链接最后一次核查的时间。',
    '每条条目都会链接到本站无法控制的外部网站，这些链接会定期核查；每个页面都会显示链接最后确认的日期。如果某个工具已经迁移、已经关闭，或者本该在这里却缺失，请在代码仓库上<a href="https://github.com/edtechdev/aied/issues" target="_blank" rel="noopener">提交一个 issue</a>。',
  ],
  empty: '暂无资源。',
  groupLabels: {
    application: '应用',
    'ai tutor': 'AI 辅导工具',
    'custom app builder': 'AI 应用与教学资源生成工具（支持 RAG）',
    'agent skill': '智能体技能',
    'developer tool': '开发者与服务器工具',
    'prompt or gem library': '提示词资源库',
    'collection of tools': '工具合集',
    'app gallery': '课堂应用画廊',
    'collection of activities': '活动合集',
    'assessment instrument': '评估与反馈工具',
    'open format or specification': '开放格式与规范',
    'research collection': '研究与证据',
    'ebook or guide': '电子书与指南',
    'case study collection': '案例合集',
    'dataset or benchmark': '数据集与基准',
  },
  listUi: {
    search: '搜索资源',
    all: '全部',
    cost: '费用',
    free: '免费',
    freeAccount: '有账户时免费',
    freemium: '免费增值',
    openness: '开放程度',
    open: '开源或开放许可',
    notOpen: '不开放',
    openSource: '开源',
    openLicensed: '开放许可',

    sort: '排序方式',
    sortName: '名称 (A–Z)',
    sortUpdated: '最近更新',
    showing: '显示 {shown} / {total}',
    noResults: '未找到资源。',
    clear: '清除筛选',
  },
};

export default zh;