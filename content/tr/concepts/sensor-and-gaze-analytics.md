---
title: Sensör ve Bakış Analitiği
created: "2026-11-04T19:42:56-05:00"
updated: "2026-12-26T02:59:36-05:00"
type: concept
foundations: [ai-education, limitations-in-aied-research]
pedagogy: [student-engagement, self-regulated-learning, embodied-learning]
technology: [affective-computing, learning-analytics, multimodal, student-modeling, machine-learning]
assessment: [assessment-validity, educational-measurement, remote-proctoring, automated-assessment]
methods: [ai-ed-evaluation]
ethics: [privacy, bias-mitigation, neurodiversity, equity-in-ai-education]
level: [higher ed, k 12]
confidence: medium
translation_of: concepts/sensor-and-gaze-analytics
source_updated: "2026-12-22T16:13:44-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-04"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-21"
    agent: hermes-agent
connected_concepts: [student-modeling, learning-analytics, multimodal, affective-computing, student-engagement, self-regulated-learning, embodied-learning, educational-measurement, automated-assessment, assessment-validity, remote-proctoring, academic-integrity, privacy, bias-mitigation, neurodiversity, equity-in-ai-education, accessibility, machine-learning, cognitive-psychology, intelligent-tutoring]
connected_articles: [bodonhelyi-automatic-mind-wandering-detection-benchmark-2027, nissan-nursing-empathy-computer-vision-2026, gaze-informed-ai-children, e3sense-multimodal-learner-engagement-sensing-2026, engagement-assessment-video, student-attention-estimation-fairness-2026, corbin-ai-glasses-wearable-ai-assessment-2026, eeg-familiarity-automated-assessment-2026, seeing-cognitive-representations-eeg-reconstruction, physiological-signals-exam-outcomes-ml, affective-text-wearable-student-health, tutorloop-sensor-cognitive-feedback-2026, arif-automated-online-proctoring-yolov11-2026, your-brain-on-chatgpt-cognitive-debt-essay-writing, kim-ai-embodied-learning-review-2026, bodonhelyi-mind-wandering-observability-2026, berns-conner-identifying-reading-disabilities-eye-movements-2026, edquen-barboza-application-artificial-intelligence-measure-attention-2026, cohn-multimodal-methods-mmla-review-2026]
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> **Sensör ve Bakış Analitiği** — [[cognitive-psychology|dikkat]], [[student-engagement|katılım]], [[cognitive-load-theory|bilişsel yük]] ve duygudurum gibi öğrenen durumlarını çıkarsamak için göz izleme, elektroensefalografi, elektrodermal aktivite, kalp atış hızı değişkenliği ve kameradan türetilen duruşun kullanımı. [[ai-education|Eğitimde YZ]]’de bu sinyaller, testlerin ve öz bildirimlerin sağlayamadığı sürekli ve sözel olmayan bir öğrenme görünümü vaat eder. Aynı zamanda alanın en zor çıkarım sorununun merkezinde dururlar: bir sensör bir bedeni kaydeder, bir zihni değil; bir öğrenenin ne düşündüğü ya da hissettiğine dair her iddia bu kaydın üzerine eklenen bir yorumdur ([[kim-ai-embodied-learning-review-2026|Kim ve Han, 2026]]).

## Düşünülmesi Gerekenler

- Bir web kamerası, gözlerinizin bir ders boyunca video oynatıcının içinde kaldığını gösterebilir. Bu, dikkat verdiğiniz anlamına gelir mi?
- Bir öğretim aracı bilişsel yükünüzü gerçek zamanlı tahmin edebilseydi, size sormadan bu tahmine göre hareket etmeli miydi?
- Bir öğrencinin bakışı tik, görme engeli ya da kültürel bir norm nedeniyle ekrandan ayrılabilir. “Düşük dikkat” bayrağı o öğrenci için ne anlama gelir?
- Bir [[higher-ed|üniversitenin]] ders iyileştirmesi için beyin ve kalp verisi toplamasına izin verilmeli mi ve gerçek rıza neyi gerektirirdi?
- “%75 katılım doğruluğu” rakamı kesin görünüyor. Sensör gerçekte katılımın hangi katmanına ulaştı ve hangisini kaçırdı?
- Gözetim artık duruşu ve baş hareketini okuyor. Suistimali tespit etmek ile bir bedeni yargılamak arasındaki çizgi nerede?

