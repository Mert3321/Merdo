export interface HeroMetric {
  value: string;
  label: string;
}

export type CaseStudyCategory = 'all' | 'ui-ux' | 'web' | 'brand';

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  client: string;
  sector: string;
  discipline: string;
  category: Exclude<CaseStudyCategory, 'all'>;
  metricBadge: string;
  summary: string;
  imageUrl: string;
  imageAlt: string;
  featured: boolean;
  duration: string;
  year: string;
  serviceId: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  outcomes: { label: string; value: string }[];
  quote: {
    text: string;
    author: string;
    role: string;
  };
}

export interface ServicePackage {
  id: string;
  anchor: string;
  title: string;
  duration: string;
  priceRange: string;
  shortDescription: string;
  idealFor: string;
  deliverables: string[];
  weeklyPlan: { week: string; focus: string }[];
  technologies: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  paragraphs: string[];
  takeaways: string[];
}

export const HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCyVcMMa5OPlyNeRzfds6pROwXG8BFDYjfFN7gz3iVpQm7tZAPPQOJXTdL65tTzTlbI6UNZNYrOEbUQrj1TiiC47dByFSWzSW_rICZbhddo_L1KGSbTAY-G2vrCKuJTFaLy1Uj4tnIKROeipe8CtkFUOncb9A9kZnCxIoZ4KjChQIlx2bVWhL9ggfz-oucWJ842lfm6l9Zo-sd83kMZxm1STsSf7IBOh9fU1AjsbrJXfHi1uuv00HsDte8JUjB4';

