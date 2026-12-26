---
title: Bilişsel Psikoloji
created: "2026-10-14T21:34:00-04:00"
updated: "2026-12-26T02:59:36-05:00"
type: concept
pedagogy: [cognitive-psychology, learning-theories, metacognition]
technology: [generative-ai, intelligent-tutoring, knowledge-tracing]
confidence: high
translation_of: concepts/cognitive-psychology
source_updated: "2026-12-15T07:57:47-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
contributors: [editor]
ai_assist:
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-14"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-21"
    agent: hermes-agent
connected_concepts: [sensor-and-gaze-analytics, student-engagement, behaviorism, constructivist, learning-theories, metacognition, cognitive-offloading, knowledge-tracing, cognitive-diagnosis, student-modeling, intelligent-tutoring, adaptive-learning, personalized-learning, item-response-theory, developmental-psychology, longitudinal-research, distributed-cognition, icap-framework, transfer-of-learning, self-regulated-learning, ai-education, learning-sciences, retrieval-spacing-interleaving]
connected_articles: [bodonhelyi-automatic-mind-wandering-detection-benchmark-2027, decreasing-digital-distraction-college-online-learning-2026, horowitz-kraus-children-chatgpt-cognitive-control-2026, savvy-student-attention-video-learning, sim-ai-summary-memory-distortion-2026, cognitive-shift-ai-education, cogtax-cognitive-taxonomy, educlaw-bench-pedagogical-llm-agents-2026, nie-personavlm-long-term-personalization-2026, ai-cognitive-partner-co-regulation-learning, ensemble-cognition-philosophy-ai-education, fang-human-ai-collaboration-patterns-instructional-design-2026, crediting-assisted-work-inflates-mastery-2026]
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> **Bilişsel psikoloji / bilişselcilik** — öğrenmeyi, yalnızca gözlemlenebilir davranış üzerinden değil, içsel zihinsel süreçler — dikkat, algı, hafıza, muhakeme ve üst biliş (metabiliş) — üzerinden açıklayan kuramlar ailesi. [[ai-education|Eğitimde YZ]] alanında, bilişselci varsayımlar alanın en kendine özgü katkılarının temelini oluşturur: öğrenenin bilgisini modelleyen [[intelligent-tutoring|akıllı özel öğretim]]leri; bir öğrenenin ne bildiğini izleyen [[knowledge-tracing|bilgi i̇zleme]] ve [[cognitive-diagnosis|bilişsel tanılama]]; hata tanılamasına dayalı [[feedback|geri bildirim]] tasarımları; ve tüm [[student-modeling|öğrenen modelleme ve uyarlanabilir öğretim]] ailesi. Bilişselcilik, [[behaviorism|davranışçılık]] (öğrenmenin davranışsal değişim olarak görüldüğü yaklaşım) ile [[constructivist|yapılandırmacılık]] (öğrenmenin etkin anlam yaratımı olarak görüldüğü yaklaşım) arasında orta zeminde duran bir duruştur ve erken dönem YZE (AIED)’yi canlandıran zihnin bilgisayar metaforuna en yakından bağlı olan teorik mercektir.

## Düşünülmesi Gereken Sorular

- “Öğrenme” denince aklınıza birinin *yaptığı* şeyde mi yoksa *bildiği ve hatırlayabildiği* şeyde mi bir değişim geliyor? Bu ayrım, bir YZ ders aracının gerçekten işe yarayıp yaramadığına ilişkin yargınızı nasıl değiştirebilir?
- YZ ders sistemi, zihni hafıza sınırları olan bir bilgi işleme sistemi olarak ele alan bir “bilgisayar metaforu” üzerine kuruludur. Bu metaforun nerede güçlü hissettirdiğini ve insanların nasıl öğrendiğine dair neyi gözden kaçırabileceğini düşünüyorsunuz?
- Bir YZ aracı bir görevi zahmetsiz gösteriyor: sonraki adımı açıklıyor, sürtünmeyi azaltıyor ve öğrenen aracı kullanırken harika performans sergiliyor. Bu, başarılı bir [[teacher-role|öğretim]] olarak sayılır mı? Öğrenenin bunu artık aracı kullanmadan yapıp yapamayacağını nasıl bilebilirdiniz?
- [[cognitive-load-theory|Bilişsel Yük Kuramı]], içsel, dışsal ve faydalı yükü birbirinden ayırır. Bir YZ asistanı tasarlıyor olsaydınız, hangi yük türünü bilinçli olarak azaltmaya çalışır, hangisini kaldırmamaya özen gösterirdiniz?
- Bir öğrenen, hafızasını ve muhakemesini bir YZ’ye devredebileceğini biliyorsa, bu ne zaman akıllıca bir strateji ve ne zaman öğrenmeyi sessizce engelleyen bir kısayoldur? Farkı belirleyen nedir?
- Bilişselcilik, bilginin bileşenlere ayrılıp zaman içinde izlenebileceğini varsayar. Bir öğrenenin anlayışını izlenebilir bilgi bileşenleri kümesine indirgediğimizde neyi kaybedebiliriz?