## Giriş

Sensör ve bakış analitiği, bir öğrenenin fiziksel ölçümlerini eğitsel çıkarımlara dönüştüren bir yöntem ailesini betimler. Ölçümler arasında gözlerin nerede ve ne kadar süre durduğu, kafa derisinin elektriksel etkinliği, ter bezi tepkileri, kalp atış hızındaki atıştan atışa değişkenlik ve baş ile gövdenin konumu ve hareketi bulunur. Çıkarımlar arasında dikkat, katılım, bilişsel yük, kafa karışıklığı, stres ve [[assessment|değerlendirme]] ortamlarında şüphe yer alır. Odak bu ölçüm katmanıdır: daha geniş program ve iddiaları için bkz. [[affective-computing|duygusal hesaplama]]; bir çıkarıma sahip bir öğretim aracının bu çıkarıma göre nasıl hareket etmesi gerektiği için bkz. [[affective-tutoring|duygu temelli öğretim]].

Cazibe açıktır. [[self-report-measures|Öz bildirimler]] geriye dönüktür ve kabadır; testler ise öğrenmeyi yalnızca birkaç anda örnekler. Sensörler sürekli çalışır ve öğrenene neredeyse hiç bilinçli çaba yüklemez. Bu bileşim algılamayı [[learning-analytics|öğrenme analitiğinin]] ve [[student-modeling|öğrenen modellemesinin]] merkezine yerleştirmiş ve algılamanın teknik olarak etkileyici, yorumun ise ince olduğu geniş bir literatür üretmiştir.

YZ’yi [[embodied-learning|vücut bulmuş öğrenmeyle]] eşleştiren 23 çalışmanın bir [[meta-analysis-systematic-review|sistematik incelemesi]] bu dengesizliği somutlaştırır. Analiz ve değerlendirme kodlanan YZ rollerinin %40,0’ını, tanıma ve tespit %22,5’ini oluştururken geri bildirim ve koçluk %15,0’ında kaldı. Algılama rolleri rol etiketlerinin %62,5’ini, katılımcı niteliğindeki roller ise %35,0’ini oluşturdu ([[kim-ai-embodied-learning-review-2026|Kim ve Han, 2026]]). Alan, [[learners|öğrenenleri]] izlemede sonra ne olacağını değiştirmekten daha iyidir.

## Her sinyal gerçekte neyi ölçer

**Bakış ve fiksasyon.** Göz izleyiciler gözün nereye baktığını, ne kadar süre orada kaldığını, ne zaman sıçradığını ve ne kadar geniş dağıldığını bildirir. WebGazer gibi ekran tabanlı sistemler bakışı bir web kamerasından tahmin ederken gözlükler gözü doğrudan izler. TutorLoop bakışı iki niceliğe dönüştürür: içerik alanı içindeki bakış noktalarının yüzdesi olarak dikkat ve dağılmış bakışın bilişsel yükü izlediği gerekçesiyle bakış entropisi olarak iş yükü ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]). Çocuklar için bakış bilgili bir yardımcı olan Ollie ise bir resimde ilgi alanları tanımlar ve çocuk bunlardan birine baktığında anlatımı tetikler ([[gaze-informed-ai-children|Wu vd., 2026]]).

