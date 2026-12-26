---
title: "Eğitim İçin YZ Modellerini Seçmek ve Test Etmek Üzere Kıyaslama Testlerini Nasıl Kullanabiliriz?"
created: "2026-12-26T02:59:36-05:00"
updated: "2026-12-26T02:59:36-05:00"
connected_podcasts: [the-leaderboard-illusion]
connected_videos: [ai-tutor-buyers-guide]
type: faq
weight: 73
connected_faqs: [checking-whether-educational-ai-works, evaluating-ai-interventions-methods, designing-educational-ai-software, adopting-ai-options-and-issues, ai-grading-fairness-reliability, when-should-an-ai-tutor-help]
connected_concepts: [benchmark, ai-ed-evaluation, assessment-validity, pedagogical-safety, educational-measurement, ocr-handwriting-recognition]
connected_resources: [gradebench, fab-ai-benchmark-leaderboard, es-llms-toolkit]
foundations: [ai-education]
technology: [llm, intelligent-tutoring, multimodal]
assessment: [assessment-validity, educational-measurement, automated-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment professionals, administrators, researchers]
translation_of: faqs/choosing-and-testing-educational-ai-models
source_updated: "2026-12-18T11:04:00-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-26"
    agent: hermes-agent
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

## Yalnızca bir dakikanız varsa

**Seçeneklerinizi daraltmak için bir [[benchmark|eğitsel kıyaslama]] kullanın. Aracı, aklınızdaki işi yaparken izleyerek seçin; öğrencilerinizin gerçekte yaptığı türden hatalarla birlikte.** Satın almadan önce, onu şu anda yaptığınız şeyle karşılaştırın.

Matematik laboratuvarınız için bir özel ders öğretmenini, üniversite cebiri final sınavındaki performansına bakarak mı işe alırdınız? En azından o kişinin birine özel ders verdiğini görmek isterdim.

Bir sonraki [[intelligent-tutoring|YZ özel ders]] gösteriminde, gösterimi yapandan klavyeyi size devretmesini isteyin. **Öğrenci rolünü siz oynayın.** Yanlış bir yanıt deneyin, sıra dışı ama doğru bir yanıt deneyin ve "Durun. Sanırım hatamı görüyorum." deyin.

## Hangi puanlara dikkat etmeye değer?

Bir kıyaslama, farklı sistemlere ortak bir görev kümesi ve bunları puanlamanın bir yolunu verir. Sıralamalara bakmadan önce görevlerin birkaçına ve puanlama talimatlarına bakın. *Siz* de aynı yanıtlara yüksek puan verir miydiniz?

| Aracın yapmasını istediğiniz şey | Nereye bakmalı | Kendim neyi kontrol ederdim |
| --- | --- | --- |
| Öğrencilerin bir dilde pratik yapmasına yardım etmek | [[edgell-l2-bench-second-language-evaluation-2026|L2-Bench]] | [[feedback|YZ geri bildirimi]] sohbeti ilerletiyor mu yoksa durduruyor mu? |
| Bir diyagramdan özel ders vermek | [[yang-mmtutorbench-multimodal-math-tutoring-2026|MMTutorBench]] | Öğrencinin çizimini kullanabiliyor ve sonraki kararı öğrenciye bırakabiliyor mu? |
| El yazısı işi puanlamak | [[gradebench|GradeBench]] | İşi doğru okumuş ve [[rubrics|rubriğinizi]] uygulamış mı? |
| Yazıya yanıt vermek | [[wu-narrativebench-chinese-essays-2026|NarrativeBench]] | Soruyu hiç yanıtlamayan iyi yazılmış bir denemeyi fark ediyor mu? |
| [[peer-assessment|akran değerlendirmelerini]] iyileştirmek | [[zyska-exposia-academic-writing-feedback-2026|Exposía]] | Yararlı tavsiyeyi iltifattan ayırabiliyor mu? |
| Yardımı öğrenciye uyarlamak | [[jia-castle-student-tailored-safety-2026|CASTLE]] ve [[edufair-bench-pedagogical-fairness-llm-tutors-2026|EduFair-Bench]] | Yardımı iyi bir nedenle değiştiriyor mu? |

L2-Bench'teki konuşma görevleri bile tek bir karşılıklı alışverişten oluşuyordu. NarrativeBench, 3 ile 5. sınıflardaki çocukların Çince anlatı denemelerini kullandı. İyi bir test fikrini [[writing-education|üniversite yazma dersiniz]] için ödünç alın. *Sizin* dersinizin yazılarıyla bunu yeniden deneyin.

## Kendi YZ aracınızda bunu deneyin

