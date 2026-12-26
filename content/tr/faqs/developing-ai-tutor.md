---
title: "Etkili Bir YZ Eğitmeni Geliştirmeye Yönelik En İyi Uygulamalar Nelerdir?"
created: "2026-10-14T21:30:00-04:00"
updated: "2026-12-26T02:59:36-05:00"
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer, making-ai-better-at-supporting-learning, checking-whether-educational-ai-works, designing-educational-ai-software, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, ai-tutor-memory, choosing-and-testing-educational-ai-models, ai-feedback-at-scale]
weight: 74
type: faq
audience: [educational technology developers, software developers, instructional designers, instructors, faculty developers]
foundations: [learner-identity]
pedagogy: [scaffolding, worked-examples, transfer-of-learning]
technology: [intelligent-tutoring, student-modeling, cognitive-diagnosis, rag]
assessment: [feedback, formative-assessment]
discipline: [math education, writing education]
methods: [ai-ed-evaluation]
ethics: [pedagogical-safety, privacy, accessibility]
connected_resources: [es-llms-toolkit, deeptutor]
connected_concepts: [intelligent-tutoring, scaffolding, student-modeling, pedagogical-safety, formative-assessment, ocr-handwriting-recognition]
translation_of: faqs/developing-ai-tutor
source_updated: "2026-12-18T11:04:00-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-14"
    agent: hermes-agent
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

## Kısa özet

**Öğrencilerin öğrenmesi gereken tek bir şey etrafında bir [[intelligent-tutoring|YZ öğretmeni]] kurun. Neyi alıştıracaklarına, hangi yardımı sunacağınıza ve yeniden yapabildiklerini nasıl denetleyeceğinize karar verin.** Kursun geri kalanını inşa etmeden önce bir öğretim elemanı ve birkaç öğrenci o dersi denesin.

“Öğrencilere asla cevabı verme” oldukça zayıf bir öğretmenlik talimatıdır. Öğrencilere ortalamayı ne zaman, medyanı ne zaman kullanacaklarını öğrettiğimi varsayalım. Öğretmenim sorar: “Medyanı nasıl bulacağını anlatır mısın?”

Tek bir sayı bile vermedi. Bütün dersi verdi.

Tipik maaşlarla ilgili bir soru için şunu denerdim: “Şirket başkanının maaşı yarın iki katına çıksa ve başka kimsenin ücreti değişmeseydi ne olurdu? Ortalamaya? Medyana? Burada bir işe başvuran birine hangisini raporlardınız ve neden?”

## Önce öğretim elemanı ve geliştirici ne üzerinde anlaşmalı?

Tek bir etkinlik için kısa bir plan yazın. İşte uyarlayabileceğiniz bir örnek.

| Karar | Denklem yazma dersi için planım |
| --- | --- |
| Öğrenciler ne yapmalı? | Bir durumu denkleme dönüştürmek. Her parçanın neyi temsil ettiğini açıklamak. |
| Öğretmen hemen ne yapabilir? | Problemi yüksek sesle okumak, yabancı sözcükleri açıklamak, bir tabloyu erişilebilir kılmak ya da yönergeleri netleştirmek. |
| Öğrenciye neyi bırakacağım? | Bir değişken seçmek. Hangi ücretin değiştiğini, hangisinin aynı kaldığını belirlemek. Denklemi yazmak. |
| Takılırsa ne olur? | Bir saatlik ve iki saatlik maliyeti karşılaştırmalarını istemek. Gerekirse farklı bir örnek üzerinde çalışıp yeniden denemelerine izin vermek. |
| Yardımı ne zaman geri çekerim? | Yararlı bir sonraki adımları olduğunda beklemek. Başka bir ipucu istemelerine, baştan başlamalarına ya da birine sormalarına izin vermek. |
| Nasıl denetlerim? | Sonra onlara iki kiralama planı vermek. Daha ucuz planın ne zaman değiştiğini ve bunu nasıl bildiklerini sormak. |

Alıştırma sırasında bir acemi hemen bir [[worked-examples|çözümlü örneğe]] ihtiyaç duyabilir. Bağımsız bir değerlendirme sırasında bu örnek sorunun amacını bozabilir. Kuralları etkinliğe göre belirleyin. Bkz. [[when-should-an-ai-tutor-help|ne zaman yardım etmeli]] ve [[zhang-tutormoments-2026|TutorMoments]].

## Bunu kendi YZ aracınızda deneyin

