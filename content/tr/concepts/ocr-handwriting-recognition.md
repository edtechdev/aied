---
title: "OCR ve El Yazısı Tanıma"
created: "2026-12-26T02:59:36-05:00"
updated: "2026-12-26T02:59:36-05:00"
type: concept
confidence: medium
technology: [multimodal, intelligent-tutoring, cognitive-diagnosis]
assessment: [automated-assessment, assessment-validity, academic-integrity, feedback]
ethics: [accessibility, assistive-technology, privacy]
methods: [benchmark]
connected_concepts: [multimodal, automated-assessment, assessment-validity, cognitive-diagnosis, intelligent-tutoring, math-education, accessibility, academic-integrity, privacy]
connected_articles: [seong-vlm-overcorrection-handwritten-math-ocr-2026, hans-handwritten-answer-sheet-parsing-2026, gao-homework-in-the-wild-mllm-perception-2026, chowdhury-rubric-grading-handwritten-programming-2026, sun-edu-circuit-hw-handwritten-solutions-2026, llm-cognitive-diagnosis-handwritten-math, visual-access-proactive-ai-tutoring-handwritten-math-2026, penquiry-pen-based-llm-qa-2026, wright-transcription-not-generation-2026, genai-cybersecurity-ocr-multimodal-instruction-2025]
connected_faqs: [choosing-and-testing-educational-ai-models, ai-grading-fairness-reliability, ai-diagnosing-student-misconceptions, developing-ai-tutor, when-should-an-ai-tutor-help, ai-disabled-neurodivergent-learners, ai-monitoring-student-data]
translation_of: concepts/ocr-handwriting-recognition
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

> **Optik karakter tanıma (OCR)** bir metin görüntüsünü arayabileceğiniz, düzenleyebileceğiniz ya da sesli okutabileceğiniz metne dönüştürür. **El yazısı tanıma**, öğrencilerin kâğıt üzerinde ya da dijital bir beyaz tahtada çalışıp yazdıklarını daktilo etmeden [[feedback|geri bildirim]] almasını sağlar. Yazılım bir eksi işaretini kaçırırsa, bir [[intelligent-tutoring|YZ öğretmeni]] sonraki on dakikayı öğrencinin hiç yapmadığı bir hatayı açıklamakla geçirebilir. Ayrıca kopyalarken [[seong-vlm-overcorrection-handwritten-math-ocr-2026|bir hatayı düzeltebilir]] ve yardım etme fırsatını kaçırabilir. **Bir yoruma ya da nota dayanarak işlem yapmadan önce, yazılımın ne okuduğunu denetleyin.**

## Dikkate Alınması Gereken Sorular

- Bir öğrenci **3(x + 2) = 3x + 2** yazıyor. Fotoğrafını çekip bir YZ aracından bunu tam olarak kopyalamasını istiyorsunuz. Sağ tarafta hangi ifadenin görüneceğini öngörüyorsunuz? Deneyin.
- Siz ve YZ, on puan değerindeki bir problemde bir öğrenciye aynı puanı verdiniz. Aynı işe kredi verdiğinize sizi ne ikna ederdi?
- Bir öğrenci bir yanıtın üzerini çizip üstüne başka bir yanıt yazıyor. Yanıtı puanlıyor olsaydınız hangi kısımları görmek isterdiniz? Peki öğrencinin problemi çözmeyi nasıl öğrendiğini anlamaya çalışıyor olsaydınız?
- Bir öğrenci taranmış bir bölümü ekran okuyucuyla dinleyebiliyor. Yazılımın iki sütunu doğru sırada okuyup okumadığını nasıl denetlersiniz?

## Giriş

Bir meslektaşınızdan, öğrencilerinizin el yazısı yanıtlarını, kimsenin el yazısını görmeden puanlayabilmeniz için daktilo etmesini istediğinizi varsayın. İşin yarısında meslektaşınızın bazı yanıtları düzelttiğini öğreniyorsunuz. [[rubrics|Rubrikinizi]] iyileştirmek için ne kadar daha zaman harcardınız?