**Elektroensefalografi.** EEG, kafa derisi boyunca gerilim dalgalanmalarını yüksek zamansal çözünürlükte kaydeder. Bu ailede kortikal etkinliğe doğrudan ulaşan tek sinyaldir; değerlendirme araştırmasını çekmesinin nedeni budur. Pratik eğitim sistemleri kuru elektrotlar ve az sayıda kanal kullanır: E3Sense 125 Hz’de dört kuru EEG kanalı almış ve iki ön kanalı analiz etmiştir ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan vd., 2026]]). Araştırma düzeyindeki düzenekler tersini yapar: Kosmyna vd. (2025), öğrencilerin bir [[llm|LLM]] ile, bir arama motoruyla ya da hiçbir araç olmadan yazmasını karşılaştırmak için 32 kanallı EEG kullanmış ve en zayıf sinirsel bağlantılılığı LLM grubunda bulmuştur ([[your-brain-on-chatgpt-cognitive-debt-essay-writing|Kosmyna vd., 2025]]). Bu çalışma aynı zamanda tek kanallı kanıt konusundaki en açık uyarıdır; çünkü merkezi iddiası, 54 katılımcıdan yalnızca 18’inin katıldığı isteğe bağlı bir çapraz geçiş oturumuna dayanır.

**fNIRS hiperskanlama.** İki öğrenciyi aynı anda kaydetmek tek bir beyni değil, beyinler arası eşzamanlılığı ölçer: [[ai-exemplar-attribution-creativity-education-2026|Xiaoyong vd. (2026)]] insan atfı [[rubrics|örneklerin]] premotor eşzamanlılığı ile fikir özgünlüğünü artırdığını, YZ atfının bunu düşürdüğünü ve örnekler geri çekildiğinde hiçbir davranışsal kazanımın sürdürülmediğini bulmuştur.

**Elektrodermal aktivite.** EDA, sempatik uyarılmanın bir göstergesi olan ter bezi iletkenliğini ölçer. Strese, çabaya ve duygusal yoğunluğa yanıt verir ve bunlar arasında ayrım yapamaz. Aynı yapı bilekliklerde ve bir göz izleyici çerçevesiyle birkaç santimetre aralıkla sabitlenmiş alın elektrotlarında görünür ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan vd., 2026]]).

**Kalp atış hızı ve kalp atış hızı değişkenliği.** Kalp atış hızı uyarılmayı izler ve atışlar arasındaki değişkenlik otonomik toparlanmayı gösterir. Oura yüzüğü takan 458 öğrenciyle bir yıl süren bir çalışmada duygusal tükenme dili, daha düşük uyku verimliliği ve daha düşük kalp atış hızı değişkenliğiyle birlikte gitti ([[affective-text-wearable-student-health|Duygusal Metin ve Giyilebilir Algılama, 2026]]). İki ölçüm de bir nedeni tanımlamaz.

**Kamera tabanlı duruş ve hareket.** Bir gözetim sistemi kare başına on yedi vücut işaret noktası çıkarabilir ve duruş sapması, baş hareketi eğilimi ve üst gövde hareketi türetebilir ([[arif-automated-online-proctoring-yolov11-2026|Arif vd., 2026]]). Bu, hareketi ölçer. Onu şüpheli davranış olarak adlandırmak ayrı ve desteklenmeyen bir adımdır.

Bu sinyaller örnekleme hızı, gürültü ve ölçümleme yükü açısından farklılaşır. E3Sense on iki EEG, altı göz ve üç EDA penceresini 166 boyutlu ortak bir 120 saniyelik gösterimde hizaladı ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan vd., 2026]]). EduGage aynı anda yedi cihaz türü çalıştırdı ve kullanılabilir sinyalin çoğunu hafif bileşimlerin taşıdığı sonucuna vardı ([[engagement-assessment-video|Leng vd., 2026]]).

## Sinyaller ne için kullanılır

Bilgisayarlı görüden gelen gerçek zamanlı dikkat uyarıları, Peru'daki bir üniversite dersinde eşit değil yerel katılım kazanımları üretti. [[edquen-barboza-application-artificial-intelligence-measure-attention-2026|Edquén Barboza ve ark. (2026)]], bir İletişim Becerileri dersinin iki mevcut sınıfını sekiz hafta boyunca karşılaştırdı; deneysel sınıftaki öğretmenler grup dikkati bir eşiğin altına düştüğünde görsel uyarılar aldı. Dikkat, yeni bir öz bildirim anketiyle ve grup düzeyinde bakış ve duruş analitiğiyle ölçüldü. Yalnızca Çevre Mühendisliği sınıfı öz bildirilen dikkatte öncesi-sonrası kazanım gösterdi ve çalışma, yeni doğrulanmış bir ölçekle yapılan küçük bir yarı denemedir. Sonuçlar pilot olarak okunmalıdır.

