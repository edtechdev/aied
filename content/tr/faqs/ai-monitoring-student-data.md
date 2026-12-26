---
title: "Eğitimciler Yapay Zeka İzleme ve Öğrenci Verisi Toplama Hakkında Neyi Bilmelidir?"
created: "2026-12-26T02:59:36-05:00"
updated: "2026-12-26T02:59:36-05:00"
type: faq
connected_faqs: [ai-bias-fairness-education, ai-anxiety-wellbeing, institutional-ai-policy, equity-ethics-pedagogical-safety-research, checking-whether-educational-ai-works, should-we-use-ai-detectors, adopting-ai-options-and-issues, evidence-against-ai-detectors-education]
connected_concepts: [learning-analytics, privacy, trust, ethics, affective-computing, sensor-and-gaze-analytics, remote-proctoring, governance, ocr-handwriting-recognition]
weight: 70
foundations: [ai-education, agency]
pedagogy: [help-seeking, student-engagement]
technology: [learning-analytics, affective-computing, sensor-and-gaze-analytics, edtech-platform, human-in-the-loop-ai]
assessment: [assessment-validity, remote-proctoring, ai-detection]
ethics: [privacy, trust, ethics, equity-in-ai-education, bias-mitigation, pedagogical-safety]
institutions: [governance, regulation, educational-policy-ai]
audience: [instructors, instructional designers, faculty developers, educational technology developers, learning analytics designers, administrators, policymakers, researchers]
translation_of: faqs/ai-monitoring-student-data
source_updated: "2026-12-22T09:00:00-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-26"
    agent: hermes-agent
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

Bölüm başkanınız bu dönem ofis saatlerinizde kaç öğrencinin sizi görmeye geldiğini sordu diyelim.

Tahmin etmeniz gerekebilir.

Ya sizden öğrencilerin listesini ve her birinin size sorduğu soruları vermeniz istense?

Her konuşmanın bir kaydına ne dersiniz? Her öğrencinin ne kadar kaygılı ya da kafası karışık göründüğüne dair bir tahmine? Her birinin dersinizde kalma olasılığına dair bir öngörüye?

Bu arada, öğrencilerinize önceden tüm bu bilgileri sağlayacağınızı söyleseydiniz, kaçı sizi görmeye gelirdi?

Şimdi çevrimiçi dersinize bir [[intelligent-tutoring|yapay zeka öğretmeni]] eklediğinizi varsayalım. Yukarıdakilerden hangilerini eğitmen gösterge panelinizde görmek isterdiniz?

**Gösterge paneline hiç bakmasanız bile bunlardan hangileri kaydedilecek?**

## Yalnızca bir dakikanız varsa

**Bir öğrenci için bu bilgiye sahip olsanız neyi farklı yapacağınıza karar verin. Sonra bunu yapmak için ne kadar az bilgiye ihtiyacınız olduğuna bakın.**

20 öğrenci yapay zeka öğretmeninize "eleştirel değerlendirme" ile ne kastettiğinizi sorarsa, bir örnek vermek isteyebilirsiniz. Adlarına ihtiyacınız var mı? Tüm konuşmalarına? Her öğrencinin hayal kırıklığının bir ölçüsüne?

Bir öğrenci belirli bir alışverişe bakmanızı istiyorsa, size göndermenin bir yolunu verin.

Otomatik dikkat ve duygu puanlamasını kapalı bırakırdım. Bir öğrencinin yardım isteklerini notlandırırken, danışmanlık yaparken ya da kabul kararları verirken aleyhine kanıt olarak kullanmayın.

**Öğrenciler kimin izlediğini bildikten sonra hâlâ rahatça yardım isteyebilecek, hata yapabilecek ve fikir deneyebilecek mi?** Bu hem [[privacy|veri gizliliği]] hem de eğitsel bir sorudur.

## Tam olarak neyi izliyoruz?

[[learning-analytics|Öğrenme analitiğini]] ChatGPT'den çok önce de yapıyorduk. Öğrenciler hakkındaki bilgileri yapay zeka olmadan bir dersi iyileştirmek için kullanabilirsiniz. Ve [[ai-education|öğretiminizde yapay zekayı]], ona bireysel öğrenciler hakkında hiçbir bilgi vermeden kullanabilirsiniz.

Örneğin, [[edtech-platform|öğrenme yönetim sisteminiz]] bir öğrencinin 4. Bölümü açmadığını bildirdi diyelim.

