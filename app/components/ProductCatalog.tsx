'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PRODUCTS, Product, getFramePath } from '../lib/products';
import { useCart } from '../context/CartContext';
import styles from './ProductCatalog.module.css';

export default function ProductCatalog() {
  const { addItem, openCart } = useCart();
  const [selectedProductId, setSelectedProductId] = useState<string>('himalayan-apple');
  const [selectedSizeIndex, setSelectedSizeIndex] = useState<{ [key: string]: number }>({
    'classic-apple': 1,
    'green-apple': 1,
    'spiced-cider': 1,
    'himalayan-apple': 1,
  });
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({
    'classic-apple': 1,
    'green-apple': 1,
    'spiced-cider': 1,
    'himalayan-apple': 1,
  });
  const [detailModalProduct, setDetailModalProduct] = useState<Product | null>(null);
  const [addedAnimation, setAddedAnimation] = useState<string | null>(null);

  const selectedProduct = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[3];

  const handleSizeChange = (prodId: string, sizeIdx: number) => {
    setSelectedSizeIndex((prev) => ({ ...prev, [prodId]: sizeIdx }));
  };

  const handleQtyChange = (prodId: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [prodId]: Math.max(1, (prev[prodId] || 1) + delta),
    }));
  };

  const handleAddToCart = (product: Product) => {
    const sizeIdx = selectedSizeIndex[product.id] ?? 1;
    const sizeObj = product.sizes[sizeIdx];
    const qty = quantities[product.id] || 1;

    addItem({
      id: product.id,
      name: product.name,
      price: sizeObj.price,
      quantity: qty,
      size: sizeObj.label,
      image: getFramePath(180),
      color: product.color,
    });

    setAddedAnimation(product.id);
    setTimeout(() => {
      setAddedAnimation(null);
      openCart();
    }, 600);
  };

  return (
    <section className={styles.catalogSection} id="shop">
      <div className="container">
        {/* Catalog Header */}
        <div className={styles.catalogHeader}>
          <span className="section-eyebrow">The Real Apple Collection</span>
          <h2 className="section-title">
            Four Pure Expressions. <br />
            <span className={styles.highlightText}>Infinite Orchard Character.</span>
          </h2>
          <p className="section-subtitle">
            Crafted without compromise. Handpicked whole fruit, gentle cold extraction, and pure
            sensory clarity in every bottle and pack.
          </p>
        </div>

        {/* Product Selector Tabs */}
        <div className={styles.tabNav} role="tablist">
          {PRODUCTS.map((prod) => (
            <button
              key={prod.id}
              role="tab"
              aria-selected={selectedProductId === prod.id}
              className={`${styles.tabBtn} ${selectedProductId === prod.id ? styles.tabBtnActive : ''}`}
              onClick={() => setSelectedProductId(prod.id)}
            >
              {prod.featured && <span className={styles.tabFlagshipBadge}>FLAGSHIP</span>}
              <span className={styles.tabName}>{prod.shortName}</span>
            </button>
          ))}
        </div>

        {/* Hero Showcase for Selected Product */}
        <div className={styles.featureShowcase} id="collection">
          <div className={styles.showcaseVisual}>
            <div className={styles.bottleStage}>
              {/* Product preview frame from cinematic sequence or 3D Figurine */}
              <img
                src={
                  selectedProduct.id === 'alphonso-mango'
                    ? '/images/cream-mango-bottle.jpg'
                    : getFramePath(180)
                }
                alt={selectedProduct.name}
                className={styles.productBottleImg}
              />
              <div
                className={styles.glowBackdrop}
                style={{ background: `radial-gradient(circle, ${selectedProduct.colorLight}33 0%, transparent 70%)` }}
              />
            </div>
            <div className={styles.visualHud}>
              <span className={styles.badgeLabel}>ORIGIN: HIMACHAL VALLEY</span>
              <span className={styles.badgeLabel}>100% ASEPTIC PACKAGING</span>
            </div>
          </div>

          <div className={styles.showcaseInfo}>
            <div className={styles.productBadgeRow}>
              {selectedProduct.badges.map((b) => (
                <span key={b} className={styles.metaBadge}>
                  {b}
                </span>
              ))}
            </div>

            <h3 className={styles.productTitle}>{selectedProduct.name}</h3>
            <p className={styles.productTagline}>{selectedProduct.tagline}</p>
            <p className={styles.productDesc}>{selectedProduct.description}</p>

            {/* Sensory Taste Profile */}
            <div className={styles.tastingProfileBox}>
              <h4 className={styles.tastingHeader}>SENSORY TASTING PROFILE</h4>
              <div className={styles.profileBars}>
                <div className={styles.profileRow}>
                  <div className={styles.profileLabelRow}>
                    <span>CRISPNESS</span>
                    <span className={styles.profileScore}>{selectedProduct.profile.crispness}%</span>
                  </div>
                  <div className={styles.meterTrack}>
                    <motion.div
                      className={styles.meterFill}
                      style={{ background: '#E6A830' }}
                      initial={{ width: 0 }}
                      animate={{ width: `${selectedProduct.profile.crispness}%` }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                </div>

                <div className={styles.profileRow}>
                  <div className={styles.profileLabelRow}>
                    <span>SWEETNESS (NATURAL)</span>
                    <span className={styles.profileScore}>{selectedProduct.profile.sweetness}%</span>
                  </div>
                  <div className={styles.meterTrack}>
                    <motion.div
                      className={styles.meterFill}
                      style={{ background: '#C8860A' }}
                      initial={{ width: 0 }}
                      animate={{ width: `${selectedProduct.profile.sweetness}%` }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                </div>

                <div className={styles.profileRow}>
                  <div className={styles.profileLabelRow}>
                    <span>ACIDITY / TANG</span>
                    <span className={styles.profileScore}>{selectedProduct.profile.acidity}%</span>
                  </div>
                  <div className={styles.meterTrack}>
                    <motion.div
                      className={styles.meterFill}
                      style={{ background: '#4A8A42' }}
                      initial={{ width: 0 }}
                      animate={{ width: `${selectedProduct.profile.acidity}%` }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                </div>

                <div className={styles.profileRow}>
                  <div className={styles.profileLabelRow}>
                    <span>ORCHARD AROMA</span>
                    <span className={styles.profileScore}>{selectedProduct.profile.aroma}%</span>
                  </div>
                  <div className={styles.meterTrack}>
                    <motion.div
                      className={styles.meterFill}
                      style={{ background: '#8B1A1A' }}
                      initial={{ width: 0 }}
                      animate={{ width: `${selectedProduct.profile.aroma}%` }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Size & Pricing Configurator */}
            <div className={styles.configurator}>
              <div className={styles.sizeSection}>
                <span className={styles.configLabel}>CHOOSE PACK SIZE</span>
                <div className={styles.sizeOptions}>
                  {selectedProduct.sizes.map((size, idx) => (
                    <button
                      key={size.label}
                      className={`${styles.sizeBtn} ${(selectedSizeIndex[selectedProduct.id] ?? 1) === idx ? styles.sizeBtnActive : ''}`}
                      onClick={() => handleSizeChange(selectedProduct.id, idx)}
                    >
                      <span className={styles.sizeText}>{size.label}</span>
                      <span className={styles.sizePrice}>${size.price.toFixed(2)}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity and Add to Cart */}
              <div className={styles.buyRow}>
                <div className={styles.qtyControl}>
                  <button
                    onClick={() => handleQtyChange(selectedProduct.id, -1)}
                    className={styles.qtyBtn}
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span className={styles.qtyVal}>{quantities[selectedProduct.id] || 1}</span>
                  <button
                    onClick={() => handleQtyChange(selectedProduct.id, 1)}
                    className={styles.qtyBtn}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <button
                  className={`btn-primary ${styles.addToCartBtn}`}
                  onClick={() => handleAddToCart(selectedProduct)}
                  id={`add-to-cart-${selectedProduct.id}`}
                >
                  <span>
                    {addedAnimation === selectedProduct.id
                      ? 'Adding to Cart...'
                      : `Add to Cart • $${(
                          (selectedProduct.sizes[selectedSizeIndex[selectedProduct.id] ?? 1].price || selectedProduct.price) *
                          (quantities[selectedProduct.id] || 1)
                        ).toFixed(2)}`}
                  </span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <path d="M16 10a4 4 0 01-8 0" />
                  </svg>
                </button>

                <button
                  className={styles.detailLinkBtn}
                  onClick={() => setDetailModalProduct(selectedProduct)}
                >
                  View Details & Nutrition
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Product Grid Cards */}
        <div className={styles.gridSection}>
          <div className={styles.gridHeader}>
            <h3 className={styles.gridTitle}>Full Lineup Specs</h3>
            <span className={styles.gridSub}>Quick comparison & instant pack additions</span>
          </div>

          <div className={styles.productGrid}>
            {PRODUCTS.map((prod) => {
              const currentSize = prod.sizes[selectedSizeIndex[prod.id] ?? 1];
              return (
                <div
                  key={prod.id}
                  className={`${styles.gridCard} ${prod.featured ? styles.gridCardFeatured : ''}`}
                >
                  {prod.featured && <span className={styles.featuredCornerTag}>HERO PRODUCT</span>}
                  <div className={styles.cardImageStage}>
                    <img
                      src={
                        prod.id === 'alphonso-mango'
                          ? '/images/cream-mango-bottle.jpg'
                          : getFramePath(180)
                      }
                      alt={prod.name}
                      className={styles.cardImg}
                    />
                  </div>

                  <div className={styles.cardBody}>
                    <span className={styles.cardCategory}>
                      {prod.id === 'alphonso-mango' ? '100% RATNAGIRI MANGO 3D' : '100% REAL APPLE'}
                    </span>
                    <h4 className={styles.cardName}>{prod.name}</h4>
                    <p className={styles.cardTagline}>{prod.tagline}</p>

                    {/* Mini Sensory Bar */}
                    <div className={styles.miniSensory}>
                      <div className={styles.miniLabel}>
                        <span>Aroma: {prod.profile.aroma}%</span>
                        <span>Crisp: {prod.profile.crispness}%</span>
                      </div>
                      <div className={styles.miniTrack}>
                        <div
                          className={styles.miniFill}
                          style={{ width: `${prod.profile.crispness}%` }}
                        />
                      </div>
                    </div>

                    {/* Size Selector */}
                    <div className={styles.cardSizes}>
                      {prod.sizes.map((s, idx) => (
                        <button
                          key={s.label}
                          className={`${styles.miniSizeBtn} ${(selectedSizeIndex[prod.id] ?? 1) === idx ? styles.miniSizeActive : ''}`}
                          onClick={() => handleSizeChange(prod.id, idx)}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>

                    <div className={styles.cardFooter}>
                      <div className={styles.priceTag}>
                        <span className={styles.currency}>$</span>
                        <span className={styles.amount}>{currentSize.price.toFixed(2)}</span>
                      </div>
                      <button
                        className={styles.cardAddBtn}
                        onClick={() => handleAddToCart(prod)}
                        aria-label={`Add ${prod.name} to cart`}
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Product Detail Modal */}
        <AnimatePresence>
          {detailModalProduct && (
            <motion.div
              className={styles.modalOverlay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDetailModalProduct(null)}
              role="dialog"
              aria-modal="true"
            >
              <motion.div
                className={styles.modalContent}
                initial={{ scale: 0.95, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 30 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className={styles.modalCloseBtn}
                  onClick={() => setDetailModalProduct(null)}
                  aria-label="Close product details modal"
                >
                  ✕
                </button>

                <div className={styles.modalGrid}>
                  <div className={styles.modalVisual}>
                    <img
                      src={
                        detailModalProduct.id === 'alphonso-mango'
                          ? '/images/cream-mango-bottle.jpg'
                          : getFramePath(180)
                      }
                      alt={detailModalProduct.name}
                      className={styles.modalImg}
                    />
                    <div className={styles.modalNutritionCard}>
                      <h4>NUTRITIONAL INFORMATION</h4>
                      <p className={styles.servingText}>
                        Serving Size: {detailModalProduct.nutrition.serving} (Naturally occurring fruit sugars)
                      </p>
                      <div className={styles.nutriGrid}>
                        <div className={styles.nutriItem}>
                          <span className={styles.nutriVal}>{detailModalProduct.nutrition.calories}</span>
                          <span className={styles.nutriLbl}>Calories</span>
                        </div>
                        <div className={styles.nutriItem}>
                          <span className={styles.nutriVal}>{detailModalProduct.nutrition.totalSugars}</span>
                          <span className={styles.nutriLbl}>Natural Fruit Sugars</span>
                        </div>
                        <div className={styles.nutriItem}>
                          <span className={styles.nutriVal}>{detailModalProduct.nutrition.vitaminC}</span>
                          <span className={styles.nutriLbl}>Vitamin C (Natural)</span>
                        </div>
                        <div className={styles.nutriItem}>
                          <span className={styles.nutriVal}>{detailModalProduct.nutrition.sodium}</span>
                          <span className={styles.nutriLbl}>Sodium</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className={styles.modalDetails}>
                    <span className="section-eyebrow">{detailModalProduct.shortName}</span>
                    <h3 className={styles.modalTitle}>{detailModalProduct.name}</h3>
                    <p className={styles.modalTagline}>{detailModalProduct.tagline}</p>
                    <p className={styles.modalStory}>{detailModalProduct.story}</p>

                    <div className={styles.modalSection}>
                      <h4>INGREDIENTS LIST</h4>
                      <div className={styles.ingredientChips}>
                        {detailModalProduct.ingredients.map((ing) => (
                          <span key={ing} className={styles.ingredientChip}>
                            ✓ {ing}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className={styles.modalSection}>
                      <h4>BEST ENJOYED OCCASIONS</h4>
                      <ul className={styles.occasionList}>
                        {detailModalProduct.occasions.map((occ) => (
                          <li key={occ}>{occ}</li>
                        ))}
                      </ul>
                    </div>

                    <div className={styles.modalFooterActions}>
                      <button
                        className="btn-primary"
                        onClick={() => {
                          handleAddToCart(detailModalProduct);
                          setDetailModalProduct(null);
                        }}
                      >
                        <span>Add To Cart Now</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
