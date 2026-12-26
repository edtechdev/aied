---
title: Kişiselleştirilmiş Öğrenme
created: "2026-10-14T21:30:00-04:00"
updated: "2026-12-26T02:59:36-05:00"
type: concept
foundations: [ai-education]
pedagogy: [scaffolding]
technology: [adaptive-learning, generative-ai, intelligent-tutoring, llm, personalized-learning]
audience: [learners]
level: [higher ed, k 12]
confidence: medium
translation_of: concepts/personalized-learning
source_updated: "2026-12-21T19:21:41-05:00"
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
connected_concepts: [adaptive-learning, intelligent-tutoring, student-modeling, knowledge-tracing, cognitive-diagnosis, scaffolding, student-experience, learning-analytics, formative-assessment, summative-assessment, generative-ai, edtech-platform, higher-ed, online-teaching-and-learning, recommender-systems-and-learning-paths]
connected_faqs: [ai-tutor-memory]
connected_articles: [aybar-bellido-genai-individualization-sustainable-higher-ed-2026, bespoke-industry-personalized-lecture-videos-2026, prompt-engineering-personalization-ai-teaching-assistant-2026, turano-ai-tutoring-not-a-monolith-2026, mishra-control-vs-agency-history-2025, khalifeh-redefining-personalized-learning-ai-2026, zhao-deeptutor-agentic-personalized-tutoring-2026, ontology-layered-hybrid-knowledge-model-personalized-elearning-2026, ai-powered-personalized-learning-elementary-fractions-2026, ai-coaching-rl-skill-development, personalized-ai-generated-videos-preference-2026, bayesian-cognitive-diagnosis-personalized-learning-paths, graph-its-adaptive-algorithms-2026, instructor-ai-roles-chatgpt-formative-assessment-2026, marked-pedagogies-linguistic-bias-writing-feedback, alsheikh-mapping-ai-integration-higher-education-2026, riedmann-reinforcement-learning-education-review-2026, student-reception-genai-analogies-computing-2026, personalization-paradox-adaptive-learning-emotions-2026, personapath-personalized-learning-paths-2026, govea-sotomayor-personalized-learning-meta-analysis-2026, nawarathne-genai-learning-styles-2026, beauchamp-teacher-ai-interaction-word-problems-2026, niyazova-gamified-ai-personalized-learning-meta-analysis-2026, mccarthy-blending-role-student-characteristics-blended-2026, qian-empirical-validation-generative-personalized-education-2026, nunez-one-size-not-fit-all-2026]
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> **Kişiselleştirilmiş öğrenme** — eğitim deneyimlerinin, önceki bilgiler, öğrenme hızı, tercihler ve [[affective-computing|duygusal]] durumlar dâhil olmak üzere bireysel [[student-modeling|öğrenen profillerine]] uyarlanması. YZ, kişiselleştirmeyi ölçekte mümkün kılar; ancak *sistem kişiselleştirmesi* ile *öğrenen tarafından algılanan kişiselleştirme* arasındaki makas, çözülmeyi bekleyen bir [[educational-measurement|ölçüm]] sorunu olmaya devam etmektedir. [[adaptive-learning|Uyarlamalı öğrenme]] ve [[intelligent-tutoring|akıllı öğretmenlik (intelligent tutoring)]] ile birlikte, öğretimi uyarlamak için öğrenen modellerini kullanan [[student-modeling|öğrenen modelleme ve uyarlamalı öğretim]] ailesinin uygulama tarafı üyelerinden biridir.

## Dikkate Alınması Gereken Sorular

- “Kişiselleştirilmiş öğrenme” dendiğinde aklınıza bir öğrenenin hızına göre uyarlanmış içerik mi, yoksa onun seçtiği hedeflere göre uyarlanmış içerik mi geliyor? Bunlar derin şekilde farklıdır (çeşitli yollarla ulaşılan tek tip sonuçlar vs. farklı sonuçlar). Hangisini daha çok değerli buluyorsunuz ve neden?
- Kişiselleştirilmiş öğrenme (amaç), uyarlamalı öğrenmeden (bir mekanizma) ayrıdır. Gerçek zamanlı uyarlama içermeyen bir kişiselleştirme örneği düşünebilir misiniz — bu yine de kişiselleştirme sayılır mı?
- Bir sistem, öğrenen hiç tanınmış hissetmeden uyarlama yapabilir. “Kişiselleştirilmiş” hissettirilmeden kişiselleştirildiğinizi ne zaman yaşadınız? Aradaki fark nedir?
- Çok ileri giden uyarlama, [[learners|öğrenenleri]] düşük beklentiler içinde tutabilir. İyi niyetli bir YZ uyarlaması, bir öğrenenin tavanını nasıl kazara aşağı çekebilir?
- Kişiselleştirme ayrıntılı öğrenen verisi gerektirir; [[privacy|gizlilik]] ise veri minimizasyonunu. “Uyarlama için yeterli veri” ile “öğrenenin ifşa olacağı kadar çok veri” arasındaki çizgiyi nerede çekiyorsunuz?
- Bir YZ’nin öğrenmenizi gerçekten kişiselleştirebilmesi için oturumlar arasında sizin hakkınızda neyi hatırlaması gerekir — ve bu şeyleri hatırlamasının riskleri nelerdir?

## Giriş

