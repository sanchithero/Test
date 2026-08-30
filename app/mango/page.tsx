'use client';
import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
  Sparkles,
  ShieldCheck,
  Check,
  Droplets,
  ThermometerSnowflake,
  Zap,
  Award,
  PackageCheck,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import styles from './mango.module.css';

const PACK_SIZES = [
  {
    id: 'mango-300ml',
    label: '300ml Single Bottle',
    volume: '300ml',
    priceINR: 120,
    priceUSD: 4.99,
    tag: 'Popular',
    desc: 'Perfect daily dose of pure Alphonso nectar.',
  },
  {
    id: 'mango-1l',
    label: '1L Family Carafe',
    volume: '1000ml',
    priceINR: 360,
    priceUSD: 14.99,
    tag: 'Best Value',
    desc: 'Generous sharing pack for breakfast & dining tables.',
  },
  {
    id: 'mango-trio-pack',
    label: '3 × 300ml Tasting Pack',
    volume: '900ml',
    priceINR: 320,
    priceUSD: 12.99,
    tag: 'Save ₹40',
    desc: 'Trio bundle packed in insulated chilled wooden box.',
  },
];

export default function CreamMangoPage() {
  const { addItem, openCart, itemCount } = useCart();
  const [selectedPackIndex, setSelectedPackIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedNotice, setAddedNotice] = useState(false);

  const currentPack = PACK_SIZES[selectedPackIndex];

  const handleAddToCart = () => {
    addItem({
      id: `cream-mango-${currentPack.id}`,
      name: `Real Cream Mango — ${currentPack.label}`,
      price: currentPack.priceUSD,
      quantity: quantity,
      size: currentPack.volume,
      image: '/images/cream-mango-bottle.jpg',
      color: '#E67E22',
    });

    setAddedNotice(true);
    setTimeout(() => {
      setAddedNotice(false);
      openCart();
    }, 500);
  };

  return (
    <main className={styles.pageWrapper}>
      {/* Top Floating Navigation */}
      <header className={styles.subHeader}>
        <div className={styles.subHeaderInner}>
          <Link href="/" className={styles.backToAppleBtn}>
            <ArrowLeft size={16} />
            <span>← EXPLORE APPLE JUICE COLLECTION</span>
          </Link>

          <div className={styles.brandTitle}>
            <span className={styles.editionTag}>COLD-PRESSED HPP APEX</span>
            <span className={styles.mangoLogo}>REAL CREAM MANGO</span>
          </div>

          <button onClick={openCart} className={styles.cartBtn} aria-label="Open Bag">
            <ShoppingBag size={18} />
            {itemCount > 0 && <span className={styles.cartBadge}>{itemCount}</span>}
          </button>
        </div>
      </header>

      {/* Main Product Showcase Hero Section */}
      <section className={styles.heroSection}>
        <div className="container">
          <div className={styles.productMainGrid}>
            {/* Visual Stage */}
            <div className={styles.visualCol}>
              <div className={styles.bottleShowcaseCard}>
                <div className={styles.sunshineBadge}>
                  <Sparkles size={14} />
                  <span>PURE SUNSHINE IN A BOTTLE</span>
                </div>

                <div className={styles.bottleStage}>
                  <img
                    src="/images/cream-mango-bottle.jpg"
                    alt="Real Cream Mango Cold-Pressed Juice Bottle with Alphonso Slices"
                    className={styles.bottleImg}
                  />
                  <div className={styles.glowBackdrop} />
                </div>

                <div className={styles.specsFootnote}>
                  <span>RATNAGIRI SINGLE-ORCHARD • BATCH NO. RG-2026</span>
                </div>
              </div>

              {/* Cold Chain Guarantee Box */}
              <div className={styles.coldGuaranteeBox}>
                <div className={styles.guaranteeIcon}>
                  <ThermometerSnowflake size={24} color="#E67E22" />
                </div>
                <div className={styles.guaranteeInfo}>
                  <h4>4°C Chilled Delivery Guarantee</h4>
                  <p>
                    Shipped in thermal biopolymer insulation with zero-melt dry gel pads.
                    Guaranteed refrigerated crispness right to your doorstep.
                  </p>
                </div>
              </div>
            </div>

            {/* Product Copy & Buy Configurator */}
            <div className={styles.infoCol}>
              <div className="section-eyebrow">THE APEX OF TROPICAL HYDRATION</div>
              <h1 className={styles.productHeading}>Real Cream Mango</h1>
              <p className={styles.productTagline}>“Pure sunshine in a bottle.”</p>

              <div className={styles.priceStrip}>
                <div className={styles.priceWrapper}>
                  <span className={styles.currencySymbol}>₹</span>
                  <span className={styles.priceAmount}>{currentPack.priceINR * quantity}</span>
                </div>
                <span className={styles.priceDetail}>
                  (₹{currentPack.priceINR} / {currentPack.volume}) • Includes all taxes
                </span>
              </div>

              <p className={styles.productDesc}>
                Crafted from hand-selected, sun-ripened Ratnagiri Alphonso mangoes celebrated
                globally for their saffron-gold hue, voluptuous sweetness, and intoxicating floral aroma.
                Cold-pressed and treated with hyperbaric High Pressure Processing (HPP) to preserve every
                active enzyme, vitamin, and silky note of real pulp.
              </p>

              {/* 4 Feature Badges */}
              <div className={styles.featurePillsGrid}>
                <div className={styles.featurePill}>
                  <Zap size={16} color="#E67E22" />
                  <div>
                    <strong>Rich in Vitamin C</strong>
                    <span>100% daily recommended value</span>
                  </div>
                </div>
                <div className={styles.featurePill}>
                  <ShieldCheck size={16} color="#E67E22" />
                  <div>
                    <strong>No Preservatives</strong>
                    <span>0% chemical stabilizers or dyes</span>
                  </div>
                </div>
                <div className={styles.featurePill}>
                  <Droplets size={16} color="#E67E22" />
                  <div>
                    <strong>100% Real Fruit</strong>
                    <span>Zero reconstituted paste</span>
                  </div>
                </div>
                <div className={styles.featurePill}>
                  <Award size={16} color="#E67E22" />
                  <div>
                    <strong>HPP Cold Treated</strong>
                    <span>Raw enzyme integrity locked</span>
                  </div>
                </div>
              </div>

              {/* Pack Selector */}
              <div className={styles.packSelectorSection}>
                <span className={styles.packSectionLabel}>SELECT BOTTLE / PACK SIZE</span>
                <div className={styles.packOptionsGrid}>
                  {PACK_SIZES.map((pack, idx) => (
                    <button
                      key={pack.id}
                      className={`${styles.packOptionCard} ${selectedPackIndex === idx ? styles.packOptionActive : ''}`}
                      onClick={() => setSelectedPackIndex(idx)}
                    >
                      <span className={styles.packCardTag}>{pack.tag}</span>
                      <strong className={styles.packCardTitle}>{pack.label}</strong>
                      <span className={styles.packCardPrice}>₹{pack.priceINR}</span>
                      <span className={styles.packCardDesc}>{pack.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Buy Row */}
              <div className={styles.purchaseActionRow}>
                <div className={styles.quantityPicker}>
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span>{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <button
                  className={`btn-primary ${styles.addToCartBtn}`}
                  onClick={handleAddToCart}
                  id="buy-cream-mango-btn"
                >
                  <span>
                    {addedNotice
                      ? '✓ Added to Cellar Bag!'
                      : `Add to Cart • ₹${currentPack.priceINR * quantity}`}
                  </span>
                  <PackageCheck size={18} />
                </button>
              </div>

              {/* Processing Specs List */}
              <div className={styles.processingSpecsCard}>
                <h4>PROCESSING SPECIFICATIONS</h4>
                <div className={styles.specsList}>
                  <div className={styles.specCheckItem}>
                    <Check size={16} color="#27AE60" />
                    <span><strong>Cold Pressed:</strong> Hydraulic extraction under inert nitrogen shield.</span>
                  </div>
                  <div className={styles.specCheckItem}>
                    <Check size={16} color="#27AE60" />
                    <span><strong>Never Heated:</strong> No thermal boiling or pasteurization scorch.</span>
                  </div>
                  <div className={styles.specCheckItem}>
                    <Check size={16} color="#27AE60" />
                    <span><strong>HPP Treated:</strong> High isostatic pressure (87,000 PSI) for raw safety.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Stats Strip */}
      <section className={styles.statsSection}>
        <div className="container">
          <div className={styles.statsStrip}>
            <div className={styles.statBox}>
              <span className={styles.statVal}>0g</span>
              <span className={styles.statLbl}>Added Sugar</span>
              <span className={styles.statSub}>100% natural fruit sweetness</span>
            </div>
            <div className={styles.statBox}>
              <span className={styles.statVal}>0%</span>
              <span className={styles.statLbl}>Water Dilution</span>
              <span className={styles.statSub}>Undiluted fruit body</span>
            </div>
            <div className={styles.statBox}>
              <span className={styles.statVal}>100%</span>
              <span className={styles.statLbl}>Alphonso Pulp</span>
              <span className={styles.statSub}>Ratnagiri single-origin</span>
            </div>
            <div className={styles.statBox}>
              <span className={styles.statVal}>87k PSI</span>
              <span className={styles.statLbl}>HPP Cold Treated</span>
              <span className={styles.statSub}>Never boiled or heat damaged</span>
            </div>
          </div>
        </div>
      </section>

      {/* Story / Craft Section: Ratnagiri Terroir & HPP Technology */}
      <section className={styles.craftSection}>
        <div className="container">
          <div className={styles.craftHeader}>
            <span className="section-eyebrow">FROM TREE TO HYPERBARIC COLD-PRESS</span>
            <h2 className="section-title">The Science & Terroir of Cream Mango</h2>
            <p className="section-subtitle">
              How we capture the pure, fragrant vitality of ripe Ratnagiri Alphonso mangoes without a
              single degree of boiling heat.
            </p>
          </div>

          <div className={styles.craftGrid}>
            {/* Story 1: Ratnagiri Alphonso */}
            <div className={styles.craftCard}>
              <span className={styles.cardStep}>TERROIR 01</span>
              <h3>The Coastal Ratnagiri Soil</h3>
              <p>
                Grown on the sun-baked, iron-rich laterite plateaus of Maharashtra overlooking the
                Arabian Sea. The unique salinity of maritime breezes and intense equatorial sunshine
                trigger peak Brix concentrations, producing mangoes of legendary saffron intensity.
              </p>
              <ul className={styles.craftPoints}>
                <li>Tree-ripened on ancient grafted orchard stocks</li>
                <li>Hand-graded with zero chemical carbide ripening</li>
                <li>Harvested at sunrise during peak sugar density</li>
              </ul>
            </div>

            {/* Story 2: High Pressure Processing (HPP) */}
            <div className={styles.craftCard}>
              <span className={styles.cardStep}>TECHNOLOGY 02</span>
              <h3>High Pressure Processing (HPP)</h3>
              <p>
                Instead of using high-heat thermal pasteurization that ruins mango aroma and turns juice
                brown, our bottles are placed inside an isostatic chamber and subjected to 87,000 PSI of
                purified cold water pressure.
              </p>
              <ul className={styles.craftPoints}>
                <li>Deactivates microbes at molecular level with zero heat</li>
                <li>Preserves 100% of live enzymes, bioflavonoids, & Vitamin C</li>
                <li>Locks in that velvety, fresh-cut Alphonso bouquet for 45+ days</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner: Prompt User to Explore Apple Juice Flavor */}
      <section className={styles.bottomCtaBanner}>
        <div className="container">
          <div className={styles.ctaBannerCard}>
            <div className={styles.ctaContent}>
              <span className={styles.ctaEyebrow}>EXPAND YOUR COLD-PRESSED HORIZONS</span>
              <h2 className={styles.ctaTitle}>Experience the Crisp Himalayan Apple Collection</h2>
              <p className={styles.ctaSub}>
                Handpicked from 2,200m altitude high orchards in Himachal Pradesh.
                Explore our 4-expression Real Apple Juice lineup with 240 FPS scroll-driven cinematic animation.
              </p>
              <div className={styles.ctaActions}>
                <Link href="/" className="btn-primary" id="explore-apple-collection-btn">
                  <span>Explore Real Apple Collection</span>
                  <ArrowRight size={18} />
                </Link>
                <button onClick={openCart} className="btn-secondary">
                  <span>View Cellar Bag ({itemCount})</span>
                </button>
              </div>
            </div>

            <div className={styles.applePreviewBadge}>
              <div className={styles.appleBadgeInner}>
                <span className={styles.appleBadgeTag}>100% REAL APPLE</span>
                <h3>Himalayan Reserve</h3>
                <p>Crisp • Golden • 0 Preservatives</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
