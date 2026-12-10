---
title: "Vibe-Coding Center"
created: "2026-11-13T08:43:40-05:00"
type: resource
summary: "Bir eğitimcinin, bir YZ kodlama asistanıyla statik bir eğitim sitesi kurması için saha kılavuzu: tasarım, güvenlik, öğrenci gizliliği ve onarım için dört Markdown yönerge dosyası, ayrıca ajanlara hazır bir beceri kütüphanesi ve indirilebilir bir paket."
url: https://mguhlin.github.io/vcc/
source_code: https://github.com/mguhlin/vcc
author: "Miguel Guhlin"
resource_type: [agent skill, ebook or guide, collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-11-24"
foundations: [ai-literacy, learning-design, design-thinking]
technology: [generative-ai, open-source, vibe-coding]
ethics: [accessibility, privacy]
audience: [instructors, instructional designers, faculty developers]
level: [k 12, higher ed]
connected_resources: [vibes-diy, fpds-apps-and-resources]
translation_of: resources/vibe-coding-center
source_updated: "2026-11-24T09:45:00-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
connected_concepts: [vibe-coding, ai-literacy, accessibility, learning-design, design-thinking, generative-ai, privacy]
updated: "2026-12-09T22:45:00-05:00"

---


*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

**The Vibe-Coding Center**, Miguel Guhlin'in ücretsiz saha kılavuzudur: bir [[teacher-role|öğretmenin]] bir YZ kodlama asistanıyla küçük, statik bir eğitim sitesini — bir çıkış bileti, bir sınav, bir sınıf portfolyosu — [[vibe-coding|vibe coding]] ile üretmesi ve bunu yaparken açıkta bir API anahtarı ya da öğrenci verisi yayımlamaması için.

## Bu kaynakla neler yapılabilir

Rehberliği dört yönerge dosyası taşıyor: `WEB_DESIGN.md`, `EDU_COMPLIANCE.md`, `securevcc.md` ve sürekli bozulan bir projeyi stabilize etmek için daha yeni bir dördüncü kılavuz, Vibe-Code Rescue. Bunları, neyi ve kimin için inşa ettiğinizi kaydeden doldurulmuş bir `PROJECT_BRIEF.md` ile birlikte bir proje kök dizinine indirin, sonra asistandan dördünü de okuyup uygulamasını isteyin; kılavuz, dosyaların orada bulunmasının etkinleşme demek olmadığını açıkça söylüyor, bu yüzden dosyaların istekte adlarıyla belirtilmesi gerekiyor. Okunabilir kılavuzlar her birini açıklıyor; bunlardan biri paylaşmadan önce yapılacak dört kontrolü adım adım anlatıyor: daha az öğrenci verisi topla, açıkta kalan bir API anahtarını denetle, bir aracın tasarımını öğrenme görevine uyarla ve bir hatayı düzeltmeye güvenmeden önce onu yeniden üretip onar.

Kılavuzların yanında, öğrenme, yazma, kanıt ve uygulama geliştirme iş akışlarını kapsayan 25 yeniden kullanılabilir beceriden oluşan bir kütüphane var; her biri bir kurulum istemi ve bir kullanım istemiyle birlikte Markdown olarak, ayrıca bitmiş uygulamaları sağlamak yerine ima eden kavram eskizleri ve kapak görselleriyle sunuluyor. Her beceri bir projenin içinde de bir ajan becerisi olarak oluşturulabiliyor. Tam paket dört öne çıkan kılavuzu, kılavuzların kendileri dahil ajanlara hazır 29 beceri dosyasını, SecureVCC referans ve köken dosyalarını, hem AGENTS.md hem CLAUDE.md için işaretçi örneklerini, kapak görselini ve iki görsel anlatımı, bir de kaynak inceleme ve yeniden derleme betikleriyle site kaynağını içeriyor. İndirmenin yanında bir SHA-256 bildirimi geliyor ve okumak için hesap gerekmiyor.

Eşlik eden [EduSynth Hub örnekleri](https://mguhlin.github.io/funquiz/examples.html) sayfası sonuçları ekran görüntüleri olarak değil çalışan statik araçlar olarak gösterir: seçilen bir SOLO Taksonomisi düzeyinde soru yazan bir çıkış bileti üreticisi, GitHub Pages üzerinde tek bir HTML dosyası olan bir öğrenci portfolyosu ve aranabilir bir mesleki gelişim kaynak kütüphanesi; hepsi istemci tarafında, LMS girişi olmadan çalışır.

## Kimler için

İstedikleri aracı tarif edebilen ve asistanın ürettiğini denetlemeye istekli [[k-12|K-12]] ve [[higher-ed|yükseköğretim]] öğretmenleri ile [[learning-design|öğretim tasarımcıları]]. Herkes öğrenciye dönük bir araç yayımlamadan önce tek bir ortak kontrol listesi isteyen bir bölüme de uyar; [[ai-literacy|YZ okuryazarlığını]] eleştiri yoluyla değil inşa ederek öğreten öğretim elemanlarına da.

## Notlar ve uyarılar

Merkez bir uyumluluk ürünü değil bir rehberlik: eğitim kılavuzu mühendislik güvencelerini hukuki incelemeden ve okul yetkilendirmesinden ayırıyor, bu yüzden bir mühendislik incelemesi ikisinin de yerini tutmuyor. Güvenlik kılavuzu, gizli bir düğmeyi, çalışan bir oturum açmayı ya da temiz bir tarayıcı raporunu özel bilgilerin korunduğunun kanıtı saymak yerine kaynak kanıt ve güvenli sentetik testler istiyor. Yayımlanmış HTML sayfalarını yeniden derlemek Python ve `requirements.txt` içinde listelenen bağımlılığı gerektiriyor; bu bir derleme bağımlılığı, ziyaretçi bağımlılığı değil. Depo MIT lisanslı, üçüncü taraf görselleri ve bağlantılı projeler ise kendi koşullarını koruyor ve bunlar `CREDITS.md` içinde belgelenmiş; site, tasarım iyileştirmesini Damir Sokolovsky'nin CC BY 4.0 altındaki unslop çalışmasına atfediyor.
