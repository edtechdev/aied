---
title: Okuma Eğitimi
created: "2026-11-08T12:00:00-05:00"
updated: "2026-12-26T02:59:36-05:00"
type: concept
foundations: [ai-education]
pedagogy: [scaffolding, motivation, cognitive-psychology]
technology: [educational-nlp, generative-ai, llm]
assessment: [assessment, assessment-validity]
ethics: [neurodiversity, accessibility]
audience: [instructors, curriculum designers, researchers]
level: [primary education, k 12, higher ed]
connected_faqs: [ai-support-reading-comprehension]
confidence: medium
translation_of: concepts/reading-education
source_updated: "2026-12-23T08:56:15-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-08"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-21"
    agent: hermes-agent
connected_concepts: [ai-education, language-learning, writing-education, english-education, educational-nlp, assessment, motivation, scaffolding, neurodiversity, accessibility, generative-ai]
connected_articles: [air-scale-motivations-ai-reading-2026, almirabi-ai-reading-assessment-motivation-2026, genai-differentiated-eap-reading-materials-2026, llm-children-reading-story-generation, text-simplification-its, clara-developmental-appropriateness-children-stories-2026, bird-multimodal-educational-literature-2026, clark-ai-generated-language-readability-2026, sidorkin-ai-generated-course-readings-2026, airri-machine-resistant-reading-interface-2026, chatgpt-feedback-orientation-chinese-reading-2026, dabaghi-ai-dyslexia-education-review-2026, kreijkes-llm-note-taking-reading-comprehension-2026, afonso-reading-with-ai-northern-ireland-2026, robledo-ai-tutoring-foundational-literacy-2026, beerwinkle-prism-tutor-science-reading-2026, aldamen-ai-assisted-reading-strategies-efl-2026, akinwumi-mko-2-adaptive-scaffolding-2026, cubilla-bonnetier-development-validation-sara-assisted-reading-2026, hutchison-taxonomy-literacy-practices-engaging-artificial-2026, kzltas-primary-school-classrooms-chatgpts-text-2026, aldamen-adapt-reading-input-mixed-proficiency-2026, ironsi-enhancing-reading-comprehension-autonomy-foreign-2026, al-nawaiseh-effectiveness-mobile-applications-enhancing-english-2026, sanz-tejeda-impact-generative-academic-reading-writing-2026, liu-asr-reading-tool-listening-at-scale-2026]
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> **Okuma eğitimi** — okumanın öğretimi ve değerlendirilmesi: anlama, akıcılık, sözcük dağarcığı ve okuma motivasyonu ile metinlerin bir okur için doğru güçlükte tasarlanması. [[ai-education|Eğitimde YZ]] alanında literatür dört hat boyunca uzanır: okurları okurken destekleyen araçlar, okumayı değerlendiren araçlar, metni bir okurun düzeyine uyarlayan ya da üreten araçlar ve üçünün altındaki [[educational-measurement|ölçüm]] sorusu — bir metni zor kılan nedir ve **okunabilirlik** bunu yakalıyor mu? Okuma, kendi başına bir alandır; [[language-learning|dil öğrenimi]] (başka bir dil edinme), [[english-education|İngilizce eğitimi]] (kendi okuma ve okunabilirlik hattını taşıyan EAP/EFL/ESL) ve [[writing-education|yazma eğitimi]] (metin oluşturma) alanlarından ayrıdır: konu, okurun metinle karşılaşmasıdır. Kanıt umut verici ama düzensizdir — birkaç pilot uygulama, bir avuç doğrulanmış araç ve az sayıda kontrollü karşılaştırma. Yalnızca küçük bir çalışma olduğunda kanıt buna göre bildirilir.

## Dikkate Alınması Gereken Sorular

