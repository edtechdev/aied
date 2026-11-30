---
title: "Công nghệ hỗ trợ (Assistive Technology)"
created: "2026-11-30T10:40:04-05:00"
updated: "2026-11-30T10:40:04-05:00"
type: concept
foundations: [learning-design]
ethics: [accessibility, assistive-technology, equity-in-ai-education, inclusive-learning]
connected_faqs: [ai-disabled-neurodivergent-learners]
level: [special education]
confidence: high
connected_concepts: [accessibility, inclusive-learning, special-education, universal-design-for-learning, equity-in-ai-education, educational-policy-ai, neurodiversity, learning-design, speech-and-voice-technologies]
connected_articles: [shin-ai-policies-sld-2026, zhang-ai-students-disabilities-meta-analysis-2024, kutti-ai-voice-first-learning-companion, tactile-statistical-graphs-accessibility, text-simplification-its, llm-question-generation-deaf-hard-of-hearing-2026, gemini-lualatex-physics-video-transcription-2026, khlaif-assistive-genai-visually-impaired-2026, assistive-tech-neurodivergent-higher-ed-review-2026]
translation_of: "concepts/assistive-technology"
source_updated: "2026-11-14T08:32:58-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Công nghệ hỗ trợ** — các thiết bị, phần mềm và dịch vụ giúp người khuyết tật cảm nhận, vận hành, giao tiếp và tham gia vào việc học cũng như đời sống hằng ngày. Trong [[ai-education|AI trong giáo dục]], công nghệ hỗ trợ trải rộng từ trình đọc màn hình, chuyển giọng nói thành văn bản và [[speech-and-voice-technologies|chuyển văn bản thành giọng nói]], phụ đề, chữ nổi và đầu ra xúc giác, cho đến các công cụ ngôn ngữ ký hiệu, và ngày càng nhiều những điều chỉnh được hỗ trợ bởi AI nhằm thích ứng nội dung và tương tác với nhu cầu của từng cá nhân.

## Những câu hỏi cần cân nhắc

- Công nghệ hỗ trợ là tầng công cụ của khả năng tiếp cận — những thiết bị và phần mềm cụ thể mà cá nhân dùng để bắc qua các khoảng cách tiếp cận. Trước khi đọc, bạn có nghĩ khả năng tiếp cận và công nghệ hỗ trợ là cùng một thứ không? Việc coi chúng là hai thứ tách biệt có thể thay đổi cách bạn thiết kế môi trường học tập như thế nào?
- [[research-methods-aied|Nghiên cứu]] về các can thiệp dựa trên AI báo cáo [[learning-gains|những thu hoạch]] cho học sinh khuyết tật. Tuy vậy, các công cụ tiếp cận tự chúng không bảo đảm giảng dạy hòa nhập hay quyền chủ động của người học. Đâu là khác biệt giữa việc trao cho một học sinh quyền tiếp cận và việc thực sự bao gồm họ?
- Vì sao các văn bản chính sách AI của Hoa Kỳ phần lớn không đề cập đến công nghệ hỗ trợ và các điều chỉnh dành cho học sinh có khó khăn học tập đặc thù, và ai là người chịu thiệt khi các điều chỉnh bị bỏ sót?
- [[generative-ai|AI sinh tạo]] có thể tự động tạo phụ đề, đơn giản hóa văn bản và sinh ra các phương án thay thế xúc giác — làm giảm chi phí thích ứng. Nhưng bạn nên tự kiểm tra bằng tay những gì trong một phương án thay thế do AI tạo ra trước khi tin vào độ chính xác [[pedagogy|sư phạm]] của nó? Điều gì có thể hỏng nếu một phiên bản 'đơn giản hóa' hay 'xúc giác' trình bày sai chính nội dung mà nó lẽ ra phải làm cho dễ tiếp cận?
- AI đang mở rộng các công cụ hỗ trợ, từ những người bạn đồng hành học tập ưu tiên giọng nói đến đồ thị xúc giác và công cụ ngôn ngữ ký hiệu. Với tư cách một nhà giáo dục hay nhà thiết kế, bạn muốn giải quyết trước rào cản cụ thể của người học nào bằng AI — và bạn cần biết những gì về người học đó trước khi chọn một công cụ?

## Giới thiệu

Công nghệ hỗ trợ là *tầng công cụ* cụ thể của [[accessibility|khả năng tiếp cận]]. Ở nơi khả năng tiếp cận là một thuộc tính thiết kế của môi trường (mọi người có tiếp cận được nó không?), công nghệ hỗ trợ là thiết bị và phần mềm cụ thể mà cá nhân dùng để bắc qua các khoảng cách tiếp cận. Nó là nền tảng của [[special-education|giáo dục đặc biệt]] và [[inclusive-learning|học tập hòa nhập]] — học sinh có khó khăn học tập đặc thù, khiếm thị hoặc khiếm thính, và những thách thức về vận động dựa vào các công cụ hỗ trợ để tiếp cận [[curriculum-design|chương trình học]]. Ở Hoa Kỳ, [[educational-policy-ai|Đạo luật Công nghệ Hỗ trợ (2004)]] và Đạo luật Cải thiện Giáo dục cho Người khuyết tật (IDEA, 2004) tạo cơ sở pháp lý cho việc cung cấp những công cụ này cho học sinh khuyết tật.

