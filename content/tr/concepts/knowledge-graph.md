---
title: Bilgi Grafiği
created: "2026-10-14T21:40:00-04:00"
updated: "2026-12-26T02:59:36-05:00"
type: concept
foundations: [ai-education, curriculum-design]
technology: [generative-ai, intelligent-tutoring, knowledge-tracing, learning-analytics, llm, student-modeling]
confidence: high
translation_of: concepts/knowledge-graph
source_updated: "2026-12-21T19:55:58-05:00"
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
connected_concepts: [adaptive-learning, knowledge-tracing, intelligent-tutoring, cognitive-diagnosis, student-modeling, learning-analytics, curriculum-design, learning-design, generative-ai, llm, rag, agentic-ai, ai-technologies, recommender-systems-and-learning-paths]
connected_articles: [incipit-axiom-grounded-scaffolding-literary-creation-2026, ontology-layered-hybrid-knowledge-model-personalized-elearning-2026, learnity-graphs-lifelong-learning-framework-2026, veriforge-narrative-drafting-scaffolding-2026, quantum-education-its, multimodal-knowledge-graph-educational-reasoning, coursegraph-cs-course-comparison-2026, proprl-prerequisite-relation-learning, knowledge-gap-detection-ai-tas, visual-query-tracer-declarative-logic-learning, fair-explainable-edu-recommendations, hybrid-cf-kg-recommendation-multimodal-teaching-2026, xie-hillm-cd-2026, graph-its-adaptive-algorithms-2026, cogevol-learning-environment-generation-2026, ai-multifactorial-virology-lab-teaching-2026, segarra-student-misalignment-chatbot-2026, ben-chaabene-neuro-symbolic-synergy-education-survey-2026]
connected_resources: [context-aideatext]

---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> **Bilgi grafiği** — [[ai-education|Eğitimde yapay zeka]] sistemlerinde alan bilgisini, öğrenci anlayışını ve öğrenme bağımlılıklarını modellemek için kullanılan, kavramları ve bunların ilişkilerini yapılandırılmış biçimde temsil eden bir yapı. Bilgi grafikleri, YZ sistemlerinin öğrencilerin ne bildiği, sırada neyi öğrenmesi gerektiği ve kavramların birbirleriyle nasıl ilişkili olduğu konusunda akıl yürütmesini olanaklı kılar.

## Değerlendirilmesi Gereken Sorular

- Bir bilgi grafiği yalnızca kavramları değil, onların ilişkilerini de — ön koşulları, benzerlikleri, hiyerarşiyi — yakalar. Kavramların nasıl ilişkili olduğunu bilmek, neden uyarlanabilir bir sistem için düz bir beceri listesinden daha yararlı olabilir?
- Sizin alanınızdaki ön koşul ilişkileri nasıldır? Öğrencilerin, grafiğin ortaya çıkaracağı temel bir kavramı kaçırdıkları için düzenli olarak zorlandığı bir konu düşünebilir misiniz?
- Bilgi grafikleri, bilgi boşluklarını — [[learners|öğrenenlerin]] temel kavramları kaçırdığı noktaları — tespit etmek için kullanılmasını tanımlar. Bu boşluğun yüzeye çıkarılması, bir YZ özel ders asistanının bundan sonra ne öğretmeye karar verdiğini nasıl değiştirebilir?
- Bilgi grafikleri elle oluşturulabilir ya da LLM’ler tarafından eğitim metinlerinden otomatik biçimde kurulabilir. Bir YZ’nin, özel ders asistanının üzerinde akıl yürüteceği kavram yapısını inşa etmesine izin vermenin riskleri nelerdir?
- Bilgi grafikleri, YZ ajanlarının üzerinde akıl yürüttüğü alan yapısını sağlıyorsa, grafiğin kendisi bir hata ya da yanlı bir ilişki içerdiğinde [[trust|güvene]] ve doğruluğa ne olur?
- Bir bilgi grafiği, ince ayarlı tanı ve kişiselleştirilmiş yolları olanaklı kılan yapısal iskelet olarak tanımlanır. Kendi [[teacher-role|öğretim]] veya tasarımınızda, dersinizin bilgi grafiğinin neyi yakalaması gerekir — ve neyi dışarıda bırakır?

