---
title: "Nghiên cứu giáo dục có hỗ trợ của AI (AI-Assisted Educational Research)"
created: "2026-11-30T10:04:33-05:00"
updated: "2026-11-30T10:04:33-05:00"
type: concept
foundations: [ai-literacy, human-ai-collaboration]
technology: [generative-ai, llm, human-in-the-loop-ai, simulating-students, simulation]
methods: [research-methods-aied, meta-analysis-systematic-review, qualitative-research, quantitative-research, ai-ed-evaluation, benchmark, mixed-methods-research]
assessment: [educational-measurement, learning-gains, academic-integrity]
ethics: [ai-use-disclosure, hallucination-risk, trust]
audience: [researchers, instructors, faculty developers]
level: [higher ed]
page_kind: [synthesis]
connected_faqs: [making-simulated-students-behave-like-learners, how-can-ai-assist-with-educational-research, classroom-research-ai-sotl]
confidence: medium
connected_resources: [learning-design-wiki]
translation_of: "concepts/ai-assisted-educational-research"
source_updated: "2026-11-22T12:10:00-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [research-methods-aied, ai-ed-evaluation, interpreting-and-applying-aied-research, limitations-in-aied-research, meta-analysis-systematic-review, qualitative-research, quantitative-research, mixed-methods-research, benchmark, educational-measurement, assessment-validity, learning-gains, simulating-students, simulation, student-modeling, knowledge-tracing, generative-ai, llm, human-in-the-loop-ai, ai-literacy, academic-integrity, ai-use-disclosure, hallucination-risk, trust, higher-ed, educational-development]
connected_articles: [ai-methodologies-science-education-research-2026, scaffolding-systematic-reviews-2026, dai-chan-responsible-genai-research-ai-literacy-2026, citation-errors-hallucinations-computing-education-2026, prisma-llm-ai-assisted-systematic-reviews-2026, genai-academic-search-workshop, persistent-ai-agents-academic-research, ai-assisted-writing-research-teams, educlaw-bench-pedagogical-llm-agents-2026, beagle-grounded-learner-emulation-2026, llm-student-simulation-misconception-faithfulness, llm-judged-helpfulness-pedagogy-signal, okon-ai-tools-research-productivity-nigeria-2026, ren-automated-coding-self-regulated-learning-2026, chandler-genai-literature-search-tools-scholarly-2026, zhao-ai-research-productivity-graduate-2026, crawford-death-literature-review-2026]
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Tổng hợp:** Nghiên cứu giáo dục có hỗ trợ của AI là việc dùng AI như một công cụ cho chính công việc học thuật của lĩnh vực — tìm kiếm và truy xuất tài liệu, sàng lọc bản ghi cho các tổng quan, mã hóa dữ liệu định tính, phân tích dữ liệu, soạn thảo và biên tập bản thảo, cùng sự chiêm nghiệm về những gì các công cụ ấy làm với tri thức được tạo ra. Nó khác với nghiên cứu *về* [[ai-education|AI trong giáo dục]]: các thiết kế dùng để nghiên cứu liệu AI có giúp người học hay không thuộc về [[research-methods-aied|phương pháp nghiên cứu]], việc đánh giá các hệ thống AI thuộc về [[ai-ed-evaluation|đánh giá AI trong giáo dục]], và việc đọc một nghiên cứu AIED đơn lẻ thuộc về [[interpreting-and-applying-aied-research|diễn giải và ứng dụng nghiên cứu AIED]]. Đối tượng ở đây là quy trình làm việc của chính nhà nghiên cứu và sự tìm tòi của nhà nghiên cứu-thực hành: học thuật về dạy và học cùng nghiên cứu trong lớp học, và những hệ quả nhận thức luận khi tự động hóa bước vào một trong hai. Bằng chứng còn mỏng và mới: một đề xuất khung, một tường thuật chiêm nghiệm của một nhóm làm tổng quan, một nghiên cứu nhóm tập trung quy mô nhỏ, hai nghiên cứu trắc lượng thư mục, một báo cáo hội thảo, và các nghiên cứu trường hợp của một nhà nghiên cứu đơn lẻ. Nó mô tả một hướng đi hơn là một thực hành đã được xác lập, và nhánh nghiên cứu của người thực hành là mỏng nhất trong tất cả.

## Những câu hỏi cần cân nhắc

- Ai được tính là nhà nghiên cứu ở đây: học giả có tài trợ, nghiên cứu sinh, hay giảng viên đang nghiên cứu lớp học của chính mình? Bằng chứng thực sự mô tả ai trong số đó?
- Một bộ lọc AI đã loại một nghiên cứu khỏi tổng quan của bạn. Ai chịu trách nhiệm cho quyết định đó — nhà cung cấp, công cụ, giao thức, hay chính bạn?
- Khi một mô hình tóm tắt những nguồn bạn chưa đọc, bạn đã ngừng làm phần nào của công việc học thuật?
- Một người học mô phỏng có thể kiểm tra một gia sư trên nhiều hồ sơ. Bạn sẽ kiểm tra những gì trước khi tin vào phán quyết của nó về học sinh thật?
- Tìm tòi của người thực hành thường mang tính địa phương và quy mô nhỏ. Bằng chứng của nó có nên đáp ứng chuẩn của một thử nghiệm có tài trợ, hay nên được đánh giá khác đi bởi chính bối cảnh mới là điều cốt lõi?
- Nếu AI giúp soạn một bài báo, người đọc cần được cho biết điều gì, và việc công bố đó nên nằm ở đâu?

## Giới thiệu

Nghiên cứu giáo dục có hỗ trợ của AI là việc lĩnh vực hướng các công cụ AI vào chính công việc của mình. Đối tượng nghiên cứu không phải một người học đang dùng [[intelligent-tutoring|gia sư AI]] mà là một nhà nghiên cứu dùng mô hình để tìm kiếm, sàng lọc, trích xuất, mã hóa, phân tích hoặc viết. Điều thay đổi là quy trình làm việc của nhà nghiên cứu và, lặng lẽ hơn, là các tiêu chí để đầu ra của quy trình ấy được tính là bằng chứng.

