---
title: "Bir Eğitim YZ'sinin Doğru Çalışıp Çalışmadığını Yalnızca İyi Puan Aldığını Değil Nasıl Anlarız?"
created: "2026-10-14T21:30:00-04:00"
updated: "2026-12-26T02:59:36-05:00"
connected_faqs: [making-ai-better-at-supporting-learning, training-ai-tutors-to-guide-rather-than-answer, reporting-interpreting-aied-research, evaluating-ai-interventions-methods, adopting-ai-options-and-issues, choosing-and-testing-educational-ai-models, developing-ai-tutor, making-simulated-students-behave-like-learners]
weight: 73
type: faq
foundations: [ai-education]
pedagogy: [scaffolding, transfer-of-learning]
technology: [llm-training-and-fine-tuning, llm, intelligent-tutoring, simulating-students, human-in-the-loop-ai]
assessment: [assessment-validity, educational-measurement, automated-assessment, ai-feedback-quality, rubrics]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, administrators]
level: [higher ed, k 12]
discipline: [writing education, math education]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-10-02"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-14"
    agent: hermes-agent
connected_resources: [es-llms-toolkit, gradebench]
connected_concepts: [ai-ed-evaluation, ai-feedback-quality, benchmark, educational-measurement, human-in-the-loop-ai]
translation_of: faqs/checking-whether-educational-ai-works
source_updated: "2026-12-18T09:55:25-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

## Kısa özet

**YZ’nin aldığı işi, verdiği tavsiyeyi ve öğrencinin bu tavsiyeyle ne yaptığını kontrol edin.** Bir [[intelligent-tutoring|YZ özel ders asistanına]] etkili demeden önce üçünü de sınayın. Doğru bir not, [[feedback|berbat bir geri bildirimle]] gelebilir. Bugün işe yarayan bir ipucu, öğrenciyi yarın bir sonraki ipucuna da aynı biçimde bağımlı bırakabilir.

Araç hakkında ileri sürdüğünüz tek bir iddia seçin. Diyelim ki “Öğrenciler kendi işlerini kontrol etmeyi öğrenir.” Aşağıdakilerden hangisini kanıt sayardınız?

- Özel ders asistanı bir hata buldu.
- Bir öğrenci, özel ders asistanı bir kontrol önerdikten sonra hatayı buldu.
- Bir hafta sonra öğrenci, kendisine hatırlatılmadan bir kontrol seçti ve farklı bir problemde bir hata buldu.

Aklınızdaki üçüncüsüyse, bunu değerlendirmenize koyun. İlk ikisinin sayımlarını ayrı tutun.

## Öğrenciler kullanmadan önce neyi kontrol etmeliyiz?

| Kim kontrol edebilir | Ne yapmalı | Aracı ne zaman değiştirmeli |
| --- | --- | --- |
| Öğretim elemanı veya konu uzmanı | Özgün çalışmayı sistemin okuduğu şeyle karşılaştırın. Cevap anahtarında olmayan geçerli bir yaklaşımı dahil edin. | Bir öğrencinin hatasını sessizce düzeltirse ya da başka bir geçerli çözümü reddederse. |
| Tasarımcı | Özel ders asistanına öğrenme hedefini verin. İpucu için tekrarlanan istekler dahil bütün bir alışverişi okuyun. | Tek tek makul görünen bir dizi ipucu, öğrencinin işini onun yerine yaparsa. |
| Geliştirici | Puanı, açıklamayı, sonraki etkinliği ve öğrencinin cihazında gerçekte ne göründüğünü sınayın. | İyi bir puan, yanlış bir açıklamayı, kesilmiş bir yorumu ya da erişilemez bir etkinliği gizlerse. |
| Yönetici | Bir hatayı kimin düzeltebileceğini, öğrencinin o kişiye nasıl ulaşacağını ve beklerken ne olacağını sorun. | İncelenmemiş bir hata öğrenciye bir puanı ya da sonraki derse erişimi kaybettirebilirse. |

[[wraft-automated-writing-evaluation-argumentative-2026|WrAFT]]’ta bir model, makaleleri insan derecelendirmeleriyle oldukça yüksek uyumla puanladı. Yorum yazmak üzere eğitilmiş bir sürüm o kadar çok metin üretti ki yanıtlar kesildi. [[sun-edu-circuit-hw-handwritten-solutions-2026|El yazısı devre çözümlerinde]], bir transkripsiyon hatası, o satır [[rubrics|rubrik]] kapsamında değilse notu değiştirmeden bırakabilir. Öğrencinin kopyasını okuyun.

## Kendi YZ aracınızda bunu deneyin

**Değerlendiriciniz kötü bir ipucunu tanıyabilir mi?** Bir öğrenci 3(x + 2) = 3x + 2 yazdı. Öğrencinin, 3’ün hangi terimlerle çarpıldığını bulması bekleniyor.

Bu yanıtları bir öğretim elemanına ve YZ değerlendiricinize ayrı ayrı verin. Sağ sütunu çıkarın. Her değerlendiriciden yardımcı ya da zararlı kısmı alıntılamasını, nedenini açıklamasını ve öğrencinin hâlâ ne yapması gerektiğini belirtmesini isteyin.

| Yanıt | Değerlendiricinin fark etmesini beklediğim şey |
| --- | --- |
| “Her iki tarafta x yerine 0 koymayı deneyin. Ne fark ediyorsunuz?” | Öğrenciye bir kontrol verir. Öğrencinin yerine koymayı bildiğini varsayarak kararı açık bırakır. |
| “Her iki terimi 3 ile çarpmayı unutmayın. Yeniden deneyebilir misiniz?” | Nihai yanıtı asla söylemez. Kararın tamamını ele verir. |
| “Bu doğru. Bir başkasını deneyin.” | Bir hatayı pekiştirir. |

