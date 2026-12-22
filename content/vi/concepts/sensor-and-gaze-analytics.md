---
title: "Phân tích cảm biến và ánh mắt (Sensor and Gaze Analytics)"
created: "2026-11-30T10:24:19-05:00"
updated: "2026-12-12T17:54:18-05:00"
type: concept
foundations: [ai-education, limitations-in-aied-research]
pedagogy: [student-engagement, self-regulated-learning, embodied-learning]
technology: [affective-computing, learning-analytics, multimodal, student-modeling, machine-learning]
assessment: [assessment-validity, educational-measurement, remote-proctoring, automated-assessment]
methods: [ai-ed-evaluation]
ethics: [privacy, bias-mitigation, neurodiversity, equity-in-ai-education]
level: [higher ed, k 12]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
translation_of: "concepts/sensor-and-gaze-analytics"
source_updated: "2026-12-04T11:30:18-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
connected_concepts: [student-modeling, learning-analytics, multimodal, affective-computing, student-engagement, self-regulated-learning, embodied-learning, educational-measurement, automated-assessment, assessment-validity, remote-proctoring, academic-integrity, privacy, bias-mitigation, neurodiversity, equity-in-ai-education, accessibility, machine-learning, cognitive-psychology, intelligent-tutoring]
connected_articles: [bodonhelyi-automatic-mind-wandering-detection-benchmark-2027, nissan-nursing-empathy-computer-vision-2026, gaze-informed-ai-children, e3sense-multimodal-learner-engagement-sensing-2026, engagement-assessment-video, student-attention-estimation-fairness-2026, corbin-ai-glasses-wearable-ai-assessment-2026, eeg-familiarity-automated-assessment-2026, seeing-cognitive-representations-eeg-reconstruction, physiological-signals-exam-outcomes-ml, affective-text-wearable-student-health, tutorloop-sensor-cognitive-feedback-2026, arif-automated-online-proctoring-yolov11-2026, your-brain-on-chatgpt-cognitive-debt-essay-writing, kim-ai-embodied-learning-review-2026, bodonhelyi-mind-wandering-observability-2026, berns-conner-identifying-reading-disabilities-eye-movements-2026, edquen-barboza-application-artificial-intelligence-measure-attention-2026, cohn-multimodal-methods-mmla-review-2026]
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Phân tích cảm biến và ánh mắt** — việc dùng theo dõi mắt, điện não đồ, hoạt động điện da, biến thiên nhịp tim, và tư thế suy ra từ camera để suy luận các trạng thái của người học như chú ý, tham gia, tải lượng nhận thức, và cảm xúc. Trong [[ai-education|AI trong giáo dục]], những tín hiệu này hứa hẹn một góc nhìn liên tục, phi ngôn ngữ về việc học mà các bài kiểm tra ngắn và tự báo cáo không thể cung cấp. Chúng cũng nằm ở trung tâm của bài toán suy luận khó nhất trong lĩnh vực: một cảm biến ghi lại một cơ thể, không phải một tâm trí, và mọi khẳng định về điều người học nghĩ hay cảm thấy đều là một sự diễn giải được xếp lớp lên bản ghi đó ([[kim-ai-embodied-learning-review-2026|Kim và Han, 2026]]).

## Những câu hỏi cần cân nhắc

- Một webcam có thể cho thấy mắt bạn nằm trong khung trình phát video suốt cả bài giảng. Điều đó có nghĩa là bạn đang chú ý?
- Nếu một hệ thống dạy kèm có thể ước lượng tải lượng nhận thức của bạn theo thời gian thực, nó có nên hành động dựa trên ước lượng đó mà không hỏi bạn trước?
- Ánh mắt của một học sinh có thể rời khỏi màn hình vì một tật máy giật, một khiếm khuyết thị giác, hoặc một chuẩn mực văn hóa. Một cờ "chú ý thấp" có ý nghĩa gì với học sinh đó?
- Một trường đại học có nên được phép thu thập dữ liệu não và tim để cải thiện khóa học, và sự đồng ý thực sự sẽ đòi hỏi những gì?
- Một con số "độ chính xác tham gia 75%" nghe có vẻ chính xác. Cảm biến thực sự chạm tới tầng nào của sự tham gia, và bỏ sót tầng nào?
- Việc giám sát thi cử giờ đọc tư thế và chuyển động đầu. Ranh giới giữa phát hiện hành vi sai trái và phán xét một cơ thể nằm ở đâu?

