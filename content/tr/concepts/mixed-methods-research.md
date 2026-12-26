---
title: Karma Yöntemli Araştırma
created: "2026-10-14T21:40:00-04:00"
updated: "2026-12-26T02:59:36-05:00"
type: concept
research_method: [survey]
confidence: high
methods: [mixed-methods-research, qualitative-research, quantitative-research, research-methods-aied]
translation_of: concepts/mixed-methods-research
source_updated: "2026-12-15T07:57:47-05:00"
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
connected_concepts: [research-methods-aied, qualitative-research, quantitative-research, educational-measurement, learning-gains, theory-development-aied, ai-ed-evaluation, student-experience]
connected_articles: [genai-over-reliance-learning-2026, t2i-competence-paradox-2026, fouad-bentley-trust-utility-gap-physics-2026, same-ai-different-pathways, genai-feedback-design-multisite-experiment, hazra-safetutors-pedagogical-safety-2026, becker-chatgpt-typology-physics-2026, edtech-privacy-deferral-2026, bluesky-aied-discourse-social-media-analysis-2026]
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> **Karma yöntemli araştırma** — [[quantitative-research|quantitative]] ve [[qualitative-research|qualitative]] iplikleri tek bir çalışmada bilinçli olarak birleştirme tasarımı ve uygulaması, öyleyse güçlü yönleri birbirini tamamlar ve zayıf yönleri birbirini dengeler. [[ai-education|AI in education]] bağlamında karma yöntemli tasarımlar yaygın olarak kullanılır, çünkü YZ etkileri aynı anda ölçülebilir ([[learning-gains|learning gains]], [[student-engagement|engagement]]) ve anlam yüklüdür ([[trust|güven]], [[agency|öğrenen etkenliği]], kimlik) — ve ne bir anket ne de bir görüşme tek başına ikisini birden yakalar.

## Dikkate Alınması Gereken Sorular

- Bir anketin öğrencilerin bir YZ aracından yüksek memnuniyet bildirdiğini gösterdiğini ama sınav puanlarının yükselmediğini varsayalım. Hangi sayı 'doğru'? Nicel ve nitel iplikleri birleştirmek, her birinin diğerini açıklamasına izin verir. Bir görüşme, sayıların tek başına açıklayamadığını nasıl açıklayabilir?
- Yaygın bir görüş, sayıların nesnel ve görüşmelerin anekdotsal olduğu, dolayısıyla nicel kanıtın üstün olduğudur. İkisi de tamamlayıcı olarak ele alınmalıdır: sayılardan genişlik ve kesinlik, sözlerden derinlik ve anlam. Bağlamsız bir sayı, ne zaman bir görüşmeden daha fazla yanıltır?
- Bir tasarım örüntüsü (sıralı açıklayıcı) önce nicel veri toplar, sonra şaşırtıcı sonuçları açıklamak için görüşmeleri kullanır. Nitel anlatılar mekanizmayı ortaya çıkana kadar sayısal olarak kafa karıştırıcı olan bir eğitim sonucu düşünebiliyor musunuz?
- Üçgenleme çekirdek değerdir: bağımsız iplikler yakınsadığında güven yükselir ve ayrıştığında tutarsızlığın kendisi bilgilendiricidir. Hiç aynı şey hakkında birbirinize çelişen iki kanıt kaynağınız oldu mu — ve çatışmadan ne öğrendiniz?
- Karma yöntemler aynı anda etkileri (ne kadar öğrenme kazancı) ve anlamı (güven, kimlik, etkinlik) yakalayabilir — hiçbir tek anket ya da görüşmenin tek başına yakalayamadığı şeyler. Bir YZ aracının öğrencilere yardım edip etmediğini inceliyor olsaydınız, hangi nicel ve nitel soruları eşleyerdiniz ve hangi sırayla?

## Giriş

Karma yöntemli tasarımlar, nicel yöntemlerin genişliğini, kesinliğini ve nedensel gücünü, nitel yöntemlerin derinliği, bağlamı ve anlamıyla bütünleştirir. Değer önermesi **üçgenlemedir**: bağımsız iplikler aynı sonuca yakınsadığında güven artar; ayrıştığında tutarsızlığın kendisi bilgilendiricidir.

394 [[generative-ai|GenAI]] yükseköğretim çalışması boyunca karma yöntem en yaygın araştırma tasarımı olmuştur (213 çalışma, %54), bunu nicel (109, %28) ve nitel (72, %18) araştırma izlemiştir ([[mapping-genai-higher-ed-scoping-review|Lin ve ark. (2026)]]).

