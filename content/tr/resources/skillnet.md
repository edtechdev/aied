---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-04T10:43:15-05:00"
type: resource
summary: "Bir konuyu ya da yüklenen belgeleri derslere, alıştırmalara, kaynağa bağlı bir öğretmene ve OpenUI ile anında üretilen arayüzlere dönüştüren açık kaynak, kendi barındırılan kurs oluşturucu."
url: https://skillnet.es/
source_code: https://github.com/ANFAIA/SkillNet
author: "ANFAIA"
author_url: https://skillnet.es/
resource_type: [custom app builder, application, ai tutor, developer tool]
access: [free]
license: "Apache-2.0"
last_verified: "2026-12-04"
technology: [adaptive-learning, generative-ai, personalized-learning, open-source]
level: [higher ed, adult learning]
audience: [instructors, learners, educational technology developers]
confidence: high
connected_concepts: [adaptive-learning, generative-ai, personalized-learning, open-source]
contributors: [editor]
translation_of: resources/skillnet
source_updated: "2026-12-04T10:43:15-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

**SkillNet**, ANFAIA projesinden gelen, Apache 2.0 altında yayımlanan ve Docker ile kendi altyapınızda çalışan bir [[open-source|açık kaynak]] uyarlanabilir kurs sistemidir. Ona bir konu verirsiniz ya da PDF, DOCX, Markdown veya TXT materyali yüklersiniz; dersler ve alıştırmalardan oluşan bir kurs kurar, kayıtlı kaynakları getiren ve kaynağını gösteren bir özel ders öğretmeniyle donatır ve kayıtları, denemeleri ve ustalık düzeyini kaydeder. Site, sürümü geliştirme aşamasında olarak etiketliyor.

## Bu kaynakla neler yapılabilir

Onu ayıran kısım arayüz. SkillNet her öğrenme deneyimini [OpenUI](https://github.com/thesysdev/openui) ile kurar; bu, OpenUI Lang'i modelin ürettiği arayüz işaretlemesi için kompakt ve akış öncelikli bir biçim olan üretici bir arayüz çerçevesidir; bir bileşen kitaplığı istem talimatlarına dönüştürülür ve bir işleyici, belirteçler geldikçe sonucu çizer. SkillNet gerçek paketleri, `@openuidev/react-lang@0.2.9` ve `@openuidev/lang-core@0.2.10`, tam sürümlerde sabitler, istemi bir derleme adımında kendi ön uç bileşen kataloğundan üretir ve dönen lehçeyi kendi kaydettiği bileşenler üzerinde işler. Uyarlama belgesi tepkisel katmanı kapalı tutar: araç sağlayıcı yok, eylem yok, modele geri akan durum güncellemesi yok; böylece arayüzler öğrenene göre değişir ama birbirleriyle konuşmaz. Öğrenme bileşenleri, öğretim için yazılmış bir React bileşen kitaplığı olan Didact'ın sabitlenmiş bir alt kümesinden gelir. Sağlayıcılar yapılandırıldığında podcast, infografik, slayt destesi ve seslendirilmiş video da üretir; bir REST API ile isteğe bağlı A2A ve MCP bağdaştırıcıları başka araçların onu yönlendirmesine izin verir.

## Kimler için

Tüm yığını bir API çağırmak yerine incelemek ve kendi barındırmak isteyen [[adaptive-learning|uyarlanabilir öğrenme]] ekipleri; boş bir modelden başlamak yerine kendi materyalini yüklemeyi yeğleyen eğitmenler ve kurs tasarımcıları; ve [[generative-ai|üretici arayüzü]] işleyen bir desen olarak merak eden geliştiriciler, çünkü bu, modelin ürettiği metni değil modelin ürettiği arayüzleri işleyen, yayımlanmış bir öğrenme ürünü. Sitenin sınıflar ve bireysel çalışmanın yanında saydığı kurumsal oryantasyon için de uygundur.

## Notlar ve uyarılar

Kendi barındırma erişim modelidir: yazılım ücretsizdir, ama model çıkarımının bedelini OpenAI uyumlu bir sağlayıcı ya da yerel bir model üzerinden siz ödersiniz. OpenUI, kendi entegratörlerinin kırılmasını beklediği bir 0.2.x API'sindedir; SkillNet'in tam sürümleri sabitlemesi ve bir kayma testi tutması da bu yüzden. Tepkisel katmanın kapalı olması [[personalized-learning|kişiselleştirme]] üzerinde gerçek bir sınırdır: sistem bir öğrenenin hangi arayüzü gördüğünü değiştirebilir, ama onun arayüz üzerinden eyleyip bunu geri beslemesine izin vermez. Sitenin kendi çerçevesi, etkileşimli deneyimleri iyi üretmenin hâlâ pahalı ve yavaş olduğu ve en erken örneklerin genel bir yetenek değil gösterimler olduğu yönündedir.

## Bağlı kavramlar

- [[generative-ai|Üretici YZ]]
- [[adaptive-learning|Uyarlanabilir Öğrenme]]
- [[personalized-learning|Kişiselleştirilmiş Öğrenme]]
- [[open-source|Açık Kaynak]]
