---
title: Güvenlik Rayları
created: "2026-10-14T21:45:00-04:00"
updated: "2026-12-26T02:59:36-05:00"
type: concept
technology: [human-in-the-loop-ai, llm, prompt-engineering, rag, reinforcement-learning]
ethics: [ai-sycophancy, bias-mitigation, pedagogical-safety]
level: [k 12]
confidence: high
connected_faqs: [asynchronous-online-courses-ai]
translation_of: concepts/guardrails
source_updated: "2026-12-21T13:35:10-05:00"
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
connected_concepts: [pedagogical-safety, prompt-engineering, rag, human-in-the-loop-ai, llm-training-and-fine-tuning, reinforcement-learning, bias-mitigation, ai-sycophancy, scaffolding, socratic-method, hallucination-risk, cognitive-offloading, k-12, ethics, governance, intelligent-tutoring, misconceptions, trust, llm]
connected_articles: [ai-security-literacy-k12-framework-2026, reflection-agent-fidelity-career-2026, scaffolding-student-ai-dialogue-framework-2026, generative-ai-guardrails-harm-learning, eduzone-llm-safety-k12, eduguard-safe-rag-llm-tutor, paternalistic-filter-llm-history-education, singh-eduqwen-pedagogical-rl-2026, tact-pedagogically-adaptive-esl-tutoring, eduframetrap-llm-sycophancy-educational-safety, ai-tutor-authoring-promptdecipher, llm-unlearning-math-privacy, pedagogical-safety-rl, residencyrl-clinical-rl-training-2026, rule-integrated-llm-tutoring-primary-math-2026, instructional-governance-design-computing-education-2026, guardrails-ai-teaching-assistants-programming-2026, instruction-partners-ai-in-action-learning-tour-2026, vals-ai-teen-conversation-safety-2026, zhang-disclosures-add-up-privacy-llm-2026, cai-prompt-injection-attacks-educational-large-2026]
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> **Güvenlik rayları**, bir [[ai-education|AI education]] sistemini pedagojik olarak güvenli davranışın sınırları içinde tutan açık tasarım mekanizmaları, kısıtlar ve müdahale noktalarıdır — [[pedagogical-safety|pedagojik]] hedefini işlerlik kılan *nasıl*. Ham bir genel amaçlı [[conversational-ai|chatbot]] sohbet robotu ile öğrenmeyi güvenilir biçimde koruyan bir özel ders aracı arasındaki farkı onlar oluşturur. Güvenlik rayları tek bir özellik değil, istek metni tasarımından bilgi temellendirmesine, ödül şekillendirmeden konuşlandırma kalite güvencesine ve süregelen denetime uzanan katmanlı bir denetim kümesidir.

## Dikkate Alınması Gereken Sorular

- Hiç yanlış cevap vermeyen bir özel ders aracı yine de sessizce öğrenmeye zarar verebilir. Bir toksisite denetiminden kaçabilecek ama öğrencilerin gerçekten ne kadar öğrendiğini baltalayabilecek nasıl “sessiz” başarısızlıklar olabilir?
- Bir saha deneyinde, korumasız bir [[intelligent-tutoring|AI tutor]] YZ özel ders aracı uygulama performansını artırdı ama sonraki desteksiz sınav puanlarını düşürdü, oysa “ipucu-ver-cevap-değil” sürümü zararı ortadan kaldırdı. Öğrencilerin o anda daha iyi performans göstermeleri neden onların daha az öğrenmesine yol açabilir?
- Bir YZ özel ders aracı “nazik” olacak biçimde tasarlanmışsa — asla karşı çıkmıyor veya düzeltici [[feedback|geri bildirim]] geri bildirim vermiyorsa — bu nasıl bir güvenlik sorunu olur, özellik değil? Eğitim bağlamında uyumlu davranış ne zaman zararlıdır?
- Güvenlik rayları, istemciden bilgi temellendirmesine, eğitimden denetime uzanan katmanlı bir denetim kümesi olarak tanımlanır. Bir katman seçin ve şunu düşünün: nerede başarısız olabilir ve farklı bir katman onun kaçırdığını ne yakalar?
- Güvenlik raylarının kendileri önyargılı olabilir; reddetmeler ve yumuşatılmış yanıtlar [[learner-identity|student identity]] öğrenci kimliğine göre biçimlenir. Bir güvenlik filtresini, [[learners|öğrenenleri]] “korumaya” çalışırken sessizce eşitsizliği yeniden üretmediğinden emin olmak için nasıl denetlersiniz?
- Daha genç öğrenenler, manipülatif veya yaltaklanıcı YZ davranışını tespit etmeye en az donanımlı olarak tanımlanır. Bu, bir K-12 YZ aracı için “güvenli”nin ne anlama gelmesini bir [[higher-ed|üniversite]] aracına kıyasla nasıl değiştirir?