- Bir YZ aracı bir öğrencinin bir parçayı anlamasına yardım ettiğinde öğrenci ne öğrenmiştir — içeriği mi, bir okuma stratejisini mi, yoksa yanıtı araçtan nasıl isteyeceğini mi? Bunlardan hangisini değerlendirmek istersiniz?
- Okunabilirlik formülleri sözcükleri ve tümce uzunluklarını sayar. Bu, bir okurun bir metni deneyimlemesine dair neyi kaçırır ve bunun yerine neyi ölçerdiniz?
- YZ herhangi bir metni bir öğrencinin okuma düzeyine yeniden yazabiliyorsa, düzeyin kendisi önemini yitirir mi — yoksa öğrencinin eninde sonunda zor metinle karşılaşması yine gerekir mi?
- Okuma değerlendirmesi otomatik olarak üretildiğinde kim yararlanır: [[teacher-role|öğretmenin]] iş yükü mü, öğrencinin motivasyonu mu, yoksa puanın geçerliliği mi? Üçü birden iyileşebilir mi?
- Okuma güçlüğü aynı zamanda bir erişilebilirlik sorunudur. Zorlanan okurlar, [[multilingual-learning|çok dilli öğrenenler]] ve nöroçeşitli öğrenciler için araçlar genel amaçlı bir okuma asistanından nasıl farklılaşmalıdır?

## Giriş

Okuma eğitimi, eğitimde YZ araştırmasının genç bir hattıdır. Çalışmaların çoğu küçük ve yenidir ve okurların değil metnin çevresinde kümelenir: bir parça üretmek, onu sadeleştirmek, puanlamak ya da güçlüğünü yargılamak. Hepsini birbirine bağlayan soru, bir makinenin bir metnin belirli bir okur için ne kadar zor olacağını söyleyip söyleyemeyeceği ve okumanın yapması gereken işi ortadan kaldırmadan bu yargıya göre eyleyip eyleyemeyeceğidir.

Dört çalışma hattı görünür:

- **Okuru okurken desteklemek**, motivasyonel ve eşlik eden araçlar dahil.
- **Okumayı değerlendirmek**, üretilen parçalar, kısa sınavlar ve okuma çalışmalarına verilen [[ai-feedback-quality|YZ geri bildirimi]] yoluyla.
- **Metni uyarlamak ve üretmek**, hedef düzeyde, sadeleştirmeden farklılaştırılmış materyallere kadar.
- **Okunabilirliği ve metin güçlüğünü ölçmek**, diğer üçünün bağlı olduğu katman.

## Okurları Okurken Desteklemek

Mobil bir YZ okuma uygulaması, kısa bir denemede ilkokul öğrencilerinin İngilizce okumasını öğretmen liderliğindeki öğretimden daha fazla iyileştirebilir. [[al-nawaiseh-effectiveness-mobile-applications-enhancing-english-2026|Al-Nawaiseh (2026)]], Ürdün'de iki mevcut sınıftaki 60 beşinci sınıf öğrencisiyle bir yarı-deneysel çalışma yürüttü; bir sınıf dört hafta boyunca Epic uygulamasını kullanırken diğeri geleneksel öğretime devam etti. On iki maddelik bir gözlem kartı okumayı ön ve son test olarak puanladı ve ANCOVA ön test puanlarını kontrol etti. Deney grubu, büyük bildirilen bir etkiyle belirgin biçimde önde bitirdi. Küçük örneklem, mevcut sınıflar ve kısa süre genellemeyi sınırlıyor.

Öğretilen bir okuma döngüsü, bir sohbet robotuna erişimden daha önemli olabilir. [[ironsi-enhancing-reading-comprehension-autonomy-foreign-2026|Ironsi ve Bostanci (2026)]], dört mevcut üniversite sınıfındaki 86 orta düzey İngilizce öğrenenini sekiz hafta boyunca izledi ve açık bir okuma döngüsüne gömülü ChatGPT tabanlı bir asistanı aynı metinlerin onsuz öğretimiyle karşılaştırdı. Destekli sınıflar araştırmacı geliştirmesi bir anlama testinde daha yüksek puan aldı ve daha fazla özerklik bildirdi. Görüşmeler, öğrenenlerin sık başvurudan kaynakla karşılaştırılan seçici sorulara geçtiğini betimledi; yazarlar bunu öğretmen aracılığına ve eleştirel YZ okuryazarlığına bağlıyor. Sonuçlar çalışma yazarlarının testine dayanıyor ve sınıflar rastgele atanmadı.

