import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import GlobalSearchModal from './GlobalSearchModal';
import BestPriceModal from '../enquiry/BestPriceModal';
import RequestCallModal from '../enquiry/RequestCallModal';

export default function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-cream text-bark">
      <Navbar />
      <main className="relative flex-1">
        <Outlet />
      </main>
      <Footer />
      <GlobalSearchModal />
      <BestPriceModal />
      <RequestCallModal />
    </div>
  );
}
