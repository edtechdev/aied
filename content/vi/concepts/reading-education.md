---
title: "Giáo dục đọc hiểu (Reading Education)"
created: "2026-11-30T10:37:34-05:00"
updated: "2026-12-10T22:57:49-05:00"
type: concept
foundations: [ai-education]
pedagogy: [scaffolding, motivation, cognitive-psychology]
technology: [educational-nlp, generative-ai, llm]
assessment: [assessment, assessment-validity]
ethics: [neurodiversity, accessibility]
audience: [instructors, curriculum designers, researchers]
level: [primary education, k 12, higher ed]
connected_faqs: [ai-support-reading-comprehension]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
translation_of: "concepts/reading-education"
source_updated: "2026-12-06T01:53:31-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
connected_concepts: [ai-education, language-learning, writing-education, english-education, educational-nlp, assessment, motivation, scaffolding, neurodiversity, accessibility, generative-ai]
connected_articles: [air-scale-motivations-ai-reading-2026, almirabi-ai-reading-assessment-motivation-2026, genai-differentiated-eap-reading-materials-2026, llm-children-reading-story-generation, text-simplification-its, clara-developmental-appropriateness-children-stories-2026, bird-multimodal-educational-literature-2026, clark-ai-generated-language-readability-2026, sidorkin-ai-generated-course-readings-2026, airri-machine-resistant-reading-interface-2026, chatgpt-feedback-orientation-chinese-reading-2026, dabaghi-ai-dyslexia-education-review-2026, kreijkes-llm-note-taking-reading-comprehension-2026, afonso-reading-with-ai-northern-ireland-2026, robledo-ai-tutoring-foundational-literacy-2026, beerwinkle-prism-tutor-science-reading-2026, aldamen-ai-assisted-reading-strategies-efl-2026, akinwumi-mko-2-adaptive-scaffolding-2026, cubilla-bonnetier-development-validation-sara-assisted-reading-2026, hutchison-taxonomy-literacy-practices-engaging-artificial-2026, kzltas-primary-school-classrooms-chatgpts-text-2026, aldamen-adapt-reading-input-mixed-proficiency-2026, ironsi-enhancing-reading-comprehension-autonomy-foreign-2026, al-nawaiseh-effectiveness-mobile-applications-enhancing-english-2026, sanz-tejeda-impact-generative-academic-reading-writing-2026, liu-asr-reading-tool-listening-at-scale-2026]
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Giáo dục đọc hiểu** — việc dạy và đánh giá đọc: hiểu văn bản, độ lưu loát, từ vựng và động lực đọc, cùng với việc thiết kế những văn bản có độ khó phù hợp với người đọc. Trong [[ai-education|AI trong giáo dục]], tài liệu nghiên cứu chạy theo bốn hướng: các công cụ hỗ trợ người đọc trong khi họ đọc, các công cụ đánh giá việc đọc, các công cụ thích ứng hoặc sinh tạo văn bản theo trình độ của người đọc, và câu hỏi đo lường nằm dưới cả ba hướng đó — điều gì khiến một văn bản trở nên khó, và liệu **khả năng đọc** (readability) có nắm bắt được điều đó hay không. Đọc hiểu là một lĩnh vực tự thân, tách biệt với [[language-learning|học ngôn ngữ]] (tiếp thu một ngôn ngữ khác), [[english-education|giáo dục tiếng Anh]] (EAP/EFL/ESL, vốn có một nhánh đọc và khả năng đọc riêng) và [[writing-education|giáo dục viết]] (soạn văn bản): nó nói về cuộc gặp gỡ của người đọc với văn bản. Bằng chứng có triển vọng nhưng không đồng đều — một số thí điểm, một ít công cụ đã được thẩm định, và ít so sánh có đối chứng. Ở nơi chỉ có một nghiên cứu nhỏ, bằng chứng được báo cáo đúng như vậy.

## Những câu hỏi cần cân nhắc

