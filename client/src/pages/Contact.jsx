import { useState } from 'react';
import { CheckCircle2, Loader2, Instagram, Facebook, Linkedin, Youtube } from 'lucide-react';
import PageTransition from '../components/common/PageTransition';
import SEOHead from '../components/common/SEOHead';
import CompanyPhone from '../components/common/CompanyPhone';
import CompanyEmail from '../components/common/CompanyEmail';
import CompanyAddress from '../components/common/CompanyAddress';
import CompanyWhatsApp from '../components/common/CompanyWhatsApp';
import GoogleDirectionsButton from '../components/common/GoogleDirectionsButton';
import { useCompanySettings } from '../context/CompanySettingsContext';
import { useToast } from '../context/ToastContext';
import { publicService } from '../services/publicService';
import { isValidEmail, isValidPhone } from '../utils/validators';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  website: '',
};

export default function Contact() {
  const { settings } = useCompanySettings();
  const { showToast } = useToast();
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const socials = [
    { url: settings.instagramUrl, label: 'Instagram', icon: Instagram },
    { url: settings.facebookUrl, label: 'Facebook', icon: Facebook },
    { url: settings.linkedinUrl, label: 'LinkedIn', icon: Linkedin },
    { url: settings.youtubeUrl, label: 'YouTube', icon: Youtube },
  ].filter((s) => Boolean(s.url));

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
    if (form.phone && !isValidPhone(form.phone)) return setError('Please enter a valid phone number.');
    if (!form.subject.trim()) return setError('Please enter a subject.');
    if (!form.message.trim()) return setError('Please write your message.');

    setSubmitting(true);
    setError('');
    try {
      await publicService.submitContact(form);
      setSubmitted(true);
      setForm(INITIAL_FORM);
      showToast('Your message has been sent.');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageTransition>
      <SEOHead
        title="Contact Us"
        description={`Reach out to ${settings.companyName || 'Bluecorn'} for botanical enquiries, pricing, and directions.`}
      />

      <section className="bg-cream pb-24 pt-36 lg:pt-40">
        <div className="editorial-container">
          <span className="eyebrow">Get in Touch</span>
          <h1 className="mt-3 font-serif text-5xl font-medium text-forest sm:text-6xl">
            Let’s begin a <span className="italic text-gold-dark">conversation</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-bark/75">
            Questions about our botanicals, minimum order quantities, or availability? Send us a
            note or connect directly using the details below.
          </p>

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Centralized Company Info Card */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-[32px] border border-forest/10 bg-forest p-8 text-ivory shadow-soft sm:p-10">
                <h2 className="font-serif text-3xl font-medium">
                  {settings.companyName || settings.brandName || 'Bluecorn'}
                </h2>
                <p className="mt-2 text-sm text-cream/70">{settings.tagline}</p>

                <div className="mt-8 space-y-5 text-sm">
                  {settings.primaryPhone && (
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                        Phone
                      </p>
                      <div className="mt-1.5 flex flex-col gap-1.5">
                        <CompanyPhone className="text-cream hover:text-gold-light" />
                        <CompanyPhone
                          variant="secondary"
                          className="text-cream/80 hover:text-gold-light"
                        />
                      </div>
                    </div>
                  )}

                  {settings.email && (
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                        Email
                      </p>
                      <div className="mt-1.5 flex flex-col gap-1.5">
                        <CompanyEmail className="text-cream hover:text-gold-light" />
                        <CompanyEmail
                          variant="alternate"
                          className="text-cream/80 hover:text-gold-light"
                        />
                      </div>
                    </div>
                  )}

                  {(settings.address || settings.city || settings.state || settings.country) && (
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                        Address
                      </p>
                      <div className="mt-1.5">
                        <CompanyAddress className="text-cream/85 hover:text-gold-light" />
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-3 pt-2">
                    <CompanyWhatsApp
                      label="Chat on WhatsApp"
                      className="rounded-full bg-gold px-5 py-2.5 text-xs font-medium text-forest-deep hover:bg-gold-light"
                    />
                    <GoogleDirectionsButton
                      label="Get Directions"
                      className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-5 py-2.5 text-xs font-medium text-ivory transition-colors hover:border-gold hover:text-gold-light"
                    />
                  </div>
                </div>

                {socials.length > 0 && (
                  <div className="mt-8 border-t border-ivory/15 pt-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                      Connect
                    </p>
                    <div className="mt-3 flex gap-3">
                      {socials.map(({ url, label, icon: Icon }) => (
                        <a
                          key={label}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={label}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 text-cream/80 transition-colors hover:border-gold hover:text-gold-light"
                        >
                          <Icon className="h-4 w-4" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Optional Google Maps Embed Preview */}
              {settings.googleMapsEmbedUrl && (
                <div className="overflow-hidden rounded-[28px] border border-forest/10 bg-ivory shadow-soft">
                  <iframe
                    src={settings.googleMapsEmbedUrl}
                    title="Company location map"
                    className="h-64 w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              )}
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-[32px] border border-forest/10 bg-ivory p-8 shadow-soft sm:p-10">
                {submitted ? (
                  <div className="py-12 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest/10 text-forest">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h2 className="mt-5 font-serif text-3xl font-medium text-forest">
                      Message Received
                    </h2>
                    <p className="mx-auto mt-2 max-w-md text-sm text-bark/70">
                      Thank you for reaching out. Our team will respond to your enquiry shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="btn-outline mt-7"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <h2 className="font-serif text-3xl font-medium text-forest">
                      Send an Enquiry
                    </h2>
                    <input
                      type="text"
                      name="website"
                      value={form.website}
                      onChange={handleChange}
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-bark/75">
                          Full Name *
                        </label>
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
                        <label className="mb-1.5 block text-xs font-medium text-bark/75">
                          Email Address *
                        </label>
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
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-bark/75">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-bark/75">
                          Subject *
                        </label>
                        <input
                          type="text"
                          name="subject"
                          value={form.subject}
                          onChange={handleChange}
                          placeholder="How can we help?"
                          className="input-field"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-bark/75">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Share details about your enquiry..."
                        className="input-field resize-none"
                        required
                      />
                    </div>

                    {error && (
                      <p className="rounded-xl bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
                        {error}
                      </p>
                    )}

                    <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto">
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending Message...
                        </>
                      ) : (
                        'Send Message'
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
