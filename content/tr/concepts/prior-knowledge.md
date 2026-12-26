---
title: Önceki Bilgi
created: "2026-10-14T21:36:00-04:00"
updated: "2026-12-26T02:59:36-05:00"
type: concept
foundations: [learning-design]
pedagogy: [constructivist, learning-theories, metacognition, prior-knowledge, scaffolding]
technology: [personalized-learning, student-modeling]
confidence: high
assessment: [evaluative-judgment]
translation_of: concepts/prior-knowledge
source_updated: "2026-12-24T13:31:15-05:00"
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
connected_concepts: [learners, constructivist, personalized-learning, student-modeling, misconceptions, icap-framework, knowledge-tracing, scaffolding, self-regulated-learning, transfer-of-learning, metacognition, cognitive-offloading, desirable-difficulties, learning-theories, productive-failure, retrieval-spacing-interleaving, prerequisite-skills, evaluative-judgment]
connected_faqs: [ai-diagnosing-student-misconceptions, introduce-and-fade-ai-assistance]
connected_articles: [agentic-ai-pedagogical-best-practice-2026, genai-mindtool-generative-learning, nie-personavlm-long-term-personalization-2026, lodge-loble-cognitive-offloading-2026, cognitive-offloading-llm-synthesis-writing, bridging-instructional-design-framework-math, knowledge-building-tutor-learning-2026, rachatasumrit-example-problem-ratio-2026, adaptive-intelligent-tutoring-primary-mathematics-2026, soobedar-de-villeneuve-knowledge-first-sequencing-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, zhang-learner-prior-language-knowledge-play-2026, stadler-prior-knowledge-llm-medical-scientific-inquiry-2027]
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> **Önceki bilgi** — öğrenenin yeni bir öğrenme görevine getirdiği mevcut bilgi, beceri, inanç ve zihinsel modeller. Sonraki öğrenmenin en güçlü tek belirleyicisidir: yeni bilgi, öğrenenin zaten bildiği şeyler üzerinden — ve onlarla bütünleşerek — yorumlanır; dolayısıyla önceki bilgiyi etkinleştiren ve üzerine inşa eden öğretim, her öğreneni boş bir sayfa olarak ele alan öğretimden daha güçlü ve daha kalıcı öğrenme üretir. [[ai-education|Eğitimde YZ]]’de, önceki bilgi; öğrencinin mevcut durumuna [[personalized-learning|öğretimi]] uyarlamada [[student-modeling|öğrenen modellemesi]], bilginin mevcut zihinsel modeller üzerine etkin biçimde inşa edildiği [[constructivist|yapılandırmacılık]] ilkesinde ve içeriği önceden getirip sunan YZ araçlarının önceki bilgiyi etkinleştiren [[retrieval-spacing-interleaving|geri çağırma pratiğini]] atlatma riskinde merkezi bir yere sahiptir.

## Dikkate Alınması Gereken Sorular

- Derinden öğrendiğiniz bir şey ve öğrenmesi zor geldiğiniz bir şey nedir? Aradaki farkın ne kadarı başlarken zaten bildiklerinizden geldi?
- Önceki bilgiye sahip olmak yeterli değil — bilgi etkin biçimde geri çağrılmalı ve bağlanmalıdır. Zaten bildiğiniz bir şeyi hatırlamanızın (veya hatırlayamamanızın) yeni bir şeyi ne kadar iyi öğrendiğinizi ne zaman değiştirdi?
- Önceki bilgi yanlış olduğunda (bir yanlış kanı) öğrenmeyle *çatışabilir*. Yeni ve doğru bilgiyi öğrenmeyi zorlaştıran bir inancınız oldu mu?
- Yanıtları önceden getiren üretici bir YZ, önceki bilgiyi etkinleştiren geri çağırma pratiğini atlatabilir. Size öğrenmenize yardımcı olmak için tasarlanmış bir araç, bildiklerinizi hatırlamanızı nasıl engelleyebilir?
- Bir YZ kişiselleştirmek için önceki bilgi durumunuzu tahmin etmek zorundaysa, bu tahmin yanlış olduğunda ne olur? Bir sistemin zaten bildiklerinizi doğru biçimde bilebileceğinden ne kadar eminsiniz?
- “Önceki bilgiyi etkinleştirmek”, öğrencilere [[teacher-role|öğretime]] geçmeden önce sadece bir soru sormaktan nasıl farklıdır? Bu etkinleştirmeyi, onu izleyen öğrenmeyi gerçekten derinleştiren şey ne olurdu?

## Giriş

