---
title: "Lý thuyết hoạt động (Activity Theory)"
created: "2026-11-30T10:37:34-05:00"
updated: "2026-11-30T10:37:34-05:00"
type: concept
foundations: [teacher-role]
pedagogy: [activity-theory-aied, learning-theories, sociocultural-learning]
technology: [generative-ai, learning-analytics]
audience: [instructors]
level: [higher ed, k 12]
confidence: high
connected_concepts: [sociocultural-learning, learning-theories, distributed-cognition, situated-learning, agency, teacher-role, learning-analytics, generative-ai, technology-acceptance-model]
connected_articles: [jiang-genai-activity-theory-disciplines-2026, genai-runaway-object-math-higher-ed, raffaghelli-situated-ai-ethics-2026, activity-theory-teachers-adoption-ai-sem-2026, lee-anson-k12-teachers-ai-activity-theory, ai-disruption-engineering-education-chat-2026, activity-theory-teacher-pd-ai-agent-design-2026, chat-anchored-learning-analytics-ai-literacy-2026, llm-family-education-activity-theory-2026, generative-ai-mediational-agent-sociocultural-2026, mensah-genai-licensure-exam-prep-ghana-2026, gedera-reshaping-business-education-activity-theory-2026]
translation_of: "concepts/activity-theory-aied"
source_updated: "2026-11-23T11:40:00-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Lý thuyết hoạt động** (Cultural-Historical Activity Theory, CHAT) — một khuôn khổ theo truyền thống Vygotsky, phân tích việc học và lao động như những *hệ thống hoạt động tập thể, hướng đối tượng, được trung gian hóa bởi công cụ*, bao gồm chủ thể, đối tượng, công cụ/các hiện vật trung gian hóa, cộng đồng, quy tắc và phân công lao động. Trong [[ai-education|AI trong giáo dục]], lý thuyết hoạt động được dùng cả như một **lăng kính phân tích** (để hiểu AI tái định hình các hệ thống hoạt động của việc dạy, việc học và nghiên cứu ra sao) và như một **công cụ thiết kế** (để chẩn đoán những mâu thuẫn mang tính hệ thống và thiết kế lại các can thiệp). Nó định khung các hệ thống AI — kể cả [[generative-ai|AI sinh tạo]] — như những *hiện vật trung gian hóa* tái cấu hình phân công lao động, quy tắc và cộng đồng của hoạt động giáo dục, theo cả chiều tốt lẫn chiều xấu.

## Những câu hỏi cần cân nhắc

- Lý thuyết hoạt động không xem việc học là nhận thức của cá nhân mà là một hệ thống tập thể gồm chủ thể, công cụ, quy tắc, cộng đồng và phân công lao động. Nếu bạn đưa một công cụ AI mới vào lớp học, bạn kỳ vọng điều gì trong số đó sẽ thay đổi — và điều gì sẽ vẫn ngoan cố giữ nguyên?
- Một ý tưởng then chốt là những mâu thuẫn bên trong một hệ thống hoạt động chính là động lực của phát triển, không phải những lỗi cần loại bỏ. Bạn có nghĩ ra một căng thẳng trong công việc hay việc học của chính mình đã thực sự thúc đẩy bạn thay đổi cách làm không?
- Lý thuyết hoạt động định khung lại việc một [[teacher-role|giáo viên]] tiếp nhận AI như một thuộc tính của toàn bộ hệ thống — chuẩn mực, quy tắc, phân bổ khối lượng công việc — thay vì chỉ là thái độ của cá nhân. Những lý do hệ thống nào có thể giải thích vì sao một giáo viên có năng lực lại kháng cự một công cụ AI thực sự tốt?
- Khi AI đảm nhận các nhiệm vụ, nó tái cấu hình ai làm gì, dịch chuyển phân công lao động giữa học sinh, giáo viên và công cụ. Công việc nhận thức nào trong bối cảnh của chính bạn đã âm thầm chuyển từ con người sang máy móc — và ai đã nhận ra điều đó?
- Bởi mỗi ngành học vận hành như một hệ thống hoạt động riêng của nó, cùng một công cụ AI có thể tạo ra những kết quả khác nhau giữa các môn. Vì sao một công cụ làm thay đổi lớp học viết văn lại hầu như không thay đổi lớp học toán, hoặc ngược lại?
- Lý thuyết hoạt động được dùng cả để phân tích cách AI tái định hình việc dạy và để thiết kế những can thiệp xử lý các căng thẳng mà nó phơi ra. Việc nhìn thực hành dạy hoặc học của chính bạn như một hệ thống hoạt động có thể thay đổi cách bạn chẩn đoán một vấn đề như thế nào?

