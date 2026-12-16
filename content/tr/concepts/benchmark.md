---
title: Karşılaştırma testi (Benchmark)
created: "2026-10-14T22:05:00-04:00"
updated: "2026-11-29T14:05:13-05:00"
type: concept
technology: [generative-ai, llm]
assessment: [assessment]
connected_faqs: [reporting-interpreting-aied-research, checking-whether-educational-ai-works]
page_kind: [evaluation]
confidence: high
methods: [ai-ed-evaluation, benchmark]
translation_of: concepts/benchmark
source_updated: "2026-11-27T06:02:00-05:00"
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
connected_concepts: [ai-ed-evaluation, bias-mitigation, human-in-the-loop-ai, formative-assessment, knowledge-tracing, generative-ai, automated-essay-scoring]
connected_articles: [tutor-case-bench-challenging-behaviors-2026, standardized-assessment-llm-english-proficiency-2026, omniphys-multimodal-physics-benchmark-2026, assessment-latent-structure-human-llm-2026, cdpk-pedagogy-benchmark-llms, jeon-isd-agent-bench-2026, shen-sustainable-ai-knowledge-base-cs-education-2026, authentic-products-authenticated-processes-2026, llm-cognitive-diagnosis-handwritten-math, educlaw-bench-pedagogical-llm-agents-2026, responsible-assessment-ai-era-stanford-2026, anvil-ai-educational-animations, icle-plus-plus-essay-scoring, teaching-monster-pck-benchmark-2026, cfes-p24-multimodal-slide-auditing-2026, diagramir-educational-math-diagram-evaluation, eeg-familiarity-automated-assessment-2026, algorag-rag-theoretical-cs-education-2026, muse-vlm-artistic-image-benchmark-2026, studentbench-ai-human-tutoring-gre-2026, bloom-classifier-ai-assisted-questions-2026, llm-benchmark-secondary-science-topics-2026, llm-tutor-pedagogical-metric-degradation-2026, nkrumah-ai-skill-extraction-engineering-2026, yu-cc-eval-tcsol-benchmark-2026, chowdhury-geodial-multimodal-tutoring-dataset-2026, jia-castle-student-tailored-safety-2026, sun-rubric-spans-short-answer-scoring-2026, schorr-human-llm-disagreement-learner-intent-2026, pal-dice-intervention-necessity-tutoring-2026, edgell-l2-bench-second-language-evaluation-2026]
connected_resources: [gradebench, raid-benchmark-leaderboard, fab-ai-benchmark-leaderboard]
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> **Karşılaştırma testi (Benchmark)** — YZ modellerinin eğitim görevlerindeki performansını ölçmek için kullanılan standart test paketleri ve değerlendirme çerçeveleri. Karşılaştırma testleri, modeller ve yaklaşımlar arasında yeniden üretilebilir karşılaştırmayı olanaklı kılar ve eğitimde yapay zeka sistemlerinin güvenilirliğinin, adilliğinin ve [[pedagogy|pedagojik]] kalitesinin değerlendirilmesi için esastır.

## Düşünülmesi Gerekenler

- Karşılaştırma testi, YZ model performansını eğitim görevlerinde ölçmeye yarayan standartlaştırılmış bir test paketidir. Okumadan önce: YZ karşılaştırma testlerinin çoğunun aslında neyi test ettiğini düşünüyorsunuz — ve bunun iyi bir öğretmenin ihtiyaç duyduğu şeyden neden farklı olabileceğini?
- İçerik bilgisinden ziyade pedagojik bilgiyi — [[teacher-role|öğretim]] stratejileri, değerlendirme yöntemleri, özel eğitim pedagojisi — test eden bir Pedagoji Karşılaştırma Testi vardır. Bir konuyu mükemmel bilen bir YZ neden onu öğretmede başarısız olabilir, ve pedagojiyi göz ardı eden bir test bunu neden kaçırır?
- Buradaki derslerden biri [[research-methods-aied|yöntemsel]]dir: bir testi nasıl doğruladığınız sonuçları büyük ölçüde değiştirir; naif doğrulama, titiz ve deneme-bağımsız yöntemlere kıyasla çok daha yüksek performans bildirir. Bir model geliştiricisi veya sağlayıcısı doğrulamayı iyi görünecek biçimde tasarlamaya nasıl cazip gelebilir ve bunu nasıl fark edersiniz?
- Test performansı sıklıkla gerçek dünya faydasına aktarılmaz. Bir YZ’nin bir testi “kazandığı” ama gerçek bir sınıfta başarısız olduğu bir senaryo düşünebiliyor musunuz — ve bu uçurum, yalnızca test puanlarına güvenmek konusunda size ne anlatıyor?
- Test tasarımı önyargıyı doğrudan kodlayabilir veya yükseltebilir. Eğer bir test belirli görevlerden, belirli dillerde, belirli topluluklardan oluşuyorsa, sonuçta kimin öğrenmesini ölçer — kiminkini göz ardı eder?

