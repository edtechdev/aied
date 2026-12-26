---
title: Bağlamsal Öğrenme
created: "2026-10-14T21:58:00-04:00"
updated: "2026-12-26T02:59:36-05:00"
type: concept
foundations: [ai-education, learning-design]
pedagogy: [constructivist, experiential-learning, learning-theories, situated-learning, sociocultural-learning]
confidence: high
translation_of: concepts/situated-learning
source_updated: "2026-12-15T20:30:00-05:00"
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
connected_concepts: [learner-identity, learning-theories, constructivist, experiential-learning, embodied-learning, distributed-cognition, collaborative-learning, adaptive-learning, personalized-learning, teacher-role, learning-design, ai-education, virtual-and-augmented-reality]
connected_articles: [ai-cosmos-agentic-infrastructure-situated-learning-2026, vargas-situated-learning-ai-review-2024, genai-educational-outcomes-meta-analysis, li-ai-science-situated-learning-teachers-2025, raffaghelli-situated-ai-ethics-2026, vargas-ai-catalyst-situated-learning-2026, yasar-llms-iterative-pedagogical-design-2026, yan-domain-grounded-heritage-chatbot-2026, sun-responsibility-orientations-professional-judgment-2026]
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> **Bağlamsal Öğrenme** — öğrenmenin yalıtılmış, bağlamdan soyutlanmış bir eylem değil, özgün etkinliklere, bağlamlara ve kültürlere katılım yoluyla gerçekleştiğini ileri süren; köklerini Lave ve Wenger’ın (1991) 1990’ların başındaki çalışmalarına dayandıran kuram. Bilgi, [[learners|öğrenenler]] ve akranları [[collaborative-learning|uygulama toplulukları]] içinde birlikte inşa edilir ve acemiler meşru çevresel katılım yoluyla öğrenir — bir topluluğun çevresinden merkezine doğru ilerledikçe uzman üyelerinin kültürünü, dilini ve uygulamalarını benimser. Vurgu, gerçek dünya durumlarında yaparak öğrenme üzerindedir; burada [[assessment|değerlendirme]] görevin kendisinden doğar, ondan ayrı değildir.

## Dikkate Alınması Gereken Sorular

- Gerçekten iyi bildiğiniz bir şeyi — bir beceriyi, bir zanaatı, bir el sanatını — düşünün. Bunu çoğunlukla soyut öğretimden mi yoksa o işi yapan gerçek bir topluluğa katılmaktan mı öğrendiniz? Bu, bilginin aslında nerede yaşadığı konusunda ne ima eder?
- Lave ve Wenger, acemilerin “meşru çevresel katılım” yoluyla öğrendiğini anlatır — bir uygulama topluluğunun kenarından başlayıp içe doğru ilerleyerek. Böyle bir yeni geleni nerede gözlemlediniz (ya da kendiniz öyle biri oldunuz) ve çevreden merkeze geçmesini ne sağladı?
- Bilgi özgün bağlamlara “yerleşik” ise bu, öğrenmeyi bilerek gerçek dünya durumlarından ayıran geleneksel sınıf — ve bağlamdan soyutlanmış içerik sunmak üzere tasarlanmış YZ araçları — için ne anlama gelir?
- Uyarlanabilir bir sistem ya da benzetim, öğrenmeyi özgün uygulamada nasıl temellendirebilir, onu bağlamından çekip çıkarmak yerine?
- [[research-methods-aied|Araştırma]], YZ kaynaklı öğrenmenin gerçek bağlamlara yerleştirilmesinin önündeki engeller olarak neleri gösteriyor ve bunlardan hangilerini kendi kurumunuzda gördünüz?

## Giriş

Bağlamsal öğrenme, [[learning-theories|öğrenme kuramları]] içindeki etkinlik ve bağlam kuramlarından biridir. Vygotskycu temaları sosyal inşayı üzerine alır, ancak “yapma” ile “öğrenme”nin sıkı bütünleşmesine ve uygulama topluluklarının önemine güçlü bir vurgu ekler. Bir eğitim duruşu olarak, kendi gerçekliğine ilişkin becerilerin edinilmesi ve bilginin özümsenmesi için kilit bir öğe olarak öğrencinin [[sociocultural-learning|sitososyokültürel]] bağlamını öne çıkararak geleneksel, standartlaştırılmış okulla yüzleşir.

