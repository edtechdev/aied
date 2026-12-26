---
title: İstatistik ve Veri Bilimi Eğitimi
created: "2026-10-27T03:55:12-04:00"
updated: "2026-12-26T02:59:36-05:00"
type: concept
foundations: [ai-education]
pedagogy: [inquiry-based-learning, situated-learning, scaffolding]
technology: [generative-ai, llm, intelligent-tutoring, simulation]
assessment: [assessment-validity]
discipline: [statistics and data science education]
confidence: medium
translation_of: concepts/statistics-and-data-science-education
source_updated: "2026-12-21T20:21:45-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-26"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-21"
    agent: hermes-agent
connected_concepts: [math-education, cs-education, stem-education, discipline-specific-aied, assessment-validity, automated-question-generation, personalized-learning, inquiry-based-learning, situated-learning, intelligent-tutoring, explainable-ai]
connected_articles: [arthur-dagflow-agentic-synthetic-data-statistics-2026, ai-tutor-statistical-programming-adoption-2026, student-llm-use-ai-question-difficulty-data-science-2026, tactile-statistical-graphs-accessibility, lund-socially-accountable-data-science-xai-2026, su-genai-statistical-output-reasoning-2026, dong-graduate-curricula-ready-prepare-social-2026]
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> **İstatistik ve [[science-education|veri bilimi]] eğitimi** — [[learners|öğrencilere]] veri hakkında akıl yürütmeyi öğretmek: bir soruyu çerçevelemek, bir çalışma planlamak, veriyi toplamak ve incelemek, çözümlemek ve kanıtın neyi destekleyip neyi desteklemeyeceğini iletmek. [[ai-education|Eğitimde YZ]] içinde, [[math-education|matematik eğitimi]] alanının doğru ve yanlış yanıtı olan akıl yürütme odağını paylaşır; ancak ayırt edici pedagojisi **materyale** dayanır: veri kümesi, grafik, kod. Bu nedenle buradaki belirgin YZ sorusu nadiren “model bir kavramı açıklayabilir mi”, daha sıklıkla “dersin üzerinde yürüdüğü yapıtı üretebilir ya da iskeleyebilir mi” sorusudur — yapısı bilinebilen bir sentetik veri kümesi, kör bir öğrencinin okuyabileceği dokunsal bir grafik, belirtilen güçlüğü dürüst olan bir alıştırma sorusu, yanıtı saklayan bir R eğitmeni. Yapıt artık üretilebildiğine göre disiplinin merkezi riski, üretilmiş yapıtların kimsenin doğrulamadığı iddialar taşımasıdır.

## Düşünülmesi Gerekenler

- Bir istatistik dersi üretilmiş bir veri kümesi kullandığında öğrenci, verinin nereden geldiğine dair ne öğrenir — ve yanıtın “hiçbir yerden” olması önemli midir?
- Bir LLM alıştırma sorularını Kolay, Orta ve Zor olarak etiketlemiştir. Etiketleri, yanlarında kendi uydurduğu Bloom düzeyleriyle neredeyse kusursuz biçimde örtüşmüş ve öğrencilerin gerçekte nasıl performans gösterdiğiyle esasen hiç ilişkili olmamıştır. Bir güçlük etiketini güvenilir kılacak şey ne olurdu?
- İstatistik çoğu zaman öğrencilerin otantik veri problemleriyle ilk kez karşılaştığı derstir. Veriyi ve çözümleme [[scaffolding|iskelesini]] YZ sağlıyorsa bu karşılaşmadan geriye hangi kısım kalır?
- İstatistik eğitimi matematik eğitiminin bir dalı mıdır, yoksa kendi [[pedagogy|pedagojileri]] olan ayrı bir disiplin midir? Yanıtınız, onun için YZ’nin ne için inşa edilmesi gerektiğini değiştiriyor mu?

## Giriş

