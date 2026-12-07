import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenQuote: () => void;
  onOpenBlog: () => void;
}

export function Header({ onOpenQuote, onOpenBlog }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('overflow-hidden');
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleMobileNav = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Mark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2.5 min-h-[44px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
        >
          <span
            className="w-8 h-8 rounded-[10px] bg-primary text-on-primary inline-flex items-center justify-center font-display text-[16px] font-semibold"
            aria-hidden="true"
          >
            N.
          </span>
          <span className="font-display text-[20px] leading-[28px] font-semibold tracking-[-0.01em] text-on-surface">
            Nokta Stüdyo
          </span>
        </a>

        {/* Zone 2: Desktop Navigation */}
        <nav aria-label="Ana menü" className="hidden md:flex items-center gap-8">
          <a
            href="#hizmetler"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('hizmetler');
            }}
            className="font-headline text-[15px] font-semibold text-on-surface-variant hover:text-primary hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
          >
            Hizmetler
          </a>
          <a
            href="#isler"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('isler');
            }}
            className="font-headline text-[15px] font-semibold text-on-surface-variant hover:text-primary hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
          >
            İşler
          </a>
          <a
            href="#hakkimizda"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('hakkimizda');
            }}
            className="font-headline text-[15px] font-semibold text-on-surface-variant hover:text-primary hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
          >
            Hakkımızda
          </a>
          <button
            type="button"
            onClick={onOpenBlog}
            className="font-headline text-[15px] font-semibold text-on-surface-variant hover:text-primary hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 py-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
          >
            Blog
          </button>
        </nav>

        {/* Zone 3: Desktop CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenQuote}
            className="hidden md:inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-lg bg-primary text-on-primary font-headline text-[15px] font-semibold transition-colors duration-150 hover:bg-on-primary-container whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            Teklif Al
          </button>

          <button
            ref={toggleBtnRef}
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant transition-colors duration-150 hover:bg-surface-container cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden fixed inset-x-0 top-20 bottom-0 z-50 bg-surface border-t border-outline-variant p-6 flex flex-col justify-between overflow-y-auto"
        >
          <nav aria-label="Mobil menü" className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => handleMobileNav(() => scrollToSection('hizmetler'))}
              className="min-h-[48px] px-4 py-3 rounded-md font-headline text-[20px] font-semibold text-on-surface hover:bg-surface-container-low flex items-center justify-between text-left cursor-pointer"
            >
              <span>Hizmetler</span>
              <ArrowRight className="w-4 h-4 text-on-surface-variant" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleMobileNav(() => scrollToSection('isler'))}
              className="min-h-[48px] px-4 py-3 rounded-md font-headline text-[20px] font-semibold text-on-surface hover:bg-surface-container-low flex items-center justify-between text-left cursor-pointer"
            >
              <span>İşler</span>
              <ArrowRight className="w-4 h-4 text-on-surface-variant" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleMobileNav(() => scrollToSection('hakkimizda'))}
              className="min-h-[48px] px-4 py-3 rounded-md font-headline text-[20px] font-semibold text-on-surface hover:bg-surface-container-low flex items-center justify-between text-left cursor-pointer"
            >
              <span>Hakkımızda</span>
              <ArrowRight className="w-4 h-4 text-on-surface-variant" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleMobileNav(onOpenBlog)}
              className="min-h-[48px] px-4 py-3 rounded-md font-headline text-[20px] font-semibold text-on-surface hover:bg-surface-container-low flex items-center justify-between text-left cursor-pointer"
            >
              <span>Blog</span>
              <ArrowRight className="w-4 h-4 text-on-surface-variant" aria-hidden="true" />
            </button>
          </nav>

          <div className="pt-6 border-t border-outline-variant flex flex-col gap-4">
            <button
              type="button"
              onClick={() => handleMobileNav(onOpenQuote)}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-lg bg-primary text-on-primary font-headline text-[15px] font-semibold cursor-pointer"
            >
              Ücretsiz Teklif Al
            </button>
            <p className="font-body text-[14px] text-on-surface-variant text-center">
              merhaba@noktastudyo.com
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
