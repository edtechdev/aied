---
title: "Knowledge Spaces"
type: resource
summary: "Bộ mười Claude Code Agent Skill miễn phí, giấy phép MIT, biến tài liệu học phần thành đồ thị tri thức theo Knowledge Space Theory, kèm đánh giá thích ứng và kế hoạch giảng dạy cá nhân hóa."
url: https://github.com/vanderbilt-data-science/knowledge-spaces
source_code: https://github.com/vanderbilt-data-science/knowledge-spaces
author: "Vanderbilt Data Science Institute"
author_url: https://www.vanderbilt.edu/datascience/
resource_type: [agent skill]
access: [free]
last_verified: "2026-11-27"
foundations: [learning-design, curriculum-design]
technology: [adaptive-learning, knowledge-graph, intelligent-tutoring, personalized-learning, learning-analytics]
assessment: [assessment]
audience: [instructors, instructional designers, educational technology developers, researchers]
level: [higher ed]
connected_concepts: [adaptive-learning, knowledge-graph, assessment, personalized-learning, learning-analytics, curriculum-design, intelligent-tutoring]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/knowledge-spaces
source_updated: "2026-11-27T14:35:00-05:00"
translation_note: "*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

**Knowledge Spaces** là một bộ mười Claude Code Agent Skill của Viện Khoa học Dữ liệu Vanderbilt, triển khai toàn bộ quy trình Knowledge Space Theory trên chính tài liệu của một học phần. Đưa vào một đề cương, sách giáo khoa hay văn bản tiêu chuẩn, các skill sẽ trích xuất những đơn vị tri thức nguyên tử, đề xuất quan hệ tiên quyết, dựng các trạng thái tri thức khả thi, rồi dùng cấu trúc đó cho đánh giá thích ứng và lập kế hoạch giảng dạy. Đầu ra là một [[knowledge-graph|đồ thị tri thức]] JSON.

## Bạn có thể làm gì với nó

Bốn giai đoạn tổ chức các skill. Phân tích miền trích xuất các đơn vị và phân rã mục tiêu học tập; xây dựng cấu trúc dựng quan hệ tiên quyết và liệt kê các trạng thái khả thi, các rìa và lộ trình học; phần ứng dụng bao gồm đánh giá thích ứng với BLIM hoặc PoLIM, tạo tài liệu cá nhân hóa và lập kế hoạch bài giảng đúng lúc; phần bảo trì cập nhật cấu trúc khi [[curriculum-design|chương trình]] thay đổi. Một skill kiểm định kiểm tra các tính chất toán học và sư phạm trước khi cấu trúc được dùng. Dự án neo quy trình vào Knowledge Space Theory, Competence-Based KST, Formal Concept Analysis và Evidence-Centered Design, kèm thư mục hơn 60 tài liệu tham khảo.

## Dành cho ai

Giảng viên muốn thấy cấu trúc tiên quyết đằng sau một học phần, [[learning-design|nhà thiết kế giảng dạy]] xây các lộ trình [[adaptive-learning|thích ứng]], và lập trình viên cần một mô hình có nguyên tắc thay vì gắn thẻ tùy tiện. Nhà nghiên cứu có thể dùng quy trình này để tạo cấu trúc phục vụ nghiên cứu, nhưng nên coi các đồ thị thu được là giả thuyết chứ không phải mô hình miền đã được kiểm chứng.

## Ghi chú và lưu ý

Kho này có giấy phép MIT và miễn phí để clone, nhưng nó không phải công cụ độc lập: nó cần Claude Code CLI và Python 3.9 trở lên, và dùng các skill sẽ tiêu tốn lượt dùng mô hình Anthropic, nên phần mềm miễn phí còn phần suy luận thì không. Claude đóng vai chuyên gia miền khi đề xuất quan hệ tiên quyết, và skill kiểm định chỉ kiểm tra các tính chất toán học, sư phạm nội tại, chứ không kiểm tra xem những quan hệ đó có đúng với một chương trình cụ thể hay không; giảng viên vẫn phải xem lại đồ thị. Dự án còn non — ba commit, không có bản phát hành nào, 35 sao và 5 bản fork khi kiểm tra ngày 2026-11-27 — và ghi chú đóng góp của chính dự án liệt kê việc kiểm chứng thực nghiệm trên dữ liệu sinh viên thật và tích hợp LMS là những việc còn phải làm.

## Khái niệm liên quan

[[adaptive-learning]], [[knowledge-graph]], [[assessment]], [[personalized-learning]], [[learning-analytics]], [[curriculum-design|thiết kế chương trình]], [[intelligent-tutoring]]