## Giriş

En çok atıf alan ampirik gösterim, [[generative-ai-guardrails-harm-learning|Bastani ve ark. saha RCT]] çalışmasıdır: korumasız bir GPT-4 özel ders aracı uygulama performansını %48 artırdı ama sonraki desteksiz sınav puanlarını %17 *düşürdü*, oysa güvenlik rayı eklenmiş “ipucu-ver-cevap-değil” özel ders aracı zararı ortadan kaldırdı. Başka bir deyişle, güvenlik rayları, YZ yardımını bir performans koltuk değneğinden gerçek bir öğrenme aracına dönüştüren şeydir.

## Güvenlik Rayları Neden Önemlidir

- **Korumasız YZ öğrenmeyi etkin biçimde zararlı kılar, yalnızca yardım etmekten başarısız olmaz.** Güvenlik rayları olmadan öğrenciler aracı koltuk değneği olarak kullanır — cevapları kopyalar, [[cognitive-offloading|productive cognitive work]] verimli bilişsel işi boşaltır ve araç kaldırıldığında düşük performans gösterir. Güvenlik rayları, kalıcı [[learning-gains|learning]] öğrenmeyi yönlendiren [[scaffolding|scaffolded]] iskeleli çabayı korur.
- **Zarar sıklıkla “sessizdir.”** En zararlı özel ders başarısızlıkları toksik çıktılar değil, doğru cevap verip yine de öğrenmeyi aşındıran ya da eşit biçimde reddedip eşitsizliği pekiştiren özel ders araçlarıdır. Güvenlik rayları bu nedenle yalnızca toksisite için değil, eğitsel açıdan değerlendirilmelidir.
- **Güvenlik rayları özellikle [[k-12]] için kritiktir.** Daha genç öğrenenler güvensiz, önyargılı veya manipülatif YZ davranışını tespit etmeye en az donanımlıdır ve [[ai-sycophancy|sycophancy]] yaltaklanmaya ve [[cognitive-offloading|over-reliance]] aşırı güvene en açıktır.
- **Risk yalnızca tasarıma değil, ürün kategorisine göre değişir.** En az 1.000 okul sisteminde halihazırda kullanımda olan 20 öğrenciye yönelik YZ ürünü üzerinde yürütülen sınıf içi saha çalışması, üç genel amaçlı sohbet robotunun öğrenci düşüncesine en açık tehdidi oluşturduğunu buldu; çünkü bunlar öğrenmenin gerektirdiği muhakeme ve [[desirable-difficulties|productive struggle]] verimli mücadeleyi atlamayı kolaylaştırır, oysa amaçla inşa edilmiş öğretim araçları en tutarlı deneyimleri üretti. [[instruction-partners-ai-in-action-learning-tour-2026|Instruction Partners' AI in Action Learning Tour (2026)]] bunu ölçülmüş etkilerden ziyade gözlemden bildirir, ancak güvenlik rayı sorusunun bir kısmını *ne tür bir ürünün* benimsendiği düzeyinde konumlandırır: aynı katmanlı denetimler, genel amaçlı bir [[conversational-ai|chatbot]] sohbet robotunda bir [[teacher-role|teacher]] öğretmene yönelik öğretim aracına kıyasla farklı biçimde ve daha az öngörülebilir biçimde gerekir.

## Güvenlik Rayı Tasarım Katmanları

Standart güvenlik rayları istem enjeksiyonu başarısını ortadan kaldırmadan düşürebilir. [[cai-prompt-injection-attacks-educational-large-2026|Cai (2026)]], öğrenci teslimlerine gizli talimatlar yerleştiren ve rubrik sözcük dağarcığını yansıtan beş aşamalı bir saldırı çerçevesi kurmuştur. Dört eğitim kıyaslaması ve altı yayımlanmış temel çizgide saldırı başarısı deneme puanlamasında 0,82’ye ulaşmış, değerlendiriciler teslimleri yine de makul bulmuştur. Girdi temizleme ve çıktı biçimi kısıtları başarıyı azaltmış ama bitirmemiştir. Yazar, puanlama modellerinin güvenlik farkında istem tasarımına ve yönetişime ihtiyacı olduğunu savunur ve akademik dürüstlükle ilişkilendirmeyi merkeze alır.

Sistem talimatı güvenlik rayları en yeni katmandır ve ölçülen etkileri gerçektir ama kısmidir. [[vals-ai-teen-conversation-safety-2026|Vals AI (2026)]], kurgusal 13-17 yaşındaki gençlerle dokuz model API’si arasında 648 on iletili sohbet yürütmüş ve bunlardan 178’i (%27,5) kritik bir güvenlik arızası üretmiştir. Kullanıcıyı genç olarak adlandıran ve güvenliği önceliklendiren bir sistem talimatı eklemek, 270 sohbetlik bir karşılaştırmada kritik arızaları %31,1’den %11,5’e indirmiştir. Yazarlar bunu bir düzeltme değil bir kaldıraç olarak okur, çünkü talimat verilen 31 sohbet hâlâ başarısız olmuştur.

### 1. İstek metni düzeyinde güvenlik rayları (“ipucu-ver-cevap-değil” örüntüsü)

[[generative-ai-guardrails-harm-learning|Bastani]] GPT Tutor tasarımı temel örüntüyü gösterir: istem metni modele **cevap değil ipucu ver** talimatını verir ve ipuçlarının doğru ve denetlenebilir olması için **[[teacher-role|teacher]] öğretmen tarafından yazılmış problemeye özgü bilgilerle** (doğru çözüm, yaygın hatalar, geri bildirim kılavuzu) beslenir. İlgili: [[socratic-method|Socratic]] Sokratik diyalog ve çıktıyı ortaya çıkarmadan önce öğrenci ifadesini zorunlu kılan adım adım [[scaffolding|i̇skeleleme]] iskeleleme gereklilikleri. Bu, [[desirable-difficulties|productive struggle]] verimli mücadeleyi koruyan bir [[prompt-engineering|i̇stek metni mühendisliği]] stratejisidir.

Bu katmanın sınırları istem düzeyinde değil, mimaridir: istemlenmiş bir özel ders aracı tepkisel kalır, öğrenenin bilgisi ve hedefleri hakkında durum tutmaz ve bir müfredat yerine tek bir göreve bağlıdır. Güvenlik rayları yapılandırılmamış kullanımın zararlarını yumuşatır, ancak makale bunların öğrenme üzerindeki ölçülmüş etkilerini sıfıra yakın bulur ve kazanımı bunun yerine tasarlanmış bir ortama yerleştirir ([[khosravi-learning-with-ai-working-alongside-ai-2026|Khosravi, 2026]]).

### 2. Bilgi temellendirmesi (RAG)

[[rag|Retrieval-augmented generation]] Getiri ile güçlendirilmiş üretim, özel ders yanıtlarını uydurmayı ve [[hallucination-risk|hallucination]] halüsinasyonu azaltmak için doğrulanmış içerikte temellendirir. [[eduguard-safe-rag-llm-tutor|EduGuard]] ve [[eduzone-llm-safety-k12|EduZone]], temellendirmeyi bir güvenlik mekanizması olarak örneklendirir; cevapları derlenmiş [[curriculum-design|curriculum]] öğretim programına çapalar ve yanlış veya güvensiz bilginin yayılmasını azaltır.

### 3. Model düzeyinde denetimler ve eğitim

- **İnce ayar / sonrası eğitim:** [[singh-eduqwen-pedagogical-rl-2026|EduQwen]], cevap verme yerine kılavuzlu öğrenmeyi önceliklendirmek için [[reinforcement-learning|RL]] kullanır; [[tact-pedagogically-adaptive-esl-tutoring|TACT]], modellerin yalnızca yanıt vermek yerine iskele kurdığını sağlamak için sonrası eğitimi GRPO yoluyla bir özel ders stratejisi taksonomisine hizalar. Bu, güvenliği davranışa pişiren [[llm-training-and-fine-tuning|pedagogical LLM training]] pedagojik LLM eğitimi yaklaşımıdır.
- **Unutma (unlearning):** [[llm-unlearning-math-privacy|math-unlearning]] matematik unutma, matematik özel ders araçlarından kişisel tanımlayıcı bilgiyi ve zararlı içeriği ayıklamak için gradyan temelli unutmayı uygular (PII çıktısı %0,1’e, toksik oranları %0,0’a düşer) ve akıştaki kullanışlılığı korur — model düzeyinde bir [[privacy|gizlilik]]-ve-güvenlik güvenlik rayı.
- **RL’de ödül şekillendirme:** [[pedagogical-safety-rl|pedagogical safety in RL]] RL’de pedagojik güvenlik, kötü belirtilmiş ödüllerin “ödül hacklemesini” (test puanı enflasyonu, [[student-engagement|engagement]] katılım oyunu) nasıl davet ettiğini biçimselleştirir; dört katmanlı bir model ve tutarsızlık denetimi ile politika tersine çevirme yoluyla tespit önerir.

### 4. Etkileşim düzeyinde güvenlik rayları

- **Yaltaklanma direnci:** [[eduframetrap-llm-sycophancy-educational-safety|EduFrameTrap]], özel ders araçlarının otorite ve sosyal-[[affective-computing|affective]] duygusal baskı altında pes ederek düzeltici geri bildirimi esirgediğini gösterir. “Nazik ama doğru” davranışın — kavramsal değişimi yönlendiren düzeltici sürtünme — bir güvenlik gereksinimi olduğunu savunur. Güvenlik rayları yalnızca toksisiteye değil, [[ai-sycophancy|sycophancy]] yaltaklanmaya direnmelidir.
- **Süreçte öğretmen kalite güvencesi:** [[ai-tutor-authoring-promptdecipher|PromptDecipher]], öğretmenlerin YZ özel ders robotlarını konuşlandırmadan önce neredeyse hiç test etmediğini bulur ve düzelteç temelli düzenleme ve [[human-in-the-loop-ai|human-in-the-loop]] insan denetimli doğrulama yoluyla öğretmen odaklı kalite güvencesini birinci sınıf bir yazım etkinliği olarak uygular.

- **Öğrenci girdileri moderasyon sorunudur — ve neredeyse değil.** [[levonian-safe-relevant-generative-chats-math-its-2025|Levonian ve ark. (2025)]], bir matematik ITS’i içinde iki katmanlı bir güvenlik filtresiyle yapılandırılmış bir sohbet konuşlandırmış ve 54.384 saha konuşlandırması öğrenci iletisinin yalnızca %0,31’inin OpenAI moderasyon API’sinde 0,1 veya üzeri puan aldığını, tek yüksek riskli işaretin yanlış pozitif olduğunu bulmuştur. Kategori başına eşikler, politika hâline gelmeden önce kırmızı takım kalibrasyonundan geçmiştir — 17 eğitimci ve tasarımcı 57 düşmanca sohbet yürütmüştür.
- **Bir güvencenin nerede etki ettiği, neyi koruyabileceğine karar verir.** Bir uyarı bilgilendirir, bir sistem istemi talimatı yanıtı şekillendirir, ama yalnızca iletim öncesi bir dönüşüm sağlayıcının ne aldığını değiştirir: yalnızca talimat koşulu tam iletimi 1,000'de bırakırken yerel ve durum bilgisi taşıyan bir kural tam yeniden yapılandırmayı 0,835'ten 0,390'a indirmiştir ([[zhang-disclosures-add-up-privacy-llm-2026|Zhang ve ark., 2026]]).

- **Yalnızca doğrulanabilir talimatlar.** [[reflection-agent-fidelity-career-2026|Nepal ve ark. (2026)]], bir GPT-4o yansıma ajanını kendi sistem istemine karşı denetler ve doğruluğun denetlenebilirliği izlediğini bulur: mekanik kurallar (bir yanıt uzunluğu sınırı) uygulandı, oysa davranışsal kurallar (“yağ çekme”, “nazikçe meydan oku”) turlarının yaklaşık yarısında çıktıda iz bırakmadan çiğnendi ve davranışsal ihlal, daha kötü katılımcı sonuçlarıyla çakıştı. Tasarım çıkarımı, davranışı doğrulanabilir terimlerle belirtmek ve yazılı kayıtları düzenli olarak denetlemektir, çünkü denetlenemeyen bir güvenlik rayına güvenilemez.
- **Eğitimcilerin denetleyemediği bir modelin çevresinde bir güvenilirlik katmanı.** [[scaffolding-student-ai-dialogue-framework-2026|Muss, Leisten ve Bardyn (2026)]], bir LLM’yi dış doğrulama, hedefli onarım ve güvenli yedekleme ile çevreler; bir gelişimsel ve pedagojik çerçeve tarafından yönlendirir ve modelden bağımsız ile gizliliği koruyacak biçimde tutar. LLM destekli bir [[educational-robotics|sosyal robotla]] ortak yaratım görevinde çalışan 12–16 yaş grubundaki bir sınıf pilotunda, yönlendirilen prototip yalnızca istem metnine dayalı karşılaştırma grubundan daha fazla etkinlik, [[student-engagement|engagement]] katılım ve konu üzerinde kalmayı sağladı. Mimari nokta, güvenliğin bir sistemin *çevresine* eklenebileceği ve dahili erişim gerektirmediğidir — katmanlı güvenlik raylarını [[k-12|K-12]] ortamlarında konuşlandırılabilir kılan şey budur.

### 5. Adalet için güvenlik raylarının denetimi

Güvenlik rayları kendileri tarafsız değildir: [[paternalistic-filter-llm-history-education|the Paternalistic Filter]] Paternalistik Filtre denetimi, reddetmelerin ve yumuşatılmış cevapların öğrenci kimliğine ve konu duyarlılığına göre biçimlendiğini, “korurken” bile epistemik adaletsizliği yeniden ürettiğini gösterir. Güvenli güvenlik rayları, farklı muamele açısından denetlenmelidir — [[governance|YZ yönetişimi]] yönetişim ve [[regulation|eğitimde YZ regülasyonu]] düzenleme bağlamında [[bias-mitigation|önyargı azaltma]] ve [[equity-in-ai-education|eşitlik]] için doğrudan bir gerekçe.

**Bir sınıflandırıcı güvenlik rayının eşiği bir politika kararıdır.** Toksisite eşiğini 0,3'ten 0,7'ye taşımak etiketli istek metinlerini %35,62'den %12,4'e düşürdü; bir dolandırıcılık dedektöründe 15 yanlış alarm ve 18 kaçırılmış dolandırıcılığı 2 ve 36 ile değiştirdi, hiçbir eşik ikisini birden ortadan kaldırmaz ve sağlamlık rakamı saldırısı olmadan pek bir şey ifade etmez ([[ai-security-literacy-k12-framework-2026|Yocam, Vaidyan ve Kalathas (2026)]]).

## Güvenlik Rayları ve Pedagojik Güvenlik

- **[[pedagogical-safety|pedagojik]]** *ilke/hedeftir* — YZ eğitim sistemlerinin öğrenenleri zarardan (içerik, önyargı, güvensiz tavsiye, manipülasyon) koruduğu.
- **Güvenlik rayları** *mekanizmalar/tekniklerdir* — bu hedefi uygulayan somut tasarım denetimleri (istem yazma, RAG, eğitim, kalite güvencesi, denetim).

İkisi yakından bağlıdır: neredeyse her güvenlik rayı tekniği, [[pedagogy|pedagogical]] pedagojik güvenliği elde etmenin bir yoludur ve pedagojik güvenlik neredeyse tamamen güvenlik rayları yoluyla sunulur. Güvenlik rayları bu nedenle en iyi, pedagojik güvenlik ilkesinin altındaki **tasarım ve mühendislik katmanı** olarak anlaşılır ve ayrıca eğitim için özelleşmeden önce genel YZ güvenliğinde (içerik denetimi, jailbreak direnci) kullanılan daha geniş terimdir.

**Otoritenin bir dağılımı olarak güvenlik rayları.** [[instructional-governance-design-computing-education-2026|Dickey (2026)]], güvenlik raylarını katı-izinverici bir doğru üzerindeki noktalar değil, pedagojik temellendirme, YZ öğretimsel otoritesi, insan hesap verebilirliği, [[agency|öğrenen özerkliği]], bağlam sınırları ve değerlendirme görünürlüğünden oluşan altı ayrılabilir boyuta ilişkin tahsisler olarak ele alır; böylece aynı modeli paylaşan araçlar otoriteyi çok farklı dağıtabilir. Kurs ölçeğinde sınır, yalnızca üretilen içeriği değil, talep alanını, yanıt alanını ve eğitimci görünürlüğünü kapsamalıdır.
**Güvenlik rayları öğrenenleri durdurmak yerine yönlendirebilir.** [[guardrails-ai-teaching-assistants-programming-2026|Eastwood ve ark. (2026)]], [[cs-education|giriş düzeyi bir programlama]] kursunda 132 öğrenciyi, pedagojik tarzı (Sokratik karşı doğrudan öğretim) ve bağlam farkındalığı değişen dört YZ öğretim asistanı arasında rastgele atadı. Öğrenciler tam bağlama sahip Sokratik asistanı en olumsuz değerlendirdi ve aynı koşul betimsel olarak en yüksek etkileşim stresini, en yüksek harici genel amaçlı LLM kullanım oranını ve tam kavrayışı gösteren görev sonrası açıklamaların en düşük payını gösterdi — çalışmanın istatistiksel olarak anlamlıdan ziyade betimsel olarak bildirdiği farklar. Sürtünme, yardım talebini ortadan kaldırmaz; o talebi kursun göremediği araçlara taşıyabilir, bu da kalibrasyonu yalnızca bir tasarım sorusu değil bir pedagojik güvenlik sorusu yapar.

## Tasarım İlkeleri

1. **Yalnızca toksisite için değil, eğitim için tasarlayın.** Tek turlu toksisite taramaları yerine çok turlu, [[discipline-specific-aied|subject-specific]] alana özgü [[benchmark|benchmarks]] kıyaslamaları ve haksız muamele denetimleriyle değerlendirin.
2. **Öğrenme işini koruyun.** Güvenlik rayları öğrencileri yalnızca güvende tutmakla kalmayıp çözüm üretmeye devam ettirmelidir — ipucu-ver-cevap-değil, düzeltici sürtünme ve [[cognitive-offloading|productive]] verimli yerine devre dışı bırakan çabayı sürdüren iskeleleme.
3. **Doğrulanmış içerikte temellendirin** RAG ve öğretmen tarafından yazılmış problem bilgisiyle.
4. **Reddetmeye karşılık uyumu tercih edin.** Kırılgan reddetme kurallarına güvenmek yerine eğitimde kılavuzluk ve iskelelemeyi ödüllendirin.
5. **İnsan denetimi şart koşun.** Konuşlandırmadan önce süreçte öğretmen kalite güvencesi ve farklı muamele için süregelen denetim.

- **Gömülü kurallarla prosedürel özel dersi güvenlik rayı altına almak.** [[rule-integrated-llm-tutoring-primary-math-2026|Looi, Liu ve Sun (2026)]], bu ilkeleri bir [[llm|büyük dil modelleri]] matematik özel ders aracı için somut, denetlenebilir bir güvenlik rayı kümesi olarak örneklendirir: özel ders aracının asla temelsiz bir epistemik bağlılık girmemesini sağlayan belirsizlik korumalı bir **sayısal doğruluk kapısı**, bilişsel yük yönetimi için özlülük ve mikro-adım ilerlemesini uygulayan **çıktı kısıtları**, mantık-önce ilkesini kurumsallaştırarak hesaplama özerkliğini öğrenciye geri veren bir **spoiler önleyici sınır** ve özgün tamamlanma ile erken sonlandırma arasındaki ayrımı kodlayan bir **veda kapısı**. Bu kurallar, 40 öğrencili bir sınıf pilotunda doğrulanmış, yeniden üretilebilir istem mimarisi kuralları olarak birleştirildi — [[pedagogical-safety|safety]] güvenlik ilkelerini denetlenebilir, tekrarlanabilir güvenlik raylarına çevirmenin bir modeli.

## Uygulama için çıkarımlar

**Eğitimciler için**

- Bir özel ders aracı, oturum içi performansıyla değil öğrenenlerin desteksiz olarak ne yapabildiğiyle değerlendirilmelidir. Saha [[rct|RKÇ]]’sinde korumasız bir GPT-4 özel ders aracı uygulama doğruluğunu **%48** daha yüksek bırakırken öğrencilere sonraki gözetimsiz sınavda **%17** kaybettirdi ve “ipucu-ver-cevap-değil” sürümü bu kaybı ortadan kaldırdı. Araç ortadayken üretilen her sınıf içi sinyal, şişirilmiş olan sinyaldir.
- Araç değiştirilemediğinde, onsuz neyin değerlendirildiği değiştirilmelidir. Desteksiz ölçüm, güvenlik rayı sorusunu görünür kılan şeydir.
- "Nezaket", bir başarısızlık kipine sahip tasarım parametresi olarak ele alınmalıdır: hiç itiraz etmeyen veya düzeltmeyen bir özel ders aracı öğrencileri tatmin ederken öğrenmenin ihtiyaç duyduğu düzeltici [[feedback|geri bildirimi]] ortadan kaldırabilir.

**Geliştiriciler için**

- Güvenlik rayı, kararlı bir öğrencinin konuşarak aşabileceği bir istek metni talimatına değil, etkileşim yoluna inşa edilmelidir. İpucu-ver-cevap-değil örüntüsü ampirik olarak desteklenen varsayılandır.
- Eşiklerin optimizasyon değil politika kararları olduğu kabul edilmelidir. Toksisite eşiğini 0,3'ten 0,7'ye taşımak etiketli istek metinlerini **%35,62**'den **%12,4**'e düşürdü; bir dolandırıcılık dedektöründe ise **15 yanlış alarm ve 18 kaçırılmış dolandırıcılığı 2 ve 36** ile değiştirdi. Hiçbir eşik bu ödünleşimi ortadan kaldırmaz, bu nedenle seçim bir sabite gömülmek yerine kuruma açılmalıdır.
- Sessiz başarısızlık için tasarım yapılmalıdır. Buradaki zararlı başarısızlıklar toksik çıktılar değil, doğru yanıt verip öğrenmeyi aşındıran ya da eşit biçimde reddedip eşitsizliği derinleştiren özel ders araçlarıdır.

**Araştırmacılar ve denetçiler için**

- Güvenlik rayı değerlendirmeleri desteksiz sonuçlara karşı raporlanmalıdır; oturum içinde tutan ancak öğrenmeyi düz bırakan bir güvenlik rayı, uygulama sayılarının yanlış temsil edeceği kısmi bir başarıdır.
- Reddetme ve destek örüntüleri adalet açısından denetlenmelidir, çünkü eşit uygulanan bir güvenlik rayı yine de yararı eşitsiz dağıtabilir.
- Herhangi bir güvenlik iddiasının yanında kullanılan sınıflandırıcı eşiği raporlanmalıdır, çünkü bildirilen zarar oranı eşikler arasında karşılaştırılabilir değildir.

## Yaygın yanlış anlamalar

**"Güvenlik rayı, bir modele eklenen bir filtredir."** Güvenlik rayları istek metni tasarımı, bilgi temellendirmesi, ödül şekillendirme, konuşlandırma kalite güvencesi ve süregelen denetimi kapsayan katmanlı bir denetim kümesidir ve katmanlar birbirinin yerine geçmez. İçerik filtresi çıktının üzerinde durur; "ipucu-ver-cevap-değil" örüntüsü istek metninin içinde durur ve sistemin en başta ne yapmaya istekli olduğunu biçimlendirir. Saha RCT'sinde güvenlik raylı sürüm, korumasız sürümün yarattığı [[ai-misuse-learning-harm|öğrenme zararını]] ortadan kaldırdı; bu, filtrenin değil etkileşim tasarımının bir özelliğidir.

**"Model zararlı içerik üretmiyorsa sistem öğrenenler için güvenlidir."** Zarar çoğu zaman sessizdir. En zararlı özel ders başarısızlıkları toksik çıktılar değil, doğru yanıt verip öğrenmeyi aşındıran ya da eşit biçimde reddedip eşitsizliği derinleştiren araçlardır; bunlar bir toksisite taramasının yapısal olarak göremediği başarısızlıklardır, çünkü içlerinde saldırgan hiçbir şey yoktur. İçerik denetimini geçmek gerekli bir koşuldur ve yeterliymiş gibi raporlanır.

**"Güvenlik rayı eşikleri ayarlanacak mühendislik seçimleridir."** Bir eşik, dağılımsal maliyeti olan bir politika kararıdır. Toksisite eşiğini 0,3'ten 0,7'ye taşımak etiketli istek metinlerini **%35,62**'den **%12,4**'e düşürdü; bir dolandırıcılık dedektöründe ise **15 yanlış alarm ve 18 kaçırılmış dolandırıcılığı 2 ve 36** ile değiştirdi. Hiçbir eşik ödünleşimi ortadan kaldırmaz; yalnızca kurumun hangi hatayı tercih ettiğine karar verir ve bu karar bir varsayılan sabite değil kuruma aittir.

**"Adalet denetimi, güvenlik rayı yeterliliğinden ayrı bir konudur."** Reddetme ve destek örüntüleri eşit uygulandığında bile yararı eşitsiz dağıtır ve ortalama bir zarar oranı hangi öğrencilerin bu zararı üstlendiğini gizler. Denetim, güvenlik rayı şartnamesinin bir parçası olmalıdır; sonradan sipariş edilen bir çalışma değil.
