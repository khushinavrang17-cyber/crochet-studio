import { CartProvider } from './components/CartContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCatalog from './components/ProductCatalog';
import CartDrawer from './components/CartDrawer';
import CustomOrderForm from './components/CustomOrderForm';
import './App.css';

function App() {
  return (
    <CartProvider>
      <div className="app">
        <Navbar />
        <main>
          <Hero />
          <ProductCatalog />
        </main>
        <footer className="footer">
          <div className="footer-content">
            <a href="#" className="footer-brand" aria-label="Khushi's Crochet Studio Home">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 2C8 2 5 5 5 9c0 3 2 5 4 6 1 1 3 3 3 3s2-2 3-3c2-1 4-3 4-6 0-4-3-7-7-7z" />
                <path d="M12 15v4" />
                <path d="M9 18h6" />
                <circle cx="12" cy="9" r="2" />
              </svg>
              <span>Khushi's Crochet Studio</span>
            </a>
            <nav className="footer-links" aria-label="Footer navigation">
              <a href="#catalog">Shop</a>
              <a href="#" onClick={(e) => { e.preventDefault(); document.querySelector('.hero-buttons button:nth-child(2)')?.click(); }}>Custom Orders</a>
              <a href="#">About</a>
              <a href="#">Contact</a>
            </nav>
            <p className="footer-copyright">© 2025 Khushi's Crochet Studio. Handmade with love in India 🇮🇳</p>
          </div>
        </footer>
        <CartDrawer />
        <CustomOrderForm />
      </div>
    </CartProvider>
  );
}

export default App;