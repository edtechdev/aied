---
title: "Grup ve İşbirlikli Ödevlerde Yapay Zekâyla Nasıl Başa Çıkmalıyım?"
created: "2026-10-14T22:45:00-04:00"
connected_faqs: [ai-help-hurt-collaborative-learning, course-ai-policy, asynchronous-online-courses-ai]
weight: 60
type: faq
foundations: [agency]
pedagogy: [collaborative-learning]
assessment: [assessment, group-work, peer-assessment, academic-integrity]
methods: [meta-analysis-systematic-review, mixed-methods-research]
research_method: [interviews]
audience: [instructors, instructional designers, assessment designers]
level: [higher ed, secondary]
translation_of: faqs/group-work-ai
source_updated: "2026-11-26T04:20:00-05:00"
updated: "2026-11-29T16:17:29-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-01"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-14"
    agent: hermes-agent
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

Grup sunumu cilalı ve tutarlı bir halde geri geliyor, ama hiçbir üye içindeki argümanı açıklayamıyor. Ya da notlar eşit çıkıyor ve sonradan öğreniyorsunuz ki bir öğrenci işin tamamını [[generative-ai|üretken YZ]] üzerinden geçirmiş, diğer üçü ise ortak notaya yaslanmış. Dosyadaki hiçbir şey bunlardan hangisinin olduğunu söylemiyor ve [[rubrics|rubriğinizde]] herkesin karşıladığı bir işbirliği maddesi var.

Bir meslektaşınıza vereceğiniz yanıt şu: YZ'nin yerine kurs başına değil görev başına karar verin; grubun YZ üzerine yürüttüğü müzakeresini teslim ettikleri ve sizin notlandırdığınız bir şeye dönüştürün; işi paralel sohbet robotu oturumlarına bölünemeyecek biçimde sıralayın ve her üyenin tek başına yanıtladığı en az bir bileşen bırakın. Bunların hepsi görev tasarımıdır ve hiçbiri YZ'siz bir kontrol koşuluna karşı sınanmamıştır; yani kanıtlanmış bir çözümü uygulamıyor, bir tasarım argümanı kuruyorsunuz.

İzleyen kısım nasıl'ı anlatır: yönerge, beyan, sıra, rubrik ve yapıştırabileceğiniz ifade. [[ai-help-hurt-collaborative-learning]] ise neden'i: araştırmanın neyi desteklediği, her iddianın ne kadar güçlü olduğu ve grubunuzun hangi örüntüde olduğu.

## Kısa özet

**1.** İzni görev aşaması düzeyinde yazın. Hangi aşamaların YZ'ye açık olduğunu, hangilerinin olmadığını ve nedenini söyleyin.

**2.** Grubun ne yapmamaya karar verdiğini kaydeden, birlikte yazılmış kısa bir YZ kullanım beyanı isteyin ve gerekçelendirmeyi notlandırın.

**3.** Grubun ortak anlayış kurduğu aşamaları koruyun: çerçeveleme, anlaşmazlık, uzlaşma.

**4.** Erişim yapılandırmasını bilinçli seçin. Tek paylaşılan arayüz müzakere edilmiş, görünür kullanım üretir; özel [[prompt-engineering|istem metinleri]] göremediğiniz akışlar üretir.

**5.** Her üyenin tek başına yanıtladığı bir bileşen bırakın ve bunu yazarlık değil anlama üzerine kurun.

**6.** Bir grubun ölçülülüğünü düzeltmeden önce okuyun. YZ'yi geri çevirmek bilinçli [[self-regulated-learning|öz düzenleme]] kadar sıradan bir yabancılık da olabilir.

## İzni kurs başına değil aşama başına yazın

[[chen-zou-genai-group-assessment-agency-2026|Chen ve Zou (2026)]], notun %30'unu oluşturan bir sunum hazırlayan üç ile beş kişilik grupları, "yalnızca açık kabul beyanıyla kullanım" diyen [[educational-policy-ai|kurumsal bir politika]] altında inceledi. Üretken YZ fikir üretimi, dil düzeltmesi, görsel düzen ve metin yazımı için izinliydi. Bu tek izin verici politikanın içinde gruplar, her iki yanında da savunulabilir gerekçesi olan karşıt sonuçlara ulaştı ve görevin tasarımı bir grubun hangi sonuca vardığını şekillendirdi. Çalışma tek bir kursta 52 öğretmen adayıyla yapılmıştır ve yazarlar buldukları örüntülerin beklenmesi gereken bir dağılım olarak değil, tasarıma verilebilecek olası yanıtlar olarak okunmasını ister. Kurs düzeyi bir kural, bir grubun ne yapacağını belirlemez.