**3(x + 2) = 3x + 2** ifadesine bir daha bakın. Yazılım sağ tarafı **3x + 6** olarak değiştirirse, cebiri doğru yapmış ama öğrencinin yanıtını yanlış aktarmış olur. Aldığı iş öğrencinin dağılma özelliğini doğru kullandığını gösteriyorsa, bir özel ders öğretmeni öğrenciden bu özelliğe neden bir daha bakmasını ister?

[[seong-vlm-overcorrection-handwritten-math-ocr-2026|Seong ve arkadaşları]], 15 [[multimodal|görme-dil modelinden]] el yazısı [[math-education|matematiği]] yazıya dökmelerini istediklerinde bu sorunla karşılaştı. Hataları olduğu gibi bırakma yönündeki açık talimatlar bile sorunu çözmeye çok az katkı sağladı. Bir yazıya dökme, sayfadaki neredeyse her karakterle eşleşip yine de görmeye ihtiyaç duyduğunuz tek karakteri kaybedebilir.

## Yazılım ne okumak zorunda?

El yazısını metne dönüştürmek için **el yazısı metin tanıma (HTR)** terimini görebilirsiniz. Bir yanıt kâğıdını okumak, yazı tamamen okunaklı olsa bile en az üç kararı içerir.

- **İşaretleri tanıma.** Bu bir eksi işareti mi, bir kesir çizgisi mi, yoksa öğrencinin bir yanıtın üzerine çektiği bir çizgi mi?
- **Neyin neye ait olduğunu çözme.** Kesir çizgisi tüm ifadeyi kapsayacak biçimde uzuyor mu? Kenardaki işlem hangi soruyu yanıtlıyor? Ok nereye bakıyor?
- **Neyi tutacağına karar verme.** Öğrenci yanıtı değiştirdi mi yoksa bir adım mı ekledi? Kurşun kalemle yazılmış yorum öğrencinin mi, bir sınıf arkadaşının mı yoksa öğretim elemanının mı?

Bu kararlar kısmen sonuçla ne yapmayı planladığınıza bağlıdır. [[hans-handwritten-answer-sheet-parsing-2026|Wu ve arkadaşları]], sekizinci sınıf öğrencilerinin matematik yanıtlarına ait 5.000'den fazla görselde silintilerin, üzeri çizilmiş işlerin ve üstüne yazmanın konumlarını işaretledi. Üzeri çizilmiş bir yanıtı kaldırmak final yanıtı okumayı kolaylaştırabilir. Öğrencilerden kendi hatalarını bulup düzeltmelerini istediyseniz, istediğiniz kanıtın bir kısmını tam da kaldırmış olursunuz.

Bazı uygulamalar metni çıkarıp başka bir programa iletir. Bazıları görüntüyü doğrudan bir [[multimodal|çok kipli modele]] gönderir. **Dijital mürekkeple** bir uygulama, siz yazarken kalem vuruşlarını tek tek kaydedebilir. Bitmiş bir çözümün fotoğrafı, iki satırdan hangisinin önce geldiğini tahmin etmenize bırakabilir. Bir kayıt size sırayı gösterebilir. Öğrencinin sorusunu yanıtlamak için bu kadar bilgiye ihtiyacınız var mı?

## Tanıma ne zaman yardımcı olur?

