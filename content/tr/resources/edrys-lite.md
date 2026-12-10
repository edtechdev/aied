---
title: "edrys-Lite"
created: "2026-12-02T20:45:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Tarayıcıda çalışan açık kaynaklı bir uzaktan laboratuvar sınıfı: öğrenciler bir bağlantıyla katılır, bir istasyondaki gerçek donanımı paylaşır ve odalarda birlikte çalışır; yerel bir geliştirme sunucusu bir kodlama ajanının laboratuvarı kurmasını ve bir eğitmen ajanının ders sırasında öğrencilere yanıt vermesini sağlar."
url: https://edrys-labs.github.io/
source_code: https://github.com/edrys-labs/edrys-Lite
author: "André Dietrich, Sebastian Zug ve edrys-labs katkıcıları"
resource_type: [application, developer tool]
access: [free]
license: "MPL-2.0"
last_verified: "2026-12-01"
foundations: [learning-design]
pedagogy: [active-learning, experiential-learning]
technology: [simulation, llm]
audience: [instructors, software developers]
level: [higher ed, k 12]
confidence: high
connected_resources: [liascript]
translation_of: resources/edrys-lite
source_updated: "2026-12-01T18:30:00-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

**edrys-Lite**, tamamen tarayıcıda çalışan bir uzaktan laboratuvar sınıfıdır. Bir [[teacher-role|öğretmen]] dersi, odalarını, istasyonlarını ve modüllerini adlandıran bir `lab.yml` dosyası olarak yazar; öğrenciler bir bağlantı açar ve istasyonu elinde tutan kişi gerçek donanımı — bir Arduino, bir robot, bir seri ölçüm cihazı — odadaki herkesle eşler arası (peer-to-peer) bağlantı üzerinden paylaşır. Sunucuya kurulacak bir şey, bir veritabanı ve bir hesap yoktur: kimlik tarayıcıda üretilen bir anahtar çiftidir ve dersin durumu bir CRDT ile eşitlenir, böylece aynı kodu düzenleyen iki öğrenci birbirinin değişikliğini ezmez.

Ağın WebRTC'yi engellediği yerlerde ders bunun yerine bir WebSocket aktarıcısına düşebilir; bir kurumun kendi başına çalıştırması gerekebilecek tek altyapı parçası budur.

## Bu kaynakla neler yapılabilir

Bir **istasyon**, donanıma bağlı bir tarayıcı sekmesidir. Bir **oda** öğrencileri gruplar; taşınabilir, ayrı alt odalara bölünebilir ya da kilitlenerek insanları aralarında yalnızca öğretmenin taşımasını sağlar. Bir **modül** bir paneldir — bir düzenleyici, bir terminal, bir seri çizici, bir video yüzeyi, bir kısa sınav — ve modüller küçük bir gerçek zamanlı API üzerinden birbiriyle konuşur, böylece bir istasyonun ölçümleri öğrencinin grafiğinde görünebilir ve öğrencinin kodu istasyonun kartında çalışabilir. Proje bir modül ve laboratuvar şablonları kitaplığı sunar: TU Bergakademie Freiberg'de bir ders için gömülü sistemler, ROS2 robotiği, bir web-serial başlangıcı, bir Arduino Alvik şablonu.

Bu onu, donanımı gerçekten olan ama ondan yeterince bulunmayan dersler için bir [[simulation|simülatör]] değil, bir [[virtual-labs|uzaktan laboratuvar]] yapar. Düzenek gerçek kalır; çevrimiçi olan tezgâh, sıra ve odadır.

### İki ajan

Proje 2026'nın sonunda bir yapay zeka katmanı ekledi ve iki ajan bilinçli olarak asimetriktir.

**Bir öğretmen ajanı** yerel geliştirme sunucusunda (`edrys-dev`) çalışır ve sizin kendi kodlama ajanınızdır — Claude Code ya da Copilot — MCP üzerinden bağlanır. Canlı dersin yanına yerleştirilmiş bir sohbet panelinden `lab.yml` dosyasını ve modüllerinizi düzenler ve çalışan dersi okuyabilir: odalar, kullanıcılar, hangi modülün hangi mesajı gönderdiği ve kendi kodunuzdaki hatalar. Hiçbir yere bağlanmamış bir “Çalıştır” düğmesi, yapılandırmadan bir tahmin olarak değil, hiç ulaşmamış bir mesaj olarak görünür hale gelir.