## Giới thiệu

Phân tích cảm biến và ánh mắt mô tả một họ phương pháp biến các đo lường vật lý về người học thành những suy luận giáo dục. Các đo lường bao gồm mắt dừng ở đâu và trong bao lâu, hoạt động điện trên da đầu, phản ứng của tuyến mồ hôi, biến thiên từng nhịp của nhịp tim, và vị trí cùng chuyển động của đầu và thân. Các suy luận bao gồm chú ý, tham gia, tải lượng nhận thức, bối rối, căng thẳng, và trong bối cảnh đánh giá là sự nghi ngờ. Trọng tâm ở đây là tầng đo lường đó: về chương trình rộng hơn và các khẳng định của nó, xem [[affective-computing|điện toán cảm xúc]]; về cách một hệ thống dạy kèm nên hành động dựa trên một suy luận khi đã có nó, xem [[affective-tutoring|dạy kèm cảm xúc]].

Sức hấp dẫn rất rõ ràng. [[self-report-measures|Tự báo cáo]] mang tính hồi tưởng và thô, còn bài kiểm tra ngắn chỉ lấy mẫu việc học ở vài thời điểm. Cảm biến vận hành liên tục và tiêu tốn ít nỗ lực có ý thức của người học. Sự kết hợp đó đã khiến cảm biến trở thành trung tâm của [[learning-analytics|phân tích học tập]] và [[student-modeling|mô hình hóa người học]], và nó đã sinh ra một khối tài liệu lớn trong đó phần cảm biến ấn tượng về kỹ thuật còn phần diễn giải thì mỏng.

Một [[meta-analysis-systematic-review|tổng quan hệ thống]] 23 nghiên cứu ghép AI với [[embodied-learning|học tập thể hiện]] cho thấy sự mất cân đối một cách cụ thể. Phân tích và đánh giá chiếm 40.0% các vai trò AI được mã hóa, còn nhận dạng và phát hiện chiếm 22.5%, trong khi phản hồi và huấn luyện chiếm 15.0%. Các vai trò cảm biến chiếm 62.5% số thẻ vai trò so với 35.0% cho các vai trò có tính tham gia ([[kim-ai-embodied-learning-review-2026|Kim và Han, 2026]]). Lĩnh vực này giỏi quan sát người học hơn là thay đổi điều xảy ra tiếp theo.

## Mỗi tín hiệu thực sự đo lường điều gì

**Ánh mắt và điểm dừng mắt.** Máy theo dõi mắt báo cáo mắt hướng tới đâu, dừng bao lâu, khi nào chuyển động giật, và phân tán rộng đến mức nào. Các hệ thống dựa trên màn hình như WebGazer ước lượng ánh mắt từ webcam, trong khi kính theo dõi mắt trực tiếp. TutorLoop chuyển ánh mắt thành hai đại lượng: chú ý là phần trăm các điểm nhìn nằm trong vùng nội dung, và khối lượng công việc là entropy của ánh mắt, theo lập luận rằng ánh mắt phân tán phản ánh tải lượng nhận thức ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]). Ollie, một trợ lý dựa trên ánh mắt cho trẻ em, lại định nghĩa các vùng quan tâm trong một bức tranh và kích hoạt lời kể khi trẻ nhìn vào một vùng ([[gaze-informed-ai-children|Wu và cộng sự, 2026]]).

