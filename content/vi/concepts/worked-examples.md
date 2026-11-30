---
title: "Ví dụ đã giải (Worked Examples)"
created: "2026-11-30T10:37:34-05:00"
updated: "2026-11-30T10:37:34-05:00"
type: concept
foundations: [learning-design]
pedagogy: [scaffolding, desirable-difficulties]
technology: [generative-ai, intelligent-tutoring]
audience: [instructors, instructional designers, learners]
level: [higher ed, secondary]
confidence: high
translation_of: "concepts/worked-examples"
source_updated: "2026-11-28T16:10:00-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [scaffolding, desirable-difficulties, prior-knowledge, cognitive-psychology, problem-solving, productive-failure, intelligent-tutoring, feedback, learning-design, transfer-of-learning]
connected_articles: [hahn-ai-worked-examples-physics-undergraduate-2026, rachatasumrit-example-problem-ratio-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, adaptive-scaffolding-cognitive-engagement-its, llm-adaptive-programming-error-explanations-2026, naim-bypass-offload-scaffold-llm-learning-2026, ai-particle-physics-education-redesign-2026, helpcoach-ai-help-seeking-scaffolding-2026, zhang-perceptual-scaffolding-desirable-difficulties-math-2026, oatutor-open-source-adaptive-tutor-2023]
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Ví dụ đã giải** — những bài toán được giải hoàn toàn hoặc một phần mà người học nghiên cứu trước khi tự mình thử những bài tương tự mà không có trợ giúp. Khẳng định sư phạm ở đây là người mới tiêu tốn trí nhớ làm việc để dịch một đề bài thành một đường lối giải, và một ví dụ cho thấy sẵn đường lối đó để nỗ lực dồn vào việc hiểu nó thay vì tìm kiếm nó. Khẳng định này đúng chủ yếu với người học chưa có [[prior-knowledge|kiến thức trước đó]] liên quan và chủ yếu với kỹ năng hơn là sự kiện, đó là lý do ví dụ đã giải vận hành tốt hơn như một giàn giáo được lên lịch chứ không phải một thành phần mặc định của việc dạy học.

## Những câu hỏi cần cân nhắc

- Khi bạn trình bày một lời giải trên bảng, sinh viên được cho là đang làm gì trong lúc bạn trình bày? Nếu bạn không thể gọi tên hoạt động đó, thì họ đang học được gì?
- Ví dụ đã giải giúp người mới và có thể gây hại cho những sinh viên đã có kiến thức trước đó. Làm sao bạn biết một sinh viên nhất định thuộc nhóm nào trước khi lựa chọn?
- Một ví dụ đã giải loại bỏ việc tìm kiếm khiến [[problem-solving|giải quyết vấn đề]] trở nên đòi hỏi nỗ lực. Khi nào việc loại bỏ đó giúp ích, và khi nào nó lấy đi chính việc học?
- Sinh viên thường thích ví dụ tĩnh hơn phiên bản tương tác. Sở thích đó cho bạn biết điều gì về việc họ đang dùng nó để làm gì?
- Nếu một [[intelligent-tutoring|gia sư AI]] có thể tạo ra một ví dụ theo yêu cầu, điều gì ngăn nó trở thành câu trả lời mặc định cho mọi khó khăn?

## Giới thiệu

Ví dụ đã giải nằm trên ranh giới giữa hỗ trợ và giảng dạy. Trong cách trình bày cổ điển, một lời giải được chia thành các bước và người học nghiên cứu các bước, với mục đích quy nạp ra quy tắc nối chúng. Lựa chọn thay thế là luyện tập không hướng dẫn, trong đó người học tự tìm phương pháp — hiệu quả với một số nhiệm vụ và gây bế tắc với những nhiệm vụ khác.

Sự phân biệt này quan trọng hơn trong việc dạy có AI hỗ trợ so với trong sách giáo khoa, bởi một gia sư có thể tạo ra một ví dụ cho bất kỳ bài toán nào vào bất kỳ lúc nào. Sự sẵn có đó biến một giàn giáo được thiết kế thành một giàn giáo hiện diện khắp nơi, và sự khác biệt giữa hai loại này là nơi các kết quả học tập được quyết định.

## Vì sao chúng hiệu quả, và hiệu quả với ai

Cơ chế liên quan đến sự chú ý. Khi người học không có kiến thức trước đó liên quan, một đề bài cộng với một trang giấy trắng tiêu tốn sự chú ý vào việc chọn thủ tục, và còn lại rất ít cho việc hiểu cấu trúc. Một ví dụ cung cấp cấu trúc, nên cùng lượng sự chú ý đó có thể dồn vào việc vì sao mỗi bước tiếp theo sau bước trước.

