---
title: "Phân tích hồ sơ tiềm ẩn (Latent Profile Analysis)"
created: "2026-11-30T10:37:34-05:00"
updated: "2026-12-12T18:08:46-05:00"
type: concept
methods: [quantitative-research, research-methods-aied]
confidence: high
translation_of: "concepts/latent-profile-analysis"
source_updated: "2026-12-11T09:20:00-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [quantitative-research, mixed-methods-research, research-methods-aied, machine-learning, learning-analytics, student-modeling, educational-measurement, self-report-measures, differential-effects-across-learner-groups, technology-acceptance-model]
connected_articles: [ai-attitude-latent-profiles-career-development-2026, wu-psychological-adaptation-ai-japanese-learning-2026, liang-ai-learning-motivation-sdt-2026, trust-in-ai-psychological-profiles-ml-2026, teachers-ai-belief-profiles-talis-2024-2026]
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

> **Phân tích hồ sơ tiềm ẩn (LPA)** — một phương pháp lấy cá nhân làm trung tâm, sắp xếp một mẫu vào các nhóm con chưa được quan sát (các hồ sơ) khi mỗi trường hợp được mô tả bằng nhiều biến cùng lúc. Đây là thành viên dùng chỉ báo liên tục trong họ mô hình hỗn hợp; người anh em của nó là **phân tích lớp tiềm ẩn (LCA)**, áp dụng cùng logic đó cho chỉ báo phân loại. Cả hai đặt một câu hỏi khác với mô hình [[quantitative-research|lấy biến làm trung tâm]] vốn chi phối nghiên cứu AI trong giáo dục. Thay vì hỏi X dự báo Y trung bình bao nhiêu, chúng hỏi có bao nhiêu kiểu người học, [[teacher-role|giáo viên]] hay nhà quản lý khác nhau đang ẩn bên trong cái trung bình đó. Phương pháp cho thấy một công cụ AI tác động rất khác nhau giữa nhóm con: năm hồ sơ nhận thức đạo đức ở [[undergraduate-education|sinh viên đại học]] Ghana, sáu kiểu mẫu sẵn sàng ở các nhà quản lý giáo dục Ukraine, bốn hồ sơ chấp nhận [[generative-ai|AI sinh tạo]] ở giáo viên trước khi vào nghề Đài Loan.

## Những câu hỏi cần cân nhắc

- Một nghiên cứu báo cáo rằng mức thoải mái trung bình của sinh viên với AI là 3.8 trên 5. Cái trung bình đó có thể che giấu điều gì nếu một nhóm hăng hái còn một nhóm khác âm thầm kháng cự?
- LPA mô hình hóa các điểm số liên tục; LCA mô hình hóa các phạm trù. Nếu bạn mã hóa câu trả lời phỏng vấn thành "có đề cập [[cognitive-offloading|phụ thuộc quá mức]]: có/không", bạn cần phương pháp nào?
- Một giải pháp năm hồ sơ báo cáo entropy 0.816; một đối thủ bốn hồ sơ đạt 0.929 nhưng mô tả dữ liệu kém phong phú hơn. Bạn sẽ công bố cái nào?
- Hồ sơ chỉ mô tả, không nhân quả. Nếu một hồ sơ "Người hoài nghi kháng cự" cho thấy mức dễ sử dụng cao nhưng ý định chấp nhận thấp, điều đó ủng hộ cái gì và không ủng hộ cái gì?

## Giới thiệu

Phần lớn bằng chứng về AI trong giáo dục lấy biến làm trung tâm: nó ước lượng các quan hệ trung bình, và số trung bình giả định tính đồng nhất. Các phương pháp lấy cá nhân làm trung tâm thay vào đó lấy con người làm đơn vị phân tích và hỏi có bao nhiêu cấu hình thuộc tính khác nhau tồn tại trong mẫu. LPA thuộc họ phương pháp đó, và lợi ích của nó ở đây là biến sự đa dạng của người học từ một khẳng định tu từ thành một phát hiện đo lường được: khi hồ sơ nhận thức đạo đức trải từ 26.1 phần trăm đến 4.5 phần trăm bất chấp một trung bình mẫu thoải mái, việc phân hóa thôi là một sở thích thiết kế.

## Phương pháp làm gì, và khi nào nó là công cụ phù hợp

