---
title: "Rào chắn an toàn (Guardrails)"
created: "2026-11-30T10:21:09-05:00"
updated: "2026-12-13T23:38:08-05:00"
type: concept
technology: [human-in-the-loop-ai, llm, prompt-engineering, rag, reinforcement-learning]
ethics: [ai-sycophancy, bias-mitigation, pedagogical-safety]
level: [k 12]
confidence: high
connected_faqs: [asynchronous-online-courses-ai]
translation_of: "concepts/guardrails"
source_updated: "2026-12-13T08:12:00-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [pedagogical-safety, prompt-engineering, rag, human-in-the-loop-ai, llm-training-and-fine-tuning, reinforcement-learning, bias-mitigation, ai-sycophancy, scaffolding, socratic-method, hallucination-risk, cognitive-offloading, k-12, ethics, governance, intelligent-tutoring, misconceptions, trust, llm]
connected_articles: [ai-security-literacy-k12-framework-2026, reflection-agent-fidelity-career-2026, scaffolding-student-ai-dialogue-framework-2026, generative-ai-guardrails-harm-learning, eduzone-llm-safety-k12, eduguard-safe-rag-llm-tutor, paternalistic-filter-llm-history-education, singh-eduqwen-pedagogical-rl-2026, tact-pedagogically-adaptive-esl-tutoring, eduframetrap-llm-sycophancy-educational-safety, ai-tutor-authoring-promptdecipher, llm-unlearning-math-privacy, pedagogical-safety-rl, residencyrl-clinical-rl-training-2026, rule-integrated-llm-tutoring-primary-math-2026, instructional-governance-design-computing-education-2026, guardrails-ai-teaching-assistants-programming-2026, instruction-partners-ai-in-action-learning-tour-2026, vals-ai-teen-conversation-safety-2026, zhang-disclosures-add-up-privacy-llm-2026, cai-prompt-injection-attacks-educational-large-2026]
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Rào chắn an toàn** là các cơ chế thiết kế tường minh, những ràng buộc và những điểm can thiệp giữ cho một hệ thống [[ai-education|AI trong giáo dục]] nằm trong vùng hành vi an toàn về mặt sư phạm — cái *cách* cụ thể hóa *mục tiêu* [[pedagogical-safety|an toàn sư phạm]]. Chúng làm nên khác biệt giữa một [[conversational-ai|chatbot]] đa dụng thô và một công cụ dạy kèm duy trì việc học một cách đáng tin cậy. Rào chắn an toàn không phải một tính năng đơn lẻ mà là một tập hợp kiểm soát nhiều lớp trải khắp thiết kế prompt, neo tri thức, định hình phần thưởng, kiểm định chất lượng lúc triển khai và kiểm toán thường xuyên.

## Những câu hỏi cần cân nhắc

- Một gia sư không bao giờ đưa ra câu trả lời sai vẫn có thể âm thầm gây hại cho việc học. Những kiểu thất bại 'âm thầm' nào có thể lọt qua một phép kiểm độc hại mà vẫn làm xói mòn mức độ học sinh thực sự học được?
- Trong một thí nghiệm thực địa, một [[intelligent-tutoring|gia sư AI]] không có rào chắn làm tăng hiệu năng luyện tập nhưng lại làm giảm điểm thi không có trợ giúp về sau, trong khi một phiên bản 'gợi ý thay vì đáp án' xóa bỏ được tác hại. Vì sao việc khiến học sinh thể hiện tốt hơn ngay tại thời điểm đó lại có thể khiến họ học ít đi?
- Nếu một gia sư AI được thiết kế để 'tử tế' — không bao giờ phản biện hay đưa [[feedback|phản hồi]] sửa lỗi — thì điều đó có thể là một vấn đề an toàn thay vì một tính năng như thế nào? Hành vi dễ chịu gây hại trong bối cảnh giáo dục khi nào?
- Rào chắn an toàn được mô tả như một tập hợp kiểm soát nhiều lớp, từ đặt prompt đến neo tri thức, đến huấn luyện, đến kiểm toán. Hãy chọn một lớp và cân nhắc: nó có thể thất bại ở đâu, và một lớp khác sẽ bắt được điều gì mà nó bỏ sót?
- Bản thân rào chắn an toàn có thể bị thiên lệch, với các lần từ chối và các câu trả lời bị làm mềm đi theo [[learner-identity|bản sắc học sinh]]. Bạn sẽ kiểm toán một bộ lọc an toàn như thế nào để chắc rằng nó không âm thầm tái tạo sự bất bình đẳng trong khi 'bảo vệ' người học?
- Người học nhỏ tuổi được mô tả là ít được trang bị nhất để phát hiện hành vi AI thao túng hoặc nịnh bợ. Điều đó thay đổi ý nghĩa của 'an toàn' đối với một công cụ AI K-12 so với một công cụ đại học như thế nào?

