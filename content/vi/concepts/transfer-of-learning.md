---
title: "Chuyển giao học tập (Transfer of Learning)"
created: "2026-11-30T10:28:08-05:00"
updated: "2026-12-13T23:38:08-05:00"
type: concept
foundations: [cognitive-offloading]
pedagogy: [desirable-difficulties, metacognition, scaffolding, transfer-of-learning]
technology: [intelligent-tutoring]
level: [k 12]
confidence: high
connected_concepts: [pedagogical-patterns, metacognition, desirable-difficulties, cognitive-offloading, scaffolding, sociocultural-learning, intelligent-tutoring, k-12, self-regulated-learning, learning-theories, productive-failure, feedback-uptake]
connected_articles: [ai-particle-physics-education-redesign-2026, ai-speaking-practice-communicative-readiness-2026, aifred-desk-robotic-ai-guidance-2026, awosiji-residual-competence-transfer-ai-mediated-learning-2026, chen-communicative-readiness-llm-language-teaching-2026, cognitive-offloading-speedup-illusion, cognitive-washout-ai-skill-decay-2026, educational-llm-alignment, error-based-instruction-challenge-ai-stem-2026, huang-structured-genai-l2-writing-transfer-2026, layer-sensitive-cognitive-offloading-writing-2026, learnity-graphs-lifelong-learning-framework-2026, lu-ai-mediated-feedback-feedbackwriter-rct-2026, puech-pedagogical-steering-llm-productive-failure-2025, rachatasumrit-example-problem-ratio-2026, sheeba-sisly-affective-preparation-l2-writing-2026, shi-genai-experiential-learning-management-education-2026, stanford-evidence-base-ai-k12-2026, vibe-compiler-metacognition-genai-agency-2026, wan-ai-radiology-education-meta-analysis-2026, yan-agentivism-learning-theory-ai-2026, young-people-learning-generative-ai-rapid-review-2026]
translation_of: "concepts/transfer-of-learning"
source_updated: "2026-12-13T11:40:00-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Chuyển giao học tập** — mức độ mà kiến thức hay kỹ năng thu được trong một bối cảnh (ví dụ luyện tập với một công cụ AI) tồn tại và được áp dụng trong một bối cảnh khác (ví dụ thể hiện độc lập khi không có công cụ). Trong [[ai-education|AI trong giáo dục]], chuyển giao là câu hỏi mở trung tâm: liệu những thu hoạch về hiệu năng mà học sinh thể hiện *khi có* công cụ AI có chuyển thành việc học bền vững mà họ có thể thể hiện *khi không có* công cụ hay không.

## Những câu hỏi cần cân nhắc

- Đây là một mô thức đáng chú ý: học sinh thường cho thấy thu hoạch tức thời trên các nhiệm vụ có AI hỗ trợ, nhưng những thu hoạch đó có thể biến mất — thậm chí đảo chiều — khi lấy AI ra. Trước khi đọc phần giải thích, bạn nghĩ vì sao một công cụ rõ ràng có ích ngay lúc đó lại có thể khiến học sinh kém đi khi không có nó?
- Hãy nhớ lại một việc bạn học được khi có người dạy kèm, máy tính bỏ túi hay một trợ lý, rồi sau đó phải tự làm một mình. Kỹ năng có chuyển sang không, hay bạn thấy mình phụ thuộc vào sự trợ giúp? Những trải nghiệm chuyển giao tốt khác với những trải nghiệm không chuyển giao ở điểm nào?
- Một trực giác phổ biến là 'luyện tập thì vẫn là luyện tập' — rằng làm một nhiệm vụ có sự trợ giúp sẽ xây cùng một kỹ năng như làm một mình. Trực giác đó có thể đánh lừa ở đâu, nhất là khi sự trợ giúp là một AI hoàn thành phần lập luận thay bạn thay vì dẫn dắt bạn đi qua nó?
- Sự phân biệt nằm ở 'hiệu ứng khi có' một công nghệ so với 'hiệu ứng của' công nghệ đó: thể hiện tốt hơn trong khi dùng công cụ so với trở nên có năng lực hơn khi không có nó. Nếu bạn là giảng viên, nhà thiết kế hay học sinh, đâu mới là mục tiêu thực sự của bạn, và bạn sẽ biết mình đã đạt được nó bằng cách nào?
- Bằng chứng cho thấy mức độ lao động nhận thức bạn ủy thác là điều quan trọng: ủy thác các nhiệm vụ bề mặt như ngữ pháp gây hại cho chuyển giao ít hơn ủy thác lập luận sâu và cấu trúc. Hãy nghĩ về lần gần nhất bạn dùng AI cho một bài tập. Bạn đã ủy thác 'tầng' nào, và lựa chọn đó dự báo điều gì về những gì bạn sẽ giữ lại?
- Một số điều kiện có thể hỗ trợ chuyển giao tích cực: các [[guardrails|rào chắn]] [[pedagogy|sư phạm]], việc giảm dần hỗ trợ, hiệu chỉnh theo mức sẵn sàng của người học. Nếu bạn đang thiết kế (hoặc là người dùng) một công cụ học tập AI, bạn sẽ nhất quyết đòi điều gì để những thu hoạch khi dùng công cụ trở thành năng lực bền vững khi không có nó?