Eğitim deneyimlerinin, [[prior-knowledge|önceki bilgiler]], öğrenme hızı, tercihler ve duygusal durumlar dâhil olmak üzere bireysel öğrenen profillerine uyarlanması. YZ, kişiselleştirmeyi ölçekte mümkün kılar; ancak *sistem kişiselleştirmesi* ile *öğrenen tarafından algılanan kişiselleştirme* arasındaki makas, çözülmeyi bekleyen bir ölçüm sorunu olmaya devam etmektedir.

- **[[mishra-control-vs-agency-history-2025|Mishra ve ark.]]** kökleri tarihe uzanan iki kişiselleştirme biçimini ayırır — çeşitli yollarla ulaşılan tek tip sonuçlar (Skinner’ın [[teacher-role|öğretim]] makinelerinden Khan Academy tarzı ustalık temelli özel derslere kadar) vs. öğrenenin seçtiği çeşitli sonuçlar — ve bunların alanın kontrol-karar-[[agency|özerklik]] gerilimine nasıl karşılık geldiğini gösterir.

- **Kişiselleştirme, materyali bulmak yerine üretmekle de karşılanabilir.** DagFlow-AI, bir öğrenenin belirttiği ilgiye, ders öğrenme hedeflerine ve amaçlanan beceri düzeyine uygun sentetik istatistik veri kümeleri üretir; yazarlar bunun gerçek veri kümelerinin nadiren karşıladığı üç yönlü bir eşleşme olduğunu savunmaktadır ([[arthur-dagflow-agentic-synthetic-data-statistics-2026|Arthur ve ark., 2026]]). Sınır tasarıma gömülüdür: sentetik veri veri toplamayı, ölçmeyi veya çalışma tasarımını öğretemez, dolayısıyla araç gerçek verinin yerine değil, onu tamamlayıcı niteliktedir.

## YZ Kaynaklı Kişiselleştirme için Mimari Yaklaşımlar

### Boyuna Bellek (PersonaVLM → Eğitim)

Nie ve ark. (2026), etkileşimler boyunca kimlik tutarlılığını koruyan uzun süreli bir [[multimodal|çok kipli YZ]] bellek mimarisi (PersonaVLM) geliştirmiştir. Eğitime taşındığında bu mimari, bir öğrenenin [[misconceptions|YZ hakkında yanlış kanılar]], tercih ettiği açıklamaları ve oturumlar arası ilerleme geçmişini hatırlayan özel ders sistemlerini mümkün kılar — durum bilgisiz (stateless) [[conversational-ai|sohbet robotu]] özel ders uygulamalarındaki kritik bir eksiği gidererek.

### Yerlilikçi (Agent-Native) Kişiselleştirme Altyapısı (DeepTutor)

Zhao ve ark. (2026), kişiselleştirmeyi tepkisel araçlara sonradan eklemek yerine [[zhao-deeptutor-agentic-personalized-tutoring-2026|DeepTutor]] özelliklerinin her birini ortak bir kişiselleştirme altyapısını paylaşacak şekilde tasarlamıştır. Bu mimari, kipli çeşitlilik arası tutarlılığı sağlar: aynı öğrenen profili [[problem-solving|problem çözme]], [[automated-question-generation|soru üretimi]] ve işbirlikçi yazma süreçlerini yönlendirir.

### Çok Ajanlı Sosyal Kişiselleştirme (MAIC)

Yu ve ark. (2024), yalnızca içeriği değil *sosyal bağlamı* da kişiselleştirir. Sınıf arkadaşı tipleri (Sınıfın Şakacısı, Derin Düşünür, Not Alan, Meraklı Zihin) bireysel öğrenen ihtiyaçlarına uygun çeşitli akran öğrenmesi dinamikleri yaratır.

### Öğrenen Portreleri için AutoML

Kişiselleştirme, eğitim kalitesini artırmanın merkezi bir hedefidir; ancak çok kaynaklı heterojen öğrenme davranışı verilerini işlemek zor olmaya devam etmektedir. Otomasyonla yönetilen [[machine-learning|makine öğrenmesi]] ile sürülen kişiselleştirilmiş bir sinirsel-bilişsel mimari arama çerçevesi, öğrenen portreleri oluşturur ve heterojen öğrenen profilleri için teşhis modelleri üretir; statik sınav sonuçlarının ötesine geçmek için çok kipli verileri bütünleştirir.

Statik bir bilgi tabanı kişiselleştiremez: ontolojiler yavaş evrimler ve belirsizliği zayıf ele alır; bu nedenle mimari, gösterimi bilgi türüne uyarlar — bildirimsel olanı ontolojilere, yordamsal olanı kurallara, belirsiz olanı bulanık veya olasılıksal ontolojilere, örtük olanı [[learning-analytics|analitik]] ve makine öğrenmesine — ve tek bir devasa modele göre küçük eşlemeli ontolojiler sistemini tercih eder ([[ontology-layered-hybrid-knowledge-model-personalized-elearning-2026|Ivanova, 2026]]).

## Uyarlamalı öğrenme ve akıllı öğretmenlik ile ilişkisi

