---
title: "ES-LLMs Research Toolkit"
type: resource
summary: "Bộ công cụ tái lập theo giấy phép MIT cho kiến trúc gia sư ES-LLMs: các luật sư phạm, bộ kiểm thử an toàn 24 tình huống, trình mô phỏng sinh viên tổng hợp, thang đánh giá và một giám khảo đa LLM."
url: https://github.com/nizamkadirteach/aied2026-es-llms
source_code: https://github.com/nizamkadirteach/aied2026-es-llms
author: "Nizam Kadir"
author_url: https://orcid.org/0000-0002-6725-1133
resource_type: [research collection, developer tool, dataset or benchmark]
access: [free]
last_verified: "2026-11-27"
foundations: [agentic-ai]
technology: [llm, intelligent-tutoring, knowledge-tracing]
assessment: [assessment]
ethics: [explainable-ai, trust-calibration]
audience: [researchers, educational technology developers, instructional designers]
level: [middle school]
connected_concepts: [intelligent-tutoring, llm, agentic-ai, knowledge-tracing, assessment, explainable-ai]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/es-llms-toolkit
source_updated: "2026-11-28T05:20:00-05:00"
translation_note: "*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

**ES-LLMs Research Toolkit** là kho tái lập chính thức cho kiến trúc [[intelligent-tutoring|gia sư thông minh]] được mô tả trong [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]], kiến trúc này tách các quyết định [[pedagogy|sư phạm]] khỏi cách diễn đạt câu trả lời. Mã nguồn theo giấy phép MIT và được tổ chức như một bộ công cụ nghiên cứu chứ không phải một gia sư có thể triển khai: nó chứa bộ điều phối dựa trên luật cùng các tác nhân chuyên biệt, một bộ kiểm thử [[pedagogical-safety|an toàn sư phạm]] 24 tình huống, một [[simulation|trình mô phỏng]] Monte Carlo với bốn nguyên mẫu sinh viên tổng hợp, một giám khảo đa LLM với thang bảy chiều, và các tài liệu đánh giá bởi con người đã dùng trong bài báo.

## Bạn có thể làm gì với nó

Thư mục `benchmark` chứa bộ an toàn 24 tình huống, gồm cả các ca lạm dụng gợi ý và phân tâm ngoài chủ đề, dưới dạng JSON. `simulator` chạy những lô lớn phiên sinh viên tổng hợp từ tham số BKT. `evaluator` chứa prompt của giám khảo và một script chấm nhật ký hội thoại bằng sáu mô hình tiên tiến, còn `metrics` tính hiệu quả của gợi ý và mức tuân thủ ràng buộc. Thư mục `evaluation` có thang đánh giá của con người, và thư mục `examples` gồm điểm của chuyên gia đã ẩn danh cùng đầu ra mô phỏng. Một notebook Colab minh họa quy trình, và một sandbox công khai được liên kết từ kho.

## Dành cho ai

Nhà nghiên cứu muốn tái lập hoặc phản biện các so sánh trong bài báo, và lập trình viên đang xây một gia sư [[llm|LLM]] nhiều ràng buộc, muốn có ví dụ hoàn chỉnh về một bộ điều phối tất định với một bước hiển thị duy nhất. Nhà thiết kế giảng dạy có thể đọc luật và [[rubrics|thang đánh giá]] để thấy một chính sách gia sư [[agentic-ai|đa tác nhân]] có thể kiểm toán trông như thế nào, nhưng kho này không phải một ứng dụng sẵn sàng cho học phần.

## Ghi chú và lưu ý

Bộ công cụ là một nguyên mẫu nghiên cứu, không phải tích hợp LMS hay dịch vụ gia sư được lưu trữ. Để chạy nó cần Python và, cho giám khảo LLM cùng bộ hiển thị, khóa API của nhà cung cấp; giấy phép MIT bao phủ mã nguồn, không bao phủ việc dùng mô hình. Sandbox và dữ liệu đánh giá là bản phát hành của chính các tác giả, và kho chưa có bản phát hành nào được gắn thẻ, chỉ có hai sao khi kiểm tra ngày 2026-11-27, nên hãy coi nó là một gói tái lập sơ khai chứ không phải sản phẩm được duy trì. Bộ kiểm thử và thang đánh giá mã hóa những luật sư phạm của bài báo này; dùng chúng để đánh giá một gia sư khác là giả định rằng những luật đó là chuẩn đúng, đúng vào câu hỏi mà một đánh giá riêng nên kiểm nghiệm.

## Khái niệm liên quan

[[intelligent-tutoring]], [[llm]], [[agentic-ai|AI tác tử]], [[knowledge-tracing]], [[assessment]], [[explainable-ai]]
