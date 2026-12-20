import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Leaf, SlidersHorizontal, X } from 'lucide-react';
import PageTransition from '../components/common/PageTransition';
import SEOHead from '../components/common/SEOHead';
import ProductCard from '../components/products/ProductCard';
import ProductSkeleton from '../components/common/ProductSkeleton';
import { publicService } from '../services/publicService';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('search') || '';

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchInput, setSearchInput] = useState(initialSearch);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [sort, setSort] = useState('featured');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  // Sync URL params when navigating directly from links/search
  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'all');
    const s = searchParams.get('search') || '';
    setSearchInput(s);
    setSearchQuery(s);
    setPage(1);
  }, [searchParams]);

  useEffect(() => {
    publicService
      .getCategories()
      .then((data) => setCategories(data || []))
      .catch(() => {});
  }, []);

  const fetchProducts = useCallback(
    async (targetPage = 1, append = false) => {
      if (append) setLoadingMore(true);
      else setLoading(true);

      try {
        const res = await publicService.getProducts({
          category: selectedCategory,
          search: searchQuery,
          sort,
          page: targetPage,
          limit: 9,
        });
        setProducts((prev) => (append ? [...prev, ...(res.data || [])] : res.data || []));
        setPagination(res.pagination || { total: 0, pages: 1 });
      } catch {
        if (!append) setProducts([]);
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [selectedCategory, searchQuery, sort]
  );

  useEffect(() => {
    fetchProducts(1, false);
  }, [fetchProducts]);

  const handleCategoryChange = (slug) => {
    setSelectedCategory(slug);
    setPage(1);
    const next = new URLSearchParams(searchParams);
    if (slug === 'all') next.delete('category');
    else next.set('category', slug);
    setSearchParams(next, { replace: true });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchInput.trim();
    setSearchQuery(trimmed);
    setPage(1);
    const next = new URLSearchParams(searchParams);
    if (!trimmed) next.delete('search');
    else next.set('search', trimmed);
    setSearchParams(next, { replace: true });
  };

  const handleClearSearch = () => {
    setSearchInput('');
    setSearchQuery('');
    const next = new URLSearchParams(searchParams);
    next.delete('search');
    setSearchParams(next, { replace: true });
  };

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchProducts(nextPage, true);
  };

  return (
    <PageTransition>
      <SEOHead
        title="Botanical Collection"
        description="Browse Bluecorn's curated catalogue of natural herbs, seeds, dried roots, flowers, leaves, and herbal powders."
      />

      <section className="bg-cream pb-12 pt-36 lg:pt-40">
        <div className="editorial-container">
          <span className="eyebrow">Our Catalogue</span>
          <div className="mt-3 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1 className="font-serif text-5xl font-medium text-forest sm:text-6xl">
                Botanical <span className="italic text-gold-dark">Collection</span>
              </h1>
              <p className="mt-3 max-w-xl text-base text-bark/70">
                Explore natural herbs, seeds, roots, flowers, leaves, and finely milled powders.
              </p>
            </div>

            {/* Search & Sort Controls */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <form onSubmit={handleSearchSubmit} className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-bark/45" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search botanicals..."
                  className="input-field w-full rounded-full py-2.5 pl-10 pr-9 sm:w-64"
                />
                {searchInput && (
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-bark/45 hover:text-forest"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </form>

              <div className="relative flex items-center">
                <SlidersHorizontal className="pointer-events-none absolute left-3.5 h-3.5 w-3.5 text-bark/50" />
                <select
                  value={sort}
                  onChange={(e) => {
                    setSort(e.target.value);
                    setPage(1);
                  }}
                  aria-label="Sort products"
                  className="input-field rounded-full py-2.5 pl-9 pr-8 text-xs font-medium"
                >
                  <option value="featured">Featured First</option>
                  <option value="newest">Newest Added</option>
                  <option value="name-asc">Name: A – Z</option>
                  <option value="name-desc">Name: Z – A</option>
                </select>
              </div>
            </div>
          </div>

          {/* Animated Category Filter Tabs */}
          <div className="mt-10 flex flex-wrap items-center gap-2.5 border-b border-forest/10 pb-6">
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className={`relative rounded-full px-5 py-2 text-xs font-medium tracking-wide transition-colors ${
                selectedCategory === 'all'
                  ? 'text-ivory'
                  : 'border border-forest/15 bg-ivory/70 text-bark/80 hover:border-forest/40 hover:text-forest'
              }`}
            >
              {selectedCategory === 'all' && (
                <motion.span
                  layoutId="category-pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-forest"
                />
              )}
              <span className="relative z-10">All Botanicals</span>
            </button>

            {categories.map((cat) => {
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat._id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.slug)}
                  className={`relative rounded-full px-5 py-2 text-xs font-medium tracking-wide transition-colors ${
                    active
                      ? 'text-ivory'
                      : 'border border-forest/15 bg-ivory/70 text-bark/80 hover:border-forest/40 hover:text-forest'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="category-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-forest"
                    />
                  )}
                  <span className="relative z-10">{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="min-h-[420px] bg-cream pb-24">
        <div className="editorial-container">
          {loading ? (
            <ProductSkeleton count={6} />
          ) : products.length === 0 ? (
            <div className="rounded-[32px] border border-forest/10 bg-ivory py-20 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage/25 text-forest">
                <Leaf className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-serif text-3xl font-medium text-forest">
                No botanicals found
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-bark/65">
                {searchQuery
                  ? `We could not find products matching “${searchQuery}”. Try another term or browse all categories.`
                  : 'Products added in the Admin Dashboard will appear here automatically.'}
              </p>
              {(searchQuery || selectedCategory !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput('');
                    setSearchQuery('');
                    setSelectedCategory('all');
                    setSearchParams({}, { replace: true });
                  }}
                  className="btn-outline mt-6"
                >
                  Reset Filters
                </button>
              )}
            </div>
          ) : (
            <>
              <motion.div
                key={`${selectedCategory}-${searchQuery}-${sort}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32 }}
                className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {products.map((product, idx) => (
                    <ProductCard key={product._id} product={product} index={idx} />
                  ))}
                </AnimatePresence>
              </motion.div>

              {page < pagination.pages && (
                <div className="mt-14 text-center">
                  <button
                    type="button"
                    onClick={handleLoadMore}
                    disabled={loadingMore}
                    className="btn-outline"
                  >
                    {loadingMore ? 'Loading more...' : 'Load More Botanicals'}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