- **Ne kaydedildi?** Dersinizde öğrencinin 4. Bölüm bağlantısını açtığına dair bir kayıt yok.
- **Ne sonucuna vardık?** Öğrenci okumayı yapmadı.
- **Bunun için ne yaptık?** Katılım puanlarını düştük.

Öğrenci dersin ilk haftasında ders kitabının tamamını indirdiyse?

Yazılım kusursuz derecede doğru bir kayıt tutmuş olabilir. Hatayı biz sağladık. Yapay zeka son iki adımı da otomatikleştirebilir.

Ve öğrenci okumayı *yapmadı* diyelim. 4. Bölüm bağlantısının telefon kullanan herkes için bozuk olduğunu öğrenseydiniz farklı yanıt verir miydiniz?

## Bazen ne tür öğrenci verileri toplanır?

Belirli bir aracın **gözlemlediği, çıkarsadığı, kaydettiği ve paylaştığı** şeyler dört farklı şey olabilir. Bu örnekler farklı ürünlerden ve araştırma projelerinden geliyor. Kurumunuzun gerçekte hangi özellikleri kullandığını kontrol edin.

| Veri | Ne toplanabilir ya da çıkarsanabilir? | Neyin ters gidebileceği ve ne yapabileceğiniz |
| --- | --- | --- |
| Ders etkinliği | Oturum açmalar, tıklamalar, sayfada geçirilen süre, video duraklatmaları, devam, tartışma gönderileri. | Bir sayfayı açık bırakmak saatlerce çalışma gibi görünebilir. Öğrencilerden okumadan bir fikri uygulamalarını isteyin. |
| Öğrenci işi ve alıştırma | Yanıtlar, yanlış denemeler, ipucu istekleri, taslaklar, revizyonlar, kod ve geri bildirim. | Her hatayı öğrencilerin aleyhine saymak, onlara başka bir yerde alıştırma yapmak için oldukça iyi bir teşvik verir. Hangi denemelerin sayıldığını söyleyin ve alıştırmayı notlandırmadan ayrı tutun. |
| Konuşmalar ve dosyalar | İstemler, yanıtlar, sohbet başlıkları, ses, transkriptler, yüklenen makaleler, fotoğraflar ve belgeler. | Bir öğrenci bir engellilik, bir aile sorunu ya da başka birinin kişisel bilgisini anabilir. Öğrencinin seçtiği bir alışverişi paylaşmasına izin verin. Kalanını kimin geri getirebileceğini kontrol edin. |
| El yazısı iş ve dijital beyaz tahtalar | Bir sayfanın fotoğrafı, [[ocr-handwriting-recognition|OCR el yazısı tanımadan]] metin ya da kalem darbelerinin, duraklamaların ve silmelerin bir tekrarı. | Bir öğrenci tüm defterini paylaşmadan tek bir problemi gönderebilir mi? Fotoğrafı silmek transkripsiyonu ve varsa tekrarı da siliyor mu, sorun. |
| Yazma ve bilgisayar etkinliği | Yazma ritmi, duraklamalar, yapıştırılan metin, düzenlemeler, pencere değiştirme ve ekran görüntüleri. | Bir öğrenci çevrimdışı yazabilir, dikte kullanabilir ya da onaylı bir kaynağa geçebilir. Yazarlık hakkında sonuca varmadan önce işi sorun. |
| Hesap, aygıt ve konum bilgisi | E-posta adresleri, IP adresleri, aygıt tanımlayıcıları, çerezler, oturum açma zamanları ve bazen konum ya da kampüs Wi-Fi kayıtları. | Bir bağlantıyı sorun gidermek için toplanan kayıtlar, birinin hareketlerini izlemek için birleştirilebilir. Erişimi sınırlayın ve ilgisiz kullanımları dışarıda bırakın. |
| Sınav ortamı | Web kamerası ve mikrofon kayıtları, oda taramaları, arka plandaki sesler ve evde bulunan diğer kişiler. | Ev arkadaşı dersinize hiç kaydolmadı. Gözetimli bir kampüs seçeneği ya da beceriyi göstermenin başka bir yolunu düşünün. |
| Kimlik ve biyometrik veri | Kimlik fotoğrafları, yüz eşleştirme ya da birini tanımak için kullanılan bir yüzün veya sesin sayısal temsili. | Başarısız bir eşleşme bir öğrenciyi sınavdan alıkoyabilir. Kimliği hızla doğrulamanın başka bir yolunu sağlayın. Sistemin yeniden kullanılabilir bir biyometrik kayıt tutup tutmadığını sorun. |
| Dikkat ve duygu | Sıkılma, kaygı, dikkat ya da kafa karışıklığını tahmin etmek için kullanılan bakış, baş hareketleri, yüz ifadeleri, ses ya da sözcük seçimi. | Bir problemi kâğıt üzerinde çözmek için aşağı bakmak dikkatsizlik gibi görünebilir. Öğrencilerden problemi nasıl ele aldıklarını göstermelerini isteyin. |
| Fizyolojik sinyaller | Kalp hızı, deri iletkenliği ya da bazı araştırma ortamlarında [[seeing-cognitive-representations-eeg-reconstruction|EEG]] kullanılarak kaydedilen beyindeki elektriksel etkinlik. | Uyarılma düzeyindeki bir değişikliğin birçok olası açıklaması vardır. Hangi eğitsel kararın bir bedensel sinyal toplamayı gerektirdiğini sorun. |
| Birleştirilmiş kayıtlar ve tahminler | Notlar, kayıt geçmişi, danışmanlık notları ve kayıttan ayrılmayı tahmin etmek ya da bir ders önermek için etkinlik verileriyle birleştirilen mali yardım kayıtları. | Bir tahmin bir öğrenciyi başka bir derse kadar takip edebilir ya da bir danışmanın önerisini etkileyebilir. Kanıtı gösterin, öğrencilerin düzeltmesine izin verin ve tahminin ne zaman geçersiz olacağını belirtin. |

