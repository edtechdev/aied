---
title: "Eğitimde Yapay Zeka Araştırmaları Eşitliği, Erişilebilirliği, Gizliliği, Etiği ve Pedagojik Güvenliği Nasıl Dahil Etmeli?"
created: "2026-10-14T21:30:00-04:00"
type: faq
connected_faqs: [ai-disabled-neurodivergent-learners, ai-guidance-children-under-13, institutional-ai-policy, research-gaps-aied, ai-bias-fairness-education, ai-monitoring-student-data, choosing-and-testing-educational-ai-models]
audience: [researchers, instructors, instructional designers, educational technology developers, administrators]
weight: 60

ethics: [accessibility, digital-divide, equity-in-ai-education, ethics, privacy, pedagogical-safety, differential-effects-across-learner-groups, bias-mitigation]
methods: [research-methods-aied]
technology: [human-in-the-loop-ai]
connected_concepts: [equity-in-ai-education, accessibility, pedagogical-safety, privacy, ethics]
translation_of: faqs/equity-ethics-pedagogical-safety-research
source_updated: "2026-12-16T03:20:22-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent

---


*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

Protokol cuma günü teslim edilecek. Etik üzerine 7. bölüm, risklerin izleneceğini söylüyor. Katılımcı bulma mevcut bir birinci sınıf dersi üzerinden yürüyor ve sınırlılıklar paragrafı bulguların genellenemeyebileceğini not ediyor. İnceleme paneli kimin yararlanma olasılığının yüksek olduğunu, engelli öğrencilerin aracı kullanıp kullanamayacağını, etkileşim günlüklerine ne olacağını ve zararlı bir özel ders yanıtının veride nasıl göründüğünü soracak. Dört soru ve hiçbirinin henüz bir bölümü yok.

Panele verilecek yanıt şu: eşitlik, erişilebilirlik, gizlilik ve [[pedagogy|pedagojik]] güvenlik ilk taslaktan itibaren tasarıma ve sonuç ölçütlerine aittir. Her biri kimi katacağınızı, neyi ölçeceğinizi ve neyi bildireceğinizi değiştirir, dolayısıyla onu protokol hâlâ düzenlenebilirken bir karara bağlayın.

## Kısa özet

**1.** Alt grup karşılaştırmasını veri toplamadan önce adlandırın ve analiz planına koyun.

**2.** Engelli öğrenenleri tasarım oturumuna koyun ve gerçek arayüzü test edin.

**3.** Gizlilik ödünleşimini, kimin karar verdiği ve kimin geri alabileceği dahil yazın.

**4.** Güvenliği tüm konuşmalar boyunca, kendi disiplininizin senaryolarında test edin.

**5.** Sonuç verisini görüşmelerle birleştirin ve bir okuyucunun inceleyebileceği bir iz bırakın.

## Yararın kime gittiğini sorun

[[digital-divide|Dijital Uçurum]] kavramı erişim, beceri ve sonuç uçurumlarını ayırıyor; bu da bir [[conversational-ai|sohbet robotuyla]] erişim engelini kaldırmanın [[equity-in-ai-education|eşitlikçi]] yarar üretmediği anlamına geliyor. Üçüncü uçurum için tasarlayın. Genel ortalamaya güvenmek yerine alt grup sonuçlarını bildirin ve farklılaşan etkililiği test edin ([[differential-effects-across-learner-groups|öğrenen grupları arasındaki farklı etkiler]]).

