---
title: "Hạ tầng AI thể chế (Institutional AI Infrastructure)"
connected_faqs: [future-directions-aied]
created: "2026-11-30T10:18:40-05:00"
updated: "2026-12-11T00:12:12-05:00"
type: concept
connected_resources: [mindrouter, amplify-genai, canvas-mcp]
technology: [llm, generative-ai, open-source, edtech-platform]
ethics: [privacy]
audience: [administrators, educational technology developers, faculty developers]
level: [higher ed, k 12]
discipline: [information technology]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
translation_of: "concepts/institutional-ai-infrastructure"
source_updated: "2026-12-09T18:25:00-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
connected_concepts: [open-source, rag, privacy, governance, edtech-platform, llm, digital-divide, assessment, shadow-ai, critiques-of-ai-in-education]
connected_articles: [huijts-suilen-institutional-ai-sovereignty-gateway-2025, rodenbeck-purdue-on-prem-genai-inference-2025, rahaman-soa-on-prem-ai-gateway-2026, sheneman-mindrouter-institutional-ai-sovereignty-2026, guadalupe-academic-chatbot-local-llm-2026, zulfiqar-iqbal-local-ai-infrastructure-slms-primary-2026, pardos-borchers-institutional-workflows-oecd-2026, mcnamara-aim-cai-continuous-assessment-2026, on-premises-rag-tutoring-business-education-2026, lata-ferpa-compliant-local-llm-autograder, making-ai-work-for-students-ofs-2026, watson-generative-ai-meaning-mediating-infrastructure-2026, badarneh-obstacles-faculty-ai-jadara-university-2026, asare-strategic-foresight-ai-readiness-2026, yang-multi-level-barriers-generative-adoption-2026, natarajan-faculty-readiness-driven-digital-transformation-2026, sumra-institutional-support-students-interest-mediating-2026, gabia-ranking-challenges-adoption-elementary-education-2026, gorbunova-barriers-artificial-intelligence-adoption-instructors-2026, hadyaoui-scalable-adaptive-assessment-collaborative-elearning-2026, elger-usc-aihub-design-empirical-characterization-2026, browser-sized-agents-slm-webllm-tutor-2026]
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Hạ tầng AI thể chế** — tầng tính toán, phục vụ, định tuyến và kiểm soát mà một thể chế tự vận hành để các mô hình có thể được dùng trong giảng dạy, nghiên cứu và hành chính dưới những quy tắc của chính thể chế đó. Nó trải từ các GPU và cụm máy chủ chứa trọng số, các máy chủ suy luận trả lời yêu cầu, [[llm|cổng]] đo lường và định tuyến các yêu cầu ấy, các thẻ mô hình và nhật ký kiểm toán khiến cách sắp xếp trở nên có thể thanh tra, các đường ống dữ liệu nối hồ sơ sinh viên với mô hình, cho tới đội ngũ nhân sự giữ cho tất cả những thứ đó vận hành. Nó không phải cùng một đối tượng với [[edtech-platform|nền tảng edtech]] (vật chứa hướng tới người học) hay với [[governance|quản trị]] (chính sách ràng buộc cả hai).

## Những câu hỏi cần cân nhắc

- Mô hình thực sự chạy ở đâu trong thể chế của bạn, và có ai kể được tên người có thể trả lời câu đó mà không cần tra cứu không?
- Bạn đang ở hình thái nào trong sáu hình thái tiếp nhận dưới đây, và bạn đã tưởng mình đang ở hình thái nào?
- Nếu chín mươi phần trăm mức sử dụng đến từ mười phần trăm người dùng, thì giấy phép theo chỗ ngồi hay một cổng tính theo lưu lượng sẽ phục vụ ngân sách của bạn tốt hơn, và bạn có biết mức sử dụng của mình thuộc hình thái nào không?
- Một văn bản chính sách nói rằng các yêu cầu không được rời khỏi phạm vi tài phán. Điều gì trong chồng công nghệ của bạn thực thi điều đó, thay vì yêu cầu mọi người ghi nhớ nó?
- Ai chịu trách nhiệm giải trình khi một khuyến nghị công nhận tín chỉ chuyển đổi bị sai, và hạ tầng của bạn có ghi lại đủ để trả lời câu đó về sau không?
- Với một trường tiểu học, điều gì thay đổi khi mô hình nhỏ và chạy ngay trong tòa nhà thay vì ở quy mô biên giới và từ xa?