**[[video-education|Video öğreniminde]] katılım tespiti.** E3Sense 30 üniversite öğrencisinden video başına beş bölümü değerlendirmesini istedi ve 450 değerlendirme elde etti. Birleşik bir model, ayrılmış katılımcılarda %63,0’lık mod temeline karşı %75,0 tek düzey içi dengeli doğruluğa ulaştı ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan vd., 2026]]). EduGage 16 katılımcı ve 715 sonda penceresi boyunca 0,81 MAE ve %83,75 tek düzey içi doğruluk bildirdi ([[engagement-assessment-video|Leng vd., 2026]]). İkisi de tahmini yaklaşık olarak ele alır.

**Sınıflarda dikkat tahmini.** Bir [[multimodal|çok kipli transformer]], 57 denekli doğal bir veri kümesi olan DIPSER üzerinde yüz görüntülerini giyilebilir sinyallerle birleştirdi ve 0,283 MAE’ye ulaştı. Yalnızca görsel bir temele üstünlüğü ölçülüydü ve yazarlar yüz özelliklerinin birincil bilgi kaynağı olduğu sonucuna varır ([[student-attention-estimation-fairness-2026|Fragkiadakis vd., 2026]]).

**Bilişsel yük ve geri bildirim zamanlaması.** TutorLoop, bakıştan türetilen dikkat ve iş yükünü bir [[reinforcement-learning|pekiştirmeli öğrenme]] ajanıyla dört [[feedback|geri bildirim türü]] arasında seçim yapmak için kullandı. 187 katılımcı boyunca tam sistem temellere göre daha az sıklıkla müdahale etti ama yine de dikkati iyileştirdi ve iş yükünü düşürdü ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]).

**Gözetim ve dürüstlük.** Duruş tabanlı gözetim, kendi etiketlenmiş senaryo kümesinde tavana yakın performans bildirir: %99,56 doğruluk ve 0,9957 AUC ([[arif-automated-online-proctoring-yolov11-2026|Arif vd., 2026]]). Giyilebilir YZ aynı sorunu öbür yönden değiştirir. Akıllı gözlükler, gözetimin dayandığı bakış düşüşünü ve duruş kaymasını ortadan kaldırır; Corbin ve arkadaşları bu duruma ikili şeffaflık der ([[corbin-ai-glasses-wearable-ai-assessment-2026|Corbin vd., 2026]]).

**Duygudurum ve [[well-being|iyilik hâli]].** Sınavlar sırasında toplanan fizyolojik sinyaller not kategorilerini öngördü; rastgele orman 30 yineleme boyunca ortalama 0,96’ya ulaştı ([[physiological-signals-exam-outcomes-ml|Yamazaki ve Rimal, 2026]]). En güçlü yordayıcılar elektrodermal aktivite, ivmeölçer hareketi ve cilt sıcaklığıydı. Bu, uyarılma ve harekettir; kavrayış değil.

**Değerlendirme araştırması.** EEG, aşinalığın ve zihinsel temsilin doğrudan ölçüsü olarak test edilmiştir. İki çizgi de umut vericidir ve ikisi de keşifsel kalır; sonraki bölüm bunu ele alır.

Ticari göz izleme taraması, bağımsız doğrulamadan önce okuma değerlendirmesine giriyor. [[berns-conner-identifying-reading-disabilities-eye-movements-2026|Berns-Conner, Dieker ve Roberts (2026)]], tek bir sözleşmeli okuldaki 29 öğrenci için, okuma güçlüğü olan öğrenciler ve olmayan sınıf arkadaşları dahil, Lexplore fiksasyon ölçütlerini karşılaştırdı. Okuma güçlüğü grubu daha uzun ortalama fiksasyonlar ve daha büyük fiksasyon süresi oranları kaydetti; etkiler büyüktü. Yazarlar bir sınıflandırıcıyı doğrulamak yerine grup testleri yürüttü ve 16 yeni okuyucunun göz izleme verisi yoktu, bu da olası bir taban etkisi bırakır.

