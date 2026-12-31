---
title: "Eğitimde Yapay Zeka Araştırma Literatüründeki Kayda Değer Boşluklar Nelerdir?"
created: "2026-10-14T21:30:00-04:00"
updated: "2026-12-26T02:59:36-05:00"
connected_faqs: [reporting-interpreting-aied-research, evaluating-ai-interventions-methods, equity-ethics-pedagogical-safety-research, future-directions-aied]
weight: 45
type: faq
audience: [researchers, instructors]
foundations: [limitations-in-aied-research]
technology: [learning-analytics]
assessment: [learning-gains]
ethics: [equity-in-ai-education, differential-effects-across-learner-groups]
research_method: [literature review]
level: [higher ed]
page_kind: [evaluation]
methods: [ai-ed-evaluation, research-methods-aied]
translation_of: faqs/research-gaps-aied
source_updated: "2026-12-22T08:30:00-05:00"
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

Bir hibe başvurusunun son tarihine sekiz gün kaldı ve arka plan bölümü için bu alanın henüz neyi bilmediğine dair tek bir cümle gerekiyor. Ya da bir meslektaşınız bir kurula, 18 ortaokulu kapsayan iki yıllık bir deneye atıf yaparak YZ destekli özel dersin başarıyı artırdığını söyledi ve o çalışmanın neyi taşıyabileceğini söylemek zorunda olan kişi sizsiniz. Ya da bir tez sorusu seçiyorsunuz ve her sürümü sanki daha önce yapılmış gibi görünüyor.

Önemli olan boşluklar güç, özgüllük ve uygulanabilirlikle ilgilidir. YZ eğitsel görevleri yerine getirebilir; açık sorular, belirli bir tasarımın kalıcı bir fayda üretip üretmediği, kimin için ürettiği, hangi mekanizma üzerinden ürettiği ve hangi koşullar altında ürettiğidir. Bu ayrım masanızdaki iki şeyi belirler: sırada neyi çalışacağınızı ve bu arada neyi iddia etmeyi bırakacağınızı. [[limitations-in-aied-research|YZED Kanıt Tabanının Sınırlılıkları]] bu sayfanın arkasındaki katalogdur. [[intelligent-tutoring|akıllı özel ders sistemleri]], öngörücü [[learning-analytics|analitik]], [[generative-ai|üretken YZ]] ve otonom ajanlar hakkındaki kanıtlar da birbirinin yerine geçmez; YZ'yi öğrenmeyi desteklemek için kullanmaya dair araştırma, insanlara YZ'yi öğretmeye dair araştırmadan farklıdır; bunu [[ai-education|Eğitimde YZ]] genel bakışı açıklar.

## Kısa özet

**1.** YZ'yi müfredatı, alıştırmayı ve desteği sabit tutan güçlü bir YZ dışı alternatifle karşılaştırın ve YZ'nin ne eklediğini söyleyin.

**2.** Gecikmeli ve desteksiz performansı ölçün ve destekli performansın bir öğrenme kazanımı olmadığını belirtin.

**3.** Paketin hangi bileşeninin işi yaptığını ve hangi mekanizmayı iddia ettiğinizi raporlayın.

**4.** Her otomatik puanı ve benzetimli öğrenciyi, geliştirme örnekleminizin dışındaki öğrenciler de dahil olmak üzere gerçek öğrencilere karşı doğrulayın.

**5.** Popülasyon sınırını belirtin, çünkü birleştirilmiş bir ortalama bir hakkaniyet sorusunu yanıtlamaz.

**6.** Düzenlemeyi, başka biri yeniden kurabilecek kadar iyi betimleyin.

## YZ'yi yalıtan bir karşılaştırma seçin

Titiz sınıf deneyleri var, yani "randomize denemelere ihtiyacımız var" artık boşluğu adlandırmıyor. Daha keskin soru, YZ bileşeninin ek alıştırmanın, daha iyi materyallerin, zamanında geri bildirimin veya daha fazla öğretim desteğinin ötesinde değer katıp katmadığıdır.

[[one-click-away-khanmigo-two-year-school-experiment-2026|One Click Away]], 18 ortaokulda mütevazı başarı kazanımları bildiriyor ve bunun yanında özel ders aracıyla sınırlı ölçüde anlamlı etkileşim görülüyor; yazarlar, kazanımların YZ olmadan yapılandırılmış alıştırmadan elde edilenlere benzediğini not ediyor. Bu, uygulanmış bir pakete dair kanıttır ve içindeki YZ'nin ne eklediğini yalıtamaz.

Alttaki sorun ampirik olduğu kadar kavramsaldır. "ChatGPT" bir yöntemi değil, bir aracı adlandırır. [[weidlich-chatgpt-effect-search-cause-2025|Weidlich ve ark. (2025)]] YZ eğitiminde 19 ChatGPT karşılaştırmasını denetledi: bunlardan yalnızca 4'ü (%21) çoğaltılabilir bir uygulama, işlevselleştirilmiş bir kontrol ve geçerli bir öğrenme ölçüsünün üçünü birden belirtiyordu (%74 iyi tanımlanmış uygulama, %42 iyi tanımlanmış kontrol, %53 öğrenme çıktısı). Yeni YZ, yeni etkinlikler, geri bildirim veya arayüz tasarımıyla birlikte geldiğinde ortam ve yöntem karışır ve hiçbir etki YZ'ye ait olmaz.