Kişiselleştirilmiş öğrenme sıklıkla [[adaptive-learning|uyarlamalı öğrenme]] ile karıştırılır, ancak ikisi aynı şey değildir. **Uyarlamalı öğrenme** *mekanizmaya* işaret eder — bir sistemin, bir öğrenen modeline dayanarak içeriği, hızı ve zorluğu gerçek zamanlı olarak ayarlaması. **Kişiselleştirilmiş öğrenme** ise *daha geniş kapsamlı bir amaçtır* — tüm öğrenme deneyiminin (içerik, yollar, hız, tercihler, hedefler) bireye uyarlanması; gerçek zamanlı uyarlama bunun yalnızca bir uygulama biçimidir. Uyarlamalı sistemler kişiselleştirmeye giden bir *araçtır*, ancak kişiselleştirme aynı zamanda statik öğrenen profilleri, seçim temelli yollar veya gerçek zamanlı uyarlama yapmayan insan özel öğretmeni uyarlaması yoluyla da sağlanabilir.

22 yükseköğretim müdahalesini kapsayan bir PRISMA 2020 derlemesinde, kişiselleştirilmiş öğrenme desteği ve uyarlamalı yollar baskın YZ kullanım alanları arasındadır; ancak uygulamaların çoğu mevcut uygulamayı dönüştürmekten çok geliştirmiştir ([[alsheikh-mapping-ai-integration-higher-education-2026|AlSheikh ve ark. (2026)]]).

2026’da 61 yükseköğretim çalışmasını kapsayan bir sistematik derleme bu ayrıma ampirik bir dayanak kazandırıyor. Öğrenen güdümlü denetim — yani öğrencilerin ne zaman, neyi ve nasıl soracaklarına karar vermeleri — 46 çalışmada (%75,4) kodlanmıştır. Amaca özel veya derse özelleştirilmiş sistemler 10 çalışmada (%16,4), belgelenmiş sistem güdümlü uyarlama ise beşinde (%8,2) görülür; derlemenin duyarlılık analizi bir tane hariç tutmuştur ([[aybar-bellido-genai-individualization-sustainable-higher-ed-2026|Aybar-Bellido ve ark., 2026]]). Literatürün kişiselleştirilmiş öğrenme adını verdiği şeyin çoğu, bir öğrenen modeli değil, genel bir asistanı esnek biçimde kullanmaktır.

Öğrenci özellikleri, içerik eşleştirmesinden çok destek tercihlerini şekillendirebilir. [[mccarthy-blending-role-student-characteristics-blended-2026|McCarthy ve ark. (2026)]] 113 Avustralyalı lisans öğrencisini anketledi ve bir alt kümesiyle görüştü: yaş, dil, kayıt durumu ve sınıf düzeyi geri bildirim tercihlerini izledi; öğrenciler etkileşimli öğretimi değerli buldu ve YZ'nin öğretmen geri bildiriminin yerini alabileceğinden kuşkulandı. Daha genç ve birinci sınıf öğrencileri daha fazla YZ rahatlığı bildirdi; aşırı bağımlılık ve akademik dürüstlük kaygıları, YZ geri bildirimine düşük güvenin yanında durdu.

[[intelligent-tutoring|Akıllı öğretmenlik (intelligent tutoring)]] bunların arasında yer alır: ITS’ler, yapılandırılmış öğrenen modellemesi yoluyla kişiselleştirilmiş öğretim sunan kanonik *uyarlamalı* platformlardır; [[llm|Büyük dil modelleri]] tabanlı özel ders uygulamaları ise sohbet biçiminde kişiselleştirir. Üçü de [[student-modeling|öğrenen modelleme ve uyarlamalı öğretim]] ailesinin uygulama tarafı üyeleridir — sırada ne öğretileceğine karar vermek için [[student-modeling|öğrenen modellemesi]], [[knowledge-tracing|bilgi i̇zleme]] ve [[cognitive-diagnosis|bilişsel tanılama]] süreçlerinin ürettiği öğrenen gösterimlerini kullanırlar. Ayrım değerlendirme açısından önemlidir: bir sistemi “uyarlamalı”, “kişiselleştirilmiş” veya “bireyselleştirilmiş” olarak birbirinin yerine kullanan çalışmalar (aşağıya bakınız), iddia edilen faydanın gerçek zamanlı uyarlamadan, öğrenenin tercihinden mi yoksa içerik uyarlamasından mı geldiğini gizleyebilir.

## Ölçüm Sorunları

- **Sistem vs. algılanan kişiselleştirme** — Bir sistem, öğrenen tanınmış hissetmeden uyarlama yapabilir
- **Boyuna geçerlilik** — Profiller eskidiğinde veya aşırı uydurulduğunda kişiselleştirmenin faydası azalabilir
- **[[equity-in-ai-education|Eşitlik]] riskleri** — Aşırı kişiselleştirme, öğrenenleri düşük beklentili yollarda bırakabilir

- **Önyargı riskleri** — Öğrenen niteliklerine koşullanmak kalıp yargıları kodlayabilir: kompozisyonlar sabit tutulduğunda, ırk, dil veya engellilik işareti taşıyan öğrenenlere verilen [[feedback|geri bildirim]] daha övgü dolu ve daha az eleştirel hale geldi ([[marked-pedagogies-linguistic-bias-writing-feedback|Tan, Phalen & Demszky (2026)]]).

## Kişiselleştirme ve değerlendirme

