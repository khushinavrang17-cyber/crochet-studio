import { useCart } from './CartContext';
import { categories } from '../data/products';

export default function Navbar() {
  const { activeCategory, setActiveCategory, getCartCount, setIsCartOpen } = useCart();
  const cartCount = getCartCount();

  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="brand">
          <svg className="brand-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M12 2C8 2 5 5 5 9c0 3 2 5 4 6 1 1 3 3 3 3s2-2 3-3c2-1 4-3 4-6 0-4-3-7-7-7z" />
            <path d="M12 15v4" />
            <path d="M9 18h6" />
            <circle cx="12" cy="9" r="2" />
          </svg>
          <span className="brand-name">Khushi's Crochet Studio</span>
        </div>

        <nav className="nav-links" aria-label="Product categories">
          <ul className="category-list">
            {categories.map((category) => (
              <li key={category}>
                <button
                  className={`category-btn ${activeCategory === category ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={activeCategory === category}
                >
                  {category}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <button
          className="cart-btn"
          onClick={() => setIsCartOpen(true)}
          aria-label={`Shopping cart, ${cartCount} items`}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          <span className="cart-count">{cartCount}</span>
        </button>
      </div>
    </header>
  );
}