## Giriş

Karşılaştırma testleri, [[ai-education|eğitimde yapay zeka araştırması]]nın kanıt temelini oluşturur. Araştırmacıların modelleri karşılaştırmasını, ilerlemeyi izlemesini ve başarısızlık biçimlerini belirlemesini sağlayan standart veri kümeleri, görevler ve ölçütler sunarlar. Araştırmada karşılaştırma testleri birçok alanda görülür:

- **[[cstutorbench-slm-tutors|CSTutorBench]]**, bilgisayar bilimi öğretmenliği görevleri için küçük dil modellerini değerlendirir.
- **[[anvil-ai-educational-animations|ANVIL]]**, YZ tarafından üretilen eğitim animasyonlarını insan yapımı alternatiflere karşı test eder.
- **[[teaching-feedback-classification-benchmark|Öğretim geri bildirimi testleri]]**, [[ai-feedback-quality|geri bildirim kalitesi]] sınıflandırmasının diller arası aktarımını değerlendirir.
- **[[cdpk-pedagogy-benchmark-llms|Pedagoji Karşılaştırma Testi (CDPK + SEND)]]**, içerik bilgisi yerine pedagojik bilgiyi — öğretim stratejileri, [[assessment|değerlendirme yöntemleri]] ve [[special-education|özel eğitim pedagojisi]] — test eder ve 97 model arasında maliyet–doğruluk “değer sınırı” bildirir (genel testlerin çoğu içerik bilgisini test eder; pedagoji, eğitim açısından kritik ayrı bir boyuttur).
- **[[jeon-isd-agent-bench-2026|ISD-Agent-Bench]]**, [[llm|LLM]] tabanlı [[learning-design|öğretim tasarımı]] etmenlerini 25.795 öğretim tasarımı senaryosu üzerinde test eder; klasik ISD çerçevelerine (ADDIE, Dick & Carey, Hızlı Prototipleme) dayalı hibrit etmenlerin saf kuram veya saf teknik üzerine çalışanlardan üstün olduğunu gösterir — eğitimde [[agentic-ai|etken YZ]] tasarımı için doğrudan çıkarımları olan bir test sonucu.

- **[[tutor-case-bench-challenging-behaviors-2026|TutorCaseBench]]**, özel ders değerlendirmesini simüle edilmiş personalar yerine belgelenmiş vaka literatürüne dayandırır: özel eğitim ve eğitim psikolojisi vakalarından 923 diyalog; burada 11 modelin en güçlüsü açık uçlu vakaların %55,8’inde belgelenmiş bir müdahaleyi karşılamıştır.

- **Öğrenen uyarlaması açık bir test ölçütü olarak.** Teaching Monster Challenge, belirtilen bir öğrenen personaya uyarlamayı puanlar, ancak otomatik LLM-hakemi yalnızca zayıf bir kuyruğu ayırt edebildi — en iyi sistemler tavanına yakın puan aldı ve sıralaması kalabalık tercihiyle çelişti (Spearman ρ = −0.17) ([[teaching-monster-pck-benchmark-2026|Lin vd. (2026)]]).

## Karşılaştırma testleri neden AIED için önemlidir

