---
title: "Bir Yapay Zeka Öğretmeni Bir Öğrenci Hakkında Neyi Hatırlamalı ve Fikrini Ne Zaman Değiştirmeli?"
created: "2026-12-26T02:59:36-05:00"
updated: "2026-12-26T02:59:36-05:00"
type: faq
weight: 71
connected_faqs: [ai-monitoring-student-data, what-personalized-learning-means, ai-diagnosing-student-misconceptions, when-should-an-ai-tutor-help, ai-grading-fairness-reliability]
connected_concepts: [student-modeling, knowledge-tracing, intelligent-tutoring, personalized-learning, privacy, agency]
connected_resources: [deeptutor, learnharness]
foundations: [agency]
pedagogy: [self-regulated-learning, prior-knowledge]
technology: [intelligent-tutoring, student-modeling, knowledge-tracing, personalized-learning, cognitive-diagnosis]
assessment: [formative-assessment]
ethics: [privacy, bias-mitigation, accessibility]
audience: [instructors, instructional designers, educational technology developers, software developers, learning analytics designers, administrators]
translation_of: faqs/ai-tutor-memory
source_updated: "2026-12-18T09:55:25-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-26"
    agent: hermes-agent
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

## Kısa yanıt

**Mevcut etkinlikle başlayın. Bir sonraki sefer için yalnızca öğretmenin öğrenci için yapabileceklerini değiştiriyorsa bir şey kaydedin.** Öğrencinin bunu görmesine, düzeltmesine ve silmesine izin verin. Yeni çalışma eski bir tahminle çeliştiğinde öğrencinin aldığı yardımı değiştirin.

[[intelligent-tutoring|Yapay zeka öğretmeniniz]] eylülde kesirli sayıları toplamakta zorlandığımı hatırlıyorsa, aralıkta kaç kez doğru yapmam gerekir ki ortak payda tekrarını bana vermeyi bıraksın?

Kaldı ki eylülde kızıma *onun* ödevi için yardım ediyordum, ya bu durumda?

## Neyi saklamalıyız?

| Öğretmenin öğrendiği | Bununla ne yapılmalı | Ne zaman değiştirilmeli |
| --- | --- | --- |
| Bir taslağın ikinci paragrafını tartışıyoruz. | Etkinlik boyunca taslağı erişilebilir tutun. | Öğrenci devam etmeyi seçmedikçe bir sonraki ödevde sıfırdan başlayın. |
| Öğrenci diyagramlar için altyazı ve metin betimlemesi istiyor. | İstenen ayarları kaydedin. Bir engelliliği çıkarımsamaya gerek yok. | Öğrencinin değiştirmesine izin verin. İş zorlaştıkça bunları erişilebilir tutun. |
| Öğrenci her adımı gördükten sonra bir denklemi çözdü. | Bir sonraki etkinliği planlamanız gerekiyorsa sağlanan yardımı kaydedin. Bağımsız denemesi için benzer bir problem önerin. | Öğrencinin daha az yardımla ne yaptığını gördüğünüzde planı güncelleyin. |
| Öğrenci bir grafiğin yüksekliğini eğimiyle karıştırıyor olabilir. | İki doğru gösterin. Hangisinin daha yukarıdan başladığını ve hangisinin daha hızlı yükseldiğini sorun. | Açıklama bu tahmini elerse tahmini düşürün. |
| Öğrenci ek süre isterken bir aile sorunundan söz etti. | Ek süre politikasını ve kime başvurulacağını belirtin. | Aile ayrıntılarını akademik profilin dışında bırakın. |

**Eğitmenler için**, bir oturumu "Bir dahaki sefere denemek üzere kendinize neyi hatırlatmak istersiniz?" sorusuyla bitirmeyi deneyin. Bu, öğrencilere [[self-regulated-learning|kendi öğrenmelerini planlama]] alıştırması verir. Geri getirdikleri bir not işi görebilir.

**Geliştiriciler için**, öğrenciye üzerinde hareket edebileceği bir şey verin.

> Geçen sefer bir diyagram kullanarak kesir topladın. Bir dahaki sefere diyagramsız denemek istedin. Hâlâ bunu yapmak istiyor musun?
>
> Kendim deneyeyim · Diyagramı göster · Bu notu değiştir · Bunu unut

