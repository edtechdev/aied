---
title: "Nhà phát triển công nghệ giáo dục (Educational Technology Developers)"
created: "2026-11-30T10:28:08-05:00"
updated: "2026-11-30T10:28:08-05:00"
translation_of: "concepts/educational-technology-developers"
source_updated: "2026-11-30T06:42:37-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
connected_resources: [playlab]
type: concept
foundations: [educational-development, learning-design]
technology: [learning-analytics, edtech-platform, open-source]
audience: [instructional designers, software developers, learning analytics designers, institutions, educational technology developers]
page_kind: [evaluation]
confidence: high
methods: [design-based-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [edtech-platform, learning-design, curriculum-design, design-based-research, educational-development, open-source, learning-analytics, intelligent-tutoring, human-in-the-loop-ai, human-ai-collaboration, teacher-ai-competency, technology-acceptance-model, universal-design-for-learning, assessment-validity, ai-ed-evaluation, governance, educational-policy-ai, sustainability, privacy]
connected_articles: [oatutor-open-source-adaptive-tutor-2023, moodle-ai-tutoring-deep-learning, learnlm-improving-gemini-learning, savvy-student-attention-video-learning, xai-teachers-trust-edtech-recommendations-2026, oneill-presumed-effective-meta-analysis-2026, a4l-analytics-pipeline, stanbkt-bayesian-knowledge-tracing, instructional-agents-multi-agent-course-gen, ontology-layered-hybrid-knowledge-model-personalized-elearning-2026, credential-cognitive-stewardship-ai-assessment, reclaiming-epistemic-agency-co-agency-2026, genai-mindtool-generative-learning, new-systems-of-learning-for-distance-learning-institutions-a-six-study-review-of, vocabulary-difficulty-prediction, shen-sustainable-ai-knowledge-base-cs-education-2026, tuo-armada-multi-agent-debate-overreliance-2026]
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Nhà phát triển công nghệ giáo dục** — những người và tổ chức xây dựng công nghệ giáo dục: nhà thiết kế sản phẩm, lập trình viên phần mềm, kỹ sư học tập, nhà thiết kế phân tích học tập, cùng các công ty edtech, phòng thí nghiệm đại học và dự án [[open-source|mã nguồn mở]] nơi họ làm việc. Trong [[ai-education|AI trong giáo dục]], đây là vai trò biến một năng lực của mô hình thành thứ mà một [[teacher-role|giáo viên]] hay người học thực sự dùng được. Vai trò này mang những quyết định mà không giai đoạn nào sau đó có thể đảo ngược: một khẳng định thiết kế dựa trên bằng chứng nào, một đường ống [[learning-analytics|phân tích học tập]] hay một hệ thống [[intelligent-tutoring|dạy kèm]] được neo vào tài liệu được cấp phép của chính thể chế đến mức nào, và liệu giáo viên và người học có được đưa vào thiết kế hay không. Nó cũng ấn định những giả định [[learning-design|thiết kế giảng dạy]] nào được cài sẵn trong các giá trị mặc định, và điều gì xảy ra với sản phẩm sau khi nguồn tài trợ chấm dứt. Qua các báo cáo hệ thống và nghiên cứu triển khai, bài học lặp lại là bối cảnh triển khai, chứ không phải mô hình, thường là ràng buộc then chốt.

## Những câu hỏi cần cân nhắc

- Nếu các phân tích tổng hợp khẳng định "AI cải thiện việc học" dựa trên phương pháp luận không hợp lệ, như kiểm toán trong [[oneill-presumed-effective-meta-analysis-2026]] phát hiện, thì một lộ trình sản phẩm thực sự được phép xây trên bằng chứng nào?
- Các giải thích của thuật toán có nên được viết bằng ngôn ngữ chương trình học của giáo viên ngay cả khi điều đó tốn nhiều công thiết kế hơn việc phơi bày mức độ quan trọng của đặc trưng — và ai trả cho công đó?
- Khi một công cụ được đồng thiết kế với sinh viên, phán quyết của ai quyết định: [[learning-gains|thu hoạch học tập]] đo được, hay 96% những người nói họ muốn giữ nó?
- Triển khai tại chỗ với giấy phép mở là một lựa chọn kỹ thuật hay một lựa chọn quản trị — và các yêu cầu minh bạch có nên trở thành điều kiện mua hàng?
- Một nhà phát triển nợ một thể chế điều gì khi quỹ kết thúc: một sản phẩm được duy trì, một kho mã có thể fork, hay một tuyên bố thẳng thắn rằng hệ thống chưa bao giờ là một can thiệp đã được thẩm định?

## Giới thiệu

Nhà phát triển nằm dưới nền tảng một cấp. [[edtech-platform|Nền tảng edtech]] mô tả hệ thống đã triển khai và bên liên quan mà nó trở thành khi vào một trường học hay đại học; nhà phát triển quyết định hệ thống đó làm gì. Sự phân biệt này quan trọng bởi các phát hiện ở cấp nền tảng — mức sử dụng thấp, thiên lệch [[equity-in-ai-education|công bằng]], ma sát trong mua sắm — thường là hệ quả của những lựa chọn thiết kế được đưa ra trước đó, bởi một người chưa từng gặp người học.

Vai trò này cũng khác với các vai trò lân cận. [[learning-design|Thiết kế học tập]] và [[curriculum-design|thiết kế chương trình]] thiết kế một khóa học cho một nhóm đã biết; một nhà phát triển công nghệ thiết kế một sản phẩm mà nhiều khóa học, do những người họ chưa từng gặp giảng dạy, sẽ dùng — đó là lý do các giá trị mặc định, khả năng cấu hình và tài liệu hướng dẫn mang trọng lượng sư phạm. [[educational-development|Phát triển giáo dục]] hỗ trợ đội ngũ giảng dạy của một thể chế từ bên trong; nhà phát triển đứng bên ngoài hoặc bên cạnh, cung cấp những công cụ mà đội ngũ đó sau đó được yêu cầu tiếp nhận. Và [[design-based-research|nghiên cứu dựa trên thiết kế]] là chuẩn bằng chứng mà những nhà phát triển như vậy ngày càng được yêu cầu đáp ứng: lặp lại, gắn với bối cảnh, và được báo cáo cùng những hạn chế của chính nó.

## Ai xây dựng AI giáo dục

**Phòng thí nghiệm nghiên cứu xây hạ tầng công.** [[oatutor-open-source-adaptive-tutor-2023|OATutor]] được xây tại UC Berkeley như hệ thống dạy kèm thích ứng hoàn toàn mã nguồn mở đầu tiên theo các nguyên tắc [[intelligent-tutoring|ITS]]: một bộ mã giấy phép MIT với thư viện đại số Creative Commons, ước lượng mức thành thạo bằng [[knowledge-tracing|Bayesian Knowledge Tracing]], hạ tầng kiểm thử A/B và hỗ trợ LTI. Lý do tồn tại của nó là một quyết định thiết kế — các nền tảng độc quyền đã giam nghiên cứu [[adaptive-learning|học tập thích ứng]] trong các hệ thống đóng — và tuyến soạn thảo của nó là một quyết định khác: 16 người tạo nội dung đã sản xuất một khóa Đại số Đại học trong sáu tháng sau 2.27 giờ huấn luyện.

**Những người xây mô hình.** [[learnlm-improving-gemini-learning|Nhóm LearnLM (2025)]] định khung lại việc cải thiện một mô hình cho học tập như [[prompt-engineering|tuân theo chỉ dẫn sư phạm]]: hành vi được đặt theo từng ứng dụng qua chỉ dẫn hệ thống thay vì một định nghĩa cố định về [[pedagogy|sư phạm]], và các chuyên gia duyệt xét ưa thích nó hơn GPT-4o +31% và hơn Gemini gốc +13%. Điểm thực tiễn là sư phạm phụ thuộc bối cảnh quá nhiều để định nghĩa toàn cầu; năng lực hữu ích là sự tuân thủ các chỉ dẫn mà nhà phát triển viết ra, được đo bằng các tình huống cấp hội thoại thay vì các [[benchmark|chuẩn đánh giá]] một lượt.

**Những người kiến trúc mô hình tri thức.** [[ontology-layered-hybrid-knowledge-model-personalized-elearning-2026|Ivanova (2026)]] lập luận [[personalized-learning|học tập cá nhân hóa]] cần nhiều hơn một ontology tĩnh, đề xuất các hệ thống ontology được ánh xạ cộng với luật và phân tích thay cho kiến trúc ITS bốn mô hình cổ điển, và một khuôn khổ tái sử dụng gồm tám lớp siêu dữ liệu nhằm cắt giảm chi phí của mỗi lần xây mới.

**Kỹ sư hạ tầng và đo lường.** [[a4l-analytics-pipeline|Bai và cộng sự (2026)]] mô tả một đường ống mô-đun, không phụ thuộc lĩnh vực cho dữ liệu tương tác người học, được thẩm định trên ba trợ lý AI giáo dục, nơi các phương pháp xây cho một lĩnh vực mở rộng sang lĩnh vực khác — hạ tầng [[learning-analytics|phân tích học tập]] có thể tái sử dụng thay vì một bảng điều khiển cho một khóa học. [[stanbkt-bayesian-knowledge-tracing|Pradhan và cộng sự (2026)]] cho thấy trường hợp bổ sung: một bản tái hiện Bayes tạo ra dự đoán *giống hệt* công cụ ước lượng điểm đã hình thành (AUC 0.711), chỉ khác ở chi phí và ở các khoảng tin cậy giúp việc so sánh điều kiện trở nên diễn giải được.

**Những người xây bên trong thể chế.** [[moodle-ai-tutoring-deep-learning|Ostrowska và cộng sự (2026)]] nhúng việc dạy kèm bằng [[llm|LLM]] vào một LMS hiện có thay vì phát hành một công cụ độc lập, hạ thấp ngưỡng tiếp nhận mà tài liệu ITS gọi là lý do các hệ thống thất bại trong thực tế. [[savvy-student-attention-video-learning|Zhou và cộng sự (2026)]] biến các tín hiệu chú ý [[multimodal|đa phương thức]] thành một giao diện mà giáo viên có thể đọc trước khi phát hành một video. [[instructional-agents-multi-agent-course-gen|Instructional Agents]] tự động hóa ba pha đầu của ADDIE bằng các tác tử chuyên vai, và phép loại bỏ thành phần của nó là một bài học thiết kế. Baseline một tác tử đạt điểm kém nhất, [[human-ai-collaboration|Đồng phi công]] đầy đủ vượt Tự chủ từ 0.5–0.9 điểm, và không có khác biệt chất lượng giữa các backend khiến backend rẻ nhất trở thành mặc định.

## Một khẳng định thiết kế có thể dựa trên gì

**Cơ sở bằng chứng yếu hơn vẻ ngoài của nó.** [[oneill-presumed-effective-meta-analysis-2026]] kiểm toán 14 phân tích tổng hợp khẳng định AI cải thiện giáo dục và phát hiện không có phân tích nào biện minh cho khẳng định của mình: tất cả trừ hai định nghĩa can thiệp như một công cụ thay vì một can thiệp sư phạm, 61% trong 59 nghiên cứu sơ cấp đã được sàng lọc có vấn đề về giá trị, tính không đồng nhất cao ở mọi nơi được báo cáo, các phân tích biến điều tiết thiếu năng lực thống kê, và thiên lệch công bố chưa bao giờ được đánh giá hợp lệ. Một [[meta-analysis-systematic-review|phân tích tổng hợp]] đã bị rút vẫn giữ uy tín với 60% các bài báo sau đó được lấy mẫu. Với một nhà phát triển, "AI cải thiện việc học" là một khẳng định về loại sản phẩm, không phải một đầu vào thiết kế.

**Báo cáo độ bất định và chi phí đầy đủ, không chỉ độ chính xác.** Với [[stanbkt-bayesian-knowledge-tracing|StanBKT]], suy luận Bayes không mang lại gì về dự đoán và mang lại mọi thứ về khả năng nói những hiệu ứng nào là đáng tin. [[shen-sustainable-ai-knowledge-base-cs-education-2026|Shen và cộng sự (2026)]] báo cáo các phép loại bỏ truy xuất, [[llm-training-and-fine-tuning|tinh chỉnh]] nhận biết lượng tử hóa, VRAM, năng lượng mỗi truy vấn và [[hallucination-risk|ảo giác]] được đo đối chiếu với các tài nguyên mở được truy xuất — cùng lưu ý của chính các tác giả rằng hệ thống không phải một gia sư đã được thẩm định. Đó là kỷ luật [[ai-ed-evaluation|đánh giá]] làm cho một khẳng định triển khai có thể kiểm chứng được.

**Một con số trung bình nổi bật có thể che giấu giai đoạn mà mô hình trở nên tệ hơn.** GRACE bọc một xương sống [[cognitive-diagnosis|chẩn đoán nhận thức]] đồ thị hiện có trong một cơ chế cập nhật liên tục: mỗi embedding nút 128 chiều tách thành một nửa riêng theo giai đoạn và một nửa chung cho các giai đoạn, nên số tham số và dung lượng lưu trữ [[learning-analytics|phân tích học tập]] theo thực thể giữ nguyên khi sinh viên và bài tập mới đến. Nó vượt tinh chỉnh ngây thơ trên phần lớn các cặp bộ dữ liệu–xương sống (AUC 0.7108 so với 0.7046 trên ASSIST-17), nhưng huấn luyện lại toàn bộ vẫn thắng về chất lượng xếp hạng trong phần lớn cấu hình, và mức quên trung bình có dấu là âm ở mọi nơi — GRACE mất độ chính xác giai đoạn sớm nhiều hơn tinh chỉnh trên ASSIST-17 (AF-ACC −0.2093 so với −0.1654). Hãy phát hành các chỉ số theo từng giai đoạn ([[liu-graph-continual-learning-cognitive-diagnosis-2026|Liu và cộng sự, 2026]]).

## Đồng thiết kế với giáo viên và người học

**Giải thích phải nói ngôn ngữ của giáo viên.** [[xai-teachers-trust-edtech-recommendations-2026|Feldman-Maggor và cộng sự, 2025]] chạy một thực nghiệm trong đối tượng với 41 giáo viên [[chemistry-education|hóa học]] trên một công cụ gợi ý ML: tính dễ hiểu, [[trust|niềm tin]] và sự chấp nhận tương quan thuận, và các giải thích định hướng lĩnh vực bằng ngôn ngữ chương trình học tạo ra tính dễ hiểu, [[trust-calibration|niềm tin đã học]] và sự chấp nhận cao hơn có ý nghĩa so với giải thích theo mức độ quan trọng của đặc trưng. Niềm tin cũng mang tính động — một số giáo viên nói chỉ trải nghiệm lớp học mới giải quyết được — và sự chấp nhận phụ thuộc vào sự phù hợp sư phạm và việc giảm khối lượng công việc.

**Tín hiệu uy tín không phải bằng chứng về tính đúng.** Thêm trích dẫn và tín hiệu thẩm quyền vào một cuộc tranh luận [[agentic-ai|đa tác tử]] làm tăng việc từ bỏ một phán đoán đúng để theo lập trường của AI từ 15.0% lên 31.8%, nên nguồn gốc phải kiểm chứng được tại điểm sử dụng ([[tuo-armada-multi-agent-debate-overreliance-2026|Tuo và cộng sự, 2026]]).

**Đồng thiết kế ở quy mô thể chế.** [[new-systems-of-learning-for-distance-learning-institutions-a-six-study-review-of|AIDA]] tại Đại học Mở được xây qua sáu nghiên cứu dựa trên thiết kế trong 18 tháng với 498 sinh viên và 20 nhân viên. Khoảng 20% ban đầu hoài nghi; sau khi dùng thử, 96% muốn giữ nó, và một [[rct|thử nghiệm ngẫu nhiên có đối chứng]] khám phá phát hiện thời gian sử dụng gấp đôi nhưng không có khác biệt có ý nghĩa về dữ liệu quá trình học tập. Các yếu tố tạo điều kiện là tổ chức — bảo trợ từ cấp cao, hợp tác liên đơn vị, lặp lại dựa trên dữ liệu — cùng những khoảng trống về năng lực tư duy hệ thống.

## Mua sắm, sự mở và sau khi quỹ kết thúc

[[shen-sustainable-ai-knowledge-base-cs-education-2026|Shen và cộng sự (2026)]] cung cấp các đầu vào mà một quyết định mua sắm cần: một ngưỡng phần cứng 12 GB VRAM, một trần độ chính xác cho mô hình lớp 7B, năng lượng mỗi truy vấn, và một thứ tự lựa chọn — truy xuất trước (không có nó mô hình đạt 52.3%, dưới một baseline TF-IDF), rồi tinh chỉnh, rồi nén nhận biết lượng tử hóa. Cấp phép mở là điều kiện tiên quyết để phục vụ một kho ngữ liệu tại chỗ. [[reclaiming-epistemic-agency-co-agency-2026|Poudyal (2026)]] định khung cùng quyết định đó như quản trị: các yêu cầu minh bạch biến việc mua hàng thành quản trị tri thức luận, khả năng chất vấn và nguồn gốc trở thành điều kiện, và các khu học chánh có ít năng lực nhất đối diện ngưỡng cao nhất. [[credential-cognitive-stewardship-ai-assessment|Yao (2026)]] bổ sung rằng quản trị nhà cung cấp chỉ xuất hiện trong 29% của 30 gói chính sách được kiểm toán, các gói này quy định AI được làm gì dễ dàng hơn nhiều so với việc quy định bằng chứng học tập nào còn lại. [[genai-mindtool-generative-learning|Dabbagh và cộng sự (2026)]] đặt câu hỏi thiết kế — sản phẩm khuyến khích học *với* công cụ hay giảm tải lao động nhận thức — và [[vocabulary-difficulty-prediction|Nohejl và cộng sự (2026)]] cho thấy sự đánh đổi ở quy mô nhỏ: mô hình [[explainable-ai|hộp đen]] đạt điểm cao nhất (r > 0.91) lại kém diễn giải hơn mô hình diễn giải được (r > 0.77).

## Hàm ý cho thực hành

**Đối với nhà phát triển và nhà thiết kế**

- Neo một khẳng định thiết kế vào một nghiên cứu bạn đã đọc, không phải một kích thước hiệu ứng bạn đã trích dẫn. Với 14 phân tích tổng hợp được kiểm toán thất bại về phương pháp và một phân tích đã bị rút vẫn đang lan truyền, số lượng trích dẫn không phải tín hiệu về giá trị.
- Kiểm thử tính tự chủ như một biến số thay vì phát hành nó như một bản nâng cấp. Hãy chạy phép loại bỏ thành phần: một tác tử, đồng phi công, tự chủ. Kết quả của Instructional Agents cho thấy cấu hình đồng phi công thắng, nên mặc định phải là cấu hình đo được tốt nhất, không phải cấu hình nghe có năng lực nhất.
- Tách biệt tính chấp nhận khỏi hiệu quả trong kế hoạch đánh giá của chính bạn. Một con số sẵn lòng giữ lại cao là một phát hiện thật và nó không phải bằng chứng về việc học, và hòa lẫn hai thứ đó trong một báo cáo là cách một sản phẩm yếu trông mạnh.
- Coi các tín hiệu uy tín như một thao tác có hiệu ứng đo được. Thêm trích dẫn đã chuyển việc từ bỏ một câu trả lời đúng từ 15.0% lên 31.8%, nên việc làm nổi nguồn gốc thay đổi phán đoán của người dùng — hãy thiết kế cho điều đó thay vì giả định nó cung cấp thông tin.

**Đối với giảng viên đánh giá một công cụ**

- Hỏi công cụ đã được đánh giá thế nào trên nhiệm vụ bạn định dùng nó, và việc đánh giá là đồng phi công hay tự chủ. Hai điều này không thể thay thế cho nhau.
- Hỏi việc đánh giá diễn ra khi nào. Các khẳng định năng lực gắn với một phiên bản mô hình không được nêu sẽ lỗi thời nhanh và mô tả một hệ thống bạn sẽ không chạy.

## Những hiểu lầm phổ biến

- **"Các phân tích tổng hợp ủng hộ khẳng định về sản phẩm."** Chúng không ủng hộ, và lý do là cụ thể chứ không phải vấn đề mức độ. Một kiểm toán **14 phân tích tổng hợp** khẳng định AI cải thiện giáo dục phát hiện **không có phân tích nào biện minh cho khẳng định của mình** — tất cả trừ hai thất bại về phương pháp luận — và **một phân tích tổng hợp đã bị rút vẫn được 60% các bài báo sau đó được lấy mẫu trích dẫn như có thẩm quyền**. Việc rút bài lan truyền nhanh hơn việc đính chính, nghĩa là tài liệu mà một lộ trình có khả năng trích dẫn chứa những khẳng định mà lĩnh vực đã rút lại.
- **"Thêm trích dẫn và nguồn gốc làm một hệ thống đáng tin hơn."** Trong một bối cảnh tranh luận [[agentic-ai|đa tác tử]], việc thêm trích dẫn và tín hiệu thẩm quyền vào lập trường của AI **đã nâng việc từ bỏ một phán đoán đúng từ 15.0% lên 31.8%**. Nguồn gốc không phải thông tin trung tính: nó làm câu trả lời sai thuyết phục hơn. Các tín hiệu uy tín cần là bằng chứng về tính đúng, không phải trang trí quanh một khẳng định.
- **"Đồng thiết kế với người dùng thẩm định thiết kế."** Đồng thiết kế trả lời một câu hỏi khác với hiệu quả. Khi một công cụ được đồng thiết kế với sinh viên và **96% nói họ muốn giữ nó**, đó là một phát hiện về tính chấp nhận. Việc học có cải thiện hay không là một phép đo riêng, và hai điều có thể chỉ về hướng ngược nhau mà không điều nào sai.
- **"Tác tử là tầng năng lực tiếp theo."** Phép loại bỏ thành phần của [[instructional-agents-multi-agent-course-gen|Instructional Agents]] là phản ví dụ hữu ích: baseline một tác tử đạt điểm **kém nhất** và cấu hình Đồng phi công đầy đủ **vượt** cấu hình Tự chủ. Nhiều tự chủ hơn không phải thiết kế tốt hơn; sắp xếp đồng phi công là vậy. Các lựa chọn kiến trúc phải được đánh giá thay vì giả định rằng chúng cải thiện theo năng lực.
