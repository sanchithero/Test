'use client';
import { useCallback } from 'react';
import HeroCanvas from './components/HeroCanvas';
import StoryCraft from './components/StoryCraft';
import ProductCatalog from './components/ProductCatalog';
import CuratedMomentsAndGifting from './components/CuratedMomentsAndGifting';
import BrandHeritageAndFooter from './components/BrandHeritageAndFooter';

export default function HomePage() {
  const handleScrollToShop = useCallback(() => {
    const el = document.getElementById('shop');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleScrollToCraft = useCallback(() => {
    const el = document.getElementById('process');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <main style={{ minHeight: '100vh', background: '#111111', color: '#FDF6E8' }}>
      {/* 1. Cinematic Hero with Scroll-Driven 240-Frame Canvas */}
      <HeroCanvas
        onShopClick={handleScrollToShop}
        onExploreClick={handleScrollToCraft}
      />

      {/* 2. From Orchard to Pack Craft Story */}
      <StoryCraft />

      {/* 3. 4-Product Catalog & Interactive Sensory Tasting Profile */}
      <ProductCatalog />

      {/* 4. Curated Moments, Pairings & Luxury Gifting Bundles */}
      <CuratedMomentsAndGifting />

      {/* 5. Brand Heritage Manifesto & Luxury Footer */}
      <BrandHeritageAndFooter />
    </main>
  );
}