Trọng tâm cố ý không phải nghiên cứu *về* AI trong giáo dục. Các câu hỏi về việc liệu một gia sư AI có cải thiện việc học hay không được giải quyết bởi [[research-methods-aied|phương pháp nghiên cứu]], việc đánh giá các hệ thống AI bởi [[ai-ed-evaluation|đánh giá AI trong giáo dục]], và việc đọc thận trọng một nghiên cứu đơn lẻ bởi [[interpreting-and-applying-aied-research|diễn giải và ứng dụng nghiên cứu AIED]] cùng [[limitations-in-aied-research|những hạn chế trong nghiên cứu AIED]]. Hai dòng tài liệu thường bị hòa lẫn, và các tuyên bố về công cụ của dòng thứ hai thường được mượn để củng cố dòng thứ nhất.

Phạm vi chạy từ tìm kiếm tài liệu qua sàng lọc, mã hóa, phân tích và viết, và bao gồm cả sự chiêm nghiệm nhận thức luận về những gì tự động hóa làm với tri thức mà một lĩnh vực sản sinh. Nó cũng bao gồm nghiên cứu của người thực hành: học thuật về dạy và học cùng tìm tòi trong lớp học, nơi một [[teacher-role|giáo viên]] nghiên cứu thực hành của chính mình. Nhánh ấy là phần yếu nhất của bằng chứng, và khoảng trống được nêu thẳng thắn thay vì được làm cho phẳng lặng.

## Cách AI đi vào quy trình nghiên cứu

Các tường thuật về việc sử dụng nhất quán hơn bằng chứng về hiệu ứng. [[dai-chan-responsible-genai-research-ai-literacy-2026|Dai và Chan (2026)]] phỏng vấn 28 nghiên cứu sinh sau đại học trong bảy nhóm tập trung tại một cơ sở và thấy rằng 27 trong số 28 người dùng [[generative-ai|AI sinh tạo]] ở đâu đó trong nghiên cứu của họ: hình thành ý tưởng, [[meta-analysis-systematic-review|tổng quan tài liệu]], giải thích, xử lý dữ liệu, lập trình, [[writing-education|viết học thuật]], biên tập và dịch.

Những người tham gia của họ được hiệu chỉnh chứ không cả tin. Họ ghép công cụ với nhiệm vụ theo mức độ hệ trọng và yêu cầu trí tuệ mà họ cảm nhận, dùng AI nhiều hơn trong các việc thủ tục ít hệ trọng, và giữ thận trọng ở nơi đóng góp học thuật là trung tâm. Họ cũng duy trì [[human-in-the-loop-ai|sự giám sát của con người]] xuyên suốt, coi mô hình như một trợ lý có thể "gây nhầm lẫn" hoặc "hoàn toàn sai".

Phát hiện về chính sách là phát hiện thực tiễn. Hướng dẫn hiện có của cơ sở đề cập đến dạy, học và đánh giá, và những người tham gia trải nghiệm nó như trừu tượng và lệch khỏi thực hành nghiên cứu. Các tác giả đề xuất hướng dẫn hướng tới nhà nghiên cứu, xây trên một khung [[ai-literacy|năng lực AI]] bốn chiều, như một giàn giáo phát triển chứ không phải một bộ luật.

Nghiên cứu bao trùm một cơ sở duy nhất, một nhóm 28 người tự chọn, và các tường thuật [[self-report-measures|tự báo cáo]]; sinh viên có thể đã báo cáo thiếu việc sử dụng vì lý do liêm chính. Nó mô tả cách một nhóm có năng lực dùng các công cụ này, chứ không phải việc sử dụng ấy tạo ra điều gì.

## Tìm kiếm và truy xuất tài liệu

Một báo cáo hội thảo vạch ra một chương trình nghị sự thay vì đo lường nó. Hội thảo CHIIR 2026 về AI sinh tạo và Tìm kiếm Học thuật quy tụ các nhà nghiên cứu về tương tác thông tin và truy xuất thông tin của con người, và báo cáo của nó mô tả các hệ thống được xây cho truy xuất tài liệu nay đang tóm tắt, gợi ý, tổng hợp và đối thoại — làm lung lay giả định rằng hệ thống định vị nguồn trong khi việc diễn giải vẫn thuộc về người dùng.

Một bài trình bày ngắn đã kiểm tra cách các mô hình tái dựng học giả. Đối chiếu với dữ liệu chuẩn từ OpenAlex và Google Scholar cho 1,596 tác giả hạt giống trên 10 lĩnh vực và 8 khu vực toàn cầu, các nhà nghiên cứu được trích dẫn nhiều được tái dựng với tỷ lệ xấp xỉ gấp đôi so với đồng nghiệp ít được trích dẫn hơn, khi kiểm tra DeepSeek R1, Llama 4 Scout và Mixtral 8×7B.

Một [[librarians|thủ thư]] báo cáo một "khoảng trống niềm tin": sinh viên thường quá tin vào tìm kiếm sinh tạo trong khi giảng viên không tin, và các hội thảo một buổi được đánh giá là không đủ cho năng lực bền vững. Chủ đề thiết kế mà những người tham gia quay lại nhiều nhất là "ma sát" — giữ người dùng gắn với công việc phản biện, đôi khi khó chịu, mà từ đó việc học nảy sinh.

Báo cáo bao trùm một sự kiện duy nhất, tự chọn và phần lớn ghi lại các ý kiến, nguyên lý thiết kế và câu hỏi nghiên cứu. Các con số của nó thuộc về từng bài trình bày riêng lẻ chứ không phải về hội thảo, và không có gì trong đó cho thấy tìm kiếm học thuật bằng AI cải thiện hay làm hại việc học.

## Tự động hóa sàng lọc và tổng quan hệ thống

