import { PhoneCall, ArrowRight } from 'lucide-react';
import { useCompanySettings } from '../../context/CompanySettingsContext';
import { useEnquiryModal } from '../../context/EnquiryModalContext';
import CompanyWhatsApp from '../common/CompanyWhatsApp';

export default function EnquiryBanner() {
  const { settings } = useCompanySettings();
  const { openBestPrice, openCallback } = useEnquiryModal();

  return (
    <section className="bg-cream py-20 lg:py-24">
      <div className="editorial-container">
        <div className="relative overflow-hidden rounded-[36px] bg-forest px-7 py-16 text-center text-ivory shadow-terrarium sm:px-14 lg:py-20">
          <div
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-sage/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-gold/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-light">
              Direct Botanical Enquiry
            </span>
            <h2 className="mt-4 font-serif text-4xl font-medium leading-tight sm:text-5xl">
              {settings.ctaHeading}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-cream/80 sm:text-base">
              {settings.ctaDescription}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => openBestPrice(null)}
                className="btn-gold group"
              >
                <span>Get Best Price</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={() => openCallback(null)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ivory/30 px-7 py-3.5 text-sm font-medium text-ivory transition-colors hover:border-ivory hover:bg-ivory/10"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Request a Call</span>
              </button>
              <CompanyWhatsApp
                label="WhatsApp"
                className="rounded-full border border-ivory/25 px-6 py-3.5 text-sm font-medium text-ivory hover:border-gold hover:text-gold-light"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
