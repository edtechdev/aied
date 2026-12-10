---
title: "Thư viện Prompt eLearning và ActionMap Prompt Studio"
created: "2026-11-23T09:12:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Hai kho thiết kế giảng dạy của Sunil Iyer: một thư viện prompt gồm 22 prompt AI sao chép-dán, mỗi prompt được gắn thẻ lý thuyết học tập mà nó áp dụng, và ActionMap Prompt Studio, công cụ chỉ chạy trên trình duyệt biến một mục tiêu hiệu suất và một SOP thành prompt JSON rồi hiển thị câu trả lời của mô hình trong một khung cố định, dễ tiếp cận."
url: https://github.com/linuxsunil/elearning-prompt-library
source_code: https://github.com/linuxsunil/elearning-prompt-library
author: "Sunil Iyer"
author_url: https://github.com/linuxsunil
resource_type: [prompt or gem library, application]
access: [free]
license: "MIT"
last_verified: "2026-11-23"
foundations: [ai-literacy, learning-design]
pedagogy: [learning-theories]
technology: [generative-ai, prompt-engineering]
audience: [instructional designers, educational technology developers, curriculum designers]
connected_resources: []
translation_of: resources/elearning-prompt-library
source_updated: "2026-11-28T17:58:00-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]

---


*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

**Thư viện Prompt eLearning** là một kho GitHub của Sunil Iyer thu thập [[prompt-engineering|prompt AI]] viết cho nhà thiết kế giảng dạy, nhà phát triển eLearning và quản lý dự án L&D. 22 tệp prompt nằm trong 7 thư mục danh mục — [[learning-design|thiết kế giảng dạy]], phát triển nội dung, Articulate Storyline và Rise, đánh giá, quản lý dự án, QA và rà soát, và đa phương tiện AI. Mỗi tệp là một khối sao chép-dán với các ô giữ chỗ trong ngoặc, và mỗi tệp nêu tên [[learning-theories|lý thuyết học tập]] mà nó áp dụng; một tài liệu tham khảo đi kèm liệt kê 60 lý thuyết trong 6 nhóm. Cách đặt vấn đề của tác giả là prompt chung chung tạo ra nội dung trông như đang dạy học mà không bám vào cách con người học, và việc gắn thẻ mọi prompt bằng một lý thuyết được nêu tên chính là điều làm bộ này dùng được.

**ActionMap Prompt Studio** là công cụ đồng hành chỉ chạy trên trình duyệt của cùng tác giả, tại [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio). Nó nhận một mục tiêu hiệu suất và một quy trình nguồn, chọn một lý thuyết chính và một lý thuyết phụ từ cùng bộ 60 lý thuyết, rồi lắp ghép một prompt tổng với đầu ra bị giới hạn ở JSON. Prompt được sao chép thủ công vào Gemini, Claude hoặc [[generative-ai|ChatGPT]]; câu trả lời được dán ngược lại; và một khung khóa học cố định hiển thị nó thành một tệp `.html` duy nhất tự chứa. Không có gì chạy trên máy chủ và không dùng khóa API nào.

## Bạn có thể làm gì với nó

Thư viện được tổ chức theo tác vụ sản xuất chứ không theo công cụ. Các prompt thiết kế giảng dạy bao gồm phân tích khoảng cách theo [[bloom-taxonomy|thang phân loại Bloom]], kiểm toán tải nhận thức, biến ghi chú của chuyên gia nội dung thành giáo án, chọn lý thuyết, lập kế hoạch mô-đun chín sự kiện Gagné, lập bản đồ hành động và kiểm toán khả năng truy cập theo UDL. Prompt nội dung dựng khung storyboard, kịch bản lồng tiếng và bản rà soát động lực ARCS. Prompt cho Storyline và Rise đề cập logic kích hoạt, thứ tự khối Rise và thông số tương tác HTML5; prompt đánh giá bao gồm kịch bản phân nhánh, ngân hàng câu hỏi và lập kế hoạch đánh giá Kirkpatrick; và hai prompt quản lý dự án cùng hai prompt QA hoàn tất bộ này.

Các prompt không phụ thuộc công cụ — README nói chúng chạy được trong Claude, ChatGPT hoặc Gemini — và hướng dẫn đóng góp yêu cầu mỗi tác giả cung cấp 3 đến 5 "Notes" ngắn kèm mẹo lặp lại.

