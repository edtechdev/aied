---
title: "Tâm lý học nhận thức (Cognitive Psychology)"
created: "2026-11-30T10:37:34-05:00"
updated: "2026-12-10T22:53:57-05:00"
type: concept
pedagogy: [cognitive-psychology, learning-theories, metacognition]
technology: [generative-ai, intelligent-tutoring, knowledge-tracing]
confidence: high
translation_of: "concepts/cognitive-psychology"
source_updated: "2026-12-04T11:30:18-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [sensor-and-gaze-analytics, student-engagement, behaviorism, constructivist, learning-theories, metacognition, cognitive-offloading, knowledge-tracing, cognitive-diagnosis, student-modeling, intelligent-tutoring, adaptive-learning, personalized-learning, item-response-theory, developmental-psychology, longitudinal-research, distributed-cognition, icap-framework, transfer-of-learning, self-regulated-learning, ai-education, learning-sciences, retrieval-spacing-interleaving]
connected_articles: [bodonhelyi-automatic-mind-wandering-detection-benchmark-2027, decreasing-digital-distraction-college-online-learning-2026, horowitz-kraus-children-chatgpt-cognitive-control-2026, savvy-student-attention-video-learning, sim-ai-summary-memory-distortion-2026, cognitive-shift-ai-education, cogtax-cognitive-taxonomy, educlaw-bench-pedagogical-llm-agents-2026, nie-personavlm-long-term-personalization-2026, ai-cognitive-partner-co-regulation-learning, ensemble-cognition-philosophy-ai-education, fang-human-ai-collaboration-patterns-instructional-design-2026, crediting-assisted-work-inflates-mastery-2026]
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Tâm lý học nhận thức / thuyết nhận thức** — nhóm các lý thuyết giải thích việc học qua những quá trình tinh thần bên trong — chú ý, tri giác, trí nhớ, lập luận và siêu nhận thức — thay vì chỉ qua hành vi quan sát được. Trong [[ai-education|AI trong giáo dục]], các giả định của thuyết nhận thức làm nền cho những đóng góp đặc trưng nhất của lĩnh vực: các hệ thống [[intelligent-tutoring|dạy kèm thông minh]] mô hình hóa kiến thức của người học, [[knowledge-tracing|truy vết kiến thức]] và [[cognitive-diagnosis|chẩn đoán nhận thức]] theo dõi điều người học biết, các thiết kế [[feedback|phản hồi]] dựa trên chẩn đoán lỗi, và toàn bộ nhóm [[student-modeling|mô hình hóa người học và giảng dạy thích ứng]]. Thuyết nhận thức là vị thế trung gian giữa [[behaviorism|thuyết hành vi]] (học tập như sự thay đổi hành vi) và [[constructivist|thuyết kiến tạo]] (học tập như việc tạo nghĩa chủ động), và là lăng kính lý thuyết gắn chặt nhất với ẩn dụ máy tính về tâm trí vốn đã làm sống động AIED thời kỳ đầu.

## Những câu hỏi cần cân nhắc

- Khi nghĩ về "học tập", bạn hình dung một sự thay đổi trong điều ai đó *làm*, hay một sự thay đổi trong điều họ *biết và có thể nhớ lại*? Sự phân biệt đó có thể thay đổi cách bạn đánh giá liệu một công cụ dạy kèm AI có thực sự hiệu quả hay không như thế nào?
- Dạy kèm bằng AI được xây trên một "ẩn dụ máy tính" — coi tâm trí như một hệ thống xử lý thông tin có những giới hạn trí nhớ. Ẩn dụ đó mạnh ở đâu, và có thể bỏ sót điều gì quan trọng về cách con người học?
- Một công cụ AI làm cho một nhiệm vụ trở nên dễ dàng: nó giải thích bước tiếp theo, giảm ma sát, và người học thể hiện rất tốt trong khi dùng nó. Đó có được tính là [[teacher-role|giảng dạy]] thành công? Bạn sẽ biết bằng cách nào liệu người học giờ có thể làm việc đó mà không cần công cụ?
- Lý thuyết Tải nhận thức phân biệt tải nội tại, tải ngoại lai và tải có ích cho việc hình thành lược đồ. Nếu bạn thiết kế một trợ lý AI, loại tải nào bạn sẽ cố ý giảm, và loại nào bạn sẽ cẩn trọng KHÔNG loại bỏ?
- Nếu người học biết mình có thể giảm tải trí nhớ và lập luận cho AI, khi nào đó là chiến lược khôn ngoan và khi nào là lối tắt lặng lẽ ngăn việc học? Điều gì quyết định khác biệt?
- Thuyết nhận thức giả định kiến thức chia được thành các thành phần và theo dõi được theo thời gian. Điều gì có thể mất đi khi ta rút gọn hiểu biết của người học thành một tập thành phần kiến thức truy vết được?

