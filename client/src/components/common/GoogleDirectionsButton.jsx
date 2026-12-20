import { Navigation } from 'lucide-react';
import { useCompanySettings } from '../../context/CompanySettingsContext';
import { buildGoogleMapsDirectionsUrl } from '../../utils/maps';

export default function GoogleDirectionsButton({
  label = 'Get Directions',
  className = 'btn-outline',
  fallback = null,
}) {
  const { settings } = useCompanySettings();
  const url = buildGoogleMapsDirectionsUrl(settings);

  if (!url) return fallback;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      <Navigation className="h-4 w-4" />
      <span>{label}</span>
    </a>
  );
}
