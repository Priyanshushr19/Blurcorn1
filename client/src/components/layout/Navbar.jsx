import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Menu, X } from 'lucide-react';
import CompanyLogo from '../common/CompanyLogo';
import CompanyPhone from '../common/CompanyPhone';
import { useEnquiryModal } from '../../context/EnquiryModalContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Products' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openBestPrice, openSearch } = useEnquiryModal();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-forest/10 bg-cream/90 py-3 shadow-sm backdrop-blur-md'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="editorial-container flex items-center justify-between gap-6">
        <Link to="/" className="focus:outline-none">
          <CompanyLogo showSubtext />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative py-1.5 text-[13px] font-medium tracking-[0.06em] transition-colors ${
                  isActive ? 'text-forest' : 'text-bark/75 hover:text-forest'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-gold"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search products"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-forest/15 text-forest transition-colors hover:border-forest hover:bg-forest/5"
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => openBestPrice(null)}
            className="hidden rounded-full bg-forest px-5 py-2.5 text-xs font-medium tracking-[0.08em] text-ivory transition-all duration-300 hover:bg-forest-light hover:shadow-soft sm:inline-flex"
          >
            Enquire Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-forest/15 text-forest md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-forest/10 bg-cream/95 backdrop-blur-md md:hidden"
          >
            <div className="editorial-container flex flex-col gap-2 py-5">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive ? 'bg-forest/10 text-forest' : 'text-bark/80 hover:bg-forest/5'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="mt-3 flex flex-col gap-3 border-t border-forest/10 pt-4">
                <CompanyPhone className="px-4 text-sm text-forest" />
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openBestPrice(null);
                  }}
                  className="btn-primary w-full"
                >
                  Enquire Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
