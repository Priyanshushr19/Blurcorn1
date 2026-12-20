import { useState, useEffect, useCallback } from 'react';
import { Phone, Search, Loader2 } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { useToast } from '../../context/ToastContext';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { formatDate } from '../../utils/validators';

const STATUSES = ['New', 'Contacted', 'In Progress', 'Resolved'];

export default function CallbacksSection() {
  const { showToast } = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [savingId, setSavingId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await adminService.getCallbacks({ status: statusFilter, search });
      setItems(data || []);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search, showToast]);

  useEffect(() => {
    load();
  }, [load]);

  const handleUpdate = async (id, patch) => {
    setSavingId(id);
    try {
      const updated = await adminService.updateCallback(id, patch);
      setItems((prev) => prev.map((it) => (it._id === id ? updated : it)));
      showToast('Callback request updated.');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl font-medium text-forest">Callback Requests</h2>
          <p className="mt-1 text-sm text-bark/65">
            Customer callback schedules and preferred consultation times.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-bark/45" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, phone..."
              className="input-field py-2 pl-9 text-xs sm:w-52"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input-field w-auto py-2 text-xs"
          >
            <option value="all">All Statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading callbacks..." />
      ) : items.length === 0 ? (
        <div className="rounded-[24px] border border-forest/10 bg-ivory p-12 text-center text-sm text-bark/65">
          No callback requests found.
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item._id} className="rounded-[22px] border border-forest/10 bg-ivory p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-forest">{item.name}</h3>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-bark/75">
                    <a
                      href={`tel:${item.phone}`}
                      className="inline-flex items-center gap-1 font-medium text-forest hover:underline"
                    >
                      <Phone className="h-3 w-3" />
                      {item.phone}
                    </a>
                    <span>· Product: {item.productName || 'General'}</span>
                    <span className="rounded-full bg-gold/20 px-2.5 py-0.5 font-medium text-forest-deep">
                      {item.preferredTime}
                    </span>
                  </div>
                  {item.message && (
                    <p className="mt-2 rounded-xl bg-cream px-3 py-2 text-xs text-bark/80">
                      {item.message}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-bark/50">{formatDate(item.createdAt)}</span>
                  <select
                    value={item.status}
                    disabled={savingId === item._id}
                    onChange={(e) => handleUpdate(item._id, { status: e.target.value })}
                    className="input-field w-auto py-1.5 text-xs font-medium"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  {savingId === item._id && <Loader2 className="h-3.5 w-3.5 animate-spin text-forest" />}
                </div>
              </div>
              <input
                type="text"
                defaultValue={item.internalNotes || ''}
                placeholder="Add internal note..."
                onBlur={(e) => {
                  if (e.target.value !== (item.internalNotes || '')) {
                    handleUpdate(item._id, { internalNotes: e.target.value });
                  }
                }}
                className="input-field mt-3 py-1.5 text-xs"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
