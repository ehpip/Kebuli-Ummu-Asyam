"use client";

import { MapPin, Clock, Truck, Phone, Instagram, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-brown text-cream pt-20 pb-10 border-t-4 border-gold">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-brown font-serif font-bold text-xl">
                AR
              </div>
              <span className="font-serif font-bold text-2xl tracking-tight">
                Arabian Rice
              </span>
            </div>
            <p className="text-cream/70 leading-relaxed">
              Authentic Arabian cuisine cooked to perfection. Bringing the rich flavors of the Middle East to your doorstep.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-brown transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-brown transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-gold">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-cream/70 hover:text-gold transition-colors">Home</a></li>
              <li><a href="#menu" className="text-cream/70 hover:text-gold transition-colors">Full Menu</a></li>
              <li><a href="#best-sellers" className="text-cream/70 hover:text-gold transition-colors">Best Sellers</a></li>
              <li><a href="#reviews" className="text-cream/70 hover:text-gold transition-colors">Customer Reviews</a></li>
            </ul>
          </div>

          {/* Delivery Info */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-gold">Delivery & Location</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-cream/70">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span>123 Culinary Street, Food District, City 12345</span>
              </li>
              <li className="flex items-start gap-3 text-cream/70">
                <Truck className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span>Delivery Coverage: Up to 10km radius. Est. 30-45 mins.</span>
              </li>
              <li className="flex items-start gap-3 text-cream/70">
                <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span>Open Daily: 10:00 AM - 10:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Contact CTA */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-gold">Order Now</h4>
            <p className="text-cream/70 mb-6">
              Skip the queue and order directly via WhatsApp for the fastest service.
            </p>
            <a
              href="https://wa.me/1234567890"
              className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white py-3 px-6 rounded-xl font-bold transition-colors shadow-lg"
            >
              <Phone className="w-5 h-5" />
              Order via WhatsApp
            </a>
            <div className="mt-4 flex items-center gap-2 text-sm text-cream/50">
              <span>Accepted:</span>
              <span className="font-semibold">Cash, E-Wallet, QRIS</span>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 text-center text-cream/50 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Arabian Rice Kitchen. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gold">Privacy Policy</a>
            <a href="#" className="hover:text-gold">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