## Çıkarım boşluğu

Yukarıdaki her kullanım bir zincire dayanır: fizyolojik ya da davranışsal bir olay, ondan hesaplanan bir özellik, etiketler üzerine eğitilmiş bir model ve zihinsel bir duruma dair bir iddia. Her halka sızdırır.

Etiket çoğu zaman en zayıf halkadır. E3Sense öğrenenlerin kendi bölüm değerlendirmelerini öngördü ve bu değerlendirmelerin %63’ü iki katılımlı düzeyde toplandı. Bir model, durumu değil dağılımı öğrenerek iyi puan alabilir. Araştırmacılar öğrenenlerin kendi katılım tanımlarını eklediğinde doğruluk %64,6’dan %71,5’e çıktı; bu da etiketlerin ve sinyallerin kısmen farklı şeyleri ölçtüğünü düşündürür ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan vd., 2026]]).

[[assessment-validity|Doğrulama]] modeli şişirebilir. EEG tabanlı aşinalık tahmini için on beş modelin kıyaslaması, katmanlı çapraz doğrulama altında 0,9853 F1’e ulaştı. Zamansal yapıya saygı duyan denemeden bağımsız Group K-Fold, zirveyi %25 şans düzeyine karşı 0,6038 F1’e düşürdü ([[eeg-familiarity-automated-assessment-2026|Nanayakkara ve Halloluwa, 2026]]). İlk sayı sızıntıyı betimler; ikincisi öğrenmeyi.

**Şişme sistematiktir, tek bir laboratuvarın hatası değildir.** 14 veri kümesinin tek bir kişiden bağımsız protokol altında yeniden çalıştırılması, alanın bildirdiği doğruluğu şans düzeyine doğru kesti. Çin EEG veri kümesinde, özgün kullanıcıya bağımlı değerlendirmedeki %87,6 AUC, test öğrenenleri görülmemiş olduğunda %59,1’e düştü ve hiçbir sinyal türü — EEG, yüz videosu, göz izleme ya da fizyolojik sinyaller — şansı fazla aşmadı ([[bodonhelyi-automatic-mind-wandering-detection-benchmark-2027|Bodonhelyi ve ark., 2027]]). Daha basit sınıflandırıcılar derin ve federe modellerle eşleşti ya da onları geçti; zayıf bir sinyal böyle görünür. Zihnin gezinmesi test vakasıdır, argüman ise protokoldür; çünkü bir sensörün zihinsel bir durumu okuduğuna dair her iddia, modelin hiç görmediği bir öğrenene genellemeye dair bir iddiadır.

**Bir zihin gezinmesi dedektörü hiçbir şey tespit etmeden ölçütünü tuturabilir.** Bodonhelyi ve ark. (2026), eşikler dengesiz veri üzerinde ayarlandığında azınlık sınıfı F1'inin bir tabanı olduğunu gösterir: her klibi zihin gezinmesi olarak etiketlemek F1 = 2p/(1+p) verir. Geniş bir web kamerası işlem hattı iki katılım veri kümesinde bu tabanı aştı ve 91,2 AUROC'a ulaştı, ancak üç zihin gezinmesi kıyaslamasında hiçbir yapılandırma bunu anlamlı biçimde aşmadı ve etiketlere kör iki insan değerlendirici şans düzeyindeydi. Videonun, dikkatin kopmasının yalnızca davranışta yüzeye çıkan epizotlarını görebileceği sonucuna varırlar ([[bodonhelyi-mind-wandering-observability-2026|Bodonhelyi ve ark., 2026]]).

Sinirsel bir bağıntı bir puan değildir. EEG’den yeniden oluşturulan görüntüler, 55 katılımcı-video gözleminde test performansıyla R² = 0,79 düzeyinde ilişkiliydi. Doğru yanıtlanan maddeler yanlış olanlara göre daha yüksek anlamsal benzerlik de gösterdi. Ancak bir katılımcı yüksek kaliteli yeniden oluşturmalar üretti ve yanlış yanıtladı; dolayısıyla yeniden oluşturma kalitesi doğruluk olarak okunamaz ([[seeing-cognitive-representations-eeg-reconstruction|Su vd., 2026]]).

