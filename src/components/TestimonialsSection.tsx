import { Testimonial } from '../data/studioData';

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  return (
    <section
      id="hakkimizda"
      className="bg-surface-container-low border-t border-outline-variant py-16 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-10">
        <div className="flex flex-col gap-2 max-w-2xl">
          <h2 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] tracking-[-0.5px] font-bold text-on-surface text-balance">
            Karar Vericiler Ne Diyor?
          </h2>
          <p className="font-body text-[16px] leading-[24px] text-on-surface-variant text-pretty">
            Birlikte çalıştığımız girişim kurucuları ve KOBİ yöneticilerinin süreç hakkındaki
            doğrudan geri bildirimleri.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="h-full bg-surface-container-lowest border border-outline-variant rounded-[16px] p-6 flex flex-col justify-between gap-6 shadow-sm"
            >
              <p className="font-body text-[16px] leading-[24px] text-on-surface text-pretty">
                {item.quote}
              </p>
              <footer className="pt-4 border-t border-outline-variant flex flex-col gap-0.5">
                <span className="font-headline text-[16px] leading-[24px] font-semibold text-on-surface">
                  {item.author}
                </span>
                <span className="font-body text-[14px] leading-[20px] text-on-surface-variant">
                  {item.role}
                </span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