## Giriş

Bilgi grafikleri, birçok akıllı eğitim sisteminin yapısal iskeletini oluşturur. Düz beceri veya kavram listelerinin aksine, bilgi grafikleri [[adaptive-learning|uyarlanabilir öğrenme]], [[knowledge-tracing|bilgi i̇zleme]] ve [[student-modeling|öğrenen modellemesi]] için hayati olan ön koşul ilişkilerini, benzerlikleri ve hiyerarşik düzeni yakalar.

## Bilgi grafikleri AIED’de nasıl kullanılır

Bilgi grafikleri, AIED [[research-methods-aied|araştırması]] boyunca yinelenen bir yapısal mekanizmadır ve birkaç ayrı rol üstlenir:

- **[[knowledge-tracing|bilgi i̇zleme]] modelleri**, ilgili beceriler arasında öğrenci yeterlilik tahminlerini yaymak için kavram grafiklerini kullanarak veri seyrek olduğunda tahmin doğruluğunu artırır.
- **[[student-modeling|öğrenen modellemesi]] sistemleri**, öğrenenlerin ne bildiğini anlamsal olarak anlamlı bir biçimde temsil etmek, böylece ince ayarlı tanıyı olanaklı kılmak için bilgi grafiklerinden yararlanır.
- **[[adaptive-learning|uyarlanabilir öğrenme]] platformları**, içeriği sıralamak ve [[personalized-learning|kişiselleştirilmiş öğrenme]] yolları önermek için ön koşul grafiklerini kullanır.
- **Graf üzerindeki algoritma seçimi sonuçları değiştirir.** G4L’de, Bayes bilgi yayılımı ile Evolving Knowledge Space Graph üzerinden yeterliliği yaymak ölçülen bilgide +%24 artış üretti (0,717 → 0,887), Knowledge Space Theory için +%5 ve Weighted Distance Dependent Induction için +%1’e karşılık ([[graph-its-adaptive-algorithms-2026|Csépányi-Fürjes ve Kovács, 2026]]).
- **[[cognitive-diagnosis|bilişsel tanılama]] çerçeveleri**, [[xie-hillm-cd-2026|HiLLM-CD]] gibi, eğitim metinlerinden LLM’ler kullanarak kavram ağaçları oluşturarak elle etiketlemeyi ortadan kaldırır.
- **Bilgi grafiğiyle güçlendirilmiş özel ders:** [[quantum-education-its|ITAS]], çok ajanlı bir özel ders sistemini yürütmek için kuantum kavramlarından oluşan bir bilgi grafiğini (açık ön koşul ilişkileriyle birlikte) kullanır ve sezgisel olmayan materyal için sonraki konuları seçmek üzere grafiği dolaşır.
- **Müfredat ve kurs modellemesi:** [[coursegraph-cs-course-comparison-2026|CourseGraph]], kurumlar arasındaki bilgisayar bilimi kurs yapılarını grafik temsilleri kullanarak karşılaştırır; [[learnity-graphs-lifelong-learning-framework-2026|Learnity grafikleri]] [[lifelong-learning|ömür boyu öğrenme]] yollarını modeller.
 Bir kurs grafiği öğretimin kendisini de temellendirebilir: bir viroloji laboratuvar modülünde asistan yalnızca bu grafikten yanıt verdi ve öğrencileri pratik kademeleri arasında yönlendirdi; yeniden tasarlanan sınıf değiştirilmemiş bir sınıfı geride bıraktı, ancak dört bileşenin hepsi birden geldi ([[ai-multifactorial-virology-lab-teaching-2026|Liu ve ark., 2026]]).
