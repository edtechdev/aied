---
title: Öğrenmenin Aktarımı
created: "2026-10-14T21:55:00-04:00"
type: concept
foundations: [cognitive-offloading]
pedagogy: [desirable-difficulties, metacognition, scaffolding, transfer-of-learning]
technology: [intelligent-tutoring]
level: [k 12]
confidence: high
assessment: [feedback-uptake]
connected_faqs: [introduce-and-fade-ai-assistance, check-learning-after-ai-feedback]
translation_of: concepts/transfer-of-learning
source_updated: "2026-12-24T09:19:38-05:00"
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
connected_concepts: [pedagogical-patterns, metacognition, desirable-difficulties, cognitive-offloading, scaffolding, sociocultural-learning, intelligent-tutoring, k-12, self-regulated-learning, learning-theories, productive-failure, feedback-uptake]
connected_articles: [ai-particle-physics-education-redesign-2026, ai-speaking-practice-communicative-readiness-2026, aifred-desk-robotic-ai-guidance-2026, awosiji-residual-competence-transfer-ai-mediated-learning-2026, chen-communicative-readiness-llm-language-teaching-2026, cognitive-offloading-speedup-illusion, cognitive-washout-ai-skill-decay-2026, educational-llm-alignment, error-based-instruction-challenge-ai-stem-2026, huang-structured-genai-l2-writing-transfer-2026, layer-sensitive-cognitive-offloading-writing-2026, learnity-graphs-lifelong-learning-framework-2026, lu-ai-mediated-feedback-feedbackwriter-rct-2026, puech-pedagogical-steering-llm-productive-failure-2025, rachatasumrit-example-problem-ratio-2026, sheeba-sisly-affective-preparation-l2-writing-2026, shi-genai-experiential-learning-management-education-2026, stanford-evidence-base-ai-k12-2026, vibe-compiler-metacognition-genai-agency-2026, wan-ai-radiology-education-meta-analysis-2026, yan-agentivism-learning-theory-ai-2026, young-people-learning-generative-ai-rapid-review-2026]
updated: "2026-12-26T02:59:36-05:00"

---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> **Öğrenmenin Aktarımı** — bir bağlamda (ör. bir YZ aracıyla pratik) edinilen bilgi veya becerilerin, farklı bir bağlamda (ör. aracı olmadan bağımsız performans) ne ölçüde sürdüğü ve uygulandığı. [[ai-education|Eğitimde YZ’de]] aktarım merkezî açık sorudur: öğrencilerin YZ araçlarıyla *gösterdiği* performans kazanımlarının, onlar *olmadan* gösterabilecekleri kalıcı öğrenmeye dönüşüp dönüşmediği.

## Düşünülmesi Gereken Sorular

- İşte çarpıcı bir örüntü: öğrenciler YZ destekli görevlerde sıklıkla anında kazanımlar gösterir, ama YZ kaldırıldığında bu kazanımlar yok olabilir — hatta tersine dönebilir. Açıklamaları okumadan önce, o anda açıkça yardım eden bir aracın neden sonunda öğrencileri onsuz daha kötü durumda bırakabileceğini düşünüyorsunuz?
- Bir öğretmen, hesap makinesi veya asistanla yapmayı öğrendiğiniz ve sonra tek başınıza yapmak zorunda kaldığınız bir şeyi hatırlayın. Beceri aktarıldı mı, yoksa yardıma bağımlı mı hissettiniz? İyi aktarılan deneyimler ile aktarılmayanlar arasında farklı olan neydi?
- Yaygın bir sezgidir ki "pratik pratiktir" — bir görevi yardımla yapmak, onu tek başına yapmakla aynı beceriyi inşa eder. Bu sezgi nerede yanıltıcı olabilir, özellikle yardım sizi sürecin içinden geçirmek yerine muhakemeyi sizin yerinize tamamlayan bir YZ olduğunda?
- "Bir teknolojinin içindeki etkiler" ile "onun etkisi" ayrımı şudur: aracı kullanırken daha iyi performans göstermek ile onsuz daha yetkin hale gelmek. Eğitimci, tasarımcı veya öğrenciyseniz, bunlardan hangisi gerçek hedefiniz ve bunu başardığınızı nasıl anlardınız?
- Kanıt, ne kadar bilişsel işi devrettiğinizin önemli olduğunu düşündürür: dilbilgisi gibi yüzeysel görevleri dış kaynaklığa yüklemek, derin muhakeme ve yapıyı devretmekten daha az aktarımı zedeler. Bir ödevde en son YZ kullandığınız zamanı düşünün. Hangi "katmanı" devrettiniz ve seçiminiz neyi hatırlayacağınız hakkında ne öngörüyor?
- Olumlu aktarımı destekleyebilecek bazı koşullar vardır: [[pedagogy|pedagojik]] [[guardrails|güvenlik rayları]], sönen destek, öğrenenin hazırbulunuşluğuna kalibrasyon. Bir YZ öğrenme aracı tasarlıyor (veya onun kullanıcısı) olsaydınız, kullanım sırasındaki kazanımların onsuz kalıcı bir yeteneğe dönüşmesini sağlamak için ısrarla neyi şart koşardınız?

