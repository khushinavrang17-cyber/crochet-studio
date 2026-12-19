import { useCart } from './CartContext';
import { useEffect, useRef } from 'react';
import { buildCartWhatsAppUrl } from "../utils/whatsappOrder";

export default function CartDrawer() {
  const { 
    isCartOpen, 
    setIsCartOpen, 
    cartItems, 
    updateQuantity, 
    removeFromCart, 
    clearCart,
    getSubtotal, 
    getShipping, 
    getTotal, 
    getCartCount,
    copyOrderSummary,
    orderConfirmation,
    setOrderConfirmation
  } = useCart();

  const drawerRef = useRef(null);
  const focusRef = useRef(null);

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
      focusRef.current?.focus();
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isCartOpen) {
        setIsCartOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  const subtotal = getSubtotal();
  const shipping = getShipping();
  const total = getTotal();
  const count = getCartCount();

  const handleWhatsAppCheckout = () => {
    const items = cartItems.map(item => ({
      name: item.name,
      qty: item.quantity,
      price: item.price
    }));
    const url = buildCartWhatsAppUrl({ items, total, customer: {} });
    window.open(url, '_blank');
  };

  return (
    <>
      <div 
        className="cart-overlay" 
        onClick={() => setIsCartOpen(false)}
        aria-hidden="true"
      />
      <aside 
        className="cart-drawer" 
        ref={drawerRef}
        role="dialog" 
        aria-modal="true" 
        aria-label="Shopping cart"
      >
        <div className="cart-header">
          <h2>Your Cart (<span id="cart-item-count">{count}</span>)</h2>
          <button 
            className="close-btn" 
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
            ref={focusRef}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="cart-content">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              <p>Your cart is empty</p>
              <span>Add some cozy crochet items!</span>
            </div>
          ) : (
            <ul className="cart-items" role="list">
              {cartItems.map(item => (
                <li key={item.id} className="cart-item">
                  <div className="cart-item-image">
                    <ProductMiniIllustration illustration={item.illustration} />
                  </div>
                  <div className="cart-item-details">
                    <h4 className="cart-item-name">{item.name}</h4>
                    <p className="cart-item-price">₹{item.price.toLocaleString()} each</p>
                    <div className="cart-item-controls">
                      <button
                        className="qty-btn"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        disabled={item.quantity <= 1}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <path d="M5 12h14" />
                        </svg>
                      </button>
                      <span className="qty-value">{item.quantity}</span>
                      <button
                        className="qty-btn"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className="cart-item-total">
                    <span className="item-total-price">₹{(item.price * item.quantity).toLocaleString()}</span>
                    <button
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Remove ${item.name} from cart`}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-summary">
              <div className="summary-row">
                <span>Subtotal ({count} items)</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'FREE' : `₹${shipping.toLocaleString()}`}</span>
              </div>
              {shipping > 0 && (
                <p className="shipping-notice">
                  Add ₹{(2000 - subtotal).toLocaleString()} more for free shipping!
                </p>
              )}
              <div className="summary-row total">
                <span>Total</span>
                <span>₹{total.toLocaleString()}</span>
              </div>
            </div>
            
            <div className="cart-actions">
              <button 
                className="btn btn-secondary btn-block"
                onClick={copyOrderSummary}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                Copy Order Summary
              </button>
              <button 
                className="btn btn-primary btn-block"
                onClick={handleWhatsAppCheckout}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.48-1.653-1.653-.173-.173-.347-.222-.644-.074-.198.174-.867.744-1.165.941-.297.198-.347.397-.15.671.099.272.868 1.759.967 2.03.149.297.198.47.15.67-.05.198-.198.942-.223 1.164-.024.222-.17.94-.321 1.439-.15.498-.68 2.273 1.016 4.52 1.255 1.67 2.53 2.864 4.519 3.263.198.05.398.05.597-.05 1.993-.398 3.262-1.592 4.52-2.863.498-1.255.997-3.03 1.017-4.52.024-.222-.074-.42-.149-.645-.074-.198-.272-.471-.67-.646zm-6.115 5.275c-.512 0-.993-.098-1.45-.293-.456-.198-1.292-.82-1.65-1.33-.23-.34-.318-.748-.158-1.074.158-.325.65-.842 1.042-1.23.392-.387.758-.723 1.083-1.02.326-.297.723-.57 1.254-.453.348.078.736-.05 1.017.075.28.123.533.42.707.82.173.398.15.943-.1.1.348-.248.944-1.45 2.254-2.815 1.875-2.737.87-.397 1.985-.644 2.253-.62.198.024.398.297.398.62 0 .621-.992 2.253-2.415 3.306-.723.533-1.395.83-1.958 1.017-.562.187-1.174.187-1.737.025z"/>
                </svg>
                Place Order via WhatsApp
              </button>
            </div>
          </div>
        )}

        {orderConfirmation && (
          <div className={`confirmation-toast ${orderConfirmation.type}`} role="alert">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {orderConfirmation.type === 'success' ? (
                <>
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </>
              ) : (
                <>
                  <circle cx="12" cy="12" r="10" />
                  <path d="M15 9l-6 6M9 9l6 6" />
                </>
              )}
            </svg>
            <span>{orderConfirmation.message}</span>
          </div>
        )}
      </aside>
    </>
  );
}

function ProductMiniIllustration({ illustration }) {
  const illustrations = {
    sunflower: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="16" r="10" fill="#F4D58E" />
        <g stroke="#E8B85A" strokeWidth="1.5" fill="none">
          <path d="M20 6 Q25 10 28 18 Q25 25 20 30 Q15 25 12 18 Q15 10 20 6" />
          <path d="M20 6 Q28 10 34 20 Q28 30 20 30 Q12 30 6 20 Q12 10 20 6" />
        </g>
        <circle cx="20" cy="16" r="5" fill="#8B6914" />
      </svg>
    ),
    bunny: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <ellipse cx="20" cy="24" rx="12" ry="14" fill="#FFFDF9" stroke="#E0D5CA" strokeWidth="1" />
        <ellipse cx="20" cy="12" rx="10" ry="10" fill="#FFFDF9" stroke="#E0D5CA" strokeWidth="1" />
        <ellipse cx="12" cy="8" rx="4" ry="9" fill="#FFFDF9" stroke="#E0D5CA" strokeWidth="1" transform="rotate(-20 12 8)" />
        <ellipse cx="28" cy="8" rx="4" ry="9" fill="#FFFDF9" stroke="#E0D5CA" strokeWidth="1" transform="rotate(20 28 8)" />
        <ellipse cx="16" cy="10" rx="2" ry="2" fill="#2C221E" />
        <ellipse cx="24" cy="10" rx="2" ry="2" fill="#2C221E" />
      </svg>
    ),
    tote: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path d="M8 12 L8 28 L32 28 L32 12 Z" fill="#A8C4A0" stroke="#5D8253" strokeWidth="1.5" />
        <path d="M8 12 Q16 4 24 4 Q32 12 24 12 Q16 4 8 12" fill="none" stroke="#5D8253" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    keychain: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <g transform="translate(8, 8)">
          <path d="M12 0 C8 0 5 3 5 7 C5 11 12 19 12 19 S19 11 19 7 C19 3 16 0 12 0 Z" fill="#F5C6D6" />
          <circle cx="12" cy="3" r="3" fill="#D4C4B0" />
          <circle cx="12" cy="3" r="1.5" fill="#FFFDF9" />
        </g>
      </svg>
    ),
    beanie: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path d="M8 20 Q8 8 20 8 Q32 8 32 20 L32 28 Q32 34 20 34 Q8 34 8 28 Z" fill="#E8A890" stroke="#A6543D" strokeWidth="1" />
        <ellipse cx="20" cy="2" rx="8" ry="6" fill="#FFFDF9" />
      </svg>
    ),
    coaster: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="16" fill="#FFFDF9" stroke="#E0D5CA" strokeWidth="2" />
        <g fill="#F5C6D6" transform="translate(20, 20) rotate(-15)">
          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
            <ellipse key={i} cx="0" cy="-8" rx="3" ry="7" transform={`rotate(${angle})`} />
          ))}
        </g>
        <circle cx="20" cy="20" r="4" fill="#F4D58E" />
      </svg>
    ),
    tulip: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path d="M12 28 L10 36 L30 36 L30 28 Z" fill="#C86D51" stroke="#8B4530" strokeWidth="1" />
        <path d="M20 28 Q22 18 20 10 Q18 18 20 28" stroke="#7D9E73" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M20 10 Q14 5 12 0 Q16 5 20 10" fill="#F5C6D6" stroke="#E8A8B8" strokeWidth="0.5" />
        <path d="M20 10 Q26 5 28 0 Q24 5 20 10" fill="#F5C6D6" opacity="0.7" />
      </svg>
    ),
    booties: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <ellipse cx="14" cy="28" rx="10" ry="4" fill="#E0D5CA" />
        <path d="M4 28 L2 18 Q2 10 10 10 Q16 10 16 18 L14 28" fill="#FFFDF9" stroke="#E0D5CA" strokeWidth="1" />
        <path d="M2 18 L1 12 L15 12 L16 18" fill="#A8D0E6" stroke="#8AB8D8" strokeWidth="0.5" />
        <ellipse cx="10" cy="10" rx="4" ry="3" fill="#F5C6D6" transform="rotate(-20 10 10)" />
        <ellipse cx="18" cy="10" rx="4" ry="3" fill="#F5C6D6" transform="rotate(20 18 10)" />
      </svg>
    )
  };

  return illustrations[illustration] || illustrations.sunflower;
}