İstatistik ve veri bilimi eğitimi, araştırma döngüsünü öğretilebilir bir nesne olarak ele alır — Guidelines for Assessment and Instruction in Statistics Education (GAISE) önerileri ile Problem, Plan, Data, Analysis, Conclusion (PPDAC) çerçevesi alanın iki standart haritasıdır. Pedagojileri [[math-education|matematik eğitiminden]] YZ tasarımı açısından önem taşıyan bir biçimde ayrılır: matematik öğretimi belirlenmiş bir yanıta doğru akıl yürütmeyi değerlendirirken istatistik öğretimi bir **araştırma** boyunca akıl yürütmeyi değerlendirir; burada veri, tasarım ve çıkarımın sınırları içeriğin kendisidir. Bu nedenle istatistik, matematikin bir dalı olmaktan ziyade ayrı bir disiplin olarak ele alınır. İstatistik [[curriculum-design|müfredatta]] matematiğin yanında yer alır ve ondan yararlanır; ancak bir türetmeyi denetlemek için inşa edilmiş bir araç, ilişkilerini öğrencinin keşfetmesi gereken bir veri kümesi üretmek için inşa edilmiş bir araçtan farklı bir soruyu yanıtlar.

Buradaki makaleler, disiplinin yapıt merkezliliğinden doğan ortak bir örüntüyü paylaşır. YZ, dersin kavramlarını açıklayan bir öğe olarak değil, dersin materyalinin üreticisi ya da iskelesi olarak görünür: R için amaca özel inşa edilmiş bir eğitmen, dokunsal grafikler üreten bir işlem hattı, sentetik veri kümesi üreteci, otomatik üretilmiş alıştırma sorularının denetimi. Bu biçim, kanıt sorusunu çoğu disiplindekinden daha keskin kılar; çünkü yapıt üretilmiş olduğunda içine gömülü her iddia — bir güçlük düzeyi, bir katsayı işareti, bir dağılım — öğretim elemanı dışında bir şey tarafından kararlaştırılmıştır.

## İstatistiğin matematik eğitiminden ayrı olmasının nedeni

[[math-education|Matematik eğitimi]], bilgi tabanının en büyük disiplin kolunu taşır ve akıl yürütme, [[problem-solving|problem çözme]], [[affective-tutoring|duyuşsal öğretim]] ve [[cognitive-diagnosis|bilişsel tanılamayı]] kapsar. İstatistik ve veri bilimi eğitimi önkoşul becerilerde onunla örtüşür ve [[stem-education|STEM eğitimi]] şemsiyesini paylaşır; ancak ayırt edici pedagojisi **araştırmadır** ve karakteristik başarısızlık kipi doğruluk değil geçerlilik başarısızlığıdır. Yanlış örneklemden doğru ortalamayı hesaplayan öğrenci aritmetiği doğru, istatistiği yanlış yapmıştır ve bu alanın öğrettiği değerlendirme çerçeveleri — geçerlilik, örnekleme, bir sonucun kapsamı — tam olarak bunu yakalamak için kurulmuştur.

İkisini tek konu olarak ele almak, kanıtın sürekli geri döndüğü ayrımı gizlerdi. Veri bilimi çalışmaları **üretilmiş materyal ve onun kalibrasyonu** hakkındadır: bir R eğitmeninin benimsenme eğrisi, üst verisi öğrenci performansıyla örtüşmeyen alıştırma soruları, ilişkileri gözlemlenmek yerine iddia edilen veri kümeleri, tasarım parametreleri algı araştırmasından türetilen grafikler. Bunların hiçbiri bir matematik eğitimi problemi değildir.

Sınır kenarlarda temiz değildir. İstatistiksel programlama çoğu kurumda [[cs-education|BS eğitimi]] içinde yer alır ve buradaki birkaç makale oraya kaydedilmiştir; istatistiksel grafikler üzerine erişilebilirlik çalışması [[special-education|özel eğitim]] ve [[accessibility|erişilebilir]] tasarımla örtüşür; sorumlu veri bilimi [[cs-education|BS eğitimi]] ve [[ethics|etik]] ile örtüşür. Küme gerçek bir gruplandırmadır, kapalı biri değildir.

[[lund-socially-accountable-data-science-xai-2026|Lund ve arkadaşları (2026)]], bu örtüşmeyi müfredat tarafından işaretler: dört hesap verebilirlik sütunu (cevap verebilirlik, sorumluluk, yaptırım, düşünümsellik) dört [[explainable-ai|XAI]] boyutuyla çaprazlanır ve derecelendirilmiş model kartları, LIME ve SHAP açıklama denetimleri ile etki değerlendirmeleri aracılığıyla öğretilir; yazarlar açıklamanın hesap verebilirlik olmadığını kabul eder.

