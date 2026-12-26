---
title: "Çözümlü Örnekler"
type: concept
foundations: [learning-design]
pedagogy: [scaffolding, desirable-difficulties]
technology: [generative-ai, intelligent-tutoring]
audience: [instructors, instructional designers, learners]
level: [higher ed, secondary]
confidence: high
connected_concepts: [scaffolding, desirable-difficulties, prior-knowledge, cognitive-psychology, problem-solving, productive-failure, intelligent-tutoring, feedback, learning-design, transfer-of-learning, cognitive-apprenticeship, dialogic-feedback]
connected_faqs: [when-should-an-ai-tutor-help, ask-ai-for-help-not-answers]
connected_articles: [hahn-ai-worked-examples-physics-undergraduate-2026, rachatasumrit-example-problem-ratio-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, adaptive-scaffolding-cognitive-engagement-its, llm-adaptive-programming-error-explanations-2026, naim-bypass-offload-scaffold-llm-learning-2026, ai-particle-physics-education-redesign-2026, helpcoach-ai-help-seeking-scaffolding-2026, zhang-perceptual-scaffolding-desirable-difficulties-math-2026]
created: "2026-11-28T18:50:00-05:00"
updated: "2026-12-26T02:59:36-05:00"
assessment: [dialogic-feedback]
translation_of: concepts/worked-examples
source_updated: "2026-12-22T07:40:10-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> **Çözümlü örnekler** — bir [[learners|öğrenenin]] benzerlerini yardımsız denemeden önce incelediği, tümüyle ya da kısmen çözülmüş problemler. Öğretimsel iddia şudur: acemiler çalışma belleğini problem ifadesini bir çözüm yoluna çevirmek için harcar ve bir örnek o yolu gösterir, böylece çaba onu aramaya değil anlamaya gider. İddia çoğunlukla ilgili [[prior-knowledge|ön bilgiye]] sahip olmayan öğrenenler için ve çoğunlukla olgulardan çok beceriler için geçerlidir; bu yüzden çözümlü örnekler öğretimin varsayılan mobilyası olarak değil, planlanmış bir iskele olarak daha iyi işler.

## Dikkate Alınması Gereken Sorular

- Tahtada bir çözüm gösterdiğinizde, siz gösterirken öğrencilerin ne yapması bekleniyor? Etkinliği adlandıramıyorsanız ne öğreniyorlar?
- Çözümlü örnekler acemilere yardım eder ve ön bilgiye zaten sahip öğrencilere zarar verebilir. Seçim yapmadan önce belirli bir öğrencinin hangi grupta olduğunu nasıl bilirsiniz?
- Bir çözümlü örnek, [[problem-solving|problem çözme]] sürecini zahmetli kılan aramayı ortadan kaldırır. Bu kaldırma ne zaman yardım eder, ne zaman öğrenmeyi alıp götürür?
- Öğrenciler sıklıkla etkileşimli bir sürüm yerine statik örneği tercih eder. Bu tercih, onu ne için kullandıklarına dair size ne söyler?
- Bir [[intelligent-tutoring|YZ özel öğretmeni]] talep üzerine örnek üretebiliyorsa, her zorlanmaya verilen varsayılan yanıt hâline gelmesini ne engeller?

## Giriş

Çözümlü örnekler yardım ile öğretim arasındaki sınırda durur. Klasik anlatıda bir çözüm adımlara bölünür ve öğrenen adımları inceler; amaç onları birbirine bağlayan kuralı çıkarsamaktır. Alternatif, öğrenenin yöntemi aradığı yönlendirilmemiş alıştırmadır — bazı görevler için verimli, bazıları için sinir bozucu.

Bu ayrım YZ destekli öğretimde ders kitaplarındakinden daha çok önemlidir; çünkü bir özel öğretmen herhangi bir problem için herhangi bir anda örnek üretebilir. Bu erişilebilirlik, tasarlanmış bir iskeleyi ortamın kendisine gömülü bir iskeleye dönüştürür ve öğrenme çıktılarına karar verilen yer ikisi arasındaki farktır.

[[cognitive-apprenticeship|Bilişsel çıraklık]]ta çözümlü bir örnek bir konuşmanın başlangıcı olabilir. Uzman bir yöntem seçmeden önce durun. Seçimi hangi ipucu etkilemeli? Öğrenenlerin açıklamalarını uzmanınkiyle karşılaştırmalarına ve kararı yeni bir problemde denemelerine izin verin.

## Neden işe yarıyorlar ve kimler için

Mekanizma [[cognitive-psychology|dikkat]]le ilgilidir. Bir öğrenenin ilgili ön bilgisi yoksa bir problem ifadesi ve boş bir sayfa dikkati yordam seçiminde tüketir ve yapıyı anlamaya az şey kalır. Bir örnek yapıyı sağlar; böylece aynı dikkat her adımın neden onu izlediğine gidebilir.

