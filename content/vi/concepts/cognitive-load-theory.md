---
title: "Lý thuyết tải nhận thức (Cognitive Load Theory)"
created: "2026-12-12T18:20:06-05:00"
updated: "2026-12-13T23:38:08-05:00"
type: concept
foundations: [cognitive-offloading]
pedagogy: [cognitive-load-theory, worked-examples, scaffolding, desirable-difficulties]
technology: [generative-ai, intelligent-tutoring]
audience: [instructors, instructional designers, researchers]
level: [higher ed, secondary]
confidence: high
connected_concepts: [cognitive-offloading, cognitive-surrender, worked-examples, scaffolding, desirable-difficulties, prior-knowledge, metacognition, self-regulated-learning, distributed-cognition, learning-design]
connected_articles: [wenzel-conversational-ai-feedback-cognitive-load-game-2026, wu-genai-use-patterns-knowledge-organization-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, hahn-ai-worked-examples-physics-undergraduate-2026, genai-cognitive-scaffold-geometric-reasoning-2026, brcic-effortless-trap-productive-struggle-2026, metacognitive-training-optimal-cognitive-offloading-2026, critical-thinking-paradox-genai-learning-2026, sidorkin-extended-executive-cognition-2025, englmeier-ai-scaffolding-self-paced-learning-2025, cognitive-load-genai-reading-rct-2027, ye-ai-verification-burden-academic-exhaustion-2026, pan-flow-experience-programming-llm-agent-2027, xie-lightening-load-effects-agent-generated-2026, lai-genai-programming-outcomes-2027]
translation_of: "concepts/cognitive-load-theory"
source_updated: "2026-12-13T11:40:00-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Lý thuyết tải nhận thức** — một cách lý giải việc giảng dạy dựa trên một ràng buộc: trí nhớ làm việc chỉ giữ được vài yếu tố mới cùng một lúc, trong khi trí nhớ dài hạn giữ các lược đồ cho phép một chuyên gia coi nhiều yếu tố như một. Việc giảng dạy làm quá tải trí nhớ làm việc sẽ ngăn cản chính việc xây dựng lược đồ mà nó đang cố gây ra. Lý thuyết này có ý nghĩa trong giáo dục AI vì nó tách hai việc mà một công cụ có thể làm cùng lúc: loại bỏ công việc vốn là chướng ngại, và loại bỏ công việc vốn là mục đích.

