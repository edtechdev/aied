---
title: "Sanal ve Uzaktan Laboratuvarlar"
created: "2026-12-12T17:36:05-05:00"
updated: "2026-12-26T02:59:36-05:00"
type: concept
pedagogy: [experiential-learning, active-learning]
technology: [simulation, virtual-and-augmented-reality, llm]
foundations: [learning-design]
audience: [instructors, curriculum designers]
level: [k 12, higher ed]
confidence: medium
translation_of: concepts/virtual-labs
source_updated: "2026-12-15T07:57:47-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
connected_concepts: [simulation, virtual-and-augmented-reality, experiential-learning, stem-education, science-education, chemistry-education, biology-education, physics-education, engineering-education, medical-education, nursing-education, assessment-validity, transfer-of-learning, student-modeling, simulating-students, accessibility, learning-design, generative-ai, llm]
connected_articles: [lizano-sanchez-remote-laboratories-scoping-review-2026, li-ahmad-ai-virtual-lab-flipped-physics-2026, benzion-ai-physics-simulations-virtual-lab, chatgpt-virtual-lab-teaching-assistant-biology-2026, ai-multifactorial-virology-lab-teaching-2026, caee-digital-twins-stem-education-systematic-review-2026, xu-simulation-adaptive-tutoring-digital-twins-2026]
connected_resources: [edrys-lite, liascript]
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> **Sanal ve uzaktan laboratuvarlar** — odada tezgâh olmadan yürütülen laboratuvar çalışması: bir **uzaktan laboratuvar** öğrencinin gerçek düzeneği bir tarayıcı üzerinden çalıştırmasına izin verirken, bir **sanal laboratuvar** düzeneğin yerine bir model koyar. [[ai-education|Eğitimde yapay zeka]] bağlamında ikisi genellikle tek bir müdahale, “çevrimiçi laboratuvar”, olarak sayılır ve bir müfredat kararı tam da bu yüzden yanlış gider. Biri gerçek ölçümü, bulaşmayı ve başarısızlığı korur; diğeri erişimi, yinelenebilirliği ve neredeyse bedava koltukları. [[generative-ai|Üretken YZ]] artık bu çizginin iki tarafında da görünüyor — [[intelligent-tutoring|öğretmen]] olarak, yazarlık katmanı olarak ve incelenen şeyin kendisi olarak.

## Dikkate Alınması Gereken Sorular

- Bir öğrenci fiziksel bir laboratuvara ulaşamıyorsa, deneyimin hâlâ bir deney olması için neyin korunması gerekir — donanım mı, ölçüm mü, belirsizlik mi, başarısızlık mı?
- Bir uzaktan laboratuvar öğrencinin hiç dokunmadığı gerçek donanımı çalıştırır; bir sanal laboratuvar bir modeli çalıştırır. İkisinden hangisi bilimsel bir beceri öğretir, hangisi bir prosedür?
- Düzenek hiçbir şeyin beklenmedik biçimde bozulamayacağı kadar iyi simüle edilirse bir laboratuvar dersine ne olur?
- Bir [[k-12|okul]] ya tek bir paylaşılan uzaktan düzeneği ya da otuz sanal koltuk alabiliyorsa neyi satın almalı ve hangi yaş grubu için?

## Giriş

Laboratuvar çalışması, [[science-education|fen eğitiminin]] semboller değil dünya hakkında olduğu iddiasını taşıdığı yerdir. Aynı zamanda müfredatın en pahalı parçası, programlanması en zor olanı ve mesafe, kıtlık ve güvenlik kurallarının ilk kaybettirdiğidir. Artık o yere üç düzenleme talip: fiziksel tezgâh, öğrencinin gerçek düzeneği bir tarayıcı üzerinden çalıştırdığı **uzaktan laboratuvar** ve düzeneğin bir model olduğu **sanal laboratuvar**. YZ üçüne de girdi; bazen incelenen şey olarak, bazen yanında duran bir öğretmen olarak.

Ayrım bilgiçlik değildir. Bir uzaktan laboratuvarda ölçüm gerçektir, örnek tüketilir ve donanım sıkışabilir; öğrencinin eksik olanı fiziksel varlıktır. Bir sanal laboratuvarda hiçbir şey sıkışamaz; bu da hem hayal kırıklığını hem dersi ortadan kaldırır. Kanıtı “çevrimiçi laboratuvar” tek bir müdahaleymiş gibi okumak, bir müfredat kararının yanlış gitme biçimidir.

