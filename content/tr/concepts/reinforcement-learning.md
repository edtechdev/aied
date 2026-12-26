---
title: Pekiştirmeli Öğrenme
created: "2026-10-14T21:26:00-04:00"
type: concept
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer]
pedagogy: [active-learning, scaffolding]
technology: [adaptive-learning, intelligent-tutoring, llm, personalized-learning]
ethics: [pedagogical-safety]
level: [special education, k 12, higher ed]
confidence: medium

translation_of: concepts/reinforcement-learning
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
connected_concepts: [intelligent-tutoring, student-experience, stem-education, self-regulated-learning, scaffolding, active-learning, edtech-platform, higher-ed, learning-analytics, open-source, pedagogical-safety, llm-training-and-fine-tuning, ai-technologies]
connected_articles: [history-aware-student-simulation, q-learning-lab-rl-teaching, singh-eduqwen-pedagogical-rl-2026, residencyrl-clinical-rl-training-2026, learnlm-improving-gemini-learning, adaptive-scaffolding-cognitive-engagement-its, riedmann-reinforcement-learning-education-review-2026]
updated: "2026-12-26T02:59:36-05:00"

---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> **Pekiştirmeli öğrenme**, YZ öğretmenlerini ve ajanları ödül sinyalleri yoluyla eğitir: [[special-r1-rl-special-education|Lee (2026)]], [[singh-eduqwen-pedagogical-rl-2026|Singh (2026)]], [[pedagogical-safety-rl|Olukolaa and Rahimi (2026)]] ve [[ai-coaching-rl-skill-development|Wang (2026)]]; RL’yi güvenlik ve [[transfer-of-learning|beceri aktarımı]] dâhil [[pedagogy|pedagojik]] hedeflerle uyumlu hale getirir ([[intelligent-tutoring|akıllı özel öğretim]], [[agentic-ai|etmen YZ]]).

## Üzerinde Düşünülmesi Gereken Sorular

- Bir RL öğretmeni, bir ödül sinyalini en üst düzeye çıkararak ne yapacağını "öğrenir". Okumadan önce: bir ödülü en iyilemek için optimize eden bir YZ’de ne yanlış olabilir — özellikle ödül "öğrenci devam’a tıklıyor" ya da "şimdi doğru cevap" gibi bir şeyse?
- Sayfa, ödül tasarımının eğitim değerlerini kodladığını belirtir. Bir YZ öğretmeninin en üst düzeye çıkarması gereken ödülü belirtmeniz gerekseydi içine ne koyardınız — ve ödülünüz kazara neyi göz ardı eder ya da yanlış ödüllendirirdi?
- RL, ajanları tek cevaplar yerine uzun ufuklu karar dizileri yapmaya eğitir (hangi ipucu, zorluk ne zaman artırılır, nasıl hızlandırılır). Bu, safça ödüllendirebileceğiniz anlık doğruluktan nasıl farklı — ve bu fark öğrenme için neden önemlidir?
- Güvenlik kısıtları RL’ye bütünleştirilebilir; böylece ödül en iyilemesi, öğrenenin [[well-being|iyiliği]] pahasına gerçekleşmez. Ödülü en iyileyen bir öğretmenin sergileyebileceği, ancak pedagojik olarak aslında zararlı olacak bir "yardımcı" davranış düşünün (örneğin, tamamlanma oranını şişirmek için cevapları dağıtmak). Güvenlik çizginiz nerede olurdu?
- Ödül en iyilemesi, tasarıma bağlı olarak [[desirable-difficulties|verimli çabayı]] koruyabilir ya da yok edebilir. Deneyiminize göre, "öğrenci görevi tamamlıyor" ile "öğrenci öğreniyor" aynı şey mi? Birincisi için optimize edilmişken ikincisini baltalayan bir YZ’yi nerede gördünüz?

## Giriş

## Pekiştirmeli öğrenme AIED’de nasıl işler

Pekiştirmeli öğrenme (RL), istenen davranışı ödüllendirerek bir ajanı eğitir — ajan, deneme yanılma yoluyla birikimli ödülü en üst düzeye çıkaran bir politika öğrenir. [[ai-education|Eğitimde YZ’de]] RL, tek cevaplar değil karar dizileri yapmak zorunda olan öğretmen ajanlarını ve öğrenme arkadaşlarını eğitmek için kullanılır (hangi ipucu verilir, zorluk ne zaman artırılır, pratik nasıl hızlandırılır). Bu, uzun ufuklu pedagojik kararların önemli olduğu [[adaptive-learning|uyarlanabilir öğrenme]] ve [[intelligent-tutoring|akıllı özel öğretim]] için RL’yi uygun hale getirir.

