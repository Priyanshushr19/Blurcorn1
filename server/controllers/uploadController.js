const { cloudinary, isConfigured } = require('../config/cloudinary');

const ALLOWED_FOLDERS = new Set([
  'bluecorn/products',
  'bluecorn/categories',
  'bluecorn/company',
  'bluecorn/banners',
]);

// POST /api/admin/upload
async function uploadImage(req, res, next) {
  try {
    if (!isConfigured) {
      return res.status(503).json({
        success: false,
        message:
          'Cloudinary is not configured yet. Please set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in server/.env.',
      });
    }

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No image file provided.' });
    }

    const requestedFolder = String(req.body?.folder || 'bluecorn/products').trim();
    const folder = ALLOWED_FOLDERS.has(requestedFolder) ? requestedFolder : 'bluecorn/products';

    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: 'image',
          use_filename: false,
          unique_filename: true,
        },
        (error, uploaded) => {
          if (error) return reject(error);
          resolve(uploaded);
        }
      );
      stream.end(req.file.buffer);
    });

    res.status(201).json({
      success: true,
      data: {
        url: result.secure_url,
        publicId: result.public_id,
        format: result.format,
        width: result.width,
        height: result.height,
        bytes: result.bytes,
      },
    });
  } catch (err) {
    next(err);
  }
}

// DELETE /api/admin/upload
async function deleteImage(req, res, next) {
  try {
    if (!isConfigured) {
      return res.status(503).json({ success: false, message: 'Cloudinary is not configured.' });
    }
    const { publicId } = req.body || {};
    if (!publicId || typeof publicId !== 'string') {
      return res.status(400).json({ success: false, message: 'publicId is required.' });
    }

    await cloudinary.uploader.destroy(publicId);
    res.json({ success: true, message: 'Image removed from Cloudinary.' });
  } catch (err) {
    next(err);
  }
}

module.exports = { uploadImage, deleteImage };
