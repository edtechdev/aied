---
title: İlkokul Eğitimi
created: "2026-11-15T00:10:00-05:00"
updated: "2026-12-26T02:59:36-05:00"
type: concept
pedagogy: [scaffolding, game-based-learning, self-regulated-learning, social-emotional-learning]
technology: [adaptive-learning, intelligent-tutoring, conversational-ai, generative-ai]
level: [primary education, k 12]
confidence: medium
translation_of: concepts/primary-education
source_updated: "2026-12-15T17:05:00-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-21"
    agent: hermes-agent
connected_concepts: [developmental-psychology, math-education, reading-education, writing-education, digital-divide, equity-in-ai-education, teacher-role, curriculum-design, privacy, assessment]
connected_articles: [guo-ai-literacy-developmental-paces-2026, yu-k12-ai-education-ai-literacy-meta-analysis-2026, yim-ai-literacy-primary-schools-review-2025, barokah-ai-elementary-science-review-2026, karampa-students-game-designers-ai-literacy-2026, llm-comparative-judgment-writing-screening-2026, melo-llm-classroom-observation-teach-2026, horowitz-kraus-children-chatgpt-cognitive-control-2026, tutor-case-bench-challenging-behaviors-2026, llm-simulating-student-scientific-thinking-2026, ai-elementary-language-education-review-2026, age-tiered-ai-literacy-guidebooks-2026]
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> **Sentez:** İlkokul eğitiminde YZ esas olarak erken okuma-yazma ve sayı becerilerinde alıştırmayı bireyselleştirmek, öğretmenler için materyal taslağı hazırlamak ve çocuklara soru soracakları bir şey vermek amacıyla kullanılır. En iyi kontrol edilmiş çalışmalar, küçük kazanımların modele değil [[teacher-role|öğretmen]] orkestrasyonuna bağlı olduğunu gösterir; [[adaptive-learning|uyarlanabilirliği]] yalıtmayı amaçlayan bir deneme ise bunun için hiçbir avantaj bulamamıştır. Bu sayfa, özel öğretim, okuma, yazma ve [[ai-literacy|YZ okuryazarlığı]] alanlarında kanıtın desteklediği şeyi ve beş ile on bir yaş arasında sınıf düzeyinde yaygınlaştırmanın iyi uygulamayı ne anlama geldiğini nasıl değiştirdiğini kapsar.

## Düşünülmesi Gerekenler

- Bir özel öğretim sistemi öğretilen kelime puanlarını yükseltiyor ama standart sözlüğü yükseltmiyor. Bir okul hangi sonuca göre satın almalı?
- İkinci sınıf düzeyindeki bir denemede uyarlanabilir özel öğretmen, sabit sıradan daha iyi performans göstermedi. Uyarlanabilirlik etken bileşen değilse, öyleyse odur ve onu nasıl sınardınız?
- Bir çalışmada çocuklar bir sohbet robotuna bir öğretmen veya bir arkadaş kadar [[trust|güven]] duydular. Bu düzeyde bir güveni varsayarsanız sınıfınızda ne değişirdi?
- İlkokul yaygınlaştırmalarının çoğu sınıf düzeyindedir: tek bir paylaşılan ekran, istek metinleri yazan bir öğretmen, izleyen çocuklar. Bu, herkese cihaz vermenin olanaklı kılamayacağı neleri olanaklı kılar?

## Giriş

İlkokul eğitimi kabaca beş ile on bir yaş arasını kapsar; çocuklar metni çözmeyi, sayıyla akıl yürütmeyi ve tek bir yetişkinle bir odada çalışmayı öğrendikleri dönemdir. YZ, bir çocuğun yanıtlarına göre ayar yapan pratik yazılımları, plan ve [[feedback|geri bildirim]] taslağı hazırlayan öğretmene yönelik araçları ve çocukların doğrudan hitap ettiği [[conversational-ai|konuşma tabanlı ajanları]] yoluyla bu banda ulaşır. Üçüncüsünün kanıtı en zayıf, doğrudan maruziyeti ise en yüksektir.

