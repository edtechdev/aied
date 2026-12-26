---
connected_resources: [vibes-diy]
title: "Yapılandırmacılık"
created: "2026-10-14T21:45:00-04:00"
updated: "2026-12-26T02:59:36-05:00"
type: concept
foundations: [learning-design]
pedagogy: [active-learning, collaborative-learning, experiential-learning, learning-theories, scaffolding, self-regulated-learning]
technology: [generative-ai]
confidence: high
translation_of: concepts/constructivist
source_updated: "2026-12-21T10:51:52-05:00"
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
connected_concepts: [community-of-inquiry, cognitive-psychology, active-learning, learning-by-teaching, scaffolding, self-regulated-learning, collaborative-learning, experiential-learning, project-based-learning, embodied-learning, learning-design, generative-ai, intelligent-tutoring, cognitive-offloading, agency, critical-thinking, ai-literacy, misconceptions, learning-theories, behaviorism, chemistry-education, theory-development-aied, productive-failure]
connected_articles: [lee-learner-question-types-ai-education-2026, mishra-control-vs-agency-history-2025, code-to-learn-genai-artifact-construction-2026, ai-writes-code-student-writes-model-2026, ai-vocational-education-training-review, generative-refusal-ai-tools-for-thought, genai-mindtool-generative-learning, ai-agents-constructive-conflict-design-education-2026, hingle-collaborative-ai-literacy-2025, ai-internal-feedback-evaluative-judgments, icap-cognitive-engagement-llm-agents, conversational-ai-tutors-framework, embodied-inquiry-ai-facilitator-physics-2026, beyond-detection-authentic-assessment-ai-2025, teacher-ai-teaming-five-levels, learning-with-machines-toward-a-theory-of-epistemic-co-agency, ojeda-ramirez-community-based-ai-learning, vargas-ai-catalyst-situated-learning-2026, niari-ai-pedagogical-mediator-collaborative-learning, educational-robotics-pathways-2026, cogevolution-student-cognitive-evolution-agent-2026, synthetic-position-self-authorship-2026, stromberg-generative-ai-learning-penalty-secondary-2026, levin-new-constructionism-papert-peirce-2026, lee-living-generative-considering-constructionist-learning-2026]
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> **Yapılandırmacılık** — bilginin bir öğretmenden ya da sistemden pasif biçimde alınmak yerine, deneyim, [[reflection|yansıtma]] ve etkileşim yoluyla öğrenen tarafından etkin olarak inşa edildiğini ileri süren [[learning-theories|öğrenme kuramı]]. [[ai-education|Eğitimde yapay zeka]] alanında yapılandırmacılık, yapay zeka araçlarının [[learners|öğrenenlerin]] kendi bilgi inşasını — istek metni yazma ([[prompt-engineering|prompting]]), sorgulama ve [[scaffolding|i̇skeleleme]] — desteklemesi gerektiği tasarım bağlılığının altında yatar; bunun yerine onlar adına [[cognitive-offloading|bilişsel işi]] üstlenmesi gerektiği değil.([[ai-vocational-education-training-review|Deutscher, 2026]])([[genai-mindtool-generative-learning|Dabbagh and Fake, 2026]])

## Üzerinde Düşünülebilecek Sorular

