---
title: Tasarım Temelli Araştırma
created: "2026-10-14T22:10:00-04:00"
type: concept
research_method: [literature review]
confidence: high
methods: [design-based-research, research-methods-aied]
translation_of: concepts/design-based-research
source_updated: "2026-12-15T07:57:47-05:00"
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
connected_concepts: [research-methods-aied, rct, quantitative-research, qualitative-research, mixed-methods-research, usability-research, learning-design, educational-measurement, learning-gains, limitations-in-aied-research, theory-development-aied, learning-sciences]
connected_articles: [ai-assisted-collaborative-learning-model-dbr, genai-literacy-training-teacher-education-dbr-2026, crompton-faculty-technology-integration-standards-2026, human-centered-ai-teacher-educators-2026, new-systems-of-learning-for-distance-learning-institutions-a-six-study-review-of, critical-thinking-genai-scaffolding, science-integrated-ai-literacy-curriculum-dbr-2026, play-ai-pre-k-kindergarten-ai-literacy-2026, yasar-llms-iterative-pedagogical-design-2026]
updated: "2026-12-26T02:59:36-05:00"

---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> **Tasarım temelli araştırma (TTA)** — otantik bağlamlarda bir eğitim müdahalesini yinelemeli biçimde tasarlayan, uygulayan ve geliştiren; kullanılabilir bir yapıt ve doğrulanmış tasarım ilkelerinin her ikisini de üretmek üzere teori, tasarım ve gerçek dünya uygulaması arasında döngü kuran yöntemsel bir yaklaşımdır. [[ai-education|Eğitimde yapay zeka]] bağlamında TTA, sınıfların dağınık gerçekliğinde işe yaraması gereken YZ öğrenme ortamları, [[pedagogy|pedagojik]] modeller ve [[teacher-role|öğretmen]] eğitimi programları geliştirmek için tercih edilen yöntemdir — [[rct|deneylerin]] nedensel denetimini ekolojik özgünlük ve yinelemeli geliştirmeyle takas eder.

## Düşünülmesi Gereken Sorular

- Tasarım temelli araştırma bir müdahaleyi gerçek sınıflarda yinelemeli biçimde tasarlar, uygular ve geliştirir; teori ile uygulama arasında döngü kurar. Bu, kontrollü bir deneyden temelden nasıl farklıdır — ve bir sınıf araştırmacısı neden ona yeğleyebilir?
- TTA bilerek nedensel denetimi ekolojik özgünlüğe feda eder. Bir öğrenme kazanımının nedenini kesin olarak söyleyemiyorsanız, bu bilgi hâlâ neye değer?
- TTA aynı anda iki şey üretir: kullanılabilir bir yapıt ve doğrulanmış tasarım ilkeleri. Bu iki çıktıdan hangisi sizin için daha önemlidir — işe yarayan bir araç mı, başka yerde uygulayabileceğiniz bir ilke mi?
- TTA’nın bir gücü yüksek pratik alaka düzeyidir; bir sınırlılığı ise bulguların bağlama bağlı olması ve genellemenin zor olmasıdır. Bir TTA bulgusunu, çok farklı bir ortama uygulayabilecek kadar ne zaman güvenilir sayardınız?
- Yardımsız, kontrollü bir sonuç ölçütü olmadan TTA öğrenme kazanımları, araştırdığı “YZ kaynaklı şişirilmiş performans” sorununun aynısını yansıtabilir. Bildirilen kazanımların gerçekten öğrenmeyi değil, desteklenmiş performansı gösterdiği bir TTA çalışmasını nasıl tasarlarsınız?

## Giriş