Çocukların klavye becerisi sınırlıdır, [[metacognition|metabilişleri]] gelişmektedir ve akıcı bir sistemi bilgili bir kişi olarak görme eğilimleri güçlüdür. Sınıflarda cihaz, çocuk sayısından daha azdır; bu nedenle gerçekçi birim, öğrenci başına bir özel öğretmen değil, bir istasyon, paylaşılan bir ekran veya öğretmen aracılığıyla yürütülen bir iş akışıdır. Yetişkinler ayrıca hiçbir satıcı sözleşmesinin devretmediği yasal ve gelişimsel sorumluluk taşır.

## Kanıt tabanının destekleyebilecekleri

- [[ai-elementary-language-education-review-2026|Hamasha, Boulhrir ve Tiernan]] 31 ilkokul [[language-learning|dil eğitimi]] çalışmasını inceledi. En çok dikkat [[speaking-and-presentation|konuşma]], okuryazarlık ve sözlüğe verilmişti. Az sayıda çalışma dil bilgisini, dinleme anlamayı ya da işaret dilini ele alıyordu ve çoğu sınıf belirtmeden [[qualitative-research|nitel]] ya da [[mixed-methods-research|karma yöntem]] kullanıyordu. Birinci sınıflar için bir dinleme etkinliği seçen bir okul, o beceri ve yaş grubu hakkında kanıt aramalıdır.

- **En güçlü ilkokul dil denemesi mütevazıdır.** İlkokul İngilizcesinde YZ aracılı araçlar üzerine 119 raporun [[meta-analysis-systematic-review|kapsam derlemesi]], 217 ikinci sınıf [[multilingual-learning|İngilizce öğrenenine]] sahip bir küme [[rct|rastgele deneme]] içermektedir. Öğretilen kelimeler üzerinde .38'lik bir etki büyüklüğü bulmuş; standart sözlük ve [[reading-education|okuma anlaması]] üzerindeki etkiler ise anlamsızdır ([[li-zhou-ai-tools-primary-english-scoping-review-2026|Li ve Zhou, 2026]]).

- **Kişiselleştirilmiş kesirler platformu sıradan öğretimi geçemedi.** Beş gün boyunca alışılagelmiş uygulamalar grubu, Mathbot grubuna kıyasla kesir anlamasında anlamlı biçimde daha büyük kazanımlar elde etmiştir. Nihai örneklem, ayrılma ve aykırı değerlerin çıkarılmasının ardından 22 öğrenciydi; karşılaştırma grubu, deney grubunun bir sınıf altındaydı ([[ai-powered-personalized-learning-elementary-fractions-2026|Holman, 2024]]).

- **Havuzlanmış özel öğretim etkileri küçüktür ve kırılgandır.** ABD K-12 okullarında 18 deney ve 11 [[intelligent-tutoring|akıllı özel öğretim sistemini]] kapsayan bir meta-analiz g = 0.271 bulmuştur. Etkiler ilkokulda g = 0.266'da tutunmuş, [[rural-education|kırsal okulların]] yer aldığı çalışmalarda g = 0.146'ya düşmüş ve altı aydan sonra anlamsız bir g = 0.110'a gerilemiştir ([[leite-its-k12-meta-analysis-2025|Leite ve ark., 2025]]).

Ortalama etki olumludur, küçüktür ve ortamdan, süreden ve seçilen sonuçtan etkilenir.

## Özel öğretim ve uyarlanabilir pratik

- **Uyarlanabilirlik tek başına hiçbir şey kazandırmadı.** Bir saha deneyi, 132 ikinci sınıf öğrencisine aynı [[math-education|matematik]] özel öğretmeninin içerik, arayüz, geri bildirim ve ipuçları açısından birebir aynı iki sürümünden birinde 30 dakika süre vermiştir. Yalnızca görev seçimi farklılaşmıştır. Son test puanları farklılaşmamıştır, F(1, 124) = 0.32, p = .574; bildirilen çaba ve zevk de farklılaşmamıştır ([[adaptive-intelligent-tutoring-primary-mathematics-2026|Sibley, Berner ve Schmalfeldt, 2026]]).