- Bir şeyi derste “öğrenmiş” olup sonra onu aslında açıklayamadığınızı ya da kullanamadığınızı fark ettiğiniz oldu mu? Eksik olan neydi — ve bu, gerçek anlayışın nasıl oluştuğu hakkında size ne söylüyor?
- Yapılandırmacılık, bilginin inşa edildiğini, aktarılmadığını ileri sürer. Bu doğruysa, bir YZ öğretmeni basitçe doğru yanıtı sağladığında ne olur?
- “Adı yapılandırmacı, uygulaması [[behaviorism|davranışçılık]]” ifadesi, [[active-learning|etkin öğrenmeyi]] desteklediğini iddia eden ama aslında alıştırma–tekrar işleten yapay zeka araçlarını betimler. Bu uçurumu gördünüz mü? Değerlendirdiğiniz bir araçta bunu nasıl tespit ederdiniz?
- Papert’in yapıcılığı, paylaşılabilir yapıtlar inşa ederek en güçlü biçimde öğrendiğimizi söyler. Yapay zeka çağında bir çerçeve bunu şöyle ifade eder: “YZ kodu yazar, ama modeli öğrenci yazar.” Yapay zeka mekanikayı üstlendiğinde öğrenci aslında ne inşa ediyor?
- Bazı yapay zeka araçları “üretken ret” uygular — yanıt vermeyi reddedip onun yerine soru sorarlar. Kasıtlı olarak yardımı geri tutmanın, sağlamaktan pedagojik açıdan daha değerli olduğu durumlar hangileri olabilir?
- Bilgi inşa ediliyorsa, YZ okuryazarlığı yapay zeka hakkında konferans dinleyerek öğrenilmez — yapay zekayı kullanarak, eleştirerek ve onunla inşa ederek öğrenilir. Bu, YZ okuryazarlığının size ya da öğrencilerinize nasıl öğretilmesi gerektiği konusunda ne ima eder?

## Giriş

Yapılandırmacılık tek bir öğretiden çok bir kuram ailesidir, ancak çekirdek iddiası paylaşılan bir iddiadır: öğrenenler anlamı absorbe etmez, onu inşa eder. Bu görüşe göre anlayış, aktarılan olguların birikimi değil, deneyimin zihinsel modellere etkin organizasyonudur. Bunun, eğitimde yapay zekanın nasıl tasarlanması, değerlendirilmesi ve öğretilmesi gerektiği konusunda doğrudan sonuçları vardır ve sınıftaki [[generative-ai|üretken yapay zeka]]nın hem vaadini hem riskini açıklamaya yardımcı olur.

**[[mishra-control-vs-agency-history-2025|Mishra ve ark.]]**, Papert’in yapıcılığını (Logo, mikro dünyalar, hata ayıklama olarak öğrenme) Anderson’ın bilişsel öğretmenleriyle, AIED tarihinde yaratıcı etkenlik ile sistematik kontrolün rakip görüşleri olarak karşılaştırır.

## Çekirdek fikirler

- **Bilgi inşa edilir, aktarılmaz.** Öğrenenler dünyaya eylemle yanıt vererek, yeni bilgiyi [[prior-knowledge|önceki bilgi]]yle uzlaştırarak ve sonuçları üzerine yansıtarak anlayış inşa eder. Basitçe doğru yanıtları veren bir YZ öğretmeni, kalıcı anlayışı üreten yapılandırmacı etkinliği atlar.([[generative-refusal-ai-tools-for-thought|Kang, 2026]])
- **Önceki bilgi yeni öğrenmeyi şekillendirir.** Yeni fikirler öğrenenin mevcut zihinsel modelleri aracılığıyla yorumlanır; bu nedenle öğretim, öğrenenlerin çoktan bildiklerini ortaya çıkarmalı ve üzerine inşa etmelidir — [[misconceptions|YZ hakkında yanlış kanılar]] ile ve öğrene göre uyum sağlayan YZ öğretmenleriyle doğrudan ilgili bir ilke.
- **Sosyal etkileşim inşayı destekler.** Önemli bir akım — sosyal yapılandırmacılık — anlamın diyalog, işbirliği ve kültürel olarak [[situated-learning|durumsallaştırılmış]] etkinlik yoluyla birlikte inşa edildiğini savunur. Bu durum yapılandırmacılığı [[collaborative-learning|i̇şbirlikçi öğrenme]] ile ve yapay zekanın dikte etmek yerine istemlerle yönlendirdiği [[socratic-method|sokratik yöntem]] yaklaşımlarıyla bağlar.([[ai-agents-constructive-conflict-design-education-2026|Han and Martelaro, 2026]])
- **İnşa etkinlikte görünür olur.** Öğrenenler anlayışlarını üreterek, açıklayarak ve meydana getirerek ortaya koyar (ve pekiştirir) — bu, [[icap-framework|ICAP çerçevesi]]nin “yapılandırmacı” ve “etkileşimli” [[student-engagement|etkileşimi]] “etkin” ve “pasif” kiplerin üzerine yerleştirmesinin nedenidir.([[hingle-collaborative-ai-literacy-2025|Hingle and Johri, 2025]])([[icap-cognitive-engagement-llm-agents|Do, 2026]])
Kuram üzerindeki bir sınır, yapılandırmacılığın insan merkezli epistemik etkenliği öngörüyor olmasıdır; bu durum akıl yürütmeyi taklit eden ve anlamı birlikte inşa eden bir yapay zekayı açıklamakta yetersiz kalır. Öne sürülen tamamlayıcı öğe, öğrencilerin YZ çıktısını itiraz edilebilir saydığı ve neyin bilgi olarak kabul edileceğine ilişkin epistemik egemenliği elinde tuttuğu epistemik ortak etkenliktir ([[learning-with-machines-toward-a-theory-of-epistemic-co-agency|Samuel (2026)]]).