export const HERO_METRICS: HeroMetric[] = [
  { value: '4–6 Hafta', label: 'Ortalama teslim' },
  { value: '+%38', label: 'Dönüşüm artışı' },
  { value: '34+', label: 'Canlı ürün' },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'kargopulse',
    slug: 'vaka-kargopulse',
    title: 'KargoPulse Filo Yönetim Paneli',
    client: 'KargoPulse',
    sector: 'Lojistik SaaS',
    discipline: 'UI/UX & Web',
    category: 'ui-ux',
    metricBadge: '+%38 Aktivasyon',
    summary:
      'Karmaşık 9 adımlı kurulum akışı 3 adımlı rehberli deneyime dönüştürüldü; KOBİ filo yöneticilerinin ilk hafta aktif kullanım oranı %38 yükseldi.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAEiZkEoN5gtWYD661DWe4innd7GpgatIoEEcDsfEiiUyTxQJxWOttnS1b4MwV0EvLs-Cwtg4SM1zF_1P-TI7aNyGrJvfdCWZodu3zDLfTPzUNNKelubCCApzwo0T2n7FJ0OJ9ziQPrTPBqE1hIQIQdLPrUhPRWdOy1md8iX7Zed9If-PywdOzsde1kSlWj7XOsayDdKGidjeDKDHxJDbtfidVQacMBii2s5jwBaODlEJJfHkEbU6E0uhk',
    imageAlt: 'KargoPulse B2B lojistik SaaS arayüzü vaka analizi',
    featured: true,
    duration: '5 Hafta',
    year: '2026',
    serviceId: 'ui-ux',
    challenge:
      'KargoPulse kullanıcıları hesap açtıktan sonra araç plakası, sürücü belgesi ve rota bölgesi tanımlamalarını tek seferde doldurmak zorunda kalıyordu. Kurulum terk oranı %52 seviyesindeydi ve satış ekibi her yeni müşteri için birebir destek vermek durumunda kalıyordu.',
    solution:
      '14 KOBİ filo yöneticisiyle yapılan kullanılabilirlik testlerinin ardından ilk oturumda yalnızca kritik araç ve rota bilgilerini isteyen 3 adımlı bir kurulum akışı tasarlandı. Geri kalan uyumluluk belgeleri operasyon başladıktan sonraki akıllı hatırlatıcılarla tamamlanacak şekilde kurgulandı.',
    deliverables: [
      'Kullanıcı akışı haritalama ve 14 kişilik saha görüşmesi sentezi',
      'Figma bileşen kütüphanesi (48 yeniden kullanılabilir tablo ve form bileşeni)',
      '3 adımlı rehberli onboarding ve canlı rota özeti ekranları',
      'Geliştirici teslimatı için token dokümantasyonu',
    ],
    outcomes: [
      { label: 'İlk hafta aktif filo', value: '+%38' },
      { label: 'Ortalama kurulum süresi', value: '4 dk' },
      { label: 'Destek talebi azalışı', value: '-%44' },
    ],
    quote: {
      text: 'İlk görüşmede verdikleri 5 haftalık takvime gününe kadar uydular. Yeni kurulum akışımız sayesinde satış ekibimizin demo yükü ciddi oranda azaldı.',
      author: 'Mert Karahan',
      role: 'Kurucu Ortak, KargoPulse',
    },
  },
  {
    id: 'finanskolay',
    slug: 'vaka-finanskolay',
    title: 'FinansKolay KOBİ Başvuru Platformu',
    client: 'FinansKolay',
    sector: 'Fintech',
    discipline: 'Web Geliştirme',
    category: 'web',
    metricBadge: '-%29 Form Terki',
    summary:
      'Next.js ile yeniden kurgulanan çok adımlı kredi ön değerlendirme akışı sayesinde mobil başvuru tamamlama süresi yarıya indi.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDH45fBnphIywENTG3k7Ytg1a0ILDTd6s1NEzV3-AxKW7bAw-kQqnhVlWWwAxGXA1YFcL2lSy7VTLpNzDQkSP3MUlAOdy0yQYZFcz4RB7SG05_eN0MctXOmSjYf2qshttdYF1vrfAhuiFsCiX6GtTL4IKFaQqJbVbZU7XKZiCGyHN3CXGmmBlKsGgpaaY3DDLTdV68bPJnMtiK8U_Wb945HafiPq9XXP-Vlco_BI4_MTMsFy5LE2HeGuWCi',
    imageAlt: 'FinansKolay KOBİ nakit akışı web platformu',
    featured: true,
    duration: '6 Hafta',
    year: '2026',
    serviceId: 'web-dev',
    challenge:
      'Eski başvuru formu mobilde yavaş yükleniyor, vergi numarası doğrulama hatalarında kullanıcının girdiği tüm alanlar sıfırlanıyordu. Başvuruların %64’ü mobil cihazlardan gelmesine rağmen dönüşüm masaüstünün yarısı kadardı.',
    solution:
      'Next.js App Router, TypeScript ve sunucu tarafı şema doğrulama ile otomatik taslak kaydeden, adım bazlı ilerleme gösteren yeni bir başvuru mimarisi geliştirildi. WCAG 2.1 AA klavye erişilebilirliği ve 98 Lighthouse performans skoruna ulaşıldı.',
    deliverables: [
      'Next.js & TypeScript tabanlı çok adımlı başvuru motoru',
      'Gerçek zamanlı alan doğrulama ve taslak koruma',
      'Core Web Vitals optimizasyonu ve SEO yapılandırması',
      'Otomatik E2E test senaryoları',
    ],
    outcomes: [
      { label: 'Form terk oranı', value: '-%29' },
      { label: 'Mobil tamamlama süresi', value: '2.1 dk' },
      { label: 'Lighthouse skoru', value: '98/100' },
    ],
    quote: {
      text: 'Daha önceki ajanslarda yaşadığımız belirsiz ek faturalarla hiç karşılaşmadık. Hem tasarım hem Next.js geliştirme tek elden sorunsuz ilerledi.',
      author: 'Selin Aydın',
      role: 'Pazarlama Müdürü, FinansKolay',
    },
  },
  {
    id: 'zeytinatolyem',
    slug: 'vaka-zeytinatolyem',
    title: 'Zeytin Atölyem Marka & Mağaza Yenileme',
    client: 'Zeytin Atölyem',
    sector: 'E-Ticaret',
    discipline: 'Marka Kimliği',
    category: 'brand',
    metricBadge: '+%54 Organik Sepet',
    summary:
      'Kurumsal kimlik, ambalaj dili ve hızlı mobil vitrin tek tasarım sisteminde birleştirildi; ilk çeyrekte organik sepet ortalaması %54 arttı.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDqmX4TcpC3Hk3cCOnrIqG79jRuphGCRi_w2QbdsEdEhW-iX_EPpNrJfPbiQNCja8o96w0cA3XiqQsTKM9exw0Kd61D4pVjsZSb1gRlYrSFAkwOZnHemZZe-kOf3FZqebWtt3rSCUmvn9Un64IxfL8-IhYKQDlkjXPuKXLGFfintf-Csz8yYCpgQflQO5eoeyaVlvpNy-eZeKJn6nnJZT1T1iauo6Ogk1GxotKZTDG1AIlChNhZdzKmtTCsdt0',
    imageAlt: 'Zeytin Atölyem marka kimliği ve e-ticaret tasarım sistemi',
    featured: true,
    duration: '4 Hafta',
    year: '2025',
    serviceId: 'brand-system',
    challenge:
      'Zeytin Atölyem’in fiziksel şişe ambalajları ile dijital mağaza görünümü birbiriyle örtüşmüyordu. Ziyaretçiler hasat yılı, asit oranı ve çoklu paket seçeneklerini ürün kartlarında hızlıca karşılaştıramıyordu.',
    solution:
      'Doğal zeytin yeşili ve sıcak kehribar paletine dayanan bütüncül bir marka kimliği rehberi hazırlandı. E-ticaret ürün kartları teknik kalite bilgilerini net hiyerarşiyle sunacak ve tek dokunuşla set oluşturmaya izin verecek şekilde yeniden kurgulandı.',
    deliverables: [
      'Logo ailesi, renk paleti ve tipografi kullanım kılavuzu',
      'Ambalaj ve dijital kampanya görsel dili',
      'Mobil öncelikli ürün kartı ve hızlı sepet bileşenleri',
      'Sosyal medya ve e-bülten şablon kiti',
    ],
    outcomes: [
      { label: 'Organik sepet tutarı', value: '+%54' },
      { label: 'Mobil ödeme geçişi', value: '+%31' },
      { label: 'Tekrar sipariş oranı', value: '%42' },
    ],
    quote: {
      text: 'Marka kimliğimizi yenilerken sadece estetiğe değil, mobildeki dönüşüm hızına odaklanmaları e-ticaret ciromuza doğrudan yansıdı.',
      author: 'Emre Demirtaş',
      role: 'Genel Müdür, Zeytin Atölyem',
    },
  },
];

