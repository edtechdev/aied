---
connected_resources: [mglearn]
title: "Học tập đa ngữ (Multilingual Learning)"
created: "2026-11-30T10:37:34-05:00"
updated: "2026-12-13T23:38:08-05:00"
type: concept
technology: [llm]
ethics: [culturally-relevant-pedagogy, digital-divide, equity-in-ai-education, global-south, inclusive-learning, multilingual-learning]
discipline: [language learning]
confidence: medium
translation_of: "concepts/multilingual-learning"
source_updated: "2026-12-13T10:20:00-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [differential-effects-across-learner-groups, language-learning, llm, equity-in-ai-education, global-south, digital-divide, culturally-relevant-pedagogy, inclusive-learning, generative-ai]
connected_articles: [ai-scoring-language-bias-physics, bilingual-llm-lecture-companion-srl-2026, bush-quadrilingual-code-switching-conversational-ai-2026, genai-chatbots-language-learning-affordances-review-2026, iks-instruct-dataset-indian-knowledge, kutti-ai-voice-first-learning-companion, llm-comparative-judgment-writing-screening-2026, llm-cultural-relevance-k12, multilingual-adaptive-learning-nigeria-2026, scaffolding-critical-engagement-genai-minority-students, structural-silence-underrepresented-language-ai-2026, wang-lote-teachers-generative-ai-engagement-2026, xiao-k12-teachers-genai-cultural-distance-2026, broughton-ai-coaching-teacher-efficacy-multilingual-2026, bakken-writing-communities-driven-cross-linguistic-2026, paul-theory-practice-human-synergy-ethical-2026, wan-digital-scaffolding-minority-language-learners-2026, cantero-sandoval-bakhtinian-framework-multilingual-writing-2026]
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> Học tập đa ngữ trong giáo dục AI liên quan đến cách các [[ai-technologies|công nghệ]] giáo dục và các hệ thống dựa trên LLM hỗ trợ người học xuyên các ngôn ngữ, phương ngữ và bối cảnh ngôn ngữ ít tài nguyên — và những rủi ro loại trừ về ngôn ngữ khi các hệ thống AI được xây dựng chủ yếu cho các ngôn ngữ thống trị.

## Những câu hỏi cần cân nhắc

- Hầu hết các mô hình AI được huấn luyện chủ yếu trên các ngôn ngữ nhiều tài nguyên như tiếng Anh. Nếu bạn suy nghĩ, học tập hoặc được đánh giá bằng một ngôn ngữ khác, điều đó có thể gây bất lợi một cách hệ thống cho bạn như thế nào — kể cả khi công cụ có vẻ "hoạt động" bằng tiếng Anh?
- Bình đẳng thực sự đòi hỏi gì ngoài việc chỉ dịch nội dung AI sang một ngôn ngữ khác?
- Đánh giá tự động có thể thể hiện thiên kiến ngôn ngữ, trừng phạt người không phải người bản ngữ ngay cả với cùng một lập luận. Nếu bạn đang triển khai chấm điểm bằng AI, bạn sẽ kiểm tra điều gì để bảo đảm nó công bằng xuyên các ngôn ngữ chứ không chỉ chính xác ở một ngôn ngữ?
- Các ngôn ngữ ít tài nguyên có thể được phục vụ bằng cách [[llm-training-and-fine-tuning|tinh chỉnh]] mô hình trên các kho ngữ liệu được tuyển chọn, ngay cả dưới những ràng buộc phần cứng thực tế. Bạn sẽ kỳ vọng những đánh đổi nào giữa hiệu quả và mức độ trung thực mà mô hình xử lý một ngôn ngữ ít tài nguyên?
- AI đa ngữ phải vượt qua dịch thuật để phản ánh sư phạm phù hợp văn hóa — nội dung phù hợp về ngôn ngữ *và* về ngữ cảnh. Nội dung được dịch hoàn hảo vẫn có thể thất bại với người học như thế nào nếu nó bỏ qua ngữ cảnh và văn hóa địa phương?

## Giới thiệu

Học tập đa ngữ liên quan đến giáo dục cho những người học học tập hoặc suy nghĩ bằng các ngôn ngữ khác với những ngôn ngữ thống trị, và đây là một chiều bình đẳng cốt lõi của AI trong giáo dục: [[generative-ai|AI sinh tạo]] được huấn luyện và tinh chỉnh áp đảo trên các ngôn ngữ nhiều tài nguyên, điều có thể gây bất lợi một cách hệ thống cho tất cả những người còn lại. Chủ đề này trải rộng công việc kỹ thuật (thích ứng mô hình cho các ngôn ngữ ít tài nguyên và kho ngữ liệu phương ngữ, [[rag|truy xuất]] bằng các ngôn ngữ không thống trị), những quan ngại sư phạm ([[culturally-relevant-pedagogy|giảng dạy bám rễ địa phương]]), và bình đẳng cấu trúc (ai có thể tiếp cận AI giáo dục hữu ích) — điều khiến nó không thể tách rời khỏi [[digital-divide|khoảng cách số]] và [[equity-in-ai-education|bình đẳng]].

