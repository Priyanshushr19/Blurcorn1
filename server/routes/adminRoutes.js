const express = require('express');
const multer = require('multer');
const router = express.Router();

const { requireAdmin } = require('../middleware/auth');
const { getDashboardStats } = require('../controllers/dashboardController');
const {
  getAdminCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} = require('../controllers/categoryController');
const {
  getAdminProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');
const { getAdminEnquiries, updateEnquiry } = require('../controllers/enquiryController');
const { getAdminCallbacks, updateCallback } = require('../controllers/callbackController');
const {
  getAdminContactEnquiries,
  updateContactEnquiry,
} = require('../controllers/contactController');
const { getAdminSettings, updateSettings } = require('../controllers/settingsController');
const { uploadImage, deleteImage } = require('../controllers/uploadController');

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif'];
    if (allowed.includes(file.mimetype)) return cb(null, true);
    cb(new Error('Only JPG, PNG, WebP, AVIF, and GIF images are allowed.'));
  },
});

// Protect EVERY route under /api/admin
router.use(requireAdmin);

// Dashboard
router.get('/dashboard/stats', getDashboardStats);

// Categories
router.get('/categories', getAdminCategories);
router.post('/categories', createCategory);
router.put('/categories/:id', updateCategory);
router.delete('/categories/:id', deleteCategory);

// Products
router.get('/products', getAdminProducts);
router.post('/products', createProduct);
router.put('/products/:id', updateProduct);
router.delete('/products/:id', deleteProduct);

// Enquiries
router.get('/enquiries', getAdminEnquiries);
router.put('/enquiries/:id', updateEnquiry);

// Callbacks
router.get('/callbacks', getAdminCallbacks);
router.put('/callbacks/:id', updateCallback);

// Contact Enquiries
router.get('/contact-enquiries', getAdminContactEnquiries);
router.put('/contact-enquiries/:id', updateContactEnquiry);

// Centralized Company Settings & Website Content
router.get('/settings', getAdminSettings);
router.put('/settings', updateSettings);

// Cloudinary Uploads
router.post('/upload', upload.single('image'), uploadImage);
router.delete('/upload', deleteImage);

module.exports = router;
