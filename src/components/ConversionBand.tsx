import { Calendar } from 'lucide-react';

interface ConversionBandProps {
  onOpenQuote: () => void;
}

export function ConversionBand({ onOpenQuote }: ConversionBandProps) {
  return (
    <section id="teklif-al" className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-20">
      <div className="bg-primary text-on-primary rounded-[24px] p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="flex flex-col gap-3 max-w-2xl">
          <h2 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] tracking-[-0.5px] font-bold text-on-primary text-balance">
            Yeni ürününüz veya yenileme projeniz için net bir yol haritası çıkaralım.
          </h2>
          <p className="font-body text-[18px] leading-[28px] text-primary-container text-pretty">
            İhtiyacınızı 2 dakikada paylaşın; 24 saat içinde sabit takvim ve şeffaf bütçe aralığıyla
            dönüş yapalım.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={onOpenQuote}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-lg bg-surface-container-lowest text-on-surface font-headline text-[15px] font-semibold transition-colors duration-150 hover:bg-primary-container whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>Keşif Görüşmesi Planla</span>
          </button>
        </div>
      </div>
    </section>
  );
}
