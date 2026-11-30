---
title: "Nghiên cứu dựa trên thiết kế (Design-Based Research)"
created: "2026-11-30T10:37:34-05:00"
updated: "2026-11-30T10:37:34-05:00"
type: concept
research_method: [literature review]
confidence: high
methods: [design-based-research, research-methods-aied]
connected_concepts: [research-methods-aied, rct, quantitative-research, qualitative-research, mixed-methods-research, usability-research, learning-design, educational-measurement, learning-gains, limitations-in-aied-research, theory-development-aied, learning-sciences]
connected_articles: [ai-assisted-collaborative-learning-model-dbr, genai-literacy-training-teacher-education-dbr-2026, crompton-faculty-technology-integration-standards-2026, human-centered-ai-teacher-educators-2026, new-systems-of-learning-for-distance-learning-institutions-a-six-study-review-of, critical-thinking-genai-scaffolding, science-integrated-ai-literacy-curriculum-dbr-2026, play-ai-pre-k-kindergarten-ai-literacy-2026, yasar-llms-iterative-pedagogical-design-2026]
translation_of: "concepts/design-based-research"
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

> **Nghiên cứu dựa trên thiết kế (DBR)** — một cách tiếp cận phương pháp luận thiết kế, triển khai và tinh chỉnh lặp đi lặp lại một can thiệp giáo dục trong những bối cảnh đích thực, luân chuyển giữa lý thuyết, thiết kế và thực tiễn thế giới thực để tạo ra đồng thời một hiện vật có thể sử dụng và những nguyên lý thiết kế đã được kiểm chứng. Trong [[ai-education|AI trong giáo dục]], DBR là phương pháp được lựa chọn để phát triển các môi trường học tập AI, các mô hình [[pedagogy|sư phạm]] và các chương trình đào tạo [[teacher-role|giáo viên]] phải vận hành được trong thực tế lộn xộn của lớp học — đánh đổi quyền kiểm soát nhân quả của [[rct|thực nghiệm]] lấy tính đích thực sinh thái và sự tinh chỉnh lặp.

## Những câu hỏi cần cân nhắc

- Nghiên cứu dựa trên thiết kế thiết kế, triển khai và tinh chỉnh lặp đi lặp lại một can thiệp trong lớp học thực, luân chuyển giữa lý thuyết và thực tiễn. Điều đó khác căn bản với một thực nghiệm có kiểm soát ở đâu — và vì sao một nhà nghiên cứu lớp học có thể thích nó hơn?
- DBR cố ý đánh đổi quyền kiểm soát nhân quả lấy tính đích thực sinh thái. Nếu bạn không thể nói chắc ĐIỀU GÌ đã tạo ra một thu hoạch học tập, thì tri thức thu được vẫn còn giá trị ở chỗ nào?
- DBR tạo ra hai thứ cùng lúc: một hiện vật có thể sử dụng và những nguyên lý thiết kế đã được kiểm chứng. Trong hai đầu ra đó, cái nào quan trọng hơn với bạn — một công cụ vận hành được, hay một nguyên lý bạn có thể áp dụng ở nơi khác?
- Một điểm mạnh của DBR là tính liên quan thực tiễn cao; một hạn chế là các phát hiện bị ràng buộc vào bối cảnh và khó khái quát hóa. Khi nào bạn sẽ tin một phát hiện DBR đủ để áp dụng nó trong một bối cảnh rất khác?
- Không có một thước đo kết quả có kiểm soát, không được hỗ trợ, các thu hoạch học tập trong DBR có thể phản ánh chính vấn đề "hiệu năng bị AI thổi phồng" mà nó đang nghiên cứu. Bạn sẽ thiết kế một nghiên cứu DBR thế nào để những thu hoạch được báo cáo thực sự có nghĩa là học tập, chứ không phải hiệu năng có hỗ trợ?

## Giới thiệu

DBR là một truyền thống *thiết kế*, không phải một truyền thống dữ liệu: nó không khớp gọn vào đối lập [[quantitative-research|định lượng]]/[[qualitative-research|định tính]]/thực nghiệm. Nó cố ý kết hợp các yếu tố của cả ba — thu thập cả dữ liệu kết quả lẫn dữ liệu quá trình qua nhiều chu trình lặp — để trả lời câu hỏi *"làm thế nào để chúng ta thiết kế môi trường học tập AI này sao cho nó vận hành được trong thực tiễn?"* thay vì *"liệu X có gây ra Y không?"*. Nó gắn bó chặt chẽ với [[learning-design|thiết kế học tập]] (thứ xác định [[design-thinking|quy trình thiết kế]]) và với [[usability-research|đánh giá khả dụng]] (thứ nuôi dưỡng sự tinh chỉnh), nhưng được phân biệt bởi tính chất bền bỉ, dẫn dắt bởi lý thuyết và đa chu trình, cùng mục tiêu kép là cải thiện thực tiễn *và* tạo ra lý thuyết.

