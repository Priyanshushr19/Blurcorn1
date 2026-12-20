import { Phone } from 'lucide-react';
import { useCompanySettings } from '../../context/CompanySettingsContext';
import { buildTelUrl } from '../../utils/maps';

export default function CompanyPhone({
  variant = 'primary',
  showIcon = true,
  className = '',
  iconClassName = 'h-4 w-4',
  fallback = null,
}) {
  const { settings } = useCompanySettings();
  const phone = variant === 'secondary' ? settings.secondaryPhone : settings.primaryPhone;

  if (!phone) return fallback;

  const href = buildTelUrl(phone);

  return (
    <a href={href} className={`inline-flex items-center gap-2 transition-colors ${className}`}>
      {showIcon && <Phone className={iconClassName} />}
      <span>{phone}</span>
    </a>
  );
}
