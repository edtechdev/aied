---
title: "10 phát hiện hàng đầu từ nghiên cứu AI trong giáo dục mà giảng viên nên biết là gì?"
created: "2026-08-24T09:42:00-04:00"
updated: "2026-12-12T18:23:47-05:00"
type: faq
connected_faqs: [takeaways, addressing-common-misconceptions-ai-education, does-ai-help-students-learn, reduce-ai-cheating, faculty-ai-competencies]
weight: 100
foundations: [ai-education, ai-literacy, cognitive-offloading, teacher-role]
assessment: [assessment]
research_method: [literature review]
audience: [instructors, faculty developers, educational technology developers, administrators, researchers]
translation_of: faqs/top-10-findings-ai-education-instructors
source_updated: "2026-12-11T20:45:19-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-14"
    agent: hermes-agent
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

Mười nghiên cứu này liên quan trực tiếp đến những quyết định giảng viên phải đưa ra: giao bài gì, đánh giá thế nào, mua công cụ nào, xây dựng chúng ra sao, và làm sao biết việc học đã diễn ra. Mỗi mục nêu nghiên cứu, kết quả và thực hành mà nó thay đổi.

## Mười nghiên cứu

**1. Việc cho dùng chatbot thông thường làm điểm thi giảm 17% ([[generative-ai-guardrails-harm-learning|Bastani và cộng sự, 2025]]).**

Gần 1.000 học sinh trung học ở Thổ Nhĩ Kỳ, trong khoảng 50 lớp, làm ba buổi học toán trên cùng một nội dung. Một nhóm có một cửa sổ chat GPT-4 thông thường trong lúc luyện tập. Một nhóm có một gia sư được xây trên cùng mô hình đó với [[guardrails|rào chắn]] do giáo viên viết: gợi ý thay cho đáp án, với lời giải đúng và những lỗi thường gặp được nhúng vào prompt. Nhóm đối chứng không có AI. Mỗi buổi kết thúc bằng một [[summative-assessment|bài thi không dùng tài liệu]] trên những bài toán tương tự, khi công cụ đã bị lấy đi.

Nhóm chat thông thường đạt điểm cao hơn đối chứng 48% trong lúc luyện tập và thấp hơn đối chứng 17% ở bài thi. Những học sinh chưa từng chạm vào AI vượt trội hơn họ. Nhóm có rào chắn tăng 127% trong luyện tập và hòa ở bài thi. Tác hại biến mất, và không có lợi thế học tập nào xuất hiện thay vào đó. Nhật ký chat giải thích sự chia đôi: nhóm không có rào chắn hỏi đáp án rồi dừng lại, trong khi nhóm có rào chắn thử giải bài, xin gợi ý và tiến bộ ngay trong buổi đầu tiên.

Với giảng viên, "được phép dùng AI" không phải là một chính sách. Giao diện quyết định công cụ trở thành một kênh gợi ý hay một cỗ máy đáp án, và một chatbot đa dụng mặc định là cái thứ hai. Một cửa sổ chat để mở trong lúc luyện tập gây giá cho chính những học sinh dựa vào nó nhiều nhất.

Quản trị viên có thể đặt cùng kết quả đó trước tuyên bố mua sắm rằng một mô hình mạnh hơn sẽ sửa được sư phạm. Mô hình là y hệt ở cả hai nhánh.

Xem thêm: [[training-ai-tutors-to-guide-rather-than-answer|Huấn luyện gia sư để gợi mở thay vì trả lời]]

**2. Một gia sư được xây trên chính sư phạm của môn học vượt trội lớp học chủ động, trong ít thời gian hơn ([[kestin-ai-tutoring-outperforms-active-learning-rct-2025|Kestin và cộng sự, 2025]]).**

Physical Sciences 2 là môn vật lý nhập môn của Harvard dành cho sinh viên chuyên ngành khoa học sự sống. Trong học kỳ Thu 2023, 194 sinh viên trong một thử nghiệm chéo học hai bài hai lần, một lần ở lớp [[active-learning|học tập chủ động]] của môn học và một lần qua một gia sư được xây cho môn học, với bài kiểm tra trước và sau quanh mỗi phiên bản.

