---
title: Oyun Temelli Öğrenme
created: "2026-10-14T22:10:00-04:00"
updated: "2026-12-26T02:59:36-05:00"
type: concept
pedagogy: [active-learning, game-based-learning, motivation, student-engagement]
technology: [educational-robotics]
confidence: high
translation_of: concepts/game-based-learning
source_updated: "2026-12-21T23:03:07-05:00"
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
connected_concepts: [educational-robotics, student-engagement, motivation, self-determination-theory, active-learning, simulation, project-based-learning, computational-thinking, cs-education, pedagogy, virtual-and-augmented-reality]
connected_articles: [karampa-students-game-designers-ai-literacy-2026, ai-game-based-learning-systematic-review-2026, game-based-gamified-robotics-education-review-2026, remind-robot-mediated-roleplay-antibullying-2026, motibo-digital-storytelling-robots-motivation-2026, bots-blocks-project-based-robotics-education-2026, white-wu-robotics-ai-education-2026, genai-motivation-engagement-2026, nasa-tlx-workload-gamified-ai-2026, arcs-motivational-ergonomics-gamified-ai-2026, xie-genai-mystery-game-legal-education-2026, hengsawat-ai-game-based-learning-computational-thinking-2026, kumar-picprompt-game-prompt-engineering-k12-2026, flor-unda-machine-learning-serious-games-review-2026, ashley-standards-to-simulation-genai-game-design-2026, du-conversational-ai-spoken-english-2026, yan-design-application-enhanced-serious-game-2026, huang-gamified-movement-assessment-feedback-university-2026, mcgiff-udgames-verifying-grammar-user-llm-2026]
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> **Oyun temelli öğrenme (GBL)** — öğrenmenin ortamı ve bağlamı olarak oyunların kendilerinin (dijital veya fiziksel) kullanılması; oyunun mekanikleri, zorlukları ve ilerleyişi eğitim içeriğini taşır. [[learners|Öğrenenler]] oynayarak öğrenir. Benzer biçimde, **oyunlaştırma**, oyun tasarımı öğelerini (puan, nişan, düzey, liderlik tablosu) oyun olmayan öğrenme etkinliklerine uygular, onları tam bir oyuna dönüştürmeden. YZ ve [[educational-robotics|robotik]] eğitiminde, her iki yaklaşım da teknik içeriği çekici ve güdüleyici kılmak için kullanılır.

## Dikkate Alınması Gereken Sorular

- Oyun temelli öğrenme, öğrenmenin ortamı olarak oyunun kendisini kullanır — oynayarak öğrenirsiniz. Oyunlaştırma ise puan, nişan ve düzeyleri yalnızca oyun olmayan bir etkinliğin üzerine yerleştirir. Bu ikisinin gerçek öğrenme üzerindeki etkisinin, kısa vadeli etkileşime kıyasla ne kadar farklı olduğunu düşünüyorsunuz?
- Karşılaştırmalı bir derleme, oyun temelli öğrenmenin gayriresmî ortamlarda daha yaygın olduğunu, oyunlaştırmanın ise resmî sınıflara hâkim olduğunu ve proje temelli öğrenmeyi desteklediğini buldu. Her yaklaşımın neden farklı bir yuvayı bulduğunu düşünüyorsunuz — ve bu, her birinin nerede en iyi işlediği hakkında bize ne anlatıyor?
- Oyunlaştırma, öz-belirleme kuramına dayanır — [[agency|özerklik]], yetkinlik, ilişkililik. Güdülenme bu ihtiyaçları karşılamaksa, bir puan ve nişan sistemi neden algılanan çaba ve dikkatı nasıl şekillendirdiğine bağlı olarak başarılı veya başarısız olabilir?
- Oyunlaştırmanın tek başına güdülenmeyi artırdığı sıklıkla varsayılıyor. Bir oyunu öğrenmeyi iyileştirdiği için neticelendirmeden önce [[research-methods-aied|araştırmanın]] algılanan çaba ve dikkatle ilgili neyi göstermesi gerekir? Bir oyunun veya nişanların öğrenmeyi gerçekten iyileştirmeden etkileşimi artırdığını — ya da tam tersini — ne zaman gördünüz?

