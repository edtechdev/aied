---
title: "Học tập dựa trên tình huống (Case-Based Learning)"
created: "2026-11-30T10:28:08-05:00"
updated: "2026-12-12T18:02:37-05:00"
type: concept
foundations: [ai-literacy, critical-thinking]
pedagogy: [problem-based-learning, productive-failure]
technology: [generative-ai, simulation, intelligent-tutoring]
audience: [instructors, learners, researchers]
level: [higher ed]
confidence: high
translation_of: "concepts/case-based-learning"
source_updated: "2026-12-04T10:35:49-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [problem-based-learning, productive-failure, inquiry-based-learning, pedagogical-patterns, simulation, professional-training, legal-education, business-education, medical-education, nursing-education, critical-thinking, ai-literacy, hallucination-risk, human-in-the-loop-ai, assessment, higher-ed]
connected_articles: [trewren-ai-perioperative-case-based-learning-2026, higashitsuji-chatgpt-case-creation-nursing-2025, wei-ai-pbl-cbl-medical-dental-meta-analysis-2025, scaffolding-critical-engagement-genai-minority-students, ai-standardized-patient-scaffolding-medical-2026, genai-medical-education-transformation-review-2026, hardie-genai-nursing-scoping-review-2026, lorteau-sarro-ai-legal-education-2025, csaszar-ai-management-education-2026, ethics-education-meta-analysis-moral-outcomes-2026]
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Tổng hợp**: Học tập dựa trên tình huống dạy thông qua những tình huống cụ thể: một ca bệnh trình bày, một tranh chấp pháp lý, một quyết định kinh doanh, một diễn biến trong lớp học, hay một cặp ví dụ tương phản. Tình huống cung cấp bối cảnh, các dữ kiện và sự mơ hồ; giảng viên thiết kế các câu hỏi và cuộc thảo luận biến nó thành việc học. Cách tiếp cận này là một [[pedagogy|sư phạm]] đặc trưng của giáo dục luật và [[business-education|giáo dục kinh doanh]], nơi phương pháp tình huống và [[socratic-method|đối thoại Socratic]] từ lâu đã tổ chức lớp học, và của [[medical-education|giáo dục các ngành nghề sức khỏe]], nơi các ca lâm sàng và bệnh nhân mô phỏng cung cấp môi trường luyện tập có kiểm soát. Cơ chế học tập của nó chồng lấn với [[problem-based-learning|học tập dựa trên vấn đề]] và [[productive-failure|thất bại có ích]], nhưng không phải là một: tình huống thường là những tường thuật có giới hạn với một không gian vấn đề được thiết kế, trong khi học tập dựa trên vấn đề khởi đi từ một vấn đề kém cấu trúc để sinh viên tự điều tra. Bằng chứng mới về AI thì hứa hẹn nhưng hẹp. Một nghiên cứu khả thi về năm tình huống chu phẫu phát hiện một [[llm|LLM]] được neo dữ liệu đã trả lời phù hợp 99.3% (543/547) câu hỏi của học viên và không tạo ra nội dung bịa đặt. Một nghiên cứu khả thi trong ngành điều dưỡng phát hiện [[generative-ai|ChatGPT]] rút ngắn thời gian soạn tình huống từ 106 xuống 71 phút mà không có thay đổi đo được về chất lượng thảo luận. Một [[meta-analysis-systematic-review|phân tích tổng hợp]] sáu thử nghiệm ngẫu nhiên phát hiện học tập dựa trên vấn đề và dựa trên tình huống có AI hỗ trợ cải thiện kiến thức và sự hài lòng, nhưng chỉ hai thử nghiệm kiểm tra học tập dựa trên tình huống và tổng quan không bao giờ phân tích riêng các hình thức. Tài liệu vẫn thiếu một nghiên cứu tách riêng chất lượng tình huống, việc điều hành thảo luận và kết cục học tập trong cùng một thiết kế.

## Những câu hỏi cần cân nhắc

