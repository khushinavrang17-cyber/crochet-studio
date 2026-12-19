import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CartContext = createContext(null);

const STORAGE_KEY = 'khushi-cart';

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCustomOrderOpen, setIsCustomOrderOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [orderConfirmation, setOrderConfirmation] = useState(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setCartItems(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load cart from localStorage:', e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch (e) {
      console.error('Failed to save cart to localStorage:', e);
    }
  }, [cartItems]);

  const addToCart = useCallback((product, quantity = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
    setIsCartOpen(true);
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const getCartCount = useCallback(() => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }, [cartItems]);

  const getSubtotal = useCallback(() => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cartItems]);

  const getShipping = useCallback(() => {
    const subtotal = getSubtotal();
    return subtotal >= 2000 ? 0 : 99;
  }, [getSubtotal]);

  const getTotal = useCallback(() => {
    return getSubtotal() + getShipping();
  }, [getSubtotal, getShipping]);

  const generateOrderSummary = useCallback(() => {
    const subtotal = getSubtotal();
    const shipping = getShipping();
    const total = getTotal();
    const count = getCartCount();
    
    let summary = `🧶 *Khushi's Crochet Studio - Order Summary*\n\n`;
    summary += `*Items (${count}):*\n`;
    
    cartItems.forEach((item, index) => {
      summary += `${index + 1}. ${item.name} x${item.quantity} - ₹${(item.price * item.quantity).toLocaleString()}\n`;
    });
    
    summary += `\n*Subtotal:* ₹${subtotal.toLocaleString()}\n`;
    summary += `*Shipping:* ${shipping === 0 ? 'FREE' : `₹${shipping.toLocaleString()}`}\n`;
    summary += `*Total:* *₹${total.toLocaleString()}*\n\n`;
    summary += `📍 *Delivery:* Pan India\n`;
    summary += `💬 *Order via WhatsApp*\n\n`;
    summary += `Thank you for supporting handmade! 💛`;
    
    return summary;
  }, [cartItems, getSubtotal, getShipping, getTotal, getCartCount]);

  const copyOrderSummary = useCallback(async () => {
    const summary = generateOrderSummary();
    try {
      await navigator.clipboard.writeText(summary);
      setOrderConfirmation({ type: 'success', message: 'Order summary copied to clipboard!' });
      setTimeout(() => setOrderConfirmation(null), 3000);
    } catch (e) {
      setOrderConfirmation({ type: 'error', message: 'Failed to copy. Please try again.' });
      setTimeout(() => setOrderConfirmation(null), 3000);
    }
  }, [generateOrderSummary]);

  const openWhatsApp = useCallback(() => {
    const summary = generateOrderSummary();
    const encoded = encodeURIComponent(summary);
    const phone = '919876543210';
    window.open(`https://wa.me/${phone}?text=${encoded}`, '_blank');
  }, [generateOrderSummary]);

  const submitCustomOrder = useCallback((formData) => {
    let summary = `🧶 *Khushi's Crochet Studio - Custom Order Request*\n\n`;
    summary += `*Item Type:* ${formData.itemType}\n`;
    summary += `*Yarn Color:* ${formData.yarnColor}\n`;
    summary += `*Size:* ${formData.size}\n`;
    summary += `*Notes:* ${formData.notes || 'None'}\n\n`;
    summary += `📍 *Delivery:* Pan India\n`;
    summary += `💬 *Custom Order Inquiry*\n\n`;
    summary += `We'll get back to you with pricing & timeline! 💛`;
    
    const encoded = encodeURIComponent(summary);
    const phone = '919876543210';
    window.open(`https://wa.me/${phone}?text=${encoded}`, '_blank');
    
    setOrderConfirmation({ type: 'success', message: 'Custom order request sent via WhatsApp!' });
    setTimeout(() => setOrderConfirmation(null), 3000);
    setIsCustomOrderOpen(false);
  }, []);

  const value = {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    isCustomOrderOpen,
    setIsCustomOrderOpen,
    activeCategory,
    setActiveCategory,
    orderConfirmation,
    setOrderConfirmation,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartCount,
    getSubtotal,
    getShipping,
    getTotal,
    generateOrderSummary,
    copyOrderSummary,
    openWhatsApp,
    submitCustomOrder
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}