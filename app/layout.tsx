import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from './context/CartContext';
import CartDrawer from './components/CartDrawer';
import Navbar from './components/Navbar';

export const metadata: Metadata = {
  title: 'Real Apple Juice — Pure Orchard Goodness & High-Altitude Reserve',
  description:
    'Experience the pinnacle of cold-pressed apple juice. 100% pure Himalayan apples, zero added preservatives, crafted from orchard to aseptic pack.',
  keywords: [
    'Real Apple Juice',
    'Real Fruit Power',
    'Cold-Pressed Apple Juice',
    'Himalayan Reserve Apple',
    'Pure Fruit Juice',
    'Orchard Apple Juice',
    'Luxury Beverage',
  ],
  authors: [{ name: 'Real Fruit Power' }],
  openGraph: {
    title: 'Real Apple Juice — Pure Orchard Goodness',
    description:
      'Hand-selected Himalayan apples, cold-pressed to preserve natural enzymes, aroma, and crisp harvest sweetness.',
    type: 'website',
    url: 'https://realfruitpower.com',
    siteName: 'Real Fruit Power',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Real Apple Juice — The Pure Fruit Experience',
    description: '100% Real Orchard Apple Juice. Zero Added Preservatives.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,900;1,400;1,600&family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Product',
              name: 'Real Reserve Himalayan Apple Juice',
              image: 'https://realfruitpower.com/frames/ezgif-frame-180.jpg',
              description:
                'Single-origin Himalayan apple juice crafted from fruit grown at elevations above 2,000 metres.',
              brand: {
                '@type': 'Brand',
                name: 'Real',
              },
              offers: {
                '@type': 'Offer',
                priceCurrency: 'USD',
                price: '8.99',
                availability: 'https://schema.org/InStock',
              },
            }),
          }}
        />
      </head>
      <body>
        <CartProvider>
          <div className="noise-overlay" aria-hidden="true" />
          <Navbar />
          <CartDrawer />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
