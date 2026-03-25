"use client";

import { motion } from 'motion/react';
import { Utensils, Clock, ShieldCheck, HeartPulse } from 'lucide-react';

const features = [
  {
    icon: Utensils,
    title: 'Authentic Spices',
    description: 'Imported directly from the Middle East to ensure the true, rich flavor in every bite.',
  },
  {
    icon: Clock,
    title: 'Freshly Cooked Daily',
    description: 'We never serve leftovers. Every batch of rice and meat is prepared fresh every morning.',
  },
  {
    icon: HeartPulse,
    title: 'Generous Portions',
    description: 'True Arabian hospitality means you never leave hungry. Our portions are meant to satisfy.',
  },
  {
    icon: ShieldCheck,
    title: '100% Halal & Premium',
    description: 'Strictly halal-certified ingredients and premium cuts of meat for the best quality.',
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 bg-brown text-cream relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-50" />
      <div className="absolute -left-20 -top-20 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-gold font-bold tracking-wider uppercase text-sm mb-3">Why Choose Us</h2>
          <h3 className="text-3xl md:text-4xl font-serif font-bold mb-6">The Arabian Rice Difference</h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center text-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              >
                <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mb-6 text-gold">
                  <Icon className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
                <p className="text-cream/70 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
