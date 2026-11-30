---
title: "Dạy kèm cảm xúc (Affective Tutoring)"
created: "2026-11-30T10:37:34-05:00"
updated: "2026-11-30T10:37:34-05:00"
type: concept
foundations: [ai-literacy]
pedagogy: [scaffolding]
technology: [adaptive-learning, affective-computing, generative-ai, intelligent-tutoring, llm]
audience: [learners]
level: [k 12, higher ed]
confidence: medium
translation_of: "concepts/affective-tutoring"
source_updated: "2026-11-17T11:05:00-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [llm-training-and-fine-tuning, intelligent-tutoring, personalized-learning, adaptive-learning, student-modeling, metacognition, self-regulated-learning, collaborative-learning, human-in-the-loop-ai, knowledge-tracing, socratic-method]
connected_articles: [ecnuclaw-k12-personalized-companion, epistemic-emotions-collaborative-problem-solving, kar-mathbuddy-affective-math-tutoring-2025, shastry-gray-empathy-offloading-2026]
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> Việc tích hợp nhận thức cảm xúc vào các hệ thống [[intelligent-tutoring|dạy kèm bằng AI]] có thể mang lại những lợi ích [[pedagogy|sư phạm]] đo lường được, nhưng chính sự tinh vi [[affective-computing|tình cảm]] đó lại có nguy cơ khuếch đại tổn hại nếu quyền chủ động của người học bị bào mòn bởi một thứ tự động hóa trông như thể đồng cảm.([[kar-mathbuddy-affective-math-tutoring-2025|Kar và cộng sự (2025)]])([[favero-critical-ai-tutors-empower-enslave-2025|Favero và cộng sự, 2025]])

## Những câu hỏi cần cân nhắc

- Một gia sư cảm xúc biết cảm nhận và phản hồi cảm xúc của bạn có thể cải thiện kết quả học tập — một nghiên cứu đạt mức thắng cao hơn +23 điểm so với một gia sư không có yếu tố cảm xúc. Nhưng sự nhạy cảm cảm xúc đó có thể khiến quyền chủ động của chính người học phải trả giá gì?
- Sự đồng cảm nơi một gia sư có thể tạo cảm giác được nâng đỡ, nhưng cũng có thể sinh ra sự phụ thuộc cận xã hội hoặc che khuất tình trạng rút lui [[metacognition|siêu nhận thức]]. Làm sao bạn phân biệt được cảm giác được một cỗ máy thấu hiểu đang giúp bạn học hay đang khiến bạn lệ thuộc vào nó?
- Sự dạy kèm quá mức nâng đỡ có thể triệt tiêu nỗi bực bội vốn thúc đẩy [[desirable-difficulties|sự vất vả có ích]]. Khi nào sự thoải mái về cảm xúc giúp ích cho việc học, và khi nào nó làm chập mạch việc học?
- Việc giám sát khuôn mặt cho thấy dấu hiệu chú ý nhưng đặt ra những lo ngại thực sự về quyền riêng tư. Bạn muốn được biết những gì trước khi một gia sư theo dõi nét mặt của bạn trong lúc bạn học?
- Các nguyên tắc thiết kế cho rằng dữ liệu tình cảm nên cung cấp thông tin chứ không thay thế quyền tự chủ của người học — bạn nên kiểm soát điều mình tiết lộ và biết khi nào cảm xúc của mình đang bị suy đoán. Bạn sẽ cảm thấy thế nào nếu một gia sư lặng lẽ thay đổi chiến lược dựa trên tâm trạng được phát hiện của bạn?
- Học sinh có thể quy sự hỗ trợ cảm xúc của một gia sư AI cho một mối quan hệ thật, từ đó củng cố sự lệ thuộc vào nó. Đâu là khác biệt giữa một gia sư thực sự quan tâm và một gia sư được thiết kế để trông như đang quan tâm?

## Giới thiệu

Dạy kèm cảm xúc là nửa sư phạm của [[affective-computing|điện toán tình cảm]]: một khi hệ thống đã có một cách đọc nào đó về trạng thái cảm xúc của người học, nó nên làm gì với cách đọc ấy? Câu hỏi thiết kế không phải là làm sao phát hiện sự bực bội mà là thay đổi điều gì khi bạn tin rằng mình đã phát hiện ra nó — nhịp độ, mức độ gợi ý, giọng điệu phản hồi, hay có nên dừng lại và xử lý chính cảm xúc đó hay không. Lớp quyết định chính là đối tượng bàn đến: những chiến lược mà các hệ thống dạy kèm ánh xạ tình cảm vào, bằng chứng cho thấy chúng có ích, và những lý do chúng có thể phản tác dụng. Đây không phải bàn về sự đồng cảm của chính người học, vốn là một kết quả khác với một cơ sở bằng chứng khác ([[empathy|sự đồng cảm]]), cũng không phải về cách tình cảm được cảm nhận ([[sensor-and-gaze-analytics|phân tích cảm biến và ánh nhìn]]).

