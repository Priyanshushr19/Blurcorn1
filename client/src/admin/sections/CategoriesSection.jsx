import { useState, useEffect, useCallback } from 'react';
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { useToast } from '../../context/ToastContext';
import Modal from '../../components/common/Modal';
import ImageUploader from '../components/ImageUploader';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getOptimizedImageUrl } from '../../utils/cloudinary';

const EMPTY_FORM = {
  name: '',
  description: '',
  sortOrder: 0,
  isPublished: true,
  image: { url: '', publicId: '' },
};

export default function CategoriesSection() {
  const { showToast } = useToast();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await adminService.getCategories();
      setCategories(data || []);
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
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditing(cat);
    setForm({
      name: cat.name,
      description: cat.description || '',
      sortOrder: cat.sortOrder ?? 0,
      isPublished: cat.isPublished,
      image: cat.image || { url: '', publicId: '' },
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return showToast('Category name is required.', 'error');
    setSaving(true);
    try {
      if (editing) {
        await adminService.updateCategory(editing._id, form);
        showToast('Category updated.');
      } else {
        await adminService.createCategory(form);
        showToast('Category created.');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (cat) => {
    if (!window.confirm(`Delete category "${cat.name}"?`)) return;
    try {
      await adminService.deleteCategory(cat._id);
      showToast('Category deleted.');
      load();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  return (
    <div className="space-y-8">
      {/* Header matching screenshot */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-4xl font-medium text-[#0F2A1A]">Manage Categories</h1>
          <p className="mt-1.5 text-sm text-bark/65">
            Organize product categories and control their visibility on the public website.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-full bg-[#0F2A1A] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-all hover:bg-forest-light hover:shadow-soft"
        >
          <Plus className="h-4 w-4" />
          <span>Add Category</span>
        </button>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading categories..." />
      ) : categories.length === 0 ? (
        <div className="rounded-3xl border border-forest/10 bg-ivory p-12 text-center text-sm text-bark/65">
          No categories yet. Click <strong>+ ADD CATEGORY</strong> to create your first botanical
          category.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((cat) => (
            <div
              key={cat._id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-[0_8px_24px_-12px_rgba(15,42,26,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft"
            >
              {/* Banner image or dark forest italic fallback */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#0F2A1A] via-[#173D27] to-[#244E34]">
                {cat.image?.url ? (
                  <img
                    src={getOptimizedImageUrl(cat.image.url, { width: 640 })}
                    alt={cat.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center px-6 text-center">
                    <span className="font-serif text-xl italic text-[#E1F2A6]/80">{cat.name}</span>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-serif text-[26px] font-medium leading-tight text-[#0F2A1A]">
                    {cat.name}
                  </h2>
                  <span
                    className={`mt-1 shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                      cat.isPublished
                        ? 'bg-[#D6F5E3] text-[#0F5A33]'
                        : 'bg-cream-dark text-bark/60'
                    }`}
                  >
                    {cat.isPublished ? 'Visible' : 'Hidden'}
                  </span>
                </div>

                <p className="mt-2.5 line-clamp-2 flex-1 text-xs leading-relaxed text-bark/65">
                  {cat.description || 'No description added yet.'}
                </p>

                <div className="mt-6 flex items-center justify-between pt-3 text-xs text-bark/60">
                  <span>{cat.productCount || 0} product(s)</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEdit(cat)}
                      className="rounded-lg p-1.5 text-forest transition-colors hover:bg-forest/10"
                      title="Edit category"
                      aria-label={`Edit ${cat.name}`}
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(cat)}
                      className="rounded-lg p-1.5 text-red-600 transition-colors hover:bg-red-50"
                      title="Delete category"
                      aria-label={`Delete ${cat.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Category' : 'Add Category'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-bark/75">Name *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              className="input-field"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-bark/75">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              rows={2}
              className="input-field resize-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-bark/75">Sort Order</label>
              <input
                type="number"
                value={form.sortOrder}
                onChange={(e) => setForm((p) => ({ ...p, sortOrder: Number(e.target.value) }))}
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
              Visible on public website
            </label>
          </div>

          <ImageUploader
            value={form.image}
            onChange={(img) => setForm((p) => ({ ...p, image: img }))}
            folder="bluecorn/categories"
            label="Category Banner Image"
          />

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="btn-outline py-2 text-xs"
            >
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary py-2 text-xs">
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
              {editing ? 'Update Category' : 'Create Category'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
