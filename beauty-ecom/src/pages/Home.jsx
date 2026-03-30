import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../utils/api';
import { MOCK_PRODUCTS, TESTIMONIALS } from '../utils/mockData';
import './Home.css';

/* ── Intersection observer hook ── */
const useReveal = () => {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
};

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  useReveal();

  useEffect(() => {
    getProducts()
      .then(res => setProducts(res.data.slice(0, 8)))
      .catch(() => setProducts(MOCK_PRODUCTS.slice(0, 8)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="home">
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero__bg" />
        <div className="hero__overlay" />
        <div className="hero__content">
          <p className="hero__eyebrow" data-reveal>The New Collection</p>
          <h1 className="hero__title" data-reveal>
            Beauty is a<br />
            <em>state of being</em>
          </h1>
          <p className="hero__sub" data-reveal>
            Luxury skincare rituals crafted for the<br />
            woman who deserves extraordinary.
          </p>
          <div className="hero__ctas" data-reveal>
            <Link to="/shop" className="btn-primary"><span>Shop Collection</span></Link>
            <a href="#about" className="btn-ghost">Our Story</a>
          </div>
        </div>
        <div className="hero__scroll-hint">
          <div className="hero__scroll-line" />
          <span>Scroll</span>
        </div>
      </section>

      {/* ── Marquee ── */}
      <div className="marquee-wrap">
        <div className="marquee">
          {['Luxurious Formulas', '·', 'Cruelty Free', '·', 'Sustainably Sourced', '·', 'Dermatologist Tested', '·', 'Award Winning', '·', 'Premium Skincare', '·'].map((t, i) => (
            <span key={i} className={t === '·' ? 'marquee__dot' : 'marquee__text'}>{t}</span>
          ))}
          {['Luxurious Formulas', '·', 'Cruelty Free', '·', 'Sustainably Sourced', '·', 'Dermatologist Tested', '·', 'Award Winning', '·', 'Premium Skincare', '·'].map((t, i) => (
            <span key={`b${i}`} className={t === '·' ? 'marquee__dot' : 'marquee__text'}>{t}</span>
          ))}
        </div>
      </div>

      {/* ── About ── */}
      <section className="about" id="about">
        <div className="container">
          <div className="about__grid">
            <div className="about__images" data-reveal>
              <div className="about__img-wrap about__img-wrap--main">
                <img src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=700&q=80" alt="Skincare ritual" />
              </div>
              <div className="about__img-wrap about__img-wrap--accent">
                <img src="https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&q=80" alt="Beauty product" />
              </div>
              <div className="about__stat">
                <span className="about__stat-num">12+</span>
                <span className="about__stat-label">Years of expertise</span>
              </div>
            </div>

            <div className="about__text" data-reveal>
              <p className="section-label">Our Philosophy</p>
              <h2 className="section-title">Where science<br />meets <em>luxury</em></h2>
              <p className="section-subtitle">
                Founded in Paris, LUMIÈRE was born from a belief that exceptional skincare should feel like ritual. Each formula is meticulously developed with the finest botanicals and cutting-edge actives.
              </p>
              <div className="about__pillars">
                {['Clean Ingredients', 'Clinically Proven', 'Sustainably Made'].map((p, i) => (
                  <div key={i} className="about__pillar">
                    <span className="about__pillar-check">✓</span>
                    <span>{p}</span>
                  </div>
                ))}
              </div>
              <Link to="/shop" className="btn-outline" style={{ marginTop: '36px', display: 'inline-flex' }}>
                Discover Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="featured">
        <div className="container">
          <div className="featured__header" data-reveal>
            <div>
              <p className="section-label">Bestsellers</p>
              <h2 className="section-title">Featured <em>Collection</em></h2>
            </div>
            <Link to="/shop" className="btn-outline">View All</Link>
          </div>

          <div className="featured__grid">
            {loading
              ? Array(4).fill(0).map((_, i) => <ProductCard key={i} skeleton />)
              : products.slice(0, 4).map(p => <ProductCard key={p._id} product={p} />)
            }
          </div>
        </div>
      </section>

      {/* ── Banner ── */}
      <section className="banner" data-reveal>
        <div className="banner__bg" />
        <div className="banner__overlay" />
        <div className="banner__content">
          <p className="section-label" style={{ color: 'var(--rose-light)' }}>Limited Offer</p>
          <h2 className="banner__title">Discover Your<br /><em>Ritual</em></h2>
          <p className="banner__text">Free shipping on orders over $75 · Complimentary gift wrapping</p>
          <Link to="/shop" className="btn-ghost">Shop Now</Link>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="services" id="services">
        <div className="container">
          <div className="services__header" data-reveal>
            <p className="section-label">What We Offer</p>
            <h2 className="section-title">Beauty <em>Services</em></h2>
          </div>
          <div className="services__grid">
            {SERVICES.map((s, i) => (
              <div key={i} className="service-card" data-reveal style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="service-card__icon">{s.icon}</div>
                <h3 className="service-card__title">{s.title}</h3>
                <p className="service-card__text">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Second Products row ── */}
      <section className="featured featured--alt">
        <div className="container">
          <div className="featured__header" data-reveal>
            <div>
              <p className="section-label">New Arrivals</p>
              <h2 className="section-title">Latest <em>Additions</em></h2>
            </div>
            <Link to="/shop" className="btn-outline">See All</Link>
          </div>
          <div className="featured__grid">
            {loading
              ? Array(4).fill(0).map((_, i) => <ProductCard key={i} skeleton />)
              : products.slice(4, 8).map(p => <ProductCard key={p._id} product={p} />)
            }
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="testimonials">
        <div className="container">
          <div className="testimonials__header" data-reveal>
            <p className="section-label">Testimonials</p>
            <h2 className="section-title">Loved by <em>thousands</em></h2>
          </div>
          <div className="testimonials__grid">
            {TESTIMONIALS.map((t, i) => (
              <div key={t.id} className="testimonial-card" data-reveal style={{ animationDelay: `${i * 0.12}s` }}>
                <div className="testimonial-card__stars">
                  {Array(5).fill('★').map((s, j) => <span key={j} className="testimonial-card__star">{s}</span>)}
                </div>
                <p className="testimonial-card__text">"{t.text}"</p>
                <div className="testimonial-card__author">
                  <img src={t.avatar} alt={t.name} className="testimonial-card__avatar" />
                  <div>
                    <div className="testimonial-card__name">{t.name}</div>
                    <div className="testimonial-card__role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA strip ── */}
      <section className="cta-strip" data-reveal>
        <div className="container">
          <h2 className="cta-strip__title">Ready to begin your ritual?</h2>
          <Link to="/shop" className="btn-primary"><span>Shop The Collection</span></Link>
        </div>
      </section>
    </div>
  );
};

const SERVICES = [
  { icon: '🌸', title: 'Skin Consultation', text: 'Personalised skincare analysis with our expert beauty advisors.' },
  { icon: '✨', title: 'Gift Sets', text: 'Curated luxury beauty sets for every occasion, beautifully wrapped.' },
  { icon: '🚚', title: 'Free Shipping', text: 'Complimentary worldwide shipping on orders above $75.' },
  { icon: '🔬', title: 'Lab Tested', text: 'Every formula is dermatologist and clinically tested for efficacy.' },
  { icon: '♻️', title: 'Eco Packaging', text: 'Sustainably sourced ingredients and recyclable packaging.' },
  { icon: '💝', title: 'Loyalty Rewards', text: 'Earn points with every purchase. Exclusive access for members.' },
];

export default Home;