## Giới thiệu

Chuyển giao học tập là một mối quan tâm nền tảng trong [[research-methods-aied|nghiên cứu]] giáo dục, và các công cụ AI đã khiến nó trở nên cấp thiết. Mô thức thực nghiệm định hình được ghi nhận xuyên các nghiên cứu về AI trong giáo dục là một **nghịch lý chuyển giao**: học sinh dùng AI thường cho thấy thu hoạch tức thời, đo được, trên các nhiệm vụ có AI; nhưng những thu hoạch đó thường không tồn tại — hoặc thậm chí đảo chiều — khi lấy AI ra và học sinh phải thể hiện sự hiểu biết một cách độc lập. Mô thức này liên quan tới [[cognitive-offloading|Phụ thuộc quá mức]], Lý thuyết Tải nhận thức và [[metacognition|siêu nhận thức]] như những cơ chế đang vận hành, và kết nối trực tiếp với các tranh luận về thiết kế [[intelligent-tutoring|dạy kèm bằng AI]].

Sự sẵn sàng không phải là chuyển giao: luyện nói có AI hỗ trợ gắn với [[anxiety-and-stress|lo âu]] nói thấp hơn và sẵn lòng giao tiếp với người thật hơn, song không nghiên cứu nào trong hai nghiên cứu đó quan sát việc nói với người thật, khiến con đường từ tập dượt với AI đến năng lực giao tiếp với người vẫn là một đề xuất sư phạm chưa được kiểm nghiệm ([[ai-speaking-practice-communicative-readiness-2026|Wang & Li (2026)]]).

### Nghịch lý chuyển giao

Học sinh dùng AI thường cho thấy **thu hoạch tức thời, đo được** trên các nhiệm vụ có AI. Nhưng khi lấy AI ra:

- Các hiệu ứng trở nên **lẫn lộn hoặc tiêu cực**
- Thu hoạch thường **không chuyển giao** sang các bối cảnh không được đánh giá
- Học sinh có thể trở nên **phụ thuộc vào công cụ**, đánh đổi bằng lập luận độc lập

Cơ sở bằng chứng, được tổng hợp trong tổng quan [[stanford-evidence-base-ai-k12-2026|Cơ sở bằng chứng Stanford về AI ở K-12]], nhất quán xuyên các lĩnh vực:

| Nghiên cứu | Bối cảnh | Hiệu ứng tức thời | Hiệu ứng chuyển giao | Cơ chế |
|---|---|---|---|---|
| Bastani et al. (2025) | Toán trung học | Điểm luyện tập cao hơn | **Kém hơn ~17%** ở bài thi cuối kỳ không dùng tài liệu | Chatbot đa dụng làm bài thay |
| Chen et al. (2025) | Bài tập lập trình | Điểm bài tập cao hơn | **Không cải thiện** ở các kỳ thi không có hỗ trợ | Trợ giảng [[llm|LLM]] giải bài cho học sinh |
| Lehmann et al. (2025) | Lập trình | Bao phủ nhiều chủ đề hơn | **Làm hại sự hiểu biết**; mở rộng khoảng cách | AI đa dụng cho người học có kiến thức trước thấp |
| Stadler et al. (2024) | Nghiên cứu học thuật | Hoàn thành nhiệm vụ nhanh hơn | **Lập luận chất lượng thấp hơn** so với tìm kiếm | Giảm [[student-engagement|tham gia]] nhận thức |
| Kosmyna et al. (2025) | Viết luận | Chất lượng bài luận cao hơn | **83% không nhớ lại được** trích dẫn của chính mình | Ủy thác quyền tác giả |

Cả năm nghiên cứu đều cho thấy một mô thức **chuyển giao tiêu cực hoặc bằng không** khi can thiệp là AI đa dụng.

### Những cơ chế làm xói mòn chuyển giao

**Dịch chuyển siêu nhận thức.** Việc AI hoàn thành lập luận làm giảm cơ hội để học sinh tự giám sát sự hiểu biết của mình và lựa chọn chiến lược. Học sinh dùng AI ít có khả năng giải thích câu trả lời của mình hơn khi được hỏi. Điều này kết nối với nghiên cứu [[metacognition|siêu nhận thức]] về tự giám sát và với [[vibe-compiler-metacognition-genai-agency-2026|bằng chứng rằng các khóa học có cấu trúc làm tăng năng lực siêu nhận thức trong khi các trợ lý LLM thô không làm được điều đó]].

**Ức chế tải có ích (germane load).** AI đa dụng không chỉ làm giảm tải nhận thức ngoại lai (gây nhiễu) mà còn làm giảm tải *có ích* — nỗ lực tinh thần có tính sản xuất giúp mã hóa kiến thức bền vững. Luyện tập dễ hơn cho cảm giác tốt hơn nhưng lưu lại các dấu vết yếu hơn. Xem Lý thuyết Tải nhận thức và sự phân biệt giữa [[stanford-evidence-base-ai-k12-2026|AI chuyên cho dạy kèm so với AI đa dụng]].

**Phụ thuộc quá mức / đảo ngược chuyên môn (expertise reversal).** Người mới được cho sẵn đáp án sẽ không xây dựng được lược đồ. AI đa dụng cung cấp đáp án; dạy kèm hiệu quả cung cấp hướng dẫn có cấu trúc. Khi người mới được trao những lối tắt ở mức chuyên gia, việc học bị gián đoạn — nguyên lý [[desirable-difficulties|khó khăn có ích]] theo chiều ngược lại.

**Hiệu năng phụ thuộc công cụ.** Học sinh có thể tối ưu cho những khả năng cụ thể của công cụ AI ([[prompt-engineering|kỹ thuật đặt prompt]], dựa vào cấu trúc mã được sinh ra) thay vì xây dựng khả năng khái quát hóa theo lĩnh vực — một dạng [[cognitive-offloading-speedup-illusion|giảm tải nhận thức]] cho cảm giác có năng suất nhưng chiếm chỗ của việc học bền vững.

