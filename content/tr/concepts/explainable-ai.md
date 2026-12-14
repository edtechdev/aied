---
title: Açıklanabilir YZ
created: "2026-10-14T22:25:00-04:00"
type: concept
foundations: [ai-literacy]
pedagogy: [metacognition]
technology: [human-in-the-loop-ai, intelligent-tutoring, learning-analytics, student-modeling]
assessment: [automated-assessment]
ethics: [bias-mitigation, trust-calibration, pedagogical-safety]
audience: [learners, researchers, instructional designers, instructors]
confidence: high
translation_of: concepts/explainable-ai
source_updated: "2026-12-11T13:05:00-05:00"
updated: "2026-12-12T17:19:43-05:00"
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
connected_concepts: [trust-calibration, trust, ai-literacy, learning-analytics, automated-assessment, student-modeling, intelligent-tutoring, knowledge-tracing, bias-mitigation, human-in-the-loop-ai, pedagogical-safety, metacognition, self-regulated-learning, cognitive-offloading, privacy, regulation, recommender-systems-and-learning-paths]
connected_articles: [kares-xai-evaluation-alignment-2027, lund-socially-accountable-data-science-xai-2026, ko-hughes-vsd-student-centered-its-2026, xai-education-framework, xai-teachers-trust-edtech-recommendations-2026, student-perspectives-ai-writing-grading-2026, huang-interpretable-knowledge-tracing-2026, explainable-probabilistic-kt, neural-symbolic-knowledge-tracing, distilling-self-explaining-lm-learning-analytics-2026, villegas-ch-federated-explainable-learning-analytics-2026, sc2r-counterfactual-recourse-educational-2026, fair-explainable-edu-recommendations, multimodal-affective-its-presentation, li-explainable-trustworthy-llm-teacher-assessment-2025, humble-prompt-injection-ai-grading-red-team-2026, bloom-classifier-ai-assisted-questions-2026, decision-making-agent-student-decision-acceptance-2026, tuo-armada-multi-agent-debate-overreliance-2026, hooshyar-responsible-trustworthy-educational-data-mining-2026, liu-teachers-detect-ai-factual-errors-2026, explanations-reduce-overreliance-decision-2023, boujmiraz-student-performance-prediction-review-2026]
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> **Eğitimde Açıklanabilir YZ (XAI)**, bir YZ sisteminin kararlarını eğitim paydaşlarına — [[learners|öğrenenler]], öğretmenlere, [[administrator|yöneticilere]], [[parents-and-families|ebeveynlere]], araştırmacılara ve [[stakeholders|politika yapıcılara]] — anlaşılır kılmanın tasarımı ve incelenmesidir. Alanın ısrarla vurguladığı temel ayrım şudur: **konu**nun açıklanması (bir olgunun neden doğru olduğu), bir **YZ sisteminin kararının** açıklanması (bu öğrenene neden bu etkinlik atandığı, bu yanıt neden yanlış işaretlendiği, bir risk tahminini hangi kanıtların desteklediği) ile aynı şey değildir. Eğitim, kendine özgü açıklanabilirlik ihtiyaçları getirir — gürültülü öğrenme verileri, doğrudan [[metacognition|metabiliş]] ve [[self-regulated-learning|öz düzenlemeli öğrenme]] destekleyebilen açıklamalar ve temelde farklı açıklama türlerine gereksinim duyan paydaşlar. Belirleyici tasarım sorusu, salt açıklama varlığı değil, **açıklama niteliğidir**: teknik olarak mevcut olan ama okunamaz, yanıltıcı veya hedef kitleyle uyumsuz bir açıklama, hiç açıklama olmamasından daha fazla zarar verebilir.

## Dikkate Alınması Gereken Sorular