- Điều gì khiến một tình huống là một tình huống, chứ không phải một bài toán đố dài hay một câu chuyện gắn kèm bài kiểm tra?
- Học tập dựa trên tình huống khác học tập dựa trên vấn đề ở đâu, và vì sao khác biệt đó quan trọng với cách nên dùng AI?
- Phần nào của một cuộc thảo luận tình huống nên được lên kế hoạch trước, và phần nào nên để cho phán đoán tại chỗ của giảng viên?
- Khi AI tạo ra một tình huống, những gì phải được kiểm tra trước khi học sinh nhìn thấy nó? Khi học sinh thảo luận một tình huống với một [[intelligent-tutoring|gia sư AI]], những gì phải được bảo vệ?
- Vì sao tình huống lại phổ biến đến vậy trong giáo dục luật và kinh doanh, và các ngành đó sẽ mất gì nếu tình huống bị thay bằng bản tóm tắt hay mô phỏng?
- Bằng chứng nào sẽ cho thấy việc dạy bằng tình huống có tác dụng, thay vì chỉ cho thấy học sinh thích tình huống đó hoặc đánh giá cao cuộc thảo luận?

## Giới thiệu

Một tình huống là một cái cụ thể có giới hạn. Nó đưa cho người học một hoàn cảnh với các nhân vật, dữ kiện, ràng buộc, và thường là một quyết định hoặc chẩn đoán cần đạt tới. Bản thân tình huống không mang theo bài học của nó. Bài học đến từ những câu hỏi giảng viên đặt ra, những so sánh học sinh thực hiện, và lập luận mà họ ngoại hóa trong thảo luận. Đó là lý do việc dạy bằng tình huống là một thực hành thiết kế, chứ không chỉ là một thể loại tài liệu đọc.

Thuật ngữ này bao trùm một họ các kỹ thuật. **Học tập dựa trên tình huống** (case-based learning) thường chỉ những tình huống có cấu trúc được dùng để áp dụng kiến thức và phát triển lập luận lâm sàng hoặc nghề nghiệp. **Phương pháp tình huống** là truyền thống của luật và kinh doanh trong việc dạy thông qua các bản án phúc thẩm hay các tình huống quản trị, thường kèm đối thoại Socratic. **Nghiên cứu tình huống** có thể nghĩa là tình huống giảng dạy, nhưng cùng cụm từ đó cũng gọi tên một [[research-methods-aied|thiết kế nghiên cứu]]; một nghiên cứu tình huống về một trường học không phải là một bài học dựa trên tình huống. **Tình huống tương phản** làm sắc nét tri giác bằng cách yêu cầu người học so sánh hai hay nhiều ví dụ khác nhau ở một đặc điểm mà giảng viên muốn họ nhận ra. **Thảo luận tình huống** là lớp điều hành biến một tình huống viết thành lập luận tập thể.

Các kỹ thuật này chồng lấn với [[problem-based-learning|học tập dựa trên vấn đề]], [[inquiry-based-learning|học tập dựa trên điều tra]], [[simulation|mô phỏng]] và [[productive-failure|thất bại có ích]], và ranh giới trong thực tiễn không phải lúc nào cũng rạch ròi. Sự phân biệt có ý nghĩa là về chức năng: một thiết kế dựa trên tình huống khởi đi từ một tình huống đã được chọn hoặc viết cho một mục đích giảng dạy, và giảng viên dùng nó để làm hiện ra một cách lập luận cụ thể.

## Thế nào được tính là học tập dựa trên tình huống

