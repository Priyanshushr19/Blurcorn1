import { useCompanySettings } from '../../context/CompanySettingsContext';
import { getOptimizedImageUrl } from '../../utils/cloudinary';

export default function CompanyLogo({ light = false, className = '', showSubtext = false }) {
  const { settings } = useCompanySettings();
  const brand = settings.brandName || settings.companyName || 'Bluecorn';
  const logoUrl = settings.logo?.url;

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {logoUrl ? (
        <img
          src={getOptimizedImageUrl(logoUrl, { width: 240 })}
          alt={settings.logo?.alt || brand}
          className="h-9 w-auto object-contain"
        />
      ) : (
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-full border ${
            light ? 'border-gold/50 bg-ivory/10 text-gold-light' : 'border-forest/20 bg-forest text-ivory'
          }`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 21c0-6 4-10 8-12-4-2-8-6-8-6s-4 4-8 6c4 2 8 6 8 12Z" />
            <path d="M12 9v12" />
          </svg>
        </span>
      )}
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-[23px] font-semibold tracking-[0.06em] ${
            light ? 'text-ivory' : 'text-forest'
          }`}
        >
          {brand}
        </span>
        {showSubtext && (
          <span
            className={`mt-0.5 text-[9px] font-medium uppercase tracking-[0.26em] ${
              light ? 'text-sage-light/80' : 'text-bark/60'
            }`}
          >
            Botanical House
          </span>
        )}
      </span>
    </span>
  );
}