## Giới thiệu

Tâm lý học nhận thức là truyền thống lý thuyết học tập coi việc học như một sự thay đổi trong các biểu diễn tinh thần bên trong — khái niệm, lược đồ và thủ tục được giữ trong trí nhớ — thay vì như một sự thay đổi trong hành vi quan sát được. Vốn từ xử lý thông tin của nó (chú ý, mã hóa, truy xuất, trí nhớ làm việc có giới hạn) cung cấp cả ngôn ngữ chẩn đoán khó khăn học tập lẫn kiến trúc phía sau [[intelligent-tutoring|dạy kèm thông minh]] và [[knowledge-tracing|truy vết kiến thức]]: những hệ thống suy ra trạng thái bên trong của người học và thích ứng theo đó. Nó vẫn là hệ quy chiếu cho [[metacognition|siêu nhận thức]], [[desirable-difficulties|những khó khăn có ích]] và [[self-regulated-learning|học tập tự điều chỉnh]].

[[seeing-cognitive-representations-eeg-reconstruction|Su và cộng sự (2026)]] tái tạo hình ảnh từ EEG của người học trong các video khoa học và phát hiện độ trung thực của biểu diễn đi cùng hiệu năng bài kiểm tra (hệ số hồi quy 0.8481, R² = 0.79) — bằng chứng trực tiếp rằng một thước đo biểu diễn bên trong có thể chỉ báo mức mã hóa.

## Những ý tưởng cốt lõi

- **Học tập là sự thay đổi trong các biểu diễn tinh thần bên trong.** Thuyết nhận thức cho rằng học tập là tiếp thu, lưu giữ và tái tổ chức kiến thức trong trí nhớ — khái niệm, lược đồ, thủ tục — chứ không chỉ là thay đổi trong phản ứng quan sát được. Điều người học *biết và có thể nhớ lại* mới quan trọng, không chỉ điều họ làm.
- **Ẩn dụ xử lý thông tin (máy tính).** Tâm trí được coi là một hệ thống xử lý thông tin với những năng lực và điểm nghẽn — [[item-response-theory|đo lường]] năng lực tiềm ẩn, giới hạn trí nhớ làm việc, mã hóa và truy xuất — đúng là mô hình khiến dạy kèm bằng AI (chương trình mô hình hóa và thích ứng với nhận thức người học) trở thành ăn khớp tự nhiên.
- **Chú ý và trí nhớ có giới hạn.** Trí nhớ làm việc có năng lực hạn chế; việc học bền vững đòi hỏi mã hóa vào trí nhớ dài hạn qua luyện tập nhắc lại, khai triển và [[retrieval-spacing-interleaving|luyện tập truy xuất]]. Nó kết nối thuyết nhận thức với [[research-methods-aied|nghiên cứu]] về [[cognitive-offloading|giảm tải nhận thức]] (ủy thác trí nhớ/xử lý cho công cụ bên ngoài) và với "khoảng cách hiệu năng–học tập" khi AI bỏ qua truy xuất và luyện tập.
- **Siêu nhận thức điều tiết nhận thức.** [[metacognition]] — giám sát và kiểm soát tư duy của chính mình — là cấu trúc thuần nhận thức, giải thích vì sao người học hiệu chỉnh khi nào nên dựa vào AI lại quan trọng cho việc học (xem [[cognitive-offloading|giảm tải nhận thức]] và [[self-regulated-learning|học tập tự điều chỉnh]]).
- **Kiến thức có thể phân tách và truy vết.** AIED theo thuyết nhận thức giả định kiến thức của người học có thể được biểu diễn thành các thành phần và được theo dõi theo thời gian — nền tảng của [[knowledge-tracing|truy vết kiến thức]], [[cognitive-diagnosis|chẩn đoán nhận thức]] và [[item-response-theory|lý thuyết đáp ứng mục]]. Tính truy vết cũng là một quy tắc tính điểm. Bốn quy tắc cập nhật [[knowledge-tracing|truy vết kiến thức]] chạy trên cùng các chuỗi sự kiện ASSISTments: việc ghi công cho bất kỳ lần hoàn thành nào có trợ giúp tuyên bố 93.9% các cặp sinh viên–kỹ năng đã thành thạo, so với 72.8% khi các dòng có trợ giúp được đọc là những lần thử đầu tiên thất bại. Các cặp mà quy tắc dễ dãi tuyên bố sớm về sau đạt độ chính xác không có trợ giúp 0.709, so với 0.857 ở những nơi các quy tắc đồng thuận ([[crediting-assisted-work-inflates-mastery-2026|Srivastava, 2026]]). Mô hình chỉ theo dõi được điều mà quy tắc bằng chứng cho phép nó đếm.

