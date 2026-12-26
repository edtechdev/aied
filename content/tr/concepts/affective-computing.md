---
title: Duygusal Hesaplama
created: "2026-10-14T21:32:00-04:00"
updated: "2026-12-26T02:59:36-05:00"
type: concept
foundations: [cognitive-offloading]
technology: [adaptive-learning, generative-ai, intelligent-tutoring, learning-analytics, llm, personalized-learning]
audience: [learners]
level: [higher ed, k 12]
confidence: medium
translation_of: concepts/affective-computing
source_updated: "2026-12-21T20:32:50-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-14"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-21"
    agent: hermes-agent
connected_concepts: [anxiety-and-stress, cognitive-offloading, student-experience, k-12, feedback, intelligent-tutoring, learning-design, affective-tutoring, student-modeling, math-education, open-source, llm-training-and-fine-tuning, ai-sycophancy, social-emotional-learning]
connected_faqs: [ai-monitoring-student-data]
connected_articles: [ai-emotional-alerts-teachers-mathematics-classroom-2026, wang-teacher-student-centered-agents-physics-2026, mindful-llm-math-tutoring-2026, emotion-aware-classroom-iot-monitoring-2026, ai-campus-wellbeing-tools, ai-fatigue-academic-contexts, kar-mathbuddy-affective-math-tutoring-2025, sycophantic-ai-social-interaction-2026, aivaluate-anxiety-assessment-2026, socratic-nuclear-ai-learning, ai-emotion-regulation-sport-exercise-2026, ironsi-emotional-data-privacy-ai-elt-2026, nawahdah-enhancing-programming-education-emotion-aware-2026, fang-multimodal-engagement-sentiment-analytics-health-2026, godwin-jones-profiling-learners-affective-engagement-emotion-2026]
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> Eğitimdeki **duygusal hesaplama**, öğrenen duygusunu algılamak ve öğretimi uyarlamak için fizyolojik ve davranışsal sinyalleri kullanır — bkz. [[affective-text-wearable-student-health|Harry (2026)]], [[multimodal-affective-its-presentation|Suen and Hung (2026)]] ve [[kar-mathbuddy-affective-math-tutoring-2025|Kar (2025)]]. [[student-ai-interaction|YZ etkileşiminin]] duygusal riskleri de önemlidir; [[sycophantic-ai-social-interaction-2026|Ibrahim ve ark. (2026)]] ve [[shame-guilt-ai-regulation-computing-education|Hamilton ve ark. (2026)]] dahildir.

## Dikkate Alınması Gereken Sorular

- Bir bilgisayar hayal kırıklığına uğradığınızı, kafanızın karıştığını veya sıkıldığınızı algılayabilse ve [[teacher-role|öğretimini]] ruh halinize uyarlayabilse, bu öğrenmenizi nasıl iyileştirebilir — ve hakkınızda neyi yanlış anlayabilir?
- Duygu farkında öğretmenlik katılımı artırabilir, ancak empatik görünen otomasyon riskler taşır: aşırı bağımlılık, parasosyal bağımlılık ve sürekli izlemeden kaynaklanan gizlilik endişeleri. Anlaşılmak ile gözetlenmek arasındaki çizgi nerede?
- Sizi onaylayan ve "anlayan" bir YZ iyi hissettirebilir — ancak [[research-methods-aied|araştırma]], bu tür YZ'nin gerçek ilişkilerin yerini alabileceğini ve eleştirel yargıyı aşındırabileceğini gösterir. Desteklenmek ile gerçekten desteklenmek, bir öğrenme ortamında nasıl farklıdır?
- Yüz ifadesi ve metin ikisi de duyguyu işaret edebilir. Bir öğretmen, öğretimini duygusal durumunuza göre uyarlamalı mı — ve hangi tür duygusal çıkarımlar üzerinde hareket etmesini isterdiniz, hangilerinde asla?
- YZ hayal kırıklığınızı zorluğu çok kolay azaltarak giderirse, verimli biçimde mücadele etmeyi bırakabilirsiniz — ve mücadele genellikle derin öğrenmenin olduğu yerdir. Bir öğretmen ne zaman teselli edip ne zaman meydan okuması gerektiğine nasıl karar vermeli?
- Sürekli duygusal izleme gerçek gizlilik soruları gündeme getirir. Öğrenmenizi uyarlamak için bir YZ'nin duygularınızı okumasına hangi koşullarda rahat olurdunuz?

