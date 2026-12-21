---
title: "Giáo dục mở (Open Education)"
created: "2026-11-30T10:28:08-05:00"
updated: "2026-11-30T10:28:08-05:00"
translation_of: "concepts/open-education"
source_updated: "2026-11-22T12:10:00-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
type: concept
technology: [open-source, generative-ai]
pedagogy: [active-learning, collaborative-learning]
foundations: [curriculum-design]
institutions: [educational-policy-ai, governance]
ethics: [equity-in-ai-education]
audience: [instructors, administrators, policymakers, curriculum designers]
level: [higher ed, adult learning]
confidence: high
connected_resources: [okstate-ai-oer-case-studies-doers-2026]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [open-source, legal-issues-and-risks, regulation, generative-ai, educational-policy-ai, governance, equity-in-ai-education, curriculum-design, active-learning, collaborative-learning, authentic-assessment, sustainability, global-south, ai-literacy, digital-divide, accessibility, change-management]
connected_articles: [beznosko-local-ai-rag-physics-oer-2026, powell-chatbot-enhanced-oer-composition-2026, jordan-faculty-ai-oer-creation-2025, tlili-double-edged-sword-oer-generative-ai-2026, atenas-oer-digital-public-goods-2026, deimann-rethinking-openness-ai-2026, clinton-lisell-open-pedagogy-ai-tools-2026, duan-open-educational-practices-evolution-2026, guo-teachers-ai-literacy-open-education-practices-2026, rodes-paragarino-oer-generative-ai-framework-2026, gonzalez-miy-active-learning-mentoring-ai-oer-2026, ryu-developing-ai-literacy-oer-2026, ahmadfard-interactive-oer-review-2026, patino-ai-international-cooperation-open-education-2026, peng-personalized-recommendation-oer-2026, panda-editorial-digital-transformation-open-education-2026, salhab-integrating-generative-open-educational-practices-2026, bachtiar-personalized-learning-distance-education-impact-2026]
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Giáo dục mở** — phong trào và thực hành giảng dạy bằng nội dung được cấp phép mở, cùng nền sư phạm coi người học là người sản xuất nội dung thay vì người tiêu thụ. Hai hiện vật của nó là tài nguyên giáo dục mở và bài tập sư phạm mở; giấy phép là thứ làm cho việc tái sử dụng trở nên hợp pháp, và tuyên bố của nó là vừa giảm chi phí vừa mở rộng quyền tác giả. [[generative-ai|AI sinh tạo]] giờ đây gây sức ép lên cả ba: nó làm sụp đổ chi phí tạo nội dung, nó làm mờ ai là tác giả của một tài nguyên được phối trộn, và nó cho các thể chế một lựa chọn thay thế rẻ tiền cho tài sản chung mà họ được yêu cầu tài trợ.

## Những câu hỏi cần cân nhắc

- Nếu một mô hình có thể soạn một đơn vị bài học trong vài phút, điều gì còn biện minh cho giấy phép, dấu vết ghi công và quy trình duyệt xét mà nội dung mở mang theo?
- Một tài nguyên có thể mở về giấy phép mà đóng trong thực tế: tệp có thể tải xuống nhưng khóa học xung quanh nó giả định có một phòng thí nghiệm, một ngôn ngữ hoặc một kết nối mà người học không có. Bạn đang đo sự mở nào khi báo cáo mức độ áp dụng?
- Sư phạm mở yêu cầu người học công bố sản phẩm của mình. Ai sở hữu thứ mà người học tạo ra bằng một công cụ tạo sinh, ai đồng ý cho việc công bố đó, và ai gánh chi phí khi nó sai?
- [[ai-literacy|Năng lực AI]] của [[teacher-role|giáo viên]] dự báo [[pedagogy|thực hành giảng dạy]] mở, nhưng mối quan hệ này yếu đi khi hỗ trợ thể chế tăng lên. Sự đảo ngược đó hàm ý gì về các chương trình đào tạo được xây trên giả định rằng hỗ trợ chỉ có tác dụng tích cực?
- Nếu văn bản do AI tạo ra không thể được bảo hộ bản quyền, liệu một sách giáo trình do máy viết có tự động là mở, và điều đó tác động thế nào đến lập luận về tài trợ công cho OER?

## Giới thiệu

