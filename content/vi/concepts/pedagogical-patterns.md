---
title: "Mô thức sư phạm (Pedagogical Patterns)"
created: "2026-11-30T10:04:33-05:00"
updated: "2026-12-12T17:54:18-05:00"
type: concept
foundations: [ai-education, learning-design]
pedagogy: [pedagogy, scaffolding]
assessment: [formative-assessment, peer-assessment, ai-feedback-quality]
audience: [instructors, instructional designers, faculty developers]
level: [higher ed, k 12]
confidence: high
connected_faqs: [designing-ai-into-learning, evidence-against-ai-detectors-education]
connected_resources: [learning-design-wiki, ai-ready-learning-pathways]
contributors: [editor]
translation_of: "concepts/pedagogical-patterns"
source_updated: "2026-12-04T10:35:49-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [pedagogy, learning-design, scaffolding, feedback, formative-assessment, peer-assessment, ai-feedback-quality, evaluative-judgment, feedback-literacy, human-in-the-loop-ai, oral-assessment, process-oriented-assessment, productive-failure, retrieval-spacing-interleaving, desirable-difficulties, misconceptions, refutation-text, learning-by-teaching, socratic-method, collaborative-learning, cognitive-offloading, metacognition, prompt-engineering, transfer-of-learning, assessment-validity, academic-integrity, ai-literacy, online-teaching-and-learning, higher-ed, k-12]
connected_articles: [pairr-ai-peer-review-2025, gift-ai-pairr-business-writing-2025, stillman-dear-gemini-pairr-critical-ai-literacies-2026, ai-peer-feedback-l2-writing-engagement-2026, chang-genai-peer-feedback-collaborative-argumentation-2026, rethinking-ai-writing-feedback-literacy, farrokhnia-genai-feedback-student-revisions-2026, guardrails-ai-teaching-assistants-programming-2026, ai-standardized-patient-scaffolding-medical-2026, hashmi-socratic-physics-chatbot-2025, agent-type-feedback-style-self-directed-learning-2026, adaptive-pretesting-retention, barcaui-chatgpt-cognitive-crutch-knowledge-retention-2025, ai-tutor-modality-randomized-field-experiment-2026, rachatasumrit-example-problem-ratio-2026, adaptive-scaffolding-cognitive-engagement-its, structured-reflection-ai-explanatory-feedback-2026, generative-ai-guardrails-harm-learning, guided-llm-scaffolding-independent-learning, preferred-scaffolding-ai-mathematical-modeling, puech-pedagogical-steering-llm-productive-failure-2025, pedagogy-ai-mistakes, kumar-genai-computing-education-systematic-review-2026, lukesova-clue-before-correction-2026, wang-genai-novice-learner-learning-by-teaching-2026, chatgpt-teachable-agent-programming-lbt-2024, explique-teachable-agent-algorithms-546-students-2026, socrates-students-instructors-llms-lbt-2025, code-review-genai-cs1, asynchronous-oral-assessment-2026, aivaluate-anxiety-assessment-2026, ai-supported-oral-assessment-tvet-2026, quantum-education-its, agentic-education-coding, pbl-biomedical-engineering-genai-2026, walkington-teachers-multi-agent-personalized-problem-generation-2026, zhao-learnlens-feedback-educators-loop, humble-prompt-injection-ai-grading-red-team-2026, golrang-propact-pair-programming-2026, cheng-symbiotic-role-design-human-genai-collaboration-2026, paratutor-parent-child-tutoring, ai-tutors-vs-tenacious-myths-personalized-dialogue-2026, akdogan-heat-temperature-conceptual-change-thesis-2025, ai-supported-inquiry-photosynthesis-respiration-2026, ai-enhanced-flipped-classroom-three-year-2026, flipped-learning-genai-design-education-2026, jing-genai-learning-outcomes-higher-ed-meta-analysis-2026, ai-tutor-statistical-programming-adoption-2026, beck-genai-literacy-economics-hands-on, ccct-cooperative-learning-technique, ai-assisted-seminar-learning-information-literacy-2026, alam-process-oriented-collaborative-essays-2026]
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Mô thức sư phạm (Pedagogical Patterns)** — những *chuỗi hoạt động có thứ tự* đã được nghiên cứu kiểm chứng, với sự chú ý đến chỗ [[generative-ai|AI tạo sinh]] bước vào chuỗi và chỗ [[human-in-the-loop-ai|phán đoán của con người]] phải được giữ lại. Trong khi [[pedagogy|sư phạm học]] lập danh mục các cách tiếp cận ([[active-learning|học chủ động]], [[problem-based-learning|học dựa trên vấn đề]], [[collaborative-learning|học hợp tác]]) và [[learning-design|thiết kế học tập]] mô tả cách một khóa học được thiết kế, các mô thức dưới đây lập danh mục những gì người học và người dạy thực sự *làm*, theo thứ tự nào, và điều gì đã xảy ra khi nó được thử. PAIRR — soạn thảo, phản hồi đồng đẳng, phản hồi của AI, suy ngẫm, chỉnh sửa — là ví dụ được ghi chép đầy đủ nhất, và mô thức nằm sau nó tái diễn qua nhiều lĩnh vực: nỗ lực trước, AI sau, phán đoán của con người ở chỗ có hệ trọng.

## Những câu hỏi cần cân nhắc

- Một mô thức là một *chuỗi*, không phải một công cụ. Hãy lấy một bài tập bạn dạy và viết ra thứ tự các bước người học thực hiện. Ở đâu trong thứ tự đó AI sẽ giúp ích, và ở đâu nó sẽ làm chính phần việc mà người học đáng lẽ phải làm?
- Một số mô thức ở đây cố ý trao cho AI một vai trò *yếu* — gợi ý thay vì đáp án, câu hỏi thay vì lời sửa. Vì sao một gia sư cố ý kém hữu ích hơn lại có thể tạo ra việc học tốt hơn, và điều đó hàm ý gì về những công cụ AI mà cơ sở của bạn đang mua?
- Mô thức có bằng chứng tốt nhất ở đây ([[learning-by-teaching|dạy học bằng cách giảng cho AI]]) yêu cầu người học giải thích, và nó cải thiện chất lượng giải thích cũng như chất lượng câu hỏi nhưng *không* cải thiện việc nhớ lại khách quan. Nếu bạn áp dụng nó, bạn sẽ thay đổi cách đánh giá của mình ra sao?
- Khi [[ai-feedback-quality|phản hồi của AI]] có chất lượng cao hơn phản hồi của [[teacher-role|giáo viên]], sinh viên không hề chỉnh sửa nhiều hơn. Điều đó gợi ý gì về sự khác biệt giữa việc tạo ra phản hồi và việc khiến sinh viên sử dụng nó?
- Bối cảnh thay đổi câu trả lời: một số mô thức được thử trực tuyến và bất đồng bộ, số khác được thử trực tiếp với một phòng thí nghiệm. Mô thức nào bạn có thể triển khai trong bối cảnh của mình mà không cần công cụ mới, và mô thức nào sẽ cần hạ tầng bạn không có?
- Gần như mọi mô thức ở đây đều giữ con người ở điểm phán đoán — chấm điểm, xác minh hoặc diễn giải. Đó là một lựa chọn thiết kế, một tất yếu dựa trên bằng chứng, hay một giới hạn của những gì đã được thử cho đến nay?

