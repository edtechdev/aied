---
title: "Phân tích mạng (Network Analysis)"
created: "2026-11-30T10:37:34-05:00"
updated: "2026-11-30T10:37:34-05:00"
type: concept
technology: [knowledge-graph, learning-analytics]
confidence: high
methods: [network-analysis, research-methods-aied]
translation_of: "concepts/network-analysis"
source_updated: "2026-11-23T11:40:00-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [learning-analytics, knowledge-graph, meta-analysis-systematic-review, student-modeling, student-engagement, collaborative-learning, metacognition, ai-literacy, scaffolding, feedback]
connected_articles: [caeai-response-length-ai-ethics-education-2026, penny-transition-network-analysis-efl-writing-2026, tracing-genai-literacy-interaction-patterns, hao-human-ai-collaborative-problem-solving-cognition, misiejuk-cognitive-offloading-prompting-2026, youtube-frames-chatgpt-education, agency-gap-ai-writing, synthetic-educational-data-structural-fidelity-2026, dang-human-ai-collaboration-competency-2026, saqr-transition-network-analysis-framework-2025]
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Phân tích mạng** — nhóm các [[research-methods-aied|phương pháp nghiên cứu]] mô hình hóa các thực thể (con người, khái niệm, hành động hoặc mã) như những **nút** được nối bởi các **cạnh** biểu thị quan hệ hoặc chuyển tiếp, rồi phân tích cấu trúc và động thái của mạng thu được để làm lộ ra những mô thức mà việc đếm tần suất hay so sánh theo cặp không thấy được. Trong nghiên cứu AI trong giáo dục, phân tích mạng được dùng để lập bản đồ các mô thức tương tác giữa người học và công cụ AI, mô hình hóa cách các yếu tố tri thức hay diễn ngôn cùng xuất hiện, và lần theo các chuỗi hành vi theo thời gian. Nó bao gồm các biến thể riêng biệt — **Phân tích Mạng Nhận thức luận** (Epistemic Network Analysis, ENA, mô hình hóa sự đồng xuất hiện của các mã/cấu trúc), **Phân tích Mạng Xã hội** (Social Network Analysis, SNA, mô hình hóa quan hệ giữa người với người), và **Phân tích Mạng Chuyển tiếp** (Transition Network Analysis, TNA, mô hình hóa các chuỗi trạng thái theo thời gian) — mỗi biến thể hiện thực hóa "học tập như sự kết nối" theo một cách khác nhau. ([[tracing-genai-literacy-interaction-patterns|Chen và cộng sự (2026)]]) ([[penny-transition-network-analysis-efl-writing-2026|Woollaston và cộng sự, 2026]]) ([[misiejuk-cognitive-offloading-prompting-2026|Misiejuk và cộng sự, 2026]])

## Những câu hỏi cần cân nhắc

- Khi nghe "phân tích mạng" trong giáo dục, bạn hình dung ra những gì — bản đồ tình bạn giữa học sinh, các liên kết giữa những ý tưởng, hay điều gì khác? Những hình ảnh đó khác gì so với việc chỉ đếm xem các sự việc xảy ra bao nhiêu lần?
- Giả sử bạn muốn biết học sinh có thực sự tiếp nhận phản hồi của một công cụ viết AI hay chỉ lấy đáp án. Vì sao một chỉ số "họ đã bấm bao nhiêu lần" có thể bỏ lỡ câu chuyện mà một chuỗi hành động (ví dụ: một vòng lặp sửa bài so với một vòng lặp trò chuyện) sẽ làm lộ ra?
- Ba biến thể là quan trọng: phân tích mạng Nhận thức luận, Xã hội và Chuyển tiếp. Không cần biết chi tiết, bạn có đoán được biến thể nào sẽ dùng để nghiên cứu (a) cách con người cộng tác, (b) những ý tưởng nào cùng xuất hiện trong lập luận của học sinh, và (c) cách người học chuyển dịch giữa các trạng thái theo thời gian?
- Một nhà nghiên cứu phát hiện người học có năng lực đọc hiểu cao và thấp đều dùng cùng một công cụ AI nhưng tạo ra những cấu trúc lập luận rất khác nhau. Điều đó nói gì với bạn về việc đánh giá công cụ AI bằng một điểm trung bình duy nhất?
- Các chỉ số mạng như "mật độ" và "tính trung tâm" mô tả xem tương tác là ngẫu nhiên hay được tổ chức quanh các nút trung tâm (hub). Khi nào một mạng có tổ chức xoay quanh một người học là dấu hiệu của cộng tác tốt — và khi nào là dấu hiệu của vấn đề?