## Giriş

Öğrenmenin aktarımı eğitim [[research-methods-aied|araştırmasında]] temel bir kaygıdır ve YZ araçları bunu acil hale getirmiştir. Eğitimde YZ çalışmalarında belgelenen tanımlayıcı ampirik örüntü bir **aktarım paradoksudur**: YZ kullanan öğrenciler YZ’nin erişilebilir olduğu görevlerde tipik olarak anında, ölçülebilir kazanımlar gösterir, ama YZ kaldırıldığında ve öğrencilerin anlayışı bağımsız olarak göstermesi gerektiğinde bu kazanımlar sıklıkla sürdürülemez — hatta tersine döner. Bu örüntü, iş başındaki mekanizmalar olarak [[cognitive-offloading|Aşırı Bel Bağlama]], Bilişsel Yük Kuramı ve [[metacognition|metabiliş]] sorumlu tutar ve [[intelligent-tutoring|YZ Öğreticilik]] tasarımına ilişkin tartışmalarla doğrudan bağlantılıdır.

Hazırbulunuşluk aktarım değildir: YZ destekli konuşma pratiği, insanlarla konuşma [[anxiety-and-stress|kaygısında]] düşüş ve insanlarla iletişim kurma isteğinde yükseklikle ilişkilidir; ancak her iki çalışma da insan konuşmasını gözlemlememiştir; YZ provasından insan iletişim yeteneğine giden yol, test edilmemiş bir pedagojik öneri olarak kalmıştır ([[ai-speaking-practice-communicative-readiness-2026|Wang ve Li (2026)]]).

### Aktarım paradoksu

YZ kullanan öğrenciler, YZ’nin erişilebilir olduğu görevlerde tipik olarak **anında, ölçülebilir kazanımlar** gösterir. Ancak YZ kaldırıldığında:

- Etkiler **karışık veya olumsuz** hale gelir
- Kazanımlar sıklıkla **aktarımı başarısız olur** değerlendirilmemiş bağlamlara
- Öğrenciler bağımsız muhakemenin pahasına **araca bağımlı** hale gelebilir

[[stanford-evidence-base-ai-k12-2026|K-12’de YZ’ye ilişkin Stanford Kanıt Tabanı]] derlemesinde sentezlenen kanıt tabanı, alanlar boyunca tutarlıdır:

| Çalışma | Bağlam | Anında Etki | Aktarım Etkisi | Mekanizma |
|---|---|---|---|---|
| Bastani ve ark. (2025) | [[secondary-education|Lise]] matematiği | Daha yüksek pratik notları | Kitapsız finallerde **yaklaşık %17 daha kötü** | Genel amaçlı sohbet robotu işi yaptı |
| Chen ve ark. (2025) | [[cs-education|Programlama]] ödevi | Daha yüksek ödev puanları | Yardımsız sınavlarda **iyileşme yok** | [[llm|büyük dil modelleri]]-Öğretici problemleri öğrenciler için çözdü |
| Lehmann ve ark. (2025) | Programlama | Daha fazla konu işlendi | **Anlayışı zararlı**; boşlukları genişletti | Düşük ön bilgiye sahip öğrenenler için genel YZ |
| Stadler ve ark. (2024) | Akademik araştırma | Daha hızlı görev tamamlama | Aramaya karşı **daha düşük nitelikli muhakeme** | Azalmış bilişsel [[student-engagement|angajman]] |
| Kosmyna ve ark. (2025) | Kompozisyon yazma | Daha yüksek kompozisyon niteliği | Kendi alıntılarının **%83’ü hatırlayamadı** | Yazarlığın dış kaynaklığa yüklenmesi |

Beş çalışmanın tamamı, genel amaçlı YZ müdahale olduğunda **olumsuz veya sıfır aktarım** örüntüsü gösterir.

### Aktarımı zayıflatan mekanizmalar

**Üstbilişsel yerinden edilme.** Muhakemeyi tamamlayan YZ, öğrencilerin kendi anlayışlarını izleme ve strateji seçme olanaklarını azaltır. YZ kullanan öğrenciler, sorgulandıklarında cevaplarını açıklamada daha yeteneksizdi. Bu, öz izleme üzerine [[metacognition|metabiliş]] araştırması ve [[vibe-compiler-metacognition-genai-agency-2026|yapılandırılmış kursların üstbilişsel yetkinliği artırırken ham LLM asistanlarının artırmadığına ilişkin kanıtla]] bağlantılıdır.

**Üretken yükün baskılanması.** Genel amaçlı YZ yalnızca dışsal (dikkat dağıtan) bilişsel yükü değil, *üretken* yükü de azaltır — kalıcı bilgiyi kodlayan üretken zihinsel emeği. Daha kolay pratik daha iyi hissettirir ama daha zayıf izler depolar. [[cognitive-load-theory|Bilişsel Yük Kuramına]] ve [[stanford-evidence-base-ai-k12-2026|öğreticiliğe özgü YZ ile genel YZ arasındaki]] ayrıma bakın.

**Aşırı bel bağlama / uzmanlık ters çevirmesi.** Kendilerine cevaplar verilen acemiler şema inşa etmez. Genel YZ cevaplar sağlar; etkili öğreticilik yapılandırılmış rehberlik sağlar. Acemilere uzman düzeyinde kısayollar verildiğinde öğrenme aksamış olur — [[desirable-difficulties|i̇stenen zorluklar]] ilkesinin tersi.

**Araca bağımlı performans.** Öğrenciler, alan genellemesi inşa etmek yerine YZ aracının özgün imkânlarına göre optimize edebilir ([[prompt-engineering|istek metni mühendisliği]], üretilen kod yapısına bel bağlama) — üretken görünen ama kalıcı öğrenmeyi yerinden eden bir [[cognitive-offloading-speedup-illusion|bilişsel dış kaynaklığa yükleme]] biçimi.

**Toplumsal ayrışma.** Bir LLM ortağı, sonraki tura kadar amaç, ilişki veya hesap verebilirlik taşımadan bir konuyu sürdürebilir, takip soruları sorabilir ve bir rolü simüle edebilir; bu yüzden [[chen-communicative-readiness-llm-language-teaching-2026|Chen ve Faya-Ornia (2026)]] YZ konuşmasını yarı özgün olarak adlandırır ve toplumsal bağlamı modaliteden, ortamdan ve zamandan ayrı bir aktarım boyutu olarak ele alır. Bu yüzden içerikte eşleşen bir görev, bir insana hâlâ uzun bir aktarım mesafesidir.