Neyin bunu çözeceği: müfredatın, alıştırma olanaklarının ve desteğin olabildiğince sabit tutulduğu, gerçekçi YZ dışı alternatiflere karşı karşılaştırmalar; ayrıca kurum, eğitmen, konu ve model genelinde bağımsız yinelemeler. Yöntemler burada farklı soruları yanıtlar. [[qualitative-research|Nitel]] ve [[design-based-research|tasarım temelli]] çalışmalar uygulamayı açıklar; iyi tasarlanmış deneyler ise nedensel iddiaları taşır; bunu [[research-methods-aied|Etkililik Araştırma Yöntemleri]] ortaya koyar.

## Öğrenmeyi araç gittikten sonra ölçün

YZ kullanırken iyileşen çalışma, desteğin sona ermesinden sonra varlığını sürdüren bir öğrenmenin kanıtı değildir. [[learning-gains|Öğrenme Kazanımları]] ve [[cognitive-offloading|Bilişsel Yük Boşaltma]] sentezleri destekli performans, kalıcı bilgi, bağımsız akıl yürütme ve aktarım arasında aynı çizgiyi çizmeye devam ediyor.

[[making-ai-tutoring-productive-mastery-math-2026|Making AI Tutoring Productive]], 6.000'i aşkın ortaokul öğrencisiyle yapılan randomize bir deneyde ölçüm sorununu gösteriyor. Üst üste üç doğru kuralı, platformun tanımladığı başarıyı artırdı ama tek başına bir hafta sonra saptanabilir öğrenme kazanımları üretmedi. En güçlü gecikmeli test kanıtı, YZ ustalık iş akışının içine yerleştiğinde ve alıştırılmış materyale odaklandığında ortaya çıktı.

Kalan boşluk yetenek yörüngeleriyle ilgilidir ve tek bir ek son test bunu kapatmaz. Kimse aylar boyunca kalıcılığı, görevler arası aktarımı, destek çekildikten sonraki performansı veya öğrencilerin ne bildiklerini yargılamadaki isabetini ortaya koymadı; alan ayrıca bir beceriyi edinememeyi, hâlihazırda kurulmuş bir becerinin bozulmasından ayırmadı. Boşaltma araştırmasının hâlâ, devretmenin bu yörüngeleri ne zaman desteklediğini ve onları kuran alıştırmanın yerini ne zaman aldığını göstermesi gerekiyor.

## Paketin hangi bölümünün işi yaptığını bulun

"YZ destekli öğrenme" genellikle birkaç değişikliği bir arada paketler: yeni geri bildirim, ek yansıtma, akran tartışması, farklı görev sıraları, değişmiş değerlendirme teşvikleri. Başarılı bir paket, hangi bileşenlerin gerekli olduğunu size söylemez.

[[genai-feedback-design-multisite-experiment|İnsan merkezli GenAI geri bildirim tasarımı]] bu soruda gerçek bir ilerlemedir. 1.176 birinci sınıf lisans öğrencisi arasında yansıtıcı ve hibrit tasarımlar, gecikmeli ve YZ'siz aktarımda doğrudan [[ai-feedback-quality|YZ geri bildirimi]] tasarımından daha iyi performans gösterdi. Hibrit koşul [[self-assessment|öz değerlendirmeyi]], [[peer-assessment|akran geri bildirimi]] ve YZ eleştirisini birleştiriyordu. Bu, geri bildirimin nasıl düzenlendiğini ve kullanıldığını, öğrencilerin geri bildirime hiç erişip erişmediğinden ayırır.

Hâlâ açık olan: ilk bağımsız denemelerin katkısı ve zamanlaması, kendi kendine açıklama, akran katkısı, düzeltici geri bildirim, ipuçları ve desteğin aşamalı olarak kaldırılması; ve bunların her birinin [[prior-knowledge|önceki bilgi]] ve görev zorluğuyla nasıl etkileştiği.

Kuram boşluğu bunun yanında ilerliyor. Bir [[learning-theories|öğrenme kuramı]] adlandırmak, onu test etmek değildir. Bir çalışmanın, belirli bir sistem davranışına bağlı kuramsal bir öngörüye ve ölçülebilir bir öğrenme sürecine ihtiyacı vardır; istatistiksel aracılık bu açıklamaya katkı sağlar ama nedensel bir mekanizma kurmaz. [[theory-development-aied|Eğitimde YZ Kuramı Geliştirme]] ve [[scaffolding|i̇skeleleme]] tartışmayı daha ileri taşır.

## Yorumlamadan önce ölçüsü doğrulayın

