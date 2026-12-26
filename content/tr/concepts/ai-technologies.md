---
title: "Teknolojiler"
updated: "2026-12-26T02:59:36-05:00"
created: "2026-10-14T06:55:12-04:00"
type: concept
foundations: [agentic-ai]
technology: [ai-technologies, educational-nlp, educational-robotics, generative-ai, knowledge-graph, llm, multimodal, prompt-engineering, rag, reinforcement-learning, simulation]
confidence: high
translation_of: concepts/ai-technologies
source_updated: "2026-12-15T17:05:00-05:00"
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
connected_concepts: [llm, generative-ai, multimodal, reinforcement-learning, educational-nlp, knowledge-graph, simulation, educational-robotics, agentic-ai, prompt-engineering, vibe-coding, rag, llm-training-and-fine-tuning, ai-ed-evaluation, benchmark, pedagogy, learning-theories, ai-literacy, adaptive-learning, personalized-learning]
connected_articles: [beyond-chatgpt-stem-ai-tool-mapping-2026, agentic-ai-education-scoping-review, genai-meta-analysis-programming-learning, cstutorbench-slm-tutors, educational-llm-alignment, eduguard-safe-rag-llm-tutor, hazra-safetutors-pedagogical-safety-2026, elbench-education-llm-benchmark-2026, teachy-mini-generative-social-robot-higher-ed-2026, benzion-ai-physics-simulations-virtual-lab, jaksic-engaging-high-school-teachers-ai-2025]
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> **Teknolojiler** — eğitimdeki YZ sistemlerini güçlendiren modeller, mimariler ve yöntemler ile bilgi tabanının teknik katman kapsamasının şemsiye kavramı. [[pedagogy|Pedagojiler]] ve [[learning-theories|öğrenme kuramları]] *öğretme ve öğrenmenin nasıl gerçekleştiğini*, [[ai-ed-evaluation|aIEd değerlendirmesi]] ise *YZ’nin işe yarayıp yaramadığını* ele alırken bu sayfa *teknik* çizgiyi çekip kavrar: YZ sistemleri ([[llm|büyük dil modelleri]], [[generative-ai|üretken YZ]], [[multimodal|çok kipli modeller]], [[educational-robotics|robotlar]]) ve bunları kurmak, denetlemek ve dağıtmak için kullanılan teknikler ([[prompt-engineering|i̇stek metni mühendisliği]], [[rag|getirme destekli üretim]], [[reinforcement-learning|pekiştirmeli öğrenme]], [[educational-nlp|eğitimde NLP]], [[knowledge-graph|bilgi grafikleri]], [[agentic-ai|ajan orkestrasyonu]]).

## Düşünülmesi Gerekenler

- Bir LLM inşa edebilme yeteneğine sahip olmadan mükemmel bir eğitimci olabilirsiniz — ama bu sayfa, teknik tercihlerinizin sınıfınızda YZ’nin ne yapıp ne yapamayacağını hâlâ şekillendirdiğini savunuyor. Bir YZ aracının temelindeki teknoloji, kodunu hiç görmeden öğrencilerinizin öğrenme biçimini nasıl sessizce değiştirebilir?
- Yaygın bir varsayım, modelin her şey olduğudur — ama getirme destekli üretim (RAG) ve istek metni yazımı gibi teknikler, LLM çıktısını denetlemek ve temellendirmek için tam olarak bu nedenle vardır. Daha fazla okumadan önce, bir YZ’den “daha doğru ol” veya “bu kaynağı kullan” dediğinizde perde arkasında gerçekte ne olduğunu düşünüyorsunuz?
- RAG, uydurmayı azaltmanın ve güvenliği iyileştirmenin temel bir tekniği olarak tanımlanır. İlgili bilgiyi getirerek bir YZ’nin cevabını “temellendirmenin”, eğitim için, örneğin gündelik sohbetten daha neden önemli olacağını düşünüyorsunuz — ve bu temellendirme başarısız olursa ne ters gidebilir?
- Sayfa, teknik tercihlerin pedagojik varsayımları somutlaştırdığını iddia ediyor: Sokratik istek metni yazımı üzerine kurulu bir eğitmen [[learners|öğrenenlerle]] birlikte akıl yürütür, cevap üreten bir model ise doğrudan çözümleri teslim edebilir. Belirli bir öğretim felsefini “varsayan” görünen kullandığınız bir YZ aracını hatırlıyor musunuz — ve bu, gerçekten öğretmek ya da öğrenmek istediğiniz biçimle uyumlu muydu?
- Ham doğruluk ötesinde bu sayfa, YZ sistemlerinin güvenilirlik, pedagoji ve eşitlik üzerinden değerlendirilmesi gerektiğini öne sürüyor. Çoğu insanın (birçok eğitimci dahil) bir YZ aracının “işe yarayıp yaramadığını” yargılarken varsayılan olarak hangi başlıca ölçütü kullandığını tahmin ediyorsunuz ve bu ölçüt neden ortaya çıkardığından fazlasını gizleyebilir?
- Ajan YZ, YZ’yi “istek metnine yanıt veren bir araçtan proaktif bir iş ortağına” kaydırır olarak tanımlanır. Kendi başına çok adımlı iş akışlarını başlatan ve orkestre eden bir sistem, bir öğretmen veya öğrenen olarak sizin sorumluluğunuzda neyi değiştirebilir — ve onu kim hesap verebilir kılar?