Kişiselleştirme ile [[assessment|değerlendirme]], YZ kaynaklı öğrenmede birbiriyle sıkı bağlıdır. Uyarlamalı kişiselleştirme, sırada neyin uyarlanacağına karar vermek için öğrenenin ne bildiğine dair süregelen [[formative-assessment|biçimlendirici]] ölçümlere ([[knowledge-tracing|bilgi i̇zleme]], [[student-modeling|öğrenen modellemesi]] ve [[cognitive-diagnosis|bilişsel tanılama]] yoluyla) bağlıdır — dolayısıyla [[assessment|değerlendirme]] sinyalinin güvenilirliği doğrudan kişiselleştirmenin kalitesini sınırlar. Tersine, [[summative-assessment|özetleyici değerlendirme]] öğrenen başına kişiselleştirildiğinde, [[bias-mitigation|adillik]] ve karşılaştırılabilirlik kurmak daha zor hale gelir. [[research-methods-aied|Araştırma]], yüzeysel veya gürültülü sinyallere aşırı uyarlamaya karşı uyarır: öğrenciyi yanlış ölçen [[adaptive-learning|uyarlamalı]] sistemler, öğrenmeyi desteklemek yerine azaltacak biçimlerde kişiselleştirme yapabilir; [[self-assessment|öz değerlendirmesi]] güvenilir olmayan (“var olmayan bilişsel temel”) YZ’ye doğal olarak yetişmiş öğrencilerin modellemesi daha zordur.

## Kişiselleştirme, YZ çağında

MBA öğrencileri üretici YZ ile tekdüze biçimde etkileşmez ve üç profil performans beklentisi, yaş ve entegrasyon endeksine göre ayrılır. [[nunez-one-size-not-fit-all-2026|Nunez ve ark. (2026)]] Peru'daki bir işletme okulunda 252 MBA öğrencisini anketledi ve TPACK ile UTAUT'u birleşik bir çerçeve olarak kullanarak kümeleme uyguladı. Kaşifler daha gençti ve eğitim olmadan geniş çapta deniyordu; Ilımlılar yapılandırılmış yolları tercih etti; Kuşkucular daha yaşlıydı, eğitimliydi ve kanıt bekliyordu. Sosyal etki ve kolaylaştırıcı koşullar grupları ayırmadı. Tek bir program ve öz bildirim genellemeyi sınırlar.

Bu endişenin hipotetik olmadığına dair en güçlü kanıt, 486 Çinli lisans öğrencisi üzerinde yürütülen üç dalgalı bir boylamsal çalışmadan gelir ([[personalization-paradox-adaptive-learning-emotions-2026|Li, Lin & Qiu (2026)]]). Çalışma, öğrencilerin YZ-uyarlamalı ortamlarını ne kadar kişiselleştirilmiş algıladıkları arttıkça [[self-regulated-learning|öz-düzenlemeli öğrenmelerinin]] o kadar *düştüğünü* bulmuştur. Çalışma buna “kişiselleştirme paradoksu” adını verir. Etkiyi en çok akademik duygulardaki kaymalar taşıdı: uyarlamalı ortamla karşılaşmak, daha az keyif ve daha çok [[anxiety-and-stress|kaygı]] ile sıkıntıyı öngördü; bu duygusal değişimler birlikte, kişiselleştirme ile azalan öz-düzenleme arasındaki ilişkinin yaklaşık yarısını açıkladı. [[ai-literacy|YZ okuryazarlığı]] hasarı tamponladı ve yüksek okuryazarlıkta olumsuz duygusal ilişkiyi anlamlı olmama düzeyine zayıflattı. Kişiselleştirme, öyle görünüyor ki, uyarlamalı uyum satın alırken öğrenenin kendi [[regulation|düzenleyici]] etkinliğine bir maliyet yüklemekte; çalışma, bu maliyetin ödendiği kanalın yalnızca [[cognitive-load-theory|bilişsel yük]] değil, aynı zamanda duygusal deneyim olduğunu göstermektedir.

Bir yolun ardındaki teşhis doğrulandığında, kişiselleştirme daha çok şey kapsayarak değil, yükü azaltarak karşılığını verir: en kısa yol üzerinden düzeltme ortalama 3,82 adımda tamamlandı ve çalışma süresini %22,0 kısalttı (73,8 yerine 57,6 dakika), bilişsel yük ise test sonrası etkinin %53,7’sini taşıdı ([[bayesian-cognitive-diagnosis-personalized-learning-paths|Feng & Huang, 2026]]).

Aracın kanıtı küçük ölçekte kendisi de olumsuz olabilir: beş günlük [[primary-education|ilkokul]] kesir denemesinde (son n = 22), olağan uygulama grubunun anlama kazanımları YZ-uyarlamalı Mathbot grubundan anlamlı biçimde daha yüksek oldu; yazarlar sınıf düzeyiyle ilgili karışıkları, tahmin etme ve lisanslama maliyetini sınırlılık olarak işaret ediyor — bir “uyarlamalı” etiketi hiçbir etki taşımaz ([[ai-powered-personalized-learning-elementary-fractions-2026|Holman (2024)]]).

[[reinforcement-learning|Pekiştirmeli öğrenme]], kişiselleştirmenin ayrı bir mekanizmasıdır; [[riedmann-reinforcement-learning-education-review-2026|Riedmann, Schaper & Lugrin (2025)]] onun ampirik sicilini eşlemeleştirir: eğitimde 89 çalışmayı kapsayan [[meta-analysis-systematic-review|PRISMA]] derlemeleri, YZ kişiselleştirmesinin [[higher-ed|yükseköğretim]] ve [[math-education|matematik eğitimi]] alanlarında yoğunlaştığını; uyarlamanın çoğunlukla içerik planlaması (n = 53) ya da ipucu ve geri bildirim gibi rehberlikle ilgili kişiselleştirme (n = 36) olarak uygulandığını ortaya koyar. Araştırmacılar, YZ politikalarının uyarlamalı olmayan karşılaştırma gruplarına karşı en sık rehberlikle ilgili uyarlamada ve [[affective-computing|duygusal]] değişkenlerde (test edilen çalışmaların %63’ünde) üstünlük sağladığını; öğrenme kazancının — özellikle normalleştirilmiş öğrenme kazancının — en etkili ödül kaynağı olduğunu bildirir; bu, ödül sinyallerini gerçek öğrenmeye yönelik değil, [[student-engagement|etkileşim]]e yönelik kişiselleştirecek biçimde tasarlamaya yönelik pratik bir rehberdir.

