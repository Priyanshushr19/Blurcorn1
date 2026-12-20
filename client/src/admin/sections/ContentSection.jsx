import { useState, useEffect } from 'react';
import { Save, Loader2, Plus, Trash2 } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { useCompanySettings } from '../../context/CompanySettingsContext';
import { useToast } from '../../context/ToastContext';
import ImageUploader from '../components/ImageUploader';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function ContentSection() {
  const { updateSettingsCache, refreshSettings, settings } = useCompanySettings();
  const { showToast } = useToast();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const brandName = settings.brandName || settings.companyName || 'Bluecorn';

  useEffect(() => {
    adminService
      .getSettings()
      .then((data) => setForm(data))
      .catch((err) => showToast(err.message, 'error'))
      .finally(() => setLoading(false));
  }, [showToast]);

  const set = (key, val) => setForm((prev) => ({ ...prev, [key]: val }));

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await adminService.updateSettings(form);
      updateSettingsCache(res.data);
      await refreshSettings();
      showToast('All changes saved! Public website updated automatically.');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading || !form) return <LoadingSpinner label="Loading website content..." />;

  const whyItems = Array.isArray(form.whyChooseUs) ? form.whyChooseUs : [];

  return (
    <form onSubmit={handleSave} className="space-y-7">
      {/* Top Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-4xl font-medium text-[#0F2A1A]">Website Content</h1>
          <p className="mt-1.5 text-sm text-bark/65">
            Update verified {brandName} copy, mission, quality standards, contact details, and
            links.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-[#0F2A1A] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-all hover:bg-forest-light hover:shadow-soft disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          <span>Save All Changes</span>
        </button>
      </div>

      {/* 1. Hero Section */}
      <section className="space-y-5 rounded-2xl border border-forest/10 bg-white p-6 shadow-sm sm:p-7">
        <h2 className="font-serif text-2xl font-medium text-[#0F2A1A]">Hero Section</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">Eyebrow</label>
            <input
              className="input-field bg-[#FAF8F2]"
              value={form.heroLabel || ''}
              onChange={(e) => set('heroLabel', e.target.value)}
              placeholder="DISCOVER THE BEAUTY OF NATURE"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">
              Primary CTA Label
            </label>
            <input
              className="input-field bg-[#FAF8F2]"
              value={form.heroPrimaryCtaLabel || ''}
              onChange={(e) => set('heroPrimaryCtaLabel', e.target.value)}
              placeholder="Explore Collection"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">Headline Line 1</label>
            <input
              className="input-field bg-[#FAF8F2]"
              value={form.heroHeading || ''}
              onChange={(e) => set('heroHeading', e.target.value)}
              placeholder="Bluecorn"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">
              Headline Line 2 (Italic Gradient)
            </label>
            <input
              className="input-field bg-[#FAF8F2]"
              value={form.heroSubheading || ''}
              onChange={(e) => set('heroSubheading', e.target.value)}
              placeholder="Nature's Finest. Thoughtfully Curated."
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-medium text-bark/75">
              Hero Description
            </label>
            <textarea
              rows={3}
              className="input-field resize-none bg-[#FAF8F2]"
              value={form.heroDescription || ''}
              onChange={(e) => set('heroDescription', e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* 2. About Section */}
      <section className="space-y-5 rounded-2xl border border-forest/10 bg-white p-6 shadow-sm sm:p-7">
        <h2 className="font-serif text-2xl font-medium text-[#0F2A1A]">About Section</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">About Heading</label>
            <input
              className="input-field bg-[#FAF8F2]"
              value={form.aboutHeading || ''}
              onChange={(e) => set('aboutHeading', e.target.value)}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">Badge Label</label>
            <input
              className="input-field bg-[#FAF8F2]"
              value={form.aboutBadgeLabel || ''}
              onChange={(e) => set('aboutBadgeLabel', e.target.value)}
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-medium text-bark/75">Introduction</label>
            <textarea
              rows={3}
              className="input-field resize-none bg-[#FAF8F2]"
              value={form.aboutShort || ''}
              onChange={(e) => set('aboutShort', e.target.value)}
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-medium text-bark/75">
              Company Background
            </label>
            <textarea
              rows={4}
              className="input-field resize-none bg-[#FAF8F2]"
              value={form.aboutFull || ''}
              onChange={(e) => set('aboutFull', e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* 3. Mission & Vision */}
      <section className="space-y-5 rounded-2xl border border-forest/10 bg-white p-6 shadow-sm sm:p-7">
        <h2 className="font-serif text-2xl font-medium text-[#0F2A1A]">Mission &amp; Vision</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">Mission</label>
            <textarea
              rows={3}
              className="input-field resize-none bg-[#FAF8F2]"
              value={form.mission || ''}
              onChange={(e) => set('mission', e.target.value)}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">Vision</label>
            <textarea
              rows={3}
              className="input-field resize-none bg-[#FAF8F2]"
              value={form.vision || ''}
              onChange={(e) => set('vision', e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* 4. Manufacturing & Quality Assurance */}
      <section className="space-y-5 rounded-2xl border border-forest/10 bg-white p-6 shadow-sm sm:p-7">
        <h2 className="font-serif text-2xl font-medium text-[#0F2A1A]">
          Manufacturing &amp; Quality Assurance
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">
              Manufacturing Information
            </label>
            <textarea
              rows={3}
              className="input-field resize-none bg-[#FAF8F2]"
              value={form.manufacturingInfo || ''}
              onChange={(e) => set('manufacturingInfo', e.target.value)}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">
              Quality Assurance Information
            </label>
            <textarea
              rows={3}
              className="input-field resize-none bg-[#FAF8F2]"
              value={form.qualityAssuranceInfo || ''}
              onChange={(e) => set('qualityAssuranceInfo', e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* 5. Business Details & Why Choose Us */}
      <section className="space-y-5 rounded-2xl border border-forest/10 bg-white p-6 shadow-sm sm:p-7">
        <h2 className="font-serif text-2xl font-medium text-[#0F2A1A]">
          Business Details &amp; Why Choose Us
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">Founder</label>
            <input
              className="input-field bg-[#FAF8F2]"
              value={form.founderName || ''}
              onChange={(e) => set('founderName', e.target.value)}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">
              Establishment Year
            </label>
            <input
              className="input-field bg-[#FAF8F2]"
              value={form.establishmentYear || ''}
              onChange={(e) => set('establishmentYear', e.target.value)}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">
              Nature of Business
            </label>
            <input
              className="input-field bg-[#FAF8F2]"
              value={form.businessType || ''}
              onChange={(e) => set('businessType', e.target.value)}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">GST Number</label>
            <input
              className="input-field bg-[#FAF8F2]"
              value={form.gstNumber || ''}
              onChange={(e) => set('gstNumber', e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-3 border-t border-forest/10 pt-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-forest">
              Why Choose Us
            </span>
            <button
              type="button"
              onClick={() =>
                set('whyChooseUs', [...whyItems, { title: '', description: '' }])
              }
              className="inline-flex items-center gap-1 text-xs font-medium text-gold-dark hover:text-forest"
            >
              <Plus className="h-3.5 w-3.5" /> Add Item
            </button>
          </div>
          {whyItems.map((item, idx) => (
            <div key={idx} className="grid grid-cols-1 gap-2 sm:grid-cols-12">
              <input
                className="input-field bg-[#FAF8F2] py-2 text-xs sm:col-span-4"
                placeholder="Title"
                value={item.title || ''}
                onChange={(e) =>
                  set(
                    'whyChooseUs',
                    whyItems.map((w, i) => (i === idx ? { ...w, title: e.target.value } : w))
                  )
                }
              />
              <input
                className="input-field bg-[#FAF8F2] py-2 text-xs sm:col-span-7"
                placeholder="Description"
                value={item.description || ''}
                onChange={(e) =>
                  set(
                    'whyChooseUs',
                    whyItems.map((w, i) => (i === idx ? { ...w, description: e.target.value } : w))
                  )
                }
              />
              <button
                type="button"
                onClick={() =>
                  set(
                    'whyChooseUs',
                    whyItems.filter((_, i) => i !== idx)
                  )
                }
                className="flex items-center justify-center rounded-xl text-red-600 hover:bg-red-50 sm:col-span-1"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Contact & Footer */}
      <section className="space-y-5 rounded-2xl border border-forest/10 bg-white p-6 shadow-sm sm:p-7">
        <h2 className="font-serif text-2xl font-medium text-[#0F2A1A]">Contact &amp; Footer</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">Contact Email</label>
            <input
              type="email"
              className="input-field bg-[#FAF8F2]"
              value={form.email || ''}
              onChange={(e) => set('email', e.target.value)}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">Contact Phone</label>
            <input
              className="input-field bg-[#FAF8F2]"
              value={form.primaryPhone || ''}
              onChange={(e) => set('primaryPhone', e.target.value)}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">WhatsApp Number</label>
            <input
              className="input-field bg-[#FAF8F2]"
              value={form.whatsappNumber || ''}
              onChange={(e) => set('whatsappNumber', e.target.value)}
              placeholder="e.g. 919876543210"
            />
          </div>
          <div className="sm:col-span-3">
            <label className="mb-1.5 block text-xs font-medium text-bark/75">Address</label>
            <input
              className="input-field bg-[#FAF8F2]"
              value={form.address || ''}
              onChange={(e) => set('address', e.target.value)}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">City</label>
            <input
              className="input-field bg-[#FAF8F2]"
              value={form.city || ''}
              onChange={(e) => set('city', e.target.value)}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">State</label>
            <input
              className="input-field bg-[#FAF8F2]"
              value={form.state || ''}
              onChange={(e) => set('state', e.target.value)}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">Postal Code</label>
            <input
              className="input-field bg-[#FAF8F2]"
              value={form.postalCode || ''}
              onChange={(e) => set('postalCode', e.target.value)}
            />
          </div>
          <div className="sm:col-span-3">
            <label className="mb-1.5 block text-xs font-medium text-bark/75">
              Footer Company Description
            </label>
            <textarea
              rows={2}
              className="input-field resize-none bg-[#FAF8F2]"
              value={form.footerDescription || ''}
              onChange={(e) => set('footerDescription', e.target.value)}
            />
          </div>
        </div>

        <ImageUploader
          value={form.logo}
          onChange={(img) => set('logo', img)}
          folder="bluecorn/company"
          label="Company Logo (preserves PNG transparency)"
          preserveTransparency
        />
      </section>

      {/* 7. Social Media Links */}
      <section className="space-y-5 rounded-2xl border border-forest/10 bg-white p-6 shadow-sm sm:p-7">
        <h2 className="font-serif text-2xl font-medium text-[#0F2A1A]">Social Media Links</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">Instagram URL</label>
            <input
              className="input-field bg-[#FAF8F2]"
              value={form.instagramUrl || ''}
              onChange={(e) => set('instagramUrl', e.target.value)}
              placeholder="https://instagram.com/..."
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">Facebook URL</label>
            <input
              className="input-field bg-[#FAF8F2]"
              value={form.facebookUrl || ''}
              onChange={(e) => set('facebookUrl', e.target.value)}
              placeholder="https://facebook.com/..."
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">YouTube URL</label>
            <input
              className="input-field bg-[#FAF8F2]"
              value={form.youtubeUrl || ''}
              onChange={(e) => set('youtubeUrl', e.target.value)}
              placeholder="https://youtube.com/..."
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">LinkedIn URL</label>
            <input
              className="input-field bg-[#FAF8F2]"
              value={form.linkedinUrl || ''}
              onChange={(e) => set('linkedinUrl', e.target.value)}
              placeholder="https://linkedin.com/..."
            />
          </div>
        </div>
      </section>

      {/* Bottom Save Button */}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-[#0F2A1A] px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-all hover:bg-forest-light hover:shadow-soft disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          <span>Save All Changes</span>
        </button>
      </div>
    </form>
  );
}
