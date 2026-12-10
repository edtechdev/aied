---
title: "edrys-Lite"
created: "2026-12-02T20:45:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Một lớp học mã nguồn mở chạy trong trình duyệt dành cho phòng thí nghiệm từ xa: sinh viên vào bằng liên kết, chia sẻ thiết bị thật tại một trạm và làm việc cùng nhau theo phòng, kèm một máy chủ phát triển cục bộ cho phép tác tử AI dựng phòng thí nghiệm và một tác tử trợ giảng trả lời sinh viên trong lúc làm."
url: https://edrys-labs.github.io/
source_code: https://github.com/edrys-labs/edrys-Lite
author: "André Dietrich, Sebastian Zug and the edrys-labs contributors"
resource_type: [application, developer tool]
access: [free]
license: "MPL-2.0"
last_verified: "2026-12-01"
foundations: [learning-design]
pedagogy: [active-learning, experiential-learning]
technology: [simulation, llm]
audience: [instructors, software developers]
level: [higher ed, k 12]
confidence: high
connected_resources: [liascript]
translation_of: resources/edrys-lite
source_updated: "2026-12-01T18:30:00-05:00"
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

**edrys-Lite** là một lớp học phòng thí nghiệm từ xa chạy hoàn toàn trong trình duyệt. [[teacher-role|Giáo viên]] mô tả một lớp học bằng tệp `lab.yml`, trong đó ghi tên các phòng, các trạm và các mô-đun của lớp; sinh viên chỉ việc mở một liên kết, và bất kỳ ai đang giữ trạm sẽ chia sẻ thiết bị thật — một mạch Arduino, một robot, một thiết bị đo nối tiếp — với mọi người trong phòng qua kết nối ngang hàng. Không có gì phải cài trên máy chủ, không có cơ sở dữ liệu và không cần tài khoản: danh tính là một cặp khóa sinh ra trong trình duyệt, và trạng thái lớp học được đồng bộ bằng CRDT để hai sinh viên cùng sửa một đoạn mã không ghi đè lên nhau.

Ở nơi mạng chặn WebRTC, lớp học có thể chuyển sang dùng một relay WebSocket, và đó là hạ tầng duy nhất mà một cơ sở giáo dục có thể cần tự vận hành.

## Bạn có thể làm gì với nó

Một **trạm** là một thẻ trình duyệt được gắn với phần cứng thật. Một **phòng** tập hợp sinh viên thành một nhóm và có thể được di chuyển, tách thành các phòng nhóm nhỏ, hoặc khóa để chỉ giáo viên mới chuyển người giữa các phòng. Một **mô-đun** là một khung — trình soạn thảo, terminal, bộ vẽ đồ thị dữ liệu nối tiếp, bề mặt video, bài kiểm tra — và các mô-đun trò chuyện với nhau qua một API thời gian thực cỡ nhỏ, nên số đo từ một trạm có thể xuất hiện trên biểu đồ của sinh viên và mã của sinh viên có thể chạy trên bo mạch của trạm. Dự án đi kèm một thư viện mô-đun và các mẫu phòng thí nghiệm: hệ thống nhúng cho một môn học ở TU Bergakademie Freiberg, robot ROS2, một bộ khởi đầu web-serial, một mẫu Arduino Alvik.

Điều này khiến nó thành một [[virtual-labs|phòng thí nghiệm từ xa]] cho những lớp thực sự có thiết bị nhưng không đủ thiết bị, chứ không phải một [[simulation|trình mô phỏng]]. Dàn thí nghiệm vẫn là thật; thứ được đưa lên trực tuyến là bàn thí nghiệm, hàng chờ và căn phòng.

### Hai tác tử

Dự án bổ sung một lớp AI vào cuối năm 2026, và hai tác tử được cố ý thiết kế bất đối xứng.

**Một tác tử giáo viên** chạy trong máy chủ phát triển cục bộ (`edrys-dev`) và chính là tác tử lập trình của bạn — Claude Code hoặc Copilot — kết nối qua MCP. Nó sửa `lab.yml` và các mô-đun của bạn từ một khung chat được gắn bên cạnh lớp đang chạy, và nó có thể đọc trạng thái của lớp đang chạy: các phòng, người dùng, mô-đun nào gửi thông điệp gì, và lỗi từ chính mã của bạn. Một nút “Execute” không được nối với gì cả sẽ lộ ra thành một thông điệp không bao giờ đến, thay vì một phỏng đoán từ cấu hình.