Korumalı bir sınıf da yanlış alışkanlık öğretebilir: [[shi-genai-experiential-learning-management-education-2026|Shi, Dai ve Zhang (2026)]], kuralları önceden sabitlenmiş [[simulation|simülasyonların]] belirsizliği süzerek kurala uymayı pekiştirdiğini; bu nedenle içinde oluşan karar alışkanlıklarının, öğrenciler gerçek ortamlarda çatışan çıkarlar ve eksik bilgiyle karşılaştığında bilişsel bir yük haline gelebileceğini uyarır.
**Katmana duyarlı dış kaynaklığa yükleme ve aktarım.** [[layer-sensitive-cognitive-offloading-writing-2026|Chen (2026)]], Salomon, Perkins ve Globerson’ın "teknolojinin içindeki etkiler ile onun etkisi" ayrımını [[generative-ai|GenAI]] destekli yazmada doğrudan test eder: sekiz haftalık bir yarı-deneysel çalışma, açık YZ işbirliğinin desteklenen yazma performansını en üst düzeye çıkardığını ama YZ’siz bağımsız yakın aktarım sonuçlarını en *düşük* düzeyde bıraktığını; yansımayla sınırlandırılmış desteğin ise bağımsız yetkinliği koruduğunu bulmuştur. Daha derin dış kaynaklığa yükleme katmanları (muhakeme, yapı) yüzeysel katmanlardan (dilbilgisi) daha kötü aktarımı öngörmüştür. Bu, YZ’nin *içindeki* destek performans kazanımlarının *onun etkisi* bağımsız performansa aktarılmadığına ilişkin doğrudan sınıf kanıtıdır — ve aktarımı şekillendiren şeyin YZ kullanılıp kullanılmadığı değil, devrin derinliği olduğunu gösterir.

**İkinci bir yarı-deneysel çalışma örüntüyü ikinci dil yazmada yineler.** [[huang-structured-genai-l2-writing-transfer-2026|Huang (2026)]], dört aşamalı bir YZ yazma paketini izleyen 373 üniversite öğrencisinin, gecikmeli ve YZ’siz bir tartışmacı kompozisyonda yapısız YZ kullanıcılarını geride bıraktığını; yapısız erişimin ise gecikmiş bir avantaj üretmediğini bulmuştur.

Tamamlayıcı, karışık gibi görünen bir örnek [[physics-education|fizik]] alanından gelir: Bochum Ruhr Üniversitesi’nin giriş düzeyi nükleer ve parçacık fizik kursunun yeniden tasarımında ([[ai-particle-physics-education-redesign-2026|Mikhasenko ve ark., 2026]]) öğrenciler işbirlikçi, kaynak zengini araştırma problemlerini YZ desteğiyle başarıyla tamamlamış; ancak aynı öğrenciler geleneksel yardımsız bir yazılı sınavda 80 üzerinden ortalama 20,6 almış ve ciddi çaba gösteren birkaçı standart hesaplamaları tamamlayamamıştır. Yazarlar bunu, yardımlı performansın kendiliğinden istenmeyen performansa aktarılmadığına ilişkin kanıt olarak okur ve çözümlerini bilinçli tasarımdır: yazılı sınavı tek not belirleyici yapmak, çözümlü problemleri önceden yayımlamak ki sınıf zamanı hazırlıklı tartışmaya dönüşsün ve keşif amaçlı YZ’ye izin verilen çalışmanın çevresine ön koşul hazırlığı, [[worked-examples|çözümlü örnekler]] ve pekiştirme eklemek.

Bunun ayna görüntüsü, bir yeteneğin hiç oluşmadığı ya da kullanılmadan köreldiği [[deskilling|beceri körelmesidir]].

## Olumlu aktarımı destekleyen koşullar

Sınırlı kanıt, aktarımın şu durumlarda mümkün olduğunu düşündürür:

