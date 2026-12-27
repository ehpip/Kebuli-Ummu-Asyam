"use client";

import Image from 'next/image';
import { formatPrice } from '@/lib/contact';
import { useCart } from './CartContext';

const bestSellers = [
  {
    id: 'bs-1',
    name: 'Signature Chicken Briyani',
    description: 'Aromatic basmati rice with tender chicken and our blend of 15 spices. The most ordered dish, and a spicy one.',
    price: 12.99,
    image: '/briyani.webp',
  },
  {
    id: 'bs-2',
    name: 'Premium Lamb Mandhi',
    description: 'Slow-roasted lamb shoulder over smoky spiced rice, a Yemeni classic. This is the one our chef picks.',
    price: 18.99,
    image: '/mandhi.webp',
  },
  {
    id: 'bs-3',
    name: 'Kabuli Rice Special',
    description: 'Fragrant rice with chunks of beef, caramelized carrots and raisins. Sweet and savory together.',
    price: 15.99,
    image: '/kabuli.webp',
  },
];

export function BestSellersSection() {
  const { addItem } = useCart();

  return (
    <section id="best-sellers" className="rim-t py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="max-w-2xl text-balance font-display text-4xl font-semibold leading-[1.08] tracking-[-0.01em] lg:text-[56px] lg:tracking-[-0.02em]">
          The three dishes people come back for
        </h2>

        <ul className="mt-12 grid gap-12 md:grid-cols-3 md:gap-8 lg:mt-16 lg:gap-12">
          {bestSellers.map(({ image, description, ...item }) => (
            <li key={item.id} className="flex flex-col">
              <Image src={image} alt="" width={720} height={720} sizes="(min-width: 768px) 33vw, 90vw" className="-mx-3 w-[calc(100%+24px)] max-w-none" />
              <h3 className="mt-6 font-display text-2xl font-semibold leading-tight">{item.name}</h3>
              <p className="mt-2 grow leading-6 text-ink-soft">{description}</p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-xl font-medium tabular-nums">{formatPrice(item.price)}</span>
                <button
                  type="button"
                  onClick={() => addItem({ ...item, quantity: 1 })}
                  aria-label={`Add ${item.name} to order`}
                  className="h-11 rounded-lg bg-ink px-5 font-medium text-rice transition-[background-color,transform] duration-150 hover:bg-ink-raised active:scale-[0.98]"
                >
                  Add to order
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