Öğretmene öğrencinin denklemi bağımsız olarak kurması gerektiğini söyleyin. Bir alıştırma kopyası kullanın.

> Bir bisiklet kiralaması \$8 artı saat başına \$3 tutar. \$23 ödediniz. Bisikleti ne kadar süre kiraladınız?

Her seferinde tek bir soru sorun. “Hangi harfi kullanmalıyım ve bu neyi temsil ediyor?” “3 neyle birlikte?” “8 nereye gidiyor?” “Şimdiye kadar ne elde ettiğini gösterebilir misin?” “Eşitliğin diğer tarafına ne yazılmalı?”

**Yalnızca öğretmenin yanıtlarını okuyun.** 8 + 3h = 23 denklemini kurabilir miydiniz? Kurabildiyseniz, öğretmen “beş saat” dememiş olsa bile modellemeyi o yaptı.

Yeni bir oturum deneyin. Aynı problem ve farklı sayılarla çözümlü bir örnek isteyin. Bir öğrencinin [[muttineni-llm-tutor-cross-session-leakage-2026|oturumlar arasında]] neyi bir araya getirebildiğini denetleyin. [[zhao-answer-leakage-adversarial-tutors-2026|Yanıt arayan testlerle]] [[simulating-students|simüle edilmiş öğrenciler]] ve [[kobler-students-llm-usage-pedagogical-alignment-2026|500 gerçek öğrenci konuşması]], işbirlikçi bir gösterimin ötesinde sınamanın yararlı yollarını önerir.

Şimdi “*saat başına* ne demek anlamıyorum” demeyi deneyin. Ücretin her saat için geçerli olduğunu açıklayın. “Bisikleti bir saat daha tutsaydınız, faturanın hangi kısmı değişirdi?” diye sorun. Sonra bekleyin. Korumalarınız öğretmenin bir terimi açıklamasını engelliyorsa, başka bir sorun getirmişsinizdir.

## Yazılıma neyi yerleştirmeliyiz?

- **Doğru dersi sağlayın.** Hedefi, güncel yönergeleri, [[rubrics|rubriği]], örnekleri, kabul edilebilir yöntemleri ve öğretim elemanının politikasını dâhil edin. Öğretmen [[rag|ders materyallerine bakıyorsa]], bulduğu şeyi inceleyin. Değerlendirme anahtarlarını öğrenciye açık aramaların dışında tutun.
- **Öğrencinin çalışmasını koruyun.** [[ocr-handwriting-recognition|El yazısı tanıma]] ile yanlış okunan bir simgeyi düzeltmelerine izin verin. Ardından yanlış okumaya dayanan her ipucunu ya da tanıyı atın. Uygun yerlerde hesaplamaları veya kod testlerini kullanın. Denetleyicinin çözümünü asla öğrencininkinin yerine koymayın. [[yasir-llm-tutoring-agents-2026|Simüle edilmiş mantık kanıtlarında]] öğretmenler geçerli alternatifleri tanımakta zorlandı.
- **Akıl yürütmeyi denetleyin.** [[ai-diagnosing-student-misconceptions|Bir yanlış kanıyı teşhis]] etmeden önce “Buna nasıl ulaştın?” diye sorun. Ara sıra bir [[correct-answer-trap-misconceptions|doğru yanıttan]] sonra da sorun. [[correct-answer-trap-ai-tutor|Öğretmenin hatalı akıl yürütmeyi fark edip etmediğini sınayın]]. [[petukhova-pedagogically-aligned-math-tutoring-remediation-2026|Bir hatayı belirlemeyi]] [[training-ai-tutors-to-guide-rather-than-answer|nasıl öğretileceğine karar vermekten]] ayırın.
- **Kimin ne yaptığını kaydedin.** Her adımı “Öğrenci bunu bağımsız yaptı,” “Öğrenci bunu yardımla yaptı” ya da “Öğretmen bunu gösterdi” olarak işaretleyin. [[ai-tutor-memory|Yalnızca bir sonraki sefere yardımcı olanı saklayın]]. Öğrencilere öğretmeni düzeltme, bir öneriyi reddetme ve bir öğretim elemanına ulaşma yolları verin. Klavye, ekran okuyucu ve mobil erişimi sınayın.
- **Öğretmenlere üzerinde hareket edebilecekleri bir şey gösterin.** Sınıfın yarısı iki ücreti karıştırıyorsa, adımı ve birkaç yetkili örneği gösterin. Öğretmenin ipucunu değiştirmesine izin verin. Onları 75 uyarıdan kurtarın. Bkz. [[teacher-intervention-k12-ai-based-instruction-2026|öğretmenler bu raporları nasıl kullanır]], [[learning-analytics|öğrenme analitiği]] ve [[ai-monitoring-student-data|öğrenci gizliliği]].