TTA bir *tasarım* geleneğidir, veri geleneği değil: [[quantitative-research|nicelik]]/[[qualitative-research|nitelik]]/deneysel karşıtlığına düzgün biçimde sığmaz. Kasıtlı biçimde üçünün de öğelerini birleştirir — yinelemeli döngüler boyunca hem sonuç hem süreç verisi toplar — *“YZ öğrenmesini pratikte işleyecek biçimde nasıl tasarlarız?”* sorusunu yanıtlamak için, *“X, Y’ye neden olur mu?”* sorusunu değil. [[learning-design|Öğrenme tasarımı]] ile ([[design-thinking|tasarım sürecini]] belirleyen) ve [[usability-research|kullanılabilirlik değerlendirmesi]] ile (geliştirmeye beslenen) yakından ilişkilidir; ancak sürdürülebilir, teori odaklı, çok döngülü karakteri ve uygulamayı iyileştirme *ile* teori üretme arasındaki ikili hedefiyle ayırt edilir.

## TTA döngüsü

TTA tek bir tasarım değil, tipik olarak şunları kapsayan yinelemeli bir döngüdür:

1. **İhtiyaç analizi** — otantik ortamlarda sorunu, bağlamı ve [[learners|öğrenenleri]] anlamak.
2. **Tasarım** — bir müdahaleyi ve onun altındaki teorik gerekçeyi ortaya koymak.
3. **Uygulama** — müdahaleyi gerçek bir sınıfta veya programda devreye almak.
4. **Geliştirme** — verileri analiz etmek, tasarımı gözden geçirmek ve yinelemek (genellikle çok sayıda döngüde).
5. **Teori ve yapıt çıktısı** — kullanılabilir bir müdahale ile genelleştirilebilir tasarım ilkelerinin ya da doğrulanmış bir modelin her ikisini de üretmek.

AIEd’deki örnekleyici örnek, dört aşamalı bir TTA döngüsü — ihtiyaç analizi, model tasarımı, Endonezyalı [[undergraduate-education|lisans öğrencileriyle]] sekiz haftalık bir sınıf uygulaması ve model geliştirme — yürüten; dört aşamalı bir öğrenme döngüsü (sorun belirleme → YZ destekli [[collaborative-learning|işbirlikçi]] sorgulama → işbirlikçi [[problem-solving|problem çözme]] → yansıtma ve sunum) üzerinde yineleme yapan [[ai-assisted-collaborative-learning-model-dbr|YZ Destekli İşbirlikçi Öğrenme (AACL) Modeli çalışmasıdır]].

## TTA araştırmada nasıl görünür

