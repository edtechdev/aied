---
title: "Tarih Eğitimi"
created: "2026-12-26T02:59:36-05:00"
updated: "2026-12-26T02:59:36-05:00"
type: concept
foundations: [critical-thinking, ai-literacy, theories-and-frameworks]
pedagogy: [inquiry-based-learning, critical-pedagogy, reflection, scaffolding, empathy]
technology: [generative-ai, llm, multimodal, ai-avatars-and-synthetic-instructors, simulation]
ethics: [bias-mitigation, equity-in-ai-education, culturally-relevant-pedagogy]
discipline: [history education]
level: [secondary, higher ed]
audience: [instructors, curriculum designers, researchers]
confidence: medium
contributors: [editor]
connected_concepts: [humanities-education, social-sciences-education, discipline-specific-aied, critical-thinking, ai-literacy, critical-ai-literacy, inquiry-based-learning, critical-pedagogy, culturally-relevant-pedagogy, assessment, academic-integrity, teacher-role, student-ai-interaction, hallucination-risk, bias-mitigation, equity-in-ai-education, global-south, generative-ai, llm, multimodal, ai-avatars-and-synthetic-instructors, simulation]
connected_articles: [bertram-ai-history-education-cahist-2021, chen-ai-literacy-historical-inquiry-2026, dumancic-tool-to-method-ai-literacy-history-2026, paternalistic-filter-llm-history-education, rahmiyati-metacognitive-reflection-ai-history-learning-2026, moylan-history-teacher-identity-genai-2026, ammerer-ai-image-generators-historical-thinking-2026, leask-nally-ai-holocaust-testimony-museum-educators-2026, mierwald-hoins-history-teaching-genai-germany-2026, donnelly-shaw-holocaust-ai-testimony-2026, boadu-genai-ghana-history-sankofa-2026, evers-enochs-hammer-genai-historical-literacy-2026, jiang-ai-history-education-china-evidence-map-2026]
translation_of: concepts/history-education
source_updated: "2026-12-24T07:10:00-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-26"
    agent: hermes-agent
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> **Tarih eğitimi** — öğrencilerin kanıtlardan, kaynaklardan ve birbiriyle yarışan yorumlardan geçmiş hakkında akıl yürütmeyi öğrendiği okul dersi. [[generative-ai|Üretici YZ]] burada önemlidir; çünkü akıcı tarihsel düzyazı ve ikna edici tarihsel görseller artık ucuza üretilebiliyor, buna karşılık [[hallucination-risk|halüsinasyon]], klişe ve eksik kaynak kökeni yaygın.

## Dikkate Alınması Gereken Sorular

- Bir model bir olay hakkında akla yatkın bir anlatı yazabiliyorsa, tarih öğrencileri neye göre değerlendirilmeli — anlatıya göre mi, yoksa onun ardındaki kaynak kullanımı, bağlamsallaştırma ve yargıya göre mi?
- YZ tarafından üretilen görseller, tanıklıklar ve tarihsel kişilikler, öğrenciler onları geçmişe açılan pencereler değil, sorgulanacak kanıtlar olarak görsün diye nasıl çerçevelenmeli?
- Hangi YZ okuryazarlığı uygulamaları tarihsel sorgulamaya özgüdür, hangileri genel istem (prompt) becerileridir?
- Öğrencilerin yorumlama yetkesini korumasını isteyen öğretmenler bir sohbet botundan neyi saklamalıdır?
- Bir müze veya sınıf YZ tanıklığı kullandığında, hayatta kalanın ya da tarihsel figürün söylediği görünen şeyi kimin seçimleri şekillendirir?

## Giriş

Tarih eğitimi öğrencilere yalnızca ne olduğunu değil, bunu nasıl bildiğimizi de sorar. Öğrenciler iddiaların kaynağını bulmayı, onları zaman ve mekân içinde bağlamsallaştırmayı, anlatıları başka kanıtlarla karşılaştırarak doğrulamayı ve eksik ve çelişkili materyalleri yorumlamayı öğrenir. Bu uygulamaları öğretmek de değerlendirmek de zordur. İstendiğinde akıcı bir yanıt üreten bir araçla bunları kısa yoldan geçmek de kolaydır.

