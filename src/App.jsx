import { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { MobileMenu } from './components/layout/MobileMenu';
import { Footer } from './components/layout/Footer';
import { SearchOverlay } from './components/ui/SearchOverlay';
import { BagDrawer } from './components/ui/BagDrawer';
import { AccountModal } from './components/ui/AccountModal';
import { InfoModal } from './components/ui/InfoModal';
import { HomePage } from './pages/HomePage';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchOpen, setSearchOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [infoModal, setInfoModal] = useState(null);

  const handleSelectCategory = (slug, options = { scroll: true }) => {
    setSelectedCategory(slug);
    if (options.scroll) {
      const target = document.getElementById('explore');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-ivory text-ink">
      <Navbar
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenBag={() => setBagOpen(true)}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        bagCount={0}
      />

      <HomePage
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
      />

      <Footer onOpenInfo={(type) => setInfoModal(type)} />

      {/* Interactive overlays & drawers */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onSelectCategory={handleSelectCategory}
      />
      <SearchOverlay
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectCategory={handleSelectCategory}
      />
      <BagDrawer isOpen={bagOpen} onClose={() => setBagOpen(false)} />
      <AccountModal isOpen={accountOpen} onClose={() => setAccountOpen(false)} />
      <InfoModal type={infoModal} onClose={() => setInfoModal(null)} />
    </div>
  );
}