Một lớp học được bảo vệ cũng có thể dạy sai thói quen: [[shi-genai-experiential-learning-management-education-2026|Shi, Dai & Zhang (2026)]] cảnh báo rằng các [[simulation|mô phỏng]] với luật lệ được cố định trước sẽ lọc bỏ sự bất định và củng cố việc tuân theo luật, nên các thói quen ra quyết định hình thành bên trong chúng có thể trở thành một gánh nặng nhận thức khi học sinh gặp những lợi ích xung đột và thông tin không đầy đủ trong bối cảnh thật.
**Giảm tải nhạy cảm theo tầng và chuyển giao.** [[layer-sensitive-cognitive-offloading-writing-2026|Chen (2026)]] kiểm nghiệm trực tiếp sự phân biệt "hiệu ứng khi có so với hiệu ứng của công nghệ" của Salomon, Perkins & Globerson trong việc viết có [[generative-ai|GenAI]] hỗ trợ: một bán thực nghiệm tám tuần phát hiện việc cộng tác mở hoàn toàn với AI tối đa hóa hiệu năng viết có hỗ trợ nhưng tạo ra kết quả chuyển giao gần không có AI độc lập *thấp nhất*, trong khi hỗ trợ có giới hạn kèm phản tư bảo tồn năng lực độc lập. Các tầng ủy thác sâu hơn (lập luận, cấu trúc) dự báo chuyển giao kém hơn các tầng bề mặt (ngữ pháp). Đây là bằng chứng lớp học trực tiếp cho thấy thu hoạch hiệu năng *khi có* hỗ trợ của AI không chuyển thành hiệu năng độc lập *khi không có* hỗ trợ — và rằng độ sâu của việc ủy thác, chứ không chỉ việc có dùng AI hay không, định hình chuyển giao.

Một trường hợp bổ sung, dù có yếu tố gây nhiễu, đến từ [[physics-education|vật lý]]: việc thiết kế lại một khóa nhập môn vật lý hạt nhân và hạt cơ bản tại Đại học Ruhr Bochum ([[ai-particle-physics-education-redesign-2026|Mikhasenko et al., 2026]]) đã để học sinh hoàn thành thành công các bài toán nghiên cứu cộng tác, giàu tài nguyên với sự hỗ trợ của AI, song chính những học sinh đó chỉ đạt trung bình 20.6/80 trong một bài thi viết thông thường không có hỗ trợ, với nhiều nỗ lực nghiêm túc không thể hoàn thành các phép tính chuẩn. Các tác giả đọc điều này như bằng chứng rằng hiệu năng có hỗ trợ không tự động chuyển thành hiệu năng không được nhắc nhở, và biện pháp khắc phục của họ là thiết kế có chủ đích: biến bài thi viết thành yếu tố quyết định điểm duy nhất, phát hành trước các bài tập hướng dẫn để giờ lên lớp trở thành thảo luận có chuẩn bị, và bổ sung phần chuẩn bị kiến thức tiên quyết, các ví dụ mẫu và củng cố xoay quanh phần làm việc khám phá được phép dùng AI.

Hình ảnh phản chiếu của nó là [[deskilling|sự mai một kỹ năng]], nơi một năng lực không bao giờ hình thành hoặc phai đi vì thiếu sử dụng.

## Những điều kiện hỗ trợ chuyển giao tích cực

Bằng chứng còn hạn chế cho thấy chuyển giao là có thể khi:

- **Có các rào chắn sư phạm** — gợi ý từng bước, nhắm vào [[misconceptions|hiểu lầm]], [[socratic-method|đặt câu hỏi kiểu Socratic]] (biến thể dạy kèm của Bastani et al., 2025)
- **Các chiến lược truyền thống được giữ lại** — ghi chép kết hợp với dùng AI cải thiện khả năng ghi nhớ (Kreijkes et al., 2026)
- **AI được dùng cho luyện tập [[formative-assessment|đánh giá hình thành]], không phải [[summative-assessment|đánh giá tổng kết]]** — giàn giáo trong lúc học, không phải trong lúc đánh giá
- **Định dạng luyện tập khớp với kiến thức cần chuyển giao.** [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit, Koedinger & Carvalho (2025)]] phát hiện thu hoạch từ luyện tập truy xuất thường không chuyển giao sang các bài toán không quen thuộc — chúng củng cố trí nhớ về một quy trình mà không cho phép sử dụng quy trình đó trong bối cảnh mới — và rằng sự khái quát hóa bền vững sang các ứng dụng mới đòi hỏi phải ghép luyện tập với các ví dụ mẫu hỗ trợ hình thành kỹ năng; do đó tỉ lệ ví dụ–bài toán tối ưu phụ thuộc vào việc nội dung là một sự kiện nguyên văn hay một kỹ năng có thể khái quát hóa.
- **Chuyên môn của người học được hiệu chỉnh** — công cụ điều chỉnh hỗ trợ theo mức sẵn sàng thay vì mặc định trợ giúp toàn phần

