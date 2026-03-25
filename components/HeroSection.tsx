"use client";

import { motion } from 'motion/react';
import Image from 'next/image';
import { Star, Clock, Flame } from 'lucide-react';

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-[100svh] flex items-center pt-20 pb-12 overflow-hidden bg-brown">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://picsum.photos/seed/briyani-hero/1920/1080"
          alt="Authentic Arabian Rice"
          fill
          className="object-cover opacity-40"
          priority
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brown via-brown/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-brown via-brown/60 to-transparent" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold/20 border border-gold/30 text-gold text-sm font-semibold mb-6 backdrop-blur-sm">
              <Flame className="w-4 h-4" />
              <span>Hot & Fresh Daily</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-cream leading-[1.1] mb-6 drop-shadow-lg">
              Authentic Arabian Rice, <br/>
              <span className="text-gold italic">Cooked to Perfection</span>
            </h1>
            
            <p className="text-lg md:text-xl text-cream/80 mb-8 max-w-lg leading-relaxed">
              Experience the true taste of the Middle East. Premium Briyani, Mandhi & Kabuli with rich spices and tender, fall-off-the-bone meat.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="#menu"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-brown bg-gold hover:bg-gold-light rounded-full transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(201,162,39,0.3)]"
              >
                Order Now
              </a>
              <a
                href="#best-sellers"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-cream border-2 border-cream/30 hover:bg-cream/10 rounded-full transition-all backdrop-blur-sm"
              >
                View Menu
              </a>
            </div>
            
            {/* Trust Badges */}
            <div className="flex items-center gap-6 text-cream/90">
              <div className="flex items-center gap-2">
                <div className="flex text-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <span className="font-bold text-lg">4.8</span>
                <span className="text-sm opacity-70">(2k+ Reviews)</span>
              </div>
              <div className="w-px h-8 bg-cream/20" />
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-gold" />
                <div className="flex flex-col">
                  <span className="font-bold leading-none">Fast Delivery</span>
                  <span className="text-xs opacity-70">30-45 mins</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Featured Image / Floating Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.2, type: "spring" }}
            className="hidden lg:block relative"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Decorative rings */}
              <div className="absolute inset-0 rounded-full border-2 border-gold/20 animate-[spin_20s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border border-gold/10 animate-[spin_15s_linear_infinite_reverse]" />
              
              {/* Main Image */}
              <div className="absolute inset-8 rounded-full overflow-hidden shadow-2xl shadow-black/50 border-4 border-brown-light">
                <Image
                  src="https://picsum.photos/seed/mandhi-plate/800/800"
                  alt="Premium Mandhi Rice Plate"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating Badge */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -bottom-6 -right-6 bg-cream p-4 rounded-2xl shadow-xl border border-gold/20 flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center text-2xl">
                  🔥
                </div>
                <div>
                  <p className="text-xs text-brown/60 font-bold uppercase tracking-wider">Customer Favorite</p>
                  <p className="text-brown font-serif font-bold text-lg">Lamb Mandhi</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