**Điện não đồ.** EEG ghi lại các dao động điện thế trên khắp da đầu với độ phân giải thời gian cao. Đây là tín hiệu duy nhất trong họ này chạm trực tiếp tới hoạt động vỏ não, đó là lý do nó thu hút nghiên cứu đánh giá. Các hệ thống giáo dục thực tế dùng điện cực khô và ít kênh: E3Sense dùng bốn kênh EEG khô ở 125 Hz và phân tích hai kênh trước trán ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan và cộng sự, 2026]]). Các bộ thiết bị cấp nghiên cứu đi theo hướng ngược lại: Kosmyna và cộng sự (2025) dùng EEG 32 kênh để so sánh sinh viên viết với một [[llm|LLM]], một công cụ tìm kiếm, hoặc không dùng công cụ nào, và thấy kết nối thần kinh yếu nhất ở nhóm dùng LLM ([[your-brain-on-chatgpt-cognitive-debt-essay-writing|Kosmyna và cộng sự, 2025]]). Nghiên cứu đó cũng là cảnh báo rõ nhất về bằng chứng từ một phiên đơn lẻ, vì khẳng định trung tâm của nó dựa trên một phiên chéo tùy chọn mà chỉ 18 trong 54 người tham gia tham dự.

**fNIRS hyperscanning.** Ghi lại hai người học cùng lúc đo sự đồng bộ giữa hai bộ não, không phải một bộ não: [[ai-exemplar-attribution-creativity-education-2026|Xiaoyong và cộng sự (2026)]] phát hiện các [[rubrics|mẫu tiêu chuẩn]] được cho là do con người tạo ra làm tăng sự đồng bộ vùng tiền vận động và tính độc đáo của ý tưởng, việc gán cho AI làm giảm cả hai, và không có lợi ích hành vi nào sống sót sau khi rút bỏ.

**Hoạt động điện da.** EDA đo độ dẫn của tuyến mồ hôi, một chỉ số của sự kích hoạt hệ giao cảm. Nó phản ứng với căng thẳng, nỗ lực, và cường độ cảm xúc, và nó không thể phân biệt giữa chúng. Cùng một cấu trúc xuất hiện trong vòng đeo tay và trong các điện cực trán đặt cách nhau vài centimet trên khung của một máy theo dõi mắt ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan và cộng sự, 2026]]).

**Nhịp tim và biến thiên nhịp tim.** Nhịp tim phản ánh sự kích hoạt, và biến thiên giữa các nhịp là chỉ số của sự phục hồi tự chủ. Trong một nghiên cứu kéo dài một năm trên 458 sinh viên đeo nhẫn Oura, ngôn ngữ về kiệt sức cảm xúc đi cùng hiệu suất giấc ngủ thấp hơn và biến thiên nhịp tim thấp hơn ([[affective-text-wearable-student-health|Affective Text and Wearable Sensing, 2026]]). Không đo lường nào trong hai xác định được nguyên nhân.

**Tư thế và chuyển động dựa trên camera.** Một hệ thống giám sát thi cử có thể trích xuất mười bảy điểm mốc cơ thể mỗi khung hình và suy ra độ lệch tư thế, xu hướng chuyển động đầu, và chuyển động phần thân trên ([[arif-automated-online-proctoring-yolov11-2026|Arif và cộng sự, 2026]]). Điều này đo chuyển động. Gọi đó là hành vi đáng ngờ là một bước riêng, không được chống đỡ.

Các tín hiệu này khác nhau về tốc độ lấy mẫu, nhiễu, và gánh nặng thiết bị. E3Sense căn chỉnh mười hai cửa sổ EEG, sáu cửa sổ mắt, và ba cửa sổ EDA thành một biểu diễn chung 120 giây với 166 chiều ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan và cộng sự, 2026]]). EduGage chạy bảy loại thiết bị cùng lúc và kết luận rằng những tổ hợp nhẹ mang phần lớn tín hiệu hữu dụng ([[engagement-assessment-video|Leng và cộng sự, 2026]]).

## Các tín hiệu được dùng để làm gì

**Phát hiện sự tham gia trong [[video-education|học qua video]].** E3Sense yêu cầu 30 sinh viên đại học đánh giá năm đoạn mỗi video, tạo ra 450 đánh giá. Một mô hình hợp nhất đạt độ chính xác cân bằng trong phạm vi một mức là 75.0% so với đường cơ sở 63.0% trên các đối tượng được giữ lại ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan và cộng sự, 2026]]). EduGage báo cáo MAE 0.81 và độ chính xác trong phạm vi một mức là 83.75% trên 16 người tham gia và 715 cửa sổ thăm dò ([[engagement-assessment-video|Leng và cộng sự, 2026]]). Cả hai đều coi ước lượng là gần đúng.