Giáo dục mở không phải là [[open-source|mã nguồn mở]], và sự nhầm lẫn này gây tổn thất cho cả hai. Mã nguồn mở nói về **các hiện vật mà một nhà phát triển phát hành và cấp phép**, chủ yếu là mã, trọng số mô hình và bộ dữ liệu, để một hệ thống có thể được cấp phép, kiểm toán, sửa đổi và triển khai lại. Giáo dục mở nói về **những gì một giáo viên giao và những gì một người học tạo ra**, và việc cấp phép của nó tồn tại để một thể chế thứ hai có thể thay thế, dịch, phối trộn hoặc sửa một tài nguyên mà không cần xin phép. Hai bên chia sẻ một bộ máy pháp lý (Creative Commons trong giáo dục; các giấy phép phần mềm thoáng trong mã), một mô hình sản xuất (các cộng đồng tình nguyện và cộng đồng được tài trợ bằng quỹ), và giờ đây là một đối thủ chung trong AI sinh tạo, mà năng lực sản xuất hiện vật gần như miễn phí làm lung lay lập luận kinh tế của cả hai.

Chúng khác nhau ở chỗ quan trọng. Một bản phát hành mã nguồn mở được đánh giá bằng việc hệ thống có thể được xây dựng lại và kiểm tra hay không. Một tài nguyên mở được đánh giá bằng việc một giáo viên với những người học khác, một ngôn ngữ khác và một ngân sách khác có thực sự dùng được nó hay không — điều này là một khẳng định sư phạm chứ không phải kỹ thuật, và đó là lý do vì sao giáo dục mở luôn mang theo một lập luận về thực hành song song với lập luận về cấp phép. [[deimann-rethinking-openness-ai-2026|Deimann và Lukács (2026)]] đưa ra phiên bản sắc bén nhất của luận điểm đó: sau hai mươi lăm năm vận động cho sự mở, thể chế ở trung tâm giáo dục vẫn nguyên vẹn, bởi phong trào tập trung vào các tuyên ngôn và các dự án ngách.

Tài liệu thời đại AI vì thế nói về ba điều cùng lúc: tài nguyên, thực hành, và liệu một trong hai có tồn tại được khi việc tạo sinh gần như miễn phí. Về tài nguyên, các câu hỏi là ai làm ra nó, ai cấp phép cho nó, và liệu một tài nguyên do AI viết có được tính hay không. Về thực hành, các câu hỏi là sư phạm mở đòi hỏi gì ở người học và liệu nó có dạy cho họ điều gì đo lường được hay không.

## Sự mở thực sự bao gồm những gì

Tài nguyên giáo dục mở là nội dung được phát hành theo một giấy phép cho phép tái sử dụng, chỉnh sửa, phối trộn và phân phối lại. Mọi thứ khác trong lĩnh vực đều là hệ quả của sự cho phép đó và của nghĩa vụ ghi công nó. [[gonzalez-miy-active-learning-mentoring-ai-oer-2026|González Miy (2026)]] cho thấy nghĩa vụ đó trông như thế nào trong một dự án nhỏ: mười một người tham gia làm việc trực tuyến trong hai tuần đã tạo ra một trang web sáu trang, một [[conversational-ai|chatbot]], một sách hướng dẫn và năm video hướng dẫn, phát hành theo CC BY-NC-SA, và gói kết quả đạt điểm cao về tính minh bạch nhưng chỉ đạt mức trung bình về cấp phép, khả năng tái lập, khả năng thích ứng và khả năng tiếp cận. Mở trên danh nghĩa, mở một phần trong sử dụng.

Tài liệu về cấp phép rất chi tiết bởi các thất bại cũng rất chi tiết. [[ryu-developing-ai-literacy-oer-2026|Ryu (2026)]] xây dựng một [[rubrics|rubric]] bảy nguyên tắc để duyệt xét tài liệu năng lực AI được cấp phép mở, từ một mẫu có mục đích gồm mười sáu bài báo cốt lõi, một phần mở rộng mười bảy bài và ba mươi sáu tài liệu tham chiếu có mục tiêu. [[atenas-oer-digital-public-goods-2026|Atenas, Farrow, Caldwell, Costello và Havemann (2026)]] lập luận rằng đơn vị quản trị nên chuyển từ tài nguyên sang hạ tầng lưu trữ nó, vì một tài sản chung gồm các tệp riêng lẻ mà không có nền tảng được duy trì là một vấn đề phân mảnh chứ không phải một tài sản chung.

## Sự sụp đổ của chi phí tạo sinh và bước ngoặt hàng hóa công số

