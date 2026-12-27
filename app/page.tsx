import { CartProvider } from '@/components/CartContext';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { BestSellersSection } from '@/components/BestSellersSection';
import { FeaturesSection } from '@/components/FeaturesSection';
import { PromoSection } from '@/components/PromoSection';
import { MenuSection } from '@/components/MenuSection';
import { LocationSection } from '@/components/LocationSection';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';

export default function Home() {
  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="grow">
          <HeroSection />
          <BestSellersSection />
          <FeaturesSection />
          <PromoSection />
          <MenuSection />
          <LocationSection />
        </main>
        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}