[[ai-coaching-rl-skill-development|Wang ve ark. (2026)]] ödül hedefinin kendisinin bir kişiselleştirme tercihi olduğunu gösterir: öğrenenin bağımsız yetkinliği üzerine eğitilmiş bir YZ koçu, kural temelli sönümlemenin güvenilir bir değişiklik üretmediği yerlerde tur süresini %27,9 kısalttı (p = 0,005); yazarlar, görev performansı için eniyileyen kodlama ajanlarının insanın ne öğrendiği konusunda hiçbir teşvik taşımadığını savunur.

Bernstein ve Sibia (2026), ilgi kişiselleştirmesi ile uzmanlık kişiselleştirmesi arasında keskin bir ayrım yapar: ilgiyle eşleştirilen [[generative-ai|üretici YZ]] [[metaphors-and-analogies|benzetmeleri]] daha ilgi çekici ve akılda kalıcı olarak bildirilmiş, ancak her zaman daha çok güvenilir bululmamış; bazı öğrenciler, benzetme kendi belirttikleri ilgiyle eşleşse bile öz yeterlilik ve bütünlük nedeniyle genel teknik açıklamayı tercih etmiş ([[student-reception-genai-analogies-computing-2026|Bernstein and Sibia, 2026]]). Onların tasarım önerisi, kaynak alan yapısı üzerinden kişiselleştirmek ve öğrencilere yalnızca neyi ilgilendirdiğini değil, ne bildiklerini de sormak; çünkü kaynak alana dair aşinalık, öğrenenin benzetmeyi incelemesini sağlayan şeydir — ve öğrenenlere bir benzetme menüsü, tercihli katılım ya da genel ve kişiselleştirilmiş sürümleri birlikte sunma yoluyla kişiselleştirme üzerinde denetim imkânı vermektir. Sidorkin (2026), bireysel açıklamalar yerine ders materyallerinin düzeyinde bir başka eşleşmeyi belgelemektedir: yüksek lisans bir eğitim liderliği kursu için talep üzerine üretilen haftalık okumalar, bir yandan ilgiye (sektör, mesleki rol, yerel örnekler) diğer yandan anlama düzeyine (hız, tanımlar, derinlik) göre birlikte uyarlandı; elde edilen kayıtlar ortak bir belkemiği paylaştı (0,50–0,61 TF-IDF kosinüs benzerliği) ve bunu birey başına tam bir yeniden yazımdan çok, ayarlanabilir düğmelere sahip bir şablon olarak okur. Aynı derlem, uyarlamanın yapısal olduğunu ancak yoğunluk açısından düzensiz kaldığını gösterir: yapıt düzeyindeki uyarlama belirteçleri 10.000 kelimede ortalama 52,24 olup kayıtlar arasında 38,74 ile 74,29 arasında değişti; anlamaya yönelik istek metinleri ise karşılaştırma metnine kıyasla tanımsal [[scaffolding|i̇skeleleme]]’i 3,4 kata 8,7 kata kadar daha fazla üretti.

Kişiselleştirmenin üçüncü ekseni *hedeftir* ve YZ planlayıcılarının en kötü başa çıktığı girdi budur. [[personapath-personalized-learning-paths-2026|Liu ve ark. (2026)]] 2.000 sentetik öğrenen kimliğini, 347 ders kitabından ve 4.092 kavramdan oluşan bir ön koşul grafiğiyle eşleştirdi ve on YZ modelinden, bir öğrenenin belirtilen hedef birime ulaşması için adım adım hangi bilgiyi çalışması gerektiğini planlamalarını istedi. Modeller yapısal olarak sağlam müfredatlar üretti — DeepSeek-V3.1, ön koşul ve halüsinasyon geçerliliğinde %90,9’a ulaştı — ancak bunları öğrenene uyarlamada başarısız oldu: uyarlanabilirlik en fazla %44,7’de zirve yaparken, DeepSeek-V3.1’in Temel Eğitim’deki nihai geçiş oranı %29,5, Yükseköğretim’de %14,6 oldu; kimlikten ustalık alanını çıkarmak, geçerliliği neredeyse değiştirmeden uyarlanabilirliği 26,1 yüzde puana kadar düşürdü. Tüm yolu tek geçişte üretmek, etkileşimli üretmek yerine, geçerliliği 30,8 puana kadar artırırken uyarlanabilirliği 28,8 düşürdü. “Kişiselleştirilmiş” iddiası, bir öğrenenin durumuna yanıt verme iddiasıdır ve durum değişkeni, bu planlayıcıların en kolay vazgeçebileceği parçadır — yukarıdaki ölçüm kaygısının bir hesaplama karşılığı.

