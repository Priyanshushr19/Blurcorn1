/**
 * Optional Sample Botanical Categories & Products Seed Script.
 * Populates initial editable sample categories (no fabricated company info).
 *
 * Usage:
 *   cd server
 *   npm run seed:demo
 */
const mongoose = require('mongoose');
const { env } = require('../config/env');
const Category = require('../models/Category');
const Product = require('../models/Product');
const CompanySettings = require('../models/CompanySettings');
const slugify = require('../utils/slugify');

const SAMPLE_CATEGORIES = [
  { name: 'Natural Herbs', description: 'Whole and cut botanical herbs prepared with minimal processing.', sortOrder: 1 },
  { name: 'Herbal Seeds', description: 'Selected aromatic and botanical seeds for infusions and formulations.', sortOrder: 2 },
  { name: 'Dried Roots', description: 'Sun-dried and cleaned roots cherished in traditional botanical preparations.', sortOrder: 3 },
  { name: 'Herbal Flowers', description: 'Whole blossoms and petals harvested for natural colour, aroma, and infusions.', sortOrder: 4 },
  { name: 'Herbal Leaves', description: 'Carefully dried leaves retaining their natural green hue and character.', sortOrder: 5 },
  { name: 'Herbal Powders', description: 'Finely milled single-ingredient botanical powders.', sortOrder: 6 },
  { name: 'Other Herbal Products', description: 'Specialty botanicals and complementary natural ingredients.', sortOrder: 7 },
];

const SAMPLE_PRODUCTS = [
  {
    name: 'Dried Chamomile Flowers',
    categoryName: 'Herbal Flowers',
    shortDescription: 'Whole dried chamomile blossoms with a delicate floral aroma and warm golden infusion.',
    fullDescription:
      'Carefully dried whole chamomile flowers suitable for herbal teas, botanical blends, and apothecary preparations. Replace this sample description with your authentic lot details in the Admin Dashboard.',
    moq: '25 kg',
    isFeatured: true,
    specifications: [
      { label: 'Form', value: 'Whole Dried Flower' },
      { label: 'Color', value: 'Golden Yellow & Ivory' },
      { label: 'Application', value: 'Infusions & Botanical Blends' },
    ],
  },
  {
    name: 'Organic Ashwagandha Root',
    categoryName: 'Dried Roots',
    shortDescription: 'Cleaned and dried whole roots prepared for grinding or decoction blends.',
    fullDescription:
      'Whole dried ashwagandha roots ready for further milling or extraction. Specifications and origin fields can be customized anytime from the Bluecorn Admin Dashboard.',
    moq: '50 kg',
    isFeatured: true,
    specifications: [
      { label: 'Form', value: 'Whole Dried Root' },
      { label: 'Color', value: 'Light Brown' },
      { label: 'Packaging Type', value: 'Moisture-Sealed Bulk Bags' },
    ],
  },
  {
    name: 'Fine Moringa Leaf Powder',
    categoryName: 'Herbal Powders',
    shortDescription: 'Vibrant green shade-dried moringa leaf powder milled to a smooth texture.',
    fullDescription:
      'Shade-dried botanical leaves finely ground into an even green powder suitable for wellness blends, smoothies, and natural formulations.',
    moq: '20 kg',
    isFeatured: true,
    specifications: [
      { label: 'Form', value: 'Fine Powder' },
      { label: 'Color', value: 'Deep Sage Green' },
      { label: 'Style', value: 'Shade Dried' },
    ],
  },
  {
    name: 'Whole Fennel Seeds',
    categoryName: 'Herbal Seeds',
    shortDescription: 'Sweet, aromatic whole fennel seeds sorted for uniform size and freshness.',
    fullDescription:
      'Naturally aromatic herbal seeds suitable for culinary blends, digestive infusions, and botanical extracts.',
    moq: '50 kg',
    isFeatured: false,
    specifications: [
      { label: 'Form', value: 'Whole Seed' },
      { label: 'Color', value: 'Pale Green' },
      { label: 'Application', value: 'Infusions & Culinary Blends' },
    ],
  },
  {
    name: 'Dried Peppermint Leaves',
    categoryName: 'Herbal Leaves',
    shortDescription: 'Crisp dried peppermint leaves offering a clean, cooling herbal character.',
    fullDescription:
      'Carefully dried whole and cut peppermint leaves suited for loose-leaf teas, sachets, and aromatic apothecary blends.',
    moq: '25 kg',
    isFeatured: true,
    specifications: [
      { label: 'Form', value: 'Cut & Whole Leaves' },
      { label: 'Color', value: 'Natural Olive Green' },
      { label: 'Style', value: 'Air Dried' },
    ],
  },
  {
    name: 'Hibiscus Petals',
    categoryName: 'Herbal Flowers',
    shortDescription: 'Deep crimson dried hibiscus calyces ideal for vibrant herbal infusions.',
    fullDescription:
      'Sun-dried hibiscus petals delivering a bright botanical ruby tint and crisp tart profile for tea blends and natural drinks.',
    moq: '25 kg',
    isFeatured: false,
    specifications: [
      { label: 'Form', value: 'Dried Petals' },
      { label: 'Color', value: 'Deep Crimson' },
      { label: 'Application', value: 'Infusions & Extracts' },
    ],
  },
];

async function seedDemo() {
  if (!env.mongodbUri) throw new Error('MONGODB_URI is required in server/.env');
  await mongoose.connect(env.mongodbUri);

  await CompanySettings.getSingleton();

  const categoryMap = new Map();
  for (const cat of SAMPLE_CATEGORIES) {
    const slug = slugify(cat.name);
    let doc = await Category.findOne({ slug });
    if (!doc) {
      doc = await Category.create({ ...cat, slug, isPublished: true });
      console.log(`[SEED] Created category: ${doc.name}`);
    }
    categoryMap.set(cat.name, doc._id);
  }

  for (const prod of SAMPLE_PRODUCTS) {
    const slug = slugify(prod.name);
    const exists = await Product.exists({ slug });
    if (!exists) {
      const categoryId = categoryMap.get(prod.categoryName);
      await Product.create({
        name: prod.name,
        slug,
        shortDescription: prod.shortDescription,
        fullDescription: prod.fullDescription,
        category: categoryId,
        moq: prod.moq,
        isFeatured: prod.isFeatured,
        isPublished: true,
        specifications: prod.specifications,
      });
      console.log(`[SEED] Created sample product: ${prod.name}`);
    }
  }

  console.log('[SEED] Sample botanical catalogue ready.');
  await mongoose.disconnect();
}

seedDemo().catch(async (err) => {
  console.error('[SEED ERROR]', err.message);
  try {
    await mongoose.disconnect();
  } catch {
    // ignore
  }
  process.exit(1);
});
