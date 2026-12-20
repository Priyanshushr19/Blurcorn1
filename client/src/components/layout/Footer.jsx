import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, Facebook, Linkedin, Youtube } from 'lucide-react';
import CompanyLogo from '../common/CompanyLogo';
import CompanyPhone from '../common/CompanyPhone';
import CompanyEmail from '../common/CompanyEmail';
import CompanyAddress from '../common/CompanyAddress';
import CompanyWhatsApp from '../common/CompanyWhatsApp';
import GoogleDirectionsButton from '../common/GoogleDirectionsButton';
import { useCompanySettings } from '../../context/CompanySettingsContext';

export default function Footer() {
  const { settings } = useCompanySettings();
  const brand = settings.brandName || settings.companyName || 'Bluecorn';

  const socials = [
    { url: settings.instagramUrl, label: 'Instagram', icon: Instagram },
    { url: settings.facebookUrl, label: 'Facebook', icon: Facebook },
    { url: settings.linkedinUrl, label: 'LinkedIn', icon: Linkedin },
    { url: settings.youtubeUrl, label: 'YouTube', icon: Youtube },
  ].filter((s) => Boolean(s.url));

  const hasContactDetails = Boolean(
    settings.primaryPhone || settings.email || settings.address || settings.whatsappNumber
  );

  return (
    <footer className="relative overflow-hidden bg-forest-deep text-cream">
      {/* Subtle botanical top glow */}
      <div
        className="pointer-events-none absolute -top-32 right-0 h-80 w-80 rounded-full bg-sage/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="editorial-container relative pb-12 pt-20">
        <div className="grid grid-cols-1 gap-12 border-b border-ivory/10 pb-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <CompanyLogo light showSubtext />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/70">
              {settings.footerDescription}
            </p>
            {socials.length > 0 && (
              <div className="mt-6 flex items-center gap-3">
                {socials.map(({ url, label, icon: Icon }) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 text-cream/75 transition-colors hover:border-gold hover:text-gold-light"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-cream/75">
              <li>
                <Link to="/" className="transition-colors hover:text-ivory">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-ivory">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="transition-colors hover:text-ivory">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-ivory">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories quick links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
              Catalogue
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-cream/75">
              <li>
                <Link to="/products" className="inline-flex items-center gap-1 transition-colors hover:text-ivory">
                  All Botanicals <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
              <li>
                <Link to="/products?category=natural-herbs" className="transition-colors hover:text-ivory">
                  Natural Herbs
                </Link>
              </li>
              <li>
                <Link to="/products?category=herbal-flowers" className="transition-colors hover:text-ivory">
                  Herbal Flowers
                </Link>
              </li>
              <li>
                <Link to="/products?category=herbal-powders" className="transition-colors hover:text-ivory">
                  Herbal Powders
                </Link>
              </li>
            </ul>
          </div>

          {/* Centralized Contact */}
          <div className="lg:col-span-4">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
              Contact
            </h3>
            {hasContactDetails ? (
              <div className="mt-5 space-y-3.5 text-sm text-cream/80">
                <div>
                  <CompanyPhone className="hover:text-gold-light" />
                </div>
                <div>
                  <CompanyEmail className="hover:text-gold-light" />
                </div>
                <div>
                  <CompanyAddress className="text-cream/75 hover:text-gold-light" />
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <CompanyWhatsApp
                    label="WhatsApp"
                    className="rounded-full border border-ivory/20 px-4 py-2 text-xs text-ivory hover:border-gold hover:text-gold-light"
                  />
                  <GoogleDirectionsButton
                    label="Directions"
                    className="inline-flex items-center gap-1.5 rounded-full border border-ivory/20 px-4 py-2 text-xs text-ivory transition-colors hover:border-gold hover:text-gold-light"
                  />
                </div>
              </div>
            ) : (
              <p className="mt-5 text-sm text-cream/60">
                Configure your phone, email, and address inside Company Settings in the admin
                dashboard to display them automatically across the website.
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-cream/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {settings.companyName || brand}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span>{settings.tagline}</span>
            <Link
              to="/admin/login"
              className="text-cream/40 transition-colors hover:text-gold-light"
            >
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
