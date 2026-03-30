import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../utils/api';
import { MOCK_PRODUCTS } from '../utils/mockData';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('description');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setLoading(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    getProducts()
      .then(res => {
        const all = res.data;
        const found = all.find(p => p._id === id);
        setProduct(found || null);
        setRelated(all.filter(p => p._id !== id).slice(0, 4));
      })
      .catch(() => {
        const found = MOCK_PRODUCTS.find(p => p._id === id);
        setProduct(found || null);
        setRelated(MOCK_PRODUCTS.filter(p => p._id !== id).slice(0, 4));
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return (
    <div className="page-wrapper">
      <div className="pd-skeleton">
        <div className="pd-skeleton__img skeleton" />
        <div className="pd-skeleton__info">
          <div className="skeleton" style={{ height: 14, width: 80, marginBottom: 16 }} />
          <div className="skeleton" style={{ height: 40, width: '80%', marginBottom: 12 }} />
          <div className="skeleton" style={{ height: 20, width: 100, marginBottom: 24 }} />
          <div className="skeleton" style={{ height: 80, width: '100%', marginBottom: 24 }} />
          <div className="skeleton" style={{ height: 52, width: 200 }} />
        </div>
      </div>
    </div>
  );

  if (!product) return (
    <div className="page-wrapper" style={{ textAlign: 'center', padding: '120px 0' }}>
      <p style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--muted)', marginBottom: 24 }}>Product not found</p>
      <button className="btn-outline" onClick={() => navigate('/shop')}>Back to Shop</button>
    </div>
  );

  return (
    <div className="page-wrapper">
      {/* Breadcrumb */}
      <div className="pd-breadcrumb container">
        <span onClick={() => navigate('/')} className="pd-breadcrumb__link">Home</span>
        <span className="pd-breadcrumb__sep">›</span>
        <span onClick={() => navigate('/shop')} className="pd-breadcrumb__link">Shop</span>
        <span className="pd-breadcrumb__sep">›</span>
        <span className="pd-breadcrumb__current">{product.name}</span>
      </div>

      {/* Product section */}
      <div className="pd-wrap container">
        {/* Image */}
        <div className="pd-image-col">
          <div className="pd-image-main">
            <img src={product.image} alt={product.name} />
            {product.badge && (
              <span className={`product-card__badge product-card__badge--${product.badge.toLowerCase().replace(' ', '-')}`}>
                {product.badge}
              </span>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="pd-info-col">
          <p className="pd-category">{product.category}</p>
          <h1 className="pd-name">{product.name}</h1>

          <div className="pd-rating">
            <div className="pd-stars">
              {Array(5).fill(0).map((_, i) => (
                <span key={i} className={`pd-star ${i < Math.floor(product.rating || 4) ? 'pd-star--filled' : ''}`}>★</span>
              ))}
            </div>
            <span className="pd-rating-val">{product.rating}</span>
            <span className="pd-rating-count">({product.reviews || 0} reviews)</span>
          </div>

          <div className="pd-price">
            <span className="pd-price__current">${product.price}</span>
            {product.originalPrice && (
              <>
                <span className="pd-price__orig">${product.originalPrice}</span>
                <span className="pd-price__save">
                  Save ${product.originalPrice - product.price}
                </span>
              </>
            )}
          </div>

          <p className="pd-desc">{product.description}</p>

          {/* Qty + Add to cart */}
          <div className="pd-actions">
            <div className="pd-qty">
              <button className="pd-qty__btn" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
              <span className="pd-qty__val">{qty}</span>
              <button className="pd-qty__btn" onClick={() => setQty(q => q + 1)}>+</button>
            </div>

            <button
              className={`btn-primary pd-add-btn ${added ? 'pd-add-btn--added' : ''}`}
              onClick={handleAddToCart}
            >
              <span>{added ? '✓ Added!' : 'Add to Cart'}</span>
            </button>
          </div>

          <button className="pd-buy-now" onClick={() => { addToCart(product, qty); navigate('/cart'); }}>
            Buy Now →
          </button>

          {/* Benefits */}
          <div className="pd-benefits">
            {['Free shipping over $75', 'Cruelty-free & vegan', '30-day returns'].map((b, i) => (
              <div key={i} className="pd-benefit">
                <span className="pd-benefit__check">✓</span>
                <span>{b}</span>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="pd-tabs">
            <div className="pd-tab-nav">
              {['description', 'ingredients', 'how to use'].map(tab => (
                <button
                  key={tab}
                  className={`pd-tab-btn ${activeTab === tab ? 'pd-tab-btn--active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="pd-tab-content">
              {activeTab === 'description' && (
                <p>{product.description} Our formulas are crafted with the finest active botanicals, clinically tested for efficacy and gentle on all skin types.</p>
              )}
              {activeTab === 'ingredients' && (
                <p>Aqua, Glycerin, Rosa Damascena Flower Water, Hyaluronic Acid, Niacinamide, Retinol, Centella Asiatica Extract, Tocopherol (Vitamin E), Ceramide NP, Panthenol. Free from parabens, sulfates, and artificial fragrances.</p>
              )}
              {activeTab === 'how to use' && (
                <p>Apply a small amount to clean, dry skin morning and evening. Gently massage in upward, circular motions until fully absorbed. Follow with moisturizer and SPF in the morning. Use consistently for best results.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="pd-related">
          <div className="container">
            <div className="pd-related__header">
              <p className="section-label">You may also like</p>
              <h2 className="section-title">Related <em>Products</em></h2>
            </div>
            <div className="pd-related__grid">
              {related.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;
