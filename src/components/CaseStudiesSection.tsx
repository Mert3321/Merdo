import { ArrowRight } from 'lucide-react';
import { CaseStudy } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface CaseStudiesSectionProps {
  caseStudies: CaseStudy[];
  onSelectCaseStudy: (study: CaseStudy) => void;
  onOpenAllCases: () => void;
}

export function CaseStudiesSection({
  caseStudies,
  onSelectCaseStudy,
  onOpenAllCases,
}: CaseStudiesSectionProps) {
  const [leadCase, ...secondaryCases] = caseStudies;

  return (
    <section
      id="isler"
      className="bg-surface-container-low border-y border-outline-variant py-16 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] tracking-[-0.5px] font-bold text-on-surface text-balance">
              Seçilmiş Vaka Analizleri
            </h2>
            <p className="font-body text-[16px] leading-[24px] text-on-surface-variant text-pretty">
              Sadece ekran görüntüsü değil; müşterilerimizin gelir, hız ve aktivasyon metriklerini
              nasıl iyileştirdiğimizi inceliyoruz.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAllCases}
            className="inline-flex items-center gap-1.5 min-h-[44px] font-headline text-[15px] font-semibold text-primary hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm self-start md:self-auto"
          >
            <span>Tüm İşleri İncele</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* 1+2 Asymmetric Case Study Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Lead Wide Card */}
          {leadCase && (
            <button
              type="button"
              onClick={() => onSelectCaseStudy(leadCase)}
              className="lg:col-span-12 group text-left bg-surface-container-lowest border border-outline-variant rounded-[16px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-colors duration-150 hover:border-primary cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container-low"
            >
              <div className="lg:col-span-7 aspect-[3/2] w-full bg-surface-container overflow-hidden">
                <StudioImage
                  src={leadCase.imageUrl}
                  alt={leadCase.imageAlt}
                  fallbackTitle={leadCase.client}
                  fallbackSubtitle={`${leadCase.sector} · ${leadCase.metricBadge}`}
                  className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                />
              </div>
              <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-label text-[13px] leading-[18px] font-medium text-on-surface-variant">
                      {leadCase.sector} · {leadCase.discipline}
                    </span>
                    <span className="font-label text-[13px] leading-[18px] font-semibold text-secondary tabular-nums">
                      {leadCase.metricBadge}
                    </span>
                  </div>
                  <h3 className="font-headline text-[24px] leading-[32px] tracking-[-0.2px] font-semibold text-on-surface group-hover:text-primary transition-colors duration-150">
                    {leadCase.title}
                  </h3>
                  <p className="font-body text-[16px] leading-[24px] text-on-surface-variant text-pretty">
                    {leadCase.summary}
                  </p>
                </div>
                <div className="pt-4 border-t border-outline-variant flex items-center justify-between">
                  <span className="font-headline text-[15px] font-semibold text-primary">
                    Vaka Analizini İncele
                  </span>
                  <ArrowRight className="w-4 h-4 text-primary" aria-hidden="true" />
                </div>
              </div>
            </button>
          )}

          {/* Secondary 2 Cards */}
          {secondaryCases.map((study) => (
            <button
              key={study.id}
              type="button"
              onClick={() => onSelectCaseStudy(study)}
              className="lg:col-span-6 h-full group text-left bg-surface-container-lowest border border-outline-variant rounded-[16px] overflow-hidden flex flex-col transition-colors duration-150 hover:border-primary cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container-low"
            >
              <div className="aspect-[3/2] w-full bg-surface-container overflow-hidden">
                <StudioImage
                  src={study.imageUrl}
                  alt={study.imageAlt}
                  fallbackTitle={study.client}
                  fallbackSubtitle={`${study.sector} · ${study.metricBadge}`}
                  className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-5 w-full">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-label text-[13px] leading-[18px] font-medium text-on-surface-variant">
                      {study.sector} · {study.discipline}
                    </span>
                    <span className="font-label text-[13px] leading-[18px] font-semibold text-secondary tabular-nums">
                      {study.metricBadge}
                    </span>
                  </div>
                  <h3 className="font-headline text-[20px] leading-[28px] tracking-[-0.1px] font-semibold text-on-surface group-hover:text-primary transition-colors duration-150">
                    {study.title}
                  </h3>
                  <p className="font-body text-[16px] leading-[24px] text-on-surface-variant text-pretty">
                    {study.summary}
                  </p>
                </div>
                <div className="pt-4 border-t border-outline-variant flex items-center justify-between w-full">
                  <span className="font-headline text-[15px] font-semibold text-primary">
                    Vaka Analizini İncele
                  </span>
                  <ArrowRight className="w-4 h-4 text-primary" aria-hidden="true" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
