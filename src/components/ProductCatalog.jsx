import { useCart } from './CartContext';
import { products, categories } from '../data/products';
import ProductCard from './ProductCard';

export default function ProductCatalog() {
  const { activeCategory } = useCart();
  
  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <section id="catalog" className="catalog" aria-labelledby="catalog-title">
      <div className="catalog-header">
        <h2 id="catalog-title" className="catalog-title">Our Collection</h2>
        <p className="catalog-subtitle">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'} found
        </p>
      </div>
      <div className="product-grid" role="list">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {filteredProducts.length === 0 && (
        <div className="empty-state">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <p>No items found in this category</p>
        </div>
      )}
    </section>
  );
}