Sự phân biệt thứ nhất là với học tập dựa trên vấn đề. PBL khởi đi từ một vấn đề kém cấu trúc và yêu cầu sinh viên xác định điều họ cần học, nghiên cứu nó, rồi quay lại với một giải pháp. Vấn đề có thể là một tình huống, nhưng đặc điểm định nghĩa là sự điều tra do sinh viên dẫn dắt. Học tập dựa trên tình huống thường bắt đầu bằng một tình huống đã chuẩn bị và một tập mục tiêu học tập đã xác định; giảng viên có thể dẫn dắt phân tích, phân vai, hoặc dùng tình huống để minh họa một quyết định. PBL và CBL chia sẻ cách điều hành và bối cảnh, nhưng phân bổ quyền kiểm soát khác nhau. Điều đó quan trọng với AI: một AI tạo ra tình huống đang hỗ trợ một thiết kế CBL, trong khi một AI dạy kèm học sinh xuyên qua một vấn đề mở thì gần với PBL hơn.

Sự phân biệt thứ hai là với nghiên cứu tình huống như một phương pháp nghiên cứu. Một nghiên cứu tình huống [[qualitative-research|định tính]] là phương pháp để nghiên cứu một hệ thống có giới hạn. Một tình huống giảng dạy là một hiện vật được thiết kế. Cùng một từ xuất hiện ở cả hai, và nhiều nghiên cứu dùng nghiên cứu tình huống như phương pháp nghiên cứu mà không giảng dạy thông qua tình huống. Một trang khái niệm phải giữ riêng nghĩa giảng dạy, nếu không số lượng bằng chứng sẽ bị thổi phồng.

Sự phân biệt thứ ba là giữa các định dạng tình huống. Một tình huống tường thuật đầy đủ có thể dài nhiều trang và đòi hỏi chuẩn bị đáng kể. Một đoạn tiểu cảnh ngắn có thể vừa một tiết học hoặc một bài đánh giá. Một bộ tình huống tương phản cố ý ghép những ví dụ khác nhau ở một đặc điểm mục tiêu. Một tình huống mô phỏng có thể tương tác, với một bệnh nhân chuẩn hóa, một [[conversational-ai|chatbot]], hay một [[virtual-and-augmented-reality|môi trường ảo]] phản hồi người học. Định dạng thay đổi công việc nhận thức: tình huống dài đòi hỏi tổng hợp và xếp ưu tiên, tiểu cảnh kiểm tra khả năng nhận diện, tình huống tương phản hỗ trợ phân biệt, và mô phỏng bổ sung việc ra quyết định theo thời gian thực.

## Vì sao tình huống phát huy tác dụng

Tình huống là cây cầu từ kiến thức trừu tượng tới phán đoán được định cảnh. Chúng cho người học một bối cảnh trong đó các khái niệm có hệ quả, và chúng làm hiện ra [[prior-knowledge|kiến thức trước đó]]: học sinh phải nhận ra tình huống cho phép điều gì, để mơ hồ điều gì, và những nguyên lý nào được áp dụng. Trong giáo dục nghề nghiệp, đó chính là mục đích. [[legal-education|Giáo dục luật]] dùng tình huống và đối thoại Socratic để dạy sinh viên đọc nguồn quyền uy, phân biệt các phán quyết, và lập luận từ tiền lệ. Giáo dục kinh doanh dùng tình huống để luyện phân tích dưới bất định, thường với một quyết định không có đáp án đúng duy nhất. Giáo dục [[professions-education|các ngành nghề sức khỏe]] dùng ca lâm sàng để tập dượt chẩn đoán, xử lý và giao tiếp trước khi bệnh nhân thật gặp rủi ro.