- Khi một công cụ AI giúp học sinh hiểu một đoạn văn, học sinh đã học được gì — nội dung, một chiến lược đọc, hay cách hỏi công cụ để lấy câu trả lời? Bạn muốn đánh giá điều nào trong số đó?
- Các công thức khả năng đọc đếm số từ và độ dài câu. Điều đó bỏ sót gì trong trải nghiệm của người đọc về một văn bản, và bạn sẽ đo điều gì thay thế?
- Nếu AI có thể viết lại bất kỳ văn bản nào theo trình độ đọc của học sinh, liệu bản thân trình độ đó có thôi quan trọng — hay học sinh vẫn sẽ có lúc phải đối mặt với văn bản khó?
- Ai được lợi khi việc đánh giá đọc được sinh tạo tự động: khối lượng công việc của [[teacher-role|giáo viên]], động lực của học sinh, hay tính hợp lệ của điểm số? Cả ba có thể cùng cải thiện không?
- Độ khó đọc cũng là một vấn đề về khả năng tiếp cận. Các công cụ dành cho người đọc gặp khó khăn, [[multilingual-learning|người học đa ngôn ngữ]] và học sinh thần kinh đa dạng nên khác gì so với một trợ lý đọc đa dụng?

## Giới thiệu

Giáo dục đọc hiểu là một nhánh non trẻ của nghiên cứu AI trong giáo dục. Hầu hết các nghiên cứu đều nhỏ và gần đây, và chúng tập trung quanh văn bản hơn là quanh người đọc: sinh tạo một đoạn văn, đơn giản hóa nó, chấm điểm nó, hoặc đánh giá độ khó của nó. Câu hỏi gắn kết chúng lại là liệu một cỗ máy có thể nói được một văn bản sẽ khó đến mức nào đối với một người đọc cụ thể hay không, và liệu nó có thể hành động dựa trên phán đoán đó mà không tước đi công việc mà việc đọc lẽ ra phải thực hiện.

Có bốn hướng nghiên cứu:

- **Hỗ trợ người đọc** trong khi họ đọc, bao gồm các công cụ tạo động lực và công cụ đồng hành.
- **Đánh giá việc đọc**, thông qua các đoạn văn được sinh tạo, câu hỏi trắc nghiệm và [[ai-feedback-quality|phản hồi của AI]] đối với bài làm đọc.
- **Thích ứng và sinh tạo văn bản** ở một trình độ mục tiêu, từ đơn giản hóa đến phân hóa tài liệu.
- **Đo lường khả năng đọc và độ khó của văn bản**, tầng mà ba hướng kia phụ thuộc vào.

## Hỗ trợ người đọc trong khi họ đọc

Đọc với [[generative-ai|AI sinh tạo]] tạo ra những kết quả hiểu văn bản không nhất quán — có thu hoạch trong nghiên cứu này, không có [[transfer-of-learning|chuyển giao tri thức]] trong nghiên cứu khác — và công cụ AIR được xây dựng trên giả thuyết rằng sự biến thiên nằm ở lý do người đọc tìm đến công cụ. Brann, Etgar và Sidi đã phát triển và thẩm định một thang đo 21 mục với bốn động cơ: Định hướng nhiệm vụ (Task-oriented), Cảm thấy dễ chịu (Feel-good), Dịch (Translation), và Ít nỗ lực (Low-effort) ([[air-scale-motivations-ai-reading-2026|Brann và cộng sự, 2026]]). Bằng chứng của họ đến từ 425 sinh viên đại học Anh trong mẫu khám phá và 414 trong mẫu khẳng định, với các chỉ số độ phù hợp CFI .95 và RMSEA .056. Sự phân biệt này quan trọng với thực tiễn: một người đọc dùng công cụ để hoàn thành nhiệm vụ ở một tư thế khác với người dùng nó để tránh nỗ lực, và Ít nỗ lực là động cơ mà các tác giả đánh dấu là cần để ý vì nó gắn với xử lý hời hợt.

