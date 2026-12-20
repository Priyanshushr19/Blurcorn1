const Product = require('../models/Product');
const Category = require('../models/Category');
const slugify = require('../utils/slugify');
const { escapeRegex } = require('../utils/sanitize');

function cleanSpecifications(specs) {
  if (!Array.isArray(specs)) return [];
  return specs
    .filter((s) => s && String(s.label || '').trim() && String(s.value || '').trim())
    .map((s) => ({
      label: String(s.label).trim(),
      value: String(s.value).trim(),
    }));
}

// GET /api/products (public)
async function getPublicProducts(req, res, next) {
  try {
    const {
      search = '',
      category = '',
      featured = '',
      sort = 'newest',
      page = 1,
      limit = 12,
    } = req.query;

    const filter = { isPublished: true };

    if (featured === 'true') {
      filter.isFeatured = true;
    }

    if (category && category !== 'all') {
      const catDoc = await Category.findOne({ slug: String(category).toLowerCase(), isPublished: true }).select('_id');
      if (!catDoc) {
        return res.json({
          success: true,
          data: [],
          pagination: { total: 0, page: 1, limit: Number(limit), pages: 0 },
        });
      }
      filter.category = catDoc._id;
    }

    if (search && String(search).trim()) {
      const regex = new RegExp(escapeRegex(String(search).trim()), 'i');
      filter.$or = [{ name: regex }, { shortDescription: regex }, { fullDescription: regex }];
    }

    let sortSpec = { createdAt: -1 };
    if (sort === 'name-asc') sortSpec = { name: 1 };
    else if (sort === 'name-desc') sortSpec = { name: -1 };
    else if (sort === 'featured') sortSpec = { isFeatured: -1, createdAt: -1 };

    const safePage = Math.max(1, parseInt(page, 10) || 1);
    const safeLimit = Math.min(48, Math.max(1, parseInt(limit, 10) || 12));
    const skip = (safePage - 1) * safeLimit;

    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate('category', 'name slug')
        .sort(sortSpec)
        .skip(skip)
        .limit(safeLimit)
        .lean(),
      Product.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: products,
      pagination: {
        total,
        page: safePage,
        limit: safeLimit,
        pages: Math.ceil(total / safeLimit),
      },
    });
  } catch (err) {
    next(err);
  }
}

// GET /api/products/:slug (public)
async function getPublicProductBySlug(req, res, next) {
  try {
    const product = await Product.findOne({
      slug: String(req.params.slug).toLowerCase(),
      isPublished: true,
    })
      .populate('category', 'name slug description')
      .lean();

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    const related = await Product.find({
      _id: { $ne: product._id },
      category: product.category?._id,
      isPublished: true,
    })
      .populate('category', 'name slug')
      .limit(4)
      .lean();

    res.json({ success: true, data: product, related });
  } catch (err) {
    next(err);
  }
}

// GET /api/admin/products
async function getAdminProducts(req, res, next) {
  try {
    const { search = '', category = '', status = '', page = 1, limit = 50 } = req.query;
    const filter = {};

    if (search && String(search).trim()) {
      const regex = new RegExp(escapeRegex(String(search).trim()), 'i');
      filter.$or = [{ name: regex }, { shortDescription: regex }];
    }
    if (category && category !== 'all') {
      filter.category = category;
    }
    if (status === 'published') filter.isPublished = true;
    if (status === 'draft') filter.isPublished = false;

    const safePage = Math.max(1, parseInt(page, 10) || 1);
    const safeLimit = Math.min(100, Math.max(1, parseInt(limit, 10) || 50));

    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate('category', 'name slug')
        .sort({ createdAt: -1 })
        .skip((safePage - 1) * safeLimit)
        .limit(safeLimit)
        .lean(),
      Product.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: products,
      pagination: { total, page: safePage, limit: safeLimit, pages: Math.ceil(total / safeLimit) },
    });
  } catch (err) {
    next(err);
  }
}

