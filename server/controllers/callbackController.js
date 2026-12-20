const CallbackRequest = require('../models/CallbackRequest');
const { CALLBACK_STATUSES } = require('../models/CallbackRequest');
const { isValidPhone } = require('../utils/validators');
const { escapeRegex } = require('../utils/sanitize');

// POST /api/callbacks (public)
async function createCallback(req, res, next) {
  try {
    const { name, phone, productId, productName, preferredTime, message, website } = req.body || {};

    if (website) {
      return res.status(200).json({ success: true, message: 'Callback request received.' });
    }

    if (!name || !String(name).trim()) {
      return res.status(400).json({ success: false, message: 'Customer name is required.' });
    }
    if (!isValidPhone(phone)) {
      return res.status(400).json({ success: false, message: 'Please provide a valid phone number.' });
    }

    const callback = await CallbackRequest.create({
      name: String(name).trim(),
      phone: String(phone).trim(),
      product: productId || null,
      productName: String(productName || 'General Enquiry').trim(),
      preferredTime: String(preferredTime || 'Anytime').trim(),
      message: String(message || '').trim(),
    });

    res.status(201).json({
      success: true,
      message: 'Your callback request has been scheduled. We will call you soon.',
      data: { id: callback._id },
    });
  } catch (err) {
    next(err);
  }
}

// GET /api/admin/callbacks
async function getAdminCallbacks(req, res, next) {
  try {
    const { status = '', search = '' } = req.query;
    const filter = {};
    if (status && status !== 'all' && CALLBACK_STATUSES.includes(status)) {
      filter.status = status;
    }
    if (search && String(search).trim()) {
      const regex = new RegExp(escapeRegex(String(search).trim()), 'i');
      filter.$or = [{ name: regex }, { phone: regex }, { productName: regex }];
    }

    const callbacks = await CallbackRequest.find(filter)
      .populate('product', 'name slug')
      .sort({ createdAt: -1 })
      .lean();

    res.json({ success: true, data: callbacks });
  } catch (err) {
    next(err);
  }
}

// PUT /api/admin/callbacks/:id
async function updateCallback(req, res, next) {
  try {
    const callback = await CallbackRequest.findById(req.params.id);
    if (!callback) {
      return res.status(404).json({ success: false, message: 'Callback request not found.' });
    }

    const { status, internalNotes } = req.body || {};
    if (status !== undefined) {
      if (!CALLBACK_STATUSES.includes(status)) {
        return res.status(400).json({ success: false, message: 'Invalid status value.' });
      }
      callback.status = status;
    }
    if (internalNotes !== undefined) {
      callback.internalNotes = String(internalNotes).trim();
    }

    await callback.save();
    res.json({ success: true, data: callback });
  } catch (err) {
    next(err);
  }
}

module.exports = { createCallback, getAdminCallbacks, updateCallback };