Đó là một kết quả đo lường, không phải một nghiên cứu kết quả, và sự phân biệt này quan trọng. Chưa có [[rct|thử nghiệm có đối chứng]] nào về một người bạn đồng hành đọc cho thấy những thu hoạch hiểu văn bản bền vững.

## Đánh giá việc đọc

Đánh giá việc đọc là nơi AI xuất hiện thường xuyên nhất như một thiết bị tiết kiệm lao động. Nghiên cứu tình huống thực hành của Almirabi xây dựng Đánh giá Đọc tạo Động lực có AI Trung gian (AI-Mediated Motivational Reading Assessment) quanh sáu bài trắc nghiệm với 53 [[undergraduate-education|sinh viên đại học]] EFL có tiếng mẹ đẻ là tiếng Ả Rập, chuyển từ một đoạn văn trong sách giáo khoa sang các đoạn văn do AI sinh tạo, từ hình thức trực tuyến không giám sát sang bài thi giấy có giám thị ([[almirabi-ai-reading-assessment-motivation-2026|Almirabi, 2026]]). Điểm số tăng từ 69.4% ở bài trắc nghiệm sách giáo khoa lên mức trung bình của chu kỳ là 76.5%, với tổng hợp AI cao hơn bài trắc nghiệm sách giáo khoa 4.2 điểm khi loại trừ các bài không giám sát. Tác giả nói rõ rằng nguồn đoạn văn, hình thức triển khai, giám thị và trình tự không được tách riêng, và [[motivation|động lực]] chưa bao giờ được đo, nên dữ liệu phù hợp với một lợi ích về động lực chứ không phải bằng chứng về nó.

Một nghiên cứu thứ hai đi theo hướng ngược lại, coi phản hồi của AI là một quá trình lấy người học làm trung tâm thay vì một tiện ích chấm điểm. Trong một bán thực nghiệm kéo dài hai tháng với 200 học sinh lớp bảy ở Thâm Quyến, [[feedback|phản hồi]] được ChatGPT hỗ trợ cho việc đọc tiếng Trung tạo ra mức tăng 30.40 điểm trên một thang đo phản hồi và 17.95 trên định hướng phản hồi, so với sự suy giảm ở lớp nhận phản hồi thông thường ([[chatgpt-feedback-orientation-chinese-reading-2026|Chen và cộng sự, 2026]]). Cơ chế được cho là [[feedback-literacy|năng lực phản hồi]], không phải hiểu văn bản, và câu hỏi [[assessment|đánh giá]] — liệu điểm số có cùng ý nghĩa giữa các điều kiện hay không — vẫn để ngỏ.

## Khả năng đọc: điều gì khiến một văn bản trở nên khó

Khả năng đọc là phép đo lường lâu đời nhất trong lĩnh vực này và là thứ mà AI làm lung lay nhiều nhất. Điểm Flesch–Kincaid hay Lexile ước lượng độ khó từ các đặc điểm bề mặt, chủ yếu là độ dài từ và câu. CLARA được xây dựng trên phản đối rằng hai câu chuyện có cùng điểm số có thể đòi hỏi những công việc nhận thức, ngôn ngữ và cảm xúc-xã hội khác nhau: hệ phân loại phát triển gồm 122 nhãn của nó đạt độ chính xác trùng khớp 0.904 so với tham chiếu độ tuổi của nhà xuất bản và 0.81 mức đồng thuận với xếp hạng của các nhà giáo dục được làm mù, so với 0.603 của công thức FKGL ([[clara-developmental-appropriateness-children-stories-2026|Yin và cộng sự, 2026]]). Vấn đề [[assessment-validity|tính hợp lệ]] chính là điểm mấu chốt — một công thức có thể nhất quán mà vẫn đo sai thứ.