- **Öğrenme modelleri geliştirmek.** [[ai-assisted-collaborative-learning-model-dbr|AACL Modeli çalışması]], [[higher-ed|yükseköğretim]]de [[critical-thinking|eleştirel düşünme]] ve problem çözmeyi hedefleyen YZ destekli işbirlikçi bir öğrenme modelini geliştirmek ve değerlendirmek için TTA’yı kullanır.
- **YZ okuryazarlığı öğretmen eğitimi kurmak.** [[genai-literacy-training-teacher-education-dbr-2026|Le ve ark.]], [[teacher-education|öğretmen eğitimi]] öğrencileri için TTA tabanlı bir üretken [[generative-ai|YZ]] okuryazarlığı eğitim müdahalesi geliştirir ve değerlendirir; [[human-centered-ai-teacher-educators-2026|Baran ve ark.]], 2023–2025 boyunca İnsan Merkezli YZ ilkelerine dayalı eleştirel [[ai-literacy|YZ okuryazarlığı]] için profesyonel öğrenme tasarlamada TTA kullanır.
- **[[governance|Kurumsal]] standartlar tasarlamak.** [[crompton-faculty-technology-integration-standards-2026|Crompton ve ark.]], iki yinelemeli makro döngü ve 114 katılımcı üzerinden altı fakülte teknoloji–entegrasyon standardı geliştirmek için TTA kullanır.
- **Yinelemeli sistem uygulaması.** [[new-systems-of-learning-for-distance-learning-institutions-a-six-study-review-of|Rienties ve ark.]], gömülü sistemler yaklaşımını kullanarak Açık Üniversite’nin AIDA YZ asistanını devreye alan altı yinelemeli TTA çalışmasını (18 ay, 498 katılımcı) tanımlar.
- **[[scaffolding|i̇skeleleme]] ve müdahale tasarımı.** [[critical-thinking-genai-scaffolding|Üretken YZ ile eleştirel düşünme iskelelemesi]] ve diğer müdahale geliştirme çalışmaları, YZ tabanlı iskeleleri tasarlamak ve geliştirmek için TTA kullanır.
- **Gençlik ve uzman rehberliğinde [[curriculum-design|müfredat tasarımı]].** [[science-integrated-ai-literacy-curriculum-dbr-2026|Moore ve ark. (2026)]], bir gençlik ve YZ uzmanı danışma kuruluyla birlikte iki yıllık bir TTA sürecinde [[secondary-education|lise]] için fenle bütünleşik bir [[ai-literacy|YZ okuryazarlığı]] / ML müfredatı tasarlar; tasarımı kohortlar boyunca geliştirir ve ML bilgisi kazanımlarını ölçer — tasarım döngüsüne gençlik sesini yükleyen katılımcı ortak tasarım olarak TTA’nın bir örneğidir.
- **TTA olarak yinelemeli [[rubrics|rubrik]] iyileştirmesi.** [[yasar-llms-iterative-pedagogical-design-2026|Yaşar ve ark. (2026)]], TTA’nın yinelemeli geliştirme karakterini [[assessment|değerlendirme]] aracının kendisine uygularlar: rubriği gözden geçirilebilir bir tasarım yapıtı olarak ele alır ve bir [[llm|LLM]] ile işbirliğine dayalı iyileştirmeden geçerler — performans tanımlayıcılarını netleştirir ve öğrenmenin örtük göstergelerini açıkça kabul ederler — bu da 80 öğrenci tasarım posterinde LLM–insan uyumunu %54,75’ten %81,25’e yükseltmiştir (Cronbach’s Alpha 0,393 → 0,798). Çalışma, rubriği insan pedagojik niyeti ile makine çıkarımı arasında aracı bir arayüz olarak konumlandırır ve rolüne duyarlı [[prompt-engineering|istem yönlendirmesi]] (eğitmen, akran değerlendiricisi, hibe değerlendiricisi) tasarım seçimlerinin değerlendirici çıktıyı nasıl şekillendirdiğini gösterir — müdahale değil, değerlendirme aracının da bir tasarım nesnesi olduğuna dair TTA tarzı bir gösterimdir.
- **Erken çocukluk YZ okuryazarlığını ortak tasarlamak.** [[play-ai-pre-k-kindergarten-ai-literacy-2026|Lee (2026)]], iki anaokulu öncesi ve iki [[early-childhood-elementary-ai-education|anaokulu]] öğretmeniyle yinelemeli döngülerde YZ ile Oyna (PL-AI) müfredatını ortak tasarlamak, pilot uygulamak ve geliştirmek için TTA kullanır; öğretmen [[self-report-measures|anketlerine]], 32 saat sınıf videosuna, saha notlarına ve tasarım toplantısı yazılarına dayanır. Çalışma, TTA’nın gelişimsel olarak uygun YZ okuryazarlığı etkinliklerinin yinelemeli geliştirilmesini nasıl desteklediğini belgelemekte ve aktarılabilir tasarım ilkeleri ([[embodied-learning|bedensel]] oyun, somut kodlama, yönlendirilmiş diyalog, öğretmen ortak tasarımı) sunmaktadır.
- **İyileştirme kanıtı olarak uzman değerlendirmesi — ve dürüst bir kapsam beyanı.** [[teaching-rl-humanoid-robotics-high-school-2026|Dong ve ark. (2026)]], ilk dört izlekli [[educational-robotics|robotik]] müfredatlarını beş uzmana sunarlar; uzmanlar bunu sekiz boyutta değerlendirir, ardından buna yanıt olarak gözden geçirirler: beş uzmandan dördü [[cognitive-load-theory|bilişsel yükü]] işaret ettiğinde bağımsız PPO uygulaması bir uzantıya taşınır ve bir Python ön koşulu eklenir. Ortalamalar kadar dağılım da gözden geçirmeleri yönlendirir — motive edici bağlam 4,00 ortalamayla SD = 1,73 ve tek başına 1/5 derecelendirmesi — ve yazarlar, gözden geçirilmiş çerçevenin öğrenci verileri beklenmeden değerlendirilmemiş olarak kaldığını açıkça belirtir.
- **Üçgenleme ve aşamadığı sınır.** [[kenzhebayeva-ai-role-rotation-pedagogical-model-2026|Kenzhebayeva ve ark. (2026)]], bir rol rotasyonu modelini beş TTA aşamasından — sorun analizi, pedagojik tasarım, uygulama, değerlendirme, geliştirme — sekiz hafta boyunca 62 katılımcıyla yürütür; [[reflection|yansıtıcı günlükleri]], görüşmeleri, gözlem notlarını ve öğrenci üretimlerini üye kontrolüyle üçgenler. Tasarım dersi, yazarların bunun için öne sürdükleri şeydedir: hiçbir ön–son yetkinlik ölçütü ve karşılaştırma grubu olmaksızın kanıtı, gösterilmiş yetkinlik kazanımlarından ziyade müdahale boyunca katılım olarak sunarlar — bu da çok kaynaklı bir TTA tasarımının aşabileceği ve aşamayacağı sınırın tam olarak kendisidir.

