---
title: "Khuôn khổ ICAP (ICAP Framework)"
created: "2026-11-30T10:37:34-05:00"
updated: "2026-12-10T23:36:07-05:00"
type: concept
connected_faqs: [designing-ai-into-learning]
foundations: [learning-design]
pedagogy: [active-learning, cognitive-psychology, collaborative-learning, learning-theories]
technology: [educational-nlp, learning-analytics]
confidence: high
translation_of: "concepts/icap-framework"
source_updated: "2026-12-04T10:35:49-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [active-learning, collaborative-learning, student-engagement, learning-analytics, constructivist, learning-design, metacognition, ai-literacy, human-in-the-loop-ai, limitations-in-aied-research]
connected_articles: [icap-cognitive-engagement-llm-agents, hingle-collaborative-ai-literacy-2025, interactive-learning-dashboards-engagement, multimodal-learning-genai, llm-facilitation-timing-online-discussions, adaptive-scaffolding-cognitive-engagement-its, cogevolution-student-cognitive-evolution-agent-2026, assessing-student-drive-framework-2025, tian-coders-disagree-icap-feedback-2026, krukowski-llm-cognitive-engagement-online-communities-2026, ding-learning-large-language-beyond-prompt-2026, gokcearslan-plagiarism-genai-icap-profiles-2026]
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Khuôn khổ ICAP** (Interactive–Constructive–Active–Passive) — một phân loại về sự tham gia nhận thức do Michelene Chi phát triển, phân loại hành vi của người học thành bốn chế độ thay đổi tri thức, xếp từ mức tham gia nhận thức thấp nhất đến cao nhất: *thụ động*, *chủ động*, *kiến tạo*, và *tương tác*. Trong [[ai-education|AI trong giáo dục]], ICAP vừa cung cấp một mục tiêu thiết kế (xây dựng những công cụ khơi gợi sự tham gia kiến tạo và tương tác thay vì tiêu thụ thụ động) vừa cung cấp một lăng kính đánh giá (đo xem người học và các hệ thống AI có thực sự tham gia ở các chế độ cao hơn hay không).([[hingle-collaborative-ai-literacy-2025|Hingle và cộng sự, 2025]])([[icap-cognitive-engagement-llm-agents|Do và cộng sự, 2026]])

## Những câu hỏi cần cân nhắc

- Hãy nghĩ về lần gần nhất bạn "học" được điều gì đó bằng cách xem một video hay đọc một bài. Khuôn khổ ICAP sẽ gọi đó là thụ động. Bạn thực sự ghi nhớ được gì từ việc tiếp xúc thụ động, so với việc giải thích điều đó cho một người khác?
- ICAP xếp sự tham gia từ thụ động đến chủ động, đến kiến tạo, đến tương tác. Các công cụ AI bạn đã dùng có xu hướng giữ người học ở đâu — và việc bấm qua các bài luyện tập thích ứng có được tính là tham gia thực sự hay chỉ là hoạt động?
- Sự chuyển dịch hệ trọng nhất là từ Chủ động sang Kiến tạo: sinh tạo các lời giải thích hoặc hiện vật mới thay vì chỉ áp dụng tri thức. Vì sao việc tạo ra một cái gì đó mới lại có thể là bước thực sự làm thay đổi sự hiểu biết?
- Một nghiên cứu phát hiện các chuyên gia con người vượt trội hơn nhiều so với các mô hình AI trong việc gán nhãn mức tham gia. Nếu các hệ thống tự động đánh giá thấp sự tham gia một cách có hệ thống, chúng ta nên xử lý các chỉ số "tham gia" do AI tạo ra như thế nào?
- ICAP cho thấy một công cụ trả lời thay bạn sẽ giữ bạn ở trạng thái thụ động, còn một công cụ gợi mở và đặt câu hỏi sẽ đẩy bạn về phía sự tham gia kiến tạo và tương tác. Bạn sẽ chọn thiết kế nào cho người học của mình?
- Khuôn khổ này được dùng cả như một mục tiêu thiết kế lẫn một lăng kính đánh giá. Bạn có thể dùng ICAP trong việc dạy hoặc thiết kế của chính mình như thế nào để biết liệu người học có thực sự tham gia chứ không chỉ đang hoạt động?