### Các chủ đề nghiên cứu chính

**AI đang mở rộng công nghệ hỗ trợ.** AI sinh tạo và LLM đang biến đổi các công cụ hỗ trợ — [[text-simplification-its|đơn giản hóa văn bản dựa trên LLM]] điều chỉnh trình độ đọc trong [[intelligent-tutoring|dạy kèm thông minh]], [[kutti-ai-voice-first-learning-companion|AI ưu tiên giọng nói]] loại bỏ sự phụ thuộc thị giác đối với người học khiếm thị và nhìn kém, và [[tactile-statistical-graphs-accessibility|đồ thị xúc giác do AI tạo ra]] chuyển dữ liệu thị giác thành đầu ra có thể chạm. **[[zhang-ai-students-disabilities-meta-analysis-2024|Zhang và cộng sự]]** phát hiện các can thiệp dựa trên AI (robot, phần mềm, VR thông minh) tạo hiệu ứng tích cực ở mức trung bình lên kết quả học tập của học sinh khuyết tật (g = 0.588). **[[khlaif-assistive-genai-visually-impaired-2026|Khlaif và cộng sự (2026)]]** bổ sung một nghiên cứu trường hợp [[qualitative-research|định tính]] về 21 sinh viên đại học khiếm thị ở Palestine, cho thấy GenAI vận hành như một tầng hỗ trợ điều chỉnh nhịp độ, nội dung và cách truyền đạt, đơn giản hóa các văn bản phức tạp và chuyển đổi nội dung giữa các phương thức — trong khi người học luôn coi nó là bổ trợ chứ không thay thế giáo viên.

**Chính sách và việc cung cấp.** **[[shin-ai-policies-sld-2026|Shin và cộng sự]]** ghi nhận rằng các văn bản chính sách AI của Hoa Kỳ phần lớn không đề cập đến công nghệ hỗ trợ và các điều chỉnh dành cho học sinh có khó khăn học tập đặc thù, đồng thời kêu gọi hướng dẫn chính sách dựa trên Đạo luật Công nghệ Hỗ trợ và IDEA.