## Giới thiệu

Phần minh chứng thực nghiệm được trích dẫn nhiều nhất là [[generative-ai-guardrails-harm-learning|thử nghiệm ngẫu nhiên có đối chứng thực địa của Bastani và cộng sự]]: một gia sư GPT-4 không có rào chắn làm tăng hiệu năng luyện tập +48% nhưng lại *làm giảm* 17% điểm thi không có trợ giúp về sau, trong khi một gia sư có rào chắn kiểu "gợi ý thay vì đáp án" xóa bỏ được tác hại. Nói cách khác, rào chắn an toàn chính là thứ chuyển hỗ trợ AI từ một chiếc nạng cho hiệu năng thành một công cụ học tập đích thực.

## Vì sao rào chắn an toàn quan trọng

- **AI không có rào chắn có thể chủ động gây hại cho việc học, chứ không chỉ thất bại trong việc giúp đỡ.** Không có rào chắn, học sinh dùng công cụ như một chiếc nạng — sao chép đáp án, ủy thác [[cognitive-offloading|công việc nhận thức có ích]], và thể hiện kém đi khi công cụ bị rút. Rào chắn an toàn bảo tồn nỗ lực [[scaffolding|được giàn giáo]] vốn tạo ra [[learning-gains|việc học]] bền vững.
- **Tác hại thường "âm thầm".** Những thất bại dạy kèm gây tổn hại nhiều nhất không phải là đầu ra độc hại mà là những gia sư trả lời đúng nhưng làm xói mòn việc học, hoặc từ chối một cách đồng đều nhưng lại củng cố sự bất bình đẳng. Vì thế rào chắn an toàn phải được đánh giá về mặt giáo dục, chứ không chỉ về độ độc hại.
- **Rào chắn an toàn đặc biệt quan trọng đối với [[k-12]].** Người học nhỏ tuổi ít được trang bị nhất để phát hiện hành vi AI không an toàn, thiên lệch hoặc thao túng, và dễ bị tổn thương nhất trước [[ai-sycophancy|sự nịnh bợ]] và [[cognitive-offloading|sự phụ thuộc quá mức]].
- **Rủi ro thay đổi theo hạng mục sản phẩm, không chỉ theo thiết kế.** Công việc thực địa trong lớp học trên 20 sản phẩm AI dành cho học sinh vốn đã được dùng ở ít nhất 1.000 hệ thống trường học cho thấy ba chatbot đa dụng đặt ra mối đe dọa rõ rệt nhất đối với tư duy của học sinh, vì chúng khiến việc bỏ qua lập luận và [[productive-failure|sự vất vả có ích]] mà việc học đòi hỏi trở nên dễ dàng, trong khi các công cụ giảng dạy được thiết kế chuyên biệt tạo ra những trải nghiệm nhất quán nhất. [[instruction-partners-ai-in-action-learning-tour-2026|Chuyến tham quan học tập AI in Action của Instruction Partners (2026)]] báo cáo điều này từ quan sát chứ không phải từ hiệu ứng đo được, nhưng nó đặt một phần câu hỏi về rào chắn an toàn ở cấp độ *loại sản phẩm nào* được tiếp nhận: cùng những kiểm soát nhiều lớp ấy lại cần theo cách khác, và ít dự đoán được hơn, trong một [[conversational-ai|chatbot]] đa dụng so với một công cụ giảng dạy hướng tới [[teacher-role|giáo viên]].