## Yapıcılık

**Yapıcılık (constructionism)**, yapılandırmacılığın Seymour Papert ile özdeşleşen dalıdır ve özgün bir iddia ekler: öğrenme en güçlü biçimde öğrenenler *dışa dönük, paylaşılabilir yapıtlar* inşa ettiğinde gerçekleşir — tasarladıkları, yaptıkları ve hata ayıkladıkları fiziksel ya da dijital nesneler. Piagetçi yapılandırmacılık bilginin içsel zihinsel inşasına odaklanırken, yapıcılık bu inşanın somut bir şey yapmak yoluyla en iyi desteklendiğini ve görünür kılındığını savunur (Harel & Papert, 1991). [[history-of-aied|AIED tarihinde]] yapıcılık, alanın merkezi kontrol–etkenlik geriliminde Anderson’ın yapılandırılmış bilişsel öğretmenlerine karşı “etkenlik” kutbu olarak durur.

- **Logo ve mikro dünyalar.** Papert, ikonik “kaplumbağa” ile birlikte Logo’yu (1967) birlikte geliştirdi — çocukların görünür bir ajanı yöneterek ve hata ayıklayarak geometriyi ve diğer güçlü fikirleri keşfettiği bir programlama mikro dünyası. Hata ayıklama, başarısızlık değil, öğrenmenin doğal ve değerli bir parçası olarak yeniden çerçevelenir.([[mishra-control-vs-agency-history-2025|Mishra, 2025]])
- **Öğretim yerine inşa.** Yapıcılık, [[teacher-role|öğretmenlik]] yapılandırılmış bilişsel öğretmenlere karşı, anlayışyı projeler ve deneyler yoluyla inşa eden [[agentic-ai|özerk ajanlar]] olarak konumlandırır.
- **Modern [[edtech-platform|edtech]] alanındaki soy hattı.** Logo’nun yaratıcı, elle yapılan inşaya verdiği önem [[game-based-learning|oyun temelli öğrenme]], [[project-based-learning|proje temelli öğrenme]], [[educational-robotics|robotik]] (LEGO Mindstorms, [[cs-education|Scratch]], programlanabilir tuğlalar) ve daha geniş yapıcı hareketin temelini oluşturur.
- **Yapay zekada yapılandırmacı miras.** Yapıcılık, yapay zeka araçlarının yanıt veren öğretmenler yerine **inşa edilecek malzemeler** olarak hizmet etmesi gerektiğini ima eder — öğrenenin yönlendirdiği düşünme araçları ve yaratıcı ortak yapıcılar. Bu, üretken yapay zeka [[genai-mindtool-generative-learning|mindtool]] çerçevesinin ve öğrenme süreci üzerinde [[agency|öğrenen etkenliğini]] koruyan tasarım bağlılıklarının doğrudan atasıdır.([[educational-robotics-pathways-2026|McLaughlin, 2026]])
- Yapıcılık, aynı zamanda yapma sürecine katılan üretken sistemleri açıklamak üzere de genişletiliyor. [[lee-living-generative-considering-constructionist-learning-2026|Lee ve Budwig (2026)]], eğitim araştırmasının üretken YZ'yi statik bir araç olarak ele aldığını, oysa sosyoteknik ekolojiler içinde ortak-yapıcı bir varlık olarak anlaşılmasının daha doğru olduğunu savunur. Yapıcılık ve Kartezyen sonrası üst kuramdan yararlanarak, öğrenme, etkenlik ve kimliğin etkileşim yoluyla ortaya çıktığı süreç-ilişkisel bir açıklama önerir ve bedenlenmiş ile tasarım temelli araştırmayı önerir; mini derleme yeni veri bildirmez.
- **Üretken YZ döneminde yapıcılık: kod değil, model yazmayla öğrenmek.** Kod üreten yapay zekanın gelişi yapıcılığı zayıflatmak yerine bir tasarım yanıtı olarak *yeniden canlandırmıştır*. Gousopoulos’un **Üretken YZ ile Öğrenmek İçin Kodlama (Code-to-Learn with Generative AI — CtL-GenAI)** çerçevesi, yapay zeka ile yazılım inşa eden [[secondary-education|ortaöğretim]] son sınıf öğrencileri için yapıcılığı, [[cognitive-load-theory|bilişsel yük kuramını]], [[self-regulated-learning|öz düzenlemeli öğrenme]], [[icap-framework|ICAP]] etkileşim modelini, [[productive-failure|verimli başarısızlığı]] ve [[sociocultural-learning|sosyokültürel]] iskelelemeyi bütünleştirir. Çerçevenin örgütleyici iddiası — **“YZ kodu yazar, ama modeli öğrenci yazar”** — inşa hedefini yeniden çerçeveler: üretken YZ kod yazmanın sözdizimsel işini üstlendiğinde, öğrenenin inşası kodun ifade ettiği *kavramsal modeli* kurmaya ve hata ayıklamaya kayar. CtL-GenAI, model yazarlığını dört yüzeyi ve gözlemlenebilir göstergeler taşıyan sıralı düzeyleri olan bir yapı olarak tanımlar ve bu tür öğrenmenin gerçekten meydana gelip gelmediğini sınamak için kısmi kredi veren, yanlışlanabilir bir ölçüm modeli biçimselleştirir.([[code-to-learn-genai-artifact-construction-2026|Gousopoulos, 2026]])([[ai-writes-code-student-writes-model-2026|Gousopoulos, 2026]]) Bu, yapıcılığın klasik “paylaşılabilir bir şey yap ve hata ayıkla” ilkesinin, öğrencinin yaptığı ve üzerinde yansıttığı yapıtın salt kaynak kodu değil, görünür kılınmış bir zihinsel model olması biçiminde güncellenmiş hâlidir — ve iddianın ampirik olarak sınanabilir olması için kuramı açık bir ölçüm programına bağlar.

