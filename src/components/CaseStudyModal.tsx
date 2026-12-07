import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, X } from 'lucide-react';
import { CaseStudy, CaseStudyCategory } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface CaseStudyModalProps {
  isOpen: boolean;
  mode: 'detail' | 'archive';
  selectedStudy: CaseStudy | null;
  allStudies: CaseStudy[];
  onClose: () => void;
  onSelectStudy: (study: CaseStudy) => void;
  onBackToArchive: () => void;
  onRequestQuoteForService: (serviceId: string) => void;
}

const FILTER_OPTIONS: { id: CaseStudyCategory; label: string }[] = [
  { id: 'all', label: 'Tümü' },
  { id: 'ui-ux', label: 'UI/UX & Web' },
  { id: 'web', label: 'Web Geliştirme' },
  { id: 'brand', label: 'Marka Kimliği' },
];

export function CaseStudyModal({
  isOpen,
  mode,
  selectedStudy,
  allStudies,
  onClose,
  onSelectStudy,
  onBackToArchive,
  onRequestQuoteForService,
}: CaseStudyModalProps) {
  const [activeFilter, setActiveFilter] = useState<CaseStudyCategory>('all');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredStudies =
    activeFilter === 'all'
      ? allStudies
      : allStudies.filter((item) => item.category === activeFilter);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/60 backdrop-blur-xs p-4 md:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-surface-container-lowest border border-outline-variant rounded-[24px] shadow-xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 bg-surface-container-lowest border-b border-outline-variant px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            {mode === 'detail' && (
              <button
                type="button"
                onClick={onBackToArchive}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-lg bg-surface-container-low text-on-surface-variant hover:text-primary font-label text-[13px] font-medium whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Tüm İşler</span>
              </button>
            )}
            <h2
              id="case-modal-title"
              className="font-headline text-[18px] md:text-[20px] font-semibold text-on-surface truncate"
            >
              {mode === 'detail' && selectedStudy ? selectedStudy.title : 'Tüm Vaka Analizleri'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="w-10 h-10 rounded-lg border border-outline-variant inline-flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        {mode === 'archive' ? (
          <div className="p-6 md:p-8 flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="font-body text-[15px] text-on-surface-variant">
                Disipline göre filtreleyerek projelerin süreç ve ölçüm detaylarını inceleyin.
              </p>
              <div
                className="inline-flex items-center gap-1 p-1 bg-surface-container-low border border-outline-variant rounded-lg self-start"
                role="tablist"
                aria-label="Vaka kategorileri"
              >
                {FILTER_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    role="tab"
                    aria-selected={activeFilter === option.id}
                    onClick={() => setActiveFilter(option.id)}
                    className={`px-3 py-1.5 rounded-md font-label text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                      activeFilter === option.id
                        ? 'bg-surface-container-lowest text-primary shadow-xs font-semibold'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredStudies.map((study) => (
                <button
                  key={study.id}
                  type="button"
                  onClick={() => onSelectStudy(study)}
                  className="text-left group bg-surface border border-outline-variant rounded-[16px] overflow-hidden flex flex-col transition-colors duration-150 hover:border-primary cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <div className="aspect-[3/2] w-full bg-surface-container overflow-hidden">
                    <StudioImage
                      src={study.imageUrl}
                      alt={study.imageAlt}
                      fallbackTitle={study.client}
                      fallbackSubtitle={study.sector}
                      className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2 text-[13px] font-label">
                        <span className="text-on-surface-variant">
                          {study.sector} · {study.duration}
                        </span>
                        <span className="text-secondary font-semibold tabular-nums">
                          {study.metricBadge}
                        </span>
                      </div>
                      <h3 className="font-headline text-[18px] font-semibold text-on-surface group-hover:text-primary transition-colors">
                        {study.title}
                      </h3>
                      <p className="font-body text-[14px] leading-[20px] text-on-surface-variant">
                        {study.summary}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-headline text-[14px] font-semibold text-primary">
                      <span>Detayları Aç</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          selectedStudy && (
            <div className="p-6 md:p-8 flex flex-col gap-8">
              <div className="flex flex-wrap items-center justify-between gap-3 text-[13px] font-label text-on-surface-variant">
                <span>
                  {selectedStudy.client} · {selectedStudy.sector} · {selectedStudy.discipline} ·{' '}
                  {selectedStudy.duration} ({selectedStudy.year})
                </span>
                <span className="text-secondary font-semibold tabular-nums">
                  {selectedStudy.metricBadge}
                </span>
              </div>

              <div className="aspect-[16/9] w-full rounded-[16px] overflow-hidden border border-outline-variant bg-surface-container">
                <StudioImage
                  src={selectedStudy.imageUrl}
                  alt={selectedStudy.imageAlt}
                  fallbackTitle={selectedStudy.client}
                  fallbackSubtitle={selectedStudy.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Outcome Metrics Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {selectedStudy.outcomes.map((outcome) => (
                  <div
                    key={outcome.label}
                    className="bg-surface-container-low border border-outline-variant rounded-[12px] p-4 flex flex-col gap-1"
                  >
                    <span className="font-display text-[24px] leading-[32px] font-bold text-primary tabular-nums">
                      {outcome.value}
                    </span>
                    <span className="font-label text-[13px] text-on-surface-variant">
                      {outcome.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Problem & Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <h3 className="font-headline text-[18px] font-semibold text-on-surface">
                    01. Mevcut Darboğaz
                  </h3>
                  <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
                    {selectedStudy.challenge}
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-headline text-[18px] font-semibold text-on-surface">
                    02. Uygulanan Çözüm
                  </h3>
                  <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
                    {selectedStudy.solution}
                  </p>
                </div>
              </div>

              {/* Deliverables */}
              <div className="border-t border-outline-variant pt-6 flex flex-col gap-4">
                <h3 className="font-headline text-[18px] font-semibold text-on-surface">
                  Teslim Edilen Çıktılar
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {selectedStudy.deliverables.map((item) => (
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

              {/* Client Quote */}
              <div className="bg-surface-container-low border border-outline-variant rounded-[16px] p-6 flex flex-col gap-3">
                <p className="font-body text-[16px] leading-[24px] text-on-surface">
                  “{selectedStudy.quote.text}”
                </p>
                <div className="font-label text-[13px] text-on-surface-variant">
                  <strong className="text-on-surface font-semibold">
                    {selectedStudy.quote.author}
                  </strong>{' '}
                  · {selectedStudy.quote.role}
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="border-t border-outline-variant pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="font-body text-[14px] text-on-surface-variant">
                  Ürününüz için benzer bir dönüşüm hedefiniz mi var?
                </p>
                <button
                  type="button"
                  onClick={() => onRequestQuoteForService(selectedStudy.serviceId)}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-primary text-on-primary font-headline text-[15px] font-semibold hover:bg-on-primary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Benzer Proje İçin Teklif Al</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