## Giriş

Bilişsel psikoloji, öğrenmeyi gözlemlenebilir davranışta bir değişim olarak değil, içsel zihinsel temsillerde — hafızada tutulan kavramlar, şemalar ve yordamlarda — bir değişim olarak ele alan [[learning-theories|öğrenme kuramı]] geleneğidir. Bilgi işleme sözlüğü (dikkat, kodlama, geri çağırma, sınırlı çalışma belleği) hem öğrenme güçlüğüne ilişkin tanılayıcı dili hem de [[intelligent-tutoring|akıllı özel öğretim]] ile [[knowledge-tracing|bilgi i̇zleme]] arkasındaki mimariyi sağlamıştır: öğrenenin içsel durumunu çıkarıma dayalı olarak belirleyen ve buna uyum sağlayan sistemler. Bilişsel psikoloji, bu bilgi tabanı boyunca [[metacognition|metabiliş]], [[desirable-difficulties|i̇stenen zorluklar]] ve [[self-regulated-learning|öz düzenlemeli öğrenme]] için başvuru çerçevesi olmaya devam etmektedir.

[[seeing-cognitive-representations-eeg-reconstruction|Su ve ark. (2026)]], bilim videoları sırasında öğrenenlerin EEG’sinden görüntüleri yeniden oluşturdu ve temsil sadakatinin test performansını izlediğini buldu (regresyon katsayısı 0,8481, R² = 0,79); bu, içsel temsilin bir ölçüsünün kodlamayı işaret edebildiğine dair doğrudan kanıttır.

## Temel fikirler

