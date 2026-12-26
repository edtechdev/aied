---
title: Kullanılabilirlik Araştırması
created: "2026-10-14T22:40:00-04:00"
type: concept
connected_faqs: [designing-educational-ai-software]
research_method: [system development, user study, interviews]
page_kind: [evaluation]
confidence: high
methods: [usability-research]
translation_of: concepts/usability-research
source_updated: "2026-12-21T22:54:42-05:00"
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
connected_concepts: [research-methods-aied, qualitative-research, human-ai-collaboration, student-experience, ai-ed-evaluation, learning-design, design-thinking, intelligent-tutoring]
connected_articles: [icub-humanoid-storytelling-llm-hri-2025, rhaimi-productivemath-2025, supplynet-visual-exploratory-learning, anvil-ai-educational-animations, code-anchor-multi-view-visualization, learn-framework-responsible-genai-pbl-2026, feedback-futures-genai, llm-chatbots-cs-multiple-choice, conversational-ai-agents-umbrella-review-2026, aref-designed-to-fail-agent-usability-typology-2026, woollaston-tammy-usability-effectiveness-translation-practice-2026]
updated: "2026-12-26T02:59:36-05:00"
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> **Kullanılabilirlik araştırması** — kullanıcıların bir yazılım sistemiyle ve onun kullanılabilirliği, faydalılığı ve kullanıcı deneyimi (UX) ile nasıl etkileşime girdiğinin ampirik çalışması. İnsan-bilgisayar etkileşiminden (HCI) derlenen kullanılabilirlik araştırması, bir YZ eğitim aracının kullanılabilir, öğrenilebilir, verimli ve tatmin edici olup olmadığını değerlendirir — [[learners|öğrenenlerin]] onu gerçekten benimseyip ondan yararlanıp yararlanmadığını belirleyen nitelikler. Öğrenme olgularına dair [[qualitative-research|niteliksel soruşturma]] ve [[quantitative-research|niceliksel etkililik]] ile ayrı ama bütünleyicidir: kullanılabilirlik araştırması, öncelikle *kişi ile sistem arasındaki etkileşime* odaklanır, tek başına öğrenme çıktılarına değil.

## Üzerine Düşünülmesi Gereken Sorular

- Eğitimsel ya da başka türlü bir yazılım aracı hatırlayabilir misiniz — pedagojik açıdan sağlam ya da gerçekten güçlü, ama kafa karıştırıcı ya da hayal kırıklığı yaratan olduğu için kullanmayı bıraktığınız? Bu başarısızlık, öğrenmeye mal olmadan önce kullanılabilirlik araştırmasının açıklamaya çalıştığı şeydir.
- Yaygın bir varsayım, bir aracın eğitimsel etkililiğinin öğrenme kazanımlarının iyileşip iyileşmediğine bakılarak yargılanabileceğidir. Ama sayfa, bir aracın kullanılamaz olmasına rağmen bir denemede ‘işe yaradığı’ görünebileceğini ya da kullanılabilir olmasına rağmen öğretemeyebileceğini ileri sürer. Öğrenme kazanımları gösteren bir çalışma, aracın uygulamada kullanımının can sıkıcı olduğunu neden gözden kaçırabilir?
- Metodları okumadan önce, bir [[intelligent-tutoring|YZ öğretmeninin]] öğrenenler için kafa karıştırıcı, hayal kırıklığı yaratan ya da hataya açık olup olmadığını nasıl öğrenirdiniz? Fiilen ne yapardınız ya da ne gözlemlerdiniz — bir kullanıcının tatmin konusundaki kendi raporu, özenli gözlemenin yakalayacağı neyi kaçırırdı?
- Sesli düşünme çekirdek bir yöntemdir: kullanıcılar çalışırken düşüncelerini söyleyerek kafa karışıklığını ve zihinsel modelleri gerçek zamanlı ortaya koyar. Bir YZ aracı kullanan bir öğrenci olsaydınız, kafa karışıklığınızla ilgili basit bir ‘beğendiniz mi?’ anketinin asla yakalayamayacağı neyi ifade edebilirdiniz?
- Sayfa, [[self-report-measures|bildirilen tatmin]] ile nesnel performansın ayrışabileceğini not eder: insanlar kendilerini gizlice yavaşlatan bir aracı sevdiğini söyleyebilir ya da gerçekten yardımcı olan bir aracı düşük değerlendirebilir. İnsanların söylediği ile davranışlarının gösterdiği arasındaki bu uçurumu nerede gördünüz?
- Kullanılabilirlik araştırması, bir aracın kullanılabilir olup olmadığını söyler, öğretip öğretmediğini değil. Bir YZ öğrenme aracını değerlendiriyorsanız, kullanılabilirlik kanıtını öğrenme kanıtıyla nasıl birleştirirdiniz — ve ikisini de geçen bir araç hâlâ neyi başaramazdı?

