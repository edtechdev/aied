---
title: "Học tăng cường (Reinforcement Learning)"
created: "2026-11-30T10:40:04-05:00"
updated: "2026-11-30T10:40:04-05:00"
type: concept
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer]
pedagogy: [active-learning, scaffolding]
technology: [adaptive-learning, intelligent-tutoring, llm, personalized-learning]
ethics: [pedagogical-safety]
level: [special education, k 12, higher ed]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
translation_of: "concepts/reinforcement-learning"
source_updated: "2026-11-14T08:32:58-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
connected_concepts: [intelligent-tutoring, student-experience, stem-education, self-regulated-learning, scaffolding, active-learning, edtech-platform, higher-ed, learning-analytics, open-source, pedagogical-safety, llm-training-and-fine-tuning, ai-technologies]
connected_articles: [history-aware-student-simulation, q-learning-lab-rl-teaching, singh-eduqwen-pedagogical-rl-2026, residencyrl-clinical-rl-training-2026, learnlm-improving-gemini-learning, adaptive-scaffolding-cognitive-engagement-its, riedmann-reinforcement-learning-education-review-2026]
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Học tăng cường** huấn luyện các gia sư AI và tác tử thông qua tín hiệu phần thưởng: [[special-r1-rl-special-education|Lee và cộng sự, 2026]], [[singh-eduqwen-pedagogical-rl-2026|Singh và cộng sự, 2026]], [[pedagogical-safety-rl|Olukolaa và cộng sự (2026)]] và [[ai-coaching-rl-skill-development|Wang và cộng sự (2026)]] căn chỉnh RL với các mục tiêu [[pedagogy|sư phạm]], bao gồm an toàn và chuyển giao kỹ năng ([[intelligent-tutoring|dạy kèm thông minh]], [[agentic-ai|AI tác tử]]).

## Những câu hỏi cần cân nhắc

- Một gia sư RL 'học' điều cần làm bằng cách tối đa hóa một tín hiệu phần thưởng. Trước khi bạn đọc, điều gì có thể sai với một AI tối ưu hóa cho phần thưởng — cụ thể nếu phần thưởng là thứ như 'sinh viên bấm tiếp tục' hay 'có câu trả lời đúng ngay bây giờ'?
- Thiết kế phần thưởng mã hóa các giá trị giáo dục. Nếu bạn phải chỉ định phần thưởng mà một gia sư AI nên tối đa hóa, bạn sẽ đưa gì vào đó — và phần thưởng của bạn sẽ vô tình bỏ qua hay thưởng sai điều gì?
- RL huấn luyện các tác tử đưa ra những chuỗi quyết định dài hạn (gợi ý nào, khi nào tăng độ khó, tiết nhịp ra sao) thay vì các câu trả lời đơn lẻ. Điều đó khác thế nào với sự đúng đắn từng khoảnh khắc mà bạn có thể ngây thơ đem thưởng — và vì sao khác biệt đó lại quan trọng với việc học?
- Phần thưởng của một gia sư có thể mang ràng buộc an toàn bên trong nó, nên điều mà chính sách được trả công không thể lấn át [[well-being|phúc lợi]] của người học. Hãy nghĩ đến một hành vi 'hữu ích' mà một gia sư tối ưu hóa phần thưởng có thể thể hiện nhưng thực ra lại có hại về sư phạm (ví dụ: cho không đáp án để thổi phồng tỷ lệ hoàn thành). Ranh giới an toàn của bạn sẽ nằm ở đâu?
- Tối ưu hóa phần thưởng có thể bảo tồn hoặc phá hủy [[desirable-difficulties|vất vả có ích]], tùy vào thiết kế. Theo kinh nghiệm của bạn, 'sinh viên hoàn thành nhiệm vụ' có giống với 'sinh viên học được' không? Bạn đã thấy ở đâu một AI được tối ưu cho điều trước trong khi làm xói mòn điều sau?

## Giới thiệu

## Cách học tăng cường hoạt động trong AIED