## Giới thiệu

Sư phạm học trả lời câu hỏi *chúng ta nên dạy như thế nào*; câu hỏi hẹp hơn và mang tính vận hành hơn là **các bước nên diễn ra theo thứ tự nào, và AI thuộc về đâu trong thứ tự đó?** Sự phân biệt này quan trọng bởi cùng một công cụ tạo ra kết quả trái ngược nhau tùy thuộc vào vị trí của nó trong một chuỗi. Một trợ lý AI tạo sinh được đặt trước khi người học thử một bài toán sẽ làm giảm một cách ổn định hiệu suất về sau khi không có trợ giúp; đặt sau một lần thử, với gợi ý thay vì đáp án, cùng loại hệ thống đó loại bỏ tác hại này.

Mỗi mô thức dưới đây được báo cáo kèm tình trạng bằng chứng, vì bằng chứng không đồng đều và sự khác biệt này quan trọng với bất kỳ ai đang quyết định áp dụng:

- **Đã kiểm chứng** — ít nhất một bài báo báo cáo một thử nghiệm có đối chứng hoặc so sánh.
- **Hỗn hợp** — đã được kiểm chứng, nhưng không có nhóm đối chứng, có kết quả xung đột, hoặc biến được kiểm chứng bị lẫn với một yếu tố khác.
- **Đề xuất thiết kế** — ý tưởng chỉ xuất hiện như một đề xuất hoặc một khung, không có thử nghiệm nào được báo cáo. Những mô thức này được tập hợp riêng dưới mục *Đề xuất thiết kế (chưa được kiểm chứng)*, và không phải là bằng chứng.

Các mô thức được nhóm theo chức năng mà chúng phục vụ trong một bài học: đặt nỗ lực trước sự trợ giúp, ghép phản hồi của AI với phản hồi của con người, xác minh sự hiểu thay vì xác minh đầu ra, biến người học thành người dạy, cấu trúc sự hợp tác, và đối diện với một [[misconceptions|hiểu lầm]] cụ thể. Bối cảnh (trực tuyến, trực tiếp, kết hợp) và lĩnh vực được báo cáo cùng từng mô thức, và được tóm tắt ở phần cuối.

## Những mô thức đặt nỗ lực trước sự trợ giúp

Những mô thức này chia sẻ một khẳng định mang tính cấu trúc: người học phải cam kết một lần thử trước khi AI đóng góp. Đây là quy tắc thiết kế được hỗ trợ nhất quán nhất trong tài liệu này.

### Truy xuất hoặc thử trước khi AI trả lời

**Bằng chứng: đã kiểm chứng.** Trình tự là: thử từ trí nhớ, nhận hướng dẫn hoặc một ví dụ, luyện tập trong các phiên cách quãng, chỉ tham khảo AI sau khi đã cam kết một lần thử, nhận phản hồi phụ thuộc vào câu trả lời để thăm dò hiểu lầm, và chỉ tiến bộ khi câu trả lời cho thấy mức độ tham gia thỏa đáng.

Một điều kiện truy xuất cách quãng thích ứng tạo ra điểm kiểm tra sau cao nhất (M = 78.19) và vượt trội có ý nghĩa so với việc học AI do người học tự điều hướng (M = 67.28, d = 0.92, p = .003) trên 89 sinh viên trong một khóa thống kê kết hợp, trong khi khoảng cách cố định không phân biệt được về mặt thống kê với khoảng cách thích ứng ([[adaptive-pretesting-retention|Akgun & Toker, 2026]]). Trường hợp tương phản mang tính quyết định: trong một [[rct|thử nghiệm ngẫu nhiên]] với 120 sinh viên, nhóm học *với* ChatGPT không hạn chế ghi nhớ ít hơn trong một bài kiểm tra bất ngờ 45 ngày sau đó — 57.5% đúng so với 68.5% ở người học truyền thống, t(83) = −3.19, p = .002, d = 0.68 — và cũng đã học ít hơn khoảng 45%, với bất lợi vẫn tồn tại khi đưa thời gian học vào làm biến hiệp biến ([[barcaui-chatgpt-cognitive-crutch-knowledge-retention-2025|Barcaui, 2025]]). Một thử nghiệm thực địa ngẫu nhiên đã đăng ký trước trong một chương trình MBA trực tuyến phát hiện rằng lợi ích gắn với *số tuần đã hoàn thành* chứ không phải số phút tiếp xúc (+2.00 điểm cho mỗi tuần gia sư hoàn thành thêm, p = .018), cho thấy [[retrieval-spacing-interleaving|luyện tập cách quãng]] quan trọng hơn tổng thời gian ([[ai-tutor-modality-randomized-field-experiment-2026|Yang và cộng sự, 2026]]).

Lập luận nhân quả cho quy tắc này là một thử nghiệm thực địa trên khoảng 50 lớp toán trung học ở Thổ Nhĩ Kỳ với gần 1.000 học sinh ([[generative-ai-guardrails-harm-learning|Bastani và cộng sự, 2025]]). GPT-4 không hạn chế làm tăng 48% hiệu suất luyện tập có trợ giúp và làm giảm 17% điểm thi không trợ giúp so với nhóm đối chứng, trong khi GPT-4 có rào chắn làm tăng 127% hiệu suất luyện tập và gần như không thay đổi điểm thi. Các [[guardrails|rào chắn]] chỉ có hai: gợi ý thay vì đáp án, và nội dung do giáo viên soạn riêng cho từng bài toán (lời giải đúng, các lỗi thường gặp) được nạp vào prompt để các gợi ý chính xác. Dữ liệu tương tác cho thấy tác hại nằm ở việc sao chép, vì học sinh ở nhóm không có rào chắn chủ yếu hỏi đáp án, và học sinh ở cả hai nhánh AI đều đánh giá sai việc học của chính mình.

### Thất bại có ích: thử trước khi được hướng dẫn

**Bằng chứng: hỗn hợp, và mỏng hơn danh tiếng của nó.** Học sinh thử một bài toán nhắm vào một khái niệm chưa được dạy, gia sư giữ lại lời giải và gợi ra nhiều lần thử, sự trợ giúp chỉ đến khi thật sự cần thiết, và phần củng cố tiếp theo với so sánh và hướng dẫn trực tiếp.

