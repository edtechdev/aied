---
connected_resources: [lesson-md, liascript, onmicro-ai, teacher-dev]
title: "Nền tảng công nghệ giáo dục (Edtech Platform)"
created: "2026-11-30T10:24:19-05:00"
updated: "2026-12-12T18:02:37-05:00"
connected_faqs: [designing-educational-ai-software]
type: concept
foundations: [ai-education]
pedagogy: [online-teaching-and-learning]
technology: [adaptive-learning, generative-ai, llm, personalized-learning, edtech-platform]
ethics: [equity-in-ai-education]
level: [k 12, higher ed]
confidence: high
translation_of: "concepts/edtech-platform"
source_updated: "2026-12-04T14:25:00-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [personalized-learning, adaptive-learning, intelligent-tutoring, learning-analytics, student-modeling, knowledge-tracing, automated-assessment, formative-assessment, generative-ai, llm, open-source, ai-literacy, student-experience, teacher-role, k-12, higher-ed, equity-in-ai-education, privacy, governance, culturally-relevant-pedagogy, stem-education, educational-technology-developers]
connected_articles: [typology-generative-ai-tools-education-2026, making-ai-tutoring-productive-mastery-math-2026, one-click-away-khanmigo-two-year-school-experiment-2026, access-not-enough-ai-tutoring-2026, oatutor-open-source-adaptive-tutor-2023, mooc-to-maic, ai-lms-middle-school-longitudinal, moreno-guaicha-ai-lms-systematic-review-2026, taklif-ai-interest-based-personalized-assignments, edusim-llm-robotic-simulation-education-2026, teachy-mini-generative-social-robot-higher-ed-2026, hypergamification-game-engine-lms, edtech-design-time-generative-ui, lata-ferpa-compliant-local-llm-autograder, vismatic-secure-sandbox-cs-education, learnmate2-llm-adaptive-learning, privacy-aware-classroom-incident-recognition-2026, raza-farooq-aied-review-2020-2025, credentials-carry-evidence-ai-agents-2026, breideband-community-builder-cobi-2026, xai-teachers-trust-edtech-recommendations-2026, edtech-privacy-deferral-2026, synthetic-educational-data-structural-fidelity-2026]
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Nền tảng công nghệ giáo dục** — các hệ thống số, hệ thống quản lý học tập (LMS), hệ thống dạy kèm và các môi trường [[online-teaching-and-learning|học trực tuyến]] qua đó AI được đưa tới người học và nhà giáo dục. Trong [[ai-education|AI trong giáo dục]], nền tảng là *tầng hạ tầng* quyết định liệu một năng lực AI có tới được sinh viên hay không, nó được triển khai thế nào (mở hay độc quyền, tích hợp hay độc lập), và ai có thể tiếp cận, điều chỉnh và đánh giá nó. Nghiên cứu xem xét nền tảng từ nhiều góc: thiết kế của chúng, các ràng buộc về mức độ sử dụng và gắn kết, quản trị thể chế, và các hàm ý công bằng của chúng.([[access-not-enough-ai-tutoring-2026|Robinson và cộng sự, 2026]]) ([[oatutor-open-source-adaptive-tutor-2023|Pardos và cộng sự, 2023]])

## Những câu hỏi cần cân nhắc

- Hãy nghĩ tới công cụ dạy kèm hay phản hồi AI gần nhất bạn đã gặp. Giờ hãy nghĩ xem nó thực sự "sống" ở đâu — LMS, nền tảng hay ứng dụng đã đóng gói nó. Cái vật chứa đó có vẻ như một phương tiện chuyển giao trung tính, hay các lựa chọn thiết kế của nó (mở hay độc quyền, tích hợp hay độc lập, đám mây hay cục bộ) có thể đã thay đổi những gì bạn làm được với nó?
- Một nghiên cứu phát hiện gần một nửa số sinh viên chưa bao giờ dùng một nền tảng dạy kèm AI được thiết kế tốt, và những người dùng nhiều nghiêng về phía sinh viên có thành tích cao hơn. Nếu một công cụ "về nguyên tắc" hiệu quả nhưng sinh viên không dùng, thì năng lực hay nền tảng mới là vấn đề thực sự? Điều đó sẽ có nghĩa gì cho cách bạn đánh giá công nghệ giáo dục?
- Các nền tảng AI độc quyền có thể giam nhà nghiên cứu trong một số ít hệ thống đóng, trong khi các nền tảng mở như OATutor cho phép bất kỳ ai tách nhánh, thử nghiệm và công bố. Điều gì có thể bị mất — cho nghiên cứu, công bằng và tính tự chủ thể chế — khi giáo dục AI được cung cấp qua các nền tảng đóng, không minh bạch?
- Mô hình kinh doanh của một nền tảng — ai trả tiền, ai sở hữu dữ liệu, điều gì được tối ưu hóa — định hình việc học thực sự diễn ra trên đó đến mức nào? Bạn sẽ nhìn vào đâu để thấy ảnh hưởng đó?
- Một số nền tảng "AI bản địa" mới thay mô hình MOOC một-video-cho-nhiều-sinh-viên bằng một lớp học [[agentic-ai|đa tác tử]] được xây quanh từng người học. Trước khi đọc tiếp, bạn sẽ lo mất đi điều gì khi việc giảng dạy trở thành một-một với các tác tử thay vì một-nhiều với giảng viên?