## Giriş

Kullanılabilirlik ve UX araştırması şu gibi sorulara yanıt verir: Öğrenciler bu YZ öğretmenini nasıl kullanacaklarını çıkarabiliyor mu? YZ aracı kafa karıştırıcı, hayal kırıklığı yaratan ya da hataya açık mı? [[teacher-role|Öğretmenlerin]] ya da öğrenenlerin iş akışına uyuyor mu? Bu sorular, etkililik çalışmalarında ölçülen [[learning-gains|öğrenme kazanımlarının]] (ya da onun yokluğunun) önkoşuludur — ve bazen onun gizli nedenidir. Pedagojik açıdan sağlam ama kullanılamaz bir YZ aracı uygulamada başarısız olacaktır; kullanılabilirlik kanıtı bunun nedenini açıklar.

## Çekirdek yöntemler

- **Sesli düşünme protokolleri.** Kullanıcılar görevleri yerine getirirken düşüncelerini sesli olarak ifade eder; kavrayışı, kafa karışıklığını ve zihinsel modelleri gerçek zamanlı ortaya koyar. [[code-anchor-multi-view-visualization|Çok görünümlü kod görselleştirmeleri üzerine bir çalışma]] ve [[learn-framework-responsible-genai-pbl-2026|LEARN çerçevesi]], öğrenenlerin YZ destekli araçlara nasıl anlam yüklediğini anlamak için sesli düşünmeyi kullanır; [[feedback-futures-genai|geri bildirim gelecekleri]], öğrenenlerin YZ tarafından üretilen [[feedback|geri bildirimini]] nasıl işlediğini inceler.
- **Kullanıcı çalışmaları.** Yapılandırılmış görev temelli değerlendirmeler, verimliliği, hata oranlarını, tatmini ve tamamlamayı ölçer. [[rhaimi-productivemath-2025|ProductiveMath]], [[generative-ai|üreten YZ’ye]] dayalı bir uygulamanın [[productive-failure|verimli başarısızlık]] öğretimini desteklemedeki kullanılabilirliğini değerlendirir; [[supplynet-visual-exploratory-learning|SupplyNet]], görsel keşifçi bir öğrenme aracı üzerine bir kullanıcı çalışması yürütür; [[llm-chatbots-cs-multiple-choice|Bilgisayar bilimlerinde çoktan seçmeli LLM sohbet robotları]], etkileşim kalitesini değerlendirir.
- **Görüşmeler ve gözlem.** Niteliksel kullanılabilirlik görüşmeleri ve gözlem, kullanıcı deneyimini, tercihleri ve sorun noktalarını yakalar. [[icub-humanoid-storytelling-llm-hri-2025|Hikâye anlatan bir insansı robot üzerine kullanılabilirlik çalışması]], [[parents-and-families|ebeveynlerin]] [[educational-robotics|robotun]] bir çocukla etkileşime girmesine izin verip vermeyeceklerini sormak için yapılandırılmış değerlendirme kullanır; [[genai-architectural-design-studios|Tasarım stüdyolarında YZ]], özgün tasarım işinde YZ kullanan öğrencileri gözler ve görüşür.
- **Sistematik kullanılabilirlik değerlendirmesi.** Sezgisel değerlendirme, bilişsel gezinme ve anket temelli UX ölçütleri (örneğin SUS), kullanılabilirliği kurulmuş ölçütlere karşı sistematik biçimde değerlendirir.

## Kullanılabilirlik araştırması bilgi tabanında nasıl görünüyor

Bir çeviri alıştırması sohbet robotu neredeyse tüm etkileşimlerde geçerli ipuçları ve geri bildirim verdi, ancak kullanılabilirlik sinyalleri yeterlik kazanımlarına dönüşmedi. [[woollaston-tammy-usability-effectiveness-translation-practice-2026|Woollaston ve ark. (2026)]], TAMMY'nin Japon lise İngilizce öğrenenleriyle gönüllü kullanımını izledi; sohbet kaydı analizini, teknoloji kabul anketini ve okul testlerinin öncesi-sonrası puanlarını birleştirdi. Öğrenenler robotu arkadaş canlısı ve kullanımı kolay buldu; yüksek ve düşük kullanım grupları benzer miktarlarda ilerledi. Yavaş yanıtlar, hatalar ve kaybolan sohbet geçmişi en sık istenen iyileştirmelerdi. Çalışma randomize atama yerine kullanım grupları kullandı.