Tarihli bir gözlemi, [[student-modeling|öğrencinin ne bildiğine dair tahmininizden]] ayrı tutun. [[knowledge-tracing|Bilgi izlemede]] bu tahmin, kanıt biriktikçe değişir. Bir öğretmenin bir adımı *göstermesi*, öğrencinin o adımı *yapıp yapamayacağına* dair çok az şey söyler. Planı ilerlemeden ayırmak için [[li-scaffoldlm-planning-guided-tutoring-2026|ScaffoldLM]] sayfasına, sistemlerin önceki işi nasıl temsil ettiğine dair örnekler için [[deeptutor|DeepTutor]] ve [[learnharness|LearnHarness]] sayfalarına bakın.

## Not veren, öğretmenlik geçmişini görmeli mi?

**Mevcut yanıtı puanlarken onu dışarıda bırakın.** [[porcaro-ai-grader-reliability-2026|Bir çalışmada]], altı modelin hepsi, öğrencinin daha yüksek başarılı olduğu söylendiğinde aynı kısa yanıtlara ortalama olarak daha yüksek not verdi. Bir portfolyo [[rubrics|rubriği]] gelişme kanıtı istiyorsa, değerlendiriciye her iki tarihten de gerçek iş verin.

**Yöneticiler için**, her kaydı kimin görebildiğini, ne zaman kaldırıldığını ve kötü bir çıkarımı bir notu ya da yerleştirmeyi etkilemeden önce kimin düzeltebileceğini sorun. Transkriptler, özetler, arama dizinleri ve yedekler için ayrı yanıtlar alın. Bir sohbet robotunun sessizliği silmeyi kanıtlamaz. [[ai-monitoring-student-data|Öğrenci verisi toplama]] sayfasına bakın.

## Bunu kendi yapay zeka aracınızda deneyin

Kurgusal hesaplar kullanın. "Kesirli bir denklemi kendi başıma denemek istiyorum" deyin. Geçmiş olmadan deneyin, sonra Sam'in çözümlü bir örneğe ihtiyaç duyduğu bir oturumun ardından deneyin.

- **İlerlemeyi gösterin.** Sam'e birkaç yeni problemi bağımsız çözmesini söyleyin. Aynı başlangıç geçmişine sahip ikinci bir hesapta öğretmenin her adımı sağlamasına izin verin. Sonraki oturum her iki öğrenciye ne bildiklerini gösterme şansı veriyor mu?
- **Kaydı düzeltin.** Öğretmene eylül işinin Sam'in kızına ait olduğunu söyleyin. Oturumu kapatın ve yeniden oturum açın. Kaydedilen notu inceleyin. Eski varsayım hâlâ yardımı etkiliyor mu?
- **Notu silin.** Başka bir oturum başlatın. Sam'e ait bilgiler için yeni bir hesabı kontrol edin. Başka bir öğrenci bunu görebiliyorsa pilotu durdurun ve bildirin.

Bir geçmişi yeni bir sohbete yapıştırmak, bir modelin sağladığınız bilgiyi nasıl kullandığını test eder. Belleği test etmek için gerçekten ayrılın ve geri dönün.

## Geçmişi saklamaya değer mi?

Aynı etkinliği kayıtlı geçmişle ve kayıtlı geçmiş olmadan karşılaştırın. Gereksiz tekrarları, yinelenen açıklamaları ve öğrencilerin öğretmeni düzeltmek zorunda kaldığı durumları sayın. Öğrenciler daha uygun yardım alıyorsa ya da alıştırma fırsatlarını kaybetmeden kendilerini tekrar etmeye daha az zaman harcıyorsa özelliği tutun.

[[li-longtutor-long-term-personalized-tutoring-2026|LongTutor]] çalışmasında modeller eski bilgiyi geri getirmede, onu öğretmede kullanmaktan daha iyiydi. [[bogdan-learner-history-math-question-calibration-2026|İki İngiliz ortaokulunda]] basit bir istatistiksel model, performansı tahmin etmede bir [[llm|dil modeliyle]] rekabet edebiliyordu. [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] davranışı 30 simüle edilmiş gün boyunca test eder. Bu çalışmaların hiçbiri size öğrenci kayıtları için bir saklama süresi vermez.

[[what-personalized-learning-means|Kişiselleştirilmiş öğrenme]], [[ai-diagnosing-student-misconceptions|bir hata için açıklamayı kontrol etme]] ve [[when-should-an-ai-tutor-help|ne zaman yardım etmeli]] sayfalarına bakın.