Studio biến cùng bộ lý thuyết đó thành một lộ trình sản xuất gồm 3 bước. Bạn nhập mục tiêu và SOP; bộ máy quyết định chọn lý thuyết và nhúng quy tắc động từ Bloom Cải tiến cùng trần khả năng đọc ở lớp 8 vào prompt; bạn sao chép prompt đó vào một mô hình và dán JSON trở lại. Sau đó khung cung cấp bố cục, nên một mô hình viết markup kém không thể làm hỏng trang.

Kho của nó gồm 2 bản xuất được tạo từ một tài liệu nguồn, một SOP ứng phó lừa đảo: một trang học thụ động với thẻ lật và chấm điểm Đúng/Sai, và một mô phỏng lập bản đồ hành động mở đầu bằng email giả mạo của một lãnh đạo và báo cáo hậu quả trên một dòng thời gian. Cặp này là minh chứng rõ nhất cho tuyên bố của tác giả, và đó là so sánh của chính tác giả chứ không phải một kiểm nghiệm độc lập.

Đầu ra là một tệp HTML duy nhất, mà README nói phù hợp với lưu trữ web, nhúng vào Rise 360 hoặc đóng gói SCORM.

## Dành cho ai

Nhà thiết kế giảng dạy và nhà phát triển công nghệ giáo dục muốn có điểm khởi đầu được gắn thẻ lý thuyết thay vì một hộp prompt trống, và các đội L&D đang xây khóa học Articulate Rise hoặc Storyline. Nó phù hợp với người đã biết lý thuyết nào hợp với dự án và muốn bộ khung prompt. Đây là bộ sản xuất chuyên nghiệp nhắm vào học tập của người lớn và [[professional-training|tại nơi làm việc]], không phải công cụ lớp học cho học sinh.

Studio phù hợp với cùng người đó ở giai đoạn sau, khi sản phẩm bàn giao là một kịch bản chứ không phải một tài liệu. Nó yêu cầu một quy trình nguồn, nên nó là công cụ nơi làm việc hoặc tuân thủ trước khi là công cụ giảng dạy.

## Ghi chú và lưu ý

- **Số đếm không khớp nhau.** Huy hiệu README của thư viện và bảng danh mục của nó đều nói 23 prompt; kho chứa 22 tệp prompt Markdown, và bảng chỉ mục riêng của nó dừng ở 22.
- **Việc gắn thẻ lý thuyết là cách xếp của chính tác giả.** Không có gì kiểm chứng rằng một prompt áp dụng lý thuyết mà nó nêu tên. "Dựa trên bằng chứng" và "sẵn sàng sản xuất" là các tuyên bố của tác giả, và mỗi đầu ra vẫn cần chuyên gia nội dung kiểm tra trước khi đưa vào khóa học. Thư viện 60 lý thuyết của studio cũng là cách xếp chưa được kiểm chứng đó.
- **Khả năng truy cập là một tuyên bố, không phải một cuộc kiểm toán.** Khung của studio được mô tả là cố định và tuân thủ WCAG 2.1 AA, và không có kiểm tra của bên thứ ba nào được báo cáo. Hãy coi nó là điểm khởi đầu tốt hơn một trang do mô hình viết, không phải một hồ sơ tuân thủ.
- **So sánh trong bản demo là của tác giả.** 2 bản xuất từ một SOP cho thấy một trang thụ động bên cạnh một mô phỏng lập bản đồ hành động; liệu bản thứ hai có dạy nhiều hơn hay không thì không được đo.
- **Giấy phép khác nhau giữa hai bên.** Thư viện prompt dùng giấy phép MIT, tự do sao chép và chỉnh sửa với ghi nguồn. Kho của studio không nêu giấy phép nào, nên mã của nó đọc được nhưng không được cấp phép để tái sử dụng.
- **Rất mới và chưa được kiểm định.** Thư viện có một người đóng góp và 2 sao, được tạo ngày 15 tháng 11 năm 2026; studio được tạo ngày 26 tháng 11 năm 2026 với 8 commit và 2 sao. Không có bản phát hành nào cho cả hai. Số liệu áp dụng tính đến ngày 28 tháng 11 năm 2026.
- **Phụ thuộc mô hình.** Chất lượng đầu ra của studio dựa vào JSON mà mô hình trả về; một câu trả lời sai định dạng và một lựa chọn lý thuyết không phù hợp đều đi vào khung mà không bị thay đổi.