- **Öğrenme, içsel zihinsel temsillerde bir değişimdir.** Bilişselcilik, öğrenmenin bellekte bilgi edinimini, depolanmasını ve yeniden düzenlenmesini — kavramlar, şemalar ve yordamlar — yalnızca gözlemlenebilir yanıtta bir değişimden farklı olarak içerdiğini savunur. Önemli olan öğrenenin *bildiği ve hatırlayabildiği* şeydir, yaptığı şey değil.
- **Bilgi işleme (bilgisayar) metaforu.** Zihin, kapasiteleri ve darboğazları olan bir bilgi işleme sistemi olarak ele alınır — gizli yeteneğin [[item-response-theory|ölçümü]], çalışma belleği sınırları, kodlama ve geri çağırma — bu da tam olarak YZ ders sistemini (öğrenen bilişini modelleyen ve ona uyum sağlayan bir bilgisayar programı) doğal bir uyum haline getiren modeldir.
- **Dikkat ve hafıza sınırlıdır.** Çalışma belleğinin kapasitesi sınırlıdır; kalıcı öğrenme, tekrar, detaylandırma ve [[retrieval-spacing-interleaving|geri çağırma pratiği]] yoluyla uzun süreli belleğe kodlanmayı gerektirir. Bu durum bilişselciliği, [[research-methods-aied|YZ-eğitim araştırmaları]] ile, [[cognitive-offloading|bilişsel yükü dışarı aktarma]] (hafıza/işlemeyi dış araçlara devretme) üzerine çalışmalarla ve YZ’nin geri çağırmayı ile pratiği atladığı durumlarda ortaya çıkan “performans–öğrenme uyumsuzluğu” ile bağlantılı kılar.
- **Üst biliş, bilişi düzenler.** [[metacognition|metabiliş]] — kendi düşüncesini izleme ve denetleme — belirgin biçimde bilişselci bir yapıdır ve öğrenenlerin YZ’ye ne zaman güveneceğine ilişkin kalibrasyonlarının neden öğrenme için önemli olduğunu açıklar (bkz. [[cognitive-offloading|Bilişsel yükü dışarı aktarma]] ve [[self-regulated-learning|öz düzenlemeli öğrenme]]).
- **Bilgi ayrıştırılabilir ve izlenebilirdir.** Bilişselci YZE, öğrenenin bilgisinin bileşenler olarak temsil edilip zaman içinde izlenebileceğini varsayar — bu, [[knowledge-tracing|bilgi i̇zleme]], [[cognitive-diagnosis|bilişsel tanılama]] ve [[item-response-theory|madde tepki kuramı]]nın temelidir. İzlenebilirlik aynı zamanda bir puanlama kuralıdır. Aynı ASSISTments olay dizileri üzerinde dört [[knowledge-tracing|bilgi izleme]] güncelleme kuralı çalıştırılır: destekli her tamamlamayı puanlamak, öğrenci-beceri çiftlerinin %93,9’unu ustalaşılmış ilan etti; destekli satırlar başarısız ilk denemeler olarak okunduğunda bu oran %72,8 oldu. Hoşgörülü kuralın erken ilan ettiği çiftler sonradan 0,709 desteksiz doğruluğa ulaştı; kuralların anlaştığı yerlerde bu oran 0,857’ydi ([[crediting-assisted-work-inflates-mastery-2026|Srivastava, 2026]]). Model yalnızca kanıt kuralının saymasına izin verdiği şeyi izler.

## Bilişselcilik ve eğitimde YZ

### YZE’nin bilişselci soyağacı

Bilişselcilik, eğitimde YZ’nin var olmasından sorumlu olan muhtemelen en etkili kuramdır. Erken dönem bilişsel ders sistemleri (örneğin Anderson’ın ACT-R temelli sistemleri), öğrenmenin üretim kuralları olarak modellenebileceği ve bir sistemin öğrenenin hangi kuralları öğrendiğini izleyebileceği varsayımını [[embodied-learning|somutlaştırmıştır]]. Bu, alanı hâlâ tanımlayan kurumsal mimariyi üretmiştir: bir alan modeli, öğrenenin bilgi durumunu izleyen bir [[student-modeling|öğrenen modeli]] ve öğretime uyum sağlayan bir [[pedagogy|pedagojik]] model — hepsi bilişselci kökenlidir. Modern [[knowledge-tracing|bilgi i̇zleme]] (Bayesian, derin öğrenme ve IRT temelli) ve [[cognitive-diagnosis|bilişsel tanılama]] bu geleneği sürdürmektedir. Aynı varsayım, bilgi tabanında [[student-modeling|Öğrenen Modelleme ve Uyarlanabilir Öğretim]] çatısı altında gruplandırılan [[intelligent-tutoring|akıllı özel öğretim]], [[adaptive-learning|uyarlanabilir öğrenme]] ve [[personalized-learning|kişiselleştirilmiş öğrenme]]yi de beslemektedir.

### Bilişsel yük ve öğretimin tasarımı

Bilişsel Yük Kuramı (BYK), [[learning-design|öğretim tasarımında]] en yaygın uygulanan bilişselci çerçevedir: içsel yükü (görev karmaşıklığı), dışsal yükü (sunum sürtünmesi) ve faydalı yükü (şema oluşturma çabası) birbirinden ayırır. İyi tasarlanmış bir YZ, dışsal yükü azaltırken faydalı işlemeyi korumalıdır; kötü entegre edilmiş YZ üçünü birden azaltır ve öğrenmeyi boş bırakarak yalnızca tamamlanmış görevler bırakır. BYK’nın çalışma belleği çerçevesi, [[cognitive-offloading|bilişsel yükü dışarı aktarma]] tartışmalarında da merkezidir — YZ’nin zararlı dışsal yükü azaltıp azaltmadığı, yoksa öğrenmeyi üreten faydalı işlemeyi kısa devre yaptırıp yaptırmadığı sorusu.

