---
title: "Nghiên cứu định lượng (Quantitative Research)"
created: "2026-11-30T10:37:34-05:00"
type: concept
assessment: [educational-measurement]
research_method: [survey, experiment]
confidence: high
methods: [quantitative-research, research-methods-aied]
updated: "2026-12-10T23:12:41-05:00"
translation_of: "concepts/quantitative-research"
source_updated: "2026-12-02T19:05:00-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [longitudinal-research, research-methods-aied, qualitative-research, mixed-methods-research, educational-measurement, item-response-theory, rct, learning-gains, student-engagement, self-efficacy, technology-acceptance-model, self-report-measures]
connected_articles: [access-not-enough-ai-tutoring-2026, genai-can-harm-teaching-rct-2026, acceptance-ai-english-tools-2026, tian-genai-learning-adoption-pathways-2026, teacher-education-ai-literacy-sdt-2026, jin-glat-genai-literacy-assessment, ai-lms-middle-school-longitudinal, adaptive-pretesting-retention, synthetic-educational-data-structural-fidelity-2026, liu-course-integrated-ai-tutoring-rct-2026, sriram-ethical-ai-medical-education-bibliometric-2026, li-nursing-genai-interaction-self-regulated-learning-2026, wang-ai-disruption-design-innovation-competence-2026, callejon-gil-explainable-ai-entrepreneurial-intention-2026]
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Nghiên cứu định lượng** — nhóm các phương pháp thực nghiệm thu thập và phân tích dữ liệu *số* để mô tả các mẫu hình, kiểm định các mối quan hệ và ước lượng hiệu ứng nhân quả. Trong [[ai-education|AI trong giáo dục]], các phương pháp định lượng định lượng hóa liệu và bằng cách nào các công cụ AI ảnh hưởng đến [[learning-gains|kết quả học tập]], [[student-engagement|mức độ tham gia]], [[motivation|động cơ]] và [[self-efficacy|tự hiệu quả]], đồng thời mô hình hóa các cơ chế tâm lý và hành vi của việc dùng AI. Chúng cung cấp độ bao phủ, độ chính xác và sức mạnh suy luận nhân quả mà [[qualitative-research|các phương pháp định tính]] đánh đổi để lấy độ sâu và bối cảnh.

## Những câu hỏi cần cân nhắc

- "Sinh viên dùng [[intelligent-tutoring|gia sư AI]] đạt điểm cao hơn" — trước khi đọc tiếp, đây là một khẳng định về nhân quả hay về tương quan, và một bằng chứng duy nhất nào sẽ chuyển cái này thành cái kia?
- Một khảo sát cắt ngang có thể kiểm định một mô hình trung gian phức tạp mà vẫn không bao giờ xác lập được nhân quả. Vì sao hai biến có thể tương quan trong một khảo sát ngay cả khi không biến nào gây ra biến kia? Bạn có thể nghĩ ra cách nào để thực sự bị dẫn dắt sai bởi một tương quan như vậy trong giáo dục không?
- Các công cụ định lượng chỉ tốt bằng những gì chúng đo, và công cụ có thể đo sai cấu trúc. Khi bạn điền một khảo sát tự báo cáo về "sự tự tin" hay "mức độ tham gia", nó thực sự có thể đang nắm bắt điều gì khác, và bạn sẽ tìm ra bằng cách nào?
- Một RCT phân bổ ngẫu nhiên người học vào các điều kiện để ước lượng hiệu ứng nhân quả. Điều gì làm cho phân bổ ngẫu nhiên trở nên mạnh mẽ, và những vấn đề thực tiễn và đạo đức nào nảy sinh khi "can thiệp" là một công cụ AI có thể hữu ích mà một số sinh viên lại bị từ chối?
- Các thiết kế dọc theo dõi cùng một nhóm người học theo thời gian — thiết yếu để phân biệt hiệu năng bị AI thổi phồng với việc học bền vững. Vì sao một ảnh chụp đơn lẻ với điểm cao lại không thể cho thấy liệu việc học có thực sự diễn ra hay không?
- Công trình định lượng cung cấp độ bao phủ và sức mạnh nhân quả; công trình định tính cung cấp độ sâu và ý nghĩa. Trước khi đọc phần ghép cặp, theo bạn con số một mình đã có khả năng dẫn bạn sai lệch nhất ở đâu trong một khẳng định về học tập, và bạn sẽ thêm phương pháp nào để kiểm tra điều đó?