- **Chuyển giao như tiêu chí phân tách việc học khỏi sự trợ giúp.** [[yan-agentivism-learning-theory-ai-2026|Yan và Gašević (2026)]] xây dựng lý thuyết của họ về việc học người–AI xoay quanh chuyển giao dưới điều kiện hỗ trợ bị giảm bớt: hiệu năng có hỗ trợ chỉ được tính là học nếu năng lực đó tồn tại khi rút bỏ hỗ trợ, điều khiến chuyển giao trở thành phép thử thay vì một kết quả trong số nhiều kết quả. Mệnh đề của họ mang tính định hướng: việc yêu cầu kiểm chứng nguồn hoặc biện minh trong lúc làm việc có AI hỗ trợ nên cải thiện hiệu năng trì hoãn, trong khi việc ủy thác lặp đi lặp lại với ma sát thấp mà không tái kiến tạo sẽ làm suy yếu khả năng hiệu chỉnh năng lực của chính người học.

- **Hướng dẫn được đặt cùng chỗ với công việc.** Đối lập với mô thức chuyển giao tiêu cực trong bảng trên, một so sánh với 36 người tham gia phát hiện những người học được một robot để bàn hỗ trợ giữ được điểm 7.0/10 khi rút bỏ trợ giúp, trong khi người học được ChatGPT hỗ trợ giảm xuống 4.4/10, tức điểm chuyển giao ngắn hạn cao hơn 60% ([[aifred-desk-robotic-ai-guidance-2026|Orlando et al. (2026)]]). Kết quả này là chuyển giao ngắn hạn được đo khoảng 35 phút sau nhiệm vụ, không có kiểm tra ghi nhớ trì hoãn, trên 36 người tham gia tại một cơ sở.

Điều này khớp với nghiên cứu [[intelligent-tutoring|dạy kèm bằng AI]] cho thấy các công cụ chuyên cho dạy kèm có rào chắn sư phạm vượt trội so với [[conversational-ai|chatbot]] đa dụng, và với các nguyên lý [[scaffolding|giàn giáo]] về việc giảm dần hỗ trợ khi năng lực tăng lên.

### Những câu hỏi chưa có lời đáp

1. **Quy mô thời gian:** Chuyển giao có cải thiện qua nhiều tuần/nhiều tháng sử dụng, hay sự phụ thuộc càng sâu hơn?
2. **Khác biệt lĩnh vực:** Chuyển giao có tốt hơn trong các lĩnh vực có cấu trúc tốt (toán) so với các lĩnh vực cấu trúc kém (viết) không?
3. **Khác biệt cá nhân:** Học sinh có [[prior-knowledge|kiến thức trước]] cao có chịu mất mát chuyển giao ít hơn người mới không?
4. **Khắc phục kỹ năng:** Các buổi luyện tập "tắt AI" tường minh có thể đảo ngược sự phụ thuộc vào công cụ không?

Câu hỏi về quy mô thời gian nay đã có một hình thức hóa. [[cognitive-washout-ai-skill-decay-2026|Yajee (2026)]] gọi khoảng thời gian sau khi rút bỏ hỗ trợ là sự trôi rửa nhận thức (cognitive washout) và đưa ra bốn kết cục ứng viên: hồi phục đàn hồi, bình nguyên một phần, giàn giáo tiềm ẩn và hồi phục quá mức. Bài báo lập luận rằng khả năng đảo ngược là điều quyết định mức độ nghiêm trọng, và đề xuất một quy trình ba nhánh, hai mươi hai tuần, có thể đăng ký trước, để đo lường nó. Các nghiên cứu ở trên kiểm nghiệm chuyển giao vài giờ sau khi hỗ trợ kết thúc, nên những tuần tiếp sau là phần của câu hỏi mở đầu tiên vẫn thực sự chưa được đo.