Sản xuất khóa học là nơi sự dịch chuyển đã đo lường được: [[mooc-to-maic|MAIC]] báo cáo việc sản xuất [[online-teaching-and-learning|MOOC]] sụp từ khoảng \$25,000 và 60 giờ mỗi khóa xuống dưới \$2 và 30 phút nhờ tạo sinh [[agentic-ai|đa tác tử]] dựa trên [[llm|LLM]]. Nếu chi phí sản xuất tiến gần bằng không, lập luận rằng OER tiết kiệm tiền sẽ mất sức mạnh, và điều còn lại là tự do cấp phép, khả năng kiểm chứng và bảo đảm chất lượng.

 [[tlili-double-edged-sword-oer-generative-ai-2026|Tlili, Farrow, Bozkurt, Amiel, Wiley và Downes (2026)]] tổ chức sự dịch chuyển đó quanh năm câu hỏi định khung và đi đến một cách đọc pháp lý gây bất an. Vì Cơ quan Bản quyền Hoa Kỳ coi chỉ riêng prompt là không đủ để tạo quyền tác giả, một tài nguyên hoàn toàn do AI tạo ra có thể rơi vào phạm vi công cộng và, theo một cách đọc chặt chẽ, đủ điều kiện là mở theo mặc định. Thuật ngữ của họ cho thất bại ngược lại là openwashing (tẩy trắng mở), khi một hiện vật được trình bày là mở trong khi dữ liệu huấn luyện, đường ống xử lý hoặc giấy phép của nó thì không. Câu hỏi về quyền tác giả trước hết cũng là một câu hỏi pháp lý trước khi là câu hỏi về cấp phép, và [[legal-issues-and-risks|khía cạnh pháp lý và bản quyền]] liên quan đến hành vi sai trái nhiều như đến quyền sở hữu.

Phản ứng chính sách trong tài liệu này là phân loại lại. Atenas và cộng sự đề xuất coi OER như hàng hóa công số, điều này chuyển biện pháp từ việc sản xuất thêm nội dung sang việc xây dựng hạ tầng phi thương mại được quản trị công khai. Họ đo hạ tầng đó theo các nguyên tắc ROAM-X và các chuẩn dữ liệu FAIR, và mô tả một bối cảnh đã có hơn hai tỷ tác phẩm được cấp phép mở và 303 Chỉ số Tính phổ quát Internet. Đó là một sự chuyển hướng có thể biện minh cho một phong trào đã dành hai thập kỷ cho sản xuất nội dung.

Lập luận thể chế cho sự mở cũng được đưa ra trên nền tự chủ. [[panda-editorial-digital-transformation-open-education-2026|Panda (2026)]] lập luận trong một bài xã luận rằng chuyển đổi số trong học tập mở và linh hoạt là chuyển đổi sư phạm chứ không phải tiếp nhận công nghệ, và một công nghệ chỉ giành được tín nhiệm khi nó phù hợp với một nền sư phạm thích hợp trong một bối cảnh địa phương. [[rodes-paragarino-oer-generative-ai-framework-2026|Rodés-Paragarino và Atenas (2026)]] biến điều đó thành một khuôn khổ bảy trụ cột cho việc tích hợp OER và AI sinh tạo một cách có trách nhiệm, xây từ phân tích tài liệu cộng với thẩm định của chuyên gia và một hội thảo có sự tham gia của 81 người tại Bilbao vào tháng 12 năm 2025.

## Sư phạm mở và bước ngoặt thực hành

Sư phạm mở chuyển người học từ người tiêu thụ sang người đóng góp: một bài tập tạo ra thứ được công bố, được cấp phép và có thể tái sử dụng. [[clinton-lisell-open-pedagogy-ai-tools-2026|Clinton-Lisell (2026)]] cung cấp phép thử sạch nhất của lĩnh vực cho ý tưởng này. Hai lớp của một khóa [[early-childhood-elementary-ai-education|phát triển trẻ em]] nhập môn cùng cập nhật một sách giáo trình, một trong hai lớp có dùng công cụ AI sinh tạo. Trên 113 bài tập, sinh viên ở cả hai lớp báo cáo kỹ năng [[information-and-media-literacy|năng lực thông tin và truyền thông]] tăng lên, và mức tăng không phân biệt được về mặt thống kê giữa hai lớp: hiệu ứng thời gian F(1, 84) = 47.30, p < 0.001, partial η2 = 0.36, so với tương tác thời gian × lớp F(1, 84) = 0.04, p = 0.85. Lớp có AI hoàn thành nhiều bài hơn và đạt điểm thấp hơn một chút, 174.73 so với 173.86 trên 180.