Karşılaştırma testleri [[ai-ed-evaluation|AI ed değerlendirmesi]] ve [[assessment-validity|değerlendirme geçerliliği]] ile bağlantılıdır — titiz testler olmadan [[intelligent-tutoring|YZ öğretmenliği]] etkililiğine ilişkin iddialar doğrulanamaz. Ayrıca test tasarımı önyargıları kodlayabileceği için [[bias-mitigation|yanlılıkların azaltılması]] ile kesişirler. Test performansı ile gerçek dünya faydası arasındaki gerginlik, [[generative-ai|üretken YZ]] uygulamalarındaki [[transfer-of-learning|öğrenmenin aktarımı]] kaygılarına bağlanan birden fazla makalede incelenir.

- **Teşhis kıyaslamaları kanıtsal aşırı güveni açığa çıkarır.** [[llm-cognitive-diagnosis-handwritten-math|MathCog]]’da değerlendirilen 18 LLM’in tamamı, öğretmenlerce etiketlenmiş 3.036 el yazısı matematik kararında makro F1 0,5’in altında kaldı; kanıtsal gücü aşırı atfettiler ve kanıt alıntıları uydurdular — yazarların OverAttr ve FalseAttr ölçütleriyle nicelendirdiği başarısızlıklar.
- **Ölçütün, sistemin değil, başarısızlık olduğu durum:** [[algorag-rag-theoretical-cs-education-2026|AlgoRAG]], 179 kuramsal [[cs-education|bilgisayar bilimi]] sınav sorusunun tamamında BLEU-4 = 0.0000 aldı, oysa altı ölçütlü bir pedagojik [[rubrics|rubrik]] 0.7620 verdi; çünkü mantıksal olarak eşdeğer ispatlar düzenek, değişken adları ve ispat stratejisi açısından düzenli olarak farklılaşır. Sıfır puan, yanıt kalitesinden çok n-gram örtüşmesi hakkında bir şey söyler; bu, resmi alanlardaki AIED sistemlerinde yüzeysel ölçütleri başlıca sayı olarak ele almanın genel karşıt argümanıdır.
- **Yapı düzeyinde karşı-olgusal testler.** CFES-P24, multimedya öğrenmesi ilkelerini deterministik ve geri dönüştürülebilir slayt dönüşümleri olarak ifade ederek MLLM’lerin inandırıcı bütüncül puanlamalar üretmek yerine belirli öğretim tasarımı yapılarına yanıt verip vermediğini denetler. Dondurulmuş bir pilot çalışmada yapı tanıma (işlem, ilke, onarım, kanıt yerelleştirme) 8/8 iken karşılaştırmalı yargı (yön 6/8) ve önem kalibrasyonu (0/8) başarısız oldu — bu durum birleşik puanlar yerine katmanlı puan kartları lehine bir argümandır.([[cfes-p24-multimodal-slide-auditing-2026|Ma vd., 2026]]))
- **[[hallucination-risk|Sanrıyı]] ve enerjiyi yalnızca doğruluğa değil değerlendirmeye yerleştirmek.** [[shen-sustainable-ai-knowledge-base-cs-education-2026|Shen vd. (2026)]], sanrıyı getirilen açık lisanslı parçalara karşı çıkarım (κ = 0.76, uzman yargısıyla) olarak puanladı ve sorgu başına 1,8 mWh kaydetti; ayıklama deneylerinde getirim ilk sırada çıktı: getirimi olmayan yerel bir LLM yüzde 52,3 aldı ve bu, yüzde 55,4 olan TF-IDF taban çizgisinin altındaydı.
- **Üretilen içerikte doğrulama, yargıdan üstün olabilir.** [[diagramir-educational-math-diagram-evaluation|Kumar vd. (2025)]], üretilen matematik diyagramlarını şema kısıtlı bir ara gösterime geri çevirip deterministik kural denetimleri uygular; insan puanlayıcılarla LLM-as-a-Judge (0,39–0,47) yerine daha yüksek uyum (Cohen’ın κ 0,48–0,56) elde eder ve küçük bir modelin en iyi hakem düzeyine 10 kat daha düşük maliyetle ulaşmasını sağlar.
- **Fizyolojik testlerde deneme-bağımsız değerlendirme.** [[eeg-familiarity-automated-assessment-2026|Nanayakkara & Halloluwa (2026)]], EEG temelli tanıdıklık tahmini için 15 ML/DL modelini test eder ve doğrulama düzeninin seçiminin başlıca sonuçları büyük ölçüde değiştirdiğini gösterir: standart katmanlı çapraz doğrulama zamansal sızıntıya izin vererek 0,9853’e kadar F1 bildirirken, deneme-bağımsız Group K-Fold doğrulaması zirveyi 0,6038 F1’e düşürür. Ders — inandırıcı eğitim testleri için zamansal/sızıntı duyarlı değerlendirme esastır — EEG’in ötesine, sıralı veya zamana yapılandırılmış veri kullanan her teste uzanır.
- **Dağılım kayması, sızıntının ötesinde ikinci bir test eksenidir.** Bir sınıflandırıcının dağılım içi puanını ve aktarım puanını bildiren bir test iki farklı niceliği bildirmektedir: seçilmiş bankasında makro F1 0,88 olarak tutulan bir Bloom düzeyi sınıflandırıcısı, iki YZ üretimi soru kümesinde 0,48 ve 0,20’ye düştü ve etiketli dağılım dışı veri üzerinde yeniden eğitim 0,82’ye kadar toparlandı; böylece tek bir dağılım içi liderlik tablosu sayısı, konuşlandırılmış bir aracın yapacağı işi olduğundan yüksek gösterir ([[bloom-classifier-ai-assisted-questions-2026|Castanares vd., 2026]]).
- **Çapraz-derlem aktarımını test etmek için kurulmuş bir derlem.** ICLE++, ikna edici kompozisyonları bütüncül ve on özellik düzeyinde puanlarla açıklayarak, [[automated-essay-scoring|AES]] araştırmasının uzunluğu kaliteyle karıştıran, zaman sınırlı ve yalnızca ana dili konuşanına ait kompozisyonlara dayanan ASAP’ye olan bağımlılığını ortaya çıkarır; özellik açıklamaları üzerinde eğitilmiş modeller, yalnızca bütüncül puanlarla eğitilmiş olanlardan derlemler arasında daha iyi aktarım gösterdi ([[icle-plus-plus-essay-scoring|Li & Ng, 2026]]).
- **İnsan normlu bir test, LLM için aynı yapıyı ölçmeyebilir.** [[assessment-latent-structure-human-llm-2026|Strugatski vd. (2026)]], bir [[chemistry-education|kimya]] teşhisi ve [[quantitative-research|niceliksel]] muhakeme sınavında insan ile [[multimodal|çok kipli]] LLM’lerin yanıt yapılarını karşılaştırdı; LLM’ler ile insanlar arasındaki faktör uyumu insan–insan taban çizgisinin altında kaldı ve paralel analiz farklı faktör sayılarını korudu.
- **Güvenilirlik bir test eksenidir: yinelenen çalıştırmalar ve modeller arası uyum, çözülebilir maddeleri modelin kendine özgü maddelerinden ayırır.** [[croteau-mllm-visual-math-reasoning-refusal-2025|Croteau & Heffernan (2025)]], 376 görsel gerektiren matematik maddesi üzerinde altı modeli üçer kez çalıştırdı ve uzlaşı test yatağını yayımladı. Madde düzeyinde çalıştırma kararlılığı %79,0–85,4 tutarlılıkta tutundu, model aileleri arasında ortalama ikili Cohen kappa 0,54’tü ve altı modelin tümü tarafından çoğunluk-doğru çözülen 76 madde (“altın”) ile 3/3 çözülen 61 madde (“ultra-altın”) yeniden üretilebilir test alt kümeleri hâline geldi — tek çalıştırma doğruluğu, konuşlandırma kararları için zayıf bir temeldir.
- **Ufuk, bir test eksenidir; ayrıntı değil.** [[educlaw-bench-pedagogical-llm-agents-2026|Lee vd. (2026)]], [[pedagogical-agent|bir öğretmen etmenini]] simüle edilmiş bir öğrenenle kesintisiz 30 günlük bir ilişkiye yerleştirir ve her uyarlayıcının 5–10. günde bir plato yakaladığını, hiçbir uyarlayıcının birden fazla temel model katmanında öğrenme kazancı sağlamadığını ve beş puanlama ekseninin büyük ölçüde birbirinden bağımsız olduğunu bulur.
- **Liderlik tablolarına değil insan öğretmenlere karşı puanlanan bir öğretmenlik testi.** StudentBench, 2.383 yetişkini YZ öğretmenliği, canlı uzman insan öğretmenliği ve bir video denetim grubu arasında yeni yazılmış GRE maddeleri üzerinde rastgele dağıtır; toplulaştırılmış YZ öğretmenliğinin insan öğretmenliğine istatistiksel olarak eşdeğer (p=.015) ve denetim grubunun 5,5–6,9 yüzde puan üzerinde olduğunu bulur. 2.028 uzman ikili karşılaştırmasından kurulu öğretim kalitesi liderlik tabloları, öğrencilerin ne kadar öğrendiğinden çok ders planlarını ve konuşma davranışını sıralar ([[studentbench-ai-human-tutoring-gre-2026|Northcutt vd. (2026)]]).
- **Testleri denetlemek artık kendi başına bir araştırma katkısıdır.** Üç 2026 yapıtı test çalışmasını liderlik tablosu birleştirmesinin ötesine taşır. EduFair-Bench, simüle edilmiş bir öğrenciyi sabit tutup demografik nitelikleri değiştirerek bir öğretmenlik testini, dönüş düzeyinde pedagojik ölçütlerle bir adillik denetimine dönüştürür ([[edufair-bench-pedagogical-fairness-llm-tutors-2026|Zhao vd., 2026]]). GeoVAD-Bench, 600 [[math-education|geometri]] problemi üzerinde nihai doğruluk yerine ara görsel yapıları — algı, yardımcı öge kalitesi, kullanım — teşhis eder ([[geovad-bench-visual-chain-of-thought-geometry-2026|Dong vd., 2026]]). Altı [[physics-education|fizik]] testinin uzmanlar tarafından yeniden puanlanması, bu tür puanların taşıdığı hatayı nicelendirdi: denetlenen retlerin yüzde 57,20’si madde kusuru, yüzde 38,00’i puanlayıcı hatası ve yalnızca yüzde 4,80’i gerçek model başarısızlığıdır ([[frontier-models-physics-benchmark-audit-2026|Ansari vd., 2026]]). Birlikte, bir test puanının her zaman kendi denetlenmiş hata bütçesiyle birlikte okunması gerektiğini savunurlar; bu, [[assessment-validity|değerlendirme geçerliliğinin]] sınıf araçlarından beklediği aynı disiplindir.
- **Yapı paradigması olarak ayrıştırılmış açıklama ve soru üretimi.** Testlerin çoğu her madde veya görsel için göreve özgü soru–yanıt çiftleri kurar; bu da yeni görevlere genişletmeyi pahalı kılar, verinin görevler arasında yeniden kullanılmasını zorlaştırır ve soru biçimi ile karmaşıklığı üzerinde sınırlı denetim bırakır. MUSE sırayı tersine çevirir: her sanat eserini bir kez, görsel ve anlamsal içeriğinin yeniden kullanılabilir yapılandırılmış bir gösterimine açıklar, sonra önceden tanımlı üretim kurallarından 12 görevi örneklendirir; böylece tek bir görsel, zorluğun ve biçimin yan ürün değil açık tasarım değişkenleri olarak ele alındığı çok görüşlü bir değerlendirme örneği verir ([[muse-vlm-artistic-image-benchmark-2026|Zhu vd., 2026]]). Tasarım lehine ikinci bir argüman da ilişki kanıtıdır: 12 görev ilişkili ama yedek olmayan yetenekleri ölçer (Yapboz Bulmaca çoğu diğeriyle zayıf ilişki kurar, ρ = 0,25 ile −0,10 arası) ve altı dış test üzerinde genel çok kipli puanlar sanatsal eğitim görsellerine düzgün aktarılmaz (BLINK Yapboz ile MUSE Yapboz ρ = −0,20); bu, tek bir toplulaştırılmış puanı eğitim açısından ilgili yeteneğin vekili olarak okumanın yapı kapsamı karşıtı argümanıdır ([[muse-vlm-artistic-image-benchmark-2026|Zhu vd., 2026]]).
- **Çok kipli çıktı üretimi, testlerin en çok atladığı eksendir.** [[omniphys-multimodal-physics-benchmark-2026|Chen vd. (2026)]], [[k-12|ortaokuldan]] üniversiteye kadar 15.246 fizik sorusunu ve 19.850 görseli puanlar; diyagram düzenleme alt kümesi de dâhil olmak üzere yapılandırılmış fizik diyagramları sentezlemek veya düzenlemek, yanıt vermekten daha zor çıktı ve önde gelen modeller yüzde 70 katı ustalık sınırının altında kaldı.
- **K-12 fen kapsamı ve doyum sorunu.** Ortaokul ve lise fen dersleri için NGSS-uyumlu bir test (1.078 + 1.150 sentetik madde, üç hakemce doğrulanmış), dokuz açık ağırlıklı modelin tek seferde doğrulukta yüzde 90’ın üzerinde olduğunu bulurken, klasik madde istatistikleri yüksek zorluk değerleri ve düşük ayırt edicilik gösterdi; model boyutu performansı yordamadı ve yazarlar testin çok mu kolay olduğunu soruyor ([[llm-benchmark-secondary-science-topics-2026|Schroeder vd., 2026]]). Bir testin kendi madde istatistiklerinin liderlik tablosuyla birlikte okunması lehine, alana özgü durum budur.
- **Başlıca doğruluğu denetleyen olarak önemsiz bir taban çizgisi ve IRT zemin gerçeği.** [[worden-foundationalassist-knowledge-tracing-dataset-2026|Worden vd. (2026)]], soru metni ve gerçek öğrenci yanıtları korunarak 1.722.169 ASSISTments etkileşiminden FoundationalASSIST’i kurar, [[knowledge-tracing|bilgi izleme]] görevini yüzde 51,3 “her zaman doğru” taban çizgisine karşı puanlar ve model yetkinliğini aynı veri üzerine oturtulmuş iki parametreli IRT tahminlerine göre okur. Dört öncü model önemsiz taban çizgisini yaklaşık beş puanla aşar (en iyi yüzde 56,2), madde ayırt ediciliğini yargılamada şansın altına düşer. Bu amaç için kurulmuş bir testin görebildiği başarısızlık, doğru yanıtlarda yüzde 85,4 oranında, yanlış olanlarda ise yalnızca yüzde 12,6 oranında doğruluk öngörmeleridir; böylece görünürdeki becerileri iyimserlik yanlılığıdır.
- **Puanlayıcının yapılandırması da bir değişkendir.** [[llm-graders-computer-science-exams-2026|Habibullah vd. (2026)]], çift puanlanmış 570 öğrencili bir sınav üzerinde 171 puanlama yapılandırmasını tarar; kısa bir “katı puanlayıcı” ön sözü 17 açık ağırlıklı modelden 14’ünü puanlanan bant dışına ittiğini bulur, sonra bağımsız 1.038 öğrencili bir sınavda 162 yapılandırmayla tekrarlar ve sonuçların kırılganlığı yönelimi olmadan yeniden üretildiğini gösterir. En iyi yapılandırma (insan puanlayıcıların birbirine karşı elde ettiği 2,61/35’in altında kalan MAE 1,64/35) bu nedenle LLM puanlamanın işe yaradığının kanıtı değildir — yine de birleştirilmiş insan etiketleri üzerinde eğitilmiş tek bir LoRA adaptörü beş küçük modeli insan düzeyine getirirken persona duyarlılığını neredeyse sildi.
- **Yetenek iddiasını atfedilebilir kılmak için eğitim verisini kısıtlamak.** [[li-littlelearner-pedagogically-controlled-knowledge-exposure-2026|Li vd. (2026)]], FineWeb-Edu’yu 88B belirteçlik ABD K–5 materyaline süzer ve baştan 5B’lik bir modeli eğitir, ardından ek yeri puanlarla değil davranışsal sorgulamayla denetler — K–5 ötesi parçalarda sıfıra yakın tutunma, K–5 ötesi Jeopardy maddelerinde çökme ve pass@1024’te bile Sekizinci Sınıf MathCAMPS problemlerinin yarısından azının çözülmesi. Önceki maruziyet bilindiği için ölçekleme, [[llm-training-and-fine-tuning|sonra eğitim]] veya bağlam içi örneklerden sonra ortaya çıkan bir yetenek müdahaleye atfedilebilir; yazarlar ayrıca sınırın insan biçiminde olmadığını bildirir, çünkü model bazen önkoşulunda başarısız olurken bağımlı bir beceride taban çizgisini aşar.
- **Puanlama kuralı aletin bir parçasıdır.** [[crediting-assisted-work-inflates-mastery-2026|Srivastava (2026)]], yalnızca ipucu destekli satırları nasıl puanladıkları açısından farklılaşan dört bilgi izleme güncelleme kuralını aynı ASSISTments 2012–13 olay dizileri üzerinde çalıştırır ve karşılaştırmaları, onaylayıcı yarısı öğrencilerin kayıt dosyası bulunana kadar gizleyen bir ön kayıt duvarının arkasında önceden kaydeder. Herhangi bir tamamlamaya kredi vermek, bir beceri–zorluk sabitini ancak zar zor geçer (985.813 puanlanan olay üzerinde toplanmış AUC 0,604’e karşı 0,595) ve destekli satırları önce başarısız ilk denemeler olarak okuyan bir kuralın 72,8’ine karşı (0,658) öğrenci–beceri çiftlerinin yüzde 93,9’unu ustalaşmış ilan eder — genel ders, bir ustalaşma etiketinin günlüğe değil kanıt kuralına göre tanımlandığıdır.
- **Model yeteneğini yalnızca doğruluk değil, kalibre edilmiş bir düzey olarak bildirin.** [[standardized-assessment-llm-english-proficiency-2026|Min vd. (2026)]], 624 uzman açıklamalı maddeyi 2.050 öğrenen yanıtını kullanarak adlandırılmış yeterlilik düzeylerine eşler ve öncü modellerin kalibre edilmiş tavanı aştığını bulur — bir yüzdenin gizlediği bir sınır.
- **Bir puanlama kuralı, eğittiği model tarafından oynanabilir.** Tek en iyi kararın tekrarlanmasıyla en üst düzeye çıkarılan bir [[adaptive-learning|uyarlanabilirlik]] ölçütü, test tasarımının argmax’ı yayımlaması, uyarlamayı bir fark olarak puanlaması ve rastgele üzeri taban çizgileri bildirmesi gerektiğini gösterir ([[llm-tutor-pedagogical-metric-degradation-2026|Domínguez Figaredo & Fernández De la Cruz, 2026]]).