- Bir [[intelligent-tutoring|YZ özel dersçisi]] size bir ipucunun neden verildiğini söylediğinde, bu *konuyu* mu açıklıyor yoksa *sistemin kararını* mi? Eğitim YZ’sini kullanımınızda her birinden üçer örnek adlandırabilir misiniz?
- Eğitimde kimin açıklamaya ihtiyacı vardır — ve öğrenenler, öğretmenler ve politika yapıcılar *aynı* türden mi ihtiyaç duyar? Her biri bir açıklamayı ne için kullanırdı?
- Bir YZ, bir öğrenciyi okulu bırakma riski taşıyor olarak işaretliyor. Buna göre hareket etmek için bir [[teacher-role|öğretmenin]] ne bilmesi gerekir, öğrencinin ne bilmesi gerekir? Aynı açıklama her ikisi için de uygun mudur?
- Sayfa, açıklama *niteliğinin* açıklama *varlığından* daha önemli olduğunu savunuyor. Teknik olarak mevcut bir açıklamayı başarısız kılan nedir — bir açıklamanın orada olduğunu ama işe yaramadığını ya da daha kötüsü yanıltıcı olduğunu gördüğünüz bir zamanı düşünebilir misiniz?
- [[trust-calibration|Güven]] ve açıklama bağlantılıdır ama özdeş değildir. Özgüven dolu, akıcı bir açıklama neden kusurlu bir sistemde *yanlış* güven yaratabilir — ve bunun olup olmadığını nasıl tespit ederdiniz?

## Giriş

Açıklanabilir [[ai-education|eğitimde YZ]], sınıflardaki YZ sistemlerinin kara kutu olmaması gerektiğine ilişkin artan beklentiyi adlandırır. Eğitimde YZ, sonuçları olan kararları etkilediğinden — notlar, risk işaretleri, [[recommender-systems-and-learning-paths|öğrenme yolları]], kaynak önerileri — paydaşlar giderek daha fazla, sistemin *ne* sonuca vardığını değil *neden* vardığını bilmeyi talep etmektedir. Eğitim bunu iki ayrı soruya dönüştürür: öğrenilen konunun açıklanması ve YZ sisteminin kendi karar alma sürecinin açıklanması. Bunları birbirine karıştırmak, pratik sonuçları olan bir kategori hatasıdır: bir [[physics-education|fizik]] yanıtını kusursuz biçimde açıklayan bir YZ, öğrenciye ve öğretmene *sistemin* neden onları riskli olarak sıraladığı, belirli bir etkinliği neden önerdiği veya bir yanıtı neden yanlış işaretlediği konusunda hiçbir içgörü vermeyebilir.

## Konunun açıklanması ile sistem kararının açıklanması karşılaştırması

Alanın temel katkısı — [[xai-education-framework|XAI-ED çerçevesi]] (Khosravi ve ark., 2022) — eğitimin genel amaçlı XAI’nin ötesinde *kendine özgü* açıklanabilirlik ihtiyaçlarına sahip olduğunu savunur. Bunların başında iki açıklama hedefi arasındaki ayrım gelir:

- **Konu açıklamaları** *içeriği* açıklar: neden bir ipucu bir [[misconceptions|yanlış kanıyı]] ele aldığını, neden bir yanıtın yanlış olduğunu, bir fizik sonucunun ilkelerden nasıl izlendiğini. Bunlar, [[scaffolding|i̇skeleleme]], [[feedback|geri bildirim]] ve [[metacognition|metabiliş]] destekleyen [[pedagogy|pedagojik]] açıklamalardır.
- **Sistem kararı açıklamaları** *modeli* açıklar: bu öğrenene neden bu etkinliğin atandığını, sistemin neden bu öğrencinin risk altında olduğunu öngördüğünü, bir bilgi izleme veya [[learning-analytics|öğrenme analitiği]] tahminini hangi kanıtların desteklediğini. Bunlar, [[trust-calibration|güven kalibrasyonu]], [[bias-mitigation|önyargı azaltma]] ve hesap verebilirliği destekleyen şeffaflık açıklamalarıdır.

