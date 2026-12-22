---
title: "Đồ thị tri thức (Knowledge Graph)"
created: "2026-11-30T10:37:34-05:00"
updated: "2026-11-30T10:37:34-05:00"
connected_resources: [context-aideatext]
type: concept
foundations: [ai-education, curriculum-design]
technology: [generative-ai, intelligent-tutoring, knowledge-tracing, learning-analytics, llm, student-modeling]
confidence: high
translation_of: "concepts/knowledge-graph"
source_updated: "2026-11-19T13:45:26-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [adaptive-learning, knowledge-tracing, intelligent-tutoring, cognitive-diagnosis, student-modeling, learning-analytics, curriculum-design, learning-design, generative-ai, llm, rag, agentic-ai, ai-technologies, recommender-systems-and-learning-paths]
connected_articles: [incipit-axiom-grounded-scaffolding-literary-creation-2026, ontology-layered-hybrid-knowledge-model-personalized-elearning-2026, learnity-graphs-lifelong-learning-framework-2026, veriforge-narrative-drafting-scaffolding-2026, quantum-education-its, multimodal-knowledge-graph-educational-reasoning, coursegraph-cs-course-comparison-2026, proprl-prerequisite-relation-learning, knowledge-gap-detection-ai-tas, visual-query-tracer-declarative-logic-learning, fair-explainable-edu-recommendations, hybrid-cf-kg-recommendation-multimodal-teaching-2026, xie-hillm-cd-2026, graph-its-adaptive-algorithms-2026, cogevol-learning-environment-generation-2026, ai-multifactorial-virology-lab-teaching-2026, segarra-student-misalignment-chatbot-2026, ben-chaabene-neuro-symbolic-synergy-education-survey-2026]
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Đồ thị tri thức** — một biểu diễn có cấu trúc của các khái niệm và quan hệ giữa chúng, được dùng để mô hình hóa tri thức miền, sự hiểu biết của người học và các phụ thuộc học tập trong các hệ thống [[ai-education|AI trong giáo dục]]. Đồ thị tri thức cho phép các hệ thống AI suy luận về việc người học biết gì, cần học gì tiếp theo, và các khái niệm liên hệ với nhau ra sao.

## Những câu hỏi cần cân nhắc

- Một đồ thị tri thức không chỉ nắm bắt các khái niệm mà cả quan hệ giữa chúng — tiên quyết, tương đồng, thứ bậc. Vì sao biết các khái niệm liên hệ thế nào lại có thể hữu ích cho một hệ thống thích ứng hơn là một danh sách kỹ năng phẳng?
- Các quan hệ tiên quyết trong một lĩnh vực như lĩnh vực của bạn ra sao? Bạn có thể nghĩ ra một chủ đề mà người học thường gặp khó khăn vì thiếu một khái niệm nền tảng mà đồ thị sẽ chỉ ra không?
- Đồ thị tri thức được dùng để phát hiện các lỗ hổng kiến thức, nơi người học thiếu những khái niệm nền tảng. Việc làm lộ ra lỗ hổng đó có thể thay đổi quyết định dạy gì tiếp theo của một gia sư AI như thế nào?
- Đồ thị tri thức có thể được xây thủ công hoặc do LLM tự động xây từ văn bản giáo dục. Rủi ro của việc để AI kiến tạo cấu trúc khái niệm mà sau đó một gia sư sẽ suy luận trên đó là gì?
- Nếu đồ thị tri thức cung cấp cấu trúc miền để các tác tử AI suy luận, điều gì xảy ra với niềm tin và độ chính xác khi bản thân đồ thị chứa một lỗi hoặc một quan hệ thiên lệch?
- Đồ thị tri thức được mô tả như xương sống cấu trúc cho phép chẩn đoán chi tiết và các lộ trình cá nhân hóa. Trong việc [[teacher-role|giảng dạy]] hay thiết kế của chính bạn, một đồ thị tri thức về môn học của bạn sẽ cần nắm bắt điều gì — và nó sẽ bỏ sót điều gì?

## Giới thiệu

Đồ thị tri thức cung cấp xương sống cấu trúc cho nhiều hệ thống giáo dục thông minh. Khác với các danh sách phẳng gồm kỹ năng hay khái niệm, đồ thị tri thức nắm bắt các quan hệ tiên quyết, sự tương đồng và tổ chức thứ bậc — những yếu tố thiết yếu cho [[adaptive-learning|học tập thích ứng]], [[knowledge-tracing|truy vết tri thức]] và [[student-modeling|mô hình hóa người học]].

## Đồ thị tri thức được dùng thế nào trong AIED

Đồ thị tri thức là một cơ chế cấu trúc lặp lại trong [[research-methods-aied|nghiên cứu]] AIED, đảm nhận nhiều vai trò khác nhau:

