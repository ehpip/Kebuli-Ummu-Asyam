"use client";

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { formatPrice } from '@/lib/contact';
import { useCart } from './CartContext';

const categories = ['Briyani', 'Mandhi', 'Kabuli', 'Extras'];

const menuItems = [
  { id: 'm-1', category: 'Briyani', name: 'Chicken Briyani', description: 'Classic spiced rice with tender chicken', price: 12.99 },
  { id: 'm-2', category: 'Briyani', name: 'Lamb Briyani', description: 'Rich, flavorful rice with slow-cooked lamb', price: 16.99 },
  { id: 'm-3', category: 'Mandhi', name: 'Chicken Mandhi', description: 'Smoky rice with half a roasted chicken', price: 13.99 },
  { id: 'm-4', category: 'Mandhi', name: 'Lamb Mandhi', description: 'Our signature smoky rice with tender lamb', price: 18.99 },
  { id: 'm-5', category: 'Kabuli', name: 'Beef Kabuli', description: 'Sweet and savory rice with carrots, raisins and beef', price: 15.99 },
  { id: 'm-6', category: 'Extras', name: 'Samosa, 3 pieces', description: 'Crispy pastry filled with spiced meat or vegetables', price: 4.99 },
  { id: 'm-7', category: 'Extras', name: 'Arabic Salad', description: 'Fresh cucumber, tomato and mint', price: 3.99 },
  { id: 'm-8', category: 'Extras', name: 'Mint Lemonade', description: 'Blended mint and lemon', price: 2.99 },
];

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { addItem } = useCart();
  const shown = activeCategory === 'All' ? categories : [activeCategory];

  return (
    <section id="menu" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.01em] lg:text-[56px] lg:tracking-[-0.02em]">
            The full menu
          </h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter the menu">
            {['All', ...categories].map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className="h-11 rounded-lg bg-rice-raised px-4 font-medium transition-colors duration-150 hover:bg-[#e8dcc0] aria-pressed:bg-ink aria-pressed:text-rice"
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 lg:mt-16">
          {shown.map((category) => (
            <div key={category} className="grid border-t border-ink/15 py-8 lg:grid-cols-[2fr_3fr] lg:gap-20">
              <h3 className="mb-4 font-display text-[32px] font-semibold leading-tight lg:mb-0 lg:text-[40px]">{category}</h3>
              <ul className="divide-y divide-ink/10">
                {menuItems
                  .filter((item) => item.category === category)
                  .map(({ id, name, price, description }) => (
                    <li key={id} className="flex items-center gap-4 py-4 first:pt-2">
                      <div className="grow">
                        <h4 className="text-xl font-medium leading-7">{name}</h4>
                        <p className="text-ink-soft">{description}</p>
                      </div>
                      <span className="text-lg tabular-nums">{formatPrice(price)}</span>
                      <button
                        type="button"
                        onClick={() => addItem({ id, name, price, quantity: 1 })}
                        aria-label={`Add ${name} to order`}
                        className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-saffron transition-[background-color,transform] duration-150 hover:bg-saffron-light active:scale-[0.98]"
                      >
                        <Plus size={18} strokeWidth={1.5} />
                      </button>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
