"use client";

import { MapPin, Clock, Truck, Phone } from 'lucide-react';

export function LocationSection() {
  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-gold font-bold tracking-wider uppercase text-sm mb-3">Visit Us or Order</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-brown mb-6">Location & Delivery</h3>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Map Placeholder */}
          <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-lg border border-gold/20 bg-cream flex items-center justify-center">
            {/* In a real app, this would be an iframe or Google Maps component */}
            <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/map-placeholder/800/600')] opacity-50 object-cover mix-blend-multiply" />
            <div className="relative z-10 bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-xl text-center max-w-xs border border-gold/30">
              <div className="w-12 h-12 bg-gold text-brown rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                <MapPin className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-brown text-lg mb-2">Arabian Rice Kitchen</h4>
              <p className="text-sm text-brown/70">123 Culinary Street, Food District, City 12345</p>
            </div>
          </div>

          {/* Info */}
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-cream rounded-full flex items-center justify-center text-gold shrink-0 border border-gold/20">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-xl text-brown mb-2">Delivery Coverage</h4>
                <p className="text-brown/70 leading-relaxed">
                  We deliver within a 10km radius of our kitchen to ensure your food arrives hot and fresh. Estimated delivery time is 30-45 minutes depending on traffic.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-cream rounded-full flex items-center justify-center text-gold shrink-0 border border-gold/20">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-xl text-brown mb-2">Opening Hours</h4>
                <p className="text-brown/70 leading-relaxed">
                  Monday - Sunday<br />
                  10:00 AM - 10:00 PM<br />
                  <span className="text-sm text-gold font-semibold mt-1 block">Last order at 9:30 PM</span>
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-cream rounded-full flex items-center justify-center text-gold shrink-0 border border-gold/20">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-xl text-brown mb-2">Contact Us</h4>
                <p className="text-brown/70 leading-relaxed mb-4">
                  Have a large order or catering inquiry? Give us a call or send a message.
                </p>
                <a
                  href="https://wa.me/1234567890"
                  className="inline-flex items-center gap-2 text-gold font-bold hover:text-gold-dark transition-colors"
                >
                  +1 (234) 567-890
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