[[generative-ai|üretken YZ]] ile okumak tutarsız anlama sonuçları üretir — bir çalışmada kazanımlar, bir diğerinde [[transfer-of-learning|bilgi aktarımı]] yok — ve AIR aracı, varyansın okurların araca neden başvurduğu sorusunda yattığı hipotezi üzerine kuruldu. Brann, Etgar ve Sidi dört güdüyle — Görev odaklı, İyi hissetme, Çeviri ve Düşük çaba — 21 maddelik bir ölçek geliştirdi ve doğruladı ([[air-scale-motivations-ai-reading-2026|Brann ve ark., 2026]]). Kanıtları, keşif örnekleminde 425 ve doğrulayıcı örneklemde 414 İngiliz [[higher-ed|yükseköğretim]] öğrencisinden gelir; uyum indeksleri CFI .95 ve RMSEA .056'dır. Ayrım uygulama için önemlidir: aracı bir görevi bitirmek için kullanan okur, onu çabadan kaçınmak için kullanan okurdan farklı bir duruştadır ve yazarların yüzeysel işlemeye karşı dikkat edilmesi gereken güdü olarak işaretlediği Düşük çaba güdüsüdür.

YZ ile okumak yalnızca sonuç çalışmaları değil, aynı zamanda bir uygulamalar taksonomisi de gerektirir. [[hutchison-taxonomy-literacy-practices-engaging-artificial-2026|Hutchison, Filderman ve Ezeihejafor (2026)]], GenAI ile okuma ve yazma için sentezlenmiş yanıtları sorgulamaktan yinelemeli istemeye ve üretim sonrası değerlendirmeye kadar yedi iç içe geçmiş okuryazarlık uygulaması önerir. Etiği ve basılı metne dayalı anlamayı her uygulamanın içsel parçası olarak ele alır ve taksonomiyi gelişimsel bir dizi değil, toplumsal olarak konumlanmış bir yapı olarak sunar; makale kavramsaldır ve uygulamaları ampirik olarak test etmez.

Farklı bir yol, okura eylem içinde yardım etmek yerine stratejileri açıkça öğretir. Ortaokul düzeyi, web tabanlı bir akıllı özel ders sistemi olan PRISM, Bilgi Edinme ve Dönüştürme (KAT) çerçevesini Metin ve Resim Anlama Bütünleşik Modeliyle eşleştirir ve her dersi sık test edilen bir Teksas fen standardına ve bir metin yapısına bağlar. Bir tasarım vakasında [[beerwinkle-prism-tutor-science-reading-2026|Beerwinkle ve ark. (2026)]], pasajları, diyagramları ve soruları şekillendiren dört uygulayıcı inceleme döngüsünü ve iç incelemeyi belgeler; hiçbir öğrenci sonuç verisi toplanmadı ve doğrudan öğrenci geri bildirimi projenin IRB onayının dışındaydı. Vaka, açık anlama ve görselleştirme öğretiminin ders tasarımı düzeyinde ne gerektirdiğini gösterir, PRISM'in okumayı iyileştirip iyileştirmediğini değil.

Bu bir ölçüm sonucudur, bir sonuç çalışması değildir ve ayrım önemlidir. Henüz [[rct|kontrollü bir deney]], kalıcı anlama kazanımları gösteren bir okuma eşlikçisi sunmuyor.

Açık strateji öğretiminin yalnızca bir tasarım vakası değil, bir anlama sonucu vardır: 16 haftalık bir EFL okuma kursunda, önizleme, sorgulama, çıkarım yapma, izleme ve özetlemeyi öğreten iki mevcut şube, 60 puanlık bir anlama testinde olağan yordamı da geride bıraktı ([[aldamen-ai-assisted-reading-strategies-efl-2026|Aldamen ve ark., 2026]]). ChatGPT'yi strateji koçu olarak eklemek en yüksek düzeltilmiş ortalamayı üretti, öğretmen liderliğindekinin 4,54 puan üzerinde; ancak yazarlar bu öğrenci düzeyi karşılaştırmayı keşifsel sayar ve bildirilen strateji kullanımında iki öğretimli şube arasında anlamlı fark bulmaz (p = ,060).