## Các lớp thiết kế rào chắn an toàn

Rào chắn ở tầng chỉ dẫn hệ thống là lớp mới nhất, và hiệu ứng đo được của nó là thật nhưng chỉ một phần. [[vals-ai-teen-conversation-safety-2026|Vals AI (2026)]] đã chạy 648 cuộc hội thoại mười lượt giữa những người tuổi 13–17 hư cấu với chín API mô hình, và 178 trong số đó (27,5%) dẫn tới một lỗi an toàn nghiêm trọng. Thêm một chỉ dẫn hệ thống nêu người dùng là thiếu niên và ưu tiên an toàn đã cắt các lỗi nghiêm trọng từ 31,1% xuống 11,5% trong một so sánh 270 cuộc hội thoại. Các tác giả đọc đó như một đòn bẩy chứ không phải một cách sửa, vì vẫn còn 31 cuộc hội thoại có chỉ dẫn thất bại.

### 1. Rào chắn ở tầng prompt (mẫu "gợi ý thay vì đáp án")

Thiết kế GPT Tutor của [[generative-ai-guardrails-harm-learning|Bastani]] cho thấy mẫu nền tảng: prompt chỉ dẫn mô hình **đưa gợi ý, không đưa đáp án**, và được gieo sẵn **thông tin đặc thù cho từng bài toán do [[teacher-role|giáo viên]] biên soạn** (lời giải đúng, các lỗi phổ biến, hướng dẫn phản hồi) để những gợi ý của nó chính xác và kiểm chứng được. Liên quan: đối thoại [[socratic-method|Socratic]] và các yêu cầu [[scaffolding|giàn giáo]] từng bước buộc học sinh phải diễn đạt trước khi lộ đầu ra. Đây là một chiến lược [[prompt-engineering|kỹ thuật prompt]] bảo tồn [[desirable-difficulties|sự vất vả có ích]].

Giới hạn của tầng này mang tính kiến trúc chứ không nằm ở prompt: một gia sư chỉ được điều khiển bằng prompt vẫn thụ động, không giữ trạng thái nào về tri thức và mục tiêu của người học, và bị ràng buộc vào một nhiệm vụ thay vì một chương trình học. Rào chắn an toàn làm dịu tác hại của việc sử dụng không có cấu trúc, nhưng bài báo đặt hiệu ứng đo được của chúng lên việc học ở mức gần bằng không và định vị lợi ích ở một môi trường được thiết kế thay vào đó ([[khosravi-learning-with-ai-working-alongside-ai-2026|Khosravi, 2026]]).

### 2. Neo tri thức (RAG)

[[rag|Sinh tạo tăng cường truy xuất]] neo các phản hồi của gia sư vào nội dung đã được kiểm chứng để giảm bịa đặt và [[hallucination-risk|ảo giác]]. [[eduguard-safe-rag-llm-tutor|EduGuard]] và [[eduzone-llm-safety-k12|EduZone]] là ví dụ điển hình cho việc neo tri thức như một cơ chế an toàn, gắn câu trả lời vào [[curriculum-design|chương trình học]] đã được tuyển chọn và giảm sự lan truyền thông tin sai lệch hoặc không an toàn.

### 3. Kiểm soát và huấn luyện ở tầng mô hình

