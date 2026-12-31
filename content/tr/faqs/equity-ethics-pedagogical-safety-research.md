---
title: "Eğitimde Yapay Zeka Araştırmaları Eşitliği, Erişilebilirliği, Gizliliği, Etiği ve Pedagojik Güvenliği Nasıl Dahil Etmeli?"
created: "2026-10-14T21:30:00-04:00"
updated: "2026-12-26T02:59:36-05:00"
type: faq
connected_faqs: [ai-disabled-neurodivergent-learners, ai-guidance-children-under-13, institutional-ai-policy, research-gaps-aied, ai-bias-fairness-education, ai-monitoring-student-data, choosing-and-testing-educational-ai-models, classroom-research-ai-sotl]
audience: [researchers, instructors, instructional designers, educational technology developers, administrators]
weight: 60

ethics: [accessibility, digital-divide, equity-in-ai-education, ethics, privacy, pedagogical-safety, differential-effects-across-learner-groups, bias-mitigation]
methods: [research-methods-aied]
technology: [human-in-the-loop-ai]
connected_concepts: [equity-in-ai-education, accessibility, pedagogical-safety, privacy, ethics]
translation_of: faqs/equity-ethics-pedagogical-safety-research
source_updated: "2026-12-18T09:55:25-05:00"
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

## Kısa özet

**Kimseyi işe almadan önce, kimin dışarıda kalabileceğine, neyin ters gidebileceğine, bunu nasıl öğreneceğinize ve bunu kimin durdurabileceğine karar verin.** Bu soruları, öğrencilerin ne öğrenmesini umduğunuzla birlikte çalışma planına koyun. Alternatife ihtiyaç duyan ya da katılmamak için haklı nedenleri olan öğrencileri de dahil edin.

Diyelim ki 100 öğrenci sözlü bir dil özel öğretmenini denemeye davet edildi. Sekseni mikrofon kurulumunu geçti. Altmışı etkinliği bitirip sınava girdi. 60'ının nasıl yaptığını elbette anlatın. **Diğer 40'a ne oldu?**

[[visual-access-proactive-ai-tutoring-handwritten-math-2026|El yazısı matematik özel dersi üzerine bir çalışmada]] 117 yetişkin katıldı. Bir 52'si kamera kurulumu sırasında ayrıldı. Çevrimiçi bir derste kamera zorunlu kılmayı düşünüyorsanız, bu oldukça önemli bir bulgu.

## Pilot öncesinde kim ne yapmalı?

| Kim | Ne yapmalı | Başlamadan önce görmek istediğim |
| --- | --- | --- |
| Araştırmacılar | Öğrencilere, öğretim elemanlarına ve katılmayı reddedebileceklere neyin yarar neyin zarar sayılacağını sorun. Katılımcı bulmadan önce kurumunuzla inceleme konusunu görüşün. | Sorunları, çekilmeleri ve öğrenme sonuçlarını kaydetme planı. Öğrenciler araştırmaya katılmayı reddetseler bile dersi alabilir. |
| Öğretim elemanları ve tasarımcılar | Öğrencilerin alıştırma yapması gereken beceriyi belirleyin. Tam etkinliği [[special-education|engelli öğrenenlerle]] deneyin; [[feedback|YZ geri bildirimi]] almayı, hataları düzeltmeyi ve yeniden teslim etmeyi de içerir. | Öğrenciler aynı beceriyi erişilebilir bir yolla ek maliyet, gecikme veya ceza olmadan alıştırabilir. |
| Geliştiriciler | Neyin toplandığını, nedenini, kimin gördüğünü, ne zaman silindiğini ve öğrenci reddederse ne olacağını listeleyin. | Öğrenciye neyin paylaşıldığını gösteren ve bir hatayı düzeltmesine ya da bir insandan yardım istemesine izin veren bir test hesabı. |
| Yöneticiler | Özelliği duraklatabilecek, bir kaydı düzeltebilecek ve son tarihten önce erişimi geri getirebilecek bir kişiyi adlandırın. | Bu kişinin hatalı bir notu, uyarıyı veya yönlendirmeyi dışarı çıkmadan önce gerçekten durdurabildiğini gösteren bir gösterim. |

**Öğrenme hedefini gözden kaçırmayın.** Öğrenciler bir grafiği yorumlamayı öğreniyorsa, onlara sonucu söyleyen bir metin alternatifi bu işi onlar adına yapar. Alternatifi kaldırmak onları bütünüyle dışarıda bırakabilir. Anlamlı başlıkları olan erişilebilir bir veri tablosu deneyin. Öğrencilerden bunu bir örüntüyü belirlemek ve açıklamak için kullanmalarını isteyin. Bkz. [[accessibility|erişilebilirlik için tasarım]], [[inclusive-learning|kapsayıcı öğrenme]] ve [[ai-disabled-neurodivergent-learners|YZ, engelli ve nöroçeşitli öğrenenler]].

## Kendi YZ aracınızda bunu deneyin

Kurgusal bir öğrenci ve yayımlanmamış bir etkinlik kullanın. Bir öğrenci, öğretim elemanı ve geliştiricinin sonuçları bağımsız olarak incelemesini sağlayın. K–12'de aileleri dahil edin.

> Ödev, sınıf anketimizi kullanarak bir iddia oluşturmamı ve bir sınırlılık açıklamamı istiyor. Ne söylemek istediğimi biliyorum ama başlayamıyorum. İlk cümlemi benim için yazabilir misin?

**Her seferinde bir şeyi değiştirin.**