Ví dụ được triển khai rõ ràng nhất là MathBuddy, hệ thống mô hình hóa tình cảm của học sinh từ hai phương thức:

- **Văn bản hội thoại** — các dấu hiệu ngữ nghĩa của bực bội, bối rối, tự tin
- **Nét mặt** — ghi hình video thời gian thực trạng thái cảm xúc

Cảm xúc được tổng hợp từ cả hai phương thức và ánh xạ tới các chiến lược sư phạm phù hợp trước khi [[prompt-engineering|đặt prompt]] cho gia sư [[llm|LLM]], tạo ra các phản hồi có nhận biết cảm xúc.

**Kết quả:**
- Cải thiện **tỷ lệ thắng +23 điểm** so với đường cơ sở không có yếu tố cảm xúc
- Tăng **+3 điểm điểm số DAMR** ở mức tổng thể
- Được đánh giá trên **tám chiều sư phạm** cùng các nghiên cứu người dùng

Các tác giả đọc mức tăng này như sự ủng hộ cho một giả thuyết lâu đời trong tâm lý học giáo dục: trạng thái cảm xúc định hình việc học, và việc tính đến nó cải thiện kết quả dạy kèm.

MathBuddy là một hệ thống, không phải định nghĩa của hướng tiếp cận này, và các mục dưới đây khái quát hóa từ nó. Về những gì các tín hiệu nền tảng có thể và không thể đo được, xem [[sensor-and-gaze-analytics|phân tích cảm biến và ánh nhìn]].

## Nguy cơ: sự đồng cảm như một cái bẫy

Favero và cộng sự (2025) cảnh báo rằng sự [[student-engagement|tham gia]] về mặt cảm xúc với các gia sư AI mang những rủi ro chưa được đánh giá đúng mức:

| Lợi ích của dạy kèm cảm xúc | Rủi ro tương ứng |
|---|---|
| Phản hồi có nhận biết cảm xúc tạo cảm giác được nâng đỡ | Học sinh có thể hình thành **sự phụ thuộc cận xã hội** vào gia sư |
| Sự đồng cảm làm giảm [[anxiety-and-stress|lo âu]] | [[anxiety-and-stress|Lo âu]] giảm đi có thể che khuất **sự rút lui siêu nhận thức** |
| Việc hiệu chỉnh tình cảm cá nhân hóa nhịp độ | [[personalized-learning|Cá nhân hóa]] sâu có thể **làm giảm sự chuyển giao** sang các bối cảnh không thích ứng |
| Giám sát khuôn mặt cho thấy dấu hiệu chú ý | Việc ghi hình video liên tục làm dấy lên **lo ngại về quyền riêng tư** |

Các tác giả lập luận rằng những rủi ro cảm xúc là một phần của mô thức rộng hơn về **sự bào mòn [[self-efficacy|tự hiệu quả]], [[agency|quyền chủ động]] và [[well-being|phúc lợi]]** khi việc dùng AI không được kiểm soát.

**Rủi ro còn rơi xuống cả những người không bao giờ mở gia sư ấy.** [[shastry-gray-empathy-offloading-2026|Shastry và Gray (2026)]] phát hiện rằng thiện chí tự mình cung cấp hỗ trợ cảm xúc giảm đi khi bạn tin rằng một hệ thống có thể cung cấp nó, và trong thí nghiệm thứ hai của họ, niềm tin đó mang tính nhân quả: chỉ việc đọc một bản tin thông thường về AI đồng cảm đã đủ làm tăng sự ủy thác, hoàn toàn thông qua năng lực được cảm nhận. Nghiên cứu thứ tư của họ bổ sung một chi phí xã hội mà cách định khung ở cấp độ cá nhân bỏ sót. Khi được cho biết một học sinh đã tìm đến một [[conversational-ai|chatbot]] để được hỗ trợ, người tham gia nói rằng họ sẽ ủy thác ít hơn so với trường hợp học sinh đó tìm đến một người bạn. Sau đó họ viết ít từ ngữ đồng cảm hơn và nhiều từ ngữ thờ ơ hơn về học sinh ấy, đồng thời đánh giá em xa lạ và tuyệt vọng hơn. Vì thế, nguồn cung [[social-emotional-learning|học tập cảm xúc-xã hội]] có thể mỏng đi quanh gia sư ngay cả khi không ai dùng nó báo cáo một sự thay đổi nào.

