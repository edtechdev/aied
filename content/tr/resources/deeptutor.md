---
title: "DeepTutor"
created: "2026-10-14T22:00:00-04:00"
updated: "2026-12-26T02:59:36-05:00"
type: resource
summary: "Open DeepTutor, özel ders, not çıkarma, ustalık yolları, okuma ve pratik için yerel-öncelikli, açık kaynaklı ajan temelli bir öğrenme çalışma alanıdır; incelenebilir öğrenen belleği ve çok motorlu getirme içerir."
url: https://deeptutor.info/
source_code: https://github.com/HKUDS/DeepTutor
author: "HKU Data Intelligence Lab (HKUDS)"
resource_type: [ai tutor, developer tool, collection of tools, agent skill]
access: [free]
license: "Apache 2.0"
last_verified: "2026-12-20"
foundations: [agentic-ai, ai-literacy]
pedagogy: [mastery-learning, self-regulated-learning, scaffolding]
technology: [intelligent-tutoring, personalized-learning, rag, llm]
assessment: [automated-question-generation]
level: [higher ed]
audience: [instructors, learners, researchers, instructional designers, educational technology developers]
confidence: high
connected_resources: [openmaic]
connected_videos: [deeptutor-ollama-lifelong-tutoring, deeptutor-open-source-tutor-checks-work]
ai_assist:
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-14"
    agent: hermes-agent
translation_of: resources/deeptutor
source_updated: "2026-12-20T06:55:36-05:00"
translation_note: "Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir."
contributors: [editor]
connected_articles: [zhao-deeptutor-agentic-personalized-tutoring-2026]
connected_concepts: [agentic-ai, intelligent-tutoring, personalized-learning, rag, open-source, mastery-learning, knowledge-tracing, automated-question-generation]
---

*Bu İngilizce sayfanın bir ana dili konuşanı tarafından gözden geçirilmemiş otomatik çevirisidir.*

**DeepTutor** — artık **Open DeepTutor** adıyla dağıtılıyor — [[zhao-deeptutor-agentic-personalized-tutoring-2026|DeepTutor çalışmasında]] değerlendirilen özel ders çerçevesinin açık kaynaklı, yerel-öncelikli uygulamasıdır ve o makalenin kapsamının çok ötesine geçerek ajan-doğal bir öğrenme çalışma alanına dönüşmüştür. Proje sitesi deeptutor.info, kaynak kodu GitHub üzerindedir. Özel ders, soru üretimi, ustalık pratiği, okuma ve not defterleri tek bir çalışma zamanını ve tek bir oturum bağlamını paylaşır; böylece problem çözerken kurulan öğrenen profili, sonra gelen açıklamaları ve pratik maddelerini koşullandırır.

## Bu kaynakla neler yapılabilir

Çalışma alanını sekiz yer düzenler: Workspaces, Chat, Calendar, Notebook, Learning ve Resources etkin çalışma alanını izler; Partners ve Personalization ise hesaba aittir. Chat, Chat, Ask Questions, Quiz, Research, Visualize ve Solve dahil kipler boyunca tek bir ajan döngüsü çalıştırır ve yeniden kullanılabilir bilgi tabanlarını, kitapları, not defterlerini, soru havuzlarını, personaları ve becerileri kullanır. Learning, kitapları, ustalık yollarını, okumayı ve pratiği bir araya getirir; konuşmalar etkinliğe bağlanır ve ustalık kanıtı bir bilgi noktası haritasına eklenir. Co-Writer olarak yeniden adlandırılan Notebook çalışma alanı, kaynakları sayfalara ve bloklara dönüştürür; öğrenenler Word, Markdown veya PDF metni içe aktarabilir, defter içi asistan Dito ile bir pasajı tartışabilir, Favorites'ten kayıt ekleyebilir ve sayfaları Markdown ya da Word'e ya da bilgi kartlarını Anki'ye aktarabilir.

Bilgi tabanları yanıtları kaynağa bağlı atıflarla temellendirir. Her taban LlamaIndex, PageIndex, GraphRAG, LightRAG, LightRAG Server, WeKnora, Tencent IMA, MarginNote 4, Kiwix ya da bağlı bir Obsidian kasasını kullanabilir. Bellek opak değil, incelenebilirdir: L1 izleri, L2 olguları ve L3 sentezi görünür ve düzenlenebilir, bir Bellek Grafiği ise her özeti onun arkasındaki kanıta bağlar. Partners ve alt ajanlar Claude Code, Codex ve Grok CLI gibi canlı ajanlara danışabilir ya da kendi belleği, kaynakları ve mesajlaşma kanallarıyla kalıcı Partners çalıştırabilir. Bir `deeptutor` ikili programı bir terminal REPL'i ve ajan-doğal bir arayüz sunar; beceriler ise personalar, MCP hizmetleri ve CLI uygulamalarının yanında EduHub ve ClawHub kayıtlarından kurulabilir.

## Kimler için

Yerel-öncelikli, okunabilir öğrenen belleğine sahip bir [[intelligent-tutoring|akıllı özel ders]] çalışma alanı isteyen yükseköğretim öğretim elemanları, araştırmacılar ve kendi kendine yönelen öğrenenler, ayrıca aynı çalışma zamanı üzerinde geliştirme yapan geliştiriciler. Öğrenen verisini ve model erişimini yerelde tutması gereken kurumlar, kendi sağlayıcı anahtarlarıyla çalıştırabilir. Kaynaktan kurulumlar Python 3.11–3.14 ve Node.js 22 LTS kullanır; masaüstü derlemeleri çalışma zamanını paketler ve PyPI ile Docker yolları deeptutor.info'da belgelenmiştir.

## Notlar

Apache 2.0 ile lisanslıdır; Aralık 2026 itibarıyla (12 Aralık'ta yayımlanan) 1.7.7 sürümündedir ve proje sitesi kabaca 68.000 GitHub yıldızı bildirmektedir. 1.7 serisi modüler kurulum, yenilenmiş öğrenme çalışma alanı, Dito'lu defter blokları, seslendirilmiş video dersleri, atıflı PDF önizlemeleri, takip kuyrukları ve defterlere Markdown/PDF içe aktarmayı eklemiştir. Arkasındaki yayımlanmış değerlendirme — güçlü temeller üzerinde kişiselleştirilmiş ölçütlerde ortalama %10,8 iyileşme ve beş omurga modelinde genel ajan akıl yürütmesinde %29,4 daha güçlü, TutorBench kıyaslamasında — [[zhao-deeptutor-agentic-personalized-tutoring-2026|makale sayfasında]] özetlenir ve onun sınırlılıkları burada da geçerlidir. Herhangi bir açık kaynaklı YZ yığınında olduğu gibi, model sağlayıcı anahtarlarını siz sağlarsınız; Windows için masaüstü önizleme derlemeleri imzasızdır ve SmartScreen uyarısını tetikleyebilir ve bakımcılar ücretli çevrimiçi bir ürün olmadığını söyler.
