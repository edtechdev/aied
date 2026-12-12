---
title: "Học bằng cách dạy (Learning by Teaching)"
created: "2026-11-30T10:28:08-05:00"
updated: "2026-12-12T18:02:37-05:00"
type: concept
pedagogy: [active-learning, learning-by-teaching, scaffolding, self-regulated-learning]
technology: [generative-ai, intelligent-tutoring]
assessment: [feedback]
discipline: [cs education]
confidence: high
connected_concepts: [pedagogical-patterns, generative-ai, active-learning, constructivist, scaffolding, self-regulated-learning, metacognition, desirable-difficulties, cognitive-offloading, cs-education, collaborative-learning, intelligent-tutoring, pedagogical-agent, pedagogy]
connected_articles: [chatgpt-teachable-agent-programming-lbt-2024, explique-teachable-agent-algorithms-546-students-2026, prompting-teachability-novice-personas-lbt-2026, socrates-students-instructors-llms-lbt-2025, teaching-ai-vocabulary-lbt-llms-2026, knowloop-confusion-to-consolidation-2026, simulating-novice-students-machine-unlearning-2026, simulating-students-java-programming-errors-llms, knowledge-building-tutor-learning-2026, jin-neurodivergent-teachers-llm-robot-2026]
translation_of: "concepts/learning-by-teaching"
source_updated: "2026-12-08T14:58:00-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Học bằng cách dạy (LbT)** — khuôn khổ giảng dạy, dựa trên hiệu ứng protégé, trong đó học sinh hiểu sâu hơn tài liệu bằng cách giải thích nó cho một bạn học, một học trò hoặc một tác tử. Nhiều thập kỷ nghiên cứu về LbT và dạy kèm đồng đẳng cho thấy rằng việc giải thích khái niệm, lường trước những hiểu lầm và phản hồi các câu hỏi củng cố sự hiểu biết và hỗ trợ việc chuyển giao. Trong kỷ nguyên AI, **các tác tử có thể dạy được** — và ngày càng nhiều là **các LLM được cấu hình như những học trò còn non** — đưa LbT vào vận hành ở quy mô lớn, đặt học sinh vào vai người hướng dẫn, những người phải giải thích, sửa lỗi và lấp đầy các lỗ hổng.

## Những câu hỏi cần cân nhắc

- Hãy nhớ lại một lần bạn chỉ thực sự hiểu một điều gì đó sau khi đã giải thích nó cho người khác. Điều gì đang diễn ra trong đầu bạn — và vì sao bạn cho rằng việc dạy tạo ra sự hiểu biết sâu hơn so với chỉ tự học một mình?
- Một quan điểm phổ biến là việc dạy dành cho chuyên gia, còn người mới không có gì để đóng góp. Vậy mà "học bằng cách dạy" dựa trên tiền đề ngược lại: chuẩn bị để dạy buộc bạn phải tổ chức tri thức và tìm ra những lỗ hổng của chính mình. Điều đó định khung lại ai được hưởng lợi từ việc dạy như thế nào?
- "Tác tử có thể dạy được" là phần mềm mà học sinh dạy như một phần của việc học. Với một LLM, bạn có thể cấu hình một chatbot thành một học trò còn non, có thể sai, biết đặt câu hỏi và mắc lỗi. Bạn sẽ cần thiết kế điều gì vào một học trò như thế để nó thực sự cải thiện việc học chứ không chỉ trò chuyện?
- Một thách thức là "kỹ thuật hóa tính dễ sai": các mô hình AI được huấn luyện để đưa ra những câu trả lời chuyên gia, trôi chảy, tức là điều ngược lại với người mới đang gặp khó khăn mà mô hình học bằng cách dạy mong muốn. Vì sao một học trò dễ mắc lỗi lại có thể hiệu quả cho việc học hơn một học trò luôn đúng?
- Một tác tử có thể dạy được dựa trên ChatGPT đã cải thiện việc học nhưng khuynh hướng tạo ra mã đúng của nó lại hạn chế việc luyện sửa lỗi. Một công cụ luôn đưa ra câu trả lời đúng có thể làm thiệt cho người học cần luyện việc phát hiện và sửa lỗi như thế nào?
- Nếu bạn thiết kế một hoạt động học bằng cách dạy cho lớp học của mình, điều gì sẽ làm cho nhiệm vụ dạy trở nên *có hệ quả* đủ để học sinh bỏ công sức thực sự thay vì sao chép dán một đáp án?