## Üretilmiş yapıtlar ve geçerlilik sorunu

Bu koldaki en keskin kanıt, üç veri bilimi dersinde LLM tarafından üretilmiş [[retrieval-spacing-interleaving|hatırlama alıştırmalarının]] yapı geçerliliği denetimidir ([[student-llm-use-ai-question-difficulty-data-science-2026|An & Wang, 2026]]). 10 haftalık bir çalışma boyunca modelin Kolay, Orta ve Zor etiketleri, soruların yanında ürettiği Bloom düzeyleriyle neredeyse kusursuz biçimde örtüşmüş ve öğrencilerin gerçekte nasıl performans gösterdiğiyle esasen ilişkisiz kalmıştır. Etiketler güçlüğü değil soru biçimlendirmesini betimlemiştir; bu da [[assessment-validity|geçerliliği]] asıl kaygı haline getirir: üretilmiş madde üst verisi, bir öğretim elemanı ona güvenmeden önce öğrenci yanıt verisine göre kalibre edilmelidir ve onu *tutarlı* gösteren korelasyonel yapı, aynı adımda aynı model tarafından üretilir. Aynı çalışma, öğrencilerin hata ayıklama ve kavram soruları için [[llm|LLM’leri]] yoğun biçimde kullandığını ve yüksek memnuniyet bildirdiğini, buna karşılık algıladıkları derin öğrenme faydasının dönem boyunca azaldığını bulmuştur — memnuniyet ile öğrenme aynı sınıfta birbirinden ayrılmaktadır.

Zou, Oliveira ve Chee bir etiket değil otomatik bir filtre ekler: 315 veri bilimi Parsons problemi için LLM tarafından yazılmış 1.260 çeldiriciden 750’si (%59,52) her denetimi geçmiş ve derlenenlerin %90,78’i ayrıca programın çıktısını değiştirmiştir ([[zou-semantic-distractors-parsons-problems-2026|Zou, 2026]]). Dört doğrulanmış örnek, derlenebilirliği göreli olarak %10,91 artırmış; ancak kazanç anlamsal hedeflemeye yalnızca mantık temelli çeldiricilerde ulaşmış, yöntem temelli ikameler geride kalmıştır; dolayısıyla denetimin hata türünü bir parametre olarak alması gerekir.

İkinci kol verinin kendisine ne olduğunu sorar. Sentetik veri üretimi [[personalized-learning|kişiselleştirmeye]] bir yol olarak sunulur: bir veri kümesini öğrencinin ilgi alanlarına, öğrenme hedefine ve beceri düzeyine uydurmak, gerçek veri kümelerinin nadiren karşıladığı üç yönlü bir kısıttır. Bundan doğan tasarım, [[agentic-ai|dil modeli ajanlarının]] açık bir veri üretme mekanizması belirlemesini — değişkenler, yönlü döngüsüz bir grafik (DAG), dağılımlar, katsayılı formüller — ve bir programın bunu yürütmesini öngörür; böylece süreç opak bir üreteç yerine incelenebilir ve yeniden üretilebilir olur. Sınırı yazarların kendisi belirtir: sentetik veri dünya hakkında sonuçları destekleyemez ve veri toplama, ölçme ile [[research-methods-aied|çalışma tasarımını]] öğretemez; dolayısıyla yaklaşım gerçek veriyi tamamlar, onun yerini almaz. Bu sınır istatistik eğitimi için rastlantısal değildir. PPDAC’nin birinci ve ikinci sıraya koyduğu döngü parçasıdır.