## Giới thiệu

Nghiên cứu định lượng trải từ các thiết kế mô tả (đo tần suất xuất hiện và các mẫu hình), các thiết kế tương quan/quan sát (kiểm định quan hệ giữa các biến), đến các thiết kế thực nghiệm và bán thực nghiệm (ước lượng hiệu ứng nhân quả). Điều thống nhất chúng là việc quy giản có hệ thống các quan sát thành con số, được phân tích bằng thống kê, và ưu tiên dành cho **độ tin cậy, độ hiệu lực và khả năng khái quát hóa** — những mối quan tâm cốt lõi của [[educational-measurement|đo lường giáo dục]].

## Các hướng tiếp cận định lượng chính

### Thiết kế dọc và thiết kế bảng

Việc đo lặp lại trên cùng một nhóm người học biến một tương quan thành một quỹ đạo: các mô hình bảng tách một đặc điểm ổn định khỏi sự thay đổi theo từng thời điểm, và các mô hình tăng trưởng ước lượng hình dạng và tốc độ thay đổi qua các đợt. Các họ thiết kế, những mối đe dọa cắn vào trong các nghiên cứu AI (mất mẫu, công cụ trôi, hiệu năng có hỗ trợ) và những ví dụ mạnh hơn được trình bày ở [[longitudinal-research|nghiên cứu dọc]].

### Nghiên cứu khảo sát và tương quan
Các khảo sát cắt ngang đo thái độ, nhận thức, động cơ, [[self-efficacy|tự hiệu quả]] và mức độ chấp nhận công nghệ do người trả lời tự báo cáo, thường được mô hình hóa bằng hồi quy hoặc mô hình phương trình cấu trúc (SEM/PLS-SEM) để kiểm định các quan hệ và biến trung gian đã được giả thuyết. Những nghiên cứu này chi phối tài liệu, đặc biệt với các câu hỏi về chấp nhận, động cơ và cơ chế tâm lý. [[acceptance-ai-english-tools-2026|Mức độ chấp nhận các công cụ tiếng Anh có AI hỗ trợ]] xây dựng trên [[technology-acceptance-model|TAM]] bằng SEM; [[tian-genai-learning-adoption-pathways-2026|lộ trình tiếp nhận GenAI]] dùng PLS-SEM, fsQCA và bản đồ quan trọng–hiệu năng; [[teacher-education-ai-literacy-sdt-2026|năng lực AI của giáo viên]] dùng các khảo sát đã được kiểm định nhân tố, đặt nền trên [[self-determination-theory|lý thuyết tự quyết]].

- **Điểm mạnh:** mẫu lớn; độ bao phủ rộng với chi phí thấp; kiểm định được các mô hình trung gian phức tạp; khả thi với những thái độ khó quan sát.
- **Hạn chế:** dữ liệu cắt ngang không thể xác lập nhân quả; thiên lệch tự báo cáo; lấy mẫu thuận tiện hạn chế khả năng khái quát hóa; các biến trung gian được suy ra từ hiệp phương sai chứ không từ thao tác thực nghiệm. Xem [[self-report-measures|các thước đo tự báo cáo]] để biết cách xử lý những hạn chế này từ phía công cụ.
- **Một mô hình trung gian bão hòa không thể kiểm định chính thứ tự của nó.** Một khảo sát một đợt trên 1,020 sinh viên điều dưỡng chia một hiệu ứng tổng 1.36 thành hiệu ứng trực tiếp 0.92 và hiệu ứng gián tiếp 0.44 qua [[self-regulated-learning|học tập tự điều chỉnh]], chiếm 32.35% tổng, với một mô hình có số tham số tự do bằng số hiệp phương sai quan sát được và do đó tái tạo dữ liệu một cách tất yếu về mặt cấu trúc ([[li-nursing-genai-interaction-self-regulated-learning-2026|Li và cộng sự (2026)]]).
- **Một nhãn "một phần" có thể dựa trên một khoảng tin cậy gần chạm mức không.** Trong 438 sinh viên đại học Trung Quốc, đường dẫn trực tiếp từ việc dùng AI đến hiệu năng chạy ở β = 0.18, 95% CI (0.02, 0.34) ([[yuan-ai-assisted-learning-engagement-performance-2026|Yuan và cộng sự (2026)]]).
**Một hiệu ứng gián tiếp tổng gần bằng không có thể che giấu hai đường dẫn còn sống.** Trong một đợt tự báo cáo của 568 sinh viên thiết kế, mối liên hệ gián tiếp chạy 0.0929 qua định hướng thúc đẩy và -0.0884 qua định hướng phòng ngừa, cộng lại thành 0.0045 trong khi đường dẫn trực tiếp mang 98.7% tổng ([[wang-ai-disruption-design-innovation-competence-2026|Wang và cộng sự (2026)]]).