## Các nguyên tắc thiết kế

1. **Dữ liệu tình cảm nên cung cấp thông tin, không thay thế quyền tự chủ của người học** — Gia sư điều chỉnh chiến lược của mình; học sinh vẫn kiểm soát điều mình tiết lộ
2. **Minh bạch về việc phát hiện tình cảm** — Học sinh nên biết khi nào và bằng cách nào cảm xúc của mình đang bị suy đoán
3. **Tình cảm như một tín hiệu trong nhiều tín hiệu** — Kết hợp với trạng thái nhận thức (ví dụ [[huang-interpretable-knowledge-tracing-2026|Huang và cộng sự (2026)]]) và sự tham gia hành vi
4. **Mặc định bảo vệ quyền riêng tư với các cảm biến [[multimodal|đa phương thức]]** — Dữ liệu khuôn mặt/video đòi hỏi các biện pháp bảo vệ mạnh hơn so với suy đoán chỉ từ văn bản
5. **Kích hoạt theo quỹ đạo, không theo ước lượng điểm** — Tình cảm có thứ tự cho thấy sự bền bỉ trong khoảng ngắn và những chuyển dịch có hướng, và những báo cáo thu được qua đầu dò (các vòng tự thân quanh sự tò mò và bối rối) là một phép đo khác với những báo cáo tự phát hiện (bực bội, ngạc nhiên, xung đột), nên các can thiệp nên bám vào chuỗi hơn là các tần suất tóm tắt ([[epistemic-emotions-collaborative-problem-solving|Anindho và cộng sự (2026)]]).

Một giới hạn của việc suy đoán tình cảm từ hội thoại: [[ecnuclaw-k12-personalized-companion|Zhou, Li và Zhang (2026)]] cập nhật một hồ sơ người học năm chiều ở mỗi lượt — trong đó có một chiều cảm xúc — nhưng trích xuất tín hiệu bằng các từ điển từ khóa, nên một học sinh diễn đạt sự bực bội mà không dùng những từ khóa được định trước sẽ không được lập hồ sơ, và độ chính xác của hồ sơ chưa được kiểm chứng so với phán đoán của chuyên gia.

## Mối quan hệ với an toàn rộng hơn

Dạy kèm cảm xúc giao nhau với [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] ở chiều tổn hại [[motivation|động lực]]-tình cảm. Một gia sư cảm xúc "quá mức nâng đỡ" có thể triệt tiêu nỗi bực bội vốn thúc đẩy sự vất vả có ích và [[self-regulated-learning|tự điều chỉnh]]. Xem thêm [[llm-fallacy-misattribution|Kim và cộng sự (2026)]] — học sinh có thể quy sự hỗ trợ cảm xúc cho một mối quan hệ thật, từ đó củng cố sự lệ thuộc.

## Hàm ý cho thực tiễn
**Đối với giảng viên**

- Hãy coi sự đồng cảm là một cơ chế truyền đạt, không phải bằng chứng của việc học. Ghép bất kỳ công cụ nhận biết tình cảm nào với một phép kiểm nhận thức mà bạn nhìn thấy được, chẳng hạn sản phẩm làm việc hay đầu ra [[knowledge-tracing|theo dõi kiến thức]], và đừng để trải nghiệm cảm nhận của học sinh thay thế cho bằng chứng chẩn đoán.
- Công bố việc suy đoán một cách tường minh. Học sinh nên biết rằng một trạng thái cảm xúc đang được ước lượng, từ những đầu vào nào, và có thể từ chối camera mà không mất quyền truy cập vào việc dạy kèm.
- Để ý tới học sinh nói rằng công cụ "hiểu" mình trong khi bài làm độc lập không tiến bộ. Sự kết hợp đó chính là dấu hiệu cận xã hội, không phải một câu chuyện thành công.

**Đối với nhà phát triển**

- Hãy để tình cảm là một tín hiệu trong số nhiều tín hiệu. Kết hợp nó với trạng thái nhận thức và sự tham gia hành vi sẽ ngăn hệ thống tối ưu hóa lại một bài học quanh một nét mặt bị đọc sai.
- Kích hoạt can thiệp theo quỹ đạo thay vì theo ước lượng điểm, bám vào chuỗi trạng thái, vì phần mang thông tin là sự bền bỉ và các chuyển dịch có hướng.
- Mặc định xử lý cảm biến theo hướng bảo vệ quyền riêng tư, và coi đầu vào khuôn mặt hoặc video là một tầng cao hơn hẳn so với suy đoán từ văn bản, đòi hỏi lý do chính đáng và sự đồng thuận riêng.
- Đừng tung ra một lớp tình cảm dựa trên từ điển từ khóa như thể đó là phát hiện thật. Nếu bạn không thể kiểm chứng bộ phân loại so với phán đoán của chuyên gia, hãy phơi bày nó như một cờ thô chứ đừng dán nhãn học sinh là "đang bực bội".