- **Các mô hình [[knowledge-tracing|truy vết tri thức]]** dùng đồ thị khái niệm để lan truyền ước lượng năng lực của người học sang các kỹ năng liên quan, cải thiện độ chính xác dự báo khi dữ liệu thưa.
- **Các hệ thống [[student-modeling|mô hình hóa người học]]** tận dụng đồ thị tri thức để biểu diễn điều người học biết theo một cách có ý nghĩa về mặt ngữ nghĩa, cho phép chẩn đoán chi tiết.
- **Các nền tảng [[adaptive-learning|học tập thích ứng]]** dùng đồ thị tiên quyết để sắp xếp nội dung và đề xuất các lộ trình [[personalized-learning|học tập cá nhân hóa]].
- **Lựa chọn thuật toán trên đồ thị làm thay đổi kết quả.** Trong G4L, việc lan truyền mức thành thạo qua một Đồ thị Không gian Tri thức Tiến hóa với lan truyền tri thức Bayes tạo ra +24% tri thức được đo (0.717 → 0.887), so với +5% cho Lý thuyết Không gian Tri thức và +1% cho Weighted Distance Dependent Induction ([[graph-its-adaptive-algorithms-2026|Csépányi-Fürjes & Kovács, 2026]]).
- **Các khung [[cognitive-diagnosis|chẩn đoán nhận thức]]** như [[xie-hillm-cd-2026|HiLLM-CD]] kiến tạo cây khái niệm từ văn bản giáo dục bằng LLM, loại bỏ việc chú giải thủ công.
- **Dạy kèm được tăng cường bằng đồ thị tri thức:** [[quantum-education-its|ITAS]] dùng một đồ thị tri thức các khái niệm lượng tử (với các quan hệ tiên quyết tường minh) để điều khiển một hệ thống dạy kèm đa tác tử, duyệt đồ thị để chọn các chủ đề tiếp theo cho những nội dung phản trực giác.
- **Mô hình hóa chương trình và khóa học:** [[coursegraph-cs-course-comparison-2026|CourseGraph]] so sánh cấu trúc các khóa khoa học máy tính giữa các cơ sở bằng biểu diễn đồ thị; [[learnity-graphs-lifelong-learning-framework-2026|đồ thị Learnity]] mô hình hóa các lộ trình [[lifelong-learning|học tập suốt đời]]. Một đồ thị khóa học cũng có thể làm nền cho chính việc giảng dạy: trong một mô-đun thí nghiệm virus học, trợ lý chỉ trả lời từ đồ thị đó và định tuyến sinh viên giữa các tầng luyện tập, và lớp được thiết kế lại có kết quả tốt hơn lớp giữ nguyên, dù cả bốn thành phần đến cùng lúc ([[ai-multifactorial-virology-lab-teaching-2026|Liu và cộng sự, 2026]]).
- **Học quan hệ tiên quyết:** [[proprl-prerequisite-relation-learning|ProPrL]] học các [[recommender-systems-and-learning-paths|quan hệ tiên quyết]] giữa các khái niệm, hình thức hóa những cạnh mà đồ thị tri thức mã hóa.
- **Khám phá tiên quyết có thể học thay thế các tiên nghiệm của chuyên gia.** Một tổng hợp khảo sát của [[xu-graph-knowledge-tracing-survey-2026|Xu và cộng sự (2026)]] cho thấy các bộ truy vết dựa trên đồ thị có thể học cấu trúc tiên quyết từ dữ liệu phản hồi trong quá trình huấn luyện, thay thế các tiên nghiệm do chuyên gia soạn. GKT tham số hóa một ma trận kề có thể học được theo kiểu đầu-cuối, SKT-L học tiên quyết trong lúc huấn luyện, PKT áp dụng chuẩn hóa L1 để khôi phục các đồ thị tiên quyết thưa và đánh giá chúng với cấu trúc chuẩn bằng điểm F1, còn khung Bayes biến phân của PSI-KT suy ra các đồ thị tiên quyết có hướng khớp với tiên quyết được con người chú giải tốt hơn các mô hình cơ sở.
- **Phát hiện lỗ hổng kiến thức:** [[knowledge-gap-detection-ai-tas|Phát hiện lỗ hổng kiến thức]] dùng suy luận dựa trên đồ thị trong các trợ lý dạy học AI để xác định chỗ người học thiếu những khái niệm nền tảng.
- **Suy luận [[multimodal|đa phương thức]] và có thể giải thích:** [[multimodal-knowledge-graph-educational-reasoning|đồ thị tri thức đa phương thức]] mở rộng cấu trúc đồ thị sang các phương thức nội dung; [[fair-explainable-edu-recommendations|các đề xuất công bằng và có thể giải thích]] kết hợp embedding đồ thị tri thức với mô hình hóa tuần tự (một khung HKG-GRU lai).
- **Đồ thị được cấu trúc theo sư phạm để đề xuất tài nguyên:** [[hybrid-cf-kg-recommendation-multimodal-teaching-2026|Liu, Sun & Song (2026)]] phân rã mỗi thực thể tài nguyên dạy học thành bốn chiều sư phạm (bối cảnh giảng dạy, mức nhận thức, đặc điểm công nghệ, khả năng thích ứng văn hóa), tính độ tương đồng ngữ nghĩa phụ thuộc người dùng trên các chiều đó, rồi hợp nhất nó với lọc cộng tác qua một hệ số nhạy với năng lực và tiến độ — mã hóa cấu trúc [[pedagogy|sư phạm]] trực tiếp vào tín hiệu đề xuất thay vì coi tài nguyên như những món hàng tiêu dùng.
- **Cơ sở tri thức dựa trên ontology:** [[ontology-layered-hybrid-knowledge-model-personalized-elearning-2026|Ivanova (2026)]] đề xuất một kiến trúc cơ sở tri thức lai, phân tầng, đặt nền trên logic mô tả, thay thế các mô hình ITS đơn-ontology cổ điển bằng **các hệ ontology được ánh xạ** — bổ sung tri thức thủ tục (dựa trên luật), tri thức xác suất/mờ và tri thức ngầm được trích xuất bằng ML — cùng một khung siêu dữ liệu để mô tả, khám phá và tái sử dụng các ontology giáo dục.
- **[[scaffolding|Giàn giáo]] và viết:** [[veriforge-narrative-drafting-scaffolding-2026|Veriforge]] và [[visual-query-tracer-declarative-logic-learning|truy vết truy vấn trực quan]] áp dụng cấu trúc dựa trên đồ thị vào việc phác thảo tự sự và việc học logic khai báo.
- **Đồ thị văn học do con người tuyển chọn, và điều một cuộc kiểm toán phơi ra:** [[incipit-axiom-grounded-scaffolding-literary-creation-2026|Incipit]] lập đồ thị cho các tiền đề văn học — 1,455 bản ghi tiên đề, 1,464 ánh xạ tới 149 tác phẩm, và 472 quan hệ có kiểu — với [[llm|mô hình ngôn ngữ]] đề xuất các công thức ứng viên mà người tuyển chọn đã chọn và neo vào nguồn. Cuộc kiểm toán được tính lại của nó có tính chỉ dẫn ngang với cấu trúc của nó: mọi điểm đầu cuối đều phân giải được và không còn liên kết trùng hay tự liên kết, vậy mà 1,448 trong 1,455 tiên đề chỉ ánh xạ tới đúng một tác phẩm (nên việc tái sử dụng xuyên tác phẩm là thưa), hệ phân loại bối cảnh không tách được hai kiểu bối cảnh của nó, và không có bản ghi nguồn gốc nào còn lại, khiến ảnh chụp không thể tái dựng chính quy trình của mình. Hiệu lực cấu trúc không phải chất lượng diễn giải, và một đồ thị được tuyển chọn mà thiếu nguồn gốc thì không thể kiểm toán cũng không thể làm mới.

