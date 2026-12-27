"use client";

import { useState } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useCart } from './CartContext';
import { Logo } from './Logo';

const navLinks = [
  { name: 'Best sellers', href: '#best-sellers' },
  { name: 'Menu', href: '#menu' },
  { name: 'Delivery', href: '#delivery' },
];

export function Navbar() {
  const { totalItems, setIsCartOpen } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const MenuIcon = isMenuOpen ? X : Menu;

  return (
    <header className="sticky top-0 z-40 bg-saffron">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <a href="#home" aria-label="Arabian Rice, back to top">
          <Logo />
        </a>

        <div className="flex items-center gap-2 md:gap-8">
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-[15px] underline-offset-4 hover:underline">
                {link.name}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="flex h-10 items-center gap-2 rounded-lg bg-ink px-4 text-[15px] font-medium text-rice transition-[background-color,transform] duration-150 hover:bg-ink-raised active:scale-[0.98]"
          >
            <ShoppingBag size={18} strokeWidth={1.5} aria-hidden="true" />
            Order
            {totalItems > 0 && (
              <span className="tabular-nums text-saffron" aria-label={`${totalItems} items`}>
                {totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={isMenuOpen}
            className="-mr-3 flex size-11 items-center justify-center rounded-lg md:hidden"
          >
            <MenuIcon size={18} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav className="absolute inset-x-0 top-full bg-saffron px-6 pb-6 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="flex h-14 items-center border-t border-ink/15 font-display text-xl font-medium"
            >
              {link.name}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
