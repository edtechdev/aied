---
title: "Công nghệ (Technologies)"
created: "2026-11-30T10:37:34-05:00"
updated: "2026-12-12T18:02:37-05:00"
type: concept
foundations: [agentic-ai]
technology: [ai-technologies, educational-nlp, educational-robotics, generative-ai, knowledge-graph, llm, multimodal, prompt-engineering, rag, reinforcement-learning, simulation]
confidence: high
translation_of: "concepts/ai-technologies"
source_updated: "2026-12-11T21:48:23-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [llm, generative-ai, multimodal, reinforcement-learning, educational-nlp, knowledge-graph, simulation, educational-robotics, agentic-ai, prompt-engineering, vibe-coding, rag, llm-training-and-fine-tuning, ai-ed-evaluation, benchmark, pedagogy, learning-theories, ai-literacy, adaptive-learning, personalized-learning]
connected_articles: [beyond-chatgpt-stem-ai-tool-mapping-2026, agentic-ai-education-scoping-review, genai-meta-analysis-programming-learning, cstutorbench-slm-tutors, educational-llm-alignment, eduguard-safe-rag-llm-tutor, hazra-safetutors-pedagogical-safety-2026, elbench-education-llm-benchmark-2026, teachy-mini-generative-social-robot-higher-ed-2026, benzion-ai-physics-simulations-virtual-lab, jaksic-engaging-high-school-teachers-ai-2025]
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Công nghệ** — các mô hình, kiến trúc và phương pháp tạo nên các hệ thống AI trong giáo dục, đồng thời là khái niệm bao trùm cho tầng kỹ thuật. Ở nơi [[pedagogy|sư phạm]] và [[learning-theories|lý thuyết học tập]] quan tâm đến *việc dạy và học diễn ra như thế nào*, và [[ai-ed-evaluation|đánh giá AI trong giáo dục]] quan tâm đến *liệu AI có hiệu quả không*, thì nhánh *kỹ thuật* bao gồm các hệ thống AI ([[llm|mô hình ngôn ngữ lớn]], [[generative-ai|AI sinh tạo]], [[multimodal|mô hình đa phương thức]], [[educational-robotics|robot]]) và các kỹ thuật dùng để xây dựng, kiểm soát và triển khai chúng ([[prompt-engineering|kỹ thuật đặt prompt]], [[rag|sinh tạo có tăng cường truy xuất]], [[reinforcement-learning|học tăng cường]], [[educational-nlp|Xử lý ngôn ngữ tự nhiên trong giáo dục]], [[knowledge-graph|đồ thị tri thức]], [[agentic-ai|điều phối tác tử]]).

## Những câu hỏi cần cân nhắc

- Dạy tốt không đòi hỏi phải xây dựng một LLM, nhưng những lựa chọn về mô hình và truy xuất bên dưới một công cụ AI vẫn quyết định công cụ đó có thể làm gì trong lớp học của bạn. Hãy nêu một cách mà công nghệ nền tảng của một công cụ AI có thể âm thầm thay đổi cách học sinh của bạn học, ngay cả khi bạn không bao giờ nhìn thấy mã nguồn?
- Một giả định phổ biến là mô hình chính là toàn bộ câu chuyện — nhưng các kỹ thuật như sinh tạo có tăng cường truy xuất (RAG) và kỹ thuật đặt prompt tồn tại chính là để kiểm soát và neo đầu ra của LLM vào nguồn. Trước khi đọc tiếp, khi bạn yêu cầu AI 'chính xác hơn' hay 'dùng nguồn này', bạn nghĩ điều gì thực sự đang diễn ra bên dưới?
- RAG được mô tả là một kỹ thuật cốt lõi để giảm ảo giác và cải thiện an toàn. Vì sao bạn nghĩ việc truy xuất tri thức liên quan để 'neo' câu trả lời của AI lại quan trọng hơn với giáo dục so với, chẳng hạn, trò chuyện thông thường — và điều gì có thể sai nếu việc neo đó thất bại?
- Các lựa chọn kỹ thuật mang trong mình những giả định sư phạm: một gia sư được xây trên đặt prompt kiểu Socrates lập luận cùng người học, trong khi một mô hình tạo câu trả lời có thể chỉ trao lời giải. Bạn có nhớ một công cụ AI mình đã dùng mà dường như 'giả định' một triết lý dạy học cụ thể không — và điều đó có khớp với cách bạn thực sự muốn dạy hoặc học không?
- Ngoài độ chính xác thuần túy, các hệ thống AI nên được đánh giá về độ tin cậy, sư phạm và công bằng. Bạn nghi ngờ chỉ số tiêu đề nào mà hầu hết mọi người (kể cả nhiều nhà giáo dục) mặc định dùng khi đánh giá liệu một công cụ AI có 'hoạt động' không, và vì sao chỉ số đó có thể che giấu nhiều hơn là tiết lộ?
- AI tác tử được mô tả là đang chuyển AI 'từ một công cụ phản hồi prompt thành một cộng tác viên chủ động'. Một hệ thống tự khởi xướng và điều phối các quy trình nhiều bước có thể thay đổi điều gì ở trách nhiệm của bạn, với tư cách giảng viên hay người học — và ai chịu trách nhiệm giải trình về nó?