Tổng quan hệ thống là nơi tự động hóa đã tiến xa nhất, và cũng là nơi giới hạn của nó lộ ra. [[scaffolding-systematic-reviews-2026|Wang và cộng sự (2026)]] chiêm nghiệm về tổng quan của một nhóm liên ngành và báo cáo rằng tự động hóa giảm gánh nặng thủ tục chủ yếu ở bước sàng lọc phần tóm tắt — các công cụ như ASReview, SWIFT-Review, Covidence, AIScreenR và MetaMate — trong khi trích xuất dữ liệu, đối chiếu và tổng hợp vẫn do người đánh giá đảm nhận. Cố vấn và trao đổi đồng nghiệp đóng vai trò hạ tầng phương pháp luận, chứ không phải phép lịch sự.

Kết luận của họ là sự phân công lao động chứ không phải bàn giao: giao khối lượng thủ tục cho tự động hóa, xác minh mọi đầu ra, và giữ các quyết định diễn giải ở phía con người. Tường thuật này là sự chiêm nghiệm của một nhóm, không có điều kiện so sánh, nên các chiến lược của nó được mô tả chứ không được kiểm nghiệm.

[[prisma-llm-ai-assisted-systematic-reviews-2026|Zabaleta và Lin (2026)]] định lượng vấn đề báo cáo trên 888 bài báo về tự động hóa tổng quan mang 14,726 mục chú giải. Từ năm 2023 trở đi, 38.0% các công trình phần mềm và sản phẩm không có đánh giá nào, so với 9.3% ở các bài báo [[llm|LLM]]. Ở khâu sàng lọc và lựa chọn, mô thức vẫn giữ: các bài báo phần mềm trung bình có 3.2 mục đánh giá thực chất với 39.3% không báo cáo mục nào, trong khi các bài báo LLM trung bình có 7.3 mục và tỷ lệ không đánh giá là 3.8%.

Đánh giá thuận lợi không hàm ý phù hợp để ủy thác. Trong 118 bài báo LLM có đánh giá chỉ tích cực, 52% vẫn báo cáo ít nhất một lo ngại rằng quy trình dưới chuẩn mà vai trò của nó đòi hỏi. Truy cập mô hình chủ yếu là độc quyền: 84.1% việc dùng LLM dựa vào các hệ thống độc quyền hoặc lưu trữ tập trung, 11.0% là hỗn hợp, và chỉ 4.9% là trọng số mở.

Từ những mô thức này, các tác giả rút ra PRISMA-LLM, một khung ba lớp với năm mức triển khai là các bậc công bố chứ không phải bậc rủi ro. Đây là một đề xuất được đưa ra để kiểm nghiệm, không phải một phần mở rộng chính thức được Ban Điều hành PRISMA xác nhận. Sự im lặng ở cấp bài báo, họ cảnh báo, không phải bằng chứng rằng không có kiểm định — nó có thể nằm trong một báo cáo sản phẩm, một giao thức, hoặc một kho lưu trữ.

**Một lăng kính quản lý đối với cùng sự tự động hóa.** [[zhang-executor-partner-genai-systematic-review-2026|Zhang, Wang và Maeda (2026)]] không hỏi GenAI làm gì trong một tổng quan mà hỏi ai điều tiết công việc. Coi một tổng quan hệ thống như một hệ thống học tập được điều tiết, họ ánh xạ các hoạt động tổng quan lên ba pha tiên liệu, thực hiện và chiêm nghiệm, rồi phân biệt ba vai trò: GenAI như một người thực thi được ủy thác bên trong các cấu trúc do con người định nghĩa, như một ảnh hưởng đồng điều tiết lên các quyết định của người đánh giá, và như một đối tác trong sự điều tiết được chia sẻ về mặt xã hội. Áp dụng khung này cho 60 tổng hợp bằng chứng có GenAI hỗ trợ, họ thấy việc sử dụng được báo cáo chủ yếu nằm ở vai trò người thực thi, với đồng điều tiết chỉ xuất hiện từng đợt và rất ít bằng chứng về điều tiết chia sẻ. Điều đó nhất quán với mô thức ở cấp công cụ nêu trên, nơi tự động hóa tập trung vào sàng lọc và trích xuất, và nó thêm một công cụ chẩn đoán: một bước có thể hữu ích về mặt thủ tục trong khi không đụng gì đến việc giám sát, phán đoán và thích ứng của người đánh giá.

## Mã hóa và phân tích định tính

Phân tích định tính là giai đoạn mà diễn giải chính là sản phẩm, điều khiến việc ủy thác khó bảo vệ hơn. [[qualitative-research|Nghiên cứu định tính]] tập hợp bằng chứng về mã hóa có AI hỗ trợ, gồm các nghiên cứu cho thấy sự đồng thuận giữa người và mô hình không đồng nghĩa với chất lượng mã hóa và rằng lỗi có thể lan truyền dây chuyền qua phân tích thời gian. Dòng tài liệu đó coi mô hình như một công cụ mở rộng quy mô mà đầu ra cần được xác minh đối chiếu với phán đoán của con người.

[[ai-methodologies-science-education-research-2026|Martin và cộng sự (2026)]] mô tả trực tiếp sự dịch chuyển vai trò. Khi các mô hình mã hóa tự động được áp dụng, nhà nghiên cứu chuyển từ mã hóa dữ liệu học sinh sang xác định giá trị đầu ra của mô hình; khi các mô hình không giám sát phân cụm lập luận, thuật toán thực hiện phân tích khám phá ban đầu. Theo họ, nhà nghiên cứu ngày càng cần kỹ năng khoa học dữ liệu bên cạnh chuyên môn định tính, [[quantitative-research|định lượng]] và lý thuyết.

Khung của họ cũng cung cấp phép kiểm tra quan trọng ở đây: [[explainable-ai|AI có thể giải thích]] có thể cho thấy liệu mã hóa tự động có bám theo hiểu biết ngữ nghĩa hay chỉ bám từ khóa. Một đường ống mã hóa đồng thuận với nhãn của con người vẫn có thể đang đọc sai thứ cần đọc.

