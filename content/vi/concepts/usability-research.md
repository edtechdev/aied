---
title: "Nghiên cứu khả dụng (Usability Research)"
created: "2026-11-30T10:37:34-05:00"
updated: "2026-12-12T17:54:36-05:00"
type: concept
connected_faqs: [designing-educational-ai-software]
research_method: [system development, user study, interviews]
page_kind: [evaluation]
confidence: high
methods: [usability-research]
connected_concepts: [research-methods-aied, qualitative-research, human-ai-collaboration, student-experience, ai-ed-evaluation, learning-design, design-thinking, intelligent-tutoring]
connected_articles: [icub-humanoid-storytelling-llm-hri-2025, rhaimi-productivemath-2025, supplynet-visual-exploratory-learning, anvil-ai-educational-animations, code-anchor-multi-view-visualization, learn-framework-responsible-genai-pbl-2026, feedback-futures-genai, llm-chatbots-cs-multiple-choice, conversational-ai-agents-umbrella-review-2026, aref-designed-to-fail-agent-usability-typology-2026, woollaston-tammy-usability-effectiveness-translation-practice-2026]
translation_of: "concepts/usability-research"
source_updated: "2026-12-05T05:43:16-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Nghiên cứu khả dụng** — việc nghiên cứu thực nghiệm về cách người dùng tương tác với một hệ thống phần mềm, và về tính khả dụng, tính hữu ích cùng trải nghiệm người dùng (UX) của nó. Xuất phát từ lĩnh vực tương tác người–máy tính (HCI), nghiên cứu khả dụng đánh giá liệu một công cụ AI trong giáo dục có dễ dùng, dễ học, hiệu quả và thỏa mãn hay không — những phẩm chất quyết định liệu người học có thực sự tiếp nhận và hưởng lợi từ nó. Nó khác với, nhưng bổ trợ cho, [[qualitative-research|tìm hiểu định tính]] về các hiện tượng học tập và [[quantitative-research|hiệu quả định lượng]]: nghiên cứu khả dụng tập trung vào *tương tác giữa con người và hệ thống*, không phải vào kết quả học tập như vậy.

## Những câu hỏi cần cân nhắc

- Bạn có nhớ một công cụ phần mềm nào — trong giáo dục hay lĩnh vực khác — vốn vững về sư phạm hoặc thực sự mạnh mẽ, nhưng bạn lại thôi dùng vì nó khó hiểu hoặc gây bực bội? Chính sự thất bại đó là điều nghiên cứu khả dụng cố gắng giải thích trước khi nó gây tốn kém cho việc học.
- Một giả định phổ biến là hiệu quả giáo dục của một công cụ có thể được đánh giá qua việc thu hoạch học tập có tăng hay không. Nhưng một công cụ có thể không dùng được mà vẫn có vẻ "hiệu quả" trong một thử nghiệm, hoặc dùng được mà lại không dạy được gì. Vì sao một nghiên cứu cho thấy thu hoạch học tập vẫn có thể bỏ sót việc công cụ đó rất khó chịu khi dùng trong thực tế?
- Trước khi đọc phần phương pháp, bạn sẽ tìm hiểu xem một [[intelligent-tutoring|gia sư AI]] có gây khó hiểu, bực bội hay dễ sai cho người học hay không bằng cách nào? Bạn sẽ thực sự làm gì hoặc quan sát gì — và báo cáo hài lòng của chính người dùng sẽ bỏ sót điều gì mà quan sát cẩn thận sẽ bắt được?
- Nói thành lời (think-aloud) là một phương pháp cốt lõi: người dùng nói ra suy nghĩ của mình trong khi làm việc, phơi bày sự khó hiểu và các mô hình tinh thần theo thời gian thực. Nếu bạn là một người học đang dùng một công cụ AI, bạn sẽ có thể diễn đạt được điều gì về sự khó hiểu của mình mà một khảo sát đơn giản kiểu "bạn có thích nó không?" sẽ không bao giờ ghi nhận được?
- Sự hài lòng [[self-report-measures|do người dùng tự báo cáo]] có thể lệch khỏi hiệu năng khách quan — người ta có thể nói mình thích một công cụ mà công cụ đó đang lặng lẽ làm họ chậm đi, hoặc đánh giá thấp một công cụ thực sự giúp ích. Bạn đã thấy khoảng cách giữa điều người ta nói và điều hành vi của họ cho thấy ở đâu?
- Nghiên cứu khả dụng cho bạn biết một công cụ có dùng được hay không, chứ không cho biết nó có dạy được hay không. Nếu bạn đang đánh giá một công cụ học tập AI, bạn sẽ kết hợp bằng chứng về khả dụng với bằng chứng về học tập như thế nào — và một công cụ vượt qua cả hai vẫn có thể thất bại trong việc gì?

