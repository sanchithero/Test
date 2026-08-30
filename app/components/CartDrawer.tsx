'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import styles from './CartDrawer.module.css';

const FREE_SHIPPING_THRESHOLD = 50;

export default function CartDrawer() {
  const { state, closeCart, updateQty, removeItem, total, itemCount, clearCart } = useCart();
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'shipping' | 'payment' | 'success'>('cart');

  // Checkout form state
  const [formData, setFormData] = useState({
    name: 'Eleanor Vance',
    email: 'eleanor.vance@luxurycraft.com',
    phone: '+1 (555) 349-8201',
    address: '742 Evergreen Orchard Way',
    city: 'Aspen',
    state: 'CO',
    zip: '81611',
    shippingMethod: 'cold-express',
    paymentMethod: 'card',
    cardNumber: '•••• •••• •••• 4242',
    cardExp: '12/28',
    cardCvc: '888',
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  if (!state.isOpen) return null;

  const shippingCost = total >= FREE_SHIPPING_THRESHOLD ? 0 : formData.shippingMethod === 'cold-express' ? 9.99 : 5.99;
  const grandTotal = total + (total > 0 ? shippingCost : 0);
  const progressToFree = Math.min(100, Math.round((total / FREE_SHIPPING_THRESHOLD) * 100));
  const amountToFree = Math.max(0, FREE_SHIPPING_THRESHOLD - total);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePlaceOrder = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      const fakeOrder = 'REAL-' + Math.floor(100000 + Math.random() * 900000);
      setOrderNumber(fakeOrder);
      setCheckoutStep('success');
      clearCart();
    }, 1200);
  };

  const handleClose = () => {
    closeCart();
    // Reset back to cart view on close
    setTimeout(() => setCheckoutStep('cart'), 400);
  };

  return (
    <AnimatePresence>
      <div className={styles.overlay} onClick={handleClose}>
        <motion.div
          className={styles.drawer}
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Cart & Checkout"
        >
          {/* Header */}
          <div className={styles.drawerHeader}>
            <div className={styles.headerTitleGroup}>
              <span className={styles.brandTag}>REAL JUICE FLAGSHIP</span>
              <h2 className={styles.drawerTitle}>
                {checkoutStep === 'cart' && `Your Cellar Bag (${itemCount})`}
                {checkoutStep === 'shipping' && 'Delivery Address'}
                {checkoutStep === 'payment' && 'Review & Payment'}
                {checkoutStep === 'success' && 'Order Confirmed'}
              </h2>
            </div>
            <button className={styles.closeBtn} onClick={handleClose} aria-label="Close Cart">
              ✕
            </button>
          </div>

          {/* VIEW 1: CART ITEMS */}
          {checkoutStep === 'cart' && (
            <div className={styles.cartBody}>
              {/* Cold Shipping Progress */}
              <div className={styles.shippingBarBox}>
                <div className={styles.shippingBarLabels}>
                  <span>
                    {total >= FREE_SHIPPING_THRESHOLD
                      ? '✓ FREE Climate-Controlled Shipping Unlocked'
                      : `Add $${amountToFree.toFixed(2)} more for FREE Cold-Chain Express`}
                  </span>
                  <span>{progressToFree}%</span>
                </div>
                <div className={styles.shippingTrack}>
                  <div
                    className={styles.shippingFill}
                    style={{ width: `${progressToFree}%` }}
                  />
                </div>
              </div>

              {state.items.length === 0 ? (
                <div className={styles.emptyCart}>
                  <div className={styles.emptyIcon}>
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <path d="M16 10a4 4 0 01-8 0" />
                    </svg>
                  </div>
                  <h3>Your Bag is Empty</h3>
                  <p>Discover our single-origin Himalayan harvest and reserve blends.</p>
                  <button className="btn-primary" onClick={handleClose}>
                    <span>Explore Products</span>
                  </button>
                </div>
              ) : (
                <div className={styles.itemList}>
                  {state.items.map((item) => (
                    <div key={`${item.id}-${item.size}`} className={styles.cartItem}>
                      <div className={styles.itemThumb}>
                        <img src={item.image} alt={item.name} />
                      </div>
                      <div className={styles.itemDetails}>
                        <div className={styles.itemHeader}>
                          <h4 className={styles.itemName}>{item.name}</h4>
                          <button
                            className={styles.removeBtn}
                            onClick={() => removeItem(`${item.id}-${item.size}`)}
                            aria-label={`Remove ${item.name}`}
                          >
                            ✕
                          </button>
                        </div>
                        <span className={styles.itemSize}>Size: {item.size}</span>
                        <div className={styles.itemControlsRow}>
                          <div className={styles.miniQty}>
                            <button onClick={() => updateQty(item.id, item.quantity - 1)}>-</button>
                            <span>{item.quantity}</span>
                            <button onClick={() => updateQty(item.id, item.quantity + 1)}>+</button>
                          </div>
                          <span className={styles.itemPrice}>
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Footer Summary */}
              {state.items.length > 0 && (
                <div className={styles.drawerFooter}>
                  <div className={styles.summaryRow}>
                    <span>Subtotal</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>Estimated Cold Shipping</span>
                    <span>{shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}</span>
                  </div>
                  <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                    <span>Estimated Total</span>
                    <span>${grandTotal.toFixed(2)}</span>
                  </div>

                  <button
                    className={`btn-primary ${styles.checkoutBtn}`}
                    onClick={() => setCheckoutStep('shipping')}
                    id="proceed-to-checkout"
                  >
                    <span>Proceed to Cold-Pack Checkout • ${grandTotal.toFixed(2)}</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* VIEW 2: SHIPPING DETAILS */}
          {checkoutStep === 'shipping' && (
            <div className={styles.checkoutFormView}>
              <div className={styles.formSection}>
                <h3 className={styles.formTitle}>Contact Information</h3>
                <div className={styles.inputGroup}>
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className={styles.inputRow}>
                  <div className={styles.inputGroup}>
                    <label>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className={styles.inputGroup}>
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className={styles.formSection}>
                <h3 className={styles.formTitle}>Delivery Destination</h3>
                <div className={styles.inputGroup}>
                  <label>Street Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className={styles.inputRow}>
                  <div className={styles.inputGroup}>
                    <label>City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className={styles.inputGroup}>
                    <label>State / Region</label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className={styles.inputGroup}>
                    <label>Postal Code</label>
                    <input
                      type="text"
                      name="zip"
                      value={formData.zip}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className={styles.formSection}>
                <h3 className={styles.formTitle}>Shipping Method</h3>
                <div className={styles.radioOptions}>
                  <label
                    className={`${styles.radioCard} ${formData.shippingMethod === 'cold-express' ? styles.radioSelected : ''}`}
                  >
                    <input
                      type="radio"
                      name="shippingMethod"
                      value="cold-express"
                      checked={formData.shippingMethod === 'cold-express'}
                      onChange={handleInputChange}
                    />
                    <div>
                      <strong>Climate-Controlled Cold Express (1-2 Days)</strong>
                      <p>Packed with organic dry gel inserts at 4°C</p>
                    </div>
                    <span className={styles.methodPrice}>
                      {total >= FREE_SHIPPING_THRESHOLD ? 'FREE' : '$9.99'}
                    </span>
                  </label>

                  <label
                    className={`${styles.radioCard} ${formData.shippingMethod === 'standard' ? styles.radioSelected : ''}`}
                  >
                    <input
                      type="radio"
                      name="shippingMethod"
                      value="standard"
                      checked={formData.shippingMethod === 'standard'}
                      onChange={handleInputChange}
                    />
                    <div>
                      <strong>Standard Eco-Insulated Ground (3-4 Days)</strong>
                      <p>FSC certified insulated recycled carton</p>
                    </div>
                    <span className={styles.methodPrice}>
                      {total >= FREE_SHIPPING_THRESHOLD ? 'FREE' : '$5.99'}
                    </span>
                  </label>
                </div>
              </div>

              <div className={styles.formFooterNav}>
                <button
                  className="btn-secondary"
                  onClick={() => setCheckoutStep('cart')}
                >
                  ← Back to Bag
                </button>
                <button
                  className="btn-primary"
                  onClick={() => setCheckoutStep('payment')}
                >
                  <span>Continue to Payment →</span>
                </button>
              </div>
            </div>
          )}

          {/* VIEW 3: PAYMENT & REVIEW */}
          {checkoutStep === 'payment' && (
            <div className={styles.checkoutFormView}>
              <div className={styles.orderRecapBox}>
                <h4 className={styles.recapTitle}>SHIP TO:</h4>
                <p className={styles.recapText}>
                  {formData.name} • {formData.address}, {formData.city}, {formData.state} {formData.zip}
                </p>
                <p className={styles.recapMethod}>
                  Method: {formData.shippingMethod === 'cold-express' ? 'Cold Express' : 'Standard Insulated'}
                </p>
              </div>

              <div className={styles.formSection}>
                <h3 className={styles.formTitle}>Payment Method</h3>
                <div className={styles.paymentSelector}>
                  <button
                    type="button"
                    className={`${styles.payTab} ${formData.paymentMethod === 'card' ? styles.payTabActive : ''}`}
                    onClick={() => setFormData((p) => ({ ...p, paymentMethod: 'card' }))}
                  >
                    Credit / Debit Card
                  </button>
                  <button
                    type="button"
                    className={`${styles.payTab} ${formData.paymentMethod === 'apple' ? styles.payTabActive : ''}`}
                    onClick={() => setFormData((p) => ({ ...p, paymentMethod: 'apple' }))}
                  >
                     Apple Pay
                  </button>
                </div>

                {formData.paymentMethod === 'card' && (
                  <div className={styles.cardFields}>
                    <div className={styles.inputGroup}>
                      <label>Card Number</label>
                      <input
                        type="text"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className={styles.inputRow}>
                      <div className={styles.inputGroup}>
                        <label>Expiration</label>
                        <input
                          type="text"
                          name="cardExp"
                          value={formData.cardExp}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className={styles.inputGroup}>
                        <label>CVC Security Code</label>
                        <input
                          type="text"
                          name="cardCvc"
                          value={formData.cardCvc}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {formData.paymentMethod === 'apple' && (
                  <div className={styles.applePayNotice}>
                    <p>Apple Pay will prompt authentication upon placing the order.</p>
                  </div>
                )}
              </div>

              <div className={styles.orderSummaryFinal}>
                <div className={styles.summaryRow}>
                  <span>Item Subtotal ({itemCount} items)</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Cold Shipping</span>
                  <span>{shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}</span>
                </div>
                <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                  <span>Grand Total</span>
                  <span>${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              <div className={styles.formFooterNav}>
                <button
                  className="btn-secondary"
                  onClick={() => setCheckoutStep('shipping')}
                  disabled={isProcessing}
                >
                  ← Edit Shipping
                </button>
                <button
                  className="btn-primary"
                  onClick={handlePlaceOrder}
                  disabled={isProcessing}
                  id="place-order-btn"
                >
                  <span>
                    {isProcessing ? 'Securing Cold Pack...' : `Place Order • $${grandTotal.toFixed(2)}`}
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* VIEW 4: SUCCESS CONFIRMATION */}
          {checkoutStep === 'success' && (
            <div className={styles.successView}>
              <div className={styles.successIconBox}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#4A8A42" strokeWidth="2.5">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </div>
              <span className={styles.successEyebrow}>HARVEST SECURED</span>
              <h3 className={styles.successTitle}>Thank You, {formData.name.split(' ')[0]}!</h3>
              <p className={styles.successSubtitle}>
                Your order <strong className={styles.orderIdText}>{orderNumber}</strong> has been received
                and queued for cold extraction and insulated packing.
              </p>

              <div className={styles.trackingCard}>
                <div className={styles.trackStep}>
                  <div className={styles.trackDotActive} />
                  <span>Harvest Order Received</span>
                </div>
                <div className={styles.trackLine} />
                <div className={styles.trackStep}>
                  <div className={styles.trackDot} />
                  <span>Cold-Chain Packing (4°C)</span>
                </div>
                <div className={styles.trackLine} />
                <div className={styles.trackStep}>
                  <div className={styles.trackDot} />
                  <span>Dispatched with Temperature Sensor</span>
                </div>
              </div>

              <p className={styles.emailNotice}>
                Confirmation and live temperature tracking sent to <u>{formData.email}</u>.
              </p>

              <button className="btn-primary" onClick={handleClose}>
                <span>Continue Exploring Real Juice</span>
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