## Giới thiệu

## Khái niệm

Lý thuyết hoạt động bắt nguồn từ tâm lý học văn hóa-lịch sử của Vygotsky và Leontiev (với sự phát triển về sau của Engeström) và là một nhánh trung tâm của truyền thống [[sociocultural-learning|văn hóa-xã hội]] rộng hơn. Khẳng định cốt lõi của nó là hoạt động của con người không thể quy giản về nhận thức của cá nhân hay việc dùng công cụ một cách tách rời; nó là một **hệ thống tập thể, hướng đối tượng, được trung gian hóa bởi công cụ**. Mô hình kinh điển của Engeström về một hệ thống hoạt động gồm sáu yếu tố tương tác với nhau:

- **Chủ thể** — cá nhân hoặc nhóm mà quyền chủ động của họ là điểm nhìn của phân tích (ví dụ: một học sinh, một giáo viên, một khoa).
- **Đối tượng** — động cơ hay mục tiêu mà hoạt động hướng tới; "nguyên liệu thô" mà hoạt động biến đổi.
- **Công cụ / hiện vật trung gian hóa** — các phương tiện, công nghệ, dấu hiệu và ngôn ngữ qua đó chủ thể tác động lên đối tượng.
- **Cộng đồng** — nhóm chia sẻ đối tượng và tạo nên bối cảnh xã hội của hoạt động.
- **Quy tắc** — những chuẩn mực [[social-norms-ai-use|ngầm]] và hiển ngôn, các quy ước và quy định điều chỉnh hoạt động.
- **Phân công lao động** — cách các nhiệm vụ, quyền lực và trách nhiệm được phân bổ trong cộng đồng.

Một đặc trưng mang tính định nghĩa là **mâu thuẫn**: các hệ thống hoạt động chứa những căng thẳng cấu trúc tích lũy theo lịch sử (bên trong một yếu tố, giữa các yếu tố, hoặc giữa một yếu tố/công cụ cũ với một yếu tố/công cụ mới được đưa vào). Mâu thuẫn không phải là lỗi cần loại bỏ mà là *động lực của phát triển* — khi bị làm trầm trọng thêm, chúng thúc đẩy người tham gia chất vấn và lệch khỏi những chuẩn mực đã được thiết lập, mở đường cho sự chuyển hóa mở rộng (Engeström, 2001).

Vị trí của công cụ là chỗ mà AI sinh tạo gây căng thẳng nhất. Một bài tiểu luận văn hóa-xã hội năm 2026 lập luận rằng một [[llm|LLM]] vừa trung gian hóa hoạt động vừa tạo ra những đóng góp tùy cảnh làm định hình lại quỹ đạo của hoạt động đó, cho nên gọi nó là công cụ thì hạ thấp ảnh hưởng của nó, trong khi gọi nó là cộng sự thì gán cho nó tính chủ ý, trách nhiệm giải trình và tư cách thành viên cộng đồng mà nó không có ([[generative-ai-mediational-agent-sociocultural-2026|Warschauer, Tate và Ritchie, 2026]]). *Tác nhân trung gian hóa* của họ nằm ở vị trí của công cụ mà không giữ bất kỳ vị trí nào trong cộng đồng, nghĩa là phân công lao động phải được phân tích quanh các đóng góp chứ không chỉ quanh các phương tiện.