## Giới thiệu

Nền tảng nằm giữa một mô hình hay năng lực AI và người học. Nó đóng gói việc dạy kèm, đánh giá, phản hồi và hành chính thành một thứ dùng được — và quan trọng là định hình kết quả học tập qua các lựa chọn thiết kế, khả năng tiếp cận và mô hình kinh doanh của nó. Khái niệm trải từ các hệ thống quản lý học tập như Moodle, nền tảng trực tuyến quy mô lớn như MOOC, hệ thống [[intelligent-tutoring|dạy kèm thông minh]] chuyên dụng, tới các nền tảng khóa học tác tử hay AI bản địa đang nổi lên. Gọi tên vật chứa không đồng nghĩa với gọi tên tác giả của nó: nền tảng là hệ thống đã triển khai, trong khi bên liên quan quyết định nó làm gì là [[educational-technology-developers|nhà phát triển công nghệ giáo dục]] — quan trọng ở đây vì các phát hiện dưới đây về mức sử dụng, độ lệch công bằng và mua sắm thường là hệ quả của những lựa chọn thiết kế đưa ra trước khi nền tảng tới lớp học.

## Nền tảng làm gì trong AI giáo dục

Các nền tảng trong AI giáo dục thực hiện một số chức năng riêng biệt:

- **Cung cấp giảng dạy và dạy kèm** — vật chứa cho [[intelligent-tutoring|Dạy kèm AI]] và các hệ thống [[intelligent-tutoring|dạy kèm thông minh]], từ các trợ thủ nhúng trong LMS tới các nền tảng dạy kèm thích ứng độc lập.
- **Quản lý môi trường học tập** — tổ chức khóa học, ghi danh, theo dõi tiến độ và hành chính mà các nền tảng LMS truyền thống cung cấp.
- **Lưu trữ đánh giá và phản hồi** — nơi [[automated-assessment|đánh giá tự động]], [[formative-assessment|đánh giá hình thành]] và các [[feedback|vòng phản hồi]] vận hành.
- **Thu thập và phân tích dữ liệu học tập** — nền tảng cho [[learning-analytics|phân tích học tập]] và [[student-modeling|mô hình hóa người học]].
- **Quản trị tiếp cận và triển khai** — các quyết định về [[open-source|mã nguồn mở]] so với độc quyền, cục bộ so với đám mây, và việc cơ sở nào, người học nào có thể dùng nó.

## Các phát hiện chính từ nghiên cứu

### Mức độ sử dụng, chứ không phải năng lực, thường là ràng buộc quyết định

Một nền tảng có thể hiệu quả về nguyên tắc mà vẫn thất bại trong thực tế nếu người học không dùng nó. Hai [[rct|RCT]] về một nền tảng dạy kèm [[ai-literacy|năng lực AI]] (đọc hiểu) phát hiện **gần một nửa sinh viên nhóm đối chứng chưa bao giờ dùng nền tảng** và người dùng trung bình chỉ dùng 2–5 phút mỗi tuần — thấp hơn nhiều liều lượng cần thiết để tiến bộ về đọc. Một trợ thủ gắn kết trực tiếp làm tăng đáng kể mức sử dụng và gắn kết nhưng không tạo ra tiến bộ về thành tích, và người dùng nền tảng nghiêng về sinh viên có thành tích cao hơn, làm dấy lên lo ngại về công bằng.([[access-not-enough-ai-tutoring-2026|Robinson và cộng sự, 2026]])

