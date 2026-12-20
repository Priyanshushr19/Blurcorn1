import { useEffect } from 'react';
import { useCompanySettings } from '../../context/CompanySettingsContext';
import { buildFormattedAddress } from '../../utils/maps';

function setMeta(selector, attr, value) {
  if (!value) return;
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    if (selector.includes('property=')) {
      const prop = selector.match(/property="([^"]+)"/)?.[1];
      if (prop) el.setAttribute('property', prop);
    } else if (selector.includes('name=')) {
      const name = selector.match(/name="([^"]+)"/)?.[1];
      if (name) el.setAttribute('name', name);
    }
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

export default function SEOHead({ title, description, canonical, product }) {
  const { settings } = useCompanySettings();

  useEffect(() => {
    const brand = settings.brandName || settings.companyName || 'Bluecorn';
    const fullTitle = title ? `${title} | ${brand}` : settings.seoTitle || brand;
    const fullDesc = description || settings.seoDescription || '';

    document.title = fullTitle;
    setMeta('meta[name="description"]', 'content', fullDesc);
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[property="og:description"]', 'content', fullDesc);
    setMeta('meta[property="og:type"]', 'content', product ? 'product' : 'website');

    if (canonical) {
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = canonical;
    }

    // Dynamic Organization JSON-LD (only real configured values)
    const formattedAddress = buildFormattedAddress(settings);
    const orgData = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: settings.companyName || brand,
      ...(settings.email ? { email: settings.email } : {}),
      ...(settings.primaryPhone ? { telephone: settings.primaryPhone } : {}),
      ...(settings.logo?.url ? { logo: settings.logo.url } : {}),
      ...(formattedAddress
        ? {
            address: {
              '@type': 'PostalAddress',
              ...(settings.address ? { streetAddress: settings.address } : {}),
              ...(settings.city ? { addressLocality: settings.city } : {}),
              ...(settings.state ? { addressRegion: settings.state } : {}),
              ...(settings.postalCode ? { postalCode: settings.postalCode } : {}),
              ...(settings.country ? { addressCountry: settings.country } : {}),
            },
          }
        : {}),
    };

    const scriptId = 'bluecorn-jsonld';
    let script = document.getElementById(scriptId);
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(orgData);
  }, [title, description, canonical, product, settings]);

  return null;
}