## Yaygın tasarım örüntüleri

- **Sıralı açıklayıcı (QUAN → qual).** Önce nicel veri toplanır, sonra nitel veri şaşırtıcı ya da anlamlı nicel bulguları açıklar veya bağlamlandırır. [[genai-over-reliance-learning-2026|GenAI ve sürdürülebilir öğrenme üzerine karma yöntemli bir çalışma]], geliştirmeden aşırı bağımlılığa nicel örüntüyü açıklamak için üç dalgalı anketleri eğitimci görüşmeleriyle eşler.
- **Sıralı keşfedici (QUAL → quan).** Nitel çalışma teori kurar, hipotez üretir ya da sonra nicel olarak test edilecek ölçüm aracı tasarımını besler. [[becker-chatgpt-typology-physics-2026|ChatGPT benimsemesinin nitel bir tipolojisi]], sonraki anket tasarımını besleyebilecek kategoriler üretir.
- **Ölçüm değişmezliğiyle keşfedici sıralı.** [[trust-calibration-genai-collaborative-regulation-2026|Bu and Li (2026)]], modelin dört boyutunu belirlemek için görüşmeleri kodlar, onlardan 22 maddelik bir ölçüm aracı kurar ve sonra cinsiyet ve disiplin alanı boyunca yapısal, metrik ve skaler değişmezliği 642 kişilik analitik örneklemde test eder — nitel bir ipliğin bir [[self-report-measures|anket aracını]] beslediğini ve bir değişmezlik testinin yapıların gruplar arasında aynı şekilde davrandığını doğruladığını gösterir.
- **Yakınsayan/paralel.** Nicel ve nitel iplikler eş zamanlı yürür ve analizde bütünleştirilir. [[t2i-competence-paradox-2026|The competence-paradox study]], öğretmen odak gruplarını, öğrenci anketini ve takip görüşmelerini paralel kullanır; [[fouad-bentley-trust-utility-gap-physics-2026|the trust–utility gap study]], [[physics-education|fizik]] öğrencilerinin YZ benimsemesi üzerine anket ve görüşme kanıtlarını birleştirir.
- **Makine tarafından üretilen bir nicel iplik.** [[zhang-interview-informed-llms-survey-response-modeling-2026|Zhang ve ark. (2026)]], yakınsayan bir tasarım altında BREQ nicel ipliğini katılımcıların görüşme dökümlerinden üretti; yalnızca insan emeğine dayanmayan bir bütünleştirme yolu. [[llm|LLM]]–insan korelasyonları orta ile yüksek arasında değişti (ρ = ,5 ila ,73), madde, kişi ve test düzeyindeki RMSE’ler insan yanıtlarından uzaklığı niceledi ve olumsuz ifadeli 6, 7 ve 11. maddeler en net üçgenleme getirisini işaretleyerek görüşme ile anket kanıtının ayrıştığı yeri gösterdi.

## Karma yöntemler araştırmada nasıl görünür

- **Mekanizmaları açıklamak.** [[same-ai-different-pathways|Shen (2026)]], YZ aracılı öğrenmenin mekanizmalarını disiplin-kurum bağlamları arasında çözmek için iplikleri birleştirir; burada yalnızca nicel farklılıklar opak kalırdı.
- **Sonuç verisini deneyimle tamamlamak.** [[hazra-safetutors-pedagogical-safety-2026|AI tutor safety]], nicel zarar göstergelerini [[pedagogy|pedagojik]] zararın nitel anlatılarıyla eşler; [[t2i-competence-paradox-2026|Liu (2026)]], nicel anket sonuçlarını kimlik pazarlığının nitel anlatılarıyla eşler.
- **Birleştirme ama havuzlaştırma olmadan.** [[wang-reflective-ai-use-engagement-programming-2026|Wang and Zhao (2026)]], farklı örneklemlerden gelen ve asla birleştirilmeyen bir anketi (N = 131), 66 Eleştirel Etkileşim metninin insan kodlamasını ve programlama kayıtlarını (N = 1.423) koordine eder, YZ’siz iz kolunu onaylayıcı değil sınır testi rolüyle görevlendirir — her iplik yan yana raporlanmak yerine ayrı bir çıkarımsal iş alır.
- **Tasarım ve değerlendirme.** [[genai-feedback-design-multisite-experiment|GenAI geri bildirim tasarımı üzerine çok merkezli bir deney]], deneysel sonuç ölçümünü öğrenenlerden alınan nitel geri bildirimle birleştirir, nicel etki tahminini tasarım rehberliğiyle bütünleştirir.
- **Büyük bir deneme içinde süreç kanıtı.** [[mata-sustaining-ai-enabled-student-support-2026|Mata et al. (2026)]], sistem gözlemini ve yöneticilerle yapılan tartışmaları, sekiz dönem boyunca 8.708 öğrencinin dört yıllık randomize değerlendirmesiyle eşler, 0,05 standart sapma büyüklüğündeki etkileri tespit etmeye güçlendirilmiştir; böylece aynı çalışma bir [[conversational-ai|sohbet robotu]] programını sürdüren örgütsel koşulları açıklar ve GPA ile süreklilik üzerine sıkı sınırlı sıfır sonuçlar rapor eder.