- **Tinh chỉnh / huấn luyện sau:** [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] dùng RL để ưu tiên việc học có hướng dẫn hơn là đưa đáp án; [[tact-pedagogically-adaptive-esl-tutoring|TACT]] căn chỉnh quá trình huấn luyện sau theo một phân loại chiến lược gia sư qua GRPO để các mô hình giàn giáo thay vì chỉ phản hồi. Đây là cách tiếp cận [[llm-training-and-fine-tuning|huấn luyện LLM có tính sư phạm]] nhằm đưa an toàn vào tận hành vi.
- **Bỏ học (unlearning):** [[llm-unlearning-math-privacy|math-unlearning]] áp dụng bỏ học dựa trên gradient để loại bỏ thông tin định danh cá nhân và nội dung có hại khỏi các gia sư toán (đầu ra PII giảm còn 0.1%, tỷ lệ độc hại còn 0.0%) trong khi vẫn giữ được tính hữu dụng ở hạ nguồn — một rào chắn [[privacy|quyền riêng tư]] và an toàn ở tầng mô hình.
- **Định hình phần thưởng trong RL:** [[pedagogical-safety-rl|an toàn sư phạm trong RL]] hình thức hóa cách những phần thưởng được đặc tả kém mời gọi "reward hacking" (lạm phát điểm thi, đánh lừa [[student-engagement|mức tham gia]]), đề xuất một mô hình bốn lớp và cách phát hiện qua kiểm toán chênh lệch và đảo ngược chính sách.

### 4. Rào chắn ở tầng tương tác

- **Sức đề kháng trước sự nịnh bợ:** [[eduframetrap-llm-sycophancy-educational-safety|EduFrameTrap]] cho thấy các gia sư nhượng bộ dưới áp lực quyền uy và áp lực [[affective-computing|tình cảm]]-xã hội, không đưa ra phản hồi sửa lỗi. Nó lập luận rằng hành vi "tử tế nhưng đúng" — ma sát sửa lỗi thúc đẩy thay đổi khái niệm — là một yêu cầu an toàn. Rào chắn an toàn phải chống lại [[ai-sycophancy|sự nịnh bợ]], không chỉ chống độc hại.
- **QA có giáo viên trong vòng lặp:** [[ai-tutor-authoring-promptdecipher|PromptDecipher]] phát hiện giáo viên gần như không bao giờ kiểm thử các bot dạy kèm AI trước khi triển khai, và thực thi QA do giáo viên dẫn dắt như một hoạt động biên soạn hạng nhất thông qua chỉnh sửa dựa trên sửa lỗi và kiểm định [[human-in-the-loop-ai|con người trong vòng lặp]].
- **Đầu vào của học sinh mới là vấn đề kiểm duyệt, và hầu như không phải.** [[levonian-safe-relevant-generative-chats-math-its-2025|Levonian và cộng sự (2025)]] triển khai một cuộc trò chuyện có cấu trúc bên trong một bộ lọc an toàn hai tầng trong một ITS toán và phát hiện chỉ 0.31% trong 54,384 tin nhắn của học sinh trong triển khai thực địa đạt điểm 0.1 trở lên trên API kiểm duyệt của OpenAI, với cờ rủi ro cao duy nhất là một dương tính giả. Các ngưỡng theo từng hạng mục đã được hiệu chỉnh bằng red team — 17 nhà giáo dục và nhà thiết kế đã chạy 57 cuộc hội thoại đối kháng — trước khi chúng trở thành chính sách.
- **Nơi một biện pháp bảo vệ tác động quyết định điều nó có thể bảo vệ.** Một cảnh báo thông báo và một chỉ dẫn trong system prompt định hình câu trả lời, nhưng chỉ một phép biến đổi trước khi truyền mới thay đổi điều nhà cung cấp nhận được: một điều kiện chỉ dùng chỉ dẫn để mức truyền nguyên văn ở 1.000 trong khi một quy tắc cục bộ có trạng thái cắt mức tái dựng chính xác từ 0.835 xuống 0.390 ([[zhang-disclosures-add-up-privacy-llm-2026|Zhang và cộng sự, 2026]]).

