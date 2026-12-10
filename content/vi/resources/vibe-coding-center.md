---
title: "Vibe-Coding Center"
created: "2026-11-13T08:43:40-05:00"
type: resource
summary: "Cẩm nang thực địa dành cho nhà giáo dục về việc xây một trang web giáo dục tĩnh với một trợ lý lập trình AI: bốn tệp hướng dẫn Markdown về thiết kế, bảo mật, quyền riêng tư của sinh viên và sửa chữa, kèm một thư viện kỹ năng sẵn sàng cho tác tử và một gói tải xuống."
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
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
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


*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

**The Vibe-Coding Center** là cẩm nang thực địa miễn phí của Miguel Guhlin dành cho một [[teacher-role|giáo viên]] muốn [[vibe-coding|viết bằng vibe coding]] một trang giáo dục tĩnh nhỏ với một trợ lý lập trình AI — một phiếu ra khóa học, một bài kiểm tra, một hồ sơ lớp — mà không gửi kèm một khóa API bị lộ hay dữ liệu sinh viên.

## Bạn có thể làm gì với nó

Bốn tệp hướng dẫn mang nội dung chỉ dẫn: `WEB_DESIGN.md`, `EDU_COMPLIANCE.md`, `securevcc.md`, và một hướng dẫn thứ tư mới hơn, Vibe-Code Rescue, để ổn định một dự án cứ hỏng mãi. Hãy tải chúng vào thư mục gốc của dự án cùng một `PROJECT_BRIEF.md` đã điền, ghi lại bạn đang xây gì và xây cho ai, rồi yêu cầu trợ lý đọc và áp dụng cả bốn; hướng dẫn nói rõ rằng có mặt không phải là được kích hoạt, nên các tệp phải được nêu tên trong yêu cầu. Các hướng dẫn dễ đọc giải thích từng tệp, gồm một bài đi qua "Bốn kiểm tra trước khi bạn chia sẻ": thu thập ít dữ liệu sinh viên hơn, kiểm tra một khóa API bị lộ, khớp thiết kế của công cụ với nhiệm vụ học tập của nó, và tái hiện rồi sửa một lỗi trước khi tin vào bản sửa.

Bên cạnh các hướng dẫn là một thư viện gồm 25 kỹ năng dùng lại được, bao trùm các quy trình làm việc về học tập, viết, bằng chứng và phát triển ứng dụng, mỗi kỹ năng được cung cấp dưới dạng Markdown kèm một prompt thiết lập và một prompt sử dụng, cùng các bản phác thảo ý tưởng và hình minh họa chủ đạo gợi ý chứ không cung cấp sẵn những ứng dụng hoàn chỉnh. Mỗi kỹ năng cũng có thể được tạo bên trong một dự án như một kỹ năng tác tử. Gói đầy đủ chứa bốn hướng dẫn nổi bật, 29 tệp kỹ năng sẵn sàng cho tác tử tính cả chính các hướng dẫn, các tệp tham chiếu và nguồn gốc SecureVCC, các ví dụ con trỏ cho cả AGENTS.md và CLAUDE.md, hình minh họa chủ đạo và cả hai phần giải thích trực quan, cùng mã nguồn trang web với các script rà soát tài nguyên và dựng lại. Một bản kê SHA-256 đi kèm lượt tải xuống, và việc đọc không cần tài khoản.

Trang [ví dụ EduSynth Hub](https://mguhlin.github.io/funquiz/examples.html) đồng hành cho thấy kết quả dưới dạng công cụ tĩnh đang chạy chứ không phải ảnh chụp màn hình: một trình tạo phiếu ra khóa học viết câu hỏi ở một mức SOLO Taxonomy đã chọn, một hồ sơ sinh viên là một tệp HTML duy nhất trên GitHub Pages, và một thư viện tài nguyên phát triển chuyên môn tìm kiếm được, tất cả chạy phía máy khách mà không cần đăng nhập LMS.

## Dành cho ai

Giáo viên và [[learning-design|nhà thiết kế học tập]] ở [[k-12|K-12]] và [[higher-ed|giáo dục đại học]], những người có thể mô tả công cụ mình muốn và sẵn sàng kiểm tra điều trợ lý đã tạo ra. Nó cũng phù hợp với một khoa muốn có một danh sách kiểm tra dùng chung trước khi bất kỳ ai xuất bản một công cụ dành cho sinh viên, và với giảng viên dạy [[ai-literacy|năng lực AI]] qua việc xây dựng thay vì qua phê phán.

## Ghi chú và lưu ý

Trung tâm này là hướng dẫn, không phải một sản phẩm tuân thủ: hướng dẫn về giáo dục tách các biện pháp bảo vệ kỹ thuật khỏi việc rà soát pháp lý và sự cho phép của nhà trường, nên một lần rà soát kỹ thuật không thay thế cả hai. Hướng dẫn về bảo mật yêu cầu bằng chứng từ mã nguồn và các bài kiểm thử tổng hợp an toàn, thay vì coi một nút bị ẩn, một đăng nhập chạy được hay một báo cáo quét sạch là bằng chứng rằng thông tin riêng tư đã được bảo vệ. Dựng lại các trang HTML đã xuất bản cần Python và phụ thuộc được liệt kê trong `requirements.txt`, một phụ thuộc lúc dựng chứ không phải phụ thuộc của người truy cập. Kho mã theo giấy phép MIT, còn hình ảnh của bên thứ ba và các dự án được liên kết giữ điều khoản riêng, ghi trong `CREDITS.md`; trang web ghi công việc tinh chỉnh thiết kế cho unslop của Damir Sokolovsky theo CC BY 4.0.
