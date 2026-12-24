---
title: "Phân loại học tập của Bloom (Bloom's Taxonomy)"
created: "2026-11-30T10:37:34-05:00"
updated: "2026-11-30T10:37:34-05:00"
translation_of: "concepts/bloom-taxonomy"
source_updated: "2026-11-26T03:25:00-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
type: concept
research_method: [literature review]
confidence: high
foundations: [theories-and-frameworks, learning-design, curriculum-design, critical-thinking]
pedagogy: [learning-theories, metacognition, icap-framework, mastery-learning, scaffolding, inquiry-based-learning]
assessment: [assessment, automated-question-generation, automated-assessment, educational-measurement, formative-assessment, assessment-validity]
technology: [generative-ai, llm, machine-learning, educational-nlp]
methods: [quantitative-research, qualitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [learning-theories, critical-thinking, metacognition, icap-framework, tpack, mastery-learning, scaffolding, inquiry-based-learning, automated-question-generation, automated-assessment, educational-measurement, assessment-validity, formative-assessment, generative-ai, llm, machine-learning, cognitive-offloading, higher-ed, k-12, curriculum-design]
connected_articles: [austin-bloom-taxonomy-generative-ai-2026, bloom-aligned-educational-control-llms, bloom-classifier-ai-assisted-questions-2026, bloom-taxonomy-llm-item-classification-2026, cross-dataset-bloom-question-classification, hamzah-reusable-skill-files-assessment-generation-2026, llm-educational-question-cognitive-depth, luo-ibl-patterns-llm-bloom-2026, stewart-tag-question-categorization-competency-2026, student-cognitive-offloading-ai-higher-ed-2026, student-llm-use-ai-question-difficulty-data-science-2026]

---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Tổng hợp:** Phân loại học tập của Bloom đang đảm nhận hai công việc khác nhau trong [[ai-education|AI trong giáo dục]], và việc đánh đồng hai công việc ấy là nguồn gốc của phần lớn các tranh luận trong lĩnh vực về nó. Với tư cách một **công cụ phân loại**, nó mã hóa mức độ nhận thức của các câu hỏi và của đầu ra do máy tạo ra, và ngày càng nhiều công trình cho thấy những mã ấy mong manh: các bộ phân loại được huấn luyện trên những ngân hàng câu hỏi do con người tuyển chọn sụp đổ trước các câu hỏi do AI sinh ra, mức độ dự định gần như không giải thích được độ khó thực nghiệm của một câu hỏi, và sự đồng thuận giữa AI với giảng viên tốt nhất cũng chỉ ở mức trung bình. Với tư cách một **khuôn khổ thiết kế và sắp xếp trình tự**, nó sắp xếp mức đòi hỏi nhận thức, và ở đây [[generative-ai|AI sinh tạo]] đã thúc đẩy một sự điều chỉnh chứ không phải một sự khai tử — đệ quy lấy hiện vật làm điểm xuất phát, các trật tự đảo ngược, và những khuôn khổ đo xem sự hỗ trợ đóng vai giàn giáo hay lối tắt. Nên coi phân loại này là một từ vựng chung mà các nhãn của nó cần được kiểm định, hơn là một cái thang mà các bậc của nó dự báo việc học.

## Những câu hỏi cần cân nhắc

- Khi bạn gắn nhãn "phân tích" hay "đánh giá" cho một câu hỏi, bạn có bằng chứng nào cho thấy một học sinh trả lời câu hỏi ấy thực sự thực hiện công việc nhận thức đó?
- Nếu một bộ phân loại có thể gắn nhãn mức Bloom cho một câu hỏi, điều đó có cho bạn biết gì về độ khó của câu hỏi, hay chỉ về cách nó được diễn đạt?
- Một học sinh nộp một bài luận trôi chảy được tạo ra với AI. Hiện vật ấy làm bằng chứng cho mức Bloom nào, và quá trình làm bằng chứng cho mức nào?
- "Tư duy bậc cao" có luôn là đích nhắm, hay đôi khi sự trôi chảy nền tảng lại cần các bậc thấp trước?
- Ai kiểm tra đầu ra của AI so với mức mà nhiệm vụ được thiết kế để khơi ra — học sinh, giảng viên, hay hệ thống?

## Giới thiệu

Phân loại học tập của Bloom là từ vựng được dùng rộng rãi nhất để mô tả mức đòi hỏi nhận thức của các nhiệm vụ học tập, và trong AI trong giáo dục nó hiếm khi trung tính. Nó xuất hiện như lược đồ mã hóa cho một ngân hàng đánh giá, như đích mà một [[scaffolding|giàn giáo]] phải chạm tới, như thước đo cho những gì một [[llm|mô hình ngôn ngữ lớn]] có thể tạo ra, và như cấu trúc kế thừa mà [[generative-ai|AI sinh tạo]] được cho là đã phá vỡ. Phân loại năm 1956 sắp xếp các mục tiêu giáo dục từ Remember đến Evaluate; bản điều chỉnh năm 2001 của Anderson và Krathwohl đổi tên và sắp xếp lại chúng thành sáu mức thường được hiểu hiện nay — Remember, Understand, Apply, Analyze, Evaluate, Create. Kim tự tháp quen thuộc là một cách viết tắt bằng hình ảnh xuất hiện sau này, không thuộc về bản nào trong hai bản.

Tính hữu ích của cấu trúc này trong lĩnh vực đến từ việc nó là một *từ vựng chung*. Rủi ro của nó đến từ việc nó bị coi là một *phép đo*. Một nhãn mức độ mô tả thao tác nhận thức mà một nhiệm vụ định khơi ra; nó không mô tả thao tác mà người học thực hiện, độ khó của câu hỏi, hay chất lượng của kết quả. Phần lớn văn liệu thời AI là một cuộc tranh luận về việc nhãn Bloom có thể mang được điều nào trong ba điều ấy.

## Hai công việc: công cụ phân loại và khuôn khổ thiết kế

Công việc thứ nhất mang tính công cụ. Các nhà nghiên cứu và các hệ thống dùng phân loại này để mã hóa câu hỏi và đầu ra ở quy mô lớn: một ngân hàng đánh giá được gắn nhãn theo mức độ, câu hỏi của một mô hình được sắp xếp theo mức độ mà chúng có vẻ đòi hỏi, công việc được ủy thác của người học được phân loại theo thao tác nhận thức đã bàn giao. Đây là công việc đã bị kiểm tra gay gắt nhất, và các kết quả thật đáng suy ngẫm.

Công việc thứ hai mang tính kiến trúc. Phân loại này sắp xếp những gì người học được yêu cầu làm, nên nó định hình [[curriculum-design|chương trình]], trình tự nhiệm vụ và [[rubrics|rubric]]. Ở đây câu hỏi không phải là liệu các nhãn có chính xác hay không mà là liệu trật tự có đúng hay không — và liệu nó còn đúng khi một cỗ máy có thể tạo ra hiện vật ở đỉnh của trật tự. Hai công việc thất bại theo những cách khác nhau: một công cụ phân loại thất bại khi các nhãn của nó không sống sót qua tiếp xúc với câu hỏi thật; một khuôn khổ thiết kế thất bại khi trình tự của nó không còn mô tả cách việc học diễn ra.

## Bloom như một công cụ phân loại trong AIED

Phân loại Bloom tự động là một tiểu lĩnh vực đã ổn định nhưng vẫn mang một vấn đề tổng quát hóa còn nóng. Các mô hình được huấn luyện trên những ngân hàng câu hỏi do con người viết và tuyển chọn hoạt động tốt trong phân phối và kém ở nơi khác. Một bộ phân loại đạt macro F1 = 0.88 trên chính ngân hàng của nó tụt xuống 0.48 và 0.20 trên hai tập câu hỏi do AI sinh ra. Các tác giả truy nguyên sự sụt giảm về sự gần như vắng mặt của các động từ kích hoạt Bloom tường minh trong văn bản được sinh ra, chứ không phải về kích thước mô hình: các câu hỏi được sinh ra trung bình có nhiều từ hơn hẳn (18.2 so với 9.3) và chỉ chia sẻ trung vị 10.5% số động từ kích hoạt với kho ngữ liệu được tuyển chọn ([[bloom-classifier-ai-assisted-questions-2026|Castanares và cộng sự, 2026]]). Công trình liên tập dữ liệu kể cùng một câu chuyện: các mô hình học máy có giám sát và học sâu suy giảm đáng kể trên những tập dữ liệu chưa từng thấy, trong khi [[llm|LLM]] được cung cấp ví dụ trong ngữ cảnh và các động từ hành động đặc thù của khóa học vẫn giữ được độ ổn định ([[cross-dataset-bloom-question-classification|Phân loại Bloom liên tập dữ liệu, 2026]]).

Sự đồng thuận với con người cũng có giới hạn. Một công cụ lập bản đồ chương trình áp dụng cho 62 câu hỏi về dược trị liệu đạt 59.7% đồng thuận với nhãn của giảng viên trên Phân loại của Bloom (Cohen's κ = 0.57) — mức mạnh nhất trong bốn khuôn khổ năng lực được thử nghiệm, và vẫn chỉ ở mức trung bình ([[stewart-tag-question-categorization-competency-2026|Stewart và cộng sự, 2026]]). Một LLM phân loại 265 câu hỏi toán chỉ đồng thuận ở mức khá với các chuyên gia mã hóa (κ = .22) và kéo các câu hỏi về dải Apply/Analyze ([[bloom-taxonomy-llm-item-classification-2026|Altaweel & Moussa, 2026]]).

## Một nhãn mức độ dự báo được gì và không dự báo được gì

Phát hiện sắc nét nhất là một mức Bloom dự định gần như không cho bạn biết gì về cách một câu hỏi hành xử. Trên 265 câu hỏi toán bốn lựa chọn từ các kỳ thi tập trung, mức độ dự định giải thích dưới 5% phương sai của độ khó thực nghiệm (ε² = .043) và không giải thích được chút phương sai nào của độ phân biệt, trong khi phân loại của một LLM chỉ đồng thuận ở mức khá với các chuyên gia ([[bloom-taxonomy-llm-item-classification-2026|Altaweel & Moussa, 2026]]). Mô thức này lặp lại ở phía sinh câu hỏi: trong một nghiên cứu lớp học khoa học dữ liệu kéo dài 10 tuần, nhãn độ khó được sinh ra tương quan gần như hoàn hảo với mức Bloom được sinh ra cùng nó nhưng hoàn toàn không tương quan với độ khó thực nghiệm ([[student-llm-use-ai-question-difficulty-data-science-2026|An & Wang, 2026]]). Các nhãn bám theo cách diễn đạt mà một mô hình được yêu cầu, không bám theo tư duy mà người học phải thực hiện.

Đây là lý do phân loại này thuộc về bên cạnh [[educational-measurement|đo lường giáo dục]] và [[assessment-validity|độ hiệu lực]] chứ không phải bên trong chúng. Một mã Bloom là một khẳng định về mức đòi hỏi nhận thức dự định; liệu khẳng định ấy có đúng hay không là một câu hỏi đo lường, và bằng chứng nói rằng thường là không.

## Bloom như một khuôn khổ thiết kế và sắp xếp trình tự

Công việc thiết kế đã tạo ra lập luận thời AI có hệ quả lớn hơn. Austin, Gulya và Kassorla cho rằng [[generative-ai|AI sinh tạo]] cắt đứt giả định mà việc dùng phân loại này trong [[assessment|đánh giá]] dựa vào — rằng một sản phẩm hoàn chỉnh làm bằng chứng cho tư duy đã tạo ra nó ([[austin-bloom-taxonomy-generative-ai-2026|Austin và cộng sự, 2026]]). Cách đọc của họ vừa mang tính lịch sử vừa mang tính kỹ thuật: kim tự tháp là một cách đọc sai một phân loại có ý định thứ bậc nhưng chưa bao giờ được vẽ như vậy, và chính hình ảnh cái thang đã khiến sản phẩm trông giống như bằng chứng. Các giải pháp của họ giữ nguyên sáu mức và thay đổi trật tự hoặc điểm vào. Bloom đảo ngược bắt đầu từ Create rồi đi xuống, nên sự phụ thuộc vào công cụ là cao nhất ở nơi người học có ít nhất để đối chiếu nó; UnBlooms tổng quát hóa bước chuyển này thành đệ quy lấy hiện vật làm trước, nơi bằng chứng có thể đánh giá được chính là việc chất vấn, điều chỉnh và định hướng mà người học áp lên một bản nháp do máy tạo ra.

Một hướng song song đo trực tiếp câu hỏi thiết kế. Một khuôn khổ gắn với Bloom cho [[llm|LLM]] coi "kiểm soát giáo dục" là khả năng bảo tồn ý định giảng dạy của một nhiệm vụ trong khi dịch chuyển mức đòi hỏi nhận thức của nó lên các mức cao hơn — một thước đo xem sự hỗ trợ đóng vai giàn giáo hay lối tắt ([[bloom-aligned-educational-control-llms|Kiểm soát giáo dục gắn với Bloom, 2026]]). Những người khác dùng các mức này một cách phân tích: một nghiên cứu khám phá về sinh viên làm việc với LLM trong một nhiệm vụ viết khoa học dữ liệu theo hướng [[inquiry-based-learning|học qua khám phá]] đã nhận diện mười bốn mô thức tương tác phân bố trên các mức nhận thức ([[luo-ibl-patterns-llm-bloom-2026|Luo và cộng sự, 2026]]), và một đánh giá sáu mô hình phát hiện các hệ thống sinh câu hỏi ghi nhớ sự kiện tốt và câu hỏi bậc cao kém ([[llm-educational-question-cognitive-depth|Wang và cộng sự, 2026]]).

## Hàm ý cho thực tiễn

- **Giảng viên.** Hãy gắn nhãn một nhiệm vụ theo điều sinh viên phải làm, rồi kiểm tra nhãn ấy so với cách họ thực sự thể hiện. Hai điều này khớp nhau ít thường xuyên hơn từ vựng gợi ý.
- **Giảng viên.** Khi sản phẩm có thể do máy làm ra, hãy chấm việc chất vấn: sinh viên đã hỏi gì, đã thay đổi gì, đã từ chối gì.
- **Nhà thiết kế đánh giá.** Hãy thử một vài câu hỏi với sinh viên trước khi tin vào một mức độ dự định, và thử bất kỳ bộ phân loại nào trên câu hỏi từ chính khóa học của bạn thay vì trên ngân hàng mà nó được khớp vào.
- **Lãnh đạo chương trình.** Giữ sáu mức như từ vựng để sắp xếp trình tự và coi trật tự là một lựa chọn thiết kế: bắt đầu từ Create là điều có thể biện minh khi một công cụ có thể tạo ra bản nháp.
- **Nhà nghiên cứu.** Hãy báo cáo hiệu năng ngoài phân phối cho bất kỳ bộ phân loại nào bạn công bố, và mã hóa công việc được ủy thác theo mức độ như hành vi chứ không phải như việc học ([[student-cognitive-offloading-ai-higher-ed-2026|Piatnitckaia và cộng sự, 2026]]).

## Nơi bằng chứng còn mỏng

- **Các nghiên cứu phân loại chỉ dùng một ngân hàng câu hỏi.** Các phát hiện về sự suy giảm mạnh trong phạm vi nghiên cứu của chúng và chưa được lặp lại trên nhiều lĩnh vực môn học.
- **Phát hiện về độ khó đến từ toán học.** Dưới 5% phương sai được giải thích trên 265 câu hỏi bốn lựa chọn là một kết quả sắc nét từ một hệ thống thi, không phải một quy luật chung cho mọi ngành học.
- **Chưa có thử nghiệm thiết kế.** Các trật tự đảo ngược, đệ quy lấy hiện vật làm trước và kiểm soát gắn với Bloom được lập luận hoặc minh họa trong từng trường hợp đơn lẻ; chưa có cái nào được so sánh với một khóa học được sắp xếp trình tự theo cách thông thường.
- **Các nghiên cứu đồng thuận đo người chấm, không đo người học.** Sự đồng thuận giữa người chấm ở mức trung bình nói rằng các nhãn còn tranh cãi được giữa các chuyên gia; nó không nói gì về điều sinh viên làm với nhiệm vụ.

## Những hiểu lầm phổ biến

**"Một nhãn Bloom cho bạn biết độ khó của một câu hỏi."** Trên 265 câu hỏi toán, mức độ dự định giải thích dưới 5% phương sai của độ khó. Một nhãn mô tả mức đòi hỏi nhận thức dự định, không mô tả hành vi thực nghiệm.

**"Phân loại này là một kim tự tháp, và việc học leo lên nó."** Kim tự tháp là một cách viết tắt bằng hình ảnh xuất hiện sau này; bản gốc năm 1956 lẫn bản điều chỉnh năm 2001 đều không được vẽ như vậy, và lập luận thời AI chính là chỗ một sản phẩm hoàn chỉnh ở đỉnh không còn làm bằng chứng cho việc leo lên.

**"AI giờ đây có thể phân loại mức nhận thức một cách đáng tin cậy."** Hiệu năng của bộ phân loại trong phân phối không sống sót qua việc thay đổi nguồn câu hỏi, và sự đồng thuận giữa AI với giảng viên trên các ngân hàng câu hỏi thật tốt nhất cũng chỉ ở mức trung bình (κ = 0.57 trong trường hợp mạnh nhất).

**"AI sinh tạo khiến Phân loại của Bloom trở nên lỗi thời."** Nó khiến một *cách dùng* phân loại này — đọc sản phẩm như bằng chứng của quá trình — trở nên không thể đứng vững. Như một từ vựng chung cho mức đòi hỏi dự định, và như một đối tượng cần được kiểm định, nó vẫn là điểm tham chiếu chung của lĩnh vực.
