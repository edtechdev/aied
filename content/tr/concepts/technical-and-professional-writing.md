---
title: "Teknik ve Profesyonel Yazma"
created: "2026-12-12T17:35:40-05:00"
updated: "2026-12-26T02:59:36-05:00"
type: concept
foundations: [ai-literacy]
pedagogy: [scaffolding]
assessment: [ai-feedback-quality, academic-integrity]
discipline: [engineering education, writing education]
level: [higher ed]
audience: [instructors, curriculum designers]
confidence: high
translation_of: concepts/technical-and-professional-writing
source_updated: "2026-12-15T17:05:00-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-12"
    agent: hermes-agent
connected_concepts: [writing-education, engineering-education, assessment, feedback, academic-integrity, ai-literacy, scaffolding, prompt-engineering, generative-ai]
connected_articles: [student-chatgpt-engineering-report-2024, uses-misuses-ai-writing-engineering-reports-2024, chatgpt-technical-writing-chemeng-lab-2025, student-adoption-genai-technical-communication-2025, adoption-genai-engineering-education-2025, ai-resilient-communication-udl-2026, genai-writing-framework-technical-comm-2025, dialogic-science-communication-llm-2026, chatgpt-software-documentation-audience-2025]
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> **Teknik ve profesyonel yazma** — bir uygulayıcının işinde yazdığı metinler: laboratuvar raporları, muhtıralar, öneriler, talimatlar ve şartnameler; bir sistem hakkında doğruluk ve adı belirli bir okur için [[usability-research|kullanılabilirlik]] üzerinden yargılanır. [[generative-ai|Üretken YZ]], bu işin dışsal bir nesne gerektirmeyen kısmını — bağlayıcı düzyazı, yapı ve ton — kapsar; ölçülmüş bir değeri doğrulamayı ya da bir göstergeyi okumayı gerektiren kısmının hiçbirini kapsamaz.

## Dikkate Alınması Gereken Sorular

- Bir laboratuvar raporu iyi okunuyor ama kaynakları yanlışsa notun hangi parçaları değişmelidir?
- Bir öğrenci temiz bir muhtıra üretebiliyor ama tarif ettiği süreci açıklayamıyorsa ders neyi belgelendirmiştir?
- Dersinizdeki hangi tür uzlaşımlarını bir model hiçbir şey bilmeden karşılayabilir, hangileri sistemi bilmeyi gerektirir?
- Teknik bir derste YZ’ye izin vermek öğrencilerin ne kadar yazdığını mı değiştirir, yoksa yalnızca yazının ne kadar cilalı göründüğünü mü?
- Raporları dört yıl boyunca YZ ile cilalanmış bir mezun hakkında bir işveren ne varsayardı?

## Giriş

Teknik ve profesyonel yazma, bir uygulayıcının işinde yazdığı metinlerdir: laboratuvar raporları, tasarım belgeleri, muhtıralar, öneriler, talimatlar, şartnameler ve bulguları uzman olmayanlara taşıyan bilim iletişimi. Denemeden farkı, okurun varsaymaya hakkı olan şeydedir. Bir deneme argüman ve anlatım üzerinden yargılanır; teknik bir belge ise bir sistem hakkında doğru olup olmadığı, adı belirli bir okur tarafından kullanılabilir olup olmadığı ve o okurun zaten taşıdığı uzlaşımlara uyup uymadığı üzerinden.

Bu fark [[generative-ai|üretken YZ]] için önemlidir, çünkü model tam olarak teknik yazmanın dışsal nesne gerektirmeyen kısmında güçlü, gerektiren kısmında zayıftır. Bir istek metninden bağlayıcı düzyazı, bölüm yapısı, ton ve tür uzlaşımları üretebilir. Ölçülmüş bir değeri doğrulayamaz, çözümlenen bir atıf icat edemez ya da göstergeyi okuyamaz. Aşağıdaki çalışmaların ölçtüğü şey bu iki yetenek arasındaki boşluktur ve boşluk, coşkunun ima ettiğinden dar, paniğin ima ettiğinden geniştir.

Mühendislik ve profesyonel iletişim kanıtı buradadır; YZ’nin yazma öğretimine ne yaptığına dair genel durum [[writing-education|yazma eğitimi]] sayfasındadır; disiplin bağlamı [[engineering-education|mühendislik eğitimi]] sayfasındadır; ortaya çıkardığı değerlendirme soruları [[assessment|değerlendirme]] ve [[academic-integrity|akademik dürüstlük]] sayfalarına aittir.

## Kanıtların gösterdikleri