2022'den bu yana üretici YZ, birkaç tür tarihsel eseri ucuza üretmeyi mümkün kıldı: denemeler, zaman çizelgeleri, birincil kaynak tarzı görseller, etkileşimli tanıklıklar ve tarihsel figürler gibi konuşan sohbet botları. Burada toplanan kanıtlar yakın tarihli ve düzensizdir. Küçük sınıf çalışmaları, öğretmen görüşmeleri, müze çalışmaları, model denetimleri ve ince bir kanıt temelinin gözden geçirmesinden oluşur. Birlikte ele alındığında çalışmalar, temel sorunun YZ'nin tarihsel yazımı taklit edip edemeyeceği olmadığını gösteriyor. Sorun, öğrencilerin ve öğretmenlerin tarihi bir disiplin kılan kanıt çalışmasını koruyup korumadığıdır.

Alan [[humanities-education|beşeri bilimler eğitiminin]] içinde yer alır ama [[social-sciences-education|sosyal bilimler eğitimiyle]] soruları paylaşır: kimin tarihi temsil ediliyor, kanıt nasıl tartılıyor ve savunulabilir bir yorum nedir? [[discipline-specific-aied|Disipline özgü YZ eğitimi]] önemlidir; çünkü genel istemler ve genel YZ okuryazarlığı denetim listeleri, öğrencilere tarihte iyi bir kaynağın, gerekçelendirilmiş bir çıkarımın ya da eksik bir bakış açısının nasıl göründüğünü söylemez.

## Üretilmiş tarih kendinden emin biçimde yanlış olduğunda

[[ammerer-ai-image-generators-historical-thinking-2026|Ammerer (2026)]] altı görsel üreticiyi 1.024 görsel üzerinde test etti ve tutarlı bir örüntü buldu. Görseller dönemin atmosferini aktarıyor ama nadiren gerçek bir olaya ya da kişiye gönderme yapıyordu. Doğu ve Batı Almanya'yı karşılaştırmaları istendiğinde görsellerin çoğu ayırt edilebilir bir fark göstermedi. Kahramanlar klasik ya da ortaçağ kıyafetiyle geliyordu ve figürlerin %95'i Beyaz ya da Avrupalı olarak kodlanmıştı. Yalnızca istemleri otomatik olarak yeniden yazan bir model tanınabilir olaylar ve açık karşıtlıklar üretti; o da Batı klişelerini yeniden üretti.

[[boadu-genai-ghana-history-sankofa-2026|Boadu ve ark. (2026)]], Gana'nın bağımsızlık tarihi konusunda ChatGPT, Claude ve Gemini'yi onaylı iki Gana ders kitabıyla karşılaştırdı. Üç platform da temel tarihleri ve aktörleri biliyordu; ancak her biri kendine özgü hatalar ekledi: yanlış tarihlenmiş bir boykot, uydurulmuş olaylar, doğrulanmamış bir asker sayısı ve yanlış atıflar. Üçü de ayrıca kadınları, pazar esnafını ve sendikaları kıyıya iten seçkincilik merkezli bir anlatı anlattı. Yazarlar çıktıları, geçmişe dönüp onu ileri taşıma üzerine bir Akan felsefesi olan Sankofa üzerinden değerlendirdi. Sonuçlarına göre [[culturally-relevant-pedagogy|kültürel olarak ilgili]] tarih öğretimi ders kitaplarını sözlü tarih ve yerli kaynaklarla desteklemelidir.

[[evers-enochs-hammer-genai-historical-literacy-2026|Evers ve ark. (2026)]] aynı zayıflığı bir yönteme dönüştürdü. Üç varsayımsal senaryoda özel bir GPT eksik kaynak kökenli ünite planları üretti, ChatGPT ünlü bir D-Day fotoğrafını kaynağını belirtmeden yeniden oluşturdu ve Anne Frank'ı canlandıran bir sohbet botu kronolojiyi ve tonu bozdu. Tepkileri reddetmek değil, disiplinli bir sorgulamadır: öğrenciler YZ çıktısını bir kaynak olarak okumalı, neyin eksik olduğunu sormalı ve onu doğrulamalıdır. Yazarlar duruşlarını, zanaata yeterince önem vermek yani makineyi sınamak olarak özetliyor.

Önyargı, bir modelin kime ne söyleyeceği üzerinden de işler. [[paternalistic-filter-llm-history-education|Popovici ve ark. (2026)]], 1989 Romanya Devrimi üzerine tarih öğretmeni rolündeki dört LLM'den gelen 1.800 yanıtı denetledi. Modeller, marjinalleştirilmiş öğrenci personaları için yanıtları farklı biçimde reddetti ya da yumuşattı; yazarlar bu örüntüye paternalist filtre adını veriyor. Onlara göre güvenlik davranışı bile, sistemler toplam zarar yerine farklı muamele açısından test edilmedikçe [[bias-mitigation|önyargıyı]] ve [[equity-in-ai-education|epistemik eşitsizliği]] yeniden üretebilir.