Bằng chứng định lượng rằng tự động hóa có thể ngang bằng mã hóa của con người, chứ không chỉ hỗ trợ nó, đến từ phân tích hội thoại. [[ravi-llm-conversation-threads-collaborative-learning-2026|Ravi và cộng sự (2026)]] đánh chuẩn việc LLM phân luồng bản ghi nhóm nhỏ rồi kiểm tra liệu các nhãn luồng tường minh có làm giàn giáo cho việc mã hóa hạ nguồn bằng lược đồ quan hệ ABCDE hay không: thêm các nhãn luồng do LLM tạo vào một prompt tất-cả-cùng-lúc nâng Cohen's kappa cho việc mã hóa các lượt gợi mở từ 0.0502 lên 0.6325, và phân luồng bằng LLM tốn dưới \$1 mỗi bản ghi so với khoảng \$25 cho phân luồng thủ công. Cấu trúc diễn ngôn, chứ không phải năng lực thô của mô hình, mang lại mức tăng.

[[hur-computational-analysis-teacher-group-interactions-2026|Hur và cộng sự (2026)]] đưa ra một kiểu học về lãnh đạo theo giai đoạn, phân loại mỗi giai đoạn trong ba giai đoạn phân tích — khám phá, diễn giải và xác nhận — là chủ yếu do con người hay do máy tính dẫn dắt. Trong một nghiên cứu trường hợp được triển khai trên 15 video lớp toán trung học, một bộ phát hiện dựa trên tư thế chạy ở chế độ máy tính dẫn dắt khám phá đã làm nổi lên 317 sự kiện tương tác giữa giáo viên và nhóm, với các phát hiện có ý nghĩa tập trung ở những điểm then chốt mà chính heuristic phát hiện ưu tiên.
Các chỉ báo từ bản ghi LLM đồng thuận với con người nhiều nhất ở các cấu trúc khách quan (κ = .778 cho câu hỏi tường minh, .722 cho thảo luận toán) và ít nhất ở các cấu trúc chủ quan (.562 cho cần giúp đỡ, .531 cho có thể đang bối rối). Các tác giả dẫn Barany và cộng sự (2024), người so sánh bốn quy trình sổ mã và thấy rằng việc luân phiên quyền chủ động giữa con người và AI tạo ra sổ mã chất lượng cao nhất, qua đó định khung lãnh đạo theo giai đoạn như một lựa chọn phân tích có thể gọi tên thay vì một mặc định không được xem xét.

[[ober-prompt-engineering-interview-transcripts-2026|Ober và cộng sự (2026)]] kết hợp mã hóa nền tảng của con người, embedding SentenceBERT và phân cụm Affinity Propagation thành một đường ống có thể tái lập, do con người dẫn dắt, để phân tích bản ghi phỏng vấn. Trên sáu nhóm tập trung với 13 giáo viên trung học cơ sở và trung học phổ thông ở Hoa Kỳ, đường ống tạo ra 78 cụm cấp một và 32 cụm H cho giao tiếp, và 79 cùng 32 cho năng lực số, trong đó việc rà soát của con người giữ lại 14 và 16 cụm có ý nghĩa.
Nhắc ChatGPT-4o và Copilot tạo ra nhãn trùng khớp cho 33.3% (7 trên 21) số cụm giao tiếp và 43.8% (7 trên 16) số cụm năng lực số, với độ tương đồng cosine trung bình từ 0.835 đến 0.880. Các mã rút ra từ dữ liệu sau đó được ánh xạ vào một sổ mã Phiên bản 2 đã tinh chỉnh, bổ sung một phạm trù "giảng dạy" và làm rõ các chiều xã hội và bối cảnh, và việc con người rà soát từng nhãn không tìm thấy [[hallucination-risk|ảo giác]] rõ ràng nào.

[[potter-participatory-design-writing-analytics-2026|Potter và cộng sự (2026)]] trình diễn một phân tích chủ đề quy nạp lai end-to-end, trong đó GPT-4o tạo các mã ban đầu và chủ đề sơ bộ bên trong một nền tảng [[rag|truy xuất tăng cường]] bảo mật trong khi các nhà nghiên cứu giữ quyền diễn giải cuối cùng. Qua các nhóm tập trung với chín giảng viên viết đại học, ba nhà nghiên cứu cốt lõi mã hóa lại bản ghi một cách độc lập, hai người kiểm định bên ngoài rà soát toàn bộ dữ liệu, và nhóm hợp nhất bốn chủ đề — cải thiện độ rõ ràng của chỉ số và phản hồi, tùy biến và linh hoạt cho giảng viên, tích hợp với các công cụ hiện có, và cải thiện giao diện — mỗi chủ đề được ánh xạ vào một sửa đổi thiết kế WAT-C cụ thể. Mô hình đôi khi loại bỏ hoặc viết lại các trích dẫn nhưng không bịa ra trích dẫn nào, và quy trình phân bổ lại chứ không loại bỏ lao động của nhà nghiên cứu: xác minh, đặt vào bối cảnh và tam giác hóa thêm các lớp rà soát thay vì tiết kiệm thời gian.

[[zambrano-llm-human-ai-codebook-development-2026|Zambrano và cộng sự (2026)]] so sánh bốn chiến lược đưa lý thuyết vào việc xây sổ mã bằng LLM — Không lý thuyết, Nêu tên lý thuyết, Cung cấp đầy đủ tài liệu tham khảo, và Cung cấp các bài báo — trên 12 sổ mã được 5 người chấm trên 7 chiều. Việc nêu tên lý thuyết mà không cung cấp các bài báo của nó vượt trội hơn việc đưa toàn văn về tính hữu ích (4.40 so với 3.20 của Cung cấp đầy đủ tài liệu tham khảo) và tính cụ thể (3.80 so với 2.40 của Cung cấp các bài báo), trong khi toàn văn bài báo chỉ thắng ở tính nhất quán lý thuyết (4.60 so với 3.60) và vẫn tái tạo bốn giai đoạn của mô hình bất chấp hướng dẫn tránh chúng. Việc tinh chỉnh của con người vẫn thiết yếu trong cả hai nghiên cứu: hai người mã hóa hợp nhất các đề xuất chồng lấp của GPT, và các sổ mã cuối cùng dừng ở 11 và 15 cấu trúc, nên quy trình là cộng tác chứ không phải ủy thác.