export const SERVICES: ServicePackage[] = [
  {
    id: 'ui-ux',
    anchor: 'hizmet-uiux',
    title: 'UI/UX Tasarım & Prototipleme',
    duration: '3–5 Hafta',
    priceRange: '95.000 ₺ – 145.000 ₺',
    shortDescription:
      'Kullanıcı görüşmeleri, tıklanabilir Figma prototipleri ve geliştiriciye sıfır sürtünmeyle aktarılan tasarım sistemleri.',
    idealFor: 'Yeni SaaS ürünü çıkaran girişimler veya dönüşüm kaybeden mevcut B2B paneller',
    deliverables: [
      'Kullanıcı araştırması ve mevcut akış darboğaz analizi',
      'Bilgi mimarisi ve tüm kritik ekranlar için wireframe’ler',
      'Tıklanabilir yüksek kaliteli Figma prototipi',
      'Renk, tipografi ve bileşen token’larından oluşan Design System',
    ],
    weeklyPlan: [
      { week: '1. Hafta', focus: 'Paydaş ve kullanıcı görüşmeleri, akış haritası' },
      { week: '2. Hafta', focus: 'Bilgi mimarisi ve düşük çözünürlüklü ekran kurgusu' },
      { week: '3–4. Hafta', focus: 'Görsel tasarım, bileşen kütüphanesi ve prototip' },
      { week: '5. Hafta', focus: 'Kullanılabilirlik doğrulaması ve geliştirici devri' },
    ],
    technologies: ['Figma Variables', 'Design Tokens', 'WCAG AA Audit', 'Maze / Test'],
  },
  {
    id: 'web-dev',
    anchor: 'hizmet-web',
    title: 'Modern Web Geliştirme',
    duration: '4–8 Hafta',
    priceRange: '130.000 ₺ – 220.000 ₺',
    shortDescription:
      'Next.js, TypeScript ve Tailwind CSS ile 95+ Lighthouse performanslı, WCAG AA erişilebilir ve SEO uyumlu web platformları.',
    idealFor: 'Yüksek hızda çalışan kurumsal site, ürün lansman sayfası veya özel web uygulaması arayan ekipler',
    deliverables: [
      'Next.js / React ve TypeScript ile modüler frontend mimarisi',
      'İçerik yönetim sistemi (CMS) ve çok adımlı form entegrasyonları',
      'Core Web Vitals, teknik SEO ve Schema.org yapılandırması',
      'WCAG 2.1 AA klavye navigasyonu ve ekran okuyucu uyumu',
    ],
    weeklyPlan: [
      { week: '1. Hafta', focus: 'Teknik mimari, repo kurulumu ve tasarım token aktarımı' },
      { week: '2–4. Hafta', focus: 'Sayfa şablonları, etkileşimli modüller ve CMS bağlantısı' },
      { week: '5–6. Hafta', focus: 'Performans, erişilebilirlik ve tarayıcı testleri' },
      { week: '7–8. Hafta', focus: 'Canlıya alım, analitik doğrulaması ve ekip eğitimi' },
    ],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel / Cloud Run'],
  },
  {
    id: 'brand-system',
    anchor: 'hizmet-marka',
    title: 'Marka Kimliği & Tasarım Sistemleri',
    duration: '3–4 Hafta',
    priceRange: '80.000 ₺ – 120.000 ₺',
    shortDescription:
      'Logo, renk ve tipografi kurallarından dijital bileşen kütüphanesine kadar ölçeklenebilir kurumsal kimlik rehberi.',
    idealFor: 'Yeniden konumlanan KOBİ’ler ve ilk yatırım turuna hazırlanan teknoloji girişimleri',
    deliverables: [
      'Marka konumlandırma özeti ve görsel yön haritası',
      'Logo seti (yatay, dikey, ikon) ve güvenli alan kuralları',
      'Web ve basılı mecralar için renk ve tipografi sistemi',
      'Sunum, sosyal medya ve ürün arayüzü başlangıç şablonları',
    ],
    weeklyPlan: [
      { week: '1. Hafta', focus: 'Konumlandırma atölyesi ve rakip görsel analizi' },
      { week: '2. Hafta', focus: 'İki farklı görsel yön ve logo eskiz sunumu' },
      { week: '3. Hafta', focus: 'Seçilen yönün renk, font ve desenlerle derinleştirilmesi' },
      { week: '4. Hafta', focus: 'Marka rehberi PDF ve Figma/SVG teslim paketi' },
    ],
    technologies: ['Figma', 'SVG Sistemleri', 'Marka Rehberi', 'Tipografi Ölçekleri'],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      '“İlk görüşmede verdikleri 5 haftalık takvime gününe kadar uydular. Yeni kurulum akışımız sayesinde satış ekibimizin demo yükü ciddi oranda azaldı.”',
    author: 'Mert Karahan',
    role: 'Kurucu Ortak, KargoPulse',
  },
  {
    id: 't2',
    quote:
      '“Daha önceki ajanslarda yaşadığımız belirsiz ek faturalarla hiç karşılaşmadık. Hem tasarım hem Next.js geliştirme tek elden sorunsuz ilerledi.”',
    author: 'Selin Aydın',
    role: 'Pazarlama Müdürü, FinansKolay',
  },
  {
    id: 't3',
    quote:
      '“Marka kimliğimizi yenilerken sadece estetiğe değil, mobildeki dönüşüm hızına odaklanmaları e-ticaret ciromuza doğrudan yansıdı.”',
    author: 'Emre Demirtaş',
    role: 'Genel Müdür, Zeytin Atölyem',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b2b-onboarding-aktivasyon',
    title: 'B2B SaaS Ürünlerinde İlk 5 Dakikada Kurulum Terkini %35 Azaltan 4 İlke',
    category: 'Ürün Tasarımı',
    publishedAt: '18 Şubat 2026',
    readTime: '5 dk okuma',
    excerpt:
      'Kullanıcılardan ilk oturumda tüm şirket belgelerini istemek yerine kademeli veri toplama ve örnek veriyle paneli hemen göstermek aktivasyonu nasıl değiştirir?',
    paragraphs: [
      'Çoğu B2B yazılım ürününde kurulum akışı ürün ekibinin veri tabanı şemasına göre tasarlanır: kullanıcıdan ilk dakikada şirket vergi numarası, ekip davetleri, fatura adresi ve entegrasyon anahtarları istenir. Oysa karar verici yeni girdiği bir üründe önce değer görmek ister.',
      'KargoPulse projesinde 9 adımlı zorunlu kurulumu 3 temel adıma indirip ikincil ayarları panel içindeki bağlamsal görev listesine taşıdık. Kullanıcılar ilk 4 dakika içinde gerçek bir rota simülasyonu gördü ve ilk hafta aktif filo oranı %38 yükseldi.',
      'Aynı yaklaşımı uygularken kural basittir: İlk oturumda yalnızca ürünün çekirdek çıktısını üretmek için zorunlu olan alanları isteyin; uyumluluk ve faturalama ayarlarını kullanıcı ilk başarı anını yaşadıktan sonraya bırakın.',
    ],
    takeaways: [
      'İlk kurulum formunu en fazla 3 ekranda tamamlanacak şekilde sınırlayın.',
      'Entegrasyon adımları için "Şimdilik örnek veriyle devam et" seçeneği sunun.',
      'Her adımın altında kullanıcıya kalan süreyi net biçimde gösterin.',
    ],
  },
  {
    id: 'kobi-web-performans-seo',
    title: 'Kurumsal Web Sitelerinde 95+ Lighthouse Skoru Neden Doğrudan Satışa Dönüşür?',
    category: 'Web Mühendisliği',
    publishedAt: '4 Şubat 2026',
    readTime: '4 dk okuma',
    excerpt:
      'Ağır animasyon kütüphaneleri ve optimize edilmemiş görseller mobil reklamlardan gelen bütçenin yarısını daha sayfa açılmadan eritiyor.',
    paragraphs: [
      'Türkiye’de KOBİ web sitelerine gelen trafiğin ortalama %68’i mobil cihazlardan geliyor. İlk içerik boyaması (FCP) 3 saniyenin üzerine çıktığında, reklama tıklayan her dört ziyaretçiden biri formu görmeden sekmeyi kapatıyor.',
      'FinansKolay yenilemesinde JavaScript paket boyutunu %62 küçültüp form doğrulamalarını sayfa yenilemeden çalışan modüler adımlara böldük. Sonuç yalnızca 98 Lighthouse puanı değil, form terk oranında %29’luk somut bir düşüş oldu.',
      'Hız optimizasyonu proje bittikten sonra yapılan bir makyaj değildir; font seçiminden görsel oranlarına ve CSS mimarisine kadar ilk günden tasarlanmalıdır.',
    ],
    takeaways: [
      'Hero görsellerini sabit en-boy oranı (aspect-ratio) ile tanımlayıp CLS kaymasını sıfırlayın.',
      'Üçüncü parti takip betiklerini form etkileşiminin önüne koymayın.',
      'Form adımlarında kullanıcı verisini tarayıcıda geçici olarak koruyarak veri kaybını önleyin.',
    ],
  },
  {
    id: 'sabit-kapsam-ajans-modeli',
    title: 'Belirsiz Ajans Faturaları Yerine Haftalık Sprint ve Net Kapsam Modeli',
    category: 'Stüdyo Yaklaşımı',
    publishedAt: '21 Ocak 2026',
    readTime: '3 dk okuma',
    excerpt:
      'Girişimlerin ve KOBİ’lerin dijital ürün yaptırırken en çok zorlandığı konu bütçe sürprizleridir. Teslimatları haftalık sprintlere bölerek riski nasıl sıfırlıyoruz?',
    paragraphs: [
      'Geleneksel ajans sözleşmelerinde kapsam genellikle ucu açık cümlelerle tanımlanır. Proje ortasında "bu ekran kapsam dışı" tartışmaları başladığında hem teslim tarihi kayar hem güven zedelenir.',
      'Nokta Stüdyo’da her projeye ilk gün sabit teslimat listesi, haftalık canlı inceleme takvimi ve önceden belirlenmiş bütçe aralığı ile başlıyoruz. Her Cuma günü o haftanın çalışan çıktısını birlikte test ediyoruz.',
      'Bu şeffaflık sayesinde müşterilerimiz lansman tarihini pazarlama takvimleriyle güvenle eşleştirebiliyor.',
    ],
    takeaways: [
      'Proje başlamadan önce her ekran ve bileşen grubunun teslim haftasını netleştirin.',
      'Tasarım ve geliştirme arasında ayrı ekipler yerine tek tasarım sistemi dili kullanın.',
      'Değişiklik taleplerini sprint sonlarında önceliklendirerek ana lansmanı koruyun.',
    ],
  },
];