**İzin verilen bir araç daha kısa ve daha temiz raporlar üretti.** [[student-chatgpt-engineering-report-2024|Manteufel ve Karimi (2024)]], ChatGPT var olmadan önceki 2022 baharındaki termodinamik raporlarını, açıklamanın zorunlu ve kullanımın serbest olduğu 2024 baharıyla karşılaştırmıştır. Sonraki sınıf 140 sayfada 31 rapor teslim etmiştir; önceki sınıf 169 sayfada 28 rapor ve 88.389 sözcük teslim etmiştir; geç teslimler, eksik raporlar ve dilbilgisi sorunları azalmıştır. Dışsal kaynak gerektirmeyen bölümler 5 üzerinden 3,96 ve üzerinde puanlanmıştır. Kaynakça bölümü 2,65 puanla nötrin altında kalan tek bölümdür ve sözcük dağarcığı “comprehensive” sözcüğüne kaymıştır: bu sözcük 2 kullanımdan 76’ya, “crucial” ise 18’den 93’e çıkmıştır.

**Eğitmenler üslubu görebildi, yazarlığı göremedi.** [[uses-misuses-ai-writing-engineering-reports-2024|Manteufel, Hood, Crom ve Karimi (2024)]], aynı dersin ChatGPT’nin sürdürülebilir enerji raporunda serbest olduğu 2023 baharı sürümünü anlatır. Öğretim üyeleri düzyazıyı YZ’siz dönemlerden daha iyi bulmuştur; cümleler daha uzun, paragraflar daha sıkıdır. Tek tanı araçları sözcüksel olmuştur: hiçbir öğrencinin yüksek sesle söylemeyeceği ifadeler. Makale kayıt sayısı, rapor sayısı ve puanlama protokolü bildirmez ve andığı %3 benzerlik oranı, aracın var olmadığı 2022 baharında yapılmış bir teslime aittir.

**İsteğe bağlı kullanım sınıfı modele göre değil istek metni kalitesine göre böldü.** [[chatgpt-technical-writing-chemeng-lab-2025|Das (2025)]], 24 öğrencili son sınıf kimya mühendisliği dersinde iki laboratuvar raporu boyunca ChatGPT’yi isteğe bağlı kılmıştır. Sınıfın üçte biri ilk raporda, daha büyük bir bölümü farmakokinetik model içeren ikinci raporda kullanmış; %8’i beyan etmemiştir. A notlarının dörtte üçü yardımsız yazan öğrencilere gitmiş ve bağımsız yazan hiçbir öğrenci B’nin altına düşmemiştir. Farklar modelde değil, istek metninin belirginliğinde ve öğrencinin alan hâkimiyetinde görünmüştür: %70 ücretsiz ChatGPT, %15 ücretli sürüm ve %15 Gemini kullanmıştır.

**Benimseme güveni geride bıraktı.** [[adoption-genai-engineering-education-2025|Ovi, Fierro ve Smith (2025)]], Colorado School of Mines’ta tüm öğrenci kitlesini iki kez anketlemiştir: Mayıs 2023’te 601, Eylül 2024’te 862 öğrenci. Hiç kullanmama %30,8’den %17,9’a düşmüş ve ikinci dalgada %45,1 haftalık ya da günlük kullanıcıdır. Baskın kullanımlar üretken değil yorumlayıcı olmuştur: bir konuyu açıklama %62,3, aramanın yerine geçme %55,7, hata ayıklama %48,4; buna karşılık kod taslaklaştırma %26,5 ve ilk taslağı üretme %20. YZ’nin müfredata entegre edilmesine destek %91,9’a ulaşırken %73 yanlış bilgiyi endişe olarak adlandırmıştır.

**Bir ders öğrencilerin aracı nasıl kullandığını değiştirdi, kullanıp kullanmadığını değil.** [[student-adoption-genai-technical-communication-2025|Lai ve Karrobi (2025)]], Boston Üniversitesi’nde laboratuvar temelli bir ölçüm dersindeki 88 öğrenciyi, [[prompt-engineering|istek metni yazma]] üzerine bir ders ve atölye çevresinde eşleştirilmiş ders öncesi ve sonrası anketle izlemiştir. Beşte biri aracı daha önce hiç denememiştir. Sonunda yaklaşık %40 hiç yazma amaçlı kullanım bildirmezken sık kullanım da yükselmiş, yani dağılım kutuplaşmıştır. Ayakta kalan kullanımlar yüzeysel olanlardır — düzenleme, 28 anma ve fikir üretme, 27 — arama motoru kullanımı ise 15’ten 3’e çökmüştür.