Sinh viên học được nhiều hơn với gia sư. Trung vị điểm sau kiểm tra là 4,5 so với 3,5, trung vị [[learning-gains|thu hoạch học tập]] cao hơn gấp đôi mức của lớp, và các ước lượng phân vị của hiệu ứng chạy từ 0,73 đến 1,3 độ lệch chuẩn. Họ dành trung vị 49 phút với gia sư so với khoảng 60 phút ở lớp, và 83% đánh giá các lời giải thích của nó tốt ngang hoặc tốt hơn giảng viên của họ. Điểm về mức độ tham gia và động lực tăng. Sự thích thú và tư duy phát triển không khác nhau.

Kết quả dựa trên thiết kế. Gia sư thực hiện các động tác giống lớp học: ví dụ mẫu, gợi ý tăng dần, các câu hỏi tự giải thích, một trình tự theo nghiên cứu về cách vật lý được học. Phép so sánh là với học tập chủ động, không phải với bài giảng, nên phản đối quen thuộc rằng bất cứ thứ gì cũng hơn một bài giảng không áp dụng được ở đây.

Các nhà phát triển giảng viên có ở đây lập luận mạnh nhất hiện có rằng thiết kế gia sư là công việc chương trình, không phải công việc mua sắm. Với các đội sản phẩm, mức chuẩn rất cụ thể: ngang bằng một lớp học chủ động, trong ít thời gian hơn, dùng cùng những động tác giảng dạy đó.

Xem thêm: [[developing-ai-tutor|Thực hành tốt nhất để phát triển một gia sư AI]]

**3. Dạy kèm bằng AI ngang bằng các gia sư con người chuyên môn ([[studentbench-ai-human-tutoring-gre-2026|Northcutt và cộng sự, 2026]]).**

StudentBench gộp 2.469 phiên dạy kèm với 2.383 người lớn đang ôn thi GRE, dùng 13 gia sư AI được xây trên 12 mô hình, các gia sư con người trực tiếp, và một nhóm đối chứng bằng video. Kết quả đo là thu hoạch học tập trên các mục Định lượng và Ngôn ngữ.

Dạy kèm bằng AI khi gộp lại tương đương về thống kê với dạy kèm của chuyên gia con người, trong khoảng một phần tư độ lệch chuẩn, và cả hai đều vượt đối chứng khoảng sáu điểm phần trăm: 6,86 ở Định lượng và 5,47 ở Ngôn ngữ, tức khoảng một rưỡi đến hai câu đúng thêm mỗi phần. Các gia sư AI bị đánh giá yếu hơn về lập kế hoạch bài học và về việc tạo bài luyện, những việc mà các gia sư con người làm tốt hơn.

Với quản trị viên, phép tính nhân sự thay đổi đối với việc ôn thi được đặc tả rõ. Khi một gia sư có giấy phép ngang bằng một gia sư con người ở mức một phần tư độ lệch chuẩn, quyết định là về chi phí và độ phủ, và hiệu quả thôi là câu hỏi. Nhà nghiên cứu sẽ lưu ý ranh giới: tương đương không phải vượt trội, và một bài kiểm tra chuẩn hóa là kết quả dễ nhất để một cỗ máy ngang bằng.

Các nhà phát triển giảng viên có thể nhìn vào chỗ các gia sư con người còn giữ lợi thế: chẩn đoán người học cần gì tiếp theo, và xây dựng trình tự tiếp nối từ đó.

Xem thêm: [[intelligent-tutoring|Dạy kèm thông minh]]

**4. Viết ghi chú thắng việc hỏi chatbot, ba ngày sau đó ([[kreijkes-llm-note-taking-reading-comprehension-2026|Kreijkes và cộng sự, 2026]]).**

Kreijkes và cộng sự chạy một thí nghiệm đăng ký trước ở bảy trường trung học Anh. 405 học sinh lớp 10 làm hai trong ba điều kiện trên một đoạn văn lịch sử: một chatbot có thể trả lời các câu hỏi về đoạn văn, việc ghi chú, hoặc cả hai. Ba ngày sau, các em làm bài kiểm tra không dùng tài liệu về ghi nhớ nguyên văn, hiểu và [[retrieval-spacing-interleaving|nhớ lại tự do]].