Akinwumi ve ark. (2026), soru üstverisini yedi iskele ailesine ve 28 yüzeysel gerçekleştirmeye dönüştürür ve MKO koşullu LLM iskelelerinin genel istemlerden daha fazla anlatı-kanıt ve çıkarım ipucu içerdiğini gösterir; çerçeve göreve duyarlı iskele tasarımını açık kılar ancak öğrenme etkisini sınanmamış bırakır ([[akinwumi-mko-2-adaptive-scaffolding-2026|Akinwumi ve ark., 2026]]).

## Okumayı Değerlendirmek

Okuma değerlendirmesi, YZ'nin en sık işgücü tasarrufu sağlayan aygıt olarak göründüğü yerdir. Almirabi'nin uygulayıcı vaka çalışması, YZ Aracılı Motivasyonel Okuma Değerlendirmesini 53 Arapça-L1 EFL [[undergraduate-education|lisans öğrencisiyle]] altı çoktan seçmeli kısa sınav etrafında kurdu; ders kitabı parçasından YZ üretimi parçalara, gözetimsiz çevrimiçi uygulamadan gözetimli kâğıda geçti ([[almirabi-ai-reading-assessment-motivation-2026|Almirabi, 2026]]). Puanlar ders kitabı sınavındaki %69,4'ten %76,5'lik bir döngü ortalamasına yükseldi; gözetimsiz sınavlar dışlandığında YZ toplamı ders kitabı sınavının 4,2 puan üzerindeydi. Yazar, parça kaynağının, uygulamanın, gözetimin ve sıranın yalıtılmadığını ve [[motivation|motivasyonun]] hiç ölçülmediğini açıkça belirtir; dolayısıyla veriler bir motivasyonel yararla tutarlıdır, onun kanıtı değildir.

Özetler üzerine geri bildirim de okuma anlamaya giden bir yol olarak sınanıyor. [[kzltas-primary-school-classrooms-chatgpts-text-2026|Kızıltaş (2026)]], Türkiye'nin Van ilinde iki mevcut dördüncü sınıfı altı hafta boyunca karşılaştırdı: bir sınıf öğretmen rehberliğinde ChatGPT geri bildirimi sonrası özetlerini revize ederken diğeri olağan öğretmen geri bildirimi aldı. İkisi de gelişti ve çalışma ChatGPT sınıfı için anlama avantajının yanı sıra özetlemeye dair daha olumlu görüşler bildirdi; denk olmayan tasarım ve iki sınıf nedensel iddiaları sınırlıyor.

İkinci bir çalışma ters yöne gider ve YZ geri bildirimini puanlama kolaylığı değil öğrenci merkezli bir süreç olarak ele alır. Shenzhen'de 200 yedinci sınıf öğrencisiyle iki aylık yarı deneysel bir çalışmada, Çince okumada ChatGPT destekli [[feedback|geri bildirim]], bir geri bildirim ölçüsünde 30,40 puanlık ve geri bildirim yöneliminde 17,95'lik kazanım üretti; geleneksel geri bildirim sınıfında ise düşüşler görüldü ([[chatgpt-feedback-orientation-chinese-reading-2026|Chen ve ark., 2026]]). İddia edilen mekanizma anlama değil [[feedback-literacy|geri bildirim okuryazarlığıdır]] ve [[assessment|değerlendirme]] sorusu — puanların koşullar arasında aynı anlama gelip gelmediği — açık bırakılmıştır.

[[cubilla-bonnetier-development-validation-sara-assisted-reading-2026|Cubilla-Bonnetier ve ark. (2026)]] okuma değerlendirmesini tablete ve otomatik puanlamaya taşır: SARA, Dominik Cumhuriyeti'nde ilkokul çocuklarına İspanyolca bir okuma bataryası uygular ve sözlü yanıtları iki bağımsız insan puanlayıcı ekibiyle eğitilmiş konuşma modelleriyle puanlar. Geçerleme hem yakınsak hem gelişimseldir; erken sınıflarda çözümleme, sonraki dönemlerde sözlü anlama baskındır, ancak çalışma sınıf içi öğrenme kazanımlarının testi değil, tek ülkeli bir araç geçerlemesidir.

## Okunabilirlik: Bir Metni Zor Kılan Nedir