LPA giả định mẫu được rút ra từ một hỗn hợp các nhóm con, mỗi nhóm có trung bình và phương sai riêng trên chỉ báo. Nhà nghiên cứu cung cấp các chỉ báo và số nhóm; thuật toán ước lượng xác suất thuộc về nhóm của mỗi trường hợp và gán theo xác suất cao nhất, trả về một hồ sơ trung bình cho mỗi nhóm, một kích thước cho mỗi hồ sơ, và một bản tóm tắt mức độ tách bạch của trường hợp. Việc bạn dùng thành viên nào trong họ phương pháp là do các chỉ báo quyết định, không phải câu hỏi nghiên cứu:

- **LCA — chỉ báo phân loại.** Becker và cộng sự chuyển các phạm trù trả lời mã hóa từ câu trả lời mở của 1,189 sinh viên vật lý thành các biến chỉ báo và giữ lại hai lớp: Người dùng thực dụng (70 phần trăm) và Người không dùng hoài nghi (30 phần trăm); vì một chủ đề không được đề cập được tính là "không tán thành", tác giả gắn cờ zero-inflation trong khung dữ liệu phân tích.
- **LPA — chỉ báo liên tục** như điểm thang đo và trung bình cấu trúc. Chen và cộng sự lập hồ sơ cho 128 giáo viên trước khi vào nghề Đài Loan trên năm cấu trúc [[technology-acceptance-model|TAM]]/UTAUT2; Acquah và cộng sự lập hồ sơ cho 509 sinh viên đại học Ghana trên ba chiều nhận thức đạo đức; Schweder và cộng sự lập hồ sơ cho 2,464 sinh viên trên sự thỏa mãn nhu cầu [[motivation|động cơ]].
- **Phân tích chuyển tiếp (hồ sơ) tiềm ẩn** mở rộng họ phương pháp này theo thời gian, ước lượng hồ sơ cho mỗi đợt và xác suất chuyển dịch giữa chúng. Liang và cộng sự theo dõi động cơ học tập AI của 2,086 sinh viên trong một năm; [[wu-psychological-adaptation-ai-japanese-learning-2026|Wu (2026)]] theo dõi 457 người học tiếng Nhật qua ba đợt, hồ sơ thích nghi kém co lại từ 26.48 xuống 17.74 phần trăm.

Phân cụm thông thường ([[machine-learning|k-means]] và phân cụm phân cấp) theo đuổi cùng ý định lấy cá nhân làm trung tâm nhưng phân hoạch các trường hợp theo khoảng cách hình học thay vì ước lượng một mô hình xác suất. Hãy dùng LPA hoặc LCA khi câu hỏi liên quan đến nhóm con — liệu "người học" có phải là một hư cấu ở mức tổng hợp của mẫu bạn, và liệu các nhóm con có khác nhau về hình dạng cũng như về mức độ. Đừng dùng nó khi bạn cần một hiệu ứng can thiệp trung bình: một giải pháp năm hồ sơ bên trong một [[rct|thử nghiệm ngẫu nhiên có đối chứng]] về một [[intelligent-tutoring|gia sư thích ứng]] dự báo được khác biệt hậu kiểm (partial η² = .27) nhưng không tìm thấy tương tác điều kiện × hồ sơ (ps ≥ .198).

## Nghiên cứu sử dụng phương pháp này như thế nào

Ba cách dùng lặp lại.

- **Xác lập tính không đồng nhất trước khi thiết kế cho nó.** Khảo sát của Kremen và cộng sự trên 395 nhà quản lý giáo dục Ukraine dùng LCA lấy cá nhân làm trung tâm để cho thấy "nhà quản lý" là một hư cấu: sáu kiểu mẫu chạy từ Bị hạn chế năng lực (25.6 phần trăm, sẵn lòng nhưng thiếu kỹ năng) đến Người hoài nghi không rào cản (mức sẵn sàng cao nhất nhưng 74 phần trăm không tin AI), và tác giả đọc chúng như một yêu cầu về đào tạo phân hóa.

