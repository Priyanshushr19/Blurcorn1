import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Leaf } from 'lucide-react';
import { getOptimizedImageUrl } from '../../utils/cloudinary';

export default function FeaturedCategories({ categories = [] }) {
  if (!categories.length) return null;

  return (
    <section className="bg-cream py-24 lg:py-28">
      <div className="editorial-container">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow">Curated Apothecary</span>
            <h2 className="mt-3 font-serif text-4xl font-medium text-forest sm:text-5xl">
              Explore by <span className="italic text-gold-dark">Category</span>
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-forest transition-colors hover:text-gold-dark"
          >
            View full catalogue <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.slice(0, 8).map((cat, idx) => (
            <motion.div
              key={cat._id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: Math.min(idx * 0.05, 0.25) }}
            >
              <Link
                to={`/products?category=${encodeURIComponent(cat.slug)}`}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] border border-forest/10 bg-ivory p-6 transition-all duration-400 hover:-translate-y-1 hover:border-gold/60 hover:shadow-soft"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-sage/20 text-forest">
                    {cat.image?.url ? (
                      <img
                        src={getOptimizedImageUrl(cat.image.url, { width: 160 })}
                        alt={cat.name}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <Leaf className="h-5 w-5" />
                    )}
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-bark/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-dark" />
                </div>

                <div className="mt-6">
                  <h3 className="font-serif text-2xl font-medium text-forest">{cat.name}</h3>
                  {cat.description && (
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-bark/65">
                      {cat.description}
                    </p>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
