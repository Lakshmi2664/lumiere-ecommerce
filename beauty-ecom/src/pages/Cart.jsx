import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Cart.css';

const Cart = () => {
  const { cartItems, removeFromCart, updateQty, cartTotal, clearCart } = useCart();
  const { isAuth } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!isAuth) {
      navigate('/login', { state: { from: '/checkout' } });
    } else {
      navigate('/checkout');
    }
  };

  if (cartItems.length === 0) return (
    <div className="page-wrapper">
      <div className="cart-empty">
        <div className="cart-empty__icon">🛍️</div>
        <h2 className="cart-empty__title">Your cart is empty</h2>
        <p className="cart-empty__text">Discover our luxury skincare collection and treat yourself.</p>
        <Link to="/shop" className="btn-primary"><span>Shop Now</span></Link>
      </div>
    </div>
  );

  const shipping = cartTotal >= 75 ? 0 : 8.95;
  const total = cartTotal + shipping;

  return (
    <div className="page-wrapper">
      {/* Page header */}
      <div className="cart-header">
        <div className="cart-header__overlay" />
        <div className="container cart-header__content">
          <h1 className="cart-header__title">Your Cart</h1>
          <p className="cart-header__sub">{cartItems.reduce((s, i) => s + i.qty, 0)} item{cartItems.reduce((s, i) => s + i.qty, 0) !== 1 ? 's' : ''}</p>
        </div>
      </div>

      <div className="cart-main container">
        <div className="cart-layout">
          {/* Items */}
          <div className="cart-items">
            <div className="cart-items__header">
              <span>Product</span>
              <span>Qty</span>
              <span>Price</span>
              <span />
            </div>

            {cartItems.map(item => (
              <div key={item._id} className="cart-item">
                <div className="cart-item__product">
                  <div className="cart-item__img-wrap" onClick={() => navigate(`/product/${item._id}`)}>
                    <img src={item.image} alt={item.name} className="cart-item__img" />
                  </div>
                  <div className="cart-item__info">
                    <span className="cart-item__category">{item.category}</span>
                    <h3 className="cart-item__name" onClick={() => navigate(`/product/${item._id}`)}>
                      {item.name}
                    </h3>
                    <span className="cart-item__unit">${item.price} each</span>
                  </div>
                </div>

                <div className="cart-item__qty">
                  <button className="cart-item__qty-btn" onClick={() => updateQty(item._id, item.qty - 1)}>−</button>
                  <span>{item.qty}</span>
                  <button className="cart-item__qty-btn" onClick={() => updateQty(item._id, item.qty + 1)}>+</button>
                </div>

                <div className="cart-item__price">
                  ${(item.price * item.qty).toFixed(2)}
                </div>

                <button className="cart-item__remove" onClick={() => removeFromCart(item._id)} aria-label="Remove">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
            ))}

            <div className="cart-actions">
              <Link to="/shop" className="cart-continue">← Continue Shopping</Link>
              <button className="cart-clear" onClick={clearCart}>Clear Cart</button>
            </div>
          </div>

          {/* Summary */}
          <div className="cart-summary">
            <h2 className="cart-summary__title">Order Summary</h2>

            <div className="cart-summary__lines">
              <div className="cart-summary__line">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="cart-summary__line">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'cart-summary__free' : ''}>
                  {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              {shipping > 0 && (
                <p className="cart-summary__shipping-note">
                  Add ${(75 - cartTotal).toFixed(2)} more for free shipping
                </p>
              )}
              <div className="cart-summary__divider" />
              <div className="cart-summary__line cart-summary__line--total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <button className="btn-primary cart-checkout-btn" onClick={handleCheckout}>
              <span>Proceed to Checkout</span>
            </button>

            <div className="cart-summary__badges">
              <span>🔒 Secure Checkout</span>
              <span>✓ Free Returns</span>
            </div>

            <div className="cart-summary__payment">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" height="20" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" height="24" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" height="20" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