Dikkat öğrenme değildir. TutorLoop’ta dikkat öğrenmeyle r = 0,017 düzeyinde ilişkiliydi, iş yükü ise r = -0,168 ile olumsuz yönde ilişkiliydi ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]). Dikkat sinyalini en üst düzeye çıkaran bir sistem, gürültüye yakın bir şeyi optimize etmiş olurdu.

Bir sinyal ayrıca yapıyı tersine çevirebilir. Kayda alınan 37 hemşirelik [[simulation|simülasyonunda]], bir gülümseme dedektörü gözlemci tarafından derecelendirilen [[empathy|empati]] ile olumsuz yönde ilişkiliydi (r = −0,322); oysa fiziksel temas tespiti dört gözlemci ölçütüyle 0,46–0,54 arasında uzlaşıyordu. Gözlemciler acı çekken bir hastaya yönelik gülümsemeyi uygunsuzluk olarak okurken model yüz hareketini okuyordu ([[nissan-nursing-empathy-computer-vision-2026|Nissan vd., 2026]]).

Bir sensör, bir çalışmanın etkileşim iddia ettiği yerde ortak bulunurluğu kaydedebilir: [[hur-computational-analysis-teacher-group-interactions-2026|Hur ve ark. (2026)]], duruş tabanlı bir dedektörün yalnızca %55 geri çağırmaya ulaştığını ve insan kodlayıcıların [[teacher-role|öğretmen]]–öğrenci grup etkileşimlerinde belirlediği 20 olaydan 11’ini yakaladığını buldu. Öğretmen kodlanmış kesitlerin %49,2’sinde grup sınırının içindeydi, oysa öğrenciler öğretmene yalnızca %25,4’ünde bakıyordu ve her iki karşılaştırmada da hiçbir ses özelliği değişmedi; dolayısıyla işlem hattı sürdürülen etkileşimi değil uzamsal ortak bulunurluğu kaydetti.

Fizyolojik bir profil bir tanı değildir. Sınav stresi modelleri uyarılma ve harekete dayanarak bir not kategorisi öngörür; yazarlar ise çıktının yüksek riskli bir karara değil kişisel koşulların ve ruh sağlığı bağlamının yanına ait olduğunda ısrar eder ([[physiological-signals-exam-outcomes-ml|Yamazaki ve Rimal, 2026]]).

Son olarak, toplama bütünleştirme değildir. Kim ve Han, çok kipli çalışmaların çoğunun akışları paralel topladığını, yalnızca birinin yüz duygudurumunu, bakışı ve yüz tespitini sonradan hizaladığını ve hiçbirinin girdilerini öğrenen sistemi kullanırken canlı olarak birleştirmediğini buldu ([[kim-ai-embodied-learning-review-2026|Kim ve Han, 2026]]). Eşzamanlanmış kanallardan oluşan bir sayfa, yalnızca bir kayıtken öğrenenin modeli gibi görünebilir.

Uygulamalı çok kipli çalışmalar üzerine 122 çalışmalık bir derleme, kaynaştırmayı gözlemlenebilir kanıt ile çıkarılan kurgular arasındaki gözlemlenebilirlik çizgisine göre sınıflandırır: ham veri üzerinde erken kaynaştırma, işlenmiş ama yine gözlemlenebilir özellikler üzerinde orta kaynaştırma, çıkarılan kurgular üzerinde geç kaynaştırma ve birkaç aşamada melez kaynaştırma ([[cohn-multimodal-methods-mmla-review-2026|Cohn ve ark., 2026]]). Orta kaynaştırma, ChatGPT'den önce ve sonra en yaygın yaklaşımdı (73 çalışmanın 27'si ve 49 çalışmanın 19'u); 73'ün 20'si ve 49'un 15'i ise hesaplamalı kaynaştırma bildirmedi ya da nasıl yapıldığını söylemedi. Aynı bütünde fizyolojik sinyaller çalışmaların %27'sinden %47'sine çıkarken görü sinyalleri %81'den %55'e düştü.