Eşleştirme kuralı ölçümün kendisinin bir parçasıdır ve boyutu önemsiz değildir.
[[nkrumah-ai-skill-extraction-engineering-2026|Nkrumah ve meslektaşları (2026)]], 11 yapılandırmayı —
gömme modellerini, [[generative-ai|üretken]] LLM kurulumlarını ve bir ReAct ajanını — 1.696 altın beceri
taşıyan 926 iş ilanı örneğinden oluşan ESCO açıklamalı bir karşılaştırma testine karşı puanladı ve sonra
her birini sekiz katmanlı bir eşleştirme boru hattından geçirdi. Boru hattı, tam dizgi eşleşmesinden 0,85
gömme benzerliği kesme noktasına kadar koştu ve ölçülen geri çağırma, 11 yapılandırmanın tümünde 11 ila
72 yüzde puan yükseldi. En büyük sıçrama, 70,9 puan, zincirleme düşünceli Gemini 2.5 Pro’ya gitti; onun
tanımları altın etiketlerle anlamsal olarak eşleşiyor ancak sözcüksel olarak nadiren eşleşiyordu — yazarlar
bu sıçramayı, tam eşleşmeli değerlendirmenin yeteneği değil biçimlendirmeyi de ölçtüğüne dair kanıt olarak
yorumladılar.

