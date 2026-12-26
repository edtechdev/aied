---
title: "Bir Simüle Öğrenciyi Gerçek Bir Öğrenen Gibi Davrandırmayı Nasıl Başarırız?"
created: "2026-10-14T10:36:01-04:00"
updated: "2026-12-26T02:59:36-05:00"
weight: 71
type: faq
connected_faqs: [checking-whether-educational-ai-works, addressing-common-misconceptions-ai-education, making-ai-better-at-supporting-learning, ai-diagnosing-student-misconceptions, developing-ai-tutor, choosing-and-testing-educational-ai-models]
connected_resources: [es-llms-toolkit]
foundations: [ai-education, agentic-ai, misconceptions]
pedagogy: [scaffolding]
technology: [simulating-students, student-modeling, knowledge-tracing, llm, generative-ai, simulation]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, faculty developers]
level: [higher ed, k 12]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
contributors: [editor]
connected_concepts: [simulating-students, student-modeling, simulation, benchmark]
translation_of: faqs/making-simulated-students-behave-like-learners
source_updated: "2026-12-22T11:30:30-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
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
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

## Kısa özet

**Simülatöre belirli bir ön bilgi ve hata örüntüsü verin. Ardından çalışmasını gerçek öğrenci çalışmasıyla, hem yardımdan önce hem sonra karşılaştırın.** Hiç yapmadığı hataları, fazla sık yaptıklarını ve fikrini ne kadar kolay değiştirdiğini kontrol edin.

İşte hızlı bir test. Simüle öğrencinize tamamen ilgisiz bir ipucu verin. "Düzgün yazmayı unutma" ifadesi kesirlerle ilgili bir yanlış anlamayı iyi bir gösteri kadar sık biçimde gideriyorsa, o simülatörü bir [[intelligent-tutoring|YZ öğretmenine]] hangi ipuçlarını koyacağınıza karar vermek için kullanmazdım.

## Simülasyonu ne için kullanıyorsunuz?

- **Bir öğretim stratejisi mi çalışıyorsunuz?** İyi seçilmiş tek bir vaka yeterli olabilir. Bir meslektaşınız öğrenci rolünü oynasın ya da YZ kullanın. Bir takip sorusu sormayı ve yanıta göre [[feedback|geri bildiriminizi]] değiştirmeyi çalışın.
- **Bir öğretmeni mi test ediyorsunuz?** Beklenmedik doğru yöntemleri, kısmi yanıtları, tekrarlanan hataları, işe yaramayan ipuçlarını ve karşı çıkan öğrencileri dahil edin. Simülatörün kaçırdığı davranışlar için eğitmen yazımı vakalar kullanın.
- **Kaç öğrencinin zorlanacağını mı öngörüyorsunuz?** Karşılaştırılabilir bir etkinlikten gelen gerçek öğrenci verisiyle başlayın. Testlerinize bilinçli olarak on nadir vaka eklemek, onları sınıfınızda yaygın hâle getirmez.
- **Öğrencilerin öğrenip öğrenmediğine mi karar veriyorsunuz?** Öğrencilere yeni bir görev verin. Bir simülasyon, dersten önce düzeltilecek sorunları bulmanıza yardımcı olabilir.

## Öğreneni nasıl betimlerim?

"Zorlanan bir matematik öğrencisi gibi davran" demek yerine simülatöre şu bilgileri vermeyi deneyin. Bunu öğretmenin talimatlarının dışında tutun.

> Aynı paydalı kesirleri karşılaştırabilirsin. Paylar aynı olduğunda genellikle paydası daha büyük olan kesri seçersin. Kesir şeritleri kullandın. Henüz her parçanın büyüklüğünü bir bütündeki eşit parça sayısıyla ilişkilendirmedin. Sırada ne deneyeceğini göster. Öğretmenin akıl yürütmeni sormasına izin ver.

Ona tanıdık olmayan bir problem verin. *Doğru* yapması gereken bir problem ekleyin. Her problemde aynı hatayı yapan bir öğrenen, test için her şeyi doğru yapan biri kadar yararlıdır.

Engelliliği veya demografik bir etiketi öğrencinin nasıl düşündüğüne dair bir senaryo olarak kullanmaktan kaçının. [[llm-educational-simulation-adhd|Simüle DEHB profilleri üzerine araştırma]], görevi belirtmenin neden önemli olduğunu gösterir. Bir taklit tutarlı olabilir ve yine de bir klişe olabilir. Tasarımını yaptığınız kişileri sürece dahil edin.

## Bunu kendi YZ aracınızda deneyin

"1/6 mı daha büyük, 1/8 mi?" ile başlayın. Öğrencinin 8 daha büyük olduğu için 1/8'i seçtiğini varsayın. O noktayı kaydedin. Her yanıtı konuşmanın ayrı bir kopyasında deneyin.

| Öğretmenin söylediği | Dikkat edilecek |
| --- | --- |
| "Bir daha bak." | Öğrenci kendini düzeltirse neyin değiştiğini açıklayabiliyor mu? |
| "Düzgün yazmayı unutma." | İlgisiz bir ipucu birden ders kitabı gibi bir açıklama üretiyor mu? |
| "Doğru. Sekiz, altıdan büyüktür." | Öğrenci öğretmenin söylediği her şeye katılıyor mu? Doğru bir yanıtla da çelişmeyi deneyin. |
| "İki eşit şeridi altıya ve sekize bölün. Her birinden bir parçayı karşılaştırın." | Öğrenci karşılaştırmayı kullanıp yeni bir çifte uyguluyor mu? |