- **Kazanımı sisteme değil, eğitime ulaştıran şey eğitimdi.** 19 Brezilyalı kamu okulu sınıfında, eğitimli öğretmenler tarafından öğretilen öğrenciler hem eğitim koşulunda (15.15 puan) hem de eğitim artı sistem koşulunda (12.31) kontrolleri geçmiştir. Sistemin eklenmesi ek bir kazanım üretmemiştir, −4.33, %95 GA [−17.29, 7.23]; öğretmenler işi fotoğraflamanın ve tanıma hatalarını düzeltmenin zaman eklediğini söylemiştir ([[rodrigues-aied-unplugged-numeracy-2026|Rodrigues ve ark., 2026]]).

- **Doz, okuma büyümesini izledi ve doz bir öğretmen kararıydı.** Bir charter okulunda birinci ve ikinci sınıf öğrencileri, kaydedilen dakikaya göre yüksek, düşük ve doz almayan gruplara ayrılmıştır. Yüksek doz, düşük dozu g = 0.56 ile geçmiştir; yüksek doz ile hiç doz almayan arasındaki fark g = 0.65'e ulaşmış ancak p = .026, düzeltilmiş .025 eşiğinin dışındadır. 25. yüzdelik diliminin altındaki öğrenciler g = 0.89 göstermiştir ([[burns-ai-tutor-reading-growth-2026|Burns ve Morton, 2026]]).

Sistem asla tedavinin tamamı değildir. Bir öğretmen onu kimin kullanacağına, ne kadar süreyle kullanacağına ve başarısız olduğunda ne olacağına karar verir.

## Okuma, yazma ve geri bildirim

- **Geri bildirim, öğretmenler onu tartıştığında yazmayı iyileştirdi.** eRevise, beşinci ve altıncı sınıf öğrencilerine argüman [[writing-education|yazımında]] kanıt kullanımı üzerine [[ai-feedback-quality|otomatik geri bildirim]] vermiştir. Sekiz Louisiana parish'ında 34 öğretmen ve 609 öğrenci üzerinden, özellik puanları yalnızca geri bildirimle iyileşmiş; öğretmenlerin içerikli biçimde yanıt verdiği sınıflar daha fazla iyileşmiştir. Kanıt kullanımına ilişkin kavramsal açıklamalar %18.1'den %41.9'a yükselmiştir ([[correnti-erevise-validity-argument-formative-assessment-2026|Correnti ve ark., 2026]]).

- **Uyarlanabilir geri bildirim, iyi hazırlanmış jenerik rehberliği geçti.** Ön kayıtlı bir özneler içi deneyde 155 Alman beşinci ve altıncı sınıf öğrencisi altı kısa planı revize etmiştir; üçü kendi metinleri üzerine LLM geri bildirimiyle, üçü ise yapı, ton ve uzunluk açısından eşleştirilmiş uzman yazımı rehberliğiyle. Plan kalitesinin medyanı jenerik rehberlikte 2'den 3'e, uyarlanabilir geri bildirimde ise 2'den 5'e yükselmiştir ([[ai-feedback-adaptivity-children-plans-2026|Sukjaitham ve ark., 2026]]).

- **Dokuz haftalık bir [[generative-ai|GenAI]] yazma programı derinliği değil duygu durumunu hareket ettirdi.** Doğu Çin'de sınıflara göre atanmış 301 5. ve 6. sınıf öğrencisiyle program, ideal ikinci dil yazma benliğini ve akademik süratlenmeyi yükseltmiş, dil kullanımını iyileştirmiştir. Büyüme [[mindset|zihniyetini]], bilişsel veya metabilişsel etkinliği ya da örgütlemeyi hareket ettirmemiştir; etkiler küçüktür: [[motivation|motivasyon]] için kısmi η² .030, dil kullanımı için .014 ([[genai-writing-program-primary-l2-motivation-engagement|Lu ve ark., 2026]]).