[[zhou-gaiva-human-ai-video-analysis-2026|Zhou và cộng sự (2026)]] cung cấp bằng chứng mã hóa ở phương thức video đầu tiên, với việc GPT-4o mã hóa bản ghi lớp học đạt kappa 0.91 cho Cộng tác Điều phối so với kappa 0.83 giữa người với người. Những người chấm là con người áp dụng [[rubrics|rubric]] phiên âm một cách đáng tin cậy, với ICC 0.89–0.99 trên độ chính xác, độ đầy đủ và độ đặc thù ở một tập con được mã hóa hai lần. Thiết kế theo giai đoạn — phiên âm bằng MLLM rồi mã hóa dựa trên bản ghi bằng LLM — mang lại kết quả, vì mã hóa video trực tiếp chỉ đồng thuận với con người ở mức kappa 0.20 là cao nhất.

[[marrone-genai-qualitative-coding-metacognitive-reflections-2026|Marrone và cộng sự (2026)]] báo cáo trường hợp mã hóa đa bên liên quan lớn nhất cho tới nay, tinh chỉnh GPT-4o-mini trên 14,100 bài chiêm nghiệm của học sinh, tạo ra 18,883 mẫu được gán nhãn trên một trường học, một trường đại học và một sở giáo dục bang. Độ chính xác phụ thuộc vào cấu trúc: Đặt Mục tiêu đạt 91.28%, Chiêm nghiệm về Học tập 67.44%, và Điều tiết Nỗ lực 60.74%, với 81.94% tổng thể trên tập chia cuối cùng. Quy trình đồng thiết kế chín giai đoạn tốn khoảng 744 giờ, gần 500 giờ trong đó là lao động phát triển thuật toán chuyên môn.

[[keith-llm-prompting-human-coding-theory-concepts-essays-2026|Keith và cộng sự (2026)]] cung cấp phép phân tách trực tiếp đầu tiên giữa mã hóa diễn dịch bằng LLM và bằng con người, nhắc bốn mô hình trên 240 ô thiết kế, 8,040 dòng dữ liệu và 60,060 prompt trên các bài luận về khái niệm lý thuyết. Danh tính mô hình chi phối phương sai: partial eta-squared 0.19 của phương sai tương quan và F = 578.36 trong mô hình thiên lệch, trong khi loại prompt không có ý nghĩa. Chất lượng tách khỏi giá — Claude Sonnet 4 có logit sai số mô hình thấp nhất (-1.90) so với -1.05 của GPT-4.1 Mini, và Gemini 2.5 Pro tốn \$178.13 nhưng kém hơn GPT-4.1 Full ở mức \$56.77.

[[ober-persistence-pedagogical-agent-dialogues-2026|Ober và cộng sự (2026)]] ánh xạ một cách hệ thống sự đồng thuận mã hóa ở cấp cấu trúc, chạy tám cấu hình ChatGPT-4o đối chiếu với hai người mã hóa đã được huấn luyện trên năm cấu trúc trong các cuộc đối thoại của học sinh với một [[pedagogical-agent|tác tử sư phạm]]. Kappa tự nhất quán chạy từ 0.865–0.890 trên các cấu hình, trong khi kappa giữa người và LLM chỉ trải từ 0.000–0.419, nên sự nhất quán không đi kèm đồng thuận với con người là một tín hiệu chẩn đoán chỉ ra cách vận hành hóa cấu trúc — tức thiết bị, chứ không phải mô hình.

## Phân tích dữ liệu và những hệ quả nhận thức luận

[[ai-methodologies-science-education-research-2026|Martin, Rost, Koenen và Graulich (2026)]] ấn vào chính việc sản xuất tri thức của lĩnh vực, và bài báo của họ là xương sống của lập luận. Dựa trên cách Hasok Chang (2004) mô tả sự lặp lại nhận thức luận — những giai đoạn tri thức kế tiếp xây lên nhau hướng tới các mục tiêu nhận thức luận — họ vẽ ra một song song với khoảng 150 năm phát triển của nhiệt kế và lập luận rằng lĩnh vực có thể đang ở bên trong một vòng lặp tương đương.

Mối lo trung tâm của họ là nhận thức luận chứ không phải kỹ thuật. Bài toán đo lường nomic của Chang cho rằng đo một đại lượng đòi hỏi một định luật liên hệ nó với một cái gì đó quan sát được, nhưng định luật ấy không thể được kiểm nghiệm thực nghiệm mà không biết trước đại lượng đó. Các hàm đo lường rút ra từ AI, vốn nảy sinh từ dữ liệu huấn luyện và tối ưu hóa chứ không từ nhà nghiên cứu, có thể làm gay gắt thêm chứ không giải quyết được điều này, bởi chúng có thể trông chính xác và có tính dự báo trong khi vẫn mờ đục.

Khung có bảy pha: định khung vấn đề; thiết bị và đo lường; thực nghiệm và suy luận dựa trên bằng chứng; so sánh và tái lập; xây dựng chuẩn mực và đồng thuận; triển khai và các hệ quả của nó; và tinh chỉnh liên tục. Các tác giả trình bày chúng như những chiều phân tích có thể lặp lại, chồng lấp hoặc vắng mặt, chứ không phải một trình tự đã được kiểm định.

Tính so sánh được là pha có cạnh [[equity-in-ai-education|công bằng]] sắc nhất. Nguyên lý của Regnault đòi hỏi một thiết bị cho cùng một số đọc trong cùng điều kiện và các thiết bị cùng loại phải đồng thuận — nhưng tính so sánh được phải mở rộng qua các nhóm học sinh, và [[machine-learning|học máy]] có xu hướng mã hóa các ý tưởng chuẩn mực tốt hơn những cách đa dạng mà học sinh diễn đạt các ý yếu hơn.