> **Một lưu ý về nền bằng chứng.** Lý thuyết tải nhận thức đã bị phê phán về mặt khái niệm và phương pháp. Ba loại tải của nó không thể phân biệt trước khi giảng dạy, điều này cho phép giải thích bất kỳ kết quả nào sau khi đã có kết quả, và các giả định về tính cộng gộp và đo lường của nó không được ủng hộ. Hầu hết các nghiên cứu đo tải bằng một tự đánh giá duy nhất. Các nhiệm vụ trong phòng thí nghiệm làm nền cho lý thuyết đều ngắn, và một số phát hiện của chúng thu hẹp lại hoặc đảo chiều trong lớp học ([Holton, 2009](https://edtechdev.wordpress.com/2009/11/16/cognitive-load-theory-failure/)).

## Những câu hỏi cần cân nhắc

- Khi một công cụ hạ thấp độ khó của một nhiệm vụ, nó đã loại bỏ phần nào của độ khó — phần vốn là chướng ngại, hay phần vốn là việc học?
- Một ví dụ mẫu giúp người mới và có thể làm hại chuyên gia. Điều gì trong môn học của bạn cho bạn biết một sinh viên cụ thể đang ở phía nào, ngay lúc đó, với nhiệm vụ đó?
- Phản hồi của AI có thể làm tăng nỗ lực trên tài liệu thay vì giảm đi. Việc đánh giá của bạn có nhận ra sự khác biệt đó không, hay chỉ nhận ra điểm hài lòng?
- Nếu tải được chia sẻ giữa một con người và một công cụ, thì một điểm số trí nhớ làm việc của cá nhân có nghĩa gì?
- Những đánh giá tải nào trong các khảo sát của cơ sở bạn sẽ trụ được câu hỏi "tải của cái gì, đối với ai"?

## Giới thiệu

Cách lý giải của Sweller, được phát triển từ những năm 1980, coi việc học là việc xây dựng các lược đồ trong [[cognitive-psychology|trí nhớ dài hạn]] dưới một nút thắt hẹp. Trí nhớ làm việc có thể xử lý một số ít yếu tố tương tác và không hơn, nhưng một lược đồ được tính là một yếu tố một khi nó đã tồn tại. Mọi điều lý thuyết dự báo về giảng dạy đều suy ra từ sự bất đối xứng đó: điều choáng ngợp với người mới là một bước duy nhất với chuyên gia, và một thiết kế bỏ qua sự khác biệt đó có thể vừa quá khó vừa quá dễ trong cùng một căn phòng.

Trong giáo dục AI, lý thuyết này làm hai việc. Nó giải thích vì sao sự trợ giúp có thể thực sự hữu ích — một công cụ có thể giữ những phần của một bài toán mà người học chưa giữ được, để lại sự chú ý cho mối quan hệ đang được dạy. Nó cũng giải thích vì sao sự trợ giúp có thể vô hiệu hoặc có hại: nếu công cụ thực hiện phần xử lý lẽ ra đã xây dựng lược đồ, người học kết thúc với một sản phẩm và không có cấu trúc. Sự phân biệt này không phải là tu từ. Hai nghiên cứu gần đây đo riêng cả hai loại tải trong cùng một thiết kế và thấy công cụ làm nhẹ loại này trong khi thay đổi loại kia theo hướng ngược lại. Nó cũng không phải là cùng một tuyên bố với [[cognitive-offloading|sự giảm tải]], vốn mô tả điều người học giao cho một công cụ, hay với [[cognitive-surrender|sự đầu hàng nhận thức]], vốn hỏi liệu người học có giữ lại phán đoán hay không.

## Kiến trúc mà lý thuyết giả định

Ba cam kết làm nên phần lớn công việc. Trí nhớ làm việc bị giới hạn ở số lượng yếu tố mới, tương tác mà nó có thể giữ, không bị giới hạn ở lượng thời gian bỏ ra. Trí nhớ dài hạn thực tế không giới hạn và lưu trữ các lược đồ gộp những yếu tố đó lại. Do đó, chuyên môn là một sự thay đổi về điều gì được tính là một yếu tố, điều này làm cho các chỉ dẫn giảng dạy trở nên có điều kiện theo [[prior-knowledge|kiến thức sẵn có]] chứ không tuyệt đối.

Đại lượng trung tâm của lý thuyết là *tính tương tác giữa các yếu tố*: có bao nhiêu phần của một nhiệm vụ phải được giữ cùng nhau để hiểu nó. Một danh sách từ vựng có tính tương tác thấp vì các mục có thể được học từng cái một. Một phương trình có tính tương tác cao vì các số hạng của nó chỉ có nghĩa khi đứng cùng nhau. Độ khó đến từ tính tương tác không thể bị loại bỏ mà không loại bỏ nội dung, đó là lý do lý thuyết phân biệt nó với độ khó đến từ cách trình bày.

Sự phân biệt đó là nơi [[worked-examples|ví dụ mẫu]], [[scaffolding|giàn giáo]], [[desirable-difficulties|khó khăn có lợi]] và [[retrieval-spacing-interleaving|luyện tập truy xuất]] gặp nhau. Mỗi thứ là một câu trả lời khác nhau cho cùng một câu hỏi: phần xử lý nào nên do [[learning-design|thiết kế]] làm, và phần nào nên do người học làm?

## Ba loại tải, và một lần sửa đổi

Cách phân loại quen thuộc tách tải nội tại, được đặt bởi tính tương tác giữa các yếu tố so với người học; tải ngoại lai, được áp đặt bởi cách tài liệu được trình bày và xử lý; và tải có lợi, nỗ lực xây dựng và tự động hóa các lược đồ. Quy tắc thiết kế theo sau: giảm tải ngoại lai, quản lý tải nội tại, bảo vệ tải có lợi.

Cách phân loại đó đã được sửa đổi. Một bản trình bày lại năm 2019 của Sweller và cộng sự đã bỏ tải có lợi như một nguồn độc lập và coi nó là các nguồn lực trí nhớ làm việc mà người học phân bổ cho việc xử lý nội tại. Nhiều bài báo thực nghiệm, gồm cả hai bài dưới đây, vẫn báo cáo ba thước đo riêng biệt, và sự khác biệt này có ý nghĩa khi đọc chúng: một sự gia tăng "tải có lợi" có thể có nghĩa là người học đang làm việc nhiều hơn trên tài liệu, không phải là một loại tải thứ ba đã xuất hiện.

Dự báo sắc bén nhất của lý thuyết là hiệu ứng đảo ngược chuyên môn: hướng dẫn giúp người mới có thể cản trở một người đã có lược đồ, vì hướng dẫn đó giờ là thừa và vẫn phải được xử lý. Đó là một dự báo về giảng dạy, không phải về người học, và nó có thể kiểm nghiệm được với một công cụ trong vòng lặp.

## AI sinh tạo làm gì với từng loại tải

[[wu-genai-use-patterns-knowledge-organization-2026|Wu và cộng sự (2026)]] hỏi 1.157 sinh viên đại học Trung Quốc về một nhiệm vụ môn học gần đây và chia cách phân công lao động theo hai hướng. Việc sử dụng thay thế giao phần phân tích, lập luận hay tạo nội dung cốt lõi cho công cụ; việc sử dụng bổ trợ dựa vào các lời giải thích, gợi ý và phản hồi trong khi sinh viên tiếp tục nhiệm vụ. Cả hai đều làm giảm cảm giác quá tải (β = −0,159 và −0,252) và tải ngoại lai (β = −0,223 và −0,227). Vượt qua điểm đó, chúng rẽ hẳn.

Việc thay thế dự báo *ít* nỗ lực hơn dành cho việc hiểu và tích hợp tài liệu (β = −0,228); việc bổ trợ dự báo nhiều hơn (β = 0,303). Nỗ lực đó là yếu tố dự báo mạnh nhất về mức độ có tổ chức mà sinh viên cảm nhận kiến thức của mình sau đó (β = 0,533, với 38,9% phương sai được giải thích), và các con đường qua trung gian cũng theo cùng sự rẽ đôi: −0,121 qua sự đầu tư cho việc thay thế so với 0,162 cho việc bổ trợ. Làm nhẹ tải và làm công việc nhận thức là hai kết quả, và một công cụ có thể mang lại cái thứ nhất trong khi loại bỏ cái thứ hai.

[[wenzel-conversational-ai-feedback-cognitive-load-game-2026|Wenzel, Geiger và Liening (2026)]] tách việc được tiếp cận khỏi việc sử dụng trong một mô phỏng kinh doanh năm tuần với 234 sinh viên và 1.147 quan sát hàng tuần. Chỉ việc cung cấp phản hồi bằng AI hội thoại không làm thay đổi tải ngoại lai (β = 0,071, p = 0,481) lẫn tải có lợi (β = 0,019, p = 0,807). Những sinh viên dùng nó thường xuyên báo cáo tải có lợi cao hơn người không dùng (β = −0,468, p < 0,001) và nhóm đối chứng (β = −0,253, p = 0,028), trong khi tải ngoại lai không bao giờ giảm nhờ việc tiếp cận hay nhờ việc sử dụng.

Mô hình bên trong nghiên cứu đó là điều thú vị về mặt lý thuyết. Tải nội tại dẫn dắt tải ngoại lai (β = 0,647), [[metacognition|tự điều chỉnh siêu nhận thức]] dẫn dắt tải có lợi (β = 0,363), và tải ngoại lai có liên hệ âm với tải có lợi (β = −0,178), đúng như lý thuyết quy định. Cả hai loại tải cũng giảm dần qua năm tuần (tải ngoại lai β = −0,388), một hiệu ứng mới lạ hiện ra trên một thước đo nhận thức chứ không phải một thước đo gắn kết.

## Khi sự trợ giúp trở thành tải

[[yusuf-genai-expertise-reversal-cognitive-load-2026|Yusuf và cộng sự (2026)]] thực hiện bốn thí nghiệm tám tuần với sinh viên năm thứ ba ngành [[cs-education|khoa học máy tính]] ở Ả Rập Xê Út (88, 158, 172 và 165 sinh viên), đo tải hàng tuần và kiểm tra hiệu quả sau khi sự hỗ trợ được rút đi. Thí nghiệm thứ hai tạo ra đúng sự giao cắt mà lý thuyết dự báo: hướng dẫn chi tiết cắt giảm tải ngoại lai và nâng điểm số khi không có hỗ trợ đối với người học có chuyên môn thấp hơn, nhưng lại nâng tải ngoại lai và hạ điểm số đối với người học có chuyên môn cao hơn.

Các thí nghiệm khác giới hạn hiệu ứng này. Những nhiệm vụ khó hơn làm tăng tải nội tại và gây hại cho người mới khoảng gấp đôi, mà tự nó không đảo ngược giá trị của sự hỗ trợ. Việc truy cập tài khoản được cá nhân hóa giúp người học yếu hơn và không gây hại cho người mạnh hơn. Lợi ích giảm dần khi chuyên môn tăng không phải là sự đảo ngược, và chỉ điều kiện hướng dẫn mới đạt đến trường hợp thứ hai.

[[hahn-ai-worked-examples-physics-undergraduate-2026|Hahn và cộng sự (2026)]] kiểm tra trực tiếp câu hỏi về cách phân phối. Tám mươi sáu sinh viên đại học trong chín nhóm thảo luận giải một bài toán định luật Gauss với một ví dụ mẫu thông minh do chatbot phân phối, một ví dụ mẫu tĩnh tương ứng, hoặc một kịch bản bài giảng. Cả ba đều cải thiện và các điều kiện không tách biệt. Bốn tuần sau, trong một mẫu thu gọn và tự chọn lọc, ví dụ tĩnh vượt trội kịch bản và hai điều kiện ví dụ mẫu vẫn không khác nhau. Trong bài tập về nhà tự chọn, 62–71% sinh viên chỉ dùng ví dụ tĩnh và nhiều nhất 8% chỉ dùng chatbot.

Một bán thực nghiệm với 86 học sinh [[secondary-education|trung học phổ thông]] năm cuối ở Ghana khớp với cùng mô hình: một giàn giáo sinh tạo được xây để gợi mở và đặt câu hỏi thay vì giải, đã nâng điểm chứng minh hình học so với nhóm đối chứng, và lợi ích vẫn giữ sau khi điều chỉnh theo đường cơ sở ([[genai-cognitive-scaffold-geometric-reasoning-2026|Boateng và cộng sự, 2026]]). Chỉ [[visualization|trực quan hóa]] không xây dựng được kỹ năng chứng minh, nên giàn giáo đã cung cấp hướng dẫn chứ không phải chỉ hiển thị.

Nói cách khác, thiết kế theo tải không đòi hỏi cơ chế phân phối mới nhất. Ví dụ mẫu tĩnh đã hiện thực hóa chỉ dẫn của lý thuyết, và phiên bản hội thoại không thêm được việc học đo lường được nào.

## Thiết kế theo tải với AI

Trường hợp tích cực rõ ràng nhất là một công cụ được xây để gợi mở thay vì giải. Trong một nghiên cứu bán thực nghiệm với 86 học sinh trung học phổ thông Ghana, một giàn giáo AI sinh tạo tạo ra các biểu diễn và đặt những câu hỏi đòi hỏi biện giải đã nâng điểm lập luận và chứng minh hình học từ 12,37 lên 21,74, so với mức tăng nhỏ hơn nhiều của nhóm đối chứng, và lợi thế vẫn giữ dưới ANCOVA. Công cụ mang tải biểu diễn trong khi để lập luận lại cho sinh viên.

Quy tắc thiết kế theo sau hẹp và có thể kiểm nghiệm. Loại bỏ tải ngoại lai — chỉ dẫn không rõ ràng, sự chú ý bị chia tách, lời giải thích thừa, việc tìm một tệp bị thất lạc. Bảo vệ phần xử lý xây dựng lược đồ, kể cả khi một công cụ có thể làm nó nhanh hơn. Hiệu chỉnh theo chuyên môn, vì cùng một hướng dẫn là giàn giáo với sinh viên này và là gánh nặng thuế với sinh viên khác.

Cách lý giải của [[englmeier-ai-scaffolding-self-paced-learning-2025|Englmeier (2025)]] về các môi trường AI tự định nhịp bổ sung phiên bản điều tiết của cùng luận điểm: những người học gặp khó khăn trong các hình thức tự định nhịp khác nhau ở khả năng [[self-regulated-learning|lập kế hoạch và giám sát]], không chỉ ở động lực, nên giàn giáo phải nhắm vào việc điều tiết chứ không phải vào việc phân phối nội dung.

## Nơi lý thuyết còn tranh cãi

**Đo lường.** Tải thường được tự báo cáo, và ba phạm trù rất khó tách rời trong thực tế. Các tác giả của Yusuf lập luận nên đo chúng riêng chính vì chúng hành xử khác nhau: tải ngoại lai bám theo việc sự hỗ trợ đã trở nên thừa hay chưa, trong khi tải nội tại bám theo yêu cầu của nhiệm vụ. Một đánh giá "độ khó" duy nhất sẽ gộp cả hai lại.

**Vị thế khái niệm.** Việc hạ bậc tải có lợi năm 2019 đã loại một trong ba phạm trù chủ đạo của lý thuyết ra khỏi kiến trúc. Những nghiên cứu vẫn báo cáo nó không nhất thiết là sai, nhưng người đọc nên kiểm tra xem một bài báo đang dùng phiên bản nào của lý thuyết trước khi so sánh các hệ số.

**Khả năng bị phủ định.** Các lời giải thích bằng tải thường được đưa ra sau kết quả: một nhiệm vụ thành công được nói là đã quản lý tải, và một nhiệm vụ thất bại được nói là đã làm quá tải. Lý thuyết có thể kiểm nghiệm được khi nó đưa ra một dự báo có hướng từ trước, như hiệu ứng đảo ngược chuyên môn, và yếu hơn khi nó được dùng để mô tả lại một kết quả.

**Đơn vị phân tích.** [[distributed-cognition|Nhận thức phân tán]] và [[sidorkin-extended-executive-cognition-2025|nhận thức điều hành mở rộng của Sidorkin (2025)]] lập luận rằng trong công việc giàu công cụ, tải được giữ chung bởi con người và hệ thống. Lý thuyết tải nhận thức mô hình hóa một trí nhớ làm việc; một người học cộng một tác nhân không phải là một trí nhớ làm việc, và lý thuyết chưa có cách lý giải nào ổn định cho cặp đôi đó.

**Thời gian.** [[critical-thinking-paradox-genai-learning-2026|Lin và Al-Hada (2026)]] gọi tên *món nợ nhận thức*: một sự suy giảm tích lũy có thể có trong hiệu quả khi không có trợ giúp, kéo dài lâu hơn giai đoạn được trợ giúp. Các thước đo tải một phiên không thể nhìn thấy nó, và khái niệm này là lý do chính để coi một phiên học thoải mái là bằng chứng yếu về việc học.

**Một thử nghiệm ngẫu nhiên tìm thấy việc giảm tải khi trợ giúp là tùy chọn và neo vào văn bản được giao.** [[cognitive-load-genai-reading-rct-2027|Veng và Rutherford (2026)]] cho 92 người học tiếng Anh quyền truy cập tùy chọn vào một chatbot trong khi đọc các văn bản thống kê, so với một nhóm đối chứng chủ động cũng trả lời các khảo sát tải dạng cửa sổ bật lên và một nhóm giữ nguyên cách làm thường lệ. Mức hiểu tăng trên cả hai nhóm kia, và chỉ đường dẫn tải ngoại lai mang một hiệu ứng gián tiếp có ý nghĩa: tải ngoại lai giảm, tải có lợi tăng, và tải nội tại không dịch chuyển. Thiết kế là điểm khác biệt: quyền truy cập là tùy chọn và neo vào văn bản được giao, nên trợ giúp đến đúng chỗ việc đọc bị tắc thay vì thay thế chính việc đọc.

## Hàm ý cho thực hành

- **Viết ngân sách tải trước khi chọn công cụ.** Nêu rõ nhiệm vụ được thiết kế để xây dựng phần xử lý nào, rồi quyết định công cụ được phép làm gì. Nếu nhiệm vụ là xây dựng một lập luận, một công cụ tạo ra lập luận đó đã loại bỏ nhiệm vụ.
- **Giảm tải ngoại lai trước, và kiểm tra xem nó có giảm không.** Cả hai nghiên cứu đo nó đều thấy công cụ không tự làm giảm tải ngoại lai. Việc tiếp cận không phải là cách xử lý: hiệu ứng chỉ xuất hiện ở những sinh viên dùng phản hồi thường xuyên.
- **Hiệu chỉnh hướng dẫn theo chuyên môn, và lường trước một sự giao cắt.** Hướng dẫn nhiều giúp người mới và làm tăng tải ngoại lai cho những sinh viên hiểu biết hơn trong cùng một thí nghiệm. Một thiết lập mặc định duy nhất sẽ sai với một trong hai nhóm đó.
- **Ưu tiên cách phân phối đơn giản hơn mà vẫn hiện thực hóa thiết kế.** Một ví dụ mẫu tĩnh ngang bằng một ví dụ do chatbot phân phối, và sinh viên đã chọn nó khi được lựa chọn.
- **Đo hiệu quả khi không có trợ giúp, không phải sự thoải mái trong phiên.** Tải đáng quan tâm là tải còn tồn tại khi sự hỗ trợ bị rút đi.
- **Đừng coi độ khó thấp hơn là thành công.** Việc sử dụng thay thế làm giảm cả hai thước đo tải và dự báo ít đầu tư hơn; việc sử dụng bổ trợ làm giảm chúng và dự báo nhiều hơn.

## Những hiểu lầm phổ biến

- **"Lý thuyết tải nhận thức nói hãy làm cho việc học dễ dàng."** Nó nói hãy loại bỏ tải không phục vụ mục đích học tập nào và bảo vệ tải có phục vụ. [[desirable-difficulties|Khó khăn có lợi]] là sự vi phạm có chủ đích phiên bản dễ dãi, và lý thuyết ủng hộ chúng.
- **"Nếu AI giảm tải thì nó cải thiện việc học."** Việc sử dụng thay thế làm giảm cảm giác quá tải và tải ngoại lai và dự báo ít nỗ lực hơn trên tài liệu, điều này lại dự báo kiến thức kém có tổ chức hơn.
- **"Hướng dẫn nhiều hơn luôn an toàn hơn."** Hướng dẫn thừa đối với một chuyên gia trở thành tải mới, đó là sự giao cắt mà Yusuf và cộng sự quan sát được với một gia sư GenAI.
- **"Có thể đọc tải từ một khảo sát hài lòng."** Hai thứ đó tách rời nhau: trong nghiên cứu mô phỏng, tải giảm qua năm tuần trong khi câu chuyện gắn kết của can thiệp không thay đổi, và chỉ việc tiếp cận không làm nhúc nhích thước đo tải nào.
- **"Lý thuyết tải nhận thức nói về trí nhớ làm việc của cá nhân, nên nó không mô tả được việc dùng AI."** Nó mô tả tốt nửa cá nhân; cặp đôi là một vấn đề lý thuyết còn bỏ ngỏ, và đó là điều các cách lý giải về nhận thức phân tán và nhận thức mở rộng đang tranh luận.
