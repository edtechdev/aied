---
title: "conText"
created: "2026-11-12T19:20:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Bir defter sayfasının fotoğrafını, bir PDF'yi ya da bir metni okuyan, sonra öğrenciyle İngilizce veya İspanyolca Sokratik bir biçimde konuşarak konuştukça bağladığı fikirlerin canlı grafiğini çizen ücretsiz bir tarayıcı özel dersi."
url: https://context.aideatext.ai/?lang=en
author: "AIdeaText"
author_url: https://aideatext.ai/
resource_type: [custom app builder, ai tutor, application]
access: [free]
last_verified: "2026-11-12"
pedagogy: [socratic-method, metacognition, scaffolding]
technology: [conversational-ai, knowledge-graph, speech-and-voice-technologies]
assessment: [formative-assessment]
audience: [learners, instructors, faculty developers]
level: [k 12, higher ed]
translation_of: resources/context-aideatext
source_updated: "2026-11-13T12:50:00-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-12"
    agent: hermes-agent
connected_concepts: [socratic-method, knowledge-graph, metacognition, scaffolding, formative-assessment, speech-and-voice-technologies]

---


*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

conText, [[intelligent-tutoring|YZ ile özel dersin]] çoğunlukla konuştuğu ve nadiren uyguladığı bir yönün en temiz küçük gösterimidir: model öğrencinin sorusunu yanıtlamaz, bir sonrakini sorar ve öğrenci konuşurken fikirleri bir grafik olarak çizilir. Bir defter sayfasının fotoğrafını, bir PDF ya da bir metin yükleyin; araç önce ne anladığını söyler, sonra sözlü bir [[socratic-method|Sokratik]] diyalog başlatır. Öğrencinin adlandırdığı her fikir canlı bir [[knowledge-graph|bilgi grafiğinde]] bir düğüm olarak belirir; konuşma onları bağladıkça kenarlar oluşur ve panel kaç fikrin bağlantısız kaldığını bildirir.

## Bu kaynakla neler yapılabilir

Döngü bilinçli olarak kısadır. Malzeme girer (10 MB'a kadar, sekiz PDF sayfası ya da 15.000 karakter metin), özel ders onu geri okur ve konuşma sesle yürür — site, özel dersin not vermediğini ve öğrenci adına yazmadığını söylüyor. Grafik, oturumu sonrasında değerli kılan eserdir: öğrencinin hangi fikirleri gerçekten ilişkiye soktuğunu ve hangilerinin gevşek kaldığını gösterir; bu, bir sohbet dökümünden çok daha belirgin bir inceleme nesnesidir. Oturum bir grafik XML dosyası olarak dışa aktarılabilir ve başka bir gün devam etmek için yeniden yüklenebilir; silme düğmesi onu hemen siler, aksi hâlde sunucu bir saat sonra düşürür.

Bu bileşim — yanıtı esirgeyen bir özel ders ile akıl yürütmenin görsel bir kaydı — [[scaffolding|iskeleleme]] ve [[metacognition|üstbilişsel]] yansımanın başarmaya çalıştığı şeyin tam içindedir ve [[teacher-role|öğretmene]] bitmiş bir makale ya da doğru bir sayı yerine hakkında somut bir şey sorabileceği bir malzeme verir. Sitenin kendi çerçevesi şudur: [[generative-ai|üretici YZ]] doğru bir sonucu üretebildiğinde, doğru sonuç artık anlamayı kanıtlamaz, bu yüzden süreç görünür olmak zorundadır.

## Kimler için

Bir okuma ya da problem seti üzerinde çalışan ve yanıtlanmak yerine sorgulanmak isteyen öğrenciler; bir öğrencinin fikirleri bağlayıp bağlayamadığına dair düşük riskli bir kontrol isteyen öğretmenler; ve süreç kanıtının somut bir örneğini arayan öğretim geliştiricileri. Öğretmenler için İngilizce, İspanyolca, Portekizce ve Fransızca dillerinde [[curriculum-design|öğretim programıyla]] uyumlu bir kılavuz var; aracın kendisi İngilizce ve İspanyolca çalışıyor ve tanıtım videosu İspanyolca.

## Notlar ve uyarılar

Öğrenciye dönük araç için yayımlanmış bir fiyat ya da hesap yok; kurumsal kurulum — bulut, yerinde ya da karma — ise özel bir teklif ve bir toplantı yoluyla sunuluyor; "ücretsiz"i Kasım 2026'da genel demonun durumu olarak ele alın, bir garanti olarak değil. Metin ve görüntüler Claude ile çalışan barındırılan bir hizmete gider ve sitenin kendisi kullanıcılara yüklemeden önce adları, tutarları, adresleri ve şirket adlarını ayıklamalarını söyler; bu, kimliksizleştirme yükünü platformdan yükleyen kişiye kaydırır. Oturumlar dışa aktarılmadıkça bir saat sonra kendini siler. Altındaki şirket ayrıca kurumlara daha geniş bir akıl yürütme grafiği değerlendirme platformu pazarlıyor ve tümdengelimsel, tümevarımsal, varsayımsal ve analojik grafikleri ayırt etme iddiaları dört referans metinden geliyor — site bunu bir gösterim olarak adlandırıyor ve ölçekte doğrulama henüz gelmedi.