## Giới thiệu

ICAP dựa trên giả định rằng *điều người học làm* quyết định họ học được bao nhiêu và học được gì. Khuôn khổ của Chi đặt giả thuyết rằng khi sự tham gia chuyển từ thụ động sang chủ động, sang kiến tạo, sang tương tác, bản chất của sự thay đổi tri thức trở nên sâu hơn — từ lưu trữ, đến chú ý, đến tích hợp tri thức mới với [[prior-knowledge|kiến thức trước đó]], đến cùng sáng tạo tri thức qua đối thoại. Điều này khiến ICAP trở thành một công cụ phân tích mạnh mẽ cho AI trong giáo dục, nơi câu hỏi thiết kế trung tâm là liệu sự hỗ trợ của AI có hỗ trợ hay thay thế sự tham gia nhận thức của người học.

## Bốn chế độ

| Chế độ | Hành vi của người học | Bản chất của sự thay đổi tri thức |
|------|------------------|---------------------------|
| **Tương tác** | Đối thoại với một người học hay tác tử khác, cùng kiến tạo ý nghĩa; ví dụ bảo vệ một lập trường, [[collaborative-learning|giải quyết vấn đề cộng tác]] | Cùng sáng tạo tri thức mới qua hoạt động chung, tương hỗ |
| **Kiến tạo** | Sinh tạo đầu ra mới vượt ra ngoài dữ kiện cho sẵn; ví dụ tự giải thích, so sánh, phản tư, vẽ | Tích hợp thông tin mới với kiến thức trước đó để tạo ra sự hiểu biết mới |
| **Chủ động** | Thao tác hoặc hành động trên tài liệu; ví dụ ghi chép, gạch chân, dừng lại để suy nghĩ | Chú ý và lưu trữ thông tin, đôi khi không có tích hợp sâu |
| **Thụ động** | Tiếp nhận thông tin mà không có hành động công khai; ví dụ nghe bài giảng, đọc | Lưu trữ thông tin, với ít xử lý tiếp theo |

## ICAP trong AI trong giáo dục

### Một mục tiêu thiết kế cho các công cụ AI

ICAP định khung lại câu hỏi thiết kế trung tâm cho AI trong giáo dục: một công cụ AI *trả lời thay* người học sẽ giữ họ ở các chế độ thụ động/chủ động, trong khi một công cụ *gợi mở, đặt câu hỏi và [[scaffolding|giàn giáo]]* có thể đẩy người học về phía sự tham gia kiến tạo và tương tác. Điều này gắn ICAP với [[constructivist|thuyết kiến tạo]] cùng [[pedagogy|sư phạm]] kiến tạo, và với nghiên cứu [[active-learning|học tập chủ động]].([[multimodal-learning-genai|Varga-Atkins và cộng sự, 2026]])([[hingle-collaborative-ai-literacy-2025|Hingle và cộng sự, 2025]])

### Một lăng kính đánh giá cho các tác tử AI

ICAP cũng đóng vai trò một khuôn khổ đo lường. Trong một nghiên cứu, các nhà nghiên cứu mở rộng ICAP thành thang 7 điểm để mô tả sự tham gia nhận thức trong đối thoại cộng tác, rồi so sánh những người gán nhãn đã được huấn luyện với việc gán nhãn dựa trên [[llm|LLM]] (học trong ngữ cảnh, [[prompt-engineering|đặt prompt]] zero-shot, và các tác tử phản tư). Độ tin cậy giữa những người đánh giá của con người (kappa = 0.906–0.998) vượt xa việc gán nhãn của LLM (kappa = 0.541–0.609), làm nổi bật vai trò — và những giới hạn hiện tại — của ICAP trong việc đo sự tham gia tự động cho các đường ống [[learning-analytics|phân tích học tập]].([[icap-cognitive-engagement-llm-agents|Do và cộng sự, 2026]])

