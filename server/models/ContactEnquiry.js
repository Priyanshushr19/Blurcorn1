const mongoose = require('mongoose');

const CONTACT_STATUSES = ['New', 'Contacted', 'In Progress', 'Resolved'];

const contactEnquirySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      maxlength: 120,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      maxlength: 160,
    },
    phone: {
      type: String,
      trim: true,
      default: '',
      maxlength: 30,
    },
    subject: {
      type: String,
      required: [true, 'Subject is required'],
      trim: true,
      maxlength: 180,
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      trim: true,
      maxlength: 3000,
    },
    status: {
      type: String,
      enum: CONTACT_STATUSES,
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

module.exports = mongoose.model('ContactEnquiry', contactEnquirySchema);
module.exports.CONTACT_STATUSES = CONTACT_STATUSES;