## Tổng quan

Học tập đa ngữ là một chiều bình đẳng cốt lõi của [[ai-education|AI trong giáo dục]]. AI sinh tạo và [[llm|LLM]] được huấn luyện và tinh chỉnh áp đảo trên các ngôn ngữ nhiều tài nguyên, điều có thể gây bất lợi một cách hệ thống cho những người học học tập hoặc suy nghĩ bằng ngôn ngữ khác. Chủ đề này trải rộng các thách thức kỹ thuật (thích ứng mô hình cho ngôn ngữ ít tài nguyên, kho ngữ liệu phương ngữ, [[rag|RAG]] ở các ngôn ngữ không thống trị), những quan ngại [[pedagogy|sư phạm]] (giảng dạy phù hợp văn hóa và bám rễ địa phương), và bình đẳng cấu trúc (ai có thể tiếp cận AI giáo dục hữu ích).

## Các hướng tiếp cận kỹ thuật

- **Tinh chỉnh cho các ngôn ngữ ít tài nguyên:** Nwogo và cộng sự (2026) [[multilingual-adaptive-learning-nigeria-2026|đã tinh chỉnh một LLM được tinh chỉnh theo chỉ dẫn trên một kho ngữ liệu tiếng Pidgin Nigeria được tuyển chọn]] trong một nền tảng [[adaptive-learning|học tập thích ứng]], và phân tích một cách hệ thống các đánh đổi của lượng tử hóa (4/5/8-bit) giữa độ trung thực ngữ nghĩa và hiệu quả tính toán — cho thấy các ngôn ngữ ít tài nguyên có thể được phục vụ trong những ràng buộc phần cứng thực tế. Xem thêm [[bilingual-llm-lecture-companion-srl-2026|trợ lý bài giảng LLM song ngữ]] cho [[self-regulated-learning|học tập tự điều chỉnh]].
- **Bình đẳng về kho ngữ liệu và dữ liệu:** việc xây dựng các kho ngữ liệu được tuyển chọn (ví dụ tiếng Pidgin Nigeria, các hệ thống tri thức Ấn Độ qua [[iks-instruct-dataset-indian-knowledge|IKS-Instruct]]) là một chiến lược lặp lại để cho phép mô hình tạo đầu ra bằng chính ngôn ngữ của người học.
- **[[speech-and-voice-technologies|Ưu tiên giọng nói]] và các bối cảnh truyền khẩu:** [[kutti-ai-voice-first-learning-companion|các trợ lý ưu tiên giọng nói]] và [[structural-silence-underrepresented-language-ai-2026|các phân tích về sự im lặng cấu trúc]] giải quyết những bối cảnh mà AI dựa trên văn bản thất bại với người nói các ngôn ngữ ít được đại diện.

## Bình đẳng và sư phạm

AI đa ngữ phải vượt qua dịch thuật để phản ánh [[culturally-relevant-pedagogy|sư phạm phù hợp văn hóa]] — tạo ra nội dung phù hợp về ngôn ngữ và ngữ cảnh. Các nghiên cứu về [[llm-cultural-relevance-k12|mức độ phù hợp văn hóa của LLM ở K-12]] và [[scaffolding-critical-engagement-genai-minority-students|sự tham gia phản biện với GenAI ở học sinh thiểu số]] cho thấy sự căn chỉnh ngôn ngữ và văn hóa định hình việc liệu học sinh có thực sự được hưởng lợi hay không. Nếu không được giải quyết, thiên kiến đơn ngữ trong AI làm sâu thêm [[digital-divide|khoảng cách số]] và làm xói mòn [[equity-in-ai-education|Bình đẳng]] trên khắp [[global-south|Nam Bán cầu]].

Một cuộc kiểm toán các nguyên tắc AI liên quan đến giáo dục của 28 trường đại học Australia phát hiện không trường nào trong số 28 trường đề cập đến sinh viên có nền tảng không nói tiếng Anh. Những đề cập duy nhất về ngôn ngữ là một trường hợp sử dụng được cho phép tại Edith Cowan và một lệnh cấm dịch bằng AI tại Bond, điều này để câu hỏi lại cho từng khóa học thay vì cho nguyên tắc ở cấp thể chế ([[gu-cultural-sensitivity-ai-principles-2026|Gu, 2026]]).

