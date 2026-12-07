import { FormEvent, useEffect, useState } from 'react';
import { AlertCircle, Calendar, CheckCircle2, X } from 'lucide-react';
import { ServicePackage } from '../data/studioData';

interface QuoteModalProps {
  isOpen: boolean;
  initialServiceId: string;
  services: ServicePackage[];
  onClose: () => void;
}

const BUDGET_RANGES = [
  '80.000 ₺ – 120.000 ₺',
  '120.000 ₺ – 200.000 ₺',
  '200.000 ₺ üzeri',
];

const CALL_DAYS = ['Salı, 9 Aralık', 'Çarşamba, 10 Aralık', 'Perşembe, 11 Aralık'];
const CALL_TIMES = ['10:30', '14:00', '16:30'];

export function QuoteModal({
  isOpen,
  initialServiceId,
  services,
  onClose,
}: QuoteModalProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(initialServiceId || 'ui-ux');
  const [budget, setBudget] = useState<string>(BUDGET_RANGES[0]);
  const [selectedDay, setSelectedDay] = useState<string>(CALL_DAYS[0]);
  const [selectedTime, setSelectedTime] = useState<string>(CALL_TIMES[1]);
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialServiceId) {
      setSelectedServiceId(initialServiceId);
    }
  }, [initialServiceId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedService =
    services.find((s) => s.id === selectedServiceId) || services[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedBrief = brief.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('Lütfen adınızı ve soyadınızı eksiksiz girin.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorMessage('Lütfen geçerli bir kurumsal veya kişisel e-posta adresi girin.');
      return;
    }

    if (trimmedBrief.length < 15) {
      setErrorMessage('Proje hedefinizi en az 1–2 cümle (minimum 15 karakter) ile özetleyin.');
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`NS-2026-${randomCode}`);
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setErrorMessage(null);
    setFullName('');
    setCompany('');
    setEmail('');
    setBrief('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/60 backdrop-blur-xs p-4 md:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-surface-container-lowest border border-outline-variant rounded-[24px] shadow-xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-surface-container-lowest border-b border-outline-variant px-6 py-4 flex items-center justify-between gap-4">
          <h2
            id="quote-modal-title"
            className="font-headline text-[18px] md:text-[20px] font-semibold text-on-surface"
          >
            {submittedRef ? 'Keşif Görüşmeniz Planlandı' : 'Keşif Görüşmesi & Teklif Talebi'}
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

        {submittedRef ? (
          <div className="p-6 md:p-8 flex flex-col gap-6">
            <div className="bg-primary-container/50 border border-outline-variant rounded-[16px] p-6 flex items-start gap-4">
              <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <span className="font-headline text-[18px] font-semibold text-on-surface">
                  Talebiniz alındı · Referans: <span className="font-mono">{submittedRef}</span>
                </span>
                <p className="font-body text-[15px] leading-[22px] text-on-surface-variant">
                  Takvim daveti ve ön kapsam dokümanı <strong>{email}</strong> adresinize 24 saat
                  içinde gönderilecektir.
                </p>
              </div>
            </div>

            <div className="border border-outline-variant rounded-[16px] divide-y divide-outline-variant">
              <div className="px-5 py-3.5 flex justify-between gap-4 text-[14px]">
                <span className="text-on-surface-variant">Seçilen Hizmet</span>
                <span className="font-semibold text-on-surface text-right">
                  {selectedService.title}
                </span>
              </div>
              <div className="px-5 py-3.5 flex justify-between gap-4 text-[14px]">
                <span className="text-on-surface-variant">Bütçe Aralığı</span>
                <span className="font-semibold text-on-surface tabular-nums text-right">
                  {budget}
                </span>
              </div>
              <div className="px-5 py-3.5 flex justify-between gap-4 text-[14px]">
                <span className="text-on-surface-variant">Görüşme Zamanı</span>
                <span className="font-semibold text-primary text-right">
                  {selectedDay} · {selectedTime}
                </span>
              </div>
              <div className="px-5 py-3.5 flex justify-between gap-4 text-[14px]">
                <span className="text-on-surface-variant">İletişim</span>
                <span className="font-semibold text-on-surface text-right">
                  {fullName} {company ? `(${company})` : ''}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={resetForm}
                className="min-h-[44px] px-5 py-2.5 rounded-lg border border-outline-variant font-headline text-[14px] font-semibold text-on-surface hover:bg-surface-container-low cursor-pointer"
              >
                Yeni Talep Oluştur
              </button>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-6 py-2.5 rounded-lg bg-primary text-on-primary font-headline text-[14px] font-semibold hover:bg-on-primary-container cursor-pointer"
              >
                Ana Sayfaya Dön
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 md:p-8 flex flex-col gap-6" noValidate>
            {errorMessage && (
              <div
                role="alert"
                className="bg-error-container text-on-error-container border border-error/30 rounded-[12px] px-4 py-3 flex items-start gap-2.5 text-[14px]"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Service Selection */}
            <div className="flex flex-col gap-2.5">
              <label className="font-headline text-[14px] font-semibold text-on-surface">
                1. İhtiyaç Duyduğunuz Hizmet
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {services.map((service) => {
                  const active = selectedServiceId === service.id;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => setSelectedServiceId(service.id)}
                      className={`p-3 rounded-[12px] border text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-primary-container/60 border-primary text-on-surface'
                          : 'bg-surface border-outline-variant text-on-surface-variant hover:border-outline'
                      }`}
                    >
                      <div className="font-headline text-[13px] font-semibold text-on-surface">
                        {service.title}
                      </div>
                      <div className="font-label text-[12px] text-primary mt-1 tabular-nums">
                        {service.duration}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Budget Selection */}
            <div className="flex flex-col gap-2.5">
              <label className="font-headline text-[14px] font-semibold text-on-surface">
                2. Tahmini Proje Bütçesi
              </label>
              <div className="flex flex-wrap gap-2">
                {BUDGET_RANGES.map((item) => {
                  const active = budget === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setBudget(item)}
                      className={`px-3.5 py-2 rounded-lg border font-label text-[13px] font-medium tabular-nums transition-colors cursor-pointer ${
                        active
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-surface border-outline-variant text-on-surface-variant hover:border-outline'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Discovery Call Slot */}
            <div className="flex flex-col gap-2.5">
              <label className="font-headline text-[14px] font-semibold text-on-surface">
                3. 25 Dakikalık Keşif Görüşmesi Slotunuz
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] text-on-surface-variant">Gün</span>
                  <div className="flex flex-wrap gap-2">
                    {CALL_DAYS.map((day) => (
                      <button
                        key={day}
                        type="button"
                        onClick={() => setSelectedDay(day)}
                        className={`px-3 py-2 rounded-lg border font-label text-[13px] transition-colors cursor-pointer ${
                          selectedDay === day
                            ? 'bg-primary-container border-primary text-on-primary-container font-semibold'
                            : 'bg-surface border-outline-variant text-on-surface-variant'
                        }`}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] text-on-surface-variant">Saat (TR)</span>
                  <div className="flex flex-wrap gap-2">
                    {CALL_TIMES.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={`px-3.5 py-2 rounded-lg border font-label text-[13px] tabular-nums transition-colors cursor-pointer ${
                          selectedTime === time
                            ? 'bg-primary-container border-primary text-on-primary-container font-semibold'
                            : 'bg-surface border-outline-variant text-on-surface-variant'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="quote-name" className="font-label text-[13px] font-semibold text-on-surface">
                  Ad Soyad *
                </label>
                <input
                  id="quote-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Örn. Deniz Yılmaz"
                  required
                  className="min-h-[44px] px-3.5 py-2 rounded-lg border border-outline-variant bg-surface text-on-surface text-[15px] focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="quote-company" className="font-label text-[13px] font-semibold text-on-surface">
                  Şirket / Girişim Adı
                </label>
                <input
                  id="quote-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Örn. RotaLojistik A.Ş."
                  className="min-h-[44px] px-3.5 py-2 rounded-lg border border-outline-variant bg-surface text-on-surface text-[15px] focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="quote-email" className="font-label text-[13px] font-semibold text-on-surface">
                E-posta Adresi *
              </label>
              <input
                id="quote-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="deniz@sirketiniz.com"
                required
                className="min-h-[44px] px-3.5 py-2 rounded-lg border border-outline-variant bg-surface text-on-surface text-[15px] focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="quote-brief" className="font-label text-[13px] font-semibold text-on-surface">
                Proje Özeti &amp; Hedefiniz *
              </label>
              <textarea
                id="quote-brief"
                rows={3}
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="Mevcut ürününüzde çözmek istediğiniz ana sorunu veya hedef lansman tarihinizi kısaca paylaşın..."
                required
                className="px-3.5 py-2.5 rounded-lg border border-outline-variant bg-surface text-on-surface text-[15px] focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="pt-2 border-t border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="font-label text-[12px] text-on-surface-variant">
                Sabit kapsam ve şeffaf bütçe teklifi 24 saat içinde iletilir.
              </span>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-lg bg-primary text-on-primary font-headline text-[15px] font-semibold hover:bg-on-primary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Görüşmeyi Planla</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
