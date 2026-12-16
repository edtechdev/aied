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

const vi: ResourcesStrings = {
  title: 'Tài nguyên',
  h1: 'Công cụ và tài nguyên miễn phí',
  introHtml: [
    'Một tuyển tập công cụ, bộ sưu tập, công cụ đo và định dạng miễn phí cho AI trong giáo dục: những thứ bạn có thể dùng ngay hôm nay chứ không phải các nghiên cứu phải đọc trước. Phần lớn do các nhà giáo dục, nhà thiết kế giảng dạy, thủ thư và nhà nghiên cứu tạo ra, và nhiều thứ được xây dựng với sự hỗ trợ của AI bởi những người không phải là lập trình viên chuyên nghiệp.',
    'Không phải mọi thứ ở đây đều có tính tương tác. Bên cạnh các công cụ chạy trên trình duyệt và gia sư AI, có các thư viện prompt làm sẵn, các bộ sưu tập hoạt động lớp học, các tài liệu tổng quan và chính sách, các công cụ đánh giá, và các định dạng tệp mở. Mỗi mục liên kết đến một trang về công cụ đó: ai đã tạo ra nó, nó thuộc loại gì, mã nguồn có mở hay không, chi phí là bao nhiêu, và liên kết của nó được kiểm tra lần cuối khi nào.',
    'Mỗi mục đều liên kết đến một trang web bên ngoài mà cơ sở tri thức này không kiểm soát, và các liên kết được kiểm tra định kỳ; mỗi trang đều hiển thị ngày liên kết của nó được xác nhận lần cuối. Nếu một công cụ đã chuyển đi, ngừng hoạt động, hoặc còn thiếu và lẽ ra nên có ở đây, hãy <a href="https://github.com/edtechdev/aied/issues" target="_blank" rel="noopener">mở một issue</a> trên repository.',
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
    sortName: 'Tên (A–Z)',
    sortUpdated: 'Cập nhật gần đây',
    showing: 'Hiển thị {shown} trên {total}',
    noResults: 'Không tìm thấy tài nguyên nào.',
    clear: 'Xóa bộ lọc',
  },
};

export default vi;