### Định hướng việc điều phối đối thoại cộng tác

Bởi sự tham gia tương tác là chế độ ICAP cao nhất, khuôn khổ này giúp xác định giá trị của việc AI điều phối trong [[collaborative-learning|thảo luận cộng tác trực tuyến]]. [[llm-facilitation-timing-online-discussions|Nghiên cứu về thời điểm điều phối bằng LLM]] cho thấy *khi nào* AI can thiệp vào một cuộc thảo luận sẽ định hình việc nó hỗ trợ hay cắt ngang quá trình cùng kiến tạo tri thức tương tác — một lưu ý dựa trên ICAP rằng các tác tử điều hành tự chủ cần được hiệu chỉnh theo hướng tiết chế giống con người thay vì điều phối quá hăng hái.

### ICAP và thiết kế phân tích học tập

ICAP là nền tảng cho những phê phán về các chỉ số "tham gia" nông: tương tác với một bảng điều khiển bằng cách bấm các bộ lọc là sự tham gia *chủ động*, không phải *tương tác*. Các thiết kế phân tích học tập hiệu quả khơi gợi [[self-assessment|tự đánh giá]] và đối thoại hai chiều thay vì chỉ hiển thị dữ liệu — một hàm ý rút trực tiếp từ khuôn khổ của Chi.([[interactive-learning-dashboards-engagement|Graf và cộng sự, 2026]])

### Bước chuyển từ Chủ động sang Kiến tạo như bước ngoặt then chốt

Mặc dù ICAP mô tả một thứ bậc, sự chuyển dịch hệ trọng nhất cho việc học là bước nhảy từ chế độ *Chủ động* sang *Kiến tạo* (Chi & Boucher, 2023). Sự tham gia chủ động (áp dụng tri thức vào những tình huống tương tự nhưng không đồng nhất) chuẩn bị cho người học, nhưng chính sự tham gia kiến tạo — sinh tạo lời giải thích, bản tóm tắt hoặc hiện vật mới — mới trang bị cho họ năng lực tạo ra tri thức mới. Đây là điểm mấu chốt cho AI trong giáo dục: một công cụ giữ người học ở chế độ Chủ động (ví dụ bấm qua các bài luyện tập thích ứng) có thể trông hiệu quả nhưng không bao giờ đẩy họ vào việc sinh tạo kiến tạo, thứ tạo ra sự hiểu biết bền vững. Các can thiệp cộng tác và tập trung vào năng lực, vốn chủ đích giàn giáo cho bước nhảy từ Chủ động sang Kiến tạo, có xu hướng cho thấy mức tăng mạnh nhất.([[hingle-collaborative-ai-literacy-2025|Hingle và cộng sự, 2025]])

Phần "mức tăng mạnh nhất" của khẳng định đó là một suy luận từ khuôn khổ chứ không phải một so sánh mà tổng quan đã thực hiện. Tổng quan chín nghiên cứu đứng sau nó (2015–2023) đếm xem có bao nhiêu can thiệp *bao gồm* mỗi chế độ (9 thụ động, 5 chủ động, 7 kiến tạo, 8 tương tác), không báo cáo kích cỡ hiệu ứng theo chế độ, và lưu ý rằng không nghiên cứu nào được đưa vào chỉ dựa vào một chế độ duy nhất, nên không có gì trong đó tách riêng được bước nhảy Chủ động→Kiến tạo ([[hingle-collaborative-ai-literacy-2025|Hingle và cộng sự, 2025]]). Thứ tự là của Chi; điều tổng quan bổ sung là người thực hành kết hợp các chế độ thay vì chọn một.