- **Pedagojik koruyucu raylar vardır** — adım adım ipuçları, [[misconceptions|yanlış kanı]] hedefleme, [[socratic-method|Sokratik sorgulama]] (Bastani ve ark., 2025 öğreticilik varyantı)
- **Geleneksel stratejiler korunur** — YZ kullanımıyla eşlenen not tutma tutmayı iyileştirmiştir (Kreijkes ve ark., 2026)
- **YZ, [[summative-assessment|toplayıcı]] değil [[formative-assessment|biçimlendirici]] pratik için kullanılır** — değerlendirme sırasında değil, öğrenme sırasında iskeleleme
- **Pratik biçimi, aktarılan bilgiyle eşleşir.** [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit, Koedinger ve Carvalho (2025)]], hatırlama pratiği kazanımlarının sıklıkla tanıdık olmayan problemlere aktarılamadığını — bir prosedürün belleğini güçlendirdikleri ama yeni bağlamlarda kullanımını mümkün kılmadıklarını — ve yeni uygulamalara kalıcı genelleşmenin pratiği beceri çıkarımını destekleyen çözümlü örneklerle eşlemeyi gerektirdiğini bulur; dolayısıyla en uygun örnek–problem oranı, içeriğin sözümona bir bilgi mi yoksa genelleştirilebilir bir beceri mi olduğuna bağlıdır.
- **Öğrenen uzmanlığı kalibre edilir** — araç, varsayılan olarak tam desteğe dönmek yerine desteği hazırbulunuşluğa uyarlar

- **Öğrenmeyi yardımdan ayıran ölçüt olarak aktarım.** [[yan-agentivism-learning-theory-ai-2026|Yan ve Gašević (2026)]], insan–YZ öğrenme kuramlarını azalan destek altında aktarım etrafında kurar: yardımlı performans, yalnızca destek geri çekildiğinde yetenek sürdüyorsa öğrenme sayılır; bu da aktarımı birçok sonuçtan biri değil, test haline getirir. Önermeleri yöneldir: YZ destekli çalışma sırasında kaynak denetimi veya gerekçelendirme istemek gecikmiş performansı iyileştirmeli, yeniden yapılandırma olmadan tekrarlanan düşük sürtüşmeli devir ise öğrenenlerin kendi yetkinliklerine ilişkin kalibrasyonunu zayıflatmalıdır.
- **Rehberlik işle eş konumdadır.** Yukarıdaki tablodaki olumsuz aktarım örüntüsüne karşın, 36 katılımcılı bir karşılaştırmada [[educational-robotics|masa robotu]] tarafından desteklenen [[learners|öğrenenlerin]] yardım geri çekildiğinde puanlarını 10 üzerinden 7,0 düzeyinde tutarken, ChatGPT destekli öğrencilerin 10 üzerinden 4,4’e düştüğü görülmüştür; %60 daha yüksek bir kısa dönem aktarım puanı ([[aifred-desk-robotic-ai-guidance-2026|Orlando ve ark. (2026)]]). Sonuç, görevden yaklaşık 35 dakika sonra ölçülen kısa dönem aktarımdır; gecikmiş tutum testi yoktur ve tek bir kampüste 36 katılımcıyla yürütülmüştür.

Bu, pedagojik koruyucu raylara sahip öğreticiliğe özgü araçların genel amaçlı [[conversational-ai|sohbet robotlarını]] geride bıraktığını gösteren [[intelligent-tutoring|YZ Öğreticilik]] araştırmasıyla ve yetkinlik arttıkça desteği söndürmeye ilişkin [[scaffolding|i̇skeleleme]] ilkeleriyle uyumludur.

### Yanıtsız sorular

1. **Zaman ölçeği:** Aktarım haftalar/aylar süren kullanımla iyileşir mi, yoksa bağımlılık derinleşir mi?
2. **Alan farkları:** Aktarım iyi yapılandırılmış alanlarda (matematik) mi kötü yapılandırılmış alanlara (yazma) göre daha mı iyi?
3. **Bireysel farklar:** Yüksek [[prior-knowledge|önceki bilgi]] sahip öğrenciler acemilere göre daha az aktarım kaybı mı yaşar?
4. **Beceri düzeltme:** Açık "YZ-kapalı" pratik seansları araç bağımlılığını tersine çevirebilir mi?