Yük, harcanan miktarı değil çabanın nasıl örgütlendiğini izledi: Üretken YZ ile ders planı tasarlayan 67 öğretmen adayı arasında daha yüksek kaliteli grup, bildirilen çabada farklılaşmadı (2,85’e karşı 3,26) ama daha düşük zihinsel talep (3,09’a karşı 4,03) ve hayal kırıklığı (2,12’ye karşı 3,82) bildirdi ([[fang-human-ai-collaboration-patterns-instructional-design-2026|Fang ve ark. (2026)]]).

Mayer’ın Multimedya Öğrenmesinin Bilişsel Kuramı (CTML), aynı çalışma belleği varsayımlarını materyallerin kendisine uygular ve önermeleri olağanüstü biçimde somuttur: öğrenciler, yalnızca sözcüklerden ziyade sözcükler ve görüntüler birlikte sunulduğunda; ilgisiz materyal çıkarıldığında; ders, tek bir kesintisiz bütün olarak değil bölümlere ayrılıp kullanıcı hızında ilerlediğinde; karşılıklı sözcükler ve görüntüler birbirine yakın ve aynı anda göründüğünde; ve anlatım, resmi veya makine tarafından üretilmiş bir dilden ziyade konuşma dilinde ve samimi bir insan sesiyle yapıldığında daha iyi sonuç alır.

### Dikkat: sürekli ölçülür, nadiren tanımlanır

Bilişselcilik dikkati temel süreçlerinden biri saymış, sonra terimi gevşek bırakmıştır; eğitimde YZ literatürü de bu gevşekliği sürdürmüştür. Buradaki çalışmalarda terim üç farklı şeyi adlandırır: bakışın nereye gittiğini, zihnin görevde kalıp kalmadığını ve görevin ne kadar denetim çabası çektiğini. Her birinin kendi ölçüsü vardır ve bunları birbirine karıştırmak, doğruluk rakamlarının makaleler arasında kötü dolaşmasının nedenidir.

Zihin gezinmesi tespiti bu gevşekliğin maliyetini gösterir. Bodonhelyi ve arkadaşları 60 çalışmayı gözden geçirmiş, ardından 14 veri kümesini kişiden bağımsız tek bir protokolle yeniden çalıştırmıştır: ortalama AUC, bildirilen %87,6’dan model görülmemiş öğrenenler üzerinde sınandığında %59,1’e düşmüştür ([[bodonhelyi-automatic-mind-wandering-detection-benchmark-2027|Bodonhelyi ve ark., 2027]]). Her modalite şansın üzerinde kalmış ve hiçbiri şansı fazla aşmamıştır; sınıflarda [[sensor-and-gaze-analytics|dikkati algılamanın]] dürüst son teknoloji durumu budur.

Dikkat aynı zamanda YZ kullanımının bozduğu iddia edilen bir sonuçtur ve kanıt mekanizmaya göre ayrılır. 530 [[higher-ed|üniversite öğrencisi]] arasında dijital dikkat dağınıklığının daha düşük olduğu stratejiler öz düzenleme stratejileriydi — hedef belirleme, ortamı yapılandırma, zaman yönetimi — irade gücü değil ([[decreasing-digital-distraction-college-online-learning-2026|Shi ve ark., 2026]]). Altı-yedi yaşlarında on üç çocuk ve on altı yetişkin, bir tarayıcıda ChatGPT ile aynı beş dakikalık konuşmayı yürütmüştür; yetişkinler frontal-parietal (F(1,27) = 8,77, P = 0,006) ve belirginlik ağlarında (F(1,27) = 5,65, P = 0,025) daha güçlü ağ içi bağlantı göstermiş, çocuklar göstermemiştir ([[horowitz-kraus-children-chatgpt-cognitive-control-2026|Horowitz-Kraus ve ark., 2026]]). Bu, tek bir görevdeki küçük bir gelişimsel farktır, dikkat süreleri hakkında bir hüküm değildir.