## Xây dựng đồ thị tri thức bằng LLM

Nghiên cứu gần đây khám phá việc dùng [[llm|LLM]] để tự động xây dựng đồ thị tri thức từ nội dung giáo dục. Khung [[xie-hillm-cd-2026|HiLLM-CD]] dùng các chuỗi LLM đa tác tử để sinh liên kết bài tập–khái niệm và cây khái niệm phân cấp, giảm sự phụ thuộc vào chú giải của chuyên gia. Điều này nối với các ứng dụng rộng hơn của [[generative-ai|AI sinh tạo]] trong thiết kế chương trình và tổ chức nội dung tự động, và với [[rag|RAG]] (sinh tăng cường truy xuất), nơi tri thức có cấu trúc đồ thị có thể cải thiện chất lượng truy xuất so với tìm kiếm tương đồng phẳng.

## Quan hệ với các khái niệm khác

Đồ thị tri thức gắn với [[learning-design|thiết kế học tập]] (xác định dạy cái gì), [[curriculum-design|thiết kế chương trình]] (sắp xếp nó thế nào) và [[learning-analytics|phân tích học tập]] (rút ra hiểu biết từ dữ liệu tương tác của người học). Chúng là nền tảng cho các hệ thống [[intelligent-tutoring|dạy kèm thông minh]] cần biểu diễn có cấu trúc về các lĩnh vực giáo dục. Khi các tác tử AI trở nên phổ biến hơn trong giáo dục, đồ thị tri thức cung cấp cấu trúc miền mà [[agentic-ai|các hệ tác tử]] suy luận trên đó — một mô thức thấy ở [[quantum-education-its|ITAS]] và ở các trợ lý dạy học phát hiện lỗ hổng kiến thức.