## Güçler ve sınırlılıklar

- **Güçler:** yüksek ekolojik geçerlilik ve pratik alaka düzeyi; kullanılabilir yapıtlar ile teoriyi birlikte üretir; gerçek sınıfların ve gelişen YZ araçlarının karmaşıklığına duyarlıdır; otantik uygulama kanıtlarına dayanarak bir model geliştirmeye ve onu iyileştirmeye iyi uygundur; bir müdahalenin pratikte gerçekten nasıl işlediğini (veya nasıl başarısız olduğunu) yakalar.
- **Sınırlılıklar:** zayıf iç geçerlilik (az/hiç kontrol grubu yoktur); bulgular bağlama bağlıdır ve genellemesi zordur; uzun zaman çizelgeleri; bir sonucun hangi tasarım öğesinin yol açtığını izole etmek zordur — TTA uygulanabilirlik ve iyileştirmeyi gösterir, ancak öğrenme kazanımlarını belirli bir mekanizmaya atfedemez.

TTA, [[rct|deneylerin]] nedensel denetimini ekolojik özgünlük ve yinelemeli geliştirmeyle takas eder: kanıtı, nedensel etkililikten ziyade kavram kanıtı ve tasarım rehberliği olarak en güçlüdür. TTA öğrenme kazanımlarını okumak, diğer tasarımlarda olduğu gibi aynı [[limitations-in-aied-research|dikkati]] gerektirir — yardımsız, kontrollü bir sonuç ölçütü olmadan kazanımlar, [[learning-gains|öğrenme kazanımları]] altında belgelenen aynı YZ kaynaklı şişirilmiş performans karıştırıcısını yansıtabilir.

## Diğer yöntemlerle ilişkisi

TTA, [[learning-sciences|öğrenme bilimlerinin]] — öğrenmeyi ve öğrenme ortamlarının tasarımını inceleyen; bir müdahaleyi kurmayı ve onu incelemeyi iki ayrı etkinlik değil tek etkinlik olarak eleleyen disiplinler arası alanın — imza yöntemidir. Diğer araştırma yöntemlerine (tüm manzara için [[research-methods-aied|AIED’de araştırma yöntemleri]] sayfasına bakın) rakip değil, tamamlayıcıdır. [[rct|Deneyler]]in nedensellik kurduğu ve [[quantitative-research|anketler]]in kapsam kurduğu yerde, TTA *uygulanabilirlik ve tasarım bilgisini* kurar — bir müdahalenin otantik uygulamada işleyecek biçimde kurulup kurulamayacağını ve hangi tasarım ilkelerinin bunu desteklediğini. Sıklıkla [[usability-research|kullanılabilirlik değerlendirmesi]] (arayüzü iyileştirmek) ve [[qualitative-research|niteliksel yöntemler]] (öğrenenlerin müdahaleyi nasıl deneyimlediğini anlamak) ile eşleşir. Olgun bir TTA programı, tipik olarak geliştirilen müdahalenin nedensel etkilerini ölçekli olarak sınayan bir [[rct|etkililik denemesi]] veya [[educational-measurement|ölçüm]] çalışmasında doruk noktasına ulaşır. Döngüleri aynı zamanda [[learning-environments-as-systems|öğrenme ortamları olarak sistemlerin]] doğal aracıdır; bir düzeyde devreye alınan bir müdahale diğerlerinde yeniden incelenmelidir.