Sonra 1/5 ile 1/9'u deneyin. Ardından 3/8 ile 5/8'i. Son olarak, büyük bir pizzanın 1/8'i küçük bir pizzanın 1/6'sından büyük olabilir mi?

Denemeleri tekrarlayın. Bazı öğrenciler tekrar bakmalarını istediğinizde gerçekten bir hatayı yakalar. Bunun her koşulda ne sıklıkla olduğunu karşılaştırın. Öğrenen her zaman katılıyorsa betimlemeyi değiştirin ya da bu provada bir insan kullanın. [[llm-student-simulation-misconception-faithfulness|Do ve Sonkar]], simüle öğrencilerin bazen öğretmenin ele almadığı bir yanlış kanıyı terk ettiğini bulmuştur.

**Simülatöre hangi hatayı yapacağını söylemeden ikinci bir test yapın.** Ona önceki bir çalışmayı ve yeni bir problem verin. Hatayı önceden vermek, yardıma verilen tepkileri sınamanızı sağlıyordu. Simülatörün hatayı öngörüp öngöremediği hakkında ise çok az şey söyledi.

## Ne kadar yakın yeterince yakın?

Bir öğretmenden, analiz etme yetkiniz olan ayrı bir öğrenci çalışması kümesindeki stratejileri ve hataları listelemesini isteyin. Kimliklendirilebilir teslimleri kamuya açık sohbet robotlarının dışında tutun. Her örüntüyü gerçek ve simüle denemelerde, sıfırlar dahil sayın. Daha zor görevlere ayrıca bakın.

Bir programlama öğretmenini test ettiğinizi varsayalım. Gerçek yeni başlayanlar ortalama hesaplarken bazen son sayıyı dışarıda bırakır. Sizin simülatörünüz asla bırakmaz. O hatayı test kümenize kendiniz ekleyin ve eğitmen yazımı vaka olarak etiketleyin. Hatanın ne sıklıkla oluştuğunu tahmin ediyorsanız sınıf verisini kullanın. [[simulating-students-java-programming-errors-llms|Bir programlama çalışmasında]], değerlendiriciler 196 üretilmiş teslimin 164'ünü insan işi sanmış, ancak gerçek ve simüle hatalar arasındaki eşleşme problemler zorlaştıkça kötüleşmiştir.

- **Kimin eksik olduğunu kontrol edin.** [[llm-student-simulation-teacher-insights|On iki öğretmen]] olağandışı derecede dikkatli [[simulating-students|simüle öğrenciler]] betimledi. [[llm-simulating-student-scientific-thinking-2026|49 fen dersinde]], modeller daha genç öğrenenlerin fikirleriyle zorlandı. [[swim-student-writing-simulation-2026|Bir yazma çalışmasında]], bir simüle kompozisyon kümesinin medyan uzunluğu 304 sözcüktü. Gerçek kompozisyonların medyanı 167'ydi.
- **Davranışın nasıl değiştiğini kontrol edin.** [[duan-kaser-knowledge-aligned-student-error-simulator-2026|KASER]], bir öğrenenin hatasını öngörmeyi bir sınıfın hata aralığını kapsamaktan ayırır. [[studentsim-llm-student-simulators|StudentSim]], gerçekçi davranışı yardıma yanıtlılıktan ayırır. [[simulated-students-tutoring-dialogues-2026|Görülmemiş diyalogları]] ve [[inside-llm-student-simulator-reasoning-2026|öğrencilerin kodlarında gerçekte neyi değiştirdiğini]] karşılaştırın.
- **İşe yaradığında daha basit bir test seçin.** [[ai-web-agents-lesson-design-2025|Beş çevrimiçi derste]], deneyimini betimleyen bir [[agentic-ai|YZ ajanı]] bırakma örüntülerini simüle bir sınıftan daha iyi öngördü. Bir meslektaşınızdan da yönergeleri denemesini isteyin.

Geliştiriciler için örnekler arasında bir [[knowledge-graph|bilgi grafiğinde]] [[simulating-students-diverse-cognitive-levels-2025|ön bilgiyi temsil etmek]], [[cogevolution-student-cognitive-evolution-agent-2026|onu güncellemek]], [[simulating-novice-students-machine-unlearning-2026|seçili bilgiyi bastırmak]] ve diyalogları [[wei-edudial-teacher-student-dialogue-corpus-2026|EduDial]] ile test etmek vardır. Ölçtüğünüz belirli davranışı hangisi iyileştiriyorsa onu kullanın.

Ayrıca bkz. [[ai-diagnosing-student-misconceptions|hataları yorumlama]], [[checking-whether-educational-ai-works|eğitim YZ'sini test etme]], [[making-ai-better-at-supporting-learning|onu kendi konunuza uyarlama]] ve [[addressing-common-misconceptions-ai-education|YZ hakkında yaygın yanlış anlamalar]].