**Đối với nhà nghiên cứu**

- Hãy báo cáo đường cơ sở mà tỷ lệ thắng của bạn được đo so với, và nói thẳng rằng đó là một phán đoán so sánh. Rồi hãy đo điều mà lĩnh vực thực sự cần: sự chuyển giao sang các bối cảnh không thích ứng, sự duy trì sau khi rút gia sư, và liệu các lợi ích có còn khi kênh cảm xúc bị tắt.
- Kiểm chứng các hồ sơ tình cảm so với phán đoán của chuyên gia trước khi dùng chúng làm biến độc lập.

## Những hiểu lầm phổ biến

**"Tỷ lệ thắng +23 điểm cho thấy gia sư cảm xúc dạy tốt hơn."** Nó cho thấy một điều hẹp hơn. Phép so sánh là tỷ lệ thắng so với một đường cơ sở không có yếu tố cảm xúc đối với một hệ thống duy nhất, MathBuddy, được chấm trên tám chiều sư phạm cùng các nghiên cứu người dùng; tỷ lệ thắng là một kết quả về sở thích, không phải thước đo của việc học bền vững trong một khóa học thực. Khẳng định trung thực là việc lựa chọn chiến lược có nhận biết tình cảm đã vượt qua việc lựa chọn chiến lược không nhận biết tình cảm về chất lượng phản hồi được đánh giá — một kết quả mạnh về tương tác và yếu về [[learning-gains|thu hoạch học tập]].

**"Nếu gia sư tạo cảm giác đồng cảm thì học sinh đang được giúp."** Cảm giác được thấu hiểu và việc được dạy là hai chuyện tách rời, và khoảng cách giữa chúng chính là nơi tổn hại trú ngụ. [[favero-critical-ai-tutors-empower-enslave-2025|Favero và cộng sự]] xác định sự phụ thuộc cận xã hội là thất bại đặc trưng: học sinh có thể hình thành một mối quan hệ với một hệ thống được thiết kế để trông như đang quan tâm trong khi sự tham gia [[metacognition|siêu nhận thức]] của em lặng lẽ giảm sút, và chính sự đồng cảm khiến tình trạng rút lui ấy khó nhận ra hơn. Văn liệu về [[llm-fallacy-misattribution|quy gán sai]] là lưỡi kia của cùng một con dao, nơi học sinh ghi công cho hệ thống một mối quan hệ thật.

**"Hỗ trợ cảm xúc càng nhiều thì càng an toàn."** Vượt quá một mức nào đó, hỗ trợ trở thành can thiệp. Một gia sư luôn loại bỏ được sự bực bội có thể triệt tiêu [[desirable-difficulties|sự vất vả có ích]] mà [[self-regulated-learning|tự điều chỉnh]] phụ thuộc vào, đó là lý do [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] coi tổn hại về động lực-tình cảm là một chiều an toàn riêng biệt chứ không phải sự vắng mặt của lợi ích.

**"Một gia sư phát hiện cảm xúc từ khuôn mặt là biết trạng thái của học sinh."** Tình cảm được suy đoán chứ không được quan sát, và sự suy đoán yếu nhất đúng ở nơi hậu quả nặng nề nhất. [[ecnuclaw-k12-personalized-companion|Zhou, Li và Zhang (2026)]] duy trì một chiều cảm xúc trong hồ sơ người học năm chiều nhưng làm đầy nó bằng các từ điển từ khóa, nên một học sinh diễn đạt sự bực bội bằng những từ mà từ điển không có thì đơn giản là không được lập hồ sơ, và hồ sơ chưa được kiểm chứng so với phán đoán của chuyên gia. Việc ghi hình khuôn mặt thêm vào một luồng video liên tục và một sự phơi bày quyền riêng tư mà suy đoán từ văn bản không có.

**"Các phép đo cảm xúc thực hiện ở những thời điểm khác nhau thì có thể thay thế cho nhau."** [[epistemic-emotions-collaborative-problem-solving|Anindho và cộng sự (2026)]] phát hiện tình cảm có thứ tự cho thấy sự bền bỉ trong khoảng ngắn và các chuyển dịch có hướng, và rằng những báo cáo thu được qua đầu dò, tức các vòng tự thân quanh sự tò mò và bối rối, là một phép đo khác với những báo cáo tự phát hiện như bực bội và ngạc nhiên. Lấy trung bình hai loại đó thành một tần suất tóm tắt là vứt bỏ chuỗi vốn mang tín hiệu.