Cơ chế không đơn giản là "ví dụ thực tế". Một tình huống có thể chân thực mà vẫn dạy được rất ít nếu cuộc thảo luận không bao giờ yêu cầu học sinh phân biệt, biện minh hay so sánh. Những thiết kế mạnh hơn dùng tình huống để tạo một không gian vấn đề trước khi giải thích, và đó là điểm nối với [[productive-failure|thất bại có ích]]: học sinh thử một tình huống, chạm tới giới hạn của mô hình hiện có, rồi nhận được phần giảng giải nhắm vào khoảng trống đó. Tình huống tương phản làm điều này sắc nét hơn nữa. Khi hai tình huống khác nhau ở một đặc điểm có ý nghĩa, người học có thể nhìn thấy đặc điểm đó thay vì câu chuyện bề mặt. Nghiên cứu hiện có về một khóa học GenAI kéo dài ba tuần cho 78 học sinh dự bị thuộc nhóm dân tộc thiểu số đã dùng việc làm mẫu của [[teacher-role|giáo viên]] với các tình huống tương phản để đưa học sinh từ chỗ sao chép hiệu quả sang đồng sáng tạo có phê phán ([[scaffolding-critical-engagement-genai-minority-students|Wang và cộng sự, 2026]]). Đó là một thiết kế so sánh tình huống, không phải một phép thử học tập dựa trên tình huống trong luật hay kinh doanh, nhưng nó cho thấy cơ chế trong một lớp học thật.

Tình huống còn mang một chiều xã hội. Một cuộc thảo luận tình huống làm cho lập luận trở nên công khai: học sinh đề xuất cách diễn giải, nghe các phương án khác, và sửa lại. Những câu hỏi của giảng viên làm công việc mà sách giáo khoa không làm được. Đó là lý do thay một tình huống bằng bản tóm tắt hay một bài giảng có thể giữ nguyên nội dung trong khi làm mất việc học. Đó cũng là lý do một AI trả lời các câu hỏi của tình huống thay cho học sinh có thể làm tắt cuộc thảo luận, kể cả khi câu trả lời của nó chính xác. Sự tương phản về định dạng có bằng chứng vượt ra ngoài tình huống: một phân tích tổng hợp về giảng dạy đạo đức phát hiện các kết cục đạo đức cải thiện khi cách truyền đạt dựa trên thảo luận và không thay đổi khi chỉ có bài giảng ([[ethics-education-meta-analysis-moral-outcomes-2026|Basarkod và cộng sự, 2026]]).

## AI thay đổi điều gì

Bằng chứng mới tập trung quanh ba cách dùng: tạo tình huống, triển khai tình huống, và tổng hợp bằng chứng.

**Tạo tình huống.** [[higashitsuji-chatgpt-case-creation-nursing-2025|Higashitsuji, Otsuka và Watanabe (2025)]] so sánh việc soạn tình huống thủ công với việc soạn có ChatGPT hỗ trợ bởi tám giảng viên điều dưỡng. Thời gian soạn trung vị giảm từ 106.0 xuống 71.0 phút, một khác biệt có ý nghĩa thống kê, trong khi gánh nặng được cảm nhận và chất lượng thảo luận không cho thấy thay đổi có ý nghĩa. Nghiên cứu là một thử nghiệm khả thi với chín sinh viên và một thiết kế bắt chéo không ngẫu nhiên có làm mù, nên nó ủng hộ một khoản tiết kiệm thời gian khả dĩ chứ không ủng hộ sự tương đương. Câu hỏi thiết kế quan trọng không phải là liệu một mô hình có thể tạo ra một tình huống hay không. Mà là liệu tình huống được tạo ra có bảo tồn lập luận lâm sàng mà giảng viên dự định hay không, và liệu có ai kiểm tra nó trước khi học sinh dùng hay không.

**Triển khai tình huống.** [[trewren-ai-perioperative-case-based-learning-2026|Trewren và cộng sự (2026)]] xây dựng năm tình huống chu phẫu, nạp chúng vào một nền tảng LLM tùy chỉnh, và cho bốn học viên gây mê chất vấn các tình huống như những cuộc đánh giá bệnh nhân. Trên 547 cặp hỏi–đáp, 99.3% (543/547) được đánh giá là phù hợp và không cặp nào bị bịa đặt; bốn thất bại là những lần từ chối báo cáo thông tin mà tình huống có chứa. Đây là bằng chứng rằng một mô hình được neo dữ liệu có thể giữ được một tình huống nhất quán dưới sức chất vấn. Đó không phải bằng chứng rằng học viên học được nhiều hơn so với một cuộc thảo luận tình huống thông thường, và nghiên cứu đã không so sánh hai cách.

