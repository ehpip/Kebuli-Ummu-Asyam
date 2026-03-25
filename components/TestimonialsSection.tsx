"use client";

import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Ahmad R.',
    text: 'Best briyani I’ve ever had! The meat is so tender it falls off the bone, and the spices are perfectly balanced.',
    rating: 5,
    type: 'Delivery',
  },
  {
    id: 2,
    name: 'Sarah M.',
    text: 'Portions are HUGE and enak banget! Ordered the Lamb Mandhi for a family dinner and everyone loved it.',
    rating: 5,
    type: 'Takeaway',
  },
  {
    id: 3,
    name: 'Budi S.',
    text: 'Fast delivery, food arrived hot. The Kabuli rice has that authentic sweet and savory taste. Highly recommended.',
    rating: 5,
    type: 'Delivery',
  },
];

export function TestimonialsSection() {
  return (
    <section id="reviews" className="py-24 bg-cream bg-pattern relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-gold font-bold tracking-wider uppercase text-sm mb-3">Social Proof</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-brown mb-6">Loved by Thousands</h3>
          <div className="flex items-center justify-center gap-2 text-brown/70">
            <div className="flex text-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <span className="font-bold">4.8/5</span>
            <span>from 1000+ orders</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-gold/10 relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-gold/10" />
              <div className="flex text-gold mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-brown/80 italic mb-6 leading-relaxed">
                &quot;{review.text}&quot;
              </p>
              <div className="flex items-center justify-between mt-auto">
                <span className="font-bold text-brown">{review.name}</span>
                <span className="text-xs font-semibold text-gold bg-gold/10 px-2 py-1 rounded-md">
                  {review.type}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
