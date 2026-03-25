"use client";

import { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Phone } from 'lucide-react';
import { useCart } from './CartContext';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';

export function Navbar() {
  const { totalItems, setIsCartOpen } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Best Sellers', href: '#best-sellers' },
    { name: 'Menu', href: '#menu' },
    { name: 'Reviews', href: '#reviews' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? 'bg-brown/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="#home" className="flex items-center gap-2 z-50">
            <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-brown font-serif font-bold text-xl shadow-lg shadow-gold/20">
              AR
            </div>
            <span className={`font-serif font-bold text-xl tracking-tight transition-colors ${isScrolled ? 'text-cream' : 'text-cream drop-shadow-md'}`}>
              Arabian Rice
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium hover:text-gold transition-colors ${isScrolled ? 'text-cream/90' : 'text-cream drop-shadow-sm'}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4 z-50">
            <button
              onClick={() => setIsCartOpen(true)}
              className={`relative p-2 rounded-full transition-colors ${isScrolled ? 'text-cream hover:bg-white/10' : 'text-cream hover:bg-black/20 bg-black/10 backdrop-blur-sm'}`}
              aria-label="Open cart"
            >
              <ShoppingBag className="w-6 h-6" />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-gold text-brown text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm"
                >
                  {totalItems}
                </motion.span>
              )}
            </button>

            <a
              href="#menu"
              className="hidden md:flex items-center gap-2 bg-gold hover:bg-gold-dark text-brown px-5 py-2.5 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg shadow-gold/20"
            >
              Order Now
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden p-2 rounded-full transition-colors ${isScrolled ? 'text-cream hover:bg-white/10' : 'text-cream hover:bg-black/20 bg-black/10 backdrop-blur-sm'}`}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-brown pt-24 px-6 pb-6 flex flex-col"
          >
            <nav className="flex flex-col gap-6 text-center mt-10">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-serif text-cream hover:text-gold transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            <div className="mt-auto space-y-4">
              <a
                href="#menu"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-gold text-brown py-4 rounded-full font-bold text-lg"
              >
                Order Now
              </a>
              <a
                href="https://wa.me/1234567890"
                className="w-full flex items-center justify-center gap-2 border border-gold text-gold py-4 rounded-full font-bold text-lg"
              >
                <Phone className="w-5 h-5" />
                Call Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Mobile Order Button (Bottom) */}
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm z-30">
        <a
          href="#menu"
          className="w-full flex items-center justify-center gap-2 bg-gold text-brown py-4 rounded-full font-bold text-lg shadow-[0_10px_40px_rgba(201,162,39,0.4)] border-2 border-gold-light"
        >
          Order Now
        </a>
      </div>
    </>
  );
}