Öyleyse izni ürün düzeyinde yazın. YZ'ye açık olan aşamaları ve onun olmadan çözülmesi gereken aşamaları adlandırın, çizginin orada neden durduğunu öğrencilere söyleyin.

Yönergeye yapıştırabileceğiniz bir sürüm:

> Bu ödev dört aşamalıdır. 1. ve 3. aşamalar YZ'ye açıktır: alternatifler, kendi taslağınıza geri bildirim ve dil için üretken YZ kullanabilirsiniz. 2. ve 4. aşamalar YZ'ye kapalıdır: bunları YZ olmadan yapın ve notlarınızı getirin. YZ'yi kullandığınız her yerde istem metinleri, tarih ve kimin çalıştırdığıyla birlikte [klasör] içindeki paylaşılan belgeye gider.

Üç cümle ve her biri grubun aksi hâlde özel olarak vereceği bir kararı ortadan kaldırır. Gerekçe cümlesi süs değildir: Chen ve Zou'nun grupları akıl yürüterek karşıt sonuçlara ulaştı; yani bir aşamanın neden kapalı olduğunu anlayan grup, teslim tarihi sıkıştığında çizgiyi tutabilen gruptur.

Öğretmenler kurulundaki dayanağınız konusunda dürüst olun. İki derlemenin hiçbiri YZ'yi esirgemenin öğrenme çıktılarını iyileştirdiğini iddia etmiyor. Sav, ödünleşimin yapısına dayanıyor — YZ, ortak anlayışı üreten müzakeresini sıkıştırır — ölçülmüş bir karşılaştırmaya değil.

## Gruba YZ müzakeresini teslim ettirin

Chen ve Zou'nun merkezi tasarım argümanı, kabul edilebilir üretken YZ kullanımının müzakeresinin kendisinin açık ve değerlendirilebilir bir çıktıya dönüşmesi gerektiğidir. Ekipler, normu akran baskısına ya da algılanan riske bırakmak yerine, üretken YZ'nin nasıl kullanılacağını ve kullanılmayacağını kolektif olarak gerekçelendirmeli ve belgelemelidir. Bu ürün ancak grup gerçekten konuştuysa var olur; ona puan değeri kazandıran da budur: uygulanamaz bir kuralı gözden geçirilebilir öğrenci yargısına çevirir.

Üç soru yeterli ve yarım sayfaya sığar:

> 1. YZ'yi aşama aşama ne için kullandık?
> 2. Neyi **kullanmamaya** karar verdik ve neden?
> 3. Ürettiğini başka bir kaynakla nasıl denetledik?

Olumsuzu da olumlu kadar isteyin. Grubun ne yapmamaya karar verdiğini ve nedenini kaydeden bir beyan, size araç listesinden daha fazlasını söyler. Ayrıca anlaşmazlığa düşen bir gruba o anlaşmazlığı koyacak bir yer verir; bu da genellikle işin zor kısmının halledilmiş olması demektir. Üçüncü soru, YZ'yi kullanan bir grubu onu denetleyen bir gruptan ayıran sorudur.

Gerekçelendirmeyi notlandırın, uyumu değil. Gerçek bir anlaşmazlığı adlandırıp çözen bir beyan için süreç satırında iki puan, bir araç listesi için verilecek beş puandan iyidir.

Belgenin ortak bir anlayışı yansıttığını varsaymayın. [[genai-group-writing-strategies-2026|Korchak, Costley ve Fanguy (2026)]], bilimsel yazma kursunda 10 lisansüstü öğrenciyle görüştü; gruplar bu kursta üretken YZ'yi önceden planlanmış stratejilerle ya da paylaşılan belgelerde eşgüdülenen açık, bireysel yönelimli etkileşimlerle kullanmıştı. En keskin gözlemleri şu: öğrencilerin anlatıları zaman zaman kendi yazılı [[reflection|yansıtmalarıyla]] çelişiyordu ve bir öğrenci grup stratejisi olmadığını söylerken yazılı olarak bir strateji tarif ediyordu. Her üyeye eşit ölçüde görünmeyen bir strateji, size de güvenilir biçimde görünmez.

