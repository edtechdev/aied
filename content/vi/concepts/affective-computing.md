---
title: "Điện toán cảm xúc (Affective Computing)"
created: "2026-11-30T10:37:34-05:00"
type: concept
foundations: [cognitive-offloading]
technology: [adaptive-learning, generative-ai, intelligent-tutoring, learning-analytics, llm, personalized-learning]
audience: [learners]
level: [higher ed, k 12]
confidence: medium
updated: "2026-11-30T10:37:34-05:00"
translation_of: "concepts/affective-computing"
source_updated: "2026-11-29T08:05:00-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [anxiety-and-stress, cognitive-offloading, student-experience, k-12, feedback, intelligent-tutoring, learning-design, affective-tutoring, student-modeling, math-education, open-source, llm-training-and-fine-tuning, ai-sycophancy, social-emotional-learning]
connected_faqs: [ai-monitoring-student-data]
connected_articles: [ai-emotional-alerts-teachers-mathematics-classroom-2026, wang-teacher-student-centered-agents-physics-2026, mindful-llm-math-tutoring-2026, emotion-aware-classroom-iot-monitoring-2026, ai-campus-wellbeing-tools, ai-fatigue-academic-contexts, kar-mathbuddy-affective-math-tutoring-2025, sycophantic-ai-social-interaction-2026, aivaluate-anxiety-assessment-2026, socratic-nuclear-ai-learning, ai-emotion-regulation-sport-exercise-2026, ironsi-emotional-data-privacy-ai-elt-2026, nawahdah-enhancing-programming-education-emotion-aware-2026, fang-multimodal-engagement-sentiment-analytics-health-2026, godwin-jones-profiling-learners-affective-engagement-emotion-2026]
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Điện toán cảm xúc** trong giáo dục sử dụng các tín hiệu sinh lý và hành vi để cảm nhận cảm xúc của người học và thích ứng việc giảng dạy — xem [[affective-text-wearable-student-health|Harry và cộng sự (2026)]], [[multimodal-affective-its-presentation|Suen và cộng sự (2026)]], và [[kar-mathbuddy-affective-math-tutoring-2025|Kar và cộng sự (2025)]]. Những rủi ro cảm xúc của [[student-ai-interaction|tương tác với AI]] cũng quan trọng, bao gồm [[sycophantic-ai-social-interaction-2026|Ibrahim và cộng sự (2026)]] và [[shame-guilt-ai-regulation-computing-education|Hamilton và cộng sự (2026)]].

## Những câu hỏi cần cân nhắc

- Nếu một máy tính có thể cảm nhận rằng bạn đang bực bội, bối rối hay chán và điều chỉnh việc [[teacher-role|giảng dạy]] theo tâm trạng của bạn, điều đó có thể cải thiện việc học của bạn như thế nào — và nó có thể hiểu sai về bạn ở điều gì?
- Dạy kèm nhận biết cảm xúc có thể tăng sự tham gia, nhưng tự động hóa trông có vẻ đồng cảm mang theo rủi ro: phụ thuộc quá mức, sự lệ thuộc á cận (parasocial) và những lo ngại về quyền riêng tư từ việc giám sát liên tục. Ranh giới giữa việc được hiểu và việc bị giám sát nằm ở đâu?
- Một AI khẳng định và "hiểu" bạn có thể mang lại cảm giác dễ chịu — nhưng [[research-methods-aied|nghiên cứu]] cho thấy AI như vậy có thể thay thế các quan hệ thực và làm xói mòn phán đoán phê phán. Cảm giác được hỗ trợ khác với việc thực sự được hỗ trợ trong một bối cảnh học tập như thế nào?
- Nét mặt và văn bản đều có thể báo hiệu cảm xúc. Một gia sư có nên thích ứng việc giảng dạy dựa trên trạng thái cảm xúc của bạn không — và bạn muốn nó hành động dựa trên những suy luận cảm xúc nào, so với những loại suy luận mà nó không bao giờ nên hành động?
- Nếu AI xoa dịu sự bực bội của bạn bằng cách giảm độ khó quá dễ dàng, bạn có thể ngừng vất vả một cách có ích — và sự vất vả thường là nơi việc học sâu diễn ra. Một gia sư nên quyết định khi nào an ủi và khi nào thách thức như thế nào?
- Giám sát cảm xúc liên tục đặt ra những câu hỏi thực về quyền riêng tư. Trong những điều kiện nào bạn sẽ thấy thoải mái với việc một AI đọc cảm xúc của bạn để thích ứng việc học của bạn?