Ghi chú thắng chatbot trên cả ba thước đo, khoảng nửa độ lệch chuẩn về ghi nhớ và gần bốn phần mười về hiểu. Ghi chú cộng chatbot thắng chatbot đơn thuần ở hai trong ba thước đo và không làm gì cho việc nhớ lại tự do, và chỉ ghi chú thì mạnh hơn sự kết hợp. Trong điều kiện kết hợp, khoảng một phần tư học sinh chép đầu ra của chatbot vào ghi chú của mình. Học sinh vẫn đánh giá chatbot dễ hơn, hữu ích hơn và thú vị hơn việc viết.

Giảng viên có ở đây bằng chứng trực tiếp rằng một trợ lý đọc có thể thay thế việc đọc. Nếu mục đích của bài tập là hiểu một văn bản, [[writing-education|chính việc viết là việc hiểu]], và một công cụ trả lời các câu hỏi về đoạn văn đã loại bỏ phần luyện tập. Hãy giữ việc ghi chú. Nếu bạn cho phép dùng chatbot, hãy yêu cầu một thứ nó không thể cung cấp: một phép so sánh, một thách thức với văn bản, hay một bản tóm tắt viết sau khi đã đóng công cụ.

Xem thêm: [[ai-support-reading-comprehension|Hỗ trợ của AI cho việc đọc hiểu]]

**5. Thời gian học giảm 27%, và khả năng ghi nhớ giảm theo ([[generative-ai-reduced-study-time-math|Rismanchian và cộng sự, 2026]]).**

Một bảng dữ liệu mười năm từ nền tảng ALEKS, bao gồm 3,2 triệu lượt tương tác học tập và 12,2 triệu thời gian phản hồi bài đánh giá xếp lớp, cho thấy học sinh đã làm gì sau khi ChatGPT xuất hiện. Thiết kế so sánh các dạng bài có thể dán vào một chatbot (các bài toán đố dạng văn bản) với các dạng đòi hỏi thao tác một đồ thị bên trong nền tảng, trong cùng một chương trình.

Thời gian trên các bài dễ bị AI xử lý giảm 2,8% mỗi quý ở sinh viên đại học, tức 26,9% qua mười một quý. Học sinh trung học phổ thông giảm 31,3%, trung học cơ sở 9,0%, và học sinh lớp 5 không cho thấy thay đổi nào đo được. Sự suy giảm biến mất hoàn toàn dưới [[remote-proctoring|chế độ giám sát thi]], đây là phép thử quyết định: khi công cụ không sẵn có, học sinh dành đúng lượng thời gian cũ. Các mục ghi nhớ được giám sát cho thấy mức giảm tích lũy 25% trong khả năng có một câu trả lời đúng.

Độ dốc theo tuổi là một tín hiệu thiết kế cho các đội sản phẩm. Thời gian luyện tập là biến số vận động, và nó vận động mạnh nhất ở nơi nhiệm vụ dễ giao phó nhất. Với giảng viên, thời gian trên nhiệm vụ là một cảnh báo sớm rẻ tiền: một nhóm hoàn thành cùng những bài toán nhanh hơn nhiều có lẽ không học cùng một thứ.

Xem thêm: [[reducing-over-reliance|Giảm phụ thuộc quá mức vào AI]]

**6. Điểm bài tập về nhà tăng 18% trong khi điểm thi không dùng tài liệu giảm 20% ([[stromberg-generative-ai-learning-penalty-secondary-2026|Strömberg và cộng sự, 2026*]]).**

26.811 học sinh từ lớp 7 đến lớp 12 ở Trung Quốc, được theo dõi 30 tháng, với AI sinh tạo được áp dụng ở những thời điểm khác nhau giữa các nhóm. Điểm bài tập về nhà tăng 18% và thời gian hoàn thành giảm 30%, từ 64 xuống 45 phút. Các bài thi không dùng tài liệu hàng tháng giảm 20% so với trung bình cơ sở trong vòng sáu tháng, và các kỳ thi tuyển sinh có tính quyết định giảm 18% đến 24% sau khoảng hai năm.

Thời điểm cho thấy cơ chế. Khoảng 81% người dùng AI hoàn thành bài tập về nhà nhanh hơn cả học sinh không dùng AI nhanh nhất, rồi làm bài thi kém. Thiểu số giữ thời gian làm bài tập tương đương người không dùng học tốt như bất kỳ ai. Mất mát lớn nhất ở khoa học xã hội, rồi STEM, rồi ngôn ngữ, và lớn hơn ở những học sinh có thành tích cao.

