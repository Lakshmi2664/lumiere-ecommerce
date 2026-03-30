import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product, skeleton }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  if (skeleton) return (
    <div className="product-card product-card--skeleton">
      <div className="product-card__img skeleton" />
      <div className="product-card__body">
        <div className="skeleton" style={{ height: '12px', width: '60px', marginBottom: '8px' }} />
        <div className="skeleton" style={{ height: '18px', width: '80%', marginBottom: '6px' }} />
        <div className="skeleton" style={{ height: '16px', width: '40%' }} />
      </div>
    </div>
  );

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <div className="product-card" onClick={() => navigate(`/product/${product._id}`)}>
      {product.badge && (
        <span className={`product-card__badge product-card__badge--${product.badge.toLowerCase().replace(' ', '-')}`}>
          {product.badge}
        </span>
      )}

      <div className="product-card__img-wrap">
        <img
          src={product.image}
          alt={product.name}
          className="product-card__img"
          loading="lazy"
        />
        <div className="product-card__overlay">
          <button className="product-card__quick-add" onClick={handleAdd}>
            <span>Add to Cart</span>
          </button>
          <button className="product-card__view" onClick={(e) => { e.stopPropagation(); navigate(`/product/${product._id}`); }}>
            View Details
          </button>
        </div>
      </div>

      <div className="product-card__body">
        <span className="product-card__category">{product.category}</span>
        <h3 className="product-card__name">{product.name}</h3>
        <div className="product-card__footer">
          <div className="product-card__price">
            <span className="product-card__price-current">${product.price}</span>
            {product.originalPrice && (
              <span className="product-card__price-orig">${product.originalPrice}</span>
            )}
          </div>
          <div className="product-card__rating">
            <StarIcon />
            <span>{product.rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const StarIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--gold)" stroke="none">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

export default ProductCard;
