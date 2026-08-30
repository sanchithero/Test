'use client';
import { useState } from 'react';
import styles from './BrandHeritageAndFooter.module.css';

export default function BrandHeritageAndFooter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <>
      {/* BRAND HERITAGE / MANIFESTO SECTION */}
      <section className={styles.heritageSection}>
        <div className="container">
          <div className={styles.manifestoBox}>
            <span className="section-eyebrow" style={{ justifyContent: 'center' }}>
              OUR MANIFESTO & PHILOSOPHY
            </span>
            <h2 className={styles.manifestoTitle}>
              “We do not manufacture fruit flavour. <br />
              <span className={styles.goldText}>We harvest genuine orchard soul.”</span>
            </h2>
            <p className={styles.manifestoBody}>
              In an industry diluted by synthetic concentrates and artificial syrups, Real remains
              resolutely committed to the honest truth of whole apples. Sourced from high-altitude
              terroirs where crisp mountain air and mineral soils converge, each drop reflects centuries
              of patient orchard stewardship and modern cold-press precision.
            </p>

            <div className={styles.statGrid}>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>2,200M</span>
                <span className={styles.statLabel}>Peak Himalayan Elevation</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>100%</span>
                <span className={styles.statLabel}>Whole Fruit Pressed</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>0g</span>
                <span className={styles.statLabel}>Added Preservatives</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>4°C</span>
                <span className={styles.statLabel}>Cold-Chain Protected</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerGrid}>
            {/* Column 1: Brand */}
            <div className={styles.colBrand}>
              <div className={styles.footerLogo}>
                <span className={styles.logoReal}>Real</span>
                <span className={styles.logoSub}>Fruit Power</span>
              </div>
              <p className={styles.footerBrandDesc}>
                The pinnacle of premium fruit hydration. Single-origin Himalayan apples and classic
                orchard blends, cold-pressed with uncompromising reverence for nature.
              </p>
              <div className={styles.certBadges}>
                <span className={styles.certPill}>FSC® Certified Board</span>
                <span className={styles.certPill}>100% Recyclable</span>
                <span className={styles.certPill}>Aseptic Shield</span>
              </div>
            </div>

            {/* Column 2: Shop Lineup */}
            <div className={styles.footerCol}>
              <h4 className={styles.colTitle}>The Collection</h4>
              <ul className={styles.footerList}>
                <li><a href="#collection">Real Classic Apple</a></li>
                <li><a href="#collection">Real Green Apple</a></li>
                <li><a href="#collection">Real Spiced Apple Cider</a></li>
                <li><a href="#collection">Real Reserve Himalayan (Hero)</a></li>
                <li><a href="#gifting">Curated Gift Bundles</a></li>
                <li><a href="#gifting">Corporate Tasting Boxes</a></li>
              </ul>
            </div>

            {/* Column 3: Craft & Story */}
            <div className={styles.footerCol}>
              <h4 className={styles.colTitle}>Orchard & Craft</h4>
              <ul className={styles.footerList}>
                <li><a href="#process">From Orchard to Pack Flow</a></li>
                <li><a href="#process">Cold Extraction Science</a></li>
                <li><a href="#process">Himalayan Terroir Map</a></li>
                <li><a href="#story">Sensory Tasting Rituals</a></li>
                <li><a href="#story">Chef & Mixology Pairings</a></li>
                <li><a href="#">Sustainability & Farmers</a></li>
              </ul>
            </div>

            {/* Column 4: Newsletter */}
            <div className={styles.colNewsletter}>
              <h4 className={styles.colTitle}>Stay Fresh with Real</h4>
              <p className={styles.newsletterSub}>
                Receive early access to limited single-orchard harvest releases and seasonal tasting invitations.
              </p>

              {subscribed ? (
                <div className={styles.subscribedMsg}>
                  ✓ Welcome to the Real Harvest Circle. We have reserved your cellar notes.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className={styles.newsForm}>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    aria-label="Email for newsletter subscription"
                  />
                  <button type="submit" className="btn-primary">
                    <span>Join</span>
                  </button>
                </form>
              )}

              <div className={styles.socialRow}>
                <a href="#" className={styles.socialLink} aria-label="Instagram">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a href="#" className={styles.socialLink} aria-label="Twitter">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                  </svg>
                </a>
                <a href="#" className={styles.socialLink} aria-label="YouTube">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <p className={styles.copyText}>
              © {new Date().getFullYear()} Real Fruit Power • Dabur Real Apple Juice Collection. All rights reserved.
            </p>
            <div className={styles.legalLinks}>
              <a href="#">Privacy Policy</a>
              <span>•</span>
              <a href="#">Terms of Pure Service</a>
              <span>•</span>
              <a href="#">Cold-Chain Warranty</a>
              <span>•</span>
              <a href="#">Nutritional Transparency</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