Irk, yaş, engellilik ya da ana dil ne olacak? Bir sistemin bir öğrenci grubunu diğerinden daha sık işaretleyip işaretlemediğini kontrol etmek için iyi bir nedeniniz olabilir. Bu analizi yapmaya yetkili kişilere yalnızca ihtiyaç duydukları bilgiyi verin. Bu, öğretmenlik yazılımının bir ipucu sunmak için bir öğrencinin engellilik durumunu bilmesi gerektiği anlamına gelmez.

Kolayca gözden kaçan bir öğrenci verisi kaynağı **sizsiniz**. Yanıt vermenize yardımcı olması için bir öğrencinin e-postasını, tartışma gönderisini ya da ödevini bir yapay zeka aracına hiç yapıştırdınız mı?

Adı kaldırdıktan sonra bile, salı gecesi klinik grubunuzda geçen haftaki rotasyonu kaçıran tek öğrenciden gelen bir e-posta ne kadar anonim? Telafi politikasını açıklamak için kurgusal bir örnek kullanarak yardım isteyebilirsiniz.

## Öğretimimi iyileştirmek için öğrenme analitiğini nasıl kullanabilirim?

Sınıfınıza bir 100 dolarlık ders kitabının fiyatı %20 artıp sonra %20 düşerse ne kadar olacağını sorduğunuzu varsayalım.

Epeyce kişi 100 dolar yanıtı verir.

Nedenini bilmek isterdim. Not defterini vermeden bir yapay zeka asistanına verebileceğiniz bir istem:

> Öğrencilerim %20 artışın ardından %20 düşüşün fiyatı değiştirmediğini düşünüyor. Yanıtları için iki olası açıklama ve aralarındaki farkı anlamama yardımcı olacak bir soru öner.

Örneğin, öğrenciler iki yüzdenin kendiliğinden birbirini götürdüğünü mü düşünüyor, yoksa ikinci yüzdeyi hesaplamakta mı zorlanıyorlar?

"120 doların %20'si kaçtır?" diye sormayı deneyin.

Şimdi öğrencilerden fiyatın neden 20 dolar artıp 24 dolar düştüğünü ve geriye 96 dolarlık bir ders kitabının kaldığını açıklamalarını isteyin. Bir hafta sonra maaş zammı ve maaş kesintisi içeren benzer bir soru deneyin.

Öğrencileriniz hakkındaki bilgiyi *öğretiminizin* etkililiğini değerlendirmek için kullandınız.

[[lim-assignment-report-intelligent-tutoring-randomized-encouragement-2025|ASSISTments matematik öğretim sistemi üzerine bir çalışmada]], araştırmacılar rastgele bazı öğretmenleri bir ödev raporuna bakmaya teşvik etti. Raporu görmenin daha fazla öğrencinin bir sonraki ödevi bitirmesine yardımcı olduğuna dair kanıt buldular. Çalışmanın öğrenme ölçüsünde güvenilir bir iyileşme bulmadılar.

