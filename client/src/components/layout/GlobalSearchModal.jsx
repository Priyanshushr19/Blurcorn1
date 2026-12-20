import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import Modal from '../common/Modal';
import { useEnquiryModal } from '../../context/EnquiryModalContext';
import { publicService } from '../../services/publicService';
import { getOptimizedImageUrl } from '../../utils/cloudinary';

export default function GlobalSearchModal() {
  const { searchOpen, closeSearch } = useEnquiryModal();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!searchOpen) {
      setQuery('');
      setResults([]);
      return;
    }

    if (!query.trim()) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await publicService.getProducts({ search: query.trim(), limit: 6 });
        setResults(res.data || []);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 260);

    return () => clearTimeout(timer);
  }, [query, searchOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    closeSearch();
    navigate(`/products?search=${encodeURIComponent(query.trim())}`);
  };

  return (
    <Modal
      open={searchOpen}
      onClose={closeSearch}
      title="Search Botanicals"
      subtitle="Explore herbs, seeds, dried roots, flowers, leaves, and powders."
      maxWidth="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-bark/45" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Try chamomile, ashwagandha, moringa..."
          autoFocus
          className="input-field py-3.5 pl-11 pr-24"
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-forest px-4 py-1.5 text-xs font-medium text-ivory hover:bg-forest-light"
        >
          Search
        </button>
      </form>

      <div className="mt-5 max-h-72 space-y-2 overflow-y-auto">
        {loading && <p className="py-4 text-center text-sm text-bark/60">Searching catalogue...</p>}

        {!loading && query.trim() && results.length === 0 && (
          <p className="py-6 text-center text-sm text-bark/60">
            No matching botanicals found for “{query}”.
          </p>
        )}

        {!loading &&
          results.map((product) => (
            <button
              key={product._id}
              type="button"
              onClick={() => {
                closeSearch();
                navigate(`/products/${product.slug}`);
              }}
              className="flex w-full items-center gap-4 rounded-2xl border border-transparent bg-ivory p-3 text-left transition-colors hover:border-forest/15"
            >
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-cream-dark">
                {product.mainImage?.url && (
                  <img
                    src={getOptimizedImageUrl(product.mainImage.url, { width: 120 })}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-serif text-lg font-medium text-forest">
                  {product.name}
                </p>
                <p className="truncate text-xs text-bark/60">
                  {product.category?.name || 'Botanical'}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-gold-dark" />
            </button>
          ))}
      </div>
    </Modal>
  );
}
