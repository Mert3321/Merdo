import { useEffect } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { ServicePackage } from '../data/studioData';

interface ServiceModalProps {
  isOpen: boolean;
  selectedService: ServicePackage | null;
  allServices: ServicePackage[];
  onClose: () => void;
  onSelectService: (service: ServicePackage) => void;
  onStartWithService: (serviceId: string) => void;
}

export function ServiceModal({
  isOpen,
  selectedService,
  allServices,
  onClose,
  onSelectService,
  onStartWithService,
}: ServiceModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/60 backdrop-blur-xs p-4 md:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-surface-container-lowest border border-outline-variant rounded-[24px] shadow-xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-surface-container-lowest border-b border-outline-variant px-6 py-4 flex items-center justify-between gap-4">
          <h2
            id="service-modal-title"
            className="font-headline text-[18px] md:text-[20px] font-semibold text-on-surface truncate"
          >
            {selectedService ? selectedService.title : 'Tüm Hizmet Paketleri & Şeffaf Kapsam'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="w-10 h-10 rounded-lg border border-outline-variant inline-flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Service Selector Tabs */}
        <div className="px-6 pt-5 pb-2 border-b border-outline-variant bg-surface flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectService(allServices[0])}
            className="hidden"
            aria-hidden="true"
          />
          {allServices.map((service, index) => {
            const isActive = selectedService?.id === service.id;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service)}
                className={`px-3.5 py-2 rounded-lg font-label text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-primary text-on-primary font-semibold'
                    : 'bg-surface-container-lowest border border-outline-variant text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {`0${index + 1}. ${service.title}`}
              </button>
            );
          })}
        </div>

        {selectedService ? (
          <div className="p-6 md:p-8 flex flex-col gap-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-surface-container-low border border-outline-variant rounded-[12px] p-4 flex flex-col gap-1">
                <span className="font-label text-[12px] text-on-surface-variant">Teslim Süresi</span>
                <span className="font-display text-[20px] font-semibold text-primary tabular-nums">
                  {selectedService.duration}
                </span>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded-[12px] p-4 flex flex-col gap-1">
                <span className="font-label text-[12px] text-on-surface-variant">
                  Şeffaf Bütçe Aralığı
                </span>
                <span className="font-display text-[20px] font-semibold text-on-surface tabular-nums">
                  {selectedService.priceRange}
                </span>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded-[12px] p-4 flex flex-col gap-1">
                <span className="font-label text-[12px] text-on-surface-variant">Yöntem</span>
                <span className="font-display text-[20px] font-semibold text-on-surface">
                  Haftalık Sprint
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-headline text-[16px] font-semibold text-on-surface">
                Kimler İçin İdeal?
              </h3>
              <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
                {selectedService.idealFor}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-4">
                <h3 className="font-headline text-[16px] font-semibold text-on-surface">
                  Sabit Teslimat Kalemleri
                </h3>
                <ul className="flex flex-col gap-3">
                  {selectedService.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 font-body text-[15px] text-on-surface-variant"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-primary shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-4">
                <h3 className="font-headline text-[16px] font-semibold text-on-surface">
                  Haftalık Sprint Takvimi
                </h3>
                <div className="flex flex-col divide-y divide-outline-variant border border-outline-variant rounded-[12px] overflow-hidden">
                  {selectedService.weeklyPlan.map((step) => (
                    <div
                      key={step.week}
                      className="px-4 py-3 bg-surface-container-lowest flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4"
                    >
                      <span className="font-label text-[13px] font-semibold text-primary tabular-nums shrink-0 w-24">
                        {step.week}
                      </span>
                      <span className="font-body text-[14px] text-on-surface-variant">
                        {step.focus}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-outline-variant pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="font-label text-[13px] text-on-surface-variant">
                Araçlar: {selectedService.technologies.join(' · ')}
              </div>
              <button
                type="button"
                onClick={() => onStartWithService(selectedService.id)}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-primary text-on-primary font-headline text-[15px] font-semibold hover:bg-on-primary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Bu Paketi Seç ve Teklif Al</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
