---
connected_resources: [mglearn]
title: Çok Dilli Öğrenme
created: "2026-10-14T21:50:00-04:00"
updated: "2026-12-26T02:59:36-05:00"
type: concept
technology: [llm]
ethics: [culturally-relevant-pedagogy, digital-divide, equity-in-ai-education, global-south, inclusive-learning, multilingual-learning]
discipline: [language learning]
confidence: medium
translation_of: concepts/multilingual-learning
source_updated: "2026-12-21T06:13:49-05:00"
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
connected_concepts: [differential-effects-across-learner-groups, language-learning, llm, equity-in-ai-education, global-south, digital-divide, culturally-relevant-pedagogy, inclusive-learning, generative-ai]
connected_articles: [ai-scoring-language-bias-physics, bilingual-llm-lecture-companion-srl-2026, bush-quadrilingual-code-switching-conversational-ai-2026, genai-chatbots-language-learning-affordances-review-2026, iks-instruct-dataset-indian-knowledge, kutti-ai-voice-first-learning-companion, llm-comparative-judgment-writing-screening-2026, llm-cultural-relevance-k12, multilingual-adaptive-learning-nigeria-2026, scaffolding-critical-engagement-genai-minority-students, structural-silence-underrepresented-language-ai-2026, wang-lote-teachers-generative-ai-engagement-2026, xiao-k12-teachers-genai-cultural-distance-2026, broughton-ai-coaching-teacher-efficacy-multilingual-2026, bakken-writing-communities-driven-cross-linguistic-2026, paul-theory-practice-human-synergy-ethical-2026, wan-digital-scaffolding-minority-language-learners-2026, cantero-sandoval-bakhtinian-framework-multilingual-writing-2026]
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> YZ eğitiminde çok dilli öğrenme, eğitimsel [[ai-technologies|teknolojiler]] ve YZ tabanlı sistemlerin öğrenenlere diller, lehçeler ve düşük kaynaklı dilsel bağlamlar arasında nasıl destek verdiğini — ve YZ sistemleri öncelikle baskın diller için kurulduğunda dilsel dışlamanın risklerini — kapsar.

## Dikkate Alınması Gereken Sorular

- Çoğu YZ modeli öncelikle İngilizce gibi yüksek kaynaklı dillerde eğitilir. Farklı bir dilde düşünüyor, çalışıyor ya da değerlendiriliyorsanız, araç İngilizce'de 'çalışıyor' gibi görünse bile bu sizi nasıl sistematik şekilde dezavantajlı konuma getirebilir?
- Gerçek eşitlik, YZ içeriğini başka bir dile basitçe çevirmenin ötesinde neyi gerektirir?
- Otomatik değerlendirme dil önyargısı sergileyebilir, hatta aynı akıl yürütme için bile ana dili konuşan olmayanları cezalandırarak. YZ puanlama uyguluyor olsaydınız, yalnızca tek bir dilde doğru olması yerine diller arasında adil olduğundan emin olmak için neyi denetlerdiniz?
- Düşük kaynaklı diller, pratik donanım sınırları altında bile derlenmiş külliyatlarda [[llm-training-and-fine-tuning|ince ayar]] yapılarak hizmet görilebilir. Verimlilik ile modelin düşük kaynaklı bir dili ne kadar sadakatle ele alması arasında hangi ödünleşimleri beklersiniz?
- Çok dilli YZ, kültürel olarak ilgili pedagojiyi yansıtacak şekilde çevirinin ötesine geçmelidir — dilsel *ve* bağlamsal olarak uygun içerik. Kusursuz çevrilmiş içerik, yerel bağlamı ve kültürü göz ardı ederse bir öğrenci için nasıl başarısız olabilir?

## Giriş