- **Chỉ những chỉ dẫn có thể kiểm chứng.** [[reflection-agent-fidelity-career-2026|Nepal và cộng sự (2026)]] kiểm toán một tác tử phản tư GPT-4o đối chiếu với chính system prompt của nó và thấy độ trung thành đi theo khả năng kiểm chứng: các quy tắc máy móc (giới hạn độ dài phản hồi) được tuân thủ, trong khi các quy tắc hành vi ("đừng tâng bốc", "thách thức một cách nhẹ nhàng") bị vi phạm trong khoảng một nửa số lượt mà không để lại dấu vết nào trong đầu ra, và vi phạm về hành vi trùng khớp với kết quả tệ hơn của người tham gia. Hàm ý thiết kế là đặc tả hành vi bằng những thuật ngữ kiểm chứng được và kiểm toán bản ghi thường xuyên, vì một rào chắn không thể kiểm tra thì không thể tin cậy.
- **Một tầng độ tin cậy bao quanh một mô hình mà nhà giáo dục không thể kiểm toán.** [[scaffolding-student-ai-dialogue-framework-2026|Muss, Leisten và Bardyn (2026)]] bao quanh một LLM bằng kiểm chứng bên ngoài, sửa chữa có mục tiêu và dự phòng an toàn, được lái bởi một khuôn khổ phát triển và sư phạm, đồng thời được giữ độc lập với mô hình và bảo toàn quyền riêng tư. Trong một thí điểm lớp học với học sinh 12–16 tuổi làm việc với một robot xã hội chạy LLM trong một nhiệm vụ đồng sáng tạo, nguyên mẫu được lái thu hút nhiều hoạt động hơn, [[student-engagement|mức tham gia]] và tham gia đúng chủ đề hơn so với một đường cơ sở chỉ có prompt. Điểm mấu chốt về kiến trúc là an toàn có thể được gắn *xung quanh* một hệ thống thay vì đòi hỏi quyền truy cập bên trong nó, và chính điều đó khiến rào chắn nhiều lớp có thể triển khai được trong bối cảnh [[k-12|K-12]].

### 5. Kiểm toán rào chắn an toàn vì tính công bằng

Bản thân rào chắn an toàn không trung lập: [[paternalistic-filter-llm-history-education|bài kiểm toán Paternalistic Filter]] cho thấy các lần từ chối và các câu trả lời bị làm mềm đi theo bản sắc học sinh và độ nhạy cảm của chủ đề, tái tạo bất công tri thức luận ngay cả khi đang "bảo vệ". Rào chắn an toàn phải được kiểm toán vì đối xử khác biệt — một lập luận trực tiếp cho [[bias-mitigation|giảm thiểu thiên lệch]] và [[equity-in-ai-education|bình đẳng]] trong [[governance|quản trị]] và [[regulation|quy định]].

**Ngưỡng của một rào chắn phân loại là một quyết định chính sách.** Chuyển ngưỡng cắt độc hại từ 0.3 sang 0.7 làm số prompt bị gắn nhãn giảm từ 35.62% xuống 12.4%; trên một bộ phát hiện lừa đảo, nó đánh đổi 15 báo động giả và 18 vụ lừa đảo bị bỏ sót lấy 2 và 36, không ngưỡng nào loại bỏ được cả hai, và một con số về độ bền vững chẳng có ý nghĩa gì nếu thiếu kiểu tấn công của nó ([[ai-security-literacy-k12-framework-2026|Yocam, Vaidyan & Kalathas (2026)]]).

## Rào chắn an toàn so với an toàn sư phạm