Học tăng cường (RL) huấn luyện một tác tử bằng cách thưởng cho hành vi mong muốn — tác tử học một chính sách tối đa hóa phần thưởng tích lũy qua thử và sai. Trong [[ai-education|AI trong giáo dục]], RL được dùng để huấn luyện các tác tử dạy kèm và bạn đồng hành học tập mà các quyết định của chúng nối thành chuỗi qua một phiên — đưa gợi ý nào, khi nào tăng độ khó, tiết nhịp luyện tập ra sao — thay vì giải quyết từng câu trả lời một. Điều này khiến RL phù hợp với [[adaptive-learning|học tập thích ứng]] và [[intelligent-tutoring|dạy kèm thông minh]], nơi các quyết định sư phạm dài hạn có ý nghĩa.

## Các ứng dụng được ghi nhận

- **RL căn chỉnh theo sư phạm.** [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] dùng một đường ống RL-SFT-RL để huấn luyện một mô hình *hướng dẫn* thay vì trả lời, căn chỉnh phần thưởng với các mục tiêu sư phạm; [[special-r1-rl-special-education|Lee và cộng sự, 2026]] áp dụng RL cho việc thiết kế gia sư trong [[special-education|giáo dục đặc biệt]].
- **RL vượt trội so với tinh chỉnh có giám sát trong việc tuân theo chỉ dẫn sư phạm.** Việc huấn luyện LearnLM cho thấy RL dựa trên sở thích hiệu quả hơn đáng kể so với chỉ SFT, bởi các phán đoán sở thích nắm bắt những phân biệt phụ thuộc ngữ cảnh qua các cuộc hội thoại dài mà dữ liệu có giám sát được gán nhãn chỉ dẫn chỉ xử lý được một phần ([[learnlm-improving-gemini-learning|Nhóm LearnLM (2025)]]).
- **An toàn và chuyển giao kỹ năng.** [[pedagogical-safety-rl|Olukolaa và cộng sự (2026)]] tích hợp các ràng buộc an toàn vào việc dạy kèm dựa trên RL để việc tối ưu hóa phần thưởng không đến với cái giá là phúc lợi của người học; [[ai-coaching-rl-skill-development|Wang và cộng sự (2026)]] cho thấy việc huấn luyện do RL dẫn dắt hỗ trợ phát triển và chuyển giao kỹ năng đích thực.
- **Điều phần thưởng bỏ sót định hình ai được hưởng lợi.** [[adaptive-scaffolding-cognitive-engagement-its|Tithi và cộng sự (2026)]] thấy một gia sư deep-RL được thưởng theo điểm kiểm tra và hiệu quả thời gian khớp với một heuristic BKT ở bài kiểm tra sau (A = .58 mỗi bên, so với 65.7) nhưng chỉ giao 4% số bài tập huấn luyện cho việc sửa ví dụ sai có tính kiến tạo và ưu ái những sinh viên có [[prior-knowledge|kiến thức trước đó]] cao.
- **Mô phỏng và luyện tập.** [[history-aware-student-simulation|Duan và cộng sự, 2026]] và [[q-learning-lab-rl-teaching|Jueng (2026)]] dùng RL và [[simulating-students|người học mô phỏng]] để huấn luyện và đánh giá [[pedagogical-agent|tác tử sư phạm]], nối RL với [[student-modeling|mô hình hóa người học]] và [[learning-analytics|phân tích học tập]].

- **RL dài hạn, có trọng số an toàn.** [[residencyrl-clinical-rl-training-2026|ResidencyRL (Liévin và cộng sự, 2026)]] tối ưu hóa toàn bộ các cuộc gặp lâm sàng 60 lượt — vượt xa chân trời ≤12 lượt của các [[conversational-ai|hệ thống hội thoại]] cùng thời — và việc huấn luyện đối đầu với bệnh nhân mô phỏng đối kháng cùng một phần thưởng căn chỉnh theo an toàn đã nâng độ chính xác chẩn đoán thêm 7.0% và cắt giảm tỷ lệ bỏ sót dấu hiệu cảnh báo khoảng một phần ba.

## Bằng chứng trên toàn lĩnh vực