Çok dilli öğrenme, baskın dillerden başka dillerde çalışan ya da düşünen öğrenenler için eğitimle ilgilenir ve eğitimde YZ’nin çekirdek bir eşitlik boyutudur: [[generative-ai|üretken YZ]], ezici ölçüde yüksek kaynaklı dillerde eğitilir ve ayarlanır, bu da diğer herkesi sistematik şekilde dezavantajlı konuma getirebilir. Tema teknik çalışmayı (modelleri düşük kaynaklı dillere ve lehçe külliyatlarına uyarlama, baskın olmayan dillerde [[rag|geri getirme]]), pedagojik kaygıları ([[culturally-relevant-pedagogy|yerel temelli öğretim]]) ve yapısal eşitliği (kim yararlı eğitim YZ’sine hiç erişebilir) kapsar — bu da onu [[digital-divide|dijital uçurum]] ve [[equity-in-ai-education|eşitlik]] ayrılmaz kılar.

## Genel Bakış

Çok dilli öğrenme, [[ai-education|eğitimde Yapay Zeka]]nın çekirdek bir eşitlik boyutudur. Üretken YZ ve [[llm|YZ’ler]], ezici ölçüde yüksek kaynaklı dillerde eğitilir ve ayarlanır, bu da başka dillerde çalışan ya da düşünen öğrenenleri sistematik şekilde dezavantajlı konuma getirebilir. Tema teknik zorlukları (modelleri düşük kaynaklı dillere, lehçe külliyatlarına, baskın olmayan dillerde [[rag|RAG]]a uyarlama), [[pedagogy|pedagojik]] kaygıları (kültürel olarak ilgili ve yerel temelli öğretim) ve yapısal eşitliği (kim yararlı eğitim YZ’sine hiç erişir) kapsar.

## Teknik yaklaşımlar

- **Düşük kaynaklı diller için ince ayar:** Nwogo ve ark. (2026), bir talimat ayarlı YZ’yi bir [[adaptive-learning|uyarlanabilir öğrenme]] platformu içinde derlenmiş bir Nijerya Pidgin külliyatında [[multilingual-adaptive-learning-nigeria-2026|ince ayar yaptı]] ve nicelemedeki (4/5/8-bit) ödünleşimleri anlamsal doğruluk ile hesaplama verimliliği arasında sistematik olarak analiz etti — düşük kaynaklı dillerin pratik donanım sınırlarıyla hizmet görebileceğini gösterdi. Ayrıca [[self-regulated-learning|öz-düzenlemeli öğrenme]] için [[bilingual-llm-lecture-companion-srl-2026|iki dilli YZ ders arkadaşına]] bkz.
- **Külliyat ve veri eşitliği:** derlenmiş külliyatlar kurmak (örneğin Nijerya Pidgin, [[iks-instruct-dataset-indian-knowledge|IKS-Instruct]] üzerinden Hint bilgi sistemleri), modellerin öğrenenlerin kendi dillerinde çıktı üretmesini sağlamanın yinelenen bir stratejisidir.
- **[[speech-and-voice-technologies|Ses öncelikli]] ve sözlü bağlamlar:** [[kutti-ai-voice-first-learning-companion|ses öncelikli arkadaşlar]] ve [[structural-silence-underrepresented-language-ai-2026|yapısal sessizlik analizleri]], metin tabanlı YZ’nin yetersiz temsil edilen dillerin konuşucuları için başarısız olduğu bağlamları ele alır.

## Eşitlik ve pedagoji

Çok dilli YZ, [[culturally-relevant-pedagogy|kültürel olarak ilgili pedagojiyi]] yansıtacak şekilde çevirinin ötesine geçmelidir — dilsel ve bağlamsal olarak uygun içerik üretmelidir. [[llm-cultural-relevance-k12|K-12’de YZ kültürel ilgisi]] ve [[scaffolding-critical-engagement-genai-minority-students|azınlık öğrenciler arasında Üretken YZ ile eleştirel etkileşim]] çalışmaları, dilsel ve kültürel uyumun öğrencilerin gerçekten yarar görüp görmediğini şekillendirdiğini gösterir. Ele alınmadığında, YZ’deki tek dilli önyargı [[digital-divide|dijital uçurum]] derinleştirir ve [[equity-in-ai-education|Küresel Güney genelinde Eşitliği]] [[global-south|Küresel Güney genelinde]] zarara uğratır.