## Vì sao lý thuyết hoạt động quan trọng với AI trong giáo dục

AI đưa những **công cụ/hiện vật trung gian hóa** mới vào các hệ thống hoạt động giáo dục sẵn có, tạo ra cả cơ hội lẫn mâu thuẫn. Lý thuyết hoạt động cho nghiên cứu AIED một từ vựng và một phương pháp để phân tích những thay đổi này:

- **AI như một hiện vật trung gian hóa tái cấu hình phân công lao động.** Các hệ thống AI không chỉ truyền tải thông tin; chúng đảm nhận nhiệm vụ, thay đổi ai làm gì, và tái phân bổ công việc nhận thức giữa con người với máy móc. Các nghiên cứu dùng lý thuyết hoạt động để xem xét AI dịch chuyển phân công lao động giữa học sinh, giáo viên và công cụ như thế nào — ví dụ trong viết cộng tác hay dạy kèm — và điều đó có nghĩa gì đối với [[agency|quyền chủ động của con người]].
- **Lao động được tái phân bổ nhanh hơn tốc độ thay đổi của quy tắc.** Một [[meta-analysis-systematic-review|tổng quan phạm vi]] 53 nghiên cứu HCI về LLM trong giáo dục gia đình phát hiện các hệ thống tạo ra tài liệu, cấu trúc hội thoại, diễn giải ngữ cảnh và kết nối các gia đình với tri thức bên ngoài, trong khi [[parents-and-families|cha mẹ]] vẫn giữ việc duyệt lại, thích ứng và quyết định; công việc kiểm chứng và sửa chữa không được ghi nhận ([[llm-family-education-activity-theory-2026|Luo và cộng sự, 2026]]). Các quy tắc điều chỉnh sự tham gia phần lớn được dự liệu trước hơn là được ban hành, đúng kiểu lệch pha giữa một công cụ mới và một bộ quy tắc không đổi mà khuôn khổ này dự đoán.
- **Phân tích việc giáo viên tiếp nhận AI và [[educational-development|phát triển chuyên môn]].** Lý thuyết hoạt động định khung lại việc giáo viên tiếp nhận AI như một thuộc tính của toàn bộ hệ thống hoạt động (chuẩn mực cộng đồng, quy tắc, phân công lao động, kỳ vọng [[governance|thể chế]]) thay vì chỉ là thái độ của cá nhân. Công trình [[quantitative-research|định lượng]] [[activity-theory-teachers-adoption-ai-sem-2026|mô hình hóa sáu thành phần của lý thuyết hoạt động như những cấu trúc đo lường được]] để dự báo ý định tiếp nhận AI của giáo viên; công trình [[qualitative-research|định tính]] [[lee-anson-k12-teachers-ai-activity-theory|ghi nhận sáu sắc thái cảm xúc của giáo viên]] (không phù hợp, phi cá nhân, chưa hoàn hảo, bất định, hỗ trợ, không thể tránh khỏi); và công trình can thiệp [[activity-theory-teacher-pd-ai-agent-design-2026|dùng CHAT để chẩn đoán và thiết kế lại]] hoạt động phát triển chuyên môn cho giáo viên, coi sự rút lui khỏi tham gia là một phản ứng hợp lý trước những hệ thống làm thất bại các nhu cầu của người học.
- **Thay đổi chuẩn mực và gián đoạn hệ thống.** Bởi AI đưa một công cụ mới vào hệ thống hoạt động, nó tạo ra những mâu thuẫn với các quy tắc và chuẩn mực sẵn có. Các nghiên cứu về việc sinh viên dùng GenAI [[ai-disruption-engineering-education-chat-2026|cho thấy những quy tắc ngầm mới xuất hiện]] khi sinh viên thích ứng — chuyển hóa các chuẩn mực quanh tính tự định hướng, mục tiêu học tập, vai trò của giáo viên và [[ethics|đạo đức]].
- **Neo [[learning-analytics|phân tích học tập]] và đo lường.** Lý thuyết hoạt động có thể làm nền cho việc *thiết kế* các phân tích bằng cách ánh xạ các chiều đo lường lên các yếu tố của hệ thống hoạt động. Một đường ống phân tích neo trong CHAT [[chat-anchored-learning-analytics-ai-literacy-2026|ánh xạ sự tham gia theo thời gian, chất lượng diễn ngôn và độ tinh tế của khái niệm lên các yếu tố CHAT]] để phát hiện sớm tình trạng tham gia có nguy cơ ở những lớp thảo luận quy mô nhỏ.
- **Tính ngành học và sự khác biệt giữa các bối cảnh.** Bởi các hệ thống hoạt động được định vị về mặt lịch sử và văn hóa, lý thuyết hoạt động giải thích vì sao cùng một công cụ AI lại tạo ra những kết quả khác nhau giữa các ngành và các bối cảnh — mỗi ngành vận hành như một hệ thống hoạt động với quy tắc, cộng đồng và phân công lao động riêng [[jiang-genai-activity-theory-disciplines-2026|(ví dụ, những khác biệt trong việc sinh viên đại học dùng và công bố việc dùng GenAI giữa các lĩnh vực học thuật)]].
- **Một công cụ, hai hệ thống hoạt động, mức thâm nhập không đều.** Trong số mười giảng viên toán được phân tích qua CHAT, GenAI vẫn là một công cụ ngoại vi trong hệ thống hoạt động nghiên cứu, trong khi nó tái định hình vai trò của người thầy theo hướng trung gian hóa [[critical-thinking|lý luận phản biện]] trong giảng dạy, với việc tiếp nhận lan truyền qua sinh viên sử dụng và các mạng lưới đồng nghiệp thay vì qua chính sách [[governance|thể chế]] ([[genai-runaway-object-math-higher-ed|Bakogianni và cộng sự, 2026]]).