### Nghiên cứu thực nghiệm và bán thực nghiệm
Thực nghiệm phân bổ ngẫu nhiên người học vào các điều kiện (ví dụ gia sư AI so với gia sư con người, hoặc có giàn giáo AI so với không được hỗ trợ) để ước lượng hiệu ứng nhân quả lên kết quả. **Các thử nghiệm đối chứng ngẫu nhiên ([[rct|RCT]])** là chuẩn vàng về độ hiệu lực nội tại. [[access-not-enough-ai-tutoring-2026|Một nghiên cứu thực địa ngẫu nhiên về hỗ trợ của con người cộng với gia sư AI]] và [[genai-can-harm-teaching-rct-2026|một RCT về AI sinh tạo trong giảng dạy]] dùng phân bổ để tách riêng hiệu ứng nhân quả. Các thiết kế **bán thực nghiệm** (trước/sau, nhóm được ghép cặp không ngẫu nhiên) khả thi hơn trong những lớp nguyên vẹn nhưng yếu hơn về khẳng định nhân quả.

[[kestin-ai-tutoring-outperforms-active-learning-rct-2025|Kestin và cộng sự (2025)]] chọn một thiết kế bắt chéo trong-chủ-thể: mỗi sinh viên gặp cùng một nội dung vật lý hai lần, một lần trong một bài học [[active-learning|học tập chủ động]] trên lớp và một lần qua chính gia sư AI của học phần, với các bài kiểm tra trước và sau quanh mỗi lần, nên mỗi người học là đối chứng của chính mình và các khác biệt giữa người được triệt tiêu.

- **Điểm mạnh:** suy luận nhân quả mạnh nhất; đo lường kết quả sạch; hỗ trợ ước lượng kích thước hiệu ứng và các khẳng định về hiệu lực.
- **Hạn chế:** tốn kém và chậm; các điều kiện nhân tạo làm giảm giá trị sinh thái; công cụ AI thay đổi nhanh khiến thực nghiệm nhanh chóng lỗi thời; mẫu nhỏ làm yếu khả năng phát hiện hiệu ứng; các ràng buộc đạo đức về việc từ chối cung cấp công cụ hữu ích.
- **Một thử nghiệm tiếp cận được phân bổ theo nhóm cần kiểm tra mức độ sử dụng thực tế.** Với khoảng 15% sinh viên trong các lớp được can thiệp từng dùng gia sư, ước lượng theo ý định điều trị của nghiên cứu phản ánh hiệu ứng của việc giới thiệu công cụ — bao gồm cả sự cho phép và sự thay thế mà nó mang theo — chứ không phải hiệu ứng riêng rẽ của các phiên học cá nhân ([[liu-course-integrated-ai-tutoring-rct-2026|Liu và cộng sự (2026)]]).

### Nghiên cứu dọc
Các thiết kế dọc theo dõi cùng một nhóm người học theo thời gian, nắm bắt sự thay đổi, sự tăng trưởng và việc học bền vững mà đo lường tại một thời điểm bỏ sót. [[ai-lms-middle-school-longitudinal|Một nghiên cứu dọc trên LMS]] theo dõi sinh viên qua một năm học. Các thiết kế dọc là thiết yếu để phân biệt hiệu năng bị AI thổi phồng với [[genai-performance-vs-learning|việc học bền vững]].