Hai nghiên cứu khác mở rộng thêm khoảng cách. Bird kết hợp phân loại transformer với các đặc trưng ngôn ngữ học tính toán để xếp văn học tiếng Anh vào một Key Stage của Anh, đạt F1 0.996 và đóng gói kết quả thành một công cụ cho giáo viên ([[bird-multimodal-educational-literature-2026|Bird, 2026]]). Clark và cộng sự đi hoàn toàn xuống dưới bề mặt, đo những cấu trúc có chi phí xử lý đã biết — n-gram tần suất thấp, phụ thuộc dài, danh từ xếp chồng, động từ chuyển loại từ danh từ, chủ ngữ vô sinh, mệnh đề quan hệ bổ ngữ rút gọn — và phát hiện rằng các mô hình gần đây lạm dụng chúng so với chính những diễn giải giữ nghĩa của chúng và so với đường cơ sở của con người ([[clark-ai-generated-language-readability-2026|Clark và cộng sự, 2026]]). Khả năng đọc, trên bằng chứng này, là một thuộc tính của những đòi hỏi xử lý mà văn bản đặt ra và của người tạo ra nó, không chỉ của các thống kê độ dài.

Hệ quả thực tiễn là một điểm số theo cấp lớp là một bảo đảm yếu đối với bất kỳ văn bản nào, và là một bảo đảm đặc biệt yếu đối với văn bản do AI viết.

Nhận thức của đối tượng mục tiêu giờ đây có thể đo trực tiếp. [[thome-perceived-text-complexity-student-profiles-2025|Thome và cộng sự, 2025]] thu thập một bộ dữ liệu 3,954 chú thích từ 193 học sinh trung học Đức đánh giá các câu từ những hướng dẫn hướng nghiệp và Wikipedia, và thấy rằng người đọc không đồng ý với công thức: 72.8% số chú thích là rất dễ hoặc dễ bất chấp điểm Flesch-Reading-Ease thấp của mẫu. Phân tích SHAP của một mô hình dựa trên hồ sơ cho thấy các đặc điểm của người đọc dẫn dắt nhận thức đó — ngôn ngữ nói ở nhà là đặc trưng cá nhân có ảnh hưởng nhất (0.09), trên giới tính (0.08) và tự đánh giá kỹ năng tiếng Đức (0.07) — nên một điểm số theo cấp lớp không chỉ bỏ sót những đòi hỏi xử lý của văn bản mà còn bỏ sót việc nó đang đo trải nghiệm đọc của ai.

## Thích ứng và sinh tạo văn bản

Nhóm nghiên cứu lớn nhất sinh tạo hoặc viết lại văn bản cho một người đọc. Ba cách tiếp cận khác nhau ở điều chúng kiểm soát:

- **Sinh tạo có kiểm soát trình độ.** [[llm-training-and-fine-tuning|Tinh chỉnh]] ba mô hình 8B trên một [[curriculum-design|chương trình]] đọc cho trẻ em do chuyên gia thiết kế và các câu chuyện từ GPT-4o và Llama 3.3 70B đã vượt qua cả hai mô hình zero-shot lớn hơn trên các chỉ số liên quan đến độ khó, với những vấn đề an toàn không đáng kể ([[llm-children-reading-story-generation|Li và cộng sự, 2026]]).
- **Tài liệu phân hóa.** Một quy trình GenAI được đặt prompt theo vai trò cho tài liệu đọc [[english-education|EAP]] cải thiện kết quả chủ yếu bằng cách thêm các tầng hỗ trợ đặc thù theo trình độ — chú giải, tách câu, gợi ý tu từ, prompt phê phán — chứ không bằng cách thay đổi độ phức tạp ở cấp đoạn văn, với hiệu ứng lớn nhất ở người học trình độ cao (d = 1.40) ([[genai-differentiated-eap-reading-materials-2026|Gao, 2026]]).
- **Bài đọc khóa học được may đo.** Một khóa học sau đại học thay sách giáo khoa bằng các bài đọc theo yêu cầu được may đo theo mối quan tâm và trình độ hiểu; 24 sinh viên đánh giá chúng hữu ích và 75% đồng ý rằng họ học được nhiều hơn, trong khi phân tích hiện vật phát hiện thiếu khả năng truy vết và trích dẫn không nhất quán ([[sidorkin-ai-generated-course-readings-2026|Sidorkin, 2026]]).