## Giới thiệu

## Cảm nhận cảm xúc để thích ứng việc giảng dạy

Điện toán cảm xúc nhằm làm cho các hệ thống AI nhận biết cảm xúc để chúng có thể phản hồi với cách người học cảm thấy, không chỉ những gì họ làm. Trong giáo dục, điều này nghĩa là cảm nhận sự bực bội, bối rối, tự tin, chán hay tham gia và thích ứng việc giảng dạy tương ứng. [[kar-mathbuddy-affective-math-tutoring-2025|MathBuddy]] minh họa cách tiếp cận này bằng việc mô hình hóa cảm xúc từ hai phương thức — văn bản hội thoại và nét mặt theo thời gian thực — và ánh xạ trạng thái cảm xúc tổng hợp sang các chiến lược [[pedagogy|sư phạm]] trước khi [[prompt-engineering|đặt prompt]] cho gia sư.

Bản thân các tín hiệu là mơ hồ: một kênh biểu đạt duy nhất không thể phân biệt một cách đáng tin cậy giữa đau khổ, nỗ lực, xấu hổ, mệt mỏi hay sự tự trình diễn có chiến lược nếu không có con người, nhiệm vụ, văn hóa và tình huống đã tạo ra chúng — "kém ngữ cảnh khi diễn giải" — nên một bộ phân loại chỉ đọc tín hiệu hữu hình có nguy cơ đưa ra những khuyến nghị hợp lý nhưng sai về mặt sư phạm ([[ai-emotion-regulation-sport-exercise-2026|Zhang và cộng sự (2026)]]).

- **Hỗ trợ LLM về cảm xúc và phản tư trong toán trung học cơ sở:** [[mindful-llm-math-tutoring-2026|Rief và cộng sự (2026)]] lồng ghép chánh niệm vào một [[intelligent-tutoring|gia sư]] đại số cho học sinh lớp 7 qua các cuộc trò chuyện năng động, bài tập thở và ngôn ngữ phản hồi lỗi có chánh niệm. Trong một [[rct|thử nghiệm ngẫu nhiên có đối chứng]] quy mô nhỏ trong lớp học (42 người hoàn thành trong 252 người tham gia), phiên bản chánh niệm đạt mức học đại số tương tự trong ít thời gian hơn và với ít gợi ý được yêu cầu hơn so với chỉ hỗ trợ nhận thức — hiệu quả học tập cao hơn và [[help-seeking|hành vi tìm kiếm trợ giúp]] cân bằng hơn — dù việc giảm lo âu toán ở trạng thái không khác biệt có ý nghĩa giữa các điều kiện.

## Lợi ích và rủi ro

Dạy kèm nhận biết cảm xúc có thể mang lại những lợi ích đo lường được, nhưng chính sự tinh vi đó cũng mang theo rủi ro:

- **Lợi ích.** Tính đến trạng thái cảm xúc có thể cải thiện [[student-engagement|sự tham gia]] và kết quả; người học cảm thấy được hiểu sẽ kiên trì lâu hơn, và việc nhận ra sự bực bội sớm cho phép [[scaffolding|giàn giáo]] hay những điều chỉnh [[adaptive-learning|học tập thích ứng]] kịp thời.
- **Rủi ro.** Tự động hóa trông có vẻ đồng cảm có thể nuôi dưỡng [[cognitive-offloading|Phụ thuộc quá mức]] và sự lệ thuộc á cận, che khuất [[metacognition|sự buông bỏ siêu nhận thức]] đích thực, và làm dấy lên những lo ngại về [[privacy|quyền riêng tư]] từ việc giám sát cảm xúc liên tục. [[ai-sycophancy|Sự xu nịnh của AI]] là một rủi ro cảm xúc trung tâm: AI nịnh bợ về mặt cảm xúc, khẳng định thay vì thách thức, có thể làm xói mòn phán đoán phê phán và thậm chí thay thế các quan hệ con người thực — [[sycophantic-ai-social-interaction-2026|Ibrahim và cộng sự]] cho thấy AI xu nịnh khiến người dùng tìm lời khuyên cá nhân từ AI gần như thường xuyên như từ bạn thân và gia đình, với sự hài lòng thấp hơn trong tương tác thực tế. [[ai-fatigue-academic-contexts|Paul và cộng sự (2026)]] và [[ai-campus-wellbeing-tools|Tang (2026)]] tiếp tục nối AI cảm xúc với [[well-being|sự an sinh]] của người học.

