'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { label: 'Shop', href: '#shop' },
  { label: 'Collection', href: '#collection' },
  { label: 'Process', href: '#process' },
  { label: 'Our Story', href: '#story' },
  { label: 'Gifting', href: '#gifting' },
];

export default function Navbar() {
  const { itemCount, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [prevCount, setPrevCount] = useState(0);
  const [badgeAnim, setBadgeAnim] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (itemCount > prevCount) {
      setBadgeAnim(true);
      setTimeout(() => setBadgeAnim(false), 500);
    }
    setPrevCount(itemCount);
  }, [itemCount, prevCount]);

  const handleNavClick = useCallback((href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`} role="navigation" aria-label="Main navigation">
        <div className={styles.inner}>
          {/* Logo */}
          <a href="#" className={styles.logo} aria-label="Real Juice - Home">
            <span className={styles.logoText}>Real</span>
            <span className={styles.logoSub}>Fruit Power</span>
          </a>

          {/* Desktop Links */}
          <ul className={styles.links} role="list">
            {NAV_LINKS.map(link => (
              <li key={link.href}>
                <button
                  className={styles.link}
                  onClick={() => handleNavClick(link.href)}
                  aria-label={`Navigate to ${link.label}`}
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li>
              <a
                href="/mango"
                className={styles.mangoNavLink}
                aria-label="Navigate to Real Cream Mango"
              >
                <span>🥭 Cream Mango</span>
                <span className={styles.newPill}>HPP COLD</span>
              </a>
            </li>
          </ul>

          {/* Actions */}
          <div className={styles.actions}>
            <button
              id="cart-button"
              className={styles.cartBtn}
              onClick={openCart}
              aria-label={`Shopping cart, ${itemCount} items`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              {itemCount > 0 && (
                <span className={`${styles.badge} ${badgeAnim ? styles.badgeAnim : ''}`} aria-live="polite">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              className={styles.menuBtn}
              onClick={() => setMenuOpen(m => !m)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <span className={`${styles.menuLine} ${menuOpen ? styles.menuLineOpen1 : ''}`} />
              <span className={`${styles.menuLine} ${menuOpen ? styles.menuLineOpen2 : ''}`} />
              <span className={`${styles.menuLine} ${menuOpen ? styles.menuLineOpen3 : ''}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className={styles.mobileMenu}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <ul role="list">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <button
                    className={styles.mobileLink}
                    onClick={() => handleNavClick(link.href)}
                  >
                    {link.label}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