[[yusuf-genai-expertise-reversal-cognitive-load-2026|Các thí nghiệm của Yusuf với hỗ trợ GenAI]] cho thấy ranh giới đó một cách rõ ràng. Hỗ trợ làm giảm tải ngoại lai và nâng cao hiệu suất khi không có hỗ trợ nhiều nhất ở những người học có ít chuyên môn hơn, và hướng dẫn chi tiết giúp ích cho họ. Với những người học có chuyên môn cao hơn, cùng mức hướng dẫn cao đó lại làm tăng tải ngoại lai và hạ điểm, bởi hướng dẫn đã trở thành tài liệu cần xử lý thay vì cấu trúc để vay mượn. Đó là hiệu ứng đảo ngược chuyên môn, và nó là lưu ý quan trọng nhất đối với bất kỳ ai có ý định chuẩn hóa ví dụ cho cả một khóa học.

[[naim-bypass-offload-scaffold-llm-learning-2026|Một nghiên cứu về các con đường né tránh, giảm tải và giàn giáo với LLM]] định vị cùng sự điều tiết đó trong kiến thức trước đó: cùng một sự hỗ trợ [[scaffolding|giàn giáo]] cho người này lại là né tránh với người khác. [[llm-adaptive-programming-error-explanations-2026|Công trình về giải thích lỗi thích ứng trong lập trình]] làm rõ hệ quả thiết kế bằng cách coi hiệu ứng đảo ngược chuyên môn là lý do để điều chỉnh lượng hướng dẫn thay vì chọn một mức từ trước.

## Những lưu ý quyết định một ví dụ có giúp ích hay không

**Loại tri thức quyết định tỷ lệ.** [[rachatasumrit-example-problem-ratio-2026|Một thí nghiệm thao tác trên tỷ lệ pha trộn giữa ví dụ và bài tập]] phát hiện điểm tối ưu phụ thuộc vào nội dung: nghiên cứu ví dụ hỗ trợ việc học kỹ năng có thể khái quát hóa, trong khi kiểm tra luyện tập hỗ trợ việc học sự kiện nguyên văn, và không có một tỷ lệ ví dụ-trên-bài tập duy nhất phù hợp cho cả hai. Một khóa học chốt một lịch trình duy nhất là đang tối ưu cho một loại tri thức và bỏ bê loại kia.

**Hình thức phân phối mua [[usability-research|tính khả dụng]], không mua việc học.** [[hahn-ai-worked-examples-physics-undergraduate-2026|Một so sánh giữa một ví dụ đã giải tĩnh, một ví dụ đã giải do AI viết kịch bản và một ví dụ thông minh dạng hội thoại]] phát hiện mọi điều kiện đều cải thiện, không có khác biệt đáng tin cậy giữa chúng về mặt học tập. Ở lần theo dõi sau bốn tuần, điều kiện tĩnh làm tốt hơn điều kiện kịch bản, và sinh viên được tự do lựa chọn áp đảo sử dụng tài liệu tĩnh. Phiên bản hội thoại đạt điểm cao hơn về tính khả dụng. Vì thế một lớp bọc AI phải biện minh cho mình bằng sự gắn kết hoặc tính sẵn có, không phải bằng việc học.

**Ví dụ có thể lấn át nỗ lực tạo ra sự hiểu.** Ví dụ đã giải thuộc cùng gia đình với [[desirable-difficulties|những khó khăn có ích]], nhưng chúng chỉ về hướng ngược lại: chúng cố ý loại bỏ một khó khăn. [[zhang-perceptual-scaffolding-desirable-difficulties-math-2026|Công trình về giàn giáo tri giác trong toán học]] cho thấy căng thẳng đó trong thực tiễn, nơi sự hỗ trợ khiến một bài toán trở nên dễ đọc cũng có thể khiến nó quá dễ để tư duy cùng. Câu hỏi không phải là có giàn giáo hay không, mà là giàn giáo để lại việc xử lý nào cho sinh viên.

**Lên lịch thích ứng vượt trội hơn một chế độ cố định.** [[adaptive-scaffolding-cognitive-engagement-its|Một nghiên cứu dạy kèm thông minh so sánh các chính sách thích ứng]] phát hiện cả hai chính sách thích ứng đều vượt trội hơn việc giảng dạy không [[adaptive-learning|thích ứng]], và chính sách [[reinforcement-learning]] chọn ví dụ có hướng dẫn cho phần lớn các bài tập của nó mà vẫn vượt trội hơn một trình tự cố định. [[helpcoach-ai-help-seeking-scaffolding-2026|HelpCoach]] đi đến cùng kết luận từ phía [[help-seeking|tìm kiếm trợ giúp]]: thời điểm thích ứng chỉ kích hoạt với những câu hỏi mơ hồ tránh được việc trở thành vấn đề đảo ngược chuyên môn. [[oatutor-open-source-adaptive-tutor-2023|OATutor]] cho thấy cùng nguyên tắc đó trong một gia sư [[open-source|mã nguồn mở]], nơi việc luyện tập có ví dụ hướng dẫn được sắp trình tự thay vì được cung cấp ở mọi nơi.

**Một ví dụ đã giải không thay thế được phản hồi về chính nỗ lực của người học.** Tài liệu về ví dụ nói về việc tiếp thu ban đầu. Khi một sinh viên đã đang tạo ra sản phẩm, câu hỏi chuyển sang việc [[feedback|phản hồi]] nói gì về nỗ lực của họ, và một ví dụ về lời giải đúng trả lời một câu hỏi khác.

