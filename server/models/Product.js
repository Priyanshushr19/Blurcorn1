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

const specificationSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true, maxlength: 80 },
    value: { type: String, required: true, trim: true, maxlength: 200 },
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: 140,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    shortDescription: {
      type: String,
      trim: true,
      default: '',
      maxlength: 300,
    },
    fullDescription: {
      type: String,
      trim: true,
      default: '',
      maxlength: 5000,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Category is required'],
      index: true,
    },
    mainImage: {
      type: imageSchema,
      default: () => ({}),
    },
    galleryImages: {
      type: [imageSchema],
      default: [],
    },
    specifications: {
      type: [specificationSchema],
      default: [],
    },
    moq: {
      type: String,
      trim: true,
      default: '',
      maxlength: 80,
    },
    isFeatured: {
      type: Boolean,
      default: false,
      index: true,
    },
    isPublished: {
      type: Boolean,
      default: true,
      index: true,
    },
    seoTitle: {
      type: String,
      trim: true,
      default: '',
      maxlength: 160,
    },
    seoDescription: {
      type: String,
      trim: true,
      default: '',
      maxlength: 320,
    },
  },
  { timestamps: true }
);

productSchema.index({ name: 'text', shortDescription: 'text', fullDescription: 'text' });

module.exports = mongoose.model('Product', productSchema);