- **Căn chỉnh chéo hệ thống như một phép kiểm độ ổn định.** [[teachers-ai-belief-profiles-talis-2024-2026|Fang và Jin (2026)]] giữ lại bốn hồ sơ niềm tin từ 40,680 giáo viên ở 49 hệ thống giáo dục (Thờ ơ 6.13% đến Tán thành có chừng mực 56.29%), và việc thay đổi mốc căn chỉnh khiến mức đồng thuận phân loại ở 99.62% — trong khi tính hữu ích xếp thứ tự các hồ sơ giống nhau ở cả 49 hệ thống còn rủi ro thì không.
- **Khôi phục các nhóm con mà một thống kê tổng hợp che giấu.** Acquah và cộng sự giữ lại năm hồ sơ nhận thức đạo đức từ Toàn diện Rất cao (26.1 phần trăm) đến Nhận thức đạo đức thấp (4.5 phần trăm, beneficence 2.06), một khoảng trải từ hơn một phần tư mẫu đến dưới một phần hai mươi. Chen và cộng sự phát hiện Người hoài nghi kháng cự báo cáo mức dễ sử dụng được cảm nhận cao nhưng ý định hành vi rất thấp — minh chứng rõ nhất rằng nghịch lý dễ sử dụng/ý định là vô hình với một mô hình ở mức trung bình.
- **Lập hồ sơ độ hiệu chuẩn thay vì mức độ.** Nghiên cứu năng lực AI của giáo viên áp dụng LPA cho mức đồng thuận giữa [[self-report-measures|tự báo cáo]] và thước đo khách quan, cho ra sáu hồ sơ: đánh giá cao quá mức, đánh giá thấp quá mức, ăn khớp, và một nhóm thấp/thấp tập trung ở những giáo viên chưa có kinh nghiệm [[ai-literacy|năng lực AI]] trước đó. Ở đây hồ sơ mô tả một mô thức xuyên các công cụ đo, không phải một dải điểm.

