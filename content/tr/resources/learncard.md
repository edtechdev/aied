---
title: "LearnCard"
created: "2026-12-13T15:00:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "W3C Verifiable Credentials için açık kaynaklı bir cüzdan, SDK ve ağ; rozet vermek için bir CLI ve ajan becerisi, Claude ya da ChatGPT'nin bir öğrencinin kimlik bilgilerini okumasına ve oturum özetlerini doğrulanabilir kayıt olarak geri kaydetmesine izin veren bir MCP bağlayıcısıyla."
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
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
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

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

**LearnCard**, Learning Economy Foundation'ın kurumun değil öğrencinin elinde tuttuğu, [[lifelong-learning|yaşam boyu öğrenmeyi]] destekleyen bir [[learner-identity|öğrenme kaydı]] için açık kaynaklı girişimidir: web, iOS ve Android'de bir cüzdan uygulaması ile W3C Verifiable Credentials (genellikle Open Badges 3.0) vermek için bir SDK ve ağ; böylece bir sistemde alınan rozet, düzenleyiciyi aramadan başka bir sistemde doğrulanabilir.

## Bu kaynakla neler yapılabilir

**E-posta adresi olan herkese bir kimlik bilgisi verin.** Akış şöyledir: düzenleyici → kimlik bilgisi → sahip → doğrulayıcı. `send()` bir profile, bir DID'ye ya da bir e-posta veya telefona, alıcıya bir talep bağlantısı veren bir Universal Inbox üzerinden teslim eder; talep edildiğinde kimlik bilgisi, sahibinin kontrol ettiği bir DID altında şifreli olarak saklanır. Düzenleyici bir kimlik bilgisinin durumunu işaretleyebilir ama sahibin veri kopyasına erişemez.

**Bir YZ asistanına öğrencinin gerçek kaydını verin.** `https://mcp.learncard.ai/` adresindeki MCP bağlayıcısı, Claude'un (Pro ya da üstü) veya ChatGPT'nin (Plus ya da üstü) bir öğrencinin kimlik bilgilerini rızasıyla okumasına izin verir; böylece özel ders, kişinin kanıtlanabilir biçimde yaptıkları üzerine kurulabilir ve bir oturum özeti doğrulanabilir kimlik bilgisi olarak geri kaydedilebilir. Öğrenci erişimi bağlantı sırasında onaylar ve bağlantıyı kesebilir.

**Bir ajan üzerinden onunla geliştirin.** `npx @learncard/cli skill install` bir Claude Code, Cursor ya da Codex projesine bir LearnCard becerisi yazar ve belgeler `llms.txt`, `llms-full.txt` ile herhangi bir sayfayı `.md` olarak yayımlar. CLI her komut için tek bir JSON satırı döndürür, `--write` olmadan yazmayı reddeder ve ajan yönlendirmesi nettir: `--network staging` üzerinde kalın, asla istemde bulunmayın, seed'i asla yazdırmayın.

**[[open-source|Açık kaynaklı]] parçaları barındırılan parçalar olmadan kullanın.** Cüzdan, SDK ve ağ bileşenleri tek bir MIT deposundadır; kardeş platform LearnCloud ise barındırılan bir LER hizmetidir.

## Kimler için

Taşınabilir mikro kimlik bilgileri isteyen öğrenci işleri görevlileri, program tasarımcıları ve [[edtech-platform|platform]] ekipleri; öğrenci kayıtları üzerine özel dersler ya da panolar kuran geliştiriciler; okullar, kulüpler ve işverenler arasında tek bir cüzdan isteyen öğrenciler.

## Notlar ve uyarılar

YZ'ye bakan özellikler ücretli sohbet katmanlarına dayanır ve bağlayıcı bir cüzdanı yalnızca öğrenci izin verirse okur. Üretimde verme gerçek dünyada bir eylemdir: ajan belgeleri bir gönderimin geri alınamayacağını söyler ve bir klasörün `.env` dosyasındaki seed, düzenleyicinin tüm yetkisidir; bu yüzden CLI'nin önce staging kuralı tören değildir. Dijital rozetlerin uzun bir düşük benimseme geçmişi vardır ve standart bir biçim doğrulamayı çözer, kimsenin doğrulayıp doğrulamadığını değil.

Aynı vakıf LearnCloud'u, ScoutPass'i (World Scouting'in cüzdanı; ilk haftasında 70,000'den fazla rozet verdiğini söylüyor), LEGO Foundation ile SuperSkills!'i, Metaversity'yi, Skills Bridge'i ve Internet of Education'ı işletiyor.

## Bağlı kavramlar

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
