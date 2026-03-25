"use client";

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Timer, Gift } from 'lucide-react';

export function PromoSection() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 5,
    minutes: 45,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 bg-gold relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brown via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="bg-brown rounded-3xl p-8 md:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 border border-gold/20">
          
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-gold/20 text-gold px-3 py-1 rounded-full text-sm font-bold mb-4">
              <Gift className="w-4 h-4" />
              Limited Time Offer
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-cream mb-4">
              20% OFF Today Only + <br className="hidden md:block"/> Free Drink with every Mandhi
            </h2>
            <p className="text-cream/70">
              Don&apos;t miss out on our special weekend promo. Order now before stock runs out!
            </p>
          </div>

          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center gap-4 text-cream">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center text-2xl font-bold font-mono border border-white/20 backdrop-blur-sm">
                  {String(timeLeft.hours).padStart(2, '0')}
                </div>
                <span className="text-xs mt-2 opacity-70 uppercase tracking-wider">Hours</span>
              </div>
              <span className="text-2xl font-bold mb-6">:</span>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center text-2xl font-bold font-mono border border-white/20 backdrop-blur-sm">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </div>
                <span className="text-xs mt-2 opacity-70 uppercase tracking-wider">Mins</span>
              </div>
              <span className="text-2xl font-bold mb-6">:</span>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center text-2xl font-bold font-mono border border-white/20 backdrop-blur-sm">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </div>
                <span className="text-xs mt-2 opacity-70 uppercase tracking-wider">Secs</span>
              </div>
            </div>

            <a
              href="#menu"
              className="w-full sm:w-auto px-8 py-4 bg-gold hover:bg-gold-light text-brown font-bold rounded-full transition-transform transform hover:scale-105 text-center shadow-[0_0_20px_rgba(201,162,39,0.4)]"
            >
              Claim Offer Now
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
