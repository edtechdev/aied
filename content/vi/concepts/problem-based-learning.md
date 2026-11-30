---
title: "Học tập dựa trên vấn đề (Problem-Based Learning)"
created: "2026-11-30T10:28:08-05:00"
updated: "2026-11-30T10:28:08-05:00"
type: concept
foundations: [critical-thinking]
pedagogy: [active-learning, collaborative-learning, scaffolding]
technology: [generative-ai]
discipline: [medical education, engineering education]
level: [higher ed]
confidence: high
translation_of: "concepts/problem-based-learning"
source_updated: "2026-11-29T09:15:00-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [project-based-learning, case-based-learning, active-learning, collaborative-learning, scaffolding, critical-thinking, metacognition, cognitive-offloading, authentic-assessment, generative-ai, ai-literacy, medical-education, engineering-education, higher-ed, productive-failure]
connected_articles: [chen-pbl-pjbl-genai-meta-analysis-2026, pbl-structural-conditions-ai-2026, educators-engagement-ai-pbl-review-2026, genai-simulate-patient-history-pbl-2026, learn-framework-responsible-genai-pbl-2026, ai-enhanced-pbl-chatgpt-scaffolding-2026, pbl-biomedical-engineering-genai-2026, ai-pbl-computational-thinking-2026, genai-counter-learner-groupthink-2025, dai-chatbots-problem-posing-primary-2026, jiang-chatgpt-inquiry-steam-review-2026, kim-ai-productive-failure-adult-2026, puech-pedagogical-steering-llm-productive-failure-2025, rhaimi-productivemath-2025, genai-scenario-based-healthcare-education-2026, chen-osman-preservice-physics-tpack-ctd-pbl-2026, facilitator-vs-ai-mediated-pbl-pharmacology-2026]
connected_faqs: [ai-help-hurt-collaborative-learning]
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Học tập dựa trên vấn đề (PBL)** — một sư phạm lấy người học làm trung tâm, trong đó sinh viên tiếp thu kiến thức và kỹ năng bằng cách làm việc để hiểu và giải quyết một vấn đề thực tế, thường có cấu trúc lỏng, với một người điều phối dẫn dắt quá trình tìm tòi thay vì truyền đạt nội dung. Trong kỷ nguyên AI, những đặc điểm cấu trúc của PBL — tìm tòi dựa trên vấn đề, [[collaborative-learning|kiến tạo tri thức cộng tác]], điều phối thay vì truyền đạt, và [[reflection|phản tư siêu nhận thức]] — đã nổi lên như chính những điều kiện mà dưới đó việc tích hợp [[generative-ai|AI sinh tạo]] trở nên có ích về mặt giáo dục thay vì mang tính thay thế.

## Những câu hỏi cần cân nhắc

- Trong học tập dựa trên vấn đề, *vấn đề* là động lực của [[curriculum-design|chương trình học]] — không phải một minh họa cho nội dung được dạy ở nơi khác. Bạn có thể nhớ lại một lần mình học được điều gì đó thật sâu sắc vì trước hết bạn đang giải quyết một vấn đề thực không?
- Những đặc điểm của PBL (tìm tòi dựa trên vấn đề, cộng tác, điều phối, phản tư) chính là những điều kiện mà dưới đó AI trở thành một đối tác có ích thay vì một lối tắt. Vì sao lại có thể như vậy?
- AI cắt đứt mối liên hệ giữa một sản phẩm được nộp và nỗ lực đã tạo ra nó — vấn đề "sản phẩm như vật đại diện". Đánh giá quá trình thay vì chỉ đánh giá sản phẩm giúp ích thế nào, và điều gì khiến việc [[assessment|đánh giá]] quá trình trở nên khó?
- PBL khởi nguồn từ giáo dục y khoa một phần vì năng lực nghề nghiệp cần phán đoán thích ứng, chứ không phải thực thi theo thói quen. Sự khác biệt giữa hai điều đó là gì, và AI thay đổi việc chúng ta đào tạo cho cái nào như thế nào?
- Nếu AI giờ có thể khiến những "vấn đề nan giải" và các ca thực tế phức tạp trở nên dễ tiếp cận hơn với nhiều sinh viên, điều gì có thể bị mất khi thử thách trở nên dễ chạm tới hơn?
- Một AI trong bối cảnh PBL nên vẽ ranh giới ở đâu giữa việc đưa ra một vấn đề, một gợi ý, hay một câu trả lời? Điều gì quyết định đâu là nước đi đúng vào một khoảnh khắc nhất định?