## Giới thiệu

Các thể chế đã dành những năm đầu của [[generative-ai|AI sinh tạo]] để mua quyền truy cập: một giấy phép [[conversational-ai|chatbot]] ở chỗ này, một trợ lý viết ở chỗ kia, mỗi thứ có điều khoản riêng và đường đi dữ liệu riêng. Kết quả là một danh mục mà không ai có thể mô tả trong một câu, cùng một tập hợp câu hỏi (prompt đó đã đi đâu, ai đã phê duyệt mô hình này, chúng ta đã chi bao nhiêu) mà không văn phòng nào có thể tự trả lời. Luận điểm rằng tầng này trung gian hóa ý nghĩa chứ không chỉ đơn thuần cung cấp công cụ được phát triển trong [[critiques-of-ai-in-education|Phê phán AI trong giáo dục]].

Coi AI như hạ tầng là cách đáp lại. Điều đó nghĩa là một tầng phục vụ dùng chung, một cổng áp đặt quy tắc của thể chế lên mọi yêu cầu, và đủ dữ liệu đo từ xa để thấy chi phí, tải và sự cố. Khẳng định trong tài liệu không phải là cách này rẻ hơn. Mà là nó khiến thể chế trở thành bên đưa ra quyết định, một loại khẳng định khác và khó kiểm chứng hơn.

Về phía giảng dạy, tầng thể chế chủ yếu hiện ra như một sự cản trở. Trên 31 nghiên cứu về giảng viên tiếng Anh đại học, những khiếm khuyết của thể chế tạo ra 68 tham chiếu được mã hóa về sự thất vọng năng lực, so với 51 ở sinh viên. Sự hỗ trợ của thể chế chiếm 23 tham chiếu về sự thỏa mãn năng lực và 5 tham chiếu về sự gắn kết; [[educational-policy-ai|chính sách]] không rõ ràng hoặc thiếu vắng là một trong bốn ràng buộc mà bài tổng quan nêu tên, bên cạnh việc tập huấn dừng lại ở các chức năng công cụ và sự hỗ trợ đồng đẳng mỏng. Một thể chế chưa quyết định được cảm nhận như một mối đe dọa với năng lực chứ không phải một sự cho phép bị giữ lại, và đó là phía chi phí của khẳng định rằng hạ tầng khiến thể chế trở thành bên đưa ra quyết định. Các con số này đánh trọng số cho sự chú ý trong tài liệu, không phải cho giảng viên ([[lin-contextual-factors-language-teachers-genai-2026|Lin và cộng sự, 2026]]).

Những bài viết được tập hợp ở đây cũng mở rộng điều gì được tính là hạ tầng. Hai bài liên quan đến suy luận cho trò chuyện và giảng dạy, một bài liên quan đến văn phòng đăng ký học vụ, và một bài liên quan đến hồ sơ đánh giá. Một khi việc công nhận tín chỉ chuyển đổi, [[learning-analytics|phân tích]] khối lượng công việc và tích lũy bằng chứng phụ thuộc vào embedding và các lệnh gọi mô hình, thì bộ phận hậu phương cũng là một phần của chồng công nghệ quan trọng không kém giàn GPU. Luận điểm là hạ tầng nằm ở bất cứ đâu một thể chế đã lặng lẽ giao một quyết định cho mô hình.

## Điều bạn thực sự đang lựa chọn

Lĩnh vực mô tả sáu hình thái, không phải hai. Chúng khác nhau ở chỗ ai giữ dữ liệu, ai có thể thay đổi mô hình, và ai hứng chịu thất bại.