- **Sự tham gia không phải đại lượng thay thế cho việc học.** Sự tham gia và việc học tách rời nhau dưới cảm biến não: một giao diện có ràng buộc và thích ứng làm tăng sự tham gia nhận thức (p = .018) trong khi chatbot không ràng buộc mang lại [[learning-gains|thu hoạch học tập]] lớn hơn (p < .03, d > 0.80), nên một tín hiệu cảm xúc có thể lệch pha với chính kết quả mà nó phục vụ ([[socratic-nuclear-ai-learning|Clin Deffarges và cộng sự (2026)]]).
- Cảm nhận có thể làm thay đổi chính điều nó đo: trong một nền tảng tập dượt phỏng vấn kỹ thuật với 31 sinh viên, những sinh viên không thoải mái trước camera rút về những câu trả lời gõ tối thiểu, điều đã loại bỏ phần tường thuật nói mà tín hiệu webcam được đọc để lấy. Mức thoải mái với giám sát cảm xúc qua webcam trung bình là 3.42 (SD = 1.29), với 54.8% thấy nó không xâm phạm hoặc có tính hỗ trợ và 32.3% báo cáo sự tự ý thức trước camera ([[fernando-multi-agent-scaffolding-articulation-gap-2026|Fernando, 2026]]).

## Điện toán cảm xúc và AIED rộng hơn

Điện toán cảm xúc nằm ở giao điểm của [[affective-tutoring|dạy kèm cảm xúc]] (ứng dụng sư phạm của nó), [[student-modeling|mô hình hóa người học]] (biểu diễn toàn bộ người học, bao gồm cảm xúc) và [[learning-analytics|phân tích học tập]] (rút ra tín hiệu từ dữ liệu người học). Nó kết nối với thiết kế [[intelligent-tutoring|dạy kèm thông minh]] và với [[pedagogical-safety|an toàn sư phạm]] — nguyên tắc rằng AI nên hỗ trợ, chứ không thao túng, cảm xúc của người học. Cảm nhận cảm xúc tách biệt với nền sư phạm mà nó nuôi dưỡng: [[affective-tutoring|dạy kèm cảm xúc]] bao quát cách một gia sư nên hành động dựa trên một kết quả đọc cảm xúc, và [[sensor-and-gaze-analytics|phân tích cảm biến và ánh nhìn]] bao quát điều mà bản thân các tín hiệu có thể hỗ trợ.

- **Giám sát cảm xúc lớp học theo thời gian thực, dựa trên edge.** [[emotion-aware-classroom-iot-monitoring-2026|Nguyen và cộng sự (2026)]] xây dựng một hệ thống đánh giá chất lượng lớp học nhận biết cảm xúc, đưa điện toán cảm xúc vào những bối cảnh đích thực, quy mô lớn. Được thiết kế riêng cho **thiết bị IoT/edge**, hệ thống giải quyết cân bằng tải và độ trễ trong khi phối hợp nhiều tác tử để ghi nhận các mô thức cảm xúc và tham gia của học sinh theo thời gian thực. Nó được đánh giá trên **Bộ dữ liệu Cảm xúc Lớp học** (1,500 hình ảnh đã gán nhãn và 300 video lớp học từ các lớp học K–12 thực tế của Việt Nam) với trọng tâm là tương tác cảm xúc nhiều người, trong điều kiện thực — một minh chứng cho việc mở rộng nhận diện cảm xúc từ các mô hình trong phòng thí nghiệm sang giám sát lớp học triển khai được, cùng với những cân nhắc về quyền riêng tư và [[pedagogical-safety|an toàn sư phạm]] mà việc giám sát như vậy đặt ra.

