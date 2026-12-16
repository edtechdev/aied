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

const vi: ResourcesStrings = {
  title: 'Tài nguyên',
  h1: 'Công cụ và tài nguyên miễn phí',
  introHtml: [
    'Một tuyển tập công cụ, bộ sưu tập, công cụ đo và định dạng miễn phí cho AI trong giáo dục: những thứ bạn có thể dùng ngay hôm nay chứ không phải các nghiên cứu phải đọc trước. Phần lớn do các nhà giáo dục, nhà thiết kế giảng dạy, thủ thư và nhà nghiên cứu tạo ra, và nhiều thứ được xây dựng với sự hỗ trợ của AI bởi những người không phải là lập trình viên chuyên nghiệp.',
  ],
  empty: 'Chưa có tài nguyên.',
  groupLabels: {
    application: 'Ứng dụng',
    'ai tutor': 'Gia sư AI',
    'custom app builder': 'Trình tạo ứng dụng và học liệu AI (với RAG)',
    'agent skill': 'Kỹ năng cho tác nhân',
    'developer tool': 'Công cụ cho nhà phát triển và máy chủ',
    'prompt or gem library': 'Thư viện prompt',
    'collection of tools': 'Bộ sưu tập công cụ',
    'app gallery': 'Thư viện ứng dụng lớp học',
    'collection of activities': 'Bộ sưu tập hoạt động',
    'assessment instrument': 'Công cụ đánh giá và phản hồi',
    'open format or specification': 'Định dạng và đặc tả mở',
    'research collection': 'Nghiên cứu và bằng chứng',
    'ebook or guide': 'Sách điện tử và sổ tay',
    'case study collection': 'Bộ sưu tập nghiên cứu tình huống',
    'dataset or benchmark': 'Tập dữ liệu và bộ chuẩn đánh giá',
  },
  listUi: {
    search: 'Tìm kiếm tài nguyên',
    browseCategory: 'Danh mục',
    all: 'Tất cả',
    cost: 'Chi phí',
    free: 'Miễn phí',
    freeAccount: 'Miễn phí có tài khoản',
    freemium: 'Freemium',
    openness: 'Độ mở',
    open: 'Mã nguồn mở hoặc giấy phép mở',
    notOpen: 'Không mở',
    openSource: 'Mã nguồn mở',
    openLicensed: 'Giấy phép mở',

    sort: 'Sắp xếp theo',

    sortAdded: 'Mới thêm gần đây',
    sortName: 'Tên (A–Z)',
    sortUpdated: 'Cập nhật gần đây',
    showing: 'Hiển thị {shown} trên {total}',
    noResults: 'Không tìm thấy tài nguyên nào.',
    clear: 'Xóa bộ lọc',
  },
};

export default vi;