## Dùng ví dụ với AI mà không giàn giáo quá mức

Rủi ro thực tiễn trong một khóa học có AI hỗ trợ là ví dụ trở thành phản hồi đầu tiên cho bất kỳ khó khăn nào. [[ai-particle-physics-education-redesign-2026|Một lần thiết kế lại khóa học vật lý hạt]] đưa ví dụ vào một trình tự gồm chuẩn bị kiến thức tiên quyết, ví dụ đã giải, phản hồi và củng cố, đó là mô thức mà bằng chứng ủng hộ: ví dụ được đặt trước luyện tập, được rút dần khi năng lực tăng lên.

Hai quy tắc thiết kế rút ra từ những nghiên cứu trên. Thứ nhất, gắn ví dụ với loại tri thức đang được học — ví dụ cho kỹ năng, luyện tập và truy hồi cho sự kiện. Thứ hai, biến việc rút dần thành một quy tắc hiển hiện thay vì một phán đoán tùy nghi, để một sinh viên không còn cần ví dụ không tiếp tục nhận nó.

Quy tắc khó hơn liên quan đến thời điểm. Một sinh viên chưa thử thì chưa biết cần tìm gì trong một ví dụ, còn người đã vất vả một cách có ích thì đã sẵn sàng nhìn thấy cấu trúc. Đặt ví dụ sau một lần thử — kể cả một lần thất bại — bảo tồn [[productive-failure|sự vất vả có ích]] mà ví dụ được dùng để soi sáng.

Việc tiếp cận một bộ giải sinh tạo là một vấn đề thiết kế khác với việc trình bày một ví dụ tĩnh. [[chiappe-productive-cognitive-latency-2026|Chiappe, Ortega González và Dans Álvarez de Sotomayor (2026)]] đề xuất *độ trễ nhận thức có ích*: khoảng thời gian được điều tiết trong đó một thao tác có giá trị hình thành vẫn phải do người học thực hiện trước khi hệ thống giải quyết nó. Nghịch lý họ gọi tên chính là sự bất đối xứng chi phối việc dùng ví dụ: người học có nhiều kiến thức hơn có thể đánh giá sự hỗ trợ tốt hơn, nên việc tiếp cận không được điều tiết sẽ mở rộng khoảng cách mà nó lẽ ra phải thu hẹp. Quy tắc của họ là khoảng thời gian đó được thiết kế chứ không để cho một độ trễ cố định.

## Hướng dẫn thực tiễn

- **Đặt ví dụ trước luyện tập, không thay thế luyện tập.** Nghiên cứu một ca đã giải, rồi thử một ca tương tự mà không có trợ giúp, rồi so sánh. Việc so sánh là nơi việc học được củng cố.
- **Khớp ví dụ với kiến thức trước đó.** Sinh viên đã có nền tảng liên quan thu được ít hơn và có thể mất đà; hãy để họ thử trước và tra cứu ví dụ như một tài liệu tham chiếu.
- **Dùng ví dụ cho thủ tục, luyện tập cho sự kiện.** Một tỷ lệ ví dụ-trên-bài tập duy nhất cho cả khóa học sẽ sai với một nửa nội dung của nó.
- **Đừng kỳ vọng một ví dụ do AI phân phối sẽ dạy nhiều hơn.** Nó có thể khả dụng hơn và sẵn có hơn; bằng chứng về học tập không cho thấy nó vượt trội hơn một ví dụ tĩnh được làm tốt.
- **Giữ sự vất vả trước khi có phần trình diễn.** Một ví dụ được đưa ra trước bất kỳ lần thử nào loại bỏ việc tìm kiếm khiến phần giải thích tiếp theo trở nên có ý nghĩa.

## Những hiểu lầm phổ biến

- **"Càng nhiều ví dụ đã giải càng nhiều hỗ trợ."** Vượt quá điểm mà người học đã có cấu trúc, một ví dụ thêm tài liệu cần xử lý thay vì cấu trúc để vay mượn, và sinh viên có chuyên môn cao hơn làm kém đi với nó.
- **"Một ví dụ dạng hội thoại ắt phải dạy nhiều hơn một ví dụ in trên giấy."** Tính khả dụng và sở thích thay đổi trong so sánh đó; việc học thì không, và sinh viên chọn phiên bản tĩnh khi được lựa chọn.
- **"Ví dụ đã giải và sự vất vả có ích là hai thứ đối lập, nên phải chọn một."** Chúng được sắp theo trình tự: sự vất vả làm ví dụ trở nên dễ đọc, và ví dụ làm cho lần vất vả tiếp theo trở nên có ích.
- **"Ví dụ là một mặc định an toàn vì nó không thể gây hại cho ai."** Nó có thể gây hại, với những người học đã có kiến thức, và nó có thể lặng lẽ thay thế [[retrieval-spacing-interleaving|việc luyện tập truy hồi]] mà sự kiện cần đến.