Trình tự quan trọng không kém năng lực: một tổng quan trên hơn 100 nghiên cứu AI trong giáo dục (2020–2025) đặt các nền tảng đầu-cuối ở đỉnh của một chồng tiếp nhận, lập luận rằng cơ sở nên giải quyết đánh giá hình thành, năng lực lãnh đạo và chuẩn mực chung trước khi mua nền tảng để mở rộng chúng ([[raza-farooq-aied-review-2020-2025|Raza & Farooq (2025)]]).

Khoảng cách nằm ở cấp độ thông điệp, không phải ở đăng nhập: trong một RCT cụm hai năm, 96% sinh viên đã thử Khanmigo nhưng sinh viên trung vị chỉ nhắn cho nó trong 17% số phiên mà họ mắc lỗi, và ~14,5% số tin nhắn mang một câu hỏi toán học hay bước lập luận thực sự — với chi phí \$15 mỗi sinh viên mỗi năm ([[one-click-away-khanmigo-two-year-school-experiment-2026|Oreopoulos và Low, 2026]]).

Ràng buộc quyết định nằm ở chỗ AI ngồi bên trong nền tảng: trong một thử nghiệm 6.000 học sinh trung học cơ sở, hiệu ứng đo được đến từ các điểm chạm có cấu trúc trong môi trường luyện tập — 2,0 lần dùng "giúp tôi bắt đầu", 2,3 lần dẫn dắt sau khi mắc lỗi và 3,2 lần giải thích từng bước cho mỗi sinh viên đạt mức thành thạo — trong khi chỉ có quyền truy cập AI thì thêm được rất ít ([[making-ai-tutoring-productive-mastery-math-2026|Oreopoulos và cộng sự (2026)]]).

### Những công cụ nào nhà giáo dục báo cáo là đang dùng, và điều gì chặn tiếp cận

Một cuộc điều tra hiếm hoi về lựa chọn nền tảng do nhà giáo dục báo cáo là bảng phân loại năm 2026 xây từ 211 nhà giáo dục ở chín quốc gia. Các công cụ tới được lớp học không tương xứng ở chỗ chúng có gói miễn phí, bởi bản miễn phí công khai là tiêu chí đưa vào, và các mục được đề cử nhiều nhất là trợ thủ phổ quát và công cụ tạo sinh phương tiện chứ không phải nền tảng xây dựng chuyên biệt. Khoảng một nửa trong năm mươi công cụ được liệt kê tạo hình ảnh, âm thanh, video hoặc bộ trình chiếu, trong khi các trợ thủ dựa trên tài liệu (NotebookLM, Elicit, SciSpace, Humata, Research Rabbit) tạo thành cụm mạch lạc nhất trong hạng mục nghiên cứu. Các hệ thống [[intelligent-tutoring|dạy kèm]] chuyên dụng xuất hiện như một nhóm nhỏ, [[discipline-specific-aied|đặc thù theo môn học]], không phải trung tâm của việc sử dụng được báo cáo — điều này đặt vấn đề mức sử dụng ở trên vào bối cảnh rộng hơn, nơi nền tảng phải tranh sự chú ý với các công cụ phổ quát mà sinh viên và giảng viên đã mở sẵn.([[typology-generative-ai-tools-education-2026|Bower và cộng sự, 2026]])

### Mô hình nền tảng quan trọng: mở so với độc quyền

- **Các nền tảng độc quyền** tạo rào cản cho nghiên cứu: những nhà nghiên cứu muốn tái lập hay mở rộng các thử nghiệm [[adaptive-learning|học thích ứng]] thường bị giam trong một số ít nền tảng đóng.
- **Các nền tảng mở** hạ thấp rào cản này. **OATutor** là hệ thống dạy kèm thích ứng mã nguồn mở đầu tiên được xây trên các nguyên tắc ITS — một mã nguồn giấy phép MIT với thư viện nội dung đại số Creative Commons, ước lượng mức thành thạo bằng [[knowledge-tracing|truy vết tri thức]], và A/B testing tích hợp sẵn — cho phép nhà nghiên cứu tách nhánh, thử nghiệm và công bố toàn bộ hệ thống đầu-cuối.([[oatutor-open-source-adaptive-tutor-2023|Pardos và cộng sự, 2023]])
- **Tính minh bạch được đặt trước.** Trong cùng một kiểm toán 48 chính sách nền tảng, việc thu thập dữ liệu và chia sẻ với bên thứ ba được công bố tương đối tốt trong khi việc công bố và trách nhiệm giải trình riêng cho AI đi sau, và 16 trong 48 nền tảng (33%) không có công bố AI có ý nghĩa nào dù có các tính năng AI hiển hiện ([[edtech-privacy-deferral-2026|Nair & Greenstadt, 2026]]).

