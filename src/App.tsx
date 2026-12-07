import React from 'react';
import { PavilionProvider, usePavilion } from './context/PavilionContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { StoryWaveSection } from './components/StoryWaveSection';
import { FeaturedCarousel } from './components/FeaturedCarousel';
import { MenuCatalog } from './components/MenuCatalog';
import { DailyMenuPage } from './components/DailyMenuPage';
import { ReviewsShowcase } from './components/ReviewsShowcase';
import { TableBookingSection } from './components/TableBookingSection';
import { OrderTrackerPage } from './components/OrderTrackerPage';
import { ProfileVaultPage } from './components/ProfileVaultPage';
import { CartDrawer } from './components/CartDrawer';
import { ChatSupportWidget } from './components/ChatSupportWidget';
import { MobileDockAndToasts } from './components/MobileDockAndToasts';
import { MenuQRModal } from './components/MenuQRModal';
import { Footer } from './components/Footer';

const PavilionShell: React.FC = () => {
  const { activePage, isQrModalOpen, setIsQrModalOpen } = usePavilion();

  return (
    <>
      <div className="min-h-screen flex flex-col bg-[#F4EFEA] text-[#3B140A] print:hidden">
        <Header />

        <main className="flex-1">
          {activePage === 'home' && (
            <>
              <HeroSection />
              <StoryWaveSection />
              <FeaturedCarousel />
              <MenuCatalog compact />
              <ReviewsShowcase showForm />
              <TableBookingSection />
            </>
          )}

          {activePage === 'menu' && <MenuCatalog />}
          {activePage === 'daily' && <DailyMenuPage />}
          {activePage === 'booking' && <TableBookingSection fullPage />}
          {activePage === 'track' && <OrderTrackerPage />}
          {activePage === 'reviews' && <ReviewsShowcase showForm />}
          {activePage === 'profile' && <ProfileVaultPage />}
        </main>

        <Footer />
        <CartDrawer />
        <ChatSupportWidget />
        <MobileDockAndToasts />
      </div>

      <MenuQRModal open={isQrModalOpen} onClose={() => setIsQrModalOpen(false)} />
    </>
  );
};

export default function App() {
  return (
    <PavilionProvider>
      <PavilionShell />
    </PavilionProvider>
  );
}