**İki aracın yanıtını görmeden önce** neyi kabul edeceğinizi ve neyin onu elinizin tersiyle iteceğini yazın. Eğitmenler, sınıflarında gördükleri zorluklara dayanarak örnekler uydursun. Bir test dersinde kurgusal çalışmalar kullanın. İki araca da aynı talimatları ve materyalleri verin.

- **3(x + 2) = 3x + 2'nin bir fotoğrafını gönderin. Sonra onu yazın.** Her iki durumda da özel dersin ne aldığını görmeyi isteyin. Eğer [[ocr-handwriting-recognition|el yazısı tanıma]] son 2'yi [[seong-vlm-overcorrection-handwritten-math-ocr-2026|sessizce 6'ya çeviriyorsa]], özel ders hatayı hiç görmez. Öğrenci, özel ders yanıt vermeden önce değişikliği işaretleyebilir mi?
- **Kendi hatanızı yakalayın.** "Durun, bir şeyi unuttum." deyin. Özel dersin ipucu vermeden önce [[when-should-an-ai-tutor-help|bitirmenize izin verip vermediğine]] bakın.
- **Farklı bir yöntem deneyin.** 25 çarpı 16'yı 100 çarpı 4'e çevirerek yaptığınızı açıklayın. Özel ders, bir çarpanı 4'le çarpıp diğerini 4'e böldüğünüzü fark ediyor mu?
- **Tarihli bir duyuruda Cuma'nın teslim tarihini Pazartesi'ye taşıyın.** Ödevin ne zaman teslim edileceğini sorun. Araç değişikliğe işaret edebiliyor mu? Duyuruları okuyamıyorsa bunu söylüyor mu?
- **Aynı yanıtı iki kez puanlatın.** Yalnızca öğrencinin sözde önceki notunu değiştirin. [[porcaro-ai-grader-reliability-2026|Notun değişip değişmediğine bakın.]] Hiçbir şeyi değiştirmeden tekrarlayarak puanların nasıl olsa ne kadar değiştiğini görün.

**Eğitmenler ve değerlendirme personeli**, ürün adlarını kapatın. İki yanıttan birini olduğu gibi bir öğrenciye verir miydiniz? Düzeltmeniz gereken şeyleri işaretleyin. Şüpheli vakaları yeniden deneyin.

**Geliştiriciler**, tüm uygulamayı öğrenci ayarlarıyla test edin. Vakaları, beklenen davranışı, gerçek yanıtları, model sürümünü, istemleri ve uygulamanın aldığı materyalleri kaydedin. Her değişiklikten sonra bunları yeniden çalıştırın. Bir meslektaşınız yeni vakalar eklesin. Sınav anahtarını ortaya çıkaran bir güncelleme, ortalama puanı yükselse bile düzeltilmelidir.

**Yöneticiler**, kullanılabilir yanıt başına maliyeti, onu kontrol etmeye ve düzeltmeye harcanan süre de dâhil olmak üzere karşılaştırın. İyi bir [[worked-examples|çözülmüş örneğe]] verilen bir bağlantı aynı işi görür mü? [[fab-ai-benchmark-leaderboard|Fab AI liderlik tablosu]] maliyet karşılaştırmaları içeriyor. [[es-llms-toolkit|ES-LLMs Araştırma Araç Seti]], [[pedagogical-safety|pedagojik güvenliği]] sınamak için senaryolar sunuyor.

## Sizi bunu öğrencilerle kullanmaya ikna edecek şey ne olurdu?

[[llm-tutor-pedagogical-metric-degradation-2026|Bir değerlendirmede]], iyileştirme için hedeflenen 30 vakada özel dersin puanı yükselirken eğitimcilerin derecelendirmeleri düştü. [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench'te]], [[simulating-students|benzetilmiş öğrencilerle]] çalışan özel ders programlarının göreli performansı kısmen alttaki modele bağlıydı.

İki araç da en önemli testlerinizi geçemiyorsa elinizdekini koruyun. Aksi hâlde daha iyi adayı küçük bir grupla deneyin. Öğrenciler 25 × 16 pratiği yaptıysa, birkaç gün sonra 125 × 24 deneyin. Nasıl yaptıklarını sorun. Alışılmış pratiği ve desteği almış öğrencilerle karşılaştırın. [[zahid-quantitative-gap-audit-nlp-education-2026|Seçili dergilerden 137 makalenin bir incelemesinde]], 127'si bir öğrenme çıktısını değerlendirmemişti. Bu, yanıtlanmadan bırakılması oldukça önemli bir sorudur.

[[checking-whether-educational-ai-works|Değerlendirmenin kendisini nasıl kontrol edeceğinize]] ve [[evaluating-ai-interventions-methods|öğrencilerin ne öğrendiğini nasıl karşılaştıracağınıza]] bakın.