## Giriş

GBL, [[motivation|motivasyon]], [[student-engagement|öğrenci kavraması]] ve [[active-learning|etkin öğrenme]] kuramlarına dayanır: oyunlar içsel güdülenme, anında [[feedback|geri bildirim]] ve özgün problem bağlamları sağlar. Özellikle [[simulation|Simülasyon]], [[project-based-learning|proje temelli öğrenme]] ve [[educational-robotics|eğitimde robotlar]] ile örtüşür. GBL, özellikle [[educational-robotics|eğitimde robotlar]], [[computational-thinking|hesaplamalı düşünme]] ve [[cs-education|BS eğitimi]] açısından ilgilidir; oralarda oyunlar soyut teknik kavramları somut ve eğlenceli hale getirebilir.

## Araştırmada GBL nasıl görünüyor

Bir oyun, oyuncu girdisini Universal Dependencies ile ayrıştırıp dile özgü bir kural bankası uygulayarak dilbilgisi ve anlamı doğrulayabilir; bu, değerlendirmeyi üretimden bağımsız ve belirlenimci tutar. [[mcgiff-udgames-verifying-grammar-user-llm-2026|McGiff ve ark. (2026)]], UDGames v1 ve UDTelephone oyununu; İrlandaca ve İngilizce için kural paketlerini, anlamsal denetimler için bir yargıç modelini ve küçük bir uzman incelemesini sunar. Ayrılmış İrlandaca minimal çiftlerde kural bankası Gramadóir ve yerelde çalıştırılabilen bir Llama temel çizgisinden daha yüksek doğruluğa ulaştı. Bir öğretmen incelemeden sonra bir saat oynadı; hiçbir öğrenen oyunu oynamadı.

- **Robotik eğitimi:** robotik eğitiminde oyun temelli öğrenme ve oyunlaştırmaya ilişkin [[game-based-gamified-robotics-education-review-2026|karşılaştırmalı sistematik bir derleme]], GBL’nin gayriresmî ortamlarda daha yaygın olduğunu bulurken, oyunlaştırmanın resmî sınıflara hâkim olduğunu ve [[project-based-learning|proje temelli öğrenmeyi]] desteklediğini buldu.
- **Robot aracılı oyunlar:** [[remind-robot-mediated-roleplay-antibullying-2026|REMind]], zorbalığa karşı müdahale için robot aracılı bir rol yapma oyunudur ve [[motibo-digital-storytelling-robots-motivation-2026|MotiBo]] güdülenmeyi artırmak için etkileşimli [[storytelling-in-education|dijital hikâye anlatımı]] kullanır.
- **Simülasyon oyunlarında YZ [[conversational-ai|konuşma aracıları]]:** Wenzel, Geiger ve Liening (2026), dijital oyun temelli öğrenmede YZ konuşma aracıları için dört tasarım ilkesi ve on beş tasarım özelliğinden oluşan CAIS-GBL çerçevesini, bilişsel, güdüleyici, [[affective-computing|duygusal]] ve [[sociocultural-learning|sosyokültürel]] etkileşimi kapsayan kuram kaynaklı meta-gereksinimlerden türetir; bunu bir [[equity-in-ai-education|tasarımla eşitlik]] duruşuyla birlikte yaparlar. İş planı simülasyon oyununda somutlaştırılmış aracıları (Lara), bilişsel ve [[community-of-inquiry|sosyal varlık]] ile [[self-regulated-learning|öz düzenlemeli öğrenme]] desteği açısından olumlu karşılandı ve simülasyon oyunlarında sınırlı [[formative-assessment|biçimlendirici]] geri bildirim ile yapılandırılmış [[reflection|yansıma]]nın yaygın boşluğunu giderdi.

