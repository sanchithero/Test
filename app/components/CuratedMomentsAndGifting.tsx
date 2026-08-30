'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { PRODUCTS, BUNDLES, getFramePath } from '../lib/products';
import { useCart } from '../context/CartContext';
import styles from './CuratedMomentsAndGifting.module.css';

const MOMENTS = [
  {
    productName: 'Real Classic Apple',
    time: '07:30 AM — MORNING AWAKENING',
    title: 'Sunrise Breakfast & Family Table',
    tagline: 'Pure, crisp orchard sweetness to illuminate your morning start.',
    pairing: 'Steel-cut oats with toasted pecans, sourdough brioche, farm cheeses.',
    ritual: 'Serve chilled in fluted glassware alongside morning harvest fruit.',
    accentColor: '#C8860A',
    imageIndex: 60,
  },
  {
    productName: 'Real Green Apple',
    time: '01:15 PM — MIDDAY ENERGIZER',
    title: 'Post-Workout Replenishment & Charcuterie',
    tagline: 'Electric Granny Smith bite providing cellular hydration and crisp acidity.',
    pairing: 'Aged sharp white cheddar, prosciutto crudo, salted walnuts.',
    ritual: 'Pour over hand-carved ice with a twist of fresh garden rosemary.',
    accentColor: '#4A8A42',
    imageIndex: 120,
  },
  {
    productName: 'Real Spiced Apple Cider',
    time: '08:00 PM — FIRESIDE TWILIGHT',
    title: 'Relaxing Evenings & Holiday Spreads',
    tagline: 'Aromatic warmth layered with cinnamon bark and delicate clove.',
    pairing: 'Roasted root vegetables, warm gingerbread, spiced poached pears.',
    ritual: 'Gently warm to 60°C in a copper pot, garnished with a whole cinnamon stick.',
    accentColor: '#8B2500',
    imageIndex: 180,
  },
  {
    productName: 'Real Reserve Himalayan Apple',
    time: 'ANYTIME — SACRED CELEBRATION',
    title: 'Daily Wellness Ritual & Craft Mocktails',
    tagline: 'The pinnacle of high-altitude terroir. Crisp, complex, and profound.',
    pairing: 'Dark chocolate (72% single origin), roasted figs, artisanal goat cheese.',
    ritual: 'Serve in crystal stemware with sparkling tonic and botanical bitters.',
    accentColor: '#F5D080',
    imageIndex: 220,
  },
];