Üretilen yapıt bir çözümleme olduğunda geçerlilik sorusu yazılı yansıtma olarak çalışılır: 21 matematik eğitimi öğrencisinin GenAI tarafından üretilmiş istatistiksel çıktı üzerine yazdığı 101 yansıtmada, neredeyse hepsi sonuçları betimlemiş, varyasyonu açıklamış ve çıkarım yapmış; yöntemsel değerlendirme ise yansıtmaların %33,7’sinde görünmüştür. Bir uygulamanın varlığı doğru bir iddiayı garanti etmemiştir: değerlendirilebilir iddiaların %63,9’u doğru ya da kabul edilebilirdi ve kanıttan iddiaya akıl yürütme yalnızca anlamlı bir fark isteyen tek ödevde görünmüştür ([[su-genai-statistical-output-reasoning-2026|Su ve ark., 2026]]).

## Disiplinin araçlarını iskeleleme

En açık olumlu sonuçlar belirli bir ders ve belirli bir dil için inşa edilmiş araçlarla ilgilidir. Barındırılan bir API çevresine sarılmış, yanıt vermek yerine yönlendirmek üzere sistem istemiyle ayarlanmış amaca özel bir [[intelligent-tutoring|YZ eğitmeni]], psikoloji [[undergraduate-education|lisans]] öğrencileri için dönem boyu süren bir R programlama dersinde kullanılmıştır ([[ai-tutor-statistical-programming-adoption-2026|Préau ve ark., 2026]]): öğrencilerin %76’sı ile %84’ü onu sınav açısından önemli haftalarda kullanmış, [[self-report-measures|kendi bildirdiklerine göre]] çalışma aracı sürelerinin %53’ünü onunla, %8’ini denetlenmemiş [[generative-ai|üretken YZ]] araçlarıyla geçirmiş, haftalık içerik sınav için sayılmamaya başlayınca kullanım %50 ile %58’e düşmüş ve [[oral-assessment|sözlü sınavdan]] önceki hafta %64’e yeniden yükselmiştir. Benimsemenin değerlendirme takvimini bu kadar yakından izlemesi, araç kullanımının yalnızca bir kalite göstergesi değil bir çalışma davranışı olgusu olduğunu hatırlatır.

İskele kalitesi erişimden bağımsız olarak önemlidir. Yönlendirilmiş [[llm|büyük dil modelleri]] erişimi ile kısıtsız erişimin deneysel karşılaştırması, akıl yürütme odaklı iskeleleme konusunda açık eğitimin — adım adım ipuçları, doğrulama — eleştirel olmayan bağımlılıktan daha iyi bağımsız performans ve daha iyi [[self-assessment|öz değerlendirme]] kalibrasyonu ürettiğini bulmuştur; bu da eğitsel işi modelde değil yapılandırılmış etkileşimde konumlandırır. Erişilebilirlik kolu yapıt için benzer bir hamle yapar: yaklaşık 1.500 satırlık bir JavaScript işlem hattı, dokunsal tasarım parametrelerini plaka boyutlarından türetir, beş modüler grafik oluşturucu sunar ve tek geçişte [[assistive-technology|Braille]] ve İngilizce etiketlemeyle 250 milisaniyenin altında baskıya hazır STL üretir; isteğe bağlı olarak, yazdırmadan önce zorunlu [[teacher-role|öğretmen]] incelemesiyle, yüklenen bir görüntüden grafik özelliklerini çıkarmak için [[multimodal|çok kipli]] bir model kullanır. Her iki tasarımda da üretim bir insan denetimiyle eşleştirilir.

- **Dört aşamalı YZ geri bildirimi kritik düşünmeyi hareket ettirdi.** Bir lisans analitiği dersinde, çıkarma, sorgulama, yeniden çerçeveleme ve pekiştirmeye dayalan yapılandırılmış bir döngü, öğretim elemanı yorumlarına kıyasla 5,64 puanlık uyarlanmış bir üstünlük üretti; biçimsel çıkarımda ise değişim olmadı ([[structured-genai-feedback-critical-thinking-data-science-2026|Yin ve ark. (2026)]]).