// POST /api/admin/products
async function createProduct(req, res, next) {
  try {
    const {
      name,
      shortDescription,
      fullDescription,
      category,
      mainImage,
      galleryImages,
      specifications,
      moq,
      isFeatured,
      isPublished,
      seoTitle,
      seoDescription,
    } = req.body || {};

    if (!name || !String(name).trim()) {
      return res.status(400).json({ success: false, message: 'Product name is required.' });
    }
    if (!category) {
      return res.status(400).json({ success: false, message: 'Product category is required.' });
    }

    const categoryExists = await Category.exists({ _id: category });
    if (!categoryExists) {
      return res.status(400).json({ success: false, message: 'Selected category does not exist.' });
    }

    const baseSlug = slugify(name);
    let slug = baseSlug;
    let suffix = 1;
    while (await Product.exists({ slug })) {
      slug = `${baseSlug}-${suffix++}`;
    }

    const product = await Product.create({
      name: String(name).trim(),
      slug,
      shortDescription: String(shortDescription || '').trim(),
      fullDescription: String(fullDescription || '').trim(),
      category,
      mainImage: mainImage || {},
      galleryImages: Array.isArray(galleryImages) ? galleryImages.filter((img) => img && img.url) : [],
      specifications: cleanSpecifications(specifications),
      moq: String(moq || '').trim(),
      isFeatured: Boolean(isFeatured),
      isPublished: typeof isPublished === 'boolean' ? isPublished : true,
      seoTitle: String(seoTitle || '').trim(),
      seoDescription: String(seoDescription || '').trim(),
    });

    const populated = await product.populate('category', 'name slug');
    res.status(201).json({ success: true, data: populated });
  } catch (err) {
    next(err);
  }
}

// PUT /api/admin/products/:id
async function updateProduct(req, res, next) {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    const {
      name,
      shortDescription,
      fullDescription,
      category,
      mainImage,
      galleryImages,
      specifications,
      moq,
      isFeatured,
      isPublished,
      seoTitle,
      seoDescription,
    } = req.body || {};

    if (name !== undefined && String(name).trim()) {
      const nextName = String(name).trim();
      if (nextName !== product.name) {
        product.name = nextName;
        const baseSlug = slugify(nextName);
        let slug = baseSlug;
        let suffix = 1;
        while (await Product.exists({ slug, _id: { $ne: product._id } })) {
          slug = `${baseSlug}-${suffix++}`;
        }
        product.slug = slug;
      }
    }
    if (shortDescription !== undefined) product.shortDescription = String(shortDescription).trim();
    if (fullDescription !== undefined) product.fullDescription = String(fullDescription).trim();
    if (category !== undefined) {
      const exists = await Category.exists({ _id: category });
      if (!exists) {
        return res.status(400).json({ success: false, message: 'Selected category does not exist.' });
      }
      product.category = category;
    }
    if (mainImage !== undefined) product.mainImage = mainImage;
    if (galleryImages !== undefined) {
      product.galleryImages = Array.isArray(galleryImages)
        ? galleryImages.filter((img) => img && img.url)
        : [];
    }
    if (specifications !== undefined) product.specifications = cleanSpecifications(specifications);
    if (moq !== undefined) product.moq = String(moq).trim();
    if (typeof isFeatured === 'boolean') product.isFeatured = isFeatured;
    if (typeof isPublished === 'boolean') product.isPublished = isPublished;
    if (seoTitle !== undefined) product.seoTitle = String(seoTitle).trim();
    if (seoDescription !== undefined) product.seoDescription = String(seoDescription).trim();

    await product.save();
    const populated = await product.populate('category', 'name slug');
    res.json({ success: true, data: populated });
  } catch (err) {
    next(err);
  }
}

// DELETE /api/admin/products/:id
async function deleteProduct(req, res, next) {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }
    res.json({ success: true, message: 'Product deleted successfully.' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getPublicProducts,
  getPublicProductBySlug,
  getAdminProducts,
  createProduct,
  updateProduct,
  deleteProduct,
};