Dördüncü eksen, bireysel öğrenen yerine *hedef kitle*dir: [[bespoke-industry-personalized-lecture-videos-2026|Bespoke]], mevcut bir dersi adı belirtilmiş bir meslek grubu için (sağlık, finans veya enerji) yeniden üretir; uzman değerlendiricileri sektörel çerçevelenmiş sürümleri kişiselleştirme derinliğinde 0,32 puan daha yüksek puanlarken (3,97’ye karşı 3,65), kitle ayarı geride kaldı (3,52). Birey yerine bir kohorta uyarlamak, kişiselleştirmenin daha ucuz ve daha ele alınabilir bir biçimidir; ancak onu ölçen [[rubrics|rubrik]], değerlendirilen uyumu ölçtü, öğrenen çıktılarını değil.

Kişiselleştirme, bir insan sunucunun önüne geçebilir: geniş çapta bir çevrimiçi kursa katılan öğrenciler (493 katılımcı) YZ tarafından üretilmiş kişiselleştirilmiş videoları, kişiselleştirilmemiş insan kayıtlı videoların üzerinde sıraladı (ortalama sıra 2,26’ya karşı 2,69) ve %88,4’ü bir kişiselleştirilmiş videoyu birinci sıraya yerleştirdi; insan kayıtlı videolar için bu oran %73,8 idi ([[personalized-ai-generated-videos-preference-2026|Tomlinson ve ark. (2026)]]).

Kişiselleştirme ayrıca üç öğrenen değişkenini gerçek bir ikinci dil platformunda tek bir hatta birleştirebilir: [[gharahighehi-personalized-second-language-learner-preferences-2026|Gharahighehi ve ark. (2026)]], 7.346 öğrenenin NedBox günlükleri üzerinde tercih, yeterlik ve etkileşim modellerini birleştirir. Materyalleri hafif EASE önericiyle sıralar (AUROC 0,955), ilk 10’u DeepIRT yeterlik tahminleriyle yeniden sıralar (en iyi MCC 0,34) ve bir sağkalım ormanının yüksek bırakma riski işaretlediği öğeleri filtreler (C-index 0,662). Her öğrenenin giriş zorluğu, doğru yanıtın tahmini olasılığının 0,75’e en yakın olduğu düzeye ayarlanır.

Kişiselleştirme sisteminin okuduğu tercih, kendi ürettiği bir tercih olabilir. 61 [[engineering-education|mühendislik]] öğrencisiyle yapılan iki laboratuvar deneyinde, benzer önerilere duyulan tercih katılımcılara sunulmuş olanı izlemiştir: doğruluk odaklı olmayan kohortta medyan 4,5, doğru sıralanmış iki kohortta ise 6,0. Tercih sorusunu görevden sonra değil önce sormak da sonucu değiştirmiştir: 15 ve 16 kişilik kohortlarda 6,0’a karşı 3,0. Belirtilen tercihe uyarlanan bir [[recommender-systems-and-learning-paths|öneri sistemi]], kısmen yarattığı maruziyete uyum sağlamaktadır ([[songer-choice-diversity-educational-recommender-systems-2024|Songer ve Yamamoto, 2024]]).

**Üretici YZ, öğrenme stilleri sorusunu yeniden açıyor ama onu çözmüyor.** [[nawarathne-genai-learning-styles-2026|Nawarathne, Haddela ve Kodagoda (2026)]], Üretici YZ'yi VARK, Kolb, Felder-Silverman ve Honey & Mumford modelleriyle eşleştiren 41 çalışmayı gözden geçirdi ve değerin, sabit bir stil tercihini eşleştirmekte değil, çok kipli esneklikte — aynı içeriğin birden çok biçimde aynı anda sunulmasında — olduğunu buldu. Derleme ayrıca öğrenme stili kuramlarının sağlam ampirik kanıttan yoksun olduğuna dair uzun süredir dile getirilen eleştiriyi de kaydeder.

## Kanıt ne kadar güçlü

İnce ayarlı üretken bir değerlendirme sistemi uzman puanlamasını yakından izleyebilir ve kişiselleştirilmiş öğrenme çıktılarını yükseltebilir. [[qian-empirical-validation-generative-personalized-education-2026|Qian ve ark. (2026)]], 449 lisans öğrencisiyle giriş düzeyi Python derslerinde beş katmanlı bir çerçeve test etti; ChatGLM3-6B'yi derlenmiş geri bildirimle ince ayarladı ve bilgi izlemeyi bir alan bilgi grafiğiyle eşledi. Otomatik puanlama uzman uzlaşısını yakından izledi, kişiselleştirilmiş koşuldaki öğrenciler son testte kontrolleri geçti ve ablasyon en çok bilgi grafiğine pay verdi. Kazanımlar tek bir dilde ve tek bir 12 haftalık giriş bağlamında geldi, halüsinasyon %4,7 düzeyinde kaldı.

Burada mevcut olan tek havuzlanmış tahmin, hepsi bilişim ve mühendislik yükseköğretiminde olan 420 öğrenciyi kapsayan dört kontrollü çalışmanın bir [[meta-analysis-systematic-review|meta-analizinden]] gelir ([[govea-sotomayor-personalized-learning-meta-analysis-2026|Govea Sotomayor ve García Ortiz, 2026]]). Rastgele etkiler modelinin havuzlanmış etkisi büyüktür, *g* = 1,01 (%95 GA 0,33–1,68) ve bu sayı manşet değil uyarı olarak okunmalıdır. Dört çalışmayla Hartung-Knapp düzeltmesi aralığı −0,10 ile 2,11 arasına genişletir (*p* = ,063); bu aralık etkisizliği de içerir.