Dijital iskeleleme çoğunlukla dilsel olmaktan çok geneldir. [[wan-digital-scaffolding-minority-language-learners-2026|Wan ve ark. (2026)]] Guangxi’de dilsel azınlık öğrenenlere hizmet veren iki ilkokulda müdürler, öğretmenler, veliler ve 4. sınıf öğrencileriyle görüşmüştür. Altyapı sağlam ve çok ortamlı platformlar rutinken, teknoloji hedefli bir dil iskelesi olarak değil genel bir öğretim yardımcısı olarak işlev görmüştür; öğrenciler altyazı, dikte, ses tanıma ve lehçe tanıyan özellikler isterken yetişkinler düzenleme ve verimliliği vurgulamıştır.

[[bakken-writing-communities-driven-cross-linguistic-2026|Bakken ve ark. (2026)]] çevirinin üretimin yerine geçmek yerine görünür ve düzeltilebilir kaldığında nasıl görünebileceğini gösterir. Norveç, İspanya, Portekiz ve İrlanda’da üst sınıf ilkokul öğrencilerini birbirine bağlayan ulusötesi bir yazma platformunda öğrenciler metin yazmış, LLM çevirileri almış ve akranlarının çevirilerini düzenlemiştir. 151 anket katılımcısı genelinde katılım üç rolde de yüksekti; görüşmeler ise beliren izlerkitle farkındalığını, çoğunlukla yazım ve noktalamada kalan düzenlemeyle birlikte gösterdi. Yazarlar vakayı, modelin insan yargısının yerine geçmediği ek bir üye olduğu bir yazma topluluğu olarak okur.

28 Avustralya [[higher-ed|üniversitesinin]] eğitimle ilgili YZ ilkelerine ilişkin bir inceleme, 28’inin hiçbirinin ana dili İngilizce olmayan öğrencileri ele almadığını buldu. Dile yapılan tek atıflar, Edith Cowan’da izin verilen bir kullanım ve Bond’da YZ çevirisine getirilen bir yasaktı; bu da soruyu kurumsal ilkeye değil tek tek derslere bırakıyor ([[gu-cultural-sensitivity-ai-principles-2026|Gu, 2026]]).

[[paul-theory-practice-human-synergy-ethical-2026|Paul ve ark. (2026)]] bu boşluğu bir tasarım çerçevesine dönüştürür. FABLE çok dilli YZ kullanımı için beş boyut adlandırır: Adalet, Özerklik, Yararlılık, Öğrenme Dürüstlüğü ve Açıklanabilirlik. Çerçeve, eleştirel bir anlatı sentezi ve 48 dil öğretmeni ve uygulayıcıyla yapılan keşfedici bir ankettan doğmuştur; katılımcılar beş boyutun tümünün ilgili ve uygulanabilir olduğunu orta ila güçlü düzeyde onaylamıştır; yazarlar bunu kanıtlanmış etkililik değil, ilgililik için ilk kanıt olarak sunar.

Diller arası geçiş (translanguaging), üretken [[conversational-ai|sohbet robotlarının]] eklediği ve önceki dil araçlarının sahip olmadığı bir olanaktır. 24 çalışma üzerine bir [[meta-analysis-systematic-review|sistematik derlemede]] öğrenenler, [[language-learning|hedef dile]] köprü olarak kendi dillerinde bağlamsallaştırılmış ifadeler ve açıklamalar istedi; derleyiciler bu kullanımı yeniden paketlenmiş değil yeni bir alt olanak olarak sınıflandırır ([[genai-chatbots-language-learning-affordances-review-2026|Lopez ve Arabadzhy (2026)]]).

Araç kullanımına geçmenin dil maliyeti ölçülebilir: [[zangari-student-created-ai-agents-codesigned-instruction-2026|Zangari vd. (2026)]], İngilizce öğrenenlerin iskelemeli bir [[agentic-ai|ajan]] oluşturma eğitiminde ana dili konuşanlara göre anlamlı biçimde daha uzun sürdüğünü, açık uçlu tasarım görevinde ise fark olmadığını buldu.