Önceki bilgi etkinleştirme, [[learning-sciences|öğrenme bilimleri]]’nin en sağlam bulgularından biridir: [[learners|öğrenenler]] yeni materyali boşlukta emmez, mevcut şemalar üzerine yerleştirir ve bu yerleştirmenin kalitesi, kalıcılığı ve [[transfer-of-learning|aktarımı]] belirler. Kavram, Ausubel’in ön düzenleyicilerini, yeni öğretimden önce önceki bilginin etkinleştirilmesini, bilinenin etkinleştirilmesi ve güçlendirilmesi biçimi olarak geri çağırma pratiğini ve öğrenenlerin zaten bildiklerinin teşhisî [[assessment|değerlendirme]] destekler. YZ çağında, [[generative-ai|üretici YZ]] etkinleştirmeyi ya *destekleyebildiğinden* (öğrencileri bildiklerini hatırlamaya ve bağlamaya [[prompt-engineering|yönlendirerek]]) ya da onu tamamen *atlatabildiğinden* (öğrencinin geri çağırmak veya bütünleştirmek zorunda kalmadan anında bir yanıt veya önceden getirilmiş içerik sunarak) önceki bilgi yeni bir aciliyet kazanmıştır.

Bir [[prerequisite-skills|önkoşul beceriyi]] belirlemek için sonraki adımdan geriye doğru çalışın. Bir öğrenci bir denklemin neyi temsil ettiğini biliyor olabilir ama farklı değişkenleri yalnız bırakmayı gerektiren bir fizik dersinden önce onu yeniden düzenleme pratiğine hâlâ ihtiyaç duyabilir.

## Önceki bilginin rolü

- **Öğrenmenin en güçlü belirleyicisidir.** On yıllık [[research-methods-aied|araştırma]], öğrenenin zaten bildiğinin, hemen hemen her faktörden daha güçlü biçimde [[learning-gains|öğrenme çıktılarıyla]] ilişkili olduğunu gösterir; çünkü yeni bilgi mevcut zihinsel modellere göre kodlanır. Her öğrenenin önceki bilgi durumuna uyum sağlayan YZ sistemleri bu nedenle verimlilik ve [[transfer-of-learning|aktarım]] açısından özellikle umut vaat eder.
- **Bir randomize karşılaştırmada ne kadar daha güçlü olduğu.** Başka her bakımdan aynı olan iki ikinci sınıf [[math-education|matematik]] [[intelligent-tutoring|özel ders öğretmeni]] — yalnızca görev seçiminin Bayesçi bir bilgi izleme ustalık tahminini izleyip izlememesiyle farklılaşan — son test puanlarında hiçbir fark üretmedi. Önceki bilgi bu puanları η²p = ,63 düzeyinde öngördü (F(1, 124) = 206,99, p < ,001), uyarlamalı sıra ise η²p = ,00 açıkladı ([[adaptive-intelligent-tutoring-primary-mathematics-2026|Sibley, Berner ve Schmalfeldt (2026)]]). Uyarlama alıştırmanın sırasını yeniden düzenler; sonucu yine de öğrenenin getirdiği şey taşır.
- **Sahip olmak değil, etkinleştirmek önemlidir.** Önceki bilgiye sahip olmak yeterli değildir — bilgi etkin biçimde geri çağrılmalı ve yeni materyale bağlanmalıdır. “Önceki bilgiyi etkinleştirmek”in standart bir [[pedagogy|öğretim]] hamlesi olmasının nedeni budur; geri çağırma pratiğinin (bilgi eklemeden önce bildiğinizi hatırlamak) basit yeniden maruz bırakmanın ötesinde öğrenmeyi iyileştirmesinin nedeni de.
- **Öğrenmeyi yürüten işi kimin yaptığını her zaman tahmin etmez.** 23 [[k-12|ortaokul]] öğretmeniyle yapılan beş günlük bir [[learning-by-teaching|öğreterek öğrenme]] çalışmasında, önceki test puanları bir öğretmenin ürettiği bilgi kurma yanıtlarının payını tahmin etmedi ve bilgi kuran düşük önceki bilgili öğretmenler istatistiksel olarak yüksek önceki bilgili akranlarıyla aynı düzeyde tamamladı ([[knowledge-building-tutor-learning-2026|Ameen ve ark., 2026]]).
- **Yorumu şekillendirir.** Öğrenenler yeni bilgiyi zaten inandıkları şey üzerinden yorumlar. Bu inançlar yanlış olduğunda ([[misconceptions|YZ hakkında yanlış kanılar]]), önceki bilgi öğrenmeyle *çatışabilir*; öğretimin nötr bir başlangıç noktası varsaymak yerine yanlış kanıları ortaya çıkarıp ele almasının nedeni budur.
- **Öğrenen modellemesini yönlendirir.** Kişiselleştirmek için bir YZ sistemi, öğrencinin önceki bilgi durumunu tahmin etmek zorundadır — [[knowledge-tracing|bilgi izleme]], öğrenen modellemesi ve uyarlamalı [[scaffolding|iskelelemenin]] temeli budur. Bu tahminlerin kalitesi, uyarlamanın gerçekten yararlı mı yoksa yanıltıcı mı olacağını belirler.
- **Bilgi içeriği, hangi süreç pratiğinin devreye girdiğini belirler.** Öğrenmenin belleğe mi yoksa tümevarıma mı dayandığı, hedefin önceki bilgi yapısıyla belirlenir: [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit, Koedinger & Carvalho (2025)]], KLI çerçevesini izleyerek sabit koşullu ve yanıtlı bilgi bileşenlerini (bellek ve geri çağırma pratiği yoluyla kazanılan olgular) değişken koşullu ve yanıtlı olanlardan (tümevarım ve yeni girdilere genelleme yoluyla kazanılan beceriler) ayırır — bu, [[worked-examples|çözümlü örnekler]] ile pratiğin en uygun karışımının neden olgu içeriği ile beceri içeriği için farklılaştığının gerekçesidir.
- Üstün bir üretken YZ iskelesi, önceki dil bilgisiyle tersine dönebilir. [[zhang-learner-prior-language-knowledge-play-2026|Zhang ve ark. (2026)]], 13-15 yaşındaki 118 Çinli EFL öğrencisini on hafta boyunca bir sohbet robotuyla İngilizce resimli kitap yazarken izledi. Destekleyici örnek temelli iskeleleme düşük yeterlikli öğrencilere daha fazla yardımcı olurken, açık yansıtıcı sorgulama yüksek yeterlikli öğrenciler için daha dik kazanımlar ve daha düşük zihinsel çaba üretti; bu kesişim bir uzmanlık tersineği etkisiyle tutarlıdır, ancak sınıflar mevcut ve okullara kendi seçimleriyle yerleşmiştir.