**Công cụ thuê ngoài miễn phí.** Nhân viên hoặc sinh viên dùng dịch vụ của nhà cung cấp mà không mất phí. [[intelligent-tutoring|AI Tutor]] Pro của Contact North tại Canada là trường hợp rõ nhất: miễn phí, ẩn danh, không cần tài khoản, với các chế độ thảo luận, [[self-assessment|tự kiểm tra]] và xây dựng đề cương học tập. Playlab nằm trong cùng dải đó, cho phép nhà giáo dục dựng các ứng dụng dựa trên [[curriculum-design|chương trình]] của chính mình trong khi nhà cung cấp vận hành mô hình. Chi phí không phải bằng không mà là chi phí hoãn lại: không có dấu vết kiểm toán của thể chế, không kiểm soát hạn mức, và các điều khoản có thể thay đổi mà không báo trước. Đây là một chỗ có thể biện minh để thí điểm và là một chỗ tồi để định cư.

**Chỗ ngồi trên một tenant giáo dục thương mại.** Một học khu hoặc trường đại học mua ChatGPT Edu, Microsoft 365 Copilot, Google Gemini for Education hoặc một tenant tương đương. Mua sắm nhanh, SSO và bảng điều khiển quản trị có sẵn, và nhà cung cấp nắm quyền chọn mô hình cùng thời hạn lưu trữ. Thể chế được tích hợp định danh và mất khả năng định tuyến vòng qua một nhà cung cấp.

**Một nền tảng bạn tự vận hành.** [Amplify GenAI](/aied/resources/amplify-genai/) triển khai vào chính tài khoản AWS của thể chế, nên tài liệu và cuộc trò chuyện ở lại trong hạ tầng do thể chế kiểm soát trong khi nhà cung cấp cung cấp ứng dụng. Thí điểm của Vanderbilt báo cáo khoảng \$3 mỗi người dùng mỗi tháng trên 1,300 người dùng, với một nửa trong số đó chi dưới \$1 cho token. Hình thái này mua được quyền kiểm soát dữ liệu mà không phải mua GPU.

**Một cổng đặt trên nhiều nhà cung cấp hỗn hợp.** Một cửa trước duy nhất đặt trước các backend nội bộ và thương mại, gắn kèm hạn mức, SSO, ghi nhật ký và định tuyến theo khu vực. Fontys xây dựng điều này thành ba tầng; [MindRouter](/aied/resources/mindrouter/) và SPIN triển khai các biến thể. Đây là hình thái biến một văn bản chính sách thành một ràng buộc được thực thi, và là hình thái cần một kỹ sư nền tảng chứ không phải một cán bộ mua sắm.

**Suy luận của chính bạn.** GPU, bộ lập lịch, máy chủ mô hình và những người vận hành chúng. MindRouter ở Đại học Idaho là trường hợp tham chiếu; SPIN ở Georgia Tech là cùng một đặt cược được thực hiện bên trong một trung tâm HPC. Đây là hình thái duy nhất mà thể chế có thể trả lời một trát đòi, một cơ quan quản lý hay một thay đổi giá của nhà cung cấp mà không phải xin phép.

**AI nằm trong những công cụ bạn đã vận hành.** Một dạng câu hỏi của Moodle, một đối tác AI của nền tảng thảo luận, một công cụ phản hồi bài luận. Gánh nặng tổ chức nhỏ và thay đổi đến theo từng khóa học, điều đó cũng là giới hạn của nó: không gì ở trung tâm học được từ nó.

Các hình thái này lồng vào nhau. Một cổng có thể đặt trước một nền tảng được vận hành bởi bên khác; một nền tảng như vậy có thể gọi một mô hình nội bộ; một công cụ miễn phí có thể là bản thí điểm không biện minh cho bất kỳ điều nào ở trên. Câu hỏi hữu ích không phải là hình thái nào tốt nhất mà là mỗi hình thái lặng lẽ đưa ra quyết định gì thay cho bạn.

**Mặc định thực sự của ngành là một chỗ ngồi trên tenant của nhà cung cấp.** Không phải mọi thể chế đều đưa ra lựa chọn một cách có chủ đích. [[making-ai-work-for-students-ofs-2026|OfS và Advance HE (2026)]], khi nghiên cứu 127 thể chế, nhận thấy phần lớn cung cấp công cụ thông qua giấy phép Microsoft 365 sẵn có, phổ biến nhất là Copilot Chat, được đánh giá cao vì môi trường khép kín của nó giữ dữ liệu thể chế trong phạm vi tuân thủ. Nhân viên ở các thể chế không có giấy phép tìm đến những công cụ miễn phí mạnh hơn, đôi khi với dữ liệu sinh viên, và người tham gia lưu ý rằng hạng miễn phí hay rẻ hôm nay sẽ thành mức tăng giá không có trong ngân sách của ngày mai.