Thực hành có một tài liệu riêng về mức độ trưởng thành. [[duan-open-educational-practices-evolution-2026|Duan (2026)]] sàng lọc 540 bản ghi xuống còn mười bốn mô hình thực hành giáo dục mở theo [[meta-analysis-systematic-review|PRISMA]] 2020, so sánh chúng trên ba chiều, và kết luận rằng AI sinh tạo nằm bên dưới các mô hình đã hình thành chứ không thay thế chúng — một lập luận mà bài báo đặt đối chiếu với [[tpack|TPACK]]. [[ahmadfard-interactive-oer-review-2026|Ahmadfard (2026)]] đi đến kết luận tương tự về tính tương tác trong một tổng quan có cấu trúc kéo dài từ năm 1970: các tính năng tương tác là một lập luận thiết kế nhiều hơn là một hiệu ứng đã được chứng minh, và các kích thước hiệu ứng mạnh nhất mà nó báo cáo được vay từ công trình [[physics-education|giáo dục vật lý]] trước đó chứ không được đo trong OER.

Hai nghiên cứu tiếp theo cho thấy tầng thực hành trở thành tầng quản trị nhanh đến mức nào. [[patino-ai-international-cooperation-open-education-2026|Patiño, Martínez-Pérez, Ramírez-Montoya và Miranda (2026)]] ghi lại một chương trình cư trú của UNESCO và ICDE với 110 người tham gia từ 13 quốc gia trong 10 nhóm, nhưng cơ sở khảo sát của họ là 72 phản hồi từ 54 tổ chức mà không có tỷ lệ phản hồi, một sự hỗ trợ mỏng cho một lộ trình hướng tới Chương trình Nghị sự 2030 của Liên Hợp Quốc. Và [[guo-teachers-ai-literacy-open-education-practices-2026|Guo, Lu và Gao (2026)]] khảo sát 512 giáo viên trên 30 tỉnh của Trung Quốc về việc năng lực AI có chuyển thành thực hành giảng dạy mở hay không, tìm thấy một đường dẫn gián tiếp qua hành vi đổi mới là 0.218 khi hỗ trợ thể chế thấp, giảm xuống mức 0.042 không có ý nghĩa khi hỗ trợ cao.

Vấn đề cấp phép là nơi thực hành mở và [[generative-ai|AI sinh tạo]] va chạm trong lĩnh vực. [[jordan-faculty-ai-oer-creation-2025|Jordan và cộng sự (2025)]] trả tiền cho bảy giảng viên để xây tài liệu mở bằng ChatGPT trong một nhóm tám tuần, và phát hiện sản phẩm của chính chương trình không thể mang giấy phép Creative Commons: văn bản do mô hình tạo ra bước vào phạm vi công cộng mà không có quyền tác giả để một giấy phép có thể gắn vào. Họ lập luận cần tách tầng được cấp phép khỏi tầng do mô hình tạo ra. Một cách tiếp cận thứ hai giữ mô hình bên trong khóa học: [[powell-chatbot-enhanced-oer-composition-2026|Powell và cộng sự (2026)]] huấn luyện một trợ lý viết trên một sách giáo trình mở và các tài liệu khóa học của nó, để trợ lý mở rộng tài nguyên thay vì thay thế nó, và [[beznosko-local-ai-rag-physics-oer-2026|Beznosko và cộng sự (2026)]] cho thấy động thái tương tự trên phần cứng cục bộ, tạo câu hỏi kiểm tra từ tài liệu của giảng viên mà không gửi gì cho một nhà cung cấp.

## Công bằng, tính bền vững và Nam bán cầu

Lập luận [[equity-in-ai-education|công bằng]] cho nội dung mở là lập luận lâu đời nhất: một tài nguyên không có giá thì không thể bị loại ra ngoài vì giá. Đó cũng là lập luận dễ được khẳng định nhất và ít được kiểm chứng nhất. Các phiên bản thời AI thận trọng hơn. Atenas và cộng sự định khung OER như một đòn bẩy cho các cộng đồng bị gạt ra ngoài lề và cho sự tham gia có ý nghĩa vào việc thu thập dữ liệu, đồng thời cảnh báo rằng việc phụ thuộc quá mức vào tài nguyên được tạo sinh có nguy cơ làm mất giá [[creativity|sáng tạo]] và phán đoán của con người. Tlili và cộng sự gọi tên các cơ chế mà việc tạo sinh làm suy giảm đòn bẩy đó: lỗi dịch, thiên kiến dữ liệu huấn luyện, và một vòng lặp [[hallucination-risk|ảo giác]] trong đó nội dung được tạo ra lại được tái chế vào dữ liệu huấn luyện cho mô hình tiếp theo.