Yapıcılık böylece hem bir öğrenme kuramı hem bir eleştiridir: eğitimin amacının mevcut bilgi yapılarını yeniden üretmek değil, öğrenenleri onları inşa etmek ve dönüştürmek için güçlendirmek olduğunu savunur — bu durum, eğitimde yapay zekanın yerleşik hiyerarşileri pekiştirdiği mi yoksa onlara meydan okuduğu mu sorusuna ilişkin açık sonuçları olan bir duruştur.

Levin, Semenov ve Gorsky (2026), üretken yapay zekayı hesaplamanın dizinsel bir kipi olarak ele alan ve öğrenmenin merkezine gezinme, yapıtlar ve konuşma geçmişini yerleştiren bir Yeni Yapıcılık önerir; çerçeve kuramsaldır ve araç yapıtı üretebildiğinde yapıcılık tasarımının nasıl yanıt vermesi gerektiğini sorar ([[levin-new-constructionism-papert-peirce-2026|Levin ve ark., 2026]]).

## Yapılandırmacılık ve eğitimde yapay zeka

### Yapılandırmacı öğrenme için yapay zeka

İyi tasarlanmış yapay zeka inşayı ölçekte mümkün kılabilir. [[intelligent-tutoring|Akıllı özel öğretim]] ve [[intelligent-tutoring|YZ Öğretmenlik]] sistemleri problem ortaya koyabilir ve yanıtları vermek yerine [[help-seeking|yardım arama]] yönlendirebilir; [[simulation|Simülasyon]] ve [[game-based-learning|oyun temelli öğrenme]] ortamları öğrenenlerin zihinsel model kurup sınamasına izin verir; ve yapay zeka destekli [[project-based-learning|proje temelli öğrenme]] ile [[experiential-learning|deneyimsel öğrenme]] etkinlikleri öğrenenlere özgün inşa görevleri sunar. Merkezi tasarım örüntüsü tamamlama değil, **[[scaffolding|i̇skeleleme]]** — yetkinlik arttıkça azalan, kalibre edilmiş destektir.([[conversational-ai-tutors-framework]])([[embodied-inquiry-ai-facilitator-physics-2026|Tufino and Damiani, 2026]])