Nghiên cứu thực địa duy nhất kiểm chứng toàn bộ chuỗi với một gia sư được điều hướng dùng 17 học sinh trung học ở Singapore: điều kiện được điều hướng đạt điểm thất bại có ích cao hơn, có ý nghĩa ở tính nhất quán của bài toán (p = .046), và học sinh tạo ra trung bình 2.6 cách biểu diễn mỗi phiên (p = .05), nhưng **không có kết quả học tập nào được đo** ([[puech-pedagogical-steering-llm-productive-failure-2025|Puech và cộng sự, 2025]]). Hỗ trợ mạnh nhất là gián tiếp và đến từ một thử nghiệm ngẫu nhiên trong cùng đối tượng với 26 sinh viên, nơi [[scaffolding|giàn giáo]] trả lời tức thì có hiệu quả *kém hơn* đáng kể so với vai trò đồng đẳng, trợ giảng và gia sư ở khía cạnh trừu tượng hóa mô hình (β = −0.692, p = .015; β = −1.039, p < .001; β = −0.769, p = .005) dù sinh viên *thích* gia sư chỉ dẫn hơn — sở thích đi ngược lại năng lực ([[preferred-scaffolding-ai-mathematical-modeling|Zhu và cộng sự, 2026]]).

### Phân tích lỗi và các ví dụ sai

**Bằng chứng: hỗn hợp.** Học sinh chẩn đoán một lỗi trong một sản phẩm — một sơ đồ do AI tạo vi phạm tính toàn vẹn tham chiếu, một truy vấn làm mất một phép join, một đoạn mã [[llm|LLM]] — nhận được những gợi ý buộc họ phải suy ra cách sửa thay vì được đưa thẳng bản sửa, sửa nó, và suy ngẫm xem những phần nào của đầu ra là không đáng tin.

Một nghiên cứu tiền-hậu với 13 sinh viên trong một khóa cơ sở dữ liệu trực tuyến tăng từ 4.25 lên 6.83 trên thang 7 (t(12) ≈ 5.10, p < .001, d = 1.49) khi dùng các chu kỳ phê bình và tinh chỉnh hàng tuần dựa trên những ca thất bại AI có chủ đích, nhưng không có nhóm đối chứng nên không thể tách mức tăng khỏi [[curriculum-design|chương trình học]] hay giảng viên ([[pedagogy-ai-mistakes|Hosseini, 2026]]). Một [[meta-analysis-systematic-review|đánh giá hệ thống]] 72 nghiên cứu giáo dục máy tính báo cáo rằng phân tích lỗi là một *năng lực riêng biệt*: sinh viên làm kém hơn đáng kể khi sửa mã do LLM tạo so với các bài thi lập trình truyền thống ([[kumar-genai-computing-education-systematic-review-2026|Kumar và cộng sự, 2026]]). Không có nghiên cứu nào báo cáo một thử nghiệm có đối chứng về việc dạy bằng ví dụ sai như một phương pháp riêng.

### [[worked-examples|Ví dụ đã giải]] kèm tự giải thích

**Bằng chứng: hỗn hợp — hai nửa tách hướng.** Một ví dụ đã giải được trình bày với các lý lẽ còn thiếu cần điền, hoặc với các lỗi cần tìm; sinh viên hoàn thành hoặc sửa nó, giải thích lập luận của mình, rồi thử bài tiếp theo.

Việc gán thích ứng các ví dụ có hướng dẫn và các ví dụ chứa lỗi tốt hơn việc gán loại bài toán ngẫu nhiên trong một nghiên cứu trên lớp với 113 sinh viên (điểm kiểm tra sau M = 72.3 và 72.5 so với 65.7 ở nhóm đối chứng, A = .58, p = .005 và p = .002), và biến thể [[knowledge-tracing|theo dõi kiến thức]] thu hẹp khoảng cách thành tích 77.1% ở sinh viên có [[prior-knowledge|kiến thức nền]] thấp (β = 9.4, p = .001) ([[adaptive-scaffolding-cognitive-engagement-its|Dey Tithi và cộng sự, 2026]]). Nhưng việc *thêm* bước tự giải thích vào phản hồi AI có diễn giải lại thua trên mọi thước đo trong một thử nghiệm đăng ký trước với 302 người tham gia: nó làm thời gian phản hồi tăng gấp đôi (4.1 so với 2.1 phút, p < .001), làm số bài hoàn thành giảm 40% (2.0 so với 3.4, p < .001), không tạo ra lợi ích nào trên mỗi phiên (OR = 1.03, p = .486), và làm giảm mức thành thạo cuối phiên (65% so với 79%, d = .41, p < .001) ([[structured-reflection-ai-explanatory-feedback-2026|Asher và cộng sự, 2025]]).

Số lượng ví dụ cần đưa ra trước khi luyện tập bản thân nó phụ thuộc vào nội dung, điều mà cách đặt vấn đề "ví dụ đã giải rồi đến bài tập" của mục này để ngỏ. Trong một thử nghiệm 2×2 với 95 người tham gia trên tài liệu về diện tích hình học, luyện tập thuần túy tạo ra mức tăng lớn hơn cho các sự kiện nguyên văn trong khi xen kẽ ví dụ với luyện tập tạo ra mức tăng lớn hơn cho các kỹ năng có thể khái quát hóa (β = 0.41, p = .038, d = 0.38) ([[rachatasumrit-example-problem-ratio-2026|Rachatasumrit, Koedinger và Carvalho, 2025]]). Không thể đánh giá một trình tự như là ví dụ đã giải so với luyện tập theo cách trừu tượng, bởi tỷ lệ đúng phụ thuộc vào việc mục tiêu là một sự kiện hay một kỹ năng.

## Những mô thức ghép phản hồi của AI với phản hồi của con người

Phát hiện được tái lập nhiều nhất về phản hồi của AI là nó hoạt động tốt hơn khi *kết hợp* với phản hồi của con người so với khi đứng một mình — và chất lượng của nó không phải là yếu tố quyết định việc sinh viên có sử dụng nó hay không.

### PAIRR: phản hồi đồng đẳng và phản hồi AI kèm suy ngẫm

**Bằng chứng: hỗn hợp (được triển khai rộng rãi, không có đối chứng).** Sinh viên đọc và suy ngẫm về cách phản hồi của AI và của con người vận hành, soạn thảo, cho và nhận phản hồi đồng đẳng, nhắc AI đưa ra phản hồi dựa trên tiêu chí cho cùng bản thảo đó, so sánh một cách phê phán cả hai, viết kế hoạch chỉnh sửa, chỉnh sửa, và suy ngẫm xem phản hồi nào đã thay đổi điều gì.

