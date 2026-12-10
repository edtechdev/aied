---
title: "eLearning İstek Kütüphanesi ve ActionMap Prompt Studio"
created: "2026-11-23T09:12:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Sunil Iyer'ın iki öğretim tasarımı deposu: her biri uyguladığı öğrenme kuramıyla etiketlenmiş 22 kopyala-yapıştır YZ istek metninden oluşan bir istek kütüphanesi ve bir performans hedefi ile bir SOP'u JSON istek metnine dönüştürüp modelin yanıtını sabit ve erişilebilir bir kabukta işleyen, yalnızca tarayıcıda çalışan bir oluşturucu olan ActionMap Prompt Studio."
url: https://github.com/linuxsunil/elearning-prompt-library
source_code: https://github.com/linuxsunil/elearning-prompt-library
author: "Sunil Iyer"
author_url: https://github.com/linuxsunil
resource_type: [prompt or gem library, application]
access: [free]
license: "MIT"
last_verified: "2026-11-23"
foundations: [ai-literacy, learning-design]
pedagogy: [learning-theories]
technology: [generative-ai, prompt-engineering]
audience: [instructional designers, educational technology developers, curriculum designers]
connected_resources: []
translation_of: resources/elearning-prompt-library
source_updated: "2026-11-28T17:58:00-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]

---


*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

**eLearning İstek Kütüphanesi**, öğretim tasarımcıları, eLearning geliştiricileri ve L&D proje yöneticileri için yazılmış [[prompt-engineering|YZ istek metinlerini]] toplayan Sunil Iyer'ın bir GitHub deposudur. 22 istek dosyası 7 kategori klasöründe yer alır — [[learning-design|öğretim tasarımı]], içerik geliştirme, Articulate Storyline ve Rise, değerlendirme, proje yönetimi, QA ve inceleme, ve YZ medyası. Her dosya köşeli parantezli yer tutucular içeren bir kopyala-yapıştır bloğudur ve her biri uyguladığı [[learning-theories|öğrenme kuramını]] adlandırır; eşlik eden bir başvuru belgesi 60 kuramı 6 ailede listeler. Yazarın çerçevesi, genel istek metinlerinin öğretici görünen ama insanların nasıl öğrendiğine dayanmayan içerik ürettiği ve her istek metnini adlandırılmış bir kuramla etiketlemenin seti kullanılabilir kılan şey olduğu yönündedir.

**ActionMap Prompt Studio**, aynı yazarın yalnızca tarayıcıda çalışan yardımcı aracıdır: [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio). Bir performans hedefi ve bir kaynak prosedür alır, aynı 60 kuramlık setten birincil ve ikincil bir kuram seçer ve çıktısı JSON ile sınırlandırılmış bir ana istek metni derler. İstek metni elle Gemini, Claude veya [[generative-ai|ChatGPT]]'ye kopyalanır; yanıt geri yapıştırılır; ve sabit bir kurs kabuğu onu tek bir kendi kendine yeten `.html` dosyası olarak işler. Sunucuda hiçbir şey çalışmaz ve hiçbir API anahtarı devreye girmez.

## Bu kaynakla neler yapılabilir

Kütüphane araca göre değil üretim görevine göre düzenlenmiştir. Öğretim tasarımı istek metinleri [[bloom-taxonomy|Bloom taksonomisine]] karşı boşluk analizini, bilişsel yük denetimini, SME notlarının bir ders planına dönüştürülmesini, bir kuram seçimini, Gagné'nin dokuz olaylı modülünün planlanmasını, eylem haritalamayı ve bir UDL erişilebilirlik denetimini kapsar. İçerik istek metinleri storyboard iskeletleri, anlatım senaryoları ve bir ARCS motivasyon incelemesi oluşturur. Storyline ve Rise istek metinleri tetikleyici mantığını, Rise blok sıralamasını ve HTML5 etkileşim özelliklerini ele alır; değerlendirme istek metinleri dallanan senaryoları, soru bankalarını ve Kirkpatrick değerlendirme planlamasını kapsar; iki proje yönetimi ve iki QA istek metni de seti tamamlar.

İstek metinleri araçtan bağımsızdır — README onların Claude, ChatGPT veya Gemini'de çalıştığını söyler — ve katkı kılavuzu her yazardan yineleme ipuçları taşıyan 3 ila 5 kısa "Not" ister.

