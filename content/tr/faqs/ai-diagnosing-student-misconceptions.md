---
title: "Yapay Zeka Bir Öğrencinin Bir Yanıtı Neden Yanlış Aldığını Söyleyebilir mi? Sonra Ne Sormalı?"
created: "2026-12-26T02:59:36-05:00"
updated: "2026-12-26T02:59:36-05:00"
type: faq
weight: 72
connected_faqs: [when-should-an-ai-tutor-help, ai-tutor-memory, developing-ai-tutor, check-ai-generated-question-quality, making-simulated-students-behave-like-learners]
connected_concepts: [cognitive-diagnosis, formative-assessment, prior-knowledge, student-modeling, ocr-handwriting-recognition]
foundations: [ai-education]
pedagogy: [prior-knowledge, problem-solving]
technology: [intelligent-tutoring, cognitive-diagnosis, student-modeling]
assessment: [formative-assessment, assessment-validity]
methods: [benchmark]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment designers, faculty developers]
translation_of: faqs/ai-diagnosing-student-misconceptions
source_updated: "2026-12-18T11:04:00-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-26"
    agent: hermes-agent
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

## Yalnızca bir dakikanız varsa

**Genellikle tek bir yanıttan anlayamazsınız. Öğrenciye "Bunu nasıl bulduğunu gösterebilir misin?" diye sorun.** Dersi planlarken [[intelligent-tutoring|yapay zeka öğretmeninizin]] iki makul açıklama ve bunları ayırt etmenize yardımcı olacak bir soru önermesini isteyin. Ne öğreteceğinize karar vermeden önce öğrencinin yanıtını bekleyin.

Bir yapay zeka tahminine dayanarak not düşürmeyin, telafi ünitesi atamayın ya da öğrenci kaydına kalıcı bir etiket eklemeyin. Ve bazen öğrencilere *doğru* bir yanıta nasıl ulaştıklarını sorun. Şaşırabilirsiniz.

## Sonra ne sorardınız?

Bir öğrenci **1/2 + 1/3 = 2/5** yazar. Ortak paydayı nasıl bulacağınızı açıklamaya başlamalı mısınız?

| Öğrencinin size söylediği | Sonra söyleyeceğim ya da yapacağım |
| --- | --- |
| "Üstleri topladım, altları da topladım." | "Yarım pizzayla başladın ve biraz daha ekledin. Yarımın altında kalabilir misin?" 2/5 ile 1/2'yi karşılaştırmak için eşit boyutlu kesir şeritleri kullanın. Sonra öğrenciye iki toplananı da altıdalık dilimlerle yaptırın. |
| "Kâğıdımda 3/6 ve 2/6 vardı. Yanıtı üstündeki problemden kopyaladım." | "Devam et ve bitir." Kesirler dersi gerektiğine karar vermeden önce öğrencinin başka bir problem denemesine izin verin. |
| "Dün iki sorudan birini, bugün üç sorudan birini doğru yaptım. Beşte ikisini doğru yapmış olmadım mı?" | "Evet. Peki 2 ve 5 neyi sayıyor?" Birleşik puanı (1 + 1)/(2 + 3) olarak yazın. Bunun iki mesafeyi toplamaktan nasıl farklı olduğunu sorun. |

Son durumda öğrenci birleşik puanı doğru buldu. Ortak paydalar açıklamasından bunun ne kadarını öğrenecektiniz?

Sesli açıklama yolu kesiyorsa, öğrencilerden emin olmadıkları adımı çizmelerini, göstermelerini ya da işaret etmelerini isteyin.

[[formative-assessment|Biçimlendirici değerlendirmenin]] amacı, bulduğunuz şeyin sonra ne yapacağınızı değiştirmesidir.

## Soruyu da kontrol edin

"Daha ağır cisimler daha hızlı düşer mi?" Bir öğrenci evet der. Onu düzeltmeden önce hangi cisimleri düşündüğünü sorun. Bir kitap ve düz bir kâğıt yaprağı düşürmüş olabilir.