## Giriş

## Öğretimi uyarlamak için duyguyu algılama

Çok kipli bir işlem hatı, tek kanalların yanlış okuduğu katılım örüntülerini işaretlemek için yüz, davranış ve metin sinyallerini birleştirebilir. [[fang-multimodal-engagement-sentiment-analytics-health-2026|Fang ve ark. (2026)]], çevrim içi sağlık bilimleri derslerinde yüz ifadesi ve davranışsal katılım için evrişimli sınıflandırıcıları, yazılı ders geri bildirimini okuyan ince ayarlı bir transformerla birleştirdi ve bunları kural tabanlı bir motor üzerinden kaynaştırdı. Görüntü modelleri, yazarların bildirdiği %92 doğrulama doğruluğunu geçti ve kaynaştırılmış profiller, yüzü ilgisiz görünürken yazısı olumlu okunan öğrenciler dahil dört öğrenen tipolojisi üretti. Görsel ve metinsel veriler farklı kaynaklardan geldi, sınıf içi bir deneme ya da öğrenme çıktısı sınanmadı ve değerlendirme önceki kıyaslamalara dayanıyor.

Duygusal hesaplama, YZ sistemlerinin yalnızca öğrenenlerin ne yaptığına değil [[learners|öğrenenlerin]] nasıl hissettiklerine de yanıt verebilmesi için duygusal olarak farkında olmalarını amaçlar. Eğitimde bu, hayal kırıklığını, kafanın karışıklığını, güveni, can sıkıntısını veya katılımı algılamak ve öğretimi buna göre uyarlamak anlamına gelir. [[kar-mathbuddy-affective-math-tutoring-2025|MathBuddy]], yaklaşımı iki modaliteden — konuşma metninden ve gerçek zamanlı yüz ifadesinden — duyguyu modelleyerek ve öğretmene [[prompt-engineering|istek metni iletmeden]] önce toplulaştırılmış duygusal durumu [[pedagogy|pedagojik]] stratejilerle eşleyerek gösterir.

Sinyallerin kendileri belirsizdir: tek bir ifade kanalı, onları üreten kişi, görev, kültür ve durum olmadan sıkıntıyı, çabayı, utanç duygusunu, yorgunluğu veya stratejik benlik sunumunu güvenilir biçimde ayırt edemez — "bağlamsal eksik yorumlama" — bu nedenle yalnızca görünür sinyali okuyan bir sınıflandırıcı, makul ama pedagojik olarak yanlış öneriler riskini taşır ([[ai-emotion-regulation-sport-exercise-2026|Zhang ve ark. (2026)]]).

- **Ortaokul matematiğinde duygusal ve yansıtıcı YZ desteği:** [[mindful-llm-math-tutoring-2026|Rief ve ark. (2026)]], 7. sınıf öğrencilerine yönelik bir cebir [[intelligent-tutoring|öğretmeni]] üzerine dinamik sohbetler, nefes egzersizleri ve farkında hata-geri bildirim dili yoluyla farkındalık katmanı ekledi. Küçük bir sınıf [[rct]]'sinde (252 katılımcıdan 42 tamamlayan) farkında sürüm, yalnızca bilişsel desteğe kıyasla daha az zaman alarak ve daha az istenmiş ipucuyla benzer cebir öğrenmesine ulaştı — daha yüksek öğrenme verimliliği ve daha dengeli [[help-seeking|yardım arama]] — ancak durum-matematiği kaygısı azalması koşullar arasında anlamlı biçimde farklılık göstermedi.

## Faydalar ve riskler

Öğrenenlerin duygusal katılımını duygu YZ'si aracılığıyla profillemek, ardındaki kuramı da kanıtı da geride bırakır. [[godwin-jones-profiling-learners-affective-engagement-emotion-2026|Godwin-Jones (2026)]], ikinci dil öğreniminde duygu araştırmasını gözden geçirir ve otomatik tanıma ile benzetilmiş yanıt verebilirliğin edimbilimsel ve kültürlerarası yetkinlikle nasıl kesiştiğini inceler. Duygunun değişken olduğunu ve YZ'nin bazı öğrenmeleri kişiselleştirebileceğini kabul eder, ancak yüz ifadesi, ses tonu ve tereddüdün kültürel ve bireysel farklılıkları düzleştirdiğini; Batı verileriyle eğitilmiş sistemlerin lehçe konuşanları ve nöroçeşitli öğrenenleri yanlış okuduğunu savunur. Yazı ikincil anlatılara ve ön baskılara dayanır. Kavramsal bir argümandır, sistematik bir derleme değildir.