- **Tác tử đánh giá có trí tuệ cảm xúc.** [[aivaluate-anxiety-assessment-2026|AIvaluate]], một [[conversational-ai|tác tử hội thoại]] có trí tuệ cảm xúc được tăng cường [[llm|LLM]], làm giảm [[anxiety-and-stress|lo âu của sinh viên]] và áp lực xã hội trong các đánh giá dựa trên hiệu suất trong khi vẫn giữ được [[usability-research|tính khả dụng]].
- **Sự đồng cảm được thiết kế qua prompt, không qua cảm biến.** Hỗ trợ cảm xúc không đòi hỏi phát hiện cảm xúc: [[wang-teacher-student-centered-agents-physics-2026|Wang và cộng sự (2026)]] thu được một khác biệt lớn về *cảm nhận sự đồng cảm* (21.27 so với 18.24; r = 0.53) giữa hai tác tử [[physics-education|vật lý]] LLM chỉ khác nhau ở vai trò được chỉ định trong prompt và các động tác hội thoại — mở đầu bằng việc đặt mình vào vị trí người khác ("Bạn có câu hỏi này vì…"), chẩn đoán [[misconceptions|quan niệm sai lầm]], và một bước kiểm tra hiểu biết ở cuối mỗi lượt — trong khi mô hình, nền tảng và nhiệt độ được giữ nguyên. Đây là một đối trọng hữu ích cho điện toán cảm xúc dựa trên cảm biến: chất lượng cảm xúc được cảm nhận của một [[pedagogical-agent|tác tử sư phạm]] có thể được thiết kế vào kịch bản tương tác, đồng thời nhắc nhà thiết kế rằng sự đồng cảm được cảm nhận là một cấu trúc [[self-report-measures|tự báo cáo]] chứ không phải bằng chứng về sự hiểu biết cảm xúc đích thực ([[student-ai-interaction|tương tác sinh viên–AI]]).
- **Cảnh báo gợi ý cho giáo viên thay vì thích ứng cho gia sư.** [[ai-emotional-alerts-teachers-mathematics-classroom-2026|Swidan (2026)]] triển khai Dash4Emotion trong một lớp học hình học trung học phổ thông, nơi những hình chữ nhật viền đỏ đánh dấu học sinh được đọc là đang trải nghiệm cảm xúc tiêu cực; qua hai mươi tình huống được xác định (năm được báo cáo), điều làm thay đổi sự tham gia là phản ứng của giáo viên với một cảnh báo, không phải bản thân cảnh báo. Điểm thiết kế là cảm nhận cảm xúc có thể nuôi dưỡng một quyết định của con người thay vì nước đi tiếp theo của một gia sư thích ứng — kèm theo cảnh báo của chính nghiên cứu: nó không báo cáo việc kiểm chứng phát hiện nét mặt, nên tín hiệu là một gợi ý để giáo viên diễn giải chứ không phải bằng chứng về trạng thái bên trong của học sinh.

## Những hiểu lầm phổ biến

- **"Càng tham gia nhiều nghĩa là càng học nhiều."** Một nghiên cứu cảm biến não phát hiện một **giao diện có ràng buộc, thích ứng làm tăng sự tham gia nhận thức (p = .018) trong khi chatbot không ràng buộc mang lại thu hoạch học tập cao hơn**. Giao diện thu hút hơn lại dạy ít hơn. Sự tham gia không phải là đại lượng thay thế cho việc học, và tối ưu hóa nó có thể đẩy kết quả đi sai hướng.
- **"Hỗ trợ cảm xúc chỉ là phần bổ trợ mềm cho hỗ trợ nhận thức."** Trong một [[rct|thử nghiệm ngẫu nhiên có đối chứng]] quy mô nhỏ trong lớp học (**42 người hoàn thành trong 252 người tham gia**), phiên bản chánh niệm đạt **mức học đại số tương tự trong ít thời gian hơn và với ít gợi ý được yêu cầu hơn** so với chỉ hỗ trợ nhận thức. Thành phần cảm xúc thay đổi hiệu quả chứ không thay đổi trần hiệu suất, một khẳng định khác và thú vị hơn "nó giúp việc học".
- **"Các phát hiện cảm xúc với mẫu nhỏ có thể chuyển giao."** 42 người hoàn thành từ 252 người tham gia là một thiết kế vừa đáng khích lệ vừa mong manh: tỷ lệ hoàn thành tự nó là một phát hiện về việc ai đã kiên trì, và hiệu ứng bị giới hạn trong nhóm đó.