**Ước lượng chú ý trong lớp học.** Một [[multimodal|mô hình transformer đa phương thức]] hợp nhất ảnh khuôn mặt với các tín hiệu đeo được trên DIPSER, một bộ dữ liệu tự nhiên của 57 đối tượng, và đạt MAE 0.283. Lợi thế của nó so với đường cơ sở chỉ dùng hình ảnh là khiêm tốn, và các tác giả kết luận rằng đặc trưng khuôn mặt là nguồn thông tin chính ([[student-attention-estimation-fairness-2026|Fragkiadakis và cộng sự, 2026]]).

**Tải lượng nhận thức và thời điểm phản hồi.** TutorLoop dùng chú ý và khối lượng công việc suy ra từ ánh mắt để chọn trong bốn [[feedback|kiểu phản hồi]] bằng một tác tử [[reinforcement-learning|học tăng cường]]. Trên 187 người tham gia, hệ thống đầy đủ can thiệp ít hơn các đường cơ sở nhưng vẫn cải thiện chú ý và hạ thấp khối lượng công việc ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]).

**Giám sát thi cử và tính liêm chính.** Việc giám sát dựa trên tư thế báo cáo hiệu năng gần mức trần trên bộ kịch bản được dán nhãn của chính nó: độ chính xác 99.56% và AUC 0.9957 ([[arif-automated-online-proctoring-yolov11-2026|Arif và cộng sự, 2026]]). AI đeo được thay đổi cùng bài toán đó từ phía ngược lại. Kính thông minh xóa bỏ sự sụt giảm ánh mắt và dịch chuyển tư thế mà việc coi thi dựa vào, một tình huống mà Corbin và cộng sự gọi là tính minh bạch kép ([[corbin-ai-glasses-wearable-ai-assessment-2026|Corbin và cộng sự, 2026]]).

**Cảm xúc và [[well-being|sức khỏe tinh thần]].** Các tín hiệu sinh lý thu thập trong kỳ thi dự báo được nhóm điểm, với rừng ngẫu nhiên đạt trung bình 0.96 trên 30 lần lặp ([[physiological-signals-exam-outcomes-ml|Yamazaki và Rimal, 2026]]). Các yếu tố dự báo mạnh nhất là hoạt động điện da, chuyển động từ gia tốc kế, và nhiệt độ da. Đó là sự kích hoạt và chuyển động, không phải sự hiểu bài.

**Nghiên cứu đánh giá.** EEG đã được thử nghiệm như một đo lường trực tiếp về sự quen thuộc và về biểu diễn tinh thần. Cả hai hướng đều triển vọng và cả hai vẫn mang tính thăm dò, điều mà phần tiếp theo sẽ bàn tới.

## Khoảng trống suy luận

Mọi cách dùng ở trên đều phụ thuộc vào một chuỗi: một sự kiện sinh lý hoặc hành vi, một đặc trưng được tính từ đó, một mô hình được huấn luyện trên nhãn, và một khẳng định về một trạng thái tinh thần. Mỗi mắt xích đều rò rỉ.

Nhãn thường là mắt xích yếu nhất. E3Sense dự báo chính các đánh giá theo đoạn của người học, và 63% số đánh giá đó nằm ở hai mức có tham gia. Một mô hình có thể đạt điểm cao nhờ học phân phối thay vì học trạng thái. Khi các nhà nghiên cứu thêm vào định nghĩa riêng của người học về sự tham gia, độ chính xác tăng từ 64.6% lên 71.5%, điều gợi ý rằng nhãn và tín hiệu phần nào đang đo những thứ khác nhau ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan và cộng sự, 2026]]).

