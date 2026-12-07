import { ServicePackage } from '../data/studioData';

interface FooterProps {
  services: ServicePackage[];
  onSelectService: (service: ServicePackage) => void;
  onOpenBlog: () => void;
}

export function Footer({ services, onSelectService, onOpenBlog }: FooterProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 flex flex-col gap-3">
          <div className="inline-flex items-center gap-2.5">
            <span
              className="w-7 h-7 rounded-[8px] bg-primary text-on-primary inline-flex items-center justify-center font-display text-[15px] font-semibold"
              aria-hidden="true"
            >
              N.
            </span>
            <span className="font-display text-[20px] leading-[28px] font-semibold text-on-surface">
              Nokta Stüdyo
            </span>
          </div>
          <p className="font-body text-[14px] leading-[20px] text-on-surface-variant max-w-sm">
            Girişimler ve KOBİ’ler için sonuç odaklı UI/UX tasarım, marka kimliği ve modern web
            geliştirme stüdyosu.
          </p>
        </div>

        <div className="md:col-span-2 flex flex-col gap-2.5 items-start">
          <h3 className="font-headline text-[15px] font-semibold text-on-surface">Hizmetler</h3>
          {services.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => onSelectService(service)}
              className="font-body text-[14px] text-on-surface-variant hover:text-primary py-1 text-left cursor-pointer"
            >
              {service.id === 'ui-ux'
                ? 'UI/UX Tasarım'
                : service.id === 'web-dev'
                  ? 'Web Geliştirme'
                  : 'Marka Kimliği'}
            </button>
          ))}
        </div>

        <div className="md:col-span-2 flex flex-col gap-2.5 items-start">
          <h3 className="font-headline text-[15px] font-semibold text-on-surface">Stüdyo</h3>
          <button
            type="button"
            onClick={() => scrollToSection('isler')}
            className="font-body text-[14px] text-on-surface-variant hover:text-primary py-1 text-left cursor-pointer"
          >
            İşler &amp; Vaka Analizleri
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('hakkimizda')}
            className="font-body text-[14px] text-on-surface-variant hover:text-primary py-1 text-left cursor-pointer"
          >
            Hakkımızda
          </button>
          <button
            type="button"
            onClick={onOpenBlog}
            className="font-body text-[14px] text-on-surface-variant hover:text-primary py-1 text-left cursor-pointer"
          >
            Blog &amp; İçgörüler
          </button>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2.5 items-start">
          <h3 className="font-headline text-[15px] font-semibold text-on-surface">İletişim</h3>
          <a
            href="mailto:merhaba@noktastudyo.com"
            className="font-body text-[14px] text-on-surface-variant hover:text-primary py-1"
          >
            merhaba@noktastudyo.com
          </a>
          <p className="font-body text-[14px] text-on-surface-variant">Kadıköy, İstanbul</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 mt-10 pt-6 border-t border-outline-variant flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-body text-[14px] text-on-surface-variant">
          © 2026 Nokta Stüdyo. Tüm hakları saklıdır.
        </p>
        <p className="font-label text-[12px] font-medium text-on-surface-variant">
          WCAG 2.1 AA Erişilebilirlik Standardı
        </p>
      </div>
    </footer>
  );
}