## İşi bölünemeyecek biçimde sıralayın

Kanıt sayfasındaki mekanizma bunu yönetir: YZ müzakeresini sıkıştırıyorsa, korunmaya değer olan, grubun ortak anlayış inşa ettiği kesitlerdir ve bir rubrik maddesi onları koruyamaz. Chen ve Zou'nun rubriği zaten çokkültürlü bir tema altında bütünleme ve tutarlılık, her üyenin yansıtıcı içgörüsünün kendi sınıf katkısına bağlanması ve gösterilmiş grup işbirliği talep ediyordu. Üç grup yine de bölüp yönetti.

İfadeyi değil sırayı değiştirin. Bölünmeye direnen dört aşamalı bir yapı:

> **1. Çerçevele (YZ'ye kapalı).** Grup, soruyu, hedef kitleyi ve başarı ölçütlerini tek bir paylaşılan belgede yazar. On beş dakika, herkes hazır.
> **2. Alternatifler üret (YZ'ye açık).** Üyeler ayrı ayrı ya da birlikte istem yazar ve her istem metni ile çıktıyı paylaşılan belgeye yapıştırır.
> **3. Karar ver (YZ'ye kapalı).** Grup, alternatifleri bir konuma indirgeyerek tartışır, neyi ve neden reddettiğini kaydeder ve geriye kalan en güçlü itirazı adlandırır.
> **4. Taslak ve savunma (karma).** Bölümler YZ ile taslaklanabilir; bütünleme toplantısı YZ'ye kapalıdır ve her üye yazmadığı bir bölümü açıklar.

Ödeme yapan aşama 3'tür. Chen ve Zou'nun işbirliğine yönelimli grupları iş akışlarını tartışma, üretken YZ'ye dışsallaştırma, kolektif gözden geçirme ve yeniden tartışma olarak yeniden kurdu ve 3. aşamanın kurumsallaştırdığı döngü budur. Etkinleşmemiş grupları ise işi bireysel platformlarda ayrık alt görevlere böldü; yalnızca 2. ve 4. aşamaların izin vereceği şey de budur.

Bütün ekibin aynı konuşmada olmak zorunda olduğu en az bir aşama koyun ve o aşamanın çıktısını teslim edilebilir bir ürün yapın — reddedilen alternatifler notu, karar günlüğü, müzakere beyanı. Toplanmayan her şey pratikte isteğe bağlıdır.

## Merkeze tek bir arayüz koyun ve onu bilinçli seçin

[[xu-genai-collaborative-space-2026|Xu ve arkadaşları (2026)]], üçer kişilik altı gruptaki 18 öğrencinin yaklaşık 45 dakika boyunca tek bir paylaşılan ChatGPT-4 arayüzünde çalışmasını gözlemledi ve dokuz öğrenciyle daha eşzamansız ekip çalışması üzerine görüştü. Paylaşılan ve görünür bir arayüzle ekipler kolektif istek metinlerini birlikte inşa etti, yinelenen bir ortaya çıkar–değerlendir–yerleştir döngüsü yürüttü, sohbeti paylaşılan dış bellek olarak kullandı ve YZ'nin rolünü açıkça müzakere etti. Eşzamansız çalışmada özel istek metinleri ve çıktıların etiketten arındırılması, paylaşılan bir bilişsel modeli sürdürmenin maliyetini yükselten opak, özelleşmiş bilgi akışları üretti.

Pratik fark, istek metninin bir grup ürünü olup olmamasında. İstek metinlerini ve çıktıları içeren paylaşılan bir belge size okunacak bir şey, gruba da tartışacak bir şey verir. Özel istek metinleri her üyeye farklı bir asistan ve ortak bir kayıt bırakmaz — bunu bilinçli yapıp yapmadığınız fark etmeksizin bu bir seçimdir.

Kanıt sayfası tam karşıtlığı taşır: eşzamansız durumun neden daha kötü olduğu ve bir kontrol noktasının buna ne yaptığı dahil.

## Her üyenin tek başına yanıtladığı bir bölüm bırakın

Grup notunu bireysel bir bileşenle eşleştirin: kendi anlayışlarının [[oral-assessment|sözlü savunması]] ya da taslağını yazmadıkları herhangi bir bölümün yazılı açıklaması. Bu aynı zamanda bedavacılık sorununa dürüst yanıttır; çünkü yazarlığı değil anlamayı notlandırır ve grup notu zaten her zaman anlamanın vekiliydi.

Zaten yazdığınız tutarlılık maddesinden daha belirsiz olmayan üç rubrik maddesi:

> - **Bireysel anlama.** Yazmadığı bir bölümün gerekçesini, o bölümün bir sınırlılığı dahil açıklar.
> - **Süreç kanıtı.** Teslim edilen YZ kullanım beyanı reddedilen bir seçeneği adlandırır ve reddi gerekçelendirir.
> - **Bütünleme.** Bölümler birbirleriyle tartışır; grubun konumu kendi en güçlü itirazının karşısında ayakta kalır.

[[llm-critical-thinking-teamwork-review|Martínez-Peláez ve arkadaşları (2025)]], LLM'lerin eksik ya da yanlış yanıtlar üretmesinin öğrencileri materyali sorgulamaya, doğrulamaya ve iyileştirmeye ittiğini belirtiyor. Bireysel denetim noktasında dinlemeniz gereken alışveriş budur: aracın neyi yanlış yaptığını ve bunu nasıl bulduğunu söyleyebilen bir öğrenci.

Tespit, bireysel katkıları ayırmak için yanlış araçtır. Bu altı çalışmanın hiçbiri dedektörleri grup ortamlarında sınamıyor ve bir grup ürünü bunun için en kötü durumdur: birkaç yazar, tek dosya ve paylaşılan bir hesabın düzleştirdiği bir revizyon geçmişi.

## Grupları üyelerin neye inandığına göre kurun, kimin arkadaş olduğuna göre değil

YZ'nin ortak bir referans noktası mı yoksa bir başvuru kaynağı mı olacağı, kısmen gruplarınızın şimdiden ne kadar hemfikir olduğuna bağlıdır. [[wang-genai-metacognitive-prompting-preconceptions-2026|Wang vd. (2026)]] çalışmasında on dört [[teacher-role|öğretmen adayı]] grubu, talep üzerine çalışan [[metacognition|bilişüstü]] bir sohbet botuyla 60 dakikalık bir simülasyon sorgulaması yürüttü. Üyeleri fizik konusunda farklı [[prior-knowledge|ön kabullere]] sahip olan gruplar YZ kullanımını kavramsal konuşma üzerinden yönlendirdi ve YZ etkileşim ağlarının merkezinde yer aldı; zaten hemfikir olan gruplar doğrusal bir soru-sonra-yanıt yolunu izledi ve çıktıya yönelik olumsuz değerlendirmeyi sürdürdü; yazarlar bunu kısmen, uzlaşma oluştuktan sonra gelen proaktif istemlere bağlıyor. İki tür grup da aynı türden sorular sordu, yani değişen şey hacim değil, içselleştirme oldu.

Bundan iki adım çıkar ve ikisi de ucuzdur:

- Temel kavram üzerine kısa bir ön test uygulayın ve yanıt örüntülerini gruplar arasında karıştırın; öğrencilerin kendilerini rahat gruplara seçmesine izin vermeyin.
- Hızla yakınsayan gruplarda [[self-regulated-learning|paylaşılan düzenleme istemlerini]] itmek yerine talep üzerine tutun, çünkü uzlaşmadan sonra gelen bir dürtme kesinti olarak okunur.

Bunu bir kural değil, bir hipotez olarak ele alın. Bu on dört grup, tek bir konuda 60 dakikalık tek bir görev, tek bir ülkedeki öğretmen adayları ve kodlamadan önce Fince'den çevrilmiş dökümlerdir.

## Öğretim elemanları ve yöneticilerin bu konuda yanlış anladığı şeyler

Net bir kurs politikası grupların ne yapacağını kesinleştirir. Chen ve Zou, grupların tek bir izin verici politikanın içinde karşıt sonuçlara vardığını gördü. Belirleyen şey görev, rubrik ve grubun riski kendi okuma biçimiydi.

Bir işbirliği ölçütü işbirliği üretir. Rubrikleri bütünleme, tutarlılık ve gösterilmiş işbirliğini adlandırıyordu ve üç grup yine de işi parçalara ayırıp yeniden birleştirdi. Ölçütler ürünü tanımlar; etkileşimi sıralama üretir.

Grup çalışmasının asıl sorunu bedavacılıktır ve YZ bunu kötüleştirir. Buradaki hiçbir çalışma YZ'nin bedavacılığı kötüleştirdiğini ya da herhangi bir müdahalenin onu azalttığını göstermiyor. Adalet şikâyeti araçtan önce de vardı.

Grup çalışmasında daha fazla YZ daha iyi işbirliği demektir. Yararlar gerçek ve risk tarafı büyük ölçüde kavramsal, ama belirli zararlar kullanımı en üst düzeye çıkarmak yerine etkileşimi korumayı haklı çıkaracak kadar fazla.

Paylaşılan belge, paylaşılan süreç demektir. Korchak, Costley ve Fanguy yazılı yansıtmalarla çelişen anlatılar buldu. Klasöre değil karar günlüğüne bakın.

## Duyacağınız itirazlar

**"300 öğrencim var. Sözlü savunma yapamam."** O zaman 300 tane yapmayın. Bireysel açıklamayı herkes için yazılı isteyin ve teslim edilen iş önceki işlerle uyuşmadığında sözlü denetimleri örneklem alarak yapın. Mesele, her üyenin bir konuşmanın mümkün olduğunu bilmesi.

**"Süreci notlandıramam."** Zaten onun bir vekilini notlandırıp sonuca ürün kalitesi diyorsunuz. Yalnızca süreç gerçekleştiyse var olan ürünü notlandırın: müzakere edilmiş YZ kullanım beyanı, karar günlüğü, kısa bireysel açıklama. Üçü de sınırlı ve denetlenebilir.

**"Bu bölümün politika sorunu değil mi?"** Bölüm varsayılanı belirleyebilir. Sizin ödevinizin sırasını belirleyemez. Aynı kurumsal politika, göreve bağlı olarak farklı grup davranışı üretti; bu da kararı, siz isteseniz de istemeseniz de elinize bırakır.

## Bu hafta yapılacaklar

**1.** Bir sonraki grup ödev yönergesine yarım sayfalık, birlikte yazılmış bir YZ kullanım beyanı ekleyin ve gerekçelendirmeye not verin. Grubun YZ'yi ne için kullanmamaya karar verdiğine bir satır ayırın.

**2.** Görevin bağımsız parçalara ayrılıp yeniden birleştirilebilen aşamasını bulun. Bir aşama bütün ekibi aynı anda gerektirecek biçimde yeniden sıralayın ve o aşamanın topladığınız bir şey üretmesini sağlayın.

**3.** Rubriğe bir bireysel denetim noktası ekleyin: öğrencinin taslağını yazmadığı bir bölüm üzerine kısa yazılı açıklama ya da iki dakikalık sözlü savunma.

**4.** Yönergede YZ'siz kesitleri adlandırın ve her biri için tek cümleyle neden YZ'siz olduklarını söyleyin.

**5.** İstek metinlerinin nerede yaşayacağına karar verin. Yanıt "her öğrencinin kendi tuttuğu yerde" ise, bunu söylemeden özel istek metnini seçmişsiniz demektir.

## Bundan sonra nereye gidilmeli

[[ai-help-hurt-collaborative-learning]] kanıt yoldaşıdır: birleştirilmiş çalışmaların ne gösterdiği, verimlilik ile etkileşim kaybının neden aynı mekanizmayı paylaştığı ve hangi zararların savunulmuş değil kurulmuş olduğu. [[group-work|Grup Çalışması]] ve [[collaborative-learning|İşbirlikçi Öğrenme]], grup değerlendirmesi ve işbirliğini üretken kılan şey üzerine temel kanıtı taşır. [[course-ai-policy|Kurs YZ Politikası]] öğrencilerin gerçekten okuduğu kurs düzeyi ifadeyi ele alır, [[redesign-assessment-ai-era|Değerlendirmenin Yeniden Tasarlanması]] bunun içinde yer aldığı yeniden tasarımı kapsar, [[academic-integrity|Akademik Dürüstlük]] ise usulsüzlük tarafının ele alındığı yerdir.
