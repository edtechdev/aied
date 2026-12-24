---
title: Sözlü Değerlendirme
created: "2026-10-14T22:05:00-04:00"
updated: "2026-12-12T17:20:35-05:00"
connected_faqs: [redesign-assessment-ai-era, ai-feedback-at-scale, evidence-against-ai-detectors-education]
type: concept
connected_resources: [code-viva]
foundations: [critical-thinking]
pedagogy: [scaffolding, metacognition]
technology: [generative-ai, llm, speech-and-voice-technologies]
assessment: [assessment, assessment-validity, authentic-assessment, automated-assessment, ai-detection, academic-integrity]
ethics: [trust]
audience: [instructors, administrators]
level: [higher ed]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-23"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-14"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-21"
    agent: hermes-agent
translation_of: concepts/oral-assessment
source_updated: "2026-12-11T18:05:00-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
connected_concepts: [pedagogical-patterns, assessment, authentic-assessment, assessment-validity, academic-integrity, automated-assessment, ai-detection, speech-and-voice-technologies, multimodal, anxiety-and-stress, feedback, higher-ed, speaking-and-presentation]
connected_articles: [ai-second-language-listening-speaking-assessment-2025, corbin-ai-glasses-wearable-ai-assessment-2026, fenton-oral-exams-ai-authentic-assessment-2025, asynchronous-oral-assessment-2026, ai-supported-oral-assessment-tvet-2026, aivaluate-anxiety-assessment-2026, code-review-genai-cs1, multimodal-embodied-cognition-oral-explanations-2026, socratic-tests-conversational-assessment, tool-invariant-framework-agentic-ai, ai-standardized-patient-scaffolding-medical-2026, pgr-students-genai-uses-qualitative-2026, computing-assessment-genai-workshop-report-2026, assessment-feedback-trilemma-model-2026, onodipe-enhance-not-replace-ai-classroom-2026, deng-certification-consultation-university-teaching-2026, webb-davies-voice-first-written-assessment-2026, challen-conversational-assessment-chat-exams-2026, kilby-dialogue-as-assessment-ai-2026, scaria-evalyaks-instruction-tuning-datasets-lora-2026, samadi-interactive-oral-assessments-scale-2026]
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

> **Sözlü değerlendirme** — bir öğrenenin anlayışı canlı ya da kayıtlı biçimde sözlü açıklamak, savunmak ya da göstermek zorunda olduğu değerlendirme: viva voce, sözlü sınav, sözlü savunma, kod inceleme görüşmesi, klinik konsültasyon. Değişim gerçek zamanlı olduğu ve soruların önceden bilinmesi gerekmediği için, biçim, evde yapılan [[authentic-assessment|özgün görevlerin]] yapamadığı bir biçimde üretilmiş metnin anlayışın yerine geçmesine direnir. Ayrıca ayırt edici bir geçerlilik sorunu da taşır: sözlü değerlendirmeler bilginin yanında akıcılığı ve güveni ölçer; bu nedenle neyi belgeledikleri, büyük ölçüde nasıl tasarlandıklarına, kimin sorduğuna ve öğrenenin konuşmasının kanıt olarak nasıl ele alındığına bağlıdır.

## Dikkate Alınması Gereken Sorular

- Sözlü değerlendirmeler, YZ çağında bir makinenin odada oturup sizin adınıza yanıt veremeyeceği için övülür. Ancak bu çalışma gövdesinde öğrencileri sözlü ya da yazılı değerlendirmeye rastgele atan bir çalışma yoktur. Bu savı çözülmüş saymadan önce neyi görmeniz gerekir?
- Aynı çalışma gövdesi, azalan [[anxiety-and-stress|kaygı]] için iki farklı mekanizma bildirir: [[teacher-role|öğretmenin]] canlı gözleminin ortadan kaldırılması ve biçime pratik yoluyla aşina olmak. Bunlar farklı tasarımlar ima eder. Hangisi sizin bağlamınıza uyar ve hangisinin genellenebileceğine güvenirdiniz?
- Yalnızca konuşmaya dayalı notlama, sözlü akıcılığı kavramsal anlayışla karıştırabilir. Bir öğrenci doğru hareketi yapar ama yanlış sözcüğü söylerse ya da doğru sözcüğü anlamadan söylerse, değerlendirmeniz tam olarak neyi ölçüyor?
- Bu literatürdeki her sözlü tasarım aynı duvara çarpar: personel ve oda zamanı. Kısıt, on beş öğrenci için dönem başına yirmi sekiz temas saati ise, dürüst yanıt daha az sayıda savunulan ödev mi, daha büyük bir öğretim ekibi mi, yoksa farklı bir biçim mi?

