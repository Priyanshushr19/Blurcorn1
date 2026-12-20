import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutGrid,
  Package,
  FolderKanban,
  MessageSquare,
  FileText,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import { useAuth } from '../context/AuthContext';
import { useCompanySettings } from '../context/CompanySettingsContext';
import { useToast } from '../context/ToastContext';

import OverviewSection from '../admin/sections/OverviewSection';
import ProductsSection from '../admin/sections/ProductsSection';
import CategoriesSection from '../admin/sections/CategoriesSection';
import EnquiriesHubSection from '../admin/sections/EnquiriesHubSection';
import ContentSection from '../admin/sections/ContentSection';
import SettingsSection from '../admin/sections/SettingsSection';

const NAV_ITEMS = [
  { id: 'overview', label: 'Dashboard', icon: LayoutGrid },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'categories', label: 'Categories', icon: FolderKanban },
  { id: 'enquiries', label: 'Enquiries', icon: MessageSquare },
  { id: 'content', label: 'Website Content', icon: FileText },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('categories');
  const [enquirySubTab, setEnquirySubTab] = useState('price');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { admin, logout } = useAuth();
  const { settings } = useCompanySettings();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const brandName = settings.brandName || settings.companyName || 'Bluecorn';

  const handleNavigate = (tab) => {
    if (tab === 'callbacks') {
      setEnquirySubTab('callbacks');
      setActiveTab('enquiries');
    } else if (tab === 'contacts') {
      setEnquirySubTab('contacts');
      setActiveTab('enquiries');
    } else if (tab === 'enquiries') {
      setEnquirySubTab('price');
      setActiveTab('enquiries');
    } else {
      setActiveTab(tab);
    }
  };

  const handleLogout = async () => {
    await logout();
    showToast('Signed out successfully.');
    navigate('/admin/login', { replace: true });
  };

  const renderSection = () => {
    switch (activeTab) {
      case 'products':
        return <ProductsSection />;
      case 'categories':
        return <CategoriesSection />;
      case 'enquiries':
        return <EnquiriesHubSection initialSubTab={enquirySubTab} />;
      case 'content':
        return <ContentSection />;
      case 'settings':
        return <SettingsSection />;
      case 'overview':
      default:
        return <OverviewSection onNavigate={handleNavigate} />;
    }
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#0F2A1A] text-ivory">
      {/* Brand Header */}
      <div className="flex items-center gap-3 px-6 pb-6 pt-6">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ivory/20 bg-ivory/10 text-[#9AD4F5]">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 21c0-6 4-10 8-12-4-2-8-6-8-6s-4 4-8 6c4 2 8 6 8 12Z" />
            <path d="M12 9v12" />
          </svg>
        </div>
        <div className="min-w-0 leading-none">
          <p className="truncate font-serif text-xl font-medium tracking-wide text-ivory">
            {brandName}
          </p>
          <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-sage/75">
            Admin Console
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 py-4">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                setActiveTab(id);
                setSidebarOpen(false);
              }}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-[13.5px] font-medium transition-all duration-200 ${
                active
                  ? 'bg-[#E1F2A6] text-[#0F2A1A] shadow-sm'
                  : 'text-cream/75 hover:bg-ivory/5 hover:text-ivory'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="space-y-3 border-t border-ivory/10 px-6 py-5">
        <Link
          to="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between text-xs font-medium text-cream/75 transition-colors hover:text-[#E1F2A6]"
        >
          <span>View Public Website</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-cream/70 transition-colors hover:text-red-300"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#FAF8F2] text-bark">
      <SEOHead title={`${brandName} Management`} />

      {/* Desktop Sidebar */}
      <aside className="hidden w-[252px] shrink-0 lg:sticky lg:top-0 lg:block lg:h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#0F2A1A]/60 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-[252px] shadow-2xl">
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="absolute right-3 top-4 rounded-lg p-1.5 text-cream/70 hover:text-ivory"
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Management Header Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-forest/10 bg-ivory/95 px-5 py-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-forest/15 p-2 text-forest lg:hidden"
              aria-label="Open admin menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-forest/75">
              {brandName.toUpperCase()} MANAGEMENT
            </span>
          </div>

          <div className="truncate text-right text-xs text-bark/65">
            Signed in as{' '}
            <strong className="font-semibold text-forest">
              {admin?.email || 'admin@bluecorn.example'}
            </strong>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1200px] flex-1 p-5 sm:p-8 lg:p-10">
          {renderSection()}
        </main>
      </div>
    </div>
  );
}
