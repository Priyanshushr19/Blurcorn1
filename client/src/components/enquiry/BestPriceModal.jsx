import { useState, useEffect } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import Modal from '../common/Modal';
import { useEnquiryModal } from '../../context/EnquiryModalContext';
import { useToast } from '../../context/ToastContext';
import { publicService } from '../../services/publicService';
import { isValidEmail, isValidPhone } from '../../utils/validators';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  productName: '',
  quantity: '',
  unit: 'kg',
  message: '',
  website: '', // honeypot
};

export default function BestPriceModal() {
  const { bestPriceState, closeBestPrice } = useEnquiryModal();
  const { showToast } = useToast();
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (bestPriceState.open) {
      setSubmitted(false);
      setError('');
      setForm({
        ...INITIAL_FORM,
        productName: bestPriceState.product?.name || '',
      });
    }
  }, [bestPriceState.open, bestPriceState.product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    if (!form.fullName.trim()) return setError('Please enter your full name.');
    if (!isValidEmail(form.email)) return setError('Please enter a valid email address.');
    if (!isValidPhone(form.phone)) return setError('Please enter a valid mobile number.');
    if (!form.productName.trim()) return setError('Please specify the product name.');
    if (!form.quantity.trim()) return setError('Please enter your required quantity.');

    setSubmitting(true);
    setError('');

    try {
      await publicService.submitEnquiry({
        ...form,
        productId: bestPriceState.product?._id || null,
      });
      setSubmitted(true);
      showToast('Best price enquiry submitted successfully.');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      open={bestPriceState.open}
      onClose={closeBestPrice}
      title="Get Best Price"
      subtitle="Share your requirements and our team will respond with tailored pricing."
    >
      {submitted ? (
        <div className="py-6 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-forest/10 text-forest">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h3 className="font-serif text-2xl font-medium text-forest">Enquiry Received</h3>
          <p className="mx-auto mt-2 max-w-sm text-sm text-bark/70">
            Thank you, {form.fullName}. We have recorded your enquiry for{' '}
            <strong className="text-forest">{form.productName}</strong> ({form.quantity} {form.unit})
            and will get back to you shortly.
          </p>
          <button type="button" onClick={closeBestPrice} className="btn-primary mt-6">
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Honeypot field hidden from real users */}
          <input
            type="text"
            name="website"
            value={form.website}
            onChange={handleChange}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-bark/75">Full Name *</label>
              <input
                type="text"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Your full name"
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-bark/75">Mobile Number *</label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="input-field"
                required
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">Email Address *</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">Product Name *</label>
            <input
              type="text"
              name="productName"
              value={form.productName}
              onChange={handleChange}
              placeholder="Enter botanical or product name"
              className="input-field"
              required
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <label className="mb-1.5 block text-xs font-medium text-bark/75">
                Required Quantity *
              </label>
              <input
                type="text"
                name="quantity"
                value={form.quantity}
                onChange={handleChange}
                placeholder="e.g. 100"
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-bark/75">Unit</label>
              <select
                name="unit"
                value={form.unit}
                onChange={handleChange}
                className="input-field"
              >
                <option value="kg">kg</option>
                <option value="g">g</option>
                <option value="ton">ton</option>
                <option value="bags">bags</option>
                <option value="boxes">boxes</option>
                <option value="units">units</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={3}
              placeholder="Share packaging preferences, delivery location, or questions..."
              className="input-field resize-none"
            />
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {error}
            </p>
          )}

          <button type="submit" disabled={submitting} className="btn-primary w-full">
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting Enquiry...
              </>
            ) : (
              'Submit Price Enquiry'
            )}
          </button>
        </form>
      )}
    </Modal>
  );
}