Uygulama açısından ayrım önemlidir: “dikkat” bildiren bir araç genellikle bakışı ya da görev dışı bir sınıflandırıcıyı bildirmektedir ve hiçbiri öğrenenin katıldığı ya da öğrendiği iddiasını meşrulaştırmaz. Sonuç tarafı için [[student-engagement|öğrenci katılımı]] sayfasına bakın.

### Bilişselcilik ve davranışçılık ile yapılandırmacılık karşısında

- **[[behaviorism|davranışçılık]] karşısında:** Davranışçılık, öğrenmeyi pekiştirme ve tekrar yoluyla gözlemlenebilir davranışsal değişim olarak açıklar; bilişselcilik, içsel temsiller ve izlenebilir zihinsel durumlar üzerinde ısrar eder. YZ uygulamaları sık sık “isimde yapılandırmacı, uygulamada davranışçı” bir uyumsuzluk gösterir; ancak bilişselci tasarımlar (öğrenen modelleme, bilgi izleme), saf davranışçı tekrar-ve-geri bildirimden farklıdır, çünkü bunlar *öğrenenin çıkarımsal bilgisini temsil eder ve ona uyum sağlar*, yalnızca yanıtları pekiştirmekle yetinmez.
- **[[constructivist|Yapılandırmacılık]] karşısında:** Yapılandırmacılık, [[learners|öğrenenler]] deneyim yoluyla etkin biçimde anlam inşa ettiğini savunur; bilişselcilik ise (genellikle önceden yapılandırılmış) bilgi ve becerinin doğru kodlanmasını vurgular. YZE’nin bilişselci soyağacı (yapılandırılmış alanlar, açık bilgi bileşenleri) bazen yapılandırmacılar tarafından aşırı davranışçı veya aşırı aktarımcı olarak eleştirilir; bilişselcilik ise, bilgiyi temsil etmenin ve izlemenin, gerçekten uyarlanabilir öğretimi mümkün kılan şey olduğunu savunarak karşı çıkar.
- **[[learning-sciences|Öğrenme bilimleri]] karşısında:** Bilişselcilik, bu alanın tasarımda kullandığı mekanizmaları — çalışma belleği, kodlama, geri çağırma, ayrıştırılabilir bilgi bileşenleri — sağlar; ancak kendisi tasarıma yönelik değildir. Öğrenmenin nasıl gerçekleştiğini açıklar; öğrenme bilimleri ise bunun gerçekleştiği ortamların nasıl inşa edileceğini sorar ve bu tasarımları ampirik sınamaya tabi tutar.

### YZ çağı gerilimi: bilişselciliğin sınırı baskı altında

[[generative-ai|Üretken YZ]] bilişselciliği hem genişletir hem zorlar. Bilgi temsillerini daha güçlü hale getirerek ([[knowledge-tracing|bilgi i̇zleme]] yoluyla izlenebilen ve [[student-modeling|öğrenen modellemesi]] yoluyla uyarlanabilen bilgi motorları olarak LLM’ler) genişletir. Bilişin “nerede” olduğunu karmaşıklaştırarak zorlar: YZ muhakeme, hafıza ve hatta üst bilişe benzer işlevleri üstlendiğinde, öğrenmenin bireyin zihnindeki içsel işlem olduğuna dair bilişselci varsayım sarsılır — [[distributed-cognition|dağıtık biliş]], [[ai-cognitive-partner-co-regulation-learning|ortak düzenleme]] ve insan-ötesi çerçeveler, bilişin insan ve yapay sistemler arasında dağılabileceğini savunur. Yine de bilişselci soru, alanın merkezi sorusu olmaya devam eder: *öğrenen bilgiyi içselleştirir mi, yoksa bilgiyi araç mı tutar?* Bu, bilişsel yükü dışarı aktarma ve performans–öğrenme uyumsuzluğu sorusunun en saf halidir.

