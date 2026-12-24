---
title: "Kiến thức trước đó (Prior Knowledge)"
created: "2026-11-30T10:37:34-05:00"
updated: "2026-11-30T10:37:34-05:00"
type: concept
foundations: [learning-design]
pedagogy: [constructivist, learning-theories, metacognition, prior-knowledge, scaffolding]
technology: [personalized-learning, student-modeling]
confidence: high
translation_of: "concepts/prior-knowledge"
source_updated: "2026-11-28T16:25:00-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [learners, constructivist, personalized-learning, student-modeling, misconceptions, icap-framework, knowledge-tracing, scaffolding, self-regulated-learning, transfer-of-learning, metacognition, cognitive-offloading, desirable-difficulties, learning-theories, productive-failure, retrieval-spacing-interleaving, prerequisite-skills, evaluative-judgment]
connected_faqs: [ai-diagnosing-student-misconceptions, introduce-and-fade-ai-assistance]
connected_articles: [agentic-ai-pedagogical-best-practice-2026, genai-mindtool-generative-learning, nie-personavlm-long-term-personalization-2026, lodge-loble-cognitive-offloading-2026, cognitive-offloading-llm-synthesis-writing, bridging-instructional-design-framework-math, knowledge-building-tutor-learning-2026, rachatasumrit-example-problem-ratio-2026, adaptive-intelligent-tutoring-primary-mathematics-2026, soobedar-de-villeneuve-knowledge-first-sequencing-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, zhang-learner-prior-language-knowledge-play-2026, stadler-prior-knowledge-llm-medical-scientific-inquiry-2027]
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Kiến thức trước đó** — kiến thức, kỹ năng, niềm tin và các mô hình tinh thần hiện có mà người học mang theo vào một nhiệm vụ học tập mới. Đây là yếu tố dự báo mạnh nhất cho việc học tiếp theo: thông tin mới được diễn giải qua — và tích hợp với — những gì người học đã biết, nên việc giảng dạy kích hoạt và xây dựng trên kiến thức trước đó tạo ra việc học vững chắc và bền vững hơn so với việc giảng dạy coi mỗi người học là một trang giấy trắng. Trong [[ai-education|AI trong giáo dục]], kiến thức trước đó là trung tâm của [[student-modeling|mô hình hóa người học]] (điều chỉnh [[personalized-learning|việc giảng dạy]] theo trạng thái hiện tại của người học), của nguyên lý [[constructivist|chủ nghĩa kiến tạo]] rằng tri thức được kiến tạo một cách chủ động trên các mô hình tinh thần sẵn có, và của rủi ro rằng các công cụ AI truy xuất trước rồi đưa nội dung ra bề mặt sẽ bỏ qua [[retrieval-spacing-interleaving|thực hành truy hồi]] vốn kích hoạt kiến thức trước đó.

## Những câu hỏi cần cân nhắc

- Đâu là một điều bạn đã học sâu sắc và một điều bạn đã chật vật để học? Bao nhiêu phần của sự khác biệt đến từ những gì bạn đã biết khi bắt đầu?
- Có kiến thức trước đó là chưa đủ — nó phải được truy hồi và kết nối một cách chủ động. Khi nào việc nhớ lại những gì bạn đã biết (hoặc việc không làm được điều đó) đã thay đổi mức độ bạn học được một điều mới?
- Kiến thức trước đó có thể *can thiệp* khi nó sai (một quan niệm sai lệch). Bạn có thể nghĩ đến một niềm tin mình từng giữ khiến thông tin mới, đúng đắn trở nên khó học hơn không?
- AI sinh tạo truy xuất trước câu trả lời có thể bỏ qua thực hành truy hồi vốn kích hoạt kiến thức trước đó. Một công cụ được thiết kế để giúp bạn học có thể thực sự ngăn bạn nhớ lại những gì mình biết như thế nào?
- Nếu một AI phải ước lượng trạng thái kiến thức trước đó của bạn để cá nhân hóa, điều gì xảy ra khi ước lượng đó sai? Bạn tự tin đến mức nào rằng một hệ thống có thể biết chính xác những gì bạn đã biết?
- Việc 'kích hoạt kiến thức trước đó' khác gì với việc chỉ đặt một câu hỏi cho học sinh trước khi [[teacher-role|giảng dạy]]? Điều gì sẽ khiến việc kích hoạt đó thực sự làm sâu thêm việc học diễn ra sau đó?

## Giới thiệu