## Chu trình DBR

DBR không phải một thiết kế đơn lẻ mà là một vòng lặp, thường bao gồm:

1. **Phân tích nhu cầu** — hiểu vấn đề, bối cảnh và người học trong những môi trường đích thực.
2. **Thiết kế** — phát biểu rõ một can thiệp cùng lý lẽ lý thuyết nền tảng của nó.
3. **Triển khai** — đưa can thiệp vào một lớp học hoặc chương trình thực.
4. **Tinh chỉnh** — phân tích dữ liệu, sửa đổi thiết kế và lặp lại (thường qua nhiều chu trình).
5. **Đầu ra lý thuyết và hiện vật** — tạo ra cả một can thiệp có thể sử dụng lẫn những nguyên lý thiết kế có thể khái quát hoặc một mô hình đã được kiểm chứng.

Ví dụ chuẩn mực trong AIEd là [[ai-assisted-collaborative-learning-model-dbr|nghiên cứu Mô hình Học tập Cộng tác có AI hỗ trợ (AACL)]], đã chạy một chu trình DBR bốn pha — phân tích nhu cầu, thiết kế mô hình, triển khai trong lớp học tám tuần với sinh viên đại học Indonesia, và tinh chỉnh mô hình — lặp trên một chu trình học tập bốn giai đoạn (nhận diện vấn đề → hỏi đáp [[collaborative-learning|cộng tác]] có AI hỗ trợ → [[problem-solving|giải quyết vấn đề]] cộng tác → phản tư và trình bày).

## DBR xuất hiện thế nào trong nghiên cứu

