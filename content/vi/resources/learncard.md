---
title: "LearnCard"
created: "2026-12-13T15:00:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "Một ví, SDK và mạng lưới mã nguồn mở cho W3C Verifiable Credentials, với một CLI và kỹ năng cho tác nhân để cấp huy hiệu, cùng một trình kết nối MCP cho phép Claude hoặc ChatGPT đọc chứng chỉ của người học và lưu tóm tắt phiên học trở lại thành bản ghi có thể xác minh."
url: https://learncard.com/
source_code: https://github.com/learningeconomy/LearnCard
author: "Learning Economy Foundation"
author_url: https://www.learningeconomy.io/
resource_type: [application, developer tool, agent skill]
access: [free]
license: "MIT (LearnCard SDK and app)"
last_verified: "2026-12-13"
foundations: [learner-identity]
technology: [open-source, edtech-platform]
audience: [learners, instructors, administrators, software developers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/learncard
translation_note: "Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét."
source_updated: "2026-12-16T03:20:22-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
connected_concepts: [learner-identity, open-source, edtech-platform]
---

*Bản dịch máy tự động của trang tiếng Anh này, chưa được người bản ngữ xem xét.*

**LearnCard** là nỗ lực mã nguồn mở của Learning Economy Foundation nhằm tạo một [[learner-identity|hồ sơ học tập suốt đời]] do người học giữ thay vì nhà trường, hỗ trợ [[lifelong-learning|học tập suốt đời]]: một ứng dụng ví trên web, iOS và Android cùng một SDK và mạng lưới để cấp W3C Verifiable Credentials, thường là Open Badges 3.0, để một huy hiệu nhận được ở hệ thống này có thể được xác minh ở hệ thống khác mà không cần gọi tới đơn vị cấp.

## Bạn có thể làm gì với nó

**Cấp chứng chỉ cho bất kỳ ai có địa chỉ email.** Luồng là đơn vị cấp → chứng chỉ → người giữ → đơn vị xác minh. `send()` gửi tới một hồ sơ, một DID, hoặc một email hay số điện thoại qua Universal Inbox, thứ trao cho người nhận một liên kết nhận; khi nhận, chứng chỉ được lưu mã hóa dưới một DID do người giữ kiểm soát. Đơn vị cấp có thể đánh dấu trạng thái của chứng chỉ nhưng không thể chạm vào bản sao dữ liệu của người giữ.

**Cho một trợ lý AI xem hồ sơ thật của người học.** Trình kết nối MCP tại `https://mcp.learncard.ai/` cho Claude (Pro trở lên) hoặc ChatGPT (Plus trở lên) đọc chứng chỉ của người học khi có sự đồng ý, để việc dạy kèm có thể dựa trên những gì người đó đã thực sự làm được — và lưu tóm tắt phiên học trở lại thành một chứng chỉ có thể xác minh. Người học phê duyệt quyền truy cập khi kết nối và có thể ngắt kết nối.

**Xây dựng với nó từ một tác nhân.** `npx @learncard/cli skill install` ghi một kỹ năng LearnCard vào một dự án Claude Code, Cursor hoặc Codex, và tài liệu công bố `llms.txt`, `llms-full.txt` cùng bất kỳ trang nào dưới dạng `.md`. CLI trả về một dòng JSON cho mỗi lệnh, từ chối ghi nếu không có `--write`, và hướng dẫn cho tác nhân rất rõ ràng: ở lại trên `--network staging`, không bao giờ nhắc, không bao giờ in seed.

**Dùng phần [[open-source|mã nguồn mở]] mà không cần phần dịch vụ lưu trữ.** Ví, SDK và các thành phần mạng nằm trong một kho MIT; nền tảng anh em, LearnCloud, là một dịch vụ LER có lưu trữ.

## Dành cho ai

Cán bộ học vụ, nhà thiết kế chương trình và các nhóm [[edtech-platform|nền tảng]] muốn chứng chỉ vi mô mang đi được; nhà phát triển đang xây gia sư hoặc bảng điều khiển trên hồ sơ người học; người học muốn một ví duy nhất xuyên qua trường học, câu lạc bộ và nhà tuyển dụng.

## Ghi chú và lưu ý

Các tính năng hướng tới AI dựa trên những gói trò chuyện trả phí, và trình kết nối chỉ đọc ví nếu người học cho phép. Việc cấp trong môi trường thật là một hành động có hậu quả thật: tài liệu cho tác nhân nói rằng một lần gửi không thể thu hồi, và seed trong tệp `.env` của một thư mục là toàn bộ thẩm quyền của đơn vị cấp, nên quy tắc ưu tiên staging của CLI không phải là nghi thức. Huy hiệu số có lịch sử tiếp nhận thấp, và một định dạng chuẩn giải quyết việc xác minh, chứ không giải quyết việc có ai xác minh hay không.

Cùng quỹ này điều hành LearnCloud, ScoutPass (ví của World Scouting, mà họ nói đã cấp hơn 70,000 huy hiệu trong tuần đầu), SuperSkills! với LEGO Foundation, Metaversity, Skills Bridge và Internet of Education.

## Khái niệm liên quan

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