## Thuyết nhận thức và AI trong giáo dục

### Dòng dõi nhận thức của AIED

Có thể nói thuyết nhận thức là lý thuyết chịu trách nhiệm nhất cho việc AI trong giáo dục tồn tại. Các gia sư nhận thức thời kỳ đầu (ví dụ: các gia sư dựa trên ACT-R của Anderson) [[embodied-learning|hiện thân]] cho giả định rằng việc học có thể được mô hình hóa như các luật sản xuất và rằng một hệ thống có thể truy vết những luật nào người học đã thành thạo. Điều này tạo ra kiến trúc kinh điển vẫn còn định hình lĩnh vực: một mô hình miền, một [[student-modeling|mô hình người học]] theo dõi trạng thái kiến thức của người học, và một mô hình [[pedagogy|sư phạm]] thích ứng việc giảng dạy — tất cả đều có gốc nhận thức. [[knowledge-tracing|Truy vết kiến thức]] hiện đại (Bayes, học sâu và dựa trên IRT) và [[cognitive-diagnosis|chẩn đoán nhận thức]] tiếp tục truyền thống này. Cùng giả định đó làm nền cho [[intelligent-tutoring|dạy kèm thông minh]], [[adaptive-learning|học tập thích ứng]] và [[personalized-learning|học tập cá nhân hóa]], vốn được nhóm dưới ô [[student-modeling|Mô hình hóa Người học và Giảng dạy Thích ứng]].

### Tải nhận thức và thiết kế giảng dạy

Lý thuyết Tải nhận thức (CLT) là khuôn khổ nhận thức được áp dụng rộng nhất trong [[learning-design|thiết kế giảng dạy]]: nó phân biệt tải nội tại (độ phức tạp của nhiệm vụ), tải ngoại lai (ma sát trong cách trình bày) và tải có ích cho việc hình thành lược đồ (nỗ lực xây dựng lược đồ). AI được thiết kế tốt nên giảm tải ngoại lai trong khi bảo tồn xử lý có ích cho lược đồ; AI được tích hợp kém làm giảm cả ba, để lại những nhiệm vụ đã hoàn thành mà việc học trống rỗng. Cách định khung theo trí nhớ làm việc của CLT cũng là trung tâm trong các tranh luận về [[cognitive-offloading|giảm tải nhận thức]] — liệu AI làm giảm tải ngoại lai có hại hay cắt ngang xử lý có ích vốn tạo ra việc học.