## Lý thuyết hoạt động và các khuôn khổ liên quan

Lý thuyết hoạt động nằm trong gia đình [[sociocultural-learning|văn hóa-xã hội]] và thường được ghép cặp, hoặc đối chiếu, với các khuôn khổ khác: **[[distributed-cognition|nhận thức phân tán]]** và **[[situated-learning|học tập định cảnh]]** chia sẻ với nó sự nhấn mạnh vào bối cảnh và trung gian hóa; **[[community-of-inquiry|cộng đồng tìm tòi]]** và **các cộng đồng thực hành** chia sẻ định hướng tập thể của nó; còn các mô hình **chấp nhận công nghệ** (ví dụ [[technology-acceptance-model|TAM]]) đưa ra một cách giải thích đối lập, thiên về niềm tin cá nhân, mà lý thuyết hoạt động phê phán vì đã làm phẳng các chiều tập thể và cấu trúc. Trong nghiên cứu AIED, lý thuyết hoạt động thường được kết hợp với các lý thuyết khác — ví dụ ghép với [[self-determination-theory|Lý thuyết Tự quyết]] trong thiết kế can thiệp phát triển chuyên môn cho giáo viên, hoặc với lý thuyết hệ sinh thái trong các khuôn khổ đạo đức AI định cảnh [[raffaghelli-situated-ai-ethics-2026|(Raffaghelli và cộng sự, 2026)]].

Lý thuyết hoạt động là một trong những truyền thống hệ thống mà [[learning-environments-as-systems|môi trường học tập như những hệ thống]] dựa vào. Hệ thống hoạt động của nó — chủ thể, đối tượng, công cụ, cộng đồng, quy tắc, phân công lao động — là mô hình các-bộ-phận-và-tương-tác được đặc tả đầy đủ nhất, và sự khẳng định rằng mâu thuẫn dẫn dắt phát triển khiến nó trở thành một công cụ chẩn đoán, chứ không chỉ là một mô tả.

## Các chủ đề nghiên cứu chính

