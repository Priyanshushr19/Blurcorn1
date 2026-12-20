export function buildFormattedAddress(settings = {}) {
  const parts = [
    settings.address,
    settings.city,
    settings.state,
    settings.postalCode,
    settings.country,
  ]
    .map((p) => (p ? String(p).trim() : ''))
    .filter(Boolean);

  return parts.join(', ');
}

export function buildGoogleMapsDirectionsUrl(settings = {}) {
  const destination =
    (settings.googleMapsDestination && settings.googleMapsDestination.trim()) ||
    buildFormattedAddress(settings);

  if (!destination) return '';

  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}&travelmode=driving`;
}

export function buildTelUrl(phone = '') {
  const cleaned = String(phone).replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : '';
}

export function buildWhatsAppUrl(number = '', message = '') {
  const digits = String(number).replace(/\D/g, '');
  if (!digits) return '';
  const query = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${digits}${query}`;
}