- **YZ öğrenme aracı değerlendirmesi.** [[rhaimi-productivemath-2025|ProductiveMath]], [[supplynet-visual-exploratory-learning|SupplyNet]] ve [[anvil-ai-educational-animations|eğitim animasyonları]], kullanılabilirlik ve UX açısından değerlendirilir.
- **İnsan-robot ve [[conversational-ai|konuşma tabanlı YZ]] etkileşimi.** [[icub-humanoid-storytelling-llm-hri-2025|İnsansı hikâye anlatma çalışması]], [[llm|büyük dil modelleri]] destekli etkileşimin açık bir kullanılabilirlik çalışmasıdır; [[conversational-ai-agents-umbrella-review-2026|konuşma tabanlı YZ etmenleri üzerine bir şemsiye derleme]], kullanılabilirlik ve etkileşim kalitesini yinelenen bir tema olarak belirler.
- **Tasarım ve iyileştirme.** Kullanılabilirlik bulguları yinelemeli tasarımı besler (bkz. [[design-thinking|Tasarım odaklı düşünme]] ve [[learning-design|öğrenme tasarımı]]); araçları etkililik testinden önce ya da onunla birlikte iyileştirir.
- **Tasarım hatasının tanısı olarak kullanılabilirlik nitelikleri.** [[aref-designed-to-fail-agent-usability-typology-2026|Aref (2026)]], Nielsen’in beş niteliğini — öğrenilebilirlik, verimlilik, hatırlanabilirlik, hata ve tatmin — eğitim amaçlı YZ etmenlerine yöneltir. Savı şudur: bu niteliklerden herhangi birindeki açık, öğrencinin aracı yanlış kullanması değil, yapıta içkin bir öğrenme başarısızlığıdır. Tipoloji kavramsaldır ve herhangi bir ölçüm sunmaz.
- **Bağlamlar arası tek bir ölçüt ve onu sınırlayan tavan.** [[mendonca-llm-feedback-perceived-usefulness-programming-2026|Mendonça ve ark. (2026)]], alan, görev ve ölçüt sabit tutulurken eğitim düzeyi değiştiğinden, 144 öğrencinin 893 geri bildirim cevabı ve 237 rapor üzerine verdiği puanlar disiplinlerden çok bağlamları karşılaştırır — ve yalnızca algılanan doğruluk düzeyler arasında farklılaşmıştır. Çalışma ayrıca bu tür kullanıcı değerlendirmesinin sınırını da adlandırır: öğrencilerin %72,2 ile %86,4’ü ortalama olarak 5 üzerinden en az 4 puan vermiştir ve yazarlar, önceden bir marj belirlenmediğinden anlamlı olmayan farklılıkların denkliği kurmadığını belirtir.
- **Bulgunun bir parçası olarak bildirilen değerlendirici tasarımı.** [[bespoke-industry-personalized-lecture-videos-2026|Puech ve ark. (2026)]], 25 alan uzmanından 92 yeniden üretilmiş dersi, “standart bir [[online-teaching-and-learning|MOOC]] dersinin kalitesinde” çıpalı bir [[rubrics|dereceli puanlama anahtarına]] göre değerlendirmelerini istemiş; her videoyu tek bir değerlendiriciye atamıştır (k = 1), böylece paneli yinelenen puanlar toplamak yerine derlemin daha geniş bir kısmına yaymıştır. Ödünleşim gizlenmek yerine modellenir: rastgele kesişimli bir model, artık varyansın yaklaşık %35’ini değerlendiriciye atfeder (ICC = 0,35) ve aralıklar değerlendirici kümelerine göre kümelenir; uzman panelinin “çıtanın üstünde ya da eşitte %87” bulgusunu dürüst bir aralıkla bildirebilmesinin yolu budur.

## Diğer araştırma aileleriyle ilişkisi

Kullanılabilirlik araştırması, veri toplama yöntemlerini [[qualitative-research|niteliksel araştırma]] ile paylaşır (görüşmeler, gözlem, sesli düşünme) ama *amaçta* farklıdır: niteliksel araştırma, anlamı ve deneyimi yorumlayarak anlayış ve kuram kurar; kullanılabilirlik araştırması ise bir yapıtı kullanılabilirlik/UX ölçütlerine karşı değerlendirir. Ayrıca [[ai-ed-evaluation|aIEd değerlendirmesi]] (bir sistemin çalışıp çalışmadığını değerlendirme) ve [[educational-measurement|ölçüm]] (kullanılabilirlik yapılarını nicelendirme) ile örtüşür. Bilgi tabanı, kullanılabilirliği ayrı ama bağlantılı bir metodolojik akım olarak ele alır — [[human-ai-collaboration|i̇nsan–YZ i̇şbirliği]], [[student-experience|öğrenci deneyimi]] ve etkili YZ öğrenme araçlarının tasarımıyla ilgilidir. Daha geniş metodoloji manzarasına nasıl oturduğu için bkz. [[research-methods-aied|AIED’de araştırma yöntemleri]].