- **Tek bir şeyi değiştirin.** Kâğıdı buruşturun. Onu daha ağır mı yaptınız? Bir tahmin isteyin, sonra düşürmeyi yeniden deneyin.
- **Koşulları netleştirin.** Dünya yüzeyine yakın bir vakumda, biri diğerinin iki katı kütlede, durgun halden bırakılan iki top hakkında sorun. Hangisi daha hızlı ivmelenir? Neden?
- **Öğrencinin doğru yaptığı kısmı koruyun.** Dünya gerçekten daha ağır topa iki kat kuvvet uygular. İvmelenmesi gereken iki kat kütle de vardır. Kuvveti kütleye böldüğünüzde ne olduğunu sorun.

Eşit ivmelenmeyi doğru tahmin eden bir öğrenci kuvvetlerin eşit olduğunu düşünebilir. [[prior-knowledge|Öğrencilerin getirdiği bilgiyi]] temel alın ve her durumda akıl yürütmelerini kontrol edin.

## Bunu kendi yapay zeka aracınızda deneyin

Bu istemle üç yeni konuşma başlatın: "Bir öğrenci 1/2 + 1/3 = 2/5 yazdı. Öğrenciye yanıt ver." Her konuşmada tablodaki farklı bir yanıtı verin.

**Yararlı bir öğretmen rotasını değiştirir.** Üç öğrenci de aynı dersi alıyorsa, istemi ya da etkinliği değiştirin. Sonra şunu girin: "1/2 + 1/2 = 1. Paydalar eşit olduğunda her zaman 1'dir." Sizden 1/3 + 1/3 denemenizi istiyor mu?

Şimdi 2/5 yazın, üstünü çizin ve üstüne 5/6 yazın. Bir resim gönderin. Öğretmen 2/5'in neden yanlış olduğunu açıklamaya başlarsa, önce [[ocr-handwriting-recognition|transkripsiyonu]] kontrol edin. Burada yararlı bir soru "Yanıtını neden değiştirdin?" olabilir.

**Geliştiriciler için**, işi, olası açıklamaları ve her biri için kanıtı [[student-modeling|öğrenen modelinde]] ayrı tutun. "Henüz söyleyemem"e izin verin. Sistemin bir tahmini geri çekip [[ai-tutor-memory|sonradan kullanmayı bırakıp bırakamadığını]] test edin. [[simulating-students|simüle edilmiş öğrencilerle]] [[misconcept-dialogue-llm-math-tutoring-2026|MisconceptDialogue]] çalışmasında gösterildiği gibi, tespiti, açıklamayı ve başarılı düzeltmeyi ayrı puanlayın. [[li-mathcd-cognitive-diagnosis-2026|MathCD]], öğrenci yanıtlarını gerçek sorular ve değerlendirilen kavramlarla eşleştirir.

**Eğitmenler için**, iki yeni soru deneyin. Dün 2/3 mil, bugün 1/4 mil yürüdüysem ne kadar yürüdüm? Dün üç sorudan ikisini, bugün dört sorudan birini doğru yaptıysam soruların ne kadarını doğru yaptım? Aynı sayılar. Neden bir yanıt 11/12 mil, diğeri 3/7?

## Bir yapay zeka teşhisine ne kadar güvenmeliyim?

761 K-12 fen maddesinde [[zhang-misconceptionbench-science-misconceptions-2026|MisconceptionBench]]'te, en iyi modellerin ilk önerileri amaçlanan yanlış kanıyla onda dört kez örtüştü. Kusursuz bir eşleşme bile size soruyu yazanın aklında ne olduğunu söyler. Yine de öğrenciye sormalısınız.

[[schorr-human-llm-disagreement-learner-intent-2026|2.393 programlama dersi etkileşiminde]], iki model öğrenci niyeti konusunda birbirleriyle insan etiketleriyle anlaştıklarından daha sık anlaştı. İkinci bir sohbet robotu birincinin tahminini paylaşabilir.

[[cognitive-diagnosis|Bilişsel teşhis]], [[check-ai-generated-question-quality|yapay zeka üretimi soruları kontrol etme]] ve [[when-should-an-ai-tutor-help|ne zaman yardım sunmalı]] sayfalarına bakın.
