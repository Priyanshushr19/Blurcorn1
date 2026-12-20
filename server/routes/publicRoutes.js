const express = require('express');
const router = express.Router();

const { getPublicSettings } = require('../controllers/settingsController');
const { getPublicCategories } = require('../controllers/categoryController');
const { getPublicProducts, getPublicProductBySlug } = require('../controllers/productController');
const { createEnquiry } = require('../controllers/enquiryController');
const { createCallback } = require('../controllers/callbackController');
const { createContactEnquiry } = require('../controllers/contactController');
const { publicEnquiryLimiter } = require('../middleware/rateLimit');

router.get('/settings/public', getPublicSettings);
router.get('/categories', getPublicCategories);
router.get('/products', getPublicProducts);
router.get('/products/:slug', getPublicProductBySlug);

router.post('/enquiries', publicEnquiryLimiter, createEnquiry);
router.post('/callbacks', publicEnquiryLimiter, createCallback);
router.post('/contact', publicEnquiryLimiter, createContactEnquiry);

module.exports = router;