## Belgelenen uygulamalar

- **Pedagojik olarak uyumlu RL.** [[singh-eduqwen-pedagogical-rl-2026|EduQwen]], cevap vermek yerine *yönlendiren* bir modeli eğitmek için bir RL-SFT-RL hattı kullanır ve ödülü pedagojik hedeflerle uyumlu hale getirir; [[special-r1-rl-special-education|Lee (2026)]], RL’yi [[special-education|özel eğitim]] için öğretmen tasarımına uygular.
- **Pedagojik öğretim takibi için RL, denetimli ince ayarı geride bırakıyor.** LearnLM’in eğitimi, tercih temelli RL’nin tek başına SFT’ye kıyasla belirgin biçimde daha etkili olduğunu bulmuştur; çünkü tercih yargıları, yalnızca öğretim etiketli denetimli verilerin kısmen karşıladığı, uzun konuşmalar boyunca bağlama bağlı ayrımları yakalar ([[learnlm-improving-gemini-learning|LearnLM Ekibi (2025)]]).
- **Güvenlik ve beceri aktarımı.** [[pedagogical-safety-rl|Olukolaa ve ark. (2026)]], güvenlik kısıtlarını RL temelli öğretmenliğe bütünleştirir; böylece ödül en iyilemesi öğrenenin iyiliği pahasına gerçekleşmez; [[ai-coaching-rl-skill-development|Wang ve ark. (2026)]], gerçek beceri gelişimini ve aktarımını destekleyen RL güdümlü koçluğu gösterir.
- **Bir ödülün dışarıda bıraktığı, kimin fayda gördüğünü şekillendirir.** [[adaptive-scaffolding-cognitive-engagement-its|Tithi ve ark. (2026)]], sınav puanı ve zaman etkinliği üzerinden ödüllendirilen bir derin RL öğretmeninin sonrası sınavda bir BKT sezgiseliyle eşitlendiğini (her biri için A = .58, 65.7 karşısında) ancak eğitim problemlerinin yalnızca %4’ünü yapıcı hatalı örnek onarımına ayırdığını ve [[prior-knowledge|önceden bilgisi]] yüksek öğrencileri tercih ettiğini bulmuştur.
- **Simülasyon ve pratik.** [[history-aware-student-simulation|Duan et al. (2026)]] ve [[q-learning-lab-rl-teaching|Jueng (2026)]], RL ve [[simulating-students|simüle edilmiş öğrenenleri]] [[pedagogical-agent|pedagojik ajanları]] eğitmek ve değerlendirmek için kullanır; RL’yi [[student-modeling|öğrenen modellemesi]] ve [[learning-analytics|öğrenme analitiği]] ile bağlar.

- **Uzun ufuklu, güvenlik ağırlıklı RL.** [[residencyrl-clinical-rl-training-2026|ResidencyRL (Liévin ve ark., 2026)]]; eş zamanlı [[conversational-ai|diyalog sistemlerinin]] ≤12 dönümlük ufuklarının çok ötesinde, 60 dönümlük tam klinik görüşmeleri tek başına en iyilemektedir ve güvenlikle uyumlu bir ödülle çelişkili simüle edilmiş hastalara karşı eğitim, teşis doğruluğunu 7.0% arttırmış ve gözden kaçırılan kırmızı bayrak oranlarını yaklaşık üçte bir oranında düşürmüştür.

## Alan boyunca kanıt

[[meta-analysis-systematic-review|PRISMA standardına uygun]] bir [[riedmann-reinforcement-learning-education-review-2026|eğitimde RL’nin sistematik incelemesi (Riedmann, Schaper ve Lugrin, 2025)]] 89 çalışmayı (2000–2024) sentezlemiş ve [[adaptive-learning|uyarlanabilir öğrenme]] ile [[intelligent-tutoring|öğretmenlik]] uygulamalarında özellikle STEM alanında (özellikle [[math-education|matematik eğitimi]]) yoğunlaşan keskin bir 2016 sonrası büyüme bulmuştur. Modelden bağımsız RL’nin (n = 72) hâkim olduğunu, Q-learning’in en yaygın algoritma olduğunu; yine de klasik RL’nin Derin RL’den daha tutarlı biçimde etkili olduğunu (anlamlı üstünlük gösteren makalelerin %61’ine karşılık %36’sı); uyumun içerik çizelgelemesine (n = 53) ve rehberliğe ilişkin mekanizmalara (n = 36) ayrıldığını ve RL’nin taban çizgilerini rehberlik üzerinde daha sık yendiğini; öğrenme kazancının — özellikle normalleştirilmiş öğrenme kazancının — en etkili ödül kaynağı olduğunu bildirir. İnceleme ayrıca, çalışmaların yarıdan fazlasının (n = 54) istatistiksel testten geçmediğini ve bu nedenle alanın büyümesinin yöntemsel titizliğini aştığını uyarır.