## YZ çağında önceki bilgi

Üretici YZ, önceki bilgiyi arka plan değişkeni değil, merkezi bir tasarım ölçütü haline getirmiştir:

- **Atlatma riski.** [[agentic-ai-pedagogical-best-practice-2026|Öngörülü etmenci YZ]] içeriği önceden getirip sunarak, önceki bilgiyi etkinleştiren geri çağırma pratiğini atlatabilir — öğrenci bir yanıt almadan önce bildiklerini hatırlamak veya bütünleştirmek zorunda kalmaz. Bu, [[agentic-ai|etmenci]]-eğitim en iyi uygulama çerçevesinde belirlenen altı pedagojik riskten biridir ve doğrudan [[cognitive-offloading|Aşırı Bağımlılık]] ile [[desirable-difficulties|i̇stenen zorluklar]] ilkesine bağlanır: çaba gerektiren işleme, kalıcı öğrenmeyi destekler.
- **Önceki bilgi, yalnızca sonuçları değil, dışa aktarma örüntüsünü şekillendirir.** Bir sentez yazma çalışmasında, yüksek bilgi-düşük dışa aktarma kümesi kompozisyonunun %80’ini yazdı, en ağır dışa aktarma kümesi (ortalama 25,1 istek metni) ise %2’sini; böylece istek metni hacmi önceki bilgiyi izledi, çabayı değil ([[cognitive-offloading-llm-synthesis-writing|Poquet ve ark. (2026)]]).
- **Fayda boşluğu katlanır.** Üretken YZ kullanımı öğrenenin zaten bildiğine bağlı olduğundan, önceki bilgisi daha güçlü öğrenciler ondan daha iyi yararlanırken, acemiler onu bir ikame olarak görmeye en yatkın olanlardır — erişim eşit olsa bile başarı boşluklarını genişletebilen bir dağılımsal risk ([[lodge-loble-cognitive-offloading-2026|Lodge & Loble (2026)]]).
- **Önceki bilgi, aracın yardımcı olup olmadığını değiştirir.** 30 tıp ve 91 sosyal bilim öğrencisiyle yapılan bir deneyde tıp öğrencileri bir LLM ile daha güçlü gerekçeler yazarken sosyal bilim öğrencileri bir arama motoruyla daha iyi performans gösterdi ([[stadler-prior-knowledge-llm-medical-scientific-inquiry-2027|Stadler ve ark. (2027)]]). Tüm LLM kullanıcıları daha düşük bilişsel yük bildirdi, ancak daha az çaba daha az hazırlıklı grup için daha derin akıl yürütme anlamına gelmedi.
- **Tasarım olarak hazırlama ve etkinleştirme.** [[genai-mindtool-generative-learning|Üretici YZ zihin-aracı yaklaşımları]], yeni içeriğe geçilmeden önce soru sorma, YZ tarafından üretilen görseller ve [[metaphors-and-analogies|benzetmeler]] yoluyla önceki bilgiyi ve merakı etkinleştirerek “öğrenme görevini kasten hazırlar” (örneğin, “Ekosistemler hakkında zaten ne biliyorsunuz?”) — yanıt sunma yolu yerine geri çağırma-ve-bütünleştirme yolunu modelleyerek.
- **Öğrenen modelleme ve bellek.** YZ sistemleri giderek daha fazla, öğrencilerin önceki bilgi durumunu ve [[longitudinal-research|boyuna]] belleğini modellemektedir (örneğin, özel ders belleğine önceki bilgi durumu ve unutma eğrilerini dahil ederek), her öğrenenin zaten bildiğinin üzerine inşa eden aralıklı tekrar ve uyarlamalı gözden geçirmeyi mümkün kılarak.([[nie-personavlm-long-term-personalization-2026|Nie, 2026]])
- **Kişiselleştirilmiş uyarlama kaldıracı.** Öğrenenler önceki bilgide geniş ölçüde farklılaştığından, uyarlama bireye göre ayarlanmalıdır — öğrencileri bir sınıf ortalaması varsayımı yerine gerçek mevcut durumlarıyla karşılayan [[personalized-learning|kişiselleştirilmiş öğrenme]] ve uyarlamalı [[scaffolding|i̇skeleleme]] için temel bir argüman.
- **Önceki bilgi, uyarlamalı desteği dengeleyen tek öğrenen özelliğiydi.** İçeriği zaten bilen öğrenenler daha fazla kazanç elde etti (g = ,74, %95 GA [,42, 1,05]); bilmeyenler ise (g = ,63 [,46, ,80]) — ikisi de yararlandı; bu, [[adaptive-learning|uyarlamanın]] bir ustalık tersineği sergilemek yerine gereksiz yardımı geri çekmesine uyar ([[gao-adaptive-support-collaborative-learning-meta-2026|Gao ve ark., 2026]]).
- **Boşluktan başlayan bir çerçeve.** Matematik için [[bridging-instructional-design-framework-math|köprü kuran bir öğretim tasarımı çerçevesi]], sorunu eksik araçlar değil eksik pedagojik ölçütler olarak ele alır ve dijital kaynakları, her birinin üzerine inşa edilmesi amaçlanan önceki bilgiye göre sıralar.
- **Devretmeden önce temeli doğrulayın.** Soobedar de Villeneuve (2026), YZ ile zenginleştirilmiş görevlerin derslerin nadiren doğruladığı önceki bilgiyi varsaydığını savunur ve bir öğrencinin teslim ettiği şeyle anladığı şey arasındaki açığı yeterlik açığı olarak adlandırır. Bilgi öncelikli sıralama, YZ görevi başlamadan önce görevin bağlı olduğu kavramların düşük riskli bir denetimini ister: kısa bir sözlü açıklama, kapalı ve açık kitap karışımı bir görev ya da açıklamalı bir çözümlü örnek gibi bir biçimle. Öneri, sınanmış bir müdahale değil, önerilen bir denemeyle gelen bir argümandır ([[soobedar-de-villeneuve-knowledge-first-sequencing-2026|Soobedar de Villeneuve, 2026]]).