Okunabilirlik bu alandaki en eski ölçümdür ve YZ'nin en çok sarstığı ölçüm. Flesch–Kincaid ya da Lexile puanı güçlüğü yüzey özelliklerinden, başlıca sözcük ve tümce uzunluğundan tahmin eder. CLARA, aynı puana sahip iki öykünün farklı bilişsel, dilsel ve sosyal-duygusal iş talep edebileceği itirazı üzerine kuruldu: 122 etiketli gelişimsel taksonomisi, yayıncı yaş referanslarına karşı 0,904 örtüşme doğruluğuna ve körlemesine eğitimci sıralamalarıyla 0,81 uyuşmaya ulaştı; FKGL formülü için bu değer 0,603'tü ([[clara-developmental-appropriateness-children-stories-2026|Yin ve ark., 2026]]). [[assessment-validity|Geçerlilik]] sorunu tam da meseledir — bir formül güvenilir olabilir ve yine de yanlış şeyi ölçebilir.

İki çalışma daha açığı genişletir. Bird, İngiliz edebiyatını bir Birleşik Krallık Key Stage'ine yerleştirmek için dönüştürücü sınıflandırmayı hesaplamalı dilbilim özellikleriyle birleştirir, F1 0,996'ya ulaşır ve sonucu öğretmenler için bir araç olarak paketler ([[bird-multimodal-educational-literature-2026|Bird, 2026]]). Clark ve ark. tamamen yüzeyin altına iner; işlemleme maliyeti bilinen yapıları — düşük sıklıklı n-gramlar, uzun bağımlılıklar, yığılmış adlar, addan türetilmiş fiiller, cansız özneler, indirgenmiş nesne ilgi cümlecikleri — ölçer ve son modellerin bunları, anlamı koruyan kendi açımlamalarına ve insan temel çizgilerine kıyasla aşırı kullandığını bulur ([[clark-ai-generated-language-readability-2026|Clark ve ark., 2026]]). Bu kanıta göre okunabilirlik, yalnızca metnin uzunluk istatistiklerinin değil, metnin işlemleme taleplerinin ve onu kimin ürettiğinin bir özelliğidir.

Pratik sonuç, sınıf düzeyi puanının herhangi bir metin için zayıf bir güvence olduğu ve özellikle YZ tarafından yazılmış metinler için çok daha zayıf bir güvence olduğudur.

Hedef kitle algısı artık doğrudan ölçülebilir. [[thome-perceived-text-complexity-student-profiles-2025|Thome ve ark., 2025]], kariyer rehberliği çalışma kılavuzlarından ve Wikipedia'dan cümleleri derecelendiren 193 Alman [[secondary-education|lise]] öğrencisinden 3.954 etiketlik bir veri kümesi topladı ve okurların formülle anlaşmadığını buldu: örneklemin düşük Flesch-Reading-Ease puanlarına karşın etiketlerin %72,8'i çok kolay ya da kolaydı. Profil temelli bir modelin SHAP analizi bu algıyı yönlendiren okur özelliklerini gösterdi — evde konuşulan dil en etkili kişisel özellikti (0,09), cinsiyetin (0,08) ve kişinin kendi tahmin ettiği Almanca becerisinin (0,07) önündeydi — yani sınıf düzeyi puanı yalnızca metnin işlemleme taleplerini değil, kimin okuma deneyiminin ölçüldüğünü de kaçırır.

## Metni Uyarlamak ve Üretmek

Uyarlama tek bir sınıf içinde farklı kazanımlar üretebilir. [[aldamen-adapt-reading-input-mixed-proficiency-2026|Aldamen ve ark. (2026)]], bir üniversitedeki 48 üçüncü sınıf İngilizce bölüm öğrencisine özgün ve YZ ile uyarlanmış anlatılar okuttu ve çıkarım ile belirli bilgi maddelerini sıra dengelenmiş olarak yanıtlamalarını istedi. Uyarlanmış metinler, Orta-Düşük okurlar için her iki sonuçta büyük kazanımlar üretti; İleri-Düşük okurlar ise her iki sürümde benzer puan aldı. Yazarlar bunu Krashen ve bilişsel yük kuramıyla tutarlı, yeterliliğe bağlı bir yarar olarak yorumlar; sınır, belirli bilgi maddelerinin çok düşük güvenilirliğidir.