Zaman ölçeği sorusunun artık bir biçimselleştirmesi var. [[cognitive-washout-ai-skill-decay-2026|Yajee (2026)]], yardım çekildikten sonraki aralığı bilişsel yıkanma olarak adlandırır ve ona dört aday sonuç verir: esnek geri sıçrama, kısmi plato, gizil iskele ve aşırı toparlanma. Makale, ciddiyeti belirleyen şeyin geri döndürülebilirlik olduğunu savunur ve bunu ölçmek için ön kayda açık üç kollu, yirmi iki haftalık bir protokol önerir. Yukarıdaki çalışmalar aktarımı yardım sona erdikten saatler sonra sınamıştı; dolayısıyla sonraki haftalar, ilk açık sorunun gerçekten ölçülmemiş kısmıdır.

Boşluk yalnızca yukarıdaki çalışmalarla sınırlı değildir. GenAI destekli [[writing-education|akademik yazma]] üzerine 41 ESL/EFL çalışmasının bir derlemesi, yansıtıcı kazanımların kalıcı olup olmadığını denetlemek için gecikmeli son test kullanan yalnızca bir çalışma (Tekir) bulmuş, aracın çekilmesinden sonra kazanımların sürdüğünü gösteren hiçbir çalışma bulmamıştır. Dahil edilen başka hiçbir çalışma, model ortadan kalktıktan sonra aynı yazarlara geri dönmez; dolayısıyla bu alanda çekilme sonrası aralık seyrek ölçülmüş değil, ölçülmemiştir ([[indongo-ithindi-srl-genai-academic-writing-review-2026|Indongo ve Ithindi, 2026]]).

Aracın çekilmesinden sonra aynı yazarlara geri dönen 60 öğrencilik bir ikinci dil yazma yarı-deneysel çalışması vardır: ChatGPT ve Grammarly erişiminden önce iki hafta duyuşsal hazırlık alan bir sınıf, araçlar kaldırıldıktan dört hafta sonra son test yazma puanının yaklaşık %94’ünü korumuştur ([[sheeba-sisly-affective-preparation-l2-writing-2026|Sheeba Sisly ve ark., 2026]]). Tasarım duyuşsal hazırlığı araç erişimiyle birlikte paketlemiş ve bütün sınıfları atamıştır; bu yüzden korunan düzey, YZ’nin tek başına katkısını değil bir paketi betimler.

**Aracı çekmek görevi değil koşulları değiştirir; bu yüzden aynı görevde yeniden test bağımsızlığı ölçer, aktarımı değil.** [[awosiji-residual-competence-transfer-ai-mediated-learning-2026|Awosiji (2026)]], YZ aracılı öğrenmeyi kalıntı yeterlikle puanlamayı önerir: YZ kaldırıldıktan sonraki bağımsız performans, bir başlangıç düzeyine göre referanslanır ve dört düzeyden birinde raporlanır. Yalnızca dıştaki ikisi, yakın ve uzak aktarım, dar anlamda aktarımdır; ilk ikisi çekilmeyi ve gecikmeyi sınar. Aynı muhasebe bağımlılığı ölçülebilir bir şeye dönüştürür, çünkü iki öğrenen yardımlıdan bağımsıza geçişte aynı düşüşü gösterirken biri yardımsız ölçümde çok daha fazla kazanmış olabilir. Verisi olmayan kuramsal bir makaledir ve katkısı, herhangi bir programın kalıntı yeterlik ürettiğine dair kanıt değil, bu muhasebedir.

