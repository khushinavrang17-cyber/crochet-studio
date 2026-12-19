import { useCart } from './CartContext';

export default function Hero() {
  const { setIsCustomOrderOpen } = useCart();

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-content">
        <div className="hero-badge">Handmade with Love in India 🇮🇳</div>
        <h1 id="hero-title" className="hero-title">
          Cozy Crochet Creations<br />
          <span className="hero-accent">Made Just for You</span>
        </h1>
        <p className="hero-subtitle">
          Discover unique, handcrafted crochet treasures — from adorable amigurumi 
          to stylish wearables. Every stitch tells a story of warmth and care.
        </p>
        <div className="hero-buttons">
          <button 
            className="btn btn-primary" 
            onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Shop Collection
          </button>
          <button 
            className="btn btn-secondary" 
            onClick={() => setIsCustomOrderOpen(true)}
          >
            Custom Order
          </button>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">500+</span>
            <span className="stat-label">Happy Customers</span>
          </div>
          <div className="stat">
            <span className="stat-number">100%</span>
            <span className="stat-label">Handmade</span>
          </div>
          <div className="stat">
            <span className="stat-number">Pan India</span>
            <span className="stat-label">Delivery</span>
          </div>
        </div>
      </div>
      <div className="hero-illustration" aria-hidden="true">
        <CrochetIllustration />
      </div>
    </section>
  );
}

