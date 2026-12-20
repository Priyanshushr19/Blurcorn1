import { useState, useEffect } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import Modal from '../common/Modal';
import CompanyPhone from '../common/CompanyPhone';
import { useEnquiryModal } from '../../context/EnquiryModalContext';
import { useToast } from '../../context/ToastContext';
import { publicService } from '../../services/publicService';
import { isValidPhone } from '../../utils/validators';

const INITIAL_FORM = {
  name: '',
  phone: '',
  productName: '',
  preferredTime: 'Morning (9 AM – 12 PM)',
  message: '',
  website: '',
};

export default function RequestCallModal() {
  const { callbackState, closeCallback } = useEnquiryModal();
  const { showToast } = useToast();
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (callbackState.open) {
      setSubmitted(false);
      setError('');
      setForm({
        ...INITIAL_FORM,
        productName: callbackState.product?.name || '',
      });
    }
  }, [callbackState.open, callbackState.product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    if (!form.name.trim()) return setError('Please enter your name.');
    if (!isValidPhone(form.phone)) return setError('Please enter a valid phone number.');

    setSubmitting(true);
    setError('');
    try {
      await publicService.submitCallback({
        ...form,
        productId: callbackState.product?._id || null,
      });
      setSubmitted(true);
      showToast('Callback request scheduled.');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      open={callbackState.open}
      onClose={closeCallback}
      title="Request a Call"
      subtitle="Leave your number and preferred time for a personal botanical consultation."
    >
      {submitted ? (
        <div className="py-6 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-forest/10 text-forest">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h3 className="font-serif text-2xl font-medium text-forest">Callback Scheduled</h3>
          <p className="mx-auto mt-2 max-w-sm text-sm text-bark/70">
            Thank you, {form.name}. Our team will reach out to <strong>{form.phone}</strong> during
            your preferred window ({form.preferredTime}).
          </p>
          <button type="button" onClick={closeCallback} className="btn-primary mt-6">
            Close
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <input
            type="text"
            name="website"
            value={form.website}
            onChange={handleChange}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">Customer Name *</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">Phone Number *</label>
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

          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">Product Name</label>
            <input
              type="text"
              name="productName"
              value={form.productName}
              onChange={handleChange}
              placeholder="Optional — specific botanical"
              className="input-field"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">
              Preferred Callback Time
            </label>
            <select
              name="preferredTime"
              value={form.preferredTime}
              onChange={handleChange}
              className="input-field"
            >
              <option>Morning (9 AM – 12 PM)</option>
              <option>Afternoon (12 PM – 4 PM)</option>
              <option>Evening (4 PM – 7 PM)</option>
              <option>Anytime</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-bark/75">
              Additional Message
            </label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={2}
              placeholder="Anything you'd like us to prepare before calling?"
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
                Scheduling...
              </>
            ) : (
              'Request Callback'
            )}
          </button>

          <div className="pt-2 text-center">
            <CompanyPhone
              className="text-xs font-medium text-forest/80 hover:text-gold-dark"
              iconClassName="h-3.5 w-3.5"
            />
          </div>
        </form>
      )}
    </Modal>
  );
}