Các so sánh giữa các bộ dữ liệu cần một điểm làm việc cố định: một kiểm tra cấu trúc trên dữ liệu giáo dục tổng hợp phát hiện rằng việc phân tích mỗi bộ dữ liệu tại ngưỡng riêng của nó đã đảo ngược một tương phản vốn giữ nguyên tại một điểm làm việc chung, và rằng phép so sánh thay thế của nó chỉ cần dữ liệu tổng hợp cùng các hoán vị của chính nó - một giả thuyết không (null) xây dựng bằng phép hoán vị thay vì một ngưỡng tuyệt đối ([[synthetic-educational-data-structural-fidelity-2026|Inoue & Yasutake (2026)]]).

### Định lượng tính toán và trắc nghiệm tâm lý
Các phương pháp định lượng cũng bao gồm việc đo trực tiếp các cấu trúc bằng công cụ — lĩnh vực của [[educational-measurement|đo lường giáo dục]] và [[item-response-theory|lý thuyết đáp ứng câu hỏi]]. [[jin-glat-genai-literacy-assessment|GLAT]] là một công cụ định lượng 20 mục được kiểm định bằng IRT; [[educational-measurement|các công cụ đo lường]] về [[ai-literacy|năng lực AI]], mức độ chấp nhận và tự hiệu quả cung cấp những thang đo đã được kiểm định mà nghiên cứu khảo sát và thực nghiệm dựa vào.

Phân tích trắc lượng thư mục là một họ định lượng khác: [[sriram-ethical-ai-medical-education-bibliometric-2026|Sriram và cộng sự (2026)]] lập bản đồ 1,403 ấn phẩm về [[medical-education|giáo dục y khoa]] qua các mạng đồng xuất hiện quốc gia, tổ chức và từ khóa, đọc hình dạng của một lĩnh vực tài liệu thay vì thẩm định các nghiên cứu của nó — điều khiến kết luận của họ, rằng học thuật về [[governance|quản trị]] chưa theo kịp việc kiểm thử năng lực, trở thành một khẳng định về lĩnh vực chứ không phải về việc học.

## Nghiên cứu định lượng xuất hiện thế nào trong AI và giáo dục

- **Các khẳng định về hiệu lực và nhân quả.** RCT và bán thực nghiệm kiểm định liệu các công cụ AI có cải thiện việc học hay không ([[access-not-enough-ai-tutoring-2026|Robinson và cộng sự, 2026]], [[genai-can-harm-teaching-rct-2026]], [[adaptive-pretesting-retention|Akgun và cộng sự (2026)]]).

- **Đăng ký trước và tái lập.** [[chatbot-outreach-course-performance-2026|Meyer và cộng sự (2026)]] nêu các giả thuyết và kế hoạch phân tích trước khi tiến hành thử nghiệm và gộp phép so sánh ngẫu nhiên qua hai học kỳ và hai học phần bất đồng bộ lớn, nên ước lượng dựa trên một kế hoạch cố định và một lần tái lập thay vì một mẫu đơn lẻ.
- **Mô hình hóa cơ chế.** SEM/PLS-SEM kiểm định các biến trung gian và biến điều tiết của việc tiếp nhận AI và việc học ([[tian-genai-learning-adoption-pathways-2026|Tian và cộng sự (2026)]], [[acceptance-ai-english-tools-2026|Wu và cộng sự (2026)]], [[teacher-education-ai-literacy-sdt-2026|Chiu và cộng sự (2026)]]).

- **Các mô hình bảng tách hiệu ứng trong-người khỏi hiệu ứng giữa-người.** [[genai-reliance-human-agency-collaborative-learning-2026|Wu và Lu (2026)]] ước lượng một mô hình bảng chéo trễ với hệ số chặn ngẫu nhiên trên ba đợt dữ liệu viết cộng tác, tách các khác biệt ổn định giữa sinh viên khỏi thứ tự thời gian trong-người — chính sự phân biệt cho phép đọc mức phụ thuộc tăng lên như đi trước sự sụt giảm của quyền chủ động được cảm nhận chứ không chỉ đi kèm nó.
- **Đo lường và phát triển thang đo.** Việc phát triển và kiểm định công cụ định lượng được ghi nhận đầy đủ ([[jin-glat-genai-literacy-assessment|GLAT]], [[educational-measurement|đo lường giáo dục]]).

