import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductCard from '../products/ProductCard';
import ProductSkeleton from '../common/ProductSkeleton';

export default function FeaturedProducts({ products = [], loading = false }) {
  if (!loading && products.length === 0) return null;

  return (
    <section className="bg-ivory py-24 lg:py-28">
      <div className="editorial-container">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow">Signature Selection</span>
            <h2 className="mt-3 font-serif text-4xl font-medium text-forest sm:text-5xl">
              Featured <span className="italic text-gold-dark">Botanicals</span>
            </h2>
          </div>
          <Link to="/products" className="btn-outline group">
            <span>Browse All Products</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12">
          {loading ? (
            <ProductSkeleton count={3} />
          ) : (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product, idx) => (
                <ProductCard key={product._id} product={product} index={idx} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