Nghiên cứu lớn nhất đến nay về việc sinh viên đại học sử dụng phản hồi AI theo dõi 654 sinh viên trong mười khóa viết và ba khóa [[stem-education|STEM]] chuyên viết: 58% thích kết hợp ChatGPT và [[peer-assessment|phản hồi đồng đẳng]], 36% chỉ thích phản hồi đồng đẳng và chỉ 6% thích riêng phản hồi AI; 75% thấy hai loại tương tự và bổ trợ cho nhau; phản hồi AI bị gọi là "quá chung chung" bởi 31% trong khi phản hồi đồng đẳng cụ thể hơn ở 28%; và chỉ 5.3% cho thấy sự tự tin thái quá vào phản hồi AI ([[pairr-ai-peer-review-2025|Sperber và cộng sự, 2025]]). Mô hình này cũng được vận hành trong một khóa viết kinh doanh cấp cao với 34 sinh viên, nơi khoảng một phần tư số bài suy ngẫm được mã hóa bày tỏ hoài nghi hoặc ghi nhận sự thiếu chính xác trong phản hồi của AI ([[gift-ai-pairr-business-writing-2025|MacArthur và cộng sự, 2025]]). Cả hai đều báo cáo dữ liệu nhận thức, không có điều kiện đối chứng, đó là lý do mô thức này được xếp *hỗn hợp* chứ không phải *đã kiểm chứng*.

Một bài viết thứ ba về cùng triển khai năm 2024 hỏi sinh viên gọi công cụ là gì thay vì họ đánh giá nó ra sao. [[stillman-dear-gemini-pairr-critical-ai-literacies-2026|Stillman và cộng sự (2026)]] mô tả 13 lớp của 10 khóa chuyên viết với 654 sinh viên, và báo cáo rằng chỉ khoảng một nửa (51.7%) chấp nhận vai trò gia sư hoặc cộng tác viên mà lời nhắc suy ngẫm đưa ra. Số còn lại gọi nó là một công cụ, một chương trình, một robot hay một máy tính, hoặc tự phát minh ra các ẩn dụ như một máy bán phản hồi tự động. Các tác giả đọc vốn từ đó như là kết quả về năng lực hiểu biết và như bằng chứng của quyền chủ động trong vai trò người viết, và dữ liệu của họ cũng mang tính nhận thức theo cùng cách, nên mức xếp hạng bằng chứng ở trên không thay đổi.

### Phản hồi đồng đẳng và phản hồi AI kết hợp

**Bằng chứng: đã kiểm chứng.** Bằng chứng so sánh đến từ ngoài chương trình PAIRR. Một bán thực nghiệm với 122 sinh viên EFL Trung Quốc phát hiện phản hồi tích hợp AI cộng đồng đẳng làm tăng [[student-engagement|mức độ tham gia]] về hành vi, cảm xúc và nhận thức so với chỉ có phản hồi đồng đẳng (tất cả p < .001; partial η² = 0.28, 0.28, 0.32) và cải thiện bài viết trên cả bốn chiều của IELTS (F(1,119) = 42.68, p < .001, partial η² = 0.26), lớn nhất ở mức độ hoàn thành nhiệm vụ (d = 1.41) — nhưng không có bài kiểm tra sau có độ trễ, nên tính bền vững chưa được đo ([[ai-peer-feedback-l2-writing-engagement-2026|Liu, 2026]]). Trong một nghiên cứu ngẫu nhiên với 45 sinh viên sư phạm chia thành 12 nhóm, phản hồi đồng đẳng có GenAI hỗ trợ vượt phản hồi đồng đẳng thuần túy về lập luận, và biến thể *có giàn giáo từ prompt* đạt kết quả tốt nhất ở các yếu tố nâng cao như dữ liệu phản biện và việc đối diện với quan điểm trái chiều ([[chang-genai-peer-feedback-collaborative-argumentation-2026|Chang và cộng sự, 2026]]).

### Phê bình của AI rồi chỉnh sửa

**Bằng chứng: đã kiểm chứng — kèm một kết quả vô hiệu quan trọng.** Soạn thảo, nhắc AI đưa ra phản hồi theo [[rubrics|rubric]], đánh giá phê phán phản hồi đó dựa trên rubric và các nguồn, viết kế hoạch chỉnh sửa, chỉnh sửa, và suy ngẫm.

Một thử nghiệm giai thừa 2 × 2 có đối chứng với 120 sinh viên chuyên ngữ tiếng Anh phát hiện mức tăng chất lượng bài viết cao nhất ở nhóm được huấn luyện cả lọc lẫn đánh giá (M = 7.92), so với 6.10, 4.56 và 3.10 ở các điều kiện khác, với việc chỉnh sửa sâu tăng từ 28% lên 48% và lợi thế vẫn tồn tại trên một chủ đề mới và sau khi gỡ bỏ hỗ trợ AI ([[rethinking-ai-writing-feedback-literacy|Dai, 2026]]). Kết quả vô hiệu mới là phần đáng học: trong một thử nghiệm ngẫu nhiên ba nhóm với 70 sinh viên, phản hồi AI được nhắc bằng chuỗi suy nghĩ có chất lượng *cao hơn* đáng kể so với cả phản hồi AI zero-shot (p = .01) và phản hồi của giáo viên (p = .008), vậy mà lợi thế chất lượng này **không chuyển thành mức tăng chỉnh sửa lớn hơn** — phản hồi của giáo viên tạo ra mức cải thiện tương đương ([[farrokhnia-genai-feedback-student-revisions-2026|Farrokhnia và cộng sự, 2026]]).

### Con người trong vòng lặp xem xét đầu ra của AI

**Bằng chứng: hỗn hợp — bước xem xét hiếm khi là biến được kiểm chứng.** AI tạo đầu ra nháp, các tác tử xác minh tự động kiểm tra tính hiện thực, tính dễ đọc hoặc [[hallucination-risk|nguy cơ bịa đặt]], những lần kiểm tra thất bại được đưa lại để tinh chỉnh, và một giáo viên xem xét, chỉnh sửa, chấp nhận hoặc loại bỏ trước khi bất cứ thứ gì đến tay học sinh.