Tek bir öğrenciye ulaşmanız gerekiyorsa hangi mesajı almayı yeğlerdiniz?

> Erken uyarı sistemimiz sizi başarısızlık riski yüksek, ilgisiz bir öğrenci olarak belirledi.

> Not defterinde ilk ödevinizi göremiyorum. Gönderdiyseniz lütfen bana bildirin, ne olduğunu kontrol edeyim. Başlamakta zorlanıyorsanız ilk soruyu birlikte gözden geçirmek yardımcı olur mu?

Bu arada, ikinci mesajı göndermek için yapay zekaya ihtiyacınız var mıydı?

## Erken uyarı sistemi %90 doğruysa ne olur?

Geçen dönemin kayıtlarını kullanarak bir sistemi değerlendirdiğimizi varsayalım. Ona yalnızca bir ödev için teslim tarihinden bir hafta önce mevcut olabilecek bilgileri verdik. 100 öğrenciden 10'u ödevi kaçırdı.

Sistem, ödevi kaçıran öğrencilerin %90'ını ve teslim edenlerin %90'ını doğru belirliyor.

**İşaretlenen öğrencilerden kaçı aslında ödevi kaçırdı?**

| Ne oldu | İşaretlendi | İşaretlenmedi |
| --- | ---: | ---: |
| Ödevi kaçırdı | 9 | 1 |
| Teslim etti | 9 | 81 |

**Yarısı.** 18 uyarıdan dokuzu yanlış alarmdı. Sistem ayrıca biraz yardımdan yararlanabilecek bir öğrenciyi kaçırdı.

%90 doğru olmanın başka bir yolu: *herkesin* ödevi teslim edeceğini tahmin edin.

Bunlar uydurma sayılar. Satıcınızdan aynı tabloyu sizinkine benzer derslerden gelen verilerle doldurmasını isteyin. Kimin gereksiz yere işaretlendiğini ve kimin gözden kaçırıldığını sorun. [[fairness-theatre-early-warning-systems-2026|Bir Ontario kolejinden gelen 168.550 kayıtla yapılan bir ön baskıda]], araştırmacılar yeniden kurulmuş bir erken uyarı sistemini daha adil yapmanın altı yolunu denedi. Bazı değişiklikler hataları bir gruptan diğerine kaydırdı. Hiçbiri sorunu tutarlı biçimde çözmedi.

Bu 18 uyarıyı bir hatırlatma göndermek için kullanır mıydınız? Her öğrencinin danışmanlık kaydına bir uyarı koymak için? Ana dal değişikliği önermek için?

Bu arada, 100 öğrencinin hepsine ödevin teslim tarihi geldiğini hatırlatmak ne kadar tutardı?

Öğrencilerle iletişime geçmeye başladığınızda başka bir karmaşıklık çıkar. Bir öğrenci ödevi *sizinle iletişime geçtiğiniz için* teslim ettiyse bu bir yanlış alarm mıydı? Yeni yaklaşımı her zamanki ulaşma çabanızla karşılaştırın. Zamanında yararlı yardım alanların, işi bitirenlerin ve ne öğrendiklerinin kim olduğunu bulun. İşaretlensin ya da işaretlenmesin, öğrencilerin yardım istemesinin bir yolunu koruyun.

## Öğrencilerin kafası karıştığında bunu bilmek yardımcı olmaz mı?

Elbette. Ayrıca *ney* hakkında kafalarının karıştığını da bilmek isterdim.

Bir öğrencinin bir matematik problemi çözmesini izlediğinizi varsayalım. Öğrenci kaşlarını çatıyor, başka yöne bakıyor ve yazmayı bırakıyor. Yapay zeka öğretmen araya girmeli mi? Bir ipucu vermeli mi? Problemi kolaylaştırmalı mı?

Ya öğrenci tam çözmek üzereyse?

Bunu anlamanın bir yolu öğrenciye seçim vermektir.

> Bir ipucu, benzer bir örnek ya da biraz daha zaman ister misin?

Bunu web kamerasını açmadan yapabilirsiniz.

[[affective-computing|Duygusal hesaplama]], yüz ifadeleri, ses ve davranıştan duyguları çıkarsama çabalarını içerir. [[sensor-and-gaze-analytics|Göz izleme]] nereye baktığınızı tahmin edebilir. [[student-engagement|Meşgul olup olmadığınızı]] ortaya koymak için ne gerekir?

