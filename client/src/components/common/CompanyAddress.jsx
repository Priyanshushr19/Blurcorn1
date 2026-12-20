import { MapPin } from 'lucide-react';
import { useCompanySettings } from '../../context/CompanySettingsContext';
import { buildFormattedAddress, buildGoogleMapsDirectionsUrl } from '../../utils/maps';

export default function CompanyAddress({
  showIcon = true,
  linkToMaps = true,
  className = '',
  iconClassName = 'h-4 w-4 shrink-0 mt-0.5',
  fallback = null,
}) {
  const { settings } = useCompanySettings();
  const formatted = buildFormattedAddress(settings);
  const mapsUrl = buildGoogleMapsDirectionsUrl(settings);

  if (!formatted) return fallback;

  const content = (
    <>
      {showIcon && <MapPin className={iconClassName} />}
      <span>{formatted}</span>
    </>
  );

  if (linkToMaps && mapsUrl) {
    return (
      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-start gap-2 transition-colors hover:text-gold-dark ${className}`}
        title="Open directions in Google Maps"
      >
        {content}
      </a>
    );
  }

  return <div className={`inline-flex items-start gap-2 ${className}`}>{content}</div>;
}