Chuyển ngữ (translanguaging) là một năng lực khả dụng mà các [[conversational-ai|chatbot]] sinh tạo bổ sung mà các công cụ ngôn ngữ trước đây không có. Trong một [[meta-analysis-systematic-review|tổng quan hệ thống]] 24 nghiên cứu, người học yêu cầu các cụm từ và giải thích được đặt trong ngữ cảnh bằng chính ngôn ngữ của mình như một cây cầu dẫn vào ngôn ngữ đích — một cách dùng mà các tác giả tổng quan phân loại là một năng lực khả dụng phụ mới chứ không phải một thứ được đóng gói lại ([[genai-chatbots-language-learning-affordances-review-2026|Lopez & Arabadzhy (2026)]]).

Chi phí ngôn ngữ của việc làm quen với công cụ là có thể đo lường: [[zangari-student-created-ai-agents-codesigned-instruction-2026|Zangari và cộng sự (2026)]] phát hiện người học tiếng Anh dành thời gian lâu hơn đáng kể cho một hướng dẫn xây dựng tác tử có giàn giáo so với người bản ngữ, trong khi nhiệm vụ thiết kế mở không cho thấy khác biệt.

Tiếng Anh chiếm ưu thế ngay cả ở nơi bốn ngôn ngữ được dùng hằng ngày. Trong số 42 sinh viên ở Curaçao và Aruba, hai phần ba nêu tiếng Anh là ngôn ngữ ưa thích của họ cho AI, và chỉ các phiên GPT mới chuyển sang tiếng Papiamentu khi cuộc hội thoại trở nên mang tính địa phương ([[bush-quadrilingual-code-switching-conversational-ai-2026|Bush và cộng sự (2026)]]).

**Ngôn ngữ không được hỗ trợ là một bức tường cấu trúc, không phải một vấn đề đặt prompt.** Trong các cuộc phỏng vấn 30 giáo viên K-12 ở Nam Phi, Đài Loan và Hoa Kỳ, tám người không thể có được đầu ra Sepedi, Sesotho hay Afrikaans dùng được, và một giáo viên Đài Loan không thể có được cả hai ngôn ngữ địa phương ([[xiao-k12-teachers-genai-cultural-distance-2026|Xiao và cộng sự (2026)]]). Các tác giả gọi khoảng cách giữa vốn văn hóa mặc định của một mô hình và những đòi hỏi của một lớp học là **khoảng cách văn hóa** và xếp hạng nó theo công sức giáo viên bỏ ra và việc công sức đó có tạo ra đầu ra dùng được hay không. Chỉnh sửa nhỏ đánh dấu khoảng cách thấp, việc đặt lại prompt kéo dài đánh dấu khoảng cách trung bình, còn ngôn ngữ thiếu vắng, tri thức chưa được số hóa và các bộ lọc nội dung đánh dấu khoảng cách cao, mà không công sức nào của giáo viên đóng lại được. Khoảng cách gắn với một nhiệm vụ chứ không gắn với một công cụ hay một nền văn hóa, nên cùng một giáo viên có thể nằm ở nhiều mức.

## Thiên kiến trong đánh giá

Những quan ngại đa ngữ cũng ảnh hưởng đến [[automated-assessment|đánh giá tự động]]: [[ai-scoring-language-bias-physics|chấm điểm bằng AI có thể thể hiện thiên kiến ngôn ngữ]] (ví dụ trong [[physics-education|vật lý]]), trừng phạt người không phải người bản ngữ. Bảo đảm các công cụ đánh giá công bằng xuyên các ngôn ngữ là một phần của [[assessment-validity|hiệu lực đánh giá]].

Phán đoán so sánh dựa trên LLM là một trường hợp mà thiên kiến bám theo đường cơ sở của con người thay vì theo mô hình: điểm cho bài viết thông tin lớp 3–6 hội tụ với [[rubrics|rubric]] của các nhà nghiên cứu (r = .59–.73) và cho thấy các mẫu thiên kiến dự báo đối với người học đa ngữ tương tự như chấm điểm của con người, không có bằng chứng rằng năng lực mô hình hay chi phí lớn hơn cải thiện hiệu lực ([[llm-comparative-judgment-writing-screening-2026|Mercer & Reed (2026)]]).

## Hàm ý cho giảng viên trong các bối cảnh đa ngữ

