const Product = require('../models/Product');
const Category = require('../models/Category');
const Enquiry = require('../models/Enquiry');
const CallbackRequest = require('../models/CallbackRequest');
const ContactEnquiry = require('../models/ContactEnquiry');

// GET /api/admin/dashboard/stats
async function getDashboardStats(_req, res, next) {
  try {
    const [
      totalProducts,
      publishedProducts,
      totalCategories,
      totalPriceEnquiries,
      newPriceEnquiries,
      resolvedPriceEnquiries,
      totalCallbacks,
      pendingCallbacks,
      resolvedCallbacks,
      totalContacts,
      newContacts,
      resolvedContacts,
      recentEnquiries,
      recentCallbacks,
    ] = await Promise.all([
      Product.countDocuments(),
      Product.countDocuments({ isPublished: true }),
      Category.countDocuments(),
      Enquiry.countDocuments(),
      Enquiry.countDocuments({ status: 'New' }),
      Enquiry.countDocuments({ status: 'Resolved' }),
      CallbackRequest.countDocuments(),
      CallbackRequest.countDocuments({ status: { $ne: 'Resolved' } }),
      CallbackRequest.countDocuments({ status: 'Resolved' }),
      ContactEnquiry.countDocuments(),
      ContactEnquiry.countDocuments({ status: 'New' }),
      ContactEnquiry.countDocuments({ status: 'Resolved' }),
      Enquiry.find().sort({ createdAt: -1 }).limit(5).lean(),
      CallbackRequest.find().sort({ createdAt: -1 }).limit(5).lean(),
    ]);

    res.json({
      success: true,
      data: {
        totalProducts,
        publishedProducts,
        totalCategories,
        totalEnquiries: totalPriceEnquiries + totalContacts,
        newEnquiries: newPriceEnquiries + newContacts,
        pendingCallbacks,
        resolvedEnquiries: resolvedPriceEnquiries + resolvedCallbacks + resolvedContacts,
        breakdown: {
          priceEnquiries: totalPriceEnquiries,
          callbacks: totalCallbacks,
          contactEnquiries: totalContacts,
        },
        recentEnquiries,
        recentCallbacks,
      },
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { getDashboardStats };