İngilizce, günde dört dilin kullanıldığı yerlerde bile egemenliğini koruyor. Curaçao ve Aruba’daki 42 öğrenci arasında iki üçte biri YZ için tercih ettikleri dil olarak İngilizce’yi adadı; yalnızca GPT oturumları, konuşma yerel bir konuya döndükçe Papiamentu’ya kaydı ([[bush-quadrilingual-code-switching-conversational-ai-2026|Bush vd. (2026)]]).

**Desteklenmeyen diller bir istek metni sorunu değil, yapısal bir duvardır.** Güney Afrika, Tayvan ve Amerika Birleşik Devletleri'nde 30 [[k-12|K-12]] [[teacher-role|öğretmeniyle]] yapılan görüşmelerde sekiz öğretmen kullanılabilir Sepedi, Sesotho veya Afrikaans çıktısı alamadı ve bir Tayvanlı öğretmen iki yerel dilden hiçbirini alamadı ([[xiao-k12-teachers-genai-cultural-distance-2026|Xiao ve ark. (2026)]]). Yazarlar bir modelin varsayılan kültürel dağarcığı ile bir sınıfın talepleri arasındaki boşluğu **kültürel mesafe** olarak adlandırır ve bunu öğretmenin harcadığı çabayla ve bu çabanın kullanılabilir bir çıktı verip vermediğiyle derecelendirir. Küçük düzenlemeler düşük mesafeyi, sürekli yeniden istem yazma orta mesafeyi, eksik diller, sayısallaştırılmamış bilgi ve içerik filtreleri ise hiçbir öğretmen çabasının kapatamadığı yüksek mesafeyi işaretler. Mesafe bir araca ya da bir kültüre değil bir göreve bağlanır; bu yüzden aynı öğretmen birkaç düzeyde birden yer aldı.

[[broughton-ai-coaching-teacher-efficacy-multilingual-2026|Broughton ve ark. (2026)]] bu yükü azaltmanın başka bir yolunu gösterir: bir yıl süren bir ilkokul koçluk çalışmasında bir YZ ajanı WIDA dil standartlarını müfredat rubriklerine çevirmiş, koçlar ise veri diyaloglarına önderlik etmiştir. Öğretmenler ajan üretimi rubrikleri kaynak çizelgelerden daha kullanışlı bulmuş, ancak araç eğitimcilerde kalan dil-mi engellilik yargısını yapamamıştır. Vaka, çok dilli öğrenenler için YZ’nin çevirmen ya da yerleştirme aracı olarak değil yorumlayıcı bir iskele olarak K-12 modelini ekler.

## Değerlendirme önyargısı

Çok dilli kaygılar [[automated-assessment|otomatik değerlendirmeyi]] de etkiler: [[ai-scoring-language-bias-physics|YZ puanlaması dil önyargısı sergileyebilir]] (örneğin [[physics-education|fizikte]]), ana dili konuşan olmayanları cezalandırarak. Değerlendirme araçlarının diller arasında adil olmasını sağlamak [[assessment-validity|değerlendirme geçerliliği]] bir parçasıdır.

YZ tabanlı karşılaştırmalı yargı, önyargının modelden çok insan temel çizgisini izlediği bir durumdur: 3–6. sınıf [[writing-education|bilgilendirici yazımı]] için puanlar araştırmacı [[rubrics|rubrikleriyle]] yakınsadı (r = ,59–,73) ve insan puanlamaya benzer çok dilli öğrenenler için öngörüsel-önyargı örüntüleri gösterdi, daha büyük model yeteneğinin ya da maliyetin geçerliliği iyileştirdiğine dair hiçbir kanıt yoktu ([[llm-comparative-judgment-writing-screening-2026|Mercer & Reed (2026)]]).

## Uygulama için çıkarımlar