Ayrım, bunların farklı paydaşlara ve farklı amaçlara hizmet etmesi nedeniyle önemlidir. “Bu neden yanlış işaretlendi?” sorusuna yanıt veren bir öğrenci, çoğunlukla *konu* açıklamasına ihtiyaç duyar; bir risk işaretine göre hareket edip etmeyeceğine karar veren bir öğretmen veya önyargıyı denetleyen bir politika yapıcı ise *sistem kararı* açıklamasına ihtiyaç duyar. Her ikisine hizmet eden tek bir açıklama tasarlamak nadiren mümkündür — bu nedenle çok paydaşlı tasarım, XAI-ED’nin temel bir temasıdır.

## Kimin açıklamaya ihtiyacı vardır: çok paydaşlı tasarım

- **Öğrenenler**, kendi öğrenmelerini ve öz-düzenlemelerini destekleyen açıklamalara ihtiyaç duyarlar — bir ipucunun neden verildiği, yanıtlarının neden yanlış işaretlendiği, bu kaynağın neden önerildiği ([[self-regulated-learning|öz düzenlemeli öğrenme]] destekler). [[student-perspectives-ai-writing-grading-2026|Öğrenci bakış açısı kanıtı]], öğrenenlerin YZ *geri bildirimini* kabul etmek (revizyon için yararlı) ile *not verme yetkisini* devretmek (insan öğretmene saklı) arasında keskin bir çizgi çektiklerini göstermektedir — YZ’nin dahliğine ilişkin şeffaflık tarafından etkinleştirilen, kalibre edilmiş ve işleve uygun bir duruş. [[ko-hughes-vsd-student-centered-its-2026|Topluluk kolejli öğrencilerle yapılan değere duyarlı tasarım çalışması]] noktayı keskinleştirir: öğrenciler, ham model güveni veya teknik şeffaflık yerine *işbirlikçi, insanileştirilmiş* açıklamaları (örneğin “YZ burada belirsiz olabilir, bunu birlikte kontrol edelim”) tercih etmişlerdir; çünkü şeffaflığın tek başına, doğrudan öğrenmelerini desteklemediği sürece pek az değeri vardır. Çalışma, açıklama tasarımını özellik önem düzeyi çıktısı yerine öğrenene yönelik anlamlamaya doğru iten bir şeffaflık-yorumlanabilirlik gerginliği ortaya çıkarmıştır.
- **Öğretmenler**, müdahaleyi bilgilendiren açıklamalara ihtiyaç duyarlar — hangi öğrencilerin risk altında olduğu ve *neden*, hangi kanıta dayanarak. [[xai-teachers-trust-edtech-recommendations-2026|Öğretmenlerle yapılan açıklanabilirlik çalışmaları]], [[discipline-specific-aied|alana özgü]], [[curriculum-design|müfredat]] dili açıklamaların jenerik özellik önem düzeyi açıklamalarına göre kabulü ve kalibre edilmiş güveni daha etkin biçimde inşa ettiğini göstermekte; ancak öğretmenler tam bağımlılıktan önce gerçek sınıf deneyimi yaşamak istemektedir — açıklama tek başına [[trust-calibration|kalibrasyon]] kazandırmaz.
- **Geliştiriciler ve araştırmacılar**, model davranışında hata ayıklamak ve [[bias-mitigation|önyargıyı]] tespit etmek için açıklamalara ihtiyaç duyarlar — tahminleri yönlendiren özellikleri görünür kılarlar.
- **Yöneticiler ve politika yapıcılar**, hesap verebilirlik, [[privacy|gizlilik]] ve [[regulation|eğitimde YZ regülasyonu]] uyumu (örneğin açıklama hakkı) ve YZ kaynaklı kararların adil ve [[equity-in-ai-education|eşitlikçi]] olup olmadığını denetlemek için açıklamalara ihtiyaç duyarlar.