## Tầng cổng

Ba cách triển khai hiện nay mô tả cùng một bước kiến trúc với mức độ nhất quán bất thường.

[[huijts-suilen-institutional-ai-sovereignty-gateway-2025|Huijts và Suilen]] tại Fontys ICT tách một giao diện kiểu ChatGPT gắn với định danh thể chế, một lõi định tuyến thực thi ngân sách và các ràng buộc khu vực, và một tầng nhà cung cấp gồm các mô hình nội bộ và thương mại. Sáu tháng và 300 người dùng sau, mức trần \$500 mỗi tháng chưa từng bị vượt, và mọi phiên làm việc đều mở đầu bằng một thẻ mô hình nêu các năng lực, khu vực vận hành, chi phí và các lựa chọn thay thế.

[[sheneman-mindrouter-institutional-ai-sovereignty-2026|MindRouter]] đẩy cùng ý tưởng đó vào lập lịch. Các yêu cầu được gán trọng số theo vai trò ([[administrator|quản trị viên]] 10, giảng viên 5, nhân viên 2, sinh viên 1) thông qua Weighted Deficit Round Robin, và việc chọn backend cộng thêm điểm mềm cho độ trễ, tải và sở thích của quản trị viên. Cổng giữ nhật ký kiểm toán, và nó đo lường năng lượng cũng như token.

[[rahaman-soa-on-prem-ai-gateway-2026|SPIN ở Georgia Tech]] làm cho sự tách biệt trở nên tường minh tại ranh giới API: LiteLLM và PostgreSQL trên một máy ảo chỉ có CPU, vLLM và Triton trên các node GPU bên trong Slurm, với host, cổng và khóa của backend được phân giải từ cơ sở dữ liệu vào lúc có yêu cầu. Thay một mô hình trở thành một lần cập nhật cơ sở dữ liệu vô hình với phía client.

Những khác biệt này có tính chỉ dẫn. Fontys quản trị một danh mục nhiều nhà cung cấp, MindRouter quản trị năng lực chia sẻ khan hiếm, và SPIN quản trị suy luận trên một bộ lập lịch theo lô được thiết kế để kết thúc các tác vụ. Cả ba hội tụ về một khẳng định: bề mặt API là hợp đồng, và mô hình phía sau nó có thể thay thế được.

## Phục vụ là một chính sách, không phải một phép đo chuẩn

[[rodenbeck-purdue-on-prem-genai-inference-2025|Hai dịch vụ của Purdue]] đạt hơn 1000 người dùng trên hơn 10 mô hình [[open-source|mã nguồn mở]] với khoảng \$100,000 phần cứng, trong đó khoảng 40% hoạt động hằng tháng. Quyết định quan trọng là nhóm đã giữ Ollama thay vì vLLM bất chấp lợi thế thông lượng gấp 4-5 lần của vLLM, bởi việc hỗ trợ nhiều mô hình quan trọng hơn tốc độ thô đối với một cộng đồng muốn thử nghiệm mọi thứ.

Bài kiểm tra tải của SPIN cho nửa còn lại của bức tranh. Với một engine được giả lập ở 1000 yêu cầu đồng thời mỗi giây, một máy ảo cổng 8-vCPU đạt 76% tốc độ tổng hợp lý tưởng, trong khi máy chủ vật lý 8 worker đạt 98%. Tầng proxy là rẻ cho đến khi nó không còn rẻ, và ngưỡng đó có thể đo được chứ không huyền bí.

Không kết quả nào trong hai kết quả này khái quát thành một quy tắc. Chúng xác lập rằng thông lượng, độ rộng mô hình và sự đơn giản vận hành đánh đổi lẫn nhau, và rằng sự đánh đổi đó nên được thực hiện có chủ đích thay vì thừa hưởng từ mặc định của một nhà cung cấp.

## Biên thay đổi luận điểm