## Öğrenenleri algılamanın etiği

**Rıza kurumsal güçle zayıflar.** Derse katılması ya da sınava girmesi gereken bir öğrenci bir kamerayı ya da giyilebilir cihazı özgürce reddedemez. Demografik nitelikler gönüllü olarak bile verilmemiş olabilir: DIPSER’in cinsiyet, yaş ve etnik köken etiketleri katılımcılar tarafından sağlanmak yerine bilgisayarlı görü modelleriyle görüntülerden çıkarıldı ([[student-attention-estimation-fairness-2026|Fragkiadakis vd., 2026]]). Bir modelin insanlara adil davranıp davranmadığını test etmek için kim olduklarını çıkarsamak, kendi başına bir profilleme eylemidir.

**Biyometrik veri sıradan analitik verisi değildir.** EEG, EDA ve kalp atış hızı değişkenliği sağlığa komşudur ve birçok yargı alanında özel kategori veridir. Bir dersin ihtiyaç duyduğunun ötesinde uykuyu, stresi ve tıbbi durumları açığa çıkarabilirler. Çocuklar için bakış bilgili bir sistem, küçük bir pilot çalışmada bile bir ebeveynin [[privacy|gizlilik]] itirazını çekti ([[gaze-informed-ai-children|Wu vd., 2026]]).

**İşlev kayması normal yoldur.** İyilik hâli izleme risk işaretlemeye, risk işaretleme de notlandırma kanıtına dönüşür. Corbin ve arkadaşları bu kaymanın değerlendirme versiyonunu gösterir: fiziksel dışlama başarısız olduğunda denetim nesnelerden bedenlere kayar ve öğrenciler gözlüklerinin düzeltici, cihazlarının tedavi edici olduğunu kanıtlamak zorunda kalır ([[corbin-ai-glasses-wearable-ai-assessment-2026|Corbin vd., 2026]]).

**Adillik başarısızlıkları farklı bedenlerde kümelenir.** Yüz tabanlı dikkat tahmini cilt tonuna, gözlüğe ve aydınlatmaya bağlıdır. Bakış tabanlı dikkat, göz temasından kaçınan öğrenenleri, bazı otistik ve [[neurodiversity|nöroçeşitli]] öğrenciler de dahil olmak üzere cezalandırır. Duruş tabanlı gözetim tikleri, kendini uyarıcı hareketleri ve kültürel hareket normlarını işaretler. Gözetim çalışması, işaretlenen duruşun suistimale karşılık gelip gelmediğini ya da dedektörün [[special-education|engelli öğrencilere]] veya bakıştaki kültürel farklılıklara adil davranıp davranmadığını test etmez ([[arif-automated-online-proctoring-yolov11-2026|Arif vd., 2026]]). [[regulation|Burada düzenleme]] bir çözüm değil, hatayı bir kurala aklamanın yoludur.

**Adillik iddiaları denek düzeyinde kanıt gerektirir.** Cinsiyete yönelik bir düzenleyici, doğrulama MAE farkını 0,02’den 0,005’e düşürdü, sonra ayrılmış deneklerde hem farkı hem de en kötü grup hatasını artırdı ([[student-attention-estimation-fairness-2026|Fragkiadakis vd., 2026]]). Tek bir bölünmeyi [[bias-mitigation|adillik]] kanıtı olarak raporlamak, [[equity-in-ai-education|eşitlik]] maliyeti olan bir tasarım hatasıdır.

**Gizlilik tasarıma içkin olabilir.** TutorLoop WebGazer’ı istemci tarafında çalıştırdı, böylece ham bakış tarayıcıdan hiç çıkmadı ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]). Bu seçim, maliyetin bir kısmının doğuştan değil mimari olduğunu gösterir. Daha zor soru, çıkarımın hiç var olup olmaması gerektiğidir.

## Uygulama için çıkarımlar