Hồ sơ sau đó đóng vai trò một biến độc lập: lĩnh vực định hình tư cách thành viên ở giáo viên trước khi vào nghề (Cramér's V = 0.532, sinh viên STEM tập trung ở Nhóm Tiên phong Công nghệ), và tư cách thành viên dự báo [[self-efficacy|tự hiệu quả]], sự kiệt sức và [[anxiety-and-stress|lo âu AI]] về sau ở những chỗ khác trong tài liệu.

## Chọn số lượng hồ sơ

Không có một thống kê duy nhất nào chọn ra giải pháp; việc giữ lại là một phán đoán được đưa ra từ nhiều tiêu chí cùng lúc.

- **Các tiêu chí thông tin (BIC, AIC).** Thấp hơn thường tốt hơn, nhưng một sự giảm đơn điệu báo hiệu một vấn đề chứ không phải một người thắng. Trong nghiên cứu nhà quản lý Ukraine, BIC giảm đơn điệu trên dải từ hai đến sáu lớp mà không có cực tiểu rõ ràng, và tác giả gọi giải pháp sáu lớp của họ là khám phá dựa trên bằng chứng đó.
- **Entropy.** Một bản tóm tắt độ chắc chắn của phân loại, càng gần 1 càng có nghĩa việc gán lớp càng tách bạch. Chen và cộng sự báo cáo 0.985 cho bốn hồ sơ; Acquah và cộng sự báo cáo 0.816 cho năm hồ sơ so với 0.929 cho bốn hồ sơ, và chính họ đề nghị gộp lại để có một nhóm ổn định hơn.
- **[[explainable-ai|Khả năng diễn giải]] và kích thước hồ sơ.** Nghiên cứu lập hồ sơ niềm tin vào AI giữ lại ba cụm dù chỉ số Calinski–Harabasz ưu tiên hai, vì ba cụm là diễn giải được, và nó lưu ý rằng một hệ số silhouette 0.288 báo hiệu sự tách biệt yếu hoặc ở ranh giới. Chen và cộng sự cảnh báo hồ sơ nhỏ nhất của họ (14.06 phần trăm trong 128 trường hợp) có thể không ổn định, và hồ sơ nhỏ nhất trong nghiên cứu Ghana chỉ có 23 sinh viên, điều mà các tác giả đề xuất gộp lại.
- **Độ ổn định dưới việc lấy mẫu lại.** Độ ổn định bootstrap là phép kiểm trung thực xem các hồ sơ có tái xuất hiện trong một mẫu mới hay không: chỉ số Rand hiệu chỉnh trung bình là 0.385 cho giải pháp sáu lớp Ukraine nhưng 0.989 qua 100 lần khởi tạo ngẫu nhiên trong nghiên cứu niềm tin vào AI — cùng một thiết kế danh nghĩa, trọng lượng bằng chứng rất khác.
- **Kiểm định tỷ số hợp lý bootstrap (BLRT)** và kiểm định Lo–Mendell–Rubin là những bạn đồng hành tiêu chuẩn của BIC và entropy trong tài liệu mô hình hỗn hợp rộng hơn, nhưng các nghiên cứu hồ sơ được xem xét không báo cáo chúng. Ở nơi một trang chỉ báo cáo BIC và entropy, hãy coi số lớp là tạm thời.

- Entropy đo mức độ tách bạch của một giải pháp khi sắp xếp các trường hợp, không đo mức độ nó giải thích. Một phân tích hồ sơ tiềm ẩn về sự tham gia của 412 sinh viên đại học với [[generative-ai|AI sinh tạo]] phân loại tách bạch hơn ở cấp khía cạnh so với cấp đặc điểm — entropy .983 so với .891 — và trả về cùng ba hồ sơ với tỷ lệ khác nhau, nhưng các tác giả không báo cáo giá trị dự báo gia tăng rõ ràng nào cho bất kỳ kết quả tham gia nào. Họ đặt giá trị của giải pháp chi tiết hơn vào việc phân hóa và mô tả hồ sơ hơn là vào dự báo. Làm sắc nét việc gán lớp và cải thiện dự báo là hai thành tựu riêng biệt, và chỉ cái thứ hai biện minh cho ưu tiên một mô hình phong phú hơn khi kết quả chính là mục đích của phân tích ([[xia-personality-profiles-ai-engagement-2026|Xia và cộng sự, 2026]]).

- **Phép kiểm tỷ số hợp lý mà hầu hết nghiên cứu hồ sơ bỏ qua.** [[ai-attitude-latent-profiles-career-development-2026|Song và cộng sự (2026)]] giữ lại bốn hồ sơ (entropy 0.824) từ 379 sinh viên kinh doanh và báo cáo quyết định Lo–Mendell–Rubin: có ý nghĩa ở bốn (p = 0.035) và không có ý nghĩa ở năm (p = 0.376).
- **Việc giữ lại được bảo vệ bằng giải pháp đối thủ và một kiểm định tỷ số hợp lý.** [[suria-martinez-academic-self-efficacy-motor-disabilities-2026|Suriá-Martínez và cộng sự (2026)]] báo cáo rằng một giải pháp bốn hồ sơ khớp với 102 sinh viên tốt hơn một chút nhưng không cải thiện có ý nghĩa và để lại lớp nhỏ nhất ở 12.7 phần trăm, nên họ giữ lại ba hồ sơ (entropy .89) thay vì mô hình khớp tốt hơn về mặt số học. Việc báo cáo giải pháp thua cuộc và điều gì loại nó là điều khiến số lớp được giữ lại trở thành một phán đoán mà người đọc có thể kiểm tra, và thước đo 12 mục về dùng AI được xây dựng riêng cho nghiên cứu — được kiểm chứng trên một mẫu riêng gồm 85 người mà các tác giả gọi là sơ bộ — đánh dấu ranh giới còn lại của bằng chứng.

- **Một mô hình ràng buộc có thể được biện hộ bằng cách tái khớp nó tự do hơn.** López-Costa và cộng sự báo cáo giá trị p của BLRT kẹp ở cùng cận dưới cho các nghiệm liền kề, nên phép thử không tách được năm hồ sơ khỏi sáu ([[lopez-costa-teacher-ai-data-literacy-profiles-2026|López-Costa, Donate-Beby & Amo-Filvà, 2026]]). Nghiệm năm hồ sơ của họ đến từ việc so một đặc tả không hiệp phương sai (entropy 0.914) với đặc tả tự do hơn khớp tốt hơn (BIC −1409.15 so với −1305.93) nhưng để tám giáo viên ở lớp nhỏ nhất; các phép gán theo mốt khớp 83.06% (chỉ số Rand hiệu chỉnh 0.554), nên hai hồ sơ ngoại vi vẫn tạm thời.

Hãy báo cáo các so sánh, không chỉ người thắng: một trang nói "chúng tôi giữ lại năm hồ sơ" mà không có giải pháp đối thủ, giá trị entropy và kích thước hồ sơ nhỏ nhất thì không cho người đọc cách nào để đánh giá lựa chọn đó.

## Đọc và báo cáo kết quả, và chỗ dễ sai

Đọc một hồ sơ bằng hình dạng của nó cũng như bằng mức độ của nó. Trong nghiên cứu Ghana, hồ sơ khác nhau ở cấu hình tự chủ, beneficence và công bằng — nhóm lớn nhất ghép mức tán thành tự chủ mạnh với beneficence thấp hơn — nên hai hồ sơ có thể ở mức tổng thể tương tự nhau mà vẫn đòi hỏi cách dạy khác nhau.

Bốn lưu ý, mỗi lưu ý đều được nêu trong trang nguồn:

1. **Hồ sơ chỉ mô tả.** Chúng cho biết ai ở trong mẫu, không phải vì sao, và thiết kế cắt ngang không thể cho thấy độ ổn định hay sự chuyển dịch (các nghiên cứu về giáo viên trước khi vào nghề, Ghana và vật lý). Chỉ các phân tích dọc — một nghiên cứu chuyển tiếp kéo dài một năm và ba đợt của Wu — ủng hộ các khẳng định về sự chuyển dịch, và ngay cả ở đó sự chuyển dịch là liên hệ, không phải hiệu ứng can thiệp.
2. **Tư cách thành viên được ước lượng, không được quan sát.** Các trường hợp được gán theo xác suất hậu nghiệm cao nhất, nên những cá nhân gần ranh giới được phân loại với độ bất định thực sự; entropy thấp và giá trị silhouette yếu nghĩa là các ranh giới nên được đọc là mềm.
3. **Lựa chọn chỉ báo định nghĩa câu trả lời.** Hồ sơ phụ thuộc hoàn toàn vào việc những biến nào đi vào mô hình, nên tính không đồng nhất mà nghiên cứu không bao giờ đo là tính không đồng nhất nó không thể tìm ra — nghiên cứu Ghana chỉ thu thập giới tính trong biến nền và do đó không thể nói điều gì dự báo tư cách thành viên.
4. **Tính không đồng nhất được phát hiện không phải nhân quả được phát hiện.** Kết quả vô hiệu của tương tác hồ sơ × điều kiện trong thử nghiệm gia sư là lời nhắc: lập hồ sơ một kết quả bên trong một thử nghiệm không phải là một kiểm định điều tiết của can thiệp.

## Hàm ý cho AI trong giáo dục

1. **Đo tính không đồng nhất trước khi khuyến nghị một can thiệp.** Các hồ sơ liên tục đặt một phần tư mẫu trở lên dưới mức trung bình được nêu; hãy thiết kế cho hồ sơ đang tồn tại thay vì cho số trung bình.
2. **Ưu tiên các phương pháp lấy cá nhân làm trung tâm khi sản phẩm bàn giao là sự phân hóa.** Các nghiên cứu về giáo viên trước khi vào nghề và về nhà quản lý đều trình bày sự chuyển dịch đó như đóng góp phương pháp luận của họ, bởi yếu tố dự báo trung bình không thể làm lộ ra những cấu hình biện minh cho hỗ trợ phân hóa.
3. **Báo cáo đầy đủ bằng chứng về giữ lại.** Công bố các so sánh BIC/AIC, entropy, kích thước hồ sơ và một phép kiểm độ ổn định, và nói rõ khi một số lớp là khám phá.
4. **Coi hồ sơ là công cụ chẩn đoán, không phải nhãn.** Một hồ sơ là một cấu trúc nghiên cứu với ranh giới được ước lượng, nên một công cụ gán cá nhân vào các phạm trù có tên mang theo lưu ý của bất kỳ công cụ [[educational-measurement|đo lường]] nào — và [[differential-effects-across-learner-groups|hiệu ứng khác biệt giữa các nhóm người học]] đòi hỏi sự soi xét như bất kỳ phân tích nhóm con nào.

## Những hiểu lầm phổ biến

- **"Phân tích hồ sơ tiềm ẩn khám phá ra những nhóm tồn tại thật."** LPA biến sự đa dạng của người học từ một khẳng định tu từ thành một phát hiện đo lường được, và hồ sơ là **một mô hình của một liên tục được chia tại những ranh giới được chọn**, không phải các loại tự nhiên. Số lượng hồ sơ là một quyết định phân tích.
- **"Thành viên nào trong họ biến tiềm ẩn cũng được."** Việc bạn dùng cái nào **do các chỉ báo quyết định**: **LCA cho chỉ báo phân loại**, LPA cho chỉ báo liên tục. Chọn phương pháp trước và chỉ báo sau khiến kết quả trở thành hệ quả của lựa chọn.
- **"Hồ sơ có thể so sánh giữa nghiên cứu."** Chen và cộng sự lập hồ sơ cho **128 giáo viên trước khi vào nghề Đài Loan** trên năm cấu trúc [[technology-acceptance-model|TAM]]/UTAUT2, trong khi Acquah và cộng sự lập hồ sơ cho **509 sinh viên đại học Ghana**. Các chỉ báo khác nhau ở các quần thể khác nhau không tạo ra những nhãn hồ sơ có thể so sánh được với nhau.