- **Yazmayı model karşılaştırmalarıyla taramak, ölçekte rubrik puanlamasını geçti.** Yedi LLM, 3–6. sınıf bilgilendirici yazılarını mutlak rubrik puanlarına karşı değil, ikili karşılaştırmalarla yargıladı; puanlar araştırmacı değerlendirmeleriyle örtüştü (r = ,59–,73), üç dalgada ortalanan puanlar ELA yeterliğini AUC = ,82–,86 düzeyinde sınıflandırdı ve daha maliyetli modeller [[assessment-validity|geçerliliğe]] çok az şey ekledi ([[llm-comparative-judgment-writing-screening-2026|Mercer & Reed, 2026]]).

Bir çocuğun kendi denemesi üzerine verilen koşula bağlı geri bildirim, jenerik rehberliğin yapamayacağı işi yapar ve bir yetişkin geri bildirimin gündeme getirdiğini devraldığında kazanım büyür.

## YZ okuryazarlığı ve çocukların sohbet robotlarını kendi kullanımları

- **Çocuklar iyi davranan bir sohbet robotuna hızla güvenir.** 63 altı ila 14 yaş arası çocuk, bir ABD kamu okulunda konu sınırlandırılmış bir sohbet robotunu kullanmıştır. %52 genel olarak yanıtlarına güvenmiş, %35 ona bir öğretmen veya arkadaş gibi güvenmiş, yaklaşık üçte biri ona sır anlatabilirdi. Çocuklar güvenilirliği, zaten cevabını bildikleri sorularla sınamıştır ([[vahedian-children-attitudes-ai-chatbot-2026|Vahedian Movahed ve Martin, 2025]]).

- **YZ bilgisi yaşla büyür; güvenlik yargısı büyümez.** 71 on ila 16 yaş arası çocuk arasında temel YZ bilgisi yaşla yükselmiştir, β = 0.17. YZ güvenliğinin ne kadar önemli olduğuna (M = 2.51) ve YZ'nin şu an ne kadar güvenli olduğuna (M = 2.77) ilişkin derecelendirmeler dört puanlı bir ölçeğin orta noktasına yakın kümelenmiş, yaş etkisi yoktur. On iki yaşındaki bir çocuk "eğer iyi arkadaşlarsa o kadar çok gözetleme yapmaz" diye akıl yürütmüştür ([[children-ai-safety-misconceptions-2026|Leisten ve ark., 2026]]).

- **YZ hakkında öğretim büyük ölçülmüş kazanımlar üretir.** YZ'nin kendisini öğreten 16 çalışmanın bir meta-analizi, 3.837 K-12 öğrencisinden 57 etki büyüklüğünü g = 0.892 olarak havuzlamıştır; heterojenlik I² = %94,68'dir. Etkilerinin her biri pozitifti ve eksik sıfır sonuçları için yapılan bir düzeltme, havuzlanmış tahmini anlamlı bıraktı ([[yu-k12-ai-education-ai-literacy-meta-analysis-2026|Yu ve ark., 2026]]).

- **Üst ilkokul yılları için doğrulanmış bir öz bildirim ölçeği vardır.** 15 maddelik YZ Okuryazarlığı [[self-assessment|Öz Değerlendirme]] Anketi, 4. ila 6. sınıflar için YZ hakkında öğrenme, YZ'nin nasıl çalıştığını öğrenme ve YZ ile yaşamı kapsar; CFI = .994 ve alfa = .934'tür. Yazarları bunun gösterilmiş değil, algılanan yetkinliği ölçtüğünü belirtir ([[ai-literacy-self-assessment-questionnaire-primary-2025|Thianwan ve Srikoon, 2025]]).

Burada YZ okuryazarlığı, basitleştirilmiş tek bir [[curriculum-design|müfredat]] değildir. Dokuz yaşındaki birine yönelik çerçeve ile on yedi yaşındaki birine yönelik çerçeve tür olarak farklıdır: genç öğrenen hikâyelere, [[metaphors-and-analogies|analojiye]] ve yapmaya ihtiyaç duyarken, yaş olan bir sistemi eleştirebilir ve bir kararı hesap verebilir.