Diller arası aktarım, kayıttaki en ince biçimdir. Suudi Arabistan’da on beş haftalık bir [[english-education|EAP]] çalışmasında, tartışma stratejilerinin Arapçaya taşındığı iddiası kodlanmış 330 [[reflection|yansıtmanın]] 18 [[self-report-measures|öz bildirimli]] bölümüne dayanmış ve bunu denetlemek için birinci dilde hiçbir tartışma görevi yürütülmemiştir; kanıtı sağlayan aynı günlükler yansıtma yönergesini de sağlamıştır. Öz bildirimli aktarım, öğrenenlerin ne yaptıklarına inandıklarına dair bir ifadedir ve genellemeyi, bir öğrencinin yansıtmanın ne içermesi gerektiğini öğrenmesinden ayıramaz ([[ahmed-ai-supported-argumentation-saudi-english-2026|Ahmed ve ark., 2026]]).

**Puanı yükselten yardım, kendi kaldırılışını atlatamayabilir.** [[wan-ai-radiology-education-meta-analysis-2026|Wan ve ark. (2026)]], YZ destekli radyoloji öğretimine ilişkin 23 randomize denemeyi havuzlayarak kısa vadeli test performansında büyük bir kazanç buldu (g = 0,96, %95 GA 0,75–1,16); ancak aracın kendisi olmadan yorumlamayı değerlendiren yalnızca dört deneme (252 öğrenen) vardı ve bunlar havuzlanamayacak kadar heterojendi (I² = %89,5; öngörü aralığı −0,60 ila 3,07). Yazarlar, alanın ölçmediği sonuç olarak kalıcılığı ve yardımsız aktarımı adlandırır.

### İlgili kavramlarla bağlantılar

Öğrenmenin aktarımı [[metacognition|metabiliş]] (anlayışın öz izlenmesi), Bilişsel Yük Kuramıyla (üretken ve dışsal yük), [[desirable-difficulties|i̇stenen zorluklar]] (üretken zorlanma), [[scaffolding|i̇skeleleme]] (sönen destek), [[cognitive-offloading|Aşırı Bel Bağlamayla]] (araca bağımlılık) ve [[sociocultural-learning|sosyokültürel öğrenme]] (genel amaçlı YZ’nin öğrenciler için işi tamamlayarak GYÇ’nin dışında işlemesi) bağlantılıdır. Yardımlı performans ile gerçek öğrenme arasındaki köprüdür — [[stanford-evidence-base-ai-k12-2026|Walker (2026)]] ile [[intelligent-tutoring|YZ Öğreticilik]] etkililiği için merkezî soru arasındaki ayrım.

**İkinci YZ'siz test bir derlemeden değil, bir sınıf çalışmasından gelir.** [[error-based-instruction-challenge-ai-stem-2026|Agastine ve Badhri Narayanaa (2026)]], YZ kaldırılmış gecikmeli aktarımı önceden atanmış 12 fizik sınıfında ölçtü: 480 öğrencinin 459'u YZ'siz testi tamamladı ve hata eleştirisi koşulu, herhangi bir tek sınıf dışlandığında da geçerli kalan sınıf düzeyinde bir avantajı korudu. Tasarım randomize değildir; bu yüzden tahmin başlangıç düzeyi düzeltmesine ve sınıf düzeyinde modellemeye yaslanır, ama hata eleştirisi çalışmasının araçtan öteye taşınıp taşınmadığını sınamaya yönelik az sayıdaki girişimden biridir.

## Örneği değiştirin ve ipucunu ayrı değerlendirin

Güçlü bir revizyon, bir öğrenenin öneriyi özgün koşullar altında [[feedback-uptake|nasıl kullandığını]] gösterir. Bir ekonomi denemesinde [[lu-ai-mediated-feedback-feedbackwriter-rct-2026|Lu ve meslektaşları (2026)]], revizyonlarda YZ destekli eğitmen yorumları lehine bir avantaj bulmuştur ki bu avantaj son testte görünmemiştir.

Bir öğrenci [[check-learning-after-ai-feedback|yeni bir problemde]] zorlanırsa yalnızca ipucunu geri koyun. Başarı, ilkenin ne zaman uygulanacağını tanımadaki güçlüğe işaret edebilir. İpucu az işe yarıyorsa yardım olmadan tanıdık bir probleme dönün. Orada da zorlanan bir öğrenci ilkenin kendisiyle daha fazla pratiğe ihtiyaç duyabilir.