## Giriş

[[ai-education|Eğitimde yapay zeka]] belirli bir teknik yığın üzerinde çalışır ve bunu anlamak, sistemleri kendileri inşa etmese bile [[teacher-role|eğitimciler]] ve araştırmacılar için önemlidir — çünkü teknik tercihler, sınıfta YZ’nin ne yapıp ne yapamayacağını, taşıdığı riskleri ve nasıl değerlendirileceğini şekillendirir. Bu sayfa bilgi tabanının teknik kavram kapsamasını düzenler: YZ sistemleri, onları uyarlayan ve denetleyen teknikler ve teknik katmanın pedagojiye, değerlendirmeye ve değerlendirme çalışmasına bağlantısı.

**Terimin kapsadıkları.** Yapay zeka hem bir alanı hem de bir sistem sınıfını adlandırır: insan bilişiyle ilişkilendirilen görevleri — sınıflandırma, tahmin, üretme, karar verme — her durum için yazılmış kuralları izleyerek değil, veriden istatistiksel örüntüler öğrenerek yerine getiren yazılımlar. Terimler iç içe geçer ve bir uygulayıcının ihtiyaç duyduğu şey bu iç içeliktir. Yapay zeka şemsiye terimdir; [[machine-learning|makine öğrenmesi]] veriden iyileşen alt kümedir; derin öğrenme, çok katmanlı sinir ağları üzerine kurulu makine öğrenmesidir; [[generative-ai|üretken YZ]] metin, görsel, ses veya kod üreten alt kümedir; [[llm|büyük dil modelleri]] ise bu alt kümenin metin üreten üyeleridir. Bir sınıfta "YZ" hakkındaki bir iddia neredeyse her zaman LLM destekli bir aracı kastederken, genel yapay zeka (AGI) — alanlar arasında insan performansına denk gelecek ya da onu aşacak sistemler — mevcut eğitim araştırmasının test etmediği bir varsayımı tanımlar.

## Eğitimde YZ sistemleri

- **Büyük dil modelleri (LLM’ler).** Çoğu modern [[ai-education|AIED]] uygulamasının hesaplama omurgası — [[llm|LLM’ler]], özel ders, değerlendirme ve içerik üretimi için insana benzer metin üretir ve bilgi tabanında en çok atıf yapılan teknolojidir. [[llm-training-and-fine-tuning|Eğitim ve ince ayar]], genel LLM’leri eğitim kullanımı için uyarlar.
- **Üretken YZ.** Metin, kod, görüntü ve diğer içerikleri üreten sistemlerin daha geniş kategorisi — [[generative-ai|üretken YZ]] (başlıca LLM’ler tarafından yönlendirilen), günümüz [[ai-education|AIED]] araştırma dalgasının arkasındaki teknolojidir. Ayrıca bkz. [[multimodal|çok kipli modeller]] (metin, görüntü, ses) ve [[simulation|simülasyon]].
- **Robotlar ve [[embodied-learning|gömülü]] sistemler.** [[educational-robotics|Eğitimde robotlar]], gömülü ve genellikle [[community-of-inquiry|sosyal bir varlık]] ekler — [[computational-thinking|hesaplamalı düşünme]] için programlanabilir kitler ve özel ders, [[storytelling-in-education|hikâye anlatımı]] ve rol yapma için insansı/sosyal robotlar. Robotik, [[agentic-ai|ajan YZ]] ve [[human-in-the-loop-ai|insan-razı-döngüde]] tasarımla kesişen ayrı bir teknik çizgidir.
- **Simüle edilmiş ortamlar ve uzaktan laboratuvarlar.** [[simulation|Simülasyonlar]] ve [[virtual-and-augmented-reality|sürükleyici ortamlar]], aksi halde pahalı, güvensiz ya da erişilemez olan alıştırma olanağı sağlar; [[virtual-labs|sanal ve uzaktan laboratuvarlar]] bunun laboratuvar durumudur ve yazılımın hem aygıtı hem de aygıtın öğretmesi gereken akıl yürütmeyi yeniden üretmesi gerekir.
- **Bilgi temelli sistemler.** [[knowledge-graph|Bilgi grafikleri]] ve [[educational-nlp|eğitsel NLP]], alan bilgisini temsil eder ve işler; giderek daha fazla temellendirilmiş, açıklanabilir özel ders için LLM’lerle birleştirilmektedir.

