import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { publicService } from '../services/publicService';

const DEFAULT_SETTINGS = {
  companyName: 'Bluecorn',
  brandName: 'Bluecorn',
  tagline: "Nature's Finest. Thoughtfully Curated.",
  logo: { url: '', alt: 'Bluecorn' },
  favicon: '',
  primaryPhone: '',
  secondaryPhone: '',
  email: '',
  alternateEmail: '',
  whatsappNumber: '',
  address: '',
  city: '',
  state: '',
  postalCode: '',
  country: '',
  googleMapsDestination: '',
  googleMapsEmbedUrl: '',
  facebookUrl: '',
  instagramUrl: '',
  linkedinUrl: '',
  youtubeUrl: '',
  founderName: '',
  establishmentYear: '',
  businessType: '',
  heroLabel: 'DISCOVER THE BEAUTY OF NATURE',
  heroHeading: 'Bluecorn',
  heroSubheading: "Nature's Finest. Thoughtfully Curated.",
  heroDescription:
    'Explore a thoughtfully curated collection of natural herbs, botanical ingredients and wellness-inspired products.',
  ctaHeading: 'Sourcing Botanicals for Your Formulation?',
  ctaDescription:
    'Connect directly with our team for bulk pricing, availability, and tailored botanical specifications.',
  footerDescription:
    'A thoughtfully curated house of natural herbs, botanical ingredients, and timeless apothecary essentials.',
  aboutShort:
    'Bluecorn brings together carefully selected natural herbs, roots, flowers, and botanical powders with an enduring respect for purity and provenance.',
  aboutFull:
    'Update this section from the Admin Dashboard under Website Content or Company Settings to share your authentic story, sourcing philosophy, and botanical heritage.',
  philosophyText:
    'We believe the finest botanical ingredients require minimal intervention—only thoughtful selection, mindful handling, and quiet reverence for nature.',
  qualityCommitment:
    'Every lot in our catalogue is presented transparently with clear specifications, origin details when available, and attentive direct enquiry support.',
  whyChooseUs: [
    {
      title: 'Thoughtful Curation',
      description: 'A focused assortment of natural herbs, seeds, roots, flowers, and powders.',
    },
    {
      title: 'Transparent Specifications',
      description: 'Clear product details and realistic MOQ guidance without inflated claims.',
    },
    {
      title: 'Direct Enquiry Support',
      description: 'Fast, personal responses for best-price requests and callback consultations.',
    },
  ],
  seoTitle: "Bluecorn — Nature's Finest Botanical Herbs & Ingredients",
  seoDescription:
    'Explore Bluecorn for thoughtfully curated natural herbs, herbal seeds, dried roots, flowers, leaves, and botanical powders.',
};

const CompanySettingsContext = createContext({
  settings: DEFAULT_SETTINGS,
  loading: true,
  refreshSettings: async () => {},
  updateSettingsCache: () => {},
});

export function CompanySettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);

  const fetchSettings = useCallback(async () => {
    try {
      const data = await publicService.getSettings();
      if (data && typeof data === 'object') {
        setSettings((prev) => ({
          ...prev,
          ...data,
          whyChooseUs:
            Array.isArray(data.whyChooseUs) && data.whyChooseUs.length > 0
              ? data.whyChooseUs
              : prev.whyChooseUs,
        }));
      }
    } catch {
      // Keep safe defaults when backend is offline or not yet configured
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  // Apply dynamic favicon when configured
  useEffect(() => {
    if (!settings.favicon) return;
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = settings.favicon;
  }, [settings.favicon]);

  const updateSettingsCache = useCallback((nextSettings) => {
    if (!nextSettings || typeof nextSettings !== 'object') return;
    setSettings((prev) => ({ ...prev, ...nextSettings }));
  }, []);

  const value = useMemo(
    () => ({
      settings,
      loading,
      refreshSettings: fetchSettings,
      updateSettingsCache,
    }),
    [settings, loading, fetchSettings, updateSettingsCache]
  );

  return (
    <CompanySettingsContext.Provider value={value}>{children}</CompanySettingsContext.Provider>
  );
}

export function useCompanySettings() {
  return useContext(CompanySettingsContext);
}
