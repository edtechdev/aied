---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-04T10:43:15-05:00"
type: resource
summary: "Trình dựng khóa học mã nguồn mở, tự vận hành, biến một chủ đề hoặc tài liệu tải lên thành bài học, bài tập, một gia sư bám nguồn và các giao diện được tạo ngay bằng OpenUI."
url: https://skillnet.es/
source_code: https://github.com/ANFAIA/SkillNet
author: "ANFAIA"
author_url: https://skillnet.es/
resource_type: [custom app builder, application, ai tutor, developer tool]
access: [free]
license: "Apache-2.0"
last_verified: "2026-12-04"
technology: [adaptive-learning, generative-ai, personalized-learning, open-source]
level: [higher ed, adult learning]
audience: [instructors, learners, educational technology developers]
confidence: high
connected_concepts: [adaptive-learning, generative-ai, personalized-learning, open-source]
contributors: [editor]
translation_of: resources/skillnet
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

**SkillNet** là một hệ thống khóa học thích ứng [[open-source|mã nguồn mở]] của dự án ANFAIA, phát hành theo Apache 2.0 và chạy trên hạ tầng của chính bạn bằng Docker. Bạn đưa cho nó một chủ đề hoặc tải lên tài liệu PDF, DOCX, Markdown hay TXT; nó dựng một khóa học với bài học và bài tập, bố trí một gia sư truy xuất các nguồn đã ghi danh và trả về nguồn gốc, đồng thời ghi lại việc ghi danh, các lần thử và mức thành thạo. Trang web ghi bản phát hành là đang trong quá trình phát triển.

## Bạn có thể làm gì với nó

Phần tạo nên khác biệt là giao diện. SkillNet tổng hợp từng trải nghiệm học tập bằng [OpenUI](https://github.com/thesysdev/openui), một khung giao diện sinh tạo với OpenUI Lang là định dạng gọn, ưu tiên truyền tải, dành cho phần đánh dấu giao diện do mô hình phát ra; một thư viện thành phần được chuyển thành chỉ dẫn cho câu lệnh, và một bộ kết xuất vẽ kết quả khi các token đến. SkillNet ghim các gói thật, `@openuidev/react-lang@0.2.9` và `@openuidev/lang-core@0.2.10`, ở đúng phiên bản, sinh câu lệnh từ danh mục thành phần giao diện của chính nó trong một bước dựng, và kết xuất phương ngữ trả về trên những thành phần nó tự đăng ký. Tài liệu thích ứng của nó giữ lớp phản ứng ở trạng thái tắt: không nhà cung cấp công cụ, không hành động, không cập nhật trạng thái chảy ngược về mô hình, nên giao diện khác nhau theo từng người học nhưng không đối thoại với nhau. Các thành phần học tập đến từ một tập con được ghim của Didact, một thư viện thành phần React xây cho việc giảng dạy. Khi đã cấu hình nhà cung cấp, nó cũng tạo podcast, infographic, bộ slide và video thuyết minh, còn một REST API cùng các bộ chuyển đổi A2A và MCP tùy chọn cho phép công cụ khác điều khiển nó.

## Dành cho ai

Các nhóm [[adaptive-learning|học tập thích ứng]] muốn xem xét và tự vận hành toàn bộ hệ thống thay vì gọi API; giảng viên và nhà thiết kế khóa học thích tải lên tài liệu của mình hơn là bắt đầu từ một mô hình trống; và nhà phát triển quan tâm đến [[generative-ai|giao diện sinh tạo]] như một mẫu đang chạy được, vì đây là một sản phẩm học tập đã phát hành, kết xuất giao diện do mô hình tạo ra chứ không phải văn bản do mô hình tạo ra. Nó cũng phù hợp với việc định hướng nhân sự trong tổ chức, điều mà trang web liệt kê bên cạnh lớp học và việc tự học.

## Ghi chú và lưu ý

Tự vận hành là mô hình truy cập: phần mềm miễn phí, nhưng suy luận mô hình là chi phí của bạn, qua một nhà cung cấp tương thích OpenAI hoặc một mô hình cục bộ. OpenUI đang ở API 0.2.x mà chính những người tích hợp nó mong sẽ vỡ, đó là lý do SkillNet ghim phiên bản chính xác và giữ một bài kiểm tra trôi. Việc lớp phản ứng bị tắt là một giới hạn thật đối với [[personalized-learning|cá nhân hóa]]: hệ thống có thể đổi giao diện mà một người học nhìn thấy, chứ không cho họ hành động qua đó rồi đưa kết quả trở lại. Cách diễn đạt của chính trang web là việc tạo ra trải nghiệm tương tác tốt vẫn đắt và chậm, và những ví dụ sớm nhất là bản trình diễn chứ không phải một năng lực phổ quát.

## Khái niệm liên quan

- [[generative-ai|AI sinh tạo]]
- [[adaptive-learning|Học tập thích ứng]]
- [[personalized-learning|Học tập cá nhân hóa]]
- [[open-source|Mã nguồn mở]]
