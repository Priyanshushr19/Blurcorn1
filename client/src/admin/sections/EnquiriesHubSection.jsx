import { useState, useEffect } from 'react';
import EnquiriesSection from './EnquiriesSection';
import CallbacksSection from './CallbacksSection';
import ContactEnquiriesSection from './ContactEnquiriesSection';

const SUB_TABS = [
  { id: 'price', label: 'Price Enquiries' },
  { id: 'callbacks', label: 'Callback Requests' },
  { id: 'contacts', label: 'Contact Enquiries' },
];

export default function EnquiriesHubSection({ initialSubTab = 'price' }) {
  const [subTab, setSubTab] = useState(initialSubTab);

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 rounded-2xl border border-forest/10 bg-ivory p-1.5 w-fit">
        {SUB_TABS.map((tab) => {
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                active
                  ? 'bg-[#0F2A1A] text-[#E1F2A6] shadow-sm'
                  : 'text-bark/70 hover:bg-forest/5 hover:text-forest'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {subTab === 'price' && <EnquiriesSection />}
      {subTab === 'callbacks' && <CallbacksSection />}
      {subTab === 'contacts' && <ContactEnquiriesSection />}
    </div>
  );
}