- **Bir politika olgusunu üçgenlemek.** EdTech’te öğrenci mahremiyetinin ertelenmesi çalışması, on iki yarı yapılandırılmış görüşmeyi, iki kodlayıcı tarafından kodlayıcılararası güvenilirlik için puanlanan 48 platformlu bir belge denetimiyle eşler (ortalama Cohen’un κ değeri = 0,781), görüşmeleri [[privacy|mahremiyetin]] neden ertelendiğini açıklamakta ve denetimi ertelmenin ürettiği açıklama örüntüsünü göstermekte kullanır — hiçbir ipliğin tek başına iddiayı destekleyemediği yakınsayan bir tasarım ([[edtech-privacy-deferral-2026|Nair & Greenstadt, 2026]]).

- Bir iplik, toplandığı karşılaştırmayı da yitirebilir. Üç kampüste eşleştirilmiş bir ankette 34 personel ile 234 veya 235 öğrenci on paralel maddeyi yanıtlamış ve 33 personel ile 121 öğrencinin serbest metni tek bir tematik analizde havuzlanmıştır. Puanlar role göre karşılaştırılabilirdi; anlatılar karşılaştırılamadı. Aralarındaki ayrışma — personelin tespit edicileri öğrencilerden daha yüksek puanlaması, oysa hiçbir rolün açık metni onları onaylamaması — yorumlanamaz halde kaldı. Bütünleştirme, [[qualitative-research|nitel ipliğin]] nicel ipliğin karşılaştırdığı gruplama değişkenini taşımasını gerektirir ([[roe-genai-future-feedback-student-staff-perspectives-2024|Roe ve ark., 2024]]).

## Güçlü yönler ve sınırlar

- **Güçlü yönler:** üçgenleme güveni artırır; nicel genişlik artı nitel derinlik; beklenmedik sonuçları açıklayabilir ve mekanizmayla büyüklüğü köprüleyebilir; hem etkiler hem anlam üretir; karmaşık, bağlamsal eğitimde-YZ olgularına iyi uyar.
- **Sınırlar:** karmaşık, kaynak yoğun ve yöntemsel olarak zorlayıcı; iplikler gerçekten birleştirilmeden yalnızca yan yana raporlandığında bütünleşme yüzeysel kalabilir; her ipliğin zayıflıklarını miras alır (örneğin anketlerde öz bildirim yanlılığı, görüşmelerde araştırmacı bağımlılığı); her iki yöntemsel gelenekte de yeterlilik gerektirir.
- **Çıkarımı sınırlayan bir kümeleme sınırı.** [[human-ai-collaboration-academic-writing-2026|Alshehri et al. (2026)]], iki bütün sınıfı (n = 31, n = 22) görevlendirir, öyleyse yalnızca iki küme ile rapor edilen t-testleri sınıf içi iç içeliği göz ardı eder ve çok düzeyli modeller tahmin edilemez, bu da anlamlılık testlerini tasarımın destekleyebileceği konusunda iyimser kılar.
- **Ölçüm aracı seçimi hesaplamalı bir ipliği tersine çevirebilir.** VADER ile ince ayarlı bir RoBERTa aynı gönderiye karşıt değerlik atamıştır (VADER altında 0,9413 güçlü olumlu, RoBERTa altında −0,9209), dolayısıyla bir derlemin nicel okuması hangi sınıflandırıcının kullanıldığına göre değişebilir ([[bluesky-aied-discourse-social-media-analysis-2026|Geraili Meykola ve ark., 2026]]).

## Daha geniş yöntemler manzarasıyla ilişki