Studio aynı kuram setini 3 adımlı bir üretim yoluna dönüştürür. Hedefi ve SOP'u girersiniz; karar motoru kuramları seçer ve Gözden Geçirilmiş Bloom fiil kurallarını ve 8. sınıf okunabilirlik tavanını istek metnine gömer; o istek metnini bir modele kopyalar ve JSON'u geri yapıştırırsınız. Ardından kabuk düzeni sağlar, böylece kötü biçimlendirme yazan bir model sayfayı bozamaz.

Deposu, tek bir kaynak belgeden, bir kimlik avı yanıtı SOP'undan üretilmiş 2 dışa aktarım içerir: çevirme kartları ve Doğru/Yanlış puanlaması olan edilgen bir çalışma sayfası ve sahte bir yönetici e-postasıyla açılan ve sonuçları bir zaman çizelgesinde bildiren eylem haritalı bir simülasyon. Bu ikili, yazarın iddiasının en açık gösterimidir ve bağımsız bir test değil, yazarın kendi karşılaştırmasıdır.

Çıktı tek bir HTML dosyasıdır; README bunun web barındırmaya, bir Rise 360 gömülmesine veya SCORM sarmalamasına uygun olduğunu söyler.

## Kimler için

Boş bir istek metni kutusu yerine kuramla etiketlenmiş bir başlangıç noktası isteyen öğretim tasarımcıları ve eğitim teknolojisi geliştiricileri ile Articulate Rise veya Storyline kursları kuran L&D ekipleri içindir. Hangi kuramın bir projeye uyduğunu zaten bilen ve istek metni iskelesini isteyen birine uygundur. Yetişkin ve [[professional-training|iş yeri öğrenmesine]] yönelik profesyonel bir üretim setidir, öğrenciler için bir sınıf aracı değildir.

Studio aynı kişiye daha sonraki bir aşamada, teslimat bir belge değil bir senaryo olduğunda uyar. Bir kaynak prosedür ister, dolayısıyla bir öğretim aracı olmadan önce bir iş yeri veya uyum aracıdır.

## Notlar ve uyarılar

- **Sayımlar çelişiyor.** Kütüphane README rozeti ve kategori tablosu ikisi de 23 istek metni diyor; depo 22 Markdown istek dosyası barındırıyor ve kendi dizin tablosu 22'de duruyor.
- **Kuram etiketleme yazarın kendi eşlemesidir.** Bir istek metninin adlandırdığı kuramı uyguladığını hiçbir şey doğrulamıyor. "Kanıta dayalı" ve "üretime hazır" yazarın iddialarıdır ve her çıktı bir kursa girmeden önce hâlâ konu uzmanı denetimi gerektirir. Studio'nun 60 kuramlık kütüphanesi de aynı doğrulanmamış eşlemedir.
- **Erişilebilirlik bir iddiadır, denetim değil.** Studio'nun kabuğu kilitli ve WCAG 2.1 AA uyumlu olarak tanımlanıyor ve bildirilen bir üçüncü taraf kontrolü yok. Onu model yazımı bir sayfadan daha iyi bir başlangıç noktası olarak görün, bir uyum kaydı olarak değil.
- **Demo karşılaştırması yazarın.** Tek bir SOP'tan 2 dışa aktarım, edilgen bir sayfayı eylem haritalı bir simülasyonun yanında gösteriyor; ikincisinin daha fazla öğretip öğretmediği ölçülmüyor.
- **Lisanslar ikisi arasında farklı.** İstek kütüphanesi MIT lisanslıdır, atıf koşuluyla kopyalamak ve uyarlamak ücretsizdir. Studio deposu hiçbir lisans belirtmiyor, dolayısıyla kodu okunabilir ama yeniden kullanım için lisanslı değil.
- **Çok genç ve denetlenmemiş.** Kütüphanenin bir katkıda bulunanı ve 2 yıldızı var ve 15 Kasım 2026'da oluşturulmuş; studio 26 Kasım 2026'da 8 commit ve 2 yıldızla oluşturulmuş. İkisi için de yayımlanmış sürüm yok. Benimseme sayımları 28 Kasım 2026'da okunduğu gibidir.
- **Modele bağımlı.** Studio'nun çıktı kalitesi bir modelin döndürdüğü JSON'a dayanır; bozuk bir yanıt ve uygunsuz bir kuram seçimi ikisi de kabuğa değişmeden girer.