## Öğretmenlerin amaçları ve uygulamaları

[[moylan-history-teacher-identity-genai-2026|Moylan (2026)]], ChatGPT'nin piyasaya çıkışından aylar sonra Britanya Kolumbiyası'nda beş tarih öğretmeniyle görüşme yaptı. Öğretmenler bir eğitim boşluğu betimlemedi. Tarihi neden öğrettikleriyle bir hesaplaşmayı betimlediler. Biri tarihsel düşünmeyi YZ çıktısını yargılamak için aktarılabilir bir beceri olarak ele aldı; bir diğeri yargının insani ilişkisini savundu; başkaları öğrencilerin şirket iktidarına karşı kapasitelerini geliştirmeyi vurguladı. Hiçbiri tarihin geçersizleştiği sonucuna varmadı. Çoğu üretici YZ'nin işlerinin değerini yükselttiğini düşünüyordu.

[[mierwald-hoins-history-teaching-genai-germany-2026|Mierwald ve Hoins (2026)]], veri korumasına uyumlu schulKI platformunun dört aylık pilot uygulaması sırasında 12 Alman tarih öğretmenini gözlemledi. Öğretmenler GenAI'yi dört uygulamaya yerleştirdi: dersleri ve materyalleri hazırlamak, YZ becerilerini tanıtmak, aracı tarihsel görevlere entegre etmek ve sınıfın teknik taleplerini yönetmek. Kullanımın çoğu müfredata bağlı kaldı; içeriği kapsamak ve kontrolü korumak baştaki kaygılar olmayı sürdürdü. Bazı öğretmenler modeli bir tarihsel içerik kaynağı olarak ele alırken, bazıları öğrencilerden YZ yanıtlarını ders kitaplarıyla karşılaştırmasını istedi. YZ çıktısı üzerine düşünme mevcuttu ama düzensizdi.

Bu çalışmanın kanıt temeli de incedir. [[jiang-ai-history-education-china-evidence-map-2026|Jiang ve ark. (2026)]], Çin tarih eğitimi için 1.063 YZ-eğitim kaydından oluşan bir bibliyografik dışa aktarımı taradı. Depoda doğrudan bir tarih sınıfı çalışması bulamadılar; yalnızca Çin, Hong Kong veya Tayvan ortamı açıkça belirtilen dokuz kayıt ve bunun dışında hedefli bir aramada bir Guangzhou çalışması buldular. Haritaları [[limitations-in-aied-research|araştırma sınırlamaları]] konusunda bir uyarıdır: tarih eğitiminde YZ hakkındaki iddialar sıklıkla sınıf çalışmalarından çok komşu kanıtlara dayanır.

Öğretmenler dersin amaçları üzerinden de çalışır. Moylan'ın katılımcıları [[assessment|değerlendirme]] ve [[academic-integrity|akademik dürüstlük]] konusunda kaygılıydı; ancak bu kaygılar amaç sorularının ardında duruyordu. Mierwald ve Hoins, genel YZ yeterliğinin ve öğrencinin [[ai-literacy|YZ okuryazarlığının]] öğretmenlerin araçla neler yapabileceğini şekillendirdiğini buldu. İki çalışma birlikte, mesleki gelişimin yalnızca araç mekaniğini değil, disiplinin amaçlarını da ele alması gerektiğini göstermektedir.

## Tanıklık ve tarihsel bilinç

İki müze çalışması YZ aracılı Holokost tanıklığını inceler. [[leask-nally-ai-holocaust-testimony-museum-educators-2026|Leask ve Nally (2026)]], Sidney Yahudi Müzesi'nde Dimensions in Testimony platformu hakkında sekiz müze eğitimcisiyle görüşme yaptı; platform, izleyici sorularını kayıtlı hayatta kalan klipleriyle eşleştirmek için doğal dil işlemeyi kullanır. Eğitimciler platformun nasıl kurulduğunu kullanmadan önce öğretti, bir hayatta kalanın biyografisini verdi ve öğrencilere kısa, kronolojik sorular sormalarını öğütledi. Bu çerçeveleme olmadan öğrenciler yüzeysel sorular sordu ve bazen sistemi bir bulmaca gibi ele aldı. Platform, sormanın toplumsal maliyetini düşürebilirdi; ama bir soruyu hangi klibin yanıtlayacağını küratörler seçer.