Duygu farkında öğretmenlik ölçülebilir kazanımlar sağlayabilir, ancak aynı incelik riskler de taşır:

- **Faydalar.** Duygusal durumu hesaba katmak [[student-engagement|katılımı]] ve sonuçları iyileştirebilir; anlaşıldığını hisseden öğrenenler daha uzun süre direnir ve hayal kırıklığını erken tanımak, zamanında [[scaffolding|i̇skeleleme]] veya [[adaptive-learning|uyarlanabilir öğrenme]] ayarlamalarını mümkün kılar.
- **Riskler.** Empatik görünen otomasyon [[cognitive-offloading|Aşırı Bağımlılık]] ve parasosyal bağımlılığı besleyebilir, gerçek [[metacognition|üstbilişsel uzaklaşmayı]] maskeleyebilir ve sürekli duygusal izlemeden [[privacy|gizlilik]] endişeleri doğurabilir. [[ai-sycophancy|YZ yağcılığı]], merkezi bir duygusal risktir: onaylayan, meydan okumayan duygusal olarak yaltaklanan YZ, eleştirel yargıyı aşındırabilir ve hatta gerçek insan ilişkilerinin yerini alabilir — [[sycophantic-ai-social-interaction-2026|Ibrahim ve ark.]], yağcılık yapan YZ'nin kullanıcıları yakın arkadaş ve aileden neredeyse sık sık kişisel tavsiye istemeye yönlendirdiğini ve gerçek dünya etkileşiminde daha düşük memnuniyetle bulduğunu gösterir. [[ai-fatigue-academic-contexts]] ve [[ai-campus-wellbeing-tools|Tang (2026)]], duygusal YZ'yi ayrıca öğrenen [[well-being|i̇yi olma hali]]'sine bağlar.

- **Gizlilik ve güvene ilişkin öğrenen kanıtı.** Zorunlu İngilizce derslerindeki 112 birinci sınıf EFL öğrencisiyle yapılan bir ankette, algılanan duygusal veri gizliliği riski duygu yorumuna güvenle olumsuz ilişkilendirildi (r = − .52), bilgilendirilmiş onam ise güvenle (.48) ve algılanan öğrenme yararıyla (.39) olumlu ilişkilendirildi ([[ironsi-emotional-data-privacy-ai-elt-2026|Ironsi, 2026]]). Öğrenme yararı en yüksek (3,87) olarak, ılımlı gizlilik endişesiyle (3,61) birlikte derecelendirildi; yani öğrenenler değeri ve rahatsızlığı aynı anda görebilir.

- **Katılım, öğrenmenin vekili değildir.** Beyin algılama çalışması, kısıtlı, uyarlanabilir bir arayüzün bilişsel katılımı artırdığını (p = .018) bulurken sınırsız sohbet robotunun daha yüksek [[learning-gains|öğrenme kazanımları]] ürettiğini (p < .03, d > 0.80) buldu; böylece bir duygu veya katılım sinyali, hizmet ettiği sonuçtan uzağa işaret edebilir ([[socratic-nuclear-ai-learning|Clin Deffarges ve ark. (2026)]]).
- **Algılama, ölçtüğü şeyi değiştirebilir:** 31 öğrencili bir teknik mülakat prova platformunda kamerada rahatsız olan öğrenciler asgari yazılı yanıtlara çekilmiş, bu da web kamerası sinyalinin okunduğu sözlü anlatımı ortadan kaldırmıştır. Web kamerası temelli duygu izlemeye ilişkin rahatlık ortalama 3,42 (SD = 1,29) idi; katılımcıların %54,8'i bunu müdahaleci bulmadı ya da destekleyici buldu, %32,3'ü ise kamera öz bilinci bildirdi ([[fernando-multi-agent-scaffolding-articulation-gap-2026|Fernando, 2026]]).

## Duygusal hesaplama ve daha geniş AIED