## Sıradaki ipucuna kim ihtiyaç duyar?

Bir programlama sınıfına sınır hatası olan kısa bir döngü verin. Herkesin döngünün yazdıracağı son değeri tahmin etmesini ve son iki yinelemeyi izlemesini isteyin. Döngüyü izleyebilen ama durma koşulunu yanlış okuyan bir öğrenci, değişen bir değişkeni henüz izleyemeyen birinden farklı bir ipucuna ihtiyaç duyar.

Ayrıntılı rehberlik, bir karşılaştırmada daha az deneyimli programcılara yardımcı oldu, ancak daha deneyimli öğrenciler için gereksiz zihinsel çabayı artırdı ve bağımsız performansı zedeledi ([[yusuf-genai-expertise-reversal-cognitive-load-2026|Yusuf ve ark. (2026)]]). Diğer destek biçimleri, deneyimli öğrenciler için bu tersine dönüş olmadan daha küçük yararlar üretti.

İzlemeyi, ne kadar [[scaffolding|iskeleleme]] sunacağınıza karar vermek için kullanın. Yeni başlayan için bir yinelemeyi modelleyin. Deneyimli öğrenciye başarısız bir test durumu verin ve tanı isteyin. Kararı bir sonraki konuda yeniden değerlendirin. Bir döngüyü denetleyebilen bir öğrenci, hatalı bir özyinelemeli çağrıyı fark etmek için hâlâ yardıma ihtiyaç duyabilir.