Việc hoàn thành bài tập về nhà là một đại diện kém cho thành tích, và khoảng cách xuất hiện trong vòng sáu tháng, rất lâu trước khi kết quả thi tuyển sinh thay đổi. Giảng viên có thể hành động sớm hơn: giữ bằng chứng có tính điểm ở dạng không dùng tài liệu, và coi bài làm ở nhà là phần luyện tập mà thời gian hoàn thành của nó hiện ra rõ ràng.

Xem thêm: [[checking-whether-educational-ai-works|Kiểm tra xem AI giáo dục có hiệu quả hay không]]

**7. Mọi gia sư được thử nghiệm đều thất bại về sư phạm, và thất bại tệ hơn qua một cuộc hội thoại ([[hazra-safetutors-pedagogical-safety-2026|Hazra và cộng sự, 2026]]).**

SafeTutors thử nghiệm 11 gia sư, từ các mô hình trọng số mở 3,8B đến 72B cộng GPT-5-mini, trên toán, vật lý và hóa học, đối chiếu với một danh mục 11 chiều và 48 rủi ro phụ rút ra từ [[learning-theories|khoa học học tập]]. Các phạm trù thất bại của nó mang tính sư phạm: tiết lộ đáp án quá mức, củng cố hiểu lầm, và bỏ rơi [[scaffolding|giàn giáo]]. Mỗi điều trong số đó trông có vẻ hữu ích ngay lúc đó, vì học sinh nhanh chóng nhận được một câu trả lời đúng.

Mọi mô hình đều cho thấy tác hại sư phạm lan rộng. Các mô hình lớn hơn không an toàn hơn một cách đáng tin cậy, và tính hữu ích nói chung chỉ tương quan yếu với an toàn sư phạm. Tỷ lệ tác hại tăng từ 17,7% ở các trao đổi một lượt lên 77,8% ở các cuộc hội thoại năm đến tám lượt.

Các đánh giá một lượt không phải là bằng chứng về một gia sư an toàn, và các đội sản phẩm nên thiết kế việc kiểm nghiệm của mình quanh điều đó. Một mô hình vượt qua một phép kiểm tra hữu ích và an toàn một lần có thể thất bại ở phần lớn một cuộc hội thoại thật. Quản trị viên mua một gia sư cần ba câu trả lời: nó có giữ lại lời giải không, nó có dò xét các hiểu lầm không, và nó có trụ được qua một phiên học không. Một bản demo của nhà cung cấp về một lượt trao đổi không cung cấp điều nào trong số đó.

Xem thêm: [[pedagogical-safety|An toàn sư phạm]]

**8. Các vụ vi phạm dựa trên bằng chứng mỏng hơn những gì lời buộc tội gợi ý ([[munoz-misconduct-allegation-evidence-2026|Munoz và cộng sự, 2026]]).**

Munoz và cộng sự mã hóa mọi vụ vi phạm liên quan đến AI sinh tạo tại một trường đại học Úc trong ba năm: 1.162 vụ mang 1.855 mục bằng chứng, mỗi mục được đánh giá về độ liên quan, độ tin cậy và sức mạnh suy luận.

Các cáo buộc về AI sinh tạo tăng từ 11,9% số vụ vi phạm năm 2023 lên 36,9% năm 2025, trong khi tổng khối lượng vụ việc giữ nguyên. 58 vụ, tức 5% tổng số vụ GenAI, chỉ dựa trên lời khẳng định mà không có mục bằng chứng nào. Đầu ra của máy dò hiếm và yếu: các báo cáo Turnitin hay báo cáo tương đồng không có sức mạnh suy luận ở 73 mục, và đầu ra GPTZero độc lập có độ tin cậy thấp ở 69 mục. Bằng chứng mạnh nhất đến từ cuộc điều tra chứ không phải từ cáo buộc, với các lời thừa nhận trong phỏng vấn trực tiếp ở 410 mục đạt 97,2% mạnh. [[hallucination-risk|Tài liệu tham khảo bịa đặt]] là sự dịch chuyển cấu trúc lớn nhất, 22,3% số mục, tăng từ 10,4% năm 2023 lên 30,0% năm 2025.