## Üç düzenleme, iki varyant ve dijital ikizlerin yeri

Fiziksel laboratuvar malzemeyle aracısız temas sağlar ve öğretim değeri bu temasa bağlıdır: kalibrasyon, bulaşma, yerine oturmayan bir okuma. Uzaktan laboratuvar düzeneği korur ve odayı kaldırır; aynı düzeneğin bir kırsal okula, ikinci bir kampüse ve seyahat edemeyen bir öğrenciye hizmet edebilmesinin nedeni budur. Sanal laboratuvar ikisini de korumaz ve karşılığında sonsuz yinelenebilir, denetlenebilir ve ucuz hale gelir.

İki varyant daha çizgiyi bulanıklaştırır. **Sanallaştırma**, laboratuvar yazılımının kendisini paylaşılan ya da bulut bir makinede çalıştırır — günün her saatinde erişilebilen masaüstü-hizmet olarak laboratuvar — ki bu [[pedagogy|pedagojiyi]] değil barındırma maliyetini değiştirir. **Genişletilmiş ve artırılmış gerçeklik** her iki düzenlemeyi uzamsal bir arayüzle kaplar; böylece öğrenci düzeneğin etrafında dolaşabilir ya da hayalet bir tezgâhı yönetebilir.

**Dijital ikizler** en ilginç vaka ve literatürdeki en karıştırılan terimdir. Laboratuvar bağlamında dijital ikiz, sensörlerle beslenen, gerçek şeyin yanında aynalayan ve sorgulanabilen canlı bir hesaplamalı karşılıktır. STEM [[higher-ed|yükseköğretiminde]] dijital ikizler üzerine bir [[meta-analysis-systematic-review|sistematik derleme]], beş yılda yalnızca on bir çalışma bulmuştur; bunlar üç ve beş katmanlı mimarilerin egemenliğindedir ve ucuz açık donanımda birleşir ([[caee-digital-twins-stem-education-systematic-review-2026|CAEE, 2026]]). 145 birim üzerine ayrı bir derleme, ikizin donanım ya da [[learners|öğrenen]] hakkındaki kanıtının bir YZ öğretmeninin bir sonraki adımını değiştirip değiştirmediğini sorar ve sistemlerin çoğunu bu eşleşmenin alt ucunda bulur ([[xu-simulation-adaptive-tutoring-digital-twins-2026|Xu ve ark., 2026]]). Bu, bir sistemle modeli arasındaki ilişkiyi öğretmek için bir araçtır — öngörücü bakım, anomali tespiti, beklenenle olan arasındaki açık. Aynı ifade bir **öğrenenin** karşılığı için de kullanılır: bir öğrencinin bilgisinin, davranışının ve yörüngesinin veriden türetilmiş modeli. Bunlar farklı amaçlara hizmet eden farklı nesnelerdir ve ikincisi donanımla değil [[student-modeling|öğrenci modellemesi]] ve [[simulating-students|öğrencileri simüle etme]] ile birlikte anılır. Karıştırmak, bir laboratuvarın ikizinin bir kişiye sadakat açısından denetlendiği saçmalığı üretir.

## Kanıtların gerçekte gösterdikleri

En geniş tablo, 2021 ile 2026 arasında yayımlanmış 470 makale üzerine bir kapsam derlemesinden gelir ([[lizano-sanchez-remote-laboratories-scoping-review-2026|Lizano-Sánchez ve ark., 2026]]). Bulgusu bir öğrenme etkisi değil yapısaldır: araştırma üniversite mühendisliğinde yoğunlaşır, fizik orta hacimde görünür, kimya sürekli bir azınlıkta kalır ve biyoloji neredeyse hiç yoktur; dengesizlik teknolojiyi kimin kurduğu ve sonrasında kimin incelediği konusunda da yinelenir. Yazarların gözlemlediği gibi mühendislik işinin çoğu öğrenci öğrenmesini bir platformun çalıştığının ikincil doğrulaması olarak ele alır. Yalnızca bir azınlık bilimsel akıl yürütmeyi, deneysel yeterliği ya da [[critical-thinking|eleştirel düşünmeyi]] ölçer ve daha azı laboratuvarı tasarlanmış bir öğretim dizisinin içine yerleştirir.