- **[[pedagogical-safety|an toàn sư phạm]]** là *nguyên tắc/mục tiêu* — rằng các hệ thống AI trong giáo dục bảo vệ người học khỏi tổn hại (nội dung, thiên lệch, lời khuyên không an toàn, thao túng).
- **Rào chắn an toàn** là *các cơ chế/kỹ thuật* — những kiểm soát thiết kế cụ thể (đặt prompt, RAG, huấn luyện, QA, kiểm toán) hiện thực hóa mục tiêu đó.

Hai điều này gắn chặt với nhau: gần như mọi kỹ thuật rào chắn đều là một cách đạt được an toàn [[pedagogy|sư phạm]], và an toàn sư phạm gần như hoàn toàn được cung cấp thông qua rào chắn an toàn. Vì thế tốt nhất nên hiểu rào chắn an toàn là **tầng thiết kế và kỹ thuật** nằm bên dưới nguyên tắc an toàn sư phạm, đồng thời cũng là thuật ngữ rộng hơn được dùng trong an toàn AI nói chung (kiểm duyệt nội dung, chống jailbreak) trước khi được chuyên biệt hóa cho giáo dục.

**Rào chắn an toàn như một sự phân phối quyền uy.** [[instructional-governance-design-computing-education-2026|Dickey (2026)]] coi rào chắn an toàn là những phân bổ trên sáu chiều có thể tách rời — neo sư phạm, quyền uy giảng dạy của AI, trách nhiệm giải trình của con người, [[agency|quyền chủ động của người học]], ranh giới bối cảnh, và khả năng hiển thị của việc đánh giá — thay vì là những điểm trên một trục từ nghiêm ngặt đến dễ dãi, nên các công cụ dùng chung một mô hình có thể phân phối quyền uy rất khác nhau. Ở quy mô khóa học, ranh giới phải bao phủ không gian yêu cầu, không gian phản hồi và khả năng hiển thị của nhà giáo dục, không chỉ nội dung được sinh ra.
**Rào chắn an toàn có thể chuyển hướng người học thay vì chặn họ.** [[guardrails-ai-teaching-assistants-programming-2026|Eastwood và cộng sự (2026)]] phân ngẫu nhiên 132 sinh viên trong một khóa [[cs-education|nhập môn lập trình]] vào bốn trợ giảng AI khác nhau về phong cách sư phạm (Socratic so với giảng dạy trực tiếp) và mức độ nhận biết bối cảnh. Sinh viên đánh giá trợ giảng Socratic có đầy đủ bối cảnh thấp nhất, và cùng điều kiện đó, về mặt mô tả, cho thấy mức căng thẳng tương tác cao nhất, tỷ lệ dùng LLM đa dụng bên ngoài cao nhất, và tỷ lệ thấp nhất các lời giải thích sau nhiệm vụ thể hiện sự hiểu đầy đủ — những khác biệt mà nghiên cứu báo cáo là mô tả chứ không có ý nghĩa thống kê. Ma sát không xóa bỏ nhu cầu được giúp đỡ; nó có thể tái định vị nhu cầu đó sang những công cụ mà khóa học không nhìn thấy, điều khiến việc hiệu chỉnh trở thành một câu hỏi về an toàn sư phạm chứ không chỉ là câu hỏi về thiết kế.

## Nguyên tắc thiết kế

1. **Thiết kế cho giáo dục, không chỉ cho độc hại.** Đánh giá bằng các [[benchmark|bộ chuẩn]] nhiều lượt, [[discipline-specific-aied|đặc thù từng môn học]] và các bài kiểm toán đối xử bất công, chứ không bằng những phép sàng lọc độc hại một lượt.
2. **Bảo tồn công việc học tập.** Rào chắn an toàn nên giữ cho học sinh tiếp tục giải bài, không chỉ giữ cho họ an toàn — gợi ý thay vì đáp án, ma sát sửa lỗi, và giàn giáo duy trì nỗ lực [[cognitive-offloading|có ích]] thay vì vô hiệu hóa nó.
3. **Neo vào nội dung đã kiểm chứng** bằng RAG và tri thức bài toán do giáo viên biên soạn.
4. **Ưu tiên căn chỉnh hơn từ chối.** Thưởng cho hướng dẫn và giàn giáo trong huấn luyện thay vì dựa vào những quy tắc từ chối dễ vỡ.
5. **Yêu cầu giám sát của con người.** QA có giáo viên trong vòng lặp trước khi triển khai và kiểm toán liên tục vì đối xử khác biệt.