Bu yazında katılım, [[critical-thinking|eleştirel düşünme]], YZ okuryazarlığı ve [[personalized-learning|kişiselleştirme]] gibi yapılar tutarsız biçimde ölçülüyor. Öz bildirimler algıları betimler; gösterilmiş yeterliğin yerini tutamazlar. Teknik doğruluk, uzman değerlendirmeli çıktı kalitesi ve öğrenci öğrenmesi üç farklı değerlendirme hedefidir. [[educational-measurement|Eğitsel Ölçme]] ve [[ai-ed-evaluation|YZED Değerlendirmesi]] bu ayrımları temel kabul eder.

Bir boşluk ölçüm sorununun içinde yer alır: başka YZ sistemlerini değerlendirmek için kullanılan [[ai-technologies|YZ sistemleri]]. [[llm-student-simulation-misconception-faithfulness|Öğrencileri Simüle Etmek mi, Yaltakçı Problem Çözme mi?]] çalışmasında [[simulating-students|benzetimli öğrenciler]], düzeltici geri bildirim gerçeği yanlış anlamaya hitap etsin ya da etmesin, verilen [[misconceptions|YZ hakkında yanlış kanılar]] çoğu zaman terk ediyordu; böylece yanıtları etkisiz bir öğretimi başarılı gösterebiliyordu. Hedefli eğitim, çalışmanın sadakat ölçüsünü iyileştirdi ve o ölçüdeki iyileşme, insan öğrenmesine karşı doğrulama değildir.

Eksik olan, tüm değerlendirme zincirinin doğrulanmasıdır: model davranışından [[pedagogy|pedagojik]] yargıya, öğrenci tepkisinden eğitsel çıktıya kadar, geliştirme sırasında kullanılmayan öğrenciler ve ortamlarda. İnsan yargısı da aynı incelemeye ihtiyaç duyar, çünkü değerlendiriciler arasındaki uyum, doğru yapının ölçüldüğünün kanıtı değildir.

## Bir değerlendirmenin hâlâ neyi belgelendirebileceğine karar verin

YZ birbiriyle bağlantılı iki değerlendirme sorunu yaratır: değerlendirilen işin üretilmesine yardım eder ve o işin nasıl puanlandığını etkileyebilir.

Bilgi tabanının [[ai-agents-complete-lms-assessment-validity-2026|YZ ajanlarının değerlendirilen LMS görevlerini tamamlamasına dair çalışması]], canlı bir lisans dersinde gezinip değerlendirilen etkinlikleri bitiren ajanları belgeliyor. Bu, öğrencilerin ürettiği kanıtlara dair varsayımlara meydan okuyan bir yeteneği gösterir. Böyle bir kullanımın ne kadar yaygın olduğunu ortaya koymaz ve eşzamansız değerlendirmeyi bir kategori olarak geçersiz kılmaz.

Araştırma sorusu, hangi tasarımların öğrenci hakkında savunulabilir sonuçları hâlâ desteklediğidir. [[eportfolio|Portfolyolar]], yansıtmalar, aşamalı teslimler ve etkinlik günlükleri, yazarlığı veya anlamayı kurdukları varsayılmak yerine kanıt olarak doğrulanmalıdır. Çalışmalar, erişilebilirliği, iş yükünü, mahremiyeti ve [[anxiety-and-stress|öğrenci kaygısını]] hesaba katarak kanıt bileşimlerini bağımsız olarak gözlenen yeterliğe karşı test etmelidir. Ayrıntıyı [[assessment-validity|Değerlendirme Geçerliliği]] tutar.