2026 tarihli bir deney, bu sınırın hafıza tarafına somut bir başarısızlık kipi verir. Yanıltıcı bir YZ özeti okuyan 328 yetişkinin yalnızca %44,8’i daha sonra bir video ayrıntısını doğru tanımladı; tutarlı bir özet okuyanlarda bu oran %83,6’ydı. YZ ya da insan etiketi bir fark yaratmadı ve YZ’ye kendiliğinden bildirilen [[trust|güven]] de öyle ([[sim-ai-summary-memory-distortion-2026|Sim, Eiger ve Kohno, 2026]]). Bu, sınıf öğrenmesinden çok kaynak hafızasıdır, ancak akıcı bir özet öğrenenin kaynak kaydının üzerine yazabilir; bu da çalışma ve değerlendirme için önemlidir.

## Uygulama için çıkarımlar

1. **Yalnızca performansa değil, içselleştirmeye yönelik tasarlayın.** Bilişselci YZE, öğrencinin bilgiyi *aracı kullanmadan* hatırlayıp uygulayıp uygulayamadığı üzerinden değerlendirilmelidir — destekli performans üzerinden değil. Bu, [[ai-misuse-learning-harm|performans–öğrenme uyumsuzluğu]] ve desteklenmemiş [[transfer-of-learning|aktarım]]ı ölçme gerekçesidir.
2. **Öğrenciyi temsil edin, yalnızca yanıt vermeyin.** Sistemin, akıcı ama körü körüne yanıt vermek yerine çıkarımsal bilgiye uyum sağlaması için YZ diyaloğuna yapılandırılmış [[student-modeling|öğrenen modellemesi]] ve [[knowledge-tracing|bilgi i̇zleme]] bağlayın.([[educlaw-bench-pedagogical-llm-agents-2026|Lee, 2026]])
3. **Çalışma belleği sınırlarına saygı gösterin.** YZ kullanıcı deneyimine Bilişsel Yük Kuramı’nı uygulayın: tüm bilişsel talebi en aza indirmek yerine, dışsal yükü (sürtünme, aşırı yüklenmiş arayüzler) azaltırken faydalı işlemeyi ([[desirable-difficulties|verimli mücadele]], geri çağırma pratiği) koruyun.
4. **Üst bilişi kalibre edin.** Öğrenenlerin ne zaman yük dışarı aktaracağını seçmesini [[metacognition|metabiliş]] yönettiğinden, kalibrasyon öğretimi (birinin yardımsız gerçekten neler yapabileceğini bilmek), aşırı güven karşısında bilişselci bir yanıttır (bkz. [[cognitive-offloading|Bilişsel yükü dışarı aktarma]]).

Gelişim ayrı bir sorudur: bu mekanizmalar sabit olarak ele alınırken, [[developmental-psychology|gelişim psikolojisi]] bunların yaşla nasıl değiştiğini ve bunun yaşa göre belirlenmiş YZ kullanımı için ne anlama geldiğini sorar.

## Yaygın yanlış anlamalar

- **“Zihinsel temsiller gözlemlenemez, dolayısıyla öğrenmeye dair bilişsel iddialar varsayımdır.”** Bilim videoları sırasında öğrenenlerin **EEG**’sinden görüntüleri yeniden oluşturmak, **temsil sadakatinin test performansını izlediğini** buldu (regresyon katsayısı **0,8481, R² = 0,79**). İçsel temsilin bilişselci öncülü ölçülebilirdir ve ölçüm sonucu öngördü.
- **“Yüksek bir R², temsilin öğrenmeyi açıkladığı anlamına gelir.”** R² = 0,79, aynı materyalde sadakat ile performans arasında güçlü bir ilişkidir. Sadakati yükseltmenin performansı yükselttiğini, yani müdahale iddiasını ortaya koymaz.
- **“Bilgi bileşenleri elverişli bir modelleme kurgusudur.”** Ayrıştırılabilirlik, [[knowledge-tracing|bilgi i̇zleme]] ve [[cognitive-diagnosis|bilişsel tanılama]] yöntemlerini mümkün kılan şeydir ve bu yöntemler varsayım geçerli olduğu ölçüde çalışır. Onu bir kurgu olarak ele almak, yöntemlerin kullanılabilir tahminler üretmesinin nedenini çöpe atar; olgu olarak ele almak ise uyarlanmış bir modelin bir zihin hakkında söylediklerini abartır.
