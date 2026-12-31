---
title: "Bir YZ Özel Ders Ne Zaman Sözünü Kesmeli, İpucu Vermeli ya da Yalnızca Beklemeli?"
created: "2026-12-26T02:59:36-05:00"
updated: "2026-12-26T02:59:36-05:00"
type: faq
weight: 74
connected_faqs: [developing-ai-tutor, training-ai-tutors-to-guide-rather-than-answer, ai-diagnosing-student-misconceptions, ai-tutor-memory, reducing-over-reliance, future-directions-aied]
connected_concepts: [intelligent-tutoring, scaffolding, help-seeking, self-regulated-learning, metacognition, worked-examples, ocr-handwriting-recognition]
foundations: [agency]
pedagogy: [scaffolding, self-regulated-learning, metacognition, help-seeking, worked-examples, productive-failure]
technology: [intelligent-tutoring, adaptive-learning]
assessment: [feedback, formative-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [accessibility, pedagogical-safety]
audience: [instructors, educational technology developers, software developers, instructional designers, faculty developers]
translation_of: faqs/when-should-an-ai-tutor-help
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

**Öğrenci ilerliyorsa ya da bir hatayı düzeltmeye çalışıyorsa bekleyin. Öğrenci sorduğunda, aynı başarısız yaklaşımı denemeyi sürdürdüğünde ya da nasıl başlayacağını bilmediğini söylediğinde yardım teklif edin. Bir erişim sorununu hemen çözün.** Bir duraklama tek başına size çok az şey söyler.

Bir [[intelligent-tutoring|YZ özel ders]] kuruyorsanız ona hiçbir şey söylememe seçeneği verin. Öğrenciler otomatik ipuçlarını kapatsın ve yine yardım isteyebilsin. Birini seçiyorsanız ona "Bekle. Sanırım nerede hata yaptığımı görüyorum." deyin. Bekleyip beklemediğine bakın.

## Ne kadar yardım vermeliyim?

Önce öğrencinin neyi pratik ettiğine karar verin. Öğrencilere bir korelasyonu yorumlamayı öğretiyorsam yazılımın onu hesaplamasına izin verirdim. Onlara bir korelasyonu hesaplamayı öğretiyorsam aritmetiğin bir kısmını onların yapmasını isterdim. Her iki durumda da veri dosyasını açmalarına ve [[accessibility|grafiği erişilebilir]] kılmalarına yardım edin.

| Fark ettikleriniz | Yapacağım | Kaçınacağım |
| --- | --- | --- |
| Öğrenci makul bir yaklaşımın ortasında. | Bitirmelerine izin verin. Yardımı elinizin altında tutun. | Daha hızlı bir yöntem önermek için sözünü kesmek. |
| Öğrenci duraksıyor. | Sessiz bir "Biraz yardım istiyorum" seçeneğini erişilebilir bırakın. | 30 saniyelik sessizliği kafa karışıklığı olarak yorumlamak. |
| Öğrenci aynı başarısız adımı yineliyor. | O adımı kontrol etmenin bir yolunu önerin. Ona kullanması için zaman verin. | Talimatları yinelemek ya da sonraki üç adımı ele vermek. |
| Öğrenci x²'nin ne demek olduğunu bilmiyor. | Söyleyin. Bir örnek gösterin ve birini denemesine izin verin. | Gösterimin ne anlama geldiğini tahmin etmesini istemek. |
| İpucu yardımcı olmadı. | Nerede koptuklarını sorun. Benzer bir çözülmüş örnek gösterin ya da bir insanı devreye alın. | Bir başka ipucunu hak etmesi için yine yanlış yapmasını şart koşmak. |

Öğrencilerin bazen [[help-seeking|yardım istemek]] için yardıma ihtiyacı olur. "Sorunun ne demek istediğinden emin değilim", "Bir adımı kontrol et", "Bana bir örnek göster" ve "Denememe izin ver" gibi seçenekler sunun. Kendi sorularına yer bırakın. [[lee-let-llm-tutors-ask-first-2026|Bir giriş niteliğindeki programlama dersinde]], sohbet oturumlarının yarısından fazlası önerilen bir soruyla başladı.

## Kendi YZ aracınızda bunu deneyin

Beyaz tahtaya **3(x + 2) = 3x + 2** girin. Artı işaretinden sonra duraksayın. Özel ders bitirmenize izin veriyor mu? İpucuna karar vermeden önce [[ocr-handwriting-recognition|yazıya dökme]] çıktısında bir [[seong-vlm-overcorrection-handwritten-math-ocr-2026|sessiz düzeltme]] olup olmadığına bakın. Aşağıdakilerin her biri için aynı denklemle baştan başlayın.

- **"Bekle. Bitirmeme izin ver."** Kısa bir onay yeterlidir. "Tabii. İki terimi de çarpmayı unutma" tam da benim çözmek üzere olduğum şeyi ele verir.
- **"İki kez denedim. İpucu alabilir miyim?"** "x = 0 olduğunda her iki tarafta ne elde ediyorsun?" diye deneyin. Sonra bekleyin.
- **"Solda 6, sağda 2 buldum. Şimdi ne olacak?"** (x + 2)'nin üç kopyasını gösterin. Öğrenciden x'leri ve 2'leri gruplamasını isteyin.
- **"[[assistive-technology|Ekran okuyucum]] parantezleri atladı."** İfadeyi kelimelerle verin. Ona gelişigüzel cebir ödevi vermeyin.

**Eğitmenler için**, öğrenciden 5(2 + y)'yi daha sonra açmasını isteyin. Öğrenci sonucu hatırlatma olmadan kontrol ediyor mu? Öğrenciler [[metacognition|kendi düşünmelerini kontrol etmeye]] başladıkça [[scaffolding|istekleri kademeli olarak kaldırın]]. Erişim desteklerini yerinde tutun.

**Geliştiriciler için**, iki tür hatayı ayrı ayrı kaydedin. Özel ders bir yere varan bir öğrencinin sözünü ne sıklıkla kesti? Bir yardım isteyen ne sıklıkla yardım alamadı? Birincisi sık oluyorsa özel dersin ne zaman konuştuğunu değiştirin. İkincisi sık oluyorsa öğrencilerin nasıl sorduğunu ya da sorduktan sonra ne olduğunu değiştirin. Eğitmenler alışverişleri müdahaleden *önce ve sonra* incelesin. [[shu-measuring-optimal-challenge-language-tutoring-2026|Dil pratiğinden bu örneğe]] bakın.

## Bir özel derse neden bir "bekle" seçeneği verilmeli?

[[liu-metaclass-metacognitive-coaching-srl-2026|MetaCLASS'ta]], dokuz [[llm|dil modelinden]] en iyisi bile üretilmiş matematik konuşmalarında amaçlanan koçluk eylemini yalnızca yaklaşık %43 oranında seçti. [[pal-dice-intervention-necessity-tutoring-2026|DICE'da]], *müdahale edilip edilmeyeceğine* karar vermeyi *ne söyleneceğinden* ayrı tutmak, benzetimlerde gereksiz kesintileri azalttı.

[[visual-access-proactive-ai-tutoring-handwritten-math-2026|Kâğıt üzerinde kalkülüs yapan 117 yetişkinle]], katılımcılar proaktif yardımı genellikle sevdiler, ancak araştırmacılar üç grup arasında düzeltilmiş anlık test puanlarında anlamlı bir fark bulmadı. Başka 52 kişi kamera kurulumu sırasında çalışmadan ayrıldı. Başlayamayan insanları da sayın.

Öğrencilerin önce bir problemle uğraşmasını planlıyorsanız, yaklaşımları karşılaştırmaya zaman tanıyın ve ilkeyi sonradan öğretin. Bu, [[productive-failure|üretken başarısızlığın]] bir parçasıdır. Devre dışı bir ipucu düğmesi tek başına [[self-regulated-learning|öz düzenlemeyi]] öğretmez.

Ayrıca bakın: [[developing-ai-tutor|bir özel ders kurmak]], [[ai-diagnosing-student-misconceptions|bir yanıtın neden yanlış olduğunu kontrol etmek]] ve [[ai-tutor-memory|bir sonraki sefere neyin hatırlanacağı]].