Việc kích hoạt kiến thức trước đó là một trong những phát hiện vững chắc nhất của [[learning-sciences|khoa học học tập]]: người học không tiếp thu tài liệu mới trong chân không mà ánh xạ nó lên các lược đồ sẵn có, và chất lượng của sự ánh xạ đó quyết định việc ghi nhớ và [[transfer-of-learning|chuyển giao]]. Khái niệm này làm nền cho các thiết bị tổ chức trước của Ausubel, cho việc kích hoạt kiến thức trước đó trước khi giảng dạy nội dung mới, cho thực hành truy hồi như một cách kích hoạt và củng cố những gì đã biết, và cho việc [[assessment|đánh giá]] chẩn đoán những gì người học đã biết. Trong kỷ nguyên AI, kiến thức trước đó mang một tính cấp thiết mới bởi [[generative-ai|AI sinh tạo]] có thể *hỗ trợ* việc kích hoạt ([[prompt-engineering|đặt prompt]] để người học nhớ lại và kết nối những gì họ biết) hoặc *bỏ qua* hoàn toàn việc đó (cung cấp tức thì một câu trả lời hay nội dung truy xuất trước mà người học chưa từng phải truy hồi hay tích hợp).

## Vai trò của kiến thức trước đó

- **Đây là yếu tố dự báo mạnh nhất của việc học.** Nhiều thập kỷ [[research-methods-aied|nghiên cứu]] cho thấy những gì người học đã biết tương quan với [[learning-gains|kết quả học tập]] mạnh hơn gần như mọi yếu tố khác, bởi thông tin mới được mã hóa tương đối với các mô hình tinh thần sẵn có. Các hệ thống AI thích ứng với trạng thái kiến thức trước đó của từng người học vì thế có triển vọng đặc biệt về hiệu quả và [[transfer-of-learning|chuyển giao]].
- **Mạnh hơn đến mức nào, qua một so sánh ngẫu nhiên.** Hai hệ thống dạy kèm toán lớp hai vốn giống hệt nhau, chỉ khác ở chỗ việc lựa chọn nhiệm vụ có tuân theo một ước lượng mức thành thạo bằng truy vết tri thức Bayes hay không, tạo ra không khác biệt nào về điểm bài kiểm tra sau can thiệp. Kiến thức trước đó dự báo các điểm đó ở η²p = .63 (F(1, 124) = 206.99, p < .001) trong khi trình tự thích ứng chỉ giải thích η²p = .00 ([[adaptive-intelligent-tutoring-primary-mathematics-2026|Sibley, Berner và Schmalfeldt (2026)]]). Thích ứng sắp xếp lại thứ tự luyện tập; những gì người học mang đến cho nó vẫn mang theo kết quả.
- **Điều quan trọng là kích hoạt, không chỉ sở hữu.** Có kiến thức trước đó là chưa đủ — nó phải được truy hồi và kết nối một cách chủ động với tài liệu mới. Đây là lý do 'kích hoạt kiến thức trước đó' là một thao tác [[pedagogy|sư phạm]] chuẩn mực, và là lý do thực hành truy hồi (nhớ lại những gì bạn biết trước khi bổ sung vào đó) cải thiện việc học vượt quá việc chỉ tiếp xúc lại đơn thuần.
- **Nó không phải lúc nào cũng dự báo ai là người làm công việc dẫn dắt việc học.** Trong một nghiên cứu [[learning-by-teaching|học bằng cách dạy]] kéo dài năm ngày với 23 học sinh trung học cơ sở làm gia sư, điểm kiểm tra trước đó không dự báo tỷ lệ các phản hồi kiến tạo tri thức mà một gia sư tạo ra, và những gia sư có kiến thức trước thấp nhưng kiến tạo tri thức kết thúc ngang bằng về mặt thống kê với các bạn có kiến thức trước cao ([[knowledge-building-tutor-learning-2026|Ameen và cộng sự, 2026]]).
- **Nó định hình việc diễn giải.** Người học diễn giải thông tin mới qua những gì họ đã tin. Khi những niềm tin đó sai ([[misconceptions|những quan niệm sai lệch]]), kiến thức trước đó có thể *can thiệp* vào việc học, đó là lý do việc giảng dạy phải làm lộ ra và xử lý các quan niệm sai lệch thay vì giả định một điểm khởi đầu trung tính.
- **Nó dẫn dắt việc mô hình hóa người học.** Để cá nhân hóa, một hệ thống AI phải ước lượng trạng thái kiến thức trước đó của người học — nền tảng của [[knowledge-tracing|truy vết tri thức]], mô hình hóa người học và [[scaffolding|giàn giáo]] thích ứng. Chất lượng của các ước lượng này quyết định việc thích ứng thực sự hữu ích hay gây hiểu lầm.
- **Nội dung tri thức quyết định quá trình nào được huy động khi luyện tập.** Việc học dựa vào ghi nhớ hay vào quy nạp được quy định bởi cấu trúc kiến thức trước đó của đối tượng học. [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit, Koedinger & Carvalho (2025)]] theo khuôn khổ KLI trong việc phân biệt các thành phần tri thức có điều kiện và phản hồi không đổi (sự kiện, được tiếp thu qua ghi nhớ và thực hành truy hồi) với những thành phần có điều kiện và phản hồi biến thiên (kỹ năng, được tiếp thu qua quy nạp và khái quát hóa sang đầu vào mới). Sự phân biệt đó là lý do tỷ lệ tối ưu giữa [[worked-examples|ví dụ mẫu]] và luyện tập khác nhau đối với nội dung sự kiện so với nội dung kỹ năng.

