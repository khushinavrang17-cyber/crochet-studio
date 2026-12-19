import { useState, useEffect, useRef } from 'react';
import { useCart } from './CartContext';
import { buildCustomOrderWhatsAppUrl } from '../utils/whatsappOrder';

const itemTypes = [
  { value: 'plushie', label: 'Amigurumi Plushie (Animals, Characters)' },
  { value: 'bag', label: 'Crochet Bag (Tote, Pouch, Market Bag)' },
  { value: 'flower', label: 'Flower Arrangement (Bouquet, Pot, Single Stem)' },
  { value: 'wearable', label: 'Wearable (Beanie, Scarf, Sweater, Booties)' },
  { value: 'home', label: 'Home Decor (Coasters, Blanket, Pillow, Wall Hanging)' },
  { value: 'accessory', label: 'Accessory (Keychain, Bookmark, Hair Accessories)' },
  { value: 'other', label: 'Something Else (Describe in notes)' }
];

const colorPalettes = [
  { value: 'warm', label: 'Warm Tones (Terracotta, Mustard, Rust, Cream)' },
  { value: 'pastel', label: 'Soft Pastels (Blush, Mint, Lavender, Baby Blue)' },
  { value: 'earth', label: 'Earth Tones (Sage, Olive, Sand, Walnut)' },
  { value: 'bright', label: 'Bright & Bold (Sunflower, Coral, Teal, Magenta)' },
  { value: 'neutral', label: 'Neutrals (Ivory, Greige, Charcoal, Soft White)' },
  { value: 'custom', label: 'Custom Palette (Specify in notes)' }
];

const sizes = [
  { value: 'mini', label: 'Mini (3-5 inches) - Keychains, Tiny Plushies' },
  { value: 'small', label: 'Small (6-10 inches) - Coasters, Small Pots, Baby Items' },
  { value: 'medium', label: 'Medium (11-16 inches) - Standard Plushies, Bags, Hats' },
  { value: 'large', label: 'Large (17-24 inches) - Big Plushies, Blankets, Wearables' },
  { value: 'custom', label: 'Custom Size (Specify in notes)' }
];