- Eğitmenler, bakış, duruş ya da yüz bayrağını dikkat veya suistimal kanıtı saymayı bırakabilir; çünkü sinyal bir zihinsel durumu değil bir bedeni kaydeder.
- Değerlendirme tasarımcıları, sensör tabanlı herhangi bir dedektörün bir notu etkilemesine izin vermeden önce, modelin hiç görmediği öğrenenler üzerinde doğrulama isteyebilir.
- Yöneticiler, bir öğrenci akademik ceza olmadan reddedemiyorsa biyometrik algılamayı ders gerekliliği yapmayı reddedebilir ve iyilik hâli izlemesinin notlandırma kanıtına giden bir yol olmasını engelleyebilir.
- Araştırmacılar, yayımladıkları her doğruluk rakamının yanında etiket kaynağını, ayrılmış bölünmeyi ve şans ya da daha basit model temel çizgisini raporlayabilir.
- Öğretim üyesi geliştiricileri, hangi sinyallerin otistik, engelli ve kültürel olarak farklı öğrenenleri yanlış sınıflandırdığı konusunda öğretim ekiplerini bilgilendirebilir; böylece bir bayrak asla bir hüküm olarak okunmaz.
- Öğretim tasarımcıları, çıkarım izin verdiğinde ham sensör verisini cihazda tutabilir ve önce çıkarımın hiç var olup olmaması gerektiğini sorabilir.

## Yaygın yanlış anlamalar

**“Göz izleme dikkatin nerede olduğunu söyler.”** Gözlerin nereye baktığını söyler. Bakış bir slaytta dururken öğrenen başka bir şey düşünüyor olabilir ve bakış ekrandan dikkatle ilgisiz nedenlerle ayrılabilir. TutorLoop’un dikkat ölçüsü öğrenmeyle r = 0,017 düzeyinde ilişkiliydi; bu neredeyse hiç ilişki olmadığı anlamına gelir ([[tutorloop-sensor-cognitive-feedback-2026|TutorLoop, 2026]]).

**“Fizyolojik bir sinyal zihinsel durumun doğrudan okumasıdır.”** EDA sempatik uyarılmayı, kalp atış hızı değişkenliği otonomik toparlanmayı gösterir. İkisi de stresi çabadan ve heyecandan ayırmaz. Sınav notlarını EDA, hareket ve cilt sıcaklığından öngören bir model, öğrencinin kavrayışını değil bedenin uyarılma imzasını öğrenmiştir ([[physiological-signals-exam-outcomes-ml|Yamazaki ve Rimal, 2026]]).

**“Yüksek sınıflandırma doğruluğu sistemin durumu tespit ettiği anlamına gelir.”** Doğruluk etiketlere, bölünmeye ve temel orana bağlıdır. EEG aşinalık tahmini, doğrulama deneme sınırlarına saygı duyduğunda 0,9853’ten 0,6038 F1’e düştü ([[eeg-familiarity-automated-assessment-2026|Nanayakkara ve Halloluwa, 2026]]). Gözetimin %99,56’sı canlı sınavları değil, özel olarak etiketlenmiş bir senaryo kümesini betimler ([[arif-automated-online-proctoring-yolov11-2026|Arif vd., 2026]]).

**“Katılım tek bir şeydir, dolayısıyla tek bir puan onu temsil edebilir.”** Yapının üç kolu vardır ve bir sensör çoğunlukla birincisine ulaşır. E3Sense, öğrenenlerin onu bilişsel, davranışsal ve duygusal göstergelerle farklı oranlarda tanımladığını ve bu tanımların tahmini değiştirdiğini buldu ([[e3sense-multimodal-learner-engagement-sensing-2026|Anupkrishnan vd., 2026]]). Tek bir sayı hangi katmanın ölçüldüğünü saklar.

**“Model doğrulama bölünmesinde adilse sınıfta da adildir.”** Cinsiyet grupları arasında doğrulama hatasını eşitleyen bir düzenleyici, ayrılmış kümedeki farkı daha da kötüleştirdi ([[student-attention-estimation-fairness-2026|Fragkiadakis vd., 2026]]). Adillik bir konuşlandırmanın özelliğidir, bir denetim noktasının değil.