## Kiến thức trước đó trong kỷ nguyên AI

AI sinh tạo đã biến kiến thức trước đó thành một cân nhắc thiết kế trung tâm thay vì một biến số nền:

- **Rủi ro bỏ qua.** [[agentic-ai-pedagogical-best-practice-2026|AI tác tử chủ động]] truy xuất trước và đưa nội dung ra bề mặt có thể bỏ qua thực hành truy hồi vốn kích hoạt kiến thức trước đó — người học không bao giờ phải nhớ lại hay tích hợp những gì họ biết trước khi nhận được câu trả lời. Đây là một trong sáu rủi ro sư phạm được nêu trong khuôn khổ thực hành tốt nhất cho giáo dục [[agentic-ai|tác tử]], và nó kết nối trực tiếp với [[cognitive-offloading|Phụ thuộc quá mức]] cùng nguyên lý [[desirable-difficulties|khó khăn có ích]] rằng việc xử lý đòi hỏi nỗ lực hỗ trợ việc học bền vững.
- **Kiến thức trước đó định hình mô thức ủy thác, không chỉ kết quả.** Trong một nghiên cứu viết tổng hợp, nhóm có kiến thức cao và ủy thác tối thiểu tự viết 80% bài luận của mình, so với 2% ở nhóm ủy thác nhiều nhất (trung bình 25.1 prompt), nên khối lượng prompt đi theo kiến thức trước đó chứ không phải nỗ lực ([[cognitive-offloading-llm-synthesis-writing|Poquet và cộng sự (2026)]]).
- **Khoảng cách lợi ích tích lũy.** Bởi việc sử dụng AI có hiệu quả phụ thuộc vào những gì người học đã biết, những học sinh có kiến thức trước mạnh hơn khai thác nó tốt hơn trong khi người mới là những người dễ coi nó như một vật thay thế nhất — một rủi ro phân phối có thể mở rộng khoảng cách thành tích ngay cả khi khả năng tiếp cận là bình đẳng ([[lodge-loble-cognitive-offloading-2026|Lodge & Loble (2026)]]).
- **Mồi và kích hoạt như một thiết kế.** [[genai-mindtool-generative-learning|Các hướng tiếp cận công cụ tư duy GenAI]] chủ đích "mồi nhiệm vụ học tập" bằng cách kích hoạt kiến thức trước đó và sự tò mò qua các câu hỏi gợi mở, hình ảnh do AI tạo và [[metaphors-and-analogies|ẩn dụ]] (ví dụ: "Bạn đã biết gì về hệ sinh thái?") trước khi giới thiệu nội dung mới — mô phỏng con đường truy hồi-và-tích hợp thay vì con đường cung cấp câu trả lời.
- **Mô hình hóa người học và trí nhớ.** Các hệ thống AI ngày càng mô hình hóa trạng thái kiến thức trước đó và trí nhớ [[longitudinal-research|dọc thời gian]] của người học (ví dụ, đưa trạng thái kiến thức trước đó và các đường cong quên lãng vào bộ nhớ dạy kèm), cho phép lặp lại có khoảng cách và ôn tập thích ứng xây trên những gì mỗi người học đã biết.([[nie-personavlm-long-term-personalization-2026|Nie và cộng sự, 2026]])
- **Một đòn bẩy thích ứng cá nhân hóa.** Bởi người học khác nhau rất rộng về kiến thức trước đó, việc thích ứng phải được tinh chỉnh theo từng cá nhân — một luận cứ cốt lõi cho [[personalized-learning|học tập cá nhân hóa]] và [[scaffolding|giàn giáo]] thích ứng, những thứ gặp người học ở trạng thái hiện tại thực sự của họ thay vì một giả định về mức trung bình của lớp.
- **Kiến thức trước đó là đặc điểm người học duy nhất điều tiết tác động của hỗ trợ thích ứng.** Những người học đã biết nội dung thu được nhiều hơn (g = .74, 95% CI [.42, 1.05]) so với những người chưa biết (g = .63 [.46, .80]), và cả hai đều được lợi, điều phù hợp với việc [[adaptive-learning|tính thích ứng]] rút lại những hỗ trợ dư thừa chứ không phải một sự đảo ngược chuyên môn ([[gao-adaptive-support-collaborative-learning-meta-2026|Gao và cộng sự, 2026]]).
- **Một khuôn khổ khởi đầu từ khoảng cách.** [[bridging-instructional-design-framework-math|Một khuôn khổ thiết kế giảng dạy bắc cầu]] cho toán học coi các tiêu chí sư phạm còn thiếu, chứ không phải các công cụ còn thiếu, là vấn đề, và sắp xếp trình tự các nguồn tài nguyên số dựa trên kiến thức trước đó mà mỗi nguồn được dự kiến xây dựng tiếp.