**Tổng hợp bằng chứng.** [[wei-ai-pbl-cbl-medical-dental-meta-analysis-2025|Wei và cộng sự (2025)]] tổng quan sáu thử nghiệm đối chứng ngẫu nhiên về PBL và CBL có AI hỗ trợ trong giáo dục y và nha khoa. Bốn thử nghiệm được đưa vào phân tích tổng hợp về kiến thức, báo cáo mức cải thiện 46% với độ không đồng nhất thấp; ba thử nghiệm tạo ra điểm hài lòng gộp là 0.7. Lập luận lâm sàng không thể gộp vì các thử nghiệm dùng những công cụ khác nhau. Chỉ hai trong sáu thử nghiệm kiểm tra CBL, và tổng quan không phân tích PBL và CBL riêng rẽ. Kết quả là đáng khích lệ cho các thiết kế tình huống và vấn đề có AI hỗ trợ, nhưng nó không cho ta biết đặc điểm nào của tình huống tạo ra lợi ích.

Các tổng quan xung quanh bổ sung bối cảnh mà không bổ sung một ước lượng CBL sạch. [[hardie-genai-nursing-scoping-review-2026|Hardie và cộng sự (2026)]] thấy học tập dựa trên tình huống nằm bên trong chủ đề mô phỏng của một tổng quan 103 nghiên cứu về điều dưỡng, chứ không phải một trong bốn phạm trù được nêu tên của nó. [[lorteau-sarro-ai-legal-education-2025|Lorteau và Sarro (2025)]] mô tả AI như một bổ trợ cho việc dạy Socratic và các mô phỏng pháp lý tương tác, nhưng tổng quan 82 công trình của họ không phân tích phương pháp tình huống như một can thiệp. [[csaszar-ai-management-education-2026|Csaszar và cộng sự (2026)]] nói rõ là không bàn tới việc dạy bằng tình huống; những tham chiếu duy nhất của họ tới tình huống chỉ là ngẫu nhiên, và họ lưu ý rằng một số nghiên cứu tình huống đã được thay bằng mô phỏng kinh doanh. Do đó giáo dục kinh doanh và luật cung cấp lý do thể chế cho tình huống, chứ không cung cấp bằng chứng về kết cục. Những thiết kế giống tình huống lân cận bao gồm [[ai-standardized-patient-scaffolding-medical-2026|bệnh nhân chuẩn hóa có giàn giáo LLM]] và [[genai-medical-education-transformation-review-2026|tổng quan về giáo dục y khoa]] vốn liệt học tập dựa trên tình huống vào các phạm trù ứng dụng của nó.

## Thiết kế và điều hành thảo luận tình huống với AI

- **Viết tình huống quanh một quyết định hoặc một sự phân biệt.** Một tình huống không có lựa chọn hệ trọng trở thành một bài đọc. Hãy xác định học sinh cần nhận ra, quyết định hay biện minh điều gì, rồi dựng các dữ kiện và mơ hồ quanh mục tiêu đó.
- **Kiểm tra tình huống do AI tạo ra dựa trên lập luận dự định.** AI có thể tạo ra chi tiết lâm sàng hay pháp lý trôi chảy nhưng sai về cấu trúc. Hãy để một chuyên gia miền rà soát dữ kiện, các thiếu sót và đường đi của lập luận trước khi tình huống tới tay học sinh.
- **Giữ lại sự mơ hồ của tình huống.** Một tình huống được tạo ra mà giải quyết mọi căng thẳng chỉ dạy việc nhận diện, không dạy phán đoán. Hãy bảo tồn thông tin chưa đầy đủ và các cách diễn giải cạnh tranh khiến cuộc thảo luận trở nên cần thiết.
- **Dùng tình huống tương phản khi mục tiêu là sự phân biệt.** Hãy ghép những tình huống khác nhau ở đặc điểm mà học sinh phải nhận ra, và yêu cầu họ giải thích sự khác biệt thay vì chỉ phân loại từng cái.
- **Bảo vệ cuộc thảo luận khỏi việc bị trao sẵn đáp án.** Nếu có một gia sư AI trong lúc làm tình huống, hãy ràng buộc nó vào việc đặt câu hỏi, gợi ý hoặc nhập vai. Một AI đưa ra chẩn đoán hay kết luận pháp lý sẽ lấy đi chính công việc nhận thức mà tình huống tồn tại để tạo ra.
- **Đánh giá lập luận, không đánh giá việc nhớ lại tình huống.** Hãy yêu cầu một sự biện minh, một chẩn đoán phân biệt, một so sánh hoặc một bản ghi nhớ quyết định. Một bài kiểm tra về dữ kiện của tình huống có thể đạt trong khi lập luận nền tảng vẫn vắng mặt.
- **Coi việc điều hành của giảng viên là một phần của thiết kế.** Trình tự câu hỏi, thời điểm giảng giải và cách xử lý một lối đi sai không phải trang trí. Chúng quyết định liệu tình huống trở thành một thất bại có ích hay một thất bại gây bối rối.