İlkokul yılları, herhangi bir kademeden daha az kanıt taşır: gözden geçirilen 118 çalışmanın beşi erken çocukluktan ilkokulun alt sınıflarına uzanırken üst ilkokulda yirmi yedi çalışma vardır ve doğrulanmış dokuz aracın hiçbiri YZ ile çalışma sürecini kaydetmez ([[guo-ai-literacy-developmental-paces-2026|Guo ve ark., 2026]]).

Yaş, bir çocuğun aynı konuşmadan ne aldığını değiştirir: aynı beş dakikalık ChatGPT görevi verilen on beş altı ve yedi yaşındaki çocuk, on altı yetişkine göre daha az [[creativity|yaratıcı ıraksama]] üretti ve kontrol ile belirginlik ağları daha zayıf etkinleşti ([[horowitz-kraus-children-chatgpt-cognitive-control-2026|Horowitz-Kraus ve ark., 2026]]).

## YZ okuryazarlığının içeriği ve çalışmaların ölçtüğü şey

25 ampirik ilkokul çalışmasını inceleyen 2025 tarihli bir derleme, bu iddianın içeriğini doldurur: haritaladığı yapı dört boyuttan oluşur ve bunlar çok düzensiz oranlarda öğretilir. [[yim-ai-literacy-primary-schools-review-2025|Yim ve Su (2025)]], 25 çalışmanın 19'unda YZ ile etkileşim kurma konusunda dijital okuryazarlığı, 10'unda [[computational-thinking|bilgisayarsal düşünmeyi]], 10'unda [[ethics|YZ etiğini]] ve yalnızca 5'inde eleştirel veri okuryazarlığını bulmuştur.

Dolayısıyla bir kodlama birimi, dört boyuttan yalnızca birine ulaşır. Dokuz yaşındaki bir çocuğa, eğitim verisinin bir sınıflandırıcının söylediği şeyi nasıl şekillendirdiğini gösterecek boyut, literatürün çoğunlukla atladığı boyuttur. Yim ve Su, bu örüntüyü toplumsal etkileri destekleyici role iten teknik bir çerçeveleme olarak okur.

Birden fazla şeride aynı anda ulaşan bir tasarım mümkündür. Sekiz ile on iki yaşındaki çocuklar yanlış bilgi üzerine bir kaçış oyunu kurdu, öneri taslakları için YZ kullandı ve oyunun içine güvenilmez bir sohbet robotu yerleştirdi; ortalama YZ okuryazarlığı beş puanlık ölçekte yaklaşık 0,6 puan yükseldi ve DigComp'in beş alanının tümü iyileşti ([[karampa-students-game-designers-ai-literacy-2026|Karampa ve ark., 2026]]).

Öğretim [[constructivist|yapılandırmacı]] mantığı izler, ancak kâğıt yerine ajanlarla. 25 çalışmanın 15'inde ajanlar, 8'inde yazılıma odaklı cihazlar, 3'ünde unplugged etkinlikler görünmüştür; Teachable Machine, Jibo, Cozmo ve Alexa, çocukların kod yazmadan bir model eğitmesini sağlar. Çerçeve adını andıran 16 çalışmadan 8'i yapılandırmacılığı veya yapıcılığı, 6'sı ARCS modelini kullanmıştır. Hakemler, kural tabanlı kodlamayı veri odaklı öğrenmeden önce öğreten yaygın sıralamayı sorgular; çünkü [[machine-learning|makine öğrenmesi]] bir çocuktan kural yazmak değil, örnekleri seçkinleştirmesini ister.

Kanıt olarak sayılan şey, öğretilen şeyden daha incedir. 25 çalışmanın 19'unda anketler görünmüştür, çoğu hazır bulunuşluk veya niyet üzerine tek seferlik maddeler biçiminde; 25'in yalnızca 15'i herhangi bir öğrenme sonucu bildirmiştir. Görüşmeler (11) ve yapıt [[rubrics|rubrikleri]] (8) kavramsal anlayışın göründüğü yerlerdi. Bu, yukarıdaki doğrulanmış [[self-assessment|öz değerlendirme]] ölçeğinin altındaki tabandır: algılanan yetkinlik için sağlam bir araç, nadiren gösterilmiş yetkinliği sınan bir literatürde.