Tải theo dõi cách nỗ lực được tổ chức, không phải nỗ lực đã tiêu bao nhiêu: trong 67 giáo viên trước khi vào nghề thiết kế kế hoạch bài học với GenAI, nhóm chất lượng cao hơn không khác biệt về nỗ lực tự báo cáo (2.85 so với 3.26) nhưng báo cáo nhu cầu tinh thần thấp hơn (3.09 so với 4.03) và mức bực bội thấp hơn (2.12 so với 3.82) ([[fang-human-ai-collaboration-patterns-instructional-design-2026|Fang và cộng sự (2026)]]).

Lý thuyết Nhận thức về Học tập Đa phương tiện của Mayer (CTML) áp dụng cùng các giả định về trí nhớ làm việc cho chính các tài liệu, và các khuyến nghị của nó rất cụ thể: người học tiếp thu tốt hơn từ lời và hình cùng nhau so với chỉ từ lời; khi vật liệu ngoại lai được loại trừ; khi một bài học được chia đoạn và để người học tự điều nhịp thay vì trình bày như một đơn vị liên tục; khi lời và hình tương ứng xuất hiện gần nhau và cùng lúc; và khi lời thuyết minh mang tính hội thoại và bằng một giọng người thân thiện thay vì trang trọng hay do máy tạo.

### Chú ý: được đo liên tục, hiếm khi được định nghĩa

Thuyết nhận thức đặt chú ý vào nhóm quá trình cốt lõi rồi để thuật ngữ lỏng lẻo, và văn liệu giáo dục AI kế thừa sự lỏng lẻo đó. Ở đây nó chỉ ba thứ khác nhau: ánh mắt hướng về đâu, tâm trí có ở lại với nhiệm vụ không, và nhiệm vụ đòi bao nhiêu nỗ lực kiểm soát. Mỗi thứ có phép đo riêng; gộp chúng lại khiến các con số độ chính xác không so sánh được giữa các bài báo.

Phát hiện tâm trí lang thang cho thấy cái giá của sự lỏng lẻo đó. Bodonhelyi và cộng sự xem xét 60 nghiên cứu rồi chạy lại 14 bộ dữ liệu dưới một giao thức không phụ thuộc cá nhân: AUC trung bình giảm từ 87.6% như báo cáo xuống 59.1% khi mô hình kiểm định trên người học chưa từng thấy ([[bodonhelyi-automatic-mind-wandering-detection-benchmark-2027|Bodonhelyi và cộng sự, 2027]]). Mọi phương thức đều trên mức ngẫu nhiên và không phương thức nào vượt xa, đó là hiện trạng trung thực của việc [[sensor-and-gaze-analytics|cảm nhận chú ý]] trong lớp học.

Chú ý cũng là kết quả bị cho là bị việc dùng AI làm suy giảm, và bằng chứng tách theo cơ chế. Trong 530 sinh viên đại học, những chiến lược đi cùng với ít xao nhãng kỹ thuật số hơn là chiến lược tự điều chỉnh — đặt mục tiêu, cấu trúc môi trường, quản lý thời gian — chứ không phải ý chí ([[decreasing-digital-distraction-college-online-learning-2026|Shi và cộng sự, 2026]]). Mười ba trẻ sáu đến bảy tuổi và mười sáu người lớn có cùng cuộc trò chuyện năm phút với ChatGPT trong máy quét; người lớn cho thấy kết nối trong mạng mạnh hơn ở mạng trước trán - đỉnh (F(1,27) = 8.77, P = 0.006) và mạng nổi bật (F(1,27) = 5.65, P = 0.025), trẻ em thì không ([[horowitz-kraus-children-chatgpt-cognitive-control-2026|Horowitz-Kraus và cộng sự, 2026]]). Đó là khác biệt phát triển nhỏ trong một nhiệm vụ, không phải phán quyết về khoảng chú ý.