## Yaklaşımlar ve biçimler

XAI-ED çerçevesi, başlıca açıklama kiplerini kataloglar: **görsel** (ısı haritaları, karar ağaçları), **metinsel** (doğal dil gerekçelendirmeleri), **örneğe dayalı** (karşıolgusal, en yakın komşular), **özellik önem düzeyi** sıralamaları, **kural çıkarımı** ve **model basitleştirme**. Ayrıca yaklaşımları model sınıflarına eşler:

- **Beyaz kutu** modeller (karar ağaçları, doğrusal modeller, kural temelli) doğası gereği yorumlanabilirdir.
- **Kara kutu** modeller ([[machine-learning|sinir ağları]], topluluklar) sonradan açıklama yöntemleri gerektirir.
- **Cam kutu** yaklaşımlar, doğruluğu şeffaflıkla dengelemeye çalışır.

Somut AIED kanıt tabanı bunların tamamını kapsar. **Yorumlanabilir [[knowledge-tracing|bilgi izleme]]**, öğrenen bilgisi modellerini doğrudan incelenebilir kılar ([[huang-interpretable-knowledge-tracing-2026|Huang, 2026]], [[explainable-probabilistic-kt|Wu et al. (2026)]], [[neural-symbolic-knowledge-tracing|Hooshyar (2026)]]). **Kendini açıklayan vekiller**, kara kutu bir modeli [[learning-analytics|öğrenme analitiği]] için küçük, yorumlanabilir bir [[llm|dil modeline]] damıtır ([[distilling-self-explaining-lm-learning-analytics-2026|Pan, 2026]]). **Karşıolgusal açıklamalar** — “farklı bir sonuç için neyin değişmesi gerekirdi” — eğitim karar desteğini ve başvuru hakkını destekler ([[sc2r-counterfactual-recourse-educational-2026|Le, 2026]]). **Federasyonlu ve açıklanabilir öğrenme analitiği**, açıklama niteliğinin (kalibrasyonun bozulduğu) sıralama kararlılığı korunduğunda bile kayabileceğini göstererek açıklamaların sabit bir özellik değil, ölçülmesi gereken bir sistem çıktısı olduğunu vurgular ([[villegas-ch-federated-explainable-learning-analytics-2026|Villegas-Ch, 2026]]). Ve **yorumlanabilir [[affective-computing|duygusal]] ITS**, açıklamaları [[affective-tutoring|duygu farkında]] özel derslerde gösterir ([[multimodal-affective-its-presentation|Suen and Hung, 2026]]).

- **Dışsal ölçüm, sadakatsiz anlatı sorununu baypas eder.** Filtrelenmiş Karar Günlükleri, araç izlerini bir köken ağacına yeniden kurar ve kanıtı dört deterministik sinyalle sıralar; böylece etki puanı öneriden bağımsız olarak doğrulanabilir ve karşıolgusal araç kaldırma, sıralamanın bağımlılığı izlediğini doğrulamıştır ([[filtered-decision-logs-transparency-genai-2026|Anbalagan ve ark. (2026)]]).

## Açıklama niteliği, varlık değil

Kanıtlar boyunca yinelenen bir ders: **bir açıklamaya sahip olmak yeterli değildir**; açıklama hedef kitlesine uygun, doğru ve risklere göre kalibre edilmiş olmalıdır. XAI-ED çerçevesi tuzakları açıkça adlandırır:

- **Açıklama aşırı yüklenmesi** — çok fazla bilgi kullanıcıyı bunaltır ve faydayı ortadan kaldırır.
- **Yanıltıcı açıklamalar** — sonradan üretilen açıklamalar modelin fiili akıl yürütmesini yansıtmayabilir ve yanlış güven verir.
- **Doğrulama yanlılığı** — kullanıcılar, mevcut inançlarını doğrulayan açıklamalara seçici biçimde dikkat eder.
- **Aşırı güven** — akıcı açıklamalar, kusurlu sistemlerde yanlış güven yaratarak [[cognitive-offloading|aşırı bağımlılığı]] besler ([[trust-calibration|güven kalibrasyonu]] tersi).
- **Sistemi atlatma** — öğrenciler, gerçek öğrenmeyi aşmak için açıklamaları istismar edebilir.

