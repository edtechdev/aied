---
title: "OmniEdu"
created: "2026-11-29T11:41:17-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Các mô hình nền K–12 mở ở quy mô 4B, 9B và 27B, phát hành kèm hỗn hợp chỉ dẫn, quy trình dữ liệu, cấu hình tinh chỉnh và một bộ công cụ đánh giá."
url: https://github.com/haolpku/Omni-Edu
source_code: https://github.com/haolpku/Omni-Edu
author: "Hao Liang, Qihan Lin, Meiyi Qiang, Linzhuang Sun, Hengyi Feng, Mingrui Chen, Sizhe Qiu and Wentao Zhang"
resource_type: [developer tool, dataset or benchmark]
access: [free]
license: "Apache-2.0 for the code; model weights and third-party datasets keep their own licenses"
last_verified: "2026-11-29"
technology: [llm-training-and-fine-tuning, open-source, intelligent-tutoring, multimodal]
foundations: [curriculum-design]
pedagogy: [scaffolding]
methods: [benchmark, ai-ed-evaluation]
level: [k 12]
audience: [instructors, researchers, software developers]
confidence: high
connected_concepts: [llm-training-and-fine-tuning, open-source, curriculum-design, intelligent-tutoring, scaffolding, multimodal, benchmark]
connected_articles: [omniedu-open-educational-foundation-models-2026]
connected_videos: [omniedu-explained]
contributors: [editor]
translation_of: resources/omniedu
source_updated: "2026-11-29T02:30:00-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

**OmniEdu** là phần được phát hành của [[omniedu-open-educational-foundation-models-2026|bài báo OmniEdu]]: ba mô hình K–12 ở quy mô 4B, 9B và 27B trên các backbone Qwen, công bố cùng hỗn hợp chỉ dẫn 69,999 mẫu, quy trình sáu giai đoạn đã tạo ra nó, cấu hình tinh chỉnh và một bộ công cụ đánh giá. Bài báo báo cáo điểm số của các mô hình; kho mã là thứ cho phép một phòng thí nghiệm hay một học khu tự vận hành chúng và huấn luyện lại.

## Bạn có thể làm gì với nó

Bạn có thể tự chạy bất kỳ quy mô nào trong ba quy mô. Trọng số BF16 có tổng dung lượng 8.46, 17.53 và 50.96 GiB dưới dạng safetensors, và các bản dựng FP8 cắt lượt tải xuống 37–44% (5.14, 11.09 và 28.30 GiB), với một bản Pro phát hành tháng 11 năm 2026 bổ sung các bản dựng GGUF cho suy luận cục bộ. Kho mã cung cấp một công thức vLLM cho một endpoint tương thích OpenAI ở ngữ cảnh 32,768 token với chế độ suy nghĩ bị tắt, vì quá trình huấn luyện dùng một mẫu không suy nghĩ. Một gói Python `omniedu` bao bọc chat, đầu vào hình ảnh, các chỉ dẫn giảng dạy theo nhiệm vụ, các lượt chạy hàng loạt JSONL và một bộ đánh giá trải trên mười hai chuẩn đánh giá giáo dục và tổng quát, kèm cách cho điểm các câu trả lời mở. Hỗn hợp chỉ dẫn được tải từ Hugging Face với tên `core_v6_full_system_prompted`, còn `data_preparation/` và `training/` chứa quy trình và cấu hình LLaMA-Factory đứng sau lượt [[llm-training-and-fine-tuning|tinh chỉnh]] toàn bộ tham số.

## Dành cho ai

Giảng viên và nhà nghiên cứu muốn có một mốc so sánh K–12 tái lập được mà họ có thể tự kiểm tra, thay vì một lời gọi API; các nhà phát triển đang xây một lớp [[intelligent-tutoring|gia sư thông minh]] hay [[scaffolding|giàn giáo]] trên trọng số do chính họ vận hành; và những nhóm nghiên cứu thiết kế giám sát, vì mọi mẫu trong hỗn hợp đều được gán nhãn theo năng lực chứ không theo môn học hay nguồn.

## Ghi chú và lưu ý

Mã nguồn theo giấy phép Apache-2.0; trọng số và mọi tập dữ liệu, chuẩn đánh giá của bên thứ ba giữ giấy phép riêng, nên việc triển khai thương mại cần một lần rà soát riêng. Một lượt tải FP8 nhỏ hơn không bảo đảm bộ nhớ phục vụ thấp hơn — Transformers có thể giải nén trọng số FP8 theo khối khi nạp, đó là lý do kho mã trỏ tới vLLM cho định dạng đó, và phần tháp thị giác vẫn không bị lượng tử hóa. Các tác giả nêu rõ rằng điểm [[benchmark|chuẩn đánh giá]] không thiết lập được [[learning-gains|lợi ích học tập]] trên lớp và rằng đầu ra cần giảng viên rà soát trước khi dùng cho mục đích có hệ quả. Kết quả của chính họ không đồng đều: một mô hình độc quyền vẫn dẫn đầu tỷ lệ thắng của giàn giáo, và việc chẩn đoán trạng thái kiến thức chỉ đạt cao nhất khoảng 54%.
