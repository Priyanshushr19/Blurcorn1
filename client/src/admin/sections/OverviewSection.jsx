import { useEffect, useState } from 'react';
import { Package, CheckCircle2, MessageSquare, PhoneCall, Sparkles, Clock } from 'lucide-react';
import { adminService } from '../../services/adminService';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { formatDate } from '../../utils/validators';

export default function OverviewSection({ onNavigate }) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService
      .getStats()
      .then(setStats)
      .catch(() => setStats(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner label="Loading overview..." />;

  if (!stats) {
    return (
      <div className="rounded-2xl border border-forest/10 bg-ivory p-8 text-center text-sm text-bark/65">
        Unable to load dashboard statistics. Ensure the backend server and MongoDB are connected.
      </div>
    );
  }

  const cards = [
    { label: 'Total Products', value: stats.totalProducts, icon: Package, tab: 'products' },
    { label: 'Published Products', value: stats.publishedProducts, icon: CheckCircle2, tab: 'products' },
    { label: 'Total Enquiries', value: stats.totalEnquiries, icon: MessageSquare, tab: 'enquiries' },
    { label: 'New Enquiries', value: stats.newEnquiries, icon: Sparkles, tab: 'enquiries' },
    { label: 'Pending Callbacks', value: stats.pendingCallbacks, icon: PhoneCall, tab: 'callbacks' },
    { label: 'Resolved Enquiries', value: stats.resolvedEnquiries, icon: Clock, tab: 'enquiries' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-serif text-3xl font-medium text-forest">Dashboard Overview</h2>
        <p className="mt-1 text-sm text-bark/65">Live counts directly from your MongoDB database.</p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map(({ label, value, icon: Icon, tab }) => (
          <button
            key={label}
            type="button"
            onClick={() => onNavigate(tab)}
            className="flex items-center justify-between rounded-[24px] border border-forest/10 bg-ivory p-6 text-left transition-all hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-soft"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bark/55">
                {label}
              </p>
              <p className="mt-2 font-serif text-4xl font-semibold text-forest">{value}</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sage/25 text-forest">
              <Icon className="h-5 w-5" />
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Price Enquiries */}
        <div className="rounded-[26px] border border-forest/10 bg-ivory p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-serif text-2xl font-medium text-forest">Recent Price Enquiries</h3>
            <button
              type="button"
              onClick={() => onNavigate('enquiries')}
              className="text-xs font-medium text-gold-dark hover:text-forest"
            >
              View all
            </button>
          </div>
          {stats.recentEnquiries?.length ? (
            <div className="divide-y divide-forest/10">
              {stats.recentEnquiries.map((item) => (
                <div key={item._id} className="flex items-center justify-between gap-4 py-3 text-sm">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-forest">{item.productName}</p>
                    <p className="truncate text-xs text-bark/60">
                      {item.fullName} · {item.quantity} {item.unit}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="rounded-full bg-sage/25 px-2.5 py-0.5 text-[11px] font-medium text-forest">
                      {item.status}
                    </span>
                    <p className="mt-1 text-[10px] text-bark/50">{formatDate(item.createdAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-6 text-center text-sm text-bark/55">No enquiries yet.</p>
          )}
        </div>

        {/* Recent Callbacks */}
        <div className="rounded-[26px] border border-forest/10 bg-ivory p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-serif text-2xl font-medium text-forest">Recent Callbacks</h3>
            <button
              type="button"
              onClick={() => onNavigate('callbacks')}
              className="text-xs font-medium text-gold-dark hover:text-forest"
            >
              View all
            </button>
          </div>
          {stats.recentCallbacks?.length ? (
            <div className="divide-y divide-forest/10">
              {stats.recentCallbacks.map((item) => (
                <div key={item._id} className="flex items-center justify-between gap-4 py-3 text-sm">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-forest">{item.name}</p>
                    <p className="truncate text-xs text-bark/60">
                      {item.phone} · {item.productName}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="rounded-full bg-gold/20 px-2.5 py-0.5 text-[11px] font-medium text-forest-deep">
                      {item.status}
                    </span>
                    <p className="mt-1 text-[10px] text-bark/50">{formatDate(item.createdAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-6 text-center text-sm text-bark/55">No callback requests yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
