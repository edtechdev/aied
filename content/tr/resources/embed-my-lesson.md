---
title: "EmbedMy Lesson"
created: "2026-12-13T15:00:00-05:00"
updated: "2026-12-13T15:00:00-05:00"
type: resource
summary: "ChatGPT, Claude ve Grok için, anlatılan bir dersi sohbet yanıtının içinde oynatılabilir bir H5P etkinliğine — 55 içerik türünün herhangi birinde — dönüştüren ve Moodle ya da WordPress için bir .h5p dosyası geri veren açık kaynaklı bir uygulama ve bağlayıcı."
url: https://embed-my.org/
source_code: https://github.com/embed-my/website
author: "Missing Elements"
author_url: https://embed-my.org/support/
resource_type: [application, developer tool]
access: [free]
license: "MIT (site and H5P Toolkit); the H5P runtime the play page loads is GPL-3.0, and each H5P library keeps its own license"
last_verified: "2026-12-13"
foundations: [learning-design]
technology: [generative-ai, llm]
assessment: [formative-assessment]
audience: [instructors, instructional designers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/embed-my-lesson
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
source_updated: "2026-12-13T09:17:40-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [formative-assessment, learning-design, generative-ai, llm]
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

**EmbedMy Lesson**, H5P yazarlığını bir YZ sohbetinin içine taşır. Bir sınav, etkileşimli bir video ya da dallanan bir senaryo tanımlayın; yanıt, yerinde oynayan çalışan bir etkinlik ve Moodle, WordPress ya da başka bir H5P sitesine atılacak bir `.h5p` dosyası getirir. ChatGPT, Claude ve Grok için bir bağlayıcı olarak çalışır; özel bağlayıcı kabul eden bir sohbet için adres `https://mcp.embed-my.org/mcp` olur.

## Bu kaynakla neler yapılabilir

**H5P kurulumu olmadan bir [[formative-assessment|kontrol]] oluşturun.** Bir H5P etkinliği normalde üzerinde yazmak için bir H5P sitesi gerektirir. Burada etkinlik sohbet tarafından yazılır ve tarayıcıda kurulur; böylece beş soruluk bir sınav, sözcükleri sürükleme görevi, bir dizi diyalog kartı ya da etkileşimli bir kitap, barındırılacak hiçbir şey olmadan yanıtın içinde gelir. Uygulama 55 H5P içerik türünü bilir, bunları adlarıyla ister ya da bir açıklamadan birini seçer.

**Kendi materyalinizi bir etkinliğe dönüştürün.** Başlangıç noktası bir konu, yapıştırılmış metin, bir PDF ya da YouTube veya Vimeo'dan bir video olabilir. Video için sohbet klibi izlemez: süresini ve ne anlattığını siz belirtirsiniz, o da soruları daha sonra etkinliği baştan sona oynatarak kontrol edeceğiniz zaman noktalarına yerleştirir.

**Sonucu başka bir yere taşıyın.** Her kart standart bir `.h5p` paketi indirir; böylece sohbette üretilen bir çıktı, kurumun kendi [[learning-design|ders tasarımı]] ve LMS'si üzerinden sunulabilir.

**Sorarak yineleyin.** "İkinci soruyu kolaylaştır" demek, bir düzenleyici oturumu yerine değişmiş etkinliği taşıyan yeni bir kart üretir.

## Kimler için

H5P tarzı etkileşim isteyen ama sunucu, eklenti kurulumu ya da öğrenilecek bir H5P düzenleyicisi istemeyen öğretmenler ve öğretim tasarımcıları için. Ders materyali için zaten [[generative-ai|üretici YZ]] kullanan ve çıktıyı bir metin duvarı yerine taşınabilir bir biçimde isteyen herkese de uygun. Bağlayıcı kabul eden bir sohbet uygulaması tek ön koşul ve gerçek maliyet o aboneliktir.

## Notlar ve uyarılar

Ücretsizdir, MIT lisanslıdır ve hesap gerektirmez; site, dosyaların cihazda kaldığını ve sunucunun hiçbir şey saklamadığını söyler, ayrıntılar gizlilik sayfasındadır. Verimlilik iddiası — bir etkinliğin yaklaşık %70'inin tarayıcı derlemesi tarafından yazıldığı, aynı ders düz bir şekilde istendiğinde 5,680 yerine 1,730 token kullanıldığı — projenin kendi [[llm|model]] çıktısı ölçümüdür ve bir ölçüt olarak değil bir yön olarak işe yarar. Üretilen sorular sohbetin sorularıdır, bu yüzden her etkinlik öğrencilerle karşılaşmadan önce kontrol edilmelidir. Paketler güncel H5P kütüphaneleriyle kurulur ve Moodle 4.5.11, 5.0.7, 5.1.4 ya da daha yenisini, veya WordPress H5P eklentisinin 1.17 ya da daha yeni sürümünü gerektirir. Site, H5P Group ile bağlantılı değildir.

## Bağlı kavramlar

- [[formative-assessment]]
- [[learning-design]]
- [[generative-ai]]
- [[llm]]