Một vòng lặp bốn tác tử với 8 giáo viên tạo ra 212 bài toán, trong đó 166 được chấp nhận nguyên trạng, và các bước kiểm tra tính hiện thực hoạt động đúng như thiết kế (10 bài bị gắn cờ về tính hiện thực, 20 chỉnh sửa về số lượng hoặc đơn vị, không phát hiện lỗi toán học nào ở bài cuối) — nhưng mức độ phù hợp với sở thích là điểm yếu, khi học sinh từ chối chủ đề ở 160 trong 422 câu trả lời ([[walkington-teachers-multi-agent-personalized-problem-generation-2026|Walkington và cộng sự, 2026]]). Một công cụ phản hồi có nhà giáo dục trong vòng lặp, được 30 giáo viên đánh giá, không bao giờ xuống dưới 4.1/5 trên chín mục và giảm thời gian trung vị cho mỗi bài tập từ 10–30 phút xuống dưới 5 phút, nhưng các tác giả thừa nhận không có đánh giá nào từ phía học sinh, nên không có tuyên bố nào về học tập được hỗ trợ ([[zhao-learnlens-feedback-educators-loop|Zhao và cộng sự, 2025]]). Một thử nghiệm red-team làm rõ mức độ hệ trọng: 2 trong 5 lần chèn prompt đã thay đổi điểm số mà không bị phát hiện, ở tỷ lệ 100% (9/9) và 94% (17/18), khiến giáo viên trở thành chốt kiểm duy nhất thực sự đối với đầu ra của [[automated-assessment|đánh giá tự động bằng AI]] ([[humble-prompt-injection-ai-grading-red-team-2026|Humble, 2026]]).

## Những mô thức xác minh sự hiểu thay vì xác minh đầu ra

Bởi AI có thể tạo ra một sản phẩm đủ tốt, những mô thức này chuyển việc đánh giá sang bằng chứng mà bản thân sản phẩm không thể cung cấp.

### Xác minh bằng vấn đáp và bảo vệ

**Bằng chứng: đã kiểm chứng như một hình thức, nhưng kết quả nói về điểm số và cảm xúc chứ không phải việc học.** Một bài tập lập trình được nộp với AI được phép dùng, sau đó trong vòng 48 giờ là một buổi phỏng vấn mã 15 phút bắt buộc, trong đó sinh viên giải thích chương trình và chạy các kiểm thử tích hợp trực tiếp, chấm 70% theo buổi phỏng vấn và 30% theo rubric.

Một bán thực nghiệm ba học kỳ với 96 sinh viên không tìm thấy thay đổi có ý nghĩa thống kê nào về kết quả thi dù có các chính sách mới (cải thiện khoảng 2% ở một bài thi), trong khi tỷ lệ ký tự dán trên tổng số ký tự tăng từ 61.0% lên 68.1% (p < 0.0001); 90% sinh viên nói rằng các buổi phỏng vấn thúc đẩy họ hiểu mã của mình hơn và 65% nói chúng giúp tránh phụ thuộc quá mức ([[code-review-genai-cs1|Fowles và cộng sự, 2026]]). Các câu trả lời vấn đáp ghi âm bất đồng bộ tạo ra điểm số cao hơn đáng kể so với bài trắc nghiệm nhiều lựa chọn trực tiếp (giữa kỳ Md = 92.5 so với 70, p < .001; cuối kỳ Md = 94.2 so với 86.4, p = .002) với tương quan chéo hình thức chỉ ở mức vừa phải (τ = .44 và .25) — và các tác giả cảnh báo đây là *khác biệt điểm số giữa các hình thức, không phải bằng chứng về mức tăng học tập*, với hành vi gian lận không được đo ([[asynchronous-oral-assessment-2026|Pentland và cộng sự, 2026]]). Chiều hướng không hoàn toàn tích cực: sinh viên bình tĩnh hơn trong một buổi bảo vệ qua chat (M = 6.50 so với 5.86, p = .028) nhưng đánh giá buổi bảo vệ trực tiếp tốt hơn đáng kể cho việc hiểu công việc của chính mình (p = .004) ([[aivaluate-anxiety-assessment-2026|Yusuf và cộng sự, 2026]]).

### Các điểm kiểm tra theo giai đoạn và bằng chứng quá trình

**Bằng chứng: hỗn hợp — không có thử nghiệm có đối chứng về bản thân cơ chế.** Bài tập môn học được tổ chức thành các mô-đun theo giai đoạn, mỗi mô-đun kết thúc bằng một điểm kiểm tra xác minh cả đầu ra *lẫn* cách tiếp cận — một kết quả đúng đạt được bằng cách gán cứng đáp án bị từ chối — với một bước kiểm tra trước khi tiến lên đưa người học quay lại các bước đã bỏ qua.

Một nghiên cứu tình huống với 5 sinh viên sau đại học trong một khóa thông tin lượng tử tự điều hướng ghi lại 75 lượt tương tác và xác nhận điểm kiểm tra kép về đầu ra và cách tiếp cận hoạt động đúng như thiết kế, không có nhóm đối chứng ([[quantum-education-its|Elhaimeur & Chrisochoides, 2026]]). Một thí điểm với 27 người tham gia dùng các điểm kiểm tra chặn bước báo cáo mức tăng [[self-efficacy|hiệu quả bản thân]] có ý nghĩa trên cả mười lĩnh vực kỹ năng được đánh giá (p < 0.001) trong một thiết kế tiền-hậu cùng đối tượng, nơi không thể tách mức tăng khỏi hiệu ứng luyện tập ([[agentic-education-coding|Naboulsi, 2026]]). Một bán thực nghiệm ba năm với 248 sinh viên [[engineering-education|kỹ thuật y sinh]] phát hiện tỷ lệ điểm A cao hơn sau khi thêm học dựa trên vấn đề bốn mô-đun có các mốc và rubric (66.4% so với 39.1%, Δ = +27.3 điểm, p = 0.042), vẫn tồn tại sau khi loại năm bị ảnh hưởng bởi đại dịch, nhưng so sánh này là lịch sử và không ngẫu nhiên ([[pbl-biomedical-engineering-genai-2026|Nnamdi và cộng sự, 2026]]).

## Những mô thức biến người học thành người dạy

### Học bằng cách dạy một học viên AI

**Bằng chứng: đã kiểm chứng, và là mô thức có bằng chứng tốt nhất ở đây.** Sinh viên nghiên cứu nội dung, rồi giải thích nó cho một AI được nhắc giữ thế đứng của người mới học, không bao giờ để lộ lời giải thích đích; AI yêu cầu giải thích, ví dụ và lập luận kiểm chứng, sắp xếp từ bậc thấp đến bậc cao, và kiên trì cho đến khi lời giải thích thỏa đáng.

