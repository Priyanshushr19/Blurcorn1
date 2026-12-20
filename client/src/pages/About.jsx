import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, ShieldCheck, Sparkles } from 'lucide-react';
import PageTransition from '../components/common/PageTransition';
import SEOHead from '../components/common/SEOHead';
import EnquiryBanner from '../components/home/EnquiryBanner';
import FeaturedCategories from '../components/home/FeaturedCategories';
import aboutBotanicals from '../assets/about-botanicals.jpg';
import { useCompanySettings } from '../context/CompanySettingsContext';
import { publicService } from '../services/publicService';

const ICONS = [Leaf, ShieldCheck, Sparkles];

export default function About() {
  const { settings } = useCompanySettings();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    publicService
      .getCategories()
      .then((data) => setCategories(data || []))
      .catch(() => {});
  }, []);

  const brand = settings.brandName || settings.companyName || 'Bluecorn';
  const whyItems =
    Array.isArray(settings.whyChooseUs) && settings.whyChooseUs.length > 0
      ? settings.whyChooseUs
      : [];

  return (
    <PageTransition>
      <SEOHead
        title="About Us"
        description={settings.aboutShort}
      />

      {/* About Hero */}
      <section className="relative overflow-hidden bg-cream pb-20 pt-36 lg:pb-24 lg:pt-40">
        <div
          className="pointer-events-none absolute -right-24 top-12 h-96 w-96 rounded-full bg-sage/25 blur-[100px]"
          aria-hidden="true"
        />
        <div className="editorial-container relative">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow"
          >
            About {brand}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="mt-4 max-w-4xl font-serif text-5xl font-medium leading-[1.03] text-forest sm:text-6xl lg:text-7xl"
          >
            Rooted in nature, guided by <span className="italic text-gold-dark">quiet</span>{' '}
            integrity.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-bark/75"
          >
            {settings.aboutShort}
          </motion.p>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="bg-ivory py-20 lg:py-28">
        <div className="editorial-container grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-[34px] rounded-bl-[100px] shadow-soft">
              <img
                src={aboutBotanicals}
                alt={`${brand} botanical herbs and roots still life`}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="lg:col-span-6 lg:pl-8"
          >
            <span className="eyebrow">{settings.aboutBadgeLabel || 'Our Story'}</span>
            <h2 className="mt-3 font-serif text-4xl font-medium text-forest sm:text-5xl">
              {settings.aboutHeading || 'Thoughtfully curated botanical ingredients'}
            </h2>
            <p className="mt-6 whitespace-pre-line text-base leading-relaxed text-bark/75">
              {settings.aboutFull}
            </p>

            {/* Optional real business details (only rendered when configured) */}
            {(settings.founderName || settings.establishmentYear || settings.businessType) && (
              <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-forest/10 pt-6 sm:grid-cols-3">
                {settings.founderName && (
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                      Founder
                    </dt>
                    <dd className="mt-1 font-serif text-xl text-forest">{settings.founderName}</dd>
                  </div>
                )}
                {settings.establishmentYear && (
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                      Established
                    </dt>
                    <dd className="mt-1 font-serif text-xl text-forest">
                      {settings.establishmentYear}
                    </dd>
                  </div>
                )}
                {settings.businessType && (
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                      Nature of Business
                    </dt>
                    <dd className="mt-1 font-serif text-xl text-forest">{settings.businessType}</dd>
                  </div>
                )}
              </dl>
            )}

            <div className="mt-8">
              <Link to="/products" className="btn-primary group">
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Philosophy & Quality Commitment */}
      <section className="bg-cream py-20 lg:py-24">
        <div className="editorial-container grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-[30px] border border-forest/10 bg-ivory p-8 sm:p-10">
            <span className="eyebrow">Our Mission</span>
            <h3 className="mt-3 font-serif text-3xl font-medium text-forest">
              Minimal intervention, natural honesty.
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-bark/75 sm:text-base">
              {settings.mission || settings.philosophyText}
            </p>
            {settings.vision && (
              <div className="mt-6 border-t border-forest/10 pt-5">
                <span className="eyebrow">Our Vision</span>
                <p className="mt-2 text-sm leading-relaxed text-bark/75 sm:text-base">
                  {settings.vision}
                </p>
              </div>
            )}
          </div>
          <div className="rounded-[30px] border border-forest/10 bg-forest p-8 text-ivory sm:p-10">
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-light">
              Quality &amp; Manufacturing
            </span>
            <h3 className="mt-3 font-serif text-3xl font-medium">
              Clarity in every specification.
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-cream/80 sm:text-base">
              {settings.qualityAssuranceInfo || settings.qualityCommitment}
            </p>
            {settings.manufacturingInfo && (
              <p className="mt-4 border-t border-ivory/15 pt-4 text-sm leading-relaxed text-cream/75">
                {settings.manufacturingInfo}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      {whyItems.length > 0 && (
        <section className="bg-ivory py-20 lg:py-24">
          <div className="editorial-container">
            <div className="max-w-2xl">
              <span className="eyebrow">Why Choose {brand}</span>
              <h2 className="mt-3 font-serif text-4xl font-medium text-forest sm:text-5xl">
                Designed for lasting botanical partnerships
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
              {whyItems.map((item, idx) => {
                const Icon = ICONS[idx % ICONS.length];
                return (
                  <motion.div
                    key={`${item.title}-${idx}`}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className="rounded-[26px] border border-forest/10 bg-cream p-7"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest text-gold-light">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-serif text-2xl font-medium text-forest">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-bark/70">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <FeaturedCategories categories={categories} />
      <EnquiryBanner />
    </PageTransition>
  );
}