**Bir [[pedagogical-agent|eğitmen ajanı]]** öğrencilere ders çubuğundaki bir düğmeyle sunulur. Laboratuvar hakkındaki soruları öğrencinin dilinde yanıtlar, çözüm yerine ipucu verir, güncel `lab.yml` dosyasını ve o öğrencinin odasındaki modüllerin paylaştıklarını okur. Laboratuvar dosyasının yanındaki bir `tutor.md` onu yönlendirir — “2. görev gecikme değerleriyle ilgili, sayıları verme” — ve öğrenciler o dosyayı hiçbir zaman almaz.

Her soru, boş bir klasörde araçsız, MCP sunucusuz ve sizin ayarlarınızın hiçbiri olmadan ayrı bir süreç başlatır, böylece bir öğrenci eğitmen ajanı üzerinden dosyalarınıza ya da kabuğunuza ulaşamaz. Tek bir “araç yok” anahtarı olmayan ajanlar için sunucu her aracı tek tek devre dışı bırakır ve yine de birini kullanan her yanıtı atar. Öğrenci başına saatlik ve ders başına hız sınırları uygulanır, sohbet tarayıcı ile öğretmen sekmesi arasında şifrelenir ve öğrencilere bir yapay zekanın yanıt verdiği ve öğretmenin konuşmayı okuyabildiği söylenir.

## Kimler için

Hâlihazırda donanıma sahip olan ve herkesi onun başına oturtamayan dersler: gömülü sistemler, robotik, kontrol ve ölçüm cihazları ve tek bir Arduino'nun bir sınıfa hizmet ettiği aynı sorunun okul sürümü. Platform değil laboratuvar modülü kurmak isteyen geliştiriciler için de: modüller sıradan web bileşenleridir ve ders dosyası kısa bir YAML belgesidir.

## Notlar ve uyarılar

Yazılım Mozilla Public License 2.0 altında ücretsizdir. **Ajanlar aynı anlamda ücretsiz değildir**: her soru, ajanın oturum açtığı hesapta kredi harcar ve bir dersi kişisel bir Claude ya da [[generative-ai|ChatGPT]] planıyla yanıtlamak o planın koşullarını ihlal edebilir, bu yüzden bir ders için API anahtarı gerekir. Eğitmen ajanı Node.js 20 veya daha yenisini ve yerel bir kodlama ajanını gerektirir; bu da öğretmenin makinesinin sınıfın bir parçası olduğu anlamına gelir — öğrenciler çalışırken sekme açık kalmalıdır.

Sınırlar dürüsttür. Eğitmen ajanı öğrencinin ekranını ya da terminalini göremez, bu yüzden çıktıyı yapıştırmasını ister. `tutor.md` bir sır deposu değildir, çünkü ısrarcı bir öğrenci ajanı onu tekrarlamaya ikna edebilir. İki ajan da hata yapar ve proje bunu söyler: laboratuvarı önce ikinci bir tarayıcıda öğrenci olarak deneyin, bir ajanın yazdığı kodu istasyonda çalışmadan önce okuyun ve ilk oturumlarda soruları izleyin.

Platformun kendisi bir konferans bölümünde anlatılır — Dietrich, Zug, Aubel and Hyadi (2026), *Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*, in Auer et al. (eds), Smart Technologies for an All-Electric Society (STE 2025), Springer, pp. 83–95, [https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8). Bu bölüm açık erişimli değildir, dolayısıyla yukarıdakilerin tümü projenin kendi belgelerinden, depolarından ve blogundan gelir; özeti aynı mimariyi anlatır — taşıma için WebRTC, dağıtık durum için Yjs, ölçeklenebilirlik ve dayanıklılık gerekçesiyle savunulan sunucusuz tasarım ve OER olarak modül paylaşımı.

## Sanal ve uzaktan laboratuvarların yanında neden yer alıyor

Literatürün sürekli anlattığı ama nadiren kurduğu düzenin somut bir uygulamasıdır: gerçek düzenek, uzaktan erişim, tek bir düzenekte birkaç öğrenci, bakımı gereken sunucu yok. [[pedagogy|Pedagojiyi]] de bir laboratuvar tezgâhının taşıdığı gibi taşır — tasarım işi platformda değil, ders dosyasında ve görevlerdedir — ki bu, uzaktan laboratuvarlar üzerine [[meta-analysis-systematic-review|kapsam incelemesinin]] adlandırdığı boşluktur. Ve [[llm|LLM]] desteğini bu literatürün en seyrek olduğu yere, laboratuvar oturumunun yanına değil içine koyar; kuran ajan ile yardım eden ajan arasında açık bir ayrımla.
