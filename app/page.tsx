import { CartProvider } from '@/components/CartContext';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { BestSellersSection } from '@/components/BestSellersSection';
import { FeaturesSection } from '@/components/FeaturesSection';
import { PromoSection } from '@/components/PromoSection';
import { MenuSection } from '@/components/MenuSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { LocationSection } from '@/components/LocationSection';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';

export default function Home() {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col relative">
        <Navbar />
        <main className="flex-grow">
          <HeroSection />
          <BestSellersSection />
          <FeaturesSection />
          <PromoSection />
          <MenuSection />
          <TestimonialsSection />
          <LocationSection />
        </main>
        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}