- **Tính mở thể hiện ở mức độ được áp dụng, không chỉ như một tiện lợi cho nghiên cứu.** Trên 43 nghiên cứu về AI trong hệ thống quản lý học tập, Moodle là nơi triển khai 44,4% các cài đặt, điều mà các tác giả quy cho các API REST và hỗ trợ LTI của nó; Canvas và Blackboard chủ yếu xâm nhập qua các API phân tích của doanh nghiệp ([[moreno-guaicha-ai-lms-systematic-review-2026|Moreno-Guaicha và cộng sự, 2026]]).

- **API của LMS giới hạn những gì một nền tảng tích hợp trò chơi có thể đánh giá.** Một thí điểm siêu trò chơi hóa tạo ra một thế giới chơi được từ nội dung Blackboard đã không thể hiển thị câu hỏi trắc nghiệm hay câu hỏi mở, vì token theo phạm vi sinh viên không trả về nội dung câu hỏi và không có endpoint nào để đăng câu trả lời lúc chạy ([[hypergamification-game-engine-lms|Yusubov và cộng sự, 2026]]).

Một nền tảng có thể quản trị khi nào và ở đâu công việc được đánh giá diễn ra, không chỉ những gì nó chấm: saval.app là chỉ-trong-lớp theo thiết kế, và giảng viên khởi chạy một mã quiz riêng cho phiên trong một buổi hướng dẫn đã lên lịch. Với việc ngăn sao chép-dán và dấu vết kiểm toán truy vấn được sau mỗi phiên, câu hỏi về tính liêm chính được loại bỏ bằng phong bì chuyển giao thay vì trả lời bằng một bộ phát hiện ([[durrani-gamified-pbl-unesco-assessment-2026|Durrani, 2026]]).

- **Cô lập và chi phí là các biến số của thiết kế nền tảng.** VISMATIC ghép các container không có quyền root — khác với JupyterHub, chúng ngăn di chuyển ngang và xâm nhập máy chủ — với dữ liệu đo từ xa ở cấp API, chạy 19 sinh viên và 1.880 sự kiện được ghi trên một nút Raspberry Pi 5 duy nhất được định mức cho 10 đến 20 ([[vismatic-secure-sandbox-cs-education|Arroyo và cộng sự (2026)]]).

### Các nền tảng AI bản địa đang định hình lại giáo dục trực tuyến

Mô thức nền tảng đang tiến hóa. **MAIC** (Massive AI-empowered Course) thay mô hình "một video cho N sinh viên" của MOOC bằng một lớp học đa tác tử do [[llm|LLM]] dẫn dắt — "N tác tử cho 1 sinh viên" — dùng các tác tử chuyên biệt [[teacher-role|Giáo viên]], Trợ giảng, Bạn học và Bộ phân tích để cung cấp việc học cá nhân hóa, thích ứng ở quy mô lớn. Nó giảm chi phí sản xuất khóa học từ ~\$25K/60 giờ xuống dưới \$2/30 phút.([[mooc-to-maic|Yu và cộng sự, 2024]]) Tương tự, các thiết kế LMS tích hợp AI đề xuất vượt ra ngoài nền tảng chỉ-quy-trình-công-việc hướng tới hỗ trợ giảng dạy theo thời gian thực với AI được cổng chính sách (có giới hạn), gợi ý hình thành, ôn tập giãn cách, và [[visualization|bảng điều khiển]] cho giáo viên.([[ai-lms-middle-school-longitudinal|Etchie và cộng sự, 2026]]) Ở đầu kia của phổ triển khai, AI nhúng trong lớp học phải chứng minh tính khả thi trong môi trường vật lý đang vận hành. Community Builder ([[breideband-community-builder-cobi-2026|CoBi]]) — một nền tảng toàn lớp dùng [[speech-and-voice-technologies|nhận dạng giọng nói]] và hiểu ngôn ngữ để trực quan hóa diễn ngôn cộng tác của nhóm nhỏ — đã được triển khai thành công trên các lớp trung học cơ sở ồn ào bằng micro phổ thông và một đường ống đám mây có thể mở rộng, cho thấy hạ tầng AI giọng nói thời gian thực vận hành được trong bối cảnh [[k-12]] chân thực ngay cả khi sự lệch pha giao diện (góc nhìn của giáo viên so với sinh viên về việc phản hồi là ở cấp nhóm hay cấp lớp) tạo ra ma sát khi triển khai.