## Giới thiệu

Nghiên cứu khả dụng và UX trả lời những câu hỏi như: Học sinh có thể tự tìm ra cách dùng gia sư AI này không? Công cụ AI có gây khó hiểu, bực bội hay dễ sai không? Nó có khớp với quy trình làm việc của giáo viên hay người học không? Những câu hỏi này là điều kiện tiên quyết cho — và đôi khi là nguyên nhân ẩn của — [[learning-gains|thu hoạch học tập]] (hoặc sự thiếu hụt thu hoạch) được đo trong các nghiên cứu hiệu quả. Một công cụ AI vững về sư phạm nhưng không dùng được sẽ thất bại trong thực tế; bằng chứng khả dụng giải thích vì sao.

## Các phương pháp cốt lõi

- **Giao thức nói thành lời.** Người dùng nói ra suy nghĩ của mình khi thực hiện nhiệm vụ, làm lộ ra sự hiểu, sự khó hiểu và các mô hình tinh thần theo thời gian thực. [[code-anchor-multi-view-visualization|Một nghiên cứu về trực quan hóa mã đa góc nhìn]] và [[learn-framework-responsible-genai-pbl-2026|khuôn khổ LEARN]] dùng nói thành lời để hiểu cách người học tạo nghĩa cho các công cụ có AI hỗ trợ; [[feedback-futures-genai|tương lai của phản hồi]] xem xét cách người học xử lý phản hồi do AI tạo ra.
- **Nghiên cứu người dùng.** Các đánh giá có cấu trúc dựa trên nhiệm vụ đo hiệu quả, tỉ lệ lỗi, sự hài lòng và mức hoàn thành. [[rhaimi-productivemath-2025|ProductiveMath]] đánh giá tính khả dụng của một ứng dụng [[generative-ai|AI sinh tạo]] trong việc hỗ trợ giảng dạy theo [[productive-failure|thất bại có ích]]; [[supplynet-visual-exploratory-learning|SupplyNet]] thực hiện một nghiên cứu người dùng về một công cụ học tập khám phá trực quan; [[llm-chatbots-cs-multiple-choice|chatbot LLM cho câu hỏi trắc nghiệm môn khoa học máy tính]] đánh giá chất lượng tương tác.
- **Phỏng vấn và quan sát.** Các cuộc phỏng vấn khả dụng định tính và quan sát ghi lại trải nghiệm người dùng, sở thích và những điểm khó chịu. [[icub-humanoid-storytelling-llm-hri-2025|Một nghiên cứu khả dụng về robot hình người kể chuyện]] dùng đánh giá có cấu trúc để hỏi liệu [[parents-and-families|phụ huynh]] có cho phép robot tương tác với một đứa trẻ hay không; [[genai-architectural-design-studios|AI trong các studio thiết kế]] quan sát và phỏng vấn sinh viên dùng AI trong công việc thiết kế thực chất.
- **Đánh giá khả dụng có hệ thống.** Đánh giá theo heuristic, duyệt nhận thức (cognitive walkthrough) và các thước đo UX dựa trên bảng hỏi (ví dụ SUS) đánh giá tính khả dụng một cách có hệ thống theo những tiêu chí đã được thiết lập.