**Sözlü sınav, bir sohbet robotunun sizin yerinize oturamayacağı biçimdir.** Kurs PDF’lerine temellendirilmiş iki modelli [[conversational-ai|konuşmaya dayalı]] bir sınavcı bir lisans istatistik dersinde çalıştırılmış ve on dokuz öğrenciden on biri onu sınavdan önceki hafta biçimlendirici pratik için kullanmıştır ([[shingjergji-automatic-conversational-assessment-2026|Shingjergji ve ark. (2026)]]). Ayrıca risksiz bir özetleyici oturuma dönen altı öğrenci, ders sınavında 46 üzerinden ortalama 42,57 alırken dönmeyen on üç öğrenci 39,2 almıştır; oysa botun verdiği özetleyici notlar sınav notlarını neredeyse hiç izlememiştir. İki kol zıt yönleri gösterir: pratik olarak diyalog planlamaya değer, not olarak ise henüz bir ölçüm değildir. Bu ayrım, disiplinin sözlü sınavı yapının sorgulama altında akıl yürütme olduğu yerde tutma yönündeki kendi savunmasıdır.

## Kanıtın henüz ortaya koymadığı şeyler

ABD’deki sosyal bilim lisansüstü programları, sosyal veri bilimcilerini işverenlerin sıraladığı becerilerin dar bir dilimine hazırlar; araştırma ve istatistik, makine öğrenmesini geri plana iter. [[dong-graduate-curricula-ready-prepare-social-2026|Dong ve ark. (2026)]] araştırma üniversitelerinin 97 kamuya açık ders planını LinkedIn ilanlarından ve önceki literatürden alınan on beceriye karşı çözümlemiş, her programı anahtar sözcükle kodlamış ve göstergeleri Rasch ile modellemiştir. Teknik beceriler büyük ölçüde yoktu; araştırma ve istatistik kapsanmıştı. Yazarlar okullar arası ortak programlar ve yakın alan seçmeli dersleri önermekte ancak bu çareleri sınamamaktadır; ikili anahtar sözcük kodlamaları derinliği gösteremez.

- **Üretilmiş veri kümeleri için öğrenme kazanımı kanıtı yok.** Sentetik veri tasarımı, öğrenci kullanıcısı olmayan ve gerçek bir veri kümesine ya da bir üreteci elle kuran öğretim elemanına karşı karşılaştırma içermeyen tek bir vaka çalışmasıyla gösterilmektedir.
- **Doğrulanmış güçlük veya kalite üst verisi yok.** Tek denetim, üretilmiş etiketlerin performansla ilişkisiz olduğunu bulmuştur; dolayısıyla alanda çalışan bir kalibrasyon yöntemi değil, başarısızlığın bir gösterimi vardır.
- **Benimseme öğrenme değildir.** R eğitmeni kanıtı, tek bir üniversitede tek bir dersten 49 ön test ve 34 son test yanıtlayıcısına dayanan kullanım, öz bildirim ve tahmindir.
- **İskelerin çoğu tek alanlı ve yinelenmemiştir**; sorumlu veri bilimi müfredat çerçevesi ise yazarlarınca kavramsal ve sınanmamış olarak tanımlanmaktadır.
- **Hiçbir çalışma gerçek veri pratiğine [[transfer-of-learning|aktarımı]] sınamıyor**; oysa disiplinin gerçekte önemsediği sonuç budur: üretilmiş materyalle öğrenen bir öğrencinin gerçek veriyi araştırıp araştıramayacağı.
- **[[k-12|Okul]] düzeyinde rol dağılımı tersine döner.** 490 kayıttan taranan on iki çalışmada sekizi YZ’yi öğrencilerin anlaması gereken konu olarak, üçü araç olarak ve biri olasılık için bağlam olarak kodlamış; hiçbiri YZ’li ve YZ’siz öğrenmeyi karşılaştırmamıştır. Öğretilen döngü de erken durmuştur: veri analizi, öğrenme etkinliklerini betimleyen 11 çalışmanın tamamında ve sonuçları yorumlama onunda görünürken, veri toplama veya dikkate alma sekizinde ve araştırma soruları formüle etme yalnızca ikisinde görünmüştür. Tek etki büyüklüğü, 94 eşleştirilmiş öğrenci arasında d = 0,21 olup veri yorumlamasını kapsamayan [[machine-learning|makine öğrenmesi kavramları]] [[assessment|değerlendirmesinden]] gelmiştir ([[putri-ai-k12-statistics-education-review-2026|Putri, 2026]]).

## Eğitimde YZ için çıkarımlar