En büyük çalışma kümesi bir okur için metin üretir ya da metni yeniden yazar. Üç yaklaşım neyi denetlediklerinde farklılaşır:

- **Düzey denetimli üretim.** Üç 8B modelin, uzman tasarımı bir çocuk okuma [[curriculum-design|müfredatı]] ve GPT-4o ile Llama 3.3 70B'den alınan öykülerle [[llm-training-and-fine-tuning|ince ayarı]], güçlükle ilgili ölçütlerde her iki daha büyük sıfır atışlı modeli de geride bıraktı ve güvenlik sorunları ihmal edilebilir düzeydeydi ([[llm-children-reading-story-generation|Li ve ark., 2026]]).
- **Farklılaştırılmış materyaller.** [[english-education|EAP]] okuma materyalleri için rol istemli bir GenAI iş akışı, sonuçları başlıca yeterliliğe özgü destek katmanları — kısa açıklamalar, tümce çözümlemesi, retorik ipuçları, eleştirel istemler — ekleyerek iyileştirdi, parça düzeyinde karmaşıklığı değiştirerek değil; en büyük etki yüksek yeterlilikteki [[learners|öğrenenler]]deydi (d = 1.40) ([[genai-differentiated-eap-reading-materials-2026|Gao, 2026]]).
- **Uyarlanmış ders okumaları.** Bir lisansüstü ders, ders kitabını ilgiye ve anlama düzeyine göre uyarlanmış isteğe bağlı okumalarla değiştirdi; 24 öğrenci bunları yararlı buldu ve %75'i daha fazla öğrendiklerini kabul etti; eser analizi ise eksik izlenebilirlik ve tutarsız atıf buldu ([[sidorkin-ai-generated-course-readings-2026|Sidorkin, 2026]]).

Sadeleştirme dördüncü varyanttır ve darboğazı üretim değil değerlendirmedir. MuTSE, istem başına model üretim hattını katmanlı bir anlamsal hizalama motoruyla eşleştirir; böylece sadeleştirmeler tek bir okunabilirlik sayısı yerine pedagojik olarak anlamlı ölçütlerde karşılaştırılıp puanlanabilir ([[text-simplification-its|Roscan ve ark., 2026]]).

## Okurlar, Arayüzler ve Erişim

Okuma aynı zamanda bir erişim sorunudur. AIRRI, ödev materyalini ekran görüntüsünden [[llm|LLM]]’e giden hatları bozmak için pertürbe edilmiş görüntüler olarak işler ve yazarları okunabilirlik maliyetini dürüstçe bildirir: şerit örtüleri görüşülen dört tasarım ve tipografi uzmanının hepsi tarafından okunabilir bulundu, oysa çıkarım hatası %100'e ulaştı ([[airri-machine-resistant-reading-interface-2026|Airri ve ark., 2026]]). Makine tarafından okunabilirlik ile insan tarafından okunabilirlik arasındaki takas, erişilebilirlik bedeli olan bir tasarım kararıdır.

Disleksili öğrenenler için 2018'den 2024'e 72 çalışmanın [[meta-analysis-systematic-review|PRISMA]] rehberli incelemesi, YZ'nin saptama, [[assistive-technology|yardımcı destek]] ve [[personalized-learning|kişiselleştirilmiş öğrenme]] için kullanıldığını, ancak kanıt tabanının parçalı ve deneysel doğrulamanın az olduğunu bulur; üretken YZ minimal düzeyde temsil edilmektedir ([[dabaghi-ai-dyslexia-education-review-2026|Dabaghi ve ark., 2026]]). Okuma güçlüğü, [[neurodiversity|nöroçeşitliliğin]] ve [[accessibility|erişilebilirliğin]] genel okuma gündemiyle buluştuğu yerdir, ayrı bir konu değil.

## Uygulama için çıkarımlar

Öğretim elemanları, asistanın çıktısını yargılamadan önce bir okura ona neden başvurduğunu sorabilir; çünkü doğrulanmış ölçek göreve yönelik kullanımı, yazarların yüzeysel işleme için dikkat edilmesi gereken düşük çaba güdüsünden ayırır.