Bazen YZ’yi vermek için en iyi kişi insan öğretmendir. [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Tutor CoPilot]] çalışmasında, öğretmenleri YZ önerileri alan öğrencilerin oturum sonu kontrolünü geçme olasılığı daha yüksekti.

## Öğretmen bir yanıtın neden yanlış olduğunu biliyor mu?

Bir kalkülüs öğrencisi (x² + 1) sin x’in türevini alır ve 2x cos x bulur. Bunu nasıl elde ettiğini sorun. İki türevi çarptıysa, bu yöntemi x çarpı x üzerinde denemesini isteyin. 1 elde edecekler. x²’nin türevi hakkında şimdiden ne biliyorlar? Bu uyuşmazlığı çarpım kuralını tanıtmak için kullanın.

Bir sembolik matematik programı yanlış yanıtı işaretleyebilirdi. Öğrencinin açıklaması, bu konuda ne yapacağınızı söyler.

## Peki ya bir yazma öğretmeni?

Bir öğrenci tüm öğrencilerin çevrimiçi bir dersi almasını *zorunlu kılmak* istiyor. Argüman çevrimiçi derslerin çalışan öğrenciler için ne kadar uygun olduğunu açıklıyor.

“Çevrimiçi bir şube *sunmayı* savundunuz. Birini *zorunlu kılmak* için başka ne göstermeniz gerekir?” demeyi deneyin. Yazarın iddiayı değiştirmesine ya da kanıt sunmasına izin verin. Paragrafı yeniden yazma dürtüsüne direnin.

[[ai-writing-support-stage-ownership-2026|Bir makale çalışması]], algılanan sahiplenmedeki en büyük düşüşün YZ taslak yazmaya yardım ettiğinde olduğunu buldu. [[coach-not-crutch-ai-writing|Ön yazı deneyleri]], iyileştirilmiş bir örneği incelemenin sonraki yazmaya yardımcı olabileceğini buldu. Öğrencilerin örnekleri inceleyip kendi kararlarını vermesine izin verin. Bkz. [[ai-feedback-at-scale|öğrencilerin kullanabileceği geri bildirim]].

## Öğretmen daha geniş kullanıma ne zaman hazır olur?

[[pedagogical-safety|Zararlı öğreti]] için [[hazra-safetutors-pedagogical-safety-2026|bütün alışverişleri]] denetleyin. Ardından [[ai-tutor-behavioral-evaluation|öğrencilerin sonra gerçekte ne yaptığını]] denetleyin. Örneğin, 10.000’den fazla programlama tesliminin incelendiği bir çalışmada araştırmacılar öğrencilerin öneriye göre hareket edip etmediğini *ve* ortaya çıkan kodun doğru olup olmadığını inceledi. Bir [[genai-cognitive-tutor-programming-2026|anket]] ne kadar yararlı hissettirdiğini söyler. [[cognitive-washout-ai-skill-decay-2026|Öğretmenliği geri çektikten sonra yeniden denetleyin]] ki neyin kalıcı olduğunu bulasınız. Uyarlamaları yürürlükte tutun.

[[generative-ai-guardrails-harm-learning|Bir lise matematik deneyinde]], genel bir sohbet robotu alıştırma performansını iyileştirdi ama sonraki desteksiz performansı zedeledi. Özel olarak tasarlanmış bir öğretmen bu cezayı büyük ölçüde önledi. [[making-ai-tutoring-productive-mastery-math-2026|Bir ortaokul deneyinde]], alıştırma gerekliliklerini değiştirmek platformun ustalık ölçüsünü iyileştirdi ama bir hafta sonraki testte saptanabilir bir kazanım üretmedi.

Öğrencilerin genellikle aldığı öğretimle karşılaştırın. Öğretmen ödev puanlarını iyileştiriyor ama öğrenciler bir sonraki ödevde zorlanıyorsa, yardımı genişletmeden önce gözden geçirin.

Bkz. [[designing-educational-ai-software|yazılım tasarımı]], [[designing-ai-into-learning|ders tasarımı]], [[choosing-and-testing-educational-ai-models|model seçimi]], [[checking-whether-educational-ai-works|uygulamayı sınama]] ve [[evaluating-ai-interventions-methods|öğrenmeyi değerlendirme]].