*Öğrenenlerin sorduğu soruları* sınıflandırmak, inşanın gerçekleştiğini görmenin ve buna göre hareket etmenin bir yoludur. [[lee-learner-question-types-ai-education-2026|Lee, Atif & Kang (2026)]], 12 dersteki 11 bilişim teknolojileri öğrencisinden alınan 434 özgün öğrenci sorusunu bilgi aktaran, kolaylaştırıcı ve birlikte öğrenen olmak üzere üç yapılandırmacı öğretimsel role ayırır ve bunları tanımak üzere dört dönüştürücü modeli eğitir. DeBERTa, bilgi aktaran türünden olgusal soruları %96,67 kesinlikle sınıflandırırken kolaylaştırıcı soruları yalnızca %78,79 oranında sınıflandırdı ve her model yüksek düzeydeki iki rolü en sık karıştırdı: diyalojik, keşfedici sorgulamayı tespit etmek, bilgi arayan türünden soruları tespit etmekten çok daha zordur. Sınıflandırma soruları sıradan girdiler değil, epistemik etkileşimin tanısal kanıtı olarak ele aldığı için, belirgin biçimde yapılandırmacı bir tasarım hamlesini destekler — bir öğrenci yalnızca olgusal sorular sormaya devam ettiğinde, sistem, öğrencinin sorusunun ima ettiği derinlikte yanıt vermek yerine [[metacognition|metabiliş]] ve eleştirel sorgulamayı geliştiren yansıtıcı, keşfedici sorgulamayı teşvik edebilir.

### “Adı yapılandırmacı, uygulaması davranışçı” riski

Ampirik çalışmalar yinelenen biçimde, ileri sürülen yapılandırmacı hedefler ile gerçek yapay zeka uygulamaları arasında bir uçurum bulur. Örneğin mesleki ve teknik eğitimde yapay zeka üzerine yapılmış bir [[meta-analysis-systematic-review|sistematik derleme]], yapılandırmacı kuramların mesleki eğitim söyleminde ileri sürüldüğünü, **uygulamada ise davranışçı alıştırma–tekrar tasarımlarının baskın olduğunu** bulmuş ve yapay zekayı insan öğretimini çoğaltmak için kullanmanın eğitsel bir “Turing Tuzağı” olduğuna dair uyarıda bulunmuştur.([[ai-vocational-education-training-review|Deutscher, 2026]])

Bu örüntü alan boyunca genelleşir:

- Üretken yapay zeka öğrenciler adına yazıyı, akıl yürütmeyi ya da kodu tamamladığında, öğrenci görevin inşa etmek üzere tasarlandığı yapılandırmacı düşünce sürecini kaybeder — [[cognitive-offloading|bilişsel yükü dışarı aktarma]] ile [[cognitive-offloading|Aşırı Bağımlılık]] merkezinde olan kaygı.([[generative-refusal-ai-tools-for-thought|Kang, 2026]])