Với quản trị viên, bài học là về thủ tục. Một vụ dựa trên điểm của máy dò sẽ không trụ được qua một lần khiếu nại, và một cuộc điều tra bắt đầu bằng công cụ thay vì bằng phỏng vấn tạo ra những hồ sơ yếu. Giảng viên có thể hành động dựa trên hiện vật cứ xuất hiện mãi: tài liệu tham khảo bịa đặt là phổ biến, và việc kiểm tra tài liệu tham khảo rất rẻ.

Xem thêm: [[should-we-use-ai-detectors|Sử dụng máy dò AI]]

**9. Sự tự tin của giáo viên về năng lực AI của mình hầu như không bám theo kỹ năng được đo ([[ai-literacy-assessment-misalignment|Zhang và cộng sự, 2026]]).**

288 giáo viên K-12 hoàn thành một khảo sát tự báo cáo về năng lực AI và một thước đo hiệu quả khách quan được xây trên cùng khung: Khái niệm, Sử dụng, Đánh giá và Đạo đức. Tương quan giữa hai thứ chạy từ 0,07 đến 0,24.

Phân tích hồ sơ tiềm ẩn tìm thấy sáu nhóm. 43 giáo viên tự đánh giá mình cao một cách nhất quán trong khi đạt điểm thấp hơn trên thước đo khách quan. 59 người cho thấy điều ngược lại. Số còn lại tập trung gần mức trung bình hoặc chia theo kinh nghiệm trước đó với AI.

Với các nhà phát triển giảng viên, [[self-assessment|tự đánh giá]] không phải là một phân tích nhu cầu. Một khảo sát hỏi giáo viên họ tự tin đến đâu sẽ cấp thừa cho người tự tin và phục vụ thiếu người ít nói, và những nhóm đó không phải là nhóm có năng lực và nhóm gặp khó khăn. Những nhiệm vụ thực hiện ngắn phân biệt được họ. Nhà nghiên cứu nên coi các tương quan thấp là một lời cảnh báo về đo lường: bất kỳ nghiên cứu nào về [[ai-literacy|năng lực AI]] được xây trên [[self-report-measures|tự báo cáo]] đều đang đo sự tự tin.

Xem thêm: [[faculty-development-ai|Phát triển giảng viên làm thay đổi thực hành]]

**10. Việc chấm điểm bằng AI trừng phạt những sinh viên viết kém hơn ([[ai-scoring-language-bias-physics|Feser và Tschisgale, 2026]]).**

Các lời giải thích vật lý của 116 học sinh trung học được 9 cách tiếp cận học máy và 2 cách tiếp cận mô hình ngôn ngữ lớn chấm điểm, rồi được so với điểm của chuyên gia con người. Mức đồng thuận với các chuyên gia chạy từ 67,2% đến 78,4%, nghe có vẻ chấp nhận được cho đến khi tách các lỗi ra.

Mọi cách tiếp cận đều đánh giá thấp sự hiểu khái niệm đối với những lời giải thích có chất lượng ngôn ngữ thấp hơn. Thiên lệch chỉ chạy một chiều: bài viết tốt hơn không bị thổi phồng. Mô hình này phản chiếu điều đã được báo cáo với chính các giáo viên vật lý, điều này gợi ý khó khăn nằm ở việc suy ra sự hiểu từ văn xuôi, với con người cũng như với mô hình.

Nhân viên đánh giá và các đội sản phẩm cần báo cáo tỷ lệ đánh giá thấp theo chất lượng ngôn ngữ, không chỉ mức đồng thuận tổng thể với chuyên gia, vì mức trung bình che giấu nhóm bị tổn hại. Với bất kỳ ai chấm điểm [[multilingual-learning|người học đa ngữ]], hãy chuyển các câu trả lời có chất lượng ngôn ngữ thấp sang [[human-in-the-loop-ai|việc xem xét của con người]] hoặc thiết kế những nhiệm vụ không phụ thuộc vào văn xuôi.

Xem thêm: [[ai-grading-fairness-reliability|Chấm điểm bằng AI công bằng và đáng tin cậy]]

## Mười nghiên cứu có gì chung