[[donnelly-shaw-holocaust-ai-testimony-2026|Donnelly ve Shaw (2026)]], aynı müzenin Reverberations sergisini 47 son sınıf tarih öğretmen adayıyla inceledi. Hem YZ hayatta kalan konuşmaları hem de multimedya tiyatrosu, tarihsel önem ve perspektif gibi üsttarihsel kavramlarda en yüksek puanı aldı. Disipliner uygulamalarda en düşük puanı aldılar: hiçbir format ziyaretçilere tarihçilerin kaynakları nasıl bulduğunu, doğruladığını ya da eserleri kanıt olarak nasıl kullandığını göstermedi. Artık ziyaretçinin sorusu, hayatta kalanın söylüyor göründüğü şeyi şekillendiriyor ve bazı ziyaretçiler bu alışverişi rahatsız edici buldu.

İki çalışmanın da dersi şudur: duygusal yakınlık, tarihsel anlayışla aynı şey değildir. YZ tanıklığı güçlü bir [[empathy|empati]] ve kişisel bağlantı duygusu üretebilir; ama açık bir [[scaffolding|iskelelemeye]] ve kurumsal şeffaflığa ihtiyaç duyar. Öğrenciler neyin kaydedildiğini, yanıtların nasıl eşleştirildiğini, küratörün ne seçtiğini ve hangi kanıtın eksik olduğunu öğrenmelidir. Ziyaretten sonra bir [[reflection|yansıtma]], tek başına ziyaretten daha önemlidir.

## Değerlendirme, sorgulama ve YZ okuryazarlığı

Kümedeki en eski çalışma değerlendirme sorununu önceden görür. [[bertram-ai-history-education-cahist-2021|Bertram ve ark. (2021)]], hesaplamalı dilbilimin 962 dokuzuncu sınıf öğrencisinin 9 Ekim 1989'da Leipzig'deki yürüyüşe dair yazılı yanıtlarını puanlayıp puanlayamayacağını sordu. Bir makine öğrenmesi sınıflandırıcısı, içerik bakımından insan puanlayıcılarla önemli ölçüde uyum sağladı; ancak yorumlama gerektiren görevlerde daha zayıftı. Çalışma bir fizibilite vakasıdır, uzman yargısının yerine geçmez. Açık uçlu tarihsel yazmanın ölçekte nasıl değerlendirilebileceğini ve insan altın standardının neden merkezde kaldığını gösterir.

Bir tarih dersinde YZ okuryazarlığı öğretmek maruz kalmaktan fazlasını gerektirir. [[dumancic-tool-to-method-ai-literacy-history-2026|Dumančić ve Stickle (2026)]], 15 üst düzey öğrenciyi 14 haftalık bir Rus tarihi dersinde izledi. Ders, YZ olmadan yazılan bir denemeden, YZ'yi düşünme ortağı olarak rehberli denemeye ve kullanımın isteğe bağlı olduğu bir final denemesine doğru ilerledi. Öğrenciler yorumlamayı kendilerine saklayarak göreve özgü kullanıma yöneldi. Yaklaşık dörtte biri final denemesinde YZ kullanmamayı seçti; yazarlar bunu dirençten çok YZ okuryazarlığının bir göstergesi olarak ele alıyor.

Bir okul vakası da öteki yönden benzer bir sonuca varır. [[chen-ai-literacy-historical-inquiry-2026|Chen, Yan ve Zheng (2026)]], 12 yedinci sınıf öğrencisini Doubao sohbet botu ve öğretmenin sağladığı kaynaklarla Qin hanedanı üzerine altı haftalık bir sorgulama projesinde izledi. Öğrenciler istemleri biçimlendirmek için önceki bilgiyi kullandı, iddiaları ders kitapları ve kaynak alıntılarıyla denetledi ve kimin bakış açılarının eksik olduğunu sordu. Çoğu kendini nihai karar verici olarak betimledi, ama biri modele boyun eğdi. Bu çalışma da yukarıdaki ders gibi, [[student-ai-interaction|öğrenci-YZ etkileşiminin]] en çok görevin öğrencilerden bir yorumu savunmasını gerektirdiğinde önem taşıdığını gösterir.