## Karşılaştırma testleri nerede yaşar

Karşılaştırma testi her zaman bir makale değildir. Operasyonel okumanın çoğunu artık üç yüzey taşır ve
bunlar, okurun neyi denetleyebileceği konusunda farklılaşır.

Liderlik tabloları, bir karşılaştırma testini devam eden bir karşılaştırmaya dönüştürür.
[GradeBench](/resources/gradebench/), 45 üniversite kursundan alınan 464 el yazısı STEM yanıtını öğretmenlerin
fiilen seçtiği rubrik maddelerine karşı puanlar ve en iyi model %57,3 tam rubrik eşleşmesine ulaşır. Maliyet
ekseni sıralamadan daha önemlidir: 0,8 puan geride olan bir model, bin yanıt başına yaklaşık yedide bir maliyetle
çalışır. Ölçtüğü şey notlandırmadır, öğrenme değil.

Dedektör liderlik tabloları farklı bir soruyu yanıtlar. [RAID liderlik tablosu](/resources/raid-benchmark-leaderboard/),
dedektör modellerini alanlar, kod çözme ayarları ve hasmane saldırılar üzerinden puanlar; kurumsal ölçekte
önemli olan sütun, %1 yanlış pozitif oranındaki gerçek pozitif oranıdır ve %1, yüzlerce öğrenci demektir.