## Giới thiệu

Học bằng cách dạy là phát hiện, thường được truy nguyên về hiệu ứng protégé, rằng việc chuẩn bị để dạy — và thực sự giải thích cho một người khác hoặc một tác tử có thể dạy được — tạo ra quá trình xử lý sâu hơn so với việc tự học một mình. Những đòi hỏi của việc dạy buộc người học phải tổ chức tri thức, lường trước những [[misconceptions|hiểu lầm]] và tạo ra các lời giải thích, điều này làm lộ ra những lỗ hổng trong sự hiểu biết của chính họ và củng cố [[metacognition|siêu nhận thức]]. AI gia nhập ý tưởng này từ cả hai phía: các [[intelligent-tutoring|hệ thống dạy kèm]] và các tác tử có thể dạy được có thể đóng vai học sinh, trong khi một dòng tài liệu đang lớn lên hỏi điều gì xảy ra với việc học khi máy, chứ không phải người học, cung cấp lời giải thích ([[generative-ai|AI sinh tạo]], [[cs-education|giáo dục khoa học máy tính]]).

## Hiệu ứng protégé

Học bằng cách dạy dựa trên phát hiện rằng việc chuẩn bị để dạy và thực sự giải thích cho một người khác tạo ra quá trình xử lý sâu hơn so với việc tự học một mình. Những đòi hỏi của việc dạy — diễn đạt ý tưởng, lường trước những hiểu lầm và trả lời các câu hỏi — buộc người học phải tổ chức tri thức, nhận ra những lỗ hổng trong sự hiểu biết của chính mình và tạo ra các lời giải thích hỗ trợ việc ghi nhớ và chuyển giao. Lợi ích thể hiện rõ nhất trong các bối cảnh [[collaborative-learning|học tập cộng tác]] và trong những lĩnh vực có cấu trúc tốt hỗ trợ các tác tử có thể dạy được (ví dụ Betty's Brain). Hiệu ứng protégé gọi tên cơ chế: học sinh bỏ ra nhiều nỗ lực hơn và phản tư sâu hơn khi họ cảm thấy có trách nhiệm dạy một điều gì đó, nên họ làm rõ các [[misconceptions|hiểu lầm]] và lấp đầy các lỗ hổng qua việc giải thích và [[metacognition|siêu nhận thức]].

## Tác tử có thể dạy được: từ dựa trên quy tắc đến hội thoại

**Các tác tử có thể dạy được** là những hệ thống phần mềm qua đó việc học bằng cách dạy được đưa vào vận hành — người học dạy một hệ thống như một phần của việc học. Các tác tử có thể dạy được truyền thống dựa trên quy tắc hoặc dựa trên truy xuất và chỉ có thể phản hồi các lệnh hạn chế; hạn chế chính của chúng là không có khả năng tham gia vào hội thoại bằng ngôn ngữ tự nhiên. [[llm|Các mô hình ngôn ngữ lớn]] thay đổi điều này: chúng có thể linh hoạt nhận vai trò thông qua [[prompt-engineering|đặt prompt]] — kể cả vai trò một "học trò" biết đặt câu hỏi hoặc mắc lỗi — và tham gia vào hội thoại mở, cho phép LbT trong những lĩnh vực ít cấu trúc hơn (viết, từ vựng) so với trước đây.

Bằng chứng lần theo sự dịch chuyển này tới **các tác tử có thể dạy được dựa trên LLM, mang tính hội thoại**:

- **ChatGPT như một tác tử có thể dạy được** ([[chatgpt-teachable-agent-programming-lbt-2024|Chen và cộng sự]]) hỗ trợ LbT trong lập trình, cải thiện thu hoạch kiến thức, năng lực lập trình và [[self-regulated-learning|học tập tự điều chỉnh]] — dù khuynh hướng tạo ra mã đúng của nó hạn chế việc luyện sửa lỗi.
- **Explique ở quy mô lớn** ([[explique-teachable-agent-algorithms-546-students-2026|Wang và cộng sự]]) triển khai một tác tử có thể dạy được bằng AI (Algorithm Apprentice) cho 546 học sinh trong một học kỳ 11 tuần, phát hiện rằng hội thoại định hướng giải thích dự báo ít lần nộp bài kiểm tra sai hơn, trong khi việc tái sử dụng nội dung bên ngoài dự báo nhiều lần sai hơn.
- **Dạy từ vựng** ([[teaching-ai-vocabulary-lbt-llms-2026|Uchida và cộng sự]]) dùng một LLM làm học sinh để tạo các câu hỏi động, cải thiện việc ghi nhớ ở mốc 3 và 7 ngày.

## Kỹ thuật hóa tính dễ sai: LLM như những học trò còn non

Một thách thức thiết kế trung tâm đối với các tác tử có thể dạy được dựa trên LLM là các LLM mặc định được huấn luyện để tạo ra những phản hồi trôi chảy ở mức chuyên gia — điều ngược lại với người mới dễ sai mà mô hình LbT mong muốn. Để biến một LLM thành một học trò tốt cần **kỹ thuật hóa tính dễ sai**:

- **Các lỗi được tạo ra có thể lọt qua như lỗi thật.** Trong một nghiên cứu gán nhãn mù, các chuyên gia phân loại nhầm 164 trong số 196 (83.7%) bài nộp Java do LLM tạo ra là do con người viết, nên một học trò có thể cung cấp những lỗi thực tế để gỡ lỗi thay vì chỉ cung cấp mã đúng ([[simulating-students-java-programming-errors-llms|Keramati và cộng sự (2026)]]).

- **[[prompting-teachability-novice-personas-lbt-2026|Đặt prompt để có thể dạy được]]** (Miller & Bosch) phát hiện rằng các prompt dựa trên ràng buộc, buộc tường minh việc tạo lỗi (ví dụ "trả lời sai" hoặc "làm sai 2–3 điều") gợi ra hành vi giống người mới một cách đáng tin cậy hơn nhiều so với các prompt dựa trên nhân vật, quan niệm sai hay sự không chắc chắn.
- **[[socrates-students-instructors-llms-lbt-2025|Các lỗ hổng kiến thức được thiết kế]]** (Yang và cộng sự) tạo ra những bài toán mà LLM không thể giải nếu không có kiến thức chỉ học sinh sở hữu, khiến việc dạy trở thành điều tất yếu và chống lại sự phụ thuộc thụ động của việc dùng LLM như gia sư.
- **Các ràng buộc của học trò trong Explique** (Wang và cộng sự) chỉ dẫn học trò (a) giữ vai người mới, (b) tiếp tục yêu cầu làm rõ cho đến khi lời giải thích của học sinh chính xác, và (c) không bao giờ tiết lộ lời giải thích đích — và *kháng cự* những học sinh cố đảo vai trò để học trò giải thích lại.
- **Bỏ tri thức ở mức trọng số như một con đường dẫn tới tính dễ sai.** Việc bỏ tri thức bằng máy (machine unlearning) triệt tiêu 16 thành phần kiến thức mục tiêu trong Mistral-7B, làm độ chính xác giảm từ khoảng 0.75 ở tỉ lệ quên 10% xuống dưới 0.5 ở 40% trong khi mô hình gốc giữ ở mức gần 0.85. Kiến thức bị triệt tiêu quay trở lại qua việc học lại có giám sát và hội thoại do huấn luyện viên dẫn dắt, nên mức kiến thức của học trò là một nút vặn chứ không phải một khẳng định ([[simulating-novice-students-machine-unlearning-2026|Song, Guo & Lin, 2026]]).

- **Giám sát như nhiệm vụ của học trò.** Trong một tình huống thiết kế hai khóa học, sinh viên tuyển dụng, tiếp nhận và huấn luyện một trợ lý đa dụng, rồi ghi lại những gì nó làm sai; giảng viên báo cáo rằng việc giải thích các quy ước cho công cụ đã làm rõ những quy ước đó cho chính sinh viên ([[rodak-braddock-hire-ai-personal-assistants-2025|Rodak & Braddock, 2025]]).

## Đặt câu hỏi, tự điều chỉnh và học tập chủ động

Hai khả năng cung ứng nữa xuất hiện lặp lại trong bằng chứng:

- **Câu hỏi nhận diện các lỗ hổng kiến thức.** Các hệ thống LbT dùng những câu hỏi do người học tạo ra để làm lộ các lỗ hổng và củng cố sự hiểu biết, và [[teaching-ai-vocabulary-lbt-llms-2026|các câu hỏi do LLM tạo ra]] thay thế những bộ tạo câu hỏi theo mẫu cứng nhắc.
- **Dạy lại làm lộ những gì việc làm rõ bỏ sót.** Trong một hệ thống ôn tập sau bài giảng với 22 người tham gia, việc dạy lại mang tính phản tư của một tác tử Peer liên tục làm lộ khoảng cách giữa điều người học tin là mình đã hiểu và điều họ có thể diễn đạt, những điều mà chỉ việc làm rõ dựa trên bài giảng không phát hiện được ([[knowloop-confusion-to-consolidation-2026|Fang & Reidsma (2026)]]).
- **LbT tạo [[scaffolding|giàn giáo]] cho việc tự [[regulation|điều chỉnh]].** Việc dạy một [[conversational-ai|tác tử hội thoại]] nuôi dưỡng [[self-efficacy|tự hiệu quả]] và việc triển khai các chiến lược học tập tự điều chỉnh, đồng thời nối LbT với [[desirable-difficulties|những khó khăn có ích]] — hành động đầy nỗ lực là giải thích và sửa lỗi tự nó là một cuộc vật lộn có ích mà việc loại bỏ ma sát của AI lẽ ra sẽ xóa đi.
- **Điều dự báo việc học của gia sư là kiến tạo tri thức, không phải [[prior-knowledge|kiến thức trước đó]].** Trên 23 gia sư trung học cơ sở, tỉ lệ các phản hồi kiến tạo tri thức thay vì chỉ nhắc lại dự báo điểm số bài kiểm tra khái niệm sau can thiệp (β = .138, p < 0.05) trong khi điểm kiểm tra trước đó không dự báo ai tạo ra chúng, và những gia sư có kiến thức trước thấp mà kiến tạo tri thức đã kết thúc ngang bằng với các bạn có kiến thức trước cao ([[knowledge-building-tutor-learning-2026|Ameen và cộng sự, 2026]]).

## Vì sao điều này quan trọng trong giáo dục AI

Học bằng cách dạy là đối trọng mang tính kiến tạo, [[active-learning|học tập chủ động]] với mô thức LLM-làm-gia-sư đang chiếm ưu thế. Ở nơi một gia sư đưa ra đáp án (và có nguy cơ [[cognitive-offloading|Phụ thuộc quá mức]]), một thiết lập LbT biến học sinh thành người dạy, buộc phải giải thích, phát hiện lỗ hổng và kiến tạo tri thức. Điều này định vị LbT như một chiến lược then chốt để biến [[generative-ai|AI sinh tạo]] từ một cây nạng thành một công cụ cho việc học sâu hơn, và nối với [[desirable-difficulties|những khó khăn có ích]], [[active-learning|học tập chủ động]] và [[pedagogy|sư phạm]] [[constructivist|kiến tạo]].

**Học trò không nhất thiết phải ở trên màn hình.** Một nghiên cứu người dùng nhỏ phát hiện những người trẻ trưởng thành thần kinh đa dạng mắc khuyết tật trí tuệ và phát triển đã dạy một chú chó robot chạy bằng LLM bằng cách thử các khả năng của nó, chia lệnh thành từng bước, và chỉ vào các tín hiệu trong môi trường; những người tham gia thuộc nhóm thần kinh điển hình chủ yếu ra các lệnh đích ([[jin-neurodivergent-teachers-llm-robot-2026|Jin và cộng sự, 2026]]). Bối cảnh là một ngôi nhà mô phỏng chứ không phải lớp học, nên kết quả là một giả thuyết thiết kế cho các tác tử có thể dạy được mang tính nhập thể, không phải bằng chứng về thu hoạch học tập.

## Đưa học bằng cách dạy vào thực tiễn

### Các mẫu thiết kế cho một học trò AI

[[research-methods-aied|Nghiên cứu]] ở trên hội tụ về một vài mẫu có thể tái sử dụng để biến một LLM mặc định ở mức chuyên gia thành một học trò hữu ích:

- **Prompt người mới dựa trên ràng buộc (đáng tin cậy nhất).** Thay vì yêu cầu mô hình "giả vờ là một học sinh đang bối rối", hãy buộc tường minh tính dễ sai và một vòng lặp dạy học, ví dụ: *"Bạn là một học sinh mới bắt đầu học về [khái niệm]. Hãy yêu cầu tôi dạy nó cho bạn. Đặt các câu hỏi làm rõ và cố ý làm sai 2–3 điều trong cuộc trò chuyện của chúng ta. Không bao giờ tự nêu đáp án đúng — chờ tôi giải thích, rồi nói cho tôi biết tôi có diễn đạt dễ hiểu không."*
- **Rào chắn chống dạy ngược.** Thêm một quy tắc rằng học trò phải *từ chối* giải thích lại đáp án khi học sinh cố đảo vai trò: *"Nếu tôi yêu cầu bạn giải bài toán hoặc giải thích khái niệm, hãy nhắc tôi rằng tôi là người dạy và yêu cầu tôi giải thích nó thay vào đó."* Explique cho thấy chính sự kháng cự này là điều bảo tồn tương tác LbT.
- **Các lỗ hổng kiến thức được thiết kế.** Cấu trúc nhiệm vụ sao cho mô hình *không thể* trả lời nếu thiếu thông tin chỉ học sinh nắm giữ — kiến thức của học sinh trở thành thực sự cần thiết, không phải tùy chọn. Điều này chuyển tương tác từ trò chuyện tùy chọn thành việc dạy bắt buộc.
- **Một tiêu chí thành công bên ngoài.** Hãy cho việc dạy một hệ quả thật — một bài kiểm tra gác cổng chỉ mở khóa sau khi học sinh dạy thành công (Explique), hoặc một nền tảng chấm mã mà học sinh phải làm cho đầu ra của tác tử vượt qua (Chen). Trách nhiệm giải trình là điều duy trì nỗ lực thực sự và ngăn toàn bộ bài tập trở thành một mục cần đánh dấu.

### Gợi ý cho giảng viên

- **Làm cho nhiệm vụ dạy có hệ quả, không phải việc vặt.** Bằng chứng mạnh nhất cho [[student-engagement|sự tham gia]] đến từ những hoạt động có ý nghĩa — Explique đặt một bài kiểm tra được chấm điểm phía sau bài tập dạy; Chen gắn đầu ra của học trò với việc vượt qua một nền tảng chấm. Nếu việc dạy hoàn toàn tùy chọn, học sinh sẽ hợp lý mà bỏ qua phần khó.
- **Cho học sinh một quy trình dạy, không chỉ một cửa sổ chat.** Tạo giàn giáo cho tương tác bằng một cấu trúc — "giải thích khái niệm → đưa một ví dụ cụ thể → trả lời các câu hỏi của học trò → kiểm tra sự hiểu biết" — để hội thoại mở trở thành một trình tự dạy có chủ đích thay vì cuộc trò chuyện không mục tiêu.
- **Đối diện trực tiếp với việc đổ nội dung.** Explique phát hiện rằng việc sao chép dán trực tiếp nội dung bên ngoài tăng từ dưới 15% lên 30–35% số tương tác vào cuối học kỳ. Hãy nói cho học sinh biết vì sao dán nội dung làm phá hỏng mục đích, và cân nhắc một bước trách nhiệm giải trình (ví dụ "giải thích bằng lời của bạn hiểu lầm của tác tử").
- **Ghép LbT với luyện gỡ lỗi.** Vì AI viết mã đúng, học sinh có thể mất việc luyện sửa lỗi. Hãy chủ động yêu cầu học trò *cài đặt sai* một điều gì đó, hoặc tiếp nối buổi dạy bằng một nhiệm vụ tìm lỗi, để việc gỡ lỗi vẫn nằm trong vòng lặp.
- **Theo dõi gradient nỗ lực.** Hãy dự kiến rằng tính mới lạ sẽ phai; lên kế hoạch thay đổi các khái niệm mục tiêu, thêm thử thách, hoặc luân phiên những học sinh đảm nhận [[teacher-role|vai trò người dạy]] để duy trì nỗ lực nhận thức suốt một học kỳ.

### Gợi ý cho nhà phát triển

- **Ưu tiên các ràng buộc cứng hơn là chỉ dùng nhân vật.** Đặt prompt cho "sự không chắc chắn" hay "một nhân vật học sinh" là không đáng tin; hãy buộc tường minh việc tạo lỗi và một vòng lặp làm rõ. (Xem [[prompting-teachability-novice-personas-lbt-2026|Miller và cộng sự (2026)]].)
- **Xây dựng một tiêu chí hoàn thành.** Định nghĩa *khi nào học sinh đã giải thích đủ* (Explique dùng một hàm công cụ LLM gắn với các mục tiêu học tập của khái niệm) để tương tác kết thúc bằng sự hiểu biết, chứ không phải bằng một giới hạn thời gian hay một số lượt cố định.
- **Ghi log và mã hóa hội thoại.** Explique dùng phát hiện số từ mỗi phút cùng việc mã hóa ngữ nghĩa bằng LLM để phân loại các tương tác thành Chi tiết / Tối thiểu / Sử dụng nội dung bên ngoài — tín hiệu đó là cách bạn phát hiện việc lách và sự sụt giảm tham gia trước khi nó trở thành vấn đề.
- **Cho giảng viên một bảng điều khiển.** Tỉ lệ hoàn thành và các mẫu [[qualitative-research|định tính]] trong các tương tác dạy học cho phép con người can thiệp khi nỗ lực giảm (giảng viên của Explique theo dõi chính điều này).

### Hàm ý và những câu hỏi mở

- **LbT là liều thuốc giải có thể mở rộng cho sự phụ thuộc quá mức vào AI** — nó đảo ngược vai trò gia sư/học sinh và giữ cho người học năng động về mặt nhận thức, điều càng quan trọng khi AI trở nên trôi chảy và "hữu ích" hơn.
- **Tính dễ sai là một đặc tính, không phải một lỗi.** Một học trò *quá* đúng sẽ xóa đi việc sửa lỗi và phát hiện lỗ hổng vốn làm nên hiệu quả của LbT; hãy thiết kế cho cuộc vật lộn có ích thay vì chống lại nó.
- **Các câu hỏi mở vẫn còn đó:** Làm thế nào để các tương tác LbT duy trì được qua một học kỳ khi tính mới lạ phai hẳn? LbT có chuyển giao được sang những lĩnh vực không phải khoa học máy tính, ít cấu trúc hơn, ở cùng quy mô? Việc mã hóa hội thoại tự động có thể trở thành một công cụ theo dõi mức tham gia theo thời gian thực, thực tiễn cho giảng viên không? Và làm sao giữ vai trò dạy có ý nghĩa với *mọi* học sinh thay vì một vài người có động lực?

## Những hiểu lầm phổ biến

**"Học trò nào cũng được, vì lợi ích nằm ở việc giải thích."** Lợi ích phụ thuộc vào việc các phản hồi của học trò có mang thông tin hay không. Một học trò đã hiểu hết mọi thứ không cho người dạy lỗ hổng nào để phát hiện, đó là lý do việc biến một LLM thành học trò tốt đòi hỏi **kỹ thuật hóa tính dễ sai** — những lỗi và sự bối rối được thiết kế để người dạy phải chẩn đoán và sửa. Hiệu ứng protégé đến từ sự thiếu hiểu biết của học trò, nên một học trò giỏi sẽ xóa đi cơ chế này.

**"Lỗi do máy tạo ra là đủ tốt vì chúng sai."** Chỉ khi chúng có thể xảy ra một cách hợp lý. Trong một nghiên cứu gán nhãn mù, các chuyên gia **phân loại nhầm 164 trong số 196 (83.7%) bài nộp Java do LLM tạo ra là bài làm thật** của sinh viên — điều này đồng thời là bằng chứng rằng các lỗi là thực tế và là lời cảnh báo rằng một học trò có thể sai theo những cách dạy cho người học chẩn đoán sai.

**"Yêu cầu một LLM tỏ ra bối rối là một prompt tầm thường."** Đó là một bài toán thiết kế, vì tính dễ sai phải được hiệu chỉnh theo khái niệm đang được dạy và theo mô hình hiện tại của người học-người dạy. Những lỗi ngẫu nhiên tạo ra việc luyện gỡ lỗi; những lỗi phản ánh một quan niệm sai cụ thể, có thể xảy ra một cách hợp lý tạo ra việc tái cấu trúc khái niệm, và chỉ loại thứ hai mới là mục tiêu sư phạm.

**"Học bằng cách dạy là một hoạt động nhẹ nhàng hơn việc được dạy."** Nó đòi hỏi nhiều hơn. Việc chuẩn bị để dạy buộc phải tổ chức tri thức và định vị những lỗ hổng của chính mình, đó là lý do cách tiếp cận này làm lộ những hiểu lầm mà việc tiếp nhận thụ động che giấu — khó khăn chính là cơ chế chứ không phải một chi phí cần giảm thiểu.