Bir hata ayıklama adımının [[cognitive-offloading|devredilmesine]] izin vermeden önce öğrenciye bir YZ düzeltmesini nasıl sınayacağını sorun. Çalışan bir örnek bir hatayı gizleyebilir. Onu açığa çıkarabilecek bir durum seçmek [[evaluative-judgment|değerlendirici yargıyı]] gösterir.

## Uygulama için çıkarımlar

1. **Sunmadan önce etkinleştirin.** YZ etkileşimlerini, yeni içerik veya yanıt sağlamadan önce öğrencileri bildiklerini geri çağırıp ifade etmeye yönlendirecek biçimde tasarlayın — geri çağırma pratiğini atlatmak yerine koruyun.
2. **Öğrenenin önceki bilgi durumunu modelleyin.** Öğrenen modellemesini ve uyarlamayı varsayılan tekdüzelik yerine tahmini edilmiş önceki bilgiye (ve onun yanlış kanılarına) kurun, böylece kişiselleştirmeyi gerçekten duyarlı kılın.
3. **Yanlış kanıları ortaya çıkarıp ele alın.** Önceki bilgi yanlış olduğunda öğrenmeyle çatışacaktır; öğretim, kusurlu temellerin üzerine yeni içerik eklemek yerine yanlış kanıları gün yüzüne çıkarıp düzeltmelidir.
4. **Sürtünme değiş-tokuşunu tartın.** Önceki bilgiyi etkinleştirmek, YZ’nin sürtünmeyi giderme varsayılanlarının silmeye meyilli olduğu istenen bir zorluk (geri çağırma, bütünleştirme) ekler — otomasyonun varsayılan olarak çözmesine bırakılmayan, kasten yönetilmesi gereken bir gerginlik.

## Yaygın yanlış anlamalar

**“Önceki bilgi, bilişsel işi kimin yaptığını öngörür.”** Sonuçları, davranışı öngördüğünden daha güvenilir öngörür. **23 ortaokul öğreticisiyle** beş günlük bir öğretirken öğrenme çalışmasında önceki test puanları, bir öğreticinin ürettiği bilgi inşa etme yanıtlarının payını **öngörmedi** ve önceki bilgisi düşük öğreticiler daha azına varan bir tutum yerine bilgi inşasında çalıştı. Verimli mücadeleye kimin girdiği, yalnızca en çok bilerek gelenin kim olduğu değildir.

**“Bırakma istikrarlı bir öğrenen özelliğidir, dolayısıyla aynı öğrenci her yerde aynı miktarda bırakır.”** Bu, görev içindeki önceki bilgiyi izler. Bir sentez yazma çalışmasında **bilgisi yüksek ve en az bırakan küme makalesinin %80’ini yazarken, en çok bırakan küme %2** yazdı. Dolayısıyla bırakma büyük ölçüde öğrenenin hâlihazırda neye sahip olduğuna ve görevin ne talep ettiğine verilen bir yanıttır; bu da onu karakter değil, tasarım değişkeni kılar.

**“Önceki bilgisi daha az olan öğrenciler daha fazla YZ desteğine ihtiyaç duyar.”** Bu, uçurumu genişletme olasılığı en yüksek yöndür; çünkü ölçülen bırakma örüntüsü yazarlık kaybını önceki bilginin en ince olduğu yerde yoğunlaştırır. Yer değiştirmeyi saptayacak donanımı en az olan öğrenene işi sağlayan destek, eksik bilgiyi inşa edecek etkinliği ortadan kaldırır.

**“Önceki bilgi, dersin hareket ettiremeyeceği sabit bir girdidir.”** Yeni öğrenmede en ağır ağırlıklı etkendir; bu da onu arka plan koşulu değil, kaldıraç etkisi en yüksek görev kılar: alan bilgisinin yalnızca bir ortak değişken değil, başlı başına müdahale olmasının nedeni.
