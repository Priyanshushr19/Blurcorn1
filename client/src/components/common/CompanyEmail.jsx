import { Mail } from 'lucide-react';
import { useCompanySettings } from '../../context/CompanySettingsContext';

export default function CompanyEmail({
  variant = 'primary',
  showIcon = true,
  className = '',
  iconClassName = 'h-4 w-4',
  fallback = null,
}) {
  const { settings } = useCompanySettings();
  const email = variant === 'alternate' ? settings.alternateEmail : settings.email;

  if (!email) return fallback;

  return (
    <a
      href={`mailto:${email}`}
      className={`inline-flex items-center gap-2 transition-colors ${className}`}
    >
      {showIcon && <Mail className={iconClassName} />}
      <span>{email}</span>
    </a>
  );
}