- Kayıp artık ölçülebilirdir ve araçtan çok işin peşinden gider. 26.811 Çinli ortaöğretim öğrencisinde üretken YZ ev ödevi puanlarını %18 artırıp tamamlama süresini %30 kısalttı, ancak altı ay içinde [[summative-assessment|kapalı kitap sınav]] puanları %20 düştü. Düşüş, tamamlama süreleri ev ödevi dışsallaştırmasına işaret eden yaklaşık %81’lik kullanıcı kesiminde yoğunlaştı; ev ödevi süresini kullanmayanlarla karşılaştırılabilir tutan kullanıcılar ise aynı verimlilikle öğrendi ([[stromberg-generative-ai-learning-penalty-secondary-2026|Strömberg, Lei ve Wu (2026)*]]). Öğrenmeyi yordayan değişken YZ kullanımı değil, öğrenenin inşayı hâlâ kendisinin yapıp yapmadığıydı.

- Uyarlanabilir geri bildirim ve verimliliği öne çıkaran yapay zeka uygulamaları, yapılandırmacılığın ima ettiği öğrenen etkenliği, eleştirel yansıtma ve özerk karar hedeflerine sıklıkla yetersiz hizmet eder.([[ai-vocational-education-training-review|Deutscher, 2026]])

### İsim tuzağı: üretken yapay zeka çıktısı üretken öğrenme değildir

Alanda yinelenen bir karışıklık bir ad çatışmasından kaynaklanır. **Üretken yapay zeka**, metin, görüntü ya da kod üreten modeller olmak üzere bir *teknoloji* sınıfının adıdır. **Üretken öğrenme** (Wittrock’un üretken öğrenme kuramı), yeni bilgi ile önceki bilgi arasında bağlantılar kurarak, özetleme, eşleme, çizim, kendini sınama ve kendini açıklama gibi stratejiler aracılığıyla etkin biçimde anlam oluşturan öğrenci tarafından — bir *öğrenci etkinliğinin* adıdır. Bunlar aynı şey değildir ve ikisini birbirine karıştırmanın gerçek [[pedagogy|pedagojik]] sonuçları vardır: yapay zekanın öğrenci için bir özet ya da harita *üretmesi*, öğrencinin üretken öğrenme eylemini *gerçekleştirmesinin* tersidir. [[genai-mindtool-generative-learning|Dabbagh & Fake (2026)]] bu ayrımın üzerine doğrudan inşa eder ve üretken YZ mindtoolunun yalnızca *öğrenen* yapılandırmacı etkinliği yönlendirdiğinde üretken öğrenmeyi desteklediğini savunur — YZ yardımıyla bir zihin haritası oluşturmak üretken öğrenmedir; haritayı yapay zekanın bütün olarak üretmesi ise çıktı ne kadar akıcı ya da doğru olursa olsun üretken öğrenme değildir.

Belirleyici soru **anlamı kim oluşturuyor** sorusudur:
- Öğrenci bir açıklama mı inşa ediyor, yoksa yalnızca bir tanesini mi alıyor?
- Yapay zeka, öğrenenin fikirleri bağlamasını mı teşvik ediyor, yoksa bağlantıları onun adına mı sağlıyor?
- Yapıt (özet, harita, kod, model) öğrencinin inşasının *ürünü* mü, yoksa onun *yerine geçen bir şey* mi?

Bu, [[icap-framework|ICAP]] hiyerarşisini yansıtır — yapılandırmacı ve etkileşimli etkileşim, etkin ve pasif olanın üzerindedir — ancak onu keskinleştirir: bir araç, öğrenci *pasif* ya da *etkin* kipte otururken görünür biçimde “yapılandırmacı görünümlü” çıktı üretebilir. Bir üretken YZ aracını üretken öğrenme açısından değerlendirmek, bu nedenle üretken çıktının var olup olmadığına değil, yapılandırmacı çabanın gerçekte nerede gerçekleştiğini incelemek demektir. Bu, üretim özelinde uygulanmış aynı “adı yapılandırmacı / uygulaması davranışçı” tuzağıdır: [[ai-writes-code-student-writes-model-2026|model yazarlığı]] (YZ kodu yazar, öğrenci modeli yazar) bunun somut bir çözümüdür — öğrenen, yapay zeka yüzeysel yapıtı sağladığında bile *kavramsal modeli* inşa eder.