## Giới thiệu

[[ai-education|AI trong giáo dục]] vận hành trên một ngăn xếp kỹ thuật cụ thể, và việc hiểu nó quan trọng với [[teacher-role|nhà giáo dục]] và nhà nghiên cứu ngay cả khi họ không tự xây dựng hệ thống — bởi các lựa chọn kỹ thuật định hình điều AI có thể và không thể làm trong lớp học, những rủi ro nó mang theo, và cách đánh giá nó. Tầng kỹ thuật bao gồm các hệ thống AI, các kỹ thuật thích ứng và kiểm soát chúng, và cách nó kết nối với sư phạm, đánh giá và thẩm định.

**Thuật ngữ bao gồm những gì.** Trí tuệ nhân tạo chỉ cả một lĩnh vực và một lớp hệ thống: phần mềm thực hiện các nhiệm vụ gắn với nhận thức của con người — phân loại, dự báo, sinh tạo, ra quyết định — bằng cách học các mẫu thống kê từ dữ liệu thay vì tuân theo các quy tắc được viết cho từng trường hợp. Các từ này lồng vào nhau, và chính sự lồng nhau đó là điều người thực hành cần. Trí tuệ nhân tạo là cái ô bao trùm; [[machine-learning|học máy]] là tập con cải thiện từ dữ liệu; học sâu là học máy được xây trên các mạng nơ-ron nhiều tầng; [[generative-ai|AI sinh tạo]] là tập con tạo ra văn bản, hình ảnh, âm thanh hoặc mã; và [[llm|mô hình ngôn ngữ lớn]] là các thành viên tạo văn bản của tập con đó. Một khẳng định về "AI" trong lớp học hầu như luôn có nghĩa là một công cụ dựa trên LLM, trong khi trí tuệ nhân tạo tổng quát — những hệ thống ngang bằng hoặc vượt con người trên nhiều lĩnh vực — mô tả một giả thuyết mà nghiên cứu giáo dục hiện nay không kiểm nghiệm.

## Các hệ thống AI trong giáo dục

- **Mô hình ngôn ngữ lớn (LLM).** Xương sống tính toán của phần lớn [[ai-education|AIED]] hiện đại — [[llm|LLM]] tạo văn bản giống con người cho việc dạy kèm, đánh giá và sinh tạo nội dung, và là công nghệ được tham chiếu nhiều nhất trong lĩnh vực. [[llm-training-and-fine-tuning|Huấn luyện và tinh chỉnh]] thích ứng các LLM tổng quát cho mục đích giáo dục.
- **AI sinh tạo.** Phạm trù rộng hơn gồm các hệ thống tạo ra văn bản, mã, hình ảnh và nội dung khác — [[generative-ai|AI sinh tạo]] (chủ yếu được dẫn dắt bởi LLM) là công nghệ đằng sau làn sóng nghiên cứu [[ai-education|AIED]] hiện nay. Xem thêm [[multimodal|mô hình đa phương thức]] (văn bản, hình ảnh, âm thanh) và [[simulation|mô phỏng]].
- **Robot và các hệ thống [[embodied-learning|nhập thể]].** [[educational-robotics|Robot trong giáo dục]] thêm một hiện diện nhập thể và thường là [[community-of-inquiry|hiện diện xã hội]] — các bộ dụng cụ lập trình được cho [[computational-thinking|tư duy tính toán]] và robot hình người/xã hội cho việc dạy kèm, [[storytelling-in-education|kể chuyện]] và nhập vai. Robot học là một nhánh kỹ thuật riêng biệt chồng lấn với [[agentic-ai|AI tác tử]] và thiết kế [[human-in-the-loop-ai|con người trong vòng lặp]].
- **Môi trường mô phỏng và phòng thí nghiệm từ xa.** [[simulation|Mô phỏng]] và [[virtual-and-augmented-reality|môi trường nhập vai]] cung cấp phần thực hành mà nếu không sẽ đắt đỏ, nguy hiểm hoặc không sẵn có; [[virtual-labs|phòng thí nghiệm ảo và từ xa]] là trường hợp phòng thí nghiệm, nơi phần mềm phải tái tạo cả thiết bị lẫn lập luận mà thiết bị đó được dùng để dạy.
- **Các hệ thống dựa trên tri thức.** [[knowledge-graph|Đồ thị tri thức]] và [[educational-nlp|Xử lý ngôn ngữ tự nhiên trong giáo dục]] biểu diễn và xử lý tri thức miền, ngày càng được kết hợp với LLM để dạy kèm có neo nguồn và có thể giải thích.

