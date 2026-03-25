"use client";

import { motion } from 'motion/react';
import Image from 'next/image';
import { useCart } from './CartContext';
import { Plus, Flame } from 'lucide-react';

const bestSellers = [
  {
    id: 'bs-1',
    name: 'Signature Chicken Briyani',
    description: 'Aromatic basmati rice cooked with tender chicken, infused with our secret blend of 15 spices.',
    price: 12.99,
    image: 'https://picsum.photos/seed/chicken-briyani/600/400',
    tags: ['Most Popular 🔥', 'Spicy'],
  },
  {
    id: 'bs-2',
    name: 'Premium Lamb Mandhi',
    description: 'Slow-roasted lamb shoulder served over smoky, perfectly spiced rice. A true Yemeni classic.',
    price: 18.99,
    image: 'https://picsum.photos/seed/lamb-mandhi/600/400',
    tags: ['Chef\'s Choice 👨‍🍳'],
  },
  {
    id: 'bs-3',
    name: 'Kabuli Rice Special',
    description: 'Fragrant rice topped with caramelized carrots, raisins, and succulent chunks of beef.',
    price: 15.99,
    image: 'https://picsum.photos/seed/kabuli-rice/600/400',
    tags: ['Sweet & Savory'],
  },
];

export function BestSellersSection() {
  const { addItem } = useCart();

  return (
    <section id="best-sellers" className="py-24 bg-cream bg-pattern">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-gold font-bold tracking-wider uppercase text-sm mb-3">Our Pride</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-brown mb-6">Best Sellers</h3>
          <p className="text-brown/70 text-lg">
            Discover the dishes that keep our customers coming back. Generous portions, authentic flavors, cooked fresh daily.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {bestSellers.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gold/10 group hover:shadow-xl transition-all"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {item.tags.map(tag => (
                    <span key={tag} className="bg-white/90 backdrop-blur-sm text-brown text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-xl font-serif font-bold text-brown pr-4">{item.name}</h4>
                  <span className="text-xl font-bold text-gold">${item.price}</span>
                </div>
                <p className="text-brown/70 text-sm mb-6 line-clamp-2">
                  {item.description}
                </p>
                
                <button
                  onClick={() => addItem({ ...item, quantity: 1 })}
                  className="w-full py-3 px-4 bg-brown hover:bg-brown-light text-cream rounded-xl font-bold flex items-center justify-center gap-2 transition-colors group/btn"
                >
                  <Plus className="w-5 h-5 group-hover/btn:rotate-90 transition-transform" />
                  Add to Order
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