## Giới hạn và khoảng trống bằng chứng

Bằng chứng mỏng theo một cách cụ thể. Nghiên cứu chu phẫu kiểm tra liệu một mô hình được neo dữ liệu có thể trả lời các câu hỏi về năm tình huống hay không, chứ không phải liệu việc dạy bằng tình huống có cải thiện việc học hay không. Nghiên cứu điều dưỡng kiểm tra thời gian soạn tình huống và chất lượng thảo luận với chín sinh viên. Phân tích tổng hợp gộp sáu thử nghiệm, chỉ hai trong đó kiểm tra CBL, và kết quả về kiến thức của nó trộn lẫn PBL với CBL. Các tổng quan về luật và kinh doanh mô tả cách dùng và bối cảnh thể chế; chúng không tách riêng hiệu ứng của phương pháp tình huống. Nghiên cứu về tình huống tương phản là một đánh giá khóa học, không phải một so sánh có đối chứng giữa các định dạng tình huống.

Còn có một rủi ro khái niệm. Một tình huống có thể đáng nhớ vì nó sống động, không phải vì nó tạo ra sự hiểu. Một cuộc thảo luận có thể có cảm giác hiệu quả vì học sinh đã nói, không phải vì họ đã lập luận. Ngành này cần những thiết kế tách tình huống khỏi việc điều hành, tách định dạng khỏi nội dung môn học, và tách sự tham gia tức thời khỏi việc chuyển giao trễ. Cho tới khi đó, khẳng định trung thực là tình huống là một sư phạm nghề nghiệp đã được xác lập với sự hỗ trợ khả dĩ từ AI, chứ không phải rằng tình huống có AI hỗ trợ đã có một lợi thế học tập được chứng minh.

## Những hiểu lầm phổ biến

- **"Học tập dựa trên tình huống chỉ là học tập dựa trên vấn đề có thêm một câu chuyện."** PBL là sự điều tra do sinh viên dẫn dắt từ một vấn đề kém cấu trúc. CBL thường bắt đầu bằng một tình huống đã chuẩn bị và một mục tiêu giảng dạy xác định hơn.
- **"Một tình huống chân thực tự nó dạy được."** Tính chân thực cung cấp bối cảnh. Các câu hỏi, các so sánh và các nhiệm vụ biện minh mới cung cấp việc học.
- **"Tình huống do AI tạo ra là dùng được ngay."** Tình huống được tạo ra có thể trôi chảy, hợp lý và sai. Chúng cần được chuyên gia rà soát và cần kiểm tra lập luận mà chúng mời gọi.
- **"Nếu học sinh thích cuộc thảo luận thì tình huống đã hiệu quả."** Sự tham gia không phải sự chuyển giao. Kết cục phải được đo trên một nhiệm vụ mà học sinh chưa thể hoàn thành trước đó.