1. **Üretilmiş madde üst verisini güvenmeden önce yanıt verisine göre kalibre edin**, çünkü tutarlı görünen etiketler soruları yazan modelin kendisi tarafından üretilebilir ve güçlük hakkında hiçbir bilgi taşımaz.
2. **Üretilmiş yapıtları incelenebilir tutun.** Bir mekanizmanın belirtilebildiği yerde — bir DAG, bir dağılım, bir formül — onu belirtmek hem pedagojik olarak hem de öğretim elemanının öğrencilerin ne bulacağını doğrulayabilmesi açısından kara kutudan örnekleme yapmaktan iyidir.
3. **Sentetik materyalin ölçme ve tasarımın yerini almasına izin vermeyin**, çünkü bunlar araştırma döngüsünün üretilmiş bir veri kümesinin öğretemediği ve GAISE ile PPDAC’nin başa koyduğu parçalarıdır.
4. **İnsan denetimini işlem hattına yerleştirin**, dokunsal grafik çalışmasının yazdırmadan önce zorunlu öğretmen incelemesiyle yaptığı gibi; üretimi sürecin sonu saymak yerine.
5. **Kullanımı bir çalışma davranışı işareti olarak okuyun.** Sınav takvimini izleyen benimseme teşviklere ilişkin kanıttır; bu nedenle [[discipline-specific-aied|disipline özgü]] bir aracı değerlendirmek, teşvik ortadan kalktıktan sonra ölçülen sonuçları gerektirir.

**Materyalin kendisi yalnızca açıklama değil, bir tasarım problemidir.** Bir istatistik veya veri bilimi dersi öğrencinin sorusuna uyan veri kümelerine ihtiyaç duyar ve bunları üretmek, YZ’nin bu kolun bazı çalışmalarına girdiği yerdir: [[arthur-dagflow-agentic-synthetic-data-statistics-2026|DagFlow-AI]], bağlama uygun sentetik veri kümeleri üreten ajanik bir işlem hattıdır ve ilgi alanı iklim ile sağlık olan bir öğrenciye, hedefler ve beceri düzeyi sabit tutularak verinin uydurulduğu işlenmiş bir vakayı içerir. Bu, [[situated-learning|durumlu öğrenmenin]] açıklamaya değil materyale uygulanmasıdır. Yazarlar sınır konusunda da açıktır: sentetik veri veri toplama, ölçme veya çalışma tasarımını öğretemez; dolayısıyla bu kolun ayırt edici pedagojisine bu yolla ancak kısmen ulaşılabilir.

## Yaygın yanlış anlamalar

- **“Memnuniyet ve algılanan fayda, bir veri bilimi YZ aracının işe yaradığını gösterir.”** Öğrenciler hata ayıklama ve kavram soruları için LLM’leri yoğun biçimde kullanmış ve **yüksek memnuniyet bildirmiş, buna karşılık algıladıkları derin öğrenme faydası dönem boyunca azalmıştır**. Memnuniyet korunurken öz değerlendirilen öğrenme yörüngesi düşmüştür; dolayısıyla iki rakamdan hiçbiri tek başına sonucu vermez.
- **“Kısıtsız bir model, yönlendirilmiş bir eğitmen kadar iyidir.”** Kazanım iskeleleme eğitiminden — adım adım ipuçları ve doğrulama konusunda açık öğretimden — gelmiştir; bu eğitim, aynı modele düz erişimi bağımsız performansta ve öz değerlendirme kalibrasyonunda geride bırakmıştır. Etkiyi yönlendirme ve onu nasıl kullanacağına dair eğitim taşımıştır.
- **“Yanıt vermeyi engellemek yeterlidir.”** Barındırılan bir API üzerinde ders-özel bir eğitmen, yanıtları sağlamak yerine dürtmek üzere yönlendirilmiş, dönem boyu süren bir R programlama dersinin sınav açısından önemli haftalarında psikoloji lisans öğrencilerinin **%76’sı ile %84’ü** tarafından benimsenmiştir. Bu bir benimsemedir, korumanın öğrenme ürettiğinin kanıtı değildir: istem düzeyinde koruma birkaç kol arasından yalnızca biridir ve tek başına öğrenme üretmez.