Bazı karşılaştırma testleri yeteneği değil erişimi karşılaştırmak için var. [Fab AI](/resources/fab-ai-benchmark-leaderboard/),
modelleri düşük ve orta gelirli ülkelerde pedagoji, temel okuryazarlık, SEND ve görsel muhakeme alanlarında
değerlendirir; puanın yanında fiyat, parametre sayısı ve açık ağırlıklı sütunlar bulunur. Dağılım, öncü
modeller düşük doksanlarda, 2B’nin altındaki açık modeller ise %21 ile %43 arasında olup dağıtım tercihini
açık kılar.

Bu ayrımı korumaya değerdir. Bir liderlik tablosu puanı, sabit bir madde kümesiyle ilgilidir ve asla bir
sınıfla ilgili değildir; bu üç araç, eğitim ölçümünün ne için olduğu konusunda birbirleriyle aynı fikirde
değildir.

Görev bileşimi, bir liderlik tablosunun saklayabileceği kısımdır. [[yu-cc-eval-tcsol-benchmark-2026|Yu’nun CC-Eval’i]], on bir ücretsiz veya hafif katman modelini eşit ağırlıklı altı öğretim görevi üzerinde puanlar ve model içindeki görevler arası yayılımın modeller arası yayılımdan daha büyük olduğunu bulur: kültür ve edimbilim 70,5 ile 94,9 arasında değişirken, en iyi model bir pasajın ihlal ettiği ders kitabı standardını bulmada %8,9’a ulaştı.