Một nghiên cứu 24 tuần trên 347 thí sinh IELTS trên một nền tảng viết dùng GenAI đã mã hóa 2,077 lượt phản hồi–sửa bài và tìm thấy một ngưỡng nơi thứ bậc dự báo một độ dốc. Thụ động là chế độ phổ biến nhất với 48.68% và Tương tác hiếm nhất với 4.62%, nhưng các hồ sơ có chứa việc kiến tạo do người học tạo ra tăng 0.107 điểm band mỗi tuần, so với 0.02 ở nhóm tham chiếu chủ yếu thụ động, trong khi High Interactive (0.152) và Active-Constructive (0.131) không phân biệt được về mặt thống kê (Δ = 0.021, p hiệu chỉnh Holm = .85). Trên mức Kiến tạo, chế độ thôi dự báo sự tăng trưởng: điều phân biệt các hồ sơ là ai tạo ra lập luận mới ([[zhang-genai-feedback-l2-writing-icap-2027|Zhang và cộng sự, 2027]]).

### ICAP như một tín hiệu giàn giáo thích ứng trong ITS

Các chế độ của ICAP có thể được vận hành hóa như những *trạng thái đích* mà một [[intelligent-tutoring|gia sư thích ứng]] lựa chọn để giàn giáo sự tham gia nhận thức dựa trên một [[student-modeling|mô hình người học]] đang tiến hóa. Trong một ITS logic, [[adaptive-scaffolding-cognitive-engagement-its|Dey Tithi và cộng sự]] đã chọn động giữa một chế độ ví dụ mẫu *Chủ động* kiểu "Guided" và một chế độ ví dụ *Kiến tạo* kiểu "Buggy". So sánh Bayesian Knowledge Tracing (BKT) với [[reinforcement-learning|Học tăng cường]] sâu (DRL) và một đường cơ sở không thích ứng trên 113 sinh viên, cả hai chính sách thích ứng đều cải thiện hiệu năng hậu kiểm — nhưng theo một cách phân hóa: BKT mang lại mức tăng lớn nhất cho sinh viên có kiến thức trước thấp (giúp họ bắt kịp), trong khi DRL tạo ra điểm hậu kiểm cao nhất ở nhóm sinh viên có kiến thức trước cao. Đây là một minh chứng cụ thể rằng việc *cá nhân hóa* một cách hiệu quả chế độ ICAP của một gia sư thông minh phụ thuộc vào việc mô hình hóa kiến thức hiện tại của người học — và rằng không một chế độ hay phương pháp thích ứng nào phù hợp với mọi người học. Điều này kết nối trực tiếp thứ bậc ICAP với thiết kế [[adaptive-learning|học tập thích ứng]] và [[knowledge-tracing|truy vết kiến thức]].

### ICAP như một mô hình trạng thái nhận thức để sinh tạo các tác tử giống con người

Ngoài việc lựa chọn các chế độ nhiệm vụ, ICAP đã được nhúng trực tiếp vào *mô hình nhận thức* của một tác tử giáo dục sinh tạo. [[cogevolution-student-cognitive-evolution-agent-2026|CogEvolution]] xây dựng một "perceptron độ sâu nhận thức" dựa trên ICAP, ánh xạ các đầu vào thành một phân phối xác suất trên bốn mức ICAP, hợp nhất nó với các cập nhật trạng thái lấy cảm hứng từ tiến hóa và việc truy xuất bộ nhớ theo [[item-response-theory|lý thuyết ứng đáp câu hỏi]] để mô phỏng sự tiến hóa nhận thức của một sinh viên (bao gồm các chuyển dịch như bối rối → hiểu ra). Các thử nghiệm loại bỏ thành phần cho thấy việc gỡ bỏ mô-đun nhận thức ICAP làm sụp đổ khả năng của tác tử trong việc phân biệt học nông với học sâu — bằng chứng rằng phân loại ICAP có thể đóng vai trò một thước đo nội tại, chi tiết về sự tham gia nhận thức cho việc [[simulating-students|mô phỏng người học]], chứ không chỉ một lăng kính đánh giá bên ngoài.

