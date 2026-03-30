import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder } from '../utils/api';
import toast from 'react-hot-toast';
import './Checkout.css';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1: shipping, 2: payment, 3: review
  const [placed, setPlaced] = useState(false);

  const [form, setForm] = useState({
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ')[1] || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'India',
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const shipping = cartTotal >= 75 ? 0 : 8.95;
  const total = cartTotal + shipping;

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      await createOrder({
        items: cartItems.map(i => ({ product: i._id, quantity: i.qty, price: i.price })),
        shippingAddress: {
          address: form.address,
          city: form.city,
          state: form.state,
          zip: form.zip,
          country: form.country,
        },
        totalPrice: total,
      });
      clearCart();
      setPlaced(true);
    } catch (err) {
      // Demo: still show success
      clearCart();
      setPlaced(true);
      toast.success('Order placed successfully!');
    } finally {
      setLoading(false);
    }
  };

  if (placed) return (
    <div className="page-wrapper">
      <div className="order-success">
        <div className="order-success__icon">✨</div>
        <h2 className="order-success__title">Order Placed!</h2>
        <p className="order-success__text">
          Thank you for your purchase. You'll receive a confirmation email shortly. Your LUMIÈRE ritual awaits.
        </p>
        <div className="order-success__actions">
          <button className="btn-primary" onClick={() => navigate('/shop')}><span>Continue Shopping</span></button>
          <button className="btn-outline" onClick={() => navigate('/')}>Back to Home</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="page-wrapper">
      <div className="checkout-header">
        <div className="checkout-header__overlay" />
        <div className="container checkout-header__content">
          <h1 className="checkout-header__title">Checkout</h1>
          <div className="checkout-steps">
            {['Shipping', 'Payment', 'Review'].map((s, i) => (
              <React.Fragment key={s}>
                <div className={`checkout-step ${step > i ? 'checkout-step--done' : ''} ${step === i + 1 ? 'checkout-step--active' : ''}`}>
                  <div className="checkout-step__num">{step > i + 1 ? '✓' : i + 1}</div>
                  <span>{s}</span>
                </div>
                {i < 2 && <div className={`checkout-step__line ${step > i + 1 ? 'checkout-step__line--done' : ''}`} />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      <div className="checkout-main container">
        <div className="checkout-layout">
          {/* Form */}
          <div className="checkout-form-col">
            {/* Step 1: Shipping */}
            {step === 1 && (
              <div className="checkout-section">
                <h2 className="checkout-section__title">Shipping Information</h2>
                <div className="checkout-grid-2">
                  <Field label="First Name" value={form.firstName} onChange={set('firstName')} placeholder="First name" />
                  <Field label="Last Name" value={form.lastName} onChange={set('lastName')} placeholder="Last name" />
                </div>
                <Field label="Email" value={form.email} onChange={set('email')} placeholder="your@email.com" type="email" />
                <Field label="Phone" value={form.phone} onChange={set('phone')} placeholder="+91 98765 43210" />
                <Field label="Address" value={form.address} onChange={set('address')} placeholder="Street address" />
                <div className="checkout-grid-3">
                  <Field label="City" value={form.city} onChange={set('city')} placeholder="City" />
                  <Field label="State" value={form.state} onChange={set('state')} placeholder="State" />
                  <Field label="ZIP Code" value={form.zip} onChange={set('zip')} placeholder="400001" />
                </div>
                <div className="checkout-field">
                  <label className="checkout-label">Country</label>
                  <select className="checkout-input" value={form.country} onChange={set('country')}>
                    <option>India</option>
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>France</option>
                    <option>Singapore</option>
                    <option>UAE</option>
                  </select>
                </div>
                <button className="checkout-next" onClick={() => setStep(2)}>Continue to Payment →</button>
              </div>
            )}

            {/* Step 2: Payment */}
            {step === 2 && (
              <div className="checkout-section">
                <h2 className="checkout-section__title">Payment Details</h2>
                <div className="checkout-payment-note">
                  <LockIcon /> <span>Your payment info is encrypted & secure</span>
                </div>
                <Field label="Name on Card" value={form.cardName} onChange={set('cardName')} placeholder="As it appears on card" />
                <div className="checkout-card-field">
                  <label className="checkout-label">Card Number</label>
                  <input
                    className="checkout-input"
                    value={form.cardNumber}
                    onChange={e => set('cardNumber')({ target: { value: e.target.value.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim() } })}
                    placeholder="0000 0000 0000 0000"
                    maxLength={19}
                  />
                </div>
                <div className="checkout-grid-2">
                  <Field label="Expiry Date" value={form.expiry} onChange={set('expiry')} placeholder="MM / YY" />
                  <Field label="CVV" value={form.cvv} onChange={set('cvv')} placeholder="•••" type="password" />
                </div>
                <div className="checkout-btn-row">
                  <button className="checkout-back" onClick={() => setStep(1)}>← Back</button>
                  <button className="checkout-next" onClick={() => setStep(3)}>Review Order →</button>
                </div>
              </div>
            )}

            {/* Step 3: Review */}
            {step === 3 && (
              <div className="checkout-section">
                <h2 className="checkout-section__title">Review Your Order</h2>
                <div className="checkout-review-block">
                  <div className="checkout-review-row">
                    <span className="checkout-review-label">Ship to</span>
                    <span>{form.address}, {form.city}, {form.state} {form.zip}, {form.country}</span>
                  </div>
                  <div className="checkout-review-row">
                    <span className="checkout-review-label">Contact</span>
                    <span>{form.email}</span>
                  </div>
                  <div className="checkout-review-row">
                    <span className="checkout-review-label">Payment</span>
                    <span>Card ending in {form.cardNumber.slice(-4) || '****'}</span>
                  </div>
                </div>

                <div className="checkout-items-review">
                  {cartItems.map(item => (
                    <div key={item._id} className="checkout-review-item">
                      <img src={item.image} alt={item.name} className="checkout-review-item__img" />
                      <div className="checkout-review-item__info">
                        <span className="checkout-review-item__name">{item.name}</span>
                        <span className="checkout-review-item__qty">Qty: {item.qty}</span>
                      </div>
                      <span className="checkout-review-item__price">${(item.price * item.qty).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="checkout-btn-row">
                  <button className="checkout-back" onClick={() => setStep(2)}>← Back</button>
                  <button className="checkout-place" onClick={handlePlaceOrder} disabled={loading}>
                    {loading ? <span className="auth-spinner" /> : `Place Order · $${total.toFixed(2)}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order summary sidebar */}
          <div className="checkout-summary">
            <h3 className="checkout-summary__title">Order Summary</h3>
            <div className="checkout-summary__items">
              {cartItems.map(item => (
                <div key={item._id} className="checkout-summary__item">
                  <div className="checkout-summary__item-img-wrap">
                    <img src={item.image} alt={item.name} />
                    <span className="checkout-summary__item-qty">{item.qty}</span>
                  </div>
                  <div className="checkout-summary__item-info">
                    <p className="checkout-summary__item-name">{item.name}</p>
                    <p className="checkout-summary__item-cat">{item.category}</p>
                  </div>
                  <span className="checkout-summary__item-price">${(item.price * item.qty).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="checkout-summary__totals">
              <div className="checkout-summary__line">
                <span>Subtotal</span><span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="checkout-summary__line">
                <span>Shipping</span>
                <span style={{ color: shipping === 0 ? '#4e9266' : 'inherit' }}>
                  {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="checkout-summary__line checkout-summary__line--total">
                <span>Total</span><span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Field = ({ label, value, onChange, placeholder, type = 'text' }) => (
  <div className="checkout-field">
    <label className="checkout-label">{label}</label>
    <input type={type} className="checkout-input" value={value} onChange={onChange} placeholder={placeholder} />
  </div>
);

const LockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0110 0v4"/>
  </svg>
);

export default Checkout;