**Neyin devredilebileceğine politikayı değil ödev karar verdi.** [[ai-resilient-communication-udl-2026|Cavanaugh (2026)]], teknik ve profesyonel iletişim dersini üç adım etrafında kurmuştur: herhangi bir YZ maruziyetinden önce insan taslağı, aynı görevin düzenlenmemiş YZ taslağı, ardından yapılandırılmış bir karşılaştırma. Dışa dönük bir basın bülteni için %20 YZ sürümünü, %48 kendi sürümünü ve %32 bir melezini yeğlemiştir. Öğrencinin kendi ekibine yazdığı iç muhtırada hiç kimse YZ sürümünü yeğlememiş, %68 kendi sürümünü ve %32 melezini seçmiştir. Aynı araç, aynı ders ve okur ilişkisel hale geldiğinde farklı bir hüküm.

**Uygulayıcılar otomasyon sınırını görev türünde değil yargıda çiziyor.** [[genai-writing-framework-technical-comm-2025|Getto, Kelley ve Vance (2026)]] soruyu bir prosedüre çevirir: belgeleme görevini envanterle, dört tanı sorusundan geçir, sonra onu bir modelin sahiplenebileceği ezber iş ile sahiplenemeyeceği uzman yargısı arasındaki bir sınıra yerleştir. Uygunluk tabloları belgelemeyi altı puanlık ölçekte dörde, araştırmayı beşe ve öğretimi altıya koyar; bu ölçülmüş değil uygulayıcı yargısıdır. Çerçevenin değeri sınırı bir istek metni yazılmadan önce açık kılmasıdır ve sınırı, makalede hiçbir şeyin sınırın tutup tutmadığını sınamamasıdır.

**Ölçülebilir kazanç monoloğu değil diyaloğu eğitmede.** [[dialogic-science-communication-llm-2026|Yacobson, Baram-Tsabari ve Amir (2026)]], bir modelin muhatap rolünü oynadığı bir bilim iletişimi dersi kurmuş ve 37 katılımcı soru-cevap alışverişleri yapmıştır. Uzman değerlendirmesindeki performans üç puanlık ölçekte 0,20’den 0,30’a; kişilerarası uyum 0,18’den 0,33’e; perspektif alma ve dinleme 0,09’dan 0,25’e; içerik 0,42’den 0,49’a yükselmiştir. Dürüstlük ve alçakgönüllülük 0,11’den 0,13’e çıkarak yerinde saymıştır. Bu, işbirlikçi bir ortağın öngördüğü örüntüdür: istekli bir muhatabın ödüllendirebileceği boyutlar iyileşir, meydan okunmayı gerektiren boyut iyileşmez.

**Bir belgeyi adı belirli bir okura uyarlamak modelin iyi yaptığı şeydir ve bedeli basitleştirmedir.** [[chatgpt-software-documentation-audience-2025|Bala, Sahling, Haase ve Mendling (2025)]], üç [[open-source|açık kaynak]] belge setini ChatGPT-4 ile yeniden yazmıştır: bir kez yöneticiler, bir kez geliştiriciler için; ardından 25 uygulayıcıya üç sürümü de puanlatmıştır. Yöneticilere uyarlanmış metin yöneticiler için çok daha iyi puanlanmıştır — beş puanlık bir maddede Amazon özgün sürümü için 2,75’e karşı 4,75 — ve teknik okurlar için belirgin biçimde daha kötüdür; istek metninin istediği de budur. Geliştiricilere uyarlanmış sürümler üç belgenin ikisinde teknik okurlar için özgün sürümle eşit ya da üstünde puanlanmıştır, yani makalenin geliştirici uyarlamasının kısmen başarısız olduğu iddiası tablosunun gösterdiği şey değildir. Okunabilirlik indeksleri iki uyarlamayı hiç ayırmaz ve anketteki olgusal hata soruları hiç bildirilmemiştir.

## Türün, aracın neyi taşıyabileceğine neden karar verdiği

Birlikte okunduğunda bu çalışmalar modelin yeterliğini kesin olarak konumlandırır. Bir türün uzlaşımlarını ve iddialar arasındaki bağ dokusunu elinde tutar. Belgenin hakkında olduğu nesneyi elinde tutmaz. Bir termodinamik raporunun yöntemi anlatan bölümlerde temizlenip kaynak gösteren bölümünde kötüleşmesinin ve etkinin ölçütün en çok ağırlık verdiği düzyazıda görünmesinin nedeni budur.

Mekanizma ölçüttür. Teknik rapor [[rubrics|ölçütleri]] düzenlemeyi, açıklığı, bütünlüğü ve biçimi ödüllendirir — bir modelin en ucuza sağladığı dört şey. Doğruluğu ve kanıta dayanmayı ödüllendirir; model bunları sağlayamaz ve ölçekte puanlamak daha zordur. Eğitmenler görünür katmanı notlandırdığında daha iyi görünür düzyazı daha iyi iş olarak okunur ve not, arkasındaki mühendisliğin kanıtı olmaktan çıkar. Manteufel’in kaynakça için verdiği 2,65 puan, bir ölçütün modelin dokunamadığı katmana gerçekten ulaştığında ne olduğunun örneğidir.