- **Ön koşul ilişkisi öğrenimi:** [[proprl-prerequisite-relation-learning|ProPrL]], kavramlar arasındaki [[recommender-systems-and-learning-paths|ön koşul ilişkilerini]] öğrenerek öğrenerek bilgi grafiklerinin kodladığı kenarları biçimselleştirir.
- **Öğrenilebilir önkoşul keşfi, uzman öncüllerinin yerini alır.** [[xu-graph-knowledge-tracing-survey-2026|Xu ve ark. (2026)]] tarafından yapılan bir derleme sentezi, grafik temelli izleyicilerin önkoşul yapısını eğitim sırasında yanıt verisinden öğrenerek uzman eliyle hazırlanmış öncüllerin yerini alabildiğini bulur. GKT uçtan uca öğrenilebilir bir komşuluk matrisi parametreleştirir, SKT-L eğitim sırasında önkoşulları öğrenir, PKT seyrek önkoşul grafiklerini geri kazanmak için L1 düzenlemesi uygular ve insan tarafından açıklanmış yapılara karşı F1 puanlarıyla değerlendirir, PSI-KT’nin varyasyonel Bayes çerçevesi ise temel modellerden daha iyi hizalanan yönlü önkoşul grafikleri çıkarır.
- **Bilgi boşluğu tespiti:** [[knowledge-gap-detection-ai-tas|Bilgi boşluğu tespiti]], öğrenenlerin temel kavramları kaçırdığı noktaları belirlemek için YZ öğretim asistanlarında grafik temelli akıl yürütmeyi kullanır.
- **Öğretmen yazımı grafikler soru–etkinlik uyumsuzluğunu işaretleyebilir.** Dördüncü sınıf bir mühendislik biriminde Segarra Montesinos ve Smits (2026), 61 öğrencinin sohbet robotu sorularını bilgi bileşenlerine eşledi ve bunları mevcut materyalin öğretmeyi amaçladığı bileşenlerle karşılaştırdı ([[segarra-student-misalignment-chatbot-2026|Segarra Montesinos & Smits, 2026]]). Grafik temelli dedektör, sorgu başına 0,035 saniyede 0,8583 F1 değerine ulaştı ve işaretli puanı, öğretmenin takibi için eksik ön koşulları ya da erken gelen ileri içeriği adlandırdı.
- **[[multimodal|çok kipli YZ]] ve açıklanabilir akıl yürütme:** [[multimodal-knowledge-graph-educational-reasoning|çok kipli bilgi grafikleri]] grafik yapısını içerik kipleri boyunca genişletir; [[fair-explainable-edu-recommendations|adil ve açıklanabilir öneriler]] bilgi grafiği yerleştirmelerini sıralı modellemeyle birleştirir (hibrit bir HKG-GRU çerçevesi).
- **Kaynak önerisi için öğretimsel olarak yapılandırılmış grafikler:** [[hybrid-cf-kg-recommendation-multimodal-teaching-2026|Liu, Sun ve Song (2026)]], her bir öğretim kaynağı varlığını dört öğretimsel boyuta ayırır (öğretim bağlamı, bilişsel düzey, teknolojik özellik, kültürel uyarlanabilirlik), bu boyutlar üzerinde kullanıcıya bağlı anlamsal benzerlik hesaplar ve bunu yetenek ve ilerleme duyarlı bir katsayıyla işbirlikçi süzme ile birleştirir — kaynakları tüketim kalemi olarak ele almak yerine [[pedagogy|pedagojik]] yapıyı yapıyı doğrudan öneri sinyaline kodlar.
- **Ontoloji temelli bilgi tabanları:** [[ontology-layered-hybrid-knowledge-model-personalized-elearning-2026|Ivanova (2026)]], tanım mantığına dayanan katmanlı, hibrit bir bilgi tabanı mimarisi önerir; klasik ITS tek-ontoloji modellerinin yerine **eşlenmiş ontoloji sistemlerini** koyar — yordamsal (kural tabanlı), olasılıksal/bulanık ve ML ile çıkarılan örtük bilgiyi ekler — ayrıca eğitim ontolojilerini tanımlamak, keşfetmek ve yeniden kullanmak için bir üst veri çerçevesi sunar.
- **[[scaffolding|İskeleleme]] ve yazma:** [[veriforge-narrative-drafting-scaffolding-2026|Veriforge]] ve [[visual-query-tracer-declarative-logic-learning|görsel sorgu izleme]], grafik temelli yapıyı anlatı taslağı oluşturma ve bildirim temelli mantık öğrenimine uygular.
- **Elle derlenmiş edebi grafikler ve bir denetimin ortaya çıkardıkları:** [[incipit-axiom-grounded-scaffolding-literary-creation-2026|Incipit]] edebi öncülleri grafikler — 1.455 aksiyom kaydı, 149 esere 1.464 eşleme ve 472 tipli ilişki — aday formülasyonları [[llm|dil modelleri]] önerir, bunları insan derleyicileri seçer ve temellendirir. Yeniden hesaplanan denetimi, yapısı kadar öğreticidir: her uç nokta çözümlenir ve yinelenen ya da kendine bağlantı kalmaz, buna karşın 1.455 aksiyomun 1.448’i tam olarak bir esere eşlenir (yani eserler arası yeniden kullanım seyrektir), bağlam taksonomisi iki bağlam tipini birbirinden ayıramaz ve hiçbir kaynak dökümü kalmaz; bu da anlık görüntünün kendi işlem hattını yeniden kurmasını olanaksız kılar. Yapısal geçerlilik yorumlayıcı nitelik değildir; kaynak dökümü olmayan derlenmiş bir grafik ne denetlenebilir ne de yenilenebilir.

