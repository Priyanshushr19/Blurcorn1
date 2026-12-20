const mongoose = require('mongoose');

const CALLBACK_STATUSES = ['New', 'Contacted', 'In Progress', 'Resolved'];

const callbackRequestSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Customer name is required'],
      trim: true,
      maxlength: 120,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      maxlength: 30,
    },
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      default: null,
    },
    productName: {
      type: String,
      trim: true,
      default: 'General Enquiry',
      maxlength: 160,
    },
    preferredTime: {
      type: String,
      trim: true,
      default: 'Anytime',
      maxlength: 100,
    },
    message: {
      type: String,
      trim: true,
      default: '',
      maxlength: 1500,
    },
    status: {
      type: String,
      enum: CALLBACK_STATUSES,
      default: 'New',
      index: true,
    },
    internalNotes: {
      type: String,
      trim: true,
      default: '',
      maxlength: 2000,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CallbackRequest', callbackRequestSchema);
module.exports.CALLBACK_STATUSES = CALLBACK_STATUSES;