[[adeniranye-ai-integration-nigerian-higher-education-2026|45 Nijerya üniversitesinin karşılaştırmalı bir çalışması]] (15 federal, 15 eyalet, 15 özel) bunların nasıl biriktiğini gösteriyor. Genel [[ai-education|YZ]] bütünleşmesi orta düzeydeydi, 10 puanlık ölçekte M = 4,79, aralık 1,83-7,83. [[governance|Yönetişim]] türü bunu yordamadı (F(2,42) = 1,01, p = 0,372). Kurum yaşı (β = 0,43, p = 0,016) ve Güney-Batı konumu (β = 0,31, p = 0,029) yordadı. İç kapasiteler birbirini güçlendirdi (r = 0,79-0,80) ve uluslararası işbirlikleri ile sanayi ortaklıkları birbirini katladı (r = 0,74); yazarlar bunu "bağlantılar bağlantı doğurur" diye özetliyor. Politika çerçeveleri en zayıftı (M = 4,09; kurumların yalnızca %27'si 6 ya da üstü puan aldı) ve biçimsel strateji ile işlevsel [[curriculum-design|müfredat]] etkinliği arasında bir boşluk bıraktı.

Bundan iki tasarım çıkarımı doğuyor. Daha yeni kurumları ve yeterince hizmet almamış bölgeleri hedefleyin, çünkü kategori kapasiteyi belirlemiyor. Ve daha geniş kanıt temelinin hâlâ atladığı [[global-south|Küresel Güney]] bağlamlarını hesaba katın.

## Engelli öğrenenleri tasarım odasına koyun

[[special-education|Engelli öğrenenleri]] tasarıma ve değerlendirmeye katın, gerçek arayüzleri erişilebilirlik gerekliliklerine karşı test edin ve katılmak ile öğrenmeyi göstermek için eşdeğer yollar sağlayın. Teknik uyum ve [[inclusive-learning|kapsayıcı öğretim]] ayrı testlerdir ve [[accessibility|Erişilebilirlik]] ikisini de kapsıyor.

[[ko-hughes-vsd-student-centered-its-2026|Topluluk koleji öğrencileri, öğretim elemanları ve geliştiricilerle yapılan değer duyarlı bir tasarım çalışması]] işi pratikte gösteriyor. [[explainable-ai|açıklanabilirlik]] (E1-E5), [[human-in-the-loop-ai|insan döngüde]] kontrol (H1-H9) ve [[privacy|gizlilik]] (P1-P4) boyunca 16 değere hizalı özellik üretti ve düzenli yanıtlar yerine gerilimleri ortaya çıkardı: şeffaflığa karşı yorumlanabilirlik, gizliliğe karşı öğretimsel içgörü, öğrenen [[agency|özerkliğine]] karşı sistem güdümlü [[scaffolding|iskeleleme]]. Bunları karara bağlamayı bekleyin ve hangi yöne gittiğinizi kaydedin.

## Gizlilik ödünleşimine karar verin ve kimin karar verdiğini adlandırın

Eğitim amacının ihtiyaç duyduğu veriyi toplayın, veri kullanımını ve sistem sınırlarını şeffaf yapın ve insan hesap verebilirliğini somut tutun. Adalet, rıza, yanlılık, açıklanabilirlik, öğrenen özerkliği ve YZ aracılı kararların sonuçları [[ethics|Etiğin]] çekirdek boyutlarıdır ve pratikte çatışırlar. Öğrenciler [[learning-analytics|öğrenme analitiği]] ve duyuşsal veri üzerinde kontrol istedi; öğretim elemanları öğrenmeyi desteklemek için görünürlük istedi. İki konum da savunulabilir; bu yüzden kararın adı konmuş bir sahibi olması gerekir.

Sistemler [[agency|özerklik]] üstlendikçe soru yapısal bir hal alıyor. [[beyond-agent-label-agentic-ai-governance-2026|Ajan YZ yönetişimi üzerine eleştirel bir derleme]], özerkliğin kanıtın olgunluğunu ya da hesap verebilir insan kontrolünün gücünü aşmaması gerektiğini savunuyor. Ortak bir raporlama dili öneriyor: özerklik düzeyleri A0-A4, gözetim düzeyleri O0-O4, kanıt olgunluğu aşamaları M0-M5. Sonuç doğuran kullanımlar (A4: kabuller, notlandırma, ilerleme) yinelenmiş, bağlama uygun doğrulama ve sürekli insan otoritesi gerektirir ve yüksek bir [[benchmark|kıyaslama]] puanı ikisinin yerini tutmaz.

## Kıyaslamaların kaçırdığı zararları test edin

Pedagojik güvenlik, bir kıyaslamanın ölçmeyeceği şeyi ölçmek demektir: [[cognitive-offloading|aşırı güven]], yanıtın fazla açıklanması, [[misconceptions|kavram yanılgısı]] pekiştirme, özerklik kaybı, [[metacognition|üstbilişin]] bastırılması, eşitsiz muamele, [[motivation|motivasyonel]] zarar ve öğretimsel hizasızlık. Çok turlu etkileşimleri [[discipline-specific-aied|disipline özgü]] senaryolarda test edin. [[pedagogical-safety|Pedagojik Güvenlik]] sentezi ve [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] kıyaslaması doğru görünen bir sistemin öğrenmeye nasıl hâlâ zarar verebileceğini gösteriyor.

Uygulayıcılar uyumlu bir tasarımda buluşuyor. [[reichert-human-centered-llm-chatbot-design-teachers-2026|Altı ortaokul öğretmeniyle yapılan katılımcı bir tasarım çalışmasında]] öğretmenler [[agentic-ai|özerk ajanlar]] yerine bağımsız olarak "sınırlı uzmanlar" tasarladı: dar bir alan, insan gözetimi ve şu üç koruyucu katman: alan sınırları, içerik filtreleme ve [[teacher-role|öğretmen]] müdahalesi. YZ'yi içerik sunma, alıştırma sağlama ve [[formative-assessment|biçimlendirici]] [[feedback|geri bildirim]] verme için olumlu karşıladılar ve hedef belirlemeyi ya da [[summative-assessment|özetleyici değerlendirmeyi]] devretmeyi reddettiler. Gözetimi mesleki sorumluluk olarak çerçevelediler.

## Yöntemleri birleştirin ve veriden iddiaya giden yolu gösterin

Ayrıştırılmış [[quantitative-research|nicel]] sonuçlar [[differential-effects-across-learner-groups|farklılaşan etkileri]] ortaya çıkarabilir. Görüşmeler, gözlemler, odak grupları ve ortak tasarım, toplam puanların kaçırdığı engelleri, zararları, kültürel varsayımları ve [[student-experience|öğrenen deneyimini]] açığa çıkarır. [[research-methods-aied|AIED'de Araştırma Yöntemleri]] sentezi üçgenlemeyi gerekli görüyor, çünkü hiçbir [[qualitative-research|nitel]] ya da nicel yöntem tek başına nedensel çıkarımı, ekolojik geçerliliği, bağlamsal anlayışı ve genellenebilirliği aynı anda en üst düzeye çıkarmaz.

Kendi analiziniz de aynı disipline ihtiyaç duyuyor. [[chain-behind-claim-warrantability-2026|Gerekçelendirilebilirlik önerisi]], YZ destekli bir yorumun kaynağa bağlı konu tabloları, mercek yığınları ve kanıt nehirleri gibi eserlerle birlikte sunulduğunda incelenebilir, itiraz edilebilir ve gözden geçirilebilir kaldığını savunuyor. Akıcı bir özet, onu üreten yolu saklamamalıdır.

Sonuç düzeylerini de ayrı tutun. [[beyond-agent-label-agentic-ai-governance-2026|Ajan YZ derlemesi]] doğruluk ve [[ai-feedback-quality|geri bildirim kalitesi]] gibi eser sonuçlarını öğrenen yararından ayırıyor. Eser sonuçları gerekli olabilir ve asla yeterli değildir; kanıtın en zayıf olduğu yerler eşitlik ve kurumsal sonuçlardır.

## Bu kitlenin yanlış yaptığı şeyler

Eşitlik erişim demektir. Dijital Uçurum kavramı beceri ve sonuçları erişimle aynı listeye koyuyor ve Adeniranye'nin çalışması kapasitenin kurum yaşı ve bölgeye göre farklılaştığını, yönetişim türünün ise hiçbir şeyi yordamadığını buldu.

Erişilebilirlik arayüzdeki bir kontrol listesidir. Değer duyarlı tasarım çalışması hiçbir kontrol listesinin çözemediği açıklanabilirlik ile yorumlanabilirlik arasındaki gerilimleri ortaya çıkardı.

Gizlilik bir rıza formudur. Tasarım çalışması öğrencilerin ve öğretim elemanlarının aynı veriden zıt şeyler istediğini buldu ve yönetişim derlemesi özerkliği kanıt olgunluğuna bağlıyor.

Güvenlik, modelin zararlı istekleri reddetmesi demektir. Pedagojik güvenlik aşırı güveni, kavram yanılgısı pekiştirmeyi ve özerklik kaybını kapsar; bir ret testi bunlara dokunmaz.

Tek bir yöntem soruyu yanıtlar. Yöntemler sentezi o dört özelliğin birbirine karşı takas edildiğini açıkça söylüyor.

## Size geri dönecek itirazlar

**"Eşitliği tartışma bölümünde ele alacağız."** Öyleyse analiz planınız onu test edemez. Alt grup karşılaştırmasını şimdi adlandırın, yoksa bulgu veri kapandıktan sonra gelir.

**"Örneklemimiz alt grup analizi için çok küçük."** Öyleyse neyi desteklediğini söyleyin ve içinde kimlerin olduğunu bildirin. Gücü yetersiz bir örneklemden gelen boş alt grup sonucu eşitlik kanıtı değildir.

**"Erişilebilirlik testi engelli öğrenci ofisinin işi."** Onların incelemesi uyumu kapsar. Bir öğrenenin etkinliğinizin içinde bildiğini gösterip gösteremeyeceği bir tasarım sorusudur ve yukarıdaki tasarım çalışması öğrencileri bu yüzden odaya koydu.

**"Veri kimliksizleştirildi, yani gizlilik halledildi."** Tasarım çalışmasının gerilimleri kimlik belirticilerle değil kontrol ve görünürlükle ilgiliydi. Öğrenciler duyuşsal verilerini kimin ve neden gördüğünü bilmek istedi.

**"Güvenlik paketimiz geçiyor."** Hangi turlarda? SafeTutors öğretim modellerinin uzun konuşmalar boyunca bozulduğunu buldu; bu da öğrencilerinizin gerçekte kullanacağı uzunluktur.

## Bu hafta ne yapmalı

**1.** Analiz planına, hangi gruplar ve hangi sonuç olduğunu adlandıran bir alt grup paragrafı ekleyin.

**2.** Arayüz kesinleşmeden önce engelli öğrenenlerle ya da onları destekleyen personelle bir tasarım oturumu ayarlayın.

**3.** Gizlilik kararını sahibi olan bir cümle olarak yazın: ne toplanıyor, kim görüyor, kim durdurabilir.

**4.** Kendi dersinizde on karşıt konuşma turu tasarlayın ve bunları sisteme karşı çalıştırın.

**5.** Analiz klasörüne kaynağa bağlı bir tablo ya da kodlanmış alıntı kümesi gibi incelenebilir bir eser ekleyin.

## Bundan sonra nereye bakmalı

[[evaluating-ai-interventions-methods|YZ müdahalelerini değerlendirme: yöntemler]] ölçütler ve tasarım üzerine eşlik eden sayfadır. [[top-10-findings-ai-education-instructors|Eğitmenler için En Önemli 10 Bulgu]] bu kısıtları 9. ve 10. bulgularda taşıyor, [[addressing-common-misconceptions-ai-education|Eğitimde YZ Hakkındaki Yaygın Yanılgıları Ele Alma]] paydaş itirazlarını işliyor ve [[research-gaps-aied|AIED'de Araştırma Boşlukları]] kanıtın eksik olduğu yerleri listeliyor.
