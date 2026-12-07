import { useState } from 'react';
import {
  BLOG_POSTS,
  CASE_STUDIES,
  CaseStudy,
  SERVICES,
  ServicePackage,
  TESTIMONIALS,
} from './data/studioData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ConversionBand } from './components/ConversionBand';
import { Footer } from './components/Footer';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ServiceModal } from './components/ServiceModal';
import { BlogModal } from './components/BlogModal';
import { QuoteModal } from './components/QuoteModal';

export default function App() {
  const [caseModalOpen, setCaseModalOpen] = useState(false);
  const [caseModalMode, setCaseModalMode] = useState<'detail' | 'archive'>('detail');
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudy | null>(null);

  const [serviceModalOpen, setServiceModalOpen] = useState(false);
  const [activeService, setActiveService] = useState<ServicePackage | null>(null);

  const [blogModalOpen, setBlogModalOpen] = useState(false);

  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteInitialServiceId, setQuoteInitialServiceId] = useState('ui-ux');

  const openCaseDetail = (study: CaseStudy) => {
    setActiveCaseStudy(study);
    setCaseModalMode('detail');
    setCaseModalOpen(true);
  };

  const openAllCases = () => {
    setActiveCaseStudy(null);
    setCaseModalMode('archive');
    setCaseModalOpen(true);
  };

  const openServiceDetail = (service: ServicePackage) => {
    setActiveService(service);
    setServiceModalOpen(true);
  };

  const openQuoteWithService = (serviceId = 'ui-ux') => {
    setCaseModalOpen(false);
    setServiceModalOpen(false);
    setBlogModalOpen(false);
    setQuoteInitialServiceId(serviceId);
    setQuoteModalOpen(true);
  };

  const scrollToCases = () => {
    const el = document.getElementById('isler');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        onOpenQuote={() => openQuoteWithService('ui-ux')}
        onOpenBlog={() => setBlogModalOpen(true)}
      />

      <main id="top" className="flex-1">
        <HeroSection
          onStartProject={() => openQuoteWithService('ui-ux')}
          onViewCases={scrollToCases}
        />

        <CaseStudiesSection
          caseStudies={CASE_STUDIES}
          onSelectCaseStudy={openCaseDetail}
          onOpenAllCases={openAllCases}
        />

        <ServicesSection
          services={SERVICES}
          onSelectService={openServiceDetail}
          onOpenAllServices={() => openServiceDetail(SERVICES[0])}
        />

        <TestimonialsSection testimonials={TESTIMONIALS} />

        <ConversionBand onOpenQuote={() => openQuoteWithService('ui-ux')} />
      </main>

      <Footer
        services={SERVICES}
        onSelectService={openServiceDetail}
        onOpenBlog={() => setBlogModalOpen(true)}
      />

      <CaseStudyModal
        isOpen={caseModalOpen}
        mode={caseModalMode}
        selectedStudy={activeCaseStudy}
        allStudies={CASE_STUDIES}
        onClose={() => setCaseModalOpen(false)}
        onSelectStudy={(study) => {
          setActiveCaseStudy(study);
          setCaseModalMode('detail');
        }}
        onBackToArchive={() => setCaseModalMode('archive')}
        onRequestQuoteForService={openQuoteWithService}
      />

      <ServiceModal
        isOpen={serviceModalOpen}
        selectedService={activeService}
        allServices={SERVICES}
        onClose={() => setServiceModalOpen(false)}
        onSelectService={setActiveService}
        onStartWithService={openQuoteWithService}
      />

      <BlogModal
        isOpen={blogModalOpen}
        posts={BLOG_POSTS}
        onClose={() => setBlogModalOpen(false)}
        onOpenQuote={() => openQuoteWithService('ui-ux')}
      />

      <QuoteModal
        isOpen={quoteModalOpen}
        initialServiceId={quoteInitialServiceId}
        services={SERVICES}
        onClose={() => setQuoteModalOpen(false)}
      />
    </div>
  );
}