Ba nghiên cứu đo hai thứ cùng lúc: điều sinh viên tạo ra với công cụ, và điều họ làm được khi không có nó. Bastani, Rismanchian và Strömberg đều thấy hai thứ đó rẽ ra, và chỉ thước đo không có trợ giúp mới hành xử như việc học. Bốn nghiên cứu xoay quanh một lựa chọn thiết kế chứ không phải mô hình: các rào chắn trong Bastani, sư phạm được xây vào gia sư của Kestin, việc viết mà Kreijkes giữ lại trong nhiệm vụ, và bối cảnh nhiều lượt mà SafeTutors thử nghiệm. Ba nghiên cứu xem xét hệ thống quanh công cụ, nghĩa là bằng chứng được dùng trong các vụ vi phạm, cách năng lực giáo viên được đo, và những giả định ngôn ngữ trong [[automated-assessment|chấm điểm tự động]]. StudentBench thiết lập sự tương đương trên một bài kiểm tra chuẩn hóa, kết quả duy nhất mà một cỗ máy có thể dễ ngang bằng con người nhất. Bastani xuất hiện ở hai nhóm vì nó cung cấp cả khoảng cách lẫn cách sửa thiết kế.

Điều đó để lại ba câu hỏi đáng mang vào bất kỳ quyết định nào về môn học hay sản phẩm. Sinh viên nên làm được gì khi công cụ đã bị lấy đi? Hoạt động yêu cầu họ làm gì trong khi công cụ đang mở? Bằng chứng nào sẽ cho thấy sự khác biệt một tháng sau đó?

## Nơi bằng chứng này còn mỏng

Các nghiên cứu này chia sẻ [[limitations-in-aied-research|những giới hạn của nghiên cứu AIEd]] nói chung. Hai trong số lớn nhất được thực hiện ở Thổ Nhĩ Kỳ và Trung Quốc, ba ở Hoa Kỳ, một ở Anh, một ở Úc, và nghiên cứu về chấm điểm ở Đức. Một là một phép đánh giá các mô hình thương mại chứ không phải một nghiên cứu thực địa. Toán trung học chiếm ưu thế, tiếp theo là vật lý và tin học. Rất ít nghiên cứu xem xét [[humanities-education|viết trong nhân văn]] ở quy mô lớn, giáo dục nghề nghiệp, hay học sinh khuyết tật.

Chỉ bảng dữ liệu Trung Quốc và bảng ALEKS quan sát học sinh hơn hai năm sau khi áp dụng, và các tác giả Trung Quốc lập luận rằng những nghiên cứu ngắn hơn đánh giá thấp một cách hệ thống cái giá dài hạn. Sáu trong số các kết quả này là bản in trước hoặc bài làm việc chưa hoàn tất phản biện đồng đẳng: StudentBench, Rismanchian, Strömberg, SafeTutors, Zhang và Feser. Các nghiên cứu của Bastani, Kestin, Kreijkes và Munoz đã công bố trên các tạp chí có phản biện.

Các kết quả vô hiệu và tiêu cực hiếm trong tài liệu này, nên bản ghi đã công bố có lẽ nói quá mức độ thường xuyên AI giúp ích. Những nghiên cứu này là hướng dẫn tốt nhất hiện có về mười quyết định, và không nghiên cứu nào trong số đó giải quyết dứt điểm một câu hỏi.

## Đi tiếp ở đâu

[[does-ai-help-students-learn|AI có giúp học sinh học không?]] là tổng quan bằng chứng rộng hơn đứng sau những tuyên bố này. [[redesign-assessment-ai-era|Nên thiết kế lại đánh giá thế nào cho kỷ nguyên AI?]] đi xa hơn ở nửa phần đánh giá. Với các vụ liêm chính, [[reduce-ai-cheating|Làm thế nào để giảm việc gian lận bằng AI?]] bao quát bằng chứng về quy trình và chính sách. Với các phát hiện về phát triển chuyên môn, [[faculty-ai-competencies|Giảng viên cần những năng lực AI nào?]] là trang đồng hành, và [[addressing-common-misconceptions-ai-education|Làm thế nào để giải quyết những hiểu lầm phổ biến về AI trong giáo dục?]] xử lý những phản đối bạn có thể nghe từ đồng nghiệp.