[[yusuf-genai-expertise-reversal-cognitive-load-2026|Yusuf'un GenAI desteğiyle deneyleri]] sınırı net biçimde gösterir. Destek, konu dışı yükü düşürdü ve desteksiz performansı en çok düşük uzmanlıktaki öğrenenlerde yükseltti; ayrıntılı yönlendirme onlara yardım etti. Daha yüksek uzmanlıktaki öğrenenlerde aynı yüksek yönlendirme konu dışı yükü artırdı ve puanları düşürdü; çünkü yönlendirme artık ödünç alınacak yapı değil işlenmesi gereken materyal hâline gelmişti. Bu uzmanlık tersine dönme etkisidir ve örnekleri bir kohort boyunca standartlaştırma cazibesine kapılan herkes için tek en önemli uyarıdır.

[[naim-bypass-offload-scaffold-llm-learning-2026|LLM'lerle atlama, dışa devretme ve iskeleleme yolları üzerine bir çalışma]], aynı düzenleyici etkiyi ön bilgide bulur: bir öğrenciyi [[scaffolding|iskeleleyen]] aynı destek bir başkasını atlatır. [[llm-adaptive-programming-error-explanations-2026|Programlamada uyarlanabilir hata açıklamaları üzerine çalışma]], tasarım sonucunu açık kılar ve uzmanlık tersine dönmesini, yönlendirme düzeyini önceden seçmek yerine miktarını uyarlamak için bir neden olarak ele alır.

## Bir örneğin yardım edip etmediğini belirleyen uyarılar

**Bilginin ne olduğu oranı belirler.** [[rachatasumrit-example-problem-ratio-2026|Örnek ve problem karışımını manipüle eden bir deney]], optimumun içeriğe bağlı olduğunu buldu: örnek incelemek genellenebilir beceri öğrenimini desteklerken alıştırma testi birebir olgu öğrenimini destekledi ve ikisine de uyan tek bir örnek–problem oranı yoktu. Tek bir programa karar veren bir ders, bir tür bilgi için eniyileme yapıp diğerini ihmal ediyordur.

**Sunum biçimi öğrenme değil [[usability-research|kullanılabilirlik]] satın alır.** [[hahn-ai-worked-examples-physics-undergraduate-2026|Statik bir çözümlü örneğin, YZ ile betiklenmiş bir çözümlü örneğin ve konuşmaya dayalı akıllı bir örneğin karşılaştırması]], her koşulun iyileştiğini ve aralarında öğrenme açısından güvenilir bir fark olmadığını buldu. Dört haftalık izlemede statik koşul betik koşulundan daha iyiydi ve serbest seçim verilen öğrenciler ezici çoğunlukla statik materyali kullandı. Konuşmaya dayalı sürüm kullanılabilirlikte daha yüksek puan aldı. Dolayısıyla bir YZ sarmalayıcısı kendini öğrenmeyle değil katılım ya da erişilebilirlikle gerekçelendirmek zorundadır.

**Örnekler, anlamayı üreten çabayı dışarı itebilir.** Çözümlü örnekler [[desirable-difficulties|arzu edilir zorluklar]] ailesine aittir ama ters yöne bakar: bir zorluğu kasıtlı olarak kaldırırlar. [[zhang-perceptual-scaffolding-desirable-difficulties-math-2026|Matematikte algısal iskeleleme üzerine çalışma]], gerilimi uygulamada gösterir; bir problemi okunabilir kılan desteğin aynı zamanda onunla düşünmeyi fazla kolaylaştırabildiği yerde. Soru iskele kurup kurmamak değil, iskelenin hangi işlemeyi öğrenciye bıraktığıdır.

**Uyarlanabilir zamanlama sabit bir diyeti geride bırakır.** [[adaptive-scaffolding-cognitive-engagement-its|Uyarlanabilir politikaları karşılaştıran bir akıllı özel ders çalışması]], iki uyarlanabilir politikanın da [[adaptive-learning|uyarlanabilir olmayan öğretimi]] geride bıraktığını buldu; [[reinforcement-learning|Pekiştirmeli öğrenme]] politikası atamalarının çoğunda yönlendirilmiş örnekleri seçti ve yine de sabit bir dizilimden daha iyi performans gösterdi. [[helpcoach-ai-help-seeking-scaffolding-2026|HelpCoach]] aynı sonuca [[help-seeking|yardım arama]] tarafından ulaşır: yalnızca belirsiz sorularda devreye giren uyarlanabilir zamanlama, uzmanlık tersine dönmesi sorununa dönüşmekten kaçınır. OATutor aynı ilkeyi [[open-source|açık kaynak]] bir özel öğretmende gösterir; orada örnekle yönlendirilen alıştırma her yerde sunulmak yerine sıralanır.

**Çözümlü örnek, öğrenenin kendi denemesine verilen geri bildirimin yerine geçmez.** Örnekler literatürü ilk edinimle ilgilidir. Bir öğrenci artık iş üretmeye başladığında soru, [[feedback|geri bildirimin]] onun denemesi hakkında ne söylediğine kayar ve doğru bir çözüm örneği farklı bir soruyu yanıtlar.

## Örnekleri YZ ile, aşırı iskelelemeden kullanmak

YZ destekli bir derste pratik risk, örneğin her zorluğa verilen ilk yanıt hâline gelmesidir. [[ai-particle-physics-education-redesign-2026|Bir parçacık fiziği dersi yeniden tasarımı]], örnekleri ön koşul hazırlığı, çözümlü örnekler, geri bildirim ve pekiştirme dizisine yerleştirdi; kanıtların desteklediği desen budur: örnekler alıştırmadan önce konur ve yetkinlik büyüdükçe geri çekilir.

Yukarıdaki çalışmalardan iki tasarım kuralı çıkar. Birincisi, örneği öğrenilen bilgiye bağlayın — beceriler için örnek, olgular için alıştırma ve hatırlama. İkincisi, geri çekmeyi bir yargı kararı değil görünür bir kural yapın; böylece örneğe artık ihtiyaç duymayan bir öğrenci onu almaya devam etmez.

Daha zor kural zamanlamayla ilgilidir. Henüz denememiş bir öğrenci bir örnekte neye bakacağını bilmez; verimli biçimde zorlanmış biri ise yapıyı görmeye hazırdır. Örneği bir denemeden sonra — başarısız bir denemeden sonra bile — yerleştirmek, örneğin bilgilendirmesi amaçlanan [[desirable-difficulties|verimli mücadeleyi]] korur.

[[generative-ai|Üretici bir çözücü]]ye erişim, statik bir örnek sunmaktan farklı bir tasarım problemidir. [[chiappe-productive-cognitive-latency-2026|Chiappe, Ortega González ve Dans Álvarez de Sotomayor (2026)]] *verimli bilişsel gecikme* önerir: yapılandırıcı açıdan değerli bir işlemin, sistem onu çözmeden önce öğrenen tarafından hâlâ yapılması gereken düzenlenmiş aralık. Adlandırdıkları paradoks, örnek kullanımını yöneten aynı asimetridir: daha çok bilgisi olan öğrenenler yardımı daha iyi değerlendirebilir; böylece düzenlenmemiş erişim, kapatması amaçlanan açığı genişletir. Kuralları, aralığın sabit bir gecikmeye bırakılmak yerine tasarlanmasıdır.

## İnceleme sırasında öğrenen tıkandığında

Bir öğrenen “akıl yürütmeni açıkla” sözcüklerini anlayabilir ve yine de bir açıklamanın nasıl göründüğü hakkında hiçbir fikri olmayabilir. [[dialogic-feedback|Bir geri bildirim alışverişi]] sırasında farklı bir çözümden iki satır gösterin. İkinci satırın birincisinden neden izlediğini yüksek sesle düşünün. Sonra öğrenenden kendi örneğindeki eksik bağlantıyı sağlamasını isteyin.

## Uygulama için çıkarımlar

- **Örnekleri alıştırmanın önüne koyun, yerine değil.** Çözülmüş bir vakayı inceleyin, sonra benzerini yardımsız deneyin, sonra karşılaştırın. Öğrenmenin pekiştiği yer karşılaştırmadır.
- **Örneği ön bilgiyle eşleştirin.** İlgili altyapıya sahip öğrenciler daha az kazanır ve gerileyebilir; önce denemelerine izin verin ve örneğe başvuru kaynağı olarak baksınlar.
- **Yordamlar için örnek, olgular için alıştırma kullanın.** Bir ders boyunca tek bir örnek–problem oranı, içeriğinin yarısı için yanlış olacaktır.
- **YZ ile sunulan bir örneğin daha fazla öğreteceğini beklemeyin.** Daha kullanılabilir ve daha erişilebilir olabilir; öğrenme kanıtı iyi yapılmış bir statik örneği geçtiğini göstermiyor.
- **Mücadeleyi gösterimden önce tutun.** Herhangi bir denemeden önce sunulan bir örnek, ardından gelen açıklamayı anlamlı kılan aramayı ortadan kaldırır.

## Yaygın yanlış anlamalar

- **“Daha çok çözümlü örnek daha çok destek demektir.”** Öğrenenin yapıya sahip olduğu noktadan sonra bir örnek, ödünç alınacak yapı değil işlenecek materyal ekler ve daha yüksek uzmanlıktaki öğrencilerin puanları onunla düşer.
- **“Konuşmaya dayalı bir örnek basılı olandan daha fazla öğretmelidir.”** Karşılaştırmada kullanılabilirlik ve tercih hareket etti, öğrenme etmedi; öğrenciler seçim verildiğinde statik sürümü seçti.
- **“Çözümlü örnekler ile verimli mücadele zıttır, birini seçin.”** İkisi sıralanır: mücadele örneği okunabilir kılar, örnek de bir sonraki mücadeleyi verimli kılar.
- **“Örnekler güvenli bir varsayılandır, çünkü kimseye zarar veremezler.”** Bilgiye zaten sahip öğrenenlere zarar verebilirler ve olguların ihtiyaç duyduğu [[retrieval-spacing-interleaving|hatırlama alıştırmasının]] yerini sessizce alabilirler.
