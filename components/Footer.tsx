import { WHATSAPP_NUMBER, whatsappUrl } from '@/lib/contact';
import { Logo } from './Logo';

const links = [
  { name: 'Best sellers', href: '#best-sellers' },
  { name: 'Menu', href: '#menu' },
  { name: 'Delivery', href: '#delivery' },
];

export function Footer() {
  return (
    <footer className="rim-t bg-ink text-rice">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-16">
        <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs leading-6 text-rice/70">Briyani, mandhi and kabuli, cooked fresh every morning</p>
          </div>
          <div>
            <h2 className="mb-3 font-medium">On this page</h2>
            <ul>
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="inline-block py-1 text-rice/70 transition-colors duration-150 hover:text-rice">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-3 font-medium">Order on WhatsApp</h2>
            <p className="py-1 text-rice/70">
              {WHATSAPP_NUMBER ? (
                <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="transition-colors duration-150 hover:text-rice">
                  +{WHATSAPP_NUMBER}
                </a>
              ) : (
                '[WhatsApp number]'
              )}
            </p>
            <p className="py-1 text-rice/70">Pay by cash, e-wallet or QRIS</p>
          </div>
        </div>
        <p className="mt-16 border-t border-rice/15 pt-6 text-sm text-rice/60">
          &copy; {new Date().getFullYear()} Arabian Rice Kitchen
        </p>
      </div>
    </footer>
  );
}