Öğretim elemanları, notları diyalogla değiştirmek yerine asistanı not alma ile eşleştirebilir; çünkü not almak tek başına sohbet robotunu hatırlama ve anlamada geçti ve bazı öğrenciler onun sözcüklerini notlarına kopyaladı.

Öğretim programı tasarımcıları, bir parçanın düzeyini düşürmek yerine etrafına kısa açıklamalar ve tümce çözümlemesi gibi destek katmanları ekleyebilir; çünkü farklılaştırma çalışması kazanımlarını bu desteklerde buldu.

Değerlendirme tasarımcıları, bir puan değişimini öğrenme olarak okumadan önce parça kaynağı, uygulama biçimi ve gözetim koşullarının sabit tutulmasını isteyebilir; çünkü okuma değerlendirmesi vakasında bu koşullar birlikte değiştirildi.

Öğretmen eğiticileri, adaylardan güçlüğü bir okunabilirlik formülü yerine hedef kitleden okurlarla sınamalarını isteyebilir; çünkü öğrenciler formülün güçlük öngördüğü metinleri kolay olarak derecelendirdi.

Öğretim üyesi geliştiricileri, bir erken okuryazarlık aracının ses-simge eşlemesini doğrulanmış bir sırayla öğrettiğini ve çözümlenebilir metin kullandığını denetleyebilir; çünkü genel okuma araçları ve karşılaştırma ölçütleri bunu nadiren sınar.

## Kanıtların Gösterdiği ve Göstermediği

136 makalelik bir sistematik inceleme, üretken YZ'yi yazma kazanımlarıyla güçlü biçimde ilişkili bulurken okuma anlama için kanıtı çok daha zayıf buluyor. [[sanz-tejeda-impact-generative-academic-reading-writing-2026|Sanz-Tejeda ve ark. (2026)]] Web of Science ve Scopus'u Mart 2025'e kadar taradı ve insan tarafından yeniden okumayla denetlenen ön bir tematik geçiş için NotebookLM'i kullandı. Yazma çalışmaları daha iyi tutarlılık, düzenlenme, sözcüksel zenginlik ve argümantasyon bildirirken okuma daha çok anlama ve sadeleştirme çalışmalarında görünüyor. Yazarlar kazanımları aşırı bağımlılık, daha yüzeysel bilişsel katılım ve dedektörlerin çözemeyeceği dürüstlük sorunlarıyla dengeler. İncelenen çalışmalar kesitsel anketlere ve küçük yarı-deneysel çalışmalara yaslanır.

Hat ölçüm açısından zengin, sonuç açısından yoksuldur. Doğrulanmış araçlar (AIR), doğrulanmış güçlük modelleri (CLARA, Bird) ve giderek büyüyen bir üretim ile sadeleştirme araçları kümesi vardır. Bir okuma müdahalesini anlama kazanımlarına bağlayan çok az kontrollü çalışma vardır ve değerlendirme çalışmalarının birkaçı parça kaynağını uygulamayla ya da gözetimle karıştırır. Örneklem büyüklükleri küçüktür: okuma değerlendirmesi vakasında 53 öğrenci, uyarlanmış okumalar çalışmasında 24, en büyük yarı deneyde 200 yedinci sınıf öğrencisi (2026 Kuzey İrlanda değerlendirmesi dışında). Kanıt, yerleşik bir etkiyi değil bir tasarım uzayını belgeler.

[[primary-education|Erken ilkokul]] akıcılığı şu ana kadarki istisnadır: bir [[k-12|okulda]], 6 hafta boyunca haftada en az 10 dakika kaydı olan birinci ve ikinci sınıf öğrencileri düşük dozlu akranlarını geride bıraktı (g = 0,56); bu bir deneyden ziyade bir doz karşılaştırmasıdır ([[burns-ai-tutor-reading-growth-2026|Burns ve Morton (2026)]]).