Bir çalışma kipleri doğrudan karşılaştırdığında sonuç kesin olarak söylenmeye değerdir. Ohm yasası üzerine ters-yüz edilmiş bir 9. sınıf fizik ünitesinde, üç mevcut sınıftaki 90 öğrenci YZ destekli bir sanal laboratuvar, YZ’siz aynı sanal laboratuvar ya da fiziksel bir laboratuvar kullanmıştır ([[li-ahmad-ai-virtual-lab-flipped-physics-2026|Li ve Ahmad, 2026]]). Başarı sırasıyla 30 üzerinden 23,45, 20,51 ve 16,57 olmuş; içsel [[cognitive-load-theory|bilişsel yük]] aynı sırada düşerken germane yük yükselmiştir. En zayıf koşul fiziksel laboratuvar olmuştur — bir müfredat komitesini durdurması gereken ve tek bir okuldaki üç sınıfa dayanan bir sonuç.

Benimsemeye en sık karar verdiren karşılaştırma sanal ile fiziksel değil, YZ ile YZ’siz olandır. Bir sanal laboratuvara [[conversational-ai|sohbet ajanı]] eklemek, aynı laboratuvara göre başarıyı ve [[motivation|içsel motivasyonu]] yükseltmiştir ([[li-ahmad-ai-virtual-lab-flipped-physics-2026|Li ve Ahmad, 2026]]); bir [[knowledge-graph|bilgi grafiği]], grafik temelli bir getirme asistanı, pratik katmanları ile sanal simülasyon arasında uyarlanabilir yönlendirme birlikte, değişmemiş bir viroloji modülünden daha iyi teori ve laboratuvar işletimi puanları üretmiştir ([[ai-multifactorial-virology-lab-teaching-2026|Liu ve ark., 2026]]). Simülasyonun kendisini kurmak artık ucuzdur: bir LLM, belirli bir öğretim ihtiyacı için etkileşimli bir fizik simülasyonunu, eskiden özel bir uygulamanın aldığı sürede üretebilir ([[benzion-ai-physics-simulations-virtual-lab|Ben-Zion ve ark., 2025]]).

Bir sonuç coşkuyu tersine çevirir. Bir [[undergraduate-education|lisans]] biyoloji laboratuvarında **sanal öğretim asistanı** olarak sınandığında ChatGPT, öğrencilerin enzim etkinliği alıştırması hakkında ürettiği sorularda insan lisansüstü öğretim asistanlarından daha az doğru ve daha az pedagojik açıdan etkili bulunmuştur ([[chatgpt-virtual-lab-teaching-assistant-biology-2026|Doğru ve Faulconer, 2026]]). Tezgâhın yanındaki bir öğretmen, otomatik olarak tezgâhın yanındaki bir insandan iyileşme değildir.

Açık bir uygulama bu düzenlemeyi somutlaştırır. [[edrys-lite|edrys-Lite]] tarayıcı tabanlı bir uzaktan laboratuvardır: [[teacher-role|öğretmen]] bir dersi `lab.yml` olarak odaları ve istasyonları adlandırarak yazar, öğrenciler bağlantıyla katılır ve bir istasyonu elinde tutan kişi gerçek düzeneği eşler arası bir bağlantı üzerinden odayla paylaşır. Düzenek gerçek kalır; onu yukarıdaki simülasyon literatüründen ayıran da budur.

2026’nın sonunda eklenen YZ katmanı, tartışmanın genellikle birbirine karıştırdığı iki işi ayırır. Bir öğretmen [[agentic-ai|ajanı]] yerel geliştirme sunucusunda çalışır, ders dosyasını ve modülleri düzenler ve canlı dersi okur; böylece hiçbir yere bağlanmamış bir kontrol, bir tahmin değil hiç ulaşmayan bir ileti olarak görünür. Bir [[pedagogical-agent|öğretmen (tutor) ajanı]] oturumun içinde oturur, cevap değil ipucu verir, öğrencilerin hiç görmediği bir görev sayfasını izler ve her soruyu araçsız, yalıtılmış bir süreçte yanıtlar. İkisi de bir çalışma değildir: bu bir proje tanıtımıdır ve kopyalanmaya değer kısmı ayrımdır.

Eksik olan **aktarım** üzerine bir kanıt birikimidir. Neredeyse hiçbir şey uzaktan ya da simüle bir düzenekte edinilen becerinin sonradan fiziksel düzenekle temasında ayakta kalıp kalmadığını ölçmez; bu, platform karşılaştırmasından çok [[transfer-of-learning|öğrenme aktarımı]] ve [[assessment-validity|değerlendirme geçerliği]] için bir sorudur.