export default function CuratedMomentsAndGifting() {
  const { addItem, openCart } = useCart();
  const [activeMoment, setActiveMoment] = useState(0);

  const handleAddBundle = (bundle: typeof BUNDLES[number]) => {
    addItem({
      id: bundle.id,
      name: bundle.name,
      price: bundle.price,
      quantity: 1,
      size: 'Curated Box',
      image: getFramePath(180),
      color: '#C8860A',
    });
    openCart();
  };

  return (
    <section className={styles.wrapperSection}>
      {/* MOMENTS SECTION */}
      <div className={styles.momentsContainer} id="story">
        <div className="container">
          <div className={styles.header}>
            <span className="section-eyebrow">Curated Moments & Pairings</span>
            <h2 className="section-title">
              Crafted for Life’s <br />
              <span className={styles.goldText}>Finest Rituals.</span>
            </h2>
            <p className="section-subtitle">
              Every blend in our collection has a designated culinary and sensory home.
              From brisk alpine sunrises to golden-hour gatherings.
            </p>
          </div>

          <div className={styles.momentsLayout}>
            {/* Left Nav Pills */}
            <div className={styles.momentNav}>
              {MOMENTS.map((m, idx) => (
                <button
                  key={m.productName}
                  className={`${styles.momentBtn} ${idx === activeMoment ? styles.momentBtnActive : ''}`}
                  onClick={() => setActiveMoment(idx)}
                >
                  <span className={styles.momentTime}>{m.time}</span>
                  <span className={styles.momentProdName}>{m.productName}</span>
                </button>
              ))}
            </div>

            {/* Right Card Detail */}
            <motion.div
              key={activeMoment}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className={styles.momentCard}
            >
              <div className={styles.momentCardBody}>
                <span className={styles.timeBadge}>{MOMENTS[activeMoment].time}</span>
                <h3 className={styles.momentTitle}>{MOMENTS[activeMoment].title}</h3>
                <p className={styles.momentTagline}>{MOMENTS[activeMoment].tagline}</p>

                <div className={styles.pairingDetails}>
                  <div className={styles.pairingBox}>
                    <span className={styles.pairingLabel}>RECOMMENDED PAIRING</span>
                    <p className={styles.pairingText}>{MOMENTS[activeMoment].pairing}</p>
                  </div>
                  <div className={styles.pairingBox}>
                    <span className={styles.pairingLabel}>SIGNATURE SERVING RITUAL</span>
                    <p className={styles.pairingText}>{MOMENTS[activeMoment].ritual}</p>
                  </div>
                </div>
              </div>

              <div className={styles.momentVisual}>
                <img
                  src={getFramePath(MOMENTS[activeMoment].imageIndex)}
                  alt={MOMENTS[activeMoment].title}
                  className={styles.momentImg}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* GIFTING & BUNDLES SECTION */}
      <div className={styles.giftingContainer} id="gifting">
        <div className="container">
          <div className={styles.header}>
            <span className="section-eyebrow">Luxury Gifting & Bundles</span>
            <h2 className="section-title">
              Curated Gift Sets. <br />
              <span className={styles.goldText}>Cold-Packed to Your Door.</span>
            </h2>
            <p className="section-subtitle">
              Shipped in temperature-controlled insulated wooden keepsake boxes with custom gold-foiled
              tasting notes and cold-pressed integrity guarantees.
            </p>
          </div>

          <div className={styles.bundleGrid}>
            {BUNDLES.map((b) => (
              <div key={b.id} className={styles.bundleCard}>
                <div className={styles.bundleHeader}>
                  <span className={styles.bundleTag}>{b.tag}</span>
                  <span className={styles.bundleSavings}>Save {b.savings}</span>
                </div>

                <div className={styles.bundleVisual}>
                  <img
                    src={
                      b.id === 'mango-reserve-box'
                        ? '/images/cream-mango-bottle.jpg'
                        : getFramePath(180)
                    }
                    alt={b.name}
                    className={styles.bundleImg}
                  />
                </div>

                <div className={styles.bundleBody}>
                  <h3 className={styles.bundleTitle}>{b.name}</h3>
                  <p className={styles.bundleDesc}>{b.description}</p>

                  <div className={styles.includedRow}>
                    <span className={styles.includedLbl}>INCLUDES:</span>
                    <div className={styles.includedTags}>
                      {b.items.map((prodId) => {
                        const p = PRODUCTS.find((x) => x.id === prodId);
                        return (
                          <span key={prodId} className={styles.miniTag}>
                            {p?.shortName || prodId}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  <div className={styles.bundleFooter}>
                    <div className={styles.bundlePrice}>
                      <span className={styles.priceSymbol}>$</span>
                      <span className={styles.priceNum}>{b.price.toFixed(2)}</span>
                    </div>

                    <button
                      className={`btn-primary ${styles.bundleAddBtn}`}
                      onClick={() => handleAddBundle(b)}
                      id={`add-bundle-${b.id}`}
                    >
                      <span>Add Gift Box</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Cold chain shipping trust badge banner */}
          <div className={styles.coldChainBanner}>
            <div className={styles.coldChainIcon}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C8860A" strokeWidth="2">
                <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07l14.14-14.14" />
              </svg>
            </div>
            <div className={styles.coldChainText}>
              <h4>CLIMATE-CONTROLLED COLD SHIPMENT GUARANTEE</h4>
              <p>
                All orders are dispatched in bio-insulated chill packs with food-grade dry-gel inserts.
                Guaranteed crisp cellar temperatures upon arrival or your order is replaced free.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