## LLM kaynaklı bilgi grafiği oluşturma

Son araştırmalar, eğitim içeriğinden bilgi grafiklerini otomatik biçimde oluşturmak için [[llm|LLM’lerin]] kullanılmasını inceler. [[xie-hillm-cd-2026|HiLLM-CD]] çerçevesi, alıştırma–kavram bağlantıları ve hiyerarşik kavram ağaçları üretmek için çok ajanlı LLM işlem hatları kullanarak uzman etiketlemesine duyulan bağımlılığı azaltır. Bu durum müfredat tasarımındaki ve otomatik içerik düzenlemesindeki daha geniş [[generative-ai|üretici YZ]] uygulamalarıyla ve [[rag]] (getirimle güçlendirilmiş üretim) ile bağlantılıdır; burada grafik yapısı bilgi, düz benzerlik aramasına kıyasla getirim niteliğini iyileştirebilir.

## Diğer kavramlarla ilişki

LLM’leri bilgi grafikleri ve duyuşsal bilişimle birleştirmek, hem açıklanabilir hem de duygusal açıdan özenli özel ders sistemlerine giden bir yol olarak önerilmektedir. [[ben-chaabene-neuro-symbolic-synergy-education-survey-2026|Ben Chaabene ve Hammami (2026)]], teknolojik sinerji, değerlendirme ölçütleri ve eşitlik ile açıklanabilirlikteki boşluklar genelinde 89 çalışmayı gözden geçirdi ve hibrit sistemlerin yorumlanabilirliği, katılımı ve kişiselleştirmeyi iyileştirdiği, ancak üstbilişsel modelleme ve standartlaştırılmış duyuşsal karşılaştırma ölçütlerinden yoksun olduğu sonucuna vardı. Üç birleşik ölçüt önermekte ve gizliliği koruyan federe eğitim ile ortak yönetişim standartlarını önermektedir. Derleme, ölçütleri doğrulanmış öğrenme sonuçlarıyla değil işlenmiş örneklerle göstermektedir.

Bilgi grafikleri [[learning-design|öğrenme tasarımı]] (ne öğretileceğini tanımlamak), [[curriculum-design|müfredat tasarımı]] (bunu nasıl sıralayacağımız) ve [[learning-analytics|öğrenme analitiği]] (öğrenci etkileşim verisinden içgörü çıkarmak) ile bağlantılıdır. Eğitim alanlarının yapılandırılmış temsillerine gereksinim duyan [[intelligent-tutoring|akıllı özel öğretim]] sistemleri için temeldirler. YZ ajanları eğitimde yaygınlaştıkça, bilgi grafikleri [[agentic-ai|ajan tabanlı sistemlerin]] üzerinde akıl yürüttüğü alan yapısını sağlar — [[quantum-education-its|ITAS]] ve bilgi boşluğu tespiti öğretim asistanlarında görülen bir örüntü.

## Uygulama için çıkarımlar

**Eğitmenler için**