## Soruyu sahiplenen disiplinler

Laboratuvar çalışması onu gerektiren derslerde yoğunlaşır ve kavram haritası teknolojiyi değil düzeneği izlemelidir. [[stem-education|STEM eğitimi]] şemsiyedir; [[chemistry-education|kimya]], [[biology-education|biyoloji]] ve [[physics-education|fizik]], titrasyonun, mikropipetin ve devrenin yaşadığı yerlerdir. [[engineering-education|Mühendislik eğitimi]] altyapı araştırmasının çoğunu sağlar — elektronik, robotik, kontrol, imalat ve enerji sistemleri — ve dijital ikiz literatürünün en yoğun olduğu yerdir. Mesleklerde [[medical-education|tıp eğitimi]] ve [[nursing-education|hemşirelik eğitimi]] sorunun kendi sürümünü simüle hastalar ve klinik beceriler üzerinden yürütür; orada bir hata pahalıdır ve yeniden deneme olağandır.

Disiplinler arası asimetri, sunum planlayan herkes için önemlidir: kimya ya da biyoloji için, ya da üniversite öncesi öğrenciler için bir uzaktan laboratuvarın var olduğunu varsayan bir program, literatürün desteklemediği bir şeyi varsaymaktadır.

## Erişim, maliyet ve güvenlik

Uzaktan laboratuvarların en güçlü gerekçesi başarı değil erişimdir. Derlemenin [[equity-in-ai-education|eşitlik]] alt kategorisi kırsal okul projelerini, pan-Afrika altyapı paylaşımını ve engellilik erişimini belgeler ve gerekçe basittir: kurumlar arasında paylaşılan bir düzenek, her sınıftaki donanımdan öğrenci başına daha ucuza gelir. Sanal laboratuvar daha ileri gider, çünkü marjinal koltuk neredeyse bedavadır. Güvenlik de aynı yönü savunur — uzaktan bir düzenek bir öğrenciyi yaralayamaz ve simüle bir düzeneğin kasıtlı olarak tehlikeli biçimde başarısız olmasına izin verilebilir.

Karşı argüman neyin kaybolduğuyla ilgilidir. Düzeneği elle tutmak kalibrasyonu, özeni ve ölçümün bedeli olan fiziksel bir eylem olduğunun kabulünü öğretir ve hiçbir tarayıcı oturumu bunu yeniden üretmez. Dürüst konum, bu düzenlemelerin laboratuvar çalışmasının farklı parçalarının yerine geçtiğidir: uzaktan gerçek ölçüme erişim için, sanal prova, çeşitleme ve yinelenebilirlik için, fiziksel ise deneyin zanaatı için.

## Bağlantılar

Sanal ve uzaktan laboratuvarlar, bir yanında gerçek düzenek olan özel bir durum olarak [[simulation|simülasyonun]] içinde ve arayüz uzamsal hale geldiğinde [[virtual-and-augmented-reality|sanal ve artırılmış gerçekliğin]] içinde yer alır. [[experiential-learning|Deneyimsel öğrenme]] için bir sunum yoludurlar ve etraflarındaki öğretim dizisi için [[learning-design|öğrenme tasarımına]] bağlıdırlar. Öğrenenlerin dijital ikizleri [[student-modeling|öğrenci modellemesine]] ve [[simulating-students|öğrencileri simüle etmeye]] bağlanır; düzenek ikizleri buraya bağlanır. [[accessibility|Erişilebilirlik]] ve maliyet benimseme gerekçesini sürükler ve [[generative-ai|üretken YZ]] ile [[llm|LLM]]ler en yeni katmandır: öğretmen, üretici ve zaman zaman inceleme nesnesi.

## Uygulama için çıkarımlar

**Eğitmenler için**

