const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

/**
 * Single-Admin Schema.
 * Enforces exactly ONE administrator account with role strictly 'ADMIN'.
 */
const adminSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false,
    },
    role: {
      type: String,
      enum: ['ADMIN'],
      default: 'ADMIN',
      immutable: true,
    },
    singletonKey: {
      type: String,
      default: 'BLUECORN_SINGLE_ADMIN',
      unique: true,
      immutable: true,
    },
    lastLoginAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

// Prevent creation of a second admin at the schema/hook level as well
adminSchema.pre('save', async function (next) {
  if (this.isNew) {
    const existingCount = await this.constructor.countDocuments();
    if (existingCount > 0) {
      const err = new Error('Single-admin restriction: an administrator account already exists.');
      err.statusCode = 403;
      return next(err);
    }
  }

  if (this.isModified('password')) {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
  }
  next();
});

adminSchema.methods.comparePassword = function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

module.exports = mongoose.model('Admin', adminSchema);
