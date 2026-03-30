import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="footer__top">
      <div className="container">
        <div className="footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">LUMIÈRE</div>
            <p className="footer__tagline">
              Crafting beauty rituals that honour the extraordinary in every woman.
            </p>
            <div className="footer__social">
              {['instagram', 'facebook', 'pinterest', 'tiktok'].map(s => (
                <a key={s} href="#!" className="footer__social-link" aria-label={s}>
                  <SocialIcon name={s} />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div className="footer__col">
            <h4 className="footer__col-title">Shop</h4>
            <ul className="footer__list">
              <li><Link to="/shop">All Products</Link></li>
              <li><Link to="/shop">Serums & Oils</Link></li>
              <li><Link to="/shop">Moisturizers</Link></li>
              <li><Link to="/shop">Masks & Treatments</Link></li>
              <li><Link to="/shop">Gift Sets</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div className="footer__col">
            <h4 className="footer__col-title">Help</h4>
            <ul className="footer__list">
              <li><a href="#!">About Us</a></li>
              <li><a href="#!">Shipping & Returns</a></li>
              <li><a href="#!">Sustainability</a></li>
              <li><a href="#!">Contact Us</a></li>
              <li><a href="#!">FAQ</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer__col footer__col--wide">
            <h4 className="footer__col-title">The Inner Circle</h4>
            <p className="footer__newsletter-text">
              Join for exclusive access to new launches, rituals, and members-only offers.
            </p>
            <div className="footer__form">
              <input
                type="email"
                placeholder="Your email address"
                className="footer__input"
              />
              <button className="footer__subscribe">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="footer__bottom">
      <div className="container">
        <p>© 2025 LUMIÈRE Beauty. All rights reserved.</p>
        <div className="footer__bottom-links">
          <a href="#!">Privacy</a>
          <a href="#!">Terms</a>
          <a href="#!">Cookies</a>
        </div>
      </div>
    </div>
  </footer>
);

const SocialIcon = ({ name }) => {
  const icons = {
    instagram: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>,
    facebook: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>,
    pinterest: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.22-5.17 1.22-5.17s-.31-.63-.31-1.56c0-1.46.85-2.55 1.9-2.55.9 0 1.33.67 1.33 1.48 0 .9-.57 2.26-.87 3.52-.25 1.05.52 1.9 1.55 1.9 1.86 0 3.1-2.4 3.1-5.24 0-2.16-1.46-3.67-3.55-3.67-2.42 0-3.84 1.81-3.84 3.69 0 .73.28 1.51.63 1.94a.25.25 0 01.06.24c-.06.26-.2.84-.23.95-.04.15-.13.18-.3.11C7.97 13.61 7 11.74 7 10.18 7 7.31 9.1 4.69 12.79 4.69c2.96 0 5.26 2.11 5.26 4.93 0 2.94-1.85 5.3-4.42 5.3-.86 0-1.67-.45-1.95-.98l-.53 1.97c-.19.74-.71 1.67-1.06 2.23.8.25 1.65.38 2.53.38 5.52 0 10-4.48 10-10S17.52 2 12 2z"/></svg>,
    tiktok: <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.79a8.18 8.18 0 004.79 1.54V6.88a4.84 4.84 0 01-1.02-.19z"/></svg>,
  };
  return icons[name] || null;
};

export default Footer;
