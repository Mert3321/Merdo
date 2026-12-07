import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE_URL, HERO_METRICS } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface HeroSectionProps {
  onStartProject: () => void;
  onViewCases: () => void;
}

export function HeroSection({ onStartProject, onViewCases }: HeroSectionProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 pt-12 pb-16 md:pt-20 md:pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Value Proposition */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <p className="font-label text-[13px] leading-[18px] font-medium text-primary tracking-[0.01em]">
            2026 Q1 proje takvimi açık · Net kapsam, sabit teslim
          </p>

          <h1 className="font-display text-[32px] leading-[40px] tracking-[-0.02em] md:text-[56px] md:leading-[64px] md:tracking-[-1.2px] font-bold text-on-surface text-balance">
            Girişimler ve KOBİ’ler için ölçülebilir dijital ürünler.
          </h1>

          <p className="font-body text-[18px] leading-[28px] text-on-surface-variant max-w-prose text-pretty">
            Karmaşık ajans fiyatlandırmaları ve belirsiz teslim süreleri olmadan; kullanıcı
            araştırmasından Next.js canlıya alımına kadar uçtan uca ürün, web ve marka sistemleri
            kuruyoruz.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-lg bg-primary text-on-primary font-headline text-[15px] font-semibold transition-colors duration-150 hover:bg-on-primary-container whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <span>Projeni Başlat</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onViewCases}
              className="inline-flex items-center justify-center min-h-[48px] px-7 py-3.5 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant font-headline text-[15px] font-semibold transition-colors duration-150 hover:bg-surface-container-low hover:border-outline whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              Vaka Analizlerini Gör
            </button>
          </div>
        </div>

        {/* Right Editorial Visual & Outcome Strip */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="rounded-[24px] overflow-hidden border border-outline-variant bg-surface-container-lowest aspect-[4/3]">
            <StudioImage
              src={HERO_IMAGE_URL}
              alt="Nokta Stüdyo tarafından tasarlanan B2B analitik arayüzü ve ürün vitrini"
              fallbackTitle="Nokta Stüdyo Vitrini"
              fallbackSubtitle="B2B Analitik ve Dijital Ürün Mimarisi"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {HERO_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="bg-surface-container-lowest border border-outline-variant rounded-[12px] p-4 flex flex-col gap-1"
              >
                <span className="font-display text-[20px] leading-[28px] font-semibold text-primary tabular-nums">
                  {metric.value}
                </span>
                <span className="font-label text-[13px] leading-[18px] font-medium text-on-surface-variant">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