Một phân loại dựa trên chức năng đi xa hơn vào [[educational-development|phát triển nghề nghiệp]] giáo viên so với một danh sách các kiến trúc mô hình. [[jaksic-engaging-high-school-teachers-ai-2025|Jaksic, Ansaf và Massey (2025)]] tổ chức một hội thảo một ngày cho chín giáo viên trung học quanh sáu họ ứng dụng AI — phân loại, nhận dạng, ghi nhớ, ra quyết định, tối ưu hóa và dự báo — mỗi họ gắn với một ứng dụng mà giáo viên đã dùng, từ lọc thư rác đến chấm điểm tín dụng. Giáo viên đến với quan điểm chia rẽ về việc AI có phải mối đe dọa không, với 40% nói là có và 40% chưa quyết, và mọi người tham gia đều báo cáo đã học được điều mới. Đơn vị tổ chức là điều hệ thống làm, thứ mà một giáo viên có thể nhận ra trong một công cụ lớp học mà không cần biết nó được huấn luyện thế nào.

## Các kỹ thuật và phương pháp

- **Kỹ thuật đặt prompt.** [[prompt-engineering|Kỹ thuật đặt prompt]] là cách nhà giáo dục và nhà phát triển định hình đầu ra của LLM — cơ chế chính qua đó việc ủy thác và kiểm soát được thực thi trong các tương tác với LLM.
- **Sinh tạo có tăng cường truy xuất (RAG).** [[rag|RAG]] neo đầu ra của LLM vào tri thức được truy xuất, giảm ảo giác và cải thiện độ chính xác — một kỹ thuật cốt lõi cho việc triển khai giáo dục [[pedagogical-safety|an toàn]].
- **Học tăng cường.** [[reinforcement-learning|Học tăng cường]] huấn luyện các tác tử tối ưu hóa hành vi theo thời gian, được dùng trong các [[adaptive-learning|hệ thống thích ứng]] và [[game-based-learning|học tập dựa trên trò chơi]].
- **Điều phối tác tử.** Các hệ thống [[agentic-ai|AI tác tử]] lập kế hoạch và thực thi các quy trình nhiều bước — thường điều phối nhiều tác tử chuyên biệt (xem [[agentic-ai|hệ đa tác tử]]) — và đang định hình lại AI từ một công cụ phản hồi prompt thành một cộng tác viên chủ động.
- **Ngăn xếp tác tử giáo dục tụt lại so với biên giới.** [[agentic-ai-education-scoping-review|Wang và cộng sự (2026)]] lập bản đồ 474 nghiên cứu và thấy các mô hình dòng GPT cùng LangChain chiếm ưu thế trong khi điều phối công cụ có quản trị, bộ nhớ bền vững và lập kế hoạch tầm xa hầu như vắng mặt — và chỉ 138 trên 474 (29%) dựa trên lý thuyết giáo dục.
- **Huấn luyện và thích ứng mô hình.** [[llm-training-and-fine-tuning|Huấn luyện và tinh chỉnh LLM]], [[educational-llm-alignment|căn chỉnh giáo dục]] và [[cstutorbench-slm-tutors|thích ứng mô hình ngôn ngữ nhỏ]] làm cho các mô hình tổng quát trở nên chuyên biệt cho giáo dục — dù bằng chứng đặt [[rag|truy xuất]] và [[prompt-engineering|đặt prompt]] trước việc huấn luyện trong thứ tự quyết định, vì một prompt được neo tốt rẻ hơn một mô hình được thích ứng.

## Tầng kỹ thuật kết nối với lĩnh vực như thế nào

Nhánh kỹ thuật không thể tách khỏi các chủ đề khác của lĩnh vực:

- **Sư phạm:** các lựa chọn kỹ thuật mang trong mình những giả định sư phạm — một [[intelligent-tutoring|gia sư]] được xây trên [[socratic-method|đặt prompt kiểu Socrates]] lập luận cùng người học, trong khi một mô hình tạo câu trả lời có thể mặc định trao thẳng lời giải (xem [[pedagogy|các phương pháp và chiến lược dạy học]]).
- **Đánh giá và thẩm định:** [[ai-ed-evaluation|đánh giá AI trong giáo dục]] và [[benchmark|điểm chuẩn]] xác định liệu các hệ thống AI có thực sự hiệu quả không; [[assessment|đánh giá]] và [[automated-assessment|đánh giá tự động]] dùng ngăn xếp kỹ thuật để chấm điểm và sinh tạo.
- **Sử dụng có trách nhiệm:** các kỹ thuật kỹ thuật là trung tâm của việc [[reducing-ai-misuse|giảm lạm dụng AI]] — neo nguồn bằng [[rag|RAG]], [[guardrails|rào chắn]], [[scaffolding|giàn giáo]] bằng [[prompt-engineering|kỹ thuật đặt prompt]], và [[human-in-the-loop-ai|giám sát của con người]] định hình liệu AI hỗ trợ hay làm xói mòn việc học ([[cognitive-offloading|giảm tải nhận thức]], [[hallucination-risk|rủi ro ảo giác]]).

**Sự chú ý nghiên cứu tập trung vào một lát cắt hẹp của hệ sinh thái công cụ.** Lập bản đồ 85 công cụ AI đối chiếu với tài liệu STEM và kỹ thuật, [[beyond-chatgpt-stem-ai-tool-mapping-2026|Terkowsky và cộng sự (2026)]] thấy chỉ 36 công cụ hiện diện trong nghiên cứu ở bất kỳ mức nào và [[conversational-ai|AI hội thoại]]/LLM chiếm 73.7% của 927 kết nối bài báo–công cụ, với 23 ấn phẩm trong một bối cảnh phòng thí nghiệm đã được thiết lập.

## Hàm ý cho AI trong giáo dục

- **Năng lực kỹ thuật hỗ trợ sử dụng có phê phán:** hiểu các mô hình và kỹ thuật nền tảng giúp nhà giáo dục và người học dùng AI tốt và đánh giá nó một cách phê phán (xem [[ai-literacy|Năng lực AI]]).
- **Chọn công nghệ theo ý định sư phạm:** hệ thống và kỹ thuật AI nên theo [[pedagogy|chiến lược dạy học]], không phải ngược lại.
- **Đánh giá tầng kỹ thuật:** nghiên cứu [[ai-ed-evaluation|đánh giá AI trong giáo dục]] và [[benchmark|điểm chuẩn]] thẩm định các hệ thống AI về độ tin cậy, sư phạm và [[equity-in-ai-education|công bằng]], không chỉ độ chính xác tiêu đề.
- **Robot và tác tử là phần của ngăn xếp:** các hệ thống [[educational-robotics|nhập thể]] và [[agentic-ai|tác tử]] mở rộng kho kỹ thuật ra ngoài văn bản — và mang theo những cân nhắc riêng về thiết kế và an toàn.

## Những hiểu lầm phổ biến

**"Mô hình là toàn bộ câu chuyện."** Các kỹ thuật như sinh tạo có tăng cường truy xuất và kỹ thuật đặt prompt tồn tại chính là để kiểm soát và neo đầu ra của LLM, và kiến trúc quanh mô hình thường quyết định liệu nó có dùng được trong lớp học hay không. Hai hệ thống trên cùng một mô hình có thể khác nhau hoàn toàn về độ tin cậy vì những gì bao quanh nó.

**"Độ chín kỹ thuật của lĩnh vực đã được xác lập."** Bản đồ còn mỏng ở đúng những chỗ quan trọng: trên **474 nghiên cứu**, các mô hình dòng GPT và LangChain chiếm ưu thế trong khi **điều phối công cụ có quản trị, bộ nhớ bền vững và lập kế hoạch tầm xa hầu như vắng mặt**, và chỉ **138 trên 474 (29%)** dựa trên lý thuyết giáo dục. Ngăn xếp đang được dùng hẹp hơn nhiều so với ngăn xếp mà lĩnh vực cần.

**"Các lựa chọn kỹ thuật là việc của chuyên gia công nghệ, không phải của nhà giáo dục."** Bạn có thể là một nhà giáo dục xuất sắc mà không biết xây một LLM, và các lựa chọn kỹ thuật của bạn vẫn định hình điều AI có thể và không thể làm trong lớp học của bạn. Việc một hệ thống có neo câu trả lời vào tài liệu khóa học hay không là một quyết định có hệ quả sư phạm mà ai đó phải đưa ra.

**"Một mô hình mạnh hơn sẽ giải quyết các khoảng trống của lĩnh vực."** Điều phối, bộ nhớ và lập kế hoạch tầm xa là những vấn đề kiến trúc chứ không phải năng lực — sự vắng mặt được ghi nhận là của các hệ thống tự quản trị việc dùng công cụ của mình theo thời gian, điều mà một mô hình tốt hơn không tự cung cấp.