## Hàm ý cho thực tiễn

**Đối với giảng viên**

- Hãy hỏi đồ thị được dùng *để làm gì* trước khi hỏi nó có chính xác không: đề xuất, sắp xếp tiên quyết, hay chẩn đoán. Bằng chứng khác nhau rõ rệt theo mục đích sử dụng, và sắp xếp tiên quyết mang lại kết quả mạnh nhất.
- Khi một công cụ tuyên bố có sắp xếp thích ứng, hãy yêu cầu phép so sánh đã được đo với một đường cơ sở không thích ứng, thay vì một mô tả về cấu trúc tri thức.
- Hãy dự đoán sự thưa thớt trong việc tái sử dụng xuyên tác phẩm, và coi một đồ thị có các thực thể ánh xạ một-một vào từng nguồn đơn lẻ như một danh mục có thêm cạnh, chứ không phải một bản đồ tích hợp.

**Đối với nhà phát triển**

- Hãy coi thuật toán lan truyền là một quyết định thiết kế hạng nhất và báo cáo thuật toán như một phần của can thiệp; khoảng cách +24% so với +5% là do nó mà có.
- Hãy kiểm toán vượt ra ngoài khả năng phân giải. Kiểm tra xem các phạm trù có tách biệt được không và các thực thể có được tái sử dụng xuyên tác phẩm không, bởi sự sạch sẽ về cấu trúc luôn đi kèm với sự mỏng về mặt sư phạm.
- Hãy kiểm chứng đồ thị dựa trên kết quả học tập, không phải dựa trên các thống kê của đồ thị.

**Đối với nhà nghiên cứu**

- Hãy báo cáo các đối chiếu giữa đồ thị và đường cơ sở ở mức thuật toán. "Dựa trên đồ thị tri thức" không phải là một can thiệp; chiến lược duyệt mới là.
- Hãy báo cáo các ánh xạ tiên đề–nguồn và khả năng tách biệt của hệ phân loại song song với độ chính xác và độ phủ, bởi những thất bại kiểm toán ở đây vô hình với các thước đo đồ thị thông thường.

## Những hiểu lầm phổ biến

**"Đồ thị tri thức là một bản đồ khái niệm với công cụ tốt hơn."** Khẳng định phân biệt là về quan hệ và tính toán: một đồ thị hữu ích vì các quan hệ tiên quyết, tương đồng và thứ bậc đủ tường minh để một thuật toán duyệt qua, chứ không phải vì nó vẽ các nút được nối với nhau. Câu hỏi vận hành quan trọng nhất là thuật toán duyệt hoặc lan truyền nào chạy trên đồ thị, bởi chính lựa chọn đó là nơi hiệu ứng sư phạm thực sự nằm.

**"Có được đồ thị là điều cải thiện kết quả."** Thuật toán trên đồ thị mới làm thay đổi kết quả. Trong G4L, việc lan truyền mức thành thạo qua một Đồ thị Không gian Tri thức Tiến hóa với lan truyền tri thức Bayes tạo ra **+24% tri thức được đo** (0.717 → 0.887), so với **+5%** của một so sánh dựa trên Không gian Tri thức. Cùng một ý tưởng chung về một không gian tri thức có cấu trúc, kết quả khác nhau về bản chất tùy phương pháp lan truyền. Mua hay xây một đồ thị là khởi đầu của bài toán thiết kế, không phải lời giải của nó.

**"Một đồ thị do LLM xây mà vượt qua kiểm toán cấu trúc là một đồ thị đã được kiểm chứng."** Hiệu lực cấu trúc và hiệu lực sư phạm tách rời nhau đúng theo cách đó. Cuộc kiểm toán tính lại của một đồ thị như vậy cho thấy mọi điểm đầu cuối đều phân giải được và không còn liên kết trùng hay tự liên kết — một cấu trúc sạch — vậy mà 1,448 trong 1,455 tiên đề của nó chỉ ánh xạ tới đúng một tác phẩm, nên việc tái sử dụng xuyên tác phẩm là thưa, hệ phân loại bối cảnh không tách được hai kiểu bối cảnh, và các khẳng định trọng tâm vẫn chưa được chứng minh. Liên kết chết và bản trùng là những thất bại mà một cuộc kiểm toán tự động bắt được; tái sử dụng mỏng và các phạm trù không phân biệt được là những thứ nó cho qua.