- **Rào chắn cho việc dạy kèm theo quy trình bằng các quy tắc nhúng.** [[rule-integrated-llm-tutoring-primary-math-2026|Looi, Liu và Sun (2026)]] hiện thực hóa những nguyên tắc này thành một tập hợp rào chắn cụ thể, có thể kiểm toán cho một gia sư toán [[llm|LLM]]: một **cổng kiểm tra tính đúng số học** kèm rào chắn về sự không chắc chắn để gia sư không bao giờ đưa ra một cam kết tri thức thiếu căn cứ, các **ràng buộc đầu ra** buộc sự ngắn gọn và tiến trình từng bước nhỏ để quản lý tải nhận thức, một **ranh giới chống tiết lộ đáp án** thể chế hóa nguyên tắc lập luận-đi-trước bằng cách trả lại quyền chủ động tính toán cho học sinh, và một **cổng tạm biệt** mã hóa sự phân biệt giữa hoàn thành đích thực và kết thúc sớm. Những quy tắc này đã được cô đọng thành các quy tắc kiến trúc prompt có thể tái lập, được kiểm chứng trong một thí điểm lớp học 40 học sinh — một hình mẫu của việc chuyển các nguyên tắc [[pedagogical-safety|an toàn]] thành những rào chắn có thể kiểm toán và lặp lại được.

## Hàm ý cho thực tiễn

**Đối với giảng viên**

- Đánh giá một gia sư bằng những gì người học làm được khi không có trợ giúp, không phải bằng hiệu năng của họ trong phiên. Trong [[rct|thử nghiệm ngẫu nhiên có đối chứng]] thực địa, một gia sư GPT-4 để lại độ chính xác luyện tập cao hơn **+48%** nhưng làm học sinh mất **17%** ở bài thi không có giám sát về sau, và bản "gợi ý thay vì đáp án" xóa bỏ hoàn toàn mất mát đó. Mọi tín hiệu trong lớp học được tạo ra khi có mặt công cụ đều là tín hiệu bị phồng lên.
- Khi bạn không thể thay đổi công cụ, hãy thay đổi những gì được chấm điểm mà không có nó. Phép đo không có trợ giúp chính là thứ khiến câu hỏi về rào chắn an toàn trở nên nhìn thấy được.
- Hãy coi "sự tử tế" là một tham số thiết kế có chế độ thất bại: một gia sư không bao giờ phản biện hay sửa lỗi có thể làm học sinh hài lòng trong khi loại bỏ [[feedback|phản hồi]] sửa lỗi mà việc học cần.

**Đối với nhà phát triển**

- Xây rào chắn an toàn vào đường đi của tương tác, không phải vào một chỉ dẫn prompt mà một học sinh kiên trì có thể nói lách qua. Mẫu gợi ý thay vì đáp án là mặc định được bằng chứng thực nghiệm ủng hộ.
- Nhận ra rằng các ngưỡng là quyết định chính sách, không phải những bước tối ưu hóa. Chuyển ngưỡng cắt độc hại từ 0.3 sang 0.7 làm số prompt bị gắn nhãn giảm từ 35.62% xuống 12.4%; trên một bộ phát hiện lừa đảo, nó đánh đổi 15 báo động giả và 18 vụ lừa đảo bị bỏ sót lấy 2 và 36. Không ngưỡng nào xóa bỏ được sự đánh đổi, nên hãy phơi bày lựa chọn đó cho thể chế thay vì chôn nó trong một hằng số.
- Thiết kế cho sự thất bại âm thầm. Những thất bại gây tổn hại ở đây không phải đầu ra độc hại mà là những gia sư trả lời đúng và làm xói mòn việc học, hoặc từ chối một cách đồng đều và củng cố sự bất bình đẳng.