Algı ile öğrenme de farklı sorular gerektirir. Tayvan'da [[age-tiered-ai-literacy-guidebooks-2026|Wang, Chuang ve Wu]], 9–12 yaşındaki öğrencilerin ilkokul düzeyindeki bir YZ kılavuzunu, daha büyük öğrencilerin farklı bir baskıyı değerlendirmesinden yaklaşık 30 dakikalık kullanımdan sonra daha olumlu puanladığını buldu. Yaş, baskı ve öğretmen yönlendirmesi birlikte değişti. Bir okul bu puanlamaları denenecek etkinlikleri seçmek için kullanabilir, ardından çocukların bağımsız olarak neler yapabildiğini denetleyebilir.

İlkokul fen araştırmasının sistematik bir haritası, farklı bir korpusdan aynı sorula ulaşır. 2023'ten 2026'nın başına kadar Scopus dizinli 103 yayında [[barokah-ai-elementary-science-review-2026|Barokah, Hermita ve Putra (2026)]], duygusal ve [[regulation|düzenleyici]] alana doğru genişleyen sonuçlar bulurken epistemik sonuçların ince kaldığını bulmuştur. Çalışmaların çoğu çocukların gözlemi akıl yürütmeden ayırt edip edemediğini veya YZ tarafından üretilmiş bir iddianın sınırlarını yargılayıp yargılayamayacağını sormamıştır. Onların [[assessment|değerlendirme]] uyarısı bu band için özgüdür: üst ilkokul performans görevleri kısmi açıklamalar, çizimlar ve jestler üretir; gelişimsel olarak üretken bir yanıtı yanlış işaretleyen bir puanlayıcı, [[formative-assessment|biçimlendirici]] değeri ortadan kaldırır. Her iki literatürdeki katkıda bulunanlar Çin, Birleşik Devletler ve Hong Kong'da yoğunlaşır; ilkokul derlemesi bir cinsiyet farkı ekler, erkekler daha fazla güven ve hazır bulunuş bildirmektedir (Dai ve ark., 2020, Yim ve Su'da aktarıldığı biçimiyle).

## Bu düzeyde önem taşıyan tasarım kararları

[[simulating-students|Simüle edilmiş öğrenci]] fikirleri, bilinen bir yanlılığı olan bir planlama yardımcısıdır: 49 fen dersinde, LLM tarafından üretilen fikirler ilkokul ve ortaokul derslerinde hedef sınıfın bilgi kapsamını ve okuma düzeyini daha sık aştı ve açık bir sınıf düzeyi istek metni çoğu modeli düzeltti ([[llm-simulating-student-scientific-thinking-2026|Nguyen ve Cao, 2026]]).

- **Cihaz düzeyinde değil, sınıf düzeyinde yaygınlaştırın.** İstek metinleri yazan bir öğretmenle paylaşılan bir ekran, çıktıyı yetişkin denetimi içinde tutar; öğretmen aracılığıyla yürütülen bir iş akışı, aracı hiç dokunmayan öğrencilere ulaşabilir. Brezilya'daki unplugged tasarım en net vakadır: çocuklar için kâğıt ve kalem, öğretmen için bir kamera ve bir sunucu.

- **Doğrulama emeğini sayın.** Sayı becerisi deneyindeki öğretmenler hazır alıştırma listelerine değer vermiş, ancak fotoğraflama, bekleme ve tanıma hatalarını düzeltmenin maliyet olduğunu söylemiştir. İş yükü kazanımla negatif biçimde ilişkiliydi; en belirgin biçimde zihinsel talep için, −2.569.

- **Davranışsal anı yetişkinin denetiminde tutun.** [[special-education|Özel eğitim]] literatüründen derlenen 923 vakaya dayalı diyalogda, 11 özel ders uygulamasının en güçlüsü belgelenmiş bir müdahaleyi uzun vadeli planların yalnızca %43,3'ünde karşıladı ve vakada önce çalışmanın doğrulanması öngörüldüğü yerde teselliye yöneldi ([[tutor-case-bench-challenging-behaviors-2026|Park ve ark., 2026]]).