- **Cách AI tái phân bổ phân công lao động** trong các hệ thống hoạt động dạy, học và nghiên cứu.
- **Những mâu thuẫn mang tính hệ thống** như động lực của thay đổi chuẩn mực và sự chuyển hóa mở rộng trong giáo dục có AI tăng cường.
- **Việc giáo viên tiếp nhận AI và phát triển chuyên môn** như những hiện tượng của hệ thống hoạt động (chứ không chỉ của cá nhân).
- **Sự khác biệt giữa các ngành và giữa các nền văn hóa** trong việc dùng AI, được giải thích bằng những khác biệt giữa các hệ thống hoạt động.
- **Phân tích học tập neo trong lý thuyết**, đặt nền đo lường vào các yếu tố của hệ thống hoạt động.
- **Đối tượng của hoạt động có AI trung gian** — liệu đối tượng của việc học có dịch chuyển từ thành thạo sang đầu ra, và điều đó có nghĩa gì đối với [[learning-gains|kết quả học tập]].

## Hàm ý thực tiễn

Với các nhà thiết kế và nhà giáo dục, lý thuyết hoạt động khuyên nhìn xa hơn bản thân công cụ AI để tới toàn bộ hệ thống hoạt động mà nó bước vào: các quy tắc điều chỉnh việc dùng được chấp nhận, cộng đồng và những chuẩn mực của nó, phân công lao động giữa con người và máy móc, và đối tượng/động cơ của hoạt động. Việc tích hợp AI bền vững đòi hỏi *thiết kế lại hệ thống* — xử lý các mâu thuẫn, cập nhật chuẩn mực và tái cân bằng các vai trò — chứ không chỉ cung cấp những công cụ tốt hơn hay đào tạo cá nhân. Với các nhà nghiên cứu, lý thuyết hoạt động cung cấp một đơn vị phân tích chặt chẽ (hệ thống hoạt động, không phải cá nhân) và một phương pháp (can thiệp [[formative-assessment|đánh giá quá trình]], phân tích mâu thuẫn) để nghiên cứu và định hình vai trò của AI trong giáo dục.

## Những hiểu lầm phổ biến

**"Việc giáo viên tiếp nhận AI là một vấn đề thái độ cá nhân."** Lý thuyết hoạt động định khung lại nó như một thuộc tính của toàn bộ hệ thống hoạt động — chủ thể, công cụ, quy tắc, cộng đồng và phân công lao động — cho nên sự kháng cự thường là một phản ứng hợp lý trước một hệ thống chưa hề thay đổi. Một giáo viên từ chối một công cụ làm tăng thêm việc, phân bổ lại sự chú ý của họ một cách bất lợi, hoặc xung đột với chuẩn mực của khoa là người đang đọc đúng hệ thống; các khảo sát thái độ sẽ ghi nhận điều đó như một khuynh hướng và bỏ lỡ nguyên nhân.

**"Chỉ cần thay đổi niềm tin của giáo viên thì thực hành sẽ theo."** Đơn vị của thay đổi lớn hơn con người. Những can thiệp làm thay đổi chuẩn mực, phân bổ khối lượng công việc và các quy tắc chia sẻ thay đổi thực hành một cách đáng tin cậy hơn những can thiệp nhắm vào niềm tin cá nhân, bởi đối tượng của hoạt động được tạo ra một cách tập thể. Điều này cũng giải thích vì sao những người tiếp nhận nhiệt tình ở cấp cá nhân lại quay về nếp cũ khi khoa của họ không cùng bước.

**"Lý thuyết hoạt động là một lăng kính mô tả, không có hệ quả thiết kế."** Nó hướng thiết kế vào những mâu thuẫn giữa các yếu tố của hệ thống — công cụ xung đột với quy tắc, phân công lao động xung đột với đối tượng — và đó chính là nơi thay đổi thực sự được tạo ra. Một lăng kính định vị được các mâu thuẫn là đang cho bạn một chỗ để can thiệp, chứ không chỉ một từ vựng.