## Giriş

Sözlü değerlendirme en eski değerlendirme biçimlerinden biridir ve geçen yüzyılın çoğunda en az moda olanlardandır: ölçeklendirmesi zor, standartlaştırması zor, bir itiraz sürecinde savunması zor. [[generative-ai|Üretici YZ]] onun kaderini tersine çevirmiştir. Yazılı bir teslim bir model tarafından talep üzerine üretilebildiğinde, nesnenin değerlendirme değeri çöker ve dikkat kişinin değerlendirmesine kayar. Yabancı bir soruyu yüksek sesle, gerçek zamanlı yanıtlamak zorunda olan bir öğrenen, en azından gösterilebilir biçimde hazırdır ve düşünmektedir.

Bu tersine dönüş artık araştırmada görünürdür, ancak eşit olmayan biçimde. Bazı çalışmalar sözlü sınavı [[academic-integrity|akademik dürüstlüğe]] bir politika yanıtı olarak ele alır, bazıları sözlü performansı ölçekte sunmak ya da notlamak için otomatik bir sistem tasarlar ve bazıları konuşmanın kendisinin anlayış hakkında ne gösterebileceğini ve gösteremeyeceğini sorar. Aşağıda bağlantılı sayfalar, sözlü değerlendirmelerin aslında ne kadar şey kanıtladığı konusunda anlaşmazlık halindedir. Birlikte okunduğunda, onlar için genellikle yapılandan daha dar ve daha savunulabilir bir iddiayı desteklerler.

Buradaki konu değerlendirme biçimidir. İnsanlara iyi konuşmayı öğretmek — prova, koçluk, sunum tasarımı, tartışma — kendi kanıtı olan ayrı bir sorudur ve [[speaking-and-presentation|konuşma ve sunum]] sayfasında durur. İkisinin buluştuğu yer vivadır: sözlü değerlendirme aynı zamanda bir performanstır ve öğrencinin ona getirdiği kaygı, prova çalışmalarının ölçtüğü kaygının aynısıdır.

## Canlı bir performansın neyi belgeleyebileceği

[[fenton-oral-exams-ai-authentic-assessment-2025|Fenton (2025)]] savın en güçlü biçimini sunar. [[authentic-assessment|Özgün değerlendirme]] literatüründen yararlanan makale, sözlü sınav savısını onun etkileşimliliğine dayandırır: sorular sınav anına kadar saklanabilir, peşi sıra derinleştirici sorular doğaçlanabilir ve öğrenen görmediği bir soruya yanıtı prova edemez. Biçim ayrıca ezberci öğrenmeyi engeller; çünkü hatırlama çoğaltma yoluyla değil, açıklama yoluyla denetlenir. Makale, *Educational Researcher* dergisinde bir derleme ve tutum yazısıdır, ampirik bir çalışma değildir ve geliştirilmiş çıktıların kanıtı yerine on üç numaralı uygulama önerisiyle biter.

Öneriler, biçimin geçerliliğinin karara bağlandığı yerdir. Luzyanin, yapılandırılmış sözlü sınav literatürünü dört kontrol için kaynak gösterir: her adaya her zorluk katmanından aynı sayıda soru, zorunlu zaman ve soru tahsisi, gerçek zamanlı [[rubrics|rubrik]] notlama ve öğrencilerin yapı hakkında önceden tam bilgilendirilmesi. Amaçları, görünüşün, aksanın ya da başlangıçtaki [[anxiety-and-stress|kaygının]] bir puanı hareket ettirmesini durdurmaktır; bu da viva'yı bir kişilik testi değil süreç kanıtı aracı yapar. Kontroller ödünç alınmış tasarımdır ve yapılandırılmış bir sözlü sınavın konuya ilişkin daha iyi yargılar ürettiğine dair kanıt sunulmadan önerilmiştir ([[luzyanin-beyond-burette-practical-assessment-analytical-chemistry-2026|Luzyanin, 2026]]).