İşleve dayalı bir taksonomi, model mimarilerinin bir listesine kıyasla öğretmen [[educational-development|mesleki gelişimine]] daha uzağa gider. [[jaksic-engaging-high-school-teachers-ai-2025|Jaksic, Ansaf ve Massey (2025)]], dokuz [[secondary-education|lise]] öğretmeni için YZ uygulamasının altı ailesi etrafında bir günlük atölye düzenlemiştir — sınıflandırma, tanıma, bellek, karar verme, optimizasyon ve tahmin — her biri, öğretmenlerin zaten kullandığı, istenmeyen posta filtrelemesinden kredi puanlamaya kadar bir uygulamayla eşleştirilmiştir. Öğretmenler YZ'nin bir tehdit olup olmadığı konusunda bölünmüş gelmiş; %40'ı öyle demiş, %40'ı kararsız kalmış ve her katılımcı yeni bir şey öğrendiğini bildirmiştir. Düzenleyici birim, sistemin ne yaptığıdır; bu, bir öğretmenin aracın nasıl eğitildiğini bilmeden bile sınıf aracında tanıyabileceği bir birimdir.

## Teknikler ve yöntemler

- **İstek metni yazımı.** [[prompt-engineering|İstek metni yazımı]], eğitimcilerin ve geliştiricilerin LLM çıktılarını şekillendirme biçimidir — LLM etkileşimlerinde yük boşaltmanın ve denetimin uygulandığı temel mekanizma.
- **Getirme destekli üretim (RAG).** [[rag|RAG]], LLM çıktılarını getirilen bilgiye temellendirir, uydurmayı azaltır ve doğruluğu iyileştirir — [[pedagogical-safety|güvenli]] eğitim dağıtımı için temel bir teknik.
- **Pekiştirmeli öğrenme.** [[reinforcement-learning|Pekiştirmeli öğrenme]], ajanları zaman içinde davranışı en iyi duruma getirmek için eğitir; [[adaptive-learning|uyarlanabilir sistemler]]de ve [[game-based-learning|oyun temelli öğrenmede]] kullanılır.
- **Ajan orkestrasyonu.** [[agentic-ai|Ajan YZ]] sistemleri, çok adımlı iş akışlarını planlar ve yürütür — sıklıkla birden çok uzmanlaşmış ajanı orkestre eder (bkz. [[agentic-ai|çok ajanlı sistemler]]) — ve YZ’yi istek metnine yanıt veren bir araçtan proaktif bir iş ortağına dönüştürmektedir.
- **Eğitim ajan yığını öncü hattın gerisinde.** [[agentic-ai-education-scoping-review|Wang ve ark. (2026)]] 474 çalışmayı haritalandırmış ve GPT serisi modellerinin ve LangChain’in baskın olduğunu; yönetilen araç orkestrasyonu, kalıcı bellek ve uzun ufuklu planlamanın ise büyük ölçüde yokluğunu bulmuştur — ve yalnızca 474’ün 138’i (%29) eğitim kuramından yararlanmıştır.
- **Model eğitimi ve uyarlama.** [[llm-training-and-fine-tuning|LLM eğitimi ve ince ayarı]], [[educational-llm-alignment|eğitsel hizalama]] ve [[cstutorbench-slm-tutors|küçük dil modeli uyarlaması]], genel modelleri eğitime özgü kılar — ancak bilgi tabanındaki kanıt, karar sırasında eğitimin [[rag|getirmeyi]] ve [[prompt-engineering|istek metni yazımını]] öne çıkardığını gösterir, çünkü iyi temellendirilmiş bir istek metni, uyarlanmış bir modelden daha ucuzdur.

## Teknik katman alanla nasıl bağlantılıdır

Teknik çizgi, bilgi tabanının diğer temalarından ayrılamaz:

- **Pedagoji:** teknik tercihler pedagojik varsayımları somutlaştırır — [[socratic-method|Sokratik istek metni yazımı]] üzerine kurulu bir [[intelligent-tutoring|eğitmen]] öğrenenlerle birlikte akıl yürütürken, cevap üreten bir model doğrudan sunuma yönelebilir (bkz. [[pedagogy|pedagojiler ve öğretim stratejileri]]).
- **Değerlendirme ve değerlendirme çalışması:** [[ai-ed-evaluation|aIEd değerlendirmesi]] ve [[benchmark|kıyas ölçütleri]], YZ sistemlerinin gerçekten çalışıp çalışmadığını belirler; [[assessment|Değerlendirme]] ve [[automated-assessment|otomatik değerlendirme]], not vermek ve üretmek için teknik yığını kullanır.
- **Sorumlu kullanım:** teknik teknikler [[reducing-ai-misuse|YZ kötüye kullanımını azaltmak]] için merkezîdir — [[rag]] temellendirmesi, [[guardrails|güvenceler]], [[prompt-engineering|i̇stek metni mühendisliği]] [[scaffolding|i̇skeleleme]] ve [[human-in-the-loop-ai|insan denetimi]], YZ’nin öğrenmeyi destekleyip desteklemediğini şekillendirir ([[cognitive-offloading|bilişsel yükü dışarı aktarma]], [[hallucination-risk|halüsinasyon riski]]).

**Araştırma ilgisi araç ekosisteminin dar bir diliminde yoğunlaşmaktadır.** 85 YZ aracını STEM ve mühendislik literatürüne karşı haritalandıran [[beyond-chatgpt-stem-ai-tool-mapping-2026|Terkowsky ve ark. (2026)]], bunlardan yalnızca 36’sının araştırmada görünür olduğunu ve [[conversational-ai|konuşmaya dayalı YZ]]/LLM’lerin 927 makale–araç bağlantısının %73,7’sini oluşturduğunu, yerleşik bir laboratuvar bağlamında 23 yayın bulunduğunu bulmuştur.

## Uygulama için çıkarımlar

- **Teknik okuryazarlık eleştirel kullanımı destekler:** temel modelleri ve teknikleri anlamak, eğitimcilerin ve öğrenenlerin YZ’yi iyi kullanmasına ve eleştirel biçimde değerlendirmesine yardımcı olur (bkz. [[ai-literacy|YZ okuryazarlığı]]).
- **Teknolojiyi pedagojik amaçla seçin:** YZ sistemi ve tekniği [[pedagogy|öğretim stratejisini]] izlemeli, tersi değil.
- **Teknik katmanı değerlendirin:** [[ai-ed-evaluation|aIEd değerlendirmesi]] ve [[benchmark|karşılaştırma testi]] araştırmaları, YZ sistemlerini yalnızca başlıca doğrulukta değil, güvenilirlik, pedagoji ve [[equity-in-ai-education|eşitlik]] üzerinden değerlendirir.
- **Robotlar ve ajanlar yığının bir parçasıdır:** [[educational-robotics|gömülü]] ve [[agentic-ai|ajansal]] sistemler, teknik repertuvarı metnin ötesine genişletir — ve kendi tasarım ve güvenlik kaygılarını getirir.

## Yaygın yanlış anlamalar

**“Model her şeydir.”** Getirme destekli üretim ve istek metni yazımı gibi teknikler tam olarak bir LLM’nin çıktısını denetlemek ve temellendirmek için vardır ve modelin çevresindeki mimari, onun bir sınıfta kullanılabilir olup olmadığını sıkça belirler. Aynı model üzerindeki iki sistem, çevresindeki şeyler nedeniyle güvenilirlik açısından tümüyle farklılaşabilir.

**“Alanın teknik olgunluğu yerleşiktir.”** Haritalama önemli yerde zayıftır: **474 çalışma** boyunca GPT serisi modeller ve LangChain baskınken **yönetilen araç orkestrasyonu, kalıcı bellek ve uzun ufuklu planlama büyük ölçüde yoktu** ve yalnızca **474’ün 138’i (%29)** eğitim kuramından yararlandı. Kullanılan yığın, alanın ihtiyaç duyduğu yığından çok daha dar.

**“Teknik tercihler teknoloğun işidir, eğitimcinin değil.”** Sayfanın çerçevelemesi şudur: bir LLM inşa edemeseniz de mükemmel bir eğitimci olabilirsiniz ve teknik tercihleriniz yine de YZ’nin sınıfınızda neler yapabileceğini ve yapamayacağını şekillendirir. Bir sistemin yanıtlarını ders materyaline dayandırıp dayandırmaması, birinin vermesi gereken pedagojik sonuçları olan bir karardır.

**“Daha yetenekli bir model alanın boşluklarını çözer.”** Orkestrasyon, bellek ve uzun ufuklu planlama yetenek değil mimari sorunlardır: belgelenen yokluk, araç kullanımını zaman içinde yöneten sistemlerin yokluğudur ve daha iyi bir model bunu kendi başına sağlamaz.