- **YZ-GBL etkililiği:** YZ destekli oyun temelli öğrenmeye ilişkin 55 çalışmalık [[meta-analysis-systematic-review|sistematik bir derleme]], bilgi, içsel güdülenme ve duygusal etkileşim üzerinde olumlu etkiler bulur; ama yalnızca 4 çalışma (%7) Yüksek nitelik eşiğini karşıladı ve yalnızca 4’ü (%7) [[rct|RCT]] idi ([[ai-game-based-learning-systematic-review-2026|Kaşarcı ve Yurt, 2026]]). Etkililik, YZ mekanizmasının belirtilmiş bir [[learning-theories|öğrenme kuramı]] ile uyumlanmasına bağlıydı.
- **Öğrenilmiş modeller döngüyü nadiren kapatıyor ve temiz deneme boş çıktı.** Oyunlarda makine öğrenmesi üzerine 49 çalışmalık bir PRISMA derlemesi, modellerin çoğunun yalnızca oyunu yordadığını — 31'inin beşi öğrenen düzeyinde doğrulanmış, ikisi öğrenilmiş bir politika kullanmış — ve en büyük rastgele denemenin oyun ilerlemesini artırdığını (5,60'a karşı 4,49 düzey) ama [[learning-gains|öğrenme kazanımlarını]] artırmadığını buldu (6,60'a karşı 6,87 puan, p = 0,67) ([[flor-unda-machine-learning-serious-games-review-2026|Flor-Unda ve ark., 2026]]).
- Müze oyunları artırılmış gerçekliği ve üretken bir YZ karakterini birleştirebilir. [[yan-design-application-enhanced-serious-game-2026|Yan ve ark. (2026)]], Nantong mavi patiskası üzerine bir ciddi oyun olan DyeVerse’i Çin Mavi Patiska Müzesi’nde 60 lisans öğrencisiyle değerlendirdi ve tam YZ ile AR sürümünü temel sürümle karşılaştırdı. Tam sürüm, AR desen tanıma ve gezinmeyi ziyaretçi sorularını yanıtlayan bir LLM karakteriyle eşleştirdi. Son test öğrenme kazanımları belirgin biçimde daha büyüktü ve oyuncular etkileşimi, eğlenceyi ve kullanılabilirliği daha yüksek puanladı; dalma ve duygusal angajman ise yalnızca hafifçe hareket etti. Sıfır varyanslı bir kontrol grubu ve tutarsız koşul betimlemeleri etki kestirimini zayıflatır.

- **Oyunun oyuncusu değil, yazarı olarak [[generative-ai|GenAI]]:** [[xie-genai-mystery-game-legal-education-2026|Xie ve ark. (2026)]] bir modelin çevrimdışı bir gizemli rol yapma oyunu için yedi karakter ve anlatı malzemesi taslaklaştırmasını sağlamış; oyun ardından kol başına 42 kişilik randomize bir denemede aynı [[teacher-role|öğretim elemanının]] dersini geçmiştir (kısmi *η*² = 0.566). Öğrenciler YZ’yi hiç kullanmamıştır, dolayısıyla etki biçime aittir.

- **Öğrenciler oyuncu olmaktan çok oyun tasarımcısı olarak:** [[karampa-students-game-designers-ai-literacy-2026|Karampa ve ark. (2026)]], 8-12 yaş aralığındaki 22 ilkokul öğrencisine yanlış bilgi hakkında artırılmış bir kaçış kutu oyunu tasarlattı ve [[project-based-learning|proje temelli öğrenmeyi]] [[design-thinking|tasarım odaklı düşünme]] ile Room2Educ8 kaçış odası çerçevesi üzerine yığdı. 20 maddelik DigComp 3.0 anketinde bileşik [[ai-literacy|YZ okuryazarlığı]], 5 puanlık ölçekte 3,684'ten 4,309'a yükseldi, t(21) = −21.086, p < .001 ve beş yeterlilik alanının tümü iyileşti. Sınıf, YZ istek metinleriyle 11 öneri üretti ve bunları tek bir inşa edilebilir oyunda birleştirdi. [[self-report-measures|Öz bildirim]], tek sınıf ve kontrol grubu yok.

- **YZ’yi bir diyalog koçu ve bir zorluk motoru olarak ikiye ayırın.** [[secondary-education|Üst-ortaöğretim]] hesaplamalı düşünme için YZ ile güçlendirilmiş bir Roblox ortamı, iki üç cümleyle sınırlandırılmış ve cevap vermekten men edilmiş bir GPT-4 oyuncu olmayan karakteri, çözüme ulaşma süresi ve hata oranından zorluk belirleyen kural tabanlı bir motorla eşleştirmiştir ([[hengsawat-ai-game-based-learning-computational-thinking-2026|Hengsawat, Junruang ve Kanjug, 2026]]).

- **Oyun içi bir sohbet robotuyla kaçış odaları.** İki aylık bir geliştirme, [[k-12|K-12]] siber güvenlik için tarayıcı tabanlı 3 boyutlu bir kaçış odası üretti; öğrencilerin sorabileceği bir robot hâlinde gömülen bir GPT-4o paneliyle; öğretmenler ikinci uyarlamaya katıldı ve bulmaca zincirindeki bir kestirmeyi kapattı ([[na-yang-escape-room-cybersecurity-2026|Na ve Yang (2026)]]).
- **Üretken birim oyun değil, standart olabilir.** Ashley (2026), Standartlardan Simülasyona çerçevesini önerir: Perplexity AI bir eyalet sertifikasyon hazırlık kılavuzunu alıp yetkinliklere ve bilgi derinliği düzeylerine etiketlenmiş taslak maddeler üretir, Gemini Notebook doğrulanmış seti çalışma notları, iki sesli podcast'ler ve video senaryoları olarak yeniden kurar ve varlıklar Kahoot, Genially ya da karma gerçeklik senaryosuna aktarılır ([[ashley-standards-to-simulation-genai-game-design-2026|Ashley, 2026]]). İddia oyunla değil üretimle ilgilidir — öğretim üyesinin zamanı madde yazmaktan onları doğrulamaya kayar ve her madde bir lisans şablonuna kadar izlenebilir kalır. Kohortu ve sonuç ölçüsü olmayan kavramsal bir çerçevedir, dolayısıyla ortaya çıkan oyunların statik bir derleme kılavuzundan daha iyi öğretip öğretmediğine dair bir şey söylemez.

Tahmin turu, istem metni yazmanın tek başına öğreteceği şeyi öğretebilir. [[kumar-picprompt-game-prompt-engineering-k12-2026|Kumar, Lim, Sotelo ve Driscoll (2026)]], bir oyuncunun bir metinden-görsele modelin işlediği bir istem metni yazıp masadaki diğerlerinin en yakın denemeye oy vermeden önce orijinal istem metnini tahmin ettiği PicPrompt’ı geliştirdi ve bunu gayriresmî bir öğrenme ortamında 2. sınıftan 9. sınıfa 22 öğrenciyle uyguladı. Bir istem metni yazmak ve görseli görmek nedensellik öğretir, ama bir başkasının istem metnini görselden tahmin etmek, izleyicinin okumasının yazarın niyeti olmadığının ortaya çıktığı yerdir; işte bu, sözcük seçimini ve belirginliği önemli kılan şeydir. Kendi kendini bildirimli istem yazma bilgisi dört puanlık ölçekte 2,23’ten 2,73’e hareket etti (p = 0,118, d = 0,35) ve hiç istem yazmamış olanların payı 22 kişiden 8’den 1’e düştü.
- **Oyun katmanı nadiren yalıtılır.** Oyunlaştırılmış ve teknoloji aracılı konuşma pratiği üzerine yapılandırılmış bir derleme, 42 birincil çalışmanın yalnızca yedisinin açık oyun öğeleri ya da tam oyunlar kullandığını, 32’sinin ise oyun öğesi olmadan YZ, VR ya da konuşma tanıma araçlarını sınadığını buldu. YZ ya da VR çalışmalarının hiçbiri oyun mekaniklerini tedavinin geri kalanından ayırmadı ([[du-conversational-ai-spoken-english-2026|Du ve ark., 2026]]).

## Oyunlaştırma

YZ hareket değerlendirmesine oyun öğeleri eklemek, beden eğitiminde hem becerileri hem angajmanı iyileştirebilir. [[huang-gamified-movement-assessment-feedback-university-2026|Huang ve ark. (2026)]], Tayvan’daki bir üniversitede iki mevcut yoga sınıfındaki 80 öğrenciyi karşılaştırdı; bir sınıf düzey, puan, liderlik tablosu ve nişanlarla oyunlaştırılmış duruş kestirimi sistemi kullanırken diğeri oyunlar olmadan aynı değerlendirmeyi kullandı. Oyunlaştırılmış sınıf, hakem değerlendirmeli hareket becerileri son testinde daha yüksek puan aldı, ölçülen angajmanda daha yüksek çıktı ve testleri daha sık alıp sonuçları daha sık denetledi. Örneklem küçüktür ve sınıf atamasıyla belirlenmiştir; hiçbir güdülenme ölçüsü ARCS mekanizmasını sınamadı.

**Oyunlaştırma**, oyun tasarımı öğelerinin (puan, nişan, düzey, liderlik tabloları, zorluklar, ilerleme çubukları) oyun olmayan bağlamlara kullanıcıları güdülemek ve etkileşime geçirmek için uygulanmasıdır. Öğrenmenin bir oyun *aracılığıyla* gerçekleştiği oyun temelli öğrenmenin aksine, oyunlaştırma oyun mekaniklerini var olan bir öğrenme etkinliğinin üzerine yerleştirir, onu tam bir oyuna dönüştürmeden. Eğitimde güdülenmeyi, [[student-engagement|öğrenci kavraması]] ve ısrarı artırmak için kullanılır ve resmî sınıf ortamlarında yaygın biçimde uygulanır.

Oyunlaştırma güdülenme kuramına dayanır; özellikle [[self-determination-theory|öz belirleme kuramı]] (özerklik, yetkinlik ve ilişkililiği destekler) ve davranış değişimi çerçevelerine. Robotik gibi uygulamalı alanlarda [[project-based-learning|proje temelli öğrenme]] ile özel bir sinerji göstermiştir. Araştırmalar şunu gösteriyor:

- **Robotik eğitimi:** karşılaştırmalı derleme, oyunlaştırmanın robotik eğitiminde resmî sınıflara hâkim olduğunu (p < .001) ve [[project-based-learning|proje temelli öğrenmeyi]] güçlü biçimde desteklediğini (p = .009), oyun temelli öğrenmenin ise gayriresmî ortamlarda daha yaygın olduğunu buldu.
- **Etkileşim ve güdülenme:** oyunlaştırma, YZ, [[cs-education|programlama]] ve [[stem-education|STEM]] öğrenme bağlamlarında öğrenen etkileşimini ve güdülenmesini artırmak için bilgi tabanı boyunca kullanılır. [[genai-motivation-engagement-2026|Üretici YZ, güdülenme ve etkileşim]] araştırmaları, oyunsu öğelerin YZ ile nasıl birleşerek öğrenen ilgisini sürdürdüğünü inceler. İki 2026 çalışması bunu, oyunlaştırılmış ve YZ destekli koşulları geleneksel öğretimle karşılaştırarak genişletir: [[nasa-tlx-workload-gamified-ai-2026|bir NASA-TLX çalışması]] geleneksel, oyunlaştırılmış ve YZ destekli öğrenme koşullarında algılanan iş yükünü ölçtü ve [[arcs-motivational-ergonomics-gamified-ai-2026|bir ARCS çalışması]], [[professional-training|iş yeri eğitimi]] için çıkarımları olan oyunlaştırılmış ve YZ destekli öğrenmede güdüleyici “ergonomiyi” inceledi. Birlikte, oyunsu ve YZ destekli tasarımların güdüleyici yararının, [[motivation|algılanan çabayı]], iş yükünü ve dikkati nasıl şekillendirdiklerine (örneğin ARCS dikkat/alaka boyutları) bağlı olduğunu, yalnızca oyunlaştırmaya değil, netleştirir.

GBL ve oyunlaştırma birlikte [[educational-robotics|eğitimde robotlar]], [[student-engagement|öğrenci kavraması]], [[motivation|motivasyon]], [[self-determination-theory|öz belirleme kuramı]], [[active-learning|etkin öğrenme]], [[simulation|simülasyon]], [[project-based-learning|proje temelli öğrenme]] ve [[computational-thinking|hesaplamalı düşünme]] ile bağlantı kurar.

## Uygulama için çıkarımlar

**Eğitmenler için**

- Oyunun öğrencilere neyi tekrarlattığını sorun, öğrencilerin ondan hoşlanıp hoşlanmadığını değil. Doğru işlemin tekrarı mekanizmadır; hoşlanma, tekrarı katlanılabilir kılan şeydir.
- Güdülenme ve bilgi sonuçlarını ayrı iddialar olarak ele alın ve içsel güdülenmedeki bir artışın öğrenme kanıtı olarak raporlanmasına izin vermeyin.
- Olumlu bir sentezin gücüyle bir başlığı benimsemeden önce niteliği derlemenin kendi çubuğuna göre denetleyin: çalışmaların yalnızca %7'si bu çubuğu karşıladı.

**Geliştiriciler için**

- Öğrenme çıktılarını etkileşim ve duygudan ayrı olarak ölçün ve her ikisini de yayımlayın.
- Önce verimli alıştırmayı, sonra oyun katmanını kurun; zayıf alıştırmanın üzerine konan bir oyun katmanı, hiç kıt olmayan parçayı otomatikleştirmiştir.

**Araştırmacılar için**

- Alanın hacmini değil tasarım niteliğini yükseltin; %7'lik yüksek nitelik oranı, ne sonuç çıkarılabileceği üzerindeki bağlayıcı kısıttır.

- **Bir simülasyonda konuşmaya dayalı geri bildirim, dışsal yükü düşürmeden ilgili yükü artırır.** **234 öğrencinin** yer aldığı beş haftalık bir iş simülasyonu oyununda, GPT-4o tabanlı bir geri bildirim sohbet robotunun düzenli kullanıcıları, erişimi olup etkileşime girmeyen kullanıcılara (β = −.468, p < .001) ve statik geri bildirim kontrolüne (β = −.253, p = .028) kıyasla **anlamlı biçimde daha yüksek ilgili [[cognitive-load-theory|bilişsel yük]]** bildirdi; oysa **dışsal yük her iki spesifikasyonda da etki göstermedi** (F(1, 219) = 0.499, p = .481). Her iki yük de **beş hafta boyunca azaldı** (dışsal β = −.388, p < .001); bu, etkileşim yerine bilişsel yük üzerinde ölçülen bir yenilik etkisidir ([[wenzel-conversational-ai-feedback-cognitive-load-game-2026|Wenzel, Geiger ve Liening, 2026]]). Tasarım noktası, geri bildirimin [[personalized-learning|kişiselleştirme]], işaretleme, bölümleme ve ileriye dönük yapıyı 19 somut gösterge üzerinden taşımasıdır; tek başına sohbet robotu yüzeyi müdahale değildir.

## Yaygın yanlış anlamalar

**“YZ destekli oyun temelli öğrenmenin sağlam bir kanıt tabanı vardır.”** İddianın arkasındaki sentez hem geniş hem incedir. **55 çalışmalık bir sistematik derleme** bilgi, içsel güdülenme ve duygusal etkileşim üzerinde olumlu etkiler bulur, ancak yalnızca **4 çalışma (%7) derlemenin Yüksek nitelik eşiğini karşıladı**. Çalışmaların %93'ünün derlemenin kendi nitelik çubuğunun altında kaldığı bir korpustan çekilen birleşik olumlu etki, tasarım için temel alınacak bir bulgu değil, arkasına bir literatür eklenmiş bir hipotezdir.

**“Güdülenme ve bilgi üzerindeki olumlu etkiler birbirini pekiştirir.”** Ayrı ayrı ölçülürler ve daha geniş literatürde ayrı ayrı zamanlanırlar: [[student-engagement|etkileşim ve başarı]] farklı zaman çizelgelerinde ilerler, bu nedenle içsel güdülenmeyi artıran bir oyun tek bir sonucu göstermiş olur. Güdülenme sonucunu bilgi sonucunu destekleyen bir kanıt olarak ele almak, iki parçalı bir bulguyu tasarımın desteklediğinden daha güçlü bir bulguya şişirir.

**“Bir oyun öğrencileri etkileşime geçiriyorsa öğrenme eğlenceden gelir.”** Eğlence, oyunun katlanılabilir kıldığı tekrarın sunum mekanizmasıdır, öğrenmenin mekanizması değil. Verimli alıştırma eklemeden etkileşim ekleyen bir oyun, zaten hiç kıt olmayan parçayı eklemiş olur.
