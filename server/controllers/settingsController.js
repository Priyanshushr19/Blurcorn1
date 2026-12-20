const CompanySettings = require('../models/CompanySettings');
const { isValidUrl } = require('../utils/sanitize');
const { isValidEmail } = require('../utils/validators');

const PUBLIC_FIELDS = [
  'companyName',
  'brandName',
  'tagline',
  'logo',
  'favicon',
  'primaryPhone',
  'secondaryPhone',
  'email',
  'alternateEmail',
  'whatsappNumber',
  'address',
  'city',
  'state',
  'postalCode',
  'country',
  'googleMapsDestination',
  'googleMapsEmbedUrl',
  'facebookUrl',
  'instagramUrl',
  'linkedinUrl',
  'youtubeUrl',
  'founderName',
  'establishmentYear',
  'businessType',
  'heroLabel',
  'heroHeading',
  'heroSubheading',
  'heroDescription',
  'heroPrimaryCtaLabel',
  'ctaHeading',
  'ctaDescription',
  'footerDescription',
  'aboutHeading',
  'aboutBadgeLabel',
  'aboutShort',
  'aboutFull',
  'mission',
  'vision',
  'manufacturingInfo',
  'qualityAssuranceInfo',
  'philosophyText',
  'qualityCommitment',
  'whyChooseUs',
  'seoTitle',
  'seoDescription',
  'updatedAt',
];

const ALLOWED_UPDATE_FIELDS = [
  ...PUBLIC_FIELDS.filter((f) => f !== 'updatedAt'),
  'gstNumber',
];

// GET /api/settings/public
async function getPublicSettings(_req, res, next) {
  try {
    const doc = await CompanySettings.getSingleton();
    const publicData = {};
    for (const field of PUBLIC_FIELDS) {
      publicData[field] = doc[field];
    }

    res.set('Cache-Control', 'public, max-age=30, stale-while-revalidate=60');
    res.json({ success: true, data: publicData });
  } catch (err) {
    next(err);
  }
}

// GET /api/admin/settings
async function getAdminSettings(_req, res, next) {
  try {
    const doc = await CompanySettings.getSingleton();
    res.json({ success: true, data: doc });
  } catch (err) {
    next(err);
  }
}

// PUT /api/admin/settings
async function updateSettings(req, res, next) {
  try {
    const payload = req.body || {};

    if (payload.email && !isValidEmail(payload.email)) {
      return res.status(400).json({ success: false, message: 'Primary email address is invalid.' });
    }
    if (payload.alternateEmail && !isValidEmail(payload.alternateEmail)) {
      return res.status(400).json({ success: false, message: 'Alternate email address is invalid.' });
    }

    const urlFields = ['facebookUrl', 'instagramUrl', 'linkedinUrl', 'youtubeUrl', 'googleMapsEmbedUrl'];
    for (const field of urlFields) {
      if (payload[field] && !isValidUrl(payload[field])) {
        return res.status(400).json({ success: false, message: `Invalid URL format for ${field}.` });
      }
    }

    const doc = await CompanySettings.getSingleton();

    for (const field of ALLOWED_UPDATE_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(payload, field)) {
        if (field === 'whyChooseUs' && Array.isArray(payload.whyChooseUs)) {
          doc.whyChooseUs = payload.whyChooseUs
            .filter((item) => item && (item.title?.trim() || item.description?.trim()))
            .slice(0, 8)
            .map((item) => ({
              title: String(item.title || '').trim(),
              description: String(item.description || '').trim(),
            }));
        } else {
          doc[field] = payload[field];
        }
      }
    }

    await doc.save();

    res.json({
      success: true,
      message: 'Company settings saved successfully.',
      data: doc,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { getPublicSettings, getAdminSettings, updateSettings };