## Nghiên cứu khả dụng xuất hiện thế nào trong tài liệu

- **Đánh giá công cụ học tập AI.** [[rhaimi-productivemath-2025|ProductiveMath]], [[supplynet-visual-exploratory-learning|SupplyNet]] và [[anvil-ai-educational-animations|hoạt hình giáo dục]] được đánh giá về tính khả dụng và UX.
- **Tương tác người–robot và [[conversational-ai|AI hội thoại]].** [[icub-humanoid-storytelling-llm-hri-2025|Nghiên cứu về robot hình người kể chuyện]] là một nghiên cứu khả dụng tường minh về tương tác được [[llm|LLM]] vận hành; [[conversational-ai-agents-umbrella-review-2026|một tổng quan ô về các tác tử AI hội thoại]] xác định tính khả dụng và chất lượng tương tác là một chủ đề lặp lại.
- **Thiết kế và tinh chỉnh.** Các phát hiện về khả dụng nuôi dưỡng thiết kế lặp (xem [[design-thinking|tư duy thiết kế]] và [[learning-design|thiết kế học tập]]), cải thiện công cụ trước hoặc song song với việc kiểm định hiệu quả.
- **Các thuộc tính khả dụng như một chẩn đoán thất bại thiết kế.** [[aref-designed-to-fail-agent-usability-typology-2026|Aref (2026)]] hướng năm thuộc tính của Nielsen — khả năng học được, hiệu quả, khả năng ghi nhớ, lỗi và sự hài lòng — vào các tác tử AI trong giáo dục. Lập luận của bà là một khoảng trống ở bất kỳ thuộc tính nào trong số đó là một thất bại học tập được xây sẵn vào chính hiện vật, chứ không phải việc người học dùng sai nó. Kiểu phân loại này mang tính khái niệm và không đưa ra thước đo nào.
- **Một công cụ đo xuyên các bối cảnh, và trần giới hạn nó.** [[mendonca-llm-feedback-perceived-usefulness-programming-2026|Mendonça và cộng sự (2026)]] giữ nguyên lĩnh vực, nhiệm vụ và công cụ đo trong khi trình độ học vấn thay đổi, vì thế đánh giá của 144 sinh viên về 893 câu trả lời phản hồi và 237 báo cáo so sánh các bối cảnh chứ không phải các lĩnh vực — và chỉ có độ chính xác được cảm nhận là khác nhau giữa các trình độ. Nghiên cứu cũng gọi tên giới hạn của kiểu đánh giá người dùng này: 72.2 đến 86.4 phần trăm sinh viên đạt trung bình ít nhất 4 trên 5, và các tác giả nêu rõ rằng những khác biệt không có ý nghĩa thống kê của họ không thiết lập được sự tương đương vì không có biên độ nào được đặt trước.
- **Thiết kế người đánh giá được báo cáo như một phần của phát hiện.** [[bespoke-industry-personalized-lecture-videos-2026|Puech và cộng sự (2026)]] cho 25 chuyên gia phù hợp lĩnh vực đánh giá 92 bài giảng được tạo lại dựa trên một [[rubrics|thang tiêu chí]] neo vào "chất lượng của một bài giảng [[online-teaching-and-learning|MOOC]] tiêu chuẩn", phân mỗi video cho một người đánh giá duy nhất (k = 1) để trải hội đồng ra nhiều bài giảng hơn thay vì thu thập các đánh giá lặp lại. Sự đánh đổi được mô hình hóa chứ không bị che giấu: một mô hình hệ số chặn ngẫu nhiên quy khoảng 35 phần trăm phương sai dư cho người đánh giá (ICC = 0.35) và các khoảng được nhóm theo người đánh giá, đó là cách một hội đồng chuyên gia có thể báo cáo "87 phần trăm đạt hoặc vượt mức chuẩn" kèm một khoảng ước lượng trung thực.