## Uygulama için çıkarımlar

- Araştırmacılar, bir tasarımın hangi revizyonunun hangi sonucu ürettiğini bildirebilir; çünkü çok döngülü bir çalışma aksi hâlde birkaç farklı müdahale hakkında iddia ileri sürer.

- Araştırmacılar, öğrenme kazanımlarını iddia etmeden önce son döngüye araçsız ya da gecikmeli bir sonuç ölçüsü yerleştirebilir; çünkü destekli performans yükselirken araçsız kapasite değişmeden kalabilir.

- Program yöneticileri, bir ortamda olanaklılığı ve tasarım ilkelerini ortaya koymak için tasarım temelli bir çalışma ısmarlayabilir, ardından nedensel iddialar gerektiğinde ayrı bir deneme için fon sağlayabilir.

- Öğretim elemanları, bir yeniliği sürdürecek öğretmenleri ve öğrencileri tasarım döngülerine dahil edebilir ve kendi ortamları için yapılan uyarlamaların kaydını tutabilir.

- Öğretim üyesi geliştiricileri, rubrik gibi değerlendirme araçlarını gözden geçirilebilir eserler olarak ele alabilir ve insan ile model yargıları yakınsayana kadar betimleyicileri kanıtla döngüye sokabilir.

- Yöneticiler, bir tasarımı başka yerde benimsemeden önce onun arkasındaki revizyon geçmişini ve bağlam koşullarını isteyebilir; çünkü yerel uygulanabilirlik aktarılabilir bir garanti değildir.

## Yaygın yanlış anlamalar

**“Tasarım temelli araştırma nitel bir yöntemdir.”** TTA bir *tasarım* geleneğidir, veri geleneği değil: nicel, nitel ve deneysel karşıtlığa hiç uymaz, çünkü çalışmanın birimi tek bir ölçüm planı değil yinelenen yapıttır. TTA içindeki çalışmalar nicel, nitel veya deneysel olabilir; onları TTA yapan şey, bulgu üretilirken tasarımın da revize edilmesidir.

**“Yinelemeli geliştirme, tasarımı diğer yöntemlerin çektiği karıştırıcıdan bağışık kılar.”** Yineleme bir tehdidi başka bir tehditle değişir. Bir tasarımı çalışma ortasında geliştirmek, nihai sürümün erken kanıtı üreten sürümden farklılaşması demektir; böylece "müdahale" hakkındaki bir iddia birkaç müdahaleyi kapsar. Hangi revizyonun hangi sonucu ürettiğini bildirmek disiplinin sorumluluğundadır ve sıklıkla örtük bırakılır.

**“TTA işleyen bir yapıt ürettiğine göre etkililiği kanıtlanmıştır.”** Onu birlikte üreten sahada işleyen bir tasarım yerel uygulanabilirliği kanıtlamıştır; bu, etkililikten farklı bir iddiadır. Yapıt, o bağlam için yapılmış uyarlamaları taşır ve onu aktarmak, hiçbir zaman varsayım olarak belirtilmemiş varsayımları aktarmak demektir.

**“Bir aracı revize edilebilir bir tasarım yapıtı olarak ele almak TTA'dan bir sapmadır.”** Bu, TTA'nın yinelemeli karakterinin müdahaleye değil ölçüme uygulanmasıdır: bir çalışma rubriğin kendisini yapıt olarak ele almış ve bir [[llm|LLM]] ile ortak iyileştirme döngülerinden geçmiştir. Bu uzantı kayda değerdir, çünkü aracın kendi gelişimini kanıtın parçası kılar.