- **YZ’yi öğrenenlerin kendi dillerine yayın, yalnızca İngilizce’ye değil.** İngilizce tek dilli araçları zorlamak yerine modelleri düşük kaynaklı ve baskın olmayan diller için ince ayarlayın ya da yapılandırın ([[multilingual-adaptive-learning-nigeria-2026|Nijerya Pidgin platformu]]); mümkün olduğunda YZ’yi [[rag|RAG]] ve yerel külliyatlarla eşleyin.
- **Değerlendirmeyi dil önyargısına karşı koruyun.** [[ai-scoring-language-bias-physics|YZ puanlaması]] ana dili konuşan olmayanları cezalandırabilir — [[assessment-validity|değerlendirme geçerliliği]] ve [[equity-in-ai-education|adilliği]] korumak için dil farkında ya da insan moderasyonlu değerlendirme kullanın.
- **Kültürü ve bağlamı yansıtın, yalnızca çeviriyi değil.** Çok dilli YZ, [[culturally-relevant-pedagogy|kültürel olarak ilgili pedagojiye]] götüren şekilde çevirinin ötesine geçmelidir — dilsel ve bağlamsal olarak uygun içerik üretmelidir ([[llm-cultural-relevance-k12|K-12 kültürel ilgisi]]).
- **YZ’yi çok dilli destek yapılarıyla eşleyin.** Metin tabanlı YZ’nin başarısız olduğu yerlerde ses öncelikli ve sözlü kipleri kullanın ([[kutti-ai-voice-first-learning-companion|ses öncelikli arkadaşlar]]) ve iki dilli bağlamlarda [[self-regulated-learning|öz-düzenlemeyi]] destekleyin ([[bilingual-llm-lecture-companion-srl-2026|iki dilli ders arkadaşı]]).
- **Dijital uçurumu izleyin.** YZ’deki tek dilli önyargı, [[digital-divide|dijital uçurum]] derinleştirir ve [[global-south|küresel güney]] genelinde erişimi zarara uğratır — araç seçimiyle birlikte eşitlikçi altyapı ve erişim için plan yapın.
- **Uyarlama işi öğretmene düşer.** [[wang-lote-teachers-generative-ai-engagement-2026|Wang, Ding ve Liu (2026)]], İngilizce dışındaki dilleri öğreten üniversite öğretmenlerinin istemleri uyarladığını, modelin dilini düzelttiğini, içeriği kültürel olarak yeniden bağlamsallaştırdığını ve rutin olarak araç değiştirdiğini buldu. Bu iş, zayıf dijital yetkinlikten değil dilsel hiyerarşiden dayatılır ve yalnızca aracın kullanılıp kullanılmadığını sayan benimseme istatistiklerinde görünmez.

## Yaygın yanlış anlamalar

- **"Hedef dil ilk günden egemen olmalıdır."** **24 çalışma üzerine bir sistematik derlemede**, öğrenenler **hedef dile köprü olarak kendi dillerinde bağlamsallaştırılmış ifadeler ve açıklamalar** istedi; derleyiciler bu kullanımı bir geçici çözüm değil gerçekten yeni bir alt olanak olarak sınıflandırır. Ana dili desteği kaçınma değil [[scaffolding|iskeleleme]] işlevi gördü.
- **"YZ dil değerlendirmesi çok dilli yazarlara karşı yanlıdır."** Burada önyargı modelden çok **insan temel çizgisini** izledi: **3-6. sınıf bilgilendirici yazımı** üzerine LLM tabanlı karşılaştırmalı yargı **araştırmacı rubrikleriyle yakınsadı (r = ,59-,73)** ve insan değerlendiricilerin gösterdiği örüntünün aynısını gösterdi. Bu, mutlak anlamda adillik kanıtı değildir; modelin mevcut çarpıklığın üzerine yeni bir çarpıklık eklemediğinin kanıtıdır.
- **"Yararlı olan kısım çeviri kalitesindeki çıktıdır."** Köprü kullanımı açıklayıcı ve bağlamsaldır, ikame edici değil. Öğrenenin kendi üretiminin yerine geçen bir araç, köprünün mümkün kılmayı amaçladığı alıştırmayı ortadan kaldırır.