## Quan hệ với các nhóm nghiên cứu khác

Nghiên cứu khả dụng chia sẻ các phương pháp thu thập dữ liệu với [[qualitative-research|nghiên cứu định tính]] (phỏng vấn, quan sát, nói thành lời) nhưng khác ở *mục đích*: nghiên cứu định tính diễn giải ý nghĩa và trải nghiệm để xây dựng sự hiểu biết và lý thuyết, trong khi nghiên cứu khả dụng đánh giá một hiện vật theo các tiêu chí khả dụng/UX. Nó cũng chồng lấn với [[ai-ed-evaluation|đánh giá AI trong giáo dục]] (đánh giá xem một hệ thống có hoạt động không) và với [[educational-measurement|đo lường]] (định lượng các cấu trúc khả dụng). Tính khả dụng được coi là một nhánh phương pháp riêng nhưng có liên hệ — liên quan đến [[human-ai-collaboration|hợp tác người–AI]], [[student-experience|trải nghiệm sinh viên]], và việc thiết kế các công cụ học tập AI hiệu quả. Xem [[research-methods-aied|phương pháp nghiên cứu]] để biết nó nằm ở đâu trong bức tranh phương pháp rộng hơn.

## Điểm mạnh và hạn chế

- **Điểm mạnh:** xác định trực tiếp những rào cản khả dụng ngăn cản việc tiếp nhận và học tập; đưa ra hướng dẫn thiết kế có thể hành động; bổ trợ cho nghiên cứu hiệu quả và nghiên cứu định tính bằng cách giải thích *vì sao* một công cụ hoạt động hay thất bại khi được dùng; tương đối nhanh và rẻ so với các thực nghiệm quy mô lớn.
- **Hạn chế:** các phát hiện về khả dụng không thiết lập được hiệu ứng học tập (một công cụ dùng được vẫn có thể không dạy được gì); mẫu nhỏ và bối cảnh gắn với nhiệm vụ cụ thể hạn chế khả năng khái quát; sự hài lòng tự báo cáo có thể lệch khỏi hiệu năng khách quan; phụ thuộc vào nhà nghiên cứu và thiết kế nhiệm vụ.

## Những hiểu lầm phổ biến

**"Một hệ thống dùng được là một hệ thống giáo dục tốt."** Nghiên cứu khả dụng đề cập đến tương tác giữa con người và hệ thống, không phải kết quả học tập, và hai điều này tách rời nhau theo cả hai hướng: một công cụ mạnh mẽ về sư phạm có thể bị bỏ vì gây bực bội, và một công cụ không có ma sát có thể không dạy được gì. Sự dễ dùng là điều kiện tiên quyết để được dùng, không phải bằng chứng rằng việc dùng đó đáng giá.

**"Khả dụng là một hoạt động đánh bóng vào cuối quá trình phát triển."** Đó là một nhóm phương pháp với những kỹ thuật cốt lõi — quan sát, phân tích nhiệm vụ, nói thành lời, duyệt theo heuristic — định hình thiết kế chứ không phải hoàn thiện nó. Việc phát hiện ma sát sau khi [[pedagogy|sư phạm]] đã được chốt thường dẫn đến hoặc là thiết kế lại giao diện quanh vấn đề đó, hoặc là từ bỏ công cụ.

**"Những học sinh bỏ một công cụ là thiếu động cơ."** Việc bỏ thường là cách đọc đúng của người dùng về một chi phí tương tác mà nhà thiết kế chưa từng đo. Vì một công cụ không ai dùng thì không thể có tác động, nên tỉ lệ bỏ đi tự nó là một kết quả giáo dục.

**"Kiểm định khả dụng giống với việc đo lường học tập."** Chúng trả lời những câu hỏi khác nhau và không cái nào thay thế được cái kia; kiểu thất bại là coi một trong hai là đủ cho việc tiếp nhận.