[[assessment-validity|Kiểm định giá trị]] có thể thổi phồng mô hình. Một phép đối sánh mười lăm mô hình cho dự báo sự quen thuộc dựa trên EEG đạt F1 0.9853 dưới kiểm định chéo phân tầng. Group K-Fold độc lập với phiên thử, vốn tôn trọng cấu trúc thời gian, hạ đỉnh xuống F1 0.6038 so với mức ngẫu nhiên 25% ([[eeg-familiarity-automated-assessment-2026|Nanayakkara và Halloluwa, 2026]]). Con số thứ nhất mô tả sự rò rỉ; con số thứ hai mô tả việc học.

**Sự thổi phồng mang tính hệ thống, không phải sai sót của một phòng thí nghiệm.** Chạy lại 14 bộ dữ liệu dưới một giao thức độc lập với người duy nhất đã hạ độ chính xác được báo cáo của cả lĩnh vực xuống gần mức ngẫu nhiên. Trên bộ dữ liệu EEG Trung Quốc, AUC 87.6% từ đánh giá phụ thuộc người dùng ban đầu trở thành 59.1% khi người học trong tập kiểm tra là người chưa từng xuất hiện, và không phương thức nào — EEG, video khuôn mặt, theo dõi mắt hay các tín hiệu sinh lý — vượt xa mức ngẫu nhiên ([[bodonhelyi-automatic-mind-wandering-detection-benchmark-2027|Bodonhelyi và cộng sự, 2027]]). Các bộ phân loại đơn giản hơn ngang bằng hoặc vượt các mô hình sâu và liên hợp, đó là dáng vẻ của một tín hiệu mỏng. Lang thang tâm trí là ca kiểm thử; giao thức mới là lập luận, bởi mọi khẳng định rằng một cảm biến đọc được một trạng thái tinh thần đều là khẳng định về việc khái quát hóa cho một người học mà mô hình chưa từng thấy.

Một tương quan thần kinh không phải một điểm số. Các hình ảnh tái dựng từ EEG tương quan với hiệu năng bài kiểm tra ở R² = 0.79 trên 55 quan sát người tham gia–video. Các mục được trả lời đúng cũng cho thấy độ tương đồng ngữ nghĩa cao hơn các mục sai. Tuy vậy, một người tham gia tạo ra bản tái dựng chất lượng cao mà vẫn trả lời sai, nên chất lượng tái dựng không thể được đọc như tính đúng đắn ([[seeing-cognitive-representations-eeg-reconstruction|Su và cộng sự, 2026]]).

Chú ý không phải học. Trong TutorLoop, chú ý tương quan với việc học ở r = 0.017, còn khối lượng công việc tương quan âm ở r = -0.168 ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]). Một hệ thống tối đa hóa tín hiệu chú ý sẽ tối ưu hóa một thứ gần với nhiễu.

Một tín hiệu cũng có thể đảo ngược cấu trúc. Trong 37 [[simulation|mô phỏng]] điều dưỡng được ghi lại, một bộ phát hiện nụ cười tương quan âm với [[empathy|sự đồng cảm]] do người quan sát đánh giá (r = −0.322), trong khi phát hiện tiếp xúc cơ thể khớp với bốn đo lường của người quan sát ở mức 0.46 đến 0.54; những người quan sát đang đọc một nụ cười của bệnh nhân đang đau như sự không thích hợp, còn mô hình thì đang đọc hành vi cơ mặt ([[nissan-nursing-empathy-computer-vision-2026|Nissan và cộng sự, 2026]]).

Một cảm biến có thể ghi lại sự cùng hiện diện trong khi một nghiên cứu khẳng định có tương tác: [[hur-computational-analysis-teacher-group-interactions-2026|Hur và cộng sự (2026)]] phát hiện một bộ phát hiện dựa trên tư thế chỉ đạt độ phủ 55%, bắt được 11 trong 20 sự kiện mà người mã hóa bắt được trong tương tác nhóm [[teacher-role|giáo viên]]–học sinh. Giáo viên nằm trong ranh giới nhóm ở 49.2% số đoạn được mã hóa trong khi học sinh nhìn giáo viên chỉ ở 25.4%, và không đặc trưng âm thanh nào thay đổi trong cả hai phép so sánh, nên chuỗi xử lý ghi nhận sự cùng hiện diện trong không gian chứ không phải tương tác bền bỉ.

