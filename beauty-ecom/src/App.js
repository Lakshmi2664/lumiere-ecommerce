import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import Checkout from './pages/Checkout';

const AppLayout = () => {
  const location = useLocation();
  const hideFooterOn = ['/login', '/register'];
  const showFooter = !hideFooterOn.includes(location.pathname);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />
      </Routes>
      {showFooter && <Footer />}
    </>
  );
};

const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <CartProvider>
        <AppLayout />
        <Toaster
          position="bottom-center"
          toastOptions={{
            className: 'hot-toast',
            duration: 3000,
            style: {
              background: '#1a0a0f',
              color: '#faf6f1',
              border: '1px solid rgba(201,120,106,0.3)',
              borderRadius: '4px',
              fontFamily: "'Jost', sans-serif",
              fontSize: '13px',
              letterSpacing: '0.5px',
              padding: '12px 20px',
            },
            success: {
              iconTheme: { primary: '#c9786a', secondary: '#faf6f1' },
            },
          }}
        />
      </CartProvider>
    </AuthProvider>
  </BrowserRouter>
);

export default App;