- **Mở rộng AI sang chính ngôn ngữ của người học, không chỉ tiếng Anh.** Hãy tinh chỉnh hoặc cấu hình mô hình cho các ngôn ngữ ít tài nguyên và không thống trị ([[multilingual-adaptive-learning-nigeria-2026|nền tảng tiếng Pidgin Nigeria]]) thay vì áp đặt các công cụ chỉ dùng tiếng Anh; ghép AI với [[rag|RAG]] và các kho ngữ liệu địa phương ở nơi có thể.
- **Bảo vệ đánh giá khỏi thiên kiến ngôn ngữ.** [[ai-scoring-language-bias-physics|Chấm điểm bằng AI]] có thể trừng phạt người không phải người bản ngữ — hãy dùng đánh giá nhận biết ngôn ngữ hoặc có con người kiểm duyệt để bảo vệ [[assessment-validity|hiệu lực đánh giá]] và [[equity-in-ai-education|tính công bằng]].
- **Phản ánh văn hóa và ngữ cảnh, không chỉ dịch thuật.** AI đa ngữ phải vượt qua dịch thuật để đạt tới [[culturally-relevant-pedagogy|sư phạm phù hợp văn hóa]] — tạo ra nội dung phù hợp về ngôn ngữ và ngữ cảnh ([[llm-cultural-relevance-k12|mức độ phù hợp văn hóa ở K-12]]).
- **Ghép AI với các cấu trúc hỗ trợ đa ngữ.** Dùng các chế độ ưu tiên giọng nói và truyền khẩu ([[kutti-ai-voice-first-learning-companion|trợ lý ưu tiên giọng nói]]) ở nơi AI dựa trên văn bản thất bại, và hỗ trợ [[self-regulated-learning|tự điều chỉnh]] trong các bối cảnh song ngữ ([[bilingual-llm-lecture-companion-srl-2026|trợ lý bài giảng song ngữ]]).
- **Theo dõi khoảng cách số.** Thiên kiến đơn ngữ trong AI làm sâu thêm [[digital-divide|khoảng cách số]] và làm xói mòn khả năng tiếp cận trên khắp [[global-south]] — hãy hoạch định hạ tầng và khả năng tiếp cận công bằng song song với việc chọn công cụ.

- **Lao động thích ứng đổ lên giáo viên.** [[wang-lote-teachers-generative-ai-engagement-2026|Wang, Ding & Liu (2026)]] phát hiện các giảng viên đại học dạy các ngôn ngữ không phải tiếng Anh điều chỉnh prompt, sửa ngôn ngữ của mô hình, tái đặt nội dung vào ngữ cảnh văn hóa và đổi công cụ như một lẽ đương nhiên. Công việc này bị áp đặt bởi thứ bậc ngôn ngữ chứ không phải bởi năng lực số yếu, và nó vô hình trong các thống kê tiếp nhận vốn chỉ đếm xem công cụ đã được dùng hay chưa.

## Những hiểu lầm phổ biến

- **"Ngôn ngữ đích nên chiếm ưu thế ngay từ ngày đầu."** Trong một **tổng quan hệ thống 24 nghiên cứu**, người học yêu cầu **các cụm từ và giải thích được đặt trong ngữ cảnh bằng chính ngôn ngữ của mình như một cây cầu dẫn vào ngôn ngữ đích** — một cách dùng mà các tác giả tổng quan phân loại là một năng lực khả dụng phụ thực sự mới chứ không phải một giải pháp tình thế. Hỗ trợ bằng ngôn ngữ mẹ đẻ vận hành như [[scaffolding|giàn giáo]], chứ không phải như sự né tránh.
- **"Đánh giá ngôn ngữ bằng AI thiên kiến chống lại người viết đa ngữ."** Ở đây thiên kiến bám theo **đường cơ sở của con người thay vì theo mô hình**: phán đoán so sánh dựa trên LLM đối với **bài viết thông tin lớp 3-6 hội tụ với rubric của các nhà nghiên cứu (r = .59-.73)** và cho thấy cùng mẫu mà những người chấm là con người đã thể hiện. Đó không phải bằng chứng về tính công bằng trong các thuật ngữ tuyệt đối — đó là bằng chứng rằng mô hình không tạo thêm một sự méo lệch mới chồng lên sự méo lệch sẵn có.
- **"Đầu ra có chất lượng dịch thuật mới là phần hữu ích."** Cách dùng như cây cầu mang tính giải thích và gắn với tình huống, không mang tính thay thế. Một công cụ thay thế chính sản phẩm của người học sẽ loại bỏ thực hành mà việc làm cầu nối lẽ ra phải tạo điều kiện cho.
