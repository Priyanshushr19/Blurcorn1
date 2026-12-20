import { useState, useEffect, useCallback } from 'react';
import { Plus, Edit3, Trash2, Loader2, Star, Eye, EyeOff, X } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { useToast } from '../../context/ToastContext';
import Modal from '../../components/common/Modal';
import ImageUploader from '../components/ImageUploader';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getOptimizedImageUrl } from '../../utils/cloudinary';

const SPEC_SUGGESTIONS = [
  'Business Type',
  'Cultivation Type',
  'Color',
  'Form',
  'Application',
  'Style',
  'Packaging Type',
  'Country of Origin',
];

const EMPTY_PRODUCT = {
  name: '',
  category: '',
  shortDescription: '',
  fullDescription: '',
  moq: '',
  isFeatured: false,
  isPublished: true,
  mainImage: { url: '', publicId: '' },
  galleryImages: [],
  specifications: [],
  seoTitle: '',
  seoDescription: '',
};

export default function ProductsSection() {
  const { showToast } = useToast();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_PRODUCT);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [prodRes, cats] = await Promise.all([
        adminService.getProducts({ limit: 100 }),
        adminService.getCategories(),
      ]);
      setProducts(prodRes.data || []);
      setCategories(cats || []);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    load();
  }, [load]);

  const openCreate = () => {
    setEditing(null);
    setForm({
      ...EMPTY_PRODUCT,
      category: categories[0]?._id || '',
    });
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setEditing(p);
    setForm({
      name: p.name,
      category: p.category?._id || p.category || '',
      shortDescription: p.shortDescription || '',
      fullDescription: p.fullDescription || '',
      moq: p.moq || '',
      isFeatured: Boolean(p.isFeatured),
      isPublished: Boolean(p.isPublished),
      mainImage: p.mainImage || { url: '', publicId: '' },
      galleryImages: p.galleryImages || [],
      specifications: p.specifications || [],
      seoTitle: p.seoTitle || '',
      seoDescription: p.seoDescription || '',
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return showToast('Product name is required.', 'error');
    if (!form.category) return showToast('Please select a category.', 'error');

    setSaving(true);
    try {
      if (editing) {
        await adminService.updateProduct(editing._id, form);
        showToast('Product updated successfully.');
      } else {
        await adminService.createProduct(form);
        showToast('Product created successfully.');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (p) => {
    if (!window.confirm(`Delete product "${p.name}"?`)) return;
    try {
      await adminService.deleteProduct(p._id);
      showToast('Product deleted.');
      load();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const addSpec = (label = '') => {
    setForm((prev) => ({
      ...prev,
      specifications: [...prev.specifications, { label, value: '' }],
    }));
  };

  const updateSpec = (idx, key, val) => {
    setForm((prev) => ({
      ...prev,
      specifications: prev.specifications.map((s, i) => (i === idx ? { ...s, [key]: val } : s)),
    }));
  };

  const removeSpec = (idx) => {
    setForm((prev) => ({
      ...prev,
      specifications: prev.specifications.filter((_, i) => i !== idx),
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl font-medium text-forest">Products</h2>
          <p className="mt-1 text-sm text-bark/65">
            Create, edit, publish, feature, and manage botanical product imagery.
          </p>
        </div>
        <button type="button" onClick={openCreate} className="btn-primary py-2.5 text-xs">
          <Plus className="h-4 w-4" />
          Add Product
        </button>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading products..." />
      ) : products.length === 0 ? (
        <div className="rounded-[26px] border border-forest/10 bg-ivory p-12 text-center text-sm text-bark/65">
          No products yet. Create your first category, then add botanical products here.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-[24px] border border-forest/10 bg-ivory">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-forest/10 bg-cream/60 text-[11px] uppercase tracking-[0.16em] text-bark/60">
              <tr>
                <th className="px-5 py-3.5">Product</th>
                <th className="px-4 py-3.5">Category</th>
                <th className="px-4 py-3.5">MOQ</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-forest/10">
              {products.map((p) => (
                <tr key={p._id} className="hover:bg-cream/30">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-cream-dark">
                        {p.mainImage?.url && (
                          <img
                            src={getOptimizedImageUrl(p.mainImage.url, { width: 100 })}
                            alt={p.name}
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="flex items-center gap-1.5 font-medium text-forest">
                          {p.name}
                          {p.isFeatured && (
                            <Star className="h-3.5 w-3.5 fill-gold text-gold" title="Featured" />
                          )}
                        </p>
                        <p className="max-w-xs truncate text-xs text-bark/55">
                          {p.shortDescription}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-bark/75">{p.category?.name || '—'}</td>
                  <td className="px-4 py-3.5 text-xs text-bark/75">{p.moq || '—'}</td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                        p.isPublished
                          ? 'bg-emerald-50 text-emerald-800'
                          : 'bg-cream-dark text-bark/60'
                      }`}
                    >
                      {p.isPublished ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                      {p.isPublished ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => openEdit(p)}
                      className="mr-1 rounded-lg p-2 text-forest hover:bg-forest/10"
                      title="Edit"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(p)}
                      className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Product' : 'Add Product'}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSave} className="max-h-[75vh] space-y-5 overflow-y-auto pr-1">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-bark/75">Product Name *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-bark/75">Category *</label>
              <select
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                className="input-field"
                required
              >
                <option value="">Select category</option>
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-bark/75">Short Description</label>
            <input
              type="text"
              value={form.shortDescription}
              onChange={(e) => setForm((p) => ({ ...p, shortDescription: e.target.value }))}
              className="input-field"
              placeholder="Concise summary for product cards"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-bark/75">Full Description</label>
            <textarea
              value={form.fullDescription}
              onChange={(e) => setForm((p) => ({ ...p, fullDescription: e.target.value }))}
              rows={3}
              className="input-field resize-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-bark/75">MOQ</label>
              <input
                type="text"
                value={form.moq}
                onChange={(e) => setForm((p) => ({ ...p, moq: e.target.value }))}
                placeholder="e.g. 25 kg"
                className="input-field"
              />
            </div>
            <label className="flex items-center gap-2 pt-6 text-xs font-medium text-forest">
              <input
                type="checkbox"
                checked={form.isPublished}
                onChange={(e) => setForm((p) => ({ ...p, isPublished: e.target.checked }))}
                className="h-4 w-4 accent-forest"
              />
              Published
            </label>
            <label className="flex items-center gap-2 pt-6 text-xs font-medium text-forest">
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(e) => setForm((p) => ({ ...p, isFeatured: e.target.checked }))}
                className="h-4 w-4 accent-forest"
              />
              Featured on Home
            </label>
          </div>

          <ImageUploader
            value={form.mainImage}
            onChange={(img) => setForm((p) => ({ ...p, mainImage: img }))}
            folder="bluecorn/products"
            label="Main Product Image"
          />

          {/* Dynamic Specifications */}
          <div className="space-y-2.5 rounded-2xl border border-forest/10 bg-ivory p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                Specifications
              </span>
              <button
                type="button"
                onClick={() => addSpec('')}
                className="text-xs font-medium text-gold-dark hover:text-forest"
              >
                + Add Spec
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SPEC_SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => addSpec(s)}
                  className="rounded-full border border-forest/15 px-2.5 py-0.5 text-[10px] text-bark/70 hover:border-forest hover:text-forest"
                >
                  + {s}
                </button>
              ))}
            </div>
            {form.specifications.map((spec, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  type="text"
                  value={spec.label}
                  onChange={(e) => updateSpec(idx, 'label', e.target.value)}
                  placeholder="Label (e.g. Color)"
                  className="input-field py-2 text-xs"
                />
                <input
                  type="text"
                  value={spec.value}
                  onChange={(e) => updateSpec(idx, 'value', e.target.value)}
                  placeholder="Value"
                  className="input-field py-2 text-xs"
                />
                <button
                  type="button"
                  onClick={() => removeSpec(idx)}
                  className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-3 border-t border-forest/10 pt-4">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="btn-outline py-2 text-xs"
            >
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary py-2 text-xs">
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
              {editing ? 'Update Product' : 'Create Product'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