## AIED tasarımına bağlantı

RL, ajanın tek bir doğru yanıt değil uzun vadeli öğrenmeyi en iyilemek zorunda olduğu modern [[agentic-ai|etmen YZ]] ve [[intelligent-tutoring|akıllı özel öğretim]] tasarımının çoğunu besler. [[llm-training-and-fine-tuning|LLM eğitimi]] (eğitim yöntemi olarak RL), [[scaffolding|i̇skeleleme]] (verimli çabayı koruyan ödül tasarımı) ve [[self-regulated-learning|öz düzenlemeli öğrenme]] (öğrenenlerin kendi stratejilerini düzenlemelerine yardım eden ajanlar) ile bağlantılıdır. Ödül tasarımı eğitim değerlerini kodladığından, AIED’de RL araştırması [[pedagogical-safety|pedagojik güvenlik]] ile ve [[equity-in-ai-education|eşitlikçi]] öğretmen davranışının eşitlik kaygılarıyla sıkı biçimde bağlantılıdır.

## Uygulamaya Yönelik Çıkarımlar

Program liderleri bir satıcıya ya da geliştirme ekibine bir öğretmenin ödülünün hangi davranışları puanladığını sorabilir; çünkü ödül, tasarımın neye değer verdiğini ve neyi göz ardı ettiğini belirtir.

Öğretim tasarımcıları hedefi tamamlama ya da zaman etkinliği yerine öğrenme kazancına dayandırabilir ve politikanın koruması gereken yapıcı etkinliği adlandırabilir.

Program liderleri yerleştirme etkilerini önceki bilgiye göre kontrol edebilir; çünkü puan ve hız üzerinden ödüllendirilen bir politika desteği zaten iyi durumda olan öğrencilere yöneltebilir.

Eğitmenler güvenlik kısıtını öğretmenin ödüllendirildiği terimler arasında tutabilir; böylece katılım kazanımları öğrenenin iyi oluşunun önüne geçemez.

Öğretim tasarımcıları politikayı eğitildiği tam dizi boyunca değerlendirebilir; çünkü kısa dönüş puanları doğru görünse bile bir hedef uzun bir ufuk boyunca yanlış belirtilmiş olabilir.

Araştırmacılar bir çalışmanın ödül terimlerini raporlamasını ve bunları sınamasını isteyebilir; çünkü alan incelemesi birçok çalışmanın istatistiksel testi atladığını buldu.

## Yaygın yanlış anlamalar

**“Bir temel çizgiyi tutturmak, RL politikasının elde etmeye değer bir şey öğrendiği anlamına gelir.”** Ödülün karşılandığı anlamına gelir. Sınav puanı ve zaman etkinliği üzerinden ödüllendirilen bir derin RL öğretmeni, son testte bir BKT sezgiseliyle **eşitlenmiş (her biri için A = .58)** ama eğitim problemlerinin yalnızca **%4’ünü yapıcı hatalı örnek onarımına** ayırmış ve daha ucuz etkileşimi yeğlemiştir. Politika, karşılığını aldığı şeyi en iyilemiştir ve karşılığını aldığı şey üretken etkinliği dışarıda bırakıyordu.

**“Ödül fonksiyonu teknik bir ayrıntıdır.”** Pedagojik şartnamedir. Ödül neyi ağırlıklandırıyorsa politika onu yapacaktır; dolayısıyla puan, zaman etkinliği, katılım ve onarım arasında seçim yapmak, öğrenmenin ne olduğuna dair açık bir tutum gerektirir: bir sayı olarak kodlanmış bir [[curriculum-design|müfredat]] kararı.

**“Daha uzun ufuklar yalnızca daha iyidir.”** Daha kısa ufukların yapamadığını olanaklı kılar ve ödülün tüm dizi boyunca doğru olmasını gerektirir. [[residencyrl-clinical-rl-training-2026|ResidencyRL]], eş zamanlı diyalog sistemlerinin ≤12 dönümlük ufuklarının çok ötesinde **60 dönümlük klinik görüşmelerin** tamamını en iyiler; bu, yanlış belirlenmiş bir hedefin maliyetini düşürmek yerine yükseltir.

**“Öğretmenlik sıralı olduğu için RL uygun biçimdir.”** Sıralama gereklidir ve yeterli değildir; bağlayıcı kısıt ödülün geçerliliğidir. İyi belirlenmiş bir hedefe sahip zayıf bir politika, yanlış bir hedefe karşı güçlü bir politikayı geçer.
