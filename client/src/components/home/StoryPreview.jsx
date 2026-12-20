import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import aboutBotanicals from '../../assets/about-botanicals.jpg';
import { useCompanySettings } from '../../context/CompanySettingsContext';

export default function StoryPreview() {
  const { settings } = useCompanySettings();

  return (
    <section className="relative overflow-hidden bg-ivory py-24 lg:py-32">
      <div className="editorial-container grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
        {/* Asymmetric Image */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
        >
          <div className="relative overflow-hidden rounded-[36px] rounded-tr-[110px] shadow-soft">
            <img
              src={aboutBotanicals}
              alt="Dried botanical herbs, roots, chamomile flowers and organic herbal powders on warm travertine stone"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
          <div
            className="pointer-events-none absolute -bottom-6 -right-6 h-32 w-32 rounded-full border border-gold/40"
            aria-hidden="true"
          />
        </motion.div>

        {/* Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 lg:pl-8"
        >
          <span className="eyebrow">Our Botanical Philosophy</span>
          <h2 className="mt-4 font-serif text-4xl font-medium leading-[1.08] text-forest sm:text-5xl">
            Quietly crafted from <span className="italic text-gold-dark">nature’s</span> purest
            harvests.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-bark/75">{settings.aboutShort}</p>
          <p className="mt-4 text-base leading-relaxed text-bark/65">{settings.philosophyText}</p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link to="/about" className="btn-outline group">
              <span>Read Our Story</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