### ICAP neo việc đánh giá tương tác GenAI phản tư

Sự nhấn mạnh của ICAP vào sự tham gia sinh tạo ở cấp quá trình đã được các khuôn khổ đánh giá đón nhận, những khuôn khổ đánh giá *cách* sinh viên học với AI sinh tạo. [[assessing-student-drive-framework-2025|Khuôn khổ DRIVE]] căn chỉnh rõ ràng cấu trúc cốt lõi của nó — tương tác phản tư sâu với đầu ra của GenAI — với kiểu tham gia sinh tạo mà ICAP xác định là dẫn đến học sâu hơn, và dùng nó để phân biệt việc tiêu thụ hời hợt với việc làm lại nội dung do AI sinh ra một cách nỗ lực và phản tư. Điều này định vị ICAP như một neo lý thuyết cho việc thiết kế và đo lường các tương tác học tập [[generative-ai|GenAI]] có ý nghĩa thay vì chỉ theo dõi việc sử dụng.

### ICAP như một thực đơn có thứ tự các lựa chọn giảng dạy

ICAP cũng có thể sắp xếp *việc dạy* thay vì hoạt động học. Trong một thử nghiệm ngẫu nhiên kéo dài một học kỳ ở một khóa học lập trình năm thứ nhất, bốn cách dạy kỹ năng viết prompt GenAI định hướng học tập được xây dựng theo các mức ICAP tăng dần: một lời nhắc thụ động hai câu; các bài đọc tình huống thụ động kèm [[worked-examples|ví dụ mẫu]]; lựa chọn chủ động từng thành phần prompt từ ba phương án; và kiểu kiến tạo chọn-rồi-viết kèm phản hồi tự động. 1.024 sinh viên được phân bổ vào các điều kiện này cho thấy mức tăng tức thời về chất lượng prompt tăng đơn điệu theo mức được thiết kế, từ 8 điểm phần trăm sau lời nhắc lên 39, 45 và 51. Thứ tự đó vẫn giữ ở bài kiểm tra cuối học kỳ sáu tuần sau (6, 15, 17 và 24 điểm) ([[xiao-brief-instruction-prompting-skills-2026|Xiao và cộng sự, 2026]]). Điều kiện 3 và 4 không khác nhau, nên bước kiến tạo mang lại độ bền chứ không phải mức tăng tức thời lớn hơn.

Các tác giả thận trọng với suy luận này, và chính sự thận trọng đó là phần hữu ích. Các điều kiện cũng khác nhau về thời lượng, từ trung vị 0,89 đến 36,92 phút, và về việc sinh viên được tiếp xúc bao nhiêu phần của khuôn khổ sáu thành phần; khi kiểm soát thời gian trên nhiệm vụ, các khác biệt về cơ bản không đổi và thời gian không dự báo được mức tăng trễ, nhưng không có kiểm tra thao tác trực tiếp nào được thu thập. Vì vậy, bốn điều kiện nên được đọc như những lựa chọn giảng dạy trọn vẹn với chi phí thực tế — đúng lựa chọn mà một giảng viên thực sự đối mặt — chứ không phải bốn mức tách rời của một biến tâm lý. Đó là một khẳng định hẹp hơn giả thuyết thứ tự của ICAP, và cũng dễ dùng hơn.

## Hàm ý cho thiết kế và nghiên cứu

