"use client";

import { useEffect, useRef } from 'react';
import { X, Plus, Minus } from 'lucide-react';
import { formatPrice, orderMessage, WHATSAPP_NUMBER, whatsappUrl } from '@/lib/contact';
import { useCart } from './CartContext';

const stepButton =
  'flex size-10 items-center justify-center rounded-lg transition-colors duration-150 hover:bg-rice-raised';

export function CartDrawer() {
  const { items, isCartOpen, setIsCartOpen, updateQuantity, removeItem, totalPrice } = useCart();
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (isCartOpen) dialog.current?.showModal();
    else dialog.current?.close();
  }, [isCartOpen]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="cart-title"
      onClose={() => setIsCartOpen(false)}
      onClick={(e) => e.target === e.currentTarget && setIsCartOpen(false)}
      className="cart fixed inset-y-0 left-auto right-0 m-0 h-dvh max-h-none w-full max-w-none bg-rice text-ink sm:w-[420px]"
    >
      <div className="flex h-full flex-col">
        <div className="rim-b flex h-16 shrink-0 items-center justify-between bg-saffron pl-6 pr-3">
          <h2 id="cart-title" className="font-display text-xl font-semibold">Your order</h2>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close order"
            className="flex size-11 items-center justify-center rounded-lg transition-colors duration-150 hover:bg-saffron-light"
          >
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex grow flex-col items-start justify-center gap-4 px-6">
            <p className="font-display text-2xl font-medium">Nothing here yet</p>
            <a
              href="#menu"
              onClick={() => setIsCartOpen(false)}
              className="inline-flex h-12 items-center rounded-lg bg-ink px-5 font-medium text-rice transition-colors duration-150 hover:bg-ink-raised"
            >
              Browse the menu
            </a>
          </div>
        ) : (
          <>
            <ul className="grow divide-y divide-ink/10 overflow-y-auto px-6">
              {items.map((item) => (
                <li key={item.id} className="py-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-lg font-medium">{item.name}</h3>
                    <span className="tabular-nums">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="-ml-3 flex items-center">
                      <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label={`One less ${item.name}`} className={stepButton}>
                        <Minus size={16} strokeWidth={1.5} />
                      </button>
                      <span className="w-8 text-center font-medium tabular-nums">{item.quantity}</span>
                      <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label={`One more ${item.name}`} className={stepButton}>
                        <Plus size={16} strokeWidth={1.5} />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="h-10 text-sm text-ink-soft underline-offset-4 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="shrink-0 border-t border-ink/15 p-6">
              <div className="flex items-baseline justify-between font-display text-2xl font-semibold">
                <span>Total</span>
                <span className="tabular-nums">{formatPrice(totalPrice)}</span>
              </div>
              <p className="mt-1 text-ink-soft">Delivery is not included. We confirm the fee on WhatsApp.</p>
              {WHATSAPP_NUMBER ? (
                <a
                  href={whatsappUrl(orderMessage(items))}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 flex h-12 items-center justify-center rounded-lg bg-ink font-medium text-rice transition-[background-color,transform] duration-150 hover:bg-ink-raised active:scale-[0.98]"
                >
                  Send order on WhatsApp
                </a>
              ) : (
                <p className="mt-6 flex h-12 items-center justify-center rounded-lg bg-rice-raised text-ink-soft">
                  [WhatsApp number]
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
