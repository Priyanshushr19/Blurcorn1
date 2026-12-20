import { MessageCircle } from 'lucide-react';
import { useCompanySettings } from '../../context/CompanySettingsContext';
import { buildWhatsAppUrl } from '../../utils/maps';

export default function CompanyWhatsApp({
  message = 'Hello, I would like to enquire about your botanical products.',
  label = 'WhatsApp Us',
  className = '',
  iconOnly = false,
}) {
  const { settings } = useCompanySettings();
  const number = settings.whatsappNumber || settings.primaryPhone;
  const href = buildWhatsAppUrl(number, message);

  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`inline-flex items-center justify-center gap-2 transition-colors ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" />
      {!iconOnly && <span>{label}</span>}
    </a>
  );
}