### Các tính năng nền tảng dựa trên sở thích và nhận biết ngữ cảnh

Các nền tảng có thể cá nhân hóa vượt ra ngoài dữ liệu thành tích. **Taklif.AI** là một nền tảng do LLM vận hành, tạo ra các bài tập đại học dựa trên **sở thích ngoại khóa và bối cảnh văn hóa** của sinh viên, phù hợp với [[culturally-relevant-pedagogy|sư phạm phù hợp văn hóa]] và chuyển từ các bài tập một-cỡ-cho-tất-cả sang gắn kết do sở thích dẫn dắt.([[taklif-ai-interest-based-personalized-assignments|Kurdya và cộng sự, 2026]])

### Các lớp xây dựng chuyên biệt trên các mô hình phổ quát

Đóng góp của nền tảng thường là cấu trúc mà một mô hình phổ quát thiếu. [[learnmate2-llm-adaptive-learning|LearnMate^2]] bọc một LLM trong việc lập kế hoạch học tập, trợ giúp tại chỗ và các hoạt động phản ứng theo thành tích, và trong một so sánh 16 người tham gia, nó vượt Khan Academy ghép với Gemini 2.5 Pro ở cả hai bài kiểm tra (M = 13.375 so với 10.875, p = .0126; 7.875 so với 5.875, p = .0012). [[edusim-llm-robotic-simulation-education-2026|EduSim-LLM]] dịch các chỉ dẫn ngôn ngữ tự nhiên thành hành vi robot CoppeliaSim cho người mới, thành công ở 100% nhiệm vụ đơn giản nhưng chỉ 88,9% nhiệm vụ phức tạp trên 108 trường hợp.

## Hàm ý cho thiết kế và nghiên cứu

1. **Thiết kế cho mức độ sử dụng, không chỉ cho năng lực.** Hiệu quả của một nền tảng phụ thuộc vào việc người học có thực sự gắn kết với nó hay không; các cấu trúc hỗ trợ, việc định hướng nhập môn và lịch trình quan trọng không kém bản thân AI.([[access-not-enough-ai-tutoring-2026|Robinson và cộng sự, 2026]])
2. **Coi cấu trúc nền tảng là một đòn bẩy công bằng.** Ai hưởng lợi từ một nền tảng phụ thuộc vào tiếp cận, hạ tầng và các ràng buộc gắn kết — thiết kế nền tảng phải được xem xét qua lăng kính [[equity-in-ai-education|công bằng]].([[access-not-enough-ai-tutoring-2026|Robinson và cộng sự, 2026]])
3. **Ưu tiên các nền tảng mở, có thể tái lập cho nghiên cứu.** Các nền tảng mã nguồn mở như OATutor cho phép nghiên cứu học thích ứng có thể tái lập và một cơ sở bằng chứng chung.([[oatutor-open-source-adaptive-tutor-2023|Pardos và cộng sự, 2023]])
4. **Thiết kế các nền tảng AI bản địa với quản trị và giới hạn.** Kiến trúc ưu tiên quyền riêng tư, giảm thiểu dữ liệu, nhật ký có thể kiểm toán và truy cập theo vai trò là những điều then chốt khi các nền tảng trở nên tích hợp AI — kết nối với các mối quan tâm về [[privacy|quyền riêng tư]] và [[governance|quản trị]].([[ai-lms-middle-school-longitudinal|Etchie và cộng sự, 2026]])
Quyền riêng tư có thể được xây vào đường ống thay vì vào chính sách: một bộ phát hiện sự cố trong lớp huấn luyện trên quỹ đạo tư thế đã ẩn danh giữ dấu hiệu khuôn mặt và ngoại hình của trẻ vị thành niên ra ngoài hệ thống, dù mọi phương pháp đều mất độ chính xác khi chuyển zero-shot sang lớp học thật, nơi độ chính xác tốt nhất của mô hình đề xuất là 63,41% ([[privacy-aware-classroom-incident-recognition-2026|Parmar và cộng sự (2026)]]).
5. **Giải thích các khuyến nghị bằng ngôn ngữ chuyên môn của giáo viên.** Các tính năng AI của một nền tảng giành được niềm tin và mức sử dụng khi giải thích của chúng dễ hiểu và có ý nghĩa sư phạm: trong một thử nghiệm trong-đối-tượng với công cụ khuyến nghị nhóm (GrouPer), [[xai-teachers-trust-edtech-recommendations-2026|Feldman-Maggor và cộng sự (2025)]] phát hiện giải thích hướng chuyên môn diễn đạt bằng ngôn ngữ chương trình học làm tăng đáng kể mức dễ hiểu, niềm tin và sự chấp nhận của giáo viên so với giải thích thô về tầm quan trọng của đặc trưng — và việc dùng trong lớp học thật vẫn quan trọng cho sự chấp nhận đầy đủ.([[xai-teachers-trust-edtech-recommendations-2026|Feldman-Maggor và cộng sự, 2025]])
6. **Tách hệ thống tạo ra bằng chứng khỏi hệ thống chấm điểm.** Khi các tác tử có thể hoàn thành một khóa học thay cho người học, [[credentials-carry-evidence-ai-agents-2026|Srivastava (2026)]] lập luận rằng một nền tảng phải phát ra bằng chứng đương thời, có thể kiểm tra về lập luận của người học và không được là người chấm điểm duy nhất — môi trường, đơn vị cấp và đơn vị xác minh phải độc lập.([[credentials-carry-evidence-ai-agents-2026|Srivastava, 2026]])
7. **Tạo sinh các biểu diễn ở thời điểm thiết kế, không phải lúc chạy.** [[edtech-design-time-generative-ui|Neshaei và cộng sự (2026)]] lập luận rằng thích ứng lúc chạy không thể được xác minh ở quy mô lớn và đề xuất mã hóa nội dung thành các thẻ ngữ nghĩa trung lập về phương thức, từ đó các biến thể tương tác, âm thanh, văn bản giản lược và băng thông thấp được tạo sinh và được giảng viên phê duyệt trước khi phát hành — loại bỏ chi phí suy luận theo từng người học, dù chưa có nguyên mẫu nào được báo cáo.