1. **Thiết kế cho các chế độ cao hơn.** Các công cụ AI nên khuyến khích người học sinh tạo, giải thích và đối thoại — hoạt động kiến tạo và tương tác — thay vì cung cấp nội dung thụ động hay đóng vai một cỗ máy đáp án.([[multimodal-learning-genai|Varga-Atkins và cộng sự, 2026]])
2. **Thu hút người học qua nhiều chế độ.** Việc dạy [[ai-literacy|năng lực AI]] hiệu quả thu hút người học ở nhiều mức ICAP — tiếp xúc thụ động, thao tác chủ động, sinh tạo kiến tạo, và đối thoại tương tác — chọn chế độ phù hợp với mục tiêu học tập.([[hingle-collaborative-ai-literacy-2025|Hingle và cộng sự, 2025]])
3. **Đo sự tham gia một cách trung thực.** ICAP cho nhà nghiên cứu và nhà thiết kế một từ vựng chung để phân biệt sự tham gia nhận thức thực sự với hoạt động đơn thuần — một sự hiệu chỉnh đối với cách hiểu hời hợt về [[student-engagement|sự tham gia của sinh viên]].([[icap-cognitive-engagement-llm-agents|Do và cộng sự, 2026]])
4. **Chú ý khoảng cách gán nhãn giữa con người và LLM.** Nếu các hệ thống tự động được dùng để mã hóa sự tham gia, sự thiếu hụt có hệ thống của chúng so với những người được huấn luyện phải được tính đến.([[icap-cognitive-engagement-llm-agents|Do và cộng sự, 2026]])

Thiết kế nhiệm vụ, không chỉ thiết kế công cụ, đặt ra mức trần. Trên 829 luồng thảo luận được mã hóa trong 40 khóa đại học, những hiện vật được tạo ra ở nơi đối thoại mang tính Kiến tạo hoặc Tương tác nhận được đánh giá của bạn học về chất lượng cuối cùng cao hơn một cách khiêm tốn ([[zhuang-dialogue-to-task-cognitive-engagement-2026|Zhuang và cộng sự (2026)]]).

## Những hiểu lầm phổ biến

**"ICAP là một phân loại để dán nhãn các hoạt động."** Nó là một lăng kính thiết kế và đánh giá với một khẳng định về thứ tự: sự tham gia thụ động, chủ động, kiến tạo và tương tác khác nhau về việc học mà chúng tạo ra, nên "xây dựng các công cụ khơi gợi sự tham gia kiến tạo và tương tác thay vì tiêu thụ thụ động" là một mục tiêu thiết kế chứ không phải một bài tập phân loại. Dán nhãn một bài học bằng một chế độ mà không thay đổi điều sinh viên làm thì chưa áp dụng khuôn khổ này.

**"Thời gian trên nhiệm vụ hay khối lượng tương tác là chỉ số của mức tham gia."** Khối lượng đếm hoạt động, không đếm chế độ. Việc cuộn trang vừa là chủ động vừa là thụ động theo những nghĩa khác nhau cùng lúc, và một sinh viên tạo ra nhiều cú bấm vẫn có thể đang tiếp nhận thay vì kiến tạo. Giá trị của khuôn khổ này chính là ở chỗ nó phân biệt được các kiểu tham gia mà các chỉ số hoạt động gộp chung lại.

**"Một gia sư AI tự động tạo ra sự tham gia tương tác vì nó đối thoại."** Đối thoại là phương tiện chứ không phải chế độ. Một cuộc đối thoại trong đó hệ thống cung cấp mọi đóng góp có nội dung thực chất là thụ động với người học đang "mặc" một giao diện tương tác, đúng sự nhầm lẫn mà [[student-engagement|tài liệu về sự tham gia]] ghi nhận giữa hoạt động hành vi và sự đầu tư nhận thức.

**"Các chế độ ICAP cao hơn luôn tốt hơn."** Chúng tốn kém hơn, và thứ tự là về việc học trên mỗi đơn vị xử lý liên quan chứ không phải về điều một bài học luôn nên nhắm tới. Sự lưu loát nền tảng có thể đòi hỏi việc lặp lại chủ động trước khi công việc kiến tạo là khả thi; sai lầm là dừng lại ở đó, không phải đi qua đó.