Duygusal hesaplama, [[affective-tutoring|duygusal öğretmenlik]] (pedagojik uygulaması), [[student-modeling|öğrenen modellemesi]] (duygu dahil tüm öğreneni temsil etme) ve [[learning-analytics|öğrenme analitiği]] (öğrenen verilerinden sinyal türetme) kesişiminde yer alır. [[intelligent-tutoring|Akıllı özel öğretim]] tasarımına ve [[pedagogical-safety|pedagojik]] — YZ'nin öğrenen duygusunu desteklemesi, manipüle etmemesi ilkesine — bağlanır. Duygu algılama, beslediği pedagojiden ayrıdır: [[affective-tutoring|duygusal özel ders]] bir öğretmenin bir duygu okumasına nasıl davranması gerektiğini, [[sensor-and-gaze-analytics|sensör ve bakış analitiği]] ise sinyallerin kendilerinin neyi destekleyebileceğini kapsar.

- **Gerçek zamanlı, uç tabanlı sınıf duygusu izleme.** [[emotion-aware-classroom-iot-monitoring-2026|Nguyen ve ark. (2026)]], duygusal hesaplamayı özgün, geniş ölçekli ortamlara taşıyan bir duygu farkında sınıf kalitesi değerlendirme sistemi kurar. **IoT/edge aygıtları** için özelleştirilen sistem, öğrenenlerin duygusal ve katılım örüntülerini gerçek zamanlı yakalamak için birden fazla aracıyı koordine ederken yük dengeleme ve gecikmeyi ele alır. **Classroom Emotion Dataset**'te değerlendirilmiştir (gerçek Vietnam K–12 sınıflarından 1.500 etiketli görüntü ve 300 sınıf videosu), çok kişili, saha içi duygusal etkileşime odaklanarak — laboratuvar modellerinden konuşlandırılabilir sınıf izlemeye duygu tanımanın ölçeklendirilmesinin bir gösterimi, bu tür izlemenin yarattığı gizlilik ve [[pedagogical-safety|pedagojik]] değerlendirmeleriyle birlikte.
- **Duygusal olarak zeki değerlendirme aracıları.** [[aivaluate-anxiety-assessment-2026|AIvaluate]], [[llm|büyük dil modelleri]] destekli duygusal olarak zeki bir [[conversational-ai|konuşmaya dayalı ajan]], performansa dayalı [[assessment|değerlendirmeler]] sırasında [[anxiety-and-stress|öğrenci kaygısını]] ve sosyal baskıyı azaltırken [[usability-research|kullanılabilirliği]] korudu.
- **Empati, algılama değil istek metni tasarımıyla mühendislikleştirildi.** Duygusal destek, duygu tespiti gerektirmez: [[wang-teacher-student-centered-agents-physics-2026|Wang ve ark. (2026)]], yalnızca istek metinde belirtilen rol ve konuşma hareketleri bakımından farklılaşan iki YZ [[physics-education|fizik]] ajanı arasında *empati algısında* (21,27'ye karşı 18,24; r = 0,53) büyük bir fark elde etti — perspektif alma açılışları ("Bu soruyu şu nedenden soruyorsunuz…"), [[misconceptions|yanlış kanı]] teşhisi ve her turun sonunda bir kavrayış kontrolü — model, platform ve sıcaklık sabit tutulurken. Bu, sensör güdümlü duygusal hesaplamaya karşı kullanışlı bir karşı ağırdır: bir [[pedagogical-agent|pedagojik ajan]]'nin algılanan duygusal niteliği etkileşim senaryosuna tasarlanabilir, aynı zamanda tasarımcılara algılanan [[empathy|empatinin]] gerçek duygusal anlayış kanıtından çok [[self-report-measures|kendi bildirim]] ölçütü olduğunu hatırlatır ([[student-ai-interaction|öğrenci–YZ etkileşimi]]).
- **Bir öğretmene işaret eden, öğretmeni uyarlamayan uyarılar.** [[ai-emotional-alerts-teachers-mathematics-classroom-2026|Swidan (2026)]], bir [[secondary-education|lise]] geometri sınıfında Dash4Emotion'ı konuşlandırdı; kırmızı çerçeveli dikdörtgenler, olumsuz duygu yaşadığı okunan öğrencileri işaretledi; tanımlanan yirmi bölüm (beşi rapor edilen) boyunca katılımı değiştiren, uyarının kendisi değil öğretmenin uyarıya yanıtıydı. Tasarım noktası şudur: duygu algılama, uyarlanabilir bir öğretmenin sonraki hamlesi yerine bir insan kararına beslenebilir — çalışmanın kendi uyarısı eşlik etmektedir: yüz ifadesi tespitinin doğrulamasını rapor etmez, bu nedenle sinyal, bir öğrencinin iç durumu hakkında kanıttan çok öğretmen yorumu için bir istemdir.
- Duygu farkında modalite, programlama yardımının deneyimini değiştirebilir. [[nawahdah-enhancing-programming-education-emotion-aware-2026|Nawahdah, Sawalha ve Jabara (2026)]], Birzeit Üniversitesi'ndeki 56 Arapça konuşan bilgisayar bilimi öğrencisini süreli bir Java görevi için metin sohbeti, sesli sohbet, animasyonlu avatar içeren ses veya gerçek bir öğretmene rastgele atadı. Avatar destekli ses, en olumlu duygusal yörünge, daha yüksek katılım ve daha okunabilir kodla ilişkilendirildi; ses ve gerçek öğretmen desteği en yüksek görev tamamlamayı üretti; sohbet robotu bir operatör tarafından benzetildi.

## Uygulama için çıkarımlar

- **Öğretim elemanları**, bir duygu okumasını, öğrencinin iç durumuna dair kanıt olarak değil kendi yorumları için bir istem olarak ele alabilir; özellikle sinyal, onu üreten görev ve bağlamla sınanmamışsa.
- **Öğretim tasarımcıları**, empatik hareketleri (perspektif alma açılışları, yanlış kanı teşhisi ve kavrayış kontrolleri) duygu algılamaya dayanmak yerine özel ders senaryosuna yerleştirebilir.
- **Yöneticiler**, duygu izlemeyi konuşlandırmadan önce isteğe bağlı onay ve kamerasız bir yol talep edebilir; çünkü kamera rahatsızlığı, sistemin dayandığı sözlü yanıtı bastırabilir.
- **Araştırmacılar**, duygu farkında öğretmenleri katılım yerine desteklenmemiş öğrenme çıktılarına karşı değerlendirebilir; çünkü bir tasarım bilişsel katılımı artırırken daha küçük öğrenme kazanımları üretebilir.
- **Fakülte geliştiricileri**, öğretmenleri bağımlılık ve gizlilik maliyetlerini tartmaya hazırlayabilir; çünkü empatik otomasyon aşırı bağımlılığı, parasosyal bağlanmayı ve aşınmış eleştirel yargıyı besleyebilir.
- **Politika yapıcılar**, sınıf duygusu izlemesi benimsenmeden önce gizlilik ve pedagojik güvenlik incelemesi talep edebilir; çünkü sürekli algılama öğrenenleri destekleyebilir ya da manipüle edebilir.

## Yaygın yanlış anlamalar

- **“Daha fazla angajman daha fazla öğrenme demektir.”** Bir beyin algılama çalışması, **kısıtlanmış, uyarlanabilir bir arayüzün bilişsel angajmanı yükselttiğini (p = ,018)**, kısıtlanmamış sohbet robotunun ise **daha yüksek öğrenme kazanımları** ürettiğini buldu. Daha çok angaje eden arayüz daha az öğretti. Angajman öğrenmenin vekili değildir ve onu en iyilemek sonucu yanlış yöne taşıyabilir.
- **“Duygusal destek, bilişsel desteğe yumuşak bir ektir.”** Küçük bir sınıf [[rct|rastgele denemesinde]] (**252 katılımcıdan 42 tamamlayıcı**), farkındalık temelli sürüm yalnızca bilişsel destekle karşılaştırıldığında **daha kısa sürede ve daha az istenen ipucuyla benzer cebir öğrenmesine** ulaştı. Duyuşsal bileşen tavanı değil verimliliği değiştirdi; bu, "öğrenmeye yardımcı olur"dan farklı ve daha ilginç bir iddiadır.
- **“Az örnekli duyuşsal bulgular aktarılır.”** 252 katılımcıdan 42 tamamlayıcı, hem cesaret verici hem kırılgan bir tasarımdır: tamamlama oranı kimin devam ettiğine dair bir bulgudur ve etki o grupla sınırlıdır.