Eğitimde YZ literatüründe bağlamsal öğrenme, [[ai-education|eğitimde YZ]] için bir tasarım merceği sağladığı için önemlidir: [[adaptive-learning|uyarlanabilir sistemler]], özgün senaryolarda [[intelligent-tutoring|YZ mentorluğu]] ve [[virtual-and-augmented-reality|sürükleyici]] [[simulation|benzetimler]], YZ kaynaklı eğitimi gerçek dünya bağlamlarına temellendirebilir; karşılığında bağlamsal öğrenme, YZ’ye özgün uygulamada ve karmaşıklıkta anlamlı bir çapa sunar. İkisi yaygın biçimde birbirini tamamlayıcı olarak ele alınır ve insan rehberliği [[ethics|etik]] temellendirme için gerekli olmaya devam eder.

- **Materyalin kendisini bağlamsallaştırmak da bir bağlamsal öğrenme hamlesidir.** DagFlow-AI, öğrencinin kendi belirttiği ilgi alanı etrafında kurulmuş bir istatistik veri kümesi üretir (bir vaka çalışması, bir öğrencinin iklim değişikliği ve sağlık kaygısını kullanmıştır) ve öğrenme hedefleri ile beceri düzeyini sabit tutar ([[arthur-dagflow-agentic-synthetic-data-statistics-2026|Arthur ve ark., 2026]]). *Veriyi* öğrenene uyarlamak, açıklamayı uyarlamak yerine, uygulama bağlamını bağlamsallaştırılması gereken şey olarak ele alır. Yazarlar sınırı kabul eder: sentetik veri, veri toplama, ölçme veya çalışma tasarımını öğretemez; bu nedenle bağlam öğrenen için gerçektir, dünya için değil.

## YZ için bir tasarım merceği olarak bağlamsal öğrenme

Araştırma, bağlamsal öğrenmeyi yalnızca soyut bir kuram olarak değil, eğitimde YZ için somut bir tasarım ve değerlendirme çerçevesi olarak ele alır:

- **Fırsatlar ve engeller.** Üç on yıla yayılan 60 makaleden oluşan bir PRISMA [[meta-analysis-systematic-review|sistematik derlemesi]], YZ’nin bağlamsal öğrenmeyi güçlendirebileceğini buluyor — öğrencilerin değişen ihtiyaçlarına göre uyarlanmış sistemler, özgün senaryolara yerleştirilmiş YZ mentorluğu, idari görevlerin otomasyonu ve veri kaynaklı öğretmen desteği yoluyla — oysa başlıca engeller geleneksel okulun tek yönlü pasif öğrenmesi, önceden tanımlanmış sonuçlara aşırı vurgu ve öğretmenlerin sınırlı bağlamsal bilgisidir. İnsan rehberliği etik temellendirme için gerekli olmaya devam eder. ([[vargas-situated-learning-ai-review-2024|Vargas, 2024]])
- **YZ, eğitimi gerçekliğe bağlayan bir katalizör olarak.** YZ, eğitimi gerçeklikle ve özgün bağlamlarla bağlayarak, gerçek dünya senaryolarına temellendirilmiş öğrenmeyi mümkün kılarak bağlamsal öğrenme için bir *katalizör* görevi görebilir. ([[vargas-ai-catalyst-situated-learning-2026|Vargas and Chiappe, 2026]])
- **Özgün araştırmada aracı yapıtlar.** [[science-education|Fen öğrenimi]]’nde YZ araçları ([[virtual-labs|sanal laboratuvarlar]], benzetimler, YZ mentorluğu), okul, gerçek dünya ve disiplinler arası bağlamlar arasında dijital uygulama topluluklarını ve sınır geçişini mümkün kılarak bağlamsal öğrenmeyi genişleten “aracı yapıtlar” işlevi görür — öğrencileri “bilgi öğrenenlerinden” “bilim uygulayıcılarına” dönüştürür. ([[li-ai-science-situated-learning-teachers-2025|Li, 2025]])
- **[[design-based-research|Tasarım temelli]] öğrenmede bağlamsal değerlendirme.** [[yasar-llms-iterative-pedagogical-design-2026|Yaşar ve ark. (2026)]], çalışmalarını bağlamsal öğrenme kuramına ve yinelemeli tasarım [[pedagogy|pedagojiler]]’sine dayandırdı ve öğretmen, akran değerlendiricisi ve hibe değerlendiricisi rolleri üzerinden 80 öğrenci tasarım afişini değerlendirdi. Role duyarlı [[prompt-engineering|istek metniyle yönlendirme]], nitelikçe farklı değerlendirici [[feedback|geri bildirimler]] üretti — öğretmenler cesaretlendirici ve sürece yönelik, akranlar destekleyici ve konuşma dilinde, hibe değerlendiricileri resmî ve sonuç odaklı — bu farklılıklar yalnızca biçemsel değil epistemikti ve tasarım uygulamasının farklı yönlerini öne çıkardı. Bu durum, bağlamsal ve role özgü değerlendirmenin, anlamsal olarak kesin bir [[rubrics|rubrikle]] iskelelenmiş olduğunda bir [[llm|LLM]] tarafından nasıl taklit edilebileceğini ve tasarım temelli öğrenmede değerlendirmenin, özgün görevten ve onun rollerinden onlardan ayrılmadan nasıl doğduğunu göstermektedir.
- **Bağlamsal YZ etiği.** YZ hakkında etik muhakemenin kendisi de, soyut ilkelerden çok kültürel-tarihsel ve ekolojik bağlama temellendirilmiş olarak *bağlamsal* biçimde ele alınması en iyisidir. ([[raffaghelli-situated-ai-ethics-2026|Raffaghelli, 2026]])
- **Mesleki yargı, istikrarlı bir özellik değil bağlamsal bir edim olarak davranır.** Sun (2026), 487 K-12 öğretmenine dört GenAI öğretim vinyetini önce mesleki uygunluk, ardından eyleme geçme niyeti açısından yargılatmış ve 1.948 eşleştirilmiş gözlem üretmiştir. Bu örneklemde 453 öğretmen (%93,0) yargısını en az bir kez değiştirmiş; varyans öğretmenler arasında 0,693, öğretmenlerin içinde 0,628 olmuştur ([[sun-responsibility-orientations-professional-judgment-2026|Sun, 2026]]). Genel bir hesap verebilirlik yönelimi vaka düzeyindeki yargıyı yordamazken (b = −0,033), mesleki dürüstlük yordamıştır (b = 0,289); bu da öğretmenlik yargısının eğilimler yerine vakalar üzerinden öğretilmesini destekler.