### Yapılandırmacılığa dayalı tasarım yanıtları

- **Üretken Ret** — üretilmiş metni stratejik biçimde geri tutup onun yerine soru soran, böylece kullanıcıya [[desirable-difficulties|bilişsel sürtünme]] döndüren yapay zeka araçları; çünkü ifade etme emeğinin kendisi anlayışı inşa eder.([[generative-refusal-ai-tools-for-thought|Kang, 2026]])
- **Yanıt makineleri yerine düşünme araçları** — aracın öğrenenin yerine geçtiği değil, öğrenenin aracı yönlendirdiği bir [[genai-mindtool-generative-learning|Dabbagh and Fake (2026)]] olarak üretken YZ kullanmak.([[genai-mindtool-generative-learning|Dabbagh and Fake, 2026]])
- **Yapılandırmacı çatışma** — Sokratik öğretmenlik geleneğinde, öğrenenin tasarımını ya da akıl yürütmesini sorgulayan, yeniden değerlendirmeyi ve alternatiflerin daha derin inşasını teşvik eden karşıt yapay zeka ajanları.([[ai-agents-constructive-conflict-design-education-2026|Han and Martelaro, 2026]])

- **Benzetilmiş karşıtlık karşıtlık değildir.** Talep üzerine seslendirilebilen ama asla direnmeyen bir karşı konum, diyaloğu güçlü kılan şeyi geri tutarken onun koreografisini prova eder: gövdeleşmesi, çıkarı ve sonuca maruz kalması yoktur; bu yüzden insan bir öteki gibi onarıma giden bir yol sunmaz ([[synthetic-position-self-authorship-2026|Du ve ark. (2026)]]).
- **Karşılaştırma yoluyla içsel geri bildirim** — öğrencilerin kendi çalışmalarını yapay zeka tarafından üretilmiş [[rubrics|örneklemlerle]] karşılaştırması; çünkü karşılaştırma eyleminin kendisi öğrenme üretir.([[ai-internal-feedback-evaluative-judgments|Chen and To, 2026]])
- **Soru türüne duyarlı isteme** — öğrenci sorularını yapılandırmacı rollere sınıflandırarak sistemin bilgi arama yerine keşfedici, diyalojik sorgulamaya doğru kasıtlı biçimde yükseltebilmesi; çünkü kolaylaştırıcı ve birlikte öğrenen niyeti otomatik sınıflandırıcılar için karıştırılabilir kalır. Bu tasarım, sınıflandırma [[feedback|geri bildirim]] ya da [[scaffolding|i̇skeleleme]] yönlendirmeden önce onu bir insanın doğrulamaya devam etmesini sağlar.([[lee-learner-question-types-ai-education-2026|Lee, 2026]])
- **Değerlendirme standardı olarak topluluk** — öğrenciler yapay zekayı bir tasarım kaynağı olarak kullanarak toplulukları için gerçek bir şey tasarlar; topluluk bilgisi ve topluluk uygulayıcıları ise sonucu yargılayan standart olur ve eleştirel etkileşimin gerektirdiği yerde sınırlama, ret ya da stratejik kullanmama alanı bırakır.([[ojeda-ramirez-community-based-ai-learning|Ojeda-Ramirez, Gyles & Peppler (2026)]])

## Yapılandırmacılık ve “yapay zeka hakkında eğitim”