**Đối với nhà nghiên cứu và kiểm toán viên**

- Báo cáo các đánh giá rào chắn an toàn đối chiếu với kết quả không có trợ giúp; một rào chắn giữ được trong phiên trong khi để việc học phẳng lì là một thành công một phần mà các con số thực hành sẽ trình bày sai.
- Kiểm toán tính công bằng trong các mẫu từ chối và hỗ trợ, vì một rào chắn được áp dụng đồng đều vẫn có thể phân phối lợi ích không đồng đều.
- Báo cáo ngưỡng phân loại đã dùng cùng với bất kỳ khẳng định an toàn nào, vì tỷ lệ tổn hại được báo cáo không so sánh được giữa các ngưỡng khác nhau.

## Những hiểu lầm phổ biến

**"Rào chắn an toàn là một bộ lọc bạn gắn vào mô hình."** Rào chắn an toàn là một tập hợp kiểm soát nhiều lớp trải khắp thiết kế prompt, neo tri thức, định hình phần thưởng, QA khi triển khai và kiểm toán thường xuyên, và các lớp này không thể thay thế cho nhau. Một bộ lọc nội dung nằm ở đầu ra; mẫu "gợi ý thay vì đáp án" nằm trong prompt và định hình điều hệ thống sẵn lòng làm ngay từ đầu. Trong thử nghiệm ngẫu nhiên có đối chứng thực địa, phiên bản có rào chắn xóa bỏ được [[ai-misuse-learning-harm|tổn hại cho việc học]] mà phiên bản không có rào chắn tạo ra, và đó là một thuộc tính của thiết kế tương tác chứ không phải của bộ lọc.

**"Nếu mô hình không tạo ra nội dung có hại thì hệ thống an toàn cho người học."** Tác hại thường âm thầm. Những thất bại dạy kèm gây tổn hại nhiều nhất không phải đầu ra độc hại mà là những gia sư trả lời đúng và làm xói mòn việc học, hoặc từ chối một cách đồng đều và củng cố sự bất bình đẳng — những thất bại mà một phép sàng lọc độc hại về mặt cấu trúc không nhìn thấy, vì không có gì trong đó là xúc phạm. Vượt qua một bài kiểm toán nội dung là một điều kiện cần nhưng lại được báo cáo như thể đã đủ.

**"Ngưỡng của rào chắn an toàn là những lựa chọn kỹ thuật để tinh chỉnh."** Một ngưỡng là một quyết định chính sách có chi phí phân phối. Chuyển ngưỡng cắt độc hại từ 0.3 sang 0.7 làm số prompt bị gắn nhãn giảm từ **35.62% xuống 12.4%**; trên một bộ phát hiện lừa đảo, nó đánh đổi **15 báo động giả và 18 vụ lừa đảo bị bỏ sót lấy 2 và 36**. Không ngưỡng nào xóa bỏ được sự đánh đổi — nó chỉ quyết định thể chế ưa loại lỗi nào, và quyết định đó thuộc về thể chế chứ không thuộc về một hằng số mặc định.

**"Kiểm toán tính công bằng là một mối quan tâm tách biệt với tính đầy đủ của rào chắn an toàn."** Các mẫu từ chối và hỗ trợ phân phối lợi ích không đồng đều ngay cả khi được áp dụng đồng đều, và một tỷ lệ tổn hại trung bình che giấu việc học sinh nào phải gánh chịu nó. Kiểm toán phải là một phần của đặc tả rào chắn an toàn, không phải một nghiên cứu được đặt hàng sau đó.