Bağlamsal öğrenme, [[embodied-learning|vüut bulmuş öğrenme]] (ikisi de bilişin bağlam ve eyleme temellendirilmesini vurgular), [[distributed-cognition|dağıtık biliş]] (insanlar, araçlar ve bağlamlar arasında dağıtılmış öğrenme), [[experiential-learning|deneyimsel öğrenme]] ve [[constructivist|yapılandırmacılık]] kuramıyla yakından bağlantılıdır. Eğitimde YZ’de bağlamdan soyutlanmış, bedenden uzaklaştırılmış öğrenme eleştirisini topraklar: öğrencileri özgün uygulamada tutan YZ tasarımı, kalıcı öğrenmenin gerektirdiği bağlamsallığı korur.

- **Senaryolar ve yeniden kullanılabilir varlıklar altyapı olarak.** [[ai-cosmos-agentic-infrastructure-situated-learning-2026|AI Cosmos (2026)]], bağlamsal öğrenmeyi bir senaryo olarak işlevselleştirir: hedef, role özelleşmiş etmenler, sorgulanabilir bilgi ve durum tutan bir çalışma tezgâhı; ayrıca süreç kayıtlarını ve deneyim izlerini kökenleriyle birlikte saklayan, böylece sonraki senaryoların önceki uygulamayı getirebildiği bir varlık belleği. Önceden kaydedilmiş iki üç kollu randomize deneme, hukuki akıl yürütmede sade bir asistana karşı 7,0 puanlık bir öğrenme kazanımı avantajı (d = 0,56) ve rekabetçi programlamada ölçüt ustalığına ulaşan daha büyük bir pay (%45'e karşı %68) buldu; aynı modeli öğretmen gibi davranmaya yönlendirmek ise saptanabilir bir yarar üretmedi. Bu, durumun ve çalışma alanının öğrenmenin konuşmaya dayalı açıklamadan daha fazlasını taşıdığı iddiasının ender bir sınamasıdır.

- **Yer bilgisi, konuşmaya dayalı bir rehberin bağlamsal katmanı olarak.** Huwei Sugar Town’ın endüstriyel mirasına — simge yapı özellikleri, tarihsel özetler ve görüşme malzemesi — dayanan küratörlü bir veri tabanına temellendirilmiş bir GPT-4o [[conversational-ai|sohbet robotu]], 186 [[higher-ed|üniversite]] öğrencisi tarafından ChatGPT mobil uygulamasının üstünde derecelendirilmiştir. Kültürel temellendirme ve inandırıcılıkta (ΔM = 0,65, dz = 0,78), yerel yorumlamada (ΔM = 0,56, dz = 0,77) ve algılanan miras öğrenmesinde (ΔM = 0,51, dz = 0,66) genel amaçlı sistemi geçmiş, [[usability-research|kullanılabilirlikte]] ise anlamlı bir fark görülmemiştir ([[yan-domain-grounded-heritage-chatbot-2026|Yan, 2026]]). Bağlamsal katmanın satın aldığı şey, anlamı bir fabrika, dar hatlı demiryolu ve kasabanın yerleşim mahalleleri arasındaki ilişkilerde yaşayan bir yerde yorumlayıcı bağlantılılıktı. Ancak çalışma öğrenmeyi değil algıyı ölçmüş ve temellendirmenin kendisini yalıtmak yerine iki konuşlandırılmış uygulamayı karşılaştırmıştır.

## Uygulama için çıkarımlar

- **Öğretim elemanları**, bir görevin özgünlüğünü, o işi yapan kişilerin sonucu kabul edip etmeyeceğini sorarak sınayabilir; senaryonun veya çerçevelemesinin ne kadar ayrıntılı göründüğüne bakarak değil.
- **Değerlendirme tasarımcıları**, başarı ölçütünü o topluluktaki uygulayıcıların kabul edeceği şey etrafında yazabilir; bu, sınıf rubriğinden farklıdır.
- **Müfredat tasarımcıları**, sınıf görevlerini, öğrenenin katkısının notun ötesinde biri tarafından gerçekten kullanılacağı biçimde sıralayabilir; katılımı benzetilmiş bir çevreden ayıran budur.
- **Fakülte geliştiricileri**, öğretmenlerin somut ikilemleri yargıladığı ve yargılarının nasıl kaydığını gördüğü vaka temelli oturumlar kurabilir; genel bir hesap verebilirlik yönelimi taramak yerine.
- **Öğretim tasarımcıları**, öğrenenlerin bir modeli seçme, kurma ve sınama döngüsünün tamamında dolaşmasını gerektiren etkinlikler kurabilir; tek bir aşamada durmak yerine.
- **Araştırmacılar**, senaryoyu ve çalışma alanını müdahale olarak ele alabilir; çünkü kontrollü bir deneme, bağlamsal ortamın aynı modeli öğretmen gibi davranmaya yönlendirmekten daha fazla öğrenme taşıdığını bulmuştur.

## Yaygın yanlış anlamalar

- **"Bağlamsal öğrenme, soyut bir derse gerçekçi bir senaryo eklemek demektir."** Kuramın iddiası bağlam giydirmekten daha güçlüdür: öğrenme, bir uygulama topluluğuna katılımla kurulur ve öğrenilen, o katılımın mümkün kıldığı şeydir. İşyeri çerçevesi eklenmiş çözümlü bir örnek yine örneği öğretir, uygulamayı değil.
- **"Özgünlük, görevin bir özelliğidir."** Özgünlük, etkinlik ile gerçek bir topluluğun meşru işi arasındaki ilişkidir. Bir görev ayrıntılı olabilir ve yine de okul biçimli kalabilir: bir öğretmen tarafından, bir not için değerlendirilir ve temsil ettiğini iddia ettiği dünyada hiçbir sonuç doğurmaz.
- **"Görevden doğan değerlendirme, değerlendirmenin olmaması demektir."** Ölçütün sınıfın değil topluluğun olduğu anlamına gelir: işin, o işi yapanlar için kabul edilebilir olup olmadığı. Bu, rubrikten farklı ve genellikle daha katı bir standarttır.
- **"Çıraklık fiziksel bir ortam gerektirir."** Mekanizma meşru çevresel katılımdır: bir uygulamanın kenarından merkezine, gerçek sorumlulukla ilerlemek. Çevrimiçi ve benzetimli ortamlar bunu destekleyebilir veya çevreyi simüle edip katılımı hiç tanımayabilir; fark, öğrenenin katkısının fiilen kullanılıp kullanılmadığıdır.