Dürüstlük iddiasının dürüst versiyonu, sıklıkla ifade edildiğinden daha dardır. Sözlü değerlendirmeler yerine geçmeyi gizlemeyi zorlaştırır; kanıt onların YZ kullanımını azalttığını göstermez. [[code-review-genai-cs1|CS1 sözlü kod inceleme çalışmasında]], her hafta on beş dakikalık görüşmeler her ödevin notunun yetmiş yüzdesini taşımıştır ve yapıştırılmış karakterlerin toplam karakterlere oranı üç dönem boyunca yüzde 61,0’dan yüzde 68,1’e yükselmiştir (p < 0.0001), buna karşın sınav puanları istatistiksel olarak anlamlı olmayan yüzde iki oranında değişmiştir. Öğrencilerin yüzde doksanı incelemelerin kodlarını daha iyi anlamaları için kendilerini motive ettiğini ve yüzde altmış beşi YZ’ye aşırı güvenmekten kaçınmalarına yardımcı olduğunu söylemiştir; ancak ölçülen davranış bunu izlememiştir. Sözlü değerlendirme, gizlenebilecek şeyi değiştirdi, öğrencilerin yaptıklarını değil.

Bu güvenliğin sınırlı biçimi, Webb-Davies, Ratner ve Bassett'in değerlendirme modelinde ortaya çıkar; bu modelde bir viva, yalnızca değerlendiricinin gözlenen bir akıl yürütme tabanı ile nihai teslim arasında mantıklı bir bağ kuramaması durumunda tetiklenir. Yazarlar bunun rutin bir sözlü sınav olmadığını açıkça belirtir: bir duruşun nasıl geliştiğini ya da neden o kanıtın seçildiğini sorar ve doğrulanmış bir anlatının bir cezası yoktur. Tasarım, sözlü değerlendirmeyi ölçeklenebilecek kadar seyrek tutarken, yargının kendisinin otomatikleştirilemeyeceğini kabul eder ([[webb-davies-voice-first-written-assessment-2026|Webb-Davies ve ark., 2026]]).

## Kanıtların gerçekten kapsadığı tasarım alanı

Bu literatürdeki biçimler, otomasyon ve eşzamanlılıkta geniş bir yelpazeyi kapsar ve her biri problemin farklı bir bölümünü çözer.

**Tam kapsam yerine örneklemeli sorgulama.** Deng (2026), bir öğrencinin kendisinin sunduğu işinden rastgele çekilen bir örneği, dört güvenirlik koşulu altında yüz yüze incelemeyi önerir: birden fazla sorgulayıcı, kayda geçmiş ve denetlenebilir oturumlar, bir itiraz yolu ve sertifikayı verenle aynı kişi olmayan bir danışman ([[deng-certification-consultation-university-teaching-2026|Deng, 2026]]). Tasarım savunulmuştur, denenmemiştir; ancak her şeyi incelemek yerine örneklemeyle temas-saati duvarıyla başa çıkar.

Etkileşim biçimi, YZ aracılı bir konuşma görevinin neyi belgelendirebileceğine karar verir. Duolingo English Test’in pilotta 713 tanesi bulunan diyalog görevleri, tepkisel konuşma yerine yanıt seçimi gerektirmiştir; değerlendiriciler bunun, görevin bilişsel taleplerini testin ölçtüğünü iddia ettiği yapıyla uyumsuzlaştırdığını savunmaktadır ([[ai-second-language-listening-speaking-assessment-2025|Goh ve Aryadoust (2025)]]).