Một bán thực nghiệm với 68 giáo viên tập sự phát hiện việc giải thích cho một người học GAI mới học đạt điểm cao hơn khi định nghĩa lớp học đảo ngược (M = 4.18 so với 3.29, p < 0.001, r = 0.474) và các hoạt động của nó (M = 4.91 so với 3.06, p < 0.001, r = 0.642), tạo ra nhiều câu hỏi hơn và chất lượng hơn (cả hai p < 0.001) — nhưng **không có khác biệt giữa các nhóm ở các câu hỏi khách quan** (M = 23.18 so với 21.57, p = 0.416) ([[wang-genai-novice-learner-learning-by-teaching-2026|Wang và cộng sự, 2026]]). Một thử nghiệm trong phòng thí nghiệm ngẫu nhiên với 41 sinh viên phát hiện điểm kiểm tra kiến thức cao hơn (đã điều chỉnh 11.86 so với 10.53, F = 35.54, η² = 0.74) và mã rõ ràng, dễ đọc hơn, nhưng **không có khác biệt về tính đúng đắn của mã** ([[chatgpt-teachable-agent-programming-lbt-2024|Chen và cộng sự, 2024]]). Một triển khai 11 tuần trên 546 sinh viên phát hiện mỗi hành vi học sâu thêm có liên hệ với mức giảm 2.7% số lần làm bài kiểm tra dự kiến (IRR 0.973, p < .001), với so sánh này bị lẫn bởi thời gian làm nhiệm vụ và tỷ lệ lách qua nội dung bên ngoài vào cuối học kỳ tăng lên 30–35% ([[explique-teachable-agent-algorithms-546-students-2026|Wang và cộng sự, 2026]]). Hình dạng nhất quán: lợi ích ở việc giải thích và ở công việc sáng tạo, không ở việc nhớ lại khách quan.

## Những mô thức cấu trúc sự hợp tác

### Vai trò được kịch bản hóa với một AI dùng chung

**Bằng chứng: đã kiểm chứng, nhưng trong các bối cảnh có kiểm soát hoặc không kiểm soát chứ không phải lớp học thông thường.** Hai người học dùng chung một AI và được giao các vai trò rõ ràng với quy tắc luân phiên; AI được cấu hình để đảm nhận một vai trò khi cần và đầu ra của nó đến với cả nhóm. Trong một biến thể lập trình theo cặp, AI dùng chung mô hình hóa sự chú ý và nỗ lực chung của cặp, dự báo một tình huống bế tắc trước tối đa 30 giây, và leo thang giàn giáo theo từng bậc từ không làm gì đến một gợi ý chỉ dẫn.

Một thử nghiệm trong cùng đối tượng với 26 cặp phát hiện điều kiện có phản hồi đạt mức thành công gỡ lỗi cao hơn (t[49.96] = −13.51, p < .0001) và hoàn thành nhanh hơn (t[44.70] = 4.39, p < .0001), dù nó đòi hỏi phần cứng [[sensor-and-gaze-analytics|theo dõi mắt]] kép và đo đồng tử và không kiểm chứng việc chuyển giao sang làm việc theo cặp không giám sát ([[golrang-propact-pair-programming-2026|Golrang và cộng sự, 2026]]). Một bán thực nghiệm với 58 sinh viên sau đại học trong 16 nhóm phát hiện thiết kế vai trò nâng điểm nội dung sơ đồ tư duy từ 3.65 lên 4.59 trên thang SOLO 1–5 (z = 3.771, p < 0.001) trong khi số nút và số nhánh không đổi — nhưng không có nhóm đối chứng nên không loại trừ được hiệu ứng luyện tập ([[cheng-symbiotic-role-design-human-genai-collaboration-2026|Cheng và cộng sự, 2026]]).

### Nhiều bản nháp lặp lại với sự hợp tác được chấm điểm

**Bằng chứng: mô tả thực tiễn — một lần chạy đầu tiên, không có điều kiện so sánh, không có kết quả được đo.**

Sinh viên viết một bài luận theo nhóm nhỏ qua ít nhất hai giai đoạn được ghi chép, chọn từ một bộ tiêu đề cố định, và được chấm điểm dựa trên bằng chứng về việc lặp lại và hợp tác cũng như dựa trên sản phẩm; GenAI được phép trong những ranh giới đã nêu chứ không bị cấm hay bắt buộc.

Trong một mô-đun học nghề bậc đại học ngành Phân tích Kinh doanh năm thứ nhất tại Đại học Queen Mary London, 23 sinh viên trong 11 nhóm tự chọn đã viết một bài luận 1.500 từ theo cách lặp lại này, với GenAI bị cấm nộp văn bản do máy tạo và bị cấm tạo danh mục tài liệu tham khảo. Các tác giả mô tả một lần thiết kế lại [[pedagogy|sư phạm]] ở phạm vi toàn chương trình và báo cáo những hiểu biết mới nổi chứ không phải kết quả. Khẳng định của họ là các tiêu chí chấm điểm, chứ không phải các chỉ dẫn, đã làm cho bằng chứng quá trình trở thành yếu tố chịu lực, và rằng ở những chỗ sinh viên dùng công cụ, một số đối xử với đầu ra của nó như một tuyên bố cần tranh luận — những phản biện để kiểm chứng, những cấu trúc để chấp nhận hay bác bỏ ([[alam-process-oriented-collaborative-essays-2026|Alam & Jackson, 2026]]).

### Thảo luận có AI hỗ trợ

**Bằng chứng: hỗn hợp — triển khai trực tiếp duy nhất là một mô tả tình huống.** Sinh viên phân tích một tình huống và trả lời các câu hỏi có hướng dẫn một cách độc lập, nhắc ChatGPT bằng một prompt chuẩn hóa về cùng những câu hỏi đó, đánh giá các câu trả lời của AI về tính chính xác so với câu trả lời của mình, tinh chỉnh câu trả lời, và kết thúc bằng một buổi thảo luận toàn lớp.

Hoạt động kinh tế học này cố ý khai thác một lỗi của AI — ChatGPT gọi hành vi được mô tả trong bài hát là cầu "hoàn toàn co giãn" trong khi đáp án đúng là không co giãn — biến việc kiểm chứng đầu ra của AI thành nội dung của buổi thảo luận ([[beck-genai-literacy-economics-hands-on|Beck & Brodersen, 2025]]). Nó báo cáo ấn tượng của giảng viên, không phải một kết quả được đo. Một trình tự thảo luận hợp tác đã được kiểm chứng với 67 sinh viên sư phạm phát hiện nhóm thực nghiệm vượt nhóm đối chứng dạy bằng bài giảng (M = 51.45 so với 43.89, p = 0.001, g = 0.839) với mức đồng điều chỉnh tăng lên (p = 0.043, g = 0.512) — nhưng AI được dùng để *thiết kế* kỹ thuật, không phải để điều phối buổi thảo luận ([[ccct-cooperative-learning-technique|Tutal, 2026]]).

## Những mô thức đối diện với một hiểu lầm cụ thể

### Phản bác và thay đổi khái niệm