## Hàm ý cho việc thiết kế AI trong giáo dục

1. **Kích hoạt trước khi cung cấp.** Thiết kế các tương tác AI để nhắc người học truy hồi và diễn đạt những gì họ đã biết trước khi cung cấp nội dung mới hay câu trả lời — bảo tồn thực hành truy hồi thay vì bỏ qua nó.
2. **Mô hình hóa trạng thái kiến thức trước đó của người học.** Xây dựng việc mô hình hóa người học và thích ứng trên kiến thức trước đó được ước lượng (và các quan niệm sai lệch của nó), chứ không trên một giả định về sự đồng nhất, để việc cá nhân hóa thực sự đáp ứng được người học.
3. **Làm lộ ra và xử lý các quan niệm sai lệch.** Khi kiến thức trước đó không đúng, nó sẽ can thiệp; việc giảng dạy nên gợi ra và sửa các quan niệm sai lệch thay vì thêm nội dung mới lên trên những nền móng khiếm khuyết.
4. **Cân nhắc sự đánh đổi về ma sát.** Kích hoạt kiến thức trước đó thêm vào khó khăn có ích (truy hồi, tích hợp) mà các mặc định loại bỏ ma sát của AI có xu hướng xóa đi — một căng thẳng cần được quản lý có chủ đích thay vì để tự động hóa giải quyết theo mặc định.

## Những hiểu lầm phổ biến

**"Kiến thức trước đó dự báo ai là người làm công việc nhận thức."** Nó dự báo kết quả đáng tin cậy hơn là dự báo hành vi. Trong một nghiên cứu học bằng cách dạy kéo dài năm ngày với **23 học sinh trung học cơ sở làm gia sư**, điểm kiểm tra trước đó **không** dự báo tỷ lệ các phản hồi kiến tạo tri thức mà một gia sư tạo ra, và những gia sư có kiến thức trước thấp đã nỗ lực kiến tạo tri thức thay vì mặc định làm ít hơn. Ai tham gia vào sự vất vả có ích không đơn giản là ai đến với hiểu biết nhiều nhất.

**"Ủy thác là một đặc tính ổn định của người học, nên cùng một sinh viên ủy thác cùng một lượng ở mọi nơi."** Nó đi theo kiến thức trước đó trong từng nhiệm vụ. Trong một nghiên cứu viết tổng hợp, **nhóm có kiến thức cao và ủy thác tối thiểu tự viết 80% bài luận của mình, so với 2% ở nhóm ủy thác nhiều nhất**. Ủy thác vì thế về cơ bản là một phản ứng với những gì người học đã có và những gì nhiệm vụ đòi hỏi, điều khiến nó trở thành một biến số thiết kế chứ không phải một nét tính cách.

**"Học sinh có ít kiến thức trước đó hơn cần nhiều hỗ trợ AI hơn."** Đó là hướng dễ mở rộng khoảng cách nhất, vì mô thức ủy thác được đo lường tập trung sự mất quyền tác giả ở nơi kiến thức trước đó mỏng nhất. Hỗ trợ cung cấp sẵn bài làm cho người học ít được trang bị nhất để phát hiện sự thay thế sẽ loại bỏ chính hoạt động lẽ ra xây dựng nên kiến thức còn thiếu.

**"Kiến thức trước đó là một đầu vào cố định mà khóa học không thể thay đổi."** Nó là yếu tố có trọng số lớn nhất trong việc học mới, điều khiến việc xây dựng nó trở thành nhiệm vụ có đòn bẩy cao nhất thay vì một điều kiện nền — lý do kiến thức lĩnh vực là biện pháp can thiệp theo đúng nghĩa của nó, chứ không chỉ là một biến hiệp biến.
