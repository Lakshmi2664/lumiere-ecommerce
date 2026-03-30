import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuth, user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  const navClass = `navbar ${scrolled || !isHome ? 'navbar--solid' : ''} ${menuOpen ? 'navbar--open' : ''}`;

  return (
    <nav className={navClass}>
      <div className="navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-main">LUMIÈRE</span>
          <span className="navbar__logo-sub">Beauty & Skincare</span>
        </Link>

        {/* Nav links */}
        <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          <li><Link to="/" className="navbar__link">Home</Link></li>
          <li><Link to="/shop" className="navbar__link">Shop</Link></li>
          <li><a href="/#about" className="navbar__link">About</a></li>
          <li><a href="/#services" className="navbar__link">Services</a></li>
          {isAuth ? (
            <>
              <li className="navbar__link navbar__link--user">
                <span>Hi, {user?.name?.split(' ')[0]}</span>
              </li>
              <li>
                <button className="navbar__btn-logout" onClick={logout}>Sign Out</button>
              </li>
            </>
          ) : (
            <>
              <li><Link to="/login" className="navbar__link">Login</Link></li>
              <li><Link to="/register" className="navbar__btn-register">Join Us</Link></li>
            </>
          )}
        </ul>

        {/* Right icons */}
        <div className="navbar__actions">
          <button
            className="navbar__cart"
            onClick={() => navigate('/cart')}
            aria-label="Cart"
          >
            <CartIcon />
            {cartCount > 0 && (
              <span className="navbar__cart-badge">{cartCount}</span>
            )}
          </button>

          <button
            className={`navbar__burger ${menuOpen ? 'active' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </nav>
  );
};

const CartIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
    <line x1="3" y1="6" x2="21" y2="6"/>
    <path d="M16 10a4 4 0 01-8 0"/>
  </svg>
);

export default Navbar;