Với thực tiễn, sự phân biệt này quan trọng: công cụ báo cáo "chú ý" thường chỉ báo cáo ánh mắt hoặc bộ phân loại lệch nhiệm vụ, và cả hai đều không cho phép khẳng định người học đang tham gia hay đang học. Xem [[student-engagement|sự tham gia của sinh viên]] về phía kết quả.

### Thuyết nhận thức so với thuyết hành vi và thuyết kiến tạo

- **So với [[behaviorism|thuyết hành vi]]:** Thuyết hành vi giải thích việc học như sự thay đổi hành vi quan sát được qua củng cố và luyện tập lặp lại; thuyết nhận thức khẳng định các biểu diễn bên trong và truy vết các trạng thái tinh thần. Thực tiễn AI thường cho thấy một khoảng cách "kiến tạo trên danh nghĩa, hành vi trong thực tế", nhưng các thiết kế nhận thức (mô hình hóa người học, truy vết kiến thức) khác với việc luyện tập và phản hồi thuần hành vi ở chỗ chúng *biểu diễn và thích ứng với kiến thức được suy ra của người học* thay vì chỉ củng cố các phản ứng.
- **So với [[constructivist|thuyết kiến tạo]]:** Thuyết kiến tạo cho rằng [[learners|người học]] chủ động kiến tạo nghĩa qua kinh nghiệm; thuyết nhận thức nhấn mạnh việc mã hóa chính xác (thường là đã được cấu trúc sẵn) kiến thức và kỹ năng. Dòng dõi nhận thức của AIED (các miền có cấu trúc, các thành phần kiến thức tường minh) đôi khi bị những người theo thuyết kiến tạo phê phán là quá hành vi hay quá thiên về truyền thụ, trong khi thuyết nhận thức đáp lại rằng chính việc biểu diễn và truy vết kiến thức mới cho phép giảng dạy thích ứng một cách thực chất.
- **So với [[learning-sciences|khoa học học tập]]:** Thuyết nhận thức cung cấp những cơ chế mà lĩnh vực đó thiết kế dựa vào — trí nhớ làm việc, mã hóa, truy xuất, các thành phần kiến thức có thể phân tách — nhưng tự nó không định hướng thiết kế. Nó giải thích việc học diễn ra như thế nào; khoa học học tập hỏi cách xây dựng những môi trường trong đó việc học diễn ra và đưa các thiết kế đó vào kiểm chứng thực nghiệm.

### Căng thẳng thời đại AI: ranh giới của thuyết nhận thức đang chịu áp lực

[[generative-ai|AI sinh tạo]] vừa mở rộng vừa thách thức thuyết nhận thức. Nó mở rộng bằng cách làm cho các biểu diễn kiến thức mạnh hơn (LLM như những cỗ máy kiến thức có thể được truy vết qua [[knowledge-tracing|truy vết kiến thức]] và thích ứng qua [[student-modeling|mô hình hóa người học]]). Nó thách thức bằng cách làm phức tạp câu hỏi nhận thức "ở đâu": khi AI thực hiện lập luận, trí nhớ và cả những chức năng giống siêu nhận thức, giả định của thuyết nhận thức rằng học tập là xử lý bên trong tâm trí cá nhân trở nên bất ổn — như [[distributed-cognition|nhận thức phân tán]], [[ai-cognitive-partner-co-regulation-learning|đồng điều tiết]] và các cách định khung hậu nhân văn lập luận rằng nhận thức có thể phân tán qua các hệ thống người và máy. Tuy vậy câu hỏi nhận thức vẫn là câu hỏi trung tâm của lĩnh vực: *người học có nội hóa kiến thức, hay công cụ giữ lấy nó?* Đây là câu hỏi về giảm tải nhận thức và khoảng cách hiệu năng–học tập ở dạng thuần khiết nhất.