export default function CustomOrderForm() {
  const { 
    isCustomOrderOpen, 
    setIsCustomOrderOpen, 
    orderConfirmation,
    setOrderConfirmation
  } = useCart();

  const [formData, setFormData] = useState({
    itemType: '',
    yarnColor: '',
    size: '',
    notes: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef(null);
  const focusRef = useRef(null);

  useEffect(() => {
    if (isCustomOrderOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => focusRef.current?.focus(), 100);
      // Reset form when opening
      setFormData({ itemType: '', yarnColor: '', size: '', notes: '' });
      setErrors({});
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCustomOrderOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isCustomOrderOpen) {
        setIsCustomOrderOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isCustomOrderOpen, setIsCustomOrderOpen]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.itemType) newErrors.itemType = 'Please select an item type';
    if (!formData.yarnColor) newErrors.yarnColor = 'Please select a color palette';
    if (!formData.size) newErrors.size = 'Please select a size';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm() && !isSubmitting) {
      setIsSubmitting(true);
      const itemTypeLabel = itemTypes.find(t => t.value === formData.itemType)?.label || formData.itemType;
      const url = buildCustomOrderWhatsAppUrl({
        name: '', // Could add name field to form if needed
        phone: '', // Could add phone field to form if needed
        itemType: itemTypeLabel,
        notes: formData.notes
      });
      window.open(url, '_blank');
      setOrderConfirmation({ type: 'success', message: 'Opening WhatsApp for custom order...' });
      setTimeout(() => setOrderConfirmation(null), 3000);
      setIsSubmitting(false);
      setIsCustomOrderOpen(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleCopy = async () => {
    if (!validateForm()) return;
    
    const summary = `🧶 *Khushi's Crochet Studio - Custom Order Request*\n\n`;
    const itemTypeLabel = itemTypes.find(t => t.value === formData.itemType)?.label || formData.itemType;
    const colorLabel = colorPalettes.find(c => c.value === formData.yarnColor)?.label || formData.yarnColor;
    const sizeLabel = sizes.find(s => s.value === formData.size)?.label || formData.size;
    
    const fullSummary = `${summary}*Item Type:* ${itemTypeLabel}\n*Yarn Color:* ${colorLabel}\n*Size:* ${sizeLabel}\n*Notes:* ${formData.notes || 'None'}\n\n📍 *Delivery:* Pan India\n💬 *Custom Order Inquiry*\n\nWe'll get back to you with pricing & timeline! 💛`;
    
    try {
      await navigator.clipboard.writeText(fullSummary);
      setOrderConfirmation({ type: 'success', message: 'Custom order details copied to clipboard!' });
      setTimeout(() => setOrderConfirmation(null), 3000);
    } catch (e) {
      setOrderConfirmation({ type: 'error', message: 'Failed to copy. Please try again.' });
      setTimeout(() => setOrderConfirmation(null), 3000);
    }
  };

  if (!isCustomOrderOpen) return null;

  return (
    <>
      <div 
        className="cart-overlay" 
        onClick={() => setIsCustomOrderOpen(false)}
        aria-hidden="true"
      />
      <aside 
        className="cart-drawer custom-order-drawer" 
        ref={formRef}
        role="dialog" 
        aria-modal="true" 
        aria-label="Custom crochet order form"
      >
        <div className="cart-header">
          <h2>Custom Crochet Order</h2>
          <button 
            className="close-btn" 
            onClick={() => setIsCustomOrderOpen(false)}
            aria-label="Close custom order form"
            ref={focusRef}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="custom-order-form" noValidate>
          <div className="form-content">
            <p className="form-intro">
              Dreaming of a unique crochet piece? Tell us your vision and we'll bring it to life with love. 💛
            </p>

            <div className="form-group">
              <label htmlFor="itemType" className="form-label">
                What would you like? <span className="required">*</span>
              </label>
              <select
                id="itemType"
                name="itemType"
                value={formData.itemType}
                onChange={handleChange}
                className={`form-select ${errors.itemType ? 'error' : ''}`}
                aria-invalid={errors.itemType ? 'true' : 'false'}
                aria-describedby={errors.itemType ? 'itemType-error' : undefined}
              >
                <option value="">Select an item type</option>
                {itemTypes.map(type => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>
              {errors.itemType && (
                <span id="itemType-error" className="error-message" role="alert">{errors.itemType}</span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">
                Yarn Color Palette <span className="required">*</span>
              </label>
              <div className="color-options" role="radiogroup" aria-label="Color palette options">
                {colorPalettes.map(palette => (
                  <label key={palette.value} className={`color-option ${formData.yarnColor === palette.value ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="yarnColor"
                      value={palette.value}
                      checked={formData.yarnColor === palette.value}
                      onChange={handleChange}
                      className="color-radio"
                    />
                    <span className="color-label">{palette.label}</span>
                  </label>
                ))}
              </div>
              {errors.yarnColor && (
                <span className="error-message" role="alert">{errors.yarnColor}</span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">
                Size <span className="required">*</span>
              </label>
              <div className="size-options" role="radiogroup" aria-label="Size options">
                {sizes.map(size => (
                  <label key={size.value} className={`size-option ${formData.size === size.value ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="size"
                      value={size.value}
                      checked={formData.size === size.value}
                      onChange={handleChange}
                      className="size-radio"
                    />
                    <span className="size-label">{size.label}</span>
                  </label>
                ))}
              </div>
              {errors.size && (
                <span className="error-message" role="alert">{errors.size}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="notes" className="form-label">
                Additional Notes
              </label>
              <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                className="form-textarea"
                rows="4"
                placeholder="Any specific details? Favorite animals, color combinations, occasion, deadline, reference photos description, etc."
              />
              <span className="field-hint">Optional but helpful for getting your order just right!</span>
            </div>
          </div>

          <div className="form-actions">
            <button 
              type="button"
              className="btn btn-secondary btn-block"
              onClick={handleCopy}
              disabled={isSubmitting}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              Copy Details
            </button>
            <button 
              type="submit"
              className="btn btn-primary btn-block"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <svg className="spinner" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                    <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
                  </svg>
                  Sending...
                </>
              ) : (
                <>
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.48-1.653-1.653-.173-.173-.347-.222-.644-.074-.198.174-.867.744-1.165.941-.297.198-.347.397-.15.671.099.272.868 1.759.967 2.03.149.297.198.47.15.67-.05.198-.198.942-.223 1.164-.024.222-.17.94-.321 1.439-.15.498-.68 2.273 1.016 4.52 1.255 1.67 2.53 2.864 4.519 3.263.198.05.398.05.597-.05 1.993-.398 3.262-1.592 4.52-2.863.498-1.255.997-3.03 1.017-4.52.024-.222-.074-.42-.149-.645-.074-.198-.272-.471-.67-.646zm-6.115 5.275c-.512 0-.993-.098-1.45-.293-.456-.198-1.292-.82-1.65-1.33-.23-.34-.318-.748-.158-1.074.158-.325.65-.842 1.042-1.23.392-.387.758-.723 1.083-1.02.326-.297.723-.57 1.254-.453.348.078.736-.05 1.017.075.28.123.533.42.707.82.173.398.15.943-.1.1.348-.248.944-1.45 2.254-2.815 1.875-2.737.87-.397 1.985-.644 2.253-.62.198.024.398.297.398.62 0 .621-.992 2.253-2.415 3.306-.723.533-1.395.83-1.958 1.017-.562.187-1.174.187-1.737.025z"/>
                  </svg>
                  Send via WhatsApp
                </>
              )}
            </button>
          </div>

          <p className="form-footer-note">
            We'll reply within 24 hours with pricing, timeline & yarn options. No obligation to purchase!
          </p>
        </form>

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