**Bir okumayı erişilebilir kılmak.** Erişilebilir kaynak belgeniz hâlâ elinizdeyse onu paylaşın. Elinizde yalnızca bir tarama varsa ve içinde bir sözcüğü seçemiyorsanız OCR deneyin. Sonra sonucu dinleyin. Ekran okuyucu, cümlenin ortasında ilk sütunu kesip ikinciye mi geçiyor? Başlıkları, tabloları ve denklemleri de denetleyin. [Taranmış PDF'leri denetleme üzerine W3C kılavuzu](https://www.w3.org/WAI/WCAG22/Techniques/pdf/PDF7) okuma sırasını sınamanın birkaç yolunu verir. Yalnızca aranabilirlik, belgenin geri kalanının [[accessibility|erişilebilirliği]] hakkında size çok az şey söyler.

**Yazması zor bir soru sormak.** Bir grafikteki dört eğriden birinin belirli bir kıvrımını betimlemeyi deneyin. Ne kadar sürdü? [[penquiry-pen-based-llm-qa-2026|Penquiry]]'de öğrenciler, hakkında soruları olan materyalin kısmına işaret etmek için bir kalem kullanabiliyordu. Bir siber güvenlik laboratuvarında [[genai-cybersecurity-ocr-multimodal-instruction-2025|Patel ve arkadaşları]], bir slaytın metnini çıkarmanın metin ağırlıklı yönergeler için iyi çalıştığını buldu. Slaytı da görebilen bir model, görsel olarak karmaşık materyali daha iyi ele aldı.

**Kâğıt üzerinde çalışırken yardım almak.** [[visual-access-proactive-ai-tutoring-handwritten-math-2026|Kotalwar ve arkadaşları]], bir [[intelligent-tutoring|YZ öğretmenine]] el yazısı kalkülüs işinin kamera görüntüsünü verdi. Öğretmen öğrencilerin işini daha sık denetledi. 117 yetişkinle yapılan bu deneyde araştırmacılar, kamera görüntüsü olan ve olmayan gruplar arasında sonraki test puanlarında istatistiksel olarak anlamlı bir fark bulmadı. İşi görebilmek öğretmenin ne yaptığını değiştirir. Öğrencilerin daha çok öğrenip öğrenmediği ayrı bir sorudur.

## Öğrenci yanıtı boş mu bıraktı?

48 el yazısı programlama sınavı üzerine bir ön baskıda [[chowdhury-rubric-grading-handwritten-programming-2026|Chowdhury ve arkadaşları]], bir sistemin kâğıtları metne dönüştürürken **yanıtların %13'ünü** atladığını ya da yanlış yere koyduğunu buldu. Bazı yanıtlar yanlış sorunun altına düştü. Yazılımın boş bir yanıt için sıfır verdiğini ve yalnızca kaç puan verileceğinden emin olmadığı durumları işaretlediğini düşünün.

Peki [[automated-assessment|otomatik notlar]] sizinkilerle eşleşiyorsa? [[sun-edu-circuit-hw-handwritten-solutions-2026|Sun ve arkadaşları]], devre problemlerine ait 1.300'den fazla el yazısı çözüm üzerinde değiştirmeleri ve notları karşılaştırdı. Bir model bir adımı yanlış okuyup yine de doğru puanı alabilirdi; çünkü puanlama kuralları o adıma puan vermiyordu. Şimdi aynı sistemi problemi nasıl çözeceğiniz üzerine [[feedback|geri bildirim]] vermek için kullandığınızı varsayın. O adım, tam da tartışmanız gereken şey olabilir.

Bu bir [[assessment-validity|değerlendirme geçerliği]] sorusudur. Bir öğrencinin akıl yürütmesine dair bir sonuca, buna ilişkin kanıt puanlayıcıya giderken değişmiş olabilecekken ne kadar güvenmelisiniz?

## Bunu kendi YZ aracınızda deneyin

Aynı problemin üç versiyonunu uydurun. Bir doğru çözüm yazın. İkincisinde akla yatkın bir hata yapın. Üçüncüsünde o hatanın üzerini çizip düzeltin. Her birinin bir kopyasını saklayın. Öğrencilerinizin sahip olduğu ayarlarla bir deneme hesabı kullanın.

1. Her versiyonu bir fotoğraf olarak gönderin. Aracın gösterdiği işi özgün haliyle karşılaştırın. Puanlayıcının ne kullandığını göremiyorsanız, sonuçları bildirirken bunu söyleyin. Bir sohbet botu, işi ayrıca kopyalamasını istediğinizde farklı bir yazıya dökme üretebilir.
2. Aynı işi hatalarıyla birlikte metin olarak girin. Yanıt değişiyorsa iki denemeyi de yineleyin. Tamamen aynı şeyi gönderdiğinizde bile yanıtın ne sıklıkla değiştiğini denetleyin.
3. Eğik açıdan çekilmiş bir fotoğraf, silik bir kurşun kalem izi ve arka yüzde devam eden bir yanıt deneyin. Her seferinde tek bir şeyi değiştirin. Hangi değişiklik bir öğrenciye puana mal olurdu?

Bir fotoğraf ne kadar fark yaratabilir? [[gao-homework-in-the-wild-mllm-perception-2026|Homework in the Wild]] ön baskısında, araştırmacılar temiz dijital problemleri öğrencilerin aynı problemlerin çektiği fotoğraflarla değiştirdiğinde 15 model genelinde doğruluk ortalama **34 yüzde puan** düştü. Bu, bir [[benchmark|kıyaslama testindeki]] problem çözme doğruluğundaki bir farktır. Basılı soruları öğrencilerin notlarından ayırmak gibi zorlukları içerir.

Bir öğrencinin **−(x + 2) = −x + 2** yazdığını varsayın. Sorunu aramaya nereden başlardınız? Aşağıdaki ilk dört soru özel ders oturumuyla ilgilidir. Sonuncuyu yanıtlamak için öğrenciye bağımsız çalışmak üzere bir fırsat daha tanıyın.

| Neyi denetlemeli | Ne sorabilirsiniz |
| --- | --- |
| Tanıma | Sistem iki eksi işaretini de sağ taraftaki artı işaretini de korudu mu? |
| Yorumlama | İlk eksi işaretini parantez içindeki her şeye uygulanıyor olarak mı okudu? |
| Tanılama | Bir kopyalama kaymasını negatif sayıları anlamama durumundan ayıracak kanıt ne olurdu? |
| Yanıt | İpucu, öğrenciye hatayı bulup onarma fırsatı verdi mi? |
| Öğrenme | Öğrenci yarın −(y − 3) ifadesini ipucu olmadan sadeleştirebilir mi? |

Kusursuz bir kopya bile kötü bir [[cognitive-diagnosis|tanılamaya]] yer bırakır. [[llm-cognitive-diagnosis-handwritten-math|MathCog]]'ta modeller bazen öğrencilerin becerileri hakkında çok az kanıttan sonuçlar çıkardı; hatta orada olmayan adımlara atıf yaptı. Öğrenciye şunu sormayı deneyin: "Bu satırdan bir sonrakine nasıl geçtiniz?"

## Uygulama için çıkarımlar

- **Öğretim elemanları.** Eksik iş için sıfır vermeden önce özgün halini denetleyin. Öğrencilere yanlış okunmuş bir yanıtı nasıl işaretleyeceklerini ve kimin inceleyeceğini söyleyin. Sistem bir öğrencinin yanıtını kaybettiyse, o soruyu diğer kâğıtlarda da denetleyin. Her öğrencinin sorunu kendisinin keşfetmesini ve ayrı ayrı itiraz etmesini istemeyin.

- **Öğrenciler.** Öğretmen hiç atmadığınız bir adımı açıklamaya başlarsa, kopyasının sizinkinden farklılaştığı ilk satırı bulun. Farkı belirtin. Bir not söz konusuysa, öğretim elemanından teslim edilen işi puanlayıcının kullandığı kopyayla karşılaştırmasını isteyin.

- **Öğretim tasarımcıları ve öğretim gelişimi uzmanları.** Meslektaşlarınıza bir tarama ve çıkarılan metni verin. Grubun yarısı her versiyona yanıt versin, sonra notlarını karşılaştırsın. Hangi yorumlarınızı geri almak zorunda kalırdınız? Bunu bir laboratuvar tablosuyla ya da yazılımın *not* sözcüğünü düşürdüğü bir paragrafla bir daha deneyin.

- **Eğitim yazılımı geliştiricileri.** Öğrencilerin tanınan işi göndermeden önce denetlemesine izin verin. Düzeltmeleri klavyeyle ve [[assistive-technology|yardımcı teknolojiyle]] yapılabilir kılın. Değerlendiricilere özgün hali değiştirmenin yanında gösterin. “Okunamadı” ve “boş bırakıldı” için ayrı kodlar verin. Okunamayan işi puanlamadan önce bir kişiye yönlendirin. Önerilen düzeltmeleri teslim edilen yanıttan ayrı tutun.

- **Yöneticiler.** Satıcılardan süreci öğrencilerinizin kullandığı cihazlar, diller, yazı sistemleri ve ödev türleriyle göstermelerini isteyin. İşi kimin yeniden taramak ya da yeniden yazmak zorunda kaldığını ve bunun ne kadar zaman aldığını öğrenin. Başka bir gönderim yolu ve itiraz yolu sunun.

- **Öğretim elemanları ve geliştiriciler.** [[privacy|Öğrenci gizliliğini]] korumak için öğrencilerin yalnızca yardıma ihtiyaç duydukları problemi paylaşmasına izin verin. Neyin kaydedildiğini, kimin yeniden oynatabileceğini ve ne zaman silineceğini açıklayın. Tek bir satır için yardım isteği, bütün çalışma oturumunun kaydını nadiren gerektirir.

## Yaygın yanlış anlamalar

**"Öğrencinin yanıtı ekranda yanlışsa, kâğıtta da yanlış olmalıdır."** Önce teslim edilen işe bakın. Silik bir eksi işareti fotoğrafta kaybolabilir. Bir model da onu ekleyebilir. Hangisinin olduğunu söyleyemiyorsanız, daha fazla alıştırma vermeden önce öğrenciden adımı size adım adım anlatmasını isteyin.

**"Daha iyi bir puanlama rubriği bunu halleder."** Bir [[rubrics|rubrik]], bir açıklamanın kaç puan kazanacağını belirleyebilir. Kâğıdın arkasındaki açıklamayı geri getiremez. Yanıtın doğrulanmış bir kopyasını, sonra yazılımın kopyasını aynı puanlama kurallarıyla puanlamayı deneyin. Notlardaki bir fark, ölçütleri gözden geçirmeden önce yazıya dökmeyi denetlemeniz için bir nedendir.

**"El yazısı iş istemek YZ'yi ödevden çıkarır."** Kendi ödevinizin fotoğrafını çekip bir YZ aracından çözüm istemeyi deneyin. El yazısı teslim, yanıtın nasıl kaydedildiğini söyler. Öğrencilerden yaptıkları bir seçimi açıklamalarını ya da siz bir koşulu değiştirdiğinizde çözümlerini uyarlamalarını isteyin.

**"İzlence YZ yok diyorsa, öğrenciler OCR kullanamaz."** [[wright-transcription-not-generation-2026|Wright]], bir [[academic-integrity|akademik dürüstlük]] politikasının, öğrencinin kendi işini başka bir biçime dönüştürmesini fikirleri ya da çözümü sağlamaktan ayırması gerektiğini savunuyor. Farkı görev için açıkça belirleyin. Örneğin, "El yazısı açıklamanızı metne dönüştürebilir ve kopyalama hatalarını düzeltebilirsiniz. Kanıtı siz seçin ve açıklamayı kendiniz yazın." Öğrencilerin, değiştirme özelliğini kaybetmeden önerileri ve yeniden yazmayı kapatabildiğini denetleyin.
