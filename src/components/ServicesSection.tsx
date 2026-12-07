import { ArrowRight } from 'lucide-react';
import { ServicePackage } from '../data/studioData';

interface ServicesSectionProps {
  services: ServicePackage[];
  onSelectService: (service: ServicePackage) => void;
  onOpenAllServices: () => void;
}

export function ServicesSection({
  services,
  onSelectService,
  onOpenAllServices,
}: ServicesSectionProps) {
  return (
    <section id="hizmetler" className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-4 flex flex-col gap-5">
          <h2 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] tracking-[-0.5px] font-bold text-on-surface text-balance">
            Şeffaf Kapsamlı 3 Ana Hizmet
          </h2>
          <p className="font-body text-[16px] leading-[24px] text-on-surface-variant text-pretty">
            Her projeye sabit teslimat kalemleri ve haftalık sprint takvimiyle başlıyoruz. Sürpriz
            ek bütçe yok.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onOpenAllServices}
              className="inline-flex items-center justify-center min-h-[48px] px-7 py-3.5 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant font-headline text-[15px] font-semibold transition-colors duration-150 hover:bg-surface-container-low hover:border-outline whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              Tüm Hizmet Paketleri
            </button>
          </div>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-5">
          {services.map((service, index) => (
            <article
              key={service.id}
              id={service.anchor}
              className="bg-surface-container-lowest border border-outline-variant rounded-[16px] p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-colors duration-150 hover:border-primary"
            >
              <div className="flex flex-col gap-2 max-w-xl">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-headline text-[20px] leading-[28px] tracking-[-0.1px] font-semibold text-on-surface">
                    {`0${index + 1}. ${service.title}`}
                  </h3>
                  <span className="font-label text-[13px] leading-[18px] font-semibold text-primary tabular-nums">
                    {service.duration}
                  </span>
                </div>
                <p className="font-body text-[16px] leading-[24px] text-on-surface-variant text-pretty">
                  {service.shortDescription}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectService(service)}
                className="inline-flex items-center gap-1.5 min-h-[44px] shrink-0 font-headline text-[15px] font-semibold text-primary hover:underline underline-offset-4 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm self-start md:self-center"
              >
                <span>Kapsamı İncele</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
