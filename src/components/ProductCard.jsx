import { useCart } from './CartContext';

const illustrations = {
  sunflower: (
    <svg viewBox="0 0 100 100" className="product-illustration" aria-hidden="true">
      <defs>
        <linearGradient id="petalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F4D58E" />
          <stop offset="100%" stopColor="#E8B85A" />
        </linearGradient>
        <linearGradient id="centerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8B6914" />
          <stop offset="100%" stopColor="#5D4E0A" />
        </linearGradient>
        <linearGradient id="stemGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7D9E73" />
          <stop offset="100%" stopColor="#5D7A53" />
        </linearGradient>
      </defs>
      <g transform="translate(50, 45)">
        {/* Petals */}
        <g fill="url(#petalGrad)" stroke="#E8B85A" strokeWidth="0.5">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <ellipse key={i} cx="0" cy="-22" rx="8" ry="16" fill="url(#petalGrad)" transform={`rotate(${angle})`} />
          ))}
          {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((angle, i) => (
            <ellipse key={i} cx="0" cy="-25" rx="6" ry="14" fill="#F0CC7A" transform={`rotate(${angle})`} />
          ))}
        </g>
        {/* Center */}
        <circle cx="0" cy="0" r="14" fill="url(#centerGrad)" />
        <g fill="#5D4E0A">
          {[0, 1, 2, 3, 4, 5, 6, 7].map(i => (
            <circle key={i} cx={8 * Math.cos(i * Math.PI / 4)} cy={8 * Math.sin(i * Math.PI / 4)} r="2" />
          ))}
        </g>
        {/* Stem */}
        <path d="M0 14 Q2 30 0 45 Q-2 55 0 65" stroke="url(#stemGrad)" strokeWidth="3" fill="none" strokeLinecap="round" />
        <ellipse cx="-8" cy="50" rx="6" ry="4" fill="#7D9E73" transform="rotate(-30 -8 50)" />
        <ellipse cx="10" cy="48" rx="5" ry="3" fill="#7D9E73" transform="rotate(25 10 48)" />
      </g>
    </svg>
  ),
  bunny: (
    <svg viewBox="0 0 100 100" className="product-illustration" aria-hidden="true">
      <defs>
        <linearGradient id="bunnyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="100%" stopColor="#F0E5DB" />
        </linearGradient>
        <linearGradient id="pinkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5C6D6" />
          <stop offset="100%" stopColor="#E8A8B8" />
        </linearGradient>
      </defs>
      <g transform="translate(50, 55)">
        {/* Body */}
        <ellipse cx="0" cy="8" rx="18" ry="20" fill="url(#bunnyGrad)" stroke="#E0D5CA" strokeWidth="1" />
        {/* Head */}
        <ellipse cx="0" cy="-18" rx="16" ry="16" fill="url(#bunnyGrad)" stroke="#E0D5CA" strokeWidth="1" />
        {/* Ears */}
        <g fill="url(#bunnyGrad)" stroke="#E0D5CA" strokeWidth="1">
          <ellipse cx="-10" cy="-32" rx="5" ry="14" transform="rotate(-20 -10 -32)" />
          <ellipse cx="10" cy="-32" rx="5" ry="14" transform="rotate(20 10 -32)" />
        </g>
        {/* Inner ears */}
        <ellipse cx="-10" cy="-34" rx="2" ry="8" fill="url(#pinkGrad)" transform="rotate(-20 -10 -34)" />
        <ellipse cx="10" cy="-34" rx="2" ry="8" fill="url(#pinkGrad)" transform="rotate(20 10 -34)" />
        {/* Eyes */}
        <ellipse cx="-6" cy="-20" rx="3" ry="4" fill="#2C221E" />
        <ellipse cx="6" cy="-20" rx="3" ry="4" fill="#2C221E" />
        <circle cx="-5" cy="-21" r="1" fill="#FFF" />
        <circle cx="7" cy="-21" r="1" fill="#FFF" />
        {/* Nose */}
        <ellipse cx="0" cy="-14" rx="3" ry="2" fill="url(#pinkGrad)" />
        {/* Mouth */}
        <path d="M0 -12 Q-3 -10 0 -8 Q3 -10 0 -12" stroke="#2C221E" strokeWidth="1.5" fill="none" />
        {/* Whiskers */}
        <g stroke="#999" strokeWidth="0.8">
          <line x1="-12" y1="-15" x2="-18" y2="-17" />
          <line x1="-12" y1="-13" x2="-18" y2="-13" />
          <line x1="-12" y1="-11" x2="-18" y2="-9" />
          <line x1="12" y1="-15" x2="18" y2="-17" />
          <line x1="12" y1="-13" x2="18" y2="-13" />
          <line x1="12" y1="-11" x2="18" y2="-9" />
        </g>
        {/* Feet */}
        <ellipse cx="-10" cy="28" rx="6" ry="4" fill="url(#bunnyGrad)" stroke="#E0D5CA" strokeWidth="1" />
        <ellipse cx="10" cy="28" rx="6" ry="4" fill="url(#bunnyGrad)" stroke="#E0D5CA" strokeWidth="1" />
        <g fill="#F5C6D6">
          <ellipse cx="-12" cy="27" rx="1.5" ry="1" />
          <ellipse cx="-8" cy="27" rx="1.5" ry="1" />
          <ellipse cx="-10" cy="30" rx="1.5" ry="1" />
          <ellipse cx="10" cy="27" rx="1.5" ry="1" />
          <ellipse cx="14" cy="27" rx="1.5" ry="1" />
          <ellipse cx="12" cy="30" rx="1.5" ry="1" />
        </g>
      </g>
    </svg>
  ),
  tote: (
    <svg viewBox="0 0 100 100" className="product-illustration" aria-hidden="true">
      <defs>
        <linearGradient id="toteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A8C4A0" />
          <stop offset="100%" stopColor="#7D9E73" />
        </linearGradient>
        <linearGradient id="handleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5D8253" />
          <stop offset="100%" stopColor="#3D6238" />
        </linearGradient>
      </defs>
      <g transform="translate(50, 60)">
        {/* Bag body */}
        <path d="M-25 10 L-25 -25 L25 -25 L25 10 Z" fill="url(#toteGrad)" stroke="#5D8253" strokeWidth="1.5" />
        {/* Bag front detail */}
        <path d="M-20 -20 L20 -20" stroke="#5D8253" strokeWidth="1" strokeDasharray="3 2" />
        <path d="M-15 -15 L15 -15" stroke="#5D8253" strokeWidth="0.8" strokeDasharray="2 2" />
        {/* Handles */}
        <path d="M-20 -25 Q-20 -38 0 -38 Q20 -38 20 -25" 
              stroke="url(#handleGrad)" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M-18 -25 Q-18 -35 0 -35 Q18 -35 18 -25" 
              stroke="#FFF" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.3" />
        {/* Inner pocket */}
        <rect x="-15" y="5" width="30" height="15" rx="2" fill="#5D8253" opacity="0.2" />
        {/* Stitching detail */}
        <g stroke="#5D8253" strokeWidth="0.5" opacity="0.5">
          <line x1="-25" y1="-5" x2="25" y2="-5" strokeDasharray="2 3" />
          <line x1="-25" y1="5" x2="25" y2="5" strokeDasharray="2 3" />
        </g>
      </g>
    </svg>
  ),
  keychain: (
    <svg viewBox="0 0 100 100" className="product-illustration" aria-hidden="true">
      <defs>
        <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5C6D6" />
          <stop offset="100%" stopColor="#E8A8B8" />
        </linearGradient>
        <linearGradient id="starGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F4D58E" />
          <stop offset="100%" stopColor="#E8B85A" />
        </linearGradient>
        <linearGradient id="cloudGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A8D0E6" />
          <stop offset="100%" stopColor="#8AB8D8" />
        </linearGradient>
        <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D4C4B0" />
          <stop offset="100%" stopColor="#B8A898" />
        </linearGradient>
      </defs>
      <g transform="translate(50, 50)">
        {/* Heart keychain */}
        <g transform="translate(-25, -15)">
          <path d="M10 0 C6 0 3 3 3 7 C3 11 10 20 10 20 S17 11 17 7 C17 3 14 0 10 0 Z" 
                fill="url(#heartGrad)" stroke="#E8A8B8" strokeWidth="1" />
          <circle cx="10" cy="3" r="3" fill="url(#ringGrad)" />
          <circle cx="10" cy="3" r="1.5" fill="#FFFDF9" />
        </g>
        {/* Star keychain */}
        <g transform="translate(25, -15)">
          <polygon points="10,0 12,7 20,7 14,12 16,20 10,16 4,20 6,12 0,7 8,7" 
                   fill="url(#starGrad)" stroke="#E8B85A" strokeWidth="1" />
          <circle cx="10" cy="3" r="3" fill="url(#ringGrad)" />
          <circle cx="10" cy="3" r="1.5" fill="#FFFDF9" />
        </g>
        {/* Cloud keychain */}
        <g transform="translate(0, 20)">
          <path d="M10 10 C6 10 3 13 3 17 C3 20 6 22 10 22 C14 22 17 20 17 17 C17 14 14 10 10 10 Z M4 17 C4 14 7 12 10 12 C13 12 16 14 16 17" 
                fill="url(#cloudGrad)" stroke="#8AB8D8" strokeWidth="1" />
          <circle cx="10" cy="10" r="3" fill="url(#ringGrad)" />
          <circle cx="10" cy="10" r="1.5" fill="#FFFDF9" />
        </g>
      </g>
    </svg>
  ),
  beanie: (
    <svg viewBox="0 0 100 100" className="product-illustration" aria-hidden="true">
      <defs>
        <linearGradient id="beanieGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E8A890" />
          <stop offset="100%" stopColor="#C86D51" />
        </linearGradient>
        <linearGradient id="pomGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="100%" stopColor="#F0E5DB" />
        </linearGradient>
        <linearGradient id="ribGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A6543D" />
          <stop offset="100%" stopColor="#8B4530" />
        </linearGradient>
      </defs>
      <g transform="translate(50, 55)">
        {/* Main body */}
        <path d="M-25 15 Q-25 -5 0 -5 Q25 -5 25 15 L25 35 Q25 45 0 45 Q-25 45 -25 35 Z" 
              fill="url(#beanieGrad)" stroke="#A6543D" strokeWidth="1" />
        {/* Ribbing */}
        <g fill="url(#ribGrad)">
          <rect x="-25" y="30" width="50" height="5" rx="1" />
          <rect x="-25" y="22" width="50" height="3" rx="1" opacity="0.5" />
        </g>
        {/* Stitch lines */}
        <g stroke="#A6543D" strokeWidth="0.5" opacity="0.3">
          <line x1="-20" y1="0" x2="-20" y2="25" strokeDasharray="2 2" />
          <line x1="-10" y1="-3" x2="-10" y2="25" strokeDasharray="2 2" />
          <line x1="0" y1="-5" x2="0" y2="25" strokeDasharray="2 2" />
          <line x1="10" y1="-3" x2="10" y2="25" strokeDasharray="2 2" />
          <line x1="20" y1="0" x2="20" y2="25" strokeDasharray="2 2" />
        </g>
        {/* Pom-pom */}
        <ellipse cx="0" cy="-10" rx="12" ry="10" fill="url(#pomGrad)" stroke="#F0E5DB" strokeWidth="1" />
        <g fill="#E8A890" opacity="0.4">
          <circle cx="-4" cy="-12" r="2" />
          <circle cx="4" cy="-12" r="2" />
          <circle cx="0" cy="-8" r="2" />
          <circle cx="-6" cy="-6" r="1.5" />
          <circle cx="6" cy="-6" r="1.5" />
          <circle cx="0" cy="-14" r="1.5" />
        </g>
      </g>
    </svg>
  ),
  coaster: (
    <svg viewBox="0 0 100 100" className="product-illustration" aria-hidden="true">
      <defs>
        <linearGradient id="coasterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="100%" stopColor="#F5EDE3" />
        </linearGradient>
        <linearGradient id="petalGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5C6D6" />
          <stop offset="100%" stopColor="#E8A8B8" />
        </linearGradient>
        <linearGradient id="centerGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F4D58E" />
          <stop offset="100%" stopColor="#E8B85A" />
        </linearGradient>
      </defs>
      <g transform="translate(50, 50)">
        {/* Base coaster */}
        <circle cx="0" cy="0" r="32" fill="url(#coasterGrad)" stroke="#E0D5CA" strokeWidth="2" />
        {/* Flower pattern */}
        <g transform="rotate(-15)">
          <g fill="url(#petalGrad2)" stroke="#E8A8B8" strokeWidth="0.5">
            {[0, 60, 120, 180, 240, 300].map((angle, i) => (
              <ellipse key={i} cx="0" cy="-14" rx="6" ry="12" transform={`rotate(${angle})`} />
            ))}
          </g>
          <circle cx="0" cy="0" r="8" fill="url(#centerGrad2)" />
          <g fill="#E8B85A">
            {[0, 1, 2, 3, 4].map(i => (
              <circle key={i} cx={4 * Math.cos(i * 2 * Math.PI / 5)} cy={4 * Math.sin(i * 2 * Math.PI / 5)} r="1.5" />
            ))}
          </g>
        </g>
        {/* Second coaster peek */}
        <circle cx="28" cy="28" r="18" fill="url(#coasterGrad)" stroke="#E0D5CA" strokeWidth="1.5" opacity="0.6" />
        {/* Third coaster peek */}
        <circle cx="-30" cy="25" r="15" fill="url(#coasterGrad)" stroke="#E0D5CA" strokeWidth="1.5" opacity="0.4" />
        {/* Stitching border */}
        <circle cx="0" cy="0" r="30" fill="none" stroke="#E0D5CA" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.5" />
      </g>
    </svg>
  ),
  tulip: (
    <svg viewBox="0 0 100 100" className="product-illustration" aria-hidden="true">
      <defs>
        <linearGradient id="tulipGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5C6D6" />
          <stop offset="100%" stopColor="#E07A8A" />
        </linearGradient>
        <linearGradient id="potGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C86D51" />
          <stop offset="100%" stopColor="#A6543D" />
        </linearGradient>
        <linearGradient id="stemGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7D9E73" />
          <stop offset="100%" stopColor="#5D7A53" />
        </linearGradient>
        <linearGradient id="soilGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4A3728" />
          <stop offset="100%" stopColor="#2C1E15" />
        </linearGradient>
      </defs>
      <g transform="translate(50, 55)">
        {/* Pot */}
        <path d="M-18 30 L-20 45 L20 45 L20 30 Z" fill="url(#potGrad)" stroke="#8B4530" strokeWidth="1.5" />
        <path d="M-20 30 L20 30" stroke="#8B4530" strokeWidth="2" />
        <ellipse cx="0" cy="30" rx="20" ry="4" fill="url(#potGrad)" />
        {/* Soil */}
        <ellipse cx="0" cy="28" rx="16" ry="3" fill="url(#soilGrad)" />
        {/* Stem */}
        <path d="M0 28 Q2 15 0 5 Q-2 -5 0 -15" stroke="url(#stemGrad2)" strokeWidth="4" fill="none" strokeLinecap="round" />
        {/* Leaf */}
        <ellipse cx="-10" cy="15" rx="8" ry="3" fill="url(#stemGrad2)" transform="rotate(-40 -10 15)" />
        {/* Tulip petals */}
        <g transform="translate(0, -20)">
          <path d="M0 -5 Q-10 -15 -8 -25 Q-6 -35 0 -35 Q6 -35 8 -25 Q10 -15 0 -5" fill="url(#tulipGrad)" stroke="#E07A8A" strokeWidth="1" />
          <path d="M0 -5 Q8 -12 6 -22 Q4 -30 0 -30 Q-4 -30 -6 -22 Q-8 -12 0 -5" fill="#F5C6D6" opacity="0.7" />
          <path d="M0 -5 Q-6 -12 -4 -22 Q-2 -30 0 -30 Q2 -30 4 -22 Q6 -12 0 -5" fill="#F5C6D6" opacity="0.5" />
        </g>
      </g>
    </svg>
  ),
  booties: (
    <svg viewBox="0 0 100 100" className="product-illustration" aria-hidden="true">
      <defs>
        <linearGradient id="bootGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="100%" stopColor="#F0E5DB" />
        </linearGradient>
        <linearGradient id="cuffGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A8D0E6" />
          <stop offset="100%" stopColor="#8AB8D8" />
        </linearGradient>
        <linearGradient id="bowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5C6D6" />
          <stop offset="100%" stopColor="#E8A8B8" />
        </linearGradient>
      </defs>
      <g transform="translate(50, 55)">
        {/* Left bootie */}
        <g transform="translate(-18, 0)">
          {/* Sole */}
          <ellipse cx="0" cy="20" rx="14" ry="6" fill="#E0D5CA" stroke="#D4C4B0" strokeWidth="1" />
          {/* Body */}
          <path d="M-12 20 L-14 5 Q-14 0 -8 0 Q2 0 2 5 L0 20 Z" fill="url(#bootGrad)" stroke="#E0D5CA" strokeWidth="1" />
          {/* Cuff */}
          <path d="M-14 5 L-15 -3 L-1 -3 L0 5 Z" fill="url(#cuffGrad)" stroke="#8AB8D8" strokeWidth="1" />
          {/* Ribbing */}
          <g stroke="#8AB8D8" strokeWidth="0.5" opacity="0.5">
            <line x1="-13" y1="-2" x2="-2" y2="-2" />
            <line x1="-12" y1="0" x2="-3" y2="0" />
            <line x1="-11" y1="2" x2="-4" y2="2" />
          </g>
          {/* Bow */}
          <g fill="url(#bowGrad)" stroke="#E8A8B8" strokeWidth="0.5">
            <ellipse cx="-6" cy="-1" rx="4" ry="3" transform="rotate(-20 -6 -1)" />
            <ellipse cx="2" cy="-1" rx="4" ry="3" transform="rotate(20 2 -1)" />
            <circle cx="-2" cy="-1" r="2" fill="#E8A8B8" />
          </g>
          {/* Stitches */}
          <g stroke="#E0D5CA" strokeWidth="0.4" strokeDasharray="2 2" opacity="0.5">
            <line x1="-10" y1="0" x2="-10" y2="18" />
            <line x1="-5" y1="0" x2="-5" y2="18" />
            <line x1="0" y1="0" x2="0" y2="18" />
          </g>
        </g>
        
        {/* Right bootie */}
        <g transform="translate(18, 0)">
          <ellipse cx="0" cy="20" rx="14" ry="6" fill="#E0D5CA" stroke="#D4C4B0" strokeWidth="1" />
          <path d="M-2 20 L0 5 Q0 0 8 0 Q14 0 14 5 L12 20 Z" fill="url(#bootGrad)" stroke="#E0D5CA" strokeWidth="1" />
          <path d="M-1 5 L1 -3 L15 -3 L14 5 Z" fill="url(#cuffGrad)" stroke="#8AB8D8" strokeWidth="1" />
          <g stroke="#8AB8D8" strokeWidth="0.5" opacity="0.5">
            <line x1="1" y1="-2" x2="10" y2="-2" />
            <line x1="2" y1="0" x2="11" y2="0" />
            <line x1="3" y1="2" x2="12" y2="2" />
          </g>
          <g fill="url(#bowGrad)" stroke="#E8A8B8" strokeWidth="0.5">
            <ellipse cx="-4" cy="-1" rx="4" ry="3" transform="rotate(-20 -4 -1)" />
            <ellipse cx="4" cy="-1" rx="4" ry="3" transform="rotate(20 4 -1)" />
            <circle cx="0" cy="-1" r="2" fill="#E8A8B8" />
          </g>
          <g stroke="#E0D5CA" strokeWidth="0.4" strokeDasharray="2 2" opacity="0.5">
            <line x1="-10" y1="0" x2="-10" y2="18" />
            <line x1="-5" y1="0" x2="-5" y2="18" />
            <line x1="0" y1="0" x2="0" y2="18" />
          </g>
        </g>
      </g>
    </svg>
  )
};

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const Illustration = illustrations[product.illustration] || illustrations.sunflower;

  return (
    <article className="product-card">
      <div className="product-image">
        <div className="illustration-wrapper">
          {Illustration}
        </div>
        {product.originalPrice > product.price && (
          <span className="discount-badge">-{Math.round((1 - product.price / product.originalPrice) * 100)}%</span>
        )}
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <div className="product-meta">
          <span className="meta-tag size">{product.size}</span>
          <span className="meta-tag yarn">{product.yarn}</span>
        </div>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <div className="price-row">
            <span className="current-price">₹{product.price.toLocaleString()}</span>
            {product.originalPrice > product.price && (
              <span className="original-price">₹{product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          <button 
            className="btn btn-add"
            onClick={() => addToCart(product)}
            aria-label={`Add ${product.name} to cart`}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}