## Giới thiệu

Các phương pháp phân tích mạng chia sẻ một tiền đề cốt lõi: cấu trúc của các kết nối — không chỉ sự hiện diện hay tần suất của chúng — mang ý nghĩa. Thay vì hỏi "X đã xảy ra bao nhiêu", chúng hỏi "các yếu tố được kết nối với nhau như thế nào, và sự kết nối đó làm lộ ra điều gì về [[metacognition|nhận thức]], [[collaborative-learning|cộng tác]] hay các quá trình học tập?" Điều này khiến chúng đặc biệt có giá trị trong AI trong giáo dục, nơi các nhà nghiên cứu ngày càng muốn hiểu *quá trình* [[student-ai-interaction|tương tác người học–AI]] (cách người học điều hướng [[feedback|phản hồi]], đối thoại và sửa bài) chứ không chỉ sản phẩm (điểm cuối kỳ, tỷ lệ lỗi).

## Các biến thể được sử dụng trong nghiên cứu

- **Phân tích Mạng Nhận thức luận (ENA)** — biến thể phổ biến nhất trong tài liệu (được bàn đến trong khoảng 24 bài báo). ENA mô hình hóa sự đồng xuất hiện của các mã hay cấu trúc trong những phân đoạn diễn ngôn hoặc hoạt động, tạo ra các mạng cho thấy những ý tưởng, kỹ năng hay hành động nhận thức luận nào thường gắn với nhau trong một bối cảnh nhất định. Nó được dùng để so sánh cách các nhóm khác nhau (ví dụ: người học có năng lực đọc hiểu cao so với thấp, cộng tác viên là người so với AI) tổ chức nhận thức của mình. ([[tracing-genai-literacy-interaction-patterns|Chen và cộng sự (2026)]]) ([[hao-human-ai-collaborative-problem-solving-cognition|Hao và cộng sự, 2026]])
- **ENA cũng lập bản đồ cách [[teacher-role|nhà giáo dục]] nói về năng lực.** Áp dụng Phân tích Mạng Nhận thức luận cho các cuộc phỏng vấn với 24 nhà giáo dục đại học ở Aotearoa New Zealand đã mô hình hóa các liên kết giữa bảy chiều của HACC và phát hiện mạng của các nhà giáo dục chủ chốt khác biệt đáng kể so với nhà giáo dục cấp cao (U = 10.00, p = .04) và nhà giáo dục mới vào nghề (U = 7.00, p = .01) trên trục thứ nhất ([[dang-human-ai-collaboration-competency-2026|Dang và cộng sự (2026)]]).
- **Phân tích Mạng Xã hội (SNA)** — mô hình hóa quan hệ giữa người với người (người học, giáo viên, tác tử) để làm lộ ra cấu trúc cộng tác, ảnh hưởng, tính trung tâm và cộng đồng. Hữu ích cho việc nghiên cứu [[collaborative-learning|học tập cộng tác]] và học tập đồng đẳng. ([[misiejuk-cognitive-offloading-prompting-2026|Misiejuk và cộng sự, 2026]])
- **Phân tích Mạng Chuyển tiếp (TNA)** — mô hình hóa các chuỗi trạng thái rời rạc theo thời gian (ví dụ: các hành động của người học trong một phiên dạy kèm) như một mạng có hướng, lượng hóa xác suất chuyển dịch giữa các trạng thái. TNA được dùng để làm lộ ra các vòng lặp hành vi, lộ trình và động thái tiếp nhận trong tương tác người học–AI. ([[penny-transition-network-analysis-efl-writing-2026|Woollaston và cộng sự, 2026]])

Những phương pháp này khác với một **[[knowledge-graph|đồ thị tri thức]]**, vốn là một cấu trúc dữ liệu để biểu diễn và suy luận trên các sự kiện (một ontology/kho bộ ba), chứ không phải một phương pháp phân tích để nghiên cứu quá trình hay cấu trúc quan hệ.

## Phân tích mạng trong nghiên cứu AI trong giáo dục

Các phương pháp mạng được dùng xuyên suốt cơ sở bằng chứng để trả lời những câu hỏi mà các chỉ số tổng hợp không thể:

- **Mở "hộp đen" của tương tác người học–AI.** TNA làm lộ ra *quá trình* — các vòng lặp hành vi và lộ trình người học đi qua khi dùng công cụ AI (ví dụ: một "vòng lặp sửa bài" so với một "vòng lặp trò chuyện" trong [[writing-education|giáo dục viết]] có [[conversational-ai|chatbot]] làm giàn giáo) thay vì chỉ đầu ra cuối cùng. ([[penny-transition-network-analysis-efl-writing-2026|Woollaston và cộng sự, 2026]])
- **So sánh cấu trúc nhận thức giữa các nhóm.** ENA cho thấy các nhóm khác nhau kết nối các cấu trúc theo cách khác nhau — ví dụ: cách [[metacognition|siêu nhận thức]] đồng xuất hiện với việc ủy thác so với lập luận của con người trong cộng tác người–AI, làm lộ ra những chế độ cộng tác khác nhau. ([[hao-human-ai-collaborative-problem-solving-cognition|Hao và cộng sự, 2026]])
- **Lần theo năng lực AI và các dấu vết tương tác.** ENA trên nhật ký tương tác nhận diện những mô thức sử dụng [[llm|LLM]] riêng biệt (tinh chỉnh lặp lại có chiến lược so với các lệnh tuyến tính), phân biệt [[ai-literacy|mức thành thạo]] và sự phát triển của người học. ([[tracing-genai-literacy-interaction-patterns|Chen và cộng sự (2026)]])
- **Phân tích diễn ngôn và cách định khung.** ENA được áp dụng cho dữ liệu [[qualitative-research|định tính]] và [[multimodal|đa phương thức]] (ví dụ: các khung hình YouTube về [[generative-ai|ChatGPT]] trong giáo dục) để làm lộ ra cấu trúc của diễn ngôn công chúng hoặc diễn ngôn học thuật. ([[youtube-frames-chatgpt-education]])
- **Bổ sung cho các thước đo [[self-report-measures|tự báo cáo]] và thước đo sản phẩm.** Vì các phương pháp mạng dùng dữ liệu hành vi được quan sát, chúng có thể phơi ra những chênh lệch giữa điều người học tuyên bố và điều họ thực sự làm — một phát hiện tái diễn trong tài liệu về việc tiếp nhận phản hồi.

- **Cấu trúc đồ thị như một đại lượng thẩm định, không phải một bản tóm tắt mô tả.** [[synthetic-educational-data-structural-fidelity-2026|Inoue & Yasutake (2026)]] theo dõi β0 - số thành phần liên thông của một đồ thị gần kề theo tuần trên người học ở một ngưỡng Euclid cố định - để kiểm tra xem các nhóm thuần tập tổng hợp có tái tạo được các nhóm thật hay không, ưu tiên đại lượng này vì nó được xác định chỉ bởi đồ thị, không cần tối ưu hóa hay hạt giống ngẫu nhiên như cực đại hóa modularity, và vẫn được định nghĩa khi từ một phần bảy đến một phần ba số người học nằm đơn độc trong một thành phần.

## Những cân nhắc về phương pháp