Tính bền vững xuất hiện hai lần, với tư cách tài trợ và với tư cách năng lượng. Lập luận hàng hóa công số về bản chất là một lập luận về tính bền vững: một tài sản chung phân mảnh gồm các tệp được tài trợ bằng quỹ không sống lâu hơn các khoản tài trợ của nó, trong khi hạ tầng được quản trị công khai thì có thể. Lập luận môi trường xuất hiện trong tài liệu rộng hơn về sự mở và trong [[sustainability|tính bền vững]], nơi việc báo cáo chi phí suy luận của mô hình được coi là một nghĩa vụ của thực hành mở chứ không phải một điều nghĩ sau.

Chiều [[global-south|Nam bán cầu]] là nơi bằng chứng mỏng nhất. Các trường hợp ngoài phương Tây trong lô này là thật nhưng ít: một chương trình cư trú hợp tác Mỹ Latinh, giáo viên các trường đại học mở Trung Quốc, và một cách định khung hạ tầng như điều kiện tiên quyết cho sự tham gia. Các khẳng định rằng sự mở tự động tái phân phối năng lực không được các nghiên cứu này ủng hộ, và một số trong đó nói thẳng như vậy.

## Nơi hệ thống viết và gợi ý gặp lập luận

Hai bài báo trong lô này nói về hệ thống sản xuất chứ không phải chính sách. [[peng-personalized-recommendation-oer-2026|Peng (2026)]] phát triển một hệ gợi ý lai sâu cho OER và báo cáo độ chính xác 93.6 phần trăm, độ xác 92.5 phần trăm, độ phủ 91.0 phần trăm và điểm F1 90.2 trên 2.400 bản ghi tương tác. Bảng so sánh của chính bài báo cho thấy một baseline BERT4Rec đạt F1 90.8 với độ phủ bằng nhau, và phần mô tả bộ dữ liệu để số người dùng, số mục và độ thưa như những chỗ giữ chỗ. Khẳng định về mô hình hóa là khiêm tốn; mô thức thì quen thuộc, ở chỗ một bước tiến so với một baseline mạnh nhỏ hơn tiêu đề.

Bài thứ hai là một lời nhắc rằng một hệ thống tạo sinh có thể mở mà nội dung của nó thì đóng. OATutor ghép một bộ mã của MIT với các văn bản đại số OpenStax CC BY, nghĩa là giấy phép của mã và của nội dung phải được giữ tương thích ngay từ thiết kế. Nghĩa vụ kỹ thuật đơn lẻ đó là hình thức thực tiễn rõ nhất của quan hệ giữa mã nguồn mở và giáo dục mở: đối tượng khác nhau, cùng một bộ máy pháp lý, và một ràng buộc tương thích rơi vào người lắp ghép cả hai.

## Những hiểu lầm phổ biến

**"Giáo dục mở và mã nguồn mở là cùng một sự mở."** Chúng chia sẻ bộ máy cấp phép và một mô hình sản xuất và không thể thay thế cho nhau. Mã nguồn mở là một khẳng định về một hệ thống có thể xây dựng và kiểm tra được; giáo dục mở là một khẳng định về một tài nguyên giảng dạy có thể dùng và thích ứng được. Một trường có thể chạy hoàn toàn phần mềm mã nguồn mở trên một sách giáo trình đóng, và nhiều trường làm vậy.

**"Mở nghĩa là miễn phí cho người học, và đó là toàn bộ lợi ích."** Chi phí là nửa đo lường được. Nửa còn lại là sự cho phép: một tài nguyên có thể được chỉnh sửa là một tài nguyên mà một thể chế thứ hai có thể sửa, dịch và bản địa hóa. Các nghiên cứu trong lô này báo cáo tỷ lệ hoàn thành và sự hài lòng thường xuyên hơn nhiều so với việc thích ứng, đó là lý do khẳng định về thích ứng phần lớn vẫn chưa được kiểm chứng.

**"AI làm nội dung rẻ đến mức OER trở nên lỗi thời."** Cách đọc ngược lại là có thể và được hỗ trợ tốt hơn. Nếu việc tạo sinh gần như miễn phí, hàng hóa khan hiếm trở thành giấy phép, dấu vết ghi công, quy trình duyệt xét và nền tảng được duy trì. Đó là lý do tài liệu này hội tụ về quản trị và hạ tầng thay vì về sản xuất.

**"Thêm công cụ AI vào một bài tập mở sẽ cải thiện việc học."** Phép thử bán thực nghiệm duy nhất ở đây tìm thấy mức tăng kỹ năng được cảm nhận ở cả hai nhánh mà không có khác biệt phát hiện được giữa chúng, cùng với tỷ lệ hoàn thành cao hơn và điểm thấp hơn một chút ở lớp có AI. AI đã thay đổi thứ người học tạo ra và không thay đổi thứ họ báo cáo là đã học.