**Một [[pedagogical-agent|tác tử trợ giảng]]** được đưa cho sinh viên bằng một nút trên thanh lớp học. Nó trả lời câu hỏi về phòng thí nghiệm bằng ngôn ngữ của sinh viên, đưa gợi ý chứ không đưa đáp án, đọc `lab.yml` hiện tại và những gì các mô-đun trong phòng của sinh viên đó chia sẻ. Một tệp `tutor.md` đặt cạnh tệp lab định hướng nó — “nhiệm vụ 2 nói về các giá trị độ trễ, đừng đưa ra con số” — và sinh viên không bao giờ nhận được tệp đó.

Mỗi câu hỏi khởi động một tiến trình riêng không có công cụ, không có máy chủ MCP và không có thiết lập nào của bạn, trong một thư mục trống, nên sinh viên không thể chạm tới tệp hay shell của bạn qua trợ giảng. Với những tác tử không có một công tắc “không công cụ” duy nhất, máy chủ vô hiệu hóa từng công cụ và bỏ mọi câu trả lời vẫn dùng một công cụ nào đó. Giới hạn tốc độ được áp dụng cho từng sinh viên theo giờ và cho từng lớp, cuộc chat được mã hóa giữa trình duyệt và thẻ của giáo viên, và sinh viên được cho biết rằng một AI đang trả lời và giáo viên có thể đọc cuộc trò chuyện.

## Dành cho ai

Những môn học đã có sẵn thiết bị nhưng không thể xếp đủ chỗ cho tất cả mọi người: hệ thống nhúng, robot, điều khiển và đo lường, và phiên bản ở trường phổ thông của cùng bài toán đó, nơi một mạch Arduino duy nhất phục vụ cả lớp. Nó cũng dành cho các nhà phát triển muốn xây mô-đun phòng thí nghiệm thay vì xây một nền tảng — các mô-đun là web component bình thường, và tệp lớp học là một tài liệu YAML ngắn.

## Ghi chú và lưu ý

Phần mềm miễn phí theo Mozilla Public License 2.0. **Các tác tử thì không miễn phí theo cùng nghĩa đó**: mỗi câu hỏi tiêu tốn tín dụng trên bất kỳ tài khoản nào mà tác tử đang đăng nhập, và trả lời một lớp học bằng một gói đăng ký cá nhân của Claude hay [[generative-ai|ChatGPT]] có thể vi phạm điều khoản của gói đó, nên một lớp học cần một API key. Trợ giảng cần Node.js 20 trở lên và một tác tử lập trình cục bộ, nghĩa là máy của giáo viên là một phần của lớp học — thẻ phải mở suốt trong lúc sinh viên làm việc.

Những giới hạn này là những giới hạn trung thực. Trợ giảng không nhìn thấy màn hình hay terminal của sinh viên, nên nó yêu cầu họ dán kết quả vào. `tutor.md` không phải một kho bí mật, vì một sinh viên kiên trì có thể thuyết phục trợ giảng đọc lại nó. Cả hai tác tử đều mắc lỗi, và dự án nói rõ điều đó: hãy thử phòng thí nghiệm với tư cách sinh viên trong một trình duyệt thứ hai trước, đọc mọi đoạn mã một tác tử đã viết trước khi cho nó chạy trên một trạm, và theo dõi các câu hỏi trong những buổi đầu.

Bản thân nền tảng được mô tả trong một chương hội nghị — Dietrich, Zug, Aubel and Hyadi (2026), *Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*, trong Auer et al. (eds), Smart Technologies for an All-Electric Society (STE 2025), Springer, tr. 83–95, [https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8). Chương đó không phải truy cập mở, nên mọi điều trên đây đến từ tài liệu, kho mã và blog của chính dự án; phần tóm tắt của nó mô tả cùng kiến trúc — WebRTC cho truyền tải, Yjs cho trạng thái phân tán, thiết kế không cần máy chủ được lập luận bằng khả năng mở rộng và độ bền, và chia sẻ mô-đun như OER.

## Vì sao nó thuộc về bên cạnh phòng thí nghiệm ảo và từ xa

Nó là một hiện thực cụ thể của một cấu hình mà giới nghiên cứu liên tục mô tả nhưng hiếm khi xây dựng: thiết bị thật, truy cập từ xa, nhiều sinh viên trên cùng một dàn thiết bị, và không có máy chủ phải bảo trì. Nó cũng mang theo [[pedagogy|phương pháp sư phạm]] giống như một bàn thí nghiệm — công việc thiết kế nằm ở tệp lớp học và ở các nhiệm vụ, không nằm ở nền tảng — và đó chính là khoảng trống mà [[meta-analysis-systematic-review|bài tổng quan phạm vi]] về phòng thí nghiệm từ xa đã chỉ ra. Và nó đặt sự hỗ trợ của [[llm|LLM]] vào đúng nơi tài liệu mỏng nhất, bên trong buổi thí nghiệm chứ không phải bên cạnh nó, với sự phân tách rõ ràng giữa tác tử xây dựng và tác tử hỗ trợ.
