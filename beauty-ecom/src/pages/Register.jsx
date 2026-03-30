import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});
  const { register, loading, isAuth } = useAuth();
  const navigate = useNavigate();

  useEffect(() => { if (isAuth) navigate('/'); }, [isAuth]);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Minimum 6 characters';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    const ok = await register(form.name, form.email, form.password);
    if (ok) navigate('/');
  };

  const strength = form.password.length === 0 ? 0 : form.password.length < 6 ? 1 : form.password.length < 10 ? 2 : 3;
  const strengthLabel = ['', 'Weak', 'Fair', 'Strong'][strength];
  const strengthColor = ['', '#e85555', '#e8a055', '#4e9266'][strength];

  return (
    <div className="auth-page auth-page--register">
      <div className="auth-bg" />
      <div className="auth-bg-overlay" />

      <div className="auth-card auth-card--wide">
        <div className="auth-card__brand">
          <Link to="/" className="auth-logo">LUMIÈRE</Link>
          <p className="auth-tagline">Beauty & Skincare</p>
        </div>

        <h2 className="auth-title">Join LUMIÈRE</h2>
        <p className="auth-subtitle">Create your account and begin your ritual</p>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className={`auth-field ${errors.name ? 'auth-field--error' : ''}`}>
            <label className="auth-label">Full Name</label>
            <input type="text" className="auth-input" placeholder="Your full name" value={form.name} onChange={set('name')} />
            {errors.name && <span className="auth-error">{errors.name}</span>}
          </div>

          <div className={`auth-field ${errors.email ? 'auth-field--error' : ''}`}>
            <label className="auth-label">Email Address</label>
            <input type="email" className="auth-input" placeholder="your@email.com" value={form.email} onChange={set('email')} />
            {errors.email && <span className="auth-error">{errors.email}</span>}
          </div>

          <div className={`auth-field ${errors.password ? 'auth-field--error' : ''}`}>
            <label className="auth-label">Password</label>
            <div className="auth-input-wrap">
              <input
                type={showPass ? 'text' : 'password'}
                className="auth-input"
                placeholder="Min. 6 characters"
                value={form.password}
                onChange={set('password')}
              />
              <button type="button" className="auth-toggle-pass" onClick={() => setShowPass(!showPass)}>
                {showPass
                  ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                  : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                }
              </button>
            </div>
            {form.password && (
              <div className="auth-strength">
                <div className="auth-strength__bars">
                  {[1,2,3].map(n => (
                    <div key={n} className="auth-strength__bar" style={{ background: strength >= n ? strengthColor : '#ede4dd' }} />
                  ))}
                </div>
                <span className="auth-strength__label" style={{ color: strengthColor }}>{strengthLabel}</span>
              </div>
            )}
            {errors.password && <span className="auth-error">{errors.password}</span>}
          </div>

          <div className={`auth-field ${errors.confirm ? 'auth-field--error' : ''}`}>
            <label className="auth-label">Confirm Password</label>
            <input type="password" className="auth-input" placeholder="Repeat password" value={form.confirm} onChange={set('confirm')} />
            {errors.confirm && <span className="auth-error">{errors.confirm}</span>}
          </div>

          <p className="auth-terms">
            By creating an account you agree to our <a href="#!">Terms of Service</a> and <a href="#!">Privacy Policy</a>.
          </p>

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading ? <span className="auth-spinner" /> : 'Create Account'}
          </button>
        </form>

        <div className="auth-divider"><span>or</span></div>

        <p className="auth-switch">
          Already have an account? <Link to="/login" className="auth-switch__link">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
