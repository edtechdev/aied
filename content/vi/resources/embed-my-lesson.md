---
title: "EmbedMy Lesson"
created: "2026-12-13T15:00:00-05:00"
updated: "2026-12-13T15:00:00-05:00"
type: resource
summary: "Một ứng dụng mã nguồn mở và trình kết nối cho ChatGPT, Claude và Grok, biến một bài học được mô tả thành hoạt động H5P chơi được — bất kỳ loại nào trong 55 loại nội dung — ngay trong câu trả lời của cuộc trò chuyện, và trả về một tệp .h5p cho Moodle hoặc WordPress."
url: https://embed-my.org/
source_code: https://github.com/embed-my/website
author: "Missing Elements"
author_url: https://embed-my.org/support/
resource_type: [application, developer tool]
access: [free]
license: "MIT (site and H5P Toolkit); the H5P runtime the play page loads is GPL-3.0, and each H5P library keeps its own license"
last_verified: "2026-12-13"
foundations: [learning-design]
technology: [generative-ai, llm]
assessment: [formative-assessment]
audience: [instructors, instructional designers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/embed-my-lesson
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
source_updated: "2026-12-13T09:17:40-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [formative-assessment, learning-design, generative-ai, llm]
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

**EmbedMy Lesson** đưa việc soạn H5P vào trong một cuộc trò chuyện AI. Hãy mô tả một bài trắc nghiệm, một video tương tác hay một kịch bản phân nhánh, và câu trả lời sẽ mang theo một hoạt động chạy được ngay tại chỗ, cùng một tệp `.h5p` để thả vào Moodle, WordPress hoặc bất kỳ trang H5P nào khác. Nó chạy như một trình kết nối cho ChatGPT, Claude và Grok; địa chỉ cho một cuộc trò chuyện nhận trình kết nối tùy chỉnh là `https://mcp.embed-my.org/mcp`.

## Bạn có thể làm gì với nó

**Tạo một [[formative-assessment|bài kiểm tra]] mà không cần cài H5P.** Một hoạt động H5P thường cần một trang H5P để soạn trên đó. Ở đây hoạt động được cuộc trò chuyện viết ra và được dựng ngay trong trình duyệt, nên một bài trắc nghiệm năm câu, một bài kéo thả từ, một bộ thẻ hội thoại hay một cuốn sách tương tác đến trong câu trả lời mà không cần gì để lưu trữ. Ứng dụng biết 55 loại nội dung H5P, hỏi chúng theo tên hoặc chọn một loại từ phần mô tả.

**Biến tài liệu của chính bạn thành hoạt động.** Điểm khởi đầu có thể là một chủ đề, văn bản dán vào, một tệp PDF hoặc một video từ YouTube hay Vimeo. Với video, cuộc trò chuyện không xem đoạn phim: bạn nêu độ dài và nội dung của nó, rồi nó đặt câu hỏi ở những mốc thời gian mà sau đó bạn kiểm tra bằng cách chạy thử hoạt động.

**Mang kết quả đi nơi khác.** Mỗi thẻ tải về một gói `.h5p` chuẩn, nên một sản phẩm làm trong cuộc trò chuyện có thể được triển khai qua [[learning-design|thiết kế khóa học]] và LMS của chính nhà trường.

**Lặp lại bằng cách yêu cầu.** “Làm câu thứ hai dễ hơn” tạo ra một thẻ mới với hoạt động đã thay đổi, chứ không phải một phiên trình soạn thảo.

## Dành cho ai

Giáo viên và nhà thiết kế giảng dạy muốn có tính tương tác kiểu H5P nhưng không muốn một máy chủ, một lần cài plugin hay một trình soạn H5P để học. Nó cũng hợp với những ai đã dùng [[generative-ai|AI tạo sinh]] cho tài liệu bài học và muốn đầu ra ở một định dạng mang đi được thay vì một bức tường chữ. Một ứng dụng trò chuyện nhận trình kết nối là điều kiện tiên quyết duy nhất, và gói đăng ký đó mới là chi phí thật.

## Ghi chú và lưu ý

Nó miễn phí, giấy phép MIT và không cần tài khoản; trang nói rằng tệp ở lại trên thiết bị và máy chủ không giữ gì, chi tiết trên trang quyền riêng tư của nó. Tuyên bố về hiệu quả — rằng khoảng 70% một hoạt động được bản dựng trong trình duyệt viết ra, 1,730 token so với 5,680 cho cùng bài học khi hỏi một cách thông thường — là phép đo của chính dự án về đầu ra của [[llm|mô hình]], hữu ích như một hướng đi hơn là một chuẩn so sánh. Các câu hỏi được tạo là của cuộc trò chuyện, nên mọi hoạt động đều cần được kiểm tra trước khi người học gặp nó. Các gói được dựng bằng thư viện H5P hiện hành và cần Moodle 4.5.11, 5.0.7, 5.1.4 trở lên, hoặc plugin H5P cho WordPress 1.17 trở lên. Trang không liên kết với H5P Group.

## Khái niệm liên quan

- [[formative-assessment]]
- [[learning-design]]
- [[generative-ai]]
- [[llm]]