**Canlı, insan, eşzamanlı.** [[aivaluate-anxiety-assessment-2026|otuz beş üniversite öncesi öğrenciyle yapılmış bir viva voce çalışması]] tarafından incelenen viva voce taban çizgisidir: aynı öğretmen, aynı sorular, bir teslim yüz yüze ve biri bir YZ sistemi aracılığıyla. Doktora viva’sı, katılımcıların bir tezin taklit edilmesinin daha kolay olduğu ve viva’nın yerinde verilmesi gerektiği akıl yürütmesiyle değerlendirme ağırlığını ona doğru kaydırmayı savunduğu [[pgr-students-genai-uses-qualitative-2026|on beş lisansüstü araştırmacıyla yapılmış nitel bir çalışmada]] görünür. Yazarlar bu akıl yürütmeyi yalnızca kısmen kabul eder; çünkü bir viva, YZ desteğine karşı doğal olarak bir kanıt değildir.

**Kayıtlı ve eşzamansız.** [[asynchronous-oral-assessment-2026|Eşzamansız sözlü değerlendirmeler]], odanın yerine süre sınırlı, üzerinde düzeltme yapılamayan bir web kamerası yanıtı koyar; kabuca otuz saniye hazırlık ve iki ile üç dakika konuşma. Bildirilen pilotta puanlar, yüz yüze çoktan seçmeli testlerinkileri aşmıştır: ara sınav ortancası 70’e karşı 92,5 (p < .001) ve final ortancası 86,4’e karşı 94,2 (p = .002), yalnızca orta düzeyde çapraz biçim korelasyonlarıyla birlikte. Yazarlar farkı biçime değil, öğrenmeye değil açıkça atfederler ve tasarım kurs notunun yüzde 7,5’ini taşımıştır.

Bu envantere bir prova biçimi de girer: AIView’de 31 bilgisayar bilimi öğrencisi, sorularını sesli soran ve yanıtlarını yazıya döken çok ajanlı bir sınav görevlisiyle 30 dakikalık bir teknik mülakat oturumuna girişti; oturumun sonunda görevli denemeyi bir rubrikle notladı. Daha önce mülakat deneyimi olan 14 öğrencide uygulama sırasındaki kaygı, hatırladıkları mülakat kaygısından düşüktü (M = 2,26’ya karşı 4,10, d = 1,98) ve zihinsel çaba 2,90’da kaldı; yani biçim işi değil tehdidi ortadan kaldırdı ([[fernando-multi-agent-scaffolding-articulation-gap-2026|Fernando, 2026]]).

**Otomatik sunum ve notlama.** [[ai-supported-oral-assessment-tvet-2026|Mesleki otomotiv ve mühendislik sınıflarında denenmiş bir sese dayalı sistem]] otuz üç öğreneni değerlendirmiştir; bunlardan yirmi biri canlı ses görevinin gerçekçi hissettirdiğini kabul etmiş ve hiçbiri gerçek zamanlı konuşmanın görev için yazılı bir [[eportfolio|portföyden]] daha uygun olduğunu reddetmemiştir. Aynı sorular için sözcük sayıları öğrenenler arasında beş ila sekiz kat değişmiştir, akıcılık kapalı maddelerde hiçbir doğruluk avantajı sağlamamıştır ve öncül bir ajan notu, komşu bahçecilik ve süt ürünleri denemelerinde insan öğretmeninkine yüzde doksan beşte eşleşmiştir. [[socratic-tests-conversational-assessment|Konuşmaya dayalı bir Sokratik test]] ters tasarım yolunu izleyerek kavramsal sorgulamayı hedefler; onun kanıtı doksan sekiz öğrenciyle bir öz bildirim anketidir; burada yüzde 80,6’sı YZ’nin etkili biçimde iskele sağladığını kabul etmiş ve yüzde elli ikisi geleneksel sınavlara kıyasla daha düşük stres bildirmiştir. Her iki makale de öğrenme yerine benimsemeyi ölçer.