## Uygulama için çıkarımlar

Eğitmenler yardımsız bir görevi dersin sonradan eklenen bir parçası değil, notlandırılan bir bileşeni yapabilir. Yazılı sınavı tek not belirleyici yapan fizik kursu tasarım hamlesidir; çünkü yardımlı çalışma istemsiz hesaplamaya taşınmamıştı.

Değerlendirme tasarımcıları her kilit görevin araçsız bir sürümünü tutup ayrı puanlayabilir; çünkü çekilmeden sonraki yeniden test aktarımı değil bağımsızlığı ölçer. Yakın ve uzak aktarım, gecikme ve basit çekilme bir öğrencinin neyi koruduğuna dair ayrı iddialardır.

Öğretim tasarımcıları bir pratik dizisi içinde araca ne yapmaya izin verileceğini sınırlayabilir. Öğrenenler dilbilgisi kontrolleri ve ipuçları isteyebilsin, araç akıl yürütme ve yapının dışında kalsın; çünkü yazma çalışmasında devrin derinliği daha kötü bağımsızlıkla birlikte gitmişti.

Öğretmen eğitimcileri öğrencinin kendi kendini izlemesini açık bir öğretim nesnesi yapabilir; çünkü yerinden edilen üstbiliş, sönümün arkasındaki adı geçen bir mekanizmadır. Öğrencileri bir araca danışmadan önce bir cevabı yeniden kurmaya yöneltmek, yardımlı çalışmanın ortadan kaldırdığı izlemeyi çalıştırır.

Araştırmacılar, araç hazırken alınan bir puanla durmak yerine gecikmeli bir son test ve bir çekilme aralığı tasarlayabilir. Yazma derlemesinde dahil edilen hiçbir çalışma model gittikten sonra aynı yazarlara geri dönmemiştir.

## Yaygın yanlış anlamalar

**“YZ destekli görevlerdeki kazanımlar aktarılabilir öğrenmeyi gösterir.”** Kanıtın bulduğu örüntü bunun tersidir: burada sentezlenen **beş çalışmanın tümü**, müdahale genel amaçlı YZ olduğunda **olumsuz ya da sıfır aktarım** bildirmiştir; alıştırma notları daha yüksek olan lise [[math-education|matematik]] öğrencileri kapalı kitap finallerinde **yaklaşık %17 daha kötü** puan almış ve bir kompozisyon yazma çalışmasında öğrencilerin **%83’ü kendi alıntılarını hatırlayamamıştır**. Anlık destekli performans, mevcut en az aktarılabilir ölçüdür.

**“Bir öğrenci bunu YZ ile yapabiliyorsa, yapabiliyordur.”** Bu, başarısızlığın yokluğu değil tanımıdır. Aktarım, yeteneğin desteğin kaldırılmasından sonra varlığını sürdürmesini gerektirir ve kaldırmayı sınayan çalışmalar yeteneğin araçta olduğunu bulmuştur. Akıl yürütme başka bir yerde yürütülürken bir yapıt üretebilen öğrenen, farklı bir beceride eğitilmiştir: aracı işletmek.

**“Aktarım daha yetenekli modellerden gelir.”** Aktarım, onu üreten koşullardan gelir: alıştırmanın genelliği, bağlamların değişkenliği ve öğrenenin akıl yürütmeyi kendisinin üretme derecesi. Model yeteneği destekli performansın tavanını yükseltir ve model gittikten sonra kalan şey için özel olarak hiçbir şey yapmaz.

**“Rehberlik aktarımı her zaman destekler, dolayısıyla daha çok rehberlik daha iyidir.”** Akıl yürütmeyi kendisi yürüten rehberlik, aktarımın bağlı olduğu sürecin yerine geçer. Ayrım, öğrenenin sonraki adımı üretmesini sürdüren yardım ile o adımı onun yerine üreten yardım arasındadır; o çizginin aktarım tarafında yalnızca birincisi vardır.