Karma yöntemler, [[quantitative-research|quantitative]] ve [[qualitative-research|qualitative]] gelenekler arasında yer alır, her birinin güçlü yönlerinden yararlanırken kasten bütünleşmenin tasarım disiplinini ekler. Eğitimde-YZ olgularının hem etkili hem anlam yüklü olduğu — ve alanın genişlik ve derinlik birleştiğinde en hızlı ilerlediği kabulünün bir yöntemsel yanıtıdır (bkz. [[research-methods-aied|AIED’de araştırma yöntemleri]]). [[educational-measurement|Eğitimde ölçme]] (nicel ölçüm araçları), [[theory-development-aied|eğitimde yapay zekada teori geliştirme]] (nitel teori kurma) ve [[ai-ed-evaluation|aIEd değerlendirmesi]] (sonuç ve deneyim kanıtını bütünleştirme) ile bağlantılıdır.

## Uygulama için çıkarımlar

Araştırmacılar bütünleştirme noktasını veri toplamadan önce belirtebilir, iki ipliği yan yana raporlamak yerine. Bir ipliği diğerinin kanıtı olarak okumak, eşlemeyi tekrara dönüştürür.

Araştırmacılar, roller karşılaştırıldığında gruplama değişkenini nitel ipliğin içinde tutabilir. Serbest metnin personel ve öğrenciler arasında havuzlandığı yerde, puanlardaki bir ayrışma yorumlanamadı.

Program yöneticileri, örneklemler farklı olduğunda her ipliğin ayrı bir çıkarımsal işi olmasını isteyebilir. Bir iplik sınır testi olarak hizmet eder ve bir başkası bir mekanizmayı açıklarsa, bir anket, kodlanmış metinler ve platform kayıtları havuzlanmadan koordine edilebilir.

Yöneticiler bütünleştirme süresi için bütçe ayırabilir ve her iki gelenekte de yeterlilik bekleyebilir. Bütünleştirme tasarımın maliyetli kısmıdır ve yüzeysel yan yana raporlama olağan başarısızlıktır.

Araştırmacılar küme sayılarını ve herhangi bir hesaplamalı ipliğin arkasındaki sınıflandırıcıyı raporlayabilir. İki bütün sınıf anlamlılık testlerini iyimser kılar ve iki duygu modeli aynı gönderiye karşıt değerlik atadı.

Politika yapıcılar, bir grup karşılaştırmasına göre hareket etmeden önce bir ölçüm aracının gruplar arasında değişmezlik için test edilip edilmediğini sorabilir. Görüşme temalarından kurulan bir ölçek, her yerde aynı yapıyı ölçüp ölçmediği bakımından kontrol edilebilir.

## Yaygın yanlış anlamalar

- **“Karma yöntemler YZ eğitimi araştırmasında niş bir seçimdir.”** **394 GenAI yükseköğretim çalışması** genelinde karma yöntemler **en yaygın araştırma tasarımıydı (213 çalışma, %54)**; onu nicel (109, %28) ve nitel (72, %18) izledi. Alanın baskın tasarımı, yöntemsel tartışmalarının varsaydığı tasarım değildir.
- **“Gözlem ve görüşme kanıtı bir sistem iddiasını taşıyabilir.”** Sistem gözlemini ve [[administrator|yönetici]] görüşmelerini, **sekiz dönem boyunca 8.708 öğrencinin dört yıllık randomize değerlendirmesiyle** ve **0,05 standart sapmalık** etkileri tespit etmeye güçlendirilmiş biçimde eşlemek, nitel ipliğin tek başına yapamadığını gösterir: küçük bir etkiyi güvenilir biçimde tespit etmek. Yöntemleri karıştırmak, iplikler arasında güç aktarmanın bir yolu değildir.
- **“Üçgenleme, iki zayıf yöntemin güçlü bir iddia üretmesi demektir.”** Eşlemenin değeri, her ipliğin farklı bir soruyu yanıtlamasıdır. İkisini de yürütüp ardından nitel bulguyu nicel olanın onayı olarak raporlayan bir tasarım üçgenleme yapmamış, aynı şeyi yeniden söylemiştir.
- **“Yakınsama bir anlatı değil, bir kabul kuralı olabilir.”** [[liu-auditable-assessment-preservice-2026|Liu (2026)]], yeniden tasarım önceliğini yalnızca beş bağımsız kaynağın en az ikisinde ve bir uygulama yüzeyli kaynakta göründüğünde saydı, böylece yalnızca algı onu yükseltemedi.