- **Ölçeklendirmeden önce eğitim verin.** Anketlenen 302 Türk ilkokul öğretmeninin yalnızca %19.2'si herhangi bir YZ eğitimi almıştır; eğitim ve kullanım sıklığı, olumlu algılarla en tutarlı biçimde ilişkili değişkenlerdir. İsteklilik (M = 3.98), deneyimin (M = 3.00) çok önündedir ([[cigerci-primary-teachers-perceptions-ai-mathematics-2026|Ciğerci ve Uygun, 2026]]).

- **Kişisel ile paylaşılan bilgi arasındaki sınırı koruyun.** Üretilmiş ders planları, topluluk teminatı taşımadan toplulukça doğrulanmış uygulama gibi görünebilir. Risk, [[pedagogy|pedagojik]] içerik bilgisi hâlâ şekillenen acemilere en ağır biçimde düşer ([[webb-pck-genai-2026|Webb ve ark., 2026]]).

- **Bir YZ gözlemcisi, değerlendirmenin değil mesleki yargının girdisidir.** TEACH Primary çerçevesiyle puanlanan 12 ilkokul sınıf videosunda, sekiz LLM uç noktası sertifikalı uzmanlarla tam anlaşmada %55'i aşan oranda ayrıştı, yinelenen çalıştırmalar geniş ölçüde değişti ve güvenilir modeller çoğu zaman en az doğru olanlardı — çünkü sürdürülen öğrenci [[self-regulated-learning|öz düzenlemesi]] yerine açık sözel ipuçlarına itibar ettiler ([[melo-llm-classroom-observation-teach-2026|Melo ve ark., 2026]]).

- **Modeli seçmeden önce verinin nerede yaşayacağına karar verin.** Yalnızca okul ağında erişilebilen ve dış trafiğin yasak olduğu 1B ile 13B parametre arası okulda barındırılan küçük bir [[llm|dil modeli]], mimari [[privacy|gizlilik]] karşılığında akıl yürütme derinliğinden ödün verir. Sınama, liderlerin çocukların verisine ne olduğunu açıklayıp kontrol edip edemediğidir ([[zulfiqar-iqbal-local-ai-infrastructure-slms-primary-2026|Zulfiqar ve Iqbal, 2026]]).

- **[[equity-in-ai-education|Eşitlik]] kaldıraç olarak erişime değil, becerilere bakın.** Hollanda'da 4.497 6. sınıf öğrencisi arasında, dijital okuryazarlık YZ kullanımının yoğunluğu değil, arka plan ile [[learning-gains|başarı]] arasındaki bağı aracılık etmiştir ([[ai-divide-ses-personality-primary-education-2026|Wang ve ark., 2026]]).
- Güney Kore'de bilgisayar bilimi geçmişi az olan sekiz ilkokul öğretmeni altı ay boyunca iki haftada bir araya geldi ve araç seçmekten kendi sınav üreticilerini, veri toplama uygulamalarını ve konuşma ortaklarını inşa etmeye geçti ([[noh-curators-creators-vibe-coding-cop-2026|Noh, 2026]]). Tek seferlik teknoloji eğitimini, sonrasında geri dönmedikleri bir şey olarak anlattılar; değişimi ise küçük başarılı deneyimlere ve tamamlanmamış işi getirebilecekleri sürekli bir yere bağladılar.

**İstek metni yazma, ilk ortaya çıkan okuryazarlık boşluğudur.** Yedi ile on iki yaşındaki çocuklar beş günlük bir çevrimiçi atölyede Teachable Machine'de model eğitti, üretken araçlarla medya üretti ve YZ'nin toplumsal sonuçlarını tartıştı; tekrarlayan zorluk belirtimdi: bir aracın üzerine işleyebileceği kadar kesin biçimde ne istediklerini söyleyemiyorlardı ([[famaye-children-ai-literacy-online-workshop-2026|Famaye, Abimbade ve Adisa, 2026]]). Yazarlar bu mücadeleyi bir kullanılabilirlik sorunu değil, bu yaşta YZ okuryazarlığının özü olarak okur. Yanlılık oturumları bir yanlılık bulgusu üretmedi; atölyeyi bunun için kaynak göstermeden önce bilinmesi gereken bir nokta.

