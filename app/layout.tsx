import type {Metadata} from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'Authentic Arabian Rice | Briyani, Mandhi & Kabuli',
  description: 'Authentic Arabian Rice, Cooked to Perfection. Briyani, Mandhi & Kabuli with rich spices and tender meat. Order delivery or takeaway now.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <body suppressHydrationWarning className="bg-cream text-brown font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
