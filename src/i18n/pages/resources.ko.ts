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

const ko: ResourcesStrings = {
  title: '리소스',
  h1: '무료 도구와 리소스',
  introHtml: [
    '교육 분야 AI를 위한 무료 도구, 모음집, 측정 도구와 형식을 골라 정리한 것입니다. 먼저 읽어야 하는 연구가 아니라 오늘 바로 사용하실 수 있는 것들입니다. 대부분 교육자, 교수 설계자, 사서, 연구자가 만들었으며, 상당수는 전문 개발자가 아닌 사람들이 AI의 도움을 받아 만들었습니다.',
  ],
  empty: '아직 리소스가 없습니다.',
  groupLabels: {
    application: '애플리케이션',
    'ai tutor': 'AI 튜터',
    'custom app builder': 'AI 앱 및 학습 자료 빌더 (RAG 지원)',
    'agent skill': '에이전트 스킬',
    'developer tool': '개발자 및 서버 도구',
    'prompt or gem library': '프롬프트 라이브러리',
    'collection of tools': '도구 모음',
    'app gallery': '수업 앱 갤러리',
    'collection of activities': '활동 모음',
    'assessment instrument': '평가 및 피드백 도구',
    'open format or specification': '개방형 형식 및 사양',
    'research collection': '연구 및 증거',
    'ebook or guide': '전자책 및 안내서',
    'case study collection': '사례 연구 모음',
    'dataset or benchmark': '데이터셋 및 벤치마크',
  },
  listUi: {
    search: '리소스 검색',
    browseCategory: '카테고리',
    all: '전체',
    cost: '비용',
    free: '무료',
    freeAccount: '계정 필요 무료',
    freemium: '프리미엄',
    openness: '개방성',
    open: '오픈 소스 또는 공개 라이선스',
    notOpen: '개방되지 않음',
    openSource: '오픈 소스',
    openLicensed: '공개 라이선스',

    sort: '정렬',

    sortAdded: '최근 추가순',
    sortName: '이름 (A–Z)',
    sortUpdated: '최근 업데이트순',
    showing: '{total}개 중 {shown}개 표시',
    noResults: '해당하는 리소스가 없습니다.',
    clear: '필터 지우기',
  },
};

export default ko;