[[zulfiqar-iqbal-local-ai-infrastructure-slms-primary-2026|Zulfiqar và Iqbal]] mô tả một phương án thay thế ở quy mô trường học: một máy để bàn hoặc mini PC được tân trang với GPU phổ thông, vận hành một mô hình từ 1B đến 13B tham số, với chi phí chỉ dẫn vài trăm đến vài nghìn đô la Úc mỗi máy chủ. Lập luận kinh tế của họ là một trường 400 học sinh không thể hấp thụ chi phí API đám mây tích lũy qua các lớp học. Sự trung thực của họ là việc thừa nhận rằng chưa có so sánh toàn diện về chi phí vòng đời, nên khoản tiết kiệm là một giả thuyết chứ không phải một phát hiện.

Ở quy mô khóa học, [[on-premises-rag-tutoring-business-education-2026|CourseChat]] cho thấy cùng logic dưới một ràng buộc khác: một mô hình 8B được giữ lại thay vì các ứng viên lớn hơn đã trượt một ngưỡng độ trễ trong lớp học. [[guadalupe-academic-chatbot-local-llm-2026|Guadalupe, Topón và Iza]] đạt mục tiêu trung vị 5 giây ở mức 3.57 s nhưng trượt mục tiêu đó ở p95 với 6.47 s, và truy ra khoảng 96% thời gian đầu-cuối là do sinh văn bản.

Chạy nội bộ chuyển câu hỏi riêng tư từ hợp đồng sang vật lý, và nó không trả lời câu hỏi đó. Một triển khai nội bộ có ghi nhật ký đầy đủ prompt vẫn là một hệ thống lưu trữ; điều thay đổi là ai có thể bị buộc phải giao nộp nó.

## Bộ phận hậu phương cũng là hạ tầng

[[pardos-borchers-institutional-workflows-oecd-2026|Pardos và Borchers]] lập luận rằng nơi có hệ quả của [[ai-education|AI trong giáo dục]] không phải cửa sổ trò chuyện mà là văn phòng đăng ký học vụ, văn phòng cố vấn và hội đồng chương trình. Các ví dụ của họ là embedding chứ không phải hội thoại: vector khóa học được học từ lịch sử ghi danh, dịch máy giữa không gian vector của hai thể chế, và các đường ống gắn thẻ ánh xạ tài nguyên mở lên một chuẩn.

Các con số rất cụ thể. Dự đoán chuyển đổi dựa trên embedding đã kiểm chứng 65 thỏa thuận công nhận tín chỉ hiện có và hiện được thí điểm với 59 thể chế và bốn hệ thống [[higher-ed|giáo dục đại học]]. Số giờ tín chỉ chỉ giải thích 6% phương sai trong khối lượng công việc được cảm nhận, trong khi các đặc trưng hoạt động trên LMS giải thích 36%. Gắn thẻ AI cộng tác cắt giảm khoảng 50% thời gian nhưng làm giảm 35% độ chính xác.

Phát hiện về việc tiếp nhận là điều các nhà hoạch định hạ tầng nên ghi nhớ. Trong một thí nghiệm 2×2, việc ẩn các khuyến nghị ngoại lai có độ tin cậy thấp làm tăng mức chấp nhận và năng suất của quản trị viên, trong khi yêu cầu người dùng đánh dấu các khuyến nghị lại làm giảm mức chấp nhận trừ khi các ngoại lai được hiển thị. Một hệ khuyến nghị chính xác hơn vẫn có thể thất bại vì cách trình bày đầu ra của nó, điều đó khiến thiết kế giao diện trở thành một phần của hạ tầng chứ không phải một bước hoàn thiện.

## Đánh giá như một bài toán đường ống

[[mcnamara-aim-cai-continuous-assessment-2026|AIM-CAI]] lập luận rằng bằng chứng cần thiết để diễn giải việc học đã tồn tại nhưng bị phân mảnh trên các hệ thống không đọc được lẫn nhau. Khuôn khổ của nó có sáu tầng chức năng, ba ranh giới suy luận giới hạn điều mà một ảnh chụp trạng thái có thể hỗ trợ, và bảy yêu cầu quản trị bao gồm khả năng kiểm toán, ước lượng độ bất định và quyền ghi đè của con người. Đó là một khuôn khổ chứ không phải một triển khai, và chính các tác giả nói như vậy.