Açıklama niteliğinin ayrıca bir eşitlik boyutu vardır: teknik olarak mevcut ama belirli bir paydaş için okunamaz olan — veya bir tahmindeki [[bias-mitigation|önyargıyı]] gizleyen — bir açıklama amacını yerine getiremez. Bu nedenle tasarım sorusu *nitelik ve uyum*dur ve bu nedenle insan merkezli, paydaşa özgü açıklama tasarımı, açıklamaların teknik olarak üretilmesinden ayrılamaz. Etkin XAI, yalnızca teknik bir nesne değil, alıcının bilişsel ihtiyaçları için tasarlanmış bir iletişim eylemidir.

Açıklama her zaman eşitleyici değildir. 250 yedinci sınıf öğrencisiyle yapılan 2 × 2 vinet deneyinde, bir matematik puanı için yazılı bir gerekçe her iki koşulda da kabulü ve algılanan adaleti yükseltmiş ama [[teacher-role|öğretmen]] kaynaklı ve YZ kaynaklı kararlar arasındaki boşluğu kapatmak yerine genişletmiştir ([[decision-making-agent-student-decision-acceptance-2026|Zhang ve ark. (2026)]]).

Atıflar, doğruluk kanıtından çok bir güvenilirlik ipucu olarak davranır: bir tartışma arayüzüne atıflar ve otorite sinyalleri eklemek, doğru bir yargının YZ’nin konumu lehine terk edilmesini %15,0’dan %31,8’e çıkardı ve atıf yapılan vakalar bazen yanlış atfedildi veya uydurmaydı ([[tuo-armada-multi-agent-debate-overreliance-2026|Tuo ve ark., 2026]]).

Akıl yürütme gösterimleri öğretmene dönük bir sınamada da daha iyi sonuç vermez. [[liu-teachers-detect-ai-factual-errors-2026|Liu ve ark. (2026)]], 303 ilkokul öğretmenine her YZ yanıtından önce bir akıl yürütme zinciri izi, sonrasında ise bir kaynak bağlantısı göstermiştir: ikisi de hata tespitini ya da güveni değiştirmemiş, bağlantı verilenlerin yalnızca %8,8’i ona tıklamış ve ortalama 1,4 saniye kalmıştır.

Konuyu daha da keskinleştiren iki uyarı vardır ve ikisi de wiki’nin konu üzerine yeni katkısını merkezî kılar. Birincisi, açıklama makinesi kendisi tarafsız değildir: LIME ve SHAP gibi sonradan yöntemler, modelin fiili davranışına sadık olmayabilir, bu nedenle teknik olarak mevcut bir açıklama bilgilendirmek yerine yanıltabilir ([[lund-socially-accountable-data-science-xai-2026|Lund ve ark. 2026]], Chuan ve ark. 2024’e dayanarak). İkincisi, **açıklama hesap verebilirlik değildir**. Hangi özelliklerin bir tahmini yönlendirdiğine ilişkin bir hesap, bu özelliklerin kullanılmasının uygun olup olmadığını, eğitim verisinin temsilci olup olmadığını veya sistem tasarımının sağlam bir yargıyı yansıtıp yansıtmadığını göstermez; açıklamalar, bir kararı üreten yapısal koşullara dokunmadan şeffaflık görünümü yaratabilir (Mittelstadt ve ark. 2019). Eğitim için bunun anlamı, sürekli sorulması gereken sorunun bir açıklamanın üretilip üretilmediği değil, onu alan kişinin — bir öğrencinin, bir öğretmenin, bir danışmanın — onu anlayıp anlamadığı, ona göre hareket edip edemediği veya ardındaki karara itiraz edip edemediğidir. Aynı okunabilirlik başarısızlığı, [[automated-assessment|otomatik değerlendirmenin]] güvenlik tarafında da görülür: [[humble-prompt-injection-ai-grading-red-team-2026|Humble’ın (2026) bir YZ notlandırma aracı üzerine yaptığı kırmızı takım çalışması]], aracın bir istek metni enjeksiyonunu engelledikten sonra sohbeti sessizce devre dışı bıraktığını ve — yerleştirilmiş talimatları asla izlemeyeceğini duyurduktan sonra — aynı dosya üzerinde altı ek koşuda bunları izlediğini bulmuş; bu da kullanıcıya güvenini dayandırabileceği güvenilir bir sinyal bırakmamıştır.