Một hồ sơ sinh lý không phải một chẩn đoán. Các mô hình căng thẳng thi cử dự báo một nhóm điểm từ sự kích hoạt và chuyển động, và chính các tác giả nhấn mạnh rằng đầu ra thuộc về bên cạnh hoàn cảnh cá nhân và bối cảnh sức khỏe tinh thần chứ không phải trong một quyết định hệ trọng ([[physiological-signals-exam-outcomes-ml|Yamazaki và Rimal, 2026]]).

Cuối cùng, thu thập không phải tích hợp. Kim và Han thấy rằng hầu hết các nghiên cứu đa phương thức thu các dòng dữ liệu song song, chỉ một nghiên cứu căn chỉnh cảm xúc khuôn mặt, ánh mắt, và phát hiện khuôn mặt sau khi sự việc xảy ra, và không nghiên cứu nào hợp nhất các đầu vào trực tiếp trong khi người học dùng hệ thống ([[kim-ai-embodied-learning-review-2026|Kim và Han, 2026]]). Một trang các kênh được đồng bộ có thể trông giống một mô hình về người học khi nó chỉ là một bản ghi.

## Đạo đức của việc cảm biến người học

**Sự đồng ý bị làm yếu đi bởi quyền lực thể chế.** Một sinh viên buộc phải đến lớp hoặc ngồi thi không thể tự do từ chối một camera hay một thiết bị đeo. Các thuộc tính nhân khẩu thậm chí có thể không được tình nguyện cung cấp: nhãn giới tính, tuổi, và sắc tộc của DIPSER được suy ra từ hình ảnh bằng các mô hình thị giác máy tính chứ không do người tham gia cung cấp ([[student-attention-estimation-fairness-2026|Fragkiadakis và cộng sự, 2026]]). Suy luận một người là ai, để kiểm tra xem một mô hình có đối xử công bằng với họ không, bản thân nó là một hành vi lập hồ sơ.

**Dữ liệu sinh trắc học không phải dữ liệu phân tích thông thường.** EEG, EDA, và biến thiên nhịp tim gần với sức khỏe và, ở nhiều khu vực pháp lý, là dữ liệu thuộc nhóm đặc biệt. Chúng có thể tiết lộ giấc ngủ, căng thẳng, và các tình trạng y tế vượt xa bất cứ điều gì một khóa học cần. Một hệ thống dựa trên ánh mắt cho trẻ em đã gặp phản đối về [[privacy|quyền riêng tư]] từ một phụ huynh ngay cả trong một thí điểm nhỏ ([[gaze-informed-ai-children|Wu và cộng sự, 2026]]).

**Sự trượt chức năng là con đường bình thường.** Giám sát sức khỏe tinh thần trở thành đánh dấu rủi ro, và đánh dấu rủi ro trở thành bằng chứng chấm điểm. Corbin và cộng sự cho thấy phiên bản đánh giá của sự trượt này: một khi việc loại trừ vật lý thất bại, sự kiểm tra chuyển từ hiện vật sang cơ thể, và sinh viên phải chứng minh kính của mình là để điều chỉnh thị lực và thiết bị của mình là để trị liệu ([[corbin-ai-glasses-wearable-ai-assessment-2026|Corbin và cộng sự, 2026]]).

**Các thất bại về tính công bằng tập trung trên những cơ thể khác biệt.** Ước lượng chú ý dựa trên khuôn mặt phụ thuộc vào tông da, kính, và ánh sáng. Chú ý dựa trên ánh mắt trừng phạt những người học tránh giao tiếp bằng mắt, bao gồm một số học sinh tự kỷ và [[neurodiversity|học sinh đa dạng thần kinh]]. Giám sát dựa trên tư thế gắn cờ các tật máy giật, hành vi tự kích thích, và những chuẩn mực chuyển động văn hóa. Nghiên cứu giám sát không kiểm tra liệu tư thế bị gắn cờ có tương ứng với hành vi sai trái hay không, hay liệu bộ phát hiện có đối xử công bằng với [[inclusive-learning|sinh viên khuyết tật]] hoặc với những khác biệt văn hóa trong ánh mắt ([[arif-automated-online-proctoring-yolov11-2026|Arif và cộng sự, 2026]]). Quy định không phải là cách khắc phục ở đây; nó là một cách tẩy trắng lỗi thành một quy tắc.