[[automated-assessment|otomatik puanlama]] için [[llms-do-not-grade-essays-like-humans-2026|LLM'ler Denemeleri İnsanlar Gibi Notlandırmıyor]], hazır modeller ile insan değerlendiriciler arasında sistematik anlaşmazlık bildiriyor. Bulgular yapılandırmaya özgüdür ve iç tutarlılığın neden bir geçerlik iddiasını taşıyamayacağını gösterir.

[[human-capability-test-learning-outcomes-ai-2026|YZ Çağında Öğrenme Çıktıları için İnsan Yeteneği Testi]], öğrencilerin bağımsız olarak ne yapması gerektiğini, YZ ile neyi başarabileceğini ve neyi doğrulayıp savunması gerektiğini ayrı ayrı değerlendirmeyi öneriyor. Bu, ampirik doğrulamayı bekleyen bir çerçevedir.

Tespit, bu alandaki en açık çıkmaz sokaktır. [[karr-ai-detection-humanization-2026|Karr ve ark. (2026)]] iki ticari dedektörü τ = 0,50 eşiğinde 642 yayımlanmış İngilizce özet üzerinde çalıştırdı. Kılavuza uygun hafif YZ düzenlemesi %38-80 oranında işaretlendi. Değiştirilmemiş 2023-25 orijinalleri %9-15 oranında işaretlendi ve [[stem-education|STEM]] dışı çalışmalar STEM'in çok üzerindeydi (p < 0,001). İnsanlaştırmadan sonra araçlar, YZ etiketli yeniden yazımların %4'ünden azını yakaladı; bu, %96'nın üzerinde bir yanlış negatif oranıdır. Dürüst yardımı cezalandırıp kaçamayı gözden kaçıran bir puan, bir öğrenci hakkında sonuç kuramaz.

## Okuryazarlık puanlarını davranış kanıtı olarak okumayı bırakın

YZ okuryazarlığı müdahale araştırması, sentezlenebilecek kadar kapsamlı. [[liu-ai-literacy-interventions-meta-analysis-2026|Eğitimde YZ Okuryazarlığı Müdahaleleri]] 59 çalışmayı ve 7.211 katılımcıyı kapsıyor, olumlu bir ortalama etki bildiriyor ve aynı zamanda sıfırı da kapsayan geniş bir öngörü aralığıyla birlikte önemli bir değişkenlik bildiriyor. Bilgi odaklı çıktılar becerilerden, tutumlardan ve etikten daha güçlü çıktı.

Daha keskin boşluk, okuryazarlık öğretiminin insanların YZ kullanırken ne yaptığını değiştirip değiştirmediğidir ve bir başka yeterlik çerçevesi bunu kapatmaz. Öğrenciler desteksiz iddiaları tanıyabiliyor, kaynakları doğrulayabiliyor, yanıltıcı önerileri reddedebiliyor, uygunsuz uzlaşmayı fark edebiliyor ve ne zaman devretmemeyi seçebiliyor mu? Bunların herhangi biri zaman baskısı altında da geçerli mi ve tanıdık olmayan sistemlere ve disiplinlere aktarılıyor mu?

Bunu çözmek için performansa dayalı değerlendirme, gerçek kararların gözlenmesi ve gecikmeli izleme gerekir; kavramsal bilgi, işlevsel yeterlik ve eleştirel yargı bir araya toplanmak yerine ayrı tutulmalıdır. Ayrımları [[ai-literacy|YZ Okuryazarlığı]] ve [[trust-calibration|Güven Kalibrasyonu]] sağlar.

## Bulgunun kimi dışarıda bıraktığını raporlayın

Tek bir dersten, kurumdan, dilden veya [[learners|öğrenci popülasyonundan]] gelen bulgular, başka yerlerdeki kararları nadiren meşrulaştırır; bu, [[limitations-in-aied-research|YZED Kanıt Tabanının Sınırlılıkları]] sentezinin yinelenen bir sorun olarak ele aldığı bir konudur. Etkilerin gelişim aşaması, disiplin, önceki bilgi, engellilik, dil ve kaynak koşulları arasında nasıl değiştiği büyük ölçüde ölçülmemiş durumda.

Kapsam açığının bir kısmı yalnızca hangi alt grubun çalışıldığıyla değil, yaş ve rolle de ilgilidir. Compass Collaborative'ın 1.965 açık erişimli makale (2022'den Aralık 2026'ya) üzerine [Explore the Evidence](https://compass.gse.harvard.edu/explore-the-evidence/) haritası, %80'inin 18-25 yaş aralığındakileri içerdiğini ve yalnızca %8,5'inin 12 yaş altı çocukları içerdiğini buluyor. Yalnızca yaklaşık %2'si diğer mesleklerde iş üzerinde öğrenmeyi inceliyor, bu da işyeri öğrenmesini haritanın kenarına yakın bırakıyor.

Hakkaniyet araştırması da erişimi, becerileri ve çıktıları ayırmak zorundadır. [[digital-divide|Dijital Uçurum]] sentezi, cihazların ve araç erişiminin eşit yararlanma kapasitesi kurmadığı konusunda açıktır. [[school-ai-education-readiness-gaps-agency-2026|Okul Temelli YZ Eğitimi Hazırlık Farklarını Daraltıyor mu?]] 752 Hong Kong ortaokul öğrencisini izledi: psikolojik hazırlık farkları daralırken nesnel bir YZ okuryazarlığı testindeki farklar sürdü. Her grup iyileşti ve eşitsizlik kapanmadı. Önceki öğrenme profilleri rastgele atanmadığı için nedensel rolleri bilinmiyor.

Kapsam belirli yerlerde incedir. [[differential-effects-across-learner-groups|Öğrenci Grupları Arasında Farklılaşan Etkiler]] yazını popülasyona göre sayıyor: ikinci dil ve [[multilingual-learning|çok dilli öğrenciler]] ile [[special-education|engelli öğrenciler]] en derin damarlar, cinsiyet ve [[neurodiversity|nöroçeşitlilik]] onları izliyor, birinci kuşak öğrencilerin bu derlemde iki çalışması var (biri kullanım farkı, biri etki tahmini), uluslararası öğrencilerin ise bir çalışması var, üstün yetenekli ve yüksek başarılı öğrenciler fiilen çalışılmamış, mülteci, göçmen ve yerinden edilmiş öğrenciler ise hiçbirinde görünmüyor. Böyle bir şekle sahip bir kanıt tabanı, bir hakkaniyet sorusunu toplama yoluyla yanıtlayamaz.

Kapasite tek bir ulusal sistemin içinde de değişir. [[adeniranye-ai-integration-nigerian-higher-education-2026|Adeniranye ve ark. (2026)]] 45 Nijerya üniversitesinde YZ entegrasyonunu puanladı ve orta düzeyde bir genel benimseme buldu (M = 4,79, 10 puanlık ölçekte aralık 1,83-7,83); yaş ve coğrafya kontrol edildiğinde kurum türü entegrasyonu öngörmedi (yaş β = 0,43; Güneybatı konumu β = 0,31). İç kapasiteler r = 0,79-0,80 düzeyinde, uluslararası iş birlikleri ise sektör ortaklıklarıyla r = 0,74 düzeyinde ilişkiliydi; yani bağlantılı kurumlar birikimli avantajlar topluyor. Daha yeni ve daha az bağlantılı kurumlarda hangi kapasite geliştirme tasarımlarının çıktıları değiştirdiği test edilmemiş durumda.

Araştırma önceliği, gösterilmiş yetenek, katılım ve [[agency|öğrenen etkenliği]] farklarını azaltan tasarımları belirlemektir; alt grup çıktıları ve yükleri ortalama kazanımların yanında raporlanmalıdır. Erişilebilirliğin kendi çözülmemiş sorusu var: bir tasarım katılım önündeki bir engeli mi kaldırıyor, yoksa öğrencinin geliştirmesi gereken bir yeteneğin yerini mi alıyor? Bkz. [[equity-in-ai-education|Eğitimde YZ Eşitliği]] ve [[accessibility|erişilebilirlik]].

## Kontrolün kimde olduğunu ve ne zaman değiştiğini söyleyin

Sistemler planladıkça, eylem başlattıkça, bellek tuttukça ve araçları koordine ettikçe eğitsel soru, öğrenme sürecinin hangi bölümlerini kimin kontrol etmesi gerektiğine ve bu kontrolün ne zaman kayması gerektiğine dönüşür.

[[agentic-ai-education-scoping-review|Eğitimde Ajan YZ: Bir Kapsam İncelemesi]] 474 çalışmayı haritalıyor ve sınırlı boylamsal doğrulama, [[higher-ed|yükseköğretim]] ile STEM'de yoğunlaşma ve zayıf eğitim kuramı entegrasyonu buluyor: incelenen çalışmaların yalnızca %29'u eğitim kuramına açıkça dayanıyordu; bu, tüm YZED çalışmaları hakkında değil, o derlem hakkında bir bulgudur.

Açık sorular bunu izler. Öğrenci tarafından başlatılan yardım, ajan tarafından başlatılan yardımdan farklı çıktılar üretir mi? Yeterlik geliştikçe destek kayıp olmadan çekilebilir mi? Öğrenciler sisteme meydan okuma yeteneğini koruyor mu? [[agentic-ai|Ajan YZ]] ve [[human-ai-collaboration|İnsan-YZ İş Birliği]] sentezleri, çok ajanlı ortamlarda [[teacher-role|öğretmen]] müdahalesini ve hesap verebilirliğini ekliyor; orada bir ajanın kararından kimin sorumlu olduğunu kimse ortaya koymadı. Daha fazla özerklik, kanıt tabanı hâlâ kurulmayı bekleyen pedagojik bir tasarım seçimidir.

## Güvenlik arızalarını gerçek öğrencilere karşı test edin

Eğitsel güvenlik, olgusal doğruluğun ve yasaklı isteklerin ötesine geçer. Bir özel ders aracı doğru bir yanıt verirken öğrencinin akıl yürütme fırsatını elinden alabilir, bir yanlış anlamayı pekiştirebilir veya bağımlılık kurabilir. [[pedagogical-safety|Pedagojik Güvenlik]] bu yapıyı kapsar.

[[hazra-safetutors-pedagogical-safety-2026|SafeTutors]], aşırı yanıt açıklaması ve iskelenin terk edilmesi gibi arızaları belirliyor; çok turlu testlerde arızalar belirgin biçimde daha fazla. Bunlar belirli koşullar altındaki [[benchmark|karşılaştırma testi]] bulgularıdır, zararın sınıflarda ne sıklıkla oluştuğuna dair tahminler değil.

Bu arızalar gerçek öğrencilerle sürekli kullanımda karşılaştığında ne olduğu bilinmiyor. Hangilerinin geçici kafa karışıklığı, hangilerinin kalıcı yanlış anlamalar, hangilerinin motivasyon kaybı, hangilerinin bağımsız yetenek zayıflaması ürettiği ölçülmedi. Hangi koruma önlemlerinin bu riskleri aşırı ret veya hayal kırıklığı yaratmadan azalttığını da kimse ortaya koymadı. Daha uzun vadeli çalışmaların ayrıca güveni, insandan yardım isteme isteğini, [[agency|öğrenci özerkliği]] ve akranlar ile öğretmenlerle ilişkileri çıktı olarak ele alması gerekir. Çocuklar için bu, sistem davranışını eğitsel ve ilişkisel çıktılara bağlayan gelişimsel olarak uygun çalışmalar gerektirir.

## Benimsemeyi uygulamadan ayırın

Teknik yeterlik, bir aracın iyi kullanıldığını ortaya koymaz ve mesleki gelişim otomatik olarak öğrencilere ulaşmaz. Eksik halka genellikle öğretmen hazırlığından değişmiş sınıf pratiğine ve oradan öğrenci çıktılarına uzanır.

[[pedagogy-first-technology-second-teacher-knowledge-2026|Önce Pedagoji, Sonra Teknoloji]] 46 öğretmen ve 2.832 öğrenciyle yapılan çok düzeyli bir çalışmadır. Pedagojik YZ bilgisi öğrencilerin algıları ve niyetleriyle ilişkiliydi ve ölçülen öğretmen bilgisi bileşenlerinin hiçbiri öğrencilerin YZ bilgisi kazanımlarıyla doğrudan ilişkili değildi. Bu tür ilişkiler, bir eğitim müdahalesinin daha iyi öğrenmeye yol açacağını ortaya koymaz.

Açık soru, koçluğun, [[curriculum-design|müfredat uyumu]], inceleme rutinlerinin, çizelgelemenin ve kurumsal desteğin hangi bileşimlerinin sürekli iyileşme ürettiğidir; çalışmaların öğretmen güvenini veya benimseme niyetini değil, uygulanan öğretimi gözlemesi gerekir. [[teacher-ai-competency|Öğretmen YZ Yeterliği]] ve [[educational-development|Eğitsel Gelişim]] bu alanı kapsar.

Karşılaştırmalı maliyet etkililiği ikinci bir boşluktur. Değerlendirmeler, abonelik ve model kullanım maliyetlerinin yanında doğrulama, düzeltme, eğitim, denetim, bakım ve uygulama süresini de saymalı ve YZ destekli sunumu gerçekçi alternatiflerle karşılaştırmalıdır. Yanıtlanmaya değer soru, bütün düzenlemenin aldığı kaynaklar karşılığında hangi eğitsel faydayı sağladığıdır.

## Yönetişim belgelerini niyet olarak sayın

[[ethics|Etik]] ilkeler ve yönetişim çerçeveleri gereklidir; varlıkları, pratiği değiştirdiklerini veya öğrencileri koruduklarını ortaya koymaz.

[[agarwal-ethical-values-norms-aied-2026|Agarwal ve ark.]] 25 makaleyi inceledi ve etik yazınında son kullanıcıları büyük ölçüde edilgen buldu; öğrenci sesleri neredeyse hiç yoktu ve değerler arasındaki gerilimler ile paydaşlar arasındaki güç asimetrileri de mevcuttu. Bu, incelenen yazını betimler. Öğrencilerin AIED tasarımına hiç katılmadığı iddiası değildir.

Eksik olan, hangi yönetişim düzenlemelerinin ölçülebilir bir fark yarattığına dair kanıttır. Öğrenci ve öğretmen katılımı satın almayı, araç tasarımını, değerlendirme kurallarını veya bir hatadan sonraki telafileri değiştiriyor mu? İnsan incelemesi prosedürleri sonuç doğuran hataları yakalıyor mu? YZ kullanması söylenen kişiler için YZ kullanmama alternatifleri gerçekten mevcut mu? Mahremiyet araştırmasının da paralel bir boşluğu var: ek veri toplamanın eğitsel değeri genellikle varsayılır ve veriyi en aza indiren tasarımlar, hem öğrenme hem öğrenci özerkliği açısından daha müdahaleci olanlarla nadiren karşılaştırılmıştır. Bkz. [[governance|YZ Yönetişimi]] ve [[privacy|gizlilik]].

## Çalışmayı yeniden kurulabilir kılın

YZED'in alışılmadık derecede zor bir yinelenebilirlik sorunu var. Çalışmalar istemleri, model sürümlerini, ayarları, kodu ve öğretim ayrıntılarını atlıyor; tescilli sistemler bir müdahale sırasında veya sonrasında değişebiliyor. [[limitations-in-aied-research|YZED Kanıt Tabanının Sınırlılıkları]] bu örüntüyü belgeliyor.

Bir çalışmayı yeniden kurmak, modelin yanı sıra öğretim düzenlemesini de betimlemek demektir: öğrenme görevleri, içerik kaynakları, izin verilen eylemler, arayüz, öğretmen desteği, değerlendirme koşulları ve uygulama sırasında değişen her şey. Bir yapılandırmayı yeniden üretmek ile pedagojik ilkesinin başka bir yapılandırmaya aktarılıp aktarılmadığını test etmek ayrı başarılardır ve [[research-methods-aied|Etkililik Araştırma Yöntemleri]] içindeki raporlama kılavuzu her ikisini de ele alır.

Sentez de aynı özeni gerektirir. [[meta-analysis-systematic-review|Meta Analiz ve Sistematik Derleme]], zayıf birincil çalışmaları, yayın yanlılığını, heterojen müdahaleleri ve bağdaşmayan çıktıları birleştirilmiş sonuçların sınırları olarak sıralıyor ve tek bir ortalama "YZ etkisi" eğitimcilerin ihtiyaç duyduğu ayrımları gizler. İncelemeler destekli performansı bağımsız öğrenmeden ayırmalı, müdahale türlerini ve karşılaştırma koşullarını birbirinden ayırmalı ve kodlama kararlarını denetlenebilir kılmalıdır.

Sentez yazınının kendisi de bir boşluktur. [[oneill-presumed-effective-meta-analysis-2026|O'Neill'in (2026) adli denetimi]], yüksek etkili 14 [[meta-analysis-systematic-review|meta-analizin]] hiçbirinin iddiaları için geçerli bir temel sağlamadığını buldu. Tutarlı bir yapı yok: araç tek bir müdahale olarak ele alınmış, çok boyutlu çıktılar birleştirilmiş. Yayın yanlılığı 14'ünün tamamında geçersiz biçimde değerlendirilmiş. Bildirilen I², bunu bildiren her analizde %77,2 ile %94,4 arasında değişiyor ve 13 analizden 12'sinde %80'in üzerinde. Rastgele incelenen birincil çalışmaların %61'i geçerlik kaygıları taşıyordu. O 14 analiz yaklaşık 16 ayda 2.000'in üzerinde atıf topladı ve geri çekilmiş bir meta-analiz, geri çekilme sonrası onu atıflayan makalelerin %60'ında hiçbir not düşülmeden yetkili kaynak olarak anılmaya devam etti. Özeti "YZ eğitimi"nin büyük bir etkisini duyuran, ama gerçekte öğrencilere YZ'yi öğretmeyi ölçen, denetlenmiş bir başka meta-analize atıf yapan 14 makaleden yalnızca 2'si onu uygun biçimde atıfladı, 8'i onu YZ entegre etmenin öğrenmeyi iyileştirdiğine dair kanıt olarak okudu ve 4'ü başka biçimlerde yanlıştı. Denetim, dergilerden meta-analizler için tam veri şeffaflığı (arama protokolleri, kodlanmış çalışma özellikleri, çıkarılmış istatistikler, analiz kodu) talep etmelerini, editörlerden bir yayın geçmişini inceleme yeterliğinin kanıtı saymamalarını ve geri çekilmelerin bir makalenin keşfedildiği, dışa aktarıldığı veya atıflandığı her yerde görünür olmasını istiyor. Yinelenebilirlik yalnızca bireysel çalışmayı değil, sentez zincirini de kapsar.

Sentezler arasındaki örtüşme de ilgili bir boşluktur. [[otto-fragmented-yet-concentrated-meta-analysis-overlap-2026|Otto (2026)]], nicel öğrenme etkileri üzerine ERIC dizinli 11 meta-analizi haritalandırdı: 307 inceleme yayını görünümü 197 benzersiz yayına indirgendi, 13'ü en az dört meta-analizde, biri ise sekizinde göründü. Analiz betimleyicidir ve istatistiksel bağımlılığı ya da birleştirilmiş etkiler üzerindeki etkiyi tahmin etmez; ancak bir dizi ayrı meta-analizin neden bir dizi bağımsız yineleme sayılamayacağını gösterir. Daha fazla sentez, zorunlu olarak daha fazla kanıt anlamına gelmez.

Sınıf düzeyindeki sürümü isteyen eğitmenler [[evaluating-ai-interventions-methods|bir eğitmen YZ i̇le i̇lgili müdahaleleri değerlendirmek i̇çin hangi ölçütleri]] sayfasını izleyebilir.

## Araştırmacılar ve eğitmenler bu konuda neyi yanlış yapıyor

**Alanın çalışması yok.** Belirtilmiş çalışmaları yok. Çok merkezli deneyler, binlerce öğrenciyle randomize denemeler ve 14 yüksek etkili meta-analiz var. Denetlenen karşılaştırmaların yalnızca %21'i bir etkiyi atfetmeye yetecek kadar iyi tanımlanmış uygulama, kontrol ve çıktı sunuyordu.

**Bir kuramı adlandırmak onu test eder.** Bir öğrenme kuramına atıf yapmak bir çerçeveleme kararıdır. Bir testin bir öngörüye, onu uygulayan bir sistem davranışına ve ters yönde çıkabilecek bir süreç ölçüsüne ihtiyacı vardır.

**Doğrulanmış bir otomatik puan, doğrulanmış bir çıktıdır.** İnsan kodlayıcılarla uyum, o kodlayıcılarla tutarlılığı ortaya koyar. Benzetimli öğrenciler bir sadakat ölçüsünde iyileşti ama insan öğrenmesine karşı doğrulanmadı ve model davranışından çıktıya uzanan zincir hâlâ kurulmuş değil.

**Erişim hakkaniyettir.** Hong Kong çalışmasında psikolojik hazırlık farkları daralırken nesnel test farkları sürdü ve her grup iyileşti, eşitsizlik kapanmadı. Cihazlar ve lisanslar araca kimin ulaşabileceğini değiştirir.

**Daha fazla özerklik ilerlemedir.** Daha fazla ajan bağımsızlığı bir tasarım seçimidir. 474 ajan çalışmasının %29'u eğitim kuramına dayanıyor ve boylamsal doğrulama sınırlı; kontrolü sisteme kaydırmanın öğrenmeyi iyileştirdiğini kimse göstermedi.

## Duyacağınız itirazlar

**"Boşluk sadece daha fazla randomize denemeye ihtiyacımız olması."** Artık yeterince var ve sorun tasarım etiketlerinin yukarısında: yeni geri bildirimi, yeni görevleri ve yeni bir arayüzü bir arada paketleyen bir deneme, hiçbir şeyi YZ'ye atfedemez. İşin asıl yapıldığı yer karşılaştırma koşuludur.

**"Çok yıllı bir izleme yürütemem."** O zaman gecikmeli ve desteksiz tek bir ölçüm yapın ve hangi aralığı kapsadığını söyleyin. Bir hafta gerçek bir bulgudur ve ustalık kuralı çalışması sonucunu bir haftada, YZ'yi iş akışına yerleştirip alıştırılmış materyale odaklanarak elde etti.

**"Dersimde randomizasyon imkânsız."** Tasarım temelli ve nitel çalışmalar, denemelerin yanıtlayamadığı uygulama sorularını yanıtlar ve alanın her ikisine de ihtiyacı var. Rastgele atama mümkün olan yerde, nedensel iddiayı hâlâ o taşır.

**"Birleştirilmiş etki büyüklüğü bana neyin işe yaradığını zaten söylüyor."** Denetlenen 14 meta-analizin uygulamayı bir araç olarak tanımladığı, bağdaşmayan çıktıları birleştirdiği ve bunu bildiren 13 analizden 12'sinde %80'in üzerinde I² raporladığı doğru. Birleştirilmiş sayı, yapı sorunu olan bir çalışma kümesini betimler.

**"Benzetimli öğrenciler daha ucuz, dolayısıyla doğrulamaları bekleyebilir."** [[ai-sycophancy|Dalkavukluk]] çalışmasında benzetimli öğrenciler, geri bildirim yanlış anlamaya hitap etsin ya da etmesin, yanlış anlamaları bıraktı; bu, etkisiz bir özel ders aracını etkili gösteren arıza biçimidir.

## Bu hafta ne yapmalı

**1.** Planladığınız çalışmanın karşılaştırma koşulunu tek bir cümleyle yazın. "Her zamanki gibi" ise, başka herhangi bir şeyi gözden geçirmeden önce onu gözden geçirin.

**2.** Tasarıma gecikmeli ve desteksiz bir ölçüm ekleyin ve yöntem bölümünde aralığı adlandırın.

**3.** Popülasyon sınırını önce tasarım bildirimine, sonra özete yazın; böylece iddia örneklemin ötesine gidemesin.

**4.** Mevcut taslağınızdaki en güçlü iddiayı alın ve ölçünüzün taşıyamayacağı sürümünü silin. Tavanla ilgili cümleyi koruyun.

**5.** Çalışmadaki her otomatik puan veya benzetimli öğrenci için, veri toplama başlamadan önce insan ölçütünü ve karar vericiyi adlandırın.

## Bundan sonra nereye gidilir

[[reporting-interpreting-aied-research|Eğitimde yapay zeka araştırmalarını bildirmenin]] bu sayfanın raporlama karşılığıdır ve [[research-methods-aied|YZED'de Araştırma Yöntemleri]] her boşluğun arkasındaki tasarım seçimlerini kapsar. [[evaluating-ai-interventions-methods|Bir eğitmen YZ i̇le i̇lgili müdahaleleri değerlendirmek i̇çin hangi ölçütleri]] ölçüleri ve karşılaştırma tasarımlarını ele alır, [[checking-whether-educational-ai-works|bir eğitim YZ'sinin doğru çalışıp çalışmadığını yalnızca i̇yi puan aldığını değil nasıl anlarız?]] etkililik sorusunun daha kısa sürümüdür ve [[does-ai-help-students-learn|YZ kullanmak gerçekten öğrencilerimin öğrenmesine yardımcı oluyor mu?]] kalıcı öğrenme hakkında bilinenleri toplar. [[theory-development-aied|Eğitimde yapay zekada teori geliştirme]] ve [[equity-ethics-pedagogical-safety-research|eğitimde yapay zeka araştırmaları eşitliği, erişilebilirliği, gizliliği, etiği]] kuram ve hakkaniyet damarlarını daha ileri taşır.
