import { Link } from 'react-router-dom';
import { Eye, PhoneCall, ArrowUpRight, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';
import { getOptimizedImageUrl } from '../../utils/cloudinary';
import { useEnquiryModal } from '../../context/EnquiryModalContext';

export default function ProductCard({ product, index = 0 }) {
  const { openBestPrice, openCallback } = useEnquiryModal();
  const imageUrl = getOptimizedImageUrl(product.mainImage?.url, { width: 640 });

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.38, delay: Math.min(index * 0.04, 0.24), ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-[26px] border border-forest/10 bg-ivory transition-all duration-500 hover:-translate-y-1 hover:border-gold/50 hover:shadow-soft"
    >
      {/* Image */}
      <Link
        to={`/products/${product.slug}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-cream-dark"
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={product.mainImage?.alt || product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-cream via-sage-light/30 to-cream-dark text-forest/35">
            <Leaf className="h-10 w-10 stroke-[1.2]" />
            <span className="mt-2 text-[10px] uppercase tracking-[0.22em]">Botanical</span>
          </div>
        )}

        {product.category?.name && (
          <span className="absolute left-4 top-4 rounded-full border border-ivory/60 bg-ivory/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-forest backdrop-blur-sm">
            {product.category.name}
          </span>
        )}
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/products/${product.slug}`} className="group/title">
            <h3 className="font-serif text-[26px] font-medium leading-tight text-forest transition-colors group-hover/title:text-gold-dark">
              {product.name}
            </h3>
          </Link>
          <Link
            to={`/products/${product.slug}`}
            aria-label={`View ${product.name}`}
            className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-forest/10 text-forest/60 transition-colors hover:border-forest hover:bg-forest hover:text-ivory"
          >
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <p className="mt-2.5 line-clamp-2 flex-1 text-sm leading-relaxed text-bark/70">
          {product.shortDescription || 'Thoughtfully curated botanical ingredient.'}
        </p>

        {product.moq && (
          <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.16em] text-gold-dark">
            MOQ: {product.moq}
          </p>
        )}

        {/* Actions */}
        <div className="mt-5 flex items-center gap-2.5 border-t border-forest/10 pt-4">
          <button
            type="button"
            onClick={() => openBestPrice(product)}
            className="flex-1 rounded-full bg-forest px-4 py-2.5 text-xs font-medium tracking-wide text-ivory transition-colors hover:bg-forest-light"
          >
            Get Best Price
          </button>
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-forest/20 px-3.5 py-2.5 text-xs font-medium text-forest transition-colors hover:border-forest hover:bg-forest/5"
            title="View Details"
          >
            <Eye className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Details</span>
          </Link>
          <button
            type="button"
            onClick={() => openCallback(product)}
            aria-label={`Request a call for ${product.name}`}
            title="Request a Call"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-forest/20 text-forest transition-colors hover:border-gold hover:bg-gold/15 hover:text-forest-deep"
          >
            <PhoneCall className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
