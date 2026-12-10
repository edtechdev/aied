---
title: "Knowledge Spaces"
type: resource
summary: "Ders materyallerini Bilgi Uzayları Kuramı'na dayalı bir bilgi grafiğine, uyarlanabilir değerlendirmelere ve kişiselleştirilmiş öğretim planlarına dönüştüren, MIT lisanslı, on adet Claude Code Agent Skill'den oluşan ücretsiz bir set."
url: https://github.com/vanderbilt-data-science/knowledge-spaces
source_code: https://github.com/vanderbilt-data-science/knowledge-spaces
author: "Vanderbilt Data Science Institute"
author_url: https://www.vanderbilt.edu/datascience/
resource_type: [agent skill]
access: [free]
last_verified: "2026-11-27"
foundations: [learning-design, curriculum-design]
technology: [adaptive-learning, knowledge-graph, intelligent-tutoring, personalized-learning, learning-analytics]
assessment: [assessment]
audience: [instructors, instructional designers, educational technology developers, researchers]
level: [higher ed]
connected_concepts: [adaptive-learning, knowledge-graph, assessment, personalized-learning, learning-analytics, curriculum-design, intelligent-tutoring]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/knowledge-spaces
source_updated: "2026-11-27T14:35:00-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

**Knowledge Spaces**, Vanderbilt Data Science Institute'tan on adet Claude Code Agent Skill'den oluşan ve bir dersin kendi materyalleri üzerinde tam bir Bilgi Uzayları Kuramı hattı uygulayan bir settir. Ona bir izlence, ders kitabı ya da standartlar belgesi verin; beceriler atomik bilgi öğelerini çıkarır, önkoşul ilişkileri önerir, olası bilgi durumlarını kurar ve sonra bu yapıyı uyarlanabilir değerlendirme ile öğretim planlaması için kullanır. Çıktı, bir JSON [[knowledge-graph|bilgi grafiği]]dir.

## Bu kaynakla neler yapılabilir

Becerileri dört aşama düzenler. Alan analizi öğeleri çıkarır ve öğrenme hedeflerini ayrıştırır; yapı kurulumu önkoşul ilişkisini kurar ve olası durumları, kenar kümelerini ve öğrenme yollarını sayar; uygulama BLIM ya da PoLIM ile uyarlanabilir değerlendirmeyi, kişiselleştirilmiş materyal üretimini ve tam zamanında ders planlamayı kapsar; bakım ise [[curriculum-design|müfredat]] değiştiğinde yapıyı günceller. Bir doğrulama becerisi, yapı kullanılmadan önce matematiksel ve eğitsel özellikleri denetler. Proje, hattı Bilgi Uzayları Kuramı, Yeterlik Temelli KST, Biçimsel Kavram Analizi ve Kanıt Merkezli Tasarım üzerine oturtuyor; 60'ı aşkın kaynak içeren bir kaynakça var.

## Kimler için

[[learning-design|Öğretim tasarımcıları]] ve [[adaptive-learning|uyarlanabilir]] yollar kuranlar, bir dersin arkasındaki önkoşul yapısını görmek isteyen öğretim elemanları ve doğaçlama etiketleme yerine ilkeli bir model gerektiren geliştiriciler. Araştırmacılar hattı çalışma amaçlı yapılar üretmek için kullanabilir, ancak ortaya çıkan grafikleri doğrulanmış alan modelleri değil hipotezler olarak görmelidir.

## Notlar ve uyarılar

Depo MIT lisanslı ve klonlaması ücretsiz, ama tek başına bir araç değil: Claude Code CLI ile Python 3.9 veya üstünü gerektiriyor ve becerileri kullanmak Anthropic model kullanımı tüketiyor, yani yazılım ücretsizken çıkarım ücretsiz değil. Önkoşul önerirken Claude alan uzmanı olarak davranıyor ve doğrulama becerisi iç matematiksel ve eğitsel özellikleri denetliyor, bu ilişkilerin belirli bir müfredat için doğru olup olmadığını değil; grafiği yine de bir öğretim elemanının gözden geçirmesi gerekiyor. Proje genç — üç commit, sürüm yok ve 27 Kasım 2026'da kontrol edildiğinde 35 yıldız ile 5 fork — ve kendi katkı notları, gerçek öğrenci verileriyle ampirik doğrulamayı ve LMS entegrasyonunu henüz yapılacak işler olarak listeliyor.

## Bağlı kavramlar

[[adaptive-learning|Uyarlanabilir öğrenme]], [[knowledge-graph|bilgi grafiği]], [[assessment|değerlendirme]], [[personalized-learning|kişiselleştirilmiş öğrenme]], [[learning-analytics|öğrenme analitiği]], [[curriculum-design|müfredat tasarımı]], [[intelligent-tutoring|akıllı özel öğretim]]