## Güçlü yönleri ve sınırlılıkları

- **Güçlü yönleri:** benimsemeyi ve öğrenmeyi engelleyen kullanılabilirlik engellerini doğrudan belirler; uygulamaya dönük tasarım rehberliği üretir; bir aracın neden kullanımda işe yaradığını ya da başarısız olduğunu açıklayarak etkililik ve niteliksel araştırmayı bütünler; büyük deneylere kıyasla nispeten hızlı ve ucuzdur.
- **Sınırlılıkları:** kullanılabilirlik bulguları öğrenme etkilerini kurmaz (kullanılabilir bir araç hâlâ öğretemeyebilir); küçük örneklemler ve göreve özgü ortamlar genellenebilirliği sınırlar; öz bildirim tatmini nesnel performanstan ayrışabilir; araştırmacı ve görev tasarımına bağımlılık vardır.

## Uygulama için çıkarımlar

Öğretim tasarımcıları, kavram hâlâ açıkken gerçek kullanıcılarla kısa bir sesli düşünme oturumu yürütebilir. Kararlar sabitlendikten sonra gelen bir bulgu, genellikle acele bir yamayla ya da rafa kaldırmayla sonuçlanır.

Eğitmenler bir aracı onay puanlarına göre değil, öğrenme kanıtına göre yargılayabilir. Kullanılabilirlik anketindeki yüksek puan ve sıcak öğrenci yorumları etkileşimi betimler; hiçbiri anlayışın değiştiğini göstermez.

Öğretim üyesi geliştiricileri terk etmeyi bir motivasyon sorunu değil, arayüz hakkında geri bildirim olarak okuyabilir, çünkü kimsenin açmadığı bir araç ölçülebilir hiçbir etki üretemez. Kaçınılabilir bir maliyetten sonra bırakan öğrenci, tasarımcıya anketin kaçırdığı bir şeyi söylüyordur.

Araştırmacılar bir karşılaştırmayı yürütmeden önce denklik marjını belirleyebilir, çünkü bağlamlar arasındaki anlamlı olmayan farklar bağlamların denk olduğunu göstermez. Değerlendirici düzeyindeki varyansı birleştirilmiş uyumun yanında bildirmek, uzman panelinin rakamını dürüst tutar.

Değerlendirme liderleri kullanılabilirlik ve öğrenme ölçümlerini aynı çalışmada tutup ikisini de bildirebilir, çünkü kullanılabilirlik kanıtı bir etkinin neden göründüğünü ya da görünmediğini açıklar.

## Yaygın yanlış anlamalar

**"Kullanılabilir bir sistem iyi bir eğitim sistemidir."** Kullanılabilirlik araştırması kişi ile sistem arasındaki etkileşimi ele alır, öğrenme sonuçlarını değil ve ikisi her iki yönde de ayrışır: pedagojik olarak güçlü bir araç sinir bozucu olduğu için terk edilebilir ve sürtünmesiz bir araç hiçbir şey öğretmeyebilir. Kolaylık, kullanımın ön koşuludur, kullanımın değerli olduğunun kanıtı değil.

**"Kullanılabilirlik, geliştirmenin sonunda yapılan bir cila etkinliğidir."** Kullanılabilirlik, tasarımı bitirmek yerine biçimlendiren çekirdek tekniklere sahip bir yöntem ailesidir: gözlem, görev analizi, sesli düşünme, buluşsal inceleme. [[pedagogy|Pedagoji]] sabitlendikten sonra sürtünmeyi keşfetmek, genellikle ya arayüzün sorun etrafında yeniden tasarlanmasını ya da aracın terk edilmesini üretir.

**"Bir aracı terk eden öğrencilerin motivasyonu yoktu."** Terk etme, çoğu zaman kullanıcının tasarımcının hiç ölçmediği bir etkileşim maliyetini doğru okumasıdır. Kimsenin kullanmadığı bir araç etki üretemeyeceğinden, terk etme oranı başlı başına bir eğitim sonucudur.

**"Kullanılabilirlik testi, öğrenmeyi ölçmekle aynı şeydir."** Farklı soruları yanıtlarlar ve hiçbiri diğerinin yerini tutmaz; başarısızlık kipi, ikisinden birini benimseme için yeterli saymaktır.
