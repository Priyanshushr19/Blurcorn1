const mongoose = require('mongoose');

const imageSchema = new mongoose.Schema(
  {
    url: { type: String, trim: true, default: '' },
    publicId: { type: String, trim: true, default: '' },
    format: { type: String, trim: true, default: '' },
    width: { type: Number, default: 0 },
    height: { type: Number, default: 0 },
    bytes: { type: Number, default: 0 },
    alt: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const whyChooseItemSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true, maxlength: 100 },
    description: { type: String, trim: true, maxlength: 400 },
  },
  { _id: false }
);

/**
 * Centralized Singleton CompanySettings Schema.
 * Only one active settings document is permitted.
 */
const companySettingsSchema = new mongoose.Schema(
  {
    singletonKey: {
      type: String,
      default: 'BLUECORN_SETTINGS',
      unique: true,
      immutable: true,
    },
    // Basic Company & Brand Identity
    companyName: { type: String, trim: true, default: 'Bluecorn', maxlength: 120 },
    brandName: { type: String, trim: true, default: 'Bluecorn', maxlength: 120 },
    tagline: {
      type: String,
      trim: true,
      default: "Nature's Finest. Thoughtfully Curated.",
      maxlength: 200,
    },
    logo: { type: imageSchema, default: () => ({}) },
    favicon: { type: String, trim: true, default: '' },

    // Contact Information
    primaryPhone: { type: String, trim: true, default: '' },
    secondaryPhone: { type: String, trim: true, default: '' },
    email: { type: String, trim: true, lowercase: true, default: '' },
    alternateEmail: { type: String, trim: true, lowercase: true, default: '' },
    whatsappNumber: { type: String, trim: true, default: '' },

    // Business Address & Maps
    address: { type: String, trim: true, default: '' },
    city: { type: String, trim: true, default: '' },
    state: { type: String, trim: true, default: '' },
    postalCode: { type: String, trim: true, default: '' },
    country: { type: String, trim: true, default: '' },
    googleMapsDestination: { type: String, trim: true, default: '' },
    googleMapsEmbedUrl: { type: String, trim: true, default: '' },

    // Social Media
    facebookUrl: { type: String, trim: true, default: '' },
    instagramUrl: { type: String, trim: true, default: '' },
    linkedinUrl: { type: String, trim: true, default: '' },
    youtubeUrl: { type: String, trim: true, default: '' },

    // Business Details (kept optional, never fabricated)
    founderName: { type: String, trim: true, default: '' },
    establishmentYear: { type: String, trim: true, default: '' },
    businessType: { type: String, trim: true, default: '' },
    gstNumber: { type: String, trim: true, default: '' },

    // Homepage Content
    heroLabel: {
      type: String,
      trim: true,
      default: 'DISCOVER THE BEAUTY OF NATURE',
      maxlength: 120,
    },
    heroHeading: { type: String, trim: true, default: 'Bluecorn', maxlength: 120 },
    heroSubheading: {
      type: String,
      trim: true,
      default: "Nature's Finest. Thoughtfully Curated.",
      maxlength: 200,
    },
    heroDescription: {
      type: String,
      trim: true,
      default:
        'Explore a thoughtfully curated collection of natural herbs, botanical ingredients and wellness-inspired products.',
      maxlength: 500,
    },
    heroPrimaryCtaLabel: {
      type: String,
      trim: true,
      default: 'Explore Collection',
      maxlength: 80,
    },
    ctaHeading: {
      type: String,
      trim: true,
      default: 'Sourcing Botanicals for Your Formulation?',
      maxlength: 160,
    },
    ctaDescription: {
      type: String,
      trim: true,
      default:
        'Connect directly with our team for bulk pricing, availability, and tailored botanical specifications.',
      maxlength: 400,
    },
    footerDescription: {
      type: String,
      trim: true,
      default:
        'A thoughtfully curated house of natural herbs, botanical ingredients, and timeless apothecary essentials.',
      maxlength: 400,
    },

    // About Us Content
    aboutHeading: {
      type: String,
      trim: true,
      default: 'Thoughtfully curated botanical ingredients',
      maxlength: 180,
    },
    aboutBadgeLabel: {
      type: String,
      trim: true,
      default: 'Our Story',
      maxlength: 80,
    },
    aboutShort: {
      type: String,
      trim: true,
      default:
        'Bluecorn brings together carefully selected natural herbs, roots, flowers, and botanical powders with an enduring respect for purity and provenance.',
      maxlength: 600,
    },
    aboutFull: {
      type: String,
      trim: true,
      default:
        'Update this section from the Admin Dashboard under Website Content or Company Settings to share your authentic story, sourcing philosophy, and botanical heritage.',
      maxlength: 4000,
    },
    mission: {
      type: String,
      trim: true,
      default: '',
      maxlength: 1500,
    },
    vision: {
      type: String,
      trim: true,
      default: '',
      maxlength: 1500,
    },
    manufacturingInfo: {
      type: String,
      trim: true,
      default: '',
      maxlength: 2000,
    },
    qualityAssuranceInfo: {
      type: String,
      trim: true,
      default: '',
      maxlength: 2000,
    },
    philosophyText: {
      type: String,
      trim: true,
      default:
        'We believe the finest botanical ingredients require minimal intervention—only thoughtful selection, mindful handling, and quiet reverence for nature.',
      maxlength: 1200,
    },
    qualityCommitment: {
      type: String,
      trim: true,
      default:
        'Every lot in our catalogue is presented transparently with clear specifications, origin details when available, and attentive direct enquiry support.',
      maxlength: 1200,
    },
    whyChooseUs: {
      type: [whyChooseItemSchema],
      default: [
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
    },

    // SEO Settings
    seoTitle: {
      type: String,
      trim: true,
      default: "Bluecorn — Nature's Finest Botanical Herbs & Ingredients",
      maxlength: 160,
    },
    seoDescription: {
      type: String,
      trim: true,
      default:
        'Explore Bluecorn for thoughtfully curated natural herbs, herbal seeds, dried roots, flowers, leaves, and botanical powders.',
      maxlength: 320,
    },
  },
  { timestamps: true }
);

/**
 * Helper to always retrieve (or create) the single CompanySettings document.
 */
companySettingsSchema.statics.getSingleton = async function () {
  let doc = await this.findOne({ singletonKey: 'BLUECORN_SETTINGS' });
  if (!doc) {
    doc = await this.create({ singletonKey: 'BLUECORN_SETTINGS' });
  }
  return doc;
};

module.exports = mongoose.model('CompanySettings', companySettingsSchema);