**Canlı, insan gözetimindeki sözlü sınavlar için lojistik iskele olarak YZ.** Üçüncü düzenek, öğretmeni sınavı yapan kişi olarak tutar ve eşli provayı uygulanabilir kılmak için YZ kullanır. [[onodipe-enhance-not-replace-ai-classroom-2026|Onodipe ve ark.'nın (2025) iş istatistiği derslerinde]], canlı bire bir Zoom sözlü sınavları zaman sınırı içinde her öğrenciye ulaşamadı; bu nedenle öğrenciler, sınavda sorulacak soru türlerini kapsayan yapılandırılmış bir ChatGPT istemiyle grup odalarında eşli çalıştı, öğretmen ise akıl yürütmeyi sorgulamak için odalar arasında dolaştı. Makale lojistiği ve öğretmen yükündeki azalmayı bildirir ancak bir çıktı karşılaştırması sunmaz; dolayısıyla bu, YZ aracılı provanın bir sözlü sınavın belgelediği şeyi koruduğuna dair kanıt değil, denenmesi gereken bir tasarımdır. Önemi, Fenton'un adını koyduğu programlama ve temas-saati kısıtını hedeflemesindedir; ne sunumu ne de notlamayı otomatikleştirmez.

**İnceleme yerine savunma olarak sözlü kanıt.** [[tool-invariant-framework-agentic-ai|Araca bağımsız bir değerlendirme çerçevesi]], sınıf içinde YZ’siz sınavları, yorumları ayıklanmış YZ destekli işin on dakikalık sözlü savunmalarıyla eşleştirir; kod kavrayışı, yöntem anlayışı, terminoloji, yorumlama ve doğrulama üzerinden notlanır ve toplamdan bağımsız olarak geçmek için doğrulama gerekir. Tasarım savunulur, doğrulanmaz; makalenin on beş öğrenci için kendi aritmetiği, ödev başına iki buçuk temas saati ve on bir savunulan ödev boyunca dönem başına kabaca yirmi sekiz temas saatidir.

**Bütün ekibin verebilmesi gereken bir savunma.** 96 saatlik bir yazılım geliştirme yönetimi dersinde kapanış sözlüsü yaşam döngüsünü, mimari kararları, risk yönetimini ve ürün evrimini kapsar ve her biri yalnızca bir bölümü sunsa da herhangi bir üye herhangi bir bölüm hakkında sorulabilir. Kural dönemin başında duyurulur ve yazarların savı, işi yapanın duyurmak olduğudur: bir ekip mimariyi bir üyeye, dağıtımı başka bir üyeye veremez, çünkü ikisinin de her ikisinin hesabını verebilmesi gerekebilir. Sahiplik, savunmanın tesadüfen açığa çıkardığı bir şey değil tasarımın bir koşulu olur ([[fontela-schenone-ai-tools-software-development-management-2026|Fontela ve Schenone, 2026]]).

Viva’ları nadir kılan hazırlık maliyeti sabit değildir. Bir tasarım bilimi çalışması, her öğrenci için o öğrencinin kendi tesliminden on soru üretti; sorular Bloom düzeyine göre sıralandı ve sunulmadan önce öğretmen tarafından gözden geçirildi (83 kayıtlık bir taban ve 15 öğrencilik bir pilot üzerinde; [[islam-personalized-viva-questions-blooms-taxonomy-2026|Islam ve ark., 2026]]). Pilotun gösterdiği şey uygulanabilirliktir: sorular kullanılmadan önce öğretmen tarafından düzenlendi ve çalışma niteliklerine dair bağımsız bir değerlendirme bildirmiyor; yani taslak maliyeti düşerken değerlendirme niteliği sınanmamış kalıyor.

## Kaygı, yanlılık ve biçimin kimi dezavantajlı duruma düşürdüğü

Sözlü değerlendirmeler kapsayıcılık gerekçeleriyle savunulur; çünkü sözlü bir yanıt satın almak yazılı bir yanıttan daha zordur ve aynı gerekçelerle karşı çıkılır. [[fenton-oral-exams-ai-authentic-assessment-2025|Fenton]] zorlukları doğrudan kataloglar: programlama yükü, kaygı ve cinsiyet, etnik köken, dil ile yanıtlama hızı boyunca yanlılık, artı anonim olmayan notlamanın etkileri. Buna karşı makalenin atıfladığı kanıtlar, sözlü değerlendirmelerin disleksisi olan öğrenciler dâhil yazılı sınavlar kadar kapsayıcı olabileceğini ve bildirilen kaygının çoğunu biçimin kendisi değil, aşinalıksızlığın yönlendirdiğini düşündürür; atıflanan bir çalışmadaki öğrenciler sonraki sözlü sınavlarında daha az kaygılıydı.

Washbourn, aşinalık açıklamasının söz konusu kaygının türünü yanlış tanıdığını savunur. Sınav kaygısı zaman baskısı altında geri çağırmayla ilgilidir ve pratiğe ve öngörülebilir koşullara yanıt verir; canlı bir savunmanın [[anxiety-and-stress|kaygısı]] ise toplumsal ve değerlendiricidir — izlenmek, o anda sorgulanmak, tam sözcükleri prova edememek. Algılanan sonuca göre işlediği, not payına göre değil, bir modülün küçük bir payını taşıyan bir viva bile seçme olarak okunabilir ve aşinalık buna dokunmaz. Kaygı bozukluğu, otizm ya da başka ek öğrenme gereksinimleri olan öğrenciler için biçimin pratiğin kaldıramayacağı bir engel eklediğini ve bazılarının alternatif isteyerek yeniden tasarımın sağlamayı amaçladığı aktarılabilir beceri gelişiminden vazgeçtiğini savunur ([[washbourn-avoiding-ai-authentic-assessment-anxiety-2026|Washbourn, 2026]]).

Kaygının gerçekten düştüğü yerde sebep önemlidir. YZ aracılı viva’da, [[self-report-measures|öz bildirime dayalı]] sakinlik yüz yüze versiyondan belirgin biçimde daha yüksekti (ortalamalar 5,86’ya karşı 6,50, t(34) = −1,97, p = .028) ve [[usability-research|kullanılabilirlik]] iyi olarak değerlendirildi. Ancak yüz yüze koşul, öğrencilerin kendi işlerini anlamalarına yardım etmede belirgin biçimde daha yüksek puan aldı (p = .004). Öğretmenin canlı gözlemini ortadan kaldırmak öğrencileri daha sakin kıldı ve kendi raporlarına göre kendileri için daha az aydınlatıcı oldu.

Sözlü kanıt sayılan şey da göründüğünden daha dardır. [[multimodal-embodied-cognition-oral-explanations-2026|Sözlü açıklamalarda vücut içi kanıt üzerine bir çalışma]], yalnızca konuşmayı notlamanın sözlü akıcılığı kavramsal bilgiyle karıştırdığını ve hareketin taşıdığı anlayışı yazı dökümünün yitirdiği dille ilgili güçlüğü olan öğrenenleri dezavantajlı duruma düşürdüğünü savunur. Onun gösterimi küçüktür: istatistiksel kavramları açıklayan iki mühendislik öğrencisi, belirli fikirler üzerinde kümelenen yüksek güvenli hareketler, kabaca yüzde elli dört ile altmış bir arasında kare ve kutu biçimleri ve daha tutarlı açıklamalara eşlik eden daha sıkı hareket–konuşma koordinasyonu.

## Notlama, geçerlilik ve ölçek sorunu

Üç bulgu, sözlü puanları [[learning-gains|öğrenme kazanımları]] olarak okumaya karşı çıkar. [[asynchronous-oral-assessment-2026|Eşzamansız biçim çalışması]], kendi puan avantajı için öğrenme kazanımlarından feragat eder ve ara sınavda ICC 0,73 ile finalde 0,60 olan öğretmen ile model arasındaki yeniden notlama uzlaşımını bildirir; bu da makine notlamasının ne ölçüde güvenilir olabileceğini sınırlar. [[ai-standardized-patient-scaffolding-medical-2026|Yüz üçüncü yıl tıp öğrencisiyle yapılmış bir RCT]]’te, kademeli açıklamalı vaka materyaline karşı bir simüle hasta sistemi karşılaştırılmıştır; final sınav performansı yükselmiştir (yüzde 55,6’ya karşı 71,8, Hedges’ g = −0,81) ve OSCE iletişim değerlendirmeleri yükselmiştir (beş puanlık ölçekte 2,64’e karşı 3,53), buna karşın ikili tanı doğruluğu istatistiksel olarak aynıdır (yüzde 86’ya karşı 84, P = 1,000). Yalnızca doğruluğa dayalı bir okuma müdahaleyi etkisiz sayardı; yalnızca iletişime dayalı bir okuma ise onu dönüştürücü sayardı.

Bağlayıcı kısıt [[pedagogy|pedagoji]] değil, personel ve donanımdır ve kanıt aritmetiye ilişkin olağanüstü açıktır: on beş öğrenci için dönem başına yirmi sekiz temas saati, CS1 tasarımında yüzden fazla öğrencili bir sınıf için on bir öğretim asistanı ve çevrim dışı mesleki dağıtımda eşzamanlı olarak çalışan on iki öğrenciye hizmet eden bir dizüstü bilgisayar. Sözlü değerlendirmenin yazılı değerlendirmeye karşı hiçbir rastgele denemesi bu çalışma gövdesinde hiçbir yerde yoktur ve farkı ölçen her çalışma, kontrol grubu olmayan tek kurumlu bir tasarımdır. Sözlü değerlendirme, YZ destekli yerine geçmeye bir yanıt olarak iyi desteklenir ve öğrenmede bir iyileşme olarak ince desteklenir.

Hiçbir biçim bu ödünleşimde sabit bir konum tutmaz: sözlü değerlendirmenin gözlemlenebilirliği bir tasarım seçimidir ve uygulanabilirlik maliyeti bir programın kabul ettiği değil dağıttığı bir maliyettir; uygulanabilirlik, iyi uygulamayı aşındıran kısıt değil eğitimsel bir önceliktir ([[assessment-feedback-trilemma-model-2026|Pedlow ve ark. (2026)]]).

Sözlünün bütünlük gerekçesi de zamanla sınırlıdır: [[corbin-ai-glasses-wearable-ai-assessment-2026|Corbin ve ark. (2026)]], YZ gözlüklerinin ve kulaklıklarının canlı bir viva içinde gizli gerçek zamanlı istemler iletebileceğini savunur; çünkü giyilebilir YZ bakış kayması veya algılanabilir bir sinyal üretmez, dolayısıyla etkileşimli sözlü sınavlar artık bağışık değildir.

- **Ölçek tavanı tasarım kısıtıdır.** 73 [[cs-education|bilgisayar bilimi]] eğitimcisiyle yapılan bir atölyede, sözlü ve etkileşimli değerlendirme bireysel anlayışın en güçlü mevcut kanıtı ve en ölçeklenemez çaresi olarak bildirilmiştir; katılımcıların tanımladığı hafifletmeler dağıtım ve örneklemedir: paylaşılan öğretim asistanı havuzları, bir [[summative-assessment|final sınavının]] altında ağırlıklandırılan [[peer-assessment|akran değerlendirmesi]] ve dönen bir öğrenci alt kümesini çağırma ([[computing-assessment-genai-workshop-report-2026|Akbar ve diğerleri, 2026]]).
- **Görüşmeci iskele sağladığında makine notlamalı konuşma hoşgörülüdür.** [[challen-conversational-assessment-chat-exams-2026|Challen ve Zilles (2026)]], [[rubrics|rubrikten]] habersiz bir görüşmeciyi gizli bir değerlendiriciden ayırır; 40 girişimin habersiz yeniden notlanması yüzde 35 oranında hemfikir olmuş ve üst notu, dağıtımdaki değerlendiricinin yirmi kez verdiği yerde iki kez vermiştir.
- Zamanlama yalnızca biçime değil tasarıma aittir. Tek gruplu, on beş haftalık bir Hazırlık Yılı çalışmasında CEFR A2–B1 düzeyindeki 54 öğrenci haftalık tartıştı ve 1., 4. ve son haftalarda dört puanlık sözlü argüman [[rubrics|rubriği]] ile notlandı. Cohen kappa 0,82 düzeyindeki iki puanlayıcı dört alanı ayrı ayrı puanladı, her biri 162 gözlem yaptı ve alanlar ayrıştı: iddia açıklığı 2,10’dan 2,78’e yükseldi, kanıt kullanımı 2,14–2,20 bandından hiç çıkmadı ve mantıksal örgütlenme 2,32’den 2,05’e düştü. Bir kez verilen sözlü sınav, dönemin o noktasında hangi alanlar hareket ediyorsa onu örnekler ([[ahmed-ai-supported-argumentation-saudi-english-2026|Ahmed ve ark., 2026]]).

## Uygulama için çıkarımlar

- **Eğitmenler.** Biçimi seçmeden önce sözlünün neyi belgelendirdiğine karar verin. Öğrencilerden bir yanıt seçmelerini isteyen bir görev tanımayı ölçer, tepkisel konuşmayı değil; biçim yapıdan çıkmalı, tersi değil.
- **Ders koordinatörleri.** Biçimi vaat etmeden önce personel maliyetini fiyatlandırın. On beş öğrenci için dönem başına yirmi sekiz temas saati, vivaları nadir tutan aritmetiktir ve bu maliyeti düşüren YZ kullanımları, yargılayanlar değil, her öğrencinin kendi tesliminden öğretim elemanının gözden geçirmesi için soru üretenlerdir.
- **Sınav yapanlar.** Örneklerken dört güvenilirlik koşulunu izleyin: birden fazla sorgulayıcı, kayda geçmiş ve denetlenebilir oturumlar, bir itiraz yolu ve danışmayan bir sertifikalandırıcı. Öğrencinin kendi işinden çekilen bir örneği incelemek savunulabilir; her şeyi kapsamak karşılanabilir değildir.
- **Program yöneticileri.** Sözlü puanları bir moderasyon sorunu olarak ele alın. Ara sınavda ICC 0,73 ve finalde 0,60 olan eğitmen–model uyumu, kontrol edilmeden şubeler arasında karşılaştırabileceğiniz bir ölçek değildir.
- **Akademik geliştiriciler.** Biçimi prova edin, onun hakkında güvence vermeyin. Bir savunmanın ürettiği kaygı toplumsal ve değerlendiricidir; bu yüzden öngörülebilir koşullar ve deneme oturumları, sınavın düşük riskli olduğuna dair genel bir hatırlatmadan daha fazlasını yapar.

## Kanıtların ince olduğu yerler

Buradaki neredeyse her tasarım, kendi seçilmiş örneklemiyle tek derslik bir pilottur ve biçimler teknolojide olduğu kadar risk düzeyinde de farklılaşır; bu da biçimi sonuçla karıştırır. Hiçbir çalışma öğrencileri dersin ötesinde izleyip sözlünün sonradan neler yapabildiklerini değiştirip değiştirmediğini görmez ve hiçbiri aynı kohortla aynı yapıya karşı iki biçimi sınamaz. Yanlılık ölçülmek yerine kataloglanır: cinsiyet, etnik köken, dil geçmişi ve engellilik boyunca zorluklar pratikten adlandırılır ve bu kümedeki hiçbir çalışma bunlardan herhangi biri için etki büyüklüğü bildirmez. Var olan güvenilirlik rakamları bir eşzamansız pilot ve bir mesleki denemeden gelir ve hiçbiri görevler, puanlayıcılar ve oturumlar arasında bir genellenebilirlik çalışması bildirmez; sertifikasyon için kullanılan bir puanın ihtiyaç duyacağı tasarım budur.

## Yaygın yanlış anlamalar

- **“Sözlü değerlendirme ölçeklenemez.”** [[code-review-genai-cs1|CS1 sözlü kod inceleme çalışmasında]], **haftalık on beş dakikalık görüşmeler her ödevin notunun yüzde yetmişini taşımıştır** ve yapıştırılmış karakterlerin toplam karakterlere oranı hâlâ bilgilendirici kalmıştır. Maliyet gerçektir ve tasarım kurs ölçeğinde uygulanabilirdir.
- **“Sözlü sınavlar yazılı olanlardan daha yumuşaktır.”** Bildirilen pilotta puanlar **yüz yüze çoktan seçmeli testlerinkini aşmıştır: ara sınav ortancası 70’e karşı 92,5 (p < .001) ve final ortancası 86,4’e karşı 94,2 (p = .002)**. Sözlü değerlendirme hoşgörülü seçenek değildi.
- **“Simüle edilmiş bir karşılaşma, kademeli açıklamalı vakalara eşdeğerdir.”** [[ai-standardized-patient-scaffolding-medical-2026|yüz üçüncü yıl tıp öğrencisiyle yapılmış bir RCT]]’te simüle hasta sistemi **kademeli açıklamalı vaka materyalleriyle** karşılaştırılmıştır; bu, eşdeğerliğin varsayılması değil doğrudan sınanmasıdır.