- Grafiğin doğru olup olmadığı sorulmadan önce *ne için* kullanıldığı sorulmalıdır: öneri, önkoşul sıralaması veya tanılama. Kanıt kullanıma göre keskin biçimde farklılaşır ve en güçlü sonucu önkoşul sıralaması taşır.
- Bir araç uyarlanabilir sıralama iddia ettiğinde, bilgi yapısının betimlenmesi değil, uyarlanabilir olmayan bir temele karşı ölçülmüş karşılaştırma istenmelidir.
- Eserler arası yeniden kullanımda seyreklik beklenmelidir ve varlıkları tek kaynaklara bire bir eşlenen bir grafik, bütünleşik bir harita değil, kenarları olan bir katalog olarak ele alınmalıdır.

**Geliştiriciler için**

- Yayılım algoritması birinci sınıf bir tasarım kararı sayılmalı ve algoritma müdahalenin parçası olarak bildirilmelidir; +%24’e karşı +%5 farkı ona atfedilebilir.
- Denetim çözülebilirliğin ötesine geçmelidir. Kategorilerin ayrışıp ayrışmadığı ve varlıkların eserler arasında yeniden kullanılıp kullanılmadığı sınanmalıdır; çünkü yapısal temizlik öğretimsel zayıflıkla tutarlı biçimde bir arada bulunur.
- Grafik, grafik istatistiklerine karşı değil öğrenme sonuçlarına karşı doğrulanmalıdır.

**Araştırmacılar için**

- Grafik ile temel çizgi karşılaştırmaları algoritma düzeyinde bildirilmelidir. "Bilgi grafiği temelli" bir işlem değildir; işlem, gezinme stratejisidir.
- Aksiyom-kaynak eşlemeleri ve taksonomi ayrışabilirliği, kesinlik ve duyarlılığın yanında bildirilmelidir; çünkü buradaki denetim başarısızlıkları geleneksel grafik ölçütlerine görünmezdi.

## Yaygın yanlış anlamalar

**“Bilgi grafiği, daha iyi araçlara sahip bir kavram haritasıdır.”** Ayırt edici iddia ilişkisel ve hesaplamaldır: bir grafik yararlıdır çünkü önkoşullar, benzerlik ve hiyerarşi bir algoritmanın üzerinde gezinebileceği kadar açıktır, bağlı düğümler çizdiği için değil. Bundan çıkan şey, sayfanın sürekli geri döndüğü işlevsel sorudur: grafik üzerinde hangi gezinme veya yayılım algoritması çalışır? Öğretimsel etki tam olarak bu seçimde yaşar.

**“Sonuçları iyileştiren şey grafiğe sahip olmaktır.”** Sonucu değiştiren, grafik üzerindeki algoritmadır. G4L’de ustalığın Bayes bilgi yayılımıyla Evolving Knowledge Space Graph üzerinde yayılması **+%24 ölçülen bilgi** üretmiştir (0,717 → 0,887); Bilgi Uzayı temelli bir karşılaştırmada ise sonuç **+%5** olmuştur. Yapılandırılmış bir bilgi uzayına ilişkin aynı genel fikir, yayılım yöntemine göre maddi olarak farklı sonuç verir. Bir grafik satın almak veya inşa etmek tasarım probleminin başlangıcıdır, çözümü değil.

**“Yapısal denetimi geçen bir LLM yapımı grafik, doğrulanmış bir grafiktir.”** Yapısal geçerlilik ile öğretimsel geçerlilik tam olarak bu biçimde ayrılır. Böyle bir grafiğin yeniden hesaplanan denetimi, her uç noktanın çözüldüğünü ve yinelenen ya da kendine bağlantı kalmadığını bulmuştur, yani temiz bir yapı; ancak 1.455 aksiyomunun 1.448’i tam olarak tek bir esere eşlenir. Dolayısıyla eserler arası yeniden kullanım seyrektir, bağlam taksonomisi iki bağlam türünü ayıramaz ve merkezi iddialar kanıtlanmamış kalır. Ölü bağlantılar ve yinelemeler otomatik bir denetimin yakaladığı başarısızlıklardır; seyrek yeniden kullanım ve ayrışmayan kategoriler ise onun geçirdiği başarısızlıklardır.