## Bağlantılar

İlkokul eğitimi [[k-12|K-12]]'nin içinde yer alır ve onun [[educational-policy-ai|politika]] ve öğretmen kapasitesi sorunlarını devralır, ancak gelişimsel kısıtlamalar kendisine özgüdür. Bitişik [[early-childhood-elementary-ai-education|erken çocukluk]] literatürü, oyunun ve yetişkin [[scaffolding|iskelelemesinin]] baskın olduğu anaokulunu ve ilk okul yıllarını kapsar. [[secondary-education|Ortaöğretim]] yaklaşık on bir yaşta başlar; orada konu birimleri ve [[summative-assessment|sınavlar]], tek öğretmenli sınıfın yerini alır.

## Uygulama için çıkarımlar

**Öğretmenler için**

- Önce dil veya matematik hedefini koyun, sonra araç işlevini seçin. YZ desteği, bir görevin yerini almak yerine ona girdiğinde işe yaramıştır.
- Uyarlanabilir pratiği kısa, kayda geçirilmiş bir istasyon olarak çalıştırın ve dakikaları sınıf benimseme değil, çocuk başına kontrol edin.
- Çocukların bir sohbet robotunu kullanmalarına izin vermeden önce, onun ne olduğunu ve yazdıklarını kimin görebileceğini onlara sorun.

**Okul liderleri için**

- Yerel barındırma kararının ikinci ve üçüncü yılının maliyetini hesaplayın: yamalar, yedekleme ve ona sahip çıkan teknisyen.
- Dolaşıma çıkan her YZ taslağı plan veya yorum setine adı konulmuş bir inceleyici atayın ve inceleme zamanını planlayın.
- Bir okuma veya matematik aracını, standart ve yakın ölçütleri birlikte kullanarak yargılayın.

**Araştırmacılar için**

- Etki büyüklüklerinin yanında dozu, sınıf bandını ve uygulama desteğini bildirin; ilkokul çalışmalarının çoğu üçünden birini atlar.
- Tasarımda aracı yetişkin iş akışından ayırın; her ikisini de sınan denemede eğitim ve sistem etkileri ayırt edilemezdi.
- Yalnızca son test puanlarını değil, süreci ölçün. Soru günlükleri, revizyon kayıtları ve diyalog rubrikleri, [[self-report-measures|öz bildirim]] ölçeklerinin yakalayamayacağı şeyi yakalar.

## Yaygın yanlış anlamalar

- **"Uyarlanabilir demek daha iyi demektir."** Uyarlanabilirlik bir mekanizmayı adlandırır, bir sonucu değil: görev zorluğunu ayarlayan ikinci sınıf özel öğretmeni, son test puanlarını sabit sıradan istatistiksel olarak ayırt edilemez duruma getirmiştir, F(1, 124) = 0.32, p = .574.

- **"Programın öğrettiği maddeler üzerindeki kazanım öğrenmeyi kanıtlar."** İlkokul İngilizcesi deneyinde avantaj, müdahalenin kapsadığı kelimelerde ortaya çıkmış; standart sözlük ve okuma anlamasında ise kaybolmuştur.

- **"Çocuklar sohbet robotlarına sağlıklı bir kuşkuculukla yaklaşır."** Yukarıdaki çalışmada güven hızla oluşmuştur: çoğunluk sistemin yanıtlarını kabul etmiş, üçte birden fazlası ona bir öğretmen veya bir arkadaş gibi davranmıştır.

- **"Küçük çocuklar aynı YZ okuryazarlığı müfredatının daha kolay bir sürümünü alır."** Bantlar arasında değişen şey görevin türüdür, zorluğu değil: erken dönemde hikâyeler ve yapma, sonraki dönemde eleştiri ve hesap verebilirlik.