**Tasarım gereği açıklanabilir**, sonradan sadakatin önüne geçmenin bir yanıtıdır. [[li-explainable-trustworthy-llm-teacher-assessment-2025|Li, Yang ve Fang (2025)]], bir açıklama çözücüsünü [[assessment|değerlendirme]]yi karara bağlayan aynı birleştirilmiş gösterim ve tahmin edilen puanla parametreler; böylece [[formative-assessment|biçimlendirici]] sorgulamada düşük bir puan, yetersiz derinlemesine soru sayısını adlandıran bir gerekçe verir ve buna müfredat standartlarına ve alana özgü [[rubrics|rubrik]] hamlelerine çift mercekli dikkat eşlik eder. Rubriğe dikkat hizalaması, GPT-4 sıfır atımlık koşulun %41,7’sine ve BERT’in %32,1’ine karşılık %78,0’a ulaşır ve sadakat, rubrik açısından kritik bölümlerin karşıolgusal silinmesiyle birlikte rubrik temelli bir kontrol listesi üzerindeki insan puanlarıyla sorgulanır; bu da 0,78’lik bir açıklama güvenilirlik puanı verir — BERT-base’e göre 0,31’lik bir artış. Denetim ayrıca mimari iddianın zayıfladığı yeri gösterir: duygusal ipuçlarında model, uzmanın %15,2’sine karşı dikkat ağırlığının %28,4’ünü ayırır (hizalama 0,53); burada bir başarısızlık vakası “sinirli” belirtecine %28 ayırır ve yazarlar bunu pedagojiden çok duyguya aşırı uyum olarak okuyup iyileştirme alanı olarak adlandırır. Açıklamaları karar yoluna gömmek, onları sonradan üretilen gerekçelerden daha sadık kılar; doğru kılmaz.

Kainth (2026), bir kararın itiraz edilebilir olup olmadığının herhangi bir açıklama yazılmadan önce belirlendiğini savunur; çünkü yalnızca bir eğitimcinin kendi puanlamasıyla eğitilen soru başına bir sınıflandırıcının eğitim verisi tam olarak belirtilebilir ve çıktıları yinelenebilirdir, istek metniyle yönlendirilen üretici bir puanlayıcıda ise ikisi de yoktur ([[kainth-classification-vs-generative-ai-grading-2026|Kainth, 2026]]). Hesap verebilirlik böylece bir iletişim sorunu değil bir mimari seçimi hâline gelir ve üretici bir model için bulduğu yer, bir puanlayıcının zaten onayladığı yorumları yazmaktır.

**Bir modelin neyi kullandığını söylemesi, veri kadar model ailesine de bağlıdır.** Tek bir kohort üzerinde yedi model boyunca [[hooshyar-responsible-trustworthy-educational-data-mining-2026|Hooshyar ve ark. (2026)]], sembolik yaklaşımların bilişsel ve [[motivation|motivasyonel]] etkenlere, alt-sembolik modellerin bilişsel yönlere, öğrenilmiş bilgiye ve cinsiyete yaslandığını, her ikisinin de üstbilişsel etkenleri büyük ölçüde gözden kaçırdığını, sinir-sembolik modelin ise daha bütünleşik bir küme kullandığını bulmuştur. Aynı öğrenciler ve aynı göstergeler, neyin önemli olduğuna dair farklı anlatılar üretmiştir; böylece [[learning-theories|öğrenme kuramıyla]] uyum, doğrulukla değil atıflarla ilgili bir iddiaya dönüşmektedir.

