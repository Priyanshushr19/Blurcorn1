import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, PhoneCall, Leaf } from 'lucide-react';
import PageTransition from '../components/common/PageTransition';
import SEOHead from '../components/common/SEOHead';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ProductCard from '../components/products/ProductCard';
import CompanyPhone from '../components/common/CompanyPhone';
import CompanyWhatsApp from '../components/common/CompanyWhatsApp';
import { publicService } from '../services/publicService';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { getOptimizedImageUrl } from '../utils/cloudinary';

export default function ProductDetails() {
  const { slug } = useParams();
  const { openBestPrice, openCallback } = useEnquiryModal();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [activeImage, setActiveImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    publicService
      .getProductBySlug(slug)
      .then((res) => {
        if (!active) return;
        setProduct(res.data);
        setRelated(res.related || []);
        setActiveImage(res.data?.mainImage?.url ? res.data.mainImage : null);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Product not found.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-cream pt-32">
        <LoadingSpinner label="Loading botanical details..." />
      </div>
    );
  }

  if (error || !product) {
    return (
      <PageTransition>
        <div className="editorial-container py-40 text-center">
          <h1 className="font-serif text-4xl font-medium text-forest">Product Not Found</h1>
          <p className="mt-3 text-sm text-bark/65">{error}</p>
          <Link to="/products" className="btn-primary mt-8">
            <ArrowLeft className="h-4 w-4" />
            Back to Collection
          </Link>
        </div>
      </PageTransition>
    );
  }

  const allImages = [
    ...(product.mainImage?.url ? [product.mainImage] : []),
    ...(Array.isArray(product.galleryImages)
      ? product.galleryImages.filter((img) => img?.url)
      : []),
  ];

  const validSpecs = (product.specifications || []).filter(
    (s) => s && s.label?.trim() && s.value?.trim()
  );

  return (
    <PageTransition>
      <SEOHead
        title={product.seoTitle || product.name}
        description={product.seoDescription || product.shortDescription}
        product
      />

      <section className="bg-cream pb-20 pt-32 lg:pt-36">
        <div className="editorial-container">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-forest/70 transition-colors hover:text-forest"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Catalogue
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Gallery */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[32px] border border-forest/10 bg-ivory shadow-soft">
                <div className="aspect-[4/3] w-full bg-cream-dark">
                  {activeImage?.url ? (
                    <img
                      src={getOptimizedImageUrl(activeImage.url, { width: 1000 })}
                      alt={activeImage.alt || product.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center text-forest/30">
                      <Leaf className="h-14 w-14 stroke-[1.1]" />
                      <span className="mt-2 text-xs uppercase tracking-[0.2em]">
                        {product.name}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {allImages.length > 1 && (
                <div className="mt-4 flex flex-wrap gap-3">
                  {allImages.map((img, idx) => (
                    <button
                      key={`${img.url}-${idx}`}
                      type="button"
                      onClick={() => setActiveImage(img)}
                      className={`h-20 w-20 overflow-hidden rounded-2xl border-2 transition-all ${
                        activeImage?.url === img.url
                          ? 'border-forest ring-2 ring-gold/40'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={getOptimizedImageUrl(img.url, { width: 200 })}
                        alt={img.alt || `${product.name} view ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex flex-col lg:col-span-6">
              {product.category?.name && (
                <Link
                  to={`/products?category=${encodeURIComponent(product.category.slug)}`}
                  className="eyebrow w-fit hover:text-forest"
                >
                  {product.category.name}
                </Link>
              )}

              <h1 className="mt-3 font-serif text-4xl font-medium leading-tight text-forest sm:text-5xl">
                {product.name}
              </h1>

              {product.shortDescription && (
                <p className="mt-4 text-base leading-relaxed text-bark/80">
                  {product.shortDescription}
                </p>
              )}

              {product.moq && (
                <div className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-gold/40 bg-ivory px-4 py-1.5 text-xs font-medium text-forest">
                  <span className="text-gold-dark">MOQ:</span>
                  <span>{product.moq}</span>
                </div>
              )}

              {/* Actions */}
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openBestPrice(product)}
                  className="btn-primary flex-1 sm:flex-none"
                >
                  Get Best Price
                </button>
                <button
                  type="button"
                  onClick={() => openCallback(product)}
                  className="btn-outline flex-1 sm:flex-none"
                >
                  <PhoneCall className="h-4 w-4" />
                  Request a Call
                </button>
                <CompanyWhatsApp
                  message={`Hello, I am interested in ${product.name}. Please share availability and pricing.`}
                  label="WhatsApp"
                  className="rounded-full border border-forest/20 bg-ivory px-5 py-3 text-sm font-medium text-forest hover:border-forest"
                />
              </div>

              <div className="mt-4">
                <CompanyPhone
                  className="text-xs font-medium text-bark/70 hover:text-forest"
                  iconClassName="h-3.5 w-3.5 text-gold-dark"
                />
              </div>

              {/* Full Description */}
              {product.fullDescription && (
                <div className="mt-10 border-t border-forest/10 pt-8">
                  <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                    Description
                  </h2>
                  <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-bark/75 sm:text-base">
                    {product.fullDescription}
                  </p>
                </div>
              )}

              {/* Dynamic Specifications */}
              {validSpecs.length > 0 && (
                <div className="mt-10 border-t border-forest/10 pt-8">
                  <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                    Specifications
                  </h2>
                  <dl className="mt-4 overflow-hidden rounded-2xl border border-forest/10 bg-ivory">
                    {validSpecs.map((spec, idx) => (
                      <div
                        key={`${spec.label}-${idx}`}
                        className={`grid grid-cols-5 gap-4 px-5 py-3.5 text-sm ${
                          idx > 0 ? 'border-t border-forest/10' : ''
                        }`}
                      >
                        <dt className="col-span-2 font-medium text-forest">{spec.label}</dt>
                        <dd className="col-span-3 text-bark/75">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="bg-ivory py-20">
          <div className="editorial-container">
            <h2 className="font-serif text-3xl font-medium text-forest sm:text-4xl">
              Related <span className="italic text-gold-dark">Botanicals</span>
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {related.slice(0, 3).map((item, idx) => (
                <ProductCard key={item._id} product={item} index={idx} />
              ))}
            </div>
          </div>
        </section>
      )}
    </PageTransition>
  );
}