**AI cho chứng khó đọc xuyên suốt phát hiện, hỗ trợ và [[personalized-learning|học tập cá nhân hóa]].** Một [[meta-analysis-systematic-review|tổng quan hệ thống]] liên ngành năm 2026 (Dabaghi, D'Urso & Sciarrone, theo hướng dẫn PRISMA, 2018–2024, n=72) lập bản đồ hỗ trợ của AI cho học sinh khó đọc, phát hiện AI được dùng cho phát hiện, hỗ trợ và học tập cá nhân hóa — nhưng các nhánh này tiến hóa song song chứ không tích hợp, được thúc đẩy nhiều hơn bởi cơ hội công nghệ so với một lý thuyết giáo dục đã được kết tinh. Các công cụ hỗ trợ giáo dục dựa trên học máy rơi vào năm lĩnh vực (ứng dụng cụ thể, [[student-engagement|sự tham gia]], cá nhân hóa, gợi ý, hỗ trợ chung) song lại nhấn mạnh hiệu năng kỹ thuật và độ chính xác phân loại trong khi xem nhẹ giá trị sinh thái và việc triển khai thực tiễn trong lớp học. Nghiên cứu phát hiện (EEG, theo dõi mắt, mô hình học máy) cho thấy triển vọng chẩn đoán cho can thiệp sớm nhưng thường đòi hỏi thiết bị chuyên dụng và môi trường được kiểm soát, hạn chế khả năng mở rộng và tính tiếp cận trong bối cảnh trường học thông thường. Những thách thức còn mở bao gồm kiểm chứng thực nghiệm hạn chế, khả năng mở rộng, những lo ngại về [[ethics|đạo đức]]/quyền riêng tư với dữ liệu học sinh nhạy cảm, hỗ trợ và đào tạo [[teacher-role|giáo viên]] hạn chế, và các rào cản ngôn ngữ/văn hóa (phần lớn nghiên cứu nhắm tới các cộng đồng nói tiếng Anh) — một lời nhắc rằng công cụ hỗ trợ phải được kiểm chứng, có thể mở rộng và có nền tảng đạo đức thì mới thực sự bắc được các khoảng cách tiếp cận.

**Những giới hạn của công cụ hỗ trợ.** Công nghệ hỗ trợ tạo điều kiện tiếp cận nhưng tự nó không bảo đảm giảng dạy hòa nhập hay [[agency|quyền chủ động]] của người học. **[[genai-minoritized-knowledges-disability|Nghiên cứu phê phán]]** và nỗ lực hướng tới những vai trò [[agency|chủ động]] cho học sinh khuyết tật nhắc chúng ta rằng tiếp cận phải đi kèm sự tham gia có ý nghĩa.

Một tổng quan phạm vi năm 2026 về các [[ai-technologies|công nghệ]] hỗ trợ số cho sinh viên [[neurodiversity|thần kinh đa dạng]] trong [[higher-ed|giáo dục đại học]] lập bản đồ sản lượng của thập kỷ: 766 bản ghi được sàng lọc qua năm cơ sở dữ liệu, 40 nghiên cứu được đưa vào, với công cụ dựa trên AI trong 15 nghiên cứu và [[virtual-and-augmented-reality|thực tế ảo]] trong 11 nghiên cứu. Phát hiện mang tính tổ chức của nó là sự lệch pha giữa cái mà các công cụ nhắm tới và nơi các rào cản thực sự nằm — 27 nghiên cứu hỗ trợ học tập trực tiếp, 13 nghiên cứu giải quyết đọc và viết, 12 nghiên cứu giải quyết việc quản lý học tập, trong khi chú ý (n = 4) và giao tiếp xã hội (n = 5) tương đối bị bỏ ngỏ và chỉ 6 nghiên cứu giải quyết nhiều rào cản cùng lúc ([[assistive-tech-neurodivergent-higher-ed-review-2026|Rempel và cộng sự, 2026]]).

## Hàm ý cho thực tiễn

- **Khớp công cụ với người học và nhiệm vụ.** Trình đọc màn hình, phụ đề, giọng nói và đầu ra xúc giác mỗi thứ giải quyết một rào cản khác nhau — hãy chọn dựa trên nhu cầu của cá nhân và định dạng nội dung.
- **Tận dụng AI để hạ chi phí của các thích ứng hỗ trợ.** AI có thể tự động tạo phụ đề, đơn giản hóa văn bản và sinh phương án thay thế, nhưng hãy đánh giá chất lượng đầu ra về độ chính xác sư phạm.
- **Neo việc cung cấp vào chính sách.** Hãy dẫn chiếu Đạo luật Công nghệ Hỗ trợ, IDEA và WCAG khi mua sắm hoặc xây dựng các công cụ AI.
- **Nói rõ hỗ trợ phục vụ chức năng nào — và đánh giá theo chính chức năng đó.** [[vasileiou-ai-cognitive-scaffolding-executive-functioning-sen-2026|Vasileiou và cộng sự (2026)]] phân biệt bù đắp (đánh giá qua tiếp cận và tham gia), [[scaffolding|giàn giáo]] (những quyết định có hỗ trợ) và phát triển (việc sử dụng chiến lược sau khi giàn giáo được rút dần hoặc sau chuyển giao). Họ thêm một quy tắc cho sự thận trọng đó: hỗ trợ tiếp cận không phải là khắc phục khiếm khuyết — việc một công cụ là điều chỉnh, là dạy chiến lược hay là hỗ trợ luyện tập tạm thời "nên được nêu rõ trong kế hoạch học tập."

## Những hiểu lầm phổ biến

- **"Công nghệ hỗ trợ nhắm đúng vào nơi có rào cản."** Một tổng quan phạm vi năm 2026 về công nghệ hỗ trợ số cho sinh viên thần kinh đa dạng lập bản đồ sản lượng của thập kỷ và phát hiện **sự lệch pha giữa cái mà các công cụ nhắm tới và nơi rào cản nằm**: **27 nghiên cứu hỗ trợ học tập trực tiếp**, 13 nghiên cứu giải quyết đọc và viết và 12 nghiên cứu giải quyết việc quản lý học tập, trong khi **chú ý (n = 4)** và các rào cản cốt lõi khác hầu như không được đề cập. Mục tiêu được nghiên cứu nhiều nhất không phải là rào cản hạn chế nhất.
- **"Một cỡ hiệu ứng trung bình là đủ để xác định đúng công cụ."** [[zhang-ai-students-disabilities-meta-analysis-2024|Zhang và cộng sự]] phát hiện các can thiệp dựa trên AI tạo hiệu ứng tích cực ở mức trung bình lên kết quả học tập của học sinh khuyết tật (**g = 0.588**) xuyên suốt robot, phần mềm và VR thông minh. Đó là mức trung bình trên những công nghệ rất khác nhau phục vụ những nhu cầu rất khác nhau, nên nó ủng hộ phạm trù chứ không ủng hộ một lựa chọn bên trong phạm trù ấy.
- **"Tiếp cận có cổng chẩn đoán là một thiết kế biện minh được."** Đòi hỏi một chẩn đoán chính thức để được tham gia sẽ loại trừ những người học có nhu cầu thực nhưng không có nhãn, điều này xung đột với [[universal-design-for-learning|thiết kế phổ quát cho học tập]] và đẩy chi phí tiếp cận sang hồ sơ giấy tờ của chính học sinh.
- **"Càng nhiều công cụ hỗ trợ nghĩa là càng hòa nhập."** Một tổng quan phạm vi đã sàng lọc **766 bản ghi** qua năm cơ sở dữ liệu, và khối lượng sản lượng không đồng nghĩa với việc bao phủ nhu cầu — số lượng nghiên cứu theo từng rào cản mới là con số cho biết nhiều hơn.