Açıklamanın niteliğini sertifikalayan kullanılan ölçütler, uyumu ölçmez. 166 katılımcıyla yapılan önceden kaydedilmiş bir çalışmada üç dikkat dağıtma yöntemi (LIME, Grad-CAM, Guided Backpropagation) karşılaştırılmış; tatmin ve güven derecelendirmeleri koşullar arasında değişmezken, görev ölçüsü Grad-CAM’ı desteklemiş ve matematiksel sadakat ölçütleri Guided Backpropagation’ı desteklemiştir — üç kanıt ailesi üç farklı yöntemi göstermektedir ([[kares-xai-evaluation-alignment-2027|Kares ve ark., 2027]]). Bazı ölçüt–performans ilişkileri, ölçütün sertifikalandırmak için kullanıldığı yönün tersine işlemiştir. Bir sadakat puanı, modele ilişkin kanıttır; bir kullanıcının açıklamaya dayanarak hareket edip edemeyeceğine ilişkin kanıt değildir.

Bir önerici açıklamalar taşıyıp yine de açıklamaların desteklemesi amaçlanan iddiada başarısız olabilir: tek dersli Moodle günlüklerinde yol temelli ve karşıolgusal açıklamalar sıralama kalitesini yüksek tutarken katalog düzeyindeki popülerlik yanlılığı adillik eğitimi ve çeşitlilik yeniden sıralamasından sonra da sürmüş ve karşıolgusal kararlılık yalnızca orta düzeyde kalmıştır ([[fair-explainable-edu-recommendations|Evangelista & Bukhari (2026)]]). Bir önerinin arkasındaki öznitelikleri adlandırmak, önerinin çekildiği havuzun adil olup olmadığı hakkında hiçbir şey söylemez.

Test, bir açıklamaya güvenilip güvenilmediği değil, bir düzeltmeyi olanaklı kılıp kılmadığıdır. [[explanations-reduce-overreliance-decision-2023|Vasconcelos ve ark. (2023)]], vurgulanmış bir bölgeyi yazılı bir gerekçeyle karşılaştırmış ve vurgulamanın aşırı güveni orta düzey bir görevde 1,63 puan, zor bir görevde 1,632 puan azalttığını, belirgin hatanın zor koşulda aşırı güveni %0 ortalamaya çektiğini bulmuştur; katılımcıların tercih ettiği yazılı yol açıklaması ise daha az hareket etmiştir. Burada açıklama niteliği, gerekçenin akıcılığı değil, duruma karşı denetlenebilirliktir.

## Açıklanabilirliği hesap verebilirlik uygulaması olarak öğretmek

Açıklama niteliği XAI’nin yararlı olup olmadığına karar veriyorsa, açıklama üretmek bir yetkinlik olarak gösterilmek yerine mesleki bir alışkanlık olarak öğretilmelidir. [[lund-socially-accountable-data-science-xai-2026|Lund ve meslektaşları (2026)]], bunu dört sütun boyunca yapmayı önermektedir — **yanıt verebilirlik** (etkilenenlere gerekçe sunma yükümlülüğü), **sorumluluk** (yaşam döngüsü boyunca öngörülen zarar, olaydan sonra savunulandan farklı), **yaptırım** (ders içinde sonuçlar) ve **düşünsel duruş** (kişinin kendi varsayımlarının belgelenmiş olarak incelenmesi) — her biri kendi ödevleri ve kendi sınıf maliyetiyle.