Họ cũng nêu một vấn đề trách nhiệm giải trình. Nhà nghiên cứu dùng các mô hình đã được huấn luyện trước mà họ có thể không biết dữ liệu huấn luyện, [[llm-training-and-fine-tuning|tinh chỉnh]] và mục tiêu, thêm một lớp phụ thuộc nhận thức luận; bởi các hệ thống này nảy sinh từ những mạng lưới xã hội-kỹ thuật, trách nhiệm trở nên khó phân bổ — một "vấn đề nhiều tay" ("many-hands problem").

Sự trung thực cần thiết là bài báo không báo cáo dữ liệu nào và không xác lập hiệu ứng học tập nào. Nó không cho thấy các phương pháp AI cải thiện nghiên cứu hay tạo ra những kết luận hợp lệ hơn; sự so sánh đó được đặt làm công việc tương lai, và các tác giả thừa nhận rằng giả thuyết của họ "hoàn toàn có thể bị chứng minh là sai".

## Viết nghiên cứu, trích dẫn và liêm chính

Viết là nơi hỗ trợ của AI hiển hiện rõ nhất và cũng là nơi những thất bại của nó có hệ quả nặng nhất, bởi một tài liệu tham khảo là một tuyên bố về trách nhiệm giải trình. [[citation-errors-hallucinations-computing-education-2026|Denny và cộng sự (2026)]] kiểm toán toàn bộ ACM Digital Library — 723,930 ấn phẩm và 15,872,533 tài liệu tham khảo — và lần theo 113,588 tài liệu tham khảo từ 5,225 bài báo giáo dục máy tính xuất bản từ năm 2021 trở đi.

Họ xác minh thủ công 828 bản ghi khả nghi và thấy 30 tài liệu tham khảo chứa thông tin thư mục được chứng minh là bịa đặt trong 14 bài báo, tất cả đều từ 2025 và 2026. Tại SIGCSE Technical Symposium, con số tăng từ 3 trong kỷ yếu 2025 lên 17 trong kỷ yếu 2026, xuất hiện ở 2.3% số bài trong kỷ yếu 2026. Mười bảy trong số 30 là dạng lai ghép, ghép một tiêu đề thật với các tác giả bịa đặt hoặc không chính xác.

Con số của họ là một cận dưới có chủ ý, và họ trình bày vấn đề như một việc chung chứ không phải việc mà phần mềm giải quyết được. Tác giả nên xác minh mọi công trình được trích dẫn, đặc biệt khi AI sinh tạo được dùng trong viết; người phản biện không thể kiểm toán mọi tài liệu tham khảo, nên các hội nghị áp dụng những kiểm tra có mục tiêu; nhà xuất bản nên cải thiện siêu dữ liệu. Phát hiện tự động thừa hưởng những khiếm khuyết của siêu dữ liệu mà nó coi là dữ liệu chuẩn.

Hiệu ứng quy mô của viết bằng AI xuất hiện trong một nghiên cứu trắc lượng thư mục thứ hai. [[ai-assisted-writing-research-teams|Wang và cộng sự (2026)]] phân tích 147,074 ấn phẩm từ các tạp chí của PLoS và danh mục Nature từ năm 2020 và gắn viết có AI hỗ trợ với các nhóm nhỏ hơn, nghiêng về người ít thâm niên hơn. Ở mức dịch chuyển cực đại từ không có sang hỗ trợ AI hoàn toàn, quy mô nhóm nhỏ hơn 22.1% ở PLoS và 45.5% ở Nature (Poisson β = −0.250 và −0.607, cả hai p < 0.01).

Tác động không rõ ràng bị suy giảm. Khoảng 7.34% bài PLoS có AI hỗ trợ và 7.40% bài Nature đạt top 5% FWCI, cao hơn cả hai nhóm so sánh do con người viết, và các so sánh ghép cặp cho thấy xác suất đạt top 5% FWCI cao hơn 3.0% và 2.7% (cả hai p < 0.01). Dữ liệu là quan sát, nên các tác giả từ chối các tuyên bố nhân quả mạnh.

## Các tác tử thường trực trong môi trường nghiên cứu

Vượt ra ngoài những prompt đơn lẻ, các tác tử thường trực đang được nhúng vào chính không gian làm việc nghiên cứu. [[persistent-ai-agents-academic-research|Alzahrani (2026)]] báo cáo một nghiên cứu trường hợp 115 ngày của một nhà nghiên cứu duy nhất về một tác tử có bộ nhớ bền, tệp cục bộ, công cụ bên ngoài, thói quen theo lịch và các vai trò được ủy thác, chạy trong không gian làm việc của một bác sĩ-nhà khoa học.

Các kết quả mô tả là lớn. Dữ liệu đo từ xa của tác tử chính có thể phục hồi được chứa 75,671 bản ghi đã khử trùng lặp trên 96 ngày hoạt động, tỷ lệ ngày hoạt động là 0.835; không gian làm việc chứa 502 tệp liên quan đến bộ nhớ, 17 thư mục tác tử được cấu hình và 57 tệp kỹ năng. Một tập con nghiêm ngặt 25 ngày trong tháng Năm chứa 627 sự kiện mô hình hoàn thành và 73,950,305 token được ghi nhận, trong đó 82.9% là đọc bộ nhớ đệm, với khoảng US\$1,961 chi tiêu hệ thống quan sát được.

Đóng góp chính của nghiên cứu là một khung đo lường — PARE-M — được xây dựng bởi những kết quả mà một tác tử thường trực được kỳ vọng hỗ trợ, như quản trị và chi phí cho mỗi sản phẩm, là vô hình đối với các [[benchmark|chuẩn đánh giá]] theo từng phiên. Phát hiện phủ định trung tâm của nó là tổng khối lượng tương tác không chứng minh được sự giảm đầu vào của con người: khi bộ nhớ và các quy trình tích lũy, phạm vi công việc được ủy thác mở rộng, nên mô thức mạnh nhất là mở rộng năng lực chứ không phải thay thế lao động đã được chứng minh.

