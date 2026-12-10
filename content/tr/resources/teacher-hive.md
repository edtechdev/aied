---
title: "Teacher Hive"
created: "2026-11-10T23:05:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Tony Vincent'ın, öğretmenlerin YZ ile ürettiği sınıf web uygulamalarını yayımladığı, bağlantı ya da QR kodla paylaştığı ve diğer öğretmenlerin yaptığı yüzlerce uygulamaya göz attığı, ücretsiz kullanılabilen barındırma platformu."
url: https://teacherhive.app/
author: "Tony Vincent"
author_url: https://teacherhive.app/about
resource_type: [app gallery, collection of tools]
access: [freemium]
last_verified: "2026-11-10"
foundations: [teacher-ai-competency]
technology: [generative-ai]
audience: [instructors, instructional designers]
discipline: [teacher education]
level: [k 12]
contributors: [editor]
source_updated: "2026-11-13T00:25:09-05:00"
translation_of: resources/teacher-hive
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-10"
    agent: hermes-agent
connected_concepts: [teacher-ai-competency, generative-ai, vibe-coding, ai-literacy, professional-training]

---


*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

**Teacher Hive**, Tony Vincent tarafından geliştirilen, öğretmen yapımı sınıf uygulamaları için bir barındırma ve paylaşma platformudur. Önermesi şudur: sınıfta YZ'nin zor kısmı artık bir modele küçük bir uygulama yazdırmak değil, onun bir okul ağında çalışacağı ve öğrencilerin açmasının kolay olacağı bir yer bulmaktır. Öğretmenler ChatGPT, Claude ya da Gemini ile üretilmiş tek bir HTML dosyasını yapıştırır ya da yükler ve Teacher Hive bunu bir simge ve QR kodla kısa bir genel bağlantıda sunar. Göz atma, yer imine ekleme, takip etme ve yayımlama ücretsizdir; ücretli Pro katmanı depolama ve uygulama sınırlarını yükseltir.

## Bu kaynakla neler yapılabilir

**Göz atın**: yayımlanmış uygulamaları koleksiyona göre gezinin — beyin molaları, ELA, matematik, fen, sosyal bilgiler, öğretmen araçları — sonra HTML yapıştırarak, bir ad, açıklama, simge ve YZ atfı ekleyerek bir uygulama **Yayımlayın**. Her uygulama bir Başlat düğmesi ve QR görüntüsü olan bir bilgi sayfası alır ve markalama ya da öğrenci girişi olmadan açılır. İsteğe bağlı bir **Superpowers** katmanı kaydedilmiş yanıtlar, YZ çağrıları, e-posta ve dosya depolama ekler; plana göre ölçülür. Galeriye ihtiyaç duymayan tek bir uygulama için sürükle-bırakla çalışan iki ücretsiz alternatif vardır: [Cloudflare Drop](https://www.cloudflare.com/drop/) bir klasörü, zip dosyasını ya da tek bir HTML dosyasını hesap olmadan bir workers.dev adresinde yayımlar, yeter ki dağıtım 60 dakika içinde sahiplenilsin; [Netlify Drop](https://app.netlify.com/drop) aynı girdileri ücretsiz planında genel bir bağlantıda yayımlar.

## Kimler için

Küçük bir araç oluşturmak için [[generative-ai|üretici YZ]] kullanmış ve onu barındıracak güvenilir bir yer arayan K-12 öğretmenleri birincil kitledir; platform geliştiricilerden çok [[vibe-coding|vibe coding]] için tasarlanmıştır. Öğretim tasarımcıları ve öğretmen eğitimcileri koleksiyonları örnek olarak ve [[teacher-ai-competency|öğretmen YZ yetkinliği]] inşa etmenin düşük riskli bir yolu olarak kullanabilir.

## Notlar ve uyarılar

Üye ve Builder ücretsizdir (Builder: 50 uygulama, 50 MB); Pro, 500 uygulama için ayda \$10 ya da yılda \$60'tır. Erişim freemiumdur.

Gizlilik daha güçlü iddiadır, ama sorumluluğu öğretmenlere kaydırır. Teacher Hive öğrenci hesabı oluşturmaz, öğrencilerden kişisel bilgi istemez ve yayımlanmış uygulamaların içinde [[learning-analytics|analitik]] ya da reklam betiği çalıştırmaz. Uygulamalar bağlantıyla genel olduğu için koşullar, uygulamalarının ad, e-posta, öğrenci numarası ya da konum toplamamasını sağlamaktan öğretmenleri sorumlu tutar. Erişilebilirlik kapsamı (WCAG 2.2 AA) öğretmen yapımı uygulamalar için değil Teacher Hive'ın kendi sayfaları için geçerlidir; bunlar sınanmamıştır. [[open-source|Açık kaynak]] lisansı belirtilmemiştir ve çalışma süresi ile veri saklama garanti edilmez.