Yansıtma, pratikte en zayıf halkadır. [[rahmiyati-metacognitive-reflection-ai-history-learning-2026|Rahmiyati ve ark. (2026)]], Endonezya'da tarih eğitimi öğrencilerini anketledi ve öğrenciler ile öğretim elemanlarıyla görüşmeler yaptı. Öğrenciler YZ yanıtlarının güvenilmez olabileceğini bildiklerini söyledi; ancak bildirdikleri uygulama daha zayıftı, özellikle YZ'nin düşünmelerini nasıl etkilediğini düşünmek ve kullanımını açıklamak konusunda. Bazıları kaynakları yeniden okuyup bir görüşü değiştirdi; bazıları ise kâğıt üzerinde yeterli görünen işi açıklayamadı. Yazarlar, [[metacognition|üstbilişsel]] çalışmayı görünür kılmak için ikisi de sınanmamış bir altı adımlı yansıtma döngüsü ve dört düzeyli bir rubrik öneriyor.

Bu çalışmalar genelinde [[critical-ai-literacy|eleştirel YZ okuryazarlığı]], bir denetim listesinden çok yeni bir kaynak türüne uygulanmış tarihsel yöntem gibi görünür. Evers ve ark. SCIM-C'yi YZ çıktısına uyarlar: sınırlı bir yanıtı özetleme, nasıl üretildiğini bağlamsallaştırma, neyin eksik olduğunu çıkarım yapma, sorgulamayı izleme ve iddiaları doğrulama. Boadu ve ark. kimin yok olduğunu ve kimin kaynaklarının sayıldığını sormak için yerli bir felsefe kullanır. Dumančić ve Stickle öğrencilerin istemler ve düzenlemeler üzerine yansıtmasını ister. Her durumda ölçütleri disiplin sağlar ve araç, cevap anahtarı değil, sorgulama nesnesidir.

## Uygulama için çıkarımlar

- **Müfredat tasarımcıları.** YZ okuryazarlığını tarih ünitelerine kaynak kökeni, eksik perspektifler, uydurma atıflar ve bir yanıtın sınırları etrafında yazın. Genel istem eğitimini sonradan iliştirmeyin.
- **Öğretim elemanları.** YZ tarafından üretilen metin, görsel ve tanıklıkları sorgulanacak kaynaklar olarak ele alın. Öğrencilere neyin eksik olduğunu sorun, iddiaları adı belirtilen kaynaklara göre doğrulayın ve düzenlemelerini açıklamalarını isteyin.
- **Değerlendirme tasarımcıları.** Ürünle birlikte süreci de puanlayın: istemler, kaynak denetimleri, notlandırma, karşı kanıt, sözlü savunma ve yansıtma. Akıcı bir deneme tarihsel düşünmenin kanıtı değildir.
- **Öğretmen eğiticileri ve öğretim gelişimi uzmanları.** YZ'yi ne zaman kullanmamak gerektiği de dahil olmak üzere disipline özgü denemeyi modelleyin. Öğretmenlere bir aracı benimsemeden önce tarihin amacını dile getirmeleri için zaman tanıyın.
- **Kurumsal liderler.** Erişimi ve teknik desteği finanse edin, açık açıklama ve doğrulama kuralları koyun ve farklı reddetme ile önyargıyı nötr özellikler değil, denetlenecek kusurlar olarak ele alın.

## Yaygın yanlış anlamalar

**"YZ tarih yazabildiğinde tarihsel düşünme geçersizleşir."** Moylan'ın çalışmasındaki öğretmenler bunun tersini gördü: üretici YZ'nin gelişi tarihsel düşünmeyi daha az değil, daha değerli kıldı. Boadu ve ark. ile Ammerer'deki model denetimleri, akıcı çıktının neden hâlâ disipliner yargıya ihtiyaç duyduğunu gösteriyor.

**"İkna edici bir YZ görseli ya da hayatta kalan, geçmişin kanıtıdır."** Ammerer'in görselleri göndergesiz atmosfer üretti ve her iki müze çalışması da YZ tanıklığının kaynak bulma ve doğrulamadan çok duygusal ve üsttarihsel yanıtlarda daha yüksek puan aldığını buldu.

**"YZ okuryazarlığı genel bir istem becerisidir."** Sınıf çalışmaları YZ okuryazarlığını kaynak denetimi, perspektif alma ve kanıt üzerine yansıtma yoluyla tarihe uyarlar. Bir denetim listesi, bir öğrenciye hangi kaynağın eksik olduğunu ya da bir çıkarımın gerekçeli olup olmadığını gösteremez.

**"Öğretmenler uygulamalarını değiştirmeden YZ'yi benimseyebilir."** Mierwald ve Hoins, GenAI'nin hazırlık ve kapsama için mevcut rutinlere girdiğini, aynı zamanda yeni teknik iş ve yargı için yeni talepler yarattığını buldu. Benimseme, tarih öğretme pratiğinde bir değişimdir, bir eklenti değil.
