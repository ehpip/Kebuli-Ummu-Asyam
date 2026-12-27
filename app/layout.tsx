import type { Metadata } from 'next';
import { Bricolage_Grotesque, Instrument_Sans } from 'next/font/google';
import './globals.css';

const instrument = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument' });
const bricolage = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage' });

export const metadata: Metadata = {
  title: 'Arabian Rice | Briyani, mandhi and kabuli',
  description:
    'Briyani, mandhi and kabuli rice with slow-cooked meat, made fresh every morning. Order for delivery within 10 km or takeaway.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${instrument.variable} ${bricolage.variable}`}>
      <body suppressHydrationWarning className="bg-rice font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