- **Hiệu năng so với việc học bền vững.** [[barcaui-chatgpt-cognitive-crutch-knowledge-retention-2025|Barcaui (2025)]] phân bổ ngẫu nhiên 120 sinh viên vào việc học có AI hỗ trợ hoặc học truyền thống và đo khả năng ghi nhớ bằng một bài kiểm tra bất ngờ 20 câu 45 ngày sau can thiệp, nên kết quả là những gì còn lại sau độ trễ chứ không phải những gì xuất hiện ở cuối phiên học.

## Điểm mạnh và hạn chế

- **Điểm mạnh:** độ chính xác và sức mạnh thống kê; khả năng khái quát hóa cho các nhóm dân cư đã xác định; suy luận nhân quả (với các thiết kế thực nghiệm); độ bao phủ mẫu lớn hiệu quả; tính tích lũy và so sánh được giữa các nghiên cứu.
- **Hạn chế:** nắm bắt những gì đo được, thường bỏ sót quá trình, ý nghĩa và bối cảnh (xem [[qualitative-research|nghiên cứu định tính]]); thiên lệch tự báo cáo; công cụ có thể đo sai cấu trúc (xem [[educational-measurement|các vấn đề đo lường]]); tương quan không phải nhân quả; có thể nhân tạo và chậm so với tốc độ thay đổi của AI.
- **Việc gộp dữ liệu có thể thất bại ở quy mô tổng quan.** Một tổng quan PRISMA trên 103 nghiên cứu về GenAI trong giáo dục đại học không thực hiện phân tích tổng hợp vì các thiết kế, nhóm so sánh và thước đo quá không đồng nhất, thay vào đó báo cáo mức đồng thuận về loại kết quả ở κ = 0.781 ([[hawi-genai-higher-ed-uses-outcomes-risks-2026|Hawi & Samaha (2026)]]).

Các phương pháp định lượng và [[qualitative-research|định tính]] bổ sung cho nhau — công trình định lượng cung cấp độ bao phủ và sức mạnh nhân quả, công trình định tính cung cấp độ sâu và ý nghĩa. [[mixed-methods-research|Các thiết kế phương pháp hỗn hợp]] kết hợp cả hai. Xem [[research-methods-aied|phương pháp nghiên cứu]] để có so sánh đầy đủ về phương pháp và những tương phản giữa thực nghiệm, khảo sát, định tính và các thiết kế khác.

## Những hiểu lầm phổ biến

- **"Một ước lượng theo ý định điều trị mô tả điều công cụ làm."** Trong một thử nghiệm tiếp cận được phân bổ theo nhóm, nơi **khoảng 15% sinh viên trong các lớp được can thiệp từng dùng gia sư**, ước lượng ITT phản ánh **hiệu ứng của việc giới thiệu** công cụ chứ không phải hiệu ứng của việc dùng nó. Mức sử dụng thấp khiến một con số ITT trở thành một phát biểu về việc triển khai, và việc báo cáo nó như hiệu ứng của công cụ sẽ phóng đại những gì đã được đo.
- **"Hiệu năng trên nhiệm vụ là kết quả."** [[barcaui-chatgpt-cognitive-crutch-knowledge-retention-2025|Barcaui (2025)]] phân bổ ngẫu nhiên **120 sinh viên** vào việc học có AI hỗ trợ hoặc truyền thống và đo **khả năng ghi nhớ** — thiết kế tách hiệu năng tức thời khỏi việc học bền vững. Một nghiên cứu dừng lại ở nhiệm vụ đã đo đại lượng dễ hơn.
- **"So sánh giữa các bộ dữ liệu là chuyện đơn giản."** Một kiểm tra cấu trúc trên dữ liệu giáo dục tổng hợp phát hiện rằng **việc phân tích mỗi bộ dữ liệu tại ngưỡng riêng của nó đã đảo ngược một tương phản vốn giữ nguyên tại một điểm làm việc chung**. Dấu của phép so sánh phụ thuộc vào một lựa chọn phân tích, đúng kiểu mong manh mà một điểm làm việc được đăng ký trước tồn tại để ngăn ngừa.