- **Mã hóa là nền tảng.** Mọi biến thể mạng đều phụ thuộc vào việc mã hóa đáng tin cậy dữ liệu thô (phát ngôn, sự kiện, quan hệ) thành các nút/mã rời rạc; mã hóa tự động dựa trên LLM ngày càng được dùng nhưng cần được con người thẩm định (ví dụ: Fleiss' κ từ 0.70–0.71 trong các nghiên cứu TNA). ([[penny-transition-network-analysis-efl-writing-2026|Woollaston và cộng sự, 2026]])
- **Coi sự đồng thuận giữa người mã hóa như một phép kiểm liên tục, không phải một thống kê đo một lần.** [[preservice-teachers-noticing-ai-simulations-2026|Galiç và cộng sự (2026)]] mã hóa 304 phát ngôn về sự chú ý ở α của Krippendorff = .803 và theo dõi sự đồng thuận xuyên suốt nghiên cứu, mã hóa lại các phát ngôn còn tranh cãi mỗi khi κ gộp xuống dưới ngưỡng hiệu chỉnh .85 của họ (tại Trường hợp 18 và 27) và không cần hiệu chỉnh thêm đến các Trường hợp 36–51. Trình tự đó chính là điểm mấu chốt: độ tin cậy chỉ được đo ở cuối sẽ khiến các mô hình chuyển tiếp ban đầu dựa trên sự trôi dạt của người mã hóa, vì chính những mô thức chuyển tiếp theo tuần đó là phát hiện của nghiên cứu.
- **Các chỉ số cấp độ mạng tóm tắt cấu trúc.** Mật độ, tính tương hỗ, tính tập trung và độ mạnh vào/ra mô tả xem tương tác là ngẫu nhiên hay được tổ chức quanh các nút trung tâm "có lực hấp dẫn", và mức độ tương hỗ của sự trao đổi.
- **Cần so sánh thống kê để xét khác biệt giữa các nhóm.** Các kiểm định chi bình phương hoặc kiểm định hoán vị được dùng để xác lập rằng những khác biệt mạng được quan sát (ví dụ: theo mức thành thạo) không phải do ngẫu nhiên. [[caeai-response-length-ai-ethics-education-2026|Shao và cộng sự (2026)]] cho thấy giả thuyết không phải được xây dựng sao cho khớp với văn bản. Trong một thảo luận tình huống với hai mươi [[higher-ed|sinh viên sau đại học]] thuộc nhiều ngành, tỷ lệ thuật ngữ chia sẻ ở kích thước 3 tăng từ 5.2% lên 8.0% trong khi số token nội dung giảm xuống còn khoảng 0.65× mức sau khi đọc của họ. Một kiểm định hoán vị toàn bộ túi sẽ gọi mức tăng đó là có ý nghĩa; kiểm định hoán vị token có điều kiện theo độ dài của họ thì không (Q6 p = .62, Q7 p = .15).
- **Thẩm định công cụ trước khi đọc mạng của nó.** [[alatoai-ai-learning-environments-self-regulation-2026|Alatoai & Alshahri (2026)]] xây dựng thang AI-STEM-MLCS gồm 45 mục theo đúng quy trình phát triển thang đo đầy đủ — tỷ lệ thẩm định nội dung của chuyên gia, phân tích nhân tố khám phá rồi khẳng định (CFI = 0.983, RMSEA = 0.019), ω của McDonald từ 0.888–0.905, và ICC kiểm tra lại sau hai tuần từ 0.751–0.900 — trước khi mô hình hóa bốn chiều bằng phân tích đồ thị khám phá. Suy ra cấu trúc từ một mạng mà các nút của nó là những điểm thang đo chưa được thẩm định chính là điều mà trình tự đó ngăn ngừa, và các tác giả gọi việc thẩm định đặc thù cho Ả Rập Xê Út là ranh giới cho việc chuyển giao cấu trúc.
- **Diễn giải cẩn trọng.** Độ chi tiết của nút (ví dụ: một nút "trò chuyện" thô) có thể che khuất ý định; phân loại tự động mang một số mơ hồ; và cấu trúc mạng cắt ngang không thiết lập quan hệ nhân quả.
- **Những mạng phơi ra điều mà một chỉ số tổng hợp che giấu.** [[genai-social-annotation-epistemic-network-analysis-2026|Pan và cộng sự (2026)]] phát hiện lớp có chú thích GenAI đạt điểm cao hơn và tham gia nhiều hơn lớp đối chứng, rồi tách lớp thực nghiệm theo trung vị hiệu năng và cho thấy lợi ích không được chia đều: các nhóm đạt thành tích cao khởi xướng 60.7 phần trăm các yêu cầu phản hồi trong toàn bộ chú thích của họ so với 34.0 phần trăm ở các nhóm đạt thành tích thấp, vốn ở lại trong một vòng lặp tự quy chiếu (sự tách nhóm có ý nghĩa trên trục X của ENA, U = 25.00, p = 0.01). Bài học thiết kế là một hiệu ứng cấp nhóm có thể tóm tắt hai cấu trúc tương tác khác nhau — và hai nhóm đó là các lớp nguyên vẹn, nên so sánh này nhận diện mô thức mà không quy nó về nhân quả.
- **Các cụm đồng từ và đồng tác giả ghi lại thực tiễn công bố nhiều như ghi lại sự gần gũi trí tuệ.** [[bulut-technology-supported-formative-assessment-2026|Bulut (2026)]] cảnh báo rằng tính trung tâm và phân cụm thư mục phản ánh những diễn đàn, ngôn ngữ và khu vực nào được lập chỉ mục, nên một bản đồ của một lĩnh vực không phải là một phép đo trung tính về lĩnh vực đó.

## Hàm ý cho nghiên cứu AI trong giáo dục

1. **Ưu tiên các phương pháp quá trình hơn các chỉ số chỉ đo sản phẩm.** Để đánh giá xem công cụ AI có hỗ trợ học tập hay không, hãy mô hình hóa cách người học thực sự tham gia (tiếp nhận, đối thoại, sửa bài) bằng các phương pháp chuỗi/mạng thay vì chỉ dựa vào điểm cuối kỳ.
2. **Dùng ENA để so sánh cấu trúc nhận thức.** Khi hỏi những người học hay chế độ khác nhau (người so với AI) tổ chức lập luận của mình như thế nào, ENA cung cấp một so sánh trực tiếp, trực quan giữa các mạng đồng xuất hiện — một kỹ thuật rất phù hợp với [[student-modeling|mô hình hóa người học]] về cách người học kết nối các ý tưởng.
3. **Thẩm định mã hóa tự động.** Với các bộ dữ liệu nhật ký lớn, phân loại dựa trên [[llm|LLM]] rất mạnh nhưng phải được đối chiếu với mã hóa của con người (báo cáo độ đồng thuận giữa người đánh giá) trước khi diễn giải cấu trúc mạng.
4. **Coi môi trường như một hệ thống.** [[learning-environments-as-systems|Môi trường học tập như các hệ thống]] dùng các phương pháp mạng để hiện thực hóa hình ảnh "các phần và tương tác" xuyên suốt các cấp độ.
5. **Thiết kế cho sự phân hóa.** Phân tích mạng thường cho thấy *cùng một* công cụ AI tạo ra những mô thức tương tác khác nhau giữa các nhóm người học — điều này định hướng thiết kế thích ứng thay vì đánh giá một khuôn cho tất cả.

## Thẩm định bằng ENA đối với hội thoại cộng tác được mô phỏng

- **ENA như một phép thẩm định cho hội thoại mô phỏng.** Fang (2026) áp dụng Phân tích Mạng Nhận thức luận để đánh giá xem các tác tử LLM được tinh chỉnh có tái tạo được cấu trúc của hội thoại [[problem-solving|giải quyết vấn đề]] cộng tác thật hay không. So sánh các vector gần kề mô phỏng với mạng thực nghiệm, ông báo cáo khoảng cách ENA là 0.17 — nằm trong ngưỡng phân vị 95 của phân bố không, với giá trị p hoán vị là 0.65 — cho thấy sức mạnh của ENA như một phép kiểm [[quantitative-research|định lượng]] về độ trung thực của các [[simulation|mô phỏng]] diễn ngôn sinh tạo, bên cạnh những ứng dụng khác của ENA/SNA/TNA trong nghiên cứu giáo dục.

## Những hiểu lầm phổ biến

- **"Phân tích mạng là khách quan vì nó mang tính tính toán."** **Mã hóa là nền tảng**: mọi biến thể mạng đều phụ thuộc vào việc mã hóa đáng tin cậy dữ liệu thô (phát ngôn, sự kiện, quan hệ) thành các nút rời rạc, và mã hóa tự động thừa hưởng các định nghĩa từ người đặt ra chúng. [[visualization|Hình ảnh trực quan]] trông như một cấu trúc nảy sinh, còn các nút của nó là những lựa chọn diễn giải.
- **"Sự thay đổi trong cấu trúc mạng tự động là một thu hoạch học tập."** Trong một thảo luận tình huống với **hai mươi sinh viên sau đại học thuộc nhiều ngành**, **tỷ lệ thuật ngữ chia sẻ ở kích thước 3 tăng từ 5.2% lên 8.0%** trong khi **số token nội dung giảm xuống còn khoảng 0.65× mức sau khi đọc của họ**. Hai thước đo cấu trúc dịch chuyển theo hai hướng ngược nhau, nên "mạng đã thay đổi" không phải là một phát hiện cho đến khi bạn nói rõ nó thay đổi theo thước đo nào và vì sao điều đó quan trọng.
- **"Chia sẻ nhiều thuật ngữ hơn nghĩa là cộng tác tốt hơn."** Tỷ lệ thuật ngữ chia sẻ tăng lên cùng với việc giảm đa dạng token nội dung là điều phù hợp với sự hội tụ về một vốn từ nhỏ hơn. Đồng thuận và thu hẹp có cấu trúc giống nhau, đó là lý do thước đo cần đến nội dung mà nó được tính ra từ đó.