[[lata-ferpa-compliant-local-llm-autograder|LaTA]] cung cấp trường hợp hẹp hơn: một mô hình suy luận nội bộ loại bỏ câu hỏi [[privacy|FERPA]] về việc gửi bài làm của sinh viên cho nhà cung cấp thay vì quản lý nó. Đọc cùng nhau, chúng gợi ý rằng hạ tầng đánh giá không phải một tính năng của nền tảng học tập mà là một bài toán riêng với mô hình dữ liệu riêng và các chế độ thất bại riêng. Đây là mức hạ tầng của [[learning-environments-as-systems|môi trường học tập như những hệ thống]]: tầng quyết định liệu một công cụ ở cấp khóa học có thể được duy trì nổi hay không.

## Chi phí, độ trễ và bài toán khả kiến

Chủ đề lặp đi lặp lại xuyên các triển khai là chi phí và độ trễ chỉ trở nên khả kiến khi có ai đó đo lường chúng. Con số \$100,000 phần cứng của Purdue là một con số vốn với chi phí nhân sự không được nêu. Phép đo chuẩn cổng của SPIN đặt biên cho chi phí phụ của proxy và không nói gì về độ trễ đầu-cuối. Việc hạch toán năng lượng của [[sheneman-mindrouter-institutional-ai-sovereignty-2026|MindRouter]] báo cáo công suất tiêu thụ thường xuyên khoảng 9.4 kW so với đỉnh quan sát 14.1 kW và mức tối đa lý thuyết 22.1 kW, và 872,997,430 token trong một cửa sổ 17 ngày hàm ý khoản tiết kiệm hằng năm từ \$82,843 đến \$251,806 so với các sản phẩm tương đương thương mại theo mức giá trong bài báo.

Các nền tảng được vận hành ở quy mô học khu cũng báo cáo cùng kiểu số học đó: PSD401 AI Studio tuyên bố chi phí mỗi token thấp hơn 67 đến 90% so với các lựa chọn thương mại. Không con số nào trong số này so sánh được giữa các thể chế nếu không có cùng một mẫu số. Điều so sánh được là chính thực hành đo lường.

## Chủ quyền có một chiều công bằng

Một cổng có thể định tuyến tới một mô hình nội bộ xử lý ngôn ngữ của thể chế kém cỏi, và sự im lặng tạo ra từ đó không trung lập. Luận điểm hạ tầng và luận điểm [[digital-divide|khoảng cách số]] gặp nhau ở đây: các thể chế có cụm máy chủ và nhân sự thì có thêm năng lực, còn những thể chế không có thì hấp thụ bất cứ thứ gì nhà cung cấp đưa ra với bất kỳ mức giá nào nhà cung cấp đặt. Các hạng miễn phí thực sự hữu ích và thực sự mong manh, điều đó khiến việc coi chúng như một chiến lược lâu dài trở thành một quyết định về việc thể chế nào được phục vụ.

**Hạ tầng cũng trung gian hóa ý nghĩa.** [[watson-generative-ai-meaning-mediating-infrastructure-2026|Watson, Morgner và Brezovec (2026)]] coi AI sinh tạo là hạ tầng trung gian hóa ý nghĩa, thứ định dạng lại prompt, [[rubrics|rubric]], phản hồi và thể loại thành những hình thức hợp lý về mặt giao tiếp, nên việc mua sắm và kiểm toán phải hỏi hệ thống nhận ra phong cách giao tiếp của ai, nó bình thường hóa sự trợ giúp nào, và liệu những kỳ vọng về nhịp độ và độ bóng có trôi đi nhanh hơn sự hỗ trợ hay không.

## Hàm ý cho thực tiễn

Các quản trị viên cấp cao có thể bắt đầu bằng việc nêu tên hình thái mà mỗi đơn vị thực sự đang ở. Sáu hình thái khác nhau ở chỗ ai giữ dữ liệu và ai hứng chịu thất bại, và phần lớn thể chế đang ở nhiều hình thái cùng lúc: một tenant cho nhân viên, một công cụ miễn phí ở một khoa, một nền tảng được vận hành bởi bên khác ở một khoa khác. Một bản kiểm kê một trang về những gì đang được dùng, dữ liệu đi đâu và ai có thể thay đổi mô hình hữu ích hơn một văn bản chiến lược chỉ mô tả một trong số đó.

