/**
 * Kaynaklar dizini sayfasının (`/aied/resources`) metni. Liste `resources`
 * koleksiyonundan oluşturulur; o sayfalar çevrilene kadar İngilizce kalır.
 * Buradaki etiketler okuyucunun listenin üzerinde gördüğü şeydir.
 */
import type { ResourcesStrings } from './resources.en';

const tr: ResourcesStrings = {
  title: 'Kaynaklar',
  h1: 'Ücretsiz Araçlar ve Kaynaklar',
  introHtml: [
    'Eğitimde YZ için ücretsiz araçlar, koleksiyonlar, enstrümanlar ve formatlardan oluşan seçilmiş bir set: önce okumak zorunda kalmadan hemen kullanabileceğiniz şeyler. Çoğunlukla eğitimciler, öğretim tasarımcıları, kütüphaneciler ve araştırmacılar tarafından yapılırlar ve birçoğu profesyonel geliştirici olmayan kişilerce YZ yardımıyla inşa edilmiştir.',
    'Buradaki her şey etkileşimli değil. Tarayıcı araçlarının ve YZ özel derslerinin yanı sıra hazır istek metni kütüphaneleri, sınıf etkinlikleri koleksiyonları, brifing ve politika belgeleri, değerlendirme enstrümanları ve açık dosya formatları bulunuyor. Her girdi, aracı anlatan bir sayfaya bağlantı verir: kimin yaptığı, ne tür bir şey olduğu, kaynak kodunun açık olup olmadığı, maliyeti ve bağlantısının en son ne zaman kontrol edildiği.',
    'Her girdi, bu bilgi tabanının kontrol etmediği harici bir siteye bağlantı verir ve bağlantılar periyodik olarak kontrol edilir; her sayfa bağlantısının en son onaylandığı tarihi gösterir. Bir araç taşındıysa, kapandıysa veya burada olması gerektiği halde eksikse, depoda <a href=\"https://github.com/edtechdev/aied/issues\" target=\"_blank\" rel=\"noopener\">bir issue açın</a>.',
  ],
  empty: 'Henüz kaynak yok.',
  groupLabels: {
    application: 'Uygulamalar',
    'ai tutor': 'YZ Özel Dersleri',
    'custom app builder': 'Yapay zekâ uygulama ve öğrenme materyali oluşturucular (RAG destekli)',
    'agent skill': 'Aracı Yetenekleri',
    'developer tool': 'Geliştirici ve sunucu araçları',
    'prompt or gem library': 'İstek Metni Kütüphaneleri',
    'collection of tools': 'Araç Koleksiyonları',
    'app gallery': 'Sınıf uygulamaları galerileri',
    'collection of activities': 'Etkinlik Koleksiyonları',
    'assessment instrument': 'Değerlendirme ve geri bildirim araçları',
    'open format or specification': 'Açık Formatlar ve Spesifikasyonlar',
    'research collection': 'Araştırma ve kanıtlar',
    'ebook or guide': 'E-kitaplar ve Kılavuzlar',
    'case study collection': 'Vaka Çalışması Koleksiyonları',
    'dataset or benchmark': 'Veri Setleri ve Kıyaslamalar',
  },
  listUi: {
    search: 'Kaynakları ara',
    all: 'Tümü',
    cost: 'Maliyet',
    free: 'Ücretsiz',
    freeAccount: 'Hesapla ücretsiz',
    freemium: 'Freemium',
    openness: 'Açıklık',
    open: 'Açık kaynak veya açık lisans',
    notOpen: 'Açık değil',
    openSource: 'Açık kaynak',
    openLicensed: 'Açık lisans',

    sort: 'Sıralama ölçütü',
    sortName: 'Ad (A–Z)',
    sortUpdated: 'Son güncellenenler',
    showing: '{total} kaynaktan {shown} tanesi gösteriliyor',
    noResults: 'Kaynak bulunamadı.',
    clear: 'Filtreleri temizle',
  },
};

export default tr;