[[chowdhury-geodial-multimodal-tutoring-dataset-2026|Chowdhury vd. (2026)]], dönüşlerin yaklaşık %45’inin diyagram vurgusu taşıdığı 1.341 öğretmen-öğrenci geometri diyaloğundan oluşan GeoDial’ı yayımladı; ince ayarlı modeller sözcükleri iyileştirdi ama görsel vurguları iyileştirmedi.

## Yaygın yanlış anlamalar

- **“Sıralama konumu bir özel ders hocasının ne kadar iyi olduğunu söyler.”** StudentBench, **2.383 yetişkini YZ özel dersi, canlı uzman insan özel dersi ve video** koşullarına randomize eder ve diğer sistemlere karşı değil, insan özel ders hocalarına karşı puanlar. Diğer modellere ölçeklenmiş bir karşılaştırma testi, kimsenin yanıtlanmasına ihtiyaç duymadığı bir soruyu yanıtlar.
- **“Simüle edilmiş personalar özel ders değerlendirmesi için yeterli bir temeldir.”** [[tutor-case-bench-challenging-behaviors-2026|TutorCaseBench]], değerlendirmeyi simüle edilmiş personalar yerine **belgelenmiş vaka literatürüne** dayandırır ve **923 diyalog** kullanır. Uydurulmuş öğrenci personaları, bir sistemin gerçekte oluşmayan vakaları geçmesine izin verir.
- **“Değerlendirici denetlenmeden karşılaştırma testlerine güvenilebilir.”** Halüsinasyon, **erişilen açık lisanslı parçalara karşı gerektirim olarak (uzman yargısıyla κ = 0,76)** puanlanmıştır; değerlendirici, puanları kullanılmadan önce uzmanlara karşı doğrulanmıştır. Doğrulanmamış bir otomatik değerlendirici, anlamı bilinmeyen sayılar üretir.