**Bằng chứng: đã kiểm chứng — với các kết quả xung đột trực tiếp.** Gợi ra niềm tin cụ thể của người học, trình bày một [[refutation-text|văn bản phản bác]] hoặc một cuộc đối thoại AI được cá nhân hóa để đối diện với nó, tham gia vào phản chứng và lời giải thích đúng, nhắc lại quan niệm đúng, rồi kiểm tra lại sau một khoảng thời gian.

Một thử nghiệm đăng ký trước với 375 người lớn phát hiện đối thoại AI được cá nhân hóa về hiểu lầm tạo ra mức giảm niềm tin tức thời lớn hơn đáng kể so với cả văn bản phản bác kiểu sách giáo khoa và đối thoại AI trung tính, kéo dài đến 10 ngày nhưng hội tụ với văn bản phản bác vào tháng thứ 2 ([[ai-tutors-vs-tenacious-myths-personalized-dialogue-2026|Corbett & Tangen, 2026]]). Một bán thực nghiệm Solomon bốn nhóm với 413 học sinh lớp 10 phát hiện điều *ngược lại*: văn bản thay đổi khái niệm do chuyên gia viết và do AI tạo đều hiệu quả hơn đáng kể so với đối thoại ChatGPT tương tác, vốn không cho thấy lợi thế có ý nghĩa nào so với nhóm đối chứng, và mức tăng gần như chỉ giới hạn ở học sinh có thành tích cao ([[akdogan-heat-temperature-conceptual-change-thesis-2025|Akdogan, 2025]]). Bài thứ hai nêu rõ sự xung đột này và quy nó cho [[prompt-engineering|thiết kế prompt]] và lĩnh vực. Bản thân văn bản phản bác đều vượt nhóm đối chứng trong cả hai nghiên cứu.

## Bối cảnh và lĩnh vực

Mô thức quyết định những gì bối cảnh đòi hỏi, và một số mô thức chỉ được thử trong một bối cảnh duy nhất. Các ước lượng gộp làm cho sự phụ thuộc đó trở thành [[quantitative-research|định lượng]]. Trên 35 nghiên cứu thực nghiệm và bán thực nghiệm với 175 cỡ hiệu ứng, hiệu ứng gộp của AI tạo sinh lên [[learning-gains|thành tích học tập]] của [[undergraduate-education|sinh viên đại học]] là g = 0.46, và mô hình giảng dạy đã điều tiết nó (Q = 14.63, p = 0.001). Lớp học đảo ngược đạt g = 1.96 từ 7 cỡ hiệu ứng, lớp học truyền thống g = 0.46, và [[self-directed-learning|học tự điều hướng]] g = 0.26 ([[jing-genai-learning-outcomes-higher-ed-meta-analysis-2026|Jing và cộng sự, 2026]]). Thời lượng can thiệp cũng điều tiết nó, với hiệu ứng lên thành tích học tập giảm từ g = 5.07 ở 0 đến 4 tuần xuống g = 0.01 khi quá 12 tuần. Các tác giả coi những ước lượng rất lớn ở thời lượng ngắn là mô tả chứ không khái quát hóa được, vì vậy một cỡ hiệu ứng cho "AI trong giảng dạy" là một tuyên bố về một thiết kế, và các mô thức ở đây chính là những thiết kế đó.

- **Trực tuyến và bất đồng bộ.** Truy xuất và cách quãng, các biến thể Socrates, ví dụ đã giải kèm tự giải thích, sử dụng có giàn giáo từ prompt, [[oral-assessment|đánh giá vấn đáp]] bất đồng bộ, và các triển khai dạy học bằng cách dạy. Bối cảnh bất đồng bộ làm cho *việc sắp xếp trình tự* trở thành yếu tố chịu lực, bởi hệ thống không thể thấy liệu người học đã thử trước hay chưa.
- **Trực tiếp và kết hợp.** [[productive-failure|Thất bại có ích]], phân tích lỗi, các biến thể đảo ngược, phỏng vấn mã trực tiếp, hợp tác có kịch bản, và các nghiên cứu thay đổi khái niệm. Thời gian trên lớp thường được tái phân bổ chứ không bị thay thế — trong mô thức phỏng vấn mã, bài giảng được chuyển sang video để thời gian trên lớp có thể dành cho các buổi phỏng vấn.
- **Các lĩnh vực có mặt trong bằng chứng đã kiểm chứng.** [[writing-education|Viết]] và [[language-learning|học ngôn ngữ]] (PAIRR, phản hồi đồng đẳng và AI kết hợp, phê bình của AI rồi chỉnh sửa), [[math-education|toán]] (truy xuất và cách quãng, thất bại có ích, ví dụ đã giải, phân tích lỗi), [[cs-education|khoa học máy tính]] (trợ lý Socrates, phân tích lỗi, phỏng vấn mã trực tiếp, dạy học bằng cách dạy, làm việc theo cặp có kịch bản), [[medical-education|y khoa]] (giàn giáo Socrates trong các buổi phỏng vấn lâm sàng), [[teacher-education|sư phạm]] (lập luận có kịch bản, dạy học bằng cách dạy), [[business-education|kinh doanh]] (gia sư MBA đảo ngược), và các bối cảnh [[physics-education|vật lý]], [[science-education|khoa học]] và [[vocational-education|giáo dục nghề]] cho các nghiên cứu thay đổi khái niệm và đánh giá vấn đáp.

## Những gì bằng chứng chưa hỗ trợ

Nói thẳng ra, bởi đây là những phát hiện dễ bị lặng lẽ bỏ qua nhất:

- **Phản hồi AI tốt hơn không tạo ra nhiều chỉnh sửa hơn.** Phản hồi chuỗi suy nghĩ chất lượng cao hơn vượt phản hồi của giáo viên về chất lượng và không tạo ra lợi thế nào về chỉnh sửa (Farrokhnia và cộng sự, 2026).
- **[[socratic-method|Đặt câu hỏi kiểu Socrates]] không tự động tốt hơn.** Một thử nghiệm ngẫu nhiên với 132 sinh viên phát hiện trợ lý Socrates có đầy đủ ngữ cảnh được đánh giá *kém hơn* đáng kể về việc hỗ trợ hoàn thành nhiệm vụ so với tất cả các cấu hình khác (hạng trung bình 48.63, μ = 3.53, so với 4.27, 4.16 và 4.12; χ²(3) = 12.14, p = .007), với mức sử dụng LLM bên ngoài cao nhất (23%) và số câu trả lời hiểu đầy đủ ít nhất (48% so với 67%) ([[guardrails-ai-teaching-assistants-programming-2026|Eastwood và cộng sự, 2026]]) — trong khi một thử nghiệm ngẫu nhiên có đối chứng trong y khoa phát hiện một hệ thống [[agentic-ai|đa tác tử]] có chứa gia sư Socrates vượt nhóm đối chứng ở điểm thi và điểm giao tiếp ([[ai-standardized-patient-scaffolding-medical-2026|Yang và cộng sự, 2026]]).
- **Sinh viên thích vai trò kém hiệu quả hơn.** Gia sư chỉ dẫn được ưa thích hơn trong khi giàn giáo trả lời tức thì làm giảm mức trừu tượng hóa mô hình (Zhu và cộng sự, 2026).
- **Các hình thức xác minh thay đổi điểm số mà không chứng minh được việc học.** Các hình thức vấn đáp nâng điểm và giảm [[anxiety-and-stress|lo lắng]] trong khi một nghiên cứu thấy hình thức trực tiếp tốt hơn cho việc hiểu, và không nghiên cứu nào đo hành vi gian lận.
- **Không có thử nghiệm có đối chứng nào tách riêng được việc con người xem xét đầu ra của AI**, và cơ chế điểm kiểm tra chưa bao giờ được kiểm chứng với tư cách là biến được thao tác.
- **Thất bại có ích và phân tích lỗi dựa trên những nghiên cứu nhỏ, không có đối chứng** (n = 17 và n = 13) đo mức độ trung thành với chiến lược hoặc [[self-report-measures|tự báo cáo]] chứ không đo kết quả học tập.

## Đề xuất thiết kế (chưa được kiểm chứng)

Các mô thức dưới đây đến từ một hướng dẫn dành cho giảng viên, *AI-Ready Course Design* (tháng 9 năm 2026). Hướng dẫn đó nói rõ rằng các ví dụ của nó là **đề xuất thiết kế, không phải can thiệp đã được kiểm chứng**, và không có nghiên cứu nào kiểm chứng chúng. Chúng được ghi lại ở đây như những ý tưởng thiết kế đáng thử và đáng đánh giá, và không được đọc như bằng chứng.

- **Lập luận + dấu vết chỉnh sửa** (viết, nhân văn). Thay bài nộp chỉ có bài luận bằng một luận điểm ban đầu, hai đoạn nguồn có chú thích, một bài luận đã chỉnh sửa và một ghi chú quyết định 150 từ; cho phép AI phê bình sau bản nháp đầu tiên. Đánh giá mối liên hệ giữa luận điểm và bằng chứng, cùng một đề xuất được chấp nhận hoặc bác bỏ có lý lẽ dựa trên các nguồn.
- **Dữ liệu + tuyên bố có lập luận** (khoa học, các khóa thí nghiệm). Thay báo cáo thí nghiệm đã trau chuốt bằng các quan sát thô, một đồ thị, một ghi chú về độ bất định và một lời giải thích nối kết kết quả với một tuyên bố; AI có thể phê bình một cách diễn giải được cung cấp, và sinh viên kiểm chứng lời phê bình đó dựa trên dữ liệu của mình.
- **Thử + phân tích lỗi** (tiền giải tích, giải tích). Thay bài tập về nhà chỉ có đáp án bằng một lần thử ban đầu, phân tích một lời giải mẫu có sai sót, và một lời giải thích đã sửa; gợi ý chỉ được phép sau lần thử. Đây là dạng thiết kế của mô thức phân tích lỗi ở trên, và nó thừa hưởng nền bằng chứng mỏng của mô thức đó.
- **Lập trường + thách thức + xem xét lại** (tâm lý học, xã hội học). Thay "đăng một lần, trả lời hai lần" bằng một tuyên bố dựa trên tình huống sử dụng một khái niệm của khóa học; một người đồng đẳng cung cấp phản ví dụ và tác giả chỉnh sửa hoặc bảo vệ bằng bằng chứng.
- **Dự án + kiểm tra liên kết** (kinh doanh, các ngành nghề sức khỏe). Ghép một khuyến nghị được phép dùng AI cho một tổ chức hư cấu hoặc một ca bệnh với một lời giải thích ngắn về hai quyết định then chốt và một câu trả lời cho một ràng buộc đã thay đổi; công bố mối quan hệ chấm điểm giữa hai thành phần.
- **Lập kế hoạch + thử + thích nghi** (kỹ năng thành công ở đại học). Thay lời suy ngẫm chung chung về quản lý thời gian bằng một kế hoạch học tập một tuần, một ghi chép ngắn về việc thử nó, và một lần chỉnh sửa gắn với điều đã xảy ra; AI có thể gợi ý các phương án sắp xếp sau khi sinh viên xác định các ràng buộc.

Những cảnh báo của chính hướng dẫn đó cũng áp dụng: video ghi lại, các lời suy ngẫm và nhật ký bản thân chúng có thể được AI hỗ trợ, nên trong các khóa hoàn toàn bất đồng bộ, không nên coi một bản ghi là xác minh mức thành thạo độc lập. Hai cách đặt vấn đề của nó — bài đánh giá song sinh và đánh giá vấn đáp bất đồng bộ như một biện pháp ngăn gian lận — vẫn là những khung đang chờ được kiểm chứng; các nghiên cứu về đánh giá vấn đáp bất đồng bộ được trích dẫn ở trên chỉ đo điểm số theo hình thức và hoàn toàn không đo hành vi gian lận.

## Những hiểu lầm thường gặp

- **"Bất kỳ hoạt động luyện tập nào do AI cung cấp cũng là luyện tập."** Một điều kiện truy xuất cách quãng thích ứng tạo ra **điểm kiểm tra sau cao nhất (M = 78.19)** và **vượt trội có ý nghĩa so với việc học AI do người học tự điều hướng (M = 67.28)**. Cách sắp xếp do người học tự điều hướng kém hơn cách sắp xếp có cấu trúc, nên quyền tự chủ không tự động là thiết kế tốt hơn.
- **"Học với [[conversational-ai|chatbot]] tốt hơn học không có nó."** **Phản ví dụ đã giải quyết vấn đề**: trong một [[rct|thử nghiệm ngẫu nhiên]] với **120 sinh viên**, những người làm việc với ChatGPT không hạn chế nhớ **ít hơn khi được kiểm tra không báo trước** so với những người không làm vậy. Công cụ này có hại cho việc ghi nhớ trong cách sắp xếp được kiểm chứng.
- **"Bằng chứng của mô thức là một thử nghiệm gộp lớn."** **Hỗ trợ mạnh nhất là gián tiếp** và đến từ một **thử nghiệm ngẫu nhiên trong cùng đối tượng với 26 sinh viên**, nơi [[scaffolding|giàn giáo]] trả lời tức thì hoạt động khác biệt có ý nghĩa. Bằng chứng hỗ trợ mô thức và vẫn mỏng về quy mô.