## Giới thiệu

PBL khởi nguồn từ giáo dục y khoa (Đại học McMaster, thập niên 1960) và từ đó lan sang [[medical-education|các ngành nghề sức khỏe]], kỹ thuật, và [[k-12]]. Người học chịu trách nhiệm chẩn đoán nhu cầu học tập của chính mình, xác định nguồn lực, và kiến tạo giải pháp, trong khi người điều phối làm giàn giáo cho quá trình. Khẳng định đặc trưng của PBL là *vấn đề* chính là động lực của chương trình — không phải một minh họa cho nội dung được dạy ở nơi khác mà là bối cảnh trong đó nội dung được học.

[[ngambi-ai-learning-ecosystems-domino-framework-2026|Ng'ambi và van der Merwe (2026)]] đưa ra một so sánh trực tiếp: mười cuộc trò chuyện dựa trên vấn đề duy trì được đối thoại và đạt tới lý giải sâu hơn, trong khi ba mươi cuộc trò chuyện thủ tục có cấu trúc sụp đổ thành hỏi–đáp–cảm ơn rồi kết thúc.

## PBL trong kỷ nguyên AI

[[research-methods-aied|Nghiên cứu]] cho thấy PBL đã trở thành một tâm điểm để suy nghĩ về việc tích hợp AI một cách có ích.

- **Những điều kiện cấu trúc của PBL khiến việc tích hợp AI trở nên có ích.** [[pbl-structural-conditions-ai-2026|Rowe (2026)]] lập luận rằng những đặc điểm cốt lõi của PBL — tìm tòi dựa trên vấn đề, kiến tạo cộng tác, điều phối, phản tư [[metacognition|siêu nhận thức]] — chính là những điều kiện mà dưới đó AI vận hành như một đối tác trong [[educational-development|phát triển chuyên môn]] thay vì một lối tắt vòng qua nó. Sự tương hợp này mang tính cấu trúc, không phải hồi cố: PBL được thiết kế quanh những điều kiện này trước khi AI tồn tại, bắt rễ từ sự thừa nhận rằng năng lực nghề nghiệp đòi hỏi phán đoán thích ứng chứ không phải thực thi theo thói quen.
- **AI nâng trần độ phức tạp của vấn đề.** Cùng lập luận đó cho rằng AI mở rộng loại vấn đề mà PBL có thể tiếp cận, khiến những "vấn đề nan giải" và các ca thực tế phức tạp trở nên dễ tiếp cận với những sinh viên trước đây không thể chạm tới chúng.
- **Vấn đề sản phẩm như vật đại diện.** AI cắt đứt mối liên hệ giữa một sản phẩm được nộp và [[student-engagement|sự tham gia]] đã tạo ra nó — một vấn đề mà PBL có vị thế tốt để giải quyết vì nó đánh giá *quá trình* và sự hiểu đã được thể hiện, không chỉ sản phẩm. Điều này nối PBL với [[authentic-assessment|đánh giá thực chất]] và [[process-oriented-assessment|đánh giá định hướng quá trình]], và với tài liệu về [[cognitive-offloading|phụ thuộc quá mức]].

Phân tích tổng hợp ba tầng gộp PBL được GenAI hỗ trợ với học tập dựa trên dự án giữ hiệu năng sản phẩm và giải pháp trong một mô hình riêng chính vì nó đo đầu ra cộng tác người–AI thay vì học tập được nội hóa, và ước lượng đó là lớn nhất mà các nhà tổng quan báo cáo (g = 1.958) trong khi chỉ dựa trên sáu nghiên cứu và mang một khoảng dự báo 95% xấp xỉ [−0.740, 4.656] vắt qua số không — dạng [[quantitative-research|định lượng]] của lời cảnh báo về sản phẩm như vật đại diện ở trên ([[chen-pbl-pjbl-genai-meta-analysis-2026|Chen và cộng sự 2026]]).
- **ChatGPT như [[scaffolding|giàn giáo thích ứng]].** [[ai-enhanced-pbl-chatgpt-scaffolding-2026|La Sunra và cộng sự (2026)]] cho thấy ChatGPT được tích hợp như giàn giáo thích ứng trong một khuôn khổ PBL có AI tăng cường để cải thiện [[critical-thinking|tư duy phản biện]] và [[personalized-learning|học tập cá nhân hóa]] ở K-12 (120 học sinh lớp tám). Cách làm này coi AI như một hỗ trợ nằm bên trong PBL thay vì một cỗ máy trả lời.
- **Một tác tử gieo tranh luận có thể chống lại tư duy nhóm.** Một tác tử genAI được phát ngôn ở ba thời điểm định trước trong một phiên PBL liên ngành đã đưa vào những quan điểm gây tranh cãi, và sinh viên báo cáo rằng việc phản bác nó cho họ một cách được xã hội chấp nhận để lên tiếng, với sự bất đồng kích thích phản tư ngay cả khi họ bác bỏ các phản hồi của tác tử ([[genai-counter-learner-groupthink-2025|Wiss và cộng sự (2025)]]).
- **Bằng chứng bán thực nghiệm từ đào tạo giáo viên trước khi vào nghề.** [[chen-osman-preservice-physics-tpack-ctd-pbl-2026|Chen và Osman (2026)]] so sánh một học phần CTD-PBL tám tuần có AI hỗ trợ với giảng dạy thông thường trên 130 giáo viên [[physics-education|vật lý]] dự bị năm thứ ba (65 người mỗi điều kiện), với DeepSeek được dùng qua các mẫu prompt đặc thù theo nhiệm vụ như một giàn giáo có giới hạn — tạo ý tưởng bài học, tổ chức nguồn lực, so sánh cách lý giải, các prompt phản hồi đồng đẳng và lập kế hoạch chỉnh sửa — và mọi đầu ra của AI đều phải vượt qua kiểm chứng về độ chính xác nội dung, tính phù hợp sư phạm, tính khả thi và [[ethics|đạo đức]] trước khi đi vào một sản phẩm giảng dạy. Nhóm học phần báo cáo [[tpack|TPACK]] sau kiểm tra cao hơn (M = 4.04 so với 3.40, d = 1.02) và [[problem-solving|giải quyết vấn đề cộng tác]] được cảm nhận cao hơn (M = 3.62 so với 3.05, d = 0.88), và các hiệu ứng tương tác lớn nhất rơi vào việc xây dựng tri thức chung và điều tiết xã hội — đúng những chiều của quá trình cộng tác mà lập luận cấu trúc ở trên dự đoán AI nên củng cố thay vì cắt ngắn. Các tác giả nói rõ rằng AI không được tách ra như một biến độc lập: sự thay đổi khác biệt gắn với toàn bộ điều kiện gồm nhiệm vụ dựa trên vấn đề, cộng tác có cấu trúc, giàn giáo của [[teacher-role|giảng viên]], [[peer-assessment|phản hồi đồng đẳng]] và chỉnh sửa có phản tư, và cả hai kết quả đều là nhận thức [[self-report-measures|tự báo cáo]] chứ không phải thực hành được quan sát.
- **Các khuôn khổ sử dụng có trách nhiệm.** [[learn-framework-responsible-genai-pbl-2026|Uden & Hwang (2026)]] đề xuất khuôn khổ **LEARN** dựa trên khoa học thần kinh ([[lifelong-learning|Học tập suốt đời]], Engagement, Active Processing, Reflection, Neuro-based Design) để đặt nền tảng đạo đức cho việc dùng AI sinh tạo trong PBL, chống lại [[cognitive-offloading|giảm tải nhận thức]] và sự xói mòn liêm chính.
- **Các triển khai theo lĩnh vực.** Các khuôn khổ PBL cho [[engineering-education|kỹ thuật y sinh]] dùng GenAI để tóm tắt và hỗ trợ viết mã với các gói tái lập ([[pbl-biomedical-engineering-genai-2026|Nnamdi và cộng sự 2026]]); PBL có AI hỗ trợ tăng cường [[computational-thinking|tư duy tính toán]] trong [[educational-robotics|robot học]] ([[ai-pbl-computational-thinking-2026|PBL có AI hỗ trợ cho tư duy tính toán]]); và bệnh nhân ảo được genAI hỗ trợ hỗ trợ các buổi hướng dẫn khai thác bệnh sử ([[genai-simulate-patient-history-pbl-2026|Mool và cộng sự 2026]]).
- **Tổng hợp bằng chứng.** [[educators-engagement-ai-pbl-review-2026|Amdan và cộng sự (2026)]] [[meta-analysis-systematic-review|tổng quan hệ thống]] 50 nghiên cứu (2015–2024) về việc các nhà giáo dục tham gia với AI trong PBL trong một khuôn khổ [[human-ai-collaboration|tương tác người–máy]].
- **GenAI trong PBL dựa trên kịch bản.** [[genai-scenario-based-healthcare-education-2026|Neto và cộng sự (2026)]] đưa học tập dựa trên vấn đề vào nhóm các cách tiếp cận dựa trên kịch bản trong tổng quan hệ thống của họ về GenAI trong giáo dục sức khỏe, phát hiện rằng [[prompt-engineering|thiết kế prompt]] vận hành như một đặc tả giảng dạy và rằng cộng tác người–AI lai vượt trội hơn các cách tiếp cận hoàn toàn tự động. Bài tổng quan nhấn mạnh nhu cầu căn chỉnh mạnh hơn nội dung được sinh ra với các khuôn khổ giảng dạy và những thực hành đặt prompt có thể tái lập hơn trong các bối cảnh PBL.

- **Việc rút dần theo từng bước biến lựa chọn cuối cùng thành một nhiệm vụ phán đoán.** Trong [[abril-jimenez-human-centred-engineering-genai-2026|Abril-Jimenez và cộng sự (2026)]], 105 sinh viên kỹ thuật năm thứ hai dùng GenAI để khám phá một vấn đề và xây dựng nguyên mẫu, rồi chọn một giải pháp với các công cụ bị hạn chế có chủ đích và các tiêu chí được đặt trước. Các tác giả ghi công cho sự hạn chế đó, không phải cho công cụ, về việc đánh giá phản biện.

- **AI có thể mang việc truyền đạt kiến thức của người hướng dẫn nhưng không mang được điều tiết xã hội của việc học nhóm.** Trong một bán thực nghiệm dược học bốn tuần, [[facilitator-vs-ai-mediated-pbl-pharmacology-2026|Shetty & Rao (2026)]] phát hiện PBL có AI trung gian ngang bằng với PBL do người điều phối dẫn dắt về thu hoạch học thuật (p giữa các nhóm = 0.474), trong khi các nhóm do người điều phối dẫn dắt giữ được lợi thế về động lực nhóm (26.51 so với 24.74, p = 0.035) và tư duy phản biện (14.75 so với 13.09, p < 0.001).

Bằng chứng từ điểm thi giờ nằm bên cạnh những lập luận thiết kế đó, trong một thiết kế không thể tách riêng AI. Trong một nghiên cứu tự đối chứng trên 121 sinh viên y khoa cấp cứu năm thứ tư, điểm thi cuối kỳ qua hai giai đoạn giảng dạy là 68.97 với PBL có ChatGPT hỗ trợ so với 60.23 trước đó, chênh lệch trung bình 8.74 (95% CI 7.16–10.31), và tỷ lệ đạt tăng từ 55.4% lên 78.5% ([[cheng-chatgpt-problem-based-learning-emergency-medicine-2026|Cheng và cộng sự, 2026]]). Các tác giả nói rõ rằng PBL và ChatGPT xuất hiện cùng nhau, theo một thứ tự cố định, trên những chủ đề khác nhau, nên mức tăng gắn với toàn bộ điều kiện chứ không phải với mô hình.

## PBL so với các sư phạm liên quan

PBL gần gũi với [[project-based-learning|học tập dựa trên dự án]] — cả hai đều lấy người học làm trung tâm và lấy vấn đề/bối cảnh làm động lực — nhưng PBL lấy một *vấn đề* có cấu trúc lỏng làm trung tâm, mà giải pháp của nó đòi hỏi tìm tòi và kiến tạo tri thức, trong khi học tập dựa trên dự án lấy việc tạo ra một *sản phẩm* hay dự án hữu hình làm trung tâm. PBL cũng gần gũi với học tập dựa trên ca và [[inquiry-based-learning|học tập dựa trên tìm tòi]], những cách tiếp cận chia sẻ cấu trúc lấy vấn đề làm động lực và do người điều phối dẫn dắt. Lập luận cấu trúc cho việc tích hợp AI có ích áp dụng cho bất kỳ sư phạm nào chia sẻ những đặc điểm này, không chỉ PBL.

[[case-based-learning|Học tập dựa trên ca]] là người hàng xóm gần hơn: nó bắt đầu từ một ca đã được chuẩn bị sẵn và một mục tiêu giảng dạy xác định, trong khi PBL để vấn đề mở hơn và việc tìm tòi do sinh viên dẫn dắt.

## Vì sao PBL quan trọng với việc tích hợp AI

Bởi PBL đặt quá trình, sự cộng tác và sự hiểu được thể hiện lên trước việc tạo ra sản phẩm, nó là một ngôi nhà tự nhiên cho [[ai-literacy|việc sử dụng AI có trách nhiệm]]: sinh viên học *với* AI như một đối tác thay vì học *từ* AI như một vật thay thế. Vai trò của người điều phối và việc thiết kế vấn đề trở thành những đòn bẩy quyết định liệu AI hỗ trợ việc học hay chiếm chỗ của nó — cùng những mối quan tâm về [[human-in-the-loop-ai|giám sát của con người]] và thiết kế đánh giá vốn tái diễn khắp lĩnh vực.

### Thất bại có ích và PBL

[[productive-failure|Thất bại có ích (PF)]] chia sẻ cốt lõi [[constructivist|kiến tạo]] của PBL — [[learners|người học]] tiếp xúc với vấn đề trước khi được giảng dạy — nhưng khác về cấu trúc: PF cố ý giữ lại việc giảng dạy và giàn giáo cho đến *sau* khi người học vật lộn để tạo ra giải pháp, trong khi PBL nhúng việc điều phối suốt quá trình. Tài liệu về PF trong kỷ nguyên AI ảnh hưởng trực tiếp đến cách AI nên hành xử bên trong các bối cảnh dựa trên vấn đề: [[kim-ai-productive-failure-adult-2026|Kim và cộng sự (2026)]] cho thấy AI nên bảo tồn [[desirable-difficulties|sự vật lộn có ích]] bằng hỗ trợ phi chỉ dẫn qua các giai đoạn của PF; [[puech-pedagogical-steering-llm-productive-failure-2025|Puech và cộng sự (2025)]] chứng minh rằng các [[llm|LLM]] [[intelligent-tutoring|dạy kèm]] có thể được lái để giữ lại câu trả lời và khơi ra nhiều lần thử giải pháp; và [[rhaimi-productivemath-2025|ProductiveMath]] dùng AI để giúp thiết kế những vấn đề kiểu PF/PBL chất lượng cao. Câu hỏi thiết kế — khi nào AI nên đưa ra một vấn đề, một gợi ý, hay một câu trả lời — được chia sẻ giữa cả hai [[pedagogy|sư phạm]].

## Những hiểu lầm phổ biến

- **"Kết quả của PBL nên được gộp chung với kết quả của học tập dựa trên dự án."** Phân tích tổng hợp ba tầng giữ **hiệu năng sản phẩm và giải pháp trong một mô hình riêng** chính vì nó đo **cộng tác người–AI** thay vì lập luận của chính người học. Gộp chúng sẽ quy một sản phẩm được tạo ra cùng nhau cho sinh viên.
- **"Lợi ích cộng tác là một tác dụng phụ của việc dùng AI."** Một nghiên cứu phát hiện giải quyết vấn đề cộng tác được cảm nhận cao hơn (**M = 3.62 so với 3.05, d = 0.88**) và giải quyết vấn đề chung (**3.40, d = 1.02**), với **các hiệu ứng tương tác lớn nhất rơi vào xây dựng tri thức chung và điều tiết xã hội** — những chiều của quá trình cộng tác mà thiết kế dự đoán. Cơ chế là sự cộng tác có cấu trúc, không phải công cụ.
- **"PBL có AI chủ yếu tiết kiệm thời gian cho người điều phối."** Những lợi ích đo được nằm ở chất lượng quá trình trên những chiều chỉ tồn tại khi cấu trúc nhóm được thiết kế cho chúng. Một triển khai PBL thêm AI mà không cấu trúc việc xây dựng tri thức chung thì không nên kỳ vọng cùng hiệu ứng đó.