function CrochetIllustration() {
  return (
    <svg viewBox="0 0 300 300" className="hero-svg" role="img" aria-label="Crochet items illustration">
      <defs>
        <linearGradient id="yarnGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5E6D3" />
          <stop offset="50%" stopColor="#E8D5C4" />
          <stop offset="100%" stopColor="#D4C4B0" />
        </linearGradient>
        <linearGradient id="terracottaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E8A890" />
          <stop offset="100%" stopColor="#C86D51" />
        </linearGradient>
        <linearGradient id="creamGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="100%" stopColor="#F5EDE3" />
        </linearGradient>
        <linearGradient id="sageGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A8C4A0" />
          <stop offset="100%" stopColor="#7D9E73" />
        </linearGradient>
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F4D58E" />
          <stop offset="100%" stopColor="#E8B85A" />
        </linearGradient>
      </defs>
      
      {/* Sunflower */}
      <g transform="translate(60, 60)">
        <circle cx="20" cy="20" r="18" fill="url(#goldGradient)" />
        <g stroke="#C86D51" strokeWidth="2" fill="none">
          <path d="M20 2 Q25 10 30 18 Q25 25 20 38 Q15 25 10 18 Q15 10 20 2" />
          <path d="M20 2 Q30 10 38 20 Q30 30 20 38 Q10 30 2 20 Q10 10 20 2" />
        </g>
        <circle cx="20" cy="20" r="8" fill="#F5E6D3" />
        <g fill="#8B6914">
          <circle cx="16" cy="16" r="2" />
          <circle cx="24" cy="16" r="2" />
          <circle cx="16" cy="24" r="2" />
          <circle cx="24" cy="24" r="2" />
        </g>
        <path d="M20 38 Q22 55 18 70 Q14 75 18 85" stroke="#7D9E73" strokeWidth="4" fill="none" strokeLinecap="round" />
        <ellipse cx="15" cy="75" rx="6" ry="4" fill="#7D9E73" transform="rotate(-30 15 75)" />
        <ellipse cx="22" cy="70" rx="5" ry="3" fill="#7D9E73" transform="rotate(20 22 70)" />
      </g>

      {/* Mini Bunny */}
      <g transform="translate(200, 50)">
        <ellipse cx="20" cy="35" rx="14" ry="18" fill="url(#creamGradient)" stroke="#D4C4B0" strokeWidth="1.5" />
        <ellipse cx="10" cy="28" rx="5" ry="8" fill="url(#creamGradient)" stroke="#D4C4B0" strokeWidth="1.5" />
        <ellipse cx="30" cy="28" rx="5" ry="8" fill="url(#creamGradient)" stroke="#D4C4B0" strokeWidth="1.5" />
        <ellipse cx="10" cy="30" rx="2" ry="3" fill="#2C221E" />
        <ellipse cx="30" cy="30" rx="2" ry="3" fill="#2C221E" />
        <ellipse cx="20" cy="38" rx="3" ry="2" fill="#C86D51" />
        <path d="M17 40 Q20 43 23 40" stroke="#2C221E" strokeWidth="1.5" fill="none" />
        <path d="M14 25 Q8 15 6 20" stroke="#D4C4B0" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M26 25 Q32 15 34 20" stroke="#D4C4B0" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>

      {/* Tote Bag */}
      <g transform="translate(50, 180)">
        <path d="M10 10 L10 50 L50 50 L50 10 Z" fill="url(#sageGradient)" stroke="#5D8253" strokeWidth="2" />
        <path d="M10 10 L50 10" stroke="#5D8253" strokeWidth="2" strokeDasharray="4 2" />
        <path d="M10 15 Q20 5 30 5 Q40 15 30 15 Q20 5 10 15" fill="none" stroke="#5D8253" strokeWidth="2" />
        <path d="M15 10 Q20 0 30 0 Q40 10 30 10 Q20 0 15 10" fill="none" stroke="#5D8253" strokeWidth="1.5" />
        <rect x="18" y="55" width="24" height="8" rx="4" fill="#5D8253" />
      </g>

      {/* Beanie */}
      <g transform="translate(180, 170)">
        <path d="M10 40 Q10 20 25 20 Q40 20 40 40" fill="url(#terracottaGradient)" stroke="#A6543D" strokeWidth="1.5" />
        <path d="M10 40 Q10 25 25 25 Q40 25 40 40" fill="none" stroke="#A6543D" strokeWidth="1" strokeDasharray="3 2" />
        <ellipse cx="25" cy="12" rx="8" ry="8" fill="#FFFDF9" />
        <ellipse cx="22" cy="10" rx="2" ry="2" fill="#C86D51" />
        <ellipse cx="28" cy="10" rx="2" ry="2" fill="#C86D51" />
        <ellipse cx="30" cy="15" rx="2" ry="2" fill="#C86D51" />
        <ellipse cx="20" cy="15" rx="2" ry="2" fill="#C86D51" />
      </g>

      {/* Floating yarn balls */}
      <g transform="translate(260, 100)">
        <circle cx="0" cy="0" r="12" fill="url(#terracottaGradient)" opacity="0.8" />
        <path d="M-8 -4 Q0 0 8 4 M-4 -8 Q0 0 4 8" stroke="#A6543D" strokeWidth="1.5" fill="none" opacity="0.6" />
      </g>
      <g transform="translate(30, 260)">
        <circle cx="0" cy="0" r="10" fill="url(#sageGradient)" opacity="0.8" />
        <path d="M-6 -3 Q0 0 6 3 M-3 -6 Q0 0 3 6" stroke="#5D8253" strokeWidth="1.5" fill="none" opacity="0.6" />
      </g>
      <g transform="translate(270, 220)">
        <circle cx="0" cy="0" r="8" fill="url(#creamGradient)" opacity="0.9" />
        <path d="M-5 -2 Q0 0 5 2 M-2 -5 Q0 0 2 5" stroke="#D4C4B0" strokeWidth="1" fill="none" opacity="0.5" />
      </g>

      {/* Sparkles */}
      <g fill="#C86D51" opacity="0.7">
        <polygon points="150,30 152,36 158,36 153,40 155,46 150,43 145,46 147,40 142,36 148,36" />
        <polygon points="80,120 81,123 84,123 82,125 83,128 80,126 77,128 78,125 76,123 79,123" transform="scale(0.6)" />
        <polygon points="240,80 241,283 244,283 242,285 243,288 240,286 237,288 238,285 236,283 239,283" transform="scale(0.5)" />
      </g>
    </svg>
  );
}