Một [[riedmann-reinforcement-learning-education-review-2026|tổng quan hệ thống về RL trong giáo dục (Riedmann, Schaper & Lugrin, 2025)]] theo chuẩn [[meta-analysis-systematic-review|PRISMA]] đã tổng hợp 89 nghiên cứu (2000–2024), phát hiện mức tăng mạnh sau 2016 trong các ứng dụng [[adaptive-learning|học tập thích ứng]] và [[intelligent-tutoring|dạy kèm]], tập trung ở STEM (đặc biệt là [[math-education|giáo dục toán học]]). Tổng quan báo cáo rằng RL không mô hình chiếm ưu thế (n = 72) với Q-learning là thuật toán phổ biến nhất, nhưng RL cổ điển lại hiệu quả nhất quán hơn Deep RL (61% so với 36% số bài báo cho thấy ưu thế có ý nghĩa). Sự thích ứng chia thành các cơ chế lên lịch nội dung (n = 53) và các cơ chế liên quan đến hướng dẫn (n = 36), với RL vượt baseline thường xuyên hơn ở phần hướng dẫn, và mức tăng học tập — đặc biệt là mức tăng học tập chuẩn hóa — là nguồn phần thưởng hiệu quả nhất. Tổng quan cũng cảnh báo rằng hơn một nửa số nghiên cứu (n = 54) bỏ qua kiểm định thống kê, nên sự tăng trưởng của lĩnh vực đã vượt qua mức nghiêm ngặt về phương pháp của nó.

## Kết nối với thiết kế AIED

RL là nền tảng cho phần lớn thiết kế [[agentic-ai|AI tác tử]] và [[intelligent-tutoring|dạy kèm thông minh]] hiện đại, nơi tác tử phải tối ưu hóa việc học dài hạn thay vì một câu trả lời đúng duy nhất. Nó kết nối với [[llm-training-and-fine-tuning|huấn luyện và tinh chỉnh LLM]] (RL như một phương pháp huấn luyện), [[scaffolding|giàn giáo]] (thiết kế phần thưởng bảo tồn vất vả có ích), và [[self-regulated-learning|học tập tự điều chỉnh]] (các tác tử giúp người học điều tiết chiến lược của chính họ). Bởi thiết kế phần thưởng mã hóa các giá trị giáo dục, nghiên cứu RL trong AIED gắn chặt với [[pedagogical-safety|an toàn sư phạm]] và với các cân nhắc công bằng về hành vi gia sư [[equity-in-ai-education|công bằng]].

## Những hiểu lầm phổ biến

**"Khớp được một baseline nghĩa là chính sách RL đã học được điều gì đó đáng có."** Nó có nghĩa là phần thưởng đã được thỏa mãn. Một gia sư có thể san bằng với một heuristic BKT ở bài kiểm tra sau (**A = .58 mỗi bên**) trong khi chỉ gửi **4% số bài tập huấn luyện sang việc sửa ví dụ sai có tính kiến tạo** và ưu tiên tương tác rẻ hơn. Chính sách đã tối ưu hóa điều nó được trả công, và điều nó được trả công đã loại trừ hoạt động có ích.

**"Hàm phần thưởng là một chi tiết kỹ thuật."** Nó là đặc tả sư phạm. Phần thưởng cân gì thì chính sách sẽ làm nấy, nên việc chọn giữa điểm số, hiệu quả thời gian, sự tham gia và việc sửa chữa đòi hỏi một lập trường tường minh về việc học là gì — một quyết định [[curriculum-design|chương trình]] được mã hóa thành một con số.

**"Chân trời dài hơn đơn giản là tốt hơn."** Chúng cho phép điều mà chân trời ngắn hơn không thể, và chúng đòi hỏi phần thưởng phải đúng trên toàn bộ chuỗi. [[residencyrl-clinical-rl-training-2026|ResidencyRL]] tối ưu hóa toàn bộ **các cuộc gặp lâm sàng 60 lượt**, vượt xa chân trời ≤12 lượt của các hệ thống hội thoại cùng thời, điều làm tăng chứ không làm giảm cái giá của một mục tiêu bị đặc tả sai.

**"RL là hình thức luận phù hợp cho việc dạy kèm bởi việc dạy là tuần tự."** Tính tuần tự là điều kiện cần chứ chưa đủ; ràng buộc quyết định là giá trị của phần thưởng. Một mục tiêu được đặc tả tốt với một chính sách yếu đánh bại một chính sách mạnh nhắm vào một mục tiêu sai.
