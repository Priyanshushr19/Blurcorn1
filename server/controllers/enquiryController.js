const Enquiry = require('../models/Enquiry');
const { ENQUIRY_STATUSES } = require('../models/Enquiry');
const { isValidEmail, isValidPhone } = require('../utils/validators');
const { escapeRegex } = require('../utils/sanitize');

// POST /api/enquiries (public)
async function createEnquiry(req, res, next) {
  try {
    const { fullName, email, phone, productId, productName, quantity, unit, message, website } =
      req.body || {};

    // Honeypot anti-bot check
    if (website) {
      return res.status(200).json({ success: true, message: 'Enquiry received.' });
    }

    if (!fullName || !String(fullName).trim()) {
      return res.status(400).json({ success: false, message: 'Full name is required.' });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ success: false, message: 'Please provide a valid email address.' });
    }
    if (!isValidPhone(phone)) {
      return res.status(400).json({ success: false, message: 'Please provide a valid phone number.' });
    }
    if (!productName || !String(productName).trim()) {
      return res.status(400).json({ success: false, message: 'Product name is required.' });
    }
    if (!quantity || !String(quantity).trim()) {
      return res.status(400).json({ success: false, message: 'Required quantity is required.' });
    }

    const enquiry = await Enquiry.create({
      fullName: String(fullName).trim(),
      email: String(email).trim().toLowerCase(),
      phone: String(phone).trim(),
      product: productId || null,
      productName: String(productName).trim(),
      quantity: String(quantity).trim(),
      unit: String(unit || 'kg').trim(),
      message: String(message || '').trim(),
    });

    res.status(201).json({
      success: true,
      message: 'Your best price enquiry has been received. Our team will reach out shortly.',
      data: { id: enquiry._id },
    });
  } catch (err) {
    next(err);
  }
}

// GET /api/admin/enquiries
async function getAdminEnquiries(req, res, next) {
  try {
    const { status = '', search = '' } = req.query;
    const filter = {};
    if (status && status !== 'all' && ENQUIRY_STATUSES.includes(status)) {
      filter.status = status;
    }
    if (search && String(search).trim()) {
      const regex = new RegExp(escapeRegex(String(search).trim()), 'i');
      filter.$or = [{ fullName: regex }, { email: regex }, { phone: regex }, { productName: regex }];
    }

    const enquiries = await Enquiry.find(filter)
      .populate('product', 'name slug')
      .sort({ createdAt: -1 })
      .lean();

    res.json({ success: true, data: enquiries });
  } catch (err) {
    next(err);
  }
}

// PUT /api/admin/enquiries/:id
async function updateEnquiry(req, res, next) {
  try {
    const enquiry = await Enquiry.findById(req.params.id);
    if (!enquiry) {
      return res.status(404).json({ success: false, message: 'Enquiry not found.' });
    }

    const { status, internalNotes } = req.body || {};
    if (status !== undefined) {
      if (!ENQUIRY_STATUSES.includes(status)) {
        return res.status(400).json({ success: false, message: 'Invalid status value.' });
      }
      enquiry.status = status;
    }
    if (internalNotes !== undefined) {
      enquiry.internalNotes = String(internalNotes).trim();
    }

    await enquiry.save();
    res.json({ success: true, data: enquiry });
  } catch (err) {
    next(err);
  }
}

module.exports = { createEnquiry, getAdminEnquiries, updateEnquiry };
