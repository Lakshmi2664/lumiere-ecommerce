import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../utils/api';
import { MOCK_PRODUCTS, CATEGORIES } from '../utils/mockData';
import './Shop.css';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [sort, setSort] = useState('default');
  const [search, setSearch] = useState('');

  useEffect(() => {
    getProducts()
      .then(res => { setProducts(res.data); setFiltered(res.data); })
      .catch(() => { setProducts(MOCK_PRODUCTS); setFiltered(MOCK_PRODUCTS); })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = [...products];
    if (activeCategory !== 'All') result = result.filter(p => p.category === activeCategory);
    if (search) result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    if (sort === 'price-asc') result.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') result.sort((a, b) => b.price - a.price);
    if (sort === 'rating') result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    setFiltered(result);
  }, [products, activeCategory, sort, search]);

  return (
    <div className="page-wrapper">
      {/* Hero */}
      <section className="shop-hero">
        <div className="shop-hero__overlay" />
        <div className="shop-hero__content">
          <p className="hero__eyebrow" style={{ animationDelay: '0.2s', opacity: 0, animation: 'fadeUp 0.7s 0.2s forwards' }}>LUMIÈRE Collection</p>
          <h1 className="shop-hero__title">Our Products</h1>
          <p className="shop-hero__sub">Luxury skincare, meticulously crafted</p>
        </div>
      </section>

      <div className="shop-main">
        <div className="container">
          {/* Filters bar */}
          <div className="shop-filters">
            <div className="shop-search">
              <SearchIcon />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search products..."
                className="shop-search__input"
              />
            </div>

            <div className="shop-cats">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  className={`shop-cat ${activeCategory === cat ? 'shop-cat--active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <select
              className="shop-sort"
              value={sort}
              onChange={e => setSort(e.target.value)}
            >
              <option value="default">Sort: Featured</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          {/* Results count */}
          <p className="shop-count">
            {loading ? 'Loading...' : `${filtered.length} product${filtered.length !== 1 ? 's' : ''}`}
          </p>

          {/* Grid */}
          <div className="shop-grid">
            {loading
              ? Array(8).fill(0).map((_, i) => <ProductCard key={i} skeleton />)
              : filtered.length > 0
                ? filtered.map(p => <ProductCard key={p._id} product={p} />)
                : (
                  <div className="shop-empty">
                    <p className="shop-empty__icon">🌸</p>
                    <p className="shop-empty__text">No products found</p>
                    <button className="btn-outline" onClick={() => { setSearch(''); setActiveCategory('All'); }}>
                      Clear filters
                    </button>
                  </div>
                )
            }
          </div>
        </div>
      </div>
    </div>
  );
};

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

export default Shop;