Lãnh đạo CNTT và thư viện có thể biến cổng thành nơi chính sách được thực thi. Fontys, MindRouter và SPIN hội tụ về cùng một hợp đồng: một bề mặt API, hạn mức theo người dùng, tích hợp định danh, định tuyến theo khu vực và một thẻ mô hình được hiển thị trước khi yêu cầu được gửi đi. Một quy tắc nằm trong file PDF và một quy tắc nằm trong bộ định tuyến là những đối tượng khác nhau, và chỉ cái thứ hai còn đứng vững khi một mô hình mới xuất hiện.

Nhân viên tài chính và mua sắm có thể đo lường chi phí trước khi chọn nhà cung cấp. Giấy phép theo chỗ ngồi, nền tảng được vận hành bởi bên khác và cổng tính theo lưu lượng thưởng cho các hình thái sử dụng khác nhau, và cách duy nhất để biết cái nào rẻ hơn là đo token, người dùng hoạt động và tải đỉnh. Dịch vụ của Purdue đạt khoảng 1000 người dùng trên khoảng \$100,000 phần cứng; một thí điểm được vận hành bởi bên khác báo cáo khoảng \$3 mỗi người dùng mỗi tháng. Những con số đó không so sánh được nếu thiếu cùng một mẫu số.

Các trung tâm giảng dạy và học tập có thể coi các thí điểm trên hạng miễn phí đúng như những thí điểm. Công cụ miễn phí là lý do nhiều nhà giáo dục có thể thử bất cứ điều gì, và chúng đi kèm không dấu vết kiểm toán, không hạn mức và những điều khoản có thể thay đổi. Một thí điểm thành công nên được chuyển sang một hình thái mà thể chế có thể quản trị.

Lãnh đạo trường học không có trung tâm dữ liệu vẫn có thể chạy một mô hình nội bộ. Một máy để bàn được tân trang với GPU phổ thông vận hành một mô hình nhỏ cho một tòa nhà, và lợi ích riêng tư là vật lý chứ không phải hợp đồng. Nó vẫn là một hệ thống lưu trữ, nên ghi nhật ký và kiểm soát truy cập vẫn là những quyết định thiết kế.

Trưởng khoa có thể nhìn xa hơn cửa sổ trò chuyện. Công nhận tín chỉ chuyển đổi, phân tích khối lượng công việc, gắn thẻ và hồ sơ đánh giá là những nơi các thể chế đã giao quyết định cho mô hình, và những hệ thống đó cần sự quản trị như một chatbot, thường với ít sự giám sát hơn.

## Những hiểu lầm phổ biến

**"Chạy nội bộ thì rẻ hơn."** Phí giấy phép biến mất và phần cứng, điện, làm mát cùng nhân sự xuất hiện. Dịch vụ của Purdue tốn khoảng \$100,000 phần cứng trước khi có ai được trả tiền để vận hành nó, và phần nhân sự chính là phần không co lại được.

**"Một cổng chỉ là một proxy."** Proxy chuyển tiếp. Cổng quyết định mô hình nào, khu vực nào, ngân sách nào, người dùng nào, gì được ghi nhật ký, và người dùng được cho biết điều gì trước khi họ bấm gửi.

**"Nội bộ nghĩa là riêng tư."** Tính cục bộ thay đổi ai có thể trát đòi dữ liệu, chứ không phải liệu dữ liệu có được lưu giữ hay không. Ghi nhật ký kiểm toán, lưu trữ prompt và quyền truy cập của quản trị viên là những lựa chọn thiết kế, và một triển khai nội bộ có ghi nhật ký đầy đủ vẫn là một bề mặt giám sát.

**"Mua GPU là chiến lược."** Năng lực không có lập lịch, hạn mức và hỗ trợ sẽ trở thành một hàng đợi. Các trường hợp thành công mô tả quản trị và vận hành ít nhất là ngang với phần cứng.

**"Vấn đề AI là chatbot."** Phần lớn giá trị thể chế được mô tả trong tài liệu này nằm ở công nhận tín chỉ chuyển đổi, phân tích khối lượng công việc, gắn thẻ và hồ sơ đánh giá, những nơi không sinh viên nào từng mở cửa sổ trò chuyện.