- **Phát triển các mô hình học tập.** [[ai-assisted-collaborative-learning-model-dbr|Nghiên cứu Mô hình AACL]] dùng DBR để phát triển và đánh giá một mô hình học tập cộng tác có AI hỗ trợ, nhắm tới [[critical-thinking|tư duy phê phán]] và giải quyết vấn đề trong [[higher-ed|giáo dục đại học]].
- **Xây dựng chương trình đào tạo giáo viên về năng lực AI.** [[genai-literacy-training-teacher-education-dbr-2026|Le và cộng sự]] phát triển và đánh giá một can thiệp đào tạo năng lực [[generative-ai|GenAI]] theo DBR cho sinh viên [[teacher-education|sư phạm]]; [[human-centered-ai-teacher-educators-2026|Baran và cộng sự]] dùng DBR trong giai đoạn 2023–2025 để thiết kế việc học nghề nghiệp về [[ai-literacy|năng lực AI]] phê phán, đặt nền trên các nguyên lý AI lấy con người làm trung tâm.
- **Thiết kế các chuẩn mực [[governance|thể chế]].** [[crompton-faculty-technology-integration-standards-2026|Crompton và cộng sự]] dùng DBR qua hai chu trình vĩ mô lặp lại với 114 người tham gia để phát triển sáu chuẩn mực tích hợp công nghệ cho giảng viên.
- **Triển khai hệ thống lặp.** [[new-systems-of-learning-for-distance-learning-institutions-a-six-study-review-of|Rienties và cộng sự]] mô tả sáu nghiên cứu DBR lặp (18 tháng, 498 người tham gia) triển khai trợ lý AI AIDA của Open University bằng cách tiếp cận hệ thống nhúng.
- **[[scaffolding|Giàn giáo]] và thiết kế can thiệp.** [[critical-thinking-genai-scaffolding|Giàn giáo tư duy phê phán bằng GenAI]] và các nghiên cứu phát triển can thiệp khác dùng DBR để thiết kế và tinh chỉnh các giàn giáo dựa trên AI.
- **[[curriculum-design|Thiết kế chương trình]] do thanh niên và chuyên gia dẫn dắt.** [[science-integrated-ai-literacy-curriculum-dbr-2026|Moore và cộng sự (2026)]] dùng một quá trình DBR hai năm với một hội đồng cố vấn gồm thanh niên và chuyên gia AI để thiết kế chương trình [[ai-literacy|năng lực AI]] / ML tích hợp khoa học cho trung học, tinh chỉnh thiết kế qua các khóa và đo lường thu hoạch kiến thức ML — một ví dụ về DBR như đồng thiết kế có sự tham gia, tích hợp tiếng nói của thanh niên vào chu trình thiết kế.
- **Đồng tinh chỉnh [[rubrics|rubric]] lặp như DBR.** [[yasar-llms-iterative-pedagogical-design-2026|Yaşar và cộng sự (2026)]] minh họa tính chất tinh chỉnh lặp của DBR khi áp dụng vào chính công cụ đánh giá. Họ coi rubric như một hiện vật thiết kế có thể sửa đổi và lặp qua quá trình đồng tinh chỉnh với một [[llm|LLM]] — làm rõ các mô tả năng lực và chấp nhận một cách tường minh các chỉ báo học tập ngầm — qua đó nâng mức đồng thuận giữa LLM và con người trên 80 poster thiết kế của sinh viên từ 54.75% lên 81.25% (Cronbach's Alpha 0.393 → 0.798). Nghiên cứu định vị rubric như một giao diện trung gian giữa ý định sư phạm của con người và suy luận của máy, và cách [[prompt-engineering|đặt prompt]] theo vai (giảng viên, người phản biện đồng đẳng, người phản biện tài trợ) cho thấy các lựa chọn thiết kế định hình đầu ra đánh giá ra sao — một minh chứng kiểu DBR rằng công cụ đánh giá, chứ không chỉ can thiệp, là một đối tượng thiết kế.
- **Đồng thiết kế năng lực AI cho mầm non.** [[play-ai-pre-k-kindergarten-ai-literacy-2026|Lee (2026)]] dùng DBR để đồng thiết kế, thí điểm và tinh chỉnh chương trình Play With AI (PL-AI) qua nhiều chu trình lặp với hai giáo viên pre-K và hai giáo viên [[early-childhood-elementary-ai-education|mẫu giáo]], dựa trên khảo sát giáo viên, 32 giờ video lớp học, ghi chép thực địa và bản ghi các cuộc họp thiết kế. Nghiên cứu ghi lại cách DBR hỗ trợ việc tinh chỉnh lặp các hoạt động năng lực AI phù hợp với mức phát triển và tạo ra những nguyên lý thiết kế có thể chuyển giao (vui chơi [[embodied-learning|thể hiện qua thân thể]], lập trình hữu hình, đối thoại có hướng dẫn, đồng thiết kế với giáo viên).
- **Đánh giá của chuyên gia như bằng chứng tinh chỉnh — và một phát biểu phạm vi trung thực.** [[teaching-rl-humanoid-robotics-high-school-2026|Dong và cộng sự (2026)]] gửi chương trình robot bốn tuyến ban đầu của họ cho năm chuyên gia đánh giá trên tám chiều, rồi sửa lại theo phản hồi: phần triển khai PPO độc lập được chuyển thành nội dung mở rộng và một điều kiện tiên quyết về Python được thêm vào sau khi bốn trong năm chuyên gia nêu vấn đề tải nhận thức. Độ phân tán thúc đẩy các sửa đổi mạnh không kém gì các giá trị trung bình — bối cảnh tạo động lực đạt trung bình 4.00 với SD = 1.73 và một đánh giá đơn lẻ 1/5 — và các tác giả nói thẳng rằng khung đã sửa vẫn chưa được đánh giá, đang chờ dữ liệu sinh viên.
- **Tam giác hóa, và giới hạn nó không thể vượt qua.** [[kenzhebayeva-ai-role-rotation-pedagogical-model-2026|Kenzhebayeva và cộng sự (2026)]] đưa một mô hình luân phiên vai qua năm pha DBR — phân tích vấn đề, thiết kế sư phạm, triển khai, đánh giá, tinh chỉnh — trong tám tuần với 62 người tham gia, tam giác hóa [[reflection|nhật ký phản tư]], phỏng vấn, ghi chép quan sát và sản phẩm do sinh viên tạo ra bằng kiểm chứng chéo với người tham gia. Bài học thiết kế nằm ở điều các tác giả tuyên bố: không có thước đo năng lực trước–sau và không có nhóm so sánh, họ trình bày bằng chứng như mức tham gia trong lúc can thiệp chứ không phải thu hoạch năng lực đã được chứng minh — đúng cái ranh giới mà một thiết kế DBR đa nguồn có thể và không thể vượt qua.

## Điểm mạnh và hạn chế

- **Điểm mạnh:** giá trị sinh thái và tính liên quan thực tiễn cao; tạo ra cả hiện vật có thể sử dụng lẫn lý thuyết; đáp ứng được độ phức tạp của lớp học thực và các công cụ AI đang biến đổi; rất phù hợp để phát triển một mô hình và tinh chỉnh nó dựa trên bằng chứng triển khai đích thực; nắm bắt được cách một can thiệp thực sự vận hành (hoặc thất bại) trong thực tiễn.
- **Hạn chế:** giá trị nội tại yếu (ít hoặc không có nhóm kiểm soát); các phát hiện bị ràng buộc vào bối cảnh và khó khái quát hóa; thời gian dài; khó tách ra yếu tố thiết kế nào đã tạo ra kết quả — DBR chứng minh tính khả thi và sự cải thiện nhưng không thể quy thu hoạch học tập cho một cơ chế cụ thể.

DBR đánh đổi quyền kiểm soát nhân quả của [[rct|thực nghiệm]] lấy tính đích thực sinh thái và sự tinh chỉnh lặp: bằng chứng của nó mạnh nhất ở dạng chứng minh khái niệm và hướng dẫn thiết kế, chứ không phải hiệu lực nhân quả. Đọc các thu hoạch học tập trong DBR đòi hỏi sự [[limitations-in-aied-research|thận trọng]] như với các thiết kế khác — không có một thước đo kết quả có kiểm soát, không được hỗ trợ, các thu hoạch có thể phản ánh chính yếu tố gây nhiễu "hiệu năng bị AI thổi phồng" đã được ghi nhận ở [[learning-gains|thu hoạch học tập]].

## Quan hệ với các phương pháp khác

DBR là phương pháp đặc trưng của [[learning-sciences|khoa học học tập]] — lĩnh vực liên ngành nghiên cứu việc học và việc thiết kế các môi trường học tập, và coi việc xây dựng một can thiệp cùng việc nghiên cứu nó là một hoạt động duy nhất thay vì hai. Nó bổ trợ, chứ không đối địch, với các phương pháp nghiên cứu khác (xem [[research-methods-aied|phương pháp nghiên cứu]] để có bức tranh đầy đủ). Ở nơi [[rct|thực nghiệm]] xác lập quan hệ nhân quả và [[quantitative-research|khảo sát]] xác lập độ rộng, DBR xác lập *tri thức về tính khả thi và thiết kế* — liệu một can thiệp có thể được xây dựng để vận hành trong thực tiễn đích thực hay không và những nguyên lý thiết kế nào hỗ trợ nó. Nó thường đi kèm với [[usability-research|đánh giá khả dụng]] (để tinh chỉnh giao diện) và [[qualitative-research|phương pháp định tính]] (để hiểu người học trải nghiệm can thiệp ra sao). Một chương trình DBR trưởng thành thường kết thúc bằng một [[rct|thử nghiệm hiệu lực]] hoặc một nghiên cứu [[educational-measurement|đo lường]] kiểm tra các hiệu ứng nhân quả của can thiệp đã phát triển ở quy mô lớn. Các chu trình của nó cũng là công cụ tự nhiên của [[learning-environments-as-systems|môi trường học tập như những hệ thống]], nơi một can thiệp được đưa vào ở một tầng phải được nghiên cứu lại ở các tầng khác.

## Những hiểu lầm phổ biến

**"Nghiên cứu dựa trên thiết kế là một phương pháp định tính."** DBR thuộc về một truyền thống *thiết kế* chứ không phải truyền thống dữ liệu: đối lập định lượng/định tính/thực nghiệm không nắm bắt được nó, bởi đơn vị công việc của nó là hiện vật được lặp qua chứ không phải một kế hoạch đo lường duy nhất. Các nghiên cứu trong DBR có thể là định lượng, định tính hoặc thực nghiệm; điều khiến chúng là DBR là việc thiết kế đang được sửa đổi ngay trong lúc phát hiện được tạo ra.

**"Tinh chỉnh lặp khiến thiết kế miễn nhiễm với yếu tố gây nhiễu mà các phương pháp khác phải chịu."** Lặp đổi một mối đe dọa này lấy một mối đe dọa khác. Tinh chỉnh thiết kế giữa nghiên cứu nghĩa là phiên bản cuối khác với phiên bản đã tạo ra bằng chứng ban đầu, nên một khẳng định về "can thiệp" bao trùm nhiều can thiệp. Báo cáo sửa đổi nào tạo ra kết quả nào là trách nhiệm của ngành, và nó thường bị bỏ ngỏ.

**"Vì DBR tạo ra một hiện vật vận hành được, nó đã chứng minh hiệu quả."** Một thiết kế vận hành được ở nơi nó được đồng tạo ra đã chứng minh tính khả thi cục bộ, đó là một khẳng định khác với hiệu quả. Hiện vật mang theo những điều chỉnh dành cho bối cảnh đó, và việc chuyển giao nó là chuyển giao những giả định chưa bao giờ được phát biểu như giả định.

**"Coi một công cụ như hiện vật thiết kế có thể sửa đổi là một sự xa rời DBR."** Đó chính là tính chất lặp của DBR áp dụng vào việc đo lường thay vì vào can thiệp: một nghiên cứu coi bản thân rubric là hiện vật, lặp qua quá trình đồng tinh chỉnh với một [[llm|LLM]]. Sự mở rộng đó đáng ghi nhận vì nó biến chính việc phát triển công cụ thành một phần của bằng chứng.