Một thực nghiệm năm 2026 cho phía trí nhớ của ranh giới đó một chế độ thất bại cụ thể. Chỉ 44.8% trong 328 người trưởng thành đọc một bản tóm tắt AI gây nhầm lẫn về sau nhận diện đúng một chi tiết trong video, so với 83.6% ở những người đọc một bản tóm tắt nhất quán. Nhãn AI hay con người không tạo ra khác biệt, và niềm tin tự báo cáo vào AI cũng vậy ([[sim-ai-summary-memory-distortion-2026|Sim, Eiger & Kohno, 2026]]). Đó là trí nhớ về nguồn chứ không phải việc học trên lớp, nhưng một bản tóm tắt trôi chảy có thể ghi đè ghi nhận của người học về nguồn, điều quan trọng cho việc học và đánh giá.

## Hàm ý cho thiết kế và nghiên cứu

1. **Thiết kế cho sự nội hóa, không chỉ cho hiệu năng.** AIED theo thuyết nhận thức nên được đánh giá theo việc người học có truy xuất và áp dụng được kiến thức *khi không có* công cụ hay không — không theo hiệu năng có trợ giúp. Đây là [[ai-misuse-learning-harm|khoảng cách hiệu năng–học tập]] và là lý do để đo [[transfer-of-learning|chuyển giao]] khi không có trợ giúp.
2. **Biểu diễn người học, đừng chỉ phản hồi.** Gắn [[student-modeling|mô hình hóa người học]] và [[knowledge-tracing|truy vết kiến thức]] có cấu trúc vào đối thoại AI để hệ thống thích ứng với kiến thức được suy ra thay vì phản hồi trôi chảy nhưng mù quáng.([[educlaw-bench-pedagogical-llm-agents-2026|Lee và cộng sự, 2026]])
3. **Tôn trọng giới hạn trí nhớ làm việc.** Áp dụng Lý thuyết Tải nhận thức cho UX AI: giảm tải ngoại lai (ma sát, giao diện quá tải), bảo tồn xử lý có ích ([[desirable-difficulties|vất vả có ích]], luyện tập truy xuất) thay vì giảm thiểu mọi đòi hỏi nhận thức.
4. **Hiệu chỉnh siêu nhận thức.** Vì [[metacognition|siêu nhận thức]] chi phối khi nào người học chọn giảm tải, dạy sự hiệu chỉnh (biết mình thực sự làm được gì khi không có trợ giúp) là câu trả lời của thuyết nhận thức cho sự phụ thuộc quá mức (xem [[cognitive-offloading|giảm tải nhận thức]]).

Phát triển là câu hỏi riêng: các cơ chế này được coi là ổn định, trong khi [[developmental-psychology|tâm lý học phát triển]] hỏi chúng thay đổi theo tuổi như thế nào và điều đó có nghĩa gì cho việc dùng AI theo nhóm tuổi.

## Những hiểu lầm phổ biến

- **"Biểu diễn tinh thần là không quan sát được, nên các khẳng định nhận thức về học tập chỉ là giả định."** Tái tạo hình ảnh từ **EEG** của người học trong video khoa học phát hiện **độ trung thực của biểu diễn đi cùng hiệu năng bài kiểm tra** (hệ số hồi quy **0.8481, R² = 0.79**). Tiền đề nhận thức về biểu diễn bên trong đo được, và phép đo đó dự báo kết cục.
- **"R² cao nghĩa là biểu diễn giải thích được việc học."** R² = 0.79 là liên hệ mạnh giữa độ trung thực và hiệu năng trên cùng tài liệu. Nó không xác lập rằng nâng độ trung thực sẽ nâng hiệu năng — mà đó mới là khẳng định can thiệp.
- **"Các thành phần kiến thức chỉ là một hư cấu mô hình hóa tiện lợi."** Tính phân tách chính là điều khiến [[knowledge-tracing|truy vết kiến thức]] và [[cognitive-diagnosis|chẩn đoán nhận thức]] khả thi, và các phương pháp hiệu quả đến mức giả định đó đúng. Coi đó là hư cấu sẽ vứt bỏ lý do các phương pháp tạo ra ước lượng dùng được — còn coi đó là sự thật lại phóng đại điều một mô hình đã khớp nói về một tâm trí.