Heterojenlik şiddetlidir: *Q*(3) = 25,20, I² = \%88,8, τ² = 0,41. %95 tahmin aralığı −0,42 ile 2,43 arasındadır; yani yeni bir uygulama makul biçimde sıfır ya da negatif sonuç verebilir. Dört çalışmanın ikisi ciddi yanlılık riskindeydi ve ağırlığın \%53’ünü taşıyordu. Yayın yanlılığı değerlendirilemedi; çünkü olağan testler en az on çalışma gerektirir.

GRADE kesinliği çok düşük olarak derecelendirilmiştir. Dürüst okuma, nokta tahmininin büyük, aralığın ise eyleme geçemeyecek kadar belirsiz olduğudur. Havuzlanmış sonuç, genel olarak öğrenme değil, bilişim ve mühendislik derslerindeki akademik performanstı. YZ kişiselleştirmesinin işe yaradığına dair iddialar bu nitelendirmeyi taşımalıdır; çünkü bu, kanıta dayanılan en ince tabandır.

Taban yalnızca dört çalışma değildir ve onu genişletmek tahmini daraltmaz: okullardaki oyunlaştırılmış YZ ortamlarının 81 çalışmalık bir sentezi ([[niyazova-gamified-ai-personalized-learning-meta-analysis-2026|Niyazova ve ark., 2026]]) SMD 1,01 ile havuzlandı (I² = %95,8), oysa yüksek kaliteli çalışmalar orta kaliteli olanlardan daha küçük havuzlandı. 2024'ten itibaren yayımlanan çalışmalar öncekilerden daha büyük havuzlandı (0,59'a karşı 1,33).

## İstek metniyle koşullandırılmış mikro kişiselleştirme

[[prompt-engineering-personalization-ai-teaching-assistant-2026|Basu, Kakar & Goel (2026)]] sistem ile algılanan kişiselleştirme arasındaki makasın yanıt düzeyinde ele alınabileceğini gösterir. Jill Watson [[llm|büyük dil modelleri]]/[[rag]] özel ders uygulaması için çerçeveleri, öğrenenin seçtiği tercihleri (soyutlama, ayrıntı düzeyi, algı, işleme, anlama) sistemin çıkardığı bilişsel talep ([[bloom-taxonomy|Bloom’un Taksonomisi]]) ile birleştirerek, her etkileşimde uyarlanan 96 mikro profil üretir — [[prompt-engineering|yapılandırılmış istek metni koşullandırması]] sayesinde — yeniden eğitim gerekmez, [[discipline-specific-aied|alana özgü]] yazım gerekmez. Bu, [[adaptive-learning|uyarlanabilirlik]] (öğrenen güdümlü tercih seçimi) ile uyumculuk (sistem güdümlü bilişsel değerlendirme) arasında bir melez yapıdır ve içeriğin *nasıl* sunulduğunun kişiselleştirmesinin hem ölçeklenebilir hem de öğrenenler tarafından hissedilir olabileceğini göstermektedir.

**Öğrencilerin puanladığı şey konu değil gönderimdir.** Yedi öğretmen ChatGPT-4.0 ile 144 Illustrative Mathematics problemini yeniden yazdı ve 534 öğrenci bunlardan 53'ünü 1–5 ölçeğinde ilgi ve yakınlık bakımından puanladı; ortalama 2,51 (SS = 1,26) ([[beauchamp-teacher-ai-interaction-word-problems-2026|Beauchamp ve ark., 2026]]). Öğretmen düzeyindeki farklar kabaca ±0,2, yani bir standart sapmanın altıda biri kadardı. Öğrenciler her ödev için öğretmenin seçtiği üç konudan birini seçtiğinden, bir konu menüsü tek bir problemin ne kadar kişisel hissedilebileceğini sınırlar.

## Terminolojik belirsizlik

“Kişiselleştirilmiş öğrenme”nin geniş, gevşek tanımlı bir şemsiye terim olması yinelenen bir sorundur. Sistematik derlemeler ([[khalifeh-redefining-personalized-learning-ai-2026|Khalifeh ve ark., 2026]]), [[adaptive-learning|uyarlamalı öğrenme]], bireyselleştirilmiş öğretim, özelleştirilmiş öğrenme ve kişiselleştirilmiş öğrenmenin birbirinin yerine kullanıldığını, evrensel olarak kabul görmüş bir tanım bulunmadığını ortaya koyar — bu, araştırma sentezini ve kanıta dayalı uygulamayı karmaşıklaştıran kavramsal bir belirsizlik kaynağıdır. Alan, giderek daha fazla, “kişiselleştirilmiş” sözcüğünün muğlak bir etiket yerine kesin ve kanıta dayalı bir iddiayı belirtmesi için bütünleşik bir çerçeve ve tanım çağrısında bulunmaktadır (bu nokta, bir [[limitations-in-aied-research|zayıf kavram kullanımı eleştirisi]] ile bir kez daha pekişmektedir).

## Uygulama için çıkarımlar

**Eğitmenler için**