Khoảng trống này cũng không chỉ giới hạn ở các nghiên cứu trên. Một tổng quan 41 nghiên cứu ESL/EFL về viết học thuật có GenAI hỗ trợ tìm thấy chỉ một nghiên cứu, của Tekir, dùng kiểm tra sau trì hoãn để xem các thu hoạch phản tư có tồn tại hay không, và không nghiên cứu nào chứng minh được thu hoạch vẫn còn sau khi rút bỏ công cụ. Không nghiên cứu nào khác trong tập được đưa vào quay lại với chính những người viết đó một khi mô hình không còn, nên trong lĩnh vực này khoảng thời gian sau khi rút bỏ không phải được đo lỏng lẻo mà là chưa được đo ([[indongo-ithindi-srl-genai-academic-writing-review-2026|Indongo và Ithindi, 2026]]).

**Rút bỏ công cụ thay đổi điều kiện chứ không thay đổi nhiệm vụ, nên kiểm tra lại trên cùng nhiệm vụ đo tính độc lập chứ không đo chuyển giao.** [[awosiji-residual-competence-transfer-ai-mediated-learning-2026|Awosiji (2026)]] đề xuất chấm việc học qua trung gian AI bằng năng lực dư: hiệu năng độc lập sau khi rút AI, được tham chiếu về một đường cơ sở và báo cáo ở một trong bốn mức. Chỉ hai mức ngoài cùng, chuyển giao gần và chuyển giao xa, là chuyển giao theo nghĩa chặt, trong khi hai mức đầu kiểm tra việc rút bỏ và độ trễ. Cách hạch toán đó cũng biến sự phụ thuộc thành thứ đo được, vì hai người học có thể cho thấy cùng một mức giảm từ có trợ giúp sang độc lập trong khi một người thu được nhiều hơn hẳn trên thước đo không trợ giúp. Đây là một bài lý thuyết không có dữ liệu, và đóng góp của nó là cách hạch toán chứ không phải bằng chứng rằng chương trình nào tạo ra năng lực dư.

Chuyển giao xuyên ngôn ngữ là dạng mỏng nhất trong hồ sơ. Trong một nghiên cứu [[english-education|EAP]] mười lăm tuần ở Ả Rập Saudi, khẳng định rằng các chiến lược lập luận được mang sang tiếng Ả Rập chỉ dựa trên 18 đoạn tự báo cáo trong 330 phản tư được mã hóa, và không có nhiệm vụ lập luận nào được chạy bằng ngôn ngữ thứ nhất để kiểm chứng; chính những nhật ký cung cấp bằng chứng cũng là thứ cung cấp chỉ dẫn phản tư. Chuyển giao tự báo cáo là một phát biểu về điều người học tin rằng họ đã làm, và nó không thể tách khái quát hóa khỏi việc một học sinh học được điều gì đó về một bài phản tư cần chứa những gì ([[ahmed-ai-supported-argumentation-saudi-english-2026|Ahmed et al., 2026]]).

**Sự trợ giúp làm tăng điểm có thể không sống sót qua chính việc rút bỏ nó.** [[wan-ai-radiology-education-meta-analysis-2026|Wan và cộng sự (2026)]] gộp 23 thử nghiệm ngẫu nhiên về giảng dạy X quang có AI hỗ trợ và thấy mức tăng lớn về hiệu năng thi ngắn hạn (g = 0.96, KTC 95% 0.75–1.16), nhưng chỉ bốn thử nghiệm với 252 người học đánh giá diễn giải khi không có công cụ, và chúng quá không đồng nhất để gộp (I² = 89.5%; khoảng dự báo −0.60 đến 3.07). Các tác giả gọi tên việc ghi nhớ và chuyển giao không trợ giúp là kết cục mà lĩnh vực chưa đo.

### Liên hệ với các khái niệm liên quan