[[tettegah-lived-affective-ethical-ai-2026|Sharon Tettegah]] düşünmeye değer bir soru ortaya atıyor. Sisteme ilgi, rahatsızlık ya da saygıyı ifade etmenin kimin yolunu tanımayı öğrettik? Katılım notunuzun beklenen miktarda göz teması kurmaya bağlı olması sizi ne kadar rahatsız ederdi?

Ve kameranın kendisi gözlemlemeye çalıştığınız şeyi değiştirebilir. [[fernando-multi-agent-scaffolding-articulation-gap-2026|Teknik mülakatlar yapan 31 öğrenciyle yapılan bir çalışmada]], yaklaşık üçte biri tepkilerini izleyen web kamerasıyla kendini bilinçsiz hissettiğini bildirdi.

Sık sık karıştırmaya eğilimli olduğumuzu düşündüğüm iki soru daha var.

- İngilizce konusunda size yardım etmesi için yapay zeka öğretmene güveniyor musunuz?
- Nasıl hissettiğinizi anlayıp bu bilgiyi eğitmeninize bildirmesi için ona güveniyor musunuz?

15 dakikalık bir gösterimin ardından [[ironsi-emotional-data-privacy-ai-elt-2026|Ironsi'nin 112 birinci sınıf öğrencisiyle yaptığı ankette]], öğrenciler olası yararlar gördü ve duygusal gizlilikle ilgili endişelerini dile getirdi. Daha büyük gizlilik endişeleri yazılımın yorumlarına daha az güvenle birlikte gitti. Bu, öğrencilerin algıları üzerine bir çalışmaydı. Yazılımın birinin nasıl hissettiğini anlayıp anlayamayacağını test etmedi.

[[huang-trust-emotions-agency-ai-language-2026|732 dil öğrencisiyle yapılan başka bir ankette]], yapay zeka geri bildirimine daha fazla güven, öğrenmenin üzerinde daha fazla kontrol hissiyle birlikte gitti. Öğrencilerin zaten yararlı bulduğu bir araca duygusal izleme ekleseniz o güvene ne olurdu?

## Ya kopya çekmekten endişeleniyorsam?

[[remote-proctoring|Çevrimiçi gözetim]] hizmetiniz bir öğrencinin sınav sırasında 14 kez ekran dışına baktığını bildirdi diyelim.

**Dürüst bir öğrenci kaç kez ekran dışına bakar?**

Karalama kâğıdına izin vermiş miydiniz? Öğrencinin hesap makinesi neredeydi? Tüm soruyu kaydırmadan okuyabiliyor muydu? Sınavı aynı koşullarda kendiniz denediniz mi?

[[harerimana-remote-proctoring-nursing-scoping-2026|Hemşirelik eğitiminde uzaktan gözetim üzerine bir inceleme]], bu sistemlerin topladığı veri yelpazesini anlatıyor. Bir sınavı kimin aldığını doğrulamak ile yatak odalarında iki saat boyunca olan her şeyi kaydetmek iki ayrı karardır.

Yapay zeka tabanlı çevrimiçi sınav gözetimi üzerine 2026 tarihli eleştirel bir inceleme, uyarı verilerinden aynı sınıra varıyor. 14 ders boyunca 244 öğrenciyle yapılan bir değerlendirmede, otomatik ihlal oranı %35,61'den insan incelemesinin ardından %25,95'e düştü; yazarlar kısa hareketleri, arka plan seslerini, bağlantı kaybını ve uyarlamayla ilgili davranışları, tek başına bir uyarının yorumlayamayacağı bağlam olarak anlatıyor. Ayrıca gizlilik, siber güvenlik ve eşitlik risklerini haritalandırıyor ve otomatik suçlamayı son nokta saymak yerine insan incelemesini döngüde tutan dört katmanlı bir çerçeve öneriyorlar ([[chibwinja-agentic-ai-exam-proctoring-2026|Chibwinja ve Mtonga (2026)]]). Uyarı oranı bir kuyruk boyutudur, suistimal oranı değildir.

Bir gözetim işaretini, bir [[ai-detection|yapay zeka yazma dedektörü]] puanına davranacağım gibi ele alırdım. İkisini de suistimal kanıtı olarak kullanmazdım. İlgili kanıtı kontrol edin, endişeyi özel olarak açıklayın ve karar vermeden önce öğrenciye yanıt verme fırsatı verin. Sonucu değiştirebilecek birine zamanında itiraz yolu sağlayın ve kaydı düzeltin.

Öğrencilerin bir laboratuvar sonucunu yorumlayıp yorumlayamadığını bulmanız gerekiyorsa, onlara biraz farklı bir sonuç verip yorumlarında neyi değiştireceklerini, değiştireceklerse nedenini sormayı deneyin. Bu, [[assessment-validity|değerlendirmenin gerçekte neyi ölçtüğü]] hakkında bir sorudur.

## Sohbeti kaydetmiyoruz. Başka kim ne öğrenebilir?

Bir öğrencinin konuşmasının başlığı "Eğitmenime arabamda yaşadığımı nasıl söylerim?" diyelim.

Konuşmanın ne kadarını okumanız gerekir?

[[bekos-contextual-leakage-ai-chat-platforms-2026|42 yapay zeka sohbet sitesinin denetimini raporlayan 2026 tarihli bir ön baskıda]], araştırmacılar 21'inin konuşma başlıklarını üçüncü taraf izleyicilere gönderdiğini buldu. Dokuzu istemlerin gerçek metnini gönderdi. İzleme onayı kabul edilmiş halde, eğitim araçları dahil genel amaçlı ve özelleşmiş sitelerin bir karışımını test ettiler. Kurumunuzun sürümü farklı yapılandırılmış olabilir. BT personelinizden bir test hesabıyla kontrol etmesini isteyin.

Peki şirket sohbeti silip ama bir özeti, öğrencinin mali durumuna dair bir tahmini ya da kısmen o konuşmaya dayanan bir risk puanını saklarsa?

**Bir öğrenci hakkında yapılan bir çıkarım da öğrenci hakkında bilgidir.** Kimin erişimi olduğunu, neyin düzeltildiğini ve neyin silindiğini sorarken bunu da dahil edin.

Her kelime doğru olsa ve bilgi güvenli biçimde saklansa bile burada etik bir sorun var. Bir öğrenci o konuşmayı barınma bulmasına yardım edebilecek biriyle paylaşmaya oldukça istekli olabilir. Rekabetçi bir stajı kimin alacağına karar veren öğretim üyesiyle paylaşılmasını isterler miydi?

## Öğrenciler bunu kabul etmemiş miydi?

"Katılmıyorum"a tıklarlarsa ne olur?

Yanıt, ödevi bitiremeyecekleri ise, izlenmeye isteklilikleri hakkında ne öğrendiniz?

[[karran-multi-stakeholder-responsible-ai-2025|1.198 öğrenci, öğretmen ve velinin katıldığı bir çalışmada]], katılımcılar soru yanıtlama, öğretmenlik, notlandırma ve duygusal destek sağlama dahil dört yapay zeka kullanımını değerlendirdi. İnsanların kabul edilebilir bulduğu şeyler uygulamaya ve kime sorulduğuna göre değişti. Yalnızca "eğitimde yapay zeka kullanımını" destekleyip desteklemediklerini soran bir kampüs anketine kuşkuyla yaklaşırdım.

Öğrencilere neyin paylaşılacağı konusunda söz hakkı verin. [[ko-hughes-vsd-student-centered-its-2026|Bir topluluk koleji öğretmenlik projesinde]], öğrenciler eğitmenlerinin neyi görebileceği üzerinde kontrol istedi. Eğitmenler yardım etmek için yeterli bilgi istedi. Denemek isteyeceğim bir tasarım **"Bu soruyu eğitmenimle paylaş"** düğmesi. Öğrencilere tam olarak neyin gönderileceğini gösterin, düzenlemelerine izin verin ve ne zaman yanıt bekleyeceklerini söyleyin.

Bu aynı zamanda [[help-seeking|yardım isteme davranışını]] teşvik etmenin ve öğrencilere [[agency|öğrenmeleri üzerinde biraz kontrol]] vermenin bir yolu. Bir soru sormanın notumu düşürüp düşürmeyeceğini merak etmem gerekiyorsa, onu kendime saklamaya karar verebilirim.

### Öğrencilerime ne söyleyebilirim?

İsteğe bağlı bir alıştırma aracı için varsayımsal bir örnek. Sınıfınıza uyarlamadan önce 30 gün dahil her vaadi kontrol edin.

> İstediğiniz kadar alıştırma yapabilirsiniz. Hangi soruların sınıfa en çok zorluk çıkardığını görebiliyorum. Bir konuşmanın bir kısmını bana göndermeyi seçmedikçe bireysel konuşmalarınızı göremiyorum. Alıştırma denemeleriniz ve ipucu istekleriniz notunuza sayılmaz.
>
> Öğretmeni işleten şirket, sorunları gidermek için sohbetleri 30 gün tutuyor. Destek personeli bunları görebiliyor. Lütfen adları ve kişisel ayrıntıları dışarıda bırakın. Bunun yerine dersteki alıştırma problemlerini ve yanıt açıklamalarını kullanabilirsiniz; notunuza hiçbir etkisi olmaz.
>
> Yardım isterseniz, bir kaydın yanlış olduğunu düşünürseniz ya da neyin kaydedildiği hakkında daha fazla bilmek isterseniz, bana özel bir ders mesajı gönderin.

Bu açıklamanın bir kısmını dolduramıyorsanız, aracı ödev olarak vermeden önce sormanız gereken bir soruyu az önce belirlediniz.

## Yazılımı geliştiren ya da satın alan kişilere ne sorardım?

Onlardan **kurgusal bir öğrencinin sorusunu yazıldığı andan silindiği ana kadar izlemelerini** isterdim. Bir test hesabı kullanın. Öğrenci görünümünü, eğitmen görünümünü ve yönetici görünümünü açın. Sonra şirketin ve kullandığı diğer şirketlerin neleri görebildiğini bulun.

[[tettegah-beets-responsible-ai-2026|Tettegah'ın önerdiği BEETS çerçevesi]] [[bias-mitigation|yanlılığı]], [[equity-in-ai-education|eşitliği]], [[ethics|etik hesap verebilirliği]], [[trust|öğrenci güvenini]] ve güvenliği birbirine bağlar. Bunu, sürekli yardım isteyen öğrencileri işaretleyen bir yapay zeka öğretmene şöyle uygulardım.

| Konu | Ne sorardım |
| --- | --- |
| Yanlılık | Aynı soruyu ikinci bir dilde sormak, dikte kullanmak ya da yazmakta daha uzun sürmek işareti değiştiriyor mu? Test edin. |
| Eşitlik | Bunun sonucunda kim öğretmen alıyor? Kim daha kolay işe yönlendiriliyor? Hiç oturum açmayan zorlanan öğrencilere ne oluyor? |
| Etik | Öğrencileri yardım istemeye teşvik ettik. Bir kabul komitesinin ne sıklıkla sorduklarını görmesine de izin vermeye karar verdik mi? Bu değişikliğe kim izin verebilir? |
| Güven | Öğrenciler neden işaretlendiklerini öğrenebiliyor, itiraz edebiliyor ve bunun hakkında ne yapıldığını görebiliyor mu? Bir sonraki soruyu sorarlar mı? |
| Güvenlik | Başka bir şubedeki eğitmen, eski bir çalışan ya da iletilmiş bir bağlantısı olan biri kaydı görebilir mi? İndirilen kopyalara ne oluyor? |

**Ders veriyor ya da tasarlıyorsanız**, etkinliği bir öğrenci olarak deneyin. Gereksiz izlemeyi kapatın. İsteğe bağlı bir özelliği reddetmenin öğrencilere aynı kredi, son tarihler ve yardıma erişimle karşılaştırılabilir bir katılım yolu bıraktığından emin olun. Bireysel uyarlamaları koruyun.

**Eğitim yazılımı geliştiriyorsanız**, şimdi bir ipucu vermek için gereken bilgiyi bir kişi hakkında kaydedilenlerden ayırın. Mümkünse bilgiyi öğrencinin aygıtında işleyin ve kullandıktan sonra atın. Kopyalar için günlükleri, üçüncü taraf izleyicileri ve dışa aktarımları kontrol edin. İsteğe bağlı izlemeyi varsayılan olarak kapalı tutun. Kullanıcıların sistemin çıkarsadıklarını incelemesine ve düzeltme istemesine izin verin. Düzeltmeden sonra ne olduğunu test edin. Yarının otomatik güncellemesi hatalı etiketi hemen geri koyuyor mu?

**Bir programı yönetiyor ya da yazılım satın alıyorsanız**, sözleşmede her veri türünü kimin, hangi amaçla ve ne kadar süreyle kullanabileceğini belirtin. Reklamı ve model eğitimi ya da araştırma için yetkisiz yeniden kullanımını dışarıda bırakın. Taşeronları, olay bildirimini, yedekleri, dışa aktarımları ve sözleşme bitince silmeyi dahil edin. Birinden silmeyi göstermesini isteyin. Personelin uyarıları incelemesi ve öğrencilere yanıt vermesi için zaman bütçeleyin.

**Bir uyarıyı inceliyorsanız**, mümkünse yapay zekanın önerisini okumadan önce altta yatan işe bakın. [[human-in-the-loop-ai|İnsan incelemesi]], inceleyenin beş saniyesi, kırmızı bir simgesi ve katılmama yetkisi yoksa pek fazla bir şey başarmaz.

### Peki ya yasalar ve kurumsal politikalar?

[[regulation|Ders verdiğiniz yerde geçerli olan kuralları]] kurumunuzun gizlilik, [[accessibility|dijital erişilebilirlik]] ve hukuk personeliyle kontrol edin. Hangi kayıtların tutulması gerektiğini, hangi kullanımlara izin verildiğini ve öğrencilere ya da [[parents-and-families|ailelere]] ne zaman bildirimde bulunulması veya izin istenmesi gerektiğini sorun. Zorunlu kayıtları isteğe bağlı izlemeden ayrı tutun. Çocuklarla çalışıyorsanız, bir yetişkin karar verse bile uygulamayı onlara anlayacakları bir dille açıklayın.

ABD'de, Eğitim Bakanlığı'nın FERPA hakkındaki [öğrenci gizliliği ve eğitim teknolojisi](https://studentprivacy.ed.gov/privacy-and-education-technology) kaynaklarıyla ve Federal Ticaret Komisyonu'nun COPPA kapsamında [çocukların çevrimiçi gizliliği ve okullar hakkındaki rehberiyle](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions) başlayın. Avrupa Birliği'nde [YZ Yasası'nın 5(1)(f) maddesi](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5), tıbbi ya da güvenlik gerekçeleriyle sınırlı istisnalar dışında, eğitim kurumlarında biyometrik verilerden duygu çıkarsamak için yapay zeka kullanımını yasaklar.

Kurumunuz, yasal olarak izin verilse bile [[educational-policy-ai|yapay zeka politikasında]] bir uygulamayı dışarıda bırakmaya karar verebilir.

## Son bir soru

Öğrencilere konuşmalarını okuyabileceğinizi söylediğinizden sonraki hafta yapay zeka öğretmeninizden yardım isteyen öğrenci sayısının yarıya düştüğünü varsayalım.

Öğrencileriniz konuyu bir anda daha mı iyi öğrendi?

Yeni bir sistemi değerlendiriyorsanız, öğrencilere özel olarak ne yapmayı *bıraktıklarını* da sorun. Kullanmayı bırakan öğrencileri dahil edin. Yanıtlara göre kimin harekete geçebileceği konusunda önceden anlaşın. İzleme öğrencileri alıştırma yapmaktan, soru sormaktan ya da kafalarının karıştığını kabul etmekten caydırıyorsa, araştırma yaparken onu kapatın.

Öğrencileri [[governance|verilerine ne olacağına]] karar vermeye dahil edin. Ofis saatlerinizde olduğu gibi, başlamak için iyi bir yer [[pedagogical-safety|soru sormayı güvenli kılmaktır]].

## Bundan sonra nereye

- [[ai-bias-fairness-education|Eğitimde yapay zekada yanlılığı nasıl tanıyabilir ve ele alabiliriz?]]
- [[ai-anxiety-wellbeing|Yapay zeka öğrenci kaygısını ve iyi oluşunu nasıl etkiler?]]
- [[should-we-use-ai-detectors|Yapay zeka dedektörlerini kullanmalı mıyız?]]
- [[adopting-ai-options-and-issues|Yapay zeka araçlarını benimserken neyi düşünmeliyiz?]]
- [[institutional-ai-policy|Kurumsal bir yapay zeka politikasını nasıl yazar ve uygularız?]]
- [[checking-whether-educational-ai-works|Bir eğitim yapay zekasının işe yarayıp yaramadığını nasıl biliriz?]]
- [[equity-ethics-pedagogical-safety-research|Araştırmacılar eşitlik, erişilebilirlik, gizlilik, etik ve pedagojik güvenliği nasıl ele almalı?]]
