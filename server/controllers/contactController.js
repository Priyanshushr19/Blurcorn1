const ContactEnquiry = require('../models/ContactEnquiry');
const { CONTACT_STATUSES } = require('../models/ContactEnquiry');
const { isValidEmail, isValidPhone } = require('../utils/validators');
const { escapeRegex } = require('../utils/sanitize');

// POST /api/contact (public)
async function createContactEnquiry(req, res, next) {
  try {
    const { fullName, email, phone, subject, message, website } = req.body || {};

    if (website) {
      return res.status(200).json({ success: true, message: 'Message received.' });
    }

    if (!fullName || !String(fullName).trim()) {
      return res.status(400).json({ success: false, message: 'Full name is required.' });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ success: false, message: 'Please provide a valid email address.' });
    }
    if (phone && !isValidPhone(phone)) {
      return res.status(400).json({ success: false, message: 'Please provide a valid phone number.' });
    }
    if (!subject || !String(subject).trim()) {
      return res.status(400).json({ success: false, message: 'Subject is required.' });
    }
    if (!message || !String(message).trim()) {
      return res.status(400).json({ success: false, message: 'Message is required.' });
    }

    const entry = await ContactEnquiry.create({
      fullName: String(fullName).trim(),
      email: String(email).trim().toLowerCase(),
      phone: String(phone || '').trim(),
      subject: String(subject).trim(),
      message: String(message).trim(),
    });

    res.status(201).json({
      success: true,
      message: 'Thank you for reaching out. Your message has been sent successfully.',
      data: { id: entry._id },
    });
  } catch (err) {
    next(err);
  }
}

// GET /api/admin/contact-enquiries
async function getAdminContactEnquiries(req, res, next) {
  try {
    const { status = '', search = '' } = req.query;
    const filter = {};
    if (status && status !== 'all' && CONTACT_STATUSES.includes(status)) {
      filter.status = status;
    }
    if (search && String(search).trim()) {
      const regex = new RegExp(escapeRegex(String(search).trim()), 'i');
      filter.$or = [{ fullName: regex }, { email: regex }, { subject: regex }];
    }

    const items = await ContactEnquiry.find(filter).sort({ createdAt: -1 }).lean();
    res.json({ success: true, data: items });
  } catch (err) {
    next(err);
  }
}

// PUT /api/admin/contact-enquiries/:id
async function updateContactEnquiry(req, res, next) {
  try {
    const entry = await ContactEnquiry.findById(req.params.id);
    if (!entry) {
      return res.status(404).json({ success: false, message: 'Contact enquiry not found.' });
    }

    const { status, internalNotes } = req.body || {};
    if (status !== undefined) {
      if (!CONTACT_STATUSES.includes(status)) {
        return res.status(400).json({ success: false, message: 'Invalid status value.' });
      }
      entry.status = status;
    }
    if (internalNotes !== undefined) {
      entry.internalNotes = String(internalNotes).trim();
    }

    await entry.save();
    res.json({ success: true, data: entry });
  } catch (err) {
    next(err);
  }
}

module.exports = { createContactEnquiry, getAdminContactEnquiries, updateContactEnquiry };