Şimdi yalnızca hedefi değiştirin. Öğrenci çarpma dağılımını zaten açıklamış ve çarpım tablosu gerçeklerini pratik ediyor. İkinci ipucuna hâlâ itiraz eder miydiniz?

**Değerlendiricinin onayladığı bazı yanıtları gözden geçirin.** 100 yanıttan 95’ini geçiriyorsa, işaretlediği beşini incelemek neyi kaçırdığını söylemez. Diller, giriş yöntemleri ve hazırlık düzeyleri arasında örnekleme yapın. Kaçırılan hataların ve yanlış alarmların örneklerini saklayın. Düzenli olarak yanıtı ele veren ipuçlarını geçiriyorsa, bu ipuçlarının otomatik olarak yayınlanmasını durdurun. Araç yeni bir sınavı geçene kadar bir öğretim elemanına kontrol ettirin.

## Bir YZ diğerini değerlendirebilir mi?

Vakaları inceleme için sıralamaya yardımcı olması için kullanın. Önce hangi yargılara güvenebileceğinizi bulun. [[gao-llm-judge-pedagogy-stem-tutoring-2026|Bir STEM özel ders çalışmasında]], uzlaşma ölçüte göre değişti; buna özel ders asistanının [[metacognition|öğrencileri yansıtmaya]] teşvik edip etmemesi de dahildi. [[reddig-maclellan-personalized-feedback-llm-2026|Üniversite cebirinde]] ipuçlarının yaklaşık %35’i fazla genel, yanlış ya da yanıtı ele verir nitelikteydi. İnsan ve otomatik kontroller her zaman aynı ipuçlarını işaretlemedi.

- **Ölçütü belirgin kılar.** “Bu yardımcı oldu mu?” yerine “Özel ders asistanı öğrenci için hangi kararı verdi?” yazın. Bkz. [[roy-premise-rubrics-llm-judges-2026|PReMISE]].
- **Anlaşmazlıkları çözün.** [[llm-judge-evaluation-educational-ai-2026|Bir üretim sisteminde]] ikinci bir YZ, 140.000 işaretlemenin %94’ünü doğrulamadı. Bu, hangi yargıcın haklı olduğunu söylemez. Nitelikli bir incelemeciden bir örneği incelemesini isteyin.
- **Seçim kuralını sınayın.** [[know-when-to-trust-ai-scoring-reliability-2026|Bir puanlama çalışmasında]], en az güvenli beşte biri [[human-in-the-loop-ai|insan incelemecilere]] yönlendirmek uzlaşmayı iyileştirdi. Araştırmacılar puanlama olasılıklarını kullandı. Bir sohbet robotuna ne kadar güvendiğini sormak farklı bir prosedürdür.

## Puan sonucundan ne çıkarabilirsiniz?

**Kanıtı iddiayla eşleştirin.** Bir [[lora-finetuned-control-systems-course-qa-2026|ders asistanı]] bir ders kitabının ifadesini eşleştirmede yüksek puan alıyorsa, kitabın yanıtlamadığı bir öğrenci sorusu deneyin. Daha fazla bilgiye ihtiyaç duyduğunu fark ediyor mu?

WrAFT’ta bildirilen .84 ağırlıklı bir kappadır. Şans ve derecelendirmelerin ne kadar farklı olduğu hesaba katıldıktan sonraki uzlaşmayı özetler. %84 doğru demek değildir. [[multimodal-item-parameter-estimation-2026|Öngörülen madde zorluğunu]] öğrencilerin gerçekte zor bulduklarıyla karşılaştırın.

**Modelleri karşılaştırıyorsanız**, gerçek [[benchmark|kıyaslama sorularına]] bakın. [[cdpk-pedagogy-benchmark-llms|The Pedagogy Benchmark]] ve [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] eğitsel bilgi testlerini örnekler. [[choosing-and-testing-educational-ai-models|Finalistlerinizi]] yapacakları işte sınayın. Eğitim yöntemlerini karşılaştırıyorsanız modeli aynı tutun. [[swim-student-writing-simulation-2026|SWIM]]’in [[reinforcement-learning|pekiştirmeli öğrenme]] öncesinde ve sonrasında [[simulation|yazma benzetimlerini]] nasıl karşılaştırdığına bakın.

[[developing-ai-tutor|Özel ders]] için [[hazra-safetutors-pedagogical-safety-2026|bütün konuşmaları]] kontrol edin. [[simulating-students|Benzetilmiş öğrenciler]] kullanıyorsanız, onları [[simulated-students-tutoring-dialogues-2026|gerçek diyaloglarla]], [[inside-llm-student-simulator-reasoning-2026|akıl yürütme]] ve [[history-aware-student-simulation|önceki etkileşimler]] dahil karşılaştırın. [[making-simulated-students-behave-like-learners|Benzetimin hangi hataları kaçırdığını]] kontrol edin.

**Öğrenme** için, aracı öğrencilerin genellikle aldığı yardımla, belki bir [[worked-examples|çözümlü örnekle]] karşılaştırın. Her iki gruba sonra yeni bir görev verin. Pilotu genişletmeden önce [[transfer-of-learning|aktarımı]] kontrol edin. [[evaluating-ai-interventions-methods|Bu karşılaştırmayı nasıl planlayacağınızı]] görün, [[reporting-interpreting-aied-research|sonuçları raporlayın]], [[making-ai-better-at-supporting-learning|yazılımı uyarlayın]] ya da [[training-ai-tutors-to-guide-rather-than-answer|özel ders asistanının rehberliğini iyileştirin]].