Cavanaugh’nun sonucu ikinci yarıyı ekler: devredilebilirlik aracın değil başarı ölçütünün bir özelliğidir. Bir basın bülteni, bir modelin binlerce kez gördüğü uzlaşımlara göre yargılanır, bu yüzden YZ taslağı rekabetçidir. Kendi ekibinize yazdığınız bir muhtıra bir ilişkiye ve duruma bağlı bir yargıya göre yargılanır, bu yüzden aynı taslak rekabetçi değildir. Bundan çıkan öğretim hamlesi, yalnızca biçimsel değil ilişkisel ya da kanıtsal ölçütler yazmak ve ardından öğrencilerin hangi ölçütlerinin devredilmeye dayandığını ayırt edip edemediğini sınamaktır.

Belirsizlik kanıtın tasarımındadır. Bu dokuz çalışmanın altısı kontrol grubu olmayan tek ders ya da tek kuruluş vakasıdır, biri tek bir kurumda yinelenen kesit çalışmasıdır, biri hiç değerlendirmesi olmayan bir çerçevedir ve biri 25 uygulayıcının puanladığı bir belge deneyidir. Hiçbiri koşullar arasında kör puanlanmış rapor kalitesi bildirmez. Literatürün desteklediği en güçlü iddia kazanç ve kayıpların nereye düştüğüne dairdir, büyüklüklerine değil.

## Uygulama için çıkarımlar

- **Laboratuvar eğitmenleri.** Rapor ölçütünde kaynaklara, belirsizliğe ve veri yorumuna biçimden daha çok ağırlık verin. YZ’nin dolduramadığı bölümler bunlardır ve notu yeniden kanıt haline getiren şey bu ağırlığı yükseltmektir.
- **Ders koordinatörleri.** Cavanaugh’nun yaptığı gibi YZ maruziyetinden önce insan taslağı isteyin ve karşılaştırmayı toplayın. Öğrencilerin hangi kararların kendilerine ait olduğunu ayırt edip edemediğini [[reflection|yansıma]] gösterir.
- **Program yöneticileri.** Müfredatınızın hangi türleri sektöre gönderdiğini denetleyin. İşverenlerin okuduğu metinler muhtıralar, talimatlar ve şartnamelerdir ve YZ taslaklarının en yetersiz kaldığı türler bunlardır.
- **Yazma merkezi ve [[feedback|geri bildirim]] personeli.** Taslaktan önce istek metnini isteyin. Das’ın sınıfında güçlü kullanıcıları zayıflardan ayıran şey, model seçiminden çok istek metninin belirginliği olmuştur.

## Kanıtların zayıf olduğu yerler

Burada hiçbir çalışma rapor kalitesini kör puanlamamış ve hiçbiri öğrencileri profesyonel uygulamaya kadar izlememiştir. [[self-report-measures|Benimseme anketleri]] öğrencilerin ne yaptıklarını söylediklerini ölçer, belgelerinin ne gösterdiğini değil. Retorik tarafı taşıyacak profesyonel iletişim literatürü — okur kuramı, teknik düzenleme, talimat tasarımı — alanın dergilerinde anılır ama buraya alınmamıştır.

## Yaygın yanlış anlamalar

**“Rapor iyi okunuyorsa öğrenci materyali öğrenmiştir.”** Kanıt bu iki şeyi ayırır. Kanıt gerektirmeyen bir bölümdeki temiz düzyazı, bir modelin ürettiği en ucuz şeydir.

**“YZ teknik yazmada yardımcı olamaz çünkü olguları yanlış anlatıyor.”** Olgu taşımayan katmanda — bir raporun sözcük sayısının çoğu — belirgin biçimde yardımcı olur. Sorun da budur, teselli değil.

**“Aracı yasaklamak eski kanıtı geri getirir.”** Öğrenciler aracı başka yerlerde kullanmış olarak geliyor. İşleyen hamle, aracın karşılayamayacağı ölçütler tasarlamak ve bunları sınamaktır.

**“[[ai-detection|Algılama]] bunu çözecek.”** Bu çalışmaların hiçbiri sözcük dağarcığının ötesinde güvenilir bir sinyal bulmamıştır ve biri, o sinyalin bile öğrencinin kendi konuşmasından bir tabana ihtiyaç duyduğunu bulmuştur.
