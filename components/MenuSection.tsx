"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import { useCart } from './CartContext';
import { Plus } from 'lucide-react';

const categories = ['All', 'Briyani', 'Mandhi', 'Kabuli', 'Extras'];

const menuItems = [
  {
    id: 'm-1',
    category: 'Briyani',
    name: 'Chicken Briyani',
    description: 'Classic spiced rice with tender chicken.',
    price: 12.99,
    image: 'https://picsum.photos/seed/menu-briyani-1/400/400',
  },
  {
    id: 'm-2',
    category: 'Briyani',
    name: 'Lamb Briyani',
    description: 'Rich, flavorful rice with slow-cooked lamb.',
    price: 16.99,
    image: 'https://picsum.photos/seed/menu-briyani-2/400/400',
  },
  {
    id: 'm-3',
    category: 'Mandhi',
    name: 'Chicken Mandhi',
    description: 'Smoky rice with roasted chicken half.',
    price: 13.99,
    image: 'https://picsum.photos/seed/menu-mandhi-1/400/400',
  },
  {
    id: 'm-4',
    category: 'Mandhi',
    name: 'Lamb Mandhi',
    description: 'Our signature smoky rice with tender lamb.',
    price: 18.99,
    image: 'https://picsum.photos/seed/menu-mandhi-2/400/400',
  },
  {
    id: 'm-5',
    category: 'Kabuli',
    name: 'Beef Kabuli',
    description: 'Sweet & savory rice with carrots, raisins, and beef.',
    price: 15.99,
    image: 'https://picsum.photos/seed/menu-kabuli-1/400/400',
  },
  {
    id: 'm-6',
    category: 'Extras',
    name: 'Samosa (3pcs)',
    description: 'Crispy pastry filled with spiced meat or veg.',
    price: 4.99,
    image: 'https://picsum.photos/seed/menu-samosa/400/400',
  },
  {
    id: 'm-7',
    category: 'Extras',
    name: 'Arabic Salad',
    description: 'Fresh cucumber, tomato, and mint salad.',
    price: 3.99,
    image: 'https://picsum.photos/seed/menu-salad/400/400',
  },
  {
    id: 'm-8',
    category: 'Extras',
    name: 'Mint Lemonade',
    description: 'Refreshing blended mint and lemon drink.',
    price: 2.99,
    image: 'https://picsum.photos/seed/menu-drink/400/400',
  },
];

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { addItem } = useCart();

  const filteredItems = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-gold font-bold tracking-wider uppercase text-sm mb-3">Full Menu</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-brown mb-8">Explore Our Dishes</h3>
          
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full font-semibold transition-all ${
                  activeCategory === category 
                    ? 'bg-brown text-cream shadow-md' 
                    : 'bg-cream text-brown hover:bg-gold/20'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                key={item.id}
                className="bg-cream rounded-2xl overflow-hidden border border-gold/10 group flex flex-col"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-brown text-lg leading-tight pr-2">{item.name}</h4>
                    <span className="font-bold text-gold">${item.price}</span>
                  </div>
                  <p className="text-brown/60 text-sm mb-4 flex-1">{item.description}</p>
                  <button
                    onClick={() => addItem({ ...item, quantity: 1 })}
                    className="w-full py-2.5 bg-white border border-gold/30 hover:border-gold hover:bg-gold/10 text-brown rounded-xl font-bold flex items-center justify-center gap-2 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    Add
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