Đơn giản hóa là biến thể thứ tư, và nút thắt của nó là đánh giá chứ không phải sinh tạo. MuTSE ghép một quy trình sinh tạo theo từng mô hình với một cỗ máy căn chỉnh ngữ nghĩa theo tầng để các bản đơn giản hóa có thể được so sánh và chấm điểm theo những tiêu chí có ý nghĩa sư phạm thay vì một con số khả năng đọc duy nhất ([[text-simplification-its|Roscan và cộng sự, 2026]]).

## Người đọc, giao diện và khả năng tiếp cận

Đọc cũng là một câu hỏi về khả năng tiếp cận. AIRRI kết xuất tài liệu bài tập thành các hình ảnh bị nhiễu để đánh bại các quy trình từ chụp màn hình đến [[llm|LLM]], và các tác giả báo cáo cái giá về khả năng đọc một cách trung thực: các lớp phủ sọc được cả bốn chuyên gia thiết kế và kiểu chữ được phỏng vấn đánh giá là dễ đọc, trong khi sai sót trích xuất đạt 100% ([[airri-machine-resistant-reading-interface-2026|Airri và cộng sự, 2026]]). Sự đánh đổi giữa khả năng đọc của máy và khả năng đọc của con người là một quyết định thiết kế có cái giá về khả năng tiếp cận.

Đối với người học mắc chứng khó đọc, một tổng quan theo hướng dẫn [[meta-analysis-systematic-review|PRISMA]] trên 72 nghiên cứu từ 2018 đến 2024 cho thấy AI được dùng để phát hiện, [[assistive-technology|hỗ trợ trợ năng]] và [[personalized-learning|học tập cá nhân hóa]], nhưng với nền bằng chứng phân mảnh và ít thẩm định thực nghiệm; AI sinh tạo xuất hiện rất ít ([[dabaghi-ai-dyslexia-education-review-2026|Dabaghi và cộng sự, 2026]]). Độ khó đọc là nơi [[neurodiversity|thần kinh đa dạng]] và [[accessibility|khả năng tiếp cận]] gặp chương trình nghị sự chung về đọc, chứ không phải một chủ đề riêng.

## Bằng chứng cho thấy và không cho thấy điều gì

Nhánh này giàu đo lường và nghèo kết quả. Có những công cụ đã được thẩm định (AIR), những mô hình độ khó đã được thẩm định (CLARA, Bird), và một tập hợp ngày càng lớn các công cụ sinh tạo và đơn giản hóa. Có rất ít nghiên cứu có đối chứng nối một can thiệp đọc với thu hoạch hiểu văn bản, và một số nghiên cứu đánh giá gây nhiễu lẫn giữa nguồn đoạn văn với hình thức triển khai hoặc giám thị. Cỡ mẫu đều nhỏ: 53 sinh viên trong nghiên cứu tình huống đánh giá đọc, 24 trong nghiên cứu bài đọc may đo, 200 học sinh lớp bảy trong bán thực nghiệm lớn nhất. Bằng chứng ghi nhận một không gian thiết kế, không phải một hiệu ứng đã được xác lập.

Độ lưu loát ở đầu bậc tiểu học là ngoại lệ cho đến nay: tại một trường, học sinh lớp một và lớp hai ghi nhận ít nhất 10 phút mỗi tuần trong 6 tuần đạt mức tăng cao hơn các bạn cùng lứa có liều lượng thấp (g = 0.56), một so sánh về liều lượng chứ không phải một thử nghiệm ([[burns-ai-tutor-reading-growth-2026|Burns và Morton (2026)]]).