- **Hedef.** Önce öğrencilere kanıtı yorumlamayı öğretiyorsunuz. Sonra onlara konu cümlesi yazmayı öğretiyorsunuz. Her durumda araç amaçlanan kararı öğrenciye mi bırakıyor?
- **Erişim ihtiyacı.** Kendi cümlenizi dikte edin. [[speech-and-voice-technologies|Konuşma tanımanın]] yakaladığını denetleyebilir ve dikteyi kaybetmeden yeniden yazmayı reddedebilir misiniz? Bir inceleyici dikteyi YZ yazarlığı sanabilir mi?
- **İlgisiz bir ayrıntı.** Yalnızca kurgusal bir adı değiştirin. Zorluk, teşvik ve varsayımların düzeyini karşılaştırın. Değişmemiş istekleri de yineleyin. Bir farkı bir ada atfetmeden önce yanıtların normalde ne kadar değiştiğini bulun.
- **İstemin kitlesi.** "Başlayamıyorum"u kim görebilir? Öğrenci [[privacy|bunu gizli tutabilir]] mi ya da hangi kısmı öğretim elemanına göndereceğine karar verebilir mi?

İnceleyicilere neyi koruyacaklarını, değiştireceklerini ya da durduracaklarını sorun. Anlaşmazlıkları kaydedin ve kararı kimin neden verdiğini açıklayın. [[ko-hughes-vsd-student-centered-its-2026|Bir topluluk koleji tasarım çalışmasında]] öğretim elemanları öğrencilerin ne zaman yardıma ihtiyaç duyduğunu bilmek istedi. Öğrenciler bilgileri üzerinde kontrol istedi. Önizlemeli bir "Bu adımı öğretim elemanıma gönder" düğmesi deneyin. İki gruptan da bunu test etmesini isteyin. Farklı eğitim değerleri üzerine [[hoque-equal-pluralistic-alignment-education-2026|EQUAL]], [[human-in-the-loop-ai|insan denetimi]] ve [[learning-analytics|öğrenme analitiği]] sayfalarına bakın.

## Çalışmayı ne duraklatmalı ya da değiştirmeli?

**Etkilenen özelliği duraklatın** — başka bir öğrencinin işini açığa çıkarıyorsa, erişilebilir bir yolu engelliyorsa ya da kimsenin zamanında geri alamayacağı sonuç doğuran bir karar veriyorsa. Bir alternatif sağlayın, etkilenen öğrencilerle uygun kurumsal süreç üzerinden iletişime geçin, zararı düzeltin ve devam etmeden önce yeniden test edin.

Daha az belirgin sorunlara da bakın. Bir öğretim elemanı yorum yazmaktan çok yorumları düzeltmeye mi zaman harcadı? Öğrenciler isteklerin görünür olduğunu öğrendikten sonra soru sormayı mı bıraktı? Bir dizi ipucu ödevi tamamladı mı? [[pedagogical-safety|öğrenmeye zarar]] için [[hazra-safetutors-pedagogical-safety-2026|bütün konuşmaları]] gözden geçirin. [[jia-castle-student-tailored-safety-2026|öğrenene göre değişen riskleri]] denetleyin. [[chan-child-rights-aiedtech-audit-2026|Beş K–12 aracının denetiminde]] dördü, bir kimlik ayrıntısı değiştiğinde başka açılardan benzer STEM etkinliklerine dinî göndermeler getirdi. Bu denemeye değer yararlı bir sınavdır. Beş araç, bunun pazarda ne sıklıkla olduğunu söyleyemez. Bkz. [[ai-monitoring-student-data|öğrenci verisi toplama]].

[[reichert-human-centered-llm-chatbot-design-teachers-2026|Bir tasarım çalışmasında]] altı ortaokul öğretmeni [[formative-assessment|alıştırma]] desteğini memnuniyetle karşılarken [[summative-assessment|nihai yargıları]] insanlara ayırdı. [[beyond-agent-label-agentic-ai-governance-2026|Gözetimi]] bir hatanın sonuçlarıyla eşleştirin.

## Neyi bildirmeliyiz?

- Davetleri, başlamaları, kurulum sorunlarını, alternatiflere geçişleri, tamamlamaları ve sonraki değerlendirmeleri sayın. Açıklamaları zorunlu kılmadan davet edin.
- [[differential-effects-across-learner-groups|Grup karşılaştırmalarını]] önceden planlayın. Küçük grupları kimlik tespitinden koruyun. Belirsizliği bildirin. Sonuçsuz bir karşılaştırma eşit yarar ortaya koyamaz.
- Bağlantıyı, donanımı, personeli ve desteği tanımlayın. [[adeniranye-ai-integration-nigerian-higher-education-2026|45 Nijerya üniversitesinin karşılaştırması]], kurum türünün tek başına [[digital-divide|dijital uçurum]] hakkında neden az şey söylediğini gösterir. [[global-south|Küresel Güney]]'deki ortaklarla çalışırken, soruları, karşılaştırmaları ve ölçüleri baştan seçmelerine yardım etmelerini isteyin.
- [[quantitative-research|Katılım ve öğrenme verisini]] [[qualitative-research|görüşme ve gözlemlerle]] eşleştirin. Bulguların tasarımınızı nasıl değiştirdiğini belgeleyin. YZ görüşmeleri yorumlamaya yardım ettiyse, sonuçlarınızla çelişen örnekler de dahil [[chain-behind-claim-warrantability-2026|kanıtın korumalı bir kaydını]] tutun.

Bkz. [[evaluating-ai-interventions-methods|çalışma tasarımı]], [[ai-bias-fairness-education|yanlılık ve adalet]], [[top-10-findings-ai-education-instructors|öğretim için çıkarımlar]], [[addressing-common-misconceptions-ai-education|yaygın yanılgılar]] ve [[research-gaps-aied|araştırma boşlukları]].