Yapılandırmacılık, YZ okuryazarlığının kendisinin nasıl öğretildiğini de şekillendirir. Bilgi inşa ediliyorsa, YZ okuryazarlığı modeller hakkında ders vererek değil, yapay zekayı etkin biçimde kullanarak, eleştirerek ve onunla inşa ederek edinilir — yapıtlar üreterek, çıktıları sorgulayarak ve etkileşim üzerine yansıtarak.([[hingle-collaborative-ai-literacy-2025|Hingle and Johri, 2025]]) Bu durum [[ai-literacy|YZ okuryazarlığı]] salt bilgi gövdesi değil, etkin ve katılımcı bir yetkinlik olarak konumlandırır ve yapılandırmacılığı [[critical-thinking|eleştirel düşünme]] ile ve öğrenenlerin yapay zeka karşısındaki karşılaşmalarında [[agency|öğrenen etkenliği]] ile bağlar.

## Uygulama için çıkarımlar

1. **Yapılandırmacı etkinliği koruyun.** Yapay zeka, öğrenenin kendi düşünmesini iskelemelidir — istem yapmalı, soru sormalı ve desteklemelidir — onu onun adına gerçekleştirmemelidir. Tasarımcılar aracın öğrenenin yapılandırmacı çabasını artırıp artırmadığını yoksa onun yerine mi geçtiğini sormalıdır.([[generative-refusal-ai-tools-for-thought|Kang, 2026]])
2. **[[icap-framework|ICAP]] mercezini kullanın.** ICAP, etkileşimi yapılandırmacı, etkileşimli, etkin ve pasif kiplere ayırır — yapay zeka etkileşimlerinin pasif tüketim yerine gerçekten yapılandırmacı ve etkileşimli kipleri mi çağrıştırdığını değerlendirmek için kullanın. Tasarımcılar, öğrenme hedefinin gerekli gördüğü yerlerde daha derin (yapılandırmacı ve etkileşimli) kipleri tercih etmelidir.([[hingle-collaborative-ai-literacy-2025|Hingle and Johri, 2025]])
3. **Kuram ve uygulamayı hizalayın.** Araştırmacılar, yapay zekanın “işe yarayıp yaramadığına” değil, bir öğrenme kuramını *nasıl* somutlaştırdığına bakmalı ve “adı yapılandırmacı, uygulaması davranışçı” uçurumunu denetlemelidir.([[ai-vocational-education-training-review|Deutscher, 2026]])
4. **Öğrenen etkenliğini ve aktarımı inceleyin.** Yapılandırmacı bağlılıklar, yalnızca yakın dönem sınav kazanımlarını değil, öğrenenlerin inşa ettikleri anlayışı [[transfer-of-learning|aktarıp aktaramadıklarını]] ve bağımsız olarak uygulayıp uygulayamadıklarını da değerlendirmeyi gerektirir.([[research-methods-aied|AIED’de araştırma yöntemleri]])

## Yaygın yanlış anlamalar

- **“Yapılandırmacı öğretimi sorulan sorulardan tespit edebilirsiniz.”** Bir DeBERTa sınıflandırıcısı **olgusal bilgi aktarıcı sorularını %96,67 kesinlikle, kolaylaştırıcı soruları ise yalnızca %78,79 kesinlikle** sınıflandırdı ve **her model iki üst düzey rolü karıştırdı**. En çok önem taşıyan yapı, otomatik tespitin en kötü ele aldığı yapıdır.
- **“Bir dersin yüzey özellikleri pedagojisini açığa çıkarır.”** Sınıflandırıcının başarısızlığı bir uygulama ayrıntısı değildir. Kolaylaştırıcı ve yapılandırmacı roller tam olarak zor vakalardır, çünkü öğretmenin öğrenenin düşüncesiyle ne yaptığıyla tanımlanırlar ve bu ilişki yalnızca soru metninden geri kazanılamaz.
- **“Yapılandırmacılık, öğretmenin açıklamaması demektir.”** Kuram, öğrenmeyi öğrenenin deneyimden inşasında konumlandırır; bu doğrudan öğretimle uyumludur. Onu anlatmanın yasaklanması olarak ele almak, hem kuramı hem de [[worked-examples|çözümlü örnekler]] üzerine kanıtı yanlış okur.
