---
title: "conText"
created: "2026-11-12T11:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Gia sư trên trình duyệt miễn phí đọc ảnh chụp vở ghi, PDF hoặc văn bản, rồi dẫn dắt sinh viên theo kiểu Socrates bằng tiếng Anh hoặc tiếng Tây Ban Nha trong khi vẽ trực tiếp đồ thị các ý tưởng họ kết nối khi nói."
url: https://context.aideatext.ai/?lang=en
author: "AIdeaText"
author_url: https://aideatext.ai/
resource_type: [custom app builder, ai tutor, application]
access: [free]
last_verified: "2026-11-12"
pedagogy: [socratic-method, metacognition, scaffolding]
technology: [conversational-ai, knowledge-graph, speech-and-voice-technologies]
assessment: [formative-assessment]
audience: [learners, instructors, faculty developers]
level: [k 12, higher ed]
translation_of: resources/context-aideatext
source_updated: "2026-11-13T12:50:00-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-12"
    agent: hermes-agent
connected_concepts: [socratic-method, knowledge-graph, metacognition, scaffolding, formative-assessment, speech-and-voice-technologies]

---


*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

conText là minh họa nhỏ gọn rõ nhất cho một hướng đi mà [[intelligent-tutoring|gia sư AI]] phần lớn chỉ nói tới và hiếm khi hiện thực hóa: mô hình không trả lời câu hỏi của sinh viên mà hỏi câu tiếp theo, và ý tưởng của sinh viên được vẽ thành đồ thị ngay khi họ nói. Tải lên ảnh một trang vở, một PDF hoặc một văn bản, công cụ trước hết nói điều mình đã hiểu, rồi bắt đầu một cuộc đối thoại [[socratic-method|Socrates]] bằng giọng nói. Mỗi ý tưởng sinh viên nêu ra hiện thành một nút trong [[knowledge-graph|đồ thị tri thức]] trực tiếp; các cạnh xuất hiện khi cuộc trò chuyện kết nối chúng, và bảng bên báo còn bao nhiêu ý tưởng chưa được nối.

## Bạn có thể làm gì với nó

Vòng lặp được cố ý làm ngắn. Tài liệu đi vào (tối đa 10 MB, tám trang PDF hoặc 15.000 ký tự văn bản), gia sư đọc lại nó, và cuộc trò chuyện diễn ra bằng giọng nói — trang nói gia sư không chấm điểm và không viết thay sinh viên. Đồ thị là sản phẩm khiến buổi học có giá trị về sau: nó cho thấy sinh viên thực sự đặt ý tưởng nào vào quan hệ và ý tưởng nào còn rời rạc, một thứ cụ thể hơn nhiều để xem lại so với bản ghi trò chuyện. Buổi học có thể xuất thành tệp XML đồ thị và tải lại vào ngày khác để tiếp tục, và nút xóa sẽ xóa nó ngay lập tức; nếu không, máy chủ sẽ bỏ nó sau một giờ.

Sự kết hợp đó — một gia sư giữ lại câu trả lời, cộng với một bản ghi trực quan của lập luận — nằm đúng trong điều [[scaffolding|giàn giáo]] và phản tư [[metacognition|siêu nhận thức]] cố đạt tới, và nó cho [[teacher-role|giáo viên]] một thứ cụ thể để hỏi thay vì một bài luận đã hoàn tất hay một con số đúng. Cách đóng khung của chính trang là một kết quả đúng không còn chứng minh sự hiểu khi [[generative-ai|AI tạo sinh]] có thể tạo ra nó, nên quá trình phải hiển hiện.

## Dành cho ai

Sinh viên đang làm một bài đọc hoặc một bộ bài tập muốn được hỏi thay vì được trả lời thay, giáo viên muốn kiểm tra nhẹ nhàng xem sinh viên có nối được ý tưởng không, và chuyên gia phát triển giảng viên tìm một ví dụ cụ thể về bằng chứng quá trình. Giáo viên có hướng dẫn gắn với [[curriculum-design|chương trình]] bằng tiếng Anh, tiếng Tây Ban Nha, tiếng Bồ Đào Nha và tiếng Pháp; công cụ chạy bằng tiếng Anh và tiếng Tây Ban Nha, còn video hướng dẫn bằng tiếng Tây Ban Nha.

## Ghi chú và lưu ý

Không có giá hay tài khoản nào được công bố cho công cụ dành cho sinh viên, trong khi triển khai cho cơ sở — đám mây, tại chỗ hoặc lai — được cung cấp qua đề xuất riêng và một cuộc họp; hãy coi "miễn phí" là trạng thái của bản demo công khai vào tháng 11 năm 2026, không phải bảo đảm. Văn bản và hình ảnh đi tới một dịch vụ được lưu trữ chạy bằng Claude, và chính trang khuyên người dùng xóa tên, số tiền, địa chỉ và tên công ty trước khi tải lên, điều này chuyển gánh nặng khử nhận dạng sang người tải lên thay vì nền tảng. Các phiên tự xóa sau một giờ trừ khi được xuất. Công ty đứng sau cũng bán một nền tảng đánh giá đồ thị lập luận rộng hơn cho các cơ sở, và các tuyên bố về việc phân biệt đồ thị suy diễn, quy nạp, suy luận giả định và loại suy đến từ bốn văn bản tham chiếu — trang gọi đó là một minh họa, còn việc kiểm chứng ở quy mô lớn vẫn chưa tới.