- Düzenlemeyi kurumun barındırabileceğine göre değil, neyin korunması gerektiğine göre seçin. Uzaktan, amacı gerçek ölçüm olan bir derse uyar — kalibrasyon, yerine oturmayan bir okuma, kötü davranan bir örnek; sanal ise prova, çeşitleme ve tekrara uyar; aynı koşu yüz kez bedelsiz yinelenebilir.
- Sanal laboratuvarı daha aşağı seçenek saymak yerine pilotlayın. Bu literatürdeki tek doğrudan karşılaştırmada 9. sınıf sanal laboratuvarı başarıda fizikseli geride bırakmış (30 üzerinden 23,45’e karşı 16,57) ve içsel bilişsel yükü düşürmüştür — tek bir okulda üç mevcut sınıfta; bu, değiştirmek için değil sınamak için bir nedendir.
- YZ’yi simülasyondan ayrı bir satın alma olarak ele alın. Aynı sanal laboratuvara sohbet ajanı eklemek başarıyı ve içsel motivasyonu yükseltmiştir; bir biyoloji laboratuvarına ChatGPT asistanı eklemek ise öğrencilerin yanında duran insan lisansüstü öğretim asistanlarından daha az doğru ve daha az pedagojik açıdan etkili bulduğu bir öğretmen üretmiştir.
- Dersi laboratuvarın etrafında tasarlayın, tersini değil. Kapsam derlemesinin yakınması, platform işlevinin ölçülürken çevresindeki dizinin incelenmemesidir; bir simülasyonu laboratuvar dersine çeviren şey o dizidir.

**Müfredat ve program tasarımcıları için**

- Kapsama sözü vermeden önce ikamenin bedelini dürüstçe hesaplayın. Uzaktan düzenekler mühendislikte yoğun, fizikte orta, kimyada sürekli bir azınlık ve biyolojide neredeyse yoktur; üniversite öncesi sunum, araştırmaya egemen olan üniversite vakasından daha zayıftır.
- Tezgâhla birlikte neyi bıraktığınızı söyleyin. Simüle bir düzenek prosedürü prova eder ama zanaatı değil: bulaşma, yerine oturmayan bir okuma ve bir şeyi kırmanın bedeli gerçek olanı elle tutarak öğrenilir ve ikamenin düşürdüğü şey tam olarak bunlardır.
- Paylaşılan düzeneği marjinal koltuğa göre bütçeleyin. Kurumlar arasında paylaşılan bir düzenek her sınıftaki donanımdan öğrenci başına daha ucuza gelir ve sanal bir koltuk neredeyse hiçbir şeye mal olmaz; ikisinin birini benimsemek için güçlü gerekçenin başarı değil erişim olmasının nedeni budur.

**Geliştiriciler için**

- Platformunuzun ne üzerinde doğrulandığını bildirin: platform işlevi mi, bir laboratuvar işletimi puanı mı, yoksa bilimsel akıl yürütme mi. Derlemenin yakınması, birincinin rutin olarak üçüncü gibi bildirilmesidir.
- İkizin kanıtını bir sonraki öğretim eylemine bağlayın. 145 dijital ikiz birimi üzerine derleme, sistemlerin çoğunu bu eşleşmenin alt ucunda bulmuştur; bu da ikizi öğretime girdi olmaktan çok bir gösterge panosu olarak bırakır.
- “İkiz” sözcüğünü düzenek için saklayın. Bir öğrencinin bilgisinin modeli [[student-modeling|öğrenci modellemesine]] aittir; ona dijital ikiz demek, bir kişiye karşı sadakat denetimini davet eder.

## Yaygın yanlış anlamalar

- **“Uzaktan ve sanal laboratuvarlar aynı müdahaledir, biri gerçek donanımlı.”** Değiller: biri ölçümü, bulaşmayı ve başarısızlığı korur, diğeri yinelenebilirliği ve erişimi.
- **“Uzaktan laboratuvarlar elle yapılandan daha kötüdür, yani bir uzlaşmadır.”** Tek doğrudan karşılaştırma sanal laboratuvarın başarıda ve bilişsel yükte fizikseli geride bıraktığını bulmuştur. Bu tek bir çalışmadır ama daha aşağı olmanın kanıtı değildir.
- **“Dijital ikiz, adı daha güzel bir öğrenci modelidir.”** Bir düzeneğin ikizi donanım durumlarını aynalar; bir öğrenenin ikizi bilgiyi ve davranışı modeller. Ortak olan bir metafordur, yöntem değil.
- **“Simülasyon sadıksa öğrenme de gelir.”** Sadakat yapıtın bir özelliğidir. Öğrenme, öğrenciden onunla ne yapmasının istendiğine bağlıdır; derlemenin merkezi boşluğunun pedagojik olmasının, teknik olmamasının nedeni budur.
- **“Laboratuvardaki YZ her zaman bir asistandır.”** Bazen bekçidir — yüz tanıma, uzaktan deneyi hangi öğrencinin yaptığını doğrular — bazen de deneyin konusunun kendisidir.