## Những hiểu lầm phổ biến

**"Nếu một nền tảng hiệu quả về nguyên tắc, sinh viên sẽ dùng nó."** Năng lực và mức sử dụng là hai vấn đề riêng biệt, và mức sử dụng thường là vấn đề quyết định. Trong một RCT cụm hai năm, **96% sinh viên đã thử Khanmigo** — gần như phổ cập — vậy mà sinh viên trung vị chỉ nhắn cho nó trong **17% số phiên mà họ mắc lỗi**, đúng thời điểm công cụ được xây dựng cho. Một nền tảng ghi nhật ký lớp học chưa làm thay đổi lớp học đó.

**"Việc tiếp nhận được đo bằng số lần đăng nhập."** Khoảng cách có thông tin nằm ở cấp độ thông điệp, không phải cấp độ tài khoản. Trong cùng thử nghiệm đó, chỉ **~14,5% số tin nhắn mang một câu hỏi toán học thực sự**. Chín mươi sáu phần trăm sinh viên đã tạo ra sự kiện truy cập; chỉ khoảng một trong bảy tương tác thực hiện công việc trí tuệ. Báo cáo một con số đăng nhập ở đây sẽ mô tả một thành công không tồn tại.

**"Mở so với độc quyền chỉ là một chi tiết giấy phép, không ảnh hưởng đến kết quả."** Mô hình nền tảng định hình những gì cơ sở có thể làm với hệ thống: các nền tảng [[open-source|mở]] như OATutor — một trợ thủ thích ứng giấy phép MIT với thư viện nội dung đại số Creative Commons, ước lượng mức thành thạo bằng [[knowledge-tracing|truy vết tri thức]] và A/B testing tích hợp — cho phép một khoa trang bị công cụ đo và sửa [[pedagogy|sư phạm]] của chính mình, điều một nền tảng đóng không làm được. Giấy phép quyết định ai được tiến hành thử nghiệm.

**"Một nền tảng hiệu quả ở một cơ sở sẽ hiệu quả như khi được tiếp nhận."** Hiệu ứng nền tảng chạy qua quản trị địa phương: kiến trúc ưu tiên quyền riêng tư, giảm thiểu dữ liệu, nhật ký có thể kiểm toán và truy cập theo vai trò là những gì khiến một nền tảng tích hợp AI triển khai được, và chúng là quyết định thể chế chứ không phải tính năng suy ra được từ một buổi trình diễn của nhà cung cấp.