- "Kişiselleştirilmiş" sözcüğüne inanmadan önce neyin uyarlandığını sorun: içerik mi, sıra mı, hız mı, duygu durumu mu yoksa sunum mu. Farklı uyarlamalar farklı kanıtlar taşır ve yalnızca bazılarına öğrenme çıktıları eşlik etmektedir.
- İçerik ekleyen sistemler yerine yolu kısaltan sistemleri tercih edin. Düzeltme çalışmasında ölçülen fayda, daha fazla kapsam değil, %22 daha az çalışma süresiydi.
- Üretilmiş bir veri kümesinin sağlayamayacağı bölümleri (veri toplama, ölçme, çalışma tasarımı) gerçek iş olarak koruyun ve kişiselleştirmenin bunların çevresindeki pratik üzerinde işlemesine izin verin.

**Geliştiriciler için**

- Yalnızca etkileşimi ve duyguyu değil, öğrenme çıktılarını da bildirin. Öğrenme kazancının en az bildirilen ölçü olduğu bulgusu, alanın şu anda ne sunduğunun betimlenmesidir, kopyalanacak bir şablon değildir.
- Kendi değerlendirmenizde üretim kalitesini uyarlama kalitesinden ayırın ve ideal olarak ikisini ayrı ayrı bildirin; çünkü güçlü ön koşul geçerliliği, %50'nin altında bir uyarlanabilirlikle bir arada bulunabilmektedir.
- Ödül hedefini başlı başına bir kişiselleştirme tercihi olarak ele alın: öğrenenin bağımsız yetkinliği üzerine eğitilmiş bir pekiştirmeli öğrenme koçu tur süresini %27,9 kısalttı (p = 0.005), oysa kural temelli sönümleme güvenilir bir değişiklik üretmedi.

**Araştırmacılar için**

- Ölçtüğünüz yapılarda kişiselleştirmeyi uyarlamayla karıştırmayı bırakın ve etkiyi hangi mekanizmanın ürettiğini açıkça belirtin.
- Normalleştirilmiş öğrenme kazancını birincil sonuç olarak bildirin; literatürdeki seyrekliği, devralınacak bir gelenek değil, kapatılacak bir açıktır.

## Yaygın yanlış anlamalar

**“Kişiselleştirilmiş öğrenme ile uyarlamalı öğrenme aynı şeydir.”** Uyarlamalı sistemler kişiselleştirmeye giden bir *araçtır*, onun tanımı değildir. Kişiselleştirme aynı ölçüde statik öğrenen profilleri, seçim temelli yollar veya gerçek zamanlı uyarlama yapmayan insan özel öğretmeni uyarlaması yoluyla da sağlanabilir. İkisini eşanlamlı saymak, zengin öğrenen seçimi sunan ancak uyarlamalı motoru bulunmayan bir [[k-12|okulu]] kişiselleştirilmemiş gibi gösterir ve sıkı biçimde uyarlamalı bir alıştırmayı olduğundan daha öğrenen merkezli kılar.

**“Kişiselleştirme daha fazla konu kapsayarak karşılığını verir.”** Bir yolun ardındaki teşhis gerçekten doğrulandığında, kişiselleştirme *kapsamdan çok yükü azaltarak* karşılığını verir: en kısa yol üzerinden düzeltme ortalama 3,82 adımda tamamlandı ve çalışma süresini %22,0 kısalttı (73,8 yerine 57,6 dakika), etkiyi ise bilişsel yük taşıdı. Fayda, saat başına daha fazla içerik değil, daha az gereksiz adımdır.

**“Tutarlı bir [[curriculum-design|müfredat]] üretebilen bir model onu kişiselleştirebilir.”** Üretim ile uyarlama farklı yeteneklerdir ve aralarındaki açık büyüktür. Müfredat üreticileri ön koşul ve [[hallucination-risk|halüsinasyon]] geçerliliğinde güçlüydü (DeepSeek-V3.1 \%90,9’a ulaştı) ancak öğrenene uyarlamada zayıftı: uyarlanabilirlik en fazla \%44,7’de zirve yaptı ve DeepSeek-V3.1’in nihai geçiş oranı Temel koşulda \%29,5’e düştü. Ön koşul geçerliliği kişiselleştirme değildir.

**“Materyali üretmek, gerçek içeriğin dayattığı kısıtı ortadan kaldırır.”** Üretim bir kısıtı gevşetir, diğerlerini gevşetemez. [[arthur-dagflow-agentic-synthetic-data-statistics-2026|DagFlow-AI]], bir öğrenenin belirttiği ilgiye, ders hedeflerine ve amaçlanan beceri düzeyine uygun sentetik istatistik veri kümeleri üretir (gerçek veri kümelerinin nadiren karşıladığı üç yönlü bir eşleşme); ancak yazarları sınırı açıkça belirtmektedir: sentetik veri veri toplamayı, ölçmeyi veya çalışma tasarımını öğretemez, dolayısıyla araç gerçek verinin yerine değil, onu tamamlayıcı niteliktedir.

**“Bu sistemleri doğrulayan şey bildirilen [[learning-gains|öğrenme kazançları]]dır.”** Burada derlenen pekiştirmeli öğrenme ve kişiselleştirme çalışmalarında politikalar, uyarlamalı olmayan temel çizgilere karşı en sık rehberlikle ilgili uyarlamada ve duygusal değişkenlerde (test edilen çalışmaların %63'ünde) üstünlük sağlarken, öğrenme kazancı, özellikle normalleştirilmiş öğrenme kazancı, *en az* bildirilen sonuçtu. Etkileşim ve duyguyu öğrenmeden çok daha fazla bildiren bir literatür, öğrenmenin baskın olduğunun kanıtı değildir.