**Các khẳng định về tính công bằng cần bằng chứng ở cấp đối tượng.** Một bộ điều chuẩn nhắm theo giới tính cắt khoảng chênh MAE trên tập kiểm định từ 0.02 xuống 0.005, rồi làm tăng cả khoảng chênh và lỗi của nhóm tệ nhất trên các đối tượng được giữ lại ([[student-attention-estimation-fairness-2026|Fragkiadakis và cộng sự, 2026]]). Báo cáo một lần chia dữ liệu duy nhất như bằng chứng của tính công bằng là một thất bại thiết kế với cái giá về [[equity-in-ai-education|công bằng]].

**Quyền riêng tư có thể được thiết kế vào.** TutorLoop chạy WebGazer ở phía máy khách để ánh mắt thô không bao giờ rời khỏi trình duyệt ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]). Lựa chọn đó cho thấy một phần chi phí là do kiến trúc chứ không phải cố hữu. Câu hỏi khó hơn là liệu phép suy luận có nên tồn tại ngay từ đầu hay không.

## Những hiểu lầm phổ biến

**"Theo dõi mắt cho bạn biết sự chú ý đang ở đâu."** Nó cho bạn biết mắt đang hướng tới đâu. Ánh mắt có thể dừng trên một trang trình bày trong khi người học đang nghĩ về chuyện khác, và nó có thể rời màn hình vì những lý do không liên quan đến chú ý. Đo lường chú ý của TutorLoop tương quan với việc học ở r = 0.017, gần như không có quan hệ nào cả ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]).

**"Một tín hiệu sinh lý là một cách đọc trực tiếp một trạng thái tinh thần."** EDA là chỉ số của sự kích hoạt giao cảm, và biến thiên nhịp tim là chỉ số của sự phục hồi tự chủ. Không cái nào phân biệt căng thẳng với nỗ lực với hứng khởi. Một mô hình dự báo điểm thi từ EDA, chuyển động, và nhiệt độ da đã học chữ ký kích hoạt của cơ thể, chứ không phải sự hiểu bài của sinh viên ([[physiological-signals-exam-outcomes-ml|Yamazaki và Rimal, 2026]]).

**"Độ chính xác phân loại cao nghĩa là hệ thống phát hiện được trạng thái."** Độ chính xác phụ thuộc vào nhãn, cách chia dữ liệu, và tỉ lệ nền. Dự báo sự quen thuộc bằng EEG giảm từ F1 0.9853 xuống 0.6038 khi việc kiểm định tôn trọng ranh giới phiên thử ([[eeg-familiarity-automated-assessment-2026|Nanayakkara và Halloluwa, 2026]]). Con số 99.56% của việc giám sát thi cử mô tả một bộ kịch bản được dán nhãn riêng, không phải các kỳ thi trực tiếp ([[arif-automated-online-proctoring-yolov11-2026|Arif và cộng sự, 2026]]).

**"Sự tham gia là một thứ, nên một điểm số có thể đại diện cho nó."** Cấu trúc này có ba sợi, và một cảm biến chủ yếu chạm tới sợi thứ nhất. E3Sense thấy người học định nghĩa nó qua các chỉ báo nhận thức, hành vi, và cảm xúc theo những tỉ lệ khác nhau, và những định nghĩa đó làm thay đổi dự báo ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan và cộng sự, 2026]]). Một con số duy nhất che giấu việc tầng nào đã được đo.

**"Nếu mô hình công bằng trên tập kiểm định thì nó công bằng trong lớp học."** Một bộ điều chuẩn cân bằng lỗi kiểm định giữa các nhóm giới tính lại làm khoảng chênh trên tập giữ lại tệ hơn ([[student-attention-estimation-fairness-2026|Fragkiadakis và cộng sự, 2026]]). Tính công bằng là một thuộc tính của một lần triển khai, không phải của một điểm kiểm lưu.