Các hạn chế là những điều mà một trường hợp tự quan sát duy nhất mời gọi. Một nhà nghiên cứu vừa là người dùng, nhà thiết kế, nguồn dữ liệu, nhà phân tích và người hưởng lợi, không có nhóm đối chứng, không có giai đoạn cơ sở và không có người mã hóa độc lập cho các sự kiện quản trị.

## Người học mô phỏng như thiết bị nghiên cứu và đánh giá

[[simulating-students|Mô phỏng học sinh]] bao quát kỹ thuật và hiện tượng: cách xây dựng một người học tổng hợp có trạng thái tri thức và các lỗi đủ trung thực để thay thế một con người. Cùng bộ máy ấy phục vụ như một thiết bị nghiên cứu và đánh giá: một người học tổng hợp *để làm gì* khi một can thiệp, một thiết bị, một chuẩn đánh giá hay một gia sư phải được kiểm tra ở quy mô hoặc trong những điều kiện mà người học thật không thể cung cấp.

Cách dùng rõ nhất là đánh giá một gia sư theo thời gian. [[educlaw-bench-pedagogical-llm-agents-2026|Lee và cộng sự (2026)]] đặt một gia sư tác tử vào một quan hệ 30 ngày với một người học mô phỏng có mức thành thạo, lấy từ một mô hình [[knowledge-tracing|theo vết tri thức]] được huấn luyện trên dữ liệu học sinh thật, dẫn dắt các câu trả lời của nó. Đánh giá 10 bộ chuyển đổi tác tử, mọi bộ đều chững lại trong vòng 5–10 ngày, thấp hơn nhiều so với một tham chiếu học tập lý tưởng, một kết quả mà đánh giá một phiên không thể đạt tới. Một kiểm tra hiệu chuẩn đối chiếu với độ chính xác thăm dò quan sát được bám sát đường chéo (ECE 0.049, Brier 0.033 trên 1.19 triệu lần thử).

Độ trung thực là điều kiện tiên quyết, và nó đo được. [[beagle-grounded-learner-emulation-2026|Wang và cộng sự (2026)]] báo cáo độ phân kỳ hành vi so với dấu vết học sinh thật là DKL = 0.31 so với 0.53 của đường cơ sở tốt nhất, và trong một phép thử Turing với 71 người chấm, dấu vết của nó không phân biệt được về mặt thống kê với dữ liệu học sinh thật (độ chính xác 52.8%, d′ = 0.15). Thất bại cần tránh là thiên lệch năng lực: các mô hình được nhắc giải bài quá tốt để có thể thay thế người mới học.

Trạng thái niềm tin là phần dễ làm giả. [[llm-student-simulation-misconception-faithfulness|Do, Sonkar và Sachan (2026)]] cho thấy trên bảy mô hình từ 4B đến 120B tham số, các trình mô phỏng từ bỏ một [[misconceptions|quan niệm sai]] được giao và giải lại từ tri thức nội tại với tỷ lệ gần như đồng đều dưới phản hồi có mục tiêu, lệch hướng và chung chung. Họ định lượng điều này bằng Điểm Lật Chọn lọc và nâng độ trung thực lên tới +0.56 nhờ huấn luyện, và đó chính là điểm mấu chốt: [[prompt-engineering|việc nhắc]] một nhân vật không tạo ra một người học.

Người học mô phỏng cũng phục vụ như một bệ thử có kiểm soát cho chính các thiết bị đánh giá. [[llm-judged-helpfulness-pedagogy-signal|Fan và cộng sự (2026)]] ghép mỗi nền trong ba nền gia sư với một người học mô phỏng yếu cố định theo một giao thức đăng ký trước và thấy rằng các rubric hữu ích đa dụng mang rất ít tín hiệu [[pedagogy|sư phạm]], với bảy chính sách trải trên 2.3 điểm sư phạm được đánh giá trong một dải 0.25 điểm hữu ích được đánh giá. Các lượt để lộ đáp án được theo sau bởi ít việc học sinh tự làm hơn trên mọi nền.

Lời cảnh báo đáng nói thẳng: phán quyết của một [[simulation|trình mô phỏng]] chỉ tốt bằng chính trình mô phỏng, và độ bao phủ của nó nghiêng về những người học dễ nhất.

## Nghiên cứu của người thực hành: SoTL và tìm tòi trong lớp học

Nghiên cứu của người thực hành là nhánh được bằng chứng ghi nhận ít nhất. Học thuật về dạy và học cùng nghiên cứu trong lớp học là những tìm tòi của người thực hành — một giáo viên nghiên cứu khóa học của chính mình, thường ở quy mô nhỏ, thường như tự nghiên cứu — và tài liệu không cung cấp một tường thuật đã được nghiên cứu về việc dùng AI trong mô thức đó.

Bằng chứng gần nhất là liền kề chứ không đúng trọng tâm. Các nghiên cứu sinh trong [[dai-chan-responsible-genai-research-ai-literacy-2026|Dai và Chan (2026)]] đang học để trở thành nhà nghiên cứu, không nghiên cứu việc dạy của chính họ. Nhóm trong [[scaffolding-systematic-reviews-2026|Wang và cộng sự (2026)]] thực hiện một tổng quan liên ngành chính thức, không phải một dự án địa phương. Các nghiên cứu trắc lượng thư mục mô tả các lĩnh vực và nhà xuất bản, không phải lớp học.

Vì vậy tuyên bố trung thực là một khoảng trống chứ không phải một phát hiện. Tìm tòi của người thực hành có AI hỗ trợ có khả năng là phổ biến và hầu như không được ghi nhận; trình bày bằng chứng về tự động hóa tổng quan và trắc lượng thư mục như thể nó đã giải quyết được việc một giảng viên nên dùng AI thế nào để nghiên cứu việc dạy của chính mình sẽ là vượt quá điều bằng chứng cho phép.

Điều có thể mang sang là một tư thế chứ không phải một kết quả: gọi tên vai trò của AI trong phương pháp, giữ các quyết định diễn giải ở phía con người, và báo cáo điều gì đã và chưa được xác minh.