**ASR dinleyicisiyle sözlü okuma alıştırması bölge ölçeğinde bir eyalet testine ulaştı.** Yüksek yoksulluklu bir Arkansas bölgesinde, 18 gönüllü öğretmenin öğrettiği 41 sınıftaki 410 K-2 öğrencisi, sözlü okumayı yazıya döküp doğruluk ve hız bildiren LitLab'i kullandı. Eşleştirilmiş öğrenciler, planlanan dozun yaklaşık yarısıyla yaklaşık 14 hafta sonunda bahar eyalet okuryazarlık testinde 0,38 standart sapma daha yüksek puan aldı; ancak gönüllüler ve ailelerin katılımı seçme yanlılığına açık bırakıyor ([[liu-asr-reading-tool-listening-at-scale-2026|Liu ve Uncapher, 2026]]).

Şimdiye kadarki en büyük [[intelligent-tutoring|YZ okuma özel dersi]] özel dersi testi bir deney değil, bir doz-yanıt çalışmasıdır. Kuzey İrlanda'da P3, P5, P7 ve Year 8'deki 5.004 öğrenci 114 okulda Amira Learning'i kullandı. Platformun kendi okuma ölçütündeki gelişme, haftada 10 dakikanın altında 0,06'lık bir etki büyüklüğünden 30 dakika ve üzerinde 0,45'e yükseldi. 778 çiftin eşleştirilmiş karşılaştırması en üst katman farkını 0,25 olarak koydu. Öğrencilerin yalnızca %7,03'ü amaçlanan doza ulaştı ve tüm ölçütler platformun içinden geldi; dolayısıyla eğri, okuma gelişimi kadar Amira'nın görevlerindeki pratiği de betimler ([[afonso-reading-with-ai-northern-ireland-2026|Afonso ve Alexander, 2026]]).

[[kreijkes-llm-note-taking-reading-comprehension-2026|Kreijkes ve arkadaşları (2026)]], yedi İngiliz ortaokulunda 344 onuncu sınıf öğrencisiyle ön kayıtlı bir deneyde bir [[conversational-ai|sohbet robotu]]nun okurlara yardımcı olup olmadığını sınadı. Her öğrenci iki tarih parçasını bir LLM ile, not alma ile ya da her ikisiyle okudu; üç gün sonra not alma tek başına LLM'yi gerçek hatırlamada (d = 0,44), anlamada (d = 0,38) ve serbest geri çağırmada (d = 0,21) geçti. LLM + Notlar ilk ikide bir miktar yer kazandı ancak serbest geri çağırmada kazanmadı (beta = −0,08; p = ,854). Öğrenciler LLM'i daha kolay, daha yardımcı ve daha keyifli bulduklarını bildirdi ama daha düşük puan aldılar ve birleşik koşuldakilerin %25,63'ü ifadesinin %70'inden fazlasını notlarına kopyaladı.

**Erken temel okuryazarlık ayrı bir tasarım sorunudur.** 2026 tarihli bir Fab AI kılavuzu, bir YZ okuma özel dersinin hedef dilin ses–simge eşlemesini bilmesi, sesleri doğrulanmış bir sırayla sunması ve çözümlenebilir metin sağlaması gerektiğini savunur — genel okuma araçlarının ve mevcut YZ özel ders [[benchmark|kıyaslamalarının]] büyük ölçüde sınamadığı yetenekler ([[robledo-ai-tutoring-foundational-literacy-2026|Robledo ve Davidson, 2026]]).

## Yaygın yanlış anlamalar

- **“Bir okunabilirlik puanı size bir metnin uygun olup olmadığını söyler.”** Bir puan yüzey özelliklerini ölçer; CLARA'nın FKGL ile karşılaştırması ve Clark ve ark.'nın işlemleme özellikleri, güçlüğün ne kadarını dışarıda bıraktığını birlikte gösterir.
- **“YZ üretimi metin daha kolaydır çünkü bir düzey için üretilmiştir.”** Kanıt model çıktısı için ters yöne gider: öncü modeller anlama maliyetiyle ilişkilendirilen yapıları aşırı kullanır.
- **“YZ ile okumak tek bir davranıştır.”** AIR ölçeği dört ayrı güdü bulur ve bunlar farklı kullanım türlerini yordar.
- **“YZ metni yeniden yazabiliyorsa okuma düzeyi artık önemli değildir.”** Farklılaştırma, bir parçanın yapısal karmaşıklığını düşürmekten farklı bir müdahale olarak, parçanın çevresindeki desteği parçanın kendisinden daha çok değiştirir.
