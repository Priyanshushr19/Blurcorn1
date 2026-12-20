const Category = require('../models/Category');
const Product = require('../models/Product');
const slugify = require('../utils/slugify');

// GET /api/categories (public)
async function getPublicCategories(_req, res, next) {
  try {
    const categories = await Category.find({ isPublished: true })
      .sort({ sortOrder: 1, name: 1 })
      .lean();
    res.json({ success: true, data: categories });
  } catch (err) {
    next(err);
  }
}

// GET /api/admin/categories
async function getAdminCategories(_req, res, next) {
  try {
    const [categories, counts] = await Promise.all([
      Category.find().sort({ sortOrder: 1, name: 1 }).lean(),
      Product.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }]),
    ]);

    const countMap = new Map(counts.map((c) => [String(c._id), c.count]));
    const data = categories.map((cat) => ({
      ...cat,
      productCount: countMap.get(String(cat._id)) || 0,
    }));

    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

// POST /api/admin/categories
async function createCategory(req, res, next) {
  try {
    const { name, description, image, sortOrder, isPublished } = req.body || {};
    if (!name || !String(name).trim()) {
      return res.status(400).json({ success: false, message: 'Category name is required.' });
    }

    const baseSlug = slugify(name);
    let slug = baseSlug;
    let suffix = 1;
    while (await Category.exists({ slug })) {
      slug = `${baseSlug}-${suffix++}`;
    }

    const category = await Category.create({
      name: String(name).trim(),
      slug,
      description: String(description || '').trim(),
      image: image || {},
      sortOrder: Number.isFinite(Number(sortOrder)) ? Number(sortOrder) : 0,
      isPublished: typeof isPublished === 'boolean' ? isPublished : true,
    });

    res.status(201).json({ success: true, data: category });
  } catch (err) {
    next(err);
  }
}

// PUT /api/admin/categories/:id
async function updateCategory(req, res, next) {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found.' });
    }

    const { name, description, image, sortOrder, isPublished } = req.body || {};

    if (name !== undefined && String(name).trim()) {
      const nextName = String(name).trim();
      if (nextName !== category.name) {
        category.name = nextName;
        const baseSlug = slugify(nextName);
        let slug = baseSlug;
        let suffix = 1;
        while (await Category.exists({ slug, _id: { $ne: category._id } })) {
          slug = `${baseSlug}-${suffix++}`;
        }
        category.slug = slug;
      }
    }
    if (description !== undefined) category.description = String(description).trim();
    if (image !== undefined) category.image = image;
    if (sortOrder !== undefined && Number.isFinite(Number(sortOrder))) {
      category.sortOrder = Number(sortOrder);
    }
    if (typeof isPublished === 'boolean') category.isPublished = isPublished;

    await category.save();
    res.json({ success: true, data: category });
  } catch (err) {
    next(err);
  }
}

// DELETE /api/admin/categories/:id
async function deleteCategory(req, res, next) {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found.' });
    }

    const linkedProducts = await Product.countDocuments({ category: category._id });
    if (linkedProducts > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete this category because ${linkedProducts} product(s) are assigned to it. Reassign or delete those products first.`,
      });
    }

    await category.deleteOne();
    res.json({ success: true, message: 'Category deleted successfully.' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getPublicCategories,
  getAdminCategories,
  createCategory,
  updateCategory,
  deleteCategory,
};