Açıklanabilirlik için özellikle önemli olan ödevler, açıklamayı not defterinin dışına çıkaranlardır: doğruluk ölçütleriyle yan yana ağırlıklandırılan, notlandırılmış model kartları ve öğrencilerin yorumlanabilirlik araçlarını kendi modellerine uygulayıp sonuçları paylaşılan teknik geçmişi olmayan bir kitleye sundukları yapılandırılmış açıklama denetimleri. Yaptırım, etik komşusu derslerde en sık eksik olan ve geri kalanı simgesel olmaktan çok daha fazlası yapan sütundur — sorumlu belgeleme ödüllendiren rubrikler, [[ethics|etik]] gerekçelerle revizyon için geri verilebilen projeler ve yalnızca teknik olanlardan ziyade hesap verebilirlik ölçütlerine karşı yürütülen [[peer-assessment|akran değerlendirmesi]]. Makale, araçların maliyet açısından keskin biçimde farklılaştığını açıkça kabul eder: model kartları ve duruş ifadeleri yeni yazılım gerektirmez ve yalnızca yüzeysel uyum riski taşır; akran panelleri ve paydaş etkileşimi ise koordinasyon ve kurumsal destek gerektirir, bu nedenle ya hep ya hiç bağlılığı yerine aşamalı benimseme önerir. Bunların bir programda nereye oturduğunu görmek için bkz. [[curriculum-design|Müfredat tasarımı]].

## Yaygın yanlış anlamalar

- **“Atıflar bir açıklamayı güvenilir kılar.”** Atıflar **doğruluk kanıtından çok bir güvenilirlik ipucu** olarak davranır: bir tartışma arayüzüne atıflar ve otorite sinyalleri eklemek, **doğru bir yargının YZ’nin konumu lehine terk edilmesini %15,0’dan %31,8’e** çıkardı. Köken bilgisi yanlış yanıtı daha ikna edici kıldı; bu da amaçlanan etkinin tam tersidir.
- **“Kullanıcıları tatmin eden bir açıklama sistemi açıklamıştır.”** Aynı okunabilirlik başarısızlığı [[automated-assessment|otomatik değerlendirmenin]] güvenlik tarafında da görülür: [[humble-prompt-injection-ai-grading-red-team-2026|Humble’ın (2026) kırmızı takım çalışması]], gündelik bir notlandırma iş akışının enjekte edilen talimatlarla manipüle edilebildiğini buldu. İnandırıcı bir anlatı ile denetlenebilir bir anlatı farklı eserlerdir.
- **“Genel XAI pratiği eğitime aktarılır.”** [[xai-education-framework|XAI-ED çerçevesi]] (Khosravi ve ark., 2022), eğitimin genel XAI’nin ötesinde **kendine özgü açıklanabilirlik ihtiyaçları** olduğunda ısrar eder; çünkü hedef kitle, açıklamayı sertifikalandırması gereken denetçiler değil, ona göre hareket etmesi gereken öğrenenleri de içerir.
- **“Sadakat, sorgulamadan iddia edilebilecek bir özelliktir.”** Ölçülen sadakat, insan puanlarının yanında **rubrik açısından kritik bölümlerin karşıolgusal silinmesini** gerektirir. Rubriğe dikkat hizalamasının **GPT-4 sıfır atımlık koşulun %41,7’sine ve BERT’in %32,1’ine karşılık %78,0’e** ulaşması, bu tür bir sorgulamadan çıkan karşılaştırmalı bir sonuçtur, yorumlanabilirlik hakkında bir iddiadan değil.

## Atıf

Khosravi, H., Buckingham Shum, S., Chen, G., Conati, C., Tsai, Y.-S., Kay, J., Knight, S., Martinez-Maldonado, R., Sadiq, S., & Gašević, D. (2022). [*Explainable Artificial Intelligence in education*](https://doi.org/10.1016/j.caeai.2022.100074). *Computers and Education: Artificial Intelligence*, 100074.