Bài kiểm tra lớn nhất cho một gia sư đọc AI đến nay là một thử nghiệm liều–đáp ứng, không phải thử nghiệm đối chứng. Tại Bắc Ireland, 5,004 học sinh lớp P3, P5, P7 và Year 8 dùng Amira Learning tại 114 trường. Mức cải thiện trên thước đo đọc của chính nền tảng tăng từ độ lớn hiệu ứng 0.06 dưới 10 phút mỗi tuần lên 0.45 ở 30 phút hoặc hơn. Một so sánh ghép cặp 778 cặp đặt chênh lệch nhóm cao nhất ở 0.25. Chỉ 7.03% học sinh đạt liều dự định, và mọi thước đo đều từ bên trong nền tảng, nên đường cong mô tả việc luyện trên nhiệm vụ của Amira nhiều như mức tăng đọc ([[afonso-reading-with-ai-northern-ireland-2026|Afonso và Alexander, 2026]]).

[[kreijkes-llm-note-taking-reading-comprehension-2026|Kreijkes và các đồng nghiệp (2026)]] kiểm tra liệu một chatbot có giúp người đọc hay không trong một thử nghiệm đăng ký trước với 344 học sinh Year 10 tại bảy trường trung học ở Anh. Mỗi học sinh đọc hai đoạn văn lịch sử với một LLM, với việc ghi chú, hoặc với cả hai; ba ngày sau, chỉ ghi chú vượt qua LLM về ghi nhớ nguyên văn (d = 0.44), hiểu văn bản (d = 0.38) và nhớ lại tự do (d = 0.21). LLM + Ghi chú lấy lại được phần nào ở hai kết quả đầu nhưng không ở nhớ lại tự do (beta = -0.08, p = .854). Học sinh đánh giá LLM dễ hơn, hữu ích hơn và thú vị hơn trong khi đạt điểm thấp hơn, và 25.63% những người ở điều kiện kết hợp sao chép hơn 70% cách diễn đạt của nó vào ghi chú của mình.

**Nền tảng đọc sớm là một bài toán thiết kế khác.** Một hướng dẫn Fab AI năm 2026 lập luận rằng gia sư đọc AI phải biết ánh xạ âm–ký tự của ngôn ngữ đích, giới thiệu âm theo trình tự đã được kiểm chứng và cung cấp văn bản giải mã được — những năng lực mà công cụ đọc thông thường và các bộ đánh giá gia sư AI hiện có phần lớn không kiểm tra ([[robledo-ai-tutoring-foundational-literacy-2026|Robledo và Davidson, 2026]]).

## Những hiểu lầm phổ biến

- **"Một điểm khả năng đọc cho bạn biết một văn bản có phù hợp hay không."** Một điểm số đo các đặc điểm bề mặt; so sánh của CLARA với FKGL và các đặc trưng xử lý của Clark và cộng sự đều cho thấy nó bỏ sót bao nhiêu phần của độ khó.
- **"Văn bản do AI sinh tạo dễ hơn vì nó được sinh ra cho một trình độ."** Bằng chứng chạy theo hướng ngược lại với đầu ra của mô hình: các mô hình tiên tiến lạm dụng những cấu trúc gắn với chi phí hiểu văn bản.
- **"Đọc với AI là một hành vi duy nhất."** Thang AIR tìm thấy bốn động cơ riêng biệt, và chúng dự báo những kiểu sử dụng khác nhau.
- **"Nếu AI có thể viết lại văn bản, trình độ đọc không còn quan trọng nữa."** Việc phân hóa thay đổi phần hỗ trợ quanh một đoạn văn nhiều hơn là độ phức tạp cấu trúc của chính đoạn văn, và đó là một can thiệp khác với việc hạ thấp trình độ của nó.