## Những gì bằng chứng chưa xác lập

- **Không có so sánh trực diện.** Martin và cộng sự đặt việc so sánh giữa các phương pháp có AI hỗ trợ và phương pháp truyền thống như công việc tương lai. Không bài báo neo nào cho thấy một phương pháp AI tạo ra những kết luận hợp lệ hơn.
- **Các thiết kế đều mỏng.** Các bài neo là một đề xuất khung, một tường thuật chiêm nghiệm của một nhóm, một báo cáo hội thảo, một nghiên cứu nhóm tập trung và các nghiên cứu trắc lượng thư mục quan sát. Không cái nào là một [[rct|thử nghiệm có đối chứng]] của một phương pháp có AI hỗ trợ.
- **Một khoảng trống báo cáo, không phải một kiểm toán thực hành.** PRISMA-LLM đọc sự im lặng ở cấp bài báo; một quy trình không có đánh giá trong bài báo của nó vẫn có thể được kiểm định ở nơi khác.
- **Nghiên cứu của người thực hành ít được đại diện.** Chỉ một số ít nghiên cứu nhắc tới SoTL hoặc nghiên cứu trong lớp học, nên bằng chứng không thể làm nền cho các tuyên bố về giáo viên nghiên cứu thực hành của chính họ.
- **Một mục tiêu di động.** Các công cụ cải thiện nhanh hơn xuất bản, nên một phát hiện về quy trình năm 2025 mô tả một thế hệ hệ thống có thể không còn tồn tại ở dạng đó.

## Những quan niệm sai phổ biến

- **"Các bài báo về LLM và về phần mềm được đánh giá tốt như nhau."** Từ năm 2023, **38.0% các bài báo phần mềm và sản phẩm không báo cáo đánh giá nào, so với 9.3% ở các bài báo LLM**. Khoảng cách là lớn và nó đi ngược lại giả định rằng công cụ mới hơn thì được kiểm nghiệm kém chặt chẽ hơn.
- **"Phân tầng theo nhiệm vụ sẽ khắc phục khoảng cách."** **Khoảng cách vẫn tồn tại sau khi phân tầng**: ở khâu sàng lọc và lựa chọn, các bài báo phần mềm trung bình có **3.2 mục đánh giá thực chất với 39.3% không báo cáo mục nào**, trong khi các bài báo LLM trung bình có nhiều hơn. Khác biệt là một thuộc tính hệ thống của loại bài báo, không phải của nhiệm vụ.
- **"Một đánh giá tích cực nghĩa là quy trình đã đạt chuẩn dự định."** Trong **118 bài báo LLM có đánh giá chỉ tích cực, 52% vẫn báo cáo ít nhất một lo ngại rằng quy trình dưới chuẩn mà vai trò của nó đòi hỏi**. Một nửa số đánh giá tích cực chứa đựng chính sự phủ định của chúng.

## Trích dẫn

Martin, P. P., Rost, M., Koenen, J., & Graulich, N. (2026). [Amid an Epistemic Iteration: How AI Methodologies May Transform the Nature of Science Education Research](https://doi.org/10.1007/s11191-026-00789-7). *Science & Education*.

Wang, X., Dadashipour, F., Basori, Maeda, Y., & Richardson, J. C. (2026). [Scaffolding systematic reviews in learning design and technology through mentoring and AI integration](https://doi.org/10.1007/s11423-026-10629-8). *Educational Technology Research and Development*.

Dai, W., & Chan, C. K. Y. (2026). [Shaping responsible GenAI use in research through AI literacy-oriented guidelines: Insights from postgraduate students](https://doi.org/10.1186/s41239-026-00609-6). *International Journal of Educational Technology in Higher Education, 23*, 33.

Denny, P., Barbre, G., Blake, M., Hua, Y. C., Leinonen, J., Luxton-Reilly, A., Prather, J., & Reeves, B. N. (2026). [Testing Our Foundations: Citation Trends, Errors, and Emerging Hallucinations in the Computing Education Literature](https://arxiv.org/abs/2609.16574). arXiv preprint.

Zabaleta, M., & Lin, B. (2026). [PRISMA-LLM: An Empirical Reporting Framework for AI-Assisted Systematic Reviews](https://arxiv.org/abs/2609.11559). arXiv preprint.

Liu, Y., Arguello, J., Hoeber, O., et al. (2026). [Report on CHIIR 2026 Workshop on Generative AI and Academic Search (GAI&AS)](https://arxiv.org/abs/2606.08936). *ACM SIGIR Forum*.

Alzahrani, A. H. (2026). [Persistent AI Agents in Academic Research: A Single-Investigator Implementation Case Study](https://arxiv.org/abs/2605.26870). arXiv preprint.

Wang, H., Zhang, M., Bu, Y., Zhao, S. X., & Liu, M. (2026). [Smaller, Younger, and More Impactful: How AI-Assisted Writing Transforms Research Teams](https://arxiv.org/abs/2605.27404). arXiv preprint.

Lee, U., Lee, S., Jeong, Y., Lee, E., Shin, M., & Kwon, H. (2026). [EduClaw-Bench: A Long-Horizon Benchmark for Pedagogical LLM Agents with Simulated Learners](https://arxiv.org/abs/2608.03206). arXiv preprint.

Wang, H. D., Cohn, C., Xu, Z., Guo, S., Biswas, G., & Ma, M. (2026). [BEAGLE: Behavior-Enforced Agent for Grounded Learner Emulation](https://arxiv.org/abs/2602.13280). arXiv preprint.

Do, H., Sonkar, S., & Sachan, M. (2026). [Simulating Students or Sycophantic Problem Solving? On Misconception Faithfulness of LLM Simulators](https://arxiv.org/abs/2605.12748). arXiv preprint.

Fan, S., Deng, B., Xu, M., Liu, J., & Zhang, H. (2026). [Rethinking LLM-Judged Helpfulness as a Pedagogy Signal: A Pre-Registered Audit Across Tutor Models](https://arxiv.org/abs/2607.28128). arXiv preprint.