Chuyển giao học tập kết nối với [[metacognition|siêu nhận thức]] (tự giám sát sự hiểu biết), Lý thuyết Tải nhận thức (tải có ích so với tải ngoại lai), [[desirable-difficulties|khó khăn có ích]] (vất vả có tính sản xuất), [[scaffolding|giàn giáo]] (giảm dần hỗ trợ), [[cognitive-offloading|Phụ thuộc quá mức]] (phụ thuộc công cụ), và [[sociocultural-learning|học tập văn hóa-xã hội]] (AI đa dụng vận hành ngoài ZPD bằng cách làm bài thay học sinh). Nó là cầu nối giữa hiệu năng có hỗ trợ và việc học thực sự — sự phân biệt của [[stanford-evidence-base-ai-k12-2026|Walker et al. (2026)]] và là câu hỏi trung tâm về hiệu quả của [[intelligent-tutoring|dạy kèm bằng AI]].

**Bài kiểm tra thứ hai không có AI đến từ một nghiên cứu trên lớp học, không phải một tổng quan.** [[error-based-instruction-challenge-ai-stem-2026|Agastine và Badhri Narayanaa (2026)]] đo chuyển giao trì hoãn khi đã rút AI trên 12 lớp vật lý được chỉ định trước: 459 trong 480 sinh viên hoàn thành bài kiểm tra không có AI, và điều kiện phê bình lỗi giữ được lợi thế ở cấp lớp học, lợi thế đó vẫn giữ khi loại bỏ bất kỳ một lớp nào. Thiết kế này không ngẫu nhiên, nên ước lượng dựa vào hiệu chỉnh đường cơ sở và mô hình hóa ở cấp lớp học, nhưng đây là một trong số ít nỗ lực kiểm tra liệu công việc phê bình lỗi có đi được xa hơn công cụ hay không.

## Những hiểu lầm phổ biến

**"Thu hoạch trên các nhiệm vụ có AI hỗ trợ chứng minh việc học có thể chuyển giao."** Bằng chứng tìm thấy mô thức ngược lại: **cả năm nghiên cứu** trong bản tổng hợp được trình bày ở đây đều cho thấy **chuyển giao tiêu cực hoặc bằng không** khi can thiệp là AI đa dụng — học sinh toán trung học có điểm luyện tập cao hơn lại đạt **kém hơn khoảng 17%** ở bài thi cuối kỳ không dùng tài liệu, và một nghiên cứu viết luận trong đó **83% không nhớ lại được trích dẫn của chính mình**. Hiệu năng tức thời có hỗ trợ là thước đo ít có khả năng chuyển giao nhất trong số các thước đo hiện có.

**"Nếu học sinh làm được với AI thì họ làm được."** Đó là định nghĩa của thất bại chứ không phải sự vắng mặt của nó. Chuyển giao đòi hỏi năng lực đó tồn tại khi rút bỏ hỗ trợ, và các nghiên cứu kiểm nghiệm việc rút bỏ phát hiện năng lực đó nằm trong công cụ. Một người học có thể tạo ra một sản phẩm trong khi phần lập luận được thực hiện ở nơi khác thì đã được huấn luyện một kỹ năng khác: vận hành công cụ.

**"Chuyển giao đến từ những mô hình có năng lực hơn."** Chuyển giao đến từ những điều kiện tạo ra nó — tính khái quát của việc luyện tập, tính đa dạng của các bối cảnh, và mức độ người học tự tạo ra lập luận. Năng lực của mô hình nâng trần hiệu năng có hỗ trợ và không làm gì cụ thể cho những gì còn lại khi mô hình không còn.

**"Hướng dẫn luôn hỗ trợ chuyển giao, nên càng nhiều hướng dẫn càng tốt."** Hướng dẫn thực hiện phần lập luận thay thế cho chính quá trình mà chuyển giao phụ thuộc vào. Sự phân biệt nằm giữa sự trợ giúp giữ cho người học tự tạo ra bước tiếp theo và sự trợ giúp tạo ra bước đó thay họ — và chỉ loại thứ nhất nằm về phía chuyển giao của ranh giới đó.
