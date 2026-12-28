import React from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { AdminView } from './components/AdminView';
import { BookingModal } from './components/BookingModal';
import { CartCheckoutDrawer } from './components/CartCheckoutDrawer';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { LocationView } from './components/LocationView';
import { MachinesView } from './components/MachinesView';
import { Navbar } from './components/Navbar';
import { ReviewsView } from './components/ReviewsView';
import { ServicesView } from './components/ServicesView';
import { TrackOrderView } from './components/TrackOrderView';
import { StoreProvider, useStore } from './context/StoreContext';
import { buildWhatsAppUrl } from './data/catalog';

const AppShell: React.FC = () => {
  const { view, toast } = useStore();

  return (
    <div className="min-h-screen flex flex-col bg-[#fafaf9] text-slate-900 overflow-x-clip">
      <Navbar />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {view === 'home' && <HomeView />}
            {view === 'services' && <ServicesView />}
            {view === 'machines' && <MachinesView />}
            {view === 'track' && <TrackOrderView />}
            {view === 'reviews' && <ReviewsView />}
            {view === 'location' && <LocationView />}
            {view === 'admin' && <AdminView />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      <BookingModal />
      <CartCheckoutDrawer />

      {/* Compact WhatsApp Floating Action Button */}
      <a
        href={buildWhatsAppUrl(
          'Assalam-o-Alaikum Al-Haram Printers! I would like to place an order or ask a rate.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp 0333-6509512"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-lg transition-transform hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className={`fixed bottom-5 left-5 z-50 px-4 py-2.5 rounded-lg text-sm font-medium shadow-lg ${
              toast.tone === 'error'
                ? 'bg-rose-700 text-white'
                : 'bg-slate-900 text-white'
            }`}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <AppShell />
      </StoreProvider>
    </MotionConfig